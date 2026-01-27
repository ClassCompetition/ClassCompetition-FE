import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { tournamentService } from '@/api'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Settings, Users, GitBranch, Loader2 } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { BasicSettingsSection } from '@/components/tournament/settings/BasicSettingsSection'
import { TeamManagementSection } from '@/components/tournament/settings/TeamManagementSection'
import { BracketOperationsSection } from '@/components/tournament/settings/BracketOperationsSection'
import { SettingsStickyFooter } from '@/components/tournament/settings/SettingsStickyFooter'

const tournamentStatusConfig = {
  RECRUITING: {
    label: '모집 중',
    className: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  },
  UPCOMING: { label: '예정', className: 'bg-[#F3CC4F]/10 text-[#D46934] border-[#F3CC4F]' },
  ONGOING: { label: '진행 중', className: 'bg-[#529DCB]/10 text-[#529DCB] border-[#529DCB]' },
  ENDED: { label: '종료', className: 'bg-[#71BF50]/10 text-[#71BF50] border-[#71BF50]' },
}

const sections = [
  { id: 'basic', label: '기본', icon: Settings },
  { id: 'teams', label: '참가팀', icon: Users },
  { id: 'bracket', label: '대진/리그', icon: GitBranch },
]

export default function TournamentSettings() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('basic')
  const [hasChanges, setHasChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState('--:--')
  const [isSaving, setIsSaving] = useState(false)

  // ⭐ API 상태 관리
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tournamentData, setTournamentData] = useState(null)

  // Form states
  const [name, setName] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [targetTeamCount, setTargetTeamCount] = useState('') // NEW: 목표 참가 팀 수
  const [groupCount, setGroupCount] = useState('') // NEW: 조 개수
  const [bracketGeneration, setBracketGeneration] = useState('random')
  const [byeEnabled, setByeEnabled] = useState(true)
  const [matchFormat, setMatchFormat] = useState('bo3')
  const [scoreType, setScoreType] = useState('set')
  const [teams, setTeams] = useState([])

  // ⭐ API에서 대회 데이터 로드
  useEffect(() => {
    const fetchTournament = async () => {
      try {
        setLoading(true)
        setError(null)

        // 대회 정보와 모든 참가 팀(승인 대기 포함) 조회
        const [tournamentResponse, participantsResponse] = await Promise.all([
          tournamentService.getTournamentById(id),
          tournamentService.getParticipants(id, 'ALL'), // 'ALL' = 승인된 팀 + 승인 대기 팀
        ])

        const data = tournamentResponse.data.data
        const participants = participantsResponse.data.data

        setTournamentData(data)

        // 팀 상태 매핑 (백엔드: PENDING/APPROVED/REJECTED -> 프론트: pending/approved/cancelled/disqualified)
        // 백엔드에서 joinStatus로 상태를 전달받음
        const mappedTeams = participants.map((team) => ({
          ...team,
          status: (team.joinStatus || 'APPROVED').toLowerCase(),
        }))
        setTeams(mappedTeams)

        // Form states 초기화
        setName(data.name || '')
        setAnnouncement(data.description || '') // Load description as announcement
        setStartDate(data.startDate ? new Date(data.startDate) : undefined)
        setEndDate(data.endDate ? new Date(data.endDate) : undefined)
        setTargetTeamCount(data.targetTeamCount || '') // Load targetTeamCount
        setGroupCount(data.groupCount || '') // Load groupCount

        // Other settings...
        setMatchFormat(data.matchFormat || 'bo3')
        setScoreType(data.scoreType || 'set')
        setBracketGeneration(data.bracketGeneration || 'random')
      } catch (err) {
        console.error('Failed to fetch tournament:', err)
        setError(err.response?.data?.error?.message || '대회 정보를 불러오는데 실패했습니다.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchTournament()
    }
  }, [id])

  const handleChange = () => {
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // ⭐ 실제 API 호출
      await tournamentService.updateSettings(id, {
        name,
        // location removed as it's not in schema
        description: announcement, // Map announcement to description
        startDate: startDate ? format(startDate, 'yyyy-MM-dd') : null,
        endDate: endDate ? format(endDate, 'yyyy-MM-dd') : null,
        targetTeamCount: targetTeamCount ? parseInt(targetTeamCount) : null,
        groupCount: groupCount ? parseInt(groupCount) : null,
        matchFormat,
        scoreType,
        // ... include other settings that are editable
      })

      setHasChanges(false)
      setLastSaved(
        new Date().toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      )
      alert('설정이 저장되었습니다!')
      navigate(`/dashboard/tournaments/${id}`)
    } catch (err) {
      console.error('Failed to save settings:', err)
      alert(err.response?.data?.error?.message || '저장에 실패했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleTeamAction = async (teamId, action) => {
    try {
      if (action === 'approve' || action === 'reject') {
        const apiAction = action === 'approve' ? 'APPROVE' : 'REJECT'
        await tournamentService.processParticipationRequest(id, {
          teamId,
          action: apiAction,
        })

        // 목록 새로고침
        const res = await tournamentService.getParticipants(id, 'ALL')
        const updatedTeams = res.data.data.map((team) => ({
          ...team,
          status: (team.joinStatus || 'APPROVED').toLowerCase(),
        }))
        setTeams(updatedTeams)

        // 변경 감지 (알림용)
        setHasChanges(true)
      } else {
        // 기존 로직 (UI만 변경하는 경우 - 현재는 API 연동이 되어야 함)
        // 여기서는 실격(disqualify) 처리 등이 필요할 수 있음
        // processParticipationRequest는 아직 승인/거절만 처리하므로 실격은 추후 구현 필요
        // 우선 알림만
        if (action === 'disqualify') {
          alert('팀 실격 기능은 준비 중입니다.')
        }
      }
    } catch (err) {
      console.error('Team action failed:', err)
      alert('요청 처리에 실패했습니다.')
    }
  }

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const isInProgress =
    ['ONGOING', 'ENDED'].includes(tournamentData?.status) || !!tournamentData?.bracketGeneration

  // ⭐ 로딩 상태
  if (loading) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-[#F7F8FA]'>
        <div className='text-center'>
          <Loader2 className='mx-auto h-8 w-8 animate-spin text-primary' />
          <p className='mt-4 text-muted-foreground'>대회 정보를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  // ⭐ 에러 상태
  if (error || !tournamentData) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-[#F7F8FA]'>
        <div className='text-center'>
          <p className='text-lg font-semibold text-destructive'>오류가 발생했습니다</p>
          <p className='mt-2 text-muted-foreground'>{error || '대회를 찾을 수 없습니다.'}</p>
          <Link to='/dashboard/tournaments'>
            <button className='mt-4 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90'>
              대회 목록으로 돌아가기
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-[#F7F8FA]'>
      {/* Header */}
      <div className='sticky top-0 z-10 border-b border-[#E5E7EB] bg-white px-6 py-4'>
        <div className='mx-auto max-w-7xl'>
          <Link
            to={`/dashboard/tournaments/${tournamentData.id}`}
            className='mb-3 inline-flex items-center gap-2 text-sm text-[#6B7280] transition-colors hover:text-[#111827]'
          >
            <ArrowLeft className='h-4 w-4' />
            대회 상세로 돌아가기
          </Link>

          <div className='flex items-start justify-between'>
            <div>
              <div className='flex items-center gap-3'>
                <h1 className='text-2xl font-bold text-[#111827]'>대회 설정</h1>
                <Badge
                  variant='outline'
                  className={cn('border', tournamentStatusConfig[tournamentData.status]?.className)}
                >
                  {tournamentData.status}
                </Badge>
              </div>
              <p className='mt-1 text-sm text-[#6B7280]'>
                {tournamentData.name} · {tournamentData.sport} · {tournamentData.format} ·{' '}
                {/* 날짜 포맷팅 적용 */}
                {tournamentData.startDate
                  ? new Date(tournamentData.startDate).toISOString().split('T')[0]
                  : ''}
                {' ~ '}
                {tournamentData.endDate
                  ? new Date(tournamentData.endDate).toISOString().split('T')[0]
                  : ''}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='mx-auto max-w-7xl px-6 py-6'>
        <div className='flex gap-6'>
          {/* Section Navigation */}
          <div className='hidden w-48 shrink-0 lg:block'>
            <nav className='sticky top-32 space-y-1'>
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors',
                    activeSection === section.id
                      ? 'bg-[#529DCB]/10 font-medium text-[#529DCB]'
                      : 'text-[#6B7280] hover:bg-[#F7F8FA] hover:text-[#111827]',
                    section.id === 'danger' && 'text-[#D46934] hover:text-[#D46934]',
                  )}
                >
                  <section.icon className='h-4 w-4' />
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className='flex-1 space-y-6 pb-24'>
            <BasicSettingsSection
              name={name}
              setName={setName}
              announcement={announcement}
              setAnnouncement={setAnnouncement}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              tournamentData={tournamentData}
              handleChange={handleChange}
            />

            <TeamManagementSection teams={teams} handleTeamAction={handleTeamAction} />

            <BracketOperationsSection
              tournamentData={tournamentData}
              byeEnabled={byeEnabled}
              setByeEnabled={setByeEnabled}
              bracketGeneration={bracketGeneration}
              setBracketGeneration={setBracketGeneration}
              groupCount={groupCount}
              setGroupCount={setGroupCount}
              isInProgress={isInProgress}
              handleChange={handleChange}
            />
          </div>
        </div>
      </div>

      <SettingsStickyFooter
        lastSaved={lastSaved}
        hasChanges={hasChanges}
        isSaving={isSaving}
        setHasChanges={setHasChanges}
        handleSave={handleSave}
      />
    </div>
  )
}

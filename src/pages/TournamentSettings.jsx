import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { tournamentService } from '@/api'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Settings,
  Users,
  GitBranch,
  FileText,
  Vote,
  Shield,
  AlertTriangle,
  Loader2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { BasicSettingsSection } from '@/components/tournament/settings/BasicSettingsSection'
import { TeamManagementSection } from '@/components/tournament/settings/TeamManagementSection'
import { BracketOperationsSection } from '@/components/tournament/settings/BracketOperationsSection'
import { RulesSection } from '@/components/tournament/settings/RulesSection'
import { PredictionSection } from '@/components/tournament/settings/PredictionSection'
import { PermissionsSection } from '@/components/tournament/settings/PermissionsSection'
import { DangerZoneSection } from '@/components/tournament/settings/DangerZoneSection'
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
  { id: 'rules', label: '결과/규칙', icon: FileText },
  { id: 'prediction', label: '승부예측', icon: Vote },
  { id: 'permissions', label: '권한', icon: Shield },
  { id: 'danger', label: '위험', icon: AlertTriangle },
]

export default function TournamentSettings() {
  const { id } = useParams() // ⭐ URL에서 대회 ID 가져오기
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
  const [location, setLocation] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [bracketGeneration, setBracketGeneration] = useState('random')
  const [byeEnabled, setByeEnabled] = useState(true)
  const [matchFormat, setMatchFormat] = useState('bo3')
  const [scoreType, setScoreType] = useState('set')
  const [resultPermission, setResultPermission] = useState('admin')
  const [adminConfirmRequired, setAdminConfirmRequired] = useState(true)
  const [resultEditHours, setResultEditHours] = useState(24)
  const [forfeitAutoScore, setForfeitAutoScore] = useState(true)
  const [predictionEnabled, setPredictionEnabled] = useState(true)
  const [predictionCloseMinutes, setPredictionCloseMinutes] = useState(30)
  const [minBetPoints, setMinBetPoints] = useState(10)
  const [maxBetPoints, setMaxBetPoints] = useState(1000)
  const [oddsType, setOddsType] = useState('participation')
  const [refundOnCancel, setRefundOnCancel] = useState(true)
  const [maxPredictionChanges, setMaxPredictionChanges] = useState(3)
  const [registrationDeadline, setRegistrationDeadline] = useState('')
  const [minTeams, setMinTeams] = useState(4)
  const [maxTeams, setMaxTeams] = useState(16)
  const [teams, setTeams] = useState([])
  const [admins, setAdmins] = useState([])
  const [deleteConfirmText, setDeleteConfirmText] = useState('')

  // ⭐ API에서 대회 데이터 로드
  useEffect(() => {
    const fetchTournament = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await tournamentService.getTournamentById(id)
        const data = response.data.data

        setTournamentData(data)

        // Form states 초기화
        setName(data.name || '')
        setLocation(data.location || '')
        setAnnouncement(data.announcement || '')
        setStartDate(data.startDate ? data.startDate.split('T')[0] : '')
        setEndDate(data.endDate ? data.endDate.split('T')[0] : '')
        // TODO: 다른 필드들도 백엔드에서 가져오면 여기서 설정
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
        location,
        announcement,
        startDate,
        endDate,
        // TODO: 다른 필드들도 추가
      })

      setHasChanges(false)
      setLastSaved(
        new Date().toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      )
      alert('설정이 저장되었습니다!')
    } catch (err) {
      console.error('Failed to save settings:', err)
      alert(err.response?.data?.error?.message || '저장에 실패했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleTeamAction = (teamId, action) => {
    setTeams(
      teams.map((team) => {
        if (team.id === teamId) {
          return {
            ...team,
            status:
              action === 'approve'
                ? 'approved'
                : action === 'reject'
                  ? 'cancelled'
                  : 'disqualified',
          }
        }
        return team
      }),
    )
    handleChange()
  }

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const isInProgress = tournamentData?.status === 'ONGOING'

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
                {tournamentData.startDate} ~ {tournamentData.endDate}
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
              location={location}
              setLocation={setLocation}
              announcement={announcement}
              setAnnouncement={setAnnouncement}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              tournamentData={tournamentData}
              handleChange={handleChange}
            />

            <TeamManagementSection
              registrationDeadline={registrationDeadline}
              setRegistrationDeadline={setRegistrationDeadline}
              minTeams={minTeams}
              setMinTeams={setMinTeams}
              maxTeams={maxTeams}
              setMaxTeams={setMaxTeams}
              teams={teams}
              handleTeamAction={handleTeamAction}
              handleChange={handleChange}
            />

            <BracketOperationsSection
              tournamentData={tournamentData}
              byeEnabled={byeEnabled}
              setByeEnabled={setByeEnabled}
              bracketGeneration={bracketGeneration}
              setBracketGeneration={setBracketGeneration}
              isInProgress={isInProgress}
              handleChange={handleChange}
            />

            <RulesSection
              matchFormat={matchFormat}
              setMatchFormat={setMatchFormat}
              scoreType={scoreType}
              setScoreType={setScoreType}
              resultPermission={resultPermission}
              setResultPermission={setResultPermission}
              adminConfirmRequired={adminConfirmRequired}
              setAdminConfirmRequired={setAdminConfirmRequired}
              resultEditHours={resultEditHours}
              setResultEditHours={setResultEditHours}
              forfeitAutoScore={forfeitAutoScore}
              setForfeitAutoScore={setForfeitAutoScore}
              handleChange={handleChange}
            />

            <PredictionSection
              predictionEnabled={predictionEnabled}
              setPredictionEnabled={setPredictionEnabled}
              predictionCloseMinutes={predictionCloseMinutes}
              setPredictionCloseMinutes={setPredictionCloseMinutes}
              oddsType={oddsType}
              setOddsType={setOddsType}
              minBetPoints={minBetPoints}
              setMinBetPoints={setMinBetPoints}
              maxBetPoints={maxBetPoints}
              setMaxBetPoints={setMaxBetPoints}
              refundOnCancel={refundOnCancel}
              setRefundOnCancel={setRefundOnCancel}
              maxPredictionChanges={maxPredictionChanges}
              setMaxPredictionChanges={setMaxPredictionChanges}
              handleChange={handleChange}
            />

            <PermissionsSection admins={admins} setAdmins={setAdmins} handleChange={handleChange} />

            <DangerZoneSection
              tournamentData={tournamentData}
              deleteConfirmText={deleteConfirmText}
              setDeleteConfirmText={setDeleteConfirmText}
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

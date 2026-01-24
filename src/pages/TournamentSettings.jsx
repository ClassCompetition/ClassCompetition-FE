import { useState } from 'react'
import { Link } from 'react-router-dom'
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
  Gamepad2,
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

// Mock tournament data
const tournamentData = {
  id: '1',
  name: '2026 학과 대항전',
  sport: 'LoL',
  sportIcon: Gamepad2,
  format: '토너먼트',
  status: '진행 중',
  startDate: '2026-01-15',
  endDate: '2026-02-15',
  location: '공학관 세미나실',
  announcement: '참가 팀은 경기 시작 15분 전까지 대기실에 집결해주세요.',
  bracketSize: 8,
  bracketGeneration: 'random',
  byeEnabled: true,
  matchFormat: 'bo3',
  scoreType: 'set',
  resultPermission: 'admin',
  adminConfirmRequired: true,
  resultEditHours: 24,
  forfeitAutoScore: true,
  predictionEnabled: true,
  predictionCloseMinutes: 30,
  minBetPoints: 10,
  maxBetPoints: 1000,
  oddsType: 'participation',
  refundOnCancel: true,
  maxPredictionChanges: 3,
  registrationDeadline: '2026-01-10',
  minTeams: 4,
  maxTeams: 16,
  teams: [
    { id: '1', name: '컴공 Tigers', affiliation: '컴퓨터공학과', status: 'approved' },
    { id: '2', name: '전자 Eagles', affiliation: '전자공학과', status: 'approved' },
    { id: '3', name: '기계 Wolves', affiliation: '기계공학과', status: 'approved' },
    { id: '4', name: '화공 Phoenix', affiliation: '화학공학과', status: 'approved' },
    { id: '5', name: '건축 Bears', affiliation: '건축학과', status: 'approved' },
    { id: '6', name: '경영 Lions', affiliation: '경영학과', status: 'pending' },
    { id: '7', name: '디자인 Hawks', affiliation: '디자인학과', status: 'approved' },
    { id: '8', name: '의공 Dragons', affiliation: '의공학과', status: 'disqualified' },
  ],
  admins: [
    { id: '1', name: '김운영', role: 'owner' },
    { id: '2', name: '이관리', role: 'admin' },
  ],
}

const tournamentStatusConfig = {
  예정: { label: '예정', className: 'bg-[#F3CC4F]/10 text-[#D46934] border-[#F3CC4F]' },
  '진행 중': { label: '진행 중', className: 'bg-[#529DCB]/10 text-[#529DCB] border-[#529DCB]' },
  종료: { label: '종료', className: 'bg-[#71BF50]/10 text-[#71BF50] border-[#71BF50]' },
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
  const [activeSection, setActiveSection] = useState('basic')
  const [hasChanges, setHasChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState('12:24')
  const [isSaving, setIsSaving] = useState(false)

  // Form states
  const [name, setName] = useState(tournamentData.name)
  const [location, setLocation] = useState(tournamentData.location)
  const [announcement, setAnnouncement] = useState(tournamentData.announcement)
  const [startDate, setStartDate] = useState(tournamentData.startDate)
  const [endDate, setEndDate] = useState(tournamentData.endDate)
  const [bracketGeneration, setBracketGeneration] = useState(tournamentData.bracketGeneration)
  const [byeEnabled, setByeEnabled] = useState(tournamentData.byeEnabled)
  const [matchFormat, setMatchFormat] = useState(tournamentData.matchFormat)
  const [scoreType, setScoreType] = useState(tournamentData.scoreType)
  const [resultPermission, setResultPermission] = useState(tournamentData.resultPermission)
  const [adminConfirmRequired, setAdminConfirmRequired] = useState(
    tournamentData.adminConfirmRequired,
  )
  const [resultEditHours, setResultEditHours] = useState(tournamentData.resultEditHours)
  const [forfeitAutoScore, setForfeitAutoScore] = useState(tournamentData.forfeitAutoScore)
  const [predictionEnabled, setPredictionEnabled] = useState(tournamentData.predictionEnabled)
  const [predictionCloseMinutes, setPredictionCloseMinutes] = useState(
    tournamentData.predictionCloseMinutes,
  )
  const [minBetPoints, setMinBetPoints] = useState(tournamentData.minBetPoints)
  const [maxBetPoints, setMaxBetPoints] = useState(tournamentData.maxBetPoints)
  const [oddsType, setOddsType] = useState(tournamentData.oddsType)
  const [refundOnCancel, setRefundOnCancel] = useState(tournamentData.refundOnCancel)
  const [maxPredictionChanges, setMaxPredictionChanges] = useState(
    tournamentData.maxPredictionChanges,
  )
  const [registrationDeadline, setRegistrationDeadline] = useState(
    tournamentData.registrationDeadline,
  )
  const [minTeams, setMinTeams] = useState(tournamentData.minTeams)
  const [maxTeams, setMaxTeams] = useState(tournamentData.maxTeams)
  const [teams, setTeams] = useState(tournamentData.teams)
  const [admins, setAdmins] = useState(tournamentData.admins)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')

  const isInProgress = tournamentData.status === '진행 중'

  const handleChange = () => {
    setHasChanges(true)
  }

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setHasChanges(false)
      setLastSaved(
        new Date().toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      )
    }, 1000)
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

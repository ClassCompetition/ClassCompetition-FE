import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  ArrowLeft,
  Settings,
  Users,
  GitBranch,
  FileText,
  Vote,
  Shield,
  AlertTriangle,
  Lock,
  Calendar,
  Gamepad2,
  Check,
  X,
  UserMinus,
  UserPlus,
  Shuffle,
  PenTool,
  RefreshCw,
  Trash2,
  History,
  Save,
} from 'lucide-react'
import { cn } from '@/lib/utils'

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
    {
      id: '1',
      name: '컴공 Tigers',
      affiliation: '컴퓨터공학과',
      status: 'approved',
    },
    {
      id: '2',
      name: '전자 Eagles',
      affiliation: '전자공학과',
      status: 'approved',
    },
    {
      id: '3',
      name: '기계 Wolves',
      affiliation: '기계공학과',
      status: 'approved',
    },
    {
      id: '4',
      name: '화공 Phoenix',
      affiliation: '화학공학과',
      status: 'approved',
    },
    {
      id: '5',
      name: '건축 Bears',
      affiliation: '건축학과',
      status: 'approved',
    },
    {
      id: '6',
      name: '경영 Lions',
      affiliation: '경영학과',
      status: 'pending',
    },
    {
      id: '7',
      name: '디자인 Hawks',
      affiliation: '디자인학과',
      status: 'approved',
    },
    {
      id: '8',
      name: '의공 Dragons',
      affiliation: '의공학과',
      status: 'disqualified',
    },
  ],
  admins: [
    { id: '1', name: '김운영', role: 'owner' },
    { id: '2', name: '이관리', role: 'admin' },
  ],
}

const statusConfig = {
  pending: {
    label: '승인대기',
    className: 'bg-[#F3CC4F]/10 text-[#D46934] border-[#F3CC4F]',
  },
  approved: {
    label: '승인',
    className: 'bg-[#71BF50]/10 text-[#71BF50] border-[#71BF50]',
  },
  cancelled: {
    label: '취소',
    className: 'bg-[#ECA063]/10 text-[#ECA063] border-[#ECA063]',
  },
  disqualified: {
    label: '실격',
    className: 'bg-[#D46934]/10 text-[#D46934] border-[#D46934]',
  },
}

const tournamentStatusConfig = {
  예정: {
    label: '예정',
    className: 'bg-[#F3CC4F]/10 text-[#D46934] border-[#F3CC4F]',
  },
  '진행 중': {
    label: '진행 중',
    className: 'bg-[#529DCB]/10 text-[#529DCB] border-[#529DCB]',
  },
  종료: {
    label: '종료',
    className: 'bg-[#71BF50]/10 text-[#71BF50] border-[#71BF50]',
  },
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
            {/* Basic Settings */}
            <Card
              id='basic'
              className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
                <div className='flex items-center gap-2'>
                  <Settings className='h-5 w-5 text-[#529DCB]' />
                  <CardTitle className='text-lg font-bold text-[#111827]'>기본 설정</CardTitle>
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  대회의 기본 정보를 설정합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6 p-6'>
                <div className='grid gap-6 lg:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label htmlFor='name' className='text-sm font-medium text-[#111827]'>
                      대회명
                    </Label>
                    <Input
                      id='name'
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        handleChange()
                      }}
                      className='rounded-xl border-[#E5E7EB]'
                    />
                  </div>
                  <div className='space-y-2'>
                    <Label htmlFor='location' className='text-sm font-medium text-[#111827]'>
                      장소
                    </Label>
                    <Input
                      id='location'
                      value={location}
                      onChange={(e) => {
                        setLocation(e.target.value)
                        handleChange()
                      }}
                      className='rounded-xl border-[#E5E7EB]'
                    />
                  </div>
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='announcement' className='text-sm font-medium text-[#111827]'>
                    공지사항
                  </Label>
                  <Textarea
                    id='announcement'
                    value={announcement}
                    onChange={(e) => {
                      setAnnouncement(e.target.value)
                      handleChange()
                    }}
                    className='min-h-24 rounded-xl border-[#E5E7EB]'
                    placeholder='참가자에게 전달할 공지사항을 입력하세요.'
                  />
                </div>

                <div className='grid gap-6 lg:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label htmlFor='startDate' className='text-sm font-medium text-[#111827]'>
                      시작일
                    </Label>
                    <div className='relative'>
                      <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]' />
                      <Input
                        id='startDate'
                        type='date'
                        value={startDate}
                        onChange={(e) => {
                          setStartDate(e.target.value)
                          handleChange()
                        }}
                        className='rounded-xl border-[#E5E7EB] pl-10'
                      />
                    </div>
                    <p className='text-xs text-[#6B7280]'>
                      일정 변경 시 기존 경기 일정에 영향을 줄 수 있습니다.
                    </p>
                  </div>
                  <div className='space-y-2'>
                    <Label htmlFor='endDate' className='text-sm font-medium text-[#111827]'>
                      종료일
                    </Label>
                    <div className='relative'>
                      <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]' />
                      <Input
                        id='endDate'
                        type='date'
                        value={endDate}
                        onChange={(e) => {
                          setEndDate(e.target.value)
                          handleChange()
                        }}
                        className='rounded-xl border-[#E5E7EB] pl-10'
                      />
                    </div>
                  </div>
                </div>

                <div className='grid gap-6 lg:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label className='flex items-center gap-2 text-sm font-medium text-[#111827]'>
                      종목
                      <Lock className='h-3 w-3 text-[#6B7280]' />
                    </Label>
                    <Input
                      value={tournamentData.sport}
                      disabled
                      className='rounded-xl border-[#E5E7EB] bg-[#F7F8FA]'
                    />
                    <p className='text-xs text-[#6B7280]'>
                      대회 생성 후 종목은 변경할 수 없습니다.
                    </p>
                  </div>
                  <div className='space-y-2'>
                    <Label className='flex items-center gap-2 text-sm font-medium text-[#111827]'>
                      대회 방식
                      <Lock className='h-3 w-3 text-[#6B7280]' />
                    </Label>
                    <Input
                      value={tournamentData.format}
                      disabled
                      className='rounded-xl border-[#E5E7EB] bg-[#F7F8FA]'
                    />
                    <p className='text-xs text-[#6B7280]'>
                      대회 생성 후 방식은 변경할 수 없습니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Team Management */}
            <Card
              id='teams'
              className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
                <div className='flex items-center gap-2'>
                  <Users className='h-5 w-5 text-[#529DCB]' />
                  <CardTitle className='text-lg font-bold text-[#111827]'>참가팀 관리</CardTitle>
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  참가 팀 등록 및 승인을 관리합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6 p-6'>
                <div className='grid gap-6 lg:grid-cols-3'>
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium text-[#111827]'>참가 신청 마감일</Label>
                    <Input
                      type='date'
                      value={registrationDeadline}
                      onChange={(e) => {
                        setRegistrationDeadline(e.target.value)
                        handleChange()
                      }}
                      className='rounded-xl border-[#E5E7EB]'
                    />
                  </div>
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium text-[#111827]'>최소 참가 팀 수</Label>
                    <Input
                      type='number'
                      min={2}
                      value={minTeams}
                      onChange={(e) => {
                        setMinTeams(parseInt(e.target.value))
                        handleChange()
                      }}
                      className='rounded-xl border-[#E5E7EB]'
                    />
                  </div>
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium text-[#111827]'>최대 참가 팀 수</Label>
                    <Input
                      type='number'
                      min={2}
                      value={maxTeams}
                      onChange={(e) => {
                        setMaxTeams(parseInt(e.target.value))
                        handleChange()
                      }}
                      className='rounded-xl border-[#E5E7EB]'
                    />
                  </div>
                </div>

                <div className='rounded-xl border border-[#E5E7EB]'>
                  <Table>
                    <TableHeader>
                      <TableRow className='bg-[#F7F8FA]/50 hover:bg-[#F7F8FA]/50'>
                        <TableHead className='font-medium text-[#111827]'>팀명</TableHead>
                        <TableHead className='font-medium text-[#111827]'>소속</TableHead>
                        <TableHead className='font-medium text-[#111827]'>상태</TableHead>
                        <TableHead className='text-right font-medium text-[#111827]'>
                          액션
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {teams.map((team) => (
                        <TableRow key={team.id}>
                          <TableCell className='font-medium text-[#111827]'>{team.name}</TableCell>
                          <TableCell className='text-[#6B7280]'>{team.affiliation}</TableCell>
                          <TableCell>
                            <Badge
                              variant='outline'
                              className={cn('border', statusConfig[team.status]?.className)}
                            >
                              {statusConfig[team.status]?.label}
                            </Badge>
                          </TableCell>
                          <TableCell className='text-right'>
                            <div className='flex justify-end gap-2'>
                              {team.status === 'pending' && (
                                <>
                                  <Button
                                    size='sm'
                                    className='h-8 rounded-xl bg-[#71BF50] text-white hover:bg-[#71BF50]/90'
                                    onClick={() => handleTeamAction(team.id, 'approve')}
                                  >
                                    <Check className='mr-1 h-3 w-3' />
                                    승인
                                  </Button>
                                  <Button
                                    size='sm'
                                    variant='outline'
                                    className='h-8 rounded-xl bg-transparent'
                                    onClick={() => handleTeamAction(team.id, 'reject')}
                                  >
                                    <X className='mr-1 h-3 w-3' />
                                    거절
                                  </Button>
                                </>
                              )}
                              {team.status === 'approved' && (
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button
                                      size='sm'
                                      variant='outline'
                                      className='h-8 rounded-xl border-[#D46934] bg-transparent text-[#D46934] hover:bg-[#D46934]/10'
                                    >
                                      <UserMinus className='mr-1 h-3 w-3' />
                                      실격
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className='rounded-2xl'>
                                    <DialogHeader>
                                      <DialogTitle>팀 실격 처리</DialogTitle>
                                      <DialogDescription>
                                        {team.name}을(를) 실격 처리하시겠습니까? 사유를
                                        입력해주세요.
                                      </DialogDescription>
                                    </DialogHeader>
                                    <Textarea
                                      placeholder='실격 사유를 입력하세요...'
                                      className='rounded-xl border-[#E5E7EB]'
                                    />
                                    <DialogFooter>
                                      <Button
                                        variant='outline'
                                        className='rounded-xl bg-transparent'
                                      >
                                        취소
                                      </Button>
                                      <Button
                                        className='rounded-xl bg-[#D46934] text-white hover:bg-[#D46934]/90'
                                        onClick={() => handleTeamAction(team.id, 'disqualify')}
                                      >
                                        실격 처리
                                      </Button>
                                    </DialogFooter>
                                  </DialogContent>
                                </Dialog>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <Button className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'>
                  <UserPlus className='mr-2 h-4 w-4' />팀 추가 (수동 초대)
                </Button>
              </CardContent>
            </Card>

            {/* Bracket/League Operations */}
            <Card
              id='bracket'
              className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
                <div className='flex items-center gap-2'>
                  <GitBranch className='h-5 w-5 text-[#529DCB]' />
                  <CardTitle className='text-lg font-bold text-[#111827]'>대진/리그 운영</CardTitle>
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  대진표 생성 및 운영 방식을 설정합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6 p-6'>
                <div className='grid gap-6 lg:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label className='flex items-center gap-2 text-sm font-medium text-[#111827]'>
                      브라켓 크기
                      <Lock className='h-3 w-3 text-[#6B7280]' />
                    </Label>
                    <Input
                      value={`${tournamentData.bracketSize}강`}
                      disabled
                      className='rounded-xl border-[#E5E7EB] bg-[#F7F8FA]'
                    />
                  </div>
                  <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
                    <div>
                      <Label className='text-sm font-medium text-[#111827]'>부전승 처리</Label>
                      <p className='text-xs text-[#6B7280]'>홀수 팀 참가 시 부전승 자동 배정</p>
                    </div>
                    <Switch
                      checked={byeEnabled}
                      onCheckedChange={(checked) => {
                        setByeEnabled(checked)
                        handleChange()
                      }}
                      disabled={isInProgress}
                    />
                  </div>
                </div>

                <div className='space-y-3'>
                  <Label
                    className={cn(
                      'text-sm font-medium',
                      isInProgress ? 'text-[#6B7280]' : 'text-[#111827]',
                    )}
                  >
                    대진 생성 방식
                    {isInProgress && (
                      <span className='ml-2 text-xs text-[#ECA063]'>(진행 중에는 변경 불가)</span>
                    )}
                  </Label>
                  <RadioGroup
                    value={bracketGeneration}
                    onValueChange={(value) => {
                      setBracketGeneration(value)
                      handleChange()
                    }}
                    className='grid gap-3 sm:grid-cols-2'
                    disabled={isInProgress}
                  >
                    <Label
                      htmlFor='bracket-random'
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all',
                        bracketGeneration === 'random'
                          ? 'border-[#529DCB] bg-[#529DCB]/5'
                          : 'border-[#E5E7EB]',
                        isInProgress && 'cursor-not-allowed opacity-60',
                      )}
                    >
                      <RadioGroupItem
                        value='random'
                        id='bracket-random'
                        className='mt-0.5'
                        disabled={isInProgress}
                      />
                      <div className='flex-1'>
                        <div className='flex items-center gap-2'>
                          <Shuffle className='h-4 w-4 text-[#529DCB]' />
                          <span className='font-medium text-[#111827]'>랜덤 생성</span>
                        </div>
                        <p className='mt-1 text-xs text-[#6B7280]'>
                          참가 팀을 무작위로 대진표에 배치합니다.
                        </p>
                      </div>
                    </Label>
                    <Label
                      htmlFor='bracket-manual'
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all',
                        bracketGeneration === 'manual'
                          ? 'border-[#529DCB] bg-[#529DCB]/5'
                          : 'border-[#E5E7EB]',
                        isInProgress && 'cursor-not-allowed opacity-60',
                      )}
                    >
                      <RadioGroupItem
                        value='manual'
                        id='bracket-manual'
                        className='mt-0.5'
                        disabled={isInProgress}
                      />
                      <div className='flex-1'>
                        <div className='flex items-center gap-2'>
                          <PenTool className='h-4 w-4 text-[#529DCB]' />
                          <span className='font-medium text-[#111827]'>직접 작성</span>
                        </div>
                        <p className='mt-1 text-xs text-[#6B7280]'>
                          대회 관리자가 직접 대진표를 구성합니다.
                        </p>
                      </div>
                    </Label>
                  </RadioGroup>
                </div>

                <div className='rounded-xl border border-[#ECA063] bg-[#ECA063]/5 p-4'>
                  <div className='flex items-start gap-3'>
                    <AlertTriangle className='h-5 w-5 shrink-0 text-[#ECA063]' />
                    <div className='flex-1'>
                      <p className='text-sm font-medium text-[#111827]'>대진 재생성</p>
                      <p className='mt-1 text-xs text-[#6B7280]'>
                        대진표를 다시 생성하면 기존의 모든 경기 결과가 초기화됩니다.
                      </p>
                      <Button
                        variant='outline'
                        size='sm'
                        className='mt-3 rounded-xl border-[#ECA063] bg-transparent text-[#ECA063] hover:bg-[#ECA063]/10'
                      >
                        <RefreshCw className='mr-2 h-4 w-4' />
                        대진 재생성
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results/Rules */}
            <Card
              id='rules'
              className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
                <div className='flex items-center gap-2'>
                  <FileText className='h-5 w-5 text-[#529DCB]' />
                  <CardTitle className='text-lg font-bold text-[#111827]'>결과/규칙</CardTitle>
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  경기 규칙 및 결과 입력 방식을 설정합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6 p-6'>
                <div className='grid gap-6 lg:grid-cols-2'>
                  <div className='space-y-3'>
                    <Label className='text-sm font-medium text-[#111827]'>경기 규칙</Label>
                    <RadioGroup
                      value={matchFormat}
                      onValueChange={(v) => {
                        setMatchFormat(v)
                        handleChange()
                      }}
                    >
                      <div className='flex items-center space-x-2'>
                        <RadioGroupItem value='bo1' id='bo1' />
                        <Label htmlFor='bo1' className='text-sm text-[#111827]'>
                          단판제
                        </Label>
                      </div>
                      <div className='flex items-center space-x-2'>
                        <RadioGroupItem value='bo3' id='bo3' />
                        <Label htmlFor='bo3' className='text-sm text-[#111827]'>
                          3판 2선승제
                        </Label>
                      </div>
                      <div className='flex items-center space-x-2'>
                        <RadioGroupItem value='bo5' id='bo5' />
                        <Label htmlFor='bo5' className='text-sm text-[#111827]'>
                          5판 3선승제
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium text-[#111827]'>스코어 방식</Label>
                    <Select
                      value={scoreType}
                      onValueChange={(v) => {
                        setScoreType(v)
                        handleChange()
                      }}
                    >
                      <SelectTrigger className='rounded-xl border-[#E5E7EB]'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='set'>세트 스코어 (2:1)</SelectItem>
                        <SelectItem value='point'>점수 스코어 (25:21)</SelectItem>
                        <SelectItem value='goal'>골 스코어 (3:2)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className='space-y-3'>
                  <Label className='text-sm font-medium text-[#111827]'>결과 입력 권한</Label>
                  <RadioGroup
                    value={resultPermission}
                    onValueChange={(v) => {
                      setResultPermission(v)
                      handleChange()
                    }}
                  >
                    <div className='flex items-center space-x-2'>
                      <RadioGroupItem value='admin' id='admin-only' />
                      <Label htmlFor='admin-only' className='text-sm text-[#111827]'>
                        운영자만
                      </Label>
                    </div>
                    <div className='flex items-center space-x-2'>
                      <RadioGroupItem value='team' id='team-allowed' />
                      <Label htmlFor='team-allowed' className='text-sm text-[#111827]'>
                        팀장도 가능
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {resultPermission === 'team' && (
                  <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
                    <div>
                      <Label className='text-sm font-medium text-[#111827]'>
                        운영자 최종 확정 필요
                      </Label>
                      <p className='text-xs text-[#6B7280]'>
                        팀장이 입력한 결과를 운영자가 확인 후 확정
                      </p>
                    </div>
                    <Switch
                      checked={adminConfirmRequired}
                      onCheckedChange={(checked) => {
                        setAdminConfirmRequired(checked)
                        handleChange()
                      }}
                    />
                  </div>
                )}

                <div className='grid gap-6 lg:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium text-[#111827]'>
                      결과 수정 가능 시간
                    </Label>
                    <div className='flex items-center gap-2'>
                      <Input
                        type='number'
                        min={0}
                        value={resultEditHours}
                        onChange={(e) => {
                          setResultEditHours(parseInt(e.target.value))
                          handleChange()
                        }}
                        className='w-24 rounded-xl border-[#E5E7EB]'
                      />
                      <span className='text-sm text-[#6B7280]'>시간 (경기 종료 후)</span>
                    </div>
                  </div>
                  <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
                    <div>
                      <Label className='text-sm font-medium text-[#111827]'>
                        몰수/기권 자동 스코어
                      </Label>
                      <p className='text-xs text-[#6B7280]'>몰수 시 자동으로 스코어 반영</p>
                    </div>
                    <Switch
                      checked={forfeitAutoScore}
                      onCheckedChange={(checked) => {
                        setForfeitAutoScore(checked)
                        handleChange()
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Prediction Settings */}
            <Card
              id='prediction'
              className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <Vote className='h-5 w-5 text-[#529DCB]' />
                    <CardTitle className='text-lg font-bold text-[#111827]'>
                      승부예측 (투표)
                    </CardTitle>
                  </div>
                  <Switch
                    checked={predictionEnabled}
                    onCheckedChange={(checked) => {
                      setPredictionEnabled(checked)
                      handleChange()
                    }}
                  />
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  승부예측 기능의 활성화 및 세부 설정을 관리합니다.
                </CardDescription>
              </CardHeader>
              {predictionEnabled && (
                <CardContent className='space-y-6 p-6'>
                  <div className='grid gap-6 lg:grid-cols-2'>
                    <div className='space-y-2'>
                      <Label className='text-sm font-medium text-[#111827]'>예측 마감 시간</Label>
                      <div className='flex items-center gap-2'>
                        <span className='text-sm text-[#6B7280]'>경기 시작</span>
                        <Input
                          type='number'
                          min={0}
                          value={predictionCloseMinutes}
                          onChange={(e) => {
                            setPredictionCloseMinutes(parseInt(e.target.value))
                            handleChange()
                          }}
                          className='w-20 rounded-xl border-[#E5E7EB]'
                        />
                        <span className='text-sm text-[#6B7280]'>분 전 마감</span>
                      </div>
                    </div>
                    <div className='space-y-2'>
                      <Label className='text-sm font-medium text-[#111827]'>배당 방식</Label>
                      <Select
                        value={oddsType}
                        onValueChange={(v) => {
                          setOddsType(v)
                          handleChange()
                        }}
                      >
                        <SelectTrigger className='rounded-xl border-[#E5E7EB]'>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='fixed'>고정 배당</SelectItem>
                          <SelectItem value='participation'>참여 비율 배당</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className='grid gap-6 lg:grid-cols-2'>
                    <div className='space-y-2'>
                      <Label className='text-sm font-medium text-[#111827]'>최소 베팅 포인트</Label>
                      <Input
                        type='number'
                        min={1}
                        value={minBetPoints}
                        onChange={(e) => {
                          setMinBetPoints(parseInt(e.target.value))
                          handleChange()
                        }}
                        className='rounded-xl border-[#E5E7EB]'
                      />
                    </div>
                    <div className='space-y-2'>
                      <Label className='text-sm font-medium text-[#111827]'>최대 베팅 포인트</Label>
                      <Input
                        type='number'
                        min={1}
                        value={maxBetPoints}
                        onChange={(e) => {
                          setMaxBetPoints(parseInt(e.target.value))
                          handleChange()
                        }}
                        className='rounded-xl border-[#E5E7EB]'
                      />
                    </div>
                  </div>

                  <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
                    <div>
                      <Label className='text-sm font-medium text-[#111827]'>
                        취소/몰수 시 환불
                      </Label>
                      <p className='text-xs text-[#6B7280]'>
                        경기 취소 또는 몰수 시 베팅 포인트 환불
                      </p>
                    </div>
                    <Switch
                      checked={refundOnCancel}
                      onCheckedChange={(checked) => {
                        setRefundOnCancel(checked)
                        handleChange()
                      }}
                    />
                  </div>

                  <div className='space-y-2'>
                    <Label className='text-sm font-medium text-[#111827]'>
                      예측 변경 가능 횟수
                    </Label>
                    <div className='flex items-center gap-2'>
                      <Input
                        type='number'
                        min={0}
                        value={maxPredictionChanges}
                        onChange={(e) => {
                          setMaxPredictionChanges(parseInt(e.target.value))
                          handleChange()
                        }}
                        className='w-24 rounded-xl border-[#E5E7EB]'
                      />
                      <span className='text-sm text-[#6B7280]'>회</span>
                    </div>
                    <p className='flex items-center gap-1 text-xs text-[#ECA063]'>
                      <AlertTriangle className='h-3 w-3' />
                      경기 시작 후에는 예측을 변경할 수 없습니다.
                    </p>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Permissions */}
            <Card
              id='permissions'
              className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
                <div className='flex items-center gap-2'>
                  <Shield className='h-5 w-5 text-[#529DCB]' />
                  <CardTitle className='text-lg font-bold text-[#111827]'>권한</CardTitle>
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  공동 관리자를 추가하고 권한을 관리합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6 p-6'>
                <div className='space-y-3'>
                  <Label className='text-sm font-medium text-[#111827]'>공동 관리자</Label>
                  <div className='space-y-2'>
                    {admins.map((admin) => (
                      <div
                        key={admin.id}
                        className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-3'
                      >
                        <div className='flex items-center gap-3'>
                          <Avatar className='h-8 w-8'>
                            <AvatarFallback className='bg-[#529DCB]/10 text-[#529DCB]'>
                              {admin.name[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className='text-sm font-medium text-[#111827]'>{admin.name}</p>
                            <p className='text-xs text-[#6B7280]'>
                              {admin.role === 'owner' ? '대회 생성자' : '공동 관리자'}
                            </p>
                          </div>
                        </div>
                        {admin.role !== 'owner' && (
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-8 w-8 text-[#6B7280] hover:text-[#D46934]'
                            onClick={() => {
                              setAdmins(admins.filter((a) => a.id !== admin.id))
                              handleChange()
                            }}
                          >
                            <X className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className='flex gap-3'>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'>
                        <UserPlus className='mr-2 h-4 w-4' />
                        관리자 추가
                      </Button>
                    </DialogTrigger>
                    <DialogContent className='rounded-2xl'>
                      <DialogHeader>
                        <DialogTitle>관리자 추가</DialogTitle>
                        <DialogDescription>
                          공동 관리자로 초대할 사용자를 검색하세요.
                        </DialogDescription>
                      </DialogHeader>
                      <Input
                        placeholder='이름 또는 이메일로 검색...'
                        className='rounded-xl border-[#E5E7EB]'
                      />
                      <DialogFooter>
                        <Button variant='outline' className='rounded-xl bg-transparent'>
                          취소
                        </Button>
                        <Button className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'>
                          초대하기
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button variant='outline' className='rounded-xl bg-transparent'>
                    <History className='mr-2 h-4 w-4' />
                    운영 로그 보기
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card
              id='danger'
              className='overflow-hidden rounded-2xl border-[#D46934]/30 bg-white shadow-sm'
            >
              <CardHeader className='border-b border-[#D46934]/20 bg-[#D46934]/5'>
                <div className='flex items-center gap-2'>
                  <AlertTriangle className='h-5 w-5 text-[#D46934]' />
                  <CardTitle className='text-lg font-bold text-[#D46934]'>위험 영역</CardTitle>
                </div>
                <CardDescription className='text-xs text-[#6B7280]'>
                  되돌릴 수 없는 작업입니다. 신중하게 진행하세요.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4 p-6'>
                <div className='flex flex-wrap gap-3'>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant='outline'
                        className='rounded-xl border-[#ECA063] bg-transparent text-[#ECA063] hover:bg-[#ECA063]/10'
                      >
                        <RefreshCw className='mr-2 h-4 w-4' />
                        대진/경기 재생성 (결과 초기화)
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className='rounded-2xl'>
                      <AlertDialogHeader>
                        <AlertDialogTitle className='text-[#D46934]'>대진 재생성</AlertDialogTitle>
                        <AlertDialogDescription>
                          모든 경기 결과가 초기화됩니다. 현재 8개의 경기와 4개의 결과가 삭제됩니다.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <div className='space-y-2'>
                        <Label className='text-sm'>확인을 위해 대회명을 입력하세요</Label>
                        <Input
                          placeholder={tournamentData.name}
                          value={deleteConfirmText}
                          onChange={(e) => setDeleteConfirmText(e.target.value)}
                          className='rounded-xl border-[#E5E7EB]'
                        />
                      </div>
                      <AlertDialogFooter>
                        <AlertDialogCancel className='rounded-xl'>취소</AlertDialogCancel>
                        <AlertDialogAction
                          className='rounded-xl bg-[#ECA063] text-white hover:bg-[#ECA063]/90'
                          disabled={deleteConfirmText !== tournamentData.name}
                        >
                          재생성
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant='outline'
                        className='rounded-xl border-[#ECA063] bg-transparent text-[#ECA063] hover:bg-[#ECA063]/10'
                      >
                        <Vote className='mr-2 h-4 w-4' />
                        투표 데이터 초기화
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className='rounded-2xl'>
                      <AlertDialogHeader>
                        <AlertDialogTitle className='text-[#D46934]'>
                          투표 데이터 초기화
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          모든 승부예측 데이터가 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className='rounded-xl'>취소</AlertDialogCancel>
                        <AlertDialogAction className='rounded-xl bg-[#ECA063] text-white hover:bg-[#ECA063]/90'>
                          초기화
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant='outline'
                        className='rounded-xl border-[#D46934] bg-transparent text-[#D46934] hover:bg-[#D46934]/10'
                      >
                        <Trash2 className='mr-2 h-4 w-4' />
                        대회 삭제
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className='rounded-2xl'>
                      <AlertDialogHeader>
                        <AlertDialogTitle className='text-[#D46934]'>대회 삭제</AlertDialogTitle>
                        <AlertDialogDescription>
                          대회의 모든 데이터(참가팀, 경기, 결과, 승부예측)가 영구적으로 삭제됩니다.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <div className='space-y-2'>
                        <Label className='text-sm'>확인을 위해 대회명을 입력하세요</Label>
                        <Input
                          placeholder={tournamentData.name}
                          className='rounded-xl border-[#E5E7EB]'
                        />
                      </div>
                      <AlertDialogFooter>
                        <AlertDialogCancel className='rounded-xl'>취소</AlertDialogCancel>
                        <AlertDialogAction className='rounded-xl bg-[#D46934] text-white hover:bg-[#D46934]/90'>
                          삭제
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className='fixed bottom-0 left-0 right-0 border-t border-[#E5E7EB] bg-white px-6 py-4'>
        <div className='mx-auto flex max-w-7xl items-center justify-between'>
          <p className='text-sm text-[#6B7280]'>마지막 저장: {lastSaved}</p>
          <div className='flex gap-3'>
            <Button
              variant='ghost'
              className='rounded-xl'
              onClick={() => setHasChanges(false)}
              disabled={!hasChanges}
            >
              취소
            </Button>
            <Button
              className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
            >
              {isSaving ? (
                <>
                  <RefreshCw className='mr-2 h-4 w-4 animate-spin' />
                  저장 중...
                </>
              ) : (
                <>
                  <Save className='mr-2 h-4 w-4' />
                  변경사항 저장
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

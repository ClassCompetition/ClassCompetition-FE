import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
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
  ArrowLeft,
  Settings,
  Users,
  FileText,
  Shield,
  AlertTriangle,
  Calendar,
  Check,
  X,
  UserPlus,
  Trash2,
  Save,
  RefreshCw,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const tournamentData = {
  id: '1',
  name: '2026 학과 대항전',
  sport: 'LoL',
  format: '토너먼트',
  status: '진행 중',
  startDate: '2026-01-15',
  endDate: '2026-02-15',
  location: '공학관 세미나실',
  announcement: '참가 팀은 경기 시작 15분 전까지 대기실에 집결해주세요.',
  teams: [
    { id: '1', name: '컴공 Tigers', affiliation: '컴퓨터공학과', status: 'approved' },
    { id: '2', name: '전자 Eagles', affiliation: '전자공학과', status: 'approved' },
    { id: '3', name: '기계 Wolves', affiliation: '기계공학과', status: 'pending' },
    { id: '4', name: '화공 Phoenix', affiliation: '화학공학과', status: 'approved' },
  ],
  admins: [
    { id: '1', name: '김운영', role: 'owner' },
    { id: '2', name: '이관리', role: 'admin' },
  ],
}

const statusConfig = {
  pending: { label: '승인대기', className: 'bg-[#F3CC4F]/10 text-[#D46934] border-[#F3CC4F]' },
  approved: { label: '승인', className: 'bg-[#71BF50]/10 text-[#71BF50] border-[#71BF50]' },
  cancelled: { label: '취소', className: 'bg-[#ECA063]/10 text-[#ECA063] border-[#ECA063]' },
  disqualified: { label: '실격', className: 'bg-[#D46934]/10 text-[#D46934] border-[#D46934]' },
}

const sections = [
  { id: 'basic', label: '기본', icon: Settings },
  { id: 'teams', label: '참가팀', icon: Users },
  { id: 'rules', label: '결과/규칙', icon: FileText },
  { id: 'permissions', label: '권한', icon: Shield },
  { id: 'danger', label: '위험', icon: AlertTriangle },
]

export default function TournamentSettings() {
  const { id } = useParams()
  const [activeSection, setActiveSection] = useState('basic')
  const [hasChanges, setHasChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState('12:24')
  const [isSaving, setIsSaving] = useState(false)

  const [name, setName] = useState(tournamentData.name)
  const [location, setLocation] = useState(tournamentData.location)
  const [announcement, setAnnouncement] = useState(tournamentData.announcement)
  const [startDate, setStartDate] = useState(tournamentData.startDate)
  const [endDate, setEndDate] = useState(tournamentData.endDate)
  const [teams, setTeams] = useState(tournamentData.teams)
  const [admins, setAdmins] = useState(tournamentData.admins)

  const handleChange = () => {
    setHasChanges(true)
  }

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setHasChanges(false)
      setLastSaved(new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }))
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

  return (
    <div className='min-h-screen bg-background'>
      <div className='sticky top-0 z-10 border-b border-border bg-background px-6 py-4'>
        <div className='mx-auto max-w-7xl'>
          <Link
            to={`/dashboard/tournaments/${id}`}
            className='mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
          >
            <ArrowLeft className='h-4 w-4' />
            대회 상세로 돌아가기
          </Link>

          <div className='flex items-start justify-between'>
            <div>
              <div className='flex items-center gap-3'>
                <h1 className='text-2xl font-bold text-foreground'>대회 설정</h1>
                <Badge variant='outline' className='border'>
                  {tournamentData.status}
                </Badge>
              </div>
              <p className='mt-1 text-sm text-muted-foreground'>
                {tournamentData.name} · {tournamentData.sport} · {tournamentData.format}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='mx-auto max-w-7xl px-6 py-6'>
        <div className='flex gap-6'>
          <div className='hidden w-48 shrink-0 lg:block'>
            <nav className='sticky top-32 space-y-1'>
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors',
                    activeSection === section.id
                      ? 'bg-primary/10 font-medium text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    section.id === 'danger' && 'text-destructive hover:text-destructive',
                  )}
                >
                  <section.icon className='h-4 w-4' />
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          <div className='flex-1 space-y-6 pb-24'>
            {activeSection === 'basic' && (
              <Card id='basic' className='border-border bg-card'>
                <CardHeader className='border-b border-border'>
                  <div className='flex items-center gap-2'>
                    <Settings className='h-5 w-5 text-primary' />
                    <CardTitle className='text-lg text-foreground'>기본 설정</CardTitle>
                  </div>
                  <CardDescription>대회의 기본 정보를 설정합니다.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-6 p-6'>
                  <div className='grid gap-6 lg:grid-cols-2'>
                    <div className='space-y-2'>
                      <Label htmlFor='name'>대회명</Label>
                      <Input
                        id='name'
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          handleChange()
                        }}
                      />
                    </div>
                    <div className='space-y-2'>
                      <Label htmlFor='location'>장소</Label>
                      <Input
                        id='location'
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value)
                          handleChange()
                        }}
                      />
                    </div>
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='announcement'>공지사항</Label>
                    <Textarea
                      id='announcement'
                      value={announcement}
                      onChange={(e) => {
                        setAnnouncement(e.target.value)
                        handleChange()
                      }}
                      className='min-h-24'
                      placeholder='참가자에게 전달할 공지사항을 입력하세요.'
                    />
                  </div>

                  <div className='grid gap-6 lg:grid-cols-2'>
                    <div className='space-y-2'>
                      <Label htmlFor='startDate'>시작일</Label>
                      <div className='relative'>
                        <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                        <Input
                          id='startDate'
                          type='date'
                          value={startDate}
                          onChange={(e) => {
                            setStartDate(e.target.value)
                            handleChange()
                          }}
                          className='pl-10'
                        />
                      </div>
                    </div>
                    <div className='space-y-2'>
                      <Label htmlFor='endDate'>종료일</Label>
                      <div className='relative'>
                        <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                        <Input
                          id='endDate'
                          type='date'
                          value={endDate}
                          onChange={(e) => {
                            setEndDate(e.target.value)
                            handleChange()
                          }}
                          className='pl-10'
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === 'teams' && (
              <Card id='teams' className='border-border bg-card'>
                <CardHeader className='border-b border-border'>
                  <div className='flex items-center gap-2'>
                    <Users className='h-5 w-5 text-primary' />
                    <CardTitle className='text-lg text-foreground'>참가팀 관리</CardTitle>
                  </div>
                  <CardDescription>참가 팀 등록 및 승인을 관리합니다.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-6 p-6'>
                  <div className='rounded-xl border border-border'>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>팀명</TableHead>
                          <TableHead>소속</TableHead>
                          <TableHead>상태</TableHead>
                          <TableHead className='text-right'>액션</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {teams.map((team) => (
                          <TableRow key={team.id}>
                            <TableCell className='font-medium'>{team.name}</TableCell>
                            <TableCell className='text-muted-foreground'>
                              {team.affiliation}
                            </TableCell>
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
                                      className='h-8 bg-[#71BF50] text-white hover:bg-[#71BF50]/90'
                                      onClick={() => handleTeamAction(team.id, 'approve')}
                                    >
                                      <Check className='mr-1 h-3 w-3' />
                                      승인
                                    </Button>
                                    <Button
                                      size='sm'
                                      variant='outline'
                                      className='h-8'
                                      onClick={() => handleTeamAction(team.id, 'reject')}
                                    >
                                      <X className='mr-1 h-3 w-3' />
                                      거절
                                    </Button>
                                  </>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <Button className='bg-primary text-primary-foreground hover:bg-primary/90'>
                    <UserPlus className='mr-2 h-4 w-4' />팀 추가 (수동 초대)
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'permissions' && (
              <Card id='permissions' className='border-border bg-card'>
                <CardHeader className='border-b border-border'>
                  <div className='flex items-center gap-2'>
                    <Shield className='h-5 w-5 text-primary' />
                    <CardTitle className='text-lg text-foreground'>권한</CardTitle>
                  </div>
                  <CardDescription>공동 관리자를 추가하고 권한을 관리합니다.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-6 p-6'>
                  <div className='space-y-3'>
                    <Label>공동 관리자</Label>
                    <div className='space-y-2'>
                      {admins.map((admin) => (
                        <div
                          key={admin.id}
                          className='flex items-center justify-between rounded-xl border border-border p-3'
                        >
                          <div className='flex items-center gap-3'>
                            <Avatar className='h-8 w-8'>
                              <AvatarFallback className='bg-primary/10 text-primary'>
                                {admin.name[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className='text-sm font-medium'>{admin.name}</p>
                              <p className='text-xs text-muted-foreground'>
                                {admin.role === 'owner' ? '대회 생성자' : '공동 관리자'}
                              </p>
                            </div>
                          </div>
                          {admin.role !== 'owner' && (
                            <Button
                              variant='ghost'
                              size='icon'
                              className='h-8 w-8'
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
                </CardContent>
              </Card>
            )}

            {activeSection === 'danger' && (
              <Card id='danger' className='border-destructive/30 bg-card'>
                <CardHeader className='border-b border-destructive/20 bg-destructive/5'>
                  <div className='flex items-center gap-2'>
                    <AlertTriangle className='h-5 w-5 text-destructive' />
                    <CardTitle className='text-lg text-destructive'>위험 영역</CardTitle>
                  </div>
                  <CardDescription>되돌릴 수 없는 작업입니다. 신중하게 진행하세요.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4 p-6'>
                  <div className='flex flex-wrap gap-3'>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant='outline'
                          className='border-destructive text-destructive hover:bg-destructive/10'
                        >
                          <Trash2 className='mr-2 h-4 w-4' />
                          대회 삭제
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle className='text-destructive'>
                            대회 삭제
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            대회의 모든 데이터(참가팀, 경기, 결과, 승부예측)가 영구적으로
                            삭제됩니다.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>취소</AlertDialogCancel>
                          <AlertDialogAction className='bg-destructive text-destructive-foreground hover:bg-destructive/90'>
                            삭제
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <div className='fixed bottom-0 left-0 right-0 border-t border-border bg-background px-6 py-4'>
        <div className='mx-auto flex max-w-7xl items-center justify-between'>
          <p className='text-sm text-muted-foreground'>마지막 저장: {lastSaved}</p>
          <div className='flex gap-3'>
            <Button variant='ghost' onClick={() => setHasChanges(false)} disabled={!hasChanges}>
              취소
            </Button>
            <Button
              className='bg-primary text-primary-foreground hover:bg-primary/90'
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

import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ArrowLeft, Calendar, Trophy, Users, Target, Lock } from 'lucide-react'
import {
  MOCK_TOURNAMENTS,
  MOCK_BRACKETS,
  MOCK_TEAMS,
  MOCK_SAVED_TACTICS,
  CURRENT_USER,
} from '@/data/mockData'
import { TournamentBracket } from '@/components/tournament/TournamentBracket'
import { TeamSearch } from '@/components/tournament/TeamSearch'
import { TacticalBoardPreview } from '@/components/tactics/TacticalBoardPreview'

export default function TournamentDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTeamId, setSelectedTeamId] = useState(null)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [inviteCodeInput, setInviteCodeInput] = useState('')
  const [applyError, setApplyError] = useState('')

  // mockData에서 대회 정보 찾기
  const tournament = useMemo(() => {
    return (
      MOCK_TOURNAMENTS.find((t) => t.id === id) || {
        ...MOCK_TOURNAMENTS[0],
        name: '대회 정보를 찾을 수 없습니다.',
        description: '존재하지 않는 대회입니다.',
        isPrivate: false, // 기본값
      }
    )
  }, [id])

  // mockData에서 대진표 정보 찾기
  const bracketData = useMemo(() => MOCK_BRACKETS[id] || [], [id])

  // 사용자의 팀 찾기 (mockData에서 currentUserRole이 leader인 팀)
  const myLeadingTeam = useMemo(() => {
    return MOCK_TEAMS.find((t) => t.currentUserRole === 'leader')
  }, [])

  const userTeams = useMemo(() => {
    return MOCK_TEAMS.filter((t) => t.currentUserRole)
  }, [])

  // 현재 사용자가 이 대회에 참가 중인지 확인
  const isParticipating = useMemo(() => {
    if (!tournament.teams) return false
    return userTeams.some((userTeam) => tournament.teams.includes(userTeam.id))
  }, [tournament, userTeams])

  // 현재 사용자가 이 대회 관리자인지 확인
  const isManager = useMemo(() => {
    return tournament.managerId === CURRENT_USER.id
  }, [tournament])

  // 참가 중인 팀 이름
  const participatingTeamName = useMemo(() => {
    if (!isParticipating) return null
    const team = userTeams.find((userTeam) => tournament.teams.includes(userTeam.id))
    return team?.name
  }, [isParticipating, userTeams, tournament])

  // 참가 신청 핸들러
  const handleApply = () => {
    if (tournament.isPrivate) {
      if (inviteCodeInput !== tournament.inviteCode) {
        setApplyError('초대 코드가 일치하지 않습니다.')
        return
      }
    }
    // 성공 시 로직 (실제로는 API 호출)
    alert('참가 신청이 완료되었습니다! (Team ID: ' + myLeadingTeam?.id + ')')
    setIsApplyModalOpen(false)
    setInviteCodeInput('')
    // 리로드 or 상태 업데이트 필요 (여기선 mock이므로 생략)
  }

  // 선택된 팀 정보 및 전술
  const selectedTeamData = useMemo(() => {
    if (!selectedTeamId) return null
    const team = MOCK_TEAMS.find((t) => t.id === selectedTeamId)
    const tactic = MOCK_SAVED_TACTICS.find((t) => t.id === team?.representativeTacticId)
    // 내 팀인지 확인
    const isMyTeam =
      team?.members.some((m) => m.id === CURRENT_USER.id) || team?.id === myLeadingTeam?.id

    // 관리자라면 무조건 볼 수 있음
    const canViewTactic = isMyTeam || isManager || tactic?.isPublic

    return { team, tactic: tactic ? { ...tactic, isLocked: !canViewTactic } : null }
  }, [selectedTeamId, myLeadingTeam, isManager])

  // 필터링된 팀 목록
  const filteredTeams = useMemo(() => {
    if (!tournament.teams) return []
    const teams = tournament.teams
      .map((tid) => MOCK_TEAMS.find((t) => t.id === tid))
      .filter((t) => !!t)

    if (!searchTerm) return teams
    return teams.filter((t) => t.name.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [tournament.teams, searchTerm])

  const statusColors = {
    UPCOMING: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    ONGOING: 'bg-green-500/10 text-green-500 border-green-500/20',
    ENDED: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
  }

  const statusLabels = {
    UPCOMING: '예정',
    ONGOING: '진행 중',
    ENDED: '완료',
  }

  return (
    <div className='max-w-6xl pb-10'>
      <div className='mb-6'>
        <Button variant='ghost' size='sm' onClick={() => navigate('/dashboard/tournaments')}>
          <ArrowLeft className='mr-2 h-4 w-4' />
          돌아가기
        </Button>
      </div>

      {/* 상태 메시지 영역 */}
      {isManager && (
        <div className='mb-6 flex items-center justify-between rounded-lg border border-purple-200 bg-purple-50 p-4 text-purple-800'>
          <div className='flex items-center gap-3'>
            <div className='rounded-full bg-purple-100 p-2'>
              <Users className='h-4 w-4 text-purple-600' />
            </div>
            <div>
              <p className='font-semibold'>대회 관리자 모드</p>
              <p className='text-sm text-purple-600'>
                이 대회의 관리자입니다. 모든 전술을 열람할 수 있습니다.
              </p>
            </div>
          </div>
          <Button
            variant='outline'
            className='border-purple-200 bg-white hover:bg-purple-50 text-purple-700'
            onClick={() => navigate(`/dashboard/tournaments/${id}/settings`)}
          >
            설정
          </Button>
        </div>
      )}

      {isParticipating ? (
        <div className='mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-800 flex items-center gap-3'>
          <div className='rounded-full bg-blue-100 p-2'>
            <Trophy className='h-4 w-4 text-blue-600' />
          </div>
          <div>
            <p className='font-semibold'>참가 중인 대회입니다</p>
            <p className='text-sm text-blue-600'>소속 팀: {participatingTeamName}</p>
          </div>
        </div>
      ) : (
        myLeadingTeam &&
        tournament.status === 'UPCOMING' && (
          <div className='mb-6 flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 p-4'>
            <div>
              <p className='font-semibold text-foreground'>
                {myLeadingTeam.sport === tournament.sport
                  ? '아직 참가하지 않았습니다'
                  : '참가 불가'}
              </p>
              <p className='text-sm text-muted-foreground'>
                {myLeadingTeam.sport === tournament.sport ? (
                  <>&apos;{myLeadingTeam.name}&apos; 팀의 대표로서 참가 신청할 수 있습니다.</>
                ) : (
                  <>
                    팀 종목({myLeadingTeam.sport})과 대회 종목({tournament.sport})이 일치하지
                    않습니다.
                  </>
                )}
              </p>
            </div>
            <Button
              onClick={() => setIsApplyModalOpen(true)}
              disabled={myLeadingTeam.sport !== tournament.sport}
            >
              참가 신청
            </Button>
          </div>
        )
      )}

      {/* 대회 헤더 */}
      <div className='mb-6'>
        <div className='flex items-start justify-between'>
          <div>
            <div className='flex items-center gap-2'>
              <h1 className='text-3xl font-bold text-foreground'>{tournament.name}</h1>
              {tournament.isPrivate && <Lock className='h-5 w-5 text-muted-foreground' />}
            </div>
            <p className='mt-2 text-muted-foreground'>
              {tournament.description || '대회 설명이 없습니다.'}
            </p>
          </div>
          <Badge className={statusColors[tournament.status] || statusColors.UPCOMING}>
            {statusLabels[tournament.status] || '상태 미정'}
          </Badge>
        </div>

        {/* 대회 정보 카드 */}
        <div className='mt-6 grid gap-4 md:grid-cols-4'>
          <Card className='p-4'>
            <div className='flex items-center gap-3'>
              <div className='rounded-lg bg-primary/10 p-2'>
                <Trophy className='h-5 w-5 text-primary' />
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>종목</p>
                <p className='font-semibold'>{tournament.sport}</p>
              </div>
            </div>
          </Card>

          <Card className='p-4'>
            <div className='flex items-center gap-3'>
              <div className='rounded-lg bg-primary/10 p-2'>
                <Target className='h-5 w-5 text-primary' />
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>우승팀</p>
                <p className='font-semibold'>
                  {tournament.winnerId
                    ? MOCK_TEAMS.find((t) => t.id === tournament.winnerId)?.name
                    : '-'}
                </p>
              </div>
            </div>
          </Card>

          <Card className='p-4'>
            <div className='flex items-center gap-3'>
              <div className='rounded-lg bg-primary/10 p-2'>
                <Users className='h-5 w-5 text-primary' />
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>참가팀</p>
                <p className='font-semibold'>{tournament.teams?.length || 0} 팀</p>
              </div>
            </div>
          </Card>

          <Card className='p-4'>
            <div className='flex items-center gap-3'>
              <div className='rounded-lg bg-primary/10 p-2'>
                <Calendar className='h-5 w-5 text-primary' />
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>기간</p>
                <p className='font-semibold text-sm'>
                  {tournament.startDate || '2026.01.20'} ~ {tournament.endDate || ''}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* 탭 콘텐츠 */}
      <Tabs defaultValue='bracket' className='w-full'>
        <TabsList className='grid w-full max-w-md grid-cols-3'>
          <TabsTrigger value='bracket'>대진표</TabsTrigger>
          <TabsTrigger value='teams'>참가팀</TabsTrigger>
          <TabsTrigger value='matches'>경기 목록</TabsTrigger>
        </TabsList>

        {/* 대진표 탭 */}
        <TabsContent value='bracket' className='mt-6'>
          <TournamentBracket bracketData={bracketData} />
        </TabsContent>

        {/* 참가팀 탭 */}
        <TabsContent value='teams' className='mt-6'>
          <div className='mb-4 flex justify-end'>
            <div className='w-full md:w-64'>
              <TeamSearch value={searchTerm} onChange={setSearchTerm} />
            </div>
          </div>

          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {filteredTeams.map((team) => (
              <Card
                key={team.id}
                className='p-4 hover:border-primary/50 transition-colors cursor-pointer'
                onClick={() => setSelectedTeamId(team.id)}
              >
                <h4 className='font-semibold'>{team.name}</h4>
                <div className='mt-3 space-y-2 text-sm text-muted-foreground'>
                  <div className='flex justify-between'>
                    <span>멤버 수</span>
                    <span className='font-medium text-foreground'>{team.members.length}명</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>전적</span>
                    <span className='font-medium text-foreground'>
                      {team.wins}승 {team.losses}패
                    </span>
                  </div>
                </div>
              </Card>
            ))}
            {filteredTeams.length === 0 && (
              <p className='text-muted-foreground col-span-full text-center py-4'>
                {searchTerm ? '검색된 팀이 없습니다.' : '참가 팀 정보가 없습니다.'}
              </p>
            )}
          </div>
        </TabsContent>

        {/* 경기 목록 탭 */}
        <TabsContent value='matches' className='mt-6'>
          <div className='space-y-4'>
            {bracketData.length > 0 ? (
              bracketData
                .flatMap((round) =>
                  round.matches.map((match) => ({ ...match, roundName: round.roundName })),
                )
                .map((match) => (
                  <Card key={match.id} className='p-4'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-4 flex-1'>
                        <Badge variant='outline'>{match.roundName}</Badge>
                        <div className='flex items-center gap-8 flex-1 justify-center'>
                          <div
                            className={`text-right flex-1 ${match.winnerTeamId === match.teamA.id ? 'font-bold text-primary' : ''}`}
                          >
                            {match.teamA.name}
                          </div>
                          <div className='flex flex-col items-center min-w-[80px]'>
                            {match.status === 'DONE' ? (
                              <span className='text-2xl font-bold font-mono'>
                                {match.teamA.score} : {match.teamB.score}
                              </span>
                            ) : (
                              <span className='text-muted-foreground text-sm font-medium'>VS</span>
                            )}
                            <Badge
                              variant={
                                match.status === 'DONE'
                                  ? 'secondary'
                                  : match.status === 'LIVE'
                                    ? 'destructive'
                                    : 'outline'
                              }
                              className='mt-1 text-[10px]'
                            >
                              {match.status === 'DONE'
                                ? '종료'
                                : match.status === 'LIVE'
                                  ? 'LIVE'
                                  : '예정'}
                            </Badge>
                          </div>
                          <div
                            className={`text-left flex-1 ${match.winnerTeamId === match.teamB.id ? 'font-bold text-primary' : ''}`}
                          >
                            {match.teamB.name}
                          </div>
                        </div>
                      </div>

                      {match.status === 'UPCOMING' && (
                        <Button
                          size='sm'
                          className='ml-4'
                          onClick={() => navigate(`/dashboard/tournaments/${id}/match/${match.id}`)}
                        >
                          승부예측
                        </Button>
                      )}
                      {match.status !== 'UPCOMING' && (
                        <Button
                          variant='ghost'
                          size='sm'
                          className='ml-4'
                          onClick={() => navigate(`/dashboard/tournaments/${id}/match/${match.id}`)}
                        >
                          상세보기
                        </Button>
                      )}
                    </div>
                  </Card>
                ))
            ) : (
              <p className='text-center text-muted-foreground py-8'>예정된 경기가 없습니다.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* 참가 신청 (초대 코드) 모달 */}
      <Dialog open={isApplyModalOpen} onOpenChange={setIsApplyModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>대회 참가 신청</DialogTitle>
            <DialogDescription>
              &apos;{myLeadingTeam?.name}&apos; 팀으로 참가 신청합니다.
            </DialogDescription>
          </DialogHeader>
          <div className='space-y-4 py-4'>
            {tournament.isPrivate ? (
              <div className='space-y-2'>
                <Label htmlFor='inviteCode'>초대 코드</Label>
                <Input
                  id='inviteCode'
                  placeholder='초대 코드를 입력하세요'
                  value={inviteCodeInput}
                  onChange={(e) => {
                    setInviteCodeInput(e.target.value)
                    setApplyError('')
                  }}
                />
                {applyError && <p className='text-sm text-destructive'>{applyError}</p>}
              </div>
            ) : (
              <p>정말로 참가 신청하시겠습니까?</p>
            )}
          </div>
          <DialogFooter>
            <Button variant='outline' onClick={() => setIsApplyModalOpen(false)}>
              취소
            </Button>
            <Button onClick={handleApply}>신청하기</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 팀 상세 및 전술 조회 모달 */}
      <Dialog open={!!selectedTeamId} onOpenChange={() => setSelectedTeamId(null)}>
        <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
          <DialogHeader>
            <DialogTitle>{selectedTeamData?.team?.name}</DialogTitle>
            <DialogDescription>
              {selectedTeamData?.team?.description || '팀 설명이 없습니다.'}
            </DialogDescription>
          </DialogHeader>

          <div className='mt-4 space-y-6'>
            {/* 팀 멤버 정보 (간략) */}
            <div>
              <h4 className='mb-2 font-medium'>팀 멤버</h4>
              <div className='flex flex-wrap gap-2'>
                {selectedTeamData?.team?.members.map((member) => (
                  <Badge key={member.id} variant='secondary'>
                    {member.name} ({member.position}){member.role === 'leader' && ' 👑'}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 대표 전술 */}
            <div>
              <div className='mb-2 flex items-center justify-between'>
                <h4 className='font-medium'>대표 전술</h4>
                {selectedTeamData?.tactic && (
                  <Badge variant='outline'>{selectedTeamData.tactic.name}</Badge>
                )}
              </div>
              <TacticalBoardPreview
                tactic={selectedTeamData?.tactic}
                isLocked={selectedTeamData?.tactic?.isLocked}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

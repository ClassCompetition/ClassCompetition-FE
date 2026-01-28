import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useUser } from '@/contexts/UserContext'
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
import { ArrowLeft, Calendar, Trophy, Users, Target, Lock, Loader2 } from 'lucide-react'
import { matchService, tournamentService, teamService, tacticService } from '@/api'
import { TournamentBracket } from '@/components/tournament/TournamentBracket'
import { LeagueStandings } from '@/components/tournament/LeagueStandings'
import { LeagueMatches } from '@/components/tournament/LeagueMatches'
import { TeamSearch } from '@/components/tournament/TeamSearch'
import { ResultInputModal } from '@/components/tournament/ResultInputModal'
import { TacticalBoardPreview } from '@/components/tactics/TacticalBoardPreview'

export default function TournamentDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { user } = useUser() // ⭐ 실제 로그인한 사용자
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTeamId, setSelectedTeamId] = useState(null) // 참가 신청용
  const [selectedTeamIdForInfo, setSelectedTeamIdForInfo] = useState(null) // 팀 정보 조회용
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [inviteCodeInput, setInviteCodeInput] = useState('')
  const [applyError, setApplyError] = useState('')

  // API 상태 관리
  const [tournament, setTournament] = useState(null)
  const [bracketData, setBracketData] = useState([])
  const [leagueStandings, setLeagueStandings] = useState([])
  const [leagueMatches, setLeagueMatches] = useState([])
  const [participatingTeams, setParticipatingTeams] = useState([])
  const [myTeams, setMyTeams] = useState([]) // 사용자 팀 목록
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 결과 입력 모달 상태
  const [resultModalOpen, setResultModalOpen] = useState(false)
  const [resultMatch, setResultMatch] = useState(null)
  const [isSubmittingResult, setIsSubmittingResult] = useState(false)

  // 하이브리드: 토너먼트 시작 상태
  const [isStartingPlayoff, setIsStartingPlayoff] = useState(false)

  // 대회 포맷 확인
  const isLeagueFormat = tournament?.format === 'LEAGUE'
  const isHybrid = tournament?.format === 'HYBRID'

  // 하이브리드: 리그 경기가 모두 완료되었는지 확인
  const allLeagueMatchesCompleted = useMemo(() => {
    if (!isHybrid || !leagueMatches || leagueMatches.length === 0) return false
    return leagueMatches.every((match) => match.status === 'DONE')
  }, [isHybrid, leagueMatches])

  // 하이브리드: 토너먼트가 시작되었는지 확인 (토너먼트 stage 매치가 있는지)
  const playoffStarted = useMemo(() => {
    if (!isHybrid || !bracketData || bracketData.length === 0) return false
    return bracketData.some((round) => round.matches.some((m) => m.stage === 'TOURNAMENT'))
  }, [isHybrid, bracketData])

  // 결과 입력 클릭
  const handleResultClick = (match) => {
    // 매치 정보 정규화 (LeagueMatches와 Bracket의 데이터 구조가 다를 수 있음)
    setResultMatch({
      id: match.id,
      teamAId: match.teamAId || match.teamA.id,
      teamBId: match.teamBId || match.teamB.id,
      teamAName: match.teamAName || match.teamA?.name,
      teamBName: match.teamBName || match.teamB?.name,
      teamAScore: match.teamAScore ?? match.teamA?.score,
      teamBScore: match.teamBScore ?? match.teamB?.score,
    })
    setResultModalOpen(true)
  }

  // 결과 저장
  const handleResultSubmit = async (data) => {
    if (!resultMatch) return
    setIsSubmittingResult(true)
    try {
      await matchService.updateMatchResult(resultMatch.id, data)
      setResultModalOpen(false)
      // 데이터 새로고침
      // fetchTournament()를 다시 부르거나 로컬 상태 업데이트
      // 간단하게 전체 리로드
      window.location.reload()
    } catch (err) {
      console.error('Failed to update result:', err)
      alert(err.response?.data?.error?.message || '결과 저장 실패')
    } finally {
      setIsSubmittingResult(false)
    }
  }

  // 하이브리드: 토너먼트 대진표 생성
  const handleStartPlayoff = async () => {
    if (!confirm('리그전을 종료하고 토너먼트를 시작하시겠습니까?')) return

    setIsStartingPlayoff(true)
    try {
      await tournamentService.startPlayoff(id)
      alert('토너먼트 대진표가 생성되었습니다!')
      window.location.reload()
    } catch (err) {
      console.error('Failed to start playoff:', err)
      alert(err.response?.data?.error?.message || '토너먼트 시작 실패')
    } finally {
      setIsStartingPlayoff(false)
    }
  }

  const hybridStatus = useMemo(() => {
    if (!isHybrid) return null
    if (tournament?.status === 'RECRUITING' || tournament?.status === 'UPCOMING')
      return 'PRE_LEAGUE'

    // 리그 매치가 없는 경우
    if (!leagueMatches || leagueMatches.length === 0) return 'LEAGUE_NOT_GENERATED'

    // 리그 매치 진행 상황 확인
    const total = leagueMatches.length
    const completed = leagueMatches.filter((m) => m.status === 'DONE').length

    if (completed < total) return 'LEAGUE_IN_PROGRESS' // 아직 경기 남음
    if (!playoffStarted) return 'LEAGUE_COMPLETED' // 리그 끝, 토너먼트 전
    return 'TOURNAMENT_IN_PROGRESS' // 토너먼트 진행 중
  }, [isHybrid, tournament, leagueMatches, playoffStarted])

  // API에서 대회 정보 가져오기
  useEffect(() => {
    const fetchTournament = async () => {
      try {
        setLoading(true)
        setError(null)

        // 대회 상세 정보
        const tournamentResponse = await tournamentService.getTournamentById(id)
        setTournament(tournamentResponse.data.data)

        // 참가 팀 목록 가져오기
        const participantsRes = await tournamentService
          .getParticipants(id, 'ALL') // 👈 여기가 핵심입니다!
          .catch(() => ({ data: { data: [] } }))
        setParticipatingTeams(participantsRes.data.data || [])

        // 포맷에 따라 다른 데이터 로드
        // 포맷에 따라 다른 데이터 로드
        if (tournamentResponse.data.data.format === 'LEAGUE') {
          // 리그: 순위표 및 경기 일정
          const [standingsRes, matchesRes] = await Promise.all([
            tournamentService.getLeagueStandings(id).catch(() => ({ data: { data: [] } })),
            tournamentService.getLeagueMatches(id).catch(() => ({ data: { data: [] } })),
          ])
          setLeagueStandings(standingsRes.data.data || [])
          setLeagueMatches(matchesRes.data.data || [])
        } else if (tournamentResponse.data.data.format === 'HYBRID') {
          // 하이브리드: 리그 데이터 + 대진표 모두 로드
          const [standingsRes, matchesRes, bracketRes] = await Promise.all([
            tournamentService.getLeagueStandings(id).catch(() => ({ data: { data: [] } })),
            tournamentService.getLeagueMatches(id).catch(() => ({ data: { data: [] } })),
            tournamentService.getBracket(id).catch(() => ({ data: { data: [] } })),
          ])
          setLeagueStandings(standingsRes.data.data || [])
          setLeagueMatches(matchesRes.data.data || [])

          // 대진표 데이터 필터링: LEAGUE 스테이지 제외 (순수 토너먼트 라운드만 표시)
          const allBracketData = bracketRes.data.data || []
          const tournamentBracketData = allBracketData.filter((round) => {
            // 라운드 내의 매치 중 하나라도 TOURNAMENT 스테이지면 포함
            // 또는 roundName이 "X강" 등이면 포함 (간단히 매치 stage 체크)
            return round.matches.some((m) => m.stage === 'TOURNAMENT' || m.stage === 'PLAYOFF')
          })
          setBracketData(tournamentBracketData)
        } else {
          // 토너먼트: 대진표
          const bracketRes = await tournamentService
            .getBracket(id)
            .catch(() => ({ data: { data: [] } }))
          setBracketData(bracketRes.data.data || [])
        }
      } catch (err) {
        console.error('Failed to fetch tournament:', err)
        setError(err.response?.data?.error?.message || '대회 정보를 불러오는데 실패했습니다.')
      } finally {
        setLoading(false)
      }
    }

    const fetchMyTeams = async () => {
      if (!user) return
      try {
        const res = await teamService.getMyTeams()
        setMyTeams(res.data.data || [])
      } catch (err) {
        console.error('Failed to fetch my teams:', err)
      }
    }

    if (id) {
      fetchTournament()
    }
    fetchMyTeams()
  }, [id, user])

  // 사용자의 팀 찾기 (Leader인 팀들)
  const myLeadingTeams = useMemo(() => {
    return myTeams.filter((t) => t.currentUserRole === 'leader')
  }, [myTeams])

  const userTeams = useMemo(() => {
    return myTeams
  }, [myTeams])

  // 현재 사용자가 이 대회에 참가 중인지 확인
  const isParticipating = useMemo(() => {
    if (
      !participatingTeams ||
      participatingTeams.length === 0 ||
      !myLeadingTeams ||
      myLeadingTeams.length === 0
    )
      return false
    return myLeadingTeams.some((userTeam) => participatingTeams.some((pt) => pt.id === userTeam.id))
  }, [participatingTeams, myLeadingTeams])

  // 현재 사용자가 이 대회 관리자인지 확인
  const isManager = useMemo(() => {
    if (!tournament || !user) return false
    console.log('🔍 Manager Check:', {
      tournamentManagerId: tournament.managerId,
      currentUserId: user.id,
      isEqual: tournament.managerId === user.id,
    })
    return tournament.managerId === user.id // ⭐ 실제 사용자 ID 비교
  }, [tournament, user])

  // 참가 중인 팀 이름
  const participatingTeamName = useMemo(() => {
    if (!isParticipating || !participatingTeams || participatingTeams.length === 0) return null
    const team = userTeams.find((userTeam) =>
      participatingTeams.some((pt) => pt.id === userTeam.id),
    )
    return team?.name
  }, [isParticipating, userTeams, participatingTeams])

  // 참가 신청 핸들러
  const handleApply = async (teamId) => {
    if (!teamId) return

    if (tournament.isPrivate) {
      if (inviteCodeInput !== tournament.inviteCode) {
        setApplyError('초대 코드가 일치하지 않습니다.')
        return
      }
    }

    try {
      await tournamentService.joinTournament(id, {
        teamId: teamId,
        inviteCode: inviteCodeInput,
      })
      alert('참가 신청이 완료되었습니다!')
      setIsApplyModalOpen(false)
      setInviteCodeInput('')

      // 참가 팀 목록 및 내 팀 정보 새로고침
      const [participantsRes, tournamentRes] = await Promise.all([
        tournamentService.getParticipants(id, 'ALL'), // 👈 여기 수정
        tournamentService.getTournamentById(id),
      ])
      setParticipatingTeams(participantsRes.data.data || [])
      setTournament(tournamentRes.data.data)

      // 페이지 전체를 새로고침하여 모든 상태 업데이트
      window.location.reload()
    } catch (err) {
      console.error('Join tournament failed:', err)
      setApplyError(err.response?.data?.error?.message || '참가 신청에 실패했습니다.')
    }
  }

  // 선택된 팀 정보 및 전술 fetching
  const [selectedTeamInfo, setSelectedTeamInfo] = useState(null)

  useEffect(() => {
    const fetchTeamDetails = async () => {
      if (!selectedTeamIdForInfo || !participatingTeams) {
        setSelectedTeamInfo(null)
        return
      }

      try {
        // 1. ⭐️ [변경] 참가 팀 목록에서 찾지 않고, API로 최신 상세 정보(멤버 포함)를 가져옴
        const teamRes = await teamService.getTeam(selectedTeamIdForInfo) // 또는 getTeamById
        const team = teamRes.data.data

        let tactic = null
        // 팀의 대표 전술 ID가 있다면 조회
        if (team.representativeTacticId) {
          const res = await tacticService
            .getTacticById(team.representativeTacticId)
            .catch(() => null)
          tactic = res?.data?.data
        } else if (team.representativeTactic?.id) {
          // 혹시 team 정보 안에 전술 객체가 일부 들어있는 경우
          const res = await tacticService
            .getTacticById(team.representativeTactic.id)
            .catch(() => null)
          tactic = res?.data?.data
        }

        // 권한 확인 (내 팀 or 관리자 or 공개 전술)
        const isMyTeam = myTeams.some((t) => t.id === team.id)
        const isManagerOfTournament = isManager // 상단 useMemo 변수 활용

        const canViewTactic = isMyTeam || isManagerOfTournament || tactic?.isPublic

        setSelectedTeamInfo({
          team,
          tactic: tactic ? { ...tactic, isLocked: !canViewTactic } : null,
        })
      } catch (err) {
        console.error('Failed to fetch team details:', err)
        const basicInfo = participatingTeams.find((t) => t.id === selectedTeamIdForInfo)
        setSelectedTeamInfo({ team: basicInfo, tactic: null })
      }
    }

    fetchTeamDetails()
  }, [selectedTeamIdForInfo, participatingTeams, myLeadingTeams, isManager, user, myTeams])

  // 필터링된 팀 목록
  const filteredTeams = useMemo(() => {
    if (!participatingTeams || participatingTeams.length === 0) return []

    if (!searchTerm) return participatingTeams
    return participatingTeams.filter((t) =>
      t.name?.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [participatingTeams, searchTerm])

  const statusColors = {
    RECRUITING: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    UPCOMING: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    ONGOING: 'bg-green-500/10 text-green-500 border-green-500/20',
    ENDED: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
  }

  const statusLabels = {
    RECRUITING: '모집 중',
    UPCOMING: '예정',
    ONGOING: '진행 중',
    ENDED: '완료',
  }

  // ⭐️ [추가] 팀 클릭 시 상세 정보(멤버, 전술) 불러오는 로직
  useEffect(() => {
    const fetchTeamDetails = async () => {
      if (!selectedTeamIdForInfo) {
        setSelectedTeamInfo(null)
        return
      }

      try {
        // 1. 팀 상세 정보 가져오기 (멤버 리스트 포함)
        const teamRes = await teamService.getTeamById(selectedTeamIdForInfo)
        const teamData = teamRes.data.data

        let tacticData = null

        // 2. 대표 전술 정보 가져오기
        const tacticId = teamData.representativeTacticId || teamData.representativeTactic?.id

        if (tacticId) {
          try {
            const tacticRes = await tacticService.getTacticById(tacticId)
            tacticData = tacticRes.data.data
          } catch (e) {
            console.log('전술 정보 로드 실패 (비공개거나 삭제됨)')
          }
        }

        // 3. 데이터 저장
        setSelectedTeamInfo({ team: teamData, tactic: tacticData })
      } catch (err) {
        console.error('팀 상세 정보 로드 실패:', err)
        // 에러 시 기본 정보라도 보여주기
        const basicInfo = participatingTeams.find((t) => t.id === selectedTeamIdForInfo)
        setSelectedTeamInfo({ team: basicInfo, tactic: null })
      }
    }

    fetchTeamDetails()
  }, [selectedTeamIdForInfo, participatingTeams])

  // 로딩 중
  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <div className='text-center'>
          <Loader2 className='h-8 w-8 animate-spin mx-auto mb-4 text-primary' />
          <p className='text-muted-foreground'>대회 정보를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  // 에러 발생
  if (error) {
    return (
      <div className='max-w-2xl mx-auto'>
        <Card className='p-8 text-center'>
          <div className='text-red-500 mb-4'>
            <Trophy className='h-12 w-12 mx-auto opacity-50' />
          </div>
          <h2 className='text-xl font-bold mb-2'>대회를 불러올 수 없습니다</h2>
          <p className='text-muted-foreground mb-4'>{error}</p>
          <Button onClick={() => navigate('/dashboard/tournaments')}>대회 목록으로 돌아가기</Button>
        </Card>
      </div>
    )
  }

  // 대회 정보가 없을 때
  if (!tournament) {
    return (
      <div className='max-w-2xl mx-auto'>
        <Card className='p-8 text-center'>
          <h2 className='text-xl font-bold mb-2'>대회를 찾을 수 없습니다</h2>
          <Button onClick={() => navigate('/dashboard/tournaments')}>대회 목록으로 돌아가기</Button>
        </Card>
      </div>
    )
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

      {/* 하이브리드: 토너먼트 시작 버튼 (관리자 전용) */}
      {isHybrid &&
        isManager &&
        tournament.status === 'ONGOING' &&
        allLeagueMatchesCompleted &&
        !playoffStarted && (
          <div className='mb-6 rounded-lg border border-green-200 bg-green-50 p-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <div className='rounded-full bg-green-100 p-2'>
                  <Trophy className='h-4 w-4 text-green-600' />
                </div>
                <div>
                  <p className='font-semibold text-green-800'>리그전이 종료되었습니다</p>
                  <p className='text-sm text-green-600'>
                    모든 리그 경기가 완료되었습니다. 토너먼트 대진표를 생성할 수 있습니다.
                  </p>
                </div>
              </div>
              <Button
                className='bg-green-600 hover:bg-green-700 text-white'
                onClick={handleStartPlayoff}
                disabled={isStartingPlayoff}
              >
                {isStartingPlayoff ? '생성 중...' : '토너먼트 시작'}
              </Button>
            </div>
          </div>
        )}

      {tournament.status === 'UPCOMING' || tournament.status === 'RECRUITING' || isParticipating ? (
        <div className='mb-6 space-y-4'>
          {myLeadingTeams.length > 0 ? (
            myLeadingTeams.map((team) => {
              // 1. 이 팀이 현재 대회에 참가(또는 신청) 명단에 있는지 확인
              // (참가 팀 목록에는 승인된 팀뿐만 아니라 PENDING 상태인 팀도 포함되어 있다고 가정)
              // 만약 백엔드 getParticipants가 APPROVED만 준다면, 사용자의 신청 내역을 별도로 확인해야 할 수 있음.
              // 하지만 앞선 코드 흐름상 participatingTeams에 내 팀이 포함되는 것으로 보임.
              const participation = participatingTeams.find((pt) => pt.id === team.id)

              // 2. 종목 일치 여부 확인
              const isSportMatch = team.sportType === tournament.sportType

              // 3. 상태에 따른 UI 결정
              let statusBadge = null
              let actionButton = null

              if (participation) {
                // A. 이미 신청/참가한 경우
                const isApproved =
                  participation.status === 'APPROVED' || participation.joinStatus === 'APPROVED'

                statusBadge = (
                  <div
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      isApproved ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {isApproved ? '참가 확정' : '승인 대기 중'}
                  </div>
                )

                actionButton = (
                  <Button variant='outline' disabled className='opacity-50'>
                    신청 완료
                  </Button>
                )
              } else if (isSportMatch) {
                // B. 신청 가능 (종목 일치 & 미신청)
                statusBadge = (
                  <div className='text-sm text-muted-foreground'>
                    대회에 참가 신청할 수 있습니다.
                  </div>
                )

                actionButton = (
                  <Button
                    onClick={() => {
                      setSelectedTeamId(team.id)
                      setIsApplyModalOpen(true)
                    }}
                  >
                    참가 신청
                  </Button>
                )
              } else {
                // C. 종목 불일치
                statusBadge = (
                  <div className='text-sm text-red-500'>
                    종목 불일치 (팀: {team.sport}, 대회: {tournament.sport})
                  </div>
                )

                actionButton = (
                  <Button variant='ghost' disabled>
                    불가
                  </Button>
                )
              }

              return (
                <div
                  key={team.id}
                  className={`flex items-center justify-between rounded-lg border p-4 ${
                    participation ? 'border-blue-200 bg-blue-50' : 'border-primary/20 bg-primary/5'
                  }`}
                >
                  <div>
                    <div className='flex items-center gap-2'>
                      <p className='font-semibold text-foreground'>{team.name}</p>
                      {/* 참가 중인 팀이면 뱃지 추가 */}
                      {participation && <Trophy className='h-4 w-4 text-blue-600' />}
                    </div>
                    <div className='mt-1'>{statusBadge}</div>
                  </div>
                  {actionButton}
                </div>
              )
            })
          ) : (
            <div className='rounded-lg border border-muted bg-muted/30 p-4 text-center text-muted-foreground'>
              <p className='font-medium'>참가할 수 있는 팀이 없습니다.</p>
              <Button
                variant='link'
                className='mt-2 h-auto p-0 text-primary'
                onClick={() => navigate('/dashboard/team/create')}
              >
                팀 만들러 가기 &rarr;
              </Button>
            </div>
          )}
        </div>
      ) : null}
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
                    ? participatingTeams.find((t) => t.id === tournament.winnerId)?.name ||
                      tournament.teams?.find((t) => t.id === tournament.winnerId)?.name ||
                      '우승팀'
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
                  {tournament.startDate
                    ? new Date(tournament.startDate).toISOString().split('T')[0]
                    : '2026-01-20'}{' '}
                  ~{' '}
                  {tournament.endDate
                    ? new Date(tournament.endDate).toISOString().split('T')[0]
                    : ''}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* 탭 콘텐츠 */}
      <Tabs
        defaultValue={isLeagueFormat || tournament.format === 'HYBRID' ? 'standings' : 'bracket'}
        className='w-full'
      >
        <TabsList
          className={`grid w-full max-w-md ${tournament.format === 'HYBRID' ? 'grid-cols-4' : 'grid-cols-3'}`}
        >
          {isLeagueFormat ? (
            <>
              <TabsTrigger value='standings'>순위표</TabsTrigger>
              <TabsTrigger value='teams'>참가팀</TabsTrigger>
              <TabsTrigger value='matches'>경기 일정</TabsTrigger>
            </>
          ) : tournament.format === 'HYBRID' ? (
            <>
              <TabsTrigger value='standings'>리그 순위</TabsTrigger>
              <TabsTrigger value='bracket'>대진표</TabsTrigger>
              <TabsTrigger value='teams'>참가팀</TabsTrigger>
              <TabsTrigger value='matches'>리그 경기</TabsTrigger>
            </>
          ) : (
            <>
              <TabsTrigger value='bracket'>대진표</TabsTrigger>
              <TabsTrigger value='teams'>참가팀</TabsTrigger>
              <TabsTrigger value='matches'>경기 목록</TabsTrigger>
            </>
          )}
        </TabsList>

        {/* 리그 순위표 탭 */}
        {(isLeagueFormat || tournament.format === 'HYBRID') && (
          <TabsContent value='standings' className='mt-6'>
            <LeagueStandings standings={leagueStandings} userTeamId={myLeadingTeams[0]?.id} />
          </TabsContent>
        )}

        {/* 토너먼트 대진표 탭 */}
        {!isLeagueFormat && (
          <TabsContent value='bracket' className='mt-6'>
            <TournamentBracket
              bracketData={bracketData}
              isManager={isManager}
              onMatchClick={handleResultClick}
            />
          </TabsContent>
        )}

        {isHybrid && isManager && (
          <div className='mb-6 space-y-4'>
            {/* 1. 리그 진행 중 상태 표시 */}
            {hybridStatus === 'LEAGUE_IN_PROGRESS' && (
              <div className='rounded-lg border border-blue-200 bg-blue-50 p-4'>
                <div className='flex items-center gap-3'>
                  <div className='rounded-full bg-blue-100 p-2'>
                    <Loader2 className='h-4 w-4 text-blue-600 animate-spin-slow' />
                  </div>
                  <div>
                    <p className='font-semibold text-blue-800'>예선 리그 진행 중</p>
                    <p className='text-sm text-blue-600'>
                      모든 리그 경기 결과를 입력해야 본선 토너먼트를 시작할 수 있습니다. (진행률:{' '}
                      {leagueMatches.filter((m) => m.status === 'DONE').length} /{' '}
                      {leagueMatches.length})
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 2. 리그 종료 & 토너먼트 시작 가능 상태 */}
            {hybridStatus === 'LEAGUE_COMPLETED' && (
              <div className='rounded-lg border border-green-200 bg-green-50 p-4 animate-in fade-in slide-in-from-top-2'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-full bg-green-100 p-2'>
                      <Trophy className='h-4 w-4 text-green-600' />
                    </div>
                    <div>
                      <p className='font-semibold text-green-800'>리그전 종료 완료</p>
                      <p className='text-sm text-green-600'>
                        각 조의 상위 팀을 선발하여 본선 토너먼트 대진표를 생성할 수 있습니다.
                      </p>
                    </div>
                  </div>
                  <Button
                    className='bg-green-600 hover:bg-green-700 text-white shadow-sm'
                    onClick={handleStartPlayoff}
                    disabled={isStartingPlayoff}
                  >
                    {isStartingPlayoff ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        생성 중...
                      </>
                    ) : (
                      '토너먼트 대진표 생성'
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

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
                onClick={() => setSelectedTeamIdForInfo(team.id)}
              >
                <h4 className='font-semibold'>{team.name}</h4>
                <div className='mt-3 space-y-2 text-sm text-muted-foreground'>
                  <div className='flex justify-between'>
                    <span>멤버 수</span>
                    <span className='font-medium text-foreground'>
                      {team.members?.length || 0}명
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span>전적</span>
                    <span className='font-medium text-foreground'>
                      {team.wins || 0}승 {team.losses || 0}패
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

        {/* 경기 목록/일정 탭 */}
        <TabsContent value='matches' className='mt-6'>
          {isLeagueFormat || tournament.format === 'HYBRID' ? (
            <LeagueMatches
              matches={leagueMatches}
              onMatchClick={(match) => navigate(`/dashboard/tournaments/${id}/match/${match.id}`)}
              userTeamId={myLeadingTeams[0]?.id}
              isManager={isManager}
              onResultClick={handleResultClick}
            />
          ) : (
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
                                <span className='text-muted-foreground text-sm font-medium'>
                                  VS
                                </span>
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
                          <div className='flex gap-2 ml-4'>
                            {isManager && (
                              <Button
                                size='sm'
                                variant='outline'
                                onClick={() => handleResultClick(match)}
                              >
                                결과 입력
                              </Button>
                            )}
                            <Button
                              size='sm'
                              onClick={() =>
                                navigate(`/dashboard/tournaments/${id}/match/${match.id}`)
                              }
                            >
                              승부예측
                            </Button>
                          </div>
                        )}
                        {match.status !== 'UPCOMING' && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='ml-4'
                            onClick={() =>
                              navigate(`/dashboard/tournaments/${id}/match/${match.id}`)
                            }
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
          )}
        </TabsContent>
      </Tabs>

      {/* 참가 신청 (초대 코드) 모달 */}
      <Dialog open={isApplyModalOpen} onOpenChange={setIsApplyModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>대회 참가 신청</DialogTitle>
            <DialogDescription>선택한 팀으로 대회에 참가 신청합니다.</DialogDescription>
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
            <Button onClick={() => handleApply(selectedTeamId)}>신청하기</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 팀 상세 및 전술 조회 모달 */}
      <Dialog open={!!selectedTeamIdForInfo} onOpenChange={() => setSelectedTeamIdForInfo(null)}>
        <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
          <DialogHeader>
            <DialogTitle>{selectedTeamInfo?.team?.name}</DialogTitle>
            <DialogDescription>
              {selectedTeamInfo?.team?.description || '팀 설명이 없습니다.'}
            </DialogDescription>
          </DialogHeader>

          <div className='mt-4 space-y-6'>
            {/* 팀 멤버 정보 (간략) */}
            <div>
              <h4 className='mb-2 font-medium'>팀 멤버</h4>
              <div className='flex flex-wrap gap-2'>
                {selectedTeamInfo?.team?.members && selectedTeamInfo.team.members.length > 0 ? (
                  selectedTeamInfo.team.members.map((member) => {
                    // 1. 이름 가져오기 (User 테이블 연결 확인)
                    const displayName =
                      member.user?.name || member.user?.nickname || member.name || '이름 없음'

                    // 2. 포지션 표시 (없으면 빈칸)
                    const displayPos = member.position ? `(${member.position})` : ''

                    return (
                      <Badge key={member.id} variant='secondary' className='px-3 py-1'>
                        {displayName} <span className='ml-1 opacity-70'>{displayPos}</span>
                        {member.role === 'leader' && ' 👑'}
                      </Badge>
                    )
                  })
                ) : (
                  <p className='text-sm text-muted-foreground'>멤버 정보가 없습니다.</p>
                )}
              </div>
            </div>

            {/* 대표 전술 (기존 코드 유지) */}
            <div>
              <div className='mb-2 flex items-center justify-between'>
                <h4 className='font-medium'>대표 전술</h4>
                {selectedTeamInfo?.tactic && (
                  <Badge variant='outline'>{selectedTeamInfo.tactic.name}</Badge>
                )}
              </div>
              <div className='rounded-lg border bg-muted/10 p-1'>
                <TacticalBoardPreview
                  tactic={selectedTeamInfo?.tactic}
                  isLocked={selectedTeamInfo?.tactic?.isLocked}
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ResultInputModal
        isOpen={resultModalOpen}
        onClose={() => setResultModalOpen(false)}
        match={resultMatch}
        onSubmit={handleResultSubmit}
        isSubmitting={isSubmittingResult}
      />
    </div>
  )
}

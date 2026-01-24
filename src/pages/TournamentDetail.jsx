import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Calendar, Trophy, Users, Target } from 'lucide-react'

// 임시 데이터
const mockTournament = {
  id: '1',
  name: '2024 학급 축구 대회',
  sport: '축구',
  format: '단일 토너먼트',
  status: 'ongoing',
  maxTeams: 8,
  currentTeams: 6,
  startDate: '2024-03-01',
  endDate: '2024-03-15',
  description: '학급 간 친선 축구 대회입니다.',
}

const mockBracket = [
  {
    round: '8강',
    matches: [
      { team1: '1반', team2: '2반', score1: 2, score2: 1, status: 'completed' },
      { team1: '3반', team2: '4반', score1: null, score2: null, status: 'upcoming' },
      { team1: '5반', team2: '6반', score1: 3, score2: 0, status: 'completed' },
      { team1: '7반', team2: '8반', score1: null, score2: null, status: 'upcoming' },
    ],
  },
  {
    round: '준결승',
    matches: [
      { team1: '1반', team2: 'TBD', score1: null, score2: null, status: 'pending' },
      { team1: '5반', team2: 'TBD', score1: null, score2: null, status: 'pending' },
    ],
  },
  {
    round: '결승',
    matches: [{ team1: 'TBD', team2: 'TBD', score1: null, score2: null, status: 'pending' }],
  },
]

const mockTeams = [
  { id: 1, name: '1반', members: 15, wins: 2, losses: 0 },
  { id: 2, name: '2반', members: 14, wins: 1, losses: 1 },
  { id: 3, name: '3반', members: 16, wins: 1, losses: 0 },
  { id: 4, name: '4반', members: 15, wins: 0, losses: 1 },
  { id: 5, name: '5반', members: 17, wins: 2, losses: 0 },
  { id: 6, name: '6반', members: 14, wins: 0, losses: 1 },
]

export default function TournamentDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [tournament] = useState(mockTournament)

  const statusColors = {
    upcoming: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    ongoing: 'bg-green-500/10 text-green-500 border-green-500/20',
    completed: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
  }

  const statusLabels = {
    upcoming: '예정',
    ongoing: '진행 중',
    completed: '완료',
  }

  return (
    <div className='max-w-6xl'>
      <div className='mb-6'>
        <Button variant='ghost' size='sm' onClick={() => navigate('/dashboard/tournaments')}>
          <ArrowLeft className='mr-2 h-4 w-4' />
          돌아가기
        </Button>
      </div>

      {/* 대회 헤더 */}
      <div className='mb-6'>
        <div className='flex items-start justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-foreground'>{tournament.name}</h1>
            <p className='mt-2 text-muted-foreground'>{tournament.description}</p>
          </div>
          <Badge className={statusColors[tournament.status]}>
            {statusLabels[tournament.status]}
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
                <p className='text-sm text-muted-foreground'>형식</p>
                <p className='font-semibold'>{tournament.format}</p>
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
                <p className='font-semibold'>
                  {tournament.currentTeams}/{tournament.maxTeams}
                </p>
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
                  {tournament.startDate} ~ {tournament.endDate}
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
          <TabsTrigger value='schedule'>일정</TabsTrigger>
        </TabsList>

        {/* 대진표 탭 */}
        <TabsContent value='bracket' className='mt-6'>
          <div className='space-y-8'>
            {mockBracket.map((round, roundIdx) => (
              <div key={roundIdx}>
                <h3 className='mb-4 text-lg font-semibold'>{round.round}</h3>
                <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-2'>
                  {round.matches.map((match, matchIdx) => (
                    <Card key={matchIdx} className='p-4'>
                      <div className='space-y-3'>
                        <div className='flex items-center justify-between'>
                          <span className='font-medium'>{match.team1}</span>
                          {match.score1 !== null && (
                            <span className='text-2xl font-bold'>{match.score1}</span>
                          )}
                        </div>
                        <div className='h-px bg-border' />
                        <div className='flex items-center justify-between'>
                          <span className='font-medium'>{match.team2}</span>
                          {match.score2 !== null && (
                            <span className='text-2xl font-bold'>{match.score2}</span>
                          )}
                        </div>
                        <div className='mt-3'>
                          {match.status === 'completed' && (
                            <Badge variant='secondary'>경기 종료</Badge>
                          )}
                          {match.status === 'upcoming' && <Badge variant='outline'>예정</Badge>}
                          {match.status === 'pending' && (
                            <Badge variant='outline'>대기 중</Badge>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* 참가팀 탭 */}
        <TabsContent value='teams' className='mt-6'>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {mockTeams.map((team) => (
              <Card key={team.id} className='p-4'>
                <h4 className='font-semibold'>{team.name}</h4>
                <div className='mt-3 space-y-2 text-sm text-muted-foreground'>
                  <div className='flex justify-between'>
                    <span>멤버 수</span>
                    <span className='font-medium text-foreground'>{team.members}명</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>승/패</span>
                    <span className='font-medium text-foreground'>
                      {team.wins}승 {team.losses}패
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 일정 탭 */}
        <TabsContent value='schedule' className='mt-6'>
          <Card className='p-6'>
            <p className='text-center text-muted-foreground'>대회 일정이 곧 업데이트됩니다.</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

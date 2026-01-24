import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Trophy,
  Users,
  Target,
  Calendar,
  TrendingUp,
  ArrowRight,
  Clock,
  Gamepad2,
} from 'lucide-react'

// Mock data
const upcomingMatches = [
  {
    id: 1,
    tournament: '2026 학과 대항전',
    teamA: '컴공 Tigers',
    teamB: '전자 Eagles',
    date: '2026.01.25',
    time: '14:00',
    sport: 'LoL',
    predictionA: 65,
    predictionB: 35,
  },
  {
    id: 2,
    tournament: '사내 풋살 리그',
    teamA: '개발팀 FC',
    teamB: '마케팅 United',
    date: '2026.01.26',
    time: '18:00',
    sport: '풋살',
    predictionA: 48,
    predictionB: 52,
  },
]

const myTeams = [
  {
    id: 1,
    name: '컴공 Tigers',
    sport: 'LoL',
    members: 5,
    maxMembers: 5,
    role: '팀장',
  },
  {
    id: 2,
    name: '개발팀 FC',
    sport: '풋살',
    members: 8,
    maxMembers: 10,
    role: '팀원',
  },
]

const recentPredictions = [
  { id: 1, match: '컴공 vs 기계', picked: '컴공', result: 'win', points: 150 },
  { id: 2, match: '전자 vs 화공', picked: '화공', result: 'lose', points: -100 },
  { id: 3, match: '개발팀 vs 디자인팀', picked: '개발팀', result: 'win', points: 200 },
]

export default function Dashboard() {
  return (
    <div className='space-y-6'>
      {/* Welcome Section */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>안녕하세요!</h1>
          <p className='mt-1 text-muted-foreground'>
            오늘의 경기 일정과 팀 현황을 확인하세요.
          </p>
        </div>
        <div className='flex gap-2'>
          <Link to='/dashboard/teams/create'>
            <Button variant='outline' size='sm'>
              <Users className='mr-2 h-4 w-4' />팀 만들기
            </Button>
          </Link>
          <Link to='/dashboard/tournaments/create'>
            <Button size='sm' className='bg-primary text-primary-foreground hover:bg-primary/90'>
              <Trophy className='mr-2 h-4 w-4' />대회 개설
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {[
          {
            title: '참여 중인 팀',
            value: '2',
            icon: Users,
            change: '+1 이번 달',
          },
          {
            title: '진행 중인 대회',
            value: '3',
            icon: Trophy,
            change: '2개 예정',
          },
          {
            title: '예측 적중률',
            value: '67%',
            icon: TrendingUp,
            change: '+5% 이번 주',
          },
          {
            title: '다음 경기',
            value: '2일',
            icon: Calendar,
            change: '1.25 (토)',
          },
        ].map((stat) => (
          <Card key={stat.title} className='border-border bg-card'>
            <CardContent className='pt-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-muted-foreground'>{stat.title}</p>
                  <p className='mt-1 text-2xl font-bold text-foreground'>{stat.value}</p>
                  <p className='mt-1 text-xs text-muted-foreground'>{stat.change}</p>
                </div>
                <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                  <stat.icon className='h-6 w-6 text-primary' />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className='grid gap-6 lg:grid-cols-2'>
        {/* Upcoming Matches */}
        <Card className='border-border bg-card'>
          <CardHeader className='flex flex-row items-center justify-between'>
            <div>
              <CardTitle className='text-foreground'>다가오는 경기</CardTitle>
              <CardDescription>예측에 참여하고 포인트를 획득하세요</CardDescription>
            </div>
            <Link to='/dashboard/tournaments'>
              <Button variant='ghost' size='sm'>
                전체 보기
                <ArrowRight className='ml-1 h-4 w-4' />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className='space-y-4'>
            {upcomingMatches.map((match) => (
              <div key={match.id} className='rounded-lg border border-border bg-muted/30 p-4'>
                <div className='mb-3 flex items-center justify-between'>
                  <Badge variant='outline' className='text-xs'>
                    {match.sport === 'LoL' ? (
                      <Gamepad2 className='mr-1 h-3 w-3' />
                    ) : (
                      <Target className='mr-1 h-3 w-3' />
                    )}
                    {match.sport}
                  </Badge>
                  <div className='flex items-center gap-1 text-xs text-muted-foreground'>
                    <Clock className='h-3 w-3' />
                    {match.date} {match.time}
                  </div>
                </div>

                <div className='mb-3 flex items-center justify-between'>
                  <div className='flex-1 text-center'>
                    <p className='font-semibold text-foreground'>{match.teamA}</p>
                    <p className='text-sm text-primary'>{match.predictionA}%</p>
                  </div>
                  <div className='px-4 text-lg font-bold text-muted-foreground'>VS</div>
                  <div className='flex-1 text-center'>
                    <p className='font-semibold text-foreground'>{match.teamB}</p>
                    <p className='text-sm text-accent'>{match.predictionB}%</p>
                  </div>
                </div>

                <div className='mb-3 h-2 overflow-hidden rounded-full bg-muted'>
                  <div
                    className='h-full bg-primary transition-all'
                    style={{ width: `${match.predictionA}%` }}
                  />
                </div>

                <Link to={`/dashboard/tournaments/${match.id}`}>
                  <Button variant='outline' size='sm' className='w-full bg-transparent'>
                    예측 참여하기
                  </Button>
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* My Teams */}
        <Card className='border-border bg-card'>
          <CardHeader className='flex flex-row items-center justify-between'>
            <div>
              <CardTitle className='text-foreground'>내 팀</CardTitle>
              <CardDescription>참여 중인 팀 목록</CardDescription>
            </div>
            <Link to='/dashboard/teams'>
              <Button variant='ghost' size='sm'>
                전체 보기
                <ArrowRight className='ml-1 h-4 w-4' />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className='space-y-4'>
            {myTeams.map((team) => (
              <Link key={team.id} to={`/dashboard/teams/${team.id}`} className='block'>
                <div className='rounded-lg border border-border bg-muted/30 p-4 transition-colors hover:border-primary/50'>
                  <div className='mb-3 flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10'>
                        {team.sport === 'LoL' ? (
                          <Gamepad2 className='h-5 w-5 text-primary' />
                        ) : (
                          <Target className='h-5 w-5 text-primary' />
                        )}
                      </div>
                      <div>
                        <p className='font-semibold text-foreground'>{team.name}</p>
                        <p className='text-xs text-muted-foreground'>{team.sport}</p>
                      </div>
                    </div>
                    <Badge
                      variant={team.role === '팀장' ? 'default' : 'secondary'}
                      className={
                        team.role === '팀장'
                          ? 'bg-primary/10 text-primary hover:bg-primary/20'
                          : ''
                      }
                    >
                      {team.role}
                    </Badge>
                  </div>

                  <div className='space-y-2'>
                    <div className='flex items-center justify-between text-sm'>
                      <span className='text-muted-foreground'>팀원</span>
                      <span className='text-foreground'>
                        {team.members}/{team.maxMembers}명
                      </span>
                    </div>
                    <Progress value={(team.members / team.maxMembers) * 100} className='h-2' />
                  </div>
                </div>
              </Link>
            ))}

            <Link to='/dashboard/teams/join'>
              <Button variant='outline' className='w-full bg-transparent'>
                초대 코드로 팀 참가하기
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Predictions */}
      <Card className='border-border bg-card'>
        <CardHeader>
          <CardTitle className='text-foreground'>최근 예측 기록</CardTitle>
          <CardDescription>나의 승부 예측 결과</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead>
                <tr className='border-b border-border text-left text-sm text-muted-foreground'>
                  <th className='pb-3 font-medium'>경기</th>
                  <th className='pb-3 font-medium'>예측</th>
                  <th className='pb-3 font-medium'>결과</th>
                  <th className='pb-3 text-right font-medium'>포인트</th>
                </tr>
              </thead>
              <tbody className='text-sm'>
                {recentPredictions.map((pred) => (
                  <tr key={pred.id} className='border-b border-border/50'>
                    <td className='py-3 text-foreground'>{pred.match}</td>
                    <td className='py-3 text-foreground'>{pred.picked}</td>
                    <td className='py-3'>
                      <Badge
                        variant={pred.result === 'win' ? 'default' : 'destructive'}
                        className={
                          pred.result === 'win'
                            ? 'bg-primary/10 text-primary hover:bg-primary/20'
                            : ''
                        }
                      >
                        {pred.result === 'win' ? '적중' : '실패'}
                      </Badge>
                    </td>
                    <td
                      className={`py-3 text-right font-medium ${
                        pred.points > 0 ? 'text-primary' : 'text-destructive'
                      }`}
                    >
                      {pred.points > 0 ? '+' : ''}
                      {pred.points} P
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

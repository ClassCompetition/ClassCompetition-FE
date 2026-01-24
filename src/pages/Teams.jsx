import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Users, Plus, Search, Gamepad2, Target, Crown, UserPlus } from 'lucide-react'

// Mock data
const myTeams = [
  {
    id: '1',
    name: '컴공 Tigers',
    sport: 'LoL',
    sportType: 'lol',
    members: 5,
    maxMembers: 5,
    role: 'leader',
    inviteCode: 'TIGER2026',
    wins: 8,
    losses: 2,
    pendingRequests: 3,
  },
  {
    id: '2',
    name: '개발팀 FC',
    sport: '풋살',
    sportType: 'futsal',
    members: 8,
    maxMembers: 10,
    role: 'member',
    inviteCode: 'DEVFC01',
    wins: 5,
    losses: 3,
    pendingRequests: 0,
  },
  {
    id: '3',
    name: '농구 동호회',
    sport: '농구',
    sportType: 'basketball',
    members: 7,
    maxMembers: 12,
    role: 'member',
    inviteCode: 'BASKET26',
    wins: 3,
    losses: 4,
    pendingRequests: 0,
  },
]

const getSportIcon = (sportType) => {
  switch (sportType) {
    case 'lol':
      return Gamepad2
    default:
      return Target
  }
}

export default function Teams() {
  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>내 팀</h1>
          <p className='mt-1 text-muted-foreground'>
            참여 중인 팀을 관리하고 새로운 팀에 참가하세요.
          </p>
        </div>
        <div className='flex gap-2'>
          <Link to='/dashboard/teams/join'>
            <Button variant='outline' size='sm'>
              <UserPlus className='mr-2 h-4 w-4' />
              팀 참가
            </Button>
          </Link>
          <Link to='/dashboard/teams/create'>
            <Button size='sm' className='bg-primary text-primary-foreground hover:bg-primary/90'>
              <Plus className='mr-2 h-4 w-4' />팀 만들기
            </Button>
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className='relative max-w-md'>
        <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
        <Input placeholder='팀 이름으로 검색...' className='pl-10' />
      </div>

      {/* Teams Grid */}
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {myTeams.map((team) => {
          const SportIcon = getSportIcon(team.sportType)
          return (
            <Link key={team.id} to={`/dashboard/teams/${team.id}`}>
              <Card className='h-full border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5'>
                <CardHeader className='pb-3'>
                  <div className='flex items-start justify-between'>
                    <div className='flex items-center gap-3'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
                        <SportIcon className='h-6 w-6 text-primary' />
                      </div>
                      <div>
                        <CardTitle className='text-lg text-foreground'>{team.name}</CardTitle>
                        <CardDescription className='flex items-center gap-1'>
                          {team.sport}
                        </CardDescription>
                      </div>
                    </div>
                    {team.role === 'leader' && (
                      <Badge
                        variant='outline'
                        className='border-primary/30 bg-primary/10 text-primary'
                      >
                        <Crown className='mr-1 h-3 w-3' />팀장
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className='space-y-4'>
                  {/* Team Stats */}
                  <div className='flex gap-4 text-sm'>
                    <div className='flex-1 rounded-lg bg-muted/50 p-3 text-center'>
                      <p className='text-lg font-bold text-primary'>{team.wins}</p>
                      <p className='text-xs text-muted-foreground'>승리</p>
                    </div>
                    <div className='flex-1 rounded-lg bg-muted/50 p-3 text-center'>
                      <p className='text-lg font-bold text-destructive'>{team.losses}</p>
                      <p className='text-xs text-muted-foreground'>패배</p>
                    </div>
                    <div className='flex-1 rounded-lg bg-muted/50 p-3 text-center'>
                      <p className='text-lg font-bold text-foreground'>
                        {team.wins + team.losses > 0
                          ? Math.round((team.wins / (team.wins + team.losses)) * 100)
                          : 0}
                        %
                      </p>
                      <p className='text-xs text-muted-foreground'>승률</p>
                    </div>
                  </div>

                  {/* Members Progress */}
                  <div className='space-y-2'>
                    <div className='flex items-center justify-between text-sm'>
                      <span className='flex items-center gap-1 text-muted-foreground'>
                        <Users className='h-4 w-4' />팀원
                      </span>
                      <span className='text-foreground'>
                        {team.members}/{team.maxMembers}명
                      </span>
                    </div>
                    <Progress value={(team.members / team.maxMembers) * 100} className='h-2' />
                  </div>

                  {/* Pending Requests */}
                  {team.role === 'leader' && team.pendingRequests > 0 && (
                    <div className='flex items-center justify-between rounded-lg bg-accent/10 p-3'>
                      <span className='text-sm text-accent'>대기 중인 가입 신청</span>
                      <Badge className='bg-accent text-accent-foreground'>
                        {team.pendingRequests}명
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Empty State (if no teams) */}
      {myTeams.length === 0 && (
        <Card className='border-dashed border-border bg-card/50'>
          <CardContent className='flex flex-col items-center justify-center py-12'>
            <div className='flex h-16 w-16 items-center justify-center rounded-full bg-muted'>
              <Users className='h-8 w-8 text-muted-foreground' />
            </div>
            <h3 className='mt-4 text-lg font-semibold text-foreground'>
              아직 참여 중인 팀이 없습니다
            </h3>
            <p className='mt-2 text-center text-sm text-muted-foreground'>
              새로운 팀을 만들거나 초대 코드로 팀에 참가하세요.
            </p>
            <div className='mt-6 flex gap-2'>
              <Link to='/dashboard/teams/join'>
                <Button variant='outline'>팀 참가하기</Button>
              </Link>
              <Link to='/dashboard/teams/create'>
                <Button className='bg-primary text-primary-foreground hover:bg-primary/90'>
                  팀 만들기
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

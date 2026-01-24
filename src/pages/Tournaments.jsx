import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Plus, Search, Trophy, Calendar, Users } from 'lucide-react'

// 임시 대회 데이터
const mockTournaments = [
  {
    id: '1',
    name: '2024 학급 축구 대회',
    sport: '축구',
    status: 'ongoing',
    teams: 8,
    startDate: '2024-03-01',
    endDate: '2024-03-15',
  },
  {
    id: '2',
    name: '농구 리그전',
    sport: '농구',
    status: 'upcoming',
    teams: 6,
    startDate: '2024-03-20',
    endDate: '2024-04-05',
  },
  {
    id: '3',
    name: '배구 토너먼트',
    sport: '배구',
    status: 'completed',
    teams: 4,
    startDate: '2024-02-01',
    endDate: '2024-02-15',
  },
]

export default function Tournaments() {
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
    <div>
      {/* 헤더 */}
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-foreground'>대회</h1>
          <p className='mt-2 text-muted-foreground'>진행 중인 대회와 과거 대회를 확인하세요.</p>
        </div>
        <Button asChild>
          <Link to='/dashboard/tournaments/create'>
            <Plus className='mr-2 h-4 w-4' />
            대회 개설
          </Link>
        </Button>
      </div>

      {/* 빠른 작업 */}
      <div className='mb-6 grid gap-4 md:grid-cols-3'>
        <Card className='p-4'>
          <div className='flex items-center gap-3'>
            <div className='rounded-lg bg-primary/10 p-3'>
              <Trophy className='h-6 w-6 text-primary' />
            </div>
            <div className='flex-1'>
              <p className='text-sm text-muted-foreground'>진행 중인 대회</p>
              <p className='text-2xl font-bold'>
                {mockTournaments.filter((t) => t.status === 'ongoing').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className='p-4'>
          <div className='flex items-center gap-3'>
            <div className='rounded-lg bg-blue-500/10 p-3'>
              <Calendar className='h-6 w-6 text-blue-500' />
            </div>
            <div className='flex-1'>
              <p className='text-sm text-muted-foreground'>예정된 대회</p>
              <p className='text-2xl font-bold'>
                {mockTournaments.filter((t) => t.status === 'upcoming').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className='p-4 cursor-pointer hover:bg-accent transition-colors' asChild>
          <Link to='/dashboard/tournaments/create'>
            <div className='flex items-center gap-3'>
              <div className='rounded-lg bg-green-500/10 p-3'>
                <Plus className='h-6 w-6 text-green-500' />
              </div>
              <div className='flex-1'>
                <p className='font-semibold'>새 대회 개설</p>
                <p className='text-sm text-muted-foreground'>대회를 시작하세요</p>
              </div>
            </div>
          </Link>
        </Card>
      </div>

      {/* 검색 */}
      <div className='mb-6'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
          <Input className='pl-10' placeholder='대회 검색...' />
        </div>
      </div>

      {/* 대회 목록 탭 */}
      <Tabs defaultValue='all' className='w-full'>
        <TabsList>
          <TabsTrigger value='all'>전체</TabsTrigger>
          <TabsTrigger value='ongoing'>진행 중</TabsTrigger>
          <TabsTrigger value='upcoming'>예정</TabsTrigger>
          <TabsTrigger value='completed'>완료</TabsTrigger>
        </TabsList>

        <TabsContent value='all' className='mt-6'>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {mockTournaments.map((tournament) => (
              <Link key={tournament.id} to={`/dashboard/tournaments/${tournament.id}`}>
                <Card className='p-4 transition-all hover:shadow-md cursor-pointer'>
                  <div className='mb-3 flex items-start justify-between'>
                    <h3 className='font-semibold'>{tournament.name}</h3>
                    <Badge className={statusColors[tournament.status]}>
                      {statusLabels[tournament.status]}
                    </Badge>
                  </div>

                  <div className='space-y-2 text-sm text-muted-foreground'>
                    <div className='flex items-center gap-2'>
                      <Trophy className='h-4 w-4' />
                      <span>{tournament.sport}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Users className='h-4 w-4' />
                      <span>{tournament.teams}팀 참가</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Calendar className='h-4 w-4' />
                      <span>
                        {tournament.startDate} ~ {tournament.endDate}
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>

        <TabsContent value='ongoing' className='mt-6'>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {mockTournaments
              .filter((t) => t.status === 'ongoing')
              .map((tournament) => (
                <Link key={tournament.id} to={`/dashboard/tournaments/${tournament.id}`}>
                  <Card className='p-4 transition-all hover:shadow-md cursor-pointer'>
                    <div className='mb-3 flex items-start justify-between'>
                      <h3 className='font-semibold'>{tournament.name}</h3>
                      <Badge className={statusColors[tournament.status]}>
                        {statusLabels[tournament.status]}
                      </Badge>
                    </div>
                    <div className='space-y-2 text-sm text-muted-foreground'>
                      <div className='flex items-center gap-2'>
                        <Trophy className='h-4 w-4' />
                        <span>{tournament.sport}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <Users className='h-4 w-4' />
                        <span>{tournament.teams}팀 참가</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
          </div>
        </TabsContent>

        <TabsContent value='upcoming' className='mt-6'>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {mockTournaments
              .filter((t) => t.status === 'upcoming')
              .map((tournament) => (
                <Link key={tournament.id} to={`/dashboard/tournaments/${tournament.id}`}>
                  <Card className='p-4 transition-all hover:shadow-md cursor-pointer'>
                    <div className='mb-3 flex items-start justify-between'>
                      <h3 className='font-semibold'>{tournament.name}</h3>
                      <Badge className={statusColors[tournament.status]}>
                        {statusLabels[tournament.status]}
                      </Badge>
                    </div>
                    <div className='space-y-2 text-sm text-muted-foreground'>
                      <div className='flex items-center gap-2'>
                        <Trophy className='h-4 w-4' />
                        <span>{tournament.sport}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <Users className='h-4 w-4' />
                        <span>{tournament.teams}팀 참가</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
          </div>
        </TabsContent>

        <TabsContent value='completed' className='mt-6'>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {mockTournaments
              .filter((t) => t.status === 'completed')
              .map((tournament) => (
                <Link key={tournament.id} to={`/dashboard/tournaments/${tournament.id}`}>
                  <Card className='p-4 transition-all hover:shadow-md cursor-pointer'>
                    <div className='mb-3 flex items-start justify-between'>
                      <h3 className='font-semibold'>{tournament.name}</h3>
                      <Badge className={statusColors[tournament.status]}>
                        {statusLabels[tournament.status]}
                      </Badge>
                    </div>
                    <div className='space-y-2 text-sm text-muted-foreground'>
                      <div className='flex items-center gap-2'>
                        <Trophy className='h-4 w-4' />
                        <span>{tournament.sport}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <Users className='h-4 w-4' />
                        <span>{tournament.teams}팀 참가</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}


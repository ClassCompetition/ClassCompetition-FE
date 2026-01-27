import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Plus, Search, Trophy, Calendar, Users, Loader2 } from 'lucide-react'
import { tournamentService } from '@/api'

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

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

  // API에서 대회 목록 가져오기
  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await tournamentService.getTournaments()
        setTournaments(response.data.data || [])
      } catch (err) {
        console.error('Failed to fetch tournaments:', err)
        setError(err.response?.data?.error?.message || '대회 목록을 불러오는데 실패했습니다.')
      } finally {
        setLoading(false)
      }
    }

    fetchTournaments()
  }, [])

  // Count by status
  const ongoingCount = tournaments.filter((t) => t.status === 'ONGOING').length
  const upcomingCount = tournaments.filter((t) => t.status === 'UPCOMING').length

  const renderTournamentList = (filteredTournaments) => {
    if (loading) {
      return (
        <div className='col-span-full py-12 text-center'>
          <Loader2 className='h-8 w-8 animate-spin mx-auto mb-4 text-primary' />
          <p className='text-muted-foreground'>대회 목록을 불러오는 중...</p>
        </div>
      )
    }

    if (error) {
      return (
        <div className='col-span-full py-12 text-center'>
          <p className='text-red-500 mb-4'>{error}</p>
          <Button onClick={() => window.location.reload()}>다시 시도</Button>
        </div>
      )
    }

    return (
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {filteredTournaments.map((tournament) => (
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
                  <span>{tournament.teams?.length || 0}팀 참가</span>
                </div>
                {tournament.startDate && (
                  <div className='flex items-center gap-2'>
                    <Calendar className='h-4 w-4' />
                    <span>
                      {new Date(tournament.startDate).toISOString().split('T')[0]} ~{' '}
                      {tournament.endDate
                        ? new Date(tournament.endDate).toISOString().split('T')[0]
                        : ''}
                    </span>
                  </div>
                )}
              </div>
            </Card>
          </Link>
        ))}
        {tournaments.length === 0 && (
          <div className='col-span-full py-8 text-center text-muted-foreground'>
            표시할 대회가 없습니다.
          </div>
        )}
      </div>
    )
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
              <p className='text-2xl font-bold'>{ongoingCount}</p>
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
              <p className='text-2xl font-bold'>{upcomingCount}</p>
            </div>
          </div>
        </Card>

        <Link to='/dashboard/tournaments/create'>
          <Card className='p-4 cursor-pointer hover:bg-accent transition-colors'>
            <div className='flex items-center gap-3'>
              <div className='rounded-lg bg-green-500/10 p-3'>
                <Plus className='h-6 w-6 text-green-500' />
              </div>
              <div className='flex-1'>
                <p className='font-semibold'>새 대회 개설</p>
                <p className='text-sm text-muted-foreground'>대회를 시작하세요</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>

      {/* 검색 */}
      <div className='mb-6'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
          <Input
            className='pl-10'
            placeholder='대회 검색...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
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
          {renderTournamentList(
            tournaments.filter((t) => t.name.toLowerCase().includes(searchTerm.toLowerCase())),
          )}
        </TabsContent>

        <TabsContent value='ongoing' className='mt-6'>
          {renderTournamentList(
            tournaments.filter(
              (t) =>
                t.status === 'ONGOING' && t.name.toLowerCase().includes(searchTerm.toLowerCase()),
            ),
          )}
        </TabsContent>

        <TabsContent value='upcoming' className='mt-6'>
          {renderTournamentList(
            tournaments.filter(
              (t) =>
                t.status === 'UPCOMING' && t.name.toLowerCase().includes(searchTerm.toLowerCase()),
            ),
          )}
        </TabsContent>

        <TabsContent value='completed' className='mt-6'>
          {renderTournamentList(
            tournaments.filter(
              (t) =>
                t.status === 'ENDED' && t.name.toLowerCase().includes(searchTerm.toLowerCase()),
            ),
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

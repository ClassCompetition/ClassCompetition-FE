import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Trophy, Calendar, ArrowLeft, Clock } from 'lucide-react'
import { MOCK_MATCHES, MOCK_TEAMS } from '@/data/mockData'

export default function TeamMatches() {
  const { id } = useParams()
  const navigate = useNavigate()

  const team = useMemo(() => MOCK_TEAMS.find((t) => t.id === id) || MOCK_TEAMS[0], [id])
  const matches = useMemo(() => MOCK_MATCHES[team.id] || [], [team.id])

  // 날짜순 정렬
  const sortedMatches = [...matches].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <div className='space-y-6 container mx-auto max-w-3xl pb-10'>
      <div className='flex items-center gap-4'>
        <Button variant='ghost' size='icon' onClick={() => navigate(-1)}>
          <ArrowLeft className='h-5 w-5' />
        </Button>
        <div>
          <h1 className='text-2xl font-bold flex items-center gap-2'>{team.name} 경기 기록</h1>
          <p className='text-sm text-muted-foreground'>총 {matches.length}개의 경기가 있습니다.</p>
        </div>
      </div>

      <div className='grid gap-4'>
        {sortedMatches.length === 0 ? (
          <Card className='border-border bg-card'>
            <CardContent className='flex flex-col items-center justify-center py-12 text-center text-muted-foreground'>
              <Trophy className='mb-4 h-12 w-12 opacity-20' />
              <p className='text-lg'>아직 기록된 경기가 없습니다.</p>
            </CardContent>
          </Card>
        ) : (
          sortedMatches.map((match) => (
            <Card
              key={match.id}
              className='border-border bg-card hover:bg-muted/50 transition-colors'
            >
              <CardContent className='p-4 flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  {/* 승패/상태 아이콘 */}
                  {match.status === 'upcoming' || match.status === 'ongoing' ? (
                    <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground'>
                      <Clock className='h-6 w-6' />
                    </div>
                  ) : (
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg text-lg font-bold text-white ${
                        match.result === 'win' ? 'bg-[#71BF50]' : 'bg-[#D46934]'
                      }`}
                    >
                      {match.result === 'win' ? 'W' : 'L'}
                    </div>
                  )}

                  <div>
                    <div className='flex items-center gap-2'>
                      <span className='font-bold text-lg text-foreground'>vs {match.opponent}</span>
                      <Badge variant='outline' className='text-xs'>
                        {match.tournament}
                      </Badge>
                    </div>
                    <p className='flex items-center gap-1 text-sm text-muted-foreground mt-1'>
                      <Calendar className='h-3.5 w-3.5' />
                      {match.date}
                    </p>
                  </div>
                </div>

                {/* 스코어 또는 상태 배지 */}
                <div className='text-right'>
                  {match.status === 'upcoming' ? (
                    <Badge variant='secondary' className='text-sm py-1'>
                      진행 전
                    </Badge>
                  ) : match.status === 'ongoing' ? (
                    <Badge className='bg-blue-500 hover:bg-blue-600 text-sm py-1'>진행 중</Badge>
                  ) : (
                    <span className='text-2xl font-bold font-mono tracking-wider'>
                      {match.score}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Trophy, Calendar, ArrowRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

export function RecentMatchesList({ matches, teamId }) {
  // 1. 최신 순 정렬 (날짜 문자열 비교가 단순하다고 가정, 실제로는 Date 객체 변환 필요할 수 있음)
  const sortedMatches = [...(matches || [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  // 2. 최대 3개만 노출
  const displayMatches = sortedMatches.slice(0, 3)
  const hasMore = sortedMatches.length > 3

  if (!matches || matches.length === 0) {
    return (
      <Card className='border-border bg-card'>
        <CardHeader className='pb-3'>
          <CardTitle className='flex items-center gap-2 text-base text-foreground'>
            <Trophy className='h-5 w-5 text-[#71BF50]' />
            최근 경기
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col items-center justify-center py-8 text-center text-muted-foreground'>
            <Trophy className='mb-2 h-8 w-8 opacity-20' />
            <p>아직 기록된 경기가 없어요</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='flex items-center gap-2 text-base text-foreground'>
            <Trophy className='h-5 w-5 text-[#71BF50]' />
            최근 경기
          </CardTitle>
          {/* 전체 경기 보기 버튼 (더보기일 때만 노출) */}
          {hasMore && (
            <Link to={`/dashboard/teams/${teamId}/matches`}>
              <Button variant='ghost' size='sm' className='h-8 text-xs text-muted-foreground'>
                전체 경기 보기 <ArrowRight className='ml-1 h-3 w-3' />
              </Button>
            </Link>
          )}
        </div>
      </CardHeader>
      <CardContent className='space-y-3'>
        {displayMatches.map((match) => (
          <div
            key={match.id}
            className='flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50'
          >
            <div className='flex items-center gap-4'>
              {/* 승패/상태 아이콘 */}
              {match.status === 'upcoming' || match.status === 'ongoing' ? (
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground'>
                  <Clock className='h-5 w-5' />
                </div>
              ) : (
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white ${
                    match.result === 'win' ? 'bg-[#71BF50]' : 'bg-[#D46934]'
                  }`}
                >
                  {match.result === 'win' ? 'W' : 'L'}
                </div>
              )}

              <div>
                <div className='flex items-center gap-2'>
                  <span className='font-bold text-foreground'>vs {match.opponent}</span>
                  <Badge variant='outline' className='text-[10px] h-5'>
                    {match.tournament}
                  </Badge>
                </div>
                <p className='flex items-center gap-1 text-xs text-muted-foreground mt-0.5'>
                  <Calendar className='h-3 w-3' />
                  {match.date}
                </p>
              </div>
            </div>

            {/* 스코어 또는 상태 배지 */}
            <div className='text-right'>
              {match.status === 'upcoming' ? (
                <Badge variant='secondary'>진행 전</Badge>
              ) : match.status === 'ongoing' ? (
                <Badge className='bg-blue-500 hover:bg-blue-600'>진행 중</Badge>
              ) : (
                <span className='text-lg font-bold font-mono tracking-wider'>{match.score}</span>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

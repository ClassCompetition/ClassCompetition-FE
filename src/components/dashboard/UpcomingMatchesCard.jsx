import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Clock, Gamepad2, Target } from 'lucide-react'

export function UpcomingMatchesCard({ matches }) {
  return (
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
        {matches.length === 0 ? (
          <div className='flex h-40 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground'>
            예정된 경기가 없습니다.
          </div>
        ) : (
          matches.map((match) => (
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

              <Link to={`/dashboard/predict`}>
                <Button variant='outline' size='sm' className='w-full bg-transparent'>
                  예측 참여하기
                </Button>
              </Link>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp } from 'lucide-react'

export function PredictionStats({ matchData }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-foreground'>
          <TrendingUp className='h-5 w-5 text-primary' />
          현재 예측 현황
        </CardTitle>
        <CardDescription>
          {(matchData.predictions?.totalBets || 0).toLocaleString()} P 베팅
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <div className='flex items-center justify-between text-sm'>
            <span className='font-medium text-foreground'>{matchData.teamA.name}</span>
            <span className='text-primary'>
              {matchData.predictions.totalBets === 0 ? 50 : matchData.predictions.teamAPercent}%
            </span>
          </div>
          <div className='relative h-4 overflow-hidden rounded-full bg-muted'>
            <div
              className='absolute left-0 top-0 h-full bg-primary transition-all'
              style={{
                width: `${matchData.predictions.totalBets === 0 ? 50 : matchData.predictions.teamAPercent}%`,
              }}
            />
            <div
              className='absolute right-0 top-0 h-full bg-accent transition-all'
              style={{
                width: `${matchData.predictions.totalBets === 0 ? 50 : matchData.predictions.teamBPercent}%`,
              }}
            />
          </div>
          <div className='flex items-center justify-between text-sm'>
            <span className='font-medium text-foreground'>{matchData.teamB.name}</span>
            <span className='text-accent'>
              {matchData.predictions.totalBets === 0 ? 50 : matchData.predictions.teamBPercent}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

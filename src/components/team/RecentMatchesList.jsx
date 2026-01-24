import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Calendar } from 'lucide-react'

export function RecentMatchesList({ matches }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <CardTitle className='flex items-center gap-2 text-base text-foreground'>
          <Trophy className='h-5 w-5 text-[#71BF50]' />
          최근 경기
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-2'>
        {matches.map((match) => (
          <div
            key={match.id}
            className='flex items-center justify-between rounded-lg border border-border p-3'
          >
            <div className='flex items-center gap-3'>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white ${
                  match.result === 'win' ? 'bg-[#71BF50]' : 'bg-[#D46934]'
                }`}
              >
                {match.result === 'win' ? 'W' : 'L'}
              </div>
              <div>
                <p className='text-sm font-medium text-foreground'>vs {match.opponent}</p>
                <p className='flex items-center gap-1 text-xs text-muted-foreground'>
                  <Calendar className='h-3 w-3' />
                  {match.date} | {match.tournament}
                </p>
              </div>
            </div>
            <Badge variant={match.result === 'win' ? 'default' : 'secondary'} className='font-mono'>
              {match.score}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

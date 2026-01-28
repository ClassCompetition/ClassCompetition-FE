import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users } from 'lucide-react'

export function TeamLineup({ matchData }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='text-foreground'>
          <Users className='mr-2 inline h-5 w-5' />팀 라인업
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        <div>
          <h4 className='mb-3 font-semibold text-primary'>{matchData.teamA?.name || '팀 미정'}</h4>
          <div className='space-y-2'>
            {matchData.teamA?.players && matchData.teamA.players.length > 0 ? (
              matchData.teamA.players.map((player) => (
                <div
                  key={player.position}
                  className='flex items-center justify-between rounded bg-muted/50 px-3 py-2 text-sm'
                >
                  <div className='flex items-center gap-2'>
                    <Badge variant='outline' className='w-16 justify-center'>
                      {player.position}
                    </Badge>
                    <span className='text-foreground'>{player.name}</span>
                  </div>
                  {/* <span className='text-muted-foreground'>{player.champion}</span> */}
                </div>
              ))
            ) : (
              <p className='text-sm text-muted-foreground py-2'>등록된 라인업이 없습니다.</p>
            )}
          </div>
        </div>

        <div>
          <h4 className='mb-3 font-semibold text-accent'>{matchData.teamB?.name || '팀 미정'}</h4>
          <div className='space-y-2'>
            {matchData.teamB?.players && matchData.teamB.players.length > 0 ? (
              matchData.teamB.players.map((player) => (
                <div
                  key={player.position}
                  className='flex items-center justify-between rounded bg-muted/50 px-3 py-2 text-sm'
                >
                  <div className='flex items-center gap-2'>
                    <Badge variant='outline' className='w-16 justify-center'>
                      {player.position}
                    </Badge>
                    <span className='text-foreground'>{player.name}</span>
                  </div>
                  {/* <span className='text-muted-foreground'>{player.champion}</span> */}
                </div>
              ))
            ) : (
              <p className='text-sm text-muted-foreground py-2'>등록된 라인업이 없습니다.</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

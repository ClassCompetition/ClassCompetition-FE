import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Calendar, Medal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MOCK_TEAM_TOURNAMENTS } from '@/data/mockData'

export function TeamTournamentsList({ teamId }) {
  // Mock Data: 이 팀이 참가 중인 대회 (mockData.js에서 가져옴)
  const tournaments = MOCK_TEAM_TOURNAMENTS[teamId] || []

  // 만약 데이터가 없을 경우를 대비한 UI 처리
  if (tournaments.length === 0) {
    return (
      <Card className='border-border bg-card'>
        <CardHeader>
          <CardTitle className='flex items-center gap-2 text-base'>
            <Trophy className='h-5 w-5 text-yellow-500' />
            참가 중인 대회
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col items-center justify-center py-6 text-center text-muted-foreground'>
            <Medal className='mb-2 h-8 w-8 opacity-20' />
            <p>참가 중인 대회가 없습니다.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-base'>
          <Trophy className='h-5 w-5 text-yellow-500' />
          참가 중인 대회
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-3'>
        {tournaments.map((t) => (
          <Link key={t.id} to={`/dashboard/tournaments/${t.id}`} className='block group'>
            <div className='flex items-center justify-between p-4 border rounded-lg transition-all hover:bg-muted/50 hover:border-primary/50 cursor-pointer'>
              <div>
                <div className='font-bold text-foreground group-hover:text-primary transition-colors'>
                  {t.name}
                </div>
                <div className='text-sm text-muted-foreground flex items-center gap-1 mt-1'>
                  <Calendar className='h-3 w-3' />
                  {t.status === 'ENDED' ? (
                    <span className='text-foreground font-medium'>
                      최종 결과: <span className='text-primary'>{t.result}</span>
                    </span>
                  ) : (
                    `다음 경기: ${t.nextMatch}`
                  )}
                </div>
              </div>

              <div className='text-right'>
                {t.status === 'ENDED' ? (
                  <Badge
                    variant='outline'
                    className='bg-muted text-muted-foreground border-muted-foreground/30'
                  >
                    종료
                  </Badge>
                ) : t.status === 'ONGOING' ? (
                  <Badge className='bg-green-500 hover:bg-green-600'>진행 중</Badge>
                ) : (
                  <Badge variant='secondary'>예정</Badge>
                )}

                {t.status === 'ENDED' && t.result === '우승' && (
                  <div className='mt-1 text-xs font-bold text-yellow-600 flex items-center justify-end gap-1'>
                    <Trophy className='h-3 w-3' /> 우승
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

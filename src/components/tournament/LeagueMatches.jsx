import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * 리그 경기 일정 컴포넌트
 * @param {Object} props
 * @param {Array} props.matches - 경기 데이터 배열
 * @param {Function} props.onMatchClick - 경기 클릭 핸들러
 * @param {string} props.userTeamId - 현재 사용자의 팀 ID (하이라이트용)
 */
export function LeagueMatches({
  matches = [],
  onMatchClick,
  userTeamId,
  isManager,
  onResultClick,
}) {
  if (!matches || matches.length === 0) {
    return <div className='text-center py-10 text-muted-foreground'>예정된 경기가 없습니다.</div>
  }

  // 라운드별로 그룹화
  const matchesByRound = matches.reduce((acc, match) => {
    const round = match.round || '기타'
    if (!acc[round]) {
      acc[round] = []
    }
    acc[round].push(match)
    return acc
  }, {})

  return (
    <div className='space-y-6'>
      {Object.entries(matchesByRound).map(([round, roundMatches]) => (
        <div key={round}>
          {/* 라운드 헤더 */}
          <div className='mb-3 flex items-center gap-2'>
            <div className='h-px flex-1 bg-border' />
            <Badge variant='outline' className='text-sm font-semibold px-3 py-1'>
              {round}
            </Badge>
            <div className='h-px flex-1 bg-border' />
          </div>

          {/* 경기 목록 */}
          <div className='grid gap-3 md:grid-cols-2'>
            {roundMatches.map((match) => {
              const isUserMatch = match.teamAId === userTeamId || match.teamBId === userTeamId
              const isMatchDone = match.status === 'DONE'
              const isMatchLive = match.status === 'LIVE'

              return (
                <Card
                  key={match.id}
                  className={cn(
                    'p-4 transition-all hover:shadow-md cursor-pointer',
                    isUserMatch && 'border-blue-300 bg-blue-50/30',
                    isMatchLive && 'border-red-300 bg-red-50/20',
                  )}
                  onClick={() => onMatchClick?.(match)}
                >
                  {/* 경기 날짜 및 장소 */}
                  <div className='mb-3 flex items-center justify-between text-xs text-muted-foreground'>
                    <div className='flex items-center gap-1.5'>
                      <Calendar className='h-3 w-3' />
                      <span>{match.date}</span>
                      {match.time && <span>· {match.time}</span>}
                    </div>
                    {match.venue && (
                      <div className='flex items-center gap-1'>
                        <MapPin className='h-3 w-3' />
                        <span>{match.venue}</span>
                      </div>
                    )}
                  </div>

                  {/* 팀 vs 팀 */}
                  <div className='flex items-center justify-between gap-4'>
                    {/* 팀 A */}
                    <div
                      className={cn(
                        'flex-1 text-right',
                        isMatchDone && match.winnerTeamId === match.teamAId
                          ? 'font-bold text-slate-900'
                          : 'text-slate-700',
                      )}
                    >
                      <div className='text-sm font-semibold truncate'>{match.teamAName}</div>
                      {match.teamAId === userTeamId && (
                        <Badge variant='secondary' className='text-[9px] h-4 px-1 mt-1'>
                          내 팀
                        </Badge>
                      )}
                    </div>

                    {/* 스코어 or VS */}
                    <div className='flex flex-col items-center min-w-[80px]'>
                      {isMatchDone ? (
                        <>
                          <div className='text-2xl font-bold font-mono text-slate-900'>
                            {match.teamAScore} : {match.teamBScore}
                          </div>
                          <Badge variant='secondary' className='text-[10px] h-4 px-2 mt-1'>
                            종료
                          </Badge>
                        </>
                      ) : isMatchLive ? (
                        <>
                          <div className='text-xl font-bold font-mono text-red-600'>
                            {match.teamAScore || 0} : {match.teamBScore || 0}
                          </div>
                          <Badge variant='destructive' className='text-[10px] h-4 px-2 mt-1'>
                            LIVE
                          </Badge>
                        </>
                      ) : (
                        <>
                          <div className='text-xl font-semibold text-muted-foreground'>VS</div>
                          <Badge variant='outline' className='text-[10px] h-4 px-2 mt-1'>
                            예정
                          </Badge>
                        </>
                      )}
                    </div>

                    {/* 팀 B */}
                    <div
                      className={cn(
                        'flex-1 text-left',
                        isMatchDone && match.winnerTeamId === match.teamBId
                          ? 'font-bold text-slate-900'
                          : 'text-slate-700',
                      )}
                    >
                      <div className='text-sm font-semibold truncate'>{match.teamBName}</div>
                      {match.teamBId === userTeamId && (
                        <Badge variant='secondary' className='text-[9px] h-4 px-1 mt-1'>
                          내 팀
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* 하단 액션 버튼 */}
                  {!isMatchDone && (
                    <div className='mt-3 pt-3 border-t flex justify-end gap-2'>
                      {isManager && (
                        <Button
                          size='sm'
                          variant='secondary'
                          className='text-xs h-7'
                          onClick={(e) => {
                            e.stopPropagation()
                            onResultClick?.(match)
                          }}
                        >
                          결과 입력
                        </Button>
                      )}
                      <Button
                        size='sm'
                        variant={isMatchLive ? 'default' : 'outline'}
                        className='text-xs h-7'
                      >
                        {isMatchLive ? '경기 보기' : '승부예측'}
                      </Button>
                    </div>
                  )}
                </Card>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

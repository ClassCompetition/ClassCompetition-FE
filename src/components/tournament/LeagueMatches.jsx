import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * 리그 경기 일정 컴포넌트
 */
export function LeagueMatches({
  matches = [],
  onMatchClick,
  userTeamId,
  isManager,
  onResultClick,
}) {
  if (!matches || matches.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-12 text-muted-foreground bg-muted/10 rounded-xl border border-dashed'>
        <Calendar className='w-10 h-10 mb-3 opacity-20' />
        <p>예정된 경기가 없습니다.</p>
      </div>
    )
  }

  // 라운드별 그룹화
  const matchesByRound = matches.reduce((acc, match) => {
    const round = match.round || '기타'
    if (!acc[round]) {
      acc[round] = []
    }
    acc[round].push(match)
    return acc
  }, {})

  return (
    <div className='space-y-8'>
      {Object.entries(matchesByRound).map(([round, roundMatches]) => (
        <div key={round} className='animate-in fade-in slide-in-from-bottom-2 duration-500'>
          {/* 라운드 헤더 */}
          <div className='flex items-center gap-4 mb-4'>
            <Badge variant='secondary' className='text-sm font-bold px-3 py-1 rounded-md'>
              {round}
            </Badge>
            <div className='h-px flex-1 bg-border/60' />
          </div>

          {/* 경기 목록 그리드 */}
          <div className='grid gap-4 md:grid-cols-2'>
            {roundMatches.map((match) => {
              const isUserMatch = match.teamAId === userTeamId || match.teamBId === userTeamId
              const isMatchDone = match.status === 'DONE'
              const isMatchLive = match.status === 'LIVE'

              return (
                <Card
                  key={match.id}
                  className={cn(
                    'group relative overflow-hidden transition-all duration-200 border border-border hover:border-primary/50 hover:shadow-md cursor-pointer bg-card',
                    isUserMatch && 'ring-2 ring-blue-500/20 bg-blue-50/5',
                    isMatchLive && 'ring-2 ring-red-500/20',
                  )}
                  onClick={() => onMatchClick?.(match)}
                >
                  {/* 상단 정보줄 (날짜 & 장소) */}
                  <div className='flex items-center justify-between px-4 py-3 bg-muted/30 border-b border-border/50 text-xs text-muted-foreground'>
                    <div className='flex items-center gap-2'>
                      {/* 날짜를 강조하는 박스 디자인 */}
                      <span className='flex items-center gap-1.5 font-medium text-foreground/80'>
                        <Calendar className='h-3.5 w-3.5' />
                        {match.date}
                      </span>
                    </div>
                    {match.venue && (
                      <div className='flex items-center gap-1'>
                        <MapPin className='h-3 w-3' />
                        <span className='truncate max-w-[100px]'>{match.venue}</span>
                      </div>
                    )}
                  </div>

                  {/* 메인 매치 정보 */}
                  <div className='p-4'>
                    <div className='flex items-center justify-between gap-3'>
                      {/* 팀 A */}
                      <div
                        className={cn(
                          'flex-1 flex flex-col items-end text-right gap-1',
                          isMatchDone && match.winnerTeamId === match.teamAId
                            ? 'opacity-100'
                            : 'opacity-80',
                        )}
                      >
                        <span
                          className={cn(
                            'text-sm md:text-base font-bold truncate w-full',
                            isMatchDone && match.winnerTeamId === match.teamAId
                              ? 'text-primary'
                              : 'text-foreground',
                          )}
                        >
                          {match.teamAName}
                        </span>
                        {match.teamAId === userTeamId && (
                          <Badge
                            variant='outline'
                            className='text-[10px] h-4 px-1 border-blue-200 text-blue-600 bg-blue-50'
                          >
                            My Team
                          </Badge>
                        )}
                      </div>

                      {/* 스코어보드 / 상태 배지 */}
                      <div className='flex flex-col items-center justify-center min-w-[70px] z-10'>
                        {isMatchDone ? (
                          <div className='flex flex-col items-center gap-1'>
                            <span className='text-xl md:text-2xl font-black tracking-tight text-foreground'>
                              {match.teamAScore} : {match.teamBScore}
                            </span>
                            <Badge variant='secondary' className='text-[10px] px-1.5 h-5'>
                              종료
                            </Badge>
                          </div>
                        ) : isMatchLive ? (
                          <div className='flex flex-col items-center gap-1'>
                            <span className='text-xl font-bold text-red-600 animate-pulse'>
                              {match.teamAScore || 0} : {match.teamBScore || 0}
                            </span>
                            <Badge
                              variant='destructive'
                              className='text-[10px] px-1.5 h-5 animate-pulse'
                            >
                              LIVE
                            </Badge>
                          </div>
                        ) : (
                          <div className='flex flex-col items-center gap-1'>
                            <span className='text-sm font-bold text-muted-foreground/30'>VS</span>
                            <Badge
                              variant='outline'
                              className='text-[10px] px-1.5 h-5 bg-background'
                            >
                              예정
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* 팀 B */}
                      <div
                        className={cn(
                          'flex-1 flex flex-col items-start text-left gap-1',
                          isMatchDone && match.winnerTeamId === match.teamBId
                            ? 'opacity-100'
                            : 'opacity-80',
                        )}
                      >
                        <span
                          className={cn(
                            'text-sm md:text-base font-bold truncate w-full',
                            isMatchDone && match.winnerTeamId === match.teamBId
                              ? 'text-primary'
                              : 'text-foreground',
                          )}
                        >
                          {match.teamBName}
                        </span>
                        {match.teamBId === userTeamId && (
                          <Badge
                            variant='outline'
                            className='text-[10px] h-4 px-1 border-blue-200 text-blue-600 bg-blue-50'
                          >
                            My Team
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* 관리자 액션 버튼 (오버레이 형태 or 하단 배치) */}
                    {!isMatchDone && (
                      <div className='mt-4 flex justify-end gap-2 border-t border-border/50 pt-3'>
                        {isManager && (
                          <Button
                            size='sm'
                            variant='secondary'
                            className='h-7 text-xs font-medium'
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
                          className='h-7 text-xs gap-1'
                        >
                          {isMatchLive ? '경기 보기' : '승부예측'}
                          <ChevronRight className='h-3 w-3' />
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

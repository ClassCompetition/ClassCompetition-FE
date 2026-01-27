import { Badge } from '@/components/ui/badge'
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * 리그 순위표 컴포넌트
 * @param {Object} props
 * @param {Array} props.standings - 순위 데이터 배열
 * @param {string} props.userTeamId - 현재 사용자의 팀 ID (하이라이트용)
 */
export function LeagueStandings({ standings = [], userTeamId }) {
  if (!standings || standings.length === 0) {
    return (
      <div className='text-center py-10 text-muted-foreground'>리그 순위 데이터가 없습니다.</div>
    )
  }

  // 다중 그룹 데이터인지 확인 (backend now returns [{ groupName: 'A조', standings: [] }] for groups)
  const isGrouped = standings[0] && 'groupName' in standings[0] && 'standings' in standings[0]

  if (isGrouped) {
    return (
      <div className='space-y-8'>
        {standings.map((groupData) => (
          <div key={groupData.groupName} className='space-y-3'>
            <div className='flex items-center gap-2'>
              <div className='h-6 w-1 bg-primary rounded-full' />
              <h3 className='text-lg font-bold text-slate-800'>{groupData.groupName} 순위</h3>
            </div>
            <SingleLeagueTable standings={groupData.standings} userTeamId={userTeamId} />
          </div>
        ))}
      </div>
    )
  }

  return <SingleLeagueTable standings={standings} userTeamId={userTeamId} />
}

function SingleLeagueTable({ standings, userTeamId }) {
  return (
    <div className='w-full overflow-x-auto bg-slate-50/50 rounded-xl border'>
      <table className='w-full'>
        <thead>
          <tr className='border-b bg-white'>
            <th className='px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              순위
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              팀명
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              경기
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              승
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              무
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              패
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              득점
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              실점
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              득실차
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              승점
            </th>
            <th className='px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider'>
              최근 5경기
            </th>
          </tr>
        </thead>
        <tbody className='divide-y divide-slate-100'>
          {standings.map((team, index) => {
            const isUserTeam = team.teamId === userTeamId
            const isTopRank = index === 0
            const goalDifference = team.goalsFor - team.goalsAgainst

            return (
              <tr
                key={team.teamId}
                className={cn(
                  'transition-all hover:bg-slate-50',
                  isUserTeam && 'bg-blue-50/50 hover:bg-blue-50 border-l-4 border-l-blue-500',
                  isTopRank && !isUserTeam && 'bg-amber-50/30',
                )}
              >
                {/* 순위 */}
                <td className='px-4 py-4 whitespace-nowrap'>
                  <div className='flex items-center gap-2'>
                    <span
                      className={cn(
                        'font-bold text-lg',
                        isTopRank ? 'text-amber-600' : 'text-slate-700',
                      )}
                    >
                      {index + 1}
                    </span>
                    {isTopRank && <Trophy className='h-4 w-4 text-amber-500' />}
                    {team.rankChange && <RankChangeIndicator change={team.rankChange} />}
                  </div>
                </td>

                {/* 팀명 */}
                <td className='px-4 py-4 whitespace-nowrap'>
                  <div className='flex items-center gap-2'>
                    {team.logo && (
                      <img src={team.logo} alt={team.teamName} className='w-8 h-8 rounded-full' />
                    )}
                    <div>
                      <div
                        className={cn(
                          'font-semibold text-sm',
                          isUserTeam ? 'text-blue-700' : 'text-slate-900',
                        )}
                      >
                        {team.teamName}
                      </div>
                      {isUserTeam && (
                        <Badge variant='outline' className='text-[10px] h-4 px-1 mt-0.5'>
                          내 팀
                        </Badge>
                      )}
                    </div>
                  </div>
                </td>

                {/* 경기 수 */}
                <td className='px-4 py-4 text-center text-sm font-medium text-slate-700'>
                  {team.played}
                </td>

                {/* 승 */}
                <td className='px-4 py-4 text-center text-sm font-semibold text-green-600'>
                  {team.won}
                </td>

                {/* 무 */}
                <td className='px-4 py-4 text-center text-sm font-medium text-slate-500'>
                  {team.drawn}
                </td>

                {/* 패 */}
                <td className='px-4 py-4 text-center text-sm font-semibold text-red-600'>
                  {team.lost}
                </td>

                {/* 득점 */}
                <td className='px-4 py-4 text-center text-sm font-medium text-slate-700'>
                  {team.goalsFor}
                </td>

                {/* 실점 */}
                <td className='px-4 py-4 text-center text-sm font-medium text-slate-700'>
                  {team.goalsAgainst}
                </td>

                {/* 득실차 */}
                <td
                  className={cn(
                    'px-4 py-4 text-center text-sm font-bold',
                    goalDifference > 0
                      ? 'text-green-600'
                      : goalDifference < 0
                        ? 'text-red-600'
                        : 'text-slate-500',
                  )}
                >
                  {goalDifference > 0 ? '+' : ''}
                  {goalDifference}
                </td>

                {/* 승점 */}
                <td className='px-4 py-4 text-center'>
                  <span className='inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary font-bold text-sm'>
                    {team.points}
                  </span>
                </td>

                {/* 최근 5경기 폼 */}
                <td className='px-4 py-4'>
                  <RecentForm form={team.recentForm} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* 순위표 범례 */}
      <div className='px-4 py-3 bg-white border-t text-xs text-muted-foreground flex flex-wrap gap-4'>
        <div className='flex items-center gap-1.5'>
          <div className='w-3 h-3 rounded-sm bg-amber-100 border border-amber-300' />
          <span>1위 팀</span>
        </div>
        <div className='flex items-center gap-1.5'>
          <div className='w-3 h-3 rounded-sm bg-blue-50 border-l-2 border-l-blue-500' />
          <span>내 팀</span>
        </div>
        <div className='flex items-center gap-2 ml-auto'>
          <span className='font-medium'>승점 계산:</span>
          <span>승 3점, 무 1점, 패 0점</span>
        </div>
      </div>
    </div>
  )
}

/**
 * 순위 변동 표시 컴포넌트
 */
function RankChangeIndicator({ change }) {
  if (change === 0) {
    return <Minus className='h-3 w-3 text-slate-400' />
  }

  if (change > 0) {
    return (
      <div className='flex items-center gap-0.5 text-green-600'>
        <TrendingUp className='h-3 w-3' />
        <span className='text-[10px] font-bold'>{change}</span>
      </div>
    )
  }

  return (
    <div className='flex items-center gap-0.5 text-red-600'>
      <TrendingDown className='h-3 w-3' />
      <span className='text-[10px] font-bold'>{Math.abs(change)}</span>
    </div>
  )
}

/**
 * 최근 경기 결과 표시 컴포넌트
 * @param {string[]} form - 최근 경기 결과 배열 ['W', 'W', 'D', 'L', 'W']
 */
function RecentForm({ form = [] }) {
  if (!form || form.length === 0) {
    return <div className='text-xs text-muted-foreground text-center'>-</div>
  }

  return (
    <div className='flex items-center justify-center gap-1'>
      {form.slice(-5).map((result, idx) => {
        let bgColor = 'bg-slate-200'
        let label = '-'

        if (result === 'W') {
          bgColor = 'bg-green-500'
          label = 'W'
        } else if (result === 'D') {
          bgColor = 'bg-yellow-500'
          label = 'D'
        } else if (result === 'L') {
          bgColor = 'bg-red-500'
          label = 'L'
        }

        return (
          <div
            key={idx}
            className={cn(
              'w-6 h-6 rounded-sm flex items-center justify-center text-white text-[10px] font-bold',
              bgColor,
            )}
            title={
              result === 'W' ? '승리' : result === 'D' ? '무승부' : result === 'L' ? '패배' : ''
            }
          >
            {label}
          </div>
        )
      })}
    </div>
  )
}

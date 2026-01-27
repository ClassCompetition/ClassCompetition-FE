import { Card, CardContent } from '@/components/ui/card'
import { Users, Trophy, Target, Gamepad2 } from 'lucide-react'

export function TeamStatsCards({ teamData, membersCount }) {
  // 안전한 승률 계산 함수
  const calculateWinRate = () => {
    // 경기 수가 없거나 0이면 0% 반환
    if (!teamData.matchCount || teamData.matchCount === 0) return 0;
    
    // 승률 계산
    return Math.round((teamData.wins / teamData.matchCount) * 100);
  }

  return (
    <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
      <Card className='border-border bg-card'>
        <CardContent className='flex items-center gap-3 p-4'>
          <div className='rounded-xl bg-primary/10 p-2'>
            <Users className='h-5 w-5 text-primary' />
          </div>
          <div>
            <p className='text-xl font-bold text-foreground'>{membersCount}</p>
            <p className='text-xs text-muted-foreground'>팀원</p>
          </div>
        </CardContent>
      </Card>
      <Card className='border-border bg-card'>
        <CardContent className='flex items-center gap-3 p-4'>
          <div className='rounded-xl bg-[#71BF50]/10 p-2'>
            <Trophy className='h-5 w-5 text-[#71BF50]' />
          </div>
          <div>
            <p className='text-xl font-bold text-foreground'>{teamData.wins}</p>
            <p className='text-xs text-muted-foreground'>승리</p>
          </div>
        </CardContent>
      </Card>
      <Card className='border-border bg-card'>
        <CardContent className='flex items-center gap-3 p-4'>
          <div className='rounded-xl bg-[#D46934]/10 p-2'>
            <Target className='h-5 w-5 text-[#D46934]' />
          </div>
          <div>
            <p className='text-xl font-bold text-foreground'>{teamData.losses}</p>
            <p className='text-xs text-muted-foreground'>패배</p>
          </div>
        </CardContent>
      </Card>
      <Card className='border-border bg-card'>
        <CardContent className='flex items-center gap-3 p-4'>
          <div className='rounded-xl bg-[#F3CC4F]/10 p-2'>
            <Gamepad2 className='h-5 w-5 text-[#F3CC4F]' />
          </div>
          <div>
            {/* ⭐️ 수정된 부분: 안전한 계산 함수 호출 */}
            <p className='text-xl font-bold text-foreground'>
              {calculateWinRate()}%
            </p>
            <p className='text-xs text-muted-foreground'>승률</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
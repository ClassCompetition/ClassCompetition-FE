import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Trophy, Users } from 'lucide-react'

export function DashboardHeader() {
  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div>
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>안녕하세요!</h1>
        <p className='mt-1 text-muted-foreground'>오늘의 경기 일정과 팀 현황을 확인하세요.</p>
      </div>
      <div className='flex gap-2'>
        <Link to='/dashboard/teams/create'>
          <Button variant='outline' size='sm'>
            <Users className='mr-2 h-4 w-4' />팀 만들기
          </Button>
        </Link>
        <Link to='/dashboard/tournaments/create'>
          <Button size='sm' className='bg-primary text-primary-foreground hover:bg-primary/90'>
            <Trophy className='mr-2 h-4 w-4' />
            대회 개설
          </Button>
        </Link>
      </div>
    </div>
  )
}

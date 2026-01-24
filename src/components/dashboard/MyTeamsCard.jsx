import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ArrowRight, Gamepad2, Target } from 'lucide-react'

export function MyTeamsCard({ teams }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader className='flex flex-row items-center justify-between'>
        <div>
          <CardTitle className='text-foreground'>내 팀</CardTitle>
          <CardDescription>참여 중인 팀 목록</CardDescription>
        </div>
        <Link to='/dashboard/teams'>
          <Button variant='ghost' size='sm'>
            전체 보기
            <ArrowRight className='ml-1 h-4 w-4' />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className='space-y-4'>
        {teams.map((team) => (
          <Link key={team.id} to={`/dashboard/teams/${team.id}`} className='block'>
            <div className='rounded-lg border border-border bg-muted/30 p-4 transition-colors hover:border-primary/50'>
              <div className='mb-3 flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10'>
                    {team.sport === 'LoL' ? (
                      <Gamepad2 className='h-5 w-5 text-primary' />
                    ) : (
                      <Target className='h-5 w-5 text-primary' />
                    )}
                  </div>
                  <div>
                    <p className='font-semibold text-foreground'>{team.name}</p>
                    <p className='text-xs text-muted-foreground'>{team.sport}</p>
                  </div>
                </div>
                <Badge
                  variant={team.role === '팀장' ? 'default' : 'secondary'}
                  className={team.role === '팀장' ? 'bg-primary/10 text-primary hover:bg-primary/20' : ''}
                >
                  {team.role}
                </Badge>
              </div>

              <div className='space-y-2'>
                <div className='flex items-center justify-between text-sm'>
                  <span className='text-muted-foreground'>팀원</span>
                  <span className='text-foreground'>
                    {team.members}/{team.maxMembers}명
                  </span>
                </div>
                <Progress value={(team.members / team.maxMembers) * 100} className='h-2' />
              </div>
            </div>
          </Link>
        ))}

        <Link to='/dashboard/teams/join'>
          <Button variant='outline' className='w-full bg-transparent'>
            초대 코드로 팀 참가하기
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

import { Badge } from '@/components/ui/badge'
import { Users, Gamepad2, Target } from 'lucide-react'

export function TeamInfo({ team }) {
  return (
    <div className='flex items-start gap-4 rounded-lg border border-border bg-muted/30 p-4'>
      <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
        {team.sportType === 'lol' ? <Gamepad2 className='h-6 w-6 text-primary' /> : <Target className='h-6 w-6 text-primary' />}
      </div>
      <div className='flex-1'>
        <div className='flex items-center gap-2'>
          <h3 className='font-semibold text-foreground'>{team.name}</h3>
          <Badge variant='outline'>{team.sport}</Badge>
        </div>
        <p className='mt-1 text-sm text-muted-foreground'>{team.description}</p>
        <div className='mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground'>
          <span className='flex items-center gap-1'>
            <Users className='h-4 w-4' />
            {team.members}/{team.maxMembers}명
          </span>
          <span>팀장: {team.leader}</span>
        </div>
      </div>
    </div>
  )
}

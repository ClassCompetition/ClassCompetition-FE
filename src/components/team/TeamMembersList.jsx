import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Users, Crown, MoreHorizontal, Shield, UserMinus } from 'lucide-react'

export function TeamMembersList({ members, isLeader, handleKickMember }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <CardTitle className='flex items-center gap-2 text-base text-foreground'>
          <Users className='h-5 w-5 text-primary' />
          팀원 ({members.length})
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-2'>
        {members.map((member) => (
          <div
            key={member.id}
            className='flex items-center justify-between rounded-lg border border-border p-3'
          >
            <div className='flex items-center gap-3'>
              <Avatar className='h-9 w-9'>
                <AvatarFallback className='bg-primary/10 text-sm text-primary'>
                  {member.name[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className='flex items-center gap-1.5'>
                  <span className='text-sm font-medium text-foreground'>{member.name}</span>
                  {member.role === 'leader' && <Crown className='h-3.5 w-3.5 text-[#F3CC4F]' />}
                </div>
                <Badge variant='secondary' className='mt-0.5 text-xs'>
                  {member.position}
                </Badge>
              </div>
            </div>
            {isLeader && member.role !== 'leader' && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant='ghost' size='icon' className='h-8 w-8'>
                    <MoreHorizontal className='h-4 w-4' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>
                    <Shield className='mr-2 h-4 w-4' />
                    부팀장 임명
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <DropdownMenuItem
                        className='text-destructive'
                        onSelect={(e) => e.preventDefault()}
                      >
                        <UserMinus className='mr-2 h-4 w-4' />
                        내보내기
                      </DropdownMenuItem>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>팀원 내보내기</AlertDialogTitle>
                        <AlertDialogDescription>
                          {member.name}님을 팀에서 내보내시겠습니까?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>취소</AlertDialogCancel>
                        <AlertDialogAction
                          className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
                          onClick={() => handleKickMember(member.id)}
                        >
                          내보내기
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

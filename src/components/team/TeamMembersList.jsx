// src/components/team/TeamMembersList.jsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar' // AvatarImage 추가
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
import { Users, Crown, MoreHorizontal, Shield, UserMinus, Sparkles } from 'lucide-react'
import { useState } from 'react'

export function TeamMembersList({ members, isLeader, handleKickMember }) {
  const [isAnimationDialogOpen, setIsAnimationDialogOpen] = useState(false)

  const handlePurchaseAnimation = () => {
    // TODO: 서버에 구매 요청
    console.log('라인업 애니메이션 구매: 500P 차감')
    setIsAnimationDialogOpen(false)
    alert('라인업 애니메이션을 구매했습니다!')
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <CardTitle className='flex items-center justify-between text-base text-foreground'>
          <div className='flex items-center gap-2'>
            <Users className='h-5 w-5 text-primary' />
            팀원 ({members.length})
          </div>
          <AlertDialog open={isAnimationDialogOpen} onOpenChange={setIsAnimationDialogOpen}>
            <AlertDialogTrigger asChild>
              <Button className='bg-primary text-primary-foreground' size='sm'>
                <Sparkles className='mr-1 h-4 w-4' />
                라인업 애니메이션
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>라인업 애니메이션 구매</AlertDialogTitle>
                <AlertDialogDescription>
                  라인업 애니메이션 구매 시 <span className='font-bold text-primary'>500P</span>가
                  차감됩니다.
                  <br />
                  구매하시겠습니까?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>취소</AlertDialogCancel>
                <AlertDialogAction onClick={handlePurchaseAnimation}>구매하기</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-2'>
        {members.map((member) => {
          // ⭐️ [수정 핵심] 백엔드 데이터 구조에 맞춰 user 객체에서 정보 추출
          // 백엔드 구조: { id, role, position, user: { name, email, avatarUrl } }
          const userName = member.user?.name || '알 수 없음';
          const userInitial = userName[0] || '?';
          const avatarUrl = member.user?.avatarUrl;

          return (
            <div
              key={member.id}
              className='flex items-center justify-between rounded-lg border border-border p-3'
            >
              <div className='flex items-center gap-3'>
                <Avatar className='h-9 w-9'>
                  {avatarUrl && <AvatarImage src={avatarUrl} alt={userName} />}
                  <AvatarFallback className='bg-primary/10 text-sm text-primary'>
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className='flex items-center gap-1.5'>
                    {/* ⭐️ [수정] member.name -> userName 변수 사용 */}
                    <span className='text-sm font-medium text-foreground'>{userName}</span>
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
                            {userName}님을 팀에서 내보내시겠습니까?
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
          )
        })}
      </CardContent>
    </Card>
  )
}
// src/components/team/TeamMembersList.jsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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

// ⭐️ [수정완료] props에 mainTactic 추가
export function TeamMembersList({ members, isLeader, handleKickMember, sportType, teamName, mainTactic }) {
  
  const handleShowAnimation = () => {
    // 1. 대표 전술이 없으면 경고
    if (!mainTactic || !mainTactic.positions) {
      alert("⚠️ 대표 전술이 설정되어 있지 않습니다.\n[전술 보드] 탭에서 대표 전술을 먼저 설정해주세요!");
      return;
    }

    // 2. 종목 파일 매핑
    const type = (sportType || '').toLowerCase();
    const animationFiles = {
      lol: 'lol_lineup.html',
      soccer: 'soccer_lineup.html',
      basketball: 'basketball_lineup.html'
    };

    const targetFile = animationFiles[type];

    if (!targetFile) {
      alert("애니메이션을 제공하지 않는 종목입니다.");
      return;
    }

    // 3. ⭐️ 데이터 직렬화 (전술 데이터 -> URL 파라미터)
    const lineupData = mainTactic.positions.map(p => ({
      name: p.name || '미정', 
      role: p.role,          
      x: p.x,                 
      y: p.y
    }));

    const encodedData = encodeURIComponent(JSON.stringify(lineupData));
    const encodedTeamName = encodeURIComponent(teamName);

    // 4. 새 창 열기 (데이터 전달)
    window.open(`/animations/${targetFile}?team=${encodedTeamName}&data=${encodedData}`, '_blank');
  };

  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <CardTitle className='flex items-center justify-between text-base text-foreground'>
          <div className='flex items-center gap-2'>
            <Users className='h-5 w-5 text-primary' />
            팀원 ({members.length})
          </div>
          
          <Button 
            className='bg-primary text-primary-foreground' 
            size='sm'
            onClick={handleShowAnimation}
          >
            <Sparkles className='mr-1 h-4 w-4' />
            라인업 보기
          </Button>

        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-2'>
        {members.map((member) => {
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
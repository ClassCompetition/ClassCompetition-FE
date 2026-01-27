// src/components/team/PendingRequestsList.jsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { UserPlus } from 'lucide-react'

export function PendingRequestsList({
  pendingRequests,
  isLeader,
  handleRejectRequest,
  handleApproveRequest,
}) {
  if (!isLeader) {
    return null
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <CardTitle className='flex items-center gap-2 text-base text-foreground'>
          <UserPlus className='h-5 w-5 text-[#ECA063]' />
          가입 신청 ({pendingRequests.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {pendingRequests.length === 0 ? (
          <p className='py-4 text-center text-sm text-muted-foreground'>
            대기 중인 신청이 없습니다.
          </p>
        ) : (
          <div className='space-y-2'>
            {pendingRequests.map((request) => {
               // ⭐️ [수정] 데이터 구조 안전하게 접근 (request.user.name)
               const userName = request.user?.name || request.name || '신청자';
               const userInitial = userName[0] || '?';
               const avatarUrl = request.user?.avatarUrl;

               return (
                <div key={request.id} className='rounded-lg border border-border p-3'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <Avatar className='h-9 w-9'>
                        {avatarUrl && <AvatarImage src={avatarUrl} />}
                        <AvatarFallback className='bg-[#ECA063]/10 text-sm text-[#ECA063]'>
                          {userInitial}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className='text-sm font-medium text-foreground'>{userName}</p>
                        <p className='text-xs text-muted-foreground'>
                          {request.position} | {new Date(request.appliedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className='flex gap-2'>
                      <Button
                        size='sm'
                        variant='outline'
                        onClick={() => handleRejectRequest(request.id)}
                      >
                        거절
                      </Button>
                      <Button size='sm' onClick={() => handleApproveRequest(request.id)}>
                        승인
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Shield, UserPlus, X, History } from 'lucide-react'

export function PermissionsSection({ admins, setAdmins, handleChange }) {
  return (
    <Card
      id='permissions'
      className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
    >
      <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
        <div className='flex items-center gap-2'>
          <Shield className='h-5 w-5 text-[#529DCB]' />
          <CardTitle className='text-lg font-bold text-[#111827]'>권한</CardTitle>
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          공동 관리자를 추가하고 권한을 관리합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-6 p-6'>
        <div className='space-y-3'>
          <Label className='text-sm font-medium text-[#111827]'>공동 관리자</Label>
          <div className='space-y-2'>
            {admins.map((admin) => (
              <div
                key={admin.id}
                className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-3'
              >
                <div className='flex items-center gap-3'>
                  <Avatar className='h-8 w-8'>
                    <AvatarFallback className='bg-[#529DCB]/10 text-[#529DCB]'>
                      {admin.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className='text-sm font-medium text-[#111827]'>{admin.name}</p>
                    <p className='text-xs text-[#6B7280]'>
                      {admin.role === 'owner' ? '대회 생성자' : '공동 관리자'}
                    </p>
                  </div>
                </div>
                {admin.role !== 'owner' && (
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-[#6B7280] hover:text-[#D46934]'
                    onClick={() => {
                      setAdmins(admins.filter((a) => a.id !== admin.id))
                      handleChange()
                    }}
                  >
                    <X className='h-4 w-4' />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className='flex gap-3'>
          <Dialog>
            <DialogTrigger asChild>
              <Button className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'>
                <UserPlus className='mr-2 h-4 w-4' />
                관리자 추가
              </Button>
            </DialogTrigger>
            <DialogContent className='rounded-2xl'>
              <DialogHeader>
                <DialogTitle>관리자 추가</DialogTitle>
                <DialogDescription>공동 관리자로 초대할 사용자를 검색하세요.</DialogDescription>
              </DialogHeader>
              <Input
                placeholder='이름 또는 이메일로 검색...'
                className='rounded-xl border-[#E5E7EB]'
              />
              <DialogFooter>
                <Button variant='outline' className='rounded-xl bg-transparent'>
                  취소
                </Button>
                <Button className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'>
                  초대하기
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant='outline' className='rounded-xl bg-transparent'>
            <History className='mr-2 h-4 w-4' />
            운영 로그 보기
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

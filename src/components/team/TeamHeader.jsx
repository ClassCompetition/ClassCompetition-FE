import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ArrowLeft, Gamepad2, UserPlus, Settings, Check, Copy, RefreshCw } from 'lucide-react'

export function TeamHeader({
  teamData,
  isLeader,
  inviteCode,
  copiedCode,
  isRegenerating,
  copyInviteCode,
  regenerateInviteCode,
  onSettingsClick,
}) {
  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
      <div className='flex items-start gap-4'>
        <Link to='/dashboard/teams'>
          <Button variant='ghost' size='icon' className='mt-1 shrink-0'>
            <ArrowLeft className='h-5 w-5' />
          </Button>
        </Link>
        <div className='flex items-start gap-3'>
          <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10'>
            <Gamepad2 className='h-7 w-7 text-primary' />
          </div>
          <div>
            <div className='flex items-center gap-2'>
              <h1 className='text-2xl font-bold text-foreground'>{teamData.name}</h1>
              <Badge variant='outline'>{teamData.sport}</Badge>
            </div>
            <p className='mt-1 text-sm text-muted-foreground'>{teamData.description}</p>
          </div>
        </div>
      </div>
      {isLeader && (
        <div className='flex gap-2 pl-12 sm:pl-0'>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant='outline' size='sm'>
                <UserPlus className='mr-2 h-4 w-4' />
                초대하기
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>팀원 초대하기</DialogTitle>
                <DialogDescription>초대 코드를 팀원에게 공유하세요.</DialogDescription>
              </DialogHeader>
              <div className='space-y-4'>
                <div className='flex items-center gap-2 rounded-lg bg-muted p-4'>
                  <Input value={inviteCode} readOnly className='font-mono text-lg' />
                  <Button variant='outline' size='icon' onClick={copyInviteCode}>
                    {copiedCode ? (
                      <Check className='h-4 w-4 text-primary' />
                    ) : (
                      <Copy className='h-4 w-4' />
                    )}
                  </Button>
                </div>
                <Button
                  variant='outline'
                  className='w-full bg-transparent'
                  onClick={regenerateInviteCode}
                  disabled={isRegenerating}
                >
                  <RefreshCw className={`mr-2 h-4 w-4 ${isRegenerating ? 'animate-spin' : ''}`} />
                  초대 코드 새로 생성
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant='outline' size='sm' onClick={onSettingsClick}>
            <Settings className='mr-2 h-4 w-4' />
            설정
          </Button>
        </div>
      )}
    </div>
  )
}

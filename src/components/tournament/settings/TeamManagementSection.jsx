import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Users, Check, X, UserMinus, UserPlus } from 'lucide-react'
import { cn } from '@/lib/utils'

const statusConfig = {
  pending: {
    label: '승인대기',
    className: 'bg-[#F3CC4F]/10 text-[#D46934] border-[#F3CC4F]',
  },
  approved: {
    label: '승인',
    className: 'bg-[#71BF50]/10 text-[#71BF50] border-[#71BF50]',
  },
  cancelled: {
    label: '취소',
    className: 'bg-[#ECA063]/10 text-[#ECA063] border-[#ECA063]',
  },
  disqualified: {
    label: '실격',
    className: 'bg-[#D46934]/10 text-[#D46934] border-[#D46934]',
  },
}

export function TeamManagementSection({
  registrationDeadline,
  setRegistrationDeadline,
  minTeams,
  setMinTeams,
  maxTeams,
  setMaxTeams,
  teams,
  handleTeamAction,
  handleChange,
}) {
  return (
    <Card id='teams' className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'>
      <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
        <div className='flex items-center gap-2'>
          <Users className='h-5 w-5 text-[#529DCB]' />
          <CardTitle className='text-lg font-bold text-[#111827]'>참가팀 관리</CardTitle>
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          참가 팀 등록 및 승인을 관리합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-6 p-6'>
        <div className='grid gap-6 lg:grid-cols-3'>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>참가 신청 마감일</Label>
            <Input
              type='date'
              value={registrationDeadline}
              onChange={(e) => {
                setRegistrationDeadline(e.target.value)
                handleChange()
              }}
              className='rounded-xl border-[#E5E7EB]'
            />
          </div>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>최소 참가 팀 수</Label>
            <Input
              type='number'
              min={2}
              value={minTeams}
              onChange={(e) => {
                setMinTeams(parseInt(e.target.value))
                handleChange()
              }}
              className='rounded-xl border-[#E5E7EB]'
            />
          </div>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>최대 참가 팀 수</Label>
            <Input
              type='number'
              min={2}
              value={maxTeams}
              onChange={(e) => {
                setMaxTeams(parseInt(e.target.value))
                handleChange()
              }}
              className='rounded-xl border-[#E5E7EB]'
            />
          </div>
        </div>

        <div className='rounded-xl border border-[#E5E7EB]'>
          <Table>
            <TableHeader>
              <TableRow className='bg-[#F7F8FA]/50 hover:bg-[#F7F8FA]/50'>
                <TableHead className='font-medium text-[#111827]'>팀명</TableHead>
                <TableHead className='font-medium text-[#111827]'>소속</TableHead>
                <TableHead className='font-medium text-[#111827]'>상태</TableHead>
                <TableHead className='text-right font-medium text-[#111827]'>액션</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teams.map((team) => (
                <TableRow key={team.id}>
                  <TableCell className='font-medium text-[#111827]'>{team.name}</TableCell>
                  <TableCell className='text-[#6B7280]'>{team.affiliation}</TableCell>
                  <TableCell>
                    <Badge
                      variant='outline'
                      className={cn('border', statusConfig[team.status]?.className)}
                    >
                      {statusConfig[team.status]?.label}
                    </Badge>
                  </TableCell>
                  <TableCell className='text-right'>
                    <div className='flex justify-end gap-2'>
                      {team.status === 'pending' && (
                        <>
                          <Button
                            size='sm'
                            className='h-8 rounded-xl bg-[#71BF50] text-white hover:bg-[#71BF50]/90'
                            onClick={() => handleTeamAction(team.id, 'approve')}
                          >
                            <Check className='mr-1 h-3 w-3' />
                            승인
                          </Button>
                          <Button
                            size='sm'
                            variant='outline'
                            className='h-8 rounded-xl bg-transparent'
                            onClick={() => handleTeamAction(team.id, 'reject')}
                          >
                            <X className='mr-1 h-3 w-3' />
                            거절
                          </Button>
                        </>
                      )}
                      {team.status === 'approved' && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size='sm'
                              variant='outline'
                              className='h-8 rounded-xl border-[#D46934] bg-transparent text-[#D46934] hover:bg-[#D46934]/10'
                            >
                              <UserMinus className='mr-1 h-3 w-3' />
                              실격
                            </Button>
                          </DialogTrigger>
                          <DialogContent className='rounded-2xl'>
                            <DialogHeader>
                              <DialogTitle>팀 실격 처리</DialogTitle>
                              <DialogDescription>
                                {team.name}을(를) 실격 처리하시겠습니까? 사유를 입력해주세요.
                              </DialogDescription>
                            </DialogHeader>
                            <Textarea
                              placeholder='실격 사유를 입력하세요...'
                              className='rounded-xl border-[#E5E7EB]'
                            />
                            <DialogFooter>
                              <Button variant='outline' className='rounded-xl bg-transparent'>
                                취소
                              </Button>
                              <Button
                                className='rounded-xl bg-[#D46934] text-white hover:bg-[#D46934]/90'
                                onClick={() => handleTeamAction(team.id, 'disqualify')}
                              >
                                실격 처리
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Button className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'>
          <UserPlus className='mr-2 h-4 w-4' />팀 추가 (수동 초대)
        </Button>
      </CardContent>
    </Card>
  )
}

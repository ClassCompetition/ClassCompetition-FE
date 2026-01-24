import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import { AlertTriangle, RefreshCw, Vote, Trash2 } from 'lucide-react'

export function DangerZoneSection({ tournamentData, deleteConfirmText, setDeleteConfirmText }) {
  return (
    <Card
      id='danger'
      className='overflow-hidden rounded-2xl border-[#D46934]/30 bg-white shadow-sm'
    >
      <CardHeader className='border-b border-[#D46934]/20 bg-[#D46934]/5'>
        <div className='flex items-center gap-2'>
          <AlertTriangle className='h-5 w-5 text-[#D46934]' />
          <CardTitle className='text-lg font-bold text-[#D46934]'>위험 영역</CardTitle>
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          되돌릴 수 없는 작업입니다. 신중하게 진행하세요.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-4 p-6'>
        <div className='flex flex-wrap gap-3'>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant='outline'
                className='rounded-xl border-[#ECA063] bg-transparent text-[#ECA063] hover:bg-[#ECA063]/10'
              >
                <RefreshCw className='mr-2 h-4 w-4' />
                대진/경기 재생성 (결과 초기화)
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className='rounded-2xl'>
              <AlertDialogHeader>
                <AlertDialogTitle className='text-[#D46934]'>대진 재생성</AlertDialogTitle>
                <AlertDialogDescription>
                  모든 경기 결과가 초기화됩니다. 현재 8개의 경기와 4개의 결과가 삭제됩니다.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className='space-y-2'>
                <Label className='text-sm'>확인을 위해 대회명을 입력하세요</Label>
                <Input
                  placeholder={tournamentData.name}
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className='rounded-xl border-[#E5E7EB]'
                />
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel className='rounded-xl'>취소</AlertDialogCancel>
                <AlertDialogAction
                  className='rounded-xl bg-[#ECA063] text-white hover:bg-[#ECA063]/90'
                  disabled={deleteConfirmText !== tournamentData.name}
                >
                  재생성
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant='outline'
                className='rounded-xl border-[#ECA063] bg-transparent text-[#ECA063] hover:bg-[#ECA063]/10'
              >
                <Vote className='mr-2 h-4 w-4' />
                투표 데이터 초기화
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className='rounded-2xl'>
              <AlertDialogHeader>
                <AlertDialogTitle className='text-[#D46934]'>투표 데이터 초기화</AlertDialogTitle>
                <AlertDialogDescription>
                  모든 승부예측 데이터가 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className='rounded-xl'>취소</AlertDialogCancel>
                <AlertDialogAction className='rounded-xl bg-[#ECA063] text-white hover:bg-[#ECA063]/90'>
                  초기화
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant='outline'
                className='rounded-xl border-[#D46934] bg-transparent text-[#D46934] hover:bg-[#D46934]/10'
              >
                <Trash2 className='mr-2 h-4 w-4' />
                대회 삭제
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className='rounded-2xl'>
              <AlertDialogHeader>
                <AlertDialogTitle className='text-[#D46934]'>대회 삭제</AlertDialogTitle>
                <AlertDialogDescription>
                  대회의 모든 데이터(참가팀, 경기, 결과, 승부예측)가 영구적으로 삭제됩니다.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className='space-y-2'>
                <Label className='text-sm'>확인을 위해 대회명을 입력하세요</Label>
                <Input placeholder={tournamentData.name} className='rounded-xl border-[#E5E7EB]' />
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel className='rounded-xl'>취소</AlertDialogCancel>
                <AlertDialogAction className='rounded-xl bg-[#D46934] text-white hover:bg-[#D46934]/90'>
                  삭제
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  )
}

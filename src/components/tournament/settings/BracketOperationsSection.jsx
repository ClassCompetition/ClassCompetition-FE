import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
// RadioGroup 관련 import 제거
import {
  GitBranch,
  Lock,
  AlertTriangle,
  RefreshCw,
  Loader2,
  Trophy,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { tournamentService } from '@/api'

export function BracketOperationsSection({
  tournamentData,
  byeEnabled,
  setByeEnabled,
  groupCount,
  setGroupCount,
  isInProgress,
  handleChange,
}) {
  const [isGenerating, setIsGenerating] = useState(false)
  const isHybrid = tournamentData.format === 'HYBRID'

  // 본선 토너먼트 시작 (하이브리드용)
  const handleStartPlayoff = async () => {
    if (!confirm('예선 리그를 종료하고 본선 토너먼트를 시작하시겠습니까?')) return
    setIsGenerating(true)
    try {
      await tournamentService.startPlayoff(tournamentData.id)
      handleChange() // refresh
      alert('본선 토너먼트가 시작되었습니다!')
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.error?.message || '본선 시작 실패')
    } finally {
      setIsGenerating(false)
    }
  }

  // 대진표 생성 (랜덤 고정)
  const handleGenerateBracket = async () => {
    if (!confirm('대진표를 생성하시겠습니까? 대회가 시작되며 이 작업은 되돌릴 수 없습니다.')) {
      return
    }

    setIsGenerating(true)
    try {
      // ⭐️ [수정] 조건문 제거 -> 무조건 랜덤 생성 API 호출
      await tournamentService.generateBracket(tournamentData.id)
      alert('대진표가 생성되었습니다!')
      window.location.href = `/dashboard/tournaments/${tournamentData.id}`
      
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.error?.message || '대진표 생성에 실패했습니다')
    } finally {
      setIsGenerating(false)
    }
  }

  const canGenerateBracket =
    tournamentData &&
    (tournamentData.status === 'RECRUITING' || tournamentData.status === 'UPCOMING')

  return (
    <Card id='bracket' className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'>
      <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
        <div className='flex items-center gap-2'>
          <GitBranch className='h-5 w-5 text-[#529DCB]' />
          <CardTitle className='text-lg font-bold text-[#111827]'>대진/리그 운영</CardTitle>
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          대진표 생성 및 운영 방식을 설정합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-6 p-6'>
        <div className='grid gap-6 lg:grid-cols-2'>
          <div className='space-y-2'>
            <Label className='flex items-center gap-2 text-sm font-medium text-[#111827]'>
              브라켓 크기
              <Lock className='h-3 w-3 text-[#6B7280]' />
            </Label>
            <Input
              value={`${tournamentData?.bracketSize || 8}강`}
              disabled
              className='rounded-xl border-[#E5E7EB] bg-[#F7F8FA]'
            />
          </div>
          <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
            <div>
              <Label className='text-sm font-medium text-[#111827]'>부전승 처리</Label>
              <p className='text-xs text-[#6B7280]'>홀수 팀 참가 시 부전승 자동 배정</p>
            </div>
            <Switch
              checked={byeEnabled}
              onCheckedChange={(checked) => {
                setByeEnabled(checked)
                handleChange()
              }}
              disabled={isInProgress}
            />
          </div>
        </div>

        {/* Group Settings for Hybrid/League */}
        {(tournamentData.format === 'LEAGUE' || isHybrid) && !isInProgress && (
          <div className='space-y-2'>
            <Label>조(Group) 설정</Label>
            <div className='flex gap-2 items-center'>
              <Input
                type='number'
                value={groupCount}
                onChange={(e) => {
                  setGroupCount(e.target.value)
                  handleChange()
                }}
                className='w-24 rounded-xl border-[#E5E7EB]'
                disabled={isInProgress}
              />
              <span className='text-sm text-[#6B7280]'>개 조</span>
            </div>
          </div>
        )}

        {/* ⭐️ [삭제됨] 대진 생성 방식 선택 라디오 버튼 영역 제거 */}

        {/* Generate Bracket Button */}
        {canGenerateBracket && (
          <div className='rounded-xl border border-[#529DCB] bg-[#529DCB]/5 p-4'>
            <div className='flex items-start gap-3'>
              <GitBranch className='h-5 w-5 shrink-0 text-[#529DCB]' />
              <div className='flex-1'>
                <p className='text-sm font-medium text-[#111827]'>대진표 생성</p>
                {/* ⭐️ [수정] 텍스트 고정 */}
                <p className='mt-1 text-xs text-[#6B7280]'>
                  참가 팀을 랜덤으로 배치하여 대진표를 자동 생성합니다.
                </p>
                <Button
                  onClick={handleGenerateBracket}
                  disabled={isGenerating}
                  size='sm'
                  className='mt-3 rounded-xl bg-[#529DCB] hover:bg-[#529DCB]/90'
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                      생성 중...
                    </>
                  ) : (
                    '대진표 생성'
                  )}
                </Button>
                <p className='mt-2 text-xs text-red-500 font-medium'>
                  ※ 대진표를 생성하면 대회가 즉시 '진행 중'으로 변경되며, 추가 모집이 마감됩니다.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Start Playoff Button for Hybrid */}
        {isHybrid && tournamentData.status === 'ONGOING' && (
          <div className='rounded-xl border border-[#529DCB] bg-[#529DCB]/5 p-4'>
            <div className='flex items-start gap-3'>
              <Trophy className='h-5 w-5 shrink-0 text-[#529DCB]' />
              <div className='flex-1'>
                <p className='text-sm font-medium text-[#111827]'>본선 토너먼트 진행</p>
                <p className='mt-1 text-xs text-[#6B7280]'>
                  예선 리그 순위에 따라 본선 대진표를 생성합니다.
                </p>
                <Button
                  onClick={handleStartPlayoff}
                  disabled={isGenerating}
                  size='sm'
                  className='mt-3 rounded-xl bg-[#529DCB] hover:bg-[#529DCB]/90'
                >
                  본선 토너먼트 시작
                </Button>
              </div>
            </div>
          </div>
        )}

        {tournamentData?.status === 'ONGOING' && !isHybrid && (
          <div className='rounded-xl border border-[#ECA063] bg-[#ECA063]/5 p-4'>
            <div className='flex items-start gap-3'>
              <AlertTriangle className='h-5 w-5 shrink-0 text-[#ECA063]' />
              <div className='flex-1'>
                <p className='text-sm font-medium text-[#111827]'>대진 재생성</p>
                <p className='mt-1 text-xs text-[#6B7280]'>
                  대진표를 다시 생성하면 기존의 모든 경기 결과가 초기화됩니다.
                </p>
                <Button
                  variant='outline'
                  size='sm'
                  className='mt-3 rounded-xl border-[#ECA063] bg-transparent text-[#ECA063] hover:bg-[#ECA063]/10'
                  disabled
                >
                  <RefreshCw className='mr-2 h-4 w-4' />
                  대진 재생성 (준비중)
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
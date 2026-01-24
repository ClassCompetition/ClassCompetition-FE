import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Vote, AlertTriangle } from 'lucide-react'

export function PredictionSection({
  predictionEnabled,
  setPredictionEnabled,
  predictionCloseMinutes,
  setPredictionCloseMinutes,
  oddsType,
  setOddsType,
  minBetPoints,
  setMinBetPoints,
  maxBetPoints,
  setMaxBetPoints,
  refundOnCancel,
  setRefundOnCancel,
  maxPredictionChanges,
  setMaxPredictionChanges,
  handleChange,
}) {
  return (
    <Card
      id='prediction'
      className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'
    >
      <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Vote className='h-5 w-5 text-[#529DCB]' />
            <CardTitle className='text-lg font-bold text-[#111827]'>승부예측 (투표)</CardTitle>
          </div>
          <Switch
            checked={predictionEnabled}
            onCheckedChange={(checked) => {
              setPredictionEnabled(checked)
              handleChange()
            }}
          />
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          승부예측 기능의 활성화 및 세부 설정을 관리합니다.
        </CardDescription>
      </CardHeader>
      {predictionEnabled && (
        <CardContent className='space-y-6 p-6'>
          <div className='grid gap-6 lg:grid-cols-2'>
            <div className='space-y-2'>
              <Label className='text-sm font-medium text-[#111827]'>예측 마감 시간</Label>
              <div className='flex items-center gap-2'>
                <span className='text-sm text-[#6B7280]'>경기 시작</span>
                <Input
                  type='number'
                  min={0}
                  value={predictionCloseMinutes}
                  onChange={(e) => {
                    setPredictionCloseMinutes(parseInt(e.target.value))
                    handleChange()
                  }}
                  className='w-20 rounded-xl border-[#E5E7EB]'
                />
                <span className='text-sm text-[#6B7280]'>분 전 마감</span>
              </div>
            </div>
            <div className='space-y-2'>
              <Label className='text-sm font-medium text-[#111827]'>배당 방식</Label>
              <Select
                value={oddsType}
                onValueChange={(v) => {
                  setOddsType(v)
                  handleChange()
                }}
              >
                <SelectTrigger className='rounded-xl border-[#E5E7EB]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='fixed'>고정 배당</SelectItem>
                  <SelectItem value='participation'>참여 비율 배당</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className='grid gap-6 lg:grid-cols-2'>
            <div className='space-y-2'>
              <Label className='text-sm font-medium text-[#111827]'>최소 베팅 포인트</Label>
              <Input
                type='number'
                min={1}
                value={minBetPoints}
                onChange={(e) => {
                  setMinBetPoints(parseInt(e.target.value))
                  handleChange()
                }}
                className='rounded-xl border-[#E5E7EB]'
              />
            </div>
            <div className='space-y-2'>
              <Label className='text-sm font-medium text-[#111827]'>최대 베팅 포인트</Label>
              <Input
                type='number'
                min={1}
                value={maxBetPoints}
                onChange={(e) => {
                  setMaxBetPoints(parseInt(e.target.value))
                  handleChange()
                }}
                className='rounded-xl border-[#E5E7EB]'
              />
            </div>
          </div>

          <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
            <div>
              <Label className='text-sm font-medium text-[#111827]'>취소/몰수 시 환불</Label>
              <p className='text-xs text-[#6B7280]'>경기 취소 또는 몰수 시 베팅 포인트 환불</p>
            </div>
            <Switch
              checked={refundOnCancel}
              onCheckedChange={(checked) => {
                setRefundOnCancel(checked)
                handleChange()
              }}
            />
          </div>

          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>예측 변경 가능 횟수</Label>
            <div className='flex items-center gap-2'>
              <Input
                type='number'
                min={0}
                value={maxPredictionChanges}
                onChange={(e) => {
                  setMaxPredictionChanges(parseInt(e.target.value))
                  handleChange()
                }}
                className='w-24 rounded-xl border-[#E5E7EB]'
              />
              <span className='text-sm text-[#6B7280]'>회</span>
            </div>
            <p className='flex items-center gap-1 text-xs text-[#ECA063]'>
              <AlertTriangle className='h-3 w-3' />
              경기 시작 후에는 예측을 변경할 수 없습니다.
            </p>
          </div>
        </CardContent>
      )}
    </Card>
  )
}

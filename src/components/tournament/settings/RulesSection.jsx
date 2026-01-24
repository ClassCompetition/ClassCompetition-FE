import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FileText } from 'lucide-react'

export function RulesSection({
  matchFormat,
  setMatchFormat,
  scoreType,
  setScoreType,
  resultPermission,
  setResultPermission,
  adminConfirmRequired,
  setAdminConfirmRequired,
  resultEditHours,
  setResultEditHours,
  forfeitAutoScore,
  setForfeitAutoScore,
  handleChange,
}) {
  return (
    <Card id='rules' className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'>
      <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
        <div className='flex items-center gap-2'>
          <FileText className='h-5 w-5 text-[#529DCB]' />
          <CardTitle className='text-lg font-bold text-[#111827]'>결과/규칙</CardTitle>
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          경기 규칙 및 결과 입력 방식을 설정합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-6 p-6'>
        <div className='grid gap-6 lg:grid-cols-2'>
          <div className='space-y-3'>
            <Label className='text-sm font-medium text-[#111827]'>경기 규칙</Label>
            <RadioGroup
              value={matchFormat}
              onValueChange={(v) => {
                setMatchFormat(v)
                handleChange()
              }}
            >
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='bo1' id='bo1' />
                <Label htmlFor='bo1' className='text-sm text-[#111827]'>
                  단판제
                </Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='bo3' id='bo3' />
                <Label htmlFor='bo3' className='text-sm text-[#111827]'>
                  3판 2선승제
                </Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='bo5' id='bo5' />
                <Label htmlFor='bo5' className='text-sm text-[#111827]'>
                  5판 3선승제
                </Label>
              </div>
            </RadioGroup>
          </div>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>스코어 방식</Label>
            <Select
              value={scoreType}
              onValueChange={(v) => {
                setScoreType(v)
                handleChange()
              }}
            >
              <SelectTrigger className='rounded-xl border-[#E5E7EB]'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='set'>세트 스코어 (2:1)</SelectItem>
                <SelectItem value='point'>점수 스코어 (25:21)</SelectItem>
                <SelectItem value='goal'>골 스코어 (3:2)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='space-y-3'>
          <Label className='text-sm font-medium text-[#111827]'>결과 입력 권한</Label>
          <RadioGroup
            value={resultPermission}
            onValueChange={(v) => {
              setResultPermission(v)
              handleChange()
            }}
          >
            <div className='flex items-center space-x-2'>
              <RadioGroupItem value='admin' id='admin-only' />
              <Label htmlFor='admin-only' className='text-sm text-[#111827]'>
                운영자만
              </Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem value='team' id='team-allowed' />
              <Label htmlFor='team-allowed' className='text-sm text-[#111827]'>
                팀장도 가능
              </Label>
            </div>
          </RadioGroup>
        </div>

        {resultPermission === 'team' && (
          <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
            <div>
              <Label className='text-sm font-medium text-[#111827]'>운영자 최종 확정 필요</Label>
              <p className='text-xs text-[#6B7280]'>팀장이 입력한 결과를 운영자가 확인 후 확정</p>
            </div>
            <Switch
              checked={adminConfirmRequired}
              onCheckedChange={(checked) => {
                setAdminConfirmRequired(checked)
                handleChange()
              }}
            />
          </div>
        )}

        <div className='grid gap-6 lg:grid-cols-2'>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>결과 수정 가능 시간</Label>
            <div className='flex items-center gap-2'>
              <Input
                type='number'
                min={0}
                value={resultEditHours}
                onChange={(e) => {
                  setResultEditHours(parseInt(e.target.value))
                  handleChange()
                }}
                className='w-24 rounded-xl border-[#E5E7EB]'
              />
              <span className='text-sm text-[#6B7280]'>시간 (경기 종료 후)</span>
            </div>
          </div>
          <div className='flex items-center justify-between rounded-xl border border-[#E5E7EB] p-4'>
            <div>
              <Label className='text-sm font-medium text-[#111827]'>몰수/기권 자동 스코어</Label>
              <p className='text-xs text-[#6B7280]'>몰수 시 자동으로 스코어 반영</p>
            </div>
            <Switch
              checked={forfeitAutoScore}
              onCheckedChange={(checked) => {
                setForfeitAutoScore(checked)
                handleChange()
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

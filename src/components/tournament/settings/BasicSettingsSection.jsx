import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Settings, Lock, CalendarIcon } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { cn } from '@/lib/utils'

export function BasicSettingsSection({
  name,
  setName,

  announcement,
  setAnnouncement,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  tournamentData,
  handleChange,
}) {
  return (
    <Card id='basic' className='overflow-hidden rounded-2xl border-[#E5E7EB] bg-white shadow-sm'>
      <CardHeader className='border-b border-[#E5E7EB] bg-[#F7F8FA]/50'>
        <div className='flex items-center gap-2'>
          <Settings className='h-5 w-5 text-[#529DCB]' />
          <CardTitle className='text-lg font-bold text-[#111827]'>기본 설정</CardTitle>
        </div>
        <CardDescription className='text-xs text-[#6B7280]'>
          대회의 기본 정보를 설정합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-6 p-6'>
        <div className='grid gap-6 lg:grid-cols-2'>
          <div className='space-y-2'>
            <Label htmlFor='name' className='text-sm font-medium text-[#111827]'>
              대회명
            </Label>
            <Input
              id='name'
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                handleChange()
              }}
              className='rounded-xl border-[#E5E7EB]'
            />
          </div>
        </div>

        <div className='space-y-2'>
          <Label htmlFor='announcement' className='text-sm font-medium text-[#111827]'>
            공지사항
          </Label>
          <Textarea
            id='announcement'
            value={announcement}
            onChange={(e) => {
              setAnnouncement(e.target.value)
              handleChange()
            }}
            className='min-h-24 rounded-xl border-[#E5E7EB]'
            placeholder='참가자에게 전달할 공지사항을 입력하세요.'
          />
        </div>

        <div className='grid gap-6 lg:grid-cols-2'>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>시작일</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className={cn(
                    'w-full justify-start text-left font-normal border-[#E5E7EB] rounded-xl',
                    !startDate && 'text-muted-foreground',
                  )}
                >
                  <CalendarIcon className='mr-2 h-4 w-4' />
                  {startDate ? format(startDate, 'PPP', { locale: ko }) : '날짜 선택'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className='w-auto p-0'>
                <Calendar
                  mode='single'
                  selected={startDate}
                  onSelect={(date) => {
                    setStartDate(date)
                    handleChange()
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <p className='text-xs text-[#6B7280]'>
              일정 변경 시 기존 경기 일정에 영향을 줄 수 있습니다.
            </p>
          </div>
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-[#111827]'>종료일</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className={cn(
                    'w-full justify-start text-left font-normal border-[#E5E7EB] rounded-xl',
                    !endDate && 'text-muted-foreground',
                  )}
                >
                  <CalendarIcon className='mr-2 h-4 w-4' />
                  {endDate ? format(endDate, 'PPP', { locale: ko }) : '날짜 선택'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className='w-auto p-0'>
                <Calendar
                  mode='single'
                  selected={endDate}
                  onSelect={(date) => {
                    setEndDate(date)
                    handleChange()
                  }}
                  initialFocus
                  disabled={(date) => (startDate ? date < startDate : false)}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className='grid gap-6 lg:grid-cols-2'>
          <div className='space-y-2'>
            <Label className='flex items-center gap-2 text-sm font-medium text-[#111827]'>
              종목
              <Lock className='h-3 w-3 text-[#6B7280]' />
            </Label>
            <Input
              value={tournamentData.sport}
              disabled
              className='rounded-xl border-[#E5E7EB] bg-[#F7F8FA]'
            />
            <p className='text-xs text-[#6B7280]'>대회 생성 후 종목은 변경할 수 없습니다.</p>
          </div>
          <div className='space-y-2'>
            <Label className='flex items-center gap-2 text-sm font-medium text-[#111827]'>
              대회 방식
              <Lock className='h-3 w-3 text-[#6B7280]' />
            </Label>
            <Input
              value={tournamentData.format}
              disabled
              className='rounded-xl border-[#E5E7EB] bg-[#F7F8FA]'
            />
            <p className='text-xs text-[#6B7280]'>대회 생성 후 방식은 변경할 수 없습니다.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

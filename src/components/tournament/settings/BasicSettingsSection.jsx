import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Settings, Lock, Calendar } from 'lucide-react'

export function BasicSettingsSection({
  name,
  setName,
  location,
  setLocation,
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
          <div className='space-y-2'>
            <Label htmlFor='location' className='text-sm font-medium text-[#111827]'>
              장소
            </Label>
            <Input
              id='location'
              value={location}
              onChange={(e) => {
                setLocation(e.target.value)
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
            <Label htmlFor='startDate' className='text-sm font-medium text-[#111827]'>
              시작일
            </Label>
            <div className='relative'>
              <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]' />
              <Input
                id='startDate'
                type='date'
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value)
                  handleChange()
                }}
                className='rounded-xl border-[#E5E7EB] pl-10'
              />
            </div>
            <p className='text-xs text-[#6B7280]'>
              일정 변경 시 기존 경기 일정에 영향을 줄 수 있습니다.
            </p>
          </div>
          <div className='space-y-2'>
            <Label htmlFor='endDate' className='text-sm font-medium text-[#111827]'>
              종료일
            </Label>
            <div className='relative'>
              <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]' />
              <Input
                id='endDate'
                type='date'
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value)
                  handleChange()
                }}
                className='rounded-xl border-[#E5E7EB] pl-10'
              />
            </div>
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

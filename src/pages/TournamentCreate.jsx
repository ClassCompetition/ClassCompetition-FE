import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { cn } from '@/lib/utils'

export default function TournamentCreate() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    format: '',
    maxTeams: '',
    startDate: undefined,
    endDate: undefined,
    description: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('대회 생성:', formData)
    // TODO: API 호출로 대회 생성
    alert('대회가 생성되었습니다!')
    navigate('/dashboard/tournaments')
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className='max-w-3xl'>
      <div className='mb-6'>
        <Button variant='ghost' size='sm' onClick={() => navigate('/dashboard/tournaments')}>
          <ArrowLeft className='mr-2 h-4 w-4' />
          돌아가기
        </Button>
      </div>

      <div className='mb-6'>
        <h1 className='text-3xl font-bold text-foreground'>새 대회 개설</h1>
        <p className='mt-2 text-muted-foreground'>
          새로운 대회를 개설하고 팀들을 초대하세요.
        </p>
      </div>

      <Card className='p-6'>
        <form onSubmit={handleSubmit} className='space-y-6'>
          {/* 대회 이름 */}
          <div className='space-y-2'>
            <Label htmlFor='name'>
              대회 이름 <span className='text-destructive'>*</span>
            </Label>
            <Input
              id='name'
              placeholder='예: 2024 학급 축구 대회'
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
            />
          </div>

          {/* 종목 선택 */}
          <div className='space-y-2'>
            <Label htmlFor='sport'>
              종목 <span className='text-destructive'>*</span>
            </Label>
            <Select value={formData.sport} onValueChange={(value) => handleChange('sport', value)}>
              <SelectTrigger>
                <SelectValue placeholder='종목을 선택하세요' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='soccer'>축구</SelectItem>
                <SelectItem value='basketball'>농구</SelectItem>
                <SelectItem value='volleyball'>배구</SelectItem>
                <SelectItem value='baseball'>야구</SelectItem>
                <SelectItem value='badminton'>배드민턴</SelectItem>
                <SelectItem value='esports'>E-스포츠</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 대회 형식 */}
          <div className='space-y-2'>
            <Label htmlFor='format'>
              대회 형식 <span className='text-destructive'>*</span>
            </Label>
            <Select
              value={formData.format}
              onValueChange={(value) => handleChange('format', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder='대회 형식을 선택하세요' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='single-elimination'>단일 토너먼트</SelectItem>
                <SelectItem value='double-elimination'>더블 토너먼트</SelectItem>
                <SelectItem value='round-robin'>리그전</SelectItem>
                <SelectItem value='group-stage'>조별 예선 + 토너먼트</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 최대 팀 수 */}
          <div className='space-y-2'>
            <Label htmlFor='maxTeams'>
              최대 팀 수 <span className='text-destructive'>*</span>
            </Label>
            <Select
              value={formData.maxTeams}
              onValueChange={(value) => handleChange('maxTeams', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder='최대 팀 수를 선택하세요' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='4'>4팀</SelectItem>
                <SelectItem value='8'>8팀</SelectItem>
                <SelectItem value='16'>16팀</SelectItem>
                <SelectItem value='32'>32팀</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 날짜 선택 */}
          <div className='grid gap-6 md:grid-cols-2'>
            <div className='space-y-2'>
              <Label>
                시작일 <span className='text-destructive'>*</span>
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !formData.startDate && 'text-muted-foreground',
                    )}
                  >
                    <CalendarIcon className='mr-2 h-4 w-4' />
                    {formData.startDate ? (
                      format(formData.startDate, 'PPP', { locale: ko })
                    ) : (
                      <span>날짜를 선택하세요</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className='w-auto p-0' align='start'>
                  <Calendar
                    mode='single'
                    selected={formData.startDate}
                    onSelect={(date) => handleChange('startDate', date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className='space-y-2'>
              <Label>
                종료일 <span className='text-destructive'>*</span>
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !formData.endDate && 'text-muted-foreground',
                    )}
                  >
                    <CalendarIcon className='mr-2 h-4 w-4' />
                    {formData.endDate ? (
                      format(formData.endDate, 'PPP', { locale: ko })
                    ) : (
                      <span>날짜를 선택하세요</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className='w-auto p-0' align='start'>
                  <Calendar
                    mode='single'
                    selected={formData.endDate}
                    onSelect={(date) => handleChange('endDate', date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* 설명 */}
          <div className='space-y-2'>
            <Label htmlFor='description'>대회 설명</Label>
            <textarea
              id='description'
              className='flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
              placeholder='대회에 대한 설명을 입력하세요...'
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
          </div>

          {/* 버튼 */}
          <div className='flex gap-3 pt-4'>
            <Button type='submit' className='flex-1'>
              대회 개설
            </Button>
            <Button
              type='button'
              variant='outline'
              onClick={() => navigate('/dashboard/tournaments')}
            >
              취소
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { ArrowLeft, CalendarIcon, Gamepad2, Target, Trophy, Shuffle, PenTool } from 'lucide-react'
import { tournamentService } from '@/api'

const sportTypes = [
  { id: 'lol', name: '리그 오브 레전드', icon: Gamepad2 },
  { id: 'soccer', name: '축구', icon: Target },
  { id: 'futsal', name: '풋살', icon: Target },
  { id: 'basketball', name: '농구', icon: Trophy },
]

const formatTypes = [
  {
    id: 'tournament',
    name: '토너먼트',
    description: '단판 승부, 패자 탈락 방식',
  },
  {
    id: 'league',
    name: '리그',
    description: '모든 팀이 서로 경기',
  },
  {
    id: 'hybrid',
    name: '하이브리드',
    description: '예선(리그) 후 본선(토너먼트) 진행',
  },
]

const bracketGenerationTypes = [
  {
    id: 'random',
    name: '랜덤 배정',
    description: '참가 팀을 무작위로 대진표에 배치합니다.',
    icon: Shuffle,
  },
  {
    id: 'manual',
    name: '직접 작성',
    description: '대회 관리자가 직접 대진표를 구성합니다.',
    icon: PenTool,
  },
]

export default function TournamentCreate() {
  const navigate = useNavigate()
  const [tournamentName, setTournamentName] = useState('')
  const [selectedSport, setSelectedSport] = useState('')
  const [selectedFormat, setSelectedFormat] = useState('')

  const [groupCount, setGroupCount] = useState(1)
  const [playoffTeams, setPlayoffTeams] = useState(4)
  const [bracketGeneration, setBracketGeneration] = useState('')
  const [startDate, setStartDate] = useState()
  const [endDate, setEndDate] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isPrivate, setIsPrivate] = useState(false)
  const [inviteCode, setInviteCode] = useState(() =>
    Math.random().toString(36).substring(2, 8).toUpperCase(),
  )

  const regenerateInviteCode = () => {
    setInviteCode(Math.random().toString(36).substring(2, 8).toUpperCase())
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const tournamentData = {
        name: tournamentName,
        sport: selectedSport,
        format: selectedFormat.toUpperCase(), // 'TOURNAMENT', 'LEAGUE', 'HYBRID'
        description: `${selectedFormat === 'tournament' ? '토너먼트' : selectedFormat === 'league' ? '리그' : '하이브리드'} 형식의 ${selectedSport} 대회입니다.`,
        isPrivate,
        startDate: startDate ? startDate.toISOString() : null,
        endDate: endDate ? endDate.toISOString() : null,
        groupCount: selectedFormat === 'league' || selectedFormat === 'hybrid' ? groupCount : null,
        playoffTeams: selectedFormat === 'hybrid' ? playoffTeams : null,
      }

      console.log('Creating tournament:', tournamentData)

      const response = await tournamentService.createTournament(tournamentData)
      console.log('Tournament created:', response.data)

      // 성공 시 대회 목록으로 이동
      navigate('/dashboard/tournaments')
    } catch (error) {
      console.error('Failed to create tournament:', error)
      alert(error.response?.data?.error?.message || '대회 생성에 실패했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid =
    tournamentName &&
    selectedSport &&
    selectedFormat &&
    selectedFormat &&
    startDate &&
    (selectedFormat === 'league' || selectedFormat === 'hybrid' || bracketGeneration)

  return (
    <div className='mx-auto max-w-2xl space-y-6'>
      <Link
        to='/dashboard/tournaments'
        className='inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <ArrowLeft className='h-4 w-4' />
        대회 목록으로
      </Link>

      <div>
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>새 대회 개설</h1>
        <p className='mt-1 text-muted-foreground'>새로운 대회를 만들고 참가 팀을 모집하세요.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className='border-border bg-card'>
          <CardHeader>
            <CardTitle className='text-foreground'>대회 정보</CardTitle>
            <CardDescription>대회의 기본 정보를 입력해주세요.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='space-y-2'>
              <Label htmlFor='tournamentName'>대회 이름</Label>
              <Input
                id='tournamentName'
                placeholder='예: 2026 학과 대항전'
                value={tournamentName}
                onChange={(e) => setTournamentName(e.target.value)}
                required
              />
            </div>

            <div className='space-y-3'>
              <Label>종목</Label>
              <RadioGroup
                value={selectedSport}
                onValueChange={setSelectedSport}
                className='grid grid-cols-2 gap-3'
              >
                {sportTypes.map((sport) => (
                  <Label
                    key={sport.id}
                    htmlFor={`sport-${sport.id}`}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-all hover:border-primary/50',
                      selectedSport === sport.id ? 'border-primary bg-primary/5' : 'border-border',
                    )}
                  >
                    <RadioGroupItem value={sport.id} id={`sport-${sport.id}`} />
                    <sport.icon className='h-4 w-4 text-primary' />
                    <span className='font-medium text-foreground'>{sport.name}</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <div className='space-y-3'>
              <Label>대회 방식</Label>
              <RadioGroup
                value={selectedFormat}
                onValueChange={setSelectedFormat}
                className='grid gap-3 sm:grid-cols-3'
              >
                {formatTypes.map((formatType) => (
                  <Label
                    key={formatType.id}
                    htmlFor={`format-${formatType.id}`}
                    className={cn(
                      'flex cursor-pointer flex-col items-center text-center gap-1 rounded-lg border p-4 transition-all hover:border-primary/50',
                      selectedFormat === formatType.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border',
                    )}
                  >
                    <div className='flex items-center justify-center gap-2'>
                      <RadioGroupItem value={formatType.id} id={`format-${formatType.id}`} />
                      <span className='font-medium text-foreground'>{formatType.name}</span>
                    </div>
                    <p className='text-xs text-muted-foreground'>{formatType.description}</p>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {(selectedFormat === 'league' || selectedFormat === 'hybrid') && (
              <div className='grid gap-4 sm:grid-cols-2'>
                <div className='space-y-2'>
                  <Label>조(Group) 개수</Label>
                  <Input
                    type='number'
                    min='1'
                    value={groupCount}
                    onChange={(e) => setGroupCount(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                </div>
                {selectedFormat === 'hybrid' && (
                  <div className='space-y-2'>
                    <Label>본선 진출 팀 수</Label>
                    <Input
                      type='number'
                      min='2'
                      value={playoffTeams}
                      onChange={(e) => setPlayoffTeams(Math.max(2, parseInt(e.target.value) || 2))}
                    />
                  </div>
                )}
              </div>
            )}

            {/* 참가 팀 수 입력 제거됨 (동적 모집) */}

            {selectedFormat === 'tournament' && (
              <div className='space-y-3'>
                <Label>대진표 생성 방식</Label>
                <RadioGroup
                  value={bracketGeneration}
                  onValueChange={setBracketGeneration}
                  className='grid gap-3 sm:grid-cols-2'
                >
                  {bracketGenerationTypes.map((type) => (
                    <Label
                      key={type.id}
                      htmlFor={`bracket-${type.id}`}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-all hover:border-primary/50',
                        bracketGeneration === type.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border',
                      )}
                    >
                      <RadioGroupItem
                        value={type.id}
                        id={`bracket-${type.id}`}
                        className='mt-0.5'
                      />
                      <div className='flex-1'>
                        <div className='flex items-center gap-2'>
                          <type.icon className='h-4 w-4 text-primary' />
                          <span className='font-medium text-foreground'>{type.name}</span>
                        </div>
                        <p className='mt-1 text-xs text-muted-foreground'>{type.description}</p>
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
                {bracketGeneration === 'manual' && (
                  <p className='text-xs text-muted-foreground rounded-lg bg-muted p-3'>
                    대회 생성 후 참가 팀이 확정되면 대진표를 직접 구성할 수 있습니다.
                  </p>
                )}
              </div>
            )}

            <div className='flex items-center justify-between rounded-lg border p-4'>
              <div className='space-y-0.5'>
                <Label className='text-base'>비공개 대회</Label>
                <div className='text-sm text-muted-foreground'>
                  초대 코드가 있는 팀만 참가 신청을 할 수 있습니다.
                </div>
              </div>
              <Switch checked={isPrivate} onCheckedChange={setIsPrivate} />
            </div>

            {isPrivate && (
              <div className='space-y-2 rounded-lg border border-primary/20 bg-primary/5 p-4'>
                <Label>초대 코드 (자동 생성됨)</Label>
                <div className='flex items-center gap-2'>
                  <div className='flex-1 rounded-md border bg-background px-3 py-2 font-mono text-lg font-bold tracking-widest text-center'>
                    {inviteCode}
                  </div>
                  <Button
                    type='button'
                    variant='outline'
                    size='icon'
                    onClick={regenerateInviteCode}
                    title='새 코드 생성'
                  >
                    <Shuffle className='h-4 w-4' />
                  </Button>
                </div>
                <p className='text-xs text-muted-foreground text-center'>
                  이 코드를 참가 팀에게 공유하세요.
                </p>
              </div>
            )}

            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='space-y-2'>
                <Label>시작일</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant='outline'
                      className={cn(
                        'w-full justify-start text-left font-normal',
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
                      onSelect={setStartDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className='space-y-2'>
                <Label>종료일 (선택)</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant='outline'
                      className={cn(
                        'w-full justify-start text-left font-normal',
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
                      onSelect={setEndDate}
                      initialFocus
                      disabled={(date) => (startDate ? date < startDate : false)}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className='flex gap-3 pt-4'>
              <Link to='/dashboard/tournaments' className='flex-1'>
                <Button type='button' variant='outline' className='w-full bg-transparent'>
                  취소
                </Button>
              </Link>
              <Button
                type='submit'
                className='flex-1 bg-primary text-primary-foreground hover:bg-primary/90'
                disabled={!isFormValid || isLoading}
              >
                {isLoading ? '생성 중...' : '대회 개설'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}

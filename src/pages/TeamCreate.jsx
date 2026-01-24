import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ArrowLeft, Gamepad2, Target, Trophy } from 'lucide-react'

const sportTypes = [
  { id: 'lol', name: '리그 오브 레전드', description: '5v5 e스포츠', icon: Gamepad2, maxMembers: 5 },
  { id: 'soccer', name: '축구', description: '11v11 필드 스포츠', icon: Target, maxMembers: 15 },
  { id: 'futsal', name: '풋살', description: '5v5 실내 축구', icon: Target, maxMembers: 10 },
  { id: 'basketball', name: '농구', description: '5v5 코트 스포츠', icon: Trophy, maxMembers: 12 },
]

export default function TeamCreate() {
  const navigate = useNavigate()
  const [teamName, setTeamName] = useState('')
  const [selectedSport, setSelectedSport] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    console.log('Creating team:', { teamName, selectedSport })
    await new Promise((resolve) => setTimeout(resolve, 1000))
    navigate('/dashboard/teams')
  }

  const selectedSportData = sportTypes.find((s) => s.id === selectedSport)

  return (
    <div className='mx-auto max-w-2xl space-y-6'>
      <Link
        to='/dashboard/teams'
        className='inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <ArrowLeft className='h-4 w-4' />
        팀 목록으로
      </Link>

      <div>
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>새 팀 만들기</h1>
        <p className='mt-1 text-muted-foreground'>새로운 팀을 만들어 대회에 참가하세요.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className='border-border bg-card'>
          <CardHeader>
            <CardTitle className='text-foreground'>팀 정보</CardTitle>
            <CardDescription>팀의 기본 정보를 입력해주세요.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div className='space-y-2'>
              <Label htmlFor='teamName'>팀 이름</Label>
              <Input
                id='teamName'
                placeholder='예: 컴공 Tigers'
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
              />
              <p className='text-xs text-muted-foreground'>팀 이름은 나중에 변경할 수 있습니다.</p>
            </div>

            <div className='space-y-3'>
              <Label>종목 선택</Label>
              <RadioGroup
                value={selectedSport}
                onValueChange={setSelectedSport}
                className='grid gap-3 sm:grid-cols-2'
              >
                {sportTypes.map((sport) => (
                  <Label
                    key={sport.id}
                    htmlFor={sport.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-all hover:border-primary/50 ${
                      selectedSport === sport.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border bg-card'
                    }`}
                  >
                    <RadioGroupItem value={sport.id} id={sport.id} className='mt-1' />
                    <div className='flex-1'>
                      <div className='flex items-center gap-2'>
                        <sport.icon className='h-4 w-4 text-primary' />
                        <span className='font-medium text-foreground'>{sport.name}</span>
                      </div>
                      <p className='mt-1 text-xs text-muted-foreground'>{sport.description}</p>
                      <p className='mt-1 text-xs text-muted-foreground'>최대 {sport.maxMembers}명</p>
                    </div>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {selectedSportData && teamName && (
              <div className='rounded-lg bg-muted/50 p-4'>
                <p className='text-sm font-medium text-foreground'>팀 요약</p>
                <div className='mt-2 space-y-1 text-sm text-muted-foreground'>
                  <p>팀 이름: {teamName}</p>
                  <p>종목: {selectedSportData.name}</p>
                  <p>최대 인원: {selectedSportData.maxMembers}명</p>
                </div>
              </div>
            )}

            <div className='flex gap-3 pt-4'>
              <Link to='/dashboard/teams' className='flex-1'>
                <Button type='button' variant='outline' className='w-full bg-transparent'>
                  취소
                </Button>
              </Link>
              <Button
                type='submit'
                className='flex-1 bg-primary text-primary-foreground hover:bg-primary/90'
                disabled={!teamName || !selectedSport || isLoading}
              >
                {isLoading ? '생성 중...' : '팀 만들기'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Users, Gamepad2, Target, Check } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const mockTeams = {
  EAGLE2026: {
    id: '4',
    name: '전자 Eagles',
    sport: 'LoL',
    sportType: 'lol',
    members: 4,
    maxMembers: 5,
    leader: '김철수',
    description: '전자공학과 LoL 동아리입니다.',
  },
  SOCCER2026: {
    id: '5',
    name: '기계 FC',
    sport: '축구',
    sportType: 'soccer',
    members: 8,
    maxMembers: 11,
    leader: '이영희',
    description: '기계공학과 축구 동아리입니다.',
  },
  FUTSAL2026: {
    id: '6',
    name: '화학 풋살',
    sport: '풋살',
    sportType: 'futsal',
    members: 3,
    maxMembers: 5,
    leader: '박민수',
    description: '화학과 풋살 동아리입니다.',
  },
  BASKET2026: {
    id: '7',
    name: '물리 Ballers',
    sport: '농구',
    sportType: 'basketball',
    members: 4,
    maxMembers: 5,
    leader: '정수진',
    description: '물리학과 농구 동아리입니다.',
  },
}

const positionOptions = {
  lol: ['Top', 'Jungle', 'Mid', 'ADC', 'Support'],
  soccer: ['골키퍼', '수비수', '미드필더', '공격수'],
  futsal: ['골키퍼', '픽소', '알라', '피보'],
  basketball: ['포인트가드', '슈팅가드', '스몰포워드', '파워포워드', '센터'],
}

const tierOptions = [
  'Iron',
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Emerald',
  'Diamond',
  'Master',
  'Grandmaster',
  'Challenger',
]

export default function TeamJoin() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [inviteCode, setInviteCode] = useState(searchParams.get('inviteCode') || '')
  const [searchResult, setSearchResult] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isJoining, setIsJoining] = useState(false)
  const [joined, setJoined] = useState(false)
  const [showApplicationForm, setShowApplicationForm] = useState(false)

  const [selectedPosition, setSelectedPosition] = useState('')
  const [tier, setTier] = useState('')
  const [mainChampions, setMainChampions] = useState('')
  const [preferredFoot, setPreferredFoot] = useState('')
  const [height, setHeight] = useState('')
  const [introduction, setIntroduction] = useState('')

  const handleSearch = async () => {
    if (!inviteCode) return
    setIsSearching(true)
    setSearchResult(null)
    setShowApplicationForm(false)

    await new Promise((resolve) => setTimeout(resolve, 500))

    const foundTeam = mockTeams[inviteCode.toUpperCase()]
    if (foundTeam) {
      setSearchResult(foundTeam)
    }
    setIsSearching(false)
  }

  const resetForm = () => {
    setSelectedPosition('')
    setTier('')
    setMainChampions('')
    setPreferredFoot('')
    setHeight('')
    setIntroduction('')
  }

  const handleStartApplication = () => {
    resetForm()
    setShowApplicationForm(true)
  }

  const isFormValid = () => {
    if (!searchResult) return false
    if (!selectedPosition) return false

    switch (searchResult.sportType) {
      case 'lol':
        return tier !== '' && mainChampions !== ''
      case 'soccer':
      case 'futsal':
        return preferredFoot !== ''
      case 'basketball':
        return height !== ''
      default:
        return true
    }
  }

  const handleJoin = async () => {
    if (!searchResult || !isFormValid()) return
    setIsJoining(true)

    const applicationData = {
      teamId: searchResult.id,
      position: selectedPosition,
      introduction,
      ...(searchResult.sportType === 'lol' && {
        tier,
        mainChampions: mainChampions.split(',').map((c) => c.trim()),
      }),
      ...((searchResult.sportType === 'soccer' || searchResult.sportType === 'futsal') && {
        preferredFoot,
      }),
      ...(searchResult.sportType === 'basketball' && {
        height: Number.parseInt(height),
      }),
    }

    console.log('Application data:', applicationData)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    setJoined(true)
    setIsJoining(false)

    setTimeout(() => {
      navigate('/dashboard/teams')
    }, 1500)
  }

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
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>팀 참가하기</h1>
        <p className='mt-1 text-muted-foreground'>초대 코드를 입력하여 팀을 찾고 가입 신청하세요.</p>
      </div>

      <Card className='border-border bg-card'>
        <CardHeader>
          <CardTitle className='text-foreground'>초대 코드 입력</CardTitle>
          <CardDescription>팀장에게 받은 초대 코드를 입력하세요.</CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='flex gap-2'>
            <div className='relative flex-1'>
              <Input
                placeholder='예: EAGLE2026'
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                className='pr-10 uppercase'
                maxLength={12}
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={!inviteCode || isSearching}
              className='bg-primary text-primary-foreground hover:bg-primary/90'
            >
              {isSearching ? (
                '검색 중...'
              ) : (
                <>
                  <Search className='mr-2 h-4 w-4' />
                  검색
                </>
              )}
            </Button>
          </div>

          <p className='text-xs text-muted-foreground'>
            테스트용 코드: EAGLE2026 (LoL), SOCCER2026 (축구), FUTSAL2026 (풋살), BASKET2026 (농구)
          </p>
        </CardContent>
      </Card>

      {searchResult && (
        <Card className='border-border bg-card'>
          <CardHeader>
            <CardTitle className='text-foreground'>검색 결과</CardTitle>
          </CardHeader>
          <CardContent>
            {joined ? (
              <div className='flex flex-col items-center py-8 text-center'>
                <div className='flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
                  <Check className='h-8 w-8 text-primary' />
                </div>
                <p className='mt-4 text-lg font-semibold text-foreground'>
                  가입 신청이 완료되었습니다!
                </p>
                <p className='mt-2 text-sm text-muted-foreground'>팀장이 승인하면 팀에 합류됩니다.</p>
              </div>
            ) : (
              <div className='space-y-4'>
                <div className='flex items-start gap-4 rounded-lg border border-border bg-muted/30 p-4'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
                    {searchResult.sportType === 'lol' ? (
                      <Gamepad2 className='h-6 w-6 text-primary' />
                    ) : (
                      <Target className='h-6 w-6 text-primary' />
                    )}
                  </div>
                  <div className='flex-1'>
                    <div className='flex items-center gap-2'>
                      <h3 className='font-semibold text-foreground'>{searchResult.name}</h3>
                      <Badge variant='outline'>{searchResult.sport}</Badge>
                    </div>
                    <p className='mt-1 text-sm text-muted-foreground'>{searchResult.description}</p>
                    <div className='mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground'>
                      <span className='flex items-center gap-1'>
                        <Users className='h-4 w-4' />
                        {searchResult.members}/{searchResult.maxMembers}명
                      </span>
                      <span>팀장: {searchResult.leader}</span>
                    </div>
                  </div>
                </div>

                {searchResult.members >= searchResult.maxMembers ? (
                  <div className='rounded-lg bg-destructive/10 p-4 text-center'>
                    <p className='text-sm text-destructive'>팀 인원이 가득 찼습니다.</p>
                  </div>
                ) : !showApplicationForm ? (
                  <Button
                    onClick={handleStartApplication}
                    className='w-full bg-primary text-primary-foreground hover:bg-primary/90'
                  >
                    가입 신청서 작성하기
                  </Button>
                ) : (
                  <div className='space-y-4 border-t border-border pt-4'>
                    <h4 className='font-semibold text-foreground'>가입 신청서</h4>

                    <div className='space-y-2'>
                      <Label>희망 포지션 *</Label>
                      <Select value={selectedPosition} onValueChange={setSelectedPosition}>
                        <SelectTrigger>
                          <SelectValue placeholder='포지션을 선택하세요' />
                        </SelectTrigger>
                        <SelectContent>
                          {positionOptions[searchResult.sportType]?.map((pos) => (
                            <SelectItem key={pos} value={pos}>
                              {pos}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {searchResult.sportType === 'lol' && (
                      <>
                        <div className='space-y-2'>
                          <Label>티어 *</Label>
                          <Select value={tier} onValueChange={setTier}>
                            <SelectTrigger>
                              <SelectValue placeholder='현재 티어를 선택하세요' />
                            </SelectTrigger>
                            <SelectContent>
                              {tierOptions.map((t) => (
                                <SelectItem key={t} value={t}>
                                  {t}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='space-y-2'>
                          <Label>주 챔피언 *</Label>
                          <Input
                            placeholder='예: 아리, 제드, 야스오'
                            value={mainChampions}
                            onChange={(e) => setMainChampions(e.target.value)}
                          />
                          <p className='text-xs text-muted-foreground'>쉼표로 구분하여 입력하세요.</p>
                        </div>
                      </>
                    )}

                    {(searchResult.sportType === 'soccer' || searchResult.sportType === 'futsal') && (
                      <div className='space-y-2'>
                        <Label>주발 *</Label>
                        <RadioGroup
                          value={preferredFoot}
                          onValueChange={setPreferredFoot}
                          className='flex gap-4'
                        >
                          <div className='flex items-center space-x-2'>
                            <RadioGroupItem value='left' id='left' />
                            <Label htmlFor='left' className='cursor-pointer'>
                              왼발
                            </Label>
                          </div>
                          <div className='flex items-center space-x-2'>
                            <RadioGroupItem value='right' id='right' />
                            <Label htmlFor='right' className='cursor-pointer'>
                              오른발
                            </Label>
                          </div>
                          <div className='flex items-center space-x-2'>
                            <RadioGroupItem value='both' id='both' />
                            <Label htmlFor='both' className='cursor-pointer'>
                              양발
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    )}

                    {searchResult.sportType === 'basketball' && (
                      <div className='space-y-2'>
                        <Label>키 (cm) *</Label>
                        <Input
                          type='number'
                          placeholder='예: 180'
                          value={height}
                          onChange={(e) => setHeight(e.target.value)}
                          min={100}
                          max={250}
                        />
                      </div>
                    )}

                    <div className='space-y-2'>
                      <Label>자기소개 (선택)</Label>
                      <Input
                        placeholder='팀에 하고 싶은 말을 적어주세요'
                        value={introduction}
                        onChange={(e) => setIntroduction(e.target.value)}
                      />
                    </div>

                    <div className='flex gap-2'>
                      <Button
                        variant='outline'
                        onClick={() => setShowApplicationForm(false)}
                        className='flex-1 bg-transparent'
                      >
                        취소
                      </Button>
                      <Button
                        onClick={handleJoin}
                        disabled={isJoining || !isFormValid()}
                        className='flex-1 bg-primary text-primary-foreground hover:bg-primary/90'
                      >
                        {isJoining ? '신청 중...' : '가입 신청하기'}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {inviteCode && !isSearching && searchResult === null && (
        <Card className='border-border bg-card'>
          <CardContent className='py-8 text-center'>
            <p className='text-muted-foreground'>해당 초대 코드로 팀을 찾을 수 없습니다.</p>
            <p className='mt-2 text-sm text-muted-foreground'>코드를 다시 확인해주세요.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

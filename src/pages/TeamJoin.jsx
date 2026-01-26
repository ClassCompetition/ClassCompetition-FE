import { useState, useEffect } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { InviteCodeInput } from '@/components/team-join/InviteCodeInput'
import { TeamInfo } from '@/components/team-join/TeamInfo'
import { ApplicationForm } from '@/components/team-join/ApplicationForm'
import { JoinSuccessMessage } from '@/components/team-join/JoinSuccessMessage'
import { useUser } from '@/contexts/UserContext'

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

export default function TeamJoin() {
  const navigate = useNavigate()
  const { user } = useUser()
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

  // 프로필에서 기본값 로드
  useEffect(() => {
    if (searchResult && user.sportProfiles) {
      if (searchResult.sportType === 'lol') {
        // LoL 프로필 로드
        const lolProfile = user.sportProfiles.lol
        if (lolProfile) {
          setSelectedPosition(lolProfile.mainLane || '')
          setTier(lolProfile.tier || '')
          setMainChampions(lolProfile.mainChampions || '')
        }
      } else {
        // 일반 스포츠 프로필 로드 (축구, 풋살, 농구)
        const generalProfile = user.sportProfiles.general
        if (generalProfile) {
          setSelectedPosition(generalProfile.mainPosition || '')
          setPreferredFoot(generalProfile.mainFoot || '')
          setHeight(generalProfile.height || '')
        }
      }
    }
  }, [searchResult, user.sportProfiles])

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
        <ArrowLeft className='h-4 w-4' />팀 목록으로
      </Link>

      <div>
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>팀 참가하기</h1>
        <p className='mt-1 text-muted-foreground'>
          초대 코드를 입력하여 팀을 찾고 가입 신청하세요.
        </p>
      </div>

      <InviteCodeInput
        inviteCode={inviteCode}
        setInviteCode={setInviteCode}
        isSearching={isSearching}
        onSearch={handleSearch}
      />

      {searchResult && (
        <Card className='border-border bg-card'>
          <CardContent className='pt-6'>
            {joined ? (
              <JoinSuccessMessage />
            ) : (
              <div className='space-y-4'>
                <TeamInfo team={searchResult} />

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
                  <ApplicationForm
                    searchResult={searchResult}
                    selectedPosition={selectedPosition}
                    setSelectedPosition={setSelectedPosition}
                    tier={tier}
                    setTier={setTier}
                    mainChampions={mainChampions}
                    setMainChampions={setMainChampions}
                    preferredFoot={preferredFoot}
                    setPreferredFoot={setPreferredFoot}
                    height={height}
                    setHeight={setHeight}
                    introduction={introduction}
                    setIntroduction={setIntroduction}
                    isJoining={isJoining}
                    isFormValid={isFormValid}
                    onCancel={() => setShowApplicationForm(false)}
                    onSubmit={handleJoin}
                  />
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

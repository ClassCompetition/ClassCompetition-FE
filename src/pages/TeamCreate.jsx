// src/pages/TeamCreate.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import apiClient from '@/api/api' // API 클라이언트

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  ArrowLeft,
  Gamepad2,
  Target,
  Trophy,
  CheckCircle,
  Copy,
  Check,
  Loader2,
} from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'

const sportTypes = [
  {
    id: 'lol',
    name: '리그 오브 레전드',
    description: '5v5 e스포츠',
    icon: Gamepad2,
    maxMembers: 5,
  },
  { id: 'soccer', name: '축구', description: '11v11 필드 스포츠', icon: Target, maxMembers: 15 },
  { id: 'futsal', name: '풋살', description: '5v5 실내 축구', icon: Target, maxMembers: 10 },
  { id: 'basketball', name: '농구', description: '5v5 코트 스포츠', icon: Trophy, maxMembers: 12 },
]

export default function TeamCreate() {
  const navigate = useNavigate()
  const [teamName, setTeamName] = useState('')
  const [description, setDescription] = useState('')
  const [selectedSport, setSelectedSport] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [createdTeam, setCreatedTeam] = useState(null) // 생성된 팀 정보 (초대코드 포함)
  const [isCopied, setIsCopied] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // POST /api/teams 호출
      const response = await apiClient.post('/teams', {
        name: teamName,
        description: description,
        sportType: selectedSport, // 백엔드에서 기대하는 필드명
      })

      if (response.data.success) {
        setCreatedTeam(response.data.data) // 서버에서 생성된 팀 정보(inviteCode 포함) 저장
      }
    } catch (error) {
      console.error('팀 생성 실패:', error)
      alert(error.response?.data?.error?.message || '팀 생성 중 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyCode = () => {
    if (!createdTeam) return
    navigator.clipboard.writeText(createdTeam.inviteCode)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const selectedSportData = sportTypes.find((s) => s.id === selectedSport)

  // 성공 화면 (초대 코드 표시)
  if (createdTeam) {
    return (
      <div className='mx-auto max-w-md space-y-8 py-10 text-center'>
        <div className='flex flex-col items-center justify-center space-y-4'>
          <div className='rounded-full bg-green-100 p-3'>
            <CheckCircle className='h-12 w-12 text-green-600' />
          </div>
          <h1 className='text-3xl font-bold'>팀 생성 완료!</h1>
          <p className='text-muted-foreground'>
            <span className='font-semibold text-foreground'>{createdTeam.name}</span> 팀이
            성공적으로 만들어졌습니다.
          </p>
        </div>

        <Card className='border-primary/20 bg-primary/5'>
          <CardHeader className='pb-2'>
            <CardTitle className='text-base font-medium text-muted-foreground'>
              팀 참가 코드
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='flex items-center justify-center gap-3'>
              <span className='text-4xl font-black tracking-widest text-primary'>
                {createdTeam.inviteCode}
              </span>
              <Button variant='ghost' size='icon' onClick={handleCopyCode} className='h-8 w-8'>
                {isCopied ? (
                  <Check className='h-4 w-4 text-green-600' />
                ) : (
                  <Copy className='h-4 w-4' />
                )}
              </Button>
            </div>
            <p className='mt-3 text-xs text-muted-foreground'>
              팀원들에게 이 코드를 공유하여 팀에 초대하세요.
            </p>
          </CardContent>
        </Card>

        <div className='flex flex-col gap-3'>
          <Button
            className='w-full'
            size='lg'
            onClick={() => navigate(`/dashboard/teams/${createdTeam.id}`)}
          >
            팀 상세 페이지로 이동
          </Button>
          <Button variant='outline' className='w-full' onClick={() => navigate('/dashboard/teams')}>
            팀 목록으로 이동
          </Button>
        </div>
      </div>
    )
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

            <div className='space-y-2'>
              <Label htmlFor='description'>팀 소개</Label>
              <Textarea
                id='description'
                placeholder='팀에 대한 소개를 작성해주세요.'
                className='resize-none bg-white text-black'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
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
                    <RadioGroupItem value={sport.id} id={sport.id} />
                    <div className='flex items-center gap-2'>
                      <sport.icon className='h-4 w-4 text-primary' />
                      <span className='font-medium text-foreground'>{sport.name}</span>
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
                {isLoading ? (
                  <>
                    <Loader2 className='mr-2 h-4 w-4 animate-spin' /> 생성 중...
                  </>
                ) : (
                  '팀 만들기'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}

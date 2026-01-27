// src/pages/TeamJoin.jsx
import { useState, useEffect } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import apiClient from '@/api/api' // API 연결
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { InviteCodeInput } from '@/components/team-join/InviteCodeInput'
import { TeamInfo } from '@/components/team-join/TeamInfo'
import { ApplicationForm } from '@/components/team-join/ApplicationForm'
import { JoinSuccessMessage } from '@/components/team-join/JoinSuccessMessage'
import { useUser } from '@/contexts/UserContext'

export default function TeamJoin() {
  const navigate = useNavigate()
  const { user } = useUser()
  const [searchParams] = useSearchParams()
  
  // 상태 관리
  const [inviteCode, setInviteCode] = useState(searchParams.get('inviteCode') || '')
  const [searchResult, setSearchResult] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isJoining, setIsJoining] = useState(false)
  const [joined, setJoined] = useState(false)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // 지원서 폼 상태
  const [selectedPosition, setSelectedPosition] = useState('')
  const [tier, setTier] = useState('')
  const [mainChampions, setMainChampions] = useState('')
  const [preferredFoot, setPreferredFoot] = useState('')
  const [height, setHeight] = useState('')
  const [introduction, setIntroduction] = useState('')

  // 유저 프로필 정보 불러오기 (자동 채움)
  useEffect(() => {
    if (searchResult && user?.profiles) {
      const type = searchResult.sportType // 'lol', 'soccer' ...
      const userProfile = user.profiles[type]

      if (userProfile) {
        setSelectedPosition(userProfile.position || '')
        if (type === 'lol') {
          setTier(userProfile.tier || '')
          setMainChampions(userProfile.champions || '')
        } else if (type === 'soccer' || type === 'futsal') {
          // preferredFoot 등의 정보가 DB에 있다면 여기서 매핑
        }
      }
    }
  }, [searchResult, user])

  // 1. 팀 검색 핸들러
  const handleSearch = async () => {
    if (!inviteCode) return
    setIsSearching(true)
    setSearchResult(null)
    setErrorMsg('')
    setShowApplicationForm(false)

    try {
      const response = await apiClient.get(`/teams/seek?inviteCode=${inviteCode}`)
      if (response.data.success) {
        setSearchResult(response.data.data)
      }
    } catch (error) {
      console.error(error)
      setErrorMsg(error.response?.data?.error?.message || '팀을 찾을 수 없습니다.')
      setSearchResult(null)
    } finally {
      setIsSearching(false)
    }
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
    // 추가적인 유효성 검사가 필요하면 여기에 작성
    return true
  }

  // 2. 가입 신청 핸들러
  const handleJoin = async () => {
    if (!searchResult || !isFormValid()) return
    setIsJoining(true)

    try {
      // POST /api/teams/join 호출
      // 백엔드는 inviteCode와 position만 필수로 받음
      const response = await apiClient.post('/teams/join', {
        inviteCode: searchResult.inviteCode || inviteCode, // 검색했던 코드 사용
        position: selectedPosition,
        // (선택) tier, introduction 등은 백엔드 스키마 확장에 따라 추가 전송 가능
      })

      if (response.data.success) {
        setJoined(true)
        setTimeout(() => {
          navigate('/dashboard/teams')
        }, 1500)
      }
    } catch (error) {
      console.error(error)
      alert(error.response?.data?.error?.message || '가입 신청에 실패했습니다.')
    } finally {
      setIsJoining(false)
    }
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

      {/* 검색 결과 표시 */}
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

      {/* 검색 결과 없음 / 에러 메시지 */}
      {!isSearching && errorMsg && (
        <Card className='border-border bg-card'>
          <CardContent className='py-8 text-center'>
            <p className='text-muted-foreground'>{errorMsg}</p>
            <p className='mt-2 text-sm text-muted-foreground'>코드를 다시 확인해주세요.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
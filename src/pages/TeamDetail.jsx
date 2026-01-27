// src/pages/TeamDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import apiClient from '@/api/api' // API 연결
import { useUser } from '@/contexts/UserContext'

import { TeamHeader } from '@/components/team/TeamHeader'
import { TeamStatsCards } from '@/components/team/TeamStatsCards'
import { TeamMembersList } from '@/components/team/TeamMembersList'
import { PendingRequestsList } from '@/components/team/PendingRequestsList'
import { RecentMatchesList } from '@/components/team/RecentMatchesList'
import { TeamTournamentsList } from '@/components/team/TeamTournamentsList'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Loader2, Pencil } from 'lucide-react'

// (임시) 전술 관련 컴포넌트는 UI 유지를 위해 남겨둠 (추후 연동)
import { TacticalBoard } from '@/components/tactics/TacticalBoard'
import { TacticsControls } from '@/components/tactics/TacticsControls'
import { MOCK_SAVED_TACTICS } from '@/data/mockData' // 전술은 아직 Mock 사용

export default function TeamDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useUser()

  const [teamData, setTeamData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // 상태 관리
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  // 1. 팀 상세 정보 불러오기
  const fetchTeamDetail = async () => {
    try {
      const response = await apiClient.get(`/teams/${id}`)
      if (response.data.success) {
        setTeamData(response.data.data)
      }
    } catch (err) {
      console.error(err)
      setError('팀 정보를 불러올 수 없습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTeamDetail()
  }, [id])

  // 2. 가입 승인 핸들러
  const handleApproveRequest = async (requestId) => {
    try {
      await apiClient.post(`/teams/${id}/approve/${requestId}`)
      fetchTeamDetail() // 목록 새로고침
    } catch (err) {
      alert('승인 처리에 실패했습니다.')
    }
  }

  // 3. 가입 거절 핸들러
  const handleRejectRequest = async (requestId) => {
    if (!confirm('정말 거절하시겠습니까?')) return
    try {
      await apiClient.post(`/teams/${id}/reject/${requestId}`)
      fetchTeamDetail() // 목록 새로고침
    } catch (err) {
      alert('거절 처리에 실패했습니다.')
    }
  }

  // 4. 멤버 강퇴 핸들러 (추가 구현 필요 시)
  const handleKickMember = async (memberId) => {
    alert('멤버 강퇴 기능은 준비 중입니다.')
  }

  // 초대 코드 복사
  const copyInviteCode = () => {
    if (!teamData?.inviteCode) return
    navigator.clipboard.writeText(teamData.inviteCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  // 초대 코드 재발급 (UI만 구현, 실제 API는 추후 연결)
  const regenerateInviteCode = () => {
    setIsRegenerating(true)
    setTimeout(() => setIsRegenerating(false), 1000)
    alert('초대 코드 재발급 기능은 준비 중입니다.')
  }

  if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>
  if (error || !teamData) return <div className="p-10 text-center text-red-500">{error || '팀을 찾을 수 없습니다.'}</div>

  const isLeader = teamData.currentUserRole === 'leader'

  return (
    <div className='space-y-6 pb-8'>
      {/* 헤더 */}
      <TeamHeader
        teamData={teamData}
        isLeader={isLeader}
        inviteCode={teamData.inviteCode}
        copiedCode={copiedCode}
        isRegenerating={isRegenerating}
        copyInviteCode={copyInviteCode}
        regenerateInviteCode={regenerateInviteCode}
        onSettingsClick={() => alert('팀 설정은 준비 중입니다.')}
      />

      {/* 통계 카드 */}
      <TeamStatsCards teamData={teamData} membersCount={teamData.members.length} />

      {/* 탭 컨텐츠 */}
      <Tabs defaultValue='members' className='space-y-4'>
        <TabsList className='grid grid-cols-3 gap-2'>
          <TabsTrigger value='members'>멤버 관리</TabsTrigger>
          <TabsTrigger value='tactics'>전술 보드</TabsTrigger>
          <TabsTrigger value='tournaments'>최근 경기</TabsTrigger>
        </TabsList>

        <TabsContent value='members' className='space-y-4'>
          <div className='grid gap-6 md:grid-cols-2'>
            {/* 멤버 목록 */}
            <TeamMembersList
              members={teamData.members} // 백엔드 데이터 매핑
              isLeader={isLeader}
              handleKickMember={handleKickMember}
            />
            {/* 가입 대기 목록 (리더에게만 보임) */}
            {isLeader && (
              <PendingRequestsList
                pendingRequests={teamData.pendingRequests}
                isLeader={isLeader}
                handleRejectRequest={handleRejectRequest}
                handleApproveRequest={handleApproveRequest}
              />
            )}
          </div>
        </TabsContent>

        <TabsContent value='tactics'>
           {/* 전술 탭은 기존 Mock 데이터 유지 (아직 백엔드 없음) */}
           <div className='flex flex-col items-center justify-center p-12 bg-muted/20 rounded-xl border border-dashed'>
              <p className='text-muted-foreground mb-4'>서버 전술 연동 준비 중입니다. (Mock Mode)</p>
              {isLeader && (
                <Button onClick={() => navigate('/dashboard/tactics', { state: { team: teamData } })}>
                  전술판으로 이동
                </Button>
              )}
           </div>
        </TabsContent>

        <TabsContent value='tournaments'>
           {/* 경기 기록은 아직 데이터가 없으므로 빈 상태 표시 */}
           <div className='text-center p-8 text-muted-foreground'>아직 경기 기록이 없습니다.</div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
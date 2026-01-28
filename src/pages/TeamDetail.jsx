import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import apiClient from '@/api/api'
import { useUser } from '@/contexts/UserContext'

import { TeamHeader } from '@/components/team/TeamHeader'
import { TeamStatsCards } from '@/components/team/TeamStatsCards'
import { TeamMembersList } from '@/components/team/TeamMembersList'
import { PendingRequestsList } from '@/components/team/PendingRequestsList'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Loader2, Pencil, ShieldAlert } from 'lucide-react'

import { TacticalBoard } from '@/components/tactics/TacticalBoard'
// ⭐️ [추가] 설정 다이얼로그 import
import { TeamSettingsDialog } from '@/components/team/TeamSettingsDialog'

export default function TeamDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useUser()

  const [teamData, setTeamData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [isRegenerating, setIsRegenerating] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  // ⭐️ [추가] 설정 모달 상태 관리
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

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

  const handleApproveRequest = async (requestId) => {
    try {
      await apiClient.post(`/teams/${id}/approve/${requestId}`)
      fetchTeamDetail()
    } catch (err) {
      alert('실패')
    }
  }

  const handleRejectRequest = async (requestId) => {
    if (!confirm('거절하시겠습니까?')) return
    try {
      await apiClient.post(`/teams/${id}/reject/${requestId}`)
      fetchTeamDetail()
    } catch (err) {
      alert('실패')
    }
  }

  const handleKickMember = async (mid) => alert('준비 중')

  const copyInviteCode = () => {
    if (!teamData?.inviteCode) return
    navigator.clipboard.writeText(teamData.inviteCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const regenerateInviteCode = () => {
    setIsRegenerating(true)
    setTimeout(() => {
      setIsRegenerating(false)
      alert('준비 중')
    }, 1000)
  }

  // ⭐️ [추가] 팀 정보 업데이트 핸들러 (설정 모달에서 호출)
  const handleUpdateTeam = async (updatedData) => {
    try {
      // 1. 팀 기본 정보(이름, 설명) 업데이트
      // (백엔드 API 구현에 따라 endpoint나 payload 구조가 다를 수 있습니다.)
      await apiClient.put(`/teams/${id}`, {
        name: updatedData.name,
        description: updatedData.description,
      })

      // 2. 멤버 포지션 업데이트 로직
      // 백엔드가 멤버 일괄 업데이트를 지원하지 않는다면 반복문으로 처리해야 할 수도 있습니다.
      // 현재는 팀 정보 수정이 성공했다고 가정하고 새로고침합니다.

      alert('팀 설정이 저장되었습니다.')
      await fetchTeamDetail() // 데이터 갱신
      setIsSettingsOpen(false) // 모달 닫기
    } catch (err) {
      console.error('팀 수정 실패:', err)
      alert(err.response?.data?.error?.message || '팀 정보 수정에 실패했습니다.')
    }
  }

  if (loading)
    return (
      <div className='flex h-screen items-center justify-center'>
        <Loader2 className='animate-spin' />
      </div>
    )
  if (error || !teamData) return <div className='p-10 text-center text-red-500'>{error}</div>

  const isLeader = teamData.currentUserRole === 'leader'
  const mainTactic = teamData.representativeTactic

  return (
    <div className='space-y-6 pb-8'>
      <TeamHeader
        teamData={teamData}
        isLeader={isLeader}
        inviteCode={teamData.inviteCode}
        copiedCode={copiedCode}
        isRegenerating={isRegenerating}
        copyInviteCode={copyInviteCode}
        regenerateInviteCode={regenerateInviteCode}
        // ⭐️ [수정] 설정 버튼 클릭 시 모달 열기
        onSettingsClick={() => setIsSettingsOpen(true)}
      />

      <TeamStatsCards teamData={teamData} membersCount={teamData.members.length} />

      <Tabs defaultValue='members' className='space-y-4'>
        <TabsList className='grid grid-cols-3 gap-2'>
          <TabsTrigger value='members'>멤버 관리</TabsTrigger>
          <TabsTrigger value='tactics'>전술 보드</TabsTrigger>
          <TabsTrigger value='tournaments'>최근 경기</TabsTrigger>
        </TabsList>

        <TabsContent value='members' className='space-y-4'>
          <div className='grid gap-6 md:grid-cols-2'>
            <TeamMembersList
              members={teamData.members}
              isLeader={isLeader}
              handleKickMember={handleKickMember}
              sportType={teamData.sportType}
              teamName={teamData.name}
              mainTactic={mainTactic}
            />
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
          {mainTactic ? (
            <div className='space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <ShieldAlert className='h-5 w-5 text-primary' />
                  <h3 className='font-bold text-lg'>대표 전술: {mainTactic.name}</h3>
                </div>
                <Button
                  size='sm'
                  onClick={() => navigate('/dashboard/tactics', { state: { team: teamData } })}
                >
                  <Pencil className='mr-2 h-4 w-4' /> 전술 관리 / 변경
                </Button>
              </div>

              <div className='rounded-xl border border-border bg-card p-4 shadow-sm'>
                <div className='pointer-events-none'>
                  <TacticalBoard
                    boardType={mainTactic.boardType}
                    positions={mainTactic.positions}
                    isReadOnly={true}
                    onPositionChange={() => {}}
                    draggingId={null}
                    onDraggingChange={() => {}}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className='flex flex-col items-center justify-center p-12 bg-muted/20 rounded-xl border border-dashed text-center animate-in fade-in duration-500'>
              <div className='w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4'>
                <ShieldAlert className='w-8 h-8 text-muted-foreground' />
              </div>
              <h3 className='text-lg font-bold mb-1'>대표 전술이 없습니다</h3>
              <p className='text-muted-foreground mb-6 text-sm'>
                아직 팀의 대표 전술이 설정되지 않았습니다.
                <br />
                전술 관리 페이지에서 전술을 생성하고 대표 전술로 지정해보세요.
              </p>
              <Button onClick={() => navigate('/dashboard/tactics', { state: { team: teamData } })}>
                전술 관리 페이지로 이동
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value='tournaments'>
          <div className='text-center p-8 text-muted-foreground'>아직 경기 기록이 없습니다.</div>
        </TabsContent>
      </Tabs>

      {/* ⭐️ [추가] 설정 다이얼로그 렌더링 */}
      {isLeader && (
        <TeamSettingsDialog
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          teamData={teamData}
          members={teamData.members}
          onUpdateTeam={handleUpdateTeam}
        />
      )}
    </div>
  )
}

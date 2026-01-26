import { useState, useMemo, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { TeamHeader } from '@/components/team/TeamHeader'
import { TeamStatsCards } from '@/components/team/TeamStatsCards'
import { TeamMembersList } from '@/components/team/TeamMembersList'
import { RecentMatchesList } from '@/components/team/RecentMatchesList'
import { PendingRequestsList } from '@/components/team/PendingRequestsList'
import { TacticalBoard } from '@/components/tactics/TacticalBoard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TeamTournamentsList } from '@/components/team/TeamTournamentsList'
import { MOCK_TEAMS, MOCK_MATCHES, MOCK_SAVED_TACTICS } from '@/data/mockData'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Pencil } from 'lucide-react'
import { TacticsControls } from '@/components/tactics/TacticsControls'
import { TeamSettingsDialog } from '@/components/team/TeamSettingsDialog'

export default function TeamDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  // 1. URL params로 팀 데이터 찾기 (없으면 기본값 team-1)
  const initialTeamData = useMemo(() => {
    return MOCK_TEAMS.find((t) => t.id === id) || MOCK_TEAMS[0]
  }, [id])

  const [members, setMembers] = useState(initialTeamData.members)
  const [pendingRequests, setPendingRequests] = useState(initialTeamData.pendingRequests || [])
  const [inviteCode, setInviteCode] = useState(initialTeamData.inviteCode)
  const [copiedCode, setCopiedCode] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)

  // [수정] 팀 정보 관리를 위한 state (이름 등)
  const [currentTeamData, setCurrentTeamData] = useState(initialTeamData)

  // [설정 다이얼로그 상태]
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  useEffect(() => {
    setCurrentTeamData(initialTeamData)
  }, [initialTeamData])

  // 3. 팀 전술 목록 가져오기 (팀 멤버가 생성한 전술들)
  const teamTactics = useMemo(() => {
    const memberIds = initialTeamData.members.map((m) => m.id)
    return MOCK_SAVED_TACTICS.filter((t) => {
      // 실제로는 teamId로 필터링하겠지만, Mock에서는 멤버 ID나 대표 전술 ID로 판단
      return (
        t.id === initialTeamData.representativeTacticId ||
        memberIds.some((mid) => mid === t.creatorId) // (주의: mockData의 creatorId는 number, member.id는 string일 수 있음. 타입 주의)
      )
    })
  }, [initialTeamData])

  // [상태] 선택된 전술 ID (초기값: 대표 전술)
  const [selectedTacticId, setSelectedTacticId] = useState(
    initialTeamData.representativeTacticId || (teamTactics[0]?.id ?? null),
  )

  // 2. 해당 팀의 최근 경기 기록 가져오기
  const teamMatches = MOCK_MATCHES[initialTeamData.id] || []

  const isLeader = initialTeamData.currentUserRole === 'leader'

  const copyInviteCode = () => {
    navigator.clipboard.writeText(inviteCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const regenerateInviteCode = () => {
    setIsRegenerating(true)
    setTimeout(() => {
      setInviteCode(`Code${Math.random().toString(36).substring(2, 8).toUpperCase()}`)
      setIsRegenerating(false)
    }, 1000)
  }

  const handleKickMember = (memberId) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId))
  }

  const handleRejectRequest = (requestId) => {
    setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
  }

  // 팀 설정 업데이트 핸들러
  const handleUpdateTeam = (updates) => {
    // 1. 팀 이름/설명 업데이트
    setCurrentTeamData((prev) => ({
      ...prev,
      name: updates.name || prev.name,
      description: updates.description !== undefined ? updates.description : prev.description,
    }))

    // 2. 멤버 포지션 업데이트
    if (updates.members) {
      setMembers(updates.members)
    }
  }

  const handleApproveRequest = (requestId) => {
    const request = pendingRequests.find((r) => r.id === requestId)
    if (request) {
      setMembers((prev) => [
        ...prev,
        {
          id: `new-${Date.now()}`,
          name: request.name,
          role: 'member',
          position: request.position,
          joinedAt: new Date().toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          }),
        },
      ])
      setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
    }
  }

  return (
    <div className='space-y-6 pb-8'>
      <TeamHeader
        teamData={currentTeamData} // 수정된 데이터 전달
        isLeader={isLeader}
        inviteCode={inviteCode}
        copiedCode={copiedCode}
        isRegenerating={isRegenerating}
        copyInviteCode={copyInviteCode}
        regenerateInviteCode={regenerateInviteCode}
        onSettingsClick={() => setIsSettingsOpen(true)}
      />

      <TeamSettingsDialog
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        teamData={currentTeamData}
        members={members}
        onUpdateTeam={handleUpdateTeam}
      />

      <TeamStatsCards teamData={initialTeamData} membersCount={members.length} />
      <Tabs defaultValue='members' className='space-y-4'>
        <TabsList className='grid grid-cols-3 gap-2'>
          <TabsTrigger
            className='data-[state=active]:bg-white data-[state=active]:text-black'
            value='members'
          >
            멤버 관리
          </TabsTrigger>
          <TabsTrigger
            className='data-[state=active]:bg-white data-[state=active]:text-black'
            value='tactics'
          >
            전술 보드
          </TabsTrigger>
          <TabsTrigger
            className='data-[state=active]:bg-white data-[state=active]:text-black'
            value='tournaments'
          >
            최근 경기
          </TabsTrigger>
        </TabsList>

        <TabsContent value='members' className='space-y-4'>
          <div className='grid gap-6 md:grid-cols-2'>
            <TeamMembersList
              members={members}
              isLeader={isLeader}
              handleKickMember={handleKickMember}
            />
            <PendingRequestsList
              pendingRequests={pendingRequests}
              isLeader={isLeader}
              handleRejectRequest={handleRejectRequest}
              handleApproveRequest={handleApproveRequest}
            />
          </div>
        </TabsContent>

        <TabsContent value='tactics'>
          {(() => {
            const selectedTactic = MOCK_SAVED_TACTICS.find((t) => t.id === selectedTacticId)

            if (!selectedTactic) {
              return (
                <div className='flex flex-col items-center justify-center p-12 bg-muted/20 rounded-xl border border-dashed'>
                  <p className='text-muted-foreground mb-4'>등록된 팀 전술이 없습니다.</p>
                  {isLeader && (
                    <Button
                      onClick={() =>
                        navigate('/dashboard/tactics', {
                          state: { teamId: initialTeamData.id, team: initialTeamData },
                        })
                      }
                    >
                      전술 생성하러 가기
                    </Button>
                  )}
                </div>
              )
            }

            return (
              <div className='space-y-6'>
                {/* 1. 전술 탭 (서브 탭) */}
                <div className='flex flex-wrap gap-2 pb-2 overflow-x-auto'>
                  {teamTactics.map((tactic) => {
                    const isRep = tactic.id === initialTeamData.representativeTacticId
                    const isSelected = tactic.id === selectedTacticId
                    return (
                      <Button
                        key={tactic.id}
                        variant={isSelected ? 'default' : 'outline'}
                        size='sm'
                        onClick={() => setSelectedTacticId(tactic.id)}
                        className={`rounded-full ${
                          isSelected
                            ? 'bg-[#529DCB] hover:bg-[#4186B0] text-white'
                            : 'bg-white hover:bg-gray-100 hover:text-gray-700 text-gray-700'
                        }`}
                      >
                        {isRep && <span className='mr-1 text-yellow-400'>★</span>}
                        {tactic.name}
                      </Button>
                    )
                  })}
                </div>

                {/* 2. 전술 내용 (컨트롤 + 보드) */}
                <div className='grid gap-6 lg:grid-cols-3'>
                  {/* 왼쪽: 컨트롤 패널 (읽기 전용 라인업 표시) */}
                  <TacticsControls
                    mode='team'
                    boardType={selectedTactic.boardType}
                    isPublic={selectedTactic.isPublic}
                    positions={selectedTactic.positions || []}
                    teamMembers={initialTeamData.members}
                    isReadOnly={true}
                    onBoardTypeChange={() => {}}
                    onPublicChange={() => {}}
                    onPlayerUpdate={() => {}}
                    isTeamMode={true}
                  />

                  {/* 오른쪽: 전술 보드 */}
                  <div className='lg:col-span-2'>
                    <div className='flex justify-between items-center mb-4'>
                      <div>
                        <h3 className='font-bold text-lg flex items-center gap-2'>
                          {selectedTactic.name}
                          {selectedTactic.id === initialTeamData.representativeTacticId && (
                            <span className='px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold'>
                              대표 전술
                            </span>
                          )}
                        </h3>
                        <p className='text-sm text-muted-foreground'>
                          Created by {selectedTactic.creatorName}
                        </p>
                      </div>

                      <Button
                        variant='outline'
                        onClick={() =>
                          navigate('/dashboard/tactics', {
                            state: { teamId: initialTeamData.id, team: initialTeamData },
                          })
                        }
                      >
                        <Pencil className='w-4 h-4 mr-2' />
                        전술 수정하기
                      </Button>
                    </div>

                    <div className='max-w-2xl mx-auto'>
                      <TacticalBoard
                        boardType={selectedTactic.boardType}
                        positions={selectedTactic.positions || []}
                        isReadOnly={true}
                        onPositionChange={() => {}}
                        draggingId={null}
                        onDraggingChange={() => {}}
                        onPlayerClick={() => {}}
                        isPositionLocked={true}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </TabsContent>

        <TabsContent value='tournaments' className='space-y-6'>
          {/* A. 최근 경기 (최대 3개) */}
          <RecentMatchesList matches={teamMatches} teamId={initialTeamData.id} />

          {/* B. 참가중인 대회 (리스트) */}
          <TeamTournamentsList teamId={initialTeamData.id} />
        </TabsContent>
      </Tabs>

      <div className='grid gap-6 xl:grid-cols-2'>
        <div></div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { TeamHeader } from '@/components/team/TeamHeader'
import { TeamStatsCards } from '@/components/team/TeamStatsCards'
import { TeamMembersList } from '@/components/team/TeamMembersList'
import { RecentMatchesList } from '@/components/team/RecentMatchesList'
import { PendingRequestsList } from '@/components/team/PendingRequestsList'
import { TacticalBoard } from '@/components/team/tactical-board/TacticalBoard'

const currentUserId = '1'

const teamData = {
  id: 'team-1',
  name: '컴공 Tigers',
  sport: 'LoL',
  sportType: 'lol',
  inviteCode: 'TIGER2026',
  description: '컴퓨터공학과 LoL 동아리입니다.',
  wins: 8,
  losses: 2,
  matchCount: 10,
  currentUserRole: 'leader',
  members: [
    {
      id: '1',
      name: '김철수',
      role: 'leader',
      position: 'Jungle',
      champions: ['Lee Sin', 'Elise'],
      joinedAt: '2025.12.01',
    },
    {
      id: '2',
      name: '이영희',
      role: 'member',
      position: 'Mid',
      champions: ['Ahri', 'Zed'],
      joinedAt: '2025.12.05',
    },
    {
      id: '3',
      name: '박지민',
      role: 'member',
      position: 'ADC',
      champions: ['Jinx', 'Kai Sa'],
      joinedAt: '2025.12.10',
    },
    {
      id: '4',
      name: '최민수',
      role: 'member',
      position: 'Support',
      champions: ['Thresh', 'Lulu'],
      joinedAt: '2025.12.12',
    },
    {
      id: '5',
      name: '정수아',
      role: 'member',
      position: 'Top',
      champions: ['Garen', 'Darius'],
      joinedAt: '2025.12.15',
    },
  ],
  recentMatches: [
    {
      id: 'm1',
      opponent: '전자 Eagles',
      result: 'win',
      score: '2:1',
      date: '2026.01.20',
      tournament: '학과 대항전',
    },
    {
      id: 'm2',
      opponent: '기계 Wolves',
      result: 'win',
      score: '2:0',
      date: '2026.01.18',
      tournament: '학과 대항전',
    },
    {
      id: 'm3',
      opponent: '화공 Phoenix',
      result: 'loss',
      score: '1:2',
      date: '2026.01.15',
      tournament: '신입생 환영전',
    },
  ],
  pendingRequests: [
    {
      id: 'r1',
      name: '홍길동',
      position: 'Mid',
      appliedAt: '2026.01.22',
    },
  ],
}

export default function TeamDetail() {
  const { id } = useParams()
  const [members, setMembers] = useState(teamData.members)
  const [pendingRequests, setPendingRequests] = useState(teamData.pendingRequests)
  const [inviteCode, setInviteCode] = useState(teamData.inviteCode)
  const [copiedCode, setCopiedCode] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)

  const isLeader = teamData.currentUserRole === 'leader'

  const copyInviteCode = () => {
    navigator.clipboard.writeText(inviteCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const regenerateInviteCode = () => {
    setIsRegenerating(true)
    setTimeout(() => {
      setInviteCode(`TIGER${Math.random().toString(36).substring(2, 8).toUpperCase()}`)
      setIsRegenerating(false)
    }, 1000)
  }

  const handleKickMember = (memberId) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId))
  }

  const handleRejectRequest = (requestId) => {
    setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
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
          champions: [],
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
        teamData={teamData}
        isLeader={isLeader}
        inviteCode={inviteCode}
        copiedCode={copiedCode}
        isRegenerating={isRegenerating}
        copyInviteCode={copyInviteCode}
        regenerateInviteCode={regenerateInviteCode}
      />

      <TeamStatsCards teamData={teamData} membersCount={members.length} />

      <div className='grid gap-6 xl:grid-cols-2'>
        <div className='space-y-6'>
          <TeamMembersList
            members={members}
            isLeader={isLeader}
            handleKickMember={handleKickMember}
          />
          <RecentMatchesList matches={teamData.recentMatches} />
          <PendingRequestsList
            pendingRequests={pendingRequests}
            isLeader={isLeader}
            handleRejectRequest={handleRejectRequest}
            handleApproveRequest={handleApproveRequest}
          />
        </div>

        <div>
          <TacticalBoard
            sportType={teamData.sportType}
            currentUserId={currentUserId}
            isLeader={isLeader}
          />
        </div>
      </div>
    </div>
  )
}

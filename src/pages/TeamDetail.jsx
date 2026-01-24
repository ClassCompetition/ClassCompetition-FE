import { useState, useRef, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowLeft,
  Gamepad2,
  Crown,
  Copy,
  Check,
  UserPlus,
  Settings,
  Trophy,
  Target,
  Users,
  RefreshCw,
  UserMinus,
  MoreHorizontal,
  Shield,
  Save,
  RotateCcw,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Calendar,
} from 'lucide-react'

const initialPositions = {
  lol: [
    { id: '1', name: 'Top', role: 'Top', x: 15, y: 15, color: 'bg-[#529DCB]' },
    { id: '2', name: 'Jg', role: 'Jungle', x: 35, y: 40, color: 'bg-[#71BF50]' },
    { id: '3', name: 'Mid', role: 'Mid', x: 50, y: 50, color: 'bg-[#ECA063]' },
    { id: '4', name: 'ADC', role: 'ADC', x: 85, y: 80, color: 'bg-[#D46934]' },
    { id: '5', name: 'Sup', role: 'Support', x: 80, y: 85, color: 'bg-[#F3CC4F]' },
  ],
  soccer: [
    { id: '1', name: 'GK', role: 'Goalkeeper', x: 50, y: 90, color: 'bg-[#F3CC4F]' },
    { id: '2', name: 'LB', role: 'Left Back', x: 15, y: 75, color: 'bg-[#529DCB]' },
    { id: '3', name: 'CB1', role: 'Center Back', x: 35, y: 80, color: 'bg-[#529DCB]' },
    { id: '4', name: 'CB2', role: 'Center Back', x: 65, y: 80, color: 'bg-[#529DCB]' },
    { id: '5', name: 'RB', role: 'Right Back', x: 85, y: 75, color: 'bg-[#529DCB]' },
    { id: '6', name: 'CM1', role: 'Central Mid', x: 30, y: 55, color: 'bg-[#71BF50]' },
    { id: '7', name: 'CM2', role: 'Central Mid', x: 50, y: 50, color: 'bg-[#71BF50]' },
    { id: '8', name: 'CM3', role: 'Central Mid', x: 70, y: 55, color: 'bg-[#71BF50]' },
    { id: '9', name: 'LW', role: 'Left Wing', x: 20, y: 25, color: 'bg-[#D46934]' },
    { id: '10', name: 'ST', role: 'Striker', x: 50, y: 20, color: 'bg-[#D46934]' },
    { id: '11', name: 'RW', role: 'Right Wing', x: 80, y: 25, color: 'bg-[#D46934]' },
  ],
  futsal: [
    { id: '1', name: 'GK', role: 'Goalkeeper', x: 50, y: 90, color: 'bg-[#F3CC4F]' },
    { id: '2', name: 'Fixo', role: 'Defender', x: 50, y: 70, color: 'bg-[#529DCB]' },
    { id: '3', name: 'Ala L', role: 'Left Wing', x: 20, y: 50, color: 'bg-[#71BF50]' },
    { id: '4', name: 'Ala R', role: 'Right Wing', x: 80, y: 50, color: 'bg-[#71BF50]' },
    { id: '5', name: 'Pivo', role: 'Pivot', x: 50, y: 25, color: 'bg-[#D46934]' },
  ],
  basketball: [
    { id: '1', name: 'PG', role: 'Point Guard', x: 50, y: 75, color: 'bg-[#529DCB]' },
    { id: '2', name: 'SG', role: 'Shooting Guard', x: 80, y: 60, color: 'bg-[#71BF50]' },
    { id: '3', name: 'SF', role: 'Small Forward', x: 20, y: 60, color: 'bg-[#71BF50]' },
    { id: '4', name: 'PF', role: 'Power Forward', x: 30, y: 35, color: 'bg-[#ECA063]' },
    { id: '5', name: 'C', role: 'Center', x: 70, y: 35, color: 'bg-[#D46934]' },
  ],
}

const getBoardBackground = (type) => {
  switch (type) {
    case 'lol':
      return (
        <div className='absolute inset-0 bg-gradient-to-br from-[#529DCB]/20 via-slate-200 to-[#D46934]/20'>
          <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
            <path d='M0 100 L100 0' stroke='rgba(59, 130, 246, 0.3)' strokeWidth='8' fill='none' />
            <path d='M15 85 L85 15' stroke='rgba(156, 163, 175, 0.2)' strokeWidth='3' fill='none' />
            <circle cx='8' cy='92' r='6' fill='rgba(59, 130, 246, 0.3)' />
            <circle cx='92' cy='8' r='6' fill='rgba(239, 68, 68, 0.3)' />
          </svg>
        </div>
      )
    case 'soccer':
      return (
        <div className='absolute inset-0 bg-[#71BF50]/40'>
          <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
            <rect x='2' y='2' width='96' height='96' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <line x1='2' y1='50' x2='98' y2='50' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <circle cx='50' cy='50' r='12' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <rect x='25' y='2' width='50' height='18' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <rect x='25' y='80' width='50' height='18' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
          </svg>
        </div>
      )
    case 'futsal':
      return (
        <div className='absolute inset-0 bg-[#ECA063]/30'>
          <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
            <rect x='5' y='5' width='90' height='90' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <line x1='5' y1='50' x2='95' y2='50' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <circle cx='50' cy='50' r='10' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
          </svg>
        </div>
      )
    case 'basketball':
      return (
        <div className='absolute inset-0 bg-[#D46934]/25'>
          <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
            <rect x='5' y='5' width='90' height='90' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <line x1='5' y1='50' x2='95' y2='50' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <circle cx='50' cy='50' r='10' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
            <path
              d='M20 5 L20 25 Q50 45 80 25 L80 5'
              fill='none'
              stroke='white'
              strokeWidth='0.5'
              opacity='0.5'
            />
            <path
              d='M20 95 L20 75 Q50 55 80 75 L80 95'
              fill='none'
              stroke='white'
              strokeWidth='0.5'
              opacity='0.5'
            />
          </svg>
        </div>
      )
    default:
      return null
  }
}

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
      champions: ['Jinx', "Kai'Sa"],
      joinedAt: '2025.12.10',
    },
    {
      id: '4',
      name: '최수현',
      role: 'member',
      position: 'Support',
      champions: ['Thresh', 'Lulu'],
      joinedAt: '2025.12.15',
    },
    {
      id: '5',
      name: '정민우',
      role: 'member',
      position: 'Top',
      champions: ['Gnar', 'Jayce'],
      joinedAt: '2026.01.01',
    },
  ],
  pendingRequests: [
    { id: '6', name: '한소희', position: 'Mid', message: '열심히 하겠습니다!', appliedAt: '2026.01.20' },
    { id: '7', name: '김태현', position: 'Jungle', message: '', appliedAt: '2026.01.21' },
  ],
  recentMatches: [
    {
      id: 'm1',
      opponent: '전자 Eagles',
      result: 'win',
      score: '2-1',
      date: '2026.01.18',
      tournament: '공대 리그',
    },
    {
      id: 'm2',
      opponent: '기계 Wolves',
      result: 'win',
      score: '2-0',
      date: '2026.01.11',
      tournament: '공대 리그',
    },
    {
      id: 'm3',
      opponent: '화공 Phoenix',
      result: 'lose',
      score: '1-2',
      date: '2026.01.04',
      tournament: '공대 리그',
    },
  ],
  tacticalBoards: [
    {
      id: 'board-1',
      name: '기본 포메이션',
      createdBy: '김철수',
      createdById: '1',
      createdAt: '2026.01.10',
      isPublic: true,
      positions: initialPositions.lol,
    },
    {
      id: 'board-2',
      name: '공격형 전략',
      createdBy: '이영희',
      createdById: '2',
      createdAt: '2026.01.15',
      isPublic: false,
      positions: [
        { id: '1', name: 'Top', role: 'Top', x: 20, y: 20, color: 'bg-[#529DCB]' },
        { id: '2', name: 'Jg', role: 'Jungle', x: 40, y: 35, color: 'bg-[#71BF50]' },
        { id: '3', name: 'Mid', role: 'Mid', x: 55, y: 45, color: 'bg-[#ECA063]' },
        { id: '4', name: 'ADC', role: 'ADC', x: 75, y: 70, color: 'bg-[#D46934]' },
        { id: '5', name: 'Sup', role: 'Support', x: 70, y: 75, color: 'bg-[#F3CC4F]' },
      ],
    },
  ],
}

export default function TeamDetail() {
  const { id } = useParams()
  const [copiedCode, setCopiedCode] = useState(false)
  const [inviteCode, setInviteCode] = useState(teamData.inviteCode)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [members, setMembers] = useState(teamData.members)
  const [pendingRequests, setPendingRequests] = useState(teamData.pendingRequests)

  const boardType = teamData.sportType
  const [tacticalBoards, setTacticalBoards] = useState(teamData.tacticalBoards)
  const [selectedBoardId, setSelectedBoardId] = useState(tacticalBoards[0]?.id || null)
  const [editingPositions, setEditingPositions] = useState(
    tacticalBoards[0]?.positions || initialPositions[boardType]
  )
  const [isPublic, setIsPublic] = useState(tacticalBoards[0]?.isPublic || false)
  const [isSavingTactics, setIsSavingTactics] = useState(false)
  const [draggingId, setDraggingId] = useState(null)
  const [newBoardName, setNewBoardName] = useState('')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const boardRef = useRef(null)

  const isLeader = teamData.currentUserRole === 'leader'
  const selectedBoard = tacticalBoards.find((b) => b.id === selectedBoardId)
  const canEditSelectedBoard = selectedBoard?.createdById === currentUserId || isLeader

  const copyInviteCode = () => {
    navigator.clipboard.writeText(inviteCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const regenerateInviteCode = () => {
    setIsRegenerating(true)
    const newCode = `TEAM${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    setTimeout(() => {
      setInviteCode(newCode)
      setIsRegenerating(false)
    }, 500)
  }

  const handleKickMember = (memberId) => {
    setMembers(members.filter((m) => m.id !== memberId))
  }

  const handleApproveRequest = (requestId) => {
    const request = pendingRequests.find((r) => r.id === requestId)
    if (request) {
      setMembers([
        ...members,
        {
          id: request.id,
          name: request.name,
          role: 'member',
          position: request.position,
          champions: [],
          joinedAt: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
        },
      ])
      setPendingRequests(pendingRequests.filter((r) => r.id !== requestId))
    }
  }

  const handleRejectRequest = (requestId) => {
    setPendingRequests(pendingRequests.filter((r) => r.id !== requestId))
  }

  const handleSelectBoard = (boardId) => {
    const board = tacticalBoards.find((b) => b.id === boardId)
    if (board) {
      setSelectedBoardId(boardId)
      setEditingPositions(board.positions)
      setIsPublic(board.isPublic)
    }
  }

  const handleCreateBoard = () => {
    if (!newBoardName.trim()) return
    const currentUser = members.find((m) => m.id === currentUserId)
    const newBoard = {
      id: `board-${Date.now()}`,
      name: newBoardName,
      createdBy: currentUser?.name || 'Unknown',
      createdById: currentUserId,
      createdAt: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
      isPublic: false,
      positions: initialPositions[boardType],
    }
    setTacticalBoards([...tacticalBoards, newBoard])
    setSelectedBoardId(newBoard.id)
    setEditingPositions(newBoard.positions)
    setIsPublic(false)
    setNewBoardName('')
    setIsCreateDialogOpen(false)
  }

  const handleDeleteBoard = (boardId) => {
    const newBoards = tacticalBoards.filter((b) => b.id !== boardId)
    setTacticalBoards(newBoards)
    if (selectedBoardId === boardId && newBoards.length > 0) {
      handleSelectBoard(newBoards[0].id)
    } else if (newBoards.length === 0) {
      setSelectedBoardId(null)
      setEditingPositions(initialPositions[boardType])
    }
  }

  const handleResetTactics = () => {
    setEditingPositions(initialPositions[boardType])
  }

  const handleSaveTactics = async () => {
    if (!selectedBoardId) return
    setIsSavingTactics(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setTacticalBoards((prev) =>
      prev.map((b) => (b.id === selectedBoardId ? { ...b, positions: editingPositions, isPublic } : b))
    )
    setIsSavingTactics(false)
  }

  const handleMouseDown = useCallback(
    (playerId) => {
      if (!canEditSelectedBoard) return
      setDraggingId(playerId)
    },
    [canEditSelectedBoard]
  )

  const handleMouseMove = useCallback(
    (e) => {
      if (!draggingId || !boardRef.current || !canEditSelectedBoard) return
      const rect = boardRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      const clampedX = Math.max(5, Math.min(95, x))
      const clampedY = Math.max(5, Math.min(95, y))
      setEditingPositions((prev) => prev.map((p) => (p.id === draggingId ? { ...p, x: clampedX, y: clampedY } : p)))
    },
    [draggingId, canEditSelectedBoard]
  )

  const handleMouseUp = useCallback(() => {
    setDraggingId(null)
  }, [])

  const handleTouchMove = useCallback(
    (e) => {
      if (!draggingId || !boardRef.current || !canEditSelectedBoard) return
      const touch = e.touches[0]
      const rect = boardRef.current.getBoundingClientRect()
      const x = ((touch.clientX - rect.left) / rect.width) * 100
      const y = ((touch.clientY - rect.top) / rect.height) * 100
      const clampedX = Math.max(5, Math.min(95, x))
      const clampedY = Math.max(5, Math.min(95, y))
      setEditingPositions((prev) => prev.map((p) => (p.id === draggingId ? { ...p, x: clampedX, y: clampedY } : p)))
    },
    [draggingId, canEditSelectedBoard]
  )

  return (
    <div className='space-y-6 pb-8'>
      {/* Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
        <div className='flex items-start gap-4'>
          <Link to='/dashboard/teams'>
            <Button variant='ghost' size='icon' className='mt-1 shrink-0'>
              <ArrowLeft className='h-5 w-5' />
            </Button>
          </Link>
          <div className='flex items-start gap-3'>
            <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10'>
              <Gamepad2 className='h-7 w-7 text-primary' />
            </div>
            <div>
              <div className='flex items-center gap-2'>
                <h1 className='text-2xl font-bold text-foreground'>{teamData.name}</h1>
                <Badge variant='outline'>{teamData.sport}</Badge>
              </div>
              <p className='mt-1 text-sm text-muted-foreground'>{teamData.description}</p>
            </div>
          </div>
        </div>
        {isLeader && (
          <div className='flex gap-2 pl-12 sm:pl-0'>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant='outline' size='sm'>
                  <UserPlus className='mr-2 h-4 w-4' />
                  초대하기
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>팀원 초대하기</DialogTitle>
                  <DialogDescription>초대 코드를 팀원에게 공유하세요.</DialogDescription>
                </DialogHeader>
                <div className='space-y-4'>
                  <div className='flex items-center gap-2 rounded-lg bg-muted p-4'>
                    <Input value={inviteCode} readOnly className='font-mono text-lg' />
                    <Button variant='outline' size='icon' onClick={copyInviteCode}>
                      {copiedCode ? <Check className='h-4 w-4 text-primary' /> : <Copy className='h-4 w-4' />}
                    </Button>
                  </div>
                  <Button
                    variant='outline'
                    className='w-full bg-transparent'
                    onClick={regenerateInviteCode}
                    disabled={isRegenerating}
                  >
                    <RefreshCw className={`mr-2 h-4 w-4 ${isRegenerating ? 'animate-spin' : ''}`} />
                    초대 코드 새로 생성
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant='outline' size='sm'>
              <Settings className='mr-2 h-4 w-4' />
              설정
            </Button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
        <Card className='border-border bg-card'>
          <CardContent className='flex items-center gap-3 p-4'>
            <div className='rounded-xl bg-primary/10 p-2'>
              <Users className='h-5 w-5 text-primary' />
            </div>
            <div>
              <p className='text-xl font-bold text-foreground'>{members.length}</p>
              <p className='text-xs text-muted-foreground'>팀원</p>
            </div>
          </CardContent>
        </Card>
        <Card className='border-border bg-card'>
          <CardContent className='flex items-center gap-3 p-4'>
            <div className='rounded-xl bg-[#71BF50]/10 p-2'>
              <Trophy className='h-5 w-5 text-[#71BF50]' />
            </div>
            <div>
              <p className='text-xl font-bold text-foreground'>{teamData.wins}</p>
              <p className='text-xs text-muted-foreground'>승리</p>
            </div>
          </CardContent>
        </Card>
        <Card className='border-border bg-card'>
          <CardContent className='flex items-center gap-3 p-4'>
            <div className='rounded-xl bg-[#D46934]/10 p-2'>
              <Target className='h-5 w-5 text-[#D46934]' />
            </div>
            <div>
              <p className='text-xl font-bold text-foreground'>{teamData.losses}</p>
              <p className='text-xs text-muted-foreground'>패배</p>
            </div>
          </CardContent>
        </Card>
        <Card className='border-border bg-card'>
          <CardContent className='flex items-center gap-3 p-4'>
            <div className='rounded-xl bg-[#F3CC4F]/10 p-2'>
              <Gamepad2 className='h-5 w-5 text-[#F3CC4F]' />
            </div>
            <div>
              <p className='text-xl font-bold text-foreground'>
                {Math.round((teamData.wins / teamData.matchCount) * 100)}%
              </p>
              <p className='text-xs text-muted-foreground'>승률</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid */}
      <div className='grid gap-6 xl:grid-cols-2'>
        {/* Left Column */}
        <div className='space-y-6'>
          {/* Team Members */}
          <Card className='border-border bg-card'>
            <CardHeader className='pb-3'>
              <CardTitle className='flex items-center gap-2 text-base text-foreground'>
                <Users className='h-5 w-5 text-primary' />
                팀원 ({members.length})
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-2'>
              {members.map((member) => (
                <div key={member.id} className='flex items-center justify-between rounded-lg border border-border p-3'>
                  <div className='flex items-center gap-3'>
                    <Avatar className='h-9 w-9'>
                      <AvatarFallback className='bg-primary/10 text-sm text-primary'>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className='flex items-center gap-1.5'>
                        <span className='text-sm font-medium text-foreground'>{member.name}</span>
                        {member.role === 'leader' && <Crown className='h-3.5 w-3.5 text-[#F3CC4F]' />}
                      </div>
                      <Badge variant='secondary' className='mt-0.5 text-xs'>
                        {member.position}
                      </Badge>
                    </div>
                  </div>
                  {isLeader && member.role !== 'leader' && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant='ghost' size='icon' className='h-8 w-8'>
                          <MoreHorizontal className='h-4 w-4' />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        <DropdownMenuItem>
                          <Shield className='mr-2 h-4 w-4' />
                          부팀장 임명
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem className='text-destructive' onSelect={(e) => e.preventDefault()}>
                              <UserMinus className='mr-2 h-4 w-4' />
                              내보내기
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>팀원 내보내기</AlertDialogTitle>
                              <AlertDialogDescription>
                                {member.name}님을 팀에서 내보내시겠습니까?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>취소</AlertDialogCancel>
                              <AlertDialogAction
                                className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
                                onClick={() => handleKickMember(member.id)}
                              >
                                내보내기
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Matches */}
          <Card className='border-border bg-card'>
            <CardHeader className='pb-3'>
              <CardTitle className='flex items-center gap-2 text-base text-foreground'>
                <Trophy className='h-5 w-5 text-[#71BF50]' />
                최근 경기
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-2'>
              {teamData.recentMatches.map((match) => (
                <div key={match.id} className='flex items-center justify-between rounded-lg border border-border p-3'>
                  <div className='flex items-center gap-3'>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white ${
                        match.result === 'win' ? 'bg-[#71BF50]' : 'bg-[#D46934]'
                      }`}
                    >
                      {match.result === 'win' ? 'W' : 'L'}
                    </div>
                    <div>
                      <p className='text-sm font-medium text-foreground'>vs {match.opponent}</p>
                      <p className='flex items-center gap-1 text-xs text-muted-foreground'>
                        <Calendar className='h-3 w-3' />
                        {match.date} | {match.tournament}
                      </p>
                    </div>
                  </div>
                  <Badge variant={match.result === 'win' ? 'default' : 'secondary'} className='font-mono'>
                    {match.score}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Pending Requests */}
          {isLeader && (
            <Card className='border-border bg-card'>
              <CardHeader className='pb-3'>
                <CardTitle className='flex items-center gap-2 text-base text-foreground'>
                  <UserPlus className='h-5 w-5 text-[#ECA063]' />
                  가입 신청 ({pendingRequests.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {pendingRequests.length === 0 ? (
                  <p className='py-4 text-center text-sm text-muted-foreground'>대기 중인 신청이 없습니다.</p>
                ) : (
                  <div className='space-y-2'>
                    {pendingRequests.map((request) => (
                      <div key={request.id} className='rounded-lg border border-border p-3'>
                        <div className='flex items-center justify-between'>
                          <div className='flex items-center gap-3'>
                            <Avatar className='h-9 w-9'>
                              <AvatarFallback className='bg-[#ECA063]/10 text-sm text-[#ECA063]'>
                                {request.name[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className='text-sm font-medium text-foreground'>{request.name}</p>
                              <p className='text-xs text-muted-foreground'>
                                {request.position} | {request.appliedAt}
                              </p>
                            </div>
                          </div>
                          <div className='flex gap-2'>
                            <Button size='sm' variant='outline' onClick={() => handleRejectRequest(request.id)}>
                              거절
                            </Button>
                            <Button
                              size='sm'
                              className='bg-primary text-primary-foreground hover:bg-primary/90'
                              onClick={() => handleApproveRequest(request.id)}
                            >
                              승인
                            </Button>
                          </div>
                        </div>
                        {request.message && (
                          <p className='mt-2 rounded bg-muted p-2 text-xs text-muted-foreground'>
                            &quot;{request.message}&quot;
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Tactical Board */}
        <Card className='border-border bg-card'>
          <CardHeader className='pb-3'>
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <CardTitle className='flex items-center gap-2 text-base text-foreground'>
                  <Target className='h-5 w-5 text-[#529DCB]' />
                  전술 보드
                </CardTitle>
                <CardDescription className='mt-1'>팀원별로 전술을 만들고 공유할 수 있습니다.</CardDescription>
              </div>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button size='sm' variant='outline'>
                    <Plus className='mr-2 h-4 w-4' />새 전술
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>새 전술 보드 만들기</DialogTitle>
                    <DialogDescription>새로운 전술 보드의 이름을 입력하세요.</DialogDescription>
                  </DialogHeader>
                  <div className='space-y-4'>
                    <div className='space-y-2'>
                      <Label>전술 이름</Label>
                      <Input
                        placeholder='예: 수비형 전략'
                        value={newBoardName}
                        onChange={(e) => setNewBoardName(e.target.value)}
                      />
                    </div>
                    <Button className='w-full' onClick={handleCreateBoard} disabled={!newBoardName.trim()}>
                      만들기
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent className='space-y-4'>
            {tacticalBoards.length > 0 && (
              <div className='flex flex-wrap items-center gap-2'>
                <Select value={selectedBoardId || ''} onValueChange={handleSelectBoard}>
                  <SelectTrigger className='w-full sm:w-[220px]'>
                    <SelectValue placeholder='전술 선택' />
                  </SelectTrigger>
                  <SelectContent>
                    {tacticalBoards.map((board) => (
                      <SelectItem key={board.id} value={board.id}>
                        <span className='flex items-center gap-2'>
                          {board.name}
                          <span className='text-xs text-muted-foreground'>({board.createdBy})</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedBoard && (
                  <Badge variant={selectedBoard.isPublic ? 'default' : 'secondary'} className='text-xs'>
                    {selectedBoard.isPublic ? '공개' : '비공개'}
                  </Badge>
                )}
              </div>
            )}

            {selectedBoardId ? (
              <>
                <div
                  ref={boardRef}
                  className={`relative aspect-square w-full overflow-hidden rounded-xl border border-border ${
                    canEditSelectedBoard ? 'cursor-crosshair' : 'cursor-default'
                  }`}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleMouseUp}
                >
                  {getBoardBackground(boardType)}
                  {editingPositions.map((player) => (
                    <div
                      key={player.id}
                      className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-lg transition-shadow ${player.color} ${
                        canEditSelectedBoard ? 'cursor-grab active:cursor-grabbing' : ''
                      } ${draggingId === player.id ? 'scale-110 shadow-xl' : 'hover:scale-105'}`}
                      style={{ left: `${player.x}%`, top: `${player.y}%` }}
                      onMouseDown={() => handleMouseDown(player.id)}
                      onTouchStart={() => handleMouseDown(player.id)}
                    >
                      {player.name}
                    </div>
                  ))}
                  {!canEditSelectedBoard && (
                    <div className='absolute bottom-2 left-2 rounded bg-black/50 px-2 py-1 text-xs text-white'>
                      보기 전용
                    </div>
                  )}
                </div>

                <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                  {canEditSelectedBoard && (
                    <div className='flex items-center gap-3'>
                      <Switch checked={isPublic} onCheckedChange={setIsPublic} id='public-switch' />
                      <Label htmlFor='public-switch' className='flex items-center gap-2 text-sm'>
                        {isPublic ? <Unlock className='h-4 w-4' /> : <Lock className='h-4 w-4' />}
                        {isPublic ? '전체 공개' : '팀 내부만'}
                      </Label>
                    </div>
                  )}
                  <div className='flex gap-2'>
                    {(selectedBoard?.createdById === currentUserId || isLeader) && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size='sm' variant='outline' className='text-destructive bg-transparent'>
                            <Trash2 className='mr-1.5 h-4 w-4' />
                            삭제
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>전술 보드 삭제</AlertDialogTitle>
                            <AlertDialogDescription>정말로 삭제하시겠습니까?</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>취소</AlertDialogCancel>
                            <AlertDialogAction
                              className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
                              onClick={() => handleDeleteBoard(selectedBoardId)}
                            >
                              삭제
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                    {canEditSelectedBoard && (
                      <>
                        <Button size='sm' variant='outline' onClick={handleResetTactics}>
                          <RotateCcw className='mr-1.5 h-4 w-4' />
                          초기화
                        </Button>
                        <Button
                          size='sm'
                          className='bg-primary text-primary-foreground hover:bg-primary/90'
                          onClick={handleSaveTactics}
                          disabled={isSavingTactics}
                        >
                          <Save className='mr-1.5 h-4 w-4' />
                          {isSavingTactics ? '저장 중...' : '저장'}
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className='grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-3 sm:grid-cols-5'>
                  {editingPositions.map((player) => (
                    <div key={player.id} className='flex items-center gap-1.5 text-xs'>
                      <div className={`h-2.5 w-2.5 rounded-full ${player.color}`} />
                      <span className='truncate font-medium text-foreground'>{player.name}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className='flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-12'>
                <Target className='mb-3 h-10 w-10 text-muted-foreground/50' />
                <p className='mb-3 text-sm text-muted-foreground'>아직 전술 보드가 없습니다.</p>
                <Button size='sm' onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className='mr-2 h-4 w-4' />첫 전술 만들기
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

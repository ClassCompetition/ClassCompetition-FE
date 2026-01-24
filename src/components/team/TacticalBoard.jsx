import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Edit2, Lock, Save, X, Plus } from 'lucide-react'
import { initialPositions, boardBackgrounds, boardTitles } from '@/components/tactics/boardUtils'

export function TacticalBoard({ sportType, currentUserId, isLeader }) {
  const [boards, setBoards] = useState([
    {
      id: 'board-1',
      name: '기본 대형',
      isLocked: false,
      createdBy: currentUserId,
      positions: initialPositions[sportType],
    },
  ])
  const [activeBoard, setActiveBoard] = useState('board-1')
  const [isEditing, setIsEditing] = useState(false)

  const currentBoard = boards.find((b) => b.id === activeBoard)

  const toggleLock = () => {
    if (!isLeader) return
    setBoards((prev) =>
      prev.map((board) => (board.id === activeBoard ? { ...board, isLocked: !board.isLocked } : board))
    )
  }

  const handleSave = () => {
    setIsEditing(false)
    console.log('전술 보드 저장:', currentBoard)
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div>
            <CardTitle className='text-foreground'>팀 전술 보드</CardTitle>
            <CardDescription>저장된 전술 대형을 확인하세요</CardDescription>
          </div>
          {isLeader && (
            <div className='flex gap-2'>
              {isEditing ? (
                <>
                  <Button size='sm' variant='outline' onClick={() => setIsEditing(false)}>
                    <X className='mr-1 h-3 w-3' />
                    취소
                  </Button>
                  <Button size='sm' onClick={handleSave}>
                    <Save className='mr-1 h-3 w-3' />
                    저장
                  </Button>
                </>
              ) : (
                <>
                  <Button size='sm' variant='outline' onClick={toggleLock}>
                    {currentBoard?.isLocked ? (
                      <>
                        <Lock className='mr-1 h-3 w-3' />
                        잠김
                      </>
                    ) : (
                      <>
                        <Lock className='mr-1 h-3 w-3' />
                        잠금
                      </>
                    )}
                  </Button>
                  <Button size='sm' onClick={() => setIsEditing(true)} disabled={currentBoard?.isLocked}>
                    <Edit2 className='mr-1 h-3 w-3' />
                    수정
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Board Tabs */}
        <div className='flex flex-wrap gap-2'>
          {boards.map((board) => (
            <button
              key={board.id}
              onClick={() => setActiveBoard(board.id)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all ${
                board.id === activeBoard
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-muted/30 text-muted-foreground hover:border-primary/50'
              }`}
            >
              {board.name}
              {board.isLocked && <Lock className='h-3 w-3' />}
            </button>
          ))}
          {isLeader && (
            <button className='flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground'>
              <Plus className='h-3 w-3' />새 대형
            </button>
          )}
        </div>

        {/* Tactical Board */}
        {currentBoard && (
          <div className='relative aspect-square w-full overflow-hidden rounded-xl border border-border'>
            {/* Board Background */}
            {boardBackgrounds[sportType]}

            {/* Players */}
            {currentBoard.positions.map((player) => (
              <div
                key={player.id}
                className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-lg ${player.color}`}
                style={{
                  left: `${player.x}%`,
                  top: `${player.y}%`,
                }}
              >
                {player.name}
              </div>
            ))}
          </div>
        )}

        {/* Status */}
        <div className='flex items-center justify-between text-xs text-muted-foreground'>
          <span>종목: {boardTitles[sportType]}</span>
          {currentBoard?.isLocked && (
            <Badge variant='secondary' className='gap-1'>
              <Lock className='h-3 w-3' />
              잠금됨
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

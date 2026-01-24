import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Target, Save, RotateCcw, Lock, Unlock, Plus, Trash2 } from 'lucide-react'
import { initialPositions, getBoardBackground } from './boardUtils.jsx'
import { PositionMarker } from './PositionMarker'

export function TacticalBoard({ sportType, currentUserId, isLeader }) {
  const boardRef = useRef(null)
  const [selectedBoard, setSelectedBoard] = useState('board-1')
  const [isEditingBoard, setIsEditingBoard] = useState(false)
  const [editingPositions, setEditingPositions] = useState(
    initialPositions[sportType] || initialPositions.lol,
  )
  const [draggingId, setDraggingId] = useState(null)
  const [savedBoards, setSavedBoards] = useState([
    {
      id: 'board-1',
      name: '기본 대형',
      positions: initialPositions[sportType] || initialPositions.lol,
      isLocked: false,
    },
  ])

  const currentBoard = savedBoards.find((board) => board.id === selectedBoard)
  const canEditSelectedBoard = isLeader && isEditingBoard && currentBoard && !currentBoard.isLocked

  const handleStartEditing = useCallback(() => {
    if (!currentBoard || currentBoard.isLocked) return
    setIsEditingBoard(true)
    setEditingPositions([...currentBoard.positions])
  }, [currentBoard])

  const handleSaveBoard = useCallback(() => {
    setSavedBoards((prev) =>
      prev.map((board) =>
        board.id === selectedBoard ? { ...board, positions: editingPositions } : board,
      ),
    )
    setIsEditingBoard(false)
  }, [selectedBoard, editingPositions])

  const handleCancelEditing = useCallback(() => {
    setIsEditingBoard(false)
    if (currentBoard) {
      setEditingPositions([...currentBoard.positions])
    }
  }, [currentBoard])

  const handleResetPositions = useCallback(() => {
    setEditingPositions(initialPositions[sportType] || initialPositions.lol)
  }, [sportType])

  const handleToggleLock = useCallback(() => {
    setSavedBoards((prev) =>
      prev.map((board) =>
        board.id === selectedBoard ? { ...board, isLocked: !board.isLocked } : board,
      ),
    )
  }, [selectedBoard])

  const handleCreateNewBoard = useCallback(() => {
    const newBoardId = `board-${Date.now()}`
    const newBoard = {
      id: newBoardId,
      name: `대형 ${savedBoards.length + 1}`,
      positions: initialPositions[sportType] || initialPositions.lol,
      isLocked: false,
    }
    setSavedBoards((prev) => [...prev, newBoard])
    setSelectedBoard(newBoardId)
  }, [savedBoards.length, sportType])

  const handleDeleteBoard = useCallback(() => {
    if (savedBoards.length === 1) return
    setSavedBoards((prev) => prev.filter((board) => board.id !== selectedBoard))
    setSelectedBoard(savedBoards[0].id)
  }, [savedBoards, selectedBoard])

  const handleMouseDown = useCallback(
    (playerId) => {
      if (!canEditSelectedBoard) return
      setDraggingId(playerId)
    },
    [canEditSelectedBoard],
  )

  const handleMouseMove = useCallback(
    (e) => {
      if (!draggingId || !boardRef.current || !canEditSelectedBoard) return
      const rect = boardRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      const clampedX = Math.max(5, Math.min(95, x))
      const clampedY = Math.max(5, Math.min(95, y))
      setEditingPositions((prev) =>
        prev.map((p) => (p.id === draggingId ? { ...p, x: clampedX, y: clampedY } : p)),
      )
    },
    [draggingId, canEditSelectedBoard],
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
      setEditingPositions((prev) =>
        prev.map((p) => (p.id === draggingId ? { ...p, x: clampedX, y: clampedY } : p)),
      )
    },
    [draggingId, canEditSelectedBoard],
  )

  const displayedPositions = isEditingBoard ? editingPositions : currentBoard?.positions || []

  return (
    <Card className='border-border bg-card'>
      <CardHeader className='pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='flex items-center gap-2 text-base text-foreground'>
            <Target className='h-5 w-5 text-[#ECA063]' />
            전술 보드
          </CardTitle>
          {isLeader && (
            <div className='flex items-center gap-2'>
              {!isEditingBoard ? (
                <>
                  <Button
                    variant='outline'
                    size='sm'
                    onClick={handleToggleLock}
                    disabled={!currentBoard}
                  >
                    {currentBoard?.isLocked ? (
                      <>
                        <Lock className='mr-2 h-4 w-4' />
                        잠금
                      </>
                    ) : (
                      <>
                        <Unlock className='mr-2 h-4 w-4' />
                        잠금 해제
                      </>
                    )}
                  </Button>
                  <Button
                    variant='outline'
                    size='sm'
                    onClick={handleStartEditing}
                    disabled={currentBoard?.isLocked}
                  >
                    수정
                  </Button>
                </>
              ) : (
                <>
                  <Button variant='outline' size='sm' onClick={handleCancelEditing}>
                    취소
                  </Button>
                  <Button size='sm' onClick={handleSaveBoard}>
                    <Save className='mr-2 h-4 w-4' />
                    저장
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div className='flex items-center gap-2'>
          <Select value={selectedBoard} onValueChange={setSelectedBoard}>
            <SelectTrigger className='flex-1'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {savedBoards.map((board) => (
                <SelectItem key={board.id} value={board.id}>
                  {board.name} {board.isLocked && '🔒'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isLeader && (
            <>
              <Button variant='outline' size='icon' onClick={handleCreateNewBoard}>
                <Plus className='h-4 w-4' />
              </Button>
              {savedBoards.length > 1 && (
                <Button variant='outline' size='icon' onClick={handleDeleteBoard}>
                  <Trash2 className='h-4 w-4' />
                </Button>
              )}
            </>
          )}
        </div>

        {isEditingBoard && (
          <div className='flex items-center justify-between rounded-lg bg-[#529DCB]/10 p-3'>
            <div className='flex items-center gap-2'>
              <Label className='text-sm text-foreground'>편집 모드</Label>
              <Switch checked={isEditingBoard} onCheckedChange={() => handleCancelEditing()} />
            </div>
            <Button variant='outline' size='sm' onClick={handleResetPositions}>
              <RotateCcw className='mr-2 h-4 w-4' />
              초기화
            </Button>
          </div>
        )}

        <div
          ref={boardRef}
          className='relative aspect-square w-full overflow-hidden rounded-xl border-2 border-border bg-muted'
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          {getBoardBackground(sportType)}
          {displayedPositions.map((position) => (
            <PositionMarker
              key={position.id}
              position={position}
              canEdit={canEditSelectedBoard}
              onMouseDown={handleMouseDown}
            />
          ))}
        </div>

        {isEditingBoard && (
          <p className='text-center text-xs text-muted-foreground'>
            포지션 마커를 드래그하여 위치를 변경하세요
          </p>
        )}
      </CardContent>
    </Card>
  )
}

import { useRef, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { boardBackgrounds, boardTitles } from './boardUtils'

export function TacticalBoardV0({
  boardType,
  positions,
  onPositionChange,
  draggingId,
  onDraggingChange,
}) {
  const boardRef = useRef(null)

  // Drag handlers
  const handleMouseDown = useCallback(
    (id) => {
      onDraggingChange(id)
    },
    [onDraggingChange],
  )

  const handleMouseMove = useCallback(
    (e) => {
      if (!draggingId || !boardRef.current) return

      const rect = boardRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100

      // Clamp values
      const clampedX = Math.max(5, Math.min(95, x))
      const clampedY = Math.max(5, Math.min(95, y))

      onPositionChange(draggingId, clampedX, clampedY)
    },
    [draggingId, onPositionChange],
  )

  const handleMouseUp = useCallback(() => {
    onDraggingChange(null)
  }, [onDraggingChange])

  // Touch handlers for mobile
  const handleTouchMove = useCallback(
    (e) => {
      if (!draggingId || !boardRef.current) return

      const touch = e.touches[0]
      const rect = boardRef.current.getBoundingClientRect()
      const x = ((touch.clientX - rect.left) / rect.width) * 100
      const y = ((touch.clientY - rect.top) / rect.height) * 100

      const clampedX = Math.max(5, Math.min(95, x))
      const clampedY = Math.max(5, Math.min(95, y))

      onPositionChange(draggingId, clampedX, clampedY)
    },
    [draggingId, onPositionChange],
  )

  return (
    <Card className='border-border bg-card lg:col-span-3'>
      <CardHeader>
        <CardTitle className='text-foreground'>{boardTitles[boardType]}</CardTitle>
        <CardDescription>선수 아이콘을 드래그하여 위치를 조정하세요</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          ref={boardRef}
          className='relative aspect-square w-full cursor-crosshair overflow-hidden rounded-xl border border-border'
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          {/* Board Background */}
          {boardBackgrounds[boardType]}

          {/* Players */}
          {positions.map((player) => (
            <div
              key={player.id}
              className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-lg transition-shadow active:cursor-grabbing ${player.color} ${
                draggingId === player.id ? 'scale-110 shadow-xl' : 'hover:scale-105'
              }`}
              style={{
                left: `${player.x}%`,
                top: `${player.y}%`,
              }}
              onMouseDown={() => handleMouseDown(player.id)}
              onTouchStart={() => handleMouseDown(player.id)}
            >
              {player.name}
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className='mt-4 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground'>
          <p>
            <strong className='text-foreground'>사용법:</strong> 선수 아이콘을 드래그하여 원하는
            위치로 이동하세요. 모바일에서는 터치하여 드래그할 수 있습니다. 변경 사항은 저장 버튼을
            눌러야 반영됩니다.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

import { useRef, useCallback, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { boardBackgrounds, boardTitles, calculateFormation } from './boardUtils'

export function TacticalBoard({
  boardType,
  positions,
  onPositionChange,
  draggingId,
  onDraggingChange,
  isReadOnly,
  onPlayerClick,
  isPositionLocked,
}) {
  const boardRef = useRef(null)

  const currentFormation = useMemo(
    () => calculateFormation(positions, boardType),
    [positions, boardType],
  )

  // Drag handlers
  const handleMouseDown = useCallback(
    (id) => {
      if (isReadOnly) return
      if (isPositionLocked) return

      // 축구 모드일 때 GK는 고정 (드래그 방지)
      if (boardType === 'soccer') {
        const player = positions.find((p) => p.id === id)
        if (player?.role === 'GK') return
      }

      onDraggingChange(id)
    },
    [onDraggingChange, isReadOnly, boardType, positions, isPositionLocked],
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
        <div className='flex items-center justify-between'>
          <CardTitle className='text-foreground'>{boardTitles[boardType]}</CardTitle>
          {/* 포메이션 뱃지 표시 */}
          {currentFormation && (
            <div className='rounded-md bg-muted px-3 py-1 font-mono text-lg font-bold tracking-widest text-primary'>
              {currentFormation}
            </div>
          )}
        </div>
        <CardDescription className='-mt-2'>
          선수 아이콘을 드래그하여 위치를 조정하세요
        </CardDescription>
      </CardHeader>
      <CardContent className='-mt-2'>
        <div
          id='tactical-board-inner'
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
              // 1. [부모 래퍼]: 위치(left, top)와 드래그 이벤트를 담당합니다.
              className={`tactic-player absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2 group transition-colors 
                ${isReadOnly ? 'cursor-default' : isPositionLocked ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}`}
              style={{
                left: `${player.x}%`,
                top: `${player.y}%`,
                zIndex: draggingId === player.id ? 50 : 10, // 드래그 중인 말을 맨 위로
              }}
              onMouseDown={() => handleMouseDown(player.id)}
              onTouchStart={() => handleMouseDown(player.id)}
              onClick={(e) => {
                e.stopPropagation()
                onPlayerClick?.(player)
              }}
            >
              {/* 2. [선수 말 (원)]: 크기를 키우고(h-20 w-20), 안에 항상 Role을 표시합니다. */}
              <div
                className={`
        flex h-20 w-20 items-center justify-center rounded-full border-4 border-white 
        shadow-lg transition-transform 
        ${player.color} 
        ${draggingId === player.id ? 'scale-110 shadow-xl' : 'group-hover:scale-105'}
      `}
              >
                <span className='text-lg font-bold text-white drop-shadow-md'>{player.role}</span>
              </div>

              {/* 3. [이름표]: 원 바로 아래에 이름을 표시합니다. (이름이 있을 때만) */}
              {player.name && (
                <span className='mt-1 max-w-[120px] truncate rounded bg-white/60 px-2 py-0.5 text-xs font-medium text-[#256238] backdrop-blur-sm'>
                  {player.name}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Instructions */}
        {!isReadOnly && (
          <div className='mt-4 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground'>
            <p>
              <strong className='text-foreground'>사용법:</strong> 선수 아이콘을 드래그하여 원하는
              위치로 이동하세요. 모바일에서는 터치하여 드래그할 수 있습니다. 변경 사항은 저장 버튼을
              눌러야 반영됩니다.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

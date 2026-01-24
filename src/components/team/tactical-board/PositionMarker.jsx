import { useCallback } from 'react'

export function PositionMarker({ position, canEdit, onMouseDown }) {
  const handleMouseDown = useCallback(
    (e) => {
      e.stopPropagation()
      if (canEdit) {
        onMouseDown(position.id)
      }
    },
    [canEdit, onMouseDown, position.id],
  )

  const handleTouchStart = useCallback(
    (e) => {
      e.stopPropagation()
      if (canEdit) {
        onMouseDown(position.id)
      }
    },
    [canEdit, onMouseDown, position.id],
  )

  return (
    <div
      className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 ${canEdit ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}`}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <div
        className={`flex h-full w-full items-center justify-center rounded-full ${position.color} font-bold text-white shadow-lg transition-transform ${canEdit ? 'hover:scale-110' : ''}`}
      >
        <span className='text-xs'>{position.name}</span>
      </div>
    </div>
  )
}

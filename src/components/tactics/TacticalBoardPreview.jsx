import { Lock } from 'lucide-react'
import { TacticalBoard } from '@/components/tactics/TacticalBoard'

export function TacticalBoardPreview({ tactic, isLocked }) {
  if (isLocked) {
    return (
      <div className='flex h-[400px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-dashed bg-muted/30 text-muted-foreground'>
        <div className='rounded-full bg-muted p-4'>
          <Lock className='h-8 w-8' />
        </div>
        <div className='text-center'>
          <h3 className='text-lg font-semibold'>비공개 전술</h3>
          <p className='text-sm'>해당 팀의 전술은 공개되지 않았습니다.</p>
        </div>
      </div>
    )
  }

  if (!tactic) {
    return (
      <div className='flex h-[400px] w-full items-center justify-center rounded-xl border border-dashed bg-muted/30 text-muted-foreground'>
        <p>등록된 대표 전술이 없습니다.</p>
      </div>
    )
  }

  return (
    <TacticalBoard
      boardType={tactic.boardType || 'soccer'} // Default fallback
      positions={tactic.positions || []}
      isReadOnly={true}
      onPositionChange={() => {}}
      onDraggingChange={() => {}}
    />
  )
}

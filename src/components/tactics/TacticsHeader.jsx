import { Button } from '@/components/ui/button'
import { RotateCcw, Save } from 'lucide-react'

export function TacticsHeader({ onReset, onSave, isSaving }) {
  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div>
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>전술 보드</h1>
        <p className='mt-1 text-muted-foreground'>드래그하여 선수 위치를 배치하세요.</p>
      </div>
      <div className='flex gap-2'>
        <Button variant='outline' size='sm' onClick={onReset}>
          <RotateCcw className='mr-2 h-4 w-4' />
          초기화
        </Button>
        <Button
          size='sm'
          className='bg-primary text-primary-foreground hover:bg-primary/90'
          onClick={onSave}
          disabled={isSaving}
        >
          <Save className='mr-2 h-4 w-4' />
          {isSaving ? '저장 중...' : '저장'}
        </Button>
      </div>
    </div>
  )
}

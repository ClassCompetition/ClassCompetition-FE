import { Button } from '@/components/ui/button'
import { RefreshCw, Save } from 'lucide-react'

export function SettingsStickyFooter({
  lastSaved,
  hasChanges,
  isSaving,
  setHasChanges,
  handleSave,
}) {
  return (
    <div className='fixed bottom-0 left-0 right-0 border-t border-[#E5E7EB] bg-white px-6 py-4'>
      <div className='mx-auto flex max-w-7xl items-center justify-between'>
        <p className='text-sm text-[#6B7280]'>마지막 저장: {lastSaved}</p>
        <div className='flex gap-3'>
          <Button
            variant='ghost'
            className='rounded-xl'
            onClick={() => setHasChanges(false)}
            disabled={!hasChanges}
          >
            취소
          </Button>
          <Button
            className='rounded-xl bg-[#529DCB] text-white hover:bg-[#529DCB]/90'
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
          >
            {isSaving ? (
              <>
                <RefreshCw className='mr-2 h-4 w-4 animate-spin' />
                저장 중...
              </>
            ) : (
              <>
                <Save className='mr-2 h-4 w-4' />
                변경사항 저장
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

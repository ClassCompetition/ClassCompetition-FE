import { Check } from 'lucide-react'

export function JoinSuccessMessage() {
  return (
    <div className='flex flex-col items-center py-8 text-center'>
      <div className='flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
        <Check className='h-8 w-8 text-primary' />
      </div>
      <p className='mt-4 text-lg font-semibold text-foreground'>가입 신청이 완료되었습니다!</p>
      <p className='mt-2 text-sm text-muted-foreground'>팀장이 승인하면 팀에 합류됩니다.</p>
    </div>
  )
}

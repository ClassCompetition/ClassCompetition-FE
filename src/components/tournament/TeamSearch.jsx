import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export function TeamSearch({ value, onChange }) {
  return (
    <div className='relative'>
      <Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
      <Input
        type='search'
        placeholder='팀 검색...'
        className='pl-9'
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

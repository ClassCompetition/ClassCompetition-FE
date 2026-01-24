import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function BasketballApplicationForm({ height, setHeight }) {
  return (
    <div className='space-y-2'>
      <Label>키 (cm) *</Label>
      <Input
        type='number'
        placeholder='예: 180'
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        min={100}
        max={250}
      />
    </div>
  )
}

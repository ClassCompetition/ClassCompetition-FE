import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

export function FootballApplicationForm({ preferredFoot, setPreferredFoot }) {
  return (
    <div className='space-y-2'>
      <Label>주발 *</Label>
      <RadioGroup value={preferredFoot} onValueChange={setPreferredFoot} className='flex gap-4'>
        <div className='flex items-center space-x-2'>
          <RadioGroupItem value='left' id='left' />
          <Label htmlFor='left' className='cursor-pointer'>
            왼발
          </Label>
        </div>
        <div className='flex items-center space-x-2'>
          <RadioGroupItem value='right' id='right' />
          <Label htmlFor='right' className='cursor-pointer'>
            오른발
          </Label>
        </div>
        <div className='flex items-center space-x-2'>
          <RadioGroupItem value='both' id='both' />
          <Label htmlFor='both' className='cursor-pointer'>
            양발
          </Label>
        </div>
      </RadioGroup>
    </div>
  )
}

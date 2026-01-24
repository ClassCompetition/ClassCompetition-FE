import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const tierOptions = [
  'Iron',
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Emerald',
  'Diamond',
  'Master',
  'Grandmaster',
  'Challenger',
]

export function LoLApplicationForm({ tier, setTier, mainChampions, setMainChampions }) {
  return (
    <>
      <div className='space-y-2'>
        <Label>티어 *</Label>
        <Select value={tier} onValueChange={setTier}>
          <SelectTrigger>
            <SelectValue placeholder='현재 티어를 선택하세요' />
          </SelectTrigger>
          <SelectContent>
            {tierOptions.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className='space-y-2'>
        <Label>주 챔피언 *</Label>
        <Input
          placeholder='예: 아리, 제드, 야스오'
          value={mainChampions}
          onChange={(e) => setMainChampions(e.target.value)}
        />
        <p className='text-xs text-muted-foreground'>쉼표로 구분하여 입력하세요.</p>
      </div>
    </>
  )
}

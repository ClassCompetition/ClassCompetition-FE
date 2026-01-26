import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useEffect } from 'react'
import { MOCK_USER_PROFILES } from '@/data/mockData'
import { LoLApplicationForm } from './sport-forms/LoLApplicationForm'
import { FootballApplicationForm } from './sport-forms/FootballApplicationForm'
import { BasketballApplicationForm } from './sport-forms/BasketballApplicationForm'

const positionOptions = {
  lol: ['Top', 'Jungle', 'Mid', 'ADC', 'Support'],
  soccer: ['골키퍼', '수비수', '미드필더', '공격수'],
  futsal: ['골키퍼', '픽소', '알라', '피보'],
  basketball: ['포인트가드', '슈팅가드', '스몰포워드', '파워포워드', '센터'],
}

export function ApplicationForm({
  searchResult,
  selectedPosition,
  setSelectedPosition,
  tier,
  setTier,
  mainChampions,
  setMainChampions,
  preferredFoot,
  setPreferredFoot,
  height,
  setHeight,
  isJoining,
  isFormValid,
  onCancel,
  onSubmit,
}) {
  // [Autofill] 내 프로필 정보 불러오기
  useEffect(() => {
    const userProfile = MOCK_USER_PROFILES[searchResult.sportType]
    if (userProfile) {
      if (userProfile.position) setSelectedPosition(userProfile.position)

      // LOL Specifics
      if (searchResult.sportType === 'lol') {
        if (userProfile.tier) setTier(userProfile.tier)
        if (userProfile.champions) setMainChampions(userProfile.champions)
      }

      // Soccer/Futsal Specifics
      if (['soccer', 'futsal'].includes(searchResult.sportType)) {
        if (userProfile.preferredFoot) setPreferredFoot(userProfile.preferredFoot)
      }

      // Basketball Specifics
      if (searchResult.sportType === 'basketball') {
        if (userProfile.height) setHeight(userProfile.height)
      }
    }
  }, [
    searchResult.sportType,
    setSelectedPosition,
    setTier,
    setMainChampions,
    setPreferredFoot,
    setHeight,
  ])

  return (
    <div className='space-y-4 border-t border-border pt-4'>
      <h4 className='font-semibold text-foreground'>가입 신청서</h4>

      <div className='space-y-2'>
        <Label>희망 포지션 *</Label>
        <Select value={selectedPosition} onValueChange={setSelectedPosition}>
          <SelectTrigger>
            <SelectValue placeholder='포지션을 선택하세요' />
          </SelectTrigger>
          <SelectContent>
            {positionOptions[searchResult.sportType]?.map((pos) => (
              <SelectItem key={pos} value={pos}>
                {pos}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {searchResult.sportType === 'lol' && (
        <LoLApplicationForm
          tier={tier}
          setTier={setTier}
          mainChampions={mainChampions}
          setMainChampions={setMainChampions}
        />
      )}

      {(searchResult.sportType === 'soccer' || searchResult.sportType === 'futsal') && (
        <FootballApplicationForm
          preferredFoot={preferredFoot}
          setPreferredFoot={setPreferredFoot}
        />
      )}

      {searchResult.sportType === 'basketball' && (
        <BasketballApplicationForm height={height} setHeight={setHeight} />
      )}

      <div className='flex gap-2'>
        <Button variant='outline' onClick={onCancel} className='flex-1 bg-transparent'>
          취소
        </Button>
        <Button
          onClick={onSubmit}
          disabled={isJoining || !isFormValid()}
          className='flex-1 bg-primary text-primary-foreground hover:bg-primary/90'
        >
          {isJoining ? '신청 중...' : '가입 신청하기'}
        </Button>
      </div>
    </div>
  )
}

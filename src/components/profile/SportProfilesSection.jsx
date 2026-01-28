import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Edit, Plus, Gamepad2, Target, Loader2, AlertCircle, Upload } from 'lucide-react'
import { useUser } from '@/contexts/UserContext'
import userService from '@/api/userService'
import { apiClient } from '@/api'

import Iron from '@/assets/tiers/Iron.png'
import Bronze from '@/assets/tiers/Bronze.png'
import Silver from '@/assets/tiers/Silver.png'
import Gold from '@/assets/tiers/Gold.png'
import Platinum from '@/assets/tiers/Platinum.png'
import Emerald from '@/assets/tiers/Emerald.png'
import Diamond from '@/assets/tiers/Diamond.png'
import Master from '@/assets/tiers/Master.png'
import GrandMaster from '@/assets/tiers/GrandMaster.png'
import Challenger from '@/assets/tiers/Challenger.png'
import Unranked from '@/assets/tiers/Unranked.png'

const sportTypes = [
  { value: 'general', label: '일반 스포츠', icon: Target },
  { value: 'lol', label: '리그 오브 레전드', icon: Gamepad2 },
]

const TIER_IMAGES = {
  IRON: Iron,
  BRONZE: Bronze,
  SILVER: Silver,
  GOLD: Gold,
  PLATINUM: Platinum,
  EMERALD: Emerald,
  DIAMOND: Diamond,
  MASTER: Master,
  GRANDMASTER: GrandMaster,
  CHALLENGER: Challenger,
  UNRANKED: Unranked,
}

export function SportProfilesSection({
  characterImageUrl,
  onImageUpload,
  uploadingImage,
  sportProfiles: propSportProfiles,
}) {
  const { user, updateSportProfile, updateUser } = useUser()
  const [selectedSport, setSelectedSport] = useState(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({})
  const [isLoadingRiot, setIsLoadingRiot] = useState(false)
  const [riotError, setRiotError] = useState(null)
  const [summonerInput, setSummonerInput] = useState('')

  const sportProfiles = propSportProfiles || user.sportProfiles || { general: null, lol: null }

  // ⭐️ 티어 이름 추출 헬퍼 함수 (예: "PLATINUM I (48LP)" -> "PLATINUM")
  const getTierName = (tierString) => {
    if (!tierString || tierString === 'Unranked') return 'UNRANKED'
    // 공백으로 잘라서 첫 번째 단어(티어명)만 가져옴
    return tierString.split(' ')[0].toUpperCase()
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file && onImageUpload) {
      onImageUpload(file)
    }
  }

  const handleOpenDialog = (sport) => {
    setSelectedSport(sport)
    setRiotError(null)
    const existingProfile = sportProfiles[sport]

    if (existingProfile) {
      setFormData(existingProfile)
    } else {
      if (sport === 'lol') {
        setFormData({
          mainChampions: '',
          mainLane: '',
          lolNickname: '',
          tier: '',
        })
      } else {
        setFormData({ height: '', weight: '', mainHand: '', mainFoot: '', mainPosition: '' })
      }
    }
    setSummonerInput('')
    setIsDialogOpen(true)
  }

  const handleLoadRiotData = async () => {
    if (!summonerInput) {
      alert('소환사 닉네임을 입력해주세요. (예: Hide on bush#KR1)')
      return
    }

    try {
      setIsLoadingRiot(true)
      setRiotError(null)

      const res = await apiClient.post('/riot/summoner', {
        summonerName: summonerInput,
      })

      if (res.data.success) {
        const { name, tier, mainChampions } = res.data.data

        setFormData((prev) => ({
          ...prev,
          lolNickname: name,
          tier: tier,
          mainChampions: mainChampions,
          // 주 라인은 API에서 제공하지 않으므로 기존 값 유지하거나 비움
        }))
      }
    } catch (error) {
      console.error(error)
      setRiotError(error.response?.data?.error || '정보를 불러오는데 실패했습니다.')
    } finally {
      setIsLoadingRiot(false)
    }
  }

  const handleSave = async () => {
    try {
      await updateSportProfile(selectedSport, formData)
      const response = await userService.getProfile()
      if (response.data.success) {
        updateUser(response.data.data)
      }
      setIsDialogOpen(false)
      setFormData({})
      setSelectedSport(null)
    } catch (error) {
      console.error('저장 실패:', error)
      alert('저장에 실패했습니다.')
    }
  }

  const handleCancel = () => {
    setIsDialogOpen(false)
    setFormData({})
    setSelectedSport(null)
    setRiotError(null)
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='text-foreground'>스포츠 프로필</CardTitle>
        <CardDescription>
          종목별 상세 정보를 관리하세요. 팀 참가 신청 시 기본값으로 사용됩니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* 캐릭터 이미지 업로드 (기존 코드 유지) */}
        <div className='mb-6 p-4 rounded-lg border border-border bg-card'>
          <Label className='text-sm font-medium mb-3 block'>캐릭터 이미지</Label>
          <div className='flex items-center gap-4'>
            {characterImageUrl ? (
              <div className='relative w-24 h-24 border-2 border-primary rounded-lg overflow-hidden flex-shrink-0'>
                <img src={characterImageUrl} alt='캐릭터' className='w-full h-full object-cover' />
              </div>
            ) : (
              <div className='w-24 h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center flex-shrink-0 bg-muted/50'>
                <Upload className='h-10 w-10 text-muted-foreground' />
              </div>
            )}
            <div className='flex-1 space-y-2'>
              <input
                type='file'
                accept='image/*'
                onChange={handleFileChange}
                className='hidden'
                id='char-upload'
                disabled={uploadingImage}
              />
              <label htmlFor='char-upload'>
                <Button type='button' variant='outline' size='sm' disabled={uploadingImage} asChild>
                  <span>{uploadingImage ? '업로드 중...' : '이미지 변경'}</span>
                </Button>
              </label>
              <p className='text-xs text-muted-foreground'>
                게임 내 애니메이션 스프라이트로 사용됩니다.
              </p>
            </div>
          </div>
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          {sportTypes.map((sport) => {
            const profile = sportProfiles[sport.value]
            const Icon = sport.icon
            const hasProfile = !!profile

            return (
              <div
                key={sport.value}
                className='rounded-lg border border-border bg-muted/30 p-4 space-y-4'
              >
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-10 w-10 items-center justify-center rounded-full bg-primary/10'>
                      <Icon className='h-5 w-5 text-primary' />
                    </div>
                    <div>
                      <p className='font-medium text-foreground'>{sport.label}</p>
                      <p className='text-xs text-muted-foreground'>
                        {hasProfile ? '프로필 작성 완료' : '프로필 미작성'}
                      </p>
                    </div>
                  </div>
                  <Dialog
                    open={isDialogOpen && selectedSport === sport.value}
                    onOpenChange={setIsDialogOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant={hasProfile ? 'outline' : 'default'}
                        size='sm'
                        onClick={() => handleOpenDialog(sport.value)}
                      >
                        {hasProfile ? (
                          <>
                            <Edit className='mr-1 h-3 w-3' />
                            수정
                          </>
                        ) : (
                          <>
                            <Plus className='mr-1 h-3 w-3' />
                            생성
                          </>
                        )}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className='max-h-[90vh] overflow-y-auto'>
                      <DialogHeader>
                        <DialogTitle>{sport.label} 프로필 설정</DialogTitle>
                        <DialogDescription>상세 정보를 입력하세요.</DialogDescription>
                      </DialogHeader>

                      <div className='space-y-4 py-4'>
                        {/* ⭐️ LoL 프로필 폼 */}
                        {sport.value === 'lol' ? (
                          <>
                            {/* 1. 불러오기 섹션 */}
                            <div className='space-y-2 rounded-md bg-muted/50 p-3 border'>
                              <Label className='text-xs font-semibold'>Riot API 연동</Label>
                              <div className='flex gap-2'>
                                <Input
                                  placeholder='소환사명 + #태그 (예: Faker#KR1)'
                                  value={summonerInput}
                                  onChange={(e) => setSummonerInput(e.target.value)}
                                  className='h-9 text-sm'
                                />
                                <Button
                                  type='button'
                                  onClick={handleLoadRiotData}
                                  disabled={isLoadingRiot}
                                  size='sm'
                                >
                                  {isLoadingRiot ? (
                                    <Loader2 className='h-4 w-4 animate-spin' />
                                  ) : (
                                    '불러오기'
                                  )}
                                </Button>
                              </div>
                              <p className='text-[10px] text-muted-foreground'>
                                * 불러온 데이터는 수정할 수 없습니다.
                              </p>
                              {riotError && (
                                <p className='text-xs text-destructive mt-1'>{riotError}</p>
                              )}
                            </div>

                            {/* 2. 롤 닉네임 (읽기 전용) */}
                            <div className='space-y-2'>
                              <Label>롤 닉네임</Label>
                              <Input
                                value={formData.lolNickname || ''}
                                readOnly
                                className='bg-muted cursor-not-allowed font-medium'
                                placeholder='API 불러오기를 이용해주세요'
                              />
                            </div>

                            {/* 3. 주 라인 (선택 가능 - 라이엇 미제공) */}
                            <div className='space-y-2'>
                              <Label>주 라인</Label>
                              <Select
                                value={formData.mainLane || ''}
                                onValueChange={(value) =>
                                  setFormData({ ...formData, mainLane: value })
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder='라인 선택' />
                                </SelectTrigger>
                                <SelectContent>
                                  {['TOP', 'JGL', 'MID', 'ADC', 'SUP'].map((pos) => (
                                    <SelectItem key={pos} value={pos}>
                                      {pos}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <p className='text-[10px] text-muted-foreground'>
                                * 주 라인은 직접 선택해야 합니다.
                              </p>
                            </div>

                            {/* 4. 주 챔피언 (읽기 전용) */}
                            <div className='space-y-2'>
                              <Label>주 챔피언 (TOP 5)</Label>
                              <Input
                                value={formData.mainChampions || ''}
                                readOnly
                                className='bg-muted cursor-not-allowed'
                                placeholder='API로 자동 입력됩니다'
                              />
                            </div>

                            {/* 5. ⭐️ 티어 표시 (이미지 + 텍스트) */}
                            <div className='space-y-2'>
                              <Label>티어</Label>
                              <div className='flex items-center gap-4 p-3 border rounded-md bg-muted/30 min-h-[80px]'>
                                {formData.tier ? (
                                  <>
                                    <img
                                      src={
                                        TIER_IMAGES[getTierName(formData.tier)] ||
                                        TIER_IMAGES.UNRANKED
                                      }
                                      alt={formData.tier}
                                      className='w-16 h-16 object-contain drop-shadow-sm'
                                    />
                                    <div className='flex flex-col justify-center'>
                                      <span className='font-bold text-lg text-foreground'>
                                        {getTierName(formData.tier)}
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <div className='flex items-center gap-2 text-muted-foreground text-sm'>
                                    <AlertCircle className='h-4 w-4' />
                                    <span>정보가 없습니다. 불러오기를 진행해주세요.</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </>
                        ) : (
                          // 일반 스포츠 폼 (기존 유지)
                          <>
                            <div className='grid grid-cols-2 gap-4'>
                              <div className='space-y-2'>
                                <Label>키 (cm)</Label>
                                <Input
                                  type='number'
                                  value={formData.height || ''}
                                  onChange={(e) =>
                                    setFormData({ ...formData, height: e.target.value })
                                  }
                                />
                              </div>
                              <div className='space-y-2'>
                                <Label>몸무게 (kg)</Label>
                                <Input
                                  type='number'
                                  value={formData.weight || ''}
                                  onChange={(e) =>
                                    setFormData({ ...formData, weight: e.target.value })
                                  }
                                />
                              </div>
                            </div>
                            <div className='space-y-2'>
                              <Label htmlFor='mainHand'>주 손</Label>
                              <Select
                                value={formData.mainHand || ''}
                                onValueChange={(val) => setFormData({ ...formData, mainHand: val })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder='선택' />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value='오른손'>오른손</SelectItem>
                                  <SelectItem value='왼손'>왼손</SelectItem>
                                  <SelectItem value='양손'>양손</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className='space-y-2'>
                              <Label htmlFor='mainFoot'>주 발</Label>
                              <Select
                                value={formData.mainFoot || ''}
                                onValueChange={(val) => setFormData({ ...formData, mainFoot: val })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder='선택' />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value='오른발'>오른발</SelectItem>
                                  <SelectItem value='왼발'>왼발</SelectItem>
                                  <SelectItem value='양발'>양발</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className='space-y-2'>
                              <Label>주 포지션</Label>
                              <Input
                                value={formData.mainPosition || ''}
                                onChange={(e) =>
                                  setFormData({ ...formData, mainPosition: e.target.value })
                                }
                              />
                            </div>
                          </>
                        )}
                      </div>
                      <DialogFooter>
                        <Button variant='outline' onClick={handleCancel}>
                          취소
                        </Button>
                        <Button onClick={handleSave}>저장</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
// import { Badge } from '@/components/ui/badge'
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
import { fetchRiotProfile } from '@/services/riotApi'
import { Alert, AlertDescription } from '@/components/ui/alert'
import userService from '@/api/userService'

const sportTypes = [
  { value: 'general', label: '일반 스포츠', icon: Target },
  { value: 'lol', label: '리그 오브 레전드', icon: Gamepad2 },
]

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
  const [searchNickname, setSearchNickname] = useState('')

  // sportProfiles가 없으면 빈 객체로 처리
  const sportProfiles = propSportProfiles ||
    user.sportProfiles || {
      general: null,
      lol: null,
    }

  // 파일 입력 핸들러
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
      if (sport === 'lol') {
        setSearchNickname(existingProfile.lolNickname || '')
      }
    } else {
      // 초기값 설정
      if (sport === 'lol') {
        setFormData({
          mainChampions: '',
          mainLane: '',
          lolNickname: '',
          tier: '',
        })
        setSearchNickname('')
      } else {
        setFormData({
          height: '',
          weight: '',
          mainHand: '',
          mainFoot: '',
          mainPosition: '',
        })
      }
    }
    setIsDialogOpen(true)
  }

  const handleFetchRiotData = async () => {
    if (!searchNickname.trim()) {
      setRiotError('소환사 닉네임을 입력해주세요.')
      return
    }

    setIsLoadingRiot(true)
    setRiotError(null)

    const result = await fetchRiotProfile(searchNickname)

    if (result.success) {
      setFormData({
        lolNickname: result.data.summonerName,
        mainLane: result.data.mainLane,
        mainChampions: result.data.mainChampions.join(', '),
        tier: result.data.tier,
      })
      setRiotError(null)
    } else {
      setRiotError(result.error)
    }

    setIsLoadingRiot(false)
  }

  const handleSave = async () => {
    try {
      // 1. 프로필 업데이트 요청 (백엔드 저장)
      await updateSportProfile(selectedSport, formData)

      // 2. ⭐️ [핵심] 최신 유저 정보 다시 불러오기
      // 저장이 끝난 후, 백엔드에서 최신 데이터를 가져와야 UI가 갱신됩니다.
      const response = await userService.getProfile() // 또는 getMe()

      if (response.data.success) {
        // 3. ⭐️ 받아온 최신 데이터로 프론트엔드 상태(Context) 즉시 업데이트
        updateUser(response.data.data)
      }

      setIsDialogOpen(false)
      setFormData({})
      setSelectedSport(null)

      // (선택사항) 성공 알림
      // alert('저장되었습니다!')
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
    setSearchNickname('')
  }

  // const getSportIcon = (sportValue) => {
  //   const sport = sportTypes.find((s) => s.value === sportValue)
  //   return sport ? sport.icon : Target
  // }

  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='text-foreground'>스포츠 프로필</CardTitle>
        <CardDescription>
          종목별 상세 정보를 관리하세요. 팀 참가 신청 시 기본값으로 사용됩니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Character Image Upload Section - Single for all sports */}
        <div className='mb-6 p-4 rounded-lg border border-border bg-card'>
          <Label className='text-sm font-medium mb-3 block'>캐릭터 이미지</Label>
          <div className='flex items-center gap-4'>
            {/* Image Preview */}
            {characterImageUrl ? (
              <div className='relative w-24 h-24 border-2 border-primary rounded-lg overflow-hidden flex-shrink-0'>
                <img
                  src={characterImageUrl}
                  alt='캐릭터 이미지'
                  className='w-full h-full object-cover'
                />
              </div>
            ) : (
              <div className='w-24 h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center flex-shrink-0 bg-muted/50'>
                <Upload className='h-10 w-10 text-muted-foreground' />
              </div>
            )}

            {/* Upload Button */}
            <div className='flex-1 space-y-2'>
              <input
                type='file'
                accept='image/*'
                onChange={handleFileChange}
                className='hidden'
                id='character-image-upload'
                disabled={uploadingImage}
              />
              <label htmlFor='character-image-upload' className='block'>
                <Button
                  type='button'
                  variant='outline'
                  size='sm'
                  disabled={uploadingImage}
                  asChild
                  className='w-full sm:w-auto'
                >
                  <span>
                    {uploadingImage ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        업로드 중...
                      </>
                    ) : (
                      <>
                        <Upload className='mr-2 h-4 w-4' />
                        {characterImageUrl ? '이미지 변경' : '이미지 업로드'}
                      </>
                    )}
                  </span>
                </Button>
              </label>
              <p className='text-xs text-muted-foreground'>
                게임 내 애니메이션 스프라이트로 사용됩니다. (권장: 256x256px, 최대 5MB)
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
                {/* Header with icon and title */}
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
                        <DialogTitle>
                          {sport.label} 프로필 {hasProfile ? '수정' : '생성'}
                        </DialogTitle>
                        <DialogDescription>
                          {sport.label} 종목의 상세 정보를 입력하세요. 이 정보는 팀 참가 신청 시
                          기본값으로 사용됩니다.
                        </DialogDescription>
                      </DialogHeader>
                      <div className='space-y-4 py-4'>
                        {sport.value === 'lol' ? (
                          <>
                            <div className='space-y-2'>
                              <Label htmlFor='searchNickname'>소환사 닉네임으로 불러오기</Label>
                              <div className='flex gap-2'>
                                <Input
                                  id='searchNickname'
                                  placeholder='소환사 닉네임 입력'
                                  value={searchNickname}
                                  onChange={(e) => setSearchNickname(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleFetchRiotData()
                                    }
                                  }}
                                  disabled={isLoadingRiot}
                                />
                                <Button
                                  onClick={handleFetchRiotData}
                                  disabled={isLoadingRiot}
                                  type='button'
                                >
                                  {isLoadingRiot ? (
                                    <>
                                      <Loader2 className='mr-1 h-4 w-4 animate-spin' />
                                      검색 중
                                    </>
                                  ) : (
                                    '불러오기'
                                  )}
                                </Button>
                              </div>
                              <p className='text-xs text-muted-foreground'>
                                Riot API에서 자동으로 티어, 주 라인, 주 챔피언 정보를 가져옵니다.
                              </p>
                            </div>

                            {riotError && (
                              <Alert variant='destructive'>
                                <AlertCircle className='h-4 w-4' />
                                <AlertDescription>{riotError}</AlertDescription>
                              </Alert>
                            )}

                            <div className='space-y-2'>
                              <Label htmlFor='lolNickname'>롤 닉네임</Label>
                              <Input
                                id='lolNickname'
                                placeholder='게임 내 닉네임'
                                value={formData.lolNickname || ''}
                                onChange={(e) =>
                                  setFormData({ ...formData, lolNickname: e.target.value })
                                }
                                readOnly
                                className='bg-muted'
                              />
                            </div>
                            <div className='space-y-2'>
                              <Label htmlFor='mainLane'>주 라인</Label>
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
                                  {['Top', 'Jungle', 'Mid', 'ADC', 'Support'].map((pos) => (
                                    <SelectItem key={pos} value={pos}>
                                      {pos}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className='space-y-2'>
                              <Label htmlFor='mainChampions'>주 챔피언 (최대 5개)</Label>
                              <Input
                                id='mainChampions'
                                placeholder='예: 아리, 제드, 신드라, 오리아나, 르블랑'
                                value={formData.mainChampions || ''}
                                onChange={(e) =>
                                  setFormData({ ...formData, mainChampions: e.target.value })
                                }
                                readOnly
                                className='bg-muted'
                              />
                            </div>
                            <div className='space-y-2'>
                              <Label htmlFor='tier'>티어</Label>
                              <Input
                                id='tier'
                                placeholder='티어'
                                value={formData.tier || ''}
                                readOnly
                                className='bg-muted'
                              />
                            </div>
                          </>
                        ) : (
                          <>
                            <div className='grid grid-cols-2 gap-4'>
                              <div className='space-y-2'>
                                <Label htmlFor='height'>키 (cm)</Label>
                                <Input
                                  id='height'
                                  type='number'
                                  placeholder='170'
                                  value={formData.height || ''}
                                  onChange={(e) =>
                                    setFormData({ ...formData, height: e.target.value })
                                  }
                                />
                              </div>
                              <div className='space-y-2'>
                                <Label htmlFor='weight'>몸무게 (kg)</Label>
                                <Input
                                  id='weight'
                                  type='number'
                                  placeholder='65'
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
                                onValueChange={(value) =>
                                  setFormData({ ...formData, mainHand: value })
                                }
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
                                onValueChange={(value) =>
                                  setFormData({ ...formData, mainFoot: value })
                                }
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
                              <Label htmlFor='mainPosition'>주 포지션</Label>
                              <Input
                                id='mainPosition'
                                placeholder='예: 축구 - 공격, 풋살 - 공격, 농구 - 포워드'
                                value={formData.mainPosition || ''}
                                onChange={(e) =>
                                  setFormData({ ...formData, mainPosition: e.target.value })
                                }
                              />
                              <p className='text-xs text-muted-foreground'>
                                종목과 포지션을 함께 입력해주세요 (예: 축구 - 공격)
                              </p>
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

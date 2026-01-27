import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  ArrowLeft,
  Crown,
  Edit,
  Trophy,
  Users,
  Target,
  TrendingUp,
  Medal,
  LogOut,
} from 'lucide-react'
import { useUser } from '@/contexts/UserContext'
import { SportProfilesSection } from '@/components/profile/SportProfilesSection'
import { apiClient, predictionService, userService } from '@/api'

export default function Profile() {
  const navigate = useNavigate()
  const { user, updateUser, logout } = useUser()

  // API State
  const [predictions, setPredictions] = useState([])
  const [stats, setStats] = useState({ totalPredictions: 0, correctPredictions: 0 })
  const [teams, setTeams] = useState([])
  const [tournamentHistory, setTournamentHistory] = useState([])
  const [loading, setLoading] = useState(true)

  // UI State
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    nickname: user?.nickname || '',
    department: user?.department || '',
  })
  const [uploadingImage, setUploadingImage] = useState(false)
  const [characterImageUrl, setCharacterImageUrl] = useState(null)

  // ⭐️ [추가] 유저 정보가 없으면 로딩 표시 (user.name 등 참조 에러 방지)
  if (!user) {
    return <div className="p-8 text-center">사용자 정보를 확인 중입니다...</div>
  }

  // Fetch profile data
  useEffect(() => {
    const fetchProfileData = async () => {
      if (!user) return

      try {
        setLoading(true)

        // Fetch user predictions
        const predRes = await predictionService.getUserPredictions(user.id)
        const userPredictions = predRes.data.data || []
        setPredictions(userPredictions.slice(0, 5)) // Last 5

        // Calculate stats
        const total = userPredictions.length
        const correct = userPredictions.filter((p) => p.isCorrect).length
        setStats({ totalPredictions: total, correctPredictions: correct })

        // TODO: Fetch teams when API is available
        // const teamsRes = await userService.getUserTeams()
        // setTeams(teamsRes.data.data)
      } catch (error) {
        console.error('Failed to load profile data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfileData()
  }, [user])

  const predictionRate =
    stats.totalPredictions > 0
      ? Math.round((stats.correctPredictions / stats.totalPredictions) * 100)
      : 0

  const handleSaveProfile = async () => {
    try {
      await userService.updateProfile(editForm)
      updateUser(editForm)
      setIsEditing(false)
      alert('프로필이 저장되었습니다!')
    } catch (error) {
      console.error('Profile update failed:', error)
      alert('프로필 저장에 실패했습니다.')
    }
  }

  const handleLogout = () => {
    logout()
  }

  // 캐릭터 이미지 업로드 함수
  const handleImageUpload = async (file) => {
    if (!file) return

    // 파일 크기 체크 (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('파일 크기는 5MB 이하여야 합니다.')
      return
    }

    // 이미지 파일 체크
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능합니다.')
      return
    }

    setUploadingImage(true)

    try {
      const formData = new FormData()
      formData.append('image', file)

      // Step 1: 이미지 업로드 (Proxy will handle /api -> localhost:3000)
      // uploadRouter.js가 /image 경로를 사용하므로 /upload/image 호출
      const uploadResponse = await apiClient.post('/upload/image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      // 응답 구조 확인 필요: 보통 response.data.data.url 또는 response.data.url
      const imageUrl = uploadResponse.data.data?.url || uploadResponse.data.url

      if (!imageUrl) throw new Error('Image URL not found in response')

      // Step 2: 프로필 업데이트
      await userService.updateProfile({ characterImageUrl: imageUrl })

      // UserContext 업데이트
      updateUser({ characterImageUrl: imageUrl })

      alert('캐릭터 이미지가 업로드되었습니다!')
    } catch (error) {
      console.error('Upload failed:', error)
      const message =
        error.response?.data?.error?.message || '업로드에 실패했습니다. 다시 시도해주세요.'
      alert(message)
    } finally {
      setUploadingImage(false)
    }
  }

  return (
    <div className='space-y-6'>
      {/* Back Button */}
      <Link
        to='/dashboard'
        className='inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <ArrowLeft className='h-4 w-4' />
        대시보드
      </Link>

      {/* Profile Header */}
      <Card className='border-border bg-card'>
        <CardContent className='pt-6'>
          <div className='flex flex-col items-center gap-6 sm:flex-row sm:items-start'>
            {/* User Info */}
            <div className='flex-1 text-center sm:text-left'>
              <div className='flex flex-col items-center gap-2 sm:flex-row'>
                <h1 className='text-2xl font-bold text-foreground'>{user.name}</h1>
                <Badge variant='outline' className='text-muted-foreground'>
                  @{user.nickname}
                </Badge>
              </div>
              <p className='mt-1 text-muted-foreground'>{user.email}</p>
              <p className='text-sm text-muted-foreground'>{user.department}</p>
            </div>

            <div className='flex flex-col gap-5'>
              {/* Edit Button */}
              <Dialog open={isEditing} onOpenChange={setIsEditing}>
                <DialogTrigger asChild>
                  <Button variant='outline' size='sm'>
                    <Edit className='mr-2 h-4 w-4' />
                    프로필 수정
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>프로필 수정</DialogTitle>
                    <DialogDescription>프로필 정보를 수정하세요.</DialogDescription>
                  </DialogHeader>
                  <div className='space-y-4 py-4'>
                    <div className='space-y-2'>
                      <Label htmlFor='nickname'>닉네임</Label>
                      <Input
                        id='nickname'
                        value={editForm.nickname}
                        onChange={(e) => setEditForm({ ...editForm, nickname: e.target.value })}
                      />
                    </div>
                    <div className='space-y-2'>
                      <Label htmlFor='department'>소속</Label>
                      <Input
                        id='department'
                        value={editForm.department}
                        onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant='outline' onClick={() => setIsEditing(false)}>
                      취소
                    </Button>
                    <Button onClick={handleSaveProfile}>저장</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Logout Section */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant='destructive' className='w-full sm:w-auto'>
                    <LogOut className='mr-2 h-4 w-4' />
                    로그아웃
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>로그아웃 하시겠습니까?</AlertDialogTitle>
                    <AlertDialogDescription>
                      현재 세션에서 로그아웃됩니다. 다시 로그인하여 서비스를 이용하실 수 있습니다.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>취소</AlertDialogCancel>
                    <AlertDialogAction onClick={handleLogout}>로그아웃</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <Card className='border-border bg-card'>
          <CardContent className='pt-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-muted-foreground'>보유 포인트</p>
                <p className='text-2xl font-bold text-primary'>
                  {(user?.points || 0).toLocaleString()} P
                </p>
              </div>
              <div className='flex h-10 w-10 items-center justify-center rounded-full bg-primary/10'>
                <Trophy className='h-5 w-5 text-primary' />
              </div>
            </div>
          </CardContent>
        </Card>
        <Link to='/dashboard/teams' className='block'>
          <Card className='border-border bg-card hover:bg-muted/50 transition-colors cursor-pointer'>
            <CardContent className='pt-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-muted-foreground'>소속 팀</p>
                  <p className='text-2xl font-bold text-foreground'>{teams.length}개</p>
                </div>
                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#71BF50]/10'>
                  <Users className='h-5 w-5 text-[#71BF50]' />
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Card className='border-border bg-card'>
          <CardContent className='pt-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-muted-foreground'>총 예측</p>
                <p className='text-2xl font-bold text-foreground'>{stats.totalPredictions}회</p>
              </div>
              <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#ECA063]/10'>
                <Target className='h-5 w-5 text-[#ECA063]' />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className='border-border bg-card'>
          <CardContent className='pt-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-muted-foreground'>적중률</p>
                <p className='text-2xl font-bold text-foreground'>{predictionRate}%</p>
              </div>
              <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#F3CC4F]/10'>
                <TrendingUp className='h-5 w-5 text-[#D46934]' />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue='teams' className='space-y-6'>
        <TabsList className='bg-muted my-2 gap-2 px-3 py-5 h-12 -mb-1'>
          <TabsTrigger
            className='h-7 bg-white border border-[#529DCB] ring-0 shadow-none data-[state=active]:bg-[#529DCB] data-[state=active]:text-white data-[state=active]:shadow-none'
            value='teams'
          >
            소속 팀
          </TabsTrigger>
          <TabsTrigger
            className='h-7 bg-white border border-[#529DCB] ring-0 shadow-none data-[state=active]:bg-[#529DCB] data-[state=active]:text-white data-[state=active]:shadow-none'
            value='history'
          >
            대회 기록
          </TabsTrigger>
          <TabsTrigger
            className='h-7 bg-white border border-[#529DCB] ring-0 shadow-none data-[state=active]:bg-[#529DCB] data-[state=active]:text-white data-[state=active]:shadow-none'
            value='predictions'
          >
            예측 기록
          </TabsTrigger>
        </TabsList>

        {/* Teams Tab */}
        <TabsContent value='teams'>
          <div className='grid gap-4 sm:grid-cols-2'>
            {teams.length > 0 ? (
              teams.map((team) => (
                <Link key={team.id} to={`/dashboard/teams/${team.id}`}>
                  <Card className='border-border bg-card transition-colors hover:border-primary/50'>
                    <CardContent className='flex items-center gap-4 pt-6'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
                        <Users className='h-6 w-6 text-primary' />
                      </div>
                      <div className='flex-1'>
                        <div className='flex items-center gap-2'>
                          <h3 className='font-semibold text-foreground'>{team.name}</h3>
                          {team.role === 'leader' && <Crown className='h-4 w-4 text-[#F3CC4F]' />}
                        </div>
                        <div className='flex items-center gap-2'>
                          <Badge variant='secondary'>{team.sport}</Badge>
                          <span className='text-xs text-muted-foreground'>
                            {team.role === 'leader' ? '팀장' : '팀원'}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className='col-span-2 py-8 text-center text-muted-foreground'>
                소속된 팀이 없습니다.
              </div>
            )}
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value='history'>
          <Card className='border-border bg-card'>
            <CardHeader>
              <CardTitle className='text-foreground'>대회 참가 기록</CardTitle>
              <CardDescription>참가한 대회 및 성적</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                {tournamentHistory.length > 0 ? (
                  tournamentHistory.map((tournament) => (
                    <div
                      key={tournament.id}
                      className='flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4'
                    >
                      <div className='flex items-center gap-4'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-primary/10'>
                          <Medal className='h-5 w-5 text-primary' />
                        </div>
                        <div>
                          <p className='font-medium text-foreground'>{tournament.name}</p>
                          <p className='text-sm text-muted-foreground'>{tournament.team}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          tournament.result === '우승'
                            ? 'bg-[#F3CC4F] text-[#1a1a2e]'
                            : tournament.result === '준우승'
                              ? 'bg-gray-300 text-gray-800'
                              : 'bg-[#D46934]/10 text-[#D46934]'
                        }
                      >
                        {tournament.result}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className='py-8 text-center text-muted-foreground'>
                    참가한 대회 기록이 없습니다.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value='predictions'>
          <Card className='border-border bg-card'>
            <CardHeader>
              <CardTitle className='text-foreground'>최근 예측 기록</CardTitle>
              <CardDescription>
                적중: {stats.correctPredictions}회 / 총 {stats.totalPredictions}회
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className='space-y-3'>
                {predictions.length > 0 ? (
                  predictions.map((pred, index) => (
                    <div
                      key={index}
                      className='flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4'
                    >
                      <div>
                        <p className='font-medium text-foreground'>
                          {pred.matchName || '경기 정보 없음'}
                        </p>
                        <p className='text-sm text-muted-foreground'>예측: {pred.predictedTeam}</p>
                      </div>
                      <div className='flex items-center gap-3'>
                        <Badge
                          variant={pred.isCorrect ? 'default' : 'destructive'}
                          className={pred.isCorrect ? 'bg-[#71BF50]/10 text-[#71BF50]' : ''}
                        >
                          {pred.isCorrect ? '적중' : '실패'}
                        </Badge>
                        <span
                          className={`font-bold ${
                            pred.pointsEarned > 0 ? 'text-[#71BF50]' : 'text-destructive'
                          }`}
                        >
                          {pred.pointsEarned > 0 ? '+' : ''}
                          {pred.pointsEarned || 0}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className='py-8 text-center text-muted-foreground'>
                    예측 기록이 없습니다.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Sport Profiles Section */}
      <SportProfilesSection
        characterImageUrl={user?.characterImageUrl || user?.avatarUrl || null}
        onImageUpload={handleImageUpload}
        uploadingImage={uploadingImage}
        sportProfiles={user?.sportProfiles || {}}
      />
    </div>
  )
}

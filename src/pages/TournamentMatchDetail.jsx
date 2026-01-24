import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import {
  ArrowLeft,
  Trophy,
  Calendar,
  MapPin,
  Clock,
  Coins,
  TrendingUp,
  Users,
  Gamepad2,
} from 'lucide-react'

const matchData = {
  id: 'qf3',
  tournament: '2026 학과 대항전',
  round: '8강',
  date: '2026.01.25',
  time: '14:00',
  location: '학생회관 게임룸',
  sport: 'LoL',
  teamA: {
    name: '기계 Wolves',
    record: '6승 2패',
    recentForm: ['W', 'W', 'L', 'W', 'W'],
    players: [
      { position: 'Top', name: '정민호', champion: 'Gnar' },
      { position: 'Jungle', name: '김태준', champion: 'Lee Sin' },
      { position: 'Mid', name: '이서윤', champion: 'Ahri' },
      { position: 'ADC', name: '박지훈', champion: 'Jinx' },
      { position: 'Support', name: '최예린', champion: 'Thresh' },
    ],
  },
  teamB: {
    name: '경영 Lions',
    record: '5승 3패',
    recentForm: ['W', 'L', 'W', 'W', 'L'],
    players: [
      { position: 'Top', name: '한승우', champion: 'Camille' },
      { position: 'Jungle', name: '오민지', champion: 'Elise' },
      { position: 'Mid', name: '윤하늘', champion: 'Zed' },
      { position: 'ADC', name: '강민서', champion: "Kai'Sa" },
      { position: 'Support', name: '임소영', champion: 'Lulu' },
    ],
  },
  predictions: {
    teamA: 58,
    teamB: 42,
    totalVotes: 127,
    totalPoints: 15400,
  },
  userPrediction: null,
  userPoints: 1500,
  status: 'upcoming',
}

export default function TournamentMatchDetail() {
  // const { matchId } = useParams() // TODO: 경기 데이터를 matchId로 가져오기
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [betAmount, setBetAmount] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async () => {
    if (!selectedTeam || !betAmount) return

    setIsSubmitting(true)
    console.log('Submitting prediction:', {
      team: selectedTeam === 'A' ? matchData.teamA.name : matchData.teamB.name,
      amount: betAmount,
    })

    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    setIsSubmitting(false)
  }

  const maxBet = Math.min(matchData.userPoints, 500)

  return (
    <div className='mx-auto max-w-4xl space-y-6'>
      <Link
        to='/dashboard/tournaments/1'
        className='inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <ArrowLeft className='h-4 w-4' />
        대진표로 돌아가기
      </Link>

      <Card className='border-border bg-card'>
        <CardContent className='pt-6'>
          <div className='text-center'>
            <Badge variant='outline' className='mb-2'>
              {matchData.tournament} - {matchData.round}
            </Badge>

            <div className='mt-6 flex items-center justify-center gap-6 sm:gap-12'>
              <div className='flex-1 text-center'>
                <div className='mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 sm:h-24 sm:w-24'>
                  <Gamepad2 className='h-10 w-10 text-primary sm:h-12 sm:w-12' />
                </div>
                <h2 className='mt-3 text-lg font-bold text-foreground sm:text-xl'>
                  {matchData.teamA.name}
                </h2>
                <p className='text-sm text-muted-foreground'>{matchData.teamA.record}</p>
              </div>

              <div className='flex flex-col items-center'>
                <span className='text-2xl font-bold text-muted-foreground sm:text-3xl'>VS</span>
              </div>

              <div className='flex-1 text-center'>
                <div className='mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 sm:h-24 sm:w-24'>
                  <Trophy className='h-10 w-10 text-accent sm:h-12 sm:w-12' />
                </div>
                <h2 className='mt-3 text-lg font-bold text-foreground sm:text-xl'>
                  {matchData.teamB.name}
                </h2>
                <p className='text-sm text-muted-foreground'>{matchData.teamB.record}</p>
              </div>
            </div>

            <div className='mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground'>
              <span className='flex items-center gap-1'>
                <Calendar className='h-4 w-4' />
                {matchData.date}
              </span>
              <span className='flex items-center gap-1'>
                <Clock className='h-4 w-4' />
                {matchData.time}
              </span>
              <span className='flex items-center gap-1'>
                <MapPin className='h-4 w-4' />
                {matchData.location}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='border-border bg-card'>
        <CardHeader>
          <CardTitle className='flex items-center gap-2 text-foreground'>
            <TrendingUp className='h-5 w-5 text-primary' />
            현재 예측 현황
          </CardTitle>
          <CardDescription>
            {matchData.predictions.totalVotes}명 참여 | 총{' '}
            {matchData.predictions.totalPoints.toLocaleString()} P 베팅
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            <div className='flex items-center justify-between text-sm'>
              <span className='font-medium text-foreground'>{matchData.teamA.name}</span>
              <span className='text-primary'>{matchData.predictions.teamA}%</span>
            </div>
            <div className='relative h-4 overflow-hidden rounded-full bg-muted'>
              <div
                className='absolute left-0 top-0 h-full bg-primary transition-all'
                style={{ width: `${matchData.predictions.teamA}%` }}
              />
              <div
                className='absolute right-0 top-0 h-full bg-accent transition-all'
                style={{ width: `${matchData.predictions.teamB}%` }}
              />
            </div>
            <div className='flex items-center justify-between text-sm'>
              <span className='font-medium text-foreground'>{matchData.teamB.name}</span>
              <span className='text-accent'>{matchData.predictions.teamB}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className='grid gap-6 lg:grid-cols-2'>
        <Card className='border-border bg-card'>
          <CardHeader>
            <CardTitle className='text-foreground'>
              <Users className='mr-2 inline h-5 w-5' />팀 라인업
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-6'>
            <div>
              <h4 className='mb-3 font-semibold text-primary'>{matchData.teamA.name}</h4>
              <div className='space-y-2'>
                {matchData.teamA.players.map((player) => (
                  <div
                    key={player.position}
                    className='flex items-center justify-between rounded bg-muted/50 px-3 py-2 text-sm'
                  >
                    <div className='flex items-center gap-2'>
                      <Badge variant='outline' className='w-16 justify-center'>
                        {player.position}
                      </Badge>
                      <span className='text-foreground'>{player.name}</span>
                    </div>
                    <span className='text-muted-foreground'>{player.champion}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className='mb-3 font-semibold text-accent'>{matchData.teamB.name}</h4>
              <div className='space-y-2'>
                {matchData.teamB.players.map((player) => (
                  <div
                    key={player.position}
                    className='flex items-center justify-between rounded bg-muted/50 px-3 py-2 text-sm'
                  >
                    <div className='flex items-center gap-2'>
                      <Badge variant='outline' className='w-16 justify-center'>
                        {player.position}
                      </Badge>
                      <span className='text-foreground'>{player.name}</span>
                    </div>
                    <span className='text-muted-foreground'>{player.champion}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className='border-border bg-card'>
          <CardHeader>
            <CardTitle className='flex items-center gap-2 text-foreground'>
              <Coins className='h-5 w-5 text-primary' />
              승부 예측
            </CardTitle>
            <CardDescription>
              보유 포인트: {matchData.userPoints.toLocaleString()} P
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className='py-8 text-center'>
                <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
                  <Trophy className='h-8 w-8 text-primary' />
                </div>
                <p className='mt-4 text-lg font-semibold text-foreground'>예측이 등록되었습니다!</p>
                <p className='mt-2 text-sm text-muted-foreground'>
                  {selectedTeam === 'A' ? matchData.teamA.name : matchData.teamB.name}에{' '}
                  {parseInt(betAmount).toLocaleString()} P 베팅
                </p>
              </div>
            ) : (
              <div className='space-y-6'>
                <div className='space-y-3'>
                  <Label>승리 팀 선택</Label>
                  <div className='grid grid-cols-2 gap-3'>
                    <button
                      type='button'
                      onClick={() => setSelectedTeam('A')}
                      className={cn(
                        'rounded-lg border p-4 text-center transition-all',
                        selectedTeam === 'A'
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50',
                      )}
                    >
                      <p className='font-semibold text-foreground'>{matchData.teamA.name}</p>
                      <p className='mt-1 text-sm text-muted-foreground'>
                        예상 배당 x{(100 / matchData.predictions.teamA).toFixed(2)}
                      </p>
                    </button>
                    <button
                      type='button'
                      onClick={() => setSelectedTeam('B')}
                      className={cn(
                        'rounded-lg border p-4 text-center transition-all',
                        selectedTeam === 'B'
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50',
                      )}
                    >
                      <p className='font-semibold text-foreground'>{matchData.teamB.name}</p>
                      <p className='mt-1 text-sm text-muted-foreground'>
                        예상 배당 x{(100 / matchData.predictions.teamB).toFixed(2)}
                      </p>
                    </button>
                  </div>
                </div>

                <div className='space-y-3'>
                  <Label htmlFor='betAmount'>베팅 포인트</Label>
                  <Input
                    id='betAmount'
                    type='number'
                    min='10'
                    max={maxBet}
                    step='10'
                    placeholder='최소 10P'
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                  />
                  <div className='flex gap-2'>
                    {[50, 100, 200, 500].map((amount) => (
                      <Button
                        key={amount}
                        type='button'
                        variant='outline'
                        size='sm'
                        disabled={amount > matchData.userPoints}
                        onClick={() => setBetAmount(amount.toString())}
                      >
                        {amount}P
                      </Button>
                    ))}
                  </div>
                  <p className='text-xs text-muted-foreground'>
                    최대 베팅: {maxBet.toLocaleString()} P (보유 포인트 또는 500P 중 작은 값)
                  </p>
                </div>

                {selectedTeam && betAmount && (
                  <div className='rounded-lg bg-muted/50 p-4'>
                    <p className='text-sm text-muted-foreground'>예상 수익</p>
                    <p className='text-2xl font-bold text-primary'>
                      +
                      {Math.floor(
                        parseInt(betAmount) *
                          (100 /
                            (selectedTeam === 'A'
                              ? matchData.predictions.teamA
                              : matchData.predictions.teamB)),
                      ).toLocaleString()}{' '}
                      P
                    </p>
                    <p className='mt-1 text-xs text-muted-foreground'>
                      (예측 성공 시, 최종 배당률에 따라 변동 가능)
                    </p>
                  </div>
                )}

                <Button
                  onClick={handleSubmit}
                  disabled={!selectedTeam || !betAmount || isSubmitting}
                  className='w-full bg-primary text-primary-foreground hover:bg-primary/90'
                >
                  {isSubmitting ? '제출 중...' : '예측 제출'}
                </Button>

                <p className='text-center text-xs text-muted-foreground'>
                  경기 시작 전까지 예측을 수정할 수 있습니다.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

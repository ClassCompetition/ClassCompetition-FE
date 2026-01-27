import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Coins, Calendar, Swords, CheckCircle2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { PredictionSuccess } from '@/components/match/PredictionSuccess'
import { useUser } from '@/contexts/UserContext'
import { tournamentService, predictionService } from '@/api'

export default function PredictionsPage() {
  const { user } = useUser()

  // Data state
  const [matches, setMatches] = useState([])
  const [userPredictions, setUserPredictions] = useState([])
  const [matchStats, setMatchStats] = useState({}) // { matchId: { teamAPercent, teamBPercent, totalBets } }
  const [loading, setLoading] = useState(true)

  // UI state
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [betAmount, setBetAmount] = useState('')
  const [selectedTeam, setSelectedTeam] = useState(null) // 'A' or 'B'
  const [submitted, setSubmitted] = useState(false)

  // Fetch matches and predictions
  useEffect(() => {
    const fetchMatches = async () => {
      if (!user) return

      try {
        setLoading(true)

        // Get ongoing tournaments
        const tourRes = await tournamentService.getAllTournaments({ status: 'ONGOING' })
        const tournaments = tourRes.data.data || []

        // Extract all matches from tournament brackets
        const allMatches = []
        for (const tournament of tournaments) {
          try {
            const bracketRes = await tournamentService.getBracket(tournament.id)
            const bracket = bracketRes.data.data || []

            // Flatten all matches from all rounds
            for (const round of bracket) {
              for (const match of round.matches || []) {
                allMatches.push({
                  ...match,
                  tournamentName: tournament.name,
                  tournamentId: tournament.id,
                  sport: tournament.sport,
                })
              }
            }
          } catch (error) {
            console.error(`Failed to fetch bracket for tournament ${tournament.id}:`, error)
          }
        }

        setMatches(allMatches)

        // Fetch user's predictions
        const predRes = await predictionService.getUserPredictions(user.id)
        setUserPredictions(predRes.data.data || [])

        // Fetch match statistics for each match
        const statsMap = {}
        for (const match of allMatches) {
          try {
            const statsRes = await predictionService.getMatchPredictions(match.id)
            const predictions = statsRes.data.data || []

            if (predictions.length > 0) {
              const teamACount = predictions.filter(
                (p) => p.predictedTeamId === match.teamAId,
              ).length
              const teamBCount = predictions.filter(
                (p) => p.predictedTeamId === match.teamBId,
              ).length
              const total = predictions.length

              statsMap[match.id] = {
                teamAPercent: total > 0 ? Math.round((teamACount / total) * 100) : 50,
                teamBPercent: total > 0 ? Math.round((teamBCount / total) * 100) : 50,
                totalBets: total,
              }
            } else {
              statsMap[match.id] = { teamAPercent: 50, teamBPercent: 50, totalBets: 0 }
            }
          } catch {
            statsMap[match.id] = { teamAPercent: 50, teamBPercent: 50, totalBets: 0 }
          }
        }

        setMatchStats(statsMap)
      } catch (error) {
        console.error('Failed to fetch matches:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, [user])

  const handleOpenBetting = (match) => {
    // Check if betting is possible
    const userPrediction = userPredictions.find((p) => p.matchId === match.id)
    if (match.status === 'COMPLETED' || userPrediction) return

    setSelectedMatch(match)
    setSelectedTeam(null)
    setBetAmount('')
    setSubmitted(false)
  }

  const handlePlaceBet = async () => {
    if (!selectedMatch || !selectedTeam || !betAmount) return

    try {
      const predictedTeamId = selectedTeam === 'A' ? selectedMatch.teamAId : selectedMatch.teamBId

      await predictionService.createPrediction({
        matchId: selectedMatch.id,
        predictedTeamId,
        points: Number(betAmount),
      })

      // Refresh predictions
      const predRes = await predictionService.getUserPredictions(user.id)
      setUserPredictions(predRes.data.data || [])

      // Refresh match stats
      const statsRes = await predictionService.getMatchPredictions(selectedMatch.id)
      const predictions = statsRes.data.data || []
      const teamACount = predictions.filter(
        (p) => p.predictedTeamId === selectedMatch.teamAId,
      ).length
      const teamBCount = predictions.filter(
        (p) => p.predictedTeamId === selectedMatch.teamBId,
      ).length
      const total = predictions.length

      setMatchStats((prev) => ({
        ...prev,
        [selectedMatch.id]: {
          teamAPercent: total > 0 ? Math.round((teamACount / total) * 100) : 50,
          teamBPercent: total > 0 ? Math.round((teamBCount / total) * 100) : 50,
          totalBets: total,
        },
      }))

      setSubmitted(true)
    } catch (error) {
      console.error('Prediction failed:', error)
      alert('예측 제출에 실패했습니다: ' + (error.response?.data?.error?.message || error.message))
    }
  }

  // 경기 상태 판별 함수
  const getMatchState = (match) => {
    const userPrediction = userPredictions.find((p) => p.matchId === match.id)

    if (match.status === 'COMPLETED') return 'COMPLETED'
    if (userPrediction) return 'BET_PLACED'
    // TODO: Check if betting is closed based on match start time
    return 'OPEN'
  }

  // 사용자가 베팅한 팀 이름 가져오기
  const getBetTeamName = (match) => {
    const userPrediction = userPredictions.find((p) => p.matchId === match.id)
    if (!userPrediction) return ''
    return userPrediction.predictedTeamId === match.teamAId ? match.teamA?.name : match.teamB?.name
  }

  // 사용자 예측 정보 가져오기
  const getUserPrediction = (matchId) => {
    return userPredictions.find((p) => p.matchId === matchId)
  }

  if (loading) {
    return <div className='p-8 text-center'>경기 목록을 불러오는 중...</div>
  }

  return (
    <div className='space-y-6 animate-in fade-in duration-500'>
      {/* 1. 헤더 & 내 포인트 현황 */}
      <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
        <div>
          <h1 className='text-3xl font-bold flex items-center gap-2'>
            <Swords className='w-8 h-8 text-primary' /> 승부예측
          </h1>
          <p className='text-muted-foreground'>
            진행 중인 경기에 포인트를 걸고 승리를 예측해보세요!
          </p>
        </div>

        <Card className='bg-primary/10 border-primary/20 min-w-[200px]'>
          <CardContent className='p-4 flex items-center justify-between'>
            <span className='font-semibold text-primary-foreground/80 text-sm'>내 보유 포인트</span>
            <div className='flex items-center gap-2 font-bold text-xl text-primary'>
              <Coins className='w-5 h-5 fill-current' />
              {(user?.points || 0).toLocaleString()} P
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2. 경기 목록 리스트 */}
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {matches.length > 0 ? (
          matches.map((match) => {
            const matchState = getMatchState(match)
            const isCompleted = matchState === 'COMPLETED'
            const userPrediction = getUserPrediction(match.id)
            const stats = matchStats[match.id] || {
              teamAPercent: 50,
              teamBPercent: 50,
              totalBets: 0,
            }

            // 승자 확인 (bracket data에 winnerId가 있다고 가정)
            const winnerId = match.winnerId

            // 배당률 (가상 계산: 100 / 퍼센트)
            const ratioA = stats.teamAPercent > 0 ? (100 / stats.teamAPercent).toFixed(2) : '2.00'
            const ratioB = stats.teamBPercent > 0 ? (100 / stats.teamBPercent).toFixed(2) : '2.00'

            return (
              <Card
                key={match.id}
                className={`relative overflow-hidden transition-all hover:shadow-lg border-2 ${
                  matchState === 'OPEN'
                    ? 'cursor-pointer hover:border-primary/50'
                    : 'cursor-default'
                } ${isCompleted ? 'bg-muted/30' : ''}`}
                onClick={() => handleOpenBetting(match)}
              >
                <CardHeader className='pb-2'>
                  <div className='flex justify-between items-start mb-2'>
                    <Badge variant='outline'>{match.sport}</Badge>
                    <span className='text-xs text-muted-foreground flex items-center gap-1'>
                      <Calendar className='w-3 h-3' /> {new Date(match.date).toLocaleDateString()}
                    </span>
                  </div>
                  <CardTitle className='text-sm font-medium text-muted-foreground'>
                    {match.tournamentName}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  {/* VS UI */}
                  <div className='flex items-center justify-between gap-2 my-2'>
                    {/* Team A */}
                    <div
                      className={`text-center flex-1 p-3 rounded-lg transition-all ${
                        isCompleted && winnerId === match.teamAId
                          ? 'border-2 border-primary bg-primary/10'
                          : 'border border-transparent'
                      }`}
                    >
                      <div className='font-bold text-lg truncate'>
                        {match.teamA?.name || 'Team A'}
                      </div>
                      <div className='text-xs text-primary font-bold'>x{ratioA}배</div>
                    </div>

                    <div className='text-xl font-black text-muted-foreground/30 italic'>VS</div>

                    {/* Team B */}
                    <div
                      className={`text-center flex-1 p-3 rounded-lg transition-all ${
                        isCompleted && winnerId === match.teamBId
                          ? 'border-2 border-primary bg-primary/10'
                          : 'border border-transparent'
                      }`}
                    >
                      <div className='font-bold text-lg truncate'>
                        {match.teamB?.name || 'Team B'}
                      </div>
                      <div className='text-xs text-accent font-bold'>x{ratioB}배</div>
                    </div>
                  </div>

                  {/* 상태별 정보 표시 영역 */}
                  <div className='mt-4'>
                    {matchState === 'COMPLETED' && (
                      <>
                        {userPrediction ? (
                          userPrediction.isCorrect ? (
                            <div className='rounded-lg bg-primary/10 p-3 text-center'>
                              <div className='text-sm font-bold text-primary'>예측 성공!</div>
                              <div className='text-2xl font-bold text-primary mt-1'>
                                +{userPrediction.pointsEarned?.toLocaleString()} P
                              </div>
                            </div>
                          ) : (
                            <div className='rounded-lg bg-muted p-3 text-sm'>
                              <div className='flex items-center justify-between'>
                                <span className='text-muted-foreground'>내 예측:</span>
                                <span className='font-bold'>{getBetTeamName(match)}</span>
                              </div>
                              <div className='flex items-center justify-between mt-1'>
                                <span className='text-muted-foreground'>베팅 실패</span>
                                <span className='font-bold text-destructive'>
                                  -{userPrediction.points}P
                                </span>
                              </div>
                            </div>
                          )
                        ) : (
                          <div className='text-center text-sm text-muted-foreground py-2'>
                            경기 종료
                          </div>
                        )}
                      </>
                    )}

                    {matchState === 'BET_PLACED' && (
                      <div className='rounded-lg bg-primary/10 p-3 text-sm'>
                        <div className='flex items-center justify-between'>
                          <span className='text-muted-foreground'>내 예측:</span>
                          <span className='font-bold text-primary'>{getBetTeamName(match)}</span>
                        </div>
                        <div className='flex items-center justify-between mt-1'>
                          <span className='text-muted-foreground'>베팅 포인트:</span>
                          <span className='font-bold'>{userPrediction?.points}P</span>
                        </div>
                      </div>
                    )}

                    {(matchState === 'OPEN' || matchState === 'CLOSED') && (
                      <Button
                        className='w-full mt-2'
                        variant={matchState === 'OPEN' ? 'default' : 'secondary'}
                        disabled={matchState === 'CLOSED'}
                      >
                        {matchState === 'OPEN' ? '예측하기' : '베팅 마감'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })
        ) : (
          <div className='col-span-full py-12 text-center text-muted-foreground flex flex-col items-center justify-center border-2 border-dashed rounded-lg'>
            <Swords className='w-12 h-12 mb-4 opacity-50' />
            <p className='text-lg font-medium'>진행 중인 경기가 없습니다</p>
            <p className='text-sm mt-1'>대회가 시작되면 경기가 표시됩니다.</p>
          </div>
        )}
      </div>

      {/* 3. 베팅 모달 (Dialog) */}
      <Dialog open={!!selectedMatch} onOpenChange={(open) => !open && setSelectedMatch(null)}>
        <DialogContent className='sm:max-w-2xl max-h-[90vh] overflow-y-auto'>
          {!submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className='text-xl'>승부 예측</DialogTitle>
                <DialogDescription>{selectedMatch?.tournamentName}</DialogDescription>
              </DialogHeader>

              {selectedMatch && (
                <div className='space-y-6 py-4'>
                  {/* 경기 정보 */}
                  <div className='rounded-lg border bg-muted/30 p-4'>
                    <div className='mb-3 flex items-center justify-between'>
                      <Badge variant='outline'>{selectedMatch.sport}</Badge>
                      <span className='text-sm text-muted-foreground'>
                        <Calendar className='mr-1 inline h-3 w-3' />
                        {new Date(selectedMatch.date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className='flex items-center justify-between gap-4'>
                      <div className='flex-1 text-center'>
                        <div className='text-lg font-bold'>{selectedMatch.teamA?.name}</div>
                      </div>
                      <div className='text-2xl font-black text-muted-foreground/30'>VS</div>
                      <div className='flex-1 text-center'>
                        <div className='text-lg font-bold'>{selectedMatch.teamB?.name}</div>
                      </div>
                    </div>
                  </div>

                  {/* 예측 현황 */}
                  <div className='rounded-lg border bg-card p-4'>
                    <div className='mb-3 flex items-center justify-between'>
                      <h4 className='font-semibold'>현재 예측 현황</h4>
                      <span className='text-sm text-muted-foreground'>
                        {matchStats[selectedMatch.id]?.totalBets || 0}명 참여
                      </span>
                    </div>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-sm'>
                        <span>{selectedMatch.teamA?.name}</span>
                        <span className='font-bold text-primary'>
                          {matchStats[selectedMatch.id]?.teamAPercent || 50}%
                        </span>
                      </div>
                      <div className='relative h-3 overflow-hidden rounded-full bg-muted'>
                        <div
                          className='absolute left-0 top-0 h-full bg-primary transition-all'
                          style={{ width: `${matchStats[selectedMatch.id]?.teamAPercent || 50}%` }}
                        />
                        <div
                          className='absolute right-0 top-0 h-full bg-accent transition-all'
                          style={{ width: `${matchStats[selectedMatch.id]?.teamBPercent || 50}%` }}
                        />
                      </div>
                      <div className='flex items-center justify-between text-sm'>
                        <span>{selectedMatch.teamB?.name}</span>
                        <span className='font-bold text-accent'>
                          {matchStats[selectedMatch.id]?.teamBPercent || 50}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 팀 선택 */}
                  <div className='space-y-3'>
                    <label className='text-sm font-medium'>승리 팀 선택</label>
                    <div className='grid grid-cols-2 gap-4'>
                      <button
                        type='button'
                        onClick={() => setSelectedTeam('A')}
                        className={`rounded-lg border-2 p-4 text-center transition-all ${
                          selectedTeam === 'A'
                            ? 'border-primary bg-primary/10 ring-2 ring-primary ring-offset-2'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className='font-bold text-lg'>{selectedMatch.teamA?.name}</div>
                        <div className='mt-2 text-sm text-muted-foreground'>
                          배당 x
                          {(100 / (matchStats[selectedMatch.id]?.teamAPercent || 50)).toFixed(2)}
                        </div>
                        {selectedTeam === 'A' && (
                          <CheckCircle2 className='mx-auto mt-2 h-6 w-6 text-primary' />
                        )}
                      </button>

                      <button
                        type='button'
                        onClick={() => setSelectedTeam('B')}
                        className={`rounded-lg border-2 p-4 text-center transition-all ${
                          selectedTeam === 'B'
                            ? 'border-accent bg-accent/10 ring-2 ring-accent ring-offset-2'
                            : 'border-border hover:border-accent/50'
                        }`}
                      >
                        <div className='font-bold text-lg'>{selectedMatch.teamB?.name}</div>
                        <div className='mt-2 text-sm text-muted-foreground'>
                          배당 x
                          {(100 / (matchStats[selectedMatch.id]?.teamBPercent || 50)).toFixed(2)}
                        </div>
                        {selectedTeam === 'B' && (
                          <CheckCircle2 className='mx-auto mt-2 h-6 w-6 text-accent' />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 베팅 금액 입력 */}
                  <div className='space-y-3'>
                    <label className='text-sm font-medium'>베팅 포인트</label>
                    <Input
                      type='number'
                      min='10'
                      max='500'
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
                          onClick={() => setBetAmount(amount.toString())}
                          className='flex-1'
                        >
                          {amount}P
                        </Button>
                      ))}
                    </div>
                    <p className='text-xs text-muted-foreground'>
                      최대 베팅: 500 P (보유 포인트: {(user?.points || 0).toLocaleString()} P)
                    </p>
                  </div>

                  {/* 예상 수익 */}
                  {betAmount && selectedTeam && (
                    <div className='rounded-lg bg-primary/10 p-4'>
                      <p className='text-sm text-muted-foreground'>예상 수익</p>
                      <p className='text-3xl font-bold text-primary'>
                        +
                        {Math.floor(
                          Number(betAmount) *
                            (100 /
                              (matchStats[selectedMatch.id]?.[
                                selectedTeam === 'A' ? 'teamAPercent' : 'teamBPercent'
                              ] || 50)),
                        ).toLocaleString()}{' '}
                        P
                      </p>
                      <p className='mt-1 text-xs text-muted-foreground'>
                        (예측 성공 시, 최종 배당률에 따라 변동 가능)
                      </p>
                    </div>
                  )}
                </div>
              )}

              <DialogFooter className='gap-2'>
                <Button variant='outline' onClick={() => setSelectedMatch(null)}>
                  취소
                </Button>
                <Button onClick={handlePlaceBet} disabled={!selectedTeam || !betAmount}>
                  예측 제출
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <PredictionSuccess
                selectedTeam={selectedTeam}
                betAmount={betAmount}
                matchData={{
                  teamA: { name: selectedMatch?.teamA?.name },
                  teamB: { name: selectedMatch?.teamB?.name },
                }}
              />
              <DialogFooter>
                <Button onClick={() => setSelectedMatch(null)} className='w-full'>
                  확인
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

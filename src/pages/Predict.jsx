import { useState } from 'react'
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

// 베팅 가능한 경기 Mock Data
const ACTIVE_MATCHES = [
  {
    id: 1,
    tournament: '2026 학과 대항전',
    teamA: '컴공 Tigers',
    teamB: '전자 Eagles',
    date: '2026.01.20 14:00', // 이미 종료된 경기
    sport: 'LoL',
    status: 'LOCKED', // 베팅 마감
    ratioA: 1.8,
    ratioB: 2.1,
    userPrediction: { team: 'A', amount: 100 }, // 사용자가 이미 베팅한 경기
  },
  {
    id: 2,
    tournament: '사내 풋살 리그',
    teamA: '개발팀 FC',
    teamB: '마케팅 United',
    date: '2026.01.26 18:00',
    sport: '풋살',
    status: 'OPEN',
    ratioA: 1.5,
    ratioB: 2.5,
    userPrediction: null, // 아직 베팅하지 않음
  },
  {
    id: 3,
    tournament: '신입생 농구대회',
    teamA: '1반 Jordan',
    teamB: '2반 Curry',
    date: '2026.01.27 12:00',
    sport: '농구',
    status: 'LOCKED', // 마감됨
    ratioA: 1.9,
    ratioB: 1.9,
    userPrediction: null,
  },
]

export default function PredictionsPage() {
  const [selectedMatch, setSelectedMatch] = useState(null) // 베팅할 경기 선택
  const [betAmount, setBetAmount] = useState('')
  const [selectedTeam, setSelectedTeam] = useState(null) // 'A' or 'B'
  const [submitted, setSubmitted] = useState(false) // 베팅 완료 상태

  const handleOpenBetting = (match) => {
    if (match.status === 'LOCKED' || match.userPrediction) return // 마감되었거나 이미 베팅한 경기는 열지 않음
    setSelectedMatch(match)
    setSelectedTeam(null)
    setBetAmount('')
    setSubmitted(false) // 다이얼로그 열 때 제출 상태 초기화
  }

  const handlePlaceBet = () => {
    if (!selectedMatch || !selectedTeam || !betAmount) return

    console.log(
      `베팅 완료: ${selectedMatch.tournament} - ${selectedTeam === 'A' ? selectedMatch.teamA : selectedMatch.teamB}에 ${betAmount}포인트`,
    )

    // TODO: 서버 전송 로직
    setSubmitted(true) // 성공 화면 표시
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
              1,250 P
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2. 경기 목록 리스트 */}
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {ACTIVE_MATCHES.map((match) => (
          <Card
            key={match.id}
            className={`relative overflow-hidden transition-all hover:shadow-lg cursor-pointer border-2 ${
              match.status === 'LOCKED' || match.userPrediction
                ? 'opacity-60 bg-muted'
                : 'hover:border-primary/50'
            }`}
            onClick={() => handleOpenBetting(match)}
          >
            {match.status === 'LOCKED' && !match.userPrediction && (
              <div className='absolute inset-0 bg-black/10 flex items-center justify-center z-10 cursor-not-allowed'>
                <Badge variant='secondary' className='text-lg py-1 px-4'>
                  마감됨
                </Badge>
              </div>
            )}

            {match.userPrediction && (
              <div className='absolute inset-0 bg-primary/10 flex items-center justify-center z-10 cursor-not-allowed'>
                <Badge className='bg-primary text-white text-lg py-1 px-4'>베팅 완료</Badge>
              </div>
            )}

            <CardHeader className='pb-2'>
              <div className='flex justify-between items-start mb-2'>
                <Badge variant='outline'>{match.sport}</Badge>
                <span className='text-xs text-muted-foreground flex items-center gap-1'>
                  <Calendar className='w-3 h-3' /> {match.date}
                </span>
              </div>
              <CardTitle className='text-sm font-medium text-muted-foreground'>
                {match.tournament}
              </CardTitle>
            </CardHeader>

            <CardContent>
              {/* VS UI */}
              <div className='flex items-center justify-between gap-2 my-2'>
                <div className='text-center flex-1'>
                  <div className='font-bold text-lg truncate'>{match.teamA}</div>
                  <div className='text-xs text-primary font-bold'>x{match.ratioA}배</div>
                </div>
                <div className='text-xl font-black text-muted-foreground/30 italic'>VS</div>
                <div className='text-center flex-1'>
                  <div className='font-bold text-lg truncate'>{match.teamB}</div>
                  <div className='text-xs text-red-500 font-bold'>x{match.ratioB}배</div>
                </div>
              </div>

              {/* 사용자 베팅 정보 표시 */}
              {match.userPrediction && (
                <div className='mt-3 rounded-lg bg-primary/10 p-3 text-sm'>
                  <div className='flex items-center justify-between'>
                    <span className='text-muted-foreground'>내 예측:</span>
                    <span className='font-bold text-primary'>
                      {match.userPrediction.team === 'A' ? match.teamA : match.teamB}
                    </span>
                  </div>
                  <div className='flex items-center justify-between mt-1'>
                    <span className='text-muted-foreground'>베팅 금액:</span>
                    <span className='font-bold'>{match.userPrediction.amount}P</span>
                  </div>
                </div>
              )}

              <Button
                className='w-full mt-4'
                variant={
                  match.userPrediction
                    ? 'secondary'
                    : match.status === 'OPEN'
                      ? 'default'
                      : 'secondary'
                }
                disabled={match.status === 'LOCKED' || match.userPrediction}
              >
                {match.userPrediction
                  ? '베팅 완료'
                  : match.status === 'OPEN'
                    ? '예측하기'
                    : '베팅 마감'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 3. 베팅 모달 (Dialog) - Enhanced */}
      <Dialog open={!!selectedMatch} onOpenChange={(open) => !open && setSelectedMatch(null)}>
        <DialogContent className='sm:max-w-2xl max-h-[90vh] overflow-y-auto'>
          {!submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className='text-xl'>승부 예측</DialogTitle>
                <DialogDescription>
                  {selectedMatch?.tournament} • {selectedMatch?.date}
                </DialogDescription>
              </DialogHeader>

              {selectedMatch && (
                <div className='space-y-6 py-4'>
                  {/* 경기 정보 */}
                  <div className='rounded-lg border bg-muted/30 p-4'>
                    <div className='mb-3 flex items-center justify-between'>
                      <Badge variant='outline'>{selectedMatch.sport}</Badge>
                      <span className='text-sm text-muted-foreground'>
                        <Calendar className='mr-1 inline h-3 w-3' />
                        {selectedMatch.date}
                      </span>
                    </div>
                    <div className='flex items-center justify-between gap-4'>
                      <div className='flex-1 text-center'>
                        <div className='text-lg font-bold'>{selectedMatch.teamA}</div>
                      </div>
                      <div className='text-2xl font-black text-muted-foreground/30'>VS</div>
                      <div className='flex-1 text-center'>
                        <div className='text-lg font-bold'>{selectedMatch.teamB}</div>
                      </div>
                    </div>
                  </div>

                  {/* 예측 현황 (mock data) */}
                  <div className='rounded-lg border bg-card p-4'>
                    <div className='mb-3 flex items-center justify-between'>
                      <h4 className='font-semibold'>현재 예측 현황</h4>
                      <span className='text-sm text-muted-foreground'>125명 참여</span>
                    </div>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-sm'>
                        <span>{selectedMatch.teamA}</span>
                        <span className='font-bold text-primary'>58%</span>
                      </div>
                      <div className='relative h-3 overflow-hidden rounded-full bg-muted'>
                        <div
                          className='absolute left-0 top-0 h-full bg-primary transition-all'
                          style={{ width: '58%' }}
                        />
                        <div
                          className='absolute right-0 top-0 h-full bg-accent transition-all'
                          style={{ width: '42%' }}
                        />
                      </div>
                      <div className='flex items-center justify-between text-sm'>
                        <span>{selectedMatch.teamB}</span>
                        <span className='font-bold text-accent'>42%</span>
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
                        <div className='font-bold text-lg'>{selectedMatch.teamA}</div>
                        <div className='mt-2 text-sm text-muted-foreground'>
                          예상 배당 x{selectedMatch.ratioA}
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
                        <div className='font-bold text-lg'>{selectedMatch.teamB}</div>
                        <div className='mt-2 text-sm text-muted-foreground'>
                          예상 배당 x{selectedMatch.ratioB}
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
                      최대 베팅: 500 P (보유 포인트: 1,250 P)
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
                            (selectedTeam === 'A' ? selectedMatch.ratioA : selectedMatch.ratioB),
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
                  teamA: { name: selectedMatch?.teamA },
                  teamB: { name: selectedMatch?.teamB },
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

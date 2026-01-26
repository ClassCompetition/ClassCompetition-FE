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
  },
]

export default function PredictionsPage() {
  const [selectedMatch, setSelectedMatch] = useState(null) // 베팅할 경기 선택
  const [betAmount, setBetAmount] = useState('')
  const [selectedTeam, setSelectedTeam] = useState(null) // 'A' or 'B'

  const handleOpenBetting = (match) => {
    if (match.status === 'LOCKED') return
    setSelectedMatch(match)
    setSelectedTeam(null)
    setBetAmount('')
  }

  const handlePlaceBet = () => {
    if (!selectedMatch || !selectedTeam || !betAmount) return

    console.log(
      `베팅 완료: ${selectedMatch.tournament} - ${selectedTeam === 'A' ? selectedMatch.teamA : selectedMatch.teamB}에 ${betAmount}포인트`,
    )

    // TODO: 서버 전송 로직
    alert('베팅이 완료되었습니다!')
    setSelectedMatch(null)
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
            className={`relative overflow-hidden transition-all hover:shadow-lg cursor-pointer border-2 ${match.status === 'LOCKED' ? 'opacity-60 bg-muted' : 'hover:border-primary/50'}`}
            onClick={() => handleOpenBetting(match)}
          >
            {match.status === 'LOCKED' && (
              <div className='absolute inset-0 bg-black/10 flex items-center justify-center z-10 cursor-not-allowed'>
                <Badge variant='secondary' className='text-lg py-1 px-4'>
                  마감됨
                </Badge>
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

              <Button
                className='w-full mt-4'
                variant={match.status === 'OPEN' ? 'default' : 'secondary'}
              >
                {match.status === 'OPEN' ? '예측하기' : '베팅 마감'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 3. 베팅 모달 (Dialog) */}
      <Dialog open={!!selectedMatch} onOpenChange={(open) => !open && setSelectedMatch(null)}>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>승리 팀 예측</DialogTitle>
            <DialogDescription>
              {selectedMatch?.tournament} - 승리할 팀을 선택하세요.
            </DialogDescription>
          </DialogHeader>

          {selectedMatch && (
            <div className='grid gap-4 py-4'>
              {/* 팀 선택 버튼 */}
              <div className='grid grid-cols-2 gap-4'>
                <div
                  className={`border-2 rounded-xl p-4 cursor-pointer text-center transition-all ${selectedTeam === 'A' ? 'border-primary bg-primary/5 ring-2 ring-primary ring-offset-2' : 'hover:bg-muted'}`}
                  onClick={() => setSelectedTeam('A')}
                >
                  <div className='font-bold text-lg'>{selectedMatch.teamA}</div>
                  <div className='text-sm text-muted-foreground'>배당률 {selectedMatch.ratioA}</div>
                  {selectedTeam === 'A' && (
                    <CheckCircle2 className='w-6 h-6 text-primary mx-auto mt-2' />
                  )}
                </div>

                <div
                  className={`border-2 rounded-xl p-4 cursor-pointer text-center transition-all ${selectedTeam === 'B' ? 'border-red-500 bg-red-50 ring-2 ring-red-500 ring-offset-2' : 'hover:bg-muted'}`}
                  onClick={() => setSelectedTeam('B')}
                >
                  <div className='font-bold text-lg'>{selectedMatch.teamB}</div>
                  <div className='text-sm text-muted-foreground'>배당률 {selectedMatch.ratioB}</div>
                  {selectedTeam === 'B' && (
                    <CheckCircle2 className='w-6 h-6 text-red-500 mx-auto mt-2' />
                  )}
                </div>
              </div>

              {/* 금액 입력 */}
              <div className='space-y-2'>
                <label className='text-sm font-medium'>베팅 포인트</label>
                <div className='flex gap-2 items-center'>
                  <Input
                    type='number'
                    placeholder='포인트 입력'
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                  />
                  <span className='font-bold text-muted-foreground'>P</span>
                </div>
                {betAmount && selectedTeam && (
                  <p className='text-xs text-right text-muted-foreground'>
                    예상 획득:{' '}
                    <span className='font-bold text-primary'>
                      {Math.floor(
                        Number(betAmount) *
                          (selectedTeam === 'A' ? selectedMatch.ratioA : selectedMatch.ratioB),
                      ).toLocaleString()}{' '}
                      P
                    </span>
                  </p>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant='outline' onClick={() => setSelectedMatch(null)}>
              취소
            </Button>
            <Button onClick={handlePlaceBet} disabled={!selectedTeam || !betAmount}>
              베팅 완료
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

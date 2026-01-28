import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export function PredictionForm({
  matchData,
  selectedTeam,
  setSelectedTeam,
  betAmount,
  setBetAmount,
  maxBet,
  isSubmitting,
  onSubmit,
}) {
  const isBettingClosed =
    !matchData.isBettingOpen ||
    ['ended', 'ENDED', 'ongoing', 'ONGOING', 'LOCKED', 'DONE'].includes(matchData.status)

  return (
    <div className='space-y-6'>
      <div className='space-y-3'>
        <Label>승리 팀 선택</Label>
        <div className='grid grid-cols-2 gap-3'>
          <button
            type='button'
            disabled={isBettingClosed}
            onClick={() => setSelectedTeam('A')}
            className={cn(
              'rounded-lg border p-4 text-center transition-all',
              // 마감 시 커서 스타일 변경 및 hover 효과 제거 로직 추가
              isBettingClosed ? 'cursor-not-allowed opacity-50' : '',
              selectedTeam === 'A'
                ? 'border-primary bg-primary/10'
                : isBettingClosed
                  ? 'border-border'
                  : 'border-border hover:border-primary/50',
            )}
          >
            <p className='font-semibold text-foreground'>{matchData.teamA.name}</p>
            <p className='mt-1 text-sm text-muted-foreground'>
              예상 배당 x
              {(
                matchData.predictions.totalBets === 0
                  ? 2.0
                  : 100 / (matchData.predictions.teamAPercent || 50)
              ).toFixed(2)}
            </p>
          </button>
          <button
            type='button'
            disabled={isBettingClosed}
            onClick={() => setSelectedTeam('B')}
            className={cn(
              'rounded-lg border p-4 text-center transition-all',
              isBettingClosed ? 'cursor-not-allowed opacity-50' : '',
              selectedTeam === 'B'
                ? 'border-accent bg-accent/10'
                : isBettingClosed
                  ? 'border-border'
                  : 'border-border hover:border-accent/50',
            )}
          >
            <p className='font-semibold text-foreground'>{matchData.teamB.name}</p>
            <p className='mt-1 text-sm text-muted-foreground'>
              예상 배당 x
              {(
                matchData.predictions.totalBets === 0
                  ? 2.0
                  : 100 / (matchData.predictions.teamBPercent || 50)
              ).toFixed(2)}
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
          placeholder={isBettingClosed ? '베팅이 마감되었습니다' : '최소 10P'}
          disabled={isBettingClosed}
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
              disabled={amount > matchData.userPoints || isBettingClosed}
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
                (matchData.predictions.totalBets === 0
                  ? 2.0
                  : 100 /
                    (selectedTeam === 'A'
                      ? matchData.predictions.teamAPercent || 50
                      : matchData.predictions.teamBPercent || 50)),
            ).toLocaleString()}{' '}
            P
          </p>
          <p className='mt-1 text-xs text-muted-foreground'>
            (예측 성공 시, 최종 배당률에 따라 변동 가능)
          </p>
        </div>
      )}

      <Button
        onClick={onSubmit}
        disabled={!selectedTeam || !betAmount || isSubmitting || isBettingClosed}
        className='w-full bg-primary text-primary-foreground hover:bg-primary/90'
      >
        {isBettingClosed ? '베팅 마감' : isSubmitting ? '제출 중...' : '예측 제출'}
      </Button>

      <p className='text-center text-xs text-muted-foreground'>
        {isBettingClosed
          ? '이미 종료되었거나 진행 중인 경기는 베팅할 수 없습니다.'
          : '경기 시작 전까지 예측을 수정할 수 있습니다.'}
      </p>
    </div>
  )
}

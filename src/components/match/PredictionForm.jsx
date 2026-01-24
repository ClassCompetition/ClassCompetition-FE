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
  return (
    <div className='space-y-6'>
      <div className='space-y-3'>
        <Label>승리 팀 선택</Label>
        <div className='grid grid-cols-2 gap-3'>
          <button
            type='button'
            onClick={() => setSelectedTeam('A')}
            className={cn(
              'rounded-lg border p-4 text-center transition-all',
              selectedTeam === 'A' ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50',
            )}
          >
            <p className='font-semibold text-foreground'>{matchData.teamA.name}</p>
            <p className='mt-1 text-sm text-muted-foreground'>예상 배당 x{(100 / matchData.predictions.teamA).toFixed(2)}</p>
          </button>
          <button
            type='button'
            onClick={() => setSelectedTeam('B')}
            className={cn(
              'rounded-lg border p-4 text-center transition-all',
              selectedTeam === 'B' ? 'border-accent bg-accent/10' : 'border-border hover:border-accent/50',
            )}
          >
            <p className='font-semibold text-foreground'>{matchData.teamB.name}</p>
            <p className='mt-1 text-sm text-muted-foreground'>예상 배당 x{(100 / matchData.predictions.teamB).toFixed(2)}</p>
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
        <p className='text-xs text-muted-foreground'>최대 베팅: {maxBet.toLocaleString()} P (보유 포인트 또는 500P 중 작은 값)</p>
      </div>

      {selectedTeam && betAmount && (
        <div className='rounded-lg bg-muted/50 p-4'>
          <p className='text-sm text-muted-foreground'>예상 수익</p>
          <p className='text-2xl font-bold text-primary'>
            +
            {Math.floor(
              parseInt(betAmount) *
                (100 / (selectedTeam === 'A' ? matchData.predictions.teamA : matchData.predictions.teamB)),
            ).toLocaleString()}{' '}
            P
          </p>
          <p className='mt-1 text-xs text-muted-foreground'>(예측 성공 시, 최종 배당률에 따라 변동 가능)</p>
        </div>
      )}

      <Button
        onClick={onSubmit}
        disabled={!selectedTeam || !betAmount || isSubmitting}
        className='w-full bg-primary text-primary-foreground hover:bg-primary/90'
      >
        {isSubmitting ? '제출 중...' : '예측 제출'}
      </Button>

      <p className='text-center text-xs text-muted-foreground'>경기 시작 전까지 예측을 수정할 수 있습니다.</p>
    </div>
  )
}

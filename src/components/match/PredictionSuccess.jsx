import { Trophy } from 'lucide-react'

export function PredictionSuccess({ selectedTeam, betAmount, matchData }) {
  return (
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
  )
}

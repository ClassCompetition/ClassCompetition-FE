import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Coins } from 'lucide-react'
import { PredictionSuccess } from './PredictionSuccess'
import { PredictionForm } from './PredictionForm'

export function PredictionPanel({
  matchData,
  selectedTeam,
  setSelectedTeam,
  betAmount,
  setBetAmount,
  maxBet,
  isSubmitting,
  submitted,
  onSubmit,
}) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-foreground'>
          <Coins className='h-5 w-5 text-primary' />
          승부 예측
        </CardTitle>
        <CardDescription>보유 포인트: {matchData.userPoints.toLocaleString()} P</CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <PredictionSuccess
            selectedTeam={selectedTeam}
            betAmount={betAmount}
            matchData={matchData}
          />
        ) : (
          <PredictionForm
            matchData={matchData}
            selectedTeam={selectedTeam}
            setSelectedTeam={setSelectedTeam}
            betAmount={betAmount}
            setBetAmount={setBetAmount}
            maxBet={maxBet}
            isSubmitting={isSubmitting}
            onSubmit={onSubmit}
          />
        )}
      </CardContent>
    </Card>
  )
}

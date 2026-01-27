import { useUser } from '@/contexts/UserContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Coins } from 'lucide-react'
import { PredictionSuccess } from './PredictionSuccess'
import { PredictionForm } from './PredictionForm'
import { usePredictionStore } from '@/stores/usePredictionStore'

export function PredictionPanel({ matchData }) {
  const { user } = useUser()
  const {
    selectedTeam,
    setSelectedTeam,
    betAmount,
    setBetAmount,
    isSubmitting,
    submitted,
    submitPrediction,
  } = usePredictionStore()

  // matchData의 포인트가 0이면 user 컨텍스트의 포인트를 사용
  const userPoints = matchData.userPoints || user?.points || 0
  const maxBet = Math.min(userPoints, 500)

  const handleSubmit = () => {
    submitPrediction(matchData)
  }

  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-foreground'>
          <Coins className='h-5 w-5 text-primary' />
          승부 예측
        </CardTitle>
        <CardDescription>보유 포인트: {userPoints.toLocaleString()} P</CardDescription>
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
            onSubmit={handleSubmit}
          />
        )}
      </CardContent>
    </Card>
  )
}

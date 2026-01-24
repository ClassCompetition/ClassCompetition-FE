import { useState } from 'react'
import { MatchHeader } from '@/components/match/MatchHeader'
import { PredictionStats } from '@/components/match/PredictionStats'
import { TeamLineup } from '@/components/match/TeamLineup'
import { PredictionPanel } from '@/components/match/PredictionPanel'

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
      <MatchHeader matchData={matchData} />

      <PredictionStats matchData={matchData} />

      <div className='grid gap-6 lg:grid-cols-2'>
        <TeamLineup matchData={matchData} />

        <PredictionPanel
          matchData={matchData}
          selectedTeam={selectedTeam}
          setSelectedTeam={setSelectedTeam}
          betAmount={betAmount}
          setBetAmount={setBetAmount}
          maxBet={maxBet}
          isSubmitting={isSubmitting}
          submitted={submitted}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  )
}

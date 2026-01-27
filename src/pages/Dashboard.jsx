import { useState, useEffect } from 'react'
import { Users, Trophy, TrendingUp, Calendar } from 'lucide-react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { UpcomingMatchesCard } from '@/components/dashboard/UpcomingMatchesCard'
import { MyTeamsCard } from '@/components/dashboard/MyTeamsCard'
import { RecentPredictionsCard } from '@/components/dashboard/RecentPredictionsCard'
import { useUser } from '@/contexts/UserContext'
import { tournamentService, predictionService } from '@/api'

export default function Dashboard() {
  const { user } = useUser()
  const [tournaments, setTournaments] = useState([])
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) return

      try {
        setLoading(true)

        // Fetch ongoing tournaments
        const tourRes = await tournamentService.getAllTournaments({ status: 'ONGOING' })
        setTournaments(tourRes.data.data || [])

        // Fetch user predictions
        const predRes = await predictionService.getUserPredictions(user.id)
        setPredictions(predRes.data.data || [])
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [user])

  // Calculate stats from real data
  const stats = {
    teams: 0, // TODO: Add when user teams API is available
    tournaments: tournaments.length,
    predictionRate:
      predictions.length > 0
        ? Math.round((predictions.filter((p) => p.isCorrect).length / predictions.length) * 100)
        : 0,
    nextMatch: '없음', // TODO: Calculate from matches
  }

  const statsData = [
    {
      title: '참여 중인 팀',
      value: String(stats.teams),
      icon: Users,
      change: '',
    },
    {
      title: '진행 중인 대회',
      value: String(stats.tournaments),
      icon: Trophy,
      change: '',
    },
    {
      title: '예측 적중률',
      value: `${stats.predictionRate}%`,
      icon: TrendingUp,
      change: '',
    },
    {
      title: '다음 경기',
      value: stats.nextMatch,
      icon: Calendar,
      change: '',
    },
  ]

  // TODO: Extract matches from tournament brackets
  const upcomingMatches = []

  // TODO: Fetch user teams when API is available
  const myTeams = []

  // Recent predictions (last 3)
  const recentPredictions = predictions.slice(0, 3).map((pred) => ({
    id: pred.id,
    match: pred.matchName || '경기',
    picked: pred.predictedTeam,
    result: pred.isCorrect ? 'win' : 'lose',
    points: pred.pointsEarned || 0,
  }))

  if (loading) {
    return <div className='p-8 text-center'>로딩 중...</div>
  }

  return (
    <div className='space-y-6'>
      <DashboardHeader />

      {/* Stats Overview */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {statsData.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            change={stat.change}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className='grid gap-6 lg:grid-cols-2'>
        <UpcomingMatchesCard matches={upcomingMatches} />
        <MyTeamsCard teams={myTeams} />
      </div>

      {/* Recent Predictions */}
      <RecentPredictionsCard predictions={recentPredictions} />
    </div>
  )
}

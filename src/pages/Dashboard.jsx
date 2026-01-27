import { useState, useEffect } from 'react'
import { Users, Trophy, TrendingUp, Calendar } from 'lucide-react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { UpcomingMatchesCard } from '@/components/dashboard/UpcomingMatchesCard'
import { MyTeamsCard } from '@/components/dashboard/MyTeamsCard'
import { RecentPredictionsCard } from '@/components/dashboard/RecentPredictionsCard'
import { useUser } from '@/contexts/UserContext'
import { tournamentService, predictionService, teamService } from '@/api'

export default function Dashboard() {
  const { user } = useUser()
  const [tournaments, setTournaments] = useState([])
  const [predictions, setPredictions] = useState([])
  const [teams, setTeams] = useState([])
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) return

      try {
        setLoading(true)

        // 1. Fetch ongoing tournaments
        const tourRes = await tournamentService.getTournaments({ status: 'ONGOING' })
        setTournaments(tourRes.data.data || [])

        // 2. Fetch user predictions
        const predRes = await predictionService.getUserPredictions(user.id)
        setPredictions(predRes.data.data || [])

        // 3. Fetch user teams
        const teamRes = await teamService.getMyTeams()
        setTeams(teamRes.data.data || [])

        // 4. Fetch upcoming matches (betting matches)
        const matchRes = await predictionService.getBettingMatches()
        // Filter only UPCOMING or PENDING matches
        const activeMatches = (matchRes.data.data || []).filter(
          (m) => m.status === 'UPCOMING' || m.status === 'PENDING',
        )
        setMatches(activeMatches)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [user])

  // Calculate stats from real data
  const nextMatch = matches.length > 0 ? `${matches[0].teamA} vs ${matches[0].teamB}` : '없음'

  const stats = {
    teams: teams.length,
    tournaments: tournaments.length,
    predictionRate:
      predictions.length > 0
        ? Math.round(
            (predictions.filter((p) => p.status === 'won').length / predictions.length) * 100,
          )
        : 0,
    nextMatch: nextMatch,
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

  // Map matches to component format
  const upcomingMatches = matches.slice(0, 2).map((match) => ({
    id: match.id,
    sport: match.sport,
    teamA: match.teamA,
    teamB: match.teamB,
    predictionA: match.teamAPercent || 50,
    predictionB: match.teamBPercent || 50,
  }))

  // Map teams to component format
  const myTeams = teams.slice(0, 2).map((team) => ({
    id: team.id,
    name: team.name,
    sport: team.sport,
    role: team.currentUserRole === 'leader' ? '팀장' : '팀원',
    members: team.memberCount,
    maxMembers: 50, // Default or from API if available
  }))

  // Recent predictions (last 3)
  const recentPredictions = predictions.slice(0, 3).map((pred) => ({
    id: pred.id,
    match: pred.match,
    picked: pred.predictedTeam,
    result: pred.status === 'won' ? 'win' : pred.status === 'lost' ? 'lose' : 'pending',
    points: parseInt(pred.result.replace(/[^0-9]/g, '')) || 0,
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

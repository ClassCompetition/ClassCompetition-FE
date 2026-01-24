import { Users, Trophy, TrendingUp, Calendar } from 'lucide-react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { UpcomingMatchesCard } from '@/components/dashboard/UpcomingMatchesCard'
import { MyTeamsCard } from '@/components/dashboard/MyTeamsCard'
import { RecentPredictionsCard } from '@/components/dashboard/RecentPredictionsCard'

// Mock data
const statsData = [
  {
    title: '참여 중인 팀',
    value: '2',
    icon: Users,
    change: '+1 이번 달',
  },
  {
    title: '진행 중인 대회',
    value: '3',
    icon: Trophy,
    change: '2개 예정',
  },
  {
    title: '예측 적중률',
    value: '67%',
    icon: TrendingUp,
    change: '+5% 이번 주',
  },
  {
    title: '다음 경기',
    value: '2일',
    icon: Calendar,
    change: '1.25 (토)',
  },
]

const upcomingMatches = [
  {
    id: 1,
    tournament: '2026 학과 대항전',
    teamA: '컴공 Tigers',
    teamB: '전자 Eagles',
    date: '2026.01.25',
    time: '14:00',
    sport: 'LoL',
    predictionA: 65,
    predictionB: 35,
  },
  {
    id: 2,
    tournament: '사내 풋살 리그',
    teamA: '개발팀 FC',
    teamB: '마케팅 United',
    date: '2026.01.26',
    time: '18:00',
    sport: '풋살',
    predictionA: 48,
    predictionB: 52,
  },
]

const myTeams = [
  {
    id: 1,
    name: '컴공 Tigers',
    sport: 'LoL',
    members: 5,
    maxMembers: 5,
    role: '팀장',
  },
  {
    id: 2,
    name: '개발팀 FC',
    sport: '풋살',
    members: 8,
    maxMembers: 10,
    role: '팀원',
  },
]

const recentPredictions = [
  { id: 1, match: '컴공 vs 기계', picked: '컴공', result: 'win', points: 150 },
  { id: 2, match: '전자 vs 화공', picked: '화공', result: 'lose', points: -100 },
  { id: 3, match: '개발팀 vs 디자인팀', picked: '개발팀', result: 'win', points: 200 },
]

export default function Dashboard() {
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

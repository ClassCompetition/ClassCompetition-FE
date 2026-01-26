import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Gamepad2, Trophy, Calendar, Clock, MapPin } from 'lucide-react'

export function MatchHeader({ matchData }) {
  return (
    <>
      <Link
        to={`/dashboard/tournaments/${matchData.tournamentId}`}
        className='inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <ArrowLeft className='h-4 w-4' />
        대진표로 돌아가기
      </Link>

      <Card className='border-border bg-card'>
        <CardContent className='pt-6'>
          <div className='text-center'>
            <Badge variant='outline' className='mb-2'>
              {matchData.tournament} - {matchData.round}
            </Badge>

            <div className='mt-6 flex items-center justify-center gap-6 sm:gap-12'>
              <div className='flex-1 text-center'>
                <div className='mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 sm:h-24 sm:w-24'>
                  <Gamepad2 className='h-10 w-10 text-primary sm:h-12 sm:w-12' />
                </div>
                <h2 className='mt-3 text-lg font-bold text-foreground sm:text-xl'>
                  {matchData.teamA.name}
                </h2>
                <p className='text-sm text-muted-foreground'>{matchData.teamA.record}</p>
              </div>

              <div className='flex flex-col items-center'>
                <span className='text-2xl font-bold text-muted-foreground sm:text-3xl'>VS</span>
              </div>

              <div className='flex-1 text-center'>
                <div className='mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 sm:h-24 sm:w-24'>
                  <Trophy className='h-10 w-10 text-accent sm:h-12 sm:w-12' />
                </div>
                <h2 className='mt-3 text-lg font-bold text-foreground sm:text-xl'>
                  {matchData.teamB.name}
                </h2>
                <p className='text-sm text-muted-foreground'>{matchData.teamB.record}</p>
              </div>
            </div>

            <div className='mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground'>
              <span className='flex items-center gap-1'>
                <Calendar className='h-4 w-4' />
                {matchData.date}
              </span>
              <span className='flex items-center gap-1'>
                <Clock className='h-4 w-4' />
                {matchData.time}
              </span>
              <span className='flex items-center gap-1'>
                <MapPin className='h-4 w-4' />
                {matchData.location}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}

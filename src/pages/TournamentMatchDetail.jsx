import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useMatchStore } from '@/stores/useMatchStore' // 경로 확인 필요

import { MatchHeader } from '@/components/match/MatchHeader'
import { PredictionStats } from '@/components/match/PredictionStats'
import { TeamLineup } from '@/components/match/TeamLineup'
import { PredictionPanel } from '@/components/match/PredictionPanel'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react'

export default function TournamentMatchDetail() {
  // 1. URL에서 :id(tournamentId)와 :matchId를 모두 가져옴
  const { id: tournamentId, matchId } = useParams()

  // 2. Zustand Store 사용
  const { matchData, isLoading, error, loadMatchData, clearMatchData } = useMatchStore()

  // 3. 페이지 진입 시 데이터 로드
  useEffect(() => {
    if (tournamentId && matchId) {
      console.log(`[TournamentMatchDetail] Loading match: ${tournamentId}, ${matchId}`)
      loadMatchData(tournamentId, matchId)
    }
    // 언마운트 시 데이터 초기화
    return () => clearMatchData()
  }, [tournamentId, matchId, loadMatchData, clearMatchData])

  useEffect(() => {
    if (matchData) {
      console.log('[TournamentMatchDetail] matchData updated:', matchData)
    }
  }, [matchData])

  // 로딩 상태
  if (isLoading) {
    return (
      <div className='flex h-[50vh] items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin text-primary' />
      </div>
    )
  }

  // 에러 또는 데이터 없음 상태
  if (error || !matchData) {
    return (
      <div className='flex flex-col items-center justify-center h-[50vh] space-y-4'>
        <Alert variant='destructive' className='max-w-md'>
          <AlertCircle className='h-4 w-4' />
          <AlertTitle>오류</AlertTitle>
          <AlertDescription>
            {error || `해당 경기 정보를 찾을 수 없습니다. (ID: ${matchId})`}
          </AlertDescription>
        </Alert>
        <Button asChild variant='outline'>
          {/* tournamentId가 undefined가 아니므로 정상 작동합니다 */}
          <Link to={`/dashboard/tournaments/${tournamentId}`}>
            <ArrowLeft className='mr-2 h-4 w-4' />
            대진표로 돌아가기
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className='mx-auto max-w-4xl space-y-6 animate-in fade-in duration-500'>
      {/* matchData 안에 tournamentId가 포함되어 있어 MatchHeader의 돌아가기도 정상 작동함 */}
      <MatchHeader matchData={matchData} />

      <PredictionStats matchData={matchData} />

      <div className='grid gap-6 lg:grid-cols-2'>
        <TeamLineup matchData={matchData} />

        {/* PredictionPanel -> PredictionForm 내부에서 status 체크 로직 작동 */}
        <PredictionPanel matchData={matchData} />
      </div>
    </div>
  )
}

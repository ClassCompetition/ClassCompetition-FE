import { create } from 'zustand'
import { MOCK_BRACKETS, MOCK_TOURNAMENTS } from '@/data/mockData' // mockData 경로 확인 필요

export const useMatchStore = create((set) => ({
  matchData: null,
  isLoading: false,
  error: null,

  // 경기 데이터 로드 액션
  loadMatchData: (tournamentId, matchId) => {
    set({ isLoading: true, error: null, matchData: null })

    try {
      // 1. 해당 대회의 대진표 찾기
      const tournamentBrackets = MOCK_BRACKETS[tournamentId]

      if (!tournamentBrackets) {
        throw new Error('대회 정보를 찾을 수 없습니다.')
      }

      // 2. 대진표 내에서 해당 경기(matchId) 찾기
      let foundMatch = null
      let roundName = ''

      for (const round of tournamentBrackets) {
        const match = round.matches.find((m) => m.id === matchId)
        if (match) {
          foundMatch = match
          roundName = round.roundName
          break
        }
      }

      if (!foundMatch) {
        throw new Error('경기 정보를 찾을 수 없습니다.')
      }

      // 3. 대회 기본 정보 가져오기 (헤더 표시용)
      const tournamentInfo = MOCK_TOURNAMENTS.find((t) => t.id === tournamentId)

      // 4. 데이터 합치기 (UI에 필요한 정보 구성)
      const enrichedMatchData = {
        ...foundMatch,
        tournamentId: tournamentId, // [중요] 돌아가기 버튼을 위해 필수
        tournament: tournamentInfo ? tournamentInfo.name : 'Unknown Tournament',
        round: roundName,
        // UI 렌더링을 위한 임시/보정 데이터 (실제 백엔드 없을 때 대비)
        date: foundMatch.date || '2026.01.25',
        time: foundMatch.time || '14:00',
        location: foundMatch.location || '온라인',
        userPoints: 1500, // 임시 포인트
        predictions: foundMatch.predictions || {
          // 예측 데이터가 없으면 기본값
          teamA: 50,
          teamB: 50,
          totalVotes: 0,
          totalPoints: 0,
        },
        // 선수 정보가 없다면 임시 데이터 주입 (TeamLineup 오류 방지)
        teamA: {
          ...foundMatch.teamA,
          players: foundMatch.teamA.players || mockPlayers,
        },
        teamB: {
          ...foundMatch.teamB,
          players: foundMatch.teamB.players || mockPlayers,
        },
      }

      set({ matchData: enrichedMatchData, isLoading: false })
    } catch (err) {
      set({ error: err.message, isLoading: false })
    }
  },

  // 데이터 초기화 (언마운트 시 사용)
  clearMatchData: () => set({ matchData: null, error: null }),
}))

// TeamLineup 오류 방지를 위한 임시 선수 데이터
const mockPlayers = [
  { position: 'Top', name: 'Player 1', champion: 'Gnar' },
  { position: 'Jungle', name: 'Player 2', champion: 'Lee Sin' },
  { position: 'Mid', name: 'Player 3', champion: 'Ahri' },
  { position: 'ADC', name: 'Player 4', champion: 'Jinx' },
  { position: 'Support', name: 'Player 5', champion: 'Thresh' },
]

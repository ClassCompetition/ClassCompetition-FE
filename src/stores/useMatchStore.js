// src/stores/useMatchStore.js
import { create } from 'zustand'
import { matchService } from '@/api/matchService' // 프로젝트 경로에 맞게 수정

export const useMatchStore = create((set) => ({
  matchData: null,
  isLoading: false,
  error: null,

  loadMatchData: async (tournamentId, matchId) => {
    set({ isLoading: true, error: null, matchData: null })

    try {
      const res = await matchService.getTournamentMatchById(tournamentId, matchId)
      const foundMatch = res.data?.data ?? res.data // 백엔드 응답 형태에 맞게 조정

      console.log('[useMatchStore] Fetched match data:', foundMatch)
      if (foundMatch?.teamA) {
        console.log('[useMatchStore] TeamA players:', foundMatch.teamA.players)
      }

      if (!foundMatch) throw new Error('경기 정보를 찾을 수 없습니다.')

      // UI에서 기대하는 필드 보정(필요한 만큼만)
      const enriched = {
        ...foundMatch,
        tournamentId,
        // 만약 tournament 이름이 필요하면 서버가 내려주는 구조에 맞춰 매핑
        // tournament: foundMatch.tournament?.name ?? foundMatch.tournamentName,
      }

      set({ matchData: enriched, isLoading: false })
    } catch (err) {
      set({
        error: err?.response?.data?.message || err.message || '경기 정보를 불러오지 못했습니다.',
        isLoading: false,
      })
    }
  },

  clearMatchData: () => set({ matchData: null, error: null }),
}))

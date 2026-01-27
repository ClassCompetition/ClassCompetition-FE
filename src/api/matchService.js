import apiClient from './api'

/**
 * Match Service
 * 경기 관련 API 호출 함수 모음
 */
export const matchService = {
  /**
   * 경기 목록 조회
   * @param {Object} params - 필터 파라미터 { tournamentId, status, teamId }
   * @returns {Promise} 경기 목록
   */
  getMatches: (params = {}) => {
    return apiClient.get('/matches', { params })
  },

  /**
   * 경기 상세 조회
   * @param {string|number} id - 경기 ID
   * @returns {Promise} 경기 상세 정보
   */
  getTournamentMatchById: (tournamentId, matchId) => {
    return apiClient.get(`/tournaments/${tournamentId}/matches/${matchId}`)
  },

  // (선택) 기존 getMatchById가 필요하면 /api 제거
  getMatchById: (id) => {
    return apiClient.get(`/matches/${id}`)
  },

  // (선택) updateMatchResult도 /api 제거 (baseURL이 /api라면)
  updateMatchResult: (id, data) => {
    return apiClient.put(`/matches/${id}/score`, data)
  },
  /**
   * 경기 생성 (관리자)
   * @param {Object} data - 경기 정보
   * @returns {Promise} 생성된 경기 정보
   */
  createMatch: (data) => {
    return apiClient.post('/matches', data)
  },

  /**
   * 경기 삭제 (관리자)
   * @param {string|number} id - 경기 ID
   * @returns {Promise} 삭제 결과
   */
  deleteMatch: (id) => {
    return apiClient.delete(`/api/matches/${id}`)
  },

  /**
   * 경기 통계 조회
   * @param {string|number} id - 경기 ID
   * @returns {Promise} 경기 통계 정보
   */
  getMatchStats: (id) => {
    return apiClient.get(`/api/matches/${id}/stats`)
  },

  /**
   * 팀별 경기 내역 조회
   * @param {string|number} teamId - 팀 ID
   * @returns {Promise} 팀의 경기 내역
   */
  getTeamMatches: (teamId) => {
    return apiClient.get(`/api/matches/team/${teamId}`)
  },
}

export default matchService

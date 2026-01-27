import apiClient from './api'

/**
 * Tournament Service
 * 대회 관련 API 호출 함수 모음 (토너먼트 & 리그 지원)
 */
export const tournamentService = {
  /**
   * 대회 목록 조회
   * @param {Object} params - 필터 파라미터 { status, sport, page }
   * @returns {Promise} 대회 목록
   */
  getTournaments: (params = {}) => {
    return apiClient.get('/tournaments', { params })
  },

  /**
   * 대회 생성
   * @param {Object} data - 대회 정보
   * @returns {Promise} 생성된 대회 정보
   */
  createTournament: (data) => {
    return apiClient.post('/tournaments', data)
  },

  /**
   * 대회 상세 조회
   * @param {string|number} id - 대회 ID
   * @returns {Promise} 대회 상세 정보
   */
  getTournamentById: (id) => {
    return apiClient.get(`/api/tournaments/${id}`)
  },

  /**
   * 토너먼트 대진표 조회
   * @param {string|number} id - 대회 ID
   * @returns {Promise} 대진표 데이터
   */
  getBracket: (id) => {
    return apiClient.get(`/api/tournaments/${id}/bracket`)
  },

  /**
   * 리그 순위표 조회 (NEW - 리그전용)
   * @param {string|number} id - 대회 ID
   * @returns {Promise} 순위표 데이터
   */
  getLeagueStandings: (id) => {
    return apiClient.get(`/api/tournaments/${id}/standings`)
  },

  /**
   * 리그 경기 일정 조회 (NEW - 리그전용)
   * @param {string|number} id - 대회 ID
   * @returns {Promise} 경기 일정 데이터
   */
  getLeagueMatches: (id) => {
    return apiClient.get(`/api/tournaments/${id}/matches`)
  },

  /**
   * 대회 참가 신청
   * @param {string|number} id - 대회 ID
   * @param {Object} data - { teamId, inviteCode? }
   * @returns {Promise} 참가 신청 결과
   */
  joinTournament: (id, data) => {
    return apiClient.post(`/api/tournaments/${id}/join`, data)
  },

  /**
   * 대회 설정 변경 (관리자)
   * @param {string|number} id - 대회 ID
   * @param {Object} data - 변경할 설정 정보
   * @returns {Promise} 업데이트 결과
   */
  updateSettings: (id, data) => {
    return apiClient.put(`/api/tournaments/${id}/settings`, data)
  },

  /**
   * 대회 삭제 (관리자)
   * @param {string|number} id - 대회 ID
   * @returns {Promise} 삭제 결과
   */
  deleteTournament: (id) => {
    return apiClient.delete(`/api/tournaments/${id}`)
  },

  /**
   * 대회 참가자 목록 조회
   * @param {string|number} id - 대회 ID
   * @param {string} status - 필터링할 상태 ('APPROVED' | 'PENDING' | 'ALL')
   * @returns {Promise} 참가 팀 목록
   */
  getParticipants: (id, status = 'APPROVED') => {
    return apiClient.get(`/api/tournaments/${id}/participants`, { params: { status } })
  },

  /**
   * 참가 신청 승인/거절 (관리자)
   * @param {string|number} id - 대회 ID
   * @param {Object} data - { teamId, action: 'APPROVE' | 'REJECT' }
   * @returns {Promise} 처리 결과
   */
  processParticipationRequest: (id, data) => {
    return apiClient.post(`/api/tournaments/${id}/participants/process`, data)
  },

  /**
   * 대진표 생성 (랜덤)
   * @param {string|number} id - 대회 ID
   * @returns {Promise} 생성 결과
   */
  generateBracket: (id) => {
    return apiClient.post(`/api/tournaments/${id}/generate-bracket`)
  },

  /**
   * 수동 대진표 생성
   * @param {string|number} id - 대회 ID
   * @param {Array} matches - 경기 목록 [{ teamAId, teamBId, roundName }]
   * @returns {Promise} 생성 결과
   */
  createManualBracket: (id, matches) => {
    return apiClient.post(`/api/tournaments/${id}/bracket/manual`, { matches })
  },
  /**
   * 하이브리드 - 본선 토너먼트 시작
   * @param {string|number} id - 대회 ID
   * @returns {Promise}
   */
  startPlayoff: (id) => {
    return apiClient.post(`/api/tournaments/${id}/playoff`)
  },
}

export default tournamentService

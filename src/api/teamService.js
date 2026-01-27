import apiClient from './api'

/**
 * Team Service
 * 팀 관련 API 호출 함수 모음
 */
export const teamService = {
  /**
   * 내 팀 목록 조회
   * @returns {Promise} 내 팀 목록
   */
  getMyTeams: () => {
    return apiClient.get('/api/teams')
  },

  /**
   * 팀 생성
   * @param {Object} data - 팀 정보 { name, sport, description }
   * @returns {Promise} 생성된 팀 정보
   */
  createTeam: (data) => {
    return apiClient.post('/api/teams', data)
  },

  /**
   * 팀 상세 조회
   * @param {string|number} id - 팀 ID
   * @returns {Promise} 팀 상세 정보
   */
  getTeamById: (id) => {
    return apiClient.get(`/api/teams/${id}`)
  },

  /**
   * 팀 찾기 (초대 코드 등)
   * @param {Object} params - 검색 파라미터 { inviteCode }
   * @returns {Promise} 검색된 팀 정보
   */
  seekTeam: (params) => {
    return apiClient.get('/api/teams/seek', { params })
  },

  /**
   * 팀 가입 신청
   * @param {Object} data - { teamId, inviteCode, position }
   * @returns {Promise} 신청 결과
   */
  joinTeam: (data) => {
    return apiClient.post('/api/teams/join', data)
  },

  /**
   * 가입 신청 승인 (팀장)
   * @param {number} teamId
   * @param {number} requestId
   * @returns {Promise}
   */
  approveRequest: (teamId, requestId) => {
    return apiClient.post(`/api/teams/${teamId}/requests/${requestId}/approve`)
  },

  /**
   * 가입 신청 거절 (팀장)
   * @param {number} teamId
   * @param {number} requestId
   * @returns {Promise}
   */
  rejectRequest: (teamId, requestId) => {
    return apiClient.post(`/api/teams/${teamId}/requests/${requestId}/reject`)
  },
}

export default teamService

import apiClient from './api'

/**
 * Tactic Service
 * 전술 관련 API 호출 함수 모음
 */
export const tacticService = {
  /**
   * 전술 목록 조회
   * @param {Object} params - 필터 { teamId, isPublic, creatorId }
   * @returns {Promise} 전술 목록
   */
  getTactics: (params = {}) => {
    return apiClient.get('/api/tactics', { params })
  },

  /**
   * 전술 상세 조회
   * @param {string|number} id - 전술 ID
   * @returns {Promise} 전술 상세 정보
   */
  getTacticById: (id) => {
    return apiClient.get(`/api/tactics/${id}`)
  },

  /**
   * 전술 생성
   * @param {Object} data - 전술 데이터
   * @returns {Promise} 생성된 전술
   */
  createTactic: (data) => {
    return apiClient.post('/api/tactics', data)
  },

  /**
   * 전술 수정
   * @param {string|number} id - 전술 ID
   * @param {Object} data - 수정할 데이터
   * @returns {Promise} 수정 결과
   */
  updateTactic: (id, data) => {
    return apiClient.put(`/api/tactics/${id}`, data)
  },

  /**
   * 전술 삭제
   * @param {string|number} id - 전술 ID
   * @returns {Promise} 삭제 결과
   */
  deleteTactic: (id) => {
    return apiClient.delete(`/api/tactics/${id}`)
  },
}

export default tacticService

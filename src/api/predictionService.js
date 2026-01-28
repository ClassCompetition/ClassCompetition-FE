import apiClient from './api'

/**
 * Prediction Service
 * 승부 예측 관련 API 호출 함수 모음
 */
export const predictionService = {
  /**
   * 예측 생성
   * @param {Object} data - { matchId, predictedWinnerId, betAmount? }
   * @returns {Promise} 생성된 예측 정보
   */
  createPrediction: (data) => {
    return apiClient.post('/predictions', data)
  },

  /**
   * 내 예측 목록 조회
   * @param {Object} params - 필터 파라미터 { status, page }
   * @returns {Promise} 내 예측 목록
   */
  getMyPredictions: (params = {}) => {
    return apiClient.get('/predictions/my', { params })
  },
  getBettingMatches: () => {
    return apiClient.get('/api/predictions/matches')
  },

  getUserPredictions: (userId) => {
    // 백엔드 API 설계에 따라 '/predictions/user/${userId}' 등으로 바뀔 수 있습니다.
    // 현재는 내 정보를 보는 것이므로 getMyPredictions와 동일하게 작동하도록 설정합니다.
    return apiClient.get('/predictions/my')
  },

  /**
   * 예측 상세 조회
   * @param {string|number} id - 예측 ID
   * @returns {Promise} 예측 상세 정보
   */
  getPredictionById: (id) => {
    return apiClient.get(`/api/predictions/${id}`)
  },

  /**
   * 특정 경기의 예측 통계
   * @param {string|number} matchId - 경기 ID
   * @returns {Promise} 예측 통계 (팀별 예측 비율 등)
   */
  getMatchPredictions: (matchId) => {
    return apiClient.get(`/api/predictions/match/${matchId}`)
  },

  /**
   * 예측 수정 (경기 시작 전)
   * @param {string|number} id - 예측 ID
   * @param {Object} data - 수정할 예측 정보
   * @returns {Promise} 수정 결과
   */
  updatePrediction: (id, data) => {
    return apiClient.put(`/api/predictions/${id}`, data)
  },

  /**
   * 예측 삭제 (경기 시작 전)
   * @param {string|number} id - 예측 ID
   * @returns {Promise} 삭제 결과
   */
  deletePrediction: (id) => {
    return apiClient.delete(`/api/predictions/${id}`)
  },

  /**
   * 예측 통계 (전체)
   * @returns {Promise} 사용자의 전체 예측 통계
   */
  getMyStats: () => {
    return apiClient.get('/predictions/stats')
  },

  /**
   * 리더보드 조회 (예측 성공률 순위)
   * @param {Object} params - { limit, period }
   * @returns {Promise} 리더보드
   */
  getLeaderboard: (params = {}) => {
    return apiClient.get('/predictions/leaderboard', { params })
  },
}

export default predictionService

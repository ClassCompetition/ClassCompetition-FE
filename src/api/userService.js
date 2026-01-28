import apiClient from './api'

/**
 * User Service
 * 사용자 프로필 관련 API 호출 함수 모음
 */
export const userService = {
  /**
   * 내 프로필 조회
   * @returns {Promise} 사용자 프로필 정보
   */
  getProfile: () => {
    return apiClient.get('/users/profile')
  },

  /**
   * 기본 프로필 수정 (닉네임, 학과 등)
   * @param {Object} data - { nickname?, department? }
   * @returns {Promise} 수정된 프로필 정보
   */
  updateProfile: (data) => {
    return apiClient.put('/users/profile', data)
  },

  /**
   * 종목별 프로필 수정
   * @param {string} sportType - 종목 타입 (lol, soccer, basketball, futsal)
   * @param {Object} data - { position?, tier?, champions?, introduction?, characterImageUrl? }
   * @returns {Promise} 수정 결과
   */
  updateSportProfile: (sportType, data) => {
    return apiClient.put(`/users/profile/sports/${sportType}`, data)
  },

  /**
   * 대회 참가 기록 조회
   * @returns {Promise} 대회 참가 이력 리스트
   */
  getTournamentHistory: () => {
    return apiClient.get('/users/profile/tournaments')
  },

  /**
   * 특정 사용자 프로필 조회 (공개 정보)
   * @param {string|number} userId - 사용자 ID
   * @returns {Promise} 사용자 공개 프로필
   */
  getUserById: (userId) => {
    return apiClient.get(`/api/users/${userId}`)
  },

  /**
   * 사용자 통계 조회
   * @returns {Promise} 사용자 통계 (경기 수, 승률 등)
   */
  getMyStats: () => {
    return apiClient.get('/users/stats')
  },

  /**
   * 사용자 활동 내역
   * @param {Object} params - { type?, limit? }
   * @returns {Promise} 활동 내역
   */
  getMyActivity: (params = {}) => {
    return apiClient.get('/users/activity', { params })
  },

  /**
   * 프로필 이미지 업로드
   * @param {File} file - 이미지 파일
   * @returns {Promise} 업로드된 이미지 URL
   */
  uploadProfileImage: async (file) => {
    const formData = new FormData()
    formData.append('image', file)

    return apiClient.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

export default userService

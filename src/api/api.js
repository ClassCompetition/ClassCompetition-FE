// src/api/api.js
import axios from 'axios'

// 1. 환경변수 가져오기 (없으면 기본값)
const envBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

// ⭐️ [핵심 수정] 
// 만약 주소가 '.../api'로 끝나지 않는다면, 강제로 '/api'를 붙여줍니다.
// 공백 제거(.trim)도 추가해서 .env 파일의 실수(띄어쓰기 등)를 방지합니다.
const API_BASE_URL = envBaseUrl.trim().endsWith('/api') 
  ? envBaseUrl.trim() 
  : `${envBaseUrl.trim()}/api`

const apiClient = axios.create({
  baseURL: API_BASE_URL, // 결과: http://localhost:3000/api
  headers: {
    'Content-Type': 'application/json',
  },
})

// 요청 인터셉터 (토큰 자동 추가)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    // ⭐️ 여기 백틱(`)도 잘 들어가 있는지 확인해주세요!
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 응답 인터셉터 (에러 처리)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // 401 에러(인증 실패) 시 로그인 페이지로 튕기기
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default apiClient
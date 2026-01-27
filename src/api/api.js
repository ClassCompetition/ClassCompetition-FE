// src/api/api.js
import axios from 'axios'

// 1. 환경변수 가져오기
const envBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

// 2. BaseURL 설정 (무조건 끝에 /api가 붙도록 보장)
// 예: "http://localhost:3000" -> "http://localhost:3000/api"
// 예: "http://localhost:3000/api" -> "http://localhost:3000/api"
const API_BASE_URL = envBaseUrl.endsWith('/api') 
  ? envBaseUrl 
  : `${envBaseUrl.replace(/\/+$/, '')}/api`;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 요청 인터셉터
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  // ⭐️ [핵심 수정] 조건문 단순화 (강력한 중복 제거)
  // config.baseURL 확인 과정을 생략하고, url이 '/api'로 시작하면 무조건 제거합니다.
  // 우리 BaseURL에는 이미 '/api'가 있기 때문입니다.
  if (config.url && config.url.startsWith('/api')) {
    // '/api' 또는 '/api/'를 빈 문자열 또는 '/'로 치환
    config.url = config.url.replace(/^\/api/, '');
  }

  // 로그로 최종 요청 주소 확인 (디버깅용)
  // console.log(`🚀 Final Request: ${config.baseURL}${config.url}`);

  return config
})

// 응답 인터셉터
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default apiClient
// src/api/api.js
import axios from 'axios'

// (기존 BaseURL 설정 코드 유지...)
const envBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const cleanBaseUrl = envBaseUrl.replace(/\/+$/, '');
const API_BASE_URL = cleanBaseUrl.endsWith('/api') 
  ? cleanBaseUrl 
  : `${cleanBaseUrl}/api`;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 요청 인터셉터
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  
  // [디버깅 로그] 토큰 확인
  console.log(`📤 [API Request] ${config.method.toUpperCase()} ${config.url}`);
  if (token) {
    console.log(`🔑 [API Request] 토큰 포함됨: ${token.substring(0, 10)}...`);
    config.headers.Authorization = `Bearer ${token}`
  } else {
    console.warn(`⚠️ [API Request] 토큰이 없습니다!`);
  }

  // URL 중복 방지 로직 (기존 유지)
  if (config.url?.startsWith('/api/')) {
    if (config.baseURL?.endsWith('/api')) {
      config.url = config.url.replace(/^\/api/, '');
    }
  }

  return config
})

// 응답 인터셉터
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("❌ [API Response Error]", error.response?.status, error.response?.data);
    
    if (error.response?.status === 401) {
      console.warn("🔒 401 에러 감지됨: 로그아웃 처리");
      localStorage.removeItem('token')
      window.location.href = '/login' 
    }
    return Promise.reject(error)
  }
)

export default apiClient
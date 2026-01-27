// src/contexts/UserContext.jsx
import { createContext, useContext, useState, useEffect } from 'react'
import apiClient from '@/api/api'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // 1. 초기 로드 (새로고침 시 실행)
  useEffect(() => {
    const initAuth = async () => {
      // ⭐️ 키 이름을 'token'으로 통일
      const token = localStorage.getItem('token')

      if (!token) {
        setLoading(false)
        return
      }

      try {
        // 토큰이 있으면 유저 정보 가져오기
        const response = await apiClient.get('/auth/me')
        if (response.data.success) {
          const userData = response.data.data;
          // ⭐️ 백엔드의 avatarUrl을 프론트엔드의 characterImageUrl로 확실하게 복사
          userData.characterImageUrl = userData.avatarUrl || userData.characterImage;
          setUser(userData);
        }
      } catch (error) {
        console.error('사용자 정보 로드 실패:', error)
        // 토큰이 만료되었거나 서버 에러(500 등)인 경우 안전하게 로그아웃 처리
        localStorage.removeItem('token')
        setUser(null)
      } finally {
        // ⭐️ 핵심: 성공하든 실패하든 로딩 상태는 무조건 꺼야 함
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const updateUser = (newData) => {
    setUser(prev => (prev ? { ...prev, ...newData } : null))
  }

  // ⭐️ 종목별 프로필 업데이트 함수 추가
  const updateSportProfile = async (sportType, data) => {
    try {
      // 1. API 호출
      // (userService를 여기서 import해서 쓰거나 apiClient 직접 사용)
      await apiClient.put(`/users/profile/sports/${sportType}`, data)

      // 2. 로컬 상태 업데이트
      setUser((prev) => {
        if (!prev) return null
        // 기존 profiles 복사 (없으면 빈 객체)
        const newProfiles = { ...(prev.profiles || {}) }
        // 해당 종목 프로필 업데이트 (기존 값 + 새 값 병합)
        newProfiles[sportType] = { ...(newProfiles[sportType] || {}), ...data }

        return { ...prev, profiles: newProfiles }
      })

      return { success: true }
    } catch (error) {
      console.error('Failed to update sport profile:', error)
      throw error
    }
  }
  
  // 2. 로그인 로직 (소셜/일반 통합)
  const login = async (provider, userData) => {
    try {
      // 일반 로그인과 소셜 로그인을 구분하여 처리 가능
      const endpoint = provider === 'email' ? '/auth/login' : '/auth/social-login'
      const payload = provider === 'email' ? userData : { provider, ...userData }

      const response = await apiClient.post(endpoint, payload)

      if (response.data.success) {
        const { user, token } = response.data.data
        // ⭐️ 중요: 'token'이라는 이름으로 저장
        localStorage.setItem('token', token)
        setUser(user)
        return { success: true }
      }
    } catch (error) {
      console.error('로그인 에러:', error)
      return { 
        success: false, 
        message: error.response?.data?.error?.message || '로그인 실패' 
      }
    }
  }

  // 3. 로그아웃
  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    window.location.href = '/login'
  }

  // 4. 소셜 로그인 래퍼 (기존 코드 호환용)
  const socialLogin = (provider, userData) => login(provider, userData)

  return (
    <UserContext.Provider value={{ user, loading, login, logout, socialLogin, updateUser, updateSportProfile }}>
      {/* 로딩 중일 때 표시할 UI */}
      {loading ? (
        <div className="flex h-screen w-full items-center justify-center font-medium text-muted-foreground">
          로딩 중...
        </div> 
      ) : (
        children
      )}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
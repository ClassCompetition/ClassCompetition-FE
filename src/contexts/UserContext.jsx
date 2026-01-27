// src/contexts/UserContext.jsx
import { createContext, useContext, useState, useEffect } from 'react'
import apiClient from '@/api/api' // 위에서 수정한 api.js 임포트

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // 초기 로딩 시 토큰이 있다면 유저 정보 가져오기
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token')
      if (token) {
        try {
          // 백엔드의 GET /api/auth/me 엔드포인트 호출
          const response = await apiClient.get('/auth/me')
          if (response.data.success) {
            const user = response.data.data
            // 백엔드에서 받은 profiles 배열을 sportProfiles 객체로 변환
            if (user.profiles && Array.isArray(user.profiles)) {
              user.sportProfiles = user.profiles.reduce((acc, profile) => {
                acc[profile.sportType] = profile
                return acc
              }, {})
            }
            setUser(user)
          }
        } catch (error) {
          console.error('Failed to fetch user:', error)
          localStorage.removeItem('token')
          setUser(null)
        }
      }
      setLoading(false)
    }
    initAuth()
  }, [])

  // 로그인 함수
  const login = async (email, password) => {
    try {
      const response = await apiClient.post('/api/auth/social-login', { email, password })
      if (response.data.success) {
        const { user, token } = response.data.data

        // 백엔드에서 받은 profiles 배열을 sportProfiles 객체로 변환
        if (user.profiles && Array.isArray(user.profiles)) {
          user.sportProfiles = user.profiles.reduce((acc, profile) => {
            acc[profile.sportType] = profile
            return acc
          }, {})
        }

        localStorage.setItem('token', token)
        setUser(user)
        return { success: true }
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.error?.message || '로그인에 실패했습니다.',
      }
    }
  }

  // 회원가입 함수
  const register = async (email, password, name) => {
    try {
      const response = await apiClient.post('/auth/register', { email, password, name })
      if (response.data.success) {
        const { user, token } = response.data.data

        // 백엔드에서 받은 profiles 배열을 sportProfiles 객체로 변환
        if (user.profiles && Array.isArray(user.profiles)) {
          user.sportProfiles = user.profiles.reduce((acc, profile) => {
            acc[profile.sportType] = profile
            return acc
          }, {})
        }

        localStorage.setItem('token', token)
        setUser(user)
        return { success: true }
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.error?.message || '회원가입에 실패했습니다.',
      }
    }
  }

  // 로그아웃 함수
  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    window.location.href = '/login'
  }

  // 프로필 업데이트 (예: 종목별 프로필 등)
  const updateUser = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  // 종목별 프로필 업데이트
  const updateSportProfile = async (sportType, data) => {
    try {
      // API 호출 (userService 사용)
      await apiClient.put(`/api/users/profile/sports/${sportType}`, data)

      // 로컬 상태 업데이트
      setUser((prev) => {
        const newProfiles = { ...(prev.sportProfiles || {}) }
        newProfiles[sportType] = { ...newProfiles[sportType], ...data }
        return { ...prev, sportProfiles: newProfiles }
      })

      return { success: true }
    } catch (error) {
      console.error('Failed to update sport profile:', error)
      return {
        success: false,
        message: error.response?.data?.error?.message || '프로필 업데이트 실패',
      }
    }
  }

  const socialLogin = async (provider, providerData) => {
    try {
      const response = await apiClient.post('api/auth/social-login', {
        provider,
        ...providerData, // email, name, providerId
      })

      if (response.data.success) {
        const { user, token } = response.data.data

        // 백엔드에서 받은 profiles 배열을 sportProfiles 객체로 변환 (백엔드가 배열로 줄 경우)
        if (user.profiles && Array.isArray(user.profiles)) {
          user.sportProfiles = user.profiles.reduce((acc, profile) => {
            acc[profile.sportType] = profile
            return acc
          }, {})
        }

        localStorage.setItem('token', token)
        setUser(user)
        return { success: true }
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.error?.message || '소셜 로그인 실패',
      }
    }
  }

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        register,
        socialLogin,
        updateUser,
        updateSportProfile,
      }}
    >
      {!loading && children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

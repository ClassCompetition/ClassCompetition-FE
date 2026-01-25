import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    // 로컬 스토리지에서 유저 정보 불러오기
    const savedUser = localStorage.getItem('user')
    const defaultUser = {
      id: '1',
      name: '김철수',
      email: 'kim@university.ac.kr',
      nickname: 'Tiger철수',
      department: '컴퓨터공학과',
      avatar: null,
      points: 1500,
      sportProfiles: {
        general: null, // 일반 스포츠 (축구, 풋살, 농구)
        lol: null, // 리그 오브 레전드
      },
    }

    if (savedUser) {
      const parsed = JSON.parse(savedUser)
      // 기존 데이터에 sportProfiles가 없거나 구조가 다르면 새 구조로 변경
      if (!parsed.sportProfiles) {
        parsed.sportProfiles = {
          general: null,
          lol: null,
        }
      } else {
        // 기존 soccer, futsal, basketball을 general로 통합
        if (
          !parsed.sportProfiles.general &&
          (parsed.sportProfiles.soccer ||
            parsed.sportProfiles.futsal ||
            parsed.sportProfiles.basketball)
        ) {
          // 먼저 입력된 것을 general로 사용
          parsed.sportProfiles.general =
            parsed.sportProfiles.soccer ||
            parsed.sportProfiles.futsal ||
            parsed.sportProfiles.basketball
          delete parsed.sportProfiles.soccer
          delete parsed.sportProfiles.futsal
          delete parsed.sportProfiles.basketball
        }
        // general과 lol만 유지
        parsed.sportProfiles = {
          general: parsed.sportProfiles.general || null,
          lol: parsed.sportProfiles.lol || null,
        }
      }
      return parsed
    }
    return defaultUser
  })

  // 유저 정보가 변경될 때마다 로컬 스토리지에 저장
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user))
  }, [user])

  const updateUser = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const updateAvatar = (avatarUrl) => {
    setUser((prev) => ({ ...prev, avatar: avatarUrl }))
  }

  const updateSportProfile = (sport, profileData) => {
    setUser((prev) => ({
      ...prev,
      sportProfiles: {
        ...prev.sportProfiles,
        [sport]: profileData,
      },
    }))
  }

  return (
    <UserContext.Provider value={{ user, updateUser, updateAvatar, updateSportProfile }}>
      {children}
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

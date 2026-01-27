// src/pages/Tactics.jsx
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import apiClient from '@/api/api' // API 연결
import { useUser } from '@/contexts/UserContext' // 유저 정보

import { TacticsHub } from '@/components/tactics/TacticsHub'
import { TeamTacticsList } from '@/components/tactics/TeamTacticsList'
import { TacticsEditorContainer } from '@/components/tactics/TacticsEditorContainer'
import { Loader2 } from 'lucide-react'

export default function Tactics() {
  const location = useLocation()
  const { user } = useUser()
  
  const [view, setView] = useState('hub') // 'hub' | 'list' | 'editor'
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [selectedTacticId, setSelectedTacticId] = useState(null)
  const [tacticsList, setTacticsList] = useState([]) // ⭐️ API에서 불러온 전술 목록
  const [loading, setLoading] = useState(false)
  
  // [핵심] 읽기 전용 모드
  const [isReadOnly, setIsReadOnly] = useState(false)

  // 1. 초기 로드 (URL state로 팀 정보가 넘어오면 바로 리스트 진입)
  useEffect(() => {
    if (location.state?.team) {
      const team = location.state.team
      setSelectedTeam(team)
      setView('list')
      fetchTactics(team.id) // 해당 팀의 전술 로드
    }
  }, [location.state])

  // 2. 전술 목록 불러오기 (API)
  const fetchTactics = async (teamId = null) => {
    setLoading(true)
    try {
      // 팀 ID가 있으면 팀 전술, 없으면 개인 전술 조회
      const query = teamId ? `?teamId=${teamId}` : ''
      const response = await apiClient.get(`/tactics${query}`)
      
      if (response.data.success) {
        setTacticsList(response.data.data)
      }
    } catch (error) {
      console.error("전술 로딩 실패:", error)
    } finally {
      setLoading(false)
    }
  }

  // A. Hub -> Sandbox (개인 연습장)
  const handleGoToSandbox = () => {
    setSelectedTeam(null)
    setSelectedTacticId(null)
    setIsReadOnly(false)
    setView('editor')
  }

  // B. Hub -> List (팀 전술 목록 보기)
  const handleViewTeamTactics = (team) => {
    setSelectedTeam(team)
    setView('list')
    fetchTactics(team.id) // API 호출
  }

  // C. Hub/List -> Editor (새 전술 생성)
  const handleCreateNewTactic = (team) => {
    setSelectedTeam(team)
    setSelectedTacticId(null)
    setIsReadOnly(false)
    setView('editor')
  }

  // D. List -> Editor (기존 전술 열기)
  const handleOpenTactic = (team, tacticId) => {
    const targetTactic = tacticsList.find((t) => t.id === tacticId)
    
    // 내 전술인지 확인 (creatorId 비교)
    // 주의: 백엔드는 number, user.id는 string일 수 있음
    const isMine = targetTactic ? targetTactic.creatorId == user.id : false

    setSelectedTeam(team)
    setSelectedTacticId(tacticId)
    setIsReadOnly(!isMine) // 남의 것은 읽기 전용
    setView('editor')
  }

  // 뒤로 가기
  const handleBack = () => {
    if (view === 'editor') {
      if (selectedTeam) {
        setView('list')
        fetchTactics(selectedTeam.id) // 목록 갱신
      } else {
        setView('hub')
      }
    } else if (view === 'list') {
      setView('hub')
      setSelectedTeam(null)
    }
  }

  // 렌더링
  if (view === 'hub') {
    return (
      <TacticsHub
        onNavigateSandbox={handleGoToSandbox}
        onViewTeamTactics={handleViewTeamTactics} // 여기선 내 팀 목록이 필요함 (API 연결 필요)
        onCreateNewTactic={handleCreateNewTactic}
      />
    )
  }

  if (view === 'list') {
    return (
      <TeamTacticsList
        team={selectedTeam}
        currentUser={user}
        savedTactics={tacticsList} // ⭐️ API 데이터 전달
        loading={loading}
        onBack={handleBack}
        onOpenTactic={handleOpenTactic}
        onCreateNew={handleCreateNewTactic}
      />
    )
  }

  return (
    <TacticsEditorContainer
      mode={selectedTeam ? 'team' : 'sandbox'}
      team={selectedTeam}
      // 수정 모드면 리스트에서 찾아서 전달, 새 전술이면 null
      initialData={tacticsList.find((t) => t.id === selectedTacticId)}
      isReadOnly={isReadOnly}
      onBack={handleBack}
    />
  )
}
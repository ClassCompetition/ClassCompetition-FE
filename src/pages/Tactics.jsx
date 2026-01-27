// src/pages/Tactics.jsx
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import apiClient from '@/api/api' 
import { useUser } from '@/contexts/UserContext'

import { TacticsHub } from '@/components/tactics/TacticsHub'
import { TeamTacticsList } from '@/components/tactics/TeamTacticsList'
import { TacticsEditorContainer } from '@/components/tactics/TacticsEditorContainer'
import { Loader2 } from 'lucide-react'

export default function Tactics() {
  const location = useLocation()
  const { user } = useUser()
  
  const [view, setView] = useState('hub')
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [selectedTacticId, setSelectedTacticId] = useState(null)
  const [tacticsList, setTacticsList] = useState([])
  const [loading, setLoading] = useState(false)
  
  const [isReadOnly, setIsReadOnly] = useState(false)

  // 1. 초기 로드
  useEffect(() => {
    if (location.state?.team) {
      const team = location.state.team
      setSelectedTeam(team)
      setView('list')
      // 들어오자마자 최신 정보 한 번 더 조회 (대표전술 ID 싱크 맞추기 위해)
      fetchTeamInfo(team.id); 
      fetchTactics(team.id)
    }
  }, [location.state])

  // 2. 전술 목록 불러오기
  const fetchTactics = async (teamId = null) => {
    setLoading(true)
    try {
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

  // ⭐️ [신규 추가] 팀 정보만 조용히 새로고침하는 함수
  const fetchTeamInfo = async (teamId) => {
    if (!teamId) return;
    try {
      const res = await apiClient.get(`/teams/${teamId}`);
      if (res.data.success) {
        // 서버에서 받은 최신 정보(representativeTacticId 포함)로 덮어쓰기
        setSelectedTeam(res.data.data); 
      }
    } catch (error) {
      console.error("팀 정보 갱신 실패:", error);
    }
  }

  // 대표 전술 설정 후 호출될 함수
  const handleUpdateTeamData = () => {
    if (selectedTeam) {
      fetchTeamInfo(selectedTeam.id);
      fetchTactics(selectedTeam.id); // 전술 목록도 혹시 모르니 갱신
    }
  }

  const handleGoToSandbox = () => { setSelectedTeam(null); setSelectedTacticId(null); setIsReadOnly(false); setView('editor'); }
  const handleViewTeamTactics = (team) => { 
    setSelectedTeam(team); 
    setView('list'); 
    fetchTeamInfo(team.id); // 목록 들어갈 때 최신 정보 조회
    fetchTactics(team.id); 
  }
  const handleCreateNewTactic = (team) => { setSelectedTeam(team); setSelectedTacticId(null); setIsReadOnly(false); setView('editor'); }
  
  const handleOpenTactic = (team, tacticId) => {
    const targetTactic = tacticsList.find((t) => t.id === tacticId)
    const isMine = targetTactic ? targetTactic.creatorId == user.id : false
    setSelectedTeam(team)
    setSelectedTacticId(tacticId)
    setIsReadOnly(!isMine)
    setView('editor')
  }

  const handleBack = () => {
    if (view === 'editor') {
      if (selectedTeam) {
        setView('list')
        fetchTactics(selectedTeam.id)
        fetchTeamInfo(selectedTeam.id) // 뒤로 올 때도 갱신
      } else {
        setView('hub')
      }
    } else if (view === 'list') {
      setView('hub')
      setSelectedTeam(null)
    }
  }

  if (view === 'hub') {
    return (
      <TacticsHub
        onNavigateSandbox={handleGoToSandbox}
        onViewTeamTactics={handleViewTeamTactics}
        onCreateNewTactic={handleCreateNewTactic}
      />
    )
  }

  if (view === 'list') {
    return (
      <TeamTacticsList
        team={selectedTeam}
        currentUser={user}
        savedTactics={tacticsList}
        loading={loading}
        onBack={handleBack}
        onOpenTactic={handleOpenTactic}
        onCreateNew={handleCreateNewTactic}
        // ⭐️ [핵심] 여기에 갱신 함수를 전달!
        onUpdateTeamData={handleUpdateTeamData} 
      />
    )
  }

  return (
    <TacticsEditorContainer
      mode={selectedTeam ? 'team' : 'sandbox'}
      team={selectedTeam}
      initialData={tacticsList.find((t) => t.id === selectedTacticId)}
      isReadOnly={isReadOnly}
      onBack={handleBack}
    />
  )
}
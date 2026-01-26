import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { TacticsHub } from '@/components/tactics/TacticsHub'
import { TeamTacticsList } from '@/components/tactics/TeamTacticsList'
import { TacticsEditorContainer } from '@/components/tactics/TacticsEditorContainer'
import { CURRENT_USER, MOCK_SAVED_TACTICS } from '@/data/mockData'

export default function Tactics() {
  const location = useLocation()
  const [view, setView] = useState('hub')
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [selectedTacticId, setSelectedTacticId] = useState(null)

  // URL state로 들어온 값이 있으면 처리
  useEffect(() => {
    if (location.state?.teamId) {
      // MOCK_TEAMS 찾기 로직이 필요한데, 여기서는 selectedTeam에 team 객체 전체가 필요함.
      // 하지만 TacticsHub에서 MOCK_TEAMS를 불러오고 있음.
      // 여기서도 데이터를 import하거나, 이전 페이지에서 객체를 넘겨주어야 함.
      // 지금은 일단 location.state.team 객체가 있다고 가정하거나, mockData에서 찾음.
      const team = location.state.team
      if (team) {
        setSelectedTeam(team)
        setView('list')
      }
    }
  }, [location.state])

  // [핵심] 읽기 전용 모드 상태 추가
  const [isReadOnly, setIsReadOnly] = useState(false)

  // 1. Hub -> Sandbox
  const handleGoToSandbox = () => {
    setSelectedTeam(null)
    setSelectedTacticId(null)
    setIsReadOnly(false) // 연습장은 항상 수정 가능
    setView('editor')
  }

  // 2. Hub -> List
  const handleViewTeamTactics = (team) => {
    setSelectedTeam(team)
    setView('list')
  }

  // 3. Hub/List -> Editor (새 전술 생성)
  const handleCreateNewTactic = (team) => {
    setSelectedTeam(team)
    setSelectedTacticId(null)
    setIsReadOnly(false) // 새 전술은 수정 가능
    setView('editor')
  }

  // 4. List -> Editor (기존 전술 열기)
  const handleOpenTactic = (team, tacticId) => {
    // 전술 찾기
    const targetTactic = MOCK_SAVED_TACTICS.find((t) => t.id === tacticId)

    // 내 것인지 확인 (없으면 안전하게 false)
    const isMine = targetTactic ? targetTactic.creatorId === CURRENT_USER.id : false

    setSelectedTeam(team)
    setSelectedTacticId(tacticId)

    // [핵심] 내 것이 아니면 읽기 전용(true), 내 것이면 수정 가능(false)
    setIsReadOnly(!isMine)

    setView('editor')
  }

  // 뒤로 가기
  const handleBack = () => {
    if (view === 'editor') {
      selectedTeam ? setView('list') : setView('hub')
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
        onViewTeamTactics={handleViewTeamTactics}
        onCreateNewTactic={handleCreateNewTactic}
      />
    )
  }

  if (view === 'list') {
    return (
      <TeamTacticsList
        team={selectedTeam}
        currentUser={CURRENT_USER} // 유저 정보 전달
        savedTactics={MOCK_SAVED_TACTICS} // 전술 목록 전달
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
      initialData={MOCK_SAVED_TACTICS.find((t) => t.id === selectedTacticId)}
      isReadOnly={isReadOnly} // [핵심] 읽기 전용 여부 전달
      onBack={handleBack}
    />
  )
}

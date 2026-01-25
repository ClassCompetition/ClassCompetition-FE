import { useState } from 'react'
import { TacticsHub } from '@/components/tactics/TacticsHub'
import { TeamTacticsList } from '@/components/tactics/TeamTacticsList'
import { TacticsEditorContainer } from '@/components/tactics/TacticsEditorContainer'

// [데이터 중앙 관리] 목업 데이터는 여기서 한 번만 정의해서 자식들에게 내려줍니다.
const CURRENT_USER = {
  id: 101,
  name: '손흥민',
}

const MOCK_SAVED_TACTICS = [
  {
    id: 1,
    creatorId: 101,
    creatorName: '손흥민',
    date: '2024-03-15',
    type: 'formation',
    isPublic: true,
  },
  {
    id: 2,
    creatorId: 102,
    creatorName: '이강인',
    date: '2024-03-10',
    type: 'strategy',
    isPublic: false,
  },
  {
    id: 3,
    creatorId: 103,
    creatorName: '김민재',
    date: '2024-03-01',
    type: 'setpiece',
    isPublic: true,
  },
]

export default function Tactics() {
  const [view, setView] = useState('hub')
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [selectedTacticId, setSelectedTacticId] = useState(null)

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

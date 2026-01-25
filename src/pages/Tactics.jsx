import { useState } from 'react'
import { TacticsHub } from '@/components/tactics/TacticsHub'
import { TacticsEditorContainer } from '@/components/tactics/TacticsEditorContainer'

export default function Tactics() {
  // view state: 'hub' | 'sandbox' | 'team'
  const [view, setView] = useState('hub')
  const [selectedTeam, setSelectedTeam] = useState(null)

  // 1. 연습장 모드
  const handleGoToSandbox = () => {
    setSelectedTeam(null)
    setView('sandbox')
  }

  // 2. 팀 전술 편집 모드
  const handleGoToTeam = (team) => {
    setSelectedTeam(team)
    setView('team')
  }

  // 3. 다시 허브(메인)
  const handleBack = () => {
    setView('hub')
    setSelectedTeam(null)
  }

  // 화면 렌더링 분기
  if (view === 'hub') {
    return <TacticsHub onNavigateSandbox={handleGoToSandbox} onNavigateTeam={handleGoToTeam} />
  }

  return (
    <TacticsEditorContainer
      mode={view} // 'sandbox' 또는 'team'
      team={selectedTeam}
      onBack={handleBack}
    />
  )
}

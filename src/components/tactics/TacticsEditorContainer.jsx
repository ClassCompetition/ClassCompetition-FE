import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Save, RotateCcw } from 'lucide-react'
import { TacticalBoardV0 } from '@/components/tactics/TacticalBoardV0'
import { TacticsControls } from '@/components/tactics/TacticsControls'
import { initialPositions } from '@/components/tactics/boardUtils'

export function TacticsEditorContainer({ mode, team, onBack }) {
  const [boardType, setBoardType] = useState(team?.sport || 'soccer')
  const [positions, setPositions] = useState(initialPositions[boardType] || [])
  const [isPublic, setIsPublic] = useState(false)
  const [draggingId, setDraggingId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  // 종목 변경
  const handleBoardTypeChange = (type) => {
    setBoardType(type)
    setPositions(initialPositions[type])
  }

  const MOCK_TEAM_MEMBERS = [
    { id: 101, name: '김철수' },
    { id: 102, name: '이영희' },
    { id: 103, name: '박민수' },
    { id: 104, name: '손흥민' },
    { id: 105, name: '페이커' },
  ]

  const handlePlayerUpdate = (id, newName) => {
    setPositions((prev) => prev.map((p) => (p.id === id ? { ...p, name: newName } : p)))
  }

  // (실제 개발 시에는 team.members가 있다면 그걸 사용)
  const currentTeamMembers = team?.membersList || MOCK_TEAM_MEMBERS

  // 위치 변경 (TacticalBoardV0로 전달)
  const handlePositionChange = (id, x, y) => {
    setPositions((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)))
  }

  // 저장 (팀 모드일 때만 작동)
  const handleSave = async () => {
    if (mode === 'sandbox') return
    setIsSaving(true)
    console.log(`Saving tactic for team ${team.name}...`, positions)
    // TODO: 실제 DB 저장 로직 추가 (Supabase update)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    alert('저장되었습니다!')
  }

  return (
    <div className='w-full max-w-[1600px] mr-auto space-y-4 animate-in slide-in-from-right-4 duration-300'>
      {/* 1. 에디터 헤더 */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6'>
        <div className='flex items-center gap-4'>
          <Button variant='ghost' size='icon' onClick={onBack}>
            <ArrowLeft className='w-5 h-5' />
          </Button>
          <div>
            <h1 className='text-2xl font-bold flex items-center gap-2'>
              {mode === 'sandbox' ? '⚡ Practice Mode' : `🛡️ ${team.name} Tactics`}
            </h1>
            <p className='text-muted-foreground text-sm'>
              {mode === 'sandbox'
                ? '자유 연습 모드입니다.'
                : '팀 전술을 수정하고 저장할 수 있습니다.'}
            </p>
          </div>
        </div>

        <div className='flex gap-2'>
          <Button variant='outline' onClick={() => setPositions(initialPositions[boardType])}>
            <RotateCcw className='w-4 h-4 mr-2' />
            초기화
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            style={{ backgroundColor: '#529DCB', color: 'white' }}
          >
            <Save className='w-4 h-4 mr-2' />
            {isSaving ? '저장 중...' : '저장하기'}
          </Button>
        </div>
      </div>

      {/* 2. 메인 컨텐츠 (컨트롤 + 보드) */}
      <div className='grid gap-6 lg:grid-cols-4'>
        <TacticsControls
          mode={mode}
          teamMembers={currentTeamMembers} // 팀 모드일 때 쓸 멤버 리스트
          onPlayerUpdate={handlePlayerUpdate} // 이름 변경 함수
          boardType={boardType}
          onBoardTypeChange={handleBoardTypeChange}
          isPublic={isPublic}
          onPublicChange={setIsPublic}
          positions={positions}
        />

        <TacticalBoardV0
          boardType={boardType}
          positions={positions}
          onPositionChange={handlePositionChange}
          draggingId={draggingId}
          onDraggingChange={setDraggingId}
        />
      </div>
    </div>
  )
}

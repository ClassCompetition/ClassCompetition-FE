import { toPng } from 'html-to-image'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Save, RotateCcw, Camera } from 'lucide-react'
import { TacticalBoard } from '@/components/tactics/TacticalBoard'
import { TacticsControls } from '@/components/tactics/TacticsControls'
import { initialPositions } from '@/components/tactics/boardUtils'
import { getColorByRole, getRoleFromCoords } from '@/components/tactics/boardUtils'

export function TacticsEditorContainer({ mode, team, initialData, isReadOnly, onBack }) {
  const [boardType, setBoardType] = useState(
    initialData?.type && ['soccer', 'futsal', 'basketball', 'lol'].includes(initialData.type)
      ? initialData.type
      : (team?.sportType || team?.sport || 'soccer').toLowerCase(),
  )
  const [positions, setPositions] = useState(initialPositions[boardType] || [])
  const [isPublic, setIsPublic] = useState(initialData?.isPublic ?? false) // 초기값 설정
  const [tacticName, setTacticName] = useState(initialData?.name || '') // 전술명 상태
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

  const getDescription = () => {
    if (mode === 'sandbox') return '자유 연습 모드입니다.'
    if (isReadOnly) return '팀원의 전술은 조회만 가능합니다.'
    return '전술을 수정하고 저장할 수 있습니다.'
  }

  // (실제 개발 시에는 team.members가 있다면 그걸 사용)
  const currentTeamMembers = team?.membersList || MOCK_TEAM_MEMBERS

  // 위치 변경 (TacticalBoardV0로 전달)
  const handlePositionChange = (id, x, y) => {
    setPositions((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          // [수정] LoL은 위치가 바뀌어도 역할(포지션)이 바뀌지 않음 (고정)
          if (boardType === 'lol') {
            return {
              ...p,
              x,
              y,
            }
          }

          // 1. 새로운 좌표에 맞는 역할(Role) 계산
          const newRole = getRoleFromCoords(x, y, boardType)

          // 2. 역할에 따라 색상도 변경
          const newColor = getColorByRole(newRole)

          return {
            ...p,
            x,
            y,
            role: newRole,
            color: newColor,
            name: p.name, // 이름 유지
          }
        }
        return p
      }),
    )
  }

  // [이미지 다운로드] - html-to-image 사용
  const handleDownloadImage = async () => {
    // [수정 1] TacticalBoard.jsx 안에 실제로 존재하는 ID를 타겟팅합니다.
    const element = document.getElementById('tactical-board-inner')

    if (!element) {
      alert('캡처할 영역을 찾을 수 없습니다.')
      return
    }

    try {
      // [수정 2] 캡처 직전 로딩 대기 (LoL 맵 이미지가 렌더링될 시간 확보)
      await new Promise((resolve) => setTimeout(resolve, 100))

      const dataUrl = await toPng(element, {
        cacheBust: true, // 캐시 무시하고 이미지 새로 불러오기
        pixelRatio: 2, // 고화질
        backgroundColor: '#ffffff', // 투명 배경 방지
        // 아래 옵션들이 외부 이미지(LoL맵) 로딩 실패를 방지합니다.
        skipAutoScale: true,
        style: {
          // 캡처 시 강제로 크기를 확보하여 '빈 파일' 오류 방지
          width: element.offsetWidth + 'px',
          height: element.offsetHeight + 'px',
        },
      })

      const link = document.createElement('a')
      link.download = `tactics-${boardType}-${Date.now()}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Image capture failed:', err)
      alert('이미지 저장 중 오류가 발생했습니다. 다시 시도해 주세요.')
    }
  }

  // 저장 (팀 모드일 때만 작동)
  const handleSave = async () => {
    if (isReadOnly) return
    if (mode === 'sandbox') return
    setIsSaving(true)
    console.log(`Saving tactic for team ${team.name}...`, positions)
    // TODO: 실제 DB 저장 로직 추가 (Supabase update)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    alert('저장되었습니다!')
  }

  // DB 저장이 가능한 조건: 'team' 모드이고, 읽기 전용이 아닐 때
  const canSaveToDb = mode === 'team' && !isReadOnly

  return (
    <div className='w-full max-w-[1600px] mr-auto space-y-4 animate-in slide-in-from-right-4 duration-300'>
      {/* 1. 에디터 헤더 */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6'>
        <div className='flex items-center gap-4'>
          <Button variant='ghost' size='icon' onClick={onBack}>
            <ArrowLeft className='w-5 h-5' />
          </Button>
          <div>
            <div className='flex items-center gap-4'>
              <h1 className='text-2xl font-bold flex items-center gap-2'>
                {mode === 'sandbox' ? '⚡ Practice Mode' : `🛡️ Tactic`}
              </h1>
              <div>
                <h1 className='text-2xl font-bold flex items-center gap-2'>
                  {/* 읽기 전용일 때 뱃지 표시 */}
                  {isReadOnly && (
                    <span className='bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded'>
                      View Only
                    </span>
                  )}
                </h1>
              </div>
            </div>
            <p className='text-muted-foreground text-sm'>{getDescription()}</p>
          </div>
        </div>

        <div className='flex gap-2'>
          <Button variant='outline' onClick={() => setPositions(initialPositions[boardType])}>
            <RotateCcw className='w-4 h-4 mr-2' />
            초기화
          </Button>

          {/* 이미지 저장 버튼 (항상 노출) */}
          <Button variant='outline' onClick={handleDownloadImage}>
            <Camera className='w-4 h-4 mr-2' />
            이미지 저장
          </Button>

          {/* DB 저장 버튼 (조건부 노출) */}
          {canSaveToDb && (
            <Button
              onClick={handleSave}
              disabled={isSaving}
              style={{ backgroundColor: '#529DCB', color: 'white' }}
            >
              <Save className='w-4 h-4 mr-2' />
              {isSaving ? '저장 중...' : '저장하기'}
            </Button>
          )}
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
          isReadOnly={isReadOnly}
          isTeamMode={!!team} // 팀 모드인지 전달
          tacticName={tacticName} // 전술명
          onTacticNameChange={setTacticName} // 전술명 변경 함수
        />

        {/* 캡처 대상 영역 (ID 부여) */}
        <div id='tactics-board-capture' className='contents lg:col-span-3'>
          <TacticalBoard
            boardType={boardType}
            positions={positions}
            onPositionChange={handlePositionChange}
            draggingId={draggingId}
            onDraggingChange={setDraggingId}
            isReadOnly={isReadOnly}
          />
        </div>
      </div>
    </div>
  )
}

import { toPng } from 'html-to-image'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Save, RotateCcw, Camera } from 'lucide-react'
import { TacticalBoard } from '@/components/tactics/TacticalBoard'
import { TacticsControls } from '@/components/tactics/TacticsControls'
import { initialPositions } from '@/components/tactics/boardUtils'
import { getColorByRole, getRoleFromCoords } from '@/components/tactics/boardUtils'
import apiClient from '@/api/api' // API 연결

export function TacticsEditorContainer({ mode, team, initialData, isReadOnly, onBack }) {
  const [boardType, setBoardType] = useState(
    initialData?.boardType || // DB 필드명 우선
    (team?.sportType || team?.sport || 'soccer').toLowerCase(),
  )
  const [positions, setPositions] = useState(initialData?.positions || initialPositions[boardType] || [])
  const [isPublic, setIsPublic] = useState(initialData?.isPublic ?? false)
  const [tacticName, setTacticName] = useState(initialData?.name || '')
  const [draggingId, setDraggingId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  
  // 팀원 목록 상태 (드롭다운용)
  const [teamMembers, setTeamMembers] = useState([])

  // 1. 팀 모드일 때, 팀원 명단 불러오기 (팀 상세 API 호출)
  useEffect(() => {
    const fetchTeamMembers = async () => {
      if (mode === 'team' && team?.id) {
        try {
          // 이미 멤버가 있으면(TeamDetail에서 넘어온 경우) 그대로 사용
          if (team.members && team.members.length > 0) {
             // 데이터 구조 정규화: { id: userId, name: userName }
             const formatted = team.members.map(m => ({ 
               id: m.user?.id || m.userId, 
               name: m.user?.name || 'Unknown' 
             }));
             setTeamMembers(formatted);
             return;
          }

          // 멤버 정보가 없으면(TacticsHub에서 넘어온 경우) API로 조회
          const response = await apiClient.get(`/teams/${team.id}`)
          if (response.data.success) {
            const members = response.data.data.members.map(m => ({
              id: m.user.id,
              name: m.user.name
            }));
            setTeamMembers(members)
          }
        } catch (error) {
          console.error("팀원 정보 로딩 실패:", error)
        }
      }
    }
    fetchTeamMembers()
  }, [mode, team])

  // 종목 변경
  const handleBoardTypeChange = (type) => {
    setBoardType(type)
    setPositions(initialPositions[type])
  }

  const handlePlayerUpdate = (id, newName) => {
    setPositions((prev) => prev.map((p) => (p.id === id ? { ...p, name: newName } : p)))
  }

  const getDescription = () => {
    if (mode === 'sandbox') return '자유 연습 모드입니다.'
    if (isReadOnly) return '팀원의 전술은 조회만 가능합니다.'
    return '전술을 수정하고 저장할 수 있습니다.'
  }

  // 위치 변경
  const handlePositionChange = (id, x, y) => {
    setPositions((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          if (boardType === 'lol') {
            return { ...p, x, y }
          }
          const newRole = getRoleFromCoords(x, y, boardType)
          const newColor = getColorByRole(newRole)
          return { ...p, x, y, role: newRole, color: newColor, name: p.name }
        }
        return p
      }),
    )
  }

  // 이미지 다운로드
  const handleDownloadImage = async () => {
    const element = document.getElementById('tactical-board-inner')
    if (!element) {
      alert('캡처할 영역을 찾을 수 없습니다.')
      return
    }
    try {
      await new Promise((resolve) => setTimeout(resolve, 100))
      const dataUrl = await toPng(element, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
        skipAutoScale: true,
        style: {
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
      alert('이미지 저장 실패')
    }
  }

  // ⭐️ [핵심] API 저장 핸들러
  const handleSave = async () => {
    if (isReadOnly) return
    if (mode === 'sandbox') {
        alert("연습 모드에서는 저장할 수 없습니다. 팀 전술로 생성해주세요.")
        return;
    }
    if (!tacticName.trim()) {
        alert("전술 이름을 입력해주세요.")
        return;
    }

    setIsSaving(true)
    try {
        const payload = {
            teamId: team?.id,
            name: tacticName,
            boardType,
            isPublic,
            positions,
            type: 'formation'
        }

        if (initialData?.id) {
            // 수정 (PUT)
            await apiClient.put(`/tactics/${initialData.id}`, payload)
            alert('전술이 수정되었습니다!')
        } else {
            // 생성 (POST)
            await apiClient.post('/tactics', payload)
            alert('새 전술이 저장되었습니다!')
        }
        onBack() // 목록으로 돌아가기
    } catch (error) {
        console.error("전술 저장 실패:", error)
        alert(error.response?.data?.error?.message || "저장에 실패했습니다.")
    } finally {
        setIsSaving(false)
    }
  }

  const canSaveToDb = mode === 'team' && !isReadOnly

  return (
    <div className='w-full max-w-[1600px] mr-auto space-y-4 animate-in slide-in-from-right-4 duration-300'>
      {/* 헤더 */}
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

          <Button variant='outline' onClick={handleDownloadImage}>
            <Camera className='w-4 h-4 mr-2' />
            이미지 저장
          </Button>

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

      {/* 메인 컨텐츠 */}
      <div className='grid gap-6 lg:grid-cols-4'>
        <TacticsControls
          mode={mode}
          teamMembers={teamMembers} // ⭐️ API에서 불러온 팀원 목록 전달
          onPlayerUpdate={handlePlayerUpdate}
          boardType={boardType}
          onBoardTypeChange={handleBoardTypeChange}
          isPublic={isPublic}
          onPublicChange={setIsPublic}
          positions={positions}
          isReadOnly={isReadOnly}
          isTeamMode={!!team}
          tacticName={tacticName}
          onTacticNameChange={setTacticName}
        />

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
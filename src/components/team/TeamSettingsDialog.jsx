import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
// import { ScrollArea } from '@/components/ui/scroll-area' // 파일이 없어서 제거

export function TeamSettingsDialog({ isOpen, onClose, teamData, members, onUpdateTeam }) {
  const [editedName, setEditedName] = useState('')
  const [editedDescription, setEditedDescription] = useState('')
  const [editedMembers, setEditedMembers] = useState([])
  const [isSaving, setIsSaving] = useState(false)

  // Helper to normalize position strings to match dropdown options
  const normalizePosition = (sportType, position) => {
    if (!position) return ''
    const sport = sportType?.toLowerCase()

    if (sport === 'lol') {
      const map = {
        top: 'TOP',
        jungle: 'JGL',
        mid: 'MID',
        support: 'SUP',
        adc: 'ADC',
        sub: 'Sub',
      }
      return map[position.toLowerCase()] || position
    }
    return position
  }

  // 다이얼로그가 열릴 때 초기 데이터 로드
  useEffect(() => {
    if (isOpen && teamData) {
      setEditedName(teamData.name)
      setEditedDescription(teamData.description || '')
      setEditedMembers(
        members.map((m) => ({
          ...m,
          position: normalizePosition(teamData.sportType || teamData.sport, m.position),
        })),
      )
    }
  }, [isOpen, teamData, members])

  const handleMemberPositionChange = (memberId, newPosition) => {
    setEditedMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, position: newPosition } : m)),
    )
  }

  const handleSave = async () => {
    setIsSaving(true)
    // 실제 API 호출 시뮬레이션
    await new Promise((resolve) => setTimeout(resolve, 500))

    onUpdateTeam({
      name: editedName,
      description: editedDescription,
      members: editedMembers,
    })

    setIsSaving(false)
    onClose()
  }

  const getPositionOptions = (sportType) => {
    switch (sportType?.toLowerCase()) {
      case 'lol':
        return ['TOP', 'JGL', 'MID', 'ADC', 'SUP', 'Sub']
      case 'basketball':
        return ['PG', 'SG', 'SF', 'PF', 'C', 'Sub']
      case 'futsal':
        return ['Fixo', 'Ala', 'Pivo', 'GK', 'Sub']
      case 'soccer':
      default:
        // 축구는 요청대로 간소화된 포지션 + Sub
        return ['FW', 'MF', 'DF', 'GK', 'Sub']
    }
  }

  const positionOptions = getPositionOptions(teamData?.sportType || teamData?.sport)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-[500px]'>
        <DialogHeader>
          <DialogTitle>팀 설정</DialogTitle>
          <DialogDescription>팀 이름, 설명 및 멤버 포지션을 수정할 수 있습니다.</DialogDescription>
        </DialogHeader>

        <div className='grid gap-6 py-4'>
          {/* 1. 팀 이름 변경 */}
          <div className='grid gap-2'>
            <Label htmlFor='team-name'>팀 이름</Label>
            <Input
              id='team-name'
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              placeholder='팀 이름을 입력하세요'
            />
          </div>

          {/* 추가: 팀 설명 변경 */}
          <div className='grid gap-2'>
            <Label htmlFor='team-desc'>팀 설명</Label>
            <Input
              id='team-desc'
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              placeholder='팀 설명을 간단히 입력하세요'
            />
          </div>

          {/* 2. 종목 (변경 불가) */}
          <div className='grid gap-2'>
            <Label>종목</Label>
            <Input value={teamData?.sport || ''} disabled readOnly className='bg-muted' />
            <p className='text-[10px] text-muted-foreground'>* 종목은 변경할 수 없습니다.</p>
          </div>

          {/* 3. 팀원 포지션 변경 */}
          <div className='grid gap-2'>
            <Label>멤버 포지션 관리</Label>
            <div className='rounded-md border p-1'>
              <div className='h-[200px] overflow-y-auto pr-2'>
                <div className='space-y-2 p-2'>
                  {editedMembers.map((member) => (
                    <div
                      key={member.id}
                      className='flex items-center justify-between rounded-lg border p-2 text-sm'
                    >
                      <div className='flex flex-col'>
                        <span className='font-medium'>{member.name}</span>
                        <span className='text-xs text-muted-foreground'>
                          {member.role === 'leader' ? '팀장' : '팀원'}
                        </span>
                      </div>
                      <Select
                        value={member.position}
                        onValueChange={(val) => handleMemberPositionChange(member.id, val)}
                      >
                        <SelectTrigger className='h-8 w-[100px] text-xs'>
                          <SelectValue placeholder='포지션' />
                        </SelectTrigger>
                        <SelectContent>
                          {positionOptions.map((pos) => (
                            <SelectItem key={pos} value={pos}>
                              {pos}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant='outline' onClick={onClose} disabled={isSaving}>
            취소
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? '저장 중...' : '저장하기'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

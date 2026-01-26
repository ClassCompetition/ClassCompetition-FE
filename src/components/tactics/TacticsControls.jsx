import { useMemo, useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Gamepad2, Target, Lock, Unlock, Users, Pencil, Check, X } from 'lucide-react'
import { PlayerRow } from './PlayerRow'

// 메인 컴포넌트
export function TacticsControls({
  mode, // 'sandbox' | 'team'
  teamMembers, // [{id, name}, ...]
  boardType,
  onBoardTypeChange,
  isPublic,
  onPublicChange,
  positions,
  onPlayerUpdate, // (id, name)

  isReadOnly,
  isTeamMode, // [추가] 팀 모드 여부

  tacticName,
  onTacticNameChange,
}) {
  const [isBulkEditing, setIsBulkEditing] = useState(false)
  const [draftNames, setDraftNames] = useState({})
  const [isTacticNameEditing, setIsTacticNameEditing] = useState(false)
  const [tempTacticName, setTempTacticName] = useState(tacticName || '')

  // tacticName prop이 변경되면 tempTacticName도 업데이트
  useEffect(() => {
    setTempTacticName(tacticName || '')
  }, [tacticName])

  const enterEdit = () => {
    // 현재 positions 기준으로 draft 초기화
    const init = {}
    positions.forEach((p) => {
      init[p.id] = p.name || ''
    })
    setDraftNames(init)
    setIsBulkEditing(true)
  }

  const cancelEdit = () => {
    setIsBulkEditing(false)
    setDraftNames({})
  }

  const updateDraft = (id, name) => {
    setDraftNames((prev) => ({ ...prev, [id]: name }))
  }

  const unassignedCount = useMemo(() => {
    if (!isBulkEditing) return 0
    return positions.filter((p) => !(draftNames[p.id] || '').trim()).length
  }, [isBulkEditing, positions, draftNames])

  // 이미 배정된 이름 목록 (중복 방지용)
  const takenNames = useMemo(() => {
    const names = new Set()
    Object.values(draftNames).forEach((name) => {
      if (name && name.trim()) {
        names.add(name)
      }
    })
    return names
  }, [draftNames])

  const saveAll = () => {
    // 미지정 허용
    positions.forEach((p) => {
      const nextName = (draftNames[p.id] || '').trim()
      onPlayerUpdate(p.id, nextName) // 빈 문자열도 저장
    })

    setIsBulkEditing(false)
    setDraftNames({})
  }

  return (
    <Card className='border-border bg-card lg:col-span-1'>
      <CardContent className='space-y-6'>
        {/* 1. 전술명 입력 섹션 */}
        <div className='space-y-2'>
          <div className='flex items-center justify-between'>
            <Label htmlFor='tactic-name'>전술명</Label>
            {!isReadOnly && !isTacticNameEditing && (
              <Button
                variant='ghost'
                size='sm'
                onClick={() => setIsTacticNameEditing(true)}
                className='h-7 px-2 text-xs'
              >
                <Pencil className='mr-1 h-3 w-3' />
                수정
              </Button>
            )}
            {isTacticNameEditing && (
              <div className='flex gap-1'>
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => {
                    onTacticNameChange(tempTacticName)
                    setIsTacticNameEditing(false)
                  }}
                  className='h-7 px-2 text-xs'
                >
                  <Check className='mr-1 h-3 w-3' />
                  저장
                </Button>
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => {
                    setTempTacticName(tacticName)
                    setIsTacticNameEditing(false)
                  }}
                  className='h-7 px-2 text-xs'
                >
                  <X className='mr-1 h-3 w-3' />
                  취소
                </Button>
              </div>
            )}
          </div>
          <Input
            id='tactic-name'
            placeholder='전술 이름을 입력하세요'
            value={isTacticNameEditing ? tempTacticName : tacticName}
            onChange={(e) => setTempTacticName(e.target.value)}
            disabled={isReadOnly || !isTacticNameEditing} // 읽기 전용이거나 편집 모드가 아니면 수정 불가
          />
        </div>
        {/* Sport Type */}
        <div className='space-y-2'>
          <Label>종목</Label>
          <Select
            value={boardType}
            disabled={isReadOnly || isTeamMode} // [변경] 읽기 전용이거나 팀 모드면 변경 불가
            onValueChange={onBoardTypeChange}
          >
            <SelectTrigger disabled={isReadOnly || isTeamMode}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='lol'>
                <div className='flex items-center gap-2'>
                  <Gamepad2 className='h-4 w-4' />
                  리그 오브 레전드
                </div>
              </SelectItem>
              <SelectItem value='soccer'>
                <div className='flex items-center gap-2'>
                  <Target className='h-4 w-4' />
                  축구
                </div>
              </SelectItem>
              <SelectItem value='futsal'>
                <div className='flex items-center gap-2'>
                  <Target className='h-4 w-4' />
                  풋살
                </div>
              </SelectItem>
              <SelectItem value='basketball'>
                <div className='flex items-center gap-2'>
                  <Target className='h-4 w-4' />
                  농구
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Visibility */}
        <div className='flex items-center justify-between'>
          <div className='space-y-0.5'>
            <Label>공개 설정</Label>
            <p className='text-xs text-muted-foreground'>{isPublic ? '전체 공개' : '팀원 공개'}</p>
          </div>
          <Switch disabled={isReadOnly} checked={isPublic} onCheckedChange={onPublicChange} />
        </div>

        <div className='rounded-lg bg-muted/50 p-3'>
          <div className='flex items-center gap-2 text-sm'>
            {isPublic ? (
              <>
                <Unlock className='h-4 w-4 text-primary' />
                <span className='text-foreground'>전체 공개</span>
              </>
            ) : (
              <>
                <Lock className='h-4 w-4 text-muted-foreground' />
                <span className='text-foreground'>팀원 공개</span>
              </>
            )}
          </div>
        </div>

        {/* Player List */}
        <div className='space-y-2'>
          <div className='flex items-center justify-between'>
            <Label className='flex items-center gap-2'>
              <Users className='h-4 w-4' />
              선수 목록
            </Label>
            {/* 편집 중 - 미지정 몇 명인지 보여주기 */}
            {isBulkEditing && unassignedCount > 0 && (
              <span className='rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground'>
                미지정 {unassignedCount}명
              </span>
            )}

            {/* 전체 편집 토글 버튼 */}
            {!isReadOnly &&
              (!isBulkEditing ? (
                <Button
                  className='bg-white text-black'
                  variant='outline'
                  size='sm'
                  onClick={enterEdit}
                >
                  <Pencil className='mr-1 h-4 w-4' />
                  편집
                </Button>
              ) : (
                <div className='flex gap-2'>
                  <Button
                    className='bg-white text-black'
                    variant='outline'
                    size='sm'
                    onClick={cancelEdit}
                  >
                    <X className='mr-1 h-4 w-4' />
                    취소
                  </Button>
                  {/* 저장 항상 가능 */}
                  <Button size='sm' onClick={saveAll}>
                    <Check className='mr-1 h-4 w-4' />
                    저장
                  </Button>
                </div>
              ))}
          </div>

          {/* 편집 중 & 미입력 있을 때 안내 */}
          {isBulkEditing && unassignedCount > 0 && (
            <p className='text-xs text-muted-foreground'>
              아직 배정되지 않은 선수가 있어요. 나중에 전체 편집에서 언제든지 채울 수 있어요.
            </p>
          )}

          <div className='space-y-2'>
            {positions.map((player) => (
              <PlayerRow
                key={player.id}
                player={player}
                mode={mode}
                teamMembers={teamMembers}
                isEditing={isBulkEditing}
                takenNames={takenNames} // [추가] 사용 중인 이름 목록 전달
                value={isBulkEditing ? (draftNames[player.id] ?? '') : (player.name ?? '')}
                onChange={(v) => updateDraft(player.id, v)}
              />
            ))}
          </div>

          {/* 편집 모드일 때 UX 힌트 */}
          {isBulkEditing && (
            <p className='text-xs text-muted-foreground'>
              {mode === 'team'
                ? '팀 모드에서는 팀원 목록에서 선택할 수 있어요.'
                : '연습 모드에서는 직접 이름을 입력할 수 있어요.'}
            </p>
          )}
        </div>

        {/* 후보 선수 목록 (팀 모드일 때만 표시) */}
        {isTeamMode &&
          teamMembers &&
          teamMembers.length > 0 &&
          (() => {
            // 전술판에 배치된 선수 이름 목록
            const assignedNames = new Set(
              positions.map((p) => p.name).filter((name) => name && name.trim()),
            )

            // 배치되지 않은 후보 선수들
            const substitutes = teamMembers.filter((member) => !assignedNames.has(member.name))

            if (substitutes.length === 0) return null

            return (
              <div className='space-y-2 pt-4 border-t border-border'>
                <Label className='flex items-center gap-2'>
                  <Users className='h-4 w-4' />
                  후보 선수 ({substitutes.length}명)
                </Label>
                <div className='rounded-lg bg-muted/30 p-3 space-y-2'>
                  {substitutes.map((member) => (
                    <div
                      key={member.id}
                      className='flex items-center justify-between text-sm p-2 rounded bg-background'
                    >
                      <div className='flex items-center gap-2'>
                        <span className='font-medium text-foreground'>{member.name}</span>
                        {member.position && (
                          <span className='text-xs text-muted-foreground'>({member.position})</span>
                        )}
                      </div>
                      <span className='text-xs text-muted-foreground'>{member.joinedAt}</span>
                    </div>
                  ))}
                </div>
                <p className='text-xs text-muted-foreground'>
                  전술판에 배치되지 않은 팀원입니다. 편집 모드에서 선수를 배치할 수 있어요.
                </p>
              </div>
            )
          })()}
      </CardContent>
    </Card>
  )
}

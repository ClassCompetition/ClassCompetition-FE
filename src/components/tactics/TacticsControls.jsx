import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Gamepad2, Target, Lock, Unlock, Users, Pencil, Check, X } from 'lucide-react'

// --- 개별 선수 ---
function PlayerRow({ player, mode, teamMembers, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [tempName, setTempName] = useState(player.name)

  const handleSave = () => {
    onUpdate(player.id, tempName)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTempName(player.name)
    setIsEditing(false)
  }

  return (
    <div className='flex items-center justify-between rounded-lg bg-muted/50 p-2 text-sm'>
      {/* 1. 읽기 모드 */}
      {!isEditing ? (
        <>
          <div className='flex items-center gap-2'>
            <div className={`h-3 w-3 rounded-full ${player.color}`} />
            <div>
              <span className='font-medium text-foreground mr-1'>{player.name}</span>
              <span className='text-xs text-muted-foreground'>({player.role})</span>
            </div>
          </div>
          <Button
            variant='ghost'
            size='icon'
            className='h-6 w-6 text-muted-foreground hover:text-foreground'
            onClick={() => setIsEditing(true)}
          >
            <Pencil className='h-3 w-3' />
          </Button>
        </>
      ) : (
        /* 2. 수정 모드 */
        <div className='flex w-full items-center gap-2'>
          {mode === 'sandbox' ? (
            // A. 연습 모드: 직접 입력 (Input)
            <Input
              className='h-7 text-xs'
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder='선수 이름'
            />
          ) : (
            // B. 팀 모드: 팀원 선택 (Select)
            <Select value={tempName} onValueChange={setTempName}>
              <SelectTrigger className='h-7 text-xs'>
                <SelectValue placeholder='팀원 선택' />
              </SelectTrigger>
              <SelectContent>
                {teamMembers?.map((member) => (
                  <SelectItem key={member.id} value={member.name}>
                    {member.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {/* 저장/취소 버튼 */}
          <div className='flex gap-1'>
            <Button
              variant='ghost'
              size='icon'
              className='h-6 w-6 text-green-600 hover:text-green-700'
              onClick={handleSave}
            >
              <Check className='h-3 w-3' />
            </Button>
            <Button
              variant='ghost'
              size='icon'
              className='h-6 w-6 text-red-500 hover:text-red-600'
              onClick={handleCancel}
            >
              <X className='h-3 w-3' />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

// 메인 컴포넌트
export function TacticsControls({
  mode, // 'sandbox' | 'team'
  teamMembers, // 팀원 목록 배열 [{id, name}, ...]
  boardType,
  onBoardTypeChange,
  isPublic,
  onPublicChange,
  positions,
  onPlayerUpdate, // 선수 정보 업데이트 핸들러
}) {
  return (
    <Card className='border-border bg-card lg:col-span-1'>
      <CardHeader>
        <CardTitle className='text-foreground'>설정</CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        {/* Sport Type */}
        <div className='space-y-2'>
          <Label>종목</Label>
          <Select value={boardType} onValueChange={onBoardTypeChange}>
            <SelectTrigger>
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
            <p className='text-xs text-muted-foreground'>
              {isPublic ? '팀원에게 공개' : '나만 보기'}
            </p>
          </div>
          <Switch checked={isPublic} onCheckedChange={onPublicChange} />
        </div>

        <div className='rounded-lg bg-muted/50 p-3'>
          <div className='flex items-center gap-2 text-sm'>
            {isPublic ? (
              <>
                <Unlock className='h-4 w-4 text-primary' />
                <span className='text-foreground'>팀원에게 공개</span>
              </>
            ) : (
              <>
                <Lock className='h-4 w-4 text-muted-foreground' />
                <span className='text-foreground'>나만 보기</span>
              </>
            )}
          </div>
        </div>

        {/* Player List */}
        <div className='space-y-2'>
          <Label className='flex items-center gap-2'>
            <Users className='h-4 w-4' />
            선수 목록
          </Label>
          <div className='space-y-2'>
            {positions.map((player) => (
              <PlayerRow
                key={player.id}
                player={player}
                mode={mode}
                teamMembers={teamMembers}
                onUpdate={onPlayerUpdate}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

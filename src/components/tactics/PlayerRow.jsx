import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// --- 개별 선수 Row (상위에서 전체 편집 상태를 받음) ---
export function PlayerRow({ player, mode, teamMembers, isEditing, takenNames, value, onChange }) {
  const isEmpty = !value?.trim()

  return (
    <div className='flex items-center justify-between rounded-lg bg-muted/50 p-2 text-sm'>
      {!isEditing ? (
        // [1] 읽기 모드
        <div className='flex w-full items-center justify-between gap-2'>
          <div className='flex items-center gap-2'>
            {/* 색상 점 */}
            <div className={`h-3 w-3 rounded-full ${player.color}`} />

            <div>
              {player.name?.trim() ? (
                // 이름이 있을 때: "이름 (포지션)"
                <>
                  <span className='mr-1 font-medium text-foreground'>{player.name}</span>
                  <span className='text-xs text-muted-foreground'>({player.role})</span>
                </>
              ) : (
                // 이름이 없을 때: "미지정 (포지션)" 표시 (요청사항 반영)
                <>
                  <span className='mr-1 font-medium text-muted-foreground'>미지정</span>
                  <span className='text-xs text-muted-foreground'>({player.role})</span>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        // [편집 모드]
        <div className='flex w-full items-center gap-2'>
          {/* 포지션 뱃지 (왼쪽) */}
          <div className='flex min-w-[60px] items-center gap-2'>
            <div className={`h-2.5 w-2.5 rounded-full ${player.color}`} />
            <span className='text-xs font-semibold text-muted-foreground'>{player.role}</span>
          </div>

          {/* 입력 필드 (오른쪽) */}
          <div className='flex-1'>
            {mode === 'sandbox' ? (
              // [2] 연습 모드: 직접 입력
              <Input
                className={[
                  'h-7 text-xs',
                  isEmpty ? 'border-dashed border-muted-foreground/40' : '',
                ].join(' ')}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder='미지정' // <-- 여기를 "미지정"으로 변경
              />
            ) : (
              // [3] 팀 모드: 선택 박스
              <Select
                value={value || '__NONE__'}
                onValueChange={(v) => onChange(v === '__NONE__' ? '' : v)}
              >
                <SelectTrigger
                  className={[
                    'h-7 text-xs',
                    isEmpty ? 'border-dashed border-muted-foreground/40' : '',
                  ].join(' ')}
                >
                  <SelectValue placeholder='미지정' /> {/* <-- 여기도 "미지정" */}
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='__NONE__'>미지정</SelectItem>
                  {teamMembers?.map((member) => {
                    // 이미 선택된 이름이고, 현재 이 항목(value)이 아니면 비활성화
                    const isDisabled = takenNames?.has(member.name) && member.name !== value
                    return (
                      <SelectItem key={member.id} value={member.name} disabled={isDisabled}>
                        {member.name}
                        {isDisabled && ' (배정됨)'}
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

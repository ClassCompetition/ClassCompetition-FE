import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Gamepad2, Target, Lock, Unlock, Users } from 'lucide-react'

export function TacticsControls({
  boardType,
  onBoardTypeChange,
  isPublic,
  onPublicChange,
  positions,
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
              {isPublic ? '모든 사용자에게 공개' : '팀원에게만 공개'}
            </p>
          </div>
          <Switch checked={isPublic} onCheckedChange={onPublicChange} />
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
                <span className='text-foreground'>팀 내부 공개</span>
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
              <div
                key={player.id}
                className='flex items-center gap-2 rounded-lg bg-muted/50 p-2 text-sm'
              >
                <div className={`h-3 w-3 rounded-full ${player.color}`} />
                <span className='font-medium text-foreground'>{player.name}</span>
                <span className='text-muted-foreground'>- {player.role}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { TacticalBoard } from '@/components/team/tactical-board/TacticalBoard'
import { Gamepad2, Target, Trophy } from 'lucide-react'

const myTeams = [
  {
    id: '1',
    name: '컴공 Tigers',
    sport: 'LoL',
    sportType: 'lol',
    icon: Gamepad2,
    role: '팀장',
    color: 'text-[#529DCB]',
  },
  {
    id: '2',
    name: '개발팀 FC',
    sport: '축구',
    sportType: 'soccer',
    icon: Target,
    role: '팀원',
    color: 'text-[#71BF50]',
  },
  {
    id: '3',
    name: '화학 풋살',
    sport: '풋살',
    sportType: 'futsal',
    icon: Trophy,
    role: '팀장',
    color: 'text-[#ECA063]',
  },
]

export default function Tactics() {
  const [selectedTeamId, setSelectedTeamId] = useState(myTeams[0].id)

  const selectedTeam = myTeams.find((team) => team.id === selectedTeamId)
  const currentUserId = '1'
  const isLeader = selectedTeam?.role === '팀장'

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-2xl font-bold text-foreground sm:text-3xl'>전술 보드</h1>
        <p className='mt-1 text-muted-foreground'>팀 전술을 계획하고 공유하세요.</p>
      </div>

      <Card className='border-border bg-card'>
        <CardHeader>
          <CardTitle className='text-foreground'>팀 선택</CardTitle>
          <CardDescription>전술을 작성할 팀을 선택하세요.</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedTeamId} onValueChange={setSelectedTeamId}>
            <SelectTrigger className='w-full'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {myTeams.map((team) => (
                <SelectItem key={team.id} value={team.id}>
                  <div className='flex items-center gap-2'>
                    <team.icon className={`h-4 w-4 ${team.color}`} />
                    <span>{team.name}</span>
                    <Badge variant='outline' className='ml-2'>
                      {team.sport}
                    </Badge>
                    {team.role === '팀장' && (
                      <Badge variant='secondary' className='ml-1'>
                        팀장
                      </Badge>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedTeam && (
        <TacticalBoard
          sportType={selectedTeam.sportType}
          currentUserId={currentUserId}
          isLeader={isLeader}
        />
      )}

      <Card className='border-border bg-card'>
        <CardHeader>
          <CardTitle className='text-foreground'>전술 보드 사용 가이드</CardTitle>
        </CardHeader>
        <CardContent className='space-y-3 text-sm text-muted-foreground'>
          <div>
            <p className='font-semibold text-foreground'>📋 대형 관리</p>
            <p className='mt-1'>
              • 여러 개의 전술 대형을 저장하고 관리할 수 있습니다.
            </p>
            <p>• 대형마다 다른 포지션 배치를 설정할 수 있습니다.</p>
          </div>
          <div>
            <p className='font-semibold text-foreground'>✏️ 포지션 편집</p>
            <p className='mt-1'>• 팀장은 포지션 마커를 드래그하여 위치를 변경할 수 있습니다.</p>
            <p>• 수정 버튼을 클릭하여 편집 모드를 활성화하세요.</p>
          </div>
          <div>
            <p className='font-semibold text-foreground'>🔒 대형 잠금</p>
            <p className='mt-1'>• 중요한 대형은 잠금 기능으로 보호할 수 있습니다.</p>
            <p>• 잠긴 대형은 수정할 수 없습니다.</p>
          </div>
          <div>
            <p className='font-semibold text-foreground'>💡 활용 팁</p>
            <p className='mt-1'>• 경기 전 팀원들과 전술을 공유하세요.</p>
            <p>• 상황별 대형을 미리 준비해두면 유용합니다.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

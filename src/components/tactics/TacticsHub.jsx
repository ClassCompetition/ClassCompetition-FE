import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Users, Plus, Loader2 } from 'lucide-react'
import apiClient from '@/api/api' // API 연결

export function TacticsHub({
  onNavigateSandbox,
  onViewTeamTactics,
  onCreateNewTactic,
}) {
  const [myTeams, setMyTeams] = useState([])
  const [loading, setLoading] = useState(true)

  // 내 팀 목록 불러오기
  useEffect(() => {
    const fetchMyTeams = async () => {
      try {
        const response = await apiClient.get('/teams')
        if (response.data.success) {
          setMyTeams(response.data.data)
        }
      } catch (error) {
        console.error('팀 목록 로딩 실패:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMyTeams()
  }, [])

  if (loading) {
    return (
      <div className='flex h-[50vh] w-full items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin text-primary' />
      </div>
    )
  }

  return (
    <div className='w-full mr-auto space-y-8 animate-in fade-in duration-500'>
      {/* 헤더 섹션 */}
      <div>
        <h1 className='text-3xl font-bold mb-2'>전술 보드</h1>
        <p className='text-muted-foreground'>팀 전술을 계획하고 공유하세요.</p>
      </div>

      {/* 연습 모드 */}
      <Card
        className='w-full relative overflow-hidden p-8 border-2 cursor-pointer transition-all hover:shadow-xl group'
        style={{ borderColor: '#529DCB' }}
        onClick={onNavigateSandbox}
      >
        <div className='absolute inset-0 bg-linear-to-br from-[#529DCB]/10 to-transparent opacity-50' />
        <div className='relative flex items-center justify-between z-10'>
          <div className='flex items-center gap-6'>
            <div className='w-16 h-16 rounded-2xl flex items-center justify-center bg-[#529DCB] text-white shadow-lg group-hover:scale-105 transition-transform'>
              <Play className='w-8 h-8 ml-1' />
            </div>
            <div>
              <h2 className='text-2xl font-bold mb-1'>Practice Mode</h2>
              <p className='text-muted-foreground'>자유롭게 전술을 연습하고 실험해보세요.</p>
            </div>
          </div>
          <Button size='lg' className='bg-[#529DCB] hover:bg-[#417fa3] text-white'>
            시작하기
          </Button>
        </div>
      </Card>

      {/* 내 팀 목록 섹션 */}
      <div>
        <h2 className='text-xl font-bold mb-4 flex items-center gap-2'>
          <Users className='w-5 h-5' /> My Teams
        </h2>

        {myTeams.length === 0 ? (
          <div className='text-center py-10 border rounded-lg bg-muted/20 text-muted-foreground'>
            아직 소속된 팀이 없습니다.
          </div>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {myTeams.map((team) => (
              <Card
                key={team.id}
                className='p-6 cursor-pointer hover:border-[#529DCB] hover:shadow-md transition-all group relative'
                // 1. 카드 전체 클릭 -> 전술 목록 보기
                onClick={() => onViewTeamTactics(team)}
              >
                <div className='flex items-start justify-between mb-4'>
                  <div className='w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl group-hover:bg-[#529DCB]/10 transition-colors'>
                    {team.sportType === 'soccer'
                      ? '⚽'
                      : team.sportType === 'lol'
                        ? '🎮'
                        : team.sportType === 'futsal'
                          ? '⚽'
                          : '🏀'}
                  </div>
                  <div className='px-2 py-1 rounded bg-muted text-xs font-medium text-muted-foreground uppercase'>
                    {team.sport}
                  </div>
                </div>

                <h3 className='text-lg font-bold mb-1'>{team.name}</h3>
                <p className='text-sm text-muted-foreground mb-4'>
                  {/* memberCount는 백엔드 teamController의 getMyTeams에서 제공 */}
                  멤버 {team.memberCount}명
                </p>

                <Button
                  variant='outline'
                  className='w-full group-hover:text-[#529DCB] hover:text-white group-hover:border-[#529DCB]'
                  // 2. 버튼 클릭 -> 이벤트 전파 막고 바로 새 전술 만들기
                  onClick={(e) => {
                    e.stopPropagation()
                    onCreateNewTactic(team)
                  }}
                >
                  <Plus className='w-4 h-4 mr-2' />새 전술 만들기
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
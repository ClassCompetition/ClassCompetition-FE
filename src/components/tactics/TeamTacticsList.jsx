import { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Plus, User, Pencil, Eye, Star } from 'lucide-react'
import TacticThumbnail from './TacticThumbnail'

export function TeamTacticsList({
  team,
  currentUser,
  savedTactics,
  onBack,
  onOpenTactic,
  onCreateNew,
}) {
  // 내가 만든 전술이 있는지 확인
  const myTactic = useMemo(() => {
    return savedTactics?.find((t) => t.creatorId === currentUser.id)
  }, [savedTactics, currentUser])

  // [필터링 로직] 공개된 전술이거나 내 전술인 경우만 보여줌
  const visibleTactics = useMemo(() => {
    return savedTactics?.filter((t) => t.isPublic || t.creatorId === currentUser.id)
  }, [savedTactics, currentUser])

  if (!team) return null

  // 카드 클릭 핸들러
  // const handleCardClick = (tactic) => {
  //   // 부모가 정해준 함수를 그대로 호출 (부모가 알아서 읽기 전용 여부를 결정함)
  //   onOpenTactic(team, tactic.id)
  // }

  return (
    <div className='w-full space-y-6 animate-in slide-in-from-right-4 duration-300'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <Button variant='ghost' size='icon' onClick={onBack}>
            <ArrowLeft className='w-5 h-5' />
          </Button>
          <div>
            <h1 className='text-2xl font-bold flex items-center gap-2'>
              {team.name}{' '}
              <span className='text-muted-foreground font-normal text-lg'>전술 목록</span>
            </h1>
            <p className='text-muted-foreground text-sm'>
              {team.sport.toUpperCase()} • 멤버 {team.members.length}명
            </p>
          </div>
        </div>

        {/* 내 전술 유무에 따라 버튼 변경 */}
        {myTactic ? (
          <Button
            onClick={() => onOpenTactic(team, myTactic.id)}
            variant='outline'
            className='border-[#529DCB] text-[#529DCB] bg-white hover:bg-[#529DCB] hover:text-white'
          >
            <Pencil className='w-4 h-4 mr-2' />내 전술 수정하기
          </Button>
        ) : (
          <Button onClick={() => onCreateNew(team)} className='bg-[#529DCB] text-white'>
            <Plus className='w-4 h-4 mr-2' />내 전술 생성하기
          </Button>
        )}
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {/* 내 전술이 없을 때만 '새 전술 만들기' 카드 표시 */}
        {!myTactic && (
          <Card
            className='flex flex-col items-center justify-center p-6 border-dashed border-2 cursor-pointer hover:border-[#529DCB] hover:bg-muted/50 transition-all min-h-[200px]'
            onClick={() => onCreateNew(team)}
          >
            <div className='w-12 h-12 rounded-full bg-[#529DCB]/10 flex items-center justify-center text-[#529DCB] mb-3'>
              <Plus className='w-6 h-6' />
            </div>
            <p className='font-medium'>내 전술 만들기</p>
            <p className='text-xs text-muted-foreground mt-1'>1인당 1개만 생성 가능</p>
          </Card>
        )}

        {/* 목록 렌더링 */}
        {visibleTactics?.map((tactic) => {
          const isMine = tactic.creatorId === currentUser.id
          const isRepresentative = tactic.id === team.representativeTacticId
          const isLeader = team.currentUserRole === 'leader'

          return (
            <Card
              key={tactic.id}
              className={`group cursor-pointer hover:shadow-md transition-all overflow-hidden border-border relative ${
                isMine ? 'ring-2 ring-[#529DCB] ring-offset-2' : ''
              } ${isRepresentative ? 'bg-yellow-50/50 border-yellow-200' : ''}`}
              onClick={() => onOpenTactic(team, tactic.id)}
            >
              <div className='absolute top-2 right-2 z-10 flex gap-1'>
                {isMine && (
                  <div className='rounded-full bg-[#529DCB] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm'>
                    ME
                  </div>
                )}
                {isRepresentative && (
                  <div className='rounded-full bg-yellow-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm flex items-center gap-1'>
                    <Star className='w-3 h-3 fill-current' /> TEAM
                  </div>
                )}
              </div>

              <div className='relative'>
                {/* 1. 배경 그래픽 (썸네일 컴포넌트) */}
                <TacticThumbnail sport={team.sport} />

                {/* 2. 호버 오버레이 (구경하기/수정하기) */}
                <div className='absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[1px] p-4'>
                  {isMine ? (
                    <div className='flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#529DCB] shadow-lg'>
                      <Pencil className='w-3 h-3' /> 수정하기
                    </div>
                  ) : (
                    <div className='flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-600 shadow-lg'>
                      <Eye className='w-3 h-3' /> 구경하기
                    </div>
                  )}

                  {/* 리더인 경우 대표 전술 설정 버튼 */}
                  {isLeader && !isRepresentative && (
                    <Button
                      size='sm'
                      variant='secondary'
                      className='h-7 text-[10px] px-2 bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      onClick={(e) => {
                        e.stopPropagation()
                        alert('이 전술이 대표 전술로 설정되었습니다!')
                        // 실제로는 여기서 서버 API 호출 또는 상위 컴포넌트 핸들러 호출
                      }}
                    >
                      <Star className='w-3 h-3 mr-1' /> 대표 전술 설정
                    </Button>
                  )}
                </div>
              </div>

              <div className='p-4'>
                <div className='flex items-center gap-2 mb-2'>
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${isMine ? 'bg-[#529DCB]/10 text-[#529DCB]' : 'bg-muted text-muted-foreground'}`}
                  >
                    <User className='w-4 h-4' />
                  </div>
                  <div className='overflow-hidden'>
                    <h3 className='font-bold text-foreground truncate text-sm'>
                      {tactic.creatorName}
                    </h3>
                    <p className='text-[10px] text-muted-foreground truncate'>
                      {isMine ? '나의 전술' : '팀원 전술'}
                    </p>
                  </div>
                </div>
                {/* 전술 이름 표시 (목업 데이터에 name 추가했으므로) */}
                {tactic.name && (
                  <p className='text-xs font-medium text-foreground mb-2 truncate'>
                    &quot;{tactic.name}&quot;
                  </p>
                )}
                <div className='flex items-center justify-between pt-2 border-t border-border/50'>
                  <div className='flex items-center text-xs text-muted-foreground gap-1.5'>
                    <Calendar className='w-3 h-3' />
                    <span>{tactic.date}</span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

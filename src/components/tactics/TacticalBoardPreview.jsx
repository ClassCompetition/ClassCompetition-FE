import { boardBackgrounds } from './boardUtils'
import { Lock } from 'lucide-react'

// 내부용 컴포넌트
const PlayerIconPreview = ({ player }) => {
  const defaultColor = 'bg-blue-600'
  const playerColor = player.color || defaultColor

  return (
    <div
      style={{ left: `${player.x}%`, top: `${player.y}%` }}
      className='absolute transform -translate-x-1/2 -translate-y-1/2 z-20'
      title={`${player.role} - ${player.name || '이름 없음'}`}
    >
      {/* ⭐️ [수정] 고정 사이즈 (w-12 h-12) 적용 
        aspect-square: 찌그러짐 방지
        text-[10px] ~ text-xs: 글씨가 넘치지 않도록 조절
      */}
      <div
        className={`flex flex-col items-center justify-center 
        w-12 h-12 aspect-square rounded-full shadow-md
        border-2 border-white/80 text-white
        transition-transform hover:scale-110 hover:z-30 cursor-default
        ${playerColor}`}
        style={{ backgroundColor: player.color?.startsWith('#') ? player.color : undefined }}
      >
        {/* 포지션 이름 (예: ST, CMF) */}
        <span className='font-bold text-[11px] leading-none truncate w-full text-center px-0.5'>
          {player.role}
        </span>
        
        {/* 등번호 */}
        {player.backNumber && (
          <span className='text-[9px] leading-none opacity-90 mt-[1px]'>
            {player.backNumber}
          </span>
        )}
      </div>
    </div>
  )
}

// ⭐️ Named Export 유지 (충돌 방지)
export function TacticalBoardPreview({
  tactic,
  containerClassName = '',
  isLocked = false,
}) {
  
  // 데이터 안전 처리
  const sportType = tactic?.boardType ? tactic.boardType.toLowerCase() : 'soccer'
  const positions = tactic?.positions || []
  const fieldPositions = positions.filter((p) => !p.isBench)

  // 1. 비공개 상태
  if (isLocked) {
    return (
      <div className={`flex h-[400px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-dashed bg-muted/30 text-muted-foreground ${containerClassName}`}>
        <div className='rounded-full bg-muted p-4'>
          <Lock className='h-8 w-8' />
        </div>
        <div className='text-center'>
          <h3 className='text-lg font-semibold'>비공개 전술</h3>
          <p className='text-sm'>해당 팀의 전술은 공개되지 않았습니다.</p>
        </div>
      </div>
    )
  }

  // 2. 전술 없음 상태
  if (!tactic) {
    return (
      <div className={`flex h-[400px] w-full items-center justify-center rounded-xl border border-dashed bg-muted/30 text-muted-foreground ${containerClassName}`}>
        <p>등록된 대표 전술이 없습니다.</p>
      </div>
    )
  }

  // 3. 전술판 렌더링
  return (
    <div
      className={`relative flex flex-col w-full h-full rounded-lg overflow-hidden bg-black/5 ${containerClassName}`}
      style={{ minHeight: '400px' }} // 최소 높이 확보
    >
      <div className='flex-1 relative w-full h-full'>
        {/* 배경 (boardUtils의 JSX 활용) */}
        {boardBackgrounds[sportType] || boardBackgrounds['soccer']}

        {/* 선수 아이콘 */}
        {fieldPositions.map((player) => (
          <PlayerIconPreview
            key={player.id}
            player={player}
          />
        ))}
      </div>
    </div>
  )
}
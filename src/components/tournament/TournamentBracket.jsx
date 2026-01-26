import { useRef, useState, useLayoutEffect, useCallback, forwardRef } from 'react'
import { Badge } from '@/components/ui/badge'

/**
 * 토너먼트 대진표 컴포넌트
 * @param {Object} props
 * @param {Array} props.bracketData - 라운드별 경기 데이터 배열
 */
export function TournamentBracket({ bracketData }) {
  const containerRef = useRef(null)
  const [lines, setLines] = useState([])

  // 슬롯 요소의 좌표를 저장하기 위한 Ref
  // Key 형식: "roundIndex-matchIndex-teamIndex" (teamIndex: 0=TeamA, 1=TeamB)
  const slotRefs = useRef({})

  const setSlotRef = (roundIdx, matchIdx, teamIdx, el) => {
    const key = `${roundIdx}-${matchIdx}-${teamIdx}`
    if (el) {
      slotRefs.current[key] = el
    } else {
      delete slotRefs.current[key]
    }
  }

  // --- 연결선 계산 로직 ---
  const calculateLines = useCallback(() => {
    if (!bracketData || bracketData.length === 0 || !containerRef.current) return

    const newLines = []
    const containerRect = containerRef.current.getBoundingClientRect()
    const scrollLeft = containerRef.current.scrollLeft
    const scrollTop = containerRef.current.scrollTop

    // 마지막 라운드는 다음으로 연결할 곳이 없으므로 제외하고 순회
    for (let r = 0; r < bracketData.length - 1; r++) {
      const currentRound = bracketData[r]

      currentRound.matches.forEach((match, mIdx) => {
        if (!match.teamA || !match.teamB) return

        // 다음 라운드의 매치 인덱스와 팀 슬롯 인덱스 계산
        // (현재 매치 인덱스가 0,1이면 -> 다음 라운드 매치 0번으로 모임)
        const nextRoundMatchIdx = Math.floor(mIdx / 2)

        // mIdx가 짝수면 다음 매치의 TeamA(상단), 홀수면 TeamB(하단) 자리로 연결
        const nextRoundTeamIdx = mIdx % 2

        // 목적지(다음 라운드 슬롯) 요소 찾기
        const destKey = `${r + 1}-${nextRoundMatchIdx}-${nextRoundTeamIdx}`
        const destEl = slotRefs.current[destKey]

        if (!destEl) return

        // 목적지 좌표 (슬롯의 왼쪽 중앙)
        const destRect = destEl.getBoundingClientRect()
        const destX = destRect.left - containerRect.left + scrollLeft
        const destY = destRect.top + destRect.height / 2 - containerRect.top + scrollTop

        // 두 팀(A, B)에 대해 각각 라인 생성
        const teams = [
          { data: match.teamA, index: 0 },
          { data: match.teamB, index: 1 },
        ]

        teams.forEach(({ data, index }) => {
          const srcKey = `${r}-${mIdx}-${index}`
          const srcEl = slotRefs.current[srcKey]
          if (!srcEl) return

          // 시작 좌표 (슬롯의 오른쪽 중앙)
          const srcRect = srcEl.getBoundingClientRect()
          const srcX = srcRect.right - containerRect.left + scrollLeft
          const srcY = srcRect.top + srcRect.height / 2 - containerRect.top + scrollTop

          // 중간 꺾임 지점 (두 슬롯 사이의 중간)
          const midX = (srcX + destX) / 2

          // --- 스타일 결정 로직 ---
          const isMatchDone = match.status === 'DONE'
          // 승리 조건: 경기가 끝났고, 현재 팀 ID가 승자 ID와 같을 때
          const isWinner = isMatchDone && match.winnerTeamId === data.id

          let stroke = '#CBD5E1' // 기본 회색 (slate-300)
          let strokeWidth = 1.5
          let zIndex = 0

          if (isMatchDone) {
            if (isWinner) {
              stroke = '#0F172A' // 진한 색 (slate-900) - 승리 팀
              strokeWidth = 3 // 굵게
              zIndex = 10 // 다른 선보다 위에 그리기
            } else {
              stroke = '#E2E8F0' // 연한 회색 (slate-200) - 패배 팀
              strokeWidth = 1.5
              zIndex = 1
            }
          }

          // SVG Path: (시작) -> (중간 수평) -> (수직) -> (도착 수평)
          const d = `M ${srcX} ${srcY} L ${midX} ${srcY} L ${midX} ${destY} L ${destX} ${destY}`

          newLines.push({
            id: `${srcKey}-to-${destKey}`,
            d,
            stroke,
            strokeWidth,
            zIndex,
          })
        })
      })
    }
    setLines(newLines)
  }, [bracketData])

  // 리사이즈 혹은 데이터 변경 시 라인 다시 그리기
  useLayoutEffect(() => {
    calculateLines()
    window.addEventListener('resize', calculateLines)
    return () => window.removeEventListener('resize', calculateLines)
  }, [calculateLines])

  if (!bracketData || bracketData.length === 0) {
    return <div className='text-center py-10 text-muted-foreground'>대진표 정보가 없습니다.</div>
  }

  return (
    <div
      className='relative w-full overflow-x-auto bg-slate-50/50 rounded-xl border p-4'
      ref={containerRef}
    >
      {/* 1. 라인 레이어 (SVG) */}
      <svg
        className='absolute top-0 left-0 w-full h-full pointer-events-none'
        style={{ minWidth: '1000px' }}
      >
        {lines
          .sort((a, b) => a.zIndex - b.zIndex)
          .map((line) => (
            <path
              key={line.id}
              d={line.d}
              stroke={line.stroke}
              strokeWidth={line.strokeWidth}
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='transition-all duration-500'
            />
          ))}
      </svg>

      {/* 2. 대진표 컨텐츠 (라운드 > 매치 > 팀슬롯) */}
      <div className='relative z-10 flex min-w-[1000px] justify-between px-4'>
        {bracketData.map((round, rIdx) => (
          <div key={rIdx} className='flex flex-col w-60'>
            {/* 라운드 헤더 */}
            <div className='mb-6 text-center'>
              <span className='inline-block px-3 py-1 text-sm font-bold text-slate-600 bg-white border rounded-full shadow-sm'>
                {round.roundName}
              </span>
            </div>

            {/* 매치 리스트 (균등 분배) */}
            <div className='flex flex-col justify-around flex-1 gap-8'>
              {round.matches.map((match, mIdx) => (
                <div key={match.id} className='relative flex flex-col gap-3'>
                  {/* 상단 팀 (Team A) */}
                  <TeamSlot
                    ref={(el) => setSlotRef(rIdx, mIdx, 0, el)}
                    team={match.teamA}
                    isWinner={match.status === 'DONE' && match.winnerTeamId === match.teamA.id}
                    status={match.status}
                  />

                  {/* 하단 팀 (Team B) */}
                  <TeamSlot
                    ref={(el) => setSlotRef(rIdx, mIdx, 1, el)}
                    team={match.teamB}
                    isWinner={match.status === 'DONE' && match.winnerTeamId === match.teamB.id}
                    status={match.status}
                  />

                  {/* 매치 정보 (상태/날짜) - 매치 사이 중앙 배치 */}
                  <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 py-0.5 rounded-full border shadow-sm z-20'>
                    {match.status === 'LIVE' && (
                      <Badge variant='destructive' className='text-[10px] h-4 px-1'>
                        LIVE
                      </Badge>
                    )}
                    {match.status === 'UPCOMING' && (
                      <span className='text-[10px] text-slate-400 font-medium'>VS</span>
                    )}
                    {match.status === 'DONE' && (
                      <span className='text-[10px] text-slate-300 font-medium'>종료</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * 개별 팀 슬롯 컴포넌트
 * - 승리 시 텍스트 강조 (Bold)
 * - 패배/대기 시 흐리게 처리
 */
const TeamSlot = forwardRef(({ team, isWinner, status }, ref) => {
  const isTBD = !team || !team.id
  const isDone = status === 'DONE'

  // 스타일 클래스 계산
  let containerClass =
    'relative flex items-center justify-between px-3 py-2.5 bg-white border rounded-lg shadow-sm transition-all z-10 h-12'
  let textClass = 'text-sm truncate mr-2'
  let scoreClass = 'font-mono font-bold text-sm'

  if (isTBD) {
    containerClass += ' border-dashed border-slate-200 bg-slate-50'
    textClass += ' text-slate-400 italic'
  } else if (isDone) {
    if (isWinner) {
      containerClass += ' border-slate-400 ring-1 ring-slate-900/5' // 승리팀은 테두리 살짝 강조 (선이 굵으므로 과하지 않게)
      textClass += ' font-bold text-slate-900'
      scoreClass += ' text-slate-900'
    } else {
      containerClass += ' border-slate-100 opacity-60 grayscale' // 패배팀은 흐리게
      textClass += ' text-slate-500'
      scoreClass += ' text-slate-400'
    }
  } else {
    // 진행 전/중
    containerClass += ' border-slate-200 hover:border-slate-300'
    textClass += ' text-slate-700'
  }

  return (
    <div ref={ref} className={containerClass}>
      <span className={textClass}>{isTBD ? 'TBD' : team.name}</span>
      {!isTBD && team.score !== undefined && <span className={scoreClass}>{team.score}</span>}
    </div>
  )
})
TeamSlot.displayName = 'TeamSlot'

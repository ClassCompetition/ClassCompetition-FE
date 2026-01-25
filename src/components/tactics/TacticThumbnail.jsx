function TacticThumbnail({ sport }) {
  // 공통: 오버레이 효과를 위한 기본 클래스
  const baseClass = 'h-32 w-full relative overflow-hidden transition-colors'

  // 1. 축구/풋살: 초록색 잔디 + 센터 서클
  if (sport === 'soccer' || sport === 'futsal') {
    return (
      <div className={`${baseClass} bg-[#4ca64c]/20 group-hover:bg-[#4ca64c]/30`}>
        {/* 센터 라인 */}
        <div className='absolute top-0 bottom-0 left-1/2 w-[2px] bg-white/20 -translate-x-1/2' />
        {/* 센터 서클 */}
        <div className='absolute top-1/2 left-1/2 w-16 h-16 rounded-full border-2 border-white/20 -translate-x-1/2 -translate-y-1/2' />
        {/* 잔디 패턴 (선택) */}
        <div className='absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[20px_20px]' />
      </div>
    )
  }

  // 2. 농구: 나무 바닥 색상 + 3점 라인 느낌
  if (sport === 'basketball') {
    return (
      <div className={`${baseClass} bg-[#e68a45]/20 group-hover:bg-[#e68a45]/30`}>
        {/* 하프 라인 */}
        <div className='absolute top-1/2 left-0 right-0 h-[2px] bg-white/20 -translate-y-1/2' />
        {/* 키 (Key) 영역 */}
        <div className='absolute top-0 left-1/2 w-12 h-12 border-2 border-white/20 -translate-x-1/2 border-t-0' />
        <div className='absolute bottom-0 left-1/2 w-12 h-12 border-2 border-white/20 -translate-x-1/2 border-b-0' />
        {/* 센터 서클 */}
        <div className='absolute top-1/2 left-1/2 w-8 h-8 rounded-full border-2 border-white/20 -translate-x-1/2 -translate-y-1/2' />
      </div>
    )
  }

  // 3. LoL: 어두운 네이비/보라 + 대각선 라인
  if (sport === 'lol') {
    return (
      <div className={`${baseClass} bg-[#0f172a]/80 group-hover:bg-[#0f172a]`}>
        {/* 대각선 (미드 라인) */}
        <div className='absolute inset-0 border-l border-white/10 rotate-45 scale-150 origin-center' />
        {/* 강 (River) */}
        <div className='absolute inset-0 border-l-20 border-[#0ea5e9]/10 -rotate-45 scale-150 origin-center' />
      </div>
    )
  }

  // 기본값 (기타)
  return <div className={`${baseClass} bg-muted`} />
}

export default TacticThumbnail

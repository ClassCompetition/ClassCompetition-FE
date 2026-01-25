// Initial positions for different sports
export const initialPositions = {
  lol: [
    { id: '1', name: '', role: 'TOP', x: 15, y: 15, color: 'bg-[#529DCB]' }, // Top -> TOP
    { id: '2', name: '', role: 'JGL', x: 35, y: 40, color: 'bg-[#71BF50]' }, // Jungle -> JGL
    { id: '3', name: '', role: 'MID', x: 50, y: 50, color: 'bg-[#ECA063]' }, // Mid -> MID
    { id: '4', name: '', role: 'ADC', x: 85, y: 80, color: 'bg-[#D46934]' },
    { id: '5', name: '', role: 'SUP', x: 80, y: 85, color: 'bg-[#F3CC4F]' }, // Support -> SUP
  ],
  soccer: [
    { id: '1', name: '', role: 'GK', x: 50, y: 90, color: 'bg-[#F3CC4F]' }, // Goalkeeper -> GK
    { id: '2', name: '', role: 'LB', x: 15, y: 75, color: 'bg-[#529DCB]' }, // Left Back -> LB
    { id: '3', name: '', role: 'CB', x: 35, y: 80, color: 'bg-[#529DCB]' }, // Center Back -> CB
    { id: '4', name: '', role: 'CB', x: 65, y: 80, color: 'bg-[#529DCB]' },
    { id: '5', name: '', role: 'RB', x: 85, y: 75, color: 'bg-[#529DCB]' }, // Right Back -> RB
    { id: '6', name: '', role: 'CMF', x: 30, y: 55, color: 'bg-[#71BF50]' }, // Central Mid -> CMF
    { id: '7', name: '', role: 'CMF', x: 50, y: 50, color: 'bg-[#71BF50]' },
    { id: '8', name: '', role: 'CMF', x: 70, y: 55, color: 'bg-[#71BF50]' },
    { id: '9', name: '', role: 'LW', x: 20, y: 25, color: 'bg-[#D46934]' }, // Left Wing -> LW
    { id: '10', name: '', role: 'ST', x: 50, y: 20, color: 'bg-[#D46934]' }, // Striker -> ST
    { id: '11', name: '', role: 'RW', x: 80, y: 25, color: 'bg-[#D46934]' }, // Right Wing -> RW
  ],
  futsal: [
    { id: '1', name: '', role: 'GK', x: 50, y: 90, color: 'bg-[#F3CC4F]' },
    { id: '2', name: '', role: 'Fixo', x: 50, y: 70, color: 'bg-[#529DCB]' },
    { id: '3', name: '', role: 'Ala', x: 20, y: 50, color: 'bg-[#71BF50]' }, // Ala L -> Ala
    { id: '4', name: '', role: 'Ala', x: 80, y: 50, color: 'bg-[#71BF50]' }, // Ala R -> Ala
    { id: '5', name: '', role: 'Pivo', x: 50, y: 25, color: 'bg-[#D46934]' },
  ],
  basketball: [
    { id: '1', name: '', role: 'PG', x: 50, y: 75, color: 'bg-[#529DCB]' }, // Point Guard -> PG
    { id: '2', name: '', role: 'SG', x: 80, y: 60, color: 'bg-[#71BF50]' }, // Shooting Guard -> SG
    { id: '3', name: '', role: 'SF', x: 20, y: 60, color: 'bg-[#71BF50]' }, // Small Forward -> SF
    { id: '4', name: '', role: 'PF', x: 30, y: 35, color: 'bg-[#ECA063]' }, // Power Forward -> PF
    { id: '5', name: '', role: 'C', x: 70, y: 35, color: 'bg-[#D46934]' }, // Center -> C
  ],
}

// 역할(Role)에 맞는 Tailwind 색상 클래스를 반환하는 함수
export const getColorByRole = (role) => {
  switch (role) {
    // 1. 공격수 (Red/Orange)
    case 'FW':
    case 'LW':
    case 'RW':
    case 'ST':
    case 'CF':
    case 'Pivo':
    case 'Ala':
      return 'bg-[#D46934]'

    // 2. 미드필더 (Green)
    case 'MF':
    case 'CM':
    case 'CM1':
    case 'CM2':
    case 'CM3':
    case 'LMF':
    case 'RMF':
    case 'CMF':
    case 'AMF':
    case 'DMF':
    case 'Ala L':
    case 'Ala R':
      return 'bg-[#71BF50]'

    // 3. 수비수 (Blue)
    case 'DF':
    case 'CB':
    case 'CB1':
    case 'CB2':
    case 'LB':
    case 'RB':
    case 'LWB':
    case 'RWB':
    case 'Fixo':
      return 'bg-[#529DCB]'

    // 4. 골키퍼 (Yellow)
    case 'GK':
      return 'bg-[#F3CC4F]'

    // --- [LoL, 농구 등은 기존 유지] ---
    case 'TOP':
      return 'bg-[#529DCB]'
    case 'JGL':
      return 'bg-[#71BF50]'
    case 'MID':
      return 'bg-[#ECA063]'
    case 'ADC':
      return 'bg-[#D46934]'
    case 'SUP':
      return 'bg-[#F3CC4F]'

    case 'PG':
      return 'bg-[#529DCB]'
    case 'SG':
    case 'SF':
      return 'bg-[#71BF50]'
    case 'PF':
      return 'bg-[#ECA063]'
    case 'C':
      return 'bg-[#D46934]'

    default:
      return 'bg-gray-500'
  }
}

// 좌표에 따른 역할 계산 로직
export const getRoleFromCoords = (x, y, boardType) => {
  // ----------------------------------------------------
  // [축구 (Soccer)] - 상세 포지션 로직 적용
  // ----------------------------------------------------
  if (boardType === 'soccer') {
    // 1. 골키퍼 구역 (가장 하단)
    if (y > 90) return 'GK'

    // 2. 수비 라인 (Y: 72 ~ 90)
    if (y > 72) {
      if (x < 30) return 'LB'
      if (x > 70) return 'RB'
      return 'CB'
    }

    // 3. 수비형 미드필더 (Y: 58 ~ 72) - 수비 바로 앞
    if (y > 58) {
      return 'DMF' // 위치상 중앙/측면 구분 없이 보통 DMF로 통칭
    }

    // 4. 중앙 미드필더 구역 (Y: 42 ~ 58) - 센터 서클 부근
    if (y > 42) {
      if (x < 30) return 'LMF' // 왼쪽 미드필더
      if (x > 70) return 'RMF' // 오른쪽 미드필더
      return 'CMF' // 중앙 미드필더
    }

    // 5. 공격형 미드필더 구역 (Y: 28 ~ 42) - 공격수 바로 뒤
    if (y > 28) {
      return 'AMF'
    }

    // 6. 공격수 라인 (Y: 0 ~ 28) - 최전방
    if (x < 30) return 'LW'
    if (x > 70) return 'RW'
    return 'ST'
  }

  // [풋살 (Futsal)]
  if (boardType === 'futsal') {
    if (y > 85) return 'GK'
    if (y > 65) return 'Fixo'
    if (y > 35) {
      if (x < 50) return 'Ala L'
      else return 'Ala R'
    }
    return 'Pivo'
  }

  // [농구 (Basketball)]
  if (boardType === 'basketball') {
    if (y > 65) return 'PG'
    if (y < 40 && x > 30 && x < 70) return 'C'
    if (y < 50) return 'PF'
    return 'SG' // 나머지는 SG/SF 통칭
  }

  // [LoL]
  if (boardType === 'lol') {
    if (x < 40 && y < 40) return 'TOP'
    if (x > 60 && y > 60) {
      if (x > 80 && y > 80) return 'SUP'
      return 'ADC'
    }
    if (x > 35 && x < 65 && y > 35 && y < 65) return 'MID'
    return 'JGL'
  }

  return 'Unknown'
}

/**
 * 선수 위치(x, y)를 기반으로 포메이션 문자열(예: "4-3-3")을 계산
 */
export const calculateFormation = (positions, boardType) => {
  // 1. 계산 불필요 조건 (LoL, 데이터 없음 등)
  if (boardType === 'lol' || !positions || positions.length === 0) return null

  // 2. 필드 플레이어만 필터링 (GK 제외)
  const outfieldPlayers = positions.filter((p) => {
    if (boardType === 'basketball') return true
    return p.role !== 'GK'
  })

  if (outfieldPlayers.length === 0) return ''

  // 3. Y축 기준 정렬 (숫자가 큰 하단(수비) -> 상단(공격) 순서)
  // 화면 좌표계: Y=100(바닥), Y=0(꼭대기)
  const sorted = [...outfieldPlayers].sort((a, b) => b.y - a.y)

  // 4. 라인 그룹핑 로직
  const lines = []
  let currentLineCount = 1
  let anchorY = sorted[0].y

  // [수정됨] Y축 차이 허용 범위 (12 -> 8)
  // 값이 작을수록 조금만 위아래로 떨어져도 다른 줄로 인식합니다.
  // 8% 정도면 "4-4-2"의 일자 배치도 허용하면서, "4-1-2-3"의 단차도 구별합니다.
  const THRESHOLD = 8

  for (let i = 1; i < sorted.length; i++) {
    const diff = Math.abs(sorted[i].y - anchorY)

    if (diff < THRESHOLD) {
      // 차이가 작으면 같은 줄에 있는 것으로 간주
      currentLineCount++
    } else {
      // 차이가 크면 줄 바꿈
      lines.push(currentLineCount)
      currentLineCount = 1 // 카운트 초기화
      anchorY = sorted[i].y // 새로운 기준점 설정
    }
  }
  // 마지막 라인 추가
  lines.push(currentLineCount)

  return lines.join('-')
}

// Board backgrounds
export const boardBackgrounds = {
  lol: (
    <div className='absolute inset-0 bg-linear-to-br from-[#529DCB]/20 via-slate-200 to-[#D46934]/20'>
      {/* Simplified Summoner's Rift representation */}
      <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
        {/* River */}
        <path d='M0 100 L100 0' stroke='rgba(59, 130, 246, 0.3)' strokeWidth='8' fill='none' />
        {/* Mid lane */}
        <path d='M15 85 L85 15' stroke='rgba(156, 163, 175, 0.2)' strokeWidth='3' fill='none' />
        {/* Top lane */}
        <path
          d='M10 85 L10 10 L85 10'
          stroke='rgba(156, 163, 175, 0.2)'
          strokeWidth='3'
          fill='none'
        />
        {/* Bot lane */}
        <path
          d='M15 90 L90 90 L90 15'
          stroke='rgba(156, 163, 175, 0.2)'
          strokeWidth='3'
          fill='none'
        />
        {/* Blue base */}
        <circle cx='8' cy='92' r='6' fill='rgba(59, 130, 246, 0.3)' />
        {/* Red base */}
        <circle cx='92' cy='8' r='6' fill='rgba(239, 68, 68, 0.3)' />
      </svg>
    </div>
  ),
  soccer: (
    <div className='absolute inset-0 bg-[#71BF50]/40'>
      <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
        {/* Field outline */}
        <rect
          x='2'
          y='2'
          width='96'
          height='96'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        {/* Center line */}
        <line x1='2' y1='50' x2='98' y2='50' stroke='white' strokeWidth='0.5' opacity='0.5' />
        {/* Center circle */}
        <circle cx='50' cy='50' r='12' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
        {/* Penalty areas */}
        <rect
          x='25'
          y='2'
          width='50'
          height='18'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        <rect
          x='25'
          y='80'
          width='50'
          height='18'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        {/* Goal areas */}
        <rect
          x='35'
          y='2'
          width='30'
          height='8'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        <rect
          x='35'
          y='90'
          width='30'
          height='8'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
      </svg>
    </div>
  ),
  futsal: (
    <div className='absolute inset-0 bg-[#ECA063]/30'>
      <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
        {/* Court outline */}
        <rect
          x='5'
          y='5'
          width='90'
          height='90'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        {/* Center line */}
        <line x1='5' y1='50' x2='95' y2='50' stroke='white' strokeWidth='0.5' opacity='0.5' />
        {/* Center circle */}
        <circle cx='50' cy='50' r='10' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
        {/* Penalty areas */}
        <path
          d='M30 5 L30 20 Q50 25 70 20 L70 5'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        <path
          d='M30 95 L30 80 Q50 75 70 80 L70 95'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
      </svg>
    </div>
  ),
  basketball: (
    <div className='absolute inset-0 bg-[#D46934]/25'>
      <svg className='h-full w-full' viewBox='0 0 100 100' preserveAspectRatio='none'>
        {/* Court outline */}
        <rect
          x='5'
          y='5'
          width='90'
          height='90'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        {/* Center line */}
        <line x1='5' y1='50' x2='95' y2='50' stroke='white' strokeWidth='0.5' opacity='0.5' />
        {/* Center circle */}
        <circle cx='50' cy='50' r='10' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
        {/* Three-point lines */}
        <path
          d='M20 5 L20 25 Q50 45 80 25 L80 5'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        <path
          d='M20 95 L20 75 Q50 55 80 75 L80 95'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        {/* Key areas */}
        <rect
          x='35'
          y='5'
          width='30'
          height='20'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        <rect
          x='35'
          y='75'
          width='30'
          height='20'
          fill='none'
          stroke='white'
          strokeWidth='0.5'
          opacity='0.5'
        />
        {/* Baskets */}
        <circle cx='50' cy='8' r='2' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
        <circle cx='50' cy='92' r='2' fill='none' stroke='white' strokeWidth='0.5' opacity='0.5' />
      </svg>
    </div>
  ),
}

// Board type display names
export const boardTitles = {
  lol: '소환사의 협곡',
  soccer: '축구장',
  futsal: '풋살장',
  basketball: '농구 코트',
}

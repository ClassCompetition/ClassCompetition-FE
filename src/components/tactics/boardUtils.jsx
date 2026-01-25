// Initial positions for different sports
export const initialPositions = {
  lol: [
    { id: '1', name: 'Top', role: 'Top', x: 15, y: 15, color: 'bg-[#529DCB]' },
    { id: '2', name: 'Jg', role: 'Jungle', x: 35, y: 40, color: 'bg-[#71BF50]' },
    { id: '3', name: 'Mid', role: 'Mid', x: 50, y: 50, color: 'bg-[#ECA063]' },
    { id: '4', name: 'ADC', role: 'ADC', x: 85, y: 80, color: 'bg-[#D46934]' },
    { id: '5', name: 'Sup', role: 'Support', x: 80, y: 85, color: 'bg-[#F3CC4F]' },
  ],
  soccer: [
    { id: '1', name: 'GK', role: 'Goalkeeper', x: 50, y: 90, color: 'bg-[#F3CC4F]' },
    { id: '2', name: 'LB', role: 'Left Back', x: 15, y: 75, color: 'bg-[#529DCB]' },
    { id: '3', name: 'CB1', role: 'Center Back', x: 35, y: 80, color: 'bg-[#529DCB]' },
    { id: '4', name: 'CB2', role: 'Center Back', x: 65, y: 80, color: 'bg-[#529DCB]' },
    { id: '5', name: 'RB', role: 'Right Back', x: 85, y: 75, color: 'bg-[#529DCB]' },
    { id: '6', name: 'CM1', role: 'Central Mid', x: 30, y: 55, color: 'bg-[#71BF50]' },
    { id: '7', name: 'CM2', role: 'Central Mid', x: 50, y: 50, color: 'bg-[#71BF50]' },
    { id: '8', name: 'CM3', role: 'Central Mid', x: 70, y: 55, color: 'bg-[#71BF50]' },
    { id: '9', name: 'LW', role: 'Left Wing', x: 20, y: 25, color: 'bg-[#D46934]' },
    { id: '10', name: 'ST', role: 'Striker', x: 50, y: 20, color: 'bg-[#D46934]' },
    { id: '11', name: 'RW', role: 'Right Wing', x: 80, y: 25, color: 'bg-[#D46934]' },
  ],
  futsal: [
    { id: '1', name: 'GK', role: 'Goalkeeper', x: 50, y: 90, color: 'bg-[#F3CC4F]' },
    { id: '2', name: 'Fixo', role: 'Defender', x: 50, y: 70, color: 'bg-[#529DCB]' },
    { id: '3', name: 'Ala L', role: 'Left Wing', x: 20, y: 50, color: 'bg-[#71BF50]' },
    { id: '4', name: 'Ala R', role: 'Right Wing', x: 80, y: 50, color: 'bg-[#71BF50]' },
    { id: '5', name: 'Pivo', role: 'Pivot', x: 50, y: 25, color: 'bg-[#D46934]' },
  ],
  basketball: [
    { id: '1', name: 'PG', role: 'Point Guard', x: 50, y: 75, color: 'bg-[#529DCB]' },
    { id: '2', name: 'SG', role: 'Shooting Guard', x: 80, y: 60, color: 'bg-[#71BF50]' },
    { id: '3', name: 'SF', role: 'Small Forward', x: 20, y: 60, color: 'bg-[#71BF50]' },
    { id: '4', name: 'PF', role: 'Power Forward', x: 30, y: 35, color: 'bg-[#ECA063]' },
    { id: '5', name: 'C', role: 'Center', x: 70, y: 35, color: 'bg-[#D46934]' },
  ],
}

// Board backgrounds
export const boardBackgrounds = {
  lol: (
    <div className='absolute inset-0 bg-gradient-to-br from-[#529DCB]/20 via-slate-200 to-[#D46934]/20'>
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

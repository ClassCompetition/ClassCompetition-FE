export const MOCK_TEAMS = [
  {
    id: 'team-1',
    name: '컴공 Tigers',
    sport: 'LoL',
    sportType: 'lol',
    inviteCode: 'TIGER2026',
    description: '컴퓨터공학과 LoL 동아리입니다. 챌린저 2명 보유!',
    wins: 12,
    losses: 3,
    matchCount: 15,
    currentUserRole: 'leader',
    representativeTacticId: 4, // 대표 전술 ID (LoL)
    members: [
      { id: 'm1', name: '김철수', role: 'leader', position: 'Jungle', joinedAt: '2025.12.01' },
      { id: 'm2', name: '이영희', role: 'member', position: 'Mid', joinedAt: '2025.12.05' },
      { id: 'm3', name: '박지민', role: 'member', position: 'ADC', joinedAt: '2025.12.10' },
      { id: 'm4', name: '최민수', role: 'member', position: 'Support', joinedAt: '2025.12.12' },
      { id: 'm5', name: '정수아', role: 'member', position: 'Top', joinedAt: '2025.12.15' },
      // 후보 선수 (Substitutes)
      { id: 'm6', name: '홍길동', role: 'member', position: 'Mid', joinedAt: '2026.01.10' },
      { id: 'm7', name: '임꺽정', role: 'member', position: 'Top', joinedAt: '2026.01.12' },
    ],
    pendingRequests: [{ id: 'r1', name: '신입생1', position: 'ADC', appliedAt: '2026.01.22' }],
  },
  {
    id: 'team-2',
    name: '전자 Eagles',
    sport: 'Soccer',
    sportType: 'soccer',
    inviteCode: 'EAGLE2026',
    description: '전자공학과 축구 소모임입니다. 매주 수요일 연습!',
    wins: 5,
    losses: 1,
    matchCount: 6,
    currentUserRole: 'member',
    members: [
      // 11명 선발
      { id: 's1', name: '손흥민', role: 'leader', position: 'FW', joinedAt: '2025.11.01' },
      { id: 's2', name: '박지성', role: 'member', position: 'MF', joinedAt: '2025.11.02' },
      { id: 's3', name: '차범근', role: 'member', position: 'FW', joinedAt: '2025.11.03' },
      { id: 's4', name: '기성용', role: 'member', position: 'MF', joinedAt: '2025.11.04' },
      { id: 's5', name: '이청용', role: 'member', position: 'MF', joinedAt: '2025.11.05' },
      { id: 's6', name: '김민재', role: 'member', position: 'DF', joinedAt: '2025.11.06' },
      { id: 's7', name: '홍명보', role: 'member', position: 'DF', joinedAt: '2025.11.07' },
      { id: 's8', name: '이영표', role: 'member', position: 'DF', joinedAt: '2025.11.08' },
      { id: 's9', name: '송종국', role: 'member', position: 'DF', joinedAt: '2025.11.09' },
      { id: 's10', name: '조현우', role: 'member', position: 'GK', joinedAt: '2025.11.10' },
      { id: 's11', name: '안정환', role: 'member', position: 'FW', joinedAt: '2025.11.11' },
      // 후보
      { id: 's12', name: '이강인', role: 'member', position: 'MF', joinedAt: '2026.01.01' },
      { id: 's13', name: '황희찬', role: 'member', position: 'FW', joinedAt: '2026.01.02' },
    ],
    pendingRequests: [],
  },
  {
    id: 'team-3',
    name: '기계 Wolves',
    sport: 'Basketball',
    sportType: 'basketball',
    inviteCode: 'WOLF2026',
    description: '기계공학과 농구팀. 중앙동아리 리그 참가 중.',
    wins: 10,
    losses: 5,
    matchCount: 15,
    currentUserRole: 'member',
    members: [
      { id: 'b1', name: '강백호', role: 'leader', position: 'PF', joinedAt: '2025.09.01' },
      { id: 'b2', name: '서태웅', role: 'member', position: 'SF', joinedAt: '2025.09.01' },
      { id: 'b3', name: '채치수', role: 'member', position: 'C', joinedAt: '2025.09.01' },
      { id: 'b4', name: '정대만', role: 'member', position: 'SG', joinedAt: '2025.09.01' },
      { id: 'b5', name: '송태섭', role: 'member', position: 'PG', joinedAt: '2025.09.01' },
      // 후보
      { id: 'b6', name: '권준호', role: 'member', position: 'SF', joinedAt: '2025.09.02' },
    ],
    pendingRequests: [],
  },
  {
    id: 'team-4',
    name: '건축 Builders',
    sport: 'Futsal',
    sportType: 'futsal',
    inviteCode: 'BUILD2026',
    description: '건축학과 풋살팀입니다.',
    wins: 3,
    losses: 3,
    matchCount: 6,
    currentUserRole: 'member',
    members: [
      { id: 'f1', name: '김건축', role: 'leader', position: 'Fixo', joinedAt: '2025.10.10' },
      { id: 'f2', name: '이시공', role: 'member', position: 'Ala', joinedAt: '2025.10.10' },
      { id: 'f3', name: '박설계', role: 'member', position: 'Ala', joinedAt: '2025.10.10' },
      { id: 'f4', name: '최구조', role: 'member', position: 'Pivo', joinedAt: '2025.10.10' },
      { id: 'f5', name: '정환경', role: 'member', position: 'GK', joinedAt: '2025.10.10' },
      // 후보
      { id: 'f6', name: '한디자인', role: 'member', position: 'Ala', joinedAt: '2025.12.01' },
    ],
    pendingRequests: [],
  },
]

// 대회 목록 (연동 테스트용)
export const MOCK_TOURNAMENTS = [
  {
    id: 'tour-1',
    name: '2026 학과 대항전 (LoL)',
    sport: 'LoL',
    status: 'ONGOING',
    teams: ['team-1', 'team-99'],
  },
  {
    id: 'tour-2',
    name: '신입생 환영 풋살대회',
    sport: 'Soccer', // or Futsal
    status: 'ENDED',
    winnerId: 'team-2',
    teams: ['team-2', 'team-88'],
  },
  {
    id: 'tour-3',
    name: '전국 대학 e스포츠 대회',
    sport: 'LoL',
    status: 'UPCOMING',
    teams: ['team-1'],
  },
  {
    id: 'tour-open',
    name: '비공개 스크림 매치',
    sport: 'LoL',
    status: 'UPCOMING',
    teams: ['team-2', 'team-3'], // 내 팀(team-1) 없음 -> 참가 신청 버튼 보여야 함
    isPrivate: true,
    inviteCode: 'SCREAM26',
    description: '초대받은 팀만 참여 가능한 스크림입니다.',
    managerId: 101, // 내가 관리자 -> 관리자 화면 확인용
  },
  {
    id: 'tour-join-test',
    name: '참가 신청 테스트 대회',
    sport: 'LoL',
    status: 'UPCOMING',
    teams: ['team-dummy-1', 'team-dummy-2'], // 내 팀 아님 -> 참가 버튼 보여야 함
    description: '참가 버튼 테스트용 공개 대회입니다.',
    managerId: 999, // 내가 관리자 아님
  },
  {
    id: 'tour-9',
    name: '2025 2학기 총장배',
    sport: 'LoL',
    status: 'ENDED',
    winnerId: 'team-1',
    teams: ['team-1', 'team-2', 'team-3', 'team-4'],
    startDate: '2025.09.01',
    endDate: '2025.12.20',
    description: '2025학년도 2학기 총장배 교내 LoL 대회입니다.',
  },
  {
    id: 'tour-league-1',
    name: '2026 봄학기 축구 리그',
    sport: 'Soccer',
    format: 'league', // 리그전 포맷
    status: 'ONGOING',
    teams: ['team-1', 'team-2', 'team-3', 'team-4'],
    startDate: '2026.03.01',
    endDate: '2026.05.30',
    description: '2026학년도 봄학기 축구 리그전입니다. 모든 팀이 서로 한 번씩 경기를 진행합니다.',
    managerId: 101,
  },
]

// 팀 별 경기 기록 (TeamDetail에서 사용)
export const MOCK_MATCHES = {
  'team-1': [
    {
      id: 'm1',
      opponent: '전자 Eagles',
      result: 'win',
      score: '2:1',
      date: '2026.01.20',
      tournament: '2026 학과 대항전 (LoL)',
      status: 'ended', // ended | ongoing | upcoming
    },
    {
      id: 'm2',
      opponent: '기계 Wolves',
      result: 'win',
      score: '2:0',
      date: '2026.01.18',
      tournament: '2026 학과 대항전 (LoL)',
      status: 'ended',
    },
    {
      id: 'm3',
      opponent: '화공 Phoenix', // 내일 경기
      result: null,
      score: null,
      date: '2026.01.27',
      tournament: '2026 학과 대항전 (LoL)',
      status: 'upcoming',
    },
    {
      id: 'm4',
      opponent: '예술 Art', // 진행 중
      result: null,
      score: null,
      date: '2026.01.26',
      tournament: '2026 학과 대항전 (LoL)',
      status: 'ongoing',
    },
  ],
  'team-2': [
    {
      id: 'm5',
      opponent: '컴공 Tigers FC',
      result: 'win',
      score: '3:1',
      date: '2026.01.10',
      tournament: '신입생 환영 풋살대회',
      status: 'ended',
    },
  ],
  'team-3': [],
  'team-4': [],
}

// 팀 별 참가 대회 정보 (TeamTournamentsList에서 사용)
export const MOCK_TEAM_TOURNAMENTS = {
  'team-1': [
    {
      id: 'tour-1',
      name: '2026 학과 대항전 (LoL)',
      status: 'ONGOING',
      nextMatch: 'vs 화공 Phoenix (01.27)',
      result: null,
    },
    {
      id: 'tour-3',
      name: '전국 대학 e스포츠 대회',
      status: 'UPCOMING',
      nextMatch: '예선전 (02.10)',
      result: null,
    },
    {
      id: 'tour-9',
      name: '2025 2학기 총장배',
      status: 'ENDED',
      nextMatch: '-',
      result: '우승',
    },
  ],
  'team-2': [
    {
      id: 'tour-2',
      name: '신입생 환영 풋살대회',
      status: 'ENDED',
      nextMatch: '-',
      result: '우승',
    },
  ],
  'team-3': [],
  'team-4': [],
}

export const MOCK_BRACKETS = {
  'tour-2': [
    {
      roundName: '8강',
      matches: [
        {
          id: 'm1',
          status: 'DONE',
          winnerTeamId: 'team-1', // 승리 팀 ID
          teamA: { id: 'team-1', name: '컴공 Tigers', score: 2 },
          teamB: { id: 'team-101', name: '경영 Bulls', score: 1 },
        },
        {
          id: 'm2',
          status: 'DONE',
          winnerTeamId: 'team-2',
          teamA: { id: 'team-2', name: '전자 Eagles', score: 3 },
          teamB: { id: 'team-3', name: '기계 Wolves', score: 0 },
        },
        {
          id: 'm3',
          status: 'DONE',
          winnerTeamId: 'team-103',
          teamA: { id: 'team-102', name: '화공 Phoenix', score: 0 },
          teamB: { id: 'team-103', name: '예술 Art', score: 2 },
        },
        {
          id: 'm4',
          status: 'DONE',
          winnerTeamId: 'team-104',
          teamA: { id: 'team-104', name: '물리 Atoms', score: 1 },
          teamB: { id: 'team-105', name: '수학 Pi', score: 0 },
        },
      ],
    },
    {
      roundName: '준결승',
      matches: [
        {
          id: 'm5',
          status: 'DONE',
          winnerTeamId: 'team-2',
          teamA: { id: 'team-1', name: '컴공 Tigers', score: 1 },
          teamB: { id: 'team-2', name: '전자 Eagles', score: 3 },
        },
        {
          id: 'm6',
          status: 'DONE',
          winnerTeamId: 'team-103',
          teamA: { id: 'team-103', name: '예술 Art', score: 2 },
          teamB: { id: 'team-104', name: '물리 Atoms', score: 1 },
        },
      ],
    },
    {
      roundName: '결승',
      matches: [
        {
          id: 'm7',
          status: 'DONE',
          winnerTeamId: 'team-2',
          teamA: { id: 'team-2', name: '전자 Eagles', score: 2 },
          teamB: { id: 'team-103', name: '예술 Art', score: 0 },
        },
      ],
    },
  ],
  'tour-1': [
    // 진행 중인 대회
    {
      roundName: '준결승',
      matches: [
        {
          id: 'm10',
          status: 'UPCOMING', // 예정된 경기
          winnerTeamId: null,
          teamA: { id: 'team-1', name: '컴공 Tigers', score: null },
          teamB: { id: 'team-102', name: '화공 Phoenix', score: null },
        },
        {
          id: 'm11',
          status: 'DONE',
          winnerTeamId: 'team-2',
          teamA: { id: 'team-2', name: '전자 Eagles', score: 2 },
          teamB: { id: 'team-3', name: '기계 Wolves', score: 0 },
        },
      ],
    },
    {
      roundName: '결승',
      matches: [
        {
          id: 'm12',
          status: 'UPCOMING', // 아직 대진 미확정
          winnerTeamId: null,
          teamA: { id: 'tbd-1', name: 'TBD', score: null }, // TBD 처리
          teamB: { id: 'team-2', name: '전자 Eagles', score: null },
        },
      ],
    },
  ],
  'tour-9': [
    // 2025 2학기 총장배 (종료)
    {
      roundName: '4강',
      matches: [
        {
          id: 'm9-1',
          status: 'DONE',
          winnerTeamId: 'team-1',
          teamA: { id: 'team-1', name: '컴공 Tigers', score: 2 },
          teamB: { id: 'team-4', name: '건축 Builders', score: 0 },
        },
        {
          id: 'm9-2',
          status: 'DONE',
          winnerTeamId: 'team-101',
          teamA: { id: 'team-2', name: '전자 Eagles', score: 1 },
          teamB: { id: 'team-101', name: '경영 Bulls', score: 2 },
        },
      ],
    },
    {
      roundName: '결승',
      matches: [
        {
          id: 'm9-3',
          status: 'DONE',
          winnerTeamId: 'team-1',
          teamA: { id: 'team-1', name: '컴공 Tigers', score: 3 },
          teamB: { id: 'team-101', name: '경영 Bulls', score: 1 },
        },
      ],
    },
  ],
  'tour-open': [], // 아직 대진표 없음
  'tour-join-test': [],
}

export const CURRENT_USER = {
  id: 101,
  name: '손흥민',
}

export const MOCK_SAVED_TACTICS = [
  {
    id: 1,
    creatorId: 101,
    creatorName: '손흥민',
    date: '2024-03-15',
    type: 'formation',
    name: '공격적인 4-3-3',
    boardType: 'soccer',
    isPublic: false,
    positions: [
      { id: 'p1', x: 50, y: 90, role: 'GK', name: '조현우', color: 'bg-yellow-500' },
      { id: 'p2', x: 20, y: 70, role: 'DF', name: '김민재', color: 'bg-blue-600' },
      { id: 'p3', x: 80, y: 70, role: 'DF', name: '이영표', color: 'bg-blue-600' },
      { id: 'p4', x: 50, y: 70, role: 'DF', name: '홍명보', color: 'bg-blue-600' },
      { id: 'p5', x: 30, y: 50, role: 'MF', name: '박지성', color: 'bg-green-600' },
      { id: 'p6', x: 70, y: 50, role: 'MF', name: '이상윤', color: 'bg-green-600' },
      { id: 'p7', x: 50, y: 40, role: 'MF', name: '기성용', color: 'bg-green-600' },
      { id: 'p8', x: 15, y: 25, role: 'FW', name: '손흥민', color: 'bg-red-600' },
      { id: 'p9', x: 85, y: 25, role: 'FW', name: '설기현', color: 'bg-red-600' },
      { id: 'p10', x: 50, y: 15, role: 'FW', name: '안정환', color: 'bg-red-600' },
    ],
  },
  {
    id: 2,
    creatorId: 102,
    creatorName: '이강인',
    date: '2024-03-10',
    type: 'strategy',
    name: '역습 전략',
    boardType: 'soccer',
    isPublic: false,
    positions: [
      { id: 'p1', x: 50, y: 90, role: 'GK', color: 'bg-yellow-500' },
      { id: 'p2', x: 40, y: 60, role: 'MF', color: 'bg-green-600' },
    ],
  },
  {
    id: 3,
    creatorId: 103,
    creatorName: '김민재',
    date: '2024-03-01',
    type: 'setpiece',
    name: '코너킥 세트피스',
    boardType: 'soccer',
    isPublic: false,
    positions: [],
  },
  {
    id: 4,
    creatorId: 101, // 현재 유저
    creatorName: '손흥민',
    date: '2026-01-20',
    type: 'strategy',
    name: '표준 2-1-2 라인 운영',
    boardType: 'lol',
    isPublic: false,
    positions: [
      { id: 'l1', x: 20, y: 20, role: 'TOP', name: '정수아', color: 'bg-[#529DCB]' },
      { id: 'l2', x: 30, y: 40, role: 'JGL', name: '김철수', color: 'bg-[#71BF50]' },
      { id: 'l3', x: 50, y: 50, role: 'MID', name: '이영희', color: 'bg-[#ECA063]' },
      { id: 'l4', x: 80, y: 80, role: 'ADC', name: '박지민', color: 'bg-[#D46934]' },
      { id: 'l5', x: 85, y: 75, role: 'SUP', name: '최민수', color: 'bg-[#F3CC4F]' },
    ],
  },
  {
    id: 5,
    creatorId: 'm2', // 이영희 (팀원)
    creatorName: '이영희',
    date: '2026-01-25',
    type: 'strategy',
    name: '바텀 올인 전략',
    boardType: 'lol',
    isPublic: true, // 전체 공개 (Public)
    positions: [
      { id: 'l1', x: 20, y: 15, role: 'TOP', name: '정수아', color: 'bg-[#529DCB]' },
      { id: 'l2', x: 80, y: 85, role: 'JGL', name: '김철수', color: 'bg-[#71BF50]' }, // 정글이 바텀 근처
      { id: 'l3', x: 60, y: 60, role: 'MID', name: '이영희', color: 'bg-[#ECA063]' }, // 미드도 아래쪽 무빙
      { id: 'l4', x: 85, y: 85, role: 'ADC', name: '박지민', color: 'bg-[#D46934]' },
      { id: 'l5', x: 90, y: 80, role: 'SUP', name: '최민수', color: 'bg-[#F3CC4F]' },
    ],
  },
]

// 리그 순위표 데이터
export const MOCK_LEAGUE_STANDINGS = {
  'tour-league-1': [
    {
      teamId: 'team-2',
      teamName: '전자 Eagles',
      played: 3,
      won: 3,
      drawn: 0,
      lost: 0,
      goalsFor: 9,
      goalsAgainst: 2,
      points: 9,
      recentForm: ['W', 'W', 'W'], // W: 승, D: 무, L: 패
      rankChange: 0, // 순위 변동 (양수: 상승, 음수: 하락, 0: 유지)
    },
    {
      teamId: 'team-1',
      teamName: '컴공 Tigers',
      played: 3,
      won: 2,
      drawn: 0,
      lost: 1,
      goalsFor: 7,
      goalsAgainst: 4,
      points: 6,
      recentForm: ['W', 'L', 'W'],
      rankChange: 1, // 1계단 상승
    },
    {
      teamId: 'team-3',
      teamName: '기계 Wolves',
      played: 3,
      won: 1,
      drawn: 0,
      lost: 2,
      goalsFor: 3,
      goalsAgainst: 6,
      points: 3,
      recentForm: ['L', 'W', 'L'],
      rankChange: -1, // 1계단 하락
    },
    {
      teamId: 'team-4',
      teamName: '건축 Builders',
      played: 3,
      won: 0,
      drawn: 0,
      lost: 3,
      goalsFor: 1,
      goalsAgainst: 8,
      points: 0,
      recentForm: ['L', 'L', 'L'],
      rankChange: 0,
    },
  ],
}

// 리그 경기 일정
export const MOCK_LEAGUE_MATCHES = {
  'tour-league-1': [
    // 1라운드
    {
      id: 'league-m1',
      round: '1라운드',
      teamAId: 'team-1',
      teamAName: '컴공 Tigers',
      teamBId: 'team-2',
      teamBName: '전자 Eagles',
      teamAScore: 2,
      teamBScore: 3,
      status: 'DONE',
      winnerTeamId: 'team-2',
      date: '2026.03.05',
      time: '14:00',
      venue: '중앙운동장',
    },
    {
      id: 'league-m2',
      round: '1라운드',
      teamAId: 'team-3',
      teamAName: '기계 Wolves',
      teamBId: 'team-4',
      teamBName: '건축 Builders',
      teamAScore: 2,
      teamBScore: 0,
      status: 'DONE',
      winnerTeamId: 'team-3',
      date: '2026.03.05',
      time: '16:00',
      venue: '중앙운동장',
    },
    // 2라운드
    {
      id: 'league-m3',
      round: '2라운드',
      teamAId: 'team-1',
      teamAName: '컴공 Tigers',
      teamBId: 'team-3',
      teamBName: '기계 Wolves',
      teamAScore: 3,
      teamBScore: 1,
      status: 'DONE',
      winnerTeamId: 'team-1',
      date: '2026.03.12',
      time: '14:00',
      venue: '제2운동장',
    },
    {
      id: 'league-m4',
      round: '2라운드',
      teamAId: 'team-2',
      teamAName: '전자 Eagles',
      teamBId: 'team-4',
      teamBName: '건축 Builders',
      teamAScore: 4,
      teamBScore: 1,
      status: 'DONE',
      winnerTeamId: 'team-2',
      date: '2026.03.12',
      time: '16:00',
      venue: '제2운동장',
    },
    // 3라운드
    {
      id: 'league-m5',
      round: '3라운드',
      teamAId: 'team-1',
      teamAName: '컴공 Tigers',
      teamBId: 'team-4',
      teamBName: '건축 Builders',
      teamAScore: 2,
      teamBScore: 0,
      status: 'DONE',
      winnerTeamId: 'team-1',
      date: '2026.03.19',
      time: '14:00',
      venue: '중앙운동장',
    },
    {
      id: 'league-m6',
      round: '3라운드',
      teamAId: 'team-2',
      teamAName: '전자 Eagles',
      teamBId: 'team-3',
      teamBName: '기계 Wolves',
      teamAScore: 2,
      teamBScore: 0,
      status: 'DONE',
      winnerTeamId: 'team-2',
      date: '2026.03.19',
      time: '16:00',
      venue: '중앙운동장',
    },
    // 4라운드 (예정)
    {
      id: 'league-m7',
      round: '4라운드',
      teamAId: 'team-2',
      teamAName: '전자 Eagles',
      teamBId: 'team-1',
      teamBName: '컴공 Tigers',
      teamAScore: null,
      teamBScore: null,
      status: 'UPCOMING',
      winnerTeamId: null,
      date: '2026.03.26',
      time: '14:00',
      venue: '중앙운동장',
    },
    {
      id: 'league-m8',
      round: '4라운드',
      teamAId: 'team-4',
      teamAName: '건축 Builders',
      teamBId: 'team-3',
      teamBName: '기계 Wolves',
      teamAScore: null,
      teamBScore: null,
      status: 'UPCOMING',
      winnerTeamId: null,
      date: '2026.03.26',
      time: '16:00',
      venue: '제2운동장',
    },
    // 5라운드 (예정)
    {
      id: 'league-m9',
      round: '5라운드',
      teamAId: 'team-3',
      teamAName: '기계 Wolves',
      teamBId: 'team-1',
      teamBName: '컴공 Tigers',
      teamAScore: null,
      teamBScore: null,
      status: 'UPCOMING',
      winnerTeamId: null,
      date: '2026.04.02',
      time: '14:00',
      venue: '중앙운동장',
    },
    {
      id: 'league-m10',
      round: '5라운드',
      teamAId: 'team-4',
      teamAName: '건축 Builders',
      teamBId: 'team-2',
      teamBName: '전자 Eagles',
      teamAScore: null,
      teamBScore: null,
      status: 'UPCOMING',
      winnerTeamId: null,
      date: '2026.04.02',
      time: '16:00',
      venue: '제2운동장',
    },
    // 6라운드 (예정)
    {
      id: 'league-m11',
      round: '6라운드',
      teamAId: 'team-4',
      teamAName: '건축 Builders',
      teamBId: 'team-1',
      teamBName: '컴공 Tigers',
      teamAScore: null,
      teamBScore: null,
      status: 'UPCOMING',
      winnerTeamId: null,
      date: '2026.04.09',
      time: '14:00',
      venue: '중앙운동장',
    },
    {
      id: 'league-m12',
      round: '6라운드',
      teamAId: 'team-3',
      teamAName: '기계 Wolves',
      teamBId: 'team-2',
      teamBName: '전자 Eagles',
      teamAScore: null,
      teamBScore: null,
      status: 'UPCOMING',
      winnerTeamId: null,
      date: '2026.04.09',
      time: '16:00',
      venue: '제2운동장',
    },
  ],
}

export const MOCK_USER_PROFILES = {
  lol: {
    tier: 'Emerald 2',
    position: 'Jungle',
    champions: 'Lee Sin, Viego, Elise',
    introduction: '안녕하세요! 정글러입니다. 주챔은 리신, 비에고, 엘리스입니다.',
  },
  soccer: {
    position: '공격수',
    preferredFoot: 'Right',
    introduction: '빠른 발을 이용한 침투가 주특기입니다.',
  },
  basketball: {
    position: '포인트가드',
    height: '182',
    introduction: '리딩과 패스 위주의 플레이를 선호합니다.',
  },
  futsal: {
    position: '픽소',
    preferredFoot: 'Left',
    introduction: '수비 조율과 빌드업에 자신 있습니다.',
  },
}

# API Service 사용 가이드

## 📦 설치된 서비스

### 1. Tournament Service

대회 관련 API (토너먼트 & 리그 지원)

```javascript
import { tournamentService } from '@/api'

// 대회 목록 조회
const tournaments = await tournamentService.getTournaments({ status: 'ONGOING' })

// 대회 상세
const tournament = await tournamentService.getTournamentById('tour-1')

// 토너먼트 대진표
const bracket = await tournamentService.getBracket('tour-1')

// 리그 순위표 (NEW)
const standings = await tournamentService.getLeagueStandings('tour-league-1')

// 리그 경기 일정 (NEW)
const matches = await tournamentService.getLeagueMatches('tour-league-1')

// 대회 참가
await tournamentService.joinTournament('tour-1', { teamId: 'team-1' })
```

### 2. Match Service

경기 관련 API

```javascript
import { matchService } from '@/api'

// 경기 목록
const matches = await matchService.getMatches({ tournamentId: 'tour-1' })

// 경기 상세
const match = await matchService.getMatchById('match-1')

// 경기 결과 입력 (관리자)
await matchService.updateMatchResult('match-1', {
  teamAScore: 2,
  teamBScore: 1,
  winnerTeamId: 'team-1',
  status: 'DONE',
})
```

### 3. Prediction Service

승부예측 관련 API

```javascript
import { predictionService } from '@/api'

// 예측 생성
await predictionService.createPrediction({
  matchId: 'match-1',
  predictedWinnerId: 'team-1',
  betAmount: 100,
})

// 내 예측 조회
const myPredictions = await predictionService.getMyPredictions()

// 경기별 예측 통계
const stats = await predictionService.getMatchPredictions('match-1')
```

### 4. User Service

사용자 프로필 관련 API

```javascript
import { userService } from '@/api'

// 내 프로필 조회
const profile = await userService.getProfile()

// 프로필 수정
await userService.updateProfile({ nickname: '새닉네임' })

// 종목별 프로필 수정
await userService.updateSportProfile('lol', {
  position: 'Jungle',
  tier: 'Diamond',
  champions: 'Lee Sin, Viego',
})

// 이미지 업로드
const file = document.querySelector('input[type=file]').files[0]
const result = await userService.uploadProfileImage(file)
```

## 🔧 컴포넌트에서 사용하기

### 예시: TournamentDetail.jsx 업데이트

```javascript
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { tournamentService } from '@/api'

export default function TournamentDetail() {
  const { id } = useParams()
  const [tournament, setTournament] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTournament = async () => {
      try {
        setLoading(true)
        const response = await tournamentService.getTournamentById(id)
        setTournament(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTournament()
  }, [id])

  if (loading) return <div>로딩중...</div>
  if (error) return <div>에러: {error}</div>

  // ... 렌더링
}
```

## 🚨 에러 처리

모든 API 호출은 자동으로 에러를 처리합니다:

- **401 Unauthorized**: 자동으로 로그인 페이지로 리다이렉트
- 기타 에러: `catch` 블록에서 처리

## 📝 다음 단계

1. **백엔드 서버 실행 확인**

   ```bash
   cd ClassCompetition-BE
   npm run dev
   ```

2. **환경변수 확인**

   ```
   VITE_API_BASE_URL=http://localhost:3000
   ```

3. **실제 API 통합 테스트**
   - Tournaments 페이지에서 목록 조회
   - 대회 상세 페이지에서 데이터 로드
   - 리그 순위표 데이터 연동

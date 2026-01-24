// Riot API 서비스
// 실제 프로덕션에서는 백엔드 API를 통해 호출해야 합니다

export async function fetchRiotProfile(summonerName, region = 'kr') {
  try {
    // TODO: 백엔드 API 엔드포인트로 변경 필요
    // const response = await fetch(`/api/riot/summoner?name=${summonerName}&region=${region}`)
    
    // 임시 Mock 데이터 (나중에 실제 API 연동)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // API 호출 시뮬레이션
    
    // Mock 데이터 - 실제로는 백엔드에서 Riot API 호출 결과를 받아옴
    if (summonerName.toLowerCase() === 'hide on bush') {
      return {
        success: true,
        data: {
          summonerName: 'Hide on bush',
          tier: 'Challenger',
          mainLane: 'Mid',
          mainChampions: ['Azir', 'LeBlanc', 'Orianna', 'Syndra', 'Ahri'],
          profileIconId: 4873,
          summonerLevel: 542,
        },
      }
    } else if (summonerName.toLowerCase() === 'faker') {
      return {
        success: true,
        data: {
          summonerName: 'Faker',
          tier: 'Challenger',
          mainLane: 'Mid',
          mainChampions: ['LeBlanc', 'Azir', 'Orianna', 'Twisted Fate', 'Syndra'],
          profileIconId: 4873,
          summonerLevel: 620,
        },
      }
    } else {
      // 테스트용 기본 데이터
      return {
        success: true,
        data: {
          summonerName: summonerName,
          tier: 'Gold',
          mainLane: 'Top',
          mainChampions: ['Garen', 'Darius', 'Sett', 'Mordekaiser', 'Aatrox'],
          profileIconId: 4873,
          summonerLevel: 150,
        },
      }
    }
  } catch (error) {
    return {
      success: false,
      error: '소환사 정보를 불러오는데 실패했습니다. 닉네임을 확인해주세요.',
    }
  }
}

// 백엔드 API 연동 시 사용할 함수 (주석 처리)
/*
export async function fetchRiotProfileFromBackend(summonerName, region = 'kr') {
  try {
    const response = await fetch(`/api/riot/summoner`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ summonerName, region }),
    })
    
    if (!response.ok) {
      throw new Error('API 호출 실패')
    }
    
    const data = await response.json()
    return {
      success: true,
      data: {
        summonerName: data.name,
        tier: data.tier,
        mainLane: data.position,
        mainChampions: data.topChampions, // 상위 5개 챔피언
        profileIconId: data.profileIconId,
        summonerLevel: data.summonerLevel,
      },
    }
  } catch (error) {
    return {
      success: false,
      error: error.message || '소환사 정보를 불러오는데 실패했습니다.',
    }
  }
}
*/

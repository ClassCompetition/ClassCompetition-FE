/**
 * API Services Index
 * 모든 API 서비스를 한 곳에서 export
 */

export { default as apiClient } from './api'
export { default as tournamentService } from './tournamentService'
export { default as matchService } from './matchService'
export { default as predictionService } from './predictionService'
export { default as userService } from './userService'
export { default as teamService } from './teamService'
export { default as tacticService } from './tacticService'

// 개별 import도 가능하도록 named export도 제공
import tournamentServiceDefault from './tournamentService'
import matchServiceDefault from './matchService'
import predictionServiceDefault from './predictionService'
import userServiceDefault from './userService'
import teamServiceDefault from './teamService'
import tacticServiceDefault from './tacticService'

export default {
  tournamentService: tournamentServiceDefault,
  matchService: matchServiceDefault,
  predictionService: predictionServiceDefault,
  userService: userServiceDefault,
  teamService: teamServiceDefault,
  tacticService: tacticServiceDefault,
}

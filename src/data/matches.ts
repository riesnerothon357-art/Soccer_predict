import { GROUP_STAGE, GROUP_LETTERS } from './groupStage'
import { getTeam } from './teams'

export type Lang = 'en' | 'es' | 'zh'

export type FactorKey =
  | 'starPower'
  | 'homeMagic'
  | 'defense'
  | 'luck'
  | 'form'
  | 'travel'

export interface TeamStats {
  starPower: number
  homeMagic: number
  defense: number
  luck: number
  form: number
  travel: number
}

export interface Team {
  id: string
  flagCode: string
  colors: [string, string]
  stats: TeamStats
}

export interface Match {
  id: string
  group: string
  teamA: Team
  teamB: Team
  homeTeamId: string
  kickoffUtc: string
  venueTimezone: string
  venueCityKey: string
}

export interface Weights {
  starPower: number
  homeMagic: number
  defense: number
  luck: number
  form: number
  travel: number
}

export interface PredictionResult {
  totalA: number
  totalB: number
  teamAPercent: number | null
  teamBPercent: number | null
  winnerId: string
}

export const FACTOR_KEYS: FactorKey[] = [
  'starPower',
  'homeMagic',
  'defense',
  'luck',
  'form',
  'travel',
]

export const DEFAULT_WEIGHTS: Weights = {
  starPower: 17,
  homeMagic: 17,
  defense: 17,
  luck: 16,
  form: 17,
  travel: 16,
}

export const MATCHES: Match[] = GROUP_STAGE.map((row) => ({
  id: row.id,
  group: row.group,
  teamA: getTeam(row.teamA),
  teamB: getTeam(row.teamB),
  homeTeamId: row.homeTeamId,
  kickoffUtc: row.kickoffUtc,
  venueTimezone: row.venueTimezone,
  venueCityKey: row.venueCityKey,
}))

export { GROUP_LETTERS }

export function getMatchById(id: string): Match | undefined {
  return MATCHES.find((m) => m.id === id)
}

export function getMatchesByGroup(group: string): Match[] {
  return MATCHES.filter((m) => m.group === group)
}

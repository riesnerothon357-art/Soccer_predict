import type { Lang } from './matches'
import { t } from '../i18n/translations'

export interface CustomFactor {
  id: string
  name: string
  weight: number
  scoreA: number
  scoreB: number
}

/** Default factor templates shown when the user starts predicting. */
export const DEFAULT_FACTOR_IDS = [
  'recentForm',
  'headToHead',
  'homeAway',
  'leagueRank',
  'starPlayers',
  'injuries',
  'attackDefense',
  'venueWeather',
] as const

export type DefaultFactorId = (typeof DEFAULT_FACTOR_IDS)[number]

export function createFactorId(): string {
  return `f_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
}

/** Blank scores — user sets weights (total 100) and scores manually. */
export function buildStarterFactors(lang: Lang): CustomFactor[] {
  return DEFAULT_FACTOR_IDS.map((id) => ({
    id,
    name: t(lang, `factor_${id}`),
    weight: 0,
    scoreA: 0,
    scoreB: 0,
  }))
}

export function createEmptyFactor(lang: Lang): CustomFactor {
  return {
    id: createFactorId(),
    name: t(lang, 'newFactorDefault'),
    weight: 0,
    scoreA: 0,
    scoreB: 0,
  }
}

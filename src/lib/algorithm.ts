import type { CustomFactor } from '../data/factors'
import type { Match, PredictionResult } from '../data/matches'

export function sumWeights(factors: CustomFactor[]): number {
  return factors.reduce((s, f) => s + f.weight, 0)
}

export function weightsAreValid(factors: CustomFactor[]): boolean {
  return sumWeights(factors) === 100
}

/** Each factor weight ≤ 100; each score in [0, 10]. */
export function factorFieldsValid(factors: CustomFactor[]): boolean {
  return factors.every(
    (f) => f.weight >= 0 && f.weight <= 100 && f.scoreA >= 0 && f.scoreA <= 10 && f.scoreB >= 0 && f.scoreB <= 10,
  )
}

export function inputsAreValid(factors: CustomFactor[]): boolean {
  return weightsAreValid(factors) && factorFieldsValid(factors)
}

export function clampWeight(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)))
}

export function clampScore(value: number): number {
  return Math.max(0, Math.min(10, Math.round(value * 10) / 10))
}

export function isWeightFieldInvalid(value: number): boolean {
  return value > 100
}

export function isScoreFieldInvalid(value: number): boolean {
  return value > 10
}

export function calculatePrediction(match: Match, factors: CustomFactor[]): PredictionResult | null {
  if (!inputsAreValid(factors)) return null

  let totalA = 0
  let totalB = 0

  for (const factor of factors) {
    totalA += factor.weight * factor.scoreA
    totalB += factor.weight * factor.scoreB
  }

  if (totalA === totalB) {
    return {
      totalA,
      totalB,
      teamAPercent: null,
      teamBPercent: null,
      winnerId: 'draw',
    }
  }

  const sum = totalA + totalB
  const teamAPercent = Math.round((totalA / sum) * 100)
  const teamBPercent = 100 - teamAPercent

  return {
    totalA,
    totalB,
    teamAPercent,
    teamBPercent,
    winnerId: totalA > totalB ? match.teamA.id : match.teamB.id,
  }
}

export function factorsToParam(factors: CustomFactor[]): string {
  const payload = factors.map((f) => ({
    i: f.id,
    n: f.name,
    w: f.weight,
    a: f.scoreA,
    b: f.scoreB,
  }))
  const json = JSON.stringify(payload)
  return btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export function factorsFromParam(param: string | null): CustomFactor[] | null {
  if (!param) return null
  try {
    const padded = param.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(escape(atob(padded)))
    const arr = JSON.parse(json) as Array<{ i: string; n: string; w: number; a: number; b: number }>
    if (!Array.isArray(arr) || arr.length === 0) return null
    return arr.map((row) => ({
      id: row.i,
      name: row.n,
      weight: clampWeight(row.w),
      scoreA: clampScore(row.a),
      scoreB: clampScore(row.b),
    }))
  } catch {
    return null
  }
}

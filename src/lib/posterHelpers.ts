import type { CustomFactor } from '../data/factors'

export function getTopWeightFactors(factors: CustomFactor[], limit = 3): CustomFactor[] {
  return [...factors].filter((f) => f.weight > 0).sort((a, b) => b.weight - a.weight).slice(0, limit)
}

export function formatWeightSummary(factors: CustomFactor[]): string {
  return getTopWeightFactors(factors, 3)
    .map((f) => `${f.name} ${f.weight}%`)
    .join(' + ')
}

export function getInitials(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) return '?'
  const parts = trimmed.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return trimmed.slice(0, 2).toUpperCase()
}

export function shortenUrl(url: string, max = 28): string {
  if (url.length <= max) return url
  try {
    const u = new URL(url)
    const path = u.pathname.length > 14 ? `${u.pathname.slice(0, 12)}…` : u.pathname
    return `${u.host}${path}`
  } catch {
    return `${url.slice(0, max - 1)}…`
  }
}

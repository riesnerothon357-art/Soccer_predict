import type { Match } from '../data/matches'
import type { Lang } from '../data/matches'
import { formatKickoff, t } from '../i18n/translations'

export function formatMatchKickoff(match: Match, lang: Lang) {
  const kickoff = formatKickoff(match.kickoffUtc, lang, match.venueTimezone)
  const city = t(lang, match.venueCityKey)
  const localTime = t(lang, 'localTime')
  const label = `${kickoff.date} · ${kickoff.weekday} · ${kickoff.time}${kickoff.tzAbbr ? ` ${kickoff.tzAbbr}` : ''} · ${city} ${localTime}`

  return { ...kickoff, city, label }
}

import { Link } from 'react-router-dom'
import type { Match } from '../data/matches'
import { Flag } from './Flag'
import { teamName } from '../i18n/translations'
import { formatMatchKickoff } from '../lib/kickoff'
import { useI18n } from '../i18n/context'

interface MatchCardProps {
  match: Match
}

export function MatchCard({ match }: MatchCardProps) {
  const { lang, t } = useI18n()
  const kickoff = formatMatchKickoff(match, lang)

  return (
    <Link to={`/predict/${match.id}`} className="wc-match-card group block no-underline">
      <div className="wc-match-time">
        <span className="wc-match-time-value">{kickoff.date}</span>
        <span> · {kickoff.weekday} · </span>
        <span className="wc-match-time-value">{kickoff.time}</span>
        {kickoff.tzAbbr ? <span className="text-[#999]"> {kickoff.tzAbbr}</span> : null}
        <span> · {kickoff.city}</span>
        <span className="wc-group-badge ml-2">
          {t('group')} {match.group}
        </span>
      </div>

      <div className="wc-match-teams">
        <MatchTeam teamId={match.teamA.id} flagCode={match.teamA.flagCode} lang={lang} />
        <span className="wc-match-vs">VS</span>
        <MatchTeam teamId={match.teamB.id} flagCode={match.teamB.flagCode} lang={lang} reverse />
      </div>

      <div className="wc-match-footer">
        <span className="text-xs text-[#888]">{t('siteTagline')}</span>
        <span className="wc-btn-primary px-4 py-2 text-xs group-hover:-translate-y-px">
          {t('goPredict')} →
        </span>
      </div>
    </Link>
  )
}

function MatchTeam({
  teamId,
  flagCode,
  lang,
  reverse,
}: {
  teamId: string
  flagCode: string
  lang: Parameters<typeof teamName>[0]
  reverse?: boolean
}) {
  return (
    <div className="wc-match-team">
      <div className={`wc-match-team-top ${reverse ? 'flex-row-reverse' : ''}`}>
        <Flag
          code={flagCode}
          className="h-6 w-8 rounded-sm object-cover shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
        />
        <span className="wc-match-team-name">{teamName(lang, teamId)}</span>
      </div>
    </div>
  )
}

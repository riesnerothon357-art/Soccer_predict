import type { Match, PredictionResult } from '../data/matches'

import { Flag } from './Flag'

import { teamName } from '../i18n/translations'

import { formatMatchKickoff } from '../lib/kickoff'

import { useI18n } from '../i18n/context'



interface MatchDisplayProps {

  match: Match

  result?: PredictionResult | null

}



export function MatchDisplay({ match, result }: MatchDisplayProps) {

  const { lang, t } = useI18n()

  const kickoff = formatMatchKickoff(match, lang)

  const isDraw = result?.winnerId === 'draw'

  const showRates = result && !isDraw && result.teamAPercent !== null && result.teamBPercent !== null



  return (

    <div className="wc-match-card mx-auto max-w-[600px]">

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

        <TeamSide

          teamId={match.teamA.id}

          flagCode={match.teamA.flagCode}

          percent={showRates ? result!.teamAPercent! : undefined}

          highlight={result?.winnerId === match.teamA.id}

          lang={lang}

        />

        <span className={`wc-match-vs ${isDraw ? 'text-[#e04039] font-bold' : ''}`}>

          {isDraw ? t('drawLabel') : showRates ? `${result!.teamAPercent} : ${result!.teamBPercent}` : 'VS'}

        </span>

        <TeamSide

          teamId={match.teamB.id}

          flagCode={match.teamB.flagCode}

          percent={showRates ? result!.teamBPercent! : undefined}

          highlight={result?.winnerId === match.teamB.id}

          lang={lang}

          reverse

        />

      </div>

    </div>

  )

}



function TeamSide({

  teamId,

  flagCode,

  percent,

  highlight,

  lang,

  reverse,

}: {

  teamId: string

  flagCode: string

  percent?: number

  highlight?: boolean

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

      {percent !== undefined && (

        <span className={`wc-percent ${highlight ? 'wc-percent-accent' : ''}`}>{percent}%</span>

      )}

    </div>

  )

}



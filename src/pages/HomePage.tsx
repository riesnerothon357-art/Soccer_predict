import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { GROUP_LETTERS, MATCHES } from '../data/matches'
import { MatchCard } from '../components/MatchCard'
import { Disclaimer, SiteHeader } from '../components/Layout'
import { HowItWorks } from '../components/HowItWorks'
import { SiteLogo } from '../components/SiteLogo'
import { useI18n } from '../i18n/context'

export function HomePage() {
  const { t } = useI18n()
  const [activeGroup, setActiveGroup] = useState<string>('all')

  const filtered = useMemo(
    () => (activeGroup === 'all' ? MATCHES : MATCHES.filter((m) => m.group === activeGroup)),
    [activeGroup],
  )

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-10">
        <section className="wc-hero mb-8">
          <div className="wc-hero-inner">
            <SiteLogo size={56} className="mx-auto sm:mx-0" />
            <div className="wc-hero-copy">
              <h1 className="wc-hero-title">{t('siteName')}</h1>
              <p className="wc-hero-intro">{t('heroIntro')}</p>
              <p className="wc-hero-note">{t('heroNote')}</p>
            </div>
          </div>
        </section>

        <HowItWorks />

        <div className="wc-section-bar mb-6 mt-10 text-center">
          <h2 className="text-lg font-semibold sm:text-xl">{t('matches')}</h2>
          <p className="mt-1 text-sm text-white/75">
            {t('pickMatchHint')} · {MATCHES.length} {t('matches').toLowerCase()}
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <GroupPill active={activeGroup === 'all'} onClick={() => setActiveGroup('all')}>
            {t('allGroups')}
          </GroupPill>
          {GROUP_LETTERS.map((g) => (
            <GroupPill key={g} active={activeGroup === g} onClick={() => setActiveGroup(g)}>
              {t('group')} {g}
            </GroupPill>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </main>
      <Disclaimer />
    </div>
  )
}

function GroupPill({
  children,
  active,
  onClick,
}: {
  children: ReactNode
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        active
          ? 'bg-[#1a1a2e] text-white ring-1 ring-[#1a1a2e]'
          : 'bg-white text-[#555] ring-1 ring-[#e0e0e0] hover:bg-[#1a1a2e] hover:text-white hover:ring-[#1a1a2e]'
      }`}
    >
      {children}
    </button>
  )
}

export function NotFoundPage() {
  const { t } = useI18n()
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 text-center">
        <SiteLogo size={72} className="opacity-90" />
        <p className="mt-4 text-[#888]">404</p>
        <Link to="/" className="wc-btn-primary mt-6 no-underline">
          {t('back')}
        </Link>
      </main>
      <Disclaimer />
    </div>
  )
}

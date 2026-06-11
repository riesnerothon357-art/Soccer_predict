import { Link, useLocation } from 'react-router-dom'
import { LANG_LABELS, useI18n } from '../i18n/context'
import type { Lang } from '../data/matches'
import { SiteLogo } from './SiteLogo'

export function SiteHeader() {
  const { lang, setLang, t } = useI18n()
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  return (
    <header className="wc-site-header sticky top-0 z-20">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-10 sm:py-4">
        <Link to="/" className="flex min-w-0 items-center gap-3 no-underline">
          <SiteLogo size={44} className="shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-base font-bold text-white sm:text-lg">{t('siteName')}</p>
            <p className="hidden truncate text-xs text-white/60 sm:block">{t('siteTagline')}</p>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className={`wc-header-home ${onHome ? 'active' : ''}`}
            aria-current={onHome ? 'page' : undefined}
          >
            {t('home')}
          </Link>
          <div className="wc-lang-switch">
            {(Object.keys(LANG_LABELS) as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                className={`wc-lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

export function Disclaimer() {
  const { t } = useI18n()
  return <footer className="wc-site-footer">{t('disclaimer')}</footer>
}

import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { buildStarterFactors, createEmptyFactor, type CustomFactor } from '../data/factors'
import { getMatchById } from '../data/matches'
import { Disclaimer, SiteHeader } from '../components/Layout'
import { HowItWorks } from '../components/HowItWorks'
import { MatchDisplay } from '../components/MatchDisplay'
import { PosterPanel, buildShareUrl } from '../components/PosterPanel'
import { FactorEditor } from '../components/FactorEditor'
import { useI18n } from '../i18n/context'
import { calculatePrediction, factorsFromParam, factorsToParam, inputsAreValid } from '../lib/algorithm'

export function PredictPage() {
  const { matchId = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { lang, setLang, t } = useI18n()
  const match = getMatchById(matchId)

  const [started, setStarted] = useState(false)
  const [customNote, setCustomNote] = useState('')
  const [userName, setUserName] = useState('')
  const [factors, setFactors] = useState<CustomFactor[]>([])
  const urlLang = searchParams.get('lang')

  // URL → UI language (only when the lang query value changes)
  useEffect(() => {
    if (urlLang === 'en' || urlLang === 'es' || urlLang === 'zh') {
      setLang(urlLang)
    }
    // Only react to URL changes — not setLang identity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlLang])

  // UI language → URL (header EN/ES/中文 while predicting)
  useEffect(() => {
    if (!match || urlLang === lang) return
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('lang', lang)
        return next
      },
      { replace: true },
    )
  }, [lang, match, urlLang, setSearchParams])

  // Only reset session when the match changes — not when lang/search params update
  useEffect(() => {
    if (!match) return

    const fromUrl = factorsFromParam(searchParams.get('f'))
    const isShareLink = fromUrl !== null && inputsAreValid(fromUrl)

    if (isShareLink) {
      setFactors(fromUrl)
      setStarted(true)
      setCustomNote(searchParams.get('note') ?? '')
      setUserName(searchParams.get('u') ?? '')
      return
    }

    setStarted(false)
    setCustomNote('')
    setUserName('')
    setFactors([])

    if (searchParams.get('f') || searchParams.get('note') || searchParams.get('u')) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          next.set('lang', lang)
          next.delete('f')
          next.delete('note')
          next.delete('u')
          return next
        },
        { replace: true },
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId])

  const weightsValid = useMemo(() => inputsAreValid(factors), [factors])
  const unlocked = started && weightsValid

  const result = useMemo(
    () => (unlocked && match ? calculatePrediction(match, factors) : null),
    [unlocked, match, factors],
  )

  const shareUrl = useMemo(
    () => (match && unlocked ? buildShareUrl(match.id, factors, lang, customNote, userName) : ''),
    [match, factors, lang, customNote, userName, unlocked],
  )

  useEffect(() => {
    if (!match || !unlocked) return
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('f', factorsToParam(factors))
        next.set('lang', lang)
        if (customNote.trim()) next.set('note', customNote.trim())
        else next.delete('note')
        if (userName.trim()) next.set('u', userName.trim())
        else next.delete('u')
        return next
      },
      { replace: true },
    )
  }, [factors, lang, customNote, userName, match, unlocked, setSearchParams])

  function handleStart() {
    setFactors(buildStarterFactors(lang))
    setCustomNote('')
    setUserName('')
    setStarted(true)
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('lang', lang)
        next.delete('f')
        next.delete('note')
        next.delete('u')
        return next
      },
      { replace: true },
    )
  }

  function handleFactorChange(id: string, patch: Partial<CustomFactor>) {
    setFactors((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)))
  }

  function handleAddFactor() {
    setFactors((prev) => [...prev, createEmptyFactor(lang)])
  }

  function handleRemoveFactor(id: string) {
    setFactors((prev) => (prev.length <= 1 ? prev : prev.filter((f) => f.id !== id)))
  }

  function handleReset() {
    setCustomNote('')
    setUserName('')
    setFactors(buildStarterFactors(lang))
    setSearchParams({ lang }, { replace: true })
  }

  if (!match) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <main className="mx-auto max-w-lg px-4 py-20 text-center">
          <Link to="/" className="wc-btn-primary no-underline">
            {t('back')}
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-10">
        <Link to="/" className="wc-link-back mb-4 inline-flex">
          ← {t('back')}
        </Link>

        <MatchDisplay match={match} result={result} />

        {!started && (
          <div className="wc-panel mx-auto mt-8 max-w-[640px]">
            <HowItWorks compact />
            <p className="mt-4 text-center text-sm text-[#666]">{t('startPredictHint')}</p>
            <div className="mt-6 text-center">
              <button type="button" className="wc-btn-primary px-8 py-3 text-base" onClick={handleStart}>
                {t('goPredict')}
              </button>
            </div>
          </div>
        )}

        {started && (
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start">
            <div className="w-full lg:w-[380px] lg:shrink-0">
              <FactorEditor
                factors={factors}
                teamAId={match.teamA.id}
                teamBId={match.teamB.id}
                onChange={handleFactorChange}
                onAdd={handleAddFactor}
                onRemove={handleRemoveFactor}
                onReset={handleReset}
              />
            </div>
            <div className="w-full lg:flex-1 lg:min-w-0">
              <PosterPanel
                match={match}
                factors={factors}
                result={result}
                shareUrl={shareUrl}
                unlocked={unlocked && result !== null}
                customNote={customNote}
                onCustomNoteChange={setCustomNote}
                userName={userName}
                onUserNameChange={setUserName}
              />
            </div>
          </div>
        )}
      </main>
      <Disclaimer />
    </div>
  )
}

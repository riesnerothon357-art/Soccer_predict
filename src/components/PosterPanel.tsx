import { forwardRef, useEffect, useRef, useState, type CSSProperties } from 'react'
import { toPng } from 'html-to-image'
import QRCode from 'qrcode'
import type { CustomFactor } from '../data/factors'
import type { Match, PredictionResult } from '../data/matches'
import { Flag } from './Flag'
import { teamName, t as translate } from '../i18n/translations'
import { useI18n } from '../i18n/context'
import { factorsToParam } from '../lib/algorithm'
import { formatWeightSummary, shortenUrl } from '../lib/posterHelpers'
import { getPosterTheme, type PosterTheme } from '../lib/posterTheme'

/** Fixed canvas — 9:16 story format, export at 4× = 1440×2560 */
const POSTER_W = 360
const POSTER_H = 640

/** Export at 4× → 1440×2560 PNG */
const EXPORT_PIXEL_RATIO = 4
const PREVIEW_MAX_W = 520
const PREVIEW_SCALE = PREVIEW_MAX_W / POSTER_W

const POSTER_DISPLAY = '"Bebas Neue", "Noto Sans SC", sans-serif'
const POSTER_BODY = '"Noto Sans SC", "Noto Sans", sans-serif'

interface PosterPanelProps {
  match: Match
  factors: CustomFactor[]
  result: PredictionResult | null
  shareUrl: string
  unlocked: boolean
  customNote: string
  onCustomNoteChange: (value: string) => void
  userName: string
  onUserNameChange: (value: string) => void
}

export function PosterPanel({
  match,
  factors,
  result,
  shareUrl,
  unlocked,
  customNote,
  onCustomNoteChange,
  userName: _userName,
  onUserNameChange: _onUserNameChange,
}: PosterPanelProps) {
  const { lang, t } = useI18n()
  const posterRef = useRef<HTMLDivElement>(null)
  const scaleWrapRef = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [downloadError, setDownloadError] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState('')
  // 名字功能已移除，海报固定使用匿名显示
  const theme = getPosterTheme(match.venueCityKey)
  const cityName = translate(lang, match.venueCityKey)

  useEffect(() => {
    if (!shareUrl || !unlocked) {
      setQrDataUrl('')
      return
    }
    QRCode.toDataURL(shareUrl, {
      width: 160,
      margin: 1,
      color: { dark: '#1a1a2e', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''))
  }, [shareUrl, unlocked])

  const isDraw = result?.winnerId === 'draw'
  const winnerId =
    result && !isDraw ? result.winnerId : null
  const winnerPercent =
    result && !isDraw && winnerId
      ? winnerId === match.teamA.id
        ? result.teamAPercent
        : result.teamBPercent
      : null

  const heroLine =
    !result || isDraw
      ? t('posterHeroDrawNoName')
      : t('posterHeroWinNoName')
          .replace('{team}', teamName(lang, winnerId!))
          .replace('{percent}', String(winnerPercent ?? ''))

  const weightLine = formatWeightSummary(factors)
    ? t('posterWeightLine').replace('{weights}', formatWeightSummary(factors))
    : ''

  async function waitForRender() {
    await Promise.all([
      document.fonts.load('48px "Bebas Neue"'),
      document.fonts.load('700 28px "Noto Sans SC"'),
      document.fonts.load('700 22px "Noto Sans"'),
    ])
    await document.fonts.ready
    if (qrDataUrl) {
      await new Promise<void>((resolve) => {
        const img = new Image()
        img.onload = () => resolve()
        img.onerror = () => resolve()
        img.src = qrDataUrl
      })
    }
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
  }

  async function downloadPoster() {
    if (!posterRef.current || !unlocked || !result) return
    setBusy(true)
    setDownloadError(false)
    const scaleWrap = scaleWrapRef.current
    const savedTransform = scaleWrap?.style.transform ?? ''
    if (scaleWrap) scaleWrap.style.transform = 'none'
    try {
      await waitForRender()
      const dataUrl = await toPng(posterRef.current, {
        cacheBust: true,
        pixelRatio: EXPORT_PIXEL_RATIO,
        width: POSTER_W,
        height: POSTER_H,
        backgroundColor: '#0f172a',
      })
      const link = document.createElement('a')
      link.download = `${match.id}-prediction.png`
      link.href = dataUrl
      link.click()
    } catch {
      setDownloadError(true)
    } finally {
      if (scaleWrap) scaleWrap.style.transform = savedTransform
      setBusy(false)
    }
  }

  async function copyLink() {
    if (!unlocked || !result) return
    const teamLabel =
      result.winnerId === 'draw' ? t('drawLabel') : teamName(lang, result.winnerId)
    const pct =
      result.winnerId === 'draw'
        ? '50'
        : String(
            result.winnerId === match.teamA.id ? result.teamAPercent : result.teamBPercent,
          )
    const text = t('shareCopyTextNoName')
      .replace('{team}', teamLabel)
      .replace('{percent}', pct ?? '')
      .replace('{url}', shareUrl)
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const canvasProps =
    unlocked && result
      ? {
          match,
          result,
          lang,
          theme,
          cityName,
          groupText: t('group'),
          groupLetter: match.group,
          heroLine,
          weightLine,
          challengeLine: t('posterChallenge'),
          tryItLine: t('posterTryIt'),
          customNote: customNote.trim(),
          qrDataUrl,
          shareUrlShort: shortenUrl(shareUrl, 42),
          disclaimer: t('disclaimer'),
          isDraw,
        }
      : null

  return (
    <div className="space-y-4">
      <div className="overflow-visible rounded-xl border border-[#e8e8e8] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.08)] sm:p-6">
        <div
          className="mx-auto flex justify-center"
          style={{
            width: 'min(100%, var(--poster-preview-w))',
            height: 'calc(min(100%, var(--poster-preview-w)) * var(--poster-aspect))',
            ['--poster-preview-w' as string]: `${PREVIEW_MAX_W}px`,
            ['--poster-aspect' as string]: `${POSTER_H / POSTER_W}`,
          }}
        >
          <div
            ref={scaleWrapRef}
            style={{
              width: POSTER_W,
              height: POSTER_H,
              transform: `scale(min(${PREVIEW_SCALE}, calc((100vw - 4rem) / ${POSTER_W})))`,
              transformOrigin: 'top center',
            }}
          >
            {canvasProps ? (
              <PosterCanvas ref={posterRef} {...canvasProps} />
            ) : (
              <div
                className="flex items-center justify-center rounded border-2 border-dashed border-[#ccc] bg-[#f5f5f5] text-center"
                style={{ width: POSTER_W, height: POSTER_H, padding: 24 }}
              >
                <p className="text-sm text-[#888]">{t('posterEmptyHint')}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <label className={`block text-sm text-[#444] ${unlocked ? '' : 'opacity-50'}`}>
        {t('posterCustomNote')}
        <textarea
          value={customNote}
          onChange={(e) => onCustomNoteChange(e.target.value)}
          placeholder={t('posterCustomNotePlaceholder')}
          rows={3}
          maxLength={120}
          disabled={!unlocked}
          className="mt-2 w-full resize-none rounded-lg border border-[#ddd] bg-white px-3 py-2 text-sm text-[#333] placeholder:text-[#aaa] disabled:cursor-not-allowed disabled:bg-[#f5f5f5]"
        />
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          className="wc-btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={busy || !unlocked}
          onClick={downloadPoster}
        >
          {busy ? '...' : t('downloadPoster')}
        </button>
        <button
          type="button"
          className="wc-btn-outline flex-1 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!unlocked}
          onClick={copyLink}
        >
          {copied ? t('copied') : t('copyLink')}
        </button>
      </div>
      {downloadError && <p className="text-center text-sm text-[#e04039]">{t('posterDownloadFailed')}</p>}
      <p className="text-center text-xs text-[#888]">{t('posterShareHint')}</p>
    </div>
  )
}

interface PosterCanvasProps {
  match: Match
  result: PredictionResult
  lang: Parameters<typeof teamName>[0]
  theme: PosterTheme
  cityName: string
  groupText: string
  groupLetter: string
  heroLine: string
  weightLine: string
  challengeLine: string
  tryItLine: string
  customNote: string
  qrDataUrl: string
  shareUrlShort: string
  disclaimer: string
  isDraw: boolean
}

function heroFontSize(text: string): number {
  if (text.length > 42) return 18
  if (text.length > 34) return 20
  if (text.length > 26) return 24
  if (text.length > 20) return 28
  return 32
}

function weightFontSize(text: string): number {
  if (text.length > 58) return 7
  if (text.length > 48) return 8
  if (text.length > 38) return 9
  return 10
}

const PosterCanvas = forwardRef<HTMLDivElement, PosterCanvasProps>(function PosterCanvas(
  {
    match,
    result,
    lang,
    theme,
    cityName,
    groupText,
    groupLetter,
    heroLine,
    weightLine,
    challengeLine,
    tryItLine,
    customNote,
    qrDataUrl,
    shareUrlShort,
    disclaimer,
    isDraw,
  },
  ref,
) {
  const teamA = match.teamA
  const teamB = match.teamB
  const worldCupLine = translate(lang, 'posterWorldCup')
  const headline = translate(lang, 'posterHeadline')
  const weightDisplay =
    lang === 'zh' ? weightLine : weightLine.toLocaleUpperCase(lang === 'es' ? 'es' : 'en')

  return (
    <div
      ref={ref}
      className="poster-canvas mx-auto"
      style={{
        width: POSTER_W,
        height: POSTER_H,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 0,
        fontFamily: POSTER_BODY,
        color: '#fff',
        boxSizing: 'border-box',
      }}
    >
      <TeamColorBackdrop teamA={teamA} teamB={teamB} />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `repeating-linear-gradient(-45deg, rgba(255,255,255,0.035) 0 7px, transparent 7px 14px)`,
        }}
      />
      <PosterFrame theme={theme} />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '20px 18px 16px',
          boxSizing: 'border-box',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <p
              style={{
                margin: 0,
                fontFamily: POSTER_DISPLAY,
                fontSize: 13,
                letterSpacing: '0.06em',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              2026 🏆 {worldCupLine}
            </p>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: '0.08em',
                opacity: 0.92,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              📍 {cityName.toUpperCase()}
            </p>
          </div>
          <GroupBadge lang={lang} groupText={groupText} groupLetter={groupLetter} />
        </div>

        <HeadlineDivider headline={headline} accent={theme.frame} />

        <div
          style={{
            textAlign: 'center',
            padding: '14px 12px',
            background: 'rgba(0,0,0,0.42)',
            border: `2px solid ${theme.frame}`,
            boxShadow: '4px 4px 0 rgba(0,0,0,0.35)',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: POSTER_DISPLAY,
              fontSize: heroFontSize(heroLine),
              lineHeight: 1.1,
              letterSpacing: '0.02em',
              textShadow: '2px 2px 0 rgba(0,0,0,0.45)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {heroLine}
          </p>
        </div>

        <MatchupVsSection
          teamA={teamA}
          teamB={teamB}
          lang={lang}
          result={result}
          isDraw={isDraw}
          accent={theme.frame}
        />

        {weightLine ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 8px',
              background: 'rgba(0,0,0,0.38)',
              border: `1.5px solid ${theme.frame}`,
              borderRadius: 2,
            }}
          >
            <span style={{ fontSize: 11, flexShrink: 0 }} aria-hidden>
              📊
            </span>
            <p
              style={{
                margin: 0,
                flex: 1,
                minWidth: 0,
                fontSize: weightFontSize(weightDisplay),
                fontWeight: 700,
                lineHeight: 1.25,
                letterSpacing: lang === 'zh' ? '0' : '0.04em',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {weightDisplay}
            </p>
          </div>
        ) : null}

        <p
          style={{
            margin: 0,
            fontSize: lang === 'zh' ? 12 : 10,
            fontWeight: 800,
            textAlign: 'center',
            color: theme.frame,
            letterSpacing: lang === 'zh' ? '0.02em' : '0.05em',
            lineHeight: 1.25,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {challengeLine}
        </p>

        {customNote ? <QuoteNote text={customNote} lang={lang} /> : null}

        <div style={{ marginTop: 'auto', paddingTop: 4 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#fff',
              color: '#1a1a2e',
              padding: '8px 10px',
              borderRadius: 8,
              border: `2px solid ${theme.frame}`,
            }}
          >
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="" width={58} height={58} style={{ display: 'block', flexShrink: 0 }} />
            ) : (
              <div style={{ width: 58, height: 58, background: '#eee', flexShrink: 0 }} />
            )}
            <div style={{ minWidth: 0, flex: 1 }}>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 800, letterSpacing: '0.03em' }}>
                {lang === 'en' || lang === 'es'
                  ? tryItLine.toLocaleUpperCase(lang === 'es' ? 'es' : 'en')
                  : tryItLine}
              </p>
              <p
                style={{
                  margin: '3px 0 0',
                  fontSize: 8,
                  color: '#666',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {shareUrlShort}
              </p>
            </div>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: 7.5, textAlign: 'center', opacity: 0.72, lineHeight: 1.3 }}>
            {disclaimer}
          </p>
        </div>
      </div>
    </div>
  )
})

function GroupBadge({
  lang,
  groupText,
  groupLetter,
}: {
  lang: Parameters<typeof teamName>[0]
  groupText: string
  groupLetter: string
}) {
  return (
    <span
      style={{
        flexShrink: 0,
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        whiteSpace: 'nowrap',
        lineHeight: 1,
        background: 'rgba(0,0,0,0.5)',
        padding: '5px 11px',
        borderRadius: 99,
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: '0.04em',
        border: '1px solid rgba(255,255,255,0.35)',
      }}
    >
      {lang === 'zh' ? (
        <>
          <span>{groupText}</span>
          <span
            style={{ fontFamily: POSTER_DISPLAY, fontSize: 11, letterSpacing: '0.06em' }}
          >
            {groupLetter}
          </span>
        </>
      ) : (
        <span style={{ textTransform: 'uppercase' }}>
          {groupText} {groupLetter}
        </span>
      )}
    </span>
  )
}

function HeadlineDivider({ headline, accent }: { headline: string; accent: string }) {
  return (
    <div style={{ position: 'relative', padding: '2px 0 4px', textAlign: 'center' }}>
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 1,
          background: accent,
          opacity: 0.85,
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 7,
          height: 7,
          background: accent,
          transform: 'translate(-50%, -50%) rotate(45deg)',
        }}
      />
      <p
        style={{
          position: 'relative',
          display: 'inline-block',
          margin: 0,
          padding: '0 10px',
          background: 'rgba(0,0,0,0.55)',
          fontFamily: POSTER_DISPLAY,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: accent,
          lineHeight: 1.2,
        }}
      >
        {headline}
      </p>
    </div>
  )
}

function MatchupVsSection({
  teamA,
  teamB,
  lang,
  result,
  isDraw,
  accent,
}: {
  teamA: Match['teamA']
  teamB: Match['teamB']
  lang: Parameters<typeof teamName>[0]
  result: PredictionResult
  isDraw: boolean
  accent: string
}) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        border: '2px solid rgba(255,255,255,0.45)',
        borderRadius: 6,
        overflow: 'hidden',
        minHeight: 118,
      }}
    >
      <TeamMatchPanel
        teamId={teamA.id}
        flagCode={teamA.flagCode}
        percent={isDraw ? 50 : (result.teamAPercent ?? 50)}
        colors={teamA.colors}
        lang={lang}
        isWinner={!isDraw && result.winnerId === teamA.id}
      />
      <TeamMatchPanel
        teamId={teamB.id}
        flagCode={teamB.flagCode}
        percent={isDraw ? 50 : (result.teamBPercent ?? 50)}
        colors={teamB.colors}
        lang={lang}
        isWinner={!isDraw && result.winnerId === teamB.id}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 34,
          height: 34,
          borderRadius: '50%',
          background: '#111',
          border: `2px solid ${accent}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 0 2px rgba(0,0,0,0.35)',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: POSTER_DISPLAY,
            fontSize: isDraw ? 11 : 14,
            color: accent,
            letterSpacing: '0.05em',
          }}
        >
          {isDraw ? (lang === 'zh' ? '平' : 'DRAW') : 'VS'}
        </span>
      </div>
    </div>
  )
}

function TeamMatchPanel({
  teamId,
  flagCode,
  percent,
  colors,
  lang,
  isWinner,
}: {
  teamId: string
  flagCode: string
  percent: number
  colors: [string, string]
  lang: Parameters<typeof teamName>[0]
  isWinner: boolean
}) {
  const label = teamName(lang, teamId)
  const labelDisplay = lang === 'zh' ? label : label.toLocaleUpperCase(lang === 'es' ? 'es' : 'en')

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 6px 8px',
        background: `linear-gradient(160deg, ${colors[0]}${isWinner ? 'ee' : '99'}, ${colors[1]}${isWinner ? 'cc' : '66'})`,
        opacity: isWinner ? 1 : 0.88,
      }}
    >
      <Flag
        code={flagCode}
        className="rounded-sm object-cover"
        style={{
          width: 44,
          height: 30,
          boxShadow: '2px 2px 0 rgba(0,0,0,0.35)',
          border: isWinner ? '2px solid #fff' : '1px solid rgba(255,255,255,0.45)',
        }}
      />
      <PosterPercent value={percent} isWinner={isWinner} accent="#fff" ink="rgba(255,255,255,0.82)" />
      <span
        style={{
          marginTop: 2,
          fontSize: 8.5,
          fontWeight: 800,
          letterSpacing: '0.06em',
          textAlign: 'center',
          lineHeight: 1.15,
          maxWidth: 96,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {labelDisplay}
      </span>
    </div>
  )
}

function QuoteNote({ text, lang }: { text: string; lang: Parameters<typeof teamName>[0] }) {
  const display = lang === 'zh' ? text : text.toLocaleUpperCase(lang === 'es' ? 'es' : 'en')
  const quoteColor = '#2ecc71'

  return (
    <div style={{ textAlign: 'center', padding: '0 4px' }}>
      <p
        style={{
          margin: 0,
          fontSize: lang === 'zh' ? 10 : 8.5,
          fontWeight: 700,
          lineHeight: 1.35,
          letterSpacing: lang === 'zh' ? '0' : '0.03em',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        <span style={{ color: quoteColor, fontSize: 16, lineHeight: 1, verticalAlign: 'middle' }}>&ldquo;</span>
        {display}
        <span style={{ color: quoteColor, fontSize: 16, lineHeight: 1, verticalAlign: 'middle' }}>&rdquo;</span>
        <span style={{ marginLeft: 3 }} aria-hidden>
          ⚽
        </span>
      </p>
    </div>
  )
}

function TeamColorBackdrop({ teamA, teamB }: { teamA: Match['teamA']; teamB: Match['teamB'] }) {
  return (
    <>
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(145deg, ${teamA.colors[0]} 0%, ${teamA.colors[1]} 28%, ${teamB.colors[1]} 72%, ${teamB.colors[0]} 100%)`,
        }}
      />
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.28)' }} />
    </>
  )
}

function PosterFrame({ theme }: { theme: PosterTheme }) {
  const patternStyle = getFramePattern(theme)
  const FRAME_W = 6

  return (
    <>
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          border: `${FRAME_W}px solid ${theme.frame}`,
          boxShadow: `inset 0 0 0 3px ${theme.frameInner}`,
          pointerEvents: 'none',
          zIndex: 1,
          boxSizing: 'border-box',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          ...patternStyle,
          opacity: 0.55,
          pointerEvents: 'none',
          zIndex: 1,
          boxSizing: 'border-box',
        }}
      />
      <CornerMarks theme={theme} inset={FRAME_W} />
    </>
  )
}

function getFramePattern(theme: PosterTheme): CSSProperties {
  switch (theme.pattern) {
    case 'zigzag':
      return {
        backgroundImage: `repeating-linear-gradient(135deg, ${theme.frameInner} 0 6px, transparent 6px 12px)`,
        backgroundSize: '12px 12px',
        mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        padding: 6,
        maskComposite: 'exclude',
        WebkitMaskComposite: 'xor',
      }
    case 'stripes':
      return {
        backgroundImage: `repeating-linear-gradient(90deg, ${theme.frameInner}88 0 4px, transparent 4px 10px)`,
      }
    case 'diamonds':
      return {
        backgroundImage: `linear-gradient(45deg, ${theme.frameInner}55 25%, transparent 25%, transparent 75%, ${theme.frameInner}55 75%), linear-gradient(45deg, ${theme.frameInner}55 25%, transparent 25%, transparent 75%, ${theme.frameInner}55 75%)`,
        backgroundSize: '14px 14px',
        backgroundPosition: '0 0, 7px 7px',
      }
    case 'stars':
      return {
        backgroundImage: `radial-gradient(${theme.frame} 1.5px, transparent 1.5px)`,
        backgroundSize: '12px 12px',
      }
    case 'rays':
    default:
      return {}
  }
}

function CornerMarks({ theme, inset }: { theme: PosterTheme; inset: number }) {
  const offset = inset + 2
  const corners: Array<{ top?: number; bottom?: number; left?: number; right?: number }> = [
    { top: offset, left: offset },
    { top: offset, right: offset },
    { bottom: offset, left: offset },
    { bottom: offset, right: offset },
  ]

  return (
    <>
      {corners.map((pos, i) => (
        <div
          key={i}
          aria-hidden
          style={{
            position: 'absolute',
            width: 10,
            height: 10,
            background: theme.frame,
            transform: 'rotate(45deg)',
            zIndex: 3,
            ...pos,
          }}
        />
      ))}
    </>
  )
}

function PosterPercent({
  value,
  isWinner,
  accent,
  ink,
}: {
  value: number
  isWinner: boolean
  accent: string
  ink: string
}) {
  const color = isWinner ? accent : ink
  return (
    <span style={{ marginTop: 5, display: 'inline-flex', alignItems: 'baseline', lineHeight: 1 }}>
      <span
        style={{
          fontFamily: POSTER_DISPLAY,
          fontSize: isWinner ? 46 : 38,
          letterSpacing: '0.02em',
          color,
          textShadow: isWinner ? `2px 2px 0 rgba(0,0,0,0.35)` : 'none',
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: POSTER_BODY,
          fontSize: isWinner ? 26 : 22,
          fontWeight: 700,
          color,
          marginLeft: 1,
          lineHeight: 1,
        }}
      >
        %
      </span>
    </span>
  )
}

export function buildShareUrl(
  matchId: string,
  factors: CustomFactor[],
  lang: string,
  customNote?: string,
  userName?: string,
): string {
  const base = typeof window !== 'undefined' ? window.location.origin : ''
  const params = new URLSearchParams({
    f: factorsToParam(factors),
    lang,
  })
  if (customNote?.trim()) params.set('note', customNote.trim())
  if (userName?.trim()) params.set('u', userName.trim())
  return `${base}/predict/${matchId}?${params.toString()}`
}

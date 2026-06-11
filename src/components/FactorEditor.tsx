import { useEffect, useRef, useState, type ChangeEvent } from 'react'

import type { CustomFactor } from '../data/factors'

import {

  clampScore,

  clampWeight,

  isScoreFieldInvalid,

  isWeightFieldInvalid,

  sumWeights,

} from '../lib/algorithm'

import { useI18n } from '../i18n/context'

import { teamName } from '../i18n/translations'



interface FactorEditorProps {

  factors: CustomFactor[]

  teamAId: string

  teamBId: string

  onChange: (id: string, patch: Partial<CustomFactor>) => void

  onAdd: () => void

  onRemove: (id: string) => void

  onReset: () => void

}



type NumericField = 'weight' | 'score'



/** Lets users clear the field while typing; clamps on blur; shows range hints. */

function FactorNumericInput({

  value,

  onCommit,

  field,

  className,

  invalidHint,

}: {

  value: number

  onCommit: (next: number) => void

  field: NumericField

  className?: string

  invalidHint: string

}) {

  const [draft, setDraft] = useState(() => String(value))

  const focused = useRef(false)



  useEffect(() => {

    if (!focused.current) setDraft(String(value))

  }, [value])



  function isAllowed(raw: string): boolean {

    if (raw === '') return true

    return field === 'weight' ? /^\d+$/.test(raw) : /^\d*\.?\d*$/.test(raw)

  }



  function rawToNumber(raw: string): number {

    if (raw === '' || raw === '.') return 0

    const n = Number(raw)

    if (Number.isNaN(n)) return 0

    return n

  }



  function isInvalid(n: number): boolean {

    return field === 'weight' ? isWeightFieldInvalid(n) : isScoreFieldInvalid(n)

  }



  function clamp(n: number): number {

    return field === 'weight' ? clampWeight(n) : clampScore(n)

  }



  const displayInvalid = isInvalid(focused.current ? rawToNumber(draft) : value)

  const inputEvents = {
    onFocus: () => {
      focused.current = true
    },
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value
      if (!isAllowed(raw)) return
      setDraft(raw)
      if (raw !== '' && raw !== '.') onCommit(rawToNumber(raw))
    },
    onBlur: () => {
      focused.current = false
      const next = clamp(rawToNumber(draft))
      onCommit(next)
      setDraft(String(next))
    },
  }

  if (field === 'weight') {
    const boxClass = displayInvalid ? '!border-[#e04039] bg-[#fef2f2]' : 'border-[#ddd] bg-white'
    const digitCh = Math.max(draft.length, 1)
    return (
      <div>
        <div
          className={`mt-1 flex w-full items-center rounded border px-2 py-1.5 ${boxClass} ${className ?? ''}`}
        >
          <input
            type="text"
            inputMode="numeric"
            value={draft}
            aria-invalid={displayInvalid}
            {...inputEvents}
            style={{ width: `${digitCh}ch` }}
            className="min-w-[1ch] shrink-0 border-0 bg-transparent p-0 text-sm font-semibold text-[#e04039] tabular-nums outline-none"
          />
          <span className="shrink-0 text-sm font-semibold text-[#e04039] tabular-nums" aria-hidden>
            %
          </span>
        </div>
        {displayInvalid ? <p className="mt-1 text-xs leading-snug text-[#e04039]">{invalidHint}</p> : null}
      </div>
    )
  }

  const inputClass = `${className ?? ''} ${displayInvalid ? '!border-[#e04039] bg-[#fef2f2]' : ''}`

  return (
    <div>
      <input
        type="text"
        inputMode="decimal"
        value={draft}
        aria-invalid={displayInvalid}
        {...inputEvents}
        className={inputClass}
      />
      {displayInvalid ? <p className="mt-1 text-xs leading-snug text-[#e04039]">{invalidHint}</p> : null}
    </div>
  )
}



export function FactorEditor({ factors, teamAId, teamBId, onChange, onAdd, onRemove, onReset }: FactorEditorProps) {

  const { lang, t } = useI18n()

  const total = sumWeights(factors)

  const totalValid = total === 100

  const fieldsValid = factors.every(

    (f) => !isWeightFieldInvalid(f.weight) && !isScoreFieldInvalid(f.scoreA) && !isScoreFieldInvalid(f.scoreB),

  )

  const isValid = totalValid && fieldsValid



  const hint =

    !fieldsValid

      ? t('fieldInputInvalid')

      : total < 100

        ? t('weightShort').replace('{n}', String(100 - total))

        : total > 100

          ? t('weightOver').replace('{n}', String(total - 100))

          : t('weightOk')



  return (

    <div className="wc-panel">

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

        <h2 className="text-base font-semibold text-[#1a1a2e]">{t('manageFactors')}</h2>

        <div className="flex gap-2">

          <button type="button" className="wc-btn-outline px-3 py-1.5 text-xs" onClick={onAdd}>

            {t('addFactor')}

          </button>

          <button type="button" className="wc-btn-outline px-3 py-1.5 text-xs" onClick={onReset}>

            {t('resetAll')}

          </button>

        </div>

      </div>



      <div className="space-y-4">

        {factors.map((factor) => (

          <div key={factor.id} className="rounded-lg border border-[#e8e8e8] bg-[#fafafa] p-4">

            <div className="mb-3 flex items-start gap-2">

              <input

                type="text"

                value={factor.name}

                onChange={(e) => onChange(factor.id, { name: e.target.value })}

                className="min-w-0 flex-1 rounded border border-[#ddd] bg-white px-2 py-1.5 text-sm text-[#333]"

                aria-label={t('factorName')}

              />

              <button

                type="button"

                className="wc-btn-outline shrink-0 px-2 py-1.5 text-xs disabled:opacity-40"

                disabled={factors.length <= 1}

                onClick={() => onRemove(factor.id)}

              >

                {t('removeFactor')}

              </button>

            </div>



            <div className="grid gap-3 sm:grid-cols-3">

              <label className="block text-xs text-[#666]">

                {t('weight')}

                <FactorNumericInput

                  field="weight"

                  value={factor.weight}

                  onCommit={(weight) => onChange(factor.id, { weight })}

                  invalidHint={t('weightFieldTooHigh')}

                />

              </label>

              <label className="block text-xs text-[#666]">

                {t('scoreTeamA').replace('{team}', teamName(lang, teamAId))}

                <FactorNumericInput

                  field="score"

                  value={factor.scoreA}

                  onCommit={(scoreA) => onChange(factor.id, { scoreA })}

                  invalidHint={t('scoreTooHigh')}

                  className="mt-1 w-full rounded border border-[#ddd] bg-white px-2 py-1.5 text-sm tabular-nums"

                />

              </label>

              <label className="block text-xs text-[#666]">

                {t('scoreTeamB').replace('{team}', teamName(lang, teamBId))}

                <FactorNumericInput

                  field="score"

                  value={factor.scoreB}

                  onCommit={(scoreB) => onChange(factor.id, { scoreB })}

                  invalidHint={t('scoreTooHigh')}

                  className="mt-1 w-full rounded border border-[#ddd] bg-white px-2 py-1.5 text-sm tabular-nums"

                />

              </label>

            </div>

          </div>

        ))}

      </div>



      <div className={`mt-5 rounded-lg border px-4 py-3 ${isValid ? 'border-[#34d399] bg-[#ecfdf5]' : 'border-[#e04039] bg-[#fef2f2]'}`}>

        <p className="text-sm font-semibold text-[#333]">

          {t('weightTotalLabel')}:{' '}

          <span className={totalValid ? 'text-[#059669]' : 'text-[#e04039]'}>

            {total}% / 100%

          </span>

        </p>

        <p className={`mt-1 text-sm ${isValid ? 'text-[#059669]' : 'text-[#e04039]'}`}>{hint}</p>

        {!isValid && <p className="mt-2 text-xs text-[#888]">{t('weightsLockedHint')}</p>}

      </div>

    </div>

  )

}



import type { CSSProperties } from 'react'
import * as Flags from 'country-flag-icons/react/3x2'

const CODE_TO_ISO: Record<string, keyof typeof Flags> = {
  mx: 'MX',
  za: 'ZA',
  kr: 'KR',
  cz: 'CZ',
  ca: 'CA',
  ba: 'BA',
  us: 'US',
  py: 'PY',
  qa: 'QA',
  ch: 'CH',
  br: 'BR',
  ma: 'MA',
  ht: 'HT',
  sct: 'GB_SCT',
  au: 'AU',
  tr: 'TR',
  de: 'DE',
  cw: 'CW',
  ci: 'CI',
  ec: 'EC',
  nl: 'NL',
  jp: 'JP',
  tn: 'TN',
  se: 'SE',
  be: 'BE',
  eg: 'EG',
  ir: 'IR',
  nz: 'NZ',
  es: 'ES',
  cv: 'CV',
  sa: 'SA',
  uy: 'UY',
  fr: 'FR',
  sn: 'SN',
  iq: 'IQ',
  no: 'NO',
  ar: 'AR',
  dz: 'DZ',
  at: 'AT',
  jo: 'JO',
  pt: 'PT',
  cd: 'CD',
  uz: 'UZ',
  co: 'CO',
  eng: 'GB_ENG',
  hr: 'HR',
  gh: 'GH',
  pa: 'PA',
}

interface FlagProps {
  code: string
  className?: string
  style?: CSSProperties
}

export function Flag({ code, className = '', style }: FlagProps) {
  const iso = CODE_TO_ISO[code]
  const FlagIcon = iso ? Flags[iso] : null

  if (!FlagIcon) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded bg-slate-200 text-[10px] font-bold text-slate-500 ${className}`}
        style={style}
        aria-hidden
      >
        {code.toUpperCase()}
      </span>
    )
  }

  return <FlagIcon className={className} style={style} aria-hidden />
}

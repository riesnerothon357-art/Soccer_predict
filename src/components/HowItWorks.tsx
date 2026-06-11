import { useI18n } from '../i18n/context'

interface HowItWorksProps {
  compact?: boolean
}

export function HowItWorks({ compact = false }: HowItWorksProps) {
  const { t } = useI18n()

  const steps = [
    { n: 1, title: t('howStep1Title'), desc: t('howStep1Desc') },
    { n: 2, title: t('howStep2Title'), desc: t('howStep2Desc') },
    { n: 3, title: t('howStep3Title'), desc: t('howStep3Desc') },
  ]

  return (
    <section className={compact ? 'wc-how-compact' : 'wc-how'}>
      <h2 className="wc-how-title">{t('howItWorksTitle')}</h2>
      <ol className="wc-how-steps">
        {steps.map((step) => (
          <li key={step.n} className="wc-how-step">
            <span className="wc-how-num">{step.n}</span>
            <div>
              <p className="wc-how-step-title">{step.title}</p>
              <p className="wc-how-step-desc">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

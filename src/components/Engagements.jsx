import Reveal from './ui/Reveal'
import SectionHead from './ui/SectionHead'
import { IconArrow, IconCheck } from './ui/Icons'
import { CALENDLY_URL } from '../lib/site'

const PLANS = [
  {
    id: '01',
    name: 'Recovery sprint',
    price: '$600',
    unit: '/month + performance',
    tagline: '90 days. One engine. Measured.',
    badge: 'Core offer',
    features: [
      'Lead Recovery or Churn Radar',
      'Up to 25,000 dormant records',
      'Approval workflow before every send',
      'CRM write-back + thread tracking',
      'Weekly recovery report',
      'Performance fee only on traced revenue',
    ],
    cta: 'Start a 90-day sprint',
    featured: true,
  },
  {
    id: '02',
    name: 'Recovery OS',
    price: '$800',
    unit: '/month + performance',
    tagline: 'Ongoing. All four engines.',
    badge: 'Full system',
    features: [
      'Lead recovery + dormant win-backs',
      'Buying-committee intelligence',
      'Predictive churn radar',
      'Dedicated recovery operator',
      'Custom connectors + data hygiene',
      'Monthly recovery review',
    ],
    cta: 'Scope the full OS',
    featured: false,
  },
]

const PERFORMANCE = [
  {
    step: '01',
    title: 'We recover',
    body: 'Every reopened thread is tagged, tracked and tied to a conversation — not an attribution guess.',
  },
  {
    step: '02',
    title: 'You verify',
    body: 'Recovered revenue is visible in your CRM and our weekly report. You approve the ledger before any fee.',
  },
  {
    step: '03',
    title: 'You pay the delta',
    body: 'The performance component applies only to traced recovery. No new leads, no seat licenses, no ad spend.',
  },
]

export default function Engagements() {
  return (
    <section id="pricing" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          tag="Ways in"
          title="Two ways."
          stroke="One ledger."
          note="The audit is free. The sprint is $600/month; the full OS is $800/month. Both carry a performance fee only on recovery we can trace and you can verify."
        />

        {/* price anchor */}
        <Reveal y={18} className="mt-8">
          <div className="grid gap-5 border border-line bg-surface/70 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
              <div>
                <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">From</p>
                <p className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-6xl">
                  $600<span className="text-accent">.</span>
                </p>
              </div>
              <div className="pb-1">
                <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                  per month base
                  <br />
                  <span className="text-accent">+ performance on recovery</span>
                </p>
              </div>
              <div className="hidden h-12 w-px bg-line sm:block" />
              <div className="pb-1">
                <p className="font-mono text-[9px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                  Sprint $600 <span className="text-line2">/</span> OS $800
                  <br />
                  both include the free audit
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
              {['No new leads', 'Cancel monthly', '3 accounts / month'].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-muted uppercase"
                >
                  <IconCheck className="h-3 w-3 text-accent2" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* free audit */}
        <Reveal y={18} delay={0.06}>
          <div className="mt-4 flex flex-col gap-5 border border-dashed border-line2 bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <span className="font-mono text-[8px] tracking-[0.2em] text-accent2 uppercase">Not ready to commit?</span>
              <p className="mt-2 font-display text-xl font-semibold tracking-tight uppercase">
                The recovery audit is free.
              </p>
              <p className="mt-1.5 max-w-xl font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                25,000-record thread scan · intent and churn-risk scoring · three re-entry samples in your
                voice · recoverable-revenue estimate · 30-minute call.
              </p>
            </div>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-line2 px-5 py-3 font-sans text-[11px] font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Book the free audit
              <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        {/* paid plans */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.07} y={26} className="h-full">
              <article
                className={`relative flex h-full flex-col border bg-surface/70 p-6 shadow-[var(--card-shadow)] transition-all duration-500 border-glow sm:p-8 ${
                  plan.featured
                    ? 'border-accent/45 bg-gradient-to-b from-accent/[0.08] to-transparent'
                    : 'border-line hover:border-line2'
                }`}
              >
                <span className="absolute -top-2.5 left-6 rounded-full bg-brand px-2.5 py-0.5 font-mono text-[7px] tracking-[0.18em] text-white uppercase">
                  {plan.badge}
                </span>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-muted">{plan.id}</span>
                  <span className="font-mono text-[8px] tracking-[0.14em] text-accent2 uppercase">
                    {plan.featured ? '90-day sprint' : 'Ongoing'}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl leading-none font-semibold tracking-tight uppercase sm:text-4xl">
                  {plan.name}
                </h3>
                <p className="mt-2 font-mono text-[9px] tracking-[0.08em] text-muted">{plan.tagline}</p>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-2 border-y border-line py-5">
                  <span className="font-display text-5xl leading-none font-semibold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-muted uppercase">{plan.unit}</span>
                </div>

                <ul className="mt-5 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-snug text-muted">
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full px-4 py-3.5 font-sans text-[12px] font-semibold transition-all ${
                    plan.featured
                      ? 'bg-brand text-white shadow-[0_8px_30px_-10px_var(--glow)] hover:shadow-[0_12px_36px_-8px_var(--glow)]'
                      : 'border border-line2 text-ink hover:border-accent hover:text-accent'
                  }`}
                >
                  {plan.cta}
                  <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
                <p className="mt-3 text-center font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                  Performance fee agreed after the audit
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* custom pod */}
        <Reveal y={18} delay={0.1}>
          <div className="mt-4 flex flex-col gap-5 border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
                Agencies & multi-brand operators
              </span>
              <p className="mt-2 font-display text-lg font-semibold tracking-tight uppercase">
                Embedded recovery pod — custom scope
              </p>
              <p className="mt-1.5 max-w-2xl font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                A named pod inside your team. White-label delivery, multi-CRM, custom data pipelines,
                executive reporting and an SLA. Priced per engagement.
              </p>
            </div>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-accent uppercase"
            >
              <span className="link-slide">Scope a recovery pod</span>
              <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        {/* performance mechanics */}
        <Reveal delay={0.1} y={22} className="mt-8">
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
            {PERFORMANCE.map((item) => (
              <div key={item.step} className="bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-muted">{item.step}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
                </div>
                <h4 className="mt-3 font-display text-lg font-semibold tracking-tight uppercase">
                  {item.title}
                </h4>
                <p className="mt-1.5 font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} y={16}>
          <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="max-w-2xl font-mono text-[9px] leading-relaxed tracking-[0.12em] text-muted uppercase">
              Performance terms are agreed in writing after the audit. If the audit finds nothing worth
              recovering, we tell you — and you owe nothing.
            </p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-accent uppercase"
            >
              <span className="link-slide">Book the free discovery call</span>
              <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import Reveal from './ui/Reveal'
import SectionHead from './ui/SectionHead'
import ServiceGlyph from './ServiceGlyph'
import { IconArrow } from './ui/Icons'

const SERVICES = [
  {
    id: '01',
    tag: 'Recovery',
    titleTop: 'Intelligence',
    titleBottom: 'lead recovery',
    glyph: 'recovery',
    desc: 'Our engine re-reads every dormant thread, scores intent decay and timing triggers, then writes a reason to reply that references the actual conversation — not a template.',
    chips: ['Thread forensics', 'Intent scoring', 'Contextual re-entry'],
    metric: '68%',
    metricLabel: 'reactivation on cold threads',
  },
  {
    id: '02',
    tag: 'Win-back',
    titleTop: 'Dormant customer',
    titleBottom: 'reactivation',
    glyph: 'winback',
    desc: 'Churned accounts cost 5x more to replace than to win back. We diagnose why they left, close the gap that pushed them out, and orchestrate a comeback grounded in their own history.',
    chips: ['Churn diagnosis', 'Win-back plays', 'Value proof'],
    metric: '40%',
    metricLabel: 'return within 90 days',
  },
  {
    id: '03',
    tag: 'Multi-thread',
    titleTop: 'Buying committee',
    titleBottom: 'intelligence',
    glyph: 'threads',
    desc: 'Deals die in single-thread silence. We map every stakeholder in the buying committee — sponsors, blockers, budget holders — and arm each one with messaging built for their role.',
    chips: ['Committee mapping', 'Role-based angles', 'Influence tracking'],
    metric: '458%',
    metricLabel: 'close-rate lift on revived deals',
  },
  {
    id: '04',
    tag: 'Radar',
    titleTop: 'Predictive churn',
    titleBottom: 'prevention',
    glyph: 'radar',
    desc: '47 behavioral signals — adoption, sentiment, utilization, silence — scored daily, so your team intervenes 90 days before the renewal conversation goes sideways.',
    chips: ['Signal scoring', 'Risk alerts', 'Playbook triggers'],
    metric: '90d',
    metricLabel: 'early-warning window',
  },
]

const COLUMNS = [
  { label: 'No.', cls: 'col-start-1' },
  { label: 'Engine', cls: 'col-start-3' },
  { label: 'Metric', cls: 'col-start-4' },
]

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          tag="The recovery system"
          title="Four engines."
          stroke="One outcome."
          note="No new leads. No new lists. Just the conversations, trials, proposals and customers you already paid for — worked until they answer."
        >
          <a
            href="#integrations"
            className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase"
          >
            <span className="link-slide">See how it wires into your stack</span>
            <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </SectionHead>

        {/* column labels */}
        <div className="hidden grid-cols-[64px_56px_1fr_150px] gap-6 border-b border-line py-4 lg:grid xl:gap-8">
          {COLUMNS.map((col) => (
            <span
              key={col.label}
              className={`font-mono text-[8px] tracking-[0.24em] text-muted uppercase ${col.cls}`}
            >
              {col.label}
            </span>
          ))}
        </div>

        <div className="border-b border-line">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={0.06 * i} y={26} amount={0.15}>
              <div className="group relative overflow-hidden border-b border-line last:border-b-0">
                {/* hover sweep */}
                <div className="pointer-events-none absolute inset-0 translate-y-3 bg-gradient-to-r from-accent/[0.06] via-transparent to-transparent opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-gradient-to-b from-accent to-accent2 transition-transform duration-500 group-hover:scale-y-100" />

                <div className="relative grid grid-cols-[32px_1fr] items-start gap-x-4 gap-y-6 py-9 sm:grid-cols-[44px_1fr] sm:gap-x-5 lg:grid-cols-[64px_56px_1fr_150px] lg:gap-6 lg:py-11 xl:gap-8">
                  {/* index */}
                  <span className="pt-1 font-mono text-[10px] tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-accent">
                    {service.id}
                  </span>

                  {/* glyph — desktop column */}
                  <div className="hidden h-14 w-14 items-center justify-center rounded-xl border border-line bg-surface transition-all duration-500 group-hover:border-accent/40 group-hover:bg-accent/[0.06] lg:flex">
                    <ServiceGlyph type={service.glyph} className="h-9 w-9" />
                  </div>

                  {/* title + body */}
                  <div className="min-w-0">
                    <div className="mb-3 flex items-center gap-3 lg:hidden">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface transition-all duration-500 group-hover:border-accent/40 group-hover:bg-accent/[0.06]">
                        <ServiceGlyph type={service.glyph} className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-[8px] tracking-[0.24em] text-accent2 uppercase">
                        {service.tag}
                      </span>
                    </div>
                    <span className="hidden font-mono text-[8px] tracking-[0.24em] text-accent2 uppercase lg:block">
                      {service.tag}
                    </span>
                    <h3 className="mt-1.5 font-display text-[1.65rem] leading-[0.95] font-semibold tracking-tight uppercase transition-colors duration-300 group-hover:text-accent sm:text-4xl lg:text-[2.6rem]">
                      {service.titleTop}
                      <br />
                      <span className="text-muted transition-colors duration-300 group-hover:text-ink">
                        {service.titleBottom}
                      </span>
                    </h3>
                    <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-muted">{service.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                      {service.chips.map((chip) => (
                        <span
                          key={chip}
                          className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase before:mr-1.5 before:text-accent before:content-['+']"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* metric */}
                  <div className="col-start-2 flex items-end justify-between border-t border-line pt-4 lg:col-start-4 lg:block lg:border-0 lg:pt-1">
                    <div className="lg:text-right">
                      <p className="font-display text-4xl leading-none font-semibold tracking-tight text-accent transition-transform duration-500 group-hover:-translate-y-0.5 lg:text-5xl">
                        {service.metric}
                      </p>
                      <p className="mt-2 font-mono text-[8px] leading-relaxed tracking-[0.12em] text-muted uppercase lg:ml-auto lg:max-w-[140px]">
                        {service.metricLabel}
                      </p>
                    </div>
                    <IconArrow className="h-5 w-5 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent lg:hidden" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} y={14}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-xl font-mono text-[9px] leading-relaxed tracking-[0.14em] text-muted uppercase">
              All four engines run on one recovery OS · your playbook, your voice, your stack
            </p>
            <a
              href="#contact-us"
              className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase"
            >
              <span className="link-slide">Run the numbers on your pipeline</span>
              <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

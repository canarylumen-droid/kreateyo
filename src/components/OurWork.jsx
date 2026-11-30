import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SectionHead from './ui/SectionHead'
import StoryVisual from './StoryVisual'
import { IconArrow } from './ui/Icons'

const STORIES = [
  {
    id: 'Case 014',
    tag: 'B2B SaaS',
    title: '4,280 dormant trials, reopened',
    desc: 'Trial accounts that went dark before activation got a context-aware re-entry sequence. No new ads. No new lists.',
    visual: 'chart',
    metrics: [
      { value: '$412K', label: 'recovered in 90 days' },
      { value: '31%', label: 'trials reactivated' },
    ],
  },
  {
    id: 'Case 027',
    tag: 'Sales agency',
    title: 'Proposal silence, broken',
    desc: '1,106 open proposals re-engaged with stakeholder-specific threads and objection-aware follow-ups.',
    visual: 'thread',
    metrics: [
      { value: '89', label: 'meetings booked' },
      { value: '458%', label: 'close-rate lift' },
    ],
  },
  {
    id: 'Case 033',
    tag: 'Enterprise',
    title: 'Churn caught 90 days early',
    desc: 'A 1,240-account book scored on 47 behavioral signals; CS intervened before renewals went sideways.',
    visual: 'radar',
    metrics: [
      { value: '94', label: 'accounts saved' },
      { value: '$1.1M', label: 'ARR retained' },
    ],
  },
]

export default function OurWork() {
  return (
    <section id="our-work" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          tag="Field notes"
          title="Revenue we"
          stroke="brought back."
          note="Composite outcomes from recovery engagements. Figures rounded, names anonymized; full breakdowns shared under NDA."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {STORIES.map((story, i) => (
            <Reveal key={story.id} delay={i * 0.1} y={30}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface/60 shadow-[var(--card-shadow)] transition-colors duration-500 hover:border-accent/30 border-glow"
              >
                {/* visual */}
                <div className="relative h-56 shrink-0 overflow-hidden border-b border-line">
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <StoryVisual type={story.visual} />
                  </div>
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">{story.id}</span>
                    <span className="border border-line px-2 py-0.5 font-mono text-[7px] tracking-[0.16em] text-accent2 uppercase">
                      {story.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl leading-[1.02] font-semibold tracking-tight uppercase transition-colors duration-300 group-hover:text-accent">
                    {story.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{story.desc}</p>

                  <div className="mt-auto grid grid-cols-2 divide-x divide-line border-t border-line pt-4 pb-1">
                    {story.metrics.map((metric) => (
                      <div key={metric.label} className="pr-3 pl-3 first:pl-0 last:pr-0">
                        <p className="font-display text-xl leading-none font-semibold tracking-tight">{metric.value}</p>
                        <p className="mt-1 font-mono text-[7px] tracking-[0.12em] text-muted uppercase">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact-us"
                    className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-muted uppercase transition-colors group-hover:text-accent"
                  >
                    Ask for the breakdown
                    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>

                {/* bottom scan */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-0 bg-gradient-to-r from-accent via-accent2 to-transparent transition-all duration-700 group-hover:w-full" />
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} y={12}>
          <p className="mt-8 max-w-2xl font-mono text-[9px] leading-relaxed tracking-[0.14em] text-muted uppercase">
            We don&apos;t publish promises. We publish measured outcomes — and the method behind them.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

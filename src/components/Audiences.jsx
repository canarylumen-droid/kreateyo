import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SectionHead from './ui/SectionHead'
import { IconArrow, IconCheck } from './ui/Icons'
import { CALENDLY_URL } from '../lib/site'

const AUDIENCES = [
  {
    id: 'saas',
    name: 'B2B SaaS',
    tag: 'Product-led & sales-led SaaS',
    headline: 'Trials don’t die. They get forgotten.',
    pain: 'A trial goes quiet on day three. Expansion stalls. Renewal risk appears only when procurement calls. The whole story is already in your CRM and product data — nobody has time to read it.',
    run: ['Trial reactivation', 'Activation rescue', 'Renewal churn radar'],
    intel: ['Product usage decay', 'Support sentiment', 'Buying-committee changes'],
    stat: '73% of trials never get a human follow-up.',
  },
  {
    id: 'agencies',
    name: 'Agencies',
    tag: 'Agencies & consultancies',
    headline: 'Proposals are not “no”. They’re unfinished.',
    pain: 'The pitch ends, the deck lands, and the thread dies. New business keeps chasing new logos while six figures of warm work sits in sent mail, already paid for.',
    run: ['Proposal revival', 'Dormant client win-backs', 'Referral re-entry'],
    intel: ['Scope changes', 'Buying signals', 'Relationship history'],
    stat: '44% of proposals never receive a second touch.',
  },
  {
    id: 'local',
    name: 'Local business',
    tag: 'Local & multi-location operators',
    headline: 'The lead already called. Twice.',
    pain: 'A missed call. An unread DM. A quote sent on WhatsApp that never got followed up. Local buyers pick the first operator who answers — not the one with the best offer.',
    run: ['Missed-call rescue', 'Quote follow-up', 'Seasonal win-backs'],
    intel: ['Call transcripts', 'Booking history', 'Review sentiment'],
    stat: '78% of customers choose the first business to respond.',
  },
  {
    id: 'founders',
    name: 'Founder-led',
    tag: 'Founders & lean sales teams',
    headline: 'The founder is the follow-up system. Until they’re not.',
    pain: 'You close, you deliver, you forget. Pipeline visibility lives in your head and your inbox. The conversations you meant to revisit quietly become someone else’s closed-won.',
    run: ['Founder-voice sequences', 'Pipeline triage', 'Warm handoff to closers'],
    intel: ['Sent threads', 'Call notes', 'Promise tracking'],
    stat: 'A 1,000-thread inbox is not a pipeline.',
  },
  {
    id: 'sales',
    name: 'Sales teams',
    tag: 'AEs, SDRs & sales managers',
    headline: 'Your reps are drowning in context, not leads.',
    pain: 'Reps juggle the inbox, CRM notes, call summaries and the next fire. The thread that went quiet after a good demo is nobody\'s priority, the objection history is never re-read, and managers can only see the deals that are still moving — not the revenue hiding in silence.',
    run: ['Stalled-deal queues', 'No-reply recovery', 'Manager pipeline reviews'],
    intel: ['Thread sentiment', 'Deal silence', 'Owner activity'],
    stat: '44% of sales reps stop after one follow-up.',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tag: 'Enterprise revenue orgs',
    headline: 'Deals die in silence, not rejection.',
    pain: 'Eight stakeholders, two engaged. A champion changes roles. Procurement “pauses”. By the time legal circles back, the committee has moved on and your competitor is in the room.',
    run: ['Committee mapping', 'Multi-thread revival', 'Churn prevention'],
    intel: ['Org charts', 'Job changes', 'Risk signals'],
    stat: 'Only 2.1 of 8.2 stakeholders are engaged in the average deal.',
  },
]

export default function Audiences() {
  const [active, setActive] = useState(0)
  const audience = AUDIENCES[active]

  return (
    <section id="who" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          tag="Built for your pipeline"
          title="One system."
          stroke="Six kinds of revenue."
          note="SaaS, agencies, local operators, founder-led teams, sales floors and enterprise revenue orgs — same recovery OS, different pressure points. We scope the engagement to the pipeline you already own."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* audience switcher */}
          <div className="lg:col-span-4">
            <div className="flex flex-col border-y border-line">
              {AUDIENCES.map((item, index) => {
                const isActive = active === index
                return (
                  <button
                    key={item.id}
                    onClick={() => setActive(index)}
                    className={`group relative flex items-center justify-between gap-4 border-b border-line py-5 text-left last:border-b-0 transition-colors ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="audience-line"
                        className="absolute inset-y-2 left-0 w-[2px] bg-gradient-to-b from-accent to-accent2"
                      />
                    )}
                    <span className="flex items-baseline gap-4 pl-1">
                      <span className="font-mono text-[9px] tracking-[0.18em]">{`0${index + 1}`}</span>
                      <span className="font-display text-xl leading-none font-semibold tracking-tight uppercase sm:text-2xl">
                        {item.name}
                      </span>
                    </span>
                    <IconArrow
                      className={`h-4 w-4 transition-all duration-300 ${
                        isActive ? 'translate-x-0 text-accent' : '-translate-x-1 opacity-40 group-hover:translate-x-0'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                3 accounts onboarded / month
              </span>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-accent uppercase"
              >
                <span className="link-slide">Book a discovery call</span>
                <IconArrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* detail panel */}
          <div className="lg:col-span-8">
            <motion.div
              key={audience.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="border-glow relative overflow-hidden border border-line bg-surface/60 p-6 shadow-[var(--card-shadow)] sm:p-9"
            >
              <span className="pointer-events-none absolute top-4 right-5 font-display text-[7rem] leading-none font-semibold text-ink/[0.04] sm:text-[9rem]">
                {`0${active + 1}`}
              </span>

              <span className="sys-tag">{audience.tag}</span>
              <h3 className="mt-5 max-w-xl font-display text-3xl leading-[0.95] font-semibold tracking-tight uppercase sm:text-4xl">
                {audience.headline}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{audience.pain}</p>

              <div className="mt-8 grid gap-7 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">What we run</p>
                  <ul className="mt-3 space-y-2">
                    {audience.run.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[13px] text-ink">
                        <IconCheck className="h-3.5 w-3.5 shrink-0 text-accent2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">Intelligence we read</p>
                  <ul className="mt-3 space-y-2">
                    {audience.intel.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.06em] text-muted"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md font-mono text-[9px] leading-relaxed tracking-[0.1em] text-muted uppercase">
                  <span className="text-accent">Signal:</span> {audience.stat}
                </p>
                <a
                  href="#pricing"
                  className="group inline-flex shrink-0 items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-accent uppercase"
                >
                  <span className="link-slide">See the offer</span>
                  <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* intelligence layer */}
        <Reveal delay={0.1} y={22} className="mt-16">
          <div className="overflow-hidden border border-line bg-surface/40">
            <div className="flex flex-col gap-4 border-b border-line px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-7">
              <div>
                <span className="sys-tag">The intelligence layer</span>
                <p className="mt-3 max-w-2xl font-display text-2xl leading-tight font-semibold tracking-tight uppercase sm:text-3xl">
                  Months of research, compressed into your first 72 hours.
                </p>
              </div>
              <p className="max-w-xs font-mono text-[9px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                We read your site, offers, pricing, objections, reviews, ads and 24 months of threads before
                one message is written.
              </p>
            </div>
            <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['Business dossier', 'Positioning, pricing, proof, objections and the exact words your buyers use.'],
                ['Conversation mining', 'Every email, note, call summary and proposal from the last 24 months.'],
                ['Buying-committee map', 'Who decides, who blocks, who signed off — and who changed roles since.'],
                ['Signal & intent scoring', 'Decay, timing triggers, expansion moves and renewal risk, scored per thread.'],
                ['Enrichment & verification', 'Apollo, Clay, Clearbit and ZoomInfo used to fill the gaps before re-entry.'],
                ['CRM hygiene & routing', 'Deduplicate, tag, suppress and route every recovered thread to the right owner.'],
              ].map(([title, body], index) => (
                <div
                  key={title}
                  className="group bg-surface p-5 transition-colors duration-300 hover:bg-surface2/60 sm:p-6"
                >
                  <span className="font-mono text-[8px] tracking-[0.2em] text-muted">{`0${index + 1}`}</span>
                  <h4 className="mt-3 font-display text-base font-semibold tracking-tight uppercase transition-colors group-hover:text-accent">
                    {title}
                  </h4>
                  <p className="mt-1.5 font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

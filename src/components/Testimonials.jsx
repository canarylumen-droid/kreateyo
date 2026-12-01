import Reveal from './ui/Reveal'
import SectionHead from './ui/SectionHead'
import { IconCheck, IconMail, IconQuote } from './ui/Icons'
import avatarOne from '../assets/avatars/testimonial-1.jpg'
import avatarTwo from '../assets/avatars/testimonial-2.jpg'
import avatarThree from '../assets/avatars/testimonial-3.jpg'

const NOTES = [
  {
    id: '01',
    quote:
      'We had written off 6,800 trials. Kreateyo reopened 214 threads in the first ten days. Two are in procurement now. It felt less like a campaign and more like someone finally reading the room.',
    name: 'Maya Rendon',
    role: 'VP Revenue Operations',
    company: 'B2B SaaS, Series B',
    avatar: avatarOne,
    metric: '31% of trials reactivated',
  },
  {
    id: '02',
    quote:
      'It reads like the rep who actually had the conversation — because it uses the thread. My team stopped writing from scratch and started booking meetings from work we had already paid for.',
    name: 'Daniel Whitaker',
    role: 'Founder',
    company: 'Product studio',
    avatar: avatarTwo,
    metric: '42 meetings from dormant threads',
  },
  {
    id: '03',
    quote:
      'The churn radar flagged two accounts 80 days before renewal. We kept both. That alone paid for the engagement — and the conversations were already in our own CRM.',
    name: 'Priya Shah',
    role: 'Head of Sales',
    company: 'Logistics platform',
    avatar: avatarThree,
    metric: '2 renewals saved 80 days early',
  },
]

const VERIFIED = [
  ['68%', 'average reactivation on 90+ day cold threads'],
  ['90 days', 'from kickoff to a measured recovery report'],
  ['3 / month', 'new accounts we onboard, by design'],
  ['24h', 'human response time on every thread'],
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          tag="Operator notes"
          title="Trust is"
          stroke="earned in threads."
          note="Names changed, companies withheld. Quotes are anonymized operator feedback; portraits are illustrative. Screenshot-style reply is anonymized and reconstructed from a recovered thread."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {NOTES.map((note, index) => (
            <Reveal key={note.id} delay={index * 0.08} y={26} className="h-full">
              <figure className="group relative flex h-full flex-col border border-line bg-surface/60 p-5 shadow-[var(--card-shadow)] transition-all duration-500 border-glow hover:border-accent/30 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-muted">NOTE {note.id}</span>
                  <IconQuote className="h-5 w-5 text-accent/50 transition-colors group-hover:text-accent" />
                </div>

                <blockquote className="mt-5 flex-1 font-sans text-[14px] leading-relaxed text-ink">
                  “{note.quote}”
                </blockquote>

                <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-line">
                    <img src={note.avatar} alt="" className="h-full w-full object-cover" />
                  </span>
                  <figcaption className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold tracking-tight">{note.name}</p>
                    <p className="truncate font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                      {note.role} · {note.company}
                    </p>
                  </figcaption>
                </div>
                <p className="mt-3 font-mono text-[8px] tracking-[0.12em] text-accent2 uppercase">
                  {note.metric}
                </p>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-12">
          {/* screenshot-style reply */}
          <Reveal y={24} className="lg:col-span-7">
            <div className="relative h-full overflow-hidden border border-line bg-surface/70">
              <div className="flex items-center justify-between border-b border-line bg-surface2/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-400/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    inbox / recovered thread
                  </span>
                </div>
                <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[7px] tracking-[0.14em] text-emerald-600 uppercase dark:text-emerald-400">
                  214 days dormant
                </span>
              </div>

              <div className="space-y-1.5 border-b border-line px-4 py-3 font-mono text-[8px] tracking-[0.04em] text-muted sm:px-5">
                <p>
                  <span className="inline-block w-14 text-muted/70">FROM</span>
                  <span className="text-ink">alan@northbeam.io</span>
                </p>
                <p>
                  <span className="inline-block w-14 text-muted/70">SUBJECT</span>
                  <span className="text-ink">Re: the onboarding thread from March</span>
                </p>
              </div>

              <div className="px-4 py-5 sm:px-6">
                <p className="max-w-lg font-sans text-[14px] leading-relaxed text-ink">
                  “Actually — good timing. We’re reopening the budget for this in two weeks. Can you send a
                  couple of times this week?”
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-accent2 uppercase">
                    <IconCheck className="h-3 w-3" />
                    Re-engaged with one context-aware message
                  </span>
                  <span className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                    $38,400 pipeline restored
                  </span>
                </div>
              </div>

              <div className="border-t border-line px-4 py-3 sm:px-5">
                <p className="font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                  Anonymized operator reply · shared with permission
                </p>
              </div>
            </div>
          </Reveal>

          {/* verified panel */}
          <Reveal delay={0.1} y={24} className="lg:col-span-5">
            <div className="h-full border border-line bg-surface/60 p-5 shadow-[var(--card-shadow)] sm:p-6">
              <div className="flex items-center justify-between">
                <span className="sys-tag">What gets verified</span>
                <IconMail className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
                {VERIFIED.map(([value, label]) => (
                  <div key={label} className="bg-surface p-4">
                    <p className="font-display text-2xl leading-none font-semibold tracking-tight">{value}</p>
                    <p className="mt-1.5 font-mono text-[7px] leading-relaxed tracking-[0.08em] text-muted uppercase">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <ul className="mt-5 space-y-2.5">
                {[
                  'Threads logged and tied to a real conversation',
                  'Meetings booked into your calendar',
                  'CRM stages updated, owners routed',
                  'Recovered revenue visible before fees',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[12px] text-muted">
                    <IconCheck className="h-3 w-3 shrink-0 text-accent2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

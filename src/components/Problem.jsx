import Reveal from './ui/Reveal'
import SplitWords from './ui/SplitWords'
import Counter from './ui/Counter'
import Marquee from './ui/Marquee'
import { IconArrow } from './ui/Icons'

const LEAKS = [
  {
    value: 80,
    suffix: '%',
    title: 'of B2B deals go to the vendor buyers already favor',
    desc: 'The shortlist is often set before a rep joins the conversation. The pipeline you already own is your best route back in.',
  },
  {
    value: 42,
    suffix: 'h',
    title: 'average wait for a first B2B lead response',
    desc: 'By then the buyer has often already chosen. The thread you forgot is someone else’s customer.',
  },
  {
    value: 60,
    suffix: '%',
    title: 'of a rep’s week goes to non-selling work',
    desc: 'Admin, context hunting and re-reading threads crowd out the conversations that actually close.',
  },
  {
    value: 1.2,
    prefix: '$',
    suffix: 'T',
    decimals: 1,
    title: 'lost to poor communication every year',
    desc: 'A Grammarly/Harris Poll study estimates U.S. businesses lose up to $1.2T a year to ineffective communication — including unopened threads and forgotten follow-ups.',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* left */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="sys-tag">The silent leak</span>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-6 font-display text-[2.8rem] leading-[0.92] font-semibold tracking-tight uppercase sm:text-6xl xl:text-7xl">
                  <SplitWords words={['Your', 'pipeline']} delay={0.05} />
                  <br />
                  <SplitWords words={['is', 'a']} wordClassName="text-muted" delay={0.12} />{' '}
                  <SplitWords words={[{ text: 'graveyard.', className: 'text-stroke' }]} delay={0.18} />
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
                  You already paid to create these conversations. Ads, outbound, events, referrals —
                  real money. Then the thread went quiet, and nobody went back. That&apos;s not a lead
                  problem. That&apos;s a recovery problem.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <a
                  href="#services"
                  className="group mt-7 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-accent uppercase"
                >
                  <span className="link-slide">See how we dig them up</span>
                  <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </Reveal>

              <Reveal delay={0.4} y={18}>
                <div className="mt-10 max-w-sm border border-line bg-surface/70 p-5 backdrop-blur-sm">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase">The math</p>
                  <p className="mt-2 font-display text-2xl leading-tight font-semibold">
                    Every 1,000 dormant threads holds{' '}
                    <span className="text-accent">$18K–$120K</span> in recoverable pipeline.
                  </p>
                  <p className="mt-2.5 font-mono text-[9px] leading-relaxed tracking-[0.06em] text-muted">
                    Ranges vary by ACV and thread quality. Your audit measures the real number.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* right — leak ledger */}
          <div className="border-t border-line lg:col-span-7">
            {LEAKS.map((leak, i) => (
              <Reveal key={leak.title} delay={i * 0.08} y={22}>
                <div className="group grid grid-cols-[44px_1fr] gap-5 border-b border-line py-7 transition-colors duration-300 hover:bg-surface/50 sm:grid-cols-[64px_1fr] sm:gap-7">
                  <span className="pt-1 font-mono text-[10px] tracking-[0.2em] text-muted transition-colors group-hover:text-accent">
                    0{i + 1}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                      <span className="font-display text-5xl leading-none font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent sm:text-6xl">
                        <Counter
                          to={leak.value}
                          prefix={leak.prefix || ''}
                          suffix={leak.suffix}
                          decimals={leak.decimals || 0}
                        />
                      </span>
                      <span className="max-w-[300px] font-mono text-[10px] leading-relaxed tracking-[0.12em] text-ink uppercase">
                        {leak.title}
                      </span>
                    </div>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted">{leak.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.2} y={16}>
              <div className="pt-5">
                <p className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
                  Industry research · not promises
                </p>
                <p className="mt-2 max-w-lg font-mono text-[8px] leading-relaxed tracking-[0.06em] text-muted/80">
                  Sources:{' '}
                  <a
                    href="https://6sense.com/science-of-b2b/getting-to-yes-why-vendors-win-and-how-buying-groups-agree/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                  >
                    6sense 2025
                  </a>
                  {' · '}
                  <a
                    href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                  >
                    HBR 2011
                  </a>
                  {' · '}
                  <a
                    href="https://www.salesforce.com/resources/research-reports/state-of-sales/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                  >
                    Salesforce 2026
                  </a>
                  {' · '}
                  <a
                    href="https://martechseries.com/sales-marketing/sales-enablement/unified-communications/grammarly-and-harris-poll-research-estimates-u-s-businesses-lose-1-2-trillion-annually-to-poor-communication/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                  >
                    Grammarly / Harris Poll 2022
                  </a>
                  . Directional benchmarks; your audit measures the real number.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* outline marquee */}
      <div className="mt-20 border-y border-line py-5 lg:mt-24">
        <Marquee speed={58} gap="gap-0">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center">
              <span className="text-stroke px-8 font-display text-3xl font-semibold tracking-tight uppercase opacity-70 sm:text-5xl">
                You already paid for these leads
              </span>
              <span className="text-[9px] text-accent">◆</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import Reveal from './ui/Reveal'
import SplitWords from './ui/SplitWords'
import TypingText from './ui/TypingText'
import Counter from './ui/Counter'
import MagneticButton from './ui/MagneticButton'
import Marquee from './ui/Marquee'
import HeroConsole from './HeroConsole'
import HeroTorch from './HeroTorch'
import { IconArrow, IconCheck } from './ui/Icons'
import { CALENDLY_URL } from '../lib/site'

const PHRASES = [
  'dormant leads.',
  'cold conversations.',
  'stalled proposals.',
  'churned accounts.',
  'dead pipelines.',
]

const TICKER = [
  'Lead recovery',
  'Churn radar',
  'Multi-thread intelligence',
  'Global delivery',
  'Built for SaaS',
  'Agencies',
  'Local business',
  'Founder-led sales',
  'Signal detection',
  'CRM sync',
  '150+ connectors',
  'No new leads',
  'Live in 72h',
]

const STATS = [
  {
    value: <Counter to={2.4} decimals={1} prefix="$" suffix="M+" />,
    label: 'Revenue recovered',
    sub: 'client-verified, last 18 months',
  },
  {
    value: <Counter to={68} suffix="%" />,
    label: 'Reactivation rate',
    sub: 'on threads 90+ days cold',
  },
  {
    value: <Counter to={458} suffix="%" />,
    label: 'Close-rate lift',
    sub: 'on multi-threaded deals',
  },
  {
    value: (
      <>
        <Counter to={90} />d
      </>
    ),
    label: 'Churn warning',
    sub: 'before renewal conversations',
  },
]

const PARTICLES = [
  { left: '8%', top: '22%', size: 3, delay: '0s', duration: '8s' },
  { left: '18%', top: '68%', size: 2, delay: '1.4s', duration: '10s' },
  { left: '32%', top: '12%', size: 2, delay: '2.1s', duration: '9s' },
  { left: '46%', top: '78%', size: 3, delay: '0.6s', duration: '11s' },
  { left: '62%', top: '18%', size: 2, delay: '1.9s', duration: '8.5s' },
  { left: '74%', top: '62%', size: 2, delay: '0.3s', duration: '9.5s' },
  { left: '88%', top: '34%', size: 3, delay: '2.6s', duration: '12s' },
  { left: '94%', top: '72%', size: 2, delay: '1.1s', duration: '10.5s' },
]

export default function Hero() {
  const heroRef = useRef(null)

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden pt-[96px] lg:pt-[118px]"
    >
      {/* ── background ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grid-bg grid-fade absolute inset-0 opacity-80" />
        <div
          className="absolute top-[-24%] left-1/2 h-[640px] w-[900px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(ellipse at center, var(--glow), transparent 66%)' }}
        />
        <div
          className="absolute top-[16%] right-[-12%] h-[520px] w-[520px] rounded-full opacity-60 blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.16), transparent 70%)' }}
        />
        <div
          className="absolute h-[560px] w-[560px] rounded-full opacity-50 blur-[100px]"
          style={{
            left: '12%',
            top: '45%',
            background: 'radial-gradient(circle, rgba(124,108,255,0.14), transparent 70%)',
            animation: 'drift-a 18s ease-in-out infinite',
          }}
        />
        {/* torch follows the pointer */}
        <HeroTorch hostRef={heroRef} />
        <div className="spin-slower absolute top-[4%] right-[-260px] hidden h-[780px] w-[780px] rounded-full border border-dashed border-line2 opacity-50 lg:block" />
        <div className="spin-slow absolute top-[16%] right-[-140px] hidden h-[520px] w-[520px] rounded-full border border-line opacity-60 lg:block" />
        {PARTICLES.map((particle, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-accent/60"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animation: `floaty ${particle.duration} ease-in-out infinite`,
              animationDelay: particle.delay,
            }}
          />
        ))}
        <div className="noise absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-12 lg:gap-y-0">
          {/* ── headline block ── */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1} y={16} className="mb-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-4 pl-2 backdrop-blur-md sm:gap-3">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono text-[9px] tracking-[0.18em] text-ink uppercase">
                  Recovery OS — Online
                </span>
                <span className="hidden h-3 w-px bg-line2 sm:block" />
                <span className="hidden font-mono text-[9px] tracking-[0.14em] text-muted uppercase sm:inline">
                  150+ connectors
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.18} y={14} className="mb-4">
              <span className="sys-tag">Lead recovery — not lead generation</span>
            </Reveal>

            <h1 className="font-display text-[clamp(2.9rem,7.1vw,6.3rem)] leading-[0.9] font-semibold tracking-[-0.02em] uppercase">
              <SplitWords words={['We', 'resurrect']} delay={0.25} />
              <br />
              <SplitWords
                words={[
                  { text: 'Dead', className: 'text-stroke' },
                  { text: 'pipelines.', className: 'gradient-text' },
                ]}
                delay={0.42}
              />
            </h1>
          </div>

          {/* ── console ── */}
          <div className="min-w-0 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center lg:pl-4">
            <HeroConsole />
          </div>

          {/* ── body block ── */}
          <div className="lg:col-span-7 lg:row-start-2">
            {/* typing strip */}
            <Reveal delay={0.6} y={18}>
              <div className="flex flex-col gap-1.5 border-l-2 border-accent pl-4 sm:flex-row sm:items-baseline sm:gap-2">
                <span className="font-mono text-[10px] tracking-[0.16em] whitespace-nowrap text-muted uppercase">
                  Currently recovering:
                </span>
                <span className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  <TypingText phrases={PHRASES} />
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.7} y={20}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                Kreateyo doesn&apos;t sell you new leads. We reopen the conversations already sitting in
                your CRM — reading the thread, finding the reason to reply, and putting live revenue back
                in front of your closers.
              </p>
              <p className="mt-3 max-w-xl font-mono text-[9px] leading-relaxed tracking-[0.14em] text-ink uppercase">
                Built for B2B SaaS · agencies · local businesses · founder-led and sales teams · enterprise worldwide
              </p>
            </Reveal>

            <Reveal delay={0.8} y={22} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButton href={CALENDLY_URL} target="_blank">
                Book a discovery call
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton href="#pricing" variant="ghost">
                See pricing
                <span className="text-[9px] text-muted">↓</span>
              </MagneticButton>
            </Reveal>

            <Reveal delay={0.85} y={14}>
              <p className="mt-3 font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                30 minutes · free audit · no deck, no retainer pitch
              </p>
            </Reveal>

            <Reveal delay={0.9} y={16}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {['No new leads', 'No migration', 'Live in 72h'].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-muted uppercase"
                  >
                    <IconCheck className="h-3 w-3 text-accent2" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── stats ── */}
        <Reveal delay={0.15} y={26} className="mt-14">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 border-t border-line pt-7 pb-9 md:grid-cols-4 md:gap-x-0">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`group md:px-7 ${i !== 0 ? 'md:border-l md:border-line' : ''}`}
              >
                <p className="font-display text-4xl leading-none font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2.5 font-mono text-[9px] tracking-[0.16em] text-ink uppercase">{stat.label}</p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.08em] text-muted">{stat.sub}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ── ticker ── */}
      <div className="relative z-10 border-y border-line bg-surface/40 py-3.5 backdrop-blur-sm">
        <Marquee speed={46} gap="gap-0">
          {TICKER.map((item) => (
            <span key={item} className="flex items-center">
              <span className="ticker-item px-7">{item}</span>
              <span className="text-[7px] text-accent">◆</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

import Reveal from './ui/Reveal'
import SplitWords from './ui/SplitWords'
import MagneticButton from './ui/MagneticButton'
import { IconArrow, IconCheck } from './ui/Icons'
import { CALENDLY_URL } from '../lib/site'

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* animated backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div
          className="absolute top-1/2 left-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, var(--glow), transparent 65%)' }}
        />
        <div className="spin-slower absolute top-[-40%] left-[-10%] h-[560px] w-[560px] rounded-full border border-dashed border-accent/20" />
        <div className="spin-slow absolute right-[-14%] bottom-[-45%] h-[620px] w-[620px] rounded-full border border-line2 opacity-50" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-5 py-24 text-center sm:px-8 lg:px-12 lg:py-36">
        <Reveal y={14}>
          <span className="sys-tag">Start the recovery</span>
        </Reveal>

        <Reveal delay={0.1} y={24}>
          <h2 className="mt-7 max-w-5xl font-display text-[clamp(2.6rem,6.7vw,6.4rem)] leading-[0.9] font-semibold tracking-tight uppercase">
            <SplitWords
              words={['Your', 'next', { text: '$2.4M', className: 'gradient-text' }]}
              delay={0.08}
            />
            <br />
            <SplitWords
              words={[
                { text: 'is', className: 'text-stroke' },
                { text: 'already', className: 'text-stroke' },
                { text: 'in', className: 'text-stroke' },
                { text: 'your', className: 'text-stroke' },
                { text: 'CRM.', className: 'text-stroke' },
              ]}
              delay={0.2}
            />
          </h2>
        </Reveal>

        <Reveal delay={0.2} y={18}>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
            Book a 30-minute discovery call. We&apos;ll read your pipeline, score what&apos;s recoverable,
            and show you the exact conversations worth reopening — before you pay a cent.
          </p>
        </Reveal>

        <Reveal delay={0.3} y={18} className="mt-9">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton href={CALENDLY_URL} target="_blank">
              Book a discovery call
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#pricing" variant="ghost">
              See pricing
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.4} y={14}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {['Free audit', 'No new leads', '3 accounts / month'].map((item) => (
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
    </section>
  )
}

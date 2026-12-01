import { useEffect, useState } from 'react'
import Reveal from './ui/Reveal'
import { IconArrow, IconClock } from './ui/Icons'
import { CALENDLY_URL } from '../lib/site'

const getTimeLeft = () => {
  const now = new Date()
  const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
  const diff = Math.max(0, target.getTime() - now.getTime())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function December() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative overflow-hidden border-b border-line py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div
          className="absolute top-1/2 left-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[110px]"
          style={{ background: 'radial-gradient(ellipse, var(--glow), transparent 65%)' }}
        />
        <div className="noise absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal y={16}>
              <span className="sys-tag">The December window</span>
            </Reveal>
            <Reveal delay={0.08} y={22}>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[0.98] font-semibold tracking-tight uppercase sm:text-4xl lg:text-5xl">
                “Let’s revisit in January” is how December deals die.
              </h2>
            </Reveal>
            <Reveal delay={0.16} y={18}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
                Champions go quiet. Budgets freeze. Procurement stalls. By the time Q1 unlocks, the thread
                is cold and your competitor is already in the room. The cheapest recovery window of the
                year is the one that closes in the next few weeks.
              </p>
            </Reveal>
            <Reveal delay={0.24} y={16}>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {['Year-end budget flush', 'Champion handoffs', 'Procurement queues', 'Q1 re-entry'].map(
                  (item) => (
                    <span
                      key={item}
                      className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-muted uppercase"
                    >
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {item}
                    </span>
                  )
                )}
              </div>
            </Reveal>
            <Reveal delay={0.3} y={16}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand px-6 py-3.5 font-sans text-[12px] font-semibold text-white shadow-[0_10px_40px_-12px_var(--glow)] transition-shadow hover:shadow-[0_16px_50px_-10px_var(--glow)]"
                >
                  Book a discovery call
                  <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#pricing"
                  className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent"
                >
                  <span className="link-slide">See pricing — $600 / $800</span>
                  <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* countdown */}
          <Reveal delay={0.15} y={24} className="lg:col-span-5">
            <div className="border-glow-on border border-line bg-surface/70 p-6 shadow-[var(--card-shadow)] backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
                  Until Q1 budgets reset
                </span>
                <IconClock className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-5 grid grid-cols-4 gap-2">
                {[
                  ['Days', time.days],
                  ['Hrs', pad(time.hours)],
                  ['Min', pad(time.minutes)],
                  ['Sec', pad(time.seconds)],
                ].map(([label, value]) => (
                  <div key={label} className="border border-line bg-paper/60 px-2 py-3 text-center">
                    <p className="font-display text-2xl leading-none font-semibold tabular-nums sm:text-3xl">
                      {value}
                    </p>
                    <p className="mt-1.5 font-mono text-[7px] tracking-[0.18em] text-muted uppercase">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-mono text-[9px] leading-relaxed tracking-[0.08em] text-muted uppercase">
                <span className="text-accent">◆</span> Every conversation that goes quiet now compounds into
                a dead thread by next quarter. We onboard a small number of accounts at a time.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

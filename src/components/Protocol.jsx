import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Reveal from './ui/Reveal'
import SplitWords from './ui/SplitWords'
import { IconArrow, IconCheck, IconClock, IconShield, IconLayers } from './ui/Icons'

const STEPS = [
  {
    id: '01',
    title: 'Forensics',
    desc: 'We export and read every thread from the last 24 months — email, CRM notes, proposals, call summaries. No sampling.',
    chips: ['24 months', 'email + CRM', 'no sampling'],
  },
  {
    id: '02',
    title: 'Signal scan',
    desc: 'Each thread is scored on intent decay, timing triggers, buyer changes and the objection that ended it.',
    chips: ['intent decay', 'timing triggers', 'buyer changes'],
  },
  {
    id: '03',
    title: 'Re-entry',
    desc: 'A message that references the real conversation and gives a real reason to reply now. In your voice, from your inbox.',
    chips: ['your voice', 'thread-aware', 'no templates'],
  },
  {
    id: '04',
    title: 'Objection layer',
    desc: 'Replies are trained on your pricing, proof and reframes. The moment it should not answer alone, it escalates to a human.',
    chips: ['your playbook', 'human escalation'],
  },
  {
    id: '05',
    title: 'Handoff',
    desc: 'Warm replies, full context and next steps are written back into your CRM. Your closers just close.',
    chips: ['CRM write-back', 'owner routing'],
  },
]

const PRINCIPLES = [
  {
    icon: IconLayers,
    title: 'Your voice, not slop',
    desc: 'Every sequence is trained on your actual threads and offers. If it sounds like a robot, it never sends.',
  },
  {
    icon: IconShield,
    title: 'Approval before autonomy',
    desc: 'You see every message until you decide otherwise. Autopilot is earned, never assumed.',
  },
  {
    icon: IconClock,
    title: 'Measured, not promised',
    desc: 'Recovered revenue is tracked per thread and reported weekly. No vanity metrics.',
  },
]

export default function Protocol() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] })
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })

  return (
    <section id="protocol" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* sticky heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="sys-tag">The protocol</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-6 font-display text-[2.8rem] leading-[0.92] font-semibold tracking-tight uppercase sm:text-6xl xl:text-7xl">
                  <SplitWords words={['How', 'the']} delay={0.05} />
                  <br />
                  <SplitWords words={['machine']} delay={0.14} />{' '}
                  <SplitWords words={[{ text: 'works.', className: 'text-stroke' }]} delay={0.2} />
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
                  No black box. Five stages, each one inspectable. You watch the recovery engine work
                  your pipeline — and approve what leaves your inbox.
                </p>
              </Reveal>
              <Reveal delay={0.3} y={16}>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {['48–72h deploy', 'Zero migration', 'Approve every send'].map((chip) => (
                    <span
                      key={chip}
                      className="flex items-center gap-1.5 border border-line bg-surface/70 px-3 py-1.5 font-mono text-[8px] tracking-[0.14em] text-muted uppercase"
                    >
                      <IconCheck className="h-3 w-3 text-accent2" />
                      {chip}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.4} y={14}>
                <a
                  href="#contact-us"
                  className="group mt-9 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase"
                >
                  <span className="link-slide">Start with the audit</span>
                  <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* timeline */}
          <div ref={ref} className="relative lg:col-span-7">
            <div className="absolute top-2 bottom-2 left-[15px] w-px bg-line sm:left-[19px]" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-gradient-to-b from-accent via-accent-bright to-accent2 sm:left-[19px]"
            />

            <div className="space-y-0">
              {STEPS.map((step, i) => (
                <Reveal key={step.id} delay={i * 0.05} y={24} amount={0.25}>
                  <div className="group relative grid grid-cols-[32px_1fr] gap-5 border-b border-line py-8 sm:grid-cols-[40px_1fr] sm:gap-7">
                    <div className="relative flex justify-center pt-1">
                      <span className="relative z-10 flex h-[9px] w-[9px] items-center justify-center rounded-full border border-accent bg-paper transition-all duration-300 group-hover:scale-125 group-hover:bg-accent">
                        <span className="h-[3px] w-[3px] rounded-full bg-accent transition-colors group-hover:bg-paper" />
                      </span>
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl leading-none font-semibold tracking-tight uppercase transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                          {step.title}
                        </h3>
                        <span className="font-mono text-[9px] tracking-[0.2em] text-muted">{step.id}</span>
                      </div>
                      <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-muted">{step.desc}</p>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                        {step.chips.map((chip) => (
                          <span
                            key={chip}
                            className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase before:mr-1.5 before:text-accent2 before:content-['·']"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* principles */}
        <div className="mt-20 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
          {PRINCIPLES.map((principle, i) => {
            const Icon = principle.icon
            return (
              <Reveal key={principle.title} delay={i * 0.08} y={18} className="h-full">
                <div className="group h-full bg-surface p-6 transition-colors duration-300 hover:bg-surface2/60 sm:p-7">
                  <Icon className="h-5 w-5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <h4 className="mt-4 font-display text-lg font-semibold tracking-tight uppercase">
                    {principle.title}
                  </h4>
                  <p className="mt-2 font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                    {principle.desc}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

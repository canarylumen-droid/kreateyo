import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SplitWords from './ui/SplitWords'
import { IconArrow, IconMail } from './ui/Icons'
import { CALENDLY_URL, CONTACT_EMAIL } from '../lib/site'
import { buildDirectMailto } from '../lib/emailDrafts'

const FAQS = [
  {
    q: 'Do you work globally?',
    a: 'Yes. Kreateyo is a global, remote-first revenue recovery agency. We work with B2B teams across the Americas, EMEA, Africa and APAC, scheduling messages in the recipient’s working hours. We also have dedicated pages for Nigeria, South Africa and Africa.',
  },
  {
    q: 'Is this lead generation?',
    a: 'No. We never sell you new leads. Every dollar we recover comes from conversations, trials, proposals and customers already in your systems. Your ad spend is untouched.',
  },
  {
    q: 'What does the recovery audit include?',
    a: 'Thread forensics on up to 25,000 records, intent and risk scoring, three sample re-entry sequences written in your voice, and a projected recoverable-revenue number. It is a 30-minute walkthrough with no obligation.',
  },
  {
    q: 'Do we have to migrate CRMs?',
    a: 'No. We connect read/write to 150+ tools — CRM, email, calendar, billing and data. Nothing moves. Kreateyo sits beside your stack and writes back into it.',
  },
  {
    q: 'How fast can we be live?',
    a: '48–72 hours after access and playbook approval. First recovered replies typically land inside week one.',
  },
  {
    q: 'What does it cost?',
    a: 'Engagements are $600/month for the 90-day Recovery Sprint or $800/month for the full Recovery OS, plus a performance fee on recovered revenue we can trace and you can verify. The audit and discovery call are free. The performance rate is agreed in writing after the audit — and if there is nothing worth recovering, we tell you and you owe nothing.',
  },
  {
    q: 'Who writes the messages?',
    a: 'Your thread history, offers and objections train the voice. Every send is approved until you deliberately enable autopilot. If it does not sound like you, it does not leave.',
  },
  {
    q: 'What if a lead is truly dead?',
    a: 'We suppress it. Opt-outs, cadence rules and dead-list hygiene are enforced. We recover revenue — we do not resurrect spam.',
  },
  {
    q: 'Is our data safe?',
    a: 'Encrypted in transit and at rest, least-privilege access, DPA available on request, and access can be revoked at any time.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const directEmail = buildDirectMailto()

  return (
    <section id="faq" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="sys-tag">Edge cases</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-6 font-display text-[2.8rem] leading-[0.92] font-semibold tracking-tight uppercase sm:text-6xl xl:text-7xl">
                  <SplitWords words={['Questions,']} delay={0.05} />
                  <br />
                  <SplitWords words={[{ text: 'answered.', className: 'text-stroke' }]} delay={0.15} />
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                  The things every operator asks before letting an AI touch their pipeline.
                </p>
              </Reveal>
              <Reveal delay={0.3} y={16}>
                <div className="mt-8 max-w-sm border border-line bg-surface/70 p-5 shadow-[var(--card-shadow)]">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">Still uncertain?</p>
                  <a
                    href={directEmail}
                    className="group mt-3 flex items-center gap-3 font-display text-lg font-semibold tracking-tight transition-colors hover:text-accent"
                  >
                    <IconMail className="h-4 w-4 text-accent" />
                    {CONTACT_EMAIL}
                  </a>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group mt-3 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-accent uppercase"
                  >
                    <span className="link-slide">Book a discovery call</span>
                    <IconArrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </a>
                  <p className="mt-2 font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                    Replies under 24 hours, human-written
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {FAQS.map((faq, i) => {
                const isOpen = open === i
                return (
                  <Reveal key={faq.q} delay={Math.min(i * 0.05, 0.25)} y={16} amount={0.3}>
                    <div className="border-b border-line">
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="group flex w-full items-start gap-4 py-5 text-left transition-colors sm:gap-6 sm:py-6"
                        aria-expanded={isOpen}
                      >
                        <span className="mt-1 font-mono text-[9px] tracking-[0.2em] text-muted transition-colors group-hover:text-accent">
                          0{i + 1}
                        </span>
                        <span
                          className={`flex-1 font-display text-lg leading-snug font-semibold tracking-tight transition-colors duration-300 sm:text-xl ${
                            isOpen ? 'text-accent' : 'text-ink group-hover:text-accent'
                          }`}
                        >
                          {faq.q}
                        </span>
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 border-accent bg-accent text-white'
                              : 'border-line2 text-muted group-hover:border-accent group-hover:text-accent'
                          }`}
                        >
                          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 1.5v9M1.5 6h9" strokeLinecap="round" />
                          </svg>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-2xl pr-8 pb-6 pl-8 font-mono text-[11px] leading-relaxed tracking-[0.02em] text-muted sm:pl-10">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

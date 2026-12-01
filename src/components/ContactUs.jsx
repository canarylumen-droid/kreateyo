import { useState } from 'react'
import toast from 'react-hot-toast'
import Reveal from './ui/Reveal'
import SplitWords from './ui/SplitWords'
import MagneticButton from './ui/MagneticButton'
import {
  IconArrow,
  IconCheck,
  IconChart,
  IconMail,
  IconRadar,
  IconScan,
  IconShield,
  IconSpark,
} from './ui/Icons'
import { CALENDLY_URL, CONTACT_EMAIL, SITE_URL } from '../lib/site'
import { submitLead } from '../lib/forms'
import { buildDirectMailto } from '../lib/emailDrafts'
import { validateEmail } from '../lib/emailValidation'
import { saveLastEmail } from '../lib/waitlist'

const AUDIT = [
  { icon: IconScan, label: '25,000-record thread scan' },
  { icon: IconRadar, label: 'Intent + churn-risk scoring' },
  { icon: IconSpark, label: '3 re-entry samples in your voice' },
  { icon: IconChart, label: 'Recoverable-revenue projection' },
]

const EMPTY = { name: '', email: '', company: '', revenue: '', plan: '', timeline: '', message: '' }

export default function ContactUs() {
  const [formData, setFormData] = useState(EMPTY)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fallback, setFallback] = useState(null)
  const [emailError, setEmailError] = useState('')
  const directEmail = buildDirectMailto()

  const handleChange = (e) => {
    setFallback(null)
    if (e.target.name === 'email') setEmailError('')
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setFallback(null)
    setEmailError('')

    const check = await validateEmail(formData.email)
    if (!check.ok) {
      const message =
        check.reason === 'domain'
          ? 'That email domain cannot receive mail. Check the spelling.'
          : 'Enter a valid email address.'
      setEmailError(message)
      setFallback(null)
      toast.error(message)
      setIsSubmitting(false)
      return
    }
    saveLastEmail(check.email)

    const result = await submitLead({
      subject: `Recovery audit request — ${formData.company || formData.name || 'website lead'} — ${formData.revenue || 'revenue to confirm'}`,
      fields: {
        name: formData.name,
        email: check.email,
        company: formData.company,
        revenue: formData.revenue,
        plan: formData.plan,
        timeline: formData.timeline,
        message: formData.message,
        source: 'Contact form',
        page: `${SITE_URL}/#contact-us`,
      },
    })

    if (result.ok) {
      toast.success('Received. We’ll come back with your recovery numbers within 24 hours.', {
        duration: 6000,
      })
      setFormData(EMPTY)
    } else {
      setFallback(result.mailto)
      toast('Opening your email app so you can send this directly to the team.', {
        icon: '✉️',
        duration: 6000,
      })
      setTimeout(() => {
        window.location.href = result.mailto
      }, 900)
    }

    setIsSubmitting(false)
  }

  return (
    <section id="contact-us" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div
          className="absolute bottom-[-30%] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-50 blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, var(--glow), transparent 65%)' }}
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* header */}
        <Reveal>
          <span className="sys-tag">Start here</span>
        </Reveal>
        <div className="mt-6 flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
          <div>
            <Reveal delay={0.05}>
              <h2 className="font-display text-[2.8rem] leading-[0.9] font-semibold tracking-tight uppercase sm:text-6xl xl:text-[5.6rem]">
                <SplitWords words={['Find', 'the', 'money']} delay={0.05} />
                <br />
                <SplitWords
                  words={[{ text: 'you', className: 'text-stroke' }, { text: 'left', className: 'text-stroke' }, { text: 'behind.', className: 'text-stroke' }]}
                  delay={0.16}
                />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="max-w-sm lg:text-right">
            <p className="text-[15px] leading-relaxed text-muted">
              Tell us where the pipeline lives. We&apos;ll read the threads, score the recoverable
              revenue, and walk you through it — no deck, no retainer pitch.
            </p>
            <p className="mt-3 font-mono text-[9px] tracking-[0.16em] text-accent uppercase">
              Free audit · $600 / $800 + performance
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* audit panel */}
          <Reveal y={24} className="lg:col-span-5">
            <div className="border-glow border border-line bg-surface/70 p-6 shadow-[var(--card-shadow)] backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase">
                  What the audit covers
                </p>
                <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[7px] tracking-[0.14em] text-emerald-600 uppercase dark:text-emerald-400">
                  Free
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {AUDIT.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.label} className="group flex items-center gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-paper text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/5">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm text-ink">{item.label}</span>
                      <IconCheck className="ml-auto h-3.5 w-3.5 text-accent2 opacity-70" />
                    </li>
                  )
                })}
              </ul>

              <div className="my-6 h-px bg-line" />

              <p className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase">Direct line</p>
              <a
                href={directEmail}
                className="group mt-3 flex items-center gap-3 transition-colors hover:text-accent"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-paper">
                  <IconMail className="h-4 w-4 text-accent" />
                </span>
                <span className="font-display text-lg font-semibold tracking-tight">{CONTACT_EMAIL}</span>
                <IconArrow className="ml-auto h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
              </a>

              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="group mt-3 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-accent uppercase"
              >
                <span className="link-slide">Prefer to talk? Book a discovery call</span>
                <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="mt-6 flex flex-wrap gap-2">
                {['NDA-friendly', 'No obligation', 'Human reply'].map((chip) => (
                  <span
                    key={chip}
                    className="flex items-center gap-1.5 border border-line px-2.5 py-1 font-mono text-[7px] tracking-[0.14em] text-muted uppercase"
                  >
                    <IconShield className="h-2.5 w-2.5 text-accent2" />
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-6 border border-line bg-paper/60 p-4">
                <p className="font-mono text-[8px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                  <span className="text-accent">◆</span> We don&apos;t ask for ad accounts, lists or
                  revenue you don&apos;t already own. Read-only access until you approve writes.
                </p>
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal y={24} delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Full name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Work email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className="field"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'email-error' : undefined}
                  />
                  {emailError && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-1.5 font-mono text-[8px] leading-relaxed tracking-[0.06em] text-red-600 dark:text-red-400"
                    >
                      {emailError}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="company" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="revenue" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Revenue / pipeline
                  </label>
                  <input
                    id="revenue"
                    type="text"
                    name="revenue"
                    autoComplete="off"
                    value={formData.revenue}
                    onChange={handleChange}
                    maxLength={120}
                    placeholder="Describe it in your own words — range, pipeline size, whatever helps."
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="plan" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Plan interest
                  </label>
                  <select
                    id="plan"
                    name="plan"
                    value={formData.plan}
                    onChange={handleChange}
                    className="field"
                  >
                    <option value="">Not sure yet</option>
                    <option value="Free audit">Free audit</option>
                    <option value="Recovery Sprint — $600/mo">Recovery Sprint — $600/mo</option>
                    <option value="Recovery OS — $800/mo">Recovery OS — $800/mo</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="timeline" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="field"
                  >
                    <option value="">Exploring</option>
                    <option value="ASAP">ASAP</option>
                    <option value="This quarter">This quarter</option>
                    <option value="Next quarter">Next quarter</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Where is the pipeline hiding?
                </label>
                <textarea
                  id="message"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How many dormant leads, trials or accounts? What CRM do you run? What does your follow-up look like today?"
                  className="field resize-none"
                />
              </div>

              <MagneticButton type="submit" disabled={isSubmitting} className="w-full py-4">
                {isSubmitting ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Scoring your pipeline…
                  </>
                ) : (
                  <>
                    Get your revenue recovery analysis
                    <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </MagneticButton>

              <p className="font-mono text-[8px] leading-relaxed tracking-[0.1em] text-muted uppercase">
                By submitting, you agree to be contacted about your audit. No lists, no spam — ever.
              </p>

              {fallback && (
                <div className="border border-amber-500/30 bg-amber-500/[0.06] p-4">
                  <p className="font-mono text-[9px] leading-relaxed tracking-[0.06em] text-muted uppercase">
                    Email app didn’t open? Send the same request directly — everything is pre-filled.
                  </p>
                  <a
                    href={fallback}
                    className="mt-2 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-accent uppercase"
                  >
                    <span className="link-slide">Email the team</span>
                    <IconArrow className="h-3 w-3" />
                  </a>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

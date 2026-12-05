import { useState } from 'react'
import toast from 'react-hot-toast'
import Reveal from './ui/Reveal'
import KreateyoLogo from './ui/KreateyoLogo'
import { IconArrow, IconCheck, IconMail } from './ui/Icons'
import { CALENDLY_URL, CONTACT_EMAIL } from '../lib/site'
import { buildDirectMailto } from '../lib/emailDrafts'
import { submitLead } from '../lib/forms'
import { validateEmail } from '../lib/emailValidation'
import { saveWaitlistEntry } from '../lib/waitlist'

const COLUMNS = [
  {
    title: 'System',
    links: [
      { label: 'Revenue recovery services', href: '/services/revenue-recovery/' },
      { label: 'AI lead recovery agency', href: '/ai-lead-recovery-agency/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'Lead recovery', href: '#services' },
      { label: 'Churn prevention', href: '#services' },
      { label: 'Integrations', href: '#integrations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Kreateyo', href: '/about/' },
      { label: 'For agencies', href: '/agencies/' },
      { label: 'For B2B SaaS', href: '/b2b-saas/' },
      { label: 'For sales teams', href: '/sales-teams/' },
      { label: 'Best recovery agencies', href: '/best-revenue-recovery-agencies/' },
      { label: 'How to choose an agency', href: '/guides/how-to-choose-a-revenue-recovery-agency/' },
      { label: 'Compare alternatives', href: '/compare/' },
      { label: 'Kynox AI category note', href: '/compare/kynox-ai/' },
      { label: 'Results', href: '#our-work' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'FAQ page', href: '/faq/' },
    ],
  },
  {
    title: 'Start',
    links: [
      { label: 'Book a discovery call', href: CALENDLY_URL, external: true },
      { label: 'Waitlist', href: '#waitlist' },
      { label: 'Contact', href: '#contact-us' },
      { label: 'Email us', href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
]

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/kreateyo',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4v16h-4V8Zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-8.5c0-2.03-.04-4.64-2.83-4.64-2.83 0-3.27 2.2-3.27 4.5V24h-4V8Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/kreateyo',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M18.24 2H21.5l-7.1 8.1L22.8 22h-6.5l-5.1-6.7L5.4 22H2.1l7.6-8.7L1.5 2h6.7l4.6 6.1L18.24 2Zm-1.14 18h1.8L7.02 3.9H5.1L17.1 20Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/kreateyo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@kreateyo',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C23.5 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
      </svg>
    ),
  },
]

const EMPTY_FORM = { email: '' }

export default function Footer() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [joined, setJoined] = useState(null)
  const [emailError, setEmailError] = useState('')
  const directEmail = buildDirectMailto()
  const columns = COLUMNS.map((column) => ({
    ...column,
    links: column.links.map((link) =>
      link.label === 'Email us' ? { ...link, href: directEmail } : link,
    ),
  }))

  const onWaitlist = async (event) => {
    event.preventDefault()
    const email = form.email.trim()
    if (!email) return

    setSubmitting(true)
    setEmailError('')
    const check = await validateEmail(email)
    if (!check.ok) {
      const message =
        check.reason === 'domain'
          ? 'That email domain cannot receive mail. Check the spelling.'
          : 'Enter a valid email address.'
      setEmailError(message)
      toast.error(message)
      setSubmitting(false)
      return
    }

    const { saved } = saveWaitlistEntry(check.email)
    setJoined({ email: check.email, saved, delivered: null, mailto: null })
    setForm(EMPTY_FORM)
    setSubmitting(false)
    toast.success(saved ? 'You’re on the waitlist.' : 'You’re already on the list.', {
      id: 'waitlist',
      duration: 5000,
    })

    const result = await submitLead({
      subject: 'Kreateyo waitlist — new entry',
      template: 'waitlist',
      fields: {
        name: 'Waitlist entry',
        email: check.email,
        source: 'Waitlist',
        message: 'Please add me to the recovery waitlist.',
      },
    })

    setJoined({
      email: check.email,
      saved,
      delivered: result.ok,
      mailto: result.mailto || null,
    })

    if (!result.ok) {
      toast('Saved your spot. Opening an email draft so we can confirm it.', {
        id: 'waitlist',
        icon: '✉️',
        duration: 6000,
      })
      setTimeout(() => {
        window.location.href = result.mailto
      }, 900)
    }
  }

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-line bg-surface/40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* waitlist strip */}
        <div
          id="waitlist"
          className="flex scroll-mt-24 flex-col gap-6 border-b border-line py-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <Reveal y={14}>
            <p className="font-mono text-[9px] tracking-[0.2em] text-accent uppercase">Recovery waitlist</p>
            <p className="mt-2 max-w-md font-display text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              Join the recovery waitlist.
            </p>
            <p className="mt-2 max-w-md font-mono text-[9px] leading-relaxed tracking-[0.08em] text-muted uppercase">
              Leave your email. We’ll reach out when a recovery slot opens — one email, no digest, no spam.
            </p>
          </Reveal>

          <Reveal y={14} delay={0.1} className="w-full max-w-md">
            {joined ? (
              <div className="border border-emerald-500/25 bg-emerald-500/[0.06] p-5" aria-live="polite">
                <p className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  {joined.saved === false ? 'You’re already on the list.' : 'You’re on the list.'}
                </p>
                <p className="mt-2 font-mono text-[9px] leading-relaxed tracking-[0.06em] text-muted uppercase">
                  {joined.delivered === null
                    ? `Saving your spot for ${joined.email}…`
                    : joined.delivered
                      ? `Saved for ${joined.email}. We’ll reach out when a slot opens. Want to skip the queue?`
                      : `Your spot is saved on this device for ${joined.email}. Send the pre-filled email so we can confirm it.`}
                </p>
                {joined.delivered === false && joined.mailto && (
                  <a
                    href={joined.mailto}
                    className="mt-3 flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-accent uppercase"
                  >
                    <span className="link-slide">Send the waitlist email</span>
                    <IconArrow className="h-3 w-3" />
                  </a>
                )}
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-3 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-accent uppercase"
                >
                  <span className="link-slide">Book a discovery call</span>
                  <IconArrow className="h-3 w-3" />
                </a>
              </div>
            ) : (
              <div>
                <form onSubmit={onWaitlist} className="flex gap-2">
                  <label htmlFor="waitlist-email" className="sr-only">
                    Work email
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => {
                      setEmailError('')
                      setForm({ email: event.target.value })
                    }}
                    maxLength={254}
                    placeholder="you@company.com"
                    className="field min-w-0 flex-1"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'waitlist-email-error' : undefined}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-5 font-sans text-[11px] font-semibold tracking-[0.01em] text-white transition-opacity disabled:opacity-60"
                  >
                    {submitting ? 'Joining…' : 'Join waitlist'}
                    <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
                {emailError && (
                  <p
                    id="waitlist-email-error"
                    role="alert"
                    className="mt-2 font-mono text-[8px] leading-relaxed tracking-[0.06em] text-red-600 dark:text-red-400"
                  >
                    {emailError}
                  </p>
                )}
              </div>
            )}
            {!joined && (
              <p className="mt-2 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
                By joining you agree to our{' '}
                <a href="#/privacy" className="text-accent hover:underline">
                  privacy policy
                </a>
                . Unsubscribe anytime.
              </p>
            )}
          </Reveal>
        </div>

        {/* columns */}
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <Reveal y={16} className="lg:col-span-5">
            <KreateyoLogo className="h-8" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Kreateyo is a revenue intelligence agency. We don’t generate leads — we resurrect the
              conversations, customers and pipeline you already paid for.
            </p>
            <a
              href={directEmail}
              className="group mt-6 inline-flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] text-ink uppercase transition-colors hover:text-accent"
            >
              <IconMail className="h-3.5 w-3.5 text-accent" />
              {CONTACT_EMAIL}
              <IconArrow className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
            </a>

            <div className="mt-5">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line2 px-4 py-2.5 font-mono text-[9px] tracking-[0.14em] uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Book a discovery call
                <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <p className="mt-5 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-muted uppercase">
              From $600/month · $800 full OS + performance · no new leads
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[8px] tracking-[0.1em] uppercase">
              <span className="text-muted">Serving</span>
              <a href="/global/" className="text-accent transition-opacity hover:opacity-70">
                Global
              </a>
              <a href="/locations/nigeria/" className="text-accent transition-opacity hover:opacity-70">
                Nigeria
              </a>
              <a href="/locations/south-africa/" className="text-accent transition-opacity hover:opacity-70">
                South Africa
              </a>
              <a href="/locations/africa/" className="text-accent transition-opacity hover:opacity-70">
                Africa
              </a>
            </div>
          </Reveal>

          {columns.map((column, i) => (
            <Reveal key={column.title} delay={0.08 * (i + 1)} y={16} className="lg:col-span-2 last:lg:col-span-3">
              <p className="font-mono text-[8px] tracking-[0.22em] text-muted uppercase">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer noopener' : undefined}
                      className="group inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
                    >
                      <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* giant wordmark */}
        <div className="group relative select-none overflow-hidden border-t border-line pt-8 pb-2">
          <div className="relative">
            <span className="text-stroke block font-display text-[clamp(3.4rem,13.5vw,12.5rem)] leading-[0.8] font-semibold tracking-[-0.03em] uppercase opacity-80">
              Kreateyo.
            </span>
            <span className="gradient-text pointer-events-none absolute inset-0 block font-display text-[clamp(3.4rem,13.5vw,12.5rem)] leading-[0.8] font-semibold tracking-[-0.03em] uppercase opacity-0 transition-opacity duration-700 group-hover:opacity-100">
              Kreateyo.
            </span>
          </div>
        </div>

        {/* bottom */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
            © 2026 Kreateyo · Revenue intelligence agency
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {[
              ['Privacy', '#/privacy'],
              ['Terms', '#/terms'],
              ['Security', '#/security'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-[9px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-ink"
              >
                {label}
              </a>
            ))}
            <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

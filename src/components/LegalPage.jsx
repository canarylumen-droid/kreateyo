import { useEffect } from 'react'
import KreateyoLogo from './ui/KreateyoLogo'
import ThemeToggleBtn from './ThemeToggleBtn'
import { IconArrow } from './ui/Icons'
import { CALENDLY_URL, CONTACT_EMAIL } from '../lib/site'

const PAGES = {
  privacy: {
    tag: 'Legal / privacy',
    title: 'Privacy, in plain English.',
    intro:
      'Kreateyo handles two kinds of data: what you send us to get a recovery audit, and what we read from your pipeline once you engage us. We keep both minimal, secure and yours.',
    updated: '1 December 2026',
    sections: [
      {
        heading: 'The short version',
        body: [
          'We collect what you submit through our forms, the device details attached to a waitlist entry, and the business data you give us access to during an engagement.',
          'We do not sell data, run ad pixels, or use your conversations to train public models. You can ask us to delete your data at any time.',
        ],
      },
      {
        heading: 'What we collect',
        body: [
          'Contact and audit requests: name, work email, company, annual revenue band, plan interest, timeline and the message you send us.',
          'Waitlist entries: your email plus device and context metadata — device type, browser, operating system, screen size, timezone, referrer, page and timestamp.',
          'Preferences: your theme choice and cookie consent value, stored locally in your browser.',
          'Engagement data: email threads, CRM records, call summaries, proposals and related business context you authorise us to read.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'To answer your request, run the recovery audit, scope an engagement, send waitlist updates, and deliver the services you ask for.',
          'To operate and improve the recovery system, verify recovered revenue and produce the weekly recovery report.',
          'To meet legal, tax and security obligations. We do not use your data for third-party advertising.',
        ],
      },
      {
        heading: 'Cookies & local storage',
        body: [
          'This site uses local storage for four things: remembering your light or dark theme, storing your cookie choice, saving a waitlist entry so you do not have to submit it twice, and remembering the last email you entered so a pre-filled email draft can open with it.',
          'There are no advertising pixels or third-party analytics scripts on this site. If that changes, it will be opt-in and this page will be updated first.',
        ],
      },
      {
        heading: 'Device data on the waitlist',
        body: [
          'When you join the waitlist, we attach device metadata to the entry so we can prioritise support, detect abuse and understand which environments our users work in.',
          'It is stored in your browser and sent to our form processor or lead database together with your email. You can ask us to remove it with your waitlist entry.',
        ],
      },
      {
        heading: 'Who processes data for us',
        body: [
          'Form delivery: FormSubmit or Web3Forms (AJAX form services) as fallbacks. Lead database: Neon PostgreSQL, accessed through our Vercel serverless function. Email: our business email provider. Hosting and infrastructure: Vercel and our static host. Enrichment and AI providers only where needed to deliver an engagement (for example Apollo, Clay, Clearbit, OpenAI or Anthropic).',
          'Each processor is bound by contract to use data only for the service we request. We do not sell or rent personal data.',
        ],
      },
      {
        heading: 'Retention',
        body: [
          'Waitlist entries are kept until you withdraw or 24 months pass without engagement. Audit requests are kept for 12 months. Engagement records are kept for the life of the engagement plus the period required for tax, legal and security purposes.',
          'When retention ends, data is deleted or irreversibly anonymised.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can request access, correction, deletion, restriction, portability, or object to processing. Where consent is the basis, you can withdraw it at any time.',
          'Email team@kreateyo.com and we will respond within 30 days. You can also complain to your local data protection authority.',
        ],
      },
      {
        heading: 'Security & contact',
        body: [
          'Our controls are described on the Security page. If you need a data processing agreement, please ask before the engagement starts.',
          'Privacy contact: team@kreateyo.com.',
        ],
      },
    ],
  },
  terms: {
    tag: 'Legal / terms',
    title: 'Terms of engagement.',
    intro:
      'These terms govern your use of this site and the recovery services we provide. An order form or statement of work signed by both parties takes precedence where it conflicts with this page.',
    updated: '30 November 2026',
    sections: [
      {
        heading: 'What Kreateyo does',
        body: [
          'Kreateyo is a revenue recovery agency. We read the conversations, records and customers already in your systems, score what is recoverable, and run approval-based re-engagement. We do not sell new lead lists or ad inventory.',
        ],
      },
      {
        heading: 'Discovery and audit',
        body: [
          'The discovery call and recovery audit are free and carry no obligation. We may decline an engagement if the audit shows nothing worth recovering or if the scope falls outside what we can deliver responsibly.',
        ],
      },
      {
        heading: 'Fees and billing',
        body: [
          'Engagements start at a $600 per month base fee for the Recovery Sprint, or $800 per month for the full Recovery OS. A performance fee applies only to recovered revenue we can trace to the engagement and that you verify in your CRM or our recovery report.',
          'Unless an order form says otherwise, fees are invoiced monthly in advance, the performance fee is invoiced monthly in arrears, and either party may terminate with 14 days written notice before the next billing cycle.',
        ],
      },
      {
        heading: 'Performance fee',
        body: [
          'Recovered revenue means revenue from conversations, trials, proposals or accounts that were dormant before the engagement and that re-engage during it. Pre-existing pipeline, renewals already in progress and revenue you independently close are excluded.',
          'The exact rate and measurement method are agreed in writing after the audit. No performance fee is charged on revenue you do not accept as recovered.',
        ],
      },
      {
        heading: 'Your responsibilities',
        body: [
          'You will provide lawful access to the systems in scope, keep records reasonably complete, approve or reject messages promptly, and ensure your own data processing notices permit the processing we perform.',
          'You will not use Kreateyo to send unlawful, deceptive or unsolicited communications, or to contact anyone who has opted out.',
        ],
      },
      {
        heading: 'AI-assisted communications',
        body: [
          'Messages may be drafted with AI using your threads, offers and playbook. Nothing in this agreement guarantees a specific reply rate, close rate or revenue outcome.',
          'You approve every send until you deliberately enable autopilot. You can withdraw autopilot at any time.',
        ],
      },
      {
        heading: 'Results and case studies',
        body: [
          'Case studies describe composite or anonymised engagements and are not a promise of future results. Your audit is the only estimate that should inform your decision.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'You retain all rights to your data, conversations and brands. We retain our software, playbooks, systems and templates. Deliverables created specifically for you are licensed to you for use in your business.',
        ],
      },
      {
        heading: 'Confidentiality',
        body: [
          'Each party will protect the other’s confidential information with reasonable care and use it only to perform the engagement. Public disclosures require written consent unless required by law.',
        ],
      },
      {
        heading: 'Liability',
        body: [
          'To the maximum extent permitted by law, neither party is liable for indirect, special or consequential losses. Our aggregate liability is limited to the fees you paid us in the three months before the claim.',
          'Nothing limits liability that cannot be limited by law.',
        ],
      },
      {
        heading: 'Termination and contact',
        body: [
          'Either party may terminate for material breach that remains uncured 14 days after notice, or immediately for unlawful use. Outstanding fees remain payable and data will be handled under the Privacy policy.',
          'Questions: team@kreateyo.com.',
        ],
      },
    ],
  },
  security: {
    tag: 'Legal / security',
    title: 'Security without theatre.',
    intro:
      'You are handing us access to the conversations that built your business. We treat that as the highest-trust thing we could be asked to do.',
    updated: '30 November 2026',
    sections: [
      {
        heading: 'Principles',
        body: [
          'Least privilege, data minimisation and explicit approval. We read only the systems in scope, only for as long as the engagement requires, and we do not sell or monetise client data.',
        ],
      },
      {
        heading: 'Access and authentication',
        body: [
          'Connections use the provider’s OAuth or scoped API keys — never your password. Access is role-based, MFA is required on our internal accounts, and you can revoke access at any time from the provider or by emailing us.',
        ],
      },
      {
        heading: 'Encryption',
        body: [
          'Data is encrypted in transit with TLS. Data at rest is encrypted by our infrastructure and processor providers. Credentials are stored in a secrets manager, not in source code.',
        ],
      },
      {
        heading: 'Data handling',
        body: [
          'We minimise what we ingest: only the mailboxes, CRMs and billing systems needed for the agreed recovery scope. Suppression and opt-out lists are enforced before any message is sent. Data is deleted or anonymised at the end of retention.',
        ],
      },
      {
        heading: 'AI processing',
        body: [
          'Thread context is used to draft and route replies for your workspace. We do not train public models on client data. Human approval remains the default until you explicitly enable autopilot.',
        ],
      },
      {
        heading: 'Subprocessors',
        body: [
          'We use a small set of processors for form delivery, email, database, hosting and enrichment. A current list and data processing agreements are available on request before an engagement begins.',
        ],
      },
      {
        heading: 'Incident response',
        body: [
          'We monitor for unauthorised access, contain incidents as quickly as possible, and notify affected clients without undue delay — within 72 hours where law requires it. We will share what happened, what data was involved and what we changed.',
        ],
      },
      {
        heading: 'Your controls',
        body: [
          'You can approve every message, pause autopilot, revoke OAuth access, request export or deletion, and ask us to restrict a dataset. Security questions: team@kreateyo.com.',
        ],
      },
    ],
  },
}

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export default function LegalPage({ type, theme, setTheme }) {
  const page = PAGES[type] || PAGES.privacy

  useEffect(() => {
    const previous = document.title
    document.title = `${page.title.replace(/\.$/, '')} — Kreateyo`
    return () => {
      document.title = previous
    }
  }, [page.title])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <a href="#/" aria-label="Kreateyo home">
            <KreateyoLogo className="h-8" />
          </a>
          <div className="flex items-center gap-3">
            <a
              href="#/"
              className="group hidden items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent sm:inline-flex"
            >
              <IconArrow className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:-translate-x-1" />
              Back to site
            </a>
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-bg grid-fade absolute inset-0 opacity-60" />
          <div
            className="absolute top-[-20%] left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[110px]"
            style={{ background: 'radial-gradient(ellipse, var(--glow), transparent 68%)' }}
          />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:py-20">
          <div className="border-b border-line pb-8">
            <span className="sys-tag">{page.tag}</span>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[0.95] font-semibold tracking-tight uppercase sm:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">{page.intro}</p>
            <p className="mt-4 font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
              Last updated · {page.updated}
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">On this page</p>
                <nav className="mt-4 flex flex-col gap-2.5">
                  {page.sections.map((section, index) => (
                    <button
                      key={section.heading}
                      onClick={() => scrollTo(slug(section.heading))}
                      className="group flex items-start gap-2.5 text-left font-mono text-[9px] leading-relaxed tracking-[0.06em] text-muted transition-colors hover:text-accent"
                    >
                      <span className="mt-0.5 text-[7px] text-line2 group-hover:text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {section.heading}
                    </button>
                  ))}
                </nav>
                <div className="mt-7 border border-line bg-surface/60 p-4">
                  <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">Questions</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-2 block text-[12px] font-medium transition-colors hover:text-accent"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-accent uppercase"
                  >
                    Book a call <IconArrow className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </aside>

            <article className="space-y-10 lg:col-span-9">
              {page.sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={slug(section.heading)}
                  className="scroll-mt-24 border-b border-line pb-8 last:border-b-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[8px] tracking-[0.2em] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-display text-xl font-semibold tracking-tight uppercase sm:text-2xl">
                      {section.heading}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 pl-0 sm:pl-8">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-[13px] leading-relaxed text-muted">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <div className="border border-line bg-surface/60 p-5">
                <p className="font-mono text-[8px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                  This page describes Kreateyo’s current practices in plain English. It is not legal advice.
                  If you need a signed DPA or a specific compliance document, email {CONTACT_EMAIL} before the
                  engagement begins.
                </p>
              </div>
            </article>
          </div>
        </div>
      </main>

      <footer className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-5 border-b border-line py-8 lg:flex-row lg:items-center lg:justify-between">
            <KreateyoLogo className="h-7" />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                ['Privacy', '#/privacy'],
                ['Terms', '#/terms'],
                ['Security', '#/security'],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
                >
                  {label}
                </a>
              ))}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="flex flex-col items-start justify-between gap-3 py-5 sm:flex-row sm:items-center">
            <p className="font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
              © 2026 Kreateyo · Revenue intelligence agency
            </p>
            <p className="font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle" />
              Systems operational
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SectionHead from './ui/SectionHead'
import Marquee from './ui/Marquee'
import KreateyoLogo from './ui/KreateyoLogo'
import { IconArrow, IconPlug, IconScan, IconBolt, IconSync, IconCheck } from './ui/Icons'

// Real integration logo assets (136 files), resolved once at module load.
const LOGO_MODULES = import.meta.glob('../assets/integrations/*', {
  eager: true,
  query: '?url',
  import: 'default',
})
const LOGO_MAP = Object.fromEntries(
  Object.entries(LOGO_MODULES).map(([path, url]) => [path.split(/[\\/]/).pop(), url])
)
const logo = (file) => LOGO_MAP[file] || ''

const CATEGORIES = [
  { id: 'crm', label: 'CRM & Sales', file: 'hubspot.svg' },
  { id: 'email', label: 'Email & Calendar', file: 'gmail.svg' },
  { id: 'outreach', label: 'Outreach', file: 'lemlist.png' },
  { id: 'data', label: 'Data & Enrichment', file: 'apollo.png' },
  { id: 'billing', label: 'Billing & Payments', file: 'stripe.svg' },
  { id: 'automation', label: 'Automation & AI', file: 'slack.png' },
]

const INTEGRATIONS = {
  crm: [
    { name: 'Salesforce', file: 'salesforce.png', note: 'Push recovered threads, tasks and owner handoffs.' },
    { name: 'HubSpot', file: 'hubspot.svg', note: 'Reopen deals and log every touch automatically.' },
    { name: 'Pipedrive', file: 'pipedrive.png', note: 'Deal resurrection triggers and pipeline stages.' },
    { name: 'Zoho CRM', file: 'zoho.svg', note: 'Activity sync and revival sequences.' },
    { name: 'Close', file: 'close.png', note: 'Smart follow-up queues for stale opportunities.' },
    { name: 'Attio', file: 'attio.png', note: 'Enrich records and flag reactivated threads.' },
    { name: 'Copper', file: 'copper.png', note: 'Workspace sync for recovery tasks.' },
    { name: 'Freshsales', file: 'freshsales.png', note: 'Lead scoring and re-engagement fields.' },
  ],
  email: [
    { name: 'Gmail', file: 'gmail.svg', note: 'Read threads in context; reply from your own inbox.' },
    { name: 'Outlook', file: 'outlook.png', note: 'Enterprise inbox and calendar sync.' },
    { name: 'Google Calendar', file: 'googlecalendar.svg', note: 'Meetings land with the full thread attached.' },
    { name: 'Calendly', file: 'calendly.svg', note: 'Re-engagement bookings without the back-and-forth.' },
    { name: 'Zoho Mail', file: 'zoho_mail.svg', note: 'Thread history for recovery scoring.' },
    { name: 'Microsoft 365', file: 'microsoft.png', note: 'Workspace-level access and audit trails.' },
  ],
  outreach: [
    { name: 'Instantly', file: 'instantly.png', note: 'Wake sequences across warmed inboxes.' },
    { name: 'Lemlist', file: 'lemlist.png', note: 'Multi-step follow-ups that sound human.' },
    { name: 'Smartlead', file: 'smartlead.png', note: 'Deliverability-safe reactivation campaigns.' },
    { name: 'Salesloft', file: 'salesloft.png', note: 'Cadence sync for dormant accounts.' },
    { name: 'Outreach', file: 'outreach.png', note: 'Sequences triggered by recovery signals.' },
    { name: 'Reply.io', file: 'replyio.png', note: 'Thread-aware outbound playbooks.' },
    { name: 'Woodpecker', file: 'woodpecker.png', note: 'Follow-up runs with automatic reply detection.' },
    { name: 'Saleshandy', file: 'saleshandy.png', note: 'Personalized re-entry at scale.' },
  ],
  data: [
    { name: 'Apollo', file: 'apollo.png', note: 'Verify contacts and fill missing firmographics.' },
    { name: 'ZoomInfo', file: 'zoominfo.png', note: 'Buyer intent and job-change signals.' },
    { name: 'Clearbit', file: 'clearbit.png', note: 'Enrich every record before you re-engage.' },
    { name: 'Hunter', file: 'hunter.png', note: 'Find the right inbox for cold stakeholders.' },
    { name: 'Clay', file: 'clay.png', note: 'Waterfall enrichment into recovery lists.' },
    { name: 'Cognism', file: 'cognism.png', note: 'Compliant phone and email data.' },
    { name: 'RocketReach', file: 'rocketreach.png', note: 'Contact discovery for buying committees.' },
    { name: 'Snov.io', file: 'snov.png', note: 'Email finder and verification.' },
  ],
  billing: [
    { name: 'Stripe', file: 'stripe.svg', note: 'Billing signals feed the churn radar.' },
    { name: 'PayPal', file: 'paypal.svg', note: 'Payment-failure recovery triggers.' },
    { name: 'Chargebee', file: 'chargebee.png', note: 'Subscription health and dunning events.' },
    { name: 'Paddle', file: 'paddle.svg', note: 'Renewal risk into the recovery queue.' },
    { name: 'Wise', file: 'wise.svg', note: 'Invoice-level customer history.' },
    { name: 'Paystack', file: 'paystack.png', note: 'Transaction signals for reactivation.' },
    { name: 'Flutterwave', file: 'flutterwave.png', note: 'Payment context for win-back plays.' },
    { name: 'Razorpay', file: 'razorpay.svg', note: 'Subscription and refund signals.' },
  ],
  automation: [
    { name: 'Slack', file: 'slack.png', note: 'Recovery alerts where your team already lives.' },
    { name: 'Notion', file: 'notion.svg', note: 'Playbooks and recovery SOPs, synced.' },
    { name: 'Airtable', file: 'airtable.svg', note: 'Custom recovery trackers and views.' },
    { name: 'Monday', file: 'monday.png', note: 'Work-management handoffs for revived deals.' },
    { name: 'Linear', file: 'linear.svg', note: 'Route product gaps found in old threads.' },
    { name: 'OpenAI', file: 'openai.png', note: 'Reasoning layer for thread context.' },
    { name: 'Anthropic', file: 'anthropic.svg', note: 'Claude models for nuanced re-entry copy.' },
    { name: 'Fireflies', file: 'fireflies.svg', note: 'Call intelligence folded into recovery.' },
  ],
}

const MARQUEE_ONE = [
  ['HubSpot', 'hubspot.svg', 'CRM'],
  ['Salesforce', 'salesforce.png', 'CRM'],
  ['Gmail', 'gmail.svg', 'EMAIL'],
  ['Instantly', 'instantly.png', 'OUTREACH'],
  ['Stripe', 'stripe.svg', 'BILLING'],
  ['Slack', 'slack.png', 'AUTOMATION'],
  ['Pipedrive', 'pipedrive.png', 'CRM'],
  ['Calendly', 'calendly.svg', 'SCHEDULING'],
  ['Apollo', 'apollo.png', 'DATA'],
  ['Lemlist', 'lemlist.png', 'OUTREACH'],
  ['Notion', 'notion.svg', 'WORKSPACE'],
  ['Chargebee', 'chargebee.png', 'BILLING'],
]

const MARQUEE_TWO = [
  ['Outlook', 'outlook.png', 'EMAIL'],
  ['Clearbit', 'clearbit.png', 'DATA'],
  ['Close', 'close.png', 'CRM'],
  ['Smartlead', 'smartlead.png', 'OUTREACH'],
  ['Stripe Billing', 'stripe_billing.svg', 'BILLING'],
  ['Airtable', 'airtable.svg', 'DATA'],
  ['ZoomInfo', 'zoominfo.png', 'DATA'],
  ['Paddle', 'paddle.svg', 'BILLING'],
  ['Google Calendar', 'googlecalendar.svg', 'SCHEDULING'],
  ['OpenAI', 'openai.png', 'AI'],
  ['Monday', 'monday.png', 'WORKSPACE'],
  ['PayPal', 'paypal.svg', 'BILLING'],
]

const STEPS = [
  {
    icon: IconPlug,
    title: 'Connect',
    desc: 'OAuth into email, CRM and billing. Read-only until you approve writes.',
  },
  {
    icon: IconScan,
    title: 'Scan',
    desc: 'Up to 24 months of threads scored for intent decay and timing triggers.',
  },
  {
    icon: IconBolt,
    title: 'Re-engage',
    desc: 'Context-aware messages go out from your own inbox, in your voice.',
  },
  {
    icon: IconSync,
    title: 'Sync',
    desc: 'Replies, meetings and stages write straight back to your CRM.',
  },
]

function LogoChip({ name, file, tag }) {
  return (
    <div className="group flex shrink-0 items-center gap-3 border border-line bg-surface/80 px-4 py-3 transition-colors duration-300 hover:border-accent/40">
      <span className="flex h-7 w-7 items-center justify-center rounded bg-white p-1 ring-1 ring-black/5">
        <img src={logo(file)} alt="" className="h-full w-full object-contain" />
      </span>
      <span className="font-mono text-[10px] tracking-[0.1em] whitespace-nowrap text-ink uppercase">{name}</span>
      <span className="font-mono text-[7px] tracking-[0.16em] whitespace-nowrap text-muted uppercase">{tag}</span>
    </div>
  )
}

function ToolRow({ name, file, action, tone = 'read' }) {
  return (
    <div className="flex items-center gap-2.5 border border-line bg-paper/70 px-3 py-2.5">
      <span className="flex h-6 w-6 items-center justify-center rounded bg-white p-1 ring-1 ring-black/5">
        <img src={logo(file)} alt="" className="h-full w-full object-contain" />
      </span>
      <span className="font-mono text-[9px] tracking-[0.08em] whitespace-nowrap text-ink uppercase">{name}</span>
      <span
        className={`ml-auto font-mono text-[7px] tracking-[0.16em] uppercase ${
          tone === 'read' ? 'text-accent2' : 'text-emerald-600 dark:text-emerald-400'
        }`}
      >
        {action}
      </span>
    </div>
  )
}

export default function Integrations() {
  const [active, setActive] = useState('crm')
  const activeItems = INTEGRATIONS[active]
  const counts = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(INTEGRATIONS).map(([key, items]) => [key, items.length])
      ),
    []
  )

  return (
    <section id="integrations" className="relative scroll-mt-24 border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          tag="Platform connections"
          title="Your stack."
          stroke="Fully wired."
          note="150+ connectors across email, CRM, billing and data · read + write · no migration · revoke anytime."
        >
          <span className="inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live connections today
          </span>
        </SectionHead>
      </div>

      {/* logo marquees */}
      <div className="mt-10 border-y border-line">
        <div className="border-b border-line py-3">
          <Marquee speed={44} gap="gap-3">
            {MARQUEE_ONE.map(([name, file, tag]) => (
              <LogoChip key={name} name={name} file={file} tag={tag} />
            ))}
          </Marquee>
        </div>
        <div className="py-3">
          <Marquee speed={58} reverse gap="gap-3">
            {MARQUEE_TWO.map(([name, file, tag]) => (
              <LogoChip key={name} name={name} file={file} tag={tag} />
            ))}
          </Marquee>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        {/* tabs */}
        <Reveal y={18}>
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Integration categories">
            {CATEGORIES.map((cat) => {
              const isActive = active === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  role="tab"
                  aria-selected={isActive}
                  className={`relative flex items-center gap-2 overflow-hidden rounded-full border px-4 py-2.5 font-mono text-[9px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'border-transparent text-white'
                      : 'border-line bg-surface/60 text-muted hover:border-line2 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="integration-tab"
                      className="absolute inset-0 bg-brand"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded bg-white p-0.5">
                    <img src={logo(cat.file)} alt="" className="h-full w-full object-contain" />
                  </span>
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={`relative z-10 rounded px-1 py-0.5 text-[7px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-surface2 text-muted'
                    }`}
                  >
                    {counts[cat.id]}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* logo grid */}
        <div className="mt-8">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group relative bg-surface p-5 transition-colors duration-300 hover:bg-surface2/70"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-2 ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110">
                    <img src={logo(item.file)} alt={`${item.name} logo`} className="h-full w-full object-contain" />
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[7px] tracking-[0.14em] text-muted uppercase transition-colors group-hover:text-accent2">
                    <span className="h-1 w-1 rounded-full bg-emerald-500" />
                    Ready
                  </span>
                </div>
                <h4 className="mt-3.5 font-display text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                  {item.name}
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">{item.note}</p>
                <span className="pointer-events-none absolute right-0 bottom-0 h-px w-0 bg-gradient-to-r from-accent to-accent2 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* wiring diagram */}
        <Reveal y={26} className="mt-20">
          <div className="overflow-hidden border border-line bg-surface/40 shadow-[var(--card-shadow)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5 sm:px-6">
              <span className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase">
                How the wiring works
              </span>
              <span className="font-mono text-[8px] tracking-[0.18em] text-accent2 uppercase">
                Read + write · bidirectional
              </span>
            </div>

            <div className="grid items-center gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1fr_48px_auto_48px_1fr] lg:gap-4 lg:px-10 lg:py-14">
              {/* input side */}
              <div className="space-y-2.5">
                <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">Your systems</p>
                <ToolRow name="HubSpot · Deals" file="hubspot.svg" action="READ" />
                <ToolRow name="Gmail · Threads" file="gmail.svg" action="READ" />
                <ToolRow name="Stripe · Billing" file="stripe.svg" action="READ" />
              </div>

              {/* beams left */}
              <div className="hidden flex-col justify-center gap-7 lg:flex">
                <div className="beam" />
                <div className="beam beam-slow" />
                <div className="beam" />
              </div>

              {/* hub */}
              <div className="flex items-center justify-center py-2 lg:px-2">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <span className="spin-slower absolute inset-0 rounded-full border border-dashed border-accent/40" />
                  <span className="spin-slow absolute inset-5 rounded-full border border-line2" />
                  <span className="pulse-soft absolute inset-0 rounded-full bg-accent/10 blur-2xl" />
                  <div className="card relative flex h-[92px] w-[92px] flex-col items-center justify-center gap-1 rounded-2xl shadow-xl">
                    <KreateyoLogo wordmark={false} className="h-7" />
                    <span className="font-mono text-[6px] tracking-[0.2em] text-muted uppercase">Recovery OS</span>
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <IconCheck className="h-2.5 w-2.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* beams right */}
              <div className="hidden flex-col justify-center gap-7 lg:flex">
                <div className="beam beam-slow" />
                <div className="beam" />
                <div className="beam beam-slow" />
              </div>

              {/* output side */}
              <div className="space-y-2.5">
                <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">What comes back</p>
                <ToolRow name="Thread re-engaged" file="gmail.svg" action="WRITE" tone="write" />
                <ToolRow name="Meeting booked" file="calendly.svg" action="WRITE" tone="write" />
                <ToolRow name="CRM stage updated" file="salesforce.png" action="WRITE" tone="write" />
              </div>
            </div>

            {/* steps */}
            <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => {
                const Icon = step.icon
                return (
                  <div
                    key={step.title}
                    className={`group relative border-line p-5 transition-colors duration-300 hover:bg-surface2/60 sm:p-6 ${
                      i !== 0 ? 'border-t sm:border-t-0 sm:border-l' : ''
                    } ${i === 2 ? 'lg:border-t-0' : ''} ${i === 3 ? 'lg:border-l' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                      <span className="font-mono text-[8px] tracking-[0.2em] text-muted">0{i + 1}</span>
                    </div>
                    <h4 className="mt-4 font-display text-xl font-semibold tracking-tight uppercase">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                      {step.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
              Missing your tool? Custom connectors built in days, not quarters.
            </p>
            <a
              href="#contact-us"
              className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase"
            >
              <span className="link-slide">Talk to us about your stack</span>
              <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

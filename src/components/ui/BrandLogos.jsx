/**
 * Real brand lockups (icon + wordmark inline), theme-aware.
 * Rendered as inline SVG-ish compositions so they read as actual logos,
 * never as generic icons with plain text labels.
 */

function KynoxLockup({ className = 'h-9' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Kynox AI">
      <svg viewBox="0 0 200 200" fill="none" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 60V40C30 34.5 34.5 30 40 30H70" stroke="#0066FF" strokeWidth="16" strokeLinecap="round" />
        <path d="M130 30H160C165.5 30 170 34.5 170 40V60" stroke="#0066FF" strokeWidth="16" strokeLinecap="round" />
        <path d="M70 170H40C34.5 170 30 165.5 30 160V140" stroke="#0066FF" strokeWidth="16" strokeLinecap="round" />
        <path d="M130 170H160C165.5 170 170 165.5 170 160V140" stroke="#FF6600" strokeWidth="16" strokeLinecap="round" />
        <circle cx="85" cy="100" r="22" fill="#0066FF" />
        <path d="M107 78A28 28 0 1 1 107 122" fill="#FF6600" />
      </svg>
      <span className="flex items-baseline gap-1.5">
        <span className="font-display text-[1.35em] leading-none font-bold tracking-tight text-ink">Kynox</span>
        <span className="font-mono text-[0.72em] leading-none font-semibold tracking-[0.08em] text-[#FF6600]">AI</span>
      </span>
    </span>
  )
}

function AudnixLockup({ className = 'h-9' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Audnix AI">
      <span className="relative flex h-full aspect-square items-center justify-center rounded-lg bg-paper p-[0.16em] ring-1 ring-black/10 dark:bg-[#0b0b0d] dark:ring-white/10">
        <svg viewBox="0 0 40 40" fill="none" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 7L30 28H10L20 7Z" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="19" r="2.5" fill="#22d3ee" />
        </svg>
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="font-display text-[1.3em] leading-none font-extrabold tracking-[0.02em] text-ink">AUDNIX</span>
        <span className="rounded-sm border border-accent2/40 px-1 py-0.5 font-mono text-[0.55em] leading-none font-semibold tracking-[0.12em] text-accent2">AI</span>
      </span>
    </span>
  )
}

function ReplyFlowLockup({ className = 'h-9' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="ReplyFlow">
      <svg viewBox="0 0 40 40" fill="none" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="16" stroke="#2563eb" strokeWidth="2.4" opacity="0.9" />
        <path d="M20 10a10 10 0 1 1-7.4 3.2" stroke="#2563eb" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M12.6 13.2V8.5h4.7" stroke="#2563eb" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="3.2" fill="#06b6d4" />
      </svg>
      <span className="font-display text-[1.35em] leading-none font-bold tracking-tight">
        <span className="text-ink">Reply</span>
        <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">Flow</span>
      </span>
    </span>
  )
}

export const brandLockups = [
  { name: 'Kynox AI', Component: KynoxLockup, meta: 'AI INFRASTRUCTURE', href: 'https://kynoxai.pro' },
  { name: 'Audnix AI', Component: AudnixLockup, meta: 'SALES AGENTS', href: 'https://audnixai.com' },
  { name: 'ReplyFlow', Component: ReplyFlowLockup, meta: 'REVENUE AUTOMATION', href: 'https://replyflow.pro' },
]

export { KynoxLockup, AudnixLockup, ReplyFlowLockup }

export default function BrandLogo({ name, className }) {
  const brand = brandLockups.find((b) => b.name === name)
  if (!brand) return null
  const Cmp = brand.Component
  return <Cmp className={className} />
}

import { motion } from 'framer-motion'
import Counter from './ui/Counter'
import ROWS from './heroFeedData'

const TONES = {
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400',
  violet: 'border-accent/30 bg-accent/10 text-accent',
  muted: 'border-line bg-transparent text-muted',
}

export default function HeroConsole() {
  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[430px] px-2 sm:px-0">
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute -inset-10 rounded-[3rem] opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle at 60% 40%, var(--glow), transparent 68%)' }}
      />

      {/* floating badge — top */}
      <div className="float-slow absolute -top-5 right-0 z-20 hidden sm:block">
        <div className="card rounded-xl border-glow-on px-4 py-3 shadow-xl shadow-black/5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
              <span className="font-mono text-[10px] font-semibold text-accent">68%</span>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">Reactivation rate</p>
              <p className="font-mono text-[9px] tracking-[0.14em] text-ink uppercase">on dormant threads</p>
            </div>
          </div>
        </div>
      </div>

      {/* console card */}
      <motion.div
        initial={{ opacity: 0, y: 36, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card border-glow-on scanline relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-line bg-surface2/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[9px] tracking-[0.18em] text-muted uppercase">recovery-os / live</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[8px] tracking-[0.14em] text-emerald-600 uppercase dark:text-emerald-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            running
          </span>
        </div>

        {/* feed */}
        <div className="space-y-2 p-3.5 sm:p-4">
          {ROWS.map((row, i) => (
            <motion.div
              key={row.name}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.85 + i * 0.12 }}
              className="group flex items-center gap-3 rounded-lg border border-line bg-paper/60 px-3 py-2.5 transition-colors hover:border-line2"
            >
              <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#4b3dd4] to-[#7867ff] ring-1 ring-line">
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[8px] font-semibold text-white">
                  {row.initials}
                </span>
                {row.photo && (
                  <img
                    src={row.photo}
                    alt=""
                    className="relative h-full w-full object-cover"
                    loading="eager"
                  />
                )}
                <span className="absolute right-0 bottom-0 h-2 w-2 translate-x-1/2 translate-y-1/2 rounded-full border border-surface bg-emerald-500" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-mono text-[9px] tracking-[0.06em] text-ink">{row.name}</span>
                  <span className="shrink-0 font-mono text-[8px] text-muted">{row.age}</span>
                </div>
                <p className="truncate font-sans text-[11px] text-muted italic">{row.snippet}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] ${TONES[row.tone]}`}
                >
                  {row.status}
                </span>
                <span className="font-mono text-[9px] font-medium text-ink">{row.value}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* footer */}
        <div className="border-t border-line bg-surface2/50 px-4 py-3.5">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">Recovered this week</p>
              <p className="mt-0.5 font-display text-2xl leading-none font-semibold text-ink">
                <Counter to={84200} prefix="$" duration={2.2} />
              </p>
            </div>
            <div className="w-[46%] max-w-[190px]">
              <svg viewBox="0 0 200 56" fill="none" className="w-full">
                <defs>
                  <linearGradient id="sparkline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[14, 28, 42].map((y) => (
                  <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="var(--line)" strokeWidth="1" />
                ))}
                <motion.path
                  d="M0 46 L22 42 L44 44 L66 34 L88 37 L110 26 L132 29 L154 17 L176 20 L200 8 L200 56 L0 56 Z"
                  fill="url(#sparkline)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2, delay: 1.6 }}
                />
                <motion.path
                  d="M0 46 L22 42 L44 44 L66 34 L88 37 L110 26 L132 29 L154 17 L176 20 L200 8"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.8, delay: 1.3, ease: 'easeInOut' }}
                />
                <circle cx="200" cy="8" r="2.6" fill="var(--accent-2)" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      {/* churn radar note */}
      <div className="float-slower mt-4 flex justify-center">
        <div className="card rounded-xl px-4 py-2.5 shadow-xl shadow-black/5 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
            </span>
            <div>
              <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">Churn radar</p>
              <p className="font-mono text-[9px] tracking-[0.1em] text-ink uppercase">47 signals · 90-day warning</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'

const mono = { fontFamily: 'var(--font-mono)' }

/** Animated revenue-recovery chart */
function ChartVisual() {
  return (
    <div className="relative h-full w-full p-5">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[7px] tracking-[0.16em] text-muted uppercase">
          Recovery curve
        </span>
        <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[7px] tracking-[0.16em] text-emerald-600 uppercase dark:text-emerald-400">
          +$412K
        </span>
      </div>

      <svg viewBox="0 0 340 150" className="relative mt-4 w-full" fill="none">
        <defs>
          <linearGradient id="storyArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 55, 90, 125].map((y) => (
          <line key={y} x1="0" y1={y} x2="340" y2={y} stroke="var(--line)" strokeWidth="1" />
        ))}
        <motion.path
          d="M4 132 L46 128 L88 118 L130 122 L172 96 L214 88 L256 62 L298 48 L336 20 L336 146 L4 146 Z"
          fill="url(#storyArea)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.1, delay: 0.4 }}
        />
        <motion.path
          d="M4 132 L46 128 L88 118 L130 122 L172 96 L214 88 L256 62 L298 48 L336 20"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
        <motion.path
          d="M4 138 L46 136 L88 134 L130 130 L172 128 L214 124 L256 120 L298 118 L336 112"
          stroke="var(--line-strong)"
          strokeWidth="1.5"
          strokeDasharray="3 5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1, delay: 0.7 }}
        />
        {[
          [88, 118],
          [214, 88],
          [298, 48],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="3"
            fill="var(--paper)"
            stroke="var(--accent)"
            strokeWidth="1.8"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 1 + i * 0.2, type: 'spring', stiffness: 300 }}
          />
        ))}
        <text x="4" y="148" fill="var(--muted)" fontSize="7" style={mono} letterSpacing="1.5">
          DAY 0
        </text>
        <text x="286" y="148" fill="var(--muted)" fontSize="7" style={mono} letterSpacing="1.5">
          DAY 90
        </text>
      </svg>
    </div>
  )
}

/** Re-engaged proposal threads */
function ThreadVisual() {
  const threads = [
    { initials: 'AL', text: '“Circling back after Q3 freeze…”', state: 'RE-ENGAGED', tone: 'text-emerald-600 dark:text-emerald-400 border-emerald-500/25 bg-emerald-500/10' },
    { initials: 'JW', text: '“Send the security review again.”', state: 'REPLIED', tone: 'text-cyan-700 dark:text-cyan-400 border-cyan-500/25 bg-cyan-500/10' },
    { initials: 'RK', text: '“Booked for Thursday, 10:30.”', state: 'MEETING SET', tone: 'text-accent border-accent/30 bg-accent/10' },
  ]
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-2.5 p-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,var(--glow),transparent_55%)] opacity-70" />
      <div className="relative mb-1 flex items-center justify-between">
        <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[7px] tracking-[0.16em] text-muted uppercase">
          Proposal threads
        </span>
        <span className="font-mono text-[7px] tracking-[0.16em] text-accent uppercase">1,106 revived</span>
      </div>
      {threads.map((thread, i) => (
        <motion.div
          key={thread.initials}
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.25 + i * 0.15, duration: 0.5 }}
          className="relative flex items-center gap-3 border border-line bg-surface/85 px-3 py-2.5 backdrop-blur-sm"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4b3dd4] to-[#7867ff] font-mono text-[7px] font-semibold text-white">
            {thread.initials}
          </span>
          <span className="min-w-0 flex-1 truncate font-sans text-[10px] text-ink italic">{thread.text}</span>
          <span className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[6px] tracking-[0.1em] ${thread.tone}`}>
            {thread.state}
          </span>
        </motion.div>
      ))}
      <div className="relative mt-1 flex items-center gap-2 font-mono text-[7px] tracking-[0.14em] text-muted uppercase">
        <span className="h-px flex-1 bg-line2" />
        2.1 → 8.2 stakeholders engaged
        <span className="h-px flex-1 bg-line2" />
      </div>
    </div>
  )
}

/** Churn radar sweep */
function RadarVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-4">
      <div className="grid-bg absolute inset-0 opacity-40" />
      <div className="relative flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="h-[170px] w-[170px]" fill="none">
          {[34, 62, 90].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} stroke="var(--line-strong)" strokeWidth="1" opacity="0.65" />
          ))}
          <line x1="10" y1="100" x2="190" y2="100" stroke="var(--line)" strokeWidth="1" />
          <line x1="100" y1="10" x2="100" y2="190" stroke="var(--line)" strokeWidth="1" />
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '100px 100px' }}
          >
            <path d="M100 100 L190 100 A90 90 0 0 0 164 37 Z" fill="var(--accent)" opacity="0.14" />
            <line x1="100" y1="100" x2="190" y2="100" stroke="var(--accent)" strokeWidth="1.6" />
          </motion.g>
          {[
            [100, 100, 'var(--accent-2)', 3.2],
            [139, 70, 'var(--accent)', 2.6],
            [66, 119, 'var(--accent)', 2.2],
            [152, 133, 'var(--line-strong)', 2],
            [78, 44, 'var(--line-strong)', 2],
          ].map(([cx, cy, fill, r], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill={fill}
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.6, delay: i * 0.4, repeat: Infinity }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl leading-none font-semibold text-ink">94</span>
          <span className="font-mono text-[6px] tracking-[0.14em] text-muted uppercase">accounts saved</span>
        </div>
      </div>
      <div className="absolute top-4 left-4 rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[7px] tracking-[0.16em] text-muted uppercase">
        Churn radar · live
      </div>
      <div className="absolute right-4 bottom-4 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
        <span className="font-mono text-[7px] tracking-[0.14em] text-muted uppercase">47 signals scored</span>
      </div>
    </div>
  )
}

export default function StoryVisual({ type }) {
  if (type === 'chart') return <ChartVisual />
  if (type === 'thread') return <ThreadVisual />
  return <RadarVisual />
}

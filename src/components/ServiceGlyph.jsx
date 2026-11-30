import { motion } from 'framer-motion'

/**
 * Custom animated line glyphs for each engine — no generic icon packs.
 */
export default function ServiceGlyph({ type, className = 'h-11 w-11' }) {
  if (type === 'recovery') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="24" height="11" rx="3.5" stroke="var(--line-strong)" strokeWidth="1.5" />
        <path d="M9 13.5h10" stroke="var(--muted)" strokeWidth="1.5" />
        <rect x="16" y="23" width="26" height="11" rx="3.5" stroke="var(--accent)" strokeWidth="1.5" />
        <path d="M21 28.5h12" stroke="var(--accent)" strokeWidth="1.5" />
        <motion.path
          d="M34 40a7 7 0 1 0-4.5-2.4"
          stroke="var(--accent-2)"
          strokeWidth="1.6"
          animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M29.5 37.6 30 41l3-1.2" stroke="var(--accent-2)" strokeWidth="1.6" />
      </svg>
    )
  }

  if (type === 'winback') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className}>
        <circle cx="24" cy="24" r="16" stroke="var(--line-strong)" strokeWidth="1.4" strokeDasharray="3 5" className="dash-anim" />
        <circle cx="24" cy="11" r="3" fill="var(--accent)" />
        <circle cx="35.4" cy="31" r="2.4" fill="var(--line-strong)" />
        <circle cx="12.6" cy="31" r="2.4" fill="var(--line-strong)" />
        <motion.path
          d="M17.5 27.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"
          stroke="var(--accent-2)"
          strokeWidth="1.7"
          strokeLinecap="round"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <circle cx="24" cy="27" r="2.6" fill="var(--accent)" />
        <path d="M18 34h12" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'threads') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className}>
        <path d="M24 24 10 12M24 24 38 12M24 24 9 34M24 24 39 34M24 24V6M24 24v18" stroke="var(--line-strong)" strokeWidth="1.3" />
        <motion.circle cx="24" cy="24" r="4.4" stroke="var(--accent)" strokeWidth="1.7" animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity }} />
        {[
          [10, 12, 'var(--accent-2)'],
          [38, 12, 'var(--line-strong)'],
          [9, 34, 'var(--line-strong)'],
          [39, 34, 'var(--accent-2)'],
          [24, 6, 'var(--line-strong)'],
          [24, 42, 'var(--accent)'],
        ].map(([cx, cy, fill], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="2.4"
            fill={fill}
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 3.4, delay: i * 0.35, repeat: Infinity }}
          />
        ))}
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <circle cx="24" cy="24" r="17" stroke="var(--line-strong)" strokeWidth="1.3" />
      <circle cx="24" cy="24" r="11" stroke="var(--line-strong)" strokeWidth="1.3" opacity="0.7" />
      <circle cx="24" cy="24" r="5" stroke="var(--line-strong)" strokeWidth="1.3" opacity="0.5" />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '24px 24px' }}
      >
        <path d="M24 24 38 17" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M24 24a14 14 0 0 1 14-7" stroke="var(--accent)" strokeWidth="1.1" opacity="0.35" fill="none" />
      </motion.g>
      <circle cx="24" cy="24" r="1.8" fill="var(--accent-2)" />
      <motion.circle cx="33" cy="18.5" r="1.8" fill="var(--accent-2)" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2.2, repeat: Infinity }} />
      <motion.circle cx="17" cy="30" r="1.6" fill="var(--accent)" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2.8, delay: 0.8, repeat: Infinity }} />
    </svg>
  )
}

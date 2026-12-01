import { motion } from 'framer-motion'

export default function KreateyoLogo({ className = 'h-8', wordmark = true, animated = true }) {
  const mark = (
    <svg viewBox="0 0 32 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
      <path d="M3 5L13 17L3 29" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 5V29" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <path d="M13 17L26 4" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 17L26 30" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  return (
    <div className={`flex items-center gap-2.5 ${className}`} role="img" aria-label="Kreateyo">
      {animated ? (
        <motion.span
          className="flex h-full items-center"
          whileHover={{ rotate: -8, scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        >
          {mark}
        </motion.span>
      ) : (
        <span className="flex h-full items-center">{mark}</span>
      )}
      {wordmark && (
        <span className="font-display text-[1.45rem] font-bold tracking-tight text-ink">
          Kreateyo<span className="text-accent">.</span>
        </span>
      )}
    </div>
  )
}

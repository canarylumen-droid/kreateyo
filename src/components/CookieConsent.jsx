import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getConsent, saveConsent } from '../lib/waitlist'
import { IconShield } from './ui/Icons'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (getConsent()) return undefined
    const timer = setTimeout(() => setVisible(true), 2200)
    return () => clearTimeout(timer)
  }, [])

  const choose = (value) => {
    saveConsent(value)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 left-4 z-[85] sm:left-6 sm:right-auto sm:max-w-md"
          role="dialog"
          aria-label="Cookie preferences"
        >
          <div className="border-glow-on border border-line bg-surface/95 p-5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent">
                <IconShield className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-tight">
                  Cookies, but only the useful kind.
                </p>
                <p className="mt-1.5 font-mono text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                  We store your theme choice and waitlist entry on this device. No ad trackers, no
                  third-party pixels. Device details are only sent if you join the waitlist.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
              <button
                onClick={() => choose('all')}
                className="group relative inline-flex flex-1 items-center justify-center overflow-hidden rounded-full bg-brand px-4 py-2.5 font-sans text-[11px] font-semibold text-white"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Accept
              </button>
              <button
                onClick={() => choose('essential')}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-line2 px-4 py-2.5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Essential only
              </button>
              <a
                href="#/privacy"
                className="inline-flex items-center justify-center px-2 py-2 font-mono text-[8px] tracking-[0.12em] text-muted underline decoration-line2 underline-offset-4 uppercase transition-colors hover:text-accent"
              >
                Privacy
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

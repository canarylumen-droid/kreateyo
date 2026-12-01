import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import ThemeToggleBtn from './ThemeToggleBtn'
import KreateyoLogo from './ui/KreateyoLogo'
import MagneticButton from './ui/MagneticButton'
import { IconArrow, IconClose, IconMenu } from './ui/Icons'
import { CALENDLY_URL } from '../lib/site'
import { buildDirectMailto } from '../lib/emailDrafts'

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Results', href: '#our-work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const directEmail = buildDirectMailto()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-bright to-accent2"
      />

      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-paper/80 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#hero" aria-label="Kreateyo home" className="flex items-center">
            <KreateyoLogo className="h-8" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full border border-line2 px-5 py-2.5 font-sans text-[12px] font-semibold tracking-[0.01em] transition-colors hover:border-accent hover:text-accent sm:inline-flex"
            >
              <span className="relative z-10">Book a call</span>
              <IconArrow className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line2 text-ink lg:hidden"
              aria-label="Open menu"
            >
              <IconMenu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex flex-col bg-paper px-6 py-5 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <KreateyoLogo className="h-8" />
              <button
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line2"
                aria-label="Close menu"
              >
                <IconClose className="h-4.5 w-4.5" />
              </button>
            </div>

            <nav className="mt-14 flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.45 }}
                  className="flex items-center justify-between border-b border-line py-4"
                >
                  <span className="font-display text-3xl font-semibold uppercase tracking-tight">
                    {link.label}
                  </span>
                  <IconArrow className="h-5 w-5 text-muted" />
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto space-y-4 border-t border-line pt-5">
              <a
                href={directEmail}
                className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
              >
                team@kreateyo.com
              </a>
              <MagneticButton
                href={CALENDLY_URL}
                target="_blank"
                onClick={() => setOpen(false)}
                className="w-full"
              >
                Book a discovery call
                <IconArrow className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

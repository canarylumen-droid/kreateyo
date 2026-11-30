import { motion } from 'framer-motion'
import { IconMoon, IconSun } from './ui/Icons'

export default function ThemeToggleBtn({ theme, setTheme, className = '' }) {
  const dark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full border border-line2 text-ink transition-colors duration-300 hover:border-accent hover:text-accent ${className}`}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center"
      >
        {dark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
      </motion.span>
    </button>
  )
}

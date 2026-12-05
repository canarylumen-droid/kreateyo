import { motion } from 'framer-motion'
import { isLowPowerDevice } from '../../lib/device'

/**
 * Word-by-word reveal. Words fade up with a slight blur — no clipped mask,
 * so IntersectionObserver always sees them and triggers reliably.
 * words: array of strings or { text, className } objects.
 */
export default function SplitWords({
  words,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.055,
}) {
  return (
    <span
      className={className}
      aria-label={words.map((w) => (typeof w === 'string' ? w : w.text)).join(' ')}
    >
      {words.map((word, i) => {
        const text = typeof word === 'string' ? word : word.text
        const extra = typeof word === 'string' ? '' : word.className || ''
        const useBlur = !isLowPowerDevice()
        return (
          <motion.span
            key={`${text}-${i}`}
            className={`mr-[0.22em] inline-block ${wordClassName} ${extra}`}
            initial={{ opacity: 0, y: 26, filter: useBlur ? 'blur(7px)' : 'blur(0px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {text}
          </motion.span>
        )
      })}
    </span>
  )
}

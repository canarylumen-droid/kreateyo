import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Magnetic CTA. Renders an <a> when href is provided, otherwise a <button>.
 * variant: 'solid' | 'ghost' | 'light'
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'solid',
  className = '',
  disabled = false,
  ariaLabel,
  target,
  rel,
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10
    setPos({ x, y })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  const base =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3.5 font-sans text-[12px] font-semibold tracking-[0.01em] transition-colors duration-300 select-none'
  const variants = {
    solid:
      'bg-brand text-white shadow-[0_10px_40px_-10px_var(--glow)] hover:shadow-[0_16px_50px_-8px_var(--glow)]',
    ghost:
      'border border-line2 bg-transparent text-ink hover:border-accent hover:text-accent',
    light:
      'bg-paper text-ink shadow-[0_10px_40px_-12px_rgba(0,0,0,0.35)] hover:bg-white',
  }

  const content = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </>
  )

  const props = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    className: `${base} ${variants[variant] || variants.solid} ${className}`,
    'aria-label': ariaLabel,
    'aria-disabled': disabled || undefined,
  }

  if (href) {
    return (
      <motion.a
        {...props}
        href={href}
        target={target}
        rel={target === '_blank' ? rel || 'noreferrer noopener' : rel}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      {...props}
      type={type}
      onClick={onClick}
      disabled={disabled}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      {content}
    </motion.button>
  )
}

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function Counter({
  to,
  from = 0,
  duration = 1.9,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, amount: 0.6 })
  const isStatic =
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('static-preview')
  const [value, setValue] = useState(isStatic ? to : from)

  useEffect(() => {
    if (isStatic) {
      setValue(to)
      return undefined
    }
    if (!inView) {
      setValue(from)
      return undefined
    }
    let raf
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(from + (to - from) * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, from, duration, isStatic])

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-US')

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

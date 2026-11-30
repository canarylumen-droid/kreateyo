import { motion } from 'framer-motion'

export default function Reveal({
  children,
  delay = 0,
  y = 28,
  blur = true,
  once = true,
  amount = 0.2,
  duration = 0.7,
  className = '',
  ...rest
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(10px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

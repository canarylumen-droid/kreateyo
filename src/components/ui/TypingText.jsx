import { useEffect, useState } from 'react'

export default function TypingText({
  phrases,
  className = '',
  typeSpeed = 55,
  deleteSpeed = 26,
  pause = 1700,
}) {
  const isStatic =
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('static-preview')
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(isStatic ? phrases[0] : '')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    if (isStatic) return undefined
    const phrase = phrases[index]
    let timer

    if (phase === 'typing') {
      if (text.length < phrase.length) {
        timer = setTimeout(() => setText(phrase.slice(0, text.length + 1)), typeSpeed)
      } else {
        timer = setTimeout(() => setPhase('deleting'), pause)
      }
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => setText(text.slice(0, -1)), deleteSpeed)
      } else {
        const next = (index + 1) % phrases.length
        setIndex(next)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timer)
  }, [text, phase, index, phrases, typeSpeed, deleteSpeed, pause, isStatic])

  return (
    <span className={className}>
      {text}
      <span className="caret" />
    </span>
  )
}

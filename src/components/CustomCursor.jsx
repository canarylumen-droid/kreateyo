import { useEffect, useRef } from 'react'

/**
 * Audnix-style arrow cursor + cyan click ripple.
 * Desktop/fine-pointer only. Text fields fall back to the native I-beam.
 */
export default function CustomCursor() {
  const cursorRef = useRef(null)
  const layerRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const cursor = cursorRef.current
    const layer = layerRef.current
    if (!cursor || !layer) return undefined

    let x = -100
    let y = -100

    const onMove = (event) => {
      x = event.clientX
      y = event.clientY
      const target = event.target instanceof Element ? event.target : null
      const editable = target ? target.closest('input, textarea, select') : null
      cursor.style.opacity = editable ? '0' : '1'
      cursor.dataset.active = target?.closest('a, button, [role="button"]') ? 'true' : 'false'
      cursor.style.transform = `translate3d(${x - 5}px, ${y - 3}px, 0)`
    }

    const onDown = () => {
      const ripple = document.createElement('span')
      ripple.className = 'audnix-ripple'
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`
      layer.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
    }

    const hide = () => {
      cursor.style.opacity = '0'
    }
    const show = () => {
      cursor.style.opacity = '1'
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown, { passive: true })
    document.addEventListener('mouseleave', hide)
    document.addEventListener('mouseenter', show)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseleave', hide)
      document.removeEventListener('mouseenter', show)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} id="audnix-cursor" aria-hidden="true">
        <svg
          className="cursor-glyph"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.5 3L5.5 19L9.5 15L13 22L15 21L11.5 14L17.5 14L5.5 3Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div ref={layerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998]" />
    </>
  )
}

import { useEffect, useRef } from 'react'

/**
 * Brand hand cursor + click ripple.
 * Desktop/fine-pointer only. Text fields fall back to the native I-beam.
 * The position is written in a single requestAnimationFrame, and hover
 * changes are only applied when the hovered element changes.
 */
export default function CustomCursor() {
  const cursorRef = useRef(null)
  const layerRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduce.matches) return undefined

    const cursor = cursorRef.current
    const layer = layerRef.current
    if (!cursor || !layer) return undefined

    const root = document.documentElement
    root.classList.add('custom-cursor-ready')

    let targetX = -100
    let targetY = -100
    let lastTarget = null
    let active = false

    const updateHover = (target) => {
      if (target === lastTarget) return
      lastTarget = target
      const editable = target?.closest('input, textarea, select')
      cursor.style.opacity = editable ? '0' : '1'
      const nextActive = Boolean(target?.closest('a, button, [role="button"], [data-cursor-active]'))
      if (nextActive !== active) {
        active = nextActive
        cursor.dataset.active = active ? 'true' : 'false'
      }
    }

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      // Direct transform keeps the cursor attached to the pointer even when
      // the compositor throttles requestAnimationFrame in a background tab.
      cursor.style.transform = `translate3d(${targetX - 10}px, ${targetY - 7}px, 0)`
      updateHover(event.target instanceof Element ? event.target : null)
    }

    const onDown = (event) => {
      if (event.button !== 0) return
      while (layer.childElementCount >= 5) layer.firstElementChild?.remove()
      const ripple = document.createElement('span')
      ripple.className = 'audnix-ripple'
      ripple.style.left = `${event.clientX}px`
      ripple.style.top = `${event.clientY}px`
      layer.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
    }

    const hide = () => {
      cursor.style.opacity = '0'
    }
    const show = () => {
      cursor.style.opacity = '1'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('mouseleave', hide)
    document.addEventListener('mouseenter', show)

    return () => {
      root.classList.remove('custom-cursor-ready')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('mouseleave', hide)
      document.removeEventListener('mouseenter', show)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} id="audnix-cursor" aria-hidden="true">
        <svg
          className="cursor-glyph"
          width="29"
          height="29"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#FFFFFF"
            d="M11.3,20.4c-0.3-0.4-0.6-1.1-1.2-2c-0.3-0.5-1.2-1.5-1.5-1.9c-0.2-0.4-0.2-0.6-0.1-1c0.1-0.6,0.7-1.1,1.4-1.1
              c0.5,0,1,0.4,1.4,0.7c0.2,0.2,0.5,0.6,0.7,0.8c0.2,0.2,0.2,0.3,0.4,0.5c0.2,0.3,0.3,0.5,0.2,0.1c-0.1-0.5-0.2-1.3-0.4-2.1
              c-0.1-0.6-0.2-0.7-0.3-1.1c-0.1-0.5-0.2-0.8-0.3-1.3c-0.1-0.3-0.2-1.1-0.3-1.5c-0.1-0.5-0.1-1.4,0.3-1.8c0.3-0.3,0.9-0.4,1.3-0.2
              c0.5,0.3,0.8,1,0.9,1.3c0.2,0.5,0.4,1.2,0.5,2c0.2,1,0.5,2.5,0.5,2.8c0-0.4-0.1-1.1,0-1.5c0.1-0.3,0.3-0.7,0.7-0.8
              c0.3-0.1,0.6-0.1,0.9-0.1c0.3,0.1,0.6,0.3,0.8,0.5c0.4,0.6,0.4,1.9,0.4,1.8c0.1-0.4,0.1-1.2,0.3-1.6c0.1-0.2,0.5-0.4,0.7-0.5
              c0.3-0.1,0.7-0.1,1,0c0.2,0,0.6,0.3,0.7,0.5c0.2,0.3,0.3,1.3,0.4,1.7c0,0.1,0.1-0.4,0.3-0.7c0.4-0.6,1.8-0.8,1.9,0.6c0,0.7,0,0.6,0,1.1
              c0,0.5,0,0.8,0,1.2c0,0.4-0.1,1.3-0.2,1.7c-0.1,0.3-0.4,1-0.7,1.4c0,0-1.1,1.2-1.2,1.8c-0.1,0.6-0.1,0.6-0.1,1c0,0.4,0.1,0.9,0.1,0.9
              s-0.8,0.1-1.2,0c-0.4-0.1-0.9-0.8-1-1.1c-0.2-0.3-0.5-0.3-0.7,0c-0.2,0.4-0.7,1.1-1.1,1.1c-0.7,0.1-2.1,0-3.1,0c0,0,0.2-1-0.2-1.4
              c-0.3-0.3-0.8-0.8-1.1-1.1L11.3,20.4z"
          />
          <path
            fill="none"
            stroke="#000000"
            strokeWidth="0.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.3,20.4c-0.3-0.4-0.6-1.1-1.2-2c-0.3-0.5-1.2-1.5-1.5-1.9c-0.2-0.4-0.2-0.6-0.1-1c0.1-0.6,0.7-1.1,1.4-1.1
              c0.5,0,1,0.4,1.4,0.7c0.2,0.2,0.5,0.6,0.7,0.8c0.2,0.2,0.2,0.3,0.4,0.5c0.2,0.3,0.3,0.5,0.2,0.1c-0.1-0.5-0.2-1.3-0.4-2.1
              c-0.1-0.6-0.2-0.7-0.3-1.1c-0.1-0.5-0.2-0.8-0.3-1.3c-0.1-0.3-0.2-1.1-0.3-1.5c-0.1-0.5-0.1-1.4,0.3-1.8c0.3-0.3,0.9-0.4,1.3-0.2
              c0.5,0.3,0.8,1,0.9,1.3c0.2,0.5,0.4,1.2,0.5,2c0.2,1,0.5,2.5,0.5,2.8c0-0.4-0.1-1.1,0-1.5c0.1-0.3,0.3-0.7,0.7-0.8
              c0.3-0.1,0.6-0.1,0.9-0.1c0.3,0.1,0.6,0.3,0.8,0.5c0.4,0.6,0.4,1.9,0.4,1.8c0.1-0.4,0.1-1.2,0.3-1.6c0.1-0.2,0.5-0.4,0.7-0.5
              c0.3-0.1,0.7-0.1,1,0c0.2,0,0.6,0.3,0.7,0.5c0.2,0.3,0.3,1.3,0.4,1.7c0,0.1,0.1-0.4,0.3-0.7c0.4-0.6,1.8-0.8,1.9,0.6c0,0.7,0,0.6,0,1.1
              c0,0.5,0,0.8,0,1.2c0,0.4-0.1,1.3-0.2,1.7c-0.1,0.3-0.4,1-0.7,1.4c0,0-1.1,1.2-1.2,1.8c-0.1,0.6-0.1,0.6-0.1,1c0,0.4,0.1,0.9,0.1,0.9
              s-0.8,0.1-1.2,0c-0.4-0.1-0.9-0.8-1-1.1c-0.2-0.3-0.5-0.3-0.7,0c-0.2,0.4-0.7,1.1-1.1,1.1c-0.7,0.1-2.1,0-3.1,0c0,0,0.2-1-0.2-1.4
              c-0.3-0.3-0.8-0.8-1.1-1.1L11.3,20.4z"
          />
          <line x1="19.6" y1="20.7" x2="19.6" y2="17.3" stroke="#000000" strokeWidth="0.75" strokeLinecap="round" />
          <line x1="17.6" y1="20.7" x2="17.5" y2="17.3" stroke="#000000" strokeWidth="0.75" strokeLinecap="round" />
          <line x1="15.6" y1="17.3" x2="15.6" y2="20.7" stroke="#000000" strokeWidth="0.75" strokeLinecap="round" />
        </svg>
      </div>
      <div ref={layerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998]" />
    </>
  )
}

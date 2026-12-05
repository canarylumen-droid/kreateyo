import { useEffect, useRef } from 'react'
import { isLowPowerDevice } from '../lib/device'

/**
 * Torch light for the hero. Coordinates are cached and painted once per
 * animation frame; no layout reads on pointermove. Low-power devices get a
 * lighter version with the halo and grid glow disabled.
 */
export default function HeroTorch({ hostRef }) {
  const auraRef = useRef(null)
  const coreRef = useRef(null)
  const haloRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let lite = isLowPowerDevice()
    if (lite) host.dataset.torchLite = 'true'

    let rect = host.getBoundingClientRect()
    const target = {
      x: rect.width * 0.42,
      y: Math.min(rect.height * 0.38, 460),
    }
    const smooth = { ...target }
    let raf = 0
    let scrollRaf = 0
    let slowFrames = 0
    let lastFrame = 0

    const apply = () => {
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${target.x - 160}px, ${target.y - 160}px, 0)`
      }
      if (!lite) {
        if (haloRef.current) {
          haloRef.current.style.transform = `translate3d(${smooth.x - 200}px, ${smooth.y - 200}px, 0)`
        }
        if (gridRef.current) {
          gridRef.current.style.setProperty('--tx', `${target.x}px`)
          gridRef.current.style.setProperty('--ty', `${target.y}px`)
        }
      }
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${smooth.x - 420}px, ${smooth.y - 420}px, 0)`
      }
    }

    const render = (now) => {
      raf = 0
      if (!lite && lastFrame) {
        if (now - lastFrame > 30) slowFrames += 1
        else slowFrames = Math.max(0, slowFrames - 1)
        if (slowFrames >= 6) {
          lite = true
          host.dataset.torchLite = 'true'
          if (haloRef.current) haloRef.current.style.opacity = '0'
          if (gridRef.current) gridRef.current.style.opacity = '0'
        }
      }
      lastFrame = now
      smooth.x += (target.x - smooth.x) * 0.24
      smooth.y += (target.y - smooth.y) * 0.24
      apply()
      if (Math.abs(target.x - smooth.x) > 0.15 || Math.abs(target.y - smooth.y) > 0.15) {
        raf = requestAnimationFrame(render)
      }
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }

    const show = () => {
      if (auraRef.current) auraRef.current.style.opacity = '1'
      for (const ref of [coreRef, haloRef, gridRef]) {
        if (ref.current) ref.current.style.opacity = '1'
      }
    }

    const idle = () => {
      if (auraRef.current) auraRef.current.style.opacity = '0.8'
      for (const ref of [coreRef, haloRef, gridRef]) {
        if (ref.current) ref.current.style.opacity = '0'
      }
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
      lastFrame = 0
      slowFrames = 0
    }

    const onPointerMove = (event) => {
      target.x = event.clientX - rect.left
      target.y = event.clientY - rect.top
      // Keep the core and grid attached to the pointer even if rAF is throttled.
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${target.x - 160}px, ${target.y - 160}px, 0)`
      }
      if (!lite && gridRef.current) {
        gridRef.current.style.setProperty('--tx', `${target.x}px`)
        gridRef.current.style.setProperty('--ty', `${target.y}px`)
      }
      show()
      schedule()
    }

    const onPointerEnter = () => {
      rect = host.getBoundingClientRect()
      show()
      schedule()
    }

    const onPointerLeave = () => {
      idle()
    }

    const updateRect = () => {
      rect = host.getBoundingClientRect()
    }

    const onScroll = () => {
      if (scrollRaf) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        updateRect()
      })
    }

    apply()
    idle()
    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerenter', onPointerEnter, { passive: true })
    host.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateRect)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerenter', onPointerEnter)
      host.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateRect)
      delete host.dataset.torchLite
    }
  }, [hostRef])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={auraRef}
        className="torch-aura h-[840px] w-[840px]"
        style={{ background: 'radial-gradient(circle, var(--torch-aura), transparent 64%)' }}
      />
      <div
        ref={coreRef}
        className="torch-core h-[320px] w-[320px]"
        style={{ background: 'radial-gradient(circle, var(--torch-core), transparent 66%)' }}
      />
      <div
        ref={haloRef}
        className="torch-halo h-[400px] w-[400px]"
        style={{
          background:
            'radial-gradient(circle at center, transparent 42%, var(--torch-ring) 54%, transparent 64%)',
        }}
      />
      <div
        ref={gridRef}
        className="torch-grid"
        style={{
          WebkitMaskImage:
            'radial-gradient(circle 260px at var(--tx, 42%) var(--ty, 38%), #000 0%, transparent 76%)',
          maskImage:
            'radial-gradient(circle 260px at var(--tx, 42%) var(--ty, 38%), #000 0%, transparent 76%)',
        }}
      />
    </div>
  )
}

import { useEffect, useRef } from 'react'

/**
 * Torch light for the hero: a soft aura that follows with a little trail,
 * a tight core that tracks the pointer exactly, and a brighter grid patch
 * revealed under the pointer. GPU transforms only for the orbs; the grid
 * mask uses two CSS variables.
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

    const hostRect = host.getBoundingClientRect()
    const target = { x: hostRect.width * 0.42, y: Math.min(hostRect.height * 0.38, 460) }
    const smooth = { ...target }
    let raf

    const layers = [auraRef, coreRef, haloRef, gridRef]

    const show = () => {
      for (const ref of layers) {
        if (ref.current) ref.current.style.opacity = '1'
      }
    }

    const idle = () => {
      if (auraRef.current) auraRef.current.style.opacity = '0.8'
      for (const ref of [coreRef, haloRef, gridRef]) {
        if (ref.current) ref.current.style.opacity = '0'
      }
    }

    const place = (x, y) => {
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`
      }
      if (gridRef.current) {
        gridRef.current.style.setProperty('--tx', `${x}px`)
        gridRef.current.style.setProperty('--ty', `${y}px`)
      }
    }

    const onPointerMove = (event) => {
      const rect = host.getBoundingClientRect()
      target.x = event.clientX - rect.left
      target.y = event.clientY - rect.top
      place(target.x, target.y)
      show()
    }

    const onPointerLeave = () => {
      idle()
    }

    const loop = () => {
      smooth.x += (target.x - smooth.x) * 0.34
      smooth.y += (target.y - smooth.y) * 0.34
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${smooth.x - 420}px, ${smooth.y - 420}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    place(target.x, target.y)
    idle()
    raf = requestAnimationFrame(loop)

    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerleave', onPointerLeave)
    return () => {
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      cancelAnimationFrame(raf)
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

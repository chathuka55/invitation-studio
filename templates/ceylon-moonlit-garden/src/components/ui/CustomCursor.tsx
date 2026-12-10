import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import './chrome.css'

/**
 * A soft gold halo that trails the pointer on mouse/trackpad devices only.
 * The system cursor stays visible; this is purely decorative.
 */
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!fine.matches || !ring.current || !dot.current) return
    const r = ring.current
    const d = dot.current
    const rx = gsap.quickTo(r, 'x', { duration: 0.55, ease: 'power3.out' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.55, ease: 'power3.out' })
    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power2.out' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power2.out' })
    let shown = false

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (!shown) {
        shown = true
        gsap.set([r, d], { x: e.clientX, y: e.clientY })
        gsap.to([r, d], { autoAlpha: 1, duration: 0.4 })
      }
      rx(e.clientX)
      ry(e.clientY)
      dx(e.clientX)
      dy(e.clientY)
      const hot = (e.target as Element | null)?.closest('a, button, input, textarea, label, [role="button"]')
      r.classList.toggle('is-hot', !!hot)
    }
    const leave = () => {
      shown = false
      gsap.to([r, d], { autoAlpha: 0, duration: 0.3 })
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

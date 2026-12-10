import { useEffect, useRef, useState, type RefObject } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../../lib/gsap'

export interface SceneLink {
  id: string
  label: string
  /** optional Sinhala label */
  si?: string
}

/**
 * Page-level scroll wiring:
 *  - drives the gold progress hairline directly (no React state per scroll event)
 *  - reports which scene is active, updating state only when the scene changes
 *  - refreshes ScrollTrigger once fonts and layout settle
 */
export function useScrollScenes(enabled: boolean, scenes: SceneLink[], progressRef: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(scenes[0]?.id ?? '')
  const activeRef = useRef(active)

  useGSAP(
    () => {
      if (!enabled) return
      const bar = progressRef.current
      if (bar) {
        const setX = gsap.quickSetter(bar, 'scaleX')
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => setX(self.progress),
        })
      }
      scenes.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive && activeRef.current !== id) {
              activeRef.current = id
              setActive(id)
            }
          },
        })
      })
    },
    { dependencies: [enabled] },
  )

  useEffect(() => {
    if (!enabled) return
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => undefined)
    const t = window.setTimeout(refresh, 600)
    window.addEventListener('load', refresh)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('load', refresh)
    }
  }, [enabled])

  return active
}

/** Smoothly scroll to a scene by id (native smooth scroll, respects reduced motion). */
export function scrollToScene(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // pinned sections are wrapped in a pin-spacer; scroll to its top
  const target = (el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el) as HTMLElement
  const y = target.getBoundingClientRect().top + window.scrollY
  window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
}

import type { RefObject } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'

/**
 * Scroll-linked parallax for children marked data-speed="…".
 * Positive speed drifts up faster than the page, negative drifts down.
 * Transform-only (GPU friendly) and switched off for reduced motion.
 */
export function useParallax(scope: RefObject<HTMLElement | null>, strength = 1) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const k = ctx.conditions?.mobile ? 0.5 : 1
        root.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
          const speed = parseFloat(el.dataset.speed ?? '0') * strength * k
          gsap.fromTo(
            el,
            { yPercent: speed * 12 },
            {
              yPercent: speed * -12,
              ease: 'none',
              scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })
    },
    { scope, dependencies: [] },
  )
}

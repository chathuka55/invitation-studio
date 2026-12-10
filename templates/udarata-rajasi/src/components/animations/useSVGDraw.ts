import type { RefObject } from 'react'
import { gsap, useGSAP, splitMasked, MQ } from '../../lib/gsap'

interface Options {
  start?: string
  delay?: number
}

/**
 * Scroll-triggered reveal for a scope:
 *   [data-reveal="draw"]  → every [data-draw] stroke inside draws itself (stroke-dashoffset via DrawSVG)
 *   [data-reveal="lines"] → SplitText lines rise from masks
 *   [data-reveal="fade"]  → soft rise + fade
 * Built inside useGSAP (gsap.context): no duplicate ScrollTriggers across re-renders, full cleanup.
 */
export function useSVGDraw(scope: RefObject<HTMLElement | null>, opts: Options = {}) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: opts.start ?? 'top 78%', once: true }, delay: opts.delay ?? 0 })
        root.querySelectorAll<SVGElement>('[data-reveal="draw"]').forEach((svg, i) => {
          tl.from(svg.querySelectorAll('[data-draw]'), { drawSVG: '0%', duration: 2, ease: 'power2.inOut', stagger: 0.012 }, i * 0.1)
        })
        root.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el, i) => {
          const split = splitMasked(el, { type: 'lines', mask: 'lines' })
          tl.from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, 0.15 + i * 0.12)
        })
        const fades = root.querySelectorAll('[data-reveal="fade"]')
        if (fades.length) tl.from(fades, { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.1 }, 0.1)
      })
    },
    { scope, dependencies: [] },
  )
}

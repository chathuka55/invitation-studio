import type { RefObject } from 'react'
import { gsap, useGSAP, splitMasked, MQ } from '../../lib/gsap'

interface Options {
  /** ScrollTrigger start, default "top 80%" */
  start?: string
  /** Element that triggers the reveal (defaults to the scope itself) */
  trigger?: RefObject<HTMLElement | null>
  /** Set false to build the reveal paused, e.g. to play it from a timeline */
  scroll?: boolean
  delay?: number
}

/**
 * Reveals marked children of `scope` when it scrolls into view:
 *   data-reveal="lines" → SplitText lines rise out of clipping masks
 *   data-reveal="fade"  → soft rise + fade
 *   data-reveal="draw"  → (svg) gold strokes draw themselves
 *   .divider            → same as draw
 * Everything is created inside a gsap.context via useGSAP, so React re-renders
 * and StrictMode never create duplicate ScrollTriggers, and all is reverted on unmount.
 */
export function useTextReveal(scope: RefObject<HTMLElement | null>, opts: Options = {}) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}`, reduce: MQ.reduce }, (ctx) => {
        if (ctx.conditions?.reduce) return
        const trigger = opts.trigger?.current ?? root
        const st = { trigger, start: opts.start ?? 'top 80%', once: true }
        const tl = gsap.timeline({ scrollTrigger: opts.scroll === false ? undefined : st, delay: opts.delay ?? 0 })

        const fades = root.querySelectorAll<HTMLElement>('[data-reveal="fade"]')
        const lines = root.querySelectorAll<HTMLElement>('[data-reveal="lines"]')
        const draws = root.querySelectorAll<SVGSVGElement>('[data-reveal="draw"], svg.divider')

        lines.forEach((el, i) => {
          const split = splitMasked(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
          tl.from(split.lines, { yPercent: 115, duration: 1.25, stagger: 0.12, ease: 'expo.out' }, i * 0.12 + 0.05)
        })
        if (fades.length) tl.from(fades, { y: 26, autoAlpha: 0, duration: 1.2, stagger: 0.12 }, 0)
        draws.forEach((svg) => {
          tl.from(svg.querySelectorAll('[data-draw]'), { drawSVG: '50% 50%', duration: 1.6, ease: 'power2.inOut', stagger: 0.02 }, 0.2)
        })
      })
    },
    { scope, dependencies: [] },
  )
}

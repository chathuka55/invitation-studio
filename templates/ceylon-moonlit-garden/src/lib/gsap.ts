import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP)

// Mobile browsers resize the viewport when the address bar hides; ignoring that
// keeps pinned scenes from jumping on phones (WhatsApp in-app browser included).
ScrollTrigger.config({ ignoreMobileResize: true })

gsap.defaults({ ease: 'power3.out', duration: 1 })

/** Breakpoint/motion conditions shared by every gsap.matchMedia() call. */
export const MQ = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const

export { gsap, ScrollTrigger, SplitText, useGSAP }

/**
 * SplitText with masks that leave room for ascenders, descenders (g, j, y)
 * and italic overhangs, so revealed words are never clipped.
 */
export function splitMasked(target: gsap.TweenTarget, vars: SplitText.Vars): SplitText {
  const split = SplitText.create(target as Element, vars)
  for (const m of split.masks as HTMLElement[]) {
    m.style.paddingBlock = '0.14em 0.34em'
    m.style.marginBlock = '-0.14em -0.34em'
    m.style.paddingInline = '0.12em'
    m.style.marginInline = '-0.12em'
  }
  return split
}

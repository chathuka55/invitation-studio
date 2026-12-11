import type { RefObject } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/random'

interface Options {
  onReveal: () => void
  onDone: () => void
}

/** Intro + opening choreography for the royal envelope. Returns a context-safe `open`. */
export function useEnvelopeAnimation(root: RefObject<HTMLElement | null>, { onReveal, onDone }: Options) {
  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.renv-frame .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 2.6, ease: 'power2.inOut', stagger: 0.006 }, 0)
        .from('.renv-frame .liyawel-band', { clipPath: 'inset(0 50% 0 50%)', duration: 2.2, ease: 'power2.inOut' }, 0.4)
        .from('.renv-sri', { autoAlpha: 0, scale: 0.8, duration: 1.8, ease: 'expo.out' }, 0.3)
        .from('.renv-top > :not(.renv-sri)', { autoAlpha: 0, y: 16, duration: 1.2, stagger: 0.12 }, 0.7)
        .from('.renv', { autoAlpha: 0, y: 40, duration: 1.6, ease: 'expo.out' }, 0.5)
        .from('.renv__seal', { autoAlpha: 0, scale: 0.5, rotation: -40, duration: 1.3, ease: 'back.out(1.7)' }, 1.1)
        .from('.renv-cta, .renv-hint', { autoAlpha: 0, y: 14, duration: 1, stagger: 0.1 }, 1.3)
    },
    { scope: root },
  )

  const open = contextSafe(() => {
    const el = root.current
    if (!el || el.classList.contains('is-opening')) return
    el.classList.add('is-opening')
    if (prefersReducedMotion()) {
      onReveal()
      gsap.to(el, { autoAlpha: 0, duration: 0.5, onComplete: onDone })
      return
    }
    const env = el.querySelector<HTMLElement>('.renv')!
    const toCenter = () => {
      const r = env.getBoundingClientRect()
      return window.innerHeight / 2 - (r.top + r.height / 2)
    }
    gsap.killTweensOf('.renv, .renv__seal, .renv-cta, .renv-hint')
    gsap
      .timeline({ defaults: { ease: 'power3.inOut' }, onComplete: onDone })
      .to('.renv-cta, .renv-hint', { autoAlpha: 0, y: 10, duration: 0.4 }, 0)
      // the seal turns, lifts and releases the flap
      .to('.renv__seal', { rotation: 120, scale: 1.18, duration: 0.8, ease: 'power2.inOut' }, 0)
      .to('.renv__seal-glow', { scale: 2.4, autoAlpha: 0, duration: 0.9 }, 0.2)
      .to('.renv__seal', { y: -40, scale: 0.6, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, 0.7)
      .to('.renv__flap-shadow', { autoAlpha: 0, duration: 0.35, ease: 'power1.out' }, 0.8)
      .to('.renv__flap', { rotationX: 180, transformPerspective: 1400, duration: 1.1, ease: 'power2.inOut' }, 0.85)
      .set('.renv__flap', { zIndex: 1 }, 1.4)
      .to('.renv__card', { yPercent: -54, duration: 1.15, ease: 'power3.out' }, 1.6)
      .from('.renv__card .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 1.8, ease: 'power2.inOut', stagger: 0.004 }, 1.7)
      .set('.renv__card', { zIndex: 8 }, 2.7)
      .to('.renv-top', { autoAlpha: 0, y: -20, duration: 0.8 }, 2.4)
      .to(['.renv__back', '.renv__pocket', '.renv__grain', '.renv__flap'], { y: () => window.innerHeight * 0.75, autoAlpha: 0, duration: 1.1, ease: 'power3.in', stagger: 0.04 }, 2.7)
      .to('.renv__card', { yPercent: 0, y: toCenter, scale: 1.16, duration: 1.3 }, 2.75)
      .to('.renv-frame', { scale: 1.06, autoAlpha: 0, duration: 1.4 }, 3.4)
      .to('.renv__card', { scale: 2.3, autoAlpha: 0, duration: 1.2, ease: 'power2.in' }, 4.1)
      .add(onReveal, 4.25)
      .to(el, { autoAlpha: 0, duration: 0.9, ease: 'power1.inOut' }, 4.7)
  })

  return open
}

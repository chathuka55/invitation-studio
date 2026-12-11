import type { RefObject } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/random'

interface Options {
  /** Called when the garden should start revealing beneath the envelope. */
  onReveal: () => void
  /** Called when the envelope scene has fully left the screen. */
  onDone: () => void
}

/**
 * Builds the envelope's intro and opening choreography.
 * Returns `open`, a context-safe handler to call from the click.
 */
export function useEnvelopeAnimation(root: RefObject<HTMLElement | null>, { onReveal, onDone }: Options) {
  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Intro: botanicals draw in, the envelope settles, hints fade up.
      const intro = gsap.timeline({ delay: 0.15 })
      intro
        .from('.env-corner [data-draw]', { drawSVG: '0%', duration: 2.4, ease: 'power2.inOut', stagger: 0.008 }, 0)
        .from('.env', { y: 40, autoAlpha: 0, rotation: -2, duration: 1.6, ease: 'expo.out' }, 0.2)
        .from('.env-scene__top > *', { y: 18, autoAlpha: 0, duration: 1.2, stagger: 0.12 }, 0.5)
        .from('.env-cta, .env-tap', { y: 14, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.1)
        .from('.env__seal', { scale: 0.6, autoAlpha: 0, duration: 1.1, ease: 'back.out(1.8)' }, 0.9)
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

    const env = el.querySelector<HTMLElement>('.env')!
    const toCenter = () => {
      const r = env.getBoundingClientRect()
      return window.innerHeight / 2 - (r.top + r.height / 2)
    }

    gsap.killTweensOf('.env, .env__seal, .env-cta, .env-tap')
    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: onDone })
    tl.to('.env-cta, .env-tap', { autoAlpha: 0, y: 10, duration: 0.45, stagger: 0.05 }, 0)
      .to('.env', { rotation: 0.9, duration: 0.07, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.05)
      .to('.seal-glow', { scale: 2.6, autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, 0.15)
      .to('.seal-half--l', { xPercent: -42, yPercent: 46, rotation: -26, autoAlpha: 0, duration: 1, ease: 'power2.in' }, 0.3)
      .to('.seal-half--r', { xPercent: 42, yPercent: 52, rotation: 24, autoAlpha: 0, duration: 1, ease: 'power2.in' }, 0.3)
      .to('.env__flap-shadow', { autoAlpha: 0, duration: 0.35, ease: 'power1.out' }, 0.6)
      .to('.env__flap', { rotationX: 180, transformPerspective: 1400, duration: 1.15, ease: 'power2.inOut' }, 0.6)
      .set('.env__flap', { zIndex: 1 }, 1.2)
      .to('.env__card', { yPercent: -54, duration: 1.15, ease: 'power3.out' }, 1.45)
      .set('.env__card', { zIndex: 8 }, 2.55)
      .to('.env-scene__top', { autoAlpha: 0, y: -20, duration: 0.8 }, 2.3)
      .to(['.env__back', '.env__pocket', '.env__grain', '.env__flap'], { y: () => window.innerHeight * 0.75, autoAlpha: 0, duration: 1.15, ease: 'power3.in', stagger: 0.04 }, 2.5)
      .to('.env__card', { yPercent: 0, y: toCenter, scale: 1.16, duration: 1.3, ease: 'power3.inOut' }, 2.55)
      .to('.env-corner', { scale: 1.12, autoAlpha: 0, duration: 1.3, stagger: 0.05 }, 2.5)
      .to('.env-scene__night', { autoAlpha: 1, duration: 1.5, ease: 'power2.inOut' }, 3.4)
      .to('.env__card', { scale: 2.4, autoAlpha: 0, duration: 1.3, ease: 'power2.in' }, 3.85)
      .add(onReveal, 4.0)
      .to(el, { autoAlpha: 0, duration: 0.9, ease: 'power1.inOut' }, 4.6)
  })

  return open
}

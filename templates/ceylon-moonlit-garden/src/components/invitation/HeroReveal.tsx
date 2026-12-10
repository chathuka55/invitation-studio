import { useEffect, useRef } from 'react'
import { gsap, useGSAP, splitMasked, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { weddingDate } from '../../lib/date'
import { FloralCorner } from '../ui/BotanicalIllustration'
import Particles from '../ui/Particles'
import PhotoImage from '../ui/PhotoImage'
import { FarLayer, MidLayer, SkyLayer } from './art/GardenArt'
import './HeroReveal.css'

/** Scene 02 — The Grand Reveal: a wedding-film title sequence. */
export default function HeroReveal({ play }: { play: boolean }) {
  const root = useRef<HTMLElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        const names = splitMasked('.hero__name', { type: 'chars', mask: 'chars' })
        const t = gsap.timeline({ paused: true })
        t.from('.hero__bg', { scale: 1.22, autoAlpha: 0, duration: 3.2, ease: 'power2.out' }, 0)
          .from('.hero__corner [data-draw]', { drawSVG: '0%', duration: 2.6, ease: 'power2.inOut', stagger: 0.006 }, 0.3)
          .from('.hero__kicker', { autoAlpha: 0, letterSpacing: '0.7em', duration: 2, ease: 'power3.out' }, 0.6)
          .from(names.chars.slice(0, invitation.bride.firstName.length), { yPercent: 115, rotate: 6, duration: 1.5, ease: 'expo.out', stagger: 0.055 }, 0.9)
          .from('.hero__surname--bride', { autoAlpha: 0, y: 10, duration: 1 }, 1.5)
          .from('.hero__rule [data-draw]', { drawSVG: '50% 50%', duration: 1.4, ease: 'power2.inOut' }, 1.3)
          .from('.hero__and', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power2.inOut' }, 1.45)
          .from(names.chars.slice(invitation.bride.firstName.length), { yPercent: 115, rotate: 6, duration: 1.5, ease: 'expo.out', stagger: 0.055 }, 1.75)
          .from('.hero__surname--groom', { autoAlpha: 0, y: 10, duration: 1 }, 2.35)
          .from('.hero__lede', { autoAlpha: 0, y: 20, duration: 1.4 }, 2.35)
          .from('.hero__date > *', { autoAlpha: 0, y: 14, duration: 1.2, stagger: 0.1 }, 2.6)
          .from('.hero__scroll', { autoAlpha: 0, y: -10, duration: 1 }, 3.2)
        tl.current = t

        // Drift the title away as the guest scrolls into the garden.
        gsap.to('.hero__content', {
          yPercent: -18,
          autoAlpha: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('.hero__bg', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        return () => {
          tl.current = null
        }
      })
    },
    { scope: root },
  )

  useEffect(() => {
    if (play) tl.current?.restart()
  }, [play])

  const { bride, groom } = invitation
  return (
    <section id="welcome" ref={root} className="hero night" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        {invitation.heroImage ? (
          <>
            <PhotoImage className="hero__photo" photo={invitation.heroImage} width={1600} height={901} priority />
            <span className="hero__grade" />
          </>
        ) : (
          <>
            <SkyLayer moon={null} />
            <FarLayer />
            <MidLayer />
          </>
        )}
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <Particles kind="fireflies" density={0.7} />

      <FloralCorner className="hero__corner hero__corner--tl" seed={11} />
      <FloralCorner className="hero__corner hero__corner--tr" seed={13} flipX />

      <div className="hero__content">
        <p className="eyebrow hero__kicker">Together with their families</p>
        <h1 id="hero-title" className="hero__names">
          <span className="hero__person">
            <span className="hero__name">{bride.firstName}</span>
            <span className="hero__surname hero__surname--bride">{bride.lastName}</span>
          </span>
          <span className="hero__and-row" aria-hidden="true">
            <svg className="hero__rule" viewBox="0 0 120 10" fill="none" stroke="var(--gold)" strokeWidth="1">
              <path data-draw d="M0 5H104" />
              <path data-draw d="M104 5l6-4 6 4-6 4z" />
            </svg>
            <span className="hero__and script">and</span>
            <svg className="hero__rule hero__rule--r" viewBox="0 0 120 10" fill="none" stroke="var(--gold)" strokeWidth="1">
              <path data-draw d="M120 5H16" />
              <path data-draw d="M16 5l-6-4-6 4 6 4z" />
            </svg>
          </span>
          <span className="sr-only"> and </span>
          <span className="hero__person">
            <span className="hero__name">{groom.firstName}</span>
            <span className="hero__surname hero__surname--groom">{groom.lastName}</span>
          </span>
        </h1>
        <p className="hero__lede">Joyfully invite you to celebrate their wedding</p>
        <p className="hero__date">
          <span>{weddingDate.weekday}</span>
          <span className="hero__dot" aria-hidden="true" />
          <span>
            {weddingDate.day} {weddingDate.month} {weddingDate.year}
          </span>
          <span className="hero__dot" aria-hidden="true" />
          <span>{invitation.venue.location}</span>
        </p>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll into the garden</span>
        <i />
      </div>
    </section>
  )
}

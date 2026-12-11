import { useEffect, useRef } from 'react'
import { gsap, useGSAP, splitMasked, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { weddingDate } from '../../lib/date'
import { LiyawelCorner, LiyawelDivider } from '../decorations/Liyawel'
import { SunMoon } from '../decorations/KandyanOrnament'
import PhotoImage from '../ui/PhotoImage'
import Particles from '../ui/Particles'
import './RoyalReveal.css'

/** Scene 02 — The Grand Kandyan Reveal: the painted procession behind a gold-framed title. */
export default function RoyalReveal({ play }: { play: boolean }) {
  const root = useRef<HTMLElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const { bride, groom, media, venue } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        const names = splitMasked('.reveal__name', { type: 'chars', mask: 'chars' })
        const n = bride.firstName.length
        tl.current = gsap
          .timeline({ paused: true })
          .from('.reveal__bg', { scale: 1.25, autoAlpha: 0, duration: 3.4, ease: 'power2.out' }, 0)
          .from('.reveal__panel', { autoAlpha: 0, scale: 0.94, duration: 1.6, ease: 'expo.out' }, 0.4)
          .from('.reveal__panel .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 2.4, ease: 'power2.inOut', stagger: 0.004 }, 0.6)
          .from('.reveal__sunmoon [data-draw]', { drawSVG: '0%', duration: 1.8, stagger: 0.02 }, 0.8)
          .from('.reveal__si, .reveal__kicker', { autoAlpha: 0, y: 16, duration: 1.2, stagger: 0.12 }, 1)
          .from('.reveal__siname', { autoAlpha: 0, y: 10, duration: 1, stagger: 0.6 }, 1.3)
          .from(names.chars.slice(0, n), { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.05 }, 1.3)
          .from('.reveal__and', { autoAlpha: 0, scale: 0.6, duration: 1.2, ease: 'back.out(2)' }, 1.8)
          .from(names.chars.slice(n), { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.05 }, 1.9)
          .from('.reveal__div [data-draw]', { drawSVG: '50% 50%', duration: 1.6, ease: 'power2.inOut' }, 2.3)
          .from('.reveal__lede, .reveal__date > *', { autoAlpha: 0, y: 14, duration: 1.1, stagger: 0.08 }, 2.5)
          .from('.reveal__cue', { autoAlpha: 0, duration: 1 }, 3.2)

        gsap.to('.reveal__bg', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        // Drift on a wrapper, not the panel itself: the intro above also animates the panel's
        // opacity, and two tweens on one property make the title vanish after a scroll.
        gsap.to('.reveal__drift', { yPercent: -12, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      })
    },
    { scope: root },
  )

  useEffect(() => {
    if (play) tl.current?.restart()
  }, [play])

  return (
    <section id="welcome" ref={root} className="reveal" aria-labelledby="reveal-title">
      <div className="reveal__bg" aria-hidden="true">
        <PhotoImage photo={media.procession} width={1376} height={768} priority />
        <span className="reveal__grade" />
      </div>
      <Particles kind="petals" density={0.55} />

      <div className="reveal__drift">
        <div className="reveal__panel">
          <LiyawelCorner className="reveal__c reveal__c--tl" />
          <LiyawelCorner className="reveal__c reveal__c--tr" flipX />
          <LiyawelCorner className="reveal__c reveal__c--bl" flipY />
          <LiyawelCorner className="reveal__c reveal__c--br" flipX flipY />

          <SunMoon className="reveal__sunmoon" />
          <p className="si reveal__si" lang="si">
            ශුභ මංගලම්
          </p>
          <p className="eyebrow reveal__kicker">With the blessings of our families</p>

          <h1 id="reveal-title" className="reveal__names">
            <span className="reveal__person">
              <span className="si reveal__siname" lang="si" aria-hidden="true">
                {bride.sinhalaName}
              </span>
              <span className="reveal__name">{bride.firstName}</span>
            </span>
            <span className="reveal__and" aria-hidden="true">
              and
            </span>
            <span className="sr-only"> and </span>
            <span className="reveal__person">
              <span className="si reveal__siname" lang="si" aria-hidden="true">
                {groom.sinhalaName}
              </span>
              <span className="reveal__name">{groom.firstName}</span>
            </span>
          </h1>

          <LiyawelDivider className="reveal__div" />
          <p className="reveal__lede">Joyfully invite you to celebrate their wedding</p>
          <p className="reveal__date">
            <span>{weddingDate.weekday}</span>
            <i aria-hidden="true" />
            <span>
              {weddingDate.day} {weddingDate.month} {weddingDate.year}
            </span>
            <i aria-hidden="true" />
            <span>{venue.location}</span>
          </p>
        </div>
      </div>

      <div className="reveal__cue" aria-hidden="true">
        <span>Scroll — the painting awakens</span>
        <i />
      </div>
    </section>
  )
}

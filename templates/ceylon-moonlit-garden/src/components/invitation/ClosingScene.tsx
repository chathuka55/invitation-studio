import { useRef } from 'react'
import { gsap, useGSAP, splitMasked, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { weddingDate } from '../../lib/date'
import { FloralCorner, FloralSpray } from '../ui/BotanicalIllustration'
import Particles from '../ui/Particles'
import { FarLayer, ForegroundLayer, SkyLayer } from './art/GardenArt'
import './ClosingScene.css'

/** Scene 08 — The Final Goodbye. */
export default function ClosingScene({ onReplay }: { onReplay: () => void }) {
  const root = useRef<HTMLElement>(null)
  const { bride, groom, closing, hashtag, sampleNotice } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        const line = splitMasked('.closing__line', { type: 'words', mask: 'words' })
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.closing__content', start: 'top 72%', once: true } })
        tl.from('.closing__spray [data-draw]', { drawSVG: '50% 50%', duration: 2.4, ease: 'power2.inOut', stagger: 0.01 }, 0)
          .from(line.words, { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.06 }, 0.3)
          .from('.closing__names', { autoAlpha: 0, scale: 0.92, duration: 2, ease: 'expo.out' }, 0.9)
          .from('.closing__corner [data-draw]', { drawSVG: '0%', duration: 2.6, ease: 'power2.inOut', stagger: 0.004 }, 0.6)
          .from('.closing__meta > *', { autoAlpha: 0, y: 16, duration: 1.1, stagger: 0.12 }, 1.4)
          .from('.closing__signoff', { clipPath: 'inset(0 100% 0 0)', duration: 2, ease: 'power2.inOut' }, 1.8)

        gsap.fromTo(
          '.closing__sky',
          { yPercent: -8 },
          { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
        )
        gsap.fromTo(
          '.closing__fg',
          { yPercent: 14, scale: 1.12 },
          { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="farewell" ref={root} className="closing night" aria-labelledby="closing-title">
      <div className="closing__sky garden-stack" aria-hidden="true">
        <SkyLayer moon={{ x: 1250, y: 240 }} />
        <FarLayer />
      </div>
      <Particles kind="dust" density={1} />
      <Particles kind="fireflies" density={0.5} />
      <div className="closing__fg garden-stack" aria-hidden="true">
        <ForegroundLayer />
      </div>
      <div className="closing__veil" aria-hidden="true" />

      <FloralCorner className="closing__corner closing__corner--tl" seed={41} />
      <FloralCorner className="closing__corner closing__corner--tr" seed={43} flipX />

      <div className="closing__content">
        <FloralSpray className="closing__spray" />
        <h2 id="closing-title" className="closing__line display">
          {closing.line}
        </h2>
        <p className="closing__names script">
          {bride.firstName} <span>&amp;</span> {groom.firstName}
        </p>
        <div className="closing__meta">
          <p>
            {weddingDate.day} {weddingDate.month} {weddingDate.year} · {invitation.venue.location}
          </p>
          <p className="closing__tag">{hashtag}</p>
        </div>
        <p className="closing__signoff">{closing.signOff}</p>
        <button type="button" className="btn closing__replay" onClick={onReplay}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
          </svg>
          Open the invitation again
        </button>
      </div>

      <footer className="closing__footer">
        <span>
          {bride.firstName} &amp; {groom.firstName} · {weddingDate.year}
        </span>
        {sampleNotice && <span className="closing__sample">{sampleNotice}</span>}
      </footer>
    </section>
  )
}

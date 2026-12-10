import { useRef } from 'react'
import { gsap, useGSAP, splitMasked, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { weddingDate } from '../../lib/date'
import { LiyawelBorder, LiyawelDivider } from '../decorations/Liyawel'
import { LotusDecoration, SunMoon } from '../decorations/KandyanOrnament'
import Particles from '../ui/Particles'
import PhotoImage from '../ui/PhotoImage'
import './ClosingScene.css'

/** Scene 09 — The Final Blessing. */
export default function ClosingScene({ onReplay }: { onReplay: () => void }) {
  const root = useRef<HTMLElement>(null)
  const { bride, groom, closing, hashtag, sampleNotice, media, venue } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        const words = splitMasked('.blessing__line', { type: 'words', mask: 'words' })
        gsap
          .timeline({ scrollTrigger: { trigger: '.blessing__content', start: 'top 72%', once: true } })
          .from('.blessing .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 2.6, ease: 'power2.inOut', stagger: 0.003 }, 0)
          .from('.blessing .liyawel-band', { clipPath: 'inset(0 50% 0 50%)', duration: 2, ease: 'power2.inOut' }, 0.3)
          .from('.blessing__sunmoon [data-draw]', { drawSVG: '0%', duration: 1.8, stagger: 0.02 }, 0.3)
          .from(words.words, { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.05 }, 0.5)
          .from('.blessing__names > *', { autoAlpha: 0, y: 20, duration: 1.4, stagger: 0.15, ease: 'expo.out' }, 1.1)
          .from('.blessing__div [data-draw]', { drawSVG: '50% 50%', duration: 1.6 }, 1.4)
          .from('.blessing__meta > *, .blessing__signoff, .blessing__replay', { autoAlpha: 0, y: 16, duration: 1, stagger: 0.1 }, 1.6)
        gsap.fromTo(
          '.blessing__bg',
          { scale: 1.15 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="blessing" ref={root} className="blessing wall" aria-labelledby="blessing-title">
      <div className="blessing__bg" aria-hidden="true">
        <PhotoImage photo={media.muralStill} width={1280} height={720} />
      </div>
      <div className="blessing__veil" aria-hidden="true" />
      <Particles kind="petals" density={0.8} />
      <Particles kind="dust" density={0.6} />
      <LiyawelBorder inset={18} corner="clamp(90px, 18vw, 190px)" />
      <LotusDecoration className="blessing__lotus blessing__lotus--l" />
      <LotusDecoration className="blessing__lotus blessing__lotus--r" />

      <div className="blessing__content">
        <SunMoon className="blessing__sunmoon" />
        <h2 id="blessing-title" className="blessing__line display">
          {closing.line}
        </h2>
        <p className="blessing__names">
          <span className="si" lang="si">
            {bride.sinhalaName} &amp; {groom.sinhalaName}
          </span>
          <span className="blessing__en">
            <span>{bride.firstName}</span>
            <em aria-hidden="true">&amp;</em>
            <span className="sr-only"> and </span>
            <span>{groom.firstName}</span>
          </span>
        </p>
        <LiyawelDivider className="blessing__div" />
        <div className="blessing__meta">
          <p>
            {weddingDate.day} {weddingDate.month} {weddingDate.year} · {venue.location}
          </p>
          <p className="blessing__tag">{hashtag}</p>
        </div>
        <p className="blessing__signoff">
          <span className="si" lang="si">
            ස්තූතියි
          </span>{' '}
          — {closing.signOff}
        </p>
        <button type="button" className="btn blessing__replay" onClick={onReplay}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
          </svg>
          Open the invitation again
        </button>
      </div>

      <footer className="blessing__footer">
        <span>
          {bride.firstName} &amp; {groom.firstName} · {weddingDate.year}
        </span>
        {sampleNotice && <span className="blessing__sample">{sampleNotice}</span>}
      </footer>
    </section>
  )
}

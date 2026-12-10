import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import type { Person } from '../../data/types'
import SectionHeading from '../ui/SectionHeading'
import { FloralCorner, Frangipani } from '../ui/BotanicalIllustration'
import { useParallax } from '../animations/useParallax'
import PortraitArt from './art/PortraitArt'
import PhotoImage from '../ui/PhotoImage'
import './CoupleStory.css'

function Portrait({ person, variant }: { person: Person; variant: 'bride' | 'groom' }) {
  return (
    <figure className={`portrait portrait--${variant}`}>
      <div className="portrait__frame" data-speed={variant === 'bride' ? 0.6 : -0.4}>
        <div className="portrait__media">
          {person.portrait ? (
            <PhotoImage photo={person.portrait} width={720} height={1080} sizes="(max-width: 760px) 78vw, 380px" />
          ) : (
            <PortraitArt initial={person.firstName[0]} variant={variant} />
          )}
        </div>
        <span className="portrait__outline" aria-hidden="true" />
      </div>
      <figcaption className="portrait__caption">
        <span className="portrait__role">{variant === 'bride' ? 'The Bride' : 'The Groom'}</span>
        <span className="portrait__name">
          {person.firstName} <em>{person.lastName}</em>
        </span>
        <span className="portrait__family">{person.family}</span>
        <span className="portrait__intro">{person.intro}</span>
      </figcaption>
    </figure>
  )
}

/** Scene 04 — Our Story: editorial portraits and a scroll-drawn timeline. */
export default function CoupleStory() {
  const root = useRef<HTMLElement>(null)
  useParallax(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        gsap.utils.toArray<HTMLElement>('.portrait').forEach((p, i) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 78%', once: true } })
          tl.from(p.querySelector('.portrait__media'), { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)', duration: 1.6, ease: 'expo.inOut' }, i * 0.1)
            .from(p.querySelector('.portrait__media > *'), { scale: 1.3, duration: 2, ease: 'expo.out' }, i * 0.1 + 0.4)
            .from(p.querySelector('.portrait__outline'), { autoAlpha: 0, x: -14, y: 14, duration: 1.4 }, i * 0.1 + 0.8)
            .from(p.querySelectorAll('.portrait__caption > *'), { autoAlpha: 0, y: 20, duration: 1, stagger: 0.08 }, i * 0.1 + 0.9)
        })

        // timeline spine grows with scroll; moments light up as it reaches them
        gsap.fromTo(
          '.story-line__fill',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.story-line', start: 'top 65%', end: 'bottom 65%', scrub: 0.6 } },
        )
        gsap.utils.toArray<HTMLElement>('.moment').forEach((m) => {
          const side = m.classList.contains('moment--right') ? 40 : -40
          gsap
            .timeline({ scrollTrigger: { trigger: m, start: 'top 68%', toggleActions: 'play none none reverse' } })
            .from(m.querySelector('.moment__card'), { autoAlpha: 0, x: side, duration: 1.1 })
            .from(m.querySelector('.moment__year'), { autoAlpha: 0, y: 24, duration: 1 }, 0.1)
            .to(m.querySelector('.moment__node'), { scale: 1, backgroundColor: '#C6A66B', duration: 0.6, ease: 'back.out(3)' }, 0)
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="story" ref={root} className="section story paper" aria-labelledby="story-title">
      <FloralCorner className="story__corner story__corner--l" seed={17} color="var(--gold-deep)" />
      <FloralCorner className="story__corner story__corner--r" seed={19} flipX color="var(--gold-deep)" />
      <div className="wrap">
        <SectionHeading script="Our story" title="Two hearts, one garden" id="story-title" />

        <div className="couple">
          <Portrait person={invitation.bride} variant="bride" />
          <div className="couple__and" aria-hidden="true">
            <svg viewBox="-60 -60 120 120">
              <Frangipani size={44} mode="fill" id="couple-and" />
            </svg>
            <span className="script">&amp;</span>
          </div>
          <Portrait person={invitation.groom} variant="groom" />
        </div>

        <div className="story-line">
          <span className="story-line__track" aria-hidden="true">
            <span className="story-line__fill" />
          </span>
          <ol className="story-line__list" aria-label="Our journey">
          {invitation.story.map((m, i) => (
            <li key={m.year} className={`moment ${i % 2 ? 'moment--right' : 'moment--left'}`}>
              <span className="moment__node" aria-hidden="true" />
              <span className="moment__year">{m.year}</span>
              <div className="moment__card">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

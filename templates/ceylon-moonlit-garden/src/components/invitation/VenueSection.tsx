import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { prettyTime } from '../../lib/date'
import { mapsDirectionsUrl } from '../../lib/calendar'
import VenueArt from './art/VenueArt'
import PhotoImage from '../ui/PhotoImage'
import './VenueSection.css'

/** Scene 06 — The Venue Experience: a widening cinematic reveal with venue details. */
export default function VenueSection() {
  const root = useRef<HTMLElement>(null)
  const { venue, ceremony, reception } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const inset = ctx.conditions?.mobile ? 'inset(10% 8% 10% 8% round 200px 200px 16px 16px)' : 'inset(14% 18% 14% 18% round 320px 320px 20px 20px)'
        gsap
          .timeline({
            scrollTrigger: { trigger: '.venue__media', start: 'top 85%', end: 'center 45%', scrub: 0.8 },
          })
          .fromTo('.venue__media', { clipPath: inset }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'none' }, 0)
          .fromTo('.venue__media svg, .venue__media img', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0)

        gsap
          .timeline({ scrollTrigger: { trigger: '.venue__card', start: 'top 85%', once: true } })
          .from('.venue__card', { autoAlpha: 0, y: 60, duration: 1.4, ease: 'expo.out' })
          .from('.venue__card > *', { autoAlpha: 0, y: 18, duration: 1, stagger: 0.07 }, 0.3)
      })
    },
    { scope: root },
  )

  return (
    <section id="venue" ref={root} className="venue night" aria-labelledby="venue-title">
      <div className="venue__intro">
        <p className="script">Where we gather</p>
      </div>
      <div className="venue__media">
        {venue.image ? (
          <PhotoImage photo={venue.image} width={1600} height={901} />
        ) : (
          <VenueArt />
        )}
        <div className="venue__shade" aria-hidden="true" />
      </div>

      <div className="venue__card">
        <p className="eyebrow">The venue</p>
        <h2 id="venue-title" className="display venue__name">
          {venue.name}
        </h2>
        <p className="venue__location">{venue.location}</p>
        <address className="venue__address">
          {venue.addressLines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </address>
        <dl className="venue__times">
          <div>
            <dt>{ceremony.title}</dt>
            <dd>
              {prettyTime(ceremony.time)} · {ceremony.place}
            </dd>
          </div>
          <div>
            <dt>{reception.title}</dt>
            <dd>
              {prettyTime(reception.time)} · {reception.place}
            </dd>
          </div>
        </dl>
        <p className="venue__note">{venue.gettingThere}</p>
        <a className="btn btn--solid" href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Get directions
        </a>
      </div>
    </section>
  )
}

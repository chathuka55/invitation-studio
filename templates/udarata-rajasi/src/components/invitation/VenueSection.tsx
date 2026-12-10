import { useRef, useState } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { prettyTime } from '../../lib/date'
import { mapsDirectionsUrl, mapsPlaceUrl, wazeUrl } from '../../lib/calendar'
import SectionHeading from '../ui/SectionHeading'
import KandyMap from './KandyMap'
import './VenueSection.css'

/** Scene 07 — The Ceremony and Venue: order of the day, the location and how to get there. */
export default function VenueSection() {
  const root = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)
  const { venue, programme } = invitation
  const address = [venue.name, ...venue.addressLines].join(', ')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        gsap.utils.toArray<HTMLElement>('.prog__item').forEach((it) => {
          gsap.from(it, { autoAlpha: 0, x: -30, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 86%', once: true } })
        })
        gsap
          .timeline({ scrollTrigger: { trigger: '.kmap', start: 'top 80%', once: true } })
          .from('.kmap', { clipPath: 'inset(50% 50% 50% 50%)', duration: 1.6, ease: 'expo.inOut' })
          .from('.kmap .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 2, stagger: 0.004 }, 0.6)
          .from('.venue-card > *', { autoAlpha: 0, y: 18, duration: 1, stagger: 0.07 }, 0.5)
        gsap.from('.travel li', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1, scrollTrigger: { trigger: '.travel', start: 'top 85%', once: true } })
      })
    },
    { scope: root },
  )

  return (
    <section id="venue" ref={root} className="section venue forest" aria-labelledby="venue-title">
      <div className="wrap">
        <SectionHeading sinhala="මංගල ස්ථානය" title="The ceremony & venue" id="venue-title" />

        <div className="venue__grid">
          <div className="prog">
            <h3 className="prog__title">
              <span className="si" lang="si">
                චාරිත්‍ර පිළිවෙල
              </span>
              Order of the day
            </h3>
            <ol className="prog__list">
              {programme.map((p) => (
                <li key={p.time + p.title} className="prog__item">
                  <span className="prog__time">{prettyTime(p.time)}</span>
                  <div>
                    <p className="prog__name">
                      {p.title}
                      {p.sinhala && (
                        <span className="si prog__si" lang="si">
                          {p.sinhala}
                        </span>
                      )}
                    </p>
                    <p className="prog__text">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="venue__place">
            <KandyMap />
            <div className="venue-card">
              <p className="eyebrow">Location</p>
              <h3 className="venue-card__name">{venue.name}</h3>
              <address>
                {venue.addressLines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
              <p className="venue-card__coords">
                {venue.lat.toFixed(4)}° N, {venue.lng.toFixed(4)}° E
              </p>
              <div className="venue-card__actions">
                <a className="btn btn--solid" href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  Directions
                </a>
                <a className="btn" href={wazeUrl()} target="_blank" rel="noopener noreferrer">
                  Waze
                </a>
                <a className="btn" href={mapsPlaceUrl()} target="_blank" rel="noopener noreferrer">
                  View map
                </a>
                <button type="button" className="btn" onClick={copy} aria-live="polite">
                  {copied ? 'Address copied' : 'Copy address'}
                </button>
              </div>
            </div>
            {venue.mapEmbedUrl && (
              <iframe className="venue__embed" title={`Map of ${venue.name}`} src={venue.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            )}
          </div>
        </div>

        <ul className="travel">
          {venue.gettingThere.map((g) => (
            <li key={g.label}>
              <p className="eyebrow">{g.label}</p>
              <p>{g.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

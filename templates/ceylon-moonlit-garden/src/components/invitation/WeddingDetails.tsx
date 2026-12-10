import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { prettyTime, weddingDate } from '../../lib/date'
import { downloadIcs, googleCalendarUrl, outlookCalendarUrl } from '../../lib/calendar'
import SectionHeading from '../ui/SectionHeading'
import DecorativeDivider from '../ui/DecorativeDivider'
import { Sprig } from '../ui/BotanicalIllustration'
import Countdown from './Countdown'
import './WeddingDetails.css'

function PoruwaIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path data-draw d="M10 26L32 10l22 16" />
      <path data-draw d="M14 26h36M16 26v24M48 26v24M24 26v24M40 26v24" />
      <path data-draw d="M8 50h48M12 56h40" />
      <path data-draw d="M32 10V5M29 7h6" />
      <circle data-draw cx="32" cy="19" r="3" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path data-draw d="M40 10a20 20 0 1 0 14 30A16 16 0 0 1 40 10z" />
      <path data-draw d="M14 8v8M14 16c-3 0-5 2-5 5v6h10v-6c0-3-2-5-5-5zM9 27h10" />
      <path data-draw d="M48 46l1.6 3.4L53 51l-3.4 1.6L48 56l-1.6-3.4L43 51l3.4-1.6z" />
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <Sprig x={12} y={54} rotate={-52} length={52} bend={10} leaves={6} leafSize={14} seed={61} />
    </svg>
  )
}

/** Scene 05 — The Wedding Details: date composition, countdown, schedule, calendar. */
export default function WeddingDetails() {
  const root = useRef<HTMLElement>(null)
  const { ceremony, reception, dressCode, venue } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        const date = gsap.timeline({ scrollTrigger: { trigger: '.date-comp', start: 'top 75%', once: true } })
        date
          .from('.date-comp__ring [data-draw]', { drawSVG: '0%', duration: 2.2, ease: 'power2.inOut', stagger: 0.01 }, 0)
          .from('.date-comp__day', { yPercent: 40, autoAlpha: 0, duration: 1.8, ease: 'expo.out' }, 0.3)
          .from('.date-comp__side > *', { autoAlpha: 0, y: 20, duration: 1.2, stagger: 0.12 }, 0.7)
          .from('.countdown__unit', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08 }, 1)

        gsap.utils.toArray<HTMLElement>('.event-card').forEach((card, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: 'top 82%', once: true } })
            .from(card, { autoAlpha: 0, y: 50, duration: 1.3, ease: 'expo.out', delay: (i % 3) * 0.1 })
            .from(card.querySelectorAll('.event-card__icon [data-draw]'), { drawSVG: '0%', duration: 1.6, ease: 'power2.inOut', stagger: 0.05 }, 0.2)
        })

        gsap.from('.details-message > *', {
          autoAlpha: 0,
          y: 24,
          duration: 1.2,
          stagger: 0.12,
          scrollTrigger: { trigger: '.details-message', start: 'top 80%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="details" ref={root} className="section details night" aria-labelledby="details-title">
      <div className="wrap">
        <SectionHeading script="Save the date" title="The wedding day" tone="dark" id="details-title" />

        <div className="date-comp" aria-label={weddingDate.long}>
          <div className="date-comp__side date-comp__side--l">
            <span className="date-comp__weekday">{weddingDate.weekday}</span>
            <span className="date-comp__small">{prettyTime(ceremony.time)}</span>
          </div>
          <div className="date-comp__center">
            <svg className="date-comp__ring" viewBox="0 0 400 400" fill="none" stroke="var(--gold)" strokeLinecap="round" aria-hidden="true">
              <circle data-draw cx="200" cy="200" r="186" strokeWidth="1" />
              <circle data-draw cx="200" cy="200" r="176" strokeWidth="0.6" opacity="0.5" />
              <g strokeWidth="1">
                <Sprig x={120} y={372} rotate={-168} length={110} bend={-16} leaves={6} leafSize={20} seed={71} />
                <Sprig x={280} y={372} rotate={-12} length={110} bend={16} leaves={6} leafSize={20} seed={72} />
              </g>
            </svg>
            <span className="date-comp__day gold-text">{weddingDate.dayPadded}</span>
          </div>
          <div className="date-comp__side date-comp__side--r">
            <span className="date-comp__month">{weddingDate.month}</span>
            <span className="date-comp__year">{weddingDate.year}</span>
          </div>
        </div>

        <Countdown />

        <div className="events">
          <article className="event-card">
            <span className="event-card__icon">
              <PoruwaIcon />
            </span>
            <p className="eyebrow">The ceremony</p>
            <p className="event-card__time">{prettyTime(ceremony.time)}</p>
            <h3 className="event-card__title">{ceremony.title}</h3>
            <p className="event-card__place">
              {ceremony.place}, {venue.name}
            </p>
            <p className="event-card__note">{ceremony.note}</p>
          </article>

          <article className="event-card">
            <span className="event-card__icon">
              <MoonIcon />
            </span>
            <p className="eyebrow">The celebration</p>
            <p className="event-card__time">{prettyTime(reception.time)}</p>
            <h3 className="event-card__title">{reception.title}</h3>
            <p className="event-card__place">
              {reception.place}, {venue.name}
            </p>
            <p className="event-card__note">{reception.note}</p>
          </article>

          <article className="event-card">
            <span className="event-card__icon">
              <LeafIcon />
            </span>
            <p className="eyebrow">Dress code</p>
            <p className="event-card__time event-card__time--word">{dressCode.title}</p>
            <ul className="swatches" aria-label="Suggested colours">
              {dressCode.swatches.map((c) => (
                <li key={c} style={{ background: c }} />
              ))}
            </ul>
            <p className="event-card__note">{dressCode.text}</p>
          </article>
        </div>

        <div className="details-message">
          <DecorativeDivider width={260} />
          <p className="details-message__text">“{invitation.invitationMessage}”</p>
          <div className="details-message__actions">
            <a className="btn btn--solid" href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
              </svg>
              Add to Google Calendar
            </a>
            <button type="button" className="btn" onClick={downloadIcs}>
              Apple / Outlook (.ics)
            </button>
            <a className="btn" href={outlookCalendarUrl()} target="_blank" rel="noopener noreferrer">
              Outlook.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

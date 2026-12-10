import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { ceremonyStart, prettyTime, weddingDate } from '../../lib/date'
import { downloadIcs, googleCalendarUrl, outlookCalendarUrl } from '../../lib/calendar'
import { LiyawelBorder, LiyawelDivider } from '../decorations/Liyawel'
import { Moonstone, SunMoon } from '../decorations/KandyanOrnament'
import './WeddingDetails.css'

function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    let id = 0
    const t = window.setTimeout(() => {
      setNow(Date.now())
      id = window.setInterval(() => setNow(Date.now()), 1000)
    }, 1000 - (Date.now() % 1000))
    return () => {
      window.clearTimeout(t)
      window.clearInterval(id)
    }
  }, [])
  const diff = ceremonyStart.getTime() - now
  if (diff <= 0) {
    return (
      <p className="countdown countdown--done" role="status">
        {diff > -86400000 ? 'Today is the day — ශුභ මංගලම්!' : 'Thank you for celebrating with us — ස්තූතියි'}
      </p>
    )
  }
  const s = Math.floor(diff / 1000)
  const units: [string, string, number][] = [
    ['Days', 'දින', Math.floor(s / 86400)],
    ['Hours', 'පැය', Math.floor((s % 86400) / 3600)],
    ['Minutes', 'මිනිත්තු', Math.floor((s % 3600) / 60)],
    ['Seconds', 'තත්පර', s % 60],
  ]
  return (
    <div className="countdown">
      <p className="sr-only" aria-live="polite">
        {units[0][2]} days until the Poruwa ceremony
      </p>
      <ol className="countdown__list" aria-hidden="true">
        {units.map(([en, si, v]) => {
          const text = en === 'Days' ? String(v) : String(v).padStart(2, '0')
          return (
            <li key={en}>
              <span className="countdown__num">
                {text.split('').map((ch, i) => (
                  <span key={`${i}-${ch}`} className="countdown__digit">
                    {ch}
                  </span>
                ))}
              </span>
              <span className="countdown__si si">{si}</span>
              <span className="countdown__en">{en}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/** Scene 06 — The Wedding Details, set as a traditional printed invitation card. */
export default function WeddingDetails() {
  const root = useRef<HTMLElement>(null)
  const { ceremony, reception, venue, dressCode } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.icard', start: 'top 75%', once: true } })
          .from('.icard', { autoAlpha: 0, y: 60, rotation: -1.5, duration: 1.5, ease: 'expo.out' })
          .from('.icard .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 2.4, ease: 'power2.inOut', stagger: 0.003 }, 0.3)
          .from('.icard .liyawel-band', { clipPath: 'inset(0 50% 0 50%)', duration: 1.8, ease: 'power2.inOut' }, 0.6)
          .from('.icard__sunmoon [data-draw]', { drawSVG: '0%', duration: 1.6, stagger: 0.02 }, 0.6)
          .from('.icard__date > *', { autoAlpha: 0, y: 30, duration: 1.3, stagger: 0.1, ease: 'expo.out' }, 0.8)
          .from('.icard__row > *', { autoAlpha: 0, y: 20, duration: 1, stagger: 0.1 }, 1.2)
          .from('.icard__moon [data-draw]', { drawSVG: '0%', duration: 2.2, stagger: 0.004, ease: 'power2.inOut' }, 1.2)
        gsap.from('.countdown li', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, scrollTrigger: { trigger: '.countdown', start: 'top 85%', once: true } })
      })
    },
    { scope: root },
  )

  return (
    <section id="details" ref={root} className="section details wall" aria-labelledby="details-title">
      <div className="wrap">
        <article className="icard paper">
          <LiyawelBorder inset={14} corner="clamp(80px, 14vw, 150px)" color="#9a7235" />
          <div className="icard__body">
            <SunMoon className="icard__sunmoon" color="#9a7235" />
            <p className="si icard__si" lang="si">
              විවාහ මංගල්‍යය
            </p>
            <h2 id="details-title" className="display icard__title">
              The wedding ceremony
            </h2>

            <div className="icard__date" aria-label={weddingDate.long}>
              <span className="icard__side">{weddingDate.weekday}</span>
              <span className="icard__day">{weddingDate.dayPadded}</span>
              <span className="icard__side">
                {weddingDate.month}
                <br />
                {weddingDate.year}
              </span>
            </div>
            <p className="icard__nekath">
              <span className="si" lang="si">
                නැකත
              </span>{' '}
              Auspicious time · {prettyTime(ceremony.time)}
            </p>

            <LiyawelDivider color="#9a7235" className="icard__div" />

            <div className="icard__row">
              <div>
                <p className="si icard__label" lang="si">
                  {ceremony.sinhala}
                </p>
                <h3>{ceremony.title}</h3>
                <p className="icard__time">{prettyTime(ceremony.time)}</p>
                <p>{ceremony.place}</p>
                <p className="icard__note">{ceremony.note}</p>
              </div>
              <div>
                <p className="si icard__label" lang="si">
                  {reception.sinhala}
                </p>
                <h3>{reception.title}</h3>
                <p className="icard__time">{prettyTime(reception.time)}</p>
                <p>{reception.place}</p>
                <p className="icard__note">{reception.note}</p>
              </div>
            </div>

            <div className="icard__venue">
              <p className="eyebrow">At</p>
              <p className="icard__venue-name">{venue.name}</p>
              <p>{venue.addressLines.join(', ')}</p>
            </div>

            <div className="icard__dress">
              <p className="eyebrow">Dress code · {dressCode.title}</p>
              <p>{dressCode.text}</p>
            </div>

            <Moonstone className="icard__moon" color="#9a7235" />
          </div>
        </article>

        <Countdown />

        <div className="details__actions">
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
    </section>
  )
}

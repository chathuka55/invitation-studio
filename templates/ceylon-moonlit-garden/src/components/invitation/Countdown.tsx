import { useEffect, useState } from 'react'
import { ceremonyStart } from '../../lib/date'

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

/**
 * Live countdown to the ceremony start (venue time zone aware).
 * Only this small component re-renders each second.
 */
export default function Countdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    let id = 0
    // align ticks to the start of each second
    const start = window.setTimeout(() => {
      setNow(Date.now())
      id = window.setInterval(() => setNow(Date.now()), 1000)
    }, 1000 - (Date.now() % 1000))
    return () => {
      window.clearTimeout(start)
      window.clearInterval(id)
    }
  }, [])

  const diff = ceremonyStart.getTime() - now
  if (diff <= 0) {
    const sameDay = diff > -24 * 3600 * 1000
    return (
      <div className="countdown countdown--done" role="status">
        <p className="script">{sameDay ? 'Today is the day' : 'Thank you for celebrating with us'}</p>
      </div>
    )
  }

  const p = parts(diff)
  const units: [string, number][] = [
    ['Days', p.days],
    ['Hours', p.hours],
    ['Minutes', p.minutes],
    ['Seconds', p.seconds],
  ]

  return (
    <div className="countdown">
      <p className="sr-only" aria-live="polite">
        {p.days} days until the ceremony
      </p>
      <ol className="countdown__list" aria-hidden="true">
        {units.map(([label, value]) => {
          const text = label === 'Days' ? String(value) : String(value).padStart(2, '0')
          return (
            <li key={label} className="countdown__unit">
              <span className="countdown__num">
                {text.split('').map((ch, i) => (
                  <span key={`${i}-${ch}`} className="countdown__digit">
                    {ch}
                  </span>
                ))}
              </span>
              <span className="countdown__label">{label}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

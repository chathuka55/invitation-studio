import { invitation } from '../data/invitation'

const { date, utcOffset, timeZone } = invitation

/** A Date for "HH:MM" on the wedding day, at the venue's local time. */
export function venueTime(hhmm: string): Date {
  return new Date(`${date}T${hhmm}:00${utcOffset}`)
}

export const ceremonyStart = venueTime(invitation.ceremony.time)

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone, ...opts }).format(ceremonyStart)

export const weddingDate = {
  day: fmt({ day: 'numeric' }),
  dayPadded: fmt({ day: '2-digit' }),
  month: fmt({ month: 'long' }),
  monthNum: fmt({ month: '2-digit' }),
  year: fmt({ year: 'numeric' }),
  weekday: fmt({ weekday: 'long' }),
  long: fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
}

/** "18:30" → "6:30 PM" */
export function prettyTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}

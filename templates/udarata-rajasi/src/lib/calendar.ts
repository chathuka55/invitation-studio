import { invitation, coupleNames } from '../data/invitation'
import { venueTime } from './date'

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

const start = venueTime(invitation.ceremony.time)
const end = venueTime(invitation.reception.endTime)
const title = `Wedding of ${coupleNames}`
const location = [invitation.venue.name, ...invitation.venue.addressLines].join(', ')
const details = `${invitation.ceremony.title} at the auspicious time of ${invitation.ceremony.time}. ${invitation.reception.title} at ${invitation.reception.time}. ${invitation.couple.message}`

export function googleCalendarUrl(): string {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(start)}/${stamp(end)}`,
    details,
    location,
    ctz: invitation.timeZone,
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

export function outlookCalendarUrl(): string {
  const p = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: title,
    startdt: start.toISOString(),
    enddt: end.toISOString(),
    body: details,
    location,
  })
  return `https://outlook.live.com/calendar/0/deeplink/compose?${p.toString()}`
}

const esc = (s: string) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, '\\n')

export function icsContent(): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Udarata Rajasi//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${invitation.date}-${invitation.bride.firstName}-${invitation.groom.firstName}@udarata-rajasi`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(details)}`,
    `LOCATION:${esc(location)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P7D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(title)} is one week away`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

/** Downloads an .ics file (Apple Calendar, Outlook desktop, most phones). */
export function downloadIcs(): void {
  const filename = `${invitation.bride.firstName}-${invitation.groom.firstName}-wedding.ics`
  try {
    const blob = new Blob([icsContent()], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  } catch {
    window.location.href = googleCalendarUrl()
  }
}

const { lat, lng } = invitation.venue
export const mapsDirectionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
export const mapsPlaceUrl = () => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
export const wazeUrl = () => `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`

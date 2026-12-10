export interface Photo {
  src: string
  srcSet?: string
  /** CSS object-position to keep the subject in frame */
  position?: string
  alt: string
}

export interface Person {
  firstName: string
  lastName: string
  /** Name in Sinhala script */
  sinhalaName: string
  family: string
  intro: string
  /** Where the face sits in `couple.photo` (percent x / y) — used for the round medallion crops */
  faceFocus: { x: number; y: number }
}

export interface ProgrammeItem {
  time: string
  title: string
  sinhala?: string
  text: string
}

export interface StoryMoment {
  year: string
  title: string
  text: string
}

export interface EventPart {
  title: string
  sinhala: string
  /** "HH:MM", local time at the venue */
  time: string
  endTime: string
  place: string
  note: string
}

export interface InvitationData {
  bride: Person
  groom: Person
  couple: {
    photo: Photo
    message: string
  }
  hashtag: string

  date: string
  timeZone: string
  utcOffset: string

  /** The auspicious time (nekath) for the Poruwa ceremony */
  ceremony: EventPart
  reception: EventPart
  programme: ProgrammeItem[]

  venue: {
    name: string
    location: string
    addressLines: string[]
    /** Decimal latitude / longitude used for directions links */
    lat: number
    lng: number
    gettingThere: { label: string; text: string }[]
    /**
     * Optional Google Maps embed URL (Share → Embed a map → src).
     * Shown beneath the illustrated map when the page is hosted on your own site.
     */
    mapEmbedUrl: string | null
  }

  dressCode: { title: string; text: string }
  story: StoryMoment[]

  media: {
    /** The painted procession used behind the names */
    procession: Photo
    /** Final still of the mural animation */
    muralStill: Photo
  }

  rsvp: {
    deadline: string
    maxGuests: number
    /** JSON POST endpoint. null = local demo mode (nothing is sent anywhere). */
    endpoint: string | null
  }

  music: { src: string | null; title: string; playOnOpen: boolean }

  closing: { line: string; signOff: string }
  sampleNotice: string | null
}

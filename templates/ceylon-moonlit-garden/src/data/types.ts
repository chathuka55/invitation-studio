/** A photograph. Import the file (Vite fingerprints it) or use a path under /public. */
export interface Photo {
  src: string
  /** Optional responsive sources, e.g. "small.webp 900w, large.webp 1600w" */
  srcSet?: string
  /** CSS object-position, to keep faces or the subject in frame when cropped */
  position?: string
  alt: string
}

export interface Person {
  firstName: string
  lastName: string
  /** Shown under the portrait in "Our Story". */
  intro: string
  /** e.g. "Daughter of Mr. & Mrs. Sunil Perera" */
  family: string
  /** Portrait photo. When null an illustrated portrait card is drawn instead. */
  portrait: Photo | null
}

export interface EventPart {
  title: string
  /** 24h local time at the venue, "HH:MM" */
  time: string
  /** Approximate end time "HH:MM", used for calendar entries */
  endTime: string
  place: string
  note: string
}

export interface StoryMoment {
  year: string
  title: string
  text: string
}

export interface MealOption {
  id: string
  label: string
  hint: string
}

export interface InvitationData {
  bride: Person
  groom: Person
  /** Two-letter monogram on the wax seal */
  monogram: [string, string]
  /** Backdrop behind the names in the opening reveal; null uses the illustrated night garden. */
  heroImage: Photo | null
  hashtag: string
  /** Wedding day, "YYYY-MM-DD" (local date at the venue) */
  date: string
  /** IANA time zone of the venue */
  timeZone: string
  /** UTC offset of the venue on the wedding day, e.g. "+05:30" */
  utcOffset: string
  ceremony: EventPart
  reception: EventPart
  venue: {
    name: string
    location: string
    addressLines: string[]
    /** Text used to build the Google Maps directions link */
    mapsQuery: string
    gettingThere: string
    /** Photograph for the venue scene; null draws the illustrated estate. */
    image: Photo | null
  }
  dressCode: { title: string; text: string; swatches: string[] }
  invitationMessage: string
  story: StoryMoment[]
  rsvp: {
    deadline: string
    maxGuests: number
    meals: MealOption[]
    /**
     * Optional endpoint that accepts a JSON POST. Leave null to run the RSVP
     * as a local demo (responses are stored only in this browser).
     */
    endpoint: string | null
  }
  music: {
    /** Optional audio file (mp3). When null or unavailable, a soft generative ambient score is used. */
    src: string | null
    title: string
    /** Start the music when the guest opens the envelope (always a user gesture). */
    playOnOpen: boolean
  }
  closing: {
    line: string
    signOff: string
  }
  /** Shown once in the footer while the invitation uses sample content. */
  sampleNotice: string | null
}

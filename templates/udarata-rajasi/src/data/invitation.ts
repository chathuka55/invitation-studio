import type { InvitationData } from './types'
import couplePhoto from '../assets/images/couple.webp'
import procession from '../assets/images/procession.webp'
import procession900 from '../assets/images/procession-900.webp'
import muralFinal from '../assets/images/mural-final.webp'

/**
 * ─────────────────────────────────────────────────────────────
 *  UDARATA RAJASI — invitation content
 *  Every name, date, time, venue and line of copy lives here.
 * ─────────────────────────────────────────────────────────────
 */
export const invitation: InvitationData = {
  bride: {
    firstName: 'Sanduni',
    lastName: 'Herath',
    sinhalaName: 'සඳුනි',
    family: 'Daughter of Mr. & Mrs. Upali Herath, Peradeniya',
    intro:
      'A classical dancer who has never missed an Esala Perahera, and still keeps the jasmine garland from the night they met.',
    faceFocus: { x: 57, y: 37 },
  },
  groom: {
    firstName: 'Dineth',
    lastName: 'Bandara',
    sinhalaName: 'දිනෙත්',
    family: 'Son of Mr. & Mrs. Sarath Bandara, Gampola',
    intro:
      'An architect who restores old walauwas in the hill country, and who learned to play the geta bera just to keep up with her.',
    faceFocus: { x: 40, y: 27 },
  },
  couple: {
    photo: {
      src: couplePhoto,
      position: '50% 30%',
      alt: 'Sanduni in a gold-embroidered ivory Osariya and Dineth in a crimson velvet Kandyan jacket and cap',
    },
    message:
      'With the blessings of the Triple Gem and our beloved parents, we take our first steps together on the Poruwa — and it would mean the world to have you there.',
  },
  hashtag: '#SanduniWedsDineth',

  date: '2027-09-09',
  timeZone: 'Asia/Colombo',
  utcOffset: '+05:30',

  ceremony: {
    title: 'Poruwa Ceremony',
    sinhala: 'පෝරුව චාරිත්‍රය',
    time: '09:47',
    endTime: '13:30',
    place: 'The Mangala Mandapaya',
    note: 'At the auspicious hour (nekath). Kindly be seated by 9:30 AM.',
  },
  reception: {
    title: 'Wedding Reception',
    sinhala: 'මංගල සාදය',
    time: '19:00',
    endTime: '23:30',
    place: 'The Royal Ballroom',
    note: 'Dinner, dancing and the cutting of the cake.',
  },
  programme: [
    { time: '08:30', title: 'Welcome & procession', text: 'Magul bera drummers and Kandyan dancers lead the bridal party in.' },
    { time: '09:47', title: 'The Poruwa ceremony', sinhala: 'නැකත', text: 'At the auspicious hour: the Ashtaka is recited, little fingers are tied with gold thread and water is poured.' },
    { time: '10:30', title: 'Jayamangala Gatha', text: 'Young girls in white chant the verses of blessing for the couple.' },
    { time: '11:15', title: 'Signing of the register', text: 'The marriage is registered before family and friends.' },
    { time: '12:30', title: 'Wedding lunch', text: 'A traditional feast in the courtyard.' },
    { time: '19:00', title: 'Reception', text: 'An evening of dinner and dancing in the Royal Ballroom.' },
  ],

  venue: {
    name: 'Rajasinghe Heritage Pavilion',
    location: 'Kandy, Sri Lanka',
    addressLines: ['No. 45, Lake Round', 'Kandy 20000', 'Sri Lanka'],
    lat: 7.2921,
    lng: 80.6413,
    gettingThere: [
      { label: 'From Colombo', text: 'About 3 hours by the A1, or 2½ hours via the Central Expressway to Kurunegala.' },
      { label: 'From Kandy station', text: 'Ten minutes by tuk-tuk along the lake.' },
      { label: 'Parking', text: 'Valet parking at the main gate from 8:00 AM.' },
    ],
    mapEmbedUrl: null,
  },

  dressCode: {
    title: 'Traditional or formal',
    text: 'Osariya, sarees and national dress are warmly welcomed. Gentle reds, golds and ivory suit the day beautifully.',
  },

  story: [
    { year: '2018', title: 'The Esala Perahera', text: 'Two strangers on the same crowded balcony on Dalada Veediya, watching the tuskers pass by torchlight.' },
    { year: '2020', title: 'Letters from the hills', text: 'Through a long, quiet year, handwritten letters travelled between Peradeniya and Gampola every week.' },
    { year: '2025', title: 'A promise by the lake', text: 'At dusk beside Kandy Lake, with the temple bells ringing across the water, he asked — and she said yes.' },
    { year: '2027', title: 'The Poruwa', text: 'Now, with our families beside us, we step onto the Poruwa and begin our life together.' },
  ],

  media: {
    procession: {
      src: procession,
      srcSet: `${procession900} 900w, ${procession} 1376w`,
      position: '50% 45%',
      alt: '',
    },
    muralStill: { src: muralFinal, position: '50% 50%', alt: '' },
  },

  rsvp: {
    deadline: '15 August 2027',
    maxGuests: 4,
    endpoint: null,
  },

  music: { src: null, title: 'Udarata — ambient drums & flute', playOnOpen: true },

  closing: {
    line: 'May your blessings accompany us on this beautiful journey.',
    signOff: 'With love and gratitude',
  },

  sampleNotice: 'Demonstration invitation — names, dates, venue and story are sample content.',
}

export const coupleNames = `${invitation.bride.firstName} & ${invitation.groom.firstName}`

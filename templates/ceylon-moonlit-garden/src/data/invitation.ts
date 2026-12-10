import type { InvitationData, Photo } from './types'
import bridePhoto from '../assets/images/bride.webp'
import groomPhoto from '../assets/images/groom.webp'
import garden1600 from '../assets/images/garden-1600.webp'
import garden900 from '../assets/images/garden-900.webp'

const gardenPhoto = (alt: string, position: string): Photo => ({
  src: garden1600,
  srcSet: `${garden900} 900w, ${garden1600} 1600w`,
  position,
  alt,
})

/**
 * ─────────────────────────────────────────────────────────────
 *  THE CEYLON MOONLIT GARDEN — invitation content
 *  Every name, date, time, venue and line of copy lives here.
 *  Edit this file only; the components read from it.
 * ─────────────────────────────────────────────────────────────
 */
export const invitation: InvitationData = {
  bride: {
    firstName: 'Amaya',
    lastName: 'Perera',
    intro:
      'A landscape architect from Kandy who sketches gardens in the margins of everything, and still keeps the pressed frangipani from their first walk together.',
    family: 'Daughter of Mr. & Mrs. Sunil Perera',
    portrait: { src: bridePhoto, position: '50% 22%', alt: 'Amaya in an ivory saree with jasmine in her hair, in the garden' },
  },
  groom: {
    firstName: 'Kavindu',
    lastName: 'Fernando',
    intro:
      'A marine engineer from Negombo with a weakness for monsoon rain, strong Ceylon tea and terrible puns, who learned the names of forty flowers to impress her.',
    family: 'Son of Mr. & Mrs. Ruwan Fernando',
    portrait: { src: groomPhoto, position: '50% 18%', alt: 'Kavindu in an ivory three-piece suit with a white rose boutonniere' },
  },
  monogram: ['A', 'K'],
  heroImage: gardenPhoto('', '55% 60%'),
  hashtag: '#AmayaAndKavindu',

  date: '2027-12-20',
  timeZone: 'Asia/Colombo',
  utcOffset: '+05:30',

  ceremony: {
    title: 'Poruwa Ceremony',
    time: '10:00',
    endTime: '12:30',
    place: 'The Frangipani Lawn',
    note: 'Please be seated by 9:40 AM for the auspicious time.',
  },
  reception: {
    title: 'Moonlit Reception',
    time: '18:30',
    endTime: '23:30',
    place: 'The Glass Conservatory & Terrace',
    note: 'Dinner, music and dancing under the lanterns.',
  },

  venue: {
    name: 'The Botanical Garden Estate',
    location: 'Peradeniya, Sri Lanka',
    addressLines: ['No. 12, Garden Estate Road', 'Peradeniya, Kandy 20400', 'Sri Lanka'],
    mapsQuery: 'The Botanical Garden Estate, Peradeniya, Kandy, Sri Lanka',
    gettingThere:
      'About 15 minutes from Kandy city. Valet parking is available at the main gate, and shuttles run from the Kandy City Centre from 9:00 AM.',
    image: gardenPhoto('A stone path through white flowers to a floral arch beside the estate’s arched verandah at dusk', '62% 55%'),
  },

  dressCode: {
    title: 'Garden Formal',
    text: 'Soft garden tones are warmly welcomed — sage, ivory, champagne and blush. Comfortable shoes for the lawn are a quiet blessing.',
    swatches: ['#A7B09A', '#F7F2E9', '#C6A66B', '#E7C9BE', '#1D382C'],
  },

  invitationMessage:
    'Your presence is the most treasured gift. Join us as two families become one beneath the Ceylon moon.',

  story: [
    {
      year: '2019',
      title: 'A chance meeting',
      text: 'An afternoon downpour at the Royal Botanic Gardens, one umbrella, and a conversation that outlasted the rain.',
    },
    {
      year: '2021',
      title: 'The long way round',
      text: 'Letters across oceans while he was at sea — and a promise to watch the Ella sunrise together when he came home.',
    },
    {
      year: '2025',
      title: 'Under the Galle Fort lights',
      text: 'On the ramparts at dusk, with the lighthouse blinking behind him, he asked. She said yes before he finished.',
    },
    {
      year: '2027',
      title: 'Forever begins',
      text: 'Now we would love you beside us as we begin our greatest adventure in the garden where it all started.',
    },
  ],

  rsvp: {
    deadline: '15 November 2027',
    maxGuests: 4,
    meals: [
      { id: 'lankan', label: 'Sri Lankan feast', hint: 'Rice, curries & sambols' },
      { id: 'western', label: 'Continental', hint: 'Three-course plated' },
      { id: 'vegetarian', label: 'Vegetarian', hint: 'Garden-fresh & meat-free' },
      { id: 'vegan', label: 'Vegan', hint: 'Entirely plant-based' },
    ],
    endpoint: null,
  },

  music: {
    src: null,
    title: 'Moonlit Garden — ambient score',
    playOnOpen: true,
  },

  closing: {
    line: 'We cannot wait to celebrate with you.',
    signOff: 'With love and gratitude.',
  },

  sampleNotice: 'Demonstration invitation — names, dates, venue and story are sample content.',
}

export const coupleNames = `${invitation.bride.firstName} & ${invitation.groom.firstName}`

import ceylonEnvelope from '../assets/posters/ceylon-moonlit-garden-envelope.webp'
import ceylonHero from '../assets/posters/ceylon-moonlit-garden-hero.webp'
import ceylonScene from '../assets/posters/ceylon-moonlit-garden-scene.webp'
import kandyEnvelope from '../assets/posters/udarata-rajasi-envelope.webp'
import kandyHero from '../assets/posters/udarata-rajasi-hero.webp'
import kandyScene from '../assets/posters/udarata-rajasi-scene.webp'

export type Category = 'modern' | 'traditional'

export interface Template {
  slug: string
  name: string
  /** Optional name in Sinhala */
  sinhala?: string
  tagline: string
  description: string
  category: Category
  tags: string[]
  palette: { name: string; hex: string }[]
  scenes: string[]
  highlights: string[]
  posters: { envelope: string; hero: string; scene: string }
  /** Built template, relative to the showcase root (see npm run build:templates) */
  path: string
  /** Accent used for this template's card and preview page */
  accent: string
  ink: string
}

/**
 * Every template shown in the showcase. To add the next design:
 *  1. create templates/<slug>/ (copy an existing template as a starting point)
 *  2. add it to build:templates in the root package.json
 *  3. add an entry here with its posters
 */
export const templates: Template[] = [
  {
    slug: 'udarata-rajasi',
    name: 'Udarata Rajasi',
    sinhala: 'උඩරට',
    tagline: 'A Kandyan heritage wedding, painted in crimson and gold',
    description:
      'A royal Kandyan invitation. Guests break a crimson ශ්‍රී seal on a gold envelope, then scroll through a temple mural that comes alive frame by frame: Liyawel vines grow, lotus flowers bloom and the couple appears beneath the royal parasol.',
    category: 'traditional',
    tags: ['Kandyan', 'Sinhala + English', 'Scroll-animated mural'],
    palette: [
      { name: 'Royal crimson', hex: '#941F25' },
      { name: 'Kandyan red', hex: '#67191C' },
      { name: 'Antique gold', hex: '#B58A43' },
      { name: 'Aged paper', hex: '#E9D9B9' },
      { name: 'Leaf green', hex: '#183D30' },
    ],
    scenes: [
      'Royal envelope with ශ්‍රී seal',
      'Grand Kandyan reveal over a painted procession',
      'Living mural, scrubbed by scroll',
      'The bride & groom',
      'Our journey: a Liyawel timeline',
      'Invitation card with nekath time and countdown',
      'Order of the day + illustrated Kandy map',
      'RSVP',
      'Final blessing',
    ],
    highlights: ['Poruwa nekath time', 'Kandy map + Google Maps & Waze', 'Magul bera ambient music', 'Sinhala lettering throughout'],
    posters: { envelope: kandyEnvelope, hero: kandyHero, scene: kandyScene },
    path: 'templates/udarata-rajasi/index.html',
    accent: '#941F25',
    ink: '#F4E9D2',
  },
  {
    slug: 'ceylon-moonlit-garden',
    name: 'Ceylon Moonlit Garden',
    tagline: 'An enchanted night garden in ivory, sage and champagne gold',
    description:
      'Guests break a gold wax seal on an ivory envelope, then step into a moonlit Sri Lankan botanical garden. They travel through a flowering arch toward the rising moon, meet the couple, and RSVP on a hand-lettered card.',
    category: 'modern',
    tags: ['Garden', 'Cinematic scroll', 'Photo-ready'],
    palette: [
      { name: 'Deep forest', hex: '#142B22' },
      { name: 'Warm ivory', hex: '#F7F2E9' },
      { name: 'Champagne gold', hex: '#C6A66B' },
      { name: 'Muted sage', hex: '#A7B09A' },
      { name: 'Warm beige', hex: '#DCCFBA' },
    ],
    scenes: [
      'Ivory envelope with gold wax seal',
      'Wedding-film title reveal',
      'Cinematic garden & floral arch',
      'Our story with portraits',
      'Wedding details & countdown',
      'Venue reveal with directions',
      'RSVP',
      'Closing scene',
    ],
    highlights: ['Couple photos', 'Live countdown', 'Add to calendar', 'Soft ambient score'],
    posters: { envelope: ceylonEnvelope, hero: ceylonHero, scene: ceylonScene },
    path: 'templates/ceylon-moonlit-garden/index.html',
    accent: '#142B22',
    ink: '#F7F2E9',
  },
]

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All designs' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'modern', label: 'Modern' },
]

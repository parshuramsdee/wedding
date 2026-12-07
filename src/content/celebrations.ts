import { photos, type Photo } from './images'

/**
 * PLACEHOLDER stories that describe only the décor in each photo. Add the real venue,
 * story and couple once the client and the couple agree.
 */

export type Celebration = {
  slug: string
  title: string
  place: string
  venue: string
  style: string
  cover: Photo
  shape: 'arch' | 'wide'
  summary: string
  account: string[]
  images: Photo[]
}

export const celebrations: Celebration[] = [
  {
    slug: 'red-and-ivory-wedding-jaipur',
    title: 'A royal red and ivory wedding in Jaipur',
    place: 'Jaipur, Rajasthan',
    venue: 'A palace-style hotel, Jaipur',
    style: 'Red, ivory and gold',
    cover: photos.redIvory,
    shape: 'arch',
    summary: 'A golden mandap with red roses and white flower strings, for a royal wedding in Jaipur.',
    account: [
      'A royal look for a Jaipur wedding, in red, ivory and gold.',
      'The mandap is carved and golden, with red flowers on every side and white flower strings hanging from the roof.',
    ],
    images: [],
  },
  {
    slug: 'marigold-wedding-colombo',
    title: 'A wedding by the sea in Colombo',
    place: 'Colombo, Sri Lanka',
    venue: 'A city hotel by the sea, Colombo',
    style: 'Marigold, orange and red',
    cover: photos.colombo,
    shape: 'wide',
    summary: 'An open-air mandap with marigold strings and decorated elephants.',
    account: [
      'An outdoor wedding in the city, close to the sea.',
      'Marigold strings hang from the mandap, with rows of red chairs in front. In the evening, the lights and sparklers come on.',
    ],
    images: [photos.colomboSeating, photos.colomboNight, photos.colomboDetail],
  },
  {
    slug: 'beach-wedding-kalutara',
    title: 'A sunset beach wedding in Sri Lanka',
    place: 'Kalutara, Sri Lanka',
    venue: 'A beach resort, Kalutara',
    style: 'Orange and white',
    cover: photos.archWalk,
    shape: 'arch',
    summary: 'Orange arches, white flowers and golden lights, for a small evening wedding by the beach.',
    account: [
      'An evening look for a beach wedding, with warm lights and bright colour.',
      'Guests walk in through a row of orange arches, with white flowers on the sides and lights below.',
    ],
    images: [],
  },
  {
    slug: 'white-flower-wedding-bengaluru',
    title: 'A white flower mandap in Bengaluru',
    place: 'Bengaluru, Karnataka',
    venue: 'A hill-view resort, Bengaluru',
    style: 'White and pink flowers',
    cover: photos.whiteMandap,
    shape: 'arch',
    summary: 'A night wedding under a full roof of white flowers.',
    account: [
      'A grand outdoor mandap, made to glow at night.',
      'The mandap has a full roof of white flowers, with pink and red flowers on the sides.',
    ],
    images: [],
  },
  {
    slug: 'flower-tree-wedding-jaipur',
    title: 'A flower tree wedding in Jaipur',
    place: 'Jaipur, Rajasthan',
    venue: 'A luxury hotel, Jaipur',
    style: 'Cream and pink flowers',
    cover: photos.flowerTree,
    shape: 'arch',
    summary: 'A tall flower tree with long strings of cream flowers.',
    account: [
      'A soft look in cream and pink, for an outdoor wedding.',
      'A tall flower tree stands in the middle, with long flower strings hanging from its branches.',
    ],
    images: [],
  },
  {
    slug: 'ivory-and-gold-wedding-kalutara',
    title: 'An ivory and gold wedding in Sri Lanka',
    place: 'Kalutara, Sri Lanka',
    venue: 'A beach resort, Kalutara',
    style: 'Ivory and gold',
    cover: photos.lilies,
    shape: 'arch',
    summary: 'Fresh white lilies and roses for a beach wedding.',
    account: [
      'A calm, elegant look for a wedding by the sea.',
      'Ivory and gold, with fresh white flowers everywhere.',
    ],
    images: [],
  },
]

export function getCelebration(slug: string) {
  return celebrations.find((c) => c.slug === slug)
}

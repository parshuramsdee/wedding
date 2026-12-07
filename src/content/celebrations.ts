import { photos, type Photo } from './images'

/**
 * Real weddings by the client, from its own Instagram posts (venue, style and length
 * as posted). Couples are not named here: add names only with the couple's permission.
 */

export type Celebration = {
  slug: string
  title: string
  place: string
  venue: string
  style: string
  length?: string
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
    venue: 'Taj Amer, Jaipur',
    style: 'Red, ivory and gold',
    length: '3 days',
    cover: photos.tajAmer,
    shape: 'arch',
    summary: 'A golden mandap with red roses and white flower strings, for a three-day wedding at Taj Amer.',
    account: [
      'The couple kept the other functions simple, so that the wedding day would be the highlight of the three days.',
      'We did the planning and the décor: a carved golden mandap, red and ivory flowers, and white flower strings hanging over the couple.',
    ],
    images: [],
  },
  {
    slug: 'sacred-fire-wedding-colombo',
    title: 'A wedding by the sea in Colombo',
    place: 'Colombo, Sri Lanka',
    venue: 'Cinnamon Life, City of Dreams',
    style: 'Saffron, marigold and gold',
    cover: photos.colombo,
    shape: 'wide',
    summary: 'An open-air mandap covered in marigold, with a theme based on Agni, the sacred fire.',
    account: [
      'This wedding was planned under the open sky, next to the ocean. The theme was Agni, the sacred fire of the pheras.',
      'We used the colours of fire: saffron, marigold and gold. Flowers hung from the mandap, with candles and natural materials all around.',
    ],
    images: [photos.colomboSeating, photos.colomboNight, photos.colomboDetail],
  },
  {
    slug: 'beach-wedding-kalutara',
    title: 'A sunset beach wedding in Sri Lanka',
    place: 'Kalutara, Sri Lanka',
    venue: 'Anantara Kalutara Resort',
    style: 'Orange and warm wood',
    cover: photos.archWalk,
    shape: 'arch',
    summary: 'Orange arches, white flowers and golden lights, for a small evening wedding by the beach.',
    account: [
      'A small and warm wedding, with the ocean behind it and golden light in the evening.',
      'Guests walked in through a row of orange arches, with white flowers on the sides and lights below.',
    ],
    images: [],
  },
  {
    slug: 'three-day-wedding-nandi-hills',
    title: 'A three-day wedding near Nandi Hills',
    place: 'Bengaluru, Karnataka',
    venue: 'JW Marriott Golfshire, Bengaluru',
    style: 'White and pink flowers',
    length: '3 days',
    cover: photos.nandiHills,
    shape: 'arch',
    summary: 'A mandap under a roof of white flowers, for three days of dancing, laughter and family.',
    account: [
      'A three-day family wedding at the foot of Nandi Hills.',
      'We did the planning and the décor. The mandap had a full roof of white flowers, with pink and red flowers on the sides.',
    ],
    images: [],
  },
  {
    slug: 'two-cultures-wedding-jaipur',
    title: 'Two cultures, one wedding in Jaipur',
    place: 'Jaipur, Rajasthan',
    venue: 'Le Méridien, Jaipur',
    style: 'Cream and pink flowers',
    cover: photos.flowerTree,
    shape: 'arch',
    summary: 'A flower tree with long strings of cream flowers, for a wedding that joined two cultures.',
    account: [
      'This wedding brought together two families from two cultures.',
      'We did the planning and the décor. A tall flower tree stood in the middle, with hundreds of flowers hanging from its branches.',
    ],
    images: [],
  },
  {
    slug: 'ivory-and-gold-wedding-kalutara',
    title: 'An ivory and gold wedding in Sri Lanka',
    place: 'Kalutara, Sri Lanka',
    venue: 'Anantara Kalutara Resort',
    style: 'Ivory and gold',
    cover: photos.lilies,
    shape: 'arch',
    summary: 'White lilies and roses by the Indian Ocean, for a couple from two different traditions.',
    account: [
      'A destination wedding on the beach, with the traditions of both families.',
      'We did the planning and the décor, in ivory and gold, with fresh white flowers.',
    ],
    images: [],
  },
]

export function getCelebration(slug: string) {
  return celebrations.find((c) => c.slug === slug)
}

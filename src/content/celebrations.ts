import { photos, type Photo } from './images'

/**
 * SAMPLE: three invented weddings that show how a story page is laid out.
 * Replace with real celebrations, shown only with each family's written consent.
 * Titles never name the family.
 */

export type Chapter = { name: string; note: string; images: Photo[] }

export type Celebration = {
  slug: string
  title: string
  place: string
  venue: string
  year: number
  guests: number
  days: number
  cover: Photo
  shape: 'arch' | 'wide'
  summary: string
  account: string[]
  chapters: Chapter[]
  film?: string
  credits: { role: string; name: string }[]
}

export const celebrations: Celebration[] = [
  {
    slug: 'a-morning-in-the-foothills',
    title: 'A Morning in the Foothills, Pheras in the Mist',
    place: 'The Doon Valley',
    venue: 'A private estate',
    year: 2025,
    guests: 380,
    days: 3,
    cover: photos.mandapDay,
    shape: 'arch',
    summary: 'A mandap of brass and rajnigandha, raised on a lawn the family has owned for four generations.',
    account: [
      'The family wanted the pheras at home, on the lawn where the grandparents had married. The lawn sits on a slope, faces the hills and floods with mist until nine in the morning.',
      'We levelled a platform for the mandap over two weeks, built a brass dome light enough to stand without guy ropes, and timed the ceremony for the hour the mist lifts. Three hundred and eighty guests were seated in clear chairs so that nothing stood between them and the hills.',
    ],
    chapters: [
      { name: 'Mehendi', note: 'Marigold and jasmine strung through the old orchard, one string for every guest.', images: [photos.garlands, photos.couple] },
      { name: 'Sangeet', note: 'Lamps placed by hand along the terrace walls and lit in the last hour of light.', images: [photos.diyas] },
      { name: 'Pheras', note: 'The brass mandap at the hour the mist lifted, 9.14 am.', images: [photos.mandapDay, photos.sherwani] },
    ],
    credits: [],
  },
  {
    slug: 'a-marwari-union',
    title: 'A Marwari Union, Five Days in Ivory',
    place: 'Jodhpur',
    venue: 'A palace and its gardens',
    year: 2025,
    guests: 620,
    days: 5,
    cover: photos.canopy,
    shape: 'wide',
    summary: 'Block-printed canopies cut for one evening. Forty chandeliers, wired the same morning.',
    account: [
      'Five days, six functions and six hundred and twenty guests, a third of them flying in from abroad. The family asked for one colour across the week, ivory, and for nothing to look rented.',
      'Every canopy was block-printed in Bagru for this wedding and cut to the garden. The chandeliers were hung and wired on the morning of the reception, after the lunch tables had cleared.',
    ],
    chapters: [
      { name: 'Haldi', note: 'A courtyard morning in the shade of the zenana walls.', images: [photos.jodhpur] },
      { name: 'Baraat', note: 'The groom arrived beneath the painted gateway as the drums began.', images: [photos.amber] },
      { name: 'Reception', note: 'Dinner for six hundred under printed canopies and forty chandeliers.', images: [photos.canopy, photos.mandapDusk] },
    ],
    credits: [],
  },
  {
    slug: 'a-garden-mehendi',
    title: 'A Garden Mehendi, Jasmine by the Thousand',
    place: 'New Delhi',
    venue: 'A family farmhouse',
    year: 2024,
    guests: 240,
    days: 2,
    cover: photos.couple,
    shape: 'arch',
    summary: 'Nine hundred strings, tied by hand between sunrise and the first guest.',
    account: [
      'A small wedding by the family’s measure, kept to two days and the people who would be at the house in any case.',
      'The mehendi was set under the old trees with nine hundred strings of jasmine, tied on site from five in the morning so that every flower was fresh when the first guest arrived.',
    ],
    chapters: [
      { name: 'Mehendi', note: 'Nine hundred strings of jasmine, hung at three heights.', images: [photos.couple, photos.garlands] },
      { name: 'Pheras', note: 'An evening ceremony beneath the lit tree.', images: [photos.mandapDusk] },
    ],
    credits: [],
  },
]

export function getCelebration(slug: string) {
  return celebrations.find((c) => c.slug === slug)
}

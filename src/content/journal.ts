import { photos, type Photo } from './images'

/**
 * The journal: advice written by the house. SAMPLE drafts, to be reviewed and signed
 * by a partner before launch.
 */

export type Article = {
  slug: string
  title: string
  dek: string
  date: string // ISO date
  readMinutes: number
  photo: Photo
  body: { h?: string; p: string }[]
}

export const articles: Article[] = [
  {
    slug: 'udaipur-or-jaipur',
    title: 'Udaipur or Jaipur in the wedding season',
    dek: 'Both cities can hold a palace wedding of any size. They ask different things of a family.',
    date: '2026-11-18',
    readMinutes: 4,
    photo: photos.udaipur,
    body: [
      { p: 'Families often come to us having already chosen Udaipur. It is easy to see why. The lake gives every function a backdrop, and the city is small enough that guests feel they are at one wedding, not a series of venues.' },
      { h: 'What Udaipur asks of you', p: 'In peak season, from November to February, the best palace hotels on the lake are booked a year or more ahead and carry a steep premium. Rooms are limited, so a guest list of four hundred may need three or four hotels and a boat schedule to link them. Udaipur rewards families who decide early and who value the setting above all else.' },
      { h: 'What Jaipur offers', p: 'Jaipur has more palaces, more rooms and more ways to arrange a week. For the same weeks it usually gives more space for the same investment, and its forts and courtyards suit a baraat in a way that a lakeside terrace cannot. It is also an easier city to reach, with more direct flights.' },
      { h: 'How we advise', p: 'We ask three questions first: how many guests must stay under one roof, which function matters most to the family, and how fixed the dates are. If the muhurat falls in late December and the guest list is long, we will usually say Jaipur. If the list is under two hundred and one evening on the water is the heart of it, Udaipur is worth its premium.' },
    ],
  },
  {
    slug: 'planning-around-the-muhurat',
    title: 'Planning around the muhurat',
    dek: 'The auspicious hour comes first. Everything else, from flights to flowers, is planned backwards from it.',
    date: '2026-10-02',
    readMinutes: 3,
    photo: photos.diyas,
    body: [
      { p: 'For most of the families we work with, the date and hour of the pheras are set by the family pandit before anything else is decided. We treat the muhurat as the one fixed point in the plan.' },
      { h: 'Ask for more than one date', p: 'If your pandit can offer two or three suitable dates, ask for them. A second date can be the difference between the palace you want and the one that is free.' },
      { h: 'Early and late hours', p: 'A muhurat at dawn or after midnight changes the whole week. Guests need to sleep near the mandap, the kitchen needs a second shift, and the light needs to be designed for the hour. We plan those days around rest as much as celebration.' },
      { h: 'Working backwards', p: 'Once the hour is fixed, we set every other function, flight and transfer from it, so that the family arrives at the mandap rested, on time and without having looked at a watch.' },
    ],
  },
  {
    slug: 'how-many-functions',
    title: 'How many functions, and in what order',
    dek: 'Three days or five, the order of the week decides how it feels to the people in it.',
    date: '2026-08-21',
    readMinutes: 3,
    photo: photos.garlands,
    body: [
      { p: 'There is no correct number of functions. Customs differ by community and by family, and we follow yours. What we can offer is a view on pace.' },
      { h: 'Give the week a shape', p: 'A week that rises to the pheras and then rests feels longer and calmer than one where every evening is a performance. We like to keep the largest evening two nights before the wedding, not the night before.' },
      { h: 'Keep one function small', p: 'Families often tell us afterwards that the function they remember most was the smallest: a haldi in a courtyard with forty people, or a breakfast the morning after. We always suggest keeping one.' },
      { h: 'Think of the oldest guest', p: 'Every function has to work for the grandparents. That means shade, seats near the centre, short walks and an early car home. Plan for them and the rest of the guests will follow.' },
    ],
  },
]

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}

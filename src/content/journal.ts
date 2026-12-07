import { photos, type Photo } from './images'

/**
 * The blog: simple wedding planning tips. DRAFTS written for this site, not taken from
 * the client. The client should read and approve each one before launch.
 */

export type Article = {
  slug: string
  title: string
  dek: string
  readMinutes: number
  photo: Photo
  body: { h?: string; p: string }[]
}

export const articles: Article[] = [
  {
    slug: 'udaipur-or-jaipur',
    title: 'Udaipur or Jaipur: which is better for your wedding?',
    dek: 'Both cities are beautiful. The right one depends on your guests, your dates and your budget.',
    readMinutes: 2,
    photo: photos.udaipur,
    body: [
      { p: 'Many families dream of a palace wedding in Rajasthan. Udaipur and Jaipur are the two most popular choices. Here is a simple way to decide.' },
      { h: 'Choose Udaipur for the lake', p: 'Udaipur is known for its lakes. It is a smaller city, so guests feel close to each other. But the best lake hotels get booked early, and they cost more from November to February.' },
      { h: 'Choose Jaipur for more options', p: 'Jaipur has more hotels, more rooms and more flights. It is often easier for a big guest list. Its palaces and forts are also lovely for a baraat.' },
      { h: 'Ask these three questions', p: 'How many guests will stay at the hotel? Which function is most important to you? Can your dates change? Once you know the answers, the choice becomes much easier.' },
    ],
  },
  {
    slug: 'planning-around-the-muhurat',
    title: 'How to plan your wedding around the muhurat',
    dek: 'Fix the muhurat first. Then plan the venue, travel and functions around it.',
    readMinutes: 2,
    photo: photos.diyas,
    body: [
      { p: 'For most Indian families, the muhurat comes first. Once the date and time are fixed, everything else can be planned around them.' },
      { h: 'Ask for two or three dates', p: 'If your pandit can give you more than one date, take them. If your favourite venue is booked on one date, it may be free on another.' },
      { h: 'Very early or very late muhurat', p: 'If the pheras are early in the morning or after midnight, keep the guest rooms close to the mandap. Plan tea and snacks, and give the family time to rest.' },
      { h: 'Plan backwards', p: 'Start from the time of the pheras and go back. When should the baraat start? When should the bride be ready? When should guests arrive? This keeps the day calm.' },
    ],
  },
  {
    slug: 'how-many-functions',
    title: 'How many wedding functions should you have?',
    dek: 'Two days or five days, a good plan keeps everyone happy and not too tired.',
    readMinutes: 2,
    photo: photos.garlands,
    body: [
      { p: 'There is no right number. Every family has its own customs. But a few simple tips can help.' },
      { h: 'Give people time to rest', p: 'Try not to keep a very late sangeet on the night before an early wedding. Guests and family will enjoy both functions more.' },
      { h: 'Keep one function small', p: 'A small haldi or mehndi with close family is often the one people remember most.' },
      { h: 'Think about elders', p: 'Plan shade, comfortable seats, short walks and an early car back to the hotel. If it works for your grandparents, it will work for everyone.' },
    ],
  },
]

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}

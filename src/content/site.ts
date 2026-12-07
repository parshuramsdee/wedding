/**
 * Everything about the house in one place. Change the name, numbers and studios here
 * and every page follows.
 *
 * Values marked SAMPLE are placeholders from the design phase. Replace each one with
 * the real, checked value before the site goes live.
 */

export const site = {
  name: 'Saptapadi', // SAMPLE: the house's real name
  descriptor: 'Wedding Atelier',
  // SAMPLE: the link-preview line shown on WhatsApp, iMessage and search results
  description:
    'A house for Indian weddings. Palaces in Rajasthan, places abroad, and families who measure celebrations in generations.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',

  contact: {
    // SAMPLE: digits only, with country code, no plus sign
    whatsapp: '910000000000',
    whatsappMessage: 'Hello, we would like to speak with the house about a wedding.',
    phoneDisplay: '+91 00000 00000', // SAMPLE
    phoneHref: '+910000000000', // SAMPLE
    email: 'hello@saptapadi.example', // SAMPLE
    hours: 'Monday to Saturday, 10 am to 7 pm IST',
    replyPromise: 'A partner of the house replies within one working day.',
  },

  studios: [
    {
      city: 'New Delhi',
      address: ['Studio address to be added', 'New Delhi'], // SAMPLE
      phoneDisplay: '+91 00000 00001', // SAMPLE
      phoneHref: '+910000000001',
      email: 'delhi@saptapadi.example', // SAMPLE
    },
    {
      city: 'Mumbai',
      address: ['Studio address to be added', 'Mumbai'], // SAMPLE
      phoneDisplay: '+91 00000 00002', // SAMPLE
      phoneHref: '+910000000002',
      email: 'mumbai@saptapadi.example', // SAMPLE
    },
    {
      city: 'Udaipur',
      address: ['Studio address to be added', 'Udaipur'], // SAMPLE
      phoneDisplay: '+91 00000 00003', // SAMPLE
      phoneHref: '+910000000003',
      email: 'udaipur@saptapadi.example', // SAMPLE
    },
  ],

  instagram: 'https://www.instagram.com/', // SAMPLE: the house's own profile

  // SAMPLE: set to the real figures, or set show to false to hide the line
  availability: { show: true, perSeason: 14 },
  foundedYear: 2014, // SAMPLE

  // Films. Leave a value empty and the page shows the poster photo instead.
  // Put .mp4 files in public/film and give their paths, for example '/film/hero.mp4'.
  films: {
    hero: '', // 60 to 90 second loop
    karkhana: '', // 30 to 45 seconds of hands at work
  },
} as const

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/team', label: 'Team' },
  { href: '/credentials', label: 'Credentials' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
] as const

export function whatsappHref(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`
}

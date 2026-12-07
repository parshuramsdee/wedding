/**
 * Everything about the company in one place. Change it here and every page follows.
 * Facts come from the client's own website and Instagram (checked December 2026).
 * Lines marked CONFIRM should be checked with the client before launch.
 */

export const site = {
  name: 'Saptapadi Weddings', // PLACEHOLDER: temporary brand until the client approves
  description:
    'Indian wedding planners based in Delhi. We plan destination weddings in India, Sri Lanka and Dubai: venue, décor, food, guests and travel.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',

  contact: {
    // PLACEHOLDER: every contact detail here and in office, until the client approves the site.
    // whatsapp is digits only, with country code
    whatsapp: '910000000000',
    whatsappMessage: 'Hello, I would like to talk about planning a wedding.',
    phoneDisplay: '+91 00000 00000',
    phoneHref: '+910000000000',
    email: 'hello@example.com',
  },

  office: {
    city: 'Delhi',
    address: ['Office address', 'Delhi, India'],
  },

  instagram: 'https://www.instagram.com/', // PLACEHOLDER
  facebook: 'https://www.facebook.com/', // PLACEHOLDER

  // Films. Leave a value empty and the page shows the poster photo instead.
  // Put .mp4 files in public/film and give their paths, for example '/film/hero.mp4'.
  films: {
    hero: '', // 60 to 90 second loop
    events: '', // 30 to 45 seconds from a corporate event
  },
} as const

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/team', label: 'Team' },
  { href: '/credentials', label: 'Credentials' },
  { href: '/journal', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
] as const

export function whatsappHref(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`
}

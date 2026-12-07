import { photos } from './images'

/**
 * What the company does, how it works, who leads it and what clients say.
 * Service names, founder details, event types and reviews come from the client's website.
 * Lines marked CONFIRM are our wording of how the work is done, to be checked with the client.
 */

export const intro =
  'We are wedding planners from Delhi. We plan Indian weddings in India, Sri Lanka and Dubai, and we take care of everything, so your family can enjoy every function.'

// CONFIRM: the descriptions. The service names are the client's own.
export const services = [
  { slug: 'planning', name: 'Wedding planning', line: 'We plan the full wedding and manage every function on the day.', detail: 'From the first meeting to the vidaai, our team makes the plan, keeps the timings and runs each function.' },
  { slug: 'decor', name: 'Décor and themes', line: 'Mandap, flowers, lights and a theme for each function.', detail: 'Tell us the colours and style you like. We design the look for your haldi, mehndi, sangeet, wedding and reception.' },
  { slug: 'venue', name: 'Venue', line: 'We help you find the right hotel, resort or lawn, and manage it.', detail: 'We suggest venues that suit your city, guest count and budget, then work with the venue team until the wedding is over.' },
  { slug: 'guests', name: 'Guest management', line: 'Invitations, rooms, welcome and help for every guest.', detail: 'We keep the guest list, room list and arrival details in order, so your family does not have to answer every call.' },
  { slug: 'travel', name: 'Travel and logistics', line: 'Pick-up, drop and transport for your guests and your things.', detail: 'We plan airport pick-ups, cars and buses, and make sure everything reaches the venue on time.' },
  { slug: 'catering', name: 'Food and catering', line: 'Menus for every function, to suit your family’s taste.', detail: 'We help you choose the caterer and the menu for each meal, from haldi breakfast to the reception dinner.' },
  { slug: 'entertainment', name: 'Entertainment', line: 'Singers, bands, DJs and anchors for your sangeet and more.', detail: 'We book the artists and manage the stage, sound and timings for each performance.' },
  { slug: 'photography', name: 'Photography and video', line: 'Photographers and film-makers for every function.', detail: 'We arrange the photo and video team and share the function plan with them, so no important moment is missed.' },
  { slug: 'beauty', name: 'Makeup and mehndi', line: 'Makeup, salon services and mehndi artists for the bride and family.', detail: 'We arrange makeup artists, salon treatments and mehndi artists at your venue.' },
  { slug: 'budget', name: 'Budget and vendors', line: 'One clear budget, and one team to handle all the vendors.', detail: 'We plan the wedding to your budget and speak to every vendor for you. We believe in full transparency.' },
] as const

export const looks = [
  {
    photo: photos.garlands,
    label: 'Décor and themes',
    title: 'Flowers, lights and colours for every function',
    line: 'A bright haldi, a lively sangeet, a grand mandap. Each function gets its own look.',
  },
  {
    photo: photos.mehndi,
    label: 'Makeup and mehndi',
    title: 'Mehndi and makeup artists for the bride and family',
    line: 'We arrange the artists at your venue, so nobody has to travel.',
  },
] as const

// From the client's website, under MICE.
export const events = [
  { name: 'Conferences', line: 'Conferences, seminars and meetings, with hotels, travel and stage.' },
  { name: 'Dealer meets and award nights', line: 'Dealer meets, award functions, family days and incentive tours.' },
  { name: 'Launches and exhibitions', line: 'Product launches, exhibitions and road shows.' },
] as const

// CONFIRM: the four steps.
export const process = [
  { n: '1', name: 'We talk', line: 'Tell us your dates, city, number of guests and budget.' },
  { n: '2', name: 'We plan', line: 'We share venue options, décor ideas and a clear budget.' },
  { n: '3', name: 'We prepare', line: 'We book the vendors and plan guest travel, food and every function.' },
  { n: '4', name: 'You celebrate', line: 'Our team is at the venue and manages everything. You enjoy your wedding.' },
] as const

// From the client's About page, in simpler words.
export const values = [
  { name: 'Made for your family', line: 'We plan each wedding around your needs, your traditions and your budget.' },
  { name: 'Full transparency', line: 'We are honest and open in all our dealings with you.' },
  { name: 'Good prices', line: 'We have strong relationships with our vendors, so you get good service at a fair price.' },
  { name: 'Everything in one place', line: 'Venue, décor, food, travel and entertainment, all handled by one team.' },
] as const

// PLACEHOLDER: no real name, photo or career details until the founder approves the site.
// Then set name, bio and photo (put the file in public/img, for example '/img/founder.jpg').
export const founder = {
  name: 'Founder’s name',
  role: 'Founder',
  line: 'A short line about the founder will come here.',
  bio: ['Our founder and team design and manage each wedding, with a close eye on every detail, from the flowers and fabrics to the final setup.'],
  photo: null as string | null,
}

// Short extracts, word for word, from reviews on the client's website. Names are left out until the client approves.
// CONFIRM: the first review is joined to another one there, so the family's name is not clear.
export const words = [
  { quote: 'They provided us the best services for our family’s first destination wedding in Jaipur.', by: 'Wedding family, Jaipur' },
  { quote: 'We thank Catapultt for making this residential conference a success.', by: 'Company client, New Delhi' },
  { quote: 'Service, food, room, entertainment and activities were all very nice. We really didn’t want to leave.', by: 'Guest, three-day conference' },
] as const

// Add genuine press mentions only. The section is hidden while this list is empty.
export const press: { outlet: string; title: string; year: number; href?: string }[] = []

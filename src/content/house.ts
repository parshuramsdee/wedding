import { photos } from './images'

/**
 * The house: what it handles, how it works, who leads it and what families say.
 * Lines marked CLAIM must be checked as true before launch. Lines marked SAMPLE are
 * placeholders.
 */

export const manifesto =
  'We make weddings for families who measure celebrations in generations, not guest counts. In palaces that have hosted kings, and in places that have never hosted anyone at all.'

export const services = [
  {
    slug: 'design',
    name: 'Design and décor',
    line: 'Mandaps, florals, light and stationery, drawn as one story for every function.',
    detail: [
      'Each wedding begins as a design book: a palette, a flower and a material for every function, from the haldi to the reception. We build the key pieces at full scale before you approve them.',
      'Mandaps are drawn and raised by our own carpenters, and flowers are strung on site the morning they are hung.', // CLAIM
    ],
  },
  {
    slug: 'food',
    name: 'Food',
    line: 'Menus by region and by function, tasted with the family before they are fixed.',
    detail: [
      'We work with the palace kitchens and with caterers we have cooked beside for years. Every menu is tasted by the family, and every dietary need on the guest list is known to the kitchen before the first meal.',
    ],
  },
  {
    slug: 'hospitality',
    name: 'Guest hospitality',
    line: 'A desk that knows each guest by name, from invitation to departure.',
    detail: [
      'Invitations, RSVPs, rooms and welcome hampers are kept in one guest ledger. A hospitality desk at every hotel answers to the same partner, so no guest has to explain themselves twice.',
    ],
  },
  {
    slug: 'travel',
    name: 'Travel and logistics',
    line: 'Flights, charters, cars and timings, planned around the muhurat.',
    detail: [
      'Scheduled and charter flights, airport arrivals, convoys between venues and the timing of every transfer, planned backwards from the muhurat so that nothing waits on a car.',
    ],
  },
  {
    slug: 'entertainment',
    name: 'Entertainment',
    line: 'Musicians, performers and the sangeet, rehearsed with the family.',
    detail: [
      'From a single sarangi at breakfast to a full sangeet production, we book, brief and rehearse every performer, and choreograph the family’s own performances if they wish.',
    ],
  },
  {
    slug: 'security',
    name: 'Security and privacy',
    line: 'Guest lists, photography rules and NDAs, held as closely as you need.',
    detail: [
      'We offer a mutual NDA before the first meeting. Guest access, photography and social media rules are agreed with the family and briefed to every vendor and member of staff.',
    ],
  },
] as const

export const atelier = [
  {
    photo: photos.sherwani,
    label: 'Couture and styling',
    title: 'Fittings, jewellery and the hour the safa is tied',
    line: 'Each look for each function, planned with your couturier and kept by one stylist.',
  },
  {
    photo: photos.garlands,
    label: 'Décor looks',
    title: 'A palette, a flower and a material for every function',
    line: 'Drawn as one story from haldi to reception, then built at full scale before you approve it.',
  },
] as const

export const crafts = [
  { name: 'Flowers', line: 'Rajnigandha and marigold, strung on site the morning they are hung.' }, // CLAIM
  { name: 'Structure', line: 'Mandaps drawn, carved and raised by our own carpenters.' }, // CLAIM
  { name: 'Light', line: 'Every lamp is placed by hand and lit by hand, in the last hour before the gates open.' }, // CLAIM
] as const

export const process = [
  { n: 'I', name: 'The Audience', line: 'A first private meeting with the family, at your home or ours.' },
  { n: 'II', name: 'The Vision', line: 'The concept, the palace and the design language, presented as one book.' },
  { n: 'III', name: 'The Atelier', line: 'Production, looks and the journey of every guest, from invitation to departure.' },
  { n: 'IV', name: 'The Days', line: 'The wedding itself, run from a single sheet by the partner you met first.' },
] as const

// SAMPLE: invented partners. Replace names, roles, lines and add portraits
// (public/img/team/<slug>.jpg, then set the photo field).
export const partners = [
  {
    slug: 'meera-rathore',
    name: 'Meera Rathore',
    role: 'Founder and creative director',
    line: 'Draws every wedding before a single flower is ordered.',
    bio: 'Meera founded the house after a decade designing for palace hotels in Rajasthan. She leads the design of every wedding and meets each family first.',
    photo: null as string | null,
  },
  {
    slug: 'arjun-sethi',
    name: 'Arjun Sethi',
    role: 'Partner, production',
    line: 'Has never let a mandap go up later than the run sheet says.',
    bio: 'Arjun runs the karkhana: the carpenters, florists and lighting crews who build each wedding on site.',
    photo: null as string | null,
  },
  {
    slug: 'naina-kapoor',
    name: 'Naina Kapoor',
    role: 'Partner, hospitality',
    line: 'Knows every guest by name before they land.',
    bio: 'Naina leads guest hospitality, travel and the guest ledger, from the first invitation to the last departure.',
    photo: null as string | null,
  },
  {
    slug: 'kabir-malhotra',
    name: 'Kabir Malhotra',
    role: 'Partner, families',
    line: 'The one number a family needs, from first call to vidaai.',
    bio: 'Kabir is the lead partner for families planning abroad, and the house’s link with palaces and hotels outside India.',
    photo: null as string | null,
  },
]

// SAMPLE: replace with real words, used with the family's permission.
export const words = [
  { quote: 'They never once asked us to decide the same thing twice.', by: 'Mother of the bride, Mumbai' },
  { quote: 'Four hundred guests, five days, and my father only had to cry at the vidaai.', by: 'The bride, Udaipur' },
  { quote: 'Our assistant had one phone number for the whole week, and it was always answered.', by: 'Father of the groom, London' },
] as const

// Add genuine press mentions only. The section is hidden while this list is empty.
export const press: { outlet: string; title: string; year: number; href?: string }[] = []

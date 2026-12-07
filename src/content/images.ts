/**
 * Every photograph the site uses, with its size and a description for screen readers.
 * These are stand-ins chosen during the design phase, from Unsplash unless marked CLIENT.
 * CLIENT photographs come from the client's Instagram and are for the private pitch only:
 * get written permission, and the full-size files, before the site is public.
 */

export type Photo = { src: string; width: number; height: number; alt: string }

const p = (src: string, width: number, height: number, alt: string): Photo => ({
  src: `/img/${src}`,
  width,
  height,
  alt,
})

export const photos = {
  mandapAisle: p('mandap-aisle.jpg', 1600, 2080, 'An ivory aisle between banks of white flowers, leading to a domed mandap with hills in the mist behind'),
  candleTable: p('candle-table.jpg', 1400, 2100, 'A draped table set with candles and flowers, glowing amber'),
  hangingFlowers: p('hanging-flowers.jpg', 1400, 2100, 'Cream and apricot flowers suspended in pale light'),
  flowerTree: p('flower-tree.jpg', 620, 768, 'Long strings of cream flowers hanging from a carved tree'), // CLIENT
  lilies: p('lilies.jpg', 620, 775, 'White lilies and roses, close up'), // CLIENT
  archWalk: p('arch-walk.jpg', 620, 775, 'A walk of terracotta arches at night, edged with white flowers and lit from below'), // CLIENT
  redIvory: p('wedding-red-ivory.jpg', 620, 775, 'A carved golden mandap with red flowers and white flower strings, at night'), // CLIENT
  whiteMandap: p('wedding-white-mandap.jpg', 620, 775, 'A mandap under a roof of white flowers, lit at night'), // CLIENT
  colombo: p('wedding-colombo.jpg', 1440, 959, 'A marigold mandap with decorated elephants on each side'), // CLIENT
  colomboSeating: p('wedding-colombo-seating.jpg', 1440, 959, 'Rows of red chairs and marigold pots in front of the mandap'), // CLIENT
  colomboDetail: p('wedding-colombo-detail.jpg', 1440, 959, 'Orange lilies, pearls and a candle on a wooden table'), // CLIENT
  colomboNight: p('wedding-colombo-night.jpg', 1440, 959, 'Sparklers and lights at night, with the towers of Colombo behind'), // CLIENT
  mehndi: p('mehndi.jpg', 1200, 1798, 'A hand with fresh mehndi held up to the camera'),
  mandapDusk: p('mandap-dusk.jpg', 1600, 2400, 'A mandap at dusk beneath an old tree hung with long strings of flowers and lights, mirrored in a still aisle'),
  canopy: p('canopy.jpg', 1600, 1067, 'Dinner tables under a white draped canopy hung with chandeliers, on a lawn at dusk'),
  garlands: p('garlands.jpg', 1000, 1500, 'Strings of marigold and white jasmine hanging in a row'),
  diyas: p('diyas.jpg', 1400, 2100, 'Small brass lamps burning on a copper plate in a dark room'),
  udaipur: p('udaipur.jpg', 900, 1200, 'A white palace above a lake at dusk'),
  jaipur: p('jaipur.jpg', 900, 1350, 'Seven storeys of cream palace balconies'),
  goa: p('goa.jpg', 900, 1350, 'A palm leaning over an empty beach in soft evening light'),
  sriLankaBeach: p('srilanka-beach.jpg', 1000, 1294, 'A sandy beach with palm trees and small boats, from above'),
  colomboCity: p('colombo-city.jpg', 1000, 1250, 'The Lotus Tower in Colombo at sunset'),
  dubai: p('dubai.jpg', 1000, 1206, 'The Dubai skyline at sunset, seen through an arch'),
  angkor: p('angkor.jpg', 1000, 1250, 'Angkor Wat in Cambodia at sunrise'),
} satisfies Record<string, Photo>

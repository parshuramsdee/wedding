/**
 * Every photograph the site uses, with its size and a description for screen readers.
 * All of these are stand-ins from Unsplash, chosen during the design phase. Replace them
 * with the house's own photographs (same keys, new files in public/img) before launch.
 */

export type Photo = { src: string; width: number; height: number; alt: string }

const p = (src: string, width: number, height: number, alt: string): Photo => ({
  src: `/img/${src}`,
  width,
  height,
  alt,
})

export const photos = {
  mandapDay: p('mandap-day.jpg', 1600, 2224, 'A cream and gold mandap on a lawn, clear chairs set before it, hills in the haze behind'),
  mandapDusk: p('mandap-dusk.jpg', 1600, 2400, 'A mandap at dusk beneath an old tree hung with long strings of flowers and lights, mirrored in a still aisle'),
  canopy: p('canopy.jpg', 1600, 1067, 'Dinner tables under a white draped canopy hung with chandeliers, on a lawn at dusk'),
  couple: p('couple.jpg', 900, 1350, 'A couple laughing beneath hanging strings of cream jasmine'),
  sherwani: p('sherwani.jpg', 1000, 1500, 'An ivory embroidered sherwani with a pearl and emerald necklace, hung before a brass door'),
  garlands: p('garlands.jpg', 1000, 1500, 'Strings of marigold and white jasmine hanging in a row'),
  diyas: p('diyas.jpg', 1400, 2100, 'Small brass lamps burning on a copper plate in a dark room'),
  udaipur: p('udaipur.jpg', 900, 1200, 'The City Palace above Lake Pichola at dusk'),
  jaipur: p('jaipur.jpg', 900, 1350, 'Seven storeys of cream balconies at the Chandra Mahal, Jaipur'),
  amber: p('amber.jpg', 900, 1241, 'The painted vault of a gateway at Amer Fort'),
  jodhpur: p('jodhpur.jpg', 900, 1348, 'Carved sandstone balconies high above a pale blue city'),
  kerala: p('kerala.jpg', 900, 1350, 'A houseboat moored under coconut palms on the backwaters'),
  goa: p('goa.jpg', 900, 1350, 'A palm leaning over an empty beach in soft evening light'),
  hills: p('hills.jpg', 900, 1170, 'A hilltop estate above ridges fading into mist'),
  como: p('como.jpg', 1000, 1500, 'A lakeside villa beneath steep green mountains, a wooden boat passing'),
  abudhabi: p('abudhabi.jpg', 1000, 1500, 'White domed palace architecture and arcades under a clear sky'),
  bali: p('bali.jpg', 1000, 1327, 'A tiered temple reflected in a still lake in the morning mist'),
} satisfies Record<string, Photo>

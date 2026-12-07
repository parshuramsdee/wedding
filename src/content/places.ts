import { photos, type Photo } from './images'

/**
 * Palaces and places shown in the sideways row on the home page.
 * CHECK: only list a palace the house can genuinely secure. The palace names and
 * founding years are real; whether this house works there is not yet confirmed.
 */

export type Place = { photo: Photo; region: string; name: string; moment: string; abroad?: boolean }

export const places: Place[] = [
  { photo: photos.udaipur, region: 'Udaipur · Begun 1559', name: 'The City Palace', moment: 'Sangeet on the lake terrace as the palace lights come up.' },
  { photo: photos.jaipur, region: 'Jaipur · 1727', name: 'Chandra Mahal', moment: 'Dinner in the courtyard, beneath seven storeys of lit balconies.' },
  { photo: photos.amber, region: 'Amer · 1592', name: 'Amer Fort', moment: 'Guests enter at dusk beneath the painted Ganesh Pol.' },
  { photo: photos.jodhpur, region: 'Jodhpur · 1459', name: 'Mehrangarh', moment: 'A reception on the ramparts, the blue city four hundred feet below.' },
  { photo: photos.kerala, region: 'Kerala · The backwaters', name: 'Kumarakom', moment: 'Pheras on the water. The baraat arrives by boat.' },
  { photo: photos.goa, region: 'Goa · The southern coast', name: 'A cove without a name', moment: 'A mandap on sand that has not held one before.' },
  { photo: photos.hills, region: 'Uttarakhand · The ridge', name: 'Mussoorie', moment: 'Winter pheras above the cloud line. Bonfires after.' },
  { photo: photos.como, region: 'Italy · Lombardy', name: 'Lake Como', moment: 'A ceremony on a lakeside terrace. Guests arrive by boat.', abroad: true },
  { photo: photos.abudhabi, region: 'United Arab Emirates', name: 'Abu Dhabi', moment: 'A reception under domes and arcades, three hours from home.', abroad: true },
  { photo: photos.bali, region: 'Indonesia', name: 'Bali', moment: 'Morning pheras above a lake, the mist still lifting.', abroad: true },
]

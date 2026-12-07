import { photos, type Photo } from './images'

/**
 * Places where the client has planned weddings or events, or says it works.
 * PLACEHOLDER: hotels are not named until the client approves.
 */

export type Place = { photo: Photo; region: string; name: string; note: string; abroad?: boolean }

export const places: Place[] = [
  { photo: photos.jaipur, region: 'Rajasthan', name: 'Jaipur', note: 'Royal weddings in palace-style hotels.' },
  { photo: photos.whiteMandap, region: 'Karnataka', name: 'Bengaluru', note: 'Resort weddings close to the city.' },
  { photo: photos.sriLankaBeach, region: 'Sri Lanka', name: 'Kalutara', note: 'Beach weddings at a resort by the ocean.', abroad: true },
  { photo: photos.colomboCity, region: 'Sri Lanka', name: 'Colombo', note: 'An open-air wedding by the sea.', abroad: true },
  { photo: photos.dubai, region: 'United Arab Emirates', name: 'Dubai', note: 'A grand wedding in a luxury hotel.', abroad: true },
  { photo: photos.goa, region: 'India', name: 'Goa', note: 'A company event at a beach resort.' },
  { photo: photos.angkor, region: 'South-East Asia', name: 'Cambodia', note: 'We also plan weddings and events in Cambodia.', abroad: true },
]

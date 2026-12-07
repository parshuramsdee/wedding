import { photos, type Photo } from './images'

/**
 * Places where the client has planned weddings or events, or says it works.
 * Venues are the ones tagged in the client's own Instagram posts.
 */

export type Place = { photo: Photo; region: string; name: string; note: string; abroad?: boolean }

export const places: Place[] = [
  { photo: photos.jaipur, region: 'Rajasthan', name: 'Jaipur', note: 'Weddings at Taj Amer, Le Méridien and Anantara Jewel Bagh.' },
  { photo: photos.nandiHills, region: 'Karnataka', name: 'Bengaluru', note: 'Weddings near Nandi Hills, at JW Marriott Golfshire.' },
  { photo: photos.sriLankaBeach, region: 'Sri Lanka', name: 'Kalutara', note: 'Beach weddings at Anantara Kalutara Resort.', abroad: true },
  { photo: photos.colomboCity, region: 'Sri Lanka', name: 'Colombo', note: 'An open-air wedding by the sea at Cinnamon Life.', abroad: true },
  { photo: photos.dubai, region: 'United Arab Emirates', name: 'Dubai', note: 'A grand wedding at Palazzo Versace Dubai.', abroad: true },
  { photo: photos.goa, region: 'India', name: 'Goa', note: 'A company event at The Leela, Goa.' },
  { photo: photos.angkor, region: 'South-East Asia', name: 'Cambodia', note: 'We also plan weddings and events in Cambodia.', abroad: true },
]

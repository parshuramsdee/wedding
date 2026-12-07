# Saptapadi · Wedding Atelier

Next.js 16 site. The name Saptapadi is a placeholder.

## Run it

```bash
npm install
cp .env.example .env.local   # then set ARCHIVE_SECRET (openssl rand -base64 48)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live

| What | File |
| --- | --- |
| Name, phone, WhatsApp, email, studios, film paths | `src/content/site.ts` |
| Photos (all in `public/img`) | `src/content/images.ts` |
| Celebrations (each gets `/gallery/<slug>`) | `src/content/celebrations.ts` |
| Palaces and places, India and abroad | `src/content/places.ts` |
| Services, partners, quotes, press, process | `src/content/house.ts` |
| Journal articles | `src/content/journal.ts` |
| Privacy and terms wording | `src/app/privacy`, `src/app/terms` |

Search the content files for `SAMPLE` and `CLAIM`: every one marks text or a figure that must be replaced or checked before launch.

## Films

Put 60–90 second muted MP4 files in `public/film/` and set `site.films.hero` and `site.films.karkhana`, e.g. `'/film/hero.mp4'`. While a path is empty the photo shows instead. People who prefer reduced motion always see the photo.

## Enquiries

Every screen of the enquiry form is sent to `/api/enquiry` as soon as it is answered, so a family that stops after their name and number is still a lead.

- Locally, each lead is a JSON file in `data/enquiries/` (ignored by git).
- If `ENQUIRY_WEBHOOK_URL` is set, each screen is also POSTed there as JSON (Zapier, Make, Google Apps Script, a CRM).
- **On Vercel or any read-only host the webhook is required**, because files cannot be written there.

## Private archive

```bash
npm run archive:link -- --family "Mehta" --days 14
```

This prints a signed link to `/archive` that opens only for that family and stops working after the given days (1–90). It needs `ARCHIVE_SECRET` and `NEXT_PUBLIC_SITE_URL`. Changing the secret closes every link already sent.

# Wedding planner site

Next.js 16 site. A design pitch. The brand (Saptapadi), contact details, founder and hotels are placeholders until the client approves.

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
| Name, phone, WhatsApp, email, office, film paths | `src/content/site.ts` |
| Photos (all in `public/img`) | `src/content/images.ts` |
| Weddings (each gets `/gallery/<slug>`) | `src/content/celebrations.ts` |
| Places, India and abroad | `src/content/places.ts` |
| Services, founder, reviews, events, steps | `src/content/house.ts` |
| Blog articles | `src/content/journal.ts` |
| Privacy and terms wording | `src/app/privacy`, `src/app/terms` |

Search `src` for `PLACEHOLDER`, `CONFIRM`, `CLIENT`, `DRAFTS` and `SAMPLE`: each marks text to check with the client, or a photo that needs permission, before launch.

## Films

Put 60–90 second muted MP4 files in `public/film/` and set `site.films.hero` and `site.films.events`, e.g. `'/film/hero.mp4'`. While a path is empty the photo shows instead. People who prefer reduced motion always see the photo.

## Enquiries

Every screen of the enquiry form is sent to `/api/enquiry` as soon as it is answered, so a family that stops after their name and number is still a lead.

- Locally, each lead is a JSON file in `data/enquiries/` (ignored by git).
- If `ENQUIRY_WEBHOOK_URL` is set, each screen is also POSTed there as JSON (Zapier, Make, Google Apps Script, a CRM).
- On Cloudflare, each lead is an entry in the `ENQUIRIES` KV storage (dashboard: Storage & databases, then KV).
- **On Vercel or any other read-only host the webhook is required**, because files cannot be written there.

## Private archive

```bash
npm run archive:link -- --family "Mehta" --days 14
```

This prints a signed link to `/archive` that opens only for that family and stops working after the given days (1–90). It needs `ARCHIVE_SECRET` and `NEXT_PUBLIC_SITE_URL`. Changing the secret closes every link already sent.

## Deploy to Cloudflare Workers

In the Worker's build settings:

| Setting | Value |
| --- | --- |
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Build variable | `NEXT_PUBLIC_SITE_URL` = the site's public address |

The Worker's name in the dashboard must match `name` and `service` in `wrangler.jsonc`. `ARCHIVE_SECRET` is a runtime secret, needed only for private album links. Test locally in the Workers runtime with `npm run cf:preview`.

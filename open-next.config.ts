import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Every page is prerendered at build time and nothing is revalidated, so the pages are
// served from the Worker's own static files. No paid storage is needed.
export default {
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // "npm run build" runs OpenNext, so OpenNext must call Next.js directly or it would loop.
  buildCommand: 'npx next build',
}

#!/usr/bin/env node
// Creates one expiring private-archive link for one family.
//   npm run archive:link -- --family "The Mehra family" --days 14
// Reads ARCHIVE_SECRET and NEXT_PUBLIC_SITE_URL from the environment or from .env.local.

import { createHmac } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'

if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}

const args = process.argv.slice(2)
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const family = arg('family')
const days = Number(arg('days', '14'))
const secret = process.env.ARCHIVE_SECRET
const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

if (!family) {
  console.error('Give the family a name: --family "The Mehra family"')
  process.exit(1)
}
if (!secret || secret.length < 32) {
  console.error('Set ARCHIVE_SECRET (at least 32 characters) in .env.local first.')
  process.exit(1)
}
if (!Number.isFinite(days) || days <= 0 || days > 90) {
  console.error('--days must be between 1 and 90')
  process.exit(1)
}

const expires = Date.now() + days * 24 * 60 * 60 * 1000
const payload = Buffer.from(JSON.stringify({ f: family, e: expires })).toString('base64url')
const sig = createHmac('sha256', secret).update(payload).digest('base64url')

console.log(`${base.replace(/\/$/, '')}/archive?key=${payload}.${sig}`)
console.log(`For ${family}, valid until ${new Date(expires).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`)

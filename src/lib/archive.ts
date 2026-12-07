import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Private archive links. Each link carries the family's name and an expiry date,
 * signed with ARCHIVE_SECRET so it cannot be altered or extended. Create links with
 * `npm run archive:link -- --family "Family name" --days 14`.
 */

export type ArchivePass = { family: string; expires: number }

function secret() {
  const s = process.env.ARCHIVE_SECRET
  return s && s.length >= 32 ? s : null
}

function sign(payload: string, key: string) {
  return createHmac('sha256', key).update(payload).digest('base64url')
}

export function verifyArchiveToken(token: string | undefined, now: number = Date.now()): ArchivePass | { error: 'missing' | 'invalid' | 'expired' | 'unconfigured' } {
  const key = secret()
  if (!key) return { error: 'unconfigured' }
  if (!token) return { error: 'missing' }
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return { error: 'invalid' }
  const expected = Buffer.from(sign(payload, key))
  const given = Buffer.from(sig)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return { error: 'invalid' }
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { f?: unknown; e?: unknown }
    if (typeof data.f !== 'string' || typeof data.e !== 'number') return { error: 'invalid' }
    if (data.e < now) return { error: 'expired' }
    return { family: data.f, expires: data.e }
  } catch {
    return { error: 'invalid' }
  }
}

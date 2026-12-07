import { randomUUID } from 'node:crypto'
import { saveEnquiry } from '@/lib/enquiries'

/**
 * Receives the enquiry one screen at a time. The first screen (name, contact, channel)
 * creates the lead and returns its id; each later screen adds to it.
 */

const STEPS = ['contact', 'who', 'when', 'where', 'scale', 'investment'] as const
const ALLOWED: Record<(typeof STEPS)[number], string[]> = {
  contact: ['name', 'contact', 'channel'],
  who: ['who'],
  when: ['when', 'flexible'],
  where: ['where'],
  scale: ['functions', 'guests'],
  investment: ['investment', 'nda'],
}
const ID = /^[0-9a-f-]{36}$/

function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status })
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) return bad('Send JSON')
  const raw = await request.text()
  if (raw.length > 8000) return bad('Too large', 413)

  let body: { id?: unknown; step?: unknown; fields?: unknown; final?: unknown }
  try {
    body = JSON.parse(raw)
  } catch {
    return bad('Not valid JSON')
  }

  const step = STEPS.find((s) => s === body.step)
  if (!step) return bad('Unknown step')
  if (typeof body.fields !== 'object' || body.fields === null) return bad('Missing fields')
  const input = body.fields as Record<string, unknown>

  // Bots fill the hidden website field. Pretend to accept and store nothing.
  if (step === 'contact' && typeof input.website === 'string' && input.website.trim()) {
    return Response.json({ id: randomUUID() })
  }

  const fields: Record<string, string | boolean> = {}
  for (const key of ALLOWED[step]) {
    const v = input[key]
    if (typeof v === 'boolean') fields[key] = v
    else if (typeof v === 'string') fields[key] = v.trim().slice(0, 300)
  }

  let id: string
  if (step === 'contact') {
    if (!fields.name || !fields.contact || !fields.channel) return bad('Name, contact and channel are needed')
    id = typeof body.id === 'string' && ID.test(body.id) ? body.id : randomUUID()
  } else {
    if (typeof body.id !== 'string' || !ID.test(body.id)) return bad('Send the contact screen first')
    id = body.id
  }

  try {
    await saveEnquiry(id, step, fields, body.final === true, new Date().toISOString())
  } catch {
    return bad('Could not store the enquiry', 503)
  }
  return Response.json({ id })
}

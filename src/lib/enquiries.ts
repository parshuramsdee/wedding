import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { getCloudflareContext } from '@opennextjs/cloudflare'

/**
 * Where enquiries go. On Cloudflare each enquiry is one entry in the ENQUIRIES KV
 * storage. Anywhere else it is one JSON file in data/enquiries/. When
 * ENQUIRY_WEBHOOK_URL is set, it is also forwarded there after every step, so a CRM,
 * email automation or Slack channel sees a lead as soon as the first screen is sent.
 */

export type EnquiryRecord = {
  id: string
  createdAt: string
  updatedAt: string
  complete: boolean
  steps: string[]
  fields: Record<string, string | boolean>
}

const DIR = path.join(process.cwd(), 'data', 'enquiries')

type Store = { get(key: string): Promise<string | null>; put(key: string, value: string): Promise<void> }

/** The Cloudflare storage, or null when the site runs on an ordinary server. */
function cloudStore(): Store | null {
  try {
    return (getCloudflareContext().env as { ENQUIRIES?: Store }).ENQUIRIES ?? null
  } catch {
    return null
  }
}

async function read(id: string, store: Store | null): Promise<EnquiryRecord | null> {
  try {
    if (store) return JSON.parse((await store.get(id)) ?? 'null') as EnquiryRecord | null
    return JSON.parse(await readFile(path.join(DIR, `${id}.json`), 'utf8')) as EnquiryRecord
  } catch {
    return null
  }
}

export async function saveEnquiry(
  id: string,
  step: string,
  fields: Record<string, string | boolean>,
  complete: boolean,
  nowIso: string,
): Promise<EnquiryRecord> {
  const store = cloudStore()
  const existing = await read(id, store)
  const record: EnquiryRecord = {
    id,
    createdAt: existing?.createdAt ?? nowIso,
    updatedAt: nowIso,
    complete: complete || Boolean(existing?.complete),
    steps: [...new Set([...(existing?.steps ?? []), step])],
    fields: { ...(existing?.fields ?? {}), ...fields },
  }

  let stored = false
  try {
    if (store) {
      await store.put(id, JSON.stringify(record, null, 2))
    } else {
      await mkdir(DIR, { recursive: true })
      await writeFile(path.join(DIR, `${id}.json`), JSON.stringify(record, null, 2))
    }
    stored = true
  } catch (err) {
    console.warn('[enquiry] could not save:', (err as Error).message)
  }

  const hook = process.env.ENQUIRY_WEBHOOK_URL
  if (hook) {
    try {
      const res = await fetch(hook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: complete ? 'enquiry.complete' : 'enquiry.step', step, enquiry: record }),
        signal: AbortSignal.timeout(8000),
      })
      if (!res.ok) throw new Error(`webhook answered ${res.status}`)
      stored = true
    } catch (err) {
      console.warn('[enquiry] webhook failed:', (err as Error).message)
    }
  }

  if (!stored) throw new Error('The enquiry could not be stored anywhere')
  return record
}

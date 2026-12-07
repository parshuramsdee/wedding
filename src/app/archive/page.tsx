import type { Metadata } from 'next'
import { connection } from 'next/server'
import { Suspense } from 'react'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { celebrations } from '@/content/celebrations'
import { verifyArchiveToken } from '@/lib/archive'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Private archive',
  robots: { index: false, follow: false },
}

export default function ArchivePage({ searchParams }: PageProps<'/archive'>) {
  return (
    <Suspense fallback={<PageHead label="Private archive" title="Opening the archive." />}>
      <Archive searchParams={searchParams} />
    </Suspense>
  )
}

const MESSAGES = {
  missing: 'The archive opens with a private link, sent to each family after a first meeting.',
  invalid: 'This link is not one we recognise. Please use the link exactly as it was sent to you.',
  expired: 'This link has expired. Ask your partner of the house for a new one.',
  unconfigured: 'The archive is not open yet.',
} as const

async function Archive({ searchParams }: Pick<PageProps<'/archive'>, 'searchParams'>) {
  await connection()
  const { key } = await searchParams
  const pass = verifyArchiveToken(typeof key === 'string' ? key : undefined)

  if ('error' in pass) {
    return (
      <>
        <PageHead label="Private archive" title="Kept for families." lede={MESSAGES[pass.error]} />
        <section className="grid page-cta compact">
          <p>Our full portfolio, including weddings we do not show in public, is shared one family at a time.</p>
          <div><EnquireButton className="btn">Request a private audience</EnquireButton></div>
        </section>
      </>
    )
  }

  // SAMPLE: the archive shows the public celebrations until the private ones are added.
  const iso = new Date(pass.expires).toISOString().slice(0, 10)
  return (
    <>
      <PageHead label="Private archive" title={`For ${pass.family}.`} lede={`This link is yours alone and closes on ${formatDate(iso)}. Please do not forward it.`} />
      <section className="room archive-grid" aria-label="Archive">
        {celebrations.map((c) => (
          <article key={c.slug} className="grid archive-item">
            <div className="ai-text">
              <p className="label">{c.place} · {c.year} · {c.guests} guests</p>
              <h2>{c.title}</h2>
              <p className="quiet">{c.summary}</p>
            </div>
            <ul className="ai-images">
              {[c.cover, ...c.chapters.flatMap((ch) => ch.images)].filter((img, i, all) => all.findIndex((x) => x.src === img.src) === i).slice(0, 4).map((img) => (
                <li key={img.src}><Photo photo={img} sizes="(max-width: 820px) 43vw, 20vw" /></li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </>
  )
}

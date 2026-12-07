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
  title: 'Private album',
  robots: { index: false, follow: false },
}

export default function ArchivePage({ searchParams }: PageProps<'/archive'>) {
  return (
    <Suspense fallback={<PageHead label="Private album" title="Opening your album." />}>
      <Archive searchParams={searchParams} />
    </Suspense>
  )
}

const MESSAGES = {
  missing: 'This album opens with a private link. Please ask us for one.',
  invalid: 'This link is not correct. Please use the same link we sent you.',
  expired: 'This link has expired. Please ask us for a new one.',
  unconfigured: 'This album is not ready yet.',
} as const

async function Archive({ searchParams }: Pick<PageProps<'/archive'>, 'searchParams'>) {
  await connection()
  const { key } = await searchParams
  const pass = verifyArchiveToken(typeof key === 'string' ? key : undefined)

  if ('error' in pass) {
    return (
      <>
        <PageHead label="Private album" title="This album is private." lede={MESSAGES[pass.error]} />
        <section className="grid page-cta compact">
          <p>Want to see more of our work? Send us a message.</p>
          <div><EnquireButton className="btn">Enquire now</EnquireButton></div>
        </section>
      </>
    )
  }

  // SAMPLE: the archive shows the public celebrations until the private ones are added.
  const iso = new Date(pass.expires).toISOString().slice(0, 10)
  return (
    <>
      <PageHead label="Private album" title={`For ${pass.family}.`} lede={`This link is only for you and works until ${formatDate(iso)}. Please do not share it.`} />
      <section className="room archive-grid" aria-label="Album">
        {celebrations.map((c) => (
          <article key={c.slug} className="grid archive-item">
            <div className="ai-text">
              <p className="label">{c.venue}</p>
              <h2>{c.title}</h2>
              <p className="quiet">{c.summary}</p>
            </div>
            <ul className="ai-images">
              {[c.cover, ...c.images].slice(0, 4).map((img) => (
                <li key={img.src}><Photo photo={img} sizes="(max-width: 820px) 43vw, 20vw" /></li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </>
  )
}

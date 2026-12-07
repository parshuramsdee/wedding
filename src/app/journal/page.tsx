import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { articles } from '@/content/journal'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Advice from the house on palaces, seasons, muhurats and the shape of a wedding week.',
}

export default function JournalPage() {
  const [lead, ...rest] = articles
  return (
    <>
      <PageHead label="Journal" title="Notes from the house." lede="Frank advice on palaces, seasons and the shape of a wedding week, written by the partners." />

      <section className="grid journal-lead" aria-label="Latest note">
        <Link href={`/journal/${lead.slug}`} className="jl-media" aria-label={lead.title}>
          <Photo photo={lead.photo} sizes="(max-width: 900px) 86vw, 50vw" reveal />
        </Link>
        <div className="jl-text">
          <p className="label">{formatDate(lead.date)} · {lead.readMinutes} minute read</p>
          <h2><Link href={`/journal/${lead.slug}`}>{lead.title}</Link></h2>
          <p className="quiet">{lead.dek}</p>
          <Link className="link" href={`/journal/${lead.slug}`}>Read the note</Link>
        </div>
      </section>

      <section className="room grid journal-list" aria-label="More notes">
        <ul>
          {rest.map((a) => (
            <li key={a.slug}>
              <Link href={`/journal/${a.slug}`}>
                <span className="label">{formatDate(a.date)}</span>
                <span className="jt">{a.title}</span>
                <span className="quiet">{a.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

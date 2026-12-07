import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { articles } from '@/content/journal'

export const metadata: Metadata = {
  title: 'Wedding planning tips',
  description: 'Simple tips for planning an Indian wedding: venue, muhurat and functions.',
}

export default function JournalPage() {
  const [lead, ...rest] = articles
  return (
    <>
      <PageHead label="Blogs" title="Wedding planning tips." lede="Simple advice to help your family plan a happy wedding." />

      <section className="grid journal-lead" aria-label="Featured tip">
        <Link href={`/journal/${lead.slug}`} className="jl-media" aria-label={lead.title}>
          <Photo photo={lead.photo} sizes="(max-width: 900px) 86vw, 50vw" reveal />
        </Link>
        <div className="jl-text">
          <p className="label">{lead.readMinutes} minute read</p>
          <h2><Link href={`/journal/${lead.slug}`}>{lead.title}</Link></h2>
          <p className="quiet">{lead.dek}</p>
          <Link className="link" href={`/journal/${lead.slug}`}>Read more</Link>
        </div>
      </section>

      <section className="room grid journal-list" aria-label="More tips">
        <ul>
          {rest.map((a) => (
            <li key={a.slug}>
              <Link href={`/journal/${a.slug}`}>
                <span className="label">{a.readMinutes} minute read</span>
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

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EnquireButton } from '@/components/Enquiry'
import { Photo } from '@/components/Photo'
import { articles, getArticle } from '@/content/journal'
import { formatDate } from '@/lib/format'

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<'/journal/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) return {}
  return {
    title: a.title,
    description: a.dek,
    openGraph: { type: 'article', title: a.title, description: a.dek, publishedTime: a.date, images: [{ url: a.photo.src, width: a.photo.width, height: a.photo.height, alt: a.photo.alt }] },
  }
}

export default async function ArticlePage({ params }: PageProps<'/journal/[slug]'>) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()
  const others = articles.filter((x) => x.slug !== a.slug)

  return (
    <article className="article">
      <header className="page-head grid">
        <p className="label"><Link href="/journal">Journal</Link> · {formatDate(a.date)} · {a.readMinutes} minute read</p>
        <h1>{a.title}</h1>
        <p className="lede">{a.dek}</p>
      </header>

      <Photo photo={a.photo} sizes="86vw" className="banner" priority />

      <div className="room grid">
        <div className="prose">
          {a.body.map((b, i) => (
            <div key={i} className="prose-block">
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
          <p className="label">Written by the partners of the house</p>
        </div>
      </div>

      <section className="grid page-cta compact">
        <p>Questions like these are what the first meeting is for.</p>
        <div><EnquireButton className="btn">Request a private audience</EnquireButton></div>
      </section>

      <nav className="room grid journal-list" aria-label="More notes">
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/journal/${o.slug}`}>
                <span className="label">{formatDate(o.date)}</span>
                <span className="jt">{o.title}</span>
                <span className="quiet">{o.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}

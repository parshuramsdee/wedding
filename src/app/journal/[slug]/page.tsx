import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { EnquireButton } from '@/components/Enquiry'
import { Photo } from '@/components/Photo'
import { articles, getArticle } from '@/content/journal'

// Any other address is a 404.
export const dynamicParams = false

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
    openGraph: { type: 'article', title: a.title, description: a.dek, images: [{ url: a.photo.src, width: a.photo.width, height: a.photo.height, alt: a.photo.alt }] },
  }
}

// The slug is read inside Suspense so that every article link shares one prefetched page shell.
export default function ArticlePage({ params }: PageProps<'/journal/[slug]'>) {
  return (
    <article className="article">
      <Suspense fallback={<Opening />}>
        <Article params={params} />
      </Suspense>
    </article>
  )
}

/** The shape of the page, shown at once on click while the article itself arrives. */
function Opening() {
  return (
    <>
      <header className="page-head grid">
        <p className="label"><Link href="/journal">Blogs</Link></p>
        <p className="opening-title" role="status">Opening…</p>
      </header>
      <div className="photo banner" />
    </>
  )
}

async function Article({ params }: Pick<PageProps<'/journal/[slug]'>, 'params'>) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()
  const others = articles.filter((x) => x.slug !== a.slug)

  return (
    <>
      <header className="page-head grid">
        <p className="label"><Link href="/journal">Blogs</Link> · {a.readMinutes} minute read</p>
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
        </div>
      </div>

      <section className="grid page-cta compact">
        <p>Need help with your own wedding? Talk to us.</p>
        <div><EnquireButton className="btn">Enquire now</EnquireButton></div>
      </section>

      <nav className="room grid journal-list" aria-label="More tips">
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/journal/${o.slug}`}>
                <span className="label">{o.readMinutes} minute read</span>
                <span className="jt">{o.title}</span>
                <span className="quiet">{o.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

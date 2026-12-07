import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { EnquireButton } from '@/components/Enquiry'
import { ArchPhoto, Photo } from '@/components/Photo'
import { celebrations, getCelebration } from '@/content/celebrations'

export function generateStaticParams() {
  return celebrations.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps<'/gallery/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const c = getCelebration(slug)
  if (!c) return {}
  return {
    title: c.title,
    description: c.summary,
    openGraph: { title: c.title, description: c.summary, images: [{ url: c.cover.src, width: c.cover.width, height: c.cover.height, alt: c.cover.alt }] },
  }
}

// The slug is read inside Suspense so that every wedding link shares one prefetched page shell.
export default function CelebrationPage({ params }: PageProps<'/gallery/[slug]'>) {
  return (
    <article className="celebration">
      <Suspense fallback={<Opening />}>
        <Celebration params={params} />
      </Suspense>
    </article>
  )
}

/** The shape of the page, shown at once on click while the wedding itself arrives. */
function Opening() {
  return (
    <header className="cel-head grid">
      <div className="cel-text">
        <p className="label"><Link href="/gallery">Gallery</Link></p>
        <p className="opening-title" role="status">Opening…</p>
      </div>
      <div className="cel-arch arch"><div className="photo" /></div>
    </header>
  )
}

async function Celebration({ params }: Pick<PageProps<'/gallery/[slug]'>, 'params'>) {
  const { slug } = await params
  const c = getCelebration(slug)
  if (!c) notFound()

  const index = celebrations.findIndex((x) => x.slug === c.slug)
  const next = celebrations[(index + 1) % celebrations.length]

  return (
    <>
      <header className="cel-head grid">
        <div className="cel-text">
          <p className="label"><Link href="/gallery">Gallery</Link> · {c.place}</p>
          <h1>{c.title}</h1>
          {c.account.map((p) => <p key={p.slice(0, 24)} className="cel-account">{p}</p>)}
          <dl className="cel-facts">
            <div><dt className="label">Venue</dt><dd>{c.venue}</dd></div>
            <div><dt className="label">Colours</dt><dd>{c.style}</dd></div>
            {c.length && <div><dt className="label">Length</dt><dd>{c.length}</dd></div>}
          </dl>
        </div>
        <ArchPhoto photo={c.cover} sizes="(max-width: 820px) 86vw, 36vw" className="cel-arch" priority reveal={false} />
      </header>

      {c.images.length > 0 && (
        <section className="cel-images" aria-label="More photos">
          {c.images.map((img) => (
            <Photo key={img.src} photo={img} sizes="(max-width: 820px) 86vw, 58vw" reveal />
          ))}
        </section>
      )}

      <nav className="room grid cel-next" aria-label="Next wedding">
        <p className="label">Next wedding</p>
        <Link href={`/gallery/${next.slug}`}>{next.title}</Link>
        <div><EnquireButton className="btn">Plan my wedding</EnquireButton></div>
      </nav>
    </>
  )
}

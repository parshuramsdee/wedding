import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EnquireButton } from '@/components/Enquiry'
import { Film } from '@/components/Film'
import { Photo } from '@/components/Photo'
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

export default async function CelebrationPage({ params }: PageProps<'/gallery/[slug]'>) {
  const { slug } = await params
  const c = getCelebration(slug)
  if (!c) notFound()

  const index = celebrations.findIndex((x) => x.slug === c.slug)
  const next = celebrations[(index + 1) % celebrations.length]

  return (
    <article className="celebration">
      <header className="cel-head grid">
        <p className="label"><Link href="/gallery">Gallery</Link> · {c.place}</p>
        <h1>{c.title}</h1>
        <dl className="cel-facts">
          <div><dt className="label">Place</dt><dd>{c.place}</dd></div>
          <div><dt className="label">Setting</dt><dd>{c.venue}</dd></div>
          <div><dt className="label">Year</dt><dd>{c.year}</dd></div>
          <div><dt className="label">Guests</dt><dd>{c.guests}</dd></div>
          <div><dt className="label">Days</dt><dd>{c.days}</dd></div>
        </dl>
      </header>

      <div className="photo cel-cover">
        <Film src={c.film} poster={c.cover} sizes="100vw" label={`A film of ${c.title}`} priority />
      </div>

      <section className="room grid cel-account" aria-label="What was built">
        <p className="label">What we built</p>
        <div className="prose-narrow">
          {c.account.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
      </section>

      {c.chapters.map((ch, i) => (
        <section key={ch.name} className="chapter grid" aria-labelledby={`ch-${i}`}>
          <div className="chapter-head">
            <p className="chapter-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
            <h2 id={`ch-${i}`}>{ch.name}</h2>
            <p className="quiet">{ch.note}</p>
          </div>
          <div className={`chapter-images n${Math.min(ch.images.length, 2)}`}>
            {ch.images.map((img) => (
              <Photo key={img.src} photo={img} sizes="(max-width: 820px) 86vw, 32vw" reveal />
            ))}
          </div>
        </section>
      ))}

      {c.credits.length > 0 && (
        <section className="room grid cel-credits" aria-labelledby="credits-title">
          <h2 id="credits-title" className="label">With</h2>
          <dl>
            {c.credits.map((cr) => (
              <div key={cr.role}><dt className="label">{cr.role}</dt><dd>{cr.name}</dd></div>
            ))}
          </dl>
        </section>
      )}

      <nav className="room grid cel-next" aria-label="Next celebration">
        <p className="label">Next celebration</p>
        <Link href={`/gallery/${next.slug}`}>{next.title}</Link>
        <div><EnquireButton className="link">Begin your own</EnquireButton></div>
      </nav>
    </article>
  )
}

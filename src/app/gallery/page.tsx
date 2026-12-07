import type { Metadata } from 'next'
import Link from 'next/link'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { celebrations } from '@/content/celebrations'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Wedding gallery',
  description: `Real weddings planned by ${site.name} in Jaipur, Bengaluru and Sri Lanka.`,
}

export default function GalleryPage() {
  return (
    <>
      <PageHead label="Gallery" title="Weddings we have planned." lede="Real weddings in Jaipur, Bengaluru and Sri Lanka. Tap a photo to see more." />

      <section className="gallery-weddings" aria-label="Weddings">
        <ul className="frames">
          {celebrations.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/gallery/${c.slug}`}>
                <Photo photo={c.cover} sizes="(max-width: 700px) 86vw, (max-width: 1100px) 43vw, 28vw" reveal priority={i < 2} />
                <span className="gi-title">{c.title}</span>
                <span className="quiet">{c.venue}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="room grid page-cta">
        <p>See more photos and videos of our weddings on Instagram.</p>
        <div className="page-cta-actions">
          <EnquireButton className="btn">Enquire now</EnquireButton>
          <a className="link" href={site.instagram} target="_blank" rel="noopener noreferrer">Open Instagram</a>
        </div>
      </section>
    </>
  )
}

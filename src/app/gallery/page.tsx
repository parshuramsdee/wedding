import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { celebrations } from '@/content/celebrations'
import { photos } from '@/content/images'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Selected celebrations by the house, shown with each family’s consent.',
}

const frames = [photos.mandapDusk, photos.garlands, photos.sherwani, photos.jodhpur, photos.diyas, photos.couple, photos.amber, photos.canopy, photos.udaipur]

export default function GalleryPage() {
  return (
    <>
      <PageHead
        label="Gallery"
        title="Selected celebrations."
        lede="Three weddings, shown with the families' consent. Many more remain private, and can be seen after a first meeting."
      />

      <section className="grid gallery-index" aria-label="Celebrations">
        <ol>
          {celebrations.map((c) => (
            <li key={c.slug}>
              <Link href={`/gallery/${c.slug}`}>
                <span className="gi-thumb photo">
                  <Image src={c.cover.src} width={c.cover.width} height={c.cover.height} alt="" sizes="(max-width: 820px) 30vw, 14vw" />
                </span>
                <span className="gi-title">{c.title}</span>
                <span className="label">{c.place}</span>
                <span className="label">{c.venue}</span>
                <span className="label">{c.year}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="room gallery-frames" aria-labelledby="frames-title">
        <header className="grid section-head">
          <h2 id="frames-title">Frames from the house</h2>
          <p className="quiet">Details from weddings we have made: flowers, light, cloth and the hour before the guests arrive.</p>
        </header>
        <ul className="frames">
          {frames.map((f) => (
            <li key={f.src}>
              <Photo photo={f} sizes="(max-width: 700px) 86vw, (max-width: 1100px) 43vw, 28vw" reveal />
            </li>
          ))}
        </ul>
      </section>

      <section className="room grid page-cta">
        <p>The full archive is shared privately, one link per family, after a first meeting.</p>
        <div><EnquireButton className="btn">Ask for the private archive</EnquireButton></div>
      </section>
    </>
  )
}

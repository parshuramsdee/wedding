import type { Metadata } from 'next'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { atelier, services } from '@/content/house'
import { photos } from '@/content/images'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Design and décor, food, guest hospitality, travel, entertainment, security and styling, held by one partner of the house.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHead
        label="Services"
        title="Everything, held by one partner."
        lede="Design is the part you see. The rest is what lets a family enjoy it. Every wedding is planned in full; we do not work in packages."
      />

      <Photo photo={photos.canopy} sizes="86vw" className="banner" position="50% 45%" priority />

      <section className="room services" aria-label="What we handle">
        {services.map((s, i) => (
          <article key={s.slug} id={s.slug} className="service grid">
            <p className="service-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
            <h2>{s.name}</h2>
            <div className="service-body">
              <p className="service-line">{s.line}</p>
              {s.detail.map((d) => <p key={d.slice(0, 24)} className="quiet">{d}</p>)}
            </div>
          </article>
        ))}
      </section>

      <section className="room atelier" aria-labelledby="styling-title">
        <header className="grid section-head">
          <h2 id="styling-title">The Atelier</h2>
          <p className="quiet">Couture, jewellery and décor looks, drawn together by the same hands, in the same room.</p>
        </header>
        <div className="pair">
          {atelier.map((a) => (
            <figure key={a.label}>
              <Photo photo={a.photo} sizes="(max-width: 820px) 86vw, 43vw" reveal />
              <figcaption>
                <p className="label">{a.label}</p>
                <h3>{a.title}</h3>
                <p className="quiet">{a.line}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="room grid page-cta">
        <p>Tell us about the wedding, and we will tell you how we would hold it.</p>
        <div><EnquireButton className="btn">Private enquiry</EnquireButton></div>
      </section>
    </>
  )
}

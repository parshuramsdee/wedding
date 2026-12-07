import type { Metadata } from 'next'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { events, looks, services } from '@/content/house'
import { photos } from '@/content/images'

export const metadata: Metadata = {
  title: 'Wedding services',
  description: 'Wedding planning, décor, venue, guests, travel, catering, entertainment, photography, makeup and mehndi, all from one team.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHead
        label="Services"
        title="Everything your wedding needs."
        lede="Choose full wedding planning, or only the services you need. One team takes care of it all."
      />

      <Photo photo={photos.canopy} sizes="86vw" className="banner" position="50% 45%" priority />

      <section className="room services" aria-label="Our services">
        {services.map((s, i) => (
          <article key={s.slug} id={s.slug} className="service grid">
            <p className="service-n" aria-hidden="true">{i + 1}</p>
            <h2>{s.name}</h2>
            <div className="service-body">
              <p className="service-line">{s.line}</p>
              <p className="quiet">{s.detail}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="room looks" aria-labelledby="looks-title">
        <header className="grid section-head">
          <h2 id="looks-title">Décor, mehndi and makeup</h2>
          <p className="quiet">The things everyone will notice, and remember in the photos.</p>
        </header>
        <div className="pair">
          {looks.map((a) => (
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

      <hr className="hair" />

      <section className="room grid principles" id="events" aria-labelledby="events-title">
        <h2 id="events-title">We also plan company events</h2>
        <ul>
          {events.map((e) => (
            <li key={e.name}>
              <h3>{e.name}</h3>
              <p className="quiet">{e.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="room grid page-cta">
        <p>Tell us your dates, city and number of guests. We will help you plan the rest.</p>
        <div><EnquireButton className="btn">Enquire now</EnquireButton></div>
      </section>
    </>
  )
}

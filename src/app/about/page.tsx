import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import { ArchPhoto } from '@/components/Photo'
import { intro, process, values } from '@/content/house'
import { photos } from '@/content/images'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'About us',
  description: `${site.name} is a destination wedding and event company from Delhi, working in India, Sri Lanka and Cambodia.`,
}

export default function AboutPage() {
  return (
    <>
      <PageHead label="About us" title="We plan weddings with love and care." lede={intro} />

      <section className="room about-story grid" aria-labelledby="story-title">
        <ArchPhoto photo={photos.mandapDusk} sizes="(max-width: 900px) 86vw, 40vw" className="about-arch" />
        <div className="about-text">
          <h2 id="story-title" className="label">Who we are</h2>
          <p>Catapultt is a destination wedding and event management company. We have a strong presence in India, Sri Lanka and Cambodia.</p>
          <p>We believe in one simple thing: do what you love, and success will follow.</p>
          <p>We plan each wedding around your family, your traditions and your budget.</p>
          <Link className="link" href="/team">Meet the team</Link>
        </div>
      </section>

      <hr className="hair" />

      <section className="room grid principles" aria-labelledby="values-title">
        <h2 id="values-title">Why families choose us</h2>
        <ul>
          {values.map((v) => (
            <li key={v.name}>
              <h3>{v.name}</h3>
              <p className="quiet">{v.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="hair" />

      <section className="room work grid" aria-labelledby="process-title">
        <h2 id="process-title">How it works</h2>
        <p className="note quiet">
          Four simple steps, from the first call to the wedding day. <Link className="link" href="/services">See all services</Link>
        </p>
        <ol>
          {process.map((s) => (
            <li key={s.n}>
              <b aria-hidden="true">{s.n}</b>
              <h3>{s.name}</h3>
              <p className="quiet">{s.line}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

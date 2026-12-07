import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import { celebrations } from '@/content/celebrations'
import { press, services, words } from '@/content/house'
import { places } from '@/content/places'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Credentials',
  description: `Client reviews of ${site.name}, and the places where we plan weddings and events.`,
}

export default function CredentialsPage() {
  return (
    <>
      <PageHead label="Credentials" title="What our clients say." lede="Real words from families and companies we have worked with." />

      <section className="grid figures" aria-label="Our work">
        <div><b>{celebrations.length}</b><span className="label">Weddings in our gallery</span></div>
        <div><b>{places.length}</b><span className="label">Places in India and abroad</span></div>
        <div><b>{services.length}</b><span className="label">Wedding services, one team</span></div>
      </section>

      <section className="room recognition" aria-labelledby="words-title">
        <header className="grid section-head">
          <h2 id="words-title">Client reviews</h2>
        </header>
        <ul className="words grid">
          {words.map((w) => (
            <li key={w.by}>
              <blockquote>“{w.quote}”</blockquote>
              <p className="label">{w.by}</p>
            </li>
          ))}
        </ul>
      </section>

      {press.length > 0 && (
        <>
          <hr className="hair" />
          <section className="room grid press-list" aria-labelledby="press-title">
            <h2 id="press-title">Press</h2>
            <ul>
              {press.map((p) => (
                <li key={p.title}>
                  <span className="label">{p.outlet} · {p.year}</span>
                  {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer">{p.title}</a> : <span>{p.title}</span>}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <hr className="hair" />

      <section className="room grid places-list" aria-labelledby="places-title">
        <h2 id="places-title">Where we work</h2>
        <ul>
          {places.map((p) => (
            <li key={p.name}><span>{p.name}</span><span className="quiet place-note">{p.note}</span></li>
          ))}
        </ul>
        <p className="quiet places-note">
          See photos of our weddings in the <Link className="link" href="/gallery">gallery</Link>.
        </p>
      </section>
    </>
  )
}

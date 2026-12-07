import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import { celebrations } from '@/content/celebrations'
import { press, words } from '@/content/house'
import { places } from '@/content/places'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Credentials',
  description: `What families say about ${site.name}, the places we work and how we keep their confidence.`,
}

const discretion = [
  { name: 'A mutual NDA, offered first', line: 'Before the first meeting, not after it. If your family office has its own, we will sign that instead.' },
  { name: 'Consent for every photograph', line: 'No wedding appears in our work, our journal or our social media without the family’s written consent.' },
  { name: 'Guests who stay private', line: 'Photography rules and guest access are agreed with the family and briefed to every vendor.' },
  { name: 'A private archive', line: 'Our full portfolio is shared after a first meeting, one expiring link per family.' },
]

export default function CredentialsPage() {
  const india = places.filter((p) => !p.abroad).length
  const abroad = places.filter((p) => p.abroad).length

  return (
    <>
      <PageHead
        label="Credentials"
        title="What families say, and what we keep."
        lede="We do not count awards. These are the things families ask about before they trust a house with a wedding."
      />

      {/* SAMPLE figures: from content/site.ts and the content lists */}
      <section className="grid figures" aria-label="The house in figures">
        <div><b>{site.foundedYear}</b><span className="label">Making weddings since</span></div>
        {site.availability.show && <div><b>{site.availability.perSeason}</b><span className="label">Weddings a season, at most</span></div>}
        <div><b>{india + abroad}</b><span className="label">Palaces and places, {abroad} abroad</span></div>
      </section>

      <section className="room recognition" aria-labelledby="words-title">
        <header className="grid section-head">
          <h2 id="words-title">In their words</h2>
          <p className="quiet">Shared with permission. Families are named only by their place in the wedding.</p>
        </header>
        <ul className="words grid">
          {words.map((w) => (
            <li key={w.by}>
              <blockquote>{w.quote}</blockquote>
              <p className="label">{w.by}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="hair" />

      <section className="room grid principles" aria-labelledby="discretion-title">
        <h2 id="discretion-title">Discretion</h2>
        <ul>
          {discretion.map((d) => (
            <li key={d.name}>
              <h3>{d.name}</h3>
              <p className="quiet">{d.line}</p>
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
            <li key={p.name}><span>{p.name}</span><span className="label">{p.abroad ? `Abroad · ${p.region}` : p.region}</span></li>
          ))}
        </ul>
        <p className="quiet places-note">
          See the weddings themselves in the <Link className="link" href="/gallery">gallery</Link>, {celebrations.length} of them public.
        </p>
      </section>
    </>
  )
}

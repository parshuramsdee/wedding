import Link from 'next/link'
import { Corridor } from '@/components/Corridor'
import { EnquireButton } from '@/components/Enquiry'
import { Film } from '@/components/Film'
import { ArchPhoto, Photo } from '@/components/Photo'
import { Portrait } from '@/components/Portrait'
import { celebrations } from '@/content/celebrations'
import { atelier, crafts, manifesto, partners, press, process, services, words } from '@/content/house'
import { photos } from '@/content/images'
import { places } from '@/content/places'
import { site, whatsappHref } from '@/content/site'

const LAYOUTS = ['a', 'b', 'c'] as const

export default function Home() {
  return (
    <>
      {/* ---------- Hero: brand, headline and cities beside the film ---------- */}
      <header className="hero grid">
        <div className="hero-text">
          <p className="label">{site.name} · {site.descriptor}</p>
          <h1>The palace is only the beginning.</h1>
          <p className="hero-cities">Udaipur · Jaipur · Jodhpur · Lake Como · and places without a name</p>
          <div className="hero-actions">
            <EnquireButton className="btn">Private enquiry</EnquireButton>
            <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">Write on WhatsApp</a>
          </div>
        </div>
        <ArchPhoto photo={photos.mandapDay} sizes="(max-width: 900px) 86vw, 42vw" className="hero-arch">
          <div className="photo">
            <Film
              src={site.films.hero || undefined}
              poster={photos.mandapDay}
              sizes="(max-width: 900px) 86vw, 42vw"
              label="A film of a wedding by the house"
              priority
              position="50% 40%"
            />
          </div>
        </ArchPhoto>
      </header>

      {/* ---------- The house ---------- */}
      <section className="room courtyard grid" aria-labelledby="house-title">
        <h2 id="house-title" className="label">The house</h2>
        <p className="say">{manifesto}</p>
        <p className="sign quiet">
          Every wedding is made once, by one partner of the house, from the first meeting to the last car leaving the gate.{' '}
          <Link className="link" href="/about">About the house</Link>
        </p>
      </section>

      <hr className="hair" />

      {/* ---------- Selected celebrations ---------- */}
      <section className="room celebrations" aria-labelledby="celebrations-title">
        <header className="grid section-head">
          <h2 id="celebrations-title">Selected celebrations</h2>
          <p className="label">Three, shown with the families&rsquo; consent</p>
        </header>

        {celebrations.map((c, i) => (
          <article key={c.slug} className={`story ${LAYOUTS[i % 3]} grid`}>
            <Link href={`/gallery/${c.slug}`} className="story-media" aria-label={c.title}>
              {c.shape === 'arch' ? (
                <ArchPhoto photo={c.cover} sizes="(max-width: 820px) 86vw, 50vw" />
              ) : (
                <Photo photo={c.cover} sizes="(max-width: 820px) 86vw, 58vw" className="wide" reveal />
              )}
            </Link>
            <div className="story-text">
              <p className="label">{c.place} · {c.year} · {c.guests} guests</p>
              <h3><Link href={`/gallery/${c.slug}`}>{c.title}</Link></h3>
              <p className="quiet">{c.summary}</p>
              <Link className="link" href={`/gallery/${c.slug}`}>Read the story</Link>
            </div>
          </article>
        ))}

        <div className="private grid">
          <p>Selected celebrations. Many more remain private.</p>
          <div className="private-actions">
            <Link className="link" href="/gallery">All celebrations</Link>
            <EnquireButton className="link">Ask for the private archive</EnquireButton>
          </div>
        </div>
      </section>

      <hr className="hair" />

      {/* ---------- Palaces and places ---------- */}
      <section className="room palaces" aria-labelledby="palaces-title">
        <header className="grid section-head">
          <h2 id="palaces-title">We do not book venues. We open doors.</h2>
          <p className="label">In India and abroad</p>
        </header>
        <Corridor places={places} />
        <div className="advice grid">
          <p className="label">A word of advice</p>
          <p>
            Udaipur carries a steep premium from November to February. Jaipur gives more for the same weeks, with more palaces to choose between. We will tell you which is right for your wedding, and why.{' '}
            <Link className="link" href="/journal/udaipur-or-jaipur">Read the note</Link>
          </p>
        </div>
      </section>

      <hr className="hair" />

      {/* ---------- What we handle ---------- */}
      <section className="room handle grid" aria-labelledby="handle-title">
        <div className="handle-head">
          <h2 id="handle-title">What we handle</h2>
          <p className="quiet">Design is the part you see. The rest is what lets a family enjoy it.</p>
          <Link className="link" href="/services">All services</Link>
        </div>
        <ul className="handle-list">
          {services.map((s) => (
            <li key={s.slug}>
              <h3><Link href={`/services#${s.slug}`}>{s.name}</Link></h3>
              <p className="quiet">{s.line}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- The Atelier ---------- */}
      <section className="room atelier" aria-labelledby="atelier-title">
        <header className="grid section-head">
          <h2 id="atelier-title">The Atelier</h2>
          <p className="quiet">What the family wears and what the house builds are drawn together, by the same hands, in the same room.</p>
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

      {/* ---------- The karkhana ---------- */}
      <section className="room dark karkhana" aria-labelledby="karkhana-title">
        <div className="grid">
          <p className="label">The karkhana</p>
          <h2 id="karkhana-title">Four hundred hands. One wedding.</h2>
        </div>
        <div className="photo film">
          <Film src={site.films.karkhana || undefined} poster={photos.diyas} sizes="86vw" label="Hands at work in the karkhana" position="50% 52%" />
        </div>
        <ul className="crafts grid">
          {crafts.map((c) => (
            <li key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.line}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- The partners ---------- */}
      <section className="room partners" aria-labelledby="partners-title">
        <header className="grid section-head">
          <h2 id="partners-title">The partners</h2>
          <p className="quiet">Every family is led by one of four partners, from the first call to the vidaai. <Link className="link" href="/team">Meet the team</Link></p>
        </header>
        <ul className="partner-row grid">
          {partners.map((p) => (
            <li key={p.slug}>
              <Portrait name={p.name} photo={p.photo} />
              <h3>{p.name}</h3>
              <p className="label">{p.role}</p>
              <p className="quiet">{p.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="hair" />

      {/* ---------- How we work ---------- */}
      <section className="room work grid" aria-labelledby="work-title">
        <h2 id="work-title">How we work</h2>
        <p className="note quiet">Every wedding is made once. We do not work in packages.</p>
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

      <hr className="hair" />

      {/* ---------- Recognition ---------- */}
      <section className="room recognition" aria-labelledby="recognition-title">
        <header className="grid section-head">
          <h2 id="recognition-title">In their words</h2>
          <p className="label">Weddings since {site.foundedYear} · <Link href="/credentials">Credentials</Link></p>
        </header>
        <ul className="words grid">
          {words.map((w) => (
            <li key={w.by}>
              <blockquote>{w.quote}</blockquote>
              <p className="label">{w.by}</p>
            </li>
          ))}
        </ul>
        {press.length > 0 && (
          <ul className="press grid" aria-label="Press">
            {press.map((p) => (
              <li key={p.title}><span className="label">{p.outlet} · {p.year}</span> {p.title}</li>
            ))}
          </ul>
        )}
        {site.availability.show && (
          <p className="availability grid">
            <span>We take {site.availability.perSeason} weddings a season, so that each has a partner of its own.</span>
          </p>
        )}
      </section>
    </>
  )
}

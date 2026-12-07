import Link from 'next/link'
import { Corridor } from '@/components/Corridor'
import { EnquireButton } from '@/components/Enquiry'
import { Film } from '@/components/Film'
import { ArchPhoto, Photo } from '@/components/Photo'
import { Portrait } from '@/components/Portrait'
import { celebrations } from '@/content/celebrations'
import { events, founder, intro, looks, process, services, words } from '@/content/house'
import { photos } from '@/content/images'
import { places } from '@/content/places'
import { site, whatsappHref } from '@/content/site'

const LAYOUTS = ['a', 'b', 'c'] as const

export default function Home() {
  return (
    <>
      {/* ---------- Hero: what we do, in one line, beside the mandap ---------- */}
      <header className="hero grid">
        <div className="hero-text">
          <p className="hero-hindi" lang="hi" aria-hidden="true">शुभ विवाह</p>
          <h1>We plan beautiful Indian weddings.</h1>
          <p className="hero-line">
            {site.name} takes care of your whole wedding, from haldi to vidaai. Venue, décor, food, guests and travel, in India, Sri Lanka and Dubai.
          </p>
          <div className="hero-actions">
            <EnquireButton className="btn">Plan my wedding</EnquireButton>
            <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
        <ArchPhoto photo={photos.mandapAisle} sizes="(max-width: 900px) 86vw, 42vw" className="hero-arch">
          <div className="photo">
            <Film
              src={site.films.hero || undefined}
              poster={photos.mandapAisle}
              sizes="(max-width: 900px) 86vw, 42vw"
              label="A film of one of our weddings"
              priority
              position="50% 60%"
            />
          </div>
        </ArchPhoto>
      </header>

      {/* ---------- About ---------- */}
      <section className="room courtyard grid" aria-labelledby="house-title">
        <ArchPhoto photo={photos.flowerTree} sizes="(max-width: 820px) 86vw, 34vw" className="house-arch" />
        <div className="house-text">
          <h2 id="house-title" className="label">About us</h2>
          <p className="say">{intro}</p>
          <div className="house-foot">
            <Photo photo={photos.lilies} sizes="(max-width: 820px) 40vw, 17vw" reveal />
            <div className="sign">
              <p className="quiet">We plan each wedding around your family, your traditions and your budget.</p>
              <Link className="link" href="/about">More about us</Link>
            </div>
          </div>
        </div>
      </section>

      <hr className="hair" />

      {/* ---------- Weddings ---------- */}
      <section className="room celebrations" aria-labelledby="celebrations-title">
        <header className="grid section-head">
          <h2 id="celebrations-title">Weddings we have planned</h2>
          <p className="label">Real weddings by our team</p>
        </header>

        {celebrations.slice(0, 3).map((c, i) => (
          <article key={c.slug} className={`story ${LAYOUTS[i % 3]} grid`}>
            <Link href={`/gallery/${c.slug}`} className="story-media" aria-label={c.title}>
              {c.shape === 'arch' ? (
                <ArchPhoto photo={c.cover} sizes="(max-width: 820px) 86vw, 50vw" />
              ) : (
                <Photo photo={c.cover} sizes="(max-width: 820px) 86vw, 58vw" className="wide" reveal />
              )}
            </Link>
            <div className="story-text">
              <p className="label">{c.venue}</p>
              <h3><Link href={`/gallery/${c.slug}`}>{c.title}</Link></h3>
              <p className="quiet">{c.summary}</p>
              <Link className="link" href={`/gallery/${c.slug}`}>See this wedding</Link>
            </div>
          </article>
        ))}

        <div className="private grid">
          <p>More weddings in Jaipur, Bengaluru and Sri Lanka.</p>
          <div className="private-actions">
            <Link className="link" href="/gallery">See all weddings</Link>
            <a className="link" href={site.instagram} target="_blank" rel="noopener noreferrer">See our Instagram</a>
          </div>
          <Photo photo={photos.colomboNight} sizes="(max-width: 820px) 86vw, 36vw" className="private-photo" reveal />
        </div>
      </section>

      <hr className="hair" />

      {/* ---------- Places ---------- */}
      <section className="room palaces" aria-labelledby="palaces-title">
        <header className="grid section-head">
          <h2 id="palaces-title">Where we plan weddings</h2>
          <p className="label">In India and abroad</p>
        </header>
        <Corridor places={places} />
        <div className="advice grid">
          <p className="label">A helpful tip</p>
          <p>
            Thinking of a Rajasthan wedding? Udaipur has the lakes. Jaipur has more hotels, more rooms and more flights.{' '}
            <Link className="link" href="/journal/udaipur-or-jaipur">Read the tip</Link>
          </p>
        </div>
      </section>

      {/* ---------- Dusk: one photograph, one line ---------- */}
      <section className="dusk" aria-labelledby="dusk-title">
        <Photo photo={photos.mandapDusk} sizes="100vw" position="50% 62%" />
        <h2 id="dusk-title">You enjoy the wedding. We’ll worry about the rest.</h2>
      </section>

      {/* ---------- What we do ---------- */}
      <section className="room handle grid" aria-labelledby="handle-title">
        <div className="handle-head">
          <h2 id="handle-title">What we do</h2>
          <p className="quiet">One team for your full wedding. No running after ten different vendors.</p>
          <Link className="link" href="/services">All services</Link>
          <Photo photo={photos.candleTable} sizes="(max-width: 900px) 86vw, 28vw" className="handle-photo" reveal />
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

      {/* ---------- Décor and mehndi ---------- */}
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

      {/* ---------- Company events ---------- */}
      <section className="room dark events" aria-labelledby="events-title">
        <div className="grid">
          <p className="label">Company events</p>
          <h2 id="events-title">We also plan company events.</h2>
        </div>
        <div className="photo film">
          <Film src={site.films.events || undefined} poster={photos.canopy} sizes="86vw" label="A film of a company event" position="50% 60%" />
        </div>
        <ul className="crafts grid">
          {events.map((c) => (
            <li key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.line}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Founder ---------- */}
      <section className="room founder grid" aria-labelledby="founder-title">
        <div className="founder-photo">
          <Portrait name={founder.name} photo={founder.photo} sizes="(max-width: 820px) 86vw, 28vw" />
        </div>
        <div className="founder-text">
          <p className="label">{founder.role}</p>
          <h2 id="founder-title">{founder.name}</h2>
          <p className="founder-line">{founder.line}</p>
          <p className="quiet">{founder.bio[0]}</p>
          <Link className="link" href="/team">Meet the team</Link>
        </div>
      </section>

      <hr className="hair" />

      {/* ---------- How it works ---------- */}
      <section className="room work grid" aria-labelledby="work-title">
        <h2 id="work-title">How it works</h2>
        <div className="note">
          <p className="quiet">Four simple steps, from the first call to the wedding day.</p>
          <Photo photo={photos.hangingFlowers} sizes="(max-width: 820px) 86vw, 28vw" reveal />
        </div>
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

      {/* ---------- Reviews ---------- */}
      <section className="room recognition" aria-labelledby="recognition-title">
        <header className="grid section-head">
          <h2 id="recognition-title">What our clients say</h2>
          <p className="label"><Link href="/credentials">Read more</Link></p>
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
    </>
  )
}

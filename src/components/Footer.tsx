import Link from 'next/link'
import { nav, site, whatsappHref } from '@/content/site'
import { EnquireButton } from './Enquiry'
import { Seal } from './Seal'

/** The closing room: the private audience, then studios, direct lines and working links. */
export function Footer({ showAudience = true }: { showAudience?: boolean }) {
  return (
    <section className="dark site-end" aria-label="Private audience and contact">
      {showAudience && (
        <div className="chamber grid">
          <p className="hindi" lang="hi" aria-hidden="true">शुभ विवाह</p>
          <h2>Request a private audience.</h2>
          <div className="chamber-go">
            <EnquireButton className="btn">Begin</EnquireButton>
            <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">Or write on WhatsApp</a>
            <p>{site.contact.replyPromise}</p>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-cols">
          <Seal className="footer-seal" />
          {site.studios.map((s) => (
            <dl key={s.city}>
              <dt className="label">{s.city}</dt>
              <dd>
                <address>
                  {s.address.map((line) => (
                    <span key={line}>{line}<br /></span>
                  ))}
                </address>
              </dd>
              <dd><a href={`tel:${s.phoneHref}`}>{s.phoneDisplay}</a></dd>
              <dd><a href={`mailto:${s.email}`}>{s.email}</a></dd>
            </dl>
          ))}
          <dl>
            <dt className="label">Concierge</dt>
            <dd>{site.contact.hours}</dd>
            <dd><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></dd>
            <dd><a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a></dd>
            <dd><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></dd>
          </dl>
        </div>
        <div className="footer-base">
          <nav aria-label="Footer">
            <ul>
              {nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              <li><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </nav>
          <p>{site.name} {site.descriptor} · Since {site.foundedYear}</p>
        </div>
      </footer>
    </section>
  )
}

import Link from 'next/link'
import { nav, site, whatsappHref } from '@/content/site'
import { EnquireButton } from './Enquiry'
import { Seal } from './Seal'

/** The end of every page: one clear invitation, then address, phone and links. */
export function Footer() {
  return (
    <section className="dark site-end" aria-label="Contact">
      <div className="chamber grid">
        <p className="hindi" lang="hi" aria-hidden="true">शुभ विवाह</p>
        <h2>Let’s plan your wedding.</h2>
        <div className="chamber-go">
          <EnquireButton className="btn">Enquire now</EnquireButton>
          <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          <a className="link" href={`tel:${site.contact.phoneHref}`}>Call {site.contact.phoneDisplay}</a>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-cols">
          <Seal className="footer-seal" />
          <dl>
            <dt className="label">Office</dt>
            <dd>
              <address>
                {site.office.address.map((line) => (
                  <span key={line}>{line}<br /></span>
                ))}
              </address>
            </dd>
          </dl>
          <dl>
            <dt className="label">Talk to us</dt>
            <dd><a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a></dd>
            <dd><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></dd>
            <dd><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></dd>
          </dl>
          <dl>
            <dt className="label">Follow us</dt>
            <dd><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></dd>
            <dd><a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></dd>
          </dl>
        </div>
        <div className="footer-base">
          <nav aria-label="Footer">
            <ul>
              {nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </nav>
          <p>{site.name} · Indian wedding planners</p>
        </div>
      </footer>
    </section>
  )
}

import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { site, whatsappHref } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Write, call or visit ${site.name}. ${site.contact.replyPromise}`,
}

export default function ContactPage() {
  return (
    <>
      <PageHead label="Contact" title="Speak with the house." lede={`${site.contact.replyPromise} Every conversation is held in confidence.`} />

      <section className="grid contact-lines" aria-label="Direct lines">
        <div>
          <p className="label">WhatsApp</p>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">Write to us</a>
        </div>
        <div>
          <p className="label">Telephone</p>
          <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
        </div>
        <div>
          <p className="label">Email</p>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
        <div>
          <p className="label">Concierge hours</p>
          <span>{site.contact.hours}</span>
        </div>
      </section>

      <section className="room grid contact-form" aria-labelledby="form-title">
        <div className="cf-intro">
          <h2 id="form-title">A private enquiry</h2>
          <p className="quiet">Six short questions. Your name and number come first, so if you are interrupted we can still call you back.</p>
          <p className="quiet">Writing for a principal? Choose that option on the second screen and we will speak with you, or with them, as you prefer.</p>
        </div>
        <div className="cf-form">
          <EnquiryForm inline />
        </div>
      </section>

      <hr className="hair" />

      <section className="room grid studios" aria-labelledby="studios-title">
        <h2 id="studios-title">Studios</h2>
        <ul>
          {site.studios.map((s) => (
            <li key={s.city}>
              <h3>{s.city}</h3>
              <address>{s.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
              <a href={`tel:${s.phoneHref}`}>{s.phoneDisplay}</a>
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </li>
          ))}
        </ul>
        <p className="quiet studios-note">Studio visits are by appointment. We are just as glad to come to you.</p>
      </section>
    </>
  )
}

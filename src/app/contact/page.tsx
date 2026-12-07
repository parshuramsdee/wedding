import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { site, whatsappHref } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact us',
  description: `Call, WhatsApp or email ${site.name} to plan your wedding. ${site.contact.phoneDisplay}.`,
}

export default function ContactPage() {
  return (
    <>
      <PageHead label="Contact us" title="Talk to us about your wedding." lede="Call us, send a WhatsApp message, or fill in the short form below." />

      <section className="grid contact-lines" aria-label="Phone, WhatsApp, email and office">
        <div>
          <p className="label">Call</p>
          <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
        </div>
        <div>
          <p className="label">WhatsApp</p>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">Send a message</a>
        </div>
        <div>
          <p className="label">Email</p>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
        <div>
          <p className="label">Office</p>
          <address>{site.office.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
        </div>
      </section>

      <section className="room grid contact-form" aria-labelledby="form-title">
        <div className="cf-intro">
          <h2 id="form-title">Tell us about your wedding</h2>
          <p className="quiet">Six short questions. It takes about one minute.</p>
          <p className="quiet">Not sure about the date or city yet? No problem. Choose “Not decided yet”.</p>
        </div>
        <div className="cf-form">
          <EnquiryForm inline />
        </div>
      </section>
    </>
  )
}

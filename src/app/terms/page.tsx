import type { Metadata } from 'next'
import { PageHead } from '@/components/PageHead'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Terms' }

// SAMPLE: a plain-language draft, to be reviewed by counsel before launch.
const sections = [
  { h: 'This site', p: `This site belongs to ${site.name}. Please do not copy its words, photos or videos without asking us.` },
  { h: 'Enquiries', p: 'Sending an enquiry is free and is not a booking. Every wedding we plan has its own written agreement.' },
  { h: 'Venues', p: 'Venues on this site are places where we have worked or can work. Availability and prices depend on the venue and the season.' },
  { h: 'Contact', p: `Questions? Write to ${site.contact.email}.` },
]

export default function TermsPage() {
  return (
    <>
      <PageHead label="Terms" title="Terms of use." />
      <div className="room grid">
        <div className="prose">
          {sections.map((s) => (
            <div key={s.h} className="prose-block">
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

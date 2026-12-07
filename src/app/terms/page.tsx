import type { Metadata } from 'next'
import { PageHead } from '@/components/PageHead'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Terms' }

// SAMPLE: a plain-language draft, to be reviewed by counsel before launch.
const sections = [
  { h: 'This site', p: `This site is published by ${site.name} ${site.descriptor}. Its words, photographs and films belong to the house or to the photographers and families who allowed us to use them. Please do not copy them without asking.` },
  { h: 'Enquiries', p: 'Sending an enquiry does not create an agreement. Every wedding we plan is governed by its own written contract, agreed with the family.' },
  { h: 'Places and palaces', p: 'Palaces and places named on this site are shown as settings we work in. Their availability depends on their owners and on the season, and is confirmed only in writing.' },
  { h: 'The private archive', p: 'Archive links are personal, expire on the date shown and may not be shared. We may close a link at any time.' },
  { h: 'Contact', p: `Questions about these terms can be sent to ${site.contact.email}.` },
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

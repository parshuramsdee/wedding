import type { Metadata } from 'next'
import { PageHead } from '@/components/PageHead'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Privacy' }

// SAMPLE: a plain-language draft. Have it reviewed by counsel, including against
// India's Digital Personal Data Protection Act, 2023, before launch.
const sections = [
  { h: 'What we collect', p: 'When you send an enquiry we keep your name, how to reach you, your preferred channel and your answers about the wedding. We keep each screen as you send it, so that we can call you back if you are interrupted.' },
  { h: 'Why we collect it', p: 'Only to reply to your enquiry and, if you choose to work with us, to plan your wedding. We do not sell or rent your details, and we do not use them for advertising.' },
  { h: 'Who sees it', p: 'The partners of the house and the members of staff who plan your wedding. Vendors receive only what they need for their part of it, under confidentiality terms.' },
  { h: 'Photographs and discretion', p: 'No wedding, guest or family member appears in our work without written consent. We offer a mutual NDA before the first meeting.' },
  { h: 'How long we keep it', p: 'Enquiries that do not become weddings are deleted after twelve months. Records for weddings we plan are kept for as long as the law requires.' },
  { h: 'Your choices', p: `You may ask to see, correct or delete what we hold about you at any time. Write to ${site.contact.email}.` },
  { h: 'Cookies', p: 'This site sets no advertising or tracking cookies. Your browser remembers, for one visit, that you have already seen the opening animation.' },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHead label="Privacy" title="How we hold what you tell us." lede="In confidence, for as long as it is needed and no longer." />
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

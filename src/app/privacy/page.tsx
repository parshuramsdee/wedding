import type { Metadata } from 'next'
import { PageHead } from '@/components/PageHead'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Privacy' }

// SAMPLE: a plain-language draft. Have it reviewed by counsel, including against
// India's Digital Personal Data Protection Act, 2023, before launch.
const sections = [
  { h: 'What we collect', p: 'When you send an enquiry, we save your name, your phone number or email, and your answers about the wedding. Each step is saved as you go, so we can call you back even if you stop halfway.' },
  { h: 'Why we collect it', p: 'We use it to reply to you and, if you work with us, to plan your wedding.' },
  { h: 'Who sees it', p: 'Our team. If you work with us, vendors get only the details they need for their part.' },
  { h: 'Your choices', p: `You can ask us to show, correct or delete your details at any time. Write to ${site.contact.email}.` },
  { h: 'Cookies', p: 'This site has no advertising or tracking cookies. Your browser only remembers, for one visit, that you have seen the opening animation.' },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHead label="Privacy" title="How we use your details." lede="Short and simple." />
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

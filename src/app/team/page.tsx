import type { Metadata } from 'next'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Portrait } from '@/components/Portrait'
import { founder } from '@/content/house'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Team',
  description: `Meet the founder and team of ${site.name}.`,
}

export default function TeamPage() {
  return (
    <>
      <PageHead label="Team" title="Meet the team behind your wedding." lede="Our founder leads a creative team that works on design, décor, vendors and guests." />

      <section className="team" aria-label="Founder">
        <article className="member grid">
          <div className="member-portrait">
            <Portrait name={founder.name} photo={founder.photo} sizes="(max-width: 820px) 86vw, 30vw" />
          </div>
          <div className="member-text">
            <p className="label">{founder.role}</p>
            <h2>{founder.name}</h2>
            <p className="member-line">{founder.line}</p>
            {founder.bio.map((b) => <p key={b.slice(0, 24)} className="quiet">{b}</p>)}
          </div>
        </article>
      </section>

      <section className="room grid page-cta">
        <p>Tell us about your wedding. We would love to help.</p>
        <div><EnquireButton className="btn">Enquire now</EnquireButton></div>
      </section>
    </>
  )
}

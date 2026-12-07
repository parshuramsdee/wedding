import type { Metadata } from 'next'
import { EnquireButton } from '@/components/Enquiry'
import { PageHead } from '@/components/PageHead'
import { Portrait } from '@/components/Portrait'
import { partners } from '@/content/house'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Team',
  description: `The partners of ${site.name}. Every family is led by one of them, from the first call to the vidaai.`,
}

export default function TeamPage() {
  return (
    <>
      <PageHead
        label="Team"
        title="The partners."
        lede="Every family is led by one partner, from the first call to the vidaai. Behind them stand our designers, florists, carpenters, lighting crews and hospitality desks."
      />

      <section className="team" aria-label="Partners">
        {partners.map((p, i) => (
          <article key={p.slug} id={p.slug} className={`member grid ${i % 2 ? 'flip' : ''}`}>
            <div className="member-portrait">
              <Portrait name={p.name} photo={p.photo} sizes="(max-width: 820px) 86vw, 34vw" />
            </div>
            <div className="member-text">
              <p className="label">{p.role}</p>
              <h2>{p.name}</h2>
              <p className="member-line">{p.line}</p>
              <p className="quiet">{p.bio}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="room grid page-cta">
        <p>The partner you meet first is the partner who runs your wedding.</p>
        <div><EnquireButton className="btn">Request a private audience</EnquireButton></div>
      </section>
    </>
  )
}

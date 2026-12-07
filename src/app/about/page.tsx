import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/PageHead'
import { ArchPhoto } from '@/components/Photo'
import { manifesto, process } from '@/content/house'
import { photos } from '@/content/images'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'About',
  description: `The story and principles of ${site.name}, a house for Indian weddings.`,
}

// SAMPLE: the founder's story, written in the first person. Replace with the real one.
const story = [
  'I grew up going to weddings that lasted a week and were remembered for a lifetime. I also saw how much of that week my mother spent on the telephone.',
  'I started the house to give families those days back. We take a small number of weddings each season and give every one of them a partner who stays with the family from the first meeting to the last car leaving the gate.',
  'We work in palaces that have hosted kings and in gardens that have never hosted anyone. The setting changes. What we promise does not: that the family will be guests at their own wedding.',
]

const principles = [
  { name: 'One partner', line: 'Every family has one partner of the house, and one number, for the whole wedding.' },
  { name: 'No packages', line: 'Every wedding is designed once, for one family. Nothing is chosen from a catalogue.' },
  { name: 'Discretion', line: 'We offer a mutual NDA before the first meeting. No family appears in our work without written consent.' },
  { name: 'Honest advice', line: 'We will tell you when a palace, a date or an idea is wrong for your wedding, and what we would do instead.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHead label="About the house" title="Guests at their own wedding." lede={manifesto} />

      <section className="room about-story grid" aria-labelledby="story-title">
        <ArchPhoto photo={photos.mandapDusk} sizes="(max-width: 900px) 86vw, 40vw" className="about-arch" />
        <div className="about-text">
          <h2 id="story-title" className="label">From the founder</h2>
          {story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <p className="label">Meera Rathore · Founder</p>
        </div>
      </section>

      <hr className="hair" />

      <section className="room grid principles" aria-labelledby="principles-title">
        <h2 id="principles-title">What we hold to</h2>
        <ul>
          {principles.map((p) => (
            <li key={p.name}>
              <h3>{p.name}</h3>
              <p className="quiet">{p.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="hair" />

      <section className="room work grid" aria-labelledby="process-title">
        <h2 id="process-title">How we work</h2>
        <p className="note quiet">
          From the first audience to the last day, in four steps. <Link className="link" href="/services">What we handle</Link>
        </p>
        <ol>
          {process.map((s) => (
            <li key={s.n}>
              <b aria-hidden="true">{s.n}</b>
              <h3>{s.name}</h3>
              <p className="quiet">{s.line}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

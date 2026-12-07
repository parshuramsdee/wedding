'use client'

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react'
import { site, whatsappHref } from '@/content/site'

/* ------------------------------------------------------------------ *
 * Opening the enquiry from anywhere on the site
 * ------------------------------------------------------------------ */

const EnquiryContext = createContext<{ open: () => void }>({ open: () => {} })

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = useCallback(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  const close = useCallback(() => ref.current?.close(), [])

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      <dialog ref={ref} className="enquiry-dialog" aria-labelledby="enquiry-dialog-title">
        <EnquiryForm onClose={close} titleId="enquiry-dialog-title" />
      </dialog>
    </EnquiryContext.Provider>
  )
}

export function EnquireButton({ className = 'btn', children = 'Private enquiry' }: { className?: string; children?: React.ReactNode }) {
  const { open } = useContext(EnquiryContext)
  return (
    <button type="button" className={className} onClick={open} aria-haspopup="dialog">
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ *
 * The form: contact details first, so a half-finished form is still a lead,
 * then five qualifying questions, one per screen.
 * ------------------------------------------------------------------ */

type Answers = Record<string, string | boolean>

type Option = { value: string; label: string }
type Group = { name: string; legend: string; options: Option[] }

const STEPS: { key: string; question: string; groups?: Group[]; check?: { name: string; label: string } }[] = [
  { key: 'contact', question: 'How shall we reach you?' },
  {
    key: 'who',
    question: 'Who is enquiring?',
    groups: [
      {
        name: 'who',
        legend: 'Choose one',
        options: [
          { value: 'The couple', label: 'The couple' },
          { value: 'A parent', label: 'A parent' },
          { value: 'On behalf of a principal', label: 'On behalf of a principal' },
        ],
      },
    ],
  },
  {
    key: 'when',
    question: 'When?',
    groups: [
      {
        name: 'when',
        legend: 'Season',
        options: [
          { value: 'During 2027', label: 'During 2027' },
          { value: 'Winter 2027 to 2028', label: 'Winter 2027 to 2028' },
          { value: 'During 2028', label: 'During 2028' },
          { value: '2029 or later', label: '2029 or later' },
          { value: 'Awaiting the muhurat', label: 'We are waiting on the muhurat' },
        ],
      },
    ],
    check: { name: 'flexible', label: 'Our dates are flexible' },
  },
  {
    key: 'where',
    question: 'Where?',
    groups: [
      {
        name: 'where',
        legend: 'Choose one',
        options: [
          { value: 'A palace in India', label: 'A palace in India' },
          { value: 'Abroad', label: 'Abroad' },
          { value: 'Our hometown', label: 'Our hometown' },
          { value: 'Advise us', label: 'Advise us' },
        ],
      },
    ],
  },
  {
    key: 'scale',
    question: 'On what scale?',
    groups: [
      {
        name: 'functions',
        legend: 'Functions',
        options: [
          { value: 'Up to three', label: 'Up to three' },
          { value: 'Four or five', label: 'Four or five' },
          { value: 'Six or more', label: 'Six or more' },
        ],
      },
      {
        name: 'guests',
        legend: 'Guests',
        options: [
          { value: 'Under 200', label: 'Under 200' },
          { value: '200 to 500', label: '200 to 500' },
          { value: 'Over 500', label: 'Over 500' },
        ],
      },
    ],
  },
  {
    key: 'investment',
    question: 'What investment do you have in mind?',
    groups: [
      {
        name: 'investment',
        legend: 'Choose one',
        options: [
          { value: '5 to 10 crore', label: '₹5 to 10 crore' },
          { value: '10 to 25 crore', label: '₹10 to 25 crore' },
          { value: '25 crore and above', label: '₹25 crore and above' },
          { value: 'In person', label: 'We prefer to discuss this in person' },
        ],
      },
    ],
    check: { name: 'nda', label: 'Send a mutual NDA before our first meeting' },
  },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']
const CHANNELS: Option[] = [
  { value: 'Call', label: 'A call' },
  { value: 'WhatsApp', label: 'WhatsApp' },
  { value: 'Email', label: 'Email' },
  { value: 'Assistant', label: 'Through my assistant' },
]

export function EnquiryForm({ onClose, inline = false, titleId }: { onClose?: () => void; inline?: boolean; titleId?: string }) {
  const uid = useId()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [leadId, setLeadId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)
  const done = step === STEPS.length

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  function set(name: string, value: string | boolean) {
    setAnswers((a) => ({ ...a, [name]: value }))
  }

  function missing(): string {
    const s = STEPS[step]
    if (s.key === 'contact') {
      if (!String(answers.name ?? '').trim()) return 'Please add your name'
      if (!String(answers.contact ?? '').trim()) return 'Please add a number or an email'
      if (!answers.channel) return 'Please choose how we should reach you'
      return ''
    }
    const gaps = (s.groups ?? []).filter((g) => !answers[g.name])
    if (gaps.length) return gaps.length > 1 ? 'Please choose one in each list to continue' : 'Please choose one to continue'
    return ''
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (done) {
      onClose?.()
      return
    }
    const m = missing()
    if (m) {
      setError(m)
      return
    }
    setError('')
    setSending(true)
    try {
      const s = STEPS[step]
      const fields = s.key === 'contact'
        ? { name: answers.name, contact: answers.contact, channel: answers.channel, website: answers.website ?? '' }
        : Object.fromEntries([...(s.groups ?? []).map((g) => [g.name, answers[g.name]]), ...(s.check ? [[s.check.name, Boolean(answers[s.check.name])]] : [])])
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: leadId, step: s.key, fields, final: step === STEPS.length - 1 }),
      })
      if (!res.ok) throw new Error(String(res.status))
      const json = (await res.json()) as { id?: string }
      if (json.id) setLeadId(json.id)
      setStep(step + 1)
    } catch {
      setError('This could not be sent. Please try again, or message us on WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  function reset() {
    setStep(0)
    setAnswers({})
    setLeadId(null)
    setError('')
  }

  const s = STEPS[step]

  return (
    <form className={`enquiry ${inline ? 'inline' : ''}`} onSubmit={submit} noValidate>
      <div className="enquiry-bar">
        <span className="label" id={titleId}>Private enquiry</span>
        {!done && <span className="label" aria-live="polite">{ROMAN[step]} of VI</span>}
        {!inline && (
          <button type="button" className="label" onClick={() => { onClose?.(); if (done) reset() }}>
            Close
          </button>
        )}
      </div>

      <div className="enquiry-steps">
        <div className="enquiry-step">
          {done ? (
            <>
              <h2 ref={headingRef} tabIndex={-1}>Thank you. A partner of the house will be in touch within one working day.</h2>
              <p className="quiet">If it cannot wait, write to us on <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a> or call {site.contact.phoneDisplay}.</p>
            </>
          ) : (
            <>
              <h2 ref={headingRef} tabIndex={-1}>{s.question}</h2>

              {s.key === 'contact' && (
                <>
                  <div className="two">
                    <div className="field">
                      <label className="label" htmlFor={`${uid}-name`}>Your name</label>
                      <input id={`${uid}-name`} name="name" type="text" autoComplete="name" value={String(answers.name ?? '')} onChange={(e) => set('name', e.target.value)} />
                    </div>
                    <div className="field">
                      <label className="label" htmlFor={`${uid}-contact`}>Number or email</label>
                      <input id={`${uid}-contact`} name="contact" type="text" autoComplete="off" value={String(answers.contact ?? '')} onChange={(e) => set('contact', e.target.value)} />
                    </div>
                  </div>
                  <fieldset className="group">
                    <legend className="label">Preferred channel</legend>
                    {CHANNELS.map((o) => (
                      <label className="opt" key={o.value}>
                        <input type="radio" name={`${uid}-channel`} id={`${uid}-channel-${o.value}`} value={o.value} checked={answers.channel === o.value} onChange={() => set('channel', o.value)} />
                        <span>{o.label}</span>
                      </label>
                    ))}
                  </fieldset>
                  {/* Left empty by people. Bots that fill every field are ignored by the server. */}
                  <div className="hp" aria-hidden="true">
                    <label htmlFor={`${uid}-website`}>Website</label>
                    <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={String(answers.website ?? '')} onChange={(e) => set('website', e.target.value)} />
                  </div>
                </>
              )}

              {s.groups && (
                <div className={s.groups.length > 1 ? 'two' : undefined}>
                  {s.groups.map((g) => (
                    <fieldset className="group" key={g.name}>
                      <legend className="label">{g.legend}</legend>
                      {g.options.map((o) => (
                        <label className="opt" key={o.value}>
                          <input type="radio" name={`${uid}-${g.name}`} id={`${uid}-${g.name}-${o.value}`} value={o.value} checked={answers[g.name] === o.value} onChange={() => set(g.name, o.value)} />
                          <span>{o.label}</span>
                        </label>
                      ))}
                    </fieldset>
                  ))}
                </div>
              )}

              {s.check && (
                <label className="opt check">
                  <input type="checkbox" id={`${uid}-${s.check.name}`} name={s.check.name} checked={Boolean(answers[s.check.name])} onChange={(e) => set(s.check!.name, e.target.checked)} />
                  <span>{s.check.label}</span>
                </label>
              )}
            </>
          )}
        </div>
      </div>

      <div className="enquiry-foot">
        {step > 0 && !done ? (
          <button type="button" className="label" onClick={() => { setError(''); setStep(step - 1) }}>Back</button>
        ) : (
          <a className="label" href={whatsappHref()} target="_blank" rel="noopener noreferrer">Or write on WhatsApp</a>
        )}
        <p className="err" role="alert">{error}</p>
        {done ? (
          inline ? (
            <button type="button" className="btn" onClick={reset}>Start again</button>
          ) : (
            <button type="submit" className="btn">Close</button>
          )
        ) : (
          <button type="submit" className="btn" disabled={sending}>
            {sending ? 'Sending' : step === STEPS.length - 1 ? 'Send enquiry' : 'Continue'}
          </button>
        )}
      </div>
    </form>
  )
}

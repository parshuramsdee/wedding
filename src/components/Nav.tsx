'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { nav, site, whatsappHref } from '@/content/site'
import { EnquireButton } from './Enquiry'
import { Seal } from './Seal'

/** The top bar: brand, pages, direct lines and the private enquiry. Hides on the way down, returns on the way up. */
export function Nav() {
  const pathname = usePathname()
  const [away, setAway] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let last = window.scrollY
    function onScroll() {
      const y = window.scrollY
      setScrolled(y > 8)
      setAway(y > last && y > 240)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    menu.current?.close()
  }, [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header className={`nav ${away ? 'away' : ''} ${scrolled ? 'scrolled' : ''}`}>
        <Link className="brand" href="/" aria-label={`${site.name}, home`}>
          <Seal className="brand-seal" />
          <span className="brand-name">{site.name}</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a className="nav-line" href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="nav-line nav-call" href={`tel:${site.contact.phoneHref}`}>Call</a>
          <EnquireButton className="nav-enquire">Private enquiry</EnquireButton>
          <button type="button" className="nav-menu" onClick={() => menu.current?.showModal()} aria-haspopup="dialog">
            Menu
          </button>
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu-bar">
          <span className="label">{site.name}</span>
          <button type="button" className="label" onClick={() => menu.current?.close()}>Close</button>
        </div>
        <nav aria-label="Menu">
          <Link href="/">Home</Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="menu-lines">
          <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="link" href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
          <a className="link" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
      </dialog>
    </>
  )
}

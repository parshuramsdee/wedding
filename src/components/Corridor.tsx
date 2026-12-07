'use client'

import { useRef } from 'react'
import { Photo } from './Photo'
import type { Place } from '@/content/places'

/** The palaces row: a sideways corridor that snaps card by card, with buttons and arrow keys. */
export function Corridor({ places }: { places: Place[] }) {
  const ref = useRef<HTMLUListElement>(null)

  function walk(dir: 1 | -1) {
    const list = ref.current
    const card = list?.querySelector('li')
    if (!list || !card) return
    const gap = parseFloat(getComputedStyle(list).columnGap || '32')
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className="corridor-ctrl">
        <button type="button" className="link" onClick={() => walk(-1)}>Previous</button>
        <button type="button" className="link" onClick={() => walk(1)}>Next</button>
      </div>
      <ul
        ref={ref}
        className="corridor"
        tabIndex={0}
        aria-label="Palaces and places, scroll sideways"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); walk(1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); walk(-1) }
        }}
      >
        {places.map((pl) => (
          <li key={pl.name}>
            <Photo photo={pl.photo} sizes="(max-width: 820px) 72vw, 30vw" className="corridor-photo" />
            <p className="label">{pl.abroad ? `Abroad · ${pl.region}` : pl.region}</p>
            <h3>{pl.name}</h3>
            <p className="quiet">{pl.moment}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Photo } from '@/content/images'

type Props = {
  src?: string
  poster: Photo
  sizes: string
  label: string
  priority?: boolean
  position?: string
}

/**
 * A muted, looping film with its poster photograph as the fallback. With no src, or
 * for visitors who ask for reduced motion, only the photograph is shown. A small
 * control lets anyone pause the film.
 */
export function Film({ src, poster, sizes, label, priority = false, position }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [canPlay, setCanPlay] = useState(false)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!src) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    // The decision depends on a browser setting, so it can only be made after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanPlay(!calm)
  }, [src])

  function toggle() {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <Image
        src={poster.src}
        width={poster.width}
        height={poster.height}
        alt={src ? '' : poster.alt}
        sizes={sizes}
        preload={priority}
        loading={priority ? 'eager' : 'lazy'}
        style={position ? { objectPosition: position } : undefined}
      />
      {src && canPlay && (
        <>
          <video
            ref={ref}
            src={src}
            poster={poster.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={label}
            style={{ position: 'absolute', inset: 0, objectPosition: position }}
          />
          <button type="button" className="film-toggle" onClick={toggle}>
            {playing ? 'Pause film' : 'Play film'}
          </button>
        </>
      )}
    </>
  )
}

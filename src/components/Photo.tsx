import Image from 'next/image'
import type { Photo as PhotoType } from '@/content/images'
import { Reveal } from './Reveal'

type Props = {
  photo: PhotoType
  sizes: string
  className?: string
  reveal?: boolean
  priority?: boolean
  position?: string
}

/** A photograph on a sandstone bed. With reveal, it opens upward as it enters the screen. */
export function Photo({ photo, sizes, className = '', reveal = false, priority = false, position }: Props) {
  const img = (
    <Image
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      sizes={sizes}
      preload={priority}
      loading={priority ? 'eager' : 'lazy'}
      style={position ? { objectPosition: position } : undefined}
    />
  )
  if (reveal) return <Reveal className={`photo ${className}`}>{img}</Reveal>
  return <div className={`photo ${className}`}>{img}</div>
}

const ARCH_LINE =
  'M0,100 L0,36 C0,30 5,27.5 9,25 C15,21 13,15.5 21,13.5 C31,11 43,7.5 50,0 C57,7.5 69,11 79,13.5 C87,15.5 85,21 91,25 C95,27.5 100,30 100,36 L100,100'

/** A photograph inside a jharokha arch, with a gold hairline drawn around it. */
export function ArchPhoto({ photo, sizes, className = '', priority = false, reveal = true, children }: Props & { children?: React.ReactNode }) {
  return (
    <figure className={`arch ${className}`}>
      {children ?? <Photo photo={photo} sizes={sizes} reveal={reveal} priority={priority} />}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={ARCH_LINE} fill="none" stroke="#A8834A" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </figure>
  )
}

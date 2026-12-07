import Image from 'next/image'
import { Seal } from './Seal'

/**
 * A team member's portrait. With no photograph, it shows the emblem rather than a
 * stand-in face.
 */
export function Portrait({ name, photo, sizes = '(max-width: 820px) 44vw, 20vw' }: { name: string; photo: string | null; sizes?: string }) {
  return (
    <div className="portrait photo">
      {photo ? (
        <Image src={photo} alt={`Portrait of ${name}`} width={800} height={1000} sizes={sizes} />
      ) : (
        <Seal />
      )}
    </div>
  )
}

import Image from 'next/image'

/**
 * A partner's portrait. Until a real photograph is added in content/house.ts, it shows
 * the partner's initials on sandstone rather than a stand-in face.
 */
export function Portrait({ name, photo, sizes = '(max-width: 820px) 44vw, 20vw' }: { name: string; photo: string | null; sizes?: string }) {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2)
  return (
    <div className="portrait photo">
      {photo ? (
        <Image src={photo} alt={`Portrait of ${name}`} width={800} height={1000} sizes={sizes} />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  )
}

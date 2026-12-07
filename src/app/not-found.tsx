import Link from 'next/link'
import { PageHead } from '@/components/PageHead'

export default function NotFound() {
  return (
    <>
      <PageHead label="Not found" title="We could not find this page." lede="The page may have moved, or the link may be wrong." />
      <div className="grid page-cta compact">
        <p>Go back to the home page.</p>
        <div><Link className="btn" href="/">Home page</Link></div>
      </div>
    </>
  )
}

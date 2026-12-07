import Link from 'next/link'
import { PageHead } from '@/components/PageHead'

export default function NotFound() {
  return (
    <>
      <PageHead label="Not found" title="This door does not open." lede="The page may have moved, or the link may be mistyped." />
      <div className="grid page-cta compact">
        <p>Start again from the house.</p>
        <div><Link className="btn" href="/">Return home</Link></div>
      </div>
    </>
  )
}

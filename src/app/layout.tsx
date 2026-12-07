import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, Tiro_Devanagari_Hindi } from 'next/font/google'
import { Arrival } from '@/components/Arrival'
import { EnquiryProvider } from '@/components/Enquiry'
import { Footer } from '@/components/Footer'
import { Nav } from '@/components/Nav'
import { site } from '@/content/site'
import '@/styles/base.css'
import '@/styles/chrome.css'
import '@/styles/home.css'
import '@/styles/pages.css'

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' })
const sans = DM_Sans({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-sans', display: 'swap' })
const hindi = Tiro_Devanagari_Hindi({ subsets: ['devanagari'], weight: '400', variable: '--font-hindi', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} ${site.descriptor}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: `${site.name} ${site.descriptor}`,
    title: `${site.name} ${site.descriptor}`,
    description: site.description,
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#F5F0E8' }

// Runs before paint: marks JavaScript as available and skips the arrival after the first visit.
const boot = `try{if(sessionStorage.getItem('sp-arrived')){document.documentElement.classList.add('arrived')}else{sessionStorage.setItem('sp-arrived','1')}}catch(e){document.documentElement.classList.add('arrived')}document.documentElement.classList.add('js')`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${hindi.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <EnquiryProvider>
          <Arrival />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </EnquiryProvider>
      </body>
    </html>
  )
}

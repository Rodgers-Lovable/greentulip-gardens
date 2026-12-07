import type { Metadata } from 'next'
import { Playfair_Display, Inter, Caveat } from 'next/font/google'
import Script from 'next/script'
import { Providers } from '@/components/Providers'
import { serializeJsonLd } from '@/lib/structured-data'
import { Layout } from '@/components/layout/Layout'
import companyData from '@/data/company.json'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-handwriting',
  weight: ['500'],
})

const { company } = companyData

const umamiScriptSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_SRC
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
const umamiEnabled =
  process.env.NODE_ENV === 'production' && !!umamiScriptSrc && !!umamiWebsiteId

export const metadata: Metadata = {
  title: {
    default: company.seo.title,
    template: '%s | GreenTulip Gardens',
  },
  description: company.seo.description,
  keywords: company.seo.keywords,
  metadataBase: new URL(company.contact.website),
  openGraph: {
    title: company.seo.openGraph.title,
    description: company.seo.openGraph.description,
    type: 'website',
    siteName: company.seo.openGraph.siteName,
    locale: company.seo.openGraph.locale,
    images: [
      {
        url: company.seo.openGraph.image,
        width: 1200,
        height: 630,
        alt: company.seo.openGraph.imageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: company.seo.twitter.title,
    description: company.seo.twitter.description,
    images: [company.seo.twitter.image],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${inter.variable} ${caveat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(company.seo.jsonLd) }}
        />
      </head>
      <body>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
        {umamiEnabled && (
          <Script
            src={umamiScriptSrc}
            data-website-id={umamiWebsiteId}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}

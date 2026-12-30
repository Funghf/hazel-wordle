import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Jost } from 'next/font/google'
import { APP_DISPLAY_NAME, SEO_DESCRIPTION, SEO_KEYWORDS, SITE_NAME, SITE_URL, withBasePath } from '@/lib/site'
import './globals.css'

const jost = Jost({ subsets: ['latin'], variable: '--font-jost' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Academic Science Wordle Game`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  applicationName: APP_DISPLAY_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  appleWebApp: {
    capable: true,
    title: APP_DISPLAY_NAME,
    statusBarStyle: 'black',
  },
  manifest: withBasePath('/manifest.webmanifest'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: withBasePath('/favicon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/favicon-32.png'), sizes: '32x32', type: 'image/png' },
      { url: withBasePath('/favicon-48.png'), sizes: '48x48', type: 'image/png' },
    ],
    shortcut: withBasePath('/favicon-32.png'),
    apple: [{ url: withBasePath('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: `${SITE_NAME} | Academic Science Wordle Game`,
    description: SEO_DESCRIPTION,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Academic Science Wordle`,
    description: SEO_DESCRIPTION,
  },
  // Homepage canonical lives on the home route.
  // Do not set a site-wide homepage canonical here — it creates
  // “Duplicate without user-selected canonical” conflicts.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0b' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: [
        'Hazel Wordle Game',
        'Academic Wordle',
        'Science Wordle',
        'Scholarly Wordle',
        'hazel.rocks',
      ],
      description: SEO_DESCRIPTION,
      inLanguage: 'en',
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#app`,
      name: SITE_NAME,
      alternateName: ['Academic Wordle', 'Science Wordle', 'Research Wordle'],
      url: SITE_URL,
      description: SEO_DESCRIPTION,
      applicationCategory: 'GameApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      keywords: SEO_KEYWORDS.join(', '),
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('hazel_wordle_theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${jost.className} ${jost.variable} bg-slate-50 text-slate-900 dark:bg-black dark:text-neutral-100`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

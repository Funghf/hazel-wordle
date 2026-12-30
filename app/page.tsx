import type { Metadata } from 'next'
import HazelWordleClient from './hazel-wordle-client'
import { SEO_DESCRIPTION, SEO_KEYWORDS, SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Hazel Wordle | Academic Science Wordle Game',
  description: SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Hazel Wordle | Academic Science Wordle Game',
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hazel Wordle | Academic Science Wordle',
    description: SEO_DESCRIPTION,
  },
}

export default function Home() {
  return (
    <>
      {/* Server-rendered text for search engines (game UI loads client-side) */}
      <div className="sr-only">
        <h1>Hazel Wordle — Academic Science Wordle Game</h1>
        <p>
          Play Hazel Wordle at hazel.rocks. A free academic Wordle and science Wordle game where
          you guess 5-letter science words, unlock real research papers, and grow your personal
          hazel grove. Scholarly Wordle for students, researchers, and Wordle fans who love science.
        </p>
        <ul>
          <li>Academic Wordle with real Nature, PNAS, and Science papers</li>
          <li>Science Wordle — chemistry, physics, biology, and more</li>
          <li>Wordle-style guessing with grove progression</li>
        </ul>
      </div>
      <HazelWordleClient />
    </>
  )
}

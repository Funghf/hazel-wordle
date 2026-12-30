import type { MetadataRoute } from 'next'
import { withBasePath } from '@/lib/site'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hazel',
    short_name: 'Hazel',
    description: 'Academic science Wordle — guess words, unlock research, grow your grove.',
    start_url: withBasePath('/'),
    display: 'standalone',
    background_color: '#0b0b0b',
    theme_color: '#0b0b0b',
    orientation: 'portrait-primary',
    icons: [
      {
        src: withBasePath('/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: withBasePath('/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: withBasePath('/apple-touch-icon.png'),
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}

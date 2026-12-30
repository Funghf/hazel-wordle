export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hazel.rocks'
).replace(/\/$/, '')

/** GitHub project Pages are served from /hazel-wordle. */
export const BASE_PATH = process.env.GITHUB_PAGES === 'true' ? '/hazel-wordle' : ''

export function withBasePath(path: string) {
  return `${BASE_PATH}${path}`
}

/** Full product name used in page titles / SEO. */
export const SITE_NAME = 'Hazel Wordle'

/** Short name shown under the home-screen / PWA icon. */
export const APP_DISPLAY_NAME = 'Hazel'

export const SITE_TAGLINE =
  'Academic science Wordle — guess words, unlock research papers, grow your grove.'

export const SEO_KEYWORDS = [
  'Hazel Wordle',
  'hazel wordle',
  'hazel.rocks',
  'academic wordle',
  'science wordle',
  'scholarly wordle',
  'research wordle',
  'wordle',
  'wordle game',
  'science word game',
  'academic word game',
  'wordle for students',
  'wordle for science',
  'research paper game',
  'five letter word game',
]

export const SEO_DESCRIPTION =
  'Play Hazel Wordle at hazel.rocks — a free academic science Wordle game. Guess 5-letter science words, unlock real research papers from Nature and PNAS, and grow your hazel grove. Like Wordle, but for learners and scholars.'

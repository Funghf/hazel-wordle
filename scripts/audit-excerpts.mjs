/**
 * Audit: does each chapter excerpt contain every keyword assigned to that chapter?
 * Run: node scripts/audit-excerpts.mjs
 */
import { readFileSync } from 'node:fs'

const wordsSrc = readFileSync('hazel-wordle/src/data/paperWords.ts', 'utf8')
const excerptSrc = readFileSync('hazel-wordle/src/utils/paperExcerpts.ts', 'utf8')

const WORDS_PER_CHAPTER = 6

// Collect words per paper in declaration order.
const paperWords = {}
let currentPaper = null
for (const line of wordsSrc.split('\n')) {
  const paperMatch = line.match(/^\s{2}'(paper-[a-z-]+)':\s*\[/)
  if (paperMatch) {
    currentPaper = paperMatch[1]
    paperWords[currentPaper] = []
    continue
  }
  const wordMatch = line.match(/^\s+word:\s*'([A-Za-z]+)'/)
  if (wordMatch && currentPaper) paperWords[currentPaper].push(wordMatch[1])
}

// Collect excerpt paragraphs per paper in declaration order.
const excerpts = {}
currentPaper = null
for (const line of excerptSrc.split('\n')) {
  const paperMatch = line.match(/^\s{2}'(paper-[a-z-]+)':\s*\[/)
  if (paperMatch) {
    currentPaper = paperMatch[1]
    excerpts[currentPaper] = []
    continue
  }
  const paraMatch = line.match(/^\s{4}'(.*)',\s*$/)
  if (paraMatch && currentPaper) excerpts[currentPaper].push(paraMatch[1])
}

/**
 * A keyword counts as present if the paragraph contains the word or a close
 * inflection of it (paths/path, zooms/zoom, tones/tonal).
 */
function isPresent(word, paragraph) {
  const lower = word.toLowerCase()
  if (paragraph.includes(lower)) return true
  const stem = lower.endsWith('s') ? lower.slice(0, -1) : lower
  if (stem.length >= 4 && new RegExp(`\\b${stem}\\w{0,3}\\b`).test(paragraph)) return true
  return false
}

let totalMissing = 0
for (const paper of Object.keys(paperWords)) {
  const words = paperWords[paper]
  const paras = excerpts[paper] || []
  console.log(`\n${paper}  (${words.length} words, ${paras.length} paragraphs)`)

  for (let chapter = 0; chapter < 5; chapter++) {
    const chunk = words.slice(chapter * WORDS_PER_CHAPTER, chapter * WORDS_PER_CHAPTER + WORDS_PER_CHAPTER)
    const para = (paras[chapter] || '').toLowerCase()
    const missing = chunk.filter(w => !isPresent(w, para))
    totalMissing += missing.length
    const status = missing.length === 0 ? 'ok' : `MISSING ${missing.length}`
    console.log(`  ch${chapter + 1} ${status}: ${missing.join(', ') || '-'}`)
  }
}

console.log(`\nTotal keywords missing from their chapter paragraph: ${totalMissing}`)

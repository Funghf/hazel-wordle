/**
 * Hide unsolved keywords in UI copy so players cannot skim the answer.
 */

/** Replace whole-word matches of each keyword with bullets (case-insensitive). */
export function redactKeywords(text: string, keywords: string[]): string {
  if (!text || keywords.length === 0) return text;
  let out = text;
  for (const raw of keywords) {
    const kw = raw.trim();
    if (kw.length < 2) continue;
    const re = new RegExp(`\\b${escapeRegExp(kw)}\\b`, 'gi');
    out = out.replace(re, '•••••');
  }
  return out;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Keywords from a list that are not yet in solvedWordKeys. */
export function unsolvedWordsFromDiscoveries(
  discoveries: { word: string; levelNumber: number; wordIndex: number }[],
  solvedWordKeys: string[]
): string[] {
  const solved = new Set(solvedWordKeys);
  return discoveries
    .filter(d => !solved.has(`${d.levelNumber}-${d.wordIndex}`))
    .map(d => d.word);
}

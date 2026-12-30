import {
  BASE_PAPERS,
  getWordsForPaper,
  WORDS_PER_PAPER,
  WORDS_PER_CHAPTER,
  CHAPTERS_PER_PAPER,
} from '../data/discoveries';
import { getWordKeysForTree } from '../data/gardenTrees';

export function makeWordKey(levelNumber: number, wordIndex: number): string {
  return `${levelNumber}-${wordIndex}`;
}

/** A word counts as solved only when it appears in the solved-key list. */
export function isWordSolved(
  levelNumber: number,
  wordIndex: number,
  solvedWordKeys: string[]
): boolean {
  return solvedWordKeys.includes(makeWordKey(levelNumber, wordIndex));
}

/** A paper is "bloomed" only when every word in the paper is solved. */
export function isPaperBloomed(paperId: string, solvedWordKeys: string[]): boolean {
  const words = getWordsForPaper(paperId);
  if (words.length === 0) return false;
  return words.every(w => isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys));
}

/** A chapter (6 consecutive words in a paper) is complete when all 6 are solved. */
export function isChapterComplete(
  paperId: string,
  chapterIndex: number,
  solvedWordKeys: string[]
): boolean {
  const words = getWordsForPaper(paperId);
  const start = (chapterIndex - 1) * WORDS_PER_CHAPTER;
  const chunk = words.slice(start, start + WORDS_PER_CHAPTER);
  if (chunk.length < WORDS_PER_CHAPTER) return false;
  return chunk.every(w => isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys));
}

/**
 * Completed 6-word chapters across the garden.
 * Tree growth advances on chapters (plan stages), not full papers.
 */
export function countCompletedChapters(solvedWordKeys: string[]): number {
  let count = 0;
  for (const paper of BASE_PAPERS) {
    for (let c = 1; c <= CHAPTERS_PER_PAPER; c++) {
      if (isChapterComplete(paper.id, c, solvedWordKeys)) count += 1;
    }
  }
  return count;
}

export function countSolvedWordsForTree(treeId: string, solvedWordKeys: string[]): number {
  const treeKeys = getWordKeysForTree(treeId);
  return treeKeys.filter(key => solvedWordKeys.includes(key)).length;
}

/** @deprecated Prefer countCompletedChapters for tree growth */
export function countBloomedPapers(solvedWordKeys: string[]): number {
  return countCompletedChapters(solvedWordKeys);
}

export function countSolvedWords(solvedWordKeys: string[]): number {
  return solvedWordKeys.length;
}

/** @deprecated Multi-tree groves removed — use countCompletedChapters */
export function countBloomedPapersForTree(treeId: string, solvedWordKeys: string[]): number {
  const treeKeys = new Set(getWordKeysForTree(treeId));
  const papersInTree = BASE_PAPERS.filter(paper => {
    const words = getWordsForPaper(paper.id);
    return words.some(w => treeKeys.has(makeWordKey(w.levelNumber, w.wordIndex)));
  });
  return papersInTree.filter(paper => isPaperBloomed(paper.id, solvedWordKeys)).length;
}

export function isPaperFullySolved(
  paperId: string,
  solvedWordKeys: string[]
): boolean {
  return isPaperBloomed(paperId, solvedWordKeys);
}

export { WORDS_PER_PAPER, WORDS_PER_CHAPTER, CHAPTERS_PER_PAPER };

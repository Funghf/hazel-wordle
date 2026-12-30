import { TileStatus, Discovery } from '../types';
import { SCIENTIFIC_DISCOVERIES, WORDS_PER_LEVEL, TOTAL_WORDS } from '../data/discoveries';
import { isRepublicDiscovery, isRepublicUnlocked } from './republicUnlock';

/**
 * Standard Wordle 2-pass evaluation algorithm ensuring exact duplicate letter counts
 */
export function evaluateGuess(guess: string, target: string): TileStatus[] {
  const guessArr = guess.toUpperCase().split('');
  const targetArr = target.toUpperCase().split('');
  const result: TileStatus[] = new Array(5).fill('absent');
  const targetLetterCounts: { [key: string]: number } = {};

  // Count available letters in target
  for (const letter of targetArr) {
    targetLetterCounts[letter] = (targetLetterCounts[letter] || 0) + 1;
  }

  // Pass 1: Mark exact matches ('correct' - Green)
  for (let i = 0; i < 5; i++) {
    if (guessArr[i] === targetArr[i]) {
      result[i] = 'correct';
      targetLetterCounts[guessArr[i]]--;
    }
  }

  // Pass 2: Mark misplaced matches ('present' - Amber/Yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i] === 'correct') continue;
    const letter = guessArr[i];
    if (targetLetterCounts[letter] && targetLetterCounts[letter] > 0) {
      result[i] = 'present';
      targetLetterCounts[letter]--;
    } else {
      result[i] = 'absent';
    }
  }

  return result;
}

/**
 * Total distinct levels/groves available
 */
export function getTotalLevelsCount(): number {
  return Math.ceil(SCIENTIFIC_DISCOVERIES.length / WORDS_PER_LEVEL);
}

/**
 * Get discovery by global index (0-based)
 */
export function getDiscoveryByGlobalIndex(index: number): Discovery {
  const safeIdx = Math.max(0, Math.min(TOTAL_WORDS - 1, index));
  return SCIENTIFIC_DISCOVERIES[safeIdx] || SCIENTIFIC_DISCOVERIES[0];
}

/**
 * Get all discoveries for a specific grove/level (1-based)
 */
export function getDiscoveriesForLevel(levelNumber: number): Discovery[] {
  return SCIENTIFIC_DISCOVERIES.filter(d => d.levelNumber === levelNumber);
}

/**
 * Get a specific discovery by levelNumber (1-based) and wordIndex (1-based within level)
 */
export function getDiscovery(levelNumber: number, wordIndex: number): Discovery {
  const found = SCIENTIFIC_DISCOVERIES.find(
    d => d.levelNumber === levelNumber && d.wordIndex === wordIndex
  );
  if (found) return found;

  const globalIdx = (levelNumber - 1) * WORDS_PER_LEVEL + (wordIndex - 1);
  const safeIdx = Math.max(0, Math.min(TOTAL_WORDS - 1, globalIdx));
  return SCIENTIFIC_DISCOVERIES[safeIdx] || SCIENTIFIC_DISCOVERIES[0];
}

/**
 * Get discovery by word text
 */
export function getDiscoveryByWord(word: string): Discovery | undefined {
  return SCIENTIFIC_DISCOVERIES.find(d => d.word.toUpperCase() === word.toUpperCase());
}

/**
 * Generate formatted share text with Wordle tile emojis and Hazel Wordle tree stats
 */
export function generateShareText(
  seedNumber: number,
  guesses: { evaluations: TileStatus[] }[],
  isWon: boolean,
  discovery?: Discovery
): string {
  const attempts = isWon ? `${guesses.length}/6` : 'X/6';
  const header = `Hazel Wordle 🌳 Word #${seedNumber} [${attempts}]`;
  
  const grid = guesses
    .map(row =>
      row.evaluations
        .map(status => {
          if (status === 'correct') return '🟩';
          if (status === 'present') return '🟨';
          return '⬜';
        })
        .join('')
    )
    .join('\n');

  return `${header}\n\n${grid}\n\nGrow your Hazel Tree: ${window.location.origin}`;
}

export function getGlobalIndexForDiscovery(discovery: Discovery): number {
  return (discovery.levelNumber - 1) * WORDS_PER_LEVEL + (discovery.wordIndex - 1);
}


function isPlayableDiscovery(discovery: Discovery): boolean {
  if (!isRepublicDiscovery(discovery)) return true;
  return isRepublicUnlocked();
}

/** First unsolved word at or after startGlobalIdx; wraps if needed. */
export function findNextUnsolvedGlobalIndex(
  solvedWordKeys: string[],
  startGlobalIdx: number
): number {
  const start = Math.max(0, Math.min(TOTAL_WORDS - 1, startGlobalIdx));

  for (let i = start; i < TOTAL_WORDS; i++) {
    const d = getDiscoveryByGlobalIndex(i);
    if (!isPlayableDiscovery(d)) continue;
    const key = `${d.levelNumber}-${d.wordIndex}`;
    if (!solvedWordKeys.includes(key)) return i;
  }

  for (let i = 0; i < start; i++) {
    const d = getDiscoveryByGlobalIndex(i);
    if (!isPlayableDiscovery(d)) continue;
    const key = `${d.levelNumber}-${d.wordIndex}`;
    if (!solvedWordKeys.includes(key)) return i;
  }

  return start;
}

/**
 * Prefer the next unsolved word inside the same paper (forward, then wrap to
 * earlier words in that paper). Falls back to the global queue only when the
 * paper is fully solved.
 */
export function findNextUnsolvedPreferringPaper(
  solvedWordKeys: string[],
  currentGlobalIdx: number
): number {
  const current = getDiscoveryByGlobalIndex(currentGlobalIdx);
  if (!isPlayableDiscovery(current)) {
    return findNextUnsolvedGlobalIndex(solvedWordKeys, 0);
  }
  const paperId = current.paperId || current.id;
  const paperWords = SCIENTIFIC_DISCOVERIES.filter(
    d => (d.paperId || d.id) === paperId
  );

  if (paperWords.length > 0) {
    const currentPos = paperWords.findIndex(
      d => d.levelNumber === current.levelNumber && d.wordIndex === current.wordIndex
    );
    const order =
      currentPos >= 0
        ? [
            ...paperWords.slice(currentPos + 1),
            ...paperWords.slice(0, currentPos + 1),
          ]
        : paperWords;

    for (const d of order) {
      const key = `${d.levelNumber}-${d.wordIndex}`;
      if (!solvedWordKeys.includes(key)) {
        return getGlobalIndexForDiscovery(d);
      }
    }
  }

  return findNextUnsolvedGlobalIndex(solvedWordKeys, currentGlobalIdx + 1);
}

export function getStatsCursorGlobalIndex(stats: {
  currentLevel: number;
  currentWordIndex: number;
}): number {
  return (stats.currentLevel - 1) * WORDS_PER_LEVEL + stats.currentWordIndex;
}

export function getGameDayNumber(dateOrOffset?: string | number): number {
  if (typeof dateOrOffset === 'number') {
    return 1 + dateOrOffset;
  }
  if (typeof dateOrOffset === 'string') {
    const epoch = new Date('2026-01-01').getTime();
    const d = new Date(dateOrOffset).getTime();
    return Math.max(1, Math.floor((d - epoch) / (1000 * 60 * 60 * 24)) + 1);
  }
  return 1;
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

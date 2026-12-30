import { GameStats, GuessRow, GameStatus, GardenState, GardenTreeState } from '../types';
import { WORDS_PER_LEVEL } from '../data/discoveries';
import { countBloomedPapers, countSolvedWords } from './gardenProgress';
import { findNextUnsolvedPreferringPaper, getDiscoveryByGlobalIndex } from './wordle';
import { calculateTreeProgressFromGarden, isCelestialComplete, isHarvestReady } from '../data/treeProgression';

const STATS_STORAGE_KEY = 'hazel_wordle_stats_v5';
const WORD_GAME_KEY_PREFIX = 'hazel_wordle_game_v4_';

const DEFAULT_STATS: GameStats = {
  played: 0,
  wins: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
  unlockedDiscoveryIds: [],
  solvedWordKeys: [],
  completedLevels: [],
  currentLevel: 1,
  currentWordIndex: 0,
  garden: undefined,
};

export interface StoredWordGame {
  levelNumber: number;
  wordIndex: number;
  word: string;
  rows: GuessRow[];
  gameStatus: GameStatus;
  isCompleted: boolean;
}

function makeTreeId(index: number): string {
  return `hazel-${index}`;
}

function isSequentialGarden(garden: GardenState): boolean {
  return Array.isArray(garden.trees) && garden.trees.length > 0 && garden.trees.every(t => t.id.startsWith('hazel-'));
}

function treeFromKeys(
  id: string,
  solvedWordKeys: string[],
  previous?: GardenTreeState
): GardenTreeState {
  const uniqueKeys = Array.from(new Set(solvedWordKeys));
  const bloomed = countBloomedPapers(uniqueKeys);
  const preservedStatus =
    previous?.status === 'harvested'
      ? 'harvested'
      : previous?.status === 'complete' || isCelestialComplete(bloomed)
        ? 'complete'
        : 'planted';

  return {
    id,
    status: preservedStatus,
    solvedWordKeys: uniqueKeys,
    wins: uniqueKeys.length,
    plantedAt: previous?.plantedAt,
    firstWordSolvedAt: previous?.firstWordSolvedAt,
    harvestedAt: previous?.harvestedAt,
    nutsHarvested: previous?.nutsHarvested,
  };
}

/** Drop migrate/harvest-stamped clocks that can't reflect real first-solve → harvest. */
function sanitizeTreeTimestamps(tree: GardenTreeState): GardenTreeState {
  const startIso = tree.firstWordSolvedAt || tree.plantedAt;
  if (!tree.harvestedAt || !startIso) return tree;

  const start = new Date(startIso).getTime();
  const end = new Date(tree.harvestedAt).getTime();
  const words = tree.solvedWordKeys?.length || 0;
  if (
    Number.isFinite(start) &&
    Number.isFinite(end) &&
    end - start < 10 * 60 * 1000 &&
    words >= 5
  ) {
    return {
      ...tree,
      plantedAt: undefined,
      firstWordSolvedAt: undefined,
    };
  }
  return tree;
}

function createDefaultGarden(solvedWordKeys: string[] = []): GardenState {
  const first = treeFromKeys(makeTreeId(1), solvedWordKeys);
  const now = new Date().toISOString();
  // Existing progress means we don't know the real first-solve time — don't stamp "now".
  const withClock =
    solvedWordKeys.length === 0
      ? { ...first, plantedAt: first.plantedAt || now }
      : first;
  return {
    activeTreeId: first.id,
    trees: [withClock],
  };
}

function migrateGarden(parsed: Partial<GameStats>): GardenState {
  const globalSolved = Array.isArray(parsed.solvedWordKeys) ? parsed.solvedWordKeys : [];
  const existing = parsed.garden;

  if (existing && isSequentialGarden(existing)) {
    const trees = existing.trees.map((tree, index) =>
      sanitizeTreeTimestamps(
        treeFromKeys(
          tree.id || makeTreeId(index + 1),
          Array.isArray(tree.solvedWordKeys) ? tree.solvedWordKeys : [],
          tree
        )
      )
    );
    const activeId =
      trees.find(t => t.id === existing.activeTreeId)?.id ||
      trees.find(t => t.status === 'planted')?.id ||
      trees[trees.length - 1].id;
    return { activeTreeId: activeId, trees };
  }

  return createDefaultGarden(globalSolved);
}

export function getGardenState(stats: GameStats): GardenState {
  return stats.garden && isSequentialGarden(stats.garden)
    ? stats.garden
    : createDefaultGarden(stats.solvedWordKeys || []);
}

export function getActiveTreeState(stats: GameStats): GardenTreeState {
  const garden = getGardenState(stats);
  return garden.trees.find(t => t.id === garden.activeTreeId) || garden.trees[0];
}

export function plantNewSeed(stats: GameStats): GameStats {
  const garden = getGardenState(stats);
  const active = garden.trees.find(t => t.id === garden.activeTreeId) || garden.trees[0];
  const bloomed = countBloomedPapers(active.solvedWordKeys);
  const harvestReady = isHarvestReady(countSolvedWords(active.solvedWordKeys));
  if (
    !isCelestialComplete(bloomed) &&
    active.status !== 'complete' &&
    active.status !== 'harvested' &&
    !harvestReady
  ) {
    return stats;
  }

  const nextId = makeTreeId(garden.trees.length + 1);
  if (garden.trees.some(t => t.id === nextId)) {
    return stats;
  }

  const now = new Date().toISOString();
  const newTree: GardenTreeState = {
    ...treeFromKeys(nextId, []),
    plantedAt: now,
    status: 'planted',
  };
  const retiredStatus: GardenTreeState['status'] =
    active.status === 'harvested' ? 'harvested' : 'complete';

  const updatedGarden: GardenState = {
    activeTreeId: nextId,
    trees: [
      ...garden.trees.map(tree =>
        tree.id === active.id ? { ...tree, status: retiredStatus } : tree
      ),
      newTree,
    ],
  };

  const newStats: GameStats = {
    ...stats,
    garden: updatedGarden,
  };
  saveGameStats(newStats);
  return newStats;
}

/** Harvest ripe fruit at stage 7: retire the tree, keep nuts, plant a fresh seed. */
export function harvestActiveTree(stats: GameStats): GameStats {
  const garden = getGardenState(stats);
  const active = garden.trees.find(t => t.id === garden.activeTreeId) || garden.trees[0];
  if (active.status === 'harvested') return stats;

  const solvedCount = countSolvedWords(active.solvedWordKeys);
  if (!isHarvestReady(solvedCount) && active.status !== 'complete') {
    return stats;
  }

  const progress = calculateTreeProgressFromGarden(
    countBloomedPapers(active.solvedWordKeys),
    solvedCount
  );
  const now = new Date().toISOString();
  const nextId = makeTreeId(garden.trees.length + 1);
  if (garden.trees.some(t => t.id === nextId)) {
    return stats;
  }

  const harvestedTree: GardenTreeState = sanitizeTreeTimestamps({
    ...active,
    status: 'harvested',
    plantedAt: active.plantedAt,
    firstWordSolvedAt: active.firstWordSolvedAt || active.plantedAt,
    harvestedAt: now,
    nutsHarvested: Math.max(1, progress.nutsCount || 1),
  });

  const newTree: GardenTreeState = {
    ...treeFromKeys(nextId, []),
    plantedAt: now,
    status: 'planted',
  };

  const updatedGarden: GardenState = {
    activeTreeId: nextId,
    trees: [
      ...garden.trees.map(tree => (tree.id === active.id ? harvestedTree : tree)),
      newTree,
    ],
  };

  const newStats: GameStats = {
    ...stats,
    garden: updatedGarden,
  };
  saveGameStats(newStats);
  return newStats;
}

export function getHarvestedTrees(stats: GameStats): GardenTreeState[] {
  return getGardenState(stats).trees.filter(t => t.status === 'harvested');
}

function isWordKeyVerifiedWon(wordKey: string): boolean {
  const [levelStr, wordStr] = wordKey.split('-');
  const level = Number(levelStr);
  const wordIdx = Number(wordStr);
  if (!Number.isFinite(level) || !Number.isFinite(wordIdx) || level < 1 || wordIdx < 1) {
    return false;
  }
  const saved = loadWordGameState(level, wordIdx);
  return saved?.gameStatus === 'WON';
}

function reconcileGardenWithSolvedKeys(garden: GardenState, verifiedKeys: string[]): GardenState {
  if (!isSequentialGarden(garden)) {
    return createDefaultGarden(verifiedKeys);
  }

  const trees = garden.trees.map(tree => {
    const treeSolved = tree.solvedWordKeys.filter(key => verifiedKeys.includes(key));
    return treeFromKeys(tree.id, treeSolved, tree);
  });

  const activeId =
    trees.find(t => t.id === garden.activeTreeId)?.id ||
    trees.find(t => t.status === 'planted')?.id ||
    trees[trees.length - 1].id;

  return { activeTreeId: activeId, trees };
}

function reconcileStats(stats: GameStats): GameStats {
  const verifiedKeys = stats.solvedWordKeys.filter(isWordKeyVerifiedWon);
  const garden = reconcileGardenWithSolvedKeys(getGardenState(stats), verifiedKeys);

  const wins = verifiedKeys.length;
  const played = Math.max(stats.played, wins);

  return {
    ...stats,
    played,
    wins,
    solvedWordKeys: verifiedKeys,
    garden,
  };
}

export function loadGameStats(): GameStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) {
      const fresh = { ...DEFAULT_STATS, garden: createDefaultGarden() };
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const garden = migrateGarden(parsed);
    const reconciled = reconcileStats({
      ...DEFAULT_STATS,
      ...parsed,
      guessDistribution: {
        ...DEFAULT_STATS.guessDistribution,
        ...(parsed.guessDistribution || {}),
      },
      unlockedDiscoveryIds: Array.isArray(parsed.unlockedDiscoveryIds)
        ? parsed.unlockedDiscoveryIds
        : [],
      solvedWordKeys: Array.isArray(parsed.solvedWordKeys)
        ? parsed.solvedWordKeys
        : [],
      completedLevels: Array.isArray(parsed.completedLevels)
        ? parsed.completedLevels
        : [],
      currentLevel: typeof parsed.currentLevel === 'number' && parsed.currentLevel >= 1
        ? parsed.currentLevel
        : 1,
      currentWordIndex: typeof parsed.currentWordIndex === 'number' && parsed.currentWordIndex >= 0
        ? parsed.currentWordIndex
        : 0,
      garden,
    });
    // Persist sanitized harvest clocks so "Lived 1 minute" doesn't stick around.
    try {
      const before = JSON.stringify(parsed.garden ?? null);
      const after = JSON.stringify(reconciled.garden ?? null);
      if (before !== after) saveGameStats(reconciled);
    } catch {
      /* ignore */
    }
    return reconciled;
  } catch {
    return { ...DEFAULT_STATS, garden: createDefaultGarden() };
  }
}

export function saveGameStats(stats: GameStats): void {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats to localStorage', e);
  }
}

export function recordWordResult(
  levelNumber: number,
  wordIndex: number,
  isWon: boolean,
  guessCount: number,
  discoveryId: string
): {
  stats: GameStats;
  paperJustBloomed: boolean;
  stageJustAdvanced: boolean;
  treeJustCompleted: boolean;
  newStageIndex?: number;
} {
  const current = loadGameStats();
  const wordKey = `${levelNumber}-${wordIndex}`;
  const alreadySolved = current.solvedWordKeys.includes(wordKey);
  let garden = getGardenState(current);
  const activeTree = garden.trees.find(t => t.id === garden.activeTreeId) || garden.trees[0];
  const bloomedBefore = countBloomedPapers(activeTree.solvedWordKeys);
  const solvedBefore = countSolvedWords(activeTree.solvedWordKeys);
  const stageBefore = calculateTreeProgressFromGarden(bloomedBefore, solvedBefore).currentStageIndex;

  const played = current.played + 1;
  const wins = isWon && !alreadySolved ? current.wins + 1 : current.wins;

  let currentStreak = current.currentStreak;
  if (isWon) {
    currentStreak += 1;
  } else {
    currentStreak = 0;
  }
  const maxStreak = Math.max(current.maxStreak, currentStreak);

  const guessDistribution = { ...current.guessDistribution };
  if (isWon && guessCount >= 1 && guessCount <= 6 && !alreadySolved) {
    guessDistribution[guessCount] = (guessDistribution[guessCount] || 0) + 1;
  }

  const unlockedDiscoveryIds = [...current.unlockedDiscoveryIds];
  if (isWon && !unlockedDiscoveryIds.includes(discoveryId)) {
    unlockedDiscoveryIds.push(discoveryId);
  }

  const solvedWordKeys = [...current.solvedWordKeys];
  if (isWon && !solvedWordKeys.includes(wordKey)) {
    solvedWordKeys.push(wordKey);
  }

  const completedLevels = [...current.completedLevels];
  const allLevelWordsSolved = Array.from({ length: WORDS_PER_LEVEL }, (_, i) => `${levelNumber}-${i + 1}`)
    .every(key => solvedWordKeys.includes(key));

  if (allLevelWordsSolved && !completedLevels.includes(levelNumber)) {
    completedLevels.push(levelNumber);
  }

  let nextLevel = current.currentLevel;
  let nextWordIdx = current.currentWordIndex;

  if (isWon && levelNumber === current.currentLevel && (wordIndex - 1) === current.currentWordIndex) {
    // Prefer staying inside this paper; wrap to earlier words, then other papers.
    const fromGlobal = (levelNumber - 1) * WORDS_PER_LEVEL + (wordIndex - 1);
    const nextGlobal = findNextUnsolvedPreferringPaper(solvedWordKeys, fromGlobal);
    const nextDiscovery = getDiscoveryByGlobalIndex(nextGlobal);
    nextLevel = nextDiscovery.levelNumber;
    nextWordIdx = nextDiscovery.wordIndex - 1;
  }

  if (isWon && activeTree.status === 'planted' && !activeTree.solvedWordKeys.includes(wordKey)) {
    const treeKeys = [...activeTree.solvedWordKeys, wordKey];
    const now = new Date().toISOString();
    const isFirstWordOnTree = activeTree.solvedWordKeys.length === 0;
    garden = {
      ...garden,
      trees: garden.trees.map(tree =>
        tree.id === activeTree.id
          ? {
              ...treeFromKeys(tree.id, treeKeys, tree),
              plantedAt: tree.plantedAt || now,
              firstWordSolvedAt: tree.firstWordSolvedAt || (isFirstWordOnTree ? now : tree.firstWordSolvedAt),
            }
          : tree
      ),
    };
  }

  const treeAfter = garden.trees.find(t => t.id === garden.activeTreeId) || garden.trees[0];
  const bloomedAfter = countBloomedPapers(treeAfter.solvedWordKeys);
  const solvedAfter = countSolvedWords(treeAfter.solvedWordKeys);
  const stageAfter = calculateTreeProgressFromGarden(bloomedAfter, solvedAfter).currentStageIndex;
  const stageJustAdvanced = isWon && stageAfter > stageBefore;
  const treeJustCompleted = isWon && !isCelestialComplete(bloomedBefore) && isCelestialComplete(bloomedAfter);

  const newStats: GameStats = {
    played,
    wins,
    currentStreak,
    maxStreak,
    guessDistribution,
    unlockedDiscoveryIds,
    solvedWordKeys,
    completedLevels,
    currentLevel: nextLevel,
    currentWordIndex: nextWordIdx,
    garden,
  };

  saveGameStats(newStats);

  const paperJustBloomed = isWon && bloomedAfter > bloomedBefore;

  return {
    stats: newStats,
    paperJustBloomed,
    stageJustAdvanced,
    treeJustCompleted,
    newStageIndex: stageJustAdvanced ? stageAfter : undefined,
  };
}

export function loadWordGameState(levelNumber: number, wordIndex: number): StoredWordGame | null {
  try {
    const raw = localStorage.getItem(`${WORD_GAME_KEY_PREFIX}${levelNumber}_${wordIndex}`);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveWordGameState(levelNumber: number, wordIndex: number, state: StoredWordGame): void {
  try {
    localStorage.setItem(`${WORD_GAME_KEY_PREFIX}${levelNumber}_${wordIndex}`, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save word game state', e);
  }
}

const GROVE_STORY_SEEN_KEY = 'hazel_wordle_grove_story_seen';

export function hasSeenGroveStory(): boolean {
  try {
    return localStorage.getItem(GROVE_STORY_SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markGroveStorySeen(): void {
  try {
    localStorage.setItem(GROVE_STORY_SEEN_KEY, 'true');
  } catch (e) {
    console.error('Failed to save grove story seen flag', e);
  }
}

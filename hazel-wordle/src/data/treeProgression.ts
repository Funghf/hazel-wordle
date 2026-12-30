import { TreeStage, TreeProgress } from '../types';
import { WORDS_PER_CHAPTER } from './discoveries';

/** Words solved to advance one visible growth step within a stage. */
export const WORDS_PER_GROWTH_STEP = 5;

/** Growth steps that make up one plant lifecycle stage. */
export const STEPS_PER_PLANT_STAGE = 3;

/** Words solved to advance one plant lifecycle stage (seed → sprout → … → fruit). */
export const WORDS_PER_PLANT_STAGE = WORDS_PER_GROWTH_STEP * STEPS_PER_PLANT_STAGE;

/** @deprecated Kept for chapter-bloom helpers */
export const PAPERS_PER_STAGE = 6;

/** @deprecated Kept for legacy helpers */
export const WORDS_PER_STAGE = PAPERS_PER_STAGE * WORDS_PER_CHAPTER;

/**
 * Realistic plant lifecycle — 7 stages.
 * Every WORDS_PER_GROWTH_STEP words adds a visible growth step, and
 * STEPS_PER_PLANT_STAGE steps advance the stage.
 */
export const TREE_STAGES: TreeStage[] = [
  {
    id: 0,
    name: 'Seed',
    subtitle: 'Waiting in the soil',
    minWins: 0,
    emoji: '🌰',
    heightRange: '0 cm',
    description: 'A hazel seed rests underground — solve words to water it awake.',
  },
  {
    id: 1,
    name: 'Sprout',
    subtitle: 'Breaking through',
    minWins: 15,
    emoji: '🌱',
    heightRange: '3 cm',
    description: 'A pale stem pushes up with its first seed leaves.',
  },
  {
    id: 2,
    name: 'Seedling',
    subtitle: 'First true leaves',
    minWins: 30,
    emoji: '🌿',
    heightRange: '8 cm',
    description: 'True leaves unfold and the stem turns green.',
  },
  {
    id: 3,
    name: 'Growing',
    subtitle: 'Stem and branches',
    minWins: 45,
    emoji: '🍃',
    heightRange: '20 cm',
    description: 'The plant bush out with more leaves and height.',
  },
  {
    id: 4,
    name: 'In Bloom',
    subtitle: 'Flowers opening',
    minWins: 60,
    emoji: '🌼',
    heightRange: '35 cm',
    description: 'Golden catkins and tiny flower buds appear.',
  },
  {
    id: 5,
    name: 'Fruiting',
    subtitle: 'Nuts forming',
    minWins: 75,
    emoji: '🥜',
    heightRange: '50 cm',
    description: 'Green husks swell around young hazelnuts.',
  },
  {
    id: 6,
    name: 'Harvest',
    subtitle: 'Ripe hazelnuts',
    minWins: 90,
    emoji: '🌳',
    heightRange: '70+ cm',
    description: 'A mature hazel full of ripe nuts — harvest them when you are ready.',
  },
];

/** Words needed to unlock harvesting (Harvest stage). */
export const HARVEST_MIN_WORDS = TREE_STAGES[TREE_STAGES.length - 1].minWins;

export function isHarvestReady(solvedWordCount: number): boolean {
  return solvedWordCount >= HARVEST_MIN_WORDS;
}

export function calculateTreeProgressFromBloomedPapers(bloomedPapers: number): TreeProgress {
  return calculateTreeProgressFromGarden(bloomedPapers, bloomedPapers * WORDS_PER_CHAPTER);
}

/** Stage from solved words; a visible growth step every WORDS_PER_GROWTH_STEP words. */
export function calculateTreeProgressFromGarden(
  completedChapters: number,
  solvedWordCount: number
): TreeProgress {
  const maxStage = TREE_STAGES.length - 1;
  const currentStageIndex = Math.min(
    maxStage,
    Math.floor(solvedWordCount / WORDS_PER_PLANT_STAGE)
  );

  const currentStage = TREE_STAGES[currentStageIndex];
  const nextStage = TREE_STAGES[currentStageIndex + 1];
  const stageMinWords = currentStage.minWins;
  const nextStageMinWords = nextStage?.minWins ?? stageMinWords + WORDS_PER_PLANT_STAGE;

  let progressToNextStage = 100;
  let stageProgress = 1;
  if (nextStage) {
    const range = nextStageMinWords - stageMinWords;
    const completedInRange = Math.max(0, solvedWordCount - stageMinWords);
    stageProgress = range > 0 ? Math.min(1, completedInRange / range) : 1;
    progressToNextStage = Math.min(100, Math.round(stageProgress * 100));
  }

  // Growth step inside the stage: 3 steps per stage, one every 5 words.
  const wordsIntoStage = Math.max(0, solvedWordCount - stageMinWords);
  const isFinalStage = !nextStage;
  const stageStep = isFinalStage
    ? STEPS_PER_PLANT_STAGE
    : Math.min(
        STEPS_PER_PLANT_STAGE,
        Math.floor(wordsIntoStage / WORDS_PER_GROWTH_STEP) + 1
      );
  const stepProgress = isFinalStage
    ? 1
    : (wordsIntoStage % WORDS_PER_GROWTH_STEP) / WORDS_PER_GROWTH_STEP;

  const growthPoints = solvedWordCount * 42;
  const leavesCount = Math.max(0, Math.floor(solvedWordCount * 0.5));
  const nutsCount = Math.max(
    0,
    Math.floor(Math.max(0, solvedWordCount - TREE_STAGES[5].minWins) / 3)
  );
  const treeHeightMeters = +(solvedWordCount * 0.02).toFixed(2);

  return {
    stageStep,
    stepProgress,
    totalWins: completedChapters,
    growthPoints,
    currentStageIndex,
    leavesCount,
    nutsCount,
    treeHeightMeters,
    progressToNextStage,
    solvedWords: solvedWordCount,
    stageProgress,
  };
}

/** @deprecated Use calculateTreeProgressFromBloomedPapers */
export function calculateTreeProgress(totalWins: number): TreeProgress {
  return calculateTreeProgressFromBloomedPapers(totalWins);
}

/** @deprecated Per-tree scaling removed — one seed for the whole garden */
export function calculateTreeProgressForTree(wins: number, _wordsInTree: number): TreeProgress {
  return calculateTreeProgressFromBloomedPapers(wins);
}

export function wordsUntilNextStage(solvedWordCount: number): number {
  const progress = calculateTreeProgressFromGarden(
    Math.floor(solvedWordCount / WORDS_PER_CHAPTER),
    solvedWordCount
  );
  const nextStage = TREE_STAGES[progress.currentStageIndex + 1];
  if (!nextStage) return 0;
  return Math.max(0, nextStage.minWins - solvedWordCount);
}

export function papersUntilNextStage(bloomedPapers: number): number {
  const progress = calculateTreeProgressFromBloomedPapers(bloomedPapers);
  const nextStage = TREE_STAGES[progress.currentStageIndex + 1];
  if (!nextStage) return 0;
  return Math.max(0, nextStage.minWins - bloomedPapers);
}

export function papersInCurrentStage(bloomedPapers: number): number {
  const progress = calculateTreeProgressFromBloomedPapers(bloomedPapers);
  const currentStage = TREE_STAGES[progress.currentStageIndex];
  return bloomedPapers - currentStage.minWins;
}

const CHAPTERS_FOR_CELESTIAL = 30;

export const CELESTIAL_PAPERS = CHAPTERS_FOR_CELESTIAL;

export function isCelestialComplete(bloomedPapers: number): boolean {
  return bloomedPapers >= CHAPTERS_FOR_CELESTIAL;
}

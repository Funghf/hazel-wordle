export type TileStatus = 'empty' | 'tbd' | 'correct' | 'present' | 'absent';

export type GameStatus = 'IN_PROGRESS' | 'WON' | 'LOST';

export interface LetterEvaluation {
  letter: string;
  status: TileStatus;
}

export interface GuessRow {
  letters: string;
  evaluations: TileStatus[];
  isSubmitted: boolean;
}

export interface AcademicWritingTip {
  concept: string; // e.g., "Hedging & Scientific Epistemic Stance"
  explanation: string; // e.g., "Academic prose uses probabilistic verbs ('suggests', 'indicates') rather than absolute claims ('proves')."
  exemplarSentence: string; // Peer-reviewed example sentence featuring the target word
  styleTechnique: string; // "Attributive framing", "Methodological signposting", "Precision over hyperbole"
  collocations: string[]; // Common academic pairings e.g., ["empirical proof", "rigorous proof", "yield robust evidence"]
}

export interface Discovery {
  id: string;
  levelNumber: number; // e.g., 1, 2, 3, 4, 5...
  paperId?: string;
  paperIndex?: number; // 1 to PAPERS_PER_LEVEL within a level
  wordInPaperIndex?: number; // 1 to WORDS_PER_PAPER within a paper
  chapterIndex?: number; // 1 to CHAPTERS_PER_PAPER within a paper
  chapterTitle?: string; // e.g., "Two Standards of Truth"
  wordIndex: number; // 1 to WORDS_PER_LEVEL within a level
  globalIndex?: number;
  word: string; // 5-letter uppercase word
  title: string; // e.g., "Highly accurate protein structure prediction with AlphaFold"
  field: 'Quantum & Physics' | 'Biotechnology & Genomics' | 'Neuroscience & AI' | 'Astrophysics & Space' | 'Climate & Earth Systems' | 'Materials & Chemistry' | 'HCI & Computing' | 'Philosophy & Classics';
  journal: string; // e.g., "Nature (2021)", "ACM CHI (2024)", "PNAS (2018)"
  journalCategory: 'Nature' | 'ACM CHI' | 'PNAS' | 'Science' | 'Cell' | 'Physical Review' | 'Springer' | 'Journal';
  authors?: string;
  doi: string;
  openAccessUrl: string;
  institution: string; // e.g., "DeepMind & EMBL-EBI"
  year: number;
  breakthroughSummary: string; // Accessible high-impact 2-3 sentence overview
  keyTakeaway: string; // What this changes for humanity
  academicWriting: AcademicWritingTip;
  difficulty: 'Super Easy Starter' | 'Easy Starter' | 'Core Academic' | 'Advanced Frontier' | 'Advanced Scholarly' | 'Specialist';
  clueHint?: string; // Subtle academic clue if user gets stuck
}

export interface TreeStage {
  id: number;
  name: string;
  subtitle: string;
  minWins: number;
  emoji: string;
  heightRange: string;
  description: string;
}

export interface TreeProgress {
  totalWins: number;
  growthPoints: number;
  currentStageIndex: number;
  leavesCount: number;
  nutsCount: number;
  treeHeightMeters: number;
  progressToNextStage: number; // 0 to 100
  /** Words solved in the active garden (drives micro-growth visuals). */
  solvedWords: number;
  /** 0–1 progress within the current stage, across all of its growth steps. */
  stageProgress: number;
  /** Growth step within the current stage, 1-based (3 steps make one stage). */
  stageStep: number;
  /** 0–1 progress within the current growth step. */
  stepProgress: number;
}

export interface GameStats {
  played: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: { [key: number]: number }; // 1 to 6
  unlockedDiscoveryIds: string[];
  solvedWordKeys: string[]; // Key format: "levelNum-wordIdx" e.g., "1-1", "1-2"
  completedLevels: number[]; // e.g. [1, 2]
  currentLevel: number; // 1-based (Level 1, 2, 3...)
  currentWordIndex: number; // 0-based index within level (0..WORDS_PER_LEVEL-1)
  garden?: GardenState;
}

export type GardenTreeStatus = 'planted' | 'complete' | 'harvested';

export interface GardenTreeState {
  id: string;
  status: GardenTreeStatus;
  solvedWordKeys: string[];
  wins: number;
  /** ISO timestamp when this seed was planted. */
  plantedAt?: string;
  /** ISO timestamp of the first word solved on this seed (growth clock start). */
  firstWordSolvedAt?: string;
  /** ISO timestamp when fruits were harvested and the tree was retired. */
  harvestedAt?: string;
  /** Nuts collected at harvest time. */
  nutsHarvested?: number;
}

export interface GardenState {
  activeTreeId: string;
  trees: GardenTreeState[];
}

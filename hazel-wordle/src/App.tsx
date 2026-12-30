import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { WordleBoard } from './components/WordleBoard';
import { Keyboard } from './components/Keyboard';
import { HazelGardenModal } from './components/HazelGardenModal';
import { DiscoveryModal } from './components/DiscoveryModal';
import { StatsModal } from './components/StatsModal';
import { LibraryModal } from './components/LibraryModal';
import { WritingLabModal } from './components/WritingLabModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { CelebrationModal } from './components/CelebrationModal';
import { AcademicStudyModal } from './components/AcademicStudyModal';
import { HarvestMemoryModal } from './components/HarvestMemoryModal';

import { 
  TileStatus, 
  GameStatus, 
  GuessRow, 
  Discovery, 
  GameStats,
  GardenTreeState,
} from './types';
import { 
  evaluateGuess, 
  getDiscoveryByGlobalIndex,
  findNextUnsolvedPreferringPaper,
  getStatsCursorGlobalIndex,
} from './utils/wordle';
import { 
  loadGameStats, 
  recordWordResult, 
  loadWordGameState, 
  saveWordGameState,
  saveGameStats,
  getGardenState,
  getActiveTreeState,
  plantNewSeed,
  harvestActiveTree,
} from './utils/storage';
import { calculateTreeProgressFromGarden, isHarvestReady } from './data/treeProgression';
import { isValidWord } from './data/words';
import { SCIENTIFIC_DISCOVERIES, WORDS_PER_LEVEL, TOTAL_WORDS } from './data/discoveries';
import { countBloomedPapers, countSolvedWords } from './utils/gardenProgress';
import { getPaperHintSentence } from './utils/paperExcerpts';
import { isRepublicDiscovery, isRepublicUnlocked } from './utils/republicUnlock';
import { sounds } from './utils/audio';
import { 
  Sparkles, 
  AlertCircle, 
  Info, 
  RotateCcw, 
  ArrowRight, 
  Sprout, 
  BookOpen,
  GraduationCap
} from 'lucide-react';

const EMPTY_ROWS: GuessRow[] = Array.from({ length: 6 }).map(() => ({
  letters: '',
  evaluations: Array(5).fill('empty'),
  isSubmitted: false
}));

export default function App() {
  // User Stats & Unlocked Papers
  const [stats, setStats] = useState<GameStats>(() => loadGameStats());
  
  // Current Active Global Word Index
  const [activeWordIndex, setActiveWordIndex] = useState<number>(() => {
    const loaded = loadGameStats();
    const l = loaded.currentLevel || 1;
    const w = loaded.currentWordIndex || 0;
    const globalIdx = (l - 1) * WORDS_PER_LEVEL + w;
    const safe = Math.max(0, Math.min(TOTAL_WORDS - 1, globalIdx));
    const discovery = getDiscoveryByGlobalIndex(safe);
    if (isRepublicDiscovery(discovery) && !isRepublicUnlocked()) {
      return 0;
    }
    return safe;
  });

  const [currentDiscovery, setCurrentDiscovery] = useState<Discovery>(() => 
    getDiscoveryByGlobalIndex(activeWordIndex)
  );
  
  // Game Board States
  const [rows, setRows] = useState<GuessRow[]>(EMPTY_ROWS);
  const [currentRowIndex, setCurrentRowIndex] = useState<number>(0);
  const [currentGuess, setCurrentGuess] = useState<string>('');
  const [gameStatus, setGameStatus] = useState<GameStatus>('IN_PROGRESS');
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type?: 'info' | 'error' | 'success' } | null>(null);

  const [isGroveOpen, setIsGroveOpen] = useState<boolean>(false);

  // Modal Visibility States
  const [isCelebrationOpen, setIsCelebrationOpen] = useState<boolean>(false);
  const [stageJustAdvanced, setStageJustAdvanced] = useState<boolean>(false);
  const [paperJustBloomed, setPaperJustBloomed] = useState<boolean>(false);
  const [treeJustCompleted, setTreeJustCompleted] = useState<boolean>(false);
  const [isAcademicStudyOpen, setIsAcademicStudyOpen] = useState<boolean>(false);
  const [isDiscoveryOpen, setIsDiscoveryOpen] = useState<boolean>(false);
  const [inspectedDiscovery, setInspectedDiscovery] = useState<Discovery | null>(null);
  const [isStatsOpen, setIsStatsOpen] = useState<boolean>(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);
  const [libraryFocusDiscoveryId, setLibraryFocusDiscoveryId] = useState<string | null>(null);
  const [isWritingLabOpen, setIsWritingLabOpen] = useState<boolean>(false);
  const [writingLabTargetWord, setWritingLabTargetWord] = useState<string>('');
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [memoryTree, setMemoryTree] = useState<GardenTreeState | null>(null);

  const targetWord = currentDiscovery.word.toUpperCase();
  const isCompleted = gameStatus === 'WON' || gameStatus === 'LOST';
  const isWon = gameStatus === 'WON';
  const currentWordKey = `${currentDiscovery.levelNumber}-${currentDiscovery.wordIndex}`;
  const isWordAlreadySolved = stats.solvedWordKeys.includes(currentWordKey);

  const garden = useMemo(() => getGardenState(stats), [stats]);
  const activeTree = useMemo(() => getActiveTreeState(stats), [stats]);
  const canHarvest =
    activeTree.status === 'planted' &&
    isHarvestReady(countSolvedWords(activeTree.solvedWordKeys));
  const bloomedPaperCount = useMemo(
    () => countBloomedPapers(activeTree.solvedWordKeys),
    [activeTree.solvedWordKeys]
  );
  const solvedWordCount = useMemo(
    () => countSolvedWords(activeTree.solvedWordKeys),
    [activeTree.solvedWordKeys]
  );

  const treeProgress = useMemo(
    () => calculateTreeProgressFromGarden(bloomedPaperCount, solvedWordCount),
    [bloomedPaperCount, solvedWordCount]
  );

  // Compute keyboard key statuses based on all submitted rows
  const letterStatuses = useMemo(() => {
    const statuses: { [key: string]: TileStatus } = {};
    for (const row of rows) {
      if (!row.isSubmitted) continue;
      const letters = row.letters.split('');
      row.evaluations.forEach((status, idx) => {
        const letter = letters[idx];
        const current = statuses[letter];
        if (status === 'correct') {
          statuses[letter] = 'correct';
        } else if (status === 'present' && current !== 'correct') {
          statuses[letter] = 'present';
        } else if (status === 'absent' && !current) {
          statuses[letter] = 'absent';
        }
      });
    }
    return statuses;
  }, [rows]);

  // Show temporary toast helper
  const showToast = useCallback((text: string, type: 'info' | 'error' | 'success' = 'info', duration = 2400) => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(prev => prev?.text === text ? null : prev);
    }, duration);
  }, []);

  // Load or initialize game for a global word index
  const getFreshStartForWord = useCallback((discovery: Discovery, solvedKeys: string[]) => {
    const wordKey = `${discovery.levelNumber}-${discovery.wordIndex}`;
    if (solvedKeys.includes(wordKey)) return true;
    const savedState = loadWordGameState(discovery.levelNumber, discovery.wordIndex);
    return savedState?.gameStatus === 'LOST' || savedState?.gameStatus === 'WON';
  }, []);

  const loadGameForGlobalIndex = useCallback((globalIdx: number, options?: { freshStart?: boolean }) => {
    const safeIdx = Math.max(0, Math.min(TOTAL_WORDS - 1, globalIdx));
    const discovery = getDiscoveryByGlobalIndex(safeIdx);
    const word = discovery.word.toUpperCase();
    setCurrentDiscovery(discovery);
    setActiveWordIndex(safeIdx);

    if (options?.freshStart) {
      setRows(EMPTY_ROWS);
      setCurrentRowIndex(0);
      setCurrentGuess('');
      setGameStatus('IN_PROGRESS');
      saveWordGameState(discovery.levelNumber, discovery.wordIndex, {
        levelNumber: discovery.levelNumber,
        wordIndex: discovery.wordIndex,
        word,
        rows: EMPTY_ROWS,
        gameStatus: 'IN_PROGRESS',
        isCompleted: false,
      });
      return;
    }

    const savedState = loadWordGameState(discovery.levelNumber, discovery.wordIndex);
    if (savedState && savedState.word === discovery.word) {
      setRows(savedState.rows);
      setGameStatus(savedState.gameStatus);
      const firstUnsubmitted = savedState.rows.findIndex(r => !r.isSubmitted);
      setCurrentRowIndex(firstUnsubmitted === -1 ? 6 : firstUnsubmitted);
      setCurrentGuess('');
    } else {
      setRows(EMPTY_ROWS);
      setCurrentRowIndex(0);
      setCurrentGuess('');
      setGameStatus('IN_PROGRESS');
    }
  }, []);

  // Initial load only — failed/solved words open on a fresh board
  useEffect(() => {
    const loaded = loadGameStats();
    const idx = getStatsCursorGlobalIndex(loaded);
    const discovery = getDiscoveryByGlobalIndex(idx);
    loadGameForGlobalIndex(idx, {
      freshStart: getFreshStartForWord(discovery, loaded.solvedWordKeys),
    });
  }, [loadGameForGlobalIndex, getFreshStartForWord]);

  // Handle letter typing
  const handleKeyPress = useCallback((key: string) => {
    if (isCompleted || currentRowIndex >= 6 || isGroveOpen) return;
    if (currentGuess.length < 5) {
      setCurrentGuess(prev => prev + key.toUpperCase());
    }
  }, [isCompleted, currentRowIndex, currentGuess, isGroveOpen]);

  // Handle backspace / clear
  const handleDelete = useCallback(() => {
    if (isCompleted || isGroveOpen) return;
    setCurrentGuess(prev => prev.slice(0, -1));
  }, [isCompleted, isGroveOpen]);

  // Handle guess submission
  const handleEnter = useCallback(() => {
    if (isCompleted || currentRowIndex >= 6 || isGroveOpen) return;

    if (currentGuess.length < 5) {
      setIsShaking(true);
      showToast('Not enough letters', 'error');
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    if (!isValidWord(currentGuess)) {
      setIsShaking(true);
      showToast('Not a word', 'error');
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    // Evaluate current guess
    const evaluations = evaluateGuess(currentGuess, targetWord);
    const updatedRows = [...rows];
    updatedRows[currentRowIndex] = {
      letters: currentGuess,
      evaluations,
      isSubmitted: true
    };

    setRows(updatedRows);
    setCurrentGuess('');

    const isGuessCorrect = currentGuess === targetWord;
    const isLastRow = currentRowIndex === 5;

    // Staggered reveal sounds for tiles
    evaluations.forEach((evalStatus, colIdx) => {
      setTimeout(() => {
        sounds.playTileFlip(colIdx, evalStatus === 'correct');
      }, colIdx * 150);
    });

    if (isGuessCorrect) {
      setTimeout(() => {
        sounds.playCorrect();
        sounds.playTreeGrowth();
      }, 5 * 150 + 100);

      setGameStatus('WON');
      saveWordGameState(currentDiscovery.levelNumber, currentDiscovery.wordIndex, {
        levelNumber: currentDiscovery.levelNumber,
        wordIndex: currentDiscovery.wordIndex,
        word: targetWord,
        rows: updatedRows,
        gameStatus: 'WON',
        isCompleted: true
      });

      const {
        stats: updatedStats,
        paperJustBloomed: didBloomPaper,
        stageJustAdvanced: didAdvanceStage,
        treeJustCompleted: didCompleteTree,
      } = recordWordResult(
        currentDiscovery.levelNumber,
        currentDiscovery.wordIndex,
        true,
        currentRowIndex + 1,
        currentDiscovery.id
      );
      setStats(updatedStats);
      setStageJustAdvanced(didAdvanceStage);
      setPaperJustBloomed(didBloomPaper);
      setTreeJustCompleted(didCompleteTree);

      showToast(`Word #${activeWordIndex + 1} solved! 🌱`, 'success', 2800);
      
      setTimeout(() => {
        setIsCelebrationOpen(true);
      }, 700);
    } else if (isLastRow) {
      setGameStatus('LOST');
      const { stats: updatedStats } = recordWordResult(
        currentDiscovery.levelNumber,
        currentDiscovery.wordIndex,
        false,
        6,
        currentDiscovery.id
      );
      setStats(updatedStats);
      saveWordGameState(currentDiscovery.levelNumber, currentDiscovery.wordIndex, {
        levelNumber: currentDiscovery.levelNumber,
        wordIndex: currentDiscovery.wordIndex,
        word: targetWord,
        rows: updatedRows,
        gameStatus: 'LOST',
        isCompleted: true
      });
      showToast('Out of guesses — 30s study room', 'error', 3000);
      setTimeout(() => {
        setIsAcademicStudyOpen(true);
      }, 700);
    } else {
      setCurrentRowIndex(prev => prev + 1);
      saveWordGameState(currentDiscovery.levelNumber, currentDiscovery.wordIndex, {
        levelNumber: currentDiscovery.levelNumber,
        wordIndex: currentDiscovery.wordIndex,
        word: targetWord,
        rows: updatedRows,
        gameStatus: 'IN_PROGRESS',
        isCompleted: false
      });
    }
  }, [
    isCompleted, 
    currentRowIndex, 
    currentGuess, 
    targetWord, 
    rows, 
    currentDiscovery, 
    activeWordIndex,
    isGroveOpen,
    showToast
  ]);

  // Physical Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        isDiscoveryOpen || 
        isStatsOpen || 
        isLibraryOpen || 
        isWritingLabOpen || 
        isHelpOpen || 
        isGroveOpen ||
        isCelebrationOpen ||
        isAcademicStudyOpen ||
        isGroveOpen
      ) {
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        handleEnter();
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        sounds.playDelete();
        handleDelete();
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        sounds.playKeyPress();
        handleKeyPress(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleEnter, 
    handleDelete, 
    handleKeyPress, 
    isDiscoveryOpen, 
    isStatsOpen, 
    isLibraryOpen, 
    isWritingLabOpen, 
    isHelpOpen,
    isGroveOpen,
    isCelebrationOpen,
    isAcademicStudyOpen,
    isGroveOpen
  ]);

  // Advance to the next unsolved word — stay in the current paper first
  const handleNextWord = (options?: { skipFailed?: boolean }) => {
    sounds.playClick();
    setIsCelebrationOpen(false);
    setIsAcademicStudyOpen(false);
    setIsDiscoveryOpen(false);
    setInspectedDiscovery(null);
    setStageJustAdvanced(false);
    setPaperJustBloomed(false);
    setTreeJustCompleted(false);

    // From the active word: next unsolved in this paper (wraps to earlier
    // words in the paper), then other papers only when this one is done.
    const nextIdx = findNextUnsolvedPreferringPaper(stats.solvedWordKeys, activeWordIndex);
    const nextDiscovery = getDiscoveryByGlobalIndex(nextIdx);

    loadGameForGlobalIndex(nextIdx, { freshStart: true });

    const syncedStats: GameStats = {
      ...stats,
      currentLevel: nextDiscovery.levelNumber,
      currentWordIndex: nextDiscovery.wordIndex - 1,
    };
    setStats(syncedStats);
    saveGameStats(syncedStats);

    setIsGroveOpen(false);
  };

  const handlePlantNewSeed = () => {
    sounds.playTreeGrowth();
    const updatedStats = plantNewSeed(stats);
    setStats(updatedStats);
    setTreeJustCompleted(false);
    setStageJustAdvanced(false);
    setPaperJustBloomed(false);
    setIsCelebrationOpen(false);
    setIsGroveOpen(true);
    showToast('New seed planted 🌰', 'success', 2800);
  };

  const handleHarvestTree = () => {
    sounds.playTreeGrowth();
    const beforeId = getActiveTreeState(stats).id;
    const updatedStats = harvestActiveTree(stats);
    setStats(updatedStats);
    setTreeJustCompleted(false);
    setStageJustAdvanced(false);
    setPaperJustBloomed(false);
    setIsCelebrationOpen(false);
    setIsGroveOpen(false);
    const harvested = updatedStats.garden?.trees.find(
      t => t.id === beforeId && t.status === 'harvested'
    );
    if (harvested) setMemoryTree(harvested);
    showToast('Fruits harvested — the tree rests 🍂', 'success', 3200);
  };

  const shouldFreshStartWord = (discovery: Discovery) =>
    getFreshStartForWord(discovery, stats.solvedWordKeys);

  // Jump to specific word from Garden list
  const handleSelectWord = (globalIdx: number) => {
    const discovery = getDiscoveryByGlobalIndex(globalIdx);
    if (isRepublicDiscovery(discovery) && !isRepublicUnlocked()) return;
    sounds.playClick();
    const freshStart = shouldFreshStartWord(discovery);
    loadGameForGlobalIndex(globalIdx, { freshStart });
    const syncedStats: GameStats = {
      ...stats,
      currentLevel: discovery.levelNumber,
      currentWordIndex: discovery.wordIndex - 1,
    };
    setStats(syncedStats);
    saveGameStats(syncedStats);
    if (freshStart) {
      setIsAcademicStudyOpen(false);
    }
    setIsGroveOpen(false);
  };

  // Play word directly from library shelf
  const handlePlayWordFromShelf = (discovery: Discovery) => {
    if (isRepublicDiscovery(discovery) && !isRepublicUnlocked()) return;
    sounds.playClick();
    const idx = (discovery.levelNumber - 1) * WORDS_PER_LEVEL + (discovery.wordIndex - 1);
    const freshStart = shouldFreshStartWord(discovery);
    loadGameForGlobalIndex(idx, { freshStart });
    const syncedStats: GameStats = {
      ...stats,
      currentLevel: discovery.levelNumber,
      currentWordIndex: discovery.wordIndex - 1,
    };
    setStats(syncedStats);
    saveGameStats(syncedStats);
    if (freshStart) {
      setIsAcademicStudyOpen(false);
    }
    setIsGroveOpen(false);
  };

  // Reset/Retry current word with clean board
  const handleRetryCurrentWord = () => {
    sounds.playClick();
    setIsAcademicStudyOpen(false);
    setRows(EMPTY_ROWS);
    setCurrentRowIndex(0);
    setCurrentGuess('');
    setGameStatus('IN_PROGRESS');
    saveWordGameState(currentDiscovery.levelNumber, currentDiscovery.wordIndex, {
      levelNumber: currentDiscovery.levelNumber,
      wordIndex: currentDiscovery.wordIndex,
      word: targetWord,
      rows: EMPTY_ROWS,
      gameStatus: 'IN_PROGRESS',
      isCompleted: false
    });
    showToast('Fresh board — try again!', 'success', 2800);
  };

  // Inspect only after the word is solved — never spoil unsolved keywords
  const handleInspectDiscovery = (discovery: Discovery) => {
    const wordKey = `${discovery.levelNumber}-${discovery.wordIndex}`;
    if (!stats.solvedWordKeys.includes(wordKey) && !stats.unlockedDiscoveryIds.includes(discovery.id)) {
      return;
    }
    sounds.playClick();
    setInspectedDiscovery(discovery);
    setIsDiscoveryOpen(true);
  };

  // Grove book / solved chip → science shelf, scrolled to that word
  const handleOpenShelfAtDiscovery = (discovery: Discovery) => {
    const wordKey = `${discovery.levelNumber}-${discovery.wordIndex}`;
    if (!stats.solvedWordKeys.includes(wordKey) && !stats.unlockedDiscoveryIds.includes(discovery.id)) {
      return;
    }
    sounds.playClick();
    setIsGroveOpen(false);
    setLibraryFocusDiscoveryId(discovery.id);
    setIsLibraryOpen(true);
  };

  // Open Writing Lab for specific word
  const handleOpenWritingLabForWord = (word?: string) => {
    sounds.playClick();
    const candidate = word || currentDiscovery.word;
    const key = `${currentDiscovery.levelNumber}-${currentDiscovery.wordIndex}`;
    const allowed =
      !!word ||
      stats.solvedWordKeys.includes(key) ||
      gameStatus === 'WON';
    setWritingLabTargetWord(allowed ? candidate : '');
    setIsWritingLabOpen(true);
  };

  // Show a paper sentence with this word blanked out
  const handleShowHint = () => {
    sounds.playHintChime();
    const paperHint = getPaperHintSentence(currentDiscovery);
    if (paperHint) {
      const duration = Math.min(12000, Math.max(7000, paperHint.length * 45));
      showToast(`Hint: ${paperHint}`, 'info', duration);
    } else {
      showToast(`Field: ${currentDiscovery.field} · Published in ${currentDiscovery.journal}`, 'info', 4000);
    }
  };

  return (
    <div className="h-screen h-[100dvh] max-h-[100dvh] w-full bg-slate-50/50 dark:bg-black text-slate-900 dark:text-slate-100 flex flex-col font-circular antialiased selection:bg-emerald-100 selection:text-emerald-900 dark:selection:bg-emerald-900 dark:selection:text-emerald-100 overflow-hidden">
      
      {/* App Header */}
      <Header
        treeProgress={treeProgress}
        totalWordsBloomed={bloomedPaperCount}
        onOpenGrove={() => setIsGroveOpen(true)}
        onOpenStats={() => setIsStatsOpen(true)}
        onOpenLibrary={() => {
          setLibraryFocusDiscoveryId(null);
          setIsLibraryOpen(true);
        }}
        onShowHint={handleShowHint}
        unlockedCount={stats.unlockedDiscoveryIds.length}
      />

      {/* Main play area — full width; grove opens as popup */}
      <div className="flex-1 min-h-0 max-w-xl w-full mx-auto p-2 sm:p-3 lg:p-4 flex flex-col overflow-hidden">
        <div className="h-full min-h-0 flex flex-col w-full relative overflow-hidden">
          
          {/* Toast overlays the board — never shifts layout */}
          {toastMessage && (
            <div
              id="app-toast-message"
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute inset-x-0 top-0 z-50 px-1 sm:px-0"
            >
              <div
                className={`
                  w-full px-3 py-2 sm:px-3.5 rounded-2xl text-xs sm:text-sm font-bold shadow-2xl
                  animate-in fade-in slide-in-from-top-2 border flex items-start gap-2
                  ${toastMessage.type === 'error'
                    ? 'bg-rose-950 text-white border-rose-800'
                    : toastMessage.type === 'success'
                    ? 'bg-emerald-900 text-white border-emerald-700'
                    : 'bg-slate-900 text-white border-slate-700'}
                `}
              >
                {toastMessage.type === 'success' && (
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                {toastMessage.type === 'error' && (
                  <AlertCircle className="w-3.5 h-3.5 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                {toastMessage.type === 'info' && (
                  <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1 leading-snug text-left font-semibold break-words">
                  {toastMessage.text}
                </span>
              </div>
            </div>
          )}

          {/* Wordle 6x5 Board Grid */}
          <div className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden px-1">
            <WordleBoard
              rows={rows}
              currentRowIndex={currentRowIndex}
              currentGuess={currentGuess}
              isShaking={isShaking}
              isWon={isWon}
              isCompleted={isCompleted}
            />
          </div>

          {/* Word Completed Action Bar (When Lost or Won without modal) */}
          {isCompleted && !isCelebrationOpen && !isAcademicStudyOpen && (
            <div className="w-full mb-1 p-2 sm:p-2.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-2 shadow-md animate-in fade-in shrink-0">
              <div className="min-w-0 flex-1">
                <span className="text-sm font-black block truncate">
                  {isWon ? `Solved: ${targetWord} 🌱` : 'Not solved · study then retry'}
                </span>
                <span className="text-xs sm:text-sm text-slate-300 truncate block font-medium">
                  {isWon ? 'Nourished · Read paper' : 'Review in 30s lab'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {!isWon ? (
                  <>
                    <button
                      id="btn-study-room-banner"
                      onClick={() => setIsAcademicStudyOpen(true)}
                      className="px-2.5 py-1.5 text-sm font-bold text-slate-900 bg-amber-300 hover:bg-amber-200 active:bg-amber-400 rounded-xl transition-colors flex items-center gap-1 touch-manipulation cursor-pointer"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-slate-900" />
                      <span>30s Lab</span>
                    </button>
                    <button
                      id="btn-retry-word-banner"
                      onClick={handleRetryCurrentWord}
                      className="px-2.5 py-1.5 text-sm font-bold text-white bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border border-slate-600 rounded-xl transition-colors flex items-center gap-1 touch-manipulation cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retry</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      id="btn-inspect-solved-paper"
                      onClick={() => handleInspectDiscovery(currentDiscovery)}
                      className="px-2.5 py-1.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 active:bg-slate-200 rounded-xl transition-colors flex items-center gap-1 touch-manipulation cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3 text-emerald-700" />
                      <span>Paper</span>
                    </button>
                    <button
                      id="btn-next-word-banner"
                      onClick={() => handleNextWord()}
                      className="px-2.5 py-1.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-xl transition-colors flex items-center gap-1 touch-manipulation cursor-pointer"
                    >
                      <span>Next word</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Tactile Virtual Keyboard */}
          <div className="w-full shrink-0 pb-[max(1.5rem,calc(env(safe-area-inset-bottom)+0.85rem))] sm:pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <Keyboard
              onKeyPress={handleKeyPress}
              onEnter={handleEnter}
              onDelete={handleDelete}
              letterStatuses={letterStatuses}
              disabled={isCompleted}
            />
          </div>
        </div>

      </div>

      {/* 30-Second Academic Study Room Protocol (Triggered on loss) */}
      {isAcademicStudyOpen && (
        <AcademicStudyModal
          discovery={currentDiscovery}
          levelNumber={currentDiscovery.levelNumber}
          wordIndex={currentDiscovery.wordIndex}
          isSolved={isWordAlreadySolved || isWon}
          onRetryWord={handleRetryCurrentWord}
          onNextWord={() => {
            setIsAcademicStudyOpen(false);
            handleNextWord({ skipFailed: true });
          }}
          onClose={() => setIsAcademicStudyOpen(false)}
        />
      )}

      {/* Celebration Modal (Triggered on Win) */}
      {isCelebrationOpen && (
        <CelebrationModal
          discovery={currentDiscovery}
          guessesCount={rows.filter(r => r.isSubmitted).length}
          treeProgress={treeProgress}
          totalBloomedCount={bloomedPaperCount}
          stageJustAdvanced={stageJustAdvanced}
          paperJustBloomed={paperJustBloomed}
          treeJustCompleted={treeJustCompleted}
          solvedWordKeys={stats.solvedWordKeys}
          canHarvest={canHarvest}
          onHarvestTree={handleHarvestTree}
          onPlantNewSeed={handlePlantNewSeed}
          onNextWord={() => handleNextWord()}
          onInspectDiscovery={handleInspectDiscovery}
          onClose={() => {
            setIsCelebrationOpen(false);
            setStageJustAdvanced(false);
            setTreeJustCompleted(false);
          }}
        />
      )}

      {memoryTree && (
        <HarvestMemoryModal
          tree={memoryTree}
          treeNumber={Math.max(1, garden.trees.findIndex(t => t.id === memoryTree.id) + 1)}
          onClose={() => setMemoryTree(null)}
        />
      )}

      {/* Scientific Discovery & Paper Details Modal */}
      {isDiscoveryOpen && inspectedDiscovery && (
        <DiscoveryModal
          discovery={inspectedDiscovery}
          isWon={stats.solvedWordKeys.includes(`${inspectedDiscovery.levelNumber}-${inspectedDiscovery.wordIndex}`)}
          isUnlocked={true}
          guessCount={inspectedDiscovery.id === currentDiscovery.id ? rows.filter(r => r.isSubmitted).length : undefined}
          solvedWordKeys={stats.solvedWordKeys}
          onClose={() => {
            setIsDiscoveryOpen(false);
            setInspectedDiscovery(null);
          }}
          onOpenWritingLab={handleOpenWritingLabForWord}
          onOpenStats={() => setIsStatsOpen(true)}
          onPlayNextWord={() => handleNextWord()}
        />
      )}

      {/* Academic Science Shelf */}
      {isLibraryOpen && (
        <LibraryModal
          unlockedDiscoveryIds={stats.unlockedDiscoveryIds}
          focusDiscoveryId={libraryFocusDiscoveryId}
          onClose={() => {
            setIsLibraryOpen(false);
            setLibraryFocusDiscoveryId(null);
          }}
          onSelectDiscovery={handleInspectDiscovery}
          onPlayWord={handlePlayWordFromShelf}
        />
      )}

      {/* Performance & Tree Growth Stats Modal */}
      {isStatsOpen && (
        <StatsModal
          stats={stats}
          globalWordIndex={activeWordIndex}
          rows={rows}
          isCompleted={isCompleted}
          isWon={isWon}
          activeDiscovery={currentDiscovery}
          treeProgress={treeProgress}
          onClose={() => setIsStatsOpen(false)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenLibrary={() => {
            setIsStatsOpen(false);
            setLibraryFocusDiscoveryId(null);
            setIsLibraryOpen(true);
          }}
          onOpenDiscovery={() => {
            const wordKey = `${currentDiscovery.levelNumber}-${currentDiscovery.wordIndex}`;
            if (
              !stats.solvedWordKeys.includes(wordKey) &&
              !stats.unlockedDiscoveryIds.includes(currentDiscovery.id)
            ) {
              return;
            }
            setIsStatsOpen(false);
            handleInspectDiscovery(currentDiscovery);
          }}
        />
      )}

      {/* Academic Writing Lab Modal */}
      {isWritingLabOpen && (
        <WritingLabModal
          initialWord={
            writingLabTargetWord ||
            (stats.solvedWordKeys.includes(
              `${currentDiscovery.levelNumber}-${currentDiscovery.wordIndex}`
            ) || gameStatus === 'WON'
              ? currentDiscovery.word
              : '')
          }
          onClose={() => setIsWritingLabOpen(false)}
        />
      )}

      {/* How to Play Hazel Wordle Modal */}
      {isHelpOpen && (
        <HowToPlayModal
          onClose={() => setIsHelpOpen(false)}
        />
      )}

      {isGroveOpen && (
        <HazelGardenModal
          treeProgress={treeProgress}
          activeWordIndex={activeWordIndex}
          activeWordGameStatus={gameStatus}
          solvedWordKeys={stats.solvedWordKeys}
          garden={garden}
          onSelectWord={handleSelectWord}
          onInspectDiscovery={handleOpenShelfAtDiscovery}
          onPlantNewSeed={handlePlantNewSeed}
          onHarvestTree={handleHarvestTree}
          onSelectHarvestedTree={(tree) => {
            sounds.playClick();
            setIsGroveOpen(false);
            setMemoryTree(tree);
          }}
          onClose={() => setIsGroveOpen(false)}
        />
      )}

    </div>
  );
}

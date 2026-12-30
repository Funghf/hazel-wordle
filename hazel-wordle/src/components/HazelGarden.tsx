import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  BookOpen,
  ChevronDown,
  History,
} from 'lucide-react';
import { TreeProgress, Discovery, GardenState, GardenTreeState, GameStatus } from '../types';
import {
  TREE_STAGES,
  isCelestialComplete,
  isHarvestReady,
  WORDS_PER_GROWTH_STEP,
  STEPS_PER_PLANT_STAGE,
} from '../data/treeProgression';
import { BASE_PAPERS, JOURNAL_BADGES, WORDS_PER_LEVEL, getWordsForPaper } from '../data/discoveries';
import {
  countBloomedPapers,
  countSolvedWords,
  isPaperBloomed,
  isWordSolved,
} from '../utils/gardenProgress';
import { sounds } from '../utils/audio';
import { loadWordGameState } from '../utils/storage';
import { redactKeywords } from '../utils/spoilers';
import { isRepublicDiscovery, useRepublicUnlocked } from '../utils/republicUnlock';
import { RepublicUnlockCard } from './RepublicUnlockCard';
import { HazelPlantSvg } from './HazelPlantSvg';

export interface HazelGardenProps {
  treeProgress: TreeProgress;
  activeWordIndex: number;
  activeWordGameStatus?: GameStatus;
  solvedWordKeys: string[];
  garden: GardenState;
  onSelectWord: (globalIndex: number) => void;
  onInspectDiscovery?: (discovery: Discovery) => void;
  onPlantNewSeed?: () => void;
  onHarvestTree?: () => void;
  onSelectHarvestedTree?: (tree: GardenTreeState) => void;
  variant?: 'embedded' | 'modal';
}

export const HazelGarden: React.FC<HazelGardenProps> = ({
  treeProgress,
  activeWordIndex,
  activeWordGameStatus = 'IN_PROGRESS',
  solvedWordKeys,
  garden,
  onSelectWord,
  onInspectDiscovery,
  onPlantNewSeed,
  onHarvestTree,
  onSelectHarvestedTree,
  variant = 'embedded',
}) => {
  const [isWiggling, setIsWiggling] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [expandedHistoryPaperIds, setExpandedHistoryPaperIds] = useState<Set<string>>(new Set());

  const [republicUnlocked, tryUnlockRepublic] = useRepublicUnlocked();
  const currentStage = TREE_STAGES[treeProgress.currentStageIndex] || TREE_STAGES[0];
  const activeTree = garden.trees.find(t => t.id === garden.activeTreeId) || garden.trees[0];
  const seedBloomedCount = countBloomedPapers(activeTree.solvedWordKeys);
  const solvedWordCount = countSolvedWords(solvedWordKeys);
  const canPlantNewSeed = isCelestialComplete(seedBloomedCount) || activeTree.status === 'complete';
  const canHarvest =
    activeTree.status === 'planted' && isHarvestReady(countSolvedWords(activeTree.solvedWordKeys));
  const completedTrees = garden.trees.filter(t => t.status === 'complete' && t.id !== activeTree.id);
  const harvestedTrees = garden.trees.filter(t => t.status === 'harvested');
  const seedNumber = garden.trees.findIndex(t => t.id === activeTree.id) + 1;

  const handleTreeTap = () => {
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 500);
    sounds.playTreeGrowth();
  };

  const filteredPapers = BASE_PAPERS.map(paper => ({
    paper,
    paperWords: getWordsForPaper(paper.id),
  })).filter(entry => {
    if (entry.paperWords.length === 0) return false;
    if (!republicUnlocked && isRepublicDiscovery(entry.paper)) return false;
    return true;
  });

  const hasActiveWordInPaper = (paperWords: typeof filteredPapers[0]['paperWords']) =>
    paperWords.some(w => {
      const gIdx = (w.levelNumber - 1) * WORDS_PER_LEVEL + (w.wordIndex - 1);
      return gIdx === activeWordIndex;
    });

  const activePaperEntries = filteredPapers.filter(({ paper, paperWords }) => {
    const bloomed = isPaperBloomed(paper.id, solvedWordKeys);
    return !bloomed || hasActiveWordInPaper(paperWords);
  });

  const historyPaperEntries = filteredPapers.filter(({ paper, paperWords }) =>
    isPaperBloomed(paper.id, solvedWordKeys) && !hasActiveWordInPaper(paperWords)
  );

  const toggleHistoryPaper = (paperId: string) => {
    setExpandedHistoryPaperIds(prev => {
      const next = new Set(prev);
      if (next.has(paperId)) next.delete(paperId);
      else next.add(paperId);
      return next;
    });
  };

  const getPaperAction = (paperWords: typeof filteredPapers[0]['paperWords']) => {
    const activeWord = paperWords.find(w => {
      const gIdx = (w.levelNumber - 1) * WORDS_PER_LEVEL + (w.wordIndex - 1);
      return gIdx === activeWordIndex;
    });
    const firstUnsolved = paperWords.find(w =>
      !isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys)
    );

    const target = firstUnsolved || activeWord;
    if (!target || isWordSolved(target.levelNumber, target.wordIndex, solvedWordKeys)) {
      return null;
    }

    const gIdx = (target.levelNumber - 1) * WORDS_PER_LEVEL + (target.wordIndex - 1);
    const savedStatus = loadWordGameState(target.levelNumber, target.wordIndex)?.gameStatus;
    const isActive = gIdx === activeWordIndex;
    const isLost = (isActive && activeWordGameStatus === 'LOST') || savedStatus === 'LOST';
    const isContinue =
      !isLost &&
      ((isActive && activeWordGameStatus === 'IN_PROGRESS' && savedStatus !== 'WON') ||
        savedStatus === 'IN_PROGRESS');

    return {
      globalIdx: gIdx,
      label: isContinue ? 'Continue' : 'Start',
      isCurrent: isActive && !isLost && activeWordGameStatus === 'IN_PROGRESS',
    };
  };

  const renderPaperWords = (paperWords: typeof filteredPapers[0]['paperWords']) => {
    const action = getPaperAction(paperWords);
    const anySolved = paperWords.some(w => isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys));
    const inspectTarget = paperWords.find(w => isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys));
    const paperIcon = paperWords.every(w => isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys))
      ? '🌱'
      : action?.isCurrent
        ? '🌿'
        : anySolved
          ? '🌱'
          : '🌰';

    return (
      <div className={`px-2.5 py-2 flex items-center justify-between gap-2 ${action?.isCurrent ? 'bg-emerald-500/10' : ''}`}>
        <div className="flex items-center gap-x-1.5 gap-y-1 min-w-0 flex-1 flex-wrap">
          <div className={`
            w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold
            ${paperIcon === '🌿' ? 'bg-emerald-600 text-white' : paperIcon === '🌱' ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-200 text-slate-600'}
          `}>
            {paperIcon}
          </div>
          {(() => {
            const solvedWords = paperWords.filter(w =>
              isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys)
            );
            const nextUnsolved = paperWords.find(w =>
              !isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys)
            );
            const chapterIdx = nextUnsolved?.chapterIndex
              ?? solvedWords[solvedWords.length - 1]?.chapterIndex
              ?? 1;
            const chapterWords = paperWords.filter(w => w.chapterIndex === chapterIdx);
            const chapterSolved = chapterWords.filter(w =>
              isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys)
            );
            const tokens = [
              ...chapterSolved.map(w => ({ kind: 'solved' as const, discovery: w })),
              ...(nextUnsolved && nextUnsolved.chapterIndex === chapterIdx
                ? [{ kind: 'hidden' as const, discovery: nextUnsolved }]
                : nextUnsolved
                  ? [{ kind: 'hidden' as const, discovery: nextUnsolved }]
                  : []),
            ];

            return (
              <>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide shrink-0">
                  Ch {chapterIdx}/5
                </span>
                {tokens.map((token, idx) => {
              const gIdx = (token.discovery.levelNumber - 1) * WORDS_PER_LEVEL + (token.discovery.wordIndex - 1);
              const isSolved = token.kind === 'solved';

              return (
                <button
                  key={token.kind === 'hidden' ? 'next-hidden' : token.discovery.id}
                  type="button"
                  onClick={() => {
                    if (isSolved) onInspectDiscovery?.(token.discovery);
                    else onSelectWord(gIdx);
                  }}
                  className="inline-flex items-center gap-0.5 shrink-0 touch-manipulation"
                >
                  {idx > 0 && <span className="text-slate-300 font-bold mr-1">·</span>}
                  <span className={`text-xs font-black tracking-wide ${isSolved ? 'text-slate-900' : 'text-slate-500'}`}>
                    {isSolved ? token.discovery.word : '...'}
                  </span>
                  {isSolved && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                </button>
              );
                })}
              </>
            );
          })()}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onInspectDiscovery && inspectTarget && (
            <button
              type="button"
              onClick={() => onInspectDiscovery(inspectTarget)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Open on science shelf"
              aria-label="Open on science shelf"
            >
              <BookOpen className="w-3.5 h-3.5" />
            </button>
          )}
          {action && (
            <button
              type="button"
              onClick={() => onSelectWord(action.globalIdx)}
              className={`px-2 py-1 rounded-lg text-xs font-bold touch-manipulation ${
                action.isCurrent ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'
              }`}
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    );
  };

  const isModal = variant === 'modal';

  return (
    <div className={`flex flex-col font-circular ${
      isModal
        ? 'bg-white dark:bg-black'
        : 'h-full overflow-hidden bg-white dark:bg-black rounded-3xl border border-slate-200/90 dark:border-neutral-800 shadow-xs'
    }`}>
      
      {/* Living Hazel Tree Hero Section */}
      <div className={`${
        isModal
          ? 'bg-emerald-50 dark:bg-black border-b border-emerald-100/80 dark:border-neutral-800'
          : 'bg-gradient-to-b from-emerald-50/90 via-teal-50/30 to-amber-50/40 dark:from-black dark:via-black dark:to-black border-b border-emerald-100/80 dark:border-neutral-800'
      } p-4 sm:p-5 relative overflow-hidden ${isModal ? '' : 'shrink-0'}`}>
        
        {/* Soft Ambient Vector Glow */}
        {!isModal && (
          <div className="absolute -right-8 -top-8 w-28 h-28 bg-emerald-200/40 dark:bg-emerald-900/20 rounded-full blur-xl pointer-events-none" />
        )}
        
        <div className="flex items-center justify-between mb-3 relative z-10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              {!isModal && (
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-neutral-50">
                  Your grove
                </h2>
              )}
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-neutral-900 text-emerald-950 dark:text-emerald-300 text-xs font-black border border-emerald-300 dark:border-neutral-700">
                Stage {treeProgress.currentStageIndex + 1}/{TREE_STAGES.length}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-neutral-900 text-emerald-800 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-neutral-700">
                Growth {treeProgress.stageStep}/{STEPS_PER_PLANT_STAGE}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-neutral-400 font-medium mt-0.5">
              {seedNumber > 1 && seedBloomedCount === 0
                ? 'Replay papers to water this new seed.'
                : `Seed ${seedNumber} · every ${WORDS_PER_GROWTH_STEP} words adds new growth.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
            <span className="text-[11px] font-medium text-emerald-900 dark:text-emerald-300 bg-white/90 dark:bg-neutral-900 border border-emerald-200 dark:border-neutral-700 px-2 py-0.5 rounded-lg">
              {solvedWordCount} watered
            </span>
          </div>
        </div>

        {/* Interactive Tree Botanical Stage SVG */}
        <div 
          onClick={handleTreeTap}
          className={`
            py-4 px-4 sm:py-5 sm:px-5 rounded-2xl bg-slate-900 dark:bg-black border border-emerald-500/30 dark:border-neutral-700 flex flex-col items-center cursor-pointer select-none transition-all duration-300 relative overflow-hidden shadow-inner text-white
            ${isWiggling ? 'scale-[1.01] ring-2 ring-emerald-400/50' : 'hover:border-emerald-400/50 dark:hover:border-neutral-500'}
          `}
          title="Tap to water your plant"
        >
          {/* Botanical SVG Artwork */}
          <div className="relative flex items-center justify-center h-36 w-36 sm:h-44 sm:w-44 shrink-0 mb-3 sm:mb-4">
            <motion.div
              animate={isWiggling ? { rotate: [-3, 3, -3, 0], scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <HazelPlantSvg
                stageIndex={treeProgress.currentStageIndex}
                stageProgress={treeProgress.stageProgress}
                stageStep={treeProgress.stageStep}
                idPrefix="grove"
              />
            </motion.div>
          </div>

          {/* Growth Meter — two lines */}
          <div className="w-full max-w-sm">
            <div className="flex items-center justify-between gap-2 text-sm mb-1.5">
              <span className="text-emerald-300 font-bold truncate">
                {currentStage.name} · {treeProgress.treeHeightMeters}m
              </span>
              <span className="text-slate-300 font-mono font-bold shrink-0">
                {treeProgress.progressToNextStage}%
              </span>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden border border-emerald-500/20">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-teal-300 h-full rounded-full transition-all duration-500"
                style={{ width: `${treeProgress.progressToNextStage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {(canHarvest || canPlantNewSeed || completedTrees.length > 0 || harvestedTrees.length > 0) && (
        <div className={`px-3 py-2.5 bg-slate-50/80 dark:bg-black border-b border-slate-200/80 dark:border-neutral-800 ${isModal ? '' : 'shrink-0'}`}>
          {harvestedTrees.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Harvested trees</p>
              <div className="flex flex-wrap gap-1.5">
                {harvestedTrees.map((tree) => (
                  <button
                    key={tree.id}
                    type="button"
                    onClick={() => onSelectHarvestedTree?.(tree)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-950 hover:bg-amber-100 transition-colors touch-manipulation cursor-pointer"
                  >
                    🌰 Tree {garden.trees.findIndex(t => t.id === tree.id) + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
          {completedTrees.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Grown hazels</p>
              <div className="flex flex-wrap gap-1.5">
                {completedTrees.map((tree) => (
                  <span
                    key={tree.id}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900"
                  >
                    🌟 Seed {garden.trees.findIndex(t => t.id === tree.id) + 1}
                  </span>
                ))}
              </div>
            </div>
          )}
          {canHarvest && onHarvestTree && (
            <button
              type="button"
              id="btn-grove-harvest"
              onClick={onHarvestTree}
              className="w-full mb-2 py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition-colors cursor-pointer touch-manipulation"
            >
              Harvest the fruits — tree rests, nuts stay
            </button>
          )}
          {canPlantNewSeed && onPlantNewSeed && (
            <button
              type="button"
              onClick={onPlantNewSeed}
              className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition-colors cursor-pointer touch-manipulation"
            >
              Plant a new seed 🌰
            </button>
          )}
        </div>
      )}

      {/* Interactive Garden — history first, then in-progress papers */}
      <div className={`p-2.5 sm:p-3 space-y-2 ${isModal ? '' : 'flex-1 overflow-y-auto min-h-0'}`}>
        {historyPaperEntries.length > 0 && (
          <div className="rounded-2xl border border-slate-200 dark:border-neutral-800 bg-slate-50/90 dark:bg-black overflow-hidden">
            <button
              type="button"
              onClick={() => setIsHistoryOpen(open => !open)}
              className="w-full px-2.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-100/80 dark:hover:bg-neutral-900 transition-colors touch-manipulation"
            >
              <div className="flex items-center gap-2 min-w-0">
                <History className="w-4 h-4 text-slate-500 dark:text-neutral-400 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-neutral-400">
                  History · {historyPaperEntries.length} {historyPaperEntries.length === 1 ? 'paper' : 'papers'}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isHistoryOpen ? 'rotate-180' : ''}`} />
            </button>

            {isHistoryOpen && (
              <div className="border-t border-slate-200 dark:border-neutral-800 divide-y divide-slate-200 dark:divide-neutral-800">
                {historyPaperEntries.map(({ paper, paperWords }) => {
                  const journalInfo = JOURNAL_BADGES[paper.journalCategory] || { badge: 'bg-slate-100 text-slate-800', name: paper.journalCategory };
                  const isExpanded = expandedHistoryPaperIds.has(paper.id);

                  return (
                    <div key={paper.id} className="bg-white dark:bg-black">
                      <button
                        type="button"
                        onClick={() => toggleHistoryPaper(paper.id)}
                        className="w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-neutral-950 transition-colors touch-manipulation"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                            Paper {paper.wordIndex} · Bloomed 🌱
                          </p>
                          <p className="text-sm font-bold text-slate-700 dark:text-neutral-200 truncate">{paper.title}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`px-2 py-0.5 rounded-lg text-xs font-bold border ${journalInfo.badge}`}>
                            {paper.journalCategory}
                          </span>
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                        </div>
                      </button>

                      {isExpanded && renderPaperWords(paperWords)}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activePaperEntries.map(({ paper, paperWords }) => {
          const journalInfo = JOURNAL_BADGES[paper.journalCategory] || { badge: 'bg-slate-100 text-slate-800', name: paper.journalCategory };
          const solvedInPaper = paperWords.filter(w =>
            isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys)
          ).length;
          const paperBloomed = isPaperBloomed(paper.id, solvedWordKeys);
          const hasActiveWord = hasActiveWordInPaper(paperWords);
          const unsolvedKeywords = paperWords
            .filter(w => !isWordSolved(w.levelNumber, w.wordIndex, solvedWordKeys))
            .map(w => w.word);
          const safeTitle = redactKeywords(paper.title, unsolvedKeywords);

          return (
            <div
              key={paper.id}
              className={`rounded-2xl border overflow-hidden ${
                hasActiveWord
                  ? 'border-emerald-500 dark:border-emerald-700 bg-emerald-50/30 dark:bg-black'
                  : 'border-slate-200 dark:border-neutral-800 bg-white dark:bg-black'
              }`}
            >
              <div className="px-2.5 py-2 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-500 dark:text-neutral-400 uppercase tracking-wide">
                    Paper {paper.wordIndex} · {solvedInPaper}/{paperWords.length}
                    {paperBloomed ? ' · Bloomed 🌱' : ''}
                  </p>
                  <p className="text-sm font-bold text-slate-800 dark:text-neutral-100 truncate">{safeTitle}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-lg text-xs font-bold border shrink-0 ${journalInfo.badge}`}>
                  {paper.journalCategory}
                </span>
              </div>

              {renderPaperWords(paperWords)}
            </div>
          );
        })}
        {!republicUnlocked ? (
          <RepublicUnlockCard onUnlock={tryUnlockRepublic} compact />
        ) : null}
      </div>

    </div>
  );
};

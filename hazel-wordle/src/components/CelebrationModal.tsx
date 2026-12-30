import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  BookOpen, 
  X,
  Star,
  Sprout,
} from 'lucide-react';
import { Discovery, TreeProgress } from '../types';
import { JOURNAL_THEMES, getWordsForPaper } from '../data/discoveries';
import { TREE_STAGES } from '../data/treeProgression';
import { sounds } from '../utils/audio';
import { TreeNourishmentAnimation } from './TreeNourishmentAnimation';
import { redactKeywords, unsolvedWordsFromDiscoveries } from '../utils/spoilers';

interface CelebrationModalProps {
  discovery: Discovery;
  guessesCount: number;
  treeProgress: TreeProgress;
  totalBloomedCount: number;
  stageJustAdvanced?: boolean;
  paperJustBloomed?: boolean;
  treeJustCompleted?: boolean;
  solvedWordKeys?: string[];
  canHarvest?: boolean;
  onHarvestTree?: () => void;
  onPlantNewSeed?: () => void;
  onNextWord: () => void;
  onInspectDiscovery: (discovery: Discovery) => void;
  onClose: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  discovery,
  guessesCount,
  treeProgress,
  totalBloomedCount,
  stageJustAdvanced = false,
  paperJustBloomed = false,
  treeJustCompleted = false,
  solvedWordKeys = [],
  canHarvest = false,
  onHarvestTree,
  onPlantNewSeed,
  onNextWord,
  onInspectDiscovery,
  onClose
}) => {
  const currentStage = TREE_STAGES[treeProgress.currentStageIndex] || TREE_STAGES[0];
  const journalTheme = JOURNAL_THEMES[discovery.journalCategory] || {
    badge: 'bg-slate-100 text-slate-900 border-slate-300'
  };
  const starsCount = guessesCount <= 2 ? 3 : guessesCount <= 4 ? 2 : 1;
  const paperId = discovery.paperId || discovery.id.split('-k')[0];
  const chapterMates = getWordsForPaper(paperId).filter(
    d => d.chapterIndex === discovery.chapterIndex
  );
  const paperWords = getWordsForPaper(paperId);
  const unsolvedChapter = unsolvedWordsFromDiscoveries(chapterMates, solvedWordKeys);
  const unsolvedPaper = unsolvedWordsFromDiscoveries(paperWords, solvedWordKeys);
  const safeChapterTitle = discovery.chapterTitle
    ? redactKeywords(discovery.chapterTitle, unsolvedChapter)
    : undefined;
  const safePaperTitle = redactKeywords(discovery.title, unsolvedPaper);

  useEffect(() => {
    sounds.playWinFanfare();

    const count = stageJustAdvanced || treeJustCompleted ? 220 : 140;
    const defaults = { origin: { y: 0.65 } };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.3, {
      spread: 35,
      startVelocity: 45,
      colors: ['#10b981', '#059669', '#34d399']
    });
    fire(0.25, {
      spread: 65,
      colors: ['#f59e0b', '#fbbf24', '#fef3c7']
    });
    fire(0.25, {
      spread: 90,
      decay: 0.92,
      scalar: 0.9,
      colors: ['#34d399', '#fde68a', '#ffffff']
    });
    fire(0.2, {
      spread: 110,
      startVelocity: 25,
      decay: 0.93,
      scalar: 1.1,
      colors: ['#10b981', '#fbbf24']
    });

    // Second burst timed with the plant morph on stage-up
    if (stageJustAdvanced || treeJustCompleted) {
      const stageBurst = window.setTimeout(() => {
        confetti({
          origin: { y: 0.45, x: 0.5 },
          particleCount: 90,
          spread: 100,
          startVelocity: 38,
          colors: ['#10b981', '#34d399', '#a7f3d0', '#fbbf24', '#fef3c7'],
          scalar: 1.05,
        });
        confetti({
          origin: { y: 0.5, x: 0.35 },
          particleCount: 40,
          angle: 60,
          spread: 55,
          colors: ['#059669', '#fbbf24'],
        });
        confetti({
          origin: { y: 0.5, x: 0.65 },
          particleCount: 40,
          angle: 120,
          spread: 55,
          colors: ['#34d399', '#fde68a'],
        });
      }, 1100);
      return () => window.clearTimeout(stageBurst);
    }
  }, [stageJustAdvanced, treeJustCompleted]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <motion.div
        id="celebration-modal-card"
        initial={{ scale: 0.92, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 22, stiffness: 300 }}
        className="bg-white dark:bg-black rounded-3xl max-w-sm sm:max-w-md w-full max-h-[92dvh] shadow-2xl font-circular flex flex-col relative overflow-hidden my-auto dark:border dark:border-neutral-800"
      >
        {/* Close stays pinned to the card; banner scrolls underneath */}
        <button
          id="btn-close-celebration"
          onClick={onClose}
          aria-label="Close celebration"
          className="absolute right-3 top-3 z-20 p-1.5 text-white/90 hover:text-white bg-slate-950/45 hover:bg-slate-950/65 rounded-full transition-colors cursor-pointer touch-manipulation backdrop-blur-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          {/* Top Celebration Banner + tree (one continuous panel) */}
          <div className="text-white text-center relative overflow-hidden bg-black">
            <div className="px-4 sm:px-5 pt-4 pb-1 relative">
              {/* Stars display */}
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                {[1, 2, 3].map((starIdx) => (
                  <motion.div
                    key={starIdx}
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: starIdx <= starsCount ? 1.15 : 0.9, rotate: 0 }}
                    transition={{ delay: 0.15 + starIdx * 0.1, type: 'spring', stiffness: 300 }}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        starIdx <= starsCount
                          ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                          : 'text-white/20'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>

              {treeJustCompleted ? (
                <>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-300 block">
                    Celestial reached!
                  </span>
                  <h2 className="text-xl sm:text-3xl font-black tracking-tight mt-0.5 text-white">
                    Plant another seed 🌰
                  </h2>
                </>
              ) : stageJustAdvanced ? (
                <>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-300 block">
                    Stage up!
                  </span>
                  <h2 className="text-xl sm:text-3xl font-black tracking-tight mt-0.5 text-white">
                    {currentStage.name}! 🌳
                  </h2>
                </>
              ) : paperJustBloomed ? (
                <h2 className="text-xl sm:text-3xl font-black tracking-tight mt-0.5 text-white">
                  Chapter complete! 📗
                </h2>
              ) : null}

              <div className={`${treeJustCompleted || stageJustAdvanced || paperJustBloomed ? 'mt-2.5' : ''} inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white border border-white/20 shadow-inner max-w-full`}>
                <span className="tracking-widest font-black uppercase text-amber-300">{discovery.word}</span>
                <span className="text-white/40">·</span>
                <span>{guessesCount} {guessesCount === 1 ? 'guess' : 'guesses'}</span>
              </div>
            </div>

            <TreeNourishmentAnimation
              treeProgress={treeProgress}
              totalBloomedCount={totalBloomedCount}
              isStageEvolved={stageJustAdvanced || treeJustCompleted}
              embedded
              showWaterPlusOne
            />
          </div>

          {/* Tip + actions */}
          <div className="p-3 sm:p-4 space-y-3 bg-slate-50/50 dark:bg-black">
          {/* Word tip — unique to this solved keyword */}
          <div className="p-3 sm:p-3.5 rounded-2xl bg-white dark:bg-black border border-slate-200/90 dark:border-neutral-800 shadow-xs space-y-1.5">
            {safeChapterTitle && (
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {safeChapterTitle}
              </span>
            )}
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 leading-snug">
              {discovery.academicWriting.concept}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-snug">
              {discovery.academicWriting.explanation}
            </p>
            <p className="text-sm italic text-slate-800 dark:text-slate-200 font-serif-academic leading-snug pt-0.5">
              “{discovery.academicWriting.exemplarSentence}”
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-slate-500 pt-1">
              <span className={`px-2 py-0.5 rounded-md uppercase tracking-wider font-extrabold border shrink-0 ${journalTheme.badge}`}>
                {discovery.journalCategory}
              </span>
              <span className="truncate">{discovery.year} · {discovery.field}</span>
            </div>
            <p className="text-xs text-slate-500 line-clamp-1 pt-0.5">{safePaperTitle}</p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            {treeJustCompleted && onPlantNewSeed ? (
              <>
                <button
                  id="btn-celebration-plant-new-seed"
                  onClick={onPlantNewSeed}
                  className="
                    w-full py-3 px-4 rounded-xl
                    bg-amber-500 hover:bg-amber-600 text-white
                    font-bold text-sm tracking-wide
                    border border-amber-600 border-b-[3px] border-b-amber-700
                    active:translate-y-[1px] active:border-b-[1px]
                    transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer touch-manipulation
                  "
                >
                  <Sprout className="w-4 h-4" />
                  <span>Plant a new seed</span>
                </button>
                <button
                  id="btn-celebration-next-word"
                  onClick={onNextWord}
                  className="
                    w-full py-2.5 px-4 rounded-xl
                    text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100
                    font-bold text-sm
                    transition-colors flex items-center justify-center gap-2 border border-slate-200 min-h-[42px] touch-manipulation cursor-pointer shadow-2xs
                  "
                >
                  <span>Keep playing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : canHarvest && onHarvestTree ? (
              <>
                <button
                  id="btn-celebration-harvest"
                  onClick={onHarvestTree}
                  className="
                    w-full py-3 px-4 rounded-xl
                    bg-amber-600 hover:bg-amber-700 text-white
                    font-bold text-sm tracking-wide
                    border border-amber-700 border-b-[3px] border-b-amber-800
                    active:translate-y-[1px] active:border-b-[1px]
                    transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer touch-manipulation
                  "
                >
                  <span>Harvest the fruits</span>
                </button>
                <button
                  id="btn-celebration-next-word"
                  onClick={onNextWord}
                  className="
                    w-full py-2.5 px-4 rounded-xl
                    text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100
                    font-bold text-sm
                    transition-colors flex items-center justify-center gap-2 border border-slate-200 min-h-[42px] touch-manipulation cursor-pointer shadow-2xs
                  "
                >
                  <span>Keep watering</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                id="btn-celebration-next-word"
                onClick={onNextWord}
                className="
                  w-full py-3 px-4 rounded-xl
                  bg-slate-900 hover:bg-slate-800 text-white
                  font-bold text-sm tracking-wide
                  border border-slate-900 border-b-[3px] border-b-slate-950
                  active:translate-y-[1px] active:border-b-[1px]
                  transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer touch-manipulation
                "
              >
                <span>{stageJustAdvanced ? 'Keep watering' : 'Next word'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              id="btn-celebration-inspect-paper"
              onClick={() => {
                onClose();
                onInspectDiscovery(discovery);
              }}
              className="
                w-full py-2.5 px-4 rounded-xl
                text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100 active:bg-slate-200
                font-bold text-sm
                transition-colors flex items-center justify-center gap-2 border border-slate-200 min-h-[42px] touch-manipulation cursor-pointer shadow-2xs
              "
            >
              <BookOpen className="w-4 h-4 text-emerald-700" />
              <span>Read paper</span>
            </button>
          </div>
        </div>
        </div>
      </motion.div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, Sprout, Trees, CheckCircle2, Play, ChevronDown, ChevronUp, Sparkles, Trophy, MapPin, Award } from 'lucide-react';
import { TreeProgress } from '../types';
import { TREE_STAGES } from '../data/treeProgression';
import { WORDS_PER_LEVEL } from '../data/discoveries';
import { getTotalLevelsCount, getDiscoveriesForLevel } from '../utils/wordle';
import { HazelTree } from './HazelTree';
import { useRepublicUnlocked } from '../utils/republicUnlock';
import { RepublicUnlockCard } from './RepublicUnlockCard';

interface TreeGroveModalProps {
  treeProgress: TreeProgress;
  currentLevel?: number;
  currentWordIndex?: number;
  solvedWordKeys?: string[];
  initialTab?: 'levels' | 'stages';
  onSelectLevelAndWord?: (levelNumber: number, wordIndex: number) => void;
  onClose: () => void;
  onPlayNextLevel?: () => void;
}

export const TreeGroveModal: React.FC<TreeGroveModalProps> = ({
  treeProgress,
  currentLevel = 1,
  currentWordIndex = 0,
  solvedWordKeys = [],
  initialTab = 'levels',
  onSelectLevelAndWord,
  onClose,
  onPlayNextLevel
}) => {
  const [activeTab, setActiveTab] = useState<'levels' | 'stages'>(initialTab);
  const [republicUnlocked, tryUnlockRepublic] = useRepublicUnlocked();
  const totalLevels = getTotalLevelsCount();
  const [expandedLevel, setExpandedLevel] = useState<number>(currentLevel);
  const currentStage = TREE_STAGES[treeProgress.currentStageIndex] || TREE_STAGES[0];

  // Level Milestone Stage Names
  const levelMilestones: { [key: number]: { stageName: string; stageEmoji: string; targetWins: number } } = {
    1: { stageName: 'Lush Hazel Bush', stageEmoji: '🌳', targetWins: 30 },
    2: { stageName: 'Bountiful Hazelwood', stageEmoji: '🌰', targetWins: 60 },
    3: { stageName: 'Ancient Celestial Hazel', stageEmoji: '🌟', targetWins: 90 }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        id="tree-grove-modal-card"
        className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden font-circular"
      >
        {/* Accessible Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-emerald-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-xs text-xl">
              {currentStage.emoji}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Hazel Tree & Level Expedition
              </h2>
              <p className="text-xs text-emerald-900 font-semibold mt-0.5">
                Every word solved directly nourishes and grows your tree!
              </p>
            </div>
          </div>

          <button
            id="btn-close-grove"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-200/80 active:bg-slate-300 rounded-full transition-colors touch-manipulation cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="px-5 pt-3 pb-2 bg-slate-50/90 border-b border-slate-200 flex items-center gap-2">
          <button
            id="tab-btn-levels"
            onClick={() => setActiveTab('levels')}
            className={`
              flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation
              ${activeTab === 'levels'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}
            `}
          >
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Research Levels ({currentLevel}/{totalLevels})</span>
          </button>

          <button
            id="tab-btn-stages"
            onClick={() => setActiveTab('stages')}
            className={`
              flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation
              ${activeTab === 'stages'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}
            `}
          >
            <Sprout className="w-4 h-4 text-emerald-400" />
            <span>Tree Evolution ({treeProgress.currentStageIndex + 1}/{TREE_STAGES.length})</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Living Hazel Tree Visual Card */}
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-emerald-50/60 via-teal-50/30 to-amber-50/40 p-3 sm:p-4">
            <HazelTree progress={treeProgress} />
          </div>

          {/* TAB 1: LEVELS EXPEDITION */}
          {activeTab === 'levels' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Academic Research Levels
                </h3>
                <span className="text-xs sm:text-sm font-bold text-emerald-900 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {solvedWordKeys.length} Words Solved
                </span>
              </div>

              {/* Levels List */}
              <div className="space-y-2.5">
                {Array.from({ length: totalLevels }, (_, idx) => {
                  const levelNum = idx + 1;
                  const levelDiscoveries = getDiscoveriesForLevel(levelNum);
                  const solvedCountInLevel = levelDiscoveries.filter(d => 
                    solvedWordKeys.includes(`${levelNum}-${d.wordIndex}`)
                  ).length;
                  const isLevelComplete = solvedCountInLevel === WORDS_PER_LEVEL;
                  const isCurrentLevel = levelNum === currentLevel;
                  const isExpanded = expandedLevel === levelNum;
                  const milestone = levelMilestones[levelNum] || { stageName: 'Milestone', stageEmoji: '🌱', targetWins: levelNum * 10 };

                  return (
                    <div
                      key={levelNum}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isCurrentLevel 
                          ? 'border-emerald-400 bg-emerald-50/40 shadow-xs' 
                          : isLevelComplete
                          ? 'border-slate-200 bg-white'
                          : 'border-slate-200 bg-slate-50/60'
                      }`}
                    >
                      {/* Level Header Button */}
                      <div
                        onClick={() => setExpandedLevel(isExpanded ? 0 : levelNum)}
                        className="p-3.5 sm:p-4 flex items-center justify-between cursor-pointer select-none hover:bg-slate-100/60 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`
                            w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border
                            ${isLevelComplete 
                              ? 'bg-emerald-700 text-white border-emerald-800' 
                              : isCurrentLevel
                              ? 'bg-slate-900 text-white border-slate-950'
                              : 'bg-white text-slate-800 border-slate-300'}
                          `}>
                            {isLevelComplete ? <CheckCircle2 className="w-5 h-5" /> : `L${levelNum}`}
                          </div>

                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm sm:text-base font-bold text-slate-900">
                                Level {levelNum}
                              </span>
                              <span className="text-xs font-bold text-emerald-950 bg-emerald-100/90 px-2 py-0.5 rounded-md border border-emerald-200">
                                {solvedCountInLevel} Words
                              </span>
                              <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                                {milestone.stageEmoji} Evolves to {milestone.stageName}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 font-medium mt-0.5">
                              {levelNum === 1 ? 'Everyday Science Discoveries' : levelNum === 2 ? (republicUnlocked ? 'Plato · The Republic' : 'Plato · The Republic (locked)') : 'Advanced Scientific Frontiers'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-slate-600">
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </div>
                      </div>

                      {/* 10 Words Grid when Expanded */}
                      {isExpanded && (
                        <div className="p-3 sm:p-4 pt-0 border-t border-slate-200/80 space-y-2 bg-white">
                          {levelNum === 2 && !republicUnlocked ? (
                            <div className="mt-2">
                              <RepublicUnlockCard onUnlock={tryUnlockRepublic} compact />
                            </div>
                          ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                            {levelDiscoveries.map((discovery) => {
                              const isWordSolved = solvedWordKeys.includes(`${levelNum}-${discovery.wordIndex}`);
                              const isCurrentActiveWord = isCurrentLevel && (discovery.wordIndex - 1) === currentWordIndex;

                              return (
                                <button
                                  key={discovery.id}
                                  id={`btn-select-l${levelNum}-w${discovery.wordIndex}`}
                                  onClick={() => {
                                    if (onSelectLevelAndWord) {
                                      onSelectLevelAndWord(levelNum, discovery.wordIndex);
                                    }
                                    onClose();
                                  }}
                                  className={`
                                    p-3 rounded-xl border text-left flex items-center justify-between transition-all min-h-[44px] cursor-pointer
                                    ${isCurrentActiveWord
                                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs ring-2 ring-slate-900/20'
                                      : isWordSolved
                                      ? 'bg-emerald-50/90 border-emerald-300 text-slate-900 hover:bg-emerald-100'
                                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'}
                                  `}
                                >
                                  <div className="min-w-0 flex-1 pr-2">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className={`text-xs sm:text-sm font-black ${isCurrentActiveWord ? 'text-emerald-300' : 'text-slate-900'}`}>
                                        Word {discovery.wordIndex}
                                      </span>
                                      {isWordSolved && (
                                        <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-200">
                                          {discovery.word}
                                        </span>
                                      )}
                                    </div>
                                    <span className={`text-xs truncate block mt-0.5 font-medium ${isCurrentActiveWord ? 'text-slate-300' : 'text-slate-600'}`}>
                                      {discovery.journalCategory} · {discovery.field}
                                    </span>
                                  </div>

                                  <div className="shrink-0">
                                    {isWordSolved ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                    ) : (
                                      <Play className={`w-4 h-4 fill-current ${isCurrentActiveWord ? 'text-emerald-400' : 'text-slate-400'}`} />
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: TREE EVOLUTION STAGES */}
          {activeTab === 'stages' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Hazel Tree Growth Milestones
                </h3>
                <span className="text-xs sm:text-sm font-bold text-emerald-950 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {treeProgress.treeHeightMeters}m Height · {treeProgress.leavesCount} Leaves
                </span>
              </div>

              <div className="space-y-2.5">
                {TREE_STAGES.map((stage, idx) => {
                  const isReached = treeProgress.solvedWords >= stage.minWins;
                  const isCurrent = treeProgress.currentStageIndex === idx;

                  return (
                    <div
                      key={stage.id}
                      className={`
                        p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between gap-3
                        ${isCurrent
                          ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-400/30'
                          : isReached
                          ? 'bg-white border-slate-200'
                          : 'bg-slate-50/70 border-slate-200/80 opacity-60'}
                      `}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="text-3xl shrink-0">
                          {stage.emoji}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm sm:text-base font-bold text-slate-900">
                              {stage.name}
                            </span>
                            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                              {stage.minWins === 0 ? 'Starting Seed' : `${stage.minWins} words needed`}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 font-medium mt-0.5">
                            {stage.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isReached ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-bold border border-emerald-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                            <span>Unlocked</span>
                          </span>
                        ) : (
                          <span className="text-xs sm:text-sm font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                            {Math.max(0, stage.minWins - treeProgress.solvedWords)} words to go
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Accessible Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <span className="text-xs sm:text-sm text-slate-800 font-semibold">
            Solve words to unlock research papers and nourish your tree!
          </span>
          {onPlayNextLevel && (
            <button
              id="btn-grove-play-now"
              onClick={() => {
                onClose();
                onPlayNextLevel();
              }}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 active:bg-black text-white rounded-xl text-xs sm:text-sm font-bold transition-colors shadow-2xs cursor-pointer touch-manipulation"
            >
              Play Word
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

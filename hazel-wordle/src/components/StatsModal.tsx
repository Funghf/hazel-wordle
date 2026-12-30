import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  CheckCircle2, 
  BookOpen, 
  FileText, 
  HelpCircle,
  BarChart3,
} from 'lucide-react';
import { GameStats, Discovery, GuessRow, TreeProgress } from '../types';
import { TREE_STAGES } from '../data/treeProgression';
import { generateShareText } from '../utils/wordle';

interface StatsModalProps {
  stats: GameStats;
  globalWordIndex: number;
  rows: GuessRow[];
  isCompleted: boolean;
  isWon: boolean;
  activeDiscovery: Discovery;
  treeProgress: TreeProgress;
  onClose: () => void;
  onOpenLibrary: () => void;
  onOpenDiscovery: () => void;
  onOpenHelp?: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  stats,
  globalWordIndex,
  rows,
  isCompleted,
  isWon,
  activeDiscovery,
  treeProgress,
  onClose,
  onOpenLibrary,
  onOpenDiscovery,
  onOpenHelp
}) => {
  const [copied, setCopied] = useState(false);
  const currentStage = TREE_STAGES[treeProgress.currentStageIndex] || TREE_STAGES[0];

  const winPercentage = stats.played > 0 
    ? Math.round((stats.wins / stats.played) * 100) 
    : 0;

  const maxGuessesInDist = Math.max(1, ...Object.values(stats.guessDistribution).map(v => Number(v) || 0));

  const handleShare = async () => {
    const submittedRows = rows.filter(r => r.isSubmitted);
    const shareText = generateShareText(globalWordIndex + 1, submittedRows, isWon, activeDiscovery);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200 font-circular">
      <div 
        id="stats-modal-card"
        className="bg-white dark:bg-black rounded-3xl max-w-md w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 dark:border-neutral-800 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Statistics
              </h2>
              <span className="text-sm text-slate-500 font-medium">
                {currentStage.name} · {treeProgress.treeHeightMeters}m
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {onOpenHelp && (
              <button
                id="btn-stats-how-to-play-icon"
                onClick={onOpenHelp}
                className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-full transition-colors"
                title="How to Play Hazel Wordle"
                aria-label="How to Play Hazel Wordle"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            )}
            <button
              id="btn-close-stats"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="block text-xl font-black text-slate-900 font-mono">
                {stats.played}
              </span>
              <span className="text-xs uppercase font-bold text-slate-600 tracking-wider">
                Played
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="block text-xl font-black text-slate-900 font-mono">
                {winPercentage}%
              </span>
              <span className="text-xs uppercase font-bold text-slate-600 tracking-wider">
                Win %
              </span>
            </div>
          </div>

          {/* Guess Distribution */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 mb-2.5">
              Guess distribution
            </h3>
            <div className="space-y-1.5 font-mono text-sm">
              {[1, 2, 3, 4, 5, 6].map((num) => {
                const count = stats.guessDistribution[num] || 0;
                const percentage = Math.max(7, Math.round((count / maxGuessesInDist) * 100));

                return (
                  <div key={num} className="flex items-center gap-2">
                    <span className="w-3 text-slate-600 dark:text-neutral-400 font-bold text-right">{num}</span>
                    <div className="guess-dist-track flex-1 min-w-0 rounded-lg h-5 overflow-hidden flex items-center">
                      <div 
                        className={`h-full min-w-[1.5rem] max-w-full flex items-center justify-end px-2 text-xs font-bold text-white transition-all duration-500 rounded-lg ${
                          count > 0 
                            ? 'bg-emerald-600' 
                            : 'bg-slate-300 dark:bg-neutral-700'
                        }`}
                        style={{ width: `${percentage}%` }}
                      >
                        {count}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-col gap-2">
            {isCompleted && (
              <button
                id="btn-share-stats-modal"
                onClick={handleShare}
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                {copied ? <CheckCircle2 className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Share result'}</span>
              </button>
            )}

            {(() => {
              const showCurrentPaper =
                isWon ||
                stats.unlockedDiscoveryIds.includes(activeDiscovery.id) ||
                stats.solvedWordKeys.includes(
                  `${activeDiscovery.levelNumber}-${activeDiscovery.wordIndex}`
                );

              return (
                <div
                  className={
                    showCurrentPaper
                      ? 'grid grid-cols-2 gap-2'
                      : 'flex justify-center'
                  }
                >
                  <button
                    id="btn-stats-open-library"
                    onClick={() => {
                      onClose();
                      onOpenLibrary();
                    }}
                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Science shelf</span>
                  </button>

                  {showCurrentPaper && (
                    <button
                      id="btn-stats-open-paper"
                      onClick={() => {
                        onClose();
                        onOpenDiscovery();
                      }}
                      className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                    >
                      <FileText className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Current paper</span>
                    </button>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { 
  X, 
  Search, 
  BookOpen, 
  CheckCircle2, 
  Play
} from 'lucide-react';
import { Discovery } from '../types';
import { SCIENTIFIC_DISCOVERIES, JOURNAL_THEMES } from '../data/discoveries';
import { redactKeywords } from '../utils/spoilers';
import { isRepublicDiscovery, useRepublicUnlocked } from '../utils/republicUnlock';
import { RepublicUnlockCard } from './RepublicUnlockCard';

interface LibraryModalProps {
  unlockedDiscoveryIds: string[];
  focusDiscoveryId?: string | null;
  onClose: () => void;
  onSelectDiscovery: (discovery: Discovery) => void;
  onPlayWord: (discovery: Discovery) => void;
}

type PaperGroup = {
  paperId: string;
  paper: Discovery;
  words: Discovery[];
  unlockedCount: number;
};

function groupDiscoveriesByPaper(discoveries: Discovery[]): PaperGroup[] {
  const groups = new Map<string, Discovery[]>();

  for (const disc of discoveries) {
    const paperId = disc.paperId || disc.id;
    const existing = groups.get(paperId) || [];
    existing.push(disc);
    groups.set(paperId, existing);
  }

  return Array.from(groups.entries()).map(([paperId, words]) => {
    const sorted = [...words].sort(
      (a, b) => (a.wordInPaperIndex ?? a.wordIndex) - (b.wordInPaperIndex ?? b.wordIndex)
    );
    return {
      paperId,
      paper: sorted[0],
      words: sorted,
      unlockedCount: 0,
    };
  });
}

export const LibraryModal: React.FC<LibraryModalProps> = ({
  unlockedDiscoveryIds,
  focusDiscoveryId = null,
  onClose,
  onSelectDiscovery,
  onPlayWord
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const listRef = useRef<HTMLDivElement>(null);
  const [republicUnlocked, tryUnlockRepublic] = useRepublicUnlocked();

  useEffect(() => {
    if (!focusDiscoveryId) return;
    setSearchQuery('');
  }, [focusDiscoveryId]);

  useEffect(() => {
    if (!focusDiscoveryId) return;
    const frame = requestAnimationFrame(() => {
      const el =
        document.getElementById(`shelf-item-${focusDiscoveryId}`) ||
        document.getElementById(
          `shelf-paper-${SCIENTIFIC_DISCOVERIES.find(d => d.id === focusDiscoveryId)?.paperId || focusDiscoveryId}`
        );
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(frame);
  }, [focusDiscoveryId, searchQuery]);

  const filteredPaperGroups = useMemo(() => {
    const groups = groupDiscoveriesByPaper(SCIENTIFIC_DISCOVERIES);
    const query = searchQuery.toLowerCase().trim();

    return groups
      .map(group => ({
        ...group,
        unlockedCount: group.words.filter(w => unlockedDiscoveryIds.includes(w.id)).length,
      }))
      .filter(({ paper, words }) => {
        if (!republicUnlocked && isRepublicDiscovery(paper)) return false;
        if (!query) return true;
        return (
          paper.title.toLowerCase().includes(query) ||
          paper.field.toLowerCase().includes(query) ||
          paper.journal.toLowerCase().includes(query) ||
          // Only match unlocked keywords — locked words must not act as a search oracle
          words.some(
            w =>
              unlockedDiscoveryIds.includes(w.id) &&
              w.word.toLowerCase().includes(query)
          )
        );
      });
  }, [searchQuery, unlockedDiscoveryIds, republicUnlocked]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        id="library-modal-card"
        className="bg-white dark:bg-black rounded-3xl max-w-lg w-full max-h-[min(88dvh,calc(100dvh-1.5rem))] min-h-0 flex flex-col shadow-2xl border border-slate-200 dark:border-neutral-800 overflow-hidden font-circular"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/70 dark:bg-black shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-neutral-800 text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Science shelf
              </h2>
              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {unlockedDiscoveryIds.length} unlocked
              </span>
            </div>
          </div>

          <button
            id="btn-close-library"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-neutral-900 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b border-slate-100 dark:border-neutral-800 bg-white dark:bg-black shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="input-library-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, paper title, or field..."
              className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:border-slate-800 dark:focus:border-neutral-500 focus:bg-white dark:focus:bg-neutral-900 transition-all font-circular"
            />
          </div>
        </div>

        {/* Papers grouped with words inside */}
        <div
          ref={listRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-4 py-3 space-y-2"
        >
          {filteredPaperGroups.length === 0 && republicUnlocked ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              No scientific papers found.
            </div>
          ) : (
            filteredPaperGroups.map(({ paperId, paper, words, unlockedCount }) => {
              const jTheme = JOURNAL_THEMES[paper.journalCategory] || {
                badge: 'bg-slate-100 text-slate-800 border-slate-200'
              };
              const hasUnlocked = unlockedCount > 0;
              const lockedWords = words
                .filter(w => !unlockedDiscoveryIds.includes(w.id))
                .map(w => w.word);
              const safeTitle = redactKeywords(paper.title, lockedWords);

              return (
                <div
                  key={paperId}
                  id={`shelf-paper-${paperId}`}
                  className={`rounded-2xl border overflow-hidden ${
                    hasUnlocked
                      ? 'border-slate-200 dark:border-neutral-800 bg-white dark:bg-black'
                      : 'border-slate-200/80 dark:border-neutral-800 bg-slate-50/70 dark:bg-black opacity-90'
                  }`}
                >
                  <div className="px-3 py-2.5 border-b border-slate-100 dark:border-white/10 bg-slate-50/80 dark:bg-black">
                    <div className="flex items-center gap-1.5 flex-wrap mb-1">
                      <span className="text-xs font-bold text-slate-600 dark:text-neutral-400 bg-slate-100 dark:bg-neutral-900 px-1.5 py-0.5 rounded-md">
                        Paper {paper.paperIndex ?? paper.wordIndex} · L{paper.levelNumber}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-xs font-bold border ${jTheme.badge}`}>
                        {paper.journalCategory}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {paper.year}
                      </span>
                      {unlockedCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 ml-auto">
                          <CheckCircle2 className="w-3 h-3" />
                          {unlockedCount}/{words.length} unlocked
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs font-semibold text-slate-800 dark:text-neutral-100 leading-snug line-clamp-2">
                      {safeTitle}
                    </h3>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-white/10">
                    {words
                      .map((disc, wordIdx) => {
                        const isUnlocked = unlockedDiscoveryIds.includes(disc.id);
                        const isNextToSolve =
                          !isUnlocked &&
                          words
                            .slice(0, wordIdx)
                            .every(w => unlockedDiscoveryIds.includes(w.id));
                        return { disc, isUnlocked, isNextToSolve };
                      })
                      .filter(({ isUnlocked, isNextToSolve }) => isUnlocked || isNextToSolve)
                      .map(({ disc, isUnlocked, isNextToSolve }) => (
                        <div
                          key={disc.id}
                          id={`shelf-item-${disc.id}`}
                          className="px-3 py-2 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0 flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-slate-500 shrink-0">
                              W{disc.wordInPaperIndex ?? disc.wordIndex}
                            </span>
                            <span className="font-circular font-black text-sm tracking-wider text-slate-900 dark:text-neutral-100 truncate">
                              {isUnlocked ? disc.word : '...'}
                            </span>
                          </div>

                          {isUnlocked ? (
                            <button
                              id={`btn-open-disc-${disc.id}`}
                              onClick={() => {
                                onClose();
                                onSelectDiscovery(disc);
                              }}
                              className="px-2.5 py-1.5 text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-white/40 hover:bg-slate-200 dark:hover:bg-white/50 rounded-xl transition-colors flex items-center gap-1 shrink-0 touch-manipulation"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-slate-600 dark:text-white" />
                              <span>Inspect</span>
                            </button>
                          ) : isNextToSolve ? (
                            <button
                              id={`btn-play-disc-${disc.id}`}
                              onClick={() => {
                                onClose();
                                onPlayWord(disc);
                              }}
                              className="px-2.5 py-1.5 text-xs font-bold text-white bg-slate-900 dark:bg-white/40 hover:bg-slate-800 dark:hover:bg-white/50 rounded-xl transition-colors flex items-center gap-1 shadow-2xs shrink-0 touch-manipulation"
                            >
                              <Play className="w-3 h-3" />
                              <span>Solve</span>
                            </button>
                          ) : null}
                        </div>
                      ))}
                  </div>
                </div>
              );
            })
          )}
          {!republicUnlocked ? (
            <RepublicUnlockCard onUnlock={tryUnlockRepublic} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { GardenTreeState } from '../types';
import { calculateTreeProgressFromGarden } from '../data/treeProgression';
import { countBloomedPapers, countSolvedWords } from '../utils/gardenProgress';

/** Soft hazelnut glyph for the corner basket. */
export function HarvestNutGlyph({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <ellipse cx="20" cy="34" rx="10" ry="3" fill="#000" opacity="0.12" />
      <path
        d="M20 6c-5.2 1-8.8 6.2-8.4 11.6.4 4.8 3.8 8.2 8.4 8.6 4.6-.4 8-3.8 8.4-8.6C28.8 12.2 25.2 7 20 6z"
        fill="#8b4518"
      />
      <path
        d="M20 6c-5.2 1-8.8 6.2-8.4 11.6.4 4.8 3.8 8.2 8.4 8.6 4.6-.4 8-3.8 8.4-8.6C28.8 12.2 25.2 7 20 6z"
        fill="#c06a2e"
        opacity="0.35"
      />
      <path
        d="M13.2 24c2.4 3.2 6.4 4.8 10 3.8 2.2-.6 3.2-2 2.4-.2-1 2.8-4.8 4.2-8.4 3.4-3-.6-4.4-3.6-4-7z"
        fill="#e8d5b0"
      />
      <path d="M20 5.5c0-2.2 1.4-3.8 2.8-4" stroke="#6b3a14" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Withered stump + resting nuts — shown in the memory modal. */
export function WitheredHarvestIllustration({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 140" className={className} role="img" aria-label="A resting hazel stump with harvested nuts nearby">
      <defs>
        <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="80" cy="118" rx="54" ry="10" fill="#000" opacity="0.1" />
      <ellipse cx="80" cy="112" rx="48" ry="12" fill="url(#soilGrad)" />
      <ellipse cx="80" cy="108" rx="40" ry="8" fill="#a16207" opacity="0.85" />
      <rect x="0" y="0" width="160" height="70" fill="url(#skyWash)" />

      {/* Fallen dry leaves */}
      <path d="M42 104 C36 98 34 92 38 90 C44 92 46 98 42 104 Z" fill="#b45309" opacity="0.7" />
      <path d="M118 102 C124 96 128 92 124 88 C118 90 114 96 118 102 Z" fill="#d97706" opacity="0.65" />

      {/* Resting stump — the harvested tree */}
      <path d="M68 108 L70 72 Q80 66 90 72 L92 108 Z" fill="#6b4423" />
      <path d="M70 72 Q80 66 90 72 Q88 78 80 76 Q72 78 70 72 Z" fill="#4a2f18" />
      <path d="M74 88 Q80 84 86 88" stroke="#4a2f18" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M76 98 Q80 95 84 98" stroke="#4a2f18" strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* Quiet dry branch */}
      <path d="M90 78 Q108 70 118 58" stroke="#78716c" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M112 62 Q118 56 122 54" stroke="#a8a29e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="104" cy="66" r="3.5" fill="#a8a29e" opacity="0.8" />
      <circle cx="116" cy="58" r="2.8" fill="#78716c" opacity="0.7" />

      {/* Harvested nuts kept beside the stump */}
      <g transform="translate(28 86)">
        <ellipse cx="18" cy="22" rx="18" ry="6" fill="#78350f" />
        <path d="M2 16 Q4 28 18 28 Q32 28 34 16 Z" fill="#92400e" />
        <path d="M4 16 Q18 10 32 16" fill="#b45309" />
        <g transform="translate(8 8) scale(0.55)">
          <path d="M20 6c-5.2 1-8.8 6.2-8.4 11.6.4 4.8 3.8 8.2 8.4 8.6 4.6-.4 8-3.8 8.4-8.6C28.8 12.2 25.2 7 20 6z" fill="#8b4518" />
          <path d="M13.2 24c2.4 3.2 6.4 4.8 10 3.8 2.2-.6 3.2-2 2.4-.2-1 2.8-4.8 4.2-8.4 3.4-3-.6-4.4-3.6-4-7z" fill="#e8d5b0" />
        </g>
        <g transform="translate(18 6) scale(0.5) rotate(18)">
          <path d="M20 6c-5.2 1-8.8 6.2-8.4 11.6.4 4.8 3.8 8.2 8.4 8.6 4.6-.4 8-3.8 8.4-8.6C28.8 12.2 25.2 7 20 6z" fill="#a0522d" />
          <path d="M13.2 24c2.4 3.2 6.4 4.8 10 3.8 2.2-.6 3.2-2 2.4-.2-1 2.8-4.8 4.2-8.4 3.4-3-.6-4.4-3.6-4-7z" fill="#e8d5b0" />
        </g>
        <g transform="translate(26 10) scale(0.48) rotate(-12)">
          <path d="M20 6c-5.2 1-8.8 6.2-8.4 11.6.4 4.8 3.8 8.2 8.4 8.6 4.6-.4 8-3.8 8.4-8.6C28.8 12.2 25.2 7 20 6z" fill="#8b4518" />
          <path d="M13.2 24c2.4 3.2 6.4 4.8 10 3.8 2.2-.6 3.2-2 2.4-.2-1 2.8-4.8 4.2-8.4 3.4-3-.6-4.4-3.6-4-7z" fill="#e8d5b0" />
        </g>
      </g>

      {/* Soft sparkles */}
      <circle cx="128" cy="36" r="2" fill="#fbbf24" opacity="0.7" />
      <circle cx="136" cy="48" r="1.4" fill="#fde68a" opacity="0.8" />
      <circle cx="34" cy="40" r="1.6" fill="#fbbf24" opacity="0.55" />
    </svg>
  );
}

export function formatTreeSurvival(tree: GardenTreeState): {
  durationLabel: string;
  rangeLabel: string | null;
  fromLabel: string | null;
  toLabel: string | null;
  wordsLabel: string;
  nutsLabel: string;
  stageLabel: string;
} {
  const words = countSolvedWords(tree.solvedWordKeys);
  const bloomed = countBloomedPapers(tree.solvedWordKeys);
  const progress = calculateTreeProgressFromGarden(bloomed, words);
  // Growth clock: first solved word → harvest (not seed plant time).
  const startedAt = tree.firstWordSolvedAt || tree.plantedAt;
  const started = startedAt ? new Date(startedAt) : null;
  const harvested = tree.harvestedAt ? new Date(tree.harvestedAt) : null;

  const formatMoment = (date: Date) =>
    date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  let durationLabel = 'From first word to harvest';
  let rangeLabel: string | null = null;
  let fromLabel: string | null = null;
  let toLabel: string | null = null;

  if (started && harvested && !Number.isNaN(started.getTime()) && !Number.isNaN(harvested.getTime())) {
    const ms = Math.max(0, harvested.getTime() - started.getTime());
    const days = Math.floor(ms / (1000 * 60 * 60 * 24));
    const hours = Math.floor(ms / (1000 * 60 * 60));
    if (days >= 1) {
      durationLabel = days === 1 ? 'Lived 1 day' : `Lived ${days} days`;
    } else if (hours >= 1) {
      durationLabel = hours === 1 ? 'Lived 1 hour' : `Lived ${hours} hours`;
    } else {
      const mins = Math.max(1, Math.floor(ms / (1000 * 60)));
      durationLabel = mins === 1 ? 'Lived 1 minute' : `Lived ${mins} minutes`;
    }
    fromLabel = `First word · ${formatMoment(started)}`;
    toLabel = `Harvested · ${formatMoment(harvested)}`;
    rangeLabel = 'First word → harvest';
  } else if (harvested && !Number.isNaN(harvested.getTime())) {
    toLabel = `Harvested · ${formatMoment(harvested)}`;
    rangeLabel = 'First word → harvest';
  }

  const nuts = tree.nutsHarvested ?? Math.max(1, progress.nutsCount);
  return {
    durationLabel,
    rangeLabel,
    fromLabel,
    toLabel,
    wordsLabel: words === 1 ? '1 word watered' : `${words} words watered`,
    nutsLabel: nuts === 1 ? '1 hazelnut kept' : `${nuts} hazelnuts kept`,
    stageLabel: `Reached ${progress.currentStageIndex >= 6 ? 'Harvest' : 'maturity'}`,
  };
}

export interface HarvestedFruitsCornerProps {
  trees: GardenTreeState[];
  onSelectTree: (tree: GardenTreeState) => void;
}

/** Persistent harvested nuts tucked into a play-area corner. */
export const HarvestedFruitsCorner: React.FC<HarvestedFruitsCornerProps> = ({
  trees,
  onSelectTree,
}) => {
  if (trees.length === 0) return null;

  const visible = trees.slice(-3);
  const extra = trees.length - visible.length;

  return (
    <div className="absolute bottom-2 left-2 z-30 flex flex-col items-start gap-1 pointer-events-none">
      <div className="pointer-events-auto flex items-end -space-x-2">
        {visible.map((tree, index) => (
          <button
            key={tree.id}
            type="button"
            id={`btn-harvest-fruit-${tree.id}`}
            onClick={() => onSelectTree(tree)}
            className="relative rounded-2xl bg-amber-50/95 dark:bg-neutral-950 border border-amber-200/80 dark:border-neutral-700 shadow-md p-1.5 hover:scale-105 active:scale-95 transition-transform touch-manipulation cursor-pointer"
            style={{ zIndex: index + 1 }}
            aria-label={`Open harvest memory for tree ${tree.id}`}
            title="See how long this tree lived"
          >
            <HarvestNutGlyph className="w-9 h-9 sm:w-10 sm:h-10" />
            {index === visible.length - 1 && extra > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[1.25rem] h-5 px-1 rounded-full bg-amber-600 text-white text-[10px] font-black flex items-center justify-center">
                +{extra}
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="pointer-events-none text-[10px] font-bold uppercase tracking-wide text-amber-800/80 dark:text-amber-200/70 pl-1">
        Harvest
      </p>
    </div>
  );
};

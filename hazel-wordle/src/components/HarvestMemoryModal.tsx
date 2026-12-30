import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { GardenTreeState } from '../types';
import { WitheredHarvestIllustration, formatTreeSurvival } from './HarvestMemory';

export interface HarvestMemoryModalProps {
  tree: GardenTreeState;
  treeNumber: number;
  onClose: () => void;
}

export const HarvestMemoryModal: React.FC<HarvestMemoryModalProps> = ({
  tree,
  treeNumber,
  onClose,
}) => {
  const survival = formatTreeSurvival(tree);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="harvest-memory-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] cursor-pointer"
        aria-label="Close harvest memory"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-neutral-950 border border-amber-100 dark:border-neutral-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
        <div className="absolute top-3 right-3 z-10">
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/90 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300 hover:bg-slate-50 touch-manipulation cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-gradient-to-b from-amber-50 via-orange-50/40 to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-black px-5 pt-6 pb-4 flex flex-col items-center text-center">
          <WitheredHarvestIllustration className="w-48 h-40 sm:w-56 sm:h-48" />
          <p className="mt-1 text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-300">
            Harvest memory
          </p>
          <h2
            id="harvest-memory-title"
            className="mt-1 text-xl sm:text-2xl font-black text-slate-900 dark:text-neutral-50 tracking-tight"
          >
            Tree {treeNumber} rested here
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-neutral-300 max-w-sm leading-relaxed">
            This hazel grew with every word you solved, then rested after harvest — its nuts kept the story.
          </p>
        </div>

        <div className="px-5 pb-6 space-y-3">
          <div className="rounded-2xl bg-amber-50 dark:bg-neutral-900 border border-amber-200/70 dark:border-neutral-800 p-4 text-center">
            {survival.rangeLabel && (
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-700/80 dark:text-amber-300/80 mb-1.5">
                {survival.rangeLabel}
              </p>
            )}
            <p className="text-lg sm:text-xl font-black text-amber-950 dark:text-amber-100">
              {survival.durationLabel}
            </p>
            {(survival.fromLabel || survival.toLabel) && (
              <div className="mt-2.5 space-y-0.5 text-xs sm:text-sm font-medium text-amber-900/75 dark:text-amber-200/75">
                {survival.fromLabel && <p>{survival.fromLabel}</p>}
                {survival.toLabel && <p>{survival.toLabel}</p>}
              </div>
            )}
            <p className="mt-2 text-sm font-medium text-amber-900/80 dark:text-amber-200/80">
              {survival.wordsLabel} · {survival.nutsLabel}
            </p>
            <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-amber-700/70 dark:text-amber-300/70">
              {survival.stageLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-slate-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-bold text-sm hover:bg-slate-800 dark:hover:bg-white transition-colors touch-manipulation cursor-pointer"
          >
            Remember this tree
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

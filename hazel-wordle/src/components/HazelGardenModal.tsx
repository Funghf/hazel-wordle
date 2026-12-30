import React from 'react';
import { X, LayoutGrid } from 'lucide-react';
import { HazelGarden, HazelGardenProps } from './HazelGarden';

interface HazelGardenModalProps extends HazelGardenProps {
  onClose: () => void;
}

export const HazelGardenModal: React.FC<HazelGardenModalProps> = ({
  onClose,
  ...gardenProps
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200 font-circular overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="grove-modal-title"
    >
      <div
        id="grove-modal-card"
        className="bg-white dark:bg-black rounded-3xl max-w-lg w-full max-h-[92dvh] min-h-0 flex flex-col shadow-2xl overflow-hidden border border-transparent dark:border-neutral-800"
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-white dark:bg-black shrink-0 z-10 border-b border-slate-200 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <h2 id="grove-modal-title" className="text-sm sm:text-base font-black text-slate-900 dark:text-neutral-50">
              Your grove
            </h2>
          </div>
          <button
            id="btn-close-grove-modal"
            onClick={onClose}
            className="p-2 text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-neutral-900 rounded-full transition-colors touch-manipulation"
            aria-label="Close grove"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <HazelGarden {...gardenProps} variant="modal" />
        </div>
      </div>
    </div>
  );
};

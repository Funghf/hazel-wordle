import React from 'react';
import { StoryPanelWelcome } from './GroveStoryIllustrations';

interface GroveStoryModalProps {
  onClose: () => void;
}

export const GroveStoryModal: React.FC<GroveStoryModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200 font-circular"
      role="dialog"
      aria-modal="true"
      aria-labelledby="grove-story-title"
    >
      <div
        id="grove-story-card"
        className="bg-white dark:bg-black rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-transparent dark:border-neutral-800"
      >
        <StoryPanelWelcome className="w-full h-auto block" />

        <div className="px-5 pt-5 pb-5 space-y-4 text-center">
          <h2
            id="grove-story-title"
            className="text-lg font-black text-slate-900 dark:text-slate-50"
          >
            Welcome to Hazel Wordle
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            Guess science words from real research papers. Each solve waters
            your tree. Finish chapters to help it grow.
          </p>

          <button
            id="btn-start-planting"
            onClick={onClose}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm rounded-2xl transition-colors"
          >
            Start playing
          </button>
        </div>
      </div>
    </div>
  );
};

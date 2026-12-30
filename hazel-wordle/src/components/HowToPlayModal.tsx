import React from 'react';
import { X, Sprout, FileText, BookOpen, GraduationCap, Trees } from 'lucide-react';

interface HowToPlayModalProps {
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200 font-circular">
      <div 
        id="how-to-play-card"
        className="bg-white dark:bg-black rounded-3xl max-w-md w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 dark:border-neutral-800 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-emerald-50/70 dark:bg-neutral-900">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌳</span>
            <h2 className="text-base font-bold text-slate-900 dark:text-neutral-50">
              How to play
            </h2>
          </div>
          <button
            id="btn-close-how-to-play"
            onClick={onClose}
            className="p-1.5 text-slate-400 dark:text-neutral-400 hover:text-slate-800 dark:hover:text-neutral-100 hover:bg-slate-200/60 dark:hover:bg-neutral-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-5 py-4 space-y-4 text-sm text-slate-700 dark:text-neutral-300 leading-relaxed">
          {/* Tree growth intro */}
          <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-950 dark:text-emerald-100 text-sm">
              <Trees className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Your hazel tree</span>
            </div>
            <p className="text-sm text-emerald-900 dark:text-emerald-200">
              Each word you solve grows your tree from seed to harvest. At harvest, pick the nuts — the tree rests, and you can revisit its memory in your grove anytime.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-wider text-sm">
              Guessing rules
            </h3>
            <p className="text-slate-600 dark:text-neutral-400">
              Guess the 5-letter word in 6 tries. Tile colors show your progress:
            </p>

            {/* Example 1: Correct */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center text-sm">
                Y
              </div>
              <div>
                <strong className="text-slate-900 dark:text-neutral-100">Green: </strong>
                Letter is correct and in the right spot.
              </div>
            </div>

            {/* Example 2: Present */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-white font-black flex items-center justify-center text-sm">
                I
              </div>
              <div>
                <strong className="text-slate-900 dark:text-neutral-100">Amber: </strong>
                Letter is in the word, wrong spot.
              </div>
            </div>

            {/* Example 3: Absent */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-slate-400 dark:bg-neutral-800 text-white font-bold flex items-center justify-center text-sm">
                E
              </div>
              <div>
                <strong className="text-slate-900 dark:text-neutral-100">Gray: </strong>
                Letter is not in the word.
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-2xl space-y-1 text-sm text-slate-600 dark:text-neutral-400">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-neutral-100">
              <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Papers &amp; writing tips</span>
            </div>
            <p>
              Unlock discoveries from <strong className="dark:text-neutral-200">Nature</strong>, <strong className="dark:text-neutral-200">CHI</strong>, and <strong className="dark:text-neutral-200">PNAS</strong>—with writing tips.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white font-bold text-sm rounded-2xl transition-colors shadow-2xs"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

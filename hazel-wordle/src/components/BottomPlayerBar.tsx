import React from 'react';
import { BookOpen, Sparkles, ChevronUp, CheckCircle2, FlaskConical } from 'lucide-react';
import { Discovery } from '../types';

interface BottomPlayerBarProps {
  activeDiscovery: Discovery;
  isUnlocked: boolean;
  onOpenDiscovery: () => void;
  onOpenWritingLab: () => void;
}

export const BottomPlayerBar: React.FC<BottomPlayerBarProps> = ({
  activeDiscovery,
  isUnlocked,
  onOpenDiscovery,
  onOpenWritingLab
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-3 py-1">
      <div 
        id="bottom-knowledge-bar"
        className="w-full bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-2.5 sm:p-3 shadow-md flex items-center justify-between gap-2.5 transition-all hover:border-slate-300"
      >
        {/* Left: Scientific Paper Icon & Title */}
        <div 
          onClick={onOpenDiscovery}
          className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-700 shrink-0 group-hover:scale-105 transition-transform">
            <FlaskConical className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                {isUnlocked ? 'Decoded Discovery' : 'Target Discovery'}
              </span>
              {isUnlocked && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              )}
            </div>

            <p className="text-xs font-bold text-slate-900 truncate">
              {activeDiscovery.title}
            </p>
            <p className="text-[10px] text-slate-500 truncate hidden xs:block">
              {activeDiscovery.journal} • {activeDiscovery.field}
            </p>
          </div>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            id="btn-bottom-bar-open-card"
            onClick={onOpenDiscovery}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {isUnlocked ? 'Inspect Paper' : 'Preview Paper'}
            </span>
            <ChevronUp className="w-3.5 h-3.5 sm:hidden" />
          </button>
        </div>
      </div>
    </div>
  );
};

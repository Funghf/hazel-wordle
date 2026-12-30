import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Sprout, Trees, Flower2 } from 'lucide-react';
import { TreeProgress } from '../types';
import { TREE_STAGES } from '../data/treeProgression';
import { sounds } from '../utils/audio';
import { HazelPlantSvg } from './HazelPlantSvg';

interface HazelTreeProps {
  progress: TreeProgress;
  onOpenGardenModal?: () => void;
  compact?: boolean;
}

export const HazelTree: React.FC<HazelTreeProps> = ({
  progress,
  onOpenGardenModal,
  compact = false
}) => {
  const [isWiggling, setIsWiggling] = useState(false);
  const currentStage = TREE_STAGES[progress.currentStageIndex] || TREE_STAGES[0];
  const nextStage = TREE_STAGES[progress.currentStageIndex + 1];

  const handleTreeTap = () => {
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 500);
    sounds.playTileFlip();
  };

  if (compact) {
    return (
      <button
        id="btn-compact-tree"
        onClick={onOpenGardenModal || handleTreeTap}
        className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-emerald-50/90 hover:bg-emerald-100 border border-emerald-200/90 text-emerald-900 transition-all font-circular text-xs active:scale-95 cursor-pointer shadow-2xs"
        title="View Hazel Tree Garden & Level Expedition"
      >
        <span className="text-base">{currentStage.emoji}</span>
        <div className="flex flex-col items-start text-left">
          <span className="font-bold text-[11px] leading-tight text-emerald-950">
            {currentStage.name}
          </span>
          <span className="text-[9px] text-emerald-700 font-medium">
            {progress.treeHeightMeters}m · {progress.totalWins} solved
          </span>
        </div>
      </button>
    );
  }

  return (
    <div
      id="hazel-tree-card"
      className="bg-gradient-to-b from-emerald-50/70 via-white to-amber-50/40 rounded-3xl border border-emerald-200/80 p-4 sm:p-5 shadow-xs relative overflow-hidden font-circular transition-all"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute -right-12 -top-12 w-36 h-36 bg-emerald-200/40 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-36 h-36 bg-amber-200/30 rounded-full blur-2xl pointer-events-none" />

      {/* Header Info */}
      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Your Living Hazel Tree
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-950 text-[11px] font-extrabold border border-emerald-300">
                Stage {progress.currentStageIndex + 1}/{TREE_STAGES.length}
              </span>
            </div>
            <p className="text-xs text-emerald-900 font-medium">
              {currentStage.subtitle}
            </p>
          </div>
        </div>

        {onOpenGardenModal && (
          <button
            id="btn-open-tree-garden"
            onClick={onOpenGardenModal}
            className="px-3.5 py-1.5 text-xs sm:text-sm font-bold text-emerald-950 bg-emerald-100 hover:bg-emerald-200 active:bg-emerald-300 rounded-xl transition-colors flex items-center gap-1.5 border border-emerald-300 cursor-pointer shadow-2xs"
          >
            <Trees className="w-4 h-4 text-emerald-700" />
            <span>Expedition Map</span>
          </button>
        )}
      </div>

      {/* Tree Visualization Stage Vector Card */}
      <div
        onClick={handleTreeTap}
        className={`
          my-2 py-4 px-3 rounded-2xl bg-slate-900 border border-emerald-500/30 flex flex-col items-center justify-center cursor-pointer select-none transition-all duration-300 relative overflow-hidden shadow-inner text-white
          ${isWiggling ? 'scale-[1.02] ring-2 ring-emerald-400/50' : 'hover:border-emerald-400/50'}
        `}
      >
        {/* Soft Ambient Vector Glow */}
        <div className="absolute w-32 h-32 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />

        {/* Botanical SVG Artwork */}
        <motion.div
          className="relative flex items-center justify-center h-32 w-32"
          animate={isWiggling ? { rotate: [-2, 2, -2, 0], scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.4 }}
        >
          <HazelPlantSvg
            stageIndex={progress.currentStageIndex}
            stageProgress={progress.stageProgress}
            stageStep={progress.stageStep}
            idPrefix="tree"
          />
        </motion.div>

        <div className="mt-2 text-center">
          <span className="text-sm font-bold text-white block">
            {currentStage.name}
          </span>
          <p className="text-xs text-slate-300 max-w-xs mt-0.5 leading-snug font-normal">
            {currentStage.description}
          </p>
        </div>
      </div>

      {/* Stats Badges Grid */}
      <div className="grid grid-cols-3 gap-2 my-2.5 text-center">
        <div className="bg-white border border-slate-200 rounded-2xl p-2.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
            Height
          </span>
          <span className="text-sm sm:text-base font-black text-slate-900">
            {progress.treeHeightMeters}m
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-2.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
            Leaves
          </span>
          <span className="text-sm sm:text-base font-black text-emerald-800">
            🍃 {progress.leavesCount}
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-2.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
            Hazelnuts
          </span>
          <span className="text-sm sm:text-base font-black text-amber-800">
            🌰 {progress.nutsCount}
          </span>
        </div>
      </div>

      {/* Growth Progress Bar */}
      <div className="mt-2.5 pt-2 border-t border-emerald-100">
        <div className="flex justify-between items-center text-xs mb-1 font-semibold">
          <span className="text-slate-700">
            {nextStage ? `Next Evolution: ${nextStage.name}` : 'Grand Master Canopy Reached!'}
          </span>
          <span className="font-bold text-emerald-900">
            {progress.progressToNextStage}%
          </span>
        </div>
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div
            className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-700 rounded-full transition-all duration-500"
            style={{ width: `${progress.progressToNextStage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Droplets, Trophy } from 'lucide-react';
import { TreeProgress } from '../types';
import { wordsUntilNextStage, TREE_STAGES, STEPS_PER_PLANT_STAGE } from '../data/treeProgression';
import { HazelPlantSvg } from './HazelPlantSvg';
import { sounds } from '../utils/audio';

interface TreeNourishmentAnimationProps {
  treeProgress: TreeProgress;
  totalBloomedCount?: number;
  isStageEvolved?: boolean;
  /** Flush into a parent dark panel (no second card chrome) */
  embedded?: boolean;
  /** Show a brief water +1 pulse (celebration after a solved word). */
  showWaterPlusOne?: boolean;
}

type GrowPhase = 'idle' | 'before' | 'burst' | 'after';

export const TreeNourishmentAnimation: React.FC<TreeNourishmentAnimationProps> = ({
  treeProgress,
  totalBloomedCount = 1,
  isStageEvolved = false,
  embedded = false,
  showWaterPlusOne = false,
}) => {
  const stage = TREE_STAGES[treeProgress.currentStageIndex] || TREE_STAGES[0];
  const nextStage = TREE_STAGES[treeProgress.currentStageIndex + 1];
  const prevStageIndex = Math.max(0, treeProgress.currentStageIndex - 1);

  const [phase, setPhase] = useState<GrowPhase>(isStageEvolved ? 'before' : 'idle');
  const [waterPlusVisible, setWaterPlusVisible] = useState(showWaterPlusOne);

  useEffect(() => {
    if (!showWaterPlusOne) {
      setWaterPlusVisible(false);
      return;
    }
    setWaterPlusVisible(true);
    const hideTimer = window.setTimeout(() => setWaterPlusVisible(false), 2000);
    return () => window.clearTimeout(hideTimer);
  }, [showWaterPlusOne]);

  useEffect(() => {
    if (!isStageEvolved) return;

    sounds.playTreeGrowth();

    const burstTimer = window.setTimeout(() => setPhase('burst'), 700);
    const afterTimer = window.setTimeout(() => {
      setPhase('after');
      sounds.playTreeGrowth();
    }, 1150);

    return () => {
      window.clearTimeout(burstTimer);
      window.clearTimeout(afterTimer);
    };
  }, [isStageEvolved]);

  const showingNewStage = phase === 'after' || phase === 'idle';
  const displayStageIndex = showingNewStage
    ? treeProgress.currentStageIndex
    : prevStageIndex;
  const displayStep = showingNewStage
    ? treeProgress.stageStep
    : STEPS_PER_PLANT_STAGE;
  const displayProgress = showingNewStage
    ? treeProgress.stageProgress
    : 1;

  const plantSize = embedded
    ? 'w-20 h-20 sm:w-24 sm:h-24 my-0'
    : 'w-28 h-28 sm:w-36 sm:h-36 my-1';
  const auraSize = embedded ? 'w-20 h-20' : 'w-28 h-28';

  return (
    <div
      id="tree-nourishment-visual"
      className={
        embedded
          ? 'relative w-full overflow-hidden select-none text-white font-circular px-3 pb-2.5 pt-0.5'
          : 'relative w-full rounded-2xl bg-black border border-slate-800 p-3 overflow-hidden select-none shadow-lg text-white font-circular'
      }
    >
      {/* Floating Starlight Spores */}
      {[
        { x: '18%', y: '25%', delay: 0.1, size: 3 },
        { x: '82%', y: '30%', delay: 0.3, size: 2.5 },
        { x: '25%', y: '65%', delay: 0.5, size: 2 },
        { x: '75%', y: '70%', delay: 0.2, size: 3.5 },
        { x: '50%', y: '20%', delay: 0.4, size: 2 },
      ].map((spore, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-emerald-300 pointer-events-none"
          style={{
            left: spore.x,
            top: spore.y,
            width: spore.size,
            height: spore.size,
            boxShadow: '0 0 8px #34d399',
          }}
          animate={{
            y: [-4, 4, -4],
            opacity: [0.3, 0.9, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: spore.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Stage-up growth burst particles */}
      {isStageEvolved && phase !== 'before' && (
        <>
          {[
            { x: -28, y: -36, delay: 0 },
            { x: 24, y: -40, delay: 0.05 },
            { x: -8, y: -48, delay: 0.1 },
            { x: 16, y: -28, delay: 0.08 },
            { x: -34, y: -18, delay: 0.12 },
            { x: 32, y: -22, delay: 0.04 },
            { x: 0, y: -52, delay: 0.06 },
            { x: -18, y: -44, delay: 0.14 },
          ].map((p, i) => (
            <motion.div
              key={`burst-${i}`}
              className="absolute left-1/2 top-[42%] pointer-events-none rounded-full bg-emerald-300"
              style={{ width: 4, height: 4, boxShadow: '0 0 10px #6ee7b7' }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
              animate={{
                opacity: [0, 1, 0],
                x: p.x,
                y: p.y,
                scale: [0.4, 1.3, 0.2],
              }}
              transition={{ duration: 0.9, delay: p.delay, ease: 'easeOut' }}
            />
          ))}
        </>
      )}

      {/* Main Botanical Display */}
      <div className="flex flex-col items-center justify-center relative">
        <div className={`relative flex items-center justify-center ${plantSize}`}>
          {/* Glowing Aura Ring — stronger during stage evolve */}
          <motion.div
            className={`absolute rounded-full bg-emerald-500/20 blur-xl pointer-events-none ${auraSize}`}
            animate={
              isStageEvolved
                ? {
                    scale: phase === 'burst' ? [1, 1.55, 1.2] : [0.95, 1.25, 0.95],
                    opacity: phase === 'burst' ? [0.5, 1, 0.7] : [0.45, 0.85, 0.45],
                  }
                : {
                    scale: [0.9, 1.15, 0.9],
                    opacity: [0.4, 0.8, 0.4],
                  }
            }
            transition={
              isStageEvolved && phase === 'burst'
                ? { duration: 0.55, ease: 'easeOut' }
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
          />

          {/* Flash ring on stage morph */}
          {isStageEvolved && phase === 'burst' && (
            <motion.div
              className={`absolute rounded-full border-2 border-emerald-300/80 pointer-events-none ${auraSize}`}
              initial={{ scale: 0.6, opacity: 0.9 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          )}

          {/* Botanical SVG — morph previous → new stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${displayStageIndex}-${displayStep}-${showingNewStage ? 'new' : 'old'}`}
              className="w-full h-full"
              initial={
                isStageEvolved
                  ? showingNewStage
                    ? { scale: 0.55, opacity: 0, y: 14 }
                    : { scale: 0.9, opacity: 0 }
                  : { scale: 0.85, opacity: 0 }
              }
              animate={
                isStageEvolved && !showingNewStage
                  ? {
                      scale: phase === 'burst' ? [1, 1.18, 1.08] : [0.92, 1.02, 1],
                      opacity: 1,
                      y: phase === 'burst' ? -6 : 0,
                    }
                  : {
                      scale: 1,
                      opacity: 1,
                      y: 0,
                    }
              }
              exit={
                isStageEvolved
                  ? { scale: 1.2, opacity: 0, y: -10, filter: 'brightness(1.6)' }
                  : { opacity: 0 }
              }
              transition={
                showingNewStage
                  ? { type: 'spring', stiffness: 220, damping: 16, mass: 0.8 }
                  : { duration: phase === 'burst' ? 0.45 : 0.7, ease: 'easeOut' }
              }
            >
              <HazelPlantSvg
                stageIndex={displayStageIndex}
                stageProgress={displayProgress}
                stageStep={displayStep}
                idPrefix={`nourish-${displayStageIndex}`}
                className="w-full h-full drop-shadow-md"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tree Growth Progress Card */}
        <div
          className={`w-full mt-1 ${
            embedded ? '' : 'bg-black rounded-xl px-2.5 py-2 border border-slate-700'
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg border border-slate-600 text-[11px] font-bold text-slate-200">
              Height {treeProgress.treeHeightMeters}m
            </span>
            <span className="relative inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border border-emerald-500/40 text-[11px] font-bold text-emerald-300">
              <Droplets className="w-3 h-3 text-sky-300" aria-hidden="true" />
              {treeProgress.solvedWords}
              <AnimatePresence>
                {waterPlusVisible && (
                  <motion.span
                    key="water-plus-one"
                    className="absolute -top-2.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-black leading-none shadow-md pointer-events-none"
                    initial={{ opacity: 0, y: 6, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                    aria-label="Watered plus one"
                  >
                    +1
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg border border-slate-600 text-[11px] font-bold text-slate-200">
              {nextStage
                ? `${wordsUntilNextStage(treeProgress.solvedWords)} words to ${nextStage.name}`
                : 'Celestial!'}
            </span>
          </div>
        </div>

        {/* Stage Evolved Milestone */}
        {isStageEvolved && (
          <motion.div
            className="w-full mt-2 p-2 bg-amber-500/20 border border-amber-400/50 rounded-xl flex items-center justify-center gap-1.5 text-xs text-amber-200 font-bold"
            initial={{ scale: 0.85, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>
              Evolved to {stage.name}! {stage.emoji}
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

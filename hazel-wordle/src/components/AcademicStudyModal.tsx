import React, { useState, useEffect } from 'react';
import { 
  RotateCcw, 
  ArrowRight, 
  Lightbulb, 
  BookMarked
} from 'lucide-react';
import { Discovery } from '../types';
import { ACADEMIC_DISCIPLINE_COLORS, JOURNAL_THEMES } from '../data/discoveries';
import { sounds } from '../utils/audio';
import { redactKeywords } from '../utils/spoilers';

interface AcademicStudyModalProps {
  discovery: Discovery;
  levelNumber: number;
  wordIndex: number;
  /** When false, never reveal the answer letters or word-bearing quotes. */
  isSolved?: boolean;
  onRetryWord: () => void;
  onNextWord: () => void;
  onClose: () => void;
}

const STUDY_DURATION_SECONDS = 30;

export const AcademicStudyModal: React.FC<AcademicStudyModalProps> = ({
  discovery,
  levelNumber,
  wordIndex,
  isSolved = false,
  onRetryWord,
  onNextWord,
  onClose
}) => {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(STUDY_DURATION_SECONDS);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const disciplineTheme = ACADEMIC_DISCIPLINE_COLORS[discovery.field] || {
    bg: 'bg-emerald-50',
    text: 'text-emerald-900',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-800'
  };

  const journalTheme = JOURNAL_THEMES[discovery.journalCategory] || {
    name: discovery.journalCategory,
    badge: 'bg-slate-100 text-slate-800 border-slate-200',
    color: 'text-slate-700',
    iconLabel: discovery.journalCategory
  };

  useEffect(() => {
    if (secondsRemaining <= 0) {
      setIsCompleted(true);
      sounds.playUnlock();
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsCompleted(true);
          sounds.playUnlock();
          return 0;
        }
        if (prev <= 5) {
          sounds.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsRemaining]);

  const word = discovery.word.toUpperCase();
  const hideAnswer = !isSolved;
  const hideList = hideAnswer ? [word] : [];
  const blankSlots = Array.from({ length: word.length });

  const progressPercent = ((STUDY_DURATION_SECONDS - secondsRemaining) / STUDY_DURATION_SECONDS) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        id="academic-study-card"
        className="bg-white dark:bg-black rounded-3xl max-w-xl w-full max-h-[92dvh] shadow-2xl overflow-hidden flex flex-col font-circular animate-in zoom-in-95 duration-200 border border-transparent dark:border-neutral-800"
      >
        {/* Header — light study card style */}
        <div className="bg-rose-50 border-b border-rose-200 p-4 sm:p-5 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-rose-600 text-white font-mono font-black text-lg flex items-center justify-center shadow-xs shrink-0">
              ?
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  Study room
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Level {levelNumber} · Word {wordIndex}
                </span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${journalTheme.badge}`}>
                  {discovery.journal}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 mt-1 flex items-center gap-1.5 flex-wrap">
                <span>Review:</span>
                <span className="inline-flex items-center gap-1 font-mono" aria-label={hideAnswer ? 'Answer hidden until solved' : word}>
                  {hideAnswer
                    ? blankSlots.map((_, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center justify-center min-w-[1.5rem] h-7 px-1.5 rounded-md bg-rose-100 text-rose-400 text-base tracking-wider"
                        >
                          •
                        </span>
                      ))
                    : word.split('').map((letter, idx) => (
                        <span
                          key={`${letter}-${idx}`}
                          className="inline-flex items-center justify-center min-w-[1.5rem] h-7 px-1.5 rounded-md bg-rose-600 text-white text-base tracking-wider"
                        >
                          {letter}
                        </span>
                      ))}
                </span>
              </h2>
            </div>
          </div>

          {/* Progress bar line */}
          <div className="w-full bg-rose-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-rose-400 to-emerald-400 transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-xs sm:text-sm text-slate-600 font-medium mt-1">
            <span>{isCompleted ? '✓ Study complete' : 'Read before continuing'}</span>
            <span>{progressPercent.toFixed(0)}%</span>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-slate-800 dark:text-neutral-200 text-sm flex-1">
          {/* Breakthrough Paper Card */}
          <div className="bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border shrink-0 ${disciplineTheme.badge}`}>
                {discovery.field}
              </span>
              <span className="text-sm text-slate-500 dark:text-neutral-400 font-medium min-w-0">{discovery.institution}</span>
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-neutral-50 leading-snug">
              {redactKeywords(discovery.title, hideList)}
            </h3>

            <p className="text-sm text-slate-600 dark:text-neutral-300 leading-relaxed">
              {redactKeywords(discovery.breakthroughSummary, hideList)}
            </p>

            <div className="pt-2 border-t border-slate-200/80 dark:border-neutral-700 flex items-start gap-2 text-sm text-emerald-900 dark:text-emerald-100 bg-emerald-50/80 dark:bg-emerald-950/50 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
              <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold text-emerald-950 dark:text-emerald-200">Key Impact: </strong>
                {redactKeywords(discovery.keyTakeaway, hideList)}
              </div>
            </div>
          </div>

          {/* Academic Writing Tip & Exemplar */}
          <div className="bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/90 dark:border-amber-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wide">
              <BookMarked className="w-4 h-4 text-amber-700 dark:text-amber-300" />
              {redactKeywords(discovery.academicWriting.concept, hideList)}
            </div>
            <p className="text-sm text-amber-950 dark:text-amber-50 leading-relaxed">
              {redactKeywords(discovery.academicWriting.explanation, hideList)}
            </p>
            <div className="bg-white/90 dark:bg-neutral-900 p-2.5 rounded-xl border border-amber-200 dark:border-neutral-700 text-sm italic text-slate-700 dark:text-neutral-200 font-serif">
              &ldquo;{redactKeywords(discovery.academicWriting.exemplarSentence, hideList)}&rdquo;
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-2.5 shrink-0">
          <button
            id="btn-retry-word"
            onClick={() => {
              sounds.playUnlock();
              onRetryWord();
            }}
            disabled={!isCompleted}
            className={`w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-md hover:shadow-lg'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            {isCompleted ? 'Retry' : `Wait ${secondsRemaining}s`}
          </button>

          <button
            id="btn-next-word-after-study"
            onClick={() => {
              sounds.playUnlock();
              onNextWord();
            }}
            disabled={!isCompleted}
            className={`w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
              isCompleted
                ? 'bg-slate-900 hover:bg-slate-800 active:scale-95 text-white shadow-md'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Next Word</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

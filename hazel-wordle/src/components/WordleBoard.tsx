import React from 'react';
import { TileStatus, GuessRow } from '../types';

interface WordleBoardProps {
  rows: GuessRow[];
  currentRowIndex: number;
  currentGuess: string;
  isShaking: boolean;
  isWon?: boolean;
  isCompleted?: boolean;
}

export const WordleBoard: React.FC<WordleBoardProps> = ({
  rows,
  currentRowIndex,
  currentGuess,
  isShaking,
  isWon = false,
  isCompleted = false
}) => {
  return (
    <div className="wordle-board-shell">
      <div className="wordle-board-grid">
      {rows.map((row, rowIndex) => {
        const isCurrentRow = rowIndex === currentRowIndex && !isCompleted;
        const rowLetters = isCurrentRow
          ? currentGuess.padEnd(5, ' ').split('')
          : row.letters.padEnd(5, ' ').split('');

        const isRowShaking = isCurrentRow && isShaking;
        const isWinningRow = isWon && rowIndex === currentRowIndex - 1;

        return (
          <div
            key={rowIndex}
            id={`wordle-row-${rowIndex}`}
            className={`wordle-board-row ${isRowShaking ? 'animate-shake' : ''}`}
          >
            {rowLetters.map((char, colIndex) => {
              const letter = char.trim();
              const status: TileStatus = row.isSubmitted
                ? row.evaluations[colIndex]
                : letter
                ? 'tbd'
                : 'empty';

              let tileStyle = 'bg-white dark:bg-black border-2 border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-slate-100';
              let animStyle = '';

              if (row.isSubmitted) {
                if (status === 'correct') {
                  tileStyle = 'bg-emerald-600 border-emerald-600 text-white font-extrabold shadow-xs';
                } else if (status === 'present') {
                  tileStyle = 'bg-amber-500 border-amber-500 text-white font-extrabold shadow-xs';
                } else if (status === 'absent') {
                  tileStyle = 'bg-slate-400 dark:bg-neutral-800 border-slate-400 dark:border-neutral-800 text-white font-bold';
                }
                animStyle = 'animate-flip';
                if (isWinningRow) {
                  animStyle += ' animate-bounce-win';
                }
              } else if (letter) {
                tileStyle = 'bg-white dark:bg-neutral-900 border-2 border-slate-800 dark:border-neutral-300 text-slate-900 dark:text-neutral-50 font-bold scale-[1.03] shadow-xs';
                animStyle = 'animate-pop';
              }

              const delay = row.isSubmitted ? `${colIndex * 100}ms` : '0ms';

              return (
                <div
                  key={colIndex}
                  id={`tile-${rowIndex}-${colIndex}`}
                  style={{ animationDelay: delay }}
                  className={`
                    wordle-tile
                    font-circular font-black
                    rounded-xl sm:rounded-2xl transition-transform duration-150
                    touch-manipulation select-none
                    ${tileStyle}
                    ${animStyle}
                  `}
                >
                  {letter}
                </div>
              );
            })}
          </div>
        );
      })}
      </div>
    </div>
  );
};

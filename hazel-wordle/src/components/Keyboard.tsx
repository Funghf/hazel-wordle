import React from 'react';
import { Delete } from 'lucide-react';
import { TileStatus } from '../types';
import { sounds } from '../utils/audio';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  onEnter: () => void;
  onDelete: () => void;
  letterStatuses: { [key: string]: TileStatus };
  disabled?: boolean;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

/** Taller tap target on phones; ::before expands the hit area into the gaps. */
const KEY_BOX = `
  relative h-14 sm:h-[3.25rem] lg:h-11 xl:h-12
  min-w-0 min-h-14 sm:min-h-0
  flex items-center justify-center
  rounded-lg sm:rounded-xl
  leading-none pb-[3px] dark:pb-0
  transition-all duration-75
  touch-manipulation
  overflow-hidden
  before:absolute before:content-[''] before:-inset-y-1.5 before:-inset-x-[3px] sm:before:inset-0
`;

/** Light-mode 3D press; dark mode keeps flat outline keys. */
const LIGHT_KEY_3D =
  'border-b-[3px] shadow-2xs active:translate-y-[2px] active:border-b-[1px] dark:border-b dark:shadow-none dark:active:translate-y-0 dark:active:scale-[0.97]';

export const Keyboard: React.FC<KeyboardProps> = ({
  onKeyPress,
  onEnter,
  onDelete,
  letterStatuses,
  disabled = false
}) => {
  const getKeyStyle = (key: string) => {
    const status = letterStatuses[key];
    if (status === 'correct') {
      return `bg-emerald-600 text-white border border-emerald-600 border-b-emerald-800 hover:bg-emerald-500 active:bg-emerald-600 ${LIGHT_KEY_3D}`;
    }
    if (status === 'present') {
      return `bg-amber-500 dark:bg-amber-600 text-white border border-amber-500 dark:border-amber-600 border-b-amber-700 dark:border-b-amber-600 hover:bg-amber-400 dark:hover:bg-amber-500 ${LIGHT_KEY_3D}`;
    }
    if (status === 'absent') {
      return `bg-slate-200 text-slate-400 border-slate-200 border-b-slate-300 opacity-60 active:translate-y-[1px] active:border-b-[1px] ${LIGHT_KEY_3D} dark:bg-transparent dark:text-white/35 dark:border-slate-300 dark:border-white/15 dark:opacity-70`;
    }
    // Default — white 3D keys in light mode; outlined in dark mode
    return `bg-white text-slate-900 border border-slate-200 border-b-slate-300 hover:bg-slate-50 active:bg-slate-100 ${LIGHT_KEY_3D} dark:bg-transparent dark:text-white dark:border-white/45 dark:hover:bg-white/10 dark:active:bg-white/15`;
  };

  const handleKeyClick = (key: string) => {
    if (disabled) return;
    if (key === 'ENTER') {
      onEnter();
    } else if (key === 'CLEAR' || key === 'BACKSPACE') {
      sounds.playDelete();
      onDelete();
    } else {
      sounds.playKeyPress();
      onKeyPress(key);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto px-0.5 sm:px-2 pb-0.5 sm:pb-1 pt-0.5 select-none flex flex-col gap-1.5 sm:gap-1.5 shrink-0 touch-manipulation">
      {/* Row 1: 10 Keys (Q to P) */}
      <div className="flex justify-center gap-[3px] sm:gap-1.5 w-full">
        {KEYBOARD_ROWS[0].map((key) => {
          const keyStyle = getKeyStyle(key);
          return (
            <button
              key={key}
              id={`key-${key.toLowerCase()}`}
              type="button"
              onClick={() => handleKeyClick(key)}
              disabled={disabled}
              className={`${KEY_BOX} flex-1 text-sm xs:text-base sm:text-lg font-circular font-black ${keyStyle}`}
            >
              {key}
            </button>
          );
        })}
      </div>

      {/* Row 2: 9 Keys (A to L) + CLEAR to the right of L (Total 10 items) */}
      <div className="flex justify-center gap-[3px] sm:gap-1.5 w-full">
        {KEYBOARD_ROWS[1].map((key) => {
          const keyStyle = getKeyStyle(key);
          return (
            <button
              key={key}
              id={`key-${key.toLowerCase()}`}
              type="button"
              onClick={() => handleKeyClick(key)}
              disabled={disabled}
              className={`${KEY_BOX} flex-1 text-sm xs:text-base sm:text-lg font-circular font-black ${keyStyle}`}
            >
              {key}
            </button>
          );
        })}

        {/* CLEAR Button to the right of L */}
        <button
          key="CLEAR"
          id="key-clear"
          type="button"
          onClick={() => handleKeyClick('CLEAR')}
          disabled={disabled}
          aria-label="Clear letter"
          title="Clear / Delete Letter"
          className={`${KEY_BOX} flex-1
            bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800
            border border-slate-300 border-b-slate-400
            ${LIGHT_KEY_3D}
            dark:bg-transparent dark:hover:bg-white/10 dark:active:bg-white/15 dark:text-white
            dark:border-white/45
          `}
        >
          <Delete className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-slate-700 dark:text-white" />
        </button>
      </div>

      {/* Row 3: 7 Keys (Z to M aligned with A to J) + Wide ENTER to the right of M (Total 10 width units) */}
      <div className="flex justify-center gap-[3px] sm:gap-1.5 w-full">
        {KEYBOARD_ROWS[2].map((key) => {
          const keyStyle = getKeyStyle(key);
          return (
            <button
              key={key}
              id={`key-${key.toLowerCase()}`}
              type="button"
              onClick={() => handleKeyClick(key)}
              disabled={disabled}
              className={`${KEY_BOX} flex-1 text-sm xs:text-base sm:text-lg font-circular font-black ${keyStyle}`}
            >
              {key}
            </button>
          );
        })}

        {/* Wide ENTER Button to the right of M spanning columns 8, 9, 10 */}
        <button
          key="ENTER"
          id="key-enter"
          type="button"
          onClick={() => handleKeyClick('ENTER')}
          disabled={disabled}
          aria-label="Submit Guess"
          title="Submit Word"
          className={`${KEY_BOX} flex-[3]
            text-sm sm:text-base font-circular font-black tracking-wider uppercase
            bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white
            border border-emerald-600 border-b-emerald-800
            ${LIGHT_KEY_3D}
          `}
        >
          <span>ENTER</span>
        </button>
      </div>
    </div>
  );
};

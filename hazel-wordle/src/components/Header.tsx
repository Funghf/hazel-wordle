import React, { useEffect, useState } from 'react';
import { 
  BarChart2, 
  BookOpen, 
  Sprout, 
  Menu, 
  X, 
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  LayoutGrid,
  Lightbulb,
  Moon,
  Sun,
  Settings,
} from 'lucide-react';
import { TreeProgress } from '../types';
import { sounds } from '../utils/audio';
import {
  applyTheme,
  getPreferredTheme,
  toggleTheme,
  type HazelTheme,
} from '../utils/theme';

interface HeaderProps {
  treeProgress: TreeProgress;
  totalWordsBloomed: number;
  onOpenGrove?: () => void;
  onOpenStats: () => void;
  onOpenLibrary: () => void;
  onShowHint?: () => void;
  unlockedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  treeProgress,
  totalWordsBloomed,
  onOpenGrove,
  onOpenStats,
  onOpenLibrary,
  onShowHint,
  unlockedCount
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => sounds.getMuted());
  const [theme, setTheme] = useState<HazelTheme>('light');

  useEffect(() => {
    const preferred = getPreferredTheme();
    setTheme(preferred);
    applyTheme(preferred);
  }, []);

  const handleToggleSound = () => {
    const nextMuted = sounds.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleToggleTheme = () => {
    setTheme(current => toggleTheme(current));
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setSettingsOpen(false);
  };

  return (
    <>
      <header className="w-full bg-white dark:bg-black border-b border-slate-200 dark:border-neutral-800 sticky top-0 z-30 px-3 sm:px-6 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 sm:pb-2.5 shadow-xs font-circular">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand */}
          <div 
            onClick={onOpenGrove}
            className="flex items-center gap-2.5 sm:gap-3.5 cursor-pointer select-none group"
            title="Your grove"
          >
            <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform" aria-hidden>
              🌰
            </span>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-slate-50 uppercase leading-none">
                Hazel Wordle
              </h1>
            </div>
          </div>

          {/* Hint + Menu */}
          <div className="flex items-center gap-1.5">
            {onShowHint && (
              <button
                id="btn-show-clue-hint"
                onClick={onShowHint}
                className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900 active:bg-slate-200 dark:active:bg-neutral-800 rounded-xl transition-colors border border-slate-200 dark:border-neutral-800"
                title="Show clue"
                aria-label="Show clue"
              >
                <Lightbulb className="w-4 h-4 text-amber-500" />
              </button>
            )}

            <button
              id="btn-menu"
              onClick={() => {
                setMenuOpen(!menuOpen);
                setSettingsOpen(false);
              }}
              className="p-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900 rounded-xl transition-colors border border-slate-200 dark:border-neutral-800"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/70 backdrop-blur-xs flex flex-col justify-start pt-[calc(3.5rem+env(safe-area-inset-top))] p-3 animate-in fade-in duration-150"
          onClick={closeMenu}
        >
          <div 
            className="bg-white dark:bg-black rounded-3xl p-4 shadow-2xl border border-slate-200 dark:border-neutral-800 space-y-2 font-circular animate-in slide-in-from-top-4 duration-200 max-w-md ml-auto mr-0 sm:mr-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header info */}
            <div className="flex items-start justify-between gap-6 pb-3 border-b border-slate-100 dark:border-neutral-800">
              <div className="min-w-0 flex-1 pr-2">
                <h3 className="text-sm font-black text-slate-900 dark:text-slate-50">
                  {settingsOpen ? 'Settings' : 'Hazel Wordle'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-snug">
                  {settingsOpen
                    ? 'Stats, theme & sound'
                    : 'Words from real research papers.'}
                </p>
              </div>
              {!settingsOpen && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-200 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-black shrink-0 ml-auto">
                  <Sprout className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                  <span>{totalWordsBloomed}</span>
                </div>
              )}
            </div>

            {/* Menu Items */}
            <div className="space-y-1.5 pt-1">
              {settingsOpen ? (
                <>
                  <button
                    id="btn-menu-settings-back"
                    onClick={() => setSettingsOpen(false)}
                    className="w-full p-2.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-neutral-900 text-left flex items-center gap-2 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Back</span>
                  </button>

                  <button
                    id="btn-menu-stats"
                    onClick={() => {
                      closeMenu();
                      onOpenStats();
                    }}
                    className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-neutral-900/90 hover:bg-slate-100 dark:hover:bg-neutral-900 text-left flex items-center justify-between border border-slate-200 dark:border-neutral-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 dark:bg-neutral-800 text-white flex items-center justify-center">
                        <BarChart2 className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block">Statistics</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          Win rate & tree stage
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    id="btn-menu-theme"
                    onClick={handleToggleTheme}
                    className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-neutral-900/90 hover:bg-slate-100 dark:hover:bg-neutral-900 text-left flex items-center justify-between border border-slate-200 dark:border-neutral-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 dark:bg-neutral-800 text-white flex items-center justify-center">
                        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block">
                          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          {theme === 'dark' ? 'Brighter daytime look' : 'Easier on eyes at night'}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    id="btn-menu-sound"
                    onClick={handleToggleSound}
                    className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-neutral-900/90 hover:bg-slate-100 dark:hover:bg-neutral-900 text-left flex items-center justify-between border border-slate-200 dark:border-neutral-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 dark:bg-neutral-800 text-white flex items-center justify-center">
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block">
                          {isMuted ? 'Unmute' : 'Mute'}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          Sounds & effects
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                </>
              ) : (
                <>
                  {onOpenGrove && (
                    <button
                      id="btn-menu-garden"
                      onClick={() => {
                        closeMenu();
                        onOpenGrove();
                      }}
                      className="w-full p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100/80 dark:hover:bg-emerald-950 text-left flex items-center justify-between border border-emerald-200 dark:border-emerald-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                          <LayoutGrid className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-emerald-950 dark:text-emerald-100 block">
                            Your grove
                          </span>
                          <span className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                            {totalWordsBloomed} bloomed
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </button>
                  )}

                  <button
                    id="btn-menu-library"
                    onClick={() => {
                      closeMenu();
                      onOpenLibrary();
                    }}
                    className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-neutral-900/90 hover:bg-slate-100 dark:hover:bg-neutral-900 text-left flex items-center justify-between border border-slate-200 dark:border-neutral-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 dark:bg-neutral-800 text-white flex items-center justify-center">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block">Science shelf</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          {unlockedCount} unlocked
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    id="btn-menu-settings"
                    onClick={() => setSettingsOpen(true)}
                    className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-neutral-900/90 hover:bg-slate-100 dark:hover:bg-neutral-900 text-left flex items-center justify-between border border-slate-200 dark:border-neutral-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 dark:bg-neutral-800 text-white flex items-center justify-center">
                        <Settings className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block">Settings</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          Stats, theme & sound
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

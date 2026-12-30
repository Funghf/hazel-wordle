import React from 'react';
import { X, Calendar, CheckCircle2, Play, Sparkles, Award } from 'lucide-react';
import { SCIENTIFIC_DISCOVERIES } from '../data/discoveries';
import { getGameDayNumber } from '../utils/wordle';

interface CalendarModalProps {
  currentDateStr: string;
  selectedDateStr: string;
  unlockedDiscoveryIds: string[];
  onSelectDate: (dateStr: string) => void;
  onClose: () => void;
}

export const CalendarModal: React.FC<CalendarModalProps> = ({
  currentDateStr,
  selectedDateStr,
  unlockedDiscoveryIds,
  onSelectDate,
  onClose
}) => {
  // Generate a list of recent daily challenge dates (past 14 days + today)
  const pastDays = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(currentDateStr);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const epoch = new Date('2026-01-01').getTime();
    const diffDays = Math.max(0, Math.floor((d.getTime() - epoch) / (1000 * 60 * 60 * 24)));
    const discovery = SCIENTIFIC_DISCOVERIES[diffDays % SCIENTIFIC_DISCOVERIES.length];
    const isUnlocked = unlockedDiscoveryIds.includes(discovery.id);
    const dayNum = getGameDayNumber(dateStr);
    const isToday = dateStr === currentDateStr;

    return {
      dateStr,
      dayNum,
      discovery,
      isUnlocked,
      isToday,
      formattedDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' })
    };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        id="calendar-modal-card"
        className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-800" />
            <h2 className="text-sm font-bold text-slate-900">
              Daily Challenge Calendar & Archive
            </h2>
          </div>
          <button
            id="btn-close-calendar"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of dates */}
        <div className="overflow-y-auto px-5 py-4 space-y-2">
          {pastDays.map((item) => {
            const isSelected = item.dateStr === selectedDateStr;

            return (
              <button
                key={item.dateStr}
                onClick={() => {
                  onSelectDate(item.dateStr);
                  onClose();
                }}
                className={`
                  w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all
                  ${isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200'}
                `}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold font-mono ${isSelected ? 'text-emerald-400' : 'text-emerald-700'}`}>
                      Day #{item.dayNum}
                    </span>
                    {item.isToday && (
                      <span className={`text-[10px] px-2 py-0.2 rounded-full font-bold uppercase ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'}`}>
                        Today
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-semibold">
                    {item.formattedDate}
                  </div>
                  <div className={`text-[11px] truncate max-w-[240px] ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.isUnlocked ? item.discovery.title : 'Scientific Breakthrough • Hidden Wordle'}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.isUnlocked ? (
                    <span className={`flex items-center gap-1 text-xs font-bold ${isSelected ? 'text-emerald-300' : 'text-emerald-600'}`}>
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="hidden xs:inline">Decoded</span>
                    </span>
                  ) : (
                    <span className={`flex items-center gap-1 text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { 
  X, 
  ExternalLink, 
  BookOpen, 
  CheckCircle2, 
  GraduationCap,
  FlaskConical,
  ArrowRight,
} from 'lucide-react';
import { Discovery } from '../types';
import { ACADEMIC_DISCIPLINE_COLORS, JOURNAL_THEMES, getWordsForPaper } from '../data/discoveries';
import { getChapterExcerpt, getChapterPeerExamples } from '../utils/paperExcerpts';
import { redactKeywords, unsolvedWordsFromDiscoveries } from '../utils/spoilers';

/** Split text so the target keyword (and common inflections) can be highlighted inline. */
function highlightKeywordInText(text: string, word: string): React.ReactNode[] {
  const w = word.trim();
  if (!w) return [text];
  const stem = w.endsWith('S') && w.length > 3 ? w.slice(0, -1) : w;
  const forms = Array.from(
    new Set([
      w,
      stem,
      `${stem}s`,
      `${stem}es`,
      `${stem}ed`,
      `${stem}ing`,
      stem.endsWith('e') ? `${stem.slice(0, -1)}ing` : `${stem}ing`,
      stem.endsWith('e') ? `${stem}d` : `${stem}ed`,
      `${stem}al`,
      `${stem}ry`,
    ])
  ).sort((a, b) => b.length - a.length);
  const pattern = forms.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const re = new RegExp(`\\b(${pattern})\\b`, 'gi');
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    nodes.push(
      <mark
        key={`kw-${key++}`}
        className="bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 font-bold px-0.5 rounded-sm border border-emerald-300/80 dark:border-emerald-700"
      >
        {match[0]}
      </mark>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes.length > 0 ? nodes : [text];
}

interface DiscoveryModalProps {
  discovery: Discovery;
  isWon?: boolean;
  isUnlocked?: boolean;
  guessCount?: number;
  solvedWordKeys?: string[];
  onClose: () => void;
  onOpenWritingLab?: (word?: string) => void;
  onOpenStats?: () => void;
  onPlayNextWord?: () => void;
}

export const DiscoveryModal: React.FC<DiscoveryModalProps> = ({
  discovery,
  isWon = true,
  guessCount,
  solvedWordKeys = [],
  onClose,
  onPlayNextWord
}) => {
  const disciplineTheme = ACADEMIC_DISCIPLINE_COLORS[discovery.field] || {
    bg: 'bg-emerald-50',
    text: 'text-emerald-900',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-200'
  };

  const journalTheme = JOURNAL_THEMES[discovery.journalCategory] || {
    name: discovery.journalCategory,
    badge: 'bg-slate-100 text-slate-900 border-slate-300',
    color: 'text-slate-800',
    iconLabel: discovery.journalCategory
  };

  const paperId = discovery.paperId || discovery.id.split('-k')[0];
  const chapterExcerpt = getChapterExcerpt(
    paperId,
    discovery.chapterIndex,
    discovery.wordInPaperIndex
  );
  const peerExamples = getChapterPeerExamples(
    paperId,
    discovery.chapterIndex,
    discovery.word,
    solvedWordKeys,
    4
  );
  const chapterMates = getWordsForPaper(paperId).filter(
    d => d.chapterIndex === discovery.chapterIndex
  );
  const paperWords = getWordsForPaper(paperId);
  const unsolvedInChapter = unsolvedWordsFromDiscoveries(chapterMates, solvedWordKeys);
  const unsolvedInPaper = unsolvedWordsFromDiscoveries(paperWords, solvedWordKeys);
  const safeChapterTitle = discovery.chapterTitle
    ? redactKeywords(discovery.chapterTitle, unsolvedInChapter)
    : undefined;
  const safePaperTitle = redactKeywords(discovery.title, unsolvedInPaper);

  /** Full Science Shelf paragraph with this keyword highlighted (not redacted). */
  const highlightedExcerpt = chapterExcerpt
    ? highlightKeywordInText(chapterExcerpt, discovery.word)
    : null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        id="discovery-modal-card"
        className="bg-white dark:bg-black rounded-3xl max-w-2xl w-full max-h-[94dvh] sm:max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 dark:border-neutral-700 overflow-hidden font-circular"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-black shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide border ${journalTheme.badge}`}>
              {discovery.journalCategory}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide border ${disciplineTheme.badge}`}>
              {discovery.field}
            </span>
          </div>

          <button
            id="btn-close-discovery"
            onClick={onClose}
            aria-label="Close article modal"
            className="p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-200/80 active:bg-slate-300 rounded-full transition-colors touch-manipulation cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-4 sm:px-6 py-4 space-y-4 sm:space-y-5">
          
          {/* Target Word & Status Banner */}
          <div
            role="region"
            aria-labelledby="discovery-keyword-heading"
            className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-700 rounded-2xl p-4 sm:p-5 gap-3"
          >
            <div>
              <p
                id="discovery-keyword-label"
                className="text-sm font-semibold text-slate-700 dark:text-neutral-300"
              >
                Scientific keyword
              </p>
              <div className="flex items-center gap-2.5 mt-1 flex-wrap">
                <h2
                  id="discovery-keyword-heading"
                  className="text-3xl sm:text-4xl font-mono-letter font-black tracking-[0.18em] text-slate-900 dark:text-neutral-50"
                >
                  {isWon ? discovery.word : '•••••'}
                </h2>
                {isWon && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-200 text-sm font-bold rounded-lg border border-emerald-300 dark:border-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden />
                    <span>Solved {guessCount ? `in ${guessCount}/6` : ''}</span>
                  </span>
                )}
              </div>
              {safeChapterTitle && (
                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 mt-2">
                  Chapter {(discovery.chapterIndex ?? 0)} · {safeChapterTitle}
                </p>
              )}
            </div>

            <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200 dark:border-white/10">
              <p className="text-sm font-semibold text-slate-700 dark:text-neutral-300">Publication source</p>
              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-neutral-100 mt-0.5">{discovery.journal}</p>
            </div>
          </div>

          {/* Word-specific tip — only after this keyword is solved */}
          {isWon ? (
          <div className="p-4 bg-emerald-50/70 dark:bg-neutral-950 rounded-2xl border border-emerald-200 dark:border-neutral-700 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-950 dark:text-emerald-200">
                <GraduationCap className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden />
                <span>How this word is used</span>
              </div>
              <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-950 dark:bg-emerald-900 dark:text-emerald-50 font-semibold rounded-full border border-emerald-400 dark:border-emerald-600 leading-snug">
                {discovery.academicWriting.styleTechnique}
              </span>
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-neutral-50">
                {discovery.academicWriting.concept}
              </h3>
              <p className="text-sm text-slate-800 dark:text-neutral-300 mt-1 leading-relaxed font-medium">
                {discovery.academicWriting.explanation}
              </p>
            </div>

            <div className="discovery-nested p-3.5 sm:p-4 bg-white dark:bg-neutral-900 rounded-xl border border-emerald-200 shadow-2xs dark:shadow-none space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-950 dark:text-emerald-300 uppercase tracking-wider">
                  In original paragraph
                </span>
                {discovery.openAccessUrl && (
                  <a
                    href={discovery.openAccessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 inline-flex items-center gap-1"
                  >
                    Read full paper
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                )}
              </div>
              {highlightedExcerpt ? (
                <p className="text-sm sm:text-base font-serif-academic text-slate-900 dark:text-neutral-100 leading-relaxed">
                  {highlightedExcerpt}
                </p>
              ) : (
                <p className="text-xs sm:text-sm font-serif-academic italic text-slate-900 dark:text-neutral-100 leading-relaxed font-medium">
                  &ldquo;{discovery.academicWriting.exemplarSentence}&rdquo;
                </p>
              )}
            </div>

            {peerExamples.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-950 dark:text-emerald-300 uppercase tracking-wider block">
                  More examples in this chapter
                </span>
                <div className="space-y-2">
                  {peerExamples.map(example => (
                    <div
                      key={example.word}
                      className="discovery-nested p-3 bg-white dark:bg-neutral-900 rounded-xl border border-emerald-100"
                    >
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-mono-letter text-xs font-black tracking-widest text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-neutral-800 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-700">
                          {example.word}
                        </span>
                        <span className="text-[11px] font-bold text-slate-600 dark:text-neutral-400">
                          {example.concept}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-neutral-200 leading-relaxed italic">
                        &ldquo;{example.sentence}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-xs font-bold text-slate-700 dark:text-neutral-400 mr-1">
                Scholarly Collocations:
              </span>
              {discovery.academicWriting.collocations.map((colloc, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-white dark:bg-neutral-900 border border-emerald-300 dark:border-emerald-700 text-slate-900 dark:text-neutral-100 text-xs font-semibold rounded-lg shadow-2xs dark:shadow-none"
                >
                  {colloc}
                </span>
              ))}
            </div>
          </div>
          ) : (
            <div className="p-4 bg-slate-50 dark:bg-neutral-950 rounded-2xl border border-slate-200 dark:border-neutral-700 text-sm text-slate-600 dark:text-neutral-400">
              Solve this keyword to unlock its writing tip, example sentence, and chapter notes.
            </div>
          )}

          {/* Research Paper Card */}
          <div className="space-y-2.5">
            <h2 className="text-base sm:text-xl font-bold text-slate-900 leading-snug">
              {safePaperTitle}
            </h2>

            {discovery.authors && (
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                <span className="text-slate-500 font-normal">Authors: </span>
                {discovery.authors}
              </p>
            )}

            <div className="text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-y-1.5 gap-x-2.5 pt-0.5">
              <span className="font-semibold text-slate-800">{discovery.institution}</span>
              <span>•</span>
              <a 
                href={discovery.openAccessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-emerald-800 hover:text-emerald-950 font-bold hover:underline inline-flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200"
              >
                DOI: {discovery.doi}
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-neutral-950 rounded-2xl border border-slate-200 dark:border-neutral-700 text-xs sm:text-sm text-slate-800 dark:text-neutral-200 leading-relaxed space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-neutral-50 uppercase tracking-wide">
                <FlaskConical className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>The Scientific Breakthrough</span>
              </div>
              <p className="font-medium text-slate-800 dark:text-neutral-200">{discovery.breakthroughSummary}</p>
              
              <div className="pt-2.5 border-t border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-800 dark:text-neutral-200">
                <strong className="text-slate-900 dark:text-neutral-50 font-bold">Humanity Impact: </strong>
                <span>{discovery.keyTakeaway}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Responsive Modal Footer Controls */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black shrink-0 flex items-center justify-end gap-2.5">
          <button
            id="btn-discovery-close"
            onClick={onClose}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800 active:bg-slate-200 border border-slate-300 dark:border-neutral-600 rounded-xl transition-colors min-h-[40px] touch-manipulation cursor-pointer"
          >
            <span>Close</span>
          </button>

          {onPlayNextWord && (
            <button
              id="btn-discovery-next-word"
              onClick={() => {
                onClose();
                onPlayNextWord();
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 active:bg-black rounded-xl transition-colors shadow-xs min-h-[40px] touch-manipulation cursor-pointer"
            >
              <span>Next Word</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};


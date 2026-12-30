import React, { useState } from 'react';
import { 
  X, 
  PenTool, 
  Sparkles, 
  GraduationCap, 
  Copy, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  BookMarked,
  Lightbulb
} from 'lucide-react';

interface WritingLabModalProps {
  initialWord?: string;
  onClose: () => void;
}

import {
  rephraseToAcademic,
  type RephraseResult,
} from '../utils/writingLab';

const SAMPLE_SENTENCES = [
  "We tested the battery lots of times and it didn't lose much power even when cold.",
  "The computer program found 4 new proteins that might cure the cancer.",
  "The microscope let us see the tiny atoms moving around inside the crystal.",
  "Global warming made the sea level go up by 3 centimeters last year."
];

export const WritingLabModal: React.FC<WritingLabModalProps> = ({
  initialWord = '',
  onClose
}) => {
  const [targetWord, setTargetWord] = useState<string>(initialWord);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<RephraseResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRephrase = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 350));
      setResult(rephraseToAcademic(inputText.trim(), targetWord.trim()));
    } catch {
      setErrorMsg('Could not rephrase. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (sentence: string, index: number) => {
    navigator.clipboard.writeText(sentence);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        id="writing-lab-card"
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <PenTool className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Writing lab
              </h2>
              <span className="text-sm text-slate-500 font-medium">
                Rephrase text in academic style
              </span>
            </div>
          </div>

          <button
            id="btn-close-writing-lab"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-4 space-y-4">
          
          {/* Quick Academic Rules Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                1. Epistemic Hedging
              </span>
              <p className="text-sm text-slate-600 leading-snug">
                Replace absolute verbs ("proves", "shows") with calibrated likelihoods ("suggests", "indicates", "is consistent with").
              </p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-800 block">
                2. Methodological Rigor
              </span>
              <p className="text-sm text-slate-600 leading-snug">
                Quantify variance with confidence intervals, sample sizes (n=), and exact physical units instead of vague adjectives.
              </p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-800 block">
                3. Attributive Framing
              </span>
              <p className="text-sm text-slate-600 leading-snug">
                Focus on the phenomenon as the agent of the sentence ("Assays revealed...") rather than personal pronouns ("We saw...").
              </p>
            </div>
          </div>

          {/* Interactive Rephraser Box */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Peer-Review Sentence Polisher</span>
              </label>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-500 font-medium">Highlight Word:</span>
                <input
                  type="text"
                  value={targetWord}
                  onChange={(e) => setTargetWord(e.target.value.toUpperCase())}
                  placeholder="e.g. YIELD, MODEL"
                  className="w-24 px-2 py-0.5 bg-white border border-slate-200 rounded-md text-xs font-mono font-bold text-slate-900 focus:outline-hidden focus:border-slate-800"
                />
              </div>
            </div>

            <textarea
              id="input-academic-rephrase"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={3}
              placeholder="Type or paste any informal research thought, lab notebook observation, or draft sentence..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-slate-800 transition-all resize-none"
            />

            {/* Quick Sample Prompts */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-semibold text-slate-500 mr-1">Quick Sample:</span>
              {SAMPLE_SENTENCES.map((sample, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setInputText(sample)}
                  className="text-[10px] px-2 py-0.5 bg-white hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-md transition-colors truncate max-w-[200px]"
                >
                  "{sample.slice(0, 24)}..."
                </button>
              ))}
            </div>

            <button
              id="btn-rephrase-submit"
              onClick={handleRephrase}
              disabled={isLoading || !inputText.trim()}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>Synthesizing Academic Manuscripts...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Polish Into Peer-Reviewed Prose</span>
                </>
              )}
            </button>
          </div>

          {/* Results Display */}
          {errorMsg && (
            <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
              {errorMsg}
            </p>
          )}

          {result && (
            <div className="space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Transformed Academic Options
                </span>
                <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Ready for Manuscript Submission
                </span>
              </div>

              {result.options.map((opt, index) => (
                <div 
                  key={index}
                  className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-2 hover:border-slate-300 transition-all shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 px-2 py-0.5 bg-indigo-50 rounded-md">
                      {opt.style}
                    </span>

                    <button
                      onClick={() => handleCopy(opt.sentence, index)}
                      className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 px-2 py-1 rounded-md border border-slate-200 transition-colors"
                    >
                      {copiedIndex === index ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedIndex === index ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <p className="font-serif-academic italic text-xs sm:text-sm text-slate-900 leading-relaxed">
                    "{opt.sentence}"
                  </p>

                  <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                    <strong className="text-slate-700">Style Shift: </strong>
                    {opt.keyChange}
                  </p>
                </div>
              ))}

              {result.masteryTip && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950 flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Reviewer Insight: </strong>
                    {result.masteryTip}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

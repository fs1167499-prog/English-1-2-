import React, { useState } from 'react';
import { BookOpen, Search, ShieldCheck, X, Sparkles, Target } from 'lucide-react';
import { GlossaryTerm, glossaryTerms } from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';

interface TermTranslationModalProps {
  term: GlossaryTerm | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TermTranslationModal: React.FC<TermTranslationModalProps> = ({
  term,
  isOpen,
  onClose
}) => {
  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  if (!isOpen || !term) return null;

  return (
    <div
      id="translation-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="translation-modal-content"
        className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 sm:p-7 text-right overflow-hidden relative space-y-4"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-xl ${getAccentBadgeClass()}`}>
              {term.category}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              المرجع المعتمد (39 مصطلحاً)
            </span>
          </div>
          <button
            id="close-translation-modal"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-slate-400 mb-0.5">المصطلح باللغة الإنجليزية:</div>
            <h3 className="text-2xl font-black text-slate-950 dark:text-white font-latin tracking-tight">
              {term.termEn}
            </h3>
            <div className={`text-sm font-bold mt-0.5 ${getAccentTextClass()}`}>
              {term.termAr}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-latin text-slate-900 dark:text-slate-100 dir-ltr text-left leading-relaxed">
            "{term.definitionEn}"
          </div>

          <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            <span className="font-bold text-slate-900 dark:text-white">المعنى بالمصدر: </span>
            {term.arabicExplanation}
          </div>

          <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1">
            <div className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ببساطة:</span>
            </div>
            <p className="leading-relaxed">{term.simpleExplanation}</p>
          </div>

          <div className="bg-slate-950 text-white rounded-2xl p-3 text-xs space-y-1 border border-blue-900">
            <div className="font-bold text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>الزتونة:</span>
            </div>
            <p className="text-slate-200">{term.takeaway}</p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            id="confirm-close-translation"
            onClick={onClose}
            className={`w-full py-2.5 rounded-xl font-bold text-xs ${getAccentBtnClass()}`}
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};

interface QuickLookupDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickLookupDrawer: React.FC<QuickLookupDrawerProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { getAccentBtnClass, getAccentTextClass } = useTheme();

  if (!isOpen) return null;

  const filtered = glossaryTerms.filter(
    (t) =>
      t.termEn.toLowerCase().includes(query.toLowerCase()) ||
      t.termAr.includes(query) ||
      t.definitionEn.toLowerCase().includes(query.toLowerCase()) ||
      t.arabicExplanation.includes(query) ||
      t.simpleExplanation.includes(query)
  );

  return (
    <div
      id="quick-lookup-overlay"
      className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="quick-lookup-panel"
        className="bg-white dark:bg-slate-900 w-full max-w-md h-full shadow-2xl p-5 sm:p-6 flex flex-col border-l-2 border-slate-200 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className={`w-5 h-5 ${getAccentTextClass()}`} />
            <h3 className="font-black text-base text-slate-950 dark:text-white">
              قاموس المصطلحات (39 مصطلحاً)
            </h3>
          </div>
          <button
            id="close-quick-lookup"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 relative">
          <input
            id="drawer-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن مصطلح بالإنجليزي أو العربي..."
            className="w-full pl-4 pr-10 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-blue-600"
            autoFocus
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs font-bold">
              لا توجد مصطلحات مطابقة للبحث
            </div>
          ) : (
            filtered.map((t) => (
              <div
                key={t.id}
                id={`drawer-term-${t.id}`}
                className="p-4 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 transition-colors text-right space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold font-latin text-slate-950 dark:text-white text-sm">
                    {t.termEn}
                  </span>
                  <span className={`text-xs font-bold ${getAccentTextClass()}`}>
                    {t.termAr}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  {t.arabicExplanation}
                </p>
                <p className="text-[11px] text-slate-500 font-latin dir-ltr text-left italic border-t border-slate-200/60 dark:border-slate-700/60 pt-1">
                  "{t.definitionEn}"
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

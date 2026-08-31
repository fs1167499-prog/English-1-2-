import React, { useState, useMemo } from 'react';
import { grammarQuestions, glossaryTerms, GrammarQuestion, GlossaryTerm } from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';
import {
  FileCheck2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  AlertTriangle,
  Search,
  Eye,
  EyeOff,
  BookOpen,
  Filter,
  Check,
  X
} from 'lucide-react';
import { HubThumbnail } from './CreativeThumbnails';

export const GrammarPracticeView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [userSelections, setUserSelections] = useState<Record<number, string>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [activeGlossaryPopup, setActiveGlossaryPopup] = useState<GlossaryTerm | null>(null);

  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  const categories = [
    { id: 'all', label: 'جميع الأسئلة (50)' },
    { id: 'General Syntax & Word Choice', label: 'Q1-10: Syntax & Word Choice' },
    { id: 'Tenses & Active vs Passive', label: 'Q11-20: Tenses & Passive' },
    { id: 'Conditionals & Modals', label: 'Q21-30: Conditionals & Modals' },
    { id: 'Relative Clauses & Conjunctions', label: 'Q31-40: Relative Clauses' },
    { id: 'Technical Terminology & Idiomatic IT Expressions', label: 'Q41-50: Technical Terms' }
  ];

  const filteredQuestions = useMemo(() => {
    return grammarQuestions.filter((q) => {
      const matchCat = selectedCategory === 'all' || q.category === selectedCategory;
      const term = searchTerm.trim().toLowerCase();
      const matchSearch拼 =
        term === '' ||
        q.question.toLowerCase().includes(term) ||
        q.id.toString() === term ||
        q.options.some((opt) => opt.text.toLowerCase().includes(term)) ||
        q.whyExplanation.toLowerCase().includes(term) ||
        q.takeaway.toLowerCase().includes(term);
      return matchCat && matchSearch拼;
    });
  }, [searchTerm, selectedCategory]);

  const handleSelectOption = (questionId: number, optionLabel: string) => {
    setUserSelections((prev) => ({ ...prev, [questionId]: optionLabel }));
    setRevealedSolutions((prev) => ({ ...prev, [questionId]: true }));
  };

  const toggleSolution = (questionId: number) => {
    setRevealedSolutions((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const revealAllCurrent = () => {
    const updates: Record<number, boolean> = {};
    filteredQuestions.forEach((q) => {
      updates[q.id] = true;
    });
    setRevealedSolutions((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div id="grammar-practice-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="flex items-start sm:items-center gap-4">
            <HubThumbnail hubId="grammar" size="lg" className="shrink-0 hidden sm:flex" />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <span className={`px-2.5 py-1 rounded-lg font-mono font-bold ${getAccentBadgeClass()}`}>
                  Part 4 • Practice Bank
                </span>
                <span className="text-slate-500 dark:text-slate-400">بنك الأسئلة الشامل المعتمد</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                تمارين وبنك الأسئلة المحلول (Grammar Practice Bank)
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl">
                50 سؤالاً محلولاً من المصدر المجمع مع التحليل التربوي الكامل: ليه دي بالذات؟، الزتونة، وخد بالك من الفخاخ.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl text-slate-800 dark:text-slate-200 text-xs font-bold self-start sm:self-auto shrink-0">
            <FileCheck2 className={`w-4 h-4 ${getAccentTextClass()}`} />
            <span>50 سؤالاً نموذجياً محلولاً</span>
          </div>
        </div>

        {/* Controls & Search */}
        <div className="pt-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                id="grammar-search-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث برقم السؤال (e.g. 15) أو بالكلمات المفتاحية..."
                className="w-full pl-10 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-blue-600"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={revealAllCurrent}
              className="px-5 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span>كشف حلول كل المعروض ({filteredQuestions.length})</span>
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`gq-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? getAccentBtnClass()
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 px-2">
          <span>عدد الأسئلة المعروضة: {filteredQuestions.length} من 50</span>
          <span>يمكنك الضغط على الخيار للتجربة أو كشف الحل مباشرة</span>
        </div>

        <div className="space-y-6">
          {filteredQuestions.map((q) => {
            const userChoice = userSelections[q.id];
            const isRevealed = revealedSolutions[q.id];
            const isCorrectChoice = userChoice === q.correctAnswer;

            // Check if question contains any of the 39 glossary terms
            const matchedTerms = glossaryTerms.filter((term) =>
              q.question.toLowerCase().includes(term.termEn.toLowerCase())
            );

            return (
              <div
                key={q.id}
                id={`grammar-question-card-${q.id}`}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-xs space-y-6 transition-all"
              >
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center ${getAccentBtnClass()}`}>
                      #{q.id}
                    </span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {q.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {matchedTerms.length > 0 && (
                      <div className="flex items-center gap-1.5">
                        {matchedTerms.map((term) => (
                          <button
                            key={term.id}
                            onClick={() => setActiveGlossaryPopup(term)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-latin hover:opacity-80 transition-opacity flex items-center gap-1 ${getAccentBadgeClass()}`}
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>{term.termEn}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      onClick={() => toggleSolution(q.id)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all flex items-center gap-1"
                    >
                      {isRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>إخفاء الحل</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>كشف النموذج</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Question Text */}
                <div className="space-y-2">
                  <div className="font-latin text-base sm:text-lg font-black text-slate-950 dark:text-white dir-ltr text-left leading-relaxed">
                    {q.question}
                  </div>
                  {q.arabicTranslation && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      الترجمة: {q.arabicTranslation}
                    </div>
                  )}
                </div>

                {/* 4 MCQ Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const isSelected = userChoice === opt.label;
                    const isCorrect = q.correctAnswer === opt.label;

                    let btnStyles =
                      'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/70 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';

                    if (isRevealed) {
                      if (isCorrect) {
                        btnStyles =
                          'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200 font-black ring-2 ring-emerald-500/20';
                      } else if (isSelected && !isCorrect) {
                        btnStyles =
                          'bg-rose-50 dark:bg-rose-950/70 border-rose-500 dark:border-rose-600 text-rose-900 dark:text-rose-200';
                      }
                    } else if (isSelected) {
                      btnStyles =
                        'bg-blue-50 dark:bg-blue-950/70 border-blue-600 dark:border-blue-500 text-blue-900 dark:text-blue-200 font-bold';
                    }

                    return (
                      <button
                        key={opt.label}
                        onClick={() => handleSelectOption(q.id, opt.label)}
                        className={`p-4 rounded-2xl border-2 text-left font-latin text-xs sm:text-sm font-semibold transition-all flex items-start gap-3 dir-ltr ${btnStyles}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                            isRevealed && isCorrect
                              ? 'bg-emerald-600 text-white'
                              : isRevealed && isSelected && !isCorrect
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="flex-1 leading-snug">{opt.text}</span>
                        {isRevealed && isCorrect && (
                          <Check className="w-5 h-5 text-emerald-600 shrink-0 self-center" />
                        )}
                        {isRevealed && isSelected && !isCorrect && (
                          <X className="w-5 h-5 text-rose-600 shrink-0 self-center" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Pedagogical Breakdown when revealed */}
                {isRevealed && (
                  <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-150">
                    {/* Official Model Answer Header */}
                    <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                          الإجابة النموذجية المعتمدة:
                        </div>
                        <div className="font-latin text-sm font-black text-emerald-950 dark:text-emerald-100">
                          Option ({q.correctAnswer}):{' '}
                          {q.options.find((o) => o.label === q.correctAnswer)?.text}
                        </div>
                      </div>
                    </div>

                    {/* 1. ليه دي بالذات؟ */}
                    <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs space-y-1.5">
                      <div className="font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4 text-blue-600" />
                        <span>ليه دي بالذات؟ (Grammar Analysis):</span>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                        {q.whyExplanation}
                      </p>
                    </div>

                    {/* 2. الزتونة */}
                    <div className="bg-slate-950 text-white rounded-2xl p-4 text-xs space-y-1 border border-blue-900">
                      <div className="font-bold text-amber-300 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>الزتونة:</span>
                      </div>
                      <p className="text-slate-200 font-medium">{q.takeaway}</p>
                    </div>

                    {/* 3. ⚠️ خد بالك */}
                    {q.watchOut && (
                      <div className="bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-2xl p-4 text-xs space-y-1 text-rose-900 dark:text-rose-200">
                        <div className="font-bold flex items-center gap-1.5 text-rose-800 dark:text-rose-300">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                          <span>⚠️ خد بالك (فخاخ شائعة ومشتتات):</span>
                        </div>
                        <p className="leading-relaxed font-medium">{q.watchOut}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Instant Glossary Term Modal / Popover */}
      {activeGlossaryPopup && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h4 className="text-lg font-black text-slate-950 dark:text-white font-latin">
                  {activeGlossaryPopup.termEn}
                </h4>
                <div className="text-xs font-bold text-blue-600">{activeGlossaryPopup.termAr}</div>
              </div>
              <button
                onClick={() => setActiveGlossaryPopup(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs font-latin text-slate-900 dark:text-slate-100 dir-ltr text-left leading-relaxed">
              "{activeGlossaryPopup.definitionEn}"
            </div>

            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="font-bold">المعنى:</span> {activeGlossaryPopup.arabicExplanation}
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl p-3 text-xs text-slate-800 dark:text-slate-200">
              <span className="font-bold text-amber-800 dark:text-amber-400">الزتونة: </span>
              {activeGlossaryPopup.takeaway}
            </div>

            <button
              onClick={() => setActiveGlossaryPopup(null)}
              className={`w-full py-2.5 rounded-xl text-xs font-bold ${getAccentBtnClass()}`}
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

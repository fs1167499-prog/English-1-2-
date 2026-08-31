import React, { useState, useMemo } from 'react';
import { glossaryTerms, missingTerms, GlossaryTerm } from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';
import {
  Search,
  BookA,
  Sparkles,
  Target,
  AlertCircle,
  X,
  Languages,
  ShieldCheck,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { HubThumbnail } from './CreativeThumbnails';

interface DefinitionsViewProps {
  onOpenTermModal?: (term: GlossaryTerm) => void;
}

export const DefinitionsView: React.FC<DefinitionsViewProps> = ({ onOpenTermModal }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  const categories = useMemo(() => {
    const rawCats = [
      { id: 'all', nameAr: 'جميع المصطلحات' },
      { id: 'Networking & Web', nameAr: 'الشبكات والويب' },
      { id: 'Cybersecurity', nameAr: 'الأمن السيبراني' },
      { id: 'Software Engineering', nameAr: 'هندسة البرمجيات' },
      { id: 'Data & Analytics', nameAr: 'البيانات والتحليلات' },
      { id: 'Hardware & Memory', nameAr: 'العتاد والذاكرة' },
      { id: 'Cloud & AI', nameAr: 'الذكاء الاصطناعي' }
    ];

    return rawCats.map((cat) => {
      const count =
        cat.id === 'all'
          ? glossaryTerms.length
          : glossaryTerms.filter((t) => t.category === cat.id).length;
      return {
        ...cat,
        count,
        label: `${cat.nameAr} (${count})`
      };
    });
  }, []);

  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter((term) => {
      const matchesCategory =
        selectedCategory === 'all' || term.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        term.termEn.toLowerCase().includes(q) ||
        term.termAr.includes(q) ||
        term.definitionEn.toLowerCase().includes(q) ||
        term.arabicExplanation.includes(q) ||
        term.simpleExplanation.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div id="definitions-module-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="flex items-start sm:items-center gap-4">
            <HubThumbnail hubId="definitions" size="lg" className="shrink-0 hidden sm:flex" />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <span className={`px-2.5 py-1 rounded-lg font-mono font-bold ${getAccentBadgeClass()}`}>
                  Part 2 • IT Definitions
                </span>
                <span className="text-slate-500 dark:text-slate-400">قاموس المصطلحات المعتمد والمفلتر</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                المصطلحات والتعريفات التقنية (IT Definitions)
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl">
                فهرس تقني شامل ومنقح يحتوي على {glossaryTerms.length} مصطلحاً تخصصياً مع التعريف الإنجليزي، الشرح التربوي، والزتونة لتثبيت المعنى في الامتحان.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl text-slate-800 dark:text-slate-200 text-xs font-bold self-start sm:self-auto shrink-0">
            <BookA className={`w-4 h-4 ${getAccentTextClass()}`} />
            <span>{glossaryTerms.length} مصطلحاً معتمداً • 6 مجالات</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="pt-6 space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-5 h-5 absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              id="definitions-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث بالمصطلح بالإنجليزية (e.g. Router, SQL, Encryption) أو بالعربية..."
              className="w-full pl-10 pr-12 py-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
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

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? getAccentBtnClass()
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section 15 Notice: Missing Definitions for Category-Only terms */}
      {(selectedCategory === 'all' || selectedCategory === 'Cybersecurity' || selectedCategory === 'Data & Analytics') && !searchTerm && (
        <div className="bg-amber-50/90 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-900 rounded-3xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-amber-900 dark:text-amber-300">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <span>ملاحظة تدقيق المحتوى (Section 15 — Category Status Notice):</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {missingTerms.map((m) => (
              <div
                key={m.id}
                className="bg-white/80 dark:bg-slate-900/80 border border-amber-200 dark:border-amber-800/80 rounded-2xl p-3.5 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-latin font-bold text-slate-900 dark:text-white">{m.termEn}</span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 font-bold text-[10px]">
                    Definition Required
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Terms Cards Grid */}
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 px-2">
          <span>نتائج العرض: {filteredTerms.length} مصطلحاً</span>
          {searchTerm && <span>مطابقة للبحث: "{searchTerm}"</span>}
        </div>

        {filteredTerms.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
            <BookA className="w-12 h-12 text-slate-300 mx-auto" />
            <div className="text-base font-bold text-slate-700 dark:text-slate-300">
              لا توجد مصطلحات مطابقة لبحثك
            </div>
            <p className="text-xs text-slate-400">
              جرب البحث بكلمات أخرى أو اختر "جميع المصطلحات"
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredTerms.map((term, idx) => (
              <div
                key={term.id}
                id={`term-card-${term.id}`}
                className={`bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between space-y-5`}
              >
                <div className="space-y-4">
                  {/* Top Header Row */}
                  <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center font-mono">
                          {idx + 1}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white font-latin">
                          {term.termEn}
                        </h3>
                      </div>
                      <div className={`text-xs sm:text-sm font-bold mt-1 ${getAccentTextClass()}`}>
                        {term.termAr}
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold shrink-0">
                      {term.category}
                    </span>
                  </div>

                  {/* 1. Original Definition (From Study Sheet) */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>التعريف المعتمد (Original Definition):</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-latin text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 dir-ltr text-left leading-relaxed">
                      "{term.definitionEn}"
                    </div>
                  </div>

                  {/* 2. Source Arabic Explanation */}
                  <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    <span className="font-bold text-slate-900 dark:text-white">المعنى بالمصدر: </span>
                    {term.arabicExplanation}
                  </div>

                  {/* 3. ببساطة */}
                  <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-3.5 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                    <div className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>ببساطة:</span>
                    </div>
                    <p className="leading-relaxed">{term.simpleExplanation}</p>
                  </div>

                  {/* 4. الزتونة */}
                  <div className="bg-slate-950 text-white rounded-2xl p-3.5 text-xs space-y-1 border border-blue-900">
                    <div className="font-bold text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>الزتونة:</span>
                    </div>
                    <p className="text-slate-200 font-medium">{term.takeaway}</p>
                  </div>
                </div>

                {/* 5. 🎯 تعرفه إزاي في السؤال */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                  <span>{term.recognitionTip}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

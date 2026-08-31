import React, { useState } from 'react';
import {
  prefixesRootsSuffixes,
  wordFamilyTransformations,
  masterPrefixesList,
  masterSuffixesList,
  PrefixRootSuffix,
  WordFamilyTransformation,
  MasterAffix
} from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';
import {
  Layers,
  Sparkles,
  ArrowRight,
  AlertTriangle,
  FileCheck2,
  CheckCircle2,
  HelpCircle,
  Eye,
  EyeOff,
  TableProperties,
  BookOpen,
  Puzzle,
  Search,
  Check,
  Lightbulb
} from 'lucide-react';
import { HubThumbnail } from './CreativeThumbnails';

export const WordFormationView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tables' | 'prefixes' | 'transformations' | 'builder'>('tables');
  const [tableSubTab, setTableSubTab] = useState<'all' | 'prefixes' | 'suffixes'>('all');
  const [revealedSentences, setRevealedSentences] = useState<Record<number, boolean>>({});
  const [tableSearch, setTableSearch] = useState<string>('');
  
  // Interactive Word Builder state
  const [selectedPrefix, setSelectedPrefix] = useState<string>('auto-');
  const [selectedRoot, setSelectedRoot] = useState<string>('pilot');
  const [selectedSuffix, setSelectedSuffix] = useState<string>('');

  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  const toggleSentence = (id: number) => {
    setRevealedSentences((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllSentences = () => {
    const updates: Record<number, boolean> = {};
    wordFamilyTransformations.forEach((wf) => {
      updates[wf.id] = true;
    });
    setRevealedSentences(updates);
  };

  const combinedAffixes = [...masterPrefixesList, ...masterSuffixesList];
  const filteredAffixes = combinedAffixes.filter((item) => {
    const matchesTab =
      tableSubTab === 'all' ||
      (tableSubTab === 'prefixes' && item.type === 'Prefix') ||
      (tableSubTab === 'suffixes' && item.type === 'Suffix');
    const q = tableSearch.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      item.affix.toLowerCase().includes(q) ||
      item.meaningEn.toLowerCase().includes(q) ||
      item.meaningAr.includes(q) ||
      item.itExamples.some((ex) => ex.word.toLowerCase().includes(q) || ex.translation.includes(q));
    return matchesTab && matchesSearch;
  });

  return (
    <div id="word-formation-module-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="flex items-start sm:items-center gap-4">
            <HubThumbnail hubId="word_formation" size="lg" className="shrink-0 hidden sm:flex" />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <span className={`px-2.5 py-1 rounded-lg font-mono font-bold ${getAccentBadgeClass()}`}>
                  Part 3 • Word Formation
                </span>
                <span className="text-slate-500 dark:text-slate-400">اشتقاق الكلمات والمشتقات واللواحق</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                تكوين واشتقاق الكلمات (Word Formation)
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl">
                دليل شامل وجداول تفاعلية لشرح البوادئ (Prefixes) واللواحق (Suffixes) وقواعد تحويل أقسام الكلام مع أمثلة مصورة.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl text-slate-800 dark:text-slate-200 text-xs font-bold self-start sm:self-auto shrink-0">
            <Layers className={`w-4 h-4 ${getAccentTextClass()}`} />
            <span>جداول شاملة • 8 تحويلات • معمل تفاعلي</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="pt-6 flex flex-wrap gap-2">
          <button
            id="tab-tables-master"
            onClick={() => setActiveTab('tables')}
            className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'tables'
                ? getAccentBtnClass()
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <TableProperties className="w-4 h-4" />
            <span>1. جداول البوادئ واللواحق الشاملة</span>
            <span className="px-2 py-0.5 rounded-lg bg-black/20 text-[11px]">{combinedAffixes.length}</span>
          </button>

          <button
            id="tab-prefixes-roots"
            onClick={() => setActiveTab('prefixes')}
            className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'prefixes'
                ? getAccentBtnClass()
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>2. بطاقات العناصر الخمسة للشيت</span>
            <span className="px-2 py-0.5 rounded-lg bg-black/20 text-[11px]">5</span>
          </button>

          <button
            id="tab-word-family-transformations"
            onClick={() => setActiveTab('transformations')}
            className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'transformations'
                ? getAccentBtnClass()
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>3. التحويلات التطبيقية (8 جمل)</span>
            <span className="px-2 py-0.5 rounded-lg bg-black/20 text-[11px]">8</span>
          </button>

          <button
            id="tab-word-builder"
            onClick={() => setActiveTab('builder')}
            className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'builder'
                ? getAccentBtnClass()
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Puzzle className="w-4 h-4" />
            <span>4. معمل تركيب الكلمات (Interactive Studio)</span>
          </button>
        </div>
      </div>

      {/* TAB 1: MASTER TABLES (PREFIXES & SUFFIXES) */}
      {activeTab === 'tables' && (
        <div className="space-y-6">
          {/* Sub Controls: Filter & Search */}
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTableSubTab('all')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    tableSubTab === 'all'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  الكل ({combinedAffixes.length})
                </button>
                <button
                  onClick={() => setTableSubTab('prefixes')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    tableSubTab === 'prefixes'
                      ? getAccentBtnClass()
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  البوادئ فقط (Prefixes: {masterPrefixesList.length})
                </button>
                <button
                  onClick={() => setTableSubTab('suffixes')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    tableSubTab === 'suffixes'
                      ? getAccentBtnClass()
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  اللواحق فقط (Suffixes: {masterSuffixesList.length})
                </button>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="ابحث في الجداول..."
                  className="w-full pl-3 pr-10 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-blue-500"
                />
              </div>
            </div>

            {/* Visual Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 font-black border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-3.5 text-center w-16">النوع</th>
                    <th className="p-3.5 text-right w-36">العنصر (Affix)</th>
                    <th className="p-3.5 text-right w-44">المعنى الأساسي (Meaning)</th>
                    <th className="p-3.5 text-right">أمثلة في مجال تكنولوجيا المعلومات (IT Examples)</th>
                    <th className="p-3.5 text-right w-56">الزتونة & التلميح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {filteredAffixes.map((item, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      {/* Type Badge */}
                      <td className="p-3.5 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-md font-mono font-bold text-[10px] ${
                            item.type === 'Prefix'
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                              : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300'
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>

                      {/* Affix */}
                      <td className="p-3.5 font-latin font-black text-sm text-slate-900 dark:text-white dir-ltr text-left">
                        {item.affix}
                      </td>

                      {/* Meaning */}
                      <td className="p-3.5 space-y-0.5">
                        <div className="font-latin font-bold text-slate-900 dark:text-slate-100 dir-ltr text-left">
                          {item.meaningEn}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold">
                          {item.meaningAr}
                        </div>
                      </td>

                      {/* IT Examples */}
                      <td className="p-3.5">
                        <div className="flex flex-wrap gap-2">
                          {item.itExamples.map((ex, exIdx) => (
                            <div
                              key={exIdx}
                              className="px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] space-y-0.5"
                            >
                              <div className="font-latin font-black text-slate-900 dark:text-white">
                                {ex.word}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                {ex.translation}
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>

                      {/* Takeaway & Tip */}
                      <td className="p-3.5 space-y-1">
                        <div className="font-bold text-slate-900 dark:text-slate-100 text-[11px]">
                          {item.takeaway}
                        </div>
                        <div className="text-[10px] text-amber-700 dark:text-amber-400 flex items-start gap-1">
                          <Lightbulb className="w-3 h-3 shrink-0 mt-0.5" />
                          <span>{item.tip}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PREFIXES, ROOTS, SUFFIXES (5 CARDS FROM SHEET) */}
      {activeTab === 'prefixes' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              العناصر البنيوية الخمسة المعتمدة في الشيت الدراسي
            </h3>
            <span className="text-xs text-slate-500">من الشيت: المعنى الأصلي + مثال + الشرح المبسط</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {prefixesRootsSuffixes.map((prs, idx) => (
              <div
                key={prs.id}
                id={`prs-card-${prs.id}`}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-600/60 dark:hover:border-blue-500/60 transition-all"
              >
                <div className="space-y-3">
                  {/* Top Badge & Item */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 font-bold text-xs">
                      {prs.type} (0{idx + 1})
                    </span>
                    <span className="font-latin font-black text-xl text-slate-900 dark:text-white dir-ltr text-left">
                      {prs.item}
                    </span>
                  </div>

                  {/* Meaning from Source */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="text-[11px] font-bold text-slate-400">المعنى الأصلي (Source Meaning):</div>
                    <div className="font-latin font-bold text-sm text-slate-900 dark:text-white">
                      Means: <span className="text-blue-600 dark:text-blue-400 font-black">{prs.meaningEn}</span> ({prs.meaningAr})
                    </div>
                  </div>

                  {/* Source Example */}
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-slate-900 dark:text-white">مثال من المصدر: </span>
                    <span className="font-latin font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                      {prs.exampleWord}
                    </span>
                  </div>

                  {/* ببساطة */}
                  <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                    <div className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>ببساطة:</span>
                    </div>
                    <p className="leading-relaxed">{prs.simpleExplanation}</p>
                  </div>
                </div>

                {/* الزتونة */}
                <div className="bg-slate-950 text-white rounded-2xl p-3 text-xs space-y-1 border border-blue-900">
                  <div className="font-bold text-amber-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>الزتونة:</span>
                  </div>
                  <p className="text-slate-200 font-medium">{prs.takeaway}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: WORD FAMILY TRANSFORMATIONS (8 ITEMS) */}
      {activeTab === 'transformations' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                الأمثلة الثمانية للتحويلات وتغير أقسام الكلام
              </h3>
              <p className="text-xs text-slate-500">الجمل الأصلية من المصدر + توضيح "الكلمة اتغير شكلها ليه؟"</p>
            </div>

            <button
              onClick={revealAllSentences}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>كشف حل جميع الجمل</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {wordFamilyTransformations.map((wf) => {
              const isRevealed = revealedSentences[wf.id];
              return (
                <div
                  key={wf.id}
                  id={`wf-card-${wf.id}`}
                  className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Transformation Header Badge */}
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs">
                          {wf.id}
                        </span>
                        <div className="font-latin font-black text-base text-slate-900 dark:text-white">
                          {wf.baseWord} <span className="text-slate-400">→</span>{' '}
                          <span className="text-blue-600 dark:text-blue-400">{wf.targetWord}</span>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">
                        {wf.basePos} → {wf.targetPos}
                      </span>
                    </div>

                    {/* Source Sentence with Blank / Full Reveal */}
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-400">الجملة الأصلية (Source Sentence):</span>
                        <button
                          onClick={() => toggleSentence(wf.id)}
                          className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="w-3 h-3" />
                              <span>إخفاء الحل</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>كشف الحل</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="font-latin text-xs sm:text-sm font-bold text-slate-900 dark:text-white dir-ltr text-left leading-relaxed">
                        {isRevealed ? (
                          <span>
                            {wf.sentence.split(new RegExp(`(${wf.targetWord})`, 'gi')).map((part, pIdx) =>
                              part.toLowerCase() === wf.targetWord.toLowerCase() ? (
                                <span key={pIdx} className="text-blue-600 dark:text-blue-400 underline font-black">
                                  {part}
                                </span>
                              ) : (
                                part
                              )
                            )}
                          </span>
                        ) : (
                          <span>{wf.blankSentence}</span>
                        )}
                      </div>
                    </div>

                    {/* ليه الكلمة اتغير شكلها؟ */}
                    <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-2xl p-4 text-xs space-y-1 text-slate-800 dark:text-slate-200">
                      <div className="font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                        <span>الكلمة اتغير شكلها ليه؟</span>
                      </div>
                      <p className="leading-relaxed">{wf.whyExplanation}</p>
                    </div>
                  </div>

                  {/* الزتونة */}
                  <div className="bg-slate-950 text-white rounded-2xl p-3.5 text-xs space-y-1 border border-blue-900">
                    <div className="font-bold text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>الزتونة:</span>
                    </div>
                    <p className="text-slate-200 font-medium">{wf.takeaway}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: INTERACTIVE WORD BUILDER */}
      {activeTab === 'builder' && (
        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="space-y-1 border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Puzzle className="w-5 h-5 text-blue-600" />
              <span>معمل اشتقاق وتركيب المصطلحات التقنية (Word Construction Lab)</span>
            </h3>
            <p className="text-xs text-slate-500">
              اختر بادئة وجذراً ولاحقة لمشاهدة كيفية بناء المصطلحات وتغير دلالتها ومعناها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1. Prefix Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-blue-700 dark:text-blue-300">
                1. البادئة (Prefix):
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'auto-', label: 'auto- (ذاتي)' },
                  { key: 'cyber-', label: 'cyber- (رقمي)' },
                  { key: 'inter-', label: 'inter- (بين)' },
                  { key: 'micro-', label: 'micro- (دقيق)' },
                  { key: 'tele-', label: 'tele- (عن بُعد)' },
                  { key: '', label: 'بدون بادئة' }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setSelectedPrefix(item.key)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-right ${
                      selectedPrefix === item.key
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/80 text-blue-900 dark:text-blue-200'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Root Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                2. الجذر أو الكلمة الأصلية (Root / Base):
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'pilot', label: 'pilot (طيار/قيادة)' },
                  { key: 'security', label: 'security (أمان)' },
                  { key: 'net', label: 'net (شبكة)' },
                  { key: 'processor', label: 'processor (معالج)' },
                  { key: 'phone', label: 'phone (صوت/هاتف)' },
                  { key: 'connect', label: 'connect (اتصال)' }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setSelectedRoot(item.key)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-right ${
                      selectedRoot === item.key
                        ? 'border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Suffix Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                3. اللاحقة (Suffix):
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: '', label: 'بدون لاحقة' },
                  { key: '-er', label: '-er (فاعل/جهاز)' },
                  { key: '-less', label: '-less (بدون)' },
                  { key: '-ion', label: '-ion (عملية)' },
                  { key: '-able', label: '-able (قابلية)' },
                  { key: '-ly', label: '-ly (ظرف حال)' }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setSelectedSuffix(item.key)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-right ${
                      selectedSuffix === item.key
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-200'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Constructed Result Preview Card */}
          <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 space-y-3">
            <div className="text-xs font-bold text-slate-400">النتيجة التركيبية الناتجة:</div>
            <div className="flex items-center gap-2 font-latin font-black text-2xl sm:text-3xl text-slate-900 dark:text-white dir-ltr text-left">
              {selectedPrefix && (
                <span className="text-blue-600 dark:text-blue-400">
                  {selectedPrefix.replace('-', '')}
                </span>
              )}
              <span className="text-slate-900 dark:text-white underline decoration-slate-300">
                {selectedRoot}
              </span>
              {selectedSuffix && (
                <span className="text-indigo-600 dark:text-indigo-400">
                  {selectedSuffix.replace('-', '')}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              تركيب البوادئ واللواحق يُغير المعنى الصرفي أو الوظيفي للكلمة، مما يساعدك على استنتاج المعنى الصحيح فوراً في أسئلة الامتحان دون الحاجة لحفظ كل مشتق على حدة.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

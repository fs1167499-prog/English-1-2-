import React, { useState } from 'react';
import { tensesData, TenseInfo } from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  Target,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  BookOpen,
  Lightbulb,
  FileCheck2,
  ChevronRight,
  PlusCircle,
  MinusCircle,
  HelpCircle,
  Layers,
  ArrowLeftRight,
  Split,
  PenTool,
  Check
} from 'lucide-react';

export const TensesView: React.FC = () => {
  const [activeTenseId, setActiveTenseId] = useState<string | null>(null);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [activeFormulaTab, setActiveFormulaTab] = useState<'affirmative' | 'negative' | 'question' | 'spelling'>('affirmative');
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  const toggleAnswer = (tenseId: string, exId: number) => {
    const key = `${tenseId}-${exId}`;
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const revealAllForActiveTense = (tense: TenseInfo) => {
    const updates: Record<string, boolean> = {};
    tense.appliedExercises.forEach((ex) => {
      updates[`${tense.id}-${ex.id}`] = true;
    });
    setRevealedAnswers((prev) => ({ ...prev, ...updates }));
  };

  const handleInputChange = (tenseId: string, exId: number, val: string) => {
    setUserInputs((prev) => ({ ...prev, [`${tenseId}-${exId}`]: val }));
  };

  const activeTense = tensesData.find((t) => t.id === activeTenseId);

  // VIEW 1: TENSES HUB (5 CARDS OVERVIEW)
  if (!activeTense) {
    return (
      <div id="tenses-hub-view" className="space-y-8 animate-in fade-in duration-200">
        {/* Header Intro Banner */}
        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
                <span className={`px-2.5 py-1 rounded-lg font-mono font-bold ${getAccentBadgeClass()}`}>
                  Part 1 • Master Grammar
                </span>
                <span className="text-slate-500 dark:text-slate-400">الدليل المنهجي والتفاعلي للأزمنة</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                الأزمنة والتراكيب القواعدية (Tenses Master Guide)
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed">
                دليل تفاعلي متكامل يفكك لك القاعدة الأصلية لكل زمن بصرياً (إثبات، نفي، سؤال، وتصريف)، مع المخطط الزمني والتمارين التطبيقية المباشرة.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl text-slate-800 dark:text-slate-200 text-xs font-bold self-start sm:self-auto">
              <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>5 أزمنة مقررة • 25 تدريباً</span>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <span>Choose a Tense / اختر الزمن للبدء</span>
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">انقر على أي بطاقة لفتح الشرح المفصل والتفكيك البنائي</span>
          </div>
        </div>

        {/* 5 Distinct Cards Hub */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tensesData.map((tense, idx) => (
            <div
              key={tense.id}
              id={`tense-hub-card-${tense.id}`}
              onClick={() => {
                setActiveTenseId(tense.id);
                setActiveFormulaTab('affirmative');
              }}
              className="group bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500/80 dark:hover:border-blue-500/80 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`w-9 h-9 rounded-2xl flex items-center justify-center font-black text-sm ${getAccentBadgeClass()}`}>
                    0{idx + 1}
                  </span>
                  <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-latin text-xs font-bold">
                    {tense.appliedExercises.length} Exercises
                  </span>
                </div>

                <div>
                  <h4 className={`text-xl font-black text-slate-950 dark:text-white group-hover:${getAccentTextClass()} transition-colors`}>
                    {tense.nameAr}
                  </h4>
                  <div className="text-xs sm:text-sm font-latin font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                    {tense.nameEn}
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 border border-slate-100 dark:border-slate-800 text-xs font-mono font-bold text-blue-700 dark:text-blue-300 dir-ltr text-left">
                  {tense.rule.affirmative.split('|')[0]}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                  {tense.shortDesc}
                </p>
              </div>

              <div className={`pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold ${getAccentTextClass()}`}>
                <span className="font-bold">استكشف الشرح والقاعدة التفاعلية</span>
                <ChevronRight className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // VIEW 2: DEDICATED TENSE MASTER PAGE (HIGH-CRAFT VISUAL ANATOMY)
  return (
    <div id={`tense-page-${activeTense.id}`} className="space-y-8 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Quick Switch Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xs">
        <button
          id="back-to-tenses-hub-btn"
          onClick={() => setActiveTenseId(null)}
          className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2"
        >
          <ArrowRight className="w-4 h-4" />
          <span>الرجوع لفهرس الأزمنة</span>
        </button>

        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {tensesData.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setActiveTenseId(t.id);
                setActiveFormulaTab('affirmative');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                t.id === activeTense.id
                  ? getAccentBtnClass()
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.nameAr}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tense Container */}
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl shadow-xs overflow-hidden">
        {/* Tense Header Banner */}
        <div className="bg-slate-950 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold">
                Tense Master File
              </span>
              <span className="text-xs text-blue-300 font-mono font-bold">{activeTense.nameEn}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {activeTense.nameAr}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {activeTense.shortDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <button
              id={`reveal-all-${activeTense.id}-btn`}
              onClick={() => revealAllForActiveTense(activeTense)}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-colors flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span>كشف حل الـ 5 تمارين</span>
            </button>
          </div>
        </div>

        {/* Structured Body Content */}
        <div className="p-6 sm:p-8 space-y-9">

          {/* SECTION 1: QUICK IDEA & TIMELINE VISUALIZER */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* 1.1 Quick Idea */}
            <div className="lg:col-span-5 bg-blue-50/80 dark:bg-blue-950/40 border-2 border-blue-200 dark:border-blue-900 rounded-3xl p-5 sm:p-6 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-900 dark:text-blue-300">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>1. الفكرة السريعة (Quick Conceptual Anchor)</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
                  {activeTense.quickIdea}
                </p>
              </div>
              <div className="pt-3 border-t border-blue-200/60 dark:border-blue-900/60 text-xs text-blue-800 dark:text-blue-300">
                💡 <span className="font-bold">فائدة:</span> يساعدك على تخيل اللحظة الزمنية الصحيحة قبل حل أي مسألة.
              </div>
            </div>

            {/* 1.2 Interactive Visual Timeline */}
            <div className="lg:col-span-7 bg-slate-950 text-white border-2 border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>المخطط الزمني للزمن (Visual Timeline)</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-lg bg-blue-950 text-blue-300 text-xs font-bold border border-blue-800">
                  {activeTense.timeline.pointLabel}
                </span>
              </div>

              {/* Graphical Timeline Bar */}
              <div className="py-3 px-2">
                <div className="relative flex items-center justify-between text-xs font-bold text-slate-400 border-b-2 border-slate-700 pb-3">
                  <div className={`flex flex-col items-center gap-1 ${activeTense.timeline.period === 'past' || activeTense.timeline.period === 'past_continuous' ? 'text-amber-400' : ''}`}>
                    <span>الماضي (PAST)</span>
                    <span className={`w-3 h-3 rounded-full ${activeTense.timeline.period === 'past' || activeTense.timeline.period === 'past_continuous' ? 'bg-amber-400 ring-4 ring-amber-400/30' : 'bg-slate-700'}`} />
                  </div>

                  <div className={`flex flex-col items-center gap-1 ${activeTense.timeline.period === 'present' || activeTense.timeline.period === 'continuous' ? 'text-emerald-400' : ''}`}>
                    <span>الحاضر والآن (NOW)</span>
                    <span className={`w-3 h-3 rounded-full ${activeTense.timeline.period === 'present' || activeTense.timeline.period === 'continuous' ? 'bg-emerald-400 ring-4 ring-emerald-400/30 animate-pulse' : 'bg-slate-700'}`} />
                  </div>

                  <div className={`flex flex-col items-center gap-1 ${activeTense.timeline.period === 'future' ? 'text-blue-400' : ''}`}>
                    <span>المستقبل (FUTURE)</span>
                    <span className={`w-3 h-3 rounded-full ${activeTense.timeline.period === 'future' ? 'bg-blue-400 ring-4 ring-blue-400/30' : 'bg-slate-700'}`} />
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800">
                📌 <strong className="text-white">موقع الحدث:</strong> {activeTense.timeline.description}
              </p>
            </div>
          </div>

          {/* SECTION 2: MASTER RULE STUDIO & SYNTAX BREAKDOWN (القاعدة الأصلية بشكل منظم وواضح) */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-200 dark:border-slate-800 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white">
                    2. القاعدة الأصلية والتشريح البنائي (Master Formula Studio)
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  تفكيك شامل لصيغ الإثبات، النفي، السؤال، مع جدول تقسيم الفاعل المفرد والجمع وقواعد الإملاء.
                </p>
              </div>

              {/* Mode Tabs Switcher */}
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl self-start sm:self-auto">
                <button
                  onClick={() => setActiveFormulaTab('affirmative')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeFormulaTab === 'affirmative'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>الإثبات (+)</span>
                </button>
                <button
                  onClick={() => setActiveFormulaTab('negative')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeFormulaTab === 'negative'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <MinusCircle className="w-3.5 h-3.5" />
                  <span>النفي (-)</span>
                </button>
                <button
                  onClick={() => setActiveFormulaTab('question')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeFormulaTab === 'question'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>السؤال (?)</span>
                </button>
                {activeTense.rule.spellingRules && (
                  <button
                    onClick={() => setActiveFormulaTab('spelling')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeFormulaTab === 'spelling'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>ملاحظات إملائية</span>
                  </button>
                )}
              </div>
            </div>

            {/* TAB CONTENT: AFFIRMATIVE (+) */}
            {activeFormulaTab === 'affirmative' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                {/* Big Formula Display Card */}
                <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-500/30 space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                    <span>صيغة الجملة المثبتة (Affirmative Formula)</span>
                    <span className="font-mono">Active Form (+)</span>
                  </div>
                  <div className="font-latin text-base sm:text-xl font-black text-amber-300 tracking-wide dir-ltr text-left py-2 px-3 bg-slate-900 rounded-2xl border border-slate-800">
                    {activeTense.rule.affirmative}
                  </div>

                  {/* Components Breakdown Chips */}
                  <div className="pt-2">
                    <div className="text-xs text-slate-400 font-bold mb-2">مكونات الجملة البنائية (Sentence Components):</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-left dir-ltr">
                        <div className="text-[11px] font-bold text-blue-400">1. Subject (الفاعل)</div>
                        <div className="font-mono text-xs font-bold text-slate-200 mt-1">{activeTense.rule.components.subject}</div>
                      </div>
                      {activeTense.rule.components.auxiliary && (
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-left dir-ltr">
                          <div className="text-[11px] font-bold text-amber-400">2. Helper / Aux (المساعد)</div>
                          <div className="font-mono text-xs font-bold text-slate-200 mt-1">{activeTense.rule.components.auxiliary}</div>
                        </div>
                      )}
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-left dir-ltr">
                        <div className="text-[11px] font-bold text-emerald-400">3. Main Verb (الفعل)</div>
                        <div className="font-mono text-xs font-bold text-slate-200 mt-1">{activeTense.rule.components.verb}</div>
                      </div>
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 text-left dir-ltr">
                        <div className="text-[11px] font-bold text-purple-400">4. Complement (المكمل)</div>
                        <div className="font-mono text-xs font-bold text-slate-200 mt-1">{activeTense.rule.components.complement}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Singular vs Plural Split Table */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Singular Box */}
                  <div className="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-blue-700 dark:text-blue-300">
                        مع الفاعل المفرد (Singular Subject)
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
                        {activeTense.rule.subjectSplit.singular.subject}
                      </span>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 dir-ltr text-left">
                      Rule: {activeTense.rule.subjectSplit.singular.verbRule}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 dir-ltr text-left font-latin font-semibold">
                      💬 <span className="text-slate-900 dark:text-white">{activeTense.rule.subjectSplit.singular.example}</span>
                    </div>
                  </div>

                  {/* Plural Box */}
                  <div className="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-emerald-700 dark:text-emerald-300">
                        مع الفاعل الجمع / I (Plural Subject)
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                        {activeTense.rule.subjectSplit.plural.subject}
                      </span>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 dir-ltr text-left">
                      Rule: {activeTense.rule.subjectSplit.plural.verbRule}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 dir-ltr text-left font-latin font-semibold">
                      💬 <span className="text-slate-900 dark:text-white">{activeTense.rule.subjectSplit.plural.example}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: NEGATIVE (-) */}
            {activeFormulaTab === 'negative' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-7 border-2 border-rose-500/40 space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold text-rose-400">
                    <span>معادلة النفي الأصلية (Negative Formula)</span>
                    <span className="font-mono">Negative Form (-)</span>
                  </div>
                  <div className="font-latin text-base sm:text-xl font-black text-rose-300 tracking-wide dir-ltr text-left py-2 px-3 bg-slate-900 rounded-2xl border border-slate-800">
                    {activeTense.rule.negative}
                  </div>

                  <div className="bg-rose-950/40 border border-rose-900/60 rounded-2xl p-4 text-xs sm:text-sm text-rose-200 leading-relaxed space-y-1.5">
                    <div className="font-bold flex items-center gap-1.5 text-rose-300">
                      <AlertTriangle className="w-4 h-4" />
                      <span>قاعدة ذهبية في النفي:</span>
                    </div>
                    <p>
                      عند استخدام الأفعال المساعدة المنفية (don't / doesn't / didn't / won't)، يعود الفعل الرئيسي فوراً إلى المصدر المجرد (Base Form / V1) بدون أي إضافات.
                    </p>
                  </div>
                </div>

                {/* Negative Examples Comparison */}
                <div className="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    مقارنة الإثبات بالنفي (Affirmative vs Negative):
                  </div>
                  <div className="space-y-2">
                    {activeTense.examples.map((ex, exIdx) => (
                      <div key={exIdx} className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                        <div className="space-y-1 dir-ltr text-left font-latin">
                          <div className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[10px]">+</span>
                            <span>{ex.affirmative}</span>
                          </div>
                          <div className="text-rose-700 dark:text-rose-400 font-bold flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full bg-rose-100 dark:bg-rose-950 flex items-center justify-center text-[10px]">-</span>
                            <span>{ex.negative}</span>
                          </div>
                        </div>
                        <div className="text-slate-500 dark:text-slate-400 text-xs font-medium self-end md:self-auto">
                          {ex.translationAr}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: QUESTION (?) */}
            {activeFormulaTab === 'question' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-7 border-2 border-amber-500/40 space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-400">
                    <span>صيغ تكوين السؤال (Question Formulation)</span>
                    <span className="font-mono">Interrogative Form (?)</span>
                  </div>

                  {/* Yes/No Question */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-slate-300">1. سؤال بهل (Yes/No Question):</div>
                    <div className="font-latin text-sm sm:text-base font-black text-amber-300 tracking-wide dir-ltr text-left py-2 px-3 bg-slate-900 rounded-2xl border border-slate-800">
                      {activeTense.rule.questionYesNo}
                    </div>
                  </div>

                  {/* Wh- Question */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-slate-300">2. سؤال بأداة استفهام (Wh- Question):</div>
                    <div className="font-latin text-sm sm:text-base font-black text-blue-300 tracking-wide dir-ltr text-left py-2 px-3 bg-slate-900 rounded-2xl border border-slate-800">
                      {activeTense.rule.questionWh}
                    </div>
                  </div>
                </div>

                {/* Question Examples */}
                <div className="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 space-y-3">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    نماذج أسئلة جاهزة من واقع الامتحانات:
                  </div>
                  <div className="space-y-2">
                    {activeTense.examples.map((ex, exIdx) => (
                      <div key={exIdx} className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs font-latin dir-ltr text-left">
                        <div className="font-bold text-amber-600 dark:text-amber-300 flex items-center gap-2">
                          <span className="w-5 h-5 rounded-lg bg-amber-100 dark:bg-amber-950 flex items-center justify-center font-bold text-xs">?</span>
                          <span>{ex.question}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: SPELLING RULES */}
            {activeFormulaTab === 'spelling' && activeTense.rule.spellingRules && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeTense.rule.spellingRules.map((sr, sIdx) => (
                    <div key={sIdx} className="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-black text-blue-700 dark:text-blue-300">
                        <PenTool className="w-4 h-4 text-blue-600" />
                        <span>{sr.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                        {sr.rule}
                      </p>
                      <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-amber-600 dark:text-amber-400 dir-ltr text-left">
                        Examples: {sr.examples}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ببساطة (Simple Explanation Banner) */}
            <div className="bg-amber-50/90 dark:bg-amber-950/30 border-2 border-amber-200 dark:border-amber-900 rounded-3xl p-5 space-y-1.5">
              <div className="text-xs font-black text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>شرح القاعدة بالبلدي ببساطة:</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
                {activeTense.ruleSimple}
              </p>
            </div>
          </div>

          {/* SECTION 3: USAGE & KEYWORDS (الاستخدامات والكلمات الدالة) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t-2 border-slate-200 dark:border-slate-800">
            {/* 3.1 Usage */}
            <div className="space-y-4">
              <h3 className="text-base font-black text-slate-950 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>3. متى نستخدم هذا الزمن؟ (Usage):</span>
              </h3>

              <div className="space-y-2.5">
                {activeTense.usage.map((use, uIdx) => (
                  <div
                    key={uIdx}
                    className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {uIdx + 1}
                    </span>
                    <span>{use}</span>
                  </div>
                ))}
              </div>

              <div className="bg-slate-100 dark:bg-slate-800/60 rounded-2xl p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                💡 <span className="font-bold">ملخص الاستخدام:</span> {activeTense.usageSimple}
              </div>
            </div>

            {/* 3.2 Keywords & Question Recognition */}
            <div className="space-y-4">
              <h3 className="text-base font-black text-slate-950 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>4. الكلمات الدالة وطريقة تمييزه في الامتحان:</span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {activeTense.keywords.map((kw, kwIdx) => (
                  <span
                    key={kwIdx}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200 font-latin font-bold text-xs"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="bg-emerald-50/80 dark:bg-emerald-950/30 border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 space-y-1.5">
                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-emerald-600" />
                  <span>🎯 تعرفه من السؤال إزاي؟ (Recognition Clue)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {activeTense.keywordsGuide}
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 4: EXAMPLES & TRAPS (أمثلة إضافية + خد بالك + الزتونة) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t-2 border-slate-200 dark:border-slate-800">
            {/* 4.1 ⚠️ خد بالك */}
            <div className="bg-rose-50/80 dark:bg-rose-950/30 border-2 border-rose-200 dark:border-rose-900 rounded-3xl p-5 sm:p-6 space-y-2">
              <div className="text-xs font-black text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>5. ⚠️ خد بالك (فخاخ شائعة في أسئلة الامتحان):</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed font-semibold">
                {activeTense.watchOut}
              </p>
            </div>

            {/* 4.2 ⚡ الزتونة */}
            <div className="bg-slate-950 text-white rounded-3xl p-5 sm:p-6 border-2 border-blue-900 space-y-3">
              <div className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>6. ⚡ الزتونة (خلاصة القاعدة في نقاط سريعة):</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                {activeTense.takeaway.map((item, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SECTION 5: 5 APPLIED EXERCISES WITH SELF-TEST & REVEAL (التدريبات التطبيقية المحلولة) */}
          <div className="space-y-5 pt-6 border-t-2 border-slate-200 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span>7. التدريبات التطبيقية المباشرة (5 Applied Practice Questions):</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  جرب كتابة إجابتك أو انقر مباشرة على كشف الإجابة والشرح التربوي المعتمد.
                </p>
              </div>
              <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs self-start sm:self-auto">
                5 من 5 تمارين تطبيقية
              </span>
            </div>

            <div className="space-y-3.5">
              {activeTense.appliedExercises.map((ex) => {
                const isRevealed = revealedAnswers[`${activeTense.id}-${ex.id}`];
                const userVal = userInputs[`${activeTense.id}-${ex.id}`] || '';
                const isCorrect = userVal.trim().toLowerCase() === ex.answer.trim().toLowerCase();

                return (
                  <div
                    key={ex.id}
                    className="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 dir-ltr text-left font-latin text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                        <span className="w-7 h-7 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {ex.id}
                        </span>
                        <span className="leading-relaxed">{ex.prompt}</span>
                      </div>

                      {/* Interactive Answer Input & Reveal Button */}
                      <div className="flex items-center gap-2 self-start md:self-auto">
                        <input
                          type="text"
                          placeholder="اكتب إجابتك للتجربة..."
                          value={userVal}
                          onChange={(e) => handleInputChange(activeTense.id, ex.id, e.target.value)}
                          className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs font-latin text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 w-44 dir-ltr text-left"
                        />

                        {userVal && (
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                            {isCorrect ? '✓ صحيح' : 'حاول'}
                          </span>
                        )}

                        <button
                          onClick={() => toggleAnswer(activeTense.id, ex.id)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                            isRevealed
                              ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                              : getAccentBtnClass()
                          }`}
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>إخفاء</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>كشف الحل</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {isRevealed && (
                      <div className="bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 text-xs sm:text-sm space-y-1.5 animate-in fade-in duration-150">
                        <div className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>الإجابة النموذجية:</span>
                          <span className="font-latin font-black text-sm bg-white dark:bg-slate-900 px-2.5 py-0.5 rounded-lg border border-emerald-300 text-emerald-800 dark:text-emerald-300">
                            {ex.answer}
                          </span>
                        </div>
                        {ex.explanation && (
                          <div className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed pt-1 border-t border-emerald-200/50 dark:border-emerald-800/50">
                            <strong>سبب الاختيار:</strong> {ex.explanation}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};


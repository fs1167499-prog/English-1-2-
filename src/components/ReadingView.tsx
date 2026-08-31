import React, { useState } from 'react';
import { readingPassages, ReadingPassage, ReadingQuestion } from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  FileCheck2,
  Eye,
  EyeOff,
  Check,
  X,
  Languages,
  ZoomIn,
  ZoomOut,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { HubThumbnail } from './CreativeThumbnails';

export const ReadingView: React.FC = () => {
  const [activePassageId, setActivePassageId] = useState<string>('passage-1');
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [showArabicTranslation, setShowArabicTranslation] = useState<boolean>(false);
  const [activeViewMode, setActiveViewMode] = useState<'both' | 'text' | 'questions'>('both');

  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  const currentPassage = readingPassages.find((p) => p.id === activePassageId) || readingPassages[0];

  const handleSelectAnswer = (qKey: string, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [qKey]: answer }));
    setRevealedQuestions((prev) => ({ ...prev, [qKey]: true }));
  };

  const toggleQuestionReveal = (qKey: string) => {
    setRevealedQuestions((prev) => ({ ...prev, [qKey]: !prev[qKey] }));
  };

  const revealAllForPassage = () => {
    const updates: Record<string, boolean> = {};
    currentPassage.sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        updates[`${currentPassage.id}-${sec.sectionId}-${q.id}`] = true;
      });
    });
    setRevealedQuestions((prev) => ({ ...prev, ...updates }));
  };

  // Helper translations for passages to enrich comprehension
  const arabicTranslations: Record<string, string[]> = {
    'passage-1': [
      'تعتبر الحواسيب جزءاً بالغ الأهمية من الحياة العصرية، حيث تساعد الناس على العمل والدراسة والتواصل. في المكاتب، تقوم بتخزين البيانات وإرسال الرسائل الإلكترونية وإنشاء التقارير. وفي المدارس والجامعات، يستخدمها الطلاب للتعلم عبر الإنترنت والبحث والمشاريع. وفي المنزل، تُستخدم للتسوق ومشاهدة مقاطع الفيديو والتحدث مع الأصدقاء. كما يمكن للحواسيب التحكم في الآلات والسيارات والأجهزة الذكية.',
      'يتضمن كل نظام حاسوبي العتاد والبرمجيات؛ فالعتاد هو الجزء المادي الملموس مثل الشاشة ولوحة المفاتيح، بينما تقدم البرمجيات التعليمات للعتاد. واليوم، أصبحت أجهزة الكمبيوتر أصغر وأسرع ومتصلة عبر الإنترنت، ولهذا أصبحت مهارات تكنولوجيا المعلومات أساسية لكل وظيفة تقريباً في العالم.'
    ],
    'passage-2': [
      'الإنترنت شبكة عالمية تربط ملايين الحواسيب في جميع أنحاء العالم. يتيح للمستخدمين مشاركة المعلومات والتواصل واستخدام الخدمات عبر الويب. تتصل أجهزة الكمبيوتر بالإنترنت من خلال الشبكات ومزودي الخدمة، مستخدمة بروتوكولات قياسية مثل TCP/IP لتبادل البيانات بدقة.',
      'من خلال الويب، يستطيع المستخدمون زيارة المواقع الإلكترونية، واستخدام محركات البحث، وإرسال الرسائل الفورية، وإجراء المعاملات البنكية والتجارية الرقمية بأمان. ونظراً لأهمية الإنترنت في العصر الرقمي، أصبح الأمن السيبراني وحماية البيانات من أهم الأولويات لحماية المستخدمين والشركات من المخاطر الرقمية.'
    ]
  };

  const paragraphsEn = currentPassage.passageText.split('\n\n').filter((p) => p.trim().length > 0);
  const paragraphsAr = arabicTranslations[currentPassage.id] || [];

  return (
    <div id="reading-module-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="flex items-start sm:items-center gap-4">
            <HubThumbnail hubId="reading" size="lg" className="shrink-0 hidden sm:flex" />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <span className={`px-2.5 py-1 rounded-lg font-mono font-bold ${getAccentBadgeClass()}`}>
                  Part 5 • Reading Comprehension
                </span>
                <span className="text-slate-500 dark:text-slate-400">قطع الفهم والاستيعاب التقني</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                نصوص القراءة والفهم التقني (Reading Passages)
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl">
                قطعتان تخصصيتان مع أسئلة الفهم والتدقيق، وتفسيرات الإجابات الدقيقة من داخل سياق النص.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl text-slate-800 dark:text-slate-200 text-xs font-bold self-start sm:self-auto shrink-0">
            <BookOpen className={`w-4 h-4 ${getAccentTextClass()}`} />
            <span>قطعتان معتمدتان • {currentPassage.sections.reduce((acc, s) => acc + s.questions.length, 0)} سؤالاً</span>
          </div>
        </div>

        {/* Passage Selection Tabs */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {readingPassages.map((p) => (
              <button
                key={p.id}
                id={`tab-passage-${p.id}`}
                onClick={() => setActivePassageId(p.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  activePassageId === p.id
                    ? getAccentBtnClass()
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>{p.titleAr || p.title}</span>
              </button>
            ))}
          </div>

          {/* View Mode Switcher for smaller screens */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl text-xs font-bold lg:hidden">
            <button
              onClick={() => setActiveViewMode('both')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeViewMode === 'both' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setActiveViewMode('text')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeViewMode === 'text' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              النص فقط
            </button>
            <button
              onClick={() => setActiveViewMode('questions')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeViewMode === 'questions' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              الأسئلة
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Passage + Exercises */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Top Column: Clean Unified Reading Passage */}
        {(activeViewMode === 'both' || activeViewMode === 'text') && (
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-xs space-y-5">
              {/* Reading Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h3 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                      {currentPassage.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 font-bold">{currentPassage.titleAr}</p>
                </div>

                {/* Reading Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowArabicTranslation(!showArabicTranslation)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                      showArabicTranslation
                        ? 'bg-amber-100 dark:bg-amber-950/70 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                    title="إظهار / إخفاء الترجمة العربية التوضيحية"
                  >
                    <Languages className="w-3.5 h-3.5" />
                    <span>الترجمة</span>
                  </button>

                  <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
                    <button
                      onClick={() => setFontSize('sm')}
                      className={`px-2 py-1 rounded-lg ${fontSize === 'sm' ? 'bg-white dark:bg-slate-700 font-bold' : 'text-slate-500'}`}
                    >
                      A-
                    </button>
                    <button
                      onClick={() => setFontSize('base')}
                      className={`px-2 py-1 rounded-lg ${fontSize === 'base' ? 'bg-white dark:bg-slate-700 font-bold' : 'text-slate-500'}`}
                    >
                      A
                    </button>
                    <button
                      onClick={() => setFontSize('lg')}
                      className={`px-2 py-1 rounded-lg ${fontSize === 'lg' ? 'bg-white dark:bg-slate-700 font-bold' : 'text-slate-500'}`}
                    >
                      A+
                    </button>
                  </div>
                </div>
              </div>

              {/* Single, continuous reader flow (Not stacking duplicate cards) */}
              <div className="space-y-6">
                {paragraphsEn.map((para, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-2">
                      <span className="text-[11px] font-mono font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                        Paragraph #{idx + 1}
                      </span>
                    </div>

                    {/* English Paragraph */}
                    <p
                      className={`font-latin text-slate-900 dark:text-slate-100 dir-ltr text-left leading-relaxed ${
                        fontSize === 'sm' ? 'text-xs' : fontSize === 'lg' ? 'text-base font-semibold' : 'text-sm font-medium'
                      }`}
                    >
                      {para}
                    </p>

                    {/* Parallel Arabic Translation Toggle */}
                    {showArabicTranslation && paragraphsAr[idx] && (
                      <div className="pt-2 border-t border-amber-200/60 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 leading-relaxed font-medium bg-amber-50/50 dark:bg-amber-950/20 p-3 rounded-xl">
                        <span className="font-bold text-amber-800 dark:text-amber-400">الترجمة: </span>
                        {paragraphsAr[idx]}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Right Column: Comprehension Exercises */}
        {(activeViewMode === 'both' || activeViewMode === 'questions') && (
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="space-y-0.5">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  تدريبات الاستيعاب والأسئلة (Comprehension Exercises)
                </h3>
                <p className="text-xs text-slate-500">اختر إجابتك أو اكشف الحل مع التفسير</p>
              </div>

              <button
                onClick={revealAllForPassage}
                className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>كشف حلول القطعة</span>
              </button>
            </div>

            <div className="space-y-6">
              {currentPassage.sections.map((sec) => (
                <div
                  key={sec.sectionId}
                  className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-blue-600" />
                      <span>{sec.sectionTitle}</span>
                    </h4>
                    <span className="text-xs font-bold text-slate-400">{sec.questions.length} أسئلة</span>
                  </div>

                  <div className="space-y-5">
                    {sec.questions.map((q) => {
                      const qKey = `${currentPassage.id}-${sec.sectionId}-${q.id}`;
                      const userAns = userAnswers[qKey];
                      const isRevealed = revealedQuestions[qKey];
                      const isCorrect = userAns === q.correctAnswer;

                      return (
                        <div
                          key={q.id}
                          id={`reading-question-${qKey}`}
                          className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5 dir-ltr text-left font-latin text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                              <span className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs shrink-0 mt-0.5 font-mono">
                                {q.id}
                              </span>
                              <span className="leading-snug">{q.question}</span>
                            </div>

                            <button
                              onClick={() => toggleQuestionReveal(qKey)}
                              className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 shrink-0 p-1"
                              title={isRevealed ? 'إخفاء الحل' : 'كشف الحل'}
                            >
                              {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>

                          {/* True / False Type */}
                          {q.type === 'true_false' && (
                            <div className="grid grid-cols-2 gap-3 dir-ltr">
                              {['True', 'False'].map((choice) => {
                                const isSelected = userAns === choice;
                                const isChoiceCorrect = q.correctAnswer === choice;

                                let btnClasses =
                                  'bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';

                                if (isRevealed) {
                                  if (isChoiceCorrect) {
                                    btnClasses =
                                      'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                                  } else if (isSelected && !isChoiceCorrect) {
                                    btnClasses =
                                      'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-900 dark:text-rose-200';
                                  }
                                } else if (isSelected) {
                                  btnClasses =
                                    'bg-blue-50 dark:bg-blue-950/70 border-blue-600 text-blue-900 dark:text-blue-200 font-bold';
                                }

                                return (
                                  <button
                                    key={choice}
                                    onClick={() => handleSelectAnswer(qKey, choice)}
                                    className={`py-3 px-4 rounded-xl border-2 font-latin font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${btnClasses}`}
                                  >
                                    <span>{choice}</span>
                                    {isRevealed && isChoiceCorrect && <Check className="w-4 h-4 text-emerald-600" />}
                                    {isRevealed && isSelected && !isChoiceCorrect && <X className="w-4 h-4 text-rose-600" />}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* MCQ Type */}
                          {q.type === 'mcq' && q.options && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 dir-ltr">
                              {q.options.map((opt) => {
                                const isSelected = userAns === opt.label;
                                const isOptCorrect = q.correctAnswer === opt.label;

                                let btnClasses =
                                  'bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';

                                if (isRevealed) {
                                  if (isOptCorrect) {
                                    btnClasses =
                                      'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                                  } else if (isSelected && !isOptCorrect) {
                                    btnClasses =
                                      'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-900 dark:text-rose-200';
                                  }
                                } else if (isSelected) {
                                  btnClasses =
                                    'bg-blue-50 dark:bg-blue-950/70 border-blue-600 text-blue-900 dark:text-blue-200 font-bold';
                                }

                                return (
                                  <button
                                    key={opt.label}
                                    onClick={() => handleSelectAnswer(qKey, opt.label)}
                                    className={`p-3 rounded-xl border-2 text-left font-latin text-xs font-semibold transition-all flex items-start gap-2.5 ${btnClasses}`}
                                  >
                                    <span className="w-5 h-5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-[11px] font-bold flex items-center justify-center shrink-0">
                                      {opt.label}
                                    </span>
                                    <span className="flex-1 leading-snug">{opt.text}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Revealed Explanation */}
                          {isRevealed && (
                            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3.5 text-xs space-y-1 animate-in fade-in duration-150">
                              <div className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                <span>الإجابة الصحيحة: {q.correctAnswer}</span>
                              </div>
                              {q.whyExplanation && (
                                <p className="text-slate-700 dark:text-slate-300 text-[11px] leading-relaxed">
                                  {q.whyExplanation}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

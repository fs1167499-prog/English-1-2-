import React, { useState, useEffect, useMemo } from 'react';
import { generateMasterQuizBank, QuizQuestion, QuestionType } from '../data/quizData';
import { GlossaryTerm } from '../data/sourceData';
import { useTheme } from '../context/ThemeContext';
import {
  Sparkles,
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Filter,
  Check,
  X,
  Trophy,
  Award,
  ChevronRight,
  Settings2,
  FileCheck2
} from 'lucide-react';
import { HubThumbnail } from './CreativeThumbnails';

export const QuizEngineView: React.FC = () => {
  const [masterBank] = useState<QuizQuestion[]>(() => generateMasterQuizBank());
  const [quizState, setQuizState] = useState<'setup' | 'active' | 'completed'>('setup');

  // Setup options
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([
    'definition_mcq',
    'tense_fill',
    'grammar_bank',
    'reading_comprehension',
    'word_formation',
    'translation'
  ]);
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [isTimed, setIsTimed] = useState<boolean>(true);
  const [timeMinutes, setTimeMinutes] = useState<number>(20);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(false);

  // Active quiz session state
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');
  const [activeGlossaryPopup, setActiveGlossaryPopup] = useState<GlossaryTerm | null>(null);

  const { getAccentBtnClass, getAccentBadgeClass, getAccentTextClass } = useTheme();

  // Timer countdown effect
  useEffect(() => {
    if (quizState !== 'active' || !isTimed || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setQuizState('completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState, isTimed, timeRemaining]);

  const startQuiz = () => {
    // Filter questions matching selected types
    const filtered = masterBank.filter((q) => selectedTypes.includes(q.type));
    // Shuffle
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));

    setActiveQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers({});
    setTimeRemaining(timeMinutes * 60);
    setQuizState('active');
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const submitQuiz = () => {
    setQuizState('completed');
  };

  const toggleTypeFilter = (type: QuestionType) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.length > 1
          ? prev.filter((t) => t !== type)
          : prev
        : [...prev, type]
    );
  };

  // Calculations for results
  const scoreResults = useMemo(() => {
    if (quizState !== 'completed' || activeQuestions.length === 0) {
      return { total: 0, correct: 0, percentage: 0 };
    }
    let correct = 0;
    activeQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswerId) {
        correct++;
      }
    });
    const percentage = Math.round((correct / activeQuestions.length) * 100);
    return { total: activeQuestions.length, correct, percentage };
  }, [quizState, activeQuestions, userAnswers]);

  const currentQ = activeQuestions[currentIndex];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // SCREEN 1: SETUP SCREEN
  if (quizState === 'setup') {
    return (
      <div id="quiz-setup-container" className="space-y-8 animate-in fade-in duration-200">
        {/* Header Banner */}
        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="flex items-start sm:items-center gap-4">
              <HubThumbnail hubId="quiz" size="lg" className="shrink-0 hidden sm:flex" />
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                  <span className={`px-2.5 py-1 rounded-lg font-mono font-bold ${getAccentBadgeClass()}`}>
                    Part 6 • Quiz Engine
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">محاكي الاختبارات والتقييم الشامل</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight">
                  منصة الاختبارات التفاعلية (Quiz & Assessment Bank)
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl">
                  اختر نوع الاختبار (شامل أو مخصص)، حدد عدد الأسئلة ونوع التوقيت، وابدأ الاختبار لتشخيص مستواك مع مراجعة تربوية تفصيلية لكل سؤال.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl text-slate-800 dark:text-slate-200 text-xs font-bold self-start sm:self-auto shrink-0">
              <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>بنك أسئلة متكامل • {masterBank.length} سؤالاً متاحاً</span>
            </div>
          </div>

          {/* Quick Exam Presets */}
          <div className="pt-6 space-y-4">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              نماذج اختبارات سريعة جاهزة:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setSelectedTypes([
                    'definition_mcq',
                    'tense_fill',
                    'grammar_bank',
                    'reading_comprehension',
                    'word_formation',
                    'translation'
                  ]);
                  setQuestionCount(20);
                  setIsTimed(true);
                  setTimeMinutes(20);
                  startQuiz();
                }}
                className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/50 border-2 border-blue-200 dark:border-blue-800 hover:border-blue-600 text-right space-y-1 transition-all group"
              >
                <div className="flex items-center justify-between text-blue-900 dark:text-blue-200 font-black text-sm">
                  <span>اختبار الميدتيرم القياسي</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  20 سؤالاً شاملاً • مؤقت 20 دقيقة
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedTypes(['definition_mcq', 'translation']);
                  setQuestionCount(15);
                  setIsTimed(false);
                  setInstantFeedback(true);
                  startQuiz();
                }}
                className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-200 dark:border-amber-800 hover:border-amber-600 text-right space-y-1 transition-all group"
              >
                <div className="flex items-center justify-between text-amber-950 dark:text-amber-200 font-black text-sm">
                  <span>تحدي المصطلحات والتعريفات</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  15 سؤالاً للمصطلحات الـ 39 • تصحيح فوري
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedTypes(['grammar_bank', 'tense_fill']);
                  setQuestionCount(25);
                  setIsTimed(true);
                  setTimeMinutes(25);
                  startQuiz();
                }}
                className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-200 dark:border-emerald-800 hover:border-emerald-600 text-right space-y-1 transition-all group"
              >
                <div className="flex items-center justify-between text-emerald-950 dark:text-emerald-200 font-black text-sm">
                  <span>ماراثون القواعد والأزمنة</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  25 سؤال قواعد • 25 دقيقة
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Custom Quiz Configuration Card */}
        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-base font-black text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            <Settings2 className="w-5 h-5 text-blue-600" />
            <span>تخصيص الاختبار حسب رغبتك (Custom Quiz Settings):</span>
          </div>

          {/* Section Selection */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
              1. اختر أقسام الأسئلة المطلوبة:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { id: 'definition_mcq', label: 'المصطلحات التقنية (Definitions)', count: 39 },
                { id: 'translation', label: 'المعاني والمقابل العربي (Translation)', count: 39 },
                { id: 'tense_fill', label: 'تدريبات الأزمنة (Tenses Fill)', count: 25 },
                { id: 'grammar_bank', label: 'بنك أسئلة القواعد (Grammar 50)', count: 50 },
                { id: 'reading_comprehension', label: 'قطع القراءة والفهم (Reading)', count: 10 },
                { id: 'word_formation', label: 'تكوين الكلمات والمشتقات (Formation)', count: 18 }
              ].map((item) => {
                const isChecked = selectedTypes.includes(item.id as QuestionType);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleTypeFilter(item.id as QuestionType)}
                    className={`p-3.5 rounded-2xl border-2 text-right transition-all flex items-center justify-between ${
                      isChecked
                        ? 'bg-blue-50 dark:bg-blue-950/70 border-blue-600 text-blue-950 dark:text-blue-200 font-bold'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span className="text-xs">{item.label}</span>
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs ${
                        isChecked ? 'bg-blue-600 text-white' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Number of Questions & Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                2. عدد الأسئلة:
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-bold text-slate-900 dark:text-white"
              >
                <option value={10}>10 أسئلة (سريع)</option>
                <option value={20}>20 سؤالاً (قياسي)</option>
                <option value={30}>30 سؤالاً (مكثف)</option>
                <option value={50}>50 سؤالاً (شامل)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                3. التوقيت:
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsTimed(true)}
                  className={`flex-1 p-3 rounded-2xl border-2 text-xs font-bold transition-all ${
                    isTimed
                      ? getAccentBtnClass()
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  مؤقت ({timeMinutes} دقيقة)
                </button>
                <button
                  onClick={() => setIsTimed(false)}
                  className={`flex-1 p-3 rounded-2xl border-2 text-xs font-bold transition-all ${
                    !isTimed
                      ? getAccentBtnClass()
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  بدون مؤقت
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                4. أسلوب التصحيح:
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setInstantFeedback(false)}
                  className={`flex-1 p-3 rounded-2xl border-2 text-xs font-bold transition-all ${
                    !instantFeedback
                      ? getAccentBtnClass()
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  نمط الاختبار (النتيجة في النهاية)
                </button>
                <button
                  onClick={() => setInstantFeedback(true)}
                  className={`flex-1 p-3 rounded-2xl border-2 text-xs font-bold transition-all ${
                    instantFeedback
                      ? getAccentBtnClass()
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  تصحيح فوري
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              id="start-custom-quiz-btn"
              onClick={startQuiz}
              className={`w-full py-4 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2 ${getAccentBtnClass()}`}
            >
              <Sparkles className="w-5 h-5" />
              <span>ابدأ الاختبار الآن ({questionCount} سؤالاً)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // SCREEN 2: ACTIVE QUIZ SCREEN
  if (quizState === 'active' && currentQ) {
    const isAnswered = Boolean(userAnswers[currentQ.id]);
    const currentSelectedOption = userAnswers[currentQ.id];
    const isCorrect = currentSelectedOption === currentQ.correctAnswerId;

    return (
      <div id="quiz-active-session" className="space-y-6 animate-in fade-in duration-150">
        {/* Top Progress & Timer Bar */}
        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`w-9 h-9 rounded-2xl font-black text-sm flex items-center justify-center ${getAccentBtnClass()}`}>
              {currentIndex + 1}
            </span>
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-slate-400">
                السؤال {currentIndex + 1} من {activeQuestions.length}
              </div>
              <div className="text-xs font-black text-slate-900 dark:text-white">
                {currentQ.category}
              </div>
            </div>
          </div>

          {/* Timer & Finish */}
          <div className="flex items-center gap-3">
            {isTimed && (
              <div
                className={`px-4 py-2 rounded-2xl border-2 font-mono font-bold text-xs sm:text-sm flex items-center gap-2 ${
                  timeRemaining < 120
                    ? 'bg-rose-50 border-rose-500 text-rose-600 dark:bg-rose-950/70 animate-pulse'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeRemaining)}</span>
              </div>
            )}

            <button
              onClick={submitQuiz}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-bold transition-all shadow-xs"
            >
              إنهاء الاختبار
            </button>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          {/* Question Text */}
          <div className="space-y-3">
            <div className="font-latin text-base sm:text-lg font-black text-slate-950 dark:text-white dir-ltr text-left leading-relaxed">
              {currentQ.question}
            </div>

            {currentQ.contextText && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-latin text-slate-700 dark:text-slate-300 dir-ltr text-left max-h-40 overflow-y-auto leading-relaxed">
                {currentQ.contextText}
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt) => {
              const isSelected = currentSelectedOption === opt.id;
              const isOptionCorrect = opt.id === currentQ.correctAnswerId;

              let btnStyles =
                'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';

              if (instantFeedback && isAnswered) {
                if (isOptionCorrect) {
                  btnStyles =
                    'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                } else if (isSelected && !isOptionCorrect) {
                  btnStyles =
                    'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-900 dark:text-rose-200';
                }
              } else if (isSelected) {
                btnStyles =
                  'bg-blue-50 dark:bg-blue-950/70 border-blue-600 text-blue-900 dark:text-blue-200 font-bold';
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(currentQ.id, opt.id)}
                  className={`p-4 rounded-2xl border-2 text-left font-latin text-xs sm:text-sm font-semibold transition-all flex items-start gap-3 dir-ltr ${btnStyles}`}
                >
                  <span className="flex-1 leading-snug">{opt.text}</span>
                  {instantFeedback && isAnswered && isOptionCorrect && (
                    <Check className="w-5 h-5 text-emerald-600 shrink-0 self-center" />
                  )}
                  {instantFeedback && isAnswered && isSelected && !isOptionCorrect && (
                    <X className="w-5 h-5 text-rose-600 shrink-0 self-center" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Details */}
          {instantFeedback && isAnswered && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 text-xs animate-in fade-in duration-150">
              <div
                className={`font-bold flex items-center gap-1.5 ${
                  isCorrect ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>{isCorrect ? 'إجابة صحيحة ممتازة!' : 'إجابة خاطئة'}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Navigation Bar */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السؤال السابق</span>
            </button>

            <div className="hidden sm:flex gap-1.5 overflow-x-auto max-w-xs py-1">
              {activeQuestions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                    idx === currentIndex
                      ? 'bg-blue-600 text-white'
                      : userAnswers[q.id]
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {currentIndex < activeQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 ${getAccentBtnClass()}`}
              >
                <span>السؤال التالي</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={submitQuiz}
                className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs"
              >
                تسليم الإجابات
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // SCREEN 3: COMPLETED / RESULTS SCREEN WITH COMPREHENSIVE PEDAGOGICAL REVIEW
  return (
    <div id="quiz-results-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Result Score Banner */}
      <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/70 border-2 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
          <Trophy className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white">
            نتيجة التقييم النهائي
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            أحسنت! إليك ملخص أدائك مع المراجعة التربوية الشاملة لكل سؤال.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
              {scoreResults.percentage}%
            </div>
            <div className="text-xs text-slate-500 font-bold">النسبة المئوية</div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
            <div className="text-2xl font-black text-emerald-600 font-mono">
              {scoreResults.correct}
            </div>
            <div className="text-xs text-emerald-800 dark:text-emerald-300 font-bold">إجابة صحيحة</div>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-1">
            <div className="text-2xl font-black text-rose-600 font-mono">
              {scoreResults.total - scoreResults.correct}
            </div>
            <div className="text-xs text-rose-800 dark:text-rose-300 font-bold">أخطاء</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <button
            onClick={() => setQuizState('setup')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${getAccentBtnClass()}`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>إعادة الاختبار أو اختيار نموذج جديد</span>
          </button>
        </div>
      </div>

      {/* Review Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
          <div className="space-y-0.5">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              مراجعة الأسئلة والتحليل التربوي ( ليه دي بالذات؟ والزتونة )
            </h3>
            <p className="text-xs text-slate-500">
              راجع إجاباتك بالتفصيل واستفد من نصائح الشرح والزتونة
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2">
            <button
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                reviewFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
              }`}
            >
              الكل ({activeQuestions.length})
            </button>
            <button
              onClick={() => setReviewFilter('incorrect')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                reviewFilter === 'incorrect'
                  ? 'bg-rose-600 text-white'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
              }`}
            >
              الأخطاء فقط ({scoreResults.total - scoreResults.correct})
            </button>
            <button
              onClick={() => setReviewFilter('correct')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                reviewFilter === 'correct'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              الصحيحة فقط ({scoreResults.correct})
            </button>
          </div>
        </div>

        {/* Questions Review List */}
        <div className="space-y-5">
          {activeQuestions
            .filter((q) => {
              const isCorrect = userAnswers[q.id] === q.correctAnswerId;
              if (reviewFilter === 'incorrect') return !isCorrect;
              if (reviewFilter === 'correct') return isCorrect;
              return true;
            })
            .map((q, idx) => {
              const userAnsId = userAnswers[q.id];
              const isCorrect = userAnsId === q.correctAnswerId;
              const correctOption = q.options.find((o) => o.id === q.correctAnswerId);
              const userOption = q.options.find((o) => o.id === userAnsId);

              return (
                <div
                  key={q.id}
                  id={`review-card-${q.id}`}
                  className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-7 h-7 rounded-xl font-bold text-xs flex items-center justify-center ${
                          isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{q.category}</span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>إجابة صحيحة</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          <span>إجابة غير صحيحة</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Question */}
                  <div className="font-latin text-sm sm:text-base font-bold text-slate-950 dark:text-white dir-ltr text-left">
                    {q.question}
                  </div>

                  {/* User Answer vs Correct Answer */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div
                      className={`p-3.5 rounded-2xl border ${
                        isCorrect
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                          : 'bg-rose-50/60 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800'
                      }`}
                    >
                      <div className="font-bold text-slate-500 mb-1">إجابتك:</div>
                      <div className="font-latin font-bold text-slate-900 dark:text-white dir-ltr text-left">
                        {userOption?.text || '(لم تجب على السؤال)'}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800">
                      <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                        الإجابة النموذجية الصحيحة:
                      </div>
                      <div className="font-latin font-black text-emerald-950 dark:text-emerald-100 dir-ltr text-left">
                        {correctOption?.text}
                      </div>
                    </div>
                  </div>

                  {/* 1. ليه دي بالذات؟ */}
                  <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs space-y-1 text-slate-800 dark:text-slate-200">
                    <div className="font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      <span>ليه دي بالذات؟ (Grammar & Logic Analysis):</span>
                    </div>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>

                  {/* 2. ⚠️ خد بالك إن وجد */}
                  {q.trapNote && (
                    <div className="bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-2xl p-3.5 text-xs text-rose-900 dark:text-rose-200 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-rose-800 dark:text-rose-300">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                        <span>⚠️ خد بالك:</span>
                      </div>
                      <p className="leading-relaxed">{q.trapNote}</p>
                    </div>
                  )}

                  {/* 3. Associated Terms */}
                  {q.associatedTerms && q.associatedTerms.length > 0 && (
                    <div className="pt-2 flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-400">مصطلحات في السؤال:</span>
                      {q.associatedTerms.map((term) => (
                        <button
                          key={term.id}
                          onClick={() => setActiveGlossaryPopup(term)}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-[11px] font-bold font-latin hover:bg-blue-100 transition-colors"
                        >
                          {term.termEn} ({term.termAr})
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>

      {/* Instant Glossary Term Modal */}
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
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600"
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

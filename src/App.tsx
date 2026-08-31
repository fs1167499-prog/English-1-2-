import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Layers,
  Sparkles,
  Search,
  LayoutGrid,
  FileCheck2,
  Moon,
  Sun,
  Palette,
  ArrowRight,
  BookA,
  FileQuestion,
  GraduationCap,
  Zap,
  ChevronLeft,
  ArrowUpRight,
  X,
  Sliders
} from 'lucide-react';
import { ThemeProvider, useTheme, CanvasTheme, AccentColor } from './context/ThemeContext';
import { TensesView } from './components/TensesView';
import { DefinitionsView } from './components/DefinitionsView';
import { WordFormationView } from './components/WordFormationView';
import { GrammarPracticeView } from './components/GrammarPracticeView';
import { ReadingView } from './components/ReadingView';
import { QuizEngineView } from './components/QuizEngineView';
import { TermTranslationModal, QuickLookupDrawer } from './components/LookupTools';
import { GlossaryTerm } from './data/sourceData';
import { CreativePlatformLogo, HubThumbnail, HubType } from './components/CreativeThumbnails';

type ViewMode = 'home' | 'tenses' | 'definitions' | 'word_formation' | 'grammar' | 'reading' | 'quiz';

function MainAppContent() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedTermForModal, setSelectedTermForModal] = useState<GlossaryTerm | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(false);

  const {
    theme,
    toggleTheme,
    canvasTheme,
    setCanvasTheme,
    canvasOption,
    canvasOptions,
    accentColor,
    setAccentColor,
    accentOption,
    accentOptions,
    getAccentBtnClass,
    getAccentSecondaryBtnClass,
    getAccentBadgeClass,
    getAccentTextClass,
    getAccentBorderClass,
    getAccentBgLightClass
  } = useTheme();

  const handleOpenTermModal = (term: GlossaryTerm) => {
    setSelectedTermForModal(term);
  };

  const navHubs = [
    {
      id: 'tenses' as ViewMode,
      num: '01',
      titleEn: 'Tenses & Rules',
      titleAr: 'الأزمنة والتراكيب',
      badge: '5 أزمنة • 25 تمريناً',
      shortCount: '5 أزمنة',
      shortDesc: 'شرح تربوي مبسط لكل زمن مع الاستخدام، القاعدة، الكلمات الدالة، والزتونة.',
      icon: Clock,
      color: 'blue'
    },
    {
      id: 'definitions' as ViewMode,
      num: '02',
      titleEn: 'IT Glossary',
      titleAr: 'المصطلحات التقنية',
      badge: '39 مصطلحاً معتمداً',
      shortCount: '39 مصطلحاً',
      shortDesc: 'المصطلحات التخصصية المقررة مع التعريف الأصلي والشرح العامي والزتونة.',
      icon: BookA,
      color: 'sky'
    },
    {
      id: 'word_formation' as ViewMode,
      num: '03',
      titleEn: 'Word Formation',
      titleAr: 'تكوين الكلمات والمشتقات',
      badge: '5 عناصر • 8 تحويلات',
      shortCount: '8 تحويلات',
      shortDesc: 'البادئات واللواحق والجذور وتفسير: "الكلمة اتغير شكلها ليه؟".',
      icon: Layers,
      color: 'indigo'
    },
    {
      id: 'grammar' as ViewMode,
      num: '04',
      titleEn: 'Grammar Bank',
      titleAr: 'بنك أسئلة القواعد',
      badge: '50 سؤالاً نموذجياً',
      shortCount: '50 سؤالاً',
      shortDesc: 'حل 50 سؤالاً مع التفسير "ليه دي بالذات؟" وفخاخ المشتتات والزتونة.',
      icon: FileQuestion,
      color: 'cyan'
    },
    {
      id: 'reading' as ViewMode,
      num: '05',
      titleEn: 'Reading Passages',
      titleAr: 'نصوص القراءة والفهم',
      badge: 'قطعتان معتمدتان',
      shortCount: 'قطعتان',
      shortDesc: 'قطعتان تخصصيتان مع تمارين الفهم وتحديد مواضع الإجابات داخل النص.',
      icon: BookOpen,
      color: 'teal'
    },
    {
      id: 'quiz' as ViewMode,
      num: '06',
      titleEn: 'Exam Simulator',
      titleAr: 'محاكي الاختبارات',
      badge: 'محاكي شامل ومخصص',
      shortCount: 'محاكي 20Q',
      shortDesc: 'محاكاة كاملة مع مؤقت زمني وتصحيح تفصيلي لكافة أجزاء المنهج.',
      icon: GraduationCap,
      color: 'emerald',
      isFeatured: true
    }
  ];

  return (
    <div
      className={`min-h-screen flex flex-col ${canvasOption.bgClass} ${canvasOption.textPrimaryClass} selection:bg-blue-600 selection:text-white font-sans transition-colors duration-200`}
      dir="rtl"
    >
      {/* Sticky Responsive Header */}
      <header className={`sticky top-0 z-40 ${canvasOption.headerBgClass} backdrop-blur-md border-b-2 ${canvasOption.borderClass} shadow-2xs transition-colors duration-200`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
            
            {/* Left: Branding & Author Box (Responsive, never cut off) */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              {currentView !== 'home' && (
                <button
                  id="header-back-home-btn"
                  onClick={() => setCurrentView('home')}
                  className="shrink-0 p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-all flex items-center gap-1 text-xs font-bold shadow-2xs border border-slate-200 dark:border-slate-700"
                  title="الرجوع للوحة التحكم الرئيسية"
                >
                  <ArrowRight className={`w-4 h-4 ${getAccentTextClass()}`} />
                  <span className="hidden md:inline">الرئيسية</span>
                </button>
              )}

              {/* Creative 3D-Tech Platform Logo & Author Badge */}
              <CreativePlatformLogo onClick={() => setCurrentView('home')} />
            </div>

            {/* Right: Actions & Tools */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Quick Glossary Trigger */}
              <button
                id="header-quick-dictionary-btn"
                onClick={() => setIsDrawerOpen(true)}
                className="p-2 sm:px-3 sm:py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 shadow-2xs"
                title="فتح قاموس الـ 39 مصطلحاً السريع"
              >
                <Search className={`w-4 h-4 ${getAccentTextClass()} shrink-0`} />
                <span className="hidden lg:inline">قاموس المصطلحات (39)</span>
                <span className="hidden sm:inline lg:hidden">القاموس</span>
              </button>

              {/* Theme & Palette Studio Button */}
              <button
                id="header-theme-customizer-btn"
                onClick={() => setIsThemeModalOpen(true)}
                className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors border border-slate-200 dark:border-slate-700 shadow-2xs flex items-center gap-1.5 text-xs font-bold"
                title="تخصيص ألوان وخلفية الواجهة بالكامل"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-xs shrink-0"
                  style={{ backgroundColor: accentOption.colorHex }}
                />
                <Palette className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="hidden xl:inline">تخصيص الواجهة</span>
              </button>

              {/* Instant Light/Dark Quick Toggle */}
              <button
                id="theme-quick-toggle-btn"
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700 shadow-2xs"
                title={theme === 'dark' ? 'التبديل الفوري للوضع النهاري الأبيض' : 'التبديل الفوري للوضع الليلي الداكن'}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              </button>

              {/* Quiz Platform CTA */}
              <button
                id="header-launch-quiz-btn"
                onClick={() => setCurrentView('quiz')}
                className={`p-2 sm:px-3.5 sm:py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-2xs ${getAccentBtnClass()}`}
                title="دخول منصة ومحاكي الاختبارات"
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">منصة الاختبارات</span>
              </button>
            </div>
          </div>
        </div>

        {/* CREATIVE HORIZONTAL PLATFORM CONTENT DOCK (شريط كبسولات المحتوى التفاعلي المبتكر) */}
        <div className={`border-t ${canvasOption.borderClass} ${canvasOption.subBarBgClass} backdrop-blur-md relative`}>
          <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-2.5 sm:py-3 scrollbar-none text-xs">
              
              {/* Home Pill */}
              <button
                id="nav-pill-home"
                onClick={() => setCurrentView('home')}
                className={`group relative px-3.5 py-2 rounded-2xl shrink-0 flex items-center gap-2.5 transition-all duration-300 border ${
                  currentView === 'home'
                    ? `${getAccentBtnClass()} border-transparent shadow-lg scale-102 font-black ring-2 ring-offset-2 dark:ring-offset-slate-900 ring-blue-500/30`
                    : 'bg-white/90 dark:bg-slate-900/90 border-slate-200/90 dark:border-slate-800/90 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 font-bold shadow-xs hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                <HubThumbnail hubId="home" size="sm" className="group-hover:scale-105" />
                <div className="flex flex-col text-right leading-tight">
                  <span className="text-xs font-black">الرئيسية</span>
                  <span className="text-[9px] font-latin opacity-70">Dashboard</span>
                </div>
                {currentView === 'home' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                )}
              </button>

              <div className="h-7 w-px bg-slate-200 dark:bg-slate-800 shrink-0 mx-0.5" />

              {/* Module Pills with Creative Mini Thumbnails */}
              {navHubs.map((hub) => {
                const isActive = currentView === hub.id;
                return (
                  <button
                    key={hub.id}
                    id={`nav-pill-${hub.id}`}
                    onClick={() => setCurrentView(hub.id)}
                    className={`group relative px-3.5 py-2 rounded-2xl shrink-0 flex items-center gap-2.5 transition-all duration-300 border ${
                      isActive
                        ? `${getAccentBtnClass()} border-transparent shadow-lg scale-102 font-black ring-2 ring-offset-2 dark:ring-offset-slate-900 ring-blue-500/30`
                        : 'bg-white/90 dark:bg-slate-900/90 border-slate-200/90 dark:border-slate-800/90 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 font-bold shadow-xs hover:shadow-md hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Creative Visual Thumbnail Badge */}
                    <HubThumbnail hubId={hub.id as HubType} size="sm" className="group-hover:scale-110 transition-transform shadow-xs" />

                    {/* Titles */}
                    <div className="flex flex-col text-right leading-tight">
                      <span className="text-xs font-black">{hub.titleAr}</span>
                      <span className="text-[9px] font-latin opacity-70 tracking-tight">{hub.titleEn}</span>
                    </div>

                    {/* Count Pill Badge */}
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-black shrink-0 transition-all ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 group-hover:border-slate-400'
                    }`}>
                      {hub.shortCount}
                    </span>

                    {/* Glow dot indicator on active */}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-xs animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* HOMEPAGE VIEW: MODERN SQUARE BENTO DASHBOARD */}
        {currentView === 'home' && (
          <div id="homepage-dashboard" className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            
            {/* Top Quick-Stats & Welcome Bar with Creative Thumbnails */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div
                onClick={() => setCurrentView('tenses')}
                className={`${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:border-blue-500/60 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs transition-all cursor-pointer group`}
              >
                <HubThumbnail hubId="tenses" size="sm" className="group-hover:scale-110" />
                <div>
                  <div className="text-base sm:text-lg font-black text-slate-950 dark:text-white leading-none">5 أزمنة</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold mt-1">25 تمريناً مشروحاً</div>
                </div>
              </div>

              <div
                onClick={() => setCurrentView('definitions')}
                className={`${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:border-cyan-500/60 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs transition-all cursor-pointer group`}
              >
                <HubThumbnail hubId="definitions" size="sm" className="group-hover:scale-110" />
                <div>
                  <div className="text-base sm:text-lg font-black text-slate-950 dark:text-white leading-none">39 مصطلحاً</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold mt-1">معتمد من المرجع</div>
                </div>
              </div>

              <div
                onClick={() => setCurrentView('grammar')}
                className={`${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:border-amber-500/60 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs transition-all cursor-pointer group`}
              >
                <HubThumbnail hubId="grammar" size="sm" className="group-hover:scale-110" />
                <div>
                  <div className="text-base sm:text-lg font-black text-slate-950 dark:text-white leading-none">50 سؤالاً</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold mt-1">قواعد مع التفسير</div>
                </div>
              </div>

              <div
                onClick={() => setCurrentView('quiz')}
                className={`${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:border-emerald-500/60 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs transition-all cursor-pointer group`}
              >
                <HubThumbnail hubId="quiz" size="sm" className="group-hover:scale-110" />
                <div>
                  <div className="text-base sm:text-lg font-black text-slate-950 dark:text-white leading-none">محاكي شامل</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold mt-1">توقيت وتصحيح تفصيلي</div>
                </div>
              </div>
            </div>

            {/* Author Credit & Reference Banner */}
            <div className={`relative overflow-hidden rounded-3xl border-2 ${getAccentBorderClass()} ${getAccentBgLightClass()} p-5 sm:p-7 shadow-xs`}>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-black font-latin ${getAccentBadgeClass()}`}>
                      Author Reference
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">كلية الحاسبات والمعلومات</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white">
                    بنك أسئلة وشروحات مادة اللغة الإنجليزية للتقنية (English for IT)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                    منصة تفاعلية موثقة ومطابقة لمحتوى المرجع المعتمد، إعداد ومراجعة الطالب <strong className={`font-black ${getAccentTextClass()}`}>Fathy Said</strong>، شاملة الأزمنة، المصطلحات، تكوين الكلمات، بنك القواعد، ونصوص القراءة.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setIsThemeModalOpen(true)}
                    className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-black transition-all flex items-center gap-2 shadow-2xs"
                  >
                    <Palette className="w-4 h-4 text-slate-500" />
                    <span>تغيير مظهر الواجهة</span>
                  </button>

                  <button
                    onClick={() => setCurrentView('quiz')}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 shadow-md hover:scale-102 ${getAccentBtnClass()}`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>ابدأ الاختبار التجريبي</span>
                  </button>
                </div>
              </div>
            </div>

            {/* SQUARE BENTO GRID SECTIONS */}
            <div>
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                  <LayoutGrid className={`w-5 h-5 ${getAccentTextClass()}`} />
                  <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                    أقسام المنهج ومسارات المذاكرة التفاعلية
                  </h2>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                  6 مسارات تخصصية
                </span>
              </div>

              {/* Bento Grid: 6 Distinct Square Cards With Creative Visual Thumbnails */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {navHubs.map((hub) => {
                  return (
                    <div
                      key={hub.id}
                      id={`bento-card-${hub.id}`}
                      onClick={() => setCurrentView(hub.id)}
                      className={`group relative ${canvasOption.cardBgClass} rounded-3xl border-2 p-5 sm:p-6 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 hover:-translate-y-1 hover:${getAccentBorderClass()} ${
                        hub.isFeatured
                          ? `${getAccentBorderClass()} ${getAccentBgLightClass()}`
                          : `${canvasOption.borderClass}`
                      }`}
                    >
                      {/* Card Top Header with Creative Visual Thumbnail */}
                      <div className="flex items-start justify-between gap-3">
                        <HubThumbnail
                          hubId={hub.id as HubType}
                          size="md"
                          className="group-hover:scale-108 group-hover:rotate-1 transition-all duration-300 shadow-md"
                        />
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs font-mono font-black text-slate-400 dark:text-slate-500">
                            {hub.num}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${getAccentBadgeClass()}`}>
                            {hub.badge}
                          </span>
                        </div>
                      </div>

                      {/* Card Content Body */}
                      <div className="space-y-1.5">
                        <h3 className={`text-lg sm:text-xl font-black text-slate-950 dark:text-white group-hover:${getAccentTextClass()} transition-colors`}>
                          {hub.titleAr}
                        </h3>
                        <div className="text-xs font-latin font-bold text-slate-500 dark:text-slate-400">
                          {hub.titleEn}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 pt-1">
                          {hub.shortDesc}
                        </p>
                      </div>

                      {/* Card Footer Action */}
                      <div className={`pt-3 border-t ${canvasOption.borderClass} flex items-center justify-between text-xs font-black ${getAccentTextClass()}`}>
                        <span>دخول ومذاكرة القسم</span>
                        <div className={`w-7 h-7 rounded-full ${getAccentBgLightClass()} flex items-center justify-center group-hover:${getAccentBtnClass()} transition-colors`}>
                          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Quick Tools Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div
                onClick={() => setIsDrawerOpen(true)}
                className={`p-4 rounded-2xl ${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:${getAccentBorderClass()} transition-all cursor-pointer flex items-center justify-between shadow-2xs group`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Search className={`w-4 h-4 ${getAccentTextClass()}`} />
                    <h4 className="text-sm font-black text-slate-950 dark:text-white">
                      قاموس البحث الفوري (39)
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500">ابحث عن أي مصطلح إنجليزي أو عربي بضغطة واحدة</p>
                </div>
                <div className={`w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:${getAccentBtnClass()} transition-colors shrink-0`}>
                  <ChevronLeft className="w-4 h-4" />
                </div>
              </div>

              <div
                onClick={() => setCurrentView('quiz')}
                className={`p-4 rounded-2xl ${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:${getAccentBorderClass()} transition-all cursor-pointer flex items-center justify-between shadow-2xs group`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap className={`w-4 h-4 ${getAccentTextClass()}`} />
                    <h4 className="text-sm font-black text-slate-950 dark:text-white">
                      محاكي الامتحان النهائي
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500">20 سؤالاً شاملاً مع توقيت زمني وتصحيح تفصيلي</p>
                </div>
                <div className={`w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:${getAccentBtnClass()} transition-colors shrink-0`}>
                  <ChevronLeft className="w-4 h-4" />
                </div>
              </div>

              <div
                onClick={() => setCurrentView('grammar')}
                className={`p-4 rounded-2xl ${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} hover:${getAccentBorderClass()} transition-all cursor-pointer flex items-center justify-between shadow-2xs group`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Zap className={`w-4 h-4 ${getAccentTextClass()}`} />
                    <h4 className="text-sm font-black text-slate-950 dark:text-white">
                      فخاخ القواعد (ليه دي بالذات؟)
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500">بنك الـ 50 سؤالاً مع كشف المشتتات والزتونة</p>
                </div>
                <div className={`w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:${getAccentBtnClass()} transition-colors shrink-0`}>
                  <ChevronLeft className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>
        )}

        {/* SECTION 1: TENSES */}
        {currentView === 'tenses' && (
          <div className="animate-in fade-in duration-200">
            <TensesView onSelectTerm={handleOpenTermModal} />
          </div>
        )}

        {/* SECTION 2: DEFINITIONS */}
        {currentView === 'definitions' && (
          <div className="animate-in fade-in duration-200">
            <DefinitionsView onSelectTerm={handleOpenTermModal} />
          </div>
        )}

        {/* SECTION 3: WORD FORMATION */}
        {currentView === 'word_formation' && (
          <div className="animate-in fade-in duration-200">
            <WordFormationView onSelectTerm={handleOpenTermModal} />
          </div>
        )}

        {/* SECTION 4: GRAMMAR BANK */}
        {currentView === 'grammar' && (
          <div className="animate-in fade-in duration-200">
            <GrammarPracticeView onSelectTerm={handleOpenTermModal} />
          </div>
        )}

        {/* SECTION 5: READING PASSAGES */}
        {currentView === 'reading' && (
          <div className="animate-in fade-in duration-200">
            <ReadingView onSelectTerm={handleOpenTermModal} />
          </div>
        )}

        {/* SECTION 6: EXAM SIMULATOR */}
        {currentView === 'quiz' && (
          <div className="animate-in fade-in duration-200">
            <QuizEngineView />
          </div>
        )}
      </main>

      {/* COMPREHENSIVE THEME & PALETTE MODAL (استوديو تخصيص الواجهة الشامل) */}
      {isThemeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className={`w-full max-w-xl ${canvasOption.cardBgClass} border-2 ${canvasOption.borderClass} rounded-3xl shadow-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto`}
            dir="rtl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-2xl ${getAccentBadgeClass()}`}>
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-950 dark:text-white">
                    تخصيص الواجهة والألوان بالكامل
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    اختر نمط الخلفية المناسب لراحتك ولون التمييز المفضل لديك
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsThemeModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 1. Base Canvas Theme Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 dark:text-slate-100">
                  1. نمط خلفية الواجهة (Canvas Background Theme):
                </span>
                <span className="text-[11px] font-bold text-slate-500 font-mono">
                  {canvasOption.nameAr}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {canvasOptions.map((opt) => {
                  const isSelected = opt.id === canvasTheme;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setCanvasTheme(opt.id)}
                      className={`p-3.5 rounded-2xl border-2 text-right transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? `${getAccentBorderClass()} ${getAccentBgLightClass()} shadow-xs`
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 bg-white/50 dark:bg-slate-850/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-6 h-6 rounded-xl border-2 border-slate-300 dark:border-slate-600 shadow-xs shrink-0"
                          style={{ backgroundColor: opt.previewColor }}
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {opt.nameAr}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {opt.mode === 'light' ? 'نهاري مريح' : 'ليلي داكن'}
                          </div>
                        </div>
                      </div>
                      {isSelected && <CheckCircle2 className={`w-5 h-5 ${getAccentTextClass()} shrink-0`} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Accent Color Palette Selector */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 dark:text-slate-100">
                  2. لون التمييز والأزرار (Accent Color):
                </span>
                <span className="text-[11px] font-bold text-slate-500">
                  {accentOption.nameAr}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {accentOptions.map((opt) => {
                  const isSelected = opt.id === accentColor;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setAccentColor(opt.id)}
                      className={`p-2.5 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-1.5 ${
                        isSelected
                          ? `${opt.borderClass} ${opt.bgLightClass} shadow-xs font-black`
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 bg-white/40 dark:bg-slate-800/40'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full shadow-xs border border-black/10 dark:border-white/10"
                        style={{ backgroundColor: opt.colorHex }}
                      />
                      <span className="text-[11px] text-slate-800 dark:text-slate-200 truncate w-full">
                        {opt.nameAr.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={toggleTheme}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span>تبديل نهاري/ليلي سريع</span>
              </button>

              <button
                onClick={() => setIsThemeModalOpen(false)}
                className={`px-5 py-2 rounded-xl text-xs font-black ${getAccentBtnClass()}`}
              >
                حفظ وإغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Fast-Glossary Drawer */}
      <QuickLookupDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* Global Single-Term Detail Modal */}
      <TermTranslationModal
        term={selectedTermForModal}
        isOpen={!!selectedTermForModal}
        onClose={() => setSelectedTermForModal(null)}
      />

      {/* Footer */}
      <footer className={`mt-auto border-t-2 ${canvasOption.borderClass} ${canvasOption.cardBgClass} py-6 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors`}>
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-2 font-bold">
            <span className="text-slate-900 dark:text-white font-black">English for IT Study Bank</span>
            <span>•</span>
            <span>إعداد وتوثيق: <strong className={`font-black ${getAccentTextClass()}`}>Fathy Said</strong></span>
            <span>•</span>
            <span>مرجع معتمد 2026</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            شامل الأزمنة (5) • المصطلحات (39) • تكوين الكلمات (8) • بنك القواعد (50) • نصوص القراءة • محاكي الامتحانات
          </p>
        </div>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <MainAppContent />
    </ThemeProvider>
  );
}

export default App;

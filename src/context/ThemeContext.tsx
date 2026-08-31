import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode不易 = 'light' | 'dark';
export type CanvasTheme = 'light_clean' | 'warm_paper' | 'dark_slate' | 'midnight_navy' | 'cyber_stealth';

export type AccentColor =
  | 'blue'
  | 'indigo'
  | 'emerald'
  | 'teal'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'deep_blue';

export interface CanvasOption {
  id: CanvasTheme;
  nameAr: string;
  mode: 'light' | 'dark';
  bgClass: string;
  cardBgClass: string;
  headerBgClass: string;
  subBarBgClass: string;
  borderClass: string;
  textPrimaryClass: string;
  textSecondaryClass: string;
  previewColor: string;
}

export const CANVAS_OPTIONS: CanvasOption[] = [
  {
    id: 'light_clean',
    nameAr: 'نهاري نقي (Crisp White)',
    mode: 'light',
    bgClass: 'bg-slate-50',
    cardBgClass: 'bg-white',
    headerBgClass: 'bg-white/95',
    subBarBgClass: 'bg-slate-100/80',
    borderClass: 'border-slate-200',
    textPrimaryClass: 'text-slate-950',
    textSecondaryClass: 'text-slate-600',
    previewColor: '#f8fafc'
  },
  {
    id: 'warm_paper',
    nameAr: 'ورقي دافئ مريح للعين (Warm Paper)',
    mode: 'light',
    bgClass: 'bg-amber-50/50',
    cardBgClass: 'bg-stone-50',
    headerBgClass: 'bg-stone-50/95',
    subBarBgClass: 'bg-amber-100/60',
    borderClass: 'border-stone-300/80',
    textPrimaryClass: 'text-stone-900',
    textSecondaryClass: 'text-stone-700',
    previewColor: '#fef3c7'
  },
  {
    id: 'dark_slate',
    nameAr: 'ليلي كلاسيكي (Deep Slate)',
    mode: 'dark',
    bgClass: 'bg-slate-950',
    cardBgClass: 'bg-slate-900',
    headerBgClass: 'bg-slate-900/95',
    subBarBgClass: 'bg-slate-950/80',
    borderClass: 'border-slate-800',
    textPrimaryClass: 'text-slate-100',
    textSecondaryClass: 'text-slate-400',
    previewColor: '#0f172a'
  },
  {
    id: 'midnight_navy',
    nameAr: 'أزرق كحلي ملكي (Midnight Navy)',
    mode: 'dark',
    bgClass: 'bg-[#0a1128]',
    cardBgClass: 'bg-[#101c42]',
    headerBgClass: 'bg-[#101c42]/95',
    subBarBgClass: 'bg-[#0a1128]/80',
    borderClass: 'border-blue-900/60',
    textPrimaryClass: 'text-blue-50',
    textSecondaryClass: 'text-blue-300',
    previewColor: '#0a1128'
  },
  {
    id: 'cyber_stealth',
    nameAr: 'أسود فاحم تكنولوجي (Cyber Stealth)',
    mode: 'dark',
    bgClass: 'bg-neutral-950',
    cardBgClass: 'bg-neutral-900',
    headerBgClass: 'bg-neutral-900/95',
    subBarBgClass: 'bg-neutral-950/80',
    borderClass: 'border-neutral-800',
    textPrimaryClass: 'text-neutral-100',
    textSecondaryClass: 'text-neutral-400',
    previewColor: '#000000'
  }
];

export interface AccentOption {
  id: AccentColor;
  nameAr: string;
  nameEn: string;
  colorHex: string;
  primaryClass: string;
  hoverClass: string;
  textClass: string;
  badgeClass: string;
  borderClass: string;
  ringClass: string;
  bgLightClass: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  {
    id: 'blue',
    nameAr: 'أزرق تقني (Tech Blue)',
    nameEn: 'Tech Blue',
    colorHex: '#2563eb',
    primaryClass: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20',
    hoverClass: 'hover:bg-blue-700',
    textClass: 'text-blue-600 dark:text-blue-400',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/80 dark:text-blue-300 dark:border-blue-800',
    borderClass: 'border-blue-600/40 hover:border-blue-600 focus:border-blue-600',
    ringClass: 'focus:ring-2 focus:ring-blue-600 focus:outline-hidden',
    bgLightClass: 'bg-blue-50 dark:bg-blue-950/40'
  },
  {
    id: 'indigo',
    nameAr: 'نيلي أكاديمي (Royal Indigo)',
    nameEn: 'Royal Indigo',
    colorHex: '#4f46e5',
    primaryClass: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20',
    hoverClass: 'hover:bg-indigo-700',
    textClass: 'text-indigo-600 dark:text-indigo-400',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/80 dark:text-indigo-300 dark:border-indigo-800',
    borderClass: 'border-indigo-600/40 hover:border-indigo-600 focus:border-indigo-600',
    ringClass: 'focus:ring-2 focus:ring-indigo-600 focus:outline-hidden',
    bgLightClass: 'bg-indigo-50 dark:bg-indigo-950/40'
  },
  {
    id: 'emerald',
    nameAr: 'زمردي هادئ (Emerald Green)',
    nameEn: 'Emerald Green',
    colorHex: '#059669',
    primaryClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20',
    hoverClass: 'hover:bg-emerald-700',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800',
    borderClass: 'border-emerald-600/40 hover:border-emerald-600 focus:border-emerald-600',
    ringClass: 'focus:ring-2 focus:ring-emerald-600 focus:outline-hidden',
    bgLightClass: 'bg-emerald-50 dark:bg-emerald-950/40'
  },
  {
    id: 'teal',
    nameAr: 'سماوي بترولي (Petroleum Teal)',
    nameEn: 'Petroleum Teal',
    colorHex: '#0d9488',
    primaryClass: 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-500/20',
    hoverClass: 'hover:bg-teal-700',
    textClass: 'text-teal-600 dark:text-teal-400',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/80 dark:text-teal-300 dark:border-teal-800',
    borderClass: 'border-teal-600/40 hover:border-teal-600 focus:border-teal-600',
    ringClass: 'focus:ring-2 focus:ring-teal-600 focus:outline-hidden',
    bgLightClass: 'bg-teal-50 dark:bg-teal-950/40'
  },
  {
    id: 'violet',
    nameAr: 'بنفسجي ملكي (Royal Violet)',
    nameEn: 'Royal Violet',
    colorHex: '#7c3aed',
    primaryClass: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-500/20',
    hoverClass: 'hover:bg-violet-700',
    textClass: 'text-violet-600 dark:text-violet-400',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/80 dark:text-violet-300 dark:border-violet-800',
    borderClass: 'border-violet-600/40 hover:border-violet-600 focus:border-violet-600',
    ringClass: 'focus:ring-2 focus:ring-violet-600 focus:outline-hidden',
    bgLightClass: 'bg-violet-50 dark:bg-violet-950/40'
  },
  {
    id: 'amber',
    nameAr: 'عسلي كهرماني (Warm Amber)',
    nameEn: 'Warm Amber',
    colorHex: '#d97706',
    primaryClass: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20',
    hoverClass: 'hover:bg-amber-700',
    textClass: 'text-amber-600 dark:text-amber-400',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800',
    borderClass: 'border-amber-600/40 hover:border-amber-600 focus:border-amber-600',
    ringClass: 'focus:ring-2 focus:ring-amber-600 focus:outline-hidden',
    bgLightClass: 'bg-amber-50 dark:bg-amber-950/40'
  },
  {
    id: 'rose',
    nameAr: 'قرمزي ياقوتي (Ruby Rose)',
    nameEn: 'Ruby Rose',
    colorHex: '#e11d48',
    primaryClass: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/20',
    hoverClass: 'hover:bg-rose-700',
    textClass: 'text-rose-600 dark:text-rose-400',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800',
    borderClass: 'border-rose-600/40 hover:border-rose-600 focus:border-rose-600',
    ringClass: 'focus:ring-2 focus:ring-rose-600 focus:outline-hidden',
    bgLightClass: 'bg-rose-50 dark:bg-rose-950/40'
  },
  {
    id: 'deep_blue',
    nameAr: 'كحلي داكن (Navy Blue)',
    nameEn: 'Navy Blue',
    colorHex: '#1e3a8a',
    primaryClass: 'bg-slate-900 hover:bg-slate-950 text-white dark:bg-blue-900 dark:hover:bg-blue-800 shadow-slate-900/20',
    hoverClass: 'hover:bg-slate-950',
    textClass: 'text-slate-900 dark:text-blue-300',
    badgeClass: 'bg-slate-100 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
    borderClass: 'border-slate-900/40 hover:border-slate-900 focus:border-slate-900',
    ringClass: 'focus:ring-2 focus:ring-slate-900 focus:outline-hidden',
    bgLightClass: 'bg-slate-100 dark:bg-slate-900/60'
  }
];

interface ThemeContextType {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  canvasTheme: CanvasTheme;
  setCanvasTheme: (canvas: CanvasTheme) => void;
  canvasOption: CanvasOption;
  canvasOptions: CanvasOption[];
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;
  accentOption: AccentOption;
  accentOptions: AccentOption[];
  getAccentBtnClass: () => string;
  getAccentSecondaryBtnClass: () => string;
  getAccentBorderClass: () => string;
  getAccentTextClass: () => string;
  getAccentBadgeClass: () => string;
  getAccentRingClass: () => string;
  getAccentBgLightClass: () => string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [canvasTheme, setCanvasThemeState] = useState<CanvasTheme>(() => {
    try {
      const saved = localStorage.getItem('study_bank_canvas') as CanvasTheme;
      const valid = CANVAS_OPTIONS.some((opt) => opt.id === saved);
      return valid ? saved : 'light_clean';
    } catch {
      return 'light_clean';
    }
  });

  const [accentColor, setAccentColorState] = useState<AccentColor>(() => {
    try {
      const saved = localStorage.getItem('study_bank_accent') as AccentColor;
      const valid = ACCENT_OPTIONS.some((opt) => opt.id === saved);
      return valid ? saved : 'blue';
    } catch {
      return 'blue';
    }
  });

  const currentCanvas = CANVAS_OPTIONS.find((opt) => opt.id === canvasTheme) || CANVAS_OPTIONS[0];
  const currentAccent不易 = ACCENT_OPTIONS.find((opt) => opt.id === accentColor) || ACCENT_OPTIONS[0];

  const currentMode = currentCanvas.mode;

  useEffect(() => {
    try {
      localStorage.setItem('study_bank_canvas', canvasTheme);
      localStorage.setItem('study_bank_theme', currentMode);
    } catch {
      // ignore
    }

    const root = document.documentElement;
    if (currentMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.setAttribute('data-canvas', canvasTheme);
    root.setAttribute('data-accent', accentColor);
    root.style.setProperty('--accent-color', currentAccent不易.colorHex);
  }, [canvasTheme, accentColor, currentMode, currentAccent不易]);

  const setTheme = (mode: 'light' | 'dark') => {
    if (mode === 'light') {
      setCanvasThemeState('light_clean');
    } else {
      setCanvasThemeState('dark_slate');
    }
  };

  const toggleTheme不易 = () => {
    if (currentMode === 'light') {
      setCanvasThemeState('dark_slate');
    } else {
      setCanvasThemeState('light_clean');
    }
  };

  const setCanvasTheme = (newCanvas: CanvasTheme) => {
    setCanvasThemeState(newCanvas);
  };

  const setAccentColor = (newAccent: AccentColor) => {
    setAccentColorState(newAccent);
  };

  const getAccentBtnClass = () => currentAccent不易.primaryClass;
  const getAccentBorderClass = () => currentAccent不易.borderClass;
  const getAccentTextClass不容易 = () => currentAccent不易.textClass;
  const getAccentBadgeClass = () => currentAccent不易.badgeClass;
  const getAccentRingClass = () => currentAccent不易.ringClass;
  const getAccentBgLightClass = () => currentAccent不易.bgLightClass;
  const getAccentSecondaryBtnClass = () => {
    return `${currentAccent不易.bgLightClass} ${currentAccent不易.textClass} border ${currentAccent不易.borderClass} hover:opacity-90 transition-all font-bold`;
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: currentMode,
        setTheme,
        toggleTheme: toggleTheme不易,
        canvasTheme,
        setCanvasTheme,
        canvasOption: currentCanvas,
        canvasOptions: CANVAS_OPTIONS,
        accentColor,
        setAccentColor,
        accentOption: currentAccent不易,
        accentOptions: ACCENT_OPTIONS,
        getAccentBtnClass,
        getAccentSecondaryBtnClass,
        getAccentBorderClass,
        getAccentTextClass: getAccentTextClass不容易,
        getAccentBadgeClass,
        getAccentRingClass,
        getAccentBgLightClass
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context不易 = useContext(ThemeContext);
  if (!context不易) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context不易;
};

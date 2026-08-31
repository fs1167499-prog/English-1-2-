import React from 'react';
import {
  Clock,
  BookA,
  Layers,
  FileQuestion,
  BookOpen,
  GraduationCap,
  Sparkles,
  Zap,
  Cpu,
  Binary,
  Code2,
  GitCommit,
  CheckCircle2,
  Terminal,
  Target,
  Search,
  Compass
} from 'lucide-react';

export type HubType = 'tenses' | 'definitions' | 'word_formation' | 'grammar' | 'reading' | 'quiz' | 'home';

interface HubThumbnailProps {
  hubId: HubType;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
  isHovered?: boolean;
}

/**
 * Creative Visual Thumbnail Component for English for IT Hubs
 * Features multi-layered tech artwork, glow accents, and isometric visual motifs.
 */
export const HubThumbnail: React.FC<HubThumbnailProps> = ({
  hubId,
  size = 'md',
  className = '',
  isHovered = false,
}) => {
  // Dimensions per size
  const sizeConfig = {
    sm: 'w-10 h-10 rounded-xl',
    md: 'w-14 h-14 rounded-2xl',
    lg: 'w-20 h-20 rounded-3xl',
    hero: 'w-full h-32 sm:h-36 rounded-3xl'
  };

  switch (hubId) {
    case 'tenses':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          {/* Cyber Grid & Circuit Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
          
          {/* Glowing Orbital Ring */}
          <div className="absolute -right-2 -bottom-2 w-16 h-16 rounded-full border border-white/20 border-dashed animate-[spin_12s_linear_infinite]" />
          
          {/* Visual Elements */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="relative">
              <Clock className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7'} text-white drop-shadow-md`} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-blue-700 animate-pulse" />
            </div>
            {size === 'hero' && (
              <div className="mt-2 flex items-center gap-1 text-[10px] font-mono font-bold bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-xs">
                <span>V1</span>
                <span className="text-amber-300">→</span>
                <span>V2</span>
                <span className="text-emerald-300">→</span>
                <span>V-ing</span>
              </div>
            )}
          </div>

          {/* Corner Tech Tag */}
          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60 tracking-wider">
            T-01
          </div>
        </div>
      );

    case 'definitions':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-cyan-600 via-blue-600 to-teal-500 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
          <div className="absolute -left-3 -top-3 w-14 h-14 rounded-full bg-white/10 blur-xs" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="relative">
              <BookA className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7'} text-white drop-shadow-md`} />
              <span className="absolute -bottom-1 -right-1 px-1 rounded-md bg-black/40 text-[9px] font-mono font-black text-cyan-200 border border-cyan-300/30">
                39
              </span>
            </div>
            {size === 'hero' && (
              <div className="mt-2 flex items-center gap-1 font-mono text-[10px] bg-black/30 px-2.5 py-0.5 rounded-full">
                <Terminal className="w-3 h-3 text-cyan-300" />
                <span className="text-cyan-100">IT_CODEX.dict</span>
              </div>
            )}
          </div>

          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60 tracking-wider">
            GL-02
          </div>
        </div>
      );

    case 'word_formation':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-500 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
          <div className="absolute right-0 top-0 w-12 h-12 rounded-bl-3xl bg-white/10" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="relative">
              <Layers className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7'} text-white drop-shadow-md`} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-purple-700 animate-ping" />
            </div>
            {size === 'hero' && (
              <div className="mt-2 flex items-center gap-1 text-[10px] font-mono font-bold bg-black/30 px-2 py-0.5 rounded-full">
                <span className="text-amber-300">[Pre]</span>
                <span>+</span>
                <span className="text-cyan-300">[Root]</span>
                <span>+</span>
                <span className="text-emerald-300">[Suf]</span>
              </div>
            )}
          </div>

          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60 tracking-wider">
            WF-03
          </div>
        </div>
      );

    case 'grammar':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="relative">
              <FileQuestion className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7'} text-white drop-shadow-md`} />
              <span className="absolute -bottom-1 -right-1 px-1 rounded-md bg-black/40 text-[9px] font-mono font-black text-amber-200 border border-amber-300/30">
                50Q
              </span>
            </div>
            {size === 'hero' && (
              <div className="mt-2 flex items-center gap-1 text-[10px] font-mono font-bold bg-black/30 px-2 py-0.5 rounded-full">
                <Target className="w-3 h-3 text-amber-300" />
                <span>Explanations & Traps</span>
              </div>
            )}
          </div>

          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60 tracking-wider">
            GB-04
          </div>
        </div>
      );

    case 'reading':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-500 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="relative">
              <BookOpen className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7'} text-white drop-shadow-md`} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-300 ring-2 ring-teal-700 animate-pulse" />
            </div>
            {size === 'hero' && (
              <div className="mt-2 flex items-center gap-1 text-[10px] font-mono font-bold bg-black/30 px-2 py-0.5 rounded-full">
                <span>Passage 1 & 2 • Comprehension</span>
              </div>
            )}
          </div>

          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60 tracking-wider">
            RP-05
          </div>
        </div>
      );

    case 'quiz':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-600 to-indigo-700 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="relative">
              <GraduationCap className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7'} text-white drop-shadow-lg`} />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 ring-2 ring-emerald-600 flex items-center justify-center text-[7px] font-black text-black">
                ★
              </span>
            </div>
            {size === 'hero' && (
              <div className="mt-2 flex items-center gap-1 text-[10px] font-mono font-bold bg-black/40 px-2.5 py-0.5 rounded-full border border-emerald-300/30">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>20-Question Full Simulation</span>
              </div>
            )}
          </div>

          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60 tracking-wider">
            SIM-06
          </div>
        </div>
      );

    case 'home':
    default:
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 text-white flex items-center justify-center shadow-md transition-all duration-300 ${sizeConfig[size]} ${className}`}
        >
          <div className="relative z-10">
            <Cpu className={`${size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6'} text-blue-300`} />
          </div>
          <div className="absolute top-1 left-1.5 font-mono text-[9px] font-black text-white/60">
            HUB
          </div>
        </div>
      );
  }
};

/**
 * Creative Platform Brand Logo & Emblem
 * Represents Computer Science & Information Technology with English Studies
 */
export const CreativePlatformLogo: React.FC<{ onClick?: () => void; className?: string }> = ({
  onClick,
  className = '',
}) => {
  return (
    <div
      onClick={onClick}
      className={`group flex items-center gap-3 cursor-pointer select-none transition-all ${className}`}
      title="English for IT • المرجع الشامل إعداد Fathy Said"
    >
      {/* 3D Cyber Emblem */}
      <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-sky-400 p-0.5 shadow-md group-hover:shadow-blue-500/20 group-hover:scale-105 transition-all duration-300">
        <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center relative overflow-hidden">
          {/* Circuit Lines */}
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:6px_6px]" />
          
          {/* Glow Core */}
          <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-500/40 blur-xs" />
          
          {/* IT + Book Monogram Glyph */}
          <div className="relative z-10 flex items-center justify-center font-latin font-black text-white tracking-tighter">
            <span className="text-xs sm:text-sm bg-gradient-to-r from-blue-400 via-cyan-300 to-white bg-clip-text text-transparent">
              IT
            </span>
            <span className="text-[10px] text-amber-400 ml-0.5 group-hover:rotate-12 transition-transform">
              ✦
            </span>
          </div>

          {/* Micro active status beacon */}
          <span className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-400 ring-1 ring-slate-950 animate-pulse" />
        </div>
      </div>

      {/* Brand Typography & Author Credit */}
      <div className="flex flex-col text-right leading-tight min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-sm sm:text-base font-black text-slate-950 dark:text-white font-latin tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            English for IT
          </span>
          <span className="px-1.5 py-0.2 rounded-md bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-[10px] font-black font-latin border border-blue-200 dark:border-blue-800">
            PRO
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>إعداد:</span>
          <span className="font-black text-blue-600 dark:text-blue-400">Fathy Said</span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <span className="hidden sm:inline text-slate-600 dark:text-slate-400">المرجع المعتمد</span>
        </div>
      </div>
    </div>
  );
};

import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemePreset = 'emerald' | 'indigo' | 'cyan' | 'rose' | 'amber' | 'purple';
export type GlassPreset = 'medium' | 'high' | 'ultra';

export interface ThemeColors {
  primary: string;       // Hex e.g. "#10b981"
  text: string;          // Tailwind class e.g. "text-emerald-400"
  textPrimary: string;   // Tailwind class e.g. "text-emerald-500"
  textLight: string;     // Tailwind class e.g. "text-emerald-300"
  bg: string;            // Tailwind class e.g. "bg-emerald-500"
  bgHover: string;       // Tailwind class e.g. "hover:bg-emerald-400"
  bgMuted: string;       // Tailwind class e.g. "bg-emerald-500/10"
  bgDoubleMuted: string; // Tailwind class e.g. "bg-emerald-500/5"
  border: string;        // Tailwind class e.g. "border-emerald-500/20"
  borderLight: string;   // Tailwind class e.g. "border-emerald-500/10"
  borderHover: string;   // Tailwind class e.g. "hover:border-emerald-400/30"
  borderActive: string;  // Tailwind class e.g. "border-emerald-400"
  gradientFrom: string;  // Tailwind class e.g. "from-emerald-400"
  gradientTo: string;    // Tailwind class e.g. "to-teal-400"
  gradientBg: string;    // Tailwind class e.g. "from-emerald-500 to-teal-500"
  shadow: string;        // Tailwind class e.g. "shadow-emerald-500/10"
  ring: string;          // Tailwind class e.g. "focus:ring-emerald-500"
}

export interface ThemeContextProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  accent: ThemePreset;
  setAccent: (accent: ThemePreset) => void;
  glass: GlassPreset;
  setGlass: (glass: GlassPreset) => void;
  colors: ThemeColors;
  glassClass: string;
  glassBorder: string;
}

const colorMap: Record<ThemePreset, ThemeColors> = {
  emerald: {
    primary: '#10b981',
    text: 'text-emerald-400',
    textPrimary: 'text-emerald-500',
    textLight: 'text-emerald-300',
    bg: 'bg-emerald-500',
    bgHover: 'hover:bg-emerald-400',
    bgMuted: 'bg-emerald-500/10',
    bgDoubleMuted: 'bg-emerald-500/5',
    border: 'border-emerald-500/20',
    borderLight: 'border-emerald-500/10',
    borderHover: 'hover:border-emerald-400/30',
    borderActive: 'border-emerald-404', // Just a marker, in practice we'll use border-emerald-400
    gradientFrom: 'from-emerald-400',
    gradientTo: 'to-teal-500',
    gradientBg: 'from-emerald-505 via-emerald-500 to-teal-500',
    shadow: 'shadow-emerald-500/10',
    ring: 'focus:ring-emerald-500'
  },
  indigo: {
    primary: '#6366f1',
    text: 'text-indigo-400',
    textPrimary: 'text-indigo-500',
    textLight: 'text-indigo-300',
    bg: 'bg-indigo-500',
    bgHover: 'hover:bg-indigo-400',
    bgMuted: 'bg-indigo-500/10',
    bgDoubleMuted: 'bg-indigo-500/5',
    border: 'border-indigo-500/20',
    borderLight: 'border-indigo-500/10',
    borderHover: 'hover:border-indigo-400/30',
    borderActive: 'border-indigo-400',
    gradientFrom: 'from-indigo-400',
    gradientTo: 'to-purple-500',
    gradientBg: 'from-indigo-500 via-indigo-500 to-purple-500',
    shadow: 'shadow-indigo-500/10',
    ring: 'focus:ring-indigo-500'
  },
  cyan: {
    primary: '#06b6d4',
    text: 'text-cyan-400',
    textPrimary: 'text-cyan-500',
    textLight: 'text-cyan-300',
    bg: 'bg-cyan-500',
    bgHover: 'hover:bg-cyan-400',
    bgMuted: 'bg-cyan-500/10',
    bgDoubleMuted: 'bg-cyan-500/5',
    border: 'border-cyan-500/20',
    borderLight: 'border-cyan-500/10',
    borderHover: 'hover:border-cyan-400/30',
    borderActive: 'border-cyan-400',
    gradientFrom: 'from-cyan-400',
    gradientTo: 'to-sky-500',
    gradientBg: 'from-cyan-500 via-cyan-500 to-sky-500',
    shadow: 'shadow-cyan-500/10',
    ring: 'focus:ring-cyan-500'
  },
  rose: {
    primary: '#f43f5e',
    text: 'text-rose-400',
    textPrimary: 'text-rose-500',
    textLight: 'text-rose-300',
    bg: 'bg-rose-500',
    bgHover: 'hover:bg-rose-400',
    bgMuted: 'bg-rose-500/10',
    bgDoubleMuted: 'bg-rose-500/5',
    border: 'border-rose-500/20',
    borderLight: 'border-rose-500/10',
    borderHover: 'hover:border-rose-400/30',
    borderActive: 'border-rose-400',
    gradientFrom: 'from-rose-400',
    gradientTo: 'to-pink-500',
    gradientBg: 'from-rose-500 via-rose-500 to-pink-500',
    shadow: 'shadow-rose-500/10',
    ring: 'focus:ring-rose-500'
  },
  amber: {
    primary: '#f59e0b',
    text: 'text-amber-400',
    textPrimary: 'text-amber-500',
    textLight: 'text-amber-300',
    bg: 'bg-amber-500',
    bgHover: 'hover:bg-amber-400',
    bgMuted: 'bg-amber-500/10',
    bgDoubleMuted: 'bg-amber-500/5',
    border: 'border-amber-500/20',
    borderLight: 'border-amber-500/10',
    borderHover: 'hover:border-amber-400/30',
    borderActive: 'border-amber-400',
    gradientFrom: 'from-amber-400',
    gradientTo: 'to-orange-500',
    gradientBg: 'from-amber-500 via-amber-500 to-orange-500',
    shadow: 'shadow-amber-500/10',
    ring: 'focus:ring-amber-500'
  },
  purple: {
    primary: '#a855f7',
    text: 'text-purple-400',
    textPrimary: 'text-purple-500',
    textLight: 'text-purple-300',
    bg: 'bg-purple-500',
    bgHover: 'hover:bg-purple-400',
    bgMuted: 'bg-purple-500/10',
    bgDoubleMuted: 'bg-purple-500/5',
    border: 'border-purple-500/20',
    borderLight: 'border-purple-500/10',
    borderHover: 'hover:border-purple-400/30',
    borderActive: 'border-purple-400',
    gradientFrom: 'from-purple-400',
    gradientTo: 'to-fuchsia-500',
    gradientBg: 'from-purple-500 via-purple-500 to-fuchsia-500',
    shadow: 'shadow-purple-500/10',
    ring: 'focus:ring-purple-500'
  }
};

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [accent, setAccent] = useState<ThemePreset>('emerald');
  const [glass, setGlass] = useState<GlassPreset>('high');

  // Load user choices (if present) from localStorage to provide permanent preferences
  useEffect(() => {
    try {
      const storedDark = localStorage.getItem('theme_dark');
      if (storedDark !== null) {
        setIsDarkMode(storedDark === 'true');
      }
      const storedAccent = localStorage.getItem('theme_accent') as ThemePreset;
      if (storedAccent && colorMap[storedAccent]) {
        setAccent(storedAccent);
      }
      const storedGlass = localStorage.getItem('theme_glass') as GlassPreset;
      if (storedGlass && ['medium', 'high', 'ultra'].includes(storedGlass)) {
        setGlass(storedGlass);
      }
    } catch (e) {
      console.warn('Failed to access profile preferences:', e);
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const val = !prev;
      localStorage.setItem('theme_dark', String(val));
      return val;
    });
  };

  const updateAccent = (newAccent: ThemePreset) => {
    setAccent(newAccent);
    localStorage.setItem('theme_accent', newAccent);
  };

  const updateGlass = (newGlass: GlassPreset) => {
    setGlass(newGlass);
    localStorage.setItem('theme_glass', newGlass);
  };

  // Compute Glassmorphic styling based on theme setting and light/dark mode
  const glassClass = (() => {
    if (isDarkMode) {
      switch (glass) {
        case 'medium':
          return 'bg-[#0d1220]/60 backdrop-blur-md';
        case 'high':
          return 'bg-[#0a0e1a]/85 backdrop-blur-lg';
        case 'ultra':
          return 'bg-[#060912]/95 backdrop-blur-xl';
        default:
          return 'bg-[#0d1220]/75 backdrop-blur-md';
      }
    } else {
      switch (glass) {
        case 'medium':
          return 'bg-white/60 backdrop-blur-md shadow-sm';
        case 'high':
          return 'bg-white/80 backdrop-blur-lg shadow-md';
        case 'ultra':
          return 'bg-white/95 backdrop-blur-xl shadow-lg';
        default:
          return 'bg-white/75 backdrop-blur-md shadow-sm';
      }
    }
  })();

  const glassBorder = isDarkMode 
    ? 'border border-slate-800/60' 
    : 'border border-slate-200/60';

  const selectedColors = colorMap[accent] || colorMap.emerald;

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleDarkMode,
        accent,
        setAccent: updateAccent,
        glass,
        setGlass: updateGlass,
        colors: selectedColors,
        glassClass,
        glassBorder
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be wrapped in ThemeProvider');
  }
  return context;
};

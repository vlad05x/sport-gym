'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { PaletteMode } from '@/lib/theme';

interface ThemeContextType {
  mode: PaletteMode;
  toggleTheme: () => void;
  setTheme: (mode: PaletteMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PaletteMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Get theme from localStorage or use system preference
    const storedTheme = localStorage.getItem('theme-mode') as PaletteMode | null;

    if (storedTheme) {
      setMode(storedTheme);
      applyTheme(storedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialMode: PaletteMode = prefersDark ? 'dark' : 'light';
      setMode(initialMode);
      applyTheme(initialMode);
    }
  }, []);

  const applyTheme = (themeMode: PaletteMode) => {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('data-theme', themeMode);
    document.documentElement.style.colorScheme = themeMode;
  };

  const toggleTheme = () => {
    const newMode: PaletteMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    localStorage.setItem('theme-mode', newMode);
    applyTheme(newMode);
  };

  const setTheme = (newMode: PaletteMode) => {
    setMode(newMode);
    localStorage.setItem('theme-mode', newMode);
    applyTheme(newMode);
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

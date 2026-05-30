'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/context/themeStore';

export function useThemeInit() {
  const { setDarkMode } = useThemeStore();

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) {
      const isDark = JSON.parse(savedTheme);
      setDarkMode(isDark);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
    }
  }, [setDarkMode]);
}

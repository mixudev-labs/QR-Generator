import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_THEME } from '../constants/qrDefaults';

const STORAGE_KEY = 'qr-studio-theme';

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
    } catch {
      return DEFAULT_THEME;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Abaikan jika penyimpanan browser dibatasi
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const resetTheme = useCallback(() => {
    setTheme(DEFAULT_THEME);
  }, []);

  return { theme, toggleTheme, resetTheme, isDefaultTheme: theme === DEFAULT_THEME };
}

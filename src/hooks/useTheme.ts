import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const THEME_COLORS: Record<Theme, string> = { light: '#f6f7f9', dark: '#0b0d12' };

/** Reads and toggles the theme. The initial value is set by the inline script in index.html. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* storage unavailable: theme still changes for this visit */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}

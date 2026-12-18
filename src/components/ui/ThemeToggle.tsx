import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-line-strong text-muted transition-colors duration-300 hover:border-accent hover:text-accent ${className}`}
    >
      <Sun
        className={`absolute size-4 transition-all duration-500 ease-out-soft ${isDark ? 'rotate-0 opacity-100' : '-rotate-90 scale-50 opacity-0'}`}
        aria-hidden="true"
      />
      <Moon
        className={`absolute size-4 transition-all duration-500 ease-out-soft ${isDark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 opacity-100'}`}
        aria-hidden="true"
      />
    </button>
  );
}

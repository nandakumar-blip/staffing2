'use client';

/**
 * ThemeSwitcher — ProveIT Catalysts
 *
 * Header component that renders two toggle buttons:
 *  1. Light/Dark toggle — switches between 'default' and 'dark' theme.
 *  2. Green Accent toggle — activates/deactivates the 'green' accent theme.
 *
 * Uses the useTheme hook to read and set the active theme.
 * Rendered only after mount to avoid SSR hydration mismatch.
 */

import { Moon, Sun, Leaf } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import styles from './ThemeSwitcher.module.scss';

export default function ThemeSwitcher() {
  const { theme, setTheme, isDark, isGreen, mounted } = useTheme();

  // Avoid hydration mismatch — render placeholder until mounted
  if (!mounted) {
    return <div className={styles.placeholder} aria-hidden="true" />;
  }

  const handleDarkToggle = () => {
    if (isGreen) {
      setTheme('dark'); // switching from green directly to dark
    } else {
      setTheme(isDark ? 'default' : 'dark');
    }
  };

  const handleGreenToggle = () => {
    setTheme(isGreen ? 'default' : 'green');
  };

  return (
    <div className={styles.switcher} role="group" aria-label="Theme switcher">
      {/* Light / Dark toggle */}
      <button
        className={`${styles.btn} ${isDark ? styles.active : ''}`}
        onClick={handleDarkToggle}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
      >
        {isDark ? (
          <Sun size={16} aria-hidden="true" />
        ) : (
          <Moon size={16} aria-hidden="true" />
        )}
        <span className={styles.label}>{isDark ? 'Light' : 'Dark'}</span>
      </button>

      {/* Green accent toggle */}
      <button
        className={`${styles.btn} ${styles.greenBtn} ${isGreen ? styles.active : ''}`}
        onClick={handleGreenToggle}
        aria-label={isGreen ? 'Switch to default theme' : 'Switch to green theme'}
        title={isGreen ? 'Default theme' : 'Green theme'}
      >
        <Leaf size={16} aria-hidden="true" />
        <span className={styles.label}>Green</span>
      </button>
    </div>
  );
}

'use client';

/**
 * useTheme — ProveIT Catalysts
 *
 * Custom hook that manages the active theme for the website.
 * Supports 3 themes: 'default' (Professional Blue), 'dark', and 'green'.
 *
 * Behavior:
 * - Reads the user's saved preference from localStorage on mount.
 * - Falls back to OS dark-mode preference if no saved preference exists.
 * - Writes the active theme as `data-theme` on the <html> element.
 * - Applies a brief `.theme-transitioning` class to enable smooth CSS transitions.
 * - Persists the selection to localStorage so it survives page refreshes.
 */

import { useState, useEffect, useCallback } from 'react';
import type { Theme } from '@/types';

const STORAGE_KEY = 'proveit-theme';
const THEMES: Theme[] = ['default', 'dark', 'green'];

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('default');
  const [mounted, setMounted] = useState(false);

  // Read saved theme or detect OS preference on first mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;

    if (saved && THEMES.includes(saved)) {
      applyTheme(saved);
      setThemeState(saved);
    } else {
      // Respect OS dark-mode preference if no saved preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial: Theme = prefersDark ? 'dark' : 'default';
      applyTheme(initial);
      setThemeState(initial);
    }

    setMounted(true);
  }, []);

  /** Apply theme to <html> element and persist to localStorage */
  const applyTheme = (newTheme: Theme) => {
    const html = document.documentElement;

    // Add transition class for smooth color crossfade
    html.classList.add('theme-transitioning');
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);

    // Remove transition class after animation completes
    setTimeout(() => html.classList.remove('theme-transitioning'), 500);
  };

  /** Set a specific theme */
  const setTheme = useCallback((newTheme: Theme) => {
    applyTheme(newTheme);
    setThemeState(newTheme);
  }, []);

  /** Cycle through themes in order: default → dark → green → default */
  const cycleTheme = useCallback(() => {
    setThemeState((current) => {
      const idx = THEMES.indexOf(current);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next);
      return next;
    });
  }, []);

  /** Toggle between default and dark only */
  const toggleDarkMode = useCallback(() => {
    setThemeState((current) => {
      const next: Theme = current === 'dark' ? 'default' : 'dark';
      applyTheme(next);
      return next;
    });
  }, []);

  return {
    theme,
    setTheme,
    cycleTheme,
    toggleDarkMode,
    isDark: theme === 'dark',
    isGreen: theme === 'green',
    mounted, // use this to avoid hydration mismatch in SSR
    themes: THEMES,
  };
}

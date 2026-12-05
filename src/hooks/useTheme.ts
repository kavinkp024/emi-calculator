import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'emi-theme';

function readInitialTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

const useTheme = () => {
  // Always starts at 'light', matching what the server renders (it has no
  // access to localStorage/matchMedia). `document` already exists during
  // React's client hydration pass — not just after mount — so reading the
  // real attribute in the useState initializer would make the client's
  // first render diverge from the server's and trigger a hydration
  // mismatch. The effect below (client-only, post-mount) corrects it; the
  // _document.tsx blocking script already painted the right theme before
  // hydration, so this is a state-sync catch-up, not a visible flash.
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    setThemeState(readInitialTheme());
  }, []);

  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private browsing, quota) — theme still
      // applies for the current page view via the DOM attribute above.
    }
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, applyTheme]);

  return { theme, toggleTheme, setTheme: applyTheme };
};

export default useTheme;

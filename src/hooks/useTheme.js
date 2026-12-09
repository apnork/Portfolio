import { useCallback, useEffect, useState } from 'react';

const COLORS = { dark: '#0d1424', light: '#f7f8fa' };

/**
 * Night/light theme. The theme lives on <html data-theme>, set before first paint by the inline script in index.html
 * (default: dark). This hook mirrors it into React state after hydration and handles the toggle.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.classList.add('theme-fade');
    root.setAttribute('data-theme', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[next]);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable (private mode): the choice just won't persist */
    }
    setTheme(next);
    window.setTimeout(() => root.classList.remove('theme-fade'), 400);
  }, []);

  return { theme, toggle };
};

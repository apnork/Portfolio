import { useEffect, useState } from 'react';

/**
 * Becomes true once, on the first scroll down. Also true straight away when the page opens already scrolled
 * (for example via a #hash link), and never true under prefers-reduced-motion.
 * It is false on the server and on the first client render, so prerendered HTML and hydration agree.
 */
export const useFirstScroll = () => {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.scrollY > 0) {
      setStarted(true);
      return undefined;
    }
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last) {
        setStarted(true);
        window.removeEventListener('scroll', onScroll);
      }
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return started;
};

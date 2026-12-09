import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * React Router does not scroll on navigation. This scrolls to the #hash target
 * when there is one (e.g. /#work from another page), otherwise to the top.
 * It does NOT reset the scroll on the first entry into the site (key 'default'): the browser has already positioned
 * the page, and a visitor may have started scrolling before hydration finished. Only in-app navigations reset.
 */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Wait a frame so the target page has rendered.
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ block: 'start' });
          // Move focus for keyboard and screen-reader users without a second scroll.
          if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
          el.focus({ preventScroll: true });
        }
      });
      return () => cancelAnimationFrame(frame);
    }
    if (key === 'default') return undefined;
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;

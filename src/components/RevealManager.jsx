import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Reveals sections once as they scroll into view. Elements opt in with the data-reveal attribute.
 * Content is visible by default (and without JavaScript): only elements that start below the fold are
 * hidden here, then shown on intersection. Skipped entirely for reduced motion or without IntersectionObserver.
 */
const RevealManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'shown');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    // The section an anchor link is scrolling to must not stay hidden: its hidden-state translate would shift it
    // after the browser has already computed the scroll position, so it would land off target.
    // Every element is re-evaluated on each run, because the previous run's observer was disconnected:
    // anything already in view (or the anchor target) is shown, anything still below the fold is armed again.
    const target = decodeURIComponent(hash.slice(1));
    const targetEl = target ? document.getElementById(target) : null;
    const inTarget = (el) => Boolean(targetEl) && (el === targetEl || targetEl.contains(el));
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (['shown', 'instant'].includes(el.getAttribute('data-reveal'))) return;
      const belowFold = el.getBoundingClientRect().top > window.innerHeight * 0.92;
      if (!inTarget(el) && belowFold) {
        el.setAttribute('data-reveal', 'hidden');
        observer.observe(el);
      } else {
        // 'instant' skips the transition for the anchor target so its position is final when the scroll is computed
        el.setAttribute('data-reveal', inTarget(el) ? 'instant' : 'shown');
      }
    });
    return () => observer.disconnect();
  }, [pathname, hash]);

  return null;
};

export default RevealManager;

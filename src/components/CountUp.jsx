import { useEffect, useRef, useState } from 'react';

const format = (n) => Math.round(n).toLocaleString('en-US');

/**
 * Counts from 0 up to `to`, once, the first time it is mostly in view.
 * - Server render, no-JS and reduced motion all show the final number (so crawlers and first paint are correct).
 * - Layout does not jitter: an invisible copy of the final text reserves the width, the live number is overlaid.
 * - Screen readers get the final value only; the animated digits are aria-hidden.
 * - It never replays: the observer disconnects after the first intersection.
 */
const CountUp = ({ prefix = '', to, suffix = '', duration = 1400 }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(to);
  const final = `${prefix}${format(to)}${suffix}`;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        setValue(to * (1 - (1 - t) ** 3)); // ease-out cubic
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    setValue(0);
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">{final}</span>
      <span aria-hidden="true" className="inline-grid tabular-nums">
        <span className="invisible col-start-1 row-start-1">{final}</span>
        <span className="col-start-1 row-start-1">
          {prefix}
          {format(value)}
          {suffix}
        </span>
      </span>
    </span>
  );
};

export default CountUp;

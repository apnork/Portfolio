import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { useTheme } from '../hooks/useTheme';
import ThemeToggle from './ThemeToggle';

export const navLinks = [
  { to: '/#projects', label: 'Projects', section: '/projects' },
  { to: '/skills', label: 'Skills', section: '/skills' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#contact', label: 'Contact' },
];

/**
 * Compact top navigation. Section links point at the homepage (/#projects …) so they work from any route.
 * Mobile menu: aria-expanded/controls, closes on Escape (focus returns to the toggle) and on navigation.
 */
const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const { theme, toggle: toggleTheme } = useTheme();

  // Close the menu whenever the route or hash changes.
  useEffect(() => {
    setIsOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Route links get aria-current; hash links don't (the hash isn't known when the page is prerendered).
  const isCurrent = (link) => Boolean(link.section) && location.pathname.startsWith(link.section) && link.to === link.section;

  const resumeLink = (className) => (
    <a href={site.resume} target="_blank" rel="noopener noreferrer" className={className}>
      Resume<span className="sr-only"> (PDF, opens in a new tab)</span>
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-custom">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link to="/" className="link-plain inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold">
            {site.name}
            <span className="ml-2 hidden font-normal text-muted sm:inline">{site.title}</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={isCurrent(link) ? 'page' : undefined}
                    className="link-plain rounded-sm px-3 py-2 text-[0.9375rem] aria-[current]:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            {resumeLink('btn-primary ml-1 min-h-[40px] py-2 text-[0.9375rem]')}
          </div>

          <div className="-mr-2 flex items-center lg:hidden">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-sm text-ink"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
            <svg aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
              {isOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!isOpen} className="border-t border-line pb-4 lg:hidden">
          <ul className="py-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={() => setIsOpen(false)} className="link-plain block py-3 text-lg">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {resumeLink('btn-primary w-full')}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

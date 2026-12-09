/** @type {import('tailwindcss').Config} */
// Colours are CSS variables defined once in src/index.css (:root); Tailwind only references them.
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        surface: token('surface'),
        tint: token('tint'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        accent: token('accent'),
        accentHover: token('accent-hover'),
        brass: token('brass'),
        footerBg: token('footer-bg'),
        footerFg: token('footer-fg'),
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'ui-serif', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.4rem, 1.5rem + 3vw, 3.9rem)', { lineHeight: '1.02', letterSpacing: '-0.01em' }],
        h2: ['clamp(2.1rem, 1.6rem + 1.9vw, 3.1rem)', { lineHeight: '1.08', letterSpacing: '-0.005em' }],
        h3: ['clamp(1.5rem, 1.3rem + 0.8vw, 1.9rem)', { lineHeight: '1.15', letterSpacing: '0' }],
        lead: ['clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      borderRadius: {
        sm: 'var(--radius-small)',
      },
      maxWidth: {
        content: 'var(--content-width)',
        prose: '68ch',
      },
    },
  },
  plugins: [],
};

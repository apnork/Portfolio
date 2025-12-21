/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Enterprise Blue Color System
        primary: '#2563EB',        // blue-600
        primaryHover: '#1D4ED8',   // blue-700
        bgPage: '#F8FAFC',         // slate-50
        bgCard: '#FFFFFF',
        bgSoft: '#EFF6FF',         // blue-50
        textPrimary: '#0F172A',    // slate-900
        textSecondary: '#475569',  // slate-600
        borderSubtle: '#E2E8F0',   // slate-200
        footerBg: '#0F172A',      // slate-900
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}


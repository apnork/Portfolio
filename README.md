# Sudhanshu Singh — portfolio

Personal portfolio for a senior data engineer: https://sudhanshu.co.in

Vite + React 18 + React Router 6 + Tailwind 3. Every route is prerendered to static HTML at build time and hydrated in the browser, so content is crawlable without JavaScript.

## Commands

```bash
npm install
npm run dev       # http://localhost:5173 (client-rendered, no prerender)
npm run lint      # ESLint (react, hooks, jsx-a11y)
npm run build     # client build → SSR build → prerender → dist/
npm run preview   # serve dist/ the way Netlify does (per-route HTML, real 404, gzip) on :4173
```

`npm run build` runs `vite build`, then `vite build --ssr src/entry-server.jsx`, then `scripts/prerender.mjs`, which writes one HTML file per route (with its own title, description, canonical, Open Graph tags and JSON-LD), `404.html` and `sitemap.xml`.

## Where content lives

All copy is data, not markup. Edit these files; pages render from them.

| File | What it controls |
|---|---|
| `src/data/site.js` | Name, title, headline, intro, email, LinkedIn, GitHub, resume path |
| `src/data/projects.js` | Case studies and their architecture diagrams |
| `src/data/pipeline.js` | Stages of the hero "representative architecture" diagram |
| `src/data/metrics.js` | The verified-figures strip (each names its engagement) |
| `src/data/capabilities.js` | Skills by area (`/skills`) |
| `src/data/experience.js` | Career timeline and education |
| `src/data/certifications.js`, `awards.js` | Credentials (year and link render only when set) |
| `src/data/blogs.js` | Notes; empty until something is actually written |
| `src/data/seo.js` | Per-route title, description, canonical, JSON-LD; drives the prerender and sitemap |

Fields set to `null` are not rendered. Search for `TODO: confirm` to find values that need the owner's input.
Design tokens (colours, radius, widths) are defined once in `src/index.css`.

## Routes

`/`, `/projects`, `/projects/:slug`, `/skills`, `/about`, `/certifications`, `/contact`, `/blogs` (noindex until there are notes). Old `/blogs/:id` URLs 301 to `/blogs`. Unknown paths get `404.html`.

## Deployment

Netlify. `dist/` is a build artefact and is not committed: Netlify should run `npm run build` and publish `dist`.
`public/_redirects` holds the only redirect; there is deliberately no catch-all rewrite, so unknown URLs return a real 404.
The resume is `public/assets/Sudhanshu-Singh-Senior-Data-Eng-Resume.pdf` (the old `…-5+Years-Resume.pdf` URL redirects to it). The social preview is `public/og-image.png` (1200×630).

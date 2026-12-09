/**
 * Static prerender. Run after the client build and the SSR build (see the "build" script):
 * renders every route to HTML with the right <head>, writes dist/<route>/index.html and dist/404.html,
 * then writes dist/sitemap.xml. The browser hydrates this markup, so core content is crawlable without JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, getMeta, getRoutes, getJsonLd, SITE_URL, OG_IMAGE } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`index.html is missing the tag matching ${pattern}`);
  return html.replace(pattern, (_, a, b) => `${a}${esc(value)}${b}`);
};

const sitemap = [];

for (const route of getRoutes()) {
  const meta = getMeta(route);
  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, () => `<title>${esc(meta.title)}</title>`);
  html = setMeta(html, /(<meta name="description" content=")[^"]*(")/, meta.description);
  html = setMeta(html, /(<meta property="og:title" content=")[^"]*(")/, meta.title);
  html = setMeta(html, /(<meta property="og:description" content=")[^"]*(")/, meta.description);
  html = setMeta(html, /(<meta name="twitter:title" content=")[^"]*(")/, meta.title);
  html = setMeta(html, /(<meta name="twitter:description" content=")[^"]*(")/, meta.description);
  html = setMeta(html, /(<meta property="og:image" content=")[^"]*(")/, OG_IMAGE);

  if (meta.canonical) {
    html = setMeta(html, /(<link rel="canonical" href=")[^"]*(")/, meta.canonical);
    html = setMeta(html, /(<meta property="og:url" content=")[^"]*(")/, meta.canonical);
  } else {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '');
  }

  const extra = [];
  extra.push(`<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`);
  const ld = getJsonLd(route);
  if (ld) extra.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  html = html.replace('</head>', () => `    ${extra.join('\n    ')}\n  </head>`);

  html = html.replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);

  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : path.join(route.slice(1), 'index.html');
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  if (!meta.noindex) sitemap.push(`${SITE_URL}${route === '/' ? '/' : route}`);
  console.log(`prerendered ${route.padEnd(36)} → ${file}`);
}

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`sitemap.xml: ${sitemap.length} URLs`);

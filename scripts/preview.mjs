/**
 * Local preview of dist/ that behaves like the Netlify deployment:
 * exact file, then <dir>/index.html, otherwise 404.html with a real 404 status; gzip for text;
 * redirects come from dist/_redirects (`from to status`, with `*` wildcards).
 * `vite preview` is not used because it answers every route with the home page's index.html, which hides
 * the per-route prerendered HTML.   Usage: npm run preview   (PORT=4173 by default)
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';

const dist = path.resolve('dist');
const port = Number(process.env.PORT) || 4173;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf',
  '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json',
};

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

// Minimal _redirects reader: "from to [status]"; `*` matches anything (and `:splat` in the target reuses it).
const redirects = fs.existsSync(path.join(dist, '_redirects'))
  ? fs
      .readFileSync(path.join(dist, '_redirects'), 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
      .map((l) => {
        const [from, to, status] = l.split(/\s+/);
        const re = new RegExp(`^${from.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '(.*)')}$`);
        return { re, to, status: Number(status) || 301 };
      })
  : [];

http
  .createServer((req, res) => {
    const rawPath = new URL(req.url, 'http://localhost').pathname;
    const url = decodeURIComponent(rawPath);
    const rule = redirects.find((r) => r.re.test(rawPath) || r.re.test(url));
    if (rule) {
      const m = (rule.re.test(rawPath) ? rawPath : url).match(rule.re);
      res.writeHead(rule.status, { Location: rule.to.replace(':splat', m[1] ?? '') });
      return res.end();
    }
    let file = path.join(dist, url);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!file.startsWith(dist) || !fs.existsSync(file)) {
      res.writeHead(404, { 'Content-Type': types['.html'] });
      return res.end(fs.readFileSync(path.join(dist, '404.html')));
    }
    const type = types[path.extname(file)] || 'application/octet-stream';
    const hashed = /\/assets\//.test(url);
    const headers = { 'Content-Type': type, 'Cache-Control': hashed ? 'public, max-age=31536000, immutable' : 'no-cache' };
    const compressible = /html|javascript|css|svg|xml|text|json/.test(type);
    if (compressible && /gzip/.test(req.headers['accept-encoding'] || '')) {
      res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip' });
      return res.end(zlib.gzipSync(fs.readFileSync(file)));
    }
    res.writeHead(200, headers);
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`Serving dist/ at http://localhost:${port}/`));

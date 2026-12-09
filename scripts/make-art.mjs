/**
 * Generates public/art/data-tree.svg: an original, symmetrical "lineage tree".
 * Branches are pipelines, circles are junctions, diamonds are leaf datasets, the base row is sources.
 * The SVG is used as a CSS mask (so its colour comes from the theme), which is why it is drawn in plain black.
 * Deterministic: re-running produces the same file.  Usage: node scripts/make-art.mjs
 */
import fs from 'node:fs';

const W = 1200;
const H = 800;
let seed = 11;
const rnd = () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const n = (v) => Math.round(v * 10) / 10;

const paths = [];
const marks = [];

const branch = (x, y, ang, len, depth, width) => {
  const ex = x + Math.cos(ang) * len;
  const ey = y + Math.sin(ang) * len;
  const bend = (rnd() - 0.5) * len * 0.5;
  const nx = Math.cos(ang + Math.PI / 2);
  const ny = Math.sin(ang + Math.PI / 2);
  const c1 = [x + Math.cos(ang) * len * 0.33 + nx * bend, y + Math.sin(ang) * len * 0.33 + ny * bend];
  const c2 = [x + Math.cos(ang) * len * 0.72 - nx * bend * 0.6, y + Math.sin(ang) * len * 0.72 - ny * bend * 0.6];
  paths.push(`<path d="M${n(x)} ${n(y)}C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(ex)} ${n(ey)}" stroke-width="${n(width)}"/>`);
  if (depth === 0) {
    marks.push(`<path d="M${n(ex)} ${n(ey - 5)}l4.5 5-4.5 5-4.5-5z"/>`);
    return;
  }
  marks.push(`<circle cx="${n(ex)}" cy="${n(ey)}" r="${depth > 3 ? 3 : 2.2}"/>`);
  const spread = 0.38 + rnd() * 0.3;
  branch(ex, ey, ang - spread, len * (0.7 + rnd() * 0.08), depth - 1, Math.max(0.9, width * 0.76));
  branch(ex, ey, ang + spread, len * (0.7 + rnd() * 0.08), depth - 1, Math.max(0.9, width * 0.76));
  if (rnd() < 0.3 && depth > 1) branch(ex, ey, ang + (rnd() - 0.5) * 0.25, len * 0.42, 0, Math.max(0.9, width * 0.6));
};

const cx = W / 2;
const baseY = H - 46;
const trunkTop = baseY - 170;

// Right half, mirrored for symmetry
branch(cx, trunkTop, -Math.PI / 2 + 0.42, 150, 6, 2.4);
branch(cx, trunkTop, -Math.PI / 2 + 0.05, 120, 5, 2.2);
const half = [...paths, ...marks].join('');

const sources = [];
for (let i = -6; i <= 6; i++) {
  const x = cx + i * 46;
  sources.push(`<circle cx="${x}" cy="${baseY + 22}" r="3"/>`);
  sources.push(`<path d="M${x} ${baseY + 18}C${x} ${baseY - 20} ${cx + i * 6} ${baseY - 20} ${cx + i * 6} ${baseY - 60}" stroke-width="1.1"/>`);
}

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">` +
  `<defs><g id="h" fill="none" stroke="#000" stroke-linecap="round">${half}</g></defs>` +
  `<g fill="none" stroke="#000" stroke-linecap="round"><path d="M${cx} ${baseY - 60}V${trunkTop}" stroke-width="3.4"/>${sources.join('')}` +
  `<path d="M${cx - 300} ${baseY + 22}H${cx + 300}" stroke-width="1"/></g>` +
  `<use href="#h"/><use href="#h" transform="matrix(-1 0 0 1 ${W} 0)"/></svg>`;

fs.writeFileSync(new URL('../public/art/data-tree.svg', import.meta.url), svg);
console.log(`data-tree.svg: ${(svg.length / 1024).toFixed(1)} KB`);

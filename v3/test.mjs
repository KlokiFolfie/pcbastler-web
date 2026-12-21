// Smoke test: `node v3/test.mjs`. Builds both sites, then fails on a broken local link, a missing page or a lost marker.
import assert from 'node:assert';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import vm from 'node:vm';

await import('./build.mjs');
const bad = [];
for (const domain of ['pcbastler.sk', 'pcbastler.cz']) {
  const root = join('dist-v3', domain);
  const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
  assert(pages.length >= 19, `${domain}: only ${pages.length} pages`);
  let marked = 0;
  for (const page of pages) {
    const file = join(root, page), html = readFileSync(file, 'utf8');
    if (/undefined|\[object Object\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) bad.push(`${file}: "undefined" in the page`);
    if (html.includes('<mark>')) {
      marked++;
      // background rhythm of a service page: one dark band in the body ("how it goes"), the rest light (web-pravidla.md)
      const bands = (html.match(/class="section on-dark"/g) || []).length;
      if (bands !== 1) bad.push(`${file}: ${bands} dark bands in the body, expected exactly 1`);
    }
    // every review on the Slovak site reads in the page's language (sk or en); the CZ site keeps Slovak originals
    const pageLang = html.match(/<html lang="([a-z]+)/)?.[1];
    if (domain === 'pcbastler.sk') for (const [, l] of html.matchAll(/<blockquote lang="([a-z]+)"/g)) if (l !== pageLang) { bad.push(`${file}: review in "${l}" on a "${pageLang}" page`); break; }
    // the SK form must post to Web3Forms; without the key it silently falls back to mailto:
    if (domain === 'pcbastler.sk' && html.includes('<form class="form"') && !html.includes('action="https://api.web3forms.com/submit"')) bad.push(`${file}: form does not post to Web3Forms`);
    const links = [...html.matchAll(/(?:href|src)="([^"#?]+)/g)].map((m) => m[1]).filter((u) => !/^[a-z]+:/.test(u));
    for (const url of links) {
      let to = join(url.startsWith('/') ? root : dirname(file), url);
      if (existsSync(to) && statSync(to).isDirectory()) to = join(to, 'index.html');
      if (!existsSync(to)) bad.push(`${file}: broken link ${url}`);
    }
  }
  // the PC configurator is on both PC pages (own language and English), nowhere else
  const withCfg = pages.filter((f) => readFileSync(join(root, f), 'utf8').includes('data-pcfg'));
  assert.equal(withCfg.length, 2, `${domain}: configurator on ${withCfg.length} pages, expected 2`);
  assert.equal(marked, 10, `${domain}: marker sentence found on ${marked} of 10 service pages`);
  for (const [, font] of readFileSync(join(root, 'tokens.css'), 'utf8').matchAll(/url\("([^"]+)"\)/g))
    if (!existsSync(join(root, font))) bad.push(`${domain}: missing ${font}`);
}
assert.deepEqual(bad, []);

// 3D print estimate (calc.js): a 10 mm cube read as STL and OBJ measures 1000 mm³ and 600 mm²; a tiny print costs the minimum
const ctx = { TextDecoder }; ctx.globalThis = ctx;
vm.runInNewContext(readFileSync('v3/public/calc.js', 'utf8'), ctx);
const P = ctx.PrintCalc, V = [[0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0], [0, 0, 10], [10, 0, 10], [10, 10, 10], [0, 10, 10]];
const F = [[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]];
const stl = `solid c\n${F.map((f) => `facet normal 0 0 0\nouter loop\n${f.map((i) => `vertex ${V[i].join(' ')}`).join('\n')}\nendloop\nendfacet`).join('\n')}\nendsolid`;
const cube = P.measure(P.readStl(new TextEncoder().encode(stl).buffer).tris);
assert(Math.abs(cube.vol - 1000) < 1e-6 && Math.abs(cube.area - 600) < 1e-6 && cube.size.join() === '10,10,10', 'calc.js: STL cube');
assert(Math.abs(P.measure(P.readObj(`${V.map((p) => `v ${p.join(' ')}`).join('\n')}\n${F.map((f) => `f ${f.map((i) => i + 1).join(' ')}`).join('\n')}`).tris).vol - 1000) < 1e-6, 'calc.js: OBJ cube');
const cfg = { wall: 1.2, infill: 1, quality: [0.85, 1, 1.6], materials: { PLA: 1.24 }, gramsPerHour: 12, discounts: [], spread: 0.1, colors: [{ waste: 1, time: 1 }, { waste: 1.3, time: 1.2 }] };
const pr = { perGram: { PLA: 0.1 }, perHour: 1, setup: 0, min: 5, colorSetup: [0, 2] };
const est = P.estimate(cube, 1, { material: 'PLA', quality: 1, qty: 1 }, cfg, pr);
assert(Math.abs(est.grams - 1.24) < 1e-9 && est.low === 5, 'calc.js: solid cube weight and the 5 minimum');
// a 5 cm cube in two colours costs more and takes longer than in one
const big = P.measure(P.readObj(`${V.map((p) => `v ${p.map((x) => x * 5).join(' ')}`).join('\n')}\n${F.map((f) => `f ${f.map((i) => i + 1).join(' ')}`).join('\n')}`).tris);
const one = P.estimate(big, 1, { material: 'PLA', quality: 1, qty: 1, color: 0 }, cfg, pr), two = P.estimate(big, 1, { material: 'PLA', quality: 1, qty: 1, color: 1 }, cfg, pr);
assert(one.high > 5 && two.high > one.high && two.hours > one.hours, 'calc.js: two colours cost more');
console.log('Smoke test OK');

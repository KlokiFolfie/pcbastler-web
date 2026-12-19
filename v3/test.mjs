// Smoke test: `node v3/test.mjs`. Builds both sites, then fails on a broken local link, a missing page or a lost marker.
import assert from 'node:assert';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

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
  assert.equal(marked, 10, `${domain}: marker sentence found on ${marked} of 10 service pages`);
  for (const [, font] of readFileSync(join(root, 'tokens.css'), 'utf8').matchAll(/url\("([^"]+)"\)/g))
    if (!existsSync(join(root, font))) bad.push(`${domain}: missing ${font}`);
}
assert.deepEqual(bad, []);
console.log('Smoke test OK');

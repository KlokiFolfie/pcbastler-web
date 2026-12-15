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
    if (html.includes('<mark>')) marked++;
    const links = [...html.matchAll(/(?:href|src)="([^"#?]+)/g)].map((m) => m[1]).filter((u) => !/^[a-z]+:/.test(u));
    for (const url of links) {
      let to = join(url.startsWith('/') ? root : dirname(file), url);
      if (existsSync(to) && statSync(to).isDirectory()) to = join(to, 'index.html');
      if (!existsSync(to)) bad.push(`${file}: broken link ${url}`);
    }
  }
  // the PC page leads to the questionnaire once, and the questionnaire is a working form with its questions
  for (const [from, to] of domain.endsWith('.sk') ? [['pc-na-mieru', 'zostava-na-mieru'], ['en/custom-pc', 'en/pc-questionnaire']] : [['pc-na-miru', 'sestava-na-miru'], ['en/custom-pc', 'en/pc-questionnaire']]) {
    const read = (p) => readFileSync(join(root, p, 'index.html'), 'utf8');
    assert.equal(read(from).split(`${to.split('/').pop()}/"`).length - 1, 1, `${domain}: ${from} should link to ${to} once`);
    const form = read(to);
    for (const part of ['<form class="form"', 'name="name"', 'name="phone"', 'type="checkbox"', 'type="radio"']) assert(form.includes(part), `${domain}: ${to} lacks ${part}`);
    assert(readFileSync(join(root, 'sitemap.xml'), 'utf8').includes(`/${to}/</loc>`), `${domain}: ${to} not in sitemap`);
  }
  assert.equal(marked, 10, `${domain}: marker sentence found on ${marked} of 10 service pages`);
  for (const [, font] of readFileSync(join(root, 'tokens.css'), 'utf8').matchAll(/url\("([^"]+)"\)/g))
    if (!existsSync(join(root, font))) bad.push(`${domain}: missing ${font}`);
}
assert.deepEqual(bad, []);
console.log('Smoke test OK');

// PC Bastler v3 (Hallmark redesign, Cobalt): `node v3/build.mjs` from the project root.
// Output: dist-v3/pcbastler.sk, dist-v3/pcbastler.cz (each with /en/)
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, relative, posix } from 'node:path';
import { sites, social, charityUrl, ratings, printCalc, pcBudget } from '../src/config.mjs';
import sk from '../src/content/sk.mjs';
import cs from '../src/content/cs.mjs';
import en from '../src/content/en.mjs';
import calcMore from '../src/content/calc-more.mjs';
import pcfgText from '../src/content/pcfg.mjs';
import { reviews } from '../src/media.mjs';
import { privacy } from './privacy.mjs';
import { lucide } from './lucide.mjs';
import { brands } from './brands.mjs';
import { map } from './map.mjs';

// one icon recipe for the whole site: Lucide, 24px grid, stroke 1.5; brand marks from Simple Icons
const ico = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lucide[n]}</svg>`;
const brand = (n) => `<svg class="ic ic--brand" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${brands[n]}"/></svg>`;

const content = { sk, cs, en };
// section icons: the same Lucide set and stroke as the rest of the site
const svg = (name, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lucide[name]}${extra}</svg>`;
const icons = {
  pc: svg('pc-case'), net: svg('router'), it: svg('server'), smart: svg('house-wifi'), print: svg('printer'),
  why: [svg('users'), svg('ruler'), svg('tag'), svg('clock')],
  flow: [svg('trash-2', '<path d="M3 3l18 18"/>'), svg('gift'), svg('wrench'), svg('hand-heart')],
  laptop: svg('laptop-minimal'),
};
const SERVICES = ['pc', 'net', 'it', 'smart', 'print'];
const PAGES = ['home', ...SERVICES, 'contact', 'privacy'];
const VAT = { sk: 'bez DPH', cs: 'bez DPH', en: 'excl. VAT' };
const DIST = 'dist-v3';
// Hero 3D scenes (public/scene.js): "featured|floaters". Featured = big draggable model.
const SCENES = {
  home: 'pc,fan,router,house,chip,printer,ram,wifi,screwdriver',
  pc: 'pc|fan,chip,ram,fan',
  net: 'router|switch,wifi,router,switch,wifi',
  it: 'chip|router,switch,pc,chip',
  smart: 'house|bulb,thermostat,wifi,bulb',
  repair: 'fan|screwdriver,phone,chip,ram',
  print: 'printer|cube,gear,cube,gear',
  contact: 'phone,wifi,router,pc',
};
const scene = (page) => `<canvas class="scene" data-models="${SCENES[page]}" aria-hidden="true"></canvas>`;
const sceneScript = (here) => `<script src="${rel(here, '/')}${v('scene.js')}" defer></script>`;
// ?v=<hash> on every script and stylesheet: Cloudflare and browsers cache them, so a new page must never meet an old file
const hash = (...fs) => createHash('sha1').update(Buffer.concat(fs.map((f) => readFileSync(`v3/public/${f}`)))).digest('hex').slice(0, 8);
const v = (f) => `${f}?v=${f === 'styles.css' ? hash('styles.css', 'tokens.css', 'base.css') : hash(f)}`;
const todos = new Set();

// "TODO: ..." values are treated as missing (hidden on the page, listed after build)
const val = (v, label) => {
  if (typeof v === 'string' && v.startsWith('TODO')) { todos.add(`${label}: ${v}`); return ''; }
  return v || '';
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tel = (p) => 'tel:' + p.replace(/\s/g, '');
// a headline in two steps; the text stays the same for readers and search engines
const stair = (text) => {
  const w = text.split(' ');
  if (w.length < 2) return esc(text);
  // break where the longer of the two lines is shortest
  const cut = (k) => [w.slice(0, k).join(' '), w.slice(k).join(' ')], long = (k) => Math.max(...cut(k).map((x) => x.length));
  // a 2-letter line ("IT", "3D") looks like a mistake, so such titles stay on one line
  const ks = w.slice(1).map((_, i) => i + 1).filter((k) => cut(k).every((x) => x.length > 2));
  if (!ks.length) return `<span>${esc(text)}</span>`;
  const best = ks.reduce((x, y) => (long(y) < long(x) ? y : x));
  return cut(best).map((x) => `<span>${esc(x)}</span>`).join(' ');
};
// numbered steps: up to four in a row, longer lists in threes; <span> is the yellow bar
// [[word|explanation]] in a text becomes a word with a bubble (the same one as Delid)
let tipN = 0;
const rich = (s) => String(s).replace(/\[\[(.+?)\|(.+?)\]\]/g, (_, w, t) => `<span class="tip"><dfn tabindex="0" aria-describedby="tip-${++tipN}">${w}</dfn><span class="tip-bubble" role="tooltip" id="tip-${tipN}">${t}</span></span>`);
// round "continue down" button at the bottom of a hero
const heroNext = (lang, href) => `<a class="hero-next" href="${href}" aria-label="${{ sk: 'Pokračovať nižšie', cs: 'Pokračovat dál', en: 'Continue down' }[lang]}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>`;
const stepsList = (steps, h, attr = '') => `<ol class="steps"${attr} style="--cols:${steps.length > 4 ? 3 : 4}">${steps.map(([a, b, note]) => `<li><span aria-hidden="true"></span><${h}>${esc(a)}</${h}><p>${rich(esc(b))}</p>${note ? `<p class="step-note">${esc(note)}</p>` : ''}</li>`).join('')}</ol>`;

// URL path of a page, e.g. "/en/networks/"
const pathOf = (lang, page) => {
  const base = lang === 'en' ? '/en/' : '/';
  const slug = content[lang].slugs[page];
  return base + (slug ? slug + '/' : '');
};
// Relative link so the build works from any folder (preview, file://, subpath)
let ABS = false; // 404 pages are served at any URL, so they use absolute paths
const rel = (from, to) => {
  if (ABS) return to;
  const r = posix.relative(from, to) || '.';
  return (r.endsWith('/') ? r : r + '/').replace(/^\.\/$/, './');
};



function logo() {
  // PC Bastler logo, concept B (fan in a tile), placeholder until the final logo kit; colours come from CSS tokens.
  return `<svg class="logo" viewBox="0 0 900 256" role="img" aria-label="PC Bastler">
  <rect class="logo-tile" width="256" height="256" rx="58"/>
  <path class="logo-fan" d="M128.00 102.00Q154.56 71.73 211.27 80.23A96 96 0 0 1 223.53 137.51Q182.17 102.71 144.75 108.11ZM152.73 119.97Q189.72 135.87 199.16 192.44A96 96 0 0 1 148.48 221.79Q168.79 171.70 152.09 137.78ZM143.28 149.03Q139.59 189.13 88.71 215.59A96 96 0 0 1 45.13 176.46Q99.04 180.30 126.14 153.93ZM112.72 149.03Q73.44 157.91 32.55 117.70A96 96 0 0 1 56.30 64.16Q69.31 116.62 102.76 134.24ZM103.27 119.97Q82.69 85.35 108.30 34.04A96 96 0 0 1 166.56 40.09Q120.69 68.67 114.26 105.93Z"/>
  <circle class="logo-hub" cx="128" cy="128" r="32"/><circle class="logo-tile" cx="128" cy="128" r="10"/>
  <text class="logo-word" x="300" y="170" font-size="124" font-weight="700" letter-spacing="-3">PC Bastler</text>
</svg>`;
}

const FLAG = {
  cz: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#d7141a"/><path d="M0 0l12 8L0 16z" fill="#11457e"/></svg>',
  // Slovak flag needs the coat of arms; without it the tricolour is the Russian flag
  sk: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0b4ea2"/><rect y="10.67" width="24" height="5.33" fill="#ee1c25"/><path d="M3.9 2.6h6.8v6q0 3.5-3.4 4.9-3.4-1.4-3.4-4.9z" fill="#fff"/><path d="M4.45 3.15h5.7v5.45q0 3-2.85 4.25-2.85-1.25-2.85-4.25z" fill="#ee1c25"/><path d="M4.6 10.3q.9-1 1.8-.35.85-1 1.7 0 .9-.65 1.8.35-.55 1.65-2.6 2.55-2.15-.9-2.7-2.55z" fill="#0b4ea2"/><path d="M7 4h.6v5.8H7zM6 5h2.6v.6H6zM5.4 6.8h3.8v.6H5.4z" fill="#fff"/></svg>',
  en: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" stroke-width="1.2"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5"/><path d="M12 0v16M0 8h24" stroke="#c8102e" stroke-width="3"/></svg>',
};

// Reviews stay off until real Google or Facebook reviews are supplied (owner item)


// schema.org data for search engines and AI assistants (only facts that are already on the page)
function structuredData(site, siteKey, lang, url) {
  const t = content[lang];
  const m = /^(.+), (\d{3} ?\d{2}) (.+)$/.exec(site.address || '');
  const legal = val(site.company, `${siteKey}.company`);
  const data = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LocalBusiness', '@id': `${url}#business`, name: 'PC Bastler', ...(legal && { legalName: legal }), url, image: `https://${site.domain}/og.png`,
      description: t.home.lead, telephone: site.phones, email: site.email,
      ...(m && { address: { '@type': 'PostalAddress', streetAddress: m[1], postalCode: m[2], addressLocality: m[3], addressCountry: siteKey === 'sk' ? 'SK' : 'CZ' } }),
      areaServed: [{ '@type': 'Country', name: 'Slovakia' }, { '@type': 'Country', name: 'Czechia' }],
      makesOffer: SERVICES.map((sv) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.services[sv].name } })),
      sameAs: [social.facebook, social.instagram] },
    { '@type': 'WebSite', '@id': `${url}#site`, url, name: 'PC Bastler', inLanguage: t.htmlLang },
  ] };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

// Service + breadcrumb data for one service page (only what is already on the page)
function serviceData(site, lang, id, name, description) {
  const home = `https://${site.domain}${pathOf(lang, 'home')}`, url = `https://${site.domain}${pathOf(lang, id)}`;
  const data = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': `${url}#service`, name, description, url, inLanguage: content[lang].htmlLang,
      provider: { '@id': `${home}#business` }, areaServed: [{ '@type': 'Country', name: 'Slovakia' }, { '@type': 'Country', name: 'Czechia' }] },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'PC Bastler', item: home },
      { '@type': 'ListItem', position: 2, name, item: url } ] },
  ] };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

// Operator details in the footer as a small table of labelled values (the register line sits below it)
const SEAT = { sk: 'Sídlo', cs: 'Sídlo', en: 'Registered office' };
function legalBlock(t, company, seat, ids, reg) {
  const rows = (ids ? ids.split(', ') : []).map((x) => { const m = /^(.*) (\S+)$/.exec(x); return m ? [m[1], m[2]] : null; }).filter(Boolean);
  const lang = t.htmlLang.slice(0, 2);
  return `<section class="legal" aria-labelledby="f-legal">
      <h2 class="foot-h" id="f-legal">${esc(t.ui.footer.company)}</h2>
      <dl class="legal-list">
        <div><dt>${{ sk: 'Firma', cs: 'Firma', en: 'Company' }[lang]}</dt><dd>${esc(company)}</dd></div>
        ${seat ? `<div><dt>${SEAT[lang]}</dt><dd>${esc(seat)}</dd></div>` : ''}
        ${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
      ${reg ? `<p class="legal-reg">${esc(reg)}</p>` : ''}
    </section>`;
}

function layout({ site, siteKey, lang, page, title, description, body }) {
  const t = content[lang];
  const here = pathOf(lang, page);
  const otherLang = lang === 'en' ? site.lang : 'en';
  const other = sites[site.other];
  const otherCountryLang = lang === 'en' ? 'en' : other.lang;
  const abs = (s, l) => `https://${s.domain}${pathOf(l, page)}`;
  const link = (p) => rel(here, pathOf(lang, p));
  const cur = (p) => (p === page ? ' aria-current="page"' : '');
  const alternates = [
    ['sk-SK', abs(sites.sk, 'sk')], ['en-SK', abs(sites.sk, 'en')],
    ['cs-CZ', abs(sites.cz, 'cs')], ['en-CZ', abs(sites.cz, 'en')],
    ['x-default', abs(sites.sk, 'en')],
  ].map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join('\n  ');
  const company = val(site.company, `${siteKey}.company`);
  const ids = val(site.ids, `${siteKey}.ids`);
  const address = val(site.seat || site.address, `${siteKey}.address`);
  const reg = site.reg?.[lang] || site.reg?.[site.lang] || '';
  const ol = content[otherLang];

  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${abs(site, lang)}">
  ${alternates}
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:locale" content="${lang === 'en' ? 'en_GB' : site.locale.replace('-', '_')}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="PC Bastler">
  <meta property="og:url" content="${abs(site, lang)}">
  <meta property="og:image" content="https://${site.domain}/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${rel(here, '/')}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${rel(here, '/')}${v('styles.css')}">
  ${page === 'home' ? structuredData(site, siteKey, lang, abs(site, lang)) : ''}
  <script>document.documentElement.classList.add('js');try{if(sessionStorage.pbNav){sessionStorage.removeItem('pbNav');document.documentElement.classList.add('is-arriving')}}catch(e){}</script>
  <script src="${rel(here, '/')}${v('motion.js')}" defer></script>
</head>
<body>
<a class="skip" href="#main">${lang === 'en' ? 'Skip to content' : lang === 'cs' ? 'Přeskočit na obsah' : 'Preskočiť na obsah'}</a>
<header class="top on-dark">
  <nav class="float" aria-label="${esc(t.ui.menu)}">
    <a class="brand" href="${link('home')}">${logo()}</a>
    <ul class="tiles" id="tiles">${[...SERVICES, 'contact'].map((p, i) => `<li style="--i:${i}"><a href="${link(p)}"${cur(p)}>${esc(p === 'contact' ? t.ui.contact : t.services[p].name)}</a></li>`).join('')}</ul>
    <span class="switch">
      <a class="flag" href="${abs(other, otherCountryLang)}" hreflang="${site.other === 'cz' ? 'cs' : 'sk'}" lang="${site.other === 'cz' ? 'cs' : 'sk'}" title="${esc(t.ui.country[site.other])}" aria-label="${esc(t.ui.country[site.other])} (${other.domain})">${FLAG[site.other]}</a>
      <a class="flag" href="${rel(here, pathOf(otherLang, page))}" hreflang="${ol.htmlLang}" lang="${ol.htmlLang}" title="${esc(ol.ui.langName)}" aria-label="${esc(ol.ui.langName)}">${FLAG[otherLang === 'en' ? 'en' : siteKey]}</a>
    </span>
    <button class="burger" type="button" aria-expanded="false" aria-controls="tiles" aria-label="${esc(t.ui.menu)}"><span></span><span></span><span></span></button>
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot on-dark">
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="${link('home')}">${logo()}</a>
        <p>${esc(t.home.h1.replace(/<[^>]+>/g, ''))}</p>
      </div>
      <nav aria-labelledby="f-services">
        <h2 class="foot-h" id="f-services">${esc(t.ui.services)}</h2>
        <ul>${SERVICES.map((p) => `<li><a href="${link(p)}">${esc(t.services[p].name)}</a></li>`).join('')}</ul>
      </nav>
      <div>
        <h2 class="foot-h">${esc(t.ui.contact)}</h2>
        <ul class="foot-contact">
          ${site.phones.map((p) => `<li>${ico('phone')}<a href="${tel(p)}" data-evt="call">${p}</a></li>`).join('')}
          <li>${ico('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
          <li>${brand('whatsapp')}<a href="https://wa.me/${social.whatsapp}">WhatsApp</a></li>
        </ul>
      </div>
      <div>
        <h2 class="foot-h">${esc(t.ui.footer.social)}</h2>
        <ul class="foot-social">
          <li><a class="soc" href="${social.facebook}" aria-label="Facebook">${brand('facebook')}</a></li>
          <li><a class="soc" href="${social.instagram}" aria-label="Instagram">${brand('instagram')}</a></li>
          <li><a class="soc" href="https://wa.me/${social.whatsapp}" aria-label="WhatsApp">${brand('whatsapp')}</a></li>
        </ul>
      </div>
    </div>
    ${company ? legalBlock(t, company, address, ids, reg) : ''}
    <div class="foot-bar">
      <p class="fine">© ${new Date().getFullYear()} PC Bastler</p>
      <p class="fine foot-lang"><a href="${link('privacy')}">${esc(t.ui.footer.privacy)}</a><a href="${rel(here, pathOf(otherLang, page))}" hreflang="${ol.htmlLang}" lang="${ol.htmlLang}">${esc(ol.ui.langName)}</a><a href="${abs(other, otherCountryLang)}">PC Bastler ${esc(t.ui.country[site.other])}</a></p>
    </div>
  </div>
</footer>
${body.includes('class="scene"') ? sceneScript(here) : ''}
${body.includes('class="h-captcha"') ? '<script src="https://web3forms.com/client/script.js" async defer></script>' : ''}
${page === 'contact' ? '' : `<div class="callbar on-dark" data-callbar inert><a class="btn btn--primary" href="${tel(site.phones[0])}" data-evt="bar-call">${ico('phone')}${esc(t.ui.call)}</a><a class="btn btn--secondary" href="https://wa.me/${social.whatsapp}" data-evt="bar-whatsapp">${brand('whatsapp')}WhatsApp</a></div>`}
<button class="to-top" type="button" data-top aria-label="${esc(t.ui.top)}" inert>${ico('arrow-up')}</button>
${body.includes('data-calc') ? `<script src="${rel(here, '/')}${v('calc.js')}" defer></script>` : ''}
${body.includes('data-pcfg') ? `<script src="${rel(here, '/')}${v('pcfg.js')}" defer></script>` : ''}
${body.includes('class="field"') ? `<script src="${rel(here, '/')}${v('field.js')}" defer></script>` : ''}
</body>
</html>`;
}

// One office per country: what each site has on file (TODO values stay hidden)
function officePlate(key, lang, slim = false) {
  const o = sites[key], t = content[lang], c = t.contact;
  const address = val(o.address, `${key}.address`);
  const company = slim ? '' : val(o.company, `${key}.company`), ids = slim ? '' : val(o.ids, `${key}.ids`), seat = slim ? '' : val(o.seat, `${key}.seat`);
  const seatLabel = { sk: 'Sídlo', cs: 'Sídlo', en: 'Registered office' }[lang], coLabel = { sk: 'Firma', cs: 'Firma', en: 'Company' }[lang];
  return `<section class="plate office" data-c="${key}" aria-labelledby="office-${key}">
    <h3 id="office-${key}">${esc(t.ui.country[key])}</h3>
    <dl>
      ${slim ? '' : `<div><dt>${esc(c.phone)}</dt><dd>${o.phones.map((p) => `<a href="${tel(p)}">${p}</a>`).join('<br>')}</dd></div>
      <div><dt>${esc(c.email)}</dt><dd><a href="mailto:${o.email}">${o.email}</a></dd></div>`}
      ${address ? `<div><dt>${esc(c.address)}</dt><dd>${esc(address)}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(address)}" target="_blank" rel="noopener">${esc(c.map)}</a></dd></div>` : ''}
      ${seat && seat !== address ? `<div><dt>${seatLabel}</dt><dd>${esc(seat)}</dd></div>` : ''}
      ${company ? `<div><dt>${coLabel}</dt><dd>${esc(company)}${ids ? `<br>${ids.split(', ').map(esc).join('<br>')}` : ''}</dd></div>` : ''}
    </dl>
  </section>`;
}

// Where we work: Slovakia and Czechia with a dot per base, the two addresses and the by-appointment note
function areaBlock(lang, slim = false) {
  const t = content[lang], a = t.ui.area, [skName, czName] = [t.ui.country.sk, t.ui.country.cz];
  // pin: a dark chip beside the dot; town: a grey dot with a small label, all towns one size
  const pin = ([x, y], label, dx = 12) => { const wd = Math.round(label.length * 6.9 + 16), x0 = x + dx; return `<g class="pin"><circle class="pin-ping" cx="${x}" cy="${y}" r="5"/><circle class="pin-dot" cx="${x}" cy="${y}" r="5"/><rect class="pin-chip" x="${x0}" y="${y - 10}" width="${wd}" height="20" rx="4"/><text class="pin-label" x="${x0 + wd / 2}" y="${y + 4}" text-anchor="middle">${esc(label)}</text></g>`; };
  const town = ([x, y], label, anchor = 'start', tx = 6, ty = 3.2) => `<g class="town"><circle cx="${x}" cy="${y}" r="2.8"/><text x="${x + (anchor === 'end' ? -tx : tx)}" y="${y + ty}" text-anchor="${anchor}">${esc(label)}</text></g>`;
  const c = map.city, prague = lang === 'en' ? 'Prague' : 'Praha';
  return `<section class="section area" aria-labelledby="h-area">
  <div class="container area-in">
    <div class="area-text">
      <h2 id="h-area">${esc(a.title)}</h2>
      <p class="lead">${esc(a.lead)}</p>
      <div class="offices">${['cz', 'sk'].map((k) => officePlate(k, lang, slim)).join('')}</div>
      <p class="visit-note">${ico('calendar-check')}<span>${esc(a.visits)}</span></p>
    </div>
    <figure class="map">
      <svg viewBox="${map.box.join(' ')}" role="img" aria-label="${esc(['Hrubá Borša', prague].join(', '))}">
        <defs>
          <linearGradient id="fl"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
          <linearGradient id="fr" x1="1" x2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
          <linearGradient id="ft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
          <linearGradient id="fb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
          <mask id="nbmask" maskUnits="userSpaceOnUse" x="${map.box[0]}" y="${map.box[1]}" width="${map.box[2]}" height="${map.box[3]}">
            <rect x="${map.box[0]}" y="${map.box[1]}" width="${map.box[2]}" height="${map.box[3]}" fill="#fff"/>
            <rect x="${map.box[0]}" y="${map.box[1]}" width="110" height="${map.box[3]}" fill="url(#fl)"/>
            <rect x="${map.box[0] + map.box[2] - 110}" y="${map.box[1]}" width="110" height="${map.box[3]}" fill="url(#fr)"/>
            <rect x="${map.box[0]}" y="${map.box[1]}" width="${map.box[2]}" height="90" fill="url(#ft)"/>
            <rect x="${map.box[0]}" y="${map.box[1] + map.box[3] - 90}" width="${map.box[2]}" height="90" fill="url(#fb)"/>
          </mask>
        </defs>
        <path class="map-nb" mask="url(#nbmask)" d="${map.nb}"/>
        <g class="country" data-c="cz"><path class="map-land" d="${map.cz}"/><text class="map-country" x="${map.czc[0]}" y="${map.czc[1] + 6}" text-anchor="middle">${esc(czName)}</text></g>
        <g class="country" data-c="sk"><path class="map-land" d="${map.sk}"/><text class="map-country" x="${map.skc[0]}" y="${map.skc[1] + 6}" text-anchor="middle">${esc(skName)}</text></g>
        ${town(c.br, 'Brno')}${town(c.os, 'Ostrava', 'end')}${town(c.ke, 'Košice', 'end')}${town(c.zi, 'Žilina')}${town(c.ba, 'Bratislava', 'start', -8, -15)}
        ${pin(c.pr, prague)}${pin(c.hb, 'Hrubá Borša', 11)}
      </svg>
    </figure>
  </div>
</section>`;
}

// The close: contact details and the enquiry form
function contactBlock(site, lang, siteKey, { details = true, dark = false, here = '/', chips = null } = {}) {
  const t = content[lang], f = t.ui.form, c = t.contact;
  const api = !!site.formKey; // Web3Forms (web3forms.com): the key is public by design, it only routes mail to the owner's address
  const action = api ? 'https://api.web3forms.com/submit' : `mailto:${site.email}`;
  const enc = api ? '' : ' enctype="text/plain"';
  if (!api) todos.add(`${siteKey}.formKey: form falls back to mailto`);
  const address = val(site.address, `${siteKey}.address`);
  return `<section class="section close${dark ? ' on-dark' : ''}" id="kontakt" aria-labelledby="h-contact">
  <div class="container close-in">
    <div class="close-text">
      <h2 id="h-contact">${esc(f.title)}</h2>
      <p class="lead">${esc(f.lead)}</p>
      ${details ? `<ul class="quick">
        ${site.phones.map((p) => `<li>${ico('phone')}<a href="${tel(p)}" data-evt="call">${p}</a></li>`).join('')}
        <li>${ico('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${brand('whatsapp')}<a href="https://wa.me/${social.whatsapp}" data-evt="whatsapp">WhatsApp</a></li>
      </ul>` : ''}
    </div>
    <form class="form" method="post" action="${action}"${enc}${api ? ` data-api data-ok="${esc(f.ok)}" data-fail="${esc(f.fail)}"` : ''}>
      ${api ? `<input type="hidden" name="access_key" value="${esc(site.formKey)}"><input type="hidden" name="subject" value="${esc(`PC Bastler: ${site.domain}`)}"><input type="hidden" name="from_name" value="PC Bastler web"><input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">` : ''}
      <div class="row">
        <label>${esc(f.name)}<input name="name" autocomplete="name" required></label>
        <label>${esc(f.company)}<input name="company" autocomplete="organization"></label>
      </div>
      <div class="row">
        <label>${esc(f.phone)}<input name="phone" type="tel" autocomplete="tel" required></label>
        <label>${esc(f.email)}<input name="email" type="email" autocomplete="email"></label>
      </div>
      ${chips ? `<fieldset class="chips form-chips"><legend>${esc(chips.legend)}</legend>${chips.list.map((x, i) => `<label class="chip"><input type="checkbox" name="sluzba-${i + 1}" value="${esc(x)}"><span>${esc(x)}</span></label>`).join('')}</fieldset>` : ''}
      <label>${esc(f.message)}<textarea name="message" rows="3" required></textarea></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      ${api ? `<div class="h-captcha" data-captcha="true" data-lang="${lang}" data-theme="${dark ? 'dark' : 'light'}"></div>` : ''}
      <div class="form-end">
        <fieldset><legend>${esc(f.prefer)}</legend>
          <label class="choice"><input type="radio" name="prefer" value="call" checked> ${esc(f.callMe)}</label>
          <label class="choice"><input type="radio" name="prefer" value="write"> ${esc(f.writeMe)}</label>
        </fieldset>
        <button class="btn btn--primary" type="submit" data-evt="form-send">${esc(f.send)}</button>
      </div>
      <p class="form-note">${esc(f.note)} <a href="${rel(here, pathOf(lang, 'privacy'))}">${esc(f.privacy)}</a></p>
      <p class="form-status" role="status" hidden></p>
    </form>
  </div>
</section>`;
}


const motionToggle = (t) => `<button class="motion-toggle" type="button" aria-pressed="false" aria-label="${esc(t.ui.motion[0])}" data-labels="${esc(t.ui.motion.join('|'))}"><svg class="i-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg><svg class="i-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>`;


// Facebook and Google summary above the reviews: two link cards (numbers live in src/config.mjs)
const { facebook: FB, google: GG } = ratings;
const RATE = {
  sk: { fb: [`${FB.pct} %`, `odporúča, ${FB.count} recenzií`], g: [GG.score, `z 5, ${GG.count} recenzií`], go: (n) => `Prečítať recenzie na ${n} (otvorí sa v novej karte)` },
  cs: { fb: [`${FB.pct} %`, `doporučuje, ${FB.count} recenzí`], g: [GG.score, `z 5, ${GG.count} recenzí`], go: (n) => `Přečíst recenze na ${n} (otevře se v nové záložce)` },
  en: { fb: [`${FB.pct}%`, `recommend, ${FB.count} reviews`], g: [GG.score.replace(',', '.'), `out of 5, ${GG.count} reviews`], go: (n) => `Read reviews on ${n} (opens in a new tab)` },
};
const ratingLine = (lang) => {
  const R = RATE[lang], star = `<svg class="ic ic--star" viewBox="0 0 24 24" aria-hidden="true">${lucide.star}</svg>`;
  const card = (name, logo, r, url, lead) => `<li><a class="src" href="${url}" target="_blank" rel="noopener" aria-label="${esc(`${name}: ${r[0]} ${r[1]}. ${R.go(name)}`)}">
        <span class="src-logo">${logo}</span>
        <span class="src-body"><span class="src-name">${name}</span><span class="src-score">${lead}<strong>${r[0]}</strong></span><span class="src-note">${esc(r[1])}</span></span>
        <span class="src-go">${ico('arrow-up-right')}</span></a></li>`;
  return `<ul class="rv-sum">
      ${card('Facebook', brand('facebook'), R.fb, ratings.facebook.url, ico('thumbs-up'))}
      ${card('Google', brand('google'), R.g, ratings.google.url, `<span class="stars">${star.repeat(5)}</span>`)}
    </ul>`;
};
const reviewsSection = (t, lang, dark = true) => `
<section class="section reviews${dark ? ' on-dark' : ''}" aria-labelledby="h-reviews">
  <div class="container voices" data-rv>
    <h2 id="h-reviews">${esc(t.ui.reviews)}</h2>
    ${ratingLine(lang)}
    <div class="rv">
      <ol class="rv-list">${reviews.map((r) => { const tr = r.lang !== lang && r[lang]; const text = tr || r.text; return `<li><figure><blockquote lang="${tr ? lang : r.lang}"><p><span class="rv-full">${esc(text)}</span><span class="rv-typed" aria-hidden="true"><span class="t-done"></span><span class="rv-cursor" aria-hidden="true">_</span><span class="t-rest">${esc(text)}</span></span></p></blockquote><figcaption class="cite">${esc(r.author)}${tr ? ` <span class="muted">(${esc(t.ui.translated[r.lang])})</span>` : ''}</figcaption></figure></li>`; }).join('')}</ol>
      <div class="dots">${reviews.map((r, i) => `<button class="dot" type="button" data-go="${i}" aria-label="${esc(r.author)}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>
    </div>
  </div>
</section>`;

function homePage(site, lang, siteKey) {
  const t = content[lang], h = t.home, here = pathOf(lang, 'home');
  const showEn = lang === 'en';
  return {
    title: h.title,
    description: h.description,
    body: `<section class="hero hero--term" id="sluzby" aria-labelledby="h-hero">
  <canvas class="field" aria-hidden="true"></canvas>
  <div class="container term-hero">
    <div class="term-head">
      <h1 id="h-hero" class="stair">${stair(h.h1.replace(/<[^>]+>/g, ''))}</h1>
      <p class="lead">${esc(h.lead)}</p>
      <p class="actions"><a class="btn btn--primary" href="#kontakt" data-evt="hero-write">${esc(t.ui.write)}</a><a class="textlink" href="https://wa.me/${social.whatsapp}" data-evt="hero-whatsapp">WhatsApp</a></p>
    </div>
    <div class="term" data-term>
      <h2 id="h-services" class="visually-hidden">${esc(h.servicesTitle)}</h2>
      <ol class="term-list">${SERVICES.map((s, i) => `<li data-i="${i}"><a class="term-link" href="${rel(here, pathOf(lang, s))}"><span class="term-icon" aria-hidden="true">${icons[s]}</span><span class="term-name">${esc(t.services[s].name)}</span></a>${[t.services[s].rot, t.services[s].perk].map((x, k) => `<p class="term-line${k ? ' term-line--perk' : ''}"><span class="term-prompt" aria-hidden="true">&gt;</span><span class="term-full">${esc(x)}</span><span class="term-typed" aria-hidden="true"><span class="t-done"></span><span class="term-cursor" aria-hidden="true">_</span><span class="t-rest">${esc(x)}</span></span></p>`).join('')}</li>`).join('')}</ol>
      <div class="dots">${SERVICES.map((s, i) => `<button class="dot" type="button" data-go="${i}" aria-label="${esc(t.services[s].name)}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>
      ${motionToggle(t)}
    </div>
  </div>
  ${heroNext(lang, '#vyber')}
</section>
<section class="section band--cast" id="vyber" aria-labelledby="h-pick">
  <div class="container pick">
    <h2 id="h-pick">${esc(t.ui.pick.title)}</h2>
    <fieldset class="chips" aria-labelledby="h-pick">${t.ui.pick.problems.map(([q], i) => `<label class="chip"><input type="radio" name="pick" value="${i}"${i ? '' : ' checked'}><span>${esc(q)}</span></label>`).join('')}</fieldset>
    <div class="answers" aria-live="polite">${t.ui.pick.problems.map(([, id], i) => `<div class="answer plate" data-q="${i}"><span class="answer-icon draw" aria-hidden="true">${icons[id]}</span><div><h3>${esc(t.services[id].name)}</h3><p>${esc(t.services[id].lead)}</p><p class="actions"><a class="textlink" href="${rel(here, pathOf(lang, id))}">${esc(t.ui.pick.more)}</a></p></div></div>`).join('')}</div>
  </div>
</section>
<section class="section on-dark" aria-labelledby="h-why">
  <div class="container fair">
    <div>
      <h2 id="h-why">${esc(h.why[2][0])}</h2>
      <p class="lead">${esc(h.why[2][1])}</p>
    </div>
    <ul class="claims">${[h.why[0], h.why[1], h.time].map(([a, b], i) => `<li data-reveal style="--i:${i}"><span class="claim-icon draw" aria-hidden="true">${icons.why[[2, 1, 3][i]]}</span><div><h3>${esc(a)}</h3><p>${rich(esc(b))}</p></div></li>`).join('')}</ul>
  </div>
</section>
${areaBlock(lang, true)}
<section class="section charity" aria-labelledby="h-charity">
  <div class="container charity-in plate">
    <div class="flow" data-flow>
      <ol class="flow-nodes">${t.ui.charity.flow.map((w, i) => `<li><span class="node" aria-hidden="true">${icons.flow[i]}</span><span class="flow-word">${esc(w)}</span></li>`).join('')}</ol>
      <div class="track" aria-hidden="true"><span class="carry">${icons.laptop}</span></div>
    </div>
    <div>
      <h2 id="h-charity">${esc(t.ui.charity.title)}</h2>
      <p class="lead">${esc(t.ui.charity.text)}</p>
    </div>
    <p class="actions"><a class="btn btn--secondary" href="${charityUrl || '#kontakt'}"${charityUrl ? ' target="_blank" rel="noopener"' : ''}>${esc(t.ui.charity.cta)}</a></p>
  </div>
</section>
${reviewsSection(t, lang)}${contactBlock(site, lang, siteKey, { here })}`,
  };
}

function sheetsOf(s) {
  const list = s.list ? `<div class="sheet"><h2>${esc(s.listTitle)}</h2><ul class="rows">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${s.note ? `<p class="muted">${esc(s.note)}</p>` : ''}</div>` : '';
  return list ? `<div class="sheets">${list}</div>` : '';
}
const brandUrl = { ubiquiti: 'https://ui.com/', tplink: 'https://www.tp-link.com/', mikrotik: 'https://mikrotik.com/', teltonika: 'https://teltonika-networks.com/' };
// brand logos link to the maker and have a bubble (motion.js). Drop the vendor's own file in public/img/brands/<key>.svg or .png; until then the name shows as text
const brandFile = (key) => ['svg', 'png'].map((x) => `img/brands/${key}.${x}`).find((f) => existsSync(`v3/public/${f}`));
const logosOf = (s, here) => s.brands ? `<div class="brandset"><h2>${esc(s.listTitle)}</h2><ul class="mks">${s.brands.map(([key, name, desc]) => `<li class="mk-item mk-item--${key}"><a class="mk-btn" href="${brandUrl[key]}" target="_blank" rel="noopener" aria-describedby="brand-${key}">${brandFile(key) ? `<img src="${rel(here, '/')}${brandFile(key)}" alt="${esc(name)}">` : `<span class="mk-word">${esc(name)}</span>`}</a><span class="bubble" role="tooltip" id="brand-${key}"><strong>${esc(name)}</strong> ${esc(desc)}</span></li>`).join('')}</ul><p class="brand-note">${esc(s.brandNote)}</p></div>` : '';
const featureIcons = { pc: ['cpu', 'shield-check', 'fan', 'activity'], net: ['network', 'gauge', 'share-nodes', 'smartphone'], it: ['wrench', 'shield-check', 'laptop-minimal', 'video'], smart: ['thermometer', 'lightbulb', 'chart-column', 'sprout'], print: ['puzzle', 'lightbulb', 'box', 'sun'] };
// icons of the extra sections: situations, the three points under "one supplier / one system", the two add-on sheets
const sectionIcons = {
  it: { cases: ['store', 'cpu', 'router', 'lock-keyhole', 'calendar-check', 'users'], points: ['network', 'phone', 'clock'], blocks: ['tv-minimal', 'speaker'] },
  smart: { cases: ['cable', 'house-wifi', 'bed-double', 'store', 'calendar-check', 'smartphone'], points: ['smartphone', 'network', 'phone'], blocks: ['house', 'sprout'] },
  print: { cases: ['wrench', 'package', 'ruler', 'lightbulb', 'file-box', 'box'], blocks: ['ruler-dimension-line', 'layers'] },
};
// a row of cards with a line icon, a heading and a sentence; the IT page reuses it for its six situations (3 per row)
const featuresOf = (s, id, list = s.features, icons = featureIcons[id], cls = '') => `<div class="features${cls}">${list.map(([a, b], i) => `<div data-reveal style="--i:${i}">${icons ? `<span class="feat-ic feat-ic--${icons[i]}">${ico(icons[i])}</span>` : ''}<h3>${esc(a)}</h3><p>${rich(esc(b))}</p></div>`).join('')}</div>`;

function servicePage(site, lang, siteKey, id) {
  const t = content[lang], s = t.services[id], here = pathOf(lang, id);
  const steps = s.steps ? `<section class="section on-dark" aria-labelledby="h-steps">
  <div class="container">
    <h2 id="h-steps">${esc(s.stepsTitle)}</h2>
    ${stepsList(s.steps, 'h3')}
  </div>
</section>` : '';
  // one sentence of the story gets the yellow marker
  // "[text](it)" in a story paragraph links to that page in the same language
  const mark = (x, m0 = s.mark) => rich([].concat(m0).reduce((h, m) => h.replace(esc(m), (t) => `<mark>${t}</mark>`), esc(x)))
    .replace(/\[([^\]]+)\]\((\w+)\)/g, (_, text, page) => `<a href="${rel(here, pathOf(lang, page))}">${text}</a>`);
  // extra sections of the IT and smart home pages, each only if its block is in src/content:
  // business picker (IT), situations, one supplier / one system, security (IT), add-ons (panels and sound / what to add later)
  const X = sectionIcons[id] || {};
  const { together: tg, trust: tr, seg: sg } = s, av = s.av || s.more;
  // pick the kind of business (radios + :has, no script needed); the answer opens below, motion.js only ticks the matching form chips
  const seg = sg ? `<section class="section" id="typ" aria-labelledby="h-seg">
  <div class="container">
    <h2 id="h-seg">${esc(sg.title)}</h2>
    <p class="lead">${esc(sg.lead)}</p>
    <fieldset class="segs" aria-labelledby="h-seg">${[...sg.cards, sg.other].map((c, i) => `<label class="seg-card"><input type="radio" name="seg" value="${i}"${c.chips ? ` data-chips="${c.chips.join(',')}"` : ''}>${c.icon ? ico(c.icon) : ico('message-circle')}<strong>${esc(c.name)}</strong><span class="seg-ex">${esc(c.examples)}</span>${ico('chevron-down').replace('class="ic"','class="ic seg-more"')}</label>`).join('')}</fieldset>
    <div class="seg-panels" aria-live="polite">${sg.cards.map((c, i) => `<div class="seg-panel plate" data-q="${i}"><h3>${esc(sg.panelTitle)}</h3><ul class="rows">${c.items.map(([k, v]) => `<li><strong>${esc(k)}</strong><span>${rich(esc(v))}</span></li>`).join('')}</ul><p class="actions"><a class="btn btn--primary" href="#kontakt">${esc(sg.cta)}</a></p></div>`).join('')}<div class="seg-panel plate" data-q="${sg.cards.length}"><h3>${esc(sg.other.name)}</h3><p>${esc(sg.other.text)}</p><p class="actions"><a class="btn btn--primary" href="#kontakt">${esc(sg.other.cta)}</a></p></div></div>
    <p class="seg-know">${esc(sg.know[0])} <a class="textlink" href="#kontakt">${esc(sg.know[1])}</a></p>
  </div>
</section>` : '';
  const it = (s.cases ? `<section class="section" aria-labelledby="h-cases">
  <div class="container">
    <h2 id="h-cases">${esc(s.casesTitle)}</h2>
    <p class="lead">${esc(s.casesLead)}</p>
    ${featuresOf(s, id, s.cases, X.cases, ' features--3')}
  </div>
</section>` : '') + (tg ? `
<section class="section" aria-labelledby="h-together">
  <div class="container">
    <h2 id="h-together">${esc(tg.title)}</h2>
    <div class="servis-story"><p class="story-open">${mark(tg.open, tg.mark)}</p><div class="story-body">${tg.body.map((x) => `<p>${rich(esc(x))}</p>`).join('')}</div></div>
    <ul class="fixes fixes--sum">${tg.points.map((x, i) => `<li>${ico(X.points[i])}<span>${esc(x)}</span></li>`).join('')}</ul>
  </div>
</section>` : '') + (tr ? `
<section class="section" aria-labelledby="h-trust">
  <div class="container">
    <h2 id="h-trust">${esc(tr.title)}</h2>
    <p class="lead trust-lead">${esc(tr.lead)}</p>
    <ul class="layers">${tr.layers.map(([a, b], i) => `<li data-reveal style="--i:${i}">${ico(['laptop-minimal', 'router', 'database-backup', 'calendar-check'][i])}<h3>${esc(a)}</h3><p>${rich(esc(b))}</p></li>`).join('')}</ul>
    <p class="trust-note">${esc(tr.note)}</p>
  </div>
</section>` : '') + (av ? `
<section class="section" aria-labelledby="h-av">
  <div class="container">
    <h2 id="h-av">${esc(av.title)}</h2>
    <p class="lead">${esc(av.lead)}</p>
    <div class="sheets sheets--av">${av.blocks.map((b, i) => `<div class="sheet plate"><div class="sheet-head">${ico(X.blocks[i])}<h3>${esc(b.name)}</h3></div><ul class="rows">${b.rows.map(([k, v]) => `<li><strong>${rich(esc(k))}</strong><span>${rich(esc(v))}</span></li>`).join('')}</ul><p class="muted">${rich(esc(b.note))}</p></div>`).join('')}</div>${av.note ? `
    <p class="trust-note">${rich(esc(av.note))}</p>` : ''}
  </div>
</section>` : '');
  // 3D printing: price estimate from an uploaded model, computed in the browser only (calc.js); the model never leaves the device
  const k = s.calc && { ...s.calc, ...calcMore[lang] };
  if (k && printCalc.draft) todos.add(`printCalc.draft: placeholder 3D print prices, the page marks them as samples`);
  const calc = k && site.print ? `<section class="section" id="odhad" aria-labelledby="h-calc">
  <div class="container">
    <h2 id="h-calc">${esc(k.title)}</h2>
    <p class="lead">${esc(k.lead)}</p>
    <div class="calc plate" data-calc data-cfg="${esc(JSON.stringify({ ...printCalc, bed: printCalc.printers.filter((x) => x.active).map((x) => x.bed).reduce((a, b) => (a[0] * a[1] * a[2] >= b[0] * b[1] * b[2] ? a : b)), vatRate: site.vat, prices: site.print, currency: site.currency, locale: lang === 'en' ? 'en-GB' : site.locale, vat: VAT[lang], text: k }))}">
      <div class="calc-model">
        <label class="calc-drop">${ico('upload')}<strong>${esc(k.drop[0])}</strong><span class="muted">${esc(k.drop[1])}</span><input type="file" accept=".stl,.3mf,.obj,.step,.stp"></label>
        <div class="calc-view"><div class="calc-stage"><canvas tabindex="0" role="img" aria-label="${esc(k.rotate)}"></canvas><div class="calc-zoom"><button type="button" data-zoom="1" aria-label="${esc(k.zoomIn)}">${ico('plus')}</button><button type="button" data-zoom="-1" aria-label="${esc(k.zoomOut)}">${ico('minus')}</button></div></div><p class="calc-file"><span data-out="name"></span><button class="textlink" type="button" data-again>${esc(k.again)}</button></p>
          <p class="calc-hint muted">${esc(k.rotate)}</p></div>
        <p class="calc-err" role="alert" hidden></p>
        <p class="calc-priv">${ico('shield-check')}<span>${esc(k.privacy)}</span></p>
      </div>
      <div class="calc-opts">
        <fieldset><legend>${esc(k.material)}</legend><div class="chips">${[...Object.keys(printCalc.materials), 'other'].map((m, i) => `<label class="chip"><input type="radio" name="calc-mat" value="${m}"${i ? '' : ' checked'}><span>${m === 'other' ? esc(k.other) : m}</span></label>`).join('')}</div>
          <label class="calc-other">${esc(k.otherAsk)}<input name="calc-other" maxlength="80" placeholder="${esc(k.otherHint)}"></label></fieldset>
        <fieldset><legend>${esc(k.color)}</legend><div class="chips">${k.colors.map(([x], i) => `<label class="chip"><input type="radio" name="calc-c" value="${i}"${i ? '' : ' checked'}><span>${esc(x)}</span></label>`).join('')}</div>
          ${k.colors.map(([, d], i) => `<p class="calc-q-note muted" data-c="${i}">${esc(d)}</p>`).join('')}</fieldset>
        <fieldset><legend>${esc(k.quality)}</legend><div class="chips">${k.qualities.map(([x], i) => `<label class="chip"><input type="radio" name="calc-q" value="${i}"${i === 1 ? ' checked' : ''}><span>${esc(x)}</span></label>`).join('')}</div>
          ${k.qualities.map(([, d], i) => `<p class="calc-q-note muted" data-q="${i}">${esc(d)}</p>`).join('')}</fieldset>
        <div class="calc-qty"><label for="calc-qty-${lang}">${esc(k.qty)}</label><div><button type="button" data-qty="-1" aria-label="${esc(k.less)}">${ico('minus')}</button><input id="calc-qty-${lang}" name="calc-qty" type="number" inputmode="numeric" min="1" max="999" value="1"><button type="button" data-qty="1" aria-label="${esc(k.more)}">${ico('plus')}</button></div></div>
        <div class="calc-res" aria-live="polite">
          <p class="calc-empty muted">${esc(k.empty)}</p>
          <dl class="calc-facts"><div><dt>${esc(k.size)}</dt><dd data-out="size"></dd></div><div><dt>${esc(k.weight)}</dt><dd data-out="weight"></dd></div><div><dt>${esc(k.time)}</dt><dd data-out="time"></dd></div></dl>
          <p class="calc-other-note">${esc(k.otherNote)}</p>
          <p class="calc-price-label">${esc(k.result)}${printCalc.draft ? ` <span class="calc-draft">${esc(k.draft)}</span>` : ''}</p>
          <p class="calc-price"><strong data-out="price"></strong> <span class="muted" data-out="vat"></span></p>
          ${site.vat ? `<fieldset class="calc-vat"><legend class="visually-hidden">${esc(k.vatLegend)}</legend><div class="chips">${k.vatSwitch.map((x, i) => `<label class="chip"><input type="radio" name="calc-vat" value="${i ? 0 : 1}"${i ? '' : ' checked'}><span>${esc(x)}</span></label>`).join('')}</div></fieldset>` : ''}
          <p class="calc-off muted" data-out="off"></p>
          <p class="calc-note">${esc(k.note)}</p>
          <p class="actions"><button class="btn btn--primary" type="button" data-send>${esc(k.send)}</button></p>
          <p class="muted calc-send-note">${esc(k.sendNote)}</p>
        </div>
      </div>
    </div>
  </div>
</section>` : '';
  // PC configurator: plain radios and checkboxes in five steps; pcfg.js shows one step at a time and writes the answers as text for the contact form
  const pk = id === 'pc' && pcfgText[lang];
  let pcfg = '';
  if (pk) {
    const B = pcBudget[site.currency], cur = lang === 'en' ? 'en-GB' : site.locale;
    const opts = (name, type, list, on = -1) => `<div class="pcfg-opts">${list.map(([n, d], i) => `<label class="pcfg-opt"><input type="${type}" name="${name}" value="${i}"${i === on ? ' checked' : ''}><span><strong>${esc(n)}</strong>${d ? `<small>${esc(d)}</small>` : ''}</span></label>`).join('')}</div>`;
    // case size, side panel, lighting: three radio groups in one step; the size has a short "about as big as" note per option
    const group = (name, g, on, note) => `<div class="pcfg-group" data-label="${esc(g.label)}"><p class="pcfg-sub">${esc(g.label)}</p>${opts(name, 'radio', g.opts, on)}${note ? g.opts.map(([, , e], i) => `<p class="pcfg-expl" data-e="${i}">${esc(e)}</p>`).join('') : ''}</div>`;
    const step = (n, key, inner, field = '') => `<fieldset class="pcfg-step" data-step${field}><legend tabindex="-1">${esc(pk[key].title)}</legend><p class="muted">${esc(pk[key].hint)}</p>${inner}</fieldset>`;
    pcfg = `<section class="section pcfg-sec" id="konfigurator" aria-labelledby="h-pcfg">
  <div class="container">
    <h2 id="h-pcfg">${esc(pk.title)}</h2>
    <p class="lead">${esc(pk.lead)}</p>
    <div class="pcfg plate" data-pcfg data-head="${esc(pk.head)}" data-count="${esc(pk.count)}">
      <div class="pcfg-top"><p class="pcfg-count" data-count-out aria-live="polite"></p><span class="pcfg-bar" aria-hidden="true"><span></span></span></div>
      ${step(0, 'path', `<div class="pcfg-opts">${pk.path.opts.map(([n, d], i) => `<label class="pcfg-opt"><input type="radio" name="pcfg-path" value="${i ? 'advice' : 'know'}"${i ? ' checked' : ''}><span><strong>${esc(n)}</strong><small>${esc(d)}</small></span></label>`).join('')}</div><label class="pcfg-note pcfg-know" data-path="know">${esc(pk.path.know)}<textarea name="pcfg-know" rows="3" maxlength="600" placeholder="${esc(pk.path.knowHint)}" data-label="${esc(pk.path.knowLabel)}"></textarea></label>`, ` data-label="${esc(pk.path.label)}"`)}
      ${step(1, 'purpose', opts('pcfg-1', 'radio', pk.purpose.opts, 0), ` data-path="advice" data-label="${esc(pk.purpose.label)}"`)}
      ${step(2, 'budget', `<div class="pcfg-range"><output for="pcfg-r-${lang}" aria-live="off"></output><input id="pcfg-r-${lang}" type="range" name="pcfg-range" min="${B.min}" max="${B.max}" step="${B.step}" value="${B.start}" data-locale="${cur}" data-cur="${site.currency}" aria-label="${esc(pk.budget.title)}"></div>${opts('pcfg-2', 'checkbox', [pk.budget.unsure], 0)}`, ` data-label="${esc(pk.budget.label)}"`)}
      ${step(3, 'wish', opts('pcfg-3', 'checkbox', pk.wish.opts), ` data-path="advice" data-label="${esc(pk.wish.label)}"`)}
      ${step(3, 'look', group('pcfg-size', pk.look.size, 1, true) + group('pcfg-side', pk.look.side, 1) + group('pcfg-light', pk.look.light, 1), ` data-path="advice"`)}
      ${step(4, 'extra', `${opts('pcfg-4', 'checkbox', pk.extra.opts)}<label class="pcfg-note">${esc(pk.extra.note)}<textarea name="pcfg-note" rows="2" maxlength="400" placeholder="${esc(pk.extra.noteHint)}" data-label="${esc(pk.extra.noteLabel)}"></textarea></label>`, ` data-label="${esc(pk.extra.label)}"`)}
      ${step(5, 'sum', `<label class="visually-hidden" for="pcfg-sum-${lang}">${esc(pk.sum.label)}</label><textarea id="pcfg-sum-${lang}" name="pcfg-sum" rows="8"></textarea>`)}
      <div class="pcfg-nav"><button class="btn btn--secondary" type="button" data-back>${esc(pk.back)}</button><button class="btn btn--primary" type="button" data-next>${esc(pk.next)}</button><button class="btn btn--primary" type="button" data-send hidden>${esc(pk.send)}</button></div>
      <p class="muted pcfg-foot"><span data-send-note hidden>${esc(pk.sendNote)} </span><a class="textlink" href="#kontakt">${esc(pk.skip)}</a></p>
    </div>
  </div>
</section>`;
  }
  // a sentence opening with a word that explains itself on hover, focus or tap
  const tipLine = ([word, rest, tip]) => `<p class="tip-line"><span class="tip"><dfn tabindex="0" aria-describedby="tip-delid">${esc(word)}</dfn><span class="tip-bubble" role="tooltip" id="tip-delid">${esc(tip)}</span></span> ${esc(rest)}</p>`;
  // PC na mieru a servis: the repair service lives here as its own section with the diagnostics fee
  let servis = '';
  if (id === 'pc') {
    const r = t.services.repair, p = site.prices, pt = t.ui.prices;
    if (!p) todos.add(`${siteKey}.prices: missing, diagnostics fee hidden`);
    servis = `<section class="section section--well" id="servis" aria-labelledby="h-servis">
  <div class="container">
    <h2 id="h-servis">${esc(r.name)}</h2>
    <div class="servis-story"><p class="story-open">${mark(r.story[0], r.mark)}</p><div class="story-body">${r.story.slice(1).map((x) => `<p>${mark(x, r.mark)}</p>`).join('')}</div></div>
    <h3 class="repair-how">${esc(r.listTitle)}</h3>
    <ul class="fixes">${r.list.map((x, i) => `<li class="plate">${ico(['laptop-minimal', 'smartphone', 'gamepad-2'][i])}<span>${esc(x)}</span></li>`).join('')}</ul>
    <p class="muted">${rich(esc(r.note))}</p>
    ${featuresOf(r)}
    <h3 class="repair-how" id="h-repair-how">${esc(r.stepsTitle)}</h3>
    ${stepsList(p ? r.steps.map((x, i) => (i === 2 ? [...x, `${pt.diag} ${p.diag} ${VAT[lang]}, ${pt.diagNote}`] : x)) : r.steps, 'h4', ' aria-labelledby="h-repair-how"')}
    <p class="actions"><a class="btn btn--primary" href="#kontakt">${esc(r.cta)}</a></p>
  </div>
</section>`;
  }
  // PCs built and warranty: the markup is the final state, motion.js only plays the way there
  const st = s.stats;
  const stats = st ? `<div class="stats" data-stats>
        <p class="visually-hidden">${esc(st.sr)}</p>
        <p class="stat" aria-hidden="true"><span class="stat-num" data-odo="100">100+</span> ${esc(st.built)}</p>
        <p class="stat" aria-hidden="true">${esc(st.warranty)} <span class="stat-num" data-odo="3" data-from="2">3</span> ${esc(st.years)}</p>
      </div>` : '';
  return {
    title: s.title || `${s.name}: PC Bastler`,
    description: s.meta || `${s.lead} ${s.short}`,
    body: `<section class="hero hero--stage on-dark" aria-labelledby="h-hero">
  ${scene(id)}
  <div class="container stage">
    <div class="stage-text">
      <p class="crumb"><a href="${rel(here, pathOf(lang, 'home'))}#sluzby">${esc(t.ui.services)}</a></p>
      <h1 id="h-hero" class="stair">${stair(s.name)}</h1>
      <p class="lead">${esc(s.lead)}</p>
      ${s.stats ? '' : `<p class="perk"><span aria-hidden="true">&gt;</span> ${esc(s.perk)}</p>`}
      ${stats}
      <p class="actions"><a class="btn btn--primary" href="#kontakt">${esc(s.cta)}</a>${id === 'pc' ? `<a class="textlink" href="#servis">${esc(s.repairLink)}</a>` : ''}</p>
    </div>
    <div class="hero-stage" aria-hidden="true"><div class="hero-icon">${icons[id]}</div></div>
  </div>
  ${motionToggle(t)}
  ${heroNext(lang, '#pribeh')}
</section>
<section class="section story${id === 'net' ? ' story--flow' : ''}" id="pribeh">
  <div class="container">
    <p class="story-open">${mark(s.story[0])}</p>
    <div class="story-body">${s.story.slice(1).map((x, i) => `<p>${mark(x)}</p>`).join('')}${s.delid ? tipLine(s.delid) : ''}</div>
  </div>
</section>
<section class="section${id === 'net' ? ' net-features' : ''}" aria-labelledby="h-features">
  <div class="container">
    <h2 id="h-features" class="visually-hidden">${esc(s.name)}</h2>
    ${featuresOf(s, id)}
    ${sheetsOf(s)}${logosOf(s, here)}
  </div>
</section>
${seg}
${it}
${calc}
${pcfg}
${steps}
${servis}
${reviewsSection(t, lang, false)}
${contactBlock(site, lang, siteKey, { dark: true, here, chips: s.formChips })}
${serviceData(site, lang, id, s.name, s.meta || `${s.lead} ${s.short}`)}`,
  };
}


function privacyPage(site, lang, siteKey) {
  const t = content[lang];
  const company = val(site.company, `${siteKey}.company`);
  const seat = val(site.seat || site.address, `${siteKey}.address`);
  const ids = val(site.ids, `${siteKey}.ids`);
  const doc = privacy[lang]({ company, seat, ids, email: site.email, phone: site.phones[0], provider: site.formProvider, dpa: site.dpa });
  const html = (x) => esc(x).replace('{dpa}', `<a href="${site.dpa.url}" target="_blank" rel="noopener">${esc(site.dpa.name)}</a>`);
  return {
    title: `${doc.title}: PC Bastler`,
    description: doc.sections[0][1][0].length > 155 ? doc.sections[0][1][0].slice(0, doc.sections[0][1][0].lastIndexOf(' ', 150)) + '…' : doc.sections[0][1][0],
    body: `<section class="section prose" aria-labelledby="h-hero"><div class="container">
  <h1 id="h-hero">${esc(doc.title)}</h1>
  ${doc.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((x) => `<p>${html(x)}</p>`).join('')}`).join('\n  ')}
</div></section>`,
  };
}

function contactPage(site, lang, siteKey) {
  const t = content[lang], c = t.contact;
  const address = val(site.address, `${siteKey}.address`);
  return {
    title: `${c.title}: PC Bastler`,
    description: c.lead,
    body: `<section class="hero hero--banner on-dark" aria-labelledby="h-hero">
  ${scene('contact')}
  <div class="container">
    <h1 id="h-hero">${esc(c.title)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <dl class="facts facts--big">
      <div><dt>${esc(c.phone)}</dt><dd>${site.phones.map((p) => `<a href="${tel(p)}">${p}</a>`).join('<br>')}<br><a href="https://wa.me/${social.whatsapp}">WhatsApp</a></dd></div>
      <div><dt>${esc(c.email)}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
      ${address ? `<div><dt>${esc(c.address)}</dt><dd>${esc(address)}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(address)}">${esc(c.map)}</a><br><span class="muted">${esc(t.ui.footer.visits)}</span></dd></div>` : ''}
    </dl>
  </div>
  ${motionToggle(t)}
</section>
${areaBlock(lang)}
${contactBlock(site, lang, siteKey, { details: false, dark: false, here: pathOf(lang, 'contact') })}`,
  };
}

// ---- build ----
rmSync(DIST, { recursive: true, force: true });
const out = (domain, urlPath, html) => {
  const file = join(DIST, domain, urlPath, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};
let count = 0;
for (const [siteKey, site] of Object.entries(sites)) {
  for (const lang of [site.lang, 'en']) {
    for (const page of PAGES) {
      const p = page === 'home' ? homePage(site, lang, siteKey)
        : page === 'contact' ? contactPage(site, lang, siteKey)
        : page === 'privacy' ? privacyPage(site, lang, siteKey)
        : servicePage(site, lang, siteKey, page);
      out(site.domain, pathOf(lang, page), layout({ site, siteKey, lang, page, ...p }));
      count++;
    }
  }
  // /servis/ moved into PC na mieru a servis
  for (const lang of [site.lang, 'en']) {
    const to = pathOf(lang, 'pc') + '#servis';
    out(site.domain, pathOf(lang, 'repair'), `<!doctype html><html lang="${content[lang].htmlLang}"><head><meta charset="utf-8"><title>${esc(content[lang].services.pc.name)}</title><meta name="robots" content="noindex"><link rel="canonical" href="https://${site.domain}${pathOf(lang, 'pc')}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">${esc(content[lang].services.pc.name)}</a></p></body></html>`);
  }
  // 404 (main language, absolute paths)
  ABS = true;
  const nf = content[site.lang].ui.notFound;
  writeFileSync(join(DIST, site.domain, '404.html'), layout({ site, siteKey, lang: site.lang, page: 'home', title: `404: PC Bastler`, description: nf[1],
    body: `<section class="hero hero--stage on-dark" aria-labelledby="h-hero"><div class="container stage"><div class="stage-text"><h1 id="h-hero">${esc(nf[0])}</h1><p class="lead">${esc(nf[1])}</p><p class="actions"><a class="btn btn--primary" href="/">${esc(nf[2])}</a></p></div><img class="nf-img" src="/img/crapintosh-404.gif" width="1080" height="1080" alt="Crapintosh: Error 404"></div></section>` })
    .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">'));
  ABS = false;
  cpSync('v3/public', join(DIST, site.domain), { recursive: true });
  // styles.css @imports tokens.css and base.css: stamp those too, or they stay cached
  const css = join(DIST, site.domain, 'styles.css');
  writeFileSync(css, readFileSync(css, 'utf8').replace(/@import url\("\.\/(tokens|base)\.css"\)/g, (_, n) => `@import url("./${n}.css?v=${hash(n + '.css')}")`));
  const alt = (page) => [['sk-SK', sites.sk, 'sk'], ['en-SK', sites.sk, 'en'], ['cs-CZ', sites.cz, 'cs'], ['en-CZ', sites.cz, 'en']]
    .map(([h, st, l]) => `<xhtml:link rel="alternate" hreflang="${h}" href="https://${st.domain}${pathOf(l, page)}"/>`).join('');
  const entries = [site.lang, 'en'].flatMap((lang) => PAGES.map((page) => `  <url><loc>https://${site.domain}${pathOf(lang, page)}</loc>${alt(page)}</url>`));
  writeFileSync(join(DIST, site.domain, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`);
  // everything is open to search engines and AI crawlers; to keep AI training out, add "User-agent: GPTBot / Disallow: /" groups here
  writeFileSync(join(DIST, site.domain, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: https://${site.domain}/sitemap.xml\n`);
  const st = content[site.lang], base = `https://${site.domain}`;
  writeFileSync(join(DIST, site.domain, 'llms.txt'), [
    '# PC Bastler', '', `> ${st.home.lead}`, '',
    '## ' + st.home.servicesTitle, '',
    ...SERVICES.map((sv) => `- [${st.services[sv].name}](${base}${pathOf(site.lang, sv)}): ${st.services[sv].short}`), '',
    '## ' + st.contact.title, '',
    `- ${site.email}`, ...site.phones.map((ph) => `- ${ph}`), site.address && `- ${site.address}`,
    `- [${st.contact.title}](${base}${pathOf(site.lang, 'contact')})`,
    `- [English](${base}${pathOf('en', 'home')})`, '',
  ].filter((x) => x !== undefined && x !== false).join('\n'));
}

console.log(`Built ${count} pages -> ${DIST}/`);
if (todos.size) console.log('\nMissing data (TODO):\n- ' + [...todos].join('\n- '));

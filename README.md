# PC Bastler web

One codebase → two sites: pcbastler.sk and pcbastler.cz, each with an English version at `/en/`.
No dependencies, only Node.js 18+.

## Build

```
node v3/build.mjs
node v3/test.mjs    # build + broken-link and missing-font check
```

Output in `dist-v3/`: `dist-v3/pcbastler.sk/` (Temptec s.r.o., EUR) and `dist-v3/pcbastler.cz/` (OSVČ, CZK), each with `/en/`.
The build lists missing data (TODO) at the end. Open any `index.html` in a browser to check it.

## Where things live

| What | File |
|---|---|
| Contacts, company, prices, form endpoint, Podaj notebook ďalej link | `src/config.mjs` |
| All texts (incl. stories, steps, problem picker) | `src/content/sk.mjs`, `cs.mjs`, `en.mjs` |
| Reviews, rating summary | `src/media.mjs`, `ratings` in `src/config.mjs` |
| HTML templates + build | `v3/build.mjs` |
| Design | `v3/public/styles.css` (page), `v3/public/tokens.css` (brand colours, fonts, spacing), `v3/public/base.css` (shared base) |
| Icons | `v3/lucide.mjs`, `v3/brands.mjs` |
| Fonts (Inter, JetBrains Mono, OFL licences alongside) | `v3/public/fonts/` |
| 3D wireframe heroes | `v3/public/scene.js` |
| Scroll reveal + Servis estimator | `v3/public/motion.js` |

## Deploy (suggestion)

Cloudflare Pages or Netlify, two projects from one repo, build `node v3/build.mjs`, output `dist-v3/pcbastler.sk` and `dist-v3/pcbastler.cz`.

## How we build this site

Every design or page change goes through: Unslop (`/unslop:unslop`), Hallmark (`/hallmark`, its linter must show 0 FAIL)
and the Ponytail audit (`/ponytail:ponytail-audit`). The first lines of `v3/public/styles.css` record the design decisions.

## TODO

- [ ] Final logo (concept B placeholder in `logo()` in build.mjs + `v3/public/favicon.svg`)
- [ ] Confirm pcbastler.cz domain and e-mail addresses
- [ ] CZ: OSVČ name, IČO, address, prices in Kč · SK: IČO / DIČ / IČ DPH
- [ ] Contact form: register at web3forms.com with info@pcbastler.sk and put the key into `formKey` in `src/config.mjs` for any site still without one; until then that form falls back to mailto
- [ ] Refresh `ratings` in `src/config.mjs` by hand from the Facebook and Google profiles
- [ ] Confirm the 12-month retention in `v3/privacy.mjs`

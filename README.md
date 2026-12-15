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
| Scroll reveal, bubbles, counters, tiles | `v3/public/motion.js` |

## Deploy (suggestion)

Cloudflare Pages or Netlify, two projects from one repo, build `node v3/build.mjs`, output `dist-v3/pcbastler.sk` and `dist-v3/pcbastler.cz`.

## How we build this site

Every design or page change goes through: Unslop (`/unslop:unslop`), Hallmark (`/hallmark`, its linter must show 0 FAIL)
and the Ponytail audit (`/ponytail:ponytail-audit`). The first lines of `v3/public/styles.css` record the design decisions.

## TODO

Stav po 15. 12. 2026.

### Stránky, po poradí
- [x] PC na mieru a servis
- [x] Siete a Wi-Fi
- [ ] IT služby (doplniť vlastný cloud na NAS, servery, IT techniku)
- [ ] Chytrá domácnosť
- [ ] 3D tlač
- [ ] Domov
- [ ] Kontakt

### Rozhodnúť
- [ ] Obrázok alebo video na pozadí na začiatku webu (vlastné fotky / videobanka)
- [ ] PC, krok „Nastavenie“: je systém naozaj „v cene“, alebo len jeho inštalácia?
- [ ] Diagnostika: uvádzať 20 € bez DPH, alebo cenu s DPH?
- [ ] Stránka „Reklamácie a riešenie sporov“ (áno / nie)

### Doplniť údaje
- [ ] CZ: meno OSVČ, IČO, adresa, ceny v Kč
- [ ] Potvrdiť doménu pcbastler.cz a e-maily
- [ ] Web3Forms kľúč pre info@pcbastler.cz (`formKey` v `src/config.mjs`)
- [ ] Finálne logo (teraz koncept B v `logo()` v build.mjs + `v3/public/favicon.svg`)

### Nasadenie
- [ ] Nahrať nový build na lokálny server (priečinok `test`, najprv záloha)
- [ ] Po nasadení otestovať formulár s hCaptcha na doméne
- [ ] Search Console, Bing, Google Business Profile
- [ ] Ručne obnovovať hodnotenia (`ratings` v `src/config.mjs`)

### Až keď bude web hotový
- [ ] Ochrana údajov a cookies (12 mesiacov uchovávania, kontrola právnikom)

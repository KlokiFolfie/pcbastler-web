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

Stav po 18. 12. 2026. Starý `CHANGELOG.md` je zamrznutý archív, nové zmeny idú do `changelog/`.

### Stránky, po poradí
- [x] PC na mieru a servis
- [x] Siete a Wi-Fi
- [x] IT služby: nové sekcie, karty podľa typu prevádzky a chipy vo formulári sú v `main`. Čaká na majiteľa: potvrdiť zoznamy pri kartách typov, paneloch a audio a vety o bezpečnosti (VPN, hosťovská Wi-Fi, skúška obnovy záloh); kamery ani poplach sa neuvádzajú
- [ ] Pozadia sekcií na stránkach služieb zjednotiť až keď bude obsah na všetkých stránkach (IT stránka má dlhý svetlý úsek)
- [ ] Chytrá domácnosť
- [ ] 3D tlač
- [ ] Domov
- [ ] Kontakt

### Rozhodnúť
- [ ] Obrázok alebo video na pozadí na začiatku webu (vlastné fotky / videobanka)
- [ ] Digitálne panely v Sieťach: čo presne mali byť (zatiaľ nahradené textom „Jeden systém“)
- [ ] Prechody medzi stránkami (každý klik +340 ms): nechať?
- [ ] Diagnostika: 20 € bez DPH, alebo s DPH?
- [ ] Stránka „Reklamácie a riešenie sporov“ (áno / nie)
- [ ] Predplatné a balíčky pre IT služby (zatiaľ vynechané, kapacity)

### Doplniť údaje
- [ ] CZ: meno OSVČ, IČO, adresa, ceny v Kč
- [ ] Potvrdiť doménu pcbastler.cz a e-maily
- [ ] Web3Forms kľúč pre info@pcbastler.cz (`formKey` v `src/config.mjs`), kým chýba, formulár na .cz otvára `mailto:`
- [ ] Finálne logo (teraz koncept B v `logo()` v build.mjs + `v3/public/favicon.svg`)
- [ ] `.agents/product-marketing.md`: doplniť všetky `[NEED]` (námietky, anti-persona, hodnoty značky, metriky)

### Nasadenie
- [ ] Nahrať nový build na lokálny server (priečinok `test`, najprv záloha); starý živý web nemá `robots.txt` ani `sitemap.xml`
- [ ] `www.pcbastler.sk` presmerovať 301 na `pcbastler.sk`
- [ ] Po nasadení otestovať formulár s hCaptcha na doméne
- [ ] Search Console, Bing, Google Business Profile (pridať Prahu)
- [ ] Ručne obnovovať hodnotenia (`ratings` v `src/config.mjs`)

### Automatizácia (agenti, plánované úlohy)
Každá beží sama, mení len vlastnú vetvu a nikdy nezlučuje do `main`. Texty sa neprepisujú, len hlásia.
- [ ] Týždenne: `/ponytail:ponytail-audit` celého repa (len správa)
- [ ] Týždenne: SEO a živý web (`robots.txt`, `sitemap.xml`, presmerovanie `www`, meta, JSON-LD), len správa
- [ ] Mesačne: bezpečnostný audit (citlivé údaje, formuláre, závislosti, hlavičky), len správa
- [ ] Po audite: drobné isté opravy vo vlastnej vetve s riadkom v `changelog/`
- [ ] Najprv pridať Hallmark lint do `v3/test.mjs`, aby sa dal strážiť automaticky

### Až keď bude web hotový
- [ ] Ochrana údajov a cookies (12 mesiacov uchovávania, kontrola právnikom)

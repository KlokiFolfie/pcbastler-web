# Copy, SEO a CRO: celý web (SK, CZ, EN)

- Texty na stránke PC na mieru a v sekcii Servis prepísané (skilly copywriting, copy-editing, humanizer): konkrétnejšie vety, bez slov „prémiové“ a „kvalitné“ tam, kde nemali oporu, nové vety o tom, že povieme, keď sa oprava neoplatí.
- Všetky fakty z projektu ostali (3 roky záruky, 100+ počítačov, 10 rokov, diagnostika, delid).
- SEO: nové pole `meta` pre `<meta name="description">` stránky služby (~150 znakov); ak chýba, použije sa `lead` + `short` ako doteraz. `v3/build.mjs`.
- Test: `node v3/build.mjs`, `node v3/test.mjs` OK.
- Schema (skill schema): stránky služieb majú JSON-LD `Service` (provider = LocalBusiness z úvodu, areaServed SK a CZ) a `BreadcrumbList`, vo všetkých troch jazykoch. Len fakty, ktoré sú na stránke. `serviceData()` v `v3/build.mjs`.

## Celý web (skilly marketingskills: product-marketing, copywriting, copy-editing, seo-audit, cro, popups)
- `.agents/product-marketing.md`: kontext značky pre marketingové skilly (návrh, [NEED] doplní majiteľ).
- Texty: úvod (title, description, lead, „Opraviť, alebo kúpiť nové?“, „Termín podľa vás“), Siete, Chytrá domácnosť, 3D tlač, IT služby: krátke texty, výhody a kroky konkrétne namiesto všeobecných. Príbehy schválené majiteľom ostali. Formulár: „Odoslať správu“, úvodná veta s tým, že ponuka je zdarma. Podaj notebook ďalej: „Darovať notebook“.
- SEO: vlastné `title` (do 60 znakov) a `meta` pre každú službu, úvod s mestami (Bratislava, Senec / Praha).
- CRO: recenzie (Facebook, Google, citáty) aj na stránkach služieb pred formulárom (`reviewsSection(..., dark)`).
- Namiesto popupu: na mobile (do 40rem) spodný pruh Zavolajte / WhatsApp. Ukáže sa po úvode, schová sa pri formulári a pätičke, na stránke Kontakt nie je. Rešpektuje reduced motion, mimo obrazovky je `inert`.
- Hallmark lint: opravené 2 FAIL v CSS (gap 4px na `.burger`, `#000` v maske `.od`). Zostávajú FAIL len na 404 a presmerovacích stránkach bez CSS (boli aj predtým).
- Test: `node v3/build.mjs`, `node v3/test.mjs` OK, kontrola na mobile 390 px.

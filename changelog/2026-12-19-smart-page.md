# Chytrá domácnosť podľa upravených stránok (SK, CZ, EN)

Postup: impeccable (layout), unslop, hallmark (sloplint 0 FAIL), texty cez humanizer.

- Rovnaká štruktúra ako IT služby: príbeh → štyri karty → „Kedy sa nám ozvať" (6 situácií) → „Jeden systém namiesto piatich aplikácií" → „Čo sa dá pridať neskôr" (dve dosky a bublina) → jeden tmavý pás „Ako to prebieha" → recenzie → formulár s voľbou, čo zákazníka zaujíma.
- Zoznam „Pre koho" zrušený, jeho obsah (rodinný dom, byt a prenájom, prevádzky, hotové bývanie bezdrôtovo) je teraz v situáciách.
- Karty Kúrenie, Osvetlenie, Prehľad a Záhrada majú ikonu, ktorá sa pri zobrazení pohne (stúpa ortuť, rozsvietia sa lúče, rastú stĺpce, vyrastie klíčok), na hover ešte raz. Pri reduced motion stoja.
- Príbeh bez zmeny textu, pribudlo druhé zvýraznenie a vysvetlivka „bezdrôtovo".
- `build.mjs`: sekcie IT stránky (výber prevádzky, situácie, jeden dodávateľ, bezpečnosť, doplnky) sa vykreslia na každej stránke, ktorá má daný blok v `src/content`; ikony sú v `sectionIcons`. IT stránka sa tým nemení (rovnaké HTML).
- Úvod všetkých stránok služieb: plávajúce 3D objekty sa stratia skôr, než dôjdu k veľkému modelu alebo k textu, aj na mobile, kde CSS maska nepomôže. Nadpis sa medzi 60 a 80rem zmenšuje so stĺpcom, takže „domácnosť" sa na 1024 px už neláme uprostred slova.
- Kontrola: `node v3/test.mjs` OK, sloplint 0 FAIL na SK, CZ aj EN stránke.

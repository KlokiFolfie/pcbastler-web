# Siete: texty, ikony v kartách PC a Sietí, šípka hore (18. 12. 2026)

- Siete (SK, CZ, EN): odsek o správe prepísaný (sieť si zákazník spravuje sám z mobilu, na želanie dohľad a prístup na diaľku s jeho súhlasom). Odsek o Wi-Fi rozdelený na dva, stĺpce v úvodnom texte sú vyrovnané.
- Karta „Jeden systém“ doplnená na tri riadky ako ostatné. Tlačidlo „Navrhnúť mi sieť“ je „Chcem nezáväznú ponuku“ (CZ „Chci nezávaznou nabídku“, EN „Get a no-obligation quote“). Texty prešli cez humanizer a copy-editing.
- Karty na stránkach PC na mieru a Siete majú ikonu, ktorá sa pri zobrazení karty pohne (ventilátor sa otočí, ručička sa rozkmitá, uzly siete naskočia jeden po druhom, telefón zavibruje) a na hover sa pohne ešte raz. Len transform a opacity, pri `prefers-reduced-motion` stoja. Nové ikony v `lucide.mjs`.
- Tlačidlo späť hore na všetkých stránkach: po prvej obrazovke, v základe 45 % viditeľné, pri hoveri a focuse 100 %. Na mobile je nad lištou Zavolajte. Popisky `ui.top` v SK, CZ, EN.
- Kontrola: `node v3/test.mjs` OK, hallmark sloplint 0 FAIL (4 staré WARN v pätičke a pri `.btn`).

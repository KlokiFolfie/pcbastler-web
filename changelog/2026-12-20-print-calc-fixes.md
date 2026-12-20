# 3D tlač: oprava kalkulačky (jednotky, náhľad, farby, minimum 5 €)

- Odstránený ručný výber jednotiek. 3MF si jednotku číta zo súboru, STL a OBJ sa berú v mm. Ak sú rozmery nereálne (pod 3 mm alebo nad trojnásobok tlačovej plochy, `printCalc.hugeBy`), cena sa nezobrazí a ukáže sa vysvetlenie, namiesto obrovskej sumy.
- Náhľad modelu je teraz WebGL s hĺbkovým bufferom: už sa neseká a nechýbajú trojuholníky (stará verzia radila plochy a veľké modely preriedila na 40 000). Model sa dá otáčať myšou, prstom (vodorovne, zvislý posun ostáva stránke) aj šípkami, kým sa nedotknete, otáča sa pomaly sám. Pri `prefers-reduced-motion` sa sám neotáča.
- Minimálna cena 5 € (CZ 125 Kč, podľa kurzu 25 Kč/€).
- Nový výber farby: jednofarebná, dvojfarebná, viacfarebná (`printCalc.colors`, `colorSetup` v cenách webu). Viac farieb znamená výmeny filamentu: odpad (+30 % / +60 % hmotnosti), dlhší čas (+20 % / +40 %) a príplatok za prípravu (2 € / 4 €, CZ 50 / 100 Kč).
- Nové texty kalkulačky sú v `src/content/calc-more.mjs` a prepisujú rovnomenné kľúče z `calc`, aby sa nebili s prepisom textov.
- Bez WebGL sa náhľad nezobrazí, cena a rozmery fungujú ďalej.

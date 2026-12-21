# PC na mieru: viackrokový konfigurátor

- Nová sekcia „Poskladajte si zadanie pre počítač“ na stránke PC na mieru (SK, CZ, EN), medzi výhodami a tmavým pásom „Ako to prebieha“. Svetlá sekcia, rytmus pozadí ostáva.
- Päť krokov: účel, rozpočet, čo je dôležité, čo ešte treba (periférie + poznámka), zhrnutie. Najviac 5 volieb na krok, predvolene účel „Práca a domácnosť“ a rozpočet „Neviem, poraďte“. Ukazovateľ „Krok n z 5“ s tenkým pruhom, Späť a Ďalej s výškou 52 px, celé karty volieb sú klikateľné.
- Odpovede sú obyčajné radio a checkbox prvky, takže Späť nič nestratí. Zhrnutie sa zloží z odpovedí do textu, dá sa ho prepísať a tlačidlo „Vložiť do formulára“ ho pridá do poľa správy (hCaptcha a Web3Forms ostávajú vo formulári, nič sa neodosiela samo). Ak návštevník text upraví, pri návrate sa neprepíše.
- Rozpočtové pásma sú v `pcBudget` v `src/config.mjs` (EUR 700 / 1 200 / 2 000, CZK 18 000 / 30 000 / 50 000). Sú to voľby pre návštevníka, nie naše ceny. Texty sú v `src/content/pcfg.mjs`.
- Animácie do 180 ms (nový krok sa vsúva zo strany, kam idete, pruh rastie, vybraná karta poskočí), všetko vypnuté pri `prefers-reduced-motion`. Bez JavaScriptu sa sekcia skryje, ostane formulár.
- `node v3/test.mjs` hlási, ak konfigurátor nie je presne na dvoch stránkach PC na mieru v každej doméne.

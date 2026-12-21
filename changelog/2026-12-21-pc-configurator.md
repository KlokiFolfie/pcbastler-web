# PC na mieru: viackrokový konfigurátor

- Nová sekcia „Poskladajte si zadanie pre počítač“ na stránke PC na mieru (SK, CZ, EN), medzi výhodami a tmavým pásom „Ako to prebieha“. Svetlá sekcia, rytmus pozadí ostáva.
- Úvodný krok „Výber komponentov“: „Viem, čo chcem“ (zobrazí sa pole na vpísanie komponentov, preskočí účel a dôležité) alebo „Nechám si poradiť“ (predvolené, všetky kroky). Počet krokov v ukazovateli sa podľa cesty mení (5 alebo 6).
- Kroky: výber, účel, rozpočet (jazdec), čo je dôležité, čo ešte treba (periférie + poznámka), zhrnutie. Najviac 5 volieb na krok, predvolene účel „Práca a domácnosť“ a rozpočet „Neviem, poraďte“ (zaškrtnutý, pohyb jazdca ho zruší). Ukazovateľ „Krok n z 5“ s tenkým pruhom, Späť a Ďalej s výškou 52 px, celé karty volieb sú klikateľné.
- Odpovede sú obyčajné radio a checkbox prvky, takže Späť nič nestratí. Zhrnutie sa zloží z odpovedí do textu, dá sa ho prepísať a tlačidlo „Vložiť do formulára“ ho pridá do poľa správy (hCaptcha a Web3Forms ostávajú vo formulári, nič sa neodosiela samo). Ak návštevník text upraví, pri návrate sa neprepíše.
- Rozpočet je jazdec 500 až 5 000 € po 50 €, na konci „5 000 €+“, hodnota sa ukazuje naživo (CZ 12 000 až 120 000 Kč po 1 000 Kč). Nastavenie je v `pcBudget` v `src/config.mjs`, texty v `src/content/pcfg.mjs`. Je to voľba návštevníka, nie naša cena. Úchyt má 28 px a klikateľnú výšku 44 px.
- Animácie do 180 ms (nový krok sa vsúva zo strany, kam idete, pruh rastie, vybraná karta poskočí), všetko vypnuté pri `prefers-reduced-motion`. Bez JavaScriptu sa sekcia skryje, ostane formulár.
- `node v3/test.mjs` hlási, ak konfigurátor nie je presne na dvoch stránkach PC na mieru v každej doméne.
- Účel: Domácnosť, Hry, Foto/Video tvorba, Kancelária, Iné.
- Nový krok „Vzhľad“ (cesta „Nechám si poradiť“, medzi „Čo je dôležité“ a periférie): veľkosť skrinky miniITX / mATX, ATX, E-ATX (po výbere sa pod tlačidlami ukáže krátka vysvetlívka s porovnaním veľkosti, približné údaje), bočnica priehľadná / nepriehľadná, osvetlenie RGB / decentné LED / bez osvetlenia. Predvolené: ATX, nepriehľadná, decentné LED. Voľby idú aj do zhrnutia.

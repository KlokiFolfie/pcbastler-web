# 3D tlač: odhad ceny z 3D modelu

- Nová sekcia „Odhad ceny z 3D modelu“ na stránke 3D tlač (SK, CZ, EN), pod „Čo nám poslať“.
- Zákazník nahrá STL, 3MF alebo OBJ, vyberie materiál (PLA, PETG, ASA, TPU), pevnosť a počet kusov a uvidí rozmery, hmotnosť, čas tlače a orientačnú cenu ako rozpätie.
- Všetko beží v prehliadači (`v3/public/calc.js`), model sa nikam neodosiela ani neukladá. STEP sa v prehliadači nečíta, stránka poradí poslať ho e-mailom.
- „Poslať dopyt s týmto odhadom“ vloží čísla odhadu do správy vo formulári a zaškrtne „Mám 3D model“. Súbor sa neodosiela.
- Ceny sú zástupné (`printCalc` a `sites.*.print` v `src/config.mjs`), stránka ich označuje „Ukážkové ceny. Zatiaľ neplatia.“ kým je `draft: true`.
- `node v3/test.mjs` overuje výpočet objemu a ceny na kocke.

# 3D tlač: odhad ceny z 3D modelu

- Nová sekcia „Odhad ceny z 3D modelu“ na stránke 3D tlač (SK, CZ, EN), pod „Čo nám poslať“.
- Zákazník nahrá STL, 3MF alebo OBJ, vyberie materiál (PLA, PETG, ASA, TPU), pevnosť a počet kusov a uvidí rozmery, hmotnosť, čas tlače a orientačnú cenu ako rozpätie.
- Všetko beží v prehliadači (`v3/public/calc.js`), model sa nikam neodosiela ani neukladá. STEP sa v prehliadači nečíta, stránka poradí poslať ho e-mailom.
- „Poslať dopyt s týmto odhadom“ vloží čísla odhadu do správy vo formulári a zaškrtne „Mám 3D model“. Súbor sa neodosiela.
- Ceny sú zástupné (`printCalc` a `sites.*.print` v `src/config.mjs`), stránka ich označuje „Ukážkové ceny. Zatiaľ neplatia.“ kým je `draft: true`.
- `node v3/test.mjs` overuje výpočet objemu a ceny na kocke.
- Návrh cien podľa filamentov Bambu Lab (EU e-shop, 12/2026): PLA 0,06, PETG 0,07, ASA 0,09, TPU 0,10 €/g, 1,5 €/h, príprava 3 €, minimum 10 €, zľava 10 % od 10 ks a 15 % od 50 ks; CZ prepočet cca 25 Kč/€. Stále s označením „Ukážkové ceny“, čaká na potvrdenie.
- Prepínač s DPH / bez DPH na .sk (23 %, ceny v configu sú bez DPH, predvolene s DPH). Na .cz prepínač nie je, cena je konečná s poznámkou „nejsme plátci DPH“ (`sites.*.vat`).
- Kontrola rozmeru podľa tlačiarní Bambu Lab: A1 mini 180³ (aktívna), P2S 256³ a A2L 330 × 320 × 325 mm (zapnúť `active`, keď pribudnú).
- Namiesto pevnosti výber kvality Rýchla / Štandardná / Jemná (vrstvy cca 0,28 / 0,2 / 0,12 mm) ako násobič ceny a času 0,85× / 1× / 1,6× (`printCalc.quality`), pod voľbou krátky popis.
- Materiál „Iný“: zákazník napíše aký, cena sa nevyráta, ukáže sa výzva na dopyt a materiál ide do správy.
- Review (ponytail): súbor sa dá pustiť na celú dosku aj po nahratí modelu. Impeccable: fokus pri výbere jednotiek a poli materiálu, čísla s rovnakou šírkou.

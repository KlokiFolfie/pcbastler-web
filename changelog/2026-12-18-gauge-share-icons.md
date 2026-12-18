# Siete: ikony Výkon a Dá sa rozšíriť (18. 12. 2026)

- Výkon: ručička mala zlý otočný bod (`transform-box: fill-box` posúval stred otáčania), preto sa kývala divne. Teraz je pivot v strede číselníka a ručička sa otočí ako pri štarte tachometra v aute: od spodného dorazu cez maximum späť do pokoja.
- Dá sa rozšíriť: ikona zdieľania so sieťou uzlov (`share-nodes` v `lucide.mjs`) namiesto plusu. Pri zobrazení sa zmenší a pribudnú štyri ďalšie uzly, jeden po druhom. Čiary zmenšenej časti majú rovnakú hrúbku ako nové. Bez animácie (reduced motion) ostane obyčajná ikona zdieľania.
- Kontrola: `node v3/test.mjs` OK.

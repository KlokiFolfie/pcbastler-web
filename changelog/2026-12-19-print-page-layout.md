# 3D tlač: rovnaká štruktúra ako IT služby a Siete

Podľa `/impeccable layout`, texty cez humanizer, kontrola unslop a Hallmark lint (0 FAIL). SK, CZ, EN.

- Karty pod príbehom majú ikony ako na ostatných stránkach. Štvrtá karta „Podľa podkladov" je teraz „Diely na von" (podklady majú vlastnú sekciu nižšie, aby sa téma neopakovala).
- Nová sekcia „Kedy sa nám ozvať": šesť situácií v mriežke 3 × 2 ako na IT stránke.
- Nová sekcia „Čo nám poslať a z čoho tlačíme": dve dosky (Podklady, Materiály PLA, PETG, ASA, TPU) ako „Digitálne panely a zvuk" na IT stránke.
- „Ako to prebieha" ostáva so štyrmi krokmi, prvý krok spomína posúdenie, či sa tlač oplatí.
- Vo formulári chipy „Čo potrebujete" (náhradný diel, držiak, prototyp, diel na von, mám / potrebujem model).
- Nové vysvetlivky: posuvné meradlo, 3D model (presunutá do Podkladov).
- Podľa majiteľa: tlačíme od 1 kusu (v úvode aj ako situácia), okrem PLA, PETG, ASA a TPU aj exotickejšie materiály na požiadanie. Bez sľubov, ktoré nepotvrdil (cena vopred, dolaďovanie) a bez tvrdení o elektrike (kryty na zdroje, záhradné svetlá).
- Úvod: plávajúce objekty pri veľkom modeli rieši už zmena Chytrej domácnosti (PR 8), táto vetva ju preberá.
- `build.mjs`: 3D tlač používa spoločné sekcie z PR 8 (situácie a dosky cez blok `more`), v doskách môže mať vysvetlivku aj názov riadku. Do `lucide.mjs` pribudli ikony puzzle, box, package, ruler-dimension-line, layers, file-box, sun.
- Príbeh ostal bez zmeny (schválený).

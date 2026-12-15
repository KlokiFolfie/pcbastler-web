# PC Bastler web, changelog

Verzie sú podverzie jednej vetvy, úpravy sa robia priamo v týchto priečinkoch (bez zipov).
Zdroje: `src/` (obsah, ikony), `v3/` (aktuálny build), `dist-v3/` (hotový web). Build: `node v3/build.mjs` z koreňa projektu.

## v3.3.1 (2026-12-06)
- Formulár na pcbastler.sk odosiela cez Web3Forms (kľúč pre info@pcbastler.sk v src/config.mjs). pcbastler.cz zatiaľ ostáva na mailto.
- hCaptcha cez Web3Forms (bezplatný zdieľaný kľúč) vo formulári, keď je nastavený formKey: widget v jazyku stránky, bez potvrdenia sa správa neodošle (chyba pri widgete), po odoslaní sa overenie obnoví. Ochrana údajov (SK, CZ, EN) spomína hCaptcha. V nastaveniach formulára na app.web3forms.com treba zapnúť hCaptcha.

## v3.3 (2026-12-05)
- Pätička: údaje o prevádzkovateľovi v tabuľke (firma, sídlo, IČO, DIČ, IČ DPH), riadok o zápise v registri pod ňou.
- Hodnotenia: dve kartičky s logom, skóre a šípkou (Facebook 100 %, Google 5,0 s hviezdami), celá kartička je odkaz.
- Pobočky: odkaz na mapu pri každej adrese; na stránke Kontakt aj sídlo, názov firmy, IČO, DIČ a IČ DPH (CZ údaje sa zobrazia po doplnení v src/config.mjs).
- Sľuby zjemnené (cena, termín, odpoveď): žiadne tvrdenie, ktoré by sa nedalo vždy splniť.
- Formulár odosiela cez Web3Forms bez opustenia stránky (kľúč v src/config.mjs, formKey), po odoslaní ukáže poďakovanie alebo chybu; bez kľúča ostáva mailto.
- Stránka Ochrana údajov (SK, CZ, EN) a odkaz v pätičke a pri formulári; údaje o Temptec, s.r.o. z registra v pätičke.
- Recenzie späť na webe (pred kontaktom) so súhrnom z Facebooku (100 %, 40) a Googlu (5,0, 13).
- Vyhľadávače a AI: JSON-LD (LocalBusiness, WebSite), og:image a karta na zdieľanie, llms.txt, sitemap s jazykovými variantmi.
- Revízia obsahu (Krug, Jobs, Lean UX): podnadpis v úvode hovorí, pre koho a kde; „Férovo a otvorene“ má prvý bod „Cenu poznáte vopred“ (neoverené „Stovky klientov“ preč); charita presunutá pod „Kde pôsobíme“; na domovskej stránke tabuľky ukazujú len adresy (telefón a e-mail ostali v kontakte a pätičke); „Povedali o nás“ vypnuté, kým nepríde skutočné hodnotenie (SHOW_REVIEWS v build.mjs).
- Formulár: chyby vedľa poľa v jazyku stránky, fokus na prvé chybné pole; meranie: data-evt na hlavných akciách, volá Plausible, ak ho majiteľ pridá.
- Použiteľnosť (revízia podľa Refactoring UI, Web Typography, UX Heuristics, HIG): všetky klikacie prvky aspoň 44 px (menu, vlajky, textové odkazy, bodky, prepínač pohybu, telefóny v pätičke, voľby formulára), drobný text aspoň 14 px, hlavička sa zmestí aj na 320 px.
- Animácie podľa pravidiel projektu: tlačidlá a voľby sa pri stlačení zmáčknu (squash) a odskočia s presahom, odpoveď v „S čím vám pomôžeme“ vplýva po krátkom oblúku a ikona dobieha, šípka v úvode sa najprv nadvihne a potom klesne, vlajky sa zdvihnú; všetko do 280 ms, len transform a opacity, pri „znížený pohyb“ vypnuté. Navigácia sa zámerne nehýbe. Väčšie klikacie plochy pri šípke a vlajkách.
- Úvod: nižší, aby bolo vidno len okraj ďalšej sekcie (nadpis začína okolo 90 % výšky obrazovky); pribudlo tlačidlo so šípkou, ktoré plynulo posunie na „S čím vám pomôžeme“.
- Pozadie celého webu má tón sekcie „S čím vám pomôžeme“ (paper-2); karty, polia formulára a okolité štáty na mape ostávajú svetlejšie.
- Mapa: okolité štáty (PL, DE, AT, HU, UA, Natural Earth) bez popisov, jemne miznú k okraju; Česko a Slovensko sú o odtieň tmavšie.
- Hlavička a pätička sú tmavé ako panel v úvode (opravuje svetlú verziu z tohto sub-buildu).
- Férovo a otvorene: nový nadpis, prerozložené riadky (ikona + tesný nadpis a text).
- Kde pôsobíme: väčšia mapa (6/10 šírky), úzke tabuľky pod sebou.
- Napíšte nám: kompaktný formulár (dvojice polí, voľba a tlačidlo v jednom riadku).
- Hlavička: bez telefónu; vpravo dve vlajky: druhá krajina (presmeruje na druhú doménu) a Anglicky (len preklad v /en/ na tej istej doméne).
- „Chcem pomôcť“ sa otvára v novej karte.
- Hlavička a pätička zjednotené: pätička je svetlá, rovnaký podklad, linka a typografia odkazov ako hlavička.
- Kde pôsobíme: kratšia sekcia, tabuľky vymenené (Česko, Slovensko), mapa väčšia; po nabehnutí kurzora sa krajina (alebo jej tabuľka) jemne rozsvieti do farieb webu.
- Povedali o nás: svetlá sekcia v štýle ostatných, presunutá tesne nad pätičku.
- Férovo a vopred: tretia vlastnosť o čase („Váš čas je dôležitý“, SK/CZ/EN).
- Napíšte nám: menšia sekcia (menej odsadenia, kratšie pole správy).
- Podaj notebook ďalej: rozsvietená dlaždica sa pomaly a jemne nadýchne (mäkký okraj), kým je v nej notebook.
- Mapa: bez vodiacich čiar, výrazne menšie popisky miest (jednotná veľkosť), o niečo menšie štítky pobočiek.
- Mapa podľa kartografických zásad (jednotné popisky, vodiace čiary pri blízkych bodoch): názvy krajín vycentrované na ťažisko štátu, popisky miest menšie, Bratislava a Hrubá Borša s vodiacimi čiarami.
- Mapa: menšie popisky, Bratislava s vodiacou čiarou pod Hrubou Boršou, štítok Hrubej Borše s čiarou k bodke.
- Podaj notebook ďalej: nový popis (spoločný neziskový projekt, notebook namiesto recyklácie pre tých, čo ho potrebujú, opravu zabezpečíme).
- Podaj notebook ďalej: zvýraznenie dlaždíc červená, zelená, žltá, ružová.
- Copywriting SK/CZ/EN: 3-ročná záruka na prvom mieste pri PC, menej strojové texty, preč výkričníky a zabezpečenie z chytrej domácnosti (nahradené prehľadom spotreby), opravené preklepy.
- ASCII scény: kreslia sa nad panelom, v dolnej časti sú celé, len zakryté panelom; hrubšia čiara, výraznejšie farby, jemnejšie na mobile.
- Podaj notebook ďalej: notebook vojde pod dlaždicu, tá sa rozsvieti, po ~1 s vyjde von a presunie sa na ďalšiu (12 s cyklus).
- Mapa: názvy miest sú vo vnútri štátov (Hrubá Borša nad bodkou, Ostrava a Košice vľavo, Slovensko presunuté).
- Podaj notebook ďalej: opravené, notebook ide nad dlaždicami, ikony sa už nezrážajú; opravená dlaždica ikon (bola poškodená pravidlom v CSS).
- Mapa: bodka "Hrubá Borša", šedé mestá (SK: Bratislava, Košice, Žilina; CZ: Brno, Ostrava), lepšie popisy.
- ASCII pozadie sa mení podľa služby (ventilátor, Wi-Fi, server a cloud, dom, 3D tlačiareň).
- Apple: už nie "špecialita", len "opravujeme aj Apple".
- Úvod: nový nadpis "IT od počítača až po chytrý dom."; pauza je v rohu panelu s animáciou; riadky popisu bližšie k sebe; druhý riadok má viac príkladov (prémiové Ubiquiti, budget TP-Link, technika, videokonferencie).
- ASCII pozadie z tvarov: točiaci sa ventilátor a pulzujúci Wi-Fi signál (pauza ho zastaví).
- Jednotné ikony: jedna dlaždica 48 px a Lucide 24 px všade; päta prerobená (bez veľkého textu, ikony sociálnych sietí z Simple Icons).
- Nová sekcia "Kde pôsobíme": mapa SK a CZ s bodkami Bratislava/Senec a Praha, adresy, poznámka že ide o návštevy po dohode; CZ adresa Ametystová 166/3, 153 00 Praha 16.
- Texty služieb prepísané (IT služby, Siete), nové príklady.
- Referencie: pevná výška, text sa nehýbe ani neposúva stránku.
- Odkazy ako "Napíšte nám" sa na sekciu plynule rolujú.
- Formulár: povinný je telefón alebo e-mail podľa zvolenej voľby.

## v3.2 (2026-12-05)
- Podaj notebook ďalej: štyri zastávky Nevyhadzuj, Daruj, Opravíme, Pomôžeme; tlačidlo vedie na https://sprt.sk/podaj-notebook-dalej/.
- Referencie: plynulé prelínanie (fade) medzi citátmi, starý text sa vymaže až po zmiznutí.
- Podaj notebook ďalej: nová animácia, motto Nevyhadzuj, Opravuj, Daruj ako tri zastávky; notebook putuje medzi nimi a každá zastávka sa rozsvieti. Pri pauze dobehne slučku a zastaví sa.
- Referencie: vycentrované, bez čísel, výber bodkami (rovnaké bodky aj v termináli služieb).
- Ikony zo sady Lucide (`v3/lucide.mjs`, licencia ISC), jedna hrúbka 1,5 všade, namiesto vlastného kreslenia.
- Odstránený starý kód rúk a číselných tlačidiel zo styles.css a motion.js.

## v3.1 (2026-12-05), upratané
- Priečinok Web upratany: ostáva src, v3, dist-v3 (v1 a v2 sú preč, stará zložka public s fotkami tiež). 404 obrázok je teraz v v3/public/img. Skript `upratat.bat` zmaže staré súbory.

## v3.1 (2026-12-05)
- Podaj notebook ďalej: nová animácia, dve ruky s prstami si podávajú notebook; tlačidlo "Chcem pomôcť".
- Referencie: zobrazuje sa jedna, píše sa, autor sa ukáže po dopísaní, potom prelínanie na ďalšiu (tlačidlá 1 až 5).
- Úvod: bez cien; druhý riadok v termináli (Enter) s prednosťou služby, žltou; prednosť aj na stránke služby.
- Pauza: ikona v rohu; dopíše riadok, služby sa neprepínajú, kurzor bliká ďalej.
- Nové ikony služieb a "Prečo my" (jeden štýl: hrúbka 1,5, ostré rohy, vyplnený štvorček).
- Opravený zdvojený blok v styles.css.

## v3.0 (2026-12-05)
- Hallmark redesign (téma Cobalt, žltý akcent): úvod ako písaný terminál, päť služieb (Servis zlúčený do PC na mieru a servis, nové IT služby), kompaktné referencie a Podaj notebook ďalej.
- /servis/ presmeruje na PC na mieru a servis.

## v2 (2026-12-05)
- Hallmark rebuild (téma Formwork), pôdorys domu ako úvod. Nahradené v3.

## v1 (2026-12-04)
- Prvý build po zmene značky na PC Bastler: 3D modely, výber problému, odhad ceny.

## Čaká na údaje
- Odkaz na Podaj notebook ďalej (`charityUrl` v src/config.mjs), potvrdiť text IT služieb a pcbastler.cz, CZ firma a ceny, IČO/DIČ, backend formulára, súbory písiem, GDPR.

// All SK texts. The only place to edit them.
// TODO-confirm with the owner: the IT services wording is a proposal, not taken from the old site.
export default {
  htmlLang: 'sk',
  slugs: {
    home: '',
    pc: 'pc-na-mieru',
    net: 'siete',
    smart: 'chytra-domacnost',
    repair: 'servis',
    print: '3d-tlac',
    contact: 'kontakt',
    privacy: 'ochrana-udajov',
    it: 'it-sluzby',
  },
  ui: {
    reviews: 'Povedali o nás',
    translated: { cs: 'preložené z češtiny', en: 'preložené z angličtiny' },
    notFound: ['Stránka sa nenašla', 'Táto stránka asi išla na recykláciu. Skúste to od začiatku.', 'Späť domov'],
    motion: ['Zastaviť pohyb', 'Spustiť pohyb'],
    call: 'Zavolajte',
    top: 'Späť hore',
    pick: {
      title: 'S čím vám pomôžeme?',
      more: 'Viac o službe',
      problems: [
        ['Počítač je pomalý alebo hlučný', 'pc'],
        ['Chcem nový počítač', 'pc'],
        ['Wi-Fi nedosiahne všade', 'net'],
        ['Prasknutý displej alebo konektor', 'pc'],
        ['Chcem nižšie účty za kúrenie', 'smart'],
        ['Zlomil sa plastový diel', 'print'],
      ],
    },
    charity: {
      title: 'Podaj notebook ďalej',
      text: 'Neziskový projekt, ktorý sme pomohli založiť. Starý notebook nemusí ísť na recykláciu: ak treba, opravíme ho, pripravíme a dostane ho niekto, kto ho potrebuje.',
      cta: 'Darovať notebook',
      flow: ['Nevyhadzuj', 'Daruj', 'Opravíme', 'Pomôžeme'],
    },
    menu: 'Menu',
    services: 'Služby',
    contact: 'Kontakt',
    write: 'Napíšte nám',
    whatsapp: 'WhatsApp',
    country: { sk: 'Slovensko', cz: 'Česko' },
    langName: 'Slovenčina',
    form: {
      title: 'Napíšte nám',
      lead: 'Stačí pár viet o tom, s čím potrebujete pomôcť. Ozveme sa čo najskôr. Ponuka je nezáväzná a nič za ňu neplatíte.',
      name: 'Meno',
      company: 'Firma (nepovinné)',
      phone: 'Telefón',
      email: 'E-mail',
      message: 'S čím potrebujete pomôcť?',
      prefer: 'Ako vás máme kontaktovať?',
      callMe: 'Zavolajte mi',
      writeMe: 'Napíšte mi',
      send: 'Odoslať správu',
      note: 'Údaje použijeme len na vybavenie vašej žiadosti.',
      privacy: 'Ochrana údajov',
      ok: 'Ďakujeme, správu sme dostali. Ozveme sa vám čo najskôr.',
      fail: 'Správu sa nepodarilo odoslať. Skúste to ešte raz alebo nám zavolajte.',
    },
    prices: {
      diag: 'Diagnostika',
      diagNote: 'platíte len ak opravu odmietnete',
    },
    footer: {
      company: 'Prevádzkovateľ',
      social: 'Sledujte nás',
      privacy: 'Ochrana údajov',
      visits: 'Nejde o pobočky so stálou otváracou dobou. Návštevu si vopred dohodnite telefonicky alebo e-mailom.',
    },
    area: {
      title: 'Kde pôsobíme',
      lead: 'Máme zázemie pri Senci a v Prahe. Pracujeme po celom Slovensku a Česku, podľa potreby aj v zahraničí.',
      places: ['Bratislava, Senec', 'Praha'],
      visits: 'Nejde o pobočky so stálou otváracou dobou. Návštevu si vopred dohodnite telefonicky alebo e-mailom.',
    },
  },
  home: {
    title: 'PC Bastler: PC na mieru, servis a Wi-Fi | Bratislava, Senec',
    description: 'PC na mieru s 3-ročnou zárukou, opravy, Wi-Fi a siete, IT pre malé firmy, chytrá domácnosť a 3D tlač. Bratislava, Senec, Praha a okolie.',
    h1: 'IT od počítača až po chytrý dom',
    lead: 'Počítače, Wi-Fi, firemné IT a chytrá domácnosť pre domácnosti aj malé firmy na Slovensku a v Česku. Techniku dodáme, nastavíme a staráme sa o ňu aj potom.',
    servicesTitle: 'Čo robíme',
    time: ['Termín podľa vás', 'Kedy prídeme alebo kedy si počítač prevezmete, dohodneme spolu. Snažíme sa, aby ste nečakali zbytočne dlho.'],
    why: [
      [
        'Bez prekvapení pri cene',
        'Pred prácou vám povieme, koľko to zhruba bude stáť. Ak sa to zmení, dáme vám vedieť skôr, než budeme pokračovať.',
      ],
      [
        'Poriadna práca',
        'Káble vedieme poriadne, každú zostavu [[záťažovo testujeme|Program vyťaží procesor, grafiku aj pamäte naplno a dlhšie, než ich vyťažíte vy. Slabý diel sa tak prezradí hneď u nás.]]. Robíme to tak, ako by sme to chceli doma.',
      ],
      ['Opraviť, alebo kúpiť nové?', 'Povieme vám to na rovinu. Ak stačí oprava, nepredáme vám nič nové.'],
    ],
  },
  services: {
    pc: {
      name: "PC na mieru a servis",
      short: "Počítač zložený na vašu prácu alebo hry, s 3-ročnou zárukou. Keď sa niečo pokazí, opravíme to u nás.",
      title: "PC na mieru s 3-ročnou zárukou a servis | PC Bastler",
      meta: "PC na mieru s 3-ročnou zárukou, upgrady a opravy počítačov, notebookov a mobilov. Zložíme a niekoľko hodín testujeme. Slovensko a Česko.",
      lead: "Povedzte nám, čo od nového počítača očakávate. Navrhneme ho z kvalitných a spoľahlivých komponentov, zložíme ho a niekoľko hodín ho zaťažujeme v náročných testoch. A pretože si za svojou prácou stojíme, na komponenty aj prácu dostanete 3-ročnú záruku. Pokazený počítač, notebook alebo mobil opravíme tiež.",
      cta: "Navrhnúť mi PC",
      repairLink: "Potrebujem opravu",
      features: [
        ["Diely, ktoré k sebe patria", "Herný počítač potrebuje iné diely než kancelársky. Vyberáme ich tak, aby sa k sebe hodili a aby ste nekúpili výkon, ktorý nevyužijete."],
        ["3 roky záruka", "Na každý nový počítač od nás. Za svojou prácou si stojíme. Ak sa niečo pokazí, viete, komu zavolať."],
        ["Tichý chod", "Dobré chladenie znamená nižšie teploty aj menší hluk. Počítač nemusí pri práci hučať."],
        ["Test v záťaži", "Pred odovzdaním beží zostava niekoľko hodín pod záťažou. Chybu radšej nájdeme my."],
      ],
      stepsTitle: "Ako to prebieha",
      steps: [
        ["Konzultácia", "Poviete nám, na čo počítač budete používať a koľko chcete minúť. My navrhneme zostavu s cenou a upravujeme ju, kým vám nesadne."],
        ["Montáž", "S vaším súhlasom objednáme diely, skontrolujeme ich a poskladáme. Na procesor ide kvalitná [[teplovodivá pasta|Tenká vrstva medzi procesorom a chladičom. Vyplní drobné nerovnosti kovu, aby teplo prechádzalo do chladiča rýchlejšie.]]. Káble uložíme tak, aby vyzerali dobre a nebránili prúdeniu vzduchu."],
        ["Nastavenie", "Aktualizujeme a nastavíme BIOS, potom nainštalujeme systém, [[ovládače|Malé programy, cez ktoré systém riadi grafiku, zvuk či sieť. Aktuálne ovládače znamenajú menej chýb a vyšší výkon.]] a aktualizácie."],
        ["Programy", "Ak chcete, pridáme prehliadač, Office, hry alebo iný softvér, aby ste po zapnutí mohli hneď začať."],
        ["Záťažový test", "Hotový počítač niekoľko hodín zaťažujeme viac, než ho zaťažíte vy. Ak sa niekde skrýva chyba, nech sa ukáže u nás."],
        ["Odovzdanie", "Otestovaný počítač si prevezmete osobne aj s ukážkou, alebo ho zabalíme a pošleme kuriérom."],
      ],
      rot: "navrhneme, zložíme, opravíme",
      perk: "herné aj pracovné PC, 3-ročná záruka na nové, upgrady a opravy",
      mark: ["aby sa prípadný problém ukázal u nás, nie u vás", "viac než sto hotových počítačov", "zvyšok navrhneme"],
      stats: {"built":"hotových počítačov","warranty":"Záruka","years":"roky","sr":"100+ hotových počítačov. Záruka 3 roky na nové zostavy."},
      // [word with the bubble, rest of the sentence, bubble text]
      delid: ["Delid","procesora ponúkame tým najnáročnejším. Upravený procesor sa lepšie chladí, takže drží vyšší výkon dlhšie. Na samotný delid sa záruka nevzťahuje.","Delid je zloženie kovového krytu procesora a výmena materiálu pod ním. Teplo potom lepšie prechádza do chladiča."],
      story: [
        "Nový počítač začíname jednou otázkou: čo na ňom budete robiť? Hrať, pracovať, učiť sa, viesť firmu?",
        "Podľa odpovede zostavu navrhneme, poskladáme, nastavíme a niekoľko hodín testujeme [[v záťaži|Program vyťaží procesor, grafiku aj pamäte naplno a dlhšie, než ich vyťažíte vy. Slabý diel sa tak prezradí hneď u nás.]], aby sa prípadný problém ukázal u nás, nie u vás. Na nový počítač dostanete tri roky záruky.",
        "Počítačom sa venujeme desať rokov. Začalo to ako koníček a dnes máme za sebou viac než sto hotových počítačov.",
        "Čo je [[BIOS|Základný program počítača, ktorý sa spustí ešte pred systémom. Rozhoduje napríklad o tom, ako rýchlo bežia pamäte a z čoho sa počítač spúšťa.]], vedieť nemusíte, od toho tu sme my. Napíšte, na čo počítač potrebujete, a zvyšok navrhneme. Ponuka je nezáväzná.",
        "Ak si to želáte, urobíme aj kabeláž na mieru: [[opletené káble|Každá žila má textilný obal. Kábel sa pekne ohýba, drží tvar a v skrinke vyzerá upravene.]] v dĺžkach a farbách podľa vášho výberu. Používame kvalitné materiály od nemeckého výrobcu.",
      ],
    },
    net: {
      name: 'Siete a Wi-Fi',
      short: 'Wi-Fi, ktorá dosiahne do každej izby, kancelárie aj na terasu. Ubiquiti, TP-Link a v špeciálnych prípadoch MikroTik.',
      title: 'Wi-Fi a siete pre domácnosti a firmy | PC Bastler',
      meta: 'Wi-Fi a káblové siete pre domácnosti, firmy, penzióny a reštaurácie. Ubiquiti UniFi a TP-Link Omada, montáž, nastavenie a správa na diaľku.',
      lead: 'Wi-Fi a káblová sieť pre domácnosti, firmy, prevádzky aj rekreačné objekty, od jedného bytu po penzión s terasou.',
      cta: 'Chcem nezáväznú ponuku',
      features: [
        ['Jeden systém', 'Wi-Fi aj káblovú sieť vidíte a spravujete v jednej aplikácii. Aj prístupové body a pripojené zariadenia máte pokope.'],
        ['Výkon', 'Rýchla Wi-Fi podľa aktuálnych [[štandardov|Wi-Fi sa vyvíja po generáciách (Wi-Fi 6, 6E, 7). Novšia generácia zvládne viac zariadení naraz.]], aj tam, kde sa dnes signál stráca.'],
        ['Dá sa rozšíriť', 'Pribudne izba, kancelária alebo altánok? Ďalší [[prístupový bod|Zariadenie, ktoré vysiela Wi-Fi. Väčší byt alebo penzión ich potrebuje viac, aby signál dosiahol všade.]] pridáme bez prerábania celej siete.'],
        ['Správa na diaľku', 'Na sieť sa pozriete z mobilu. S vaším súhlasom ju vieme opraviť aj my, bez cesty na miesto.'],
      ],
      listTitle: 'Značky, s ktorými pracujeme',
      brandNote: 'Ubiquiti® a UniFi® sú ochranné známky spoločnosti Ubiquiti Inc. v USA a iných krajinách. Ostatné značky patria ich vlastníkom.',
      brands: [
        ['ubiquiti', 'Ubiquiti', 'Najmodernejšie riešenia pre náročných. Používame rad UniFi.'],
        ['tplink', 'TP-Link', 'Veľa výkonu za rozumné peniaze: rad Omada aj domáce Deco.'],
        ['mikrotik', 'MikroTik', 'Pre špeciálne prípady, keď sieť potrebuje podrobné nastavenie.'],
        ['teltonika', 'Teltonika', 'Priemyselné 4G/5G routery pre miesta, kde nie je internet cez kábel.'],
      ],
      stepsTitle: 'Ako to prebieha',
      steps: [
        ['Napíšete nám', 'Opíšete priestor, čo v ňom má byť pripojené a čo dnes nefunguje. Pomôže pôdorys alebo pár fotiek. Ozveme sa a dohodneme ďalší krok.'],
        ['Obhliadka', 'Pozrieme si steny, poschodia, vonkajšie časti, prípojku internetu a existujúce káble. V okolí Prahy, Bratislavy a Senca je obhliadka zadarmo, inde po dohode.'],
        ['Návrh a ponuka', 'Navrhneme, kde bude Wi-Fi, ktoré káble treba a akú techniku použiť. Cenu odsúhlasíte vopred.'],
        ['Kabeláž a montáž', 'Natiahneme káble a osadíme techniku. Vy zabezpečíte prístup do miestností a vopred poviete, kam sa nesmie vŕtať a kedy by práca rušila prevádzku.'],
        ['Nastavenie a skúška', 'Nastavíme sieť a heslá a pripojíme vaše zariadenia. Potom spolu overíme signál na miestach, ktoré ste ukázali.'],
        ['Odovzdanie a zaškolenie', 'Dostanete prístupové údaje a samozrejme vás zaškolíme. Po dohode sieť [[pasívne monitorujeme|Sieť nám sama hlási výpadky a problémy. Nič v nej nemeníme, len vidíme, keď sa niečo deje, a ozveme sa.]] alebo si necháme [[vzdialený prístup|Pripojenie k vašej sieti cez internet, len s vaším súhlasom. Nastavenie tak opravíme bez cesty na miesto.]], aby sme prípadný problém vyriešili rýchlejšie.'],
      ],
      perk: 'Ubiquiti, TP-Link aj MikroTik, kabeláž a správa na diaľku',
      rot: 'navrhneme, nastavíme, pripojíme',
      mark: ['Začíname pri vašom priestore, nie pri katalógu', 'Sieť si môžete spravovať sami z mobilu', 'bezpečne dostanete odkiaľkoľvek', 'ponuka je nezáväzná'],
      story: [
        'Piatok večer, plná reštaurácia, a objednávky sa prestanú odosielať. V penzióne nejde hosťovi na izbe Wi-Fi. Doma sa uprostred videohovoru stratí obraz.',
        'Na sieti stojí viac, než si bežne všimnete. Robíme ju pre malé firmy, ambulancie, reštaurácie, penzióny a menšie hotely bez vlastného IT človeka, pre domácnosti aj pre majiteľov apartmánov, chát a chalúp.',
        'Začíname pri vašom priestore, nie pri katalógu: kde sa pracuje, kde sedia hostia, kde doma pozeráte televíziu a kde sa signál stráca. Až potom vyberáme techniku.',
        'Wi-Fi rozmiestnime tak, aby bola tam, kde ju potrebujete, aj v spálni, v pracovni či na terase.',
        'Hosťom spravíme [[vlastnú sieť|Samostatná Wi-Fi pre hostí. Dostanú sa cez ňu na internet, ale nie k vašim počítačom, tlačiarni či súborom.]], aby mali pohodlie a nedostali sa k vašim zariadeniam. A samozrejme nastavíme [[VPN|Zabezpečený tunel cez internet do vašej siete. Zvonku sa k nej pripojíte, akoby ste sedeli doma.]], takže sa domov či do firmy bezpečne dostanete odkiaľkoľvek.',
        'Sieť si môžete spravovať sami z mobilu. Ak chcete, dohliadneme na ňu aj my. S vaším súhlasom sa k nej vieme pripojiť na diaľku a časť problémov vyriešiť bez návštevy, čo sa hodí najmä pri chate alebo apartmáne, kam nechcete cestovať pre každú drobnosť.',
        'Napíšte nám, aký máte priestor a kde to padá. Ozveme sa čo najskôr, ponuka je nezáväzná.',
      ],
      starlink: {
        title: 'Keď kábel ani mobilný signál nestačí: Starlink',
        lead: 'Starlink je internet zo satelitov na nízkej obežnej dráhe. Funguje všade, kde má anténa výhľad na oblohu, aj v údolí bez optiky a bez slušného signálu operátorov. Vieme ho vybrať, namontovať a napojiť na vašu sieť.',
        cards: [
          ['Domácnosť a chata', 'Rezidenčný plán s neobmedzenými dátami pre dom, chalupu či apartmán tam, kde sa internet inak nedá. Typická odozva je okolo 25 až 50 ms, na videohovory, streamovanie aj prácu z domu to stačí. Dostupnosť plánov závisí od adresy.'],
          ['Firma a prevádzka', 'Penzión, ambulancia, stavba alebo farma, ktoré nemajú rozumné pripojenie, alebo firma, ktorá chce záložnú linku. Starlink zapojíme do siete vedľa hlavného pripojenia, aby sa pri výpadku prepol sám. Pre firmy existujú aj osobitné plány s prednostným prístupom do siete, výber a cenu určíme podľa vašej adresy.'],
          ['Roaming na cesty', 'Menšia anténa Mini do karavanu, na loď, na stavbu či na akciu, ktorú si zbalíte do batohu. Roam má dátový limit a pravidlá pre pohyb a zahraničie, preto spolu vopred prejdeme, čo budete potrebovať.'],
        ],
        bestTitle: 'Kde sa Starlink najviac oplatí',
        best: [
          'Chata, chalupa alebo apartmán v horách mimo optiky, napríklad v oblastiach s riedkym pokrytím na Orave, v Tatrách, na Šumave či v Krkonošiach.',
          'Rodinný dom na okraji obce, kam sa optika ani rozumný signál 4G/5G nedostanú.',
          'Penzión a horská chata, kde hostia čakajú Wi-Fi bez výpadkov.',
          'Záloha pre firmu, ambulanciu či reštauráciu: pokladňa a rezervácie bežia, aj keď vypadne hlavná linka.',
          'Stavenisko, farma a akcie, kde internet dočasne potrebujete na pár týždňov.',
        ],
        note: 'Anténa potrebuje voľný výhľad na oblohu, preto pred objednávkou skontrolujeme strechu, fasádu alebo stožiar a okolité stromy. Zimu, dážď a sneh anténa zvláda, krátke výpadky pri silnom počasí sa dajú čakať. Presné plány a ceny pre vašu adresu zistíme v ponuke, menia sa podľa lokality aj času.',
      },
    },
    smart: {
      name: 'Chytrá domácnosť',
      short: 'Kúrenie, svetlá a záhrada, ktoré sa riadia samy. Nekúrite do prázdneho bytu a večer nechodíte po izbách zhasínať.',
      title: 'Chytrá domácnosť: kúrenie, svetlá, záhrada | PC Bastler',
      meta: 'Chytrá domácnosť: kúrenie, svetlá a zavlažovanie, ktoré sa riadia samy a ovládate ich z mobilu. Aj do hotového bývania, bezdrôtovo.',
      lead: 'Dom, ktorý vie, kedy zakúriť a kedy zhasnúť. Začnite jednou vecou, ďalšie pridáte, keď budete chcieť.',
      cta: 'Navrhnúť mi chytrý dom',
      features: [
        ['Kúrenie', 'Kúrenie vie, kedy ste doma. Zmenili sa vám plány? Upravíte to v mobile.'],
        ['Osvetlenie', 'Svetlá sa rozsvietia po zotmení a zhasnú, keď odídete. Večernú [[scénu|Uložené nastavenie viacerých svetiel naraz, napríklad tlmené svetlo v obývačke na film.]] zapnete jedným dotykom.'],
        ['Prehľad', 'Spotrebu a teploty vidíte v mobile, takže viete, kde sa dá ušetriť.'],
        ['Záhrada', 'Polievanie ide podľa rozvrhu a z mobilu ho kedykoľvek zapnete alebo zastavíte.'],
      ],
      formChips: {
        legend: 'Čo vás zaujíma (nepovinné)',
        list: ['Kúrenie', 'Osvetlenie', 'Senzory', 'Záhrada a zavlažovanie', 'Spotreba energie', 'Prepojenie aplikácií'],
      },
      casesTitle: 'Kedy sa nám ozvať',
      casesLead: 'Chytrá domácnosť sa väčšinou začína jednou z týchto situácií.',
      cases: [
        ['Sťahujete sa do nového', 'Hlavice, žiarovky a senzory nastavíme ešte pred sťahovaním. Dom je pripravený od prvého dňa.'],
        ['Bývate v hotovom a sekať nechcete', 'Hlavice, žiarovky aj senzory sa pripájajú bezdrôtovo. Namontujeme ich bez búrania.'],
        ['Prenajímate byt alebo chatu', 'Pred príchodom hostí zakúrite z mobilu, po odchode kúrenie stiahnete. Nemusíte kvôli tomu nikam cestovať.'],
        ['Máte prevádzku alebo kanceláriu', 'Svetlá a kúrenie idú podľa otváracích hodín. Nikto večer neobchádza miestnosti, či všetko zhaslo.'],
        ['Odchádzate na dovolenku', 'Kúrenie stiahnete z mobilu a deň pred návratom ho zase zapnete. Záhrada medzitým dostáva vodu podľa rozvrhu.'],
        ['Máte viac aplikácií než izieb', 'Žiarovky v jednej aplikácii, termostat v druhej, zásuvky v tretej. Prepojíme ich do jednej.'],
      ],
      together: {
        title: 'Jeden systém namiesto piatich aplikácií',
        open: 'Posledná situácia je najčastejšia. Chytrá domácnosť sa kupuje po kúskoch a veci, ktoré majú spolupracovať, o sebe navzájom nevedia.',
        mark: 'o sebe navzájom nevedia',
        body: [
          'Žiarovka z jedného obchodu, termostat z druhého, zásuvka z akcie. Každá vec funguje, ale len sama za seba. Svetlá nevedia, že ste odišli, kúrenie nevie, že je otvorené okno, a vy prepínate medzi aplikáciami.',
          'Keď to zariadime my, vyberieme zariadenia, ktoré sa spolu dorozumejú, a prepojíme ich do jednej aplikácie. Potom môže otvorené okno stiahnuť kúrenie a odchod z domu zhasnúť svetlá.',
          'Celý dom ovládate z jedného miesta a pravidlá si môžete upraviť aj sami. Keď si nebudete vedieť rady, zavoláte jedno číslo.',
        ],
        points: ['Jedna aplikácia', 'Veci o sebe vedia', 'Jedno číslo na zavolanie'],
      },
      more: {
        title: 'Čo sa dá pridať neskôr',
        lead: 'Keď základ funguje, ďalšie veci pridáte jednu po druhej. Netreba plánovať všetko naraz.',
        blocks: [
          {
            name: 'Dom a byt',
            rows: [
              ['Vlhkosť', 'upozorní vás, keď treba vyvetrať'],
              ['Okná', 'keď je otvorené okno, v izbe sa nekúri'],
              ['Zásuvky', 'vypnú, čo nemusí celú noc čakať v pohotovosti'],
              ['Ovládanie', 'z mobilu, hlasom alebo bezdrôtovým tlačidlom'],
            ],
            note: 'Nová vec sa pripojí k tomu, čo už máte, a ovládate ju v tej istej aplikácii.',
          },
          {
            name: 'Záhrada a okolie',
            rows: [
              ['Zavlažovanie', 'po zónach, trávnik zvlášť a záhony zvlášť'],
              ['Vlhkosť pôdy', 'polieva sa, len keď je pôda suchá'],
              ['Skleník', 'teplotu a vlhkosť vidíte v mobile'],
              ['Ovládanie', 'z mobilu, aj keď ste preč'],
            ],
            note: 'Zóny rozdelíme podľa záhrady, aby trávnik aj záhon dostali toľko vody, koľko potrebujú.',
          },
        ],
      },
      stepsTitle: 'Ako to prebieha',
      steps: [
        ['Plán', 'Prejdeme dom alebo byt a dohodneme, čím začať: kúrenie, svetlá alebo záhrada.'],
        ['Montáž', 'Namontujeme [[hlavice|Termostatická hlavica na radiátor. Sama otvára a priviera ventil podľa teploty, ktorú nastavíte v mobile.]], žiarovky a [[senzory|Malé čidlá teploty, pohybu alebo otvorenia okna. Podľa nich dom vie, kedy zakúriť alebo rozsvietiť.]] a prepojíme ich do jednej aplikácie.'],
        ['Automatizácia', 'Nastavíme [[pravidlá|Pokyny typu „keď, tak“: keď vstávate, zakúri sa v kúpeľni, keď sa zotmie, rozsvieti sa vonku.]], napríklad kúrenie podľa toho, kedy vstávate, alebo polievanie večer.'],
        ['Odovzdanie', 'Ukážeme vám, ako všetko ovládať z mobilu, a pravidlá upravíme, kým vám nesadnú.'],
      ],
      perk: 'kúrenie, svetlá a zavlažovanie, bezdrôtovo a bez sekania do stien',
      rot: 'naplánujeme, prepojíme, zautomatizujeme',
      mark: ['Kúpeľňa je teplá, keď do nej vojdete', 'Začať môžete jednou vecou'],
      story: [
        'Ráno vyleziete spod periny a v kúpeľni je zima. Alebo presný opak: celý deň ste kúrili do prázdneho bytu, lebo pred odchodom nebol čas nič prestaviť.',
        'Kúrenie môže vedieť, kedy vstávate a kedy odchádzate. Kúpeľňa je teplá, keď do nej vojdete, a keď nie ste doma, zbytočne sa nekúri. Vy sa o to nemusíte starať.',
        'So svetlami a záhradou je to rovnaké. Večer nechodíte po izbách a keď si nie ste istí, pozriete sa do telefónu. Začať môžete jednou vecou a ďalšie pridať neskôr, v hotovom bývaní aj [[bezdrôtovo|Zariadenia sa spájajú rádiom, nie káblom. Netreba ťahať nové vedenie ani sekať do stien.]].',
        'Napíšte nám, čo by mal dom robiť za vás.',
      ],
    },
    repair: {
      name: "Servis",
      short: "Opravy PC, notebookov, mobilov a konzol vrátane Apple. Cenu povieme pred opravou.",
      lead: "Počítač, notebook, mobil, tablet alebo konzola, aj od Apple. Najprv zistíme, čo mu je, potom povieme cenu a opravujeme až po vašom súhlase.",
      cta: "Opravte mi to",
      features: [
        ["Hardvér", "Vymeníme chybný diel alebo konektor, USB, napájací aj špeciálny. Starší počítač vieme aj [[upgradovať|Vymeniť alebo pridať diel, napríklad rýchlejší disk alebo viac pamäte, aby starší počítač ešte dobre poslúžil.]]."],
        ["Softvér", "Preinštalujeme systém a programy a odstránime vírusy. Softvér vám vieme dodať aj my, originálne aj [[druhotné licencie|Legálne licencie, ktoré pôvodný majiteľ už nepoužíva. Fungujú rovnako ako nové a sú lacnejšie.]]."],
        ["Čistenie a údržba", "Vyčistíme prach a vymeníme teplovodivú pastu, aby sa zariadenie menej prehrievalo a dlhšie vydržalo."],
        ["Po zaliatí", "Čaj na klávesnici, voda na doske. Odstránime koróziu a dosky konzervujeme."],
      ],
      listTitle: "Čo opravujeme",
      list: [
        "Stolné PC a notebooky",
        "Mobily a tablety",
        "Herné konzoly",
      ],
      note: "Predávame aj náhradné diely, ak chcete opravu zvládnuť sami: displeje, klávesnice, batérie, adaptéry, disky a [[pamäte RAM|Operačná pamäť, v ktorej počítač drží to, s čím práve pracuje. Keď jej je málo, počítač sa spomalí.]]. Napíšte nám a pošleme vám nezáväznú cenovú ponuku.",
      mark: "Najprv závadu zdiagnostikujeme, potom povieme cenu",
      story: [
        "Stlačíte tlačidlo, ventilátory sa roztočia, ale obrazovka ostane čierna. A v hlave už počítate, čo všetko na tom disku máte: fotky, rozrobenú prácu, uložené hry.",
        "Nemusíte vedieť, čo mu je, od toho tu sme my. Napíšte, čo zariadenie robí alebo nerobí, pokojne aj „neviem, čo mu je“.",
        "Najprv závadu zdiagnostikujeme, potom povieme cenu. Do opravy sa pustíme až s vaším súhlasom.",
        "Ak sa oprava neoplatí a rozumnejšie je kúpiť nové, povieme vám to rovno. Novú aj [[repasovanú|Použité zariadenie, ktoré niekto odborne vyčistil, otestoval a pripravil na ďalšie používanie. Je lacnejšie ako nové.]] techniku vieme dodať od osvedčených dodávateľov.",
      ],
      stepsTitle: "Ako prebieha oprava",
      steps: [
        ["Ozvete sa", "Zavolajte, napíšte na WhatsApp alebo vyplňte formulár a opíšte, čo zariadenie robí. Návštevu si dohodnite vopred."],
        ["Diagnostika", "Zistíme, čo je pokazené, a navrhneme riešenie. Povieme vám aj to, či sa oprava vôbec oplatí."],
        ["Cena vopred", "Po diagnostike vám povieme presnú cenu opravy. Bez vášho súhlasu neopravujeme."],
        ["Oprava", "Keď odsúhlasíte cenu, zariadenie opravíme čo najrýchlejšie. Hotové si môžete po dohode vyzdvihnúť, alebo vám ho pošleme kuriérom."],
      ],
    },
    print: {
      name: '3D tlač',
      short: 'Zlomený plastový diel, ktorý sa už nedá kúpiť, vyrobíme. Aj držiaky, kryty a prototypy.',
      title: '3D tlač náhradných dielov a prototypov | PC Bastler',
      meta: '3D tlač náhradných dielov, ktoré sa už nedajú kúpiť, aj držiakov, krytov a prototypov. Stačí zlomený kus, fotka s rozmermi alebo náčrt.',
      lead: 'Diel sa už nevyrába? Vytlačíme ho. Aj držiak, kryt alebo prototyp.',
      cta: 'Vytlačte mi to',
      features: [
        ['Náhradné diely', 'Zlomená úchytka, krytka či koliesko? Navrhneme a vytlačíme.'],
        ['Prototypy', 'Kus, ktorý chytíte do ruky a vyskúšate skôr, než nápad pošlete do výroby.'],
        ['Držiaky a kryty', 'Držiak na router pod stôl, kryt na elektroniku, organizér do dielne.'],
        ['Diely na von', 'Úchytka na bránu, štítok či držiak na balkón. Vytlačíme ich z materiálu určeného na von.'],
      ],
      stepsTitle: 'Ako to prebieha',
      steps: [
        ["Napíšete nám", "Opíšete, čo sa zlomilo alebo čo treba vyrobiť, a pošlete fotku s rozmermi. Povieme, či sa diel oplatí tlačiť a z akého materiálu."],
        ["Model", "Ak model nemáte, navrhneme ho podľa pôvodného kusu, fotky alebo náčrtu."],
        ["Tlač", "Diel vytlačíme a vyskúšame, či sedí."],
        ["Odovzdanie", "Hotový diel si prevezmete osobne alebo vám ho pošleme kuriérom."],
      ],
      casesTitle: "Kedy sa nám ozvať",
      casesLead: "Väčšinou to začne jednou z týchto situácií.",
      cases: [
        ["Zlomil sa diel, ktorý sa už nedá kúpiť", "Úchytka na zásuvke, západka na práčke, koliesko na vozíku. Výrobca ich už nemá alebo sa k nim nedostanete. Nový sa často dá vyrobiť podľa starého kusu."],
        ["Predáva sa len celá zostava", "Kvôli malému kúsku plastu by ste kupovali celý kryt alebo celý mechanizmus. Často stačí vytlačiť len ten jeden diel."],
        ["Potrebujete držiak presne na mieru", "Router pod stôl, nabíjačka na stenu, káble popri nábytku. Držiak navrhneme podľa vašich rozmerov."],
        ["Máte nápad a chcete ho chytiť do ruky", "Vytlačíme skúšobný kus. Tvar aj rozmery si overíte skôr, než nápad pošlete do výroby."],
        ["Máte 3D model, ale nie tlačiareň", "Pošlete nám súbor, stiahnutý z internetu alebo od konštruktéra. Pozrieme sa naň, vytlačíme ho a povieme, ak by niečo nesedelo."],
        ["Potrebujete len jeden kus", "Tlačíme od jedného kusu. Nemusíte objednávať sériu, aby sa vám oplatilo vyrobiť jeden zlomený diel."],
      ],
      more: {
        "title": "Čo nám poslať a z čoho tlačíme",
        "lead": "Diel vyrobíme podľa toho, čo máte po ruke. Stačí jedna z týchto vecí.",
        "blocks": [
          {
            "name": "Podklady",
            "rows": [
              [
                "Pôvodný kus",
                "aj zlomený, zlepený alebo neúplný"
              ],
              [
                "Fotka s rozmermi",
                "ideálne s pravítkom alebo [[posuvným meradlom|Meradlo s čeľusťami, ktoré odmeria rozmer na desatinu milimetra. Hodí sa pri dieloch, ktoré majú presne zapadnúť.]] vedľa"
              ],
              [
                "Náčrt",
                "aj rukou na papieri, s hlavnými rozmermi"
              ],
              [
                "[[3D model|Súbor s tvarom dielu v počítači. Podľa neho tlačiareň diel vyrobí.]]",
                "súbor STL, STEP alebo 3MF"
              ]
            ],
            "note": "Ak model nemáte, navrhneme ho my."
          },
          {
            "name": "Materiály",
            "rows": [
              [
                "PLA",
                "tvrdý a presný, na držiaky, organizéry a prototypy do interiéru"
              ],
              [
                "PETG",
                "húževnatejší a odolnejší voči teplu, na diely, ktoré niečo vydržia"
              ],
              [
                "ASA",
                "na von, odolnejší voči slnku a počasiu"
              ],
              [
                "TPU",
                "pružný ako guma, na tesnenia, nárazníky a nožičky"
              ]
            ],
            "note": "Na požiadanie tlačíme aj z exotickejších materiálov. Ak neviete, ktorý sa hodí, pokojne sa opýtajte."
          }
        ]
      },
      calc: {"quality": "Kvalita", "qualities": [["Rýchla", "Vrstvy približne 0,28 mm. Tlač trvá najkratšie a vrstvy je na povrchu vidieť. Hodí sa na technické diely a skúšobné kusy."], ["Štandardná", "Vrstvy približne 0,2 mm. Dobrý pomer medzi časom a vzhľadom. Hodí sa na väčšinu dielov."], ["Jemná", "Vrstvy približne 0,12 mm. Hladší povrch a jemnejšie detaily, ale tlač trvá dlhšie."]], "other": "Iný", "otherAsk": "Aký materiál potrebujete?", "otherHint": "napr. PC, nylon, s uhlíkovým vláknom", "otherNote": "Cenu za iný materiál povieme, keď nám napíšete. Použite formulár nižšie.", "vatLegend": "Cena s DPH alebo bez DPH", "vatSwitch": ["s DPH", "bez DPH"], "vatIn": "s DPH {n} %", "vatOut": "bez DPH", "vatNone": "nie sme platcami DPH", "title": "Odhad ceny z 3D modelu", "lead": "Nahrajte model, vyberte materiál a počet kusov. Orientačnú cenu uvidíte hneď.", "privacy": "Model sa spracuje priamo vo vašom prehliadači. Nikam sa neposiela ani neukladá.", "drop": ["Vyberte súbor alebo ho sem pretiahnite", "STL, 3MF alebo OBJ"], "again": "Iný súbor", "unit": "Jednotky modelu", "units": ["mm", "cm", "palce"], "material": "Materiál", "fill": "Pevnosť", "fills": ["Ľahký", "Bežný", "Plný"], "qty": "Počet kusov", "less": "Menej", "more": "Viac", "size": "Rozmery", "weight": "Hmotnosť kusu", "time": "Čas tlače spolu", "result": "Orientačná cena", "empty": "Cena sa ukáže po nahratí modelu.", "off": "vrátane zľavy {n} % za množstvo", "note": "Odhad počíta len s tvarom modelu. Podpery, farbu a dokončenie posúdime, keď model uvidíme.", "draft": "Ukážkové ceny. Zatiaľ neplatia.", "big": "Model sa nezmestí na našu tlačovú plochu ({bed}). Vieme ho rozdeliť na viac dielov, napíšte nám.", "small": "Model je veľmi malý. Možno je v inej jednotke, skúste ju zmeniť.", "err": "Tento súbor sa nám nepodarilo otvoriť. Skúste STL alebo nám ho pošlite e-mailom.", "format": "Tento formát nepoznáme. Nahrajte STL, 3MF alebo OBJ.", "step": "STEP v prehliadači neprečítame. Napíšte nám cez formulár nižšie a súbor pošlite e-mailom.", "send": "Poslať dopyt s týmto odhadom", "sendNote": "Do správy vložíme len čísla z odhadu, model sa neodošle.", "mail": ["Odhad z kalkulačky na webe", "Súbor"], "chip": "Mám 3D model"},
            formChips: {"legend": "Čo potrebujete (nepovinné)", "list": ["Náhradný diel", "Držiak alebo kryt", "Prototyp", "Diel na von", "Mám 3D model", "Potrebujem model"]},
      perk: 'prototypy a náhradné diely od 1 kusu, aj na veci, ktoré sa už nevyrábajú',
      rot: 'namodelujeme, vytlačíme, dodáme',
      mark: 'povieme vám to rovno',
      story: [
        'Zlomí sa malý kus plastu, úchytka či západka, a zrazu nejde zavrieť zásuvka alebo stojí celý spotrebič. Náhradný diel buď nenájdete, alebo sa predáva len celá zostava.',
        'Diel, ktorý sa nedá kúpiť, sa často dá vyrobiť. Nemusíte mať výkres ani vedieť modelovať. Stačí zlomený kus, fotka s rozmermi alebo náčrt na papieri. Model navrhneme, diel vytlačíme a vyskúšame, či sedí. Rovnako vzniká držiak na mieru, kryt na elektroniku či [[prototyp|Prvý skúšobný kus výrobku. Overíte si tvar a rozmery skôr, než sa pustíte do výroby.]] nápadu.',
        'Nie všetko sa oplatí tlačiť. Ak to tak bude, povieme vám to rovno.',
        'Napíšte nám, čo sa zlomilo alebo čo potrebujete vyrobiť, a približné rozmery.',
      ],
    },
    it: {
      perk: "technika, sieť, zálohy, správa, panely a zvuk",
      name: 'IT služby',
      short: 'Správa, zálohy, cloud a Microsoft 365. Dodáme aj techniku a zasadačku s videokonferenciou.',
      title: 'IT služby pre malé firmy a ambulancie | PC Bastler',
      meta: "IT pre malé firmy, ambulancie a penzióny: technika, bezpečná sieť, zálohy, správa, digitálne panely a ozvučenie od jedného dodávateľa.",
      lead: "Technika, sieť, zálohy a správa pre malé firmy, ambulancie a penzióny. Všetko od nás, nastavené tak, aby to spolu fungovalo.",
      cta: 'Poraďte mi',
      rot: 'spravíme, zálohujeme, zabezpečíme',
      features: [
        ['Správa a podpora', 'Pravidelná údržba, [[servery|Počítač, ktorý beží nepretržite a drží spoločné súbory, zálohy alebo programy pre celú firmu.]] a pomoc, keď sa niečo pokazí.'],
        [
          'Zálohy a zabezpečenie',
          'Zálohujeme lokálne aj do cloudu a držíme aktualizácie a prístupy pod kontrolou.',
        ],
        [
          'Technika a vybavenie',
          'Počítače, notebooky, monitory aj siete: dodáme, nastavíme a odovzdáme hotové.',
        ],
        ['Videokonferencie', 'Zasadačka s kamerou, mikrofónmi a displejom. Poradu spustíte jedným ťuknutím.'],
      ],
      seg: {
        "title": "Čo prevádzkujete?",
        "lead": "Kliknite na to, čo najviac sedí. Ukážeme, čo býva pre takú prevádzku najdôležitejšie.",
        "panelTitle": "Čo býva najdôležitejšie",
        "cta": "Poraďte mi",
        "know": [
          "Už viete, čo potrebujete?",
          "Vyklikajte to vo formulári"
        ],
        "cards": [
          {
            "name": "Ubytovanie a gastro",
            "examples": "penzióny, hotely, apartmány, ubytovne, reštaurácie, kaviarne a bary",
            "icon": "bed-double",
            "chips": [
              0,
              3,
              5,
              6
            ],
            "items": [
              [
                "Wi-Fi pre hostí",
                "rýchla, stabilná, oddelená od vašej siete"
              ],
              [
                "Panely a menu",
                "v lobby, na recepcii alebo pri vchode"
              ],
              [
                "Hudba",
                "po zónach, ovládanie z mobilu"
              ],
              [
                "Pravidelná revízia",
                "techniky a systémov, nielen pred sezónou"
              ]
            ]
          },
          {
            "name": "Zdravotníctvo a služby",
            "examples": "ambulancie, ordinácie, kliniky, kaderníctva, salóny a fitness",
            "icon": "hand-heart",
            "chips": [
              0,
              1,
              3,
              5
            ],
            "items": [
              [
                "Zálohy údajov",
                "klientov, objednávok a dokladov"
              ],
              [
                "Wi-Fi v čakárni",
                "rýchla, stabilná, oddelená od ordinácie"
              ],
              [
                "Hlásenia a panel",
                "v čakárni alebo na recepcii"
              ],
              [
                "Účty a prístupy",
                "keď príde alebo odíde kolega"
              ],
              [
                "IT technika a vybavenie",
                "počítače, tlačiarne a čítačky pre ordináciu alebo salón"
              ],
              [
                "Zasadačka s videokonferenciou",
                "kamera, mikrofóny a displej na porady a školenia"
              ]
            ]
          },
          {
            "name": "Kancelárie a firmy",
            "examples": "kancelárie, účtovníctvo, advokátske, projekčné a remeselné firmy",
            "icon": "office-chair",
            "chips": [
              0,
              1,
              2,
              3,
              4
            ],
            "items": [
              [
                "Správa počítačov",
                "aktualizácie, e-maily, Microsoft 365"
              ],
              [
                "Zálohy",
                "lokálne, do cloudu aj vlastný cloud na [[NAS|Malý domáci alebo firemný server na disky. Drží zálohy a spoločné súbory a dostanete sa k nim aj zvonku.]]"
              ],
              [
                "Wi-Fi a sieť",
                "rýchla a stabilná v celej kancelárii"
              ],
              [
                "Zasadačka",
                "kamera, mikrofóny, displej"
              ],
              [
                "Nová technika",
                "vyberieme, nastavíme, odovzdáme hotovú"
              ]
            ]
          },
          {
            "name": "Obchod a prevádzky",
            "examples": "predajne, showroomy, dielne, sklady a malé výrobné prevádzky",
            "icon": "store",
            "chips": [
              1,
              2,
              3,
              5
            ],
            "items": [
              [
                "Sieť v celej prevádzke",
                "aj tam, kam dnes signál nedosiahne"
              ],
              [
                "Panely s ponukou",
                "meníte z mobilu alebo počítača"
              ],
              [
                "Technika na predajni",
                "počítače a tlačiarne"
              ],
              [
                "Zálohy",
                "aby sa nestratili objednávky a doklady"
              ]
            ]
          },
          {
            "name": "Domácnosť a živnostníci",
            "examples": "rodinné domy, home office a malé podnikanie z domu",
            "icon": "house",
            "chips": [
              1,
              2,
              3
            ],
            "items": [
              [
                "Zálohy fotiek a dokladov",
                "aby sa nič nestratilo"
              ],
              [
                "Nový notebook",
                "prenesieme dáta a všetko nastavíme"
              ],
              [
                "Wi-Fi doma",
                "rýchla a stabilná v celom dome"
              ],
              [
                "Pomoc, keď sa niečo pokazí",
                "rýchlo a zrozumiteľne"
              ]
            ]
          }
        ],
        "other": {
          "name": "Niečo iné",
          "examples": "Nenašli ste sa? Napíšte nám, čo prevádzkujete a čo vás zdržiava.",
          "text": "Povedzte nám, čo prevádzkujete a čo vás zdržiava. Navrhneme, čím začať.",
          "cta": "Opíšte nám situáciu"
        }
      },
      formChips: {
        "legend": "Čo vás zaujíma (nepovinné)",
        "list": [
          "Správa a podpora",
          "Zálohy",
          "Technika",
          "Sieť a Wi-Fi",
          "Videokonferencie",
          "Digitálne panely",
          "Audio technika"
        ]
      },
      casesTitle: "Kedy sa nám ozvať",
      casesLead: "Väčšinou to začne jednou z týchto situácií.",
      cases: [
        [
          "Otvárate novú prevádzku",
          "Zariadime počítače a tlačiarne, Wi-Fi pre hostí aj zálohy ešte pred otvorením. V deň otvorenia stačí odomknúť."
        ],
        [
          "Technika je pomiešaná a nikto nevie, čo kde je",
          "Prejdeme, čo máte, čo treba vymeniť a čo stačí aktualizovať. Dostanete prehľad a poradie krokov, nie nákupný zoznam naslepo."
        ],
        [
          "Hostia sa sťažujú na Wi-Fi",
          "Pokryjeme celý objekt a [[hosťovskú sieť|Samostatná Wi-Fi pre hostí. Dostanú sa cez ňu na internet, ale nie k vašim počítačom, pokladni či súborom.]] oddelíme od vašej. V sezóne to vydrží aj plný dom."
        ],
        [
          "Odchádza človek, ktorý riešil IT",
          "Zozbierame prístupy, účty a nastavenia a prevezmeme starostlivosť. Firma prestane závisieť od jedného človeka."
        ],
        [
          "Pribúda pobočka alebo sa blíži sezóna",
          "Nový priestor pripravíme rovnako ako ten prvý. Pred sezónou prejdeme techniku a systémy, aby bolo všetko pripravené."
        ],
        [
          "Porady sa na videohovore trhajú",
          "Zariadime zasadačku s kamerou, mikrofónmi a displejom. Poradu spustíte jedným ťuknutím a druhá strana zreteľne počuje každého pri stole."
        ]
      ],
      together: {
        "title": "Všetko od jedného dodávateľa",
        "open": "Za väčšinou týchto situácií stojí to isté: technika, sieť a zálohy od rôznych ľudí, ktoré nikto nezladil. Majú fungovať ako jeden celok.",
        "mark": "fungovať ako jeden celok",
        "body": [
          "Keď počítače kúpite v jednom obchode, Wi-Fi nechá robiť iná firma a zálohy ešte ďalšia, každý vyrieši svoju časť. Za to, aby to fungovalo spolu, nezodpovedá nikto. Tlačiareň nevidí sieť, nový notebook sa do zálohy nedostane a pri poruche si dodávatelia ukazujú jeden na druhého.",
          "Keď to zariadime my, vyberieme veci tak, aby k sebe sedeli, a nastavíme ich v jednom kroku. Nemusíte nič skladať ani zosúlaďovať. Pri poruche zavoláte jedno číslo.",
          "Šetrí to čas aj rozpočet. Nekúpite zariadenie, ktoré sa nehodí k zvyšku, a neplatíte viac firiem za to, že sa nevedeli dohodnúť."
        ],
        "points": [
          "Veci spolu fungujú",
          "Jedno číslo na zavolanie",
          "Čas aj rozpočet"
        ]
      },
      trust: {
        "title": "IT bezpečnosť patrí k dobrej povesti",
        "lead": "Keď veci fungujú spolu, dajú sa aj poriadne chrániť. A dnes to od vás čakajú zákazníci aj pacienti. Hosť nechá v penzióne údaje o platbe. Pacient povie ambulancii viac než komukoľvek inému. Keď firme zamknú počítače alebo z jej e-mailu odíde podvodná správa, zapamätá si to zákazník aj majiteľ.",
        "layers": [
          [
            "Aktuálna technika a softvér",
            "Počítač bez aktualizácií je najľahšia cesta dnu. Vymieňame to, čo už nedostáva [[záplaty|Opravy bezpečnostných chýb, ktoré výrobca posiela v aktualizáciách. Starý systém ich už nedostáva, a preto je zraniteľný.]], a ostatné držíme aktuálne."
          ],
          [
            "Zabezpečená sieť",
            "Hostia majú vlastnú Wi-Fi oddelenú od vašich zariadení a do firmy sa zvonka dostanete cez [[VPN|Zabezpečený tunel cez internet do vašej siete. Zvonku sa k nej pripojíte, akoby ste sedeli vo firme.]]."
          ],
          [
            "Zálohy, ktoré fungujú",
            "Lokálne aj do cloudu, s ukážkou, že sa dajú obnoviť."
          ],
          [
            "Pravidelná správa",
            "Aktualizácie, účty a prístupy sa nehromadia. Keď odíde zamestnanec, jeho prístupy zaniknú."
          ]
        ],
        "note": "Stopercentná bezpečnosť neexistuje. Robíme to, čo znižuje riziko a skracuje čas, keď sa niečo pokazí."
      },
      av: {
        "title": "Digitálne panely a zvuk",
        "lead": "Keď je základ v poriadku, dá sa pridať aj to, čo hosť vidí a počuje. Hosť hneď pozná, že sa o prevádzku niekto stará. Pripravíme digitálne panely aj ozvučenie a pripojíme ich do vašej siete.",
        "blocks": [
          {
            "name": "Digitálne panely",
            "rows": [
              [
                "Recepcia",
                "oznamy, ordinačné hodiny, kto kam"
              ],
              [
                "Lobby",
                "vitajte, program, tipy na výlety"
              ],
              [
                "Reštaurácia a bar",
                "denné menu a akcie"
              ],
              [
                "Prevádzka",
                "ponuka, ktorú meníte podľa dňa"
              ]
            ],
            "note": "Obsah meníte sami z mobilu alebo počítača. My vyberieme displej, držiak, zapojenie a program na správu obsahu."
          },
          {
            "name": "Audio technika",
            "rows": [
              [
                "Hudba",
                "v lobby, reštaurácii a na terase, v každej zóne zvlášť"
              ],
              [
                "Zasadačka",
                "mikrofóny a reproduktory pre videohovory"
              ],
              [
                "Hlásenia",
                "v čakárni alebo na recepcii"
              ],
              [
                "Ovládanie",
                "z mobilu alebo ovládačom na stene"
              ]
            ],
            "note": "Reproduktory rozmiestnime podľa priestoru, aby hrali rovnomerne a nerušili rozhovor."
          }
        ]
      },
      stepsTitle: 'Ako to prebieha',
      steps: [
        ['Porada', 'Poviete nám, čo vás zdržiava a čo vo firme používate. Navrhneme, čím začať.'],
        ['Technika', 'Čo treba, dodáme, nastavíme a odovzdáme hotové.'],
        ['Zálohy', 'Nastavíme zálohovanie, lokálne aj do cloudu.'],
        ['Správa', 'Potom sa staráme o údržbu a pomôžeme, keď sa niečo pokazí.'],
      ],
      mark: 'IT nechajte vybaviť nám.',
      story: [
        'Pondelok ráno, tlačiareň netlačí, niekto nevie heslo k e-mailu a všetci sa pozrú na jediného človeka, ktorý „tomu trochu rozumie“. V malej firme to býva majiteľ. V ambulancii sestra, v penzióne ten, kto je práve na recepcii.',
        'Vaša práca je pacient, hosť alebo zákazník. IT nechajte vybaviť nám.',
        'Pre malé firmy, ambulancie, reštaurácie, penzióny a menšie hotely dodáme a nastavíme techniku, zavedieme zálohy lokálne aj do [[cloudu|Úložisko na internete, v dátovom centre mimo vašej firmy. Záloha tam prežije aj požiar alebo krádež počítača.]], pripravíme [[Microsoft 365|Kancelárske programy od Microsoftu v predplatnom: firemný e-mail, Word, Excel, Teams a úložisko OneDrive.]] či zasadačku s videokonferenciou. Potom sa staráme o údržbu, aktualizácie a prístupy a pomôžeme, keď sa niečo pokazí.',
        'O funkčnom IT neviete, lebo funguje bez starostí.',
        'Pomáhame aj domácnostiam a ľuďom, ktorí pracujú z domu. Zálohujeme fotky a doklady, prenesieme dáta na nový notebook, napríklad pre rodičov, a všetko nastavíme. Opravíme pomalý alebo pokazený počítač a rozbehneme Wi-Fi v celom dome.',
      ],
    },
  },
  contact: {
    title: 'Kontakt',
    lead: 'Zavolajte, napíšte na WhatsApp alebo vyplňte formulár.',
    phone: 'Telefón',
    email: 'E-mail',
    address: 'Adresa',
    map: 'Otvoriť v mapách',
  },
};

import { lucide } from './lucide.mjs';
// v3 content overlay: five services (servis merged into PC), a typed line per service, IT services new.
// TODO-confirm with the owner: the IT services wording is a proposal, not taken from the old site.
const T = {
  sk: {
    slug: 'it-sluzby',
    pc: ['PC na mieru a servis', 'Herné aj pracovné PC s 3-ročnou zárukou. Plus upgrady a opravy počítačov, notebookov a mobilov.', 'Zostavu navrhneme podľa toho, na čo ju budete používať, poctivo zložíme a niekoľko hodín testujeme. Keď sa niečo pokazí, opravíme to, aj na zariadeniach Apple.', 'Čo potrebujete?', 'navrhneme, zložíme, opravíme'],
    net: ['navrhneme, nastavíme, pripojíme'],
    it: ['IT služby', 'Správa, zálohy, cloud a Microsoft 365. Dodáme aj techniku a zasadačku s videokonferenciou.', 'IT, o ktoré sa nemusíte starať: spravíme ho, zálohujeme a zabezpečíme. Kanceláriu vybavíme technikou, zasadačku videokonferenciou. Pomáhame aj domácnostiam.', 'Poradíme vám', 'spravíme, zálohujeme, zabezpečíme',
      [['Správa a podpora', 'Pravidelná údržba, servery a rýchla pomoc, keď sa niečo pokazí.'], ['Zálohy a zabezpečenie', 'Zálohujeme lokálne aj do cloudu a držíme aktualizácie a prístupy pod kontrolou.'], ['Technika a vybavenie', 'Počítače, notebooky, monitory aj siete: dodáme, nastavíme a odovzdáme hotové.'], ['Videokonferencie', 'Zasadačka s kamerou, mikrofónmi a displejom, kde stačí zapnúť a hovoriť.']]],
    smart: ['naplánujeme, prepojíme, zautomatizujeme'],
    print: ['namodelujeme, vytlačíme, dodáme'],
  },
  cs: {
    slug: 'it-sluzby',
    pc: ['PC na míru a servis', 'Herní i pracovní PC s 3letou zárukou. K tomu upgrady a opravy počítačů, notebooků a mobilů.', 'Sestavu navrhneme podle toho, na co ji budete používat, pečlivě složíme a několik hodin testujeme. Když se něco pokazí, opravíme to, i na zařízeních Apple.', 'Co potřebujete?', 'navrhneme, složíme, opravíme'],
    net: ['navrhneme, nastavíme, připojíme'],
    it: ['IT služby', 'Správa, zálohy, cloud a Microsoft 365. Dodáme i techniku a zasedačku s videokonferencí.', 'IT, o které se nemusíte starat: spravíme ho, zálohujeme a zabezpečíme. Kancelář vybavíme technikou, zasedačku videokonferencí. Pomáháme i domácnostem.', 'Poradíme vám', 'spravíme, zálohujeme, zabezpečíme',
      [['Správa a podpora', 'Pravidelná údržba, servery a rychlá pomoc, když se něco pokazí.'], ['Zálohy a zabezpečení', 'Zálohujeme lokálně i do cloudu a držíme aktualizace a přístupy pod kontrolou.'], ['Technika a vybavení', 'Počítače, notebooky, monitory i sítě: dodáme, nastavíme a předáme hotové.'], ['Videokonference', 'Zasedačka s kamerou, mikrofony a displejem, kde stačí zapnout a mluvit.']]],
    smart: ['naplánujeme, propojíme, zautomatizujeme'],
    print: ['namodelujeme, vytiskneme, dodáme'],
  },
  en: {
    slug: 'it-services',
    pc: ['Custom PCs and repair', 'Gaming and work PCs with a 3-year warranty. Plus upgrades and repairs for computers, laptops and phones.', 'We design the build around what you will use it for, assemble it carefully and stress-test it for hours. When something breaks, we fix it, Apple devices included.', 'What do you need?', 'design, build, repair'],
    net: ['design, configure, connect'],
    it: ['IT services', 'Support, backups, cloud and Microsoft 365. We also supply hardware and a meeting room with video conferencing.', 'IT you do not have to think about: we manage it, back it up and secure it. We equip the office with hardware and the meeting room with video conferencing. We help households too.', 'Get advice', 'manage, back up, secure',
      [['Support and care', 'Regular maintenance, servers and quick help when something breaks.'], ['Backups and security', 'Local and cloud backups, with updates and access under control.'], ['Hardware and equipment', 'Computers, laptops, monitors and networks: supplied, set up and handed over ready.'], ['Video conferencing', 'A meeting room with camera, microphones and display. Switch on and start talking.']]],
    smart: ['plan, connect, automate'],
    print: ['model, print, deliver'],
  },
};

const PERK = {
  sk: ['prémiové herné aj pracovné PC, 3-ročná záruka na nové, upgrady a opravy', 'prémiové Ubiquiti, cenovo výhodný TP-Link, kabeláž aj správa na diaľku', 'servery, zálohy, cloud, Microsoft 365, videokonferencie, technika', 'kúrenie, svetlá a zavlažovanie, bezdrôtovo a bez sekania do stien', 'prototypy a náhradné diely, aj na veci, ktoré sa už nevyrábajú'],
  cs: ['prémiová herní i pracovní PC, 3letá záruka na nová, upgrady a opravy', 'prémiové Ubiquiti, cenově výhodný TP-Link, kabeláž i správa na dálku', 'servery, zálohy, cloud, Microsoft 365, videokonference, technika', 'topení, světla a zavlažování, bezdrátově a bez sekání do zdí', 'prototypy a náhradní díly, i na věci, které se už nevyrábějí'],
  en: ['premium gaming and work PCs, 3-year warranty on new builds, upgrades and repairs', 'premium Ubiquiti, budget-friendly TP-Link, cabling and remote management', 'servers, backups, cloud, Microsoft 365, video conferencing, hardware', 'heating, lights and irrigation, wireless with no cutting into walls', 'prototypes and spare parts, even for things no longer made'],
};

// Home headline, networks copy, where we work, visit note
const HOME = {
  sk: { h1: 'IT od počítača až po chytrý dom.', lead: 'Počítače, Wi-Fi, firemné IT a chytrá domácnosť. Dodáme techniku, nastavíme ju a postaráme sa o ňu, pre domácnosti aj firmy na Slovensku a v Česku.', title: 'PC Bastler: IT od počítača až po chytrý dom', description: 'PC na mieru a servis, siete Ubiquiti a TP-Link, IT služby pre firmy, chytrá domácnosť a 3D tlač. Pre domácnosti aj firmy.' },
  cs: { h1: 'IT od počítače až po chytrý dům.', lead: 'Počítače, Wi-Fi, firemní IT a chytrá domácnost. Dodáme techniku, nastavíme ji a postaráme se o ni, pro domácnosti i firmy na Slovensku a v Česku.', title: 'PC Bastler: IT od počítače až po chytrý dům', description: 'PC na míru a servis, sítě Ubiquiti a TP-Link, IT služby pro firmy, chytrá domácnost a 3D tisk. Pro domácnosti i firmy.' },
  en: { h1: 'IT from the PC to the smart home.', lead: 'Computers, Wi-Fi, business IT and smart homes. We supply the hardware, set it up and look after it, for homes and businesses in Slovakia and Czechia.', title: 'PC Bastler: IT from the PC to the smart home', description: 'Custom PCs and repair, Ubiquiti and TP-Link networks, IT services for businesses, smart homes and 3D printing.' },
};
const NET = {
  sk: { short: 'Wi-Fi, ktorá pokryje celý dom aj kanceláriu. Prémiové Ubiquiti alebo cenovo výhodný TP-Link.', lead: 'Stabilný signál v každej miestnosti aj na terase. Navrhneme sieť, natiahneme káble, nastavíme ju a podľa potreby spravujeme na diaľku.', list: ['Ubiquiti UniFi: prémiová voľba pre náročné siete', 'TP-Link Omada: cenovo výhodná voľba, certifikovaný integrátor', 'TP-Link Deco: jednoduchá Wi-Fi pre domácnosti, certifikovaný integrátor'] },
  cs: { short: 'Wi-Fi, která pokryje celý dům i kancelář. Prémiové Ubiquiti nebo cenově výhodný TP-Link.', lead: 'Stabilní signál v každé místnosti i na terase. Navrhneme síť, natáhneme kabely, nastavíme ji a podle potřeby spravujeme na dálku.', list: ['Ubiquiti UniFi: prémiová volba pro náročné sítě', 'TP-Link Omada: cenově výhodná volba, certifikovaný integrátor', 'TP-Link Deco: jednoduchá Wi-Fi pro domácnosti, certifikovaný integrátor'] },
  en: { short: 'Wi-Fi that covers the whole house or office. Premium Ubiquiti or budget-friendly TP-Link.', lead: 'A steady signal in every room and on the terrace. We plan the network, run the cables, configure it and manage it remotely if you like.', list: ['Ubiquiti UniFi: the premium choice for demanding networks', 'TP-Link Omada: the budget-friendly choice, certified integrator', 'TP-Link Deco: simple home Wi-Fi, certified integrator'] },
};
// Networks only: how a job goes, taken from the lead above (no new promises)
const NET_STEPS = {
  sk: { stepsTitle: 'Ako to prebieha', steps: [['Návrh', 'Navrhneme sieť pre váš dom alebo kanceláriu.'], ['Kabeláž', 'Natiahneme káble tam, kde ich treba.'], ['Nastavenie', 'Sieť nastavíme a pripojíme.'], ['Správa', 'Ak chcete, spravujeme ju potom na diaľku.']] },
  cs: { stepsTitle: 'Jak to probíhá', steps: [['Návrh', 'Navrhneme síť pro váš dům nebo kancelář.'], ['Kabeláž', 'Natáhneme kabely tam, kde jsou potřeba.'], ['Nastavení', 'Síť nastavíme a připojíme.'], ['Správa', 'Pokud chcete, spravujeme ji potom na dálku.']] },
  en: { stepsTitle: 'How it goes', steps: [['Plan', 'We plan the network for your home or office.'], ['Cabling', 'We run the cables where they are needed.'], ['Setup', 'We configure the network and get you connected.'], ['Management', 'If you like, we then manage it remotely.']] },
};
// PC page, repair section: restates the price note and contact options already on the page (no new promises)
const REPAIR_STEPS = {
  sk: { stepsTitle: 'Ako prebieha oprava', steps: [['Ozvete sa', 'Zavolajte, napíšte na WhatsApp alebo vyplňte formulár. Návštevu si dohodnite vopred.'], ['Diagnostika', 'Zistíme, v čom je chyba.'], ['Cena vopred', 'Presnú cenu povieme po diagnostike, vždy pred opravou.'], ['Oprava', 'Ak cenu odsúhlasíte, pustíme sa do opravy.']] },
  cs: { stepsTitle: 'Jak probíhá oprava', steps: [['Ozvete se', 'Zavolejte, napište na WhatsApp nebo vyplňte formulář. Návštěvu si domluvte předem.'], ['Diagnostika', 'Zjistíme, v čem je chyba.'], ['Cena předem', 'Přesnou cenu řekneme po diagnostice, vždy před opravou.'], ['Oprava', 'Pokud cenu odsouhlasíte, pustíme se do opravy.']] },
  en: { stepsTitle: 'How a repair goes', steps: [['Get in touch', 'Call, message us on WhatsApp or use the form. Please arrange a visit in advance.'], ['Diagnosis', 'We find out what is wrong.'], ['Price first', 'You get the exact price after diagnosis, always before the repair.'], ['Repair', 'Once you approve the price, we get to work.']] },
  };
// IT services only: how a job goes, taken from the lead and features above (no new promises)
const IT_STEPS = {
  sk: { stepsTitle: 'Ako to prebieha', steps: [['Porada', 'Poviete nám, čo potrebujete, a poradíme vám.'], ['Technika', 'Čo treba, dodáme, nastavíme a odovzdáme hotové.'], ['Zálohy', 'Nastavíme zálohovanie, lokálne aj do cloudu.'], ['Správa', 'Potom sa staráme o údržbu a pomôžeme, keď sa niečo pokazí.']] },
  cs: { stepsTitle: 'Jak to probíhá', steps: [['Porada', 'Řeknete nám, co potřebujete, a poradíme vám.'], ['Technika', 'Co je potřeba, dodáme, nastavíme a předáme hotové.'], ['Zálohy', 'Nastavíme zálohování, lokálně i do cloudu.'], ['Správa', 'Potom se staráme o údržbu a pomůžeme, když se něco pokazí.']] },
  en: { stepsTitle: 'How it goes', steps: [['Advice', 'You tell us what you need and we advise you.'], ['Hardware', 'We supply what is needed, set it up and hand it over ready.'], ['Backups', 'We set up backups, both local and to the cloud.'], ['Care', 'After that we handle maintenance and help when something breaks.']] },
  };
// Smart home only: restates the page lead, features and hero line (no new promises)
const SMART_STEPS = {
  sk: { stepsTitle: 'Ako to prebieha', steps: [['Plán', 'Naplánujeme, čo má dom riadiť: kúrenie, svetlá či záhradu.'], ['Prepojenie', 'Zariadenia prepojíme. V hotovom bývaní aj bezdrôtovo, bez sekania do stien.'], ['Automatizácia', 'Nastavíme, aby sa veci diali samy, napríklad kúrenie alebo zavlažovanie.'], ['Prehľad', 'Spotrebu a teploty potom sledujete v mobile.']] },
  cs: { stepsTitle: 'Jak to probíhá', steps: [['Plán', 'Naplánujeme, co má dům řídit: topení, světla či zahradu.'], ['Propojení', 'Zařízení propojíme. V hotovém bydlení i bezdrátově, bez sekání do zdí.'], ['Automatizace', 'Nastavíme, aby se věci děly samy, například topení nebo zavlažování.'], ['Přehled', 'Spotřebu a teploty potom sledujete v mobilu.']] },
  en: { stepsTitle: 'How it goes', steps: [['Plan', 'We plan what your home should control: heating, lights or garden.'], ['Connect', 'We connect the devices. In finished homes this can be wireless, with no wall chasing.'], ['Automate', 'We set things up to run by themselves, such as heating or watering.'], ['Overview', 'You can then follow energy use and temperatures on your phone.']] },
  };
// 3D printing only: restates the page lead, features and hero line (no new promises)
const PRINT_STEPS = {
  sk: { stepsTitle: 'Ako to prebieha', steps: [['Podklad', 'Stačí 3D model, nákres alebo pôvodný kus.'], ['Model', 'Ak hotový model nemáte, diel navrhneme.'], ['Tlač', 'Diel, držiak, kryt či prototyp vytlačíme.'], ['Dodanie', 'Hotový výtlačok vám dodáme.']] },
  cs: { stepsTitle: 'Jak to probíhá', steps: [['Podklady', 'Stačí 3D model, náčrt nebo původní kus.'], ['Model', 'Pokud hotový model nemáte, díl navrhneme.'], ['Tisk', 'Díl, držák, kryt či prototyp vytiskneme.'], ['Dodání', 'Hotový výtisk vám dodáme.']] },
  en: { stepsTitle: 'How it goes', steps: [['Source', 'A 3D model, a sketch or the original part is enough.'], ['Model', 'If you have no model yet, we design the part.'], ['Print', 'We print the part, holder, cover or prototype.'], ['Delivery', 'We deliver the finished print to you.']] },
};
const AREA = {
  sk: { title: 'Kde pôsobíme', lead: 'Máme zázemie pri Senci a v Prahe. Pracujeme po celom Slovensku a Česku, podľa potreby aj v zahraničí.', places: ['Bratislava, Senec', 'Praha'], visits: 'Nejde o pobočky so stálou otváracou dobou. Návštevu si vopred dohodnite telefonicky alebo e-mailom.' },
  cs: { title: 'Kde působíme', lead: 'Máme zázemí u Sence a v Praze. Pracujeme po celém Slovensku a Česku, podle potřeby i v zahraničí.', places: ['Bratislava, Senec', 'Praha'], visits: 'Nejde o pobočky se stálou otevírací dobou. Návštěvu si předem domluvte telefonicky nebo e-mailem.' },
  en: { title: 'Where we work', lead: 'We are based near Senec and in Prague. We work across Slovakia and Czechia, and abroad when needed.', places: ['Bratislava, Senec', 'Prague'], visits: 'These are not branches with fixed opening hours. Please arrange a visit in advance by phone or email.' },
};

const CHARITY_CTA = { sk: 'Chcem pomôcť', cs: 'Chci pomoci', en: 'I want to help' };
const CHARITY_TEXT = { sk: 'Náš spoločný neziskový projekt, ktorý sme pomohli založiť: starý notebook namiesto recyklácie pripravíme a poskytneme tým, ktorí ho potrebujú. Ak treba, zabezpečíme opravu.', cs: 'Náš společný neziskový projekt, který jsme pomohli založit: starý notebook místo recyklace připravíme a poskytneme těm, kdo ho potřebují. Pokud je třeba, zajistíme opravu.', en: 'Our joint non-profit project, which we helped set up: instead of recycling an old laptop, we prepare it and give it to people who need one. If it needs fixing, we arrange the repair.' };
const CHARITY_FLOW = { sk: ['Nevyhadzuj', 'Daruj', 'Opravíme', 'Pomôžeme'], cs: ['Nevyhazuj', 'Daruj', 'Opravíme', 'Pomůžeme'], en: ['Don’t bin it', 'Donate it', 'We fix it', 'We help'] };

export function applyOverlay(content, icons) {
  for (const [lang, o] of Object.entries(T)) {
    const c = content[lang], S = c.services;
    c.slugs.it = o.slug;
    Object.assign(c.ui.charity, { cta: CHARITY_CTA[lang], text: CHARITY_TEXT[lang], flow: CHARITY_FLOW[lang] });
    const [name, short, lead, cta, rot] = o.pc;
    Object.assign(S.pc, { name, short, lead, cta, rot });
    Object.assign(c.home, HOME[lang]);
    c.ui.area = AREA[lang]; c.ui.footer.visits = AREA[lang].visits;
    Object.assign(S.net, { short: NET[lang].short, lead: NET[lang].lead, list: NET[lang].list }, NET_STEPS[lang]);
    Object.assign(S.repair, REPAIR_STEPS[lang]);
    Object.assign(S.smart, SMART_STEPS[lang]);
    Object.assign(S.print, PRINT_STEPS[lang]);
    const pk = PERK[lang]; S.pc.perk = pk[0]; S.net.perk = pk[1]; S.smart.perk = pk[3]; S.print.perk = pk[4];
    S.net.rot = o.net[0]; S.smart.rot = o.smart[0]; S.print.rot = o.print[0];
    const [iname, ishort, ilead, icta, irot, ifeat] = o.it;
    S.it = { perk: PERK[lang][2], name: iname, short: ishort, lead: ilead, cta: icta, rot: irot, features: ifeat, ...IT_STEPS[lang] };
    // picker: the old Servis answers now point at PC and servis
    c.ui.pick.problems = c.ui.pick.problems.map(([q, id]) => [q, id === 'repair' ? 'pc' : id]);
  }
  // One icon set: Lucide, one stroke and size everywhere
  const svg = (name, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lucide[name]}${extra}</svg>`;
  Object.assign(icons, {
    pc: svg('pc-case'), net: svg('router'), it: svg('server'), smart: svg('house-wifi'), print: svg('printer'),
    why: [svg('users'), svg('ruler'), svg('tag'), svg('clock')],
    flow: [svg('trash-2', '<path d="M3 3l18 18"/>'), svg('gift'), svg('wrench'), svg('hand-heart')],
    laptop: svg('laptop-minimal'),
  });
}

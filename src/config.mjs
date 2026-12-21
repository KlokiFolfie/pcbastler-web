// Per-country site settings. One codebase -> two domains.
// TODO markers = data still missing; the build prints them as warnings.

// Podaj notebook ďalej: link for the teaser band; empty = the button opens the contact form
export const charityUrl = 'https://sprt.sk/podaj-notebook-dalej/';

export const social = {
  facebook: 'https://www.facebook.com/PCBastlerSK',
  instagram: 'https://www.instagram.com/pcbastlersk/',
  whatsapp: '421911753646',
};

export const sites = {
  sk: {
    domain: 'pcbastler.sk',
    lang: 'sk',          // main language of this domain
    locale: 'sk-SK',
    other: 'cz',         // link to the other country
    company: 'Temptec, s.r.o.',
    seat: 'Hrubá Borša 182, 925 23 Hrubá Borša', // registered office (obchodný register); address below is for visits
    ids: 'IČO 47067021, DIČ 2023746296, IČ DPH SK2023746296',
    reg: { sk: 'Zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 88377/B.', en: 'Registered in the Commercial Register of the Bratislava III City Court, section Sro, insert no. 88377/B.' },
    address: 'Slnečná 31, 900 50 Hrubá Borša',
    phones: ['+421 911 753 646', '+421 948 753 645'],
    email: 'info@pcbastler.sk', // TODO: confirm the address
    currency: 'EUR',
    prices: { diag: '20 €' }, // diagnostics fee, paid if the repair is declined
    // 3D print estimate in EUR. confirmed by the owner 19 Dec 2026;
    // spool cost Bambu Lab EU store 12/2026, PLA Basic 22.99, ASA 31.99, TPU 95A HF 34.99 €/kg incl. VAT, about 2.5x for waste, supports and margin
    vat: 0.23, // SK standard rate 2026 and 2027; 3D printing has no reduced rate. The print prices below are without VAT
    print: { perGram: { PLA: 0.06, PETG: 0.07, ASA: 0.09, TPU: 0.1 }, perHour: 1.5, setup: 3, min: 5, colorSetup: [0, 2, 4] },
    formKey: '13d21a88-60e1-40b2-8237-57c4dd02a96f', // Web3Forms access key for info@pcbastler.sk (6. 12. 2026)
    formProvider: 'Web3Forms',
    dpa: { name: 'Úrad na ochranu osobných údajov SR', url: 'https://dataprotection.gov.sk' },
  },
  cz: {
    domain: 'pcbastler.cz', // TODO: confirm the CZ domain is registered
    lang: 'cs',
    locale: 'cs-CZ',
    other: 'sk',
    company: 'TODO: jméno OSVČ',
    ids: 'TODO: IČO',
    address: 'Ametystová 166/3, 153 00 Praha 16',
    phones: ['+420 608 734 264'],
    email: 'info@pcbastler.cz', // TODO: confirm the address
    currency: 'CZK',
    prices: null, // TODO: diagnostika v Kč
    // 3D print estimate in CZK. confirmed 19 Dec 2026: the SK numbers at about 25 Kč/€
    vat: 0, // the CZ business is not a VAT payer: the price is final, no VAT switch on the page
    print: { perGram: { PLA: 1.5, PETG: 1.75, ASA: 2.25, TPU: 2.5 }, perHour: 40, setup: 75, min: 125, colorSetup: [0, 50, 100] },
    formKey: '', // TODO: Web3Forms access key for info@pcbastler.cz
    formProvider: 'Web3Forms',
    dpa: { name: 'Úřad pro ochranu osobních údajů', url: 'https://uoou.gov.cz' },
  },
};


// Facebook and Google summary (checked 6 Dec 2026; refresh by hand from the profiles)
export const ratings = {
  facebook: { url: 'https://www.facebook.com/PCBastlerSK/reviews', pct: 100, count: 42 },
  google: { url: 'https://www.google.com/maps/search/PC+Bastler+Hrub%C3%A1+Bor%C5%A1a', score: '5,0', count: 13 },
};

// PC configurator budget slider (v3/public/pcfg.js): the visitor's own budget, not our prices. The top value shows as "max+".
// CZK is the euro range at about 24 Kč/€, in rounder steps.
export const pcBudget = { EUR: { min: 500, max: 5000, step: 50, start: 1000 }, CZK: { min: 12000, max: 120000, step: 1000, start: 24000 } };

// 3D print price estimate (v3/public/calc.js), shared by both sites; prices per site are under sites.*.print.
// Runs only in the visitor's browser: the model is never uploaded or stored.
export const printCalc = {
  draft: false, // true shows "sample prices" on the page; the owner confirmed the numbers on 19 Dec 2026
  // Bambu Lab print volumes in mm (W × D × H). The size check uses the biggest printer marked `active`;
  // mark A2L or P2S active once it is in the workshop
  printers: [
    { name: 'A1 mini', bed: [180, 180, 180], active: true },
    { name: 'P2S', bed: [256, 256, 256], active: false },
    { name: 'A2L', bed: [330, 320, 325], active: false },
  ],
  wall: 1.2, // mm of solid shell counted at full weight (about 3 perimeters, top and bottom)
  infill: 0.15, // inside fill counted for the weight (the usual 15 %)
  // print quality: price multiplier for Fast / Standard / Fine (layers about 0.28 / 0.20 / 0.12 mm); it also scales the shown print time.
  // Fast saves machine time but not filament, so 0.85 rather than 0.8; Fine takes about 1.6 to 1.8× as long
  quality: [0.85, 1, 1.6],
  materials: { PLA: 1.24, PETG: 1.27, ASA: 1.07, TPU: 1.21 }, // g/cm³, the same four materials the page lists
  gramsPerHour: 15, // average for typical parts on a Bambu Lab / Prusa machine, sets the machine time
  discounts: [[10, 0.1], [50, 0.15]], // [from N pieces, share off]
  // colours: One / Two / Three or more. Each change on an AMS purges filament into a prime tower (waste on top of the part weight)
  // and costs print time; `colorSetup` in the site's print prices adds the slicing work of painting the model
  colors: [{ waste: 1, time: 1 }, { waste: 1.3, time: 1.2 }, { waste: 1.6, time: 1.4 }],
  hugeBy: 3, // a side longer than this many times the print area is taken as a wrong unit: no price, only a note
  spread: 0.15, // the shown range: ±15 % around the computed price
};

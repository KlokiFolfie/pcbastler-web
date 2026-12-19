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
    // 3D print estimate in EUR. PLACEHOLDERS until the owner sends real prices (printCalc.draft marks them on the page)
    print: { perGram: { PLA: 0.1, PETG: 0.12, ASA: 0.15, TPU: 0.2 }, perHour: 1, setup: 5, min: 10 },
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
    // 3D print estimate in CZK. PLACEHOLDERS until the owner sends real prices (printCalc.draft marks them on the page)
    print: { perGram: { PLA: 2.5, PETG: 3, ASA: 4, TPU: 5 }, perHour: 25, setup: 120, min: 250 },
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

// 3D print price estimate (v3/public/calc.js), shared by both sites; prices per site are under sites.*.print.
// Runs only in the visitor's browser: the model is never uploaded or stored.
export const printCalc = {
  draft: true, // TODO: placeholder prices, the page says so; set false once the owner confirms the numbers
  bed: [250, 250, 250], // TODO: printable size in mm (any rotation)
  wall: 1.2, // mm of solid shell counted at full weight (about 3 perimeters, top and bottom)
  infill: [0.15, 0.3, 1], // inside fill for Light / Standard / Solid
  materials: { PLA: 1.24, PETG: 1.27, ASA: 1.07, TPU: 1.21 }, // g/cm³, the same four materials the page lists
  gramsPerHour: 12, // TODO: average print speed, sets the machine time
  discounts: [[10, 0.1], [50, 0.2]], // TODO: [from N pieces, share off]
  spread: 0.15, // the shown range: ±15 % around the computed price
};

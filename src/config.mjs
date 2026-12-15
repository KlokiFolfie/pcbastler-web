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
    prices: { hour: '30 €', diag: '20 €', rate: 30, unit: '€' }, // rate feeds the Servis estimator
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
    prices: null, // TODO: hodinová sazba + diagnostika v Kč
    formKey: '', // TODO: Web3Forms access key for info@pcbastler.cz
    formProvider: 'Web3Forms',
    dpa: { name: 'Úřad pro ochranu osobních údajů', url: 'https://uoou.gov.cz' },
  },
};


// Facebook and Google summary (checked 6 Dec 2026; refresh by hand from the profiles)
export const ratings = {
  facebook: { url: 'https://www.facebook.com/PCBastlerSK/reviews', pct: 100, count: 40 },
  google: { url: 'https://www.google.com/maps/search/PC+Bastler+Hrub%C3%A1+Bor%C5%A1a', score: '5,0', count: 13 },
};

// Privacy notice text per language. {dpa} becomes a link to the data protection authority.
// Facts to keep true: no tracking cookies, no external fonts/maps/analytics; the form loads hCaptcha via Web3Forms (change section 5 if that changes).
// The 12-month retention is a proposal: the owner confirms it.
const who = (c, w) => [c.company, c.seat && `${w} ${c.seat}`, c.ids].filter(Boolean).join(', ') || '(doplníme)';

export const privacy = {
  sk: (c) => ({
    title: 'Ochrana osobných údajov',
    sections: [
      ['Kto údaje spracúva', [`Prevádzkovateľom je ${who(c, 'sídlo')}. Kontakt: ${c.email}, ${c.phone}.`]],
      ['Aké údaje a načo', [
        'Cez formulár nám pošlete meno, telefón alebo e-mail, správu a prípadne názov firmy. Použijeme ich len na to, aby sme vám odpovedali a pripravili ponuku. Rovnako to platí, ak nám napíšete alebo zavoláte priamo.',
        'Právny základ: opatrenia pred uzavretím zmluvy na vašu žiadosť (čl. 6 ods. 1 písm. b GDPR). Pri firmách náš oprávnený záujem odpovedať na obchodné dopyty (písm. f).',
      ]],
      ['Ako dlho ich uchovávame', ['Ak k zákazke nedôjde, údaje vymažeme najneskôr do 12 mesiacov od poslednej komunikácie. Ak k zákazke dôjde, doklady uchovávame tak dlho, ako ukladá zákon (napríklad účtovné doklady).']],
      ['Komu ich sprístupňujeme', [`Správu z formulára nám doručuje služba ${c.provider} do našej e-mailovej schránky. Údaje nepredávame a nepoužívame ich na reklamu. Ak sa údaje prenášajú mimo EÚ, deje sa to len so zárukami podľa GDPR.`]],
      ['Cookies a sledovanie', ['Web nepoužíva cookies na sledovanie ani reklamu a nenačítava externé písma, mapy ani analytiku. Pri formulári sa načíta ochrana pred spamom hCaptcha (Intuition Machines, Inc.) cez službu Web3Forms. Na rozlíšenie človeka od robota spracúva vašu IP adresu a technické údaje o prehliadači a môže uložiť nevyhnutné cookies; robíme to z oprávneného záujmu chrániť formulár pred zneužitím (čl. 6 ods. 1 písm. f GDPR). Odkazy na Facebook, Instagram a WhatsApp vás presmerujú na ich weby, kde platia ich pravidlá.']],
      ['Vaše práva', [`Máte právo na prístup k údajom, opravu, vymazanie, obmedzenie spracovania, prenosnosť a právo namietať. Stačí napísať na ${c.email}. Sťažnosť môžete podať na {dpa}.`]],
      ['Aktualizované', ['6. 12. 2026']],
    ],
  }),
  cs: (c) => ({
    title: 'Ochrana osobních údajů',
    sections: [
      ['Kdo údaje zpracovává', [`Správcem je ${who(c, 'sídlo')}. Kontakt: ${c.email}, ${c.phone}.`]],
      ['Jaké údaje a proč', [
        'Přes formulář nám pošlete jméno, telefon nebo e-mail, zprávu a případně název firmy. Použijeme je jen k tomu, abychom vám odpověděli a připravili nabídku. Stejně to platí, pokud nám napíšete nebo zavoláte přímo.',
        'Právní základ: opatření před uzavřením smlouvy na vaši žádost (čl. 6 odst. 1 písm. b GDPR). U firem náš oprávněný zájem odpovídat na obchodní poptávky (písm. f).',
      ]],
      ['Jak dlouho je uchováváme', ['Pokud k zakázce nedojde, údaje smažeme nejpozději do 12 měsíců od poslední komunikace. Pokud k zakázce dojde, doklady uchováváme tak dlouho, jak ukládá zákon (například účetní doklady).']],
      ['Komu je zpřístupňujeme', [`Zprávu z formuláře nám doručuje služba ${c.provider} do naší e-mailové schránky. Údaje neprodáváme a nepoužíváme je k reklamě. Pokud se údaje předávají mimo EU, děje se to jen se zárukami podle GDPR.`]],
      ['Cookies a sledování', ['Web nepoužívá cookies ke sledování ani reklamě a nenačítá externí písma, mapy ani analytiku. U formuláře se načte ochrana proti spamu hCaptcha (Intuition Machines, Inc.) přes službu Web3Forms. K rozlišení člověka od robota zpracovává vaši IP adresu a technické údaje o prohlížeči a může uložit nezbytné cookies; děláme to z oprávněného zájmu chránit formulář před zneužitím (čl. 6 odst. 1 písm. f GDPR). Odkazy na Facebook, Instagram a WhatsApp vás přesměrují na jejich weby, kde platí jejich pravidla.']],
      ['Vaše práva', [`Máte právo na přístup k údajům, opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku. Stačí napsat na ${c.email}. Stížnost můžete podat u {dpa}.`]],
      ['Aktualizováno', ['6. 12. 2026']],
    ],
  }),
  en: (c) => ({
    title: 'Privacy',
    sections: [
      ['Who handles your data', [`The controller is ${who(c, 'registered office')}. Contact: ${c.email}, ${c.phone}.`]],
      ['What data and why', [
        'Through the form you send us your name, phone or e-mail, a message and optionally a company name. We use it only to answer you and prepare a quote. The same applies if you write or call us directly.',
        'Legal basis: steps taken at your request before a contract (Art. 6(1)(b) GDPR). For companies, our legitimate interest in answering business enquiries (point f).',
      ]],
      ['How long we keep it', ['If no job follows, we delete your data within 12 months of the last contact. If a job follows, we keep documents for as long as the law requires, for example accounting records.']],
      ['Who receives it', [`The ${c.provider} service delivers form messages to our mailbox. We do not sell your data or use it for advertising. If data is transferred outside the EU, it is only with safeguards required by the GDPR.`]],
      ['Cookies and tracking', ['This site does not use tracking or advertising cookies and loads no external fonts, maps or analytics. The contact form loads hCaptcha spam protection (Intuition Machines, Inc.) through Web3Forms. To tell people from bots it processes your IP address and technical browser data and may set strictly necessary cookies; we do this in our legitimate interest in protecting the form from abuse (Art. 6(1)(f) GDPR). Links to Facebook, Instagram and WhatsApp take you to their sites, where their rules apply.']],
      ['Your rights', [`You can ask for access, correction, deletion, restriction, portability and object to processing. Write to ${c.email}. You can complain to {dpa}.`]],
      ['Updated', ['6 December 2026']],
    ],
  }),
};

// Extra 3D print calculator strings (colour, rotate hint, unit warnings). They override same-named keys of `calc` in sk/cs/en.
export default {
  sk: {
    zoomIn: 'Priblížiť model', zoomOut: 'Oddialiť model',
    color: 'Farba', colors: [['Jednofarebná', 'Jedna farba filamentu. Najlacnejšie a najrýchlejšie.'], ['Dvojfarebná', 'Dve farby. Pri každej výmene sa časť filamentu vyplytvá a tlač trvá dlhšie, preto je drahšia.'], ['Viacfarebná', 'Tri a viac farieb. Veľa výmen, viac odpadu aj času, cena je vyššia.']],
    rotate: 'Model otočíte myšou alebo prstom.',
    note: 'Odhad počíta s tvarom modelu a počtom farieb. Podpery a dokončenie posúdime, keď model uvidíme.',
    small: 'Model vyzerá veľmi malý (pod 3 mm). STL a OBJ čítame v milimetroch, možno je súbor v iných jednotkách. Cenu vám povieme po dopyte.',
    huge: 'Rozmery modelu sú nereálne ({size}). STL a OBJ čítame v milimetroch, možno je súbor v iných jednotkách. Cenu vám povieme po dopyte.',
  },
  cs: {
    zoomIn: 'Přiblížit model', zoomOut: 'Oddálit model',
    color: 'Barva', colors: [['Jednobarevná', 'Jedna barva filamentu. Nejlevnější a nejrychlejší.'], ['Dvoubarevná', 'Dvě barvy. Při každé výměně se část filamentu spotřebuje na odpad a tisk trvá déle, proto je dražší.'], ['Vícebarevná', 'Tři a více barev. Hodně výměn, víc odpadu i času, cena je vyšší.']],
    rotate: 'Model otočíte myší nebo prstem.',
    note: 'Odhad počítá s tvarem modelu a počtem barev. Podpěry a dokončení posoudíme, až model uvidíme.',
    small: 'Model vypadá velmi malý (pod 3 mm). STL a OBJ čteme v milimetrech, možná je soubor v jiných jednotkách. Cenu vám řekneme po poptávce.',
    huge: 'Rozměry modelu jsou nereálné ({size}). STL a OBJ čteme v milimetrech, možná je soubor v jiných jednotkách. Cenu vám řekneme po poptávce.',
  },
  en: {
    zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    color: 'Colour', colors: [['Single colour', 'One filament colour. The cheapest and fastest.'], ['Two colours', 'Two colours. Every swap wastes some filament and adds print time, so it costs more.'], ['Multi-colour', 'Three or more colours. Many swaps, more waste and time, so the price is higher.']],
    rotate: 'Drag the model with a mouse or finger to turn it.',
    note: 'The estimate looks at the shape and the number of colours. Supports and finishing we judge once we see the model.',
    small: 'The model looks very small (under 3 mm). We read STL and OBJ in millimetres, so the file may use other units. We give the price after your enquiry.',
    huge: 'The model size is not realistic ({size}). We read STL and OBJ in millimetres, so the file may use other units. We give the price after your enquiry.',
  },
};

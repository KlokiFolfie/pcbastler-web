# Reviews in the page language

Reviews on pcbastler.sk mixed Slovak, Czech and English. Each review in `src/media.mjs` can now carry a translation per language (`sk`, `cs`, `en`); a page shows the one for its language, otherwise the original. Added Slovak translations of the 3 Czech and 2 English reviews, and Czech translations of the 2 English ones. Translated reviews show a small note ("preložené z angličtiny" / "z češtiny"). On pcbastler.cz the Slovak reviews stay in the original. `v3/test.mjs` fails if a review on the Slovak site is in another language than the page.

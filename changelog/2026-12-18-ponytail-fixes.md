# Opravy z Ponytail auditu

- Čísla recenzií (Facebook %, počty, Google skóre) sa berú z `ratings` v `src/config.mjs`, už nie sú natvrdo v `RATE`.
- `v3/test.mjs`: zlyhá, ak SK formulár neposiela na Web3Forms (napr. chýba kľúč a formulár by padol na `mailto:`).
- 404: bez `canonical` na úvod, len `noindex`.
- Popis stránky Ochrana údajov sa reže na celom slove.
- Zmazané: nepoužitá `reviewsBlock`, zastarané komentáre (v1, `dist/`), nepoužitý parameter `scene(page, here)`, texty `whyTitle` a `ui.more`; zjednodušený filter v `llms.txt`.
- Neopravené (len majiteľ): Web3Forms kľúč pre pcbastler.cz, kým chýba, CZ formulár otvára e-mailový program.

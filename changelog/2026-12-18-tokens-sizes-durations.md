# Veľkosti písma a časovanie cez tokeny

- Nadpis úvodu (`.hero--term h1`) používa `--text-display-s` namiesto vlastného `clamp()` (o niečo menší na veľkých obrazovkách: max 3,75 rem namiesto 4 rem).
- Nový token `--text-body-lg` (1,125 rem) pre texty príbehu; `.brand-note` používa `--text-xs` bez zálohy.
- Nový token `--dur-press` (70 ms) pre stlačenie tlačidiel a ikon.
- Prechody a animácie s 160 až 300 ms idú na `--dur-short` (220 ms), 420 ms na `--dur-long`. Rozložené (staggered) oneskorenia, hero a reveal animácie nad 300 ms ostali.

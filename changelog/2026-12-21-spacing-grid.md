# Rozostupy na 8px mriežku

- Jediná hodnota mimo mriežky v škále bola `--space-sm` (12 px). Na stránke sa už nepoužíva: tesné väzby (medzera pod nadpisom, medzery v skupinách, riadky kontaktov, bubliny) sú 8 px, štandardné (polia formulára, polstrovanie kariet, riadky cien, odseky textu) 16 px. Tokeny sa nemenia, `--space-sm` ostáva len pre kalkulačku 3D tlače, ktorú sa tento prechod nedotkol.
- Textarea má 16 px polstrovanie hore a dole, jednoriadkové polia 8 px (výšku určuje `min-height: 48px`).

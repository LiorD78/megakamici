# Megakámíci

Aplikace party pro společné výlety. Aktuálně Benecko, chata Poustka, 6.–13. 2. 2027.

- `public/index.html` je celá aplikace, Netlify ji nasazuje přímo z repozitáře.
- Ajnclíky jsou v Supabase v tabulce `mega_ajnclik` (řádek = člověk a noc, sloupec `trip` = výlet).
- Body Pána jízdy jsou v tabulce `mega_body`, výsledky fotbálku v `mega_fotbalek`.
- Fotky party jsou v tabulce `znojmo_avatars`.
- `netlify/functions/settleup.mjs` čte bilanci ze Settle Up.
- Letní verze pro Znojmo zůstává v Supabase Storage, `site/index.html`.

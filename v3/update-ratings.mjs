// Refreshes the Google score and review count in src/config.mjs via the official Places API (New).
// Usage: GOOGLE_PLACES_KEY=... node v3/update-ratings.mjs   (Facebook has no usable API, edit it by hand)
import { readFileSync, writeFileSync } from 'node:fs';

const key = process.env.GOOGLE_PLACES_KEY;
if (!key) throw new Error('GOOGLE_PLACES_KEY is not set');

const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.displayName,places.rating,places.userRatingCount' },
  body: JSON.stringify({ textQuery: 'PC Bastler Hrubá Borša', languageCode: 'sk' }),
});
if (!res.ok) throw new Error(`Places API ${res.status}: ${await res.text()}`);
const place = (await res.json()).places?.find((p) => /bastler/i.test(p.displayName?.text));
if (!place?.rating || !place.userRatingCount) throw new Error('PC Bastler not found in Places API response');

const score = place.rating.toFixed(1).replace('.', ',');
const file = new URL('../src/config.mjs', import.meta.url);
const src = readFileSync(file, 'utf8');
const out = src.replace(/(google: \{ url: '[^']*', score: ')[^']*(', count: )\d+/, `$1${score}$2${place.userRatingCount}`);
if (out === src) console.log(`No change: ${score}, ${place.userRatingCount} reviews`);
else { writeFileSync(file, out); console.log(`Updated Google: ${score}, ${place.userRatingCount} reviews`); }

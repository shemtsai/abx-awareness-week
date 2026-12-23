// Checks the ABX Arcade promo (web/abxillion.js): names all three games, links abxarcade.com, no personal name.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../web/abxillion.js', import.meta.url), 'utf8');
const fails = [];
const games = ['ABX-illion', 'ABX-dle', 'Escape Room'].filter(g => src.includes(g));
if (games.length < 3) fails.push(`promo names only ${games.length} of 3 games`);
if (!src.includes('abxarcade.com')) fails.push('no abxarcade.com link');
if (!/same creator/i.test(src)) fails.push('missing "same creator" credit line');
const names = /shem|tsai|milen|thomas/i;
const m = src.match(names);
if (m) fails.push(`personal name found: ${m[0]}`);
if (fails.length) { console.error('Promo check FAILED:\n- ' + fails.join('\n- ')); process.exit(1); }
console.log('Promo check passed: 3 games, abxarcade.com link, same-creator credit, no personal name.');

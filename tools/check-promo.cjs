// The ABX Arcade popup/banner must promote the whole arcade (several games), never a single game, and must not name the maker.
const fs = require('fs'), src = fs.readFileSync(require('path').join(__dirname, '../web/arcade-promo.js'), 'utf8');
const bad = [];
const n = (src.match(/^\s*\{ name: '/gm) || []).length;
if (n < 3) bad.push(`promo lists ${n} games; list every live ABX Arcade game (ABX-illion, ABX-dle, ABX Escape Room)`);
if (/Shem|Tsai/i.test(src)) bad.push("promo must say 'the same creator', not the maker's name");
if (!/ABX Arcade/.test(src)) bad.push('promo must name ABX Arcade');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); } console.log('promo ok');

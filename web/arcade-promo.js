// "The week is over, keep playing" banner + popup pointing to ABX Arcade (all its games, not just one).
// Used by both pages. The popup shows once per browser session; the banner is always visible.
// GAMES mirrors the live games in the ABX Arcade repo, shared/arcade.js (ARCADE_GAMES: name, emoji, tag, time). Update both together.
const ORIGIN = 'https://abxarcade.com';
const UTM = '?utm_source=abx-awareness-week';
const GAMES = [
  { name: 'ABX-illion', emoji: '💊', path: '/', tag: 'Dive a pill through the body. The rarer your answer, the deeper you go.', time: '~3 min' },
  { name: 'ABX-dle', emoji: '🧩', path: '/abxdle', tag: 'Guess the mystery antimicrobial from clue tiles.', time: '~3 min' },
  { name: 'ABX Escape Room', emoji: '🔐', path: '/escape-room', tag: 'Crack stewardship case files to escape the ID ward.', time: '~20-40 min' },
];
const HUB = `${ORIGIN}/arcade${UTM}`;
const ASP = 'https://asp-resources.vercel.app'; // stewardship resources hub

const banner = document.createElement('div');
banner.className = 'abxi-banner';
banner.innerHTML = `
  <p><strong>Antibiotic Awareness Week has ended, but this site is staying up.</strong>
  Want more? Play free daily ID games at <b>ABX Arcade</b>.</p>
  <a class="abxi-go" href="${HUB}" target="_blank" rel="noopener">Open ABX Arcade &rarr;</a>
  <a class="abxi-asp" href="${ASP}" target="_blank" rel="noopener">ASP resources</a>`;
document.body.prepend(banner);

const dlg = document.createElement('dialog');
dlg.className = 'abxi-pop';
dlg.setAttribute('aria-labelledby', 'abxi-title');
dlg.innerHTML = `
  <button type="button" class="abxi-x" aria-label="Close">&times;</button>
  <p class="abxi-kicker">Thanks for playing!</p>
  <h2 id="abxi-title">Want more? Try <span>ABX Arcade</span>.</h2>
  <p>Every game here stays up. ABX Arcade has more free daily games from the same creator.</p>
  <ul class="abxi-games">${GAMES.map(g => `
    <li><a href="${ORIGIN}${g.path}${UTM}" target="_blank" rel="noopener">
      <span class="abxi-ic" aria-hidden="true">${g.emoji}</span>
      <span><b>${g.name}</b><small>${g.tag} <i>${g.time}</i></small></span></a></li>`).join('')}
  </ul>
  <div class="abxi-actions">
    <a class="abxi-go" href="${HUB}" target="_blank" rel="noopener">Open ABX Arcade</a>
    <button type="button" class="abxi-stay">Keep playing here</button>
  </div>
  <p class="abxi-more">Looking for stewardship references and tools? <a href="${ASP}" target="_blank" rel="noopener">ASP resources</a></p>`;
document.body.append(dlg);

const close = () => dlg.close();
dlg.querySelector('.abxi-x').onclick = close;
dlg.querySelector('.abxi-stay').onclick = close;
dlg.addEventListener('click', e => { if (e.target === dlg) close(); }); // click outside the box

let seen = false;
try { seen = sessionStorage.getItem('aaw.abxiSeen') === '1'; sessionStorage.setItem('aaw.abxiSeen', '1'); } catch { /* storage blocked */ }
if (!seen && typeof dlg.showModal === 'function') setTimeout(() => dlg.showModal(), 600);

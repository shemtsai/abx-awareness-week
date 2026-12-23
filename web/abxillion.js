// "The week is over, keep playing" banner + popup pointing to ABX Arcade (abxarcade.com), all three games.
// Used by both pages. The popup shows once per browser session; the banner is always visible.
const URL = 'https://abxarcade.com/?utm_source=abx-awareness-week';

const banner = document.createElement('div');
banner.className = 'abxi-banner';
banner.innerHTML = `
  <p><strong>Antibiotic Awareness Week has ended, but this site is staying up.</strong>
  Want more? Play <b>ABX Arcade</b>: free daily games for stewardship fans.</p>
  <a class="abxi-go" href="${URL}" target="_blank" rel="noopener">Play at abxarcade.com &rarr;</a>`;
document.body.prepend(banner);

const dlg = document.createElement('dialog');
dlg.className = 'abxi-pop';
dlg.setAttribute('aria-labelledby', 'abxi-title');
dlg.innerHTML = `
  <button type="button" class="abxi-x" aria-label="Close">&times;</button>
  <p class="abxi-kicker">Thanks for playing!</p>
  <h2 id="abxi-title">Want more? Try <span>ABX Arcade</span>.</h2>
  <ul class="abxi-games">
    <li><b>ABX-illion</b><span>Be the antibiotic. Name 7 drugs, catch the bug. About 3 min a day.</span></li>
    <li><b>ABX-dle</b><span>Guess the mystery antimicrobial from clues. About 3 min.</span></li>
    <li><b>Escape Room</b><span>Crack stewardship case files to stop a villain. 20 to 40 min.</span></li>
  </ul>
  <div class="abxi-actions">
    <a class="abxi-go" href="${URL}" target="_blank" rel="noopener">Play at abxarcade.com</a>
    <button type="button" class="abxi-stay">Keep playing here</button>
  </div>
  <p class="abxi-credit">Made by the same creator as this site.</p>`;
document.body.append(dlg);

const close = () => dlg.close();
dlg.querySelector('.abxi-x').onclick = close;
dlg.querySelector('.abxi-stay').onclick = close;
dlg.addEventListener('click', e => { if (e.target === dlg) close(); }); // click outside the box

let seen = false;
try { seen = sessionStorage.getItem('aaw.abxiSeen') === '1'; sessionStorage.setItem('aaw.abxiSeen', '1'); } catch { /* storage blocked */ }
if (!seen && typeof dlg.showModal === 'function') setTimeout(() => dlg.showModal(), 600);

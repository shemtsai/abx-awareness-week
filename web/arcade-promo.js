// "The week is over, keep playing" banner + popup pointing to ABX-illion at abxarcade.com.
// Used by both pages. The popup shows once per browser session; the banner is always visible.
const URL = 'https://abxarcade.com/?utm_source=abx-awareness-week';

const banner = document.createElement('div');
banner.className = 'abxi-banner';
banner.innerHTML = `
  <p><strong>Antibiotic Awareness Week has ended, but this site is staying up.</strong>
  Want a new challenge every day? Try <b>ABX-illion</b>, our free daily stewardship game.</p>
  <a class="abxi-go" href="${URL}" target="_blank" rel="noopener">Play ABX-illion at abxarcade.com &rarr;</a>`;
document.body.prepend(banner);

const dlg = document.createElement('dialog');
dlg.className = 'abxi-pop';
dlg.setAttribute('aria-labelledby', 'abxi-title');
dlg.innerHTML = `
  <button type="button" class="abxi-x" aria-label="Close">&times;</button>
  <p class="abxi-kicker">Thanks for playing! <span class="abxi-beta">New &middot; Beta</span></p>
  <h2 id="abxi-title">Want more? Meet <span>ABX-illion</span>.</h2>
  <p>Antibiotic Awareness Week 2026 is over, but the learning doesn't have to be. Every game here stays up, so come back anytime.</p>
  <p>Looking for something new every day? In <b>ABX-illion</b>, <em>you</em> are the antibiotic, hunting down the day's bug.
  Each round is 7 quick prompts: name correct answers to catch the bug, and go for the rarest ones to score big.
  Build a streak, climb the daily leaderboard, and chase a perfect eradication.</p>
  <div class="abxi-actions">
    <a class="abxi-go" href="${URL}" target="_blank" rel="noopener">Play today's round at abxarcade.com</a>
    <button type="button" class="abxi-stay">Keep playing here</button>
  </div>`;
document.body.append(dlg);

const close = () => dlg.close();
dlg.querySelector('.abxi-x').onclick = close;
dlg.querySelector('.abxi-stay').onclick = close;
dlg.addEventListener('click', e => { if (e.target === dlg) close(); }); // click outside the box

let seen = false;
try { seen = sessionStorage.getItem('aaw.abxiSeen') === '1'; sessionStorage.setItem('aaw.abxiSeen', '1'); } catch { /* storage blocked */ }
if (!seen && typeof dlg.showModal === 'function') setTimeout(() => dlg.showModal(), 600);

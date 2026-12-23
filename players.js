/* Player counter for TheBros.
   - In a game: tells the counter that someone is playing. Every game needs this line just before </body>:
       <script src="players.js" defer></script>
   - On the home page: shows how many people are playing now and how many have ever played.
   Each browser gets a random ID, and nothing else about the player is saved.
   The server side is in the player-counter folder. If it can't be reached, the games still work and the home page hides the counts. */
(() => {
'use strict';
const COUNTER = 'https://br-billowing-dream-bodkowjq-players.compute.c-11.us-east-2.aws.neon.tech/';
const box = document.getElementById('players');

// ---------- home page ----------
if (box) {
  let checks = 0;
  const load = async () => {
    if (document.hidden || ++checks > 40) return; // a page left open stops asking after 20 minutes
    try {
      const c = await (await fetch(COUNTER)).json();
      document.getElementById('playing-now').textContent = c.now.toLocaleString();
      document.getElementById('ever-played').textContent = c.ever.toLocaleString();
      box.hidden = false;
    } catch { if (checks === 1) box.hidden = true; }
  };
  load();
  setInterval(load, 30000);
  document.addEventListener('visibilitychange', () => { checks = Math.min(checks, 1); load(); });
  return;
}

// ---------- games ----------
if (location.hostname !== 'teachertested.github.io' || navigator.webdriver) return; // don't count test runs
const game = location.pathname.split('/').pop().replace(/\.html$/i, '').toLowerCase();
let id;
try {
  id = localStorage.getItem('thebros-player');
  if (!id) localStorage.setItem('thebros-player', id = crypto.randomUUID());
} catch { return; } // the browser won't save the ID, so it would be counted as a new player every time

const IDLE = 10 * 60 * 1000; // 10 minutes without touching the controls no longer counts as playing
let lastInput = performance.now(), playing = false;
const touched = () => { lastInput = performance.now(); };
for (const type of ['pointerdown', 'pointermove', 'touchstart', 'keydown']) addEventListener(type, touched, { capture: true, passive: true });

const send = (leaving) => fetch(COUNTER, { method: 'POST', body: JSON.stringify({ id, game, leaving }), keepalive: true }).catch(() => {});
function check() {
  try { for (const pad of navigator.getGamepads()) if (pad && pad.timestamp > lastInput) lastInput = pad.timestamp; } catch {}
  const active = !document.hidden && performance.now() - lastInput < IDLE;
  if (active || playing) send(!active);
  playing = active;
}
check();
setInterval(check, 45000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) touched(); check(); });
addEventListener('pagehide', () => { if (playing) send(true); playing = false; });
addEventListener('pageshow', (e) => { if (e.persisted) { touched(); check(); } });
})();

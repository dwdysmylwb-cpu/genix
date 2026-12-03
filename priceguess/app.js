// PRICE GUESS client. The server holds the truth (prices, clock, scores); this file only shows it.
const $ = (s, r = document) => r.querySelector(s);
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
const API = LOCAL ? `http://${location.hostname}:8790` : 'https://e4moq1lron.apps.bot-hosting.cloud';
const CLIENT_ID = '1577806432336875600';
const HOME = location.origin + location.pathname;
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CATS = { random: 'Everything', electronics: 'Electronics', gaming: 'Gaming', food: 'Food', fashion: 'Fashion', household: 'Home' };

const app = $('#app');
const S = { session: null, user: null, code: null, st: null, v: 0, off: 0, key: '', poll: 0, ctl: null, offline: false };

const I = {
  discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.8 19.8 0 0 0 6 3l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.9-9.7-3.6-13.7ZM8.3 15.3c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm7.4 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="3"/><path d="M5 15V6a3 3 0 0 1 3-3h7"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z"/></svg>'
};

const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const now = () => Date.now() + S.off;
const img = u => /^(https:|http:\/\/localhost|http:\/\/127\.0\.0\.1)/.test(u || '') ? h(u) : '';
const ava = p => `<img src="${img(p.avatar)}" alt="" referrerpolicy="no-referrer" loading="lazy">`;

/* ---------------- small helpers ---------------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200);
}
async function api(path, body, signal) {
  const headers = {};
  if (S.session) headers.Authorization = 'Bearer ' + S.session;
  if (body) headers['Content-Type'] = 'application/json';
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers, body: body ? JSON.stringify(body) : undefined, signal });
  let j = {};
  try { j = await r.json(); } catch { }
  if (!r.ok) { const e = new Error(j.error || 'Something went wrong. Try again.'); e.status = r.status; e.data = j; throw e; }
  return j;
}
function readSession(t) {
  try {
    const d = JSON.parse(atob(t.split('.')[0].replace(/-/g, '+').replace(/_/g, '/')));
    return d.exp > Date.now() ? d : null;
  } catch { return null; }
}
function setSession(t) {
  const u = readSession(t);
  if (!u) return;
  S.session = t; S.user = u; localStorage.setItem('pg.session', t);
  drawMe();
}
function logout() {
  leaveRoom(false);
  S.session = null; S.user = null; localStorage.removeItem('pg.session');
  drawMe(); landing();
}
function drawMe() {
  const me = $('#me');
  if (!S.user) { me.hidden = true; return; }
  me.hidden = false; me.classList.add('glass');
  me.innerHTML = `${ava(S.user)}<span>${h(S.user.name)}</span><button data-act="logout">Log out</button>`;
}

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// the iris: a white circle grows out of what you pressed until it covers the screen,
// the screen changes underneath, then a hole opens in the middle and widens onto the new one
let irisBusy = false;
function iris(from, then, say = '') {
  if (still() || irisBusy) { then(); return; }
  irisBusy = true;
  const r = from?.getBoundingClientRect?.() || { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const el = document.createElement('div'); el.className = 'iris';
  el.style.setProperty('--hole', '-2px');
  el.innerHTML = say ? `<div class="say">${say}</div>` : '';
  document.body.append(el);
  const big = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
  const ease = 'cubic-bezier(.7,0,.2,1)';
  el.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${big}px at ${x}px ${y}px)` }], { duration: 560, easing: ease, fill: 'forwards' })
    .finished.then(async () => {
      const s = el.querySelector('.say');
      try { await then(); } catch { }
      if (s) { s.classList.add('on'); await sleep(1100); s.classList.remove('on'); await sleep(180); }
      const far = Math.hypot(innerWidth, innerHeight) / 2 + 4;
      await el.animate([{ '--hole': '-2px' }, { '--hole': far + 'px' }], { duration: 760, easing: ease, fill: 'forwards' }).finished;
      el.remove(); irisBusy = false;
    });
}

// the blurred product behind the glass, so every round has its own light
function art(url) {
  const a = $('.scene .art'); if (!a) return;
  if (!url) { a.classList.remove('on'); return; }
  const u = img(url); if (!u) return;
  if (a.dataset.u !== u) { a.dataset.u = u; a.style.backgroundImage = `url("${u}")`; }
  a.classList.add('on');
}

// a column of digits that spins and stops on `last`
function reelHTML(last, spins = 14) {
  const ds = Array.from({ length: spins }, () => Math.floor(Math.random() * 10));
  return `<span class="reel"><span class="strip" data-n="${spins + 1}">${ds.map(d => `<b>${d}</b>`).join('')}<b>${h(last)}</b></span></span>`;
}
function spin(box, base = 1200, step = 220, done) {
  const strips = [...box.querySelectorAll('.strip')];
  void box.offsetWidth;
  strips.forEach((s, i) => {
    const n = Number(s.dataset.n);
    s.style.transitionDuration = (still() ? 0 : base + i * step) + 'ms';
    s.style.transform = `translateY(-${(n - 1) / n * 100}%)`;
  });
  if (done) setTimeout(done, still() ? 0 : base + (strips.length - 1) * step);
}

function mount(key, html, cls = '') {
  if (S.key === key) return false;
  S.key = key;
  app.innerHTML = `<section class="screen ${cls}">${html}</section>`;
  window.scrollTo(0, 0);
  return true;
}

/* ---------------- confetti, for winners ---------------- */
function confetti(n = 140) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.append(c);
  const x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
  const cols = ['#f2f2f0', '#ffffff', '#9b9b98', '#5f5f5d'];
  const ps = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .45,
    vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 6, r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3,
    w: 6 + Math.random() * 6, hh: 10 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)]
  }));
  const t0 = performance.now();
  (function f(t) {
    x.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of ps) {
      p.vy += .45; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.hh / 2, p.w, p.hh * Math.abs(Math.cos(p.r * 2))); x.restore();
    }
    if (t - t0 < 3200) requestAnimationFrame(f); else c.remove();
  })(t0);
}

/* ---------------- screens outside a room ---------------- */
function landing() {
  S.key = ''; art(null);
  mount('landing', `
    <div class="hero">
      <h1 class="word"><span><i>PRICE</i></span><span><i class="accent" style="animation-delay:.12s">GUESS</i></span></h1>
      <div class="meter glass" aria-label="The price is hidden"><span class="cur">₪</span>${reelHTML('?')}<span class="sep">,</span>${reelHTML('?')}${reelHTML('?')}${reelHTML('?')}</div>
      <p class="sub">A real product from an Israeli store. You and your friends guess the price in shekels. Closest one takes the round.</p>
      <button class="btn y big" data-act="play">${I.play}PLAY</button>
    </div>`);
  setTimeout(() => { const m = $('.meter'); if (m) spin(m, 1400, 260); }, 1000);
}

function login() {
  const room = new URLSearchParams(location.search).get('room');
  mount('login', `
    <div class="card panel">
      <h2>Log in to play</h2>
      <p>We use your Discord name and picture so your friends know who's who. Nothing else.</p>
      <button class="btn discord big" data-act="discord">${I.discord}Continue with Discord</button>
      ${LOCAL ? `<div class="devlogin"><p class="label">Local test only: play as any name</p><input class="field" id="devname" placeholder="Name" maxlength="24"><button class="btn ghost" data-act="devlogin">Join as this name</button></div>` : ''}
      ${room ? `<p class="label">You were invited to room ${h(room)}</p>` : ''}
    </div>`);
}

function discordLogin() {
  const state = crypto.getRandomValues(new Uint32Array(4)).join('-');
  sessionStorage.setItem('pg.state', state);
  const room = new URLSearchParams(location.search).get('room');
  if (room) sessionStorage.setItem('pg.room', room);
  location.href = 'https://discord.com/oauth2/authorize?' + new URLSearchParams({
    client_id: CLIENT_ID, response_type: 'token', redirect_uri: HOME, scope: 'identify', state
  });
}

function home() {
  S.key = ''; art(null);
  mount('home', `
    <div class="choose">
      <div class="card">
        <h3>New room</h3>
        <p>Get a code, send it to your friends, pick how many rounds and start.</p>
        <button class="btn y" data-act="create">Create a room</button>
      </div>
      <div class="card">
        <h3>Join a room</h3>
        <p>Type the 6 letter code your friend sent you.</p>
        <div class="codein">${'<input maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Code letter">'.repeat(6)}</div>
        <button class="btn w" data-act="join">Join</button>
      </div>
    </div>`);
  const ins = [...app.querySelectorAll('.codein input')];
  const fill = (from, text) => {
    const chars = text.toUpperCase().split('').filter(c => ABC.includes(c));
    chars.forEach((c, k) => { if (ins[from + k]) ins[from + k].value = c; });
    ins[Math.min(5, from + chars.length)].focus();
  };
  ins.forEach((el, i) => {
    el.addEventListener('input', () => { const v = el.value; el.value = ''; if (v) fill(i, v); });
    el.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !el.value && i) { ins[i - 1].value = ''; ins[i - 1].focus(); e.preventDefault(); }
      if (e.key === 'Enter') joinTyped();
    });
    el.addEventListener('paste', e => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); });
  });
}
const joinTyped = () => {
  const code = [...app.querySelectorAll('.codein input')].map(i => i.value).join('');
  if (code.length !== 6) return toast('The code has 6 letters.');
  join(code, $('[data-act="join"]'));
};

async function create(btn) {
  btn && (btn.disabled = true);
  try { const { code } = await api('/game/rooms', {}); iris(btn, () => enterRoom(code)); }
  catch (e) { toast(e.message); if (e.status === 401) logout(); }
  finally { btn && (btn.disabled = false); }
}
async function join(code, from) {
  code = code.toUpperCase();
  try { await api(`/game/rooms/${code}/join`, {}); from ? iris(from, () => enterRoom(code)) : enterRoom(code); }
  catch (e) {
    toast(e.message);
    if (e.status === 401) return logout();
    history.replaceState(null, '', location.pathname); sessionStorage.removeItem('pg.current');
    if (S.key !== 'home') home();
  }
}

/* ---------------- being in a room ---------------- */
function enterRoom(code) {
  S.code = code; S.v = 0; S.st = null; S.key = '';
  sessionStorage.setItem('pg.current', code);
  history.replaceState(null, '', `?room=${code}`);
  mount('wait', `<div class="loading"><div class="spin"></div></div>`);
  loop(++S.poll);
}
function leaveRoom(goHome = true) {
  S.poll++; S.ctl?.abort();
  S.code = null; S.st = null; S.v = 0;
  sessionStorage.removeItem('pg.current');
  history.replaceState(null, '', location.pathname);
  if (goHome) home();
}
function gone(msg) { toast(msg); leaveRoom(true); }

async function loop(id) {
  let wait = 0;
  while (S.poll === id) {
    const ctl = new AbortController(); S.ctl = ctl;
    const t = setTimeout(() => ctl.abort(), 40000);
    try {
      const st = await api(`/game/rooms/${S.code}/state?v=${S.v}`, null, ctl.signal);
      if (S.poll !== id) return;
      if (S.offline) { S.offline = false; toast('Back online.'); }
      wait = 0;
      if (st.phase === 'kicked') return gone('The host removed you from the room.');
      if (st.phase === 'closed') return gone('The host closed the room.');
      S.v = st.v; S.off = st.now - Date.now();
      render(st);
    } catch (e) {
      if (S.poll !== id) return;
      if (e.status === 401) return logout();
      if (e.status === 404 || e.status === 403) return gone(e.message);
      if (!S.offline && wait > 1000) { S.offline = true; toast('Connection lost. Reconnecting...'); }
      wait = Math.min(5000, wait ? wait * 2 : 600);
      await sleep(wait);
    } finally { clearTimeout(t); }
  }
}
async function act(type, extra = {}) {
  try { await api(`/game/rooms/${S.code}/action`, { type, ...extra }); return true; }
  catch (e) { toast(e.message); return false; }
}

function render(st) {
  const prev = S.st; S.st = st;
  $('.sample')?.remove();
  if (st.product?.store === 'SAMPLE DATA') document.body.insertAdjacentHTML('beforeend', '<div class="sample">SAMPLE DATA, NOT REAL PRICES</div>');
  if (st.phase === 'lobby') return lobby(st);
  if (st.phase === 'loading') {
    // between rounds the next product is usually ready already, so keep the reveal on screen
    if (S.key.startsWith('reveal')) { const n = $('.next'); if (n) n.innerHTML = 'Getting the next product <span class="dots"><i></i><i></i><i></i></span>'; return; }
    return mount('loading', `<div class="loading"><div class="spin"></div><b>Finding a real product</b><p>Checking a verified price in an Israeli store</p></div>`);
  }
  if (st.phase === 'round') return staged('round-' + st.round, `<small>${h((CATS[st.product.category] || st.product.category).toUpperCase())}  ${st.round} / ${st.rounds}</small><b>ROUND ${st.round}</b>`, () => round(S.st));
  if (st.phase === 'reveal') return reveal(st);
  if (st.phase === 'final') return staged('final-' + st.v, `<small>${st.rounds} ROUNDS PLAYED</small><b>RESULTS</b>`, () => final(S.st));
}
// a new round or the final screen comes in behind the iris, with its title on the white
let pending = '';
function staged(key, say, draw) {
  if (S.key === key) return draw();
  if (pending) return;
  pending = key;
  iris(null, () => {
    pending = '';
    const st = S.st;
    if (st && (st.phase === 'round' ? 'round-' + st.round : st.phase === 'final' ? 'final-' + st.v : '') === key) draw();
    else if (st) render(st);
  }, say);
}

/* lobby */
const meP = st => st.players.find(p => p.id === st.me);
function lobby(st) {
  art(null);
  if (mount('lobby-' + st.code, `
    <div class="lobby">
      <div class="card roomcode">
        <div class="label">Room code</div>
        <div class="code">${st.code.split('').map(c => `<b class="well">${c}</b>`).join('')}</div>
        <div class="row">
          <button class="btn w" data-act="invite">${navigator.share ? I.share : I.copy}Invite friends</button>
          <button class="btn ghost" data-act="copycode">${I.copy}Copy code</button>
        </div>
      </div>
      <div class="card players">
        <div class="players-head"><b>Players</b><span class="label" id="count"></span></div>
        <div class="plist"></div>
      </div>
      <div class="card settings"></div>
    </div>`)) {
    api('/game/status').then(s => { S.ready = s.ready; if (S.st?.phase === 'lobby') lobby(S.st); }).catch(() => { });
  }
  $('#count').textContent = `${st.players.length} / 12`;
  keyed($('.plist'), st.players, p => `
    ${ava(p)}<span class="n">${h(p.name)}${p.id === st.me ? ' <span class="label">(you)</span>' : ''}</span>
    ${p.online ? '' : '<span class="off">away</span>'}
    ${p.host ? '<span class="host">HOST</span>' : ''}
    ${st.host && !p.host ? `<button class="kick" data-act="kick" data-id="${h(p.id)}" aria-label="Remove ${h(p.name)}">${I.x}</button>` : ''}`, 'p');
  const host = st.players.find(p => p.host);
  const s = $('.settings');
  s.setAttribute('aria-disabled', String(!st.host));
  s.innerHTML = `
    <div><div class="label" style="margin-bottom:8px">Rounds</div>
      <div class="seg well">${[3, 5, 10].map(n => `<button class="${st.rounds === n ? 'on' : ''}" data-act="rounds" data-n="${n}">${n}</button>`).join('')}</div></div>
    <div><div class="label" style="margin-bottom:8px">Products</div>
      <div class="chips">${st.categories.map(c => `<button class="${st.category === c ? 'on' : ''}" data-act="cat" data-c="${c}">${CATS[c] || h(c)}</button>`).join('')}</div></div>
    ${st.error ? `<div class="err">${h(st.error)}</div>` : ''}
    ${st.host && S.ready === false ? `<div class="note well">The price source isn't connected on the server yet. Add SERPAPI_KEY to the bot's .env and restart it.</div>` : ''}
    ${st.host
      ? `<div class="row"><button class="btn y big" data-act="start"${st.players.length < 1 ? ' disabled' : ''}>Start game</button><button class="btn ghost" data-act="close">Close room</button></div>`
      : `<div class="row" style="justify-content:space-between"><span class="wait">${h(host?.name || 'The host')} starts the game <span class="dots"><i></i><i></i><i></i></span></span><button class="btn ghost" data-act="leave">Leave</button></div>`}`;
}
// update a list in place so rows that stay don't flash
function keyed(box, items, html, cls) {
  const old = new Map([...box.children].map(c => [c.dataset.id, c]));
  items.forEach((it, i) => {
    let el = old.get(it.id);
    if (!el) { el = document.createElement('div'); el.className = cls; el.dataset.id = it.id; }
    old.delete(it.id);
    const inner = html(it, i);
    if (el._h !== inner) { el.innerHTML = inner; el._h = inner; }
    if (box.children[i] !== el) box.insertBefore(el, box.children[i] || null);
  });
  old.forEach(el => el.remove());
}

/* scores, with rows sliding to their new place */
function board(st, opts = {}) {
  const el = $('.lb'); if (!el) return;
  const before = new Map([...el.children].map(c => [c.dataset.id, c.getBoundingClientRect().top]));
  const list = [...st.players].sort((a, b) => b.score - a.score);
  keyed(el, list, (p, i) => `
    <span class="pos">${i + 1}</span>${ava(p)}<span class="n">${h(p.name)}</span>
    ${opts.plus && p.last ? `<span class="plus">+${p.last}</span>` : ''}
    ${st.phase === 'round' ? `<span class="st ${p.guessed ? 'ok' : ''}">${p.guessed ? I.check : ''}</span>` : ''}
    <span class="sc">${p.score}</span>`, 'lr');
  [...el.children].forEach((c, i) => {
    c.classList.toggle('me', c.dataset.id === st.me);
    c.classList.toggle('first', i === 0 && list[0].score > 0);
    const t = before.get(c.dataset.id);
    const d = t == null ? 0 : t - c.getBoundingClientRect().top;
    if (d) c.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
  const h4 = $('.board h4 span:last-child');
  if (h4) h4.textContent = st.phase === 'round' ? `${st.players.filter(p => p.guessed).length} of ${st.players.length} locked` : `Round ${st.round} of ${st.rounds}`;
}
const boardHTML = `<aside class="card board"><h4><span>Scores</span><span></span></h4><div class="lb"></div></aside>`;
const metaHTML = st => `<div class="meta">
  <div class="progress" aria-label="Round ${st.round} of ${st.rounds}">${Array.from({ length: st.rounds }, (_, i) => `<i class="${i + 1 < st.round ? 'done' : i + 1 === st.round ? 'now' : ''}"></i>`).join('')}<span>${st.round}/${st.rounds}</span></div>
  <span class="cat glass">${CATS[st.product.category] || h(st.product.category)}</span></div>`;
const RING = `<div class="ring" role="timer"><svg viewBox="0 0 76 76"><circle class="track" cx="38" cy="38" r="32"/><circle class="arc" cx="38" cy="38" r="32"/></svg><b>25</b></div>`;
const lockedHTML = v => `<div class="locked"><span>${I.check}Locked in</span><b>₪${money(v)}</b></div>`;

/* a round: picture, name, clock, your guess */
function round(st) {
  const p = st.product;
  art(p.image);
  if (mount('round-' + st.round, `
    <div class="game">
      <div class="stage">
        ${metaHTML(st)}
        <div class="card product">
          <div class="shot"><img src="${img(p.image)}" alt="${h(p.title)}" referrerpolicy="no-referrer"></div>
          <div class="info">
            <div class="info-top">
              <div>${p.brand ? `<div class="brandname">${h(p.brand)}</div>` : ''}<h1 class="title" dir="auto">${h(p.title)}</h1></div>
              ${RING}
            </div>
            ${p.store ? `<div class="store">Sold at ${h(p.store)}</div>` : ''}
            <div class="guess"></div>
          </div>
        </div>
      </div>
      ${boardHTML}
    </div>`)) {
    const g = $('.guess');
    g.innerHTML = `
      <label class="amount well"><span>₪</span><input id="amt" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Your guess in shekels"></label>
      <button class="btn y big" data-act="guess">Lock in</button>`;
    const inp = $('#amt');
    inp.addEventListener('input', () => {
      const raw = inp.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1');
      const [a, b] = raw.split('.');
      inp.value = (a ? Number(a).toLocaleString('en-US') : '') + (b !== undefined ? '.' + b.slice(0, 2) : '');
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') sendGuess(); });
    if (matchMedia('(pointer:fine)').matches) setTimeout(() => $('#amt')?.focus(), 900);
  }
  const mine = meP(st);
  if (mine?.guessed && !$('.locked')) $('.guess').innerHTML = lockedHTML(mine.guess);
  board(st);
}
async function sendGuess() {
  const inp = $('#amt'); if (!inp) return;
  const value = Number(inp.value.replace(/,/g, ''));
  if (!(value > 0)) { toast('Type a price in shekels first.'); inp.focus(); return; }
  const btn = $('[data-act="guess"]'); btn.disabled = true;
  if (await act('guess', { value })) {
    $('.guess').innerHTML = lockedHTML(value);
  } else btn.disabled = false;
}

/* the reveal: price counts up, everyone's guess slides onto the line */
function reveal(st) {
  const r = st.reveal, p = st.product;
  if (!mount('reveal-' + st.round, `
    <div class="game">
      <div class="stage reveal">
        ${metaHTML(st)}
        <div class="card price-card">
          <div class="rv">
            <div class="shot"><img src="${img(p.image)}" alt="" referrerpolicy="no-referrer"></div>
            <div>
              <div class="label">The real price</div>
              <div class="price" aria-label="₪${money(r.price)}"><span class="cur">₪</span>${money(r.price).split('').map(c => /\d/.test(c) ? reelHTML(c, 12) : `<span class="sep">${c}</span>`).join('')}</div>
              <div class="title" dir="auto">${h(p.title)}</div>
            </div>
          </div>
          <div class="line"></div>
          <div class="src">Price from ${r.link ? `<a href="${h(r.link)}" target="_blank" rel="noopener noreferrer">${h(r.source)}</a>` : h(r.source)}, checked at ${new Date(r.fetchedAt).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
        <div class="results"></div>
        <div class="next"></div>
      </div>
      ${boardHTML}
    </div>`)) { board(st); return; }

  board({ ...st, players: st.players.map(q => ({ ...q, score: q.score - q.last })) });
  const byId = Object.fromEntries(st.players.map(q => [q.id, q]));
  const res = r.results.filter(x => byId[x.id]);
  const none = st.players.filter(q => !r.results.some(x => x.id === q.id));

  art(p.image);
  // the reels stop one by one from the left, then the price lands and the guesses move onto the line
  const key = S.key;
  spin($('.price'), 900, 260, () => {
    if (S.key !== key) return;
    $('.price').classList.add('landed');
    $('.line .mark')?.classList.add('on');
    $('.line').querySelectorAll('.pin').forEach((el, i) => setTimeout(() => { el.style.left = el.dataset.left + '%'; }, 200 + i * 90));
    if (r.winners.includes(st.me)) setTimeout(() => confetti(110), 300);
    setTimeout(() => { if (S.key === key) board(S.st, { plus: true }); }, 900);
  });
  const landAt = (900 + ($('.price').querySelectorAll('.reel').length - 1) * 260) / 1000;

  // the line: log scale when guesses are far apart, so nobody's pin falls off
  const vals = [r.price, ...res.map(x => x.guess)];
  let lo = Math.min(...vals) * .85, hi = Math.max(...vals) * 1.15;
  const log = hi / lo > 4, f = v => log ? Math.log(v) : v;
  const pos = v => 4 + 92 * (f(v) - f(lo)) / (f(hi) - f(lo) || 1);
  const line = $('.line');
  line.innerHTML = `<div class="mark" style="left:${pos(r.price)}%"></div>` + res.map(x => `
    <div class="pin ${x.winner ? 'win' : ''}" data-left="${pos(x.guess)}" style="left:${pos(r.price)}%">${ava(byId[x.id])}<small>₪${money(x.guess)}</small></div>`).join('');

  $('.results').innerHTML = res.map((x, i) => {
    const off = Math.round(x.diff / r.price * 1000) / 10;
    return `<div class="res glass ${x.winner ? 'win' : ''}" style="animation-delay:${landAt + .5 + i * .08}s">
      ${ava(byId[x.id])}
      <div class="n">${h(byId[x.id].name)}${x.winner ? '<span class="badge">CLOSEST</span>' : ''}${x.spotOn ? '<span class="badge">SPOT ON</span>' : ''}
        <small>${x.diff === 0 ? 'exact price' : `off by ₪${money(Math.round(x.diff * 100) / 100)} (${off}%)`}</small></div>
      <span class="g">₪${money(x.guess)}</span><span class="pts">+${x.points}</span></div>`;
  }).join('') + none.map((q, i) => `<div class="res glass" style="animation-delay:${landAt + .5 + (res.length + i) * .08}s">${ava(q)}<div class="n">${h(q.name)}<small>no guess</small></div><span class="g">-</span><span class="pts">+0</span></div>`).join('');
}

/* end of the game */
function final(st) {
  const list = [...st.players].sort((a, b) => b.score - a.score);
  const top = list.filter(p => p.score === list[0].score);
  const names = top.map(p => h(p.name)).join(' & ');
  const order = [list[1], list[0], list[2]];
  art(null);
  if (mount('final-' + st.v, `
    <div class="final">
      <div><div class="label" style="margin-bottom:14px">${st.rounds} rounds played</div>
      <h2><em>${names}</em><br>${top.length > 1 ? 'tie for the win' : 'wins'}</h2></div>
      <div class="podium">${order.map((p, i) => p ? `
        <div class="step ${i === 1 ? 'first' : ''}">${ava(p)}<span class="n">${h(p.name)}</span><span class="sc">${p.score} pts</span><div class="block glass">${i === 1 ? 1 : i === 0 ? 2 : 3}</div></div>` : '<div class="step"></div>').join('')}</div>
      ${list.length > 3 ? `<div class="rest">${list.slice(3).map((p, i) => `<div class="lr"><span class="pos">${i + 4}</span>${ava(p)}<span class="n">${h(p.name)}</span><span class="sc">${p.score}</span></div>`).join('')}</div>` : ''}
      <div class="row" style="justify-content:center">
        ${st.host ? `<button class="btn y big" data-act="again">Play again</button>` : `<span class="wait">Waiting for the host to start another game <span class="dots"><i></i><i></i><i></i></span></span>`}
        <button class="btn ghost" data-act="leave">Leave room</button>
      </div>
    </div>`)) setTimeout(() => confetti(top.some(p => p.id === st.me) ? 220 : 120), 900);
}

/* the clock */
(function tick() {
  const st = S.st;
  if (st && st.deadline) {
    const left = Math.max(0, st.deadline - now());
    if (st.phase === 'round') {
      const ring = $('.ring');
      if (ring) {
        const sec = String(Math.ceil(left / 1000)), b = ring.querySelector('b');
        if (b.textContent !== sec) b.textContent = sec;
        ring.querySelector('.arc').style.strokeDashoffset = 201 * (1 - Math.min(1, left / 25000));
        ring.classList.toggle('low', left < 5000);
      }
      if (left <= 0) { const i = $('#amt'); if (i) i.disabled = true; }
    } else if (st.phase === 'reveal') {
      const n = $('.next');
      if (n) n.textContent = st.round >= st.rounds ? `Final scores in ${Math.ceil(left / 1000)}` : `Next product in ${Math.ceil(left / 1000)}`;
    }
  }
  requestAnimationFrame(tick);
})();

/* ---------------- clicks ---------------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const st = S.st;
  switch (b.dataset.act) {
    case 'play': return iris(b, () => S.user ? home() : login());
    case 'discord': return discordLogin();
    case 'devlogin': {
      const name = $('#devname').value.trim(); if (!name) return toast('Type a name.');
      try { const { session } = await api('/api/dev-login', { name }); setSession(session); afterLogin(); } catch (err) { toast(err.message); }
      return;
    }
    case 'logout': return logout();
    case 'create': return create(b);
    case 'join': return joinTyped();
    case 'invite': {
      const link = `${HOME}?room=${st.code}`;
      if (navigator.share) { try { await navigator.share({ title: 'PRICE GUESS', text: `Join my PRICE GUESS room: ${st.code}`, url: link }); } catch { } return; }
      await navigator.clipboard.writeText(link); return toast('Invite link copied.');
    }
    case 'copycode': await navigator.clipboard.writeText(st.code); return toast('Code copied.');
    case 'rounds': return act('settings', { rounds: Number(b.dataset.n) });
    case 'cat': return act('settings', { category: b.dataset.c });
    case 'start': b.disabled = true; if (!await act('start')) b.disabled = false; return;
    case 'kick': return act('kick', { id: b.dataset.id });
    case 'close': if (await act('close')) leaveRoom(true); return;
    case 'leave': await act('leave'); return leaveRoom(true);
    case 'again': return act('again');
    case 'guess': return sendGuess();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'devname') $('[data-act="devlogin"]').click(); });

function afterLogin() {
  const room = new URLSearchParams(location.search).get('room') || sessionStorage.getItem('pg.room');
  sessionStorage.removeItem('pg.room');
  S.key = '';
  if (room && /^[A-Z0-9]{6}$/i.test(room)) join(room); else home();
}

/* ---------------- start ---------------- */
(async function boot() {
  const hash = new URLSearchParams(location.hash.slice(1));
  const saved = localStorage.getItem('pg.session');
  if (saved && readSession(saved)) setSession(saved);
  if (hash.get('access_token') || hash.get('error')) {
    history.replaceState(null, '', location.pathname + location.search);
    if (hash.get('error')) { toast('Discord login was cancelled.'); }
    else if (hash.get('state') !== sessionStorage.getItem('pg.state')) { toast('That login didn\'t come from here. Try again.'); }
    else {
      try { const { session } = await api('/api/login', { access_token: hash.get('access_token') }); setSession(session); }
      catch (e) { toast(e.message); }
    }
    sessionStorage.removeItem('pg.state');
    if (S.user) {
      const room = sessionStorage.getItem('pg.room');
      if (room) history.replaceState(null, '', `?room=${room}`);
      return afterLogin();
    }
  }
  drawMe();
  const room = new URLSearchParams(location.search).get('room');
  if (!S.user) { landing(); return; }
  // a refresh or a dropped connection: go straight back to the room you were in
  const back = sessionStorage.getItem('pg.current');
  if (room || back) return join(room || back);
  landing();
})();

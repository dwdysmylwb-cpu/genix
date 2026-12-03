/* Genix Plugins: shared pieces for every page.
   - the store settings and the list of plugins
   - the plugin icons, drawn pixel by pixel here (no Mojang art)
   - the top bar and the footer, the same on every page */

/* ========= STORE SETTINGS ========= */
const STORE = {
  name: 'Genix Plugins',
  checkoutUrl: '',            // paste the checkout link (Lemon Squeezy, Gumroad...) to turn on Get PRO
  price: '$9.99',             // what the page shows for PRO
  discord: 'https://discord.gg/53HVuZ78bT',   // the server invite, never expires
  proApi: 'https://e4moq1lron.apps.bot-hosting.cloud',   // the bot: checks the PRO role and hands out PRO files
  discordClientId: '1577806432336875600',                 // the bot's Discord app, used for Log in with Discord
  updated: 'December 2, 2026' // date shown on the legal pages
};

/* every plugin. "file" is the .jar to download; empty while it isn't built yet */
const PLUGINS = [
  { name: 'GxHomes', color: 'green', cat: 'Essentials', icon: 'house', tier: 'free', file: 'downloads/GxHomes-1.0.0.jar',
    desc: 'Players save their own homes and teleport back with one command.', feat: ['/sethome', '/home', 'home limits', 'teleport delay'] },
  { name: 'GxSpawn', color: 'blue', cat: 'Essentials', icon: 'flag', tier: 'free', file: 'downloads/GxSpawn-1.0.0.jar',
    desc: 'Set the server spawn and send players there on join, death or command.', feat: ['/setspawn', '/spawn', 'cooldown', 'first join'] },
  { name: 'GxWelcome', color: 'pink', cat: 'Chat', icon: 'door', tier: 'free', file: 'downloads/GxWelcome-1.0.0.jar',
    desc: 'Join and leave messages, a big title for new players and a custom server list message.', feat: ['join messages', 'titles', 'colors', 'MOTD'] },
  { name: 'GxTpa', color: 'purple', cat: 'Essentials', icon: 'pearl', tier: 'free', file: 'downloads/GxTpa-1.0.0.jar',
    desc: 'Ask to teleport to a friend. They click accept or deny right in the chat.', feat: ['/tpa', '/tpahere', 'click to accept', '/back'] },
  { name: 'GxChat', color: 'sky', cat: 'Chat', icon: 'bubble', tier: 'free', file: 'downloads/GxChat-1.0.0.jar',
    desc: 'Rank tags in chat, @mentions with a sound, private messages and a spam filter.', feat: ['rank tags', '@mentions', '/msg', 'anti spam'] },
  { name: 'GxBoard', color: 'teal', cat: 'Chat', icon: 'board', tier: 'free', file: 'downloads/GxBoard-1.0.0.jar',
    desc: 'A side scoreboard and a tab list with money, kills, ping and players online.', feat: ['scoreboard', 'tab list', 'placeholders', 'no red numbers'] },
  { name: 'GxRTP', color: 'green', cat: 'Essentials', icon: 'compass', tier: 'free', file: 'downloads/GxRTP-1.0.0.jar',
    desc: 'Sends players to a random safe spot in the wild. Never in water or lava.', feat: ['/rtp', 'safe spots', 'per world', 'cooldown'] },
  { name: 'GxEconomy', color: 'orange', cat: 'Economy', icon: 'coin', tier: 'pro', file: '',
    desc: 'Money, a shop menu, /sell and a sell wand. Other plugins can use it through Vault.', feat: ['/pay', '/shop menu', 'sell wand', 'Vault'] },
  { name: 'GxCrates', color: 'red', cat: 'Fun', icon: 'chest', tier: 'pro', file: '',
    desc: 'Crates with an opening animation, keys and rewards you set up in a menu.', feat: ['animations', 'keys', 'rewards', 'holograms'] },
  { name: 'GxClaims', color: 'teal', cat: 'Protection', icon: 'shield', tier: 'pro', file: '',
    desc: 'Players claim land with a golden shovel and trust their friends.', feat: ['claim tool', 'trust', 'flags', 'border view'] },
  { name: 'GxKits', color: 'blue', cat: 'Essentials', icon: 'sword', tier: 'pro', file: '',
    desc: 'A kits menu with cooldowns and ranks. Make a new kit from your inventory with one command.', feat: ['kits menu', 'preview', 'cooldowns', '/kit create'] },
  { name: 'GxAuction', color: 'orange', cat: 'Economy', icon: 'gavel', tier: 'pro', file: '',
    desc: 'An auction house. Players sell items for money, others browse, sort and buy.', feat: ['/ah sell', 'sorting', 'tax', 'mailbox'] },
  { name: 'GxDaily', color: 'yellow', cat: 'Fun', icon: 'gift', tier: 'pro', file: '',
    desc: 'A reward every day. Come back 7 days in a row for the big one.', feat: ['7 day streak', 'money', 'items', 'commands'] }
];

/* ========= PIXELS ========= */
const PAL = {
  k: '#2b1d0e',                                   // outline
  g: '#5fa83a', G: '#3f7d23', l: '#8fd16a', m: '#4c9030',   // grass
  d: '#8b5a2b', D: '#5e3a1a', L: '#b07a45', e: '#734920',   // dirt
  w: '#fffdf7', W: '#e9e1cc',                     // white
  y: '#f1b52c', Y: '#b9821a', o: '#ffe08a',       // gold
  r: '#c94a3c', R: '#8e2f26',                     // red
  s: '#9aa3ab', S: '#6d757c', t: '#c9cfd4',       // stone
  b: '#4fa3e0', c: '#9fe3ff',                     // glass
  p: '#2fb39a', P: '#1a7a68', q: '#8ff0d8',       // ender pearl
  n: '#3a3f47'                                    // dark board
};

// the same "random" every time, so the shapes never change between visits
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

/* 16x16 icons, drawn by hand. Letters are colours from PAL, dots are empty */
const ART = {
  house: [
    '.......kk.......', '......kRRk......', '.....kRrrRk.....', '....kRrrrrRk....', '...kRrrrrrrRk...', '..kRrrrrrrrrRk..',
    '.kkkkkkkkkkkkkk.', '..kLLLLLLLLLLk..', '..kLkkkLLkkkLk..', '..kLkcbkLkcbLk..', '..kLkbbkLkbbLk..', '..kLkkkLLkkkLk..',
    '..kLLLLkkLLLLk..', '..kLLLLkdkLLLk..', '.kggggkkdkggggk.', '.kkkkkkkkkkkkkk.'],
  flag: [
    '...kk...........', '...kwkkkkkkk....', '...kwlggggggk...', '...kwgllgggggk..', '...kwglgggggGk..', '...kwgggggGGk...',
    '...kwggGGGkk....', '...kwkkkkk......', '...kwk..........', '...kwk..........', '...kwk..........', '..kkwkk.........',
    '.ksssssk........', '.kstttssk.......', '.kSSSSSSk.......', '.kkkkkkkk.......'],
  door: [
    '...kkkkkkkkkk...', '...kLLLLLLLLk...', '...kLDDDDDDLk...', '...kLDccbbDLk...', '...kLDcbbbDLk...', '...kLDbbbbDLk...',
    '...kLDDDDDDLk...', '...kLLLLLLLLk...', '...kLDDDDDDLk...', '...kLDLLLLDok...', '...kLDLLLLDyk...', '...kLDLLLLDLk...',
    '...kLDDDDDDLk...', '...kLLLLLLLLk...', '.kkkkkkkkkkkkkk.', '.kgggggggggggggk'],
  coin: [
    '.....kkkkkk.....', '...kkooooyykk...', '..koooyyyyyyYk..', '.kooyyyyyyyyyYk.', '.koyyyykkyyyyYk.', 'koyyyykyykyyyyYk',
    'koyyykyyyyyyyyYk', 'koyyykyykkkyyyYk', 'koyyykyyyykyyyYk', 'koyyyykyykyyyyYk', '.koyyyykkyyyyYk.', '.kyyyyyyyyyyyYk.',
    '..kyyyyyyyyyYYk.', '...kkYYYYYYkk...', '.....kkkkkk.....', '................'],
  chest: [
    '................', '..kkkkkkkkkkkk..', '.kLLLLLLLLLLLLk.', '.kLddddddddddLk.', '.kLdeeeeeeeedLk.', '.kDDDDDDDDDDDDk.',
    '.kkkkkkookkkkkk.', '.kLLLLkoyYkLLLk.', '.kLdddkyYYkdddk.', '.kLddddkkddddLk.', '.kLdeeeeeeeedLk.', '.kLddddddddddLk.',
    '.kDDDDDDDDDDDDk.', '.kkkkkkkkkkkkkk.', '................', '................'],
  shield: [
    '..kkkkkkkkkkkk..', '.kttttttttttSSk.', '.ktglggggggggSk.', '.ktgggggyggggSk.', '.ktggggyyyyggSk.', '.ktgggyyoyyggSk.',
    '.ktggggyyyyggSk.', '.ktgggggyggggSk.', '..ktgggggggggSk.', '..ktggggggggSk..', '...ktgggggGSk...', '....ktgggGSk....',
    '.....ktgGSk.....', '......kSSk......', '.......kk.......', '................'],
  pearl: [
    '................', '.....kkkkkk.....', '...kkqqppppkk...', '..kqqqpppppPPk..', '..kqqpppPPPpPk..', '.kqpppPkkkPppPk.',
    '.kpppPkPPPkPpPk.', '.kpppPkPqPkPpPk.', '.kpppPkPPPkPpPk.', '.kppppPkkkPppPk.', '..kpppPPPPpPPk..', '..kPpppppppPPk..',
    '...kkPPPPPPkk...', '.....kkkkkk.....', '................', '................'],
  bubble: [
    '................', '..kkkkkkkkkkkk..', '.kwwwwwwwwwwwWk.', '.kwwwwwwwwwwwWk.', '.kwgGwwgGwwgGWk.', '.kwGGwwGGwwGGWk.',
    '.kwwwwwwwwwwwWk.', '.kWWWWWWWWWWWWk.', '.kkkkkWkkkkkkkk.', '.....kWk........', '.....kk.........', '................',
    '................', '................', '................', '................'],
  board: [
    '................', '.kkkkkkkkkkkkkk.', '.knnnnnnnnnnnnk.', '.kngggggggnnnnk.', '.knnnnnnnnnnnnk.', '.knwwwwnnyyynnk.',
    '.knnnnnnnnnnnnk.', '.knwwwwwnnyynnk.', '.knnnnnnnnnnnnk.', '.knwwwnnnyyyynk.', '.knnnnnnnnnnnnk.', '.kkkkkkkkkkkkkk.',
    '.......kk.......', '......kssk......', '.....kssssk.....', '................'],
  compass: [
    '.....kkkkkk.....', '...kksssssskk...', '..kssWWWWWWssk..', '.ksWWWWWWWrrWsk.', '.ksWWWWWWrrrWsk.', 'ksWWWWWWrrrWWWsk',
    'ksWWWWWrrrWWWWsk', 'ksWWWWWkkWWWWWsk', 'ksWWWWWkkWWWWWsk', 'ksWWWWsssWWWWWsk', 'ksWWWsssWWWWWWsk', '.ksWWssWWWWWWsk.',
    '.ksWWWWWWWWWWsk.', '..kssWWWWWWssk..', '...kksssssskk...', '.....kkkkkk.....'],
  sword: [
    '.............kkk', '............kcck', '...........kcbk.', '..........kcbk..', '.........kcbk...', '........kcbk....',
    '.......kcbk.....', '..kk..kcbk......', '..kyYkcbk.......', '...kyYbk........', '...kDkYyk.......', '..kDk.kyk.......',
    '.kDk...kk.......', 'kDk.............', 'kk..............', '................'],
  gavel: [
    '................', '..kkkkkkkk......', '.kLLLLLLLLk.....', '.kyLLLLLLyk.....', '.kyddddddyk.....', '.kDDDDDDDDk.....',
    '..kkkkkkkk......', '.....kLk........', '......kLk.......', '.......kLk......', '........kLk.....', '.........kLk....',
    '..........kdk...', '......kkkkkkkkk.', '......ksssssssk.', '......kkkkkkkkk.'],
  gift: [
    '................', '....kk....kk....', '...kyyk..kyyk...', '....kyykkyyk....', '.kkkkkkyykkkkkk.', '.krrrrryyrrrrRk.',
    '.krrrrryyrrrrRk.', '.kkkkkkyykkkkkk.', '..krrrryyrrrRk..', '..krrrryyrrrRk..', '..krrrryyrrrRk..', '..krrrryyrrrRk..',
    '..krrrryyrrrRk..', '..kRRRRYYRRRRk..', '..kkkkkkkkkkkk..', '................']
};

function pixelSvg(name, cls = '') {
  const map = ART[name]; if (!map) return '';
  let r = '';
  map.forEach((row, y) => [...row].forEach((c, x) => { if (PAL[c]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`; }));
  return `<svg class="pixel ${cls}" viewBox="0 0 ${map[0].length} ${map.length}" aria-hidden="true">${r}</svg>`;
}

/* ========= TOP BAR AND FOOTER ========= */
const PAGES = [['index.html', 'Plugins'], ['index.html#pro', 'PRO'], ['tutorial.html', 'Guide'], ['about.html', 'About'], ['faq.html', 'FAQ'], ['contact.html', 'Contact'], [STORE.discord, 'Discord']];
const LOGO = 'img/logo.png';

// the bottom edge of the green top: uneven steps that drip down, never a straight line
function dripPath(w, seed, step = 16) {
  const rnd = seeded(seed), cols = Math.ceil(w / step) + 1, h = [];
  let cur = 16;
  for (let i = 0; i < cols; i++) {
    cur += [-8, 0, 0, 8][Math.floor(rnd() * 4)];
    cur = Math.max(8, Math.min(24, cur));
    let v = cur;
    if (rnd() < 0.09) v = 32 + Math.floor(rnd() * 3) * 8;   // a long drip now and then
    h.push(v);
  }
  return off => {
    let d = `M0 0H${w}V${h[cols - 1] + off}`;
    for (let i = cols - 1; i >= 0; i--) d += `H${i * step}V${h[i] + off}`;
    return d + 'H0Z';
  };
}
function drawDrip() {
  document.querySelectorAll('#nav .drip').forEach(svg => {
    const w = Math.max(320, Math.round(svg.getBoundingClientRect().width));
    const path = dripPath(w, 77);
    svg.setAttribute('viewBox', `0 0 ${w} 56`);
    svg.innerHTML = `<path d="${path(8)}" fill="var(--green-dk)"/><path d="${path(0)}" fill="var(--green)"/>`;
  });
}

function chrome() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const nav = document.getElementById('nav');
  if (nav) {
    const rnd = seeded(9);
    const specks = Array.from({ length: 22 }, () =>
      `<i${rnd() < 0.4 ? ' class="d"' : ''} style="left:${(rnd() * 100).toFixed(1)}%;top:${8 * Math.floor(rnd() * 9)}px"></i>`).join('');
    nav.innerHTML = `<div class="band"><div class="specks">${specks}</div><div class="wrap">
        <a class="brand" href="index.html"><img src="${LOGO}" alt="">Genix</a>
        <nav class="links">${PAGES.map(([h, t]) => `<a href="${h}"${h === here ? ' class="on"' : ''}${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`).join('')}</nav>
        <a class="bbtn white small" href="index.html#pro">Get PRO</a>
      </div></div><svg class="drip" preserveAspectRatio="none" aria-hidden="true"></svg>`;
    drawDrip();
    let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(drawDrip, 120); });
  }
  const foot = document.getElementById('foot');
  if (foot) foot.innerHTML = `<div class="wrap">
      <div class="fcol"><a class="brand" href="index.html"><img src="${LOGO}" alt="">Genix</a>
        <p>Plugins for Paper and Spigot servers. Made by Genix in Israel.</p></div>
      <div class="fcol"><b>Store</b><a href="index.html#plugins">Plugins</a><a href="index.html#pro">PRO</a><a href="pro.html">PRO downloads</a><a href="tutorial.html">Install guide</a><a href="faq.html">FAQ</a></div>
      <div class="fcol"><b>Genix</b><a href="about.html">About</a><a href="contact.html">Contact us</a><a href="${STORE.discord}" target="_blank" rel="noopener">Discord</a><a href="../">Genix</a></div>
      <div class="fcol"><b>Legal</b><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a><a href="cookies.html">Cookies</a></div>
    </div>
    <div class="wrap legal-line">
      <span>&copy; ${new Date().getFullYear()} Genix. All rights reserved.</span>
      <span>NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.</span>
    </div>`;
}
chrome();

/* things slide up into view as you scroll */
const revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { threshold: 0.12 });
function reveal() { document.querySelectorAll('.rv:not(.in)').forEach(el => revealIO.observe(el)); }
reveal();

/* a small popup */
function popup(title, text) {
  let m = document.getElementById('popup');
  if (!m) {
    m = document.createElement('div'); m.id = 'popup'; m.className = 'modal';
    m.innerHTML = `<div class="box panel" role="dialog"><img src="${LOGO}" alt=""><h3></h3><p></p><button class="bbtn dark" type="button">Okay</button></div>`;
    document.body.append(m);
    const close = () => m.classList.remove('open');
    m.querySelector('button').onclick = close;
    m.addEventListener('click', e => { if (e.target === m) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  m.querySelector('h3').textContent = title; m.querySelector('p').textContent = text;
  m.classList.add('open');
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

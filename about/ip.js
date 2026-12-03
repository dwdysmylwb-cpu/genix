'use strict';
// don't run inside someone else's page (GitHub Pages can't send frame-blocking headers, so do it here)
if (window.top !== window.self) {
  document.documentElement.textContent = '';
  try { window.top.location.replace(window.self.location.href); } catch { }
} else {
  const box = document.getElementById('ip');
  const IPV4 = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  const IPV6 = /^[0-9a-f:]{2,39}$/i;
  // only accept something that really is an IP address, whatever the lookup sends back
  const valid = ip => typeof ip === 'string' && (IPV4.test(ip) || (ip.includes(':') && IPV6.test(ip)));

  const get = url => fetch(url, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal: AbortSignal.timeout(6000) })
    .then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(j => { if (!valid(j && j.ip)) throw 0; return j.ip; });

  const show = text => { box.textContent = text; box.className = text.includes(':') ? 'v6' : ''; };

  get('https://api.ipify.org?format=json')
    .catch(() => get('https://api64.ipify.org?format=json'))
    .then(show)
    .catch(() => show('No connection'));
}

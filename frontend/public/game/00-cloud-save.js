// Load the saved game from the backend before the game starts, then send changes back.
// If there is no backend, the game still saves in this browser only.
(() => {
  const KEY = 'manpura-save', URL = '/api/save';
  if (!location.protocol.startsWith('http')) return;
  let online = false, last = '';
  try {
    const q = new XMLHttpRequest();
    q.open('GET', URL, false);
    q.send();
    if (q.status === 200) {
      online = true;
      if (q.responseText !== '{}') { localStorage.setItem(KEY, q.responseText); last = q.responseText; }
    }
  } catch (e) {}
  if (!online) return;
  const push = () => {
    let now = null;
    try { now = localStorage.getItem(KEY); } catch (e) {}
    if (!now || now === last) return;
    fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: now, keepalive: true })
      .then(r => { if (r.ok) last = now; })
      .catch(() => {});
  };
  setInterval(push, 3000);
  addEventListener('pagehide', push);
})();

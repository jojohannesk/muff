/* Offline: Audio aus dem Speicher, alles andere erst aus dem Netz (damit Updates sofort ankommen). */
importScripts('content.js');
const SHELL = 'muff-shell-1', AUDIO = 'muff-audio-1';
const FILES = ['./', 'index.html', 'style.css', 'muff.js', 'content.js', 'app.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'aufnahmen.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('muff-') && ![SHELL, AUDIO].includes(x)).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('message', e => { if (e.data === 'audio') e.waitUntil((async () => {
  const c = await caches.open(AUDIO), have = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/').pop()));
  const all = UNITS.flatMap(u => [...u.list, ...u.lines]).map(x => x.id + '.m4a').filter(f => !have.has(f));
  for (let i = 0; i < all.length; i += 6) await Promise.all(all.slice(i, i + 6).map(f => c.add('audio/' + f).catch(() => { })));
})()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('studio.html')) return;
  const audio = u.pathname.endsWith('.m4a');
  e.respondWith((async () => {
    const c = await caches.open(audio ? AUDIO : SHELL);
    if (audio) { const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; }
    try { const r = await fetch(e.request); if (r.status === 200) c.put(u.origin + u.pathname, r.clone()); return r; }
    catch (x) { const hit = await c.match(u.origin + u.pathname); if (hit) return hit; throw x; }
  })());
});

// Left 2 Die — service worker: deixa instalar como app (tela cheia de verdade no celular) e jogar sem internet.
// Rede primeiro (sempre pega a versão nova); sem rede, usa o que ficou guardado.
const CACHE = 'l2d-234944a5';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.location.origin) || new URL(r.url).pathname.startsWith('/api/')) return;   // a API nunca vem do cache
  e.respondWith(fetch(r).then(res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))));
});

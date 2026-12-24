/* studio-hangul · ハングルマスター — service worker (offline-first app shell + 72 audio clips) */
const CACHE = 'studio-hangul-hangul-master-v6';

const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

const AUDIO = [
  'audio/a.mp3', 'audio/ae.mp3', 'audio/anjayo.mp3', 'audio/ba.mp3', 'audio/banana.mp3',
  'audio/bang.mp3', 'audio/bap.mp3', 'audio/cha.mp3', 'audio/chijeu.mp3', 'audio/da.mp3',
  'audio/e.mp3', 'audio/eo.mp3', 'audio/eomeoni.mp3', 'audio/eopseoyo.mp3', 'audio/eu.mp3',
  'audio/ga.mp3', 'audio/gae.mp3', 'audio/gagu.mp3', 'audio/gim.mp3', 'audio/gimbap.mp3',
  'audio/god.mp3', 'audio/gonghang.mp3', 'audio/gudu.mp3', 'audio/guk.mp3',
  'audio/gwaenchanayo.mp3', 'audio/ha.mp3', 'audio/hakgyo.mp3', 'audio/hoesa.mp3',
  'audio/i.mp3', 'audio/ilgeoyo.mp3', 'audio/itda.mp3', 'audio/ja.mp3', 'audio/jja.mp3',
  'audio/ka.mp3', 'audio/keopi.mp3', 'audio/kka.mp3', 'audio/kkot.mp3', 'audio/kkoti.mp3',
  'audio/ma.mp3', 'audio/moja.mp3', 'audio/mul.mp3', 'audio/na.mp3', 'audio/nat.mp3',
  'audio/neolbeoyo.mp3', 'audio/nun.mp3', 'audio/o.mp3', 'audio/oppa.mp3', 'audio/osi.mp3',
  'audio/ot.mp3', 'audio/pa.mp3', 'audio/ppa.mp3', 'audio/ra.mp3', 'audio/sa.mp3',
  'audio/saja.mp3', 'audio/salm.mp3', 'audio/sireoyo.mp3', 'audio/ssa.mp3', 'audio/ta.mp3',
  'audio/tta.mp3', 'audio/u.mp3', 'audio/ui.mp3', 'audio/wa.mp3', 'audio/wae.mp3',
  'audio/wi.mp3', 'audio/wo.mp3', 'audio/ya.mp3', 'audio/yae.mp3', 'audio/ye.mp3',
  'audio/yeo.mp3', 'audio/yeohaeng.mp3', 'audio/yo.mp3', 'audio/yu.mp3'
];

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const urls = CORE.concat(AUDIO);
    await Promise.all(urls.map(async (u) => {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (res && res.ok) await cache.put(u, res);
      } catch (e) { /* one miss must not fail the whole install */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  /* page navigations: network-first, fall back to the cached app shell.
     Deep links arrive as ?day=05&tab=quiz (query string), so the offline
     fallback looks up the cached ./index.html ignoring any search string. */
  if (req.mode === 'navigate') {
    ev.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put('./index.html', fresh.clone()).catch(() => {});
        return fresh;
      } catch (e) {
        const shell = (await cache.match('./index.html', { ignoreSearch: true }))
          || (await cache.match('./index.html'))
          || (await cache.match('./', { ignoreSearch: true }))
          || (await cache.match(req, { ignoreSearch: true }))
          || (await caches.match('./index.html', { ignoreSearch: true }));
        return shell || Response.error();
      }
    })());
    return;
  }

  /* audio range requests (iOS Safari): network first, cached full file as fallback */
  if (req.headers.has('range')) {
    ev.respondWith((async () => {
      try {
        return await fetch(req);
      } catch (e) {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req.url);
        if (hit) return hit;
        throw e;
      }
    })());
    return;
  }

  /* everything else same-origin: cache-first, fill cache on miss */
  ev.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (e) {
      return Response.error();
    }
  })());
});

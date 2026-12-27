/* studio-hangul · ハングルマスター v7.3 無料体験版 (Day 01–10) — service worker
   caches (app prefix hm- only):
     hm-shell-v7.3-trial10  app shell + content/part1.json (Day 01–10) + icons
     hm-p1-media-v2         Day 01–10 audio (48) + watercolor pronunciation art (16 WebP)
   Day 11–49 (content/part2-4.json, audio/p2-p4) are NOT part of this public build.
   On activate, any old hm- cache (hm-shell-v7.2, hm-p1-media-v1, hm-p2..p4-audio-v1, ...) is deleted.
   Google Input Tools handwriting API (inputtools.google.com) is never cached:
   it is cross-origin POST and passes straight through to the network.
   Required files (shell + Day 01–10 media) abort the install when any fetch fails. */
const PREFIX = 'hm-';
const CACHE_SHELL = 'hm-shell-v7.3-trial10';
const CACHE_P1 = 'hm-p1-media-v2';
const KNOWN = [CACHE_SHELL, CACHE_P1];

const CORE = [
  './',
  './index.html',
  './manifest.json',
  './content/part1.json',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

const P1_MEDIA = [
  './audio/a.mp3',
  './audio/ae.mp3',
  './audio/ba.mp3',
  './audio/banana.mp3',
  './audio/cha.mp3',
  './audio/chijeu.mp3',
  './audio/da.mp3',
  './audio/e.mp3',
  './audio/eo.mp3',
  './audio/eomeoni.mp3',
  './audio/eu.mp3',
  './audio/ga.mp3',
  './audio/gae.mp3',
  './audio/gagu.mp3',
  './audio/gudu.mp3',
  './audio/ha.mp3',
  './audio/hoesa.mp3',
  './audio/i.mp3',
  './audio/ja.mp3',
  './audio/jja.mp3',
  './audio/ka.mp3',
  './audio/keopi.mp3',
  './audio/kka.mp3',
  './audio/ma.mp3',
  './audio/moja.mp3',
  './audio/na.mp3',
  './audio/o.mp3',
  './audio/oppa.mp3',
  './audio/pa.mp3',
  './audio/ppa.mp3',
  './audio/ra.mp3',
  './audio/sa.mp3',
  './audio/saja.mp3',
  './audio/ssa.mp3',
  './audio/ta.mp3',
  './audio/tta.mp3',
  './audio/u.mp3',
  './audio/ui.mp3',
  './audio/wa.mp3',
  './audio/wae.mp3',
  './audio/wi.mp3',
  './audio/wo.mp3',
  './audio/ya.mp3',
  './audio/yae.mp3',
  './audio/ye.mp3',
  './audio/yeo.mp3',
  './audio/yo.mp3',
  './audio/yu.mp3',
  './assets/pron/cons-alveolar.webp',
  './assets/pron/cons-back.webp',
  './assets/pron/cons-flap.webp',
  './assets/pron/cons-hiss.webp',
  './assets/pron/cons-lips.webp',
  './assets/pron/cons-open.webp',
  './assets/pron/vowel-a.webp',
  './assets/pron/vowel-eo.webp',
  './assets/pron/vowel-eu.webp',
  './assets/pron/vowel-i.webp',
  './assets/pron/vowel-o.webp',
  './assets/pron/vowel-u.webp',
  './assets/pron/vowel-ya.webp',
  './assets/pron/vowel-yeo.webp',
  './assets/pron/vowel-yo.webp',
  './assets/pron/vowel-yu.webp'
];

async function cacheAllStrict(cacheName, urls) {
  const cache = await caches.open(cacheName);
  for (const u of urls) {
    const res = await fetch(new Request(u, { cache: 'reload' }));
    if (!res || !res.ok) throw new Error('precache failed: ' + u + ' ' + (res ? res.status : ''));
    await cache.put(u, res);
  }
}

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    /* required: any failure aborts the install (old cache stays active) */
    await cacheAllStrict(CACHE_SHELL, CORE);
    await cacheAllStrict(CACHE_P1, P1_MEDIA);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k.indexOf(PREFIX) === 0 && KNOWN.indexOf(k) === -1)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  /* Google Input Tools handwriting API: always pass straight to the network — never cache */
  if (url.hostname === 'inputtools.google.com') return;
  if (url.origin !== self.location.origin) return;

  /* page navigations: network-first, fall back to the cached app shell */
  if (req.mode === 'navigate') {
    ev.respondWith((async () => {
      const cache = await caches.open(CACHE_SHELL);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put('./index.html', fresh.clone()).catch(() => {});
        return fresh;
      } catch (e) {
        const shell = (await cache.match('./index.html', { ignoreSearch: true }))
          || (await cache.match('./', { ignoreSearch: true }))
          || (await caches.match('./index.html', { ignoreSearch: true }));
        return shell || Response.error();
      }
    })());
    return;
  }

  /* audio range requests (iOS Safari): network first; offline → proper 206 slice from cache */
  if (req.headers.has('range')) {
    ev.respondWith((async () => {
      try {
        return await fetch(req);
      } catch (e) {
        const hit = await caches.match(req.url, { ignoreSearch: true });
        if (!hit) throw e;
        try {
          const buf = await hit.arrayBuffer();
          const total = buf.byteLength;
          const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
          let start = m && m[1] ? parseInt(m[1], 10) : 0;
          let end = m && m[2] ? parseInt(m[2], 10) : total - 1;
          if (isNaN(start) || start < 0) start = 0;
          if (isNaN(end) || end >= total) end = total - 1;
          if (start > end) start = 0;
          const chunk = buf.slice(start, end + 1);
          return new Response(chunk, {
            status: 206,
            statusText: 'Partial Content',
            headers: {
              'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
              'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
              'Content-Length': String(chunk.byteLength),
              'Accept-Ranges': 'bytes'
            }
          });
        } catch (e2) {
          return hit;
        }
      }
    })());
    return;
  }

  /* everything else same-origin: cache-first across hm- caches, then network */
  ev.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: false });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        const shell = await caches.open(CACHE_SHELL);
        shell.put(req, res.clone()).catch(() => {});
      }
      return res;
    } catch (e) {
      return Response.error();
    }
  })());
});

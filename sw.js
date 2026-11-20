/* Japanese Notebook Dojo service worker.
   Bump VERSION whenever you change any file in APP, so installed copies pick up the update. */
const VERSION = 'v1.0.0';
const APP = `dojo-app-${VERSION}`;
const FONTS = 'dojo-fonts';
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Klee+One:wght@400;600&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap';

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon-32.png',
  './icons/icon-192.png',
  './icons/maskable-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP);
    await cache.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    // Warm the font stylesheet so the first offline launch still looks right. Never block install on it.
    try {
      const fonts = await caches.open(FONTS);
      if (!(await fonts.match(FONT_CSS))) {
        const res = await fetch(FONT_CSS, { mode: 'cors', credentials: 'omit' });
        if (res.ok) await fonts.put(FONT_CSS, res);
      }
    } catch (e) { /* offline during install: fonts get cached on first online use */ }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('dojo-app-') && k !== APP).map(k => caches.delete(k)));
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.disable(); } catch (e) {}
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve from cache, refresh in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(event, FONTS));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Page loads: the app is a single page with hash routes, so always answer with the cached shell.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(APP);
      const hit = await cache.match('./index.html');
      if (hit) return hit;
      try { return await fetch(req); } catch (e) { return new Response('Offline', { status: 503 }); }
    })());
    return;
  }

  // App files: cache first, then network (and keep a copy).
  event.respondWith((async () => {
    const cache = await caches.open(APP);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      return new Response('', { status: 504 });
    }
  })());
});

async function staleWhileRevalidate(event, name) {
  const req = event.request;
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => {
    if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
    return res;
  }).catch(() => null);
  event.waitUntil(net);
  if (hit) return hit;
  const res = await net;
  return res || new Response('', { status: 504 });
}

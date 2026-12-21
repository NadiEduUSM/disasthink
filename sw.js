/* DISASTHINK — Service Worker
 * Menyimpan fail aplikasi (HTML, lib/, ikon, CDN) supaya permainan dibuka pantas
 * dan masih boleh dimainkan apabila internet lemah. Data murid (Google Apps Script)
 * TIDAK disimpan di sini — jawapan dihantar terus atau melalui baris gilir dalam aplikasi.
 * Tukar CACHE apabila mengemas kini fail supaya salinan lama dibuang.
 */
const CACHE = 'disasthink-v2';
const CORE = [
  './', './index.html', './manifest.json',
  './lib/three.min.js', './lib/OrbitControls.js', './lib/tailwind-offline.css',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;                                   // POST ke Apps Script: terus ke rangkaian
  const url = new URL(req.url);
  if (/(^|\.)script\.google\.com$|googleusercontent\.com$/.test(url.hostname)) return;

  // Halaman HTML: rangkaian dahulu (sentiasa versi terkini), salinan simpanan jika luar talian
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'))) {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Fail lain (lib/, ikon, CDN, fon): guna simpanan, kemas kini di latar belakang
  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});

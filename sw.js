// Chirp offline cache. Raise VERSION whenever index.html changes, so installed copies update.
const VERSION = "chirp-v9";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !font) return;
  // the page itself: network first, so a new version arrives when online; everything else: cache first
  const page = e.request.mode === "navigate";
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(e.request, {ignoreSearch: page});
    if (hit && !page) return hit;
    try { const res = await fetch(e.request); if (res.ok || res.type === "opaque") cache.put(e.request, res.clone()); return res; }
    catch (err) { return hit || cache.match("index.html"); }
  })());
});

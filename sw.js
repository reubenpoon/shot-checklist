// Offline copy of the checklist. Bump V (and VER in index.html) whenever index.html changes.
const V = "shots-v13";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png"];

// cache: "reload" skips the browser's HTTP cache (GitHub Pages sends max-age=600),
// so a new version never saves a stale copy of the page under its new name.
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith("shots-") && k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Saved copy first, so it opens instantly with no signal.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))
  );
});

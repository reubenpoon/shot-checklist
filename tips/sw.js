// Offline copy of the quick tips page. build.py --bump raises V (and VER in index.html) together.
const V = "tips-v4";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png"];

// cache: "reload" skips the browser's HTTP cache (GitHub Pages sends max-age=600).
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

// Only this page's old caches: the shot checklist shares the origin and its cache must survive.
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith("tips-") && k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Saved copy first, from this page's own cache, so it opens instantly with no signal.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request))
  );
});

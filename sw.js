const CACHE = "open-media-v75";
const SHELL = [
  "./",
  "./index.html",
  "./admin/",
  "./admin/index.html",
  "./assets/style.css",
  "./assets/app.js",
  "./assets/admin.js",
  "./assets/default-cover.svg",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Only handle same-origin GET requests; audio streams go straight to the source.
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;

  // Catalog and pages: network first so new tracks show up, cache as fallback.
  if (url.pathname.endsWith("tracks.json") || event.request.mode === "navigate") {
    // Cache under the bare path: the app adds ?v=<timestamp> to tracks.json,
    // so matching the full request offline would never hit.
    const cacheKey = url.pathname.endsWith("tracks.json") ? url.pathname : event.request;
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(cacheKey, copy));
          return res;
        })
        .catch(() => caches.match(cacheKey, { ignoreSearch: true }))
    );
    return;
  }

  // Static assets: network first so updates apply immediately, cache as fallback.
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

const CACHE = "open-media-v133";
const IMAGE_CACHE = "open-media-images";
const IMAGE_LIMIT = 90;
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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== IMAGE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  // Cover images (usually cross-origin): cache-first so they show offline
  // and repeat views are instant. Audio streams are never cached.
  if (event.request.destination === "image" && url.origin !== self.location.origin) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) =>
        cache.match(event.request).then((hit) => {
          if (hit) return hit;
          return fetch(event.request).then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              const copy = res.clone();
              cache.put(event.request, copy).then(() =>
                cache.keys().then((keys) => {
                  if (keys.length > IMAGE_LIMIT) {
                    return Promise.all(keys.slice(0, keys.length - IMAGE_LIMIT)
                      .map((k) => cache.delete(k)));
                  }
                })).catch(() => {});
            }
            return res;
          });
        })
      )
    );
    return;
  }
  // Only handle same-origin GET requests; audio streams go straight to the source.
  if (url.origin !== self.location.origin) return;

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

const CACHE = "open-media-v259";
const IMAGE_CACHE = "open-media-images";
const IMAGE_LIMIT = 90;
const SHELL = [
  "./",
  "./index.html",
  "./admin/",
  "./admin/index.html",
  "./assets/style.css",
  "./assets/site.css",
  "./assets/app.js",
  "./assets/admin.js",
  "./assets/default-cover.svg",
  "./assets/logo-om.svg",
  "./assets/record-hero.webp",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await cache.addAll(SHELL);
      await cache.add("./tracks.json").catch(() => {});
      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("open-media-v") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || ["audio", "video"].includes(event.request.destination)) return;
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

  // Use the precached paths for offline navigations and versioned app assets.
  const isCatalog = url.pathname.endsWith("/tracks.json");
  const isVersionedAsset = ["style", "script"].includes(event.request.destination) &&
    url.searchParams.has("v");
  const cacheKey = isCatalog ? url.pathname : event.request;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok && res.status !== 206) {
          const copy = res.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(cacheKey, copy)).catch(() => {}));
        }
        return res;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE);
        const response = await cache.match(cacheKey, {
          ignoreSearch: isVersionedAsset || event.request.mode === "navigate",
        });
        return response || Response.error();
      })
  );
});

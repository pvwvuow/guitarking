/* GuitarKing service worker.
   HTML is network-first so a new publish is never masked by cached
   markup pointing at deleted chunks; hashed _next assets and images
   are stale-while-revalidate. Bump VERSION to drop old caches. */
const VERSION = "gk-v13";
const STATIC_CACHE = VERSION + "-static";
const RUNTIME_CACHE = VERSION + "-runtime";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(["./", "./manifest.webmanifest", "./emblem.svg"]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isHTML = request.mode === "navigate" || (request.headers.get("accept") || "").includes("text/html");
  if (isHTML) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
          return res;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("./")))
    );
    return;
  }

  /* Artist avatars/wallpapers are replaced in place at the same URL;
     network-first so a corrected photo shows immediately, cache only
     as offline fallback. */
  if (url.pathname.includes("/artists/")) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  const cacheFirst = url.pathname.includes("/_next/static/") ||
    /\.(?:png|jpe?g|webp|svg|woff2?|css|js)$/.test(url.pathname);
  if (cacheFirst) {
    /* Stale-while-revalidate: a replaced image at the same URL (e.g. an
       artist wallpaper) must not stay stale forever; serve the cache
       instantly and refresh it in the background for the next visit. */
    event.respondWith(
      caches.match(request).then((hit) => {
        const network = fetch(request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
          }
          return res;
        });
        if (hit) {
          event.waitUntil(network.catch(() => {}));
          return hit;
        }
        return network;
      })
    );
  }
});

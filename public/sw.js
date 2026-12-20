/* GuitarKing service worker.
   HTML is network-first so a new publish is never masked by cached
   markup pointing at deleted chunks; hashed _next/static assets are
   cache-first; everything else network-first (no-cache). Bump VERSION to drop old caches. */
const VERSION = "gk-v32";
const STATIC_CACHE = VERSION + "-static";
const RUNTIME_CACHE = VERSION + "-runtime";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => Promise.all(["./", "./manifest.webmanifest", "./emblem.svg"].map((u) =>
        fetch(u, { cache: "no-cache" }).then((res) => { if (res.ok) return cache.put(u, res); }))))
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
      fetch(request, { cache: "no-cache" })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
          }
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

  /* Cache-first ONLY for hashed _next/static assets (immutable by
     name). Everything else (images, manifest, icons replaced in
     place at the same URL) is network-first so a normal refresh
     always shows the latest publish; cache is offline fallback. */
  if (url.pathname.includes("/_next/static/")) {
    event.respondWith(
      /* match ONLY current-version caches: caches.match() searches old
         versions too and could serve a stale chunk set after publish */
      caches.open(RUNTIME_CACHE).then((cache) => cache.match(request)).then((hit) => {
        if (hit) return hit;
        return fetch(request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
          }
          return res;
        });
      })
    );
    return;
  }
  event.respondWith(
    fetch(request, { cache: "no-cache" })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request))
  );
});
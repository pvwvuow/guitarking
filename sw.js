/* GuitarKing service worker.
   HTML is network-first so a new publish is never masked by cached
   markup pointing at deleted chunks; hashed _next/static assets are
   cache-first; everything else network-first. Bump VERSION to drop
   old caches. Audit 2026-12-22: range requests bypass the worker,
   runtime/static caches are bounded, and offline fallbacks only
   ever read the CURRENT version's caches. */
const VERSION = "gk-v184";
const STATIC_CACHE = VERSION + "-static";
const RUNTIME_CACHE = VERSION + "-runtime";
const MAX_RUNTIME_ENTRIES = 80;
const MAX_STATIC_ENTRIES = 160;

async function trimCache(name, max) {
  try {
    const cache = await caches.open(name);
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
  } catch {}
}

async function putBounded(name, max, request, response) {
  if (!response || response.status !== 200) return;
  try {
    const cache = await caches.open(name);
    await cache.put(request, response);
    await trimCache(name, max);
  } catch {}
}

/* Version-scoped match: caches.match() searches old versions too
   and could serve previous-generation HTML/chunks after a publish. */
async function matchCurrent(request) {
  for (const name of [STATIC_CACHE, RUNTIME_CACHE]) {
    try {
      const hit = await (await caches.open(name)).match(request);
      if (hit) return hit;
    } catch {}
  }
  return undefined;
}

/* Cache key without the one-off gk-reload cache-buster, so reload
   variants do not pile up as separate runtime entries. */
function cacheKey(request) {
  const url = new URL(request.url);
  if (!url.searchParams.has("gk-reload")) return request;
  url.searchParams.delete("gk-reload");
  return new Request(url.toString(), { headers: request.headers });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => Promise.allSettled(["./", "./manifest.webmanifest", "./emblem.svg"].map((u) =>
        fetch(u, { cache: "no-cache" }).then((res) => { if (res.ok) return cache.put(u, res); }))))
      .catch(() => {})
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

/* Version handshake (Mohammad 2026-12-24): a stale controller can
   serve old HTML/JS chunks (old chord sheet) while artist images,
   fetched network-first, already show the new publish — mixed
   old/new. The page asks its controller for VERSION and compares
   with a fresh /sw.js fetch; mismatch forces update + reload. */
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "gk-version" && event.ports[0]) {
    event.ports[0].postMessage({ version: VERSION });
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  /* Range requests (audio seeking / media): never intercept —
     cache.put on a 206 rejects and full-file media caching is
     wasteful. Let the network answer them directly. */
  if (request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const key = cacheKey(request);

  const isHTML = request.mode === "navigate" || (request.headers.get("accept") || "").includes("text/html");
  if (isHTML) {
    event.respondWith(
      fetch(request.url, { cache: "reload", credentials: "same-origin" })
        .then((res) => {
          if (res.ok) putBounded(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES, key, res.clone());
          return res;
        })
        /* gk-v183: one transient fetch failure must not read as
           "offline" (Capacitor then traps the app on error.html
           while the user HAS internet). Retry once past caches,
           then cached copy, then a last network attempt. */
        .catch(() => fetch(request.url, { cache: "no-store", credentials: "same-origin" }))
        .then((res) => {
          if (res && res.ok) putBounded(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES, key, res.clone());
          return res;
        })
        .catch(async () => (await matchCurrent(key)) || (await matchCurrent("./")) || fetch(request))
    );
    return;
  }

  /* Artist avatars/wallpapers are replaced in place at the same URL;
     network-first so a corrected photo shows immediately, cache only
     as offline fallback. */
  if (url.pathname.includes("/artists/")) {
    event.respondWith(
      fetch(request.url, { cache: "no-cache", credentials: "same-origin" })
        .then((res) => {
          if (res.ok) putBounded(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES, key, res.clone());
          return res;
        })
        .catch(() => matchCurrent(key))
    );
    return;
  }

  /* Cache-first ONLY for hashed _next/static assets (immutable by
     name), matched in the current version's static cache only.
     Everything else (images, manifest, icons replaced in place at
     the same URL) is network-first so a normal refresh always
     shows the latest publish; cache is offline fallback. */
  if (url.pathname.includes("/_next/static/")) {
    event.respondWith(
      caches.open(STATIC_CACHE).then((cache) => cache.match(key)).then((hit) => {
        if (hit) return hit;
        return fetch(request).then((res) => {
          if (res.ok) putBounded(STATIC_CACHE, MAX_STATIC_ENTRIES, key, res.clone());
          return res;
        });
      })
    );
    return;
  }
  /* RSC payloads (.txt) and JSON data carry chord/catalogue data:
     reload past the HTTP cache so a publish never mixes new images
     with an old sheet. Other same-URL assets revalidate. */
  const isData = /\.(txt|json)$/.test(url.pathname) || url.pathname.includes("/api/");
  event.respondWith(
    fetch(request.url, { cache: isData ? "reload" : "no-cache", credentials: "same-origin" })
      .then((res) => {
        if (res.ok) putBounded(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES, key, res.clone());
        return res;
      })
      .catch(() => matchCurrent(key))
  );
});

const CACHE_NAME = "lamha-v1";
const PRECACHE_ASSETS = [
  "/",
  "/index.html",
  "/theme.js",
  "/manifest.json",
  "/favicon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
];

// Vite emits hashed files under /assets/ and references them from the
// served index.html. Parse those URLs so the whole app shell can be
// precached and the app works offline from the very first visit.
const ASSET_PATTERN = /\/assets\/[^"'\s]+/g;

async function precacheAppShell() {
  const cache = await caches.open(CACHE_NAME);
  // Add each asset individually so one missing file can't abort the install.
  await Promise.all(PRECACHE_ASSETS.map((u) => cache.add(u).catch(() => {})));
  try {
    const res = await fetch("/", { cache: "no-cache" });
    if (res.ok) {
      const html = await res.text();
      const urls = html.match(ASSET_PATTERN) || [];
      await Promise.all(urls.map((u) => cache.add(u).catch(() => {})));
    }
  } catch {
    // The manually precached shell above still provides basic offline use.
  }
}

async function currentAssetUrls() {
  try {
    const res = await fetch("/", { cache: "no-cache" });
    if (res.ok) {
      const html = await res.text();
      return html.match(ASSET_PATTERN) || [];
    }
  } catch {
    return [];
  }
  return [];
}

self.addEventListener("install", (e) => {
  e.waitUntil(precacheAppShell());
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
      // Drop hashed assets from previous deploys that are no longer
      // referenced, so the runtime cache doesn't grow without bound.
      // Only prune when the current asset set is known; if the network
      // check fails, keep everything (stale entries are safer than
      // deleting live ones). Same-origin entries only — cross-origin
      // cached responses (e.g. Google Fonts) are always kept.
      const assetUrls = await currentAssetUrls();
      if (assetUrls.length > 0) {
        const keep = new Set([...PRECACHE_ASSETS, ...assetUrls]);
        const cache = await caches.open(CACHE_NAME);
        const requests = await cache.keys();
        await Promise.all(
          requests
            .filter((req) => {
              if (new URL(req.url).origin !== self.location.origin) {
                return false;
              }
              return !keep.has(new URL(req.url).pathname);
            })
            .map((req) => cache.delete(req))
        );
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (e) => {
  const request = e.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Network-first for Google Fonts (stale fallback when offline)
  if (
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    e.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          }
          return res;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("/"))
        )
    );
    return;
  }

  // Network-first for page navigations so new deploys propagate
  // (a stale index.html would otherwise request deleted hashed assets)
  if (request.mode === "navigate") {
    e.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          }
          return res;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("/"))
        )
    );
    return;
  }

  // Cache-first for same-origin static assets (hashed files are immutable)
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          }
          return res;
        });
      })
    );
  }
});

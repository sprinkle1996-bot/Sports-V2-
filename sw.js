/* Sports service worker.
   Strategy:
   - Navigations (index.html): network-first so new deploys show up
     immediately, falling back to the cached shell when offline.
   - Same-origin static assets (CSS/JS/icon/manifest):
     stale-while-revalidate for instant repeat loads that still pick
     up updates on the next visit. This also softens the manual
     ?v= cache-busting: forget a bump and you are at most one
     reload behind instead of stuck on the old file.
   - Everything cross-origin (ESPN API, news Worker, team logos):
     pass through untouched. Live scores are never cached.
   Bump CACHE_VERSION when this file's logic changes. */

const CACHE_VERSION = "sports-shell-v1";
const SHELL_URLS = ["./", "./index.html", "./icon.svg", "./manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // API, news, and images: always live, never cached.
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(async () =>
          (await caches.match("./index.html", { ignoreSearch: true })) || Response.error()
        )
    );
    return;
  }

  // Static assets: serve cache instantly, refresh in the background.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

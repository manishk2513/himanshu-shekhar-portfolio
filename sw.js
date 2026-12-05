const CACHE_NAME = "portfolio-v4-cache-v3";

const PRECACHE_ASSETS = [
  "./",
  "index.html",
  "work.html",
  "case-study.html",
  "ai.html",
  "about.html",
  "resume.html",
  "404.html",
  "site.webmanifest",
  "src/css/tokens.css",
  "src/css/base.css",
  "src/css/layout.css",
  "src/css/components.css",
  "src/css/sections.css",
  "src/css/responsive.css",
  "src/js/shared.js",
  "src/js/navigation.js",
  "src/js/toast.js",
  "src/js/palette.js",
  "src/js/motion.js",
  "src/js/modal.js",
  "src/js/work.js",
  "src/js/ai.js",
  "src/js/case-study.js",
  "src/js/data/site-data.js",
  "assets/branding/favicon.svg",
  "assets/branding/logo.svg",
  "assets/branding/icon-192.png",
  "assets/branding/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  // For HTML navigation requests, try network first, then cache, then 404 fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          return caches.match("404.html");
        })
    );
    return;
  }

  // For static assets, try cache first, then network
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== "basic") {
          return networkResponse;
        }

        const clone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        return networkResponse;
      });
    })
  );
});

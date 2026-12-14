const CACHE_NAME = "portfolio-v4-cache-v131";

const PRECACHE_ASSETS = [
  "./",
  "index.html",
  "404.html",
  "src/work.html",
  "src/about.html",
  "src/resume.html",
  "src/projects/ajio.html",
  "src/projects/apple-homepage.html",
  "src/projects/aqua-smart.html",
  "src/projects/mynzo.html",
  "src/projects/plant-care.html",
  "src/projects/safar-solo-travel.html",
  "site.webmanifest",
  "src/css/tokens.css",
  "src/css/base.css",
  "src/css/layout.css",
  "src/css/components.css",
  "src/css/sections.css",
  "src/css/responsive.css",
  "src/js/paths.js",
  "src/js/data/site-data.js",
  "src/js/shared.js",
  "src/js/navigation.js",
  "src/js/toast.js",
  "src/js/palette.js",
  "src/js/motion.js",
  "src/js/modal.js",
  "src/js/sketch-trail.js",
  "src/js/board-scroll.js",
  "src/js/home-gate.js",
  "src/js/work.js",
  "src/js/about.js",
  "src/js/resume.js",
  "assets/branding/favicon.svg",
  "assets/branding/logo.svg",
  "assets/branding/icon-192.png",
  "assets/branding/icon-512.png",
  "assets/resume/Himanshu Shekhar – CV .pdf",
  "assets/ui ux/ajio-cover.webp",
  "assets/ui ux/apple-homepage-cover.webp",
  "assets/ui ux/aqua-smart-cover.webp",
  "assets/ui ux/mynzo-cover.webp",
  "assets/ui ux/plant-care-cover.webp",
  "assets/ui ux/safar-solo-travel-cover.webp",
  "assets/projects/ai/windows-app-trust.svg",
  "assets/projects/ai/craft-check.svg",
  "assets/projects/ai/developer-center-vibe-coded.svg",
  "assets/projects/ai/figma-to-storybook.svg",
  "assets/projects/ai/windows-xaml-skill.svg"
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

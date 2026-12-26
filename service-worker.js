const CACHE_NAME = "felmor-official-premium-brand-v3";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/origem.html",
  "/destino.html",
  "/resumo.html",
  "/theme/theme.css",
  "/theme/layout.css",
  "/theme/components.css",
  "/core/global.js",
  "/core/datamanager.js",
  "/js/calculo.js",
  "/manifest.json",
  "/icons/felmor-splash-noite.jpg",
  "/icons/felmor-splash-dia.jpg",
  "/icons/felmor-logo-oficial-lockup.jpg",
  "/icons/felmor-identidade-oficial.jpg",
  "/js/theme-toggle.js",
  "/css/theme-modes.css",
  "/css/animations.css",
  "/icons/splash-noite.jpg",
  "/icons/splash-dia.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(
      response => response || fetch(event.request)
    )
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.map(key => caches.delete(key)));
    })
  );
});

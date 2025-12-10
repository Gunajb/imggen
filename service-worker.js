const CACHE_NAME = "tamil-image-generator-v1";

const FILES_TO_CACHE = [
  "index.html",
  "manifest.json",
  "service-worker.js",

  // Fonts
  "ATM 499.ttf",
  "uniAmma-13.ttf",

  // Icons
  "icons/icon-192.png",
  "icons/icon-512.png"
];

// Install SW + Cache all files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Serve files from cache
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});

// Activate and cleanup old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});


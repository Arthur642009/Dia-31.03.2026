const CACHE_NAME = "temp-app-v1";

const urlsToCache = [
  "./",
  "./index.html",
  "./style.css",
  "./js/main.js",
  "./js/firebaseConfig.js",
  "https://cdn.jsdelivr.net/npm/chart.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
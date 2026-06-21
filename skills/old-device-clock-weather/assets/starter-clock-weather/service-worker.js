(function () {
  var cacheName = "old-device-clock-weather-v2";
  var appShell = [
    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./manifest.webmanifest",
    "./icon.svg",
    "./maskable-icon.svg",
    "./preview.svg"
  ];

  self.addEventListener("install", function (event) {
    event.waitUntil(
      caches.open(cacheName).then(function (cache) {
        return cache.addAll(appShell);
      })
    );
    self.skipWaiting();
  });

  self.addEventListener("activate", function (event) {
    event.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key !== cacheName) {
            return caches.delete(key);
          }
          return null;
        }));
      })
    );
    self.clients.claim();
  });

  self.addEventListener("fetch", function (event) {
    if (event.request.method !== "GET") {
      return;
    }
    event.respondWith(
      fetch(event.request).then(function (response) {
        if (response && response.status === 200 && event.request.url.indexOf(self.location.origin) === 0) {
          caches.open(cacheName).then(function (cache) {
            cache.put(event.request, response.clone());
          });
        }
        return response;
      }).catch(function () {
        return caches.match(event.request).then(function (cached) {
          return cached || caches.match("./index.html");
        });
      })
    );
  });
}());

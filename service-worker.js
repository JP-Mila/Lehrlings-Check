"use strict";

var CACHE_VERSION = "v2026-06-07-1";
var CACHE_NAME = "lehrlings-check-" + CACHE_VERSION;
var APP_SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./config/check-config.js",
  "./js/app.js",
  "./assets/logo.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(APP_SHELL_FILES);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (cacheNames) {
        return Promise.all(
          cacheNames.map(function (cacheName) {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }

            return Promise.resolve();
          })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  var requestUrl = new URL(request.url);

  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(getCachedAppShell());
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cachedResponse) {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetchAndCache(request).catch(function () {
        return getCachedAppShell();
      });
    })
  );
});

function getCachedAppShell() {
  return caches.match("./index.html").then(function (cachedResponse) {
    if (cachedResponse) {
      return cachedResponse;
    }

    return fetch("./index.html").then(function (response) {
      return caches.open(CACHE_NAME).then(function (cache) {
        cache.put("./index.html", response.clone());
        return response;
      });
    });
  });
}

function fetchAndCache(request) {
  return fetch(request).then(function (response) {
    if (!response || response.status !== 200 || response.type !== "basic") {
      return response;
    }

    return caches.open(CACHE_NAME).then(function (cache) {
      cache.put(request, response.clone());
      return response;
    });
  });
}

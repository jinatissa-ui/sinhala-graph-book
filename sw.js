const CACHE_NAME = "graph-book-v1";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./sw.js",
  "./css/book.css",
  "./css/mycss.css",
  "./images/app-icon.svg",
  "./images/app-icon-192.png",
  "./images/app-icon-512.png",
  "./images/back.jpg",
  "./images/back.png",
  "./images/back2.jpg",
  "./images/call.jpg",
  "./images/first.jpg",
  "./images/first.png",
  "./images/flip.wav",
  "./images/flip2.wav",
  "./images/happy.png",
  "./images/head.jpg",
  "./images/head2.jpg",
  "./images/last.jpg",
  "./images/last.png",
  "./images/next.png",
  "./images/pag.png",
  "./images/pcgirl.png",
  "./images/sound1.gif",
  "./images/sound2.gif",
  "./images/zoom.png",
  "./js/drag.js",
  "./js/drag1.js",
  "./js/showModalDialog.js",
  "./pages/page3.html",
  "./pages/page4.html",
  "./pages/page5.html",
  "./pages/page6.html",
  "./pages/page7.html",
  "./pages/page8.html",
  "./pages/page9.html",
  "./pages/page10.html",
  "./pages/page11.html",
  "./pages/page12.html",
  "./pages/page13.html",
  "./pages/page14.html",
  "./pages/page15.html",
  "./pages/page16.html",
  "./pages/page17.html",
  "./pages/page18.html",
  "./pages/page19.html",
  "./pages/page20.html",
  "./pages/page21.html",
  "./pages/page22.html",
  "./pages/page23.html",
  "./pages/page24.html",
  "./pages/page25.html",
  "./pages/page26.html",
  "./pages/page27.html",
  "./pages/page28.html",
  "./pages/page29.html",
  "./pages/page30.html",
  "./pages/page31.html",
  "./pages/page32.html",
  "./pages/page33.html",
  "./pages/page34.html",
  "./pages/page35.html",
  "./pages/page36.html",
  "./pages/page37.html",
  "./pages/page38.html",
  "./pages/page39.html",
  "./pages/page40.html",
  "./pages/page41.html",
  "./pages/page42.html",
  "./pages/page43.html",
  "./pages/page44.html",
  "./pages/page45.html",
  "./pages/page46.html",
  "./pages/page47.html",
  "./pages/page48.html",
  "./pages/page49.html",
  "./pages/page50.html",
  "./pages/page51.html",
  "./pages/page52.html",
  "./pages/page53.html",
  "./pages/page54.html",
  "./pages/page55.html",
  "./pages/page56.html",
  "./pages/page57.html",
  "./pages/page58.html"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key !== CACHE_NAME) return caches.delete(key);
          return Promise.resolve();
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then(function (cached) {
      const network = fetch(request).then(function (response) {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        if (request.mode === "navigate") {
          return caches.match(new URL("./index.html", self.registration.scope).href);
        }
        return cached;
      });

      return cached || network;
    })
  );
});

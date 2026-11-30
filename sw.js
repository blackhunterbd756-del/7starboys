const CACHE_NAME = "7starboys-pwa-v24";
const APP_SHELL = ["./", "./index.html", "./app-icon.svg", "./manifest.webmanifest", "./7sb-new.css", "./7starboys-world.css", "./home.html", "./admin.html", "./fun.html", "./learning.html", "./organization.html", "./humanity.html", "./creative.html", "./members.html", "./member.html", "./login.html", "./register.html", "./profile.html", "./admin-panel.html", "./learn.html", "./club-design.css", "./cinematic-royal.css", "./mobile-responsive.css", "./starboys-rebrand.css", "./7starboys-total-redesign.css", "./7starboys-experience.css", "./7starboys-ultimate.css"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(APP_SHELL.map(url => cache.add(url).catch(error => console.warn("Shell asset skipped:", url, error)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("7starboys-pwa-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match("./index.html"));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      return Response.error();
    }
  })());
});

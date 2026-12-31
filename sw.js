const CACHE_NAME = "ksh-pwa-v14";
const ASSETS = ["/manifest.json", "/icon.svg", "/icon-192.png", "/icon-512.png", "/logo.jpg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = event.request.url;
  if (url.includes("onrender.com") || url.includes("supabase.co") || url.includes("n8n.cloud")) return;
  const isHtmlOrJs = event.request.mode === "navigate" || url.endsWith(".html") || url.endsWith(".js") || url.endsWith(".pdf") || url.endsWith("/");
  if (isHtmlOrJs) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

// Pass-through service worker: makes the game installable to the home screen. It caches nothing,
// so every visit always loads the latest version.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});

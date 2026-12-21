// Made by tools/build-sw.mjs. Do not edit.
const CACHE = 'booth-8b2943f2f3';
const FILES = [
  "css/app.css",
  "fonts/mulish-800.woff2",
  "fonts/mulish-900.woff2",
  "fonts/nunito-600.woff2",
  "fonts/roboto-400.woff2",
  "fonts/space-grotesk-600.woff2",
  "img/gkf-arctic.jpg",
  "img/gkf-camp.jpg",
  "img/gkf-desert.jpg",
  "img/gkf-dungeon.jpg",
  "img/gkf-dwarves.jpg",
  "img/gkf-hexforge.jpg",
  "img/gkf-logo.png",
  "img/gkf-stagetop.jpg",
  "img/gkf-tower.jpg",
  "img/gkf-undead.jpg",
  "img/icon-152.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/lug-donate.jpg",
  "img/lug-everyone.jpg",
  "img/lug-guides.jpg",
  "img/lug-juniors.jpg",
  "img/lug-library.jpg",
  "img/lug-logo.png",
  "img/lug-skills.jpg",
  "img/lug-welcome.jpg",
  "img/lug-winter.jpg",
  "img/qr-foundry.png",
  "img/qr-lug-donate.png",
  "img/qr-lug-guides.png",
  "img/qr-lug-home.png",
  "img/qr-lug-register.png",
  "./",
  "js/content.js",
  "js/logic.js",
  "js/main.js",
  "js/slideshow.js",
  "js/sound.js",
  "js/store.js",
  "js/timer.js",
  "js/tracker.js",
  "manifest.webmanifest"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('booth-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.match(key, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});

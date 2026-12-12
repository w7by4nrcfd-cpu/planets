// عامل الخدمة: تخزين الأصول الثابتة لتسريع الزيارات اللاحقة والعمل دون اتصال
const VERSION = 'atlas-v3';
const CORE = ['./', 'index.html', 'sources.html', 'assets/css/style.css', 'assets/js/app.js', 'assets/fonts/plex-arabic-regular.woff2', 'assets/fonts/plex-arabic-semibold.woff2'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || req.destination === 'document';
  if (isPage || /\.(js|css)$/.test(new URL(req.url).pathname)) {
    // الشبكة أولًا للصفحات والشيفرة حتى تصل التحديثات فورًا
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; }).catch(() => caches.match(req).then((r) => r || caches.match('index.html'))));
  } else {
    // التخزين أولًا للخامات والخطوط والصور
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; })));
  }
});

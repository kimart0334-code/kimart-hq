/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v294 · 12/12 06:00 정기 동기화 (12/12 비로그인 실측·빗고데기 v2·위탁 마진표 29종·06:50 보고 이관) */
const CACHE = 'kimart-hq-v294';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=294',
  './js/data.js?v=294',
  './js/app.js?v=294',
  './manifest.json?v=294',
  './assets/jarvis_hologram.png?v=294',
  './assets/icon-192.png?v=294',
  './assets/icon-512.png?v=294',
  './assets/apple-touch-icon.png?v=294',
  './assets/favicon-32.png?v=294'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;

  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 페이지 이동은 브라우저 HTTP 캐시를 건너뛰어 최신 index.html 우선 응답
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // 정적 자원: 캐시 우선 + 백그라운드 갱신
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

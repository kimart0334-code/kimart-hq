/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v364 · 12/18 11:00 정기 동기화 (오전 변동: 응모 7건·클리오 2건·썸네일 v4 검수 대기·인스타 업로드 0, 못산템 D+8(0/1)) */
const CACHE = 'kimart-hq-v364';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=364',
  './js/data.js?v=364',
  './js/app.js?v=364',
  './manifest.json?v=364',
  './assets/jarvis_hologram.png?v=364',
  './assets/icon-192.png?v=364',
  './assets/icon-512.png?v=364',
  './assets/apple-touch-icon.png?v=364',
  './assets/favicon-32.png?v=364'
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

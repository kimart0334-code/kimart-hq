/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v338 · 12/15 19:00 저녁 실측 (모카 71편·오늘 2·방문자 282 / 테디 8편·오늘 2·방문자 13 / 호야 공개 0편·방문자 1, 서로이웃 미표시 기존 유지, 핫이슈 블루보틀·디저트39 D-day 추가) */
const CACHE = 'kimart-hq-v338';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=338',
  './js/data.js?v=338',
  './js/app.js?v=338',
  './manifest.json?v=338',
  './assets/jarvis_hologram.png?v=338',
  './assets/icon-192.png?v=338',
  './assets/icon-512.png?v=338',
  './assets/apple-touch-icon.png?v=338',
  './assets/favicon-32.png?v=338'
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

/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v358 · 12/17 17:00 정기 동기화 (못산템 자동운영·가격 확정가 복원 대기, 리뷰 5,000+ 벤치마킹·제목안 채택) */
const CACHE = 'kimart-hq-v358';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=358',
  './js/data.js?v=358',
  './js/app.js?v=358',
  './manifest.json?v=358',
  './assets/jarvis_hologram.png?v=358',
  './assets/icon-192.png?v=358',
  './assets/icon-512.png?v=358',
  './assets/apple-touch-icon.png?v=358',
  './assets/favicon-32.png?v=358'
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

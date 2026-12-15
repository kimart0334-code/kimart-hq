/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v332 · 12/15 11:00 정기 동기화 (기준일 12/15 분산주의 — 못산템 1·2호 립싱크 v3 완료·v2 폐기, 블로그 90점 통과 기준·아침 4편 v2 재제출·모카 교체 2건, 체험단 8건 제출·레뷰 미선정, 못산템 0/1 D+5·K-Zen 10/50 보류) */
const CACHE = 'kimart-hq-v332';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=331',
  './js/data.js?v=331',
  './js/app.js?v=331',
  './manifest.json?v=331',
  './assets/jarvis_hologram.png?v=331',
  './assets/icon-192.png?v=331',
  './assets/icon-512.png?v=331',
  './assets/apple-touch-icon.png?v=331',
  './assets/favicon-32.png?v=331'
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

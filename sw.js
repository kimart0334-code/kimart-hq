/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v340 · 12/15 22:00 동기화 (검수 체제 카리나+원이 투톱·클로드 12/19 10:00까지 정지, 스퀴지 2개 세트 등록 완료·GB70 KC 대기·쇼핑커넥트 제휴 등록 후 클립 미발행, 클리오 2편 폐기·소재 분리 재교육 뒤 IT 2편 22:07 제출, 모카 하정우·이마트24·성시경 임시저장 교체, 체험단 4건 추가) */
const CACHE = 'kimart-hq-v340';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=340',
  './js/data.js?v=340',
  './js/app.js?v=340',
  './manifest.json?v=340',
  './assets/jarvis_hologram.png?v=340',
  './assets/icon-192.png?v=340',
  './assets/icon-512.png?v=340',
  './assets/apple-touch-icon.png?v=340',
  './assets/favicon-32.png?v=340'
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

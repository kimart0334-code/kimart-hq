/* KIMART HQ · service worker — 오프라인에서도 상황실이 열리도록 */
/* build rev: v335 · 12/15 17:00 정기 동기화 (못산템 판매 우선 전환 — 마진 15% 하한·하루 10건, GB70 13,900원·스퀴지 12,900원, 스마트스토어센터 로그인 완료·욕실 선반 탈락 / 블로그 모카 규칙 10개·13:55 일괄 판정 뒤 테디 진격 v4·클리오 3·4번 v2·모카 하정우 원고 제출 / 체험단 레뷰 5건 대행 0건 제출·원장님 답 3건 대기) */
const CACHE = 'kimart-hq-v335';
const SHELL = [
  './',
  './index.html',
  './css/styles.css?v=335',
  './js/data.js?v=335',
  './js/app.js?v=335',
  './manifest.json?v=335',
  './assets/jarvis_hologram.png?v=335',
  './assets/icon-192.png?v=335',
  './assets/icon-512.png?v=335',
  './assets/apple-touch-icon.png?v=335',
  './assets/favicon-32.png?v=335'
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

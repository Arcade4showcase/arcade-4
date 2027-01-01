/* ARCADE 4 SHOWCASE — 서비스 워커
 * ------------------------------------------------------------------
 * · 홈 화면 추가(PWA standalone) 요건을 채우는 최소 워커입니다.
 * · 모든 요청은 **네트워크 우선**: 온라인일 때는 항상 GitHub Pages의 최신 배포본을 받습니다
 *   (배포 직후 캐시 때문에 옛 화면이 남지 않음). 오프라인일 때만 마지막으로 받은 응답을 돌려줍니다.
 * · 큰 파일(6MB 초과: 마이쿠아 16MB HTML 등)·Range 요청·부분 응답(206)·외부 요청·sw.js는 캐시하지 않습니다.
 */
var CACHE = 'arcade4-runtime-v1';
var MAX_CACHE_BYTES = 6 * 1024 * 1024;

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  if (req.headers && req.headers.has('range')) return;
  if (/\/sw\.js$/.test(url.pathname)) return;

  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type === 'basic') {
        var len = Number(res.headers.get('content-length') || 0);
        if (len > 0 && len <= MAX_CACHE_BYTES) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {});
        }
      }
      return res;
    }).catch(function (err) {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        throw err;
      });
    })
  );
});

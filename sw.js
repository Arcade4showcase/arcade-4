/* ARCADE 4 SHOWCASE — 서비스 워커
 * ------------------------------------------------------------------
 * · 홈 화면 추가(PWA standalone) 요건을 채우는 최소 워커입니다.
 * · 모든 요청은 **네트워크 우선**: 온라인일 때는 항상 GitHub Pages의 최신 배포본을 받습니다
 *   (배포 직후 캐시 때문에 옛 화면이 남지 않음). 오프라인일 때만 마지막으로 받은 응답을 돌려줍니다.
 * · 큰 파일(6MB 초과: 코드 119 HTML 등)·Range 요청·부분 응답(206)·외부 요청·sw.js는 캐시하지 않습니다.
 * · v2 (2027-01-01): HTML 문서(내비게이션·.html·디렉터리 경로)는 브라우저 HTTP 캐시도 건너뛰고
 *   항상 cache:'no-store' 로 네트워크 최신본을 받습니다(GitHub Pages 의 max-age=600 캐시로
 *   배포 직후 옛 게임 HTML 이 남던 문제 차단). HTML 응답은 Cache Storage 에도 넣지 않습니다.
 * · v3 (2027-01-01): 런처 파일(stage.js·stage.css)도 cache:'no-store' 로 받아, PC 비전체화면
 *   개편(v2.6) 직후 옛 stage.js 가 HTTP 캐시(max-age=600)에 남지 않고 즉시 적용되게 합니다.
 * · v4 (2027-01-02): 쇼케이스 런타임(app.js·styles.css·data.js)도 cache:'no-store' 로 받아
 *   5:5 상세 패널·트레일러 자동재생 개편(v2.6)이 배포 즉시 적용되게 합니다.
 *   CACHE 이름을 arcade4-runtime-v4 로 올려 예전 캐시 항목은 activate 에서 지웁니다.
 */
var CACHE = 'arcade4-runtime-v4';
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

  var isHtml = req.mode === 'navigate' || /\.html?$/i.test(url.pathname) || /\/$/.test(url.pathname);
  var isStage = /\/stage\.(js|css)$/.test(url.pathname);
  var isShowcaseRuntime = /\/(app\.js|styles\.css|data\.js)$/.test(url.pathname);
  var fetchOpts = (isHtml || isStage || isShowcaseRuntime) ? { cache: 'no-store' } : undefined;

  event.respondWith(
    fetch(req, fetchOpts).then(function (res) {
      if (!isHtml && res && res.status === 200 && res.type === 'basic') {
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

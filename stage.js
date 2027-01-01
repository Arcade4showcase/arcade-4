/* ARCADE 4 SHOWCASE — 인게임 전체화면 런처 (GitHub Pages 전용)
 * ------------------------------------------------------------------
 * 쇼케이스의 '플레이' 버튼을 누르면 같은 출처 위에 전체화면 오버레이(#game-stage)를
 * 열고 게임을 <iframe src="games/<slug>/">로 실행합니다.
 *  - 버튼의 href 는 그대로 두므로 우클릭·새 탭·길게 누르기·직접 주소(games/<slug>/)는 원래대로 동작합니다.
 *  - 오버레이와 게임이 같은 출처라 localStorage는 직접 접속과 100% 공유됩니다.
 *  - 플레이 중 화면에 남는 컨트롤 칩·손잡이·버튼은 없습니다(가림 0px²).
 *      복귀 = 브라우저 뒤로가기(popstate) · Esc(게임 iframe 밖, 런처 포커스일 때).
 *      열릴 때만 하단 중앙에 "뒤로가기로 쇼케이스 복귀" 토스트를 1.6초 보여 주고 완전히 숨깁니다.
 *      (게임 안쪽의 Esc 는 게임 자체 기능 — 설정 닫기·일시정지 — 을 그대로 둡니다.)
 *  - 초장신 세로 화면(orientation:portrait & 높이/너비 > 2.25 — Z Fold7 커버 ~22:9 등)에서만
 *    iframe 을 19.8:9로 상하 가운데 정렬해 보정합니다. 일반 폰·펼친 폴더블·가로·PC 는
 *    100vw × 100dvh 꽉 찬 전체화면 그대로입니다.
 *  - stage.requestFullscreen()은 사용자 제스처 안에서 시도하고, 막히면(iOS Safari·카톡 인앱)
 *    오류 없이 100dvh 오버레이로 그대로 띄웁니다.
 *  - v2.5 (2027-01-01): 전체화면 진입 직후 게임에 맞는 방향으로 screen.orientation.lock()을 시도합니다
 *      코드 119 · 밤의 서울 → landscape / 척준경: 백인 · 마이쿠아 → portrait
 *    (Android Chrome·삼성 인터넷에서 동작, iOS Safari 등 미지원 환경은 조용히 무시).
 *    게임을 닫고 쇼케이스로 돌아올 때 screen.orientation.unlock()을 반드시 호출합니다.
 *  - v2.6 (2027-01-01): PC(마우스·트랙패드, pointer:fine + hover:hover, 모바일 UA 아님)는
 *      requestFullscreen() 을 강제로 호출하지 않습니다. 게임은 현재 브라우저 창 안에 꽉 차게
 *      (100vw × 100dvh) 열리고, 창 크기를 줄이거나 키우면 그대로 따라 리사이즈됩니다.
 *      모바일(폰·폴더블·태블릿)은 기존 전체화면 + 자동 방향 잠금을 100% 유지합니다.
 *      판별 결과는 #game-stage 의 data-fs-mode(window|fullscreen)에 기록합니다(검증용).
 *  - history.pushState(?play=<id>) → 뒤로가기(popstate)로 게임을 닫고 쇼케이스로 복귀합니다.
 */
(function () {
  'use strict';

  var FOLDERS = {
    baekin: 'games/baekin/',
    myqua: 'games/myqua/',
    seoul: 'games/seoul-after/',
    '119': 'games/code-119/'
  };
  var FALLBACK_NAMES = {
    baekin: '척준경: 백인',
    myqua: '마이쿠아',
    seoul: '밤의 서울',
    '119': '코드 119 : 골든타임'
  };
  var PARAM = 'play';

  /* v2.5 — 게임별 자동 화면 방향 (게임 규칙: 코드 119·밤의 서울 = 가로, 백인·마이쿠아 = 세로) */
  var ORIENT = {
    baekin: 'portrait',
    myqua: 'portrait',
    seoul: 'landscape',
    '119': 'landscape'
  };

  var TALL_RATIO = 2.25;      /* 세로 화면 높이/너비가 이보다 크면 비율 보정 (Z Fold7 커버 2.33~2.35, 390×900 2.31) */
  var BALANCED_RATIO = 1.98;  /* 보정 시 iframe 높이/너비 (≈ 19.8:9 — 412×968: 412×1.98 = 815.8px) */
  var TOAST_TEXT = '뒤로가기로 쇼케이스 복귀';
  var TOAST_MS = 1600;        /* 보여 주는 시간 */
  var TOAST_FADE_MS = 260;    /* 사라지는 페이드 뒤 display:none 까지 */

  var canFs = false;
  try {
    canFs = !!(document.fullscreenEnabled && (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen));
  } catch (e) {
    canFs = false;
  }

  /* v2.6 — PC 접속 판별: 모바일 UA(Android·iPhone·iPad·iPod 등)가 아니고, iPadOS 데스크톱 UA(Mac + 멀티터치)도
     아니면서, 기본 포인터가 정밀(pointer:fine)하고 호버(hover:hover)가 되는 데스크톱 브라우저만 PC 로 본다.
     (폰의 '데스크톱 사이트' 모드는 포인터가 coarse/hover:none 이라 걸러진다.) */
  function isPcClient() {
    try {
      var ua = navigator.userAgent || '';
      if (/Android|iPhone|iPad|iPod|IEMobile|Opera Mini|BlackBerry|webOS|Silk|Kindle|Mobile/i.test(ua)) return false;
      var touchPoints = navigator.maxTouchPoints || navigator.msMaxTouchPoints || 0;
      if (/Macintosh/i.test(ua) && touchPoints > 1) return false; /* iPadOS 13+ 데스크톱 UA */
      var mq = window.matchMedia;
      if (!mq) return false;
      return mq('(pointer: fine)').matches && mq('(hover: hover)').matches;
    } catch (e) {
      return false;
    }
  }

  var stage = null;
  var shell = null;
  var frame = null;
  var toast = null;
  var toastTimer = null;
  var toastHideTimer = null;
  var currentId = null;
  var lastFocus = null;
  var closing = false;
  var fsRequested = false;   /* 이번 게임 열기에서 전체화면을 실제로 요청했는지(모바일만 true) */
  var orientLocked = false;  /* 방향 잠금을 실제로 시도했는지 */

  function gameName(id) {
    var list = (window.ARCADE_DATA && window.ARCADE_DATA.games) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id && list[i].name) return list[i].name;
    }
    return FALLBACK_NAMES[id] || '게임';
  }

  /* v2 (2027-01-01) — data.js 의 게임 버전을 iframe 주소에 ?v= 로 붙여 캐시를 깬다.
     버전이 올라가면 iframe URL 이 달라져 브라우저 HTTP 캐시·서비스 워커 캐시의 옛 HTML 을 쓰지 않는다. */
  function gameVersion(id) {
    var list = (window.ARCADE_DATA && window.ARCADE_DATA.games) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id && list[i].version) return String(list[i].version);
    }
    return '';
  }

  function gameSrc(id) {
    var v = gameVersion(id);
    return FOLDERS[id] + (v ? ('?v=' + encodeURIComponent(v)) : '');
  }

  function isOpen() {
    return !!(stage && stage.classList.contains('is-open'));
  }

  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterFullscreen() {
    if (!stage || !canFs) return;
    try {
      var fn = stage.requestFullscreen || stage.webkitRequestFullscreen;
      var p = fn.call(stage);
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }

  function exitFullscreen() {
    if (!isFullscreen()) return;
    try {
      var fn = document.exitFullscreen || document.webkitExitFullscreen;
      var p = fn.call(document);
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }

  /* ---- v2.5: 전체화면 직후 자동 방향 잠금 / 복귀 시 해제 ---- */

  function lockOrientation(id) {
    var want = ORIENT[id];
    if (!want) return;
    if (stage) stage.setAttribute('data-orient-lock', want); /* 시도 기록(검증용) */
    try {
      var so = window.screen && screen.orientation;
      if (so && typeof so.lock === 'function') {
        orientLocked = true;
        var p = so.lock(want);
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    } catch (e) {}
  }

  function unlockOrientation() {
    if (stage) stage.removeAttribute('data-orient-lock');
    if (!orientLocked) return;
    orientLocked = false;
    try {
      var so = window.screen && screen.orientation;
      if (so && typeof so.unlock === 'function') so.unlock();
    } catch (e) {}
  }

  /* ---- 초장신 세로 화면 판정: orientation:portrait & 높이/너비 > 2.25 ---- */

  function isPortrait(w, h) {
    try {
      return window.matchMedia('(orientation: portrait)').matches;
    } catch (e) {
      return h >= w;
    }
  }

  function applyFit() {
    if (!stage) return;
    var w = window.innerWidth || document.documentElement.clientWidth || 0;
    var h = window.innerHeight || document.documentElement.clientHeight || 0;
    var tall = w > 0 && h > 0 && isPortrait(w, h) && (h / w) > TALL_RATIO;
    stage.classList.toggle('is-tall', tall);
  }

  /* ---- 1회성 안내 토스트 ---- */

  function hideToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (toastHideTimer) { clearTimeout(toastHideTimer); toastHideTimer = null; }
    if (!toast) return;
    toast.classList.remove('is-show', 'is-hide');
    toast.style.display = 'none';
  }

  function showToast() {
    if (!toast) return;
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (toastHideTimer) { clearTimeout(toastHideTimer); toastHideTimer = null; }
    toast.classList.remove('is-hide');
    toast.style.display = 'block';
    void toast.offsetWidth; /* display:none → block 뒤 opacity 전환을 살린다 */
    toast.classList.add('is-show');
    toastTimer = setTimeout(function () {
      toastTimer = null;
      if (!toast) return;
      toast.classList.remove('is-show');
      toast.classList.add('is-hide');
      toastHideTimer = setTimeout(function () {
        toastHideTimer = null;
        if (!toast) return;
        toast.classList.remove('is-hide');
        toast.style.display = 'none'; /* 완전히 사라짐: DOM 히트테스트·페인트 0 */
      }, TOAST_FADE_MS);
    }, TOAST_MS);
  }

  /* 전체화면 상태가 바뀌면 크기를 다시 잰다.
     모바일에서 전체화면을 요청해 둔 상태(fsRequested)에서 전체화면만 풀렸는데 런처가 아직 열려 있으면
     (데스크톱 브라우저가 Esc 를 먼저 처리해 전체화면만 빠지는 경우 · Android 뒤로가기 등)
     쇼케이스로 복귀한다. PC(창 모드)는 전체화면을 요청하지 않으므로 이 경로로 닫히지 않는다. */
  function onFullscreenChange() {
    if (!stage) return;
    applyFit();
    if (fsRequested && !isFullscreen() && isOpen() && !closing) requestClose();
  }

  function ensureStage() {
    if (stage) return;
    stage = document.createElement('div');
    stage.id = 'game-stage';
    stage.className = 'game-stage' + (canFs ? '' : ' no-fs');
    stage.style.setProperty('--stage-ratio', String(BALANCED_RATIO));
    stage.setAttribute('role', 'dialog');
    stage.setAttribute('aria-modal', 'true');
    stage.setAttribute('aria-label', '게임 실행 화면');

    stage.innerHTML =
      '<div class="stage-shell" id="stage-shell"></div>' +
      '<div class="stage-toast" id="stage-toast" role="status" aria-live="polite" aria-atomic="true">' + TOAST_TEXT + '</div>';

    document.body.appendChild(stage);
    shell = stage.querySelector('#stage-shell');
    toast = stage.querySelector('#stage-toast');

    var refit = function () { applyFit(); };
    window.addEventListener('resize', refit);
    window.addEventListener('orientationchange', refit);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
  }

  function mountFrame(id) {
    /* iframe 은 열 때마다 새로 만들어 넣는다(닫을 때 제거).
       이미 붙은 iframe 의 src 를 바꾸면 브라우저 세션 히스토리에 프레임 항목이 쌓여
       뒤로가기가 한 번에 쇼케이스로 돌아오지 못하므로, 새 iframe 으로 교체한다. */
    if (frame) {
      frame.remove();
      frame = null;
    }
    frame = document.createElement('iframe');
    frame.id = 'game-frame';
    frame.className = 'game-frame';
    frame.title = gameName(id);
    frame.setAttribute('allow', 'fullscreen; autoplay');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('src', gameSrc(id));
    shell.appendChild(frame);
  }

  function openStage(id, opts) {
    opts = opts || {};
    if (!FOLDERS[id]) return;
    ensureStage();
    if (currentId === id && isOpen()) return;
    lastFocus = document.activeElement;
    closing = false;
    currentId = id;
    var pc = isPcClient();
    stage.setAttribute('data-game', id);
    stage.setAttribute('data-fs-mode', pc ? 'window' : 'fullscreen'); /* PC = 창 안 오버레이 / 모바일 = 전체화면 */
    stage.setAttribute('aria-label', gameName(id) + ' 플레이 화면');
    mountFrame(id);
    stage.classList.add('is-open');
    document.documentElement.classList.add('stage-open');
    applyFit();
    showToast();
    if (!opts.fromHistory) {
      try {
        var url = location.pathname + '?' + PARAM + '=' + encodeURIComponent(id) + location.hash;
        history.pushState({ arcadeStage: id }, '', url);
      } catch (e) {}
    }
    if (!opts.noFullscreen && !pc) {
      /* 모바일: 기존처럼 전체화면 + 자동 방향 잠금 */
      fsRequested = true;
      enterFullscreen();
      lockOrientation(id);   /* requestFullscreen() 직후 게임 방향으로 자동 전환 시도 */
    } else {
      /* PC: requestFullscreen()·orientation.lock() 을 호출하지 않는다 — 브라우저 창 크기 조절·멀티태스킹 자유 */
      fsRequested = false;
    }
    /* 전체화면 진입·창 크기 변경으로 크기가 바뀌면 다시 계산한다 */
    if (window.requestAnimationFrame) requestAnimationFrame(applyFit);
  }

  function closeStage() {
    if (!isOpen()) return;
    unlockOrientation();   /* 쇼케이스로 돌아오면 방향 잠금을 반드시 해제 */
    exitFullscreen();      /* PC(창 모드)에서는 isFullscreen() 이 false 라 아무 일도 하지 않는다 */
    fsRequested = false;
    hideToast();
    stage.classList.remove('is-open', 'is-tall');
    stage.removeAttribute('data-game');
    stage.removeAttribute('data-fs-mode');
    document.documentElement.classList.remove('stage-open');
    closing = false;
    currentId = null;
    if (frame) { frame.remove(); frame = null; }
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* 복귀: history 항목이 있으면 브라우저 뒤로가기(popstate 가 닫음), 없으면(직접 ?play= 로 연 경우) 바로 닫기 */
  function requestClose() {
    if (closing) return; /* 전체화면 종료 + Esc 가 겹쳐도 history.back() 이중 실행 방지 */
    closing = true;
    var st = null;
    try { st = history.state; } catch (e) {}
    if (st && st.arcadeStage) {
      history.back();
    } else {
      try {
        history.replaceState(null, '', location.pathname + location.hash);
      } catch (e) {}
      closeStage();
    }
  }

  function paramId() {
    try {
      var id = new URLSearchParams(location.search).get(PARAM);
      return id && FOLDERS[id] ? id : null;
    } catch (e) {
      return null;
    }
  }

  /* ---- 키보드 Esc: 런처가 키를 받는 위치(게임 iframe 바깥)에서만 닫는다 ----
     게임 iframe 안의 Esc 는 게임 자체 단축키(설정 닫기·일시정지 등)라 건드리지 않는다. */

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key !== 'Escape' && e.key !== 'Esc' && e.keyCode !== 27) return;
    if (e.defaultPrevented) return;
    e.preventDefault();
    requestClose();
  });

  /* ---- 플레이 버튼 가로채기: 일반 좌클릭만 오버레이로, 새 탭·우클릭·직접 주소는 기본 동작 유지 ---- */

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target;
    var a = t && t.closest ? t.closest('a.play-btn[data-play-link]') : null;
    if (!a || !document.contains(a)) return;
    var id = a.getAttribute('data-play-link');
    if (!FOLDERS[id]) return;
    if (a.classList.contains('is-disabled') || a.getAttribute('aria-disabled') === 'true') return;
    e.preventDefault();
    openStage(id);
  });

  window.addEventListener('popstate', function () {
    var id = paramId();
    if (id) openStage(id, { fromHistory: true, noFullscreen: true });
    else closeStage();
  });

  /* ---- 페이지 로드: ?play=<id> 로 다시 열면 그 게임을 이어서(전체화면 없이) 띄운다 ---- */

  function boot() {
    var id = paramId();
    if (id) openStage(id, { fromHistory: true, noFullscreen: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

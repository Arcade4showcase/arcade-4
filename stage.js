/* ARCADE 4 SHOWCASE — 인게임 전체화면 런처 (GitHub Pages 전용)
 * ------------------------------------------------------------------
 * 쇼케이스의 '플레이' 버튼을 누르면 같은 출처 위에 전체화면 오버레이(#game-stage)를
 * 열고 게임을 <iframe src="games/<slug>/">로 실행합니다.
 *  - 버튼의 href 는 그대로 두므로 우클릭·새 탭·길게 누르기·직접 주소(games/<slug>/)는 원래대로 동작합니다.
 *  - 오버레이와 게임이 같은 출처라 localStorage는 직접 접속과 100% 공유됩니다.
 *  - stage.requestFullscreen()을 사용자 제스처 안에서 시도하고, 막히면(iOS Safari·카톡 인앱)
 *    오류 없이 100dvh 오버레이로 그대로 띄웁니다.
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
  var DIM_MS = 3200;

  var canFs = false;
  try {
    canFs = !!(document.fullscreenEnabled && (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen));
  } catch (e) {
    canFs = false;
  }

  var stage = null;
  var frame = null;
  var chip = null;
  var btnFs = null;
  var btnClose = null;
  var dimTimer = null;
  var currentId = null;
  var lastFocus = null;

  var ICON_FS =
    '<svg class="ic-fs-enter" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>' +
    '<svg class="ic-fs-exit" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  var ICON_X =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_LEFT =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>';

  function gameName(id) {
    var list = (window.ARCADE_DATA && window.ARCADE_DATA.games) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id && list[i].name) return list[i].name;
    }
    return FALLBACK_NAMES[id] || '게임';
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

  function wakeChip() {
    if (!stage || !chip) return;
    stage.classList.remove('is-min');
    if (dimTimer) clearTimeout(dimTimer);
    dimTimer = setTimeout(function () {
      if (isOpen() && stage) stage.classList.add('is-min');
    }, DIM_MS);
  }

  function ensureStage() {
    if (stage) return;
    stage = document.createElement('div');
    stage.id = 'game-stage';
    stage.className = 'game-stage' + (canFs ? '' : ' no-fs');
    stage.setAttribute('role', 'dialog');
    stage.setAttribute('aria-modal', 'true');
    stage.setAttribute('aria-label', '게임 실행 화면');

    stage.innerHTML =
      '<div class="stage-chip" id="stage-chip" role="group" aria-label="게임 화면 조작">' +
        '<button type="button" class="stage-btn" id="stage-fs" aria-label="전체화면 전환">' + ICON_FS + '</button>' +
        '<button type="button" class="stage-btn stage-btn-close" id="stage-close" aria-label="게임을 닫고 쇼케이스로 돌아가기">' + ICON_X + '</button>' +
      '</div>' +
      '<button type="button" class="stage-handle" id="stage-handle" aria-label="게임 화면 조작 메뉴 열기">' + ICON_LEFT + '</button>';

    document.body.appendChild(stage);
    chip = stage.querySelector('#stage-chip');
    btnFs = stage.querySelector('#stage-fs');
    btnClose = stage.querySelector('#stage-close');

    var handle = stage.querySelector('#stage-handle');
    if (handle) handle.addEventListener('click', wakeChip);

    chip.addEventListener('pointerdown', wakeChip);
    chip.addEventListener('mouseenter', wakeChip);
    chip.addEventListener('focusin', wakeChip);

    btnFs.addEventListener('click', function () {
      wakeChip();
      if (isFullscreen()) exitFullscreen();
      else enterFullscreen();
    });

    btnClose.addEventListener('click', function () {
      if (dimTimer) clearTimeout(dimTimer);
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
    });

    var onFsChange = function () {
      if (!stage) return;
      stage.classList.toggle('is-fs', isFullscreen() && isOpen());
      if (btnFs) btnFs.setAttribute('aria-label', isFullscreen() ? '전체화면 끄기' : '전체화면 켜기');
      if (isOpen()) wakeChip();
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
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
    frame.setAttribute('src', FOLDERS[id]);
    stage.insertBefore(frame, chip);
  }

  function openStage(id, opts) {
    opts = opts || {};
    if (!FOLDERS[id]) return;
    ensureStage();
    if (currentId === id && isOpen()) {
      wakeChip();
      return;
    }
    lastFocus = document.activeElement;
    currentId = id;
    stage.setAttribute('aria-label', gameName(id) + ' 플레이 화면');
    mountFrame(id);
    stage.classList.add('is-open');
    document.documentElement.classList.add('stage-open');
    wakeChip();
    if (!opts.fromHistory) {
      try {
        var url = location.pathname + '?' + PARAM + '=' + encodeURIComponent(id) + location.hash;
        history.pushState({ arcadeStage: id }, '', url);
      } catch (e) {}
    }
    if (!opts.noFullscreen) enterFullscreen();
  }

  function closeStage() {
    if (!isOpen()) return;
    exitFullscreen();
    if (dimTimer) { clearTimeout(dimTimer); dimTimer = null; }
    stage.classList.remove('is-open', 'is-fs', 'is-min');
    document.documentElement.classList.remove('stage-open');
    currentId = null;
    if (frame) { frame.remove(); frame = null; }
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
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

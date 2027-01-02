/* ==========================================================================
   척준경: 백인(白刃) — ui.js (v6.3)
   화면 전환 · 타이틀 · 팔도 고지도 · 3택 특성 · 결과 · 악인 기록 · 저장 연결
   v6.3: 약점 도감 실전 3줄 카드(식별 · 실전 대처 · 핵심 주의) + '상세 보기 ▾' 토글(기본 접힘 · 전체 ms/고증/기록 보존)
   v5.1: 최종 확정 SFX v5 6종(BKAudio AudioBuffer 디코드) · 첫 사용자 제스처 언락 · __BK.sfx() 스냅샷
   ========================================================================== */
(function () {
  'use strict';
  var BK = window.BK;
  var el = function (id) { return document.getElementById(id); };
  var Sfx = window.BKAudio;
  var Combat = window.Combat;

  /* ==========================================================================
     v4.1: BGM 3트랙 (달빛 타이틀 · 산채 결투 · 보스 곽두식)
     · 파일: audio/bgm-title.mp3 · audio/bgm-duel.mp3 · audio/bgm-boss.mp3 (96kbps 조인트 스테레오 · 루프)
     · 기본 볼륨 0.30 (0.28~0.35) · 일시정지 덕킹 0.15 · 트랙 전환 크로스페이드 0.7초 · loop
     · 화면: 타이틀·지역 선택·악인 기록·결과 = title / 일반 스테이지(1~5) = duel / 보스 스테이지(6 곽두식) = boss
             (3택 특성 화면은 결투 트랙을 그대로 이어 간다)
     · 자동재생 정책: 로드 직후 재생 시도 → 차단(NotAllowedError) 시 첫 사용자 상호작용(pointerdown/touchstart/click/keydown)에서
       같은 제스처 처리 안에서 즉시 play(). 음소거(baekin.prefs.v1 muted)면 0으로 페이드 후 pause.
     ========================================================================== */
  var Bgm = (function () {
    var SRC = { title: 'audio/bgm-title.mp3', duel: 'audio/bgm-duel.mp3', boss: 'audio/bgm-boss.mp3' };
    var BASE_GAIN = 0.30, DUCK_GAIN = 0.15, CROSS_SEC = 0.7, DUCK_SEC = 0.25, MUTE_SEC = 0.4, STEP_MS = 50;
    var el = { title: null, duel: null, boss: null };
    var vol = { title: 0, duel: 0, boss: 0 };
    var lastTry = { title: 0, duel: 0, boss: 0 };
    var cur = 'title', started = false, unlocked = false, muted = false, paused = false, hidden = false, blocked = false;
    var wasPaused = false, autoplay = 'idle', lastErr = '', timer = 0, lastT = 0, playSeq = 0;
    var userVol = 1;   /* v12.6: 설정 창 배경음 볼륨 0~1 (기본 1 = 기존 0.30 그대로) */
    function baseGain() { return BASE_GAIN * userVol; }
    function duckGain() { return DUCK_GAIN * userVol; }

    function nowMs() { return (window.performance && window.performance.now) ? window.performance.now() : Date.now(); }
    function make(name) {
      try {
        if (typeof window.Audio !== 'function') return null;
        var a = new window.Audio(SRC[name]);
        a.loop = true; a.preload = 'auto'; a.volume = 0;
        try { a.setAttribute('playsinline', ''); } catch (e1) {}
        try {
          a.addEventListener('error', function () {
            lastErr = 'load error: ' + SRC[name] + (a.error && a.error.code ? (' (' + a.error.code + ')') : '');
          });
        } catch (e2) {}
        try { if (typeof a.load === 'function') a.load(); } catch (e3) {}
        return a;
      } catch (e) { lastErr = String((e && e.message) || e); return null; }
    }
    function ensureAll() {
      if (!el.title) el.title = make('title');
      if (!el.duel) el.duel = make('duel');
      if (!el.boss) el.boss = make('boss');
      return el.title || el.duel || el.boss;
    }
    function tryPlay(a) {
      if (!a) return null;
      var my = ++playSeq;
      try {
        var p = a.play();
        if (p && typeof p.catch === 'function') p.catch(function (e) {
          if (my !== playSeq) return;
          var nm = (e && e.name) || '';
          var msg = String((e && e.message) || e || '');
          if (nm === 'NotAllowedError' || /gesture|not allowed/i.test(msg)) {
            /* 자동재생 정책 차단 — 오류가 아니라 첫 사용자 제스처 대기 상태 */
            blocked = true; unlocked = false; started = false; autoplay = 'blocked';
          } else { lastErr = nm ? (nm + ': ' + msg) : msg; }
        });
        if (p && typeof p.then === 'function') p.then(function () {
          if (my !== playSeq) return;
          if (autoplay === 'pending') autoplay = 'allowed';
          lastErr = '';
        }, function () {});
        return p;
      } catch (e) { lastErr = String((e && e.message) || e); return null; }
    }
    function wantPlaying() { return !muted && unlocked && started && !hidden; }
    function startNow(auto) {
      if (muted || hidden) return false;
      ensureAll();
      var a = el[cur]; if (!a) return false;
      unlocked = true; blocked = false; started = true;
      autoplay = auto ? 'pending' : 'gesture';
      if (a.paused) { lastTry[cur] = nowMs(); tryPlay(a); }
      ensureTimer();
      return true;
    }
    function unlock() {
      if (muted || hidden) return;
      if (unlocked && !blocked && autoplay !== 'pending' && started) return;
      ensureAll();
      var a = el[cur];
      if (!a) return;
      if (!a.paused && started && unlocked) return;
      startNow(false);
    }
    function set(name) {
      var n = (name === 'boss' || name === 'duel') ? name : 'title';
      if (n === cur) return;
      cur = n;
      ensureAll();
      var a = el[cur];
      if (a) {
        try { a.currentTime = 0; } catch (e) {}
        try { a.volume = vol[cur]; } catch (e2) {}
        if (wantPlaying() && a.paused) { lastTry[cur] = nowMs(); tryPlay(a); }
      }
      ensureTimer();
    }
    function setPaused(v) {
      v = !!v;
      if (paused === v) return;
      paused = v; wasPaused = true;
      ensureTimer();
    }
    function setMuted(v) { muted = !!v; ensureTimer(); }
    function setHidden(v) { hidden = !!v; ensureTimer(); }
    /* v12.6: 설정 창 배경음 볼륨 — 재생 중이면 다음 tick 에서 부드럽게 목표 음량으로 */
    function setVolume(v) {
      var n = Number(v);
      userVol = isFinite(n) ? Math.min(1, Math.max(0, n)) : 1;
      if (userVol <= 0) { /* 볼륨 0: 큐레이션상 멈추지 않고 음량만 0 으로 내려간다(음소거와 구분) */ }
      ensureTimer();
      return userVol;
    }
    function tick() {
      var tnow = nowMs();
      var dt = lastT ? Math.min(0.1, (tnow - lastT) / 1000) : STEP_MS / 1000;
      lastT = tnow;
      var want = wantPlaying();
      var tgt = { title: 0, duel: 0, boss: 0 };
      if (want) tgt[cur] = paused ? duckGain() : baseGain();
      var settled = true;
      for (var key in tgt) {
        if (!Object.prototype.hasOwnProperty.call(tgt, key)) continue;
        var a = el[key]; if (!a) continue;
        var tv = tgt[key], v = vol[key];
        var dur = CROSS_SEC;
        if (!want) dur = MUTE_SEC;
        else if (key === cur && (paused || wasPaused)) dur = DUCK_SEC;
        var step = (BASE_GAIN / Math.max(0.05, dur)) * dt;
        if (v < tv) v = Math.min(tv, v + step);
        else if (v > tv) v = Math.max(tv, v - step);
        vol[key] = v;
        if (Math.abs(v - tv) > 0.0008) settled = false;
        try { a.volume = Math.max(0, Math.min(1, v)); } catch (e1) {}
        if (tv > 0) {
          if (a.paused && want && (tnow - lastTry[key]) > 300) { lastTry[key] = tnow; tryPlay(a); }
        } else if (v <= 0.0005) {
          vol[key] = 0;
          if (!a.paused) { try { a.pause(); } catch (e2) {} }
          if (key !== cur) { try { a.currentTime = 0; } catch (e3) {} }
        }
      }
      if (wasPaused && settled) wasPaused = false;
    }
    function ensureTimer() {
      if (timer) return;
      try { timer = window.setInterval(tick, STEP_MS); } catch (e) { timer = 0; }
    }
    function boot() {
      ensureAll();
      ensureTimer();
      /* 로드 직후 재생 시도 — WebView가 허용하면 바로, 정책으로 막히면 첫 사용자 제스처에서 시작 */
      if (!muted && !hidden) startNow(true);
      else autoplay = 'idle';
    }
    function state() {
      function rd(k) { var a = el[k]; return a ? a.readyState : -1; }
      function dur(k) { var a = el[k]; return (a && isFinite(a.duration)) ? +a.duration.toFixed(2) : 0; }
      return {
        cur: cur, base: +baseGain().toFixed(4), duck: +duckGain().toFixed(4), userVol: +userVol.toFixed(3), crossSec: CROSS_SEC, loop: true,
        started: started, unlocked: unlocked, muted: muted, paused: paused, hidden: hidden,
        blocked: blocked, autoplay: autoplay, src: SRC[cur],
        vol: { title: +vol.title.toFixed(3), duel: +vol.duel.toFixed(3), boss: +vol.boss.toFixed(3) },
        elPaused: { title: el.title ? !!el.title.paused : null, duel: el.duel ? !!el.duel.paused : null, boss: el.boss ? !!el.boss.paused : null },
        currentTime: { title: el.title ? +el.title.currentTime.toFixed(2) : null, duel: el.duel ? +el.duel.currentTime.toFixed(2) : null, boss: el.boss ? +el.boss.currentTime.toFixed(2) : null },
        readyState: { title: rd('title'), duel: rd('duel'), boss: rd('boss') },
        duration: { title: dur('title'), duel: dur('duel'), boss: dur('boss') },
        loopFlags: { title: el.title ? !!el.title.loop : null, duel: el.duel ? !!el.duel.loop : null, boss: el.boss ? !!el.boss.loop : null },
        err: lastErr
      };
    }
    return { boot: boot, unlock: unlock, set: set, setPaused: setPaused, setMuted: setMuted, setHidden: setHidden, setVolume: setVolume, state: state };
  })();
  window.BKBgm = Bgm;

  /* ---------- 상태 ---------- */
  /* v12.6.2: 샌드박스(iframe)에서 브라우저 저장소 접근 자체가 예외를 던져도 앱이 살아 있게 — 모든 저장 접근은 이 헬퍼를 거친다 */
  function rawStorage() { try { return window.localStorage || null; } catch (e) { return null; } }
  var S = {
    save: BK.loadFromStorage(rawStorage()),
    prefs: loadPrefs(),
    screen: 'title',
    selChapter: 1,
    offers: [],
    nextPerks: null,      // 테스트 훅: 다음 특성 후보 지정
    lastClearStats: null,
    /* v5 */
    recTab: 'main',
    /* v6.1: 8장 아코디언 펼침 상태 — 탭별 단일 펼침, null = 전체 접힘 */
    recOpen: { main: null, codex: null },
    /* v6.3: 도감 카드 '상세 보기 ▾' 펼침 상태 — 악인 id별, 기본 전체 접힘 */
    cxOpen: {},
    lastUnlocks: [],
    /* v11.5: 도감 36인 장별 필터 (0 = 전체, 1~6 = 해당 장) */
    recFilter: 0,
    /* v11.5: 스테이지 입장 전 첫 초식 선택 중인지 (스테이지 1 입장 전 1회) */
    perkPre: false
  };
  Sfx.setMuted(!!S.prefs.muted);
  Bgm.setMuted(!!S.prefs.muted);
  /* v12.6: 설정 창에 저장된 배경음·효과음 볼륨 적용 (v12.5 이하 저장값은 기본 1 = 기존 음량 그대로) */
  if (typeof Sfx.setVolume === 'function') Sfx.setVolume(S.prefs.sfxVol);
  Bgm.setVolume(S.prefs.bgmVol);

  function loadPrefs() {
    try { return BK.sanitizePrefs(JSON.parse(rawStorage().getItem(BK.PREFS_KEY) || '{}')); } catch (e) { return BK.defaultPrefs(); }
  }
  function savePrefs() {
    try { rawStorage().setItem(BK.PREFS_KEY, JSON.stringify(BK.sanitizePrefs(S.prefs))); } catch (e) {}
  }
  function persist() { BK.saveToStorage(rawStorage(), S.save); }

  var SCREENS = ['title', 'map', 'battle', 'perk', 'result', 'records', 'ending'];
  function show(name) {
    SCREENS.forEach(function (n) {
      var node = el('scr-' + n);
      if (node) node.classList.toggle('active', n === name);
    });
    S.screen = name;
    el('app').dataset.screen = name;
    /* v4.1: 화면별 BGM — 타이틀·지역 선택·악인 기록·결과 = 달빛(타이틀) / 전투·특성 = 결투·보스 트랙 유지 */
    if (name === 'title' || name === 'map' || name === 'records' || name === 'result' || name === 'ending') Bgm.set('title');
    if (name !== 'battle') Bgm.setPaused(false);
    if (name !== 'title' && titleRunMode) exitTitleRunMode(true);
    if (name === 'title') refreshTitle();
    if (name === 'map') refreshMap();
    if (name === 'records') { S.recOpen = { main: null, codex: null }; S.cxOpen = {}; S.recFilter = 0; renderRecords(); }
    tutScreenChange(name);   /* v12.6.2: 첫 체험 튜토리얼 — 화면별 안내·건너뛰기 위치 */
  }

  /* ==========================================================================
     v12.6.2: 첫 체험 튜토리얼
     v12.6.3: 반격·공격(빈틈·반격 창·처형 일섬) 안내 · 기(氣) 100% [일섬·파진] 1줄 보강
     v12.7: 고정 패턴 8단계 수련전(PR)이 최초 체험을 맡는다 — 기존 TUT 는 본전용 상황형 1줄(초식·공격 기회·기(氣) 100%·力鬪)로 남는다
     · 완료 기록이 없는 최초 실행에만 자동 시작: 타이틀(게임 시작) → 첫 초식 → 첫 3회 예고 체험
       → 첫 공격 기회(빈틈·반격 창·처형 일섬)에서 스포트라이트 + 구체적 조작 1줄 → 첫 베기 체험
     · 완료/건너뛰기는 baekin.tutorial.v1 에 저장(try/catch — localStorage 막힌 샌드박스에서도 안전)
     · 상황형 1줄(초식 선택 · 공격 기회 · 기(氣) 100% · 力鬪)은 각 상황이 처음 뜰 때 한 번만
     · ⚙ 설정 '튜토리얼 다시 보기' → v12.7 수련전을 처음부터 다시 시작
     ========================================================================== */
  /* v12.7: 고정 패턴 8단계 수련전 상태 — baekin.practice.v1 { v:1, done } (try/catch 샌드박스 안전) */
  var PR = {
    state: BK.prSanitize(BK.prLoad(rawStorage())),
    on: false, step: 0, key: '', lastEvent: '', mode: '', info: {},
    run: null,
    timers: { step: 0 }
  };
  PR.pending = !PR.state.done;
  var TUT = {
    state: BK.tutSanitize(BK.tutLoad(rawStorage())),
    on: false, perkStepDone: false, trials: 0, step: '',
    attackDone: false, openKind: '', qiPending: false,
    spotTarget: null, spotPad: 4,
    lastBubble: null, lastTip: null, tipAnchor: null,
    bubbleVisible: false, safeTop: null,
    timers: { note: 0, bubble: 0, result: 0, relayout: 0, open: 0, finish: 0, qi: 0 }
  };
  TUT.on = !TUT.state.done && !!PR.state.done;   /* v12.7: 수련전이 아직 남아 있으면 기존 첫 체험(A)은 미루고 수련전(B)이 먼저다 */

  function tutVp() { return { w: window.innerWidth || 390, h: window.innerHeight || 844 }; }
  function tutBox(n) {
    if (!n || !n.getBoundingClientRect) return null;
    var r = n.getBoundingClientRect();
    if (!(r.width >= 1 && r.height >= 1)) return null;
    return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, cx: (r.left + r.right) / 2, cy: (r.top + r.bottom) / 2 };
  }
  /* v12.6.3: 표시 판(stagPop scale .45→1)처럼 transform 이 걸린 요소도 레이아웃 크기로 재는 상자 —
     중심은 transform-origin 50% 50% 라 그대로이고, 크기만 offsetWidth/Height(애니메이션 전 크기)로 잡는다 */
  function tutBoxStill(n) {
    if (!n) return null;
    var r = tutBox(n);
    if (!r) return null;
    var w = n.offsetWidth || r.w, h = n.offsetHeight || r.h;
    if (!(w >= 1 && h >= 1)) return r;
    return { l: r.cx - w / 2, t: r.cy - h / 2, r: r.cx + w / 2, b: r.cy + h / 2, w: w, h: h, cx: r.cx, cy: r.cy };
  }
  function tutShown(n) {
    if (!n) return false;
    try {
      var cs = window.getComputedStyle(n);
      if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) < 0.05) return false;
    } catch (e) { return false; }
    return !!tutBox(n);
  }
  function tutOverlap(a, b) {
    if (!a || !b) return 0;
    var ix = Math.min(a.r, b.r) - Math.max(a.l, b.l);
    var iy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
    return (ix > 0 && iy > 0) ? ix * iy : 0;
  }
  function tutSafeTop() {
    if (TUT.safeTop != null) return TUT.safeTop;
    var h = 0;
    try {
      var probe = document.createElement('div');
      probe.style.cssText = 'position:absolute;left:0;top:0;width:0;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none;';
      el('app').appendChild(probe);
      h = probe.offsetHeight || 0;
      if (probe.parentNode) probe.parentNode.removeChild(probe);
    } catch (e) { h = 0; }
    TUT.safeTop = h;
    return h;
  }

  /* ---------- 스포트라이트 — 얇은 금빛 이중 선 테두리 (발광 없음) ---------- */
  function tutSpotSync() {
    var spot = el('tutSpot'), t = TUT.spotTarget;
    if (!spot) return;
    var r = TUT.spotRect ? TUT.spotRect : (t ? ((t.classList && t.classList.contains('stag-ind')) ? tutBoxStill(t) : tutBox(t)) : null);
    if (!r || !(r.r - r.l >= 1 && r.b - r.t >= 1)) { spot.classList.remove('on'); return; }
    var p = TUT.spotPad, vp = tutVp();
    var l = Math.max(2, r.l - p), tp = Math.max(2, r.t - p);
    var rr = Math.min(vp.w - 2, r.r + p), bb = Math.min(vp.h - 2, r.b + p);
    spot.style.left = Math.round(l) + 'px'; spot.style.top = Math.round(tp) + 'px';
    spot.style.width = Math.round(rr - l) + 'px'; spot.style.height = Math.round(bb - tp) + 'px';
  }
  function tutSpotShow(target, pad) {
    var spot = el('tutSpot');
    if (!spot) return;
    TUT.spotTarget = target || null;
    TUT.spotRect = null;
    TUT.spotPad = pad == null ? 4 : pad;
    if (!TUT.spotTarget) { spot.classList.remove('on'); return; }
    tutSpotSync();
    spot.classList.add('on');
  }
  /* 여러 요소(카드 3장)를 하나로 감싸는 사각형에 스포트라이트 */
  function tutSpotUnion(nodes, pad) {
    var spot = el('tutSpot');
    if (!spot) return false;
    var l = 1e9, t = 1e9, r = -1e9, b = -1e9, n = 0;
    Array.prototype.forEach.call(nodes || [], function (node) {
      var x = tutBox(node);
      if (!x) return;
      n++; l = Math.min(l, x.l); t = Math.min(t, x.t); r = Math.max(r, x.r); b = Math.max(b, x.b);
    });
    if (!n) return false;
    TUT.spotTarget = null;
    TUT.spotRect = { l: l, t: t, r: r, b: b, w: r - l, h: b - t, cx: (l + r) / 2, cy: (t + b) / 2 };
    TUT.spotPad = pad == null ? 4 : pad;
    tutSpotSync();
    spot.classList.add('on');
    return true;
  }
  function tutSpotHide() {
    TUT.spotTarget = null; TUT.spotRect = null;
    var spot = el('tutSpot');
    if (spot) spot.classList.remove('on');
  }

  /* ---------- 건너뛰기 — 우상단 고정(화면마다 기존 버튼을 피해 배치) ---------- */
  function tutSkipShow(on) {
    var sk = el('btnTutSkip');
    if (!sk) return;
    sk.hidden = !on;
    if (!on) return;
    sk.classList.remove('compact');
    var vp = tutVp();
    var w = sk.offsetWidth || 80;
    var left = vp.w - 12 - w, top = 10 + tutSafeTop();
    if (S.screen === 'title') {
      var ir = tutBox(el('btnInk'));
      if (ir) { left = ir.l - 8 - w; top = ir.t; }
    } else if (S.screen === 'battle') {
      var hr = tutBox(document.querySelector('.hud-util'));
      if (hr) { left = hr.l - 8 - w; top = hr.t; }
    } else if (S.screen === 'perk') {
      /* 초식 화면은 상단 머리글이 가운데 정렬 — 우상단 끝과 머리글 텍스트가 겹치면 압축 폭으로 */
      var k = document.querySelector('#scr-perk .perk-head');
      var kr = k ? tutBox(k) : null;
      var hit = false;
      if (kr) {
        Array.prototype.forEach.call(k.querySelectorAll('.perk-kicker, h2, p'), function (n) {
          var rg = document.createRange(); rg.selectNodeContents(n);
          var b = rg.getBoundingClientRect();
          if (b.width > 0 && b.right > left - 3 && b.top < top + 44 && b.bottom > top) hit = true;
        });
      }
      if (hit) {
        sk.classList.add('compact');
        w = sk.offsetWidth || 60;
        left = vp.w - 12 - w;
      }
    }
    sk.style.left = Math.round(left) + 'px';
    sk.style.top = Math.round(top) + 'px';
  }

  /* ---------- 말풍선 — 기존 조작·HUD 를 가리지 않는 자리를 골라 배치 ---------- */
  function tutReserved(screen) {
    var out = [];
    var add = function (n, pad) {
      if (!tutShown(n)) return;
      var r = tutBox(n); if (!r) return;
      var p = pad || 0;
      out.push({ l: r.l - p, t: r.t - p, r: r.r + p, b: r.b + p });
    };
    add(el('btnTutSkip'), 2);
    if (screen === 'title') {
      add(el('btnInk'), 2); add(el('btnSettings'), 2); add(el('titleVer'), 2);
      add(el('titleWeapon'), 2);
      [el('btnStart'), el('btnJourney'), el('btnRecords'), el('btnBossRush'), el('btnRunNew'), el('btnRunContinue'), el('btnRunBack')].forEach(function (n) { add(n, 2); });
    } else if (screen === 'battle') {
      add(document.querySelector('.hud-top'), 2);
      add(document.querySelector('.hud-left'), 2);
      add(document.querySelector('.hud-util'), 2);
      add(el('enemyCard'), 2); add(el('heroVitals'), 2);
      add(el('battleHint'), 2);
      add(document.querySelector('.hud-bottom'), 2);
      add(el('clashUi'), 2);
    } else if (screen === 'perk') {
      add(el('btnPerkArmory'), 2);
      add(document.querySelector('#scr-perk .perk-kicker'), 0);
      add(document.querySelector('#scr-perk .perk-head h2'), 0);
      add(document.querySelector('#scr-perk .perk-head p'), 0);
    }
    return out;
  }
  /* v12.6.3: 초식 두루마리 2줄 안내가 카드 유형 칩을 가리지 않게 카드 윗여백만 잠시 넓힌다 */
  function tutPerkRoom(on) {
    var scr = el('scr-perk');
    if (scr) scr.classList.toggle('tut-perk-tip', !!on);
  }
  function tutBubbleHide() {
    clearTimeout(TUT.timers.bubble); clearTimeout(TUT.timers.result);
    TUT.timers.bubble = 0; TUT.timers.result = 0;
    var b = el('tutBubble');
    if (b) b.classList.remove('on', 'tip', 'result', 'note');
    TUT.bubbleVisible = false;
    TUT.lastTip = null; TUT.tipAnchor = null;
    /* v12.6.3: 안내가 걷히면 스포트라이트·초식 윗여백도 함께 걷는다(남아 있지 않게) */
    tutSpotHide();
    tutPerkRoom(false);
  }
  function tutPickPos(cands, w, h, a, res) {
    var vp = tutVp(), pad = 8;
    var best = null;
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      var x = Math.max(pad, Math.min(vp.w - pad - w, c.x));
      var y = Math.max(pad, Math.min(vp.h - pad - h, c.y));
      var rect = { l: x, t: y, r: x + w, b: y + h };
      if (a && tutOverlap(rect, a) > 0) continue;
      var ov = 0;
      for (var j = 0; j < res.length; j++) ov += tutOverlap(rect, res[j]);
      if (!best || ov < best.ov) best = { x: x, y: y, ov: ov };
      if (ov === 0) break;
    }
    if (!best) {
      var vp2 = tutVp();
      best = { x: (vp2.w - w) / 2, y: (vp2.h - h) / 2, ov: -1 };
    }
    return best;
  }
  function tutPlaceTip(text, opts, autoMs, kind) {
    var bub = el('tutBubble'), txt = el('tutBubbleText');
    if (!bub || !txt) return;
    clearTimeout(TUT.timers.bubble); clearTimeout(TUT.timers.result);
    TUT.timers.bubble = 0; TUT.timers.result = 0;
    txt.textContent = text;
    bub.classList.remove('tip', 'result', 'note');
    bub.classList.add('on', kind || 'tip');
    var vpNow = tutVp();
    bub.style.maxWidth = opts.maxW ? (Math.min(opts.maxW, vpNow.w - 20) + 'px') : '';
    var w = bub.offsetWidth, h = bub.offsetHeight;
    var a = opts.anchor || null;
    var gap = 8, cands = [];
    if (opts.dock) {
      cands.push({ x: opts.dock.cx - w / 2, y: opts.dock.top != null ? opts.dock.top : (opts.dock.bottom - h) });
    }
    if (a) {
      var below = { x: a.cx - w / 2, y: a.b + gap };
      var above = { x: a.cx - w / 2, y: a.t - gap - h };
      if (opts.prefer === 'above') { cands.push(above, below); } else { cands.push(below, above); }
      cands.push({ x: a.r - w, y: a.b + gap });
      cands.push({ x: a.l, y: a.b + gap });
      cands.push({ x: a.r - w, y: a.t - gap - h });
      cands.push({ x: a.l, y: a.t - gap - h });
    }
    if (opts.centerAt) cands.push({ x: opts.centerAt.cx - w / 2, y: opts.centerAt.cy - h / 2 });
    cands.push({ x: (tutVp().w - w) / 2, y: tutVp().h * 0.5 - h / 2 });
    var res = tutReserved(opts.screen || S.screen);
    var pos = tutPickPos(cands, w, h, a, res);
    bub.style.left = Math.round(pos.x) + 'px';
    bub.style.top = Math.round(pos.y) + 'px';
    TUT.bubbleVisible = true;
    TUT.lastBubble = { l: pos.x, t: pos.y, w: w, h: h };
    if (kind === 'note') {
      TUT.lastTip = null; TUT.tipAnchor = null;
      clearTimeout(TUT.timers.note);
      TUT.timers.note = setTimeout(function () { tutBubbleHide(); }, autoMs || 4600);
    } else {
      TUT.lastTip = { text: text, opts: opts, kind: kind || 'tip', autoMs: autoMs || 0 };
      TUT.tipAnchor = a;
      if (autoMs) {
        TUT.timers.bubble = setTimeout(function () { tutBubbleHide(); }, autoMs);
      }
    }
  }
  function tutNote(text) {
    var bub = el('tutBubble'), txt = el('tutBubbleText');
    if (!bub || !txt) return;
    clearTimeout(TUT.timers.bubble); clearTimeout(TUT.timers.result); clearTimeout(TUT.timers.note);
    txt.textContent = text;
    bub.style.maxWidth = '';
    bub.classList.remove('tip', 'result');
    bub.classList.add('on', 'note');
    var vp = tutVp(), w = bub.offsetWidth, h = bub.offsetHeight;
    var cands = [];
    if (TUT.lastBubble) cands.push({ x: TUT.lastBubble.l, y: TUT.lastBubble.t });
    cands.push({ x: vp.w / 2 - w / 2, y: vp.h * 0.5 - h / 2 });
    var res = [];
    [el('btnInk'), el('btnSettings'), el('btnTutSkip'), el('titleWeapon'), el('titleVer')].forEach(function (n) {
      if (!tutShown(n)) return;
      var r = tutBox(n); if (r) res.push({ l: r.l - 2, t: r.t - 2, r: r.r + 2, b: r.b + 2 });
    });
    [document.querySelector('.hud-top'), document.querySelector('.hud-left'), document.querySelector('.hud-util'), el('enemyCard'), el('heroVitals'), document.querySelector('.hud-bottom'), el('titleBlock')].forEach(function (n) {
      if (!tutShown(n)) return;
      var r = tutBox(n); if (r) res.push(r);
    });
    var pos = tutPickPos(cands, w, h, null, res);
    bub.style.left = Math.round(pos.x) + 'px';
    bub.style.top = Math.round(pos.y) + 'px';
    TUT.bubbleVisible = true;
    TUT.lastBubble = { l: pos.x, t: pos.y, w: w, h: h };
    TUT.lastTip = null; TUT.tipAnchor = null;
    TUT.timers.note = setTimeout(function () { tutBubbleHide(); }, 4600);
  }

  /* ---------- 흐름 — 타이틀 → 첫 초식 → 첫 3회 예고 체험 ---------- */
  function tutPersist() { return BK.tutSave(rawStorage(), TUT.state); }
  function tutMarkShown(key) {
    if (TUT.state[key]) return;
    TUT.state = BK.tutMark(TUT.state, key);
    tutPersist();
  }
  function tutPerkHint(isStep) {
    if (PR.on) return;   /* v12.7: 수련전 중에는 기존 안내를 띄우지 않는다 */
    var cards = el('perkCards');
    if (!cards) return;
    tutMarkShown('perk');
    /* v12.6.3: 2줄 안내가 카드 유형 칩을 가리지 않게 카드 윗여백을 잠시 넓힌다 */
    tutPerkRoom(true);
    /* 카드 3장을 실제로 감싸는 사각형에 스포트라이트 (넓은 화면에서 빈 가장자리를 감싸지 않게) */
    if (!tutSpotUnion(document.querySelectorAll('#perkCards .perk-card'), 6)) tutSpotShow(cards, 3);
    var r = tutBox(cards);
    if (!r) return;
    /* 머리글 바로 아래 — 카드 유형 칩을 가리지 않는 자리 */
    var p = document.querySelector('#scr-perk .perk-head p');
    var pr = p ? tutBox(p) : null;
    var top = pr ? (pr.b + 3) : (r.t - 48);
    tutPlaceTip(BK.TUT.TEXT.perk, { screen: 'perk', dock: { cx: r.l + r.w / 2, top: top }, maxW: 344 }, isStep ? 0 : 4200, 'tip');
  }
  function tutOnClash() {
    if (PR.on) return;
    if (TUT.state.clash) return;
    tutMarkShown('clash');
    /* 力鬪 안내 판이 다 뜬 뒤(전환 0.16초) 자리를 잡아 겹침 0 */
    var place = function () {
      var ui = el('clashUi');
      if (!ui || !ui.classList.contains('on')) return;
      var r = tutBox(ui);
      if (r) tutPlaceTip(BK.TUT.TEXT.clash, { screen: 'battle', anchor: r, prefer: 'below' }, 2600, 'tip');
    };
    setTimeout(place, 240);
  }
  function tutOnClashEnd() {
    /* 力鬪 상황형 1줄은 종료와 함께 닫는다(본 튜토리얼 예고 안내와 겹치지 않게) */
    if (PR.on) return;
    var b = el('tutBubble');
    if (b && b.classList.contains('tip') && TUT.lastTip && TUT.lastTip.text === BK.TUT.TEXT.clash) tutBubbleHide();
  }
  /* ---------- v12.6.3: 공격 기회(빈틈 · 반격 창 · 처형 일섬) 안내 ---------- */
  function tutIsOpenText(t) {
    return t === BK.TUT.TEXT.openStagger || t === BK.TUT.TEXT.openCounter || t === BK.TUT.TEXT.openExecution;
  }
  /* 첫 공격 기회는 여유 있게 — 아직 공격 안내를 보여 주지 않았을 때만(+700ms) */
  function tutCombatOpeningBonus() {
    if (PR.on) return BK.PRACTICE.EXEC_BONUS_MS;   /* v12.7: 수련전 — 처형 일섬 창·빈틈 창 여유를 수련 몫으로 */
    return BK.tutOpenBonus(TUT.state);
  }
  function tutOnOpening(info) {
    if (!info || PR.on) return;
    var kind = info.kind || 'stagger';
    TUT.openKind = kind;
    if (TUT.on && TUT.attackDone) return;           /* 이번 체험에서 이미 베어 봤다 */
    if (!TUT.on && TUT.state.attack) return;        /* 상황형 1줄은 최초 1회만 */
    clearTimeout(TUT.timers.open);
    /* 표시 판(stagPop 0.18초)이 다 커진 뒤 자리를 잡아 스포트라이트·말풍선이 겹침 0 */
    TUT.timers.open = setTimeout(function () {
      if (TUT.openKind !== kind) return;
      if (TUT.on && TUT.attackDone) return;
      if (!TUT.on && TUT.state.attack) return;
      var ind = el(kind === 'counter' ? 'counterInd' : (kind === 'execution' ? 'execInd' : 'stagInd'));
      /* 표시 판은 .on 과 함께 0.18초 팝 — 표시 중이면 opacity/스케일과 무관하게 전체 크기로 잡는다 */
      if (!ind || !ind.classList.contains('on') || !tutBoxStill(ind)) return;
      if (!TUT.state.attack) tutMarkShown('attack');
      if (TUT.on) TUT.step = 'attack';
      tutSpotShow(ind, 6);
      var r = tutBoxStill(ind);
      tutPlaceTip(BK.tutOpenText(kind), r ? { screen: 'battle', anchor: r, prefer: 'below' } : { screen: 'battle' }, 0, 'tip');
    }, 190);
  }
  function tutOnOpeningEnd(info) {
    if (PR.on) return;   /* v12.7: 수련전 — 수련 흐름이 직접 관리한다 */
    var kind = (info && info.kind) || TUT.openKind;
    clearTimeout(TUT.timers.open);
    TUT.openKind = '';
    var b = el('tutBubble');
    if (b && b.classList.contains('tip') && TUT.lastTip && tutIsOpenText(TUT.lastTip.text)) {
      tutBubbleHide(); tutSpotHide();
    }
    /* 예고 체험 3회를 마쳤고 아직 베어 보지 않았다면 — 공격 기회가 닫힐 때 첫 체험 완료 */
    if ((kind === 'stagger' || kind === 'counter' || kind === 'execution') && TUT.on && !TUT.attackDone && TUT.trials >= BK.TUT.TRIALS) {
      tutFinish('complete');
    }
  }
  function tutOnAttack(info) {
    if (!info || PR.on) return;
    var kind = info.kind || 'slash';
    if (kind === 'hissatsu') {
      /* 일섬·파진 발동 — 기(氣) 100% 1줄·공격 안내가 떠 있으면 거둔다 */
      var bq = el('tutBubble');
      if (bq && bq.classList.contains('tip') && TUT.lastTip && (TUT.lastTip.text === BK.TUT.TEXT.qi || tutIsOpenText(TUT.lastTip.text))) {
        tutBubbleHide(); tutSpotHide();
      }
      return;
    }
    if (!TUT.on || TUT.attackDone) return;
    /* 빈틈·반격 창·처형 일섬에서 첫 베기/처형 성공 */
    TUT.attackDone = true;
    TUT.step = 'attack-done';
    clearTimeout(TUT.timers.open);
    tutSpotHide();
    var ind = el(kind === 'execution' ? 'execInd' : (TUT.openKind === 'counter' ? 'counterInd' : 'stagInd'));
    var r = ind ? tutBox(ind) : null;
    tutPlaceTip(BK.tutAttackGoodText(kind), r ? { screen: 'battle', anchor: r, prefer: 'below' } : { screen: 'battle' }, 1200, 'result');
    if (TUT.trials >= BK.TUT.TRIALS) {
      clearTimeout(TUT.timers.finish);
      TUT.timers.finish = setTimeout(function () { if (TUT.on && TUT.attackDone) tutFinish('complete'); }, 1150);
    }
  }
  /* ---------- v12.6.3: 기(氣) 100% [일섬·파진] 1줄 (상황형 · 최초 1회) ---------- */
  function tutQiReadyNow() {
    try {
      return !!(window.Combat && window.Combat.isActive && window.Combat.isActive() && window.Combat.qiNow && window.Combat.qiNow() >= 100);
    } catch (e) { return false; }
  }
  function tutTryQiTip() {
    if (PR.on) return;                               /* v12.7: 수련전 중에는 기존 1줄을 미룬다 */
    if (TUT.state.qi || !TUT.qiPending) return;
    if (TUT.on) return;                               /* 본 튜토리얼 1줄과 겹치지 않게 끝난 뒤에 */
    if (S.screen !== 'battle' || !tutQiReadyNow()) { TUT.qiPending = false; return; }
    if (TUT.bubbleVisible) {                          /* 완료·건너뛰기 안내가 걷힌 뒤 */
      clearTimeout(TUT.timers.qi);
      TUT.timers.qi = setTimeout(tutTryQiTip, 500);
      return;
    }
    TUT.qiPending = false;
    tutMarkShown('qi');
    var btn = el('btnHissatsu');
    var r = btn ? tutBox(btn) : null;
    if (r) tutSpotShow(btn, 5);
    /* 버튼 바로 위 조작 안내선 위의 빈 자리 — 조작 버튼·힌트·HUD 를 가리지 않게 */
    var hint = el('battleHint');
    var hr = hint ? tutBox(hint) : null;
    var dock = r ? { cx: r.cx, bottom: hr ? (hr.t - 4) : (r.t - 8) } : null;
    tutPlaceTip(BK.TUT.TEXT.qi, r ? { screen: 'battle', anchor: r, prefer: 'above', dock: dock, maxW: 356 } : { screen: 'battle', maxW: 356 }, 4200, 'tip');
  }
  function tutOnQiFull() {
    if (PR.on) return;
    if (TUT.state.qi || TUT.qiPending) return;
    TUT.qiPending = true;
    if (TUT.on) return;                               /* 본 튜토리얼이 끝나면 tutFinish 가 이어서 보여 준다 */
    tutTryQiTip();
  }
  function tutFinish(kind) {
    if (!TUT.on) return;
    var tele = el('telegraph');
    if (tele) tele.classList.remove('tut-focus');
    clearTimeout(TUT.timers.open); clearTimeout(TUT.timers.finish);
    tutSpotHide();
    tutSkipShow(false);
    TUT.on = false; TUT.step = ''; TUT.trials = 0; TUT.perkStepDone = false; TUT.openKind = '';
    TUT.state = BK.tutComplete(TUT.state);
    tutPersist();
    if (window.Combat && window.Combat.tutRelease) window.Combat.tutRelease();
    tutNote(kind === 'skip' ? BK.TUT.TEXT.skip : BK.TUT.TEXT.done);
    /* v12.6.3: 기(氣) 100% 를 이미 달성해 둔 채 끝났다면 안내가 걷힌 뒤 1줄 */
    if (TUT.qiPending) {
      clearTimeout(TUT.timers.qi);
      TUT.timers.qi = setTimeout(tutTryQiTip, 520);
    }
  }
  function tutSkipNow() {
    if (!TUT.on) return;
    if (!Sfx.isMuted()) Sfx.tap();
    tutFinish('skip');
  }
  function tutReplay() {
    BK.tutClear(rawStorage());
    TUT.state = BK.tutDefault();
    TUT.on = true; TUT.perkStepDone = false; TUT.trials = 0; TUT.step = '';
    TUT.attackDone = false; TUT.openKind = ''; TUT.qiPending = false;
    clearTimeout(TUT.timers.open); clearTimeout(TUT.timers.finish); clearTimeout(TUT.timers.qi);
    tutBubbleHide(); tutSpotHide(); tutSkipShow(false); tutPerkRoom(false);
    closeSettings(true);
    if (window.Combat && window.Combat.isActive && window.Combat.isActive()) window.Combat.stop();
    if (S.screen !== 'title') show('title');
    else { refreshTitle(); tutScreenChange('title'); }
    if (!Sfx.isMuted()) Sfx.tap();
    return true;
  }
  function tutScreenChange(name) {
    if (!el('tutLayer')) return;
    tutSpotHide();
    if (name !== 'perk') tutPerkRoom(false);
    if (name !== 'battle') { TUT.openKind = ''; clearTimeout(TUT.timers.open); }
    var b = el('tutBubble');
    if (b && b.classList.contains('note')) {
      /* 완료·건너뛰기 안내는 화면이 바뀌어도 잠깐 유지 */
    } else {
      clearTimeout(TUT.timers.bubble); clearTimeout(TUT.timers.result);
      if (b) b.classList.remove('on', 'tip', 'result');
      TUT.bubbleVisible = false; TUT.lastTip = null; TUT.tipAnchor = null;
    }
    if (name === 'title') {
      tutSkipShow(TUT.on);
      if (TUT.on) {
        TUT.step = 'title';
        var start = el('btnStart');
        var r = tutBox(start);
        if (r) {
          tutSpotShow(start, 4);
          tutPlaceTip(BK.TUT.TEXT.title, { screen: 'title', anchor: r, prefer: 'above' }, 0, 'tip');
        }
      }
    } else if (name === 'perk') {
      if (TUT.on && !TUT.perkStepDone) {
        TUT.step = 'perk';
        tutSkipShow(true);
        tutPerkHint(true);
      } else if (!TUT.on) {
        tutSkipShow(false);
        if (!TUT.state.perk) tutPerkHint(false);   /* 상황형 1줄 — 초식 선택 두루마리 최초 1회 */
      } else {
        tutSkipShow(true);
      }
    } else if (name === 'battle') {
      if (PR.on) { tutSkipShow(true); }   /* v12.7: 수련전 — 건너뛰기 상시 */
      else { TUT.step = TUT.on ? 'battle' : TUT.step; tutSkipShow(TUT.on); }
    } else {
      if (!PR.on) tutSkipShow(false);
    }
  }
  /* 전투 콜백 — 첫 3회 예고 체험 */
  function tutCombatActive() { return TUT.on && !PR.on; }
  function tutCombatCount() { return TUT.trials; }
  function tutCombatHit(info) {
    if (!TUT.on || PR.on || !info) return;
    TUT.step = 'battle';
    var tele = el('telegraph');
    if (tele) tele.classList.add('tut-focus');
    var tr = tutBox(tele);
    if (!tr) return;
    tutSkipShow(true);
    tutSpotShow(tele, 5);
    tutPlaceTip(BK.tutTrialText(info.trial, { heavy: !!info.heavy, crush: !!info.crush }), { screen: 'battle', anchor: tr, prefer: 'below' }, 0, 'tip');
  }
  function tutCombatResolved(info) {
    if (!TUT.on || PR.on || !info) return;
    var tele = el('telegraph');
    if (tele) tele.classList.remove('tut-focus');
    TUT.trials = Math.min(BK.TUT.TRIALS, TUT.trials + 1);
    var good = BK.tutTrialGood(info.outcome, { heavy: !!info.heavy, crush: !!info.crush });
    var tr = tutBox(tele);
    /* v12.6.3: 공격을 이미 해 봤고 예고 체험 3회를 마쳤다면 여기서 완료 */
    if (TUT.attackDone && TUT.trials >= BK.TUT.TRIALS) { tutFinish('complete'); return; }
    tutSpotHide();
    /* 성공 직후 공격 기회가 열리면 onOpening 이 곧 공격 1줄로 바꿔 띄운다(잠깐 겹쳐도 같은 틱) */
    tutPlaceTip(good ? BK.TUT.TEXT.good : BK.TUT.TEXT.miss, tr ? { screen: 'battle', anchor: tr, prefer: 'below' } : { screen: 'battle' }, 1400, 'result');
  }
  function tutPerkChosen() {
    if (TUT.on && !TUT.perkStepDone) TUT.perkStepDone = true;
    tutSpotHide();
    tutBubbleHide();
  }
  function tutRelayout() {
    if (!TUT.on && !TUT.bubbleVisible && !PR.on) return;
    clearTimeout(TUT.timers.relayout);
    TUT.timers.relayout = setTimeout(function () {
      if (PR.on) {
        /* v12.7: 수련전 — 건너뛰기·스포트라이트·말풍선을 새 화면 크기에 맞춰 다시 놓는다 */
        tutSkipShow(true);
        if (PR.spotTarget) tutSpotSync();
        if (TUT.lastTip) {
          var p0 = TUT.lastTip, o0 = p0.opts || {}, tgt = TUT.spotTarget;
          if (tgt && o0.anchor) {
            var rr0 = (tgt.classList && tgt.classList.contains('stag-ind')) ? tutBoxStill(tgt) : tutBox(tgt);
            if (rr0) o0 = Object.assign({}, o0, { anchor: rr0 });
          }
          tutPlaceTip(p0.text, o0, p0.autoMs || 0, p0.kind);
        } else if (PR.key === 'hissatsu' || PR.key === 'yangtang') {
          prButtonTip(PR.key);
        }
        return;
      }
      tutSkipShow(!!TUT.on && (S.screen === 'title' || S.screen === 'perk' || S.screen === 'battle'));
      if (TUT.spotTarget) tutSpotSync();
      if (TUT.lastTip) {
        var lt = TUT.lastTip;
        tutPlaceTip(lt.text, lt.opts, lt.autoMs || 0, lt.kind);
      }
    }, 140);
  }

  /* ==========================================================================
     v12.7: 고정 패턴 8단계 수련전(PR) — 본전 1장과 완전히 분리된 독립 수련 결투
     · 최초 1회 자동 실행(baekin.practice.v1 done=0). 수련용 런(PR.run)만 따로 만들어 S.save.run·기록·보상은 그대로
     · 8단계 고정: 1 쳐내기 · 2 막기 · 3 회피 · 4 강타·파강(破剛) · 5 공격(연속 베기) · 6 일섬·파진(破陣) · 7 약탕 · 8 처형 일섬
     · 우상단 [건너뛰기] 상시(44px) · 완료/건너뛰기 1줄 안내 · ⚙ 설정 '튜토리얼 다시 보기' 로 언제든 재실행
     ========================================================================== */
  function prClearTimers() { clearTimeout(PR.timers.step); PR.timers.step = 0; }

  function prButtonTip(key) {
    var btn = el(key === 'hissatsu' ? 'btnHissatsu' : 'btnYangtang');
    var r = btn ? tutBox(btn) : null;
    if (!r) return;
    tutSpotShow(btn, 5);
    /* 버튼 바로 위 조작 안내선 위의 빈 자리 — 조작 버튼·힌트·HUD 를 가리지 않게 */
    var hint = el('battleHint');
    var hr = hint ? tutBox(hint) : null;
    var dock = { cx: r.cx, bottom: hr ? (hr.t - 4) : (r.t - 8) };
    tutPlaceTip(BK.prText(key, {}), { screen: 'battle', anchor: r, prefer: 'above', dock: dock, maxW: 344 }, 0, 'tip');
  }

  /* 전투 쪽 수련전 이벤트(onPractice) — 단계 안내·결과·재시도·완료 */
  function prOnEvent(ev) {
    if (!ev || !PR.on) return;
    PR.lastEvent = ev.ev || '';
    if (ev.ev === 'step') {
      PR.step = ev.step || 0; PR.key = ev.key || ''; PR.info = {};
      prClearTimers();
      tutBubbleHide();
      tutSkipShow(true);
      if (ev.key === 'attack' || ev.key === 'exec') {
        /* 표시 판(stagPop 0.18초 · execInd)이 다 뜬 뒤 자리를 잡아 스포트라이트·말풍선이 겹침 0 */
        PR.timers.step = setTimeout(function () {
          if (!PR.on || PR.key !== ev.key || PR.step !== ev.step) return;
          var ind = el(ev.key === 'attack' ? 'stagInd' : 'execInd');
          if (!ind || !ind.classList.contains('on') || !tutBoxStill(ind)) return;
          var rb = tutBoxStill(ind);
          tutSpotShow(ind, 6);
          tutPlaceTip(BK.prText(ev.key, {}), { screen: 'battle', anchor: rb, prefer: 'below', maxW: 344 }, 0, 'tip');
        }, 210);
      } else if (ev.key === 'hissatsu' || ev.key === 'yangtang') {
        PR.timers.step = setTimeout(function () { if (PR.on && PR.key === ev.key) prButtonTip(ev.key); }, 60);
      }
      return;
    }
    if (ev.ev === 'hit') {
      PR.step = ev.step; PR.key = ev.key; PR.info = { req: ev.req, dir: ev.dir };
      tutSkipShow(true);
      var tele = el('telegraph');
      var tr = tutBox(tele);
      if (tr) {
        if (tele) tele.classList.add('tut-focus');
        tutSpotShow(tele, 5);
        tutPlaceTip(BK.prText(ev.key, { req: ev.req }), { screen: 'battle', anchor: tr, prefer: 'below', maxW: 344 }, 0, 'tip');
      }
      return;
    }
    if (ev.ev === 'slash') {
      var ind2 = el('stagInd');
      var r2 = ind2 ? tutBoxStill(ind2) : null;
      if (r2) tutPlaceTip(BK.prText('attackCount', { n: ev.count, need: ev.need }), { screen: 'battle', anchor: r2, prefer: 'below', maxW: 344 }, 0, 'tip');
      return;
    }
    if (ev.ev === 'ok') {
      tutSpotHide();
      var tele2 = el('telegraph'); if (tele2) tele2.classList.remove('tut-focus');
      tutPlaceTip(BK.prGoodText(ev.step), { screen: 'battle', maxW: 344 }, ev.step === 8 ? 2600 : (ev.step === 6 ? 1700 : 950), 'result');
      return;
    }
    if (ev.ev === 'retry') {
      tutSpotHide();
      var tele3 = el('telegraph'); if (tele3) tele3.classList.remove('tut-focus');
      tutPlaceTip(BK.prRetryText(ev.key, ev.outcome, ev), { screen: 'battle', maxW: 344 }, 1150, 'result');
      return;
    }
    if (ev.ev === 'done') { prFinish('complete'); return; }
  }

  function prStart(mode) {
    if (PR.on) return false;
    PR.on = true; PR.step = 1; PR.key = 'parry'; PR.lastEvent = 'start'; PR.mode = mode || 'auto'; PR.info = {};
    prClearTimers();
    /* 본전 저장(S.save.run)과 무관한 수련용 런 — 장착한 명검·무장은 그대로 쓴다 */
    PR.run = BK.newPracticeRun(currentBlade().id);
    tutSpotHide(); tutBubbleHide(); tutPerkRoom(false); tutSkipShow(false);
    if (el('btnPauseQuit')) el('btnPauseQuit').textContent = '수련전 그만두기';
    if (S.screen !== 'battle') show('battle'); else tutScreenChange('battle');
    Sfx.unlock();
    Bgm.setPaused(false);
    Bgm.set('duel');
    Combat.startPractice(PR.run, {
      onPractice: prOnEvent,
      tutOpeningBonus: tutCombatOpeningBonus,
      onOpening: tutOnOpening, onOpeningEnd: tutOnOpeningEnd, onAttack: tutOnAttack, onQiFull: tutOnQiFull,
      onClash: tutOnClash, onClashEnd: tutOnClashEnd
    });
    tutSkipShow(true);
    /* 인트로 배너가 떠 있는 동안 1줄 안내 */
    tutPlaceTip(BK.PRACTICE.TEXT.intro, { screen: 'battle', maxW: 336 }, 1500, 'tip');
    return true;
  }

  /* 수련전 종료 — 완료(complete) 또는 건너뛰기(skip). 본전으로는 항상 무손상 복귀 */
  function prFinish(kind) {
    if (!PR.on) return;
    PR.on = false;
    prClearTimers();
    tutSpotHide(); tutBubbleHide(); tutSkipShow(false); tutPerkRoom(false);
    var tele = el('telegraph'); if (tele) tele.classList.remove('tut-focus');
    if (window.Combat && window.Combat.isActive && window.Combat.isActive()) window.Combat.stop();
    /* 수련전을 마치면(완료·건너뛰기) 기존 첫 체험 안내는 완료로 넘긴다 — 이중 튜토리얼 방지(상황형 1줄 플래그는 유지) */
    if (!TUT.state.done) { TUT.state = BK.tutComplete(TUT.state); tutPersist(); }
    TUT.on = false;
    PR.state = BK.prComplete(PR.state);
    BK.prSave(rawStorage(), PR.state);
    PR.pending = false;
    PR.lastEvent = kind === 'skip' ? 'skip' : 'complete';
    if (el('btnPauseQuit')) el('btnPauseQuit').textContent = '지역 선택으로';
    if (S.screen !== 'title') show('title'); else refreshTitle();
    tutNote(kind === 'skip' ? BK.PRACTICE.TEXT.skip : BK.PRACTICE.TEXT.done);
  }
  function prSkipNow() {
    if (!PR.on) return;
    if (!Sfx.isMuted()) Sfx.tap();
    prFinish('skip');
  }
  /* ⚙ 설정 '튜토리얼 다시 보기' — 수련전을 처음부터 다시 (저장된 기록·진행은 그대로) */
  function prReplay() {
    closeSettings(true);
    if (window.Combat && window.Combat.isActive && window.Combat.isActive()) window.Combat.stop();
    BK.prClear(rawStorage());
    PR.state = BK.prDefault();
    PR.on = false;
    prClearTimers();
    tutBubbleHide(); tutSpotHide(); tutSkipShow(false); tutPerkRoom(false);
    if (!Sfx.isMuted()) Sfx.tap();
    return prStart('replay');
  }

  /* v12.6: 소리 옵션은 설정 창 안쪽으로 이동 — 밖에 있던 ♪ 버튼 대신 설정 창 스위치를 동기화 */
  function soundUI() {
    var on = !Sfx.isMuted();
    var sw = el('setSoundSwitch');
    if (sw) {
      sw.classList.toggle('on', on);
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      sw.setAttribute('aria-label', on ? '전체 소리 켜짐 — 끄기' : '전체 소리 꺼짐 — 켜기');
      var tx = sw.querySelector('.sm-sw-tx');
      if (tx) tx.textContent = on ? '켜짐' : '꺼짐';
    }
  }
  function toggleSound() {
    Sfx.setMuted(!Sfx.isMuted());
    S.prefs.muted = Sfx.isMuted();
    savePrefs();
    Bgm.setMuted(Sfx.isMuted());
    if (!Sfx.isMuted()) { Sfx.unlock(); Sfx.tap(); Bgm.unlock(); }
    soundUI();
  }
  /* v4: 수묵화 시네마 모드(구로사와풍) — baekin.prefs.v1 에 저장 */
  function inkUI() {
    var on = !!(S.prefs && S.prefs.ink);
    [el('btnInk'), el('btnInk2')].forEach(function (b) {
      if (!b) return;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = on ? '수묵 필터 켜짐 — 끄기' : '수묵 필터 꺼짐 — 켜기';
    });
    var p = el('btnInkPause');
    if (p) p.textContent = '수묵 필터 — ' + (on ? '켬' : '끔');
    /* v12.6: 설정 창 수묵 스위치도 같은 상태를 본다 */
    var s = el('setInkSwitch');
    if (s) {
      s.classList.toggle('on', on);
      s.setAttribute('aria-checked', on ? 'true' : 'false');
      s.setAttribute('aria-label', on ? '수묵 필터 켜짐 — 끄기' : '수묵 필터 꺼짐 — 켜기');
      var t = s.querySelector('.sm-sw-tx');
      if (t) t.textContent = on ? '켜짐' : '꺼짐';
    }
  }
  function applyInk() {
    var on = !!(S.prefs && S.prefs.ink);
    el('app').classList.toggle('ink-mode', on);
    inkUI();
  }
  function toggleInk() {
    BK.togglePref(S.prefs, 'ink');
    savePrefs();
    applyInk();
    if (!Sfx.isMuted()) { Sfx.unlock(); Sfx.tap(); }
  }

  /* ==========================================================================
     v12.6: 설정(옵션) 창 — 소리(배경음·효과음·음소거) · 화면(수묵) · 데이터 관리
     · 화면 바깥의 ♪ 소리 버튼을 없애고, 타이틀 상단과 전투 HUD·일시정지에서 ⚙ 로 연다.
     · 저장 키는 그대로: baekin.prefs.v1(설정) · baekin.save.v1(세이브)
     · 데이터 관리: 저장소 확인 · 저장 요약 · 백업 코드 복사/복원 · JSON 파일 입출력 · 초기화(2단계)
     ========================================================================== */
  var SET = { battle: false, restoreArmed: false, parsed: null, resetArmed: false };

  function settingsOpen() { return !!(el('settingsModal') && el('settingsModal').classList.contains('on')); }
  function verPct(v) { var n = Number(v); return isFinite(n) ? Math.round(Math.min(1, Math.max(0, n)) * 100) : 100; }

  function versionUI() {
    var v = BK.V14 || BK.V132 || BK.V1311 || BK.V131 || BK.V13 || BK.V1272 || BK.V1271 || BK.V127 || BK.V1263 || BK.V1262 || BK.V1261 || BK.V126 || 'v14.0';
    if (el('titleVerNum')) el('titleVerNum').textContent = v;
    if (el('titleVer')) el('titleVer').setAttribute('aria-label', '게임 버전 ' + v);
    if (el('setVersion')) el('setVersion').textContent = '척준경: 백인 ' + v;
  }

  function storageAvailable() {
    try {
      var ls = rawStorage();
      if (!ls) return false;
      var k = '__baekin_probe__';
      ls.setItem(k, '1');
      var ok = ls.getItem(k) === '1';
      ls.removeItem(k);
      return ok;
    } catch (e) { return false; }
  }

  function dataMsg(text, kind) {
    var n = el('setDataMsg');
    if (!n) return;
    n.className = 'sm-msg' + (kind ? (' ' + kind) : '');
    n.textContent = text || '';
  }

  function dataSummaryHtml(sum) {
    var s = sum || BK.saveSummary(S.save);
    return '<div class="sm-sum-box"><span>팔도 평정</span><b>' + s.cleared + ' / ' + s.totalChapters + '도</b></div>' +
      '<div class="sm-sum-box"><span>악인 약점 도감</span><b>' + s.codex + ' / ' + s.codexTotal + '</b></div>' +
      '<div class="sm-sum-box"><span>악인 처단 누계</span><b>' + s.kills + '인</b></div>' +
      '<div class="sm-sum-box"><span>무장</span><b>' + (s.warriors == null ? s.weapons : s.warriors) + ' / ' + (s.warriorsTotal == null ? s.weaponsTotal : s.warriorsTotal) + '</b></div>' +
      '<div class="sm-sum-box"><span>출전 / 평정</span><b>' + s.plays + ' / ' + s.clears + '판</b></div>' +
      '<div class="sm-sum-box"><span>' + (s.hasRun ? '이어 할 여정' : '진행 중인 여정') + '</span><b>' +
        (s.hasRun ? ('제' + s.runChapter + '장 ' + s.runStage + '/6') : '없음') + '</b></div>';
  }

  /* 설정 창 안의 모든 표시를 현재 S · 저장소 상태로 맞춘다 */
  function syncSettings() {
    var bgm = el('setBgmVol'), sfx = el('setSfxVol');
    if (bgm) { var bv = verPct(S.prefs.bgmVol); bgm.value = String(bv); bgm.setAttribute('aria-valuetext', bv + '%'); if (el('setBgmOut')) el('setBgmOut').textContent = bv + '%'; }
    if (sfx) { var sv = verPct(S.prefs.sfxVol); sfx.value = String(sv); sfx.setAttribute('aria-valuetext', sv + '%'); if (el('setSfxOut')) el('setSfxOut').textContent = sv + '%'; }
    soundUI();
    inkUI();
    /* 데이터 관리 */
    var avail = storageAvailable();
    var st = el('setStoreState');
    if (st) {
      st.dataset.state = avail ? 'ok' : 'warn';
      st.textContent = avail
        ? '브라우저 저장소 사용 가능 — 이 기기에 자동 저장 중'
        : '브라우저 저장소를 쓸 수 없습니다 — 시크릿 모드·용량 부족일 수 있습니다. 백업 코드를 꼭 남겨 두세요.';
    }
    if (el('setSummary')) el('setSummary').innerHTML = dataSummaryHtml();
    var inBattle = Combat.isActive();
    ['btnBackupCopy', 'btnBackupExport', 'btnBackupPaste', 'btnBackupImport', 'btnDataReset'].forEach(function (id) {
      var b = el(id);
      if (b) b.disabled = inBattle && id !== 'btnBackupCopy' && id !== 'btnBackupExport';
    });
    if (inBattle) dataMsg('전투 중에는 복원·초기화를 할 수 없습니다 — 일시정지에서 지역 선택으로 나온 뒤 사용해 주세요.', 'warn');
    versionUI();
  }

  function openSettings() {
    SET.battle = Combat.isActive();
    /* 전투 중이면 먼저 멈춰 세운다 — 설정을 만지는 동안 적이 치지 않게 */
    if (SET.battle) {
      var cs = Combat.state ? Combat.state() : null;
      if (cs && !cs.paused) Combat.pause();
    }
    SET.parsed = null; SET.restoreArmed = false; SET.resetArmed = false;
    if (el('setCodeBox')) el('setCodeBox').hidden = true;
    if (el('setRestoreBox')) el('setRestoreBox').hidden = true;
    if (el('setResetConfirm')) el('setResetConfirm').hidden = true;
    dataMsg('', '');
    syncSettings();
    var m = el('settingsModal');
    m.classList.add('on'); m.setAttribute('aria-hidden', 'false');
    var sheet = el('settingsSheet'); if (sheet) sheet.scrollTop = 0;
    if (el('settingsBody')) el('settingsBody').scrollTop = 0;
    if (!Sfx.isMuted()) { Sfx.unlock(); Sfx.tap(); }
  }

  function closeSettings(silent) {
    var m = el('settingsModal');
    if (!m) return;
    m.classList.remove('on'); m.setAttribute('aria-hidden', 'true');
    SET.parsed = null; SET.restoreArmed = false; SET.resetArmed = false;
    if (el('setResetConfirm')) el('setResetConfirm').hidden = true;
    if (!silent && !Sfx.isMuted()) Sfx.tap();
  }

  function fillCodeBox(text) {
    var box = el('setCodeBox'), area = el('setCodeArea');
    if (!box || !area) return;
    area.value = text;
    box.hidden = false;
    try { area.setSelectionRange(0, text.length); } catch (e) {}
  }

  function copyText(text, okMsg) {
    function done(ok) {
      if (ok) dataMsg(okMsg, 'ok');
      else dataMsg('복사가 막혀 있습니다 — 아래 코드 상자를 길게 눌러 [전체 선택] 뒤 복사해 주세요.', 'warn');
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
        return;
      }
    } catch (e) {}
    done(false);
  }

  function backupCode() { return BK.buildBackup(S.save, S.prefs, Date.now()); }

  function copyBackup() {
    var code = backupCode();
    fillCodeBox(code);
    copyText(code, '백업 코드를 복사했습니다 — 안전한 곳에 붙여 두세요.');
  }

  function exportBackup() {
    try {
      var code = backupCode();
      var safe = 'baekin-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      var blob = new Blob([code], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = safe; a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
      dataMsg('백업 파일(' + safe + ')을 내보냈습니다 — 공유 시트나 다운로드 폴더를 확인해 주세요.', 'ok');
      fillCodeBox(code);
    } catch (e) {
      dataMsg('파일 내보내기가 막혔습니다 — [백업 코드 복사]로 코드를 남겨 두세요.', 'warn');
    }
  }

  function showRestoreBox(prefill) {
    var box = el('setRestoreBox'), area = el('setRestoreArea');
    if (!box || !area) return;
    box.hidden = false;
    SET.parsed = null; SET.restoreArmed = false;
    if (el('setRestorePreview')) { el('setRestorePreview').hidden = true; el('setRestorePreview').innerHTML = ''; }
    if (el('btnRestoreApply')) el('btnRestoreApply').hidden = true;
    if (prefill) area.value = prefill;
    area.focus();
    try { area.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }

  /* 저장 요약 ÷ 복원 미리보기 공통 문구 */
  function summaryLine(sum, savedAt) {
    var when = '';
    if (savedAt) {
      try {
        var d = new Date(savedAt);
        when = d.getFullYear() + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + ('0' + d.getDate()).slice(-2) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      } catch (e) { when = ''; }
    }
    return (when ? '<b>' + when + '</b> 백업 · ' : '') +
      '팔도 <b>' + sum.cleared + '/' + sum.totalChapters + '</b> · 약점 도감 <b>' + sum.codex + '/' + sum.codexTotal + '</b> · 처단 <b>' + sum.kills + '인</b>' +
      (sum.hasRun ? (' · 이어 할 여정 <b>제' + sum.runChapter + '장 ' + sum.runStage + '/6</b>') : '') +
      '<br>이 백업으로 복원하면 지금 이 기기의 기록이 위 내용으로 바뀝니다.';
  }

  function checkRestore() {
    var area = el('setRestoreArea');
    var res = BK.parseBackup(area ? area.value : '');
    if (!res.ok) {
      SET.parsed = null; SET.restoreArmed = false;
      if (el('setRestorePreview')) { el('setRestorePreview').hidden = true; }
      if (el('btnRestoreApply')) el('btnRestoreApply').hidden = true;
      dataMsg('복원할 수 없습니다 — ' + res.message, 'warn');
      return res;
    }
    SET.parsed = res; SET.restoreArmed = true;
    if (el('setRestorePreview')) {
      el('setRestorePreview').innerHTML = summaryLine(res.summary, res.savedAt);
      el('setRestorePreview').hidden = false;
    }
    if (el('btnRestoreApply')) el('btnRestoreApply').hidden = false;
    dataMsg('백업 코드를 확인했습니다 — 아래 [이 백업으로 복원]을 누르면 적용됩니다.', 'ok');
    return res;
  }

  function applySoundPrefs() {
    Sfx.setMuted(!!S.prefs.muted);
    Bgm.setMuted(!!S.prefs.muted);
    if (typeof Sfx.setVolume === 'function') Sfx.setVolume(S.prefs.sfxVol);
    Bgm.setVolume(S.prefs.bgmVol);
    soundUI();
  }

  function refreshAfterDataChange() {
    S.offers = []; S.nextPerks = null; S.lastUnlocks = []; S.cxOpen = {}; S.recOpen = { main: null, codex: null }; S.recFilter = 0;
    refreshTitle();
    refreshArmoryLabels();
    if (typeof refreshRushUi === 'function') refreshRushUi();
    if (S.screen === 'map') refreshMap();
    if (S.screen === 'records') renderRecords();
    syncSettings();
  }

  function restoreBackup() {
    if (!SET.parsed || !SET.restoreArmed) { dataMsg('먼저 [코드 확인]을 눌러 백업을 확인해 주세요.', 'warn'); return false; }
    if (Combat.isActive()) { dataMsg('전투 중에는 복원할 수 없습니다 — 일시정지에서 지역 선택으로 나온 뒤 다시 시도해 주세요.', 'warn'); return false; }
    var p = SET.parsed;
    S.save = p.save;
    persist();
    S.prefs = BK.sanitizePrefs(p.prefs);
    savePrefs();
    applySoundPrefs();
    applyInk();
    refreshAfterDataChange();
    SET.restoreArmed = false; SET.parsed = null;
    if (el('btnRestoreApply')) el('btnRestoreApply').hidden = true;
    if (el('setRestorePreview')) el('setRestorePreview').hidden = true;
    if (el('setRestoreBox')) el('setRestoreBox').hidden = true;
    if (el('setCodeBox')) el('setCodeBox').hidden = true;
    dataMsg('백업을 복원했습니다 — 팔도 ' + BK.saveSummary(S.save).cleared + '/8도 · 처단 ' + BK.saveSummary(S.save).kills + '인이 되살아났습니다.', 'ok');
    showToast('<span class="t-seal">復</span><span><b>백업 복원 완료</b> 기록·도감·명검이 되살아났습니다</span>');
    if (Sfx && !Sfx.isMuted()) { Sfx.unlock(); Sfx.tap(); }
    return true;
  }

  function resetData() {
    if (Combat.isActive()) { dataMsg('전투 중에는 초기화할 수 없습니다 — 일시정지에서 지역 선택으로 나온 뒤 다시 시도해 주세요.', 'warn'); return false; }
    try {
      rawStorage().removeItem(BK.SAVE_KEY);
      rawStorage().removeItem(BK.PREFS_KEY);
    } catch (e) {}
    S.save = BK.newSave();
    S.prefs = BK.defaultPrefs();
    persist();
    savePrefs();
    applySoundPrefs();
    applyInk();
    if (S.screen !== 'title') show('title');
    refreshAfterDataChange();
    SET.resetArmed = false;
    if (el('setResetConfirm')) el('setResetConfirm').hidden = true;
    dataMsg('모든 기록을 지웠습니다 — 처음부터 다시 시작합니다.', 'ok');
    return true;
  }

  function armReset() {
    if (Combat.isActive()) { dataMsg('전투 중에는 초기화할 수 없습니다 — 일시정지에서 지역 선택으로 나온 뒤 다시 시도해 주세요.', 'warn'); return; }
    SET.resetArmed = true;
    if (el('setResetConfirm')) el('setResetConfirm').hidden = false;
    dataMsg('아래 [초기화 실행]을 한 번 더 눌러야 지워집니다.', 'warn');
    try { el('setResetConfirm').scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }

  /* 설정 창 안 버튼 배선 */
  function bindSettings() {
    if (el('btnSettings')) el('btnSettings').addEventListener('click', function () { openSettings(); });
    if (el('btnSettings2')) el('btnSettings2').addEventListener('click', function () { openSettings(); });
    if (el('btnPauseSettings')) el('btnPauseSettings').addEventListener('click', function () { Sfx.tap(); openSettings(); });
    if (el('btnSettingsClose')) el('btnSettingsClose').addEventListener('click', function () { closeSettings(); });
    if (el('settingsBackdrop')) el('settingsBackdrop').addEventListener('click', function () { closeSettings(); });

    if (el('setSoundSwitch')) el('setSoundSwitch').addEventListener('click', function () { toggleSound(); });
    if (el('setInkSwitch')) el('setInkSwitch').addEventListener('click', function () { toggleInk(); });

    var bgm = el('setBgmVol'), sfx = el('setSfxVol');
    if (bgm) {
      bgm.addEventListener('input', function () {
        var v = Number(bgm.value) / 100;
        S.prefs.bgmVol = v;
        if (el('setBgmOut')) el('setBgmOut').textContent = bgm.value + '%';
        bgm.setAttribute('aria-valuetext', bgm.value + '%');
        Bgm.setVolume(v);
        if (!Sfx.isMuted()) Bgm.unlock();
      });
      bgm.addEventListener('change', function () { savePrefs(); });
    }
    if (sfx) {
      sfx.addEventListener('input', function () {
        var v = Number(sfx.value) / 100;
        S.prefs.sfxVol = v;
        if (el('setSfxOut')) el('setSfxOut').textContent = sfx.value + '%';
        sfx.setAttribute('aria-valuetext', sfx.value + '%');
        if (typeof Sfx.setVolume === 'function') Sfx.setVolume(v);
      });
      sfx.addEventListener('change', function () { savePrefs(); if (!Sfx.isMuted()) { Sfx.unlock(); Sfx.tap(); } });
    }

    if (el('btnBackupCopy')) el('btnBackupCopy').addEventListener('click', copyBackup);
    if (el('btnBackupExport')) el('btnBackupExport').addEventListener('click', exportBackup);
    if (el('btnBackupPaste')) el('btnBackupPaste').addEventListener('click', function () {
      showRestoreBox();
      dataMsg('백업 코드를 붙여넣고 [코드 확인]을 눌러 주세요.', '');
      /* 붙여넣기 권한이 있으면 한 번에 채워 준다(없으면 직접 붙여넣기) */
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          navigator.clipboard.readText().then(function (t) {
            if (!t) return;
            var res = BK.parseBackup(t);
            var area = el('setRestoreArea');
            if (area && (!area.value || res.ok)) { area.value = t.trim(); }
          }, function () {});
        }
      } catch (e) {}
    });
    if (el('btnBackupImport')) el('btnBackupImport').addEventListener('click', function () {
      if (el('setImportFile')) { try { el('setImportFile').value = ''; } catch (e) {} el('setImportFile').click(); }
    });
    if (el('setImportFile')) el('setImportFile').addEventListener('change', function () {
      var f = el('setImportFile').files && el('setImportFile').files[0];
      if (!f) return;
      if (f.size > 200000) { dataMsg('파일이 너무 큽니다 — 백인 백업 파일(2~4KB)인지 확인해 주세요.', 'warn'); return; }
      var rd = new FileReader();
      rd.onload = function () {
        var txt = String(rd.result || '');
        showRestoreBox(txt);
        dataMsg('파일을 읽었습니다 — [코드 확인]으로 검사한 뒤 복원해 주세요.', 'ok');
      };
      rd.onerror = function () { dataMsg('파일을 읽지 못했습니다 — 다른 파일로 다시 시도해 주세요.', 'warn'); };
      try { rd.readAsText(f); } catch (e) { dataMsg('파일을 읽지 못했습니다 — [백업 코드 복사]를 이용해 주세요.', 'warn'); }
    });
    if (el('btnCodeSelect')) el('btnCodeSelect').addEventListener('click', function () {
      var a = el('setCodeArea');
      if (!a) return;
      try { a.focus(); a.setSelectionRange(0, a.value.length); } catch (e) {}
      dataMsg('코드를 전체 선택했습니다 — 길게 눌러 [복사]를 골라 주세요.', '');
    });
    if (el('btnCodeCopy2')) el('btnCodeCopy2').addEventListener('click', function () {
      var a = el('setCodeArea');
      copyText(a ? a.value : backupCode(), '백업 코드를 복사했습니다 — 안전한 곳에 붙여 두세요.');
    });
    if (el('btnRestoreCheck')) el('btnRestoreCheck').addEventListener('click', checkRestore);
    if (el('btnRestoreCancel')) el('btnRestoreCancel').addEventListener('click', function () {
      if (el('setRestoreBox')) el('setRestoreBox').hidden = true;
      SET.parsed = null; SET.restoreArmed = false;
      dataMsg('', '');
    });
    if (el('btnRestoreApply')) el('btnRestoreApply').addEventListener('click', restoreBackup);
    if (el('btnDataReset')) el('btnDataReset').addEventListener('click', armReset);
    if (el('btnResetCancel')) el('btnResetCancel').addEventListener('click', function () {
      SET.resetArmed = false;
      if (el('setResetConfirm')) el('setResetConfirm').hidden = true;
      dataMsg('', '');
    });
    if (el('btnResetApply')) el('btnResetApply').addEventListener('click', resetData);

    /* v12.6.2: 첫 체험 튜토리얼 — 설정의 '튜토리얼 다시 보기' (v12.7: 고정 패턴 8단계 수련전을 처음부터 다시 시작) */
    if (el('btnTutorialReplay')) el('btnTutorialReplay').addEventListener('click', function () { prReplay(); });

    /* Escape: 설정 창이 열려 있으면 먼저 닫는다(전투 일시정지 토글보다 우선) */
    document.addEventListener('keydown', function (e) {
      if (!settingsOpen()) return;
      if (e.code === 'Escape' || e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); closeSettings(); }
    }, true);
  }

  /* ---------- 런 도우미 ---------- */
  var titleRunMode = false;   /* v8: 타이틀 메뉴가 [새로 하기 / 이어 하기 / 뒤로가기] 로 전환된 상태 */
  function runInProgress() {
    return !!(S.save.run && S.save.run.stage >= 1 && S.save.run.stage <= BK.STAGES_PER_CHAPTER);
  }
  function records() {
    if (!S.save.records) S.save.records = BK.defaultRecords();
    return S.save.records;
  }
  /* v5: 현재 장착 명검(無効한 id · 무기 id 면 환도) */
  function currentBlade() { return BK.bladeById(S.save.weapon); }
  function refreshArmoryLabels() {
    var w = currentBlade();
    if (el('mapArmoryName')) el('mapArmoryName').textContent = w.read;
    /* v11.2: 타이틀 현재 무장 박스 — 무기 일러스트(Data URI 번들)·이름·유형·접근성 라벨 갱신 */
    var badge = el('titleWeapon');
    if (badge) {
      badge.dataset.weapon = w.id;
      badge.setAttribute('aria-label', '현재 무장: ' + w.name + '(' + w.hanja + ') — ' + w.unique.name + ' · 무장 변경 열기');
    }
    var art = el('titleWeaponArt');
    if (art) {
      var url = BK.weaponArtURL ? BK.weaponArtURL(w.id) : '';
      if (art.getAttribute('src') !== url) art.setAttribute('src', url);
      art.alt = w.name + ' 일러스트';
    }
    if (el('titleWeaponName')) el('titleWeaponName').textContent = w.name + ' ' + w.hanja;
    if (el('titleWeaponRole')) el('titleWeaponRole').textContent = w.role + ' · ' + w.unique.name;
  }
  /* v5: 해금 토스트 */
  function showToast(html) {
    var wrap = el('toastWrap');
    if (!wrap) return;
    var t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = html;
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320); }, 3600);
  }
  function showUnlockToasts(ids) {
    if (!ids || !ids.length) return;
    ids.forEach(function (id, n) {
      var w = BK.bladeById(id);
      setTimeout(function () {
        showToast('<span class="t-seal">' + w.mark + '</span><span><b>새 무장 해금!</b> ' + w.name + '(' + w.hanja + ') — 무장 변경에서 장착할 수 있다</span>');
      }, n * 350);
    });
  }

  /* ==========================================================================
     v5: 무장 변경 — 명검(名劍) 3종 선택 모달
     ========================================================================== */
  function buildArmory() {
    var rec = records();
    var cur = currentBlade().id;
    var wrap = el('armoryList');
    if (!wrap) return;
    wrap.innerHTML = '';
    /* v13: 무장 5종 — 기존 명검 3종(유랑 선비) + 관군 무관(제독검) + 고려 무장(두정갑·본국검) */
    var LIST = BK.WARRIORS || BK.BLADES;
    LIST.forEach(function (w) {
      var st = BK.weaponUnlockState(w.id, rec);
      var equipped = cur === w.id;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'am-card' + (equipped ? ' equipped' : '') + (st.unlocked ? '' : ' locked');
      card.dataset.weapon = w.id;
      card.dataset.unlocked = st.unlocked ? '1' : '0';
      card.setAttribute('aria-pressed', equipped ? 'true' : 'false');
      card.setAttribute('aria-label', w.name + ' — ' + w.role + (equipped ? ' · 장착 중' : (st.unlocked ? ' · 장착하기' : ' · 잠금')));
      card.disabled = !st.unlocked;
      /* v9: 비교 가시성 개선 — 썸네일 확대(140px) · 스탯 칩 [라벨 + 값 강조] · 현재 장착 명검 대비 변화 비교줄 · 중복 brief 문구 제거 */
      var cta = equipped
        ? '<span class="am-state"><span class="am-cta on">장착 중</span><span class="am-state-t">출전 준비 완료</span></span>'
        : (st.unlocked
          ? '<span class="am-state"><span class="am-cta">장착하기</span><span class="am-state-t">눌러서 장착</span></span>'
          : '<span class="am-state"><span class="am-cta lock">잠금</span><span class="am-state-t">해금 조건: ' + w.unlock.text + '</span></span>');
      var chipHtml = function (c) {
        var m = String(c).match(/^(.+?)\s+([×+\-−]?[\d.]+(?:초|%|ms)?)$/);
        if (m) return '<i><span>' + m[1] + '</span> ' + '<b>' + m[2] + '</b></i>';
        return '<i><span>' + c + '</span></i>';
      };
      var base = BK.bladeById(cur);
      var cmp = (!equipped && base && BK.bladeCompare) ? BK.bladeCompare(w.id, base.id) : null;
      var cmpHtml = (cmp && cmp.summary) ? '<span class="am-compare"><em>vs ' + base.name + '</em> ' + cmp.summary + '</span>' : '';
      var gear = w.outfitShort || '유랑 선비';
      card.innerHTML =
        '<span class="am-visual">' +
          '<img class="am-art" src="' + BK.weaponArtURL(w.id) + '" alt="' + w.name + (w.outfitShort ? ' 초상' : ' 일러스트') + '" draggable="false">' +
          '<span class="am-mark">' + w.mark + '</span>' +
          (equipped ? '<span class="am-now">현재 장착</span>' : '') +
        '</span>' +
        '<span class="am-info">' +
          '<span class="am-head-row"><span class="am-name">' + w.name + ' <em>' + w.hanja + '</em></span><span class="am-role">' + w.role + '</span></span>' +
          '<span class="am-gear">' + gear + '</span>' +
          '<span class="am-chips">' + w.chips.map(chipHtml).join('') + '</span>' +
          cmpHtml +
          '<span class="am-unique"><b>고유 초식 · <em>' + w.unique.name + '</em></b><span>' + w.unique.desc + '</span></span>' +
          cta +
          (st.unlocked ? '' : '<span class="am-prog">진행: ' + st.progress + '</span>') +
        '</span>';
      wrap.appendChild(card);
    });
  }
  function openArmory() {
    buildArmory();
    var m = el('armoryModal');
    m.classList.add('on'); m.setAttribute('aria-hidden', 'false');
    var sheet = el('armorySheet');
    if (sheet) sheet.scrollTop = 0;
    if (!Sfx.isMuted()) { Sfx.unlock(); Sfx.tap(); }
  }
  function closeArmory() {
    var m = el('armoryModal');
    m.classList.remove('on'); m.setAttribute('aria-hidden', 'true');
    if (!Sfx.isMuted()) Sfx.tap();
  }
  function equipWeapon(id) {
    var rec = records();
    if (!BK.weaponUnlockState(id, rec).unlocked) { if (!Sfx.isMuted()) Sfx.tap(); return; }
    var changed = S.save.weapon !== id;
    S.save.weapon = id;
    if (S.save.run) {
      S.save.run.weapon = id;
      /* v13.1: 무장별 최대 체력·가드(고려 무장 +20) 를 즉시 반영 */
      S.save.run.maxHp = BK.maxHpOf(S.save.run);
      S.save.run.guardMax = BK.guardMaxOf(S.save.run);
      if (S.save.run.hp > S.save.run.maxHp) S.save.run.hp = S.save.run.maxHp;
      if (S.save.run.guard > S.save.run.guardMax) S.save.run.guard = S.save.run.guardMax;
    }
    persist();
    buildArmory();
    refreshArmoryLabels();
    if (S.screen === 'perk') renderPerkBelow();
    if (S.screen === 'map') { /* 지도 시트 라벨 반영 */ }
    if (!Sfx.isMuted()) { if (changed) Sfx.draw(id); else Sfx.tap(); }
  }

  /* ==========================================================================
     타이틀
     ========================================================================== */
  function refreshTitle() {
    /* v7.2: 타이틀 4버튼 — '게임 시작'은 문구 하나만 가운데 정렬 (진행 안내는 확인창 이어하기 버튼 2행으로 이동) */
    refreshArmoryLabels();
    soundUI();
    if (typeof refreshRushUi === 'function') refreshRushUi();
  }

  /* v11: 보스 연전(두목 사냥) — 열린 장(평정한 장)의 보스를 1장부터 차례로 연속 결투 */
  function refreshRushUi() {
    var bp = BK.bossRushPool(records());
    var sub = bp.trial ? '체험 — 곽두식' : (bp.pool.length + '두목 · ' + bp.pool.map(function (id) { return BK.ENEMY_BY_ID[id].name; }).join(' → '));
    /* v11.2: 타이틀 버튼 표시는 '두목 사냥' 한 줄 — 열린 두목 구성은 접근성 라벨로만 전달 */
    if (el('btnBossRush')) el('btnBossRush').setAttribute('aria-label', '두목 사냥 — ' + sub);
    var best = BK.bossRushBest(records());
    if (el('sheetRushNote')) el('sheetRushNote').innerHTML = best
      ? ('보스 연전 최고 <b>' + best.best + '</b>' + (best.bestNoHit ? ' · 무피해 <b>' + best.bestNoHit + '</b>' : '') + ' · 완주 ' + best.clears + '회')
      : ('보스 연전 — 열린 두목 ' + bp.pool.length + '명 연속 결투' + (bp.trial ? ' (체험 · 곽두식)' : ''));
  }
  function startBossRush() {
    var bp = BK.bossRushPool(records());
    Sfx.unlock();
    var run = BK.newRun(BK.enemyChapter(bp.pool[0]));
    run.weapon = currentBlade().id;
    run.rush = BK.newBossRush(bp.pool, bp.trial);
    run.chapter = BK.enemyChapter(bp.pool[0]);
    run.stage = BK.STAGES_PER_CHAPTER;
    S.save.run = run;
    records().plays = (records().plays || 0) + 1;
    persist();
    enterRushBattle();
  }
  function enterRushBattle() {
    var run = S.save.run;
    if (!run || !run.rush) return;
    var id = run.rush.pool[run.rush.idx];
    run.chapter = BK.enemyChapter(id);
    run.stage = BK.STAGES_PER_CHAPTER;
    persist();
    enterBattle(run.stage);
  }

  function startNewRun(chapter) {
    /* v11: 챕터를 인자로 받아 제1장(경기)~제6장(황해) 각각 새 여정을 시작 */
    var chn = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(chapter)) >= 0 ? Number(chapter) : 1;
    S.save.run = BK.newRun(chn);
    S.save.run.weapon = currentBlade().id;
    records().plays = (records().plays || 0) + 1;
    persist();
    /* v11.5: 스테이지 입장 전 첫 초식 선택 — 장마다 6장(1/6 입장 전 + 1~5 처단 뒤)을 고르므로
       보스(6/6)에 닿을 때 초식 6장(極+極 = 비기 조합 포함)을 갖춘다. 보스 처단 뒤 쓸모없던 마지막 선택 제거. */
    openPerk(null, true);
  }
  function continueRun() {
    if (!runInProgress()) { startNewRun(); return; }
    /* v5: v4 세이브(무기 필드 없음)는 지금 장착한 명검을 따라간다 */
    if (S.save.run && !BK.BLADE_BY_ID[S.save.run.weapon]) S.save.run.weapon = currentBlade().id;
    var st = BK.sanitizeRun(S.save.run);
    S.save.run = st;
    /* v11.5: 입장 전 첫 초식 화면에서 앱을 닫은 세이브(1/6 · 초식 0장)는 이어 하기에서도 첫 초식 선택부터 */
    if (st.stage <= 1 && (!st.perks || Object.keys(st.perks).length === 0)) { openPerk(null, true); return; }
    enterBattle(st.stage);
  }
  function enterBattle(stage) {
    if (!S.save.run) return;
    if (Combat.isActive()) Combat.stop();   /* v12.5: 이전 전투가 남긴 타이머·캔버스·포인터를 정리한 뒤 새 전투 시작 */
    show('battle');
    Sfx.unlock();
    /* v4.1: BGM — 보스(곽두식·백창호·장칠복)는 대치 컷과 함께 보스 테마, 일반 스테이지(1~5)는 결투 테마 */
    var def = BK.makeEnemy(stage, (S.save.run && S.save.run.chapter) || 1);
    Bgm.setPaused(false);
    Bgm.set(def && def.boss ? 'boss' : 'duel');
    Combat.start(S.save.run, stage, {
      onVictory: onVictory, onDefeat: onDefeat,
      /* v12.6.2: 첫 체험 튜토리얼 — 첫 3회 예고 슬로우 체험 · 力鬪 첫 등장 1줄
         v12.6.3: 공격 기회(빈틈·반격 창·처형 일섬) 안내 · 기(氣) 100% 1줄 */
      tutActive: tutCombatActive, tutCount: tutCombatCount, tutHit: tutCombatHit, tutResolved: tutCombatResolved,
      tutOpeningBonus: tutCombatOpeningBonus,
      onOpening: tutOnOpening, onOpeningEnd: tutOnOpeningEnd, onAttack: tutOnAttack, onQiFull: tutOnQiFull,
      onClash: tutOnClash, onClashEnd: tutOnClashEnd
    });
  }

  el('btnInk').addEventListener('click', toggleInk);
  el('btnInk2').addEventListener('click', toggleInk);
  el('btnInkPause').addEventListener('click', toggleInk);
  bindSettings();   /* v12.6: 설정(옵션) 창 — 소리·화면·데이터 관리 */

  /* v8: 타이틀 메뉴 인플레이스 전환 — 진행 중인 여정이 있으면 플로팅 확인창 대신
     같은 메뉴 영역(동일 높이)에서 [새로 하기 / 이어 하기(2줄) / 뒤로가기] 로 교체한다. 뒤로가기·Escape 로 기본 4버튼 복귀. */
  function titleRunLabel() {
    var run = S.save.run || {};
    if (run.rush) return '(두목 사냥 ' + Math.min(run.rush.pool.length, (run.rush.idx || 0) + 1) + '/' + run.rush.pool.length + ')';
    var ch = BK.chapter(run.chapter || 1) || BK.chapter(1);
    return '(제' + ch.n + '장 ' + (run.stage || 1) + '/6)';
  }
  function enterTitleRunMode() {
    if (!runInProgress() || !S.save.run || S.save.run.stage <= 1) return false;
    el('runContinueInfo').textContent = titleRunLabel();
    el('titleMenuMain').hidden = true;
    el('titleMenuRun').hidden = false;
    el('titleMenu').classList.add('run-mode');
    el('titleMenu').setAttribute('aria-label', '주 메뉴 — 이어 하기 선택');
    titleRunMode = true;
    return true;
  }
  function exitTitleRunMode(silent) {
    if (!titleRunMode) return false;
    el('titleMenuRun').hidden = true;
    el('titleMenuMain').hidden = false;
    el('titleMenu').classList.remove('run-mode');
    el('titleMenu').setAttribute('aria-label', '주 메뉴');
    titleRunMode = false;
    if (!silent && !Sfx.isMuted()) Sfx.tap();
    return true;
  }
  el('btnStart').addEventListener('click', function () {
    Sfx.unlock();
    if (runInProgress() && S.save.run.stage > 1) {
      if (!Sfx.isMuted()) Sfx.tap();
      enterTitleRunMode();
    } else {
      if (!Sfx.isMuted()) Sfx.tap();
      startNewRun((S.save.run && S.save.run.chapter) || 1);
    }
  });
  el('btnRunNew').addEventListener('click', function () {
    if (!Sfx.isMuted()) Sfx.tap();
    exitTitleRunMode(true);
    startNewRun((S.save.run && S.save.run.chapter) || 1);
  });
  el('btnRunContinue').addEventListener('click', function () {
    if (!Sfx.isMuted()) Sfx.tap();
    exitTitleRunMode(true);
    continueRun();
  });
  el('btnRunBack').addEventListener('click', function () { exitTitleRunMode(); });
  document.addEventListener('keydown', function (e) {
    var key = e.key || '';
    if (key !== 'Escape' && key !== 'Esc') return;
    if (S.screen === 'title' && titleRunMode) { e.preventDefault(); exitTitleRunMode(); return; }
    if (el('armoryModal') && el('armoryModal').classList.contains('on')) { closeArmory(); }
  });
  el('btnJourney').addEventListener('click', function () { Sfx.unlock(); Sfx.tap(); S.selChapter = (S.save.run && S.save.run.chapter) || 1; show('map'); });
  el('btnRecords').addEventListener('click', function () { Sfx.unlock(); Sfx.tap(); show('records'); });
  if (el('btnBossRush')) el('btnBossRush').addEventListener('click', function () { Sfx.tap(); startBossRush(); });

  /* ==========================================================================
     지역 선택 (지도)
     ========================================================================== */
  var LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v8A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10H7zm2 0h6V7a3 3 0 0 0-6 0v3z"/></svg>';

  function buildMap() {
    var pins = el('mapPins');
    pins.innerHTML = '';
    BK.CHAPTERS.forEach(function (ch) {
      var p = document.createElement('div');
      p.className = 'pin ' + (ch.playable ? 'open' : 'locked');
      p.dataset.ch = ch.n;
      p.style.left = ch.pin.x + '%';
      p.style.top = ch.pin.y + '%';
      p.setAttribute('role', 'img');
      p.setAttribute('aria-label', '제' + ch.n + '장 ' + ch.name + (ch.playable ? ' 입장 가능' : ' 잠금'));
      p.innerHTML = '<span class="pn">' + ch.n + '</span>' +
        (ch.playable ? '<span class="pin-tag">제' + ch.n + '장 ' + ch.name + '</span>' : '<span class="pin-lock">' + LOCK_SVG + '</span>');
      p.addEventListener('click', function () { Sfx.tap(); selectChapter(ch.n); });
      pins.appendChild(p);
    });
    var chips = el('chapterChips');
    chips.innerHTML = '';
    BK.CHAPTERS.forEach(function (ch) {
      var b = document.createElement('button');
      b.className = 'chip' + (ch.playable ? '' : ' lock');
      b.dataset.ch = ch.n;
      b.innerHTML = '<b>' + ch.n + '</b>' + ch.name;
      b.addEventListener('click', function () { Sfx.tap(); selectChapter(ch.n); });
      chips.appendChild(b);
    });
  }

  function selectChapter(n) {
    S.selChapter = n;
    refreshMap();
  }

  function refreshMap() {
    var ch = BK.chapter(S.selChapter) || BK.chapter(1);
    var rec = records();
    var cleared = BK.chapterClearCount(rec);
    refreshRushUi();
    el('mapProg').textContent = '평정 ' + cleared + ' / 8도';
    Array.prototype.forEach.call(el('mapPins').children, function (p) {
      p.classList.toggle('sel', Number(p.dataset.ch) === ch.n);
    });
    Array.prototype.forEach.call(el('chapterChips').children, function (c) {
      c.classList.toggle('sel', Number(c.dataset.ch) === ch.n);
    });
    el('sheetTitle').textContent = '제' + ch.n + '장 · ' + ch.name;
    el('sheetSub').textContent = ch.sub;
    var stEl = el('sheetState');
    var chCleared = BK.chapterCleared(rec, ch.n);
    stEl.className = 'sheet-state ' + (ch.playable ? 'open' : 'lock');
    stEl.textContent = ch.playable ? (chCleared ? '평정 완료' : '입장 가능') : '잠금';
    var lines = [
      ['배경', ch.bg],
      ['보스', ch.boss + ' — ' + ch.bossWeapon],
      ['고증', ch.cloth]
    ];
    if (ch.gimmick) lines.splice(1, 0, ['특색', ch.gimmick]);
    if (!ch.playable) lines.push(['개방', '제7장 이후 팔도 확장 예정']);
    el('sheetLines').innerHTML = lines.map(function (l) {
      return '<div><em>' + l[0] + '</em><span>' + l[1] + '</span></div>';
    }).join('');

    var play = el('btnMapPlay');
    var restart = el('btnMapRestart');
    if (ch.playable) {
      var sameRun = runInProgress() && ((S.save.run.chapter || 1) === ch.n);
      var prog = sameRun && S.save.run.stage > 1;
      play.disabled = false;
      play.textContent = prog ? ('이어하기 · ' + S.save.run.stage + '/6') : ('제' + ch.n + '장 ' + ch.name + ' 입장');
      restart.hidden = !prog;
    } else {
      play.disabled = true;
      play.textContent = '추후 개방';
      restart.hidden = true;
    }
  }

  el('btnMapBack').addEventListener('click', function () { Sfx.tap(); show('title'); });
  el('btnMapPlay').addEventListener('click', function () {
    var ch = BK.chapter(S.selChapter);
    if (!ch || !ch.playable) return;
    Sfx.unlock(); Sfx.tap();
    /* v6: 같은 챕터의 진행 중인 여정만 이어하기 — 다른 챕터를 고르면 그 챕터 새 여정 시작 */
    if (runInProgress() && ((S.save.run.chapter || 1) === ch.n) && S.save.run.stage > 1) continueRun(); else startNewRun(ch.n);
  });
  el('btnMapRestart').addEventListener('click', function () { Sfx.tap(); startNewRun(S.selChapter || 1); });
  if (el('btnMapRush')) el('btnMapRush').addEventListener('click', function () { Sfx.tap(); startBossRush(); });

  /* ==========================================================================
     전투 결과 → 특성 → 다음 스테이지
     ========================================================================== */
  function onVictory(stats) {
    S.lastClearStats = stats;
    if (S.save.run && S.save.run.rush) { onRushVictory(stats); return; }
    var rec = records();
    var run = S.save.run;
    /* v14.0: 장 클리어 시간 누적 — mergeStatsToRecords 가 run.stats 를 비우기 전에 이번 스테이지 경과를 더한다(timeMs 는 merge 뒤에도 보존) */
    if (run && run.stats) run.stats.timeMs = Math.max(0, Math.round((run.stats.timeMs || 0) + (stats.timeMs || 0)));
    /* v5: 악인 약점 도감 — 노히트 여부는 스테이지 집계를 리셋하기 전에 판단 */
    var noHit = !!(run && run.stats && (run.stats.hitsTaken || 0) === 0);
    BK.recordKill(rec, stats.enemyId);
    BK.recordCodex(rec, stats.enemyId, { killed: true, noHit: noHit, parries: stats.parries || 0 });
    BK.mergeStatsToRecords(rec, S.save.run);
    /* v5: 명검 해금 — 새로 조건을 채웠으면 토스트 */
    var newly = BK.syncWeaponUnlocks(rec);
    persist();
    S.lastUnlocks = newly.slice();
    /* v11.5: 6 / 6 보스 처단 — 초식은 입장 전에 여섯 장을 모두 골랐으므로 선택 없이 바로 평정 결과로 */
    if (S.save.run && S.save.run.stage >= BK.STAGES_PER_CHAPTER) {
      finishRunChapter(BK.finishStage(S.save.run, BK.mods(S.save.run)));
      /* v13: 팔도 완결 엔딩에서는 복장 컷('갑옷을 되찾다')이 고려 무장 해금을 대신 알린다 — 해금 토스트가 엔딩을 가리지 않게 */
      if (S.screen === 'ending') { S.lastUnlocks = []; return; }
      showUnlockToasts(S.lastUnlocks && S.lastUnlocks.length ? S.lastUnlocks : newly);
      return;
    }
    openPerk(stats);
    showUnlockToasts(newly);
  }

  /* v11: 보스 연전 — 두목 하나를 꺾을 때마다 누적 시간·피격을 쌓고, HP 소량 회복 후 다음 두목으로 */
  function onRushVictory(stats) {
    var rec = records();
    var run = S.save.run;
    var rush = run.rush;
    var noHitStage = (run.stats && (run.stats.hitsTaken || 0)) === 0;
    BK.recordKill(rec, stats.enemyId);
    BK.recordCodex(rec, stats.enemyId, { killed: true, noHit: noHitStage, parries: stats.parries || 0 });
    rush.timeMs = (rush.timeMs || 0) + Math.max(0, Math.round(stats.timeMs || 0));
    rush.hits = (rush.hits || 0) + ((run.stats && run.stats.hitsTaken) || 0);
    BK.mergeStatsToRecords(rec, run);
    var newly = BK.syncWeaponUnlocks(rec);
    S.lastUnlocks = newly.slice();
    var adv = BK.bossRushAdvance(run);
    if (adv && !adv.done) {
      persist();
      showUnlockToasts(newly);
      enterRushBattle();
      return;
    }
    var res = BK.bossRushComplete(rec, rush);
    /* v13: 두목 사냥 완주 기록으로 열리는 무장(고려 무장)은 완주 처리 뒤에 다시 확인한다 */
    var nw2 = BK.syncWeaponUnlocks(rec);
    if (nw2.length) { newly = newly.concat(nw2); S.lastUnlocks = newly.slice(); }
    var pool = rush.pool.slice();
    var trial = !!rush.trial;
    var rfp = run.fp, ract = BK.activeSynergies(run), rwp = run.weapon || 'hwando', rtm = rush.timeMs || 0;
    S.save.run = null;
    persist();
    showUnlockToasts(newly);
    showRushResult('clear', { res: res, trial: trial, pool: pool, fp: rfp, active: ract, weapon: rwp, timeMs: rtm });
  }
  function showRushResult(mode, info) {
    var rec = records();
    el('resBtns').innerHTML = '';
    el('resStats').innerHTML = '';
    var title = el('resTitle');
    title.classList.remove('defeat');
    if (mode === 'clear') {
      var r = info.res;
      el('resKicker').textContent = '두목 사냥 · 보스 연전';
      title.textContent = info.trial ? '두목 사냥 — 체험 완주' : '두목 사냥 완주';
      el('resSub').textContent = info.pool.map(function (id) { return BK.ENEMY_BY_ID[id].name; }).join(' → ') + ' — ' + info.pool.length + '두목을 차례로 꺾었다';
      el('resStats').innerHTML =
        '<div class="st rush-time"><span>총 클리어 시간</span><b>' + r.time + '</b></div>' +
        statBox('무피해(노히트)', r.noHit ? '달성!' : '피격 ' + r.hits + '회') +
        statBox('최고 기록', r.newBest ? (r.prevBest ? r.prevBest + ' → ' + r.best + ' 신기록' : r.best + ' 첫 기록') : r.best) +
        statBox('최고 무피해', r.bestNoHit || '—') +
        '<div class="st rush-full"><span>보스 연전 완주 횟수</span><b>' + r.clears + '회</b></div>';
      el('resNote').textContent = '열린 장의 두목만 차례로 출전한다 — 장을 평정할수록 보스 연전의 두목이 늘어난다. 두목 사이 체력 소량 회복 · 약탕(양탕)은 그대로 이어진다.';
      S.reportMeta = { kind: 'rush-clear', kicker: '두목 사냥 · 보스 연전', title: info.trial ? '두목 사냥 — 체험 완주' : '두목 사냥 완주',
        sub: info.pool.length + '두목 연전 · ' + (r.noHit ? '무피해 달성' : '피격 ' + r.hits + '회'), weapon: info.weapon || 'hwando', timeMs: info.timeMs || 0 };
      renderFirepower(info.fp, info.active);
    } else {
      el('resKicker').textContent = '두목 사냥 · 보스 연전';
      title.textContent = '두목 사냥 중도 포기';
      title.classList.add('defeat');
      el('resSub').textContent = (info.idx + 1) + ' / ' + info.pool.length + ' ' + (info.enemy || '두목') + '에게 검을 놓았다';
      el('resStats').innerHTML =
        statBox('꺾은 두목', info.idx + ' / ' + info.pool.length) +
        statBox('경과 시간', BK.bossRushFormat(info.timeMs)) +
        statBox('사망', (rec.deaths || 0) + '회');
      el('resNote').textContent = '재도전하면 첫 두목부터 다시 — 무피해 완주에 도전해 보라.';
      S.reportMeta = { kind: 'rush-defeat', kicker: '두목 사냥 · 보스 연전', title: '두목 사냥 중도 포기',
        sub: (info.idx || 0) + ' / ' + info.pool.length + ' 두목 처단 · ' + ((info.enemy || '두목') + '에게 검을 놓았다'), weapon: info.weapon || 'hwando', timeMs: info.timeMs || 0 };
      renderFirepower(info.fp, info.active);
    }
    addBtn('재도전', 'primary', function () { startBossRush(); });
    addBtn('지역 선택', '', function () { show('map'); });
    addBtn('타이틀로', 'quiet', function () { show('title'); });
    show('result');
  }

  function onDefeat(info) {
    var rec = records();
    rec.deaths = (rec.deaths || 0) + 1;
    var run = S.save.run;
    if (run && run.rush) {
      if (info && info.enemyId) BK.recordCodex(rec, info.enemyId, { killed: false, noHit: false, parries: (run.stats && run.stats.parries) || 0 });
      BK.mergeStatsToRecords(rec, run);
      var rpool = run.rush.pool.slice(), ridx = run.rush.idx || 0, rtime = run.rush.timeMs || 0;
      var dfpR = run.fp, dactR = BK.activeSynergies(run);
      var rwpD = run.weapon || 'hwando';
      var rtmD = Math.max(0, Math.round((rtime || 0) + ((info && info.timeMs) || 0)));   /* v14.0: 누적 두목 시간 + 지금 쓰러진 두목 경과 */
      S.save.run = null;
      var rnew = BK.syncWeaponUnlocks(rec);
      persist();
      S.lastUnlocks = rnew.slice();
      showRushResult('defeat', { idx: ridx, pool: rpool, timeMs: rtmD, enemy: info && info.enemy, fp: dfpR, active: dactR, weapon: rwpD });
      showUnlockToasts(rnew);
      return;
    }
    /* v5: 패배해도 그 상대에게 쌓은 쳐내기 성공 횟수는 도감에 남는다 */
    if (info && info.enemyId) BK.recordCodex(rec, info.enemyId, { killed: false, noHit: false, parries: (run && run.stats && run.stats.parries) || 0 });
    if (S.save.run) BK.mergeStatsToRecords(rec, S.save.run);
    var dfp = S.save.run && S.save.run.fp, dact = S.save.run ? BK.activeSynergies(S.save.run) : [];
    /* v14.0: 화력 리포트 카드용 — 무장 · 이번 장 경과 시간(누적 + 지금 스테이지) */
    var dwpD = (S.save.run && S.save.run.weapon) || 'hwando';
    var dtmD = Math.max(0, Math.round((((S.save.run && S.save.run.stats && S.save.run.stats.timeMs) || 0)) + ((info && info.timeMs) || 0)));
    S.save.run = null;
    var newly = BK.syncWeaponUnlocks(rec);
    persist();
    S.lastUnlocks = newly.slice();
    showResult('defeat', Object.assign({}, info || {}, { fp: dfp, active: dact, weapon: dwpD, timeMs: dtmD }));
    showUnlockToasts(newly);
  }

  /* ---------- 3택 특성 ---------- */
  function openPerk(stats, preBattle) {
    var run = S.save.run;
    var offers;
    if (S.nextPerks && S.nextPerks.length) offers = S.nextPerks.shift().slice(0, 3);
    else offers = BK.rollPerks(run, Math.random, { lastOfferIds: (run && run.lastOfferIds) || [] });
    S.offers = offers;
    S.perkPre = !!preBattle;
    if (run) run.lastOfferIds = offers.slice();   // v3.1: 직전 3장 기억 → 다음 드로우에서 회피
    var ch = BK.chapter((run && run.chapter) || 1) || BK.chapter(1);
    el('perkKicker').textContent = preBattle
      ? ('제' + ch.n + '장 ' + ch.name + ' · ' + run.stage + ' / 6 입장 전 — 첫 초식')
      : ('제' + ch.n + '장 ' + ch.name + ' · ' + run.stage + ' / 6 처단 — ' + (stats && stats.enemyName ? stats.enemyName : ''));
    renderPerks();
    show('perk');
  }

  function perkTierText(t) { return BK.TIER_NAME[t] + '(' + BK.TIER_HANJA[t] + ')'; }
  function perkEff(p, tier) { return p.eff(p.vals[tier - 1], tier); }

  function effRows(p, cur, nt) {
    if (cur === 0) {
      return '<span class="eff-row new"><em>효과</em><span>' + perkEff(p, nt) + '</span></span>';
    }
    return '<span class="eff-row old"><em>이전</em><span>' + perkEff(p, cur) + '</span></span>' +
      '<span class="eff-row now"><em>적용</em><span>' + perkEff(p, nt) + '</span></span>';
  }

  function renderPerks() {
    var run = S.save.run;
    var wrap = el('perkCards');
    wrap.innerHTML = '';
    S.offers.forEach(function (id) {
      var p = BK.PERK_BY_ID[id];
      var cur = BK.perkTier(run, id);
      var nt = Math.min(3, cur + 1);
      var card = document.createElement('button');
      card.className = 'perk-card';
      card.dataset.perk = id;
      card.dataset.tier = nt;
      var pips = '';
      for (var i = 1; i <= 3; i++) {
        var cls = i <= cur ? 'done' : (i === nt ? 'next' : '');
        pips += '<i class="' + cls + '" title="' + BK.TIER_NAME[i] + '(' + BK.TIER_HANJA[i] + ')" aria-label="' + BK.TIER_NAME[i] + '">' + BK.TIER_NAME[i] + '</i>';
      }
      var up = cur === 0 ? '새 초식 획득' : (perkTierText(nt) + ' 강화');
      /* v5: 이 장을 골라 極이 되면 완성되는 비기(秘技) 미리보기 */
      var synNow = null;
      if (nt === 3) {
        BK.SYNERGIES.forEach(function (s) {
          if (s.req.indexOf(id) < 0) return;
          if (BK.activeSynergies(run).indexOf(s.id) >= 0) return;
          var ready = s.req.every(function (r) { return r === id ? true : (run.perks[r] || 0) >= 3; });
          if (ready) synNow = s;
        });
      }
      card.innerHTML =
        '<span class="pc-frame" aria-hidden="true"></span>' +
        '<span class="pc-cat">' + p.cat + '</span>' +
        (p.weapon ? '<span class="pc-wp" aria-label="무장 전용 비급 — ' + (BK.perkWeaponLabel(p.weapon) || '') + '">무장 전용 · ' + (BK.perkWeaponLabel(p.weapon) || '') + '</span>' : '') +
        '<span class="pc-mark">' + p.mark + '</span>' +
        '<span class="pc-name">' + p.name + '</span>' +
        '<span class="pc-tier" aria-label="수련 단계 초·숙·극">' + pips + '</span>' +
        '<span class="pc-up">' + up + '</span>' +
        (synNow ? '<span class="pc-syn">秘 비기 · ' + synNow.name + '(' + synNow.hanja + ') 발동!</span>' : '') +
        '<span class="pc-eff">' + effRows(p, cur, nt) + '</span>' +
        '<span class="pc-seal">白刃 · 백인</span>';
      card.addEventListener('click', function () { choosePerk(id); });
      wrap.appendChild(card);
    });
    renderPerkBelow();
  }

  /* v12.5: 비기(秘技) 8종 현황판 — 두 초식의 수련 단계(초·숙·극)를 연결해 보여 주고 상태를 배지로 구분한다
     발동(주홍) · 해금 직전 = 한쪽 극(極) + 다른 쪽 숙(熟)(금빛) · n/2 진행 · 미습 */
  function synergyBoardHtml(run) {
    var board = BK.synergyBoard(run);
    var counts = { done: 0, near: 0, part: 0, none: 0 };
    board.forEach(function (s) { counts[s.state] += 1; });
    var cells = board.map(function (s) {
      var badge = s.state === 'done' ? '발동' : (s.state === 'near' ? '직전' : (s.state === 'part' ? ('극 ' + s.doneCount + '/2') : '미습'));
      var reqs = s.req.map(function (r) {
        return '<span class="sy-rk t' + r.tier + '">' + r.name + '<em>' + r.tierText + '</em></span>';
      }).join('<i class="sy-link" aria-hidden="true">+</i>');
      var stateText = s.state === 'done' ? '발동 중' : (s.state === 'near' ? '해금 직전' : (s.state === 'part' ? ('진행 중 — 극 ' + s.doneCount + ' / 2') : '미습'));
      var label = '비기 ' + s.name + ' — ' + stateText + '. 조건: ' + s.req.map(function (r) { return r.name + ' ' + r.tierText; }).join(' + ') + '. ' + s.short;
      return '<div class="sy-cell" data-syn="' + s.id + '" data-state="' + s.state + '" role="listitem" aria-label="' + label + '" title="' + label + '">' +
        '<span class="sy-head"><em class="sy-badge">' + badge + '</em><b class="sy-name">' + s.name + '</b></span>' +
        '<span class="sy-req">' + reqs + '</span>' +
        '</div>';
    }).join('');
    var sub = '완성 ' + counts.done + ' / ' + board.length + (counts.near ? ' · 해금 직전 ' + counts.near : '');
    return '<div class="pb-synergy"><div class="pb-syn-title">비기(秘技) 조합 <small>' + sub + '</small></div>' +
      '<div class="sy-grid" id="perkSynergy" role="list" aria-label="비기 8종 발동 조건">' + cells + '</div></div>';
  }

  /* 두루마리 아래 공간: 명검 스트립 + 비기(秘技) 8종 현황판 + 보유 초식 칩 + 전투 요약 */
  function renderPerkBelow() {
    var run = S.save.run;
    var box = el('perkBelow');
    if (!run || !box) return;
    var wp = currentBlade();
    var sts = BK.synergyStates(run);
    var doneById = {};
    sts.forEach(function (s) {
      if (!s.done) return;
      BK.SYNERGY_BY_ID[s.id].req.forEach(function (rid) { doneById[rid] = s; });
    });
    var owned = BK.PERKS.filter(function (p) { return (run.perks[p.id] || 0) > 0; });
    var chips = owned.length ? owned.map(function (p) {
      var t = run.perks[p.id];
      var read = String(p.read || '').split(' · ')[0];
      var syn = doneById[p.id];
      return '<span class="own-chip' + (syn ? ' syn' : '') + '" data-perk="' + p.id + '">' +
        (syn ? '<em class="syn-seal" title="비기 ' + syn.name + ' 조합">秘</em>' : '') +
        '<b>' + p.mark + '</b><i>' + read + '</i><em>' + p.name + '</em><span>' + perkTierText(t) + '</span></span>';
    }).join('') : '<span class="own-empty">아직 익힌 초식이 없다 — 첫 장을 고르면 여기에 쌓인다</span>';
    var stat =
      '<div class="pb-stats">' +
      '<div class="pb-st"><span>처단</span><b>' + run.stage + ' / ' + BK.STAGES_PER_CHAPTER + '</b></div>' +
      '<div class="pb-st"><span>남은 체력</span><b>' + run.hp + ' / ' + run.maxHp + '</b></div>' +
      '<div class="pb-st"><span>약탕</span><b>' + run.yangtang + ' / ' + run.yangtangMax + '</b></div>' +
      '<div class="pb-st"><span>기(氣)</span><b>' + Math.round(run.qi) + '%</b></div>' +
      '</div>';
    box.innerHTML =
      '<button class="armory-strip" id="btnPerkArmory" type="button"><span class="as-k">무장</span><b>' + (wp.outfitShort ? wp.outfitShort + ' · ' : '') + wp.name + '(' + wp.hanja + ') · ' + wp.unique.name + '(' + wp.unique.hanja + ')</b><span class="as-arrow">무장 변경 ›</span></button>' +
      synergyBoardHtml(run) +
      '<div class="pb-title">현재 보유 초식 <small>' + owned.length + ' / ' + BK.PERKS.length + '</small></div>' +
      '<div class="pb-chips" id="perkOwned">' + chips + '</div>' + stat;
  }

  /* v11.5: 장 평정 처리 — 초식 선택 뒤(기존) 또는 6/6 보스 처단 직후(입장 전 선택 구조)에 호출 */
  function finishRunChapter(fin) {
    var run = S.save.run;
    if (!fin || !fin.chapterCleared || !run) return false;
    var rec = records();
    rec.clears = (rec.clears || 0) + 1;
    rec.chapterClear = rec.chapterClear || {};
    /* v6: 챕터 번호 키와 챕터 id 키를 함께 기록 (chapterClear.chungcheong) */
    var ch = BK.chapter(run.chapter || 1) || BK.chapter(1);
    rec.chapterClear[ch.n] = true;
    rec.chapterClear[ch.id] = true;
    /* v13: 평정으로 열리는 무장(제독검·고려 무장)을 평정 기록 직후에 확인한다 */
    var newW = BK.syncWeaponUnlocks(rec);
    if (newW.length) S.lastUnlocks = (S.lastUnlocks || []).concat(newW);
    /* v12: 팔도 완결 엔딩 — 제8장 함경 최종 보스 처단 + 팔도 8도 전 평정이면 수묵 스크롤 엔딩 컷 */
    if (ch.n === BK.CHAPTERS.length && BK.endingUnlocked(rec)) {
      BK.recordEnding(rec);
      persist();
      showEnding();
      return true;
    }
    persist();
    showResult('clear', { heal: fin.heal, chapter: ch.n, fp: run.fp, active: BK.activeSynergies(run), weapon: run.weapon || 'hwando', timeMs: (run.stats && run.stats.timeMs) || 0 });
    return true;
  }
  function choosePerk(id) {
    var run = S.save.run;
    if (!run) return;
    var ap = BK.applyPerk(run, id);
    if (!ap.ok) return;
    Sfx.tap(); Sfx.heal();
    tutPerkChosen();   /* v12.6.2: 초식 선택을 마치면 튜토리얼 안내를 거둔다 */
    if (S.perkPre) {
      /* v11.5: 입장 전 첫 초식 — 스테이지 수를 올리지 않고 바로 1 / 6 전투로 */
      S.perkPre = false;
      persist();
      enterBattle(run.stage);
      return;
    }
    var fin = BK.finishStage(run, BK.mods(run));
    if (finishRunChapter(fin)) return;
    persist();
    enterBattle(run.stage);
  }

  /* ==========================================================================
     결과 화면
     ========================================================================== */
  function statBox(label, val) {
    return '<div class="st"><span>' + label + '</span><b>' + val + '</b></div>';
  }
  function addBtn(label, cls, fn) {
    var b = document.createElement('button');
    b.className = 'btn ' + (cls || '');
    b.textContent = label;
    b.addEventListener('click', function () { Sfx.tap(); fn(); });
    el('resBtns').appendChild(b);
    return b;
  }

  /* v12.5: 결과 화면 화력 리포트 — 이번 판 가한 피해의 원인별 기여 5갈래 미니 막대 + 최고 연쇄·발동 비기 요약 */
  function firepowerHtml(rep) {
    var rows = rep.rows.map(function (r) {
      var zero = !(r.value > 0);
      return '<div class="rf-row' + (zero ? ' zero' : '') + '" data-key="' + r.key + '" data-pct="' + r.pct + '">' +
        '<span class="rf-lb">' + r.label + '</span>' +
        '<span class="rf-track" aria-hidden="true"><i style="width:' + r.pct + '%;background:' + r.color + '"></i></span>' +
        '<span class="rf-val"><b>' + r.pct + '%</b> · ' + r.value + '</span></div>';
    }).join('');
    var synTxt = rep.synergies.length
      ? rep.synergies.map(function (s) { return s.name + (s.count > 0 ? ' ×' + s.count : ' (보유)'); }).join(' · ')
      : '없음';
    var foot = '최고 연쇄 <b>×' + rep.maxChain + '</b><span class="rf-sep">·</span>최고 연격 <b>×' + rep.maxCombo + '</b>' +
      (rep.clashWins > 0 ? '<span class="rf-sep">·</span>역투(力鬪) 승리 <b>' + rep.clashWins + '회</b>' : '') +
      '<br>비기(秘技) — <b>' + synTxt + '</b>';
    return '<div class="rf-head"><b>이번 판 화력 리포트</b><span>가한 피해<b>' + rep.total + '</b></span></div>' +
      '<div class="rf-bars">' + rows + '</div>' +
      '<div class="rf-foot">' + foot + '</div>';
  }
  function renderFirepower(fp, activeIds) {
    var box = el('resFirepower');
    if (!box) return null;
    var rep = BK.firepowerReport(fp || BK.newFirepower(), activeIds || []);
    box.innerHTML = firepowerHtml(rep);
    S.lastFirepower = rep;
    /* v14.0: [리포트 저장] — 화력 리포트를 1080×1350 PNG 공유 카드로 저장 */
    var sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'rf-save'; sb.id = 'btnReportSave';
    sb.textContent = '리포트 저장';
    sb.setAttribute('aria-label', '이번 판 화력 리포트를 이미지 카드로 저장');
    sb.addEventListener('click', function () { Sfx.tap(); saveReportCard(); });
    box.appendChild(sb);
    var sn = document.createElement('div'); sn.className = 'rf-save-note'; sn.id = 'reportSaveNote';
    sn.textContent = '1080×1350 PNG 카드 — 누르면 저장·공유 시트가 열립니다';
    box.appendChild(sn);
    box.hidden = false;
    return rep;
  }

  /* ==========================================================================
     v14.0: 화력 리포트 공유 카드 (1080×1350 PNG · Canvas 2D · 외부 네트워크 요청 0)
     · 결과 화면 #resFirepower 의 [리포트 저장] · 팔도 완결 엔딩의 [리포트 저장] → <a download> (data URL PNG)
     · 반실사 수묵 한지 · 먹빛 · 주홍 낙관(白刃) 톤 — 제작자 개인명(@gmyo) 없이 '척준경: 백인 · v14.0' 만
     ========================================================================== */
  var REPORT_W = 1080, REPORT_H = 1350;
  var REPORT_SERIF = "'Hahmlet','Nanum Myeongjo','Noto Serif KR',Georgia,serif";
  var REPORT_SANS = "'Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";

  function reportWeaponInfo(weaponId) {
    var w = BK.bladeById(weaponId || 'hwando');
    return { id: w.id, name: w.name, hanja: w.hanja, role: w.role || '', outfit: w.outfitShort || '',
      unique: (w.unique && w.unique.name && w.unique.hanja) ? (w.unique.name + '(' + w.unique.hanja + ')') : '' };
  }
  function reportTimeText(ms) {
    var t = Math.max(0, Math.round(ms || 0));
    if (!t) return '—';
    var s = Math.round(t / 1000), m = Math.floor(s / 60), hh = Math.floor(m / 60), mm = m % 60, ss = s % 60;
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return hh > 0 ? (hh + ':' + p2(mm) + ':' + p2(ss)) : (mm + ':' + p2(ss));
  }
  function reportDateText(d) {
    var x = d || new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return x.getFullYear() + '.' + p(x.getMonth() + 1) + '.' + p(x.getDate());
  }
  function reportStamp(d) {
    var x = d || new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return '' + x.getFullYear() + p(x.getMonth() + 1) + p(x.getDate()) + '-' + p(x.getHours()) + p(x.getMinutes());
  }
  /* 카드 데이터 — S.lastFirepower(화력 리포트) + S.reportMeta(무장·제목·클리어 시간) */
  function reportData() {
    var rep = S.lastFirepower || BK.firepowerReport(BK.newFirepower(), []);
    var meta = S.reportMeta || {};
    var now = new Date();
    return {
      kicker: meta.kicker || '척준경: 백인(白刃)',
      title: meta.title || '화력 리포트',
      sub: meta.sub || '',
      kind: meta.kind || '',
      weapon: reportWeaponInfo(meta.weapon || 'hwando'),
      total: rep.total,
      rows: (rep.rows || []).map(function (r) { return { key: r.key, label: r.label, color: r.color, pct: r.pct, value: r.value }; }),
      maxChain: rep.maxChain || 0, maxCombo: rep.maxCombo || 0, parries: rep.parries || 0, clashWins: rep.clashWins || 0,
      synergies: (rep.synergies || []).map(function (s) { return s.name + (s.count > 0 ? ' ×' + s.count : ''); }),
      timeText: reportTimeText(meta.timeMs),
      dateText: reportDateText(now), stamp: reportStamp(now),
      version: (BK.V14 || 'v14.0')
    };
  }
  function reportRR(ctx, x, y, w, h, r) {
    var rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y); ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }
  function reportText(ctx, str, x, y, font, color, align) {
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(String(str), x, y);
  }
  function reportFitText(ctx, str, x, y, maxW, px, weight, color, align) {
    var font = weight + ' ' + px + 'px ' + REPORT_SANS;
    ctx.font = font;
    var w = ctx.measureText(String(str)).width;
    if (w > maxW) {
      px = Math.max(15, Math.floor(px * maxW / w));
      font = weight + ' ' + px + 'px ' + REPORT_SANS;
    }
    reportText(ctx, str, x, y, font, color, align);
  }
  function reportWash(ctx, x, y, r, col) {
    for (var i = 0; i < 4; i++) {
      var g = ctx.createRadialGradient(x + (i - 1.5) * r * 0.12, y + (i % 2 ? 1 : -1) * r * 0.08, r * 0.08, x, y, r * (1 - i * 0.16));
      g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (1 - i * 0.1), 0, Math.PI * 2); ctx.fill();
    }
  }
  function reportPaper(ctx) {
    var W = REPORT_W, H = REPORT_H;
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#f3ead6'); g.addColorStop(0.5, '#ece0c6'); g.addColorStop(1, '#e0d0ae');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    /* 한지 섬유 — 결정적 의사난수(LCG)로 가는 선 340개 (실행할 때마다 같은 결) */
    var seed = 20270102;
    var rnd = function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (var i = 0; i < 90; i++) {
      var x = rnd() * W, y = rnd() * H, len = 18 + rnd() * 72, a = (rnd() - 0.5) * 0.9;
      ctx.strokeStyle = 'rgba(' + (rnd() < 0.5 ? '120,96,60' : '255,250,238') + ',' + (0.03 + rnd() * 0.05).toFixed(3) + ')';
      ctx.lineWidth = 0.6 + rnd() * 1.3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
    }
    reportWash(ctx, 1000, 110, 330, 'rgba(31,26,18,0.15)');
    reportWash(ctx, 50, 1320, 380, 'rgba(31,26,18,0.17)');
    reportWash(ctx, 990, 1160, 300, 'rgba(150,40,28,0.07)');
    var vg = ctx.createRadialGradient(540, 620, 380, 540, 675, 900);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(40,28,12,0.28)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  }
  function reportSeal(ctx, x, y, size, chars) {
    ctx.save();
    ctx.translate(x + size / 2, y + size / 2); ctx.rotate(-4 * Math.PI / 180);
    reportRR(ctx, -size / 2, -size / 2, size, size, size * 0.09); ctx.fillStyle = '#b0281c'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,220,0.5)'; ctx.lineWidth = 3;
    reportRR(ctx, -size / 2 + 8, -size / 2 + 8, size - 16, size - 16, size * 0.06); ctx.stroke();
    ctx.fillStyle = '#fbeed6'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 ' + Math.round(size * 0.42) + 'px ' + REPORT_SERIF;
    ctx.fillText(chars[0], 0, -size * 0.2);
    ctx.fillText(chars[1], 0, size * 0.22);
    ctx.restore();
  }
  /* 1080×1350 카드 본체 — 반실사 수묵 한지 · 먹빛 · 주홍 낙관 */
  function drawReportCard(ctx, R) {
    var W = REPORT_W, H = REPORT_H;
    ctx.clearRect(0, 0, W, H);
    reportPaper(ctx);
    /* ---- 상단 먹빛 두루마리 띠 (손으로 뜯은 듯한 잔결 가장자리) ---- */
    ctx.fillStyle = '#15120e';
    ctx.fillRect(0, 0, W, 244);
    var eseed = 77123;
    var ernd = function () { eseed = (eseed * 1664525 + 1013904223) >>> 0; return eseed / 4294967296; };
    ctx.beginPath(); ctx.moveTo(0, 236); ctx.lineTo(W, 236); ctx.lineTo(W, 246);
    for (var ex = W; ex >= 0; ex -= 12) ctx.lineTo(ex, 244 + ernd() * 5);
    ctx.lineTo(0, 244); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(176,40,28,0.92)'; ctx.fillRect(0, 268, W, 4);
    reportText(ctx, R.kicker, 76, 96, '700 32px ' + REPORT_SERIF, '#d9bb86');
    /* 제목은 낙관 오른쪽 공간을 비워 두고 폭에 맞게 줄인다 */
    var tpx = 92;
    while (tpx > 52) { ctx.font = '800 ' + tpx + 'px ' + REPORT_SERIF; if (ctx.measureText(R.title).width <= 760) break; tpx -= 4; }
    reportText(ctx, R.title, 72, 196, '800 ' + tpx + 'px ' + REPORT_SERIF, '#f8efe2');
    if (R.sub) reportFitText(ctx, R.sub, 76, 240, 740, 30, '500', '#d8c7a2');
    reportSeal(ctx, 868, 82, 136, ['白', '刃']);

    /* ---- 사용 무장 ---- */
    reportText(ctx, '사용 무장', 76, 356, '700 26px ' + REPORT_SERIF, '#8f6a3c');
    reportText(ctx, R.weapon.name + ' ' + R.weapon.hanja, 76, 414, '800 52px ' + REPORT_SERIF, '#211c14');
    var wsub = [];
    if (R.weapon.role) wsub.push(R.weapon.role);
    if (R.weapon.unique) wsub.push(R.weapon.unique);
    reportFitText(ctx, wsub.join(' · '), 78, 456, W - 156, 26, '500', '#5e4f36');
    ctx.strokeStyle = 'rgba(90,70,41,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(76, 482); ctx.lineTo(W - 76, 480); ctx.stroke();

    /* ---- 화력 리포트 먹빛 패널 ---- */
    var px = 64, py = 508, pw = W - 128, ph = 462;
    reportRR(ctx, px, py, pw, ph, 26); ctx.fillStyle = 'rgba(23,20,15,0.94)'; ctx.fill();
    ctx.strokeStyle = 'rgba(193,155,92,0.55)'; ctx.lineWidth = 2; reportRR(ctx, px + 1, py + 1, pw - 2, ph - 2, 25); ctx.stroke();
    reportText(ctx, '이번 판 화력 리포트', px + 36, py + 62, '800 40px ' + REPORT_SERIF, '#e9c075');
    reportText(ctx, '가한 피해', px + pw - 36, py + 38, '500 24px ' + REPORT_SANS, '#b8ae95', 'right');
    reportText(ctx, String(R.total), px + pw - 36, py + 96, '800 56px ' + REPORT_SERIF, '#f6eedb', 'right');
    var ry = py + 140, rh = 58, barX = px + 248, barW = 420, barH = 20;
    R.rows.forEach(function (row) {
      var cy = ry + rh / 2;
      reportText(ctx, row.label, px + 36, cy + 9, '700 28px ' + REPORT_SANS, row.value > 0 ? '#e6dcc4' : '#8f8672');
      reportRR(ctx, barX, cy - barH / 2, barW, barH, 10); ctx.fillStyle = 'rgba(238,229,209,0.14)'; ctx.fill();
      var bw = Math.max(0, Math.round(barW * Math.max(0, Math.min(100, row.pct)) / 100));
      if (bw > 0) { reportRR(ctx, barX, cy - barH / 2, Math.max(bw, barH), barH, 10); ctx.fillStyle = row.value > 0 ? row.color : '#4a4437'; ctx.fill(); }
      reportText(ctx, row.pct + '%', barX + barW + 26, cy + 10, '800 32px ' + REPORT_SERIF, '#f4ebd8');
      reportText(ctx, String(row.value), px + pw - 36, cy + 8, '500 24px ' + REPORT_SANS, '#b8ae95', 'right');
      ry += rh;
    });

    /* ---- 기록 4칸 ---- */
    var stats = [ ['최고 연쇄', '×' + R.maxChain], ['쳐내기', R.parries + '회'], ['최고 연격', '×' + R.maxCombo], ['클리어 시간', R.timeText] ];
    var sx0 = 76, sy0 = 1006, sw = (W - 152 - 3 * 18) / 4, sh = 118;
    stats.forEach(function (s, i) {
      var sx = sx0 + i * (sw + 18);
      reportRR(ctx, sx, sy0, sw, sh, 14); ctx.fillStyle = 'rgba(23,20,15,0.07)'; ctx.fill();
      ctx.strokeStyle = 'rgba(138,106,58,0.5)'; ctx.lineWidth = 2; reportRR(ctx, sx + 1, sy0 + 1, sw - 2, sh - 2, 13); ctx.stroke();
      reportText(ctx, s[0], sx + sw / 2, sy0 + 40, '700 24px ' + REPORT_SANS, '#7a6a4c', 'center');
      reportText(ctx, s[1], sx + sw / 2, sy0 + 92, '800 42px ' + REPORT_SERIF, '#211c14', 'center');
    });

    /* ---- 비기 · 역투 한 줄 ---- */
    var synTxt = R.synergies.length ? R.synergies.join(' · ') : '없음';
    if (R.clashWins > 0) synTxt = '역투(力鬪) 승리 ' + R.clashWins + '회 · ' + synTxt;
    reportFitText(ctx, '비기(秘技) — ' + synTxt, 78, 1172, W - 156, 26, '600', '#4a3d28');

    /* ---- 하단 서명 ---- */
    ctx.strokeStyle = 'rgba(90,70,41,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(76, 1236); ctx.lineTo(W - 76, 1234); ctx.stroke();
    reportText(ctx, '척준경: 백인 · ' + R.version, 78, 1298, '800 34px ' + REPORT_SERIF, '#211c14');
    reportText(ctx, R.dateText, W - 78, 1298, '600 30px ' + REPORT_SANS, '#5e4f36', 'right');
  }
  function reportCardCanvas() {
    var cv = document.createElement('canvas'); cv.width = REPORT_W; cv.height = REPORT_H;
    var ctx = cv.getContext('2d');
    drawReportCard(ctx, reportData());
    return cv;
  }
  /* 리포트 저장 — data URL PNG 를 <a download> 로 (탭 안에서 동기 실행 · 네트워크 0) */
  function saveReportCard() {
    try {
      var cv = reportCardCanvas();
      var url = cv.toDataURL('image/png');
      var R = reportData();
      var a = document.createElement('a');
      a.href = url; a.download = 'baekin-' + R.version + '-report-' + R.stamp + '.png'; a.rel = 'noopener'; a.style.display = 'none';
      document.body.appendChild(a); a.click();
      setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 3000);
      S.lastReportSave = { ok: true, len: url.length, file: a.download, at: Date.now() };
      return S.lastReportSave;
    } catch (e) {
      S.lastReportSave = { ok: false, error: String((e && e.message) || e) };
      return S.lastReportSave;
    }
  }

  function showResult(mode, info) {
    var rec = records();
    el('resBtns').innerHTML = '';
    el('resStats').innerHTML = '';
    var title = el('resTitle');
    if (mode === 'clear') {
      var cn = (info && info.chapter) || 1;
      var ch = BK.chapter(cn) || BK.chapter(1);
      el('resKicker').textContent = '제' + ch.n + '장 · ' + ch.name;
      title.textContent = '제' + ch.n + '장 ' + ch.name + ' 평정';
      title.classList.remove('defeat');
      var subByCh = { 1: '한양 외곽 산채의 악인 여섯을 모두 처단했다', 2: '삼남 대로 주막 거리의 왈패 여섯을 모두 처단했다', 3: '남도 나루터의 밀수꾼 여섯을 모두 처단했다', 4: '동남 해안 읍성의 탈영병·세도가 사병 여섯을 모두 처단했다', 5: '태백산 화적 소굴의 화적 여섯을 모두 처단했다', 6: '서해 관도 수탈 관아의 관군 여섯을 모두 처단했다', 7: '서북 국경 봉수대의 국경 군병 여섯을 모두 처단했다', 8: '북방 설산 진영의 군병과 탈영 무관을 모두 처단했다' };
      var noteByCh = { 1: '제2장 충청 주막 거리가 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 2: '제3장 전라 나루터가 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 3: '제4장 경상 해안 읍성이 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 4: '제5장 강원 태백산 화적 소굴이 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 5: '제6장 황해 관아가 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 6: '제7장 평안 국경 봉수대가 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 7: '제8장 함경 설산 진영이 열렸다 — 지역 선택에서 바로 입장할 수 있다.', 8: '평정 ' + BK.chapterClearCount(rec) + ' / 8도 — 여덟 도를 모두 평정하면 팔도 완결 엔딩이 열린다.' };
      el('resSub').textContent = subByCh[cn] || subByCh[1];
      var kills = 0;
      BK.ALL_ENEMIES.forEach(function (e) { kills += (rec.kills && rec.kills[e.id]) || 0; });
      el('resStats').innerHTML =
        statBox('처단 누계', kills + '명') +
        statBox('완벽 쳐내기', (rec.parries || 0) + '회') +
        statBox('최고 연쇄', '×' + (rec.bestChain || 0)) +
        statBox('최고 연격', '×' + (rec.bestCombo || 0)) +
        statBox('간발 회피', (rec.counters || 0) + '회') +
        statBox('일섬 · 파진', (rec.hissatsu || 0) + '회') +
        statBox('평정 횟수', (rec.clears || 0) + '회') +
        statBox('도전 · 사망', (rec.plays || 0) + ' · ' + (rec.deaths || 0));
      addBtn('지역 선택', 'primary', function () { S.selChapter = cn; show('map'); });
      addBtn('타이틀로', '', function () { show('title'); });
      el('resNote').textContent = noteByCh[cn] || noteByCh[1];
      var fpC = (info && info.fp) || (S.save.run && S.save.run.fp);
      var acC = (info && info.active) || (S.save.run ? BK.activeSynergies(S.save.run) : []);
      /* v14.0: 화력 리포트 공유 카드 메타 — 장 평정 */
      S.reportMeta = { kind: 'clear', kicker: '제' + ch.n + '장 · ' + ch.name, title: '제' + ch.n + '장 ' + ch.name + ' 평정',
        sub: '6 / 6 처단 · 팔도 평정 ' + BK.chapterClearCount(rec) + ' / 8도',
        weapon: (info && info.weapon) || (S.save.run && S.save.run.weapon) || 'hwando',
        timeMs: (info && info.timeMs != null) ? info.timeMs : ((S.save.run && S.save.run.stats && S.save.run.stats.timeMs) || 0) };
      renderFirepower(fpC, acC);
    } else {
      var cn2 = (info && info.chapter) || 1;
      var ch2 = BK.chapter(cn2) || BK.chapter(1);
      el('resKicker').textContent = '제' + ch2.n + '장 · ' + ch2.name;
      title.textContent = '쓰러졌다';
      title.classList.add('defeat');
      el('resSub').textContent = (info && info.enemy ? (info.stage + '/6 ' + info.enemy + '에게 검을 놓았다') : '검을 놓았다');
      el('resStats').innerHTML =
        statBox('도달 스테이지', (info && info.stage ? info.stage : 1) + ' / 6') +
        statBox('도전 횟수', (rec.plays || 0) + '회') +
        statBox('처단 누계', Object.keys(rec.kills || {}).reduce(function (a, k) { return a + rec.kills[k]; }, 0) + '명') +
        statBox('사망', (rec.deaths || 0) + '회');
      addBtn('다시 도전', 'primary', function () { startNewRun(cn2); });
      addBtn('지역 선택', '', function () { S.selChapter = cn2; show('map'); });
      addBtn('타이틀로', 'quiet', function () { show('title'); });
      el('resNote').textContent = '쓰러지면 무예는 처음부터 — 다만 처단한 악인의 기록은 남는다.';
      /* v14.0: 화력 리포트 공유 카드 메타 — 패배 */
      S.reportMeta = { kind: 'defeat', kicker: '제' + ch2.n + '장 · ' + ch2.name, title: '쓰러졌다',
        sub: ((info && info.stage ? info.stage : 1) + ' / 6 처단' + (info && info.enemy ? ' — ' + info.enemy + '에게 검을 놓았다' : '')),
        weapon: (info && info.weapon) || 'hwando', timeMs: (info && info.timeMs) || 0 };
      renderFirepower((info && info.fp) || null, (info && info.active) || []);
    }
    show('result');
  }

  /* ==========================================================================
     v12: 팔도 완결 엔딩 컷 — 수묵 스크롤 · 직인(白刃) · 총 평정/누적 기록
     · 제8장 최종 보스 처단 + 팔도 8도 전 평정 시 결과 화면 대신 표시
     · 버튼: 다시 도전(제8장) / 보스 연전(두목 사냥) / 타이틀로
     ========================================================================== */
  function showEnding() {
    var rec = records();
    var E = BK.ENDING;
    var sum = BK.endingSummary(rec);
    /* v14.0: 팔도 완결 화력 리포트 공유 카드 — 엔딩 화면의 [리포트 저장] 이 쓰는 스냅샷 */
    var erun = S.save.run;
    S.lastFirepower = BK.firepowerReport((erun && erun.fp) || BK.newFirepower(), erun ? BK.activeSynergies(erun) : []);
    S.reportMeta = { kind: 'ending', kicker: '팔도 완결 · 八道平定(팔도평정)', title: '팔도 평정',
      sub: '팔도 8도 평정 · 악인 48인 처단 · 팔도 완결 엔딩', weapon: (erun && erun.weapon) || 'hwando', timeMs: (erun && erun.stats && erun.stats.timeMs) || 0 };
    el('endKicker').textContent = E.KICKER;
    el('endTitle').textContent = E.TITLE;
    el('endHanja').innerHTML = E.HANJA + '<small>' + E.HANJA_READ + '</small>';
    el('endSeal').innerHTML = '<b>' + E.SEAL + '</b><small>' + E.SEAL_READ + '</small>';
    el('endLines').innerHTML = E.LINES.map(function (l, i) {
      return '<p class="end-line" style="--i:' + i + '">' + l + '</p>';
    }).join('');
    el('endSum').textContent = sum.text;
    el('endStats').innerHTML = sum.rows.map(function (r) {
      return '<div class="es-box" data-k="' + r.key + '"><span>' + r.label + '</span><b>' + r.value + '</b></div>';
    }).join('');
    el('endNote').textContent = E.NEXT_NOTE;
    /* v13: 팔도 완결 엔딩 복장 — 고려 무장 갑옷(두정갑·간주형 투구)과 본국검 */
    var EA = BK.ENDING_ARMOR || null;
    if (EA && el('endArmor')) {
      var eaArt = el('endArmorArt');
      if (eaArt) { eaArt.setAttribute('src', BK.weaponArtURL('goryeo')); eaArt.alt = '고려 무장 갑옷 — 두정갑(頭釘甲)과 간주형 투구, 본국검(本國劍)'; }
      if (el('endArmorKicker')) el('endArmorKicker').textContent = EA.KICKER;
      if (el('endArmorTitle')) el('endArmorTitle').textContent = EA.TITLE;
      if (el('endArmorCaption')) el('endArmorCaption').textContent = EA.CAPTION;
      if (el('endArmorLine')) el('endArmorLine').textContent = EA.LINE;
    }
    S.lastEnding = { at: Date.now(), summary: sum };
    var sc = el('endScroll');
    if (sc) { sc.classList.remove('play'); void sc.offsetWidth; sc.classList.add('play'); }
    show('ending');
  }
  if (el('btnEndRetry')) el('btnEndRetry').addEventListener('click', function () { Sfx.tap(); startNewRun(BK.CHAPTERS.length); });
  if (el('btnEndRush')) el('btnEndRush').addEventListener('click', function () { Sfx.tap(); startBossRush(); });
  if (el('btnEndTitle')) el('btnEndTitle').addEventListener('click', function () { Sfx.tap(); show('title'); });
  if (el('btnEndReport')) el('btnEndReport').addEventListener('click', function () { Sfx.tap(); saveReportCard(); });   /* v14.0: 팔도 완결 리포트 저장 */

  /* ==========================================================================
     v6.1: 악인 기록 · 약점 도감 공통 — 상단 1줄 요약 진행 바 + 8장 아코디언
     · 단일 펼침(같은 버튼 재탭 = 접힘) · 초기 전체 접힘 · 미개방 장은 고증 미리보기 1장
     ========================================================================== */
  function summaryHtml(sum) {
    var pct = Math.max(0, Math.min(100, sum.pct || 0));
    return '<div class="sum-bar" role="status" aria-label="통합 진행 요약">' +
      '<span class="sum-text">' + sum.text + '</span>' +
      '<span class="sum-track" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
      '</div>';
  }
  function accHeadHtml(a, open, bodyId) {
    return '<button class="acc-head" type="button" data-chap="' + a.n + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + bodyId + '">' +
      '<span class="acc-title">' + a.label + '</span>' +
      '<span class="acc-chip">' + a.chip + '</span>' +
      (a.badge ? '<span class="acc-badge">' + a.badge + '</span>' : '') +
      '<span class="acc-arrow" aria-hidden="true">' + (open ? '▾' : '▸') + '</span>' +
      '</button>';
  }
  function accNoticeHtml(a) {
    return '<div class="acc-note"><b>제' + a.n + '장 ' + a.name + '</b>' + BK.josa(a.name, '은', '는') + ' 추후 팔도 확장에서 개방됩니다 (보스: ' + a.boss + ')' +
      '<small>고증 미리보기 · ' + a.preview + '</small></div>';
  }
  function syncAccordion(listEl, tab) {
    if (!listEl) return;
    var open = S.recOpen[tab];
    listEl.setAttribute('data-open', open == null ? '' : String(open));
    var items = listEl.querySelectorAll('.acc-item');
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var isOpen = Number(it.dataset.chap) === open;
      var head = it.querySelector('.acc-head');
      var body = it.querySelector('.acc-body');
      var arrow = it.querySelector('.acc-arrow');
      it.classList.toggle('open', isOpen);
      if (head) head.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (arrow) arrow.textContent = isOpen ? '▾' : '▸';
      if (body) {
        if (isOpen) {
          body.hidden = false;
          body.classList.remove('acc-opening');
          void body.offsetWidth;   /* 같은 버튼을 다시 열 때도 펼침 애니메이션 재생 */
          body.classList.add('acc-opening');
        } else {
          body.hidden = true;
          body.classList.remove('acc-opening');
        }
      }
    }
  }
  function bindAccordion(listEl, tab) {
    if (!listEl || listEl.__accBound) return;
    listEl.__accBound = true;
    listEl.addEventListener('click', function (e) {
      /* v6.3: 도감 카드 '상세 보기 ▾ / 상세 접기 ▴' 토글 — 카드 기본 3줄, 상세는 패널에 보존 */
      var more = e.target && e.target.closest ? e.target.closest('.cx-more') : null;
      if (more) {
        var card = more.closest('.cx-card');
        var det = card ? card.querySelector('.cx-detail') : null;
        if (!det) return;
        Sfx.tap();
        var eid = more.dataset.enemy;
        var willOpen = det.hidden;
        S.cxOpen[eid] = willOpen;
        if (!willOpen) delete S.cxOpen[eid];
        det.hidden = !willOpen;
        card.classList.toggle('det-open', willOpen);
        more.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        more.classList.toggle('open', willOpen);
        var lab = more.querySelector('.cx-more-l');
        var arr = more.querySelector('.cx-more-arrow');
        if (lab) lab.textContent = willOpen ? '상세 접기' : '상세 보기';
        if (arr) arr.textContent = willOpen ? '▴' : '▾';
        if (willOpen) {
          det.classList.remove('cx-opening');
          void det.offsetWidth;
          det.classList.add('cx-opening');
        } else {
          det.classList.remove('cx-opening');
        }
        return;
      }
      var head = e.target && e.target.closest ? e.target.closest('.acc-head') : null;
      if (!head) return;
      Sfx.tap();
      var n = Number(head.dataset.chap);
      S.recOpen[tab] = (S.recOpen[tab] === n) ? null : n;
      syncAccordion(listEl, tab);
    });
  }
  function accItemHtml(a, isOpen, bodyHtml, bodyId) {
    return '<section class="acc-item' + (a.locked ? ' locked' : '') + (isOpen ? ' open' : '') + '" data-chap="' + a.n + '" data-locked="' + (a.locked ? '1' : '0') + '">' +
      accHeadHtml(a, isOpen, bodyId) +
      '<div class="acc-body" id="' + bodyId + '"' + (isOpen ? '' : ' hidden') + '>' + bodyHtml + '</div>' +
      '</section>';
  }

  /* ---------- v11.5: 36인 장별 필터 (전체 · 1장 경기 ~ 6장 황해) ----------
     · 칩은 가로 스크롤(44px 터치), 선택된 칩에는 인원 수 배지(6/6 · 전체 36/36)
     · 장 선택 시 그 장 아코디언 하나만 목록에 남기고 자동으로 펼친다 (전체 = 8장 아코디언 그대로, 접힘) */
  var REC_FILTERS = [
    { n: 0, label: '전체' },
    { n: 1, label: '1장 경기' }, { n: 2, label: '2장 충청' }, { n: 3, label: '3장 전라' },
    { n: 4, label: '4장 경상' }, { n: 5, label: '5장 강원' }, { n: 6, label: '6장 황해' },
    /* v12: 팔도 완결 — 8장 필터 자동 확장 */
    { n: 7, label: '7장 평안' }, { n: 8, label: '8장 함경' }
  ];
  function filterChipsHtml(f) {
    var sel = Number(f) || 0;
    return REC_FILTERS.map(function (o) {
      var on = o.n === sel;
      var cnt = o.n === 0 ? BK.ALL_ENEMIES.length : BK.enemiesOfChapter(o.n).length;
      var badge = on ? (cnt + '/' + cnt) : String(cnt);
      return '<button class="rf-chip' + (on ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '"' +
        ' data-filter="' + o.n + '" aria-label="' + o.label + ' — ' + cnt + '인' + (on ? ' 표시 중' : '') + '">' +
        '<b>' + o.label + '</b><i class="rf-n">' + badge + '</i></button>';
    }).join('');
  }
  function renderFilter(boxId, tab, f) {
    var box = el(boxId);
    if (!box) return;
    box.innerHTML = filterChipsHtml(f);
    if (!box.__rfBound) {
      box.__rfBound = true;
      box.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('.rf-chip') : null;
        if (!b || !box.contains(b)) return;
        var n = Number(b.dataset.filter) || 0;
        S.recFilter = n;
        if (n === 0) S.recOpen[tab === 'main' ? 'main' : 'codex'] = null;   /* 전체 복귀 = 8장 모두 접힘 */
        if (tab === 'main') renderRecords(); else renderCodex();
        if (!Sfx.isMuted()) Sfx.tap();
        var on = box.querySelector('.rf-chip.on');
        if (on && on.scrollIntoView) { try { on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e2) {} }
      });
    }
  }
  function renderRecords() {
    var rec = records();
    el('recSum').innerHTML = summaryHtml(BK.recordsSummary(rec));
    /* v11: 보스 연전(두목 사냥) 최고 기록 줄 */
    var rx = el('recRush');
    if (!rx) {
      rx = document.createElement('div'); rx.id = 'recRush'; rx.className = 'rush-best-line';
      el('recSum').parentNode.insertBefore(rx, el('recSum').nextSibling);
    }
    var rb = BK.bossRushBest(rec);
    rx.innerHTML = rb
      ? ('보스 연전(두목 사냥) 최고 <b>' + rb.best + '</b>' + (rb.bestNoHit ? ' · 무피해 <b>' + rb.bestNoHit + '</b>' : '') + ' · 완주 ' + rb.clears + '회')
      : '보스 연전(두목 사냥) — 아직 완주 기록이 없다';

    var list = el('recChapters');
    if (!list) return;
    var filter = S.recFilter || 0;
    renderFilter('recFilter', 'main', filter);
    var acc = BK.chapterAccordion(rec, 'records');
    if (filter) {
      acc = acc.filter(function (a) { return a.n === filter; });
      S.recOpen.main = filter;   /* 장 필터 선택 시 그 장을 자동으로 펼친다 */
    }
    var open = S.recOpen.main;
    list.innerHTML = acc.map(function (a) {
      var bodyId = 'recAccBody-' + a.n;
      var bodyHtml;
      if (a.locked) {
        bodyHtml = accNoticeHtml(a);
      } else {
        var listN = BK.enemiesOfChapter(a.n);
        bodyHtml = '<div class="acc-inner">' + listN.map(function (e, i) {
          var k = (rec.kills && rec.kills[e.id]) || 0;
          return '<div class="rec-item' + (k > 0 ? ' done' : '') + '" data-enemy="' + e.id + '">' +
            '<span class="ri-num">' + (i + 1) + '</span>' +
            '<span class="ri-main"><b>' + (e.boss ? '★ ' : '') + e.name + '</b><span>' + e.title + ' · ' + e.weapon + '</span></span>' +
            '<span class="ri-tag">' + (k > 0 ? '처단' : '미처단') + '</span>' +
            '<span class="ri-kills">×' + k + '</span>' +
            '</div>';
        }).join('') + '</div>';
      }
      return accItemHtml(a, a.n === open, bodyHtml, bodyId);
    }).join('');
    bindAccordion(list, 'main');
    syncAccordion(list, 'main');

    renderCodex();
    applyRecTab();
  }
  el('btnRecBack').addEventListener('click', function () { Sfx.tap(); show('title'); });

  /* ==========================================================================
     v5: 악인 약점 도감 — 처단 횟수 0 / 1 / 2+ 단계 해금 (v6.1: 8장 아코디언)
     ========================================================================== */
  function secText(ms) { return (ms / 1000).toFixed(2); }
  function renderCodex() {
    var rec = records();
    var list = el('codexChapters');
    if (!list) return;
    el('codexSum').innerHTML = summaryHtml(BK.recordsSummary(rec));
    var filter = S.recFilter || 0;
    renderFilter('codexFilter', 'codex', filter);
    var acc = BK.chapterAccordion(rec, 'codex');
    if (filter) {
      acc = acc.filter(function (a) { return a.n === filter; });
      S.recOpen.codex = filter;
    }
    var open = S.recOpen.codex;
    list.innerHTML = acc.map(function (a) {
      var bodyId = 'cxAccBody-' + a.n;
      var bodyHtml;
      if (a.locked) {
        bodyHtml = accNoticeHtml(a);
      } else {
        var cn = a.n;
        var chN = BK.chapter(cn);
        bodyHtml = '<div class="acc-inner">' + BK.enemiesOfChapter(cn).map(function (e, i) {
          var c = BK.codexOf(rec, e.id);
          var tier = BK.codexTierOf(rec, e.id);
          if (tier === 0) {
            return '<div class="cx-card t0" data-enemy="' + e.id + '" data-tier="0" data-chap="' + cn + '">' +
              '<div class="cx-head"><span class="cx-num">' + (i + 1) + '</span>' +
              '<span class="cx-name"><b>??? · 미확인</b><span>제' + chN.n + '장 ' + chN.name + ' · ' + (i + 1) + '번째 악인 — 아직 처단하지 못했다</span></span>' +
              '<span class="cx-badge">미확인</span></div>' +
              '<div class="cx-hint">' + BK.CODEX_T0_HINT + '</div>' +
              '</div>';
          }
          var cd = BK.CODEX[e.id];
          var pat = BK.codexPatterns(e.id);
          var rows = '';
          rows += '<div class="cx-row"><em>무기</em><span>' + (e.boss ? '★ ' : '') + e.weapon + ' · ' + e.title + '</span></div>';
          rows += '<div class="cx-row"><em>복식 고증</em><span>' + BK.codexCloth(e.id) + '</span></div>';
          rows += '<div class="cx-row"><em>주의 패턴</em><span>' + cd.caution + '</span></div>';
          if (tier >= 2) {
            var comboLines = pat.combos.map(function (c2) {
              return (c2.label ? '[' + c2.label + '] ' : '') + c2.name + ' — ' + c2.timings.map(secText).join(' → ') + '초' +
                (c2.gaps.length ? ' (간격 ' + c2.gaps.map(secText).join('·') + '초)' : '');
            }).join('<br>');
            var heavyLines = pat.heavies.map(function (h) {
              return (h.label ? '[' + h.label + '] ' : '') + h.name + ' — ' + h.dirText + ' · ' + secText(h.windup) + '초' + (h.crush ? ' · 가드 파괴 강타' : '');
            }).join('<br>');
            var feintLines = (pat.feints || []).map(function (f2) {
              return (f2.label ? '[' + f2.label + '] ' : '') + f2.name + (f2.hits > 1 ? ' ' + f2.hit + '타' : '') + ' — ' + f2.dirText + ' · 멈칫 ' + secText(f2.fake) + '초 (예고 ' + secText(f2.windup) + '초 뒤)';
            }).join('<br>');
            var chips = ['쳐내기', '회피', '파강'].map(function (k) {
              return '<span class="cx-chip' + (cd.rec.indexOf(k) >= 0 ? ' on' : '') + '">' + k + '</span>';
            }).join('');
            rows += '<div class="cx-row vuln"><em>연타 타이밍</em><span>' + (comboLines || '연타 패턴 없음') + '</span></div>';
            rows += '<div class="cx-row vuln"><em>붉은 강타</em><span>' + (heavyLines || '없음') + (e.phase2Scale ? ' <br>(격노 시 예고 ×' + e.phase2Scale + ')' : '') + '</span></div>';
            if (cn === 2 || feintLines) rows += '<div class="cx-row vuln"><em>엇박 페이크</em><span>' + (feintLines || '없음') + '</span></div>';
            /* v10: 가드 파괴 강타 — 막기 홀드로 버티면 가드 붕괴 + 기 손실, 간발 회피·파강으로 흘리면 큰 보상 */
            if ((pat.crushes || []).length) {
              var crLines = pat.crushes.map(function (cr) {
                return (cr.label ? '[' + cr.label + '] ' : '') + cr.name + ' — ' + cr.dirText + ' · ' + secText(cr.windup) + '초';
              }).join('<br>');
              rows += '<div class="cx-row vuln"><em>가드 파괴 강타</em><span>막으면 가드 붕괴 · 기 −' + BK.CRUSH.GUARD_QI_LOSS + ' · 경직 ' + (BK.CRUSH.PLAYER_STUN_MS / 1000).toFixed(1) + '초 / 간발 회피 → 반격 창 ' + (BK.CRUSH.DODGE_COUNTER_MS / 1000).toFixed(2) + '초 · 균형 1회분 / 파강 → 균형 1회분 · 기 +' + BK.CRUSH.PAKANG_QI + '<br>' + crLines + '</span></div>';
            }
            /* v7: 등패 기습 반격 — 방패를 든 적(달수·장칠복)의 가드 시간 · 기습 반격 패턴 · 대처 */
            if (e.shield) {
              var rpLines = (pat.ripostes || []).map(function (rp) {
                return (rp.label ? '[' + rp.label + '] ' : '') + rp.name + ' — ' + rp.dirText + ' · ' + secText(rp.windup) + '초' + (rp.heavy ? ' · 붉은 강타' : '') + (rp.hits > 1 ? ' ' + rp.hits + '연타' : '');
              }).join('<br>');
              var guardDesc = '방패 가드 ' + (e.shield.guardMs / 1000).toFixed(1) + '초' + (e.shield.guardMs2 ? ' · 격노 ' + (e.shield.guardMs2 / 1000).toFixed(1) + '초' : '');
              rows += '<div class="cx-row vuln"><em>등패 기습 반격</em><span>' + guardDesc + ' — 방패를 든 동안 베면 튕기고 즉시 기습 반격이 온다. 기다려도 기습 반격이 온다 — 쳐내기/회피/파강, 일섬·파진·처형 일섬으로 뚫기<br>' + (rpLines || '없음') + '</span></div>';
            }
            rows += '<div class="cx-row vuln"><em>추천 대처</em><div><div class="cx-chips">' + chips + '</div><span>' + cd.recommend + '</span></div></div>';
          } else {
            rows += '<div class="cx-row lock"><em>연타 타이밍</em><span>2회 처단 시 공개 (다음 처단 1회 남음)</span></div>' +
              '<div class="cx-row lock"><em>붉은 강타</em><span>2회 처단 시 공개</span></div>' +
              (cn === 2 ? '<div class="cx-row lock"><em>엇박 페이크</em><span>2회 처단 시 공개</span></div>' : '') +
              (cn === 5 ? '<div class="cx-row lock"><em>가드 파괴 강타</em><span>2회 처단 시 공개</span></div>' : '') +
              (e.shield ? '<div class="cx-row lock"><em>등패 기습 반격</em><span>2회 처단 시 공개</span></div>' : '');
          }
          var stat = '<div class="cx-stat"><span>처단 <b>' + c.kills + '</b>회</span><span>노히트 처단 <b>' + c.noHit + '</b>회</span><span>쳐내기 성공 <b>' + c.parries + '</b>회</span>' +
            (tier >= 2 ? '<span>약점 파악 완료</span>' : '<span>단서 확보 · 1회 더 처단하면 완전 공개</span>') + '</div>';
          /* v6.3: 실전 3줄 카드 — ① 식별(헤더) ② 실전 대처(칩+한 줄 공략) ③ 핵심 주의점(칩+1줄) · 전체 상세는 접힘 패널에 보존 */
          var br = BK.codexBrief(e.id);
          var openDet = !!S.cxOpen[e.id];
          var detId = 'cxDet-' + e.id;
          var bc = br.chips.map(function (ch) {
            return '<span class="cx-chip' + (ch.on ? ' on' : '') + '">' + ch.name + '</span>';
          }).join('');
          return '<div class="cx-card t' + tier + (openDet ? ' det-open' : '') + '" data-enemy="' + e.id + '" data-tier="' + tier + '" data-chap="' + cn + '">' +
            '<div class="cx-head"><span class="cx-num">' + (i + 1) + '</span>' +
            '<span class="cx-name"><b>' + (e.boss ? '★ ' : '') + e.name + '</b><span>' + e.title + ' · ' + e.weapon + '</span></span>' +
            '<span class="cx-badge">' + BK.codexBadge(tier) + '</span></div>' +
            '<div class="cx-brief">' +
              '<div class="cx-bline cx-tac"><span class="cx-chips">' + bc + '</span><span class="cx-tactic">' + br.tactic + '</span></div>' +
              '<div class="cx-bline cx-warn"><span class="cx-wchip">' + br.warnChip + '</span><span class="cx-wtext">' + br.warn + '</span></div>' +
            '</div>' +
            '<button class="cx-more' + (openDet ? ' open' : '') + '" type="button" data-enemy="' + e.id + '" aria-expanded="' + (openDet ? 'true' : 'false') + '" aria-controls="' + detId + '">' +
              '<span class="cx-more-l">' + (openDet ? '상세 접기' : '상세 보기') + '</span><span class="cx-more-arrow" aria-hidden="true">' + (openDet ? '▴' : '▾') + '</span></button>' +
            '<div class="cx-detail" id="' + detId + '"' + (openDet ? '' : ' hidden') + '>' +
              '<div class="cx-rows">' + rows + '</div>' + stat + '</div>' +
            '</div>';
        }).join('') + '</div>';
      }
      return accItemHtml(a, a.n === open, bodyHtml, bodyId);
    }).join('');
    bindAccordion(list, 'codex');
    syncAccordion(list, 'codex');
  }
  function applyRecTab() {
    var isC = S.recTab === 'codex';
    var tm = el('tabRecMain'), tc = el('tabRecCodex');
    if (!tm || !tc) return;
    tm.classList.toggle('active', !isC); tm.setAttribute('aria-selected', isC ? 'false' : 'true');
    tc.classList.toggle('active', isC); tc.setAttribute('aria-selected', isC ? 'true' : 'false');
    el('recMainPane').hidden = isC;
    el('recCodexPane').hidden = !isC;
    var body = isC ? el('recCodexPane') : el('recMainPane');
    if (body) body.scrollTop = 0;
  }
  function setRecTab(tab) {
    S.recTab = tab === 'codex' ? 'codex' : 'main';
    /* v11.5: 탭을 오갈 때 두 목록 모두 최신 필터(S.recFilter)로 다시 그린다 */
    if (S.recTab === 'main') renderRecords(); else renderCodex();
    applyRecTab();
    if (!Sfx.isMuted()) Sfx.tap();
  }

  /* ==========================================================================
     v5: 무장 변경 · 비기 UI 이벤트 연결
     ========================================================================== */
  if (el('titleWeapon')) el('titleWeapon').addEventListener('click', function () { openArmory(); });
  if (el('btnMapArmory')) el('btnMapArmory').addEventListener('click', function () { openArmory(); });
  if (el('btnArmoryClose')) el('btnArmoryClose').addEventListener('click', function () { closeArmory(); });
  if (el('armoryBackdrop')) el('armoryBackdrop').addEventListener('click', function () { closeArmory(); });
  if (el('armoryList')) el('armoryList').addEventListener('click', function (e) {
    var card = e.target && e.target.closest ? e.target.closest('.am-card') : null;
    if (!card || card.disabled) return;
    equipWeapon(card.dataset.weapon);
  });
  if (el('perkBelow')) el('perkBelow').addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('#btnPerkArmory')) openArmory();
  });
  if (el('tabRecMain')) el('tabRecMain').addEventListener('click', function () { setRecTab('main'); });
  if (el('tabRecCodex')) el('tabRecCodex').addEventListener('click', function () { setRecTab('codex'); });

  /* ==========================================================================
     일시정지
     ========================================================================== */
  el('btnPause').addEventListener('click', function () { Sfx.tap(); Combat.pause(); });
  el('btnResume').addEventListener('click', function () { Sfx.tap(); Combat.resume(); });
  el('btnPauseQuit').addEventListener('click', function () {
    Sfx.tap();
    /* v12.7: 수련전 도중 일시정지에서 나가면 건너뛰기와 같게 수련 종료(본전 저장은 그대로) */
    if (PR.on) { prFinish('skip'); return; }
    var cn = (S.save.run && S.save.run.chapter) || 1;
    Combat.stop();
    persist();
    S.selChapter = cn;
    show('map');
  });

  /* ==========================================================================
     부팅
     ========================================================================== */
  /* 일체형 모션 포즈 41장 미리 로드 — 포즈 스왑 시 깜빡임 없이 즉시 교체 */
  var POSE_CACHE = {};
  BK.allPoseSources().forEach(function (src) { var im = new Image(); im.src = BK.spriteURL(src); POSE_CACHE[src] = im; });   /* v7: Data URI 번들 */

  buildMap();
  refreshTitle();
  refreshArmoryLabels();
  versionUI();   /* v12.6.2: 타이틀 하단 버전 라벨 · 설정 창 바닥 버전을 BK.V1262 한 군데에서 */
  soundUI();
  applyInk();

  /* v12.6.2: 첫 체험 튜토리얼 — 완료 기록이 없는 최초 실행이면 타이틀부터 안내 시작 */
  if (el('btnTutSkip')) el('btnTutSkip').addEventListener('click', function (e) {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    if (PR.on) { prSkipNow(); return; }   /* v12.7: 수련전 건너뛰기 */
    tutSkipNow();
  });
  window.addEventListener('resize', function () { tutRelayout(); });
  window.addEventListener('orientationchange', function () { tutRelayout(); });
  tutScreenChange('title');

  /* v4.1: 첫 사용자 상호작용(클릭/터치/키)에 BGM 잠금 해제 — 자동재생이 막힌 경우 같은 제스처 안에서 즉시 재생
     v5.1: 같은 제스처에서 SFX AudioContext 도 언락 (첫 제스처 안에서 생성·resume) */
  (function () {
    var evts = ['pointerdown', 'touchstart', 'click', 'keydown'];
    function onGesture() { if (!Sfx.isMuted()) { Sfx.unlock(); Bgm.unlock(); } }
    for (var i = 0; i < evts.length; i++) document.addEventListener(evts[i], onGesture, true);
    document.addEventListener('visibilitychange', function () { Bgm.setHidden(!!document.hidden); });
  })();
  Bgm.boot();
  /* v12.7: 고정 패턴 8단계 수련전 — 최초 1회 자동 실행 (본전 여정·저장과 분리) */
  if (PR.pending) prStart('auto');

  /* 테스트 훅 (읽기 전용 스냅샷 + 결정적 시나리오용) */
  window.__BK = {
    screen: function () { return S.screen; },
    bgm: function () { return Bgm.state(); },
    sfx: function () { return Sfx.state ? Sfx.state() : null; },   /* v5.1: SFX v5 6종 디코드·게인·재생 기록 스냅샷 */
    /* v12.6: 설정 창·데이터 관리 검수 훅 */
    version: function () { return BK.V14 || BK.V132 || BK.V1311 || BK.V131 || BK.V13 || BK.V1272 || BK.V1271 || BK.V127 || ''; },
    /* v12.7: 고정 패턴 8단계 수련전 검수 훅 */
    practice: function () {
      var R = function (n) { if (!n) return null; var r = n.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
      var vis = function (n) { if (!n) return false; var cs = getComputedStyle(n); var r = n.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && Number(cs.opacity) > 0.05 && r.width > 0 && r.height > 0; };
      var spot = el('tutSpot'), bub = el('tutBubble'), txt = el('tutBubbleText'), sk = el('btnTutSkip');
      var raw = null;
      try { raw = rawStorage() ? rawStorage().getItem(BK.PRACTICE.KEY) : null; } catch (e) { raw = null; }
      return {
        on: PR.on, step: PR.step, key: PR.key, lastEvent: PR.lastEvent, mode: PR.mode, pending: PR.pending,
        state: JSON.parse(JSON.stringify(PR.state)), stored: raw,
        run: PR.run ? { hp: PR.run.hp, maxHp: PR.run.maxHp, qi: PR.run.qi, yangtang: PR.run.yangtang, weapon: PR.run.weapon, practice: !!PR.run.practice } : null,
        skip: { visible: vis(sk), text: sk ? sk.textContent.trim() : '', rect: R(sk), compact: !!(sk && sk.classList.contains('compact')) },
        spot: { on: !!(spot && spot.classList.contains('on') && vis(spot)), rect: R(spot), pad: TUT.spotPad, custom: !!TUT.spotRect,
          target: TUT.spotTarget ? (TUT.spotTarget.id || TUT.spotTarget.className || '') : (TUT.spotRect ? 'union' : '') },
        bubble: { visible: vis(bub), text: txt ? txt.textContent : '', rect: R(bub), cls: bub ? bub.className : '', kind: (TUT.lastTip && TUT.lastTip.kind) || (bub && bub.classList.contains('note') ? 'note' : '') },
        hasTekFocus: !!(el('telegraph') && el('telegraph').classList.contains('tut-focus')),
        pauseQuit: el('btnPauseQuit') ? el('btnPauseQuit').textContent : ''
      };
    },
    /* v12.6.2: 첫 체험 튜토리얼 검수 훅 */
    tutorial: function () {
      var R = function (n) { if (!n) return null; var r = n.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
      var vis = function (n) { if (!n) return false; var cs = getComputedStyle(n); var r = n.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && Number(cs.opacity) > 0.05 && r.width > 0 && r.height > 0; };
      var spot = el('tutSpot'), bub = el('tutBubble'), txt = el('tutBubbleText'), sk = el('btnTutSkip');
      var raw = null;
      try { raw = rawStorage() ? rawStorage().getItem(BK.TUT.KEY) : null; } catch (e) { raw = null; }
      return {
        on: TUT.on, step: TUT.step, trials: TUT.trials, perkStepDone: TUT.perkStepDone,
        attackDone: TUT.attackDone, openKind: TUT.openKind, qiPending: TUT.qiPending,
        state: JSON.parse(JSON.stringify(TUT.state)), stored: raw,
        skip: { visible: vis(sk), text: sk ? sk.textContent.trim() : '', rect: R(sk), compact: !!(sk && sk.classList.contains('compact')) },
        spot: { on: !!(spot && spot.classList.contains('on') && vis(spot)), rect: R(spot), pad: TUT.spotPad, custom: !!TUT.spotRect,
          target: TUT.spotTarget ? (TUT.spotTarget.id || TUT.spotTarget.className || '') : (TUT.spotRect ? 'union' : '') },
        bubble: { visible: vis(bub), text: txt ? txt.textContent : '', rect: R(bub), cls: bub ? bub.className : '', kind: (TUT.lastTip && TUT.lastTip.kind) || (bub && bub.classList.contains('note') ? 'note' : '') },
        clashHintText: BK.TUT.TEXT.clash, hasTekFocus: !!(el('telegraph') && el('telegraph').classList.contains('tut-focus')),
        lastBubble: TUT.lastBubble ? Object.assign({}, TUT.lastBubble) : null
      };
    },
    settings: function () {
      var m = el('settingsModal'), sheet = el('settingsSheet');
      function box(id) { var n = el(id); if (!n) return null; var r = n.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; }
      return {
        open: settingsOpen(),
        version: el('setVersion') ? el('setVersion').textContent : '',
        titleVer: el('titleVerNum') ? el('titleVerNum').textContent : '',
        muted: Sfx.isMuted(),
        bgmPct: verPct(S.prefs.bgmVol), sfxPct: verPct(S.prefs.sfxVol),
        bgmGain: Bgm.state().base, sfxGain: Sfx.state ? Sfx.state().gain : null,
        ink: !!S.prefs.ink,
        soundSwitch: el('setSoundSwitch') ? el('setSoundSwitch').getAttribute('aria-checked') : '',
        inkSwitch: el('setInkSwitch') ? el('setInkSwitch').getAttribute('aria-checked') : '',
        storeState: el('setStoreState') ? el('setStoreState').dataset.state : '',
        storeText: el('setStoreState') ? el('setStoreState').textContent : '',
        summary: el('setSummary') ? el('setSummary').textContent : '',
        msg: el('setDataMsg') ? el('setDataMsg').textContent : '',
        codeBox: !!(el('setCodeBox') && !el('setCodeBox').hidden),
        code: el('setCodeArea') ? el('setCodeArea').value : '',
        restoreBox: !!(el('setRestoreBox') && !el('setRestoreBox').hidden),
        restorePreview: el('setRestorePreview') && !el('setRestorePreview').hidden ? el('setRestorePreview').textContent : '',
        applyShown: !!(el('btnRestoreApply') && !el('btnRestoreApply').hidden),
        resetConfirm: !!(el('setResetConfirm') && !el('setResetConfirm').hidden),
        scroll: sheet ? { top: sheet.scrollTop, h: sheet.scrollHeight, ch: sheet.clientHeight } : null,
        box: box('settingsSheet'),
        disabled: { copy: el('btnBackupCopy') ? el('btnBackupCopy').disabled : null, paste: el('btnBackupPaste') ? el('btnBackupPaste').disabled : null, reset: el('btnDataReset') ? el('btnDataReset').disabled : null }
      };
    },
    data: {
      available: function () { return storageAvailable(); },
      code: function () { return backupCode(); },
      summary: function () { return BK.saveSummary(S.save); },
      parse: function (t) { var r = BK.parseBackup(t); return r.ok ? { ok: true, summary: r.summary, savedAt: r.savedAt, prefs: r.prefs, weapon: r.save.weapon, hasRun: !!r.save.run, records: JSON.parse(JSON.stringify(r.save.records)) } : r; },
      open: function () { openSettings(); return settingsOpen(); },
      close: function () { closeSettings(true); return settingsOpen(); },
      fill: function (t) { showRestoreBox(t); return true; },
      check: function () { var r = checkRestore(); return r.ok ? { ok: true } : r; },
      restore: function () { return restoreBackup(); },
      reset: function () { return resetData(); },
      armReset: function () { armReset(); return SET.resetArmed; }
    },
    state: function () {
      return {
        bgm: Bgm.state(),
        screen: S.screen, selChapter: S.selChapter,
        save: {
          run: S.save.run ? JSON.parse(JSON.stringify(S.save.run)) : null,
          records: JSON.parse(JSON.stringify(S.save.records || {})),
          weapon: S.save.weapon || 'hwando'
        },
        combat: Combat.state ? Combat.state() : null,
        prefs: Object.assign({}, S.prefs),
        offers: S.offers.slice(),
        /* v5 */
        armoryOpen: !!(el('armoryModal') && el('armoryModal').classList.contains('on')),
        /* v13: 무장 5종 카드 스냅샷(무장 변경 모달) */
        armory: el('armoryList') ? Array.prototype.map.call(el('armoryList').querySelectorAll('.am-card'), function (c) {
          return { id: c.dataset.weapon, unlocked: c.dataset.unlocked === '1', equipped: c.classList.contains('equipped'), disabled: !!c.disabled,
            name: c.querySelector('.am-name') ? c.querySelector('.am-name').textContent.trim() : '', role: c.querySelector('.am-role') ? c.querySelector('.am-role').textContent : '',
            gear: c.querySelector('.am-gear') ? c.querySelector('.am-gear').textContent : '', chips: Array.prototype.map.call(c.querySelectorAll('.am-chips i'), function (i) { return i.textContent.replace(/\s+/g, ' ').trim(); }),
            unique: c.querySelector('.am-unique') ? c.querySelector('.am-unique').textContent.replace(/\s+/g, ' ').trim() : '',
            prog: c.querySelector('.am-prog') ? c.querySelector('.am-prog').textContent : '', state: c.querySelector('.am-cta') ? c.querySelector('.am-cta').textContent : '',
            artOk: !!(c.querySelector('.am-art') && c.querySelector('.am-art').complete && c.querySelector('.am-art').naturalWidth > 0), artW: c.querySelector('.am-art') ? c.querySelector('.am-art').naturalWidth : 0 };
        }) : [],
        titleWeapon: el('titleWeapon') ? { id: el('titleWeapon').dataset.weapon || '', name: el('titleWeaponName') ? el('titleWeaponName').textContent : '', role: el('titleWeaponRole') ? el('titleWeaponRole').textContent : '', artOk: !!(el('titleWeaponArt') && el('titleWeaponArt').complete && el('titleWeaponArt').naturalWidth > 0) } : null,
        mapArmoryName: el('mapArmoryName') ? el('mapArmoryName').textContent : '',
        titleRun: { mode: titleRunMode, label: el('runContinueInfo') ? el('runContinueInfo').textContent : '' },
        recTab: S.recTab,
        recOpen: { main: S.recOpen.main, codex: S.recOpen.codex },
        recFilter: S.recFilter || 0,
        perkPre: !!S.perkPre,
        cxOpen: Object.keys(S.cxOpen).filter(function (k) { return !!S.cxOpen[k]; }),
        unlocks: (S.lastUnlocks || []).slice(),
        /* v6: 챕터 목록·평정 여부 — 팔도 지도 검수용 */
        chapters: BK.CHAPTERS.map(function (c) {
          return { n: c.n, id: c.id, name: c.name, playable: !!c.playable, cleared: BK.chapterCleared(S.save.records, c.n) };
        }),
        /* v11: 보스 연전(두목 사냥) 풀·기록 */
        rushPool: BK.bossRushPool(S.save.records),
        rushBest: BK.bossRushBest(S.save.records),
        rushSub: el('btnBossRush') ? (el('btnBossRush').getAttribute('aria-label') || '') : '',
        rushNote: el('sheetRushNote') ? el('sheetRushNote').textContent : '',
        mapHead: { prog: el('mapProg') ? el('mapProg').textContent : '', title: el('sheetTitle') ? el('sheetTitle').textContent : '', state: el('sheetState') ? el('sheetState').textContent : '', play: el('btnMapPlay') ? el('btnMapPlay').textContent : '' },
        /* v12.5: 결과 화면 화력 리포트 스냅샷 */
        firepower: (function () {
          var box = el('resFirepower'), fs = S.lastFirepower || null;
          var rows = box ? Array.prototype.map.call(box.querySelectorAll('.rf-row'), function (n) {
            var bar = n.querySelector('.rf-track i');
            return { key: n.getAttribute('data-key'), label: n.querySelector('.rf-lb').textContent, pct: Number(n.getAttribute('data-pct')),
              val: n.querySelector('.rf-val').textContent, width: bar.style.width, fill: bar.style.background, zero: n.classList.contains('zero') };
          }) : [];
          return { shown: !!(box && !box.hidden && S.screen === 'result'), title: box && box.querySelector('.rf-head b') ? box.querySelector('.rf-head b').textContent : '',
            totalTxt: box && box.querySelector('.rf-head span b') ? box.querySelector('.rf-head span b').textContent : '', rows: rows,
            foot: box && box.querySelector('.rf-foot') ? box.querySelector('.rf-foot').innerText.replace(/\s+/g, ' ').trim() : '', report: fs,
            saveBtn: box && box.querySelector('#btnReportSave') ? box.querySelector('#btnReportSave').textContent : '',
            saveNote: box && box.querySelector('#reportSaveNote') ? box.querySelector('#reportSaveNote').textContent : '' };
        })(),
        /* v14.0: 화력 리포트 공유 카드 — 메타·마지막 저장 결과 */
        report: { meta: S.reportMeta ? JSON.parse(JSON.stringify(S.reportMeta)) : null, lastSave: S.lastReportSave ? JSON.parse(JSON.stringify(S.lastReportSave)) : null,
          endBtn: el('btnEndReport') ? el('btnEndReport').textContent : '' },
        /* v12.5: 비기 현황판 스냅샷 (특성 화면) */
        synergyBoard: (function () {
          var g = el('perkSynergy');
          if (!g) return null;
          return Array.prototype.map.call(g.querySelectorAll('.sy-cell'), function (n) {
            return { id: n.getAttribute('data-syn'), state: n.getAttribute('data-state'), badge: n.querySelector('.sy-badge').textContent, name: n.querySelector('.sy-name').textContent,
              reqs: Array.prototype.map.call(n.querySelectorAll('.sy-rk'), function (r) { return { text: r.textContent, cls: r.className }; }) };
          });
        })(),
        /* v12: 팔도 완결 엔딩 스냅샷 */
        ending: {
          unlocked: BK.endingUnlocked(S.save.records),
          summary: (function () { var s = BK.endingSummary(S.save.records); return { unlocked: s.unlocked, cleared: s.cleared, chapters: s.chapters, kills: s.kills, done: s.done, full: s.full, total: s.total, text: s.text, rows: s.rows }; })(),
          onScreen: !!(el('scr-ending') && el('scr-ending').classList.contains('active')),
          kicker: el('endKicker') ? el('endKicker').textContent : '',
          title: el('endTitle') ? el('endTitle').textContent : '',
          hanja: el('endHanja') ? el('endHanja').textContent : '',
          seal: el('endSeal') ? el('endSeal').textContent : '',
          lines: el('endLines') ? Array.prototype.map.call(el('endLines').children, function (p) { return p.textContent; }) : [],
          /* v13: 엔딩 복장 — 고려 무장 갑옷 */
          armor: el('endArmor') ? { shown: getComputedStyle(el('endArmor')).display !== 'none', kicker: el('endArmorKicker') ? el('endArmorKicker').textContent : '', title: el('endArmorTitle') ? el('endArmorTitle').textContent : '', caption: el('endArmorCaption') ? el('endArmorCaption').textContent : '', line: el('endArmorLine') ? el('endArmorLine').textContent : '', artOk: !!(el('endArmorArt') && el('endArmorArt').complete && el('endArmorArt').naturalWidth > 0) } : null,
          sum: el('endSum') ? el('endSum').textContent : '',
          boxes: el('endStats') ? Array.prototype.map.call(el('endStats').children, function (b) { return { k: b.getAttribute('data-k'), label: b.children[0].textContent, value: b.children[1].textContent }; }) : [],
          btns: el('endBtns') ? Array.prototype.map.call(el('endBtns').children, function (b) { return b.textContent; }) : [],
          note: el('endNote') ? el('endNote').textContent : '',
          count: (S.save.records && S.save.records.ending) || 0
        }
      };
    },
    posesLoaded: function () {
      var srcs = BK.allPoseSources();
      var missing = srcs.filter(function (s) { return !(POSE_CACHE[s] && POSE_CACHE[s].complete && POSE_CACHE[s].naturalWidth > 0); });
      return { total: srcs.length, loaded: srcs.length - missing.length, missing: missing };
    },
    forcePattern: function (id) { Combat.debugForcePattern(id); },
    /* v14.0: 화력 리포트 공유 카드 검수용 — 데이터·PNG(dataURL)·저장 트리거 */
    report: {
      data: function () { return JSON.parse(JSON.stringify(reportData())); },
      meta: function () { return S.reportMeta ? JSON.parse(JSON.stringify(S.reportMeta)) : null; },
      setMeta: function (m) { S.reportMeta = m || null; return S.reportMeta; },
      png: function () { return reportCardCanvas().toDataURL('image/png'); },
      save: function () { return saveReportCard(); },
      lastSave: function () { return S.lastReportSave ? JSON.parse(JSON.stringify(S.lastReportSave)) : null; },
      size: { w: REPORT_W, h: REPORT_H }
    },
    setQi: function (v) { Combat.debugSetQi(v); },
    counterPause: function (v) { Combat.debugCounterPause(v); },
    nextPerks: function (arr) { S.nextPerks = arr; },
    /* v3.1 레이아웃 검수용: 특성 화면에 지정한 3장을 띄워 미리보기 (저장 Run을 바꾸지 않음) */
    showPerkPreview: function (ids) {
      if (!S.save.run || S.save.run.stage > BK.STAGES_PER_CHAPTER) S.save.run = BK.newRun();
      S.offers = ids.slice(0, 3);
      renderPerks();
      show('perk');
    }
  };
})();

/* ==========================================================================
   척준경: 백인(白刃) — combat.js (v10)
   v13.2: 순수 균형 게이지 처형(100 → 0 감소형 · 일반 부하 2회 · 보스 4~5회) · 경직 창 반격 횟수 제한(무장 5종) ·
          적 정보창 균형 바 감소형 표시 + 수치 · 처형 일섬 창 부동심법 +1.0초 · 기존 스택형 UI·연출 삭제
   v10: 제5장 강원 — 배경(bg-gangwon.jpg · .ch-gangwon) · 협곡 앰비언트(canyon-ember) · 마태산 대치 컷(불씨) ·
        가드 파괴 강타(crush) 런타임: 예고 안 '가드 파괴 강타' 칩(#tgCrush) · 막기 홀드→가드 붕괴+기 손실+긴 경직 ·
        간발 회피→큰 반격 창+균형 보상 · 파강→균형 +60·기 +35·경직 2600ms ·
        2.5D 3층 패럴랙스(원경 .bg·중경 .stage-col·전경 #fgFx · 스와이프 방향·타격 반동 + 미세 호흡 카메라) ·
        챕터별 동적 림라이트/접지 그림자(LIGHT) · 일섬·파진/처형 일섬/파강 암전 공간 베기(SPACE_CUT: .space-dim + .space-fx + 카메라 펀치)
   v9: 제4장 경상 — 배경(bg-gyeongsang.jpg · .ch-gyeongsang) · 해안 바람 앰비언트(coast-breeze) · 도무진 대치 컷(마른 풍씨) ·
       4연타 맹공(연속 쳐내기 리듬) 런타임: 예고 안 '4연타 맹공' 칩(#tgRush · 4점 진행) · 1~3타 쳐내기 → 경직 없이 다음 타(gap 연속) ·
       4타 모두 쳐내면 '4연타 맹공 돌파!' (기 +10 · 균형 +12 · 경직/처형 찬스) · 한 타라도 놓치면 맹공 중단 ·
       피드백 팝업 레인(fbPopup — 헤드라인 영역 아래 빈 레인에만 쌓음) · 상태 배지(등패) 위치를 예고 헤드라인 앵커로 통일
   v7: 제3장 전라 — 배경(bg-jeolla.jpg · .ch-jeolla) · 새벽 해무 앰비언트(dawn-mist) · 장칠복 대치 컷 안개/물보라 ·
       등패 방어(shield) → 기습 반격(riposte) 런타임(달수·장칠복 · 방패 베기 deflect + 균형 15 · 기다리면 기습 반격 예고) ·
       일섬·파진으로 등패 뚫기(+20%) · 처형 일섬으로 등패 뚫기 · SFX v5 6종 base64 인라인 Data URI 디코드(XHR 0) + <audio> 엘리먼트 폴백
   v6.4: 일섬·파진 · 처형 일섬 전용 SFX 타이밍/피치 — tryHissatsu()·tryExecution() 진입 즉시 ult 재생(합성 북 drum 제거 ·
         충돌 시점 applyHissatsu()·applyExecution() 중복 재생 0) · 처형 일섬 sfxV5ForClang('execution') → ult 0.82 ·
         ult 강조 게인 1.20× (startSample boost · 마스터 0.30 위 클리핑 0)
   v6.2: 2.5D 부드러운 액션 물리(호흡 숨결·예비 숙임→돌진→팔로우스루→복귀·수묵 스미어 잔상·타격 반동 +
         미세 카메라 줌 펀치 1.03~1.05×·2연쇄+ 기운 응축/외곽 집중선) · 살아 있는 사극 배경(#bgFx 캔버스 ·
         제1장 밤 산채 연기·빗줄기·물방울·횃불 / 제2장 해질녘 주막 낙엽·노을 먼지·호롱불·바람) ·
         전투 마무리 '납도(納刀)' 컷(0.95초 · 치익- 합성 톤 · 탭/키 스킵) · prefers-reduced-motion 존중
   v6: 제2장 충청 (삼남 대로 주막 거리) — run.chapter 별 적·배경(bg-chungcheong.jpg)·배너·BGM ·
       엇박자 페이크(예고 바 0.82 고정 멈칫 → tail 후 실제 타격 · telegraphProgress/inFeintHold · .feint 연출·"엇박!" 팝업) ·
       백창호 2.2초 대치 컷(bgm-boss) · 제2장 19포즈 스프라이트 스왑
   v5.1: 최종 확정 SFX v5 6종(실제 녹음 · audio/sfx-*.mp3) WebAudio AudioBuffer 디코드 재생 · 마스터 게인 0.30(덕킹 0.15·음소거 0) ·
         로드 실패 시 기존 합성 폴백 · 발도(draw/sheen) · 무기별 쳐내기(clang) · 일섬·파진(hissatsu) · 파강(pakang) 녹음 대체
   v5: 명검 고유 초식(발도 일격 · 연환쌍참 · 중검압도) · 비기(秘技) 발동 팝업 `秘技! 이름` ·
       흑선일섬 방어 무시 창(반격 창 종료 후 0.45초) · 부동심법 → 처형 일섬 창 +1.0초 · 무영보법 간발 회피 기 +12 ·
       쌍단도 연격 간격 255ms · 마지막 베기/비기 스냅샷(lastSlash · lastSynergy)
   v4.2: PC 마우스 드래그 스와이프 인식 전면 개선 — 마우스 18px/터치 24px 임계, ±55° 관대 쳐내기 매칭,
   홀드 중 드래그 → 즉시 스와이프 전환, 150ms 선행 입력 버퍼, 실시간 드래그 궤적(#dragFx 캔버스), 원인 피드백,
   setPointerCapture + window 전역 포인터 안전망, dragstart/선택 방지
   결투 런타임: 예고 → 쳐내기/회피/막기 판정, 경직 콤보, 일섬·파진, 캔버스 수묵 FX,
   일체형 모션 포즈 스왑(방향별 parry-high/low·slash-high/low·attack-high/low),
   4분면 통합 조작(v4.2: 스와이프 마우스 ≥18px·터치 ≥24px · 홀드 ≥190ms 막기 · 짧은 탭 해제 회피) + 키보드 호환,
   쳐내기 연쇄·연격 마일스톤·간발 회피 반격 창, WebAudio 합성
   v3.1: 포즈별 몸통 앵커(--axt) 보정으로 적은 스테이지 가로 50%, 주인공은 좌하단 36%(PC 38%) 우향 3/4 오버더숄더
   ========================================================================== */
(function () {
  'use strict';
  var BK = window.BK;
  var el = function (id) { return document.getElementById(id); };

  /* ---------------------------------------------------------------------
     WebAudio 사운드 — v5.1: 최종 확정 SFX v5 6종(audio/sfx-*.mp3 · 실제 녹음 무료 폴리)을
     AudioBuffer 로 디코드해 재생한다. 로드 실패·미지원 기기에서는 기존 합성음(무기별 WEAPON_AUDIO)으로 조용히 폴백.
     · 마스터 게인: 기본 0.30(BGM BASE_GAIN 과 동일 스케일) · 일시정지 덕킹 0.15(BGM DUCK_GAIN) · 음소거 0
     · 첫 사용자 제스처에서 AudioContext 언락(unlock) · 디코드는 OfflineAudioContext 로 부팅 시 선행(제스처 불필요)
     · 정상 로드 시 매핑된 6종 이벤트는 녹음 SFX 로 완전히 대체(기존 합성 삐-/징/꽹과리 소리와 겹쳐 울리지 않음)
     --------------------------------------------------------------------- */
  var Sfx = (function () {
    var ctx = null, master = null, decCtx = null;
    var muted = false, ducked = false;
    var userVol = 1;   /* v12.6: 설정 창 효과음 볼륨 0~1 (기본 1 = 기존 0.30 그대로) */
    var GAIN_BASE = 0.30, GAIN_DUCK = 0.15;   /* ui.js Bgm BASE_GAIN · DUCK_GAIN 과 동일 스케일 */
    function AC() { return window.AudioContext || window.webkitAudioContext || null; }
    function OAC() { return window.OfflineAudioContext || window.webkitOfflineAudioContext || null; }

    /* v5.1: SFX v5 6종 정의 — BK.SFX_V5 (logic.js) 가 단일 원천
       v8: 무기별 전용 SFX 7종(BK.SFX_V8) 합류 — 총 13종 · 전부 sfx-data.js 인라인 Data URI */
    var DEF = {};
    [BK && BK.SFX_V5, BK && BK.SFX_V8].forEach(function (m) { if (m) Object.keys(m).forEach(function (k) { DEF[k] = m[k]; }); });
    var KEYS = ((BK && BK.SFX_V5_KEYS) ? BK.SFX_V5_KEYS.slice() : []).concat((BK && BK.SFX_V8_KEYS) ? BK.SFX_V8_KEYS.slice() : []);
    if (!KEYS.length) KEYS = Object.keys(DEF);
    var SRC = {};
    KEYS.forEach(function (k) { SRC[k] = DEF[k] ? DEF[k].src : ''; });
    /* v7: 인라인 base64 Data URI (sfx-data.js) 우선 사용 → XHR 0 · Pickle WebView 상대경로 차단 면역.
       decodeAudioData 마저 실패하는 환경에서는 <audio src=data:...> 엘리먼트 풀로 폴백 (어떤 경우에도 녹음 v5 재생). */
    var INLINE = (window.BK_SFX_DATA) || {};
    var origin = {};        /* key -> 'inline' | 'xhr' */
    var xhrUsed = 0;        /* v7: 실제로 보낸 XMLHttpRequest 수 (인라인 모드에선 0) */
    var elPlays = 0;        /* v7: <audio> 엘리먼트 폴백으로 재생한 횟수 */
    var audioPool = {};     /* key -> HTMLAudioElement (data URI) */
    var status = {};        /* idle | loading | ready | el | failed */
    var buffers = {};       /* key -> AudioBuffer */
    var bytes = {};         /* key -> byteLength */
    var pendingRaw = {};    /* key -> ArrayBuffer (OfflineAudioContext 미지원 시 첫 제스처 후 디코드) */
    var pending = {};       /* key -> { rate, meta, at } — 디코드 완료 전 요청 1건 대기 */
    var active = [];        /* 현재 재생 중인 녹음 보이스 */
    var log = [];           /* 최근 재생 기록 (최대 80) */
    var sampleCounts = {}, synthCounts = {};
    var lastPlay = null, loadStarted = false;
    KEYS.forEach(function (k) { status[k] = 'idle'; });

    function nowMs() { return (window.performance && window.performance.now) ? window.performance.now() : Date.now(); }
    function bump(map, k) { map[k] = (map[k] || 0) + 1; }
    function record(entry) {
      entry.at = Math.round(nowMs());
      log.push(entry);
      if (log.length > 80) log.shift();
      if (entry.via === 'sample') { lastPlay = entry; bump(sampleCounts, entry.key); }
      else if (entry.via === 'synth') { bump(synthCounts, entry.fn || 'synth'); }
      return entry;
    }

    /* ---------- v5.1 녹음 SFX 로드 · AudioBuffer 디코드 (v7: 인라인 Data URI 우선) ---------- */
    function dataUriToArrayBuffer(uri) {
      try {
        var i = uri.indexOf(',');
        if (i < 0) return null;
        var bin = window.atob(uri.slice(i + 1));
        var len = bin.length, u8 = new Uint8Array(len);
        for (var j = 0; j < len; j++) u8[j] = bin.charCodeAt(j);
        return u8.buffer;
      } catch (e) { return null; }
    }
    function getAudioEl(key) {
      if (audioPool[key]) return audioPool[key];
      var uri = INLINE[key];
      if (!uri || typeof window.Audio !== 'function') return null;
      try {
        var a = new window.Audio(uri);
        a.preload = 'auto';
        try { a.setAttribute('playsinline', ''); } catch (e1) {}
        try { a.load(); } catch (e2) {}
        audioPool[key] = a; return a;
      } catch (e3) { return null; }
    }
    function audioElVolume(boost) {
      return Math.max(0, Math.min(1, targetGain() * (boost > 0 ? boost : 1)));
    }
    function syncAudioEls() {
      for (var k in audioPool) {
        if (!Object.prototype.hasOwnProperty.call(audioPool, k)) continue;
        try {
          if (muted) audioPool[k].pause();
          else audioPool[k].volume = audioElVolume(1);
        } catch (e) {}
      }
    }
    function playViaAudioEl(key, rate, meta) {
      if (!INLINE[key]) return false;
      var a = getAudioEl(key); if (!a) return false;
      try {
        var boost = (meta && meta.boost && meta.boost > 0) ? Number(meta.boost) : 1;
        if (!a.paused) { try { a.pause(); } catch (e0) {} }
        try { a.currentTime = 0; } catch (e1) {}
        try { a.playbackRate = rate || 1; } catch (e2) {}
        try { a.volume = audioElVolume(boost); } catch (e3) {}
        var p = a.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
        elPlays++;
        record({ via: 'sample', key: key, src: SRC[key], rate: rate || 1, boost: boost, fn: (meta && meta.fn) || '', kind: (meta && meta.kind) || '',
          enemyId: (meta && meta.enemyId) || '', profile: (meta && meta.profile) || '', weapon: (meta && meta.weapon) || '', queueMs: 0, viaEl: true, origin: origin[key] || 'inline' });
        return true;
      } catch (e) { return false; }
    }
    function fail(key) {
      if (status[key] === 'ready') return;
      delete pending[key];
      delete pendingRaw[key];
      /* v7: 디코드 실패해도 인라인 Data URI 가 있으면 <audio> 엘리먼트로 재생 가능 상태('el') */
      if (INLINE[key] && typeof window.Audio === 'function') {
        status[key] = 'el';
        var a = getAudioEl(key);
        if (a) { try { a.preload = 'auto'; a.load(); } catch (e) {} }
        return;
      }
      status[key] = 'failed';
    }
    function onBuffer(key, buf) {
      if (!buf || status[key] === 'ready') return;
      buffers[key] = buf; status[key] = 'ready';
      var p = pending[key]; delete pending[key];
      if (p && (nowMs() - p.at) < 2500 && !muted) {
        var c = ensure();
        if (c) {
          var m = {};
          for (var k in p.meta) if (Object.prototype.hasOwnProperty.call(p.meta, k)) m[k] = p.meta[k];
          m.queueMs = Math.round(nowMs() - p.at);
          startSample(c, key, p.rate, m);
        }
      }
    }
    function decodeData(key, data) {
      var dc = decCtx;
      if (!dc) {
        var O = OAC();
        if (O) { try { decCtx = dc = new O(1, 1, 44100); } catch (e) {} }
      }
      if (!dc) { pendingRaw[key] = data; return; }   /* OAC 미지원: 첫 제스처로 ctx 가 만들어질 때 디코드 */
      var settled = false;
      function ok(buf) { if (settled) return; settled = true; onBuffer(key, buf); }
      function bad() { if (settled) return; settled = true; fail(key); }
      try {
        var p = dc.decodeAudioData(data, ok, bad);
        if (p && typeof p.then === 'function') p.then(ok, bad);
      } catch (e) { bad(); }
    }
    function flushPendingRaw() {
      for (var k in pendingRaw) {
        if (!Object.prototype.hasOwnProperty.call(pendingRaw, k)) continue;
        var d = pendingRaw[k]; delete pendingRaw[k];
        if (!decCtx) decCtx = ctx;
        if (decCtx) decodeData(k, d);
      }
    }
    function loadOne(key) {
      if (status[key] !== 'idle') return;
      status[key] = 'loading';
      try {
        /* v7: 인라인 base64 Data URI 최우선 — XHR 을 아예 쓰지 않는다 */
        var inl = INLINE[key];
        if (inl && inl.indexOf('data:') === 0) {
          var ab = dataUriToArrayBuffer(inl);
          if (!ab || ab.byteLength <= 0) { fail(key); return; }
          bytes[key] = ab.byteLength;
          origin[key] = 'inline';
          decodeData(key, ab);
          return;
        }
        /* 인라인 데이터가 없을 때만 기존 파일 XHR (호환) */
        var X = window.XMLHttpRequest;
        if (!X || !SRC[key]) { fail(key); return; }
        xhrUsed++;
        origin[key] = 'xhr';
        var x = new X();
        x.open('GET', SRC[key], true);
        x.responseType = 'arraybuffer';
        x.onload = function () {
          var ab2 = x.response;
          if (!ab2 || ab2.byteLength <= 0 || (x.status !== 200 && x.status !== 0)) { fail(key); return; }
          bytes[key] = ab2.byteLength;
          decodeData(key, ab2);
        };
        x.onerror = function () { fail(key); };
        x.onabort = function () { fail(key); };
        x.ontimeout = function () { fail(key); };
        x.send();
      } catch (e) { fail(key); }
    }
    function loadAll() {
      if (loadStarted) return;
      loadStarted = true;
      KEYS.forEach(loadOne);
    }

    /* ---------- 마스터 게인 (음소거 0 · 덕킹 0.15 · 기본 0.30 · v12.6 효과음 볼륨 배수) ---------- */
    function targetGain() { return muted ? 0 : (ducked ? GAIN_DUCK : GAIN_BASE) * userVol; }
    function applyGain() {
      var t = targetGain();
      if (master && ctx) {
        try { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(t, ctx.currentTime); }
        catch (e) { try { master.gain.value = t; } catch (e2) {} }
      }
      return t;
    }
    function out(c) { return master || c.destination; }
    function ensure() {
      if (muted) return null;
      var C = AC(); if (!C) return null;
      if (!ctx) {
        try { ctx = new C(); } catch (e) { return null; }
        try { master = ctx.createGain(); master.connect(ctx.destination); } catch (e2) { master = null; }
      }
      if (master) { try { master.gain.value = targetGain(); } catch (e3) {} }
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e4) {} }
      flushPendingRaw();
      return ctx;
    }
    function stopActive() {
      for (var i = active.length - 1; i >= 0; i--) {
        try { active[i].src.stop(0); } catch (e) {}
      }
      active.length = 0;
    }

    /* ---------- 합성 폴백 도우미 (기존 v4 합성 그대로 · 출력만 마스터 게인 경유) ---------- */
    function noiseBuf(c) {
      if (c._bkNoise) return c._bkNoise;
      var len = Math.floor(c.sampleRate * 0.7);
      var b = c.createBuffer(1, len, c.sampleRate);
      var d = b.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      c._bkNoise = b; return b;
    }
    function noise(c, t0, dur, type, freq, q, gain, sweepTo) {
      try {
        var src = c.createBufferSource(); src.buffer = noiseBuf(c);
        var f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = q || 1;
        if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
        var g = c.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + Math.min(0.02, dur * 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(f); f.connect(g); g.connect(out(c));
        src.start(t0); src.stop(t0 + dur + 0.03);
      } catch (e) {}
    }
    function tone(c, t0, type, f0, f1, dur, gain) {
      try {
        var o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t0);
        if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
        var g = c.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(out(c));
        o.start(t0); o.stop(t0 + dur + 0.03);
      } catch (e) {}
    }

    /* ---------- v5.1 녹음 SFX 재생 ---------- */
    function startSample(c, key, rate, meta) {
      var buf = buffers[key]; if (!buf) return false;
      rate = rate || 1; meta = meta || {};
      var boost = (meta.boost && meta.boost > 0) ? Number(meta.boost) : 1;   /* v6.4: 강조 게인 배수(기본 1.00) */
      try {
        var src = c.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = rate;
        var g = c.createGain(); g.gain.value = boost;   /* v6.4: 마스터(0.30) 앞에서 일섬·처형 ult 만 1.20× 강조 */
        src.connect(g); g.connect(master || c.destination);
        var v = { key: key, rate: rate, src: src, gain: g, boost: boost, dur: +(buf.duration / rate).toFixed(3) };
        active.push(v);
        src.onended = function () {
          for (var i = active.length - 1; i >= 0; i--) if (active[i] === v) active.splice(i, 1);
          try { src.disconnect(); g.disconnect(); } catch (e) {}
        };
        src.start(0);
        record({ via: 'sample', key: key, src: SRC[key], rate: rate, boost: boost, fn: meta.fn || '', kind: meta.kind || '',
          enemyId: meta.enemyId || '', profile: meta.profile || '', weapon: meta.weapon || '', queueMs: meta.queueMs || 0, origin: origin[key] || '' });
        return true;
      } catch (e) { return false; }
    }
    function playSample(key, rate, meta) {
      rate = rate || 1; meta = meta || {};
      if (!DEF[key]) return false;
      var base = { key: key, src: SRC[key], rate: rate, boost: (meta.boost && meta.boost > 0) ? Number(meta.boost) : 1, fn: meta.fn || '', kind: meta.kind || '', enemyId: meta.enemyId || '', weapon: meta.weapon || '' };
      if (muted) { record(Object.assign({ via: 'muted' }, base)); return true; }
      if (status[key] === 'ready' && buffers[key]) {
        var c = ensure(); if (!c) return false;
        var m = {}; for (var q in meta) if (Object.prototype.hasOwnProperty.call(meta, q)) m[q] = meta[q];
        m.profile = meta.profile || '';
        if (startSample(c, key, rate, m)) return true;
        /* WebAudio 재생 실패 시 <audio> 엘리먼트 폴백 */
        if (playViaAudioEl(key, rate, meta)) return true;
        record(Object.assign({ via: 'synth' }, base));
        return false;
      }
      /* v7: decodeAudioData 미지원/실패 → <audio src=data:...> 엘리먼트로 녹음 그대로 재생 */
      if (status[key] === 'el') {
        if (playViaAudioEl(key, rate, meta)) return true;
        record(Object.assign({ via: 'synth' }, base));
        return false;
      }
      if (status[key] === 'loading' || status[key] === 'idle') {
        loadAll();
        if (!pending[key]) pending[key] = { rate: rate, meta: meta, at: nowMs() };
        record(Object.assign({ via: 'queued' }, base));
        return true;
      }
      record(Object.assign({ via: 'synth' }, base));
      return false;
    }

    var api = {
      isMuted: function () { return muted; },
      setMuted: function (v) {
        muted = !!v;
        applyGain();
        if (muted) { stopActive(); syncAudioEls(); }   /* 음소거 즉시 마스터 게인 0 + 재생 중 녹음 정지 */
      },
      setDucked: function (v) { ducked = !!v; applyGain(); syncAudioEls(); },   /* v5.1: 일시정지 시 BGM(0.15)과 함께 덕킹 */
      isDucked: function () { return ducked; },
      /* v12.6: 설정 창 효과음 볼륨 — 마스터 게인에 배수로 곱한다(재생 중인 소리에도 즉시 반영) */
      setVolume: function (v) {
        var n = Number(v);
        userVol = isFinite(n) ? Math.min(1, Math.max(0, n)) : 1;
        applyGain(); syncAudioEls();
        return userVol;
      },
      volume: function () { return userVol; },
      unlock: function () { ensure(); loadAll(); },
      /* v4: 무기별 쳐내기 타격음 — BK.WEAPON_AUDIO 프로파일(몽둥이·단도·죽창·환도·대도·보스) */
      last: { enemyId: '', profile: 'default', lvl: 0, kind: 'clang', key: '', rate: 0, via: '' },
      lastClang: function () { return api.last; },
      clang: function (lvl, enemyId, kind, weaponId) {
        var prof = BK.weaponAudioFor(enemyId);
        if (!prof || !prof.body) {
          prof = { id: 'default', body: { type: 'sine', f0: 420, f1: 170, dur: 0.16, gain: 0.2 },
            noises: [{ dur: 0.10, type: 'bandpass', freq: 3200, sweepTo: 2300, q: 1.6, gain: 0.5, delay: 0 },
                     { dur: 0.34, type: 'highpass', freq: 5200, q: 0.8, gain: 0.09, delay: 0.012 }],
            tones: [{ type: 'triangle', f0: 1860, f1: 1830, dur: 0.42, gain: 0.15, delay: 0 },
                    { type: 'triangle', f0: 2790, f1: 2750, dur: 0.37, gain: 0.13, delay: 0 },
                    { type: 'triangle', f0: 3720, f1: 3660, dur: 0.32, gain: 0.11, delay: 0 },
                    { type: 'triangle', f0: 5230, f1: 5150, dur: 0.27, gain: 0.09, delay: 0 },
                    { type: 'triangle', f0: 6890, f1: 6780, dur: 0.22, gain: 0.07, delay: 0 }] };
        }
        var kd = kind || 'clang';
        api.last = { enemyId: enemyId || '', profile: prof.id, lvl: lvl || 0, kind: kd, weapon: weaponId || 'hwando', key: '', rate: 0, via: '' };
        /* v5.1: 최종 확정 녹음 SFX — pakang→파강 · hissatsu→일섬·파진 · 그 외 무기별 쳐내기
           v6.4: execution→처형 일섬(ult 0.82) · hissatsu·execution 은 강조 게인 1.20× */
        var map = BK.sfxClangForWeapon ? BK.sfxClangForWeapon(kd, enemyId, weaponId) : (BK.sfxV5ForClang ? BK.sfxV5ForClang(kd, enemyId) : null);
        if (map) {
          var boost = BK.sfxV5BoostFor ? BK.sfxV5BoostFor(kd) : 1;
          var played = playSample(map.key, map.rate, { fn: 'clang', kind: kd, enemyId: enemyId || '', profile: prof.id, boost: boost, weapon: weaponId || 'hwando' });
          api.last.key = map.key; api.last.rate = map.rate; api.last.via = played ? (muted ? 'muted' : 'v5') : 'synth';
          if (played) return true;   /* 정상 로드: 기존 합성 타격음(징·쇠울림)을 울리지 않는다 */
        }
        /* 폴백: 기존 WebAudio 합성 (무기별 프로파일) */
        var c = ensure(); if (!c) return false;
        bump(synthCounts, 'clang');
        var t = c.currentTime;
        var k = 1 + 0.14 * (lvl || 0);
        var b = prof.body;
        tone(c, t, b.type || 'sine', b.f0 * k, b.f1 * k, b.dur, b.gain);
        (prof.noises || []).forEach(function (n) {
          noise(c, t + (n.delay || 0), n.dur, n.type, n.freq * k, n.q, n.gain, n.sweepTo ? n.sweepTo * k : 0);
        });
        (prof.tones || []).forEach(function (o) {
          tone(c, t + (o.delay || 0), o.type || 'triangle', o.f0 * k, o.f1 * k, o.dur, o.gain);
        });
        return false;
      },
      /* v4 보스 대치 컷 sheen → v5.1 발도 녹음(draw) · v11.5: boost 인자로 대치 컷 칼날 울림 1.15× 강조 */
      sheen: function (weaponId, boost) {
        var dm = BK.sfxDrawFor ? BK.sfxDrawFor(weaponId) : BK.sfxV5Draw;
        var sb = (boost && boost > 0) ? Number(boost) : 1;
        if (dm && playSample(dm.key, dm.rate, { fn: 'sheen', kind: 'sheen', weapon: weaponId || 'hwando', boost: sb })) return true;
        var c = ensure(); if (!c) return false; var t = c.currentTime;
        bump(synthCounts, 'sheen');
        noise(c, t, 0.22, 'highpass', 3800, 1.0, 0.22, 7400);
        tone(c, t + 0.02, 'triangle', 3300, 2980, 0.3, 0.1);
        tone(c, t, 'sine', 96, 54, 0.1, 0.26);
        return true;
      },
      /* 턱! 막기 */
      block: function () {
        var c = ensure(); if (!c) return; var t = c.currentTime;
        bump(synthCounts, 'block');
        noise(c, t, 0.08, 'lowpass', 900, 1.2, 0.45);
        tone(c, t, 'sine', 190, 70, 0.14, 0.4);
        noise(c, t, 0.05, 'bandpass', 2400, 1.4, 0.16);
      },
      /* 쉭- 칼바람 */
      whoosh: function (short) {
        var c = ensure(); if (!c) return; var t = c.currentTime; var d = short ? 0.16 : 0.26;
        bump(synthCounts, 'whoosh');
        noise(c, t, d, 'bandpass', 700, 0.9, 0.26, 2100);
      },
      slash: function (weaponId) {
        /* v8: 무기별 실제 녹음 베기 우선 재생(환도 h_slash · 쌍단도 s_slash · 예도 y_slash) — 합성 폴백은 로드 실패 시에만 */
        var sm = BK.sfxSlashFor ? BK.sfxSlashFor(weaponId) : null;
        if (sm && playSample(sm.key, sm.rate, { fn: 'slash', kind: 'slash', weapon: weaponId || 'hwando' })) return true;
        var c = ensure(); if (!c) return; var t = c.currentTime;
        bump(synthCounts, 'slash');
        noise(c, t, 0.16, 'bandpass', 2600, 1.1, 0.32, 900);
        tone(c, t, 'sawtooth', 520, 160, 0.07, 0.09);
      },
      drum: function () {
        var c = ensure(); if (!c) return; var t = c.currentTime;
        bump(synthCounts, 'drum');
        tone(c, t, 'sine', 120, 46, 0.42, 0.8);
        noise(c, t, 0.12, 'lowpass', 420, 0.8, 0.38);
        tone(c, t + 0.2, 'sine', 98, 44, 0.34, 0.36);
      },
      hit: function () {
        var c = ensure(); if (!c) return; var t = c.currentTime;
        bump(synthCounts, 'hit');
        noise(c, t, 0.16, 'lowpass', 700, 1.0, 0.55);
        tone(c, t, 'sine', 140, 58, 0.2, 0.46);
      },
      /* v5.1 발도 녹음(draw) — 스테이지 시작 인트로 */
      draw: function (weaponId) {
        var dm = BK.sfxDrawFor ? BK.sfxDrawFor(weaponId) : BK.sfxV5Draw;
        if (dm && playSample(dm.key, dm.rate, { fn: 'draw', kind: 'draw', weapon: weaponId || 'hwando' })) return true;
        var c = ensure(); if (!c) return false; var t = c.currentTime;
        bump(synthCounts, 'draw');
        noise(c, t, 0.24, 'highpass', 3400, 1.0, 0.2, 7000);
        tone(c, t + 0.05, 'triangle', 3100, 2900, 0.34, 0.1);
        return true;
      },
      /* v6.2 납도(納刀) — 검을 검집에 꽂는 '치익-' 톤 (합성 · 무음 안전 · 앞으로 스윕 → 쇠핑 → 딸깍) */
      sheath: function () {
        if (muted) { record({ via: 'muted', key: '', fn: 'sheath', kind: 'sheath' }); return true; }
        var c = ensure(); if (!c) return false; var t = c.currentTime;
        bump(synthCounts, 'sheath');
        noise(c, t, 0.24, 'bandpass', 3600, 1.3, 0.2, 1150);        /* 치이익- 칼날이 검집을 스치며 들어가는 소리 */
        tone(c, t + 0.16, 'triangle', 2380, 2240, 0.22, 0.055);     /* 가볍게 맺히는 쇠핑 */
        noise(c, t + 0.16, 0.05, 'highpass', 5200, 1.0, 0.08);     /* 딸깍 — 검집 입구에 물리는 소리 */
        return true;
      },
      tap: function () {
        var c = ensure(); if (!c) return; var t = c.currentTime;
        bump(synthCounts, 'tap');
        noise(c, t, 0.04, 'bandpass', 1500, 2.0, 0.16);
        tone(c, t, 'sine', 320, 240, 0.06, 0.12);
      },
      heal: function () {
        var c = ensure(); if (!c) return; var t = c.currentTime;
        bump(synthCounts, 'heal');
        tone(c, t, 'sine', 392, 523, 0.22, 0.12);
        tone(c, t + 0.1, 'sine', 523, 659, 0.26, 0.1);
      },
      /* v5.1 테스트·검수용 읽기 전용 스냅샷 */
      state: function () {
        var st = {}, dur = {}, dec = 0, failKeys = [], loadKeys = [], elKeys = [];
        for (var i = 0; i < KEYS.length; i++) {
          var k = KEYS[i];
          st[k] = status[k];
          if (status[k] === 'ready') { dec++; dur[k] = +buffers[k].duration.toFixed(3); }
          else dur[k] = 0;
          if (status[k] === 'failed') failKeys.push(k);
          if (status[k] === 'loading') loadKeys.push(k);
          if (status[k] === 'el') elKeys.push(k);
        }
        var mg = null;
        if (master && ctx) { try { mg = +master.gain.value.toFixed(4); } catch (e) {} }
        return {
          muted: muted, ducked: ducked, baseGain: GAIN_BASE, duckGain: GAIN_DUCK, userVol: userVol,
          gain: targetGain(), masterGain: mg, contextState: ctx ? ctx.state : 'none',
          total: KEYS.length, decodedCount: dec, failedCount: failKeys.length, failed: failKeys, loading: loadKeys, elCount: elKeys.length, elKeys: elKeys,
          src: SRC, status: st, durations: dur, bytes: bytes,
          /* v7: 인라인 Data URI 전환 검수 필드 */
          inlineCount: KEYS.filter(function (kk) { return !!INLINE[kk]; }).length, origin: origin, xhrUsed: xhrUsed, elPlays: elPlays, sfxDataMeta: window.BK_SFX_DATA_META || null,
          v5Total: (BK && BK.SFX_V5_KEYS ? BK.SFX_V5_KEYS.length : 0), v8Total: (BK && BK.SFX_V8_KEYS ? BK.SFX_V8_KEYS.length : 0),
          active: active.map(function (v) { return { key: v.key, rate: v.rate, dur: v.dur, boost: v.boost || 1 }; }),
          last: lastPlay, lastClang: api.last,
          sampleCounts: sampleCounts, synthCounts: synthCounts,
          log: log.slice(-40)
        };
      },
      clearLog: function () { log.length = 0; }
    };
    /* 부팅 시 6종 녹음 로드·디코드 시작 (제스처 불필요 · 실패는 조용히 합성 폴백) */
    try { loadAll(); } catch (e) {}
    return api;
  })();
  window.BKAudio = Sfx;

  /* ---------------------------------------------------------------------
     DOM
     --------------------------------------------------------------------- */
  var D = {
    battle: el('scr-battle'),
    arena: el('arena'), stageCol: el('stageCol'),
    enemyWrap: el('enemyWrap'), enemyBody: el('enemyBody'), enemyImg: el('enemyImg'),
    /* v11.1: 포즈 스택 풀 레이어(.enemy-pose-layer)의 부모 — #enemyImg 의 부모(.enemy-breath) */
    enemyBreath: el('enemyImg') ? el('enemyImg').parentNode : null,
    heroWrap: el('heroWrap'), heroImg: el('heroImg'),
    fx: el('fx'), dmgLayer: el('dmgLayer'), telegraph: el('telegraph'), tgArrow: el('tgArrow'), tgLabel: el('tgLabel'),
    tgHeavy: el('tgHeavy'), tgBar: el('tgBar'), stagInd: el('stagInd'), stagBar: el('stagBar'),
    counterInd: el('counterInd'), counterBar: el('counterBar'), quadGuide: el('quadGuide'),
    heavyEdge: el('heavyEdge'), hitFlash: el('hitFlash'), hissatsuFx: el('hissatsuFx'), stageBanner: el('stageBanner'),
    hpFill: el('hpFill'), hpBar: el('hpBar'), hpText: el('hpText'), guardFill: el('guardFill'), guardBar: el('guardBar'),
    ehpFill: el('ehpFill'), ehpText: el('ehpText'), enemyName: el('enemyName'), enemyWeapon: el('enemyWeapon'),
    hudChap: el('hudChap'), hudStep: el('hudStep'),
    comboBadge: el('comboBadge'), chainBadge: el('chainBadge'), ytCount: el('ytCount'), battleHint: el('battleHint'),
    battleGuide: el('battleGuide'),
    btnYangtang: el('btnYangtang'), btnHissatsu: el('btnHissatsu'), pauseOverlay: el('pauseOverlay'),
    /* v13.2: 일섬 버튼 기 게이지 · 적 머리 위 정보창 · 내 밑 체력 */
    hissatsuFill: el('hissatsuFill'), hissatsuIc: el('hissatsuIc'), hissatsuLb: el('hissatsuLb'),
    enemyCard: el('enemyCard'), heroVitals: el('heroVitals'),
    /* v4 */
    postureFill: el('postureFill'), postureBar: el('postureBar'), postureLb: el('postureLb'), postureVal: el('postureVal'),
    execInd: el('execInd'), execBar: el('execBar'), btnExec: el('btnExec'), execFx: el('execFx'),
    duelCut: el('duelCut'), dcWeather: el('dcWeather'), dcBossRole: el('dcBossRole'), dcBossName: el('dcBossName'),
    dcBossLine: el('dcBossLine'), dcHeroLine: el('dcHeroLine'), dcSfx: el('dcSfx'),
    /* v6 */
    tgFeint: el('tgFeint'),
    /* v9: 제4장 4연타 맹공 칩 (예고 안) */
    tgRush: el('tgRush'), trPips: el('trPips'),
    /* v10: 제5장 가드 파괴 강타 칩 · 2.5D 전경 레이어 · 암전 공간 베기 */
    tgCrush: el('tgCrush'), fgFx: el('fgFx'), spacefxEl: el('spaceFx'), spaceDim: el('spaceDim'),
    lightRim: el('lightRim'), enemyShadow: el('enemyShadow'), heroGround: el('heroGround'),
    /* v7: 등패 방어 → 기습 반격 UI · 장칠복 대치 컷 무기 배지 */
    tgRiposte: el('tgRiposte'), shieldBadge: el('shieldBadge'), shieldBar: el('shieldBar'),
    dcBossWeapon: el('dcBossWeapon'),
    /* v4.2 */
    swipeReason: el('swipeReason'), dragFx: el('dragFx'),
    /* v6.2: 살아 있는 배경 캔버스(이미지 박스 .bg 안) · 납도 컷 · 허리 검집 섬광 */
    bg: document.querySelector('#arena .bg'), bgFx: el('bgFx'),
    sheathCut: el('sheathCut'), scGlint: el('scGlint'),
    /* v11: 보스 칼날 대치 力鬪(역투 · 힘겨루기) UI · 주홍 破(파) 낱인 */
    clashUi: el('clashUi'), clashFill: el('clashFill'), clashCount: el('clashCount'), clashHint: el('clashHint'), clashSeal: el('clashSeal'),
    /* v13.1: 자세 전환 바·상성 배지 삭제 */
    stanceBar: null, stanceTip: null, enemyCls: null, enemyClsMark: null, enemyClsName: null, enemyRel: null
  };
  var QUAD_EL = {};
  BK.QUADS.forEach(function (q) { QUAD_EL[q] = D.quadGuide ? D.quadGuide.querySelector('.q[data-q="' + q + '"]') : null; });
  var ctx = D.fx.getContext('2d');
  var dctx = D.dragFx ? D.dragFx.getContext('2d') : null;   /* v4.2: 전 화면 기준 드래그 궤적 캔버스 */
  var bctx = D.bgFx ? D.bgFx.getContext('2d') : null;      /* v6.2: 살아 있는 배경 앰비언트 캔버스 */
  var fctx = D.fgFx ? D.fgFx.getContext('2d') : null;      /* v10: 전경(낙엽·불씨·먼지) 패럴랙스 레이어 캔버스 */
  /* v4.2: 캐릭터 이미지는 PC 마우스 네이티브 드래그(dragstart)의 소스가 되지 못하게 속성으로도 못 박는다 */
  if (D.heroImg) D.heroImg.draggable = false;
  if (D.enemyImg) D.enemyImg.draggable = false;

  /* 6방향 궤적 호: 화면 기준 칼끝 방향(도, 0=오른쪽, 90=아래). 적 몸통 중심에서 휘두르는 호를 미리 그린다 */
  var POSE = {
    R: { wind: { tip: -150 }, strike: { tip: 45 } },
    L: { wind: { tip: 45 }, strike: { tip: -150 } },
    UL: { wind: { tip: 70 }, strike: { tip: -130 } },
    UR: { wind: { tip: 130 }, strike: { tip: -40 } },
    LOW: { wind: { tip: -95 }, strike: { tip: 100 } },
    THRUST: { wind: { tip: -55 }, strike: { tip: 20 } }
  };
  /* 적 공격 방향 → 몸 기울기/전진 (일체형 포즈 하나로 6방향 손맛을 구분) */
  var ENEMY_WIND = {
    R: 'rotate(-2deg) translateX(-2%) scale(1.015)',
    L: 'rotate(2.5deg) translateX(-1%) scale(1.015)',
    UL: 'rotate(3deg) translateX(-2%) scale(1.02)',
    UR: 'rotate(-3.5deg) translateX(-1%) scale(1.02)',
    LOW: 'rotate(-1deg) translateY(-1.5%) scale(1.02)',
    THRUST: 'rotate(-2.5deg) translateX(-4%) scale(1.025)'
  };
  var ENEMY_STRIKE = {
    R: 'translate(4.5%, 1.5%) rotate(3.5deg) scale(1.03)',
    L: 'translate(3%, 1%) rotate(-4.5deg) scale(1.02)',
    UL: 'translate(3%, -1%) rotate(-5deg) scale(1.03)',
    UR: 'translate(4.5%, -1%) rotate(4.5deg) scale(1.03)',
    LOW: 'translate(3%, 3%) rotate(1.5deg) scale(1.02)',
    THRUST: 'translate(7%, 2%) rotate(2deg) scale(1.05)'
  };
  /* v6.2: 예비 숙임(뒤로 살짝 물러나 웅크림) → 휘두름 → 팔로우스루(관성을 이기지 못하고 더 실림) → 부드러운 복귀 */
  var ENEMY_ANTIC = {
    R: 'rotate(1.8deg) translateX(1.4%) scale(.982,.992)',
    L: 'rotate(-1.8deg) translateX(1.2%) scale(.982,.992)',
    UL: 'rotate(-2.2deg) translateX(1.2%) scale(.982,.992)',
    UR: 'rotate(2.2deg) translateX(1.2%) scale(.982,.992)',
    LOW: 'rotate(1deg) translateY(-1.2%) scale(.988,.972)',
    THRUST: 'rotate(1.8deg) translateX(1.6%) scale(.984,.99)'
  };
  var ENEMY_FOLLOW = {
    R: 'translate(6.5%, 2.2%) rotate(6.5deg) scale(1.04)',
    L: 'translate(5.5%, 1.6%) rotate(-6.5deg) scale(1.03)',
    UL: 'translate(5%, -1%) rotate(-7deg) scale(1.04)',
    UR: 'translate(6.5%, -1%) rotate(6.5deg) scale(1.04)',
    LOW: 'translate(5%, 4.5%) rotate(2.6deg) scale(1.03)',
    THRUST: 'translate(8.5%, 2.2%) rotate(3.2deg) scale(1.055)'
  };
  var HERO_PAR = { R: 'parry-r', L: 'parry-l', DR: 'parry-dr', DL: 'parry-dl', UP: 'parry-up', UL: 'parry-up', UR: 'parry-up' };
  var HERO_SLASH_CLS = { R: 'slash-r', L: 'slash-l', UL: 'slash-l', DL: 'slash-l', UR: 'slash-r', DR: 'slash-r', UP: 'slash-up', DOWN: 'slash-down' };
  var HERO_BLADE_TIP = { R: 8, L: 180, DR: 42, DL: 138, UP: -90, UL: -125, UR: -35, DOWN: 90 };
  var HERO_PAR_TIP = { R: 8, L: 180, DR: 45, DL: 135, UP: -90, UL: -125, UR: -35, DOWN: 90 };
  /* v8: 현재 장착 무기 id · 모션 프로파일 (콤바트 전역 C 는 아래에서 선언되며 호출 시점엔 항상 존재) */
  function currentWeaponId() { return (C.run && BK.BLADE_BY_ID && BK.BLADE_BY_ID[C.run.weapon]) ? C.run.weapon : 'hwando'; }
  function currentMotion() { return BK.weaponMotion ? BK.weaponMotion(currentWeaponId()) : { id: 'hwando', cls: 'wp-hwando', slashMs: 340, slashDur: 340, parryMs: 300, trailScale: 1, trailThick: 1, windArcs: 0, doubleTrail: false, ghosts: 0, shakeMul: 1, slashShakeMs: 110, hitstopMs: 0, comboZoom: 0, zoomKind: '', slashClsSuffix: '' }; }
  var GUIDE_TEXT = '화살표 방향으로 스와이프 = 쳐내기 · 4분면 짧게 = 회피 · 길게 = 막기';

  /* ---------------------------------------------------------------------
     런타임 상태
     --------------------------------------------------------------------- */
  var C = {
    active: false, run: null, enemy: null, mods: null, stage: 1, token: 0,
    phase: 'idle', gt: 0, lastTs: 0, raf: 0, paused: false, freezeUntil: 0,
    pattern: null, forcedPattern: null, hitIdx: 0, hit: null, lastPattern: null, hitSeq: 0,
    nextAttackAt: 0, gapUntil: 0, staggerUntil: 0, staggerDur: 1, stunUntil: 0, hissatsuUntil: 0, introUntil: 0,
    lastSlashAt: -9999, lastGuardHit: -1e9, blocking: false,
    enemyPose: null, heroPose: null, heroPoseKey: null, heroTransient: null, heroTransientFlip: false,
    /* v10.2: 주인공 전용 모션 잔류(hold) — 시각 포즈 타이머만 독립 연장(판정·쿨다운 불변) · 연속 입력 시 0ms 즉시 교체 */
    heroHold: null, heroHoldSeq: 0, heroHoldCount: 0, lastHeroHold: null, heroSize: null,
    lastWeaponFx: null, weaponFxCount: 0, doubleTrailCount: 0, windArcCount: 0, lastHitstopMs: 0, hitstopCount: 0,
    enemyH: 320, enemyW: 320, heroH: 360, cw: 390, ch: 844, dw: 390, dh: 844, dpr: 1,
    callbacks: {}, shake: null, hitstopTimer: 0, heroPoseTimer: 0, heroTransientTimer: 0, hintTimer: 0,
    lastOutcome: null, stageStartGt: 0, trails: [], parts: [],
    pointer: null, wasStagger: false,
    /* v3: 4분면 제스처·반격 창·연쇄·가이드 */
    holdQuad: null, guideUntil: 0, guideSig: '', quadSig: '',
    pendingCounter: false, counterUntil: 0, counterDur: 1, counterCrit: false, counterPaused: false,
    /* v4 */
    duelCutUntil: 0, duelCutT0: 0, duelTimers: [], duelDrawPlayed: false,
    execUntil: 0, execDur: 1, execFxUntil: 0, lastExecution: null,
    postureAt: 0,
    /* v4.2: 마우스 드래그 인식 — 선행 입력 버퍼·실시간 드래그 궤적·원인 피드백 */
    swipeBuf: null, dragTrail: null, lastReason: null, reasonTimer: 0, dragDirty: false,
    /* v5: 비기 흑선일섬 방어 무시 창 · 마지막 베기 결과 · 마지막 비기 발동 · 경직 중 베기 횟수 */
    counterGraceUntil: 0, lastSlash: null, lastSynergy: null, staggerSlashN: 0,
    /* v6: 챕터(1 경기 · 2 충청) · 엇박자 페이크 멈칫 상태 */
    chapter: 1, feintOn: false,
    /* v7: 제3장 등패 방어(shield) → 기습 반격(riposte) 상태 */
    shieldDur: 0, shieldUntil: 0, shieldDeflects: 0, lastShield: null, lastRiposte: null,
    hissatsuPierce: false, execShieldPierce: false,
    /* v9: 4연타 맹공 상태 · 피드백 팝업 레인 · 헤드라인 앵커 */
    rushParried: 0, rushClears: 0, rushBroken: 0, lastRush: null,
    tgTopPct: 27.5, tgTopPx: 232, headZoneBottomPct: 38.5, fbBusy: [0, 0, 0, 0],
    /* v10: 제5장 가드 파괴 강타 · 2.5D 패럴랙스/광원 · 암전 공간 베기 */
    crushBreaks: 0, crushEscapes: 0, lastCrush: null,
    par: { impX: 0, impY: 0, impT: -9999, x: 0, y: 0, counts: 0, last: null, reduced: false, fg: [], fw: 0, fh: 0, drawCount: 0 },
    light: null, spaceCut: null, spaceCutCount: 0, lastSpaceCut: null, spaceCutTimer: 0,
    lightApplied: null,
    /* v6.2: 2.5D 모션 물리 · 살아 있는 배경 · 납도 컷 */
    smearCount: 0, smearLastAt: -9999, focusCount: 0, focusLastAt: -9999,
    zoom: null, zoomCount: 0, lastZoom: null,
    amb: null, bw: 390, bh: 844,
    sheath: null, sheathCount: 0, clearStats: null,
    anticTimer: 0, followTimer: 0,
    /* v11: 力鬪(역투) 상태 — clash 객체는 진행 중일 때만, lastClash 는 마지막 판정 스냅샷 */
    clash: null, clashCount: 0, lastClash: null, clashSealTimer: 0, clashUiShown: 0, clashTaps: 0,
    /* v11.1: 무깜빡임 포즈 스택 풀 상태 — 전투 중 src 교체 0, 미리 장착·decode 한 레이어의 .on 토글만 */
    heroPool: null, enemyPool: null, heroLayer: null, enemyLayer: null,
    poolSrcWrites: 0, poolLayerSwaps: 0, poolHeroBuilds: 0, poolEnemyBuilds: 0, poolDecodeCalls: 0, poolDecodePending: 0,
    /* v12.6.2: 첫 체험 튜토리얼 — 체험 예고 동안만 게임 시각(C.gt) 진행 배율을 늦춘다(0.6배) */
    tutSlow: false,
    /* v12.7: 고정 패턴 8단계 수련전 — 독립 수련 결투 상태(본전 전투가 아니면 null) */
    pr: null
  };
  /* v12.7: 수련전 고정 패턴 — startHit 가 C.pattern.hits 대신 C.pr.pendingHit 스펙을 쓴다 */
  var PR_PATTERN = { id: 'practice', name: '수련', rush: false, crush: false, riposte: false, hits: [{ dir: 'R', windup: 900, damage: 0 }] };

  /* ---------------------------------------------------------------------
     작은 유틸
     --------------------------------------------------------------------- */
  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function setHint(html) { clearTimeout(C.hintTimer); D.battleHint.innerHTML = html; }
  function pulseHint(text) {
    setHint('<b>' + text + '</b>');
    clearTimeout(C.hintTimer);
    C.hintTimer = setTimeout(function () { if (C.active) defaultHint(); }, 1100);
  }
  function defaultHint() {
    /* v12.7: 수련전 — 단계별 1줄 힌트 (본전 힌트와 섞이지 않게 먼저 반환) */
    if (C.pr && C.pr.on) { setHint(BK.prHint(prKey(C.pr.step))); return; }
    if (C.chapter === 2) { setHint('제2장 충청 — 예고가 <b>멈칫</b>하면 곧 온다 · 화살표 방향으로 <b>스와이프</b>'); return; }
    if (C.chapter === 3) {
      setHint(C.enemy && BK.hasShield(C.enemy) ? '제3장 전라 — 등패를 들면 기다려 <b>기습 반격</b>을 쳐내라' : '제3장 전라 — 화살표 방향으로 <b>스와이프</b> 쳐내기 · 등패수는 기다려 기습 반격');
      return;
    }
    if (C.chapter === 4) {
      setHint('제4장 경상 — <b>4연타 맹공</b>은 네 번 연달아 <b>스와이프</b>로 쳐내라 · 한 타라도 놓치면 끊긴다');
      return;
    }
    if (C.chapter === 5) {
      setHint('제5장 강원 — <b>가드 파괴 강타</b>는 막지 말고 <b>회피·파강</b>으로 흘려라 · 막으면 가드 붕괴');
      return;
    }
    if (C.chapter === 6) {
      setHint(C.enemy && BK.hasShield(C.enemy) ? '제6장 황해 — 등패를 들면 기다려 <b>기습 반격</b>을 쳐내라 · 2페이즈 진입 시 <b>力鬪(역투)</b> 연타' : '제6장 황해 — 화살표 방향으로 <b>스와이프</b> 쳐내기 · 등패수는 기다려 기습 반격 · 보스 2페이즈 <b>力鬪(역투)</b>');
      return;
    }
    /* v12: 제7장 평안 · 제8장 함경 */
    if (C.chapter === 7) {
      setHint('제7장 평안 — <b>큰 원호 베기</b>·가드 파괴 강타는 막지 말고 <b>회피·파강</b>으로 흘려라 · 보스 2페이즈 <b>力鬪(역투)</b>');
      return;
    }
    if (C.chapter === 8) {
      setHint((C.enemy && C.enemy.def && C.enemy.def.finalBoss && (C.enemy.phase || 1) >= 3)
        ? '제8장 함경 최종 결전 — <b>광란</b>의 3페이즈! 4연타 맹공·가드 파괴·<b>力鬪(역투)</b>를 모두 받아 넘겨라'
        : '제8장 함경 — <b>4연타 맹공</b>은 네 번 연달아 쳐내라 · 가드 파괴 강타는 <b>회피·파강</b>');
      return;
    }
    /* v13.1: 하단 도움말(.battle-guide)을 중앙 툴팁으로 병합 */
    setHint('화살표 방향으로 <b>스와이프</b> = 쳐내기 · 짧게 탭 = 회피 · 길게 = 막기');
  }

  /* v4.2: 입력 원인 피드백 — '방향 빗나감!' / '조금 빠름!' / '조금 늦음!' 을 약 1초 표시 */
  function showReason(text, bad) {
    C.lastReason = { text: text, at: Math.round(C.gt) };
    if (!D.swipeReason) return;
    clearTimeout(C.reasonTimer);
    D.swipeReason.textContent = text;
    D.swipeReason.classList.toggle('bad', !!bad);
    D.swipeReason.classList.remove('on'); void D.swipeReason.offsetWidth; D.swipeReason.classList.add('on');
    C.reasonTimer = setTimeout(function () { if (D.swipeReason) D.swipeReason.classList.remove('on'); }, 1000);
  }

  function popup(text, xPct, yPct, cls) {
    var s = document.createElement('span');
    s.className = 'pop ' + (cls || '');
    s.textContent = text;
    s.style.left = xPct + '%'; s.style.top = yPct + '%';
    D.dmgLayer.appendChild(s);
    C.lastPop = { text: String(text), x: +xPct, y: +yPct, cls: String(cls || ''), side: (String(cls || '').indexOf('side-hero') >= 0 ? 'hero' : (String(cls || '').indexOf('side-enemy') >= 0 ? 'enemy' : 'center')), at: Math.round(C.gt || 0) };
    C.popLog = C.popLog || []; C.popLog.push(C.lastPop); if (C.popLog.length > 12) C.popLog.shift();
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 880);
  }
  /* v9: 피드백 팝업 레인 — 예고/상태 배지/빈틈 표시가 있는 헤드라인 영역(상단)을 절대 침범하지 않고
     그 아래 4개 레인에만 쌓아 올린다. 같은 레인이 최근에 쓰였으면 다음 빈 레인으로 내려간다 → 겹침 0.
     opts: { busy(ms), dy(%) } — big 은 더 넓은 여유(busy 660ms)가 기본. */
  var FB_LANES = [5.2, 10.6, 16.0, 21.4];   /* headZoneBottomPct 기준 % 오프셋 */
  function nowPerf() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  /* ==========================================================================
     v14.0: 처형 일섬 창(우선순위 패널) ↔ 피드백 팝업의 수직 슬롯 분리
     · 처형 창이 열리는 순간 이미 떠 있던 중앙 팝업(완벽 쳐내기! · 쳐내기 연쇄 ×2 …)을 패널 아래 전용 슬롯으로 내린다
       (.pop.exec-slot — 위로 솟지 않는 고정 슬롯 애니메이션 → 패널·팝업 겹침 0px²)
     · 처형 창이 떠 있는 동안 새로 뜨는 중앙 팝업도 같은 슬롯 규칙을 따른다
     · 좁은 화면에서 패널 왼쪽에 걸리던 연쇄 배지(#chainBadge)는 처형 창 동안 숨기고, 창이 닫히면 되돌린다 */
  function execPanelOn() { return !!(D.execInd && D.execInd.classList.contains('on')); }
  /* 패널의 '정착' 상자 — stagPop(scale .45→1 · .18s) 애니메이션 중에도 최종 크기 기준으로 슬롯을 잡는다 */
  function execPanelSettledRect() {
    if (!execPanelOn()) return null;
    var r = D.execInd.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) return null;
    var s = 1;
    try {
      var tr = getComputedStyle(D.execInd).transform;
      var m = (tr && tr !== 'none') ? tr.match(/matrix\(([^)]+)\)/) : null;
      if (m) { var pp = m[1].split(','); s = Math.sqrt(+pp[0] * +pp[0] + +pp[1] * +pp[1]) || 1; }
    } catch (e) { s = 1; }
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2, W = r.width / s, H = r.height / s;
    return { left: cx - W / 2, right: cx + W / 2, top: cy - H / 2, bottom: cy + H / 2, width: W, height: H };
  }
  function dmgLayerScale() {
    var layer = D.dmgLayer.getBoundingClientRect();
    var oh = D.dmgLayer.offsetHeight || 0;
    return { layer: layer, sc: (oh > 0 && layer.height > 0) ? (layer.height / oh) : 1 };
  }
  /* 패널 아래 첫 빈 슬롯의 화면 y(px) — 같은 시각에 살아 있는 슬롯과 겹치지 않게 아래로 쌓는다 */
  function nextExecSlotAnchor(el) {
    var pr = execPanelSettledRect();
    if (!pr) return 0;
    var ls = dmgLayerScale();
    var h = (el.offsetHeight || 24) * ls.sc;
    if (!(h > 0)) h = 24;
    var now = nowPerf();
    C.execSlots = (C.execSlots || []).filter(function (s) { return s.until > now; });
    var gap = 6, y = pr.bottom + gap + h / 2, tries = 0, hitS = null;
    while (tries < 16) {
      hitS = null;
      for (var i = 0; i < C.execSlots.length; i++) {
        var s = C.execSlots[i];
        if ((y - h / 2 - 2) < s.bottom && (y + h / 2 + 2) > s.top) { hitS = s; break; }
      }
      if (!hitS) break;
      y = hitS.bottom + 2 + h / 2; tries++;
    }
    C.execSlots.push({ top: y - h / 2 - 2, bottom: y + h / 2 + 2, until: now + 900 });
    return y;
  }
  function placePopAtScreenY(node, yScreen) {
    var layer = D.dmgLayer.getBoundingClientRect();
    if (!(layer.height > 0)) return;
    var pct = (yScreen - layer.top) / layer.height * 100;
    node.style.top = Math.max(0, Math.min(100, pct)).toFixed(3) + '%';
  }
  function execSlotPopup(text, cls, o) {
    var e = document.createElement('span');
    e.className = 'pop ' + (cls || '') + ' exec-slot';
    e.textContent = text;
    e.style.left = ((o && o.x != null) ? o.x : 50) + '%';
    e.style.top = '50%';
    D.dmgLayer.appendChild(e);
    var y = nextExecSlotAnchor(e);
    if (!y) { if (e.parentNode) e.parentNode.removeChild(e); return null; }
    placePopAtScreenY(e, y);
    var info = { text: String(text), x: ((o && o.x != null) ? o.x : 50), y: +String(e.style.top).replace('%', ''), cls: String(cls || '') + ' exec-slot', side: 'center', at: Math.round(C.gt || 0) };
    C.lastPop = info; C.popLog = C.popLog || []; C.popLog.push(info); if (C.popLog.length > 12) C.popLog.shift();
    setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 880);
    return e;
  }
  /* 처형 창이 열리는 순간 — 패널과 겹칠 수 있는 기존 중앙 팝업을 아래 슬롯으로 재배치(오래된 것부터 위 슬롯) */
  function reslotPopsForExec() {
    var pr = execPanelSettledRect();
    if (!pr) return;
    var ls = dmgLayerScale();
    var layer = ls.layer;
    var kids = Array.prototype.slice.call(D.dmgLayer.children);
    var M = 8;
    kids.forEach(function (p) {
      if (!p || !p.className || String(p.className).indexOf('pop') < 0) return;
      if (String(p.className).indexOf('side-') >= 0) return;         // 좌·우 캐릭터 옆 피격 숫자는 패널과 무관
      if (String(p.className).indexOf('exec-slot') >= 0) return;
      var h = (p.offsetHeight || 24) * ls.sc;
      var anchorPct = parseFloat(p.style.top) || 0;
      var anchorY = layer.top + layer.height * anchorPct / 100;
      /* popUp 애니메이션은 위로 최대 ~1.6h 솟았다 사라진다 → 전체 궤적 상자로 패널과 비교 */
      var topY = anchorY - h * 1.7, botY = anchorY + h * 0.7;
      if (!(topY < pr.bottom + M && botY > pr.top - M)) return;
      p.className = String(p.className).replace(/\s*exec-slot/g, '') + ' exec-slot';
      var y = nextExecSlotAnchor(p);
      if (y) placePopAtScreenY(p, y);
    });
  }
  function hideChainBadgeForExec() {
    /* v14.0: 좌측 배지(연쇄·연격)는 처형 일섬 패널보다 아래 우선순위 — 패널이 떠 있는 동안 즉시 숨긴다(페익드 전환도 구지 않음) */
    C.execUiHide = true;
    if (D.chainBadge) { D.chainBadge.classList.remove('on', 'bump'); D.chainBadge.classList.add('exec-hide'); }
    if (D.comboBadge) { D.comboBadge.classList.remove('on', 'bump'); D.comboBadge.classList.add('exec-hide'); }
  }
  function restoreChainBadgeAfterExec() {
    C.execUiHide = false;
    if (D.chainBadge) D.chainBadge.classList.remove('exec-hide');
    if (D.comboBadge) D.comboBadge.classList.remove('exec-hide');
    if (C.run) { updateComboBadge(false); updateChainBadge(false); }
  }

  /* v13.1.1: 피격 숫자 분리 — opts.side 'hero' = 내 캐릭터 쪽(좌하단·내 체력 바 위), 'enemy' = 적 쪽(우상단)
     나머지 정보 팝업은 예전처럼 중앙 레인. 같은 쪽에서 연달아 뜨면 3개 레인을 번갈아 쌓는다. */
  function fbPopup(text, cls, opts) {
    var o = opts || {};
    var c = String(cls || '');
    var isBig = c.indexOf('big') >= 0;
    var busy = o.busy || (isBig ? 700 : 560);
    var now = nowPerf(), lane = -1, i;
    var side = o.side || '';
    var d = C.duel || null;
    if (side && d) {
      var arr = side === 'hero' ? (C.fbBusyHero = C.fbBusyHero || [0, 0, 0]) : (C.fbBusyEnemy = C.fbBusyEnemy || [0, 0, 0]);
      for (i = 0; i < 3; i++) { if (arr[i] <= now) { lane = i; break; } }
      if (lane < 0) { lane = 0; for (i = 1; i < 3; i++) if (arr[i] < arr[lane]) lane = i; }
      arr[lane] = now + busy;
      var step = Math.max(5.0, 100 / Math.max(1, d.ch) * 42);
      var bx = side === 'hero' ? d.heroPopX : d.enemyPopX;
      var by = side === 'hero' ? d.heroPopY : d.enemyPopY;
      var jx = (side === 'hero' ? [-5, 0, 5] : [-3.5, 0, 3.5])[lane];
      var px = bx + (o.x == null ? jx : (o.x - 50) * 0.14);
      var py = by - lane * step + (o.dy || 0);
      popup(text, +clamp(px, 8, 92).toFixed(2), +Math.max(4, py).toFixed(2), (c + ' side-' + side).trim());
      return lane;
    }
    /* v14.0: 처형 일섬 패널이 떠 있으면 중앙 팝업은 패널 아래 전용 슬롯으로 */
    if (execPanelOn()) { var exEl = execSlotPopup(text, cls, o); if (exEl) return 0; }
    for (i = 0; i < FB_LANES.length; i++) { if (C.fbBusy[i] <= now) { lane = i; break; } }
    if (lane < 0) {
      lane = 0;
      for (i = 1; i < FB_LANES.length; i++) if (C.fbBusy[i] < C.fbBusy[lane]) lane = i;
    }
    C.fbBusy[lane] = now + busy;
    var y = Math.min(78, C.headZoneBottomPct + FB_LANES[lane] + (o.dy || 0));
    popup(text, o.x == null ? 50 : o.x, +y.toFixed(1), cls);
    return lane;
  }

  function addShake(mag, dur) {
    C.shake = { mag: mag, start: performance.now(), dur: dur || 180 };
  }
  /* v6.2: 미세 카메라 줌 펀치 — 쳐내기·연쇄·파강·처형·일섬·납도 순간 1.03~1.05× 확대 후 easeOutCubic 감쇠 */
  function zoomPunch(kind) {
    var amount = typeof kind === 'number' ? kind : BK.zoomPunchFor(kind);
    if (!amount) return;
    var now = performance.now();
    /* 더 센 펀치가 아직 살아 있으면 그쪽을 유지 */
    if (!(C.zoom && (now - C.zoom.start) < BK.ZOOM.DUR_MS * 0.35 && C.zoom.amount > amount)) {
      C.zoom = { amount: amount, start: now, dur: BK.ZOOM.DUR_MS, kind: String(kind) };
    }
    C.zoomCount = (C.zoomCount || 0) + 1;
    C.lastZoom = { kind: String(kind), amount: amount, at: Math.round(C.gt) };
  }
  /* 흔들림 감쇠 + 줌 펀치 합성 카메라 */
  function camState(ts) {
    var ox = 0, oy = 0, rot = 0, scale = 1, shaking = false, zp = 0;
    if (C.shake) {
      var t = (ts - C.shake.start) / C.shake.dur;
      if (t >= 1) C.shake = null;
      else {
        var k = (1 - t) * C.shake.mag;
        ox = (Math.random() * 2 - 1) * k; oy = (Math.random() * 2 - 1) * k; rot = (Math.random() * 2 - 1) * k * 0.05;
        scale += 0.014 * (1 - t); shaking = true;
      }
    }
    if (C.zoom) {
      var el = ts - C.zoom.start;
      if (el >= C.zoom.dur) C.zoom = null;
      else zp = BK.zoomPunchAt(C.zoom.amount, el, C.zoom.dur);
    }
    scale += zp;
    return { ox: ox, oy: oy, rot: rot, scale: scale, shaking: shaking, zoom: zp };
  }
  function applyShake(ts) {
    var cam = camState(ts);
    if (!cam.shaking && cam.zoom <= 0) { if (D.arena.style.transform) D.arena.style.transform = ''; return; }
    D.arena.style.transform = 'translate(' + cam.ox.toFixed(2) + 'px,' + cam.oy.toFixed(2) + 'px) rotate(' + cam.rot.toFixed(3) + 'deg) scale(' + cam.scale.toFixed(4) + ')';
  }
  function doHitstop(ms) {
    var dur = ms || BK.HITSTOP_MS;
    C.lastHitstopMs = dur; C.hitstopCount = (C.hitstopCount || 0) + 1;
    C.freezeUntil = performance.now() + dur;
    D.arena.classList.add('hitstop');
    clearTimeout(C.hitstopTimer);
    C.hitstopTimer = setTimeout(function () { D.arena.classList.remove('hitstop'); }, dur);
  }
  function flashRed() {
    D.hitFlash.classList.remove('on'); void D.hitFlash.offsetWidth; D.hitFlash.classList.add('on');
  }

  /* ---------------------------------------------------------------------
     v4·v13.2 helpers: 순수 균형 게이지(100 → 0 감소형) 표시
     --------------------------------------------------------------------- */
  function updatePostureHud() {
    if (!C.enemy) return;
    var v = clamp(C.enemy.posture == null ? BK.POSTURE.MAX : C.enemy.posture, 0, BK.POSTURE.MAX);
    var broken = v <= 0;
    D.postureFill.style.width = (v / BK.POSTURE.MAX * 100).toFixed(1) + '%';
    D.postureBar.classList.toggle('hot', broken);
    D.postureBar.setAttribute('aria-valuenow', String(Math.round(v)));
    D.postureBar.setAttribute('aria-valuemin', '0');
    D.postureBar.setAttribute('aria-valuemax', String(BK.POSTURE.MAX));
    D.postureBar.setAttribute('aria-label', broken ? '적 균형 붕괴 — 처형 일섬' : ('적 균형 ' + Math.round(v) + ' / ' + BK.POSTURE.MAX));
    if (D.postureVal) D.postureVal.textContent = broken ? '붕괴' : String(Math.round(v));
    if (D.postureLb) D.postureLb.classList.toggle('broken', broken);
  }
  function addEnemyPosture(n) {
    if (!n || !C.enemy) return;
    var before = C.enemy.posture == null ? BK.POSTURE.MAX : C.enemy.posture;
    BK.addPosture(C.enemy, n);
    if ((C.enemy.posture || 0) !== before) C.postureAt = C.gt;
  }
  function postureFull() { return !!C.enemy && BK.postureFull(C.enemy); }
  /* v5: 비기(秘技) 발동 — 먹빛·주홍 팝업 `秘技! 이름` + 통계 누적 (counted=true 면 slashEnemy가 이미 셈) */
  function fireSynergy(id, xPct, yPct, counted) {
    var s = BK.SYNERGY_BY_ID[id];
    if (!s) return;
    if (C.run) { var fpS = BK.ensureFirepower(C.run); if (fpS) fpS.synProcs[id] = (fpS.synProcs[id] || 0) + 1; }   /* v12.5 발동 비기 횟수 */
    C.lastSynergy = { id: id, name: s.name, hanja: s.hanja, at: Math.round(C.gt) };
    if (!counted && C.run && C.run.stats) C.run.stats.synergies = (C.run.stats.synergies || 0) + 1;
    fbPopup('秘技! ' + s.name, 'syn big');
    addShake(6, 160);
  }
  function addVermRipple() {
    var c = enemyCenter();
    var R = C.enemyH * 0.3;
    addInkArc(c.x, c.y, R, 0, Math.PI * 2, 10, '#c23a26', 0.75, 340);
    addInkArc(c.x, c.y, R * 1.16, 0, Math.PI * 2, 6, '#f5c9a8', 0.55, 400);
    addInkArc(c.x, c.y, R * 1.3, 0, Math.PI * 2, 5, '#15140f', 0.5, 430);
  }

  /* ---------------------------------------------------------------------
     v10: 제5장 가드 파괴 강타(crush) 기록 · 2.5D 3층 패럴랙스 · 동적 림라이트 · 암전 공간 베기
     --------------------------------------------------------------------- */
  function recordCrush(kind, res) {
    if (!C.hit) return;
    C.lastCrush = {
      kind: kind, crush: !!C.hit.crush, at: Math.round(C.gt),
      damage: res.damage || 0, guardLoss: res.guardLoss || 0, qiLoss: res.qiLoss || 0,
      counterMs: res.counterMs || 0, postureGain: res.postureGain || 0, qiGain: res.qiGain || 0,
      staggerMs: res.staggerMs || 0, playerStunMs: res.playerStunMs || 0,
      enemyId: C.enemy ? C.enemy.id : '', pattern: C.pattern ? C.pattern.id : ''
    };
    if (kind === 'pakang' || (kind === 'dodge' && res.counter)) C.crushEscapes = (C.crushEscapes || 0) + 1;
  }
  /* 일섬·파진 / 처형 일섬 / 파강(破剛) 역경작 순간 — 배경만 0.25~0.4초 먹빛으로 암전 + 백금/주홍 베기 호 + 잔상 + 2.5D 카메라 펀치 */
  function triggerSpaceCut(kind) {
    var cfg = BK.spaceCutFor(kind);
    if (!cfg) return null;
    var now = nowPerf();
    C.spaceCut = { kind: kind, start: now, dur: cfg.darkMs, cfg: cfg };
    C.spaceCutCount = (C.spaceCutCount || 0) + 1;
    C.lastSpaceCut = { kind: kind, darkMs: cfg.darkMs, punch: cfg.punch, tone: cfg.tone, at: Math.round(C.gt) };
    if (D.arena) {
      D.arena.style.setProperty('--space-alpha', String(cfg.alpha));
      D.arena.classList.remove('space-cut'); void D.arena.offsetWidth; D.arena.classList.add('space-cut');
    }
    if (D.spacefxEl) {
      D.spacefxEl.setAttribute('data-tone', cfg.tone);
      D.spacefxEl.classList.remove('on'); void D.spacefxEl.offsetWidth; D.spacefxEl.classList.add('on');
    }
    if (!(C.zoom && (now - C.zoom.start) < BK.ZOOM.DUR_MS * 0.35 && C.zoom.amount > cfg.punch)) {
      C.zoom = { amount: cfg.punch, start: now, dur: BK.ZOOM.DUR_MS + 40, kind: 'SPACE_' + kind };
    }
    C.zoomCount = (C.zoomCount || 0) + 1;
    C.lastZoom = { kind: 'SPACE_' + kind, amount: cfg.punch, at: Math.round(C.gt) };
    pushParallax(0, -BK.PARALLAX.RECOIL * 1.4);
    var c = enemyCenter(), R = C.enemyH * 0.52, g;
    if (cfg.platinum) {
      addInkArc(c.x, c.y, R, -1.05, 0.95, 15, cfg.platinum, 0.95, cfg.darkMs + 60);
      addInkArc(c.x, c.y, R * 0.9, -0.85, 0.75, 7, '#ffffff', 0.9, cfg.darkMs);
      for (g = 0; g < cfg.ghost; g++) addInkArc(c.x, c.y, R * (0.78 - g * 0.1), -0.7, 0.6, 5, cfg.platinum, 0.4 - g * 0.1, cfg.darkMs + 120 + g * 60);
    }
    if (cfg.verm) {
      addInkArc(c.x, c.y, R * 0.86, 1.25, -0.75, 9, cfg.verm, 0.9, cfg.darkMs + 30);
      addInkArc(c.x, c.y, R * 1.02, -0.4, 0.5, 4, cfg.verm, 0.65, cfg.darkMs + 140);
    }
    C.trails.push({ type: 'line', x0: c.x - R * 1.5, y0: c.y + R * 0.7, x1: c.x + R * 1.5, y1: c.y - R * 0.7, thick: 3, color: cfg.platinum || cfg.verm || '#fff4dc', alpha: 0.7, born: C.gt + 30, life: cfg.darkMs });
    clearTimeout(C.spaceCutTimer);
    C.spaceCutTimer = setTimeout(function () {
      if (D.arena) D.arena.classList.remove('space-cut');
      if (D.spacefxEl) D.spacefxEl.classList.remove('on');
      C.spaceCut = null;
    }, cfg.darkMs + 60);
    return C.spaceCut;
  }
  /* 챕터별 주 광원 색온도 → 배경·인물·그림자·외곽광 CSS 변수 */
  function applyStageLight(chapter) {
    var L = BK.lightFor(chapter);
    C.light = L;
    C.lightApplied = { chapter: Number(chapter), id: L.id, rim: L.rim, rim2: L.rim2, shadow: L.shadow, strength: L.strength, dir: L.dir, tone: L.tone || '' };
    if (!D.arena) return L;
    D.arena.setAttribute('data-light', L.id);
    var st = D.arena.style;
    st.setProperty('--rim', L.rim); st.setProperty('--rim2', L.rim2);
    st.setProperty('--shadow-c', L.shadow); st.setProperty('--glow-c', L.glow);
    st.setProperty('--rim-strength', String(L.strength));
    /* v10.1: 외곽 발광 제거 — 인물 본체만 챕터 색온도에 은은히 조화(밝기·채도·대비만) */
    if (L.tone) st.setProperty('--tone', L.tone);
    if (D.lightRim) D.lightRim.setAttribute('data-dir', L.dir);
    return L;
  }
  function pushParallax(ix, iy) {
    if (!C.par || C.par.reduced) return;
    var mag = Math.sqrt(ix * ix + iy * iy);
    if (!mag) return;
    var maxL = Math.sqrt(BK.PARALLAX.MAX_X * BK.PARALLAX.MAX_X + BK.PARALLAX.MAX_Y * BK.PARALLAX.MAX_Y) * 1.6;
    var sc = mag > maxL ? maxL / mag : 1;
    C.par.impX = clamp((C.par.impX || 0) * 0.5 + ix * sc, -BK.PARALLAX.MAX_X * 1.6, BK.PARALLAX.MAX_X * 1.6);
    C.par.impY = clamp((C.par.impY || 0) * 0.5 + iy * sc, -BK.PARALLAX.MAX_Y * 1.6, BK.PARALLAX.MAX_Y * 1.6);
    C.par.impT = performance.now();
    C.par.counts = (C.par.counts || 0) + 1;
    C.par.last = { ix: +C.par.impX.toFixed(2), iy: +C.par.impY.toFixed(2), at: Math.round(C.gt) };
  }
  function applyParallax(ts) {
    if (!D.arena || !C.par) return;
    var P = BK.PARALLAX, px = 0, py = 0;
    if (!C.par.reduced) {
      var k = 1 - Math.min(1, Math.max(0, (ts - C.par.impT) / P.DECAY_MS));
      k = k * k;
      var br = BK.parallaxBreath(ts / 1000);
      px = (C.par.impX || 0) * k + br.x;
      py = (C.par.impY || 0) * k + br.y;
    }
    px = Math.round(px * 100) / 100; py = Math.round(py * 100) / 100;
    C.par.x = px; C.par.y = py;
    /* v11.1: 값이 바뀐 프레임에만 CSS 변수 갱신(불필요한 스타일 무효화·컴포지트 커밋 감소) */
    if (C.par.lastVarX !== px) { C.par.lastVarX = px; D.arena.style.setProperty('--par-x', px + 'px'); }
    if (C.par.lastVarY !== py) { C.par.lastVarY = py; D.arena.style.setProperty('--par-y', py + 'px'); }
  }
  function resizeForeground() {
    if (!D.fgFx || !fctx) return;
    var ar = D.arena.getBoundingClientRect();
    C.par.fw = Math.max(1, ar.width); C.par.fh = Math.max(1, ar.height);
    D.fgFx.width = Math.round(C.par.fw * C.dpr); D.fgFx.height = Math.round(C.par.fh * C.dpr);
    fctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
  }
  /* v12.5: 눈보라 시인성 — 예고 판(화살표 · 4연타 4점 · 기습 찌르기 칩)과 적 정보창을 '중앙 안전 구역'으로 잡고
     그 위를 지나는 전경 눈송이(#fgFx · .stage-col 위)와 배경 눈보라(#bgFx)를 감쇠한다.
     구역은 예고 판이 뜰 때마다 fitTelegraph 뒤에 다시 잰다(화살표 방향·칩 종류에 따라 판 크기가 달라진다). */
  function refreshFgSafeZones() {
    if (!C.par) return;
    var S = BK.FG_SAFE, ar = D.arena ? D.arena.getBoundingClientRect() : null;
    var zones = [];
    if (ar) {
      var addZone = function (node, pad, src) {
        if (!node) return;
        if (node === D.telegraph && !node.classList.contains('on')) return;
        var cs = getComputedStyle(node);
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        var r = node.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) return;
        zones.push({ x: +(r.left - ar.left - pad).toFixed(1), y: +(r.top - ar.top - pad).toFixed(1), w: +(r.width + pad * 2).toFixed(1), h: +(r.height + pad * 2).toFixed(1), src: src });
      };
      addZone(D.telegraph, S.PAD_TG, 'telegraph');
      if (D.enemyCard) addZone(D.enemyCard, S.PAD_PIPS, 'pips');
    }
    C.fgSafe = { zones: zones, floor: S.FLOOR, margin: S.MARGIN, ambFloor: S.AMB_FLOOR, ambMargin: S.AMB_MARGIN, arW: ar ? Math.round(ar.width) : 0, arH: ar ? Math.round(ar.height) : 0 };
    C.fgSafeCount = (C.fgSafeCount || 0) + 1;
  }
  function fgSafeOn() { return !!(C.fgSafe && C.fgSafe.zones && C.fgSafe.zones.length); }

  /* 전경 레이어(낙엽·불씨·먼지·풍씨) — 챕터별 근경 입자 */
  function seedForeground() {
    if (!C.par) return;
    var ch = C.par.chapter || 1, W = C.par.fw || 390, H = C.par.fh || 844, fg = [], i;
    function mk(kind, n, fn) { for (var j = 0; j < n; j++) fg.push(Object.assign({ kind: kind }, fn(j))); }
    if (ch === 8) {
      /* v12: 제8장 함경 — 눈보라: 흩날리는 눈송이 + 얼어붙은 티끌 */
      /* v12.5: 전경 눈송이는 안전 구역 밖(가장자리·인물 주변)에서만 눈보라를 만들고 구역 안에서는 0.10배로 잦아든다 —
         송이 수 26→18 · 크기 1.3~3.6→1.0~2.5px · 밝기 0.34~0.70→0.24~0.48 · 속도 완화 */
      mk('snow', 18, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: -(20 + Math.random() * 32), vy: 34 + Math.random() * 40, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.2, sz: 1.0 + Math.random() * 1.5, ph: Math.random() * 6.28, a: 0.24 + Math.random() * 0.24 }; });
      mk('mote', 6, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.8), vx: -(8 + Math.random() * 14), vy: 2 + Math.random() * 6, r: 0.8 + Math.random() * 1.1, ph: Math.random() * 6.28, a: 0.14 + Math.random() * 0.16 }; });
    } else if (ch === 7) {
      /* v12: 제7장 평안 — 국경 황혼: 마른 갈대·불티·티끌 */
      mk('leaf', 8, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: 38 + Math.random() * 42, vy: 20 + Math.random() * 24, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 3.0, sz: 7 + Math.random() * 5, ph: Math.random() * 6.28, col: ['#b08a54', '#8c6a3c', '#c9a468', '#7a5a34'][i % 4], a: 0.46 + Math.random() * 0.24 }; });
      mk('ember', 6, function (i) { return { x: W * (0.1 + Math.random() * 0.8), y: H * (0.4 + Math.random() * 0.5), vx: 10 + Math.random() * 16, vy: -(18 + Math.random() * 26), r: 1.2 + Math.random() * 1.5, ph: Math.random() * 6.28, a: 0.4 + Math.random() * 0.3 }; });
      mk('mote', 10, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.8), vx: 16 + Math.random() * 22, vy: -2 + Math.random() * 7, r: 1 + Math.random() * 1.5, ph: Math.random() * 6.28, a: 0.18 + Math.random() * 0.22 }; });
    } else if (ch === 6) {
      mk('leaf', 10, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: 36 + Math.random() * 40, vy: 22 + Math.random() * 26, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 3.0, sz: 7 + Math.random() * 6, ph: Math.random() * 6.28, col: ['#a8743c', '#8a5a2c', '#c08a46', '#6f5230'][i % 4], a: 0.5 + Math.random() * 0.25 }; });
      mk('mote', 10, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.8), vx: 20 + Math.random() * 26, vy: -2 + Math.random() * 7, r: 1 + Math.random() * 1.6, ph: Math.random() * 6.28, a: 0.2 + Math.random() * 0.25 }; });
    } else if (ch === 5) {
      mk('leaf', 8, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: 42 + Math.random() * 46, vy: 26 + Math.random() * 30, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 3.2, sz: 7 + Math.random() * 6, ph: Math.random() * 6.28, col: ['#a8743c', '#8a5a2c', '#c08a46', '#6f5230'][i % 4], a: 0.5 + Math.random() * 0.25 }; });
      mk('ember', 10, function (i) { return { x: W * (0.05 + Math.random() * 0.9), y: H * (0.5 + Math.random() * 0.5), vx: 8 + Math.random() * 14, vy: -(26 + Math.random() * 34), r: 1.3 + Math.random() * 1.7, ph: Math.random() * 6.28, a: 0.5 + Math.random() * 0.35 }; });
      mk('mote', 8, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.8), vx: 20 + Math.random() * 26, vy: -2 + Math.random() * 7, r: 1 + Math.random() * 1.6, ph: Math.random() * 6.28, a: 0.2 + Math.random() * 0.25 }; });
    } else if (ch === 4) {
      mk('seed', 10, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: 26 + Math.random() * 30, vy: 12 + Math.random() * 20, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.6, sz: 5 + Math.random() * 4, ph: Math.random() * 6.28, col: ['#c9b072', '#a98f52', '#d8c58c', '#9c8348'][i % 4], a: 0.36 + Math.random() * 0.24 }; });
      mk('mote', 10, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.8), vx: 22 + Math.random() * 26, vy: -2 + Math.random() * 6, r: 1 + Math.random() * 1.5, ph: Math.random() * 6.28, a: 0.18 + Math.random() * 0.22 }; });
    } else if (ch === 3) {
      mk('mote', 12, function (i) { return { x: Math.random() * W, y: H * (0.3 + Math.random() * 0.6), vx: 10 + Math.random() * 16, vy: -4 + Math.random() * 8, r: 1.2 + Math.random() * 1.8, ph: Math.random() * 6.28, a: 0.2 + Math.random() * 0.25 }; });
      mk('seed', 6, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: 14 + Math.random() * 20, vy: 10 + Math.random() * 16, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.2, sz: 4 + Math.random() * 4, ph: Math.random() * 6.28, col: ['#a9b8a2', '#8f9e8a', '#c0ccb8', '#7c8a7a'][i % 4], a: 0.3 + Math.random() * 0.2 }; });
    } else if (ch === 2) {
      mk('leaf', 9, function (i) { return { x: Math.random() * W, y: Math.random() * H, vx: -(18 + Math.random() * 24), vy: 26 + Math.random() * 28, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.6, sz: 6 + Math.random() * 5, ph: Math.random() * 6.28, col: ['#a8743c', '#8a5a2c', '#c08a46', '#96652f'][i % 4], a: 0.42 + Math.random() * 0.26 }; });
      mk('mote', 10, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.7), vx: -(6 + Math.random() * 12), vy: -(2 + Math.random() * 8), r: 1 + Math.random() * 1.7, ph: Math.random() * 6.28, a: 0.24 + Math.random() * 0.32 }; });
    } else {
      mk('ember', 8, function (i) { return { x: W * (0.05 + Math.random() * 0.9), y: H * (0.4 + Math.random() * 0.6), vx: (Math.random() - 0.5) * 18, vy: -(20 + Math.random() * 28), r: 1.2 + Math.random() * 1.5, ph: Math.random() * 6.28, a: 0.45 + Math.random() * 0.3 }; });
      mk('mote', 12, function (i) { return { x: Math.random() * W, y: H * (0.1 + Math.random() * 0.7), vx: -(6 + Math.random() * 12), vy: 2 + Math.random() * 8, r: 1 + Math.random() * 1.5, ph: Math.random() * 6.28, a: 0.18 + Math.random() * 0.24 }; });
    }
    C.par.fg = fg; C.par.fgCount = fg.length; C.par.seededChapter = ch; C.par.chapter = ch;
  }
  function initForeground(chapter) {
    if (!C.par) return;
    var c = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(chapter)) >= 0 ? Number(chapter) : 1;
    C.par.reduced = ambReduced();
    C.par.chapter = c; C.par.fg = []; C.par.drawCount = 0; C.par.lastTs = 0;
    C.par.impX = 0; C.par.impY = 0; C.par.impT = -9999; C.par.x = 0; C.par.y = 0;
    C.par.lastVarX = null; C.par.lastVarY = null;
    resizeForeground();
    seedForeground();
    refreshFgSafeZones();
  }
  function drawForeground(ts) {
    if (!fctx || !C.par) return;
    var W = C.par.fw, H = C.par.fh;
    if (!W || !H) return;
    var now = ts || nowPerf();
    if (C.par.reduced) { fctx.clearRect(0, 0, W, H); return; }
    if (!C.par.fg || !C.par.fg.length) return;
    if (!C.par.lastTs) C.par.lastTs = now;
    var dt = Math.min(64, Math.max(0, now - C.par.lastTs)); C.par.lastTs = now;
    var sec = now / 1000, fg = C.par.fg, i;
    fctx.clearRect(0, 0, W, H);
    var parOffX = (C.par.x || 0) * BK.FG_SAFE.PAR_FG, parOffY = (C.par.y || 0) * BK.FG_SAFE.PAR_FG;
    var zoneOn = fgSafeOn();
    var zIn = 0, zMaxA = 0;
    for (i = 0; i < fg.length; i++) {
      var p = fg[i];
      var sf = (zoneOn && (p.kind === 'snow' || p.kind === 'mote')) ? BK.safeZoneFactor(p.x + parOffX, p.y + parOffY, C.fgSafe.zones, C.fgSafe.floor, C.fgSafe.margin) : 1;
      if (p.kind === 'leaf' || p.kind === 'seed') {
        p.x += (p.vx + Math.sin(p.ph + sec * 1.4) * 12) * dt / 1000;
        p.y += (p.vy + Math.sin(p.ph + sec * 2.1) * 8) * dt / 1000;
        p.rot += p.rotV * dt / 1000;
        if (p.x > W + 24) { p.x = -20; p.y = Math.random() * H; }
        if (p.x < -24) { p.x = W + 20; p.y = Math.random() * H; }
        if (p.y > H + 20) p.y = -16;
        fctx.save(); fctx.globalAlpha = p.a; fctx.fillStyle = p.col;
        fctx.translate(p.x, p.y); fctx.rotate(p.rot);
        fctx.scale(1, 0.5 + 0.45 * Math.sin(p.ph + sec * 2.6));
        fctx.beginPath(); fctx.moveTo(-p.sz, 0); fctx.quadraticCurveTo(0, -p.sz * 0.8, p.sz, 0); fctx.quadraticCurveTo(0, p.sz * 0.8, -p.sz, 0); fctx.fill();
        fctx.restore();
      } else if (p.kind === 'snow') {
        /* v12: 제8장 함경 — 눈보라 눈송이 (바람에 옆으로 날리는 작은 흰 점) */
        p.x += (p.vx + Math.sin(p.ph + sec * 1.6) * 18) * dt / 1000;
        p.y += (p.vy + Math.cos(p.ph + sec * 1.3) * 8) * dt / 1000;
        if (p.x < -18) { p.x = W + 14; p.y = Math.random() * H * 0.6; }
        if (p.y > H + 12) { p.y = -10; p.x = Math.random() * (W + 40); }
        var sw = 0.65 + 0.35 * Math.sin(p.ph + sec * 3.4);
        var sa = Math.max(0, p.a * sw) * sf;
        if (sf <= C.fgSafe.floor + 0.002) { zIn++; if (sa > zMaxA) zMaxA = sa; }   /* v12.5: 핵심 상자(배율 = floor) 안 입자만 계측 */
        fctx.globalAlpha = sa; fctx.fillStyle = '#eef4fb';
        fctx.beginPath(); fctx.arc(p.x, p.y, p.sz, 0, 6.283); fctx.fill();
      } else if (p.kind === 'ember') {
        p.x += (p.vx + Math.sin(p.ph + sec * 1.8) * 16) * dt / 1000;
        p.y += p.vy * dt / 1000;
        if (p.y < -16) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x > W + 20) p.x = -10; if (p.x < -20) p.x = W + 10;
        var tw = 0.55 + 0.45 * Math.sin(p.ph + sec * 9);
        fctx.globalAlpha = Math.max(0, p.a * tw); fctx.fillStyle = '#ff8a4a';
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, 6.283); fctx.fill();
        fctx.globalAlpha = Math.max(0, p.a * tw * 0.5); fctx.fillStyle = '#ffe0a8';
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r * 0.45, 0, 6.283); fctx.fill();
      } else {
        p.x += p.vx * dt / 1000; p.y += (p.vy + Math.sin(p.ph + sec) * 3) * dt / 1000;
        if (p.x > W + 10) { p.x = -8; p.y = Math.random() * H; }
        if (p.x < -10) { p.x = W + 8; p.y = Math.random() * H; }
        if (p.y < -6) p.y = H + 4; if (p.y > H + 6) p.y = -4;
        fctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.ph + sec * 2.2)) * sf;
        fctx.fillStyle = (C.par.chapter === 3) ? '#cfe2ee' : '#ffe3b8';
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, 6.283); fctx.fill();
      }
    }
    fctx.globalAlpha = 1;
    C.par.snowDimNow = zIn; C.par.snowDimMaxAlpha = +zMaxA.toFixed(3); C.par.snowDimPeakAlpha = Math.max(C.par.snowDimPeakAlpha || 0, zMaxA);
    C.par.drawCount = (C.par.drawCount || 0) + 1;
  }

  /* ---------------------------------------------------------------------
     v2 일체형 포즈 스왑 (몸·팔·손·무기 한 장) — 분리 무기 레이어 없음
     캐릭터별 공통 캔버스(발 중심·동일 배율)라 포즈만 바꾸면 몸이 튀지 않는다.
     ---------------------------------------------------------------------
     v11.1: 무깜빡임 포즈 스택 풀
     · 문제: 모션마다 <img>.src 에 대용량 WebP Data URI 를 덮어쓰면(재디코드·텍스처 업로드·리페인트)
       Android WebView(Z Fold7 Adreno)에서 모션이 나올 때마다 검정 화면이 깜빡였다.
     · 해결: 전투 진입 시 현재 무기·적의 모든 포즈를 같은 크기/위치의 <img> 레이어로 1회만 장착하고
       decode() 해 둔 뒤, 포즈 전환은 .on(opacity) 토글만으로 처리한다 → 전투 중 src 교체 0.
     · 계약 유지: #heroImg / #enemyImg 는 idle 레이어이자 상태 기준 엘리먼트
       (dataset.pose·weapon·poseFile, .hflip, --axt, src Data URI, naturalWidth, computed filter).
     --------------------------------------------------------------------- */
  var HERO_POOL_POSES = ['idle', 'parry', 'parry-high', 'parry-low', 'slash', 'slash-high', 'slash-low', 'dodge', 'guard', 'ult'];
  function decodePoolImg(img) {
    if (!img || typeof img.decode !== 'function') return;
    C.poolDecodeCalls = (C.poolDecodeCalls || 0) + 1;
    C.poolDecodePending = (C.poolDecodePending || 0) + 1;
    try {
      img.decode().then(function () { C.poolDecodePending = Math.max(0, (C.poolDecodePending || 1) - 1); },
        function () { C.poolDecodePending = Math.max(0, (C.poolDecodePending || 1) - 1); });
    } catch (e) { C.poolDecodePending = Math.max(0, (C.poolDecodePending || 1) - 1); }
  }
  /* 풀 빌드 시에만 src 를 쓴다(전투 중 모션 전환에는 절대 호출하지 않는다) — 같은 주소면 건너뛴다 */
  function setPoolSrc(img, file) {
    var url = BK.spriteURL(file);
    if (img.getAttribute('src') === url) return;
    img.setAttribute('src', url);
    C.poolSrcWrites = (C.poolSrcWrites || 0) + 1;
    decodePoolImg(img);
  }
  function makePoolLayer(cls, file) {
    var im = document.createElement('img');
    im.className = cls;
    im.alt = ''; im.draggable = false;
    im.setAttribute('data-pose-file', file);
    im.setAttribute('aria-hidden', 'true');
    setPoolSrc(im, file);
    return im;
  }
  function buildHeroPool(wid) {
    if (!D.heroWrap) return null;
    var prev = D.heroWrap.querySelectorAll('.hero-pose-layer');
    for (var p = 0; p < prev.length; p++) if (prev[p].parentNode) prev[p].parentNode.removeChild(prev[p]);
    var files = [], seen = {}, i, f;
    for (i = 0; i < HERO_POOL_POSES.length; i++) {
      f = BK.heroPoseFile ? BK.heroPoseFile(wid, HERO_POOL_POSES[i]) : BK.SPRITES.hero.poses[HERO_POOL_POSES[i]];
      if (f && !seen[f]) { seen[f] = 1; files.push(f); }
    }
    var idleFile = BK.heroPoseFile ? BK.heroPoseFile(wid, 'idle') : BK.SPRITES.hero.poses.idle;
    var layers = {};
    layers[idleFile] = D.heroImg;
    setPoolSrc(D.heroImg, idleFile);   /* idle 레이어는 #heroImg 그대로 — 전투 시작 시 1회만 */
    /* 풀 레이어는 #heroImg 바로 뒤(=.sc-glint 앞)에 끼워 넣어 DOM 순서를 유지한다 */
    var anchor = D.scGlint || null;
    for (i = 0; i < files.length; i++) {
      f = files[i];
      if (f === idleFile) continue;
      var im = makePoolLayer('hero-img hero-pose-layer', f);
      im.style.setProperty('--axt', BK.anchorShiftPct('hero', 'idle', true, wid).toFixed(2) + '%');
      D.heroWrap.insertBefore(im, anchor);
      layers[f] = im;
      decodePoolImg(im);
    }
    C.heroPool = { weapon: wid, idleFile: idleFile, files: files, layers: layers };
    C.heroLayer = null;
    C.poolHeroBuilds = (C.poolHeroBuilds || 0) + 1;
    return C.heroPool;
  }
  function buildEnemyPool(enemy) {
    var spr = enemy && enemy.sprite; if (!spr || !D.enemyBreath) return null;
    var prev = D.enemyBreath.querySelectorAll('.enemy-pose-layer');
    for (var p = 0; p < prev.length; p++) if (prev[p].parentNode) prev[p].parentNode.removeChild(prev[p]);
    var keys = Object.keys(spr.poses), layers = {}, i, k, f;
    var idleKey = spr.poses.idle ? 'idle' : keys[0];
    layers[idleKey] = D.enemyImg;
    setPoolSrc(D.enemyImg, spr.poses[idleKey]);
    D.enemyImg.setAttribute('data-pose-file', spr.poses[idleKey]);
    for (i = 0; i < keys.length; i++) {
      k = keys[i];
      if (k === idleKey) continue;
      f = spr.poses[k];
      var im = makePoolLayer('enemy-img enemy-pose-layer', f);
      im.style.setProperty('--axt', '0%');
      D.enemyBreath.appendChild(im);
      layers[k] = im;
      decodePoolImg(im);
    }
    C.enemyPool = { enemyId: enemy.id, idleKey: idleKey, layers: layers };
    C.enemyLayer = null;
    C.poolEnemyBuilds = (C.poolEnemyBuilds || 0) + 1;
    return C.enemyPool;
  }
  /* v11.1: posePop(.17s) 재시작 — 동기 리플로우(void offsetWidth) 없이 이미 끝난 애니메이션은 0초로 되감아 다시 재생 */
  function restartLayerPop(layer) {
    if (!layer) return;
    if (layer.classList.contains('pose-pop') && layer.getAnimations) {
      var anims = layer.getAnimations(), hit = false, i;
      for (i = 0; i < anims.length; i++) {
        if (anims[i] && anims[i].animationName === 'posePop') { try { anims[i].currentTime = 0; hit = true; } catch (e) {} }
      }
      if (hit) return;
    }
    layer.classList.add('pose-pop');
  }
  function setEnemyPose(pose) {
    var spr = C.enemy && C.enemy.sprite; if (!spr) return;
    var key = spr.poses[pose] ? pose : 'idle';
    if (C.enemyPose === key) return;
    C.enemyPose = key;
    var pool = C.enemyPool;
    if (!pool || pool.enemyId !== C.enemy.id) pool = buildEnemyPool(C.enemy);
    /* v3.1: 포즈별 불투명 몸통 중심을 앵커(스테이지 50%)에 맞춤 — 적 원본은 좌향(주인공 쪽)이라 반전 없음 */
    var axt = BK.anchorShiftPct(C.enemy.id, key, false).toFixed(2) + '%';
    D.enemyImg.dataset.pose = key;
    D.enemyImg.style.setProperty('--axt', axt);
    /* v11.1: 표시 레이어 전환 — src 교체 없이 미리 장착·decode 한 레이어의 .on(opacity) 만 토글 */
    var layer = (pool && pool.layers[key]) || D.enemyImg;
    if (layer !== D.enemyImg) {
      layer.style.setProperty('--axt', axt);
      layer.classList.add('on');
    }
    if (C.enemyLayer && C.enemyLayer !== layer) C.enemyLayer.classList.remove('on', 'pose-pop');
    if (C.enemyLayer !== layer) C.poolLayerSwaps = (C.poolLayerSwaps || 0) + 1;
    C.enemyLayer = layer;
    D.enemyImg.classList.toggle('pool-hidden', layer !== D.enemyImg);
    restartLayerPop(layer);
  }
  function setHeroPoseNow(pose, flip) {
    var wid = currentWeaponId();
    /* v8: 무기별 포즈 파일 — 환도는 기존 SPRITES.hero.poses 그대로, 쌍단도·예도는 HERO_WEAPON_POSES(HERO_POSE_FALLBACK 으로 dodge→idle 대체) */
    var file = BK.heroPoseFile ? BK.heroPoseFile(wid, pose) : (BK.SPRITES.hero.poses[pose] || BK.SPRITES.hero.poses.idle);
    var key = wid + ':' + pose;
    var pool = C.heroPool;
    if (!pool || pool.weapon !== wid) pool = buildHeroPool(wid);
    if (C.heroPoseKey !== key) {
      C.heroPoseKey = key;
      C.heroPose = pose;
      D.heroImg.dataset.pose = pose;
      D.heroImg.dataset.weapon = wid;
      D.heroImg.dataset.poseFile = file;
    }
    D.heroImg.classList.toggle('hflip', !!flip);
    D.heroWrap.dataset.weapon = wid;
    /* v3.1: 반전 여부에 따라 포즈 앵커 부호가 바뀐다 — 좌하단 앵커에 몸통 중심을 고정 (v8: 무기별 실측 앵커) */
    var axt = BK.anchorShiftPct('hero', pose, !!flip, wid).toFixed(2) + '%';
    D.heroImg.style.setProperty('--axt', axt);
    /* v11.1: 표시 레이어 전환 — src 교체 없이 미리 장착·decode 한 레이어의 .on(opacity) 만 토글(idle 은 #heroImg 그대로) */
    var layer = (pool && pool.layers[file]) || D.heroImg;
    if (layer !== D.heroImg) {
      layer.style.setProperty('--axt', axt);
      layer.classList.toggle('hflip', !!flip);
      layer.classList.add('on');
    }
    if (C.heroLayer && C.heroLayer !== layer) C.heroLayer.classList.remove('on');
    if (C.heroLayer !== layer) C.poolLayerSwaps = (C.poolLayerSwaps || 0) + 1;
    C.heroLayer = layer;
    D.heroImg.classList.toggle('pool-hidden', layer !== D.heroImg);
  }
  function applyHeroPose() {
    var pose = BK.heroPoseFor({ phase: C.phase, transient: C.heroTransient, blocking: C.blocking });
    /* v3.1: 주인공 원본은 좌향 — 왼쪽(34~42%)에 서서 적(중앙)을 향하도록 기본을 우향 반전(true) */
    setHeroPoseNow(pose, pose === C.heroTransient ? C.heroTransientFlip : true);
  }
  /* v10.2: 모션 잔류(hold) — 이전 잔류 타이머를 즉시 취소하고 새 자세를 0ms로 교체한다(연속 입력 즉시 캔슬).
     ms 는 시각 포즈 잔류 시간(게임 판정·쿨다운과 무관) · kind: parry/slash/dodge/guardRelease/hissatsu/pakang/execution */
  /* v10.2: 진행 중인 모션 잔류를 즉시 취소(교체·막기·필살·피격 등) — 취소 기록을 남긴다 */
  function cancelHeroHold(by) {
    clearTimeout(C.heroTransientTimer);
    if (C.heroHold && !C.heroHold.endedAt) {
      C.heroHold.canceledAt = Math.round(C.gt); C.heroHold.canceledBy = by || 'motion';
      C.lastCanceled = { seq: C.heroHold.seq, kind: C.heroHold.kind, pose: C.heroHold.pose, ms: C.heroHold.ms, at: C.heroHold.at, canceledAt: C.heroHold.canceledAt, canceledBy: C.heroHold.canceledBy, remainAtCancel: Math.max(0, Math.round(C.heroHold.expires - C.gt)) };
    }
    C.heroHold = null;
  }
  function heroTransientPose(pose, ms, dir, kind) {
    cancelHeroHold(kind || 'motion');
    C.heroTransient = pose;
    C.heroTransientFlip = dir ? BK.poseFlip('hero', pose, dir) : false;
    var msn = Math.round(ms || 0);
    C.heroHoldSeq = (C.heroHoldSeq || 0) + 1;
    C.heroHold = msn > 0 ? { seq: C.heroHoldSeq, kind: kind || 'motion', pose: pose, ms: msn, at: Math.round(C.gt), expires: Math.round(C.gt + msn), dir: dir || '', flip: !!C.heroTransientFlip, endedAt: 0, canceledAt: 0, canceledBy: '' } : null;
    if (C.heroHold) {
      C.heroHoldCount = (C.heroHoldCount || 0) + 1;
      C.lastHeroHold = { seq: C.heroHold.seq, kind: C.heroHold.kind, pose: pose, ms: msn, at: C.heroHold.at, dir: dir || '' };
    }
    applyHeroPose();
    if (msn > 0) {
      var seq = C.heroHoldSeq;
      C.heroTransientTimer = setTimeout(function () {
        if (C.phase === 'hissatsu' || C.phase === 'won' || C.phase === 'lost' || C.phase === 'executionFx') return;
        if (C.heroHold && C.heroHold.seq === seq && !C.heroHold.endedAt) C.heroHold.endedAt = Math.round(C.gt);
        C.heroTransient = null; C.heroTransientFlip = false;
        C.heroHold = null;
        applyHeroPose();
      }, msn);
    }
  }
  function clearHeroTransient() {
    cancelHeroHold('clear');
    C.heroTransient = null; C.heroTransientFlip = false;
    applyHeroPose();
  }

  /* ---------------------------------------------------------------------
     v3 4분면 격자 모서리 가이드 — 전투 첫 진입·예고 시 은은한 힌트,
     홀드 중인 분면은 한지 먹빛 선으로 막기 표시, 붉은 강타는 좌/우 회피 방향(◀ ▶) 강조
     --------------------------------------------------------------------- */
  function refreshGuide() {
    var tel = C.active && !C.paused && (C.phase === 'telegraph' || C.phase === 'strike') && C.hit && !C.hit.resolved;
    var show = C.active && !C.paused && (C.gt < C.guideUntil || tel || !!C.holdQuad);
    var sig = (show ? 1 : 0) + '|' + (tel ? (C.hit.seq + ':' + C.hit.dir + ':' + (C.hit.heavy ? 1 : 0)) : '') + '|' + (C.holdQuad || '');
    if (sig === C.guideSig) return;
    C.guideSig = sig;
    D.quadGuide.classList.toggle('show', show);
    D.quadGuide.classList.toggle('heavy', !!(tel && C.hit.heavy));
    var hints = tel ? BK.quadHintsFor(C.hit.dir, C.hit.heavy) : [];
    BK.QUADS.forEach(function (q) {
      var n = QUAD_EL[q]; if (!n) return;
      var on = hints.indexOf(q) >= 0;
      n.classList.toggle('on', on);
      n.classList.toggle('heavy', !!(on && tel && C.hit.heavy));
      n.classList.toggle('hold', C.holdQuad === q);
    });
  }

  /* 히어로 자세 클래스(이동·기울기) — 포즈 이미지와 별개로 짧은 반동/전진을 담당 */
  function heroPose(cls, ms) {
    clearTimeout(C.heroPoseTimer);
    /* v8: 무기 클래스(wp-hwando / wp-ssangdando / wp-yedo) 상시 부착 — CSS 가 무기별 모션 키프레임을 고른다 */
    var mcls = currentMotion().cls;
    var base = 'hero-wrap ' + mcls;
    var want = base + (cls ? ' ' + cls : '');
    /* v6.2: 같은 공격 클래스가 연속으로 와도 키프레임(예비숙임→베기→복귀)이 처음부터 다시 돈다
       v11.1: 동기 리플로우(void offsetWidth) 대신 Web Animations 로 0초 시크 재시작(연속 같은 방향 모션 유지).
       애니메이션이 없는 정적 자세(dodge·block 등)는 기존 폴백 경로를 그대로 쓴다. */
    if (D.heroWrap.className === want && cls) {
      var restarted = false;
      try {
        var anims = D.heroWrap.getAnimations ? D.heroWrap.getAnimations() : [];
        for (var ai = 0; ai < anims.length; ai++) {
          if (anims[ai] && anims[ai].animationName) { anims[ai].currentTime = 0; restarted = true; }
        }
      } catch (e) {}
      if (!restarted) { D.heroWrap.className = base; void D.heroWrap.offsetWidth; }
    }
    D.heroWrap.className = want;
    if (ms > 0) {
      C.heroPoseTimer = setTimeout(function () {
        if (C.phase === 'block' || C.blocking) return;
        D.heroWrap.className = 'hero-wrap ' + currentMotion().cls;
      }, ms);
    }
  }

  /* v11.1: 수묵 잔상 — 현재 표시 중인 포즈 레이어(이미 디코드된 같은 Data URI)를 복제해 재디코드 0 */
  function spawnHeroGhost() {
    var src = C.heroLayer || D.heroImg;
    var g = src.cloneNode(false);
    g.removeAttribute('id'); g.removeAttribute('data-pose'); g.removeAttribute('aria-hidden');
    g.className = 'ghost hero-ghost' + (src.classList.contains('hflip') ? ' hflip' : '');
    g.style.animation = 'ghostFadeHero .26s ease-out forwards';
    D.stageCol.appendChild(g);
    setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 300);
  }
  function spawnEnemyGhost() {
    var r = localRect(D.enemyWrap);
    var src = C.enemyLayer || D.enemyImg;
    var g = src.cloneNode(false);
    g.removeAttribute('id'); g.removeAttribute('data-pose'); g.removeAttribute('aria-hidden');
    g.className = 'ghost enemy-ghost' + (src.classList.contains('hflip') ? ' hflip' : '');
    g.style.position = 'absolute'; g.style.left = r.x + 'px'; g.style.top = r.y + 'px';
    g.style.width = r.w + 'px'; g.style.height = r.h + 'px';
    D.stageCol.appendChild(g);
    setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 300);
  }

  /* ---------------------------------------------------------------------
     좌표 (스테이지 컬럼 로컬)
     --------------------------------------------------------------------- */
  function localRect(node) {
    var sr = D.stageCol.getBoundingClientRect();
    var r = node.getBoundingClientRect();
    return { x: r.left - sr.left, y: r.top - sr.top, w: r.width, h: r.height, cx: r.left - sr.left + r.width / 2, cy: r.top - sr.top + r.height / 2 };
  }
  function enemyCenter() {
    var r = localRect(D.enemyWrap);
    return { x: r.cx, y: r.y + r.h * 0.46 };
  }
  function contactPoint() {
    var r = localRect(D.enemyWrap);
    /* v3.1: 주인공이 왼쪽에 서므로 교전점은 적 몸통의 왼쪽 앞(주인공 쪽) */
    return { x: r.cx - r.w * 0.15, y: r.y + r.h * 0.44 };
  }
  /* v6.2: 주인공 검끔이 적을 향해 뻗은 지점 — 연쇄 집중선·기운 응축 중심 */
  function bladeTipPoint() {
    var hr = localRect(D.heroWrap);
    var hx = hr.x + hr.w * 0.5, hy = hr.y + hr.h * 0.46;
    var ec = enemyCenter();
    return { x: hx + (ec.x - hx) * 0.58, y: hy + (ec.y - hy) * 0.5 };
  }

  /* ---------------------------------------------------------------------
     캔버스 FX: 파티클 · 수묵 궤적 · 예고 호
     --------------------------------------------------------------------- */
  function resizeCanvas() {
    var r = D.stageCol.getBoundingClientRect();
    C.cw = Math.max(1, r.width); C.ch = Math.max(1, r.height);
    C.dpr = Math.min(2, window.devicePixelRatio || 1);
    D.fx.width = Math.round(C.cw * C.dpr); D.fx.height = Math.round(C.ch * C.dpr);
    ctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
    /* v4.2: 드래그 궤적 캔버스는 전투 화면 전체 크기 */
    if (D.dragFx && dctx) {
      var ar = D.arena.getBoundingClientRect();
      C.dw = Math.max(1, ar.width); C.dh = Math.max(1, ar.height);
      D.dragFx.width = Math.round(C.dw * C.dpr); D.dragFx.height = Math.round(C.dh * C.dpr);
      dctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
    }
    /* v6.2: 살아 있는 배경 캔버스 — 표시 이미지 박스(.bg) 크기에 맞춘다 */
    resizeAmbient();
    if (C.ambient) seedAmbient();
    if (C.par) resizeForeground();   /* v10: 전경 패럴랙스 캔버스도 같은 크기로 */
    var ewrap = D.enemyWrap.getBoundingClientRect();
    C.enemyH = ewrap.height || 320; C.enemyW = ewrap.width || 320;
    C.heroH = D.heroWrap.getBoundingClientRect().height || 360;
    /* v13.1.1: 대치(좌하단 전경 ↔ 우상단 후경)·HUD 상단/하단 실측 배치 — 아래 모든 좌표의 기준 */
    layoutDuel();
    C.enemyH = D.enemyWrap.offsetHeight || C.enemyH || 320; C.enemyW = D.enemyWrap.offsetWidth || C.enemyW || 320;
    C.heroH = D.heroWrap.offsetHeight || C.heroH || 360;
    C.tgTopPx = Math.round((C.duel.ecBottom || 60) + 10);
    C.tgTopPct = +(C.tgTopPx / Math.max(1, C.ch) * 100).toFixed(2);
    C.headZoneBottomPct = C.tgTopPct;
    refreshFgSafeZones();   /* v12.5: 크기 변경 뒤 안전 구역 재측정 */
  }
  function spawnSparks(pt, n, gold) {
    var cols = gold ? ['#fff8e6', '#ffe4a8', '#ffffff', '#f2c274'] : ['#fff3d9', '#ffd28a', '#ffffff'];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = 130 + Math.random() * 430;
      C.parts.push({
        x: pt.x, y: pt.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70, g: 640,
        life: 0.2 + Math.random() * 0.32, born: C.gt, col: cols[i % cols.length], w: 1 + Math.random() * 1.6
      });
    }
  }
  function addInkArc(cx, cy, r, a0, a1, thick, color, alpha, life) {
    C.trails.push({ type: 'arc', cx: cx, cy: cy, r: r, a0: a0, a1: a1, thick: thick, color: color, alpha: alpha, born: C.gt, life: life || 260 });
  }
  function addInkLine(x0, y0, x1, y1, thick, color, alpha, life) {
    C.trails.push({ type: 'line', x0: x0, y0: y0, x1: x1, y1: y1, thick: thick, color: color, alpha: alpha, born: C.gt, life: life || 240 });
  }
  /* v6.2: 수묵 스미어 잔상 — 궤적 뒤로 밀려나는 반투명 붓자국 2~3겹(먹빛 바탕·옅은 외곽·한지/은빛 심) */
  function addSmearArcs(cx, cy, r, a0, a1, thick, gold, life) {
    var span = a1 - a0;
    var trail = span >= 0 ? 1 : -1;
    var specs = BK.smearSpecs({ life: life || BK.SMEAR.LIFE_MS, trail: trail });
    for (var i = 0; i < specs.length; i++) {
      var s = specs[i];
      C.trails.push({
        type: 'arc', cx: cx, cy: cy, r: r + s.rShift,
        a0: a0 + s.aShift * trail, a1: a1 + s.aShift * trail * 0.4,
        thick: Math.max(3, thick * s.thickMul), color: BK.smearColor(s.tone, !!gold),
        alpha: s.alphaMul * (gold ? 0.95 : 0.8), born: C.gt + s.delay, life: s.life,
        smear: true, focus: false
      });
    }
    C.smearCount = (C.smearCount || 0) + 1;
    C.smearLastAt = Math.round(C.gt);
  }
  /* v6.2: 적 공격(강타 포함) 궤적에도 스미어 잔상 — startStrike 순간 */
  function enemyStrikeSmear(hit) {
    if (!hit) return;
    var pose = POSE[hit.dir]; if (!pose) return;
    var er = localRect(D.enemyWrap);
    var cx = er.cx, cy = er.y + er.h * 0.44;
    var R = C.enemyH * 0.38;
    if (hit.dir === 'THRUST') {
      var tip = pose.strike.tip * Math.PI / 180;
      var ex = cx + Math.cos(tip) * R * 1.02, ey = cy + Math.sin(tip) * R * 1.02;
      addInkLine(cx, cy, ex, ey, hit.heavy ? 18 : 13, hit.heavy ? '#ffd6b0' : '#fbf2dc', 0.55, 170);
      addInkLine(cx + Math.cos(tip) * R * 0.15, cy + Math.sin(tip) * R * 0.15, cx + Math.cos(tip) * R * 0.86, cy + Math.sin(tip) * R * 0.86, hit.heavy ? 8 : 6, '#14130f', 0.35, 190);
    } else {
      var a0 = pose.wind.tip * Math.PI / 180, a1 = pose.strike.tip * Math.PI / 180;
      addInkArc(cx, cy, R, a0, a1, hit.heavy ? 24 : 18, hit.heavy ? '#fff1dc' : '#fbf2dc', 0.5, 180);
      addSmearArcs(cx, cy, R, a0, a1, hit.heavy ? 22 : 16, hit.heavy, 180);
    }
    C.smearLastAt = Math.round(C.gt);
  }
  /* v6.2: 완벽 쳐내기 2연쇄+ — 칼끔 기운 응축 고리 + 은은한 수묵 외곽 집중선 */
  function addFocusCondense(chain, pt) {
    var c = pt || contactPoint();
    var spread = Math.max(110, Math.min(C.cw, C.ch) * 0.24);
    var specs = BK.focusLineSpecs(c.x, c.y, spread, chain);
    for (var i = 0; i < specs.length; i++) {
      var s = specs[i];
      C.trails.push({ type: 'line', x0: s.x0, y0: s.y0, x1: s.x1, y1: s.y1, thick: s.thick * 1.15, color: '#14130f', alpha: s.alpha * 0.5, born: C.gt, life: s.life, focus: true });
      C.trails.push({ type: 'line', x0: s.x0, y0: s.y0, x1: s.x1, y1: s.y1, thick: s.thick * 0.6, color: i % 3 === 0 ? '#ffe4a8' : '#f7eeda', alpha: s.alpha, born: C.gt + 12, life: s.life - 40, focus: true });
    }
    /* 칼끔에 모이는 기운 응축 고리 */
    addInkArc(c.x, c.y, Math.max(24, C.enemyH * 0.085), 0, Math.PI * 2, 5, '#ffdf9e', 0.68, 240);
    addInkArc(c.x, c.y, Math.max(34, C.enemyH * 0.12), 0, Math.PI * 2, 3, '#f7eeda', 0.48, 280);
    C.focusCount = (C.focusCount || 0) + 1;
    C.focusLastAt = Math.round(C.gt);
  }

  /* 히어로 베기 궤적: 화살표 각도(tip)에 맞춰 히어로 손 부근에서 호를 그린다 */
  function inkTrailFromHero(swipeDir, gold, scale) {
    var hr = localRect(D.heroWrap);
    var cx = hr.x + hr.w * 0.5, cy = hr.y + hr.h * 0.5;
    var R = hr.h * (0.4 + 0.07 * ((scale || 1) - 1));
    var tip = HERO_PAR_TIP[swipeDir] != null ? HERO_PAR_TIP[swipeDir] : 0;
    var half = 0.95;
    var a1 = tip * Math.PI / 180;
    var a0 = a1 - Math.sign(swipeDir === 'L' || swipeDir === 'UL' || swipeDir === 'DL' ? 1 : -1) * half * 2;
    var sx = swipeDir === 'L' || swipeDir === 'UL' || swipeDir === 'DL' ? 1 : -1;
    a0 = a1 - sx * half * 2;
    addInkArc(cx, cy, R, a0, a1, 26 * (scale || 1), '#fbf2dc', 0.92, 270);
    addInkArc(cx, cy, R + 3, a0 + 0.1 * sx, a1, 9 * (scale || 1), gold ? '#ffd88e' : '#14130f', 0.8, 280);
    /* v6.2: 수모 스미어 잔상 — 궤적 뒤에 3겹 붓자국 */
    addSmearArcs(cx, cy, R, a0, a1, 22 * (scale || 1), gold, 230);
  }
  function inkSlashFromHero(dir, gold, scale) {
    inkTrailFromHero(dir, gold, scale || 1.2);
    // 상대 쪽으로 뻗는 검선
    var e = enemyCenter();
    var hr = localRect(D.heroWrap);
    var sx = hr.x + hr.w * 0.5, sy = hr.y + hr.h * 0.46;
    addInkLine(sx, sy, e.x + (Math.random() * 30 - 15), e.y + (Math.random() * 30 - 15), 20 * (scale || 1.2), '#f7eeda', 0.9, 230);
    addInkLine(sx, sy, e.x, e.y, 8 * (scale || 1.2), gold ? '#ffd27a' : '#15140f', 0.75, 240);
  }
  /* v8: 무기별 베기 궤적 —
     환도: 절제된 균형 호(기본) · 쌍단도: 이중 교차 궤적(쌍베기 잔상)+짧은 이중 검선 · 예도: 큰 호+두꺼운 궤적+칼바람 잔상 2겹 */
  function inkWeaponSlashFromHero(dir, gold, scale) {
    var wid = currentWeaponId(), m = currentMotion();
    var sc = (scale || 1.2);
    inkTrailFromHero(dir, gold, sc * m.trailScale);
    var hr = localRect(D.heroWrap);
    var cx = hr.x + hr.w * 0.5, cy = hr.y + hr.h * 0.5;
    var R = hr.h * (0.4 + 0.07 * ((sc * m.trailScale) - 1));
    var tip = HERO_PAR_TIP[dir] != null ? HERO_PAR_TIP[dir] : 0;
    var a1 = tip * Math.PI / 180;
    var leftSweep = (dir === 'L' || dir === 'UL' || dir === 'DL');
    var sx = leftSweep ? 1 : -1;
    if (m.doubleTrail) {
      /* 쌍단도: 반대 방향으로 교차하는 두 번째 칼날 잔상 */
      addInkArc(cx, cy, R * 0.84, a1 + sx * 0.9, a1 - sx * 0.85, 16 * sc, gold ? '#ffd88e' : '#fbf2dc', 0.62, 210);
      addInkArc(cx, cy, R * 0.84 + 2, a1 + sx * 0.9, a1 - sx * 0.85, 6 * sc, '#14130f', 0.55, 230);
      C.doubleTrailCount = (C.doubleTrailCount || 0) + 1;
    }
    if (m.windArcs) {
      /* 예도: 큰 호 뒤에 밀려나는 칼바람 잔상 2겹(옅고 길게) */
      for (var i = 0; i < m.windArcs; i++) {
        var off = (i + 1) * 16;
        addInkArc(cx - off * 0.5, cy - off * 0.25, R * (1.05 + 0.09 * (i + 1)), a1 - sx * 0.25, a1 - sx * (2.0 + 0.15 * i),
          Math.max(5, (14 - i * 3) * sc), i === 0 ? '#fbf2dc' : '#14130f', 0.22 - i * 0.05, 420 + i * 80);
      }
      C.windArcCount = (C.windArcCount || 0) + (m.windArcs || 0);
    }
    var e = enemyCenter();
    var hx = hr.x + hr.w * 0.5, hy = hr.y + hr.h * 0.46;
    var lw = 20 * sc * m.trailThick / 1.2;
    addInkLine(hx, hy, e.x + (Math.random() * 30 - 15), e.y + (Math.random() * 30 - 15), lw, '#f7eeda', 0.9, 230);
    addInkLine(hx, hy, e.x, e.y, Math.max(5, lw * 0.4), gold ? '#ffd27a' : '#15140f', 0.75, 240);
    if (m.doubleTrail) addInkLine(hx, hy + 10, e.x - 10, e.y + 16, Math.max(4, lw * 0.45), '#f7eeda', 0.6, 190);
    C.lastWeaponFx = { weapon: wid, kind: m.doubleTrail ? 'double-cross' : (m.windArcs ? 'heavy-arc' : 'balanced-arc'),
      trailScale: m.trailScale, trailThick: m.trailThick, windArcs: m.windArcs, doubleTrail: !!m.doubleTrail, at: Math.round(C.gt) };
    C.weaponFxCount = (C.weaponFxCount || 0) + 1;
  }
  function inkSlashOnHero() {
    var hr = localRect(D.heroWrap);
    addInkLine(hr.x + hr.w * 0.9, hr.y + hr.h * 0.15, hr.x + hr.w * 0.1, hr.y + hr.h * 0.8, 16, '#b22c1f', 0.78, 260);
  }

  function drawArcTrail(tr, age) {
    var k = 1 - age / tr.life;
    var N = 20, i, u, a, wprof, w, ro, ri, pts = [];
    var span = tr.a1 - tr.a0;
    for (i = 0; i <= N; i++) {
      u = i / N;
      a = tr.a0 + span * u;
      wprof = Math.sin(Math.pow(u, 0.72) * Math.PI);
      w = tr.thick * wprof * (0.45 + 0.55 * k);
      ro = tr.r + w * 0.5; ri = Math.max(0, tr.r - w * 0.5);
      pts.push([Math.cos(a) * ro, Math.sin(a) * ro, Math.cos(a) * ri, Math.sin(a) * ri]);
    }
    ctx.beginPath();
    ctx.moveTo(tr.cx + pts[0][0], tr.cy + pts[0][1]);
    for (i = 1; i < pts.length; i++) ctx.lineTo(tr.cx + pts[i][0], tr.cy + pts[i][1]);
    for (i = pts.length - 1; i >= 0; i--) ctx.lineTo(tr.cx + pts[i][2], tr.cy + pts[i][3]);
    ctx.closePath();
    ctx.globalAlpha = Math.max(0, k) * tr.alpha;
    ctx.fillStyle = tr.color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  function drawLineTrail(tr, age) {
    var k = 1 - age / tr.life;
    var dx = tr.x1 - tr.x0, dy = tr.y1 - tr.y0, len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var N = 14, i, u, wprof, w, px, py, lx, ly, rx, ry;
    ctx.beginPath();
    for (i = 0; i <= N; i++) {
      u = i / N;
      wprof = Math.sin(Math.pow(u, 0.7) * Math.PI);
      w = tr.thick * wprof * (0.4 + 0.6 * k) * 0.5;
      px = tr.x0 + dx * u; py = tr.y0 + dy * u;
      lx = px + nx * w; ly = py + ny * w;
      if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
    }
    for (i = N; i >= 0; i--) {
      u = i / N;
      wprof = Math.sin(Math.pow(u, 0.7) * Math.PI);
      w = tr.thick * wprof * (0.4 + 0.6 * k) * 0.5;
      px = tr.x0 + dx * u; py = tr.y0 + dy * u;
      rx = px - nx * w; ry = py - ny * w;
      ctx.lineTo(rx, ry);
    }
    ctx.closePath();
    ctx.globalAlpha = Math.max(0, k) * tr.alpha;
    ctx.fillStyle = tr.color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  /* 적 공격 예고 호: 적 몸통 중심에서 휘두를 궤적을 미리 그려준다
     v13.1.1: 흰 실선 호가 '내가 스와이프할 방향'으로 오해되지 않도록, 적의 공격 궤적임이 분명한
     불씨빛 점선 호(강타는 붉은 점선)로 바꾼다. 노란 예고 화살표(스와이프 방향)와 색·선·모양 모두 다르다. */
  function drawSweepPreview() {
    var h = C.hit; if (!h) return;
    var pose = POSE[h.dir]; if (!pose) return;
    var er = localRect(D.enemyWrap);
    var hp = { x: er.cx, y: er.y + er.h * 0.44 };
    var R = C.enemyH * 0.36;
    var prog = clamp((C.gt - h.t0) / h.windup, 0, 1);
    var cur = pose.wind.tip + (pose.strike.tip - pose.wind.tip) * prog;
    var col = h.heavy ? '#ff7a5a' : '#f0a860';
    var col2 = h.heavy ? '#3a0d08' : '#1b110a';
    var tipNow = cur * Math.PI / 180;
    if (h.dir === 'THRUST') {
      var len = R * (0.3 + 0.75 * prog);
      var ex = hp.x + Math.cos(tipNow) * len, ey = hp.y + Math.sin(tipNow) * len;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = col2; ctx.lineWidth = 9; ctx.globalAlpha = 0.36;
      ctx.beginPath(); ctx.moveTo(hp.x, hp.y); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.globalAlpha = 0.82; ctx.setLineDash([13, 9]);
      ctx.beginPath(); ctx.moveTo(hp.x, hp.y); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.setLineDash([]);
      // 화살촉
      var ang = Math.atan2(ey - hp.y, ex - hp.x);
      ctx.fillStyle = col; ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.moveTo(ex + Math.cos(ang) * 16, ey + Math.sin(ang) * 16);
      ctx.lineTo(ex + Math.cos(ang + 2.5) * 13, ey + Math.sin(ang + 2.5) * 13);
      ctx.lineTo(ex + Math.cos(ang - 2.5) * 13, ey + Math.sin(ang - 2.5) * 13);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      return;
    }
    var a0 = pose.wind.tip * Math.PI / 180, a1 = cur * Math.PI / 180;
    var N = 26;
    ctx.save();
    ctx.lineCap = 'round';
    for (var pass = 0; pass < 2; pass++) {
      ctx.beginPath();
      for (var i = 0; i <= N; i++) {
        var u = i / N; var a = a0 + (a1 - a0) * u;
        var x = hp.x + Math.cos(a) * R, y = hp.y + Math.sin(a) * R;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.setLineDash(pass === 0 ? [] : [13, 9]);
      ctx.strokeStyle = pass === 0 ? col2 : col;
      ctx.lineWidth = pass === 0 ? 9 : 3.2;
      ctx.globalAlpha = pass === 0 ? 0.34 : 0.82;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // 궤적 끝 화살촉 (진행 방향)
    var dirSign = Math.sign(pose.strike.tip - pose.wind.tip) || 1;
    var tx = hp.x + Math.cos(a1) * R, ty = hp.y + Math.sin(a1) * R;
    var ta = a1 + dirSign * Math.PI / 2;
    ctx.fillStyle = col; ctx.globalAlpha = 0.95;
    ctx.beginPath();
    ctx.moveTo(tx + Math.cos(ta) * 17, ty + Math.sin(ta) * 17);
    ctx.lineTo(tx + Math.cos(ta + 2.5) * 14, ty + Math.sin(ta + 2.5) * 14);
    ctx.lineTo(tx + Math.cos(ta - 2.5) * 14, ty + Math.sin(ta - 2.5) * 14);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* v4.2: 실제 드래그 궤적 — 마우스/손가락으로 끄는 동안 캔버스에 짧고 얇은 한지·은빛 먹빛 선을 즉시 그린다.
     임계 거리(마우스 18px·터치 24px)를 넘으면 금빛으로 바뀌어 "인식됐다"는 신호를 준다. 놓은 뒤 180ms 동안 잔광. */
  function drawDragTrail() {
    var t = C.dragTrail;
    if (!dctx) return;
    if (!t) {
      if (C.dragDirty) { dctx.clearRect(0, 0, C.dw, C.dh); C.dragDirty = false; }
      return;
    }
    var now = C.gt, alpha = 1;
    if (!t.active) {
      alpha = 1 - (now - t.releaseAt) / 180;
      if (alpha <= 0) { C.dragTrail = null; dctx.clearRect(0, 0, C.dw, C.dh); C.dragDirty = false; return; }
    }
    dctx.clearRect(0, 0, C.dw, C.dh); C.dragDirty = true;
    var dx = t.x1 - t.x0, dy = t.y1 - t.y0, len = Math.hypot(dx, dy);
    var min = t.minLen || BK.SWIPE_MIN_MOUSE;
    var reached = len >= min;
    dctx.save();
    dctx.lineCap = 'round'; dctx.lineJoin = 'round';
    if (len > 1.5) {
      /* 은빛 후광(넓고 옅은 겹선 — shadowBlur 없이 가볍게) → 먹빛 바탕 → 한지·은빛 심 → 끝점 */
      dctx.globalAlpha = 0.18 * alpha; dctx.strokeStyle = reached ? '#ffe3b0' : '#f4ecd8'; dctx.lineWidth = 11;
      dctx.beginPath(); dctx.moveTo(t.x0, t.y0); dctx.lineTo(t.x1, t.y1); dctx.stroke();
      dctx.globalAlpha = 0.36 * alpha; dctx.strokeStyle = '#14130f'; dctx.lineWidth = 6;
      dctx.beginPath(); dctx.moveTo(t.x0, t.y0); dctx.lineTo(t.x1, t.y1); dctx.stroke();
      dctx.globalAlpha = (reached ? 0.94 : 0.74) * alpha; dctx.strokeStyle = reached ? '#ffe3b0' : '#f4ecd8'; dctx.lineWidth = reached ? 3 : 2.2;
      dctx.beginPath(); dctx.moveTo(t.x0, t.y0); dctx.lineTo(t.x1, t.y1); dctx.stroke();
      dctx.globalAlpha = 0.96 * alpha; dctx.fillStyle = reached ? '#ffe3b0' : '#f4ecd8';
      dctx.beginPath(); dctx.arc(t.x1, t.y1, reached ? 3.2 : 2.4, 0, Math.PI * 2); dctx.fill();
    } else {
      /* 누르는 순간의 은빛 고리 — "누름이 접수됐다"는 즉시 피드백 */
      dctx.globalAlpha = 0.82 * alpha; dctx.strokeStyle = '#f4ecd8'; dctx.lineWidth = 1.6;
      dctx.beginPath(); dctx.arc(t.x0, t.y0, 8, 0, Math.PI * 2); dctx.stroke();
      dctx.globalAlpha = 0.9 * alpha; dctx.fillStyle = '#f4ecd8';
      dctx.beginPath(); dctx.arc(t.x0, t.y0, 1.8, 0, Math.PI * 2); dctx.fill();
    }
    dctx.restore();
    dctx.globalAlpha = 1;
  }

  function drawFx() {
    ctx.clearRect(0, 0, C.cw, C.ch);
    if ((C.phase === 'telegraph' || C.phase === 'strike') && C.hit && !C.hit.resolved) drawSweepPreview();
    var now = C.gt, i;
    for (i = C.trails.length - 1; i >= 0; i--) {
      var tr = C.trails[i], age = now - tr.born;
      if (age >= tr.life) { C.trails.splice(i, 1); continue; }
      if (age < 0) continue;   /* v6.2: 스미어 지연 레이어(born > now) */
      if (tr.type === 'arc') drawArcTrail(tr, age); else drawLineTrail(tr, age);
    }
    for (i = C.parts.length - 1; i >= 0; i--) {
      var p = C.parts[i], ageS = (now - p.born) / 1000;
      if (ageS >= p.life) { C.parts.splice(i, 1); continue; }
      var x = p.x + p.vx * ageS, y = p.y + p.vy * ageS + 0.5 * p.g * ageS * ageS;
      var vxNow = p.vx, vyNow = p.vy + p.g * ageS;
      var k = 1 - ageS / p.life;
      ctx.globalAlpha = k;
      ctx.strokeStyle = p.col;
      ctx.lineWidth = p.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - vxNow * 0.018, y - vyNow * 0.018);
      ctx.stroke();
    }
    drawDragTrail();
    ctx.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------------
     v6.2: 살아 있는 사극 배경 — #bgFx 캔버스 (이미지 박스 .bg 좌표계 · 신규 이미지 0장 · 절차적)
     · 제1장 경기(밤 산채): 피어오르는 모닥불/안개 연기 · 대각선 빗줄기 · 빗방울 파문 · 먼 횃불 깜빡임 · 불티
     · 제2장 충청(해 질 녘 주막): 흩날리는 낙엽 · 노을 먼지/햇살 티클 · 처마 호롱불 깜빡임 · 살랑이는 바람 공기 · 굴뚝 연기
     · HUD·예고·캐릭터 위를 침범하지 않음(.bg 안의 캔버스) · prefers-reduced-motion 이면 정지 · 파티클 60개 내외 경량
     --------------------------------------------------------------------- */
  var AMB_SPR = null;
  function ambSprites() {
    if (AMB_SPR) return AMB_SPR;
    function glow(size, r, g, b) {
      var cv = document.createElement('canvas'); cv.width = size; cv.height = size;
      var c = cv.getContext('2d');
      var gd = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      gd.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',1)');
      gd.addColorStop(0.32, 'rgba(' + r + ',' + g + ',' + b + ',0.55)');
      gd.addColorStop(0.68, 'rgba(' + r + ',' + g + ',' + b + ',0.14)');
      gd.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
      c.fillStyle = gd; c.fillRect(0, 0, size, size);
      return cv;
    }
    AMB_SPR = {
      smoke: glow(128, 228, 232, 238),
      smokeWarm: glow(128, 214, 198, 176),
      dust: glow(32, 255, 226, 168),
      bokeh: glow(64, 255, 208, 132),
      lantern: glow(128, 255, 158, 74),
      torch: glow(64, 255, 186, 92),
      ember: glow(16, 255, 214, 140),
      /* v7: 제3장 새벽 해무 · 수면 반짝임 · 물보라 */
      mist: glow(256, 216, 228, 238),
      glint: glow(16, 226, 240, 255),
      droplet: glow(12, 232, 242, 250)
    };
    return AMB_SPR;
  }
  function ambReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function initAmbient(chapter) {
    var spec = BK.ambientSpec(chapter);
    C.ambient = {
      chapter: spec.chapter, mode: spec.id, spec: spec, reduced: ambReduced(),
      rain: [], ripples: [], smoke: [], embers: [], dust: [], bokeh: [], leaves: [], wind: [], mist: [], glints: [], spray: [], snow: [],
      lastTs: 0, draws: 0, lastDrawAt: 0, rippleAcc: 0, t: 0, seeded: false
    };
    resizeAmbient();
    seedAmbient();
  }
  function resizeAmbient() {
    if (!D.bg || !D.bgFx || !bctx) return;
    var br = D.bg.getBoundingClientRect();
    C.bw = Math.max(1, br.width); C.bh = Math.max(1, br.height);
    D.bgFx.width = Math.round(C.bw * C.dpr); D.bgFx.height = Math.round(C.bh * C.dpr);
    bctx.setTransform(C.dpr, 0, 0, C.dpr, 0, 0);
  }
  function seedAmbient() {
    var am = C.ambient;
    if (!am) return;
    am.rain = []; am.ripples = []; am.smoke = []; am.embers = []; am.dust = []; am.bokeh = []; am.leaves = []; am.wind = []; am.mist = []; am.glints = []; am.spray = []; am.snow = [];
    am.seeded = true;
    if (am.reduced) return;
    var W = C.bw || 390, H = C.bh || 844, sp = am.spec, i;
    var bg = BK.AMBIENT_BG[am.chapter];
    if (am.mode === 'night-rain') {
      for (i = 0; i < sp.rain; i++) {
        am.rain.push({ x: Math.random() * W * 1.3 - W * 0.1, y: Math.random() * H, len: 12 + Math.random() * 22, sp: 620 + Math.random() * 520, a: 0.07 + Math.random() * 0.16, w: 0.7 + Math.random() * 0.8 });
      }
      var tp = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      am.glowPt = tp;
      for (i = 0; i < sp.smoke; i++) {
        var fromTorch = i < 3;
        var p = fromTorch ? { x: tp.x + (Math.random() - 0.5) * 16, y: tp.y - 16 - Math.random() * 14 }
          : BK.coverPoint(0.16 + Math.random() * 0.66, 0.60 + Math.random() * 0.18, W, H, bg.nw, bg.nh, bg.px, bg.py);
        am.smoke.push({
          x: p.x, y: p.y, age: Math.random() * 6000, life: 5200 + Math.random() * 3200,
          size: fromTorch ? 34 + Math.random() * 26 : 54 + Math.random() * 46,
          rise: fromTorch ? 90 + Math.random() * 50 : 46 + Math.random() * 44,
          sway: 8 + Math.random() * 14, ph: Math.random() * 6.28, a: fromTorch ? 0.08 + Math.random() * 0.05 : 0.05 + Math.random() * 0.045,
          warm: fromTorch
        });
      }
      for (i = 0; i < sp.embers; i++) {
        am.embers.push({ x: tp.x + (Math.random() - 0.5) * 10, y: tp.y, age: Math.random() * 1600, life: 1300 + Math.random() * 900, dx: (Math.random() - 0.5) * 22, sp: 30 + Math.random() * 26, r: 1 + Math.random() * 1.3, ph: Math.random() * 6.28 });
      }
    } else if (am.mode === 'dusk-tavern') {
      var lpt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      am.glowPt = lpt;
      for (i = 0; i < sp.leaves; i++) {
        am.leaves.push({ x: Math.random() * W, y: Math.random() * H, vx: -(16 + Math.random() * 22), vy: 26 + Math.random() * 26, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.4, sz: 3.6 + Math.random() * 3.4, ph: Math.random() * 6.28, col: ['#a8743c', '#8a5a2c', '#c08a46', '#96652f'][i % 4], a: 0.42 + Math.random() * 0.26 });
      }
      for (i = 0; i < sp.dust; i++) {
        am.dust.push({ x: W * (0.16 + Math.random() * 0.82), y: H * (0.08 + Math.random() * 0.62), vx: -(3 + Math.random() * 9), vy: -(2 + Math.random() * 7), r: 0.9 + Math.random() * 1.6, a: 0.28 + Math.random() * 0.42, ph: Math.random() * 6.28, tw: 0.9 + Math.random() * 1.9 });
      }
      for (i = 0; i < sp.bokeh; i++) {
        am.bokeh.push({ x: W * (0.5 + Math.random() * 0.44), y: H * (0.12 + Math.random() * 0.36), vx: -(2 + Math.random() * 5), vy: -(1 + Math.random() * 4), r: 14 + Math.random() * 22, a: 0.05 + Math.random() * 0.07, ph: Math.random() * 6.28, tw: 0.5 + Math.random() * 0.8 });
      }
      for (i = 0; i < sp.wind; i++) {
        am.wind.push({ x: Math.random() * W, y: H * (0.16 + Math.random() * 0.56), len: 110 + Math.random() * 110, sp: 16 + Math.random() * 20, a: 0.055 + Math.random() * 0.05, amp: 5 + Math.random() * 7, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.smoke; i++) {
        var cp = BK.coverPoint(0.29 + (Math.random() - 0.5) * 0.05, 0.30 + Math.random() * 0.03, W, H, bg.nw, bg.nh, bg.px, bg.py);
        am.smoke.push({ x: cp.x, y: cp.y, age: Math.random() * 5000, life: 4600 + Math.random() * 2600, size: 40 + Math.random() * 34, rise: 70 + Math.random() * 44, sway: 8 + Math.random() * 12, ph: Math.random() *6.28, a: 0.05 + Math.random() * 0.04, warm: true });
      }
    } else if (am.mode === 'coast-breeze') {
      /* v9: 제4장 경상 — 해안 읍성 바닷바람: 바다에서 부는 긴 바람결 · 날리는 티끌 · 마른 풍씨 · 먼 바다 반짝임 */
      am.glowPt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      for (i = 0; i < sp.wind; i++) {
        am.wind.push({ x: Math.random() * W * 1.2, y: H * (0.18 + Math.random() * 0.52), len: 90 + Math.random() * 120, sp: 34 + Math.random() * 34, a: 0.05 + Math.random() * 0.055, amp: 4 + Math.random() * 6, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.dust; i++) {
        am.dust.push({ x: W * (0.02 + Math.random() * 1.0), y: H * (0.10 + Math.random() * 0.72), vx: 4 + Math.random() * 11, vy: -2 + Math.random() * 4, r: 0.8 + Math.random() * 1.5, a: 0.20 + Math.random() * 0.34, ph: Math.random() * 6.28, tw: 0.9 + Math.random() * 1.9 });
      }
      for (i = 0; i < sp.leaves; i++) {
        am.leaves.push({ x: Math.random() * W, y: Math.random() * H, vx: 24 + Math.random() * 30, vy: 10 + Math.random() * 22, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.8, sz: 3.2 + Math.random() * 3.0, ph: Math.random() * 6.28, col: ['#c9b072', '#a98f52', '#d8c58c', '#9c8348'][i % 4], a: 0.36 + Math.random() * 0.24 });
      }
      var seaTop = 0.31, seaBot = 0.46;
      for (i = 0; i < sp.glints; i++) {
        am.glints.push({ x: W * (0.34 + Math.random() * 0.64), y: H * (seaTop + Math.random() * (seaBot - seaTop)), r: 1.2 + Math.random() * 1.8, a: 0.20 + Math.random() * 0.34, ph: Math.random() * 6.28, tw: 1.4 + Math.random() * 2.4 });
      }
    } else if (am.mode === 'canyon-ember') {
      /* v10: 제5장 강원 — 서늘한 바위 협곡: 화덕 불씨 · 모닥불 연기 · 산바람 · 낙엽 · 계곡 안개 · 티끌 */
      am.glowPt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      var gp5 = am.glowPt;
      for (i = 0; i < sp.embers; i++) {
        am.embers.push({ x: gp5.x + (Math.random() - 0.5) * 22, y: gp5.y + Math.random() * 8, age: Math.random() * 1800, life: 1400 + Math.random() * 1200, dx: (Math.random() - 0.5) * 40, sp: 28 + Math.random() * 34, r: 1 + Math.random() * 1.5, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.smoke; i++) {
        am.smoke.push({ x: gp5.x + (Math.random() - 0.5) * 18, y: gp5.y - 18 - Math.random() * 14, age: Math.random() * 5000, life: 4800 + Math.random() * 2800, size: 40 + Math.random() * 36, rise: 90 + Math.random() * 50, sway: 10 + Math.random() * 16, ph: Math.random() * 6.28, a: 0.07 + Math.random() * 0.05, warm: true });
      }
      for (i = 0; i < sp.mist; i++) {
        am.mist.push({ x: W * (-0.15 + Math.random() * 1.2), y: H * (0.30 + Math.random() * 0.22), w: W * (0.44 + Math.random() * 0.5), h: H * (0.05 + Math.random() * 0.07), sp: 4 + Math.random() * 6, a: 0.05 + Math.random() * 0.06, ph: Math.random() * 6.28, period: 6 + Math.random() * 4 });
      }
      for (i = 0; i < sp.wind; i++) {
        am.wind.push({ x: Math.random() * W * 1.2, y: H * (0.10 + Math.random() * 0.46), len: 90 + Math.random() * 120, sp: 28 + Math.random() * 30, a: 0.05 + Math.random() * 0.05, amp: 5 + Math.random() * 7, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.leaves; i++) {
        am.leaves.push({ x: Math.random() * W, y: Math.random() * H, vx: 18 + Math.random() * 26, vy: 18 + Math.random() * 24, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.6, sz: 3.4 + Math.random() * 3.2, ph: Math.random() * 6.28, col: ['#a8743c', '#8a5a2c', '#c08a46', '#6f5230'][i % 4], a: 0.4 + Math.random() * 0.24 });
      }
      for (i = 0; i < sp.dust; i++) {
        am.dust.push({ x: W * (0.02 + Math.random()), y: H * (0.10 + Math.random() * 0.66), vx: 6 + Math.random() * 12, vy: -2 + Math.random() * 4, r: 0.8 + Math.random() * 1.5, a: 0.20 + Math.random() * 0.32, ph: Math.random() * 6.28, tw: 0.9 + Math.random() * 1.9 });
      }
    } else if (am.mode === 'frontier-dusk') {
      /* v12: 제7장 평안 — 해 질 녘 국경: 마른 갈대·먼 노을 티끌·봉수대 불씨·들바람·연기 */
      am.glowPt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      var gp7 = am.glowPt;
      for (i = 0; i < sp.embers; i++) {
        am.embers.push({ x: gp7.x + (Math.random() - 0.5) * 18, y: gp7.y + Math.random() * 8, age: Math.random() * 1600, life: 1300 + Math.random() * 1000, dx: (Math.random() - 0.5) * 34, sp: 24 + Math.random() * 28, r: 1 + Math.random() * 1.4, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.smoke; i++) am.smoke.push({ x: gp7.x + (Math.random() - 0.5) * 14, y: gp7.y - 14 - Math.random() * 12, age: Math.random() * 4600, life: 4400 + Math.random() * 2600, size: 32 + Math.random() * 30, rise: 84 + Math.random() * 44, sway: 10 + Math.random() * 14, ph: Math.random() * 6.28, a: 0.06 + Math.random() * 0.045, warm: true });
      for (i = 0; i < sp.mist; i++) am.mist.push({ x: W * (-0.15 + Math.random() * 1.2), y: H * (0.30 + Math.random() * 0.22), w: W * (0.44 + Math.random() * 0.5), h: H * (0.05 + Math.random() * 0.07), sp: 4 + Math.random() * 6, a: 0.05 + Math.random() * 0.055, ph: Math.random() * 6.28, period: 6 + Math.random() * 4 });
      for (i = 0; i < sp.wind; i++) am.wind.push({ x: Math.random() * W * 1.2, y: H * (0.12 + Math.random() * 0.52), len: 100 + Math.random() * 110, sp: 26 + Math.random() * 28, a: 0.05 + Math.random() * 0.05, amp: 5 + Math.random() * 7, ph: Math.random() * 6.28 });
      for (i = 0; i < sp.leaves; i++) am.leaves.push({ x: Math.random() * W, y: Math.random() * H, vx: 22 + Math.random() * 28, vy: 16 + Math.random() * 22, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.6, sz: 3.6 + Math.random() * 3.2, ph: Math.random() * 6.28, col: ['#b08a54', '#8c6a3c', '#c9a468', '#7a5a34'][i % 4], a: 0.4 + Math.random() * 0.24 });
      for (i = 0; i < sp.dust; i++) am.dust.push({ x: Math.random() * W, y: H * (0.10 + Math.random() * 0.66), vx: 8 + Math.random() * 12, vy: -2 + Math.random() * 4, r: 0.8 + Math.random() * 1.5, a: 0.18 + Math.random() * 0.28, ph: Math.random() * 6.28, tw: 0.9 + Math.random() * 1.9 });
    } else if (am.mode === 'snow-blizzard') {
      /* v12: 제8장 함경 — 설산 밤 눈보라: 옆으로 몰아치는 눈송이 · 차가운 횃불 불티 · 설풍 · 얼음 티끌 */
      am.glowPt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      var gp8 = am.glowPt;
      for (i = 0; i < sp.snow; i++) {
        am.snow.push({ x: Math.random() * (W * 1.3) - W * 0.2, y: Math.random() * H, r: 0.9 + Math.random() * 2.0, vx: -(28 + Math.random() * 54), vy: 44 + Math.random() * 66, a: 0.30 + Math.random() * 0.42, ph: Math.random() * 6.28, w: 0.8 + Math.random() * 1.1 });
      }
      for (i = 0; i < sp.embers; i++) {
        am.embers.push({ x: gp8.x + (Math.random() - 0.5) * 18, y: gp8.y + Math.random() * 8, age: Math.random() * 1600, life: 1300 + Math.random() * 1000, dx: (Math.random() - 0.5) * 40, sp: 24 + Math.random() * 30, r: 1 + Math.random() * 1.5, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.wind; i++) am.wind.push({ x: Math.random() * W * 1.2, y: H * (0.10 + Math.random() * 0.56), len: 110 + Math.random() * 130, sp: 46 + Math.random() * 38, a: 0.06 + Math.random() * 0.055, amp: 6 + Math.random() * 8, ph: Math.random() * 6.28 });
      for (i = 0; i < sp.dust; i++) am.dust.push({ x: Math.random() * W, y: H * (0.10 + Math.random() * 0.72), vx: -(6 + Math.random() * 14), vy: 4 + Math.random() * 8, r: 0.8 + Math.random() * 1.4, a: 0.18 + Math.random() * 0.26, ph: Math.random() * 6.28, tw: 0.8 + Math.random() * 1.7 });
    } else if (am.mode === 'office-court') {
      /* v11: 제6장 황해 — 흐린 관아 외마당: 마른 낙엽 · 부는 바람 · 날리는 티끌 */
      am.glowPt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      for (i = 0; i < sp.wind; i++) {
        am.wind.push({ x: Math.random() * W * 1.2, y: H * (0.14 + Math.random() * 0.54), len: 100 + Math.random() * 120, sp: 24 + Math.random() * 28, a: 0.05 + Math.random() * 0.05, amp: 4 + Math.random() * 6, ph: Math.random() * 6.28 });
      }
      for (i = 0; i < sp.leaves; i++) {
        am.leaves.push({ x: Math.random() * W, y: Math.random() * H, vx: 22 + Math.random() * 28, vy: 16 + Math.random() * 22, rot: Math.random() * 6.28, rotV: (Math.random() - 0.5) * 2.6, sz: 3.4 + Math.random() * 3.2, ph: Math.random() * 6.28, col: ['#a8743c', '#8a5a2c', '#c08a46', '#6f5230'][i % 4], a: 0.4 + Math.random() * 0.24 });
      }
      for (i = 0; i < sp.dust; i++) {
        am.dust.push({ x: W * (0.02 + Math.random()), y: H * (0.10 + Math.random() * 0.66), vx: 6 + Math.random() * 12, vy: -2 + Math.random() * 4, r: 0.8 + Math.random() * 1.5, a: 0.16 + Math.random() * 0.26, ph: Math.random() * 6.28, tw: 0.9 + Math.random() * 1.9 });
      }
    } else {
      /* v7: 제3장 새벽 나루터 — 해무 띠 · 수면 반짝임 · 물보라 · 잔물결 */
      am.glowPt = BK.coverPoint(bg.fx, bg.fy, W, H, bg.nw, bg.nh, bg.px, bg.py);
      var waterTop = 0.50, waterBot = 0.96;
      for (i = 0; i < sp.mist; i++) {
        am.mist.push({ x: W * (-0.15 + Math.random() * 1.2), y: H * (0.40 + Math.random() * 0.26), w: W * (0.42 + Math.random() * 0.5), h: H * (0.05 + Math.random() * 0.07),
          sp: 5 + Math.random() * 7, a: 0.06 + Math.random() * 0.07, ph: Math.random() * 6.28, period: 5.5 + Math.random() * 4 });
      }
      for (i = 0; i < sp.glints; i++) {
        am.glints.push({ x: W * (0.03 + Math.random() * 0.94), y: H * (waterTop + Math.random() * (waterBot - waterTop)), r: 1.4 + Math.random() * 2.2, a: 0.25 + Math.random() * 0.4, ph: Math.random() * 6.28, tw: 1.4 + Math.random() * 2.6 });
      }
      for (i = 0; i < sp.spray; i++) {
        am.spray.push({ x: W * (0.05 + Math.random() * 0.9), y: H * (0.56 + Math.random() * 0.36), vx: 8 + Math.random() * 18, vy: -(3 + Math.random() * 9), r: 0.8 + Math.random() * 1.2, a: 0.26 + Math.random() * 0.3, ph: Math.random() * 6.28, life: 1400 + Math.random() * 1500, age: Math.random() * 2000 });
      }
      for (i = 0; i < sp.ripples; i++) {
        am.ripples.push({ x: W * (0.06 + Math.random() * 0.88), y: H * (0.58 + Math.random() * 0.34), age: Math.random() * 900, life: 900 + Math.random() * 900, r: 2 + Math.random() * 3, a: 0.10 + Math.random() * 0.10 });
      }
    }
  }
  function drawAmbient(ts) {
    var am = C.ambient;
    if (!bctx || !am) return;
    var W = C.bw, H = C.bh;
    if (!W || !H) return;
    var dt = am.lastTs ? Math.min(64, Math.max(0, ts - am.lastTs)) : 16;
    am.lastTs = ts; am.t = ts;
    bctx.clearRect(0, 0, W, H);
    if (am.reduced) return;   /* 움직임 최소화: 앰비언트 정지(캔버스 비움) */
    if (!am.seeded) seedAmbient();
    var spr = ambSprites();
    if (am.mode === 'night-rain') drawAmbNight(am, W, H, dt, ts, spr);
    else if (am.mode === 'dusk-tavern') drawAmbDusk(am, W, H, dt, ts, spr);
    else if (am.mode === 'coast-breeze') drawAmbCoast(am, W, H, dt, ts, spr);
    else if (am.mode === 'canyon-ember') drawAmbCanyon(am, W, H, dt, ts, spr);
    else if (am.mode === 'office-court') drawAmbCourt(am, W, H, dt, ts, spr);
    else if (am.mode === 'frontier-dusk') drawAmbFrontier(am, W, H, dt, ts, spr);
    else if (am.mode === 'snow-blizzard') drawAmbSnow(am, W, H, dt, ts, spr);
    else drawAmbMist(am, W, H, dt, ts, spr);
    am.draws++;
    am.lastDrawAt = Math.round(ts);
  }
  /* v7: 제3장 전라 — 새벽 해무 띠 · 수면 반짝임 · 물보라 · 잔물결 (은은한 저채도 블루그레이) */
  function drawAmbMist(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    for (i = 0; i < (am.mist || []).length; i++) {
      var m = am.mist[i];
      m.x += m.sp * dt / 1000;
      if (m.x > W * 1.15) { m.x = -m.w - W * 0.12; m.y = H * (0.40 + Math.random() * 0.26); }
      var ma = m.a * (0.72 + 0.28 * Math.sin(m.ph + sec * (6.28 / m.period)));
      bctx.globalAlpha = Math.max(0, ma);
      bctx.drawImage(spr.mist, m.x - m.w / 2, m.y - m.h / 2, m.w, m.h);
    }
    for (i = (am.ripples || []).length - 1; i >= 0; i--) {
      var rp = am.ripples[i];
      rp.age += dt;
      if (rp.age >= rp.life) { rp.age = 0; rp.x = W * (0.06 + Math.random() * 0.88); rp.y = H * (0.58 + Math.random() * 0.34); }
      var ku = rp.age / rp.life;
      bctx.globalAlpha = (1 - ku) * rp.a;
      bctx.strokeStyle = '#dfe9f0';
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.ellipse(rp.x, rp.y, rp.r + ku * 16, (rp.r + ku * 16) * 0.32, 0, 0, Math.PI * 2);
      bctx.stroke();
    }
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.glints || []).length; i++) {
      var g = am.glints[i];
      var ga = g.a * Math.pow(0.5 + 0.5 * Math.sin(g.ph + sec * g.tw), 3);
      if (ga < 0.02) continue;
      bctx.globalAlpha = Math.min(0.9, ga);
      var gs = g.r * 4;
      bctx.drawImage(spr.glint, g.x - gs / 2, g.y - gs / 2, gs, gs);
    }
    for (i = 0; i < (am.spray || []).length; i++) {
      var sp = am.spray[i];
      sp.age += dt;
      if (sp.age >= sp.life) { sp.age = 0; sp.x = W * (0.05 + Math.random() * 0.9); sp.y = H * (0.56 + Math.random() * 0.36); }
      var su = sp.age / sp.life;
      var sx = sp.x + sp.vx * su + Math.sin(sp.ph + su * 6) * 4;
      var sy = sp.y + sp.vy * su * 2.2 + su * su * 18;
      bctx.globalAlpha = Math.max(0, (1 - su) * sp.a);
      var ss = sp.r * 5;
      bctx.drawImage(spr.droplet, sx - ss / 2, sy - ss / 2, ss, ss);
    }
    bctx.globalCompositeOperation = 'source-over';
    var gp = am.glowPt;
    if (gp) {
      bctx.globalCompositeOperation = 'lighter';
      bctx.globalAlpha = 0.16 + 0.04 * Math.sin(sec * 1.7);
      var ws = H * 0.24;
      bctx.drawImage(spr.mist, gp.x - ws / 2, gp.y - ws / 2, ws, ws);
      bctx.globalCompositeOperation = 'source-over';
    }
    bctx.restore();
    bctx.globalAlpha = 1;
  }
  /* v9: 제4장 경상 — 해안 읍성 바닷바람: 수면 반짝임 · 바람결 · 날리는 티끌 · 마른 풍씨 · 객사 깃발 호흡 */
  function drawAmbCoast(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    /* 1) 먼 바다 반짝임 (수면 띠 y 0.31~0.46) */
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.glints || []).length; i++) {
      var g = am.glints[i];
      var ga = g.a * Math.pow(0.5 + 0.5 * Math.sin(g.ph + sec * g.tw), 2);
      if (ga < 0.02) continue;
      bctx.globalAlpha = Math.min(0.75, ga);
      var gs = g.r * 4;
      bctx.drawImage(spr.glint, g.x - gs / 2, g.y - gs / 2, gs, gs);
    }
    bctx.globalCompositeOperation = 'source-over';
    /* 2) 바닷바람 긴 곡선 (오른쪽 바다 → 왼쪽 마당) */
    bctx.lineCap = 'round';
    for (i = 0; i < (am.wind || []).length; i++) {
      var w = am.wind[i];
      w.x -= w.sp * dt / 1000;
      if (w.x < -w.len - 40) { w.x = W + 20 + Math.random() * 60; w.y = H * (0.18 + Math.random() * 0.52); }
      var wy = w.y + Math.sin(w.ph + sec * 0.9) * w.amp;
      bctx.globalAlpha = w.a;
      bctx.strokeStyle = '#f6efe0';
      bctx.lineWidth = 1.4;
      bctx.beginPath();
      bctx.moveTo(w.x + w.len, wy + 3);
      bctx.quadraticCurveTo(w.x + w.len * 0.5, wy - w.amp * 1.5, w.x, wy + 2);
      bctx.stroke();
    }
    /* 3) 날리는 티끌 (왼쪽으로 흐르며 반짝) */
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.dust || []).length; i++) {
      var du = am.dust[i];
      du.x -= (du.vx + Math.sin(du.ph + sec * 0.7) * 4) * dt / 1000;
      du.y += (du.vy + Math.cos(du.ph + sec * 0.5) * 2) * dt / 1000;
      if (du.x < -8) { du.x = W + 6; du.y = H * (0.10 + Math.random() * 0.72); }
      if (du.y < H * 0.05) du.y = H * 0.78;
      if (du.y > H * 0.82) du.y = H * 0.08;
      var da = du.a * (0.55 + 0.45 * Math.sin(du.ph + sec * du.tw * 2.2));
      bctx.globalAlpha = Math.max(0, da);
      var dz = du.r * 5;
      bctx.drawImage(spr.dust, du.x - dz / 2, du.y - dz / 2, dz, dz);
    }
    bctx.globalCompositeOperation = 'source-over';
    /* 4) 마른 풍씨·갈대 잎 (바람에 실려 왼쪽으로) */
    for (i = 0; i < (am.leaves || []).length; i++) {
      var lf = am.leaves[i];
      lf.x -= (lf.vx + Math.sin(lf.ph + sec * 1.5) * 12) * dt / 1000;
      lf.y += (lf.vy + Math.sin(lf.ph + sec * 2.2) * 8) * dt / 1000;
      lf.rot += lf.rotV * dt / 1000;
      if (lf.x < -14) { lf.x = W + 10; lf.y = H * (0.12 + Math.random() * 0.7); }
      if (lf.y > H + 12) lf.y = -8;
      bctx.save();
      bctx.globalAlpha = lf.a;
      bctx.fillStyle = lf.col;
      bctx.translate(lf.x, lf.y);
      bctx.rotate(lf.rot);
      bctx.scale(1, 0.45 + 0.45 * Math.sin(lf.ph + sec * 2.6));
      bctx.beginPath();
      bctx.moveTo(-lf.sz, 0);
      bctx.quadraticCurveTo(0, -lf.sz * 0.75, lf.sz, 0);
      bctx.quadraticCurveTo(0, lf.sz * 0.75, -lf.sz, 0);
      bctx.fill();
      bctx.restore();
    }
    /* 5) 객사 깃발 호흡 — 깃발 자리에 옅은 밝기 */
    var gp = am.glowPt;
    if (gp) {
      bctx.globalCompositeOperation = 'lighter';
      bctx.globalAlpha = 0.10 + 0.05 * Math.sin(sec * 2.6);
      var fs = H * 0.14;
      bctx.drawImage(spr.dust, gp.x - fs / 2, gp.y - fs / 2, fs, fs);
      bctx.globalCompositeOperation = 'source-over';
    }
    bctx.restore();
    bctx.globalAlpha = 1;
  }
  function drawAmbNight(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    /* 1) 안개·연기 — 낮은 alpha 덩어리가 위로 피어오른다 */
    for (i = 0; i < am.smoke.length; i++) {
      var s = am.smoke[i];
      s.age += dt;
      if (s.age >= s.life) s.age = 0;
      var u = s.age / s.life;
      var env = Math.sin(Math.PI * Math.min(1, u));
      var x = s.x + Math.sin(s.ph + u * 4.2) * s.sway;
      var y = s.y - u * s.rise;
      var size = s.size * (0.75 + u * 0.85);
      bctx.globalAlpha = Math.max(0, s.a * env);
      bctx.drawImage(s.warm ? spr.smokeWarm : spr.smoke, x - size / 2, y - size / 2, size, size);
    }
    /* 2) 대각선 빗줄기 */
    bctx.lineCap = 'round';
    for (i = 0; i < am.rain.length; i++) {
      var r = am.rain[i];
      r.y += r.sp * dt / 1000;
      r.x -= r.sp * dt / 1000 * 0.16;
      if (r.y > H + 24) { r.y = -24 - Math.random() * 40; r.x = Math.random() * W * 1.3 - W * 0.05; }
      if (r.x < -30) r.x += W * 1.3;
      bctx.globalAlpha = r.a;
      bctx.strokeStyle = '#dfe7ee';
      bctx.lineWidth = r.w;
      bctx.beginPath();
      bctx.moveTo(r.x, r.y);
      bctx.lineTo(r.x + r.len * 0.16, r.y - r.len);
      bctx.stroke();
    }
    /* 3) 빗방울 파문 — 흙길·물웅덩이에 톡톡 */
    am.rippleAcc += dt;
    while (am.rippleAcc > 62 && am.ripples.length < am.spec.ripples) {
      am.rippleAcc -= 62;
      am.ripples.push({
        x: W * (0.06 + Math.random() * 0.88), y: H * (0.58 + Math.random() * 0.34),
        age: 0, life: 340 + Math.random() * 260, r: 3 + Math.random() * 4, a: 0.18 + Math.random() * 0.14
      });
    }
    if (am.rippleAcc > 400) am.rippleAcc = 0;
    for (i = am.ripples.length - 1; i >= 0; i--) {
      var rp = am.ripples[i];
      rp.age += dt;
      if (rp.age >= rp.life) { am.ripples.splice(i, 1); continue; }
      var ku = rp.age / rp.life;
      bctx.globalAlpha = (1 - ku) * rp.a;
      bctx.strokeStyle = '#d7dee4';
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.ellipse(rp.x, rp.y, rp.r + ku * 12, (rp.r + ku * 12) * 0.34, 0, 0, Math.PI * 2);
      bctx.stroke();
    }
    /* 4) 먼 횃불 미세 깜빡임 + 불티 */
    var gp = am.glowPt;
    if (gp) {
      var fl = 0.30 + 0.12 * Math.sin(sec * 11.3 + 0.7) + 0.07 * Math.sin(sec * 23.1) + 0.05 * Math.sin(sec * 6.1 + 2.0);
      var gs = H * (0.115 + 0.012 * Math.sin(sec * 9.7));
      bctx.globalCompositeOperation = 'lighter';
      bctx.globalAlpha = Math.max(0.1, fl);
      bctx.drawImage(spr.torch, gp.x - gs / 2, gp.y - gs / 2, gs, gs);
      bctx.globalAlpha = Math.min(0.85, fl * 1.7);
      bctx.drawImage(spr.dust, gp.x - gs * 0.16, gp.y - gs * 0.16, gs * 0.32, gs * 0.32);
      for (i = 0; i < am.embers.length; i++) {
        var em = am.embers[i];
        em.age += dt;
        if (em.age >= em.life) { em.age = 0; em.x = gp.x + (Math.random() - 0.5) * 10; em.y = gp.y - 4; }
        var eu = em.age / em.life;
        var ex = em.x + em.dx * eu + Math.sin(em.ph + eu * 9) * 5;
        var ey = em.y - eu * em.sp * 4.2;
        bctx.globalAlpha = Math.max(0, (1 - eu) * (0.55 + 0.35 * Math.sin(sec * 17 + em.ph)));
        var es = em.r * 7;
        bctx.drawImage(spr.ember, ex - es / 2, ey - es / 2, es, es);
      }
      bctx.globalCompositeOperation = 'source-over';
    }
    bctx.restore();
    bctx.globalAlpha = 1;
  }
  function drawAmbDusk(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    /* 1) 굴뚝·처마 연기 (따뜻한 빛) */
    for (i = 0; i < am.smoke.length; i++) {
      var s = am.smoke[i];
      s.age += dt;
      if (s.age >= s.life) s.age = 0;
      var u = s.age / s.life;
      var env = Math.sin(Math.PI * Math.min(1, u));
      var x = s.x + Math.sin(s.ph + u * 3.6) * s.sway;
      var y = s.y - u * s.rise;
      var size = s.size * (0.75 + u * 0.9);
      bctx.globalAlpha = Math.max(0, s.a * env);
      bctx.drawImage(spr.smokeWarm, x - size / 2, y - size / 2, size, size);
    }
    /* 2) 저녁 노을 먼지·햇살 티클 */
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < am.bokeh.length; i++) {
      var bk = am.bokeh[i];
      bk.x += bk.vx * dt / 1000; bk.y += bk.vy * dt / 1000;
      if (bk.y < H * 0.04) { bk.y = H * 0.5; bk.x = W * (0.5 + Math.random() * 0.46); }
      if (bk.x < W * 0.3) bk.x = W * 0.96;
      var ba = bk.a * (0.7 + 0.3 * Math.sin(bk.ph + sec * bk.tw));
      bctx.globalAlpha = Math.max(0, ba);
      bctx.drawImage(spr.bokeh, bk.x - bk.r, bk.y - bk.r, bk.r * 2, bk.r * 2);
    }
    for (i = 0; i < am.dust.length; i++) {
      var du = am.dust[i];
      du.x += du.vx * dt / 1000 + Math.sin(du.ph + sec * 0.7) * 0.06;
      du.y += du.vy * dt / 1000 + Math.cos(du.ph + sec * 0.5) * 0.04;
      if (du.y < H * 0.06) { du.y = H * 0.68; du.x = W * (0.2 + Math.random() * 0.78); }
      if (du.x < W * 0.1) du.x = W * 0.98;
      var da = du.a * (0.55 + 0.45 * Math.sin(du.ph + sec * du.tw * 2.2));
      bctx.globalAlpha = Math.max(0, da);
      var dz = du.r * 5;
      bctx.drawImage(spr.dust, du.x - dz / 2, du.y - dz / 2, dz, dz);
    }
    bctx.globalCompositeOperation = 'source-over';
    /* 3) 바람에 살랑이는 공기 — 아주 옅은 긴 곡선 */
    bctx.lineCap = 'round';
    for (i = 0; i < am.wind.length; i++) {
      var w = am.wind[i];
      w.x += w.sp * dt / 1000;
      if (w.x > W + 130) { w.x = -w.len - 30; w.y = H * (0.16 + Math.random() * 0.56); }
      var wy = w.y + Math.sin(w.ph + sec * 0.8) * w.amp;
      bctx.globalAlpha = w.a;
      bctx.strokeStyle = '#fff3dc';
      bctx.lineWidth = 1.5;
      bctx.beginPath();
      bctx.moveTo(w.x, wy + 4);
      bctx.quadraticCurveTo(w.x + w.len * 0.5, wy - w.amp * 1.4, w.x + w.len, wy + 2);
      bctx.stroke();
    }
    /* 4) 흩날리는 낙엽 */
    for (i = 0; i < am.leaves.length; i++) {
      var lf = am.leaves[i];
      lf.x += (lf.vx + Math.sin(lf.ph + sec * 1.4) * 10) * dt / 1000;
      lf.y += (lf.vy + Math.sin(lf.ph + sec * 2.1) * 6) * dt / 1000;
      lf.rot += lf.rotV * dt / 1000;
      if (lf.y > H + 12) { lf.y = -10; lf.x = W * (0.3 + Math.random() * 0.8); }
      if (lf.x < -12) lf.x = W + 8;
      bctx.save();
      bctx.globalAlpha = lf.a;
      bctx.fillStyle = lf.col;
      bctx.translate(lf.x, lf.y);
      bctx.rotate(lf.rot);
      bctx.scale(1, 0.5 + 0.42 * Math.sin(lf.ph + sec * 2.6));
      bctx.beginPath();
      bctx.moveTo(-lf.sz, 0);
      bctx.quadraticCurveTo(0, -lf.sz * 0.85, lf.sz, 0);
      bctx.quadraticCurveTo(0, lf.sz * 0.85, -lf.sz, 0);
      bctx.fill();
      bctx.restore();
    }
    /* 5) 주막 처마 호롱불 — 따뜻한 빛이 숨쉬듯 깜빡인다 */
    var gp = am.glowPt;
    if (gp) {
      var fl = 0.34 + 0.10 * Math.sin(sec * 3.4 + 0.4) + 0.05 * Math.sin(sec * 7.7 + 1.3) + 0.035 * Math.sin(sec * 13.1);
      var gs = H * (0.17 + 0.012 * Math.sin(sec * 2.9));
      bctx.globalCompositeOperation = 'lighter';
      bctx.globalAlpha = Math.max(0.16, fl);
      bctx.drawImage(spr.lantern, gp.x - gs / 2, gp.y - gs / 2, gs, gs);
      bctx.globalAlpha = Math.min(0.8, fl * 1.7);
      var cs = H * 0.045;
      bctx.drawImage(spr.dust, gp.x - cs / 2, gp.y - cs / 2, cs, cs);
      bctx.globalCompositeOperation = 'source-over';
    }
    bctx.restore();
    bctx.globalAlpha = 1;
  }

  /* v10: 제5장 강원 — 서늘한 바위 협곡: 화덕 불씨·연기 · 계곡 안개 · 산바람 · 낙엽 · 티끌 (서늘한 청회 + 붉은 화덕 1점) */
  function drawAmbCanyon(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    /* 1) 계곡 안개 띠 */
    for (i = 0; i < (am.mist || []).length; i++) {
      var m = am.mist[i];
      m.x += m.sp * dt / 1000;
      if (m.x > W * 1.15) { m.x = -m.w - W * 0.12; m.y = H * (0.30 + Math.random() * 0.22); }
      var ma = m.a * (0.72 + 0.28 * Math.sin(m.ph + sec * (6.28 / m.period)));
      bctx.globalAlpha = Math.max(0, ma);
      bctx.drawImage(spr.mist, m.x - m.w / 2, m.y - m.h / 2, m.w, m.h);
    }
    /* 2) 화덕 연기 */
    for (i = 0; i < (am.smoke || []).length; i++) {
      var s = am.smoke[i];
      s.age += dt; if (s.age >= s.life) { s.age = 0; s.y = am.glowPt ? am.glowPt.y - 18 : s.y; }
      var u = s.age / s.life, env = Math.sin(Math.PI * Math.min(1, u));
      var sx = s.x + Math.sin(s.ph + u * 4.2) * s.sway, sy = s.y - u * s.rise;
      var ss = s.size * (0.75 + u * 0.85);
      bctx.globalAlpha = Math.max(0, s.a * env);
      bctx.drawImage(spr.smokeWarm, sx - ss / 2, sy - ss / 2, ss, ss);
    }
    /* 3) 산바람 긴 곡선 */
    bctx.lineCap = 'round';
    for (i = 0; i < (am.wind || []).length; i++) {
      var w = am.wind[i];
      w.x += w.sp * dt / 1000;
      if (w.x > W + w.len + 40) { w.x = -w.len - 30; w.y = H * (0.10 + Math.random() * 0.46); }
      var wy = w.y + Math.sin(w.ph + sec * 0.9) * w.amp;
      bctx.globalAlpha = w.a;
      bctx.strokeStyle = '#dbe6ee';
      bctx.lineWidth = 1.4;
      bctx.beginPath();
      bctx.moveTo(w.x, wy + 3);
      bctx.quadraticCurveTo(w.x + w.len * 0.5, wy - w.amp * 1.5, w.x + w.len, wy + 2);
      bctx.stroke();
    }
    /* 4) 티끌 */
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.dust || []).length; i++) {
      var du = am.dust[i];
      du.x += (du.vx + Math.sin(du.ph + sec * 0.7) * 4) * dt / 1000;
      du.y += (du.vy + Math.cos(du.ph + sec * 0.5) * 2) * dt / 1000;
      if (du.x > W + 8) { du.x = -6; du.y = H * (0.10 + Math.random() * 0.66); }
      if (du.y < H * 0.05) du.y = H * 0.78; if (du.y > H * 0.82) du.y = H * 0.08;
      var da = du.a * (0.55 + 0.45 * Math.sin(du.ph + sec * du.tw * 2.2));
      bctx.globalAlpha = Math.max(0, da);
      var dz = du.r * 5;
      bctx.drawImage(spr.dust, du.x - dz / 2, du.y - dz / 2, dz, dz);
    }
    bctx.globalCompositeOperation = 'source-over';
    /* 5) 낙엽 (바람에 실려 오른쪽으로) */
    for (i = 0; i < (am.leaves || []).length; i++) {
      var lf = am.leaves[i];
      lf.x += (lf.vx + Math.sin(lf.ph + sec * 1.5) * 12) * dt / 1000;
      lf.y += (lf.vy + Math.sin(lf.ph + sec * 2.2) * 8) * dt / 1000;
      lf.rot += lf.rotV * dt / 1000;
      if (lf.x > W + 14) { lf.x = -10; lf.y = H * (0.10 + Math.random() * 0.7); }
      if (lf.y > H + 12) lf.y = -8;
      bctx.save(); bctx.globalAlpha = lf.a; bctx.fillStyle = lf.col;
      bctx.translate(lf.x, lf.y); bctx.rotate(lf.rot); bctx.scale(1, 0.45 + 0.45 * Math.sin(lf.ph + sec * 2.6));
      bctx.beginPath(); bctx.moveTo(-lf.sz, 0); bctx.quadraticCurveTo(0, -lf.sz * 0.75, lf.sz, 0); bctx.quadraticCurveTo(0, lf.sz * 0.75, -lf.sz, 0); bctx.fill();
      bctx.restore();
    }
    /* 6) 화덕 불씨 — 붉은 화덕 1점이 숨쉬듯 깜빡 + 불티가 피어오른다 */
    var gp = am.glowPt;
    if (gp) {
      var fl = 0.46 + 0.14 * Math.sin(sec * 7.3 + 0.7) + 0.08 * Math.sin(sec * 15.1) + 0.05 * Math.sin(sec * 4.1 + 2.0);
      var gs = H * (0.12 + 0.014 * Math.sin(sec * 6.7));
      bctx.globalCompositeOperation = 'lighter';
      bctx.globalAlpha = Math.max(0.18, fl);
      bctx.drawImage(spr.torch, gp.x - gs / 2, gp.y - gs / 2, gs, gs);
      bctx.globalAlpha = Math.min(0.85, fl * 1.7);
      bctx.drawImage(spr.ember, gp.x - gs * 0.14, gp.y - gs * 0.14, gs * 0.28, gs * 0.28);
      for (i = 0; i < (am.embers || []).length; i++) {
        var em = am.embers[i];
        em.age += dt;
        if (em.age >= em.life) { em.age = 0; em.x = gp.x + (Math.random() - 0.5) * 18; em.y = gp.y - 2; }
        var eu = em.age / em.life;
        var ex = em.x + em.dx * eu + Math.sin(em.ph + eu * 9) * 6;
        var ey = em.y - eu * em.sp * 4.2;
        bctx.globalAlpha = Math.max(0, (1 - eu) * (0.55 + 0.35 * Math.sin(sec * 17 + em.ph)));
        var es = em.r * 7;
        bctx.drawImage(spr.ember, ex - es / 2, ey - es / 2, es, es);
      }
      bctx.globalCompositeOperation = 'source-over';
    }
    bctx.restore();
    bctx.globalAlpha = 1;
  }

  /* v11: 제6장 황해 — 흐린 관아 외마당: 부는 바람 · 마른 낙엽 · 날리는 티끌 (불꽃·연기 없음) */
  function drawAmbCourt(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    bctx.lineCap = 'round';
    for (i = 0; i < (am.wind || []).length; i++) {
      var w = am.wind[i];
      w.x += w.sp * dt / 1000;
      if (w.x > W + w.len + 40) { w.x = -w.len - 30; w.y = H * (0.14 + Math.random() * 0.54); }
      var wy = w.y + Math.sin(w.ph + sec * 0.9) * w.amp;
      bctx.globalAlpha = w.a;
      bctx.strokeStyle = '#d8d6cf';
      bctx.lineWidth = 1.3;
      bctx.beginPath();
      bctx.moveTo(w.x, wy + 3);
      bctx.quadraticCurveTo(w.x + w.len * 0.5, wy - w.amp * 1.4, w.x + w.len, wy + 2);
      bctx.stroke();
    }
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.dust || []).length; i++) {
      var du = am.dust[i];
      du.x += (du.vx + Math.sin(du.ph + sec * 0.7) * 4) * dt / 1000;
      du.y += (du.vy + Math.cos(du.ph + sec * 0.5) * 2) * dt / 1000;
      if (du.x > W + 8) { du.x = -6; du.y = H * (0.10 + Math.random() * 0.66); }
      if (du.y < H * 0.05) du.y = H * 0.78; if (du.y > H * 0.82) du.y = H * 0.08;
      var da = du.a * (0.55 + 0.45 * Math.sin(du.ph + sec * du.tw * 2.2));
      bctx.globalAlpha = Math.max(0, da);
      var dz = du.r * 5;
      bctx.drawImage(spr.dust, du.x - dz / 2, du.y - dz / 2, dz, dz);
    }
    bctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < (am.leaves || []).length; i++) {
      var lf = am.leaves[i];
      lf.x += (lf.vx + Math.sin(lf.ph + sec * 1.5) * 12) * dt / 1000;
      lf.y += (lf.vy + Math.sin(lf.ph + sec * 2.2) * 8) * dt / 1000;
      lf.rot += lf.rotV * dt / 1000;
      if (lf.x > W + 14) { lf.x = -10; lf.y = H * (0.10 + Math.random() * 0.7); }
      if (lf.y > H + 12) lf.y = -8;
      bctx.save(); bctx.globalAlpha = lf.a; bctx.fillStyle = lf.col;
      bctx.translate(lf.x, lf.y); bctx.rotate(lf.rot); bctx.scale(1, 0.45 + 0.45 * Math.sin(lf.ph + sec * 2.6));
      bctx.beginPath(); bctx.moveTo(-lf.sz, 0); bctx.quadraticCurveTo(0, -lf.sz * 0.75, lf.sz, 0); bctx.quadraticCurveTo(0, lf.sz * 0.75, -lf.sz, 0); bctx.fill();
      bctx.restore();
    }
    bctx.restore();
    bctx.globalAlpha = 1;
  }

  /* v12: 제7장 평안 — 해 질 녘 국경: 들바람 · 먼 노을 티끌 · 봉수대 불씨·연기 · 마른 갈대 · 들안개 */
  function drawAmbFrontier(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    bctx.save();
    bctx.lineCap = 'round';
    for (i = 0; i < (am.wind || []).length; i++) {
      var w = am.wind[i];
      w.x += w.sp * dt / 1000;
      if (w.x > W + w.len + 40) { w.x = -w.len - 30; w.y = H * (0.12 + Math.random() * 0.52); }
      var wy = w.y + Math.sin(w.ph + sec * 0.9) * w.amp;
      bctx.globalAlpha = w.a; bctx.strokeStyle = '#f0d2b4'; bctx.lineWidth = 1.3;
      bctx.beginPath(); bctx.moveTo(w.x, wy + 3); bctx.quadraticCurveTo(w.x + w.len * 0.5, wy - w.amp * 1.4, w.x + w.len, wy + 2); bctx.stroke();
    }
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.dust || []).length; i++) {
      var du = am.dust[i];
      du.x += (du.vx + Math.sin(du.ph + sec * 0.7) * 4) * dt / 1000;
      du.y += (du.vy + Math.cos(du.ph + sec * 0.5) * 2) * dt / 1000;
      if (du.x > W + 8) { du.x = -6; du.y = H * (0.10 + Math.random() * 0.66); }
      if (du.y < H * 0.05) du.y = H * 0.78; if (du.y > H * 0.82) du.y = H * 0.08;
      var da = du.a * (0.55 + 0.45 * Math.sin(du.ph + sec * du.tw * 2.2));
      bctx.globalAlpha = Math.max(0, da);
      var dz = du.r * 5;
      bctx.drawImage(spr.dust, du.x - dz / 2, du.y - dz / 2, dz, dz);
    }
    bctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < (am.mist || []).length; i++) {
      var mi = am.mist[i];
      mi.x += mi.sp * dt / 1000;
      if (mi.x > W * 1.15) { mi.x = -mi.w - W * 0.12; mi.y = H * (0.30 + Math.random() * 0.22); }
      bctx.globalAlpha = Math.max(0, mi.a * (0.72 + 0.28 * Math.sin(mi.ph + sec * (6.28 / mi.period))));
      bctx.drawImage(spr.mist, mi.x - mi.w / 2, mi.y - mi.h / 2, mi.w, mi.h);
    }
    for (i = 0; i < (am.smoke || []).length; i++) {
      var sm = am.smoke[i];
      sm.age += dt;
      if (sm.age > sm.life) { sm.age = 0; sm.x = am.glowPt.x + (Math.random() - 0.5) * 12; sm.y = am.glowPt.y - 12; }
      var k = sm.age / sm.life, sy = sm.y - sm.rise * k, sx = sm.x + Math.sin(sm.ph + sec * 0.7) * sm.sway * k;
      bctx.globalAlpha = Math.max(0, sm.a * (1 - k) * Math.min(1, k * 5));
      var ssz = sm.size * (0.6 + k * 0.9);
      bctx.drawImage(spr.smoke, sx - ssz / 2, sy - ssz / 2, ssz, ssz);
    }
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.embers || []).length; i++) {
      var em = am.embers[i];
      em.age += dt;
      if (em.age > em.life) { em.age = 0; em.x = am.glowPt.x + (Math.random() - 0.5) * 14; em.y = am.glowPt.y + Math.random() * 6; em.dx = (Math.random() - 0.5) * 36; }
      var ek = em.age / em.life, ex = em.x + em.dx * ek + Math.sin(em.ph + sec * 2.1) * 6 * ek, ey = em.y - em.sp * ek;
      bctx.globalAlpha = Math.max(0, (1 - ek) * 0.9);
      bctx.fillStyle = '#ffb060'; bctx.beginPath(); bctx.arc(ex, ey, em.r, 0, 6.283); bctx.fill();
      bctx.fillStyle = '#fff0c8'; bctx.beginPath(); bctx.arc(ex, ey, em.r * 0.45, 0, 6.283); bctx.fill();
    }
    bctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < (am.leaves || []).length; i++) {
      var lf = am.leaves[i];
      lf.x += (lf.vx + Math.sin(lf.ph + sec * 1.5) * 12) * dt / 1000;
      lf.y += (lf.vy + Math.sin(lf.ph + sec * 2.2) * 8) * dt / 1000;
      lf.rot += lf.rotV * dt / 1000;
      if (lf.x > W + 14) { lf.x = -10; lf.y = H * (0.10 + Math.random() * 0.7); }
      if (lf.y > H + 12) lf.y = -8;
      bctx.save(); bctx.globalAlpha = lf.a; bctx.fillStyle = lf.col;
      bctx.translate(lf.x, lf.y); bctx.rotate(lf.rot); bctx.scale(1, 0.45 + 0.45 * Math.sin(lf.ph + sec * 2.6));
      bctx.beginPath(); bctx.moveTo(-lf.sz, 0); bctx.quadraticCurveTo(0, -lf.sz * 0.75, lf.sz, 0); bctx.quadraticCurveTo(0, lf.sz * 0.75, -lf.sz, 0); bctx.fill();
      bctx.restore();
    }
    bctx.restore(); bctx.globalAlpha = 1;
  }
  /* v12: 제8장 함경 — 설산 밤 눈보라: 옆으로 몰아치는 눈송이 · 설풍 · 차가운 횃불 불티 · 얼음 티끌 */
  function drawAmbSnow(am, W, H, dt, ts, spr) {
    var sec = ts / 1000, i;
    /* v12.5: 안전 구역 안에서는 배경 눈보라도 0.42배로 가라앉혀 화살표·4점 대비를 지킨다(밖은 그대로 46송이 눈보라) */
    var zoneOn = fgSafeOn(), zF = C.fgSafe ? C.fgSafe.ambFloor : BK.FG_SAFE.AMB_FLOOR, zM = C.fgSafe ? C.fgSafe.ambMargin : BK.FG_SAFE.AMB_MARGIN;
    var offX = (C.par ? (C.par.x || 0) : 0) * BK.FG_SAFE.PAR_FAR, offY = (C.par ? (C.par.y || 0) : 0) * BK.FG_SAFE.PAR_FAR;
    var ambDim = 0, ambMaxA = 0, ambFactor;
    bctx.save(); bctx.lineCap = 'round';
    for (i = 0; i < (am.wind || []).length; i++) {
      var w = am.wind[i];
      w.x -= w.sp * dt / 1000;
      if (w.x < -w.len - 40) { w.x = W + w.len * 0.4 + 30; w.y = H * (0.10 + Math.random() * 0.56); }
      var wy = w.y + Math.sin(w.ph + sec * 1.1) * w.amp;
      ambFactor = zoneOn ? BK.safeZoneFactor(w.x + offX, wy + offY, C.fgSafe.zones, zF, zM) : 1;
      bctx.globalAlpha = w.a * ambFactor; bctx.strokeStyle = '#dcebf8'; bctx.lineWidth = 1.4;
      bctx.beginPath(); bctx.moveTo(w.x, wy + 3); bctx.quadraticCurveTo(w.x - w.len * 0.5, wy - w.amp * 1.5, w.x - w.len, wy + 2); bctx.stroke();
    }
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.dust || []).length; i++) {
      var du = am.dust[i];
      du.x += (du.vx + Math.sin(du.ph + sec * 0.8) * 4) * dt / 1000;
      du.y += (du.vy + Math.cos(du.ph + sec * 0.6) * 2) * dt / 1000;
      if (du.x < -8) { du.x = W + 6; du.y = H * (0.10 + Math.random() * 0.72); }
      if (du.y > H * 0.86) du.y = H * 0.06;
      bctx.globalAlpha = Math.max(0, du.a * (0.55 + 0.45 * Math.sin(du.ph + sec * du.tw * 2.2)));
      var dz = du.r * 5;
      bctx.drawImage(spr.dust, du.x - dz / 2, du.y - dz / 2, dz, dz);
    }
    bctx.globalCompositeOperation = 'source-over';
    /* 눈송이 — 큰 송이와 작은 송이를 두 겹 그려 눈보라의 깊이감을 낸다 */
    for (i = 0; i < (am.snow || []).length; i++) {
      var sn = am.snow[i];
      sn.x += (sn.vx + Math.sin(sn.ph + sec * 1.7) * 20) * dt / 1000;
      sn.y += (sn.vy + Math.cos(sn.ph + sec * 1.3) * 10) * dt / 1000;
      if (sn.x < -16) { sn.x = W + 14; sn.y = Math.random() * H * 0.7; }
      if (sn.y > H + 12) { sn.y = -10; sn.x = Math.random() * (W + 40); }
      ambFactor = zoneOn ? BK.safeZoneFactor(sn.x + offX, sn.y + offY, C.fgSafe.zones, zF, zM) : 1;
      var san = Math.max(0, sn.a * (0.65 + 0.35 * Math.sin(sn.ph + sec * 2.6))) * ambFactor;
      if (ambFactor <= zF + 0.002) { ambDim++; if (san > ambMaxA) ambMaxA = san; }   /* v12.5: 핵심 상자 안 배경 눈송이만 계측 */
      bctx.globalAlpha = san;
      bctx.fillStyle = '#f2f7ff';
      bctx.beginPath(); bctx.arc(sn.x, sn.y, sn.r * sn.w, 0, 6.283); bctx.fill();
    }
    am.zoneDim = ambDim; am.zoneMaxAlpha = +ambMaxA.toFixed(3); am.zonePeakAlpha = Math.max(am.zonePeakAlpha || 0, ambMaxA);
    bctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < (am.embers || []).length; i++) {
      var em = am.embers[i];
      em.age += dt;
      if (em.age > em.life) { em.age = 0; em.x = am.glowPt.x + (Math.random() - 0.5) * 14; em.y = am.glowPt.y + Math.random() * 6; em.dx = (Math.random() - 0.5) * 40; }
      var ek = em.age / em.life, ex = em.x + em.dx * ek + Math.sin(em.ph + sec * 2.1) * 6 * ek, ey = em.y - em.sp * ek;
      bctx.globalAlpha = Math.max(0, (1 - ek) * 0.85);
      bctx.fillStyle = '#9fd4ff'; bctx.beginPath(); bctx.arc(ex, ey, em.r, 0, 6.283); bctx.fill();
      bctx.fillStyle = '#eef8ff'; bctx.beginPath(); bctx.arc(ex, ey, em.r * 0.42, 0, 6.283); bctx.fill();
    }
    bctx.globalCompositeOperation = 'source-over';
    bctx.restore(); bctx.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------------
     예고 UI
     --------------------------------------------------------------------- */
  /* v10.1: 예고 화살표 — 역할별 색상(일반 #f6c945 · 강타 #e03e3e · 가드 파괴 주홍 그라데이션) + 외곽선 겹수/두께로 색각 보조
     v10.2: 플래시게임풍 뭉툭한 만화 화살표 폐기 → 사극 붓·칼날(조선 철촉) 리디자인.
     v10.3: 뚱뚱한 잎사귀(다이아) 촉 → 슬림·장신 세필 창끝(장창 미늘 철촉).
       · viewBox 가로 128→176 (표시 길이 실측 +35%). 촉 머리 폭 22.8 유닛(표시 폭 약 -36%), 촉 길이 52, 끝각 약 35°(v10.2 82°).
       · 뒤로 매끈히 흐르는 미늘(barbs) → 좁은 홈을 두고 자루와 연결 · 가는 자루(반폭 2.7→0.7) · 꼬리는 가늘게 빨려드는 붓꼬리 flick.
       · 회전·H 미러 중심은 viewBox 중심 (84,26). H 는 좌우 반쪽을 맞대고 중심 매듭을 맨 위에 얹는다. */
  var TG_CX = 84, TG_CY = 26;
  var TG_GEO = {
    BODY: 'M164 26 C154 22.9 134 16.4 112 14.6 C117 19.2 123 22.5 128 23.3 L30 24.9 Q16 25.5 13.4 26 Q16 26.5 30 27.1 L128 28.7 C123 29.5 117 32.8 112 37.4 C134 35.6 154 29.1 164 26 Z',
    EDGE: 'M161.2 26 C154.5 23.9 137 18.3 113.4 15.9 C117.8 19.7 122.6 22.4 126.6 23.1 M161.2 26 C154.5 28.1 137 33.7 113.4 36.1 C117.8 32.3 122.6 29.6 126.6 28.9',
    RIDGE: 'M22 26 L156 26',
    SHEEN: 'M127 21.2 C137 22.6 148 24.5 156.5 25.5',
    TIP: 'M154 25.1 L162.2 26',
    CORE: 'M158 26 C151 23.9 138.6 20.2 128 18.9 C131 21.2 133.2 22.9 134.4 24.4 L134.4 27.6 C133.2 29.1 131 30.8 128 33.1 C138.6 31.8 151 28.1 158 26 Z',
    CORE_EDGE: 'M157 26 C150.3 24.2 138.6 20.7 129 19.6 M157 26 C150.3 27.8 138.6 31.3 129 32.4',
    INK_WASH: 'M19 24.8 C15 25.2 9 25.7 4 26 C9 26.3 15 26.8 19 27.2 Z',
    INK_WASH2: 'M17 25.2 C14 25.5 10 25.8 6 26 C10 26.2 14 26.5 17 26.8 Z',
    INK_B1: 'M16 25.2 C13 25.4 9 25.8 6.2 26.0',
    INK_B2: 'M15 26.7 C12 26.6 9 26.3 6.8 26.1',
    CRACK: 'M139 18.2 L135 12.2 M139 18.2 L144.6 14.0 M139 33.8 L135 39.8 M139 33.8 L144.6 38.0',
    SPARK1: 'M148.6 8.6 L150.8 12.2 L148.6 15.8 L146.4 12.2 Z',
    SPARK2: 'M148.6 36.2 L150.8 39.8 L148.6 43.4 L146.4 39.8 Z',
    H_BODY: 'M164 26 C154 22.9 134 16.4 112 14.6 C117 19.2 123 22.5 128 23.3 L84 25.3 L84 26.7 L128 28.7 C123 29.5 117 32.8 112 37.4 C134 35.6 154 29.1 164 26 Z',
    H_EDGE: 'M161.2 26 C154.5 23.9 137 18.3 113.4 15.9 C117.8 19.7 122.6 22.4 126.6 23.1 M161.2 26 C154.5 28.1 137 33.7 113.4 36.1 C117.8 32.3 122.6 29.6 126.6 28.9',
    H_RIDGE: 'M89 26 L156 26',
    H_SHEEN: 'M130 21.4 C139 22.8 149 24.6 156.5 25.5',
    H_KNOT: 'M84 20.4 L90.4 26 L84 31.6 L77.6 26 Z'
  };
  function arrowSVG(req, role) {
    var S = (BK.tgArrowStyle ? BK.tgArrowStyle(role) : null) || BK.TG_ARROW.normal;
    var G = TG_GEO, isH = req === 'H';
    var rot = { R: 0, DR: 45, L: 180, DL: 135, UP: -90, H: 0 }[req] || 0;
    var defs = '<linearGradient id="' + S.gradId + '" x1="0" y1="0" x2="0" y2="1">' +
      S.gradient.map(function (st) { return '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"/>'; }).join('') + '</linearGradient>';
    if (S.coreId) defs += '<linearGradient id="' + S.coreId + '" x1="0" y1="0" x2="0" y2="1">' +
      S.core.map(function (st) { return '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"/>'; }).join('') + '</linearGradient>';
    if (!isH) defs += '<linearGradient id="tgInkT" gradientUnits="userSpaceOnUse" x1="4" y1="26" x2="20" y2="26">' +
      '<stop offset="0" stop-color="' + S.ink + '" stop-opacity="0"/><stop offset="0.62" stop-color="' + S.ink + '" stop-opacity="' + S.inkMidA + '"/>' +
      '<stop offset="1" stop-color="' + S.ink + '" stop-opacity="' + S.inkA + '"/></linearGradient>';
    function layers(h) {
      var B = h ? G.H_BODY : G.BODY, ED = h ? G.H_EDGE : G.EDGE, RD = h ? G.H_RIDGE : G.RIDGE, SH = h ? G.H_SHEEN : G.SHEEN;
      var o = '';
      if (!h) {
        if (S.ink2) o += '<path data-part="ink" d="' + G.INK_WASH + '" fill="' + S.ink2 + '" opacity="' + S.inkDarkA + '"/><path data-part="ink" d="' + G.INK_WASH2 + '" fill="' + S.ink2 + '" opacity="' + S.inkDark2A + '"/>';
        o += '<path data-part="ink" d="' + G.INK_WASH + '" fill="url(#tgInkT)"/><path data-part="ink" d="' + G.INK_WASH2 + '" fill="url(#tgInkT)" opacity="0.8"/>' +
          '<path data-part="ink" d="' + G.INK_B1 + '" fill="none" stroke="' + S.bristle + '" stroke-width="1.5" stroke-linecap="round" opacity="' + S.bristleA + '"/>' +
          '<path data-part="ink" d="' + G.INK_B2 + '" fill="none" stroke="' + S.bristle + '" stroke-width="1.1" stroke-linecap="round" opacity="' + (Math.round(S.bristleA * 75) / 100) + '"/>';
      }
      o += '<path data-part="outer" d="' + B + '" fill="' + S.outer + '" stroke="' + S.outer + '" stroke-width="' + S.outerW + '" stroke-linejoin="round"/>';
      o += '<path data-part="body" d="' + B + '" fill="url(#' + S.gradId + ')"/>';
      if (S.key) o += '<path data-part="key" d="' + ED + '" fill="none" stroke="' + S.key + '" stroke-width="' + S.keyW + '" stroke-linecap="round" stroke-linejoin="round"/>';
      if (S.coreId) o += '<path data-part="core" d="' + G.CORE + '" fill="url(#' + S.coreId + ')"/><path data-part="key" d="' + G.CORE_EDGE + '" fill="none" stroke="' + S.coreEdge + '" stroke-width="' + S.coreEdgeW + '" stroke-linecap="round" stroke-linejoin="round"/>';
      o += '<path data-part="ridge" d="' + RD + '" fill="none" stroke="' + S.ridge + '" stroke-width="1" stroke-linecap="round" opacity="' + S.ridgeA + '"/>';
      o += '<path data-part="sheen" d="' + SH + '" fill="none" stroke="' + S.sheen + '" stroke-width="' + S.sheenW + '" stroke-linecap="round" opacity="' + S.sheenA + '"/>';
      if (!h) {
        o += '<path data-part="sheen" d="' + G.TIP + '" fill="none" stroke="' + S.tip + '" stroke-width="1.6" stroke-linecap="round" opacity="' + S.tipA + '"/>';
        if (S.crack) o += '<path data-part="crack" d="' + G.CRACK + '" fill="none" stroke="' + S.crack + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="' + S.crackA + '"/>' +
          '<path data-part="crack" d="' + G.SPARK1 + '" fill="' + S.spark + '" stroke="' + S.outer + '" stroke-width="0.7" opacity="0.95"/>' +
          '<path data-part="crack" d="' + G.SPARK2 + '" fill="' + S.spark + '" stroke="' + S.outer + '" stroke-width="0.7" opacity="0.95"/>';
      }
      return o;
    }
    var g;
    if (isH) {
      g = '<g data-half="R">' + layers(true) + '</g><g data-half="L" transform="translate(' + (TG_CX * 2) + ',0) scale(-1,1)">' + layers(true) + '</g>' +
        '<path data-part="knot" d="' + G.H_KNOT + '" fill="url(#' + S.gradId + ')" stroke="' + S.outer + '" stroke-width="' + (S.outerW * 0.9) + '" stroke-linejoin="round"/>';
    } else {
      g = '<g transform="rotate(' + rot + ' ' + TG_CX + ' ' + TG_CY + ')">' + layers(false) + '</g>';
    }
    return '<svg viewBox="-4 -4 176 60" data-role="' + S.id + '" data-arrow-v="10.3" aria-hidden="true"><defs>' + defs + '</defs>' + g + '</svg>';
  }
  function showTelegraph(hit) {
    var heavy = !!hit.heavy;
    var rip = !!hit.riposte;
    var rush = !!hit.rush;
    var crush = !!hit.crush;
    var role = BK.tgArrowRole ? BK.tgArrowRole(hit) : (crush ? 'crush' : (heavy ? 'heavy' : 'normal'));
    var req = BK.parryReq(hit.dir);
    D.telegraph.className = 'telegraph on pulse' + (heavy ? ' heavy' : '') + (crush ? ' crush' : '') + (rush ? ' rush' : '') + (hit.total > 1 && hit.idx > 0 ? ' p2' : '') + (rip ? ' riposte' : '');
    D.telegraph.setAttribute('data-arrow-role', role);
    /* v10.3: 방향(UP·DR·DL)마다 회전 후 세로로 뻗는 길이만큼 화살표 칸 높이를 미리 잡아 칩·라벨과 겹치지 않게 한다(CSS) */
    D.telegraph.setAttribute('data-req', req);
    if (D.tgRiposte) D.tgRiposte.textContent = rip ? BK.SHIELD.RIPOSTE_POPUP : '기습 반격!';
    if (D.tgCrush) D.tgCrush.setAttribute('aria-label', BK.CRUSH.LABEL + ' — ' + BK.CRUSH.CHIP);
    if (heavy) {
      D.tgHeavy.textContent = crush ? '◀ 가드 파괴 강타 — 회피 · 파강 ▶' : ((rip ? '기습 반격! ' : '') + '◀ 붉은 강타 — 회피 ▶');
    } else {
      /* v9: 다연타(4연타 맹공 포함)는 짧은 라벨(우하로! 등)로 폭을 줄여 좌상단 HUD와의 겹칩을 막는다 */
      D.tgLabel.textContent = BK.REQ_ARROW[req] + ' ' + (hit.total > 1 ? BK.REQ_SHORT[req] : BK.REQ_TEXT[req]) + (hit.total > 1 ? ' (' + (hit.idx + 1) + '/' + hit.total + ')' : '');
    }
    /* v10.1: 강타·가드 파괴도 방향 화살표를 역할별 색으로 표시(붉은 강타 = 빨강 · 가드 파괴 = 주홍) */
    D.tgArrow.innerHTML = arrowSVG(req, role);
    D.tgBar.style.width = '100%';
    D.tgBar.classList.remove('warn', 'danger');
    C.feintOn = false;
    D.enemyBody.classList.remove('feint');
    if (rush) renderRushChip(hit, true);
    refreshGuide();
    fitTelegraph();
    refreshFgSafeZones();   /* v12.5: 예고 판 크기·위치가 정해진 뒤 눈보라 안전 구역 갱신 */
    /* v13.1: 칩·화살표 팝(pop/pulse)이 커진 뒤 다시 비켜 주도록 몇 번 재보정 */
    clearTimeout(C.tgFitTimer); C.tgFitTimer = setTimeout(fitTelegraph, 70);
    clearTimeout(C.tgFitTimer2); C.tgFitTimer2 = setTimeout(fitTelegraph, 240);
  }
  /* ---------------------------------------------------------------------
     v13.1.1: 대치·HUD 실측 배치 (layoutDuel)
       좌하단 척준경(전경) ↔ 우상단 적(후경). 두 실루엣(알파 bbox) 사이 간합과
       발끝 원근 바닥선(적 발끝이 주인공보다 dyF 위)을 화면 폭에 맞춰 계산한다.
       · 적 정보창(#enemyCard) — 상단 가로 중앙 (챕터 칩 아래 넉넉한 여백)
       · 내 정보창(#heroVitals) — 하단 가로 중앙 (하단 툴팁·버튼 위 넉넉한 여백)
       모든 좌표는 스테이지 컬럼 로컬 px — stageCol 의 CSS 변수/인라인 스타일로 내려보낸다.
     --------------------------------------------------------------------- */
  function cssVarPx(name, fallback) {
    var pr = cssVarPx._probe;
    if (!pr) { pr = document.createElement('div'); pr.style.cssText = 'position:absolute;left:-9999px;top:0;width:0;height:0;visibility:hidden;pointer-events:none;'; document.body.appendChild(pr); cssVarPx._probe = pr; }
    pr.style.height = 'var(' + name + ')';
    var h = pr.getBoundingClientRect().height;
    return h > 0 ? h : (fallback || 0);
  }
  function layoutDuel() {
    if (!D.stageCol || !D.heroWrap || !D.enemyWrap) return;
    var sr = D.stageCol.getBoundingClientRect();
    var SW = Math.max(1, Math.round(sr.width)), CH = Math.max(1, Math.round(sr.height));
    C.cw = SW; C.ch = CH;
    var DS = BK.DUEL || {};
    var E = DS.persp || 0.90, CAP = DS.cap || 0.94, HA = DS.heroAspect || 1.0382;
    var q = function (s) { return document.querySelector(s); };
    var loc = function (n) { var r = n.getBoundingClientRect(); return { l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top, w: r.width, h: r.height }; };
    /* 1) 상단 기준 — 챕터 칩(제 n장 … n/6) 아래 */
    var chipB = 51, hs = q('.hud-stage'); if (hs) chipB = loc(hs).b;
    var hb = q('.hud-bottom'); var hbTop = CH - 120; if (hb) hbTop = loc(hb).t;
    var edge = Math.max(8, Math.round(SW * 0.022));
    var gapMin = Math.max(12, Math.min(28, Math.round(SW * 0.05)));
    var topGap = Math.round(Math.max(16, Math.min(26, CH * 0.026)));
    /* 2) 적 정보창 — 상단 가로 중앙. 좌우 거터는 우상단 수묵·⚙·|| 기둥(44+12)과 겹치지 않는 폭 */
    var gutter = Math.max(62, Math.round(SW * 0.168));
    var ecW = Math.round(Math.max(228, Math.min(420, SW - gutter * 2)));
    var ecTop = Math.round(chipB + topGap);
    if (D.enemyCard) {
      D.enemyCard.style.width = ecW + 'px';
      D.enemyCard.style.left = Math.round((SW - ecW) / 2) + 'px';
      D.enemyCard.style.top = ecTop + 'px';
    }
    var ecH = D.enemyCard ? D.enemyCard.offsetHeight : 42;
    var ecBottom = ecTop + ecH;
    /* 3) 우상단 수묵·⚙·|| 기둥은 정보창 윗선에 나란히, 좌상단 연격 배지는 정보창 아래로 */
    var hu = q('.hud-util'), hl = q('.hud-left');
    if (hu) hu.style.top = ecTop + 'px';
    if (hl) hl.style.top = (ecBottom + 10) + 'px';
    /* 4) 내 정보창 — 하단 가로 중앙, 하단 툴팁·버튼 위 여유 */
    var hvW = Math.round(Math.max(200, Math.min(320, SW * 0.56)));
    if (D.heroVitals) D.heroVitals.style.width = hvW + 'px';
    var hvH = D.heroVitals ? D.heroVitals.offsetHeight : 42;
    var botGap = Math.round(Math.max(8, Math.min(14, CH * 0.014)));
    var hvBottom = Math.round(hbTop - botGap), hvTop = hvBottom - hvH;
    if (D.heroVitals) {
      D.heroVitals.style.left = Math.round((SW - hvW) / 2) + 'px';
      D.heroVitals.style.top = hvTop + 'px';
    }
    /* 5) 대치 실루엣 — 실제 알파 bbox 기준 간합 계산 */
    var hv = (BK.duelHero && BK.duelHero(currentWeaponId())) || { l: 0.2334, r: 0.2890 };
    var ev = (BK.duelEnemy && C.enemy && BK.duelEnemy(C.enemy.id)) || { l: 0.36, r: 0.32, tl: 0.47, tr: 0.40 };
    var hhCss = cssVarPx('--hh', 287);
    var hfrac = HA * (hv.l + hv.r), efrac = E * (ev.tl + ev.tr);
    var avail = Math.max(120, SW - edge * 2 - gapMin);
    var s = Math.min(CAP, avail / Math.max(1, hhCss * (hfrac + efrac)));
    var hh = Math.floor(hhCss * s * 10) / 10;
    if (hh * (hfrac + efrac) > avail) hh = Math.floor((avail - 1) / (hfrac + efrac) * 10) / 10;
    var heroW = hh * hfrac, eW = hh * efrac;
    var extra = Math.max(0, avail - heroW - eW);
    var capGap = hh * (SW >= 560 ? 1.2 : 0.95);
    var gapWant = Math.max(gapMin, Math.min(gapMin + extra, Math.max(gapMin, capGap)));
    var span = heroW + eW + gapWant, start = Math.max(edge, Math.round((SW - span) / 2));
    var hcx = start + hh * HA * hv.l;
    var heroLeft = start, heroRight = start + heroW;
    var enemyLeft = start + heroW + gapWant;
    var ecx = enemyLeft + hh * E * ev.tl;
    var enemyRight = enemyLeft + eW;
    /* 세로: 발끝 기준 원근 바닥선 — 내 발끝은 내 정보창 위, 적 발끝은 그보다 dyF 위(후경) */
    var G1 = Math.round(hh * 0.24), dyF = Math.round(hh * 0.19);
    var Fh = Math.round(hvTop - G1), Fe = Fh - dyF;
    D.stageCol.style.setProperty('--hh', hh + 'px');
    D.stageCol.style.setProperty('--hero-cx', hcx.toFixed(1) + 'px');
    D.stageCol.style.setProperty('--hero-bottom', Math.round(CH - Fh) + 'px');
    D.stageCol.style.setProperty('--enemy-cx', ecx.toFixed(1) + 'px');
    D.stageCol.style.setProperty('--enemy-bottom', Math.round(CH - Fe) + 'px');
    D.stageCol.style.setProperty('--epersp', String(E));
    var enemyH = Math.round(hh * ((C.enemySize && C.enemySize.scale) || 1.26) * E * 10) / 10;
    var eTop = Fe - enemyH;
    C.duel = {
      sw: SW, ch: CH, hh: hh, hhCss: hhCss, scale: +s.toFixed(4), persp: E, edge: edge, gapMin: gapMin,
      heroCx: +hcx.toFixed(1), heroFeet: Fh, heroTop: +(Fh - hh).toFixed(1), heroLeft: +heroLeft.toFixed(1), heroRight: +heroRight.toFixed(1), heroWidth: +heroW.toFixed(1),
      enemyCx: +ecx.toFixed(1), enemyFeet: Fe, enemyTop: +eTop.toFixed(1), enemyLeft: +enemyLeft.toFixed(1), enemyRight: +enemyRight.toFixed(1), enemyWidth: +eW.toFixed(1), enemyH: enemyH,
      gap: +(enemyLeft - heroRight).toFixed(1), dyF: dyF,
      ecTop: ecTop, ecBottom: ecBottom, ecW: ecW, ecH: ecH,
      hvTop: hvTop, hvBottom: hvBottom, hvW: hvW, hvH: hvH,
      /* 피격 숫자 앵커(%) — 내 쪽은 내 몸통 위(좌하단), 적 쪽은 적 몸통 위(우상단) */
      heroPopX: +(((heroLeft + heroRight) / 2) / SW * 100).toFixed(2), heroPopY: +(((Fh - hh * 0.34)) / CH * 100).toFixed(2),
      enemyPopX: +(((enemyLeft + enemyRight) / 2) / SW * 100).toFixed(2), enemyPopY: +(((eTop + enemyH * 0.34)) / CH * 100).toFixed(2)
    };
    /* 상태 배지 · 빈틈 표시도 정보창 아래에서 시작 */
    if (D.stagInd) D.stagInd.style.top = (ecBottom + 14) + 'px';
    if (D.execInd) D.execInd.style.top = (ecBottom + 14) + 'px';
    if (D.counterInd) D.counterInd.style.top = (ecBottom + 14) + 'px';
    if (D.shieldBadge) D.shieldBadge.style.top = (ecBottom + 10) + 'px';
  }
  /* v13.1.1: 예고 판 배치 — 적 정보창과 적 캐릭터 사이의 뻥 뚫린 중앙 상단 시선 영역.
     · 가로: 두 실루엣(주인공 오른끝 ↔ 적 왼끝) 사이 빈 공간의 한가운데
     · 세로: 아래끝을 적 머리 위(또는 적과 가로로 겹치지 않으면 정보창 바로 아래)에 붙이고,
             자리가 모자라면 화살표만 줄여( --tgw ) 정보창·캐릭터와 겹침 0을 지킨다. */
  function fitTelegraph() {
    var te = D.telegraph;
    if (!te || !te.classList.contains('on')) return;
    var d = C.duel || null, SW = C.cw || 390, CH = C.ch || 844;
    if (D.tgArrow) D.tgArrow.style.removeProperty('--tgw');
    te.style.marginTop = '0px';
    te.style.top = '0px';
    var sr = D.stageCol.getBoundingClientRect();
    var vis = function (n) {
      if (!n) return false; var cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      var r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0;
    };
    var loc = function (n) { var r = n.getBoundingClientRect(); return { l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top }; };
    var tw = te.offsetWidth, th = te.offsetHeight;
    var hl = d ? d.heroRight : SW * 0.36, er = d ? d.enemyLeft : SW * 0.68;
    var midX = Math.round((hl + er) / 2);
    var half = tw / 2 + 6;
    midX = Math.max(half, Math.min(SW - half, midX));
    var x0 = midX - tw / 2, x1 = midX + tw / 2;
    var ovx = function (b0, b1) { return x1 > b0 + 2 && x0 < b1 - 2; };
    var ecB = d ? d.ecBottom : 110, hvT = d ? d.hvTop : CH - 120;
    var topLim = ecB + 10, botLim = hvT - 8;
    var xOvE = d ? ovx(d.enemyLeft - 2, d.enemyRight + 2) : true;
    if (d && xOvE) botLim = Math.min(botLim, d.enemyTop - 12);
    if (d && ovx(d.heroLeft - 2, d.heroRight + 2)) botLim = Math.min(botLim, d.heroTop - 8);
    /* 상단 HUD 기둥(좌: 연격 배지 · 우: 수묵·⚙·||)과 가로로 겹치면 그 아래로 시작 */
    var cols = [document.querySelector('.hud-left'), document.querySelector('.hud-util')];
    for (var ci = 0; ci < cols.length; ci++) {
      var cn = cols[ci]; if (!cn || !vis(cn)) continue;
      /* 좌상단 연격 배지는 실제로 떠 있을 때(.on)만 시야를 막는다 — 숨은 빈 칸이 예고 판을 밀지 않게 */
      if (cn.className.indexOf('hud-left') >= 0 && !cn.querySelector('.on')) continue;
      var cr = loc(cn);
      if (ovx(cr.l, cr.r)) topLim = Math.max(topLim, Math.round(cr.b + 8));
    }
    /* 자리가 모자라면 화살표만 줄여 맞춘다 */
    var shrink = 0;
    while (th > botLim - topLim && shrink < 3 && D.tgArrow && D.tgArrow.offsetHeight > 28) {
      var arrowH = D.tgArrow.offsetHeight, rest = Math.max(0, th - arrowH);
      var want = Math.max(42, (botLim - topLim) - rest - 4);
      var baseTgw = D.tgArrow.offsetWidth || 120;
      var f = Math.max(0.45, Math.min(0.95, want / arrowH));
      D.tgArrow.style.setProperty('--tgw', Math.max(64, Math.round(baseTgw * f)) + 'px');
      th = te.offsetHeight; tw = te.offsetWidth; shrink++;
    }
    var top;
    if (xOvE) top = botLim - th;                       /* 적 머리 바로 위에 바짝 */
    else top = topLim;                                 /* 적과 가로로 안 겹치면 정보창 아래에서 시작 */
    top = Math.max(topLim, Math.min(top, botLim - th));
    if (top < topLim) top = topLim;
    te.style.left = midX + 'px';
    te.style.top = Math.round(top) + 'px';
    C.tgBox = { l: Math.round(x0), t: Math.round(top), r: Math.round(x1), b: Math.round(top + th), midX: midX, h: th, w: tw, xOvE: xOvE, xOvH: d ? ovx(d.heroLeft - 2, d.heroRight + 2) : false, topLim: topLim, botLim: botLim, shrunk: shrink };
    C.tgTopPx = Math.round(top); C.tgTopPct = +(top / Math.max(1, CH) * 100).toFixed(2);
  }
  function hideTelegraph() {
    D.telegraph.className = 'telegraph';
    D.telegraph.style.marginTop = '';
    refreshFgSafeZones();   /* v12.5: 예고 판이 걷히면 안전 구역도 걷는다 */
    D.telegraph.removeAttribute('data-arrow-role');
    D.telegraph.removeAttribute('data-req');
    D.enemyBody.classList.remove('feint');
    C.feintOn = false;
    refreshGuide();
  }
  /* v9: 4연타 맹공 칩 — 예고 안 첫 줄에 4점 진행도(지나간 타 = 금빛 · 지금 타 = 주홍 점등) */
  function renderRushChip(hit, bump) {
    if (!D.tgRush || !D.trPips) return;
    var info = BK.rushInfo ? BK.rushInfo(hit) : null;
    if (!info) return;
    var total = info.total, idx = info.idx, i;
    if (D.trPips.children.length !== total) {
      D.trPips.innerHTML = '';
      for (i = 0; i < total; i++) D.trPips.appendChild(document.createElement('i'));
    }
    for (i = 0; i < total; i++) {
      D.trPips.children[i].className = i < idx ? 'done' : (i === idx ? 'now' : '');
    }
    D.tgRush.setAttribute('aria-label', BK.RUSH.LABEL + ' ' + info.hit + ' / ' + total);
    if (bump) { D.tgRush.classList.remove('bump'); void D.tgRush.offsetWidth; D.tgRush.classList.add('bump'); }
    fitTelegraph();
  }

  /* ---------------------------------------------------------------------
     HUD 갱신
     --------------------------------------------------------------------- */
  function updateHud() {
    var st = C.run, e = C.enemy, m = C.mods;
    if (!st || !e) return;
    var hpPct = clamp(st.hp / st.maxHp * 100, 0, 100);
    D.hpFill.style.width = hpPct + '%';
    D.hpText.textContent = st.hp + ' / ' + st.maxHp;
    D.hpBar.classList.toggle('low', st.hp <= st.maxHp * 0.35);
    D.guardFill.style.width = clamp(st.guard / m.guardMax * 100, 0, 100) + '%';
    /* v13.1: 일섬·파진 버튼이 곧 기(氣) 게이지 — 내부 채움 + '기 45%' · 100%면 금빛 테두리·박동 */
    var qp = clamp(st.qi / 100, 0, 1), qiR = Math.round(st.qi), qiReady = st.qi >= 100;
    if (D.hissatsuFill) D.hissatsuFill.style.height = (qp * 100).toFixed(1) + '%';
    if (D.hissatsuLb) D.hissatsuLb.textContent = qiReady ? '일섬·파진' : ('기 ' + qiR + '%');
    if (D.hissatsuIc) D.hissatsuIc.textContent = qiReady ? '一' : '';
    D.btnHissatsu.classList.toggle('ready', qiReady);
    D.btnHissatsu.classList.toggle('dim', !qiReady);
    D.btnHissatsu.classList.toggle('charging', !qiReady);
    D.btnHissatsu.setAttribute('data-qi', String(qiR));
    D.btnHissatsu.setAttribute('aria-label', qiReady ? '일섬·파진 — 기 100% 발동 가능' : ('일섬·파진 — 기 ' + qiR + '%'));
    D.ytCount.textContent = st.yangtang;
    D.ytCount.classList.toggle('zero', st.yangtang <= 0);
    D.btnYangtang.classList.toggle('dim', st.yangtang <= 0 || st.hp >= st.maxHp);
    var ep = clamp(e.hp / e.maxHp * 100, 0, 100);
    D.ehpFill.style.width = ep + '%';
    D.ehpText.textContent = e.hp + ' / ' + e.maxHp;
    updatePostureHud();
    updateComboBadge(false);
    updateChainBadge(false);
    /* v12.6.3: 첫 체험 튜토리얼 — 기(氣) 100% 도달 알림(상황형 1줄 · 최초 1회) */
    if (st.qi >= 100 && C.callbacks && C.callbacks.onQiFull) C.callbacks.onQiFull({ qi: st.qi });
  }
  function updateComboBadge(bump) {
    if (C.execUiHide) { D.comboBadge.classList.remove('on', 'bump'); D.comboBadge.classList.add('exec-hide'); return; }   /* v14.0: 처형 일섬 패널이 우선 */
    var c = (C.run && C.run.combo) || 0;
    if (c <= 0) { D.comboBadge.classList.remove('on', 'bump'); return; }
    D.comboBadge.textContent = '연격 ×' + c;
    D.comboBadge.classList.add('on');
    if (bump) { D.comboBadge.classList.remove('bump'); void D.comboBadge.offsetWidth; D.comboBadge.classList.add('bump'); }
  }
  /* v3: 쳐내기 연쇄 배지 (×2 이상 표시) */
  function updateChainBadge(bump) {
    if (C.execUiHide) { D.chainBadge.classList.remove('on', 'bump'); D.chainBadge.classList.add('exec-hide'); return; }   /* v14.0: 처형 일섬 패널이 우선 */
    var ch = (C.run && C.run.parryChain) || 0;
    if (ch < 2) { D.chainBadge.classList.remove('on', 'bump'); return; }
    D.chainBadge.textContent = '쳐내기 연쇄 ×' + ch;
    D.chainBadge.classList.add('on');
    if (bump) { D.chainBadge.classList.remove('bump'); void D.chainBadge.offsetWidth; D.chainBadge.classList.add('bump'); }
  }
  function updateBars() {
    // 무게: 매 프레임 필요한 값만 (체력·가드·기) — 값 변화 시에만 갱신해도 되지만 단순하게 처리
    if (!C.run) return;
    var st = C.run, e = C.enemy, m = C.mods;
    D.hpFill.style.width = clamp(st.hp / st.maxHp * 100, 0, 100) + '%';
    D.guardFill.style.width = clamp(st.guard / m.guardMax * 100, 0, 100) + '%';
    if (e) { D.ehpFill.style.width = clamp(e.hp / e.maxHp * 100, 0, 100) + '%'; D.ehpText.textContent = e.hp + ' / ' + e.maxHp; updatePostureHud(); }
  }

  /* ---------------------------------------------------------------------
     스테이지 배너
     --------------------------------------------------------------------- */
  function showBanner(kind, enemy, stats) {
    var ch = BK.chapter(C.chapter || 1);
    var html = '';
    /* v12.7: 수련전 전용 배너 — 입장(수련전 · 여덟 동작) / 완주(수련전 완료) */
    if (C.pr && C.pr.on) {
      if (kind === 'intro') {
        html = '<div class="sb-kicker">수련전 · 여덟 동작 익히기</div>' +
          '<div class="sb-name">' + enemy.name + '</div>' +
          '<div class="sb-sub">수련 상대 — 체력·약탕 손실 없음</div>' +
          '<div class="sb-weapon">' + enemy.weapon + '</div>';
      } else if (kind === 'clear') {
        var prSec = ((stats && stats.timeMs) || 0) / 1000;
        html = '<div class="sb-kicker">수련전 완료</div>' +
          '<div class="sb-name">여덟 동작 완주</div>' +
          '<div class="sb-sub">쳐내기 · 막기 · 회피 · 파강 · 공격 · 일섬 · 약탕 · 처형</div>' +
          '<div class="sb-stats"><span>시간 <b>' + prSec.toFixed(1) + '초</b></span><span>쳐내기 <b>' + ((stats && stats.parries) || 0) + '</b></span></div>';
      }
      if (html) { D.stageBanner.innerHTML = html; D.stageBanner.className = 'stage-banner on'; return; }
    }
    if (kind === 'intro') {
      html = '<div class="sb-kicker">제' + ch.n + '장 · ' + ch.name + ' — ' + ch.sub + '</div>' +
        '<div class="sb-name">' + enemy.name + '</div>' +
        '<div class="sb-sub">' + enemy.title + '</div>' +
        '<div class="sb-weapon">' + (enemy.boss ? '★ ' : '') + enemy.weapon + '</div>';
    } else if (kind === 'clear') {
      var sec = (stats.timeMs / 1000).toFixed(1);
      html = '<div class="sb-kicker">처단</div>' +
        '<div class="sb-name">' + enemy.name + '</div>' +
        '<div class="sb-sub">' + enemy.title + ' · ' + enemy.weapon + '</div>' +
        '<div class="sb-stats"><span>시간 <b>' + sec + '초</b></span><span>최대 연격 <b>×' + stats.bestCombo + '</b></span><span>쳐내기 <b>' + stats.parries + '</b></span></div>';
    }
    D.stageBanner.innerHTML = html;
    D.stageBanner.className = 'stage-banner on';
  }
  function hideBanner() {
    D.stageBanner.className = 'stage-banner out';
    setTimeout(function () { if (D.stageBanner.classList.contains('out')) D.stageBanner.className = 'stage-banner'; }, 280);
  }

  /* ---------------------------------------------------------------------
     v4: 보스 대치 컷 (2.2초 시네마 레터박스 · 탭하면 즉시 건너뛰기)
     --------------------------------------------------------------------- */
  function buildDuelWeather() {
    if (!D.dcWeather) return;
    D.dcWeather.innerHTML = '';
    var ch2 = C.chapter === 2, ch3 = C.chapter === 3, ch4 = C.chapter === 4, ch5 = C.chapter === 5, ch6 = C.chapter === 6, ch7 = C.chapter === 7, ch8 = C.chapter === 8;
    var i, n;
    /* 제2장(주막 거리 · 해 질 녘)은 빗줄기 없이 흩날리는 낙엽만 · v7 제3장(새벽 나루터)은 해무 띠와 물보라 · v9 제4장(해안 읍성)은 마른 풍씨만 · v10 제5장(강원 협곡)은 낙엽 + 화덕 불씨 · v11 제6장(황해 관아)은 마른 낙엽만 · v12 제7장(평안 국경)은 마른 갈대 + 봉수대 불씨 · 제8장(함경 설산)은 눈보라만 */
    var leafN = ch2 ? 14 : (ch3 ? 0 : (ch4 ? 14 : (ch5 ? 16 : (ch6 ? 12 : (ch7 ? 11 : (ch8 ? 0 : 9))))));
    var rainN = (ch2 || ch6 || ch7 || ch8) ? 0 : (ch3 ? 0 : (ch4 ? 0 : (ch5 ? 0 : 12)));
    var snowN = ch8 ? 42 : 0;
    var mistN = ch3 ? 12 : 0;
    var sprayN = ch3 ? 18 : 0;
    var emberN = ch5 ? 12 : (ch7 ? 8 : 0);
    for (i = 0; i < snowN; i++) {
      var snw = document.createElement('span'); snw.className = 'dc-snow';
      snw.style.left = (Math.random() * 116 - 8) + '%';
      snw.style.top = (-10 + Math.random() * 20) + '%';
      snw.style.animationDuration = (1.1 + Math.random() * 1.5) + 's';
      snw.style.animationDelay = (Math.random() * 1.6) + 's';
      snw.style.opacity = (0.45 + Math.random() * 0.45).toFixed(2);
      snw.style.transform = 'scale(' + (0.6 + Math.random() * 1.1).toFixed(2) + ')';
      D.dcWeather.appendChild(snw);
    }
    for (i = 0; i < emberN; i++) {
      var em = document.createElement('span'); em.className = 'dc-ember';
      em.style.left = (10 + Math.random() * 80) + '%';
      em.style.bottom = (6 + Math.random() * 22) + '%';
      em.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      em.style.animationDelay = (Math.random() * 1.2) + 's';
      D.dcWeather.appendChild(em);
    }
    for (i = 0; i < leafN; i++) {
      var l = document.createElement('span'); l.className = 'dc-leaf';
      l.style.left = (8 + Math.random() * 84) + '%';
      l.style.animationDuration = (1.5 + Math.random() * 1.3) + 's';
      l.style.animationDelay = (Math.random() * 0.8) + 's';
      l.style.transform = 'scale(' + (0.7 + Math.random() * 0.8).toFixed(2) + ')';
      D.dcWeather.appendChild(l);
    }
    for (n = 0; n < rainN; n++) {
      var r = document.createElement('span'); r.className = 'dc-rain';
      r.style.left = (Math.random() * 110 - 5) + '%';
      r.style.animationDuration = (0.55 + Math.random() * 0.5) + 's';
      r.style.animationDelay = (Math.random() * 0.7) + 's';
      D.dcWeather.appendChild(r);
    }
    /* v7: 제3장 장칠복 대치 컷 — 수면에서 피어오르는 안개 띠 + 튀는 물보라 */
    for (i = 0; i < mistN; i++) {
      var ms = document.createElement('span'); ms.className = 'dc-mist';
      ms.style.left = (-20 + Math.random() * 110) + '%';
      ms.style.top = (46 + Math.random() * 34) + '%';
      ms.style.animationDuration = (4.2 + Math.random() * 3.2) + 's';
      ms.style.animationDelay = (Math.random() * 1.4) + 's';
      ms.style.width = (120 + Math.random() * 160) + 'px';
      ms.style.height = (36 + Math.random() * 46) + 'px';
      ms.style.opacity = (0.10 + Math.random() * 0.14).toFixed(2);
      D.dcWeather.appendChild(ms);
    }
    for (n = 0; n < sprayN; n++) {
      var sp = document.createElement('span'); sp.className = 'dc-spray';
      sp.style.left = (10 + Math.random() * 80) + '%';
      sp.style.bottom = (4 + Math.random() * 14) + '%';
      sp.style.animationDuration = (0.9 + Math.random() * 0.9) + 's';
      sp.style.animationDelay = (Math.random() * 1.1) + 's';
      D.dcWeather.appendChild(sp);
    }
  }
  function clearDuelTimers() {
    (C.duelTimers || []).forEach(function (id) { clearTimeout(id); });
    C.duelTimers = [];
  }
  function startNormalIntro() {
    C.phase = 'intro';
    C.introUntil = C.gt + 1300;
    D.heroWrap.classList.remove('intro'); void D.heroWrap.offsetWidth; D.heroWrap.classList.add('intro');
    showBanner('intro', C.enemy);
    Sfx.unlock(); Sfx.draw(currentWeaponId());
    // 발도 섬광
    var hr = localRect(D.heroWrap);
    addInkLine(hr.x + hr.w * 0.20, hr.y + hr.h * 0.26, hr.x + hr.w * 0.72, hr.y + hr.h * 0.58, 12, '#fff3d9', 0.95, 480);
    setTimeout(function () { D.heroWrap.classList.remove('intro'); }, 600);
    defaultHint();
  }
  function startDuelCut() {
    var cut = C.enemy && BK.duelCutFor(C.enemy.id);
    if (!cut) { startNormalIntro(); return; }
    /* v4.1: 보스 대치 컷 진입과 함께 보스 테마(bgm-boss)로 크로스페이드 */
    if (window.BKBgm) window.BKBgm.set('boss');
    C.phase = 'duelcut';
    C.duelCutUntil = C.gt + BK.DUEL_CUT_MS;
    C.duelCutT0 = C.gt;
    clearDuelTimers();
    C.duelDrawPlayed = false;   /* v5.1: 이번 대치 컷에서 발도 녹음이 울렸는지 */
    D.dcBossRole.textContent = cut.role;
    D.dcBossName.textContent = cut.boss;
    /* v7: 대치 컷 무기 배지 (장칠복 — '등패 · 환도') */
    if (D.dcBossWeapon) {
      D.dcBossWeapon.textContent = cut.showWeapon ? cut.weapon : '';
      D.dcBossWeapon.hidden = !cut.showWeapon;
    }
    D.dcBossLine.textContent = cut.bossLine;
    D.dcHeroLine.textContent = cut.heroLine;
    D.dcSfx.textContent = cut.sfx;
    buildDuelWeather();
    D.stageBanner.className = 'stage-banner';
    D.duelCut.classList.remove('on'); void D.duelCut.offsetWidth; D.duelCut.classList.add('on');
    D.battle.classList.add('duelcut-on');
    setHint('');
    /* v11.5 정적 → 칼날 울림: 입장 톡(Sfx.tap) 제거 — 보스 대사가 정적 속에 놓이고,
       1040ms 에 칼 뽑는 소리(draw 1.15× · 녹음 시작 50ms 뒤 마찰이 시각 칼날 1080ms 와 맞물림), 1090ms 흔들림·진동 */
    var dct = BK.DUEL_CUT_TUNE || { DRAW_AT: 1040, SHAKE_AT: 1090, DRAW_BOOST: 1.15 };
    Sfx.unlock();
    C.duelCue = { tap: false, drawAt: dct.DRAW_AT, shakeAt: dct.SHAKE_AT, boost: dct.DRAW_BOOST, t0: Math.round(C.gt) };
    C.duelTimers.push(setTimeout(function () {
      if (C.active && C.phase === 'duelcut') { Sfx.sheen(currentWeaponId(), dct.DRAW_BOOST); C.duelDrawPlayed = true; C.duelDrawAt = Math.round(C.gt); }
    }, dct.DRAW_AT));
    C.duelTimers.push(setTimeout(function () {
      if (C.active && (C.phase === 'duelcut' || C.phase === 'intro')) { addShake(4, 140); vibrate(22); C.duelShakeAt = Math.round(C.gt); }
    }, dct.SHAKE_AT));
  }
  function endDuelCut(skipped) {
    clearDuelTimers();
    D.duelCut.classList.remove('on');
    D.battle.classList.remove('duelcut-on');
    if (C.phase !== 'duelcut') return;
    var drewInCut = !!C.duelDrawPlayed;
    C.duelDrawPlayed = false;
    C.phase = 'intro';
    C.introUntil = C.gt + (skipped ? 700 : 1250);
    D.heroWrap.classList.remove('intro'); void D.heroWrap.offsetWidth; D.heroWrap.classList.add('intro');
    showBanner('intro', C.enemy);
    /* v5.1: 대치 컷 sheen 에서 이미 발도 녹음이 울렸으면 인트로에서 중복 재생하지 않는다 (빠르게 건너뛴 경우만 발도음) */
    if (!drewInCut) Sfx.draw(currentWeaponId());
    var hr = localRect(D.heroWrap);
    addInkLine(hr.x + hr.w * 0.20, hr.y + hr.h * 0.26, hr.x + hr.w * 0.72, hr.y + hr.h * 0.58, 12, '#fff3d9', 0.95, 480);
    setTimeout(function () { D.heroWrap.classList.remove('intro'); }, 600);
  }

  /* ---------------------------------------------------------------------
     공격 흐름
     --------------------------------------------------------------------- */
  function startHit() {
    /* v12.7: 수련전 — 고정 패턴 스펙(C.pr.pendingHit)을 우선 사용 */
    var prHit = (C.pr && C.pr.on && C.pr.pendingHit) ? C.pr.pendingHit : null;
    if (prHit) C.pr.pendingHit = null;
    var h = prHit || C.pattern.hits[C.hitIdx];
    C.hitSeq++;
    /* v6: 엇박자 페이크 — fake(ms) 만큼 예고가 멈춫했다가 실제 타격 (strikeAt = t0 + windup + fake) */
    var fake = Math.max(0, Math.round(h.fake || 0));
    var hit = {
      seq: C.hitSeq, idx: C.hitIdx, total: C.pattern.hits.length,
      dir: h.dir, heavy: !!h.heavy, crush: !!h.crush, windup: h.windup, fake: fake, feint: fake > 0, damage: h.damage,
      riposte: !!(h.riposte || C.pattern.riposte),
      /* v9: 4연타 맹공 — 4타 이상 패턴은 1~3타를 쳐내도 경직되지 않고 흐름이 이어진다 */
      rush: !!C.pattern.rush,
      t0: C.gt, feintAt: C.gt + h.windup, strikeAt: C.gt + h.windup + fake, grace: BK.GRACE_MS + C.mods.parryWindow,
      events: [], resolved: false
    };
    if (hit.rush && C.hitIdx === 0) {
      C.rushParried = 0;
      C.lastRush = { clear: false, broken: false, total: hit.total, parried: 0, at: Math.round(C.gt), enemyId: C.enemy.id, pattern: C.pattern.id };
    }
    hit.resolveAt = hit.strikeAt + hit.grace;
    /* v12.6.2: 첫 체험 튜토리얼 — 본 튜토리얼 진행 중 첫 3회 예고만 시간 배율 0.6배 + 판정 여유 +110ms */
    var tutOn = !!(C.callbacks && C.callbacks.tutActive && C.callbacks.tutActive());
    var tutDone = (C.callbacks && C.callbacks.tutCount) ? C.callbacks.tutCount() : 0;
    if (tutOn && tutDone < BK.TUT.TRIALS) {
      hit.tut = tutDone;
      hit.grace = hit.grace + BK.TUT.GRACE_BONUS_MS;
      hit.resolveAt = hit.strikeAt + hit.grace;
      C.tutSlow = true;
    } else {
      hit.tut = null;
      C.tutSlow = false;
    }
    var tutK = (hit.tut != null) ? (1 / BK.TUT.SLOW) : ((hit.pr && C.tutSlow) ? (1 / BK.PRACTICE.SLOW) : 1);   /* 체험 예고는 적 예비동작 타이머도 같은 배율로 늘린다 */
    /* v12.7: 수련전 — 고정 패턴 예고는 시간 배율 0.6배 + 판정 여유 +110ms (본전 hit.tut 체험과 같은 방식·다른 상태) */
    if (prHit) {
      hit.pr = true;
      hit.tut = null;
      hit.grace = BK.GRACE_MS + ((C.mods && C.mods.parryWindow) || 0) + BK.PRACTICE.GRACE_BONUS_MS;
      hit.resolveAt = hit.strikeAt + hit.grace;
      C.tutSlow = true;
      C.pr.snap = { hp: C.run.hp, guard: C.run.guard, qi: C.run.qi };
    } else {
      hit.pr = false;
    }
    C.feintOn = false;
    C.hit = hit;
    C.phase = 'telegraph';
    if (C.run) C.run.badotFirst = false;   // v5·v13.2: 옛 필드 호환(판정에 쓰지 않음)
    C.counterGraceUntil = 0;
    /* v4.2: 예고 시작 직전(SWIPE_LEAD_MS=150ms 안)에 끌어 둔 선행 스와이프를 이번 공격에 그대로 접수 */
    if (C.swipeBuf && BK.swipeLeadOk(C.swipeBuf.t, C.gt)) {
      hit.events.push({ kind: 'swipe', dir: C.swipeBuf.dir, dx: C.swipeBuf.dx, dy: C.swipeBuf.dy, t: C.swipeBuf.t, lead: true });
      showReason('조금 빨라도 받아냄!', false);
    }
    C.swipeBuf = null;
    D.enemyBody.classList.remove('staggered', 'hit');
    D.enemyBody.classList.toggle('heavy-glow', hit.heavy);
    D.heavyEdge.classList.toggle('on', hit.heavy);
    D.stagInd.classList.remove('on');
    // v2 일체형 공격 포즈로 스왑 (보스 붉은 강타는 heavy 포즈)
    setEnemyPose(BK.enemyPoseFor('telegraph', hit, C.enemy.id));
    /* v6.2: 예비 숙임(뒤로 살짝 물러나 웅크림 · windup의 32%) → 예고 자세로 촛점(나머지 68%) */
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    D.enemyBody.style.transitionDuration = Math.round(hit.windup * 0.32 * tutK) + 'ms';
    D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.3,.05,.45,1)';
    D.enemyBody.style.transform = ENEMY_ANTIC[hit.dir] || 'scale(.982,.992)';
    var windMs = Math.max(60, hit.windup * tutK);
    C.anticTimer = setTimeout(function () {
      if (!C.active || C.hit !== hit || C.phase !== 'telegraph') return;
      D.enemyBody.style.transitionDuration = Math.round(windMs * 0.68) + 'ms';
      D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.2,.7,.3,1)';
      D.enemyBody.style.transform = hit.heavy ? 'rotate(-4deg) translateX(-2.5%) scale(1.035)' : (ENEMY_WIND[hit.dir] || 'rotate(-2.4deg) translateX(-1.5%) scale(1.015)');
    }, Math.round(windMs * 0.32));
    showTelegraph(hit);
    /* v12.6.2: 첫 체험 튜토리얼 — 체험 예고가 떴음을 알린다(UI 가 예고 판 스포트라이트·1줄 안내) */
    if (hit.tut != null && C.callbacks && C.callbacks.tutHit) {
      C.callbacks.tutHit({ trial: hit.tut, dir: hit.dir, req: BK.parryReq(hit.dir), heavy: !!hit.heavy, crush: !!hit.crush, rush: !!hit.rush });
    }
    /* v12.7: 수련전 — 고정 예고가 떴음을 알린다(UI 가 예고 판 스포트라이트·단계 1줄 안내) */
    if (hit.pr && C.callbacks && C.callbacks.onPractice) {
      C.callbacks.onPractice({ ev: 'hit', step: C.pr.step, key: prKey(C.pr.step), dir: hit.dir, req: BK.parryReq(hit.dir), heavy: !!hit.heavy });
    }
    Sfx.tap();
    setHint(hit.riposte ? (hit.heavy ? '기습 반격! <b>붉은 강타</b> — 짧게 탭 회피 · 길게 눌렀다 떼면 <b>파강(破剛)</b>' : '기습 반격! 화살표 방향으로 <b>스와이프</b>해 쳐내기!') :
      (hit.crush ? '<b>가드 파괴 강타</b>! 막으면 <b>가드 붕괴·기 손실</b> — 짧게 탭 <b>회피</b> · 길게 눌렀다 떼면 <b>파강(破剛)</b>' :
      (hit.heavy ? '붉은 강타! <b>4분면 짧게 탭</b>=회피 · 길게 눌렀다 타이밍에 떼면 <b>파강(破剛)</b>' :
      (hit.rush ? '<b>4연타 맹공</b> (' + (hit.idx + 1) + '/' + hit.total + ')! 네 번 연달아 화살표 방향으로 <b>스와이프</b> — 한 타라도 놓치면 끊긴다' :
      (hit.fake ? '엇박자 페이크! <b>멈칫</b> 뒤 진짜 타격 — 화살표 방향으로 <b>스와이프</b>' : '화살표 방향으로 <b>스와이프</b> = 쳐내기!')))));
    /* v12.7: 수련전 — 단계별 1줄 힌트로 교체 */
    if (hit.pr) setHint(BK.prHint(prKey(C.pr.step)));
  }

  function startStrike() {
    var hit = C.hit;
    C.phase = 'strike';
    clearTimeout(C.anticTimer);
    if (C.feintOn) { C.feintOn = false; D.telegraph.classList.remove('feint'); D.enemyBody.classList.remove('feint'); }
    D.enemyBody.style.transitionDuration = '110ms';
    D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.3,.1,.4,1)';
    D.enemyBody.style.transform = ENEMY_STRIKE[hit.dir] || 'translate(4%, 1.5%) rotate(3.5deg)';
    enemyStrikeSmear(hit);   /* v6.2: 강타·획두름에도 수먹 스미어 잔상 */
    Sfx.whoosh(false);
  }

  function resolveHit() {
    var hit = C.hit; hit.resolved = true;
    var evs = hit.events, swipes = [], dodges = [], releases = [], i;
    for (i = 0; i < evs.length; i++) {
      if (evs[i].kind === 'swipe') swipes.push(evs[i]);
      else if (evs[i].kind === 'dodge') dodges.push({ dir: evs[i].dir, t: evs[i].t, timed: (hit.resolveAt - evs[i].t) <= BK.timedDodgeWindow(C.run, C.mods, C.enemy) });
      else if (evs[i].kind === 'release') releases.push(evs[i]);
    }
    var input = { kind: 'none', dir: null, timed: false };
    if (hit.heavy) {
      /* v4 파강(破剛): 홀드 해제 시각이 충돌(strikeAt) ±220ms 안이면 정면 역카운터 */
      var rel = releases.length ? releases[releases.length - 1] : null;
      var pkOk = rel ? BK.pakangTimingOk(rel.t, hit.strikeAt) : false;
      if (pkOk) input = { kind: 'pakang', pakang: true };
      else if (dodges.length) { var dh = dodges[dodges.length - 1]; input = { kind: 'dodge', dir: dh.dir, timed: dh.timed }; }
      else if (rel) input = { kind: 'pakang', pakang: false };
      else if (C.blocking) input = { kind: 'block', dir: null };
      else if (swipes.length) { var hs = swipes[swipes.length - 1]; input = { kind: 'parry', dir: hs.dir, dx: hs.dx, dy: hs.dy }; }
    } else {
      var okDir = null, okEv = null;
      /* v4.2: 방향 분류만이 아니라 실제 드래그 벡터까지 보고 관대 매칭 (±55°) */
      for (i = 0; i < swipes.length; i++) if (BK.isSwipeMatchingParry(hit.dir, swipes[i].dir, swipes[i].dx, swipes[i].dy)) { okDir = swipes[i].dir; okEv = swipes[i]; }
      if (okDir) input = { kind: 'parry', dir: okDir, dx: okEv.dx, dy: okEv.dy };
      else if (dodges.length) { var dn = dodges[dodges.length - 1]; input = { kind: 'dodge', dir: dn.dir, timed: dn.timed }; }
      else if (C.blocking) input = { kind: 'block', dir: null };
      else if (swipes.length) { var ls = swipes[swipes.length - 1]; input = { kind: 'parry', dir: ls.dir, dx: ls.dx, dy: ls.dy }; }
    }
    var atk = { dir: hit.dir, heavy: hit.heavy, crush: !!hit.crush, damage: hit.damage };
    var res = BK.resolveIncoming(atk, input, C.run, C.mods, C.enemy.staggerMs, C.enemy);
    BK.applyDefense(C.run, res);
    C.lastOutcome = res;
    /* v12.7: 수련전 — 고정 패턴 8단계는 별도 흐름으로 받아낸다(본전 resolveHit 로직 무변) */
    if (C.pr && C.pr.on && hit.pr) { prResolve(hit, res); return; }
    /* v12.6.2: 첫 체험 튜토리얼 — 체험 예고 1회 종료(시간 배율 복귀 + 결과 콜백) */
    if (hit.tut != null) {
      C.tutSlow = false;
      if (C.callbacks && C.callbacks.tutResolved) {
        C.callbacks.tutResolved({ trial: hit.tut, outcome: res.outcome, dir: hit.dir, heavy: !!hit.heavy, crush: !!hit.crush });
      }
    } else if (C.tutSlow) {
      C.tutSlow = false;
    }
    /* v11.4 회생(回生): 위기에서 살아났다 — 팝업으로 알린다 */
    if (res.lastStandHeal) fbPopup('회생(回生)! 체력 +' + res.lastStandHeal + ' · 기 +' + (res.lastStandQi || 0), 'gold big', { side: 'hero' });
    if (res.guardLoss) C.lastGuardHit = C.gt;
    /* v9: 4연타 맹공 — 1~3타를 쳐내면 예고 판을 gap 상태로 유지해 4연타 칩이 끊기지 않게 보여 준다 */
    var rushHit = !!hit.rush;
    var rushMid = rushHit && res.outcome === 'parry' && (hit.idx + 1) < hit.total;
    if (rushMid) {
      D.telegraph.className = 'telegraph on rush gap';
      D.tgBar.style.width = '0%';
      D.enemyBody.classList.remove('feint');
      C.feintOn = false;
    } else {
      hideTelegraph();
    }
    D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('heavy-glow');

    if (res.outcome === 'parry') {
      if (rushHit) C.rushParried = (C.rushParried || 0) + 1;
      C.run.stats.parries = (C.run.stats.parries || 0) + 1;
      C.run.stats.bestChain = Math.max(C.run.stats.bestChain || 0, res.chain || 0);
      BK.addFirepower(C.run, 'none', 0, { chain: res.chain || 0, parries: 1 });   /* v12.5 화력 리포트 — 이번 판 최고 연쇄 · v14.0 쳐내기 수 */
      C.pendingCounter = false;
      doHitstop();
      Sfx.clang(res.chain >= 3 ? 1 : 0, C.enemy.id, 'parry', currentWeaponId()); vibrate(35);
      var pmot = currentMotion();
      addShake(5 * pmot.shakeMul, 130);
      spawnSparks(contactPoint(), res.chain >= 3 ? 34 : 26, true);
      inkTrailFromHero(input.dir, true, 1);
      heroTransientPose(BK.heroParryPose(input.dir), BK.heroHoldMs('parry', currentWeaponId()), input.dir, 'parry');
      heroPose(HERO_PAR[input.dir] || 'parry-r', pmot.parryMs);
      zoomPunch(res.chain >= 2 ? 'CHAIN' : 'PARRY');
      if (rushMid) {
        /* 1~3타: 큰 팝업 없이 칩 점등·연쇄 배지로만 알린다 (다음 타 예고와 겹침 0)
           v9: 맹공 중에는 균형이 먼저 차도 처형 창을 열지 않고 네 타의 흐름을 끝까지 이어 준다 — 마지막 타를 쳐내면 돌파와 함께 처형 찬스 */
        updateChainBadge(true);
        addEnemyPosture(res.postureGain);
        if (res.syn) fireSynergy(res.syn);
        if (C.lastRush) C.lastRush.parried = C.rushParried;
        updateHud();
        continueRush();
        return;
      }
      fbPopup('완벽 쳐내기!', 'gold big');
      /* v9·v13.2: 4연타 맹공 돌파 — 네 타를 모두 쳐내면 기 보너스 (균형은 횟수제라 보너스 없음) */
      var rushClear = rushHit && C.rushParried >= hit.total;
      var rcb = rushClear ? BK.rushClearBonus() : null;
      if (rushClear) fbPopup(BK.RUSH.CLEAR_POPUP, 'gold big');
      if (res.chain >= 2) {
        fbPopup('쳐내기 연쇄 ×' + res.chain + ' · 기 +' + (res.qiGain + (rcb ? rcb.qi : 0)) + (rcb ? ' (+' + rcb.qi + ')' : ''), 'gold');
        updateChainBadge(true);
        addFocusCondense(res.chain, bladeTipPoint());   /* v6.2: 2연쇄+ 기운 응축 + 외곽 집중선 */
      }
      if (res.syn) fireSynergy(res.syn);   // v5 비기 천뢰연환: 연쇄 ×3+ 기 +10
      updateHud();
      addEnemyPosture(res.postureGain);
      if (res.postureGain) fbPopup('균형 −' + res.postureGain, 'small', { side: 'enemy' });
      if (rushClear) {
        C.run.qi = Math.min(100, C.run.qi + rcb.qi);
        C.rushClears = (C.rushClears || 0) + 1;
        if (C.run.stats) C.run.stats.rushClears = (C.run.stats.rushClears || 0) + 1;
        C.lastRush = { clear: true, broken: false, total: hit.total, parried: C.rushParried, qi: rcb.qi, posture: 0, at: Math.round(C.gt), enemyId: C.enemy.id, pattern: C.pattern.id };
      }
      updateHud();
      /* v13.2: 순수 균형 게이지 0(붕괴) → 처형 일섬 활성 */
      if (postureFull()) startExecutionWindow();
      else startEnemyStagger(res.staggerMs);
    } else if (res.outcome === 'pakang') {
      C.run.stats.pakangs = (C.run.stats.pakangs || 0) + 1;
      C.pendingCounter = false;
      doHitstop(res.hitstop || BK.PAKANG.HITSTOP_MS);
      /* v5.1: 정상 로드 시 파강 녹음(pakang)만 — 기존 합성 타격음·북은 폴백에서만 겹치지 않게 재생 */
      var pkSampled = Sfx.clang(2, C.enemy.id, 'pakang', currentWeaponId());
      if (!pkSampled) Sfx.drum();
      vibrate([40, 25, 85]);
      addShake(hit.crush ? 18 : 14, hit.crush ? 280 : 220);
      spawnSparks(contactPoint(), hit.crush ? 52 : 42, true);
      inkTrailFromHero('UP', true, 1.25);
      heroTransientPose('parry-high', BK.heroHoldMs('pakang'), 'UP', 'pakang');
      heroPose('parry-up', Math.max(320, currentMotion().parryMs + 20));
      triggerSpaceCut('pakang');
      zoomPunch('PAKANG');
      fbPopup('파강(破剛)!', 'gold big');
      addEnemyPosture(res.postureGain);
      fbPopup('균형 −' + res.postureGain + ' · 기 +' + res.qiGain, 'gold', { side: 'enemy' });
      if (hit.crush) recordCrush('pakang', res);
      updateHud();
      if (postureFull()) startExecutionWindow();
      else startEnemyStagger(res.staggerMs || BK.PAKANG.STAGGER_MS);
    } else if (res.outcome === 'pakangfail') {
      C.pendingCounter = false;
      Sfx.hit(); vibrate(70);
      addShake(11, 280); flashRed();
      clearHeroTransient(); heroPose('hurt', 300);
      inkSlashOnHero();
      fbPopup('파강 실패! -' + res.damage, 'verm big', { side: 'hero' });
      updateHud();
      if (C.run.hp <= 0) { defeat(); return; }
      afterHitContinue();
    } else if (res.outcome === 'dodge') {
      C.run.stats.dodges = (C.run.stats.dodges || 0) + 1;
      Sfx.whoosh(true); vibrate(18);
      heroTransientPose('dodge', BK.heroHoldMs('dodge'), input.dir === 'R' ? 'R' : 'L', 'dodge');
      heroPose('dodge-' + (input.dir === 'R' ? 'r' : 'l'), 250);
      spawnHeroGhost();
      inkTrailFromHero(input.dir === 'R' ? 'R' : 'L', false, 0.6);
      if (res.counter) {
        C.run.stats.counters = (C.run.stats.counters || 0) + 1;
        C.pendingCounter = true;
        fbPopup(res.text && res.text.indexOf('큰 반경') >= 0 ? res.text : '간발 회피!', 'gold big');
        if (res.syn) fireSynergy(res.syn);   // v5 비기 무영보법: 간발 회피 균형 +12
      } else {
        C.pendingCounter = false;
        fbPopup(res.text, 'gold');
      }
      if (hit.crush) recordCrush('dodge', res);
      updateHud();
      if (res.counter) {
        addEnemyPosture(res.postureGain);
        if (res.postureGain) fbPopup('균형 −' + res.postureGain, 'small', { side: 'enemy' });
      }
      if (postureFull()) {
        C.pendingCounter = false;
        startExecutionWindow();
      } else if (res.staggerMs > 0) {
        C.pendingCounter = false;
        startEnemyStagger(res.staggerMs);
      } else {
        afterHitContinue();
      }
    } else if (res.outcome === 'block') {
      C.run.stats.blocks = (C.run.stats.blocks || 0) + 1;
      Sfx.block(); vibrate(25);
      addShake(5, 150);
      spawnSparks(contactPoint(), 10, false);
      heroPose('block', 0);
      /* v11.4 호신(護身): 가드 대신 기로 막아냈다 */
      if (res.guardShield) fbPopup('호신(護身)! 기 −' + (res.qiLoss || 0), 'gold');
      fbPopup(res.text + ' -' + res.damage, 'small', { side: 'hero' });
      updateHud();
      afterHitContinue();
    } else if (res.outcome === 'guardbreak') {
      C.run.stats.blocks = (C.run.stats.blocks || 0) + 1;
      C.pendingCounter = false;
      C.rushParried = 0;
      Sfx.block(); Sfx.hit(); vibrate([40, 30, 60]);
      addShake(12, 260); flashRed();
      clearHeroTransient(); heroPose('hurt', 340);
      fbPopup('가드 붕괴! -' + res.damage, 'verm', { side: 'hero' });
      /* v10: 가드 파괴 강타 — 막기 홀드로 버틴 대가: 가드 전량 소실 + 기 손실 + 긴 플레이어 경직 */
      if (hit.crush) {
        C.crushBreaks = (C.crushBreaks || 0) + 1;
        if (C.run.stats) C.run.stats.crushBreaks = (C.run.stats.crushBreaks || 0) + 1;
        fbPopup('가드 파괴 강타! 기 −' + (res.qiLoss || BK.CRUSH.GUARD_QI_LOSS), 'verm big', { side: 'hero' });
        addShake(16, 300); vibrate([50, 30, 70]);
        recordCrush('guardbreak', res);
      }
      updateHud();
      if (C.run.hp <= 0) { defeat(); return; }
      playerStun(res.playerStunMs);
    } else {
      // hit / parryfail
      C.pendingCounter = false;
      Sfx.hit(); vibrate(70);
      addShake(11, 280); flashRed();
      clearHeroTransient(); heroPose('hurt', 300);
      inkSlashOnHero();
      fbPopup((res.outcome === 'parryfail' ? '빗나간 쳐내기! -' : '-') + res.damage, 'verm big', { side: 'hero' });
      /* v4.2: 왜 맞았는지 1초 안에 알 수 있는 짧은 원인 피드백 */
      if (res.outcome === 'parryfail') {
        if (hit.crush) showReason('가드 파괴 강타는 회피·파강!', true);
        else if (hit.heavy) showReason('붉은 강타는 회피/파강!', true);
        else showReason('방향 빗나감! ' + (BK.REQ_ARROW[BK.parryReq(hit.dir)] || '') + ' 방향으로', true);
      } else {
        showReason('조금 늦음! 화살표 방향으로 스와이프', true);
      }
      if (hit.crush) recordCrush(res.outcome, res);
      updateHud();
      if (C.run.hp <= 0) { defeat(); return; }
      afterHitContinue();
    }
  }

  /* v9: 4연타 맹공 계속 — 1~3타를 쳐낸 직후 경직 없이 짧은 gap 뒤 다음 타 예고로 이어 간다 */
  function continueRush() {
    if (!C.active || !C.hit) return;
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    D.enemyBody.style.transitionDuration = '90ms';
    D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.3,.1,.4,1)';
    D.enemyBody.style.transform = '';
    setEnemyPose('idle');
    C.phase = 'gap';
    var next = C.pattern.hits[C.hit.idx + 1];
    C.gapUntil = C.gt + ((next && next.gap) || 140);
    C.hitIdx++;
    /* 칩 4점: 방금 쳐낸 타까지 금빛, 다음 타는 기다리는 상태 */
    if (D.trPips) {
      for (var pi = 0; pi < D.trPips.children.length; pi++) D.trPips.children[pi].className = pi < C.hitIdx ? 'done' : '';
    }
    setHint('<b>4연타 맹공</b> (' + (C.hitIdx + 1) + '/' + C.pattern.hits.length + ') — 다음 타를 기다려라!');
  }

  function afterHitContinue() {
    clearTimeout(C.anticTimer);
    var dir = C.hit && C.hit.dir;
    /* v9: 4연타 맹공 중단 — 한 타라도 놓치면(맞음·막기·회피·빗나간 쳐내기·파강 실패) 맹공이 끊기고 적이 자세를 고쳐 잡는다 */
    if (C.hit && C.hit.rush && (C.hit.idx + 1) < C.hit.total) {
      clearTimeout(C.followTimer);
      C.rushParried = 0;
      C.rushBroken = (C.rushBroken || 0) + 1;
      C.lastRush = { clear: false, broken: true, total: C.hit.total, parried: 0, at: Math.round(C.gt), enemyId: C.enemy.id, pattern: C.pattern ? C.pattern.id : '' };
      if (C.pendingCounter) {
        C.pendingCounter = false;
        startCounterWindow((C.lastOutcome && C.lastOutcome.counterMs) || BK.counterMsOf(C.mods));
        return;
      }
      D.enemyBody.style.transitionDuration = '220ms';
      D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.2,.7,.3,1)';
      D.enemyBody.style.transform = '';
      C.phase = 'idle';
      setEnemyPose('idle');
      C.nextAttackAt = C.gt + 760 + Math.random() * 420;
      defaultHint();
      return;
    }
    /* v6.2: 팔로우스루 — 휘두른 관성을 이기지 못하고 한 번 더 실렸다가 부드럽게 복귀 */
    clearTimeout(C.followTimer);
    D.enemyBody.style.transitionDuration = '95ms';
    D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.25,.6,.35,1)';
    D.enemyBody.style.transform = ENEMY_FOLLOW[dir] || 'translate(5%, 2%) rotate(4deg) scale(1.03)';
    C.followTimer = setTimeout(function () {
      if (!C.active || C.phase === 'won' || C.phase === 'lost') return;
      if (C.phase !== 'idle' && C.phase !== 'gap') return;
      D.enemyBody.style.transitionDuration = '260ms';
      D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.2,.7,.3,1)';
      D.enemyBody.style.transform = '';
    }, 105);
    if (C.hit.idx + 1 < C.pattern.hits.length) {
      C.phase = 'gap';
      setEnemyPose(BK.enemyPoseFor('gap', C.hit, C.enemy.id));
      C.gapUntil = C.gt + (C.pattern.hits[C.hit.idx + 1].gap || 150);
      C.hitIdx++;
      return;
    }
    if (C.pendingCounter) {
      C.pendingCounter = false;
      startCounterWindow((C.lastOutcome && C.lastOutcome.counterMs) || BK.counterMsOf(C.mods));
      return;
    }
    C.phase = 'idle';
    setEnemyPose('idle');
    C.nextAttackAt = C.gt + 640 + Math.random() * 480;
    defaultHint();
  }

  function playerStun(ms) {
    C.phase = 'stun';
    C.stunUntil = C.gt + ms;
    C.blocking = false;
    C.holdQuad = null;
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    D.guardBar.classList.add('broken');
    hideTelegraph();
    D.heavyEdge.classList.remove('on');
    D.enemyBody.style.transitionDuration = '240ms';
    D.enemyBody.style.transform = '';
    setEnemyPose('idle');
    applyHeroPose();
    setHint('<b>가드 붕괴!</b> 잠시 움직일 수 없다');
  }

  function startEnemyStagger(ms, src) {
    hideTelegraph();
    if (C.enemy.hp <= 0) return;
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    BK.endStagger(C.run);
    /* v12.6.3: 첫 체험 튜토리얼 — 첫 공격 기회(빈틈)는 여유 있게(+OPEN_BONUS_MS, 최초 1회) */
    if (C.callbacks && C.callbacks.tutOpeningBonus) ms += (C.callbacks.tutOpeningBonus() || 0);
    C.phase = 'stagger';
    C.staggerUntil = C.gt + ms;
    C.staggerDur = ms;
    C.clashStaggerUntil = (src === 'clash') ? C.gt + ms : 0;   /* v12.5: 역투 승리 대경직 여부 */
    C.staggerSlashN = 0;
    C.lastSlashAt = -9999;
    D.enemyBody.classList.remove('hit');
    D.enemyBody.classList.add('staggered');
    D.enemyBody.style.transitionDuration = '260ms';
    D.enemyBody.style.transform = 'rotate(-7deg) translate(-3%, 4%) scale(.975)';
    setEnemyPose('stagger');
    applyHeroPose();
    D.stagBar.style.width = '100%';
    D.stagInd.classList.add('on');
    updateComboBadge(false);
    setHint('빈틈! <b>연속 베기</b> — 마구 스와이프!');
    /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회(빈틈)가 열렸음을 알린다(UI 가 스포트라이트·공격 1줄) */
    if (C.callbacks && C.callbacks.onOpening) C.callbacks.onOpening({ kind: 'stagger', ms: ms });
  }
  function endEnemyStagger() {
    BK.endStagger(C.run);
    /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회(빈틈) 종료 */
    if (C.callbacks && C.callbacks.onOpeningEnd) C.callbacks.onOpeningEnd({ kind: 'stagger' });
    C.clashStaggerUntil = 0;
    D.stagInd.classList.remove('on');
    D.enemyBody.classList.remove('staggered');
    D.enemyBody.style.transitionDuration = '280ms';
    D.enemyBody.style.transform = '';
    setEnemyPose('idle');
    updateComboBadge(false);
    C.phase = 'idle';
    C.nextAttackAt = C.gt + 700 + Math.random() * 420;
    defaultHint();
    /* v12.7: 수련전 — 5단계 빈틈에서 3회를 못 채우고 닫히면 같은 단계를 다시 연다 */
    if (C.pr && C.pr.on && C.pr.step === 5 && !C.pr.passed) {
      C.pr.slashOk = false; C.pr.awaiting = 'attack';
      prEmit({ ev: 'retry', step: 5, key: 'attack', outcome: 'timeout' });
    }
    // 보스 2페이즈(체력 50%) · v12 최종 보스 3페이즈(67% → 2페이즈, 34% → 3페이즈) — 페이즈 진입 순간 칼날 대치 力鬪(역투 · 힘겨루기) 발동
    var np = BK.nextClashPhase ? BK.nextClashPhase(C.enemy) : 0;
    if (np) {
      startClash(np);
      return;
    }
    /* v7: 등패 방어 → 기습 반격 — 경직이 풀린 등패수(달수·장칠복·재덕·엄기태)는 방패를 들어 가드 자세 */
    if (C.enemy && C.enemy.hp > 0 && BK.hasShield(C.enemy)) startShieldGuard();
  }

  /* ---------------------------------------------------------------------
     v11: 보스 칼날 대치 力鬪(역투 · 힘겨루기)
     · 모든 보스 2페이즈 진입 순간(경직 종료 → HP 50% 이하): 정적 0.2초 → 칼날 맞물림 1.2초 연타
     · 탭 · 클릭 · 스페이스 연타 → 게이지 50 이상이면 성공
     · 성공: 0.12초 역경직 · 쇳불꽃 폭발 · 보스 대경직 2.0초 · 기 +25% · 주홍 破(파) 인장
     · 실패: 뒤로 살짝 밀리며 가드 -30 · 체력 -8(최소 1 — 즉사 없음) → 격노한 보스와 재개
     --------------------------------------------------------------------- */
  function updateClashHud() {
    if (!D.clashUi) return;
    var cl = C.clash;
    if (!cl) { if (D.clashFill) D.clashFill.style.width = '0%'; return; }
    var g = BK.clashGauge(cl, C.gt);
    cl.gauge = g;
    if (D.clashFill) { D.clashFill.style.width = g.toFixed(1) + '%'; D.clashFill.classList.toggle('hot', g >= BK.CLASH.PASS); }
    if (D.clashCount) D.clashCount.textContent = '× ' + (cl.taps || 0);
  }
  function startClash(nextPhase) {
    if (!C.active || !C.enemy || C.enemy.hp <= 0) return;
    var clashPhase = (nextPhase === 2 || nextPhase === 3) ? nextPhase : 2;   /* v12: 2페이즈 격노 · 3페이즈 광란 */
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    BK.endStagger(C.run);
    hideTelegraph();
    D.stagInd.classList.remove('on');
    D.execInd.classList.remove('on');
    D.counterInd.classList.remove('on');
    D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('staggered', 'hit');
    D.enemyBody.style.transitionDuration = '200ms';
    D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.2,.7,.3,1)';
    D.enemyBody.style.transform = 'translate(-2%, 0) rotate(-4deg) scale(1.03)';
    setEnemyPose('idle');
    applyHeroPose();
    var totalMs = BK.CLASH.STILL_MS + BK.CLASH.DUR_MS + 40;
    heroTransientPose('parry-high', BK.HERO_HOLD.parry.hwando + 700, 'UP', 'clash');
    heroPose('parry-up', totalMs);
    C.blocking = false; C.holdQuad = null; C.pendingCounter = false;
    C.enemy.phase = clashPhase;
    C.phase = 'clash';
    C.clashPhase = clashPhase;
    C.clashCount = (C.clashCount || 0) + 1;
    C.clashUiShown = (C.clashUiShown || 0) + 1;
    var t0 = C.gt;
    /* v11.4 역투(力鬪): 시작 게이지 보너스 반영 */
    C.clash = BK.newClash(t0, C.mods);
    C.clashStaggerUntil = 0;
    C.clash.gauge = BK.clashGauge(C.clash, t0);
    C.lastClash = { at: Math.round(t0), enemyId: C.enemy.id, phase: clashPhase, stillMs: BK.CLASH.STILL_MS, durMs: BK.CLASH.DUR_MS, resolved: false, success: null, taps: 0, gauge: C.clash.gauge, startGauge: C.clash.start };
    if (D.clashUi) {
      D.clashUi.classList.remove('on', 'tap');
      void D.clashUi.offsetWidth;
      D.clashUi.classList.add('on');
      D.clashUi.setAttribute('data-enemy', C.enemy.id);
      D.clashUi.setAttribute('data-phase', 'still');
    }
    if (D.clashHint) D.clashHint.textContent = BK.CLASH.HINT;
    if (D.clashCount) D.clashCount.textContent = '× 0';
    if (D.clashFill) { D.clashFill.style.width = C.clash.gauge + '%'; D.clashFill.classList.remove('hot'); }
    D.arena.classList.add('clash-on');
    Sfx.drum(); vibrate(60); addShake(8, 220);
    zoomPunch('CLASH');
    fbPopup(C.enemy.name + (clashPhase === 3 ? ' 광란!' : ' 격노!'), 'verm big', { side: 'enemy' });
    setHint((clashPhase === 3 ? '<b>광란의 3페이즈!</b> ' : '<b>') + '力鬪(역투 · 힘겨루기)!</b> ' + BK.CLASH.HINT);
    updateClashHud();
    /* v12.6.2: 첫 체험 튜토리얼 — 力鬪(역투) 첫 등장 1줄 안내(상황형 · 최초 1회) */
    if (C.callbacks && C.callbacks.onClash) C.callbacks.onClash({ phase: clashPhase, enemyId: C.enemy.id });
  }
  function clashTap() {
    var cl = C.clash;
    if (!cl || C.phase !== 'clash') return { ok: false, reason: 'none' };
    var r = BK.clashTap(cl, C.gt);
    if (!r.ok) return r;
    C.clashTaps = (C.clashTaps || 0) + 1;
    if (D.clashUi) { D.clashUi.classList.remove('tap'); void D.clashUi.offsetWidth; D.clashUi.classList.add('tap'); }
    Sfx.tap(); vibrate(6);
    updateClashHud();
    return r;
  }
  function showClashSeal() {
    if (!D.clashSeal) return;
    D.clashSeal.classList.remove('on');
    void D.clashSeal.offsetWidth;
    D.clashSeal.classList.add('on');
    clearTimeout(C.clashSealTimer);
    C.clashSealTimer = setTimeout(function () { if (D.clashSeal) D.clashSeal.classList.remove('on'); }, 1800);
  }
  function finishClash() {
    var cl = C.clash;
    if (!cl || cl.resolved) return;
    var res = BK.clashResolve(cl, C.gt, C.mods);
    cl.resolved = true;
    C.clash = null;
    if (C.callbacks && C.callbacks.onClashEnd) C.callbacks.onClashEnd();   /* v12.6.2: 상황형 1줄 닫기 */
    if (D.clashUi) { D.clashUi.classList.remove('on', 'tap'); D.clashUi.setAttribute('data-phase', res.success ? 'win' : 'fail'); }
    D.arena.classList.remove('clash-on');
    C.lastClash = { at: Math.round(C.gt), enemyId: C.enemy.id, phase: C.clashPhase || 2, resolved: true, success: res.success, taps: res.taps, gauge: res.gauge,
      reward: res.reward ? { hitstopMs: res.reward.hitstopMs, staggerMs: res.reward.staggerMs, qi: res.reward.qi, mark: 0, seal: res.reward.seal } : null,
      penalty: res.penalty ? { guardLoss: res.penalty.guardLoss, hpLoss: res.penalty.hpLoss, pushMs: res.penalty.pushMs } : null };
    if (res.success) {
      if (C.run && C.run.stats) C.run.stats.clashes = (C.run.stats.clashes || 0) + 1;
      if (C.run) { var fpC = BK.ensureFirepower(C.run); if (fpC) fpC.clashWins = (fpC.clashWins || 0) + 1; }   /* v12.5 화력 리포트 */
      doHitstop(res.reward.hitstopMs);
      addShake(BK.CLASH.WIN_SHAKE || 18, BK.CLASH.WIN_SHAKE_MS || 280);
      /* v11.5 돌파감: 쇳불꽃 1차 폭발 + 금빛 충격 고리 2겹 → 70ms 뒤 2차 쇳불꽃·고리 확산 */
      var cpt = contactPoint();
      var cR = Math.max(46, Math.min(C.cw, C.ch) * 0.16);
      spawnSparks(cpt, BK.CLASH.WIN_SPARKS || 72, true);
      addInkArc(cpt.x, cpt.y, cR, 0, Math.PI * 2, 12, '#fff3d9', 0.85, BK.CLASH.WIN_RING_MS || 300);
      addInkArc(cpt.x, cpt.y, cR * 1.18, 0, Math.PI * 2, 7, '#e2be82', 0.6, (BK.CLASH.WIN_RING_MS || 300) + 90);
      var _clw = Math.round((window.performance && performance.now) ? performance.now() : Date.now());
      C.lastClashFx = { at: Math.round(C.gt), atWall: _clw, sparks: BK.CLASH.WIN_SPARKS || 72, rings: 2, burstAt: Math.round(C.gt) + (BK.CLASH.WIN_BURST_DELAY || 70), burstWall: _clw + (BK.CLASH.WIN_BURST_DELAY || 70), burstSparks: BK.CLASH.WIN_BURST_SPARKS || 26 };
      var _clTok = C.token;   /* v12.5: 다음 두목으로 넘어간 뒤 옛 전투의 지연 폭발이 새 전투에 튀지 않게 토큰 확인 */
      (function (pt) {
        setTimeout(function () {
          if (_clTok !== C.token || !C.active || !C.enemy || C.enemy.hp <= 0) return;
          var p2 = contactPoint();
          spawnSparks(p2, BK.CLASH.WIN_BURST_SPARKS || 26, true);
          addInkArc(p2.x, p2.y, cR * 1.42, 0, Math.PI * 2, 9, '#ffe4a8', 0.7, (BK.CLASH.WIN_RING_MS || 300) + 40);
          addShake(6, 140);
          if (C.lastClashFx) { C.lastClashFx.burstDoneAt = Math.round(C.gt); C.lastClashFx.burstDoneWall = Math.round((window.performance && performance.now) ? performance.now() : Date.now()); C.lastClashFx.burstCount = (C.lastClashFx.burstCount || 0) + 1; }
        }, BK.CLASH.WIN_BURST_DELAY || 70);
      })(cpt);
      Sfx.clang(2, C.enemy.id, 'clash', currentWeaponId());   /* v11.5: 파강 녹음 + 1.15× 강조 (kind 'clash') */
      vibrate([40, 25, 85]);
      zoomPunch('PAKANG');
      fbPopup('力鬪(역투) 승리!', 'gold big');
      C.run.qi = Math.min(100, (C.run.qi || 0) + res.reward.qi);
      fbPopup('기 +' + res.reward.qi + ' · 보스 대경직!', 'gold');
      showClashSeal();
      updateHud();
      if (C.enemy.hp <= 0) { victory(); return; }
      startEnemyStagger(res.reward.staggerMs, 'clash');   /* v12.5: 역투 승리 대경직 — 이 틈의 베기 피해를 화력 리포트의 '역투'로 귀속 */
    } else {
      /* 실패: 뒤로 살짝 밀리며 약한 가드 피해 — 체력은 최소 1 (불합리한 즉사 방지) */
      var pn = res.penalty;
      C.run.guard = Math.max(0, (C.run.guard || 0) - pn.guardLoss);
      C.run.hp = Math.max(1, (C.run.hp || 1) - pn.hpLoss);
      C.lastGuardHit = C.gt;
      Sfx.block(); Sfx.hit(); vibrate(40); addShake(9, 220);
      D.heroWrap.classList.remove('clash-push'); void D.heroWrap.offsetWidth; D.heroWrap.classList.add('clash-push');
      setTimeout(function () { if (D.heroWrap) D.heroWrap.classList.remove('clash-push'); }, pn.pushMs);
      clearHeroTransient();
      heroPose('hurt', 300);
      fbPopup('力鬪(역투) 실패 — 가드 −' + pn.guardLoss + ' · 체력 −' + pn.hpLoss, 'verm big', { side: 'hero' });
      updateHud();
      if (BK.hasShield(C.enemy)) startShieldGuard();
      else {
        C.phase = 'idle';
        setEnemyPose('idle');
        D.enemyBody.style.transitionDuration = '220ms';
        D.enemyBody.style.transform = '';
        C.nextAttackAt = C.gt + 650;
        defaultHint();
      }
    }
  }

  /* v7: 하단 상시 조작 안내 기본 문구 (등패 방어 중에는 교체) */
  var GUIDE_DEFAULT = '화살표 방향으로 스와이프 = 쳐내기 · 4분면 짧게 = 회피 · 길게 = 막기';
  /* v12.7.1: 공통 deviceProfile — PC(data-device="pc")에서는 키보드/마우스 조작 힌트를 같은 자리에 표시 */
  var GUIDE_PC = '마우스 드래그 = 스와이프 · ←↑↓→ = 스와이프 · Shift = 막기 · A/D = 회피 · Space = 일섬 · Esc = 일시정지';
  function guideDefault() { return (window.ARCADE_DEVICE && window.ARCADE_DEVICE.device === 'pc') ? GUIDE_PC : GUIDE_DEFAULT; }
  function refreshGuide() { if (D.battleGuide && (D.battleGuide.textContent === GUIDE_DEFAULT || D.battleGuide.textContent === GUIDE_PC)) D.battleGuide.textContent = guideDefault(); }
  try { window.addEventListener('arcade:devicechange', refreshGuide); refreshGuide(); } catch (e) {}

  /* ---------------------------------------------------------------------
     v7: 제3장 고유 기믹 — 등패 방어(shield) → 기습 반격(riposte)
     · 달수 · 장칠복: 경직 종료 → 등패 가드(guardMs)
       - 방패를 든 동안 베면: 튐김(deflect · Sfx clang · 등패가 흔들려 균형 +15) → 즉시 기습 반격
       - 가만히 기다리면 guardMs 뒤 스스로 기습 반격 예고
       - 기습 반격은 일반 예고와 같이 쳐내기/회피/파강으로 받아낸다 (붉은 강타는 회피·파강)
       - 방패 든 동안 일섬·파진(등패 뚫기 +20%) · 처형 일섬(균형 100%) 으로 뚫는다
     --------------------------------------------------------------------- */
  function updateShieldHud() {
    if (!D.shieldBadge) return;
    var rem = Math.max(0, C.shieldUntil - C.gt);
    if (D.shieldBar) D.shieldBar.style.width = (C.shieldDur > 0 ? (rem / C.shieldDur * 100) : 0).toFixed(1) + '%';
    var on = C.phase === 'shield';
    D.shieldBadge.classList.toggle('on', on);
    /* v9: 등패 배지도 예고와 같은 헤드라인 앵커에 중심 정렬 — hudLeft·예고·팝업과 겹침 0 */
    if (on) D.shieldBadge.style.top = Math.max(72, C.tgTopPx - (D.shieldBadge.offsetHeight || 56) / 2) + 'px';
    D.shieldBadge.setAttribute('aria-label', '등패 방어 — 기습 반격 준비 ' + (rem / 1000).toFixed(1) + '초');
  }
  function clearShieldDom() {
    D.enemyBody.classList.remove('shield-guard');
    if (D.shieldBadge) D.shieldBadge.classList.remove('on');
    if (D.shieldBar) D.shieldBar.style.width = '0%';
  }
  function endShieldGuard() {
    clearShieldDom();
    C.shieldUntil = 0;
    if (D.battleGuide && D.battleGuide.textContent.indexOf('등패 방어 중') === 0) D.battleGuide.textContent = guideDefault();
  }
  function startShieldGuard() {
    if (!C.active || !C.enemy || C.enemy.hp <= 0) return;
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    C.phase = 'shield';
    C.shieldDur = BK.shieldGuardMs(C.enemy);
    C.shieldUntil = C.gt + C.shieldDur;
    C.shieldDeflects = 0;
    C.pendingCounter = false;
    C.blocking = false; C.holdQuad = null;
    hideTelegraph();
    D.stagInd.classList.remove('on');
    D.counterInd.classList.remove('on');
    D.execInd.classList.remove('on');
    D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('staggered', 'hit', 'heavy-glow');
    D.enemyBody.classList.add('shield-guard');
    D.enemyBody.style.transitionDuration = '200ms';
    D.enemyBody.style.transform = 'translate(-1%, 1%) scale(1.012)';
    setEnemyPose('idle');
    applyHeroPose();
    if (D.shieldBadge) D.shieldBadge.classList.toggle('boss', !!C.enemy.boss);
    if (D.battleGuide) D.battleGuide.textContent = '등패 방어 중 — 베면 튕긴다 · 기다려 기습 반격 쳐내기 · 일섬·처형으로 뚫기';
    updateShieldHud();
    C.lastShield = { type: 'guard', at: Math.round(C.gt), dur: C.shieldDur, phase: C.enemy.phase || 1 };
    Sfx.block(); vibrate(20); addShake(3, 110);
    fbPopup(BK.SHIELD.GUARD_POPUP, 'gold big', { side: 'enemy' });
    setHint('<b>등패 방어!</b> 베면 튕긴다 — 기다려 <b>기습 반격!</b> · 일섬·처형으로 뚫어라');
    updateHud();
  }
  function startRiposte(reason) {
    if (!C.active || !C.enemy || C.enemy.hp <= 0) return;
    if (C.phase !== 'shield' && reason !== 'deflect') return;
    var enemy = C.enemy;
    endShieldGuard();
    var pat = (C.forcedRiposteId && BK.riposteById(enemy, C.forcedRiposteId)) || BK.chooseRiposte(enemy, Math.random, C.lastPattern);
    C.forcedRiposteId = null;
    if (!pat) { C.phase = 'idle'; setEnemyPose('idle'); C.nextAttackAt = C.gt + 500; defaultHint(); return; }
    C.pattern = pat; C.lastPattern = pat.id; C.hitIdx = 0;
    C.lastRiposte = { from: reason, id: pat.id, name: pat.name, phase: pat.phase, heavy: pat.hits.some(function (x) { return x.heavy; }), hits: pat.hits.length, at: Math.round(C.gt), windup: pat.hits[0].windup };
    fbPopup(BK.SHIELD.RIPOSTE_POPUP, 'verm big', { side: 'enemy' });
    startHit();
  }
  /* 방패를 든 적을 베었을 때 — 튕김(deflect) · 바로 기습 반격이 온다 (v13.2: 균형은 횟수제라 등패 튕김으로 깎이지 않는다) */
  function shieldDeflect(dir) {
    if (!C.active || !C.enemy || C.phase !== 'shield') return;
    var enemy = C.enemy;
    C.shieldDeflects = (C.shieldDeflects || 0) + 1;
    if (C.run && C.run.stats) C.run.stats.deflects = (C.run.stats.deflects || 0) + 1;
    var res = BK.shieldDeflect(enemy);
    C.lastShield = { type: 'deflect', at: Math.round(C.gt), dir: dir || null, n: C.shieldDeflects, postureGain: res.postureGain, posture: res.posture, full: res.full };
    C.postureAt = C.gt;
    doHitstop(BK.HITSTOP_MS);
    var sampled = Sfx.clang(1, enemy.id, 'deflect', currentWeaponId());   /* 등패에 튀기는 쇠-캉 (v5 녹음 · 폴백 합성) */
    if (!sampled) Sfx.block();
    vibrate(30); addShake(5, 140);
    spawnSparks(contactPoint(), 18, false);
    heroTransientPose('parry-low', BK.heroHoldMs('parry', currentWeaponId()), dir, 'parry');
    heroPose('parry-dl', currentMotion().parryMs);
    fbPopup(BK.SHIELD.DEFLECT_POPUP, 'gold big', { side: 'enemy' });
    updateHud();
    startRiposte('deflect');
  }

  /* ---------------------------------------------------------------------
     v3: 간발 회피 반격 창 (1.1초 · 첫 베기 ×1.35 치명타 · 이후 베기 가능)
     --------------------------------------------------------------------- */
  function startCounterWindow(ms) {
    if (C.enemy.hp <= 0) { C.phase = 'idle'; setEnemyPose('idle'); return; }
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    BK.endStagger(C.run);
    /* v12.6.3: 첫 체험 튜토리얼 — 첫 공격 기회(반격 창)는 여유 있게(+OPEN_BONUS_MS, 최초 1회) */
    if (C.callbacks && C.callbacks.tutOpeningBonus) ms += (C.callbacks.tutOpeningBonus() || 0);
    C.phase = 'counter';
    C.counterUntil = C.gt + ms;
    C.counterDur = ms;
    var critTxt = BK.counterCritOf(C.mods).toFixed(2);
    var ci = D.counterInd.querySelector('span');
    if (ci) ci.textContent = '스와이프 = 베기 · 첫 베기 ×' + critTxt + ' 치명타';
    C.counterCrit = true;
    C.counterPaused = false;
    C.counterGraceUntil = 0;
    C.staggerSlashN = 0;
    C.lastSlashAt = -9999;
    D.enemyBody.classList.remove('hit');
    D.enemyBody.classList.add('staggered');
    D.enemyBody.style.transitionDuration = '200ms';
    D.enemyBody.style.transform = 'rotate(-6deg) translate(-2%, 3%) scale(.98)';
    setEnemyPose('stagger');
    applyHeroPose();
    D.counterBar.style.width = '100%';
    D.counterInd.classList.add('on');
    updateComboBadge(false);
    setHint('간발 회피! <b>반격 창</b> — 스와이프로 첫 베기 ×' + critTxt + ' 치명타');
    /* v13.1: 쌍검 — 간발 회피 뒤 반격 창 연타(간격 −45%) 안내 */
    if (currentWeaponId() === 'ssanggeom') fbPopup('쌍검연무 — 반격 연타!', 'gold small', { dy: 5 });
    /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회(반격 창)가 열렸음을 알린다 */
    if (C.callbacks && C.callbacks.onOpening) C.callbacks.onOpening({ kind: 'counter', ms: ms });
  }
  function endCounterWindow() {
    BK.endStagger(C.run);
    /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회(반격 창) 종료 */
    if (C.callbacks && C.callbacks.onOpeningEnd) C.callbacks.onOpeningEnd({ kind: 'counter' });
    D.counterInd.classList.remove('on');
    D.enemyBody.classList.remove('staggered');
    D.enemyBody.style.transitionDuration = '260ms';
    D.enemyBody.style.transform = '';
    setEnemyPose('idle');
    updateComboBadge(false);
    C.phase = 'idle';
    C.pendingCounter = false;
    /* v5 비기 흑선일섬: 반격 창이 닫혀도 0.45초 동안은 적의 방어를 무시하고 첫 치명타가 들어간다 */
    if (C.counterCrit && C.mods && C.mods.synIgnoreRecoveryMs > 0) C.counterGraceUntil = C.gt + C.mods.synIgnoreRecoveryMs;
    C.nextAttackAt = C.gt + 650 + Math.random() * 400;
    defaultHint();
  }
  /* 연격 마일스톤 먹빛 파장 */
  function addInkRipple() {
    var c = enemyCenter();
    var R = C.enemyH * 0.34;
    addInkArc(c.x, c.y, R, 0, Math.PI * 2, 8, '#f3e6c8', 0.5, 300);
    addInkArc(c.x, c.y, R * 1.12, 0, Math.PI * 2, 6, '#15140f', 0.55, 360);
  }

  /* ---------------------------------------------------------------------
     v4·v13.2: 순수 균형 게이지 0(붕괴) → 처형 일섬 찬스 (2.0초 · 스와이프/버튼 탭)
     --------------------------------------------------------------------- */
  function startExecutionWindow() {
    if (!C.active || !C.enemy || C.enemy.hp <= 0) return;
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    /* v7: 등패 방어 중 균형 붕괴 → 처형 일섬은 등패를 뚫는다 */
    C.execShieldPierce = (C.phase === 'shield') && BK.hasShield(C.enemy);
    if (C.execShieldPierce) endShieldGuard();
    BK.endStagger(C.run);
    C.phase = 'execution';
    /* v12.6.3: 첫 체험 튜토리얼 — 첫 공격 기회(처형 일섬)는 여유 있게(+OPEN_BONUS_MS, 최초 1회)
       v13.2: 부동심법 비기 = 처형 일섬 창 +1.0초 */
    var execWin = BK.POSTURE.WINDOW_MS + ((C.mods && C.mods.execWindowBonus) || 0) + ((C.callbacks && C.callbacks.tutOpeningBonus) ? (C.callbacks.tutOpeningBonus() || 0) : 0);
    C.execUntil = C.gt + execWin;
    C.execDur = execWin;
    C.lastSlashAt = -9999;
    C.pendingCounter = false;
    C.blocking = false; C.holdQuad = null;
    hideTelegraph();
    D.stagInd.classList.remove('on');
    D.counterInd.classList.remove('on');
    D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('hit', 'heavy-glow');
    D.enemyBody.classList.add('staggered');
    D.enemyBody.style.transitionDuration = '200ms';
    D.enemyBody.style.transform = 'rotate(-9deg) translate(-4%, 5%) scale(.955)';
    setEnemyPose('stagger');
    applyHeroPose();
    /* v9: 처형 일섬 표시(헤드라인 영역)와 겹치는 팝업만 걷어 낸다 — 아래 레인의 피드백('4연타 맹공 돌파!' 등)은 남긴다 */
    (function () {
      var sr = D.stageCol.getBoundingClientRect(), limit = sr.top + sr.height * C.headZoneBottomPct / 100;
      Array.prototype.slice.call(D.dmgLayer.children).forEach(function (p) {
        var r = p.getBoundingClientRect();
        if (r.top < limit) D.dmgLayer.removeChild(p);
      });
    })();
    D.execBar.style.width = '100%';
    D.execInd.classList.add('on');
    /* v12.6.3: 첫 처형 일섬 찬스는 창이 길어진 만큼 표시 문구의 초도 맞춘다 */
    var execSpan = D.execInd.querySelector('span');
    if (execSpan) execSpan.textContent = '화면 스와이프 또는 버튼 탭 · ' + (execWin / 1000).toFixed(1) + '초';
    /* v14.0: 패널이 열리는 순간 — 겹치는 중앙 팝업을 아래 슬롯으로 내리고, 좁은 화면에서 걸리는 연쇄 배지를 숨긴다 */
    reslotPopsForExec();
    hideChainBadgeForExec();
    Sfx.drum(); vibrate(45);
    addShake(6, 180);
    updateComboBadge(false);
    updateHud();
    setHint('<b>처형 일섬!</b> 균형 붕괴 — 스와이프 또는 버튼 탭');
    /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회(처형 일섬)가 열렸음을 알린다 */
    if (C.callbacks && C.callbacks.onOpening) C.callbacks.onOpening({ kind: 'execution', ms: execWin });
  }
  function endExecutionWindow(expired) {
    /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회(처형 일섬) 종료 */
    if (C.callbacks && C.callbacks.onOpeningEnd) C.callbacks.onOpeningEnd({ kind: 'execution' });
    D.execInd.classList.remove('on');
    restoreChainBadgeAfterExec();   /* v14.0: 처형 창 종료 — 연쇄 배지 복귀 */
    C.execSlots = [];
    D.enemyBody.classList.remove('staggered');
    D.enemyBody.style.transitionDuration = '260ms';
    D.enemyBody.style.transform = '';
    setEnemyPose('idle');
    updateComboBadge(false);
    C.phase = 'idle';
    C.pendingCounter = false;
    C.nextAttackAt = C.gt + 650 + Math.random() * 350;
    if (expired && C.enemy) {
      BK.expirePosture(C.enemy);
      /* v13.2: 처형 창을 놓치면 균형이 가득 회복(100) — 다음 쳐내기 2회(보스 4~5회)부터 다시 */
      fbPopup('균형이 회복됐다!', 'small', { side: 'enemy' });
      updateHud();
    }
    /* v12.7: 수련전 — 처형 일섬 창을 놓치면 같은 8단계를 부드럽게 다시 연다 */
    if (C.pr && C.pr.on && C.pr.step === 8 && !C.pr.passed) {
      C.nextAttackAt = C.gt + 1400;
      prEmit({ ev: 'retry', step: 8, key: 'exec', outcome: 'timeout' });
    }
    defaultHint();
  }
  function tryExecution() {
    if (!C.active || C.paused || C.phase !== 'execution') return;
    C.phase = 'executionFx';
    C.execFxUntil = C.gt + BK.EXEC_MS;
    /* v12.6.3: 첫 체험 튜토리얼 — 처형 일섬 성공(공격 성공 1줄) */
    if (C.callbacks && C.callbacks.onAttack) C.callbacks.onAttack({ kind: 'execution' });
    C.blocking = false; C.holdQuad = null;
    D.execInd.classList.remove('on');
    D.stagInd.classList.remove('on');
    D.counterInd.classList.remove('on');
    D.enemyBody.classList.remove('hit');
    clearTimeout(C.heroTransientTimer);
    C.heroTransient = null; C.heroTransientFlip = false;
    D.execFx.classList.remove('on'); void D.execFx.offsetWidth; D.execFx.classList.add('on');
    triggerSpaceCut('execution');   /* v10: 처형 일섬 — 배경 암전 + 백금/주홍 공간 베기 + 카메라 펀치 */
    Sfx.clang(2, C.enemy.id, 'execution', currentWeaponId()); vibrate([45, 30, 90]);   /* v6.4: 처형 전용 ult(0.82 · 강조 1.20×) 즉시 재생 — 합성 북 제거 · applyExecution 중복 0 */
    /* v10.2: 처형 일섬 클라이맥스 여운 — ult 포즈를 발동부터 720ms(판정 EXEC_MS 650ms 불변)까지 잔류 */
    heroTransientPose('ult', BK.heroHoldMs('execution'), 'R', 'execution');
    heroPose('dash', 280);
    addShake(10, 340);
    setHint('<b>처형 일섬!</b>');
  }
  function applyExecution() {
    D.execFx.classList.remove('on');
    var r = BK.executeEnemy(C.enemy, C.run, C.mods);
    C.lastExecution = r;
    if (!r.ok) { C.phase = 'idle'; applyHeroPose(); return; }
    BK.addFirepower(C.run, 'exec', r.dmg, {});   /* v12.5 화력 리포트 */
    if (C.execShieldPierce) {
      if (C.run && C.run.stats) C.run.stats.shieldBreaks = (C.run.stats.shieldBreaks || 0) + 1;
      C.lastShield = { type: 'pierce', by: 'execution', at: Math.round(C.gt) };
      fbPopup(BK.SHIELD.PIERCE_POPUP, 'gold big', { side: 'enemy' });
      C.execShieldPierce = false;
    }
    /* v6.4: 처형 일섬 SFX 는 tryExecution() 진입 즉시 1회 재생 — 여기서는 중복 재생하지 않고 타격 연출만 */
    addShake(12, 300); vibrate(60);
    zoomPunch('EXECUTION');
    spawnSparks(enemyCenter(), 40, true);
    inkSlashFromHero('L', true, 1.7);
    fbPopup('처형 일섬! -' + r.dmg, 'gold big', { side: 'enemy', busy: 760 });
    if (r.execMult && r.execMult > 1) fbPopup('처형(處刑) +' + Math.round((r.execMult - 1) * 100) + '%', 'gold', { side: 'enemy', dy: 6 });
    if (r.qiRefund) fbPopup('일도 처형 — 기 +' + r.qiRefund, 'gold', { side: 'hero' });   /* v14.0 쌍수도 비급 */
    updateHud();
    restoreChainBadgeAfterExec();   /* v14.0: 처형 연출 뒤 연쇄 배지 복귀(보스 생존 시) */
    /* v12.7: 수련전 — 처형 일섬 성공 안내(스포트라이트 해제·통과 1줄) 뒤 납도 컷 → 완료 */
    if (C.pr && C.pr.on) { C.pr.passed = true; C.pr.awaiting = ''; C.pr.slashOk = false; prEmit({ ev: 'ok', step: 8, key: 'exec', dmg: r.dmg }); }
    if (r.killed) { victory(); return; }
    enemyHitReact();
    startEnemyStagger(1600);
  }

  function trySlash(dir) {
    /* v12.7: 수련전 — 5단계 '빈틈(연속 베기)'일 때만 베기를 허용 */
    if (C.pr && C.pr.on && !C.pr.slashOk) return;
    /* v5 비기 흑선일섬: 반격 창 종료 후 0.45초 안이면 idle 이어도 '방어 무시' 첫 치명타가 들어간다 */
    var lateCounter = C.phase === 'idle' && C.counterCrit && C.counterGraceUntil > 0 && C.gt <= C.counterGraceUntil;
    if (C.phase !== 'stagger' && C.phase !== 'counter' && !lateCounter) return;
    /* v13.2: 경직 창 반격 횟수 제한 — 무장 상한(환도·제독검 2 · 쌍수도 1 · 쌍검·고려 무장 무제한)을 다 쓰면 창이 닫힌다 */
    var cap = (C.mods && C.mods.counterHits) || 0;
    var capOn = !(C.pr && C.pr.on);
    if (capOn && cap > 0 && C.staggerSlashN >= cap) return;
    if (C.gt - C.lastSlashAt < BK.slashCdFor(C.mods, C.phase, C.run ? C.run.combo : 0)) return;   // v5: 쌍단도는 255ms · v11.4 질풍: 반격 창에서 −20~42% · v14.0 쌍검 쾌도: 연격 ×2+ 가속
    C.lastSlashAt = C.gt;
    var crit = (C.phase === 'counter' || lateCounter) && C.counterCrit;
    var r = BK.slashEnemy(C.enemy, C.run, C.mods, { crit: crit });
    if (!r.ok) return;
    C.staggerSlashN = (C.staggerSlashN || 0) + 1;   /* v13.2: 이 경직·반격 창에서 쓴 반격 횟수 */
    /* v12.5 화력 리포트 — 베기 피해 배분(비기 보정 몫 · 역투 대경직 틈 여부) */
    BK.addFirepower(C.run, 'slash', r.dmg, { synExtra: r.synExtra || 0, clash: C.clashStaggerUntil > C.gt, combo: r.combo });
    C.lastSlash = { dmg: r.dmg, baseDmg: r.baseDmg, bonusDmg: r.bonusDmg, qiGain: r.qiGain, crit: !!r.crit, critMult: r.critMult, combo: r.combo, milestone: r.milestone || 0, weapon: r.weapon, weaponUnique: r.weaponUnique || null, weaponQi: r.weaponQi || 0, badot: !!r.badot, syn: r.syn || null, lateCounter: !!lateCounter, at: Math.round(C.gt),
      echo: !!r.echo, echoLeft: r.echoLeft || 0, quadDmg: r.quadDmg || 0, pagapDmg: r.pagapDmg || 0, sgStackDmg: r.sgStackDmg || 0, sgStack: r.sgStack || 0, winMult: r.winMult || 1, winQi: r.winQi || 0, milestoneHeal: r.milestoneHeal || 0, geomgi: !!r.geomgi, lowHp: !!r.lowHp, postureGain: r.postureGain || 0 };
    if (crit) { C.counterCrit = false; C.counterGraceUntil = 0; D.counterInd.classList.remove('on'); }
    /* v12.6.3: 첫 체험 튜토리얼 — 베기 성공(공격 성공 1줄 · 공격 체험 완료) */
    if (C.callbacks && C.callbacks.onAttack) C.callbacks.onAttack({ kind: 'slash', crit: !!crit });
    /* v11.4 단격(斷擊): 반격 창 첫 치명타가 적을 경직시켜 연격으로 이어진다
       v11.5: 남은 반격 창보다 짧으면 오히려 후속 베기 기회가 줄어드는 함정이었다 → 경직 시간을 남은 반격 창 이상으로 보장 */
    if (crit && C.mods && C.mods.counterStaggerMs > 0 && !r.postureFull && C.enemy.hp > 0) {
      var remainCw = (C.phase === 'counter' && C.counterUntil) ? Math.max(0, Math.round(C.counterUntil - C.gt)) : 0;
      startEnemyStagger(Math.max(C.mods.counterStaggerMs, remainCw));
    }
    /* v8: 무기별 SFX·모션·궤적 분기 — 환도(균형) · 쌍단도(빠른 연격 + 이중 교차 궤적 + 추가 잔상) · 예도(큰 호 + 강한 흔들림/역경직/줌 펀치/칼바람 잔상) */
    var wid = currentWeaponId(), mot = currentMotion();
    var strongHit = !!(r.crit || r.milestone || r.combo >= 4);
    Sfx.slash(wid); vibrate(14);
    pushParallax(0, -BK.PARALLAX.RECOIL * 0.45);   /* v10: 타격 반동 → 3층 패럴랙스가 서로 다른 속도로 살짝 밀린다 */
    var pose = BK.heroSlashPose(dir);
    heroTransientPose(pose, BK.heroHoldMs('slash', wid), dir, 'slash');
    heroPose(HERO_SLASH_CLS[dir] || 'slash-r', mot.slashMs);
    inkWeaponSlashFromHero(dir, strongHit, r.crit ? 1.35 : 1.15);
    if (mot.ghosts) spawnHeroGhost();
    spawnSparks(enemyCenter(), r.crit ? 20 : (r.milestone ? 18 : (r.combo >= 4 ? 14 : 9)), strongHit);
    enemyHitReact();
    addShake((r.milestone ? 7 : 4) * mot.shakeMul, r.milestone ? Math.round(160 * Math.max(1, mot.shakeMul * 0.8)) : mot.slashShakeMs);
    if (mot.zoomKind && strongHit) zoomPunch(mot.zoomKind);
    if (mot.hitstopMs && (r.milestone || r.crit)) doHitstop(mot.hitstopMs);
    fbPopup('-' + r.dmg, (r.crit || r.milestone || r.combo >= 4) ? 'gold' : '', { x: 50 + (Math.random() * 8 - 4), busy: 340, side: 'enemy' });
    if (r.crit) fbPopup('반격 치명타 ×' + (r.critMult || BK.COUNTER_CRIT).toFixed(2) + '!', 'gold big');
    if (r.echo) fbPopup('연환 일섬 치명타 ×' + (r.critMult || 1.5).toFixed(2) + '!', 'gold big');
    if (r.lowHp) fbPopup('강기(剛氣) +15%', 'gold', { dy: 5 });
    if (r.geomgi) fbPopup('검기(劍氣) +' + Math.round((C.mods.geomgiMult - 1) * 100) + '%', 'gold', { dy: 5 });
    if (r.quadDmg) fbPopup('쌍격(雙擊)! +' + r.quadDmg, 'gold');
    if (r.pagapDmg) fbPopup('파갑(破甲)! +' + r.pagapDmg, 'gold', { dy: 5 });
    if (r.sgStackDmg) fbPopup('백렬(百裂) ×' + r.sgStack + ' +' + r.sgStackDmg, 'gold', { dy: 5 });   /* v14.0 쌍검 비급 */
    if (r.milestoneHeal) fbPopup('혈인(血刃)! 체력 +' + r.milestoneHeal, 'gold');
    if (lateCounter) fbPopup('방어 무시!', 'syn');
    /* v5 비기 · 명검 고유 초식 팝업 */
    if (r.syn) fireSynergy(r.syn, 50, 16, true);
    if (r.milestone) {
      fbPopup('연격 ×' + r.milestone + ' 돌파!', 'gold big');
      fbPopup('보너스 +' + r.bonusDmg + ' · 기 +' + r.qiGain, 'gold');
      Sfx.clang(2, C.enemy.id, 'milestone', currentWeaponId());
      addInkRipple();
    }
    updateComboBadge(true);
    updateHud();
    /* v12.7: 수련전 — 연속 베기 체험 집계(3회면 통과). 적은 쓰러지지 않는다 */
    if (C.pr && C.pr.on) { prAfterSlash(r); return; }
    if (r.killed) { victory(); return; }
    /* v13.2: 경직 창 반격 상한을 다 채우면 적이 자세를 고쳐 잡는다 — 더 이상 연타할 수 없다 (5연타로 부하가 녹지 않게) */
    if (capOn && cap > 0 && C.staggerSlashN >= cap) {
      var cappedPhase = C.phase;
      if (cappedPhase === 'stagger') { fbPopup('경직 끝 — 자세 회복!', 'small', { side: 'enemy' }); endEnemyStagger(); return; }
      if (cappedPhase === 'counter') { fbPopup('반격 끝 — 자세 회복!', 'small', { side: 'enemy' }); endCounterWindow(); return; }
    }
    if (r.postureFull) { startExecutionWindow(); return; }
    if (lateCounter && C.phase === 'idle') {
      /* 방어 무시 일격은 적을 경직시키지 않고 그대로 후속 공세로 — 다음 공격이 너무 빨리 오지 않게 숨을 고른다 */
      C.nextAttackAt = Math.max(C.nextAttackAt, C.gt + 520 + Math.random() * 180);
    }
  }
  function enemyHitReact() {
    D.enemyBody.classList.remove('hit');
    void D.enemyBody.offsetWidth;
    D.enemyBody.classList.add('hit');
    spawnEnemyGhost();
    clearTimeout(enemyHitReact._t);
    enemyHitReact._t = setTimeout(function () { D.enemyBody.classList.remove('hit'); }, 180);
  }

  /* ---------------------------------------------------------------------
     일섬 · 파진
     --------------------------------------------------------------------- */
  function tryHissatsu() {
    if (!C.active || C.paused) return;
    /* v12.7: 수련전 — 6단계 일섬·파진(破陣) 체험에서만 발동 */
    if (C.pr && C.pr.on && prKey(C.pr.step) !== 'hissatsu') return;
    if (C.phase === 'hissatsu' || C.phase === 'won' || C.phase === 'lost' || C.phase === 'intro' || C.phase === 'stun' ||
        C.phase === 'duelcut' || C.phase === 'execution' || C.phase === 'executionFx') return;
    if (C.run.qi < 100) { pulseHint('기(氣)가 100%여야 일섬·파진을 쓸 수 있다'); return; }
    /* v7: 등패 방어 중 일섬·파진 → 등패를 뚫는다 (+20% · SHIELD.HISSATSU_PIERCE_MULT) */
    C.hissatsuPierce = (C.phase === 'shield') && BK.hasShield(C.enemy);
    if (C.hissatsuPierce) {
      endShieldGuard();
      if (C.run && C.run.stats) C.run.stats.shieldBreaks = (C.run.stats.shieldBreaks || 0) + 1;
      C.lastShield = { type: 'pierce', by: 'hissatsu', at: Math.round(C.gt) };
      fbPopup('등패를 뚫는다!', 'gold big', { side: 'enemy' });
    }
    C.phase = 'hissatsu';
    C.hissatsuUntil = C.gt + BK.HISSATSU_MS;
    C.pendingCounter = false;
    cancelHeroHold('hissatsu');
    C.heroTransient = null; C.heroTransientFlip = false;
    hideTelegraph();
    D.stagInd.classList.remove('on');
    D.counterInd.classList.remove('on');
    D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('hit', 'heavy-glow', 'staggered');
    D.hissatsuFx.classList.remove('on'); void D.hissatsuFx.offsetWidth; D.hissatsuFx.classList.add('on');
    triggerSpaceCut('hissatsu');   /* v10: 일섬·파진 — 배경 암전 + 백금 공간 베기 + 카메라 펀치 */
    Sfx.clang(1, C.enemy.id, 'hissatsu', currentWeaponId()); vibrate([25, 30, 70]);   /* v6.4: 일섬·파진 ult(1.00 · 강조 1.20×) 를 발동 즉시 재생 — 합성 북 제거 · applyHissatsu 중복 0 */
    applyHeroPose();
    heroPose('dash', 240);
    addShake(8, 320);
    setHint('<b>일섬 · 파진(破陣)!</b>');
    /* v12.6.3: 첫 체험 튜토리얼 — 일섬·파진 발동(기(氣) 100% 1줄 거두기) */
    if (C.callbacks && C.callbacks.onAttack) C.callbacks.onAttack({ kind: 'hissatsu' });
  }
  function applyHissatsu() {
    D.hissatsuFx.classList.remove('on');
    var r = BK.hissatsu(C.enemy, C.run, C.mods, { pierce: C.hissatsuPierce });
    var pierced = !!r.pierce; C.hissatsuPierce = false;
    if (!r.ok) { C.phase = 'idle'; applyHeroPose(); return; }
    BK.addFirepower(C.run, 'hissatsu', r.dmg, {});   /* v12.5 화력 리포트 */
    /* v6.4: 일섬·파진 SFX 는 tryHissatsu() 진입 즉시 1회 재생 — 여기서는 중복 재생 없이 타격 피드백만 */
    addShake(10, 280); vibrate(50);
    zoomPunch('HISSATSU');
    spawnSparks(enemyCenter(), 30, true);
    inkSlashFromHero('L', true, 1.5);
    fbPopup('일섬·파진 -' + r.dmg, 'gold big', { side: 'enemy', busy: 760 });
    if (pierced) fbPopup(BK.SHIELD.PIERCE_POPUP + ' +20%', 'gold big', { side: 'enemy' });
    /* v11.4 연환 일섬(連): 뒤따르는 연격들이 치명타로 바뀐다 */
    if (r.echoCount) fbPopup('연환 일섬 — 다음 ' + r.echoCount + '연격 치명타', 'gold', { side: 'enemy' });
    heroPose('', 120);
    updateHud();
    /* v12.7: 수련전 — 일섬·파진으로 적이 쓰러지지 않게(수련은 처형 일섬으로 마무리) */
    if (C.pr && C.pr.on && C.enemy.hp <= 0) { C.enemy.hp = Math.max(1, Math.round(C.enemy.maxHp * 0.5)); updateHud(); }
    if (r.killed && !(C.pr && C.pr.on)) { victory(); return; }
    enemyHitReact();
    /* v10.2: 일섬·파진 명중 후 잔심(발도 포즈) — 판정(HISSATSU_MS 900ms) 불변, 명중 뒤 680ms 잔류 후 복귀 · 다음 입력 시 0ms 교체 */
    heroTransientPose('ult', BK.heroHoldMs('hissatsu'), 'R', 'hissatsu');
    startEnemyStagger(r.staggerMs);
    /* v12.7: 수련전 — 일섬·파진 체험 완료(경직이 풀린 뒤 idle 에서 다음 단계) */
    if (C.pr && C.pr.on) { C.pr.passed = true; C.pr.slashOk = false; C.pr.awaiting = ''; prEmit({ ev: 'ok', step: C.pr.step, key: 'hissatsu', dmg: r.dmg }); }
  }

  /* ---------------------------------------------------------------------
     약탕
     --------------------------------------------------------------------- */
  function tryYangtang() {
    if (!C.active || C.paused) return;
    if (C.phase === 'won' || C.phase === 'lost' || C.phase === 'hissatsu' || C.phase === 'duelcut' || C.phase === 'execution' || C.phase === 'executionFx') return;
    /* v12.7: 수련전 — 7단계 약탕 체험에서만 쓴다(다른 단계의 탭은 아무 일도 않는다) */
    if (C.pr && C.pr.on && prKey(C.pr.step) !== 'yangtang') return;
    var r = BK.useYangtang(C.run, C.mods);
    if (!r.ok) { pulseHint(r.reason === 'empty' ? '약탕이 다 떨어졌다' : '체력이 가득하다'); return; }
    Sfx.heal(); vibrate(15);
    fbPopup('약탕 +' + r.heal, 'gold', { side: 'hero', dy: 4 });
    updateHud();
    /* v12.7: 수련전 — 약탕 체험 완료 → 다음 단계 */
    if (C.pr && C.pr.on) {
      C.pr.passed = true;
      prEmit({ ev: 'ok', step: C.pr.step, key: 'yangtang', heal: r.heal });
      prGotoIdle(1100);
    }
  }

  /* ==========================================================================
     v12.7: 고정 패턴 8단계 수련전 — 독립 수련 결투 엔진
     · 본전과 분리된 수련용 런(C.run = BK.newPracticeRun)으로만 돌고, 저장·기록·보상·약탕 수량에 닿지 않는다
     · 1 쳐내기 · 2 막기 · 3 회피 · 4 강타·파강(破剛) · 5 공격(연속 베기) · 6 일섬·파진(破陣) · 7 약탕 · 8 처형 일섬
     · 실패·놓침은 같은 단계를 부드럽게 다시 연다(체력·가드·기 변화는 시도 전으로 되돌림 — 쓰러지지 않는다)
     · 단계 진행·결과는 callbacks.onPractice(ev) 로 UI 에 알린다
     ========================================================================== */
  function prOn() { return !!(C.pr && C.pr.on); }
  function prKey(n) { return BK.prKey(n); }
  function prEmit(ev) { if (C.callbacks && C.callbacks.onPractice) C.callbacks.onPractice(ev); }

  function prGotoIdle(delay) {
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    hideTelegraph();
    D.stagInd.classList.remove('on'); D.counterInd.classList.remove('on'); D.execInd.classList.remove('on');
    D.enemyBody.classList.remove('staggered', 'hit', 'heavy-glow');
    D.enemyBody.style.transitionDuration = '220ms';
    D.enemyBody.style.transitionTimingFunction = 'cubic-bezier(.2,.7,.3,1)';
    D.enemyBody.style.transform = '';
    setEnemyPose('idle');
    updateComboBadge(false);
    BK.endStagger(C.run);
    C.blocking = false; C.holdQuad = null; C.pendingCounter = false;
    C.tutSlow = false;
    C.phase = 'idle';
    C.staggerUntil = 0;
    if (C.pr) { C.pr.slashOk = false; C.pr.pendingHit = null; C.pr.failed = false; }
    C.nextAttackAt = C.gt + (delay == null ? 900 : delay);
    defaultHint();
  }

  /* 현재 단계의 체험 동작을 (다시) 시작한다 */
  function prBeginStep(n) {
    var pr = C.pr; if (!pr || !pr.on) return;
    pr.step = n; pr.passed = false; pr.slashOk = false; pr.slashCount = 0; pr.pendingHit = null;
    pr.awaiting = prKey(n);
    D.hudStep.textContent = n + ' / ' + BK.PRACTICE.COUNT;
    /* 수련 중에는 균형 게이지를 매 단계 가득(100)으로 초기화 */
    if (C.enemy) C.enemy.posture = BK.POSTURE.MAX;
    updateHud();
    var key = prKey(n);
    if (key === 'parry' || key === 'block' || key === 'dodge' || key === 'pakang') {
      var spec = BK.PRACTICE.HITS[n] || BK.PRACTICE.HITS[1];
      C.pattern = PR_PATTERN; C.hitIdx = 0;
      pr.pendingHit = { dir: spec.dir, heavy: !!spec.heavy, windup: spec.windup, damage: 0, fake: 0 };
      prEmit({ ev: 'step', step: n, key: key });
      startHit();
    } else if (key === 'attack') {
      pr.slashOk = true; pr.slashCount = 0;
      prEmit({ ev: 'step', step: n, key: key });
      startEnemyStagger(BK.PRACTICE.STAGGER_MS, 'practice');
    } else if (key === 'hissatsu') {
      C.run.qi = 100;
      updateHud();
      defaultHint();
      prEmit({ ev: 'step', step: n, key: key });
    } else if (key === 'yangtang') {
      C.run.hp = Math.min(C.run.hp, Math.round(C.run.maxHp * BK.PRACTICE.HP_SCRAPE));   /* 연습용 스침 — 체력 60% */
      C.run.yangtang = Math.max(1, C.run.yangtang);                                      /* 수련용 런의 약탕(본전과 분리) */
      updateHud();
      defaultHint();
      prEmit({ ev: 'step', step: n, key: key });
    } else if (key === 'exec') {
      if (C.enemy) C.enemy.posture = 0;   /* 균형 붕괴(0) → 처형 일섬 창 */
      updateHud();
      prEmit({ ev: 'step', step: n, key: key });
      startExecutionWindow();
    }
  }

  /* idle 상태에서 다음 단계(또는 같은 단계 다시)를 연다 */
  function prTryStartStep() {
    var pr = C.pr; if (!pr || !pr.on) return;
    if (pr.passed) {
      if (pr.step >= BK.PRACTICE.COUNT) { prFinishAll(); return; }
      prBeginStep(pr.step + 1);
      return;
    }
    var key = prKey(pr.step);
    if (key === 'hissatsu' || key === 'yangtang') { C.nextAttackAt = C.gt + 320; return; }   /* 버튼 탭을 기다린다 */
    prBeginStep(pr.step);
  }

  function prFinishAll() {
    var pr = C.pr; if (!pr || !pr.on) return;
    pr.on = false;
    if (C.callbacks && C.callbacks.onPractice) C.callbacks.onPractice({ ev: 'done' });
  }

  function prInputDir(hit) {
    var evs = (hit && hit.events) || [], i;
    for (i = evs.length - 1; i >= 0; i--) { if (evs[i].kind === 'swipe') return evs[i].dir || 'R'; }
    for (i = evs.length - 1; i >= 0; i--) { if (evs[i].kind === 'dodge') return evs[i].dir || 'R'; }
    return 'R';
  }

  /* 1~4단계 고정 예고 판정 결과 — 연출 + 통과/재시도 */
  function prResolve(hit, res) {
    var pr = C.pr, step = pr.step, key = prKey(step);
    var dir = prInputDir(hit);
    var mc = currentMotion();
    C.tutSlow = false;
    D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('heavy-glow');
    hideTelegraph();
    if (res.outcome === 'parry') {
      C.run.stats.parries = (C.run.stats.parries || 0) + 1;
      doHitstop();
      Sfx.clang(0, C.enemy.id, 'parry', currentWeaponId()); vibrate(35);
      addShake(5 * mc.shakeMul, 130);
      spawnSparks(contactPoint(), 26, true);
      inkTrailFromHero(dir, true, 1);
      heroTransientPose(BK.heroParryPose(dir), BK.heroHoldMs('parry', currentWeaponId()), dir, 'parry');
      heroPose(HERO_PAR[dir] || 'parry-r', mc.parryMs);
      zoomPunch('PARRY');
      fbPopup('완벽 쳐내기!', 'gold big');
    } else if (res.outcome === 'pakang') {
      C.run.stats.pakangs = (C.run.stats.pakangs || 0) + 1;
      doHitstop(res.hitstop || BK.PAKANG.HITSTOP_MS);
      Sfx.clang(2, C.enemy.id, 'pakang', currentWeaponId()); vibrate([40, 25, 85]);
      addShake(14, 220); spawnSparks(contactPoint(), 42, true);
      inkTrailFromHero('UP', true, 1.25);
      heroTransientPose('parry-high', BK.heroHoldMs('pakang'), 'UP', 'pakang');
      heroPose('parry-up', Math.max(320, mc.parryMs + 20));
      triggerSpaceCut('pakang'); zoomPunch('PAKANG');
      fbPopup('파강(破剛)!', 'gold big');
    } else if (res.outcome === 'dodge') {
      C.run.stats.dodges = (C.run.stats.dodges || 0) + 1;
      Sfx.whoosh(true); vibrate(18);
      heroTransientPose('dodge', BK.heroHoldMs('dodge'), dir === 'R' ? 'R' : 'L', 'dodge');
      heroPose('dodge-' + (dir === 'R' ? 'r' : 'l'), 250);
      spawnHeroGhost(); inkTrailFromHero(dir === 'R' ? 'R' : 'L', false, 0.6);
      fbPopup(res.counter ? '간발 회피!' : '회피!', res.counter ? 'gold big' : 'gold');
    } else if (res.outcome === 'block') {
      C.run.stats.blocks = (C.run.stats.blocks || 0) + 1;
      Sfx.block(); vibrate(25); addShake(5, 150); spawnSparks(contactPoint(), 10, false);
      heroPose('block', 0);
      fbPopup('막기!', 'gold big');
    } else if (res.outcome === 'guardbreak') {
      Sfx.block(); Sfx.hit(); vibrate([40, 30, 60]); addShake(12, 260); flashRed();
      clearHeroTransient(); heroPose('hurt', 340); fbPopup('가드 붕괴!', 'verm', { side: 'hero' });
    } else if (res.outcome === 'pakangfail') {
      Sfx.hit(); vibrate(70); addShake(11, 280); flashRed();
      clearHeroTransient(); heroPose('hurt', 300); inkSlashOnHero();
      fbPopup('파강 실패!', 'verm big', { side: 'hero' });
    } else {
      Sfx.hit(); vibrate(70); addShake(11, 280); flashRed();
      clearHeroTransient(); heroPose('hurt', 300); inkSlashOnHero();
      fbPopup(res.outcome === 'parryfail' ? '빗나간 쳐내기!' : '아쉬워요!', 'verm big', { side: 'hero' });
    }
    /* 수련전 — 이번 시도의 체력·가드·기 변화는 되돌린다(체력·약탕 손실 0, 쓰러지지 않는다) */
    if (pr.snap) { C.run.hp = pr.snap.hp; C.run.guard = pr.snap.guard; C.run.qi = pr.snap.qi; }
    C.run.combo = 0; C.run.parryChain = 0;
    if (C.enemy) C.enemy.posture = BK.POSTURE.MAX;
    C.pendingCounter = false; C.blocking = false; C.holdQuad = null;
    updateHud();
    var ok = (step === 1 && res.outcome === 'parry') || (step === 2 && res.outcome === 'block') ||
             (step === 3 && res.outcome === 'dodge') || (step === 4 && res.outcome === 'pakang');
    if (ok) {
      pr.passed = true; pr.awaiting = '';
      prEmit({ ev: 'ok', step: step, key: key, outcome: res.outcome });
      prGotoIdle(1000);
    } else {
      pr.retry = (pr.retry || 0) + 1;
      prGotoIdle(1350);
      prEmit({ ev: 'retry', step: step, key: key, outcome: res.outcome });
    }
  }

  /* 5단계 — 베기 1회 성공 뒤 집계(3회면 통과). 적은 쓰러지지 않고 균형은 가득으로 되돌린다 */
  function prAfterSlash(r) {
    var pr = C.pr; if (!pr || !pr.on) return;
    if (C.enemy.hp <= 0) C.enemy.hp = Math.max(1, Math.round(C.enemy.maxHp * 0.35));
    C.enemy.posture = BK.POSTURE.MAX;
    pr.slashCount = (pr.slashCount || 0) + 1;
    updateHud();
    if (!pr.slashOk) return;
    if (pr.slashCount >= BK.PRACTICE.SLASH_NEED) {
      pr.slashOk = false; pr.passed = true; pr.awaiting = '';
      prEmit({ ev: 'ok', step: pr.step, key: prKey(pr.step), outcome: 'slash', count: pr.slashCount });
      prGotoIdle(1050);
    } else {
      prEmit({ ev: 'slash', step: pr.step, count: pr.slashCount, need: BK.PRACTICE.SLASH_NEED });
    }
  }

  /* ---------------------------------------------------------------------
     승리 / 패배 / 인트로
     --------------------------------------------------------------------- */
  function victory() {
    if (C.phase === 'won') return;
    C.phase = 'won';
    if (C.callbacks && C.callbacks.onOpeningEnd) C.callbacks.onOpeningEnd({ kind: 'end' });
    C.clash = null;
    clearTimeout(C.clashSealTimer);
    D.arena.classList.remove('clash-on');
    if (D.clashUi) D.clashUi.classList.remove('on', 'tap');
    if (D.clashSeal) D.clashSeal.classList.remove('on');
    C.pendingCounter = false; C.blocking = false; C.holdQuad = null;
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    clearDuelTimers(); D.duelCut.classList.remove('on'); D.battle.classList.remove('duelcut-on');
    D.execInd.classList.remove('on'); D.execFx.classList.remove('on');
    hideTelegraph(); D.stagInd.classList.remove('on'); D.counterInd.classList.remove('on'); D.heavyEdge.classList.remove('on');
    D.enemyBody.classList.remove('hit', 'staggered');
    D.enemyBody.style.transform = '';
    D.enemyBody.classList.add('dead');
    cancelHeroHold('victory'); C.heroTransient = null; C.heroTransientFlip = false; applyHeroPose();
    Sfx.drum(); vibrate([30, 40, 60]);
    addShake(9, 300);
    zoomPunch('VICTORY');
    D.battleHint.textContent = '';
    C.clearStats = {
      timeMs: Math.round(C.gt - C.stageStartGt),
      bestCombo: C.run.stats.bestCombo || 0,
      bestChain: C.run.stats.bestChain || 0,
      parries: C.run.stats.parries || 0,
      counters: C.run.stats.counters || 0,
      hissatsu: C.run.stats.hissatsu || 0,
      enemyId: C.enemy.id, enemyName: C.enemy.name, chapter: C.chapter
    };
    /* v6.2: 0.95초 납도(納刀) 컷 → 클리어 배너(1.25초) → onVictory (탭/키로 납도 컷 즉시 스킵) */
    startSheathCut();
  }

  /* ---------------------------------------------------------------------
     v6.2: 전투 마무리 '납도(納刀)' 컷 — 검 툭 털기(flick) → 검집에 꽂기(sheathe · 치익-) → 여운(settle)
     0.95초 · 탭/스페이스/엔터/ESC 로 즉시 건너뛰기 · prefers-reduced-motion 이면 정적 컷
     --------------------------------------------------------------------- */
  function startSheathCut() {
    C.sheath = { active: true, skipped: false, t0: C.gt, dur: BK.SHEATH.DUR_MS, step: 'flick', count: (C.sheathCount || 0) + 1, endedAt: 0, remain: BK.SHEATH.DUR_MS };
    C.sheathCount = C.sheath.count;
    D.battle.classList.add('sheath-on');
    D.sheathCut.classList.remove('on'); void D.sheathCut.offsetWidth; D.sheathCut.classList.add('on');
    D.sheathCut.dataset.step = 'flick';
    if (D.scGlint) D.scGlint.classList.remove('on');
    /* 1단계: 검을 툭 털어내는 동작 — 낮은 베기 포즈 + 짧은 은빛 수먹 선·파편 */
    setHeroPoseNow('slash-low', true);
    heroPose('sheath-flick', 0);
    var sr = localRect(D.heroWrap);
    var hx = sr.x + sr.w * 0.5, hy = sr.y + sr.h * 0.55;
    var ec = enemyCenter();
    addInkLine(hx, hy, hx + (ec.x - hx) * 0.52, hy + (ec.y - hy) * 0.42 + 24, 11, '#fbf2dc', 0.88, 280);
    addInkLine(hx, hy, hx + (ec.x - hx) * 0.42, hy + (ec.y - hy) * 0.34 + 18, 4, '#ffe4a8', 0.85, 300);
    addInkArc(hx, hy, Math.max(44, C.heroH * 0.2), 0.22, 1.4, 12, '#f7eeda', 0.66, 220);
    addSmearArcs(hx, hy, Math.max(44, C.heroH * 0.2), 0.22, 1.4, 12, true, 200);
    spawnSparks({ x: hx + (ec.x - hx) * 0.4, y: hy + 18 }, 8, true);
  }
  function sheathEnterSheathe() {
    Sfx.sheath();   /* 치익- 검집에 꽂히는 톤 (합성 · 무음 안전) */
    D.sheathCut.dataset.step = 'sheathe';
    heroPose('sheath-in', 0);
    setHeroPoseNow('guard', true);
    var sr = localRect(D.heroWrap);
    var gx = sr.x + sr.w * 0.58, gy = sr.y + sr.h * 0.44;
    addInkLine(gx - 38, gy - 24, gx + 4, gy + 6, 9, '#fbf2dc', 0.88, 320);
    addInkLine(gx - 38, gy - 24, gx + 4, gy + 6, 3.5, '#ffe4a8', 0.92, 340);
    addInkArc(gx + 4, gy + 6, Math.max(18, C.heroH * 0.06), 0, Math.PI * 2, 4, '#ffe4a8', 0.7, 260);
    if (D.scGlint) { D.scGlint.classList.remove('on'); void D.scGlint.offsetWidth; D.scGlint.classList.add('on'); }
  }
  function sheathEnterSettle() {
    D.sheathCut.dataset.step = 'settle';
    setHeroPoseNow('idle', true);
    heroPose('', 0);
  }
  function updateSheath() {
    var s = C.sheath;
    if (!s || !s.active) return;
    var at = BK.sheathAt(C.gt - s.t0, { dur: s.dur, skipped: s.skipped });
    if (at.step !== s.step) {
      if (s.step === 'flick' && at.step === 'sheathe') sheathEnterSheathe();
      else if (at.step === 'settle') sheathEnterSettle();
      s.step = at.step;
    }
    s.remain = at.remain;
    if (D.sheathCut.dataset.step !== at.step) D.sheathCut.dataset.step = at.step;
    if (!at.active || at.step === 'done') endSheathCut(false);
  }
  function skipSheath() {
    if (!BK.sheathCanSkip(C.phase, C.sheath)) return false;
    C.sheath.skipped = true;
    endSheathCut(true);
    return true;
  }
  function endSheathCut(skipped) {
    var s = C.sheath;
    if (!s || !s.active) return;
    s.active = false; s.skipped = !!skipped; s.endedAt = Math.round(C.gt); s.remain = 0;
    D.sheathCut.classList.remove('on'); D.sheathCut.dataset.step = 'done';
    D.battle.classList.remove('sheath-on');
    if (D.scGlint) D.scGlint.classList.remove('on');
    setHeroPoseNow('idle', true);
    heroPose('', 0);
    var stats = C.clearStats;
    var token = C.token;
    if (!C.enemy || !stats) { C.active = false; cancelAnimationFrame(C.raf); return; }
    showBanner('clear', C.enemy, stats);
    setTimeout(function () {
      if (!C.active || token !== C.token) return;
      C.active = false; cancelAnimationFrame(C.raf);
      D.stageBanner.className = 'stage-banner';
      /* v12.7: 수련전 — 처형 일섬 피니시 납도 컷이 끝나면 완료 이벤트 */
      if (C.pr && C.pr.on) prFinishAll();
      if (C.callbacks.onVictory) C.callbacks.onVictory(stats);
    }, 1250);
  }
  function defeat() {
    if (C.phase === 'lost') return;
    C.phase = 'lost';
    if (C.callbacks && C.callbacks.onOpeningEnd) C.callbacks.onOpeningEnd({ kind: 'end' });
    C.clash = null;
    clearTimeout(C.clashSealTimer);
    D.arena.classList.remove('clash-on');
    if (D.clashUi) D.clashUi.classList.remove('on', 'tap');
    if (D.clashSeal) D.clashSeal.classList.remove('on');
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    C.pendingCounter = false; C.blocking = false; C.holdQuad = null;
    clearDuelTimers(); D.duelCut.classList.remove('on'); D.battle.classList.remove('duelcut-on');
    D.execInd.classList.remove('on'); D.execFx.classList.remove('on');
    hideTelegraph(); D.stagInd.classList.remove('on'); D.counterInd.classList.remove('on'); D.heavyEdge.classList.remove('on');
    cancelHeroHold('defeat'); C.heroTransient = null; C.heroTransientFlip = false; applyHeroPose();
    D.enemyBody.style.transform = '';
    D.enemyBody.classList.remove('staggered', 'tele-wind');
    D.heroWrap.className = 'hero-wrap fallen';
    Sfx.hit(); Sfx.drum(); vibrate([60, 40, 90]);
    D.battleHint.textContent = '';
    var token = C.token;
    setTimeout(function () {
      if (!C.active || token !== C.token) return;
      C.active = false; cancelAnimationFrame(C.raf);
      if (C.callbacks.onDefeat) C.callbacks.onDefeat({ stage: C.stage, enemy: C.enemy.name, enemyId: C.enemy.id, chapter: C.chapter, timeMs: Math.round(C.gt - C.stageStartGt) });   /* v14.0: 이번 스테이지 경과 시간 동봉 */
    }, 980);
  }
  function endIntro() {
    hideBanner();
    C.phase = 'idle';
    setEnemyPose('idle');
    applyHeroPose();
    C.nextAttackAt = C.gt + 620;
    C.stageStartGt = C.gt;
    C.guideUntil = C.gt + 2400;   // 전투 첫 진입 시 4분면 격자 힌트 잠시 표시
    refreshGuide();
    defaultHint();
  }

  /* ---------------------------------------------------------------------
     메인 루프
     --------------------------------------------------------------------- */
  function updateGame(dt) {
    var now = C.gt;
    /* v4.2: 선행 입력 버퍼 만료 — 150ms 안에 예고가 시작되지 않았으면 '조금 빠름!' 피드백 */
    if (C.swipeBuf && !BK.swipeLeadOk(C.swipeBuf.t, now)) {
      C.swipeBuf = null;
      showReason('조금 빠름! 예고를 보고 스와이프', false);
    }
    if (!C.blocking && C.phase !== 'stun' && (now - C.lastGuardHit) > BK.GUARD_REGEN_DELAY && C.run.guard < C.mods.guardMax) {
      BK.regenGuard(C.run, dt, C.mods);
    }
    /* v13.2: 균형은 시간이 지나도 저절로 회복하지 않는다 — 쳐내기·파강·간발 회피의 횟수제(처형 창을 놓치면 가득 회복) */
    switch (C.phase) {
      /* v11: 力鬪(역투 · 힘겨루기) — 정적 0.2초 뒤 1.2초 연타, 게이지가 시간에 따라 흘러내리고 연타로 밀어 올린다 */
      case 'clash': {
        var cl = C.clash;
        if (!cl) { finishClash(); break; }
        updateClashHud();
        if (D.clashUi) D.clashUi.setAttribute('data-phase', (now - cl.t0) < cl.stillMs ? 'still' : 'tap');
        if (now >= cl.t0 + cl.stillMs + cl.durMs) finishClash();
        break;
      }
      case 'duelcut':
        if (now >= C.duelCutUntil) endDuelCut(false);
        break;
      case 'intro':
        if (now >= C.introUntil) endIntro();
        break;
      case 'idle':
        if (now >= C.nextAttackAt) {
          /* v12.7: 수련전 — 무작위 공격 대신 고정 패턴 8단계를 이어 간다 */
          if (C.pr && C.pr.on) { prTryStartStep(); break; }
          var pat = BK.chooseAttack(C.enemy, Math.random, C.lastPattern);
          if (C.forcedPattern) {
            var forced = C.forcedPattern; C.forcedPattern = null;
            pat = findPattern(forced, C.enemy);
          }
          if (pat) { C.pattern = pat; C.lastPattern = pat.id; C.hitIdx = 0; startHit(); }
          else C.nextAttackAt = now + 300;
        }
        break;
      case 'telegraph':
      case 'strike': {
        var h = C.hit;
        if (C.phase === 'telegraph') {
          /* v6: 엇박자 페이크 — 진행률은 0.82까지 차오르다 멈칫(고정) 후 마지막에만 1.0 도달 */
          var prog = BK.telegraphProgress(h, now);
          D.tgBar.style.width = ((1 - prog) * 100).toFixed(1) + '%';
          /* v13.1.1: 노랑 → 주황 → 빨강 임박 피드백 (tgBar 자체가 .tg-bar 안의 <i> 채움 요소) */
          D.tgBar.classList.toggle('warn', prog >= 0.5 && prog < 0.78);
          D.tgBar.classList.toggle('danger', prog >= 0.78);
          var hold = BK.inFeintHold(h, now);
          if (hold !== !!C.feintOn) {
            C.feintOn = hold;
            D.telegraph.classList.toggle('feint', hold);
            D.enemyBody.classList.toggle('feint', hold);
            if (hold) {
              /* v9: 별도 '엇박!' 팝업 대신 예고 안 엇박 칩을 펄스 — 칩·예고 겹침 0 */
              D.telegraph.classList.remove('feint-bump'); void D.telegraph.offsetWidth; D.telegraph.classList.add('feint-bump');
              Sfx.tap();
            }
          }
          if (now >= h.strikeAt) startStrike();
        }
        if (C.phase === 'strike' && now >= h.resolveAt) resolveHit();
        break;
      }
      case 'gap':
        if (now >= C.gapUntil) startHit();
        break;
      /* v7: 등패 방어 → 기습 반격 — 가드가 끝나면 스스로 기습 반격 예고 */
      case 'shield':
        updateShieldHud();
        if (now >= C.shieldUntil) startRiposte('guard');
        break;
      case 'stagger': {
        D.stagBar.style.width = Math.max(0, (C.staggerUntil - now) / C.staggerDur * 100).toFixed(1) + '%';
        if (now >= C.staggerUntil) endEnemyStagger();
        break;
      }
      case 'counter': {
        if (C.counterPaused) C.counterUntil = now + 500;
        D.counterBar.style.width = Math.max(0, (C.counterUntil - now) / C.counterDur * 100).toFixed(1) + '%';
        if (now >= C.counterUntil) endCounterWindow();
        break;
      }
      case 'stun':
        if (now >= C.stunUntil) {
          C.phase = 'idle';
          D.guardBar.classList.remove('broken');
          C.nextAttackAt = now + 650;
          defaultHint();
        }
        break;
      case 'hissatsu':
        if (now >= C.hissatsuUntil) applyHissatsu();
        break;
      case 'execution':
        D.execBar.style.width = Math.max(0, (C.execUntil - now) / C.execDur * 100).toFixed(1) + '%';
        if (now >= C.execUntil) endExecutionWindow(true);
        break;
      case 'executionFx':
        if (now >= C.execFxUntil) applyExecution();
        break;
      case 'won':
        /* v6.2: 납도 마무리 컷 진행 (0.95초 · 탭/키 스킵) */
        updateSheath();
        break;
    }
  }

  function findPattern(id, enemy) {
    var def = enemy.def;
    var pools = [def.patterns, def.phase2Patterns || [], def.phase3Patterns || []];
    for (var p = 0; p < pools.length; p++) {
      for (var i = 0; i < pools[p].length; i++) {
        var pick = pools[p][i];
        if (pick.id === id || pick.name === id) {
          var poolPhase = p === 2 ? 3 : (p === 1 ? 2 : 1);
          var scale = p === 2 ? (def.phase3Scale || 0.78) : (p === 1 ? (def.phase2Scale || 0.88) : 1);
          return {
            id: pick.id, name: pick.name, weapon: pick.w || 'main', phase: poolPhase,
            rush: BK.isRushPattern(pick),
            crush: BK.patternHasCrush(pick),
            hits: pick.hits.map(function (h, hi) {
              /* v6: 테스트·강제 패턴에도 엇박자 페이크(fake) 그대로 반영 · v10: 가드 파괴 강타(crush)
                 v12.5: 강제 패턴도 실제 chooseAttack 과 같은 3페이즈 판정 하한(phaseWindup)을 쓴다 */
              var fake = Math.max(0, Math.round(h.fake || 0));
              var gap = h.gap || 150;
              var windup = BK.phaseWindup(h.windup, scale, poolPhase, h, hi > 0 ? gap : null, BK.isRushPattern(pick));
              return { dir: h.dir, heavy: !!h.heavy, crush: !!h.crush, windup: windup, fake: fake, feint: fake > 0, gap: gap, damage: h.damage || enemy.damage };
            })
          };
        }
      }
    }
    return null;
  }

  function frame(ts) {
    C.raf = requestAnimationFrame(frame);
    if (!C.active) return;
    if (!C.lastTs) C.lastTs = ts;
    var dt = Math.min(48, ts - C.lastTs);
    C.lastTs = ts;
    refreshGuide();
    applyParallax(ts);   /* v10: 3층 패럴랙스 + 미세 호흡 카메라 */
    drawForeground(ts);  /* v10: 전경 레이어 (#fgFx) */
    if (C.paused) { applyShake(ts); return; }
    if (ts < C.freezeUntil) { applyShake(ts); drawFx(); drawAmbient(ts); return; }
    /* v12.6.2: 첫 체험 튜토리얼 — 체험 예고 동안 게임 시각 진행만 0.6배(판정·입력 시각은 모두 C.gt 기준이라 로직 무변)
       v12.7: 수련전 고정 예고도 같은 방식(수련은 BK.PRACTICE.SLOW) */
    var gdt = dt * (C.tutSlow ? ((C.pr && C.pr.on) ? BK.PRACTICE.SLOW : BK.TUT.SLOW) : 1);
    C.gt += gdt;
    updateGame(gdt);
    updateBars();
    drawFx();
    drawAmbient(ts);
    applyShake(ts);
  }

  /* ---------------------------------------------------------------------
     입력
     --------------------------------------------------------------------- */
  function setBlocking(v) {
    if (v && (!C.active || C.paused || C.phase === 'stun' || C.phase === 'hissatsu' || C.phase === 'won' || C.phase === 'lost' || C.phase === 'intro' ||
        C.phase === 'duelcut' || C.phase === 'clash' || C.phase === 'execution' || C.phase === 'executionFx')) v = false;
    if (C.blocking === v) return;
    C.blocking = v;
    refreshGuide();
    if (v) {
      /* v10.2: 막기 시작 — 진행 중인 모션 잔류(쳐내기·베기·회피 잔심)를 0ms 즉시 캔슬하고 가드 자세로 */
      cancelHeroHold('guard');
      C.heroTransient = null; C.heroTransientFlip = false;
      heroPose('block', 0);
      applyHeroPose();
      setHint('막기 자세 — 가드를 소모해 피해를 흡수한다');
    } else {
      if (C.phase !== 'won' && C.phase !== 'lost' && C.phase !== 'stun') {
        /* v10.2: 막기 해제 잔심 — 짧은 여운(guard) 뒤 자연 복귀 · 다음 입력이 오면 0ms 즉시 교체 · 막기 홀드 중엔 계속 유지 */
        heroPose('guard-release', BK.heroHoldMs('guardRelease'));
        heroTransientPose('guard', BK.heroHoldMs('guardRelease'), 'R', 'guardRelease');
      } else {
        applyHeroPose();
      }
      if (C.phase === 'idle' || C.phase === 'telegraph' || C.phase === 'strike' || C.phase === 'gap') defaultHint();
    }
  }
  function onSwipe(dir, dx, dy) {
    if (!C.active || C.paused || !dir) return;
    if (C.phase === 'execution') { tryExecution(); return; }
    /* v7: 등패 방어 중 베면 튀킨다 — 반사(deflect) + 즉시 기습 반격 */
    if (C.phase === 'shield') { shieldDeflect(dir); return; }
    if (C.phase === 'telegraph' || C.phase === 'strike') {
      if (C.hit) C.hit.events.push({ kind: 'swipe', dir: dir, dx: dx || 0, dy: dy || 0, t: C.gt });
      /* v10: 스와이프 방향으로 3층 패럴랙스 미세 시차 */
      var pimp = BK.parallaxImpulse(dir, 0.8);
      pushParallax(pimp.x, pimp.y);
      return;
    }
    if (C.phase === 'stagger' || C.phase === 'counter') { trySlash(dir); return; }
    /* v5 비기 흑선일섬: 반격 창 종료 후 0.45초 방어 무시 창 — idle 이어도 첫 치명타 베기 */
    if (C.phase === 'idle' && C.counterCrit && C.counterGraceUntil > 0 && C.gt <= C.counterGraceUntil) { trySlash(dir); return; }
    /* v4.2: 예고 시작 직전 선행 스와이프 — SWIPE_LEAD_MS(150ms) 안에 예고가 시작되면 startHit이 그대로 접수 */
    if (C.phase === 'idle' || C.phase === 'gap') {
      C.swipeBuf = { dir: dir, dx: dx || 0, dy: dy || 0, t: C.gt };
    }
  }
  function onDodge(dir) {
    if (!C.active || C.paused) return;
    if (C.phase === 'execution') { tryExecution(); return; }
    if (C.phase === 'stun' || C.phase === 'hissatsu' || C.phase === 'won' || C.phase === 'lost' || C.phase === 'intro' ||
        C.phase === 'duelcut' || C.phase === 'clash' || C.phase === 'executionFx') return;
    if (C.phase === 'telegraph' || C.phase === 'strike') {
      if (C.hit) C.hit.events.push({ kind: 'dodge', dir: dir, t: C.gt });
    }
    Sfx.whoosh(true);
    heroTransientPose('dodge', BK.heroHoldMs('dodge'), dir === 'R' ? 'R' : 'L', 'dodge');
    heroPose('dodge-' + (dir === 'R' ? 'r' : 'l'), 230);
    spawnHeroGhost();
  }

  /* v4.2: 4분면 통합 포인터 제스처 — 전투 화면 전체(버튼·오버레이 제외)
     · 마우스 드래그 ≥ 18px / 터치·펜 ≥ 24px → 스와이프 (예고 중 = 쳐내기 / 빈틈·반격 창 = 베기)
     · 홀드 ≥ 190ms → 누른 분면에 막기(가드 자세 유지), 홀드 중에도 임계 거리를 넘겨 끌면 즉시 스와이프 전환
     · 드래그 < 임계 & 홀드 < 190ms 상태로 손을 뗄 때 → 탭한 분면의 좌/우 회피 (UL·DL = 좌, UR·DR = 우)
     · setPointerCapture + window 전역 포인터 안전망으로 커서가 화면 밖으로 벗어나도 드래그가 끊기지 않는다 */
  function pointerPos(e) {
    var r = D.battle.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
  }
  function stagePos(e) {
    var r = D.arena.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function updateDragTrail(e) {
    var t = C.dragTrail; if (!t) return;
    var p = stagePos(e);
    t.x1 = clamp(p.x, 0, C.dw); t.y1 = clamp(p.y, 0, C.dh);
  }
  function releaseDragTrail() {
    var t = C.dragTrail;
    if (!t || !t.active) return;
    t.active = false; t.releaseAt = C.gt;
  }
  function setQuadClass(q, cls, on) {
    var n = QUAD_EL[q];
    if (n) n.classList.toggle(cls, !!on);
  }
  function cancelPointer() {
    if (!C.pointer) return;
    clearTimeout(C.pointer.timer);
    setQuadClass(C.pointer.quad, 'press', false);
    if (C.pointer.blocking) { C.holdQuad = null; setBlocking(false); }
    C.pointer = null;
    releaseDragTrail();
  }
  /* v4: 홀드 중 해제 시각을 기록 — 붉은 강타 충돌 ±220ms 안이면 파강(破剛) */
  function recordPakangRelease() {
    if (!C.hit || C.hit.resolved || !C.hit.heavy) return;
    if (C.phase !== 'telegraph' && C.phase !== 'strike') return;
    C.hit.events.push({ kind: 'release', t: C.gt });
  }
  function onPointerDown(e) {
    if (!C.active || C.paused) return;
    if (C.phase === 'duelcut') { endDuelCut(true); return; }
    /* v11: 力鬪(역투) — 탭·클릭 연타(버튼·오버레이 제외) */
    if (C.phase === 'clash') {
      if (e.target && e.target.closest && e.target.closest('button, .overlay')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      clashTap(); return;
    }
    /* v6.2: 납도 컷 중 화면 탭 → 즉시 스킵 (버튼·오버레이는 기존대로 제외) */
    if (C.phase === 'won') {
      if (e.target && e.target.closest && e.target.closest('button, .overlay')) return;
      skipSheath(); return;
    }
    if (C.phase === 'lost' || C.phase === 'executionFx') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest('button, .overlay')) return;
    if (C.pointer) return;
    var p = pointerPos(e);
    var quad = BK.quadOf(p.x, p.y, p.w, p.h);
    var noHold = (C.phase === 'execution');
    var ptype = e.pointerType || 'mouse';
    var minLen = BK.swipeMinFor(ptype);
    var ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t0: performance.now(), quad: quad, fired: false, blocking: false, timer: 0, noHold: noHold, pointerType: ptype, minLen: minLen };
    C.pointer = ptr;
    try { if (D.battle.setPointerCapture) D.battle.setPointerCapture(e.pointerId); } catch (err) {}
    /* v4.2: 드래그 궤적 시작점 — #dragFx 캔버스(전투 화면 전체) 좌표계로 기록 */
    var sp = stagePos(e);
    C.dragTrail = { active: true, x0: clamp(sp.x, 0, C.dw), y0: clamp(sp.y, 0, C.dh), x1: clamp(sp.x, 0, C.dw), y1: clamp(sp.y, 0, C.dh), minLen: minLen, mouse: ptype === 'mouse', t0: C.gt, releaseAt: 0 };
    setQuadClass(quad, 'press', true);
    if (!noHold) ptr.timer = setTimeout(function () {
      if (C.pointer !== ptr || ptr.fired || ptr.blocking) return;
      ptr.blocking = true;
      C.holdQuad = quad;
      setBlocking(true);
      if (!C.blocking) { ptr.blocking = false; C.holdQuad = null; return; }
      setQuadClass(quad, 'press', false);
      refreshGuide();
      vibrate(8);
    }, BK.HOLD_MS);
  }
  function onPointerMove(e) {
    var ptr = C.pointer;
    if (!ptr || e.pointerId !== ptr.id) return;
    updateDragTrail(e);
    if (ptr.fired) return;
    var dx = e.clientX - ptr.x, dy = e.clientY - ptr.y;
    if (Math.hypot(dx, dy) < ptr.minLen) return;
    clearTimeout(ptr.timer);
    /* v4.2: 홀드(막기) 중이라도 임계 거리를 넘겨 끌면 즉시 막기를 풀고 스와이프로 전환 */
    if (ptr.blocking) { ptr.blocking = false; C.holdQuad = null; setBlocking(false); }
    ptr.fired = true;
    setQuadClass(ptr.quad, 'press', false);
    var dir = BK.classifySwipe(dx, dy, ptr.minLen);
    if (dir) onSwipe(dir, dx, dy);
  }
  function onPointerUp(e) {
    var ptr = C.pointer;
    if (!ptr || e.pointerId !== ptr.id) return;
    updateDragTrail(e);
    releaseDragTrail();
    if (C.phase === 'execution') {
      C.pointer = null; clearTimeout(ptr.timer); setQuadClass(ptr.quad, 'press', false);
      tryExecution(); return;
    }
    C.pointer = null;
    clearTimeout(ptr.timer);
    setQuadClass(ptr.quad, 'press', false);
    var dx = e.clientX - ptr.x, dy = e.clientY - ptr.y;
    var dist = Math.hypot(dx, dy);
    if (ptr.blocking) {
      /* v4.2: 홀드 중이어도 놓는 순간 이미 임계 거리 이상 끌었으면 쳐내기(스와이프)로 전환 */
      if (dist >= ptr.minLen) {
        C.holdQuad = null; setBlocking(false);
        var hdir = BK.classifySwipe(dx, dy, ptr.minLen);
        if (hdir) onSwipe(hdir, dx, dy);
        return;
      }
      recordPakangRelease(); C.holdQuad = null; setBlocking(false); return;   // 홀드 해제 — 회피 없음(붉은 강타 타이밍이면 파강)
    }
    if (ptr.fired) return;
    var g = BK.gestureOnRelease(dx, dy, performance.now() - ptr.t0, ptr.pointerType);
    if (g.type === 'swipe') { if (g.dir) onSwipe(g.dir, dx, dy); return; }
    if (g.type === 'hold') return;   // 홀드 박자 직전에 뗀 경계 — 막기 해제만, 회피 없음
    onDodge(BK.quadDodgeSide(ptr.quad));
  }
  function onPointerCancel(e) {
    if (!C.pointer || e.pointerId !== C.pointer.id) return;
    cancelPointer();
  }

  var KEY_SWIPE = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'UP', ArrowDown: 'DOWN', KeyQ: 'UL', KeyE: 'UR', KeyZ: 'DL', KeyC: 'DR' };
  function onKeyDown(e) {
    if (!C.active) { return; }
    if (C.phase === 'duelcut') {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape' || KEY_SWIPE[e.code]) { endDuelCut(true); e.preventDefault(); }
      return;
    }
    /* v11: 力鬪(역투) — 스페이스·엔터·F 연타 */
    if (C.phase === 'clash') {
      if (e.code === 'Escape' || e.code === 'KeyP') { if (C.paused) Combat.resume(); else Combat.pause(); e.preventDefault(); return; }
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyF') { if (!e.repeat) clashTap(); e.preventDefault(); return; }
      return;
    }
    /* v6.2: 납도 컷 중 스페이스·엔터·ESC → 즉시 스킵 */
    if (C.phase === 'won') {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') { skipSheath(); e.preventDefault(); }
      return;
    }
    if (e.code === 'Escape' || e.code === 'KeyP') { if (C.paused) Combat.resume(); else Combat.pause(); e.preventDefault(); return; }
    if (C.paused) return;
    if (KEY_SWIPE[e.code]) { if (!e.repeat) onSwipe(KEY_SWIPE[e.code]); e.preventDefault(); return; }
    if (e.code === 'KeyA') { if (!e.repeat) onDodge('L'); e.preventDefault(); return; }
    if (e.code === 'KeyD') { if (!e.repeat) onDodge('R'); e.preventDefault(); return; }
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { if (!e.repeat) setBlocking(true); e.preventDefault(); return; }
    if (e.code === 'Space' || e.code === 'KeyF') {
      if (!e.repeat) { if (C.phase === 'execution') tryExecution(); else tryHissatsu(); }
      e.preventDefault(); return;
    }
    if (e.code === 'KeyR') { if (!e.repeat) tryYangtang(); e.preventDefault(); return; }
  }
  function onKeyUp(e) {
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { if (C.blocking) recordPakangRelease(); setBlocking(false); }
  }

  /* ---------------------------------------------------------------------
     v2 일체형 포즈 배치 & 스테이지 시작
     --------------------------------------------------------------------- */
  function setupStageDom() {
    var def = C.enemy.def;
    var spr = C.enemy.sprite || BK.SPRITES[def.id] || BK.SPRITES.dolsoe;
    /* v6: 챕터별 배경 — 제2장 충청 주막 거리(bg-chungcheong.jpg) · v7: 제3장 전라 새벽 나루터(bg-jeolla.jpg) · v9: 제4장 경상 해안 읍성(bg-gyeongsang.jpg) · v10: 제5장 강원 협곡(bg-gangwon.jpg) */
    D.arena.classList.toggle('ch-chungcheong', C.chapter === 2);
    D.arena.classList.toggle('ch-jeolla', C.chapter === 3);
    D.arena.classList.toggle('ch-gyeongsang', C.chapter === 4);
    D.arena.classList.toggle('ch-gangwon', C.chapter === 5);
    D.arena.classList.toggle('ch-hwanghae', C.chapter === 6);
    D.arena.classList.toggle('ch-pyeongan', C.chapter === 7);
    D.arena.classList.toggle('ch-hamgyeong', C.chapter === 8);
    D.battle.setAttribute('data-chapter', String(C.chapter));
    /* v10: 챕터별 주 광원 색온도(림라이트·접지 그림자) + 3층 패럴랙스 전경 입자 */
    applyStageLight(C.chapter);
    initForeground(C.chapter);
    D.enemyWrap.style.setProperty('--easpect', String(spr.aspect));
    /* v10.2: 적 체격 현실 비례 정규화 — 적 높이 = calc(var(--hh) * scale). 주인공 키 기준이라 화면 크기와 무관하게 bbox 비율 일정 */
    C.enemySize = BK.enemySizeFor ? BK.enemySizeFor(C.enemy.id) : null;
    if (C.enemySize) {
      D.enemyWrap.style.setProperty('--esize', String(C.enemySize.scale));
      D.enemyWrap.setAttribute('data-esize', String(C.enemySize.scale));
      D.enemyWrap.setAttribute('data-esize-ratio', String(C.enemySize.ratio));
      D.enemyWrap.setAttribute('data-esize-kind', C.enemySize.kind);
    }
    C.enemyPose = null;
    C.feintOn = false;
    setEnemyPose('idle');
    D.enemyImg.classList.remove('pose-pop');
    D.enemyBody.className = 'enemy-body';
    D.enemyBody.style.transform = '';
    D.enemyBody.style.transitionDuration = '0ms';
    C.lastWeaponFx = null; C.weaponFxCount = 0; C.doubleTrailCount = 0; C.windArcCount = 0; C.lastHitstopMs = 0; C.hitstopCount = 0;
    D.heroWrap.className = 'hero-wrap ' + currentMotion().cls;
    C.heroPose = null; C.heroPoseKey = null; C.heroTransient = null; C.heroTransientFlip = false;
    C.heroHold = null; C.lastHeroHold = null; C.lastCanceled = null; C.heroHoldSeq = 0; C.heroHoldCount = 0;
    clearTimeout(C.heroTransientTimer); clearTimeout(C.heroPoseTimer);
    applyHeroPose();
    D.heroImg.classList.remove('pose-pop');
    D.telegraph.className = 'telegraph';
    D.stagInd.classList.remove('on');
    D.heavyEdge.classList.remove('on');
    D.hissatsuFx.classList.remove('on');
    D.stageBanner.className = 'stage-banner';
    D.hitFlash.classList.remove('on');
    D.guardBar.classList.remove('broken');
    D.counterInd.classList.remove('on');
    D.execInd.classList.remove('on');
    D.execFx.classList.remove('on');
    D.duelCut.classList.remove('on');
    D.battle.classList.remove('duelcut-on');
    clearDuelTimers();
    D.postureFill.style.width = '100%';
    D.postureBar.classList.remove('hot');
    D.dmgLayer.innerHTML = '';
    C.popLog = []; C.lastPop = null;
    C.execUiHide = false; C.execSlots = [];
    D.pauseOverlay.classList.remove('on');
    D.arena.classList.remove('hitstop', 'paused');
    D.arena.style.transform = '';
    D.comboBadge.classList.remove('on', 'bump');
    D.chainBadge.classList.remove('on', 'bump');
    BK.QUADS.forEach(function (q) { ['on', 'hold', 'press', 'heavy'].forEach(function (c) { setQuadClass(q, c, false); }); });
    D.quadGuide.classList.remove('show', 'heavy');
    C.holdQuad = null; C.guideSig = ''; C.guideUntil = 0; C.swipeBuf = null; C.dragTrail = null;
    /* v6.2: 납도 컷 · 예비/팔로우스루 타이머 · 카메라 줌 초기화 */
    clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
    if (D.sheathCut) { D.sheathCut.classList.remove('on'); D.sheathCut.dataset.step = ''; }
    if (D.scGlint) D.scGlint.classList.remove('on');
    D.battle.classList.remove('sheath-on');
    C.sheath = null; C.clearStats = null; C.zoom = null; C.shake = null;
    /* v7: 등패 방어 · 기습 반격 상태 초기화 */
    clearShieldDom();
    if (D.battleGuide) D.battleGuide.textContent = guideDefault();
    C.shieldDur = 0; C.shieldUntil = 0; C.shieldDeflects = 0; C.lastShield = null; C.lastRiposte = null;
    C.hissatsuPierce = false; C.execShieldPierce = false;
    /* v9: 4연타 맹공 상태 · 피드백 팝업 레인 초기화 */
    C.rushParried = 0; C.lastRush = null; C.fbBusy = [0, 0, 0, 0];
    if (D.tgRush) D.tgRush.classList.remove('bump');
    if (D.trPips) D.trPips.innerHTML = '';
    /* v10: 가드 파괴 강타 · 암전 공간 베기 상태 초기화 */
    C.crushBreaks = 0; C.crushEscapes = 0; C.lastCrush = null;
    C.spaceCut = null; clearTimeout(C.spaceCutTimer);
    D.arena.classList.remove('space-cut');
    if (D.spacefxEl) D.spacefxEl.classList.remove('on');
    /* v11: 力鬪(역투) 상태·UI 초기화 */
    C.clash = null; C.clashCount = 0; C.lastClash = null; C.clashTaps = 0; C.clashPhase = 0;
    C.clashStaggerUntil = 0;
    clearTimeout(C.clashSealTimer);
    D.arena.classList.remove('clash-on');
    if (D.clashUi) { D.clashUi.classList.remove('on', 'tap'); D.clashUi.setAttribute('data-phase', ''); }
    if (D.clashFill) { D.clashFill.style.width = '0%'; D.clashFill.classList.remove('hot'); }
    if (D.clashSeal) D.clashSeal.classList.remove('on');
    D.heroWrap.classList.remove('clash-push');
  }

  /* ---------------------------------------------------------------------
     공용 API
     --------------------------------------------------------------------- */
  var Combat = {
    isActive: function () { return C.active; },
    qiNow: function () { return C.run ? C.run.qi : 0; },
    start: function (run, stage, callbacks) {
      C.token++;
      C.run = run; C.mods = BK.mods(run); C.stage = stage; C.callbacks = callbacks || {};
      /* v11: 진행 중인 run 의 챕터(1 경기 · 2 충청 · 3 전라 · 4 경상 · 5 강원 · 6 황해) — 적·배경·배너·BGM 이 챕터를 따른다 */
      C.chapter = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(run && run.chapter)) >= 0 ? Number(run.chapter) : 1;
      BK.startStage(run);
      C.enemy = BK.makeEnemy(stage, C.chapter);
      C.phase = 'intro'; C.gt = 0; C.lastTs = 0; C.freezeUntil = 0; C.blocking = false; C.paused = false;
      C.pattern = null; C.hit = null; C.lastPattern = null; C.forcedPattern = null; C.hitSeq = 0;
      C.lastSlashAt = -9999; C.lastGuardHit = -1e9; C.lastOutcome = null; C.pointer = null;
      C.swipeBuf = null; C.dragTrail = null; C.lastReason = null;
      if (D.swipeReason) { D.swipeReason.textContent = ''; D.swipeReason.classList.remove('on', 'bad'); }
    C.pendingCounter = false; C.counterUntil = 0; C.counterDur = 1; C.counterCrit = false; C.counterPaused = false; C.holdQuad = null; C.guideSig = '';
      C.trails = []; C.parts = []; C.shake = null; C.active = true;
      C.stageStartGt = 0; C.introUntil = 1300;
      C.duelCutUntil = 0; C.duelCutT0 = 0; C.duelTimers = [];
      C.execUntil = 0; C.execDur = 1; C.execFxUntil = 0; C.lastExecution = null; C.postureAt = 0;
      C.counterGraceUntil = 0; C.lastSlash = null; C.lastSynergy = null; C.staggerSlashN = 0;
      /* v7: 등패 방어 · 기습 반격 상태 초기화 */
      C.shieldDur = 0; C.shieldUntil = 0; C.shieldDeflects = 0; C.lastShield = null; C.lastRiposte = null;
      C.hissatsuPierce = false; C.execShieldPierce = false;
      /* v9: 4연타 맹공 통계 · 상태 초기화 */
      C.rushParried = 0; C.rushClears = 0; C.rushBroken = 0; C.lastRush = null; C.fbBusy = [0, 0, 0, 0];
      /* v10: 가드 파괴 강타 · 암전 공간 베기 초기화 */
      C.crushBreaks = 0; C.crushEscapes = 0; C.lastCrush = null;
      C.spaceCut = null; C.spaceCutCount = 0; C.lastSpaceCut = null; clearTimeout(C.spaceCutTimer);
      C.smearCount = 0; C.smearLastAt = -9999; C.focusCount = 0; C.focusLastAt = -9999;
      C.zoom = null; C.zoomCount = 0; C.lastZoom = null;
      C.sheath = null; C.clearStats = null; C.anticTimer = 0; C.followTimer = 0;
      /* v11: 力鬪(역투) 상태 초기화 */
      C.clash = null; C.clashCount = 0; C.lastClash = null; C.clashUiShown = 0; C.clashTaps = 0; C.clashPhase = 0;
      C.clashStaggerUntil = 0;
      clearTimeout(C.clashSealTimer);
      /* v12.5: 지난 전투의 지연 타이머(힌트 복귀 · 피격 반짝임 해제)가 새 전투로 넘어오지 않게 정리 */
      clearTimeout(C.hintTimer); clearTimeout(enemyHitReact._t);
      setupStageDom();
      /* v11: 보스 연전(두목 사냥) — HUD 에 두목 사냥 i / n 표시 */
      if (run && run.rush) {
        D.hudChap.textContent = '두목 사냥';
        D.hudStep.textContent = Math.min(run.rush.pool.length, (run.rush.idx || 0) + 1) + ' / ' + run.rush.pool.length;
      } else {
        D.hudStep.textContent = stage + ' / ' + BK.STAGES_PER_CHAPTER;
        D.hudChap.textContent = '제' + C.chapter + '장 ' + BK.chapter(C.chapter).name;
      }
      D.enemyName.textContent = C.enemy.name;
      D.enemyWeapon.textContent = C.enemy.title + ' · ' + C.enemy.weapon;
      updateHud();
      resizeCanvas();
      initAmbient(C.chapter);   /* v6.2: 챕터별 살아 있는 배경 (#bgFx 캔버스) */
      defaultHint();
      /* v4.1: BGM 트랙 — 보스(곽두식·백창호)는 보스 테마, 일반 스테이지는 결투 테마 (일시정지 덕킹 해제) */
      if (window.BKBgm) { window.BKBgm.setPaused(false); window.BKBgm.set(BK.duelCutFor(C.enemy.id) ? 'boss' : 'duel'); }
      if (window.BKAudio && window.BKAudio.setDucked) window.BKAudio.setDucked(false);   /* v5.1: SFX 덕킹 해제(BGM과 연동) */
      /* v4: 보스 스테이지(곽두식)는 2.2초 대치 컷 후 인트로 → 전투. 일반 적은 기존 인트로 배너 */
      if (BK.duelCutFor(C.enemy.id)) startDuelCut(); else startNormalIntro();
      cancelAnimationFrame(C.raf); C.lastTs = 0; C.raf = requestAnimationFrame(frame);
    },
    /* v12.7: 고정 패턴 8단계 수련전 — 본전과 분리된 수련용 런(run)으로 독립 수련 결투를 시작한다 */
    startPractice: function (run, callbacks) {
      C.pr = { on: true, step: 1, key: 'parry', passed: false, awaiting: 'parry', pendingHit: null, slashOk: false, slashCount: 0, retry: 0, snap: null, startedAt: 0 };
      Combat.start(run, 1, callbacks || {});
      /* 수련 상대 — 처형 전에는 쓰러지지 않게 넉넉한 체력(표시도 수련용) */
      if (C.enemy) { C.enemy.maxHp = 240; C.enemy.hp = 240; }
      C.pattern = PR_PATTERN; C.hitIdx = 0;
      D.hudChap.textContent = '수련전';
      D.hudStep.textContent = '1 / ' + BK.PRACTICE.COUNT;
      updateHud();
      C.pr.startedAt = C.gt;
      return true;
    },
    stop: function () {
      C.token++;
      C.active = false; C.paused = false; C.duelDrawPlayed = false;
      C.tutSlow = false;
      if (C.pr) C.pr.on = false;
      C.pr = null;   /* v12.7: 수련전 상태 정리(본전 전투는 pr 없이 돈다) */
      if (C.callbacks && C.callbacks.onOpeningEnd) C.callbacks.onOpeningEnd({ kind: 'end' });
      if (window.BKBgm) window.BKBgm.setPaused(false);
      if (window.BKAudio && window.BKAudio.setDucked) window.BKAudio.setDucked(false);
      cancelAnimationFrame(C.raf);
      clearTimeout(C.hitstopTimer); clearTimeout(C.heroPoseTimer); clearTimeout(C.heroTransientTimer); clearTimeout(C.hintTimer);
      cancelPointer();
      C.swipeBuf = null; C.dragTrail = null;
      try { ctx.clearRect(0, 0, C.cw, C.ch); } catch (err) {}
      try { if (dctx) dctx.clearRect(0, 0, C.dw, C.dh); } catch (err) {}
      C.dragDirty = false;
      if (D.swipeReason) { D.swipeReason.classList.remove('on'); }
      D.arena.classList.remove('hitstop', 'paused');
      D.arena.style.transform = '';
      D.pauseOverlay.classList.remove('on');
      D.stageBanner.className = 'stage-banner';
      D.counterInd.classList.remove('on');
      D.quadGuide.classList.remove('show', 'heavy');
      clearDuelTimers();
      D.duelCut.classList.remove('on');
      D.battle.classList.remove('duelcut-on');
      D.execInd.classList.remove('on');
      D.execFx.classList.remove('on');
      D.hissatsuFx.classList.remove('on');
      /* v11: 力鬪(역투) 정리 */
      C.clash = null; clearTimeout(C.clashSealTimer);
      D.arena.classList.remove('clash-on');
      if (D.clashUi) D.clashUi.classList.remove('on', 'tap');
      if (D.clashSeal) D.clashSeal.classList.remove('on');
      D.heroWrap.classList.remove('clash-push');
      /* v6.2: 납도 컷 · 배경 캔버스 · 타이머 정리 */
      clearTimeout(C.anticTimer); clearTimeout(C.followTimer);
      if (D.sheathCut) { D.sheathCut.classList.remove('on'); D.sheathCut.dataset.step = ''; }
      D.battle.classList.remove('sheath-on');
      if (D.scGlint) D.scGlint.classList.remove('on');
      try { if (bctx) bctx.clearRect(0, 0, C.bw, C.bh); } catch (errB) {}
      /* v10: 암전 공간 베기 · 전경 캔버스 정리 */
      clearTimeout(C.spaceCutTimer);
      D.arena.classList.remove('space-cut');
      if (D.spacefxEl) D.spacefxEl.classList.remove('on');
      try { if (fctx && C.par) fctx.clearRect(0, 0, C.par.fw, C.par.fh); } catch (errF) {}
      C.spaceCut = null;
      C.ambient = null;
      C.sheath = null;
      clearShieldDom();
    },
    pause: function () {
      if (!C.active || C.paused || C.phase === 'won' || C.phase === 'lost' || C.phase === 'duelcut') return;
      cancelPointer();
      C.holdQuad = null;
      setBlocking(false);
      C.paused = true;
      if (window.BKBgm) window.BKBgm.setPaused(true);   /* v4.1: BGM 0.15로 덕킹 */
      if (window.BKAudio && window.BKAudio.setDucked) window.BKAudio.setDucked(true);   /* v5.1: SFX 도 0.15로 덕킹 */
      D.arena.classList.add('paused');
      D.pauseOverlay.classList.add('on');
    },
    resume: function () {
      if (!C.paused) return;
      C.paused = false; C.lastTs = 0;
      if (window.BKBgm) window.BKBgm.setPaused(false);  /* v4.1: BGM 0.30 복귀 */
      if (window.BKAudio && window.BKAudio.setDucked) window.BKAudio.setDucked(false);  /* v5.1: SFX 0.30 복귀 */
      D.arena.classList.remove('paused');
      D.pauseOverlay.classList.remove('on');
    },
    /* 테스트용 읽기 전용 스냅샷 */
    state: function () {
      return {
        active: C.active, phase: C.phase, stage: C.stage, chapter: C.chapter, gt: Math.round(C.gt), paused: C.paused,
        /* v13.1.1: 대치·HUD 실측 배치 스냅샷 · 예고 판 상자 · 마지막 피격 숫자 */
        duel: C.duel ? Object.assign({}, C.duel) : null, tgBox: C.tgBox ? Object.assign({}, C.tgBox) : null, lastPop: C.lastPop ? Object.assign({}, C.lastPop) : null, popLog: C.popLog ? C.popLog.slice(-8) : [],
        enemy: C.enemy ? { id: C.enemy.id, name: C.enemy.name, hp: C.enemy.hp, maxHp: C.enemy.maxHp, phase: C.enemy.phase, weapon: C.enemy.weapon, pose: C.enemyPose, aspect: C.enemy.sprite ? C.enemy.sprite.aspect : 0, posture: C.enemy.posture == null ? BK.POSTURE.MAX : C.enemy.posture } : null,
        posture: C.enemy ? { value: C.enemy.posture == null ? BK.POSTURE.MAX : C.enemy.posture, max: BK.POSTURE.MAX, full: BK.postureFull(C.enemy), left: BK.postureLeft(C.enemy), hits: BK.postureBreakHits(C.enemy), unit: BK.postureUnit(C.enemy), boss: !!C.enemy.boss } : null,
        execution: { on: C.phase === 'execution', fx: C.phase === 'executionFx', remain: C.phase === 'execution' ? Math.max(0, Math.round(C.execUntil - C.gt)) : 0, windowMs: BK.POSTURE.WINDOW_MS },
        duelCut: { on: C.phase === 'duelcut', remain: C.phase === 'duelcut' ? Math.max(0, Math.round(C.duelCutUntil - C.gt)) : 0, boss: C.enemy ? C.enemy.name : '', totalMs: BK.DUEL_CUT_MS },
        lastExecution: C.lastExecution ? Object.assign({}, C.lastExecution) : null,
        poses: { enemy: C.enemyPose, hero: C.heroPose, heroFlip: D.heroImg.classList.contains('hflip'),
          enemySrc: (C.enemy && C.enemy.sprite && C.enemy.sprite.poses[C.enemyPose]) || '',
          heroSrc: (BK.heroPoseFile ? BK.heroPoseFile(currentWeaponId(), C.heroPose) : BK.SPRITES.hero.poses[C.heroPose]) || '',
          heroPoseFile: D.heroImg.getAttribute('data-pose-file') || '',
          heroWeapon: D.heroImg.getAttribute('data-weapon') || '',
          heroDataUri: (D.heroImg.getAttribute('src') || '').indexOf('data:image/webp;base64,') === 0,
          heroLoaded: !!(D.heroImg.complete && D.heroImg.naturalWidth > 0),
          enemySrcBundled: !!(window.BK_SPRITE_DATA && C.enemy && C.enemy.sprite && window.BK_SPRITE_DATA[C.enemy.sprite.poses[C.enemyPose]]),
          enemyDataUri: (D.enemyImg.getAttribute('src') || '').indexOf('data:image/webp;base64,') === 0,
          enemyLoaded: !!(D.enemyImg.complete && D.enemyImg.naturalWidth > 0) },
        run: C.run ? {
          hp: C.run.hp, maxHp: C.run.maxHp, guard: Math.round(C.run.guard), guardMax: C.mods.guardMax,
          qi: C.run.qi, combo: C.run.combo, parryChain: C.run.parryChain || 0, yangtang: C.run.yangtang, stage: C.run.stage,
          weapon: C.run.weapon || 'hwando', badotFirst: !!C.run.badotFirst, synMarkShieldUsed: !!C.run.synMarkShieldUsed,
          perks: Object.assign({}, C.run.perks), stats: Object.assign({}, C.run.stats)
        } : null,
        hit: (C.hit && !C.hit.resolved && (C.phase === 'telegraph' || C.phase === 'strike')) ? {
          seq: C.hit.seq, dir: C.hit.dir, heavy: C.hit.heavy, req: BK.parryReq(C.hit.dir),
          hints: BK.quadHintsFor(C.hit.dir, C.hit.heavy),
          idx: C.hit.idx, total: C.hit.total, remain: Math.max(0, Math.round(C.hit.resolveAt - C.gt)),
          windup: C.hit.windup, grace: C.hit.grace,
          /* v6: 엇박자 페이크 스냅샷 */
          fake: C.hit.fake || 0, feint: !!C.hit.fake, feintAt: Math.round(C.hit.feintAt == null ? (C.hit.t0 + C.hit.windup) : C.hit.feintAt),
          strikeAt: Math.round(C.hit.strikeAt), toStrike: Math.max(0, Math.round(C.hit.strikeAt - C.gt)),
          progress: +BK.telegraphProgress(C.hit, C.gt).toFixed(3), inFeint: BK.inFeintHold(C.hit, C.gt),
          riposte: !!C.hit.riposte,
          pr: !!C.hit.pr,   /* v12.7: 수련전 고정 예고 여부 */
          /* v9: 4연타 맹공 타 여부 · v10: 가드 파괴 강타 여부 */
          rush: !!C.hit.rush, crush: !!C.hit.crush
        } : null,
        feint: { on: !!C.feintOn, active: !!(C.hit && C.hit.fake > 0), fake: C.hit ? (C.hit.fake || 0) : 0, cls: D.telegraph.classList.contains('feint'), bodyCls: D.enemyBody.classList.contains('feint'), label: D.tgFeint ? D.tgFeint.textContent : '' },
        /* v7: 등패 방어 → 기습 반격 스냅샷 */
        shield: {
          on: C.phase === 'shield', remain: C.phase === 'shield' ? Math.max(0, Math.round(C.shieldUntil - C.gt)) : 0,
          dur: C.shieldDur || 0, deflects: C.shieldDeflects || 0,
          bodyCls: D.enemyBody.classList.contains('shield-guard'),
          badgeOn: !!(D.shieldBadge && D.shieldBadge.classList.contains('on')),
          badgeText: D.shieldBadge ? D.shieldBadge.textContent.replace(/\s+/g, ' ').trim() : '',
          badgeLabel: D.shieldBadge ? (D.shieldBadge.getAttribute('aria-label') || '') : '',
          bar: (D.shieldBar && D.shieldBar.style.width) || '',
          boss: !!(D.shieldBadge && D.shieldBadge.classList.contains('boss')),
          hasShield: C.enemy ? BK.hasShield(C.enemy) : false,
          guardMs: C.enemy ? BK.shieldGuardMs(C.enemy) : 0,
          last: C.lastShield ? Object.assign({}, C.lastShield) : null
        },
        riposte: C.lastRiposte ? Object.assign({}, C.lastRiposte) : null,
        tgRiposte: D.tgRiposte ? D.tgRiposte.textContent : '',
        telegraphRiposteCls: D.telegraph.classList.contains('riposte'),
        /* v9: 4연타 맹공 스냅샷 */
        rush: {
          active: (!!(C.hit && !C.hit.resolved && C.hit.rush && (C.phase === 'telegraph' || C.phase === 'strike'))) || (C.phase === 'gap' && !!(C.pattern && C.pattern.rush)),
          hitRush: !!(C.hit && C.hit.rush), idx: C.hit ? C.hit.idx : 0, total: C.hit ? C.hit.total : 0,
          parried: C.rushParried || 0, clears: C.rushClears || 0, broken: C.rushBroken || 0,
          chipOn: D.telegraph.classList.contains('rush'), gapCls: D.telegraph.classList.contains('gap'),
          chipText: D.tgRush ? D.tgRush.textContent.replace(/\s+/g, ' ').trim() : '',
          chipLabel: D.tgRush ? (D.tgRush.getAttribute('aria-label') || '') : '',
          pips: D.trPips ? Array.prototype.map.call(D.trPips.children, function (x) { return x.className || 'todo'; }) : [],
          last: C.lastRush ? Object.assign({}, C.lastRush) : null
        },
        arenaCh2: D.arena.classList.contains('ch-chungcheong'), arenaCh3: D.arena.classList.contains('ch-jeolla'), arenaCh4: D.arena.classList.contains('ch-gyeongsang'), arenaCh5: D.arena.classList.contains('ch-gangwon'), arenaCh6: D.arena.classList.contains('ch-hwanghae'), arenaCh7: D.arena.classList.contains('ch-pyeongan'), arenaCh8: D.arena.classList.contains('ch-hamgyeong'), dataChapter: D.battle.getAttribute('data-chapter'),
        /* v11: 보스 칼날 대치 力鬪(역투 · 힘겨루기) 스냅샷 */
        v11: {
          version: BK.V11 || '',
          clash: {
            on: C.phase === 'clash', count: C.clashCount || 0, taps: C.clash ? (C.clash.taps || 0) : 0,
            gauge: C.clash ? +BK.clashGauge(C.clash, C.gt).toFixed(1) : (C.lastClash ? C.lastClash.gauge : 0),
            phase: D.clashUi ? (D.clashUi.getAttribute('data-phase') || '') : '',
            uiOn: !!(D.clashUi && D.clashUi.classList.contains('on')),
            arenaCls: D.arena.classList.contains('clash-on'),
            still: !!(C.clash && (C.gt - C.clash.t0) < BK.CLASH.STILL_MS),
            remain: C.clash ? Math.max(0, Math.round(C.clash.t0 + BK.CLASH.STILL_MS + BK.CLASH.DUR_MS - C.gt)) : 0,
            barW: D.clashFill ? D.clashFill.style.width : '',
            title: (function () { var t = document.querySelector('#clashUi .clash-title'); return t ? String(t.textContent).replace(/\s+/g, ' ').trim() : ''; })(),
            hint: D.clashHint ? D.clashHint.textContent : '',
            last: C.lastClash ? JSON.parse(JSON.stringify(C.lastClash)) : null
          },
          clashSealOn: !!(D.clashSeal && D.clashSeal.classList.contains('on')),
          clashSealText: D.clashSeal ? String(D.clashSeal.textContent).replace(/\s+/g, ' ').trim() : '',
          clashTaps: C.clashTaps || 0,
          rush: C.run && C.run.rush ? JSON.parse(JSON.stringify(C.run.rush)) : null,
          spec: JSON.parse(JSON.stringify(BK.CLASH))
        },
        /* v11.1: 무깜빡임 포즈 스택 풀 스냅샷 — 전투 중 src 교체 0 · 레이어 .on 토글만 */
        v111: {
          version: '11.1',
          srcWrites: C.poolSrcWrites || 0, layerSwaps: C.poolLayerSwaps || 0,
          hero: C.heroPool ? {
            weapon: C.heroPool.weapon, idleFile: C.heroPool.idleFile, files: C.heroPool.files.slice(),
            layers: (function () {
              var out = [], ks = Object.keys(C.heroPool.layers), i, im, cs;
              for (i = 0; i < ks.length; i++) {
                im = C.heroPool.layers[ks[i]];
                if (!im) continue;
                cs = getComputedStyle(im);
                out.push({ file: ks[i], id: im.id || '', pose: im.dataset.pose || '', poseFile: im.getAttribute('data-pose-file') || '',
                  complete: !!im.complete, natW: im.naturalWidth || 0, opacity: +parseFloat(cs.opacity).toFixed(2), on: im.classList.contains('on'),
                  poolHidden: im.classList.contains('pool-hidden'), hflip: im.classList.contains('hflip'), axt: (im.style.getPropertyValue('--axt') || '').trim() });
              }
              return out;
            })(),
            activeFile: C.heroLayer ? (C.heroLayer.getAttribute('data-pose-file') || '') : '',
            activeIsIdle: C.heroLayer === D.heroImg
          } : null,
          enemy: C.enemyPool ? {
            enemyId: C.enemyPool.enemyId, idleKey: C.enemyPool.idleKey,
            layers: (function () {
              var out = [], ks = Object.keys(C.enemyPool.layers), i, im, cs;
              for (i = 0; i < ks.length; i++) {
                im = C.enemyPool.layers[ks[i]];
                if (!im) continue;
                cs = getComputedStyle(im);
                out.push({ key: ks[i], file: im.getAttribute('data-pose-file') || '', complete: !!im.complete, natW: im.naturalWidth || 0,
                  opacity: +parseFloat(cs.opacity).toFixed(2), on: im.classList.contains('on'), poolHidden: im.classList.contains('pool-hidden') });
              }
              return out;
            })(),
            activeKey: (function () { var ks = Object.keys(C.enemyPool.layers), i; for (i = 0; i < ks.length; i++) if (C.enemyPool.layers[ks[i]] === C.enemyLayer) return ks[i]; return ''; })()
          } : null,
          decodeCalls: C.poolDecodeCalls || 0, decodePending: C.poolDecodePending || 0,
          heroBuilds: C.poolHeroBuilds || 0, enemyBuilds: C.poolEnemyBuilds || 0,
          heroWrapWillChange: (function () { try { return getComputedStyle(D.heroWrap).willChange; } catch (e) { return ''; } })(),
          heroImgWillChange: (function () { try { return getComputedStyle(D.heroImg).willChange; } catch (e) { return ''; } })(),
          heroWrapTransition: (function () { try { return getComputedStyle(D.heroWrap).transition; } catch (e) { return ''; } })(),
          lightRimBlend: (function () { try { return D.lightRim ? getComputedStyle(D.lightRim).mixBlendMode : ''; } catch (e) { return ''; } })(),
          torchBlend: (function () { try { var t = document.querySelector('#arena .torch'); return t ? getComputedStyle(t).mixBlendMode : ''; } catch (e) { return ''; } })(),
          bgWillChange: (function () { try { return D.bg ? getComputedStyle(D.bg).willChange : ''; } catch (e) { return ''; } })(),
          stageColWillChange: (function () { try { return getComputedStyle(D.stageCol).willChange; } catch (e) { return ''; } })(),
          stageColIsolation: (function () { try { return getComputedStyle(D.stageCol).isolation; } catch (e) { return ''; } })(),
          fgWillChange: (function () { try { return D.fgFx ? getComputedStyle(D.fgFx).willChange : ''; } catch (e) { return ''; } })()
        },
        /* v10: 가드 파괴 강타 스냅샷 */
        crush: {
          on: !!(C.hit && !C.hit.resolved && C.hit.crush && (C.phase === 'telegraph' || C.phase === 'strike')),
          hitCrush: !!(C.hit && C.hit.crush), chipOn: D.telegraph.classList.contains('crush'),
          chipText: D.tgCrush ? D.tgCrush.textContent.replace(/\s+/g, ' ').trim() : '',
          chipRect: (function () { try { var r = D.tgCrush.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; } catch (e) { return null; } })(),
          heavyText: D.tgHeavy ? D.tgHeavy.textContent : '',
          breaks: C.crushBreaks || 0, escapes: C.crushEscapes || 0, last: C.lastCrush ? Object.assign({}, C.lastCrush) : null
        },
        /* v10.1: 발광 테두리 제거·인물 색온도 조화·접지 그림자·역할별 예고 화살표 스냅샷 */
        v101: {
          version: BK.V101 || '',
          toneVar: (D.arena.style.getPropertyValue('--tone') || '').trim(),
          toneFallback: (function () { try { return getComputedStyle(D.arena).getPropertyValue('--tone').trim(); } catch (e) { return ''; } })(),
          enemyFilter: (function () { try { return getComputedStyle(D.enemyImg).filter; } catch (e) { return ''; } })(),
          heroFilter: (function () { try { return getComputedStyle(D.heroImg).filter; } catch (e) { return ''; } })(),
          enemyAnimFilter: (function () { try { return getComputedStyle(D.enemyBody).filter; } catch (e) { return ''; } })(),
          heroWrapFilter: (function () { try { return getComputedStyle(D.heroWrap).filter; } catch (e) { return ''; } })(),
          enemyShadowBg: (function () { try { return getComputedStyle(D.enemyShadow || D.enemyWrap.querySelector('.enemy-shadow')).backgroundImage; } catch (e) { return ''; } })(),
          enemyShadowRect: (function () { try { var n = D.enemyShadow || D.enemyWrap.querySelector('.enemy-shadow'); var r = n.getBoundingClientRect(), pr = D.enemyWrap.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bottomGap: +(pr.bottom - r.bottom).toFixed(1), aspect: +(r.width / Math.max(1, r.height)).toFixed(2) }; } catch (e) { return null; } })(),
          heroGroundBg: (function () { try { return D.heroGround ? getComputedStyle(D.heroGround).backgroundImage : ''; } catch (e) { return ''; } })(),
          heroGroundRect: (function () { try { var n = D.heroGround; var r = n.getBoundingClientRect(), pr = D.heroWrap.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bottomGap: +(pr.bottom - r.bottom).toFixed(1), aspect: +(r.width / Math.max(1, r.height)).toFixed(2) }; } catch (e) { return null; } })(),
          lightRimOpacity: (function () { try { return D.lightRim ? +parseFloat(getComputedStyle(D.lightRim).opacity).toFixed(2) : 0; } catch (e) { return 0; } })(),
          lightRimBg: (function () { try { return D.lightRim ? getComputedStyle(D.lightRim).backgroundImage : ''; } catch (e) { return ''; } })(),
          arrow: (function () {
            try {
              var svg = D.tgArrow ? D.tgArrow.querySelector('svg') : null;
              if (!svg) return { present: false, role: D.telegraph.getAttribute('data-arrow-role') || '', clsRole: '', svgRole: '', parts: {}, fills: [], strokes: [], widths: [], gradient: [] };
              var pick = function (sel) { return Array.prototype.slice.call(svg.querySelectorAll(sel)); };
              var partInfo = function (name) {
                var ns = pick('[data-part="' + name + '"]');
                return ns.map(function (n) { return { tag: n.tagName.toLowerCase(), fill: n.getAttribute('fill') || '', stroke: n.getAttribute('stroke') || '', sw: n.getAttribute('stroke-width') || '', computedFill: getComputedStyle(n).fill, computedStroke: getComputedStyle(n).stroke }; });
              };
              var grads = pick('linearGradient stop').map(function (n) { return { offset: n.getAttribute('offset'), color: n.getAttribute('stop-color') }; });
              var r = D.tgArrow.getBoundingClientRect();
              return {
                present: true, role: D.telegraph.getAttribute('data-arrow-role') || '', clsRole: D.telegraph.className, svgRole: svg.getAttribute('data-role') || '',
                parts: { outer: partInfo('outer'), key: partInfo('key'), body: partInfo('body'), sheen: partInfo('sheen') },
                fills: pick('[data-part="body"]').map(function (n) { return n.getAttribute('fill') || ''; }),
                outerW: pick('[data-part="outer"]').map(function (n) { return +(n.getAttribute('stroke-width') || 0); }),
                keyW: pick('[data-part="key"]').map(function (n) { return +(n.getAttribute('stroke-width') || 0); }),
                keyFill: pick('[data-part="key"]').map(function (n) { return n.getAttribute('fill') || ''; }),
                outerFill: pick('[data-part="outer"]').map(function (n) { return n.getAttribute('fill') || ''; }),
                gradient: grads, w: +r.width.toFixed(1), h: +r.height.toFixed(1), viewBox: svg.getAttribute('viewBox') || ''
              };
            } catch (e) { return { present: false, err: String(e) }; }
          })()
        },
        /* v10.2: 사극 붓·칼날 예고 화살표 · 적 체격 비례 정규화 · 주인공 6종 모션 잔류(hold) 스냅샷 */
        v102: {
          version: BK.V102 || '',
          arrow: (function () {
            try {
              var svg = D.tgArrow ? D.tgArrow.querySelector('svg') : null;
              if (!svg) return { present: false, role: D.telegraph.getAttribute('data-arrow-role') || '', parts: {}, fills: [], keyW: [], outerW: [], keyStroke: [], gradients: [] };
              var pick = function (sel) { return Array.prototype.slice.call(svg.querySelectorAll(sel)); };
              var partInfo = function (name) {
                return pick('[data-part="' + name + '"]').map(function (n) {
                  return { tag: n.tagName.toLowerCase(), d: (n.getAttribute('d') || '').slice(0, 24), fill: n.getAttribute('fill') || '', stroke: n.getAttribute('stroke') || '',
                    sw: n.getAttribute('stroke-width') || '', opacity: n.getAttribute('opacity') || '', computedFill: getComputedStyle(n).fill, computedStroke: getComputedStyle(n).stroke };
                });
              };
              var grads = pick('linearGradient').map(function (g) {
                return { id: g.getAttribute('id') || '', units: g.getAttribute('gradientUnits') || 'objectBoundingBox',
                  stops: Array.prototype.map.call(g.querySelectorAll('stop'), function (n) { return [n.getAttribute('offset'), n.getAttribute('stop-color'), n.getAttribute('stop-opacity')]; }) };
              });
              var rotateG = svg.querySelector('g[transform^="rotate"]');
              var halves = pick('g[data-half]').map(function (n) { return n.getAttribute('data-half') + ':' + (n.getAttribute('transform') || ''); });
              var r = D.tgArrow.getBoundingClientRect();
              return {
                present: true, role: D.telegraph.getAttribute('data-arrow-role') || '', svgRole: svg.getAttribute('data-role') || '', arrowV: svg.getAttribute('data-arrow-v') || '',
                clsRole: D.telegraph.className, rotate: rotateG ? rotateG.getAttribute('transform') : '', halves: halves,
                parts: { outer: partInfo('outer'), key: partInfo('key'), body: partInfo('body'), core: partInfo('core'), sheen: partInfo('sheen'), ridge: partInfo('ridge'), ink: partInfo('ink'), crack: partInfo('crack'), knot: partInfo('knot') },
                fills: pick('[data-part="body"]').map(function (n) { return n.getAttribute('fill') || ''; }),
                outerW: pick('[data-part="outer"]').map(function (n) { return +(n.getAttribute('stroke-width') || 0); }),
                keyW: pick('[data-part="key"]').map(function (n) { return +(n.getAttribute('stroke-width') || 0); }),
                keyStroke: pick('[data-part="key"]').map(function (n) { return n.getAttribute('stroke') || ''; }),
                gradients: grads, w: +r.width.toFixed(1), h: +r.height.toFixed(1), viewBox: svg.getAttribute('viewBox') || '',
                overflow: getComputedStyle(svg).overflow, filter: getComputedStyle(svg).filter
              };
            } catch (e) { return { present: false, err: String(e) }; }
          })(),
          enemySize: (function () {
            try {
              var ew = D.enemyWrap.getBoundingClientRect(), hw = D.heroWrap.getBoundingClientRect();
              var sh = (D.enemyShadow || D.enemyWrap.querySelector('.enemy-shadow'));
              var sr = sh ? sh.getBoundingClientRect() : null;
              var hg = D.heroGround ? D.heroGround.getBoundingClientRect() : null;
              return {
                id: C.enemy ? C.enemy.id : '', kind: C.enemySize ? C.enemySize.kind : '', target: C.enemySize ? C.enemySize.ratio : 0,
                scale: C.enemySize ? C.enemySize.scale : 0, frac: C.enemySize ? C.enemySize.frac : 0, heroFrac: BK.HERO_BBOX_FRAC,
                esizeVar: (D.enemyWrap.style.getPropertyValue('--esize') || '').trim(),
                wrapH: +ew.height.toFixed(1), wrapW: +ew.width.toFixed(1), wrapBottom: +ew.bottom.toFixed(1), wrapCx: +(ew.left + ew.width / 2).toFixed(1), wrapTop: +ew.top.toFixed(1),
                heroH: +hw.height.toFixed(1), heroW: +hw.width.toFixed(1), heroBottom: +hw.bottom.toFixed(1), heroCx: +(hw.left + hw.width / 2).toFixed(1),
                shadow: sr ? { l: +sr.left.toFixed(1), t: +sr.top.toFixed(1), r: +sr.right.toFixed(1), b: +sr.bottom.toFixed(1), w: +sr.width.toFixed(1), h: +sr.height.toFixed(1), cx: +(sr.left + sr.width / 2).toFixed(1), bottomGap: +(ew.bottom - sr.bottom).toFixed(1) } : null,
                heroGround: hg ? { w: +hg.width.toFixed(1), bottomGap: +(hw.bottom - hg.bottom).toFixed(1) } : null
              };
            } catch (e) { return null; }
          })(),
          hold: C.heroHold ? { seq: C.heroHold.seq, kind: C.heroHold.kind, pose: C.heroHold.pose, ms: C.heroHold.ms, at: C.heroHold.at, expires: C.heroHold.expires, remain: Math.max(0, Math.round(C.heroHold.expires - C.gt)), dir: C.heroHold.dir, flip: !!C.heroHold.flip } : null,
          lastHold: C.lastHeroHold ? Object.assign({}, C.lastHeroHold) : null,
          lastCanceled: C.lastCanceled ? Object.assign({}, C.lastCanceled) : null,
          holdCount: C.heroHoldCount || 0,
          holdSpec: JSON.parse(JSON.stringify(BK.HERO_HOLD)),
          holdRange: JSON.parse(JSON.stringify(BK.HERO_HOLD_RANGE)),
          heroTransient: C.heroTransient || '', blocking: !!C.blocking,
          enemySizeSpec: { heroFrac: BK.HERO_BBOX_FRAC, count: Object.keys(BK.ENEMY_SIZE).length, range: JSON.parse(JSON.stringify(BK.ENEMY_SIZE_RANGE)) }
        },
        /* v10: 2.5D 3층 패럴랙스 · 동적 림라이트 · 암전 공간 베기 스냅샷 */
        v10: {
          light: C.lightApplied ? Object.assign({}, C.lightApplied) : null,
          arenaLight: D.arena.getAttribute('data-light') || '',
          rimVar: (D.arena.style.getPropertyValue('--rim') || '').trim(),
          rim2Var: (D.arena.style.getPropertyValue('--rim2') || '').trim(),
          shadowVar: (D.arena.style.getPropertyValue('--shadow-c') || '').trim(),
          rimStrength: (D.arena.style.getPropertyValue('--rim-strength') || '').trim(),
          enemyFilter: (function () { try { return getComputedStyle(D.enemyImg).filter; } catch (e) { return ''; } })(),
          heroFilter: (function () { try { return getComputedStyle(D.heroImg).filter; } catch (e) { return ''; } })(),
          enemyShadowBg: (function () { try { return getComputedStyle(D.enemyShadow || D.enemyWrap.querySelector('.enemy-shadow')).backgroundImage; } catch (e) { return ''; } })(),
          heroGroundBg: (function () { try { return D.heroGround ? getComputedStyle(D.heroGround).backgroundImage : ''; } catch (e) { return ''; } })(),
          lightRimDir: D.lightRim ? (D.lightRim.getAttribute('data-dir') || '') : '',
          toneVar: (D.arena.style.getPropertyValue('--tone') || '').trim(),
          par: {
            x: +(C.par.x || 0), y: +(C.par.y || 0), counts: C.par.counts || 0, last: C.par.last ? Object.assign({}, C.par.last) : null,
            reduced: !!C.par.reduced, fgCount: (C.par.fg || []).length, fgChapter: C.par.chapter || 0, drawCount: C.par.drawCount || 0,
            varX: (D.arena.style.getPropertyValue('--par-x') || '').trim(), varY: (D.arena.style.getPropertyValue('--par-y') || '').trim(),
            bgTranslate: (function () { try { return getComputedStyle(D.bg).translate; } catch (e) { return ''; } })(),
            stageTranslate: (function () { try { return getComputedStyle(D.stageCol).translate; } catch (e) { return ''; } })(),
            fgTranslate: (function () { try { return D.fgFx ? getComputedStyle(D.fgFx).translate : ''; } catch (e) { return ''; } })(),
            layers: BK.parallaxSpec(C.chapter).layers
          },
          spaceCut: {
            active: !!(C.spaceCut || D.arena.classList.contains('space-cut')), count: C.spaceCutCount || 0,
            last: C.lastSpaceCut ? Object.assign({}, C.lastSpaceCut) : null,
            cls: D.arena.classList.contains('space-cut'),
            fxOn: !!(D.spacefxEl && D.spacefxEl.classList.contains('on')),
            tone: D.spacefxEl ? (D.spacefxEl.getAttribute('data-tone') || '') : '',
            dimOpacity: (function () { try { return D.spaceDim ? +parseFloat(getComputedStyle(D.spaceDim).opacity).toFixed(3) : 0; } catch (e) { return 0; } })(),
            alphaVar: (D.arena.style.getPropertyValue('--space-alpha') || '').trim(),
            trailArcs: C.trails.filter(function (t) { return t.type === 'arc'; }).length
          }
        },
        pattern: C.pattern ? { id: C.pattern.id, name: C.pattern.name, weapon: C.pattern.weapon, phase: C.pattern.phase } : null,
        blocking: C.blocking,
        holdQuad: C.holdQuad || '',
        chain: C.run ? (C.run.parryChain || 0) : 0,
        /* v4.2: 마우스 드래그 인식 상태 스냅샷 */
        pointer: C.pointer ? { id: C.pointer.id, type: C.pointer.pointerType, minLen: C.pointer.minLen, fired: !!C.pointer.fired, blocking: !!C.pointer.blocking, quad: C.pointer.quad } : null,
        swipeBuf: C.swipeBuf ? { dir: C.swipeBuf.dir, age: Math.round(C.gt - C.swipeBuf.t) } : null,
        reason: C.lastReason ? { text: C.lastReason.text, at: C.lastReason.at } : null,
        dragTrail: C.dragTrail ? { active: !!C.dragTrail.active, x0: Math.round(C.dragTrail.x0), y0: Math.round(C.dragTrail.y0), x1: Math.round(C.dragTrail.x1), y1: Math.round(C.dragTrail.y1), minLen: C.dragTrail.minLen } : null,
        swipeMin: { mouse: BK.SWIPE_MIN_MOUSE, touch: BK.SWIPE_MIN_TOUCH, leadMs: BK.SWIPE_LEAD_MS, arc: BK.PARRY_ARC },
        /* v5: 장착 명검 · 비기 활성 · 마지막 베기/비기 · 흑선일섬 방어 무시 창 */
        weapon: C.mods ? {
          id: C.mods.weapon, name: C.mods.weaponName, slashCd: C.mods.slashCd, comboCapBonus: C.mods.comboCapBonus,
          counterHits: C.mods.counterHits, counterMult: C.mods.counterMult, parryStaggerMs: C.mods.parryStaggerMs, chainDamageMult: C.mods.chainDamageMult,
          unique: (BK.BLADE_BY_ID[C.mods.weapon] && BK.BLADE_BY_ID[C.mods.weapon].unique) ? BK.BLADE_BY_ID[C.mods.weapon].unique.name : ''
        } : null,
        synergies: C.mods ? (C.mods.synergies || []).slice() : [],
        counterCritNow: C.mods ? BK.counterCritOf(C.mods) : BK.COUNTER_CRIT,
        counterGrace: { on: !!(C.counterCrit && C.counterGraceUntil > 0 && C.gt <= C.counterGraceUntil), ms: C.counterGraceUntil > 0 ? Math.max(0, Math.round(C.counterGraceUntil - C.gt)) : 0, total: C.mods ? (C.mods.synIgnoreRecoveryMs || 0) : 0 },
        lastSlash: C.lastSlash ? Object.assign({}, C.lastSlash) : null,
        lastSynergy: C.lastSynergy ? Object.assign({}, C.lastSynergy) : null,
        counter: { on: C.phase === 'counter', crit: !!C.counterCrit, remain: C.phase === 'counter' ? Math.max(0, Math.round(C.counterUntil - C.gt)) : 0 },
        guide: {
          show: D.quadGuide.classList.contains('show'), heavy: D.quadGuide.classList.contains('heavy'),
          on: BK.QUADS.filter(function (q) { return QUAD_EL[q] && QUAD_EL[q].classList.contains('on'); }),
          hold: BK.QUADS.filter(function (q) { return QUAD_EL[q] && QUAD_EL[q].classList.contains('hold'); }),
          press: BK.QUADS.filter(function (q) { return QUAD_EL[q] && QUAD_EL[q].classList.contains('press'); })
        },
        lastOutcome: C.lastOutcome ? { outcome: C.lastOutcome.outcome, damage: C.lastOutcome.damage, guardLoss: C.lastOutcome.guardLoss, qiGain: C.lastOutcome.qiGain, qiLoss: C.lastOutcome.qiLoss || 0, crush: !!C.lastOutcome.crush, text: C.lastOutcome.text, chain: C.lastOutcome.chain, chainMult: C.lastOutcome.chainMult, chainStaggerMs: C.lastOutcome.chainStaggerMs, counter: C.lastOutcome.counter, counterMs: C.lastOutcome.counterMs || 0, staggerMs: C.lastOutcome.staggerMs, playerStunMs: C.lastOutcome.playerStunMs || 0, postureGain: C.lastOutcome.postureGain || 0, hitstop: C.lastOutcome.hitstop || 0, syn: C.lastOutcome.syn || null, guardShield: !!C.lastOutcome.guardShield, heal: C.lastOutcome.heal || 0, lastStandHeal: C.lastOutcome.lastStandHeal || 0 } : null,
        /* v11.4: 특성 30종 재구성·확장 스냅샷 — 연환 일섬 예약 · 호신 사용 횟수 · 회생 사용 · 반격 창 베기 간격 */
        v114: {
          version: BK.V114 || '', perkCount: BK.PERKS.length, synergyCount: BK.SYNERGIES.length,
          echoSlashes: C.run ? (C.run.echoSlashes || 0) : 0, guardShieldUsed: C.run ? (C.run.guardShieldUsed || 0) : 0,
          lastStandUsed: !!(C.run && C.run.lastStandUsed),
          staggerDur: C.phase === 'stagger' ? C.staggerDur : 0, staggerRemain: C.phase === 'stagger' ? Math.max(0, Math.round(C.staggerUntil - C.gt)) : 0,
          clashStartGauge: C.lastClash && C.lastClash.startGauge != null ? C.lastClash.startGauge : null,
          slashCdNow: C.mods ? BK.slashCdFor(C.mods, C.phase) : BK.SLASH_CD,
          clashStart: C.clash ? C.clash.start : null, mods: C.mods ? { hissatsuEchoCount: C.mods.hissatsuEchoCount, hissatsuEchoMult: C.mods.hissatsuEchoMult, quadBonus: C.mods.quadBonus, counterStaggerMs: C.mods.counterStaggerMs, clashStartBonus: C.mods.clashStartBonus, clashStaggerBonus: C.mods.clashStaggerBonus, clashQiBonus: C.mods.clashQiBonus, guardShieldCost: C.mods.guardShieldCost, guardShieldUses: C.mods.guardShieldUses, counterSlashCdMult: C.mods.counterSlashCdMult, lastStandHeal: C.mods.lastStandHeal, geomgiMult: C.mods.geomgiMult, synQuadMult: C.mods.synQuadMult } : null
        },
        /* v11.5: 사운드·잔심 미세 튜닝 스냅샷 — 대치 컷 큐 · 力鬪 성공 폭발 · 처형 잔심/공간 베기 */
        v115: {
          version: BK.V115 || '',
          duelCue: C.duelCue ? Object.assign({}, C.duelCue) : null, duelDrawAt: C.duelDrawAt || 0, duelShakeAt: C.duelShakeAt || 0, duelDrawPlayed: !!C.duelDrawPlayed,
          clashFx: C.lastClashFx ? Object.assign({}, C.lastClashFx) : null,
          sparkCount: C.parts.length, ringCount: C.trails.length,
          execHold: BK.heroHoldMs('execution', currentWeaponId()), holdNow: C.heroHold ? Object.assign({}, C.heroHold) : null,
          spaceCut: C.lastSpaceCut ? Object.assign({}, C.lastSpaceCut) : null, spaceCutOn: !!C.spaceCut, spaceCutCount: C.spaceCutCount || 0,
          clashStartCap: BK.CLASH.MAX_START, clashWinSparks: BK.CLASH.WIN_SPARKS, clashWinBoost: BK.CLASH.WIN_BOOST
        },
        /* v12: 제7·8장 · 최종 보스 3페이즈 · 엔딩 스냅샷 */
        v12: {
          version: BK.V12 || '',
          enemyPhase: C.enemy ? (C.enemy.phase || 1) : 0,
          maxPhase: (C.enemy && C.enemy.def) ? (C.enemy.def.phase3 ? 3 : (C.enemy.def.phase2 ? 2 : 1)) : 1,
          finalBoss: !!(C.enemy && C.enemy.def && C.enemy.def.finalBoss),
          clashPhase: C.clashPhase || 0,
          clashCount: C.clashCount || 0,
          hint: D.battleHint ? String(D.battleHint.textContent || '').replace(/\s+/g, ' ').trim() : '',
          arenaCh7: D.arena.classList.contains('ch-pyeongan'), arenaCh8: D.arena.classList.contains('ch-hamgyeong'),
          lightId: C.light ? C.light.id : '', ambientMode: C.ambient ? C.ambient.mode : ''
        },
        /* v12.5: 눈보라 안전 구역 · 3페이즈 판정 하한 · 화력 리포트 스냅샷 */
        v125: {
          version: BK.V125 || '',
          phase3Floor: Object.assign({}, BK.PHASE3_FLOOR),
          phase3Windups: (function () {
            if (!C.enemy || !C.enemy.def || !C.enemy.def.phase3) return null;
            var pp = BK.patternPoolForPhase(C.enemy.def, 3), out = {};
            pp.pool.forEach(function (p) {
              var isRush = BK.isRushPattern(p);
              out[p.id] = p.hits.map(function (h, hi) { return BK.phaseWindup(h.windup, pp.scale, 3, h, hi > 0 ? (h.gap || 150) : null, isRush); });
            });
            return out;
          })(),
          snow: {
            fgSnow: C.par && C.par.fg ? C.par.fg.filter(function (p) { return p.kind === 'snow'; }).length : 0,
            fgMote: C.par && C.par.fg ? C.par.fg.filter(function (p) { return p.kind === 'mote'; }).length : 0,
            ambSnow: C.ambient && C.ambient.snow ? C.ambient.snow.length : 0,
            zones: C.fgSafe ? C.fgSafe.zones.length : 0,
            zoneRects: C.fgSafe ? C.fgSafe.zones.map(function (z) { return { src: z.src, x: z.x, y: z.y, w: z.w, h: z.h }; }) : [],
            floor: BK.FG_SAFE.FLOOR, ambFloor: BK.FG_SAFE.AMB_FLOOR,
            fgDimNow: C.par ? (C.par.snowDimNow || 0) : 0, fgMaxAlphaNow: C.par ? (C.par.snowDimMaxAlpha || 0) : 0, fgPeakAlpha: C.par ? (C.par.snowDimPeakAlpha || 0) : 0,
            ambDimNow: C.ambient ? (C.ambient.zoneDim || 0) : 0, ambMaxAlphaNow: C.ambient ? (C.ambient.zoneMaxAlpha || 0) : 0, ambPeakAlpha: C.ambient ? (C.ambient.zonePeakAlpha || 0) : 0,
            parallax: C.par ? { x: C.par.x || 0, y: C.par.y || 0 } : null
          },
          fp: C.run && C.run.fp ? JSON.parse(JSON.stringify(C.run.fp)) : null,
          clashStaggerOn: C.clashStaggerUntil > C.gt,
          clashStaggerRemain: Math.max(0, Math.round(C.clashStaggerUntil - C.gt))
        },
        /* v6.2: 2.5D 모션 물리 · 살아 있는 배경 · 납도 컷 */
        v62: {
          breath: {
            hero: BK.breathSpec('hero'), enemy: BK.breathSpec('enemy'),
            models: (function () {
              try {
                var hi = getComputedStyle(D.heroImg);
                var eb = D.enemyBody.querySelector('.enemy-breath') || D.enemyBody;
                var es = getComputedStyle(eb);
                return { heroAnim: hi.animationName, heroDur: hi.animationDuration, heroDelay: hi.animationDelay, enemyAnim: es.animationName, enemyDur: es.animationDuration, enemyDelay: es.animationDelay };
              } catch (e) { return null; }
            })()
          },
          smear: { count: C.smearCount || 0, lastAt: C.smearLastAt, active: C.trails.filter(function (t) { return t.smear; }).length },
          zoom: (function () {
            var now = (window.performance && performance.now) ? performance.now() : Date.now();
            var cur = 1, punch = 0;
            if (C.zoom) { punch = BK.zoomPunchAt(C.zoom.amount, now - C.zoom.start, C.zoom.dur); cur = +(1 + punch).toFixed(4); }
            return { count: C.zoomCount || 0, scale: cur, punch: +punch.toFixed(4), active: !!C.zoom, last: C.lastZoom ? Object.assign({}, C.lastZoom) : null, max: BK.ZOOM.MAX };
          })(),
          focus: { count: C.focusCount || 0, lastAt: C.focusLastAt, active: C.trails.filter(function (t) { return t.focus; }).length },
          follow: { on: !!(C.followTimer && (C.phase === 'idle' || C.phase === 'gap')) },
          ambient: (function () {
            var am = C.ambient; if (!am) return null;
            return {
              chapter: am.chapter, mode: am.mode, label: am.spec.label, reduced: am.reduced, bw: Math.round(C.bw), bh: Math.round(C.bh),
              glow: am.glowPt ? { x: am.glowPt.x, y: am.glowPt.y } : null,
              counts: { rain: am.rain.length, ripples: am.ripples.length, smoke: am.smoke.length, embers: am.embers.length, dust: am.dust.length, bokeh: am.bokeh.length, leaves: am.leaves.length, wind: am.wind.length, mist: (am.mist || []).length, glints: (am.glints || []).length, spray: (am.spray || []).length, snow: (am.snow || []).length },
              draws: am.draws, lastDrawAt: am.lastDrawAt
            };
          })(),
          sheath: (function () {
            var s = C.sheath;
            var dom = !!(D.sheathCut && D.sheathCut.classList.contains('on'));
            var step = D.sheathCut ? (D.sheathCut.dataset.step || '') : '';
            if (!s) return { active: false, step: step, phaseStep: '', dom: dom, dur: BK.SHEATH.DUR_MS, remain: 0, skipped: false, count: C.sheathCount || 0, seal: BK.SHEATH.SEAL, kr: BK.SHEATH.KR };
            return {
              active: !!s.active, step: step, phaseStep: s.step, dom: dom, dur: s.dur,
              remain: s.active ? Math.max(0, Math.round(s.dur - (C.gt - s.t0))) : 0,
              skipped: !!s.skipped, count: C.sheathCount || 0, endedAt: s.endedAt || 0, seal: BK.SHEATH.SEAL, kr: BK.SHEATH.KR
            };
          })()
        },
        /* v8: 무기별 포즈·모션·SFX·일러스트 스냅샷 */
        v8: {
          weapon: currentWeaponId(), motionId: currentMotion().id, motionCls: currentMotion().cls, motion: JSON.parse(JSON.stringify(currentMotion())),
          heroMotionClass: D.heroWrap.className,
          heroAnim: (function () { try { return getComputedStyle(D.heroWrap).animationName; } catch (e) { return ''; } })(),
          heroAnimDur: (function () { try { return getComputedStyle(D.heroWrap).animationDuration; } catch (e) { return ''; } })(),
          lastWeaponFx: C.lastWeaponFx ? Object.assign({}, C.lastWeaponFx) : null,
          weaponFxCount: C.weaponFxCount || 0, doubleTrailCount: C.doubleTrailCount || 0, windArcCount: C.windArcCount || 0,
          lastHitstopMs: C.lastHitstopMs || 0, hitstopCount: C.hitstopCount || 0,
          sfx: (BK.WEAPON_SFX && BK.WEAPON_SFX[currentWeaponId()]) ? JSON.parse(JSON.stringify(BK.WEAPON_SFX[currentWeaponId()])) : null,
          art: (BK.WEAPON_ART ? Object.keys(BK.WEAPON_ART).map(function (k) { var f = BK.weaponArtFile(k); return { id: k, file: f, bundled: !!(window.BK_SPRITE_DATA && window.BK_SPRITE_DATA[f]) }; }) : [])
        },
        /* v13.1: 자세·상성 시스템 삭제 — 버튼·안내·배지·키 바인딩 모두 없음 확인용 */
        v13: {
          removed: !BK.STANCE_BY_ID && !BK.stanceEffects && !BK.WEAPON_CLASSES && !D.stanceBar && !D.stanceTip && !D.enemyCls,
          version: BK.V13 || '',
          /* v13.1: HUD 재배치 · 일섬 버튼 기 게이지 */
          v131: {
            version: BK.V131 || '',
            enemyCard: D.enemyCard ? (function () { var r = D.enemyCard.getBoundingClientRect(), er = D.enemyWrap.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), gapToHead: +(er.top - r.bottom).toFixed(1), cx: +((r.left + r.right) / 2).toFixed(1), enemyCx: +((er.left + er.right) / 2).toFixed(1) }; })() : null,
            heroVitals: D.heroVitals ? (function () { var r = D.heroVitals.getBoundingClientRect(), hr = D.heroWrap.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), gapFromFeet: +(r.top - hr.bottom).toFixed(1), cx: +((r.left + r.right) / 2).toFixed(1), heroCx: +((hr.left + hr.right) / 2).toFixed(1) }; })() : null,
            hissatsu: D.btnHissatsu ? { qi: C.run ? C.run.qi : 0, pct: Math.round((C.run ? C.run.qi : 0)), fillH: D.hissatsuFill ? D.hissatsuFill.style.height : '', label: D.hissatsuLb ? D.hissatsuLb.textContent : '', ic: D.hissatsuIc ? D.hissatsuIc.textContent : '', ready: D.btnHissatsu.classList.contains('ready'), dim: D.btnHissatsu.classList.contains('dim'), aria: D.btnHissatsu.getAttribute('aria-label') || '', rect: (function () { var r = D.btnHissatsu.getBoundingClientRect(); return { l: +r.left.toFixed(1), t: +r.top.toFixed(1), r: +r.right.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() } : null,
            qiWrapExists: !!el('qiWrap'), markPipsExists: !!el('markPips'),
            /* v13.1: 자세 바·상성 배지·하단 도움말 없음 · 일시정지 SVG/모달 다이어트 */
            removedUI: {
              stanceBar: !!el('stanceBar'), stanceTip: !!el('stanceTip'), enemyCls: !!el('enemyCls'), battleGuide: !!el('battleGuide'),
              stanceApi: !!(BK.STANCES || BK.STANCE_REL || BK.stanceEffects || BK.WEAPON_CLASSES || BK.weaponClassOf)
            },
            pause: (function () {
              var b = el('btnPause'), svg = b && b.querySelector('svg'), ov = D.pauseOverlay;
              var rects = svg ? svg.querySelectorAll('rect') : [];
              var ovOpen = !!(ov && ov.classList.contains('on'));
              var h3 = ov ? ov.querySelector('h3') : null;
              var ps = ov ? ov.querySelectorAll('p, .pause-guide, .pm-guide, .pause-note') : [];
              var btns = ov ? ov.querySelectorAll('button') : [];
              var r = ov ? ov.getBoundingClientRect() : null, pr = h3 && btns.length ? { h: h3.getBoundingClientRect(), b: btns[0].getBoundingClientRect(), lb: btns[btns.length - 1].getBoundingClientRect() } : null;
              return {
                svg: !!svg, rects: rects.length, text: b ? b.textContent.trim() : '', svgStroke: svg ? getComputedStyle(svg).stroke : '',
                open: ovOpen, h3: h3 ? h3.textContent.trim() : '', pCount: ps.length, extraText: ov ? (function () { var t = ov.innerText.replace(/\s+/g, ' ').trim(); return t.replace('일시정지', '').replace(/수묵 필터 — 끔|수묵 필터 — 켬|설정 · 데이터 관리|계속하기|지역 선택으로/g, '').trim(); })() : '',
                buttons: btns.length, btnTexts: Array.prototype.map.call(btns, function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }),
                gapTitleBtn: pr ? +(pr.b.top - pr.h.bottom).toFixed(1) : null, groupH: pr ? +(pr.lb.bottom - pr.h.top).toFixed(1) : null, ovH: r ? +r.height.toFixed(1) : null,
                centerDelta: pr && r ? +(((pr.h.top + pr.lb.bottom) / 2) - (r.top + r.height / 2)).toFixed(1) : null
              };
            })(),
            enemyCardText: D.enemyCard ? D.enemyCard.innerText.replace(/\s+/g, ' ').trim() : ''
          }
        },
        /* v13.2: 순수 균형 게이지 처형 · 경직 창 반격 횟수 제한 스냅샷 */
        v132: {
          version: BK.V132 || '',
          posture: C.enemy ? { left: BK.postureLeft(C.enemy), hits: BK.postureBreakHits(C.enemy), unit: BK.postureUnit(C.enemy), dodgeUnit: BK.postureDodgeUnit(C.enemy), broken: BK.postureFull(C.enemy), boss: !!C.enemy.boss } : null,
          postureEl: D.postureBar ? { now: D.postureBar.getAttribute('aria-valuenow'), label: D.postureBar.getAttribute('aria-label') || '', fillW: D.postureFill ? D.postureFill.style.width : '', hot: D.postureBar.classList.contains('hot'), valText: D.postureVal ? D.postureVal.textContent : '', brokenCls: !!(D.postureLb && D.postureLb.classList.contains('broken')) } : null,
          counter: { weapon: currentWeaponId(), hits: C.mods ? (C.mods.counterHits || 0) : 0, mult: C.mods ? (C.mods.counterMult || 1) : 1, used: C.staggerSlashN || 0, slashCd: C.mods ? BK.slashCdFor(C.mods, C.phase) : BK.SLASH_CD },
          execWindow: { windowMs: BK.POSTURE.WINDOW_MS, bonus: C.mods ? (C.mods.execWindowBonus || 0) : 0, dur: C.phase === 'execution' ? C.execDur : 0 },
          removed: { legacyEl: document.getElementById('mark' + 'Stack') === null, legacyApi: !(BK.MARK_MAX || BK.addMark || BK.marksFull || BK.loseMarkOnHit), legacyField: !!(C.enemy && C.enemy.marks != null) }
        },
        /* v14.0: 무장 전용 비급 스냅샷 · 처형 창 수직 슬롯 분리 상태 */
        v14: {
          version: BK.V14 || '',
          perkCount: BK.PERKS.length, weaponPerkIds: BK.weaponPerksOf(currentWeaponId()),
          weaponPerks: { hwBaldoMult: C.mods ? C.mods.hwBaldoMult : 1, hwJeongtaMult: C.mods ? C.mods.hwJeongtaMult : 1, hwBaldoQi: C.mods ? C.mods.hwBaldoQi : 0, hwJeongtaQi: C.mods ? C.mods.hwJeongtaQi : 0,
            ssIlsalQi: C.mods ? C.mods.ssIlsalQi : 0, ssPagangQi: C.mods ? C.mods.ssPagangQi : 0, ssPagangStaggerMs: C.mods ? C.mods.ssPagangStaggerMs : 0,
            sgHasteCut: C.mods ? C.mods.sgHasteCut : 0, sgStackPer: C.mods ? C.mods.sgStackPer : 0, sgStackCap: C.mods ? C.mods.sgStackCap : 0,
            jdChukgiQi: C.mods ? C.mods.jdChukgiQi : 0, jdChukgiRefund: C.mods ? C.mods.jdChukgiRefund : 0, jdIlseomStaggerMs: C.mods ? C.mods.jdIlseomStaggerMs : 0,
            grSlashMult: C.mods ? C.mods.grSlashMult : 1, grCheolgapBlockQi: C.mods ? C.mods.grCheolgapBlockQi : 0 },
          execSlots: (C.execSlots || []).length,
          execPanel: (function () { var q = execPanelSettledRect(); return q ? { l: +q.left.toFixed(1), t: +q.top.toFixed(1), r: +q.right.toFixed(1), b: +q.bottom.toFixed(1) } : null; })(),
          execPanelOn: execPanelOn()
        },
        trails: C.trails.length, parts: C.parts.length,
        /* v12.6.3: 첫 체험 튜토리얼 — 공격 기회·기(氣) 100% 스냅샷 */
        v1263: {
          version: BK.V1263 || '',
          opening: (C.phase === 'stagger' || C.phase === 'counter' || C.phase === 'execution') ? C.phase : '',
          openRemain: C.phase === 'stagger' ? Math.max(0, Math.round(C.staggerUntil - C.gt)) : (C.phase === 'counter' ? Math.max(0, Math.round(C.counterUntil - C.gt)) : (C.phase === 'execution' ? Math.max(0, Math.round(C.execUntil - C.gt)) : 0)),
          staggerDur: C.phase === 'stagger' ? C.staggerDur : 0, counterDur: C.phase === 'counter' ? C.counterDur : 0, execDur: C.phase === 'execution' ? C.execDur : 0,
          qi: C.run ? C.run.qi : 0, qiReady: !!(C.run && C.run.qi >= 100),
          hissatsuReady: !!(D.btnHissatsu && D.btnHissatsu.classList.contains('ready')),
          slashes: C.run && C.run.stats ? (C.run.stats.slashes || 0) : 0, executions: C.run && C.run.stats ? (C.run.stats.executions || 0) : 0, hissatsu: C.run && C.run.stats ? (C.run.stats.hissatsu || 0) : 0,
          bonusMs: (BK.TUT && BK.TUT.OPEN_BONUS_MS) || 0
        },
        /* v12.6.2: 첫 체험 튜토리얼 — 체험 예고 슬로우·여유 스냅샷 */
        v1262: {
          version: BK.V1262 || '', slow: !!C.tutSlow, timeScale: (C.tutSlow && BK.TUT) ? BK.TUT.SLOW : 1,
          trial: (C.hit && C.hit.tut != null) ? C.hit.tut : -1,
          hitGrace: (C.hit && C.hit.tut != null) ? C.hit.grace : 0,
          hitHeavy: !!(C.hit && C.hit.tut != null && (C.hit.heavy || C.hit.crush)),
          baseGrace: BK.GRACE_MS, graceBonus: BK.TUT ? BK.TUT.GRACE_BONUS_MS : 0
        },
        /* v12.7: 고정 패턴 8단계 수련전 — 단계 진행 스냅샷 */
        v127: {
          version: BK.V127 || '',
          practice: C.pr ? {
            on: !!C.pr.on, step: C.pr.step, key: (BK.PRACTICE.STEPS[C.pr.step - 1] || {}).key || '',
            passed: !!C.pr.passed, awaiting: C.pr.awaiting || '', slashOk: !!C.pr.slashOk, slashCount: C.pr.slashCount || 0, retry: C.pr.retry || 0,
            slow: !!C.tutSlow, timeScale: C.tutSlow ? BK.PRACTICE.SLOW : 1,
            hitPr: !!(C.hit && C.hit.pr), hitGrace: (C.hit && C.hit.pr) ? C.hit.grace : 0,
            startedAt: C.pr.startedAt || 0
          } : null,
          steps: BK.PRACTICE.COUNT, execBonusMs: BK.PRACTICE.EXEC_BONUS_MS, staggerMs: BK.PRACTICE.STAGGER_MS, slashNeed: BK.PRACTICE.SLASH_NEED
        }
      };
    },
    /* 테스트 훅: 다음 공격 패턴을 지정 (id 또는 name) */
    debugForcePattern: function (idOrName) { C.forcedPattern = idOrName; },
    /* v12.6.2: 건너뛰기 직후 체험 예고 슬로우 즉시 해제 */
    tutRelease: function () { C.tutSlow = false; },
    debugSetQi: function (v) { if (C.run) { C.run.qi = clamp(v, 0, 100); updateHud(); } },
    debugCounterPause: function (v) { C.counterPaused = !!v; },
    /* v3.1 테스트 훅: 전투 중 즉시 승리 처리 (랜덤 특성 드로우 E2E용) */
    debugWin: function () {
      if (!C.active || C.phase === 'won' || C.phase === 'lost') return false;
      victory(); return true;
    },
    /* v4 테스트 훅: 보스 대치 컷 재생 · 균형 게이지 지정 */
    debugDuelCut: function () {
      if (!C.active || !C.enemy || !BK.duelCutFor(C.enemy.id) || C.phase === 'won' || C.phase === 'lost') return false;
      hideTelegraph(); D.stagInd.classList.remove('on'); D.counterInd.classList.remove('on');
      startDuelCut(); return true;
    },
    /* v13.1 테스트 훅: 즉시 패배 처리 (결과 화면 검증용) */
    debugLose: function () { if (!C.active || C.phase === 'won' || C.phase === 'lost') return false; if (C.run) C.run.hp = 0; defeat(); return true; },
    debugSetPosture: function (v) {
      if (!C.enemy) return false;
      C.enemy.posture = clamp(Number(v) || 0, 0, BK.POSTURE.MAX);
      C.postureAt = C.gt; updateHud(); return true;
    },
    /* v6 테스트 훅: 적 체력 지정 (보스 2페이즈 격노 검수용) */
    debugSetEnemyHp: function (v) {
      if (!C.enemy) return null;
      C.enemy.hp = clamp(Math.round(Number(v) || 0), 1, C.enemy.maxHp);
      /* v12: 3페이즈 보스는 첫 力鬪 기준선(PHASE2_AT_3 67%) — 그 위로 올리면 1페이즈로 되돌린다 */
      if (C.enemy.def && C.enemy.def.phase2) {
        var th = C.enemy.def.phase3 ? BK.PHASE2_AT_3 : BK.PHASE2_AT;
        if (C.enemy.hp / C.enemy.maxHp > th) C.enemy.phase = 1;
      }
      updateHud(); return C.enemy.hp;
    },
    /* v9 테스트 훅: 주인공 체력 지정 (연속 맹공 검수 중 전사 방지) */
    debugSetHp: function (v) {
      if (!C.run) return null;
      C.run.hp = clamp(Math.round(Number(v) || 0), 1, C.run.maxHp);
      updateHud(); return C.run.hp;
    },
    /* v11.4 테스트 훅: 가드 수치 지정 (호신(護身) 검수용) */
    debugSetGuard: function (v) {
      if (!C.run) return null;
      C.run.guard = clamp(Math.round(Number(v) || 0), 0, C.mods.guardMax);
      C.lastGuardHit = C.gt;
      updateHud(); return C.run.guard;
    },
    /* v7 테스트 훅: 다음 기습 반격 패턴을 지정 (id 또는 name) — 등패 방어 검수용 */
    debugForceRiposte: function (id) { C.forcedRiposteId = id || null; return true; },
    /* v12.5: 눈보라 안전 구역 실시간 계측 — 지금 전경 눈송이/티끌의 위치와 적용 배율(1=원래 밝기, 0.10=구역 안) */
    debugSnowProbe: function () {
      var zones = (C.fgSafe && C.fgSafe.zones) || [];
      var out = { zones: zones.length, inZone: 0, maxAlpha: 0, minFactor: 1, inside: [], fg: [] };
      if (!C.par || !C.par.fg) return out;
      var ox = (C.par.x || 0) * BK.FG_SAFE.PAR_FG, oy = (C.par.y || 0) * BK.FG_SAFE.PAR_FG;
      C.par.fg.forEach(function (p) {
        if (p.kind !== 'snow' && p.kind !== 'mote') return;
        var sf = zones.length ? BK.safeZoneFactor(p.x + ox, p.y + oy, zones, BK.FG_SAFE.FLOOR, BK.FG_SAFE.MARGIN) : 1;
        if (sf < 0.999) {
          out.inZone++;
          if (sf < out.minFactor) out.minFactor = sf;
          if (p.kind === 'snow') { out.maxAlpha = Math.max(out.maxAlpha, p.a * sf); out.inside.push({ x: Math.round(p.x + ox), y: Math.round(p.y + oy), a: +(p.a * sf).toFixed(3), sf: +sf.toFixed(2) }); }
        }
        out.fg.push({ kind: p.kind, x: Math.round(p.x + ox), y: Math.round(p.y + oy), sf: +sf.toFixed(2) });
      });
      out.maxAlpha = +out.maxAlpha.toFixed(3);
      return out;
    }
  };
  window.Combat = Combat;

  /* ---------------------------------------------------------------------
     이벤트 연결 (한 번만)
     --------------------------------------------------------------------- */
  var arena = D.battle;
  /* v4.2: pointerdown는 전투 화면에, move/up/cancel은 window에 — setPointerCapture가 실패하거나 커서가 화면·창 밖으로
     벗어나도 드래그가 끊기지 않는 이중 안전망. 같은 이벤트가 두 번 와도 C.pointer 가드로 무시된다. */
  arena.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerCancel);
  window.addEventListener('blur', function () { if (C.pointer) cancelPointer(); });
  /* v4.2: 캐릭터·배경 이미지의 브라우저 기본 드래그·텍스트 선택 차단 — pointermove/pointerup이 끊기지 않도록 */
  arena.addEventListener('dragstart', function (e) { e.preventDefault(); });
  arena.addEventListener('selectstart', function (e) { e.preventDefault(); });
  document.addEventListener('dragstart', function (e) {
    if (!C.active || !e.target || !e.target.closest) return;
    if (e.target.closest('#scr-battle')) e.preventDefault();
  });
  arena.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);

  D.btnHissatsu.addEventListener('pointerdown', function (e) { e.preventDefault(); tryHissatsu(); });
  D.btnYangtang.addEventListener('pointerdown', function (e) { e.preventDefault(); tryYangtang(); });
  D.btnExec.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); tryExecution(); });
  D.btnExec.addEventListener('click', function (e) { e.preventDefault(); tryExecution(); });
  window.addEventListener('resize', function () {
    if (!C.active) return;
    resizeCanvas();
  });
  window.addEventListener('orientationchange', function () { setTimeout(function () { if (C.active) resizeCanvas(); }, 200); });
})();

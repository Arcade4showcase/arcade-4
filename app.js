/* ARCADE 4 SHOWCASE v2 — 화면 렌더링과 상호작용
 * 데이터는 data.js(window.ARCADE_DATA) 한 곳에서만 읽습니다.
 * - 선택한 게임에 따라 테마 색(html[data-theme])·히어로 배경·상세·패치노트가 함께 바뀝니다.
 * - 플레이 링크는 index.html의 #play-links-pool에 정적으로 적어 둔 <a> 노드를 그대로 옮겨 씁니다.
 * - v2.4: head에 인라인된 공통 deviceProfile이 html[data-device|data-form|data-orient|data-profile]을 세팅하고,
 *   배지·탭 라벨·스크린샷 캐러셀 배치(2-up / 1-up)는 그 속성을 따라갑니다.
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var DATA = window.ARCADE_DATA;
  if (!DATA || !Array.isArray(DATA.games) || !DATA.games.length) {
    return;
  }

  var games = DATA.games;
  var NOTE_PAGE = 5;
  var NOTE_STEP = 10;
  var state = {
    activeGame: games[0].id,
    activeNote: games[0].id,
    noteShown: NOTE_PAGE
  };

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICONS = {
    baekin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20 4h-4l-9 9 4 4 9-9z"/><path d="M5.5 12.5l6 6"/><path d="M7 17l-3 3"/>' +
      '</svg>',
    myqua:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 12c3.6-4.6 8.4-4.8 12.2-2L19 6.8v10.4L15.2 14C11.4 16.8 6.6 16.6 3 12z"/>' +
      '<circle cx="8.2" cy="12" r="1.05" fill="currentColor" stroke="none"/>' +
      '</svg>',
    seoul:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20.2 15.2A8.5 8.5 0 1 1 10.8 4.1a7 7 0 0 0 9.4 11.1z"/>' +
      '<path d="M16.5 3.1l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>' +
      '</svg>',
    '119':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 17v-7a5 5 0 0 1 10 0v7"/><path d="M4.5 17h15v3.2h-15z"/><path d="M12 3v2.2M5.2 5.8l1.6 1.6M18.8 5.8l-1.6 1.6"/>' +
      '</svg>'
  };

  var SEAL_HINTS = {
    baekin: '白刃 — 흰 칼날',
    myqua: 'MY QUA',
    seoul: '서울',
    '119': '119'
  };

  var CHEVRON_SVG =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.5l5 5 5-5"/></svg>';

  var ARROW_SVG =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4v11M5.5 10.5L10 15l4.5-4.5"/></svg>';

  var CAR_PREV_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  var CAR_NEXT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
  var ZOOM_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20M11 8.4v5.2M8.4 11h5.2"/></svg>';

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function findGame(id) {
    for (var i = 0; i < games.length; i++) {
      if (games[i].id === id) return games[i];
    }
    return null;
  }

  function iconMarkup(id) {
    return '<span class="g-icon" aria-hidden="true">' + (ICONS[id] || ICONS.baekin) + '</span>';
  }

  /* ---------------- 날짜 계산 (NEW 뱃지 · 최신 업데이트 날짜) ---------------- */

  var LATEST_DATE = DATA.updatedAt || '';
  games.forEach(function (g) {
    (g.patchNotes || []).forEach(function (note) {
      if (note.date && note.date > LATEST_DATE) LATEST_DATE = note.date;
    });
  });

  function isLatestDate(date) {
    return date === LATEST_DATE;
  }

  /* 포스터 카드 UPDATED 배지(v2.4) — 가장 최근에 패치된 게임 한 곳만 */
  function featuredGameId() {
    var candidates = games.filter(function (g) {
      var latest = g.patchNotes && g.patchNotes[0];
      return !!(latest && isLatestDate(latest.date));
    });
    if (DATA.featured) {
      for (var i = 0; i < games.length; i++) {
        if (games[i].id === DATA.featured) return DATA.featured;
      }
    }
    return candidates.length ? candidates[candidates.length - 1].id : null;
  }

  var FEATURED_ID = featuredGameId();

  function isUpdatedGame(g) {
    return g.id === FEATURED_ID;
  }

  function shortGameName(g) {
    var name = String(g.name || '');
    var cut = name.indexOf(' : ');
    return cut > 0 ? name.slice(0, cut) : name;
  }

  /* ---------------- 플레이 버튼 (정적 링크 노드 재사용) ---------------- */

  var playLinks = {};
  var playPool = null;

  function collectPlayLinks() {
    playPool = $('#play-links-pool');
    if (!playPool) return;
    $$('a.play-btn[data-play-link]', playPool).forEach(function (link) {
      playLinks[link.getAttribute('data-play-link')] = link;
    });
  }

  function fallbackPlayButtonHTML(game) {
    var version = esc(game.version);
    return (
      '<button type="button" class="play-btn is-disabled" disabled aria-disabled="true" ' +
      'title="플레이 링크 준비 중" ' +
      'aria-label="' + esc(game.name) + ' 플레이 링크 준비 중, 현재 버전 ' + version + '">' +
      '<span class="play-label">플레이 링크 준비 중</span>' +
      '<span class="play-ver">' + version + '</span>' +
      '</button>'
    );
  }

  function stashPlayLink() {
    if (!playPool) return;
    var mounted = $('#game-detail .cta-row a.play-btn[data-play-link]');
    if (mounted) playPool.appendChild(mounted);
  }

  function mountPlayButton(host, game) {
    var row = $('.cta-row', host);
    if (!row) return;

    var link = (game.playUrl || '').trim() ? playLinks[game.id] : null;
    if (link) {
      var ver = $('.play-ver', link);
      if (ver) ver.textContent = game.version;
      link.setAttribute('aria-label', game.name + ' 플레이, 현재 버전 ' + game.version);
      row.insertBefore(link, $('.notes-link', row));
      return;
    }

    row.insertAdjacentHTML('afterbegin', fallbackPlayButtonHTML(game));
  }

  /* ---------------- 트레일러 슬라이드 (정적 링크 노드 재사용) ----------------
   * - window.ARCADE_TRAILERS === 'video' (GitHub Pages 빌드): 캐러셀 #1 슬라이드에
   *   <video autoplay muted loop playsinline preload="auto" controls poster="..."> 로 최종 감독판 트레일러를
   *   바로 자동재생(기본 음소거)합니다. 영상 위에는 '🔇 터치하면 음소거 해제' 안내 배지가 깔리고,
   *   누르면 소리를 켜고(🔊 소리 켜짐 → 잠시 뒤 페이드아웃) 배지가 사라집니다.
   * - 그 외(파일을 그대로 여는 곳): #trailer-links-pool 의 정적 <a href> 노드를 그대로 옮겨
   *   poster 썸네일 + '▶ 트레일러' 배지로 보여 주고, 누르면 같은 슬라이드의 영상 주소로 이동합니다.
   *   (영상 파일을 인라인하지 않아 번들 용량이 늘지 않습니다.) */

  var TRAILER_MODE = window.ARCADE_TRAILERS === 'video' ? 'video' : 'link';
  var SOUND_OFF_TEXT = '🔇 터치하면 음소거 해제';
  var SOUND_ON_TEXT = '🔊 소리 켜짐';
  var SOUND_ON_SHOW_MS = 1400;
  var trailerLinks = {};
  var trailerPool = null;

  function collectTrailerLinks() {
    trailerPool = $('#trailer-links-pool');
    if (!trailerPool) return;
    $$('a[data-trailer-link]', trailerPool).forEach(function (link) {
      trailerLinks[link.getAttribute('data-trailer-link')] = link;
    });
  }

  function stashTrailerLink() {
    if (!trailerPool) return;
    var mounted = $('#game-detail .car-track a.shot-trailer[data-trailer-link]');
    if (mounted) trailerPool.appendChild(mounted);
  }

  /* 우리가 시킨 일시정지(__autoPaused)와 사용자가 직접 누른 일시정지(__userPaused)를 가릅니다. */
  function requestPause(v) {
    if (!v || v.paused) return;
    v.__autoPaused = true;
    try { v.pause(); } catch (e) { v.__autoPaused = false; }
  }

  function resumeTrailerVideo(v) {
    if (!v || v.__userPaused || document.hidden) return;
    if (v.paused) {
      var p = v.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }
  }

  /* 재생 중인 트레일러 영상을 멈춥니다(예외로 넘긴 영상은 유지) — 캐러셀 전환·라이트박스 전환에서 사용 */
  function pauseTrailerVideos(except) {
    $$('.trailer-video').forEach(function (v) {
      if (v !== except) requestPause(v);
    });
  }

  /* 음소거 안내 배지 상태 — 음소거면 '🔇 터치하면 음소거 해제'(누를 수 있음),
     소리가 켜지면 '🔊 소리 켜짐'을 잠깐 보여 준 뒤 부드럽게 사라집니다. */
  function setSoundBadge(shot, muted) {
    var btn = $('.trailer-sound', shot);
    var pill = $('.trailer-sound-pill', shot);
    if (!btn || !pill) return;
    if (muted) {
      shot.__fadeToken = (shot.__fadeToken || 0) + 1;
      shot.classList.remove('is-unmuted', 'is-sound-faded');
      btn.disabled = false;
      btn.setAttribute('aria-label', '트레일러 소리 켜기 — ' + SOUND_OFF_TEXT);
      pill.textContent = SOUND_OFF_TEXT;
    } else {
      shot.classList.add('is-unmuted');
      shot.classList.remove('is-sound-faded');
      btn.disabled = true;
      btn.setAttribute('aria-label', SOUND_ON_TEXT);
      pill.textContent = SOUND_ON_TEXT;
      var token = (shot.__fadeToken = (shot.__fadeToken || 0) + 1);
      window.setTimeout(function () {
        if (shot.__fadeToken === token) shot.classList.add('is-sound-faded');
      }, SOUND_ON_SHOW_MS);
    }
  }

  function initTrailerVideo(shot) {
    var v = $('.trailer-video', shot);
    if (!v) return;
    v.__autoPaused = false;
    v.__userPaused = false;
    v.addEventListener('volumechange', function () {
      setSoundBadge(shot, v.muted || v.volume === 0);
    });
    v.addEventListener('play', function () {
      v.__userPaused = false;
      v.__autoPaused = false;
    });
    v.addEventListener('pause', function () {
      if (v.__autoPaused) {
        v.__autoPaused = false;
        return;
      }
      v.__userPaused = true;   /* 사용자가 네이티브 정지 버튼 등으로 직접 멈춘 경우 */
    });
    var btn = $('.trailer-sound', shot);
    if (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        v.muted = false;
        v.volume = 1;
        var p = v.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      });
    }
    setSoundBadge(shot, v.muted || v.volume === 0);
  }

  function trailerSlideHTML(g) {
    var t = g.trailer;
    if (!t) return '';
    if (TRAILER_MODE === 'video') {
      return (
        '<div class="shot shot-trailer is-video" data-trailer="video">' +
        '<video class="trailer-video" autoplay muted loop playsinline preload="auto" controls poster="' + esc(t.poster) + '" aria-label="' + esc(t.alt || (g.name + ' 트레일러')) + '">' +
        '<source src="' + esc(t.src) + '" type="video/mp4">' +
        '</video>' +
        '<button type="button" class="trailer-sound" data-trailer-sound>' +
        '<span class="trailer-sound-pill" aria-live="polite">' + SOUND_OFF_TEXT + '</span>' +
        '</button>' +
        '<span class="trailer-badge" aria-hidden="true">▶ 트레일러</span>' +
        '</div>'
      );
    }
    return '<div class="shot-slot" data-trailer-slot aria-hidden="true"></div>';
  }

  function mountTrailerSlide(host, g) {
    if (TRAILER_MODE === 'video' || !g.trailer) return;
    var slot = $('[data-trailer-slot]', host);
    var link = trailerLinks[g.id];
    if (!slot || !link) return;
    slot.parentNode.replaceChild(link, slot);
  }

  /* ---------------- 동적 테마 & 히어로 배경 ---------------- */

  function renderHeroBackdrop() {
    var host = $('#hero-bg-media');
    if (!host) return;
    host.innerHTML = games
      .map(function (g) {
        return (
          '<img class="hero-bg-img" data-hero="' + esc(g.id) + '" src="' + esc(g.previewImage) + '" alt="" ' +
          'decoding="async" style="object-position:' + esc(g.posterPos || '50% 50%') + '">'
        );
      })
      .join('');
  }

  function applyTheme(id) {
    document.documentElement.setAttribute('data-theme', id);
    $$('#hero-bg-media .hero-bg-img').forEach(function (img) {
      img.classList.toggle('is-active', img.getAttribute('data-hero') === id);
    });
  }

  /* ---------------- 포스터형 게임 카드 ---------------- */

  function renderPicker() {
    var picker = $('#game-picker');
    if (!picker) return;

    picker.innerHTML = games
      .map(function (g) {
        var active = g.id === state.activeGame;
        var isUpdated = isUpdatedGame(g);
        var label =
          g.name + ', ' + (g.shortGenre || g.genre) + ', 최초 개발일 ' + g.startDate + ', 현재 버전 ' + g.version + (isUpdated ? ', 최신 패치' : '');
        return (
          '<button type="button" class="game-card' + (active ? ' is-active' : '') + '" ' +
          'role="tab" id="tab-' + esc(g.id) + '" aria-selected="' + (active ? 'true' : 'false') + '" ' +
          'aria-controls="game-detail" tabindex="' + (active ? '0' : '-1') + '" data-game="' + esc(g.id) + '" ' +
          'data-theme="' + esc(g.id) + '" aria-label="' + esc(label) + '">' +
          '<span class="card-art"><img src="' + esc(g.previewImage) + '" alt="" loading="eager" decoding="async" ' +
          'style="object-position:' + esc(g.posterPos || '50% 50%') + '"></span>' +
          '<span class="card-shade" aria-hidden="true"></span>' +
          '<span class="card-top">' +
          '<span class="card-start">' + esc(g.startDate) + '</span>' +
          (isUpdated ? '<span class="card-updated">UPDATED</span>' : '') +
          '</span>' +
          '<span class="card-bottom">' +
          '<span class="card-genre">' + esc(g.shortGenre || g.genre) + '</span>' +
          '<span class="card-title">' + esc(g.name) + '</span>' +
          '<span class="card-meta"><span class="card-order">GAME ' + esc(g.order) + '</span><span class="card-ver">' + esc(g.version) + '</span></span>' +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function updatePickerState() {
    $$('#game-picker .game-card').forEach(function (btn) {
      var active = btn.getAttribute('data-game') === state.activeGame;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
  }

  /* ---------------- 선택한 게임 무대 ---------------- */

  var carCtl = null;

  function specItem(label, value, extraClass) {
    return (
      '<li class="spec' + (extraClass ? ' ' + extraClass : '') + '">' +
      '<span class="spec-label">' + esc(label) + '</span>' +
      '<span class="spec-value">' + esc(value) + '</span>' +
      '</li>'
    );
  }

  function shotShapeOf(g) {
    return g && g.shotShape === 'landscape' ? 'landscape' : 'portrait';
  }

  function renderDetail() {
    var host = $('#game-detail');
    if (!host) return;

    var g = findGame(state.activeGame) || games[0];
    stashPlayLink();
    stashTrailerLink();
    pauseTrailerVideos(null);
    carCtl = null;
    host.setAttribute('aria-labelledby', 'tab-' + g.id);
    var screens = (g.screenshots || []).slice(0, 5);
    var trailer = g.trailer || null;
    var slideCount = screens.length + (trailer ? 1 : 0);
    var sealHint = SEAL_HINTS[g.id] || g.seal || '';

    var sealHtml = g.seal
      ? '<span class="seal" title="' + esc(sealHint) + '">' + esc(g.seal) + '</span>'
      : '';

    host.innerHTML =
      '<article class="game-detail" data-game="' + esc(g.id) + '" data-theme="' + esc(g.id) + '" data-shot-shape="' + shotShapeOf(g) + '" aria-labelledby="detail-title-' + esc(g.id) + '">' +
      '  <div class="gd-stage">' +
      '    <div class="gd-stage-bg" aria-hidden="true"><img src="' + esc(g.previewImage) + '" alt="" decoding="async" style="object-position:' + esc(g.posterPos || '50% 50%') + '"></div>' +
      '    <span class="gd-stage-veil" aria-hidden="true"></span>' +
      '    <div class="gd-head">' +
      '      <div class="hero-top">' +
      '        <span class="hero-index">GAME ' + esc(g.order) + ' <i>/ ' + String(games.length).padStart(2, '0') + '</i></span>' +
      '        <span class="hero-genre">' + esc(g.genre) + '</span>' +
      '      </div>' +
      '      <div class="gd-title-group">' +
      '        <p class="hero-now"><span class="live-dot" aria-hidden="true"></span>CURRENT RELEASE <b>' + esc(g.version) + '</b></p>' +
      '        <h3 class="hero-title" id="detail-title-' + esc(g.id) + '"><span class="hero-name">' + esc(g.name) + '</span>' + sealHtml + '</h3>' +
      '        <p class="hero-roman">' + esc(g.roman || '') + '</p>' +
      '      </div>' +
      '    </div>' +
      '    <ul class="quick-specs" aria-label="한눈에 보는 요약">' +
      specItem('한 판 길이', g.playLength || '') +
      specItem('조작 방식', g.controls || '') +
      specItem('추천 화면', g.screen || '', 'spec-screen') +
      specItem('최초 개발일', g.startDate || '') +
      specItem('최신 버전', g.version, 'spec-ver') +
      '    </ul>' +
      '  </div>' +
      '  <div class="detail-body">' +
      '    <div class="detail-copy">' +
      '      <p class="catchphrase">' + esc(g.catchphrase) + '</p>' +
      '      <ol class="points" aria-label="이 게임에서 눈여겨볼 점">' +
      (g.points || [])
        .map(function (point, index) {
          return (
            '<li class="point">' +
            '<span class="point-num" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>' +
            '<span class="point-text">' + esc(point) + '</span>' +
            '</li>'
          );
        })
        .join('') +
      '      </ol>' +
      '      <div class="cta-row">' +
      '        <button type="button" class="notes-link" data-notes-game="' + esc(g.id) + '">' +
      '          <span>패치노트 보기</span>' + ARROW_SVG +
      '        </button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="screens" aria-label="' + esc(g.name) + ' 플레이 화면">' +
      '      <div class="screens-head"><span class="screens-label">SCREENS</span><span class="screens-sub">' + (trailer ? '최종 감독판 트레일러 · 직접 찍은 화면 ' + screens.length + '컷 · 좌우로 넘겨 보세요' : '직접 찍은 화면 ' + screens.length + '컷 · 좌우로 넘겨 보세요') + '</span></div>' +
      '      <div class="carousel" data-carousel>' +
      '        <div class="car-track" tabindex="0" role="group" aria-label="' + esc(g.name) + ' 플레이 화면, 좌우로 넘겨 보기">' +
      trailerSlideHTML(g) +
      screens
        .map(function (shot, index) {
          return (
            '<button type="button" class="phone shot" data-shot-index="' + index + '" aria-label="' + esc(shot.alt) + ' 크게 보기">' +
            '<img src="' + esc(shot.src) + '" alt="' + esc(shot.alt) + '" decoding="async">' +
            '<span class="shot-zoom" aria-hidden="true">' + ZOOM_SVG + '</span>' +
            '</button>'
          );
        })
        .join('') +
      '        </div>' +
      '        <button type="button" class="car-btn car-prev" data-car="prev" aria-label="이전 화면">' + CAR_PREV_SVG + '</button>' +
      '        <button type="button" class="car-btn car-next" data-car="next" aria-label="다음 화면">' + CAR_NEXT_SVG + '</button>' +
      '        <div class="car-foot">' +
      '          <div class="car-dots" aria-label="화면 위치">' +
      (trailer ? '<button type="button" class="car-dot is-active" data-dot="0" aria-label="트레일러 보기" aria-current="true"></button>' : '') +
      screens
        .map(function (shot, index) {
          var dotIndex = index + (trailer ? 1 : 0);
          return '<button type="button" class="car-dot' + (dotIndex === 0 ? ' is-active' : '') + '" data-dot="' + dotIndex + '" aria-label="' + (index + 1) + '번 화면 보기"' + (dotIndex === 0 ? ' aria-current="true"' : '') + '></button>';
        })
        .join('') +
      '          </div>' +
      '          <span class="car-count" aria-hidden="true">1 / ' + slideCount + '</span>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</article>';

    mountPlayButton(host, g);
    mountTrailerSlide(host, g);
    setupCarousel(host);
  }

  /* ---------------- 와이드 스크린샷 캐러셀 ---------------- */

  var carouselUpdate = null;
  /* v2.6: 2-up 컷은 트랙 폭을 가득 채우는 크기(트랙/2)를 쓰고, 아주 넓은 트랙만 이 상한으로 막는다 */
  var TWO_UP_SHOT_MAX = 300;
  var WIDE_SHOT_MAX = 640;   /* 가로 실플레이 컷(16:9) 한 컷 최대 폭 */
  /* v2.6: #1 트레일러(세로 9:16) — 높이 상한에 맞춰 폭을 정한다. 화면 높이의 60% 기준, 450~560px */
  var TRAILER_H_MAX = 560;
  var TRAILER_H_MIN = 450;
  var TRAILER_H_RATIO = 0.6;

  /* 공통 deviceProfile(html[data-form]·[data-orient]) 기준 캐러셀 배치
     - 2-up: pc · fold-inner · tablet, 그리고 가로 phone · fold-cover → 두 컷 나란히 중앙 정렬
     - 1-up: 세로 phone · fold-cover → 한 컷 센터 스와이프(화살표는 CSS에서 숨김) */
  function currentShotShape() {
    var d = $('.game-detail');
    return d && d.getAttribute('data-shot-shape') === 'landscape' ? 'landscape' : 'portrait';
  }

  function isTwoUpLayout() {
    /* 가로 실플레이 컷(코드 119 · 밤의 서울)은 모든 화면에서 한 컷씩 크게 보여 준다 */
    if (currentShotShape() === 'landscape') return false;
    var form = document.documentElement.getAttribute('data-form') || '';
    if (form === 'pc' || form === 'fold-inner' || form === 'tablet') return true;
    if (form === 'phone' || form === 'fold-cover') {
      return document.documentElement.getAttribute('data-orient') === 'landscape';
    }
    return false;
  }

  function setupCarousel(host) {
    var car = $('.carousel', host);
    if (!car) return;
    var track = $('.car-track', car);
    var shots = $$('.shot', track);
    var dots = $$('.car-dot', car);
    var prev = $('.car-prev', car);
    var next = $('.car-next', car);
    var count = $('.car-count', car);
    if (!track || !shots.length) return;

    var rafPending = false;
    var shape = currentShotShape();
    var wide = shape === 'landscape';
    var multi = shots.length > 1;
    var hasTrailer = shots[0].classList.contains('shot-trailer');
    var shotRef = hasTrailer && shots[1] ? shots[1] : shots[0];   /* 실플레이 컷 기준 */
    var dragState = null;
    var lastDragAt = 0;

    /* v2.6 현재 레이아웃 값(px) — measure()가 채우고 snapStop()이 읽는다 */
    var padL = 0;
    var snapPad = 0;

    if (hasTrailer) {
      var tv = shots[0].querySelector('.trailer-video');
      if (tv) initTrailerVideo(shots[0]);
    }

    function maxIdxNow() {
      return (isTwoUpLayout() && multi) ? Math.max(0, shots.length - 2) : shots.length - 1;
    }

    function measure() {
      var twoUp = isTwoUpLayout();
      var C = track.clientWidth;   /* 스크롤포트 폭 (트랙 패딩 포함, 부모 폭으로 고정) */
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var shotW;

      /* 1) 실플레이 컷 폭 — 2-up: 트랙 안에 두 컷 나란히 / 가로 16:9: 트랙 전체(최대 640px) / 세로 1-up: CSS(--shot-w: 58vw 등) 그대로 */
      if (twoUp) {
        shotW = Math.min(Math.max(120, Math.floor((C - gap) / 2)), TWO_UP_SHOT_MAX);
        track.style.setProperty('--shot-w', shotW + 'px');
      } else if (wide) {
        shotW = Math.min(Math.max(120, Math.floor(C)), WIDE_SHOT_MAX);
        track.style.setProperty('--shot-w', shotW + 'px');
      } else {
        track.style.removeProperty('--shot-w');
        shotW = shotRef.offsetWidth;
      }

      /* 2) #1 트레일러 — 언제나 한 장 단독, 트랙 전체 폭. 세로 영상은 높이 상한(--trailer-h)에 맞춘다 */
      if (hasTrailer) {
        track.style.setProperty('--trailer-w', C + 'px');
        if (!wide) {
          var vh = window.innerHeight || 800;
          var th = Math.round(Math.min(TRAILER_H_MAX, Math.max(TRAILER_H_MIN, vh * TRAILER_H_RATIO)));
          /* 2-up에서는 실플레이 컷 높이의 90%를 밑돌지 않게 — 가로로 눕힌 폰·짧은 화면에서도 트레일러가 더 커 보이도록 */
          if (twoUp) th = Math.max(th, Math.round(shotW * 1688 / 780 * 0.9));
          th = Math.min(th, TRAILER_H_MAX, Math.round(C * 16 / 9));   /* 좁은 트랙에서는 폭을 넘지 않게 */
          track.style.setProperty('--trailer-h', th + 'px');
        } else {
          track.style.removeProperty('--trailer-h');
        }
      }

      /* 3) 스냅 정렬 — 2-up: 두 컷 가운데 정렬(왼쪽 스냅 + 인셋) / 1-up: 한 컷 가운데(센터 스냅)
         [#1 트레일러는 트랙 전체 폭이라 스크롤 0에서 그대로 가운데 — 왼쪽 패딩 없음] */
      if (twoUp) {
        snapPad = Math.max(0, (C - (shotW * 2 + gap)) / 2);
        padL = 0;
      } else {
        snapPad = Math.max(0, (C - shotW) / 2);
        padL = hasTrailer ? 0 : snapPad;
      }
      track.style.setProperty('--car-pad-l', padL + 'px');
      track.style.setProperty('--car-pad-r', snapPad + 'px');
      track.style.setProperty('--car-snap', snapPad + 'px');

      return multi && track.scrollWidth > track.clientWidth + 4;
    }

    /* 슬라이드 i의 스냅 정지 지점(scrollLeft) — #1 트레일러는 0, 나머지는 중앙/2-up 정렬 인셋만큼 뺀 위치 */
    function snapStop(i) {
      if (i <= 0) return 0;
      var contentLeft = padL + (shots[i].offsetLeft - shots[0].offsetLeft);
      var stop = contentLeft - snapPad;
      var maxS = Math.max(0, track.scrollWidth - track.clientWidth);
      return Math.max(0, Math.min(stop, maxS));
    }

    function nearestIndex(maxIdx) {
      var best = 0;
      var bestDist = Infinity;
      for (var i = 0; i <= maxIdx; i++) {
        var d = Math.abs(snapStop(i) - track.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      return best;
    }

    function update() {
      var twoUp = isTwoUpLayout() && multi;
      var overflow = measure();
      car.classList.toggle('is-overflow', overflow);
      car.classList.toggle('is-single', !multi);
      car.classList.toggle('is-two', twoUp);
      var maxIdx = maxIdxNow();
      var idx = multi ? nearestIndex(maxIdx) : 0;
      if (idx > maxIdx) idx = maxIdx;
      if (!overflow && track.scrollLeft > 0) track.scrollLeft = 0;
      /* 현재 보고 있는 슬라이드 밖으로 넘어가면 재생 중인 트레일러 영상을 자동으로 멈추고,
         #1 트레일러로 돌아오면 다시 재생한다(사용자가 직접 멈춘 경우는 제외) */
      var activeVideo = shots[idx] ? shots[idx].querySelector('.trailer-video') : null;
      pauseTrailerVideos(activeVideo);
      if (activeVideo) resumeTrailerVideo(activeVideo);
      dots.forEach(function (dot, i) {
        var on = i === idx;
        dot.classList.toggle('is-active', on);
        if (on) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (count) {
        /* v2.6: #1 트레일러는 2-up 배치에서도 한 장 단독 → '1 / 6' */
        var trailerSolo = twoUp && hasTrailer && idx === 0;
        count.textContent = (twoUp && !trailerSolo)
          ? (idx + 1) + '–' + Math.min(idx + 2, shots.length) + ' / ' + shots.length
          : (idx + 1) + ' / ' + shots.length;
      }
      if (prev) prev.disabled = !overflow || idx <= 0;
      if (next) next.disabled = !overflow || idx >= maxIdx;
    }

    function goTo(i) {
      var idx = Math.max(0, Math.min(shots.length - 1, i));
      var targetVideo = shots[idx] ? shots[idx].querySelector('.trailer-video') : null;
      pauseTrailerVideos(targetVideo);
      var left = snapStop(idx);
      if (typeof track.scrollTo === 'function') {
        track.scrollTo({ left: left, behavior: reducedMotion ? 'auto' : 'smooth' });
      } else {
        track.scrollLeft = left;
      }
    }

    function step(dir) {
      var top = maxIdxNow();
      var cur = multi ? nearestIndex(top) : 0;
      goTo(Math.max(0, Math.min(top, cur + dir)));
    }

    function currentIndex() {
      return multi ? nearestIndex(maxIdxNow()) : 0;
    }

    track.addEventListener('scroll', function () {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(function () {
        rafPending = false;
        update();
      });
    }, { passive: true });

    /* 마우스 드래그로도 넘기기 (터치는 네이티브 가로 스와이프 + scroll-snap) */
    track.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'touch') return;
      if (typeof event.button === 'number' && event.button !== 0) return;
      dragState = { id: event.pointerId, x: event.clientX, left: track.scrollLeft, moved: false };
    });

    track.addEventListener('pointermove', function (event) {
      if (!dragState || event.pointerId !== dragState.id) return;
      var dx = event.clientX - dragState.x;
      if (!dragState.moved && Math.abs(dx) > 5) {
        dragState.moved = true;
        track.classList.add('is-dragging');
        try {
          track.setPointerCapture(event.pointerId);
        } catch (err) {}
      }
      if (!dragState.moved) return;
      event.preventDefault();
      track.scrollLeft = dragState.left - dx;
    });

    function endDrag(event) {
      if (!dragState) return;
      if (event && event.pointerId !== undefined && event.pointerId !== dragState.id) return;
      var moved = dragState.moved;
      dragState = null;
      track.classList.remove('is-dragging');
      if (moved) {
        lastDragAt = Date.now();
        goTo(nearestIndex(maxIdxNow()));
      }
    }

    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('dragstart', function (event) {
      event.preventDefault();
    });
    /* 드래그 직후의 click은 컷 크게 보기로 넘기지 않는다 */
    track.addEventListener('click', function (event) {
      if (Date.now() - lastDragAt < 300) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    carCtl = { goTo: goTo, step: step, update: update, index: currentIndex };
    carouselUpdate = update;
    update();
    window.requestAnimationFrame(update);
  }

  /* ---------------- 패치노트 ---------------- */

  function noteItemHTML(entry, index) {
    var g = entry.game;
    var note = entry.note;
    var latest = !!(g.patchNotes && g.patchNotes[0] === note) && isLatestDate(note.date);
    var open = index === 0 ? ' open' : '';
    return (
      '<li class="timeline-item' + (latest ? ' is-latest' : '') + '">' +
      '<details class="note' + (latest ? ' is-latest' : '') + '" data-theme="' + esc(g.id) + '"' + open + '>' +
      '  <summary class="note-summary">' +
      '    <span class="note-ver">' + esc(note.version) + '</span>' +
      '    <span class="note-title">' + esc(note.title) + (latest ? '<span class="note-new">NEW</span>' : '') + '</span>' +
      '    <span class="note-date">' + esc(note.date) + '</span>' +
      '    <span class="note-chev" aria-hidden="true">' + CHEVRON_SVG + '</span>' +
      '  </summary>' +
      '  <div class="note-content">' +
      '    <ul>' +
      (note.items || [])
        .map(function (item) {
          return '<li>' + esc(item) + '</li>';
        })
        .join('') +
      '    </ul>' +
      '  </div>' +
      '</details>' +
      '</li>'
    );
  }

  function renderNotesTabs() {
    var tabs = $('#notes-tabs');
    if (!tabs) return;

    tabs.innerHTML = games
      .map(function (g) {
        var active = g.id === state.activeNote;
        return (
          '<button type="button" class="note-tab' + (active ? ' is-active' : '') + '" ' +
          'role="tab" id="notetab-' + esc(g.id) + '" aria-selected="' + (active ? 'true' : 'false') + '" ' +
          'aria-controls="notes-body" tabindex="' + (active ? '0' : '-1') + '" data-note-tab="' + esc(g.id) + '" data-theme="' + esc(g.id) + '">' +
          iconMarkup(g.id) +
          '<span class="nt-name"><span class="nt-full">' + esc(g.name) + '</span><span class="nt-short">' + esc(shortGameName(g)) + '</span></span>' +
          '<span class="nt-ver">' + esc(g.version) + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function updateNotesTabState() {
    $$('#notes-tabs .note-tab').forEach(function (btn) {
      var active = btn.getAttribute('data-note-tab') === state.activeNote;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
  }

  function currentNoteEntries() {
    var g = findGame(state.activeNote);
    if (!g) return [];
    return (g.patchNotes || []).map(function (note) {
      return { game: g, note: note };
    });
  }

  function notesMoreHTML(shown, total) {
    if (shown >= total) return '';
    var remaining = total - shown;
    return (
      '<div class="notes-more-wrap">' +
      '<button type="button" class="notes-more" id="notes-more" data-notes-more aria-label="이전 패치노트 ' + remaining + '개 더 보기">' +
      '<span class="nm-label">이전 기록 더 보기</span>' +
      '<span class="nm-count">남은 ' + remaining + '개</span>' +
      CHEVRON_SVG +
      '</button>' +
      '</div>'
    );
  }

  function renderNotesBody() {
    var body = $('#notes-body');
    if (!body) return;

    var g = findGame(state.activeNote) || games[0];
    state.activeNote = g.id;
    body.setAttribute('aria-labelledby', 'notetab-' + g.id);
    var notes = g.patchNotes || [];
    var shown = Math.min(notes.length, state.noteShown || NOTE_PAGE);
    state.noteShown = shown;
    var latestDate = (notes[0] && notes[0].date) || '';
    var latestVersion = (notes[0] && notes[0].version) || g.version;

    body.innerHTML =
      '<div class="notes-panel" data-game="' + esc(g.id) + '" data-theme="' + esc(g.id) + '" aria-labelledby="notetab-' + esc(g.id) + '">' +
      '  <div class="notes-panel-head">' +
      '    <div class="np-game">' +
      iconMarkup(g.id) +
      '      <div class="np-titles">' +
      '        <strong class="np-name">' + esc(g.name) + '</strong>' +
      '        <span class="np-meta">최신 ' + esc(latestVersion) + ' · ' + esc(latestDate) + ' · ' + notes.length + '개 버전</span>' +
      '      </div>' +
      '    </div>' +
      '    <span class="np-tag">' + esc(g.genre) + '</span>' +
      '  </div>' +
      '  <ol class="timeline">' +
      notes.slice(0, shown)
        .map(function (note, index) {
          return noteItemHTML({ game: g, note: note }, index);
        })
        .join('') +
      '  </ol>' +
      notesMoreHTML(shown, notes.length) +
      '</div>';
  }

  function showMoreNotes() {
    var body = $('#notes-body');
    if (!body) return;
    var timeline = $('.timeline', body);
    if (!timeline) return;
    var entries = currentNoteEntries();
    var start = state.noteShown || NOTE_PAGE;
    var end = Math.min(entries.length, start + NOTE_STEP);
    if (end <= start) return;

    var wrap = $('.notes-more-wrap', body);
    if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
    timeline.insertAdjacentHTML(
      'beforeend',
      entries.slice(start, end).map(function (entry, i) {
        return noteItemHTML(entry, start + i);
      }).join('')
    );
    state.noteShown = end;
    body.insertAdjacentHTML('beforeend', notesMoreHTML(end, entries.length));

    var btn = $('#notes-more');
    if (btn) {
      btn.focus({ preventScroll: true });
    } else {
      var firstNew = timeline.children[start];
      var firstSummary = firstNew ? $('summary', firstNew) : null;
      if (firstSummary) firstSummary.focus({ preventScroll: true });
    }
  }

  /* ---------------- 메타 정보 ---------------- */

  function updateMeta() {
    var updated = DATA.updatedAt || '';
    ['#meta-updated', '#footer-updated'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.textContent = updated;
    });
  }

  /* ---------------- 선택 / 스크롤 ---------------- */

  function scrollToElement(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function selectGame(id, options) {
    options = options || {};
    var next = findGame(id);
    if (!next) return;
    if (id === state.activeGame) {
      if (state.activeNote !== id) {
        state.activeNote = id;
        state.noteShown = NOTE_PAGE;
        updateNotesTabState();
        renderNotesBody();
      }
      if (options.focusCard) {
        var current = $('#tab-' + id);
        if (current) current.focus();
      }
      if (options.scrollDetail && window.matchMedia && window.matchMedia('(max-width: 979px)').matches) {
        scrollToElement($('#game-detail'));
      }
      return;
    }

    state.activeGame = id;
    state.activeNote = id;
    state.noteShown = NOTE_PAGE;

    applyTheme(id);
    updatePickerState();
    renderDetail();
    updateNotesTabState();
    renderNotesBody();

    if (options.focusCard) {
      var card = $('#tab-' + id);
      if (card) card.focus();
    }

    if (options.scrollDetail && window.matchMedia && window.matchMedia('(max-width: 979px)').matches) {
      scrollToElement($('#game-detail'));
    }
  }

  var NOTE_TAB_IDS = games.map(function (g) {
    return g.id;
  });

  function selectNoteTab(id, options) {
    options = options || {};
    if (NOTE_TAB_IDS.indexOf(id) === -1) return;

    state.activeNote = id;
    state.noteShown = NOTE_PAGE;
    updateNotesTabState();
    renderNotesBody();

    if (options.focusTab) {
      var tab = $('#notetab-' + id);
      if (tab) tab.focus();
    }
  }

  /* ---------------- 미리보기 라이트박스 ---------------- */

  var lightboxState = { gameId: null, index: 0 };
  var lbSwipedAt = 0;

  function paintLightbox() {
    var img = $('#lightbox-img');
    var cap = $('#lightbox-cap');
    var counter = $('#lightbox-count');
    var g = findGame(lightboxState.gameId);
    if (!g) return;
    var shots = g.screenshots || [];
    var shot = shots[lightboxState.index];
    if (!img || !cap || !shot) return;

    img.src = shot.src;
    img.alt = shot.alt;
    cap.textContent = g.name + ' — ' + shot.alt;
    if (counter) counter.textContent = (lightboxState.index + 1) + ' / ' + shots.length;
  }

  function openLightbox(gameId, index) {
    var lightbox = $('#lightbox');
    var g = findGame(gameId);
    if (!lightbox || !g) return;
    var shots = g.screenshots || [];
    if (!shots.length) return;
    pauseTrailerVideos(null);   /* 라이트박스로 전환하면 재생 중이던 트레일러 영상을 멈춘다 */
    lightboxState.gameId = gameId;
    lightboxState.index = ((Number(index) || 0) % shots.length + shots.length) % shots.length;
    lbSwipedAt = 0;
    lightbox.classList.toggle('is-wide', shotShapeOf(g) === 'landscape');
    paintLightbox();

    if (typeof lightbox.showModal === 'function') {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
  }

  function closeLightbox() {
    var lightbox = $('#lightbox');
    if (!lightbox) return;
    pauseTrailerVideos(null);
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
    }
    /* v2.6: 라이트박스를 닫으면 #1 트레일러에 있던 재생 상태를 되돌린다 */
    if (carCtl && carCtl.update) carCtl.update();
  }

  function stepLightbox(dir) {
    var lightbox = $('#lightbox');
    var g = findGame(lightboxState.gameId);
    if (!lightbox || !lightbox.open || !g) return;
    var shots = g.screenshots || [];
    if (!shots.length) return;
    pauseTrailerVideos(null);   /* 라이트박스 장을 넘길 때도 재생 중이던 영상을 멈춘다 */
    lightboxState.index = (lightboxState.index + dir + shots.length) % shots.length;
    paintLightbox();
  }

  /* ---------------- 이벤트 ---------------- */

  function bindEvents() {
    var picker = $('#game-picker');
    if (picker) {
      picker.addEventListener('click', function (event) {
        var card = event.target.closest('[data-game]');
        if (!card) return;
        selectGame(card.getAttribute('data-game'), { scrollDetail: true });
      });

      picker.addEventListener('keydown', function (event) {
        var key = event.key;
        if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].indexOf(key) === -1) return;
        event.preventDefault();
        var currentIndex = games.findIndex(function (g) {
          return g.id === state.activeGame;
        });
        var nextIndex = currentIndex;
        if (key === 'ArrowRight' || key === 'ArrowDown') nextIndex = (currentIndex + 1) % games.length;
        if (key === 'ArrowLeft' || key === 'ArrowUp') nextIndex = (currentIndex - 1 + games.length) % games.length;
        if (key === 'Home') nextIndex = 0;
        if (key === 'End') nextIndex = games.length - 1;
        selectGame(games[nextIndex].id, { focusCard: true });
      });
    }

    var detail = $('#game-detail');
    if (detail) {
      detail.addEventListener('click', function (event) {
        var notesLink = event.target.closest('[data-notes-game]');
        if (notesLink) {
          var id = notesLink.getAttribute('data-notes-game');
          selectNoteTab(id);
          scrollToElement($('#patch-notes'));
          return;
        }
        var dot = event.target.closest('[data-dot]');
        if (dot) {
          if (carCtl) carCtl.goTo(Number(dot.getAttribute('data-dot')) || 0);
          return;
        }
        var nav = event.target.closest('[data-car]');
        if (nav) {
          if (carCtl) carCtl.step(nav.getAttribute('data-car') === 'next' ? 1 : -1);
          return;
        }
        var phone = event.target.closest('.phone');
        if (phone) {
          openLightbox(state.activeGame, Number(phone.getAttribute('data-shot-index')) || 0);
        }
      });
    }

    var notesTabs = $('#notes-tabs');
    if (notesTabs) {
      notesTabs.addEventListener('click', function (event) {
        var tab = event.target.closest('[data-note-tab]');
        if (!tab) return;
        selectNoteTab(tab.getAttribute('data-note-tab'));
      });

      notesTabs.addEventListener('keydown', function (event) {
        var key = event.key;
        if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].indexOf(key) === -1) return;
        event.preventDefault();
        var currentIndex = NOTE_TAB_IDS.indexOf(state.activeNote);
        if (currentIndex === -1) currentIndex = 0;
        var nextIndex = currentIndex;
        if (key === 'ArrowRight') nextIndex = (currentIndex + 1) % NOTE_TAB_IDS.length;
        if (key === 'ArrowLeft') nextIndex = (currentIndex - 1 + NOTE_TAB_IDS.length) % NOTE_TAB_IDS.length;
        if (key === 'Home') nextIndex = 0;
        if (key === 'End') nextIndex = NOTE_TAB_IDS.length - 1;
        selectNoteTab(NOTE_TAB_IDS[nextIndex], { focusTab: true });
      });
    }

    /* 패치노트: '이전 기록 더 보기' 버튼 (본문은 다시 그려지므로 위임) */
    var notesBody = $('#notes-body');
    if (notesBody) {
      notesBody.addEventListener('click', function (event) {
        if (event.target.closest('[data-notes-more]')) showMoreNotes();
      });
    }

    var lightbox = $('#lightbox');
    if (lightbox) {
      /* v2.6: Esc 등으로 라이트박스가 닫힐 때도 #1 트레일러 재생 상태를 되돌린다 */
      lightbox.addEventListener('close', function () {
        if (carCtl && carCtl.update) carCtl.update();
      });
      lightbox.addEventListener('click', function (event) {
        if (Date.now() - lbSwipedAt < 400) return;
        /* 사진·화살표·닫기 버튼을 뺀 나머지(사진 밖 여백·설명·바깥 배경)를 누르면 닫는다 */
        if (!event.target.closest('#lightbox-img, .lb-nav, .lightbox-close')) closeLightbox();
      });
      lightbox.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepLightbox(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepLightbox(1);
        }
      });

      /* 좌우 스와이프(터치) · 마우스 드래그로 이전/다음 화면 */
      var lbDrag = null;
      lightbox.addEventListener('pointerdown', function (event) {
        if (event.pointerType === 'mouse' && typeof event.button === 'number' && event.button !== 0) return;
        if (event.target.closest('.lb-nav, .lightbox-close')) return;
        lbDrag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      });
      lightbox.addEventListener('pointerup', function (event) {
        if (!lbDrag || event.pointerId !== lbDrag.id) return;
        var dx = event.clientX - lbDrag.x;
        var dy = event.clientY - lbDrag.y;
        lbDrag = null;
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
          lbSwipedAt = Date.now();
          stepLightbox(dx < 0 ? 1 : -1);
        }
      });
      lightbox.addEventListener('pointercancel', function () {
        lbDrag = null;
      });
    }
    var lightboxClose = $('#lightbox-close');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    var lbPrev = $('#lightbox-prev');
    if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    var lbNext = $('#lightbox-next');
    if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });

    window.addEventListener('resize', function () {
      if (carouselUpdate) carouselUpdate();
    });
    window.addEventListener('arcade:devicechange', function () {
      if (carouselUpdate) carouselUpdate();
    });
    /* v2.6: 탭이 백그라운드로 가면 재생 중인 트레일러 영상을 즉시 멈추고, 돌아오면 #1 슬라이드일 때 다시 재생 */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        pauseTrailerVideos(null);
      } else if (carouselUpdate) {
        carouselUpdate();
      }
    });
  }

  /* ---------------- 스크롤 진입 페이드인 ---------------- */

  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    if (reducedMotion || typeof window.IntersectionObserver !== 'function') {
      items.forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------------- 다른 브라우저로 열기 안내 띠 ---------------- */

  function initOpenHint() {
    var hint = $('#open-hint');
    if (!hint) return;
    var KEY = 'arcade.openHint.closed';
    var ua = (navigator && navigator.userAgent) || '';
    if (/KAKAOTALK/i.test(ua)) hint.classList.add('is-kakao');
    var closed = false;
    try {
      closed = sessionStorage.getItem(KEY) === '1';
    } catch (err) {
      closed = false;
    }
    if (closed) hint.hidden = true;
    var btn = $('#open-hint-close');
    if (btn) {
      btn.addEventListener('click', function () {
        hint.hidden = true;
        try {
          sessionStorage.setItem(KEY, '1');
        } catch (err) {}
        var brand = $('.brand');
        if (brand && typeof brand.focus === 'function') brand.focus({ preventScroll: true });
      });
    }
  }

  /* ---------------- 시작 ---------------- */

  function init() {
    state.noteShown = NOTE_PAGE;
collectPlayLinks();
    collectTrailerLinks();
    renderHeroBackdrop();
    applyTheme(state.activeGame);
    renderPicker();
    renderDetail();
    renderNotesTabs();
    renderNotesBody();
    updateMeta();
    initOpenHint();
    bindEvents();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

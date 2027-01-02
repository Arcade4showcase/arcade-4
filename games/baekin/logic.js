/* ==========================================================================
   척준경: 백인(白刃) — logic.js (v12)
   v12: 팔도 완결 — 제7장 평안 (서북 국경 봉수대·성곽) 부하 5(덕만·성구·광수·민철·혁진) + 보스 오경식(마상월도 · 두정갑 · 큰 원호 베기 · 2페이즈) ·
       제8장 함경 (북방 설산 진영) 부하 5(용팔·명호·대성·철민·호진) + 최종 보스 서진혁(본국검 · 두정 철갑 · 3페이즈 · 力鬪 2회 · 4연타 맹공 · 가드 파괴 · 기습 찌르기) ·
       도감 48인 완결 · 장별 필터 8장 · 보스 연전 8인 완결(POOL_MAX 8) · 팔도 완결 엔딩(ENDING · endingSummary) ·
       SPRITES/SPRITE_ANCHOR 12인 38포즈(sprite-data-8.js) · AMBIENT 제7장(frontier-dusk)·제8장(snow-blizzard) · LIGHT 제7·8장 · ENEMY_SIZE 12인 · records.ending
   v11: 제6장 황해 (서해 관도·수탈 관아) 6스테이지 — 부하 5(칠복·두칠·상호·태식·재덕) + 보스 엄기태(2페이즈 · 제독검 · 등패 · 등패 방어 수비형 반격) ·
       보스 칼날 대치 力鬪(역투 · 힘겨루기 — 2페이즈 진입 시 1.2초 연타 겨루기 · CLASH) · 보스 연전(두목 사냥) 모드(BOSS_RUSH · bossRushPool/bossRushFormat/bossRushComplete) ·
       도감 제6장 6인(36인) · SFX_V5_CLANG 제6장 매핑 · WEAPON_AUDIO 제6장 6인 · SPRITES/SPRITE_ANCHOR 제6장 19포즈(sprite-data-7.js) · run.chapter 6 · chapterClear.hwanghae ·
       AMBIENT 제6장 (office-court) · LIGHT 제6장 · ENEMY_SIZE 제6장 6인 · records.clashes · records.bossRush
   v10: 제5장 강원 (태백산 화적 소굴) 6스테이지 — 부하 5(산돌·곰배·거석·태길·철산) + 보스 마태산(2페이즈 · 월도(언월도)) ·
       제5장 고유 기믹 '가드 파괴 강타 — 회피·파강으로 흘려라' (CRUSH · isCrushHit · resolveIncoming crush 분기) ·
       마태산 대치 컷 · 도감 제5장 6인(30인) · SFX_V5_CLANG 제5장 매핑 · WEAPON_AUDIO 제5장 6인 ·
       SPRITES/SPRITE_ANCHOR 제5장 19포즈 · run.chapter 5 · chapterClear.gangwon · AMBIENT 제5장 (canyon-ember) ·
       2.5D 3층 패럴랙스(PARALLAX) · 챕터별 동적 림라이트(LIGHT) · 일섬/파강 암전 공간 베기(SPACE_CUT) 테이블
   v9: 제4장 경상 (동남 해안 읍성·객사 마당) 6스테이지 — 부하 5(남기·준석·병철·무영·강태) + 보스 도무진(2페이즈 · 두정갑+쌍수도) ·
       제4장 고유 기믹 '4연타 맹공 — 연속 쳐내기 리듬' (RUSH · isRushPattern · rushInfo · rushClearBonus) ·
       도무진 대치 컷 · 도감 제4장 6인(24인) · SFX_V5_CLANG 제4장 매핑 · WEAPON_AUDIO 제4장 6인 ·
       SPRITES/SPRITE_ANCHOR 제4장 19포즈 · run.chapter 4 · chapterClear.gyeongsang · AMBIENT 제4장 (coast-breeze) ·
       bladeCompare (무장 변경 카드 비교 문구)
   v8: 무장 변경 일러스트 3종·카드 UI(WEAPON_ART) · 무기별 척준경 일체형 포즈(쌍단도·예도 HERO_WEAPON_POSES/ANCHOR) ·
       무기별 모션·이펙트 파라미터(WEAPON_MOTION) · 무기별 전용 SFX 7종(SFX_V8 · WEAPON_SFX · sfxDrawFor/sfxSlashFor/sfxClangForWeapon)
   v7: 제3장 전라 (남도 나루터·포구) 6스테이지 — 부하 5(만복·개동·수철·달수·황가) + 보스 장칠복(2페이즈 · 등패+환도) ·
       제3장 고유 기믹 '등패 방어 → 기습 반격' (SHIELD · hasShield · shieldGuardMs · chooseRiposte · shieldDeflect · hissatsu pierce) ·
       장칠복 대치 컷 · 도감 제3장 6인(18인) · SFX_V5_CLANG 제3장 매핑 · WEAPON_AUDIO 제3장 6인 ·
       SPRITES/SPRITE_ANCHOR 제3장 19포즈 · run.chapter 3 · chapterClear.jeolla · AMBIENT 제3장 (새벽 해무·물보라)
   v6.4: 일섬·파진 · 처형 일섬 전용 SFX 타이밍/피치 — sfxV5ForClang('execution') → ult 0.82(처형 전용 묵직한 피치) ·
         ult 1.00(일섬·파진) 공용 · sfxV5BoostFor() 강조 게인(hissatsu·execution 1.20×) · SFX_V5_EMPHASIS
   v6.3: 약점 도감 실전 3줄 다이어트 — CODEX_BRIEF(한 줄 공략 · 핵심 주의 칩) · codexBrief() · codexBadge() · CODEX_T0_HINT
         (기본 카드 3줄 · 전체 ms/고증/기록은 '상세 보기 ▾' 접힘 패널에 그대로 보존 · 데이터 손실 0)
   v6.2: 2.5D 모션 물리(호흡·예비동작·스미어·줌 펀치·연쇄 집중선) · 살아 있는 사극 배경(AMBIENT/ambientSpec/coverPoint) ·
         전투 마무리 납도(納刀) 컷(SHEATH/sheathStepAt/sheathAt/sheathCanSkip) — 순수 헬퍼만 · 신규 이미지 0장 · 세이브 무변
   v6: 제2장 충청 (삼남 대로 주막 거리) 6스테이지 — 부하 5(점돌·만수·용칠·봉구·귀철) + 보스 백창호(2페이즈) ·
       엇박자 페이크(fake: 예고 잠깐 멈칫 → 실제 타격 · telegraphProgress/inFeintHold) · 백창호 대치 컷 ·
       도감 제2장 6인(12인 분리) · SFX_V5_CLANG 제2장 매핑 · WEAPON_AUDIO 제2장 6인 · SPRITES/SPRITE_ANCHOR 제2장 19포즈 ·
       run.chapter · chapterClear.chungcheong
   v5.1: 최종 확정 SFX v5 6종(실제 녹음 무료 폴리 · audio/sfx-*.mp3) 매핑 표 (SFX_V5 · SFX_V5_CLANG · sfxV5ForClang)
   v5: 명검(무기) 3종 해금·고유 초식(조선 환도 발도 일격 · 쌍단도 연환쌍참 · 예도 중검압도) ·
       비기(秘技) 조합 5종(흑선일섬·파산혈검·천뢰연환·부동심법·무영보법) · 악인 약점 도감(0/1/2+ 단계) ·
       세이브 마이그레이션(save.weapon · records.codex · records.weaponUnlocked)
   v4.2: PC 마우스 드래그 인식 — 마우스 18px/터치 24px 스와이프 임계 · ±55° 관대 쳐내기 매칭(isSwipeMatchingParry) ·
         홀드 중 드래그→스와이프 전환(gestureOnRelease 거리 우선) · 150ms 선행 입력 버퍼(swipeLeadOk)
   순수 규칙 모듈 (DOM 없음). 브라우저에서는 window.BK, 테스트에서는 페이지 내 BK로 접근.
   - 방향 쳐내기 판정 / 붉은 강타 회피 / 막기 가드 / 경직 연속 베기 / 일섬·파진
   - 4분면 통합 조작(스와이프 ≥18/24px · 홀드 ≥190ms=막기 · 짧은 탭 해제=회피)
   - 쳐내기 연쇄(기·경직 보너스) / 간발 회피 반격 창(첫 베기 ×1.35) / 연격 마일스톤(×3·×5·×7)
   - 공격 방향별 세분화 모션 포즈(hero parry/slash high·low, enemy attack-high·low)
   - v3.1: 포즈별 불투명 몸통 앵커(SPRITE_ANCHOR) · 3택 특성 21종(검초·신법·내공 각 7종, 초→숙→극)
     · Fisher-Yates 완전 랜덤 드로우(lastOfferIds 회피·분류 쏠림 완화) · 저장·복원
   ========================================================================== */
(function (global) {
  'use strict';
  var BK = global.BK || {};

  BK.VERSION = 1;
  BK.SAVE_KEY = 'baekin.save.v1';
  BK.PREFS_KEY = 'baekin.prefs.v1';
  /* v4: 설정(baekin.prefs.v1) — 소리(muted) + 수묵화 시네마 모드(ink)
     v12.6: 설정 창 안쪽으로 옮긴 사운드 옵션 — 배경음(bgmVol)·효과음(sfxVol) 볼륨 0~1(기본 1 = 기존 음량 그대로) */
  BK.defaultPrefs = function () { return { muted: false, ink: false, bgmVol: 1, sfxVol: 1 }; };
  BK.sanitizePrefs = function (o) {
    var d = BK.defaultPrefs();
    if (!o || typeof o !== 'object') return d;
    d.muted = !!o.muted;
    d.ink = !!o.ink;
    d.bgmVol = clampPrefVol(o.bgmVol, d.bgmVol);
    d.sfxVol = clampPrefVol(o.sfxVol, d.sfxVol);
    return d;
  };
  /* v12.6: 볼륨 값 안전화 — 0~1 밖·문자열·NaN 은 기본값(1)으로. 0 은 정상 값(음소거 대신 볼륨 0). */
  function clampPrefVol(v, dflt) {
    if (v == null || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return Math.min(1, Math.max(0, Math.round(n * 100) / 100));
  }
  BK.togglePref = function (prefs, key) {
    var p = prefs || BK.defaultPrefs();
    p[key] = !p[key];
    return !!p[key];
  };

  /* ---------- 상수 ---------- */
  BK.DIRS = ['L', 'R', 'UL', 'UR', 'LOW', 'THRUST'];
  BK.DIR_TEXT = { L: '좌 베기', R: '우 베기', UL: '좌상 베기', UR: '우상 베기', LOW: '하단 내려베기', THRUST: '찌르기' };
  /* 공격이 들어오는 방향(dir) → 쳐내기에 필요한 스와이프 방향(예고 화살표가 가리키는 방향) */
  BK.PARRY_REQ = { L: 'R', R: 'L', UL: 'DR', UR: 'DL', LOW: 'UP', THRUST: 'H' };
  /* 필요한 스와이프를 허용하는 실제 제스처 방향들 */
  BK.MATCH = { R: ['R'], L: ['L'], DR: ['DR'], DL: ['DL'], UP: ['UP', 'UR', 'UL'], H: ['L', 'R'] };
  BK.REQ_ARROW = { R: '→', L: '←', DR: '↘', DL: '↙', UP: '↑', H: '↔' };
  BK.REQ_TEXT = { R: '오른쪽으로', L: '왼쪽으로', DR: '오른쪽 아래로', DL: '왼쪽 아래로', UP: '위로 쓸어올려', H: '좌우로 쓸어내려' };
  BK.REQ_SHORT = { R: '우로!', L: '좌로!', DR: '우하로!', DL: '좌하로!', UP: '위로!', H: '좌우로!' };

  BK.BASE_SLASH = 10;
  BK.SLASH_CD = 300;
  BK.SLASH_COMBO_STEP = 0.15;
  BK.SLASH_COMBO_MAX = 2.0;
  BK.PARRY_QI = 20;
  BK.DODGE_QI = 12;
  BK.BLOCK_QI = 4;
  BK.GUARD_BASE = 100;
  BK.GUARD_COST_NORMAL = 28;
  BK.GUARD_COST_HEAVY = 60;
  BK.GUARD_REGEN = 18;          // per second
  BK.GUARD_REGEN_DELAY = 900;   // ms
  BK.GRACE_MS = 130;            // 스와이프 접수 유예(공격 순간 이후)
  BK.HITSTOP_MS = 80;
  BK.HISSATSU_BASE = 45;
  BK.HISSATSU_STAGGER = 2200;
  BK.HISSATSU_MS = 900;
  BK.PLAYER_STUN_MS = 800;
  BK.YANGTANG_BASE = 38;
  BK.YANGTANG_MAX = 2;
  BK.PLAYER_MAX_HP = 100;

  /* ---------- v13.2: 순수 균형 게이지(100 → 0 감소형) 처형 일섬 · 파강(破剛) · 보스 대치 컷 · 무기별 타격음 ----------
     균형은 100 에서 시작해 쳐내기·파강·간발 회피 성공마다 깎이고, 0 이 되면 처형 일섬 창이 열린다.
     · 일반 부하(각 장 1~5번): 정확히 2회 (1회당 −50) — 쳐내기 또는 파강
     · 보스(각 장 6번): 보스 특성마다 4회(−25) 또는 5회(−20) — BK.POSTURE_HITS_BOSS 표
     · 간발 회피: 일반 적 −34 (3회면 붕괴 · 쳐내기와 조합도 자연스럽게) · 보스는 1회분과 같은 −25/−20 */
  BK.POSTURE = {
    MAX: 100,
    NORMAL_HITS: 2,                                       // 일반 부하: 쳐내기/파강 2회
    BOSS_DEFAULT_HITS: 4,                                 // 표에 없는 보스 기본값
    TIMED_DODGE: 34,                                      // 간발 회피 −34 (일반 적)
    WINDOW_MS: 2000,                                      // 처형 일섬 찬스 2.0초
    EXEC_BOSS_PCT: 0.30,                                  // 보스 최대 체력의 30%
    EXPIRE_RESET: 100                                     // 찬스를 놓치면 균형이 가득 회복
  };
  /* v13.2: 보스별 균형 붕괴에 필요한 쳐내기/파강 횟수(4 | 5)
     경량·날랜 보스 = 4회(−25) / 중장갑·중량·후반 보스 = 5회(−20) — 도감의 보스 설명과 같은 근거 */
  BK.POSTURE_HITS_BOSS = {
    gwakdusik: 4,     /* 1장 산채 두목 — 예도·큰 환도, 날랜 몸놀림 */
    baekchangho: 4,   /* 2장 왈패 총수 — 편곤·쌍단도, 가벼운 몸 */
    jangchilbok: 5,   /* 3장 밀수꾼 두목 — 등패로 균형을 가리는 수비형 */
    domujin: 5,       /* 4장 세도가 사병장 — 두정갑 중장갑 */
    mataesan: 5,      /* 5장 화적 대장 — 거구 + 월도 중량 */
    eomgitae: 4,      /* 6장 부패 현감 호위장 — 제독검의 날랜 관군 */
    ogyeongsik: 5,    /* 7장 밀무역 결탁 장수 — 두정갑 + 마상월도 */
    seojinhyeok: 5    /* 8장 최종 보스 — 두정 철갑 */
  };
  BK.EXEC_MS = 650;                                       // 처형 일섬 연출 길이
  BK.EXEC_FLOOR_PCT = 0.20;                               // v13.2: 일반 부하의 체력 하한 — 반격 베기·일섬으로는 20% 밑으로 내려가지 않는다 (처형 일섬으로 마무리)
  /* 파강(破剛) 상급 반격: 붉은 강타 충돌 ±220ms에 홀드 해제 — 균형은 쳐내기 1회분과 같다 */
  BK.PAKANG = { WINDOW_MS: 220, HITSTOP_MS: 120, QI: 30, STAGGER_MS: 2200 };
  /* 보스 대치 컷(시네마 레터박스) — 화면을 탭하면 즉시 건너뛰기 */
  BK.DUEL_CUT_MS = 2200;
  BK.DUEL_CUT_SKIP = true;
  /* v11.5 대치 컷 사운드 정렬 — 입장 직후 UI 톡 제거(정적) → 1040ms 에 칼 뽑는 소리(1.15×) → 1090ms 흔들림.
     draw 녹음은 시작 50ms 뒤 초기 마찰, 490ms 뒤 메인 울림이 최고조 → 칼날 시각 효과(1080ms~)와 초기 마찰을 맞춘다. */
  BK.DUEL_CUT_TUNE = { DRAW_AT: 1040, SHAKE_AT: 1090, DRAW_BOOST: 1.15 };
  BK.DUEL_CUT = {
    gwakdusik: {
      boss: '곽두식', role: '산채 두목', weapon: '예도 · 큰 환도',
      bossLine: '이 산채는 내 칼로 세운 곳이다. 선비 주제에 어디 한번 넘어와 봐라.',
      heroName: '척준경', heroLine: '칼은 한 번만 뽑는다. …목을 고르고 가겠다.',
      sfx: '스릉-!'
    },
    /* v6: 제2장 보스 — 왈패 총수 백창호 (편곤 · 쌍단도) */
    baekchangho: {
      boss: '백창호', role: '왈패 총수', weapon: '편곤 · 쌍단도',
      bossLine: '이 주막 거리에서는 내 이름이 곧 법이다. 선비 놈, 어디 한번 넘어와 보던가.',
      heroName: '척준경', heroLine: '엇박으로 놀리는 검이라면, 박자를 먼저 끊겠다.',
      sfx: '스릉-!'
    },
    /* v7: 제3장 보스 — 밀수꾼 두목 장칠복 (등패 · 환도) · 대치 컷에 무기 배지(showWeapon) 표시 */
    jangchilbok: {
      boss: '장칠복', role: '밀수꾼 두목', weapon: '등패 · 환도', showWeapon: true,
      bossLine: '이 포구에서 나가는 배는 모두 내 배다. 선비 새끼, 물고기 밥이 되고 싶은가.',
      heroName: '척준경', heroLine: '등패는 칼을 막아도 숨결은 못 막는다. 기다렸다 단번에 베겠다.',
      sfx: '스릉-!'
    },
    /* v9: 제4장 보스 — 세도가 사병장 도무진 (두정갑 · 쌍수도) · 4연타 맹공 + 2페이즈 */
    domujin: {
      boss: '도무진', role: '세도가 사병장', weapon: '두정갑 · 쌍수도', showWeapon: true,
      bossLine: '대감의 땅에 발을 들였으면 목을 내려놓아라. 네 번을 베어도 내 칼은 끝나지 않는다.',
      heroName: '척준경', heroLine: '네 번의 칼이라면 네 번 다 받아낸다. 리듬이 끊기는 쪽이 지는 법.',
      sfx: '스릉-!'
    },
    /* v10: 제5장 보스 — 화적 대장 마태산 (화적 대장 · 월도) · 가드 파괴 강타 + 2페이즈 */
    mataesan: {
      boss: '마태산', role: '화적 대장', weapon: '월도(언월도)', showWeapon: true,
      bossLine: '태백산 이 골짜기에 발을 들였으면, 도끼와 철퇴에 뼈를 맡겨라. 이 월도는 산을 베던 칼이다.',
      heroName: '척준경', heroLine: '산을 베던 월도라면, 가드로 버티지 않고 흘려서 꺾겠다.',
      sfx: '스릉-!'
    },
    /* v11: 제6장 보스 — 부패 현감 호위장 엄기태 (제독검 · 등패) · 등패 수비 반격 + 2페이즈 */
    eomgitae: {
      boss: '엄기태', role: '부패 현감 호위장', weapon: '제독검 · 등패', showWeapon: true,
      bossLine: '이 관아의 곡식도 은자도 모두 현감 대감의 것이다. 선비 놈, 등패를 뚫지 못하면 제독검에 목을 내어놓아라.',
      heroName: '척준경', heroLine: '등패는 칼을 막아도 제독검은 한 자루뿐. 기다렸다 반격을 받아넘기고 단번에 베겠다.',
      sfx: '스릉-!'
    },
    /* v12: 제7장 보스 — 밀무역 결탁 장수 오경식 (마상월도 · 두정갑) · 긴 리치 큰 원호 베기 + 2페이즈 */
    ogyeongsik: {
      boss: '오경식', role: '밀무역 결탁 장수', weapon: '마상월도 · 두정갑', showWeapon: true,
      bossLine: '국경 너머 장삿길은 내 칼이 지킨다. 압록강 물에 실려 갈 선비 놈, 이름이나 남겨라.',
      heroName: '척준경', heroLine: '긴 자루의 원호라면 안쪽으로 파고들 뿐. 큰 칼은 큰 틈을 남긴다.',
      sfx: '스릉-!'
    },
    /* v12: 제8장 최종 보스 — 탈영 북방 무관 서진혁 (본국검 · 두정 철갑) · 3페이즈 최종 결전 */
    seojinhyeok: {
      boss: '서진혁', role: '탈영 북방 무관', weapon: '본국검 · 두정 철갑', showWeapon: true,
      bossLine: '평안도 너머 이 설산까지 기어오르다니. 북방의 검은 성벽보다 차갑다 — 팔도의 끝을 네 눈으로 보아라.',
      heroName: '척준경', heroLine: '여덟 도의 끝이 여기라면, 여기서 마지막 칼을 뽑겠다. 한 번 더 — 끝까지 받아 넘긴다.',
      sfx: '스릉-!'
    }
  };
  BK.duelCutFor = function (enemyId) { return BK.DUEL_CUT[enemyId] || null; };
  /* 무기별 쳐내기 타격음 프로파일 — WebAudio 합성 파라미터를 무기 물성별로 분리 */
  BK.WEAPON_AUDIO = {
    dolsoe: { id: 'wood', name: '몽둥이', desc: '둔탁한 나무 울림',
      body: { type: 'sine', f0: 190, f1: 62, dur: 0.17, gain: 0.44 },
      noises: [{ dur: 0.09, type: 'lowpass', freq: 760, sweepTo: 280, q: 0.7, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 300, f1: 205, dur: 0.14, gain: 0.16, delay: 0 },
              { type: 'sine', f0: 520, f1: 468, dur: 0.10, gain: 0.07, delay: 0.006 }] },
    chilseong: { id: 'dagger', name: '단도', desc: '짧고 날카로운 금속음',
      body: { type: 'sine', f0: 250, f1: 130, dur: 0.07, gain: 0.16 },
      noises: [{ dur: 0.06, type: 'bandpass', freq: 5600, sweepTo: 3900, q: 2.4, gain: 0.5, delay: 0 }],
      tones: [{ type: 'triangle', f0: 3900, f1: 3820, dur: 0.16, gain: 0.12, delay: 0 },
              { type: 'triangle', f0: 5700, f1: 5600, dur: 0.13, gain: 0.09, delay: 0.004 },
              { type: 'triangle', f0: 7300, f1: 7150, dur: 0.10, gain: 0.06, delay: 0.008 }] },
    seokgu: { id: 'bamboo', name: '죽창', desc: '갈라지는 대나무 마찰+끝 금속음',
      body: { type: 'sine', f0: 220, f1: 92, dur: 0.10, gain: 0.24 },
      noises: [{ dur: 0.055, type: 'bandpass', freq: 1950, sweepTo: 1300, q: 3.2, gain: 0.5, delay: 0 },
               { dur: 0.11, type: 'bandpass', freq: 1250, sweepTo: 2700, q: 1.2, gain: 0.22, delay: 0.012 }],
      tones: [{ type: 'triangle', f0: 2950, f1: 2740, dur: 0.21, gain: 0.11, delay: 0.02 },
              { type: 'triangle', f0: 4420, f1: 4300, dur: 0.13, gain: 0.06, delay: 0.022 }] },
    deokbae: { id: 'hwando', name: '환도', desc: '맑은 쇠울림',
      body: { type: 'sine', f0: 215, f1: 150, dur: 0.13, gain: 0.18 },
      noises: [{ dur: 0.08, type: 'bandpass', freq: 3400, sweepTo: 2350, q: 1.8, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2050, f1: 2020, dur: 0.34, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3070, f1: 3020, dur: 0.31, gain: 0.11, delay: 0.005 },
              { type: 'triangle', f0: 4100, f1: 4030, dur: 0.27, gain: 0.08, delay: 0.01 },
              { type: 'triangle', f0: 5400, f1: 5300, dur: 0.21, gain: 0.05, delay: 0.015 }] },
    chunsam: { id: 'daedo', name: '대도', desc: '굵고 긴 공명',
      body: { type: 'sine', f0: 300, f1: 118, dur: 0.21, gain: 0.36 },
      noises: [{ dur: 0.11, type: 'bandpass', freq: 2500, sweepTo: 1450, q: 1.4, gain: 0.45, delay: 0 }],
      tones: [{ type: 'triangle', f0: 1280, f1: 1250, dur: 0.55, gain: 0.16, delay: 0 },
              { type: 'triangle', f0: 1920, f1: 1880, dur: 0.52, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2560, f1: 2500, dur: 0.46, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 3600, f1: 3520, dur: 0.35, gain: 0.06, delay: 0.018 }] },
    gwakdusik: { id: 'boss', name: '예도 · 큰 환도', desc: '묵직한 저음+쇠 잔향',
      body: { type: 'sine', f0: 150, f1: 48, dur: 0.28, gain: 0.55 },
      noises: [{ dur: 0.12, type: 'lowpass', freq: 1200, sweepTo: 480, q: 0.8, gain: 0.4, delay: 0 },
               { dur: 0.28, type: 'highpass', freq: 4200, q: 0.7, gain: 0.055, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 940, f1: 915, dur: 0.62, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1410, f1: 1380, dur: 0.58, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2120, f1: 2070, dur: 0.50, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 3180, f1: 3110, dur: 0.42, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 92, f1: 45, dur: 0.30, gain: 0.30, delay: 0.01 }] },
    /* v6: 제2장 충청 — 보부상·왈패 무기 물성 (SFX 녹음 로드 실패 시 합성 폴백) */
    jeomdol: { id: 'wood', name: '몽둥이', desc: '둔탁한 나무 울림',
      body: { type: 'sine', f0: 196, f1: 64, dur: 0.17, gain: 0.44 },
      noises: [{ dur: 0.09, type: 'lowpass', freq: 740, sweepTo: 270, q: 0.7, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 290, f1: 200, dur: 0.14, gain: 0.16, delay: 0 },
              { type: 'sine', f0: 510, f1: 458, dur: 0.10, gain: 0.07, delay: 0.006 }] },
    mansu: { id: 'hwando', name: '예도 · 짧은 칼', desc: '짧은 칼날의 맑은 쇠울림',
      body: { type: 'sine', f0: 228, f1: 148, dur: 0.12, gain: 0.20 },
      noises: [{ dur: 0.075, type: 'bandpass', freq: 3600, sweepTo: 2450, q: 1.9, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2180, f1: 2140, dur: 0.30, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3260, f1: 3200, dur: 0.27, gain: 0.10, delay: 0.005 },
              { type: 'triangle', f0: 4350, f1: 4270, dur: 0.22, gain: 0.07, delay: 0.01 }] },
    yongchil: { id: 'dagger', name: '단검', desc: '짧고 날카로운 금속음',
      body: { type: 'sine', f0: 255, f1: 132, dur: 0.07, gain: 0.16 },
      noises: [{ dur: 0.06, type: 'bandpass', freq: 5800, sweepTo: 4050, q: 2.4, gain: 0.5, delay: 0 }],
      tones: [{ type: 'triangle', f0: 4050, f1: 3980, dur: 0.15, gain: 0.12, delay: 0 },
              { type: 'triangle', f0: 5900, f1: 5800, dur: 0.12, gain: 0.09, delay: 0.004 },
              { type: 'triangle', f0: 7500, f1: 7350, dur: 0.10, gain: 0.06, delay: 0.008 }] },
    bonggu: { id: 'pyeongon', name: '편곤', desc: '묵직한 나무몽둥이 + 사슬 쇠울림',
      body: { type: 'sine', f0: 168, f1: 56, dur: 0.24, gain: 0.50 },
      noises: [{ dur: 0.12, type: 'lowpass', freq: 640, sweepTo: 220, q: 0.8, gain: 0.46, delay: 0 },
               { dur: 0.16, type: 'bandpass', freq: 4700, sweepTo: 3900, q: 3.0, gain: 0.16, delay: 0.012 }],
      tones: [{ type: 'triangle', f0: 1760, f1: 1720, dur: 0.22, gain: 0.10, delay: 0.01 },
              { type: 'triangle', f0: 2640, f1: 2590, dur: 0.18, gain: 0.07, delay: 0.014 }] },
    guicheol: { id: 'ssangdando', name: '쌍단도', desc: '두 칼날이 스치는 쌍쇠울림',
      body: { type: 'sine', f0: 210, f1: 150, dur: 0.11, gain: 0.18 },
      noises: [{ dur: 0.07, type: 'bandpass', freq: 3500, sweepTo: 2500, q: 1.8, gain: 0.40, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2120, f1: 2080, dur: 0.30, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 2180, f1: 2130, dur: 0.28, gain: 0.11, delay: 0.018 },
              { type: 'triangle', f0: 3180, f1: 3130, dur: 0.26, gain: 0.09, delay: 0.006 },
              { type: 'triangle', f0: 4260, f1: 4190, dur: 0.22, gain: 0.07, delay: 0.02 }] },
    baekchangho: { id: 'boss', name: '편곤 · 쌍단도', desc: '묵직한 편곤 + 쌍단도 저음 잔향',
      body: { type: 'sine', f0: 146, f1: 46, dur: 0.30, gain: 0.56 },
      noises: [{ dur: 0.13, type: 'lowpass', freq: 1100, sweepTo: 430, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.26, type: 'highpass', freq: 4100, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 910, f1: 880, dur: 0.62, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1380, f1: 1350, dur: 0.57, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2080, f1: 2030, dur: 0.50, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 3120, f1: 3050, dur: 0.42, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 90, f1: 44, dur: 0.32, gain: 0.30, delay: 0.01 }] },
    /* v7: 제3장 전라 — 나루터·포구 밀수꾼 무기 물성 (SFX 녹음 로드 실패 시 합성 폴백) */
    manbok: { id: 'wood', name: '노 · 몽둥이', desc: '젖은 노의 묵직한 나무 울림',
      body: { type: 'sine', f0: 172, f1: 54, dur: 0.22, gain: 0.50 },
      noises: [{ dur: 0.12, type: 'lowpass', freq: 680, sweepTo: 230, q: 0.8, gain: 0.46, delay: 0 }],
      tones: [{ type: 'triangle', f0: 280, f1: 190, dur: 0.18, gain: 0.15, delay: 0 },
              { type: 'sine', f0: 460, f1: 410, dur: 0.12, gain: 0.07, delay: 0.008 }] },
    gaedong: { id: 'hook', name: '갈고리', desc: '쇠 갈고리 끝이 긁히는 금속음',
      body: { type: 'sine', f0: 210, f1: 86, dur: 0.12, gain: 0.26 },
      noises: [{ dur: 0.07, type: 'bandpass', freq: 3100, sweepTo: 2200, q: 2.2, gain: 0.46, delay: 0 }],
      tones: [{ type: 'triangle', f0: 1680, f1: 1620, dur: 0.26, gain: 0.13, delay: 0 },
              { type: 'triangle', f0: 2520, f1: 2440, dur: 0.22, gain: 0.10, delay: 0.006 },
              { type: 'triangle', f0: 3560, f1: 3450, dur: 0.18, gain: 0.07, delay: 0.01 }] },
    sucheol: { id: 'hwando', name: '환도', desc: '맑은 쇠울림',
      body: { type: 'sine', f0: 218, f1: 150, dur: 0.13, gain: 0.18 },
      noises: [{ dur: 0.08, type: 'bandpass', freq: 3450, sweepTo: 2380, q: 1.85, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2080, f1: 2045, dur: 0.34, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3100, f1: 3050, dur: 0.30, gain: 0.11, delay: 0.005 },
              { type: 'triangle', f0: 4150, f1: 4080, dur: 0.26, gain: 0.08, delay: 0.01 },
              { type: 'triangle', f0: 5450, f1: 5350, dur: 0.20, gain: 0.05, delay: 0.015 }] },
    dalsu: { id: 'hwando', name: '등패 · 요도', desc: '등패에 튕기는 둔탁한 나무 울림 + 짧은 칼날',
      body: { type: 'sine', f0: 200, f1: 140, dur: 0.14, gain: 0.20 },
      noises: [{ dur: 0.12, type: 'lowpass', freq: 620, sweepTo: 240, q: 0.8, gain: 0.34, delay: 0 },
               { dur: 0.08, type: 'bandpass', freq: 3200, sweepTo: 2300, q: 1.9, gain: 0.34, delay: 0.01 }],
      tones: [{ type: 'triangle', f0: 1980, f1: 1940, dur: 0.30, gain: 0.12, delay: 0 },
              { type: 'triangle', f0: 2920, f1: 2870, dur: 0.26, gain: 0.09, delay: 0.005 },
              { type: 'triangle', f0: 4020, f1: 3950, dur: 0.20, gain: 0.05, delay: 0.01 }] },
    hwangga: { id: 'ssanggeom', name: '쌍검', desc: '두 직검날이 스치는 날카로운 쌍쇠울림',
      body: { type: 'sine', f0: 232, f1: 156, dur: 0.11, gain: 0.17 },
      noises: [{ dur: 0.07, type: 'bandpass', freq: 3700, sweepTo: 2600, q: 1.8, gain: 0.40, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2280, f1: 2240, dur: 0.28, gain: 0.13, delay: 0 },
              { type: 'triangle', f0: 2340, f1: 2290, dur: 0.26, gain: 0.10, delay: 0.016 },
              { type: 'triangle', f0: 3380, f1: 3330, dur: 0.24, gain: 0.09, delay: 0.006 },
              { type: 'triangle', f0: 4520, f1: 4440, dur: 0.20, gain: 0.06, delay: 0.02 }] },
    jangchilbok: { id: 'boss', name: '등패 · 환도', desc: '등패의 묵직한 저음 + 환도 쇠 잔향',
      body: { type: 'sine', f0: 142, f1: 46, dur: 0.30, gain: 0.56 },
      noises: [{ dur: 0.13, type: 'lowpass', freq: 1040, sweepTo: 420, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.26, type: 'highpass', freq: 4050, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 900, f1: 870, dur: 0.62, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1360, f1: 1330, dur: 0.58, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2050, f1: 2000, dur: 0.50, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 3090, f1: 3020, dur: 0.42, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 88, f1: 42, dur: 0.32, gain: 0.30, delay: 0.01 }] },
    /* v9: 제4장 경상 — 읍성 탈영병·왜구 잔당·세도가 사병 무기 물성 (SFX 녹음 로드 실패 시 합성 폴백) */
    namgi: { id: 'hwando', name: '환도', desc: '맑은 쇠울림',
      body: { type: 'sine', f0: 222, f1: 152, dur: 0.13, gain: 0.18 },
      noises: [{ dur: 0.08, type: 'bandpass', freq: 3500, sweepTo: 2400, q: 1.85, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2100, f1: 2060, dur: 0.34, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3150, f1: 3090, dur: 0.30, gain: 0.11, delay: 0.005 },
              { type: 'triangle', f0: 4200, f1: 4120, dur: 0.26, gain: 0.08, delay: 0.01 },
              { type: 'triangle', f0: 5500, f1: 5400, dur: 0.20, gain: 0.05, delay: 0.015 }] },
    junseok: { id: 'ssangdando', name: '쌍단도', desc: '가볍고 빠른 두 칼날 쇠울림',
      body: { type: 'sine', f0: 240, f1: 165, dur: 0.10, gain: 0.17 },
      noises: [{ dur: 0.065, type: 'bandpass', freq: 3950, sweepTo: 2800, q: 1.9, gain: 0.40, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2380, f1: 2330, dur: 0.26, gain: 0.13, delay: 0 },
              { type: 'triangle', f0: 2440, f1: 2380, dur: 0.24, gain: 0.10, delay: 0.016 },
              { type: 'triangle', f0: 3480, f1: 3410, dur: 0.22, gain: 0.08, delay: 0.006 }] },
    byeongcheol: { id: 'hyeopdo', name: '협도', desc: '넓은 외날이 묵직하게 울리는 소리',
      body: { type: 'sine', f0: 176, f1: 70, dur: 0.24, gain: 0.48 },
      noises: [{ dur: 0.11, type: 'bandpass', freq: 1900, sweepTo: 1100, q: 1.3, gain: 0.44, delay: 0 },
               { dur: 0.22, type: 'highpass', freq: 3600, q: 0.7, gain: 0.05, delay: 0.018 }],
      tones: [{ type: 'triangle', f0: 1240, f1: 1205, dur: 0.52, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1860, f1: 1810, dur: 0.48, gain: 0.11, delay: 0.006 },
              { type: 'triangle', f0: 2520, f1: 2460, dur: 0.40, gain: 0.08, delay: 0.012 }] },
    muyeong: { id: 'yedo', name: '예도', desc: '대장검의 깊고 긴 쇠울림',
      body: { type: 'sine', f0: 158, f1: 58, dur: 0.27, gain: 0.52 },
      noises: [{ dur: 0.12, type: 'lowpass', freq: 1300, sweepTo: 500, q: 0.8, gain: 0.40, delay: 0 },
               { dur: 0.26, type: 'highpass', freq: 3900, q: 0.7, gain: 0.05, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 980, f1: 950, dur: 0.60, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1450, f1: 1410, dur: 0.55, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2140, f1: 2090, dur: 0.47, gain: 0.08, delay: 0.012 },
              { type: 'sine', f0: 96, f1: 46, dur: 0.30, gain: 0.28, delay: 0.01 }] },
    gangtae: { id: 'jangchang', name: '장창', desc: '긴 나무 자루가 울리고 창날이 잦아드는 소리',
      body: { type: 'sine', f0: 168, f1: 62, dur: 0.20, gain: 0.42 },
      noises: [{ dur: 0.10, type: 'lowpass', freq: 700, sweepTo: 250, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.08, type: 'bandpass', freq: 2900, sweepTo: 2050, q: 2.2, gain: 0.34, delay: 0.006 }],
      tones: [{ type: 'triangle', f0: 2620, f1: 2480, dur: 0.30, gain: 0.12, delay: 0.012 },
              { type: 'triangle', f0: 3880, f1: 3710, dur: 0.22, gain: 0.08, delay: 0.016 },
              { type: 'sine', f0: 330, f1: 190, dur: 0.16, gain: 0.14, delay: 0 }] },
    domujin: { id: 'boss', name: '두정갑 · 쌍수도', desc: '두 자루 장도의 겹친 쇠울림 + 갑주 저음',
      body: { type: 'sine', f0: 136, f1: 44, dur: 0.31, gain: 0.58 },
      noises: [{ dur: 0.13, type: 'lowpass', freq: 1000, sweepTo: 400, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.28, type: 'highpass', freq: 3900, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 860, f1: 830, dur: 0.64, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1300, f1: 1265, dur: 0.60, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 1970, f1: 1910, dur: 0.52, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 2980, f1: 2900, dur: 0.44, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 84, f1: 40, dur: 0.34, gain: 0.32, delay: 0.01 }] },
    /* v10: 제5장 강원 — 화적 무기 물성 (SFX 녹음 로드 실패 시 합성 폴백) — 나무도끼·큰도끼·철퇴·협도·쌍수도·월도 */
    sandol: { id: 'wood', name: '나무도끼', desc: '도끼날이 나무 자루에 박히는 둔탁한 울림',
      body: { type: 'sine', f0: 188, f1: 64, dur: 0.17, gain: 0.44 },
      noises: [{ dur: 0.09, type: 'lowpass', freq: 780, sweepTo: 290, q: 0.7, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 310, f1: 210, dur: 0.14, gain: 0.16, delay: 0 },
              { type: 'sine', f0: 530, f1: 470, dur: 0.10, gain: 0.07, delay: 0.006 },
              { type: 'triangle', f0: 760, f1: 690, dur: 0.09, gain: 0.05, delay: 0.01 }] },
    gombae: { id: 'wood', name: '큰도끼', desc: '무거운 큰도끼가 장작에 찍히는 낮고 깊은 울림',
      body: { type: 'sine', f0: 162, f1: 52, dur: 0.21, gain: 0.50 },
      noises: [{ dur: 0.11, type: 'lowpass', freq: 680, sweepTo: 220, q: 0.7, gain: 0.44, delay: 0 }],
      tones: [{ type: 'triangle', f0: 268, f1: 178, dur: 0.17, gain: 0.17, delay: 0 },
              { type: 'sine', f0: 462, f1: 408, dur: 0.12, gain: 0.08, delay: 0.006 },
              { type: 'triangle', f0: 690, f1: 624, dur: 0.10, gain: 0.05, delay: 0.01 }] },
    geoseok: { id: 'iron', name: '철퇴', desc: '철퇴 머리가 부딪히는 묵직한 쇠 저음 + 둔탁한 잔향',
      body: { type: 'sine', f0: 128, f1: 42, dur: 0.30, gain: 0.58 },
      noises: [{ dur: 0.14, type: 'lowpass', freq: 900, sweepTo: 340, q: 0.8, gain: 0.44, delay: 0 },
               { dur: 0.24, type: 'highpass', freq: 3600, q: 0.7, gain: 0.05, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 760, f1: 730, dur: 0.60, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1160, f1: 1120, dur: 0.55, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 1780, f1: 1720, dur: 0.46, gain: 0.09, delay: 0.012 },
              { type: 'sine', f0: 78, f1: 38, dur: 0.34, gain: 0.32, delay: 0.01 }] },
    taegil: { id: 'hyeopdo', name: '협도', desc: '넓은 외날이 묵직하게 울리는 소리',
      body: { type: 'sine', f0: 174, f1: 68, dur: 0.24, gain: 0.48 },
      noises: [{ dur: 0.11, type: 'bandpass', freq: 1880, sweepTo: 1080, q: 1.3, gain: 0.44, delay: 0 },
               { dur: 0.22, type: 'highpass', freq: 3550, q: 0.7, gain: 0.05, delay: 0.018 }],
      tones: [{ type: 'triangle', f0: 1220, f1: 1185, dur: 0.52, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1830, f1: 1780, dur: 0.48, gain: 0.11, delay: 0.006 },
              { type: 'triangle', f0: 2490, f1: 2430, dur: 0.40, gain: 0.08, delay: 0.012 }] },
    cheolsan: { id: 'ssangsudo', name: '쌍수도', desc: '두 장도 날이 엇갈려 우는 겹친 쇠울림',
      body: { type: 'sine', f0: 210, f1: 128, dur: 0.16, gain: 0.26 },
      noises: [{ dur: 0.09, type: 'bandpass', freq: 3100, sweepTo: 2050, q: 1.7, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 1720, f1: 1690, dur: 0.46, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1770, f1: 1720, dur: 0.42, gain: 0.11, delay: 0.014 },
              { type: 'triangle', f0: 2580, f1: 2530, dur: 0.38, gain: 0.10, delay: 0.006 },
              { type: 'triangle', f0: 3430, f1: 3370, dur: 0.30, gain: 0.06, delay: 0.02 }] },
    mataesan: { id: 'woldo', name: '월도(언월도)', desc: '큰 초승달 날의 낮고 긴 울림 + 화적 대장의 공명',
      body: { type: 'sine', f0: 134, f1: 44, dur: 0.32, gain: 0.60 },
      noises: [{ dur: 0.14, type: 'lowpass', freq: 980, sweepTo: 380, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.28, type: 'highpass', freq: 3800, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 820, f1: 790, dur: 0.66, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1250, f1: 1215, dur: 0.62, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 1900, f1: 1840, dur: 0.54, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 2880, f1: 2800, dur: 0.44, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 82, f1: 38, dur: 0.34, gain: 0.32, delay: 0.01 }] },
    /* v11: 제6장 황해 — 관군·관아 무기 물성 (SFX 녹음 로드 실패 시 합성 폴백) — 육모방망이·장창·예도·협도·등패+환도·제독검+등패 */
    chilbok: { id: 'yungmo', name: '육모방망이', desc: '육각 쇠몽둥이가 둔탁하게 울리는 소리',
      body: { type: 'sine', f0: 180, f1: 60, dur: 0.19, gain: 0.48 },
      noises: [{ dur: 0.10, type: 'lowpass', freq: 720, sweepTo: 250, q: 0.7, gain: 0.44, delay: 0 }],
      tones: [{ type: 'triangle', f0: 440, f1: 360, dur: 0.15, gain: 0.13, delay: 0 },
              { type: 'sine', f0: 310, f1: 205, dur: 0.14, gain: 0.14, delay: 0.005 },
              { type: 'triangle', f0: 690, f1: 620, dur: 0.10, gain: 0.06, delay: 0.01 }] },
    duchil: { id: 'jangchang', name: '장창', desc: '긴 창대가 울리고 창날이 잦아드는 소리',
      body: { type: 'sine', f0: 170, f1: 64, dur: 0.20, gain: 0.42 },
      noises: [{ dur: 0.10, type: 'lowpass', freq: 690, sweepTo: 250, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.08, type: 'bandpass', freq: 2850, sweepTo: 2000, q: 2.2, gain: 0.34, delay: 0.006 }],
      tones: [{ type: 'triangle', f0: 2580, f1: 2440, dur: 0.30, gain: 0.12, delay: 0.012 },
              { type: 'triangle', f0: 3820, f1: 3650, dur: 0.22, gain: 0.08, delay: 0.016 },
              { type: 'sine', f0: 325, f1: 190, dur: 0.16, gain: 0.14, delay: 0 }] },
    sangho: { id: 'yedo', name: '예도', desc: '대장검의 깊고 긴 쇠울림',
      body: { type: 'sine', f0: 196, f1: 108, dur: 0.18, gain: 0.28 },
      noises: [{ dur: 0.10, type: 'bandpass', freq: 2900, sweepTo: 1850, q: 1.6, gain: 0.44, delay: 0 }],
      tones: [{ type: 'triangle', f0: 1560, f1: 1530, dur: 0.50, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 2340, f1: 2290, dur: 0.46, gain: 0.11, delay: 0.006 },
              { type: 'triangle', f0: 3120, f1: 3060, dur: 0.40, gain: 0.08, delay: 0.012 }] },
    taesik: { id: 'hyeopdo', name: '협도', desc: '넓은 외날이 묵직하게 울리는 소리',
      body: { type: 'sine', f0: 174, f1: 68, dur: 0.24, gain: 0.48 },
      noises: [{ dur: 0.11, type: 'bandpass', freq: 1880, sweepTo: 1080, q: 1.3, gain: 0.44, delay: 0 },
               { dur: 0.22, type: 'highpass', freq: 3550, q: 0.7, gain: 0.05, delay: 0.018 }],
      tones: [{ type: 'triangle', f0: 1220, f1: 1185, dur: 0.52, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1830, f1: 1780, dur: 0.48, gain: 0.11, delay: 0.006 },
              { type: 'triangle', f0: 2490, f1: 2430, dur: 0.40, gain: 0.08, delay: 0.012 }] },
    jaedeok: { id: 'deungpae', name: '등패 · 환도', desc: '등나무 방패가 튕겨 내는 둔탁한 울림 + 환도 쇠소리',
      body: { type: 'sine', f0: 210, f1: 118, dur: 0.18, gain: 0.30 },
      noises: [{ dur: 0.09, type: 'lowpass', freq: 940, sweepTo: 380, q: 0.9, gain: 0.40, delay: 0 },
               { dur: 0.08, type: 'bandpass', freq: 3300, sweepTo: 2400, q: 1.8, gain: 0.34, delay: 0.004 }],
      tones: [{ type: 'triangle', f0: 1980, f1: 1950, dur: 0.34, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 2960, f1: 2910, dur: 0.30, gain: 0.10, delay: 0.005 },
              { type: 'sine', f0: 320, f1: 170, dur: 0.18, gain: 0.16, delay: 0 }] },
    eomgitae: { id: 'jedokgeom', name: '제독검 · 등패', desc: '곧은 제독검의 맑고 긴 공명 + 등패의 낮은 울림',
      body: { type: 'sine', f0: 140, f1: 46, dur: 0.32, gain: 0.60 },
      noises: [{ dur: 0.14, type: 'lowpass', freq: 960, sweepTo: 380, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.28, type: 'highpass', freq: 3900, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 880, f1: 850, dur: 0.68, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1340, f1: 1300, dur: 0.64, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2040, f1: 1980, dur: 0.56, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 3080, f1: 3000, dur: 0.46, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 84, f1: 40, dur: 0.34, gain: 0.32, delay: 0.01 }] },
    /* v12: 제7장 평안 — 국경 군병·장수 무기 물성 (SFX 녹음 로드 실패 시 합성 폴백) — 장창·편곤·환도·협도·월도·마상월도 */
    deokman: { id: 'jangchang', name: '장창', desc: '긴 창대가 울리고 창날이 잦아드는 소리',
      body: { type: 'sine', f0: 170, f1: 64, dur: 0.20, gain: 0.42 },
      noises: [{ dur: 0.10, type: 'lowpass', freq: 690, sweepTo: 250, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.08, type: 'bandpass', freq: 2880, sweepTo: 2020, q: 2.2, gain: 0.34, delay: 0.006 }],
      tones: [{ type: 'triangle', f0: 2620, f1: 2480, dur: 0.30, gain: 0.12, delay: 0.012 },
              { type: 'triangle', f0: 3890, f1: 3700, dur: 0.22, gain: 0.08, delay: 0.016 },
              { type: 'sine', f0: 318, f1: 186, dur: 0.16, gain: 0.14, delay: 0 }] },
    seonggu: { id: 'pyeongon', name: '편곤', desc: '묵직한 나무몽둥이 + 사슬 쇠울림',
      body: { type: 'sine', f0: 186, f1: 70, dur: 0.18, gain: 0.42 },
      noises: [{ dur: 0.10, type: 'lowpass', freq: 820, sweepTo: 300, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.07, type: 'bandpass', freq: 3100, sweepTo: 2300, q: 2.4, gain: 0.24, delay: 0.01 }],
      tones: [{ type: 'triangle', f0: 640, f1: 560, dur: 0.16, gain: 0.2, delay: 0 },
              { type: 'triangle', f0: 1420, f1: 1350, dur: 0.20, gain: 0.10, delay: 0.006 },
              { type: 'sine', f0: 290, f1: 180, dur: 0.14, gain: 0.15, delay: 0 }] },
    gwangsu: { id: 'hwando', name: '환도', desc: '맑은 쇠울림',
      body: { type: 'sine', f0: 215, f1: 150, dur: 0.13, gain: 0.18 },
      noises: [{ dur: 0.08, type: 'bandpass', freq: 3450, sweepTo: 2400, q: 1.8, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2090, f1: 2050, dur: 0.34, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3120, f1: 3060, dur: 0.31, gain: 0.11, delay: 0.005 },
              { type: 'triangle', f0: 4160, f1: 4080, dur: 0.27, gain: 0.08, delay: 0.01 }] },
    mincheol: { id: 'hyeopdo', name: '협도', desc: '넓은 외날이 묵직하게 울리는 소리',
      body: { type: 'sine', f0: 172, f1: 66, dur: 0.24, gain: 0.48 },
      noises: [{ dur: 0.11, type: 'bandpass', freq: 1840, sweepTo: 1040, q: 1.3, gain: 0.44, delay: 0 },
               { dur: 0.22, type: 'highpass', freq: 3500, q: 0.7, gain: 0.05, delay: 0.018 }],
      tones: [{ type: 'triangle', f0: 1180, f1: 1145, dur: 0.52, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1770, f1: 1720, dur: 0.48, gain: 0.11, delay: 0.006 },
              { type: 'triangle', f0: 2410, f1: 2350, dur: 0.40, gain: 0.08, delay: 0.012 }] },
    hyeokjin: { id: 'woldo', name: '월도', desc: '큰 언월도가 무겁게 휘몰아 울리는 소리',
      body: { type: 'sine', f0: 150, f1: 52, dur: 0.30, gain: 0.56 },
      noises: [{ dur: 0.13, type: 'lowpass', freq: 1050, sweepTo: 420, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.26, type: 'highpass', freq: 3300, q: 0.7, gain: 0.055, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 1010, f1: 980, dur: 0.62, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1520, f1: 1470, dur: 0.58, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2280, f1: 2210, dur: 0.50, gain: 0.08, delay: 0.012 },
              { type: 'sine', f0: 90, f1: 44, dur: 0.32, gain: 0.30, delay: 0.01 }] },
    ogyeongsik: { id: 'masangwoldo', name: '마상월도 · 두정갑', desc: '긴 마상월도의 묵직한 쇠울림 + 두정갑의 낮은 울림',
      body: { type: 'sine', f0: 136, f1: 44, dur: 0.34, gain: 0.62 },
      noises: [{ dur: 0.15, type: 'lowpass', freq: 980, sweepTo: 360, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.30, type: 'highpass', freq: 3100, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 840, f1: 810, dur: 0.72, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1270, f1: 1230, dur: 0.68, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 1930, f1: 1870, dur: 0.58, gain: 0.09, delay: 0.012 },
              { type: 'sine', f0: 80, f1: 38, dur: 0.36, gain: 0.34, delay: 0.01 }] },
    /* v12: 제8장 함경 — 북방 군병·무관 무기 물성 — 환도·쌍검·장창·본국검·쌍수도·본국검+두정 철갑 */
    yongpal: { id: 'hwando', name: '환도', desc: '맑은 쇠울림 (찬 공기)',
      body: { type: 'sine', f0: 222, f1: 152, dur: 0.13, gain: 0.18 },
      noises: [{ dur: 0.08, type: 'bandpass', freq: 3520, sweepTo: 2480, q: 1.8, gain: 0.42, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2140, f1: 2100, dur: 0.34, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3200, f1: 3140, dur: 0.31, gain: 0.11, delay: 0.005 },
              { type: 'triangle', f0: 4260, f1: 4180, dur: 0.27, gain: 0.08, delay: 0.01 }] },
    myeongho: { id: 'ssanggeom', name: '쌍검', desc: '두 자루 쇠검이 가볍게 맞부딪히는 울림',
      body: { type: 'sine', f0: 232, f1: 140, dur: 0.11, gain: 0.20 },
      noises: [{ dur: 0.07, type: 'bandpass', freq: 3900, sweepTo: 2900, q: 2.0, gain: 0.44, delay: 0 }],
      tones: [{ type: 'triangle', f0: 2480, f1: 2440, dur: 0.30, gain: 0.14, delay: 0 },
              { type: 'triangle', f0: 3720, f1: 3650, dur: 0.27, gain: 0.10, delay: 0.004 },
              { type: 'triangle', f0: 4980, f1: 4880, dur: 0.22, gain: 0.07, delay: 0.008 }] },
    daeseong: { id: 'jangchang', name: '장창', desc: '긴 창대가 울리고 창날이 잦아드는 소리',
      body: { type: 'sine', f0: 164, f1: 60, dur: 0.21, gain: 0.44 },
      noises: [{ dur: 0.10, type: 'lowpass', freq: 660, sweepTo: 240, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.08, type: 'bandpass', freq: 2760, sweepTo: 1940, q: 2.2, gain: 0.34, delay: 0.006 }],
      tones: [{ type: 'triangle', f0: 2500, f1: 2360, dur: 0.30, gain: 0.12, delay: 0.012 },
              { type: 'triangle', f0: 3700, f1: 3520, dur: 0.22, gain: 0.08, delay: 0.016 },
              { type: 'sine', f0: 310, f1: 180, dur: 0.16, gain: 0.14, delay: 0 }] },
    cheolmin: { id: 'bongukgeom', name: '본국검', desc: '곧은 양날 본국검의 맑고 단단한 공명',
      body: { type: 'sine', f0: 190, f1: 96, dur: 0.20, gain: 0.30 },
      noises: [{ dur: 0.10, type: 'bandpass', freq: 3300, sweepTo: 2200, q: 1.7, gain: 0.44, delay: 0 }],
      tones: [{ type: 'triangle', f0: 1720, f1: 1690, dur: 0.48, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 2580, f1: 2530, dur: 0.44, gain: 0.11, delay: 0.006 },
              { type: 'triangle', f0: 3440, f1: 3380, dur: 0.38, gain: 0.08, delay: 0.012 }] },
    hojin: { id: 'ssangsudo', name: '쌍수도', desc: '긴 장도가 두 손으로 무겁게 울리는 소리',
      body: { type: 'sine', f0: 158, f1: 58, dur: 0.28, gain: 0.52 },
      noises: [{ dur: 0.12, type: 'lowpass', freq: 1120, sweepTo: 460, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.26, type: 'highpass', freq: 3400, q: 0.7, gain: 0.055, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 1100, f1: 1068, dur: 0.60, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1650, f1: 1600, dur: 0.56, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2480, f1: 2410, dur: 0.48, gain: 0.08, delay: 0.012 },
              { type: 'sine', f0: 94, f1: 46, dur: 0.32, gain: 0.30, delay: 0.01 }] },
    seojinhyeok: { id: 'bongukgeom', name: '본국검 · 두정 철갑', desc: '곧은 본국검의 단단한 공명 + 두정 철갑의 묵직한 울림',
      body: { type: 'sine', f0: 134, f1: 42, dur: 0.34, gain: 0.62 },
      noises: [{ dur: 0.14, type: 'lowpass', freq: 1000, sweepTo: 380, q: 0.8, gain: 0.42, delay: 0 },
               { dur: 0.30, type: 'highpass', freq: 3600, q: 0.7, gain: 0.06, delay: 0.02 }],
      tones: [{ type: 'triangle', f0: 900, f1: 870, dur: 0.70, gain: 0.15, delay: 0 },
              { type: 'triangle', f0: 1360, f1: 1320, dur: 0.66, gain: 0.12, delay: 0.006 },
              { type: 'triangle', f0: 2080, f1: 2020, dur: 0.56, gain: 0.09, delay: 0.012 },
              { type: 'triangle', f0: 3120, f1: 3040, dur: 0.46, gain: 0.06, delay: 0.018 },
              { type: 'sine', f0: 82, f1: 38, dur: 0.36, gain: 0.34, delay: 0.01 }] }
  };
  BK.DEFAULT_WEAPON_AUDIO = BK.WEAPON_AUDIO.deokbae;
  BK.weaponAudioFor = function (enemyId) { return BK.WEAPON_AUDIO[enemyId] || BK.DEFAULT_WEAPON_AUDIO; };

  /* ---------- v5.1: 최종 확정 SFX v5 6종 (사용자 청취·검수 승인 실제 녹음 무료 폴리) ----------
     파일: audio/sfx-*.mp3 (원본 downloads/audio-candidates/sfx-v5/final/ 그대로 · 재인코딩 없음)
     · draw   → 발도: 스테이지 시작 인트로 · 보스(곽두식) 대치 컷 발도 sheen(1060ms) 시점
     · hwando → 환도·칼 계열 쳐내기: 덕배(1.00) · 칠성 단도(1.15) · 춘삼 대도(0.88) · 쌍단도(1.00)
     · club   → 몽둥이·죽창 계열 쳐내기: 돌쇠(1.00) · 석구 죽창(1.08)
     · boss   → 곽두식 예도 쳐내기 (1.00)
     · ult    → 일섬·파진(破陣) 필살기(1.00) · 처형 일섬(0.82 묵직한 피치) 공용 (5.2kHz -4.8dB 최종 확정본 · v6.4)
     · pakang → 파강(破剛) 상급 반격 성공
     로드 실패 시 combat.js Sfx 가 기존 합성 프로파일(WEAPON_AUDIO)로 조용히 폴백한다. */
  BK.SFX_V5 = {
    draw:   { id: 'draw',   src: 'audio/sfx-1-draw.mp3',         file: 'baekin-sfx-v5-1-draw.mp3',         label: '발도',                   dur: 1.08, bytes: 27628 },
    hwando: { id: 'hwando', src: 'audio/sfx-2-clang-hwando.mp3', file: 'baekin-sfx-v5-2-clang-hwando.mp3', label: '환도·칼 계열 쳐내기',   dur: 0.55, bytes: 15089 },
    club:   { id: 'club',   src: 'audio/sfx-3-clang-club.mp3',   file: 'baekin-sfx-v5-3-clang-club.mp3',   label: '몽둥이·죽창 계열 쳐내기', dur: 0.28, bytes: 8193 },
    boss:   { id: 'boss',   src: 'audio/sfx-4-clang-boss.mp3',   file: 'baekin-sfx-v5-4-clang-boss.mp3',   label: '곽두식 예도 쳐내기',     dur: 1.28, bytes: 32016 },
    ult:    { id: 'ult',    src: 'audio/sfx-5-ult-slash.mp3',    file: 'baekin-sfx-v5-5-ult-slash.mp3',    label: '일섬·파진 · 처형 일섬 필살기', dur: 1.02, bytes: 26374 },
    pakang: { id: 'pakang', src: 'audio/sfx-6-pakang.mp3',       file: 'baekin-sfx-v5-6-pakang.mp3',       label: '파강(破剛) 상급 반격',   dur: 0.88, bytes: 22612 }
  };
  BK.SFX_V5_KEYS = ['draw', 'hwando', 'club', 'boss', 'ult', 'pakang'];
  /* 적 id → 쳐내기 녹음 key + playbackRate 피치 변주 */
  BK.SFX_V5_CLANG = {
    dolsoe:    { key: 'club',   rate: 1.00 },
    seokgu:    { key: 'club',   rate: 1.08 },
    chilseong: { key: 'hwando', rate: 1.15 },
    deokbae:   { key: 'hwando', rate: 1.00 },
    chunsam:   { key: 'hwando', rate: 0.88 },
    gwakdusik: { key: 'boss',   rate: 1.00 },
    /* v6: 제2장 충청 — 점돌·봉구(club) / 만수·용칠·귀철(hwando 피치 변주) / 백창호(boss) */
    jeomdol:     { key: 'club',   rate: 1.00 },
    mansu:       { key: 'hwando', rate: 0.96 },
    yongchil:    { key: 'hwando', rate: 1.18 },
    bonggu:      { key: 'club',   rate: 0.86 },
    guicheol:    { key: 'hwando', rate: 1.08 },
    baekchangho: { key: 'boss',   rate: 1.00 },
    /* v7: 제3장 전라 — 만복·개동·수철·달수·황가(hwando/club 변주) · 장칠복(boss) */
    manbok:       { key: 'club',   rate: 0.94 },
    gaedong:      { key: 'hwando', rate: 1.12 },
    sucheol:      { key: 'hwando', rate: 1.00 },
    dalsu:        { key: 'hwando', rate: 0.92 },
    hwangga:      { key: 'hwando', rate: 1.16 },
    jangchilbok:  { key: 'boss',   rate: 1.00 },
    /* v9: 제4장 경상 — 남기(hwando) · 준석(s_clang) · 병철(hwando) · 무영(y_clang) · 강태(club) · 도무진(boss) */
    namgi:        { key: 'hwando',  rate: 1.06 },
    junseok:      { key: 's_clang', rate: 0.94 },
    byeongcheol:  { key: 'hwando',  rate: 0.90 },
    muyeong:      { key: 'y_clang', rate: 1.00 },
    gangtae:      { key: 'club',    rate: 0.92 },
    domujin:      { key: 'boss',    rate: 1.00 },
    /* v10: 제5장 강원 — 산돌(club) · 곰배(club) · 거석(boss) · 태길(hwando) · 철산(s_clang) · 마태산(boss) */
    sandol:       { key: 'club',    rate: 1.05 },
    gombae:       { key: 'club',    rate: 0.84 },
    geoseok:      { key: 'boss',    rate: 1.10 },
    taegil:       { key: 'hwando',  rate: 0.85 },
    cheolsan:     { key: 's_clang', rate: 0.88 },
    mataesan:     { key: 'boss',    rate: 0.94 },
    /* v11: 제6장 황해 — 칠복(club) · 두칠(club) · 상호(y_clang) · 태식(hwando) · 재덕(hwando) · 엄기태(boss) */
    chilbok:      { key: 'club',    rate: 0.96 },
    duchil:       { key: 'club',    rate: 0.90 },
    sangho:       { key: 'y_clang', rate: 0.92 },
    taesik:       { key: 'hwando',  rate: 0.88 },
    jaedeok:      { key: 'hwando',  rate: 1.02 },
    eomgitae:     { key: 'boss',    rate: 1.02 },
    /* v12: 제7장 평안 — 덕만(club) · 성구(club) · 광수(hwando) · 민철(hwando) · 혁진(boss) · 오경식(boss) */
    deokman:      { key: 'club',    rate: 0.92 },
    seonggu:      { key: 'club',    rate: 0.88 },
    gwangsu:      { key: 'hwando',  rate: 1.00 },
    mincheol:     { key: 'hwando',  rate: 0.86 },
    hyeokjin:     { key: 'boss',    rate: 1.08 },
    ogyeongsik:   { key: 'boss',    rate: 0.96 },
    /* v12: 제8장 함경 — 용팔(hwando) · 명호(s_clang) · 대성(club) · 철민(y_clang) · 호진(boss) · 서진혁(boss) */
    yongpal:      { key: 'hwando',  rate: 1.04 },
    myeongho:     { key: 's_clang', rate: 0.92 },
    daeseong:     { key: 'club',    rate: 0.86 },
    cheolmin:     { key: 'y_clang', rate: 1.04 },
    hojin:        { key: 'boss',    rate: 1.12 },
    seojinhyeok:  { key: 'boss',    rate: 0.90 }
  };
  BK.sfxV5ClangFor = function (enemyId) {
    var m = BK.SFX_V5_CLANG[enemyId];
    return m ? { key: m.key, rate: m.rate } : { key: 'hwando', rate: 1.00 };
  };
  /* Sfx.clang(lvl, enemyId, kind) → 어떤 v5 녹음을 쓸지
     (pakang·hissatsu·execution 은 전용 녹음, 그 외는 무기별 쳐내기)
     v6.4: hissatsu → ult 1.00(일섬·파진) · execution → ult 0.82(처형 전용 묵직한 피치 · 0.80~0.85 범위) */
  BK.sfxV5ForClang = function (kind, enemyId) {
    if (kind === 'clash') return { key: 'pakang', rate: 1.00 };
    if (kind === 'pakang') return { key: 'pakang', rate: 1.00 };
    if (kind === 'hissatsu') return { key: 'ult', rate: 1.00 };
    if (kind === 'execution') return { key: 'ult', rate: 0.82 };
    return BK.sfxV5ClangFor(enemyId);
  };
  /* v6.4: 일섬·파진 · 처형 일섬(ult)만 가볍게 강조하는 게인 배수 — 나머지는 1.00
     근거: ult 원본 피크 -2.57dB(0.744) × 1.20 = -0.99dBFS(소스 기준 < 0dBFS) → 마스터 0.30 × 1.20 = 0.36, 합산 출력 피크 0.268 로 클리핑 0
     BGM(0.30 · 평균 -18dB) 대비 ult 본체 RMS 가 약 +10dB 로 또렷하게 들리며 과하지 않게 절제(1.15~1.25 범위) */
  BK.SFX_V5_EMPHASIS = { hissatsu: 1.20, execution: 1.20, clash: 1.15 };   /* v11.5: 力鬪 성공 쇳소리 1.15× 강조 */
  BK.sfxV5BoostFor = function (kind) {
    return (kind === 'hissatsu' || kind === 'execution' || kind === 'clash') ? BK.SFX_V5_EMPHASIS[kind] : 1.00;
  };
  BK.V64 = 'v6.4';
  BK.V7 = 'v7';
  BK.V8 = 'v8';
  BK.V9 = 'v9';
  BK.V10 = 'v10';
  BK.V11 = 'v11';
  BK.V114 = 'v11.4';
  BK.V115 = 'v11.5';
  BK.V12 = 'v12';
  BK.V125 = 'v12.5';
  BK.V126 = 'v12.6';
  BK.V1261 = 'v12.6.1';   /* v12.6.1: 상단 설정 = 톱니바퀴 SVG · 수묵 한글만 · 배경음 BGM 표기 */
  BK.V1262 = 'v12.6.2';   /* v12.6.2: 첫 체험 튜토리얼 — 첫 3회 예고 슬로우 체험 · 상황형 1줄 · 설정 다시 보기 */
  BK.V1263 = 'v12.6.3';   /* v12.6.3: 첫 체험 튜토리얼 심화 — 반격·공격(빈틈·반격 창·처형 일섬) 안내 · 기(氣) 100% 일섬·파진 1줄 */
  BK.V127 = 'v12.7';      /* v12.7: 고정 패턴 8단계 수련전 — 본전 1장과 분리된 독립 수련 결투 (쳐내기·막기·회피·파강·공격·일섬·약탕·처형) */
  BK.V1271 = 'v12.7.1';   /* v12.7.1: 공통 deviceProfile(PC·일반폰·폴더블 커버/펼침·태블릿) 실시간 판별 + 환경별 미세 최적화 */
  BK.V1272 = 'v12.7.2';   /* v12.7.2: 타이틀 하단 제작자 표기 — 제작 · 지묘 (@gmyo) (버전 라벨 반대쪽 모서리 · 겹침 0) */
  BK.V13 = 'v13.0';       /* v13.0: 무장 5종(관군 무관 제독검 · 고려 무장 두정갑+본국검) 기반 */
  BK.V131 = 'v13.1';      /* v13.1: HUD 재배치(적 머리 위 정보창·내 발밑 체력) · 무장 5종 개성 분리 = 환도·쌍수도/장도·쌍검·제독검·고려 무장 · 자세·상성 삭제 */
  BK.V1311 = 'v13.1.1';   /* v13.1.1: 대치 포지션(좌하단 전경↔우상단 후경)·방향 문구 통일·피격 숫자 분리·HUD 상단/하단 재배치·약탕/타이밍/균형 시인성 */
  BK.V132 = 'v13.2';      /* v13.2: 순수 균형 게이지 처형(일반 2회·보스 4~5회) · 경직 창 반격 횟수 제한(무장 5종 차별화) */
  BK.V14 = 'v14.0';       /* v14.0: 화력 리포트 공유 카드(1080×1350 PNG) · 무장별 전용 비급 10종(3택 가중·보장) · 처형 창 팝업 수직 슬롯 분리 */
  /* 발도 계열(draw · sheen) → draw 녹음 */
  BK.sfxV5Draw = { key: 'draw', rate: 1.00 };

  /* ---------- v8: 무기별 전용 SFX 7종 (sfx-data.js 인라인 Data URI · XHR 0) ----------
     h_slash → 조선 환도 베기(균형) · s_draw/s_slash/s_clang → 쌍단도 발도/베기/쳐내기(빠르고 경쾌)
     y_draw/y_slash/y_clang → 예도 발도/베기/쳐내기(묵직하고 깊음). 모두 실제 녹음 원본(CC0/무료)의 피치·레이어·EQ 변조(True Peak ≤ -1.5 dBTP). */
  BK.SFX_V8 = {
    h_slash: { id: 'h_slash', src: '', file: 'baekin-sfx-v8-1-hwando-slash.mp3', label: '조선 환도 베기', dur: 0.40, bytes: 11328 },
    s_draw:  { id: 's_draw',  src: '', file: 'baekin-sfx-v8-2-ssang-draw.mp3',   label: '쌍단도 발도', dur: 0.54, bytes: 14462 },
    s_slash: { id: 's_slash', src: '', file: 'baekin-sfx-v8-3-ssang-slash.mp3', label: '쌍단도 베기', dur: 0.34, bytes: 10074 },
    s_clang: { id: 's_clang', src: '', file: 'baekin-sfx-v8-4-ssang-clang.mp3', label: '쌍단도 쳐내기', dur: 0.58, bytes: 15716 },
    y_draw:  { id: 'y_draw',  src: '', file: 'baekin-sfx-v8-5-yedo-draw.mp3',   label: '예도 발도', dur: 1.48, bytes: 37074 },
    y_slash: { id: 'y_slash', src: '', file: 'baekin-sfx-v8-6-yedo-slash.mp3', label: '예도 베기', dur: 1.10, bytes: 28255 },
    y_clang: { id: 'y_clang', src: '', file: 'baekin-sfx-v8-7-yedo-clang.mp3', label: '예도 쳐내기', dur: 0.95, bytes: 24493 }
  };
  BK.SFX_V8_KEYS = ['h_slash', 's_draw', 's_slash', 's_clang', 'y_draw', 'y_slash', 'y_clang'];

  /* v8: 무기별 SFX 프로필 — draw(발도) · slash(베기) · parry(쳐내기). parry: null 이면 기존 적 무기별 매핑(hwando/club/boss) 그대로 */
  BK.WEAPON_SFX = {
    hwando:     { draw: { key: 'draw', rate: 1.00 },    slash: { key: 'h_slash', rate: 1.00 }, parry: null },
    /* v13.1: 쌍검(양손 쌍검) — 빠르고 경쾌한 두 칼날 */
    ssanggeom:  { draw: { key: 's_draw', rate: 1.00 },  slash: { key: 's_slash', rate: 1.00 }, parry: { key: 's_clang', rate: 1.00 } },
    /* v13.1: 쌍수도(장도) — 묵직한 큰 칼 */
    ssangsudo:  { draw: { key: 'y_draw', rate: 1.00 },  slash: { key: 'y_slash', rate: 1.00 }, parry: { key: 'y_clang', rate: 1.00 } },
    /* v13 신규 무장 2종 — 제독검: 환도와 같은 맑은 계열(약간 빠르게) · 고려 무장(본국검): 예도처럼 묵직한 계열 */
    jedo:       { draw: { key: 'draw', rate: 1.04 },    slash: { key: 'h_slash', rate: 1.05 }, parry: null },
    goryeo:     { draw: { key: 'y_draw', rate: 1.08 },  slash: { key: 'y_slash', rate: 1.10 }, parry: null }
  };
  BK.weaponSfx = function (weaponId) { var c = BK.canonWeaponId(weaponId) || weaponId; return BK.WEAPON_SFX[c] || BK.WEAPON_SFX.hwando; };
  BK.sfxDrawFor = function (weaponId) { var p = BK.weaponSfx(weaponId); return (p && p.draw) || BK.sfxV5Draw; };
  BK.sfxSlashFor = function (weaponId) { var p = BK.weaponSfx(weaponId); return (p && p.slash) || BK.WEAPON_SFX.hwando.slash; };
  /* Sfx.clang(lvl, enemyId, kind, weaponId) → 녹음 매핑. pakang/일섬/처형은 공용, parry·deflect 는 장착 무기 전용(환도는 기존 적 무기별 매핑 보존) */
  BK.sfxClangForWeapon = function (kind, enemyId, weaponId) {
    if (kind === 'clash') return { key: 'pakang', rate: 1.00 };   /* v11.5: 力鬪 성공 — 파강 녹음 재사용 + 1.15× 강조 */
    if (kind === 'pakang') return { key: 'pakang', rate: 1.00 };
    if (kind === 'hissatsu') return { key: 'ult', rate: 1.00 };
    if (kind === 'execution') return { key: 'ult', rate: 0.82 };
    var p = BK.weaponSfx(weaponId);
    if ((kind === 'parry' || kind === 'deflect') && p && p.parry) return { key: p.parry.key, rate: p.parry.rate };
    return BK.sfxV5ForClang(kind, enemyId);
  };

  /* ---------- v3 4분면 통합 조작 제스처 ---------- */
  /* v4.2: PC 마우스 드래그 인식 전면 개선 — 마우스는 짧게 끌어도(18px) 스와이프 확정, 터치는 24px */
  BK.SWIPE_MIN_MOUSE = 18;       // 마우스 스와이프 확정 최소 드래그(px) — v4.2: 32→18
  BK.SWIPE_MIN_TOUCH = 24;       // 터치·펜 스와이프 확정 최소 드래그(px) — v4.2: 32→24
  BK.SWIPE_MIN = BK.SWIPE_MIN_TOUCH;  // 기본(터치) 값 — 기존 참조 호환
  BK.SWIPE_LEAD_MS = 150;        // v4.2: 예고 시작 직전 선행 스와이프 입력 버퍼(ms)
  BK.PARRY_ARC = 55;             // v4.2: 쳐내기 방향 허용 각도(±도) — 대각선 공격을 살짝 수평/수직으로 끌어도 인정
  BK.HOLD_MS = 190;              // 막기 홀드 최소 시간(ms) — 미만 & 짧은 탭 해제는 회피
  BK.QUADS = ['UL', 'UR', 'DL', 'DR'];
  /* 포인터 종류별 스와이프 확정 임계 거리 — 마우스 18px / 터치·펜 24px */
  BK.swipeMinFor = function (pointerType) {
    return pointerType === 'mouse' ? BK.SWIPE_MIN_MOUSE : BK.SWIPE_MIN_TOUCH;
  };
  /* 적 공격 방향 → 예고 시 은은하게 반짝일 반대(시작) 분면 */
  BK.QUAD_HINT = { R: ['DL'], L: ['DR'], DR: ['UL'], DL: ['UR'], UP: ['DL', 'DR'], H: ['DL', 'DR'] };
  BK.quadOf = function (x, y, w, h) {
    return (y < h / 2 ? 'U' : 'D') + (x < w / 2 ? 'L' : 'R');
  };
  /* 짧게 탭한 분면 → 회피 방향 (좌상·좌하 = 좌 회피, 우상·우하 = 우 회피) */
  BK.quadDodgeSide = function (quad) { return (quad === 'UL' || quad === 'DL') ? 'L' : 'R'; };
  BK.quadHintsFor = function (attackDir, heavy) {
    if (heavy) return ['DL', 'DR'];            // 붉은 강타 → 좌/우 회피 방향 강조
    var req = BK.PARRY_REQ[attackDir];
    return (req && BK.QUAD_HINT[req]) ? BK.QUAD_HINT[req].slice() : [];
  };
  /* 손을 뗄 때(dx,dy: 누른 곳부터, ms: 누른 시간, pointerType: 'mouse'|'touch'|'pen') 제스처 판정 — 런타임과 동일 규칙
     v4.2: 거리 판정을 시간 판정보다 먼저 본다 — 홀드(≥190ms) 중에도 임계 거리를 넘겨 끌면 즉시 스와이프로 전환 */
  BK.gestureOnRelease = function (dx, dy, ms, pointerType) {
    var min = BK.swipeMinFor(pointerType);
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist >= min) {
      var dir = BK.classifySwipe(dx, dy, min);
      return { type: 'swipe', dir: dir };
    }
    if (ms >= BK.HOLD_MS) return { type: 'hold' };
    return { type: 'tap' };
  };
  /* v4.2: 선행 입력 버퍼 판정 — 예고 시작(bufT)보다 앞선 스와이프가 SWIPE_LEAD_MS 안이면 받아 준다 */
  BK.swipeLeadOk = function (bufT, hitT) {
    if (!isFinite(bufT) || !isFinite(hitT)) return false;
    var dt = hitT - bufT;
    return dt >= 0 && dt <= BK.SWIPE_LEAD_MS;
  };

  /* ---------- v3 쳐내기 연쇄 · 연격 마일스톤 · 간발 회피 반격 ---------- */
  BK.PARRY_CHAIN_MULT = [1, 1, 1.25, 1.45, 1.45];  // ×2 1.25, ×3·×4 1.45, ×5+ 1.7
  BK.parryChainMult = function (chain) {
    if (chain >= 5) return 1.7;
    if (chain >= 3) return 1.45;
    if (chain === 2) return 1.25;
    return 1;
  };
  /* 연쇄 ×3 이상 +0.2초, ×5 이상 +0.4초 */
  BK.parryChainStaggerBonus = function (chain) {
    if (chain >= 5) return 400;
    if (chain >= 3) return 200;
    return 0;
  };
  /* 연격 마일스톤 ×3 / ×5 / ×7 — 보너스 피해 + 기 충전 */
  BK.COMBO_MILESTONE = { 3: { dmg: 2, qi: 5 }, 5: { dmg: 4, qi: 8 }, 7: { dmg: 6, qi: 12 } };
  BK.COUNTER_MS = 1100;          // 간발 회피 반격 창
  BK.COUNTER_CRIT = 1.35;        // 반격 창 첫 베기 치명타 배율
  BK.DODGE_TIMING_MS = 360;      // 충돌(resolveAt)까지 이 시간 안의 회피 = 간발 회피

  BK.TIER_NAME = ['', '초', '숙', '극'];
  BK.TIER_HANJA = ['', '初', '熟', '極'];

  /* ---------- 팔도 8도 (핀 좌표: 지도 이미지 756x1344 기준 %) ---------- */
  BK.CHAPTERS = [
    { n: 1, id: 'gyeonggi', name: '경기', sub: '한양 외곽 산채', playable: true,
      bg: '흙길 고갯마루 · 나무 목책 · 초가 막사 · 횃불',
      cloth: '삼베 저고리·바지·행전·짚신 · 몽둥이·단도·죽창·조잡한 환도',
      boss: '산채 두목 곽두식', bossWeapon: '예도 · 큰 환도',
      pin: { x: 45.30, y: 55.39 } },
    { n: 2, id: 'chungcheong', name: '충청', sub: '삼남 대로 주막 거리', playable: true,
      bg: '초가지붕 주막(주기 깃발) · 싸리담 · 5일장 흙마당',
      cloth: '무명 두루마기·벙거지·행전 · 편곤·짧은 환도·쌍검',
      boss: '왈패 총수 백창호', bossWeapon: '편곤 · 쌍단도',
      bgFile: 'bg-chungcheong.jpg',
      gimmick: '엇박자 페이크 — 예고가 잠깐 멈칫한 뒤 실제 타격',
      pin: { x: 49.99, y: 66.72 } },
    { n: 3, id: 'jeolla', name: '전라', sub: '남도 나루터·포구', playable: true,
      bg: '안개 낀 목조 선착장 · 조선 어선·조운선 · 낡은 소금 창고 · 갯물·갈대',
      cloth: '젖은 삼베 저고리·바지·머리수건·행전/짚신 · 노·몽둥이·갈고리·환도·등패(등나무 방패)·쌍검',
      boss: '밀수꾼 두목 장칠복', bossWeapon: '등패 + 환도',
      bgFile: 'bg-jeolla.jpg',
      gimmick: '등패 방어 → 기습 반격 — 방패를 든 동안 베면 튕기고, 기다리면 기습 반격',
      pin: { x: 43.07, y: 77.94 } },
    { n: 4, id: 'gyeongsang', name: '경상', sub: '동남 해안 읍성', playable: true,
      bg: '돌로 쌓은 낮은 읍성 성벽 · 기와 객사 마당 · 해안 바람과 먼 산',
      cloth: '호의·전복·행전·짚신 · 왜구식 혼용 잔당·세도가 사병 · 협도·장창·쌍수도(두정갑·간주형 투구)',
      boss: '세도가 사병장 도무진', bossWeapon: '두정갑 + 쌍수도',
      bgFile: 'bg-gyeongsang.jpg',
      gimmick: '4연타 맹공 — 연속 쳐내기 리듬 (네 타를 모두 쳐내면 맹공 돌파)',
      pin: { x: 67.19, y: 71.29 } },
    { n: 5, id: 'gangwon', name: '강원', sub: '태백산 화적 소굴', playable: true,
      bg: '바위 협곡 · 통나무 산성 · 불 꺼진 화전민 폐가 · 산바람과 낙엽',
      cloth: '거친 가죽 덧옷·베잠방이·행전·짚신 · 나무도끼·큰도끼·철퇴·협도·쌍수도',
      boss: '화적 대장 마태산', bossWeapon: '월도(언월도)',
      bgFile: 'bg-gangwon.jpg',
      gimmick: '가드 파괴 강타 — 막기로 버티면 가드 붕괴, 회피·파강으로 흘려라',
      pin: { x: 60.19, y: 52.98 } },
    { n: 6, id: 'hwanghae', name: '황해', sub: '서해 관도·수탈 관아', playable: true,
      bg: '회벽·기와 지방 관아 외마당 · 동헌 계단 앞',
      cloth: '전립·동다리·전복·요대·수화자 (포졸·군관)',
      boss: '부패 현감 호위장 엄기태', bossWeapon: '제독검 · 등패',
      bgFile: 'bg-hwanghae.jpg',
      gimmick: '등패 수비 반격 — 방패를 든 자는 베면 튕기고, 제독검 기습 반격이 온다',
      pin: { x: 32.0, y: 47.15 } },
    { n: 7, id: 'pyeongan', name: '평안', sub: '서북 국경 봉수대·성곽', playable: true,
      bg: '해 질 녘 흙성 관문 · 봉수대 · 마른 갈대 · 압록강 건너 노을',
      cloth: '두정 피갑(가죽 못박이 갑옷)·전건(군모) · 장창·편곤·환도·협도·월도',
      boss: '밀무역 결탁 장수 오경식', bossWeapon: '마상월도 · 두정갑',
      bgFile: 'bg-pyeongan.jpg',
      gimmick: '긴 리치 · 큰 원호 베기 — 마상월도의 넓은 원호 강타는 막지 말고 회피·파강',
      pin: { x: 29.2, y: 40.95 } },
    { n: 8, id: 'hamgyeong', name: '함경', sub: '북방 설산 진영', playable: true,
      bg: '눈보라 북방 석성 연무장 · 차가운 횃불 · 설산 협곡',
      cloth: '방한 털배자·두정 철갑·간주형 투구 · 환도·쌍검·장창·본국검·쌍수도',
      boss: '탈영 북방 무관 서진혁', bossWeapon: '본국검 + 두정 철갑',
      bgFile: 'bg-hamgyeong.jpg',
      gimmick: '전 방향 4연타 맹공 — 상·하·좌·우를 가리지 않는 맹공, 최종 보스는 3페이즈',
      pin: { x: 60.92, y: 21.77 } }
  ];
  BK.chapter = function (n) { return BK.CHAPTERS[(n || 1) - 1] || null; };

  /* ---------- v3 일체형 모션 포즈 (몸·팔·손·무기가 한 장) ----------
     캔버스 규격은 work/baekin/v3/sprites-meta.json 기준 (41장).
     모든 포즈가 같은 배율·발 중심 정렬이므로 aspect 비율만 맞추면 스왑 시 몸이 튀지 않는다.
     주인공 10포즈(+parry-high·parry-low·slash-high·slash-low) / 적 5명 5포즈(+attack-high·attack-low)
     + 보스 곽두식 6포즈(+heavy) */
  BK.SPRITES = {
    hero: {
      aspect: 1.0382,
      poses: {
        idle: 'p-hero-idle.webp', parry: 'p-hero-parry.webp', slash: 'p-hero-slash.webp',
        guard: 'p-hero-guard.webp', dodge: 'p-hero-dodge.webp', ult: 'p-hero-ult.webp',
        'parry-high': 'p-hero-parry-high.webp', 'parry-low': 'p-hero-parry-low.webp',
        'slash-high': 'p-hero-slash-high.webp', 'slash-low': 'p-hero-slash-low.webp'
      }
    },
    dolsoe: { aspect: 1.0384, poses: { idle: 'p-dolsoe-idle.webp', attack: 'p-dolsoe-attack.webp', stagger: 'p-dolsoe-stagger.webp', 'attack-high': 'p-dolsoe-attack-high.webp', 'attack-low': 'p-dolsoe-attack-low.webp' } },
    chilseong: { aspect: 1.1083, poses: { idle: 'p-chilseong-idle.webp', attack: 'p-chilseong-attack.webp', stagger: 'p-chilseong-stagger.webp', 'attack-high': 'p-chilseong-attack-high.webp', 'attack-low': 'p-chilseong-attack-low.webp' } },
    seokgu: { aspect: 1.0626, poses: { idle: 'p-seokgu-idle.webp', attack: 'p-seokgu-attack.webp', stagger: 'p-seokgu-stagger.webp', 'attack-high': 'p-seokgu-attack-high.webp', 'attack-low': 'p-seokgu-attack-low.webp' } },
    deokbae: { aspect: 1.1618, poses: { idle: 'p-deokbae-idle.webp', attack: 'p-deokbae-attack.webp', stagger: 'p-deokbae-stagger.webp', 'attack-high': 'p-deokbae-attack-high.webp', 'attack-low': 'p-deokbae-attack-low.webp' } },
    chunsam: { aspect: 1.2377, poses: { idle: 'p-chunsam-idle.webp', attack: 'p-chunsam-attack.webp', stagger: 'p-chunsam-stagger.webp', 'attack-high': 'p-chunsam-attack-high.webp', 'attack-low': 'p-chunsam-attack-low.webp' } },
    gwakdusik: { aspect: 1.1474, poses: { idle: 'p-gwakdusik-idle.webp', attack: 'p-gwakdusik-attack.webp', stagger: 'p-gwakdusik-stagger.webp', heavy: 'p-gwakdusik-heavy.webp', 'attack-high': 'p-gwakdusik-attack-high.webp', 'attack-low': 'p-gwakdusik-attack-low.webp' } },
    /* v6: 제2장 충청 6인 (부하 5명 3포즈 + 보스 백창호 4포즈 = 19포즈 · work/baekin/v6/sprites-meta.json) */
    jeomdol: { aspect: 1.0606, poses: { idle: 'p-jeomdol-idle.webp', attack: 'p-jeomdol-attack.webp', stagger: 'p-jeomdol-stagger.webp' } },
    mansu: { aspect: 1.2051, poses: { idle: 'p-mansu-idle.webp', attack: 'p-mansu-attack.webp', stagger: 'p-mansu-stagger.webp' } },
    yongchil: { aspect: 1.4410, poses: { idle: 'p-yongchil-idle.webp', attack: 'p-yongchil-attack.webp', stagger: 'p-yongchil-stagger.webp' } },
    bonggu: { aspect: 1.1713, poses: { idle: 'p-bonggu-idle.webp', attack: 'p-bonggu-attack.webp', stagger: 'p-bonggu-stagger.webp' } },
    guicheol: { aspect: 1.1879, poses: { idle: 'p-guicheol-idle.webp', attack: 'p-guicheol-attack.webp', stagger: 'p-guicheol-stagger.webp' } },
    baekchangho: { aspect: 1.2752, poses: { idle: 'p-baekchangho-idle.webp', attack: 'p-baekchangho-attack.webp', stagger: 'p-baekchangho-stagger.webp', heavy: 'p-baekchangho-heavy.webp' } },
    /* v7: 제3장 전라 6인 (부하 5명 3포즈 + 보스 장칠복 4포즈 = 19포즈 · work/baekin/v7/sprites-meta.json) */
    manbok: { aspect: 1.1836, poses: { idle: 'p-manbok-idle.webp', attack: 'p-manbok-attack.webp', stagger: 'p-manbok-stagger.webp' } },
    gaedong: { aspect: 1.2664, poses: { idle: 'p-gaedong-idle.webp', attack: 'p-gaedong-attack.webp', stagger: 'p-gaedong-stagger.webp' } },
    sucheol: { aspect: 1.2453, poses: { idle: 'p-sucheol-idle.webp', attack: 'p-sucheol-attack.webp', stagger: 'p-sucheol-stagger.webp' } },
    dalsu: { aspect: 1.2263, poses: { idle: 'p-dalsu-idle.webp', attack: 'p-dalsu-attack.webp', stagger: 'p-dalsu-stagger.webp' } },
    hwangga: { aspect: 1.1978, poses: { idle: 'p-hwangga-idle.webp', attack: 'p-hwangga-attack.webp', stagger: 'p-hwangga-stagger.webp' } },
    jangchilbok: { aspect: 1.2194, poses: { idle: 'p-jangchilbok-idle.webp', attack: 'p-jangchilbok-attack.webp', stagger: 'p-jangchilbok-stagger.webp', heavy: 'p-jangchilbok-heavy.webp' } },
    /* v9: 제4장 경상 6인 (부하 5명 3포즈 + 보스 도무진 4포즈 = 19포즈 · work/baekin/v9/sprites-meta.json) */
    namgi: { aspect: 1.2653, poses: { idle: 'p-namgi-idle.webp', attack: 'p-namgi-attack.webp', stagger: 'p-namgi-stagger.webp' } },
    junseok: { aspect: 1.3523, poses: { idle: 'p-junseok-idle.webp', attack: 'p-junseok-attack.webp', stagger: 'p-junseok-stagger.webp' } },
    byeongcheol: { aspect: 1.3056, poses: { idle: 'p-byeongcheol-idle.webp', attack: 'p-byeongcheol-attack.webp', stagger: 'p-byeongcheol-stagger.webp' } },
    muyeong: { aspect: 1.2921, poses: { idle: 'p-muyeong-idle.webp', attack: 'p-muyeong-attack.webp', stagger: 'p-muyeong-stagger.webp' } },
    gangtae: { aspect: 1.0718, poses: { idle: 'p-gangtae-idle.webp', attack: 'p-gangtae-attack.webp', stagger: 'p-gangtae-stagger.webp' } },
    domujin: { aspect: 1.1723, poses: { idle: 'p-domujin-idle.webp', attack: 'p-domujin-attack.webp', stagger: 'p-domujin-stagger.webp', heavy: 'p-domujin-heavy.webp' } },
    /* v10: 제5장 강원 6인 (부하 5명 3포즈 + 보스 마태산 4포즈 = 19포즈 · work/baekin/v10/sprites-meta.json) */
    sandol: { aspect: 1.1726, poses: { idle: 'p-sandol-idle.webp', attack: 'p-sandol-attack.webp', stagger: 'p-sandol-stagger.webp' } },
    gombae: { aspect: 1.2292, poses: { idle: 'p-gombae-idle.webp', attack: 'p-gombae-attack.webp', stagger: 'p-gombae-stagger.webp' } },
    geoseok: { aspect: 1.2097, poses: { idle: 'p-geoseok-idle.webp', attack: 'p-geoseok-attack.webp', stagger: 'p-geoseok-stagger.webp' } },
    taegil: { aspect: 1.2430, poses: { idle: 'p-taegil-idle.webp', attack: 'p-taegil-attack.webp', stagger: 'p-taegil-stagger.webp' } },
    cheolsan: { aspect: 1.1725, poses: { idle: 'p-cheolsan-idle.webp', attack: 'p-cheolsan-attack.webp', stagger: 'p-cheolsan-stagger.webp' } },
    mataesan: { aspect: 1.2143, poses: { idle: 'p-mataesan-idle.webp', attack: 'p-mataesan-attack.webp', stagger: 'p-mataesan-stagger.webp', heavy: 'p-mataesan-heavy.webp' } },
    /* v11: 제6장 황해 6인 (부하 5명 3포즈 + 보스 엄기태 4포즈 = 19포즈 · work/baekin/v11/sprites-meta.json · sprite-data-7.js) */
    chilbok: { aspect: 1.1690, poses: { idle: 'p-chilbok-idle.webp', attack: 'p-chilbok-attack.webp', stagger: 'p-chilbok-stagger.webp' } },
    duchil: { aspect: 1.1488, poses: { idle: 'p-duchil-idle.webp', attack: 'p-duchil-attack.webp', stagger: 'p-duchil-stagger.webp' } },
    sangho: { aspect: 1.1939, poses: { idle: 'p-sangho-idle.webp', attack: 'p-sangho-attack.webp', stagger: 'p-sangho-stagger.webp' } },
    taesik: { aspect: 1.1944, poses: { idle: 'p-taesik-idle.webp', attack: 'p-taesik-attack.webp', stagger: 'p-taesik-stagger.webp' } },
    jaedeok: { aspect: 1.2075, poses: { idle: 'p-jaedeok-idle.webp', attack: 'p-jaedeok-attack.webp', stagger: 'p-jaedeok-stagger.webp' } },
    eomgitae: { aspect: 1.2319, poses: { idle: 'p-eomgitae-idle.webp', attack: 'p-eomgitae-attack.webp', stagger: 'p-eomgitae-stagger.webp', heavy: 'p-eomgitae-heavy.webp' } },
    /* v12: 제7장 평안 6인 (부하 5명 3포즈 + 보스 오경식 4포즈 = 19포즈 · work/baekin/v12/sprites-meta.json · sprite-data-8.js) */
    deokman: { aspect: 1.2482, poses: { idle: 'p-deokman-idle.webp', attack: 'p-deokman-attack.webp', stagger: 'p-deokman-stagger.webp' } },
    seonggu: { aspect: 1.163, poses: { idle: 'p-seonggu-idle.webp', attack: 'p-seonggu-attack.webp', stagger: 'p-seonggu-stagger.webp' } },
    gwangsu: { aspect: 1.2827, poses: { idle: 'p-gwangsu-idle.webp', attack: 'p-gwangsu-attack.webp', stagger: 'p-gwangsu-stagger.webp' } },
    mincheol: { aspect: 1.2338, poses: { idle: 'p-mincheol-idle.webp', attack: 'p-mincheol-attack.webp', stagger: 'p-mincheol-stagger.webp' } },
    hyeokjin: { aspect: 1.2097, poses: { idle: 'p-hyeokjin-idle.webp', attack: 'p-hyeokjin-attack.webp', stagger: 'p-hyeokjin-stagger.webp' } },
    ogyeongsik: { aspect: 1.2428, poses: { idle: 'p-ogyeongsik-idle.webp', attack: 'p-ogyeongsik-attack.webp', stagger: 'p-ogyeongsik-stagger.webp', heavy: 'p-ogyeongsik-heavy.webp' } },
    /* v12: 제8장 함경 6인 (부하 5명 3포즈 + 최종 보스 서진혁 4포즈 = 19포즈) */
    yongpal: { aspect: 1.1756, poses: { idle: 'p-yongpal-idle.webp', attack: 'p-yongpal-attack.webp', stagger: 'p-yongpal-stagger.webp' } },
    myeongho: { aspect: 1.179, poses: { idle: 'p-myeongho-idle.webp', attack: 'p-myeongho-attack.webp', stagger: 'p-myeongho-stagger.webp' } },
    daeseong: { aspect: 1.4608, poses: { idle: 'p-daeseong-idle.webp', attack: 'p-daeseong-attack.webp', stagger: 'p-daeseong-stagger.webp' } },
    cheolmin: { aspect: 1.0882, poses: { idle: 'p-cheolmin-idle.webp', attack: 'p-cheolmin-attack.webp', stagger: 'p-cheolmin-stagger.webp' } },
    hojin: { aspect: 1.1435, poses: { idle: 'p-hojin-idle.webp', attack: 'p-hojin-attack.webp', stagger: 'p-hojin-stagger.webp' } },
    seojinhyeok: { aspect: 1.3059, poses: { idle: 'p-seojinhyeok-idle.webp', attack: 'p-seojinhyeok-attack.webp', stagger: 'p-seojinhyeok-stagger.webp', heavy: 'p-seojinhyeok-heavy.webp' } }
  };
  BK.HERO_POSES = ['idle', 'parry', 'slash', 'guard', 'dodge', 'ult', 'parry-high', 'parry-low', 'slash-high', 'slash-low'];
  /* 적 공격 방향(dir) → 방향별 공격 포즈. 상단 내려베기·사선 상단(LOW·UL) = attack-high / 찌르기·올려치기(THRUST·UR) = attack-low */
  BK.ENEMY_DIR_POSE = { LOW: 'attack-high', UL: 'attack-high', UR: 'attack-low', THRUST: 'attack-low' };
  BK.enemyAttackPose = function (dir, spr) {
    var p = BK.ENEMY_DIR_POSE[dir] || 'attack';
    if (spr && (!spr.poses || !spr.poses[p])) p = 'attack';
    return p;
  };
  BK.allPoseSources = function () {
    var out = [];
    Object.keys(BK.SPRITES).forEach(function (cid) {
      var spr = BK.SPRITES[cid];
      Object.keys(spr.poses).forEach(function (p) { out.push(spr.poses[p]); });
    });
    return out;
  };
  /* v7: 포즈 이름 → 실제 이미지 주소. 포즈 WebP 79장은 파일 수 한도(폴더 80개) 때문에 base64 Data URI
     번들(sprite-data-1..3.js → window.BK_SPRITE_DATA)로 인라인돼 있고, 여기서 이름을 그 주소로 바꿔 준다.
     번들이 없으면(구버전 폴더·단독 html) 예전처럼 같은 폴더의 .webp 파일을 그대로 쓴다. */
  BK.spriteURL = function (name) {
    var d = window.BK_SPRITE_DATA;
    return (d && d[name]) || name;
  };
  BK.spriteBundled = function () {
    var d = window.BK_SPRITE_DATA;
    if (!d) return 0;
    var n = 0;
    BK.allPoseSources().forEach(function (s) { if (d[s]) n++; });
    return n;
  };
  /* ---------- v3.1 포즈별 불투명 몸통 중심(알파 센트로이드 X, 원본 방향 기준 캔버스 폭 비율) ----------
     스프라이트 캔버스는 발 위치 기준으로만 정규화돼 있어 포즈마다 몸통+무기 덩어리가 좌우로 치우친다.
     (예: 돌쇠 idle 0.321 ↔ attack-low 0.634). 그래서 화면에서는 포즈별로 이 중심을 앵커에 맞춰 당겨,
     모든 포즈의 실제 몸통 중심이 같은 X에 서도록 보정한다. 값은 work/baekin/anchor-v31.json 실측치. */
  BK.SPRITE_ANCHOR = {
    hero: { idle: 0.5431, parry: 0.6132, slash: 0.6238, guard: 0.6423, dodge: 0.6966, ult: 0.6878,
      'parry-high': 0.6054, 'parry-low': 0.6229, 'slash-high': 0.6281, 'slash-low': 0.6333 },
    dolsoe: { idle: 0.3213, attack: 0.2931, 'attack-high': 0.3019, 'attack-low': 0.6344, stagger: 0.3860 },
    chilseong: { idle: 0.3528, attack: 0.6411, 'attack-high': 0.6092, 'attack-low': 0.6509, stagger: 0.4980 },
    seokgu: { idle: 0.6787, attack: 0.6747, 'attack-high': 0.6975, 'attack-low': 0.6957, stagger: 0.6818 },
    deokbae: { idle: 0.5970, attack: 0.7019, 'attack-high': 0.5882, 'attack-low': 0.6823, stagger: 0.6232 },
    chunsam: { idle: 0.6980, attack: 0.6971, 'attack-high': 0.7001, 'attack-low': 0.7017, stagger: 0.6912 },
    gwakdusik: { idle: 0.6378, attack: 0.6343, 'attack-high': 0.6341, 'attack-low': 0.6591, stagger: 0.6902, heavy: 0.6192 },
    /* v6: 제2장 충청 19포즈 — work/baekin/v6/anchor-v6.json 실측 (알파 가중 X 센트로이드) */
    jeomdol: { idle: 0.3002, attack: 0.2931, stagger: 0.4493 },
    mansu: { idle: 0.3363, attack: 0.6422, stagger: 0.3360 },
    yongchil: { idle: 0.3496, attack: 0.3248, stagger: 0.4443 },
    bonggu: { idle: 0.3195, attack: 0.3336, stagger: 0.5267 },
    guicheol: { idle: 0.3314, attack: 0.6762, stagger: 0.3361 },
    baekchangho: { idle: 0.6373, attack: 0.6403, heavy: 0.6294, stagger: 0.3352 },
    /* v7: 제3장 전라 19포즈 — work/baekin/v7/anchor-v7.json 실측 (알파 가중 X 센트로이드) */
    manbok: { idle: 0.3374, attack: 0.3303, stagger: 0.3267 },
    gaedong: { idle: 0.3361, attack: 0.6338, stagger: 0.3303 },
    sucheol: { idle: 0.3269, attack: 0.6243, stagger: 0.6079 },
    dalsu: { idle: 0.2980, attack: 0.5909, stagger: 0.3045 },
    hwangga: { idle: 0.3317, attack: 0.6733, stagger: 0.5311 },
    jangchilbok: { idle: 0.6217, attack: 0.7068, heavy: 0.6249, stagger: 0.3073 },
    /* v9: 제4장 경상 19포즈 — work/baekin/v9/anchor-v9.json 실측 (알파 가중 X 센트로이드) */
    namgi: { idle: 0.3318, attack: 0.3429, stagger: 0.3369 },
    junseok: { idle: 0.3574, attack: 0.2977, stagger: 0.5415 },
    byeongcheol: { idle: 0.3444, attack: 0.6966, stagger: 0.3349 },
    muyeong: { idle: 0.3401, attack: 0.6838, stagger: 0.3460 },
    gangtae: { idle: 0.3677, attack: 0.6369, stagger: 0.5494 },
    domujin: { idle: 0.6123, attack: 0.7063, heavy: 0.6365, stagger: 0.4763 },
    /* v10: 제5장 강원 19포즈 — work/baekin/v10/anchor-v10.json 실측 (알파 가중 X 센트로이드) */
    sandol: { idle: 0.3186, attack: 0.3284, stagger: 0.6075 },
    gombae: { idle: 0.3316, attack: 0.3324, stagger: 0.6029 },
    geoseok: { idle: 0.3221, attack: 0.6413, stagger: 0.3075 },
    taegil: { idle: 0.3359, attack: 0.7099, stagger: 0.6016 },
    cheolsan: { idle: 0.3434, attack: 0.6567, stagger: 0.3388 },
    mataesan: { idle: 0.6408, attack: 0.7124, heavy: 0.6482, stagger: 0.3333 },
    /* v11: 제6장 황해 19포즈 — work/baekin/v11/anchor-v11.json 실측 (알파 가중 X 센트로이드) */
    chilbok: { idle: 0.3253, attack: 0.6555, stagger: 0.6391 },
    duchil: { idle: 0.6542, attack: 0.6284, stagger: 0.6759 },
    sangho: { idle: 0.3504, attack: 0.355, stagger: 0.3413 },
    taesik: { idle: 0.3281, attack: 0.6518, stagger: 0.6261 },
    jaedeok: { idle: 0.3105, attack: 0.3129, stagger: 0.3086 },
    eomgitae: { idle: 0.6121, attack: 0.7201, heavy: 0.6231, stagger: 0.3084 },
    /* v12: 제7장 평안 19포즈 — work/baekin/v12/anchor-v12.json 실측 (알파 가중 X 센트로이드) */
    deokman: { idle: 0.3387, attack: 0.5999, stagger: 0.5647 },
    seonggu: { idle: 0.3152, attack: 0.6496, stagger: 0.6044 },
    gwangsu: { idle: 0.3443, attack: 0.6658, stagger: 0.3427 },
    mincheol: { idle: 0.3534, attack: 0.694, stagger: 0.6558 },
    hyeokjin: { idle: 0.3222, attack: 0.6868, stagger: 0.5938 },
    ogyeongsik: { idle: 0.6337, attack: 0.673, heavy: 0.6617, stagger: 0.3284 },
    /* v12: 제8장 함경 19포즈 */
    yongpal: { idle: 0.324, attack: 0.6552, stagger: 0.4601 },
    myeongho: { idle: 0.3449, attack: 0.347, stagger: 0.6204 },
    daeseong: { idle: 0.3651, attack: 0.3246, stagger: 0.5484 },
    cheolmin: { idle: 0.6297, attack: 0.6639, stagger: 0.6729 },
    hojin: { idle: 0.3328, attack: 0.3417, stagger: 0.6034 },
    seojinhyeok: { idle: 0.6329, attack: 0.6631, heavy: 0.6529, stagger: 0.3336 }
  };
  BK.anchorX = function (charId, pose) {
    var t = BK.SPRITE_ANCHOR[charId];
    if (!t) return 0.5;
    if (t[pose] != null) return t[pose];
    return t.idle != null ? t.idle : 0.5;
  }; 
  /* 포즈 앵커 → 이미지 translate(%) 값. flip=true 면 좌우 반전되므로 부호가 반대가 된다.
     v8: charId='hero' + weaponId 가 오면 무기별 실측 앵커(HERO_WEAPON_ANCHOR)를 쓴다. */
  BK.anchorShiftPct = function (charId, pose, flip, weaponId) {
    var cx = (charId === 'hero' && weaponId && BK.HERO_WEAPON_ANCHOR && BK.HERO_WEAPON_ANCHOR[BK.canonWeaponId(weaponId) || weaponId]) ? BK.heroWeaponAnchorX(weaponId, pose) : BK.anchorX(charId, pose);
    return (flip ? (cx - 0.5) : (0.5 - cx)) * 100;
  };
  /* ---------- v8: 무기별 척준경 일체형 포즈 (쌍단도·예도) + 앵커 ----------
     기존 조선 환도 포즈(BK.SPRITES.hero.poses 10장)는 그대로 유지하고, 쌍단도·예도는 9포즈(idle·slash·slash-high·slash-low·parry·parry-high·parry-low·guard·ult)를
     무기별 공통 캔버스 952×917(기존 hero 와 동일 배율·발 중심)에 정규화했다. dodge 는 같은 무기의 idle 로 대체한다. */
  BK.HERO_WEAPON_POSES = {
    ssanggeom: {
      idle: 'p-hero-ssang-idle.webp', slash: 'p-hero-ssang-slash.webp', 'slash-high': 'p-hero-ssang-slash-high.webp',
      'slash-low': 'p-hero-ssang-slash-low.webp', parry: 'p-hero-ssang-parry.webp', 'parry-high': 'p-hero-ssang-parry-high.webp',
      'parry-low': 'p-hero-ssang-parry-low.webp', guard: 'p-hero-ssang-guard.webp', ult: 'p-hero-ssang-ult.webp'
    },
    ssangsudo: {
      idle: 'p-hero-yedo-idle.webp', slash: 'p-hero-yedo-slash.webp', 'slash-high': 'p-hero-yedo-slash-high.webp',
      'slash-low': 'p-hero-yedo-slash-low.webp', parry: 'p-hero-yedo-parry.webp', 'parry-high': 'p-hero-yedo-parry-high.webp',
      'parry-low': 'p-hero-yedo-parry-low.webp', guard: 'p-hero-yedo-guard.webp', ult: 'p-hero-yedo-ult.webp'
    },
    /* v13: 관군 무관(제독검) · 고려 무장(두정갑 + 본국검) — sprite-data-9.js 번들 · work/baekin/v13/anchor-v13.json 실측 */
    jedo: {
      idle: 'p-hero-jedo-idle.webp', slash: 'p-hero-jedo-slash.webp', 'slash-high': 'p-hero-jedo-slash-high.webp',
      'slash-low': 'p-hero-jedo-slash-low.webp', parry: 'p-hero-jedo-parry.webp', 'parry-high': 'p-hero-jedo-parry-high.webp',
      'parry-low': 'p-hero-jedo-parry-low.webp', guard: 'p-hero-jedo-guard.webp', ult: 'p-hero-jedo-ult.webp'
    },
    goryeo: {
      idle: 'p-hero-goryeo-idle.webp', slash: 'p-hero-goryeo-slash.webp', 'slash-high': 'p-hero-goryeo-slash-high.webp',
      'slash-low': 'p-hero-goryeo-slash-low.webp', parry: 'p-hero-goryeo-parry.webp', 'parry-high': 'p-hero-goryeo-parry-high.webp',
      'parry-low': 'p-hero-goryeo-parry-low.webp', guard: 'p-hero-goryeo-guard.webp', ult: 'p-hero-goryeo-ult.webp'
    }
  };
  BK.HERO_WEAPON_ANCHOR = {
    ssanggeom: { idle: 0.5423, slash: 0.6197, 'slash-high': 0.6299, 'slash-low': 0.6281, parry: 0.6144, 'parry-high': 0.6044, 'parry-low': 0.6178, guard: 0.6291, ult: 0.6809 },
    ssangsudo: { idle: 0.5381, slash: 0.6224, 'slash-high': 0.6248, 'slash-low': 0.6302, parry: 0.6126, 'parry-high': 0.6070, 'parry-low': 0.6182, guard: 0.6355, ult: 0.6727 },
    jedo: { idle: 0.5424, slash: 0.6473, 'slash-high': 0.6417, 'slash-low': 0.6416, parry: 0.6303, 'parry-high': 0.6163, 'parry-low': 0.6256, guard: 0.6511, ult: 0.6863 },
    goryeo: { idle: 0.5332, slash: 0.6264, 'slash-high': 0.6328, 'slash-low': 0.633, parry: 0.6151, 'parry-high': 0.6103, 'parry-low': 0.6108, guard: 0.6441, ult: 0.6786 }
  };
  BK.HERO_POSE_FALLBACK = { dodge: ['idle'], guard: ['parry', 'idle'], 'parry-high': ['parry', 'idle'], 'parry-low': ['parry', 'idle'], ult: ['slash', 'idle'] };
  BK.heroPoseKey = function (weaponId, pose) {
    var set = BK.HERO_WEAPON_POSES[BK.canonWeaponId(weaponId) || weaponId];
    if (!set) return pose;
    if (set[pose]) return pose;
    var chain = BK.HERO_POSE_FALLBACK[pose] || [];
    for (var i = 0; i < chain.length; i++) if (set[chain[i]]) return chain[i];
    if (set.idle) return 'idle';
    return pose;
  };
  BK.heroPoseFile = function (weaponId, pose) {
    var set = BK.HERO_WEAPON_POSES[BK.canonWeaponId(weaponId) || weaponId];
    if (set) { var k = BK.heroPoseKey(weaponId, pose); if (set[k]) return set[k]; }
    return BK.SPRITES.hero.poses[pose] || BK.SPRITES.hero.poses.idle;
  };
  BK.heroWeaponAnchorX = function (weaponId, pose) {
    var t = BK.HERO_WEAPON_ANCHOR[BK.canonWeaponId(weaponId) || weaponId];
    if (!t) return BK.anchorX('hero', pose);
    var k = BK.heroPoseKey(weaponId, pose);
    if (t[k] != null) return t[k];
    if (t.idle != null) return t.idle;
    return BK.anchorX('hero', pose);
  };
  /* 적 상태 머신(phase/hit) → 일체형 포즈.
     stagger·counter = 쳐내기·간발 회피로 흔들린 자세 / telegraph·strike·gap = 공격 방향별 포즈
     (보스 붉은 강타는 heavy, LOW·UL = attack-high, THRUST·UR = attack-low, 나머지 = attack) / 그 외 idle */
  BK.enemyPoseFor = function (phase, hit, enemyId) {
    var spr = BK.SPRITES[enemyId];
    if (!spr) return 'idle';
    if (phase === 'stagger' || phase === 'counter') return 'stagger';
    if (phase === 'telegraph' || phase === 'strike' || phase === 'gap') {
      if (hit && hit.heavy && spr.poses.heavy) return 'heavy';
      return BK.enemyAttackPose(hit && hit.dir, spr);
    }
    return 'idle';
  };
  /* 주인공 상태 → 포즈 (opts: { phase, transient, blocking }) */
  BK.heroPoseFor = function (opts) {
    var o = opts || {};
    if (o.phase === 'hissatsu' || o.phase === 'executionFx') return 'ult';
    if (o.transient && BK.SPRITES.hero.poses[o.transient]) return o.transient;
    if (o.blocking) return 'guard';
    return 'idle';
  };
  /* 주인공 쳐내기 포즈 — 위로 받아내는 스와이프(UP·UR·UL) = parry-high, 아래로 흘리는 스와이프(DR·DL) = parry-low, 좌우 = parry */
  BK.heroParryPose = function (swipeDir) {
    if (swipeDir === 'UP' || swipeDir === 'UR' || swipeDir === 'UL') return 'parry-high';
    if (swipeDir === 'DR' || swipeDir === 'DL') return 'parry-low';
    return 'parry';
  };
  /* 주인공 베기 포즈 — 아래로 내려베기(DOWN·DR·DL) = slash-high, 올려베기(UP·UR·UL) = slash-low, 좌우 = slash */
  BK.heroSlashPose = function (swipeDir) {
    if (swipeDir === 'DOWN' || swipeDir === 'DR' || swipeDir === 'DL') return 'slash-high';
    if (swipeDir === 'UP' || swipeDir === 'UR' || swipeDir === 'UL') return 'slash-low';
    return 'slash';
  };
  /* 좌/우 방향 동작의 좌우 반전(scaleX(-1)) 규칙.
     주인공은 뒤·옆 3/4 시점이라 좌향 기본 포즈를 오른쪽 방향 동작에서 반전하면
     몸이 향하는 쪽과 궤적이 자연스럽게 맞는다. 적은 항상 주인공(오른쪽)을 향하므로 반전하지 않는다. */
  BK.poseFlip = function (charId, pose, dir) {
    if (charId !== 'hero') return false;
    if (pose === 'dodge') return dir === 'R';
    if (pose === 'guard') return dir === 'R';   /* v10.2: 막기 해제 잔심(guard) — 오른쪽 기본 자세와 같은 좌우 반전 규칙 */
    if (pose === 'slash' || pose === 'slash-high' || pose === 'slash-low') return dir === 'R' || dir === 'UR' || dir === 'DR';
    if (pose === 'parry' || pose === 'parry-high' || pose === 'parry-low') return dir === 'R' || dir === 'DR';
    if (pose === 'ult') return dir === 'R';
    return false;
  }; 

  /* ---------- 제1장 경기 — 산채 6스테이지 ---------- */
  /* hand: 몸 이미지(좌우 반전 후) 기준 무기 손 위치 % . flip: 이미지 좌우 반전(오른쪽의 주인공을 향해 섬) */
  BK.ENEMIES = [
    {
      id: 'dolsoe', name: '돌쇠', title: '산채 패거리', weapon: '몽둥이',
      hp: 55, damage: 14, staggerMs: 1600, phase2: false,
      patterns: [
        { id: 'd-h1', name: '횡후리기', hits: [{ dir: 'R', windup: 900 }] },
        { id: 'd-h2', name: '되후리기', hits: [{ dir: 'L', windup: 900 }] },
        { id: 'd-d1', name: '사선 내려치기', hits: [{ dir: 'UL', windup: 960 }] },
        { id: 'd-d2', name: '사선 올려치기', hits: [{ dir: 'UR', windup: 960 }] },
        { id: 'd-ow', name: '하단 내려치기', hits: [{ dir: 'LOW', windup: 1000 }] },
        { id: 'd-hv', name: '머리통 강타', hits: [{ dir: 'LOW', heavy: true, windup: 1240 }] }
      ]
    },
    {
      id: 'chilseong', name: '칠성', title: '산채 패거리', weapon: '단도',
      hp: 65, damage: 15, staggerMs: 1550, phase2: false,
      patterns: [
        { id: 'c-1', name: '반달 긋기', hits: [{ dir: 'UR', windup: 800 }] },
        { id: 'c-2', name: '역그어 긋기', hits: [{ dir: 'UL', windup: 800 }] },
        { id: 'c-3', name: '연속 단도', hits: [{ dir: 'R', windup: 780 }, { dir: 'L', windup: 700, gap: 140 }] },
        { id: 'c-4', name: '찌르기', hits: [{ dir: 'THRUST', windup: 840 }] },
        { id: 'c-5', name: '급소 찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1140 }] }
      ]
    },
    {
      id: 'seokgu', name: '석구', title: '산채 패거리', weapon: '죽창',
      hp: 72, damage: 17, staggerMs: 1500, phase2: false,
      patterns: [
        { id: 's-1', name: '죽창 찌르기', hits: [{ dir: 'THRUST', windup: 880 }] },
        { id: 's-2', name: '연속 찌르기', hits: [{ dir: 'THRUST', windup: 840 }, { dir: 'THRUST', windup: 740, gap: 140 }] },
        { id: 's-3', name: '창대 후리기', hits: [{ dir: 'L', windup: 940 }] },
        { id: 's-4', name: '창대 훑기', hits: [{ dir: 'R', windup: 940 }] },
        { id: 's-5', name: '창대 내려찍기', hits: [{ dir: 'LOW', heavy: true, windup: 1200 }] }
      ]
    },
    {
      id: 'deokbae', name: '덕배', title: '산채 패거리', weapon: '환도',
      hp: 85, damage: 18, staggerMs: 1600, phase2: false,
      patterns: [
        { id: 'k-1', name: '환도 가로베기', hits: [{ dir: 'R', windup: 880 }] },
        { id: 'k-2', name: '환도 되베기', hits: [{ dir: 'L', windup: 880 }] },
        { id: 'k-3', name: '좌상 베기', hits: [{ dir: 'UL', windup: 920 }] },
        { id: 'k-4', name: '우상 베기', hits: [{ dir: 'UR', windup: 920 }] },
        { id: 'k-5', name: '연환 베기', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 760, gap: 140 }] },
        { id: 'k-6', name: '하단 내려베기', hits: [{ dir: 'LOW', windup: 960 }] },
        { id: 'k-7', name: '환도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1200 }] }
      ]
    },
    {
      id: 'chunsam', name: '춘삼', title: '산채 패거리', weapon: '대도',
      hp: 100, damage: 20, staggerMs: 1700, phase2: false,
      patterns: [
        { id: 'n-1', name: '대도 횡베기', hits: [{ dir: 'R', windup: 960 }] },
        { id: 'n-2', name: '대도 되횡베기', hits: [{ dir: 'L', windup: 960 }] },
        { id: 'n-3', name: '대도 내려베기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'n-4', name: '대도 올려베기', hits: [{ dir: 'UR', windup: 980 }] },
        { id: 'n-5', name: '사선 연격', hits: [{ dir: 'UR', windup: 960 }, { dir: 'L', windup: 840, gap: 150 }] },
        { id: 'n-6', name: '파쇄 강타', hits: [{ dir: 'R', heavy: true, windup: 1260 }] },
        { id: 'n-7', name: '대도 강내려찍기', hits: [{ dir: 'LOW', heavy: true, windup: 1300 }] }
      ]
    },
    {
      id: 'gwakdusik', name: '곽두식', title: '산채 두목', weapon: '예도 · 큰 환도',
      hp: 300, damage: 22, staggerMs: 2200, phase2: true, phase2Scale: 0.86, boss: true,
      patterns: [
        { id: 'g-1', name: '큰 환도 횡베기', w: 'main', hits: [{ dir: 'R', windup: 980 }] },
        { id: 'g-2', name: '큰 환도 되횡베기', w: 'main', hits: [{ dir: 'L', windup: 980 }] },
        { id: 'g-3', name: '큰 환도 내려베기', w: 'main', hits: [{ dir: 'LOW', windup: 1040 }] },
        { id: 'g-4', name: '예도 연속 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 780 }, { dir: 'THRUST', windup: 700, gap: 140 }] },
        { id: 'g-5', name: '예도 좌우 긋기', w: 'off', hits: [{ dir: 'UL', windup: 780 }, { dir: 'R', windup: 720, gap: 140 }] },
        { id: 'g-6', name: '연환 이단 베기', w: 'main', hits: [{ dir: 'L', windup: 940 }, { dir: 'R', windup: 840, gap: 150 }] },
        { id: 'g-7', name: '두목의 일격', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1280 }] }
      ],
      phase2Patterns: [
        { id: 'g2-1', name: '곽두식의 분노', w: 'main', hits: [{ dir: 'L', heavy: true, windup: 1120 }, { dir: 'R', windup: 860, gap: 170 }] },
        { id: 'g2-2', name: '삼연 베기', w: 'main', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 820, gap: 140 }, { dir: 'LOW', windup: 860, gap: 140 }] },
        { id: 'g2-3', name: '예도 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 720 }, { dir: 'UR', windup: 720, gap: 130 }, { dir: 'R', windup: 700, gap: 130 }] },
        { id: 'g2-4', name: '분노의 강베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1160 }] },
        { id: 'g2-5', name: '큰 환도 사선 베기', w: 'main', hits: [{ dir: 'UR', windup: 940 }, { dir: 'UL', windup: 860, gap: 140 }] }
      ]
    }
  ];
  /* ---------- v6: 제2장 충청 (삼남 대로 주막 거리) — 보부상·왈패 6스테이지 ----------
     복식·무기 고증: 무명 두루마기·벙거지·행전·짚신 / 몽둥이·예도·단검·편곤·쌍단도(모두 『무예도보통지』 계열 조선 병기).
     제2장 특색 기믹 = 엇박자 페이크: hits에 fake(ms)가 있으면 예고가 정상 지점에서 0.82 부근에 머물며 잠시 멈칫한 뒤
     실제로는 fake 만큼 늦게 내려온다. (chooseAttack 은 fake 를 그대로 전달, 전투 런타임은 telegraphProgress/inFeintHold 사용) */
  BK.CH2_ENEMIES = [
    {
      id: 'jeomdol', chapter: 2, name: '점돌', title: '보부상 왈패', weapon: '몽둥이',
      hp: 66, damage: 16, staggerMs: 1580, phase2: false,
      patterns: [
        { id: 'jd-1', name: '엇박 내려치기', hits: [{ dir: 'LOW', windup: 980, fake: 360 }] },
        { id: 'jd-2', name: '횡후리기', hits: [{ dir: 'R', windup: 900 }] },
        { id: 'jd-3', name: '되후리기', hits: [{ dir: 'L', windup: 900 }] },
        { id: 'jd-4', name: '엇박 사선치기', hits: [{ dir: 'UL', windup: 960, fake: 320 }] },
        { id: 'jd-5', name: '사선 올려치기', hits: [{ dir: 'UR', windup: 960 }] },
        { id: 'jd-6', name: '머리통 강타', hits: [{ dir: 'LOW', heavy: true, windup: 1260 }] }
      ]
    },
    {
      id: 'mansu', chapter: 2, name: '만수', title: '주막 왈패', weapon: '예도 · 짧은 칼',
      hp: 76, damage: 17, staggerMs: 1560, phase2: false,
      patterns: [
        { id: 'ms-1', name: '예도 가로베기', hits: [{ dir: 'R', windup: 880 }] },
        { id: 'ms-2', name: '예도 되베기', hits: [{ dir: 'L', windup: 880 }] },
        { id: 'ms-3', name: '엇박 내려베기', hits: [{ dir: 'LOW', windup: 940, fake: 340 }] },
        { id: 'ms-4', name: '예도 찌르기', hits: [{ dir: 'THRUST', windup: 840 }] },
        { id: 'ms-5', name: '엇박 연속 베기', hits: [{ dir: 'R', windup: 840 }, { dir: 'L', windup: 760, gap: 140, fake: 300 }] },
        { id: 'ms-6', name: '예도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1200 }] }
      ]
    },
    {
      id: 'yongchil', chapter: 2, name: '용칠', title: '주막 왈패', weapon: '단검',
      hp: 84, damage: 18, staggerMs: 1520, phase2: false,
      patterns: [
        { id: 'yc-1', name: '빠른 찌르기', hits: [{ dir: 'THRUST', windup: 760 }] },
        { id: 'yc-2', name: '엇박 찌르기', hits: [{ dir: 'THRUST', windup: 780, fake: 340 }] },
        { id: 'yc-3', name: '연속 찌르기', hits: [{ dir: 'THRUST', windup: 780 }, { dir: 'THRUST', windup: 680, gap: 130 }] },
        { id: 'yc-4', name: '엇박 올려긋기', hits: [{ dir: 'UR', windup: 800, fake: 300 }] },
        { id: 'yc-5', name: '급소 강찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1120 }] }
      ]
    },
    {
      id: 'bonggu', chapter: 2, name: '봉구', title: '보부상 왈패', weapon: '편곤',
      hp: 96, damage: 20, staggerMs: 1660, phase2: false,
      patterns: [
        { id: 'bg-1', name: '편곤 휘두르기', hits: [{ dir: 'R', windup: 1020 }] },
        { id: 'bg-2', name: '엇박 편곤 내려찍기', hits: [{ dir: 'LOW', windup: 1080, fake: 420 }] },
        { id: 'bg-3', name: '편곤 되휘두르기', hits: [{ dir: 'L', windup: 1020 }] },
        { id: 'bg-4', name: '엇박 사선 휘두르기', hits: [{ dir: 'UL', windup: 1040, fake: 400 }] },
        { id: 'bg-5', name: '편곤 연타', hits: [{ dir: 'R', windup: 1000 }, { dir: 'L', windup: 900, gap: 160 }] },
        { id: 'bg-6', name: '편곤 강회전', hits: [{ dir: 'LOW', heavy: true, windup: 1340 }] }
      ]
    },
    {
      id: 'guicheol', chapter: 2, name: '귀철', title: '주막 왈패', weapon: '쌍단도',
      hp: 110, damage: 21, staggerMs: 1640, phase2: false,
      patterns: [
        { id: 'gc-1', name: '쌍단도 교차 베기', hits: [{ dir: 'UL', windup: 840 }, { dir: 'R', windup: 760, gap: 140 }] },
        { id: 'gc-2', name: '엇박 쌍베기', hits: [{ dir: 'L', windup: 860, fake: 320 }, { dir: 'R', windup: 760, gap: 140 }] },
        { id: 'gc-3', name: '쌍단도 연속 찌르기', hits: [{ dir: 'THRUST', windup: 780 }, { dir: 'THRUST', windup: 700, gap: 130 }] },
        { id: 'gc-4', name: '엇박 하단 쌍베기', hits: [{ dir: 'LOW', windup: 900, fake: 340 }, { dir: 'L', windup: 800, gap: 140 }] },
        { id: 'gc-5', name: '쌍단도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1220 }] }
      ]
    },
    {
      id: 'baekchangho', chapter: 2, name: '백창호', title: '왈패 총수', weapon: '편곤 · 쌍단도',
      hp: 340, damage: 25, staggerMs: 2200, phase2: true, phase2Scale: 0.85, boss: true,
      patterns: [
        { id: 'bc-1', name: '편곤 횡휘두르기', w: 'main', hits: [{ dir: 'R', windup: 1000 }] },
        { id: 'bc-2', name: '쌍단도 연속 베기', w: 'off', hits: [{ dir: 'L', windup: 880 }, { dir: 'R', windup: 780, gap: 140 }] },
        { id: 'bc-3', name: '엇박 편곤 내려찍기', w: 'main', hits: [{ dir: 'LOW', windup: 1060, fake: 400 }] },
        { id: 'bc-4', name: '엇박 쌍단도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 800, fake: 340 }, { dir: 'R', windup: 740, gap: 140 }] },
        { id: 'bc-5', name: '편곤 사선 휘두르기', w: 'main', hits: [{ dir: 'UL', windup: 1000 }] },
        { id: 'bc-6', name: '총수의 일격', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1300 }] }
      ],
      phase2Patterns: [
        { id: 'bc2-1', name: '왈패 총수의 격노', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1140 }, { dir: 'R', windup: 860, gap: 170 }] },
        { id: 'bc2-2', name: '엇박 삼연 베기', w: 'off', hits: [{ dir: 'R', windup: 880, fake: 300 }, { dir: 'L', windup: 800, gap: 140 }, { dir: 'LOW', windup: 860, gap: 140, fake: 300 }] },
        { id: 'bc2-3', name: '엇박 편곤 난무', w: 'main', hits: [{ dir: 'L', windup: 960, fake: 380 }, { dir: 'R', windup: 840, gap: 160, fake: 300 }] },
        { id: 'bc2-4', name: '총수의 강베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1180 }] },
        { id: 'bc2-5', name: '쌍단도 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 740 }, { dir: 'UR', windup: 740, gap: 130 }, { dir: 'R', windup: 720, gap: 130 }] }
      ]
    }
  ];
  /* ---------- v7: 제3장 전라 (남도 나루터·포구) — 밀수꾼 6스테이지 ----------
     복식·무기 고증: 젖은 삼베 저고리·바지·머리수건·행전/짚신 / 노·몽둥이·갈고리·환도·등패(등나무 방패)·요도·쌍검 (『무예도보통지』 계열 조선 병기).
     제3장 특색 기믹 = 등패 방어 → 기습 반격: 달수(sh.dalsu)·보스 장칠복이 shield 설정을 가지며,
     경직이 풀리면 등패 가드 자세(shield) → 플레이어가 베면 deflect(튕김 · 균형 +15 · 즉시 기습 반격) /
     기다리면 guardMs 뒤 기습 반격 예고(riposte 패턴 · 쳐내기/회피/파강) / 일섬·파진·처형 일섬으로 뚫기. */
  BK.CH3_ENEMIES = [
    {
      id: 'manbok', chapter: 3, name: '만복', title: '나루터 밀수꾼', weapon: '노 · 몽둥이',
      hp: 72, damage: 17, staggerMs: 1600, phase2: false,
      patterns: [
        { id: 'mb-1', name: '노 횡후리기', hits: [{ dir: 'R', windup: 1080 }] },
        { id: 'mb-2', name: '노 되후리기', hits: [{ dir: 'L', windup: 1080 }] },
        { id: 'mb-3', name: '노 내려찍기', hits: [{ dir: 'LOW', windup: 1160 }] },
        { id: 'mb-4', name: '노 찌르기', hits: [{ dir: 'THRUST', windup: 1000 }] },
        { id: 'mb-5', name: '노 연속 후리기', hits: [{ dir: 'R', windup: 1040 }, { dir: 'L', windup: 940, gap: 170 }] },
        { id: 'mb-6', name: '노 사선 후리기', hits: [{ dir: 'UL', windup: 1020 }] },
        { id: 'mb-7', name: '밧줄 감은 노 강타', hits: [{ dir: 'LOW', heavy: true, windup: 1380 }] }
      ]
    },
    {
      id: 'gaedong', chapter: 3, name: '개동', title: '나루터 밀수꾼', weapon: '갈고리',
      hp: 82, damage: 18, staggerMs: 1540, phase2: false,
      patterns: [
        { id: 'gd-1', name: '갈고리 긁기', hits: [{ dir: 'UL', windup: 900 }] },
        { id: 'gd-2', name: '갈고리 당기기', hits: [{ dir: 'R', windup: 920 }] },
        { id: 'gd-3', name: '갈고리 찌르기', hits: [{ dir: 'THRUST', windup: 880 }] },
        { id: 'gd-4', name: '갈고리 연속 찌르기', hits: [{ dir: 'THRUST', windup: 880 }, { dir: 'THRUST', windup: 760, gap: 150 }] },
        { id: 'gd-5', name: '갈고리 되긋기', hits: [{ dir: 'UR', windup: 920 }] },
        { id: 'gd-6', name: '갈고리 강찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1240 }] }
      ]
    },
    {
      id: 'sucheol', chapter: 3, name: '수철', title: '포구 밀수꾼', weapon: '환도',
      hp: 92, damage: 19, staggerMs: 1620, phase2: false,
      patterns: [
        { id: 'sc-1', name: '환도 가로베기', hits: [{ dir: 'R', windup: 920 }] },
        { id: 'sc-2', name: '환도 되베기', hits: [{ dir: 'L', windup: 920 }] },
        { id: 'sc-3', name: '환도 연환 베기', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 800, gap: 150 }] },
        { id: 'sc-4', name: '환도 좌상 베기', hits: [{ dir: 'UL', windup: 940 }] },
        { id: 'sc-5', name: '환도 하단 베기', hits: [{ dir: 'LOW', windup: 980 }] },
        { id: 'sc-6', name: '환도 올려베기', hits: [{ dir: 'UR', windup: 960 }] },
        { id: 'sc-7', name: '환도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1240 }] }
      ]
    },
    {
      id: 'dalsu', chapter: 3, name: '달수', title: '포구 밀수꾼', weapon: '등패 · 요도',
      hp: 104, damage: 21, staggerMs: 1600, phase2: false,
      /* v7: 등패 방어 → 기습 반격 (부하 최초의 패수) */
      shield: { guardMs: 2000, badge: '등패 방어',
        riposte: [
          { id: 'ds-rp1', name: '기습 반격 · 요도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 750 }] },
          { id: 'ds-rp2', name: '기습 반격 · 요도 가로베기', w: 'off', hits: [{ dir: 'R', windup: 760 }] }
        ] },
      patterns: [
        { id: 'ds-1', name: '패 뒤 요도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 920 }] },
        { id: 'ds-2', name: '요도 가로베기', w: 'off', hits: [{ dir: 'R', windup: 900 }] },
        { id: 'ds-3', name: '등패 밀치기', w: 'main', hits: [{ dir: 'R', windup: 1040 }] },
        { id: 'ds-4', name: '요도 연속 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 860 }, { dir: 'THRUST', windup: 760, gap: 140 }] },
        { id: 'ds-5', name: '등패 내려찍기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1300 }] }
      ]
    },
    {
      id: 'hwangga', chapter: 3, name: '황가', title: '포구 밀수꾼', weapon: '쌍검',
      hp: 118, damage: 22, staggerMs: 1660, phase2: false,
      patterns: [
        { id: 'hg-1', name: '쌍검 교차 베기', hits: [{ dir: 'UL', windup: 820 }, { dir: 'R', windup: 740, gap: 130 }] },
        { id: 'hg-2', name: '쌍검 연속 찌르기', hits: [{ dir: 'THRUST', windup: 760 }, { dir: 'THRUST', windup: 680, gap: 120 }, { dir: 'THRUST', windup: 680, gap: 120 }] },
        { id: 'hg-3', name: '쌍검 하단 쌍베기', hits: [{ dir: 'LOW', windup: 860 }, { dir: 'L', windup: 760, gap: 130 }] },
        { id: 'hg-4', name: '쌍검 올려긋기', hits: [{ dir: 'UR', windup: 780 }, { dir: 'UL', windup: 740, gap: 130 }] },
        { id: 'hg-5', name: '쌍검 삼연 난무', hits: [{ dir: 'R', windup: 760 }, { dir: 'L', windup: 700, gap: 120 }, { dir: 'LOW', windup: 720, gap: 120 }] },
        { id: 'hg-6', name: '쌍검 강베기', hits: [{ dir: 'R', heavy: true, windup: 1180 }] }
      ]
    },
    {
      id: 'jangchilbok', chapter: 3, name: '장칠복', title: '밀수꾼 두목', weapon: '등패 · 환도',
      hp: 400, damage: 26, staggerMs: 2200, phase2: true, phase2Scale: 0.85, boss: true,
      /* v7: 등패 방어 → 기습 반격 특화 보스 — 2페이즈 격노 시 가드가 짧아지고 기습 반격에 붉은 강타가 섞인다 */
      shield: { guardMs: 2200, guardMs2: 1600, badge: '등패 방어',
        riposte: [
          { id: 'jc-rp1', name: '기습 반격 · 환도 횡베기', w: 'main', hits: [{ dir: 'R', windup: 780 }] },
          { id: 'jc-rp2', name: '기습 반격 · 환도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 760 }] }
        ],
        riposte2: [
          { id: 'jc2-rp1', name: '기습 반격 · 격노의 강베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 820 }] },
          { id: 'jc2-rp2', name: '기습 반격 · 환도 연환', w: 'off', hits: [{ dir: 'R', windup: 700 }, { dir: 'L', windup: 640, gap: 140 }] }
        ] },
      patterns: [
        { id: 'jc-1', name: '환도 횡베기', w: 'main', hits: [{ dir: 'R', windup: 1000 }] },
        { id: 'jc-2', name: '등패 밀치기', w: 'main', hits: [{ dir: 'THRUST', windup: 1040 }] },
        { id: 'jc-3', name: '환도 연환 베기', w: 'off', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 800, gap: 140 }] },
        { id: 'jc-4', name: '환도 사선 베기', w: 'main', hits: [{ dir: 'UL', windup: 980 }] },
        { id: 'jc-5', name: '등패 아래 내려치기', w: 'main', hits: [{ dir: 'LOW', windup: 1060 }] },
        { id: 'jc-6', name: '두목의 강베기', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1300 }] }
      ],
      phase2Patterns: [
        { id: 'jc2-1', name: '두목의 격노', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1140 }, { dir: 'L', windup: 860, gap: 160 }] },
        { id: 'jc2-2', name: '등패 강밀치기', w: 'main', hits: [{ dir: 'THRUST', heavy: true, windup: 1240 }] },
        { id: 'jc2-3', name: '환도 삼연 베기', w: 'off', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 780, gap: 130 }, { dir: 'LOW', windup: 820, gap: 130 }] },
        { id: 'jc2-4', name: '환도 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 740 }, { dir: 'UR', windup: 740, gap: 120 }, { dir: 'R', windup: 720, gap: 120 }] },
        { id: 'jc2-5', name: '격노의 강베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1180 }] }
      ]
    }
  ];
  /* ---------- v9: 제4장 경상 (동남 해안 읍성·객사 마당) — 왜구식 혼용 잔당·세도가 사병 6스테이지 ----------
     복식·무기 고증: 호의·전복(戰服)·행전·짚신 / 환도·쌍단도·협도·예도·장창·쌍수도(두 자루 장도) — 『무예도보통지』 계열 조선 병기.
     제4장 특색 기믹 = 4연타 맹공(연속 쳐내기 리듬): hits 가 4타인 패턴은 '맹공'으로 1~3타를 쳐내도 적이 경직되지 않고
     흐름을 이어 간다. 4타를 모두 쳐내면 '4연타 맹공 돌파!' — 기·균형 보너스와 함께 경직/처형 찬스.
     한 타라도 놓치면(맞음·막기·회피·빗나간 쳐내기) 맹공이 끊긴다. (BK.RUSH · BK.isRushPattern) */
  BK.CH4_ENEMIES = [
    {
      id: 'namgi', chapter: 4, name: '남기', title: '읍성 탈영병', weapon: '환도',
      hp: 84, damage: 18, staggerMs: 1580, phase2: false,
      patterns: [
        { id: 'nm-1', name: '환도 가로베기', hits: [{ dir: 'R', windup: 920 }] },
        { id: 'nm-2', name: '환도 되베기', hits: [{ dir: 'L', windup: 920 }] },
        { id: 'nm-3', name: '환도 사선베기', hits: [{ dir: 'UL', windup: 960 }] },
        { id: 'nm-4', name: '환도 올려베기', hits: [{ dir: 'UR', windup: 960 }] },
        { id: 'nm-5', name: '4연타 맹공 · 환도 난타', hits: [{ dir: 'R', windup: 880 }, { dir: 'L', windup: 780, gap: 150 }, { dir: 'R', windup: 760, gap: 140 }, { dir: 'LOW', windup: 820, gap: 140 }] },
        { id: 'nm-6', name: '환도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1240 }] }
      ]
    },
    {
      id: 'junseok', chapter: 4, name: '준석', title: '왜구 혼성 잔당', weapon: '쌍단도',
      hp: 94, damage: 19, staggerMs: 1540, phase2: false,
      patterns: [
        { id: 'js-1', name: '쌍단도 교차 베기', hits: [{ dir: 'UL', windup: 840 }, { dir: 'R', windup: 740, gap: 130 }] },
        { id: 'js-2', name: '쌍단도 연속 찌르기', hits: [{ dir: 'THRUST', windup: 800 }, { dir: 'THRUST', windup: 700, gap: 120 }] },
        { id: 'js-3', name: '4연타 맹공 · 쌍단도 난무', hits: [{ dir: 'R', windup: 820 }, { dir: 'L', windup: 740, gap: 140 }, { dir: 'UL', windup: 740, gap: 130 }, { dir: 'R', windup: 760, gap: 130 }] },
        { id: 'js-4', name: '쌍단도 하단 쌍베기', hits: [{ dir: 'LOW', windup: 860 }, { dir: 'L', windup: 760, gap: 130 }] },
        { id: 'js-5', name: '쌍단도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1200 }] }
      ]
    },
    {
      id: 'byeongcheol', chapter: 4, name: '병철', title: '세도가 사병', weapon: '협도',
      hp: 106, damage: 20, staggerMs: 1660, phase2: false,
      patterns: [
        { id: 'bch-1', name: '협도 횡베기', hits: [{ dir: 'R', windup: 1040 }] },
        { id: 'bch-2', name: '협도 내려베기', hits: [{ dir: 'LOW', windup: 1100 }] },
        { id: 'bch-3', name: '4연타 맹공 · 협도 휩쓸기', hits: [{ dir: 'R', windup: 980 }, { dir: 'L', windup: 880, gap: 160 }, { dir: 'LOW', windup: 940, gap: 150 }, { dir: 'R', windup: 900, gap: 150 }] },
        { id: 'bch-4', name: '협도 찌르기', hits: [{ dir: 'THRUST', windup: 1000 }] },
        { id: 'bch-5', name: '협도 사선 베기', hits: [{ dir: 'UL', windup: 1020 }] },
        { id: 'bch-6', name: '협도 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1360 }] }
      ]
    },
    {
      id: 'muyeong', chapter: 4, name: '무영', title: '세도가 사병', weapon: '예도',
      hp: 116, damage: 22, staggerMs: 1620, phase2: false,
      patterns: [
        { id: 'my-1', name: '예도 가로베기', hits: [{ dir: 'R', windup: 940 }] },
        { id: 'my-2', name: '예도 되베기', hits: [{ dir: 'L', windup: 940 }] },
        { id: 'my-3', name: '4연타 맹공 · 예도 연참', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 820, gap: 150 }, { dir: 'UL', windup: 840, gap: 140 }, { dir: 'LOW', windup: 900, gap: 140 }] },
        { id: 'my-4', name: '예도 찌르기', hits: [{ dir: 'THRUST', windup: 900 }] },
        { id: 'my-5', name: '예도 내려베기', hits: [{ dir: 'LOW', windup: 1000 }] },
        { id: 'my-6', name: '예도 강베기', hits: [{ dir: 'LOW', heavy: true, windup: 1300 }] }
      ]
    },
    {
      id: 'gangtae', chapter: 4, name: '강태', title: '세도가 창수', weapon: '장창',
      hp: 130, damage: 23, staggerMs: 1640, phase2: false,
      patterns: [
        { id: 'gt-1', name: '장창 찌르기', hits: [{ dir: 'THRUST', windup: 1000 }] },
        { id: 'gt-2', name: '장창 연속 찌르기', hits: [{ dir: 'THRUST', windup: 940 }, { dir: 'THRUST', windup: 820, gap: 150 }] },
        { id: 'gt-3', name: '4연타 맹공 · 장창 난자', hits: [{ dir: 'THRUST', windup: 900 }, { dir: 'THRUST', windup: 800, gap: 150 }, { dir: 'THRUST', windup: 780, gap: 140 }, { dir: 'LOW', windup: 900, gap: 150 }] },
        { id: 'gt-4', name: '장창 휘두르기', hits: [{ dir: 'R', windup: 1040 }] },
        { id: 'gt-5', name: '장창 되휘두르기', hits: [{ dir: 'L', windup: 1040 }] },
        { id: 'gt-6', name: '장창 강찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1340 }] }
      ]
    },
    {
      id: 'domujin', chapter: 4, name: '도무진', title: '세도가 사병장', weapon: '두정갑 · 쌍수도',
      hp: 460, damage: 27, staggerMs: 2200, phase2: true, phase2Scale: 0.85, boss: true,
      /* v9: 4연타 맹공 특화 보스 — 1페이즈부터 4연타 2종, 격노 시 4연타 2종 + 삼연 난무에 예고 0.85배 */
      patterns: [
        { id: 'dm-1', name: '쌍수도 연참', w: 'main', hits: [{ dir: 'R', windup: 960 }, { dir: 'L', windup: 860, gap: 140 }] },
        { id: 'dm-2', name: '쌍수도 교차베기', w: 'off', hits: [{ dir: 'UL', windup: 940 }, { dir: 'R', windup: 820, gap: 140 }] },
        { id: 'dm-3', name: '4연타 맹공 · 쌍수도 사연베기', w: 'main', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 800, gap: 150 }, { dir: 'UL', windup: 800, gap: 140 }, { dir: 'R', windup: 820, gap: 140 }] },
        { id: 'dm-4', name: '4연타 맹공 · 쌍수도 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 820 }, { dir: 'UR', windup: 760, gap: 140 }, { dir: 'R', windup: 760, gap: 140 }, { dir: 'LOW', windup: 880, gap: 140 }] },
        { id: 'dm-5', name: '쌍수도 찌르기', w: 'main', hits: [{ dir: 'THRUST', windup: 900 }] },
        { id: 'dm-6', name: '사병장의 일격', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1320 }] }
      ],
      phase2Patterns: [
        { id: 'dm2-1', name: '격노의 4연타 · 쌍수도 폭풍', w: 'main', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 760, gap: 130 }, { dir: 'UL', windup: 760, gap: 130 }, { dir: 'R', windup: 760, gap: 130 }] },
        { id: 'dm2-2', name: '격노의 4연타 · 쌍수도 광란', w: 'off', hits: [{ dir: 'LOW', windup: 900 }, { dir: 'R', windup: 800, gap: 140 }, { dir: 'L', windup: 800, gap: 130 }, { dir: 'UL', windup: 800, gap: 130 }] },
        { id: 'dm2-3', name: '쌍수도 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 760 }, { dir: 'UR', windup: 740, gap: 120 }, { dir: 'R', windup: 720, gap: 120 }] },
        { id: 'dm2-4', name: '격노의 강베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1180 }] },
        { id: 'dm2-5', name: '사병장의 격노', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1120 }, { dir: 'R', windup: 840, gap: 160 }] }
      ]
    }
  ];
  /* ---------- v10: 제5장 강원 (태백산 화적 소굴) — 거친 가죽 덧옷·베잠방이 화적 6스테이지 ----------
     복식·무기 고증: 거친 가죽 덧옷(deot-ot)·베잠방이(짧은 베 바지)·행전·짚신 / 나무도끼·큰도끼·철퇴·협도·쌍수도·월도(언월도).
     제5장 특색 기믹 = 가드 파괴 강타(hits[].crush = true, heavy 동반): 막기 홀드로 버티면 가드가 통째로 부서지고(가드 붕괴 + 기 손실 + 긴 경직),
     간발 회피 또는 파강(破剛)으로 넘기면 큰 반격 창 · 균형 보상이 따라온다. (resolveIncoming · BK.CRUSH) */
  BK.CH5_ENEMIES = [
    {
      id: 'sandol', chapter: 5, name: '산돌', title: '화적 도끼수', weapon: '나무도끼',
      hp: 96, damage: 20, staggerMs: 1500, phase2: false,
      patterns: [
        { id: 'sd-1', name: '나무도끼 횡베기', hits: [{ dir: 'R', windup: 880 }] },
        { id: 'sd-2', name: '나무도끼 되베기', hits: [{ dir: 'L', windup: 880 }] },
        { id: 'sd-3', name: '나무도끼 내려찍기', hits: [{ dir: 'LOW', windup: 960 }] },
        { id: 'sd-4', name: '찍고 되베기', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 740, gap: 140 }] },
        { id: 'sd-5', name: '도끼 강내려찍기', hits: [{ dir: 'LOW', heavy: true, windup: 1220 }] },
        { id: 'sd-6', name: '가드 파괴 강타 · 도끼 장타', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1360 }] }
      ]
    },
    {
      id: 'gombae', chapter: 5, name: '곰배', title: '화적 도끼잡이', weapon: '큰도끼',
      hp: 106, damage: 21, staggerMs: 1620, phase2: false,
      patterns: [
        { id: 'gb-1', name: '큰도끼 횡베기', hits: [{ dir: 'R', windup: 1000 }] },
        { id: 'gb-2', name: '큰도끼 내려베기', hits: [{ dir: 'LOW', windup: 1060 }] },
        { id: 'gb-3', name: '큰도끼 사선베기', hits: [{ dir: 'UL', windup: 1020 }] },
        { id: 'gb-4', name: '큰도끼 연속 베기', hits: [{ dir: 'L', windup: 960 }, { dir: 'R', windup: 880, gap: 150 }] },
        { id: 'gb-5', name: '큰도끼 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1360 }] },
        { id: 'gb-6', name: '가드 파괴 강타 · 큰도끼 분쇄', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1420 }] }
      ]
    },
    {
      id: 'geoseok', chapter: 5, name: '거석', title: '화적 철퇴수', weapon: '철퇴',
      hp: 118, damage: 22, staggerMs: 1680, phase2: false,
      patterns: [
        { id: 'gs-1', name: '철퇴 휘두르기', hits: [{ dir: 'R', windup: 1040 }] },
        { id: 'gs-2', name: '철퇴 되휘두르기', hits: [{ dir: 'L', windup: 1040 }] },
        { id: 'gs-3', name: '철퇴 내려찍기', hits: [{ dir: 'LOW', windup: 1100 }] },
        { id: 'gs-4', name: '철퇴 찌르기', hits: [{ dir: 'THRUST', windup: 1000 }] },
        { id: 'gs-5', name: '철퇴 강타', hits: [{ dir: 'R', heavy: true, windup: 1400 }] },
        { id: 'gs-6', name: '가드 파괴 강타 · 철퇴 분쇄', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1480 }] }
      ]
    },
    {
      id: 'taegil', chapter: 5, name: '태길', title: '화적 협도수', weapon: '협도',
      hp: 128, damage: 24, staggerMs: 1640, phase2: false,
      patterns: [
        { id: 'tg-1', name: '협도 횡베기', hits: [{ dir: 'R', windup: 960 }] },
        { id: 'tg-2', name: '협도 내려베기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'tg-3', name: '협도 찌르기', hits: [{ dir: 'THRUST', windup: 960 }] },
        { id: 'tg-4', name: '협도 사선 연격', hits: [{ dir: 'UL', windup: 940 }, { dir: 'R', windup: 840, gap: 140 }] },
        { id: 'tg-5', name: '협도 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1320 }] },
        { id: 'tg-6', name: '가드 파괴 강타 · 협도 쓸어치기', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1380 }] }
      ]
    },
    {
      id: 'cheolsan', chapter: 5, name: '철산', title: '화적 쌍도수', weapon: '쌍수도',
      hp: 142, damage: 25, staggerMs: 1620, phase2: false,
      patterns: [
        { id: 'cs-1', name: '쌍수도 연참', hits: [{ dir: 'R', windup: 880 }, { dir: 'L', windup: 780, gap: 140 }] },
        { id: 'cs-2', name: '쌍수도 교차베기', hits: [{ dir: 'UL', windup: 860 }, { dir: 'R', windup: 760, gap: 140 }] },
        { id: 'cs-3', name: '쌍수도 찌르기', hits: [{ dir: 'THRUST', windup: 880 }] },
        { id: 'cs-4', name: '쌍수도 삼연 난무', hits: [{ dir: 'THRUST', windup: 820 }, { dir: 'UR', windup: 760, gap: 130 }, { dir: 'R', windup: 760, gap: 130 }] },
        { id: 'cs-5', name: '쌍수도 강베기', hits: [{ dir: 'R', heavy: true, windup: 1280 }] },
        { id: 'cs-6', name: '가드 파괴 강타 · 쌍수도 십자베기', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1360 }] }
      ]
    },
    {
      id: 'mataesan', chapter: 5, name: '마태산', title: '화적 대장', weapon: '월도(언월도)',
      hp: 520, damage: 29, staggerMs: 2200, phase2: true, phase2Scale: 0.85, boss: true,
      /* v10: 가드 파괴 강타 특화 보스 — 1페이즈 강타 1종 + 붉은 강타 1종, 격노 시 강타 2종 + 붉은 강타 + 연타 */
      patterns: [
        { id: 'mt-1', name: '월도 횡베기', w: 'main', hits: [{ dir: 'R', windup: 1040 }] },
        { id: 'mt-2', name: '월도 내려베기', w: 'main', hits: [{ dir: 'LOW', windup: 1100 }] },
        { id: 'mt-3', name: '월도 되베기', w: 'main', hits: [{ dir: 'L', windup: 1020 }] },
        { id: 'mt-4', name: '월도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 960 }] },
        { id: 'mt-5', name: '월도 연속 베기', w: 'main', hits: [{ dir: 'R', windup: 960 }, { dir: 'L', windup: 880, gap: 150 }, { dir: 'LOW', windup: 980, gap: 160 }] },
        { id: 'mt-6', name: '가드 파괴 강타 · 월도 산베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1460 }] },
        { id: 'mt-7', name: '월도 붉은 강타', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1300 }] }
      ],
      phase2Patterns: [
        { id: 'mt2-1', name: '격노의 가드 파괴 강타 · 월도 십자베기', w: 'main', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1240 }] },
        { id: 'mt2-2', name: '격노의 가드 파괴 강타 · 월도 내려찍기', w: 'main', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1280 }] },
        { id: 'mt2-3', name: '월도 폭포 연참', w: 'main', hits: [{ dir: 'R', windup: 840 }, { dir: 'L', windup: 760, gap: 130 }, { dir: 'UL', windup: 760, gap: 130 }, { dir: 'LOW', windup: 880, gap: 140 }] },
        { id: 'mt2-4', name: '월도 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 760 }, { dir: 'UR', windup: 720, gap: 130 }, { dir: 'R', windup: 720, gap: 130 }] },
        { id: 'mt2-5', name: '격노의 붉은 강타', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1140 }] }
      ]
    }
  ];
  /* ---------- v11: 제6장 황해 (서해 관도·수탈 관아) — 전립·동다리·전복·요대·수화자 입은 관아 포졸·군관 6스테이지 ----------
     복식·무기 고증: 전립·동다리(소매 끝 황색)·전복·요대·수화자 / 육모방망이·장창·예도·협도·등패+환도·제독검+등패 — 『무예도보통지』 계열 조선 병기.
     제6장 특색 기믹 = 등패 수비 반격: 재덕(등패+환도)·보스 엄기태(제독검·등패)가 shield 설정을 가진다
     — 경직이 풀리면 등패 가드 자세(shield) → 베면 deflect(튕김 · 균형 +15 · 즉시 기습 반격) / 기다리면 guardMs 뒤 기습 반격 예고(riposte 패턴)
     / 일섬·파진·처형 일섬으로 뚫기. 엄기태는 2페이즈 진입 시 칼날 대치 力鬪(역투 · 힘겨루기)가 벌어진다. */
  BK.CH6_ENEMIES = [
    {
      id: 'chilbok', chapter: 6, name: '칠복', title: '관아 포졸', weapon: '육모방망이',
      hp: 104, damage: 21, staggerMs: 1520, phase2: false,
      patterns: [
        { id: 'cb-1', name: '육모방망이 횡후리기', hits: [{ dir: 'R', windup: 900 }] },
        { id: 'cb-2', name: '육모방망이 되후리기', hits: [{ dir: 'L', windup: 900 }] },
        { id: 'cb-3', name: '육모방망이 내려찍기', hits: [{ dir: 'LOW', windup: 980 }] },
        { id: 'cb-4', name: '육모방망이 연속 후리기', hits: [{ dir: 'R', windup: 880 }, { dir: 'L', windup: 760, gap: 140 }] },
        { id: 'cb-5', name: '육모방망이 사선 후리기', hits: [{ dir: 'UL', windup: 940 }] },
        { id: 'cb-6', name: '육모방망이 강타', hits: [{ dir: 'LOW', heavy: true, windup: 1240 }] }
      ]
    },
    {
      id: 'duchil', chapter: 6, name: '두칠', title: '관아 포졸', weapon: '장창',
      hp: 114, damage: 22, staggerMs: 1600, phase2: false,
      patterns: [
        { id: 'dh-1', name: '장창 찌르기', hits: [{ dir: 'THRUST', windup: 900 }] },
        { id: 'dh-2', name: '장창 연속 찌르기', hits: [{ dir: 'THRUST', windup: 860 }, { dir: 'THRUST', windup: 740, gap: 140 }] },
        { id: 'dh-3', name: '장창 휘두르기', hits: [{ dir: 'L', windup: 960 }] },
        { id: 'dh-4', name: '장창 되휘두르기', hits: [{ dir: 'R', windup: 960 }] },
        { id: 'dh-5', name: '장창 내려찍기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'dh-6', name: '장창 강찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1260 }] }
      ]
    },
    {
      id: 'sangho', chapter: 6, name: '상호', title: '관아 아전', weapon: '예도',
      hp: 126, damage: 23, staggerMs: 1580, phase2: false,
      patterns: [
        { id: 'sn-1', name: '예도 가로베기', hits: [{ dir: 'R', windup: 920 }] },
        { id: 'sn-2', name: '예도 되베기', hits: [{ dir: 'L', windup: 920 }] },
        { id: 'sn-3', name: '예도 사선베기', hits: [{ dir: 'UL', windup: 960 }] },
        { id: 'sn-4', name: '예도 찌르기', hits: [{ dir: 'THRUST', windup: 880 }] },
        { id: 'sn-5', name: '예도 연환 베기', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 800, gap: 140 }] },
        { id: 'sn-6', name: '예도 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1280 }] }
      ]
    },
    {
      id: 'taesik', chapter: 6, name: '태식', title: '관아 군관', weapon: '협도',
      hp: 138, damage: 24, staggerMs: 1660, phase2: false,
      patterns: [
        { id: 'tk-1', name: '협도 횡베기', hits: [{ dir: 'R', windup: 980 }] },
        { id: 'tk-2', name: '협도 내려베기', hits: [{ dir: 'LOW', windup: 1040 }] },
        { id: 'tk-3', name: '협도 찌르기', hits: [{ dir: 'THRUST', windup: 940 }] },
        { id: 'tk-4', name: '협도 사선 연격', hits: [{ dir: 'UL', windup: 940 }, { dir: 'R', windup: 840, gap: 140 }] },
        { id: 'tk-5', name: '협도 되쓸기', hits: [{ dir: 'L', windup: 1000 }] },
        { id: 'tk-6', name: '협도 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1340 }] }
      ]
    },
    {
      id: 'jaedeok', chapter: 6, name: '재덕', title: '관아 군관', weapon: '등패 · 환도',
      hp: 150, damage: 25, staggerMs: 1640, phase2: false,
      /* v11: 등패 수비 반격 — 방패를 들고 기다렸다 기습 반격 */
      shield: { guardMs: 1900, badge: '등패 방어',
        riposte: [
          { id: 'jdk-rp1', name: '기습 반격 · 환도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 760 }] },
          { id: 'jdk-rp2', name: '기습 반격 · 환도 횡베기', w: 'off', hits: [{ dir: 'R', windup: 770 }] }
        ] },
      patterns: [
        { id: 'jdk-1', name: '등패 밀치기', w: 'main', hits: [{ dir: 'R', windup: 1000 }] },
        { id: 'jdk-2', name: '환도 가로베기', w: 'off', hits: [{ dir: 'R', windup: 900 }] },
        { id: 'jdk-3', name: '환도 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 900 }] },
        { id: 'jdk-4', name: '환도 연환 베기', w: 'off', hits: [{ dir: 'R', windup: 880 }, { dir: 'L', windup: 780, gap: 140 }] },
        { id: 'jdk-5', name: '등패 내려찍기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1300 }] },
        { id: 'jdk-6', name: '환도 강베기', w: 'off', hits: [{ dir: 'L', heavy: true, windup: 1280 }] }
      ]
    },
    {
      id: 'eomgitae', chapter: 6, name: '엄기태', title: '부패 현감 호위장', weapon: '제독검 · 등패',
      hp: 560, damage: 30, staggerMs: 2200, phase2: true, phase2Scale: 0.85, boss: true,
      /* v11: 수비형 반격 보스 — 등패 방어 → 제독검 기습 반격, 2페이즈 진입 시 力鬪(역투 · 힘겨루기) */
      shield: { guardMs: 2100, guardMs2: 1500, badge: '등패 방어',
        riposte: [
          { id: 'eg-rp1', name: '기습 반격 · 제독검 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 780 }] },
          { id: 'eg-rp2', name: '기습 반격 · 제독검 횡베기', w: 'off', hits: [{ dir: 'R', windup: 790 }] }
        ],
        riposte2: [
          { id: 'eg2-rp1', name: '기습 반격 · 격노의 강베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 820 }] },
          { id: 'eg2-rp2', name: '기습 반격 · 제독검 연환', w: 'off', hits: [{ dir: 'R', windup: 700 }, { dir: 'L', windup: 640, gap: 140 }] }
        ] },
      patterns: [
        { id: 'eg-1', name: '제독검 횡베기', w: 'main', hits: [{ dir: 'R', windup: 1020 }] },
        { id: 'eg-2', name: '제독검 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 980 }] },
        { id: 'eg-3', name: '제독검 연속 찌르기', w: 'off', hits: [{ dir: 'THRUST', windup: 880 }, { dir: 'THRUST', windup: 780, gap: 140 }] },
        { id: 'eg-4', name: '제독검 내려베기', w: 'main', hits: [{ dir: 'LOW', windup: 1080 }] },
        { id: 'eg-5', name: '등패 밀치기', w: 'main', hits: [{ dir: 'THRUST', windup: 1060 }] },
        { id: 'eg-6', name: '제독검 강베기', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1320 }] },
        { id: 'eg-7', name: '등패 아래 내려치기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1340 }] }
      ],
      phase2Patterns: [
        { id: 'eg2-1', name: '격노의 제독검 강베기', w: 'main', hits: [{ dir: 'R', heavy: true, windup: 1140 }, { dir: 'L', windup: 860, gap: 160 }] },
        { id: 'eg2-2', name: '등패 강밀치기', w: 'main', hits: [{ dir: 'THRUST', heavy: true, windup: 1240 }] },
        { id: 'eg2-3', name: '제독검 삼연 베기', w: 'off', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 780, gap: 130 }, { dir: 'LOW', windup: 820, gap: 130 }] },
        { id: 'eg2-4', name: '제독검 난무', w: 'off', hits: [{ dir: 'THRUST', windup: 740 }, { dir: 'UR', windup: 740, gap: 120 }, { dir: 'R', windup: 720, gap: 120 }] },
        { id: 'eg2-5', name: '격노의 제독검 내려베기', w: 'main', hits: [{ dir: 'LOW', heavy: true, windup: 1180 }] }
      ]
    }
  ];
  /* ---------- v12: 제7장 평안 (서북 국경 봉수대·성곽) — 두정 피갑(가죽 못박이 갑옷)·전건(군모) 입은 국경 군병·장수 6스테이지 ----------
     복식·무기 고증: 두정 피갑·전건 / 장창·편곤·환도·협도·월도·마상월도 — 『무예도보통지』 계열 조선 병기.
     제7장 특색 기믹 = 긴 리치·큰 원호 베기: 장창·월도·마상월도의 긴 자루 원호 강타(가드 파괴 강타·붉은 강타)를
     막지 말고 간발 회피(큰 반격 창)나 파강(破剛)으로 홀린다. 보스 오경식은 2페이즈 진입 시 칼날 대치 力鬪(역투 · 힘겨루기). */
  BK.CH7_ENEMIES = [
    {
      id: 'deokman', chapter: 7, name: '덕만', title: '국경 보병', weapon: '장창',
      hp: 116, damage: 22, staggerMs: 1520, phase2: false,
      patterns: [
        { id: 'dkm-1', name: '장창 찌르기', hits: [{ dir: 'THRUST', windup: 900 }] },
        { id: 'dkm-2', name: '장창 연속 찌르기', hits: [{ dir: 'THRUST', windup: 860 }, { dir: 'THRUST', windup: 750, gap: 140 }] },
        { id: 'dkm-3', name: '장창 휘두르기', hits: [{ dir: 'L', windup: 980 }] },
        { id: 'dkm-4', name: '장창 되휘두르기', hits: [{ dir: 'R', windup: 980 }] },
        { id: 'dkm-5', name: '장창 내려찍기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'dkm-6', name: '장창 강찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1260 }] }
      ]
    },
    {
      id: 'seonggu', chapter: 7, name: '성구', title: '국경 보병', weapon: '편곤',
      hp: 128, damage: 23, staggerMs: 1580, phase2: false,
      patterns: [
        { id: 'sg-1', name: '편곤 횡후리기', hits: [{ dir: 'R', windup: 960 }] },
        { id: 'sg-2', name: '편곤 되후리기', hits: [{ dir: 'L', windup: 960 }] },
        { id: 'sg-3', name: '편곤 사선 후리기', hits: [{ dir: 'UL', windup: 980 }] },
        { id: 'sg-4', name: '편곤 연속 후리기', hits: [{ dir: 'L', windup: 900 }, { dir: 'R', windup: 800, gap: 140 }] },
        { id: 'sg-5', name: '편곤 내려찍기', hits: [{ dir: 'LOW', windup: 1040 }] },
        { id: 'sg-6', name: '편곤 강내려찍기', hits: [{ dir: 'LOW', heavy: true, windup: 1300 }] }
      ]
    },
    {
      id: 'gwangsu', chapter: 7, name: '광수', title: '국경 군관', weapon: '환도',
      hp: 138, damage: 24, staggerMs: 1560, phase2: false,
      patterns: [
        { id: 'gs-1', name: '환도 가로베기', hits: [{ dir: 'R', windup: 900 }] },
        { id: 'gs-2', name: '환도 되베기', hits: [{ dir: 'L', windup: 900 }] },
        { id: 'gs-3', name: '환도 사선베기', hits: [{ dir: 'UL', windup: 940 }] },
        { id: 'gs-4', name: '환도 찌르기', hits: [{ dir: 'THRUST', windup: 880 }] },
        { id: 'gs-5', name: '환도 연환 베기', hits: [{ dir: 'R', windup: 880 }, { dir: 'L', windup: 780, gap: 140 }] },
        { id: 'gs-6', name: '환도 강베기', hits: [{ dir: 'L', heavy: true, windup: 1260 }] }
      ]
    },
    {
      id: 'mincheol', chapter: 7, name: '민철', title: '국경 군관', weapon: '협도',
      hp: 150, damage: 25, staggerMs: 1640, phase2: false,
      patterns: [
        { id: 'mc-1', name: '협도 횡베기', hits: [{ dir: 'R', windup: 960 }] },
        { id: 'mc-2', name: '협도 내려베기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'mc-3', name: '협도 찌르기', hits: [{ dir: 'THRUST', windup: 940 }] },
        { id: 'mc-4', name: '협도 사선 연격', hits: [{ dir: 'UL', windup: 940 }, { dir: 'R', windup: 840, gap: 140 }] },
        { id: 'mc-5', name: '협도 되쓸기', hits: [{ dir: 'L', windup: 1000 }] },
        { id: 'mc-6', name: '협도 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1320 }] },
        { id: 'mc-7', name: '협도 큰 원호 가르기', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1380 }] }
      ]
    },
    {
      id: 'hyeokjin', chapter: 7, name: '혁진', title: '국경 월도수', weapon: '월도(언월도)',
      hp: 162, damage: 26, staggerMs: 1700, phase2: false,
      patterns: [
        { id: 'hj-1', name: '월도 큰 횡베기', hits: [{ dir: 'R', windup: 1040 }] },
        { id: 'hj-2', name: '월도 되쓸기', hits: [{ dir: 'L', windup: 1040 }] },
        { id: 'hj-3', name: '월도 내려찍기', hits: [{ dir: 'LOW', windup: 1080 }] },
        { id: 'hj-4', name: '월도 찌르기', hits: [{ dir: 'THRUST', windup: 980 }] },
        { id: 'hj-5', name: '월도 원호 연격', hits: [{ dir: 'R', windup: 980 }, { dir: 'L', windup: 880, gap: 150 }] },
        { id: 'hj-6', name: '월도 강원호베기', hits: [{ dir: 'LOW', heavy: true, windup: 1360 }] },
        { id: 'hj-7', name: '월도 가드 파괴 원호', hits: [{ dir: 'L', heavy: true, crush: true, windup: 1400 }] }
      ]
    },
    {
      id: 'ogyeongsik', chapter: 7, name: '오경식', title: '밀무역 결탁 장수', weapon: '마상월도 · 두정갑',
      hp: 600, damage: 31, staggerMs: 2200, phase2: true, phase2Scale: 0.86, boss: true,
      /* v12: 긴 리치 · 큰 원호 베기 보스 — 2페이즈 진입 시 力鬪(역투 · 힘겨루기) */
      patterns: [
        { id: 'og-1', name: '마상월도 큰 원호', hits: [{ dir: 'R', windup: 1100 }] },
        { id: 'og-2', name: '마상월도 되원호', hits: [{ dir: 'L', windup: 1100 }] },
        { id: 'og-3', name: '마상월도 내려찍기', hits: [{ dir: 'LOW', windup: 1140 }] },
        { id: 'og-4', name: '마상월도 찌르기', hits: [{ dir: 'THRUST', windup: 1040 }] },
        { id: 'og-5', name: '마상월도 연속 원호', hits: [{ dir: 'R', windup: 1000 }, { dir: 'L', windup: 900, gap: 150 }] },
        { id: 'og-6', name: '마상월도 강원호 강타', hits: [{ dir: 'L', heavy: true, windup: 1380 }] },
        { id: 'og-7', name: '마상월도 가드 파괴 큰 원호', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1420 }] }
      ],
      phase2Patterns: [
        { id: 'og2-1', name: '격노의 큰 원호 강타', hits: [{ dir: 'R', heavy: true, windup: 1180 }, { dir: 'L', windup: 900, gap: 160 }] },
        { id: 'og2-2', name: '마상월도 가드 파괴 내려베기', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1260 }] },
        { id: 'og2-3', name: '마상월도 삼연 원호', hits: [{ dir: 'R', windup: 900 }, { dir: 'L', windup: 820, gap: 140 }, { dir: 'LOW', windup: 900, gap: 140 }] },
        { id: 'og2-4', name: '마상월도 난무', hits: [{ dir: 'THRUST', windup: 760 }, { dir: 'UR', windup: 760, gap: 130 }, { dir: 'R', windup: 740, gap: 130 }] },
        { id: 'og2-5', name: '격노의 가드 파괴 큰 원호', hits: [{ dir: 'L', heavy: true, crush: true, windup: 1260 }] },
        { id: 'og2-6', name: '원호 돌진 찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1220 }] }
      ]
    }
  ];
  /* ---------- v12: 제8장 함경 (북방 설산 진영) — 방한 털배자·두정 철갑·간주형 투구 입은 북방 군병·무관 6스테이지 ----------
     제8장 특색 기믹 = 전 방향 4연타 맹공(상·하·좌·우를 가리지 않는 4연타 · RUSH) + 가벼운 가드 파괴 강타.
     최종 보스 서진혁(본국검 · 두정 철갑)은 1~7장 패턴 총화 — 3페이즈(체력 67% → 2페이즈 力鬪, 34% → 3페이즈 力鬪) 최종 결전. */
  BK.CH8_ENEMIES = [
    {
      id: 'yongpal', chapter: 8, name: '용팔', title: '북방 수비병', weapon: '환도',
      hp: 126, damage: 24, staggerMs: 1500, phase2: false,
      patterns: [
        { id: 'yp-1', name: '환도 가로베기', hits: [{ dir: 'R', windup: 880 }] },
        { id: 'yp-2', name: '환도 되베기', hits: [{ dir: 'L', windup: 880 }] },
        { id: 'yp-3', name: '환도 사선베기', hits: [{ dir: 'UL', windup: 920 }] },
        { id: 'yp-4', name: '환도 찌르기', hits: [{ dir: 'THRUST', windup: 860 }] },
        { id: 'yp-5', name: '환도 연환 베기', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 760, gap: 140 }] },
        { id: 'yp-6', name: '환도 강베기', hits: [{ dir: 'L', heavy: true, windup: 1240 }] }
      ]
    },
    {
      id: 'myeongho', chapter: 8, name: '명호', title: '북방 쌍검수', weapon: '쌍검',
      hp: 136, damage: 25, staggerMs: 1500, phase2: false,
      patterns: [
        { id: 'mh-1', name: '쌍검 교차베기', hits: [{ dir: 'R', windup: 820 }, { dir: 'L', windup: 720, gap: 130 }] },
        { id: 'mh-2', name: '쌍검 연속 찌르기', hits: [{ dir: 'THRUST', windup: 760 }, { dir: 'THRUST', windup: 680, gap: 120 }] },
        { id: 'mh-3', name: '쌍검 사선 베기', hits: [{ dir: 'UL', windup: 820 }] },
        { id: 'mh-4', name: '쌍검 내려베기', hits: [{ dir: 'LOW', windup: 900 }] },
        { id: 'mh-5', name: '4연타 맹공 · 쌍검 난무', hits: [{ dir: 'R', windup: 800 }, { dir: 'L', windup: 720, gap: 120 }, { dir: 'UR', windup: 740, gap: 120 }, { dir: 'LOW', windup: 860, gap: 130 }] },
        { id: 'mh-6', name: '쌍검 강베기', hits: [{ dir: 'R', heavy: true, windup: 1220 }] }
      ]
    },
    {
      id: 'daeseong', chapter: 8, name: '대성', title: '북방 창수', weapon: '장창',
      hp: 148, damage: 26, staggerMs: 1620, phase2: false,
      patterns: [
        { id: 'dsg-1', name: '장창 찌르기', hits: [{ dir: 'THRUST', windup: 920 }] },
        { id: 'dsg-2', name: '장창 연속 찌르기', hits: [{ dir: 'THRUST', windup: 880 }, { dir: 'THRUST', windup: 760, gap: 140 }] },
        { id: 'dsg-3', name: '장창 휘두르기', hits: [{ dir: 'L', windup: 980 }] },
        { id: 'dsg-4', name: '장창 내려찍기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'dsg-5', name: '4연타 맹공 · 장창 난자', hits: [{ dir: 'THRUST', windup: 900 }, { dir: 'THRUST', windup: 800, gap: 140 }, { dir: 'THRUST', windup: 780, gap: 140 }, { dir: 'LOW', windup: 900, gap: 150 }] },
        { id: 'dsg-6', name: '장창 강찌르기', hits: [{ dir: 'THRUST', heavy: true, windup: 1300 }] }
      ]
    },
    {
      id: 'cheolmin', chapter: 8, name: '철민', title: '북방 무관', weapon: '본국검',
      hp: 160, damage: 27, staggerMs: 1680, phase2: false,
      patterns: [
        { id: 'cm-1', name: '본국검 횡베기', hits: [{ dir: 'R', windup: 940 }] },
        { id: 'cm-2', name: '본국검 되베기', hits: [{ dir: 'L', windup: 940 }] },
        { id: 'cm-3', name: '본국검 내려베기', hits: [{ dir: 'LOW', windup: 1020 }] },
        { id: 'cm-4', name: '본국검 찌르기', hits: [{ dir: 'THRUST', windup: 900 }] },
        { id: 'cm-5', name: '4연타 맹공 · 본국검 사연참', hits: [{ dir: 'UL', windup: 920 }, { dir: 'R', windup: 840, gap: 130 }, { dir: 'L', windup: 820, gap: 130 }, { dir: 'LOW', windup: 920, gap: 140 }] },
        { id: 'cm-6', name: '본국검 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1320 }] },
        { id: 'cm-7', name: '본국검 가드 파괴 베기', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1360 }] }
      ]
    },
    {
      id: 'hojin', chapter: 8, name: '호진', title: '북방 철갑수', weapon: '쌍수도',
      hp: 174, damage: 28, staggerMs: 1760, phase2: false,
      patterns: [
        { id: 'hj8-1', name: '쌍수도 횡베기', hits: [{ dir: 'R', windup: 1020 }] },
        { id: 'hj8-2', name: '쌍수도 내려베기', hits: [{ dir: 'LOW', windup: 1080 }] },
        { id: 'hj8-3', name: '쌍수도 찌르기', hits: [{ dir: 'THRUST', windup: 960 }] },
        { id: 'hj8-4', name: '4연타 맹공 · 쌍수도 십자베기', hits: [{ dir: 'THRUST', windup: 900 }, { dir: 'UR', windup: 840, gap: 130 }, { dir: 'R', windup: 840, gap: 130 }, { dir: 'LOW', windup: 960, gap: 140 }] },
        { id: 'hj8-5', name: '쌍수도 되쓸기', hits: [{ dir: 'L', windup: 1000 }] },
        { id: 'hj8-6', name: '쌍수도 강베기', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1380 }] }
      ]
    },
    {
      id: 'seojinhyeok', chapter: 8, name: '서진혁', title: '탈영 북방 무관', weapon: '본국검 · 두정 철갑',
      hp: 780, damage: 34, staggerMs: 2200, phase2: true, phase2Scale: 0.86, phase3: true, phase3Scale: 0.74, boss: true, finalBoss: true,
      /* v12: 최종 결전 — 1페이즈(기본·4연타·기습 찌르기·강타·가드파괴) → 67% 2페이즈 力鬪 → 34% 3페이즈 力鬪(광란) */
      patterns: [
        { id: 'sj-1', name: '본국검 횡베기', hits: [{ dir: 'R', windup: 1020 }] },
        { id: 'sj-2', name: '본국검 내려베기', hits: [{ dir: 'LOW', windup: 1080 }] },
        { id: 'sj-3', name: '기습 찌르기', hits: [{ dir: 'THRUST', windup: 680 }] },
        { id: 'sj-4', name: '본국검 연환', hits: [{ dir: 'R', windup: 940 }, { dir: 'L', windup: 860, gap: 140 }] },
        { id: 'sj-5', name: '4연타 맹공 · 본국검 사방 참', hits: [{ dir: 'R', windup: 880 }, { dir: 'LOW', windup: 860, gap: 140 }, { dir: 'UR', windup: 840, gap: 130 }, { dir: 'L', windup: 880, gap: 140 }] },
        { id: 'sj-6', name: '본국검 강베기', hits: [{ dir: 'R', heavy: true, windup: 1320 }] },
        { id: 'sj-7', name: '본국검 가드 파괴 내려찍기', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1380 }] }
      ],
      phase2Patterns: [
        { id: 'sj2-1', name: '4연타 맹공 · 격노의 사방 참', hits: [{ dir: 'L', windup: 840 }, { dir: 'UR', windup: 820, gap: 130 }, { dir: 'LOW', windup: 840, gap: 130 }, { dir: 'R', windup: 860, gap: 140 }] },
        { id: 'sj2-2', name: '본국검 가드 파괴 횡베기', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1240 }] },
        { id: 'sj2-3', name: '기습 찌르기 · 그림자', hits: [{ dir: 'THRUST', windup: 700 }, { dir: 'THRUST', windup: 640, gap: 130 }] },
        { id: 'sj2-4', name: '본국검 삼연 베기', hits: [{ dir: 'R', windup: 860 }, { dir: 'L', windup: 780, gap: 130 }, { dir: 'LOW', windup: 860, gap: 140 }] },
        { id: 'sj2-5', name: '본국검 강내려베기', hits: [{ dir: 'LOW', heavy: true, windup: 1180 }] },
        { id: 'sj2-6', name: '본국검 가드 파괴 내려찍기', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1260 }] }
      ],
      phase3Patterns: [
        { id: 'sj3-1', name: '4연타 맹공 · 광란의 사방 참', hits: [{ dir: 'R', windup: 800 }, { dir: 'L', windup: 760, gap: 120 }, { dir: 'UR', windup: 780, gap: 120 }, { dir: 'LOW', windup: 820, gap: 130 }] },
        { id: 'sj3-2', name: '4연타 맹공 · 광란의 연환 난무', hits: [{ dir: 'THRUST', windup: 740 }, { dir: 'UR', windup: 720, gap: 120 }, { dir: 'R', windup: 720, gap: 120 }, { dir: 'L', windup: 780, gap: 130 }] },
        { id: 'sj3-3', name: '본국검 가드 파괴 큰베기', hits: [{ dir: 'R', heavy: true, crush: true, windup: 1140 }] },
        { id: 'sj3-4', name: '광란의 기습 찌르기', hits: [{ dir: 'THRUST', windup: 620 }, { dir: 'UR', windup: 640, gap: 120 }, { dir: 'R', windup: 660, gap: 120 }] },
        { id: 'sj3-5', name: '본국검 강연환', hits: [{ dir: 'R', heavy: true, windup: 1100 }, { dir: 'L', windup: 760, gap: 130 }] },
        { id: 'sj3-6', name: '본국검 가드 파괴 내려찍기', hits: [{ dir: 'LOW', heavy: true, crush: true, windup: 1160 }] },
        { id: 'sj3-7', name: '광란의 난무', hits: [{ dir: 'THRUST', windup: 700 }, { dir: 'UR', windup: 700, gap: 110 }, { dir: 'R', windup: 680, gap: 110 }] }
      ]
    }
  ];
  BK.ENEMIES.forEach(function (e) { if (!e.chapter) e.chapter = 1; });
  BK.STAGES_PER_CHAPTER = BK.ENEMIES.length; // 6
  BK.ALL_ENEMIES = BK.ENEMIES.concat(BK.CH2_ENEMIES, BK.CH3_ENEMIES, BK.CH4_ENEMIES, BK.CH5_ENEMIES, BK.CH6_ENEMIES, BK.CH7_ENEMIES, BK.CH8_ENEMIES);
  BK.enemiesOfChapter = function (n) {
    var chn = Number(n) || 1;
    return BK.ALL_ENEMIES.filter(function (e) { return e.chapter === chn; }).slice().sort(function (a, b) {
      return BK.ALL_ENEMIES.indexOf(a) - BK.ALL_ENEMIES.indexOf(b);
    });
  };
  BK.enemyChapter = function (enemyId) {
    var e = BK.ENEMY_BY_ID[enemyId];
    return (e && e.chapter) || 1;
  };
  BK.ENEMY_BY_ID = {};
  BK.ALL_ENEMIES.forEach(function (e) { BK.ENEMY_BY_ID[e.id] = e; });

  /* ---------- v11.4: 3택 특성 30종 (검초 10 · 신법 10 · 내공 10) ----------
     mark: 붓글씨 한자 1자 / read: 한글 발음 · 뜻 (음독·훈독. 선택 카드에는 표시하지 않고 보유 칩에만 쓴다)
     vals: 초·숙·극 3단 주 수치 / vals2·vals3: 보조 수치(3단) / red: [하위 호환] 사용 안 함
     모든 특성은 단순 수치 뻥튀기가 아니라 고유 조건·메커니즘을 가지며
     BK.mods → resolveIncoming · slashEnemy · hissatsu · executeEnemy · useYangtang · finishStage · startStage · clashResolve 에 실제 연결된다. */
  BK.PERKS = [
    /* ===== 검초 10 — 베기·쳐내기·반격·처형·力鬪 =====
       v11.5: 효과 문구는 390px 카드(효과 박스 101px)에 맞춰 줄바꿈(\n)을 계획해 다듬었다
       (.eff-row span white-space:pre-line) — 모든 줄이 의미 단위로 떨어지고 3줄을 넘지 않는다. */
    { id: 'sharp', cat: '검초', mark: '刃', read: '인 · 칼날', name: '예리한 발도', vals: [0.25, 0.45, 0.7], vals2: [0.35, 0.55, 0.8],
      eff: function (v, tier) { return '쳐내기 경직\n+' + v + '초 · 연쇄\n×3+ +' + [0.35, 0.55, 0.8][tier - 1] + '초'; } },
    { id: 'yeonhwan', cat: '검초', mark: '連', read: '연 · 이을', name: '연환 일섬', vals: [3, 3, 3], vals2: [1.5, 1.7, 2.0],
      eff: function (v, tier) { return '일섬·파진 뒤\n' + v + '연격 치명타\n×' + [1.5, 1.7, 2.0][tier - 1].toFixed(1); } },
    { id: 'pagap', cat: '검초', mark: '破', read: '파 · 깨뜨림', name: '파갑(破甲)', vals: [0.06, 0.09, 0.13],
      eff: function (v) { return '베기 3회마다\n추가 피해 +' + Math.round(v * 100) + '%'; } },
    { id: 'pajuk', cat: '검초', mark: '竹', read: '죽 · 대나무', name: '파죽(破竹)', vals: [0.15, 0.28, 0.45], vals2: [0.03, 0.05, 0.07],
      eff: function (v, tier) { return '보스·강적\n피해 +' + Math.round(v * 100) + '%\n처형 일섬 +' + Math.round([0.03, 0.05, 0.07][tier - 1] * 100) + '%p'; } },
    { id: 'hyeorin', cat: '검초', mark: '血', read: '혈 · 피', name: '혈인(血刃)', vals: [2, 4, 7],
      eff: function (v) { return '연격 ×3·×5·×7\n돌파 시 체력 +' + v; } },
    { id: 'dangeok', cat: '검초', mark: '斷', read: '단 · 끊을', name: '단격(斷擊)', vals: [0.45, 0.75, 1.15], vals2: [1.2, 1.5, 1.9],
      eff: function (v, tier) { return '반격 첫 베기\n치명타 ×' + (1.35 + v).toFixed(2) + '\n적 경직 ' + [1.2, 1.5, 1.9][tier - 1] + '초'; } },
    { id: 'gangbal', cat: '검초', mark: '剛', read: '강 · 굳셀', name: '강발(剛拔)', vals: [0.5, 0.8, 1.2], vals2: [6, 8, 11],
      eff: function (v, tier) { return '첫 베기 +' + Math.round(v * 100) + '%\n기 +' + [6, 8, 11][tier - 1]; } },
    { id: 'ssanggyeok', cat: '검초', mark: '雙', read: '쌍 · 두', name: '쌍격(雙擊)', vals: [0.55, 0.8, 1.05],
      eff: function (v) { return '매 4번째 베기\n추가 타격 +' + Math.round(v * 100) + '%'; } },
    { id: 'yeoktu', cat: '검초', mark: '力', read: '역 · 힘', name: '역투(力鬪)', vals: [10, 15, 20], vals2: [0.8, 1.2, 1.6], vals3: [8, 12, 16],
      eff: function (v, tier) { return '力鬪 시작 +' + v + '\n승리 경직 +' + [0.8, 1.2, 1.6][tier - 1] + '초\n기 +' + [8, 12, 16][tier - 1]; } },
    { id: 'geomgi', cat: '검초', mark: '劍', read: '검 · 칼', name: '검기(劍氣)', vals: [0.25, 0.4, 0.55],
      eff: function (v) { return '기(氣) 100%일 때\n베기 피해 +' + Math.round(v * 100) + '%'; } },
    /* ===== 신법 10 — 판정·회피·반격 창·막기·연격 리듬 ===== */
    { id: 'ganbal', cat: '신법', mark: '隙', read: '극 · 틈', name: '간발의 틈', vals: [50, 90, 140],
      eff: function (v) { return '쳐내기 판정 창\n+' + v + 'ms'; } },
    { id: 'banhyang', cat: '신법', mark: '響', read: '향 · 울림', name: '반향', vals: [0.2, 0.35, 0.55],
      eff: function (v) { return '쳐내기·회피\n기 충전 +' + Math.round(v * 100) + '%'; } },
    { id: 'yubobo', cat: '신법', mark: '雲', read: '운 · 구름', name: '유운보', vals: [0.6, 0.9, 1.3], vals2: [5, 7, 10],
      eff: function (v, tier) { return '강타 회피\n적 경직 ' + v + '초\n기 +' + [5, 7, 10][tier - 1]; } },
    { id: 'yeonswae', cat: '신법', mark: '環', read: '환 · 고리', name: '연쇄(連鎖)', vals: [0.2, 0.35, 0.55],
      eff: function (v) { return '쳐내기 연쇄 ×2+\n기 보너스 +' + Math.round(v * 100) + '%'; } },
    { id: 'sinsok', cat: '신법', mark: '迅', read: '신 · 빠를', name: '신속(迅速)', vals: [90, 150, 230],
      eff: function (v) { return '간발 회피 판정 창\n+' + v + 'ms'; } },
    { id: 'janyeong', cat: '신법', mark: '影', read: '영 · 그림자', name: '잔영(殘影)', vals: [4, 7, 10],
      eff: function (v) { return '회피 기 +' + v + ' ·\n간발 회피면 2배'; } },
    { id: 'yusu', cat: '신법', mark: '流', read: '류 · 흐를', name: '유수(流水)', vals: [300, 550, 800],
      eff: function (v) { return '간발 회피 반격 창\n+' + (v / 1000).toFixed(2) + '초'; } },
    { id: 'bangjin', cat: '신법', mark: '盾', read: '순 · 방패', name: '방진(防陣)', vals: [5, 8, 12], vals2: [0.15, 0.25, 0.35],
      eff: function (v, tier) { return '막기 기 +' + v + '\n가드 소모 −' + Math.round([0.15, 0.25, 0.35][tier - 1] * 100) + '%'; } },
    { id: 'yeokgang', cat: '신법', mark: '逆', read: '역 · 거스를', name: '역강(逆剛)', vals: [8, 12, 16], vals2: [8, 12, 16],
      eff: function (v, tier) { return '가드 파괴 강타\n파강·회피 시\n기 +' + v; } },
    { id: 'jilpung', cat: '신법', mark: '疾', read: '질 · 빠를', name: '질풍(疾風)', vals: [0.2, 0.3, 0.42],
      eff: function (v) { return '반격 창 베기 간격\n−' + Math.round(v * 100) + '%'; } },
    /* ===== 내공 10 — 체력·가드·약탕·처형·생존 ===== */
    { id: 'simhoheup', cat: '내공', mark: '息', read: '식 · 숨', name: '심호흡', vals: [8, 14, 22],
      eff: function (v) { return '클리어 회복 +' + v + '\n체력 30%↓ 2배'; } },
    { id: 'cheolbyeok', cat: '내공', mark: '壁', read: '벽 · 성벽', name: '철벽 도포', vals: [25, 45, 70], vals2: [0.15, 0.25, 0.35],
      eff: function (v, tier) { return '가드 최대 +' + v + '\n가드 소모 −' + Math.round([0.15, 0.25, 0.35][tier - 1] * 100) + '%'; } },
    { id: 'hoheup', cat: '내공', mark: '調', read: '조 · 고를', name: '호흡 조절', vals: [0.25, 0.4, 0.6],
      eff: function (v) { return '약탕 회복량\n+' + Math.round(v * 100) + '%'; } },
    { id: 'ganggi', cat: '내공', mark: '氣', read: '기 · 기운', name: '강기(剛氣)', vals: [20, 35, 50],
      eff: function (v) { return '최대 체력 +' + v + '\n체력 절반 이하\n베기 +15%'; } },
    { id: 'bowon', cat: '내공', mark: '元', read: '원 · 으뜸', name: '보원(補元)', vals: [50, 80, 120], vals2: [8, 12, 18],
      eff: function (v, tier) { return '클리어 시 가드\n+' + v + ' · 기 +' + [8, 12, 18][tier - 1] + '%'; } },
    { id: 'jeongsim', cat: '내공', mark: '靜', read: '정 · 고요할', name: '정심(靜心)', vals: [0.10, 0.18, 0.28],
      eff: function (v) { return '받는 피해 −' + Math.round(v * 100) + '%'; } },
    { id: 'hoechun', cat: '내공', mark: '春', read: '춘 · 봄', name: '회춘(回春)', vals: [1, 1, 2], vals2: [1, 2, 2],
      eff: function (v, tier) { return '약탕 최대 +' + v + '\n클리어 +약탕 ' + [1, 2, 2][tier - 1]; } },
    { id: 'hoseon', cat: '내공', mark: '護', read: '호 · 지킬', name: '호신(護身)', vals: [30, 22, 18], vals2: [1, 1, 2],
      eff: function (v, tier) { return '가드 부족 시\n기 ' + v + '로\n막아냄 · ' + [1, 1, 2][tier - 1] + '회'; } },
    { id: 'gakin', cat: '내공', mark: '刑', read: '형 · 형벌', name: '처형(處刑)', vals: [0.10, 0.18, 0.28], vals2: [0.10, 0.18, 0.28],
      eff: function (v) { return '처형 일섬 피해\n+' + Math.round(v * 100) + '%'; } },
    { id: 'hoesaeng', cat: '내공', mark: '回', read: '회 · 돌아올', name: '회생(回生)', vals: [15, 22, 30], vals2: [8, 12, 18],
      eff: function (v, tier) { return '체력 25% 이하\n체력 +' + v + ' · 기 +' + [8, 12, 18][tier - 1] + '\n(1회)'; } },
    /* ===== v14.0: 무장 전용 비급(秘笈) 10종 — 무장 5종 × 각 2종 =====
       현재 장착 무장(weapon)의 비급만 3택에 등장하고 효과가 산다(다른 무장으로 바꾸면 잠든다).
       cat '비급' · 선택 카드에 '무장 전용' 배지. 모두 BK.mods → resolveIncoming · slashEnemy · slashCdFor · hissatsu · executeEnemy 에서 실제 판정에 쓰인다. */
    { id: 'hw_baldo', cat: '비급', weapon: 'hwando', mark: '絶', read: '절 · 끊을', name: '절도 발도(絶刀拔刀)', vals: [0.25, 0.40, 0.60], vals2: [4, 6, 9],
      eff: function (v, tier) { return '경직 창 첫 베기\n피해 +' + Math.round(v * 100) + '%\n그 베기 기 +' + [4, 6, 9][tier - 1]; } },
    { id: 'hw_jeongta', cat: '비급', weapon: 'hwando', mark: '正', read: '정 · 바를', name: '정타 반격(正打反擊)', vals: [0.35, 0.55, 0.80], vals2: [6, 9, 12],
      eff: function (v, tier) { return '경직 창 두 번째 베기\n피해 +' + Math.round(v * 100) + '%\n두 타 적중 기 +' + [6, 9, 12][tier - 1]; } },
    { id: 'ss_ilsal', cat: '비급', weapon: 'ssangsudo', mark: '斬', read: '참 · 벨', name: '일도 처형(一刀處刑)', vals: [0.15, 0.25, 0.40], vals2: [15, 20, 25],
      eff: function (v, tier) { return '처형 일섬 피해 +' + Math.round(v * 100) + '%\n처형 뒤 기 +' + [15, 20, 25][tier - 1]; } },
    { id: 'ss_pagang', cat: '비급', weapon: 'ssangsudo', mark: '剛', read: '강 · 굳셀', name: '파강 역살(破剛逆殺)', vals: [10, 15, 20], vals2: [0.4, 0.6, 0.9],
      eff: function (v, tier) { return '파강 성공 기 +' + v + '\n파강 경직 +' + [0.4, 0.6, 0.9][tier - 1] + '초'; } },
    { id: 'sg_yeonsok', cat: '비급', weapon: 'ssanggeom', mark: '快', read: '쾌 · 쾌할', name: '쾌도(快刀)', vals: [0.08, 0.13, 0.20],
      eff: function (v) { return '연격 ×2+ 베기 간격\n−' + Math.round(v * 100) + '%'; } },
    { id: 'sg_baengnyeol', cat: '비급', weapon: 'ssanggeom', mark: '裂', read: '렬 · 찢을', name: '백렬(百裂)', vals: [0.015, 0.022, 0.03], vals2: [6, 8, 12],
      eff: function (v, tier) { return '연타 스택 1당\n추가 피해 +' + (Math.round(v * 1000) / 10) + '%\n(최대 ' + [6, 8, 12][tier - 1] + '스택)'; } },
    { id: 'jd_chukgi', cat: '비급', weapon: 'jedo', mark: '蓄', read: '축 · 모을', name: '축기(蓄氣)', vals: [2, 3, 5], vals2: [10, 15, 20],
      eff: function (v, tier) { return '베기 기 +' + v + '\n일섬·파진 뒤\n기 +' + [10, 15, 20][tier - 1] + '% 환급'; } },
    { id: 'jd_ilseom', cat: '비급', weapon: 'jedo', mark: '閃', read: '섬 · 번쩍', name: '파진일섬(破陣一閃)', vals: [0.15, 0.25, 0.40], vals2: [0.4, 0.6, 0.9],
      eff: function (v, tier) { return '일섬·파진 피해 +' + Math.round(v * 100) + '%\n경직 +' + [0.4, 0.6, 0.9][tier - 1] + '초'; } },
    { id: 'gr_manneung', cat: '비급', weapon: 'goryeo', mark: '萬', read: '만 · 모두', name: '만능(萬能)', vals: [0.08, 0.12, 0.18], vals2: [0.06, 0.09, 0.13],
      eff: function (v, tier) { return '베기 +' + Math.round(v * 100) + '%\n받는 피해 −' + Math.round([0.06, 0.09, 0.13][tier - 1] * 100) + '%'; } },
    { id: 'gr_cheolgap', cat: '비급', weapon: 'goryeo', mark: '鐵', read: '철 · 쇠', name: '철갑(鐵甲)', vals: [15, 25, 40], vals2: [0.10, 0.15, 0.20], vals3: [3, 5, 7],
      eff: function (v, tier) { return '가드 최대 +' + v + '\n가드 소모 −' + Math.round([0.10, 0.15, 0.20][tier - 1] * 100) + '%\n막기 기 +' + [3, 5, 7][tier - 1]; } }
  ];
  BK.PERK_BY_ID = {};
  BK.PERKS.forEach(function (p) { BK.PERK_BY_ID[p.id] = p; });
  /* ---------- v14.0: 무장별 전용 비급(秘笈) 표 — 무장 5종 × 2종 ----------
     hwando(절도 발도·정타 반격) · ssangsudo(일도 처형·파강 역살) · ssanggeom(쾌도·백렬) · jedo(축기·파진일섬) · goryeo(만능·철갑)
     availablePerks(현재 무장 것만 풀에) · rollPerks(가중 3배 + 첫 등장 보장) · mods(무장 일치 때만 효과) 에서 함께 읽는다. */
  BK.WEAPON_PERKS = {
    hwando: ['hw_baldo', 'hw_jeongta'],
    ssangsudo: ['ss_ilsal', 'ss_pagang'],
    ssanggeom: ['sg_yeonsok', 'sg_baengnyeol'],
    jedo: ['jd_chukgi', 'jd_ilseom'],
    goryeo: ['gr_manneung', 'gr_cheolgap']
  };
  BK.WEAPON_PERK_WEIGHT = 3;   /* 3택 가중치 — 일반 초식 1 대비 무장 전용 비급 3 */
  BK.WEAPON_PERK_LABEL = { hwando: '환도', ssangsudo: '쌍수도', ssanggeom: '쌍검', jedo: '제독검', goryeo: '고려 무장' };
  BK.weaponPerksOf = function (weaponId) {
    var w = BK.canonWeaponId ? (BK.canonWeaponId(weaponId) || 'hwando') : 'hwando';
    return (BK.WEAPON_PERKS[w] || []).slice();
  };
  BK.isWeaponPerk = function (id) { var p = BK.PERK_BY_ID[id]; return !!(p && p.weapon); };
  BK.perkWeaponLabel = function (idOrWeapon) { var p = BK.PERK_BY_ID[idOrWeapon]; var w = (p && p.weapon) || idOrWeapon; return BK.WEAPON_PERK_LABEL[w] || ''; };

  /* ---------- v5·v13.2: 무장 5종의 반격 규칙 — 경직 창에서 반격할 수 있는 횟수(counterHits · 0 = 무제한)와 단타 배율(counterMult) ----------
     환도·제독검 = 경직당 2회 제한 · 단타 ×1.0 / 쌍수도 = 경직당 1회 제한 · 단타 ×2.0 / 쌍검 = 제한 없음 · 단타 ×0.55 / 고려 무장 = 제한 없음 · 단타 ×1.0
     모든 수치는 BK.mods → resolveIncoming · slashEnemy · trySlash(combat) 로 실제 전투에 연결된다. */
  BK.BLADES = [
    { id: 'hwando', mark: '環', name: '조선 환도', hanja: '環刀', read: '환도(環刀)', role: '밸런스형',
      roleDesc: '경직당 두 번까지 고르게 베는 군영의 표준 검 (2회 제한 · 단타 ×1.0)', outfitShort: '유랑 선비',
      art: 'w-hwando-art.webp', chips: ['경직당 2회 제한', '단타 ×1.0', '기본 베기 10'], brief: '군영의 표준 · 경직당 2회',
      stats: ['경직당 반격 2회 제한 · 단타 ×1.0 (기본 베기 10)', '연격 배율 상한 ×2.0 · 기(氣) 충전 고른 균형'],
      note: '『무예도보통지(武藝圖譜通志)』의 군영 기본 검. 베기·쳐내기·찌르기가 고루 갖춰져 급할 때도 믿음이 간다. 경직을 잡아도 두 번이면 자세를 고쳐 잡는다.',
      counterHits: 2, counterMult: 1.0,
      unique: { id: 'badot', name: '연격 발도', hanja: '連擊拔刀', read: '연격발도(連擊拔刀)', desc: '경직당 2회까지 연속 발도 · 단타 ×1.0' },
      unlock: { text: '기본 해금' } },
    /* v13.1·v13.2: 쌍수도(雙手刀) — 『무예도보통지』 쌍수도(장도) 고증 — 두 손으로 잡는 큰 칼 하나 · 경직당 한 번, 두 배의 묵직한 한 방 */
    { id: 'ssangsudo', mark: '手', name: '쌍수도', hanja: '雙手刀', read: '쌍수도(雙手刀) · 장도(長刀)', role: '반격 한 방형',
      roleDesc: '두 손으로 잡는 큰 칼 — 경직당 단 한 번, 두 배로 묵직하게 벤다 (1회 제한 · 단타 ×2.0)',
      outfitShort: '유랑 선비',
      art: 'w-yedo-art.webp', chips: ['경직당 1회 제한', '단타 ×2.0', '쳐내기 경직 +0.35초'], brief: '두 손 큰 칼 · 한 방 ×2.0',
      stats: ['경직당 반격 1회 제한 · 단타 ×2.0배 (한 방에 무겁게)', '쳐내기 경직 +0.35초 · 베기 간격 0.40초(묵직)'],
      note: '『무예도보통지(武藝圖譜通志)』의 쌍수도(雙手刀)는 장도(長刀)라 부르는 긴 칼을 두 손으로 잡는다. 한 번 밀어 넣어 빈틈을 만든 뒤 단 한 번, 두 배로 묵직하게 벤다.',
      slashCd: 400, parryStaggerMs: 350, counterHits: 1, counterMult: 2.0,
      unique: { id: 'ssangsuhap', name: '쌍수합격', hanja: '雙手合擊', read: '쌍수합격(雙手合擊)', desc: '경직당 1회 제한 · 단타 ×2.0배 · 쳐내기 경직 +0.35초' },
      unlock: { text: '곽두식 처단 1회 또는 파강(破剛) 2회' } },
    /* v13.1·v13.2: 쌍검(雙劍) — 『무예도보통지』 쌍검 고증 — 횟수 제한 없이 빠르게 몰아치는 연격(단타 ×0.55) */
    { id: 'ssanggeom', mark: '雙', name: '쌍검', hanja: '雙劍', read: '쌍검(雙劍)', role: '회피 연격형',
      roleDesc: '양손 쌍검 — 경직 창이 닫힐 때까지 횟수 제한 없이 몰아치는 연타 (단타 ×0.55)', outfitShort: '유랑 선비',
      art: 'w-ssangdando-art.webp', chips: ['경직당 무제한', '단타 ×0.55', '반격 창 연타 −45%'], brief: '양손 쌍검 · 무제한 연타',
      stats: ['경직당 반격 횟수 제한 없음 · 단타 ×0.55배 (빠른 연타)', '베기 간격 0.30초 → 0.23초 · 연격 배율 상한 ×2.0 → ×2.3', '간발 회피 반격 창 +0.30초 · 반격 창 베기 간격 −45% · 반격 치명타 +0.10'],
      note: '『무예도보통지(武藝圖譜通志)』의 쌍검(雙劍). 두 자루 검을 양손에 나누어 들고, 흘리듯 피한 뒤 반격 창에서 쉴 새 없이 몰아친다.',
      slashCd: 230, comboCapBonus: 0.3, counterMsBonus: 300, counterSlashCdMult: 0.55, counterCritBonus: 0.10, counterHits: 0, counterMult: 0.55,
      unique: { id: 'ssangyeonmu', name: '쌍검연무', hanja: '雙劍連舞', read: '쌍검연무(雙劍連舞)', desc: '경직당 횟수 제한 없음 · 단타 ×0.55배 · 간발 회피 반격 창 +0.30초 · 반격 창 베기 간격 −45% · 첫 베기 치명타 +0.10' },
      unlock: { text: '제1장 부하 누적 처단 5회 또는 최고 연격 ×5' } }
  ];
  /* ---------- v13·v13.2: 무장(武裝) 5종 = 환도 · 쌍수도 · 쌍검(유랑 선비) + 제독검(관군 무관) + 고려 무장(두정갑·본국검) ----------
     무장 = 복식(일러스트·전투 포즈) + 무기 + 능력치/패시브 + 고유 초식.
     저장 키(save.weapon · run.weapon · records.weaponUnlocked)는 옛 id(yedo→ssangsudo · ssangdando→ssanggeom)를 자동 매핑해 하위 호환 100%. */
  BK.JEDO_BLADE = {
    id: 'jedo', mark: '督', name: '제독검', hanja: '提督劍', read: '제독검(提督劍)', role: '기 충전·일섬형',
    roleDesc: '수군 제독의 긴 검 — 경직당 두 번, 기를 빠르게 모아 일섬·파진을 쉴 새 없이 돌린다 (2회 제한 · 단타 ×1.0)',
    outfit: '관군 무관 · 전립(戰笠)·동다리·전복(戰服)·요대', outfitShort: '관군 무관',
    art: 'w-jedo-art.webp', chips: ['경직당 2회 제한', '단타 ×1.0', '기 충전 +60%'],
    brief: '관군 무관 · 일섬 특화', stats: ['경직당 반격 2회 제한 · 단타 ×1.0', '쳐내기·회피·베기 기 충전 +60% · 쳐내기 기 +5', '일섬·파진 피해 +20% — 기 100% 회전율 최상'],
    note: '『무예도보통지(武藝圖譜通志)』에 수록된 제독검(提督劍). 수군 제독이 쓰던 긴 외날검으로, 기를 모으는 흐름이 빨라 일섬을 자주 꽂는다. 경직당 두 번까지 고르게 벤다.',
    qiGainMult: 0.6, parryQiFlat: 5, hissatsuMultBonus: 0.2, counterHits: 2, counterMult: 1.0,
    unique: { id: 'cheongryong', name: '청룡출수', hanja: '靑龍出水', read: '청룡출수(靑龍出水)', desc: '경직당 2회 제한 · 단타 ×1.0 · 기 충전 +60% · 쳐내기 기 +5 · 일섬·파진 피해 +20%' },
    unlock: { text: '평정 3도 이상' }
  };
  BK.GORYEO_BLADE = {
    id: 'goryeo', mark: '麗', name: '고려 무장', hanja: '高麗武裝', read: '고려 무장(高麗武裝)', role: '만능 철갑형',
    roleDesc: '두정갑(頭釘甲)과 간주형 투구 — 경직당 횟수 제한 없이 베는 만능 철갑 (무제한 · 단타 ×1.0)',
    outfit: '고려 무장 갑옷 · 두정갑(頭釘甲)·간주형 투구·본국검(本國劍)', outfitShort: '고려 무장 갑옷',
    art: 'w-goryeo-art.webp', chips: ['경직당 무제한', '단타 ×1.0', '체력·가드 +20'],
    brief: '두정갑·본국검 · 만능', stats: ['경직당 반격 횟수 제한 없음 · 단타 ×1.0 (팔도 완결 특전)', '최대 체력 +20 · 가드 최대 +20', '베기 +10% · 받는 피해 −10%'],
    note: '고려의 검신 척준경이 제 모습을 되찾았다 — 『무예도보통지(武藝圖譜通志)』의 본국검(本國劍)과 고증 두정갑(頭釘甲)·간주형 투구. 경직 창에서 횟수 제한 없이 몰아칠 수 있는 최상위 해금 보상이다.',
    maxHpBonus: 20, guardMaxBonus: 20, slashMult: 1.10, dmgReduce: 0.10, counterHits: 0, counterMult: 1.0,
    unique: { id: 'ilgidangcheon', name: '일기당천', hanja: '一騎當千', read: '일기당천(一騎當千)', desc: '경직당 횟수 제한 없음 · 단타 ×1.0 · 최대 체력 +20 · 가드 +20 · 베기 +10% · 받는 피해 −10%' },
    unlock: { text: '팔도 완결(평정 8도) 또는 두목 사냥 완주 1회' }
  };
  BK.WARRIORS = BK.BLADES.concat([BK.JEDO_BLADE, BK.GORYEO_BLADE]);
  BK.WARRIOR_BY_ID = {};
  BK.WARRIORS.forEach(function (w) { BK.WARRIOR_BY_ID[w.id] = w; });
  BK.BLADE_BY_ID = BK.WARRIOR_BY_ID;
  /* v13.1: 옛 저장값 자동 매핑 — v12 예도(yedo) → 쌍수도(ssangsudo) · v12 쌍단도(ssangdando) → 쌍검(ssanggeom) */
  BK.WEAPON_ALIAS = { hwando: 'hwando', ssangsudo: 'ssangsudo', ssanggeom: 'ssanggeom', jedo: 'jedo', goryeo: 'goryeo',
    yedo: 'ssangsudo', yeodo: 'ssangsudo', ssangdando: 'ssanggeom', ssangsword: 'ssanggeom', jedokgeom: 'jedo' };
  BK.canonWeaponId = function (id) {
    var c = BK.WEAPON_ALIAS[id];
    return (c && BK.WARRIOR_BY_ID[c]) ? c : (BK.WARRIOR_BY_ID[id] ? id : null);
  };
  BK.bladeById = function (id) { var c = BK.canonWeaponId(id); return BK.BLADE_BY_ID[c || 'hwando'] || BK.BLADE_BY_ID.hwando; };
  BK.bladeOf = function (run) { return BK.bladeById(run && run.weapon); };
  /* v8: 명검 일러스트(무장 변경 카드·타이틀 배지) — sprite-data-4.js 번들 Data URI (v13.1: 쌍검·쌍수도는 옛 쌍단도·예도 일러스트 계승) */
  BK.WEAPON_ART = { hwando: 'w-hwando-art.webp', ssangsudo: 'w-yedo-art.webp', ssanggeom: 'w-ssangdando-art.webp', jedo: 'w-jedo-art.webp', goryeo: 'w-goryeo-art.webp' };
  BK.weaponArtFile = function (id) { var c = BK.canonWeaponId(id) || id; return BK.WEAPON_ART[c] || BK.WEAPON_ART.hwando; };
  BK.weaponArtURL = function (id) { return BK.spriteURL(BK.weaponArtFile(id)); };
  /* v8: 무기별 전투 모션·이펙트 파라미터 (combat.js·styles.css 가 사용)
     hwando: 절제된 균형 발도 궤적(기본) · ssanggeom: 빠른 연격 리듬 + 이중 교차 궤적(쌍베기 잔상) + 경쾌한 흔들림
     ssangsudo: 큰 호를 그리는 묵직한 궤적 + 강한 역경직·줌 펀치·칼바람 잔상 (CSS 클래스는 기존 wp-yedo / wp-ssangdando 재사용) */
  BK.WEAPON_MOTION = {
    hwando:     { id: 'hwando',     cls: 'wp-hwando',     slashMs: 340, slashDur: 340, parryMs: 300, trailScale: 1.00, trailThick: 1.00, windArcs: 0, doubleTrail: false, ghosts: 0, shakeMul: 1.00, slashShakeMs: 110, hitstopMs: 0,  comboZoom: 0,    zoomKind: '',      slashClsSuffix: '' },
    ssanggeom:  { id: 'ssanggeom',  cls: 'wp-ssangdando', slashMs: 260, slashDur: 260, parryMs: 240, trailScale: 0.90, trailThick: 0.78, windArcs: 0, doubleTrail: true,  ghosts: 1, shakeMul: 0.75, slashShakeMs: 80,  hitstopMs: 0,  comboZoom: 0.022, zoomKind: 'LIGHT', slashClsSuffix: '-ssang' },
    ssangsudo:  { id: 'ssangsudo',  cls: 'wp-yedo',       slashMs: 460, slashDur: 460, parryMs: 400, trailScale: 1.22, trailThick: 1.50, windArcs: 2, doubleTrail: false, ghosts: 0, shakeMul: 1.50, slashShakeMs: 150, hitstopMs: 46, comboZoom: 0.046, zoomKind: 'HEAVY', slashClsSuffix: '-yedo' },
    /* v13 신규 무장 2종 — 제독검: 날렵한 한 자루(기본 리듬 유지 · 약간 가벼운 흔들림) / 고려 무장: 묵직한 큰 호 + 칼바람 잔상 + 짧은 역경직 */
    jedo:       { id: 'jedo',       cls: 'wp-jedo',       slashMs: 330, slashDur: 330, parryMs: 295, trailScale: 0.98, trailThick: 0.95, windArcs: 0, doubleTrail: false, ghosts: 0, shakeMul: 0.92, slashShakeMs: 100, hitstopMs: 0,  comboZoom: 0,     zoomKind: '',      slashClsSuffix: '-jedo' },
    goryeo:     { id: 'goryeo',     cls: 'wp-goryeo',     slashMs: 360, slashDur: 360, parryMs: 320, trailScale: 1.16, trailThick: 1.35, windArcs: 1, doubleTrail: false, ghosts: 0, shakeMul: 1.30, slashShakeMs: 130, hitstopMs: 24, comboZoom: 0.030, zoomKind: 'HEAVY', slashClsSuffix: '-goryeo' }
  };
  BK.weaponMotion = function (weaponId) { var c = BK.canonWeaponId(weaponId) || 'hwando'; return BK.WEAPON_MOTION[c] || BK.WEAPON_MOTION.hwando; };
  BK.slashCdOf = function (mods) { return (mods && mods.slashCd) || BK.SLASH_CD; };
  /* v11.4 질풍(疾風): 간발 회피 반격 창(counter)에서만 베기 간격을 줄인다
     v14.0 쌍검 비급 쾌도(快刀): 경직·반격 창에서 이미 두 번 베었으면(combo ≥ 2) 베기 간격 −8/13/20% */
  BK.slashCdFor = function (mods, phase, combo) {
    var cd = BK.slashCdOf(mods);
    if (phase === 'counter' && mods && mods.counterSlashCdMult && mods.counterSlashCdMult < 1) cd = Math.round(cd * mods.counterSlashCdMult);
    if (mods && mods.sgHasteCut > 0 && (combo || 0) >= 2) cd = Math.max(60, Math.round(cd * (1 - mods.sgHasteCut)));
    return cd;
  };
  /* v9·v13.2: 무장 변경 카드 비교 문구 — 현재 장착 무장(baseId) 대비 후보 무장(id)의 핵심 수치 변화
     무장 정의의 실제 필드(counterHits · counterMult · slashCd · comboCapBonus · parryStaggerMs · qiGainMult · hissatsuMultBonus)에서 계산한다.
     반환: { items: [{key, text, dir:'up'|'down'|'flat'}], summary: '경직당 반격 1회 · 단타 ×2.00 · 간격 +100ms' } */
  BK.bladeMetrics = function (blade) {
    var b = typeof blade === 'string' ? BK.bladeById(blade) : blade;
    if (!b) return null;
    return {
      interval: (b.slashCd || BK.SLASH_CD) / 1000,
      cap: +(BK.SLASH_COMBO_MAX + (b.comboCapBonus || 0)).toFixed(2),
      stagger: +(((b.parryStaggerMs || 0)) / 1000),
      counterHits: b.counterHits || 0,
      counterMult: +(b.counterMult == null ? 1 : b.counterMult),
      qiGain: +(b.qiGainMult || 0),
      parryQi: b.parryQiFlat || 0,
      hissatsu: +(b.hissatsuMultBonus || 0),
      maxHpBonus: b.maxHpBonus || 0,
      guardMaxBonus: b.guardMaxBonus || 0,
      dmgReduce: +(b.dmgReduce || 0),
      slash: +(b.slashMult || 1),
      counterMs: +(((b.counterMsBonus || 0)) / 1000),
      counterCrit: +(b.counterCritBonus || 0),
      counterSlashCd: +(b.counterSlashCdMult || 1),
      dodgeQi: b.dodgeQiBonus || 0
    };
  };
  BK.bladeCompare = function (id, baseId) {
    var a = BK.bladeMetrics(id), b = BK.bladeMetrics(baseId || 'hwando');
    if (!a || !b) return { items: [], summary: '' };
    if (a === b && BK.canonWeaponId(id) === BK.canonWeaponId(baseId || 'hwando')) return { items: [], summary: '' };
    var items = [];
    if (a.counterHits !== b.counterHits) {
      var upHits = (a.counterHits === 0) || (b.counterHits > 0 && a.counterHits > b.counterHits);
      items.push({ key: 'counterHits', dir: upHits ? 'up' : 'down', text: a.counterHits === 0 ? '경직당 반격 무제한' : ('경직당 반격 ' + a.counterHits + '회') });
    }
    var d = +(a.counterMult - b.counterMult).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'counterMult', dir: d > 0 ? 'up' : 'down', text: '단타 ×' + a.counterMult.toFixed(2) });
    d = a.interval - b.interval;
    if (Math.abs(d) >= 0.0005) items.push({ key: 'interval', dir: d < 0 ? 'up' : 'down', text: '간격 ' + (d < 0 ? '−' : '+') + Math.abs(Math.round(d * 1000)) + 'ms' });
    d = +(a.cap - b.cap).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'cap', dir: d > 0 ? 'up' : 'down', text: '상한 ' + (d > 0 ? '+' : '−') + Math.abs(d).toFixed(1) });
    d = +(a.stagger - b.stagger).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'stagger', dir: d > 0 ? 'up' : 'down', text: '경직 ' + (d > 0 ? '+' : '−') + Math.abs(d).toFixed(2) + '초' });
    d = +(a.slash - b.slash).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'slash', dir: d > 0 ? 'up' : 'down', text: '베기 ' + (d > 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + '%' });
    d = +(a.qiGain - b.qiGain).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'qiGain', dir: d > 0 ? 'up' : 'down', text: '기 충전 ' + (d > 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + '%' });
    d = a.parryQi - b.parryQi;
    if (d !== 0) items.push({ key: 'parryQi', dir: d > 0 ? 'up' : 'down', text: '쳐내기 기 ' + (d > 0 ? '+' : '−') + Math.abs(d) });
    d = +(a.hissatsu - b.hissatsu).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'hissatsu', dir: d > 0 ? 'up' : 'down', text: '일섬 ' + (d > 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + '%' });
    d = a.maxHpBonus - b.maxHpBonus;
    if (d !== 0) items.push({ key: 'maxHp', dir: d > 0 ? 'up' : 'down', text: '체력 ' + (d > 0 ? '+' : '−') + Math.abs(d) });
    d = a.guardMaxBonus - b.guardMaxBonus;
    if (d !== 0) items.push({ key: 'guardMax', dir: d > 0 ? 'up' : 'down', text: '가드 ' + (d > 0 ? '+' : '−') + Math.abs(d) });
    d = +(a.dmgReduce - b.dmgReduce).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'dmgReduce', dir: d > 0 ? 'up' : 'down', text: '피해감소 ' + (d > 0 ? '+' : '−') + Math.round(Math.abs(d) * 100) + '%' });
    d = +(a.counterMs - b.counterMs).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'counterMs', dir: d > 0 ? 'up' : 'down', text: '반격창 ' + (d > 0 ? '+' : '−') + Math.abs(d).toFixed(2) + '초' });
    d = +(a.counterCrit - b.counterCrit).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'counterCrit', dir: d > 0 ? 'up' : 'down', text: '반격 치명 ' + (d > 0 ? '+' : '−') + Math.abs(d).toFixed(2) });
    d = +(a.counterSlashCd - b.counterSlashCd).toFixed(2);
    if (Math.abs(d) >= 0.005) items.push({ key: 'counterSlashCd', dir: d < 0 ? 'up' : 'down', text: '반격 연타 ' + (d < 0 ? '−' : '+') + Math.round(Math.abs(d) * 100) + '%' });
    d = a.dodgeQi - b.dodgeQi;
    if (d !== 0) items.push({ key: 'dodgeQi', dir: d > 0 ? 'up' : 'down', text: '회피 기 ' + (d > 0 ? '+' : '−') + Math.abs(d) });
    return { items: items, summary: items.map(function (x) { return x.text; }).join(' · ') };
  };
  /* 명검 해금 판정 — 기록(records)만으로 결정론적. hwando 는 항상 해금. */
  BK.weaponUnlockState = function (id, records) {
    var cid = BK.canonWeaponId(id);
    if (!cid) return { unlocked: false, progress: '', text: '' };
    id = cid;
    var w = BK.BLADE_BY_ID[id];
    if (!w) return { unlocked: false, progress: '', text: '' };
    if (id === 'hwando') return { unlocked: true, progress: '기본 해금', text: w.unlock.text };
    var rec = records || {};
    var kills = rec.kills || {};
    if (id === 'ssanggeom') {
      var minion = 0;
      BK.ENEMIES.forEach(function (e) { if (!e.boss) minion += kills[e.id] || 0; });
      var bc = rec.bestCombo || 0;
      return { unlocked: minion >= 5 || bc >= 5, minionKills: minion, bestCombo: bc, needKills: 5, needCombo: 5,
        progress: '부하 처단 ' + Math.min(minion, 5) + '/5 · 최고 연격 ×' + Math.min(bc, 5) + '/5',
        text: w.unlock.text };
    }
    if (id === 'ssangsudo') {
      var gk = kills.gwakdusik || 0, pk = rec.pakangs || 0;
      return { unlocked: gk >= 1 || pk >= 2, gwakKills: gk, pakangs: pk, needPakang: 2,
        progress: '곽두식 처단 ' + Math.min(gk, 1) + '/1 · 파강 ' + Math.min(pk, 2) + '/2',
        text: w.unlock.text };
    }
    /* v13 신규 무장 2종 — 평정 장 수 · 두목 사냥 완주 기록으로 결정론적 */
    if (id === 'jedo') {
      var ccJ = BK.chapterClearCount(rec);
      return { unlocked: ccJ >= 3, cleared: ccJ, need: 3,
        progress: '평정 ' + Math.min(ccJ, 3) + ' / 3도',
        text: w.unlock.text };
    }
    if (id === 'goryeo') {
      var ccG = BK.chapterClearCount(rec);
      var rcls = (rec.bossRush && rec.bossRush.clears) || 0;
      return { unlocked: ccG >= 8 || rcls >= 1, cleared: ccG, rushClears: rcls, need: 8,
        progress: '평정 ' + Math.min(ccG, 8) + ' / 8도 · 두목 사냥 완주 ' + Math.min(rcls, 1) + ' / 1회',
        text: w.unlock.text };
    }
    return { unlocked: false, progress: '', text: w.unlock.text };
  };
  /* 이미 조건을 채운 무장을 소리 없이 해금 처리(로드 시 마이그레이션용) */
  BK.markInitialUnlocks = function (records) {
    if (!records.weaponUnlocked || typeof records.weaponUnlocked !== 'object') records.weaponUnlocked = {};
    records.weaponUnlocked.hwando = true;
    BK.WARRIORS.forEach(function (w) {
      if (!records.weaponUnlocked[w.id] && BK.weaponUnlockState(w.id, records).unlocked) records.weaponUnlocked[w.id] = true;
    });
    return records;
  };
  /* 새로 조건을 채운 무장 목록을 반환하고 해금 표시를 기록한다(결과 토스트용) */
  BK.syncWeaponUnlocks = function (records) {
    if (!records.weaponUnlocked || typeof records.weaponUnlocked !== 'object') records.weaponUnlocked = { hwando: true };
    records.weaponUnlocked.hwando = true;
    var out = [];
    BK.WARRIORS.forEach(function (w) {
      if (records.weaponUnlocked[w.id]) return;
      if (BK.weaponUnlockState(w.id, records).unlocked) { records.weaponUnlocked[w.id] = true; out.push(w.id); }
    });
    return out;
  };
  /* 무장 해금 개수(요약용) */
  BK.warriorUnlockCount = function (records) {
    var rec = records || {};
    var n = 0;
    BK.WARRIORS.forEach(function (w) { if (rec.weaponUnlocked && rec.weaponUnlocked[w.id]) n++; });
    return n;
  };

  /* v13.1: 자세 전환(수세·강공·신법) · 적 무기 계열 상성(유리/불리) 시스템 삭제 — 사용자 결정으로 손맛 중심으로 단순화.
     간발 회피 판정 창은 기본값 + 특성(신속)만 더한다. 옛 세이브의 run.stance 필드는 읽지 않고 버린다. */
  BK.timedDodgeWindow = function (run, mods, enemy) {
    return BK.DODGE_TIMING_MS + ((mods && mods.dodgeWindow) || 0);
  };

  /* ---------- v5·v11.4: 전용 비기(秘技) 조합 8종 — 초식 둘을 極(Lv.3)까지 올리면 자동 발동 ---------- */
  BK.SYNERGIES = [
    { id: 'blackline', name: '흑선일섬', hanja: '黑線一閃', read: '흑선일섬(黑線一閃)', req: ['sharp', 'dangeok'],
      desc: '반격 창 첫 베기 치명타 +35% · 적이 방어 자세를 되찾아도 0.45초 안에는 방어를 무시하고 그대로 들어간다',
      short: '반격 첫 베기 치명타 +35% · 방어 무시 0.45초',
      eff: { counterCritBonus: 0.35, ignoreRecoveryMs: 450 } },
    { id: 'pasan', name: '파산혈검', hanja: '破山血劍', read: '파산혈검(破山血劍)', req: ['pajuk', 'hyeorin'],
      desc: '보스·강적(체력 70+) 상대 연격 마일스톤 피해 +150%',
      short: '보스·강적 마일스톤 피해 +150%',
      eff: { milestoneStrongMult: 2.5 } },
    { id: 'cheonroe', name: '천뢰연환', hanja: '天雷連環', read: '천뢰연환(天雷連環)', req: ['yeonswae', 'banhyang'],
      desc: '쳐내기 연쇄 ×3+에서 기(氣) +10 추가',
      short: '쳐내기 연쇄 ×3+ 기 +10',
      eff: { chainQiFlat: 10, chainMin: 3 } },
    { id: 'budong', name: '부동심법', hanja: '不動心法', read: '부동심법(不動心法)', req: ['ganggi', 'jeongsim'],
      desc: '처형 일섬 창 +1.0초 — 균형이 무너진 틈이 길어진다 (기본 2.0초 → 3.0초)',
      short: '처형 일섬 창 +1.0초',
      eff: { execWindowBonus: 1000 } },
    { id: 'muyeong', name: '무영보법', hanja: '無影步法', read: '무영보법(無影步法)', req: ['yusu', 'sinsok'],
      desc: '간발 회피 시 기(氣) +12 추가',
      short: '간발 회피 시 기 +12',
      eff: { timedDodgeQi: 12 } },
    /* v11.4 신규 비기 3종 — 새 초식과 어우러지는 빌드 완성 */
    { id: 'yidan', name: '일도양단', hanja: '一刀兩斷', read: '일도양단(一刀兩斷)', req: ['ssanggyeok', 'gangbal'],
      desc: '매 4번째 추가 타격(쌍격) 피해 ×1.5 · 그 타격에 기(氣) +4',
      short: '4번째 타격 ×1.5 · 기 +4',
      eff: { quadMult: 1.5, quadQi: 4 } },
    { id: 'cheolho', name: '철호연환', hanja: '鐵護連環', read: '철호연환(鐵護連環)', req: ['cheolbyeok', 'hoseon'],
      desc: '호신(護身) 스테이지당 1회 추가 · 막기(가드)로 받아낼 때 기 +8 추가',
      short: '호신 +1회 · 막기 기 +8',
      eff: { guardShieldExtra: 1, blockQiExtra: 8 } },
    { id: 'yeokpa', name: '파강역투', hanja: '破剛力鬪', read: '파강역투(破剛力鬪)', req: ['yeoktu', 'yeokgang'],
      desc: '力鬪 시작 게이지 +20 · 가드 파괴 강타를 파강으로 받아내면 기 +20 추가',
      short: '力鬪 시작 +20 · 강타 파강 기 +20',
      eff: { clashStartBonus: 20, crushPakangQi: 20 } }
  ];
  BK.SYNERGY_BY_ID = {};
  BK.SYNERGIES.forEach(function (s) { BK.SYNERGY_BY_ID[s.id] = s; });
  BK.activeSynergies = function (run) {
    return BK.SYNERGIES.filter(function (s) {
      return s.req.every(function (id) { return BK.perkTier(run, id) >= 3; });
    }).map(function (s) { return s.id; });
  };
  /* 조합 진행 상태(비기 UI 힌트용): { id, done, req:[{id,name,tier,need}], doneCount } */
  BK.synergyStates = function (run) {
    return BK.SYNERGIES.map(function (s) {
      var req = s.req.map(function (id) {
        return { id: id, name: BK.PERK_BY_ID[id].name, tier: BK.perkTier(run, id), need: 3 };
      });
      var doneCount = req.filter(function (r) { return r.tier >= 3; }).length;
      return { id: s.id, name: s.name, hanja: s.hanja, read: s.read, desc: s.desc, short: s.short, done: doneCount === 2, doneCount: doneCount, req: req };
    });
  };

  /* ---------- v5: 악인 약점 도감 — 처단 횟수(0/1/2+)에 따라 정보 단계 해금 ---------- */
  BK.CODEX = {
    dolsoe: {
      caution: '동작이 크고 느린 단발 위주 — 머리통 강타(붉은 강타)는 한 방이 크다.',
      rec: ['쳐내기', '파강'],
      recommend: '느린 단발은 쳐내기로 받아내고, 머리통 강타(붉은 강타)는 파강(破剛) 타이밍이나 짧은 탭 회피로 흘린다.' },
    chilseong: {
      caution: '짧은 단도로 빠르게 파고든다 — 연속 단도(우 → 좌)와 급소 찌르기(붉은 강타)를 구분할 것.',
      rec: ['쳐내기', '회피'],
      recommend: '연속 단도는 연달아 쳐내고, 급소 찌르기(붉은 강타)는 회피나 파강으로 흘린다.' },
    seokgu: {
      caution: '죽창 직선 찌르기를 반복한다 — 연속 찌르기는 좌우 가로 스와이프(↔) 두 번.',
      rec: ['쳐내기', '회피'],
      recommend: '찌르기가 보이면 좌우로 쓸어 쳐내고, 창대 내려찍기(붉은 강타)는 회피.' },
    deokbae: {
      caution: '환도로 연환 베기(우 → 좌)를 섞는다 — 환도 강베기(붉은 강타)는 정면 쳐내기가 통하지 않는다.',
      rec: ['쳐내기', '파강'],
      recommend: '연환 베기는 연쇄 쳐내기, 환도 강베기(붉은 강타)는 파강이나 회피.' },
    chunsam: {
      caution: '대도로 사선 연격(우상 → 좌)과 붉은 강타 두 종류(횡베기·내려찍기)를 섞는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '무거운 대도는 예고가 길다 — 사선 연격은 연쇄 쳐내기, 붉은 강타는 회피나 파강.' },
    gwakdusik: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.86배 빨라지고 삼연 베기·예도 난무가 쏟아진다. 날랜 산채 두목이라 균형은 쳐내기·파강 4회(−25)로 무너진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '1페이즈는 쳐내기로 연쇄를 쌓고, 2페이즈 격노 후에는 연타를 회피로 흘리며 간발 회피 반격 창을 노린다.' },
    /* v6: 제2장 충청 6인 */
    jeomdol: {
      caution: '몽둥이를 크게 휘두르지만 엇박 내려치기·엇박 사선치기가 예고 도중 잠시 멈칫한다 — 멈칫에 속아 먼저 쓸면 빗나간다.',
      rec: ['쳐내기', '파강'],
      recommend: '예고 바가 82%에서 멈칫하면 서두르지 말고 바로 다음 박자에 스와이프. 머리통 강타(붉은 강타)는 회피나 파강.' },
    mansu: {
      caution: '예도 짧은 칼로 연속 베기와 엇박 내려베기를 섞는다 — 두 번째 베기가 엇박으로 늦게 온다.',
      rec: ['쳐내기', '회피'],
      recommend: '연속 베기는 첫 모션을 받아낸 뒤 둘째 박자도 화살표 방향으로 다시 쳐내고, 예도 강베기(붉은 강타)는 회피.' },
    yongchil: {
      caution: '단검으로 빠른 찌르기·연속 찌르기를 이어 간다 — 찌르기 계열은 좌우 가로 스와이프(↔)로 받아낸다.',
      rec: ['쳐내기', '회피'],
      recommend: '엇박 찌르기는 멈칫 뒤에 꽂힌다. 급소 강찌르기(붉은 강타)는 회피나 파강.' },
    bonggu: {
      caution: '편곤(도리깨형 병기)의 예고는 길지만 엇박 내려찍기·엇박 사선 휘두르기의 멈칫이 크고 묵직하다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '편곤은 한 방이 무겁다 — 엇박을 확인하고 쳐내고, 편곤 강회전(붉은 강타)은 회피나 파강.' },
    guicheol: {
      caution: '쌍단도로 2연타를 이어 간다 — 교차 베기 뒤 후속타 방향이 바뀌고, 엇박 쌍베기는 첫 타가 늦게 온다.',
      rec: ['쳐내기', '회피'],
      recommend: '2연타는 방향이 바뀌므로 두 번 다 스와이프. 쌍단도 강베기(붉은 강타)는 회피나 파강.' },
    baekchangho: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.85배 빨라지고 엇박 삼연 베기·엇박 편곤 난무가 쏟아진다. 가벼운 몸이라 균형은 쳐내기·파강 4회(−25)로 무너진다.',
      rec: ['쳐내기', '파강', '회피'],
      recommend: '1페이즈는 엇박을 읽으며 연쇄를 쌓고, 2페이즈 격노 후에는 엇박 연타를 회피로 흘리며 간발 회피 반격 창을 노린다.' },
    /* v7: 제3장 전라 6인 */
    manbok: {
      caution: '긴 노를 크게 휘두르는 느린 대형 공격 위주 — 밧줄 감은 노 강타(붉은 강타)는 한 방이 무겁다.',
      rec: ['쳐내기', '파강'],
      recommend: '노는 예고가 길다 — 횡후리기는 화살표 방향으로 쳐내기, 노 강타(붉은 강타)는 회피나 파강으로 흘린다.' },
    gaedong: {
      caution: '갈고리로 찌르기(좌우 ↔)와 긋기(대각)를 섞는다 — 갈고리 강찌르기(붉은 강타)는 회피나 파강.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '찌르기는 좌우로 쓸어 쳐내고, 연속 찌르기는 두 번 다 쳐내기. 갈고리 강찌르기(붉은 강타)는 회피.' },
    sucheol: {
      caution: '환도로 연환 베기(우 → 좌)를 섞는다 — 환도 강베기(붉은 강타)는 정면 쳐내기가 통하지 않는다.',
      rec: ['쳐내기', '파강'],
      recommend: '연환 베기는 연쇄 쳐내기, 환도 강베기(붉은 강타)는 파강이나 회피.' },
    dalsu: {
      caution: '등패 가드 자세를 잡고 기습 반격을 날린다 — 방패를 든 동안 무작정 베면 튕기고 오히려 역습당한다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '방패를 들면 기다렸다가 기습 반격을 화살표 방향으로 쳐내거나, 붉은 강타는 회피·파강. 일섬·파진이나 처형 일섬으로 뚫는다. 등패를 베면 튕기지만 바로 기습 반격이 날아온다.' },
    hwangga: {
      caution: '쌍검으로 2~3연타를 빠르게 이어 간다 — 타마다 방향이 바뀌고 예고가 짧다.',
      rec: ['쳐내기', '회피'],
      recommend: '2~3연타는 방향이 바뀌므로 타마다 스와이프. 쌍검 강베기(붉은 강타)는 회피나 파강.' },
    jangchilbok: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.85배 빨라지고 등패 강밀치기(붉은 강타)·환도 난무가 쏟아진다. 등패를 들면 기습 반격이 온다. 등패로 균형을 가리므로 쳐내기·파강 5회(−20)가 필요하다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '방패를 들면 기다렸다 기습 반격을 쳐내고(격노 후 붉은 강타 기습 반격은 회피·파강), 일섬·파진·처형 일섬으로 등패를 뚫는다.' },
    /* v9: 제4장 경상 6인 */
    namgi: {
      caution: '탈영병의 환도로 단발 베기와 4연타 맹공(환도 난타)을 섞는다 — 맹공은 1~3타를 쳐내도 적이 경직되지 않는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '4연타 맹공은 네 타를 리듬에 맞춰 연달아 쳐내야 끊긴다 — 한 타라도 놓치면 맹공이 끊긴다. 환도 강베기(붉은 강타)는 회피·파강.' },
    junseok: {
      caution: '쌍단도로 2연타 교차 베기와 4연타 맹공(쌍단도 난무)을 쓴다 — 4연타는 1~3타를 쳐내도 흐름이 이어진다.',
      rec: ['쳐내기', '회피'],
      recommend: '4연타 맹공은 방향을 보며 네 번 연달아 쳐내고, 쌍단도 강베기(붉은 강타)는 회피나 파강.' },
    byeongcheol: {
      caution: '협도로 넓게 홋는 단발과 4연타 맹공(협도 휩쓸기)을 섞는다 — 한 방이 무겁다.',
      rec: ['쳐내기', '파강', '회피'],
      recommend: '협도는 예고가 길다 — 4연타 맹공은 리듬에 맞춰 네 번 쳐내고, 협도 강내려베기(붉은 강타)는 회피나 파강.' },
    muyeong: {
      caution: '예도 대장검으로 4연타 맹공(예도 연참)을 이어 간다 — 마지막 타가 하단 내려베기다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '4연타 맹공은 앞 세 타를 받아낸 뒤 마지막 하단은 위로 쓸어울려 쳐낸다. 예도 강베기(붉은 강타)는 회피·파강.' },
    gangtae: {
      caution: '장창으로 4연타 맹공(장창 난자)을 찌르기 세 번 뒤 하단 내려베기로 잇는다 — 찌르기는 좌우 스와이프(↔).',
      rec: ['쳐내기', '회피'],
      recommend: '찌르기 3연속은 좌우로 쓸어 쳐내고 마지막 하단은 위로. 장창 강찌르기(붉은 강타)는 회피나 파강.' },
    domujin: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.85배 빨라지고 격노의 4연타 2종과 쌍수도 난무가 쏟아진다. 맹공은 1~3타를 쳐내도 경직되지 않는다. 두정갑 중장갑이라 균형은 쳐내기·파강 5회(−20)로 무너진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '1페이즈 4연타 맹공은 리듬에 맞춰 네 번 쳐내 돌파하라 — 네 타를 모두 받아내면 기 보너스와 함께 경직. 두정갑 보스라 균형은 쳐내기·파강 5회(−20)로 무너진다. 격노 후에는 예고가 빨라지니 붉은 강타는 회피·파강으로 홋린다.' },
    /* v10: 제5장 강원 6인 */
    sandol: {
      caution: '나무도끼로 단발과 2연격을 섞고, 가드 파괴 강타 · 도끼 장타(하단)를 날린다 — 강타는 막기 홀드로 버티면 가드가 통째로 부서진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '붉은 강타와 가드 파괴 강타는 막지 말고, 짧게 탭한 간발 회피(큰 반격 창)나 길게 눌렀다 떼는 파강(破剛)으로 흘린다. 일반 베기는 쳐내기.' },
    gombae: {
      caution: '큰도끼로 한 방이 무겁다 — 가드 파괴 강타 · 큰도끼 분쇄(우)는 가드를 부수고 기까지 빼앗는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '큰도끼 강타 계열은 전부 붉은 강타다 — 막기로 버티지 말고 간발 회피의 큰 반격 창이나 파강으로 넘겨 균형을 무너뜨려라. 일반 베기는 쳐내기.' },
    geoseok: {
      caution: '철퇴로 느리지만 묵직한 공격을 쓴다 — 가드 파괴 강타 · 철퇴 분쇄(하단)가 가장 위험하다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '철퇴 강타·분쇄는 모두 붉은 강타 — 막으면 가드 붕괴와 기 손실이 크다. 간발 회피(큰 반격 창)나 파강으로 흘려 빈틈을 잡아라. 일반 단발은 쳐내기.' },
    taegil: {
      caution: '협도로 넓게 쓸어치는 단발과 사선 연격을 섞고, 가드 파괴 강타 · 협도 쓸어치기(우)를 섞는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '일반 베기·찌르기는 쳐내기로 연쇄를 쌓고, 가드 파괴 강타·협도 강내려베기(붉은 강타)는 회피·파강으로 흘린다.' },
    cheolsan: {
      caution: '쌍수도로 2~3연타를 이어 가고, 가드 파괴 강타 · 쌍수도 십자베기(하단)로 가드를 부수고 기까지 빼앗는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '연타는 방향이 바뀌므로 타마다 쳐내고, 가드 파괴 강타와 쌍수도 강베기(붉은 강타)는 막지 말고 회피·파강.' },
    mataesan: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.85배 빨라지고 격노의 가드 파괴 강타 2종·월도 폭포 연참·난무가 쏟아진다. 가드 파괴 강타는 막으면 가드 붕괴. 거구에 월도가 무거워 균형은 쳐내기·파강 5회(−20)로 무너진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '일반 월도 베기는 쳐내기로 연쇄를 쌓고, 가드 파괴 강타(하단·우)·붉은 강타는 반드시 회피나 파강으로 넘겨라. 간발 회피는 반격 창이 길어지고, 파강은 쳐내기와 같은 균형 타격에 기까지 돌려준다.' },
    /* v11: 제6장 황해 6인 */
    chilbok: {
      caution: '육모방망이로 단발과 연속 후리기를 섞는다 — 육모방망이 강타(붉은 강타 · 하단)는 한 방이 묵직하다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '단발과 연속 후리기는 화살표 방향으로 스와이프해 쳐내고, 육모방망이 강타(붉은 강타)는 짧게 탭한 회피나 파강으로 흘린다.' },
    duchil: {
      caution: '장창 직선 찌르기를 반복한다 — 장창 강찌르기(붉은 강타)는 정면 쳐내기가 통하지 않는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '찌르기는 좌우 가로 스와이프(↔)로 쳐내고, 장창 강찌르기(붉은 강타)는 회피나 파강으로 흘린다.' },
    sangho: {
      caution: '예도 대장검으로 단발과 연환 베기를 섞는다 — 예도 강내려베기(붉은 강타)는 한 방이 크다.',
      rec: ['쳐내기', '파강'],
      recommend: '연환 베기는 연쇄 쳐내기, 예도 강내려베기(붉은 강타)는 파강이나 회피.' },
    taesik: {
      caution: '협도로 넓게 쓸어치는 단발과 사선 연격을 섞는다 — 협도 강내려베기(붉은 강타)는 묵직하다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '일반 베기·찌르기는 쳐내기로 연쇄를 쌓고, 협도 강내려베기(붉은 강타)는 회피·파강으로 흘린다.' },
    jaedeok: {
      caution: '등패 가드 자세를 잡고 환도로 기습 반격을 날린다 — 방패를 든 동안 무작정 베면 튕기고 오히려 역습당한다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '방패를 들면 기다렸다가 기습 반격을 화살표 방향으로 쳐내거나, 붉은 강타는 회피·파강. 일섬·파진이나 처형 일섬으로 뚫는다. 등패를 베면 튕기지만 바로 기습 반격이 날아온다.' },
    eomgitae: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.85배 빨라지고 등패 강밀치기(붉은 강타)·제독검 난무가 쏟아진다. 2페이즈 진입 순간 칼날 대치 力鬪(역투 · 힘겨루기)가 벌어진다. 등패를 들면 기습 반격이 온다. 제독검의 날랜 관군이라 균형은 쳐내기·파강 4회(−25)로 무너진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '방패를 들면 기다렸다 기습 반격을 쳐내고(격노 후 붉은 강타 기습 반격은 회피·파강), 일섬·파진·처형 일섬으로 등패를 뚫는다. 力鬪(역투 · 힘겨루기)는 연타로 밀어내 이기면 보스가 큰 경직에 빠진다.' },
    /* v12: 제7장 평안 6인 */
    deokman: {
      caution: '장창으로 찌르기·연속 찌르기와 횡휘두르기를 섞는다 — 장창 강찌르기(붉은 강타)는 정면 쳐내기가 통하지 않는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '찌르기는 좌우 가로 스와이프(↔)로 쳐내고, 장창 강찌르기(붉은 강타)는 회피나 파강으로 흘린다.' },
    seonggu: {
      caution: '편곤으로 단발과 연속 후리기를 섞는다 — 편곤 강내려찍기(붉은 강타 · 하단)는 한 방이 묵직하다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '후리기 단발·연속 후리기는 화살표 방향으로 스와이프해 쳐내고, 편곤 강내려찍기(붉은 강타)는 회피나 파강.' },
    gwangsu: {
      caution: '환도로 단발과 연환 베기를 섞는다 — 환도 강베기(붉은 강타)는 한 방이 크다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '연환 베기는 연쇄 쳐내기, 환도 강베기(붉은 강타)는 회피나 파강.' },
    mincheol: {
      caution: '협도로 넓게 쓸어치는 단발과 사선 연격을 섞고, 협도 큰 원호 가르기가 가드를 통째로 부순다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '일반 베기·찌르기는 쳐내기로 연쇄를 쌓고, 협도 큰 원호 가르기(가드 파괴 강타)와 강내려베기(붉은 강타)는 막지 말고 간발 회피·파강으로 흘린다.' },
    hyeokjin: {
      caution: '월도로 큰 횡베기·원호 연격을 쓴다 — 월도 강원호베기(붉은 강타)과 월도 가드 파괴 원호는 막으면 가드 붕괴.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '월도는 예고가 길다 — 단발 원호는 쳐내고, 가드 파괴 원호·강원호베기는 간발 회피나 파강으로 넘겨라.' },
    ogyeongsik: {
      caution: '체력 50% 이하에서 격노한다 — 예고가 0.86배 빨라지고 가드 파괴 내려베기·삼연 원호·난무가 쏟아진다. 2페이즈 진입 순간 칼날 대치 力鬪(역투 · 힘겨루기)가 벌어진다. 두정갑을 걸친 장수라 균형은 쳐내기·파강 5회(−20)로 무너진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '마상월도의 큰 원호는 넓지 않다 — 바깥을 벗어나기보다 간발 회피의 큰 반격 창이나 파강으로 흘린다. 力鬪(역투 · 힘겨루기)는 연타로 밀어내 이기면 보스가 큰 경직에 빠진다.' },
    /* v12: 제8장 함경 6인 */
    yongpal: {
      caution: '환도로 단발과 연환 베기를 섞는다 — 환도 강베기(붉은 강타)는 한 방이 크다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '연환 베기는 연쇄 쳐내기, 환도 강베기(붉은 강타)는 회피·파강.' },
    myeongho: {
      caution: '쌍검으로 2연타와 4연타 맹공(쌍검 난무)을 섞는다 — 맹공은 1~3타를 쳐내도 경직되지 않는다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '4연타 맹공은 방향을 보며 네 번 연달아 쳐내 돌파하라 — 네 타를 모두 받아내면 기 보너스와 함께 경직. 쌍검 강베기(붉은 강타)는 회피·파강.' },
    daeseong: {
      caution: '장창으로 2연타와 4연타 맹공(장창 난자)을 찌르기 세 번 뒤 하단 내려베기로 잇는다 — 찌르기는 좌우 스와이프(↔).',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '찌르기 3연속은 좌우로 쓸어 쳐내고 마지막 하단은 위로. 장창 강찌르기(붉은 강타)는 회피·파강.' },
    cheolmin: {
      caution: '본국검으로 4연타 맹공(사연참)을 이어 가고, 본국검 가드 파괴 베기로 가드를 부순다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '4연타 맹공은 리듬에 맞춰 네 번 쳐내 돌파하고, 가드 파괴 베기·강내려베기(붉은 강타)는 간발 회피·파강으로 흘린다.' },
    hojin: {
      caution: '쌍수도로 4연타 맹공(십자베기)을 이어 가고, 쌍수도 강베기(가드 파괴 강타)로 가드를 부순다 — 가장 무거운 방어다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '맹공은 네 타를 연달아 쳐내 돌파하고, 가드 파괴 강타는 반드시 간발 회피나 파강. 일반 베기는 쳐내기로 연쇄를 쌓는다.' },
    seojinhyeok: {
      caution: '최종 보스 — 3페이즈다. 체력 67%·34%에서 두 번 力鬪(역투 · 힘겨루기)가 벌어지고, 페이즈마다 예고가 빨라진다(0.86 → 0.74배). 1~7장의 4연타 맹공·가드 파괴 강타·붉은 강타·기습 찌르기를 모두 쓴다. 두정 철갑의 최종 보스라 균형은 쳐내기·파강 5회(−20)로 무너진다.',
      rec: ['쳐내기', '회피', '파강'],
      recommend: '4연타 맹공은 리듬에 맞춰 네 번 쳐내 돌파하고, 가드 파괴 강타·붉은 강타는 간발 회피나 파강. 기습 찌르기(짧은 예고)는 좌우(↔)로 받아낸다. 力鬪(역투)는 연타로 밀어내 이기면 보스가 큰 경직에 빠진다.' }
  };
  /* ---------- v6.3: 약점 도감 실전 3줄 다이어트 — 기본 노출용 한 줄 공략 · 핵심 주의점 ----------
     카드 기본 3줄: ① 식별(이름·역할/무기·배지) ② 실전 대처(추천 대처 칩 + 한 줄 공략) ③ 핵심 주의점(짧은 칩 + 1줄)
     전체 고증·연타 타이밍(ms)·붉은 강타·엇박 상세·기록은 '상세 보기 ▾' 패널에 그대로 보존한다. */
  BK.CODEX_BRIEF = {
    dolsoe: {
      tactic: '느린 단발은 쳐내기로 받아낸다.',
      warnChip: '붉은 강타',
      warn: '머리통 강타(하단) — 한 방이 크다.' },
    chilseong: {
      tactic: '연속 단도(우→좌)는 연달아 쳐내기.',
      warnChip: '붉은 강타',
      warn: '급소 찌르기 — 회피·파강으로 흘린다.' },
    seokgu: {
      tactic: '찌르기는 좌우 가로 스와이프로 쳐내기.',
      warnChip: '붉은 강타',
      warn: '창대 내려찍기 — 회피가 안전하다.' },
    deokbae: {
      tactic: '연환 베기(우→좌)는 연쇄 쳐내기.',
      warnChip: '붉은 강타',
      warn: '환도 강베기는 정면 쳐내기 불가 — 파강·회피.' },
    chunsam: {
      tactic: '사선 연격(우상→좌)은 연쇄 쳐내기.',
      warnChip: '붉은 강타',
      warn: '파쇄 강타·강내려찍기 — 예고가 길다, 회피·파강.' },
    gwakdusik: {
      tactic: '1페이즈 연쇄 쳐내기, 격노 뒤 회피 반격.',
      warnChip: '2페이즈 격노',
      warn: '체력 50% 이하 — 예고 0.86배, 삼연 베기·예도 난무.' },
    jeomdol: {
      tactic: '멈칫 0.36초 보고 늦게 쳐내기!',
      warnChip: '엇박 멈칫',
      warn: '엇박 내려치기·사선치기 — 멈칫 뒤 다음 박자에 타격.' },
    mansu: {
      tactic: '멈칫 0.34초 보고 늦게 쳐내기!',
      warnChip: '엇박 멈칫',
      warn: '엇박 내려베기·연속 베기 — 둘째 타가 늦게 온다.' },
    yongchil: {
      tactic: '멈칫 0.34초 — 찌르기는 좌우로 쳐내기.',
      warnChip: '엇박 멈칫',
      warn: '엇박 찌르기·올려긋기 — 멈칫 뒤에 꽂힌다.' },
    bonggu: {
      tactic: '멈칫 0.42초 — 무거우니 늦게 쳐내기.',
      warnChip: '엇박 멈칫',
      warn: '편곤 엇박은 멈칫이 크고 한 방이 무겁다.' },
    guicheol: {
      tactic: '멈칫 0.34초 — 두 번 다 쳐내기!',
      warnChip: '엇박 멈칫',
      warn: '엇박 쌍베기 — 후속타 방향이 바뀐다.' },
    baekchangho: {
      tactic: '멈칫 0.40초 보고 늦게 쳐내기!',
      warnChip: '2페이즈 격노',
      warn: '체력 50% 이하 — 예고 0.85배, 엇박 연타·난무.' },
    /* v7: 제3장 전라 6인 */
    manbok: {
      tactic: '노는 느리다 — 화살표 방향 스와이프로 쳐내기.',
      warnChip: '붉은 강타',
      warn: '밧줄 감은 노 강타 — 한 방이 무겁다.' },
    gaedong: {
      tactic: '찌르기는 좌우(↔), 긋기는 대각으로 쳐내기.',
      warnChip: '붉은 강타',
      warn: '갈고리 강찌르기 — 회피·파강으로 흘린다.' },
    sucheol: {
      tactic: '연환 베기(우→좌)는 연쇄 쳐내기.',
      warnChip: '붉은 강타',
      warn: '환도 강베기 — 정면 쳐내기 불가, 파강·회피.' },
    dalsu: {
      tactic: '등패를 들면 기다렸다 기습 반격 쳐내기!',
      warnChip: '등패 방어',
      warn: '방패를 베면 튕긴다 — 기다렸다 기습 반격을 쳐내거나 일섬·처형 일섬으로 뚫어라.' },
    hwangga: {
      tactic: '2~3연타는 방향이 바뀐다 — 타마다 스와이프.',
      warnChip: '빠른 연타',
      warn: '쌍검 삼연 난무 — 쌍검 강베기(붉은 강타)는 회피·파강.' },
    jangchilbok: {
      tactic: '방패 들면 기다렸다 기습 반격, 격노엔 파강!',
      warnChip: '등패 방어',
      warn: '체력 50% 이하 — 예고 0.85배, 강밀치기·기습 반격.' },
    /* v9: 제4장 경상 6인 */
    namgi: {
      tactic: '4연타 맹공은 리듬에 맞춰 네 번 쳐내기!',
      warnChip: '4연타 맹공',
      warn: '환도 난타 4연타 — 1~3타로는 경직되지 않는다.' },
    junseok: {
      tactic: '4연타 맹공은 방향 보며 네 번 연달아!',
      warnChip: '4연타 맹공',
      warn: '쌍단도 난무 4연타 — 마지막 타까지 리듬!' },
    byeongcheol: {
      tactic: '느린 협도 단발과 4연타 맹공을 구분!',
      warnChip: '4연타 맹공',
      warn: '협도 휩쓸기 4연타 — 붉은 강타는 회피·파강.' },
    muyeong: {
      tactic: '4연타 맹공 끝 하단은 위로 쓸어 쳐내기!',
      warnChip: '4연타 맹공',
      warn: '예도 연참 4연타 — 예도 강베기(붉은 강타)는 회피·파강.' },
    gangtae: {
      tactic: '찌르기 3연속은 좌우(↔), 마지막은 위로!',
      warnChip: '4연타 맹공',
      warn: '장창 난자 4연타 — 장창 강찌르기(붉은 강타)는 회피·파강.' },
    domujin: {
      tactic: '4연타 맹공 넷 다 쳐내 돌파 → 처형 찬스!',
      warnChip: '2페이즈 격노',
      warn: '체력 50% 이하 — 예고 0.85배, 격노의 4연타·난무.' },
    /* v10: 제5장 강원 6인 */
    sandol: {
      tactic: '가드 파괴 강타는 막지 말고 간발 회피·파강!',
      warnChip: '가드 파괴 강타',
      warn: '도끼 장타 — 막으면 가드 붕괴·기 −25.' },
    gombae: {
      tactic: '큰도끼 붉은 강타는 간발 회피·파강으로!',
      warnChip: '가드 파괴 강타',
      warn: '큰도끼 분쇄 — 막으면 가드 붕괴·기 −25.' },
    geoseok: {
      tactic: '철퇴 분쇄는 막지 말고 회피·파강으로 넘기기!',
      warnChip: '가드 파괴 강타',
      warn: '철퇴 분쇄(하단) — 가드 붕괴·기 −25.' },
    taegil: {
      tactic: '일반 베기는 쳐내고 강타는 회피·파강!',
      warnChip: '가드 파괴 강타',
      warn: '협도 쓸어치기 — 막으면 가드 붕괴·기 −25.' },
    cheolsan: {
      tactic: '연타는 타마다 쳐내고 가드 파괴 강타는 회피!',
      warnChip: '가드 파괴 강타',
      warn: '쌍수도 십자베기 — 막으면 가드 붕괴·기 −25.' },
    mataesan: {
      tactic: '가드 파괴 강타는 간발 회피 반격 창·파강!',
      warnChip: '2페이즈 격노',
      warn: '체력 50% 이하 — 예고 0.85배, 격노의 강타 2종·연참.' },
    /* v11: 제6장 황해 6인 */
    chilbok: {
      tactic: '단발·연속 후리기는 화살표 방향 스와이프.',
      warnChip: '붉은 강타',
      warn: '육모방망이 강타(하단) — 회피·파강으로 흘린다.' },
    duchil: {
      tactic: '찌르기는 좌우(↔)로 쳐내기.',
      warnChip: '붉은 강타',
      warn: '장창 강찌르기 — 회피·파강으로 흘린다.' },
    sangho: {
      tactic: '연환 베기는 연쇄 쳐내기.',
      warnChip: '붉은 강타',
      warn: '예도 강내려베기 — 파강·회피.' },
    taesik: {
      tactic: '일반 베기·찌르기는 쳐내고 강타는 회피·파강!',
      warnChip: '붉은 강타',
      warn: '협도 강내려베기 — 묵직하다, 회피·파강.' },
    jaedeok: {
      tactic: '등패를 들면 기다렸다 기습 반격 쳐내기!',
      warnChip: '등패 방어',
      warn: '방패를 베면 튕긴다 — 기다렸다 기습 반격을 쳐내거나 일섬·처형 일섬으로 뚫어라.' },
    eomgitae: {
      tactic: '등패 반격을 받아넘기고 力鬪(역투)는 연타로!',
      warnChip: '2페이즈 격노',
      warn: '체력 50% 이하 — 예고 0.85배, 力鬪 뒤 강타·난무.' },
    /* v12: 제7장 평안 6인 */
    deokman: {
      tactic: '찌르기는 좌우(↔)로 쳐내기.',
      warnChip: '붉은 강타',
      warn: '장창 강찌르기 — 회피·파강으로 흘린다.' },
    seonggu: {
      tactic: '후리기·연속 후리기는 화살표 방향 스와이프.',
      warnChip: '붉은 강타',
      warn: '편곤 강내려찍기(하단) — 회피·파강.' },
    gwangsu: {
      tactic: '연환 베기는 연쇄 쳐내기.',
      warnChip: '붉은 강타',
      warn: '환도 강베기 — 회피·파강.' },
    mincheol: {
      tactic: '큰 원호 가르기는 막지 말고 간발 회피·파강!',
      warnChip: '가드 파괴 강타',
      warn: '협도 큰 원호 — 막으면 가드 붕괴·기 −25.' },
    hyeokjin: {
      tactic: '가드 파괴 원호는 간발 회피 반격 창·파강!',
      warnChip: '가드 파괴 강타',
      warn: '월도 가드 파괴 원호 — 막으면 가드 붕괴·기 −25.' },
    ogyeongsik: {
      tactic: '큰 원호 강타는 간발 회피·파강, 力鬪는 연타!',
      warnChip: '2페이즈 격노',
      warn: '체력 50% 이하 — 예고 0.86배, 가드 파괴·삼연 원호.' },
    /* v12: 제8장 함경 6인 */
    yongpal: {
      tactic: '연환 베기는 연쇄 쳐내기.',
      warnChip: '붉은 강타',
      warn: '환도 강베기 — 회피·파강.' },
    myeongho: {
      tactic: '4연타 맹공은 리듬에 맞춰 네 번 쳐내기!',
      warnChip: '4연타 맹공',
      warn: '쌍검 난무 4연타 — 마지막 하단까지 리듬!' },
    daeseong: {
      tactic: '찌르기 3연속은 좌우(↔), 마지막은 위로!',
      warnChip: '4연타 맹공',
      warn: '장창 난자 4연타 — 강찌르기(붉은 강타)는 회피·파강.' },
    cheolmin: {
      tactic: '4연타 맹공 돌파 뒤 가드 파괴는 회피·파강!',
      warnChip: '가드 파괴 강타',
      warn: '본국검 가드 파괴 베기 — 막으면 가드 붕괴·기 −25.' },
    hojin: {
      tactic: '십자베기 4연타 돌파, 강베기는 회피·파강!',
      warnChip: '가드 파괴 강타',
      warn: '쌍수도 강베기 — 막으면 가드 붕괴·기 −25.' },
    seojinhyeok: {
      tactic: '3페이즈 결전 — 맹공·가드 파괴·力鬪 2회!',
      warnChip: '3페이즈 결전',
      warn: '체력 67%·34% 力鬪 2회, 예고 0.86 → 0.74배.' }
  };
  BK.CODEX_CHIP_KEYS = ['쳐내기', '회피', '파강'];
  BK.CODEX_T0_HINT = '1회 처단 시 무기·핵심 대처 공개';
  BK.codexBadge = function (tier) {
    return tier >= 2 ? '약점 파악 완료' : (tier === 1 ? '단서' : '미확인');
  };
  BK.codexBrief = function (enemyId) {
    var e = BK.ENEMY_BY_ID[enemyId], cd = BK.CODEX[enemyId], b = BK.CODEX_BRIEF[enemyId];
    if (!e || !cd || !b) return null;
    return {
      id: enemyId,
      name: e.name, role: e.title, weapon: e.weapon, boss: !!e.boss,
      chips: BK.CODEX_CHIP_KEYS.map(function (k) { return { name: k, on: cd.rec.indexOf(k) >= 0 }; }),
      tactic: b.tactic,
      warnChip: b.warnChip,
      warn: b.warn
    };
  };
  BK.codexCloth = function (enemyId) {
    var e = BK.ENEMY_BY_ID[enemyId];
    if (!e) return '';
    var ch = BK.chapter(e.chapter || 1) || BK.CHAPTERS[0];
    var base = String(ch.cloth || '').split(' · ')[0];
    return base + ' · ' + e.weapon;
  };
  /* 도감 12인 요약 — 제1장·제2장 별 (파악 완료 n/6). v7: chapters 인자로 제3장 포함 [1,2,3] 가능 (기본값 [1,2] — 구 테스트 호환) */
  BK.codexChapterStats = function (records, chapters) {
    var ns = (Object.prototype.toString.call(chapters) === '[object Array]' && chapters.length) ? chapters : [1, 2];
    return ns.map(function (n) {
      var list = BK.enemiesOfChapter(n);
      var full = 0, one = 0, t0 = 0;
      list.forEach(function (e) {
        var t = BK.codexTierOf(records, e.id);
        if (t >= 2) full++; else if (t === 1) one++; else t0++;
      });
      var ch = BK.chapter(n);
      return { n: n, id: ch.id, name: ch.name, total: list.length, full: full, one: one, unseen: t0 };
    });
  };
  /* 한글 조사 선택 — 받침 유무에 따라 (예: 전라는 / 충청은) */
  BK.josa = function (word, withJong, noJong) {
    var s = String(word || '');
    var c = s.charCodeAt(s.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return withJong;
    return ((c - 0xAC00) % 28) > 0 ? withJong : noJong;
  };
  /* v6.1: 악인 기록 · 약점 도감 공통 상단 1줄 요약 — '평정 n/8도 · 처단 n/12 (누계) · 완전 파악 n/12' */
  BK.recordsSummary = function (records) {
    var rec = records || {};
    var cleared = BK.chapterClearCount(rec);
    var done = 0, kills = 0, full = 0, total = BK.ALL_ENEMIES.length;
    BK.ALL_ENEMIES.forEach(function (e) {
      var k = (rec.kills && rec.kills[e.id]) || 0;
      if (k > 0) done++;
      kills += k;
      if (BK.codexTierOf(rec, e.id) >= 2) full++;
    });
    var chTotal = BK.CHAPTERS.length;
    return {
      cleared: cleared, chTotal: chTotal, done: done, kills: kills, full: full, total: total,
      pct: chTotal ? Math.round(cleared / chTotal * 1000) / 10 : 0,
      text: '평정 ' + cleared + '/' + chTotal + '도 · 처단 ' + done + '/' + total + ' (' + kills + ') · 완전 파악 ' + full + '/' + total
    };
  };
  /* v6.1: 8장 아코디언 데이터 — 제1장 경기 ~ 제8장 함경.
     mode 'records' = 처단 n/6 · mode 'codex' = 파악 n/6 · 미개방 장은 '추후 개방 · {대표 지역}' + 개방 안내·고증 미리보기 */
  BK.chapterAccordion = function (records, mode) {
    var rec = records || {};
    var isCodex = mode === 'codex';
    return BK.CHAPTERS.map(function (ch) {
      var playable = !!ch.playable;
      var list = playable ? BK.enemiesOfChapter(ch.n) : [];
      var killsDone = 0, fullDone = 0;
      list.forEach(function (e) {
        if (((rec.kills && rec.kills[e.id]) || 0) > 0) killsDone++;
        if (BK.codexTierOf(rec, e.id) >= 2) fullDone++;
      });
      var cleared = BK.chapterCleared(rec, ch.n);
      var done = isCodex ? fullDone : killsDone;
      var total = list.length || 6;
      var label = '제' + ch.n + '장 · ' + ch.name;
      return {
        n: ch.n, id: ch.id, name: ch.name, sub: ch.sub, playable: playable, cleared: cleared,
        done: done, total: total, label: label,
        chip: playable ? ((isCodex ? '파악 ' : '처단 ') + done + '/' + total) : ('추후 개방 · ' + ch.sub),
        badge: (playable && cleared) ? '평정 완료' : '',
        locked: !playable, boss: ch.boss,
        notice: playable ? '' : ('제' + ch.n + '장 ' + ch.name + BK.josa(ch.name, '은', '는') + ' 추후 팔도 확장에서 개방됩니다 (보스: ' + ch.boss + ')'),
        preview: playable ? '' : (ch.sub + ' · ' + ch.bg + ' · ' + ch.cloth + ' · ' + ch.bossWeapon)
      };
    });
  };
  /* 적 패턴 데이터에서 뽑은 실제 연타 타이밍 · 붉은 강타 목록(도감 2회+ 전용) */
  BK.codexPatterns = function (enemyId) {
    var e = BK.ENEMY_BY_ID[enemyId];
    if (!e) return { combos: [], heavies: [], feints: [], ripostes: [], crushes: [] };
    var combos = [], heavies = [], feints = [], crushes = [];
    function scan(list, label) {
      (list || []).forEach(function (p) {
        if (p.hits.length >= 2) {
          combos.push({ name: p.name, label: label || '', timings: p.hits.map(function (h) { return Math.round(h.windup); }),
            gaps: p.hits.slice(1).map(function (h) { return Math.round(h.gap || 150); }), hits: p.hits.length });
        }
        p.hits.forEach(function (h, idx) {
          if (h.fake) {
            /* v6: 엇박자 페이크 — 예고 windup 뒤 fake(ms) 만큼 멈칫한 뒤 실제 타격 */
            feints.push({ name: p.name, label: label || '', dir: h.dir, dirText: BK.DIR_TEXT[h.dir] || h.dir,
              windup: Math.round(h.windup), fake: Math.round(h.fake), hit: idx + 1, hits: p.hits.length });
          }
          /* v10: 가드 파괴 강타 목록 (crush 보유 적만) */
          if (h.crush) {
            crushes.push({ name: p.name, label: label || '', dir: h.dir, dirText: BK.DIR_TEXT[h.dir] || h.dir, windup: Math.round(h.windup) });
          }
        });
        var hv = p.hits.filter(function (h) { return h.heavy; });
        if (hv.length) {
          heavies.push({ name: p.name, label: label || '', dir: hv[0].dir, dirText: BK.DIR_TEXT[hv[0].dir] || hv[0].dir, windup: Math.round(hv[0].windup), fake: Math.round(hv[0].fake || 0), crush: !!hv[0].crush });
        }
      });
    }
    scan(e.patterns, '');
    scan(e.phase2Patterns, '격노');
    scan(e.phase3Patterns, '광란');
    /* v7: 등패 기습 반격 패턴 목록 (shield 보유 적만) */
    var ripostes = [];
    if (e.shield) {
      var scanRp = function (list, label) {
        (list || []).forEach(function (p) {
          if (!p.hits || !p.hits.length) return;
          var hv = p.hits.filter(function (h) { return h.heavy; });
          ripostes.push({ name: p.name, label: label || '', dir: p.hits[0].dir, dirText: BK.DIR_TEXT[p.hits[0].dir] || p.hits[0].dir,
            windup: Math.round(p.hits[0].windup), heavy: hv.length > 0, hits: p.hits.length });
        });
      };
      scanRp(e.shield.riposte, '');
      scanRp(e.shield.riposte2, '격노');
    }
    return { combos: combos, heavies: heavies, feints: feints, ripostes: ripostes, crushes: crushes };
  };
  BK.codexOf = function (records, enemyId) {
    var rec = records || {};
    var c = (rec.codex && rec.codex[enemyId]) || null;
    var kills = Math.max((c && c.kills) || 0, (rec.kills && rec.kills[enemyId]) || 0);
    return { kills: kills, noHit: (c && c.noHit) || 0, parries: (c && c.parries) || 0 };
  };
  BK.codexTierOf = function (records, enemyId) {
    var k = BK.codexOf(records, enemyId).kills;
    return k >= 2 ? 2 : (k >= 1 ? 1 : 0);
  };
  BK.recordCodex = function (records, enemyId, info) {
    if (!records || !BK.ENEMY_BY_ID[enemyId]) return null;
    if (!records.codex || typeof records.codex !== 'object') records.codex = {};
    var c = records.codex[enemyId] || { kills: 0, noHit: 0, parries: 0 };
    var o = info || {};
    if (o.killed) c.kills = (c.kills || 0) + 1;
    if (o.killed && o.noHit) c.noHit = (c.noHit || 0) + 1;
    c.parries = (c.parries || 0) + Math.max(0, Math.floor(o.parries || 0));
    records.codex[enemyId] = c;
    return c;
  };
  /* v13.2: 옛 스택형 시스템 삭제 — 피격으로 잃을 스택이 없다. 옛 세이브의 synMarkShieldUsed·markBursts 필드는 읽지 않고 버린다. */

  /* ---------- 상태 생성 ---------- */
  BK.newRun = function (chapter) {
    var chn = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(chapter)) >= 0 ? Number(chapter) : 1;
    return {
      v: 1, chapter: chn, stage: 1,
      hp: BK.PLAYER_MAX_HP, maxHp: BK.PLAYER_MAX_HP,
      guard: BK.GUARD_BASE, qi: 0, combo: 0, parryChain: 0,
      yangtang: BK.YANGTANG_MAX, yangtangMax: BK.YANGTANG_MAX,
      perks: {}, lastOfferIds: [],
      /* v5·v13.2: 장착 무장 · (옛 저장 호환용) badotFirst · synMarkShieldUsed 필드는 남기되 판정에는 쓰지 않는다
         v11.4: 연환 일섬 예약 · 호신 사용 · 회생 사용 */
      weapon: 'hwando', badotFirst: false, synMarkShieldUsed: false,
      echoSlashes: 0, guardShieldUsed: 0, lastStandUsed: false,
      /* v11: 보스 연전(두목 사냥) 진행 상태 — 일반 런이면 null */
      rush: null,
      /* v12.5: 이번 판 화력 리포트 누적(장·연전 전체) — 피해 원인별 기여 · 최고 연쇄/연격 · 발동 비기 */
      fp: BK.newFirepower(),
      stats: { timeMs: 0, parries: 0, dodges: 0, blocks: 0, hitsTaken: 0, hissatsu: 0, bestCombo: 0, slashes: 0, bestChain: 0, counters: 0, executions: 0, pakangs: 0, markBursts: 0, synergies: 0, deflects: 0, shieldBreaks: 0, rushClears: 0, crushBreaks: 0, clashes: 0 }
    };
  };
  BK.defaultRecords = function () {
    return { kills: {}, plays: 0, deaths: 0, clears: 0, chapterClear: {}, bestCombo: 0, bestChain: 0, parries: 0, dodges: 0, counters: 0, hissatsu: 0, slashes: 0, executions: 0, pakangs: 0, markBursts: 0, deflects: 0, shieldBreaks: 0, rushClears: 0, crushBreaks: 0,
      /* v11: 力鬪(역투) 성공 누계 · 보스 연전(두목 사냥) 최고 기록 */
      clashes: 0, bossRush: { bestMs: null, bestNoHit: null, clears: 0, lastMs: null, lastNoHit: false },
      /* v12: 팔도 완결 엔딩 감상 횟수 */
      ending: 0,
      codex: {}, weaponUnlocked: { hwando: true } };
  };
  BK.newSave = function () {
    return { v: 1, run: null, records: BK.defaultRecords(), weapon: 'hwando', updatedAt: 0 };
  };
  /* ---------- v6: 챕터별 클리어 기록 — chapterClear[1|'gyeonggi'] · chapterClear[2|'chungcheong'] ---------- */
  BK.chapterCleared = function (records, n) {
    var cc = (records && records.chapterClear) || {};
    var ch = BK.chapter(n);
    return !!(cc[n] || (ch && cc[ch.id]));
  };
  BK.chapterClearCount = function (records) {
    var c = 0;
    BK.CHAPTERS.forEach(function (ch) { if (BK.chapterCleared(records, ch.n)) c++; });
    return c;
  };
  BK.isChapterPlayable = function (n) {
    var ch = BK.chapter(n);
    return !!(ch && ch.playable);
  };

  /* ---------- 특성 효과 집계 ---------- */
  BK.perkTier = function (run, id) { return (run && run.perks && run.perks[id]) || 0; };
  BK.perkVal = function (run, id) {
    var p = BK.PERK_BY_ID[id];
    var t = BK.perkTier(run, id);
    return (p && t > 0) ? p.vals[t - 1] : 0;
  };
  BK.perkVal2 = function (run, id) {
    var p = BK.PERK_BY_ID[id];
    var t = BK.perkTier(run, id);
    return (p && p.vals2 && t > 0) ? p.vals2[t - 1] : 0;
  };
  BK.perkVal3 = function (run, id) {
    var p = BK.PERK_BY_ID[id];
    var t = BK.perkTier(run, id);
    return (p && p.vals3 && t > 0) ? p.vals3[t - 1] : 0;
  };
  /* ---------- v11.4: 30종 특성 효과 집계 — 모든 필드는 아래 실제 판정 함수가 읽는다 ----------
     resolveIncoming · slashEnemy · hissatsu · executeEnemy · useYangtang · finishStage · startStage · clashResolve · trySlash(combat) */
  BK.mods = function (run) {
    var wp = BK.bladeOf(run);
    var syn = BK.activeSynergies(run);
    var synHas = function (id) { return syn.indexOf(id) >= 0; };
    var sGuardExtra = synHas('cheolho') ? BK.SYNERGY_BY_ID.cheolho.eff.guardShieldExtra : 0;
    var sBlockQi = synHas('cheolho') ? BK.SYNERGY_BY_ID.cheolho.eff.blockQiExtra : 0;
    var sCrushQi = synHas('yeokpa') ? BK.SYNERGY_BY_ID.yeokpa.eff.crushPakangQi : 0;
    var sClashStart = synHas('yeokpa') ? BK.SYNERGY_BY_ID.yeokpa.eff.clashStartBonus : 0;
    var hoseonUses = BK.perkVal2(run, 'hoseon');
    /* v14.0: 무장 전용 비급 — 현재 장착 무장(wp.id)과 같은 비급만 산다. 다른 무장의 비급은 0(잠듦) */
    var wpx = function (id) { var p = BK.PERK_BY_ID[id]; return (p && p.weapon === wp.id) ? BK.perkVal(run, id) : 0; };
    var wpx2 = function (id) { var p = BK.PERK_BY_ID[id]; return (p && p.weapon === wp.id) ? BK.perkVal2(run, id) : 0; };
    var wpx3 = function (id) { var p = BK.PERK_BY_ID[id]; return (p && p.weapon === wp.id) ? BK.perkVal3(run, id) : 0; };
    return {
      /* ===== 검초 ===== */
      parryStagger: BK.perkVal(run, 'sharp'),                 // 예리한 발도: 쳐내기 경직(초)
      parryStaggerChain3: BK.perkVal2(run, 'sharp'),          // 예리한 발도: 연쇄 ×3+ 추가 경직(초)
      hissatsuEchoCount: BK.perkVal(run, 'yeonhwan'),         // 연환 일섬: 일섬·파진 뒤 치명타 연격 수
      hissatsuEchoMult: BK.perkVal2(run, 'yeonhwan') || 1,    // 연환 일섬: 그 치명타 배율
      slashPostureEvery: 0,                                   // (v13.2 제거 — 베기는 균형을 깎지 않는다)
      pagapDmgMult: BK.perkVal(run, 'pagap'),                 // v13.2 파갑: 베기 3회마다 추가 피해 배수
      strongMult: 1 + BK.perkVal(run, 'pajuk'),               // 파죽: 보스·강적(체력 70+) 피해 배수
      execBossPctBonus: BK.perkVal2(run, 'pajuk'),            // 파죽: 처형 일섬 보스 비율 %p
      milestoneHeal: BK.perkVal(run, 'hyeorin'),              // 혈인: 마일스톤 돌파 체력 회복
      counterCritBonus: BK.perkVal(run, 'dangeok'),           // 단격: 반격 치명타 배율 가산
      counterStaggerMs: Math.round(BK.perkVal2(run, 'dangeok') * 1000),  // 단격: 반격 치명타 뒤 적 경직
      firstSlashMult: 1 + BK.perkVal(run, 'gangbal'),         // 강발: 첫 베기 피해 배수
      firstSlashQi: BK.perkVal2(run, 'gangbal'),              // 강발: 첫 베기 기 보너스
      quadBonus: BK.perkVal(run, 'ssanggyeok'),               // 쌍격: 매 4번째 베기 추가 타격 비율
      quadPosture: 0,                                         // (v13.2 제거)
      clashStartBonus: BK.perkVal(run, 'yeoktu') + sClashStart,   // 역투: 力鬪 시작 게이지
      clashStaggerBonus: Math.round(BK.perkVal2(run, 'yeoktu') * 1000), // 역투: 力鬪 승리 경직 ms
      clashQiBonus: BK.perkVal3(run, 'yeoktu'),               // 역투: 力鬪 승리 기 보너스
      geomgiMult: 1 + BK.perkVal(run, 'geomgi'),              // 검기: 기 100% 베기 배수
      /* ===== 신법 ===== */
      parryWindow: BK.perkVal(run, 'ganbal'),                 // 간발의 틈: 쳐내기 판정 창 ms
      qiMult: (1 + BK.perkVal(run, 'banhyang')) * (1 + (wp.qiGainMult || 0)),   // 반향 × v13.1 제독검(기 충전 +60%)
      dodgeStagger: BK.perkVal(run, 'yubobo') * 1000,         // 유운보: 강타 회피 시 적 경직 ms
      heavyDodgeQi: BK.perkVal2(run, 'yubobo'),               // 유운보: 강타 회피 기 보너스
      chainQiBonus: BK.perkVal(run, 'yeonswae'),              // 연쇄: ×2+ 연쇄 기 보너스 가산
      dodgeWindow: BK.perkVal(run, 'sinsok'),                 // 신속: 간발 회피 판정 창 ms
      dodgeQiBonus: BK.perkVal(run, 'janyeong') + (wp.dodgeQiBonus || 0),  // 잔영: 회피 기 추가(간발 회피면 2배)
      counterMs: Math.round(BK.perkVal(run, 'yusu')) + (wp.counterMsBonus || 0),         // 유수: 반격 창 연장 ms · v13.1 쌍검 +300
      counterCritBonusBlade: wp.counterCritBonus || 0,        // v13.1 쌍검: 반격 치명타 가산 +0.10
      blockQiBonus: BK.perkVal(run, 'bangjin') + sBlockQi + wpx3('gr_cheolgap'),    // 방진: 막기 기 보너스 + v14 철갑
      blockGuardCut: BK.perkVal2(run, 'bangjin'),             // 방진: 막기 가드 소모 감소
      crushCounterQi: BK.perkVal(run, 'yeokgang') + sCrushQi, // 역강: 가드 파괴 강타 파강·간발 회피 기 보너스
      crushCounterPosture: 0,                                 // (v13.2 제거 — 균형은 횟수제)
      counterSlashCdMult: ((BK.perkVal(run, 'jilpung') ? (1 - BK.perkVal(run, 'jilpung')) : 1) * (wp.counterSlashCdMult || 1)),  // 질풍 × v13.1 쌍검(반격 창 베기 간격 −45%)
      /* ===== 내공 ===== */
      stageHeal: BK.perkVal(run, 'simhoheup'),                // 심호흡: 클리어 회복
      lowHpHealMult: BK.perkVal(run, 'simhoheup') ? 2 : 1,    // 심호흡: 체력 30% 이하 2배
      guardMax: BK.GUARD_BASE + BK.perkVal(run, 'cheolbyeok') + (wp.guardMaxBonus || 0) + wpx('gr_cheolgap'),   // 철벽 도포 + v13 고려 무장 +20 + v14 철갑
      guardReduce: BK.perkVal2(run, 'cheolbyeok') + wpx2('gr_cheolgap'),            // 철벽 도포: 가드 소모 감소 + v14 철갑
      yangtangMult: 1 + BK.perkVal(run, 'hoheup'),            // 호흡 조절: 약탕 회복량 배수
      maxHp: BK.PLAYER_MAX_HP + BK.perkVal(run, 'ganggi') + (wp.maxHpBonus || 0),    // 강기: 최대 체력 · v13.1 고려 무장 +20
      lowHpSlashMult: BK.perkVal(run, 'ganggi') ? 1.15 : 1,   // 강기: 체력 절반 이하 베기 배수
      stageGuardGain: BK.perkVal(run, 'bowon'),               // 보원: 클리어 가드 충전
      stageQiGain: BK.perkVal2(run, 'bowon'),                 // 보원: 클리어 기 충전(%)
      dmgReduce: BK.perkVal(run, 'jeongsim') + (wp.dmgReduce || 0) + wpx2('gr_manneung'),   // 정심: 받는 피해 감소 · v13 고려 무장 +12% · v14 만능
      yangtangMax: BK.YANGTANG_MAX + BK.hoechunMaxBonus(BK.perkTier(run, 'hoechun')),  // 회춘: 약탕 최대
      stageYangtang: BK.perkVal2(run, 'hoechun'),             // 회춘: 클리어 시 약탕 충전
      guardShieldCost: BK.perkVal(run, 'hoseon'),             // 호신: 가드 대신 지불할 기
      guardShieldUses: hoseonUses + sGuardExtra,              // 호신: 스테이지당 사용 횟수
      execMult: 1 + BK.perkVal(run, 'gakin') + wpx('ss_ilsal'),                  // v13.2 처형(處刑) + v14 쌍수도 비급 일도 처형: 처형 일섬 피해 배수
      lastStandHeal: BK.perkVal(run, 'hoesaeng'),             // 회생: 위기 체력 회복
      lastStandQi: BK.perkVal2(run, 'hoesaeng'),              // 회생: 위기 기 회복
      lastStandAt: BK.perkVal(run, 'hoesaeng') ? 0.25 : 0,    // 회생: 발동 체력 비율
      comboBonus: 0,                                          // (연격 배율 가산 0)
      hissatsuMult: 1 + (wp.hissatsuMultBonus || 0) + wpx('jd_ilseom'),          // v13.1 제독검(일섬·파진 피해 +20%) + v14 파진일섬
      yangtangHealBonus: 0,
      /* v5: 장착 명검 + 비기(秘技) 조합 */
      weapon: wp.id,
      weaponName: wp.name,
      slashCd: wp.slashCd || BK.SLASH_CD,
      comboCapBonus: wp.comboCapBonus || 0,
      counterHits: wp.counterHits || 0,             // v13.2 경직 창 반격 횟수 제한 (0 = 무제한) — 환도·제독검 2 · 쌍수도 1 · 쌍검·고려 무장 0
      counterMult: wp.counterMult == null ? 1 : wp.counterMult,   // v13.2 단타 배율 — 쌍수도 ×2.0 · 쌍검 ×0.55
      parryStaggerMs: wp.parryStaggerMs || 0,       // v13.1 쌍수도 +350ms
      parryQiFlat: wp.parryQiFlat || 0,             // v13.1 제독검: 쳐내기 기 +5
      weaponSlashMult: wp.slashMult || 1,           // v13.1 고려 무장: 베기 +10%
      /* v14.0: 무장 전용 비급(현재 무장 것만) */
      hwBaldoMult: 1 + wpx('hw_baldo'),             // 환도 절도 발도: 경직 창 첫 베기 피해 배수
      hwBaldoQi: wpx2('hw_baldo'),                  // 그 첫 베기 기
      hwJeongtaMult: 1 + wpx('hw_jeongta'),         // 환도 정타 반격: 경직 창 두 번째 베기 피해 배수
      hwJeongtaQi: wpx2('hw_jeongta'),              // 두 번째 베기 기
      ssIlsalQi: wpx2('ss_ilsal'),                  // 쌍수도 일도 처형: 처형 뒤 기 환급
      ssPagangQi: wpx('ss_pagang'),                 // 쌍수도 파강 역살: 파강 성공 기
      ssPagangStaggerMs: Math.round(wpx2('ss_pagang') * 1000),   // 파강 경직 +0.4/0.6/0.9초
      sgHasteCut: wpx('sg_yeonsok'),                // 쌍검 쾌도: 연격 ×2+ 베기 간격 감소율
      sgStackPer: wpx('sg_baengnyeol'),             // 쌍검 백렬: 연타 스택 1당 추가 피해 비율
      sgStackCap: wpx2('sg_baengnyeol'),            // 최대 스택
      jdChukgiQi: wpx('jd_chukgi'),                 // 제독검 축기: 베기 기 +
      jdChukgiRefund: wpx2('jd_chukgi'),            // 일섬·파진 뒤 기 환급 %p (10/15/20)
      jdIlseomStaggerMs: Math.round(wpx2('jd_ilseom') * 1000),   // 일섬·파진 경직 +0.4/0.6/0.9초
      grSlashMult: 1 + wpx('gr_manneung'),          // 고려 무장 만능: 베기 배수
      grCheolgapBlockQi: wpx3('gr_cheolgap'),       // 철갑: 막기 기 + (blockQiBonus 에 이미 합산)
      chainDamageMult: 1,                           // (v13.1 제거 — 쌍수도는 반격 한 방 배율로 대체)
      chainPostureMult: 1,
      chainStaggerMs: 0,
      synergies: syn,
      synCounterCritBonus: synHas('blackline') ? BK.SYNERGY_BY_ID.blackline.eff.counterCritBonus : 0,
      synIgnoreRecoveryMs: synHas('blackline') ? BK.SYNERGY_BY_ID.blackline.eff.ignoreRecoveryMs : 0,
      synMilestoneStrongMult: synHas('pasan') ? BK.SYNERGY_BY_ID.pasan.eff.milestoneStrongMult : 1,
      synChainQiFlat: synHas('cheonroe') ? BK.SYNERGY_BY_ID.cheonroe.eff.chainQiFlat : 0,
      execWindowBonus: synHas('budong') ? BK.SYNERGY_BY_ID.budong.eff.execWindowBonus : 0,   // v13.2 부동심법: 처형 일섬 창 +1.0초
      synTimedDodgeQi: synHas('muyeong') ? BK.SYNERGY_BY_ID.muyeong.eff.timedDodgeQi : 0,  // v13.2 무영보법: 간발 회피 기 +12
      synQuadMult: synHas('yidan') ? BK.SYNERGY_BY_ID.yidan.eff.quadMult : 1,
      synQuadQi: synHas('yidan') ? BK.SYNERGY_BY_ID.yidan.eff.quadQi : 0                   // v13.2 일도양단: 4번째 타격 기 +4
    };
  };
  BK.guardMaxOf = function (run) { var w = BK.bladeOf(run); var gp = BK.PERK_BY_ID.gr_cheolgap; var gv = (gp && w.id === 'goryeo') ? BK.perkVal(run, 'gr_cheolgap') : 0; return BK.GUARD_BASE + BK.perkVal(run, 'cheolbyeok') + ((w && w.guardMaxBonus) || 0) + gv; };

  /* ---------- 스와이프 방향 판정 ---------- */
  /* dx: 오른쪽 +, dy: 아래 + (화면 좌표). 8방향 분류, minLen 미만이면 null */
  BK.classifySwipe = function (dx, dy, minLen) {
    var m = (minLen == null) ? 18 : minLen;
    var len = Math.sqrt(dx * dx + dy * dy);
    if (len < m) return null;
    var ang = Math.atan2(-dy, dx) * 180 / Math.PI; // 0=오른쪽, 90=위
    var idx = Math.round(ang / 45);                 // -4..4
    var map = { '0': 'R', '1': 'UR', '2': 'UP', '3': 'UL', '4': 'L', '-4': 'L', '-3': 'DL', '-2': 'DOWN', '-1': 'DR' };
    return map[String(idx)] || null;
  };
  BK.parryReq = function (attackDir) { return BK.PARRY_REQ[attackDir] || null; };
  BK.parryMatches = function (attackDir, swipeDir) {
    var req = BK.PARRY_REQ[attackDir];
    if (!req || !swipeDir) return false;
    return BK.MATCH[req].indexOf(swipeDir) >= 0;
  };
  /* v4.2: 8방향 중심 각도(도, 0=오른쪽, 90=위) */
  BK.SWIPE_ANGLE = { R: 0, UR: 45, UP: 90, UL: 135, L: 180, DL: -135, DOWN: -90, DR: -45 };
  function angleDiff(a, b) { return Math.abs(((a - b + 540) % 360) - 180); }
  /* v4.2 관대 매칭: 정확 일치(parryMatches)를 우선 인정하고, 아니면 실제 드래그 벡터(dx, dy)가
     요구 방향(req)의 ±PARRY_ARC° 안이면 쳐내기 성공으로 본다.
     예) 적이 좌상(UL) → 우하(DR) 필요. 마우스로 살짝 수평(우 20, 하 6 → 분류 R)이나 수직(하)으로 끌어도
     요구 각도 -45°에서 55° 안이면 인정. 반대/수직 방향은 55° < 90° 이라 절대 통과하지 않는다. */
  BK.isSwipeMatchingParry = function (attackDir, swipeDir, dx, dy) {
    if (!swipeDir) return false;
    if (BK.parryMatches(attackDir, swipeDir)) return true;
    var req = BK.PARRY_REQ[attackDir];
    if (!req) return false;
    /* 실제 드래그 벡터가 없으면(키보드 방향 키 등) 기존 정확 일치(MATCH)만 인정 — 보수 유지 */
    if (dx == null || dy == null || (dx === 0 && dy === 0)) return false;
    var ang = Math.atan2(-dy, dx) * 180 / Math.PI;   // 0=오른쪽, 90=위
    if (req === 'H') return angleDiff(ang, 0) <= BK.PARRY_ARC || angleDiff(ang, 180) <= BK.PARRY_ARC;
    if (BK.SWIPE_ANGLE[req] == null) return false;
    return angleDiff(ang, BK.SWIPE_ANGLE[req]) <= BK.PARRY_ARC;
  };

  /* ---------- 적 인스턴스 / 공격 선택 ---------- */
  /* v3.1 추가 특성용 판정 도우미 */
  BK.isStrongEnemy = function (enemy) { return !!(enemy && (enemy.boss || enemy.maxHp >= 70)); };
  BK.maxHpOf = function (run) { var w = BK.bladeOf(run); return BK.PLAYER_MAX_HP + BK.perkVal(run, 'ganggi') + ((w && w.maxHpBonus) || 0); };
  BK.hoechunMaxBonus = function (tier) { var p = BK.PERK_BY_ID.hoechun; return (tier > 0 && p && p.vals[tier - 1]) || 0; };
  BK.yangtangMaxOf = function (run) { return BK.YANGTANG_MAX + BK.hoechunMaxBonus(BK.perkTier(run, 'hoechun')); };
  BK.dodgeTimingOf = function (mods) { return BK.DODGE_TIMING_MS + ((mods && mods.dodgeWindow) || 0); };
  BK.counterMsOf = function (mods) { return BK.COUNTER_MS + ((mods && mods.counterMs) || 0); };
  BK.counterCritOf = function (mods) { return BK.COUNTER_CRIT + ((mods && mods.counterCritBonus) || 0) + ((mods && mods.counterCritBonusBlade) || 0) + ((mods && mods.synCounterCritBonus) || 0); };
  BK.makeEnemy = function (stage, chapter) {
    /* v12: chapter 1(경기)~8(함경) — 생략 시 1 (기존 호출 호환) */
    var chn = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(chapter)) >= 0 ? Number(chapter) : 1;
    var def = BK.enemiesOfChapter(chn)[stage - 1];
    if (!def) return null;
    return {
      id: def.id, name: def.name, title: def.title, weapon: def.weapon, chapter: chn,
      boss: !!def.boss, sprite: BK.SPRITES[def.id] || null,
      maxHp: def.hp, hp: def.hp, damage: def.damage, staggerMs: def.staggerMs,
      phase: 1, def: def, posture: BK.POSTURE.MAX
    };
  };
  /* ---------- v13.2: 순수 균형 게이지(100 → 0 감소형) · 처형 일섬 · 파강(破剛) 도우미 ----------
     enemy.posture = 남은 균형(100 에서 시작 · 0 이면 균형 붕괴 = 처형 일섬 창).
     · BK.postureBreakHits: 일반 부하 2 · 보스는 BK.POSTURE_HITS_BOSS 표(4 또는 5)
     · BK.postureUnit: 한 번에 깎이는 양 = 100 / 횟수 (2회 50 · 4회 25 · 5회 20)
     · BK.postureDodgeUnit: 간발 회피는 일반 적 −34(3회면 붕괴) · 보스는 1회분과 같다 */
  BK.normalHpFloor = function (enemy) {
    if (!enemy) return 1;
    return Math.max(1, Math.ceil((enemy.maxHp || 1) * BK.EXEC_FLOOR_PCT));
  };
  BK.postureBreakHits = function (enemy) {
    if (!enemy) return BK.POSTURE.NORMAL_HITS;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id] || {};
    var id = enemy.id || def.id;
    if (enemy.boss) {
      if (BK.POSTURE_HITS_BOSS[id] != null) return BK.POSTURE_HITS_BOSS[id];
      if (def.postureBreakHits) return def.postureBreakHits;
      return BK.POSTURE.BOSS_DEFAULT_HITS;
    }
    if (def.postureBreakHits) return def.postureBreakHits;
    return BK.POSTURE.NORMAL_HITS;
  };
  BK.postureUnit = function (enemy) {
    var h = BK.postureBreakHits(enemy) || BK.POSTURE.NORMAL_HITS;
    return Math.round((BK.POSTURE.MAX / h) * 10) / 10;
  };
  BK.postureDodgeUnit = function (enemy) {
    if (enemy && enemy.boss) return BK.postureUnit(enemy);
    return BK.POSTURE.TIMED_DODGE;
  };
  /* v13.2: addPosture 는 이름은 옛 호환이지만 실제로는 균형을 '깎는다' (posture -= n) */
  BK.addPosture = function (enemy, n) {
    if (!enemy || !n) return enemy ? (enemy.posture == null ? BK.POSTURE.MAX : enemy.posture) : 0;
    var cur = enemy.posture == null ? BK.POSTURE.MAX : enemy.posture;
    var v = cur - n;
    enemy.posture = Math.max(0, Math.min(BK.POSTURE.MAX, Math.round(v * 10) / 10));
    return enemy.posture;
  };
  BK.postureFull = function (enemy) { return !!enemy && (enemy.posture == null ? 0 : enemy.posture) <= 0; };   // 0 = 균형 붕괴
  BK.postureLeft = function (enemy) {
    if (!enemy) return 0;
    return Math.max(0, Math.round(enemy.posture == null ? BK.POSTURE.MAX : enemy.posture));
  };
  BK.expirePosture = function (enemy) {
    if (!enemy) return 0;
    enemy.posture = BK.POSTURE.EXPIRE_RESET;   /* v13.2: 처형 창을 놓치면 균형이 가득 회복(100) */
    return enemy.posture;
  };
  BK.pakangTimingOk = function (releaseT, strikeAt) {
    return isFinite(releaseT) && isFinite(strikeAt) && Math.abs(releaseT - strikeAt) <= BK.PAKANG.WINDOW_MS;
  };
  /* 처형 일섬: 보스 = 최대 체력 30% (+ 파죽 · 처형 보정), 일반 적 = 즉사. 균형 붕괴(0) 뒤 처형 일섬이 이어진다 */
  BK.executeEnemy = function (enemy, st, mods) {
    if (!enemy || enemy.hp <= 0) return { ok: false, dmg: 0, baseDmg: 0, execMult: 1, killed: false, boss: false, execPct: 0, qiRefund: 0 };
    var boss = !!enemy.boss;
    var hpBefore = enemy.hp;
    var pct = BK.POSTURE.EXEC_BOSS_PCT + ((mods && mods.execBossPctBonus) || 0);
    var base = boss ? Math.max(1, Math.round(enemy.maxHp * pct)) : hpBefore;
    var execMult = (mods && mods.execMult) || 1;    /* v13.2 처형(處刑): 처형 일섬 피해 배수 · v14 일도 처형 합산 */
    var raw = Math.round(base * execMult);
    var dmg = boss ? Math.min(hpBefore, raw) : hpBefore;
    enemy.hp = Math.max(0, hpBefore - dmg);
    enemy.posture = BK.POSTURE.MAX;                 /* 처형 뒤 균형은 가득 회복 */
    if (st && st.stats) st.stats.executions = (st.stats.executions || 0) + 1;
    /* v14.0 쌍수도 비급 일도 처형: 처형 일섬 뒤 기 +15/20/25 */
    var qiRefund = 0;
    if (mods && mods.ssIlsalQi > 0) { qiRefund = Math.min(100 - (st.qi || 0), mods.ssIlsalQi); if (qiRefund > 0) st.qi = Math.min(100, (st.qi || 0) + qiRefund); }
    return { ok: true, dmg: dmg, baseDmg: base, execMult: execMult, killed: enemy.hp <= 0, boss: boss, execPct: pct, qiRefund: qiRefund };
  };
  /* ---------- v12: 페이즈 판정(2페이즈 · 최종 보스 3페이즈) — 모든 보스 도우미 ----------
     · phase2 보스: 체력 50% 이하에서 2페이즈
     · phase3 보스(서진혁): 체력 67% 이하에서 2페이즈, 34% 이하에서 3페이즈 — 진입할 때마다 力鬪(역투 · 힘겨루기) */
  BK.PHASE2_AT = 0.5;
  BK.PHASE2_AT_3 = 0.67;
  BK.PHASE3_AT = 0.34;
  BK.enemyPhaseAt = function (enemy) {
    if (!enemy) return 1;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id] || {};
    var ratio = (enemy.maxHp > 0) ? (enemy.hp / enemy.maxHp) : 1;
    if (def.phase3) return ratio <= BK.PHASE3_AT ? 3 : (ratio <= BK.PHASE2_AT_3 ? 2 : 1);
    if (def.phase2) return ratio <= BK.PHASE2_AT ? 2 : 1;
    return 1;
  };
  /* 경직 종료 시점에 다음 力鬪(페이즈 진입)가 필요한지 — 필요하면 다음 페이즈 번호, 아니면 0 */
  BK.nextClashPhase = function (enemy) {
    if (!enemy || !(enemy.hp > 0)) return 0;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id] || {};
    if (!def.phase2) return 0;
    var want = BK.enemyPhaseAt(enemy);
    var cur = enemy.phase || 1;
    if (def.phase3) {
      if (cur === 1 && want >= 2) return 2;
      if (cur === 2 && want >= 3) return 3;
      return 0;
    }
    return (cur === 1 && want >= 2) ? 2 : 0;
  };
  /* 페이즈별 공격 풀·배율 */
  BK.patternPoolForPhase = function (def, phase) {
    if (!def) return { pool: [], scale: 1 };
    if (phase >= 3 && def.phase3Patterns && def.phase3Patterns.length) return { pool: def.phase3Patterns, scale: def.phase3Scale || 0.78 };
    if (phase >= 2 && def.phase2Patterns && def.phase2Patterns.length) return { pool: def.phase2Patterns, scale: def.phase2Scale || 0.88 };
    return { pool: def.patterns, scale: 1 };
  };
  /* 현재 체력 비율로 페이즈(보스 2페이즈 · 최종 보스 3페이즈) 갱신 후 공격 패턴 하나 선택 */
  BK.chooseAttack = function (enemy, rng, lastId) {
    var r = rng || Math.random;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id];
    var ph = BK.enemyPhaseAt(enemy);
    /* v12: 페이즈 진입 力鬪(역투)가 남아 있으면 enemy.phase 는 아직 올리지 않는다 — 격노·광란 상태는 力鬪가 연다.
       (체력이 먼저 떨어지고 다음 공격이 곧바로 올 때 力鬪를 건너뛰지 않도록) 패턴 풀·배율은 체력 기준 페이즈를 따른다. */
    if (!BK.nextClashPhase(enemy)) enemy.phase = ph;
    var pp = BK.patternPoolForPhase(def, ph);
    var pool = pp.pool;
    var cand = pool.filter(function (p) { return p.id !== lastId; });
    if (!cand.length) cand = pool;
    var pick = cand[Math.min(cand.length - 1, Math.floor(r() * cand.length))];
    var scale = pp.scale;
    var isRush = BK.isRushPattern(pick);
    return {
      id: pick.id, name: pick.name, weapon: pick.w || 'main', phase: ph,
      /* v9: 4연타 맹공 — 4타 이상 패턴은 rush 로 표시(combat.js 가 맹공 처리를 한다) · v10: 가드 파괴 강타(crush) */
      rush: isRush,
      crush: BK.patternHasCrush(pick),
      hits: pick.hits.map(function (h, hi) {
        /* v6: 엇박자 페이크 — fake(ms)는 windup 뒤에 멈칫하는 시간. 페이즈 배율은 windup 에만 적용 */
        var fake = Math.max(0, Math.round(h.fake || 0));
        var gap = h.gap || 150;
        /* v12.5: 3페이즈(광란 0.74배)도 기존 보스 2페이즈의 최속 판정 예산 아래로는 내려가지 않는다 */
        var windup = BK.phaseWindup(h.windup, scale, ph, h, hi > 0 ? gap : null, isRush);
        return { dir: h.dir, heavy: !!h.heavy, crush: !!h.crush, windup: windup, fake: fake, feint: fake > 0, gap: gap, damage: h.damage || enemy.damage };
      })
    };
  };
  /* ---------- v7: 제3장 고유 기믹 — 등패 방어(shield guard) → 기습 반격(riposte) ----------
     달수(dalsu) · 보스 장칠복(jangchilbok)은 def.shield 를 가진다.
     - 경직이 풀리면 등패를 들어 가드 자세(shield) → guardMs 동안 방패 방어
     - 방패를 든 동안 베면: 튐김(deflect) · 즉시 기습 반격 예고 (v13.2: 균형은 깎지 않는다)
     - 기다리면 guardMs 뒤 스스로 기습 반격 예고 (riposte 패턴: 쳐내기/회피/파강)
     - 일섬·파진은 등패를 뚫고(+20%) 경직, 처형 일섬은 등패째 베어낸다
     모두 순수 헬퍼 — combat.js 런타임과 테스트가 공유. */
  BK.SHIELD = {
    GUARD_POPUP: '등패 방어!', DEFLECT_POPUP: '등패에 튕겼다!', RIPOSTE_POPUP: '기습 반격!', PIERCE_POPUP: '등패를 뚫었다!',
    DEFLECT_POSTURE: 0,
    HISSATSU_PIERCE_MULT: 1.20,
    RIPOSTE_SCALE2: 0.85
  };
  BK.hasShield = function (enemy) {
    if (!enemy) return false;
    if (enemy.shield) return true;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id];
    return !!(def && def.shield);
  };
  BK.shieldDefOf = function (enemy) {
    if (!enemy) return null;
    if (enemy.shield) return enemy.shield;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id];
    return (def && def.shield) || null;
  };
  BK.shieldGuardMs = function (enemy) {
    var sh = BK.shieldDefOf(enemy);
    if (!sh) return 0;
    var def = enemy && (enemy.def || BK.ENEMY_BY_ID[enemy.id]);
    var p2 = !!(enemy && (enemy.phase === 2 || (def && def.phase2 && enemy.hp / enemy.maxHp <= 0.5)));
    if (p2 && sh.guardMs2) return sh.guardMs2;
    return sh.guardMs || 2000;
  };
  /* 방패를 든 적을 베었을 때 — 튕기고 즉시 기습 반격 (v13.2: 균형은 횟수제라 등패 튕김으로는 깎이지 않는다) */
  BK.shieldDeflect = function (enemy) {
    if (!enemy) return { postureGain: 0, posture: 0, full: false };
    var posture = enemy.posture == null ? BK.POSTURE.MAX : enemy.posture;
    return { postureGain: 0, posture: posture, full: false };
  };
  /* 등패 방어가 풀리거나 방패를 베었을 때 나오는 기습 반격 패턴 선택 (2페이즈는 riposte2 + phase2Scale) */
  BK.chooseRiposte = function (enemy, rng, lastId) {
    var r = rng || Math.random;
    var sh = BK.shieldDefOf(enemy);
    if (!sh || !sh.riposte || !sh.riposte.length) return null;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id];
    var p2 = !!(def && def.phase2 && enemy.hp / enemy.maxHp <= 0.5);
    enemy.phase = p2 ? 2 : 1;
    var pool = (p2 && sh.riposte2 && sh.riposte2.length) ? sh.riposte2 : sh.riposte;
    var cand = pool.filter(function (p) { return p.id !== lastId; });
    if (!cand.length) cand = pool;
    var pick = cand[Math.min(cand.length - 1, Math.floor(r() * cand.length))];
    var scale = p2 ? (sh.riposteScale2 || (def && def.phase2Scale) || BK.SHIELD.RIPOSTE_SCALE2) : 1;
    return {
      id: pick.id, name: pick.name, weapon: pick.w || 'main', phase: p2 ? 2 : 1, riposte: true,
      hits: pick.hits.map(function (h) {
        return { dir: h.dir, heavy: !!h.heavy, windup: Math.round(h.windup * scale), fake: 0, feint: false, gap: h.gap || 150, damage: h.damage || enemy.damage, riposte: true };
      })
    };
  };
  /* v7: 기습 반격 패턴 id 로 직접 조회 (테스트·강제 훅) — riposte / riposte2 풀에서 찾고 2페이즈면 phase2Scale 적용 */
  BK.riposteById = function (enemy, id) {
    var sh = BK.shieldDefOf(enemy);
    if (!sh || !id) return null;
    var def = enemy.def || BK.ENEMY_BY_ID[enemy.id];
    var pools = [sh.riposte || [], sh.riposte2 || []];
    for (var p = 0; p < pools.length; p++) {
      for (var i = 0; i < pools[p].length; i++) {
        var pick = pools[p][i];
        if (pick.id !== id && pick.name !== id) continue;
        var is2 = p === 1;
        var scale = is2 ? (sh.riposteScale2 || (def && def.phase2Scale) || BK.SHIELD.RIPOSTE_SCALE2) : 1;
        return {
          id: pick.id, name: pick.name, weapon: pick.w || 'main', phase: is2 ? 2 : 1, riposte: true,
          hits: pick.hits.map(function (h) {
            return { dir: h.dir, heavy: !!h.heavy, windup: Math.round(h.windup * scale), fake: 0, feint: false, gap: h.gap || 150, damage: h.damage || enemy.damage, riposte: true };
          })
        };
      }
    }
    return null;
  };
  /* ---------- v9: 제4장 고유 기믹 — 4연타 맹공(연속 쳐내기 리듬) ----------
     4타 구성 패턴(rush:true 또는 hits.length >= 4)은 '맹공'이다.
     · 1~3타를 쳐내도 적이 경직되지 않고 흐름을 이어 간다 — 네 타를 연달아 쳐내는 리듬이 승부.
     · 4타를 모두 쳐내면 '4연타 맹공 돌파!' — 기 +CLEAR_QI 보너스와 함께 경직. (v13.2: 균형 보너스는 없다 — 균형은 횟수제)
     · 한 타라도 놓치면(맞음·막기·회피·빗나간 쳐내기·가드 붕괴·파강 실패) 맹공이 끊긴다.
     모두 순수 헬퍼 — combat.js 런타임과 테스트가 공유. */
  BK.RUSH = {
    MIN_HITS: 4,
    LABEL: '4연타 맹공',
    CLEAR_POPUP: '4연타 맹공 돌파!',
    BREAK_POPUP: '맹공이 끊겼다!',
    CLEAR_QI: 10,
    CLEAR_POSTURE: 0,
    CLEAR_STAGGER_EXTRA: 0
  };
  BK.isRushPattern = function (p) {
    if (!p || !p.hits) return false;
    if (p.rush === true) return true;
    if (p.rush === false) return false;
    return p.hits.length >= BK.RUSH.MIN_HITS;
  };
  BK.rushInfo = function (hit) {
    if (!hit || !hit.rush) return null;
    var total = Math.max(0, hit.total || 0), idx = Math.max(0, hit.idx || 0);
    return { on: true, idx: idx, hit: idx + 1, total: total, remain: Math.max(0, total - idx - 1), last: (idx + 1) >= total };
  };
  BK.rushClearBonus = function () { return { qi: BK.RUSH.CLEAR_QI, posture: BK.RUSH.CLEAR_POSTURE }; };

  /* ---------- v10: 제5장 고유 기믹 — 가드 파괴 강타(crush) ----------
     hits[].crush = true (heavy 동반)인 공격은 일반 '붉은 강타'와 달리 막기 홀드로 버틸 수 없다.
     · 막기(block): 가드 잔량과 무관하게 가드 붕괴(guardbreak) + 기(氣) GUARD_QI_LOSS 손실 + 긴 플레이어 경직
     · 간발 회피(timed dodge): 큰 반격 창(DODGE_COUNTER_MS) + 적 균형 1회분(일반 적 −34)
     · 파강(破剛, 붉은 강타와 같은 타이밍): 균형 1회분(쳐내기와 같다) · 기 PAKANG_QI · 경직 PAKANG_STAGGER_MS
     · 쳐내기(parry): 붉은 강타와 같이 불가.  모두 순수 헬퍼 — combat.js 런타임과 테스트가 공유. */
  BK.CRUSH = {
    LABEL: '가드 파괴 강타',
    CHIP: '가드 파괴 강타 — 회피·파강',
    GUARD_QI_LOSS: 25,
    GUARD_DAMAGE_MULT: 0.8,
    PLAYER_STUN_MS: 1100,
    DODGE_QI: 16,
    DODGE_COUNTER_MS: 1550,
    DODGE_POSTURE: 0,
    PAKANG_POSTURE: 0,
    PAKANG_QI: 35,
    PAKANG_STAGGER_MS: 2600,
    PAKANG_HITSTOP_MS: 120,
    GUARD_BREAK_POPUP: '가드 붕괴!'
  };
  BK.isCrushHit = function (hit) { return !!(hit && hit.crush); };
  BK.patternHasCrush = function (p) { return !!(p && p.hits && p.hits.some(function (h) { return !!h.crush; })); };

  /* ---------- v6: 엇박자 페이크 타이밍 도우미 (순수 함수 — combat.js 런타임과 테스트가 공유) ----------
     hit = { t0, windup, fake } (fake 0이면 일반 공격)
     · feintAt  = t0 + windup            → 예고 바가 0.82(남은 18%)에 막히며 '멈칫' 시작
     · holdEnd  = feintAt + fake - tail → tail(기본 fake의 40%) 동안은 바가 다시 빨리 줄어들며 실제 타격
     · strikeAt = t0 + windup + fake    → 실제 충돌 시각 (resolveAt = strikeAt + grace) */
  BK.FEINT = { HOLD_PROGRESS: 0.82, TAIL_RATIO: 0.40 };
  BK.feintTail = function (hit) {
    var f = Math.max(0, (hit && hit.fake) || 0);
    if (!f) return 0;
    return Math.max(1, Math.round(f * BK.FEINT.TAIL_RATIO));
  };
  BK.hitFeintAt = function (hit) { return hit.t0 + Math.max(0, hit.windup || 0); };
  BK.hitStrikeAt = function (hit) { return hit.t0 + Math.max(0, hit.windup || 0) + Math.max(0, (hit && hit.fake) || 0); };
  BK.telegraphProgress = function (hit, now) {
    var w = Math.max(1, hit.windup || 0), f = Math.max(0, hit.fake || 0);
    var dt = now - hit.t0;
    if (!f) return Math.max(0, Math.min(1, dt / w));
    var feintAt = hit.t0 + w;
    var tail = BK.feintTail(hit);
    var holdEnd = feintAt + f - tail;
    if (now <= feintAt) return BK.FEINT.HOLD_PROGRESS * Math.max(0, Math.min(1, dt / w));
    if (now <= holdEnd) return BK.FEINT.HOLD_PROGRESS;
    return Math.min(1, BK.FEINT.HOLD_PROGRESS + (1 - BK.FEINT.HOLD_PROGRESS) * (now - holdEnd) / tail);
  };
  BK.inFeintHold = function (hit, now) {
    var f = Math.max(0, (hit && hit.fake) || 0);
    if (!f) return false;
    var feintAt = hit.t0 + Math.max(0, hit.windup || 0);
    var holdEnd = feintAt + f - BK.feintTail(hit);
    return now >= feintAt && now <= holdEnd;
  };

  /* ---------- 방어 판정 ---------- */
  /* attack: {dir, heavy, damage, crush} / input: {kind:'parry'|'dodge'|'block'|'pakang'|'none', dir, timed}
     v3: 쳐내기 성공 시 연쇄(parryChain) +1 → 기 충전·경직 보너스. 피격(맞음·빗나간 쳐내기·가드 붕괴) 시 연쇄 초기화.
     간발 회피(input.timed)는 반격 창(counter)을 연다.
     v11.4: 호신(護身) 가드 대신 기 지불 · 회생(回生) 위기 회복 · 역강(逆剛) 강타 보강 · 방진(防陣) 막기 기/가드 · 잔영(殘影) 간발 2배 · 유운보(雲) 강타 회피 경직·기 */
  function hoseonReady(st, mods) {
    return !!(mods && mods.guardShieldCost > 0 && st && (st.guardShieldUsed || 0) < (mods.guardShieldUses || 1) && (st.qi || 0) >= mods.guardShieldCost);
  }
  function resolveIncomingCore(attack, input, st, mods, enemyStaggerMs, enemy) {
    var kind = (input && input.kind) || 'none';
    var dmg = attack.damage;
    var dr = (mods && mods.dmgReduce) || 0;          // 정심(靜心): 받는 피해 감소
    var dqb = (mods && mods.dodgeQiBonus) || 0;      // 잔영(殘影): 회피 기 추가(간발 회피면 2배)
    var cms = BK.counterMsOf(mods);                  // 유수(流水): 반격 창 연장
    var blockQi = (mods && mods.blockQiBonus) || 0;  // 방진(防陣): 막기 기 보너스
    var blockCut = (mods && mods.blockGuardCut) || 0;// 방진(防陣): 막기 가드 소모 감소
    var crushQi = (mods && mods.crushCounterQi) || 0;        // 역강(逆剛): 가드 파괴 강타 보강 기
    var out = { outcome: 'hit', damage: 0, guardLoss: 0, qiGain: 0, qiLoss: 0, staggerMs: 0, playerStunMs: 0, hitstop: 0, text: '',
      chain: st.parryChain || 0, chainMult: 1, chainStaggerMs: 0, counter: false, counterMs: 0, postureGain: 0, markGain: 0,
      /* v10: 가드 파괴 강타 여부 */
      crush: !!attack.crush,
      /* v5: 발동한 비기(秘技) id · 발도 일격 준비 여부 · v11.4: 호신 발동 여부 */
      syn: null, badotReady: false, guardShield: false, heal: 0 };
    st.badotFirst = false;   // v5: (옛 필드 호환) 이제 쓰지 않는다
    var synDodgeQi = (mods && mods.synTimedDodgeQi) || 0;   // v13.2 무영보법: 간발 회피 기 +12
    var parryStaggerExtra = (mods && mods.parryStaggerMs) || 0;        // 쌍수도: 쳐내기 경직 +0.35초
    var synChainQi = (mods && mods.synChainQiFlat) || 0;               // 천뢰연환: 연쇄 ×3+ 기 +10
    var synChainMin = (BK.SYNERGY_BY_ID.cheonroe.eff.chainMin) || 3;
    var qiMult = (mods && mods.qiMult) || 1;
    var pUnit = BK.postureUnit(enemy);        // v13.2: 쳐내기·파강 1회가 깎는 균형 (일반 50 · 소스 25/20)
    var dodgeUnit = BK.postureDodgeUnit(enemy);   // 간발 회피 1회가 깎는 균형 (일반 34 · 보스는 1회분)

    if (attack.heavy) {
      /* v10: 가드 파괴 강타(crush) — 막기 홀드로 버티면 가드가 통째로 부서지고 기까지 빠진다.
         간발 회피 = 큰 반격 창 + 균형 1회분 · 파강 = 균형 1회분 · 쳐내기는 붉은 강타처럼 불가. */
      var cr = !!attack.crush;
      /* v4 파강(破剛): 붉은 강타에 홀드를 풀어 정면 역카운터 */
      if (kind === 'pakang') {
        if (input.pakang) {
          out.outcome = 'pakang'; out.crush = cr;
          /* v11.4 역강(逆剛): 가드 파괴 강타를 파강으로 받아내면 기 추가 · v14 쌍수도 비급 파강 역살: 파강 기 + 경직 연장 */
          out.qiGain = (cr ? BK.CRUSH.PAKANG_QI : BK.PAKANG.QI) + (cr ? crushQi : 0) + ((mods && mods.ssPagangQi) || 0);
          out.postureGain = pUnit;
          out.staggerMs = (cr ? BK.CRUSH.PAKANG_STAGGER_MS : BK.PAKANG.STAGGER_MS) + ((mods && mods.ssPagangStaggerMs) || 0);
          out.hitstop = cr ? BK.CRUSH.PAKANG_HITSTOP_MS : BK.PAKANG.HITSTOP_MS;
          out.text = '파강(破剛)!';
          return out;
        }
        st.parryChain = 0; out.chain = 0; st.badotFirst = false;
        out.outcome = 'pakangfail'; out.damage = Math.round(dmg * (1 - dr)); out.text = '파강 실패!';
        return out;
      }
      if (kind === 'dodge') {
        var th = !!input.timed;
        out.outcome = 'dodge'; out.crush = cr;
        /* v11.4 잔영 2배(간발) · 유운보 강타 회피 기 · 역강(강타 간발 회피 기) */
        var baseHq = cr ? BK.CRUSH.DODGE_QI : BK.DODGE_QI;
        var dqH = dqb * (th ? 2 : 1);
        var yuQi = (mods.dodgeStagger > 0) ? ((mods.heavyDodgeQi) || 0) : 0;
        var ykQi = (cr && th) ? crushQi : 0;
        out.qiGain = Math.round((baseHq + dqH + yuQi + ykQi) * qiMult);
        if (th) out.qiGain += synDodgeQi;
        out.staggerMs = mods.dodgeStagger || 0;
        out.counter = th; out.counterMs = th ? (cr ? Math.max(cms, BK.CRUSH.DODGE_COUNTER_MS) : cms) : 0;
        out.postureGain = th ? dodgeUnit : 0;
        if (th && synDodgeQi) out.syn = 'muyeong';
        out.text = th ? (cr ? '간발 회피 — 큰 반격 창!' : '간발 회피!') : (out.staggerMs ? '유운보!' : '회피!');
        return out;
      }
      if (kind === 'block') {
        /* v10: 가드 파괴 강타는 가드 잔량과 무관하게 가드 붕괴 + 기 손실 + 긴 플레이어 경직 (호신으로도 못 막는다) */
        if (cr) {
          st.parryChain = 0; out.chain = 0; st.badotFirst = false;
          out.outcome = 'guardbreak'; out.guardLoss = st.guard;
          out.damage = Math.round(dmg * BK.CRUSH.GUARD_DAMAGE_MULT * (1 - dr));
          out.qiLoss = BK.CRUSH.GUARD_QI_LOSS; out.playerStunMs = BK.CRUSH.PLAYER_STUN_MS; out.crush = true; out.text = '가드 붕괴!';
          return out;
        }
        var cutH = Math.min(0.85, (mods.guardReduce || 0) + blockCut);
        var glh = Math.max(1, Math.round(BK.GUARD_COST_HEAVY * (1 - cutH)));
        if (st.guard >= glh) {
          out.outcome = 'block'; out.guardLoss = glh; out.damage = Math.round(dmg * 0.5 * (1 - dr));
          out.qiGain = BK.BLOCK_QI + blockQi; out.text = '막기!';
        } else if (hoseonReady(st, mods)) {
          /* v11.4 호신(護身): 가드가 부족하면 기를 대신 지불하고 막아낸다 (스테이지당 정해진 횟수) */
          st.guardShieldUsed = (st.guardShieldUsed || 0) + 1;
          out.outcome = 'block'; out.guardLoss = st.guard; out.qiLoss = mods.guardShieldCost;
          out.damage = Math.round(dmg * 0.5 * (1 - dr)); out.text = '호신(護身)!'; out.guardShield = true;
        } else {
          st.parryChain = 0; out.chain = 0; st.badotFirst = false;
          out.outcome = 'guardbreak'; out.guardLoss = st.guard; out.damage = Math.round(dmg * 0.8 * (1 - dr));
          out.playerStunMs = BK.PLAYER_STUN_MS; out.text = '가드 붕괴!';
        }
        return out;
      }
      st.parryChain = 0; out.chain = 0; st.badotFirst = false;
      out.outcome = (kind === 'parry') ? 'parryfail' : 'hit';
      out.damage = Math.round(dmg * (1 - dr));
      out.text = (kind === 'parry') ? (cr ? '가드 파괴 강타는 쳐내기 불가!' : '붉은 강타는 쳐내기 불가!') : ('-' + out.damage);
      return out;
    }

    /* 일반 공격 */
    if (kind === 'parry') {
      if (BK.isSwipeMatchingParry(attack.dir, input.dir, input.dx, input.dy)) {
        var chain = (st.parryChain || 0) + 1;
        st.parryChain = chain;
        var cm = BK.parryChainMult(chain) + (chain >= 2 ? ((mods && mods.chainQiBonus) || 0) : 0); // 연쇄(連鎖)
        var sb = BK.parryChainStaggerBonus(chain);
        out.outcome = 'parry';
        out.chain = chain; out.chainMult = cm; out.chainStaggerMs = sb;
        /* v13.1: 제독검 쳐내기 기 +5 · 반향·제독검 기 획득 배수 */
        out.qiGain = Math.round(BK.PARRY_QI * cm * qiMult) + ((mods && mods.parryQiFlat) || 0);
        /* v5 비기 천뢰연환: 쳐내기 연쇄 ×3+에서 기 +10 추가 */
        if (synChainQi && chain >= synChainMin) { out.qiGain += synChainQi; out.syn = 'cheonroe'; }
        /* v11.4 예리한 발도(刃): 연쇄 ×3+ 에서 쳐내기 경직 추가 */
        var exStagger = (chain >= 3 ? ((mods.parryStaggerChain3 || 0) * 1000) : 0);
        out.staggerMs = Math.round((enemyStaggerMs || 1600) + ((mods.parryStagger || 0) * 1000) + sb + parryStaggerExtra + exStagger);
        out.hitstop = BK.HITSTOP_MS;
        out.postureGain = pUnit;                        /* v13.2 순수 균형 게이지: 쳐내기 1회 = 1회분 (일반 −50 · 보스 −25/−20) */
        out.text = chain >= 2 ? ('완벽 쳐내기! ×' + chain) : '완벽 쳐내기!';
        return out;
      }
      st.parryChain = 0; out.chain = 0; st.badotFirst = false;
      out.outcome = 'parryfail'; out.damage = Math.round(dmg * (1 - dr)); out.text = '빗나간 쳐내기';
      return out;
    }
    if (kind === 'dodge') {
      var tn = !!input.timed;
      out.outcome = 'dodge';
      out.qiGain = Math.round((BK.DODGE_QI + dqb * (tn ? 2 : 1)) * qiMult);
      if (tn) out.qiGain += synDodgeQi;
      /* v11.4 유운보(雲): 경직은 강타(붉은 강타·가드 파괴 강타) 회피에만 */
      out.staggerMs = 0;
      out.counter = tn; out.counterMs = tn ? cms : 0;
      out.postureGain = tn ? dodgeUnit : 0;
      if (tn && synDodgeQi) out.syn = 'muyeong';
      out.text = tn ? '간발 회피!' : '회피!';
      return out;
    }
    if (kind === 'block') {
      var cutN = Math.min(0.85, (mods.guardReduce || 0) + blockCut);
      var gln = Math.max(1, Math.round(BK.GUARD_COST_NORMAL * (1 - cutN)));
      if (st.guard >= gln) {
        out.outcome = 'block'; out.guardLoss = gln; out.damage = Math.round(dmg * 0.3 * (1 - dr));
        out.qiGain = BK.BLOCK_QI + blockQi; out.text = '막기!';
      } else if (hoseonReady(st, mods)) {
        st.guardShieldUsed = (st.guardShieldUsed || 0) + 1;
        out.outcome = 'block'; out.guardLoss = st.guard; out.qiLoss = mods.guardShieldCost;
        out.damage = Math.round(dmg * 0.3 * (1 - dr)); out.text = '호신(護身)!'; out.guardShield = true;
      } else {
        st.parryChain = 0; out.chain = 0; st.badotFirst = false;
        out.outcome = 'guardbreak'; out.guardLoss = st.guard; out.damage = Math.round(dmg * 0.8 * (1 - dr));
        out.playerStunMs = BK.PLAYER_STUN_MS; out.text = '가드 붕괴!';
      }
      return out;
    }
    st.parryChain = 0; out.chain = 0; st.badotFirst = false;
    out.outcome = 'hit'; out.damage = Math.round(dmg * (1 - dr)); out.text = '-' + out.damage;
    return out;
  }
  BK.resolveIncoming = function (attack, input, st, mods, enemyStaggerMs, enemy) {
    var out = resolveIncomingCore(attack, input, st, mods, enemyStaggerMs, enemy);
    /* v11.4 회생(回生): 받은 피해로 체력이 25% 이하가 되면 스테이지당 1회 체력·기 회복 */
    if (mods && mods.lastStandHeal > 0 && st && !st.lastStandUsed && (out.damage || 0) > 0 && st.hp > 0 &&
        (st.hp - out.damage) <= st.maxHp * (mods.lastStandAt || 0.25)) {
      st.lastStandUsed = true;
      out.lastStandHeal = mods.lastStandHeal;
      out.lastStandQi = mods.lastStandQi || 0;
      out.heal = (out.heal || 0) + mods.lastStandHeal;
      out.qiGain = (out.qiGain || 0) + out.lastStandQi;
      out.text = (out.text ? out.text + ' ' : '') + '회생(回生)!';
    }
    return out;
  };
  BK.applyDefense = function (st, res) {
    if (res.damage) { st.hp = Math.max(0, st.hp - res.damage); if (st.stats) st.stats.hitsTaken = (st.stats.hitsTaken || 0) + res.damage; }
    /* v11.4 회생(回生): 피해를 받은 뒤 체력 회복 */
    if (res.heal) st.hp = Math.min(st.maxHp == null ? 100 : st.maxHp, st.hp + res.heal);
    if (res.guardLoss) st.guard = Math.max(0, st.guard - res.guardLoss);
    if (res.qiGain) st.qi = Math.min(100, st.qi + res.qiGain);
    /* v10: 가드 파괴 강타 — 막기로 버티면 기(氣)까지 빠진다 · v11.4 호신(護身) — 기를 대신 지불 */
    if (res.qiLoss) st.qi = Math.max(0, st.qi - res.qiLoss);
    return st;
  };
  BK.regenGuard = function (st, dtMs, mods) {
    var gmax = mods ? mods.guardMax : BK.GUARD_BASE;
    st.guard = Math.min(gmax, st.guard + BK.GUARD_REGEN * dtMs / 1000);
    return st.guard;
  };

  /* ---------- 경직 콤보 / 일섬 / 약탕 ---------- */
  BK.comboMult = function (comboIndex, mods) {
    var m = 1 + BK.SLASH_COMBO_STEP * comboIndex + (mods ? mods.comboBonus : 0);
    /* v5: 쌍단도는 연격 배율 상한 +0.3 (×2.0 → ×2.3) */
    return Math.min(BK.SLASH_COMBO_MAX + (mods ? mods.comboBonus : 0) + (mods ? (mods.comboCapBonus || 0) : 0), Math.round(m * 100) / 100);
  };
  /* v11.4·v13.2 slashEnemy — 특성 연동:
     강발(첫 베기·기) · 단격(반격 치명타) · 연환 일섬(일섬 뒤 치명타 연격) · 쌍격(매 4번째 추가 타격 + 비기 일도양단)
     · 파갑(베기 3회마다 추가 피해) · 혈인(마일스톤 돌파 체력 회복) · 파죽(보스·강적 배수 + 비기 파산혈검) · 검기(기 100% 베기)
     · 강기(체력 절반 이하 베기) · 비기 천뢰/흑선 · v13.2 무장 반격 단타 배율(counterMult) · 일반 부하는 처형으로만 쓰러진다 */
  BK.slashEnemy = function (enemy, st, mods, opts) {
    var o = opts || {};
    if (!enemy || enemy.hp <= 0) return { ok: false, dmg: 0, baseDmg: 0, bonusDmg: 0, qiGain: 0, mult: 0, crit: false, critMult: 1, combo: st.combo || 0, milestone: 0, killed: false, weapon: (mods && mods.weapon) || 'hwando', weaponUnique: null, weaponQi: 0, badot: false, syn: null, synExtra: 0, echo: false, quadDmg: 0, milestoneHeal: 0, geomgi: false, lowHp: false, pagapDmg: 0 };
    var weapon = BK.bladeById((mods && mods.weapon) || BK.bladeOf(st).id);
    var idx = st.combo || 0;
    var qiBefore = st.qi || 0;
    var mult = BK.comboMult(idx, mods);
    /* v11.4 연환 일섬(連): 일섬·파진 뒤 남은 연격 수만큼 첫 베기들이 치명타 */
    var echo = !o.crit && (st.echoSlashes || 0) > 0;
    var critMult = o.crit ? BK.counterCritOf(mods) : (echo ? ((mods && mods.hissatsuEchoMult) || 1.5) : 1);
    var firstMult = idx === 0 ? ((mods && mods.firstSlashMult) || 1) : 1;  // 강발(剛拔): 첫 베기 피해
    /* v11.4 강기(剛氣): 체력 절반 이하일 때 베기 +15% */
    var lowHp = !!(mods && mods.lowHpSlashMult > 1 && st.maxHp > 0 && st.hp * 2 <= st.maxHp);
    var lowMult = lowHp ? mods.lowHpSlashMult : 1;
    /* v13.2 경질 창 반격 단타 배율 — 환도·제독검·고려 무장 ×1.0 · 쌍수도 ×2.0 · 쌍검 ×0.55 */
    var weaponMult = (mods && mods.counterMult) || 1, weaponUnique = null;
    var weaponSlashMult = ((mods && mods.weaponSlashMult) || 1) * ((mods && mods.grSlashMult) || 1);   // v13.1 고려 무장: 베기 +10% · v14 고려 무장 비급 만능: 베기 +
    /* v14.0 무장 전용 비급 — 환도: 경직 창 첫 베기(절도 발도) · 두 번째 베기(정타 반격) */
    var winMult = 1, winQi = 0;
    if (mods && idx === 0 && mods.hwBaldoMult > 1) { winMult = mods.hwBaldoMult; winQi = mods.hwBaldoQi || 0; }
    else if (mods && idx === 1 && mods.hwJeongtaMult > 1) { winMult = mods.hwJeongtaMult; winQi = mods.hwJeongtaQi || 0; }
    var baseDmg = Math.max(1, Math.round(BK.BASE_SLASH * mult * critMult * firstMult * weaponMult * lowMult * weaponSlashMult * winMult));
    st.combo = idx + 1;
    if (echo) st.echoSlashes = Math.max(0, (st.echoSlashes || 0) - 1);
    var ms = BK.COMBO_MILESTONE[st.combo] || null;
    var bonusDmg = ms ? Math.round(ms.dmg) : 0;
    var syn = null;
    /* v5 비기 파산혈검: 보스·강적 상대 연격 마일스톤 피해 +80% */
    if (ms && mods && mods.synMilestoneStrongMult > 1 && BK.isStrongEnemy(enemy)) {
      bonusDmg = Math.round(bonusDmg * mods.synMilestoneStrongMult); syn = 'pasan';
    }
    /* v13.1: 기 충전량 배수(반향 × 제독검 +60%) — 마일스톤·첫 베기 기에 적용 */
    var weaponQi = 0;
    /* v11.4 강발(剛拔): 첫 베기 기 보너스 */
    var firstQi = (idx === 0 && mods && mods.firstSlashQi) ? mods.firstSlashQi : 0;
    var qiGain = Math.round(((ms ? ms.qi : 0) + firstQi) * ((mods && mods.qiMult) || 1)) + weaponQi + winQi;
    /* v14.0 제독검 비급 축기: 베기마다 기 +2/3/5 */
    if (mods && idx != null && mods.jdChukgiQi > 0) qiGain += mods.jdChukgiQi;
    if (qiGain) st.qi = Math.min(100, (st.qi || 0) + qiGain);
    var dmg = baseDmg + bonusDmg;
    /* v11.4 쌍격(雙擊): 매 4번째 베기 추가 타격 (+ 비기 일도양단: 피해 ×1.5 · 기 +4) */
    var quadDmg = 0;
    if (mods && mods.quadBonus > 0 && st.combo % 4 === 0) {
      quadDmg = Math.round(dmg * mods.quadBonus * (mods.synQuadMult || 1));
      dmg += quadDmg;
      if (mods.synQuadMult > 1) syn = syn || 'yidan';
      if (mods.synQuadQi) { qiGain += mods.synQuadQi; st.qi = Math.min(100, (st.qi || 0) + mods.synQuadQi); }
    }
    /* v13.2 파갑(破甲): 베기 3회마다 추가 피해 */
    var pagapDmg = 0;
    if (mods && mods.pagapDmgMult > 0 && st.combo % 3 === 0) {
      pagapDmg = Math.round(dmg * mods.pagapDmgMult);
      dmg += pagapDmg;
    }
    if (BK.isStrongEnemy(enemy)) dmg = Math.round(dmg * ((mods && mods.strongMult) || 1));   // 파죽(破竹)
    /* v11.4 검기(劍氣): 기(氣)가 100%일 때 베기 피해 증가 (베기 전 기 기준) */
    var geomgi = !!(mods && mods.geomgiMult > 1 && qiBefore >= 100);
    if (geomgi) dmg = Math.round(dmg * mods.geomgiMult);
    /* v14.0 쌍검 비급 백렬(百裂): 연타 스택(연격 수 · 최대 상한) 1당 추가 피해 */
    var sgStackDmg = 0, sgStack = 0;
    if (mods && mods.sgStackPer > 0 && mods.sgStackCap > 0) {
      sgStack = Math.min(mods.sgStackCap, st.combo);
      if (sgStack > 0) { sgStackDmg = Math.round(dmg * mods.sgStackPer * sgStack); dmg += sgStackDmg; }
    }
    /* v5 비기 흑선일섬: 반격 창 첫 베기 치명타 발동 */
    if (o.crit && mods && mods.synCounterCritBonus > 0) syn = syn || 'blackline';
    /* v11.4 혈인(血刃): 연격 마일스톤(×3·×5·×7) 돌파 시 체력 회복 */
    var milestoneHeal = 0;
    if (ms && mods && mods.milestoneHeal > 0 && st.hp != null && st.maxHp != null && st.hp < st.maxHp) {
      milestoneHeal = Math.min(st.maxHp - st.hp, mods.milestoneHeal);
      st.hp += milestoneHeal;
    }
    /* v13.2: 베기는 균형을 깎지 않는다 — 균형은 쳐내기·파강·간발 회피의 횟수제(순수 게이지) */
    var postureGain = 0;
    var postureFullNow = BK.postureFull(enemy);
    enemy.hp = Math.max(0, enemy.hp - dmg);
    /* v13.2: 일반 부하는 처형 일섬으로만 쓰러진다 — 반격 베기·일섬·파진으로는 체력 1에서 버틴다 (보스는 그대로 피해) */
    if (!enemy.boss) { var nhf = BK.normalHpFloor(enemy); if (enemy.hp < nhf) enemy.hp = nhf; }   /* v13.2: 일반 부하는 체력 20%에서 버틴다 — 처형 일섬으로만 */
    /* v12.5 화력 리포트: 이 베기의 피해 중 비기(秘技) 보정으로 더해진 몫 — 같은 산식에서 비기만 뺀 값을 나란히 계산해 차이를 쓴다
       (흑선일섬 = 반격 치명타 +0.35 · 파산혈검 = 마일스톤 ×2.5 · 일도양단 = 4번째 타격 ×1.5) */
    var synExtra = 0;
    var isStrong = BK.isStrongEnemy(enemy);
    var hasQuadNow = !!(mods && mods.quadBonus > 0 && st.combo % 4 === 0);
    var hasPagapNow = !!(mods && mods.pagapDmgMult > 0 && st.combo % 3 === 0);
    var synPossible = !!mods && ((o.crit && mods.synCounterCritBonus > 0) || (ms && isStrong && mods.synMilestoneStrongMult > 1) || (hasQuadNow && mods.synQuadMult > 1));
    if (synPossible) {
      var critMultNS = o.crit ? (BK.COUNTER_CRIT + ((mods && mods.counterCritBonus) || 0)) : critMult;
      var baseNS = Math.max(1, Math.round(BK.BASE_SLASH * mult * critMultNS * firstMult * weaponMult * lowMult * weaponSlashMult * winMult));
      var bonusNS = ms ? Math.round(ms.dmg) : 0;
      var dmgNS = baseNS + bonusNS;
      if (hasQuadNow) dmgNS += Math.round(dmgNS * mods.quadBonus);
      if (hasPagapNow) dmgNS += Math.round(dmgNS * mods.pagapDmgMult);
      if (isStrong) dmgNS = Math.round(dmgNS * ((mods && mods.strongMult) || 1));
      if (geomgi) dmgNS = Math.round(dmgNS * mods.geomgiMult);
      if (sgStackDmg) dmgNS += Math.round(dmgNS * mods.sgStackPer * sgStack);   /* v14.0 백렬 스택 몫은 비기(秘技)가 아니다 */
      synExtra = Math.max(0, dmg - dmgNS);
    }
    if (st.stats) {
      st.stats.slashes = (st.stats.slashes || 0) + 1;
      st.stats.bestCombo = Math.max(st.stats.bestCombo || 0, st.combo);
      if (syn) st.stats.synergies = (st.stats.synergies || 0) + 1;
    }
    return { ok: true, dmg: dmg, baseDmg: baseDmg, bonusDmg: bonusDmg, qiGain: qiGain, mult: mult, crit: !!o.crit, critMult: critMult, combo: st.combo, milestone: ms ? st.combo : 0, killed: enemy.hp <= 0, postureGain: postureGain, postureFull: postureFullNow,
      weapon: weapon.id, weaponUnique: weaponUnique, weaponQi: weaponQi, badot: false, syn: syn, synExtra: synExtra,
      echo: echo, echoLeft: st.echoSlashes || 0, quadDmg: quadDmg, pagapDmg: pagapDmg, sgStackDmg: sgStackDmg, sgStack: sgStack, winMult: winMult, winQi: winQi, milestoneHeal: milestoneHeal, geomgi: geomgi, lowHp: lowHp };
  };
  BK.endStagger = function (st) { st.combo = 0; return st; };
  BK.canHissatsu = function (st) { return st.qi >= 100 && st.hp > 0; };
  /* v11.4·v13.2 일섬·파진 — 연환 일섬(連)이 다음 연격 치명타를 예약. 일반 부하는 체력 1에서 버틴다(처형 일섬으로만 마무리) */
  BK.hissatsu = function (enemy, st, mods, opts) {
    if (st.qi < 100) return { ok: false, dmg: 0, baseDmg: 0, markBonus: 0, marks: 0, markMult: 1, killed: false, staggerMs: 0, pierce: false, echoCount: 0 };
    st.qi = 0;
    var baseDmg = Math.round(BK.HISSATSU_BASE * ((mods && mods.hissatsuMult) || 1));
    if (BK.isStrongEnemy(enemy)) baseDmg = Math.round(baseDmg * ((mods && mods.strongMult) || 1));   // 파죽(破竹)
    /* v7: 등패를 든 적에게 일섬·파진 → 등패를 뚫고 +20% (SHIELD.HISSATSU_PIERCE_MULT) */
    var pierce = !!(opts && opts.pierce);
    if (pierce) baseDmg = Math.round(baseDmg * BK.SHIELD.HISSATSU_PIERCE_MULT);
    var dmg = baseDmg;
    /* v11.4 연환 일섬(連): 일섬·파진 뒤 첫 연격들을 치명타로 예약 */
    var echoCount = (mods && mods.hissatsuEchoCount) || 0;
    st.echoSlashes = echoCount;
    enemy.hp = Math.max(0, enemy.hp - dmg);
    if (!enemy.boss) { var nhf2 = BK.normalHpFloor(enemy); if (enemy.hp < nhf2) enemy.hp = nhf2; }   /* v13.2: 일반 부하는 체력 20%에서 버틴다 — 처형 일섬으로만 */
    if (st.stats) st.stats.hissatsu = (st.stats.hissatsu || 0) + 1;
    /* v14.0 제독검 비급 축기: 일섬·파진 뒤 기 +10/15/20% 환급 · 파진일섬: 경직 +0.4/0.6/0.9초 */
    var qiRefund = 0;
    if (mods && mods.jdChukgiRefund > 0) { qiRefund = Math.min(100 - (st.qi || 0), Math.round(mods.jdChukgiRefund)); if (qiRefund > 0) st.qi = Math.min(100, (st.qi || 0) + qiRefund); }
    var staggerMs = BK.HISSATSU_STAGGER + ((mods && mods.jdIlseomStaggerMs) || 0);
    return { ok: true, dmg: dmg, baseDmg: baseDmg, markBonus: 0, marks: 0, markMult: 1, staggerMs: staggerMs, killed: enemy.hp <= 0, pierce: pierce, echoCount: echoCount, qiRefund: qiRefund };
  };
  BK.useYangtang = function (st, mods) {
    if (st.yangtang <= 0) return { ok: false, reason: 'empty', heal: 0 };
    if (st.hp >= st.maxHp) return { ok: false, reason: 'full', heal: 0 };
    st.yangtang -= 1;
    var heal = Math.round(BK.YANGTANG_BASE * mods.yangtangMult);
    var before = st.hp;
    st.hp = Math.min(st.maxHp, st.hp + heal);
    return { ok: true, reason: '', heal: st.hp - before };
  };

  /* ---------- 특성 선택 · 스테이지 진행 ---------- */
  BK.availablePerks = function (run) {
    /* v14.0: 무장 전용 비급은 현재 장착 무장(run.weapon)의 것만 후보 풀에 들어간다 */
    var wid = BK.canonWeaponId(run && run.weapon) || 'hwando';
    return BK.PERKS.filter(function (p) {
      if ((run && run.perks && run.perks[p.id] || 0) >= 3) return false;
      if (p.weapon && p.weapon !== wid) return false;
      return true;
    }).map(function (p) { return p.id; });
  };
  /* v3.1: 진짜 균등 랜덤 — Fisher-Yates 셔플 + 직전 3장(lastOfferIds) 회피(풀 충분할 때) + 같은 분류 3장 독점 완화
     v14.0: 무장 전용 비급 가중 등장(가중치 BK.WEAPON_PERK_WEIGHT=3) + 첫 등장 보장 — 현재 무장 전용 비급을 아직 하나도 안 익혔고
             직전 3택에도 없었다면 3택 중 한 자리를 현재 무장 전용 비급으로 채운다 → 장을 시작하면 최소 1회는 반드시 체감 */
  BK.rollPerks = function (run, rng, opts) {
    var r = rng || Math.random;
    var o = opts || {};
    var pool = BK.availablePerks(run);
    var lastIds = (o.lastOfferIds || []);
    var last = lastIds.filter(function (id) { return pool.indexOf(id) >= 0; });
    if (last.length) {
      var reduced = pool.filter(function (id) { return last.indexOf(id) < 0; });
      if (reduced.length >= 3) pool = reduced;      // 직전 3장과 겹침 회피 (풀 부족 시 fallback)
    }
    var wid = BK.canonWeaponId(run && run.weapon) || 'hwando';
    var excl = BK.weaponPerksOf(wid).filter(function (id) { return pool.indexOf(id) >= 0; });
    /* 가중 셔플(비복원) — 무장 전용 비급은 가중치 3배 */
    var bag = [];
    pool.forEach(function (id) {
      var wgt = BK.isWeaponPerk(id) ? BK.WEAPON_PERK_WEIGHT : 1;
      for (var k = 0; k < wgt; k++) bag.push(id);
    });
    var out = [];
    var guard = 0;
    while (out.length < 3 && bag.length && guard < 400) {
      guard++;
      var j = Math.min(bag.length - 1, Math.floor(r() * bag.length));
      var pick = bag[j];
      for (var q = bag.length - 1; q >= 0; q--) { if (bag[q] === pick) bag.splice(q, 1); }
      if (out.indexOf(pick) < 0) out.push(pick);
    }
    if (out.length === 3 && pool.length > 3) {
      var c0 = BK.PERK_BY_ID[out[0]].cat, c1 = BK.PERK_BY_ID[out[1]].cat, c2 = BK.PERK_BY_ID[out[2]].cat;
      if (c0 === c1 && c1 === c2) {
        var others = pool.filter(function (id) { return out.indexOf(id) < 0 && BK.PERK_BY_ID[id].cat !== c0; });
        if (others.length) out[2] = others[Math.min(others.length - 1, Math.floor(r() * others.length))];
      }
    }
    /* 첫 등장 보장 — 현재 무장 전용 비급 미보유 + 직전 3택에 없음 → 한 자리 교체 */
    var owned = (run && run.perks) || {};
    var hasOwned = BK.weaponPerksOf(wid).some(function (id) { return (owned[id] || 0) > 0; });
    var hasExcl = out.some(function (id) { return BK.isWeaponPerk(id); });
    var fresh = excl.filter(function (id) { return lastIds.indexOf(id) < 0; });
    if (!hasOwned && !hasExcl && fresh.length && out.length) {
      var slot = -1;
      for (var s = out.length - 1; s >= 0; s--) { if (!BK.isWeaponPerk(out[s])) { slot = s; break; } }
      if (slot >= 0) out[slot] = fresh[Math.min(fresh.length - 1, Math.floor(r() * fresh.length))];
    }
    return out;
  };
  BK.applyPerk = function (run, id) {
    if (!BK.PERK_BY_ID[id]) return { ok: false, tier: 0, prev: 0, upgraded: false };
    var prev = run.perks[id] || 0;
    if (prev >= 3) return { ok: false, tier: prev, prev: prev, upgraded: false };
    var oldGuardMax = (id === 'cheolbyeok' || id === 'gr_cheolgap') ? BK.guardMaxOf(run) : 0;
    run.perks[id] = prev + 1;
    var p = BK.PERK_BY_ID[id];
    /* 즉시 반영되는 특성: 강기(최대 체력+회복) · 회춘(약탕 최대) · 철벽 도포 / v14 철갑(가드 최대/현재 가드) */
    if (id === 'ganggi') {
      var wpB = (BK.bladeOf(run).maxHpBonus || 0);
      var oldMax = BK.PLAYER_MAX_HP + wpB + (prev > 0 ? p.vals[prev - 1] : 0);
      var newMax = BK.PLAYER_MAX_HP + wpB + p.vals[prev];
      run.maxHp = newMax;
      run.hp = Math.min(newMax, (run.hp == null ? oldMax : run.hp) + (newMax - oldMax));
    } else if (id === 'hoechun') {
      var oldY = BK.YANGTANG_MAX + (prev > 0 ? BK.hoechunMaxBonus(prev) : 0);
      var newY = BK.YANGTANG_MAX + BK.hoechunMaxBonus(prev + 1);
      run.yangtangMax = newY;
      run.yangtang = Math.min(newY, (run.yangtang == null ? oldY : run.yangtang) + (newY - oldY));
    } else if (id === 'cheolbyeok' || id === 'gr_cheolgap') {
      var newG = BK.guardMaxOf(run);
      run.guardMax = newG;
      run.guard = Math.min(newG, (run.guard == null ? oldGuardMax : run.guard) + (newG - oldGuardMax));
    }
    return { ok: true, tier: prev + 1, prev: prev, upgraded: prev > 0 };
  };
  BK.startStage = function (run) {
    var mods = BK.mods(run);
    run.maxHp = mods.maxHp;
    if (run.hp > run.maxHp) run.hp = run.maxHp;
    run.yangtangMax = mods.yangtangMax;
    if (run.yangtang > run.yangtangMax) run.yangtang = run.yangtangMax;
    run.guardMax = mods.guardMax;
    /* v3.1: 가드/약탕은 스테이지 사이에 이어진다(보원(補元)의 클리어 가드 충전이 실제로 작동하도록). */
    run.guard = Math.min(run.guard == null ? mods.guardMax : run.guard, mods.guardMax);
    run.combo = 0;
    run.parryChain = 0;
    /* v5: 스테이지마다 (옛 호환 필드) 초기화
       v11.4: 스테이지마다 연환 일섬 예약 · 호신 사용 횟수 · 회생 사용 여부 초기화 */
    run.badotFirst = false;
    run.synMarkShieldUsed = false;
    run.echoSlashes = 0;
    run.guardShieldUsed = 0;
    run.lastStandUsed = false;
    return run;
  };
  BK.finishStage = function (run, mods) {
    var m = mods || BK.mods(run);
    /* v11.4 심호흡(息): 클리어 회복 — 체력이 30% 이하면 2배 */
    var rawHeal = m.stageHeal || 0;
    if (rawHeal > 0 && run.maxHp > 0 && run.hp <= run.maxHp * 0.3) rawHeal *= (m.lowHpHealMult || 1);
    var heal = Math.min(run.maxHp - run.hp, Math.max(0, Math.round(rawHeal)));
    run.hp = Math.min(run.maxHp, run.hp + heal);
    var gBefore = run.guard || 0, qBefore = run.qi || 0, yBefore = run.yangtang || 0;
    run.guard = Math.min(m.guardMax, gBefore + Math.max(0, Math.round(m.stageGuardGain || 0)));   // 보원(補元)
    run.qi = Math.min(100, qBefore + Math.max(0, Math.round(m.stageQiGain || 0)));               // 보원(補元)
    /* v11.4 회춘(回春): 클리어 시 약탕 충전 */
    run.yangtang = Math.min(m.yangtangMax, yBefore + Math.max(0, Math.round(m.stageYangtang || 0)));
    var guardGain = run.guard - gBefore, qiGain = run.qi - qBefore, yangtangGain = run.yangtang - yBefore;
    run.combo = 0;
    run.parryChain = 0;
    run.stage += 1;
    var cleared = run.stage > BK.STAGES_PER_CHAPTER;
    BK.startStage(run);
    return { heal: heal, guardGain: guardGain, qiGain: qiGain, yangtangGain: yangtangGain, nextStage: run.stage, chapterCleared: cleared };
  };

  /* ---------- 기록 ---------- */
  BK.addRecord = function (records, key, n) {
    records[key] = (records[key] || 0) + (n == null ? 1 : n);
    return records[key];
  };
  BK.recordKill = function (records, enemyId) {
    records.kills = records.kills || {};
    records.kills[enemyId] = (records.kills[enemyId] || 0) + 1;
    return records.kills[enemyId];
  };
  BK.mergeStatsToRecords = function (records, run) {
    var s = run.stats || {};
    records.parries = (records.parries || 0) + (s.parries || 0);
    records.dodges = (records.dodges || 0) + (s.dodges || 0);
    records.counters = (records.counters || 0) + (s.counters || 0);
    records.hissatsu = (records.hissatsu || 0) + (s.hissatsu || 0);
    records.slashes = (records.slashes || 0) + (s.slashes || 0);
    records.executions = (records.executions || 0) + (s.executions || 0);
    records.pakangs = (records.pakangs || 0) + (s.pakangs || 0);
    records.markBursts = (records.markBursts || 0) + (s.markBursts || 0);
    records.deflects = (records.deflects || 0) + (s.deflects || 0);
    records.shieldBreaks = (records.shieldBreaks || 0) + (s.shieldBreaks || 0);
    records.rushClears = (records.rushClears || 0) + (s.rushClears || 0);
    records.crushBreaks = (records.crushBreaks || 0) + (s.crushBreaks || 0);
    records.clashes = (records.clashes || 0) + (s.clashes || 0);
    records.bestCombo = Math.max(records.bestCombo || 0, s.bestCombo || 0);
    records.bestChain = Math.max(records.bestChain || 0, s.bestChain || 0);
    // 다음 스테이지 집계를 위해 리셋 (누계는 records에 남는다) — v14.0: 경과 시간(timeMs)은 장 전체 클리어 시간으로 이어 쓴다
    var keepTimeMs = Math.max(0, Math.round((run.stats && run.stats.timeMs) || 0));
    run.stats = { timeMs: keepTimeMs, parries: 0, dodges: 0, blocks: 0, hitsTaken: 0, hissatsu: 0, bestCombo: 0, slashes: 0, bestChain: 0, counters: 0, executions: 0, pakangs: 0, markBursts: 0, synergies: 0, deflects: 0, shieldBreaks: 0, rushClears: 0, crushBreaks: 0, clashes: 0 };
    return records;
  };

  /* ---------- 저장 / 복원 ---------- */
  function num(v, lo, hi, dflt) {
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return Math.min(hi, Math.max(lo, n));
  }
  function int(v, lo, hi, dflt) {
    var n = Math.floor(Number(v));
    if (!isFinite(n)) return dflt;
    return Math.min(hi, Math.max(lo, n));
  }
  BK.sanitizeRun = function (run) {
    if (!run || typeof run !== 'object') return null;
    var r = BK.newRun();
    /* v6: 진행 중인 챕터 — 1·2(플레이 가능)만 허용, 나머지·미지값은 1 */
    /* v12: 범위 밖 챕터 번호(9 등)는 1 로 보정 — 8도(1~8)만 유효 */
    var rawCh = Math.floor(Number(run.chapter));
    var chn = (rawCh >= 1 && rawCh <= BK.CHAPTERS.length) ? rawCh : 1;
    r.chapter = BK.isChapterPlayable(chn) ? chn : 1;
    r.stage = int(run.stage, 1, BK.STAGES_PER_CHAPTER + 1, 1);
    r.perks = {};
    if (run.perks && typeof run.perks === 'object') {
      Object.keys(run.perks).forEach(function (k) {
        if (BK.PERK_BY_ID[k]) {
          var t = int(run.perks[k], 0, 3, 0);
          if (t > 0) r.perks[k] = t;
        }
      });
    }
    r.lastOfferIds = [];
    if (Object.prototype.toString.call(run.lastOfferIds) === '[object Array]') {
      run.lastOfferIds.forEach(function (id) {
        if (BK.PERK_BY_ID[id] && r.lastOfferIds.length < 3 && r.lastOfferIds.indexOf(id) < 0) r.lastOfferIds.push(id);
      });
    }
    /* v13.1: 무장 id 자동 매핑(옛 yedo→ssangsudo · ssangdando→ssanggeom) — 최대 체력 계산 전에 확정 */
    r.weapon = BK.canonWeaponId(run.weapon) || 'hwando';
    r.maxHp = BK.maxHpOf(r);
    r.hp = int(run.hp, 1, r.maxHp, r.maxHp);
    r.qi = int(run.qi, 0, 100, 0);
    r.yangtangMax = BK.yangtangMaxOf(r);
    r.yangtang = int(run.yangtang, 0, r.yangtangMax, r.yangtangMax);
    var mods = BK.mods(r);
    r.guardMax = mods.guardMax;
    r.guard = num(run.guard, 0, mods.guardMax, mods.guardMax);
    r.combo = 0;
    r.parryChain = 0;
    /* v5: 장착 명검 · 스테이지 내 비기 수호 상태 (r.weapon 은 위에서 v13.1 매핑 완료) */
    /* v13.1: 자세 삭제 — 옛 세이브의 stance 필드는 오류 없이 무시 */
    r.badotFirst = false;
    r.synMarkShieldUsed = run.synMarkShieldUsed === true;
    /* v11: 보스 연전 진행 상태 — 보스 id 풀·인덱스·누적 시간·피격 누계 */
    r.rush = null;
    if (run.rush && typeof run.rush === 'object' && Object.prototype.toString.call(run.rush.pool) === '[object Array]') {
      var pool = [];
      run.rush.pool.forEach(function (id) {
        var e = BK.ENEMY_BY_ID[id];
        if (e && e.boss && pool.indexOf(id) < 0 && pool.length < BK.BOSS_RUSH.POOL_MAX) pool.push(id);
      });
      if (pool.length) {
        var idx = int(run.rush.idx, 0, pool.length - 1, 0);
        r.rush = { pool: pool, idx: idx, timeMs: num(run.rush.timeMs, 0, 1e9, 0), hits: int(run.rush.hits, 0, 1e9, 0), trial: run.rush.trial === true };
        r.chapter = BK.enemyChapter(pool[idx]);
        r.stage = BK.STAGES_PER_CHAPTER;
      }
    }
    if (run.stats && typeof run.stats === 'object') {
      Object.keys(r.stats).forEach(function (k) {
        if (typeof run.stats[k] === 'number') r.stats[k] = num(run.stats[k], 0, 1e12, 0);
      });
    }
    /* v12.5: 화력 리포트 누적 보존(이어 하기) — 수치 범위 검증 · 아는 비기 id 만 */
    if (run.fp && typeof run.fp === 'object') {
      var fpx = BK.newFirepower();
      fpx.total = int(run.fp.total, 0, 1e12, 0);
      fpx.slash = int(run.fp.slash, 0, 1e12, 0);
      fpx.hissatsu = int(run.fp.hissatsu, 0, 1e12, 0);
      fpx.exec = int(run.fp.exec, 0, 1e12, 0);
      fpx.syn = int(run.fp.syn, 0, 1e12, 0);
      fpx.clash = int(run.fp.clash, 0, 1e12, 0);
      fpx.maxChain = int(run.fp.maxChain, 0, 1e6, 0);
      fpx.maxCombo = int(run.fp.maxCombo, 0, 1e6, 0);
      fpx.clashWins = int(run.fp.clashWins, 0, 1e6, 0);
      fpx.parries = int(run.fp.parries, 0, 1e6, 0);   /* v14.0 화력 리포트 카드 — 이번 판 쳐내기 수 */
      if (run.fp.synProcs && typeof run.fp.synProcs === 'object') {
        Object.keys(run.fp.synProcs).forEach(function (k) {
          if (BK.SYNERGY_BY_ID[k]) fpx.synProcs[k] = int(run.fp.synProcs[k], 0, 1e6, 0);
        });
      }
      r.fp = fpx;
    }
    return r;
  };
  BK.sanitizeRecords = function (rec) {
    var d = BK.defaultRecords();
    if (!rec || typeof rec !== 'object') return d;
    d.plays = int(rec.plays, 0, 1e9, 0);
    d.deaths = int(rec.deaths, 0, 1e9, 0);
    d.clears = int(rec.clears, 0, 1e9, 0);
    d.parries = int(rec.parries, 0, 1e9, 0);
    d.dodges = int(rec.dodges, 0, 1e9, 0);
    d.counters = int(rec.counters, 0, 1e9, 0);
    d.hissatsu = int(rec.hissatsu, 0, 1e9, 0);
    d.slashes = int(rec.slashes, 0, 1e9, 0);
    d.executions = int(rec.executions, 0, 1e9, 0);
    d.pakangs = int(rec.pakangs, 0, 1e9, 0);
    d.markBursts = int(rec.markBursts, 0, 1e9, 0);
    d.deflects = int(rec.deflects, 0, 1e9, 0);
    d.shieldBreaks = int(rec.shieldBreaks, 0, 1e9, 0);
    d.rushClears = int(rec.rushClears, 0, 1e9, 0);
    d.crushBreaks = int(rec.crushBreaks, 0, 1e9, 0);
    d.clashes = int(rec.clashes, 0, 1e9, 0);
    d.ending = int(rec.ending, 0, 1e9, 0);
    d.bossRush = { bestMs: null, bestNoHit: null, clears: 0, lastMs: null, lastNoHit: false };
    if (rec.bossRush && typeof rec.bossRush === 'object') {
      d.bossRush.bestMs = rec.bossRush.bestMs == null ? null : int(rec.bossRush.bestMs, 0, 1e9, 0);
      d.bossRush.bestNoHit = rec.bossRush.bestNoHit == null ? null : int(rec.bossRush.bestNoHit, 0, 1e9, 0);
      d.bossRush.clears = int(rec.bossRush.clears, 0, 1e9, 0);
      d.bossRush.lastMs = rec.bossRush.lastMs == null ? null : int(rec.bossRush.lastMs, 0, 1e9, 0);
      d.bossRush.lastNoHit = rec.bossRush.lastNoHit === true;
    }
    d.bestCombo = int(rec.bestCombo, 0, 1e9, 0);
    d.bestChain = int(rec.bestChain, 0, 1e9, 0);
    d.kills = {};
    if (rec.kills && typeof rec.kills === 'object') {
      Object.keys(rec.kills).forEach(function (k) {
        if (BK.ENEMY_BY_ID[k]) d.kills[k] = int(rec.kills[k], 0, 1e9, 0);
      });
    }
    d.chapterClear = {};
    if (rec.chapterClear && typeof rec.chapterClear === 'object') {
      Object.keys(rec.chapterClear).forEach(function (k) {
        if (!rec.chapterClear[k]) return;
        var n = Math.floor(Number(k));
        if (n >= 1 && n <= BK.CHAPTERS.length) { d.chapterClear[n] = true; return; }
        /* v6: 챕터 id 키('gyeonggi'·'chungcheong' 등)도 보존 */
        BK.CHAPTERS.forEach(function (ch) { if (ch.id === k) d.chapterClear[k] = true; });
      });
    }
    /* v5: 악인 약점 도감 · 명검 해금 표시 */
    d.codex = {};
    if (rec.codex && typeof rec.codex === 'object') {
      Object.keys(rec.codex).forEach(function (k) {
        if (!BK.ENEMY_BY_ID[k] || !rec.codex[k] || typeof rec.codex[k] !== 'object') return;
        d.codex[k] = {
          kills: int(rec.codex[k].kills, 0, 1e9, 0),
          noHit: int(rec.codex[k].noHit, 0, 1e9, 0),
          parries: int(rec.codex[k].parries, 0, 1e9, 0)
        };
      });
    }
    d.weaponUnlocked = { hwando: true };
    if (rec.weaponUnlocked && typeof rec.weaponUnlocked === 'object') {
      /* v13.1: 옛 id(yedo·ssangdando) → 새 id(ssangsudo·ssanggeom) 자동 매핑 */
      Object.keys(rec.weaponUnlocked).forEach(function (k) {
        if (!rec.weaponUnlocked[k]) return;
        var cid = BK.canonWeaponId(k);
        if (cid) d.weaponUnlocked[cid] = true;
      });
    }
    return d;
  };
  BK.serializeSave = function (save) {
    return JSON.stringify({ v: 1, run: save.run || null, records: save.records || BK.defaultRecords(), weapon: BK.canonWeaponId(save.weapon) || 'hwando', updatedAt: save.updatedAt || 0 });
  };
  BK.deserializeSave = function (str) {
    if (!str || typeof str !== 'string') return null;
    var o;
    try { o = JSON.parse(str); } catch (e) { return null; }
    if (!o || typeof o !== 'object' || o.v !== 1) return null;
    var save = BK.newSave();
    save.run = o.run ? BK.sanitizeRun(o.run) : null;
    save.records = BK.sanitizeRecords(o.records);
    save.weapon = BK.canonWeaponId(o.weapon) || 'hwando';
    /* v5 마이그레이션: 구세이브의 기록으로 이미 조건을 채운 명검은 토스트 없이 해금 상태로 둔다 */
    BK.markInitialUnlocks(save.records);
    save.updatedAt = num(o.updatedAt, 0, 1e15, 0);
    return save;
  };
  BK.loadFromStorage = function (storage) {
    try {
      var raw = storage && storage.getItem(BK.SAVE_KEY);
      return BK.deserializeSave(raw) || BK.newSave();
    } catch (e) { return BK.newSave(); }
  };
  BK.saveToStorage = function (storage, save) {
    try {
      save.updatedAt = Date.now();
      storage.setItem(BK.SAVE_KEY, BK.serializeSave(save));
      return true;
    } catch (e) { return false; }
  };

  /* ==========================================================================
     v12.6: 데이터 관리 — 백업 코드 만들기 / 검증하며 읽기 (순수 함수 · DOM 없음)
     · 백업 코드는 한 줄 JSON: { app:'baekin', kind:'backup', v:1, savedAt, save, prefs }
     · 읽을 때는 앱 이름 · 종류 · 버전 · save 스키마를 모두 확인하고, 통과한 것만
       기존 BK.deserializeSave · BK.sanitizePrefs 로 되살린다(모르는 키는 버려진다).
     · 잘못된 코드는 절대 세이브에 닿지 않는다 — { ok:false, code, message } 로 거부.
     ========================================================================== */
  BK.BACKUP_APP = 'baekin';
  BK.BACKUP_KIND = 'backup';
  BK.BACKUP_V = 1;
  BK.BACKUP_PREFIX = 'BAEKIN1:';
  BK.BACKUP_MAX_CHARS = 200000;      /* 붙여넣기 폭주 방지 — 실제 세이브는 2~4KB */

  BK.buildBackup = function (save, prefs, nowMs) {
    var s = save || BK.newSave();
    var p = BK.sanitizePrefs(prefs);
    var obj = {
      app: BK.BACKUP_APP, kind: BK.BACKUP_KIND, v: BK.BACKUP_V,
      savedAt: Math.round(Number(nowMs) || Date.now()),
      save: JSON.parse(BK.serializeSave(s)),
      prefs: p
    };
    return JSON.stringify(obj);
  };

  function backupFail(code, message) { return { ok: false, code: code, message: message }; }

  BK.parseBackup = function (text) {
    var raw = (text == null) ? '' : String(text);
    raw = raw.replace(/^\uFEFF/, '').trim();
    if (!raw) return backupFail('empty', '백업 코드가 비어 있습니다 — 코드를 붙여넣어 주세요.');
    if (raw.length > BK.BACKUP_MAX_CHARS) return backupFail('tooLong', '코드가 너무 깁니다 — 백인의 백업 코드가 맞는지 확인해 주세요.');
    /* 'BAEKIN1:' 접두사가 붙은 코드도 받는다(복사 편의) */
    if (raw.indexOf(BK.BACKUP_PREFIX) === 0) raw = raw.slice(BK.BACKUP_PREFIX.length).trim();
    var o;
    try { o = JSON.parse(raw); } catch (e) { return backupFail('json', '코드를 읽을 수 없습니다 — 일부가 잘렸거나 JSON 형식이 아닙니다.'); }
    if (!o || typeof o !== 'object' || Array.isArray(o)) return backupFail('json', '코드 형식이 아닙니다 — 백업 코드 전체를 다시 복사해 주세요.');
    if (o.app !== BK.BACKUP_APP) return backupFail('app', '백인(白刃)의 백업 코드가 아닙니다 — 다른 게임의 코드는 복원할 수 없습니다.');
    if (o.kind !== BK.BACKUP_KIND) return backupFail('kind', '백업 코드가 아닙니다 — 백인 설정의 [백업 코드 복사]로 만든 코드를 넣어 주세요.');
    if (o.v !== BK.BACKUP_V) return backupFail('version', '지원하지 않는 백업 버전(v' + String(o.v) + ')입니다 — 최신 백업 코드를 다시 만들어 주세요.');
    if (!o.save || typeof o.save !== 'object' || Array.isArray(o.save)) return backupFail('save', '백업 안에 저장 데이터가 없습니다 — 코드가 잘렸는지 확인해 주세요.');
    if (o.save.v !== 1) return backupFail('schema', '저장 데이터 형식이 맞지 않습니다 — 백인의 백업 코드인지 확인해 주세요.');
    var save = null;
    try { save = BK.deserializeSave(JSON.stringify(o.save)); } catch (e2) { save = null; }
    if (!save) return backupFail('schema', '저장 데이터를 되살릴 수 없습니다 — 코드를 다시 복사해 주세요.');
    var prefs = BK.sanitizePrefs(o.prefs);
    return {
      ok: true, code: 'ok', message: '백업 코드를 확인했습니다.',
      save: save, prefs: prefs, savedAt: Math.round(Number(o.savedAt) || 0),
      summary: BK.saveSummary(save)
    };
  };

  /* 저장 요약 — 설정 창 '데이터 관리'에 보여 줄 숫자(읽기 전용 계산) */
  BK.saveSummary = function (save) {
    var s = save || BK.newSave();
    var rec = s.records || BK.defaultRecords();
    var cleared = 0, codex = 0, kills = 0, sorties = 0, lastClear = '';
    BK.CHAPTERS.forEach(function (c) {
      if (BK.chapterCleared(rec, c.n)) { cleared++; lastClear = c.name; }
    });
    Object.keys(rec.codex || {}).forEach(function (k) { if ((rec.codex[k] && rec.codex[k].kills) > 0) codex++; });
    Object.keys(rec.kills || {}).forEach(function (k) { kills += Number(rec.kills[k]) || 0; });
    var weapons = 0;
    BK.BLADES.forEach(function (w) { if (rec.weaponUnlocked && rec.weaponUnlocked[w.id]) weapons++; });
    var warriors = BK.warriorUnlockCount(rec);
    if (s.run && s.run.stage >= 1) sorties = Math.min(BK.STAGES_PER_CHAPTER, s.run.stage);
    var runs = rec.plays || 0;
    return {
      cleared: cleared, totalChapters: BK.CHAPTERS.length, lastChapter: lastClear,
      codex: codex, codexTotal: (BK.ALL_ENEMIES ? BK.ALL_ENEMIES.length : 48), kills: kills,
      weapons: weapons, weaponsTotal: BK.BLADES.length,
      warriors: warriors, warriorsTotal: BK.WARRIORS.length,
      plays: runs, deaths: rec.deaths || 0, clears: rec.clears || 0,
      bestCombo: rec.bestCombo || 0, bestChain: rec.bestChain || 0,
      hasRun: !!(s.run && s.run.stage >= 1 && s.run.stage <= BK.STAGES_PER_CHAPTER),
      runChapter: (s.run && s.run.chapter) || 0, runStage: sorties, runWeapon: s.weapon || 'hwando',
      endingUnlocked: BK.endingUnlocked(rec), endingCount: rec.ending || 0
    };
  };

  /* ==========================================================================
     v6.2: 2.5D 모션 물리 · 살아 있는 사극 배경 · 전투 마무리 '납도(納刀)' 컷
     — 전부 절차적(CSS · Canvas · JS) · 신규 이미지 0장 · 순수 헬퍼(테스트 가능)
     ========================================================================== */
  BK.V62 = 'v6.2';

  /* ① 호흡 숨결 아이들 — 주인공 2.6초 · 적 3.1초(둘 다 2.4~3.2초 주기) · 음수 지연으로 위상차 */
  BK.BREATH = {
    hero:  { period: 2.6, y: 4, sy: 1.018, sx: 0.996, tilt: 0.9, delay: -0.90 },
    enemy: { period: 3.1, y: 3, sy: 1.024, sx: 0.994, tilt: 0,   delay: -0.35 }
  };
  BK.BREATH_RANGE = { min: 2.4, max: 3.2 };
  BK.breathSpec = function (who) {
    var b = BK.BREATH[who] || BK.BREATH.hero;
    return {
      who: who === 'enemy' ? 'enemy' : 'hero', period: b.period, y: b.y, sy: b.sy, sx: b.sx, tilt: b.tilt, delay: b.delay,
      inRange: b.period >= BK.BREATH_RANGE.min && b.period <= BK.BREATH_RANGE.max
    };
  };
  /* 경과(초) → 호흡 위상 0..1 (0 = 들숨 시작). 주인공·적의 위상이 어긋났는지 검수용 */
  BK.breathPhase = function (who, elapsedSec) {
    var b = BK.BREATH[who] || BK.BREATH.hero;
    var e = Number(elapsedSec) || 0;
    var p = (((e - b.delay) % b.period) + b.period) % b.period / b.period;
    return +p.toFixed(4);
  };
  BK.breathPhaseGap = function (elapsedSec) {
    var a = BK.breathPhase('hero', elapsedSec), b = BK.breathPhase('enemy', elapsedSec);
    var d = Math.abs(a - b);
    return +(Math.min(d, 1 - d)).toFixed(4);
  };

  /* ② 수묵 스미어 잔상(smear arc) — 궤적 뒤로 밀려나는 반투명 붓자국 3겹 (먹빛 바탕 · 옅은 외곽 · 한지·은빛 심) */
  BK.SMEAR = { LAYERS: 3, LIFE_MS: 230, SHORT_MS: 170 };
  /* trail: 궤적이 그려진 방향(1 = a0→a1 증가, -1 = 감소). 잔상은 그 반대쪽으로 밀려난다 */
  BK.smearSpecs = function (opts) {
    var o = opts || {};
    var life = Math.max(60, o.life || BK.SMEAR.LIFE_MS);
    var trail = o.trail === -1 ? -1 : 1;
    var haze = trail;   /* 잔상이 놓이는 궤적 뒤쪽 부호 */
    return [
      { tone: 'ink',   aShift: -0.05 * haze, rShift: 3,  thickMul: 0.78, alphaMul: 0.42, life: Math.round(life * 0.92), delay: 0 },
      { tone: 'ink2',  aShift: -0.13 * haze, rShift: 8,  thickMul: 0.52, alphaMul: 0.30, life: Math.round(life * 0.68), delay: 14 },
      { tone: 'core',  aShift:  0.02 * haze, rShift: -2, thickMul: 0.36, alphaMul: 0.58, life: Math.round(BK.SMEAR.SHORT_MS), delay: 0 }
    ];
  };
  BK.smearColor = function (tone, gold) {
    if (tone === 'core') return gold ? '#ffe1a0' : '#fbf2dc';
    if (tone === 'ink2') return gold ? '#3a2c16' : '#1d1a14';
    return '#14130f';
  };

  /* ③ 미세 카메라 줌 펀치 — 1.03~1.05× 짧은 확대 후 easeOutCubic 감쇠 (쳐내기·연쇄·파강·처형 일섬·일섬·납도) */
  BK.ZOOM = { PARRY: 0.032, CHAIN: 0.040, PAKANG: 0.045, EXECUTION: 0.050, HISSATSU: 0.040, VICTORY: 0.040, LIGHT: 0.022, HEAVY: 0.046, CLASH: 0.060, DUR_MS: 200, MAX: 1.05, MIN: 1.03 };
  BK.zoomPunchFor = function (kind) {
    var k = String(kind == null ? '' : kind).toUpperCase();
    return BK.ZOOM[k] != null ? BK.ZOOM[k] : 0;
  };
  /* 경과(ms) → 추가 배율(0..amount). 0ms에서 amount, dur 이상이면 0 */
  BK.zoomPunchAt = function (amount, elapsedMs, durMs) {
    if (!amount || amount <= 0) return 0;
    var d = durMs || BK.ZOOM.DUR_MS;
    var u = (Number(elapsedMs) || 0) / d;
    if (u <= 0) return amount;
    if (u >= 1) return 0;
    var k = 1 - u;
    return amount * k * k * k;
  };
  BK.zoomPunchTotal = function (amount, elapsedMs, durMs) {
    return +(1 + BK.zoomPunchAt(amount, elapsedMs, durMs)).toFixed(4);
  };

  /* ④ 완벽 쳐내기 2연쇄+ — 칼끝 기운 응축 + 은은한 수묵 외곽 집중선 */
  BK.FOCUS = { LINES_BASE: 8, LINES_PER_CHAIN: 2, LINES_MAX: 16, LIFE_MS: 260 };
  BK.focusLineCount = function (chain) {
    var c = Math.max(2, Number(chain) || 2);
    return Math.min(BK.FOCUS.LINES_MAX, BK.FOCUS.LINES_BASE + BK.FOCUS.LINES_PER_CHAIN * (c - 2));
  };
  BK.focusLineSpecs = function (cx, cy, radius, chain, rand) {
    var rnd = rand || Math.random;
    var n = BK.focusLineCount(chain);
    var spread = Math.max(70, radius || 140);
    var out = [];
    for (var i = 0; i < n; i++) {
      var a = (Math.PI * 2 * i) / n + (rnd() - 0.5) * 0.36;
      var r0 = spread * (0.84 + rnd() * 0.34);
      var r1 = Math.max(18, spread * 0.30 + rnd() * 14);
      out.push({
        x0: +(cx + Math.cos(a) * r0).toFixed(1), y0: +(cy + Math.sin(a) * r0 * 0.72).toFixed(1),
        x1: +(cx + Math.cos(a) * r1).toFixed(1), y1: +(cy + Math.sin(a) * r1 * 0.72).toFixed(1),
        thick: +(1.4 + rnd() * 1.4).toFixed(2), alpha: +(0.24 + rnd() * 0.22).toFixed(3),
        life: BK.FOCUS.LIFE_MS - Math.round(rnd() * 50)
      });
    }
    return out;
  };

  /* ⑤ 살아 있는 사극 배경 — 챕터별 환경 입자 사양 (캔버스 절차적 · 신규 이미지 0장) */
  BK.AMBIENT = {
    1: { id: 'night-rain', label: '밤 산채 · 안개 연기 · 대각선 빗줄기 · 먼 횃불 깜빡임', rain: 28, ripples: 10, smoke: 9, embers: 4, torchGlow: 1 },
    2: { id: 'dusk-tavern', label: '해 질 녘 주막 · 낙엽 · 노을 먼지 · 호롱불 · 바람 공기', leaves: 6, dust: 16, bokeh: 4, wind: 4, lantern: 1, smoke: 4 },
    3: { id: 'dawn-mist', label: '새벽 나루터 · 해무 · 수면 반짝임 · 물보라 · 잔물결', mist: 9, glints: 24, spray: 14, ripples: 10 },
    4: { id: 'coast-breeze', label: '해안 읍성 · 바닷바람 · 날리는 티끌 · 마른 풀씨 · 먼 바다 반짝임', wind: 7, dust: 16, leaves: 5, glints: 8 },
    5: { id: 'canyon-ember', label: '서늘한 바위 협곡 · 붉은 화덕 불씨 · 산바람 · 낙엽 · 계곡 안개', wind: 8, leaves: 10, embers: 14, smoke: 6, mist: 5, dust: 10, torchGlow: 1 },
    6: { id: 'office-court', label: '흐린 관아 외마당 · 마른 낙엽 · 부는 바람 · 날리는 티끌 · 동헌 깃발', wind: 7, leaves: 12, dust: 14 },
    7: { id: 'frontier-dusk', label: '평안 국경 황혼 · 마른 갈대 바람 · 불티 · 먼 노을 티끌 · 봉수대 불씨', wind: 8, leaves: 8, dust: 12, embers: 6, mist: 4, torchGlow: 1 },
    8: { id: 'snow-blizzard', label: '함경 설산 밤 · 눈보라 · 차가운 횃불 불티 · 부는 바람', snow: 46, wind: 9, embers: 5, dust: 10, torchGlow: 1 }
  };
  BK.AMBIENT_BG = {
    1: { fx: 0.116, fy: 0.274, px: 0.5, py: 0.42, nw: 756, nh: 1344, label: '먼 횃불' },
    2: { fx: 0.539, fy: 0.451, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '주막 처마 호롱불' },
    3: { fx: 0.605, fy: 0.475, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '물가 해무' },
    4: { fx: 0.72, fy: 0.37, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '객사 깃발' },
    5: { fx: 0.205, fy: 0.662, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '화덕 불씨' },
    6: { fx: 0.345, fy: 0.50, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '동헌 깃발' },
    7: { fx: 0.27, fy: 0.26, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '봉수대 화덕' },
    8: { fx: 0.20, fy: 0.33, px: 0.5, py: 0.46, nw: 756, nh: 1344, label: '석성 화롯불' }
  };
  BK.ambientSpec = function (chapter) {
    var c = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(chapter)) >= 0 ? Number(chapter) : 1;
    var s = BK.AMBIENT[c];
    return {
      chapter: c, id: s.id, label: s.label,
      rain: s.rain || 0, ripples: s.ripples || 0, smoke: s.smoke || 0, embers: s.embers || 0, torchGlow: s.torchGlow || 0,
      leaves: s.leaves || 0, dust: s.dust || 0, bokeh: s.bokeh || 0, wind: s.wind || 0, lantern: s.lantern || 0,
      mist: s.mist || 0, glints: s.glints || 0, spray: s.spray || 0, snow: s.snow || 0
    };
  };
  BK.ambientTotal = function (spec) {
    if (!spec) return 0;
    return (spec.rain || 0) + (spec.ripples || 0) + (spec.smoke || 0) + (spec.embers || 0) + (spec.torchGlow || 0) +
      (spec.leaves || 0) + (spec.dust || 0) + (spec.bokeh || 0) + (spec.wind || 0) + (spec.lantern || 0) +
      (spec.mist || 0) + (spec.glints || 0) + (spec.spray || 0) + (spec.snow || 0);
  };
  /* background-size: cover + background-position (px, py) 매핑 — 이미지 좌표(0..1) → 캔버스 박스 픽셀 */
  BK.coverPoint = function (fx, fy, boxW, boxH, natW, natH, px, py) {
    var s = Math.max(boxW / natW, boxH / natH);
    var dw = natW * s, dh = natH * s;
    var ox = (boxW - dw) * (px == null ? 0.5 : px);
    var oy = (boxH - dh) * (py == null ? 0.5 : py);
    return { x: +(ox + fx * dw).toFixed(1), y: +(oy + fy * dh).toFixed(1), scale: +s.toFixed(4), dw: +dw.toFixed(1), dh: +dh.toFixed(1) };
  };

  /* ⑥ 전투 마무리 '납도(納刀)' 컷 — 0.95초: 검 털기(flick) → 검집에 꽂기(sheathe) → 여운(settle) · 탭 스킵 */
  BK.SHEATH = {
    DUR_MS: 950, FLICK_MS: 250, SHEATHE_MS: 610,
    SEAL: '納刀', KR: '납도 · 한 호흡에 거두다', SKIP: '탭하면 건너뛰기', SKIP_ENABLED: true
  };
  BK.sheathStepAt = function (elapsedMs) {
    var e = Number(elapsedMs) || 0;
    if (e <= 0) return 'flick';
    if (e < BK.SHEATH.FLICK_MS) return 'flick';
    if (e < BK.SHEATH.SHEATHE_MS) return 'sheathe';
    if (e < BK.SHEATH.DUR_MS) return 'settle';
    return 'done';
  };
  BK.sheathAt = function (elapsedMs, opts) {
    var o = opts || {};
    var dur = o.dur == null ? BK.SHEATH.DUR_MS : o.dur;
    var e = Math.max(0, Number(elapsedMs) || 0);
    var skipped = !!o.skipped;
    var step = skipped || e >= dur ? 'done' : BK.sheathStepAt(e);
    return {
      step: step, active: !skipped && e < dur,
      remain: Math.max(0, Math.round(dur - e)),
      progress: +Math.min(1, e / dur).toFixed(3),
      skipped: skipped
    };
  };
  BK.sheathCanSkip = function (phase, sheath) {
    return phase === 'won' && !!sheath && !!sheath.active && BK.SHEATH.SKIP_ENABLED !== false;
  };

  /* ==========================================================================
     v10: 2.5D 3층 패럴랙스 · 동적 림라이트 · 일섬/파강 암전 공간 베기
     — 전부 절차적(CSS 변수 · Canvas · JS) · 신규 이미지 0장 · 순수 헬퍼(테스트 가능)
     ========================================================================== */
  /* ① 스테이지별 주 광원 색온도(LIGHT) — 원경(배경)·중경(인물)·전경(입자)의 서로 다른 외곽광·접지 그림자에 반영 */
  BK.LIGHT = {
    1: { id: 'torch-amber',  name: '경기 주황 횃불',             temp: '1900K', rim: '#ff9a44', rim2: '#ffd08a', shadow: 'rgba(6,4,2,.62)',   glow: 'rgba(255,150,60,.16)',  strength: 0.55, dir: 'left',  tone: 'brightness(1.03) saturate(1.05) contrast(1.02)' },
    2: { id: 'dusk-crimson', name: '충청 노을',                  temp: '2600K', rim: '#ff8a4e', rim2: '#ffc48a', shadow: 'rgba(8,4,2,.58)',   glow: 'rgba(255,120,60,.14)',  strength: 0.50, dir: 'right', tone: 'brightness(1.02) saturate(1.06) contrast(1.02)' },
    3: { id: 'mist-blue',    name: '전라 청회 해무',             temp: '7000K', rim: '#8fb8cc', rim2: '#d5e7ef', shadow: 'rgba(4,7,10,.58)',  glow: 'rgba(140,190,215,.13)', strength: 0.44, dir: 'left',  tone: 'brightness(1.04) saturate(0.95) contrast(1.02)' },
    4: { id: 'day-sun',      name: '경상 낮 햇살',               temp: '5600K', rim: '#ffe2b0', rim2: '#fff4dc', shadow: 'rgba(10,8,5,.46)',  glow: 'rgba(255,225,170,.12)', strength: 0.40, dir: 'top',   tone: 'brightness(1.03) saturate(1.02) contrast(1.01)' },
    5: { id: 'canyon-ember', name: '강원 서늘한 협곡 · 붉은 화덕', temp: '8000K + 1500K', rim: '#9fc0d8', rim2: '#ff7a3c', shadow: 'rgba(3,5,8,.66)', glow: 'rgba(255,110,50,.15)', strength: 0.58, dir: 'left',  tone: 'brightness(1.04) saturate(0.96) contrast(1.03)' },
    6: { id: 'office-overcast', name: '황해 흐린 관아 오후', temp: '6200K', rim: '#cfd6d8', rim2: '#e8dfc8', shadow: 'rgba(8,8,7,.52)', glow: 'rgba(210,220,225,.12)', strength: 0.42, dir: 'top', tone: 'brightness(1.03) saturate(0.97) contrast(1.02)' },
    7: { id: 'frontier-dusk', name: '평안 국경 황혼', temp: '3200K', rim: '#ffb070', rim2: '#b996d6', shadow: 'rgba(8,6,12,.60)', glow: 'rgba(255,170,110,.14)', strength: 0.48, dir: 'right', tone: 'brightness(1.03) saturate(1.02) contrast(1.02)' },
    8: { id: 'snow-night', name: '함경 설산 밤 · 차가운 횃불', temp: '9000K + 12000K', rim: '#a9c8e0', rim2: '#e6f2ff', shadow: 'rgba(4,7,12,.64)', glow: 'rgba(150,190,230,.15)', strength: 0.55, dir: 'top', tone: 'brightness(1.05) saturate(0.94) contrast(1.03)' }
  };
  BK.lightFor = function (chapter) { return BK.LIGHT[Number(chapter)] || BK.LIGHT[1]; };

  /* ② 3층 패럴랙스 + 미세 호흡 카메라 — 스와이프 방향·타격 반동에 맞춰 원경·중경·전경이 서로 다른 속도로 translate3d */
  BK.PARALLAX = {
    layers: [
      { id: 'far',  name: '원경(배경)',           speed: 0.35, lift: 0 },
      { id: 'mid',  name: '중경(인물·마당)',       speed: 1.00, lift: 0 },
      { id: 'near', name: '전경(낙엽·불씨·먼지)', speed: 1.85, lift: 0 }
    ],
    MAX_X: 18, MAX_Y: 10,
    SWIPE: 12, RECOIL: 14,
    BREATH_X: 2.2, BREATH_Y: 1.4, BREATH_PERIOD: 7.0,
    DECAY_MS: 260, REDUCED: true
  };
  BK.parallaxSpec = function (chapter) {
    var c = [1, 2, 3, 4, 5, 6, 7, 8].indexOf(Number(chapter)) >= 0 ? Number(chapter) : 1;
    return {
      chapter: c, layers: BK.PARALLAX.layers.map(function (l) { return { id: l.id, name: l.name, speed: l.speed }; }),
      maxX: BK.PARALLAX.MAX_X, maxY: BK.PARALLAX.MAX_Y, breathPeriod: BK.PARALLAX.BREATH_PERIOD, reduced: !!BK.PARALLAX.REDUCED
    };
  };
  BK.parallaxFactor = function (layerId) {
    var ls = BK.PARALLAX.layers;
    for (var i = 0; i < ls.length; i++) if (ls[i].id === layerId) return ls[i].speed;
    return 1;
  };
  BK.parallaxOffsets = function (px, py) {
    var out = {};
    BK.PARALLAX.layers.forEach(function (l) {
      out[l.id] = { x: Math.round(px * l.speed * 100) / 100, y: Math.round((py || 0) * l.speed * 100) / 100 };
    });
    return out;
  };
  BK.parallaxBreath = function (elapsedSec) {
    var t = Number(elapsedSec) || 0, P = BK.PARALLAX.BREATH_PERIOD;
    return {
      x: Math.round(Math.sin(t * 2 * Math.PI / P) * BK.PARALLAX.BREATH_X * 100) / 100,
      y: Math.round(Math.sin(t * 2 * Math.PI / (P * 1.35) + 0.8) * BK.PARALLAX.BREATH_Y * 100) / 100
    };
  };
  /* 스와이프 방향 → 패럴랙스 충격(px, py). 좌우 스와이프는 반대로 마당이 살짝 밀리고, 아래 휘두름은 전경이 아래로 처진다 */
  BK.parallaxImpulse = function (swipeDir, strength) {
    var s = strength == null ? 1 : strength;
    var m = { R: [-1, 0], L: [1, 0], UL: [0.7, 0.5], UR: [-0.7, 0.5], UP: [0, 0.8], DOWN: [0, -0.8], DL: [0.7, -0.5], DR: [-0.7, -0.5], H: [0, 0] }[swipeDir] || [0, 0];
    return { x: Math.round(m[0] * BK.PARALLAX.SWIPE * s * 100) / 100, y: Math.round(m[1] * BK.PARALLAX.SWIPE * s * 100) / 100 };
  };

  /* ③ 일섬·파강 암전 공간 베기(SPACE_CUT) — 역경작 순간 배경만 0.25~0.4초 먹빛으로 암전 + 백금/주홍 베기 호 + 잔상 + 2.5D 카메라 펀치 */
  BK.SPACE_CUT = {
    MIN_MS: 250, MAX_MS: 400, DARK_ALPHA: 0.82,
    PLATINUM: '#fff4dc', VERM: '#d9543a', INK: '#07060a',
    kinds: {
      hissatsu:   { darkMs: 380, punch: 0.060, tone: 'platinum',        rings: 2, ghost: 2 },
      execution:  { darkMs: 400, punch: 0.070, tone: 'platinum+verm', rings: 3, ghost: 2 },
      pakang:     { darkMs: 260, punch: 0.050, tone: 'verm+platinum', rings: 2, ghost: 1 }
    }
  };
  BK.spaceCutFor = function (kind) {
    var k = BK.SPACE_CUT.kinds[kind];
    if (!k) return null;
    return {
      kind: kind, darkMs: Math.max(BK.SPACE_CUT.MIN_MS, Math.min(BK.SPACE_CUT.MAX_MS, k.darkMs)),
      punch: k.punch, tone: k.tone, rings: k.rings, ghost: k.ghost,
      platinum: k.tone.indexOf('platinum') >= 0 ? BK.SPACE_CUT.PLATINUM : null,
      verm: k.tone.indexOf('verm') >= 0 ? BK.SPACE_CUT.VERM : null,
      alpha: BK.SPACE_CUT.DARK_ALPHA, inRange: k.darkMs >= 250 && k.darkMs <= 400
    };
  };

  /* ④ v10.1: 예고 화살표 역할별 색상 코딩 — 일반(황금 #f6c945) · 붉은 강타(선홍 #e03e3e) · 가드 파괴(주홍 그라데이션 + 굵은 이중 외곽선)
     — 색만으로 구분하지 않아도 되도록 외곽선 겹 수·두께를 함께 올린다(일반 1겹 8.0 · 강타 2겹 10.6/5.8 · 가드 파괴 2겹 11.8/6.6).
     v10.2: 플래시게임풍 뭉툭한 만화 화살표 폐기 → 사극 붓·칼날(조선 철촉) 리디자인.
     날렵한 테이퍼드 칼날 실루엣 + 먹붓 번짐 꼬리 + 내측 금속/금분 광택 · 역할별 3색 위계(황금/백금 · 선홍 혈인 · 불꽃 주홍 이중 칼날). */
  BK.V101 = 'v10.1';
  BK.V102 = 'v10.2';
  BK.TG_ARROW = {
    normal: {
      id: 'normal', name: '일반 공격 · 쳐내기 가능',
      gradId: 'tgGradN', gradient: [[0, '#f7dc84'], [1, '#d9a434']],
      outer: '#1a130b', outerW: 2.6, key: null, keyW: 0,
      ridge: '#4a3410', ridgeA: 0.55,
      sheen: '#fff8dc', sheenW: 2.0, sheenA: 0.85, tip: '#fffbe8', tipA: 0.95,
      ink: '#e0b44c', inkA: 0.72, inkMidA: 0.44, ink2: null, inkDarkA: 0, inkDark2A: 0,
      bristle: '#f3d27c', bristleA: 0.72,
      outline: 'ink-thin', outlineLayers: 1
    },
    heavy: {
      id: 'heavy', name: '붉은 강타 · 회피',
      gradId: 'tgGradH', gradient: [[0, '#ff6b57'], [1, '#b82121']],
      outer: '#160b09', outerW: 2.8, key: '#e9dfd2', keyW: 2.0,
      ridge: '#3b0c0b', ridgeA: 0.55,
      sheen: '#ffd7cc', sheenW: 1.8, sheenA: 0.80, tip: '#fff1e8', tipA: 0.95,
      ink: '#d82a22', inkA: 0.78, inkMidA: 0.46, ink2: '#170908', inkDarkA: 0.50, inkDark2A: 0.44,
      bristle: '#ff6b57', bristleA: 0.72,
      outline: 'ink+iron', outlineLayers: 2
    },
    crush: {
      id: 'crush', name: '가드 파괴 강타 · 회피/파강',
      gradId: 'tgGradC', gradient: [[0, '#ffae52'], [0.5, '#d83b24'], [1, '#8a1612']],
      outer: '#170b08', outerW: 3.0, key: '#ffd98a', keyW: 1.9,
      coreId: 'tgGradCCore', core: [[0, '#ffe7a8'], [1, '#ff8a3c']], coreEdge: '#ffe6a8', coreEdgeW: 1.2,
      ridge: '#5a1a0c', ridgeA: 0.50,
      sheen: '#ffecc8', sheenW: 1.9, sheenA: 0.85, tip: '#fff6dc', tipA: 0.95,
      ink: '#ff7a35', inkA: 0.74, inkMidA: 0.44, ink2: '#180a07', inkDarkA: 0.48, inkDark2A: 0.42,
      bristle: '#ffb060', bristleA: 0.72,
      crack: '#ffd98a', crackA: 0.90, spark: '#fff0c4',
      outline: 'ink+gold', outlineLayers: 2
    }
  };
  BK.tgArrowRole = function (hit) {
    if (!hit) return 'normal';
    return hit.crush ? 'crush' : (hit.heavy ? 'heavy' : 'normal');
  };
  BK.tgArrowStyle = function (role) { return BK.TG_ARROW[role] || BK.TG_ARROW.normal; };

  /* ② v10.2: 적 체격 현실 비례 정규화 — 주인공(척준경) 대비 화면 키(알파 bbox 높이) 목표 비율.
     일반·날쌘 부하 0.98~1.08× · 거구/중갑/대형 보스 1.12~1.20× (상한).
     scale = ratio × heroFrac / enemyFrac  → 적 렌더 높이 = calc(var(--hh) * scale) (주인공 키 기준 → 화면 크기 무관하게 비율 일정).
     frac = p-<id>-idle.webp 알파 bbox 높이 비율(alpha>24 실측 · work/baekin/measure_bbox.py). */
  BK.HERO_BBOX_FRAC = 0.9597;   /* p-hero-idle.webp 952×917 → bbox 880px (0.9597) */
  BK.ENEMY_BBOX_FRAC = {
    dolsoe: 0.9779, chilseong: 0.9421, seokgu: 0.9631, deokbae: 0.9490, chunsam: 0.9641, gwakdusik: 0.9674,
    jeomdol: 0.9600, mansu: 0.9860, yongchil: 0.9858, bonggu: 0.9586, guicheol: 0.9494, baekchangho: 0.9687,
    manbok: 0.9825, gaedong: 0.9860, sucheol: 0.9860, dalsu: 0.9838, hwangga: 0.9333, jangchilbok: 0.9592,
    namgi: 0.9859, junseok: 0.9591, byeongcheol: 0.9861, muyeong: 0.9860, gangtae: 0.9861, domujin: 0.9843,
    sandol: 0.9554, gombae: 0.9861, geoseok: 0.9862, taegil: 0.9860, cheolsan: 0.9560, mataesan: 0.9454,
    chilbok: 0.9859, duchil: 0.9860, sangho: 0.9860, taesik: 0.9861, jaedeok: 0.9860, eomgitae: 0.9709,
    deokman: 0.9859, seonggu: 0.9803, gwangsu: 0.9860, mincheol: 0.9861, hyeokjin: 0.9862, ogyeongsik: 0.9626,
    yongpal: 0.9859, myeongho: 0.9669, daeseong: 0.9862, cheolmin: 0.9861, hojin: 0.9863, seojinhyeok: 0.9870
  };
  BK.ENEMY_SIZE = {
    /* 제1장 경기 — 산채 패거리 */
    dolsoe:    { ratio: 1.02, kind: 'normal', note: '산채 패거리 · 몽둥이' },
    chilseong: { ratio: 0.985, kind: 'swift', note: '산채 패거리 · 단도(날쌤)' },
    seokgu:    { ratio: 1.03, kind: 'normal', note: '산채 패거리 · 죽창' },
    deokbae:   { ratio: 1.04, kind: 'normal', note: '산채 패거리 · 환도' },
    chunsam:   { ratio: 1.07, kind: 'normal', note: '산채 패거리 · 대도' },
    gwakdusik: { ratio: 1.18, kind: 'large', note: '산채 두목(보스) · 예도' },
    /* 제2장 충청 — 왈패 */
    jeomdol:   { ratio: 1.01, kind: 'normal', note: '보부상 왈패 · 몽둥이' },
    mansu:     { ratio: 1.03, kind: 'normal', note: '주막 왈패 · 예도' },
    yongchil:  { ratio: 0.985, kind: 'swift', note: '주막 왈패 · 단검(날쌤)' },
    bonggu:    { ratio: 1.05, kind: 'normal', note: '보부상 왈패 · 편곤' },
    guicheol:  { ratio: 1.02, kind: 'normal', note: '주막 왈패 · 쌍단도' },
    baekchangho:{ ratio: 1.14, kind: 'large', note: '왈패 총수(보스) · 편곤' },
    /* 제3장 전라 — 밀수꾼 */
    manbok:    { ratio: 1.03, kind: 'normal', note: '나루터 밀수꾼 · 노' },
    gaedong:   { ratio: 0.995, kind: 'swift', note: '나루터 밀수꾼 · 갈고리(날쌤)' },
    sucheol:   { ratio: 1.04, kind: 'normal', note: '포구 밀수꾼 · 환도' },
    dalsu:     { ratio: 1.06, kind: 'normal', note: '포구 밀수꾼 · 등패' },
    hwangga:   { ratio: 1.05, kind: 'normal', note: '포구 밀수꾼 · 쌍검' },
    jangchilbok:{ ratio: 1.13, kind: 'large', note: '밀수꾼 두목(보스) · 등패' },
    /* 제4장 경상 — 읍성 */
    namgi:     { ratio: 1.03, kind: 'normal', note: '읍성 탈영병 · 환도' },
    junseok:   { ratio: 0.995, kind: 'swift', note: '왜구 혼성 잔당 · 쌍단도(날쌤)' },
    byeongcheol:{ ratio: 1.07, kind: 'normal', note: '세도가 사병 · 협도' },
    muyeong:   { ratio: 1.06, kind: 'normal', note: '세도가 사병 · 예도' },
    gangtae:   { ratio: 1.05, kind: 'normal', note: '세도가 창수 · 장창' },
    domujin:   { ratio: 1.18, kind: 'large', note: '세도가 사병장(보스) · 두정갑' },
    /* 제5장 강원 — 화적 */
    sandol:    { ratio: 1.05, kind: 'normal', note: '화적 도끼수 · 나무도끼' },
    gombae:    { ratio: 1.16, kind: 'large', note: '화적 도끼잡이(거구) · 큰도끼' },
    geoseok:   { ratio: 1.17, kind: 'large', note: '화적 철퇴수(거구) · 철퇴' },
    taegil:    { ratio: 1.07, kind: 'normal', note: '화적 협도수 · 협도' },
    cheolsan:  { ratio: 1.05, kind: 'normal', note: '화적 쌍도수 · 쌍수도' },
    mataesan:  { ratio: 1.20, kind: 'large', note: '화적 대장(보스) · 월도' },
    /* 제6장 황해 — 관아 포졸·군관 */
    chilbok:   { ratio: 1.02, kind: 'normal', note: '관아 포졸 · 육모방망이' },
    duchil:    { ratio: 1.03, kind: 'normal', note: '관아 포졸 · 장창' },
    sangho:    { ratio: 1.00, kind: 'normal', note: '관아 아전 · 예도' },
    taesik:    { ratio: 1.06, kind: 'normal', note: '관아 군관 · 협도' },
    jaedeok:   { ratio: 1.07, kind: 'normal', note: '관아 군관 · 등패' },
    eomgitae:  { ratio: 1.19, kind: 'large', note: '부패 현감 호위장(보스) · 제독검' },
    /* 제7장 평안 — 국경 군병·장수 */
    deokman:   { ratio: 1.03, kind: 'normal', note: '국경 보병 · 장창' },
    seonggu:   { ratio: 1.06, kind: 'normal', note: '국경 보병 · 편곤' },
    gwangsu:   { ratio: 1.00, kind: 'normal', note: '국경 군관 · 환도' },
    mincheol:  { ratio: 1.07, kind: 'normal', note: '국경 군관 · 협도' },
    hyeokjin:  { ratio: 1.14, kind: 'large', note: '국경 월도수(거구) · 월도' },
    ogyeongsik:{ ratio: 1.20, kind: 'large', note: '밀무역 결탁 장수(보스) · 마상월도' },
    /* 제8장 함경 — 북방 군병·무관 */
    yongpal:   { ratio: 1.02, kind: 'normal', note: '북방 수비병 · 환도' },
    myeongho:  { ratio: 0.99, kind: 'swift', note: '북방 쌍검수 · 쌍검(날쌤)' },
    daeseong:  { ratio: 1.07, kind: 'normal', note: '북방 창수 · 장창' },
    cheolmin:  { ratio: 1.05, kind: 'normal', note: '북방 무관 · 본국검' },
    hojin:     { ratio: 1.16, kind: 'large', note: '북방 철갑수(거구) · 쌍수도' },
    seojinhyeok:{ ratio: 1.20, kind: 'large', note: '탈영 북방 무관(최종 보스) · 본국검' }
  };
  BK.ENEMY_SIZE_RANGE = { normal: [0.98, 1.08], swift: [0.98, 1.08], large: [1.12, 1.20] };
  BK.enemySizeFor = function (enemyId) {
    var m = BK.ENEMY_SIZE[enemyId];
    var frac = BK.ENEMY_BBOX_FRAC[enemyId];
    if (!m || !frac) return null;
    var scale = Math.round(m.ratio * BK.HERO_BBOX_FRAC / frac * 10000) / 10000;
    return { id: enemyId, ratio: m.ratio, kind: m.kind, note: m.note || '', frac: frac, heroFrac: BK.HERO_BBOX_FRAC, scale: scale };
  };

  /* ---------- v13.1.1: 대치(1:1 결투 간합)·HUD 실측 배치용 실루엣 표 ----------
     알파 bbox(alpha>24) 실측(work/baekin/v13_1_1/bbox_all.json)에서 뽑은 '보이는 몸'의 좌우 반폭.
     · DUEL_HERO[무장] = 주인공 idle 반폭 / 래퍼 폭(hh*1.0382) 비율 — 좌우 반전(hflip) 후 기준
     · DUEL_ENEMY[적] = 적 반폭 / 주인공 키(hh) 비율(체격 정규화 esize·가로세로비 포함)
         l·r = idle 포즈, tl·tr = 예고에 쓰는 공격 포즈(attack·attack-high·attack-low) 중 최대 */
  BK.DUEL = {
    persp: 0.90,     /* 적 후경 원근 배율(주인공 대비) */
    cap: 0.94,       /* 대치 간합이 넉넉할 때 주인공 키 상한(기본 --hh 대비) */
    heroAspect: 1.0382,
    HERO: {
      hwando: { l: 0.2334, r: 0.2890 }, ssanggeom: { l: 0.2320, r: 0.3449 }, ssangsudo: { l: 0.2386, r: 0.3972 },
      jedo: { l: 0.1828, r: 0.2730 }, goryeo: { l: 0.1553, r: 0.3889 }
    },
    ENEMY: {
    dolsoe:{l:0.3060,r:0.3046,tl:0.3681,tr:0.3427}, chilseong:{l:0.3859,r:0.2465,tl:0.4366,tr:0.3443}, seokgu:{l:0.4211,r:0.3080,tl:0.4833,tr:0.3238},
    deokbae:{l:0.3777,r:0.3257,tl:0.4237,tr:0.3563}, chunsam:{l:0.3243,r:0.2931,tl:0.3627,tr:0.3157}, gwakdusik:{l:0.3721,r:0.3588,tl:0.4876,tr:0.4148},
    jeomdol:{l:0.3145,r:0.2867,tl:0.3145,tr:0.2955}, mansu:{l:0.3935,r:0.2983,tl:0.3935,tr:0.3575}, yongchil:{l:0.3271,r:0.2779,tl:0.4409,tr:0.3156},
    bonggu:{l:0.3851,r:0.2976,tl:0.3955,tr:0.3497}, guicheol:{l:0.3978,r:0.2796,tl:0.3978,tr:0.3896}, baekchangho:{l:0.4554,r:0.3367,tl:0.4554,tr:0.3992},
    manbok:{l:0.3665,r:0.2760,tl:0.3769,tr:0.2857}, gaedong:{l:0.3908,r:0.3006,tl:0.4515,tr:0.3348}, sucheol:{l:0.4038,r:0.3731,tl:0.4193,tr:0.3731},
    dalsu:{l:0.3325,r:0.3970,tl:0.3767,tr:0.4030}, hwangga:{l:0.4206,r:0.2932,tl:0.4508,tr:0.3793}, jangchilbok:{l:0.3834,r:0.3932,tl:0.4846,tr:0.3932},
    namgi:{l:0.3645,r:0.3028,tl:0.4044,tr:0.3041}, junseok:{l:0.3759,r:0.2927,tl:0.3941,tr:0.3505}, byeongcheol:{l:0.4103,r:0.3694,tl:0.4469,tr:0.3751},
    muyeong:{l:0.3991,r:0.2879,tl:0.4270,tr:0.3479}, gangtae:{l:0.3944,r:0.3413,tl:0.4894,tr:0.3413}, domujin:{l:0.5054,r:0.3093,tl:0.5054,tr:0.3884},
    sandol:{l:0.3869,r:0.2990,tl:0.3869,tr:0.3280}, gombae:{l:0.4510,r:0.3565,tl:0.4510,tr:0.3565}, geoseok:{l:0.4344,r:0.3329,tl:0.4609,tr:0.4062},
    taegil:{l:0.4215,r:0.3706,tl:0.4215,tr:0.3706}, cheolsan:{l:0.4173,r:0.2672,tl:0.4173,tr:0.3458}, mataesan:{l:0.4744,r:0.4072,tl:0.5343,tr:0.4177},
    chilbok:{l:0.3695,r:0.2738,tl:0.3985,tr:0.3171}, duchil:{l:0.4166,r:0.3609,tl:0.6502,tr:0.3609}, sangho:{l:0.3777,r:0.2511,tl:0.3777,tr:0.2511},
    taesik:{l:0.3959,r:0.3180,tl:0.4235,tr:0.3765}, jaedeok:{l:0.3383,r:0.3500,tl:0.3426,tr:0.3616}, eomgitae:{l:0.3807,r:0.3743,tl:0.5347,tr:0.3743},
    deokman:{l:0.4156,r:0.3615,tl:0.6076,tr:0.3727}, seonggu:{l:0.3719,r:0.2974,tl:0.4156,tr:0.3473}, gwangsu:{l:0.3809,r:0.3104,tl:0.3809,tr:0.3411},
    mincheol:{l:0.4216,r:0.3548,tl:0.4457,tr:0.3860}, hyeokjin:{l:0.4107,r:0.3613,tl:0.4603,tr:0.4127}, ogyeongsik:{l:0.4663,r:0.4269,tl:0.4939,tr:0.4440},
    yongpal:{l:0.3700,r:0.3252,tl:0.3700,tr:0.3252}, myeongho:{l:0.3917,r:0.3006,tl:0.3917,tr:0.3050}, daeseong:{l:0.4341,r:0.3767,tl:0.4866,tr:0.3767},
    cheolmin:{l:0.3802,r:0.2742,tl:0.4051,tr:0.3157}, hojin:{l:0.4218,r:0.2980,tl:0.4320,tr:0.3585}, seojinhyeok:{l:0.4391,r:0.3468,tl:0.5092,tr:0.4108}
    }
  };
  BK.duelHero = function (weaponId) { return BK.DUEL.HERO[BK.canonWeaponId(weaponId) || weaponId] || BK.DUEL.HERO.hwando; };
  BK.duelEnemy = function (enemyId) { return BK.DUEL.ENEMY[enemyId] || null; };

  /* ③ v10.2: 주인공 전용 모션 잔류(hold) 타이머 — 시각 포즈 잔류만 독립 연장(판정 창·공격 쿨다운·밸런스 불변).
     잔류 중이라도 다음 동작 입력(쳐내기·베기·회피·막기·스킬)이 오면 0ms 즉시 새 모션으로 교체된다(combat.js heroTransientPose).
     · parry 480~560ms · slash 420~520ms(무기별) · dodge 460~540ms · guardRelease 짧은 여운
     · hissatsu(일섬·파진 명중 후 잔심) / pakang 620~720ms · execution 680~800ms */
  BK.HERO_HOLD = {
    parry:   { hwando: 530, ssanggeom: 510, ssangsudo: 560, jedo: 500, goryeo: 520 },
    slash:   { hwando: 480, ssanggeom: 440, ssangsudo: 520, jedo: 460, goryeo: 490 },
    dodge:   520,
    guardRelease: 230,
    hissatsu: 700,
    pakang:  700,
    execution: 860
  };
  BK.HERO_HOLD_RANGE = {
    parry: [480, 560], slash: [420, 520], dodge: [460, 540], guardRelease: [120, 300], hissatsu: [620, 720], pakang: [620, 720], execution: [760, 900]
  };
  BK.heroHoldMs = function (kind, weaponId) {
    var h = BK.HERO_HOLD[kind];
    if (h == null) return 0;
    if (typeof h === 'object') { var wid = BK.canonWeaponId(weaponId) || weaponId; return h[wid] != null ? h[wid] : (h.hwando || 0); }
    return h;
  };

  /* ==========================================================================
     v11: 보스 칼날 대치 力鬪(역투 · 힘겨루기) — 모든 보스 2페이즈 진입 순간
     정적(STILL_MS 0.2초) → 칼날 맞물림 1.2초 연타(탭 · 클릭 · 스페이스) → 게이지 50 이상이면 성공.
     · 시작 게이지 30 · 연타 1회 +6.5 · 시간이 지나면 초당 8씩 밀린다(보스의 압박) → 1.2초 안 5회 이상 연타 시 성공
     · 성공: 0.12초 역경직 · 보스 대경직 2.0초 · 기 +25% · 기운 낱인 +1 · 주홍 破(파) 낱인
     · 실패: 뒤로 살짝 밀리며 가드 -30 · 체력 -8(최소 1 — 즉사 없음)
     ========================================================================== */
  BK.CLASH = {
    LABEL: '力鬪', READ: '역투 · 힘겨루기', HINT: '연타! — 탭 · 클릭 · 스페이스',
    STILL_MS: 200, DUR_MS: 1200,
    START: 30, PASS: 50, MAX: 100, MAX_START: 55,
    TAP_GAIN: 6.5, DECAY_PER_SEC: 8,
    HITSTOP_MS: 120, STAGGER_MS: 2000, QI: 25, MARK: 0,
    FAIL_GUARD: 30, FAIL_HP: 8, FAIL_PUSH_MS: 260,
    /* v11.5 성공 돌파감 — 쇳불꽃 2단(즉시 + 지연) · 금빛 충격 고리 2겹 · 흔들림 강화 · 쇳소리 강조 */
    WIN_SPARKS: 72, WIN_BURST_SPARKS: 26, WIN_BURST_DELAY: 70,
    WIN_RING_MS: 300, WIN_SHAKE: 18, WIN_SHAKE_MS: 280, WIN_BOOST: 1.15,
    SEAL: '破', SEAL_READ: '파 · 깨뜨림',
    WIN_POPUP: '力鬪(역투) 승리!', FAIL_POPUP: '力鬪(역투) 실패 — 밀려났다'
  };
  /* v11.4 역투(力鬪): mods.clashStartBonus 로 시작 게이지를 올린다 (인자 없으면 기본값 — 기존 호출 호환) */
  BK.newClash = function (t0, mods) {
    var b = BK.CLASH;
    /* v11.5: 시작 게이지 상한 MAX_START(55) — 역투 極(+20) + 비기 파강역투(+20) 라도 최소 1연타는 필요(0연타 자동 승리 방지) */
    var start = Math.min(b.MAX_START, b.START + ((mods && mods.clashStartBonus) || 0));
    return { t0: t0 || 0, stillMs: b.STILL_MS, durMs: b.DUR_MS, start: start, taps: 0, tapTimes: [] };
  };
  /* 경과 시각(now, 같은 기준) 기준 게이지 0~100 — 정적 구간에는 시작값 그대로 */
  BK.clashGauge = function (clash, now) {
    if (!clash) return 0;
    var c = BK.CLASH;
    var t = Math.max(0, (now - clash.t0) - c.STILL_MS);
    var sec = Math.min(c.DUR_MS / 1000, t / 1000);
    var g = (clash.start == null ? c.START : clash.start) + (clash.taps || 0) * c.TAP_GAIN - sec * c.DECAY_PER_SEC;
    return Math.max(0, Math.min(c.MAX, g));
  };
  /* 연타 1회 — 정적 구간(200ms) 안과 종료 뒤에는 무시 */
  BK.clashTap = function (clash, now) {
    if (!clash) return { ok: false, reason: 'none' };
    var c = BK.CLASH;
    var el = now - clash.t0;
    if (el < c.STILL_MS) return { ok: false, reason: 'still' };
    if (el >= c.STILL_MS + c.DUR_MS) return { ok: false, reason: 'ended' };
    clash.taps = (clash.taps || 0) + 1;
    clash.tapTimes = clash.tapTimes || [];
    clash.tapTimes.push(Math.round(el));
    return { ok: true, taps: clash.taps, gauge: Math.round(BK.clashGauge(clash, now) * 10) / 10 };
  };
  /* 종료 판정 — 성공(게이지 ≥ 50)이면 보상, 실패면 약한 가드 피해(즉사 없음)
     v11.4 역투(力鬪): mods.clashStaggerBonus·clashQiBonus 로 승리 보상(경직·기)을 올린다 */
  BK.clashResolve = function (clash, now, mods) {
    if (!clash) return null;
    var c = BK.CLASH;
    var endT = clash.t0 + c.STILL_MS + c.DUR_MS;
    var gauge = BK.clashGauge(clash, Math.min(now == null ? endT : now, endT));
    var success = gauge >= c.PASS;
    var staggerMs = c.STAGGER_MS + ((mods && mods.clashStaggerBonus) || 0);
    var qi = c.QI + ((mods && mods.clashQiBonus) || 0);
    return {
      success: success, gauge: Math.round(gauge * 10) / 10, taps: clash.taps || 0, remainGap: Math.round((gauge - c.PASS) * 10) / 10,
      reward: success ? { hitstopMs: c.HITSTOP_MS, staggerMs: staggerMs, qi: qi, mark: 0, seal: c.SEAL, sealRead: c.SEAL_READ } : null,
      penalty: success ? null : { guardLoss: c.FAIL_GUARD, hpLoss: c.FAIL_HP, pushMs: c.FAIL_PUSH_MS }
    };
  };
  /* v11.4 역투(力鬪): 시작 게이지 보너스를 반영한 성공 필요 연타 수 */
  BK.clashSuccessTaps = function (startBonus) {
    var c = BK.CLASH;
    var start = Math.min(c.MAX_START, c.START + (startBonus || 0));
    var need = (c.PASS - start + c.DUR_MS / 1000 * c.DECAY_PER_SEC) / c.TAP_GAIN;
    return Math.max(0, Math.ceil(need - 1e-9));
  };

  /* ==========================================================================
     v11: 보스 연전(두목 사냥) — 열린 장(평정한 장)의 보스를 1장부터 차례로 연속 결투
     · 타이틀·지도에서 진입 · 스테이지 사이 HP 소량 회복(HEAL_BETWEEN) · 지탕 유지
     · 총 클리어 시간(MM:SS.d) · 무피해(노히트) 기록을 records.bossRush 에 저장
     ========================================================================== */
  BK.BOSS_RUSH = {
    LABEL: '보스 연전', SUB: '두목 사냥', HEAL_BETWEEN: 18, POOL_MAX: 8,   /* v12: 팔도 완결 — 두목 8인 */
    TRIAL_NOTE: '제1장 평정 전에는 곽두식 한 명으로 체험할 수 있다'
  };
  /* 열린 보스 풀 — 평정한 장의 보스를 1장부터 순서대로. 평정한 장이 없으면 [곽두식] 체험 */
  BK.bossRushPool = function (records) {
    var rec = records || {};
    var pool = [];
    BK.CHAPTERS.forEach(function (ch) {
      if (!ch.playable) return;
      if (!BK.chapterCleared(rec, ch.n)) return;
      var boss = BK.enemiesOfChapter(ch.n).filter(function (e) { return e.boss; })[0];
      if (boss && pool.indexOf(boss.id) < 0) pool.push(boss.id);
    });
    if (pool.length) return { pool: pool, trial: false };
    return { pool: ['gwakdusik'], trial: true };
  };
  BK.newBossRush = function (pool, trial) {
    return { pool: (pool || ['gwakdusik']).slice(0, BK.BOSS_RUSH.POOL_MAX), idx: 0, timeMs: 0, hits: 0, trial: !!trial };
  };
  /* 한 두목을 꺾은 뒤 다음 두목으로: HP 소량 회복(최대치 한도) → idx +1 → 그 장의 보스 스테이지(6) */
  BK.bossRushAdvance = function (run) {
    if (!run || !run.rush) return null;
    var r = run.rush;
    var heal = Math.min(Math.max(0, run.maxHp - run.hp), BK.BOSS_RUSH.HEAL_BETWEEN);
    run.hp = Math.min(run.maxHp, run.hp + heal);
    r.idx = (r.idx || 0) + 1;
    var nextId = r.pool[r.idx] || null;
    if (nextId) { run.chapter = BK.enemyChapter(nextId); run.stage = BK.STAGES_PER_CHAPTER; }
    return { heal: heal, idx: r.idx, nextId: nextId, done: !nextId };
  };
  /* 총 클리어 시간을 MM:SS.d 로 — 65,432ms → '01:05.4' */
  BK.bossRushFormat = function (ms) {
    var t = Math.max(0, Math.round(Number(ms) || 0));
    var m = Math.floor(t / 60000), s = Math.floor((t % 60000) / 1000), d = Math.floor((t % 1000) / 100);
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + '.' + d;
  };
  /* 보스 연전 완주 기록 — 시간·무피해 배지·최고 기록 갱신 */
  BK.bossRushComplete = function (records, rush) {
    if (!records || !rush) return null;
    var br = records.bossRush;
    if (!br || typeof br !== 'object') br = { bestMs: null, bestNoHit: null, clears: 0, lastMs: null, lastNoHit: false };
    var ms = Math.max(0, Math.round(rush.timeMs || 0));
    var noHit = (rush.hits || 0) === 0;
    var prevBest = br.bestMs == null ? null : br.bestMs;
    var newBest = prevBest == null || ms < prevBest;
    if (newBest) br.bestMs = ms;
    if (noHit && (br.bestNoHit == null || ms < br.bestNoHit)) br.bestNoHit = ms;
    br.clears = (br.clears || 0) + 1;
    br.lastMs = ms; br.lastNoHit = noHit;
    records.bossRush = br;
    return {
      ms: ms, time: BK.bossRushFormat(ms), noHit: noHit, hits: rush.hits || 0, newBest: newBest,
      prevBestMs: prevBest, prevBest: prevBest == null ? null : BK.bossRushFormat(prevBest),
      bestMs: br.bestMs, best: BK.bossRushFormat(br.bestMs),
      bestNoHitMs: br.bestNoHit, bestNoHit: br.bestNoHit == null ? null : BK.bossRushFormat(br.bestNoHit), clears: br.clears
    };
  };
  BK.bossRushBest = function (records) {
    var br = records && records.bossRush;
    if (!br || br.bestMs == null) return null;
    return { bestMs: br.bestMs, best: BK.bossRushFormat(br.bestMs), bestNoHitMs: br.bestNoHit, bestNoHit: br.bestNoHit == null ? null : BK.bossRushFormat(br.bestNoHit), clears: br.clears || 0 };
  };

  /* ==========================================================================
     v12: 팔도 완결 엔딩 — 제8장 함경 최종 보스 서진혁 처단 + 팔도 8도 전 평정
     수묵 스크롤 · 직인(白刃) · 총 평정/누적 기록 · 다시 도전 / 보스 연전 복귀
     ========================================================================== */
  BK.ENDING = {
    KICKER: '팔도 완결 · 八道平定(팔도평정)',
    TITLE: '팔도가 평정되었다',
    HANJA: '八道平定', HANJA_READ: '팔도평정 — 여덟 도를 모두 평정하다',
    SEAL: '白刃', SEAL_READ: '백인 — 흰 칼날',
    LINES: [
      '고려의 검신 척준경, 조선 팔도에 다시 서다.',
      '경기 산채에서 함경 설산까지 — 여덟 도에 뿌리내린 악인 마흔여덟을 모두 베었다.',
      '봉수대의 불이 꺼지고, 압록강의 안개가 걷히고, 설산의 눈보라가 잦아든다.',
      '유랑 선비는 검을 거두고, 다시 길을 떠난다.'
    ],
    SKIP: '탭하면 건너뛰기',
    NEXT_NOTE: '다시 도전은 제8장 함경부터 — 보스 연전(두목 사냥)은 평정한 여덟 도의 두목과 차례로 겨루는 모드다.'
  };
  /* v13: 팔도 완결 엔딩 복장 — 서사가 끝나면 유랑 선비는 고려 무장의 갑옷(두정갑·간주형 투구)과 본국검을 되찾는다.
     팔도 완결 엔딩은 8도 평정(또는 두목 사냥 완주)으로만 열리므로, 이 시점에는 고려 무장 해금 조건이 이미 충족된다. */
  BK.ENDING_ARMOR = {
    KICKER: '고려 무장 · 高麗武裝',
    TITLE: '갑옷을 되찾다',
    CAPTION: '두정갑(頭釘甲) · 간주형 투구 · 본국검(本國劍)',
    LINE: '유랑 선비의 도포를 벗고, 고려 무장의 두정갑과 간주형 투구를 다시 걸쳤다 — 손에 든 것은 본국검(本國劍).',
    ART: 'w-goryeo-art.webp'
  };
  BK.endingUnlocked = function (records) {
    return BK.chapterClearCount(records || {}) >= BK.CHAPTERS.length;
  };
  BK.endingSummary = function (records) {
    var rec = records || {};
    var cleared = BK.chapterClearCount(rec);
    var kills = 0, done = 0, full = 0, total = BK.ALL_ENEMIES.length;
    BK.ALL_ENEMIES.forEach(function (e) {
      var k = (rec.kills && rec.kills[e.id]) || 0;
      if (k > 0) done++;
      kills += k;
      if (BK.codexTierOf(rec, e.id) >= 2) full++;
    });
    var rows = [
      { key: 'clear', label: '평정', value: cleared + ' / ' + BK.CHAPTERS.length + '도' },
      { key: 'kills', label: '처단 누계', value: kills + '명' },
      { key: 'codex', label: '악인 파악', value: full + ' / ' + total + '인' },
      { key: 'parries', label: '완벽 쳐내기', value: (rec.parries || 0) + '회' },
      { key: 'chain', label: '최고 연쇄', value: '×' + (rec.bestChain || 0) },
      { key: 'combo', label: '최고 연격', value: '×' + (rec.bestCombo || 0) },
      { key: 'counter', label: '간발 회피', value: (rec.counters || 0) + '회' },
      { key: 'hissatsu', label: '일섬 · 파진', value: (rec.hissatsu || 0) + '회' },
      { key: 'exec', label: '처형 일섬', value: (rec.executions || 0) + '회' },
      { key: 'clash', label: '力鬪(역투) 승리', value: (rec.clashes || 0) + '회' },
      { key: 'clears', label: '평정 횟수', value: (rec.clears || 0) + '회' },
      { key: 'plays', label: '도전 · 사망', value: (rec.plays || 0) + ' · ' + (rec.deaths || 0) }
    ];
    return {
      unlocked: cleared >= BK.CHAPTERS.length, cleared: cleared, chapters: BK.CHAPTERS.length,
      kills: kills, done: done, full: full, total: total, rows: rows,
      text: '평정 ' + cleared + '/' + BK.CHAPTERS.length + '도 · 처단 ' + done + '/' + total + ' (' + kills + ') · 완전 파악 ' + full + '/' + total
    };
  };
  /* 팔도 완결 엔딩 감상 기록 (records.ending 누계 +1) */
  BK.recordEnding = function (records) {
    if (!records) return 0;
    records.ending = (records.ending || 0) + 1;
    return records.ending;
  };

  /* ==========================================================================
     v12.5 — ① 최종 보스 3페이즈(광란) 판정 예산 하한 · ② 눈보라 안전 구역 감쇠 · ③ 화력 리포트 · ④ 비기 현황판
     ========================================================================== */
  /* ① 광란(phase3Scale 0.74) — 기존 보스 2페이즈 최속 판정 예산을 하한으로 둔다.
     실측 하한(서진혁 3페이즈 제외): 일반 예고 550ms(서진혁 격노 기습 2연타) · 붉은 강타 952ms(도무진 격노) ·
     가드 파괴 강타 1054ms(마태산 격노) · 다연타 리듬 680ms(서진혁 격노) · 4연타 맹공 리듬 776ms(도무진·마태산 격노).
     0.74배는 그대로 두고, 이 하한 아래로 내려가는 타만 하한까지 끌어올린다. */
  BK.PHASE3_FLOOR = { NORMAL_MS: 550, HEAVY_MS: 950, CRUSH_MS: 1050, CYCLE_MS: 680, RUSH_CYCLE_MS: 776 };
  BK.phaseWindup = function (baseWindup, scale, phase, hit, gapPrev, rush) {
    var w = Math.round(baseWindup * scale);
    if (phase >= 3) {
      var F = BK.PHASE3_FLOOR, h = hit || {};
      var floor = h.crush ? F.CRUSH_MS : (h.heavy ? F.HEAVY_MS : F.NORMAL_MS);
      if (gapPrev != null) floor = Math.max(floor, (rush ? F.RUSH_CYCLE_MS : F.CYCLE_MS) - gapPrev);
      if (w < floor) w = floor;
    }
    return w;
  };

  /* ② 눈보라 시인성 — 예고 판(화살표 · 4연타 4점 · 가드 파괴/강타 칩)과 적 정보창 위를 지나는 눈송이를 감쇠.
     zones: [{x,y,w,h}] (아레나 기준 CSS px). 상자 안 = floor, 상자 밖 margin px 까지 선형 상승, 그 밖 = 1(원래 밝기). */
  BK.FG_SAFE = { PAD_TG: 30, PAD_PIPS: 18, MARGIN: 30, FLOOR: 0.10, AMB_MARGIN: 42, AMB_FLOOR: 0.42, PAR_FG: 1.85, PAR_FAR: 0.35 };
  BK.safeZoneFactor = function (x, y, zones, floor, margin) {
    if (!zones || !zones.length) return 1;
    var f = (floor == null) ? BK.FG_SAFE.FLOOR : floor;
    var m = (margin == null) ? BK.FG_SAFE.MARGIN : margin;
    var best = 1, i, z, dx, dy, d, k;
    for (i = 0; i < zones.length; i++) {
      z = zones[i];
      if (!z) continue;
      dx = Math.max(z.x - x, 0, x - (z.x + z.w));
      dy = Math.max(z.y - y, 0, y - (z.y + z.h));
      d = Math.sqrt(dx * dx + dy * dy);
      k = d <= 0 ? f : (d >= m ? 1 : f + (1 - f) * (d / m));
      if (k < best) best = k;
    }
    return best;
  };

  /* ③ 화력 리포트 — 이번 판(장 또는 두목 사냥 전체) 가한 피해를 원인별로 5갈래에 배분한다.
     다섯 값의 합 = total (각 사건은 한 갈래에만 들어간다).
       slash 평타·반격(반격 치명타·연환 일섬·쌍격·파죽 등 초식 보정 포함, 비기 몫만 떼어 냄)
       hissatsu 일섬·파진 · exec 처형 일섬
       syn 비기(秘技) — 흑선일섬·파산혈검·일도양단이 베기 피해에 더한 몫
       clash 역투(力鬪) — 역투 승리로 연 대경직 틈에 넣은 베기 피해 */
  BK.FIREPOWER_ROWS = [
    { key: 'slash', label: '평타·반격', color: '#e0cf9f' },
    { key: 'hissatsu', label: '일섬·파진', color: '#e9c075' },
    { key: 'exec', label: '처형 일섬', color: '#d9543a' },
    { key: 'syn', label: '비기(秘技)', color: '#f0b78e' },
    { key: 'clash', label: '역투(力鬪)', color: '#a9c8e0' }
  ];
  BK.newFirepower = function () {
    return { total: 0, slash: 0, hissatsu: 0, exec: 0, syn: 0, clash: 0, maxChain: 0, maxCombo: 0, synProcs: {}, clashWins: 0, parries: 0 };
  };
  BK.ensureFirepower = function (run) {
    if (!run) return null;
    if (!run.fp || typeof run.fp !== 'object') run.fp = BK.newFirepower();
    if (!run.fp.synProcs || typeof run.fp.synProcs !== 'object') run.fp.synProcs = {};
    return run.fp;
  };
  BK.addFirepower = function (run, kind, dmg, opts) {
    if (!run) return null;
    var fp = BK.ensureFirepower(run), o = opts || {};
    var d = Math.max(0, Math.round(Number(dmg) || 0));
    if (o.chain) fp.maxChain = Math.max(fp.maxChain || 0, Math.round(o.chain));
    if (o.combo) fp.maxCombo = Math.max(fp.maxCombo || 0, Math.round(o.combo));
    if (o.parries) fp.parries = (fp.parries || 0) + Math.round(o.parries);   /* v14.0: 이번 판 쳐내기 수 */
    if (!d || (kind !== 'slash' && kind !== 'hissatsu' && kind !== 'exec')) return fp;
    var synPart = Math.max(0, Math.min(d, Math.round(Number(o.synExtra) || 0)));
    var rest = d - synPart;
    fp[kind] += d;
    fp.total += d;
    if (synPart > 0) { fp.syn += synPart; fp[kind] -= synPart; }
    if (o.clash && rest > 0 && kind === 'slash') { fp.clash += rest; fp[kind] -= rest; }
    return fp;
  };
  /* 최대잉여법: 합이 정확히 100(또는 total=0 이면 전부 0)이 되는 정수 백분율 */
  BK.largestRemainderPct = function (values, total) {
    var vals = (values || []).map(function (v) { return Math.max(0, Math.round(Number(v) || 0)); });
    var t = Math.max(0, Math.round(Number(total) || 0));
    if (!t) return vals.map(function () { return 0; });
    var sum = vals.reduce(function (a, b) { return a + b; }, 0) || 1;
    var exact = vals.map(function (v) { return v / sum * 100; });
    var fl = exact.map(function (x) { return Math.floor(x); });
    var left = 100 - fl.reduce(function (a, b) { return a + b; }, 0);
    var order = exact.map(function (x, i) { return { i: i, r: x - Math.floor(x) }; }).sort(function (a, b) { return (b.r - a.r) || (a.i - b.i); });
    for (var k = 0; k < left && k < order.length; k++) fl[order[k].i] += 1;
    return fl;
  };
  BK.firepowerReport = function (fp, activeIds) {
    var f = fp || BK.newFirepower();
    var total = Math.max(0, Math.round(f.total || 0));
    var rows = BK.FIREPOWER_ROWS.map(function (r) { return { key: r.key, label: r.label, color: r.color, value: Math.max(0, Math.round(f[r.key] || 0)) }; });
    var pcts = BK.largestRemainderPct(rows.map(function (r) { return r.value; }), total);
    rows.forEach(function (r, i) { r.pct = pcts[i]; });
    var procs = f.synProcs || {}, seen = {}, syn = [];
    (activeIds || []).forEach(function (id) {
      if (!BK.SYNERGY_BY_ID[id] || seen[id]) return; seen[id] = 1;
      syn.push({ id: id, name: BK.SYNERGY_BY_ID[id].name, hanja: BK.SYNERGY_BY_ID[id].hanja, count: Math.max(0, Math.round(procs[id] || 0)) });
    });
    Object.keys(procs).forEach(function (id) {
      if (!BK.SYNERGY_BY_ID[id] || seen[id] || !(procs[id] > 0)) return; seen[id] = 1;
      syn.push({ id: id, name: BK.SYNERGY_BY_ID[id].name, hanja: BK.SYNERGY_BY_ID[id].hanja, count: Math.max(0, Math.round(procs[id] || 0)) });
    });
    var top = null;
    rows.forEach(function (r) { if (!top || r.value > top.value) top = r; });
    return { total: total, rows: rows, maxChain: Math.max(0, Math.round(f.maxChain || 0)), maxCombo: Math.max(0, Math.round(f.maxCombo || 0)),
      clashWins: Math.max(0, Math.round(f.clashWins || 0)), parries: Math.max(0, Math.round(f.parries || 0)), synergies: syn, topKey: (total > 0 && top) ? top.key : '',
      };
  };

  /* ④ 비기(秘技) 현황판 — 8종 각각의 발동 조건(두 초식의 수련 단계)과 상태:
     done(발동) · near(해금 직전 = 한쪽 極 + 다른 쪽 熟) · part(1/2 진행) · none(미습) */
  BK.synergyBoard = function (run) {
    return BK.synergyStates(run).map(function (s) {
      var tiers = s.req.map(function (r) { return r.tier; });
      var hasTop = tiers.indexOf(3) >= 0, hasSecond = tiers.indexOf(2) >= 0;
      var anyTier = tiers.some(function (t) { return t > 0; });
      var state = s.done ? 'done' : ((hasTop && hasSecond) ? 'near' : (anyTier ? 'part' : 'none'));
      return {
        id: s.id, name: s.name, hanja: s.hanja, read: s.read, short: s.short, desc: s.desc, done: s.done, state: state, doneCount: s.doneCount,
        req: s.req.map(function (r) {
          return { id: r.id, name: r.name, tier: r.tier, need: 3, tierText: r.tier > 0 ? (BK.TIER_NAME[r.tier] + '(' + BK.TIER_HANJA[r.tier] + ')') : '미습' };
        })
      };
    });
  };
  BK.synergyBoardCounts = function (run) {
    var b = BK.synergyBoard(run), c = { done: 0, near: 0, part: 0, none: 0 };
    b.forEach(function (s) { c[s.state] += 1; });
    return c;
  };

  /* ==========================================================================
     v12.6.2: 첫 체험 튜토리얼 — 저장 상태(완료 플래그)와 순수 규칙
     v12.6.3: 반격·공격(빈틈·반격 창·처형 일섬) 안내 + 기(氣) 100% [일섬·파진] 1줄 보강
     · 키 baekin.tutorial.v1 — JSON { v:2, done, perk, attack, qi, clash }
         done  : 본 튜토리얼(타이틀 → 첫 초식 → 첫 3회 예고 체험 → 첫 공격) 완료 또는 건너뛰기
         perk  : 초식 선택 두루마리 1줄 안내를 이미 보여 줬는지 (최초 1회)
         attack: 공격 기회(빈틈·반격 창·처형 일섬) 1줄 안내를 이미 보여 줬는지 (최초 1회 · v12.6.3)
         qi    : 기(氣) 100% [일섬·파진] 1줄 안내를 이미 보여 줬는지 (최초 1회 · v12.6.3)
         clash : 力鬪(역투 · 힘겨루기) 1줄 안내를 이미 보여 줬는지 (최초 1회)
     · v1 저장(done/perk/clash)은 그대로 읽는다 — 없던 attack·qi 는 0 이라 새 1줄만 최초 1회 보인다
     · localStorage 가 막힌 샌드박스(iframe)에서도 예외 없이 동작 — 저장 실패는 조용히 무시
     · 슬로우는 전투 로직을 건드리지 않고 C.gt(게임 시각) 진행 배율만 낮춘다(0.6배)
     ========================================================================== */
  BK.TUT = {
    KEY: 'baekin.tutorial.v1',
    V: 2,
    TRIALS: 3,            /* 첫 체험 예고 횟수 */
    SLOW: 0.6,            /* 체험 예고의 시간 배율(0.55~0.65) */
    GRACE_BONUS_MS: 110,  /* 체험 예고 판정 여유(게임 시각 기준 ms) */
    OPEN_BONUS_MS: 700,   /* 첫 공격 기회(빈틈·반격 창·처형 일섬)의 여유 — 게임 시각 기준 ms (v12.6.3) */
    TEXT: {
      title: '게임 시작을 눌러 첫 결투를 시작하세요.\n스와이프로 쳐내고 베는 1:1 결투!',
      perk: '효과(유형·연계)를 보고 하나 고르세요.\n초식을 모으면 비기가 열립니다.',
      parry: '예고 화살표 방향으로 스와이프 — 쳐내기!',
      parry2: '한 번 더! 화살표 방향으로 스와이프!',
      parry3: '마지막 예고! 화살표 방향으로 스와이프!',
      heavy: '붉은 강타! 막지 말고 짧게 탭해 회피!\n(길게 눌렀다 떼면 파강(破剛))',
      crush: '가드 파괴 강타! 막으면 가드가 깨져요 —\n짧게 탭 회피 · 길게 눌렀다 떼면 파강(破剛)',
      good: '잘했어요! 다음 예고도 그렇게!',
      miss: '괜찮아요 — 다음 예고를 보고 다시 해 보세요!',
      openStagger: '빈틈! 이제 공격 차례 —\n화면을 마구 스와이프해 연속 베기!',
      openCounter: '간발 회피! 반격 창 —\n스와이프하면 첫 베기가 치명타!',
      openExecution: '처형 일섬 찬스! — 적의 균형이 무너졌다!\n화면을 스와이프하거나 버튼을 누르세요!',
      attackGood: '좋아요! 베기 성공 —\n빈틈은 스와이프로 마음껏 베세요!',
      attackExecGood: '처형 일섬 성공!\n큰 타격을 입혔습니다!',
      qi: '기(氣) 100%! [일섬·파진] 버튼을 누르면\n강력한 일격 — 적의 체력을 크게 깎습니다!',
      clash: '力鬪(역투)\n빠르게 연타해 밀어내세요!',
      done: '첫 체험 완료 —\n⚙ 설정에서 언제든 다시 볼 수 있습니다.',
      skip: '건너뛰었습니다 —\n⚙ 설정에서 언제든 다시 볼 수 있습니다.'
    }
  };
  BK.tutDefault = function () { return { v: BK.TUT.V, done: 0, perk: 0, attack: 0, qi: 0, clash: 0 }; };
  BK.tutSanitize = function (o) {
    var d = BK.tutDefault();
    if (!o || typeof o !== 'object') return d;
    d.done = o.done ? 1 : 0;
    d.perk = o.perk ? 1 : 0;
    d.attack = o.attack ? 1 : 0;
    d.qi = o.qi ? 1 : 0;
    d.clash = o.clash ? 1 : 0;
    return d;
  };
  BK.tutLoad = function (storage) {
    try {
      var raw = storage && storage.getItem(BK.TUT.KEY);
      if (!raw) return BK.tutDefault();
      return BK.tutSanitize(JSON.parse(raw));
    } catch (e) { return BK.tutDefault(); }
  };
  BK.tutSave = function (storage, st) {
    try {
      storage.setItem(BK.TUT.KEY, JSON.stringify(BK.tutSanitize(st)));
      return true;
    } catch (e) { return false; }
  };
  BK.tutClear = function (storage) {
    try { storage.removeItem(BK.TUT.KEY); return true; } catch (e) { return false; }
  };
  /* 완료·건너뛰기 — done 플래그를 세운 새 상태 */
  BK.tutComplete = function (st) { var n = BK.tutSanitize(st); n.done = 1; return n; };
  /* 상황형 1줄 노출 표시 — key: 'perk' | 'attack' | 'qi' | 'clash' */
  BK.tutMark = function (st, key) { var n = BK.tutSanitize(st); if (key === 'perk' || key === 'attack' || key === 'qi' || key === 'clash') n[key] = 1; return n; };
  /* 아직 본 튜토리얼을 시작해야 하는지 — 완료 플래그가 없을 때만 */
  BK.tutNeeds = function (st) { return !BK.tutSanitize(st).done; };
  /* 이번 예고(공격 1회)가 체험 대상인지 — 본 튜토리얼 진행 중 & 아직 TRIALS 회 미만 */
  BK.tutHitWanted = function (st, on, doneCount) {
    return !!on && !BK.tutSanitize(st).done && (doneCount || 0) < BK.TUT.TRIALS;
  };
  /* 체험 예고의 시간 배율 — 대상일 때만 SLOW(0.6), 그 밖엔 1 */
  BK.tutTimeScale = function (st, on, doneCount) {
    return BK.tutHitWanted(st, on, doneCount) ? BK.TUT.SLOW : 1;
  };
  /* 체험 예고의 판정 여유 보너스(ms) — 대상일 때만 GRACE_BONUS_MS */
  BK.tutGraceBonus = function (st, on, doneCount) {
    return BK.tutHitWanted(st, on, doneCount) ? BK.TUT.GRACE_BONUS_MS : 0;
  };
  /* 체험 예고 1줄 — idx 0·1·2 / 가드 파괴 강타는 회피·파강, 붉은 강타는 짧게 탭 회피 안내 */
  BK.tutTrialText = function (idx, opts) {
    var T = BK.TUT.TEXT;
    if (opts && opts.crush) return T.crush;
    if (opts && opts.heavy) return T.heavy;
    return (idx || 0) <= 0 ? T.parry : (idx === 1 ? T.parry2 : T.parry3);
  };
  /* 체험 예고 결과가 '잘했어요'인지 — 일반은 쳐내기(parry), 강타·가드 파괴는 회피·파강 */
  BK.tutTrialGood = function (outcome, opts) {
    if (opts && (opts.heavy || opts.crush)) return outcome === 'dodge' || outcome === 'pakang';
    return outcome === 'parry';
  };
  BK.tutResultText = function (outcome, opts) {
    return BK.tutTrialGood(outcome, opts) ? BK.TUT.TEXT.good : BK.TUT.TEXT.miss;
  };
  /* v12.6.3: 공격 기회 1줄 — kind: 'stagger'(빈틈) | 'counter'(반격 창) | 'execution'(처형 일섬) */
  BK.tutOpenText = function (kind) {
    var T = BK.TUT.TEXT;
    if (kind === 'counter') return T.openCounter;
    if (kind === 'execution') return T.openExecution;
    return T.openStagger;
  };
  /* v12.6.3: 공격 성공 1줄 — 처형 일섬은 전용 문구 */
  BK.tutAttackGoodText = function (kind) {
    return kind === 'execution' ? BK.TUT.TEXT.attackExecGood : BK.TUT.TEXT.attackGood;
  };
  /* v12.6.3: 아직 공격 안내를 한 번도 보여 주지 않았을 때만 — 첫 공격 기회 여유 보너스 */
  BK.tutOpenBonus = function (st) {
    return BK.tutSanitize(st).attack ? 0 : BK.TUT.OPEN_BONUS_MS;
  };

  /* ==========================================================================
     v12.7: 고정 패턴 8단계 수련전 — 독립 수련 결투의 순수 규칙·문구·저장 상태
     · 본전(1장 여정)과 완전히 분리된 연습용 런(BK.newPracticeRun)으로만 돈다 — S.save.run·기록·보상 오염 0
     · 8단계 고정 순서: 쳐내기 → 막기 → 회피 → 강타·파강(破剛) → 공격(연속 베기) → 일섬·파진(破陣) → 약탕 → 처형 일섬
     · 키 baekin.practice.v1 — JSON { v:1, done }  (done: 수련전 완료 또는 건너뛰기 — 최초 1회 자동 실행 플래그)
     · localStorage 가 막힌 샌드박스(iframe)에서도 예외 없이 동작 — 저장 실패는 조용히 무시
     · 낯선 한자 단독 표기 금지 — 파강(破剛) · 기(氣) · 일섬·파진(破陣) 처럼 발음·뜻을 병기
     ========================================================================== */
  BK.PRACTICE = {
    KEY: 'baekin.practice.v1',
    V: 1,
    COUNT: 8,
    SLOW: 0.6,             /* 수련 예고의 시간 배율(게임 시각 기준 · 본전 로직 무변) */
    GRACE_BONUS_MS: 110,   /* 수련 예고 판정 여유(게임 시각 기준 ms) */
    EXEC_BONUS_MS: 900,    /* 처형 일섬 창 여유(기본 2000 + 900 = 2.9초) */
    STAGGER_MS: 5200,      /* 5단계 빈틈 창(연속 베기 3회를 넉넉히) */
    SLASH_NEED: 3,         /* 5단계 연속 베기 체험 횟수 */
    HP_SCRAPE: 0.6,        /* 7단계 약탕 체험용 체력 비율(60%) */
    STEP_NAMES: ['쳐내기', '막기', '회피', '강타 · 파강', '공격 · 연속 베기', '일섬 · 파진', '약탕', '처형 일섬'],
    STEPS: [
      { n: 1, key: 'parry',    name: '쳐내기' },
      { n: 2, key: 'block',    name: '막기' },
      { n: 3, key: 'dodge',    name: '회피' },
      { n: 4, key: 'pakang',   name: '강타 · 파강' },
      { n: 5, key: 'attack',   name: '공격 · 연속 베기' },
      { n: 6, key: 'hissatsu', name: '일섬 · 파진' },
      { n: 7, key: 'yangtang', name: '약탕' },
      { n: 8, key: 'exec',     name: '처형 일섬' }
    ],
    /* 단계별 고정 예고 — 1·2는 일반 공격, 3·4는 붉은 강타(회피 · 파강 체험). 피해 0(수련전은 체력 손실 0) */
    HITS: {
      1: { dir: 'R', windup: 900, damage: 0 },                /* 예고 화살표 ← (왼쪽) 방향으로 스와이프 = 쳐내기 */
      2: { dir: 'L', windup: 900, damage: 0 },                /* 오른쪽 화살표 — 길게 눌러 막기 */
      3: { dir: 'R', heavy: true, windup: 1240, damage: 0 },  /* 붉은 강타 — 짧게 탭 회피 */
      4: { dir: 'L', heavy: true, windup: 1240, damage: 0 }   /* 붉은 강타 — 길게 눌렀다 떼기 파강(破剛) */
    },
    TEXT: {
      intro: '수련전 — 여덟 동작을 차례로 익혀 봅시다.\n우상단 [건너뛰기]로 언제든 그만둘 수 있습니다.',
      parry: '1 / 8 쳐내기 — 예고 화살표 방향으로 스와이프!\n{dir} 쓸어 쳐내 보세요.',
      block: '2 / 8 막기 — 예고에 맞춰 화면을 길게 누르세요.\n4분면 아무 곳이나 0.2초 이상 꾹 누르면 막기!',
      dodge: '3 / 8 회피 — 붉은 강타는 막지 말고 피하세요!\n4분면을 짧게 탭하면 회피!',
      pakang: '4 / 8 강타 · 파강(破剛) — 붉은 강타에 길게 눌렀다가\n예고가 끝나는 순간 손을 떼면 파강(破剛)!',
      attack: '5 / 8 공격 — 빈틈이 열렸습니다!\n화면을 마구 스와이프해 연속 베기!',
      attackCount: '5 / 8 공격 — 연속 베기 {n} / {need}!\n화면을 마구 스와이프!',
      hissatsu: '6 / 8 일섬 · 파진(破陣) — 기(氣) 100% 자동 충전!\n[일섬·파진] 버튼을 눌러 발동해 보세요.',
      yangtang: '7 / 8 약탕 — 연습용 스침으로 체력이 60%가 되었습니다.\n[약탕] 버튼을 눌러 회복해 보세요.',
      exec: '8 / 8 처형 일섬 — 적의 균형이 무너졌습니다!\n화면을 스와이프하거나 [처형 일섬] 버튼으로 마무리!',
      retryParry: '괜찮아요 — 화살표 방향으로 다시 쳐내 보세요!',
      retryParryDir: '방향이 달랐어요 — 화살표 방향으로 다시!',
      retryParryInput: '이번엔 스와이프로 쳐내기! 화살표 방향으로 쓸어 보세요.',
      retryBlock: '이번엔 막기! 화면을 0.2초 이상 길게 누르고 있어 보세요.',
      retryDodge: '붉은 강타는 짧게 탭! 4분면을 톡 치듯 눌러 피하세요.',
      retryPakang: '파강(破剛)은 길게 눌렀다가 예고가 끝나는 순간 손을 떼는 것!',
      retryAttack: '빈틈이 닫혔어요 — 다시 열리면 화면을 스와이프해 베어 보세요!',
      retryExec: '처형 일섬은 화면 스와이프 또는 [처형 일섬] 버튼! 다시 해 보세요.',
      good1: '좋아요! 쳐내기 성공 — 다음은 막기!',
      good2: '좋아요! 막기 성공 — 다음은 회피!',
      good3: '좋아요! 회피 성공 — 다음은 강타 · 파강(破剛)!',
      good4: '좋아요! 파강(破剛) 성공 — 다음은 공격!',
      good5: '좋아요! 연속 베기 성공 — 다음은 일섬 · 파진(破陣)!',
      good6: '일섬 · 파진(破陣) 성공 — 다음은 약탕!',
      good7: '약탕으로 체력을 회복했습니다 — 다음은 처형 일섬!',
      good8: '처형 일섬 성공! 여덟 동작을 모두 익혔습니다!',
      done: '수련전 완료 — ⚙ 설정에서 언제든 다시 볼 수 있습니다.',
      skip: '수련전을 건너뛰었습니다 — ⚙ 설정에서 언제든 다시 볼 수 있습니다.'
    },
    /* 전투 하단 1줄 힌트(단계별) */
    HINTS: {
      parry: '화살표 방향으로 <b>스와이프</b> = 쳐내기!',
      block: '화면을 <b>길게 누르기</b>(0.2초+) = 막기!',
      dodge: '붉은 강타 — 4분면 <b>짧게 탭</b> = 회피!',
      pakang: '붉은 강타 — <b>길게 눌렀다 떼기</b> = 파강(破剛)!',
      attack: '빈틈! <b>연속 베기</b> — 화면을 마구 스와이프!',
      hissatsu: '기(氣) 100% — <b>[일섬·파진]</b> 버튼을 누르세요!',
      yangtang: '체력이 줄었다 — <b>[약탕]</b> 버튼을 눌러 회복!',
      exec: '<b>처형 일섬!</b> 스와이프 또는 [처형 일섬] 버튼',
      wait: '수련전 — 다음 동작을 기다리는 중'
    }
  };
  BK.prDefault = function () { return { v: BK.PRACTICE.V, done: 0 }; };
  BK.prSanitize = function (o) {
    var d = BK.prDefault();
    if (!o || typeof o !== 'object') return d;
    d.done = o.done ? 1 : 0;
    return d;
  };
  BK.prLoad = function (storage) {
    try {
      var raw = storage && storage.getItem(BK.PRACTICE.KEY);
      if (!raw) return BK.prDefault();
      return BK.prSanitize(JSON.parse(raw));
    } catch (e) { return BK.prDefault(); }
  };
  BK.prSave = function (storage, st) {
    try {
      storage.setItem(BK.PRACTICE.KEY, JSON.stringify(BK.prSanitize(st)));
      return true;
    } catch (e) { return false; }
  };
  BK.prClear = function (storage) {
    try { storage.removeItem(BK.PRACTICE.KEY); return true; } catch (e) { return false; }
  };
  BK.prComplete = function (st) { var n = BK.prSanitize(st); n.done = 1; return n; };
  BK.prNeeds = function (st) { return !BK.prSanitize(st).done; };
  BK.prStep = function (n) { return BK.PRACTICE.STEPS[(Number(n) || 1) - 1] || BK.PRACTICE.STEPS[0]; };
  BK.prKey = function (n) { return BK.prStep(n).key; };
  /* 단계 안내 문구 — {dir} 는 화살표(스와이프) 방향, {n}/{need} 는 연속 베기 횟수 */
  BK.prText = function (key, info) {
    var T = BK.PRACTICE.TEXT, o = info || {};
    if (key === 'parry') return String(T.parry).replace('{dir}', BK.REQ_TEXT[o.req || 'L'] || '왼쪽으로');
    if (key === 'attackCount') return String(T.attackCount).replace('{n}', String(o.n == null ? 0 : o.n)).replace('{need}', String(o.need == null ? BK.PRACTICE.SLASH_NEED : o.need));
    if (key === 'attack' && o.n != null) return String(T.attackCount).replace('{n}', String(o.n)).replace('{need}', String(o.need == null ? BK.PRACTICE.SLASH_NEED : o.need));
    return T[key] || T.intro;
  };
  BK.prHint = function (key) { return BK.PRACTICE.HINTS[key] || BK.PRACTICE.HINTS.wait; };
  /* 실패 코칭 1줄 — 같은 단계를 부드럽게 다시 시도 */
  BK.prRetryText = function (key, outcome) {
    var T = BK.PRACTICE.TEXT;
    if (key === 'parry') {
      if (outcome === 'parryfail') return T.retryParryDir;
      if (outcome === 'dodge' || outcome === 'block' || outcome === 'guardbreak') return T.retryParryInput;
      return T.retryParry;
    }
    if (key === 'block') return T.retryBlock;
    if (key === 'dodge') return T.retryDodge;
    if (key === 'pakang') return T.retryPakang;
    if (key === 'attack') return T.retryAttack;
    if (key === 'exec') return T.retryExec;
    return T.retryParry;
  };
  /* 단계 통과 1줄 — good1 ~ good8 */
  BK.prGoodText = function (step) { return BK.PRACTICE.TEXT['good' + step] || BK.PRACTICE.TEXT.good8; };
  /* 수련전 전용 런 — 본전 저장(S.save.run)과 완전히 분리된 새 객체. 명검은 지금 장착한 것을 그대로 쓴다 */
  BK.newPracticeRun = function (weaponId) {
    var r = BK.newRun(1);
    r.weapon = BK.canonWeaponId(weaponId) || 'hwando';
    r.maxHp = BK.maxHpOf(r);   /* v13.1: 고려 무장 +20 체력 */
    r.guard = BK.guardMaxOf(r);
    r.hp = r.maxHp;
    r.qi = 0;
    r.yangtang = BK.YANGTANG_MAX; r.yangtangMax = BK.YANGTANG_MAX;
    r.stage = 1;
    r.practice = true;
    return r;
  };

  global.BK = BK;

})(typeof window !== 'undefined' ? window : globalThis);

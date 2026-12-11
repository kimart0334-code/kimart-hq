/* ============================================================
   KIMART HQ · CLASSIFIED OPS — app
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const LS_CHECKS = 'kimart_hq_checks_v1';
  const LS_MEMO = 'kimart_hq_memo_v1';

  /* ---------- storage helpers ---------- */
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- KST time helpers ---------- */
  const KST_PARTS = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  function kstNow() {
    const parts = KST_PARTS.formatToParts(new Date());
    const get = (t) => Number(parts.find((p) => p.type === t).value);
    return { h: get('hour') % 24, m: get('minute'), s: get('second') };
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  /* ---------- deadline ---------- */
  const KST_DATE = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });

  function kstDayStamp(date) {
    const parts = KST_DATE.formatToParts(date || new Date());
    const get = (t) => Number(parts.find((p) => p.type === t).value);
    return Date.UTC(get('year'), get('month') - 1, get('day'));
  }

  function deadlineText() {
    const target = kstDayStamp(new Date(HQ_META.deadline.date + 'T12:00:00+09:00'));
    const today = kstDayStamp(new Date());
    const days = Math.round((target - today) / 86400000);
    if (days < 0) return { text: '마감', days: days };
    if (days === 0) return { text: 'D-DAY', days: 0 };
    return { text: 'D-' + days, days: days };
  }

  /* ---------- header ---------- */
  function initHeader() {
    const stageEl = $('#stagePill');
    if (stageEl) {
      stageEl.innerHTML =
        '<span class="st-no">지금 단계</span>' +
        HQ_META.stage.no + '단계 · ' + HQ_META.stage.name;
    }

    const dl = deadlineText();
    const urgent = $('#ddPill');
    if (urgent) {
      urgent.innerHTML =
        '<span class="pulse"></span><span class="st-no">가장 급한 일</span><b>' + dl.text + '</b>' +
        HQ_META.deadline.label + ' <em>(' +
        HQ_META.deadline.date.slice(5).replace('-', '/') + ')</em>';
    }

    tickClock();
    setInterval(tickClock, 1000);
  }

  function renderAdpost() {
    const el = $('#adpostBar');
    if (!el) return;
    const ap = HQ_META.adpost;
    if (!ap) return;
    let html = '<div class="ap-main"><span class="ap-label">블로그 애드포스트까지 (목표 ' + ap.target + '개)</span>';
    ap.blogs.forEach((b) => {
      const pct = Math.min(100, Math.round((b.count / ap.target) * 100));
      html +=
        '<span class="ap-blog"><span class="ap-name">' + b.name + '</span>' +
        '<span class="ap-count"><b>' + b.count + '</b>/' + ap.target + '개</span>' +
        '<span class="ap-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="ap-today">' + (b.today || 0) + '</span>' +
        '<span class="ap-nb">' + (b.nbTotal == null ? '(이웃 -/-)' : '(이웃 <b>' + (b.nbToday || 0) + '</b>/<b>' + b.nbTotal + '</b>)') + '</span></span>';
    });
    html += '</div><div class="ap-side">';
    DIVISIONS.filter((d) => d.id !== 'div-01' && d.id !== 'div-02').forEach((d) => {
      const val = d.progress
        ? '<span class="ap-slot-val">' + d.progress.value + '/' + d.progress.max + d.progress.unit + '</span>'
        : '<span class="ap-slot-val st">' + d.status + '</span>';
      html +=
        '<button type="button" class="ap-slot" data-open="' + d.id + '">' +
        '<span class="ap-slot-name">' + d.name + '</span>' + val + '</button>';
    });
    html += '</div>';
    el.innerHTML = html;
    el.querySelectorAll('[data-open]').forEach((slot) => {
      slot.addEventListener('click', () => openEntry(slot.dataset.open));
    });
  }

  function renderDrafts() {
    const el = $('#draftBar');
    if (!el) return;
    const d = HQ_META.drafts;
    if (!d) return;
    let html = '<span class="ap-label">임시저장 (발행 대기)</span>';
    d.blogs.forEach((b) => {
      html +=
        '<span class="ap-blog"><span class="ap-name">' + b.name + '</span>' +
        '<span class="ap-count"><b>' + b.count + '</b>개</span></span>';
    });
    el.innerHTML = html;
  }

  const SOS_WAKE_MUSE = 'https://muse.ai';
  const SOS_WAKE_SLACK_INST = 'https://w1795696439-2ys587696.slack.com/archives/C0CME8XJN3W';
  const SOS_CMDS = [
    ['컬렉션을 먹거리', 'muse', SOS_WAKE_MUSE, '상황실 지시: 못산템 컬렉션을 먹거리·살림템 위주로 교체해줘. 뷰티 3종(아쿠아 쌀 폼클렌저, 아누아 PDRN 세럼, 아누아 어성초 토너)은 정리 후보로 보고, 블로그 글로 쓸 수 있는 먹거리·살림템으로 교체 후보를 골라서 보여줘.'],
    ['벌집 샤워타올 후기 글', 'muse', SOS_WAKE_MUSE, '상황실 지시: 벌집 샤워타올 후기 글(테디) 기획안부터 만들어줘. 진행되면 크리에이터샵 링크 연결까지 챙겨줘.'],
    ['불닭·비비고 만두 세트 글', 'muse', SOS_WAKE_MUSE, '상황실 지시: 불닭·비비고 만두 세트 글(모카) 기획안부터 만들어줘. 크리에이터샵 링크 연결까지 챙겨줘.'],
    ['인스타·스레드에 못산템 컬렉션 소개', 'pickle', SOS_WAKE_SLACK_INST, '[피클오더] 상황실 못산템 건: 인스타·스레드에 못산템 컬렉션 소개 올려줘. 샵 주소 https://cshop.naver.com/mokashop 포함해서.'],
    ['클립마다 쇼핑 커넥트 태그', 'muse', SOS_WAKE_MUSE, '상황실 지시: 앞으로 클립 만들 때마다 쇼핑 커넥트 태그 다는 걸 제작 체크리스트에 넣어줘.']
  ];

  function sosCmdFor(label) {
    for (let i = 0; i < SOS_CMDS.length; i++) {
      if (label.indexOf(SOS_CMDS[i][0]) !== -1) return { owner: SOS_CMDS[i][1], wake: SOS_CMDS[i][2], cmd: SOS_CMDS[i][3] };
    }
    return { owner: 'muse', wake: SOS_WAKE_MUSE, cmd: '상황실 지시: ' + label + ' — 이거 진행해줘.' };
  }

  function sosToast(msg) {
    let t = document.getElementById('sosToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'sosToast';
      t.className = 'sos-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function sosCopy(text, btn, opts) {
    opts = opts || {};
    const isPickle = btn && btn.getAttribute('data-owner') === 'pickle';
    const done = () => {
      sosToast(opts.doneMsg || (isPickle
        ? '피클 지시문 복사 + 슬랙 채널을 열었어요 — 거기에 붙여넣으면 피클이 받아요'
        : '지시문 복사 + 뮤즈 채팅을 열었어요 — 붙여넣으면 바로 시작해요'));
      if (btn) {
        const old = btn.textContent;
        btn.textContent = '✓';
        setTimeout(() => { btn.textContent = old; }, 1600);
      }
    };
    const fail = () => {
      // 자동 복사가 끝내 실패하면 지시문 전체를 모달로 띄워 길게 눌러 복사할 수 있게 한다 (opts.manual 지정 시)
      if (opts.manual) sosShowCmdModal(text);
      else sosToast('복사가 안 됐어요 — 채팅에 직접 적어주세요');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => sosFallbackCopy(text, done, fail));
    } else {
      sosFallbackCopy(text, done, fail);
    }
  }

  function sosFallbackCopy(text, done, fail) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (ok) done();
    else if (fail) fail();
    else sosToast('복사가 안 됐어요 — 채팅에 직접 적어주세요');
  }

  function sosShowCmdModal(text) {
    let m = document.getElementById('cmdModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'cmdModal';
      m.className = 'cmd-modal';
      m.innerHTML =
        '<div class="cmd-modal-panel">' +
        '<div class="cmd-modal-title">복사가 자동으로 안 됐어요</div>' +
        '<div class="cmd-modal-desc">아래 지시문을 길게 눌러 전체 복사한 뒤, 뮤즈 채팅에 붙여넣어 주세요.</div>' +
        '<textarea class="cmd-modal-text" readonly aria-label="실행 지시문"></textarea>' +
        '<button type="button" class="cmd-modal-close">닫기</button>' +
        '</div>';
      document.body.appendChild(m);
      m.addEventListener('click', (ev) => {
        if (ev.target === m || (ev.target && ev.target.classList && ev.target.classList.contains('cmd-modal-close'))) {
          m.classList.remove('show');
        }
      });
      const ta0 = m.querySelector('.cmd-modal-text');
      if (ta0) ta0.addEventListener('click', () => { ta0.select(); });
    }
    const ta = m.querySelector('.cmd-modal-text');
    if (ta) ta.value = text;
    m.classList.add('show');
    sosToast('복사가 안 돼서 지시문을 화면에 띄웠어요 — 길게 눌러 복사해 주세요');
  }

  // 게이지 소재 발행 등 다른 섹션에서도 복사 실패 시 같은 수동 복사 모달을 재사용할 수 있게 공개한다
  window.hqShowCmdModal = sosShowCmdModal;

  function renderSos() {
    const el = $('#sosBar');
    if (!el) return;
    const m = HQ_META.motsantem;
    if (!m) return;
    let html =
      '<span class="sos-label">못산템 긴급 방안</span>' +
      '<span class="sos-count">판매 <b>' + m.sales + '</b>/' + m.target + '건 · 12/10 종료</span>' +
      (m.actions.length > 3 ? '<button type="button" class="sos-more" id="sosMoreBtn">펼치기 (' + (m.actions.length - 3) + '개 더)</button>' : '') +
      '<span class="sos-actions">';
    const chipHtml = (a) => {
      const c = sosCmdFor(a);
      const who = c.owner === 'pickle' ? '피클' : '뮤즈';
      return '<span class="sos-chip"><span class="sos-text">' + a + '</span>' +
        '<button type="button" class="sos-run ' + c.owner + '" data-owner="' + c.owner + '" data-wake="' + c.wake + '" data-cmd="' +
        c.cmd.replace(/"/g, '&quot;') +
        '" aria-label="' + who + ' 실행 지시 복사">▶ ' + who + '</button></span>';
    };
    const MAX_SHOW = 3;
    m.actions.slice(0, MAX_SHOW).forEach((a) => { html += chipHtml(a); });
    html += '</span>';
    if (m.actions.length > MAX_SHOW) {
      html += '<span class="sos-actions sos-extra" id="sosExtra" style="display:none;">';
      m.actions.slice(MAX_SHOW).forEach((a) => { html += chipHtml(a); });
      html += '</span>';
    }
    el.innerHTML = html;
    el.onclick = (ev) => {
      if (ev.target && ev.target.id === 'sosMoreBtn') {
        const extra = document.getElementById('sosExtra');
        if (extra.style.display === 'none') { extra.style.display = 'flex'; ev.target.textContent = '접기'; }
        else { extra.style.display = 'none'; ev.target.textContent = '펼치기 (' + (m.actions.length - MAX_SHOW) + '개 더)'; }
        return;
      }
      const btn = ev.target.closest ? ev.target.closest('.sos-run') : null;
      if (btn) {
        const wake = btn.getAttribute('data-wake');
        if (wake) window.open(wake, '_blank');
        sosCopy(btn.getAttribute('data-cmd'), btn);
      }
    };
  }

  const HOT_CMDS = [
    ['불오징어집', '상황실 지시: 불오징어집 실물 후기 건 — 11/30 출시 당일 일정 체크하고, 실물 사진·감상 받으면 바로 후기 원고 쓸 수 있게 준비해줘.'],
    ['헬로키티 하트 티라미수', '상황실 지시: 12/9 세븐일레븐 헬로키티 하트 티라미수 2종 기획안 만들어줘. 벤치마킹 후킹 포인트 포함해서.'],
    ['딸기 샌드위치', '상황실 지시: 12월 중순 딸기 샌드위치·딸기 디저트 신상 기획안 만들어줘. 출시일 확인부터 해줘.'],
    ['크리스마스 케이크', '상황실 지시: 크리스마스 케이크·한정 메뉴 예약 기획안 만들어줘. 12월 초부터 움직이게 일정도 잡아줘.'],
    ['건강검진', '상황실 지시: 호야 연말 건강검진 몰림·독감 예방접종 기획안 만들어줘. 세부 주제는 같이 상의해서 정하자.'],
    ['겨울 살림템', '상황실 지시: 테디 겨울 살림템·난방·손난로 후기 기획안 만들어줘. 손난로 임시저장 글 상태부터 확인해줘.']
  ];

  function hotCmdFor(label) {
    for (let i = 0; i < HOT_CMDS.length; i++) {
      if (label.indexOf(HOT_CMDS[i][0]) !== -1) {
        return HOT_CMDS[i][1] + ' (필수: 공식 출처·실측 팩트 검증 후 작성, 네이버 로그인·계정 전환 전엔 반드시 원장님 사전 허락 받기)';
      }
    }
    return '상황실 지시: 「' + label + '」 공식 출처·1p 실측 팩트 확인 후 원고 작성해줘. (필수: 네이버 로그인·계정 전환 전엔 반드시 원장님 사전 허락 먼저 받기)';
  }

  function renderHot() {
    const el = $('#hotBar');
    if (!el) return;
    let html = '';

    /* 1) 이달의 선점 + 오늘의 SNS 화제 (3+3) */
    const h = HQ_META.hotTopics;
    if (h && h.topics && h.topics.length) {
      html +=
        '<span class="hot-label">이달의 선점 (' + h.month + ') · 오늘의 SNS 화제' + (h.updatedAt ? ' · ' + h.updatedAt : '') + '</span>' +
        '<span class="hot-actions">';
      h.topics.slice(0, 6).forEach((t) => {
        html += '<span class="hot-chip"><span class="hot-text">' + t + '</span>' +
          '<button type="button" class="hot-run" data-owner="muse" data-wake="' + SOS_WAKE_MUSE + '" data-cmd="' +
          hotCmdFor(t).replace(/"/g, '&quot;') +
          '" aria-label="뮤즈 실행 지시 복사">▶ 뮤즈</button></span>';
      });
      html += '</span>';
    }

    /* 2) 소재 레이더 — 선점 카드 아래에 함께 쌓습니다. */
    const r = HQ_META.radar;
    if (r && r.items && r.items.length) {
      html +=
        '<span class="hot-label">소재 레이더 · ' + r.updated + ' 갱신</span>' +
        '<span class="hot-actions">';
      r.items.slice(0, 4).forEach((it) => {
        const cmd = '상황실 지시: 소재 레이더 카드로 ' + it.blog + ' 블로그 기획안 만들어줘. 제목 후보: 「' + it.title + '」 근거 기사(' + it.src + '): ' + it.url + ' — 팩트는 공식 출처로 검증하고, 후킹 8점 이상으로 다듬어서 보고해줘.';
        html += '<span class="hot-chip"><span class="hot-text radar-text" data-url="' + it.url + '">[' + it.blog + '] ' + it.title + '<br><small>' + it.why + ' · ' + it.src + '</small></span>' +
          '<button type="button" class="hot-run" data-owner="muse" data-wake="' + SOS_WAKE_MUSE + '" data-cmd="' +
          cmd.replace(/"/g, '&quot;') +
          '" aria-label="뮤즈 실행 지시 복사">▶ 뮤즈</button></span>';
      });
      html += '</span>';
    }

    if (!html) return;
    el.innerHTML = html;
    el.onclick = (ev) => {
      const link = ev.target.closest ? ev.target.closest('.radar-text') : null;
      if (link) { window.open(link.getAttribute('data-url'), '_blank'); return; }
      const btn = ev.target.closest ? ev.target.closest('.hot-run') : null;
      if (btn) {
        const wake = btn.getAttribute('data-wake');
        if (wake) window.open(wake, '_blank');
        sosCopy(btn.getAttribute('data-cmd'), btn);
      }
    };
  }

  function renderSignal() {
    const el = $('#signalBar');
    if (!el) return;
    const sig = HQ_META.signal;
    if (!sig) return;
    el.dataset.lamp = sig.lamp || 'yellow';
    el.innerHTML =
      '<span class="sig-lamp"></span>' +
      '<span class="sig-label">오늘 한 일</span>' +
      '<span class="sig-text">' + sig.text + '</span>';
  }

  function tickClock() {
    const el = $('#clock');
    if (!el) return;
    const t = kstNow();
    el.innerHTML = pad(t.h) + ':' + pad(t.m) + ':' + pad(t.s) + '<span>KST</span>';
  }

  /* ---------- J.A.R.V.I.S. core hero ---------- */
  function renderJarvisCore() {
    const t = kstNow();
    const greetEl = $('#jcGreet');
    if (greetEl) {
      let word = '좋은 아침입니다';
      if (t.h >= 11 && t.h < 14) word = '좋은 점심입니다';
      else if (t.h >= 14 && t.h < 18) word = '좋은 오후입니다';
      else if (t.h >= 18 && t.h < 23) word = '좋은 저녁입니다';
      else if (t.h >= 23 || t.h < 5) word = '편안한 밤입니다';
      greetEl.innerHTML = word + ', <span class="jc-name">걱정원장님</span>.';
    }

    const blogs = (HQ_META.adpost && HQ_META.adpost.blogs) || [];
    const total = blogs.reduce((s, b) => s + (Number(b.count) || 0), 0);

    const blogEl = $('#jcBlog');
    if (blogEl && blogs.length) blogEl.textContent = String(total);

    const ddEl = $('#jcDday');
    if (ddEl) ddEl.textContent = deadlineText().text;

    const flow = DIVISIONS.find((d) => d.progress && d.progress.sub && /Flow/.test(d.progress.sub));
    const flowMatch = flow && flow.progress.sub.match(/(\d+)\s*\/\s*(\d+)/);
    const flowEl = $('#jcFlow');
    if (flowEl && flowMatch) flowEl.textContent = flowMatch[1] + '/' + flowMatch[2];

    /* 4번째 칩 — 누적 신청 건수 (체험단 탭 '누적 신청' 카드와 같은 데이터) */
    const appsChip = $('#jcApps');
    const appsValEl = $('#jcAppsVal');
    if (appsValEl) {
      const apps = (HQ_EXPERIENCE && HQ_EXPERIENCE.applications) || null;
      const kpiApps = HQ_EXPERIENCE && HQ_EXPERIENCE.kpi
        ? (HQ_EXPERIENCE.kpi.find((k) => k.key === 'apps') || {}).value
        : null;
      appsValEl.textContent = String((apps && apps.length) || kpiApps || 0);
    }
    if (appsChip && appsValEl) {
      appsChip.setAttribute('aria-label', '누적 신청 ' + appsValEl.textContent + '건 내역 열기');
    }

    /* 우측 SYSTEM STATUS 바 */
    const setBar = (barId, valId, value, max) => {
      const bar = $('#' + barId);
      const val = $('#' + valId);
      const pct = max ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
      if (bar) bar.style.width = pct + '%';
      if (val) val.textContent = value + '/' + max;
    };
    const adTarget = (HQ_META.adpost && HQ_META.adpost.target) || 50;
    if (blogs.length) setBar('jcBarBlog', 'jcValBlog', total, adTarget * blogs.length);
    const sale = (HQ_META.motsantem && HQ_META.motsantem.sales) || 0;
    const saleMax = (HQ_META.motsantem && HQ_META.motsantem.target) || 1;
    setBar('jcBarSale', 'jcValSale', sale, saleMax);
    if (flowMatch) setBar('jcBarFlow', 'jcValFlow', Number(flowMatch[1]), Number(flowMatch[2]));

    const syncEl = $('#jcSync');
    const upd = (HQ_META.adpost && HQ_META.adpost.updated) || '';
    const dm = upd.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (syncEl && dm) syncEl.textContent = 'DATA SYNC · ' + dm[2] + '/' + dm[3];

    const subEl = $('#jcSub');
    if (subEl) {
      const activeDiv = DIVISIONS.filter((d) => d.status === '가동 중').length;
      const pausedDiv = DIVISIONS.filter((d) => d.status === '보류').length;
      subEl.textContent =
        '작전 국 ' + DIVISIONS.length + '개 · 가동 ' + activeDiv + '개' +
        (pausedDiv ? ' · 보류 ' + pausedDiv + '개' : '');
    }
  }

  /* ---------- map ---------- */
  function renderMap() {
    const wrap = $('#mapWrap');
    if (!wrap) return;

    const frag = document.createDocumentFragment();

    DIVISIONS.forEach((d) => {
      if (!d.spot) return;
      frag.appendChild(makeHotspot(d, 'div'));
    });
    ROOMS.forEach((r) => {
      if (!r.spot) return;
      frag.appendChild(makeHotspot(r, 'room'));
    });

    wrap.appendChild(frag);
  }

  function makeHotspot(item, kind) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot';
    btn.dataset.kind = kind;
    btn.dataset.open = item.id;
    btn.style.setProperty('--x', (item.spot ? item.spot.x : 50) + '%');
    btn.style.setProperty('--y', (item.spot ? item.spot.y : 50) + '%');
    btn.setAttribute('aria-label', item.code + ' ' + item.name + ' 상세 열기');

    const num = item.num || (kind === 'room' ? '' : '');
    const inner = item.avatar
      ? '<img class="hk-avatar" src="' + item.avatar + '" alt="' + item.name + '">'
      : (item.emblem || num);
    const shortLabel = item.pinLabel || item.name;
    let stateHtml = '';
    if (item.agentState === 'working') {
      stateHtml = '<span class="hk-gauge" aria-label="작업 중"><span class="hk-gauge-fill"></span></span>';
    } else if (kind === 'div') {
      const now = kstNow();
      const nowMin = now.h * 60 + now.m;
      let nextTime = null;
      let bestMin = Infinity;
      (item.times || []).forEach((tStr) => {
        const matches = tStr.match(/\b(\d{2}:\d{2})\b/g);
        if (!matches) return;
        matches.forEach((hm) => {
          const m = timeToMinutes(hm);
          if (m !== null && m > nowMin && m < bestMin) {
            bestMin = m;
            nextTime = hm;
          }
        });
      });
      if (nextTime) {
        stateHtml = '<span class="hk-next" aria-label="다음 예정">' + nextTime + '</span>';
      } else if (item.agentState === 'sleeping') {
        stateHtml = '<span class="hk-zzz" aria-label="쉬는 중">zZ</span>';
      }
    }
    btn.innerHTML =
      stateHtml +
      '<span class="hk-label">' + shortLabel + '</span>' +
      '<span class="hk-code">' + item.code + '</span>';

    btn.addEventListener('click', () => openEntry(item.id));
    return btn;
  }

  /* ---------- division cards ---------- */
  function renderCards() {
    const grid = $('#divGrid');
    if (!grid) return;

    const all = DIVISIONS.concat(ROOMS);
    grid.innerHTML = all
      .map((d) => {
        const isRoom = !!d.goto;
        const kind = isRoom ? 'room' : 'div';
        const dotClass = (d.status === '준비 중' || d.status === '보류') ? 'status-dot warn' : 'status-dot';
        let bar = '';
        if (d.progress) {
          const pct = Math.round((d.progress.value / d.progress.max) * 100);
          const subLine = d.progress.sub
            ? '<div style="font-size:10.5px;color:#38BDF8;margin-top:4px;text-align:right">' + d.progress.sub + '</div>'
            : '';
          bar =
            '<div class="dc-bar-label" style="font-size:10.5px;color:#9FB3CE;margin-top:8px;margin-bottom:3px;display:flex;justify-content:space-between"><span>' +
            d.progress.label + '</span><span style="color:#E2B857;font-weight:700">' +
            d.progress.value + '/' + d.progress.max + d.progress.unit +
            '</span></div>' +
            '<div class="dc-bar" style="margin-top:0"><div class="track"><div class="fill" style="width:' +
            Math.max(2, pct) + '%"></div></div></div>' +
            subLine;
        }
        return (
          '<button type="button" class="div-card" data-kind="' + kind +
          '" data-open="' + d.id + '">' +
          '<div class="dc-top">' +
          '<span class="dc-code">' + d.code + '</span>' +
          '<span class="' + dotClass + '"></span>' +
          '<span class="dc-name">' + d.name + '</span>' +
          '<span class="dc-en">' + d.en + '</span>' +
          '</div>' +
          '<div class="dc-sum">' + d.summary + '</div>' +
          bar +
          '</button>'
        );
      })
      .join('');

    grid.querySelectorAll('[data-open]').forEach((el) => {
      el.addEventListener('click', () => openEntry(el.dataset.open));
    });
  }

  /* ---------- schedule ---------- */
  function timeToMinutes(t) {
    if (!/^\d{2}:\d{2}$/.test(t)) return null;
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  }

  function nextScheduleIndex() {
    const now = kstNow();
    const nowMin = now.h * 60 + now.m;
    let best = -1;
    let bestVal = Infinity;
    SCHEDULE.forEach((s, i) => {
      const m = timeToMinutes(s.t);
      if (m === null) return;
      if (m > nowMin && m < bestVal) {
        bestVal = m;
        best = i;
      }
    });
    if (best === -1) {
      // nothing left today → first timed entry tomorrow
      SCHEDULE.forEach((s, i) => {
        const m = timeToMinutes(s.t);
        if (m !== null && m < bestVal) {
          bestVal = m;
          best = i;
        }
      });
      return { index: best, tomorrow: true };
    }
    return { index: best, tomorrow: false };
  }

  function divById(id) {
    return DIVISIONS.find((d) => d.id === id) || null;
  }

  function renderNextOp() {
    const el = $('#nextOp');
    if (!el) return;
    const nx = nextScheduleIndex();
    const s = SCHEDULE[nx.index];
    if (!s) return;
    el.innerHTML =
      '<span class="nx-k">NEXT</span>' +
      '<b>' + (nx.tomorrow ? '내일 ' : '') + s.t + '</b>' +
      '<span class="nx-t">' + s.title + '</span>';
  }

  function renderSchedule() {
    const list = $('#tlList');
    if (!list) return;

    const nx = nextScheduleIndex();
    const now = kstNow();

    list.innerHTML = SCHEDULE.map((s, i) => {
      const div = divById(s.div);
      const isNext = i === nx.index;
      const modeClass =
        s.mode === '원장님' ? 'warn' : s.mode === '예약' ? 'cyan' : 'ok';
      return (
        '<div class="tl-item' + (isNext ? ' is-next' : '') + '">' +
        '<div class="tl-top">' +
        '<span class="tl-time">' + s.t + '</span>' +
        '<span class="tl-title">' + s.title + '</span>' +
        (isNext ? '<span class="next-badge">UP NEXT</span>' : '') +
        '</div>' +
        '<div class="tl-meta">' +
        (div ? '<span class="chip">' + div.code + ' ' + div.name + '</span>' : '') +
        '<span class="chip ' + modeClass + '">' + s.mode + '</span>' +
        (s.note ? '<span class="tl-note">' + s.note + '</span>' : '') +
        '</div>' +
        '</div>'
      );
    }).join('');

    const sum = $('#schedSummary');
    if (sum) {
      const timed = SCHEDULE.filter((s) => timeToMinutes(s.t) !== null).length;
      const auto = SCHEDULE.filter((s) => s.mode === '자동').length;
      const owner = SCHEDULE.filter((s) => s.mode === '원장님').length;
      sum.innerHTML =
        stat('시각 고정', timed, '건') +
        stat('자동 처리', auto, '건') +
        stat('원장님 컨펌', owner, '건');
    }

    const nowLine = $('#nowLine');
    if (nowLine) {
      nowLine.textContent =
        '지금 ' + pad(now.h) + ':' + pad(now.m) + ' KST · ' +
        (SCHEDULE[nx.index]
          ? (nx.tomorrow ? '다음 가동은 내일 ' : '다음 가동은 ') +
            SCHEDULE[nx.index].t + ' ' + SCHEDULE[nx.index].title
          : '오늘 가동 종료');
    }
  }

  function stat(k, v, unit) {
    return (
      '<div class="stat"><div class="k">' + k + '</div>' +
      '<div class="v">' + v + '<small>' + unit + '</small></div></div>'
    );
  }

  /* ---------- lounge ---------- */
  function renderLounge() {
    const rm = $('#roadmap');
    if (rm) {
      rm.innerHTML = ROADMAP.map((r, i) => {
        const last = i === ROADMAP.length - 1;
        return (
          '<div class="rm-item ' + (r.state === 'now' ? 'now' : '') + '">' +
          '<div class="rm-rail"><div class="rm-no">' + r.stage + '</div>' +
          (last ? '' : '<div class="rm-line"></div>') + '</div>' +
          '<div class="rm-body">' +
          '<div class="rm-when">STAGE ' + r.stage + ' · ' + r.when + '</div>' +
          '<div class="rm-name">' + r.name + '</div>' +
          '<ul class="rm-points">' +
          r.points.map((p) => '<li>' + p + '</li>').join('') +
          '</ul></div></div>'
        );
      }).join('');
    }

    const cond = $('#condGrid');
    if (cond) {
      const dl = deadlineText();
      const flow = DIVISIONS.find((d) => d.progress && d.id === 'div-03');
      cond.innerHTML =
        stat('현재 단계', HQ_META.stage.no + '/' + HQ_META.stage.total, '') +
        stat('가동 작전 국', DIVISIONS.filter((d) => d.status === '가동 중').length + '/' + DIVISIONS.length, '') +
        stat('대기 요원', 4, '명') +
        stat('급한 마감', dl.text, '') +
        stat('Flow 라이브러리', flow ? flow.progress.value + '/' + flow.progress.max : '-', '종') +
        stat('자동 스케줄', SCHEDULE.filter((s) => timeToMinutes(s.t) !== null).length, '건');
    }

    initMemo();
  }

  let memoReady = false;

  function initMemo() {
    const memo = $('#memo');
    const state = $('#memoState');
    if (!memo || !state) return;

    if (memoReady) {
      const saved = readStore(LS_MEMO, { text: '', at: 0 });
      if (document.activeElement !== memo) memo.value = saved.text || '';
      paintMemoState(saved.at);
      return;
    }
    memoReady = true;

    const saved = readStore(LS_MEMO, { text: '', at: 0 });
    memo.value = saved.text || '';
    paintMemoState(saved.at);

    let timer = null;
    memo.addEventListener('input', () => {
      state.textContent = '입력 중…';
      state.style.color = 'var(--cyan)';
      clearTimeout(timer);
      timer = setTimeout(() => {
        const ok = writeStore(LS_MEMO, { text: memo.value, at: Date.now() });
        paintMemoState(ok ? Date.now() : 0, !ok);
      }, 420);
    });

    const clear = $('#memoClear');
    if (clear) {
      clear.addEventListener('click', () => {
        if (!memo.value.trim()) return;
        if (!window.confirm('메모장 내용을 모두 지울까요?')) return;
        memo.value = '';
        writeStore(LS_MEMO, { text: '', at: Date.now() });
        paintMemoState(Date.now());
      });
    }

    function paintMemoState(at, failed) {
      if (failed) {
        state.textContent = '저장 실패 — 이 브라우저에서 저장이 막혀 있어요';
        state.style.color = 'var(--warn)';
        return;
      }
      if (!at) {
        state.textContent = '이 브라우저에만 저장됩니다';
        state.style.color = '';
        return;
      }
      const d = new Date(at);
      state.textContent =
        '저장됨 · ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) +
        ' (이 브라우저에만)';
      state.style.color = 'var(--ok)';
    }
  }

  /* ---------- IT division (테디 게임·IT 축) ---------- */
  function renderIT() {
    if (typeof IT_DIVISION === 'undefined') return;

    const grid = $('#itGrid');
    if (grid) {
      grid.innerHTML =
        stat('개설', IT_DIVISION.opened.slice(5).replace('-', '/'), '') +
        stat('소재 카테고리', IT_DIVISION.categories.length, '종') +
        stat('완료', IT_DIVISION.items.filter((i) => i.state === 'done').length, '건') +
        stat('예정', IT_DIVISION.items.filter((i) => i.state === 'next').length, '건');
    }

    const list = $('#itList');
    if (list) {
      list.innerHTML = IT_DIVISION.items
        .map((i) => {
          const chip =
            i.state === 'done'
              ? '<span class="chip ok">완료</span>'
              : '<span class="chip warn">예정</span>';
          return (
            '<div class="tl-item">' +
            '<div class="tl-top"><span class="tl-title">' + i.title + '</span></div>' +
            '<div class="tl-meta">' +
            chip +
            '<span class="chip cyan">' + i.label + '</span>' +
            (i.note ? '<span class="tl-note">' + i.note + '</span>' : '') +
            '</div></div>'
          );
        })
        .join('');
    }
  }

  /* ---------- keyword ledger (키워드 장부 · 모카 전수 대조표) ---------- */
  function kwEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
  function kwVol(v) {
    if (v == null) return null;
    return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function kwCmdAttr(cmd) {
    return cmd.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  }
  function kwRunBtn(cmd) {
    return '<button type="button" class="kw-run" data-owner="muse" data-wake="' + SOS_WAKE_MUSE +
      '" data-cmd="' + kwCmdAttr(cmd) + '" aria-label="뮤즈 실행 지시 복사">▶ 뮤즈</button>';
  }
  function kwCleanKw(kw) {
    return String(kw || '').replace(/\s*\([^)]*\)\s*$/, '');
  }
  function kwTargetKwOf(postTitle) {
    if (typeof HQ_KEYWORD_LEDGER === 'undefined' || !postTitle) return '';
    const row = HQ_KEYWORD_LEDGER.rows.find((r) => r.title === postTitle);
    return row ? row.kw : '';
  }
  function kwJosaIga(word) {
    const ch = String(word || '').charAt(String(word || '').length - 1);
    const code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return '가';
    return (code - 0xAC00) % 28 === 0 ? '가' : '이';
  }
  function kwTitleCmd(title, targetKw, binKw, newTitle) {
    if (newTitle) {
      return '모카 블로그 글 「' + title + '」의 제목을 「' + newTitle + '」으로 교체해줘.' +
        ' 첫 문단에 \'' + binKw + '\'' + kwJosaIga(binKw) + ' 없으면 자연스럽게 넣어 다듬어줘.' +
        ' 발행은 하지 말고 수정 저장까지만. 지금 세션이 없으면 로그인 필요하다고 먼저 알리고, 이 요청을 대기 큐(~/workspace/blog-writing/title-fix-queue.md)에 등록해둬 — 다음 모카 세션이 열릴 때 함께 처리해줘.';
    }
    return '상황실 지시: 네이버 로그인 세션이 살아 있으면 접속해서, 발행 글 「' + title +
      '」의 제목을 빈집 키워드 「' + binKw + '」를 앞머리에 넣어 실제로 교체해줘.' +
      (targetKw ? ' (현재 타겟 키워드: ' + targetKw + ')' : '') +
      ' 지금 세션이 없으면 로그인 필요하다고 먼저 알리고, 이 제목 교체 요청을 대기 큐(~/workspace/blog-writing/title-fix-queue.md)에 등록해둬 — 다음 모카 세션이 열릴 때 함께 처리해줘.';
  }
  function kwCandCmd(c) {
    const kw = kwCleanKw(c.kw);
    if (!c.post) {
      return '상황실 지시: 빈집 키워드 「' + kw + '」로 모카 신규 글 기획안 만들어줘. ' + c.how + '.';
    }
    if (c.how.indexOf('임시저장') !== -1 || c.how.indexOf('발행') !== -1) {
      return '상황실 지시: 네이버 로그인 세션이 살아 있으면 접속해서, 임시저장 글 「' + c.post +
        '」의 제목 앞머리에 빈집 키워드 「' + kw + '」가 제대로 들어가 있는지 확인하고 발행 전 검수까지 진행해줘. 세부: ' + c.how +
        '. 발행은 하지 마 — 발행은 원장님만 해. 지금 세션이 없으면 로그인 필요하다고 먼저 알리고, 이 요청을 대기 큐(~/workspace/blog-writing/title-fix-queue.md)에 등록해둬 — 다음 모카 세션이 열릴 때 함께 처리해줘.';
    }
    if (c.how.indexOf('제목') !== -1) {
      return kwTitleCmd(c.post, kwTargetKwOf(c.post), c.fixKw || kw, c.newTitle);
    }
    return '상황실 지시: 네이버 로그인 세션이 살아 있으면 접속해서, 발행 글 「' + c.post +
      '」에 다음 작업을 실제로 진행해줘: ' + c.how + '. 지금 세션이 없으면 로그인 필요하다고 먼저 알리고, 이 요청을 대기 큐(~/workspace/blog-writing/title-fix-queue.md)에 등록해둬 — 다음 모카 세션이 열릴 때 함께 처리해줘.';
  }
  function kwRowCmd(r) {
    if (!r.fix) return '';
    if (r.fix.mode === 'title') {
      return kwTitleCmd(r.title, r.kw, r.fix.kw, r.fix.newTitle);
    }
    return '상황실 지시: 네이버 로그인 세션이 살아 있으면 접속해서, 발행 글 「' + r.title +
      '」의 키워드 「' + r.fix.kw + '」 순위를 재측정하고 선점 유지·보완까지 실제로 진행해줘.' +
      ' (현재 타겟 키워드: ' + r.kw + ') 지금 세션이 없으면 로그인 필요하다고 먼저 알리고, 이 요청을 대기 큐(~/workspace/blog-writing/title-fix-queue.md)에 등록해둬 — 다음 모카 세션이 열릴 때 함께 처리해줘.';
  }
  function kwBadge(v) {
    if (v === 'yes') return '<span class="chip ok">빈집 있음</span>';
    if (v === 'no') return '<span class="chip">없음</span>';
    return '<span class="chip warn">판단 보류</span>';
  }
  function kwRowsHtml(list) {
    return list.map((r) => {
      const vol = kwVol(r.vol);
      return '<tr>' +
        '<td class="kw-td-title"><span class="kw-title">' + kwEsc(r.title) + '</span>' +
        (r.rel ? '<span class="kw-rel">연관: ' + kwEsc(r.rel) + '</span>' : '') + '</td>' +
        '<td class="kw-td-kw">' + kwEsc(r.kw) + '</td>' +
        '<td class="kw-td-vol">' + (vol ? '<b>' + vol + '</b>' : '<span class="kw-unknown">미확인</span>') +
        (r.volNote ? '<span class="kw-note">' + kwEsc(r.volNote) + '</span>' : '') + '</td>' +
        '<td class="kw-td-rank">' + (String(r.rank).indexOf('미확인') === 0 ? '<span class="kw-unknown">' + kwEsc(r.rank) + '</span>' : kwEsc(r.rank)) + '</td>' +
        '<td class="kw-td-v">' + kwBadge(r.v) +
        (r.vn ? '<span class="kw-vn">' + kwEsc(r.vn) + '</span>' : '') +
        (r.fix ? '<span class="kw-fix">' +
        (r.fix.newTitle ? '<span class="kw-fix-change">기존: ' + kwEsc(r.title) + ' → 변경: <b class="kw-new-title">' + kwEsc(r.fix.newTitle) + '</b></span>' : '') +
        kwRunBtn(kwRowCmd(r)) + '</span>' : '') +
        '</td></tr>';
    }).join('');
  }
  function renderKeywordLedger() {
    if (typeof HQ_KEYWORD_LEDGER === 'undefined') return;
    const L = HQ_KEYWORD_LEDGER;

    const upd = $('#kwUpdated');
    if (upd) upd.textContent = L.updated + ' · ' + L.source;

    const queueEl = $('#kwQueue');
    if (queueEl) {
      queueEl.textContent = '⏳ 제목 교체 대기 큐 ' + (L.queueCount || 0) +
        '건 — 세션이 없을 때 실행한 요청이 쌓이는 곳 (title-fix-queue.md)';
    }

    const top = $('#kwTop');
    if (top) {
      const confirmed = L.candidates.filter((c) => c.confirmed);
      top.innerHTML = '<div class="kw-top-grid">' + confirmed.map((c) => {
        const vol = kwVol(c.vol);
        return '<div class="kw-top-card">' +
          '<div class="kw-top-head"><span class="chip gold">★ 확정 빈집 ' + c.rank + '순위</span>' +
          '<span class="kw-top-kw">' + kwEsc(c.kw) + '</span></div>' +
          '<div class="kw-top-vol">월 검색량 <b>' + (vol || '미확인') + '</b>' + (c.volNote ? ' <span class="kw-note">' + kwEsc(c.volNote) + '</span>' : '') + '</div>' +
          '<div class="kw-top-basis">' + kwEsc(c.basis) + '</div>' +
          '<div class="kw-top-how">→ ' + kwEsc(c.how) + '</div>' +
          (c.post && c.newTitle ? '<div class="kw-top-fix"><span class="kw-fix-old">기존: ' + kwEsc(c.post) + '</span><span class="kw-fix-new">변경: <b>' + kwEsc(c.newTitle) + '</b></span></div>' : '') +
          '<div class="kw-top-act">' + kwRunBtn(kwCandCmd(c)) + '</div>' +
          '</div>';
      }).join('') + '</div>';
    }

    const cand = $('#kwCand');
    if (cand) {
      const rest = L.candidates.filter((c) => !c.confirmed);
      cand.innerHTML = '<div class="kw-cand-head">빈집 후보 (우선순위 순)</div>' + rest.map((c) => {
        const vol = kwVol(c.vol);
        return '<div class="kw-cand-row">' +
          '<span class="kw-cand-rank">' + c.rank + '</span>' +
          '<span class="kw-cand-main"><span class="kw-cand-kw">' + kwEsc(c.kw) + '</span>' +
          '<span class="kw-cand-vol">월 ' + (vol || '미확인') + (c.volNote ? ' (' + kwEsc(c.volNote) + ')' : '') + '</span>' +
          '<span class="kw-cand-how">' + kwEsc(c.how) + '</span>' +
          (c.post && c.newTitle ? '<span class="kw-cand-fix">기존: ' + kwEsc(c.post) + ' → 변경: <b class="kw-new-title">' + kwEsc(c.newTitle) + '</b></span>' : '') +
          '</span>' +
          kwRunBtn(kwCandCmd(c)) +
          '</div>';
      }).join('');
    }

    const body = $('#kwBody');
    if (body) {
      body.innerHTML = '<div class="kw-table-wrap"><table class="kw-table"><thead><tr>' +
        '<th>제목</th><th>타겟 키워드</th><th>월 검색량</th><th>순위</th><th>빈집 판정</th>' +
        '</tr></thead><tbody id="kwTbody">' + kwRowsHtml(L.rows) + '</tbody></table></div>';
    }

    const cnt = $('#kwCount');
    if (cnt) cnt.textContent = '총 ' + L.rows.length + '편';

    const notes = $('#kwNotes');
    if (notes && L.notes) {
      notes.innerHTML = L.notes.map((n) => '<div>· ' + kwEsc(n) + '</div>').join('');
    }

    const view = document.getElementById('view-kw');
    if (view && !view.dataset.kwBound) {
      view.dataset.kwBound = '1';
      view.addEventListener('click', (ev) => {
        const btn = ev.target.closest ? ev.target.closest('.kw-run') : null;
        if (!btn) return;
        const wake = btn.getAttribute('data-wake');
        // 모바일에서 새 탭을 먼저 열면 클립보드 권한이 끊겨 복사가 실패하는 경우가 있어, 복사를 먼저 시작하고 채팅을 연다
        sosCopy(btn.getAttribute('data-cmd'), btn, { manual: true, doneMsg: '지시문이 복사됐어요 — 채팅에 붙여넣어 주세요' });
        if (wake) window.open(wake, '_blank');
      });
      const search = document.getElementById('kwSearch');
      if (search) {
        search.addEventListener('input', () => {
          const q = search.value.trim().toLowerCase();
          const list = !q ? L.rows : L.rows.filter((r) =>
            (r.title + ' ' + r.kw + ' ' + (r.rel || '')).toLowerCase().indexOf(q) !== -1);
          const tb = document.getElementById('kwTbody');
          if (tb) tb.innerHTML = kwRowsHtml(list);
          if (cnt) cnt.textContent = '총 ' + L.rows.length + '편 중 ' + list.length + '편';
        });
      }
    }
  }

  /* ---------- detail sheet ---------- */
  let sheetOpen = false;
  let lastFocus = null;

  function openEntry(id) {
    const div = DIVISIONS.find((d) => d.id === id);
    const room = ROOMS.find((r) => r.id === id);

    if (room && room.goto === 'lounge') {
      switchView('lounge');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (div) return openSheet(div, 'div');
    if (room) return openSheet(room, 'room');
  }

  function openSheet(item, kind) {
    const sheet = $('#sheet');
    const body = $('#sheetBody');
    if (!sheet || !body) return;

    const checks = readStore(LS_CHECKS, {});
    const dotClass = (item.status === '준비 중' || item.status === '보류') ? 'status-dot warn' : 'status-dot';

    let html = '';

    html +=
      '<div class="sheet-head">' +
      '<span class="sheet-code">' + item.code + '</span>' +
      '<div><div class="sheet-title">' + item.name + '</div>' +
      '<div class="sheet-en">' + item.en + '</div></div>' +
      '<button type="button" class="sheet-close" id="sheetClose" aria-label="닫기">✕</button>' +
      '</div>';

    html += '<div class="sheet-sum"><span class="' + dotClass +
      '" style="display:inline-block;margin-right:6px"></span>' +
      item.status + ' · ' + item.summary + '</div>';

    if (item.goal) {
      html +=
        '<div class="sheet-sec"><div class="hud-label">MISSION · 임무</div>' +
        '<div class="sheet-goal">' + item.goal + '</div></div>';
    }

    /* custom blocks (체험단 KPI 상세 등) */
    if (item.blocks) html += item.blocks;

    /* roster (ready room) */
    if (item.roster) {
      html += '<div class="sheet-sec"><div class="hud-label">ROSTER · 요원</div>';
      html += item.roster
        .map((p) =>
          '<div class="roster-item"><div class="roster-top">' +
          '<span class="status-dot' + (p.state === '빈자리' ? ' warn' : '') + '"></span>' +
          '<span class="roster-name">' + p.name + '</span>' +
          '<span class="chip' + (p.state === '빈자리' ? '' : ' cyan') + '" style="margin-left:auto">' +
          p.state + '</span></div>' +
          '<div class="roster-role">' + p.role + '</div></div>'
        )
        .join('');
      html += '</div>';
    }

    /* checklist */
    if (item.tasks) {
      const isDone = (t, i) => {
        const cid = item.id + ':' + (t && typeof t === 'object' && t._i != null ? t._i : i);
        if (checks[cid] !== undefined) return !!checks[cid];
        return !!(t && typeof t === 'object' && t.done);
      };
      const done = item.tasks.filter((t, i) => isDone(t, i)).length;
      html += '<div class="sheet-sec"><div class="hud-label ck-label">CHECKLIST · 오늘 체크 (' +
        done + '/' + item.tasks.length + ')</div>';
      html += item.tasks
        .map((t, i) => {
          const cid = item.id + ':' + (t && typeof t === 'object' && t._i != null ? t._i : i);
          const label = t && typeof t === 'object' ? t.text : t;
          const badge = t && typeof t === 'object' && t.done ? ' <span style="font-size:10px;color:#34D399;font-weight:700">[완료]</span>' : '';
          const on = isDone(t, i);
          return (
            '<label class="task" for="ck-' + cid + '">' +
            '<input type="checkbox" id="ck-' + cid + '" data-cid="' + cid + '"' +
            (on ? ' checked' : '') + '>' +
            '<span class="box"></span><span class="txt">' + label + badge + '</span></label>'
          );
        })
        .join('');
      html += '</div>';
    }

    /* agents */
    if (item.agents) {
      html += '<div class="sheet-sec"><div class="hud-label">ASSIGNED · 담당</div>' +
        '<div class="agent-row">' +
        item.agents.map((a) => '<span class="agent-chip">' + a + '</span>').join('') +
        '</div></div>';
    }

    /* schedule */
    if (item.times) {
      html += '<div class="sheet-sec"><div class="hud-label">TIMES · 관련 스케줄</div>' +
        item.times
          .map((t) => {
            const m = t.match(/^(\d{2}:\d{2})\s*(.*)$/);
            return m
              ? '<div class="time-row"><span class="tk">' + m[1] + '</span><span>' + m[2] + '</span></div>'
              : '<div class="time-row"><span class="tk">•</span><span>' + t + '</span></div>';
          })
          .join('') +
        '</div>';
    }

    /* links */
    if (item.links && item.links.length) {
      html += '<div class="sheet-sec"><div class="hud-label">LINKS · 바로가기</div>' +
        item.links
          .map((l) =>
            '<a class="link-btn" href="' + l.url + '" target="_blank" rel="noopener noreferrer">↗ ' + l.label + '</a>'
          )
          .join(' ') +
        '</div>';
    }

    body.innerHTML = html;

    /* wire checklist */
    body.querySelectorAll('input[data-cid]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const store = readStore(LS_CHECKS, {});
        if (cb.checked) store[cb.dataset.cid] = true;
        else delete store[cb.dataset.cid];
        writeStore(LS_CHECKS, store);
        const head = body.querySelector('.ck-label');
        if (head && item.tasks) {
          const done = item.tasks.filter((t, i) => {
            const c = item.id + ':' + i;
            if (store[c] !== undefined) return !!store[c];
            return !!(t && typeof t === 'object' && t.done);
          }).length;
          head.textContent = 'CHECKLIST · 오늘 체크 (' + done + '/' + item.tasks.length + ')';
        }
      });
    });

    const closeBtn = $('#sheetClose');
    if (closeBtn) closeBtn.addEventListener('click', () => closeSheet(false));

    lastFocus = document.activeElement;
    document.body.classList.add('sheet-open');
    sheetOpen = true;
    sheet.setAttribute('aria-hidden', 'false');

    try {
      history.pushState({ sheet: item.id }, '');
    } catch (e) { /* file:// or restricted history */ }

    setTimeout(() => {
      const c = $('#sheetClose');
      if (c) c.focus({ preventScroll: true });
    }, 60);
  }

  function closeSheet(fromPop) {
    if (!sheetOpen) return;
    sheetOpen = false;
    document.body.classList.remove('sheet-open');
    const sheet = $('#sheet');
    if (sheet) sheet.setAttribute('aria-hidden', 'true');
    if (!fromPop && history.state && history.state.sheet) {
      history.back();
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ---------- 체험단 · 포인트 ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
    }[c]));
  }

  /* 발표일 D-day 계산 — Asia/Seoul 기준 날짜로 비교합니다. */
  function kstToday() {
    const t = new Date(Date.now() + 9 * 3600 * 1000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  function daySerial(y, m, d) {
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  }

  /* '12/04' · '12/17 일괄발송' · '12/01 → 12/02 재확인' · '2027-01-13~19' 형태에서 발표일을 뽑습니다. */
  function parseResultDate(raw) {
    if (!raw) return null;
    const s = String(raw);
    const iso = s.match(/(20\d{2})[-./](\d{1,2})[-./](\d{1,2})/g);
    if (iso) {
      const last = iso[iso.length - 1].match(/(20\d{2})[-./](\d{1,2})[-./](\d{1,2})/);
      return { y: Number(last[1]), m: Number(last[2]), d: Number(last[3]) };
    }
    const md = s.match(/(\d{1,2})\s*\/\s*(\d{1,2})/g);
    if (!md) return null; // '미공지' · '미확인' · '12월 중' · '별도 공지' 등
    const pick = /→|~/.test(s) ? md[md.length - 1] : md[0];
    const parts = pick.match(/(\d{1,2})\s*\/\s*(\d{1,2})/);
    const now = kstToday();
    let y = now.y;
    const m = Number(parts[1]);
    const d = Number(parts[2]);
    if (m < now.m - 6) y += 1; // 12월에 적힌 '1/13' 같은 표기 보정
    if (m > 12 || d > 31) return null;
    return { y, m, d };
  }

  function ddayInfo(raw) {
    const p = parseResultDate(raw);
    if (!p) return null;
    const now = kstToday();
    const diff = daySerial(p.y, p.m, p.d) - daySerial(now.y, now.m, now.d);
    const md = p.m + '/' + String(p.d).padStart(2, '0');
    if (diff < 0) return { diff, md, label: '발표 확인', tone: 'past' };
    if (diff === 0) return { diff, md, label: 'D-Day', tone: 'urgent' };
    return { diff, md, label: 'D-' + diff, tone: diff <= 3 ? 'urgent' : diff <= 7 ? 'soon' : 'far' };
  }

  function ddayBadge(raw, opts) {
    const info = ddayInfo(raw);
    if (!info) return '';
    if (opts && opts.futureOnly && info.diff < 0) return '';
    return '<span class="dday dday-' + info.tone + '">' + esc(info.label) + '</span>';
  }

  function expUpcoming() {
    const apps = (HQ_EXPERIENCE && HQ_EXPERIENCE.applications) || [];
    return apps
      .map((app) => ({ app, info: ddayInfo(app.resultDate) }))
      .filter((r) => r.info && r.info.diff >= 0)
      .sort((a, b) => a.info.diff - b.info.diff);
  }

  /* 가장 임박한 발표일과 같은 날짜의 건수 */
  function expNextAnnouncement() {
    const up = expUpcoming();
    if (!up.length) return null;
    const first = up[0];
    return {
      raw: first.app.resultDate,
      md: first.info.md,
      diff: first.info.diff,
      count: up.filter((r) => r.info.diff === first.info.diff).length
    };
  }

  /* ---------- 월간 당첨 성과 보드 (#exp 상단, v165) ---------- */
  function wbClip(t, n) {
    const s = String(t || '');
    return s.length > n ? s.slice(0, n - 1).trim().replace(/[\s·]+$/, '') + '…' : s;
  }

  function wbShortTitle(title, channel) {
    let t = String(title || '');
    if (expChannelTone(channel) === 'gold') t = t.replace(/^[^·]{1,20}·\s*/, '');
    return wbClip(t, 26);
  }

  /* 날짜에 붙일 요일 — 발표일 D-day(오늘 기준 일수)에서 계산 */
  const WD_LABELS = ['일', '월', '화', '수', '목', '금', '토'];
  function weekdayFromDiff(diff) {
    const t = kstToday();
    const d = new Date(Date.UTC(t.y, t.m - 1, t.d + (Number(diff) || 0)));
    return WD_LABELS[d.getUTCDay()];
  }

  function renderWinBoard(hostSel, monthSel) {
    const tr = typeof HQ_WIN_TRACKER !== 'undefined' ? HQ_WIN_TRACKER : null;
    const host = $(hostSel || '#winBoardBody');
    if (!host) return;
    if (!tr) {
      host.innerHTML = '';
      return;
    }

    const exp = HQ_EXPERIENCE || {};
    const apps = exp.applications || [];
    const mm = String(tr.month || '').slice(5, 7);
    const monthApps = apps.filter((a) => String(a.date || '').slice(0, 3) === mm + '-');

    const wins = (tr.wins || []).filter(Boolean);
    const winCount = wins.length;
    const winValue = wins.reduce((sum, w) => sum + (Number(w.value) || 0), 0);
    const goalMin = Number(tr.goal && tr.goal.min) || 0;
    const goalMax = Number(tr.goal && tr.goal.max) || 0;
    const goalPct = goalMax ? Math.min(100, (winCount / goalMax) * 100) : 0;
    const goalTick = goalMax ? Math.min(97, (goalMin / goalMax) * 100) : 0;
    const toGoal = Math.max(0, goalMin - winCount);

    const paceMin = Number(tr.pace && tr.pace.appsMin) || 0;
    const paceMax = Number(tr.pace && tr.pace.appsMax) || 0;
    const pacePct = paceMax ? Math.min(100, (monthApps.length / paceMax) * 100) : 0;
    const paceTick = paceMax ? Math.min(97, (paceMin / paceMax) * 100) : 0;
    const paceOfMin = paceMin ? Math.round((monthApps.length / paceMin) * 100) : 0;

    /* 목표 분해 — 당첨 대장의 channel로 설문·퀴즈 / 배송형을 나눕니다 */
    const parts = (tr.goal.parts || [])
      .map((p) => {
        const isTrial = p.key === 'trial';
        const n = wins.filter((w) => (isTrial ? expChannelTone(w.channel) === 'gold' : expChannelTone(w.channel) !== 'gold')).length;
        return (
          '<span class="wb-part ' + esc(p.tone || '') + '">' +
          '<em>' + esc(p.label) + '</em>' +
          '<span class="wb-pv"><b>' + n + '</b><i>/ ' + p.min + '~' + p.max + '건</i></span>' +
          '</span>'
        );
      })
      .join('');

    /* 발표일 타임라인 — 응모 대장의 발표일을 가까운 순으로 묶음 */
    const horizon = Number(tr.timeline && tr.timeline.days) || 14;
    const maxRows = Number(tr.timeline && tr.timeline.max) || 5;
    const groups = [];
    const seen = {};
    let upcomingAll = 0;
    expUpcoming().forEach((r) => {
      upcomingAll += 1;
      if (r.info.diff < 1 || r.info.diff > horizon) return;
      const key = r.info.md;
      if (!seen[key]) {
        seen[key] = { md: key, diff: r.info.diff, label: r.info.label, count: 0, trials: [], first: '', wd: weekdayFromDiff(r.info.diff) };
        groups.push(seen[key]);
      }
      const g = seen[key];
      g.count += 1;
      if (!g.first) g.first = r.app.title;
      if (expChannelTone(r.app.channel) === 'gold' && g.trials.length < 2) g.trials.push(r.app.title);
    });
    groups.sort((a, b) => a.diff - b.diff);
    const shown = groups.slice(0, maxRows);
    const moreDays = groups.length - shown.length;

    const tlRows = shown.length
      ? shown
          .map((g) => {
            const isTrial = g.trials.length > 0;
            const head = isTrial ? wbShortTitle(g.trials[0], '체험단') : wbClip(g.first, 26);
            const sub = isTrial
              ? '발표 ' + g.count + '건 · 배송형 ' + g.trials.length + '건'
              : '설문·퀴즈 ' + g.count + '건';
            return (
              '<div class="wb-tl-row' + (isTrial ? ' is-trial' : '') + '">' +
              '<span class="wb-tl-date"><span class="wb-tl-day">' + esc(g.md) + '<em class="wb-wd">(' + esc(g.wd || '') + ')</em></span>' +
                '<em class="wb-dday">' + esc(g.label) + '</em></span>' +
              '<span class="wb-tl-body"><b>' + esc(head) + '</b><span>' + esc(sub) + '</span></span>' +
              '</div>'
            );
          })
          .join('')
      : '<div class="wb-tl-empty">예정된 발표일이 없습니다</div>';

    const lastWin = tr.lastWin
      ? '<span class="wb-note">직전 당첨 ' + esc(tr.lastWin.date) + ' ' + esc(wbShortTitle(tr.lastWin.title, tr.lastWin.channel)) +
        ' · 이번 달 집계 제외</span>'
      : '';

    host.innerHTML =
      '<div class="wb-hero">' +
        '<div class="wb-stat gold">' +
          '<span class="wb-k">' + esc(tr.monthLabel || '이번 달') + ' 당첨</span>' +
          '<span class="wb-v">' + winCount + '<em>건</em></span>' +
          '<span class="wb-s">목표 ' + goalMin + '~' + goalMax + '건 · ' +
            (toGoal > 0 ? '최소까지 ' + toGoal + '건' : '최소 목표 달성') + '</span>' +
        '</div>' +
        '<div class="wb-stat">' +
          '<span class="wb-k">' + esc(tr.monthLabel || '이번 달') + ' 누적 당첨 금액</span>' +
          '<span class="wb-v">' + winValue.toLocaleString('ko-KR') + '<em>원</em></span>' +
          '<span class="wb-s">' + (winCount ? '당첨 ' + winCount + '건 합산' : '첫 당첨 대기 중') + '</span>' +
        '</div>' +
      '</div>' +
      (lastWin ? '<div class="wb-notes">' + lastWin + '</div>' : '') +
      '<div class="wb-block">' +
        '<div class="wb-row-top"><span class="wb-lb">MONTHLY GOAL</span>' +
          '<b class="wb-val">' + winCount + ' / ' + goalMax + '건</b></div>' +
        '<div class="wb-bar"><i style="width:' + goalPct.toFixed(1) + '%"></i>' +
          '<span class="wb-tick" style="left:' + goalTick.toFixed(1) + '%"></span></div>' +
        '<div class="wb-scale"><span>0</span><span>최소 ' + goalMin + '건</span><span>최대 ' + goalMax + '건</span></div>' +
        '<div class="wb-parts">' + parts + '</div>' +
      '</div>' +
      '<div class="wb-block">' +
        '<div class="wb-row-top"><span class="wb-lb">APPLICATION PACE</span>' +
          '<b class="wb-val">' + monthApps.length + '건 응모</b></div>' +
        '<div class="wb-bar cyan"><i style="width:' + pacePct.toFixed(1) + '%"></i>' +
          '<span class="wb-tick" style="left:' + paceTick.toFixed(1) + '%"></span></div>' +
        '<div class="wb-scale"><span>' + esc(tr.monthLabel || '') + ' 응모 ' + monthApps.length + '건</span>' +
          '<span>최소 ' + paceMin + '건 대비 ' + paceOfMin + '%</span><span>최대 ' + paceMax + '건</span></div>' +
      '</div>' +
      '<div class="wb-block">' +
        '<div class="wb-row-top"><span class="wb-lb">' + esc((tr.timeline && tr.timeline.title) || '발표일 타임라인') + '</span>' +
          '<b class="wb-val">발표일 확정 ' + upcomingAll + '건</b></div>' +
        '<div class="wb-tl">' + tlRows + '</div>' +
        '<div class="wb-foot">' + esc((tr.timeline && tr.timeline.note) || '') +
          (moreDays > 0 ? ' · 이후 ' + moreDays + '일 더' : '') + '</div>' +
      '</div>';

    const monthHint = $(monthSel || '#winBoardMonth');
    if (monthHint) monthHint.textContent = (tr.monthLabel || '') + ' · ' + (tr.updated || '집계 중');
  }

  /* ---------- 아크 원자로 모달 요약 보드 (v167) ----------
     3등분 원형 게이지 + 목표 진행 3줄 + 곧 발표 6칩.
     수치는 모두 HQ_WIN_TRACKER / HQ_EXPERIENCE 대장에서 계산합니다.
     v171 — 링은 왼쪽(9시)에서 시작해 시계방향(왼쪽→위→오른쪽)으로 차오릅니다. */
  const WS_C = 2 * Math.PI * 50; /* 링 둘레 — 0을 비우고 끝까지 채우는 단위 */
  const WS_DEG = -90; /* 최소 눈금 기준각: 12시 = 0, 9시(링 시작점) = -90 */

  function wsRing(pct, minPct, tone) {
    const C = WS_C;
    const p = Math.max(0, Math.min(100, pct));
    const rest = C - (p / 100) * C; /* 실제 수치 자리 (0건이면 C = 아무것도 안 보임) */
    const tick = WS_DEG + Math.max(0, Math.min(100, minPct)) * 3.6;
    return (
      '<svg class="ws-ring" viewBox="0 0 120 120" aria-hidden="true">' +
        '<circle class="ws-tr" cx="60" cy="60" r="50"/>' +
        '<circle class="ws-pg ' + tone + '" cx="60" cy="60" r="50"' +
          ' stroke-dasharray="' + C.toFixed(2) + ' ' + C.toFixed(2) + '"' +
          ' stroke-dashoffset="' + rest.toFixed(2) + '"' +
          ' data-off="' + rest.toFixed(2) + '" data-pct="' + p.toFixed(1) + '"/>' +
        '<line class="ws-tick" x1="60" y1="1" x2="60" y2="13" transform="rotate(' +
          tick.toFixed(1) + ' 60 60)"/>' +
      '</svg>'
    );
  }

  /* ---------- 자동차 계기판 시동 세리머니 (v171) ----------
     열릴 때마다 3개 링이 동시에: 0 → 100% 650ms 쫙(왼쪽→오른쪽) / 70ms 피크 정지 /
     실제 수치 자리로 450ms 복귀(오른쪽→왼쪽). 총 1,170ms, 모달이 뜬 뒤 90ms에 시동. */
  const WS_IGN = { rise: 650, hold: 70, settle: 450, delay: 90 }; /* v172: rise 500→650 */
  const WS_IGN_TOTAL = WS_IGN.rise + WS_IGN.hold + WS_IGN.settle;

  function wsSweep(hostSel) {
    const host = $(hostSel || '#winModalBody');
    if (!host) return;
    const rings = host.querySelectorAll('.ws-pg');
    if (!rings.length) return;
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const canAnim = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
    const atRise = WS_IGN.rise / WS_IGN_TOTAL;
    const atHold = (WS_IGN.rise + WS_IGN.hold) / WS_IGN_TOTAL;

    Array.prototype.forEach.call(rings, (el) => {
      let rest = Number(el.getAttribute('data-off'));
      if (!isFinite(rest)) rest = WS_C;
      const restPx = rest.toFixed(2) + 'px';
      const emptyPx = WS_C.toFixed(2) + 'px';

      /* 재열기 — 이전 모션은 취소하고 처음부터 다시 */
      if (el._wsAnim) { try { el._wsAnim.cancel(); } catch (e) {} el._wsAnim = null; }

      if (reduce || !canAnim) {
        el.style.strokeDashoffset = restPx;
        return;
      }

      el.style.strokeDashoffset = emptyPx; /* 시동 전 바늘 = 0 */
      try {
        const anim = el.animate(
          [
            { strokeDashoffset: emptyPx, offset: 0, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
            { strokeDashoffset: '0px', offset: atRise, easing: 'linear' },
            { strokeDashoffset: '0px', offset: atHold, easing: 'cubic-bezier(0.32, 0, 0.2, 1)' },
            { strokeDashoffset: restPx, offset: 1 }
          ],
          { duration: WS_IGN_TOTAL, delay: WS_IGN.delay, fill: 'both' }
        );
        el._wsAnim = anim;
        anim.onfinish = () => {
          el.style.strokeDashoffset = restPx; /* 정착값을 실제 값으로 고정 */
          try { anim.cancel(); } catch (e) {}
          if (el._wsAnim === anim) el._wsAnim = null;
        };
      } catch (e) {
        el.style.strokeDashoffset = restPx;
      }
    });
  }

  function wsGauge(o) {
    return (
      '<div class="ws-g ' + o.tone + '">' +
        '<div class="ws-g-ring">' + wsRing(o.pct, o.minPct, o.tone) +
          '<span class="ws-gv"><b>' + o.value + '</b><i>/' + o.max + '건</i></span>' +
        '</div>' +
        '<span class="ws-gl">' + esc(o.label) + '</span>' +
        '<span class="ws-gm">최소 ' + o.min + '건</span>' +
      '</div>'
    );
  }

  function wsBar(o) {
    return (
      '<div class="ws-row">' +
        '<div class="ws-row-top"><span class="ws-lb">' + esc(o.label) + '</span>' +
          '<b class="ws-val">' + esc(o.valueText) + '</b></div>' +
        '<div class="ws-bar ' + (o.tone || '') + '"><i style="width:' + o.pct.toFixed(1) + '%"></i>' +
          '<span class="ws-tick2" style="left:' + o.minPct.toFixed(1) + '%"></span></div>' +
        (o.note ? '<div class="ws-note">' + esc(o.note) + '</div>' : '') +
      '</div>'
    );
  }

  function winSummaryData() {
    const tr = typeof HQ_WIN_TRACKER !== 'undefined' ? HQ_WIN_TRACKER : null;
    const exp = HQ_EXPERIENCE || {};
    const apps = exp.applications || [];
    const mm = String((tr && tr.month) || '').slice(5, 7);
    const monthApps = apps.filter((a) => String(a.date || '').slice(0, 3) === mm + '-');

    const wins = ((tr && tr.wins) || []).filter(Boolean);
    const isTrial = (w) => expChannelTone(w.channel) === 'gold';
    const winValue = wins.reduce((s, w) => s + (Number(w.value) || 0), 0);
    const surveyWins = wins.filter((w) => !isTrial(w)).length;
    const trialWins = wins.filter(isTrial).length;

    const goal = (tr && tr.goal) || {};
    const parts = goal.parts || [];
    const sp = parts.find((p) => p.key === 'survey') || { min: 7, max: 12 };
    const tp = parts.find((p) => p.key === 'trial') || { min: 2, max: 4 };
    const pace = (tr && tr.pace) || {};

    /* 곧 발표 — 오늘 이후 가까운 발표일 6개 날짜로 묶기 */
    const groups = [];
    const seen = {};
    let total = 0;
    expUpcoming().forEach((r) => {
      total += 1;
      if (r.info.diff < 1) return;
      const key = r.info.md;
      if (!seen[key]) {
        seen[key] = { md: key, diff: r.info.diff, label: r.info.label, count: 0, trial: 0, wd: weekdayFromDiff(r.info.diff) };
        groups.push(seen[key]);
      }
      seen[key].count += 1;
      if (expChannelTone(r.app.channel) === 'gold') seen[key].trial += 1;
    });
    groups.sort((a, b) => a.diff - b.diff);

    return {
      tr, mm, apps, monthApps, wins, winValue, winCount: wins.length, surveyWins, trialWins,
      goalMin: Number(goal.min) || 0, goalMax: Number(goal.max) || 0,
      sp: { min: Number(sp.min) || 0, max: Number(sp.max) || 0 },
      tp: { min: Number(tp.min) || 0, max: Number(tp.max) || 0 },
      paceMin: Number(pace.appsMin) || 0, paceMax: Number(pace.appsMax) || 0,
      groups, upcomingTotal: total
    };
  }

  function renderWinSummary(hostSel, monthSel) {
    const host = $(hostSel || '#winModalBody');
    if (!host) return;
    const d = winSummaryData();
    const tr = d.tr || {};
    const monthLabel = tr.monthLabel || '이번 달';
    const pct = (v, max) => (max ? (v / max) * 100 : 0);
    const prevMonthLabel = String(Number(d.mm) === 1 ? 12 : Number(d.mm) - 1);

    const gauges =
      wsGauge({ tone: 'gold', label: '전체 당첨', value: d.winCount, max: d.goalMax, min: d.goalMin,
        pct: pct(d.winCount, d.goalMax), minPct: pct(d.goalMin, d.goalMax) }) +
      wsGauge({ tone: 'cyan', label: '설문·퀴즈', value: d.surveyWins, max: d.sp.max, min: d.sp.min,
        pct: pct(d.surveyWins, d.sp.max), minPct: pct(d.sp.min, d.sp.max) }) +
      wsGauge({ tone: 'emerald', label: '배송형 체험단', value: d.trialWins, max: d.tp.max, min: d.tp.min,
        pct: pct(d.trialWins, d.tp.max), minPct: pct(d.tp.min, d.tp.max) });

    const bars =
      wsBar({ label: '설문·퀴즈', tone: 'cyan', valueText: d.surveyWins + ' / ' + d.sp.min + '~' + d.sp.max,
        pct: pct(d.surveyWins, d.sp.max), minPct: pct(d.sp.min, d.sp.max) }) +
      wsBar({ label: '배송형 체험단', tone: 'emerald', valueText: d.trialWins + ' / ' + d.tp.min + '~' + d.tp.max,
        pct: pct(d.trialWins, d.tp.max), minPct: pct(d.tp.min, d.tp.max) }) +
      wsBar({ label: monthLabel + ' 응모 페이스', tone: 'gold', valueText: d.monthApps.length + ' / ' + d.paceMin + '~' + d.paceMax,
        pct: pct(d.monthApps.length, d.paceMax), minPct: pct(d.paceMin, d.paceMax),
        note: prevMonthLabel + '월 ' + (d.apps.length - d.monthApps.length) + '건 제외 · 전체 ' + d.apps.length + '건' });

    const chips = d.groups.slice(0, 6)
      .map((g) => (
        '<div class="ws-chip' + (g.diff <= 3 ? ' hot' : '') + '">' +
          '<span class="ws-cd">' + esc(g.label) + '</span>' +
          '<span class="ws-cm">' + esc(g.md) + '(' + esc(g.wd || '') + ')</span>' +
          '<span class="ws-cc">' + g.count + '건' + (g.trial ? ' · 배송 ' + g.trial : '') + '</span>' +
        '</div>'
      ))
      .join('');

    host.innerHTML =
      '<div class="ws-gauges">' + gauges + '</div>' +
      '<div class="ws-sum">' +
        '<span class="ws-sum-k">' + esc(monthLabel) + ' 누적 당첨금</span>' +
        '<b class="ws-sum-v">' + d.winValue.toLocaleString('ko-KR') + '원</b>' +
        '<span class="ws-sum-s">· ' + (d.winCount ? '당첨 ' + d.winCount + '건' : '첫 당첨 대기') + '</span>' +
      '</div>' +
      '<div class="ws-sec">' +
        '<div class="ws-sec-h"><span class="ws-sec-k">GOAL TRACK</span><span class="ws-sec-t">목표 진행</span></div>' +
        bars +
      '</div>' +
      '<div class="ws-sec">' +
        '<div class="ws-sec-h"><span class="ws-sec-k">NEXT ANNOUNCE</span>' +
          '<span class="ws-sec-t">곧 발표 ' + Math.min(6, d.groups.length) + '건</span></div>' +
        '<div class="ws-chips">' + (chips || '<div class="ws-empty">예정된 발표일이 없습니다</div>') + '</div>' +
        '<div class="ws-foot">발표일 확정 ' + d.upcomingTotal + '건 중 가까운 날짜 ' + Math.min(6, d.groups.length) +
          '개 · ' + esc(tr.updated || '집계 중') + '</div>' +
      '</div>';

    const monthHint = $(monthSel || '#winModalMonth');
    if (monthHint) monthHint.textContent = monthLabel + ' · ' + (tr.updated || '집계 중');
  }

  /* ---------- 아크 원자로 코어 → 월간 당첨 성과 보드 단독 모달 (v166) ---------- */
  let winModalOpen = false;
  let winModalFocus = null;

  function openWinModal() {
    const modal = $('#winModal');
    if (!modal) return;

    renderWinSummary('#winModalBody', '#winModalMonth');
    wsSweep('#winModalBody');

    winModalFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('win-modal-open');
    winModalOpen = true;

    try {
      history.pushState({ winBoard: 1 }, '');
    } catch (e) { /* file:// or restricted history */ }

    setTimeout(() => {
      const c = $('#winModalClose');
      if (c) c.focus({ preventScroll: true });
    }, 60);
  }

  function closeWinModal(fromPop) {
    if (!winModalOpen) return;
    winModalOpen = false;
    document.body.classList.remove('win-modal-open');
    const modal = $('#winModal');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
    if (!fromPop && history.state && history.state.winBoard) {
      history.back();
    } else if (winModalFocus && winModalFocus.focus) {
      winModalFocus.focus({ preventScroll: true });
    }
  }

  function renderExperience() {
    const exp = HQ_EXPERIENCE;
    if (!exp) return;

    renderWinBoard();

    const kpi = $('#expKpi');
    if (kpi) {
      kpi.innerHTML = (exp.kpi || []).map((k) => {
        let value = k.value;
        if (k.key === 'apps' && exp.applications) value = String(exp.applications.length);
        if (k.key === 'wins' && exp.wins) value = String(exp.wins.length);
        if (k.key === 'reviews' && exp.reviews) value = (exp.reviews.waiting || []).length + ' / ' + (exp.reviews.done || []).length;
        let sub = k.sub ? esc(k.sub) : '';
        if (k.key === 'apps') {
          const nx = expNextAnnouncement();
          if (nx) {
            sub =
              '다음 발표 <b class="ek-next">' + esc(nx.md) + '</b>' +
              ddayBadge(nx.raw) + ' · ' + nx.count + '건';
          }
        }
        return (
          '<button type="button" class="exp-kpi' + (k.tone ? ' tone-' + k.tone : '') + '"' +
          (k.key ? ' data-exp-kpi="' + k.key + '"' : '') +
          ' aria-label="' + esc(k.label) + ' 상세 보기">' +
          '<span class="ek-top"><span class="ek-label">' + esc(k.label) + '</span>' +
          '<span class="ek-more">상세 ▸</span></span>' +
          '<span class="ek-value">' + esc(value) +
          (k.unit ? '<small>' + esc(k.unit) + '</small>' : '') + '</span>' +
          (sub ? '<span class="ek-sub">' + sub + '</span>' : '') +
          '</button>'
        );
      }).join('');
    }

    const routine = $('#expRoutine');
    if (routine) {
      routine.innerHTML = (exp.routine || []).map((r) =>
        '<span class="exp-routine-item"><em>' + esc(r.t) + '</em>' +
        '<span class="chip ' + (r.tone || '') + '">' + esc(r.name) + '</span></span>'
      ).join('');
    }

    const items = exp.items || [];
    const list = $('#expList');
    if (list) {
      list.innerHTML = items.length
        ? items.map((it) =>
            '<div class="exp-item">' +
            '<div class="ei-top">' +
            '<span class="ei-cat">' + esc(it.cat) + '</span>' +
            '<span class="ei-tags">' + ddayBadge(it.resultDate, { futureOnly: true }) +
            '<span class="ei-badge ' + (it.tone || '') + '">' + esc(it.status) + '</span></span>' +
            '</div>' +
            '<div class="ei-title">' + esc(it.title) + '</div>' +
            '<div class="ei-when">' + esc(it.when) + '</div>' +
            '</div>'
          ).join('')
        : '<div class="exp-empty">진행 중인 체험단이 없습니다</div>';
    }

    const done = exp.done || [];
    const doneList = $('#expDoneList');
    if (doneList) {
      doneList.innerHTML = done.length
        ? done.map((it) =>
            '<div class="exp-item is-done">' +
            '<div class="ei-top">' +
            '<span class="ei-cat">' + esc(it.cat) + '</span>' +
            '<span class="ei-badge ok">리뷰 완료</span>' +
            '</div>' +
            '<div class="ei-title">' + esc(it.title) + '</div>' +
            '<div class="ei-when">' + esc(it.when) + '</div>' +
            '</div>'
          ).join('')
        : '<div class="exp-empty">' + esc(exp.doneEmpty || '리뷰를 완료하면 여기에 기록됩니다') + '</div>';
    }

    const activeCount = $('#expActiveCount');
    if (activeCount) activeCount.textContent = String(items.length);
    const doneCount = $('#expDoneCount');
    if (doneCount) doneCount.textContent = done.length + '건';
    const updated = $('#expUpdated');
    if (updated) updated.textContent = exp.updated || '';
    const note = $('#expNote');
    if (note) {
      note.textContent = exp.note || '';
      note.hidden = !exp.note;
    }
  }

  /* ---------- 체험단 KPI 상세 바텀시트 ---------- */
  function expChannelTone(ch) {
    return /체험/.test(String(ch)) ? 'gold' : 'cyan';
  }

  function expStatusTone(status) {
    if (status === '당첨') return 'gold';
    if (status === '제출 미확정') return 'warn';
    if (status === '보류') return 'warn';
    if (status === '미당첨') return '';
    return 'ok';
  }

  function openExpApps() {
    const exp = HQ_EXPERIENCE;
    const apps = exp.applications || [];
    const trials = apps.filter((a) => expChannelTone(a.channel) === 'gold').length;
    const surveys = apps.length - trials;

    let html = '';
    html +=
      '<div class="sheet-sec"><div class="hud-label">SUMMARY · 집계</div>' +
      '<div class="exp-mini-grid">' +
      '<div class="exp-mini"><span>총 신청</span><b>' + apps.length + '</b><small>건</small></div>' +
      '<div class="exp-mini"><span>설문·퀴즈</span><b>' + surveys + '</b><small>건</small></div>' +
      '<div class="exp-mini"><span>체험단</span><b>' + trials + '</b><small>건</small></div>' +
      '</div></div>';

    /* 발표 임박 — 가장 가까운 발표일부터 */
    const up = expUpcoming();
    if (up.length) {
      const top = up.slice(0, 4);
      html +=
        '<div class="sheet-sec"><div class="hud-label">NEXT · 발표 임박 ' + up.length + '건</div>' +
        '<div class="exp-next-list">' +
        top
          .map(
            (r) =>
              '<div class="exp-next-row">' +
              ddayBadge(r.app.resultDate) +
              '<div class="enr-body"><div class="enr-title">' + esc(r.app.title) + '</div>' +
              '<div class="enr-meta"><span>📅 ' + esc(r.app.resultDate) + '</span>' +
              '<span>' + esc(r.app.channel) + '</span></div></div>' +
              '</div>'
          )
          .join('') +
        (up.length > top.length
          ? '<div class="exp-next-more">외 ' + (up.length - top.length) + '건은 아래 전체 목록에서 확인</div>'
          : '') +
        '</div></div>';
    }

    html +=
      '<div class="sheet-sec"><div class="hud-label">LIST · 최신순 ' + apps.length + '건</div>' +
      (apps.length
        ? '<div class="exp-detail-scroll">' +
          apps
            .map(
              (a) => {
                const info = ddayInfo(a.resultDate);
                const imminent = info && info.diff >= 0 && info.diff <= 3;
                return (
                  '<div class="exp-drow' + (imminent ? ' is-imminent' : '') + '">' +
                  '<div class="edr-top">' +
                  '<span class="edr-date">' + esc(a.date) + '</span>' +
                  '<span class="edr-ch ' + expChannelTone(a.channel) + '">' + esc(a.channel) + '</span>' +
                  '<span class="ei-badge ' + expStatusTone(a.status) + '">' + esc(a.status) + '</span>' +
                  '</div>' +
                  '<div class="edr-title">' + esc(a.title) + '</div>' +
                  '<div class="edr-meta"><span>🎁 ' + esc(a.prize) + '</span>' +
                  '<span class="edr-res">📅 ' + esc(a.resultDate) + ddayBadge(a.resultDate) + '</span>' +
                  '<span class="edr-agent">수행 ' + esc(a.agent || '미표기') + '</span></div>' +
                  '</div>'
                );
              }
            )
            .join('') +
          '</div>'
        : '<div class="exp-empty">신청 내역이 없습니다</div>') +
      '</div>';

    const hold = exp.onHold || [];
    if (hold.length) {
      html +=
        '<div class="sheet-sec"><div class="hud-label">HOLD · 보류 ' + hold.length + '건 (중복 응모 방지 · 신청 건수 미포함)</div>' +
        '<div class="exp-detail-scroll">' +
        hold
          .map(
            (a) =>
              '<div class="exp-drow">' +
              '<div class="edr-top">' +
              '<span class="edr-date">' + esc(a.date) + '</span>' +
              '<span class="edr-ch ' + expChannelTone(a.channel) + '">' + esc(a.channel) + '</span>' +
              '<span class="ei-badge ' + expStatusTone(a.status) + '">' + esc(a.status) + '</span>' +
              '</div>' +
              '<div class="edr-title">' + esc(a.title) + '</div>' +
              '<div class="edr-meta"><span>' + esc(a.resultDate) + '</span>' +
              '<span class="edr-agent">수행 ' + esc(a.agent || '미표기') + '</span></div>' +
              '</div>'
          )
          .join('') +
        '</div></div>';
    }

    if (exp.note) html += '<div class="exp-detail-note">' + esc(exp.note) + '</div>';

    openSheet(
      {
        id: 'exp-apps',
        code: 'EXP-01',
        name: '누적 신청 내역',
        en: 'Applications · ' + apps.length,
        status: '집계 중',
        summary: '최신순 전체 신청 · 임박한 발표일은 위 NEXT에서 먼저',
        blocks: html
      },
      'exp'
    );
  }

  function openExpWins() {
    const exp = HQ_EXPERIENCE;
    const wins = exp.wins || [];
    const pending = exp.winsPending || [];

    let html = '';
    html +=
      '<div class="sheet-sec"><div class="hud-label">WON · 당첨 ' + wins.length + '건</div>' +
      (wins.length
        ? wins
            .map(
              (w) =>
                '<div class="exp-wincard">' +
                '<div class="ewc-top"><span class="edr-ch gold">' + esc(w.channel) + '</span>' +
                '<span class="ei-badge gold">당첨</span></div>' +
                '<div class="ewc-title">' + esc(w.title) + '</div>' +
                '<div class="ewc-rows">' +
                '<div><span>당첨 확인</span><b>' + esc(w.wonAt) + '</b></div>' +
                '<div><span>출고</span><b>' + esc(w.ship) + '</b></div>' +
                '<div><span>수령</span><b>' + esc(w.receipt) + '</b></div>' +
                '<div><span>리뷰</span><b>' + esc(w.review) + '</b></div>' +
                '</div>' +
                '<div class="ewc-next">→ ' + esc(w.next) + '</div>' +
                '</div>'
            )
            .join('')
        : '<div class="exp-empty">진행 중인 당첨이 없습니다</div>') +
      '</div>';

    html +=
      '<div class="sheet-sec"><div class="hud-label">WATCH · 발표 대기 ' + pending.length + '건</div>' +
      (pending.length
        ? pending
            .map(
              (p) =>
                '<div class="exp-drow">' +
                '<div class="edr-top"><span class="edr-ch cyan">' + esc(p.channel) + '</span>' +
                '<span class="ei-tags">' + ddayBadge(p.when, { futureOnly: true }) +
                '<span class="ei-badge cyan">발표 대기</span></span></div>' +
                '<div class="edr-title">' + esc(p.title) + '</div>' +
                '<div class="edr-meta"><span>📅 ' + esc(p.when) + '</span></div>' +
                '</div>'
            )
            .join('')
        : '<div class="exp-empty">발표를 기다리는 건이 없습니다</div>') +
      '</div>';

    openSheet(
      {
        id: 'exp-wins',
        code: 'EXP-02',
        name: '당첨 · 수령 현황',
        en: 'Wins · ' + wins.length,
        status: '진행 중',
        summary: '당첨 ' + wins.length + '건 · 출고·수령·리뷰 상태 추적',
        blocks: html
      },
      'exp'
    );
  }

  function openExpReviews() {
    const exp = HQ_EXPERIENCE;
    const rev = exp.reviews || { waiting: [], done: [], guide: [] };
    const waiting = rev.waiting || [];
    const done = rev.done || [];

    let html = '';
    html +=
      '<div class="sheet-sec"><div class="hud-label">TO WRITE · 리뷰 대기 ' + waiting.length + '건</div>' +
      (waiting.length
        ? waiting
            .map(
              (r) =>
                '<div class="exp-drow">' +
                '<div class="edr-top"><span class="edr-ch gold">' + esc(r.channel) + '</span>' +
                '<span class="ei-badge warn">리뷰 대기</span></div>' +
                '<div class="edr-title">' + esc(r.title) + '</div>' +
                '<div class="edr-meta"><span>📦 ' + esc(r.when) + '</span><span>🗓 ' + esc(r.due) + '</span></div>' +
                '</div>'
            )
            .join('')
        : '<div class="exp-empty">지금 작성할 리뷰가 없습니다</div>') +
      '</div>';

    html +=
      '<div class="sheet-sec"><div class="hud-label">DONE · 리뷰 완료 ' + done.length + '건</div>' +
      (done.length
        ? done
            .map(
              (r) =>
                '<div class="exp-drow">' +
                '<div class="edr-top"><span class="edr-ch">' + esc(r.channel) + '</span>' +
                '<span class="ei-badge ok">리뷰 완료</span></div>' +
                '<div class="edr-title">' + esc(r.title) + '</div>' +
                '<div class="edr-meta"><span>🗓 ' + esc(r.when) + '</span></div>' +
                '</div>'
            )
            .join('')
        : '<div class="exp-empty">리뷰를 완료하면 여기에 기록됩니다</div>') +
      '</div>';

    if (rev.guide && rev.guide.length) {
      html +=
        '<div class="sheet-sec"><div class="hud-label">RULE · 리뷰 작성 조건</div>' +
        '<ul class="exp-guide">' +
        rev.guide.map((g) => '<li>' + esc(g) + '</li>').join('') +
        '</ul></div>';
    }

    openSheet(
      {
        id: 'exp-reviews',
        code: 'EXP-03',
        name: '리뷰 대기 · 완료',
        en: 'Reviews · ' + waiting.length + ' / ' + done.length,
        status: '진행 중',
        summary: '대기 ' + waiting.length + '건 · 완료 ' + done.length + '건',
        blocks: html
      },
      'exp'
    );
  }

  function openExpPoints() {
    const exp = HQ_EXPERIENCE;
    const pts = exp.points || { total: '0', rows: [], note: '' };
    const rows = pts.rows || [];

    let html = '';
    html +=
      '<div class="sheet-sec"><div class="hud-label">BALANCE · 적립 누계</div>' +
      '<div class="exp-mini-grid" style="grid-template-columns:1fr">' +
      '<div class="exp-mini"><span>합산 누계</span><b>' + esc(pts.total) + '</b><small>원</small></div>' +
      '</div></div>';

    html +=
      '<div class="sheet-sec"><div class="hud-label">DETAIL · 출처별</div>' +
      '<div style="display:flex;flex-direction:column;gap:7px">' +
      rows
        .map(
          (r) =>
            '<div class="exp-prow ' + (r.tone || '') + '">' +
            '<div><div class="ep-name">' + esc(r.name) + '</div>' +
            '<span class="ep-note">' + esc(r.note) + '</span></div>' +
            '<div class="ep-amount">' + esc(r.amount) + '</div>' +
            '</div>'
        )
        .join('') +
      '</div></div>';

    if (pts.note) html += '<div class="exp-detail-note">' + esc(pts.note) + '</div>';

    openSheet(
      {
        id: 'exp-points',
        code: 'EXP-04',
        name: '포인트 적립 내역',
        en: 'Points · ' + pts.total + ' KRW',
        status: '집계 중',
        summary: '쿠파스 누계 ' + pts.total + '원 · 외부 체험단 플랫폼은 연동 대기 0원',
        blocks: html
      },
      'exp'
    );
  }

  /* ---------- view switching ---------- */
  function switchView(name) {
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('is-active', v.id === 'view-' + name);
    });
    document.querySelectorAll('.tab').forEach((t) => {
      const on = t.dataset.view === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (name === 'schedule') renderSchedule();
    if (name === 'exp') renderExperience();
    if (name === 'it') renderIT();
    if (name === 'kw') renderKeywordLedger();
  }

  /* ---------- PWA ---------- */
  function initPWA() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    let deferred = null;
    const btn = $('#installBtn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferred = e;
      if (btn) btn.hidden = false;
    });
    if (btn) {
      btn.addEventListener('click', async () => {
        if (!deferred) return;
        deferred.prompt();
        try { await deferred.userChoice; } catch (e) {}
        deferred = null;
        btn.hidden = true;
      });
    }
    window.addEventListener('appinstalled', () => {
      if (btn) btn.hidden = true;
    });
  }

  /* ---------- boot ---------- */
  /* ============================================================
     v175 — 아크 원자로: 10칸 풀차지(큰 코어) + 연속 스윕(작은 코어)
     · 자비스 가슴 코어(#jcReactor svg) + 전술 레이더 중앙 코어(.fb-svg)
     · 360°를 10등분: 한 칸이 36° 중 33.6°를 차지, 칸 사이는 2.4° 얇은 슬릿만
       → 10칸이 다 차면 동그라미 100%가 빈틈없이 꽉 찬 링
     · 12시에서 시작해 시계방향: 1~9번은 650ms 간격(0.65~5.85초),
       9번 뒤 1.35초 뜸을 들였다가(피칭 딜레이) 10번이 7.2초에 묵직하게 켜지며 100% 완충
     · 자비스 가슴(작은 코어)은 끊지 않고 링이 연속으로 쭉— 차오르다가(90%까지 5.85초)
       마지막 10%는 뜸을 들이며 7.2초에 100% — 두 코어 동일 타이밍
     · 작은 칸 → 큰 칸 느낌은 각도가 아니라 두께로 — 10번 100 기준
       1번 80 / 2번 82 / 3번 85 / 4번 88 / 5번 91 / 6번 93 / 7번 95 / 8번 97 / 9번 99 / 10번 100
     · 10칸이 차는 순간(7.2초) 코어 + 링이 한 번 짠! 하고 밝아지는 0.5초 완충 플래시
       → 끝나면 아우라를 켠 채 그대로 유지 (리셋 없음)
     ============================================================ */
  const ARC_NS = 'http://www.w3.org/2000/svg';
  const ARC_STEP_MS = 650;            /* 1~9번 칸 간격 */
  const ARC_BRACE_MS = 1350;          /* 9번 뒤 변신 직전 뜸 들이는 시간 (10번 칸 지연) */
  const ARC_COUNT = 10;
  const ARC_SLOT = 360 / ARC_COUNT;   /* 칸 하나의 몫 36° */
  const ARC_GAP = 2.4;                /* 칸 사이 슬릿 2.4° → 한 칸 33.6° */
  const ARC_FLASH_MS = 500;           /* 완충 플래시 길이 */
  const ARC_SWEEP_MS = ARC_STEP_MS * (ARC_COUNT - 1) + ARC_BRACE_MS;  /* 5850 + 1350 = 7200ms */
  /* 10번 칸 두께 = 1.00 기준으로 1~10번 상대 두께 (1·2번도 튼실하게 시작) */
  const ARC_THICK_RATIO = [0.80, 0.82, 0.85, 0.88, 0.91, 0.93, 0.95, 0.97, 0.99, 1.00];

  const ARC_CORES = [
    { /* 자비스 가슴 코어 — viewBox 400×400 · 작아서 끊지 않고 7.2초 연속 스윕 */
      sel: '#jcReactor > svg',
      uid: 'jc',
      mode: 'sweep',
      cx: 200, cy: 200,
      rOut: 148, sweepR: 135, sweepW: 21,
      auraW: 12
    },
    { /* 전술 레이더 중앙 코어 — viewBox 1200×800 · 빈틈없는 10칸 단계 충전 */
      sel: '.floor-board > .fb-svg',
      uid: 'fb',
      mode: 'segments',
      cx: 600, cy: 400,
      rOut: 148, thickMax: 28,
      auraW: 10
    }
  ];

  function arcPt(cx, cy, r, deg) {
    const a = (deg * Math.PI) / 180;
    return { x: cx + r * Math.sin(a), y: cy - r * Math.cos(a) };
  }

  /* 둥근 모서리의 부채꼴 사다리꼴 — 바깥 호가 길 안쪽 호가 짧은 베벨 형태
     (그룹 rotate 대신 좌표 자체를 돌려 그립니다 — 코어 CSS의 transform-origin 영향을 받지 않게) */
  function arcSectorPath(cx, cy, rOut, rIn, rot, halfOut, halfIn, rad) {
    const A = arcPt(cx, cy, rOut, rot - halfOut);
    const B = arcPt(cx, cy, rOut, rot + halfOut);
    const C = arcPt(cx, cy, rIn, rot + halfIn);
    const D = arcPt(cx, cy, rIn, rot - halfIn);
    const dAo = (rad / rOut) * 57.29578;
    const dAi = (rad / rIn) * 57.29578;
    const A1 = arcPt(cx, cy, rOut, rot - halfOut + dAo);
    const B1 = arcPt(cx, cy, rOut, rot + halfOut - dAo);
    const C2 = arcPt(cx, cy, rIn, rot + halfIn - dAi);
    const D1 = arcPt(cx, cy, rIn, rot - halfIn + dAi);
    const unit = (p, q) => {
      const dx = q.x - p.x, dy = q.y - p.y;
      const l = Math.hypot(dx, dy) || 1;
      return { x: dx / l, y: dy / l };
    };
    const uBC = unit(B, C), uCB = unit(C, B), uDA = unit(D, A), uAD = unit(A, D);
    const B2 = { x: B.x + uBC.x * rad, y: B.y + uBC.y * rad };
    const C1 = { x: C.x + uCB.x * rad, y: C.y + uCB.y * rad };
    const D2 = { x: D.x + uDA.x * rad, y: D.y + uDA.y * rad };
    const A2 = { x: A.x + uAD.x * rad, y: A.y + uAD.y * rad };
    const f = (p) => p.x.toFixed(2) + ' ' + p.y.toFixed(2);
    return 'M ' + f(A1) +
      ' A ' + rOut + ' ' + rOut + ' 0 0 1 ' + f(B1) +
      ' Q ' + f(B) + ' ' + f(B2) +
      ' L ' + f(C1) +
      ' Q ' + f(C) + ' ' + f(C2) +
      ' A ' + rIn + ' ' + rIn + ' 0 0 0 ' + f(D1) +
      ' Q ' + f(D) + ' ' + f(D2) +
      ' L ' + f(A2) +
      ' Q ' + f(A) + ' ' + f(A1) + ' Z';
  }

  function arcLinePath(cx, cy, r, rot, half) {
    const a = arcPt(cx, cy, r, rot - half);
    const b = arcPt(cx, cy, r, rot + half);
    return 'M ' + a.x.toFixed(2) + ' ' + a.y.toFixed(2) +
      ' A ' + r + ' ' + r + ' 0 0 1 ' + b.x.toFixed(2) + ' ' + b.y.toFixed(2);
  }

  function arcChargeMarkup(cfg) {
    return arcChargeFrame(cfg, chargeBody(cfg));
  }

  /* 코어 공통 겉틀(아우라·플래시) + 모드별 충전 몸통 */
  function arcChargeFrame(cfg, body) {
    const uid = cfg.uid;
    const isSweep = cfg.mode === 'sweep';
    const bloomR = cfg.rOut + 8;
    const flashRingR = isSweep ? cfg.sweepR : cfg.rOut - cfg.thickMax * 0.45;
    const braceR = isSweep ? cfg.sweepR : cfg.rOut - 1;
    return '' +
      '<defs>' +
        '<radialGradient id="asFill_' + uid + '" gradientUnits="userSpaceOnUse" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + cfg.rOut + '">' +
          '<stop offset="0.72" stop-color="#22D3EE" stop-opacity="0.55"/>' +
          '<stop offset="0.86" stop-color="#7CF3FF" stop-opacity="0.78"/>' +
          '<stop offset="0.945" stop-color="#DFFCFF" stop-opacity="0.92"/>' +
          '<stop offset="1" stop-color="#FFFFFF" stop-opacity="1"/>' +
        '</radialGradient>' +
        '<linearGradient id="swLite_' + uid + '" x1="0.18" y1="0" x2="0.82" y2="1">' +
          '<stop offset="0%" stop-color="#FFFFFF"/>' +
          '<stop offset="32%" stop-color="#EAFDFF"/>' +
          '<stop offset="70%" stop-color="#7CF3FF"/>' +
          '<stop offset="100%" stop-color="#22D3EE"/>' +
        '</linearGradient>' +
        '<radialGradient id="asBloom_' + uid + '" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#DFFCFF" stop-opacity="0.16"/>' +
          '<stop offset="42%" stop-color="#7CF0FF" stop-opacity="0.10"/>' +
          '<stop offset="72%" stop-color="#38E1FF" stop-opacity="0.07"/>' +
          '<stop offset="100%" stop-color="#22D3EE" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<radialGradient id="asBurst_' + uid + '" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>' +
          '<stop offset="34%" stop-color="#EAFDFF" stop-opacity="0.34"/>' +
          '<stop offset="66%" stop-color="#7CF3FF" stop-opacity="0.14"/>' +
          '<stop offset="100%" stop-color="#22D3EE" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<radialGradient id="asHalo_' + uid + '" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#CFFBFF" stop-opacity="0.42"/>' +
          '<stop offset="52%" stop-color="#7CF3FF" stop-opacity="0.30"/>' +
          '<stop offset="78%" stop-color="#38E1FF" stop-opacity="0.14"/>' +
          '<stop offset="100%" stop-color="#22D3EE" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<filter id="swBlur_' + uid + '" x="-40%" y="-40%" width="180%" height="180%">' +
          '<feGaussianBlur stdDeviation="4"/>' +
        '</filter>' +
      '</defs>' +
      '<g class="arc-charge" data-core="' + uid + '" data-mode="' + cfg.mode + '" aria-hidden="true">' +
        '<circle class="as-bloom" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + bloomR + '" fill="url(#asBloom_' + uid + ')"/>' +
        '<circle class="as-aura-glow" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (cfg.rOut + cfg.auraW * 0.7) +
          '" fill="none" stroke="#38E1FF" stroke-width="' + cfg.auraW + '" opacity="0"/>' +
        '<circle class="as-aura-core" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (cfg.rOut * 0.62) +
          '" fill="none" stroke="#7CF3FF" stroke-width="2" opacity="0"/>' +
        body +
        '<circle class="as-brace-ring" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + braceR +
          '" fill="none" stroke="#DFFCFF" stroke-width="1.6" opacity="0"/>' +
        '<circle class="as-flash" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (cfg.rOut + 10) +
          '" fill="url(#asBurst_' + uid + ')" opacity="0"/>' +
        '<circle class="as-flash-halo" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (cfg.rOut + 46) +
          '" fill="url(#asHalo_' + uid + ')" opacity="0"/>' +
        '<circle class="as-flash-wave" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (cfg.rOut + 4) +
          '" fill="none" stroke="#D9FDFF" stroke-width="2.4" opacity="0"/>' +
        '<circle class="as-flash-ring" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + flashRingR +
          '" fill="none" stroke="#EAFDFF" stroke-width="2" opacity="0"/>' +
      '</g>';
  }

  /* 모드별 충전 몸통 — segments(큰 코어 10칸) / sweep(작은 코어 연속 링) */
  function chargeBody(cfg) {
    if (cfg.mode === 'sweep') return sweepBody(cfg);

    const uid = cfg.uid;
    const halfOut = (ARC_SLOT - ARC_GAP) / 2;   /* 16.8° → 한 칸 33.6° */
    const halfIn = halfOut - 0.45;              /* 안쪽 슬릿만 살짝 넓혀 입체감 */
    const segs = [];
    for (let i = 0; i < ARC_COUNT; i++) {
      const th = cfg.thickMax * ARC_THICK_RATIO[i];
      const rOut = cfg.rOut;
      const rIn = rOut - th;
      const rad = Math.min(th * 0.30, 1.8);
      const rot = i * ARC_SLOT;
      const d = arcSectorPath(cfg.cx, cfg.cy, rOut, rIn, rot, halfOut, halfIn, rad);
      const rimHalf = Math.max(halfOut - (0.95 / rOut) * 57.29578, halfOut * 0.62);
      const rim = arcLinePath(cfg.cx, cfg.cy, rOut - 0.9, rot, rimHalf);
      const mid = arcLinePath(cfg.cx, cfg.cy, rOut - th * 0.44, rot, halfIn * 0.84);
      const midIn = arcLinePath(cfg.cx, cfg.cy, rOut - th + 1.6, rot, halfIn * 0.9);
      segs.push(
        '<g class="as" data-i="' + (i + 1) + '">' +
          '<path class="as-slot" d="' + d + '"/>' +
          '<path class="as-lit" d="' + d + '" fill="url(#asFill_' + uid + ')"/>' +
          '<path class="as-edge" d="' + d + '"/>' +
          '<path class="as-rim" d="' + rim + '"/>' +
          '<path class="as-mid" d="' + mid + '"/>' +
          '<path class="as-mid as-mid-in" d="' + midIn + '"/>' +
        '</g>'
      );
    }
    return segs.join('');
  }

  /* 작은 코어 — 360° 링이 5.85초에 90%까지 쭉 이어지고, 마지막 10%는 뜸을 들이며 7.2초 완성 */
  function sweepBody(cfg) {
    const uid = cfg.uid;
    const r = cfg.sweepR, w = cfg.sweepW;
    const C = +(2 * Math.PI * r).toFixed(2);
    const MID = +(C * 0.1).toFixed(2);
    const dash = 'stroke-dasharray:' + C + ';stroke-dashoffset:' + C +
      ';--sw-len:' + C + ';--sw-mid:' + MID +
      ';animation-duration:' + (ARC_SWEEP_MS / 1000) + 's';
    const tr = ' transform="rotate(-90 ' + cfg.cx + ' ' + cfg.cy + ')"';
    const arc = (cls, extra) =>
      '<circle class="' + cls + '" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + r +
      '" fill="none" ' + extra + ' style="' + dash + '"' + tr + '/>';
    return '' +
      '<g class="as-sweep">' +
        '<circle class="sw-track" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + r +
          '" fill="none" stroke="#061A26" stroke-width="' + (w + 2) + '" opacity="0.9"/>' +
        '<circle class="sw-edge" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (r + w / 2 + 1.6) +
          '" fill="none" stroke="rgba(56,224,255,0.24)" stroke-width="1"/>' +
        '<circle class="sw-edge" cx="' + cfg.cx + '" cy="' + cfg.cy + '" r="' + (r - w / 2 - 1.6) +
          '" fill="none" stroke="rgba(56,224,255,0.18)" stroke-width="1"/>' +
        arc('sw-glow', 'stroke="#22D3EE" stroke-width="' + (w + 7) + '" filter="url(#swBlur_' + uid + ')"') +
        arc('sw-body', 'stroke="url(#swLite_' + uid + ')" stroke-width="' + w + '"') +
        arc('sw-core', 'stroke="#F2FEFF" stroke-width="4.6"') +
      '</g>' +
      '<g class="sw-head-g" style="transform-origin:' + cfg.cx + 'px ' + cfg.cy + 'px;animation-duration:' + (ARC_SWEEP_MS / 1000) + 's">' +
        '<circle class="sw-head-halo" cx="' + cfg.cx + '" cy="' + (cfg.cy - r) +
          '" r="11" fill="#7CF3FF" opacity="0.55" filter="url(#swBlur_' + uid + ')"/>' +
        '<circle class="sw-head" cx="' + cfg.cx + '" cy="' + (cfg.cy - r) + '" r="4.2" fill="#FFFFFF"/>' +
      '</g>';
  }
  function mountArcCharge(cfg) {
    const svg = document.querySelector(cfg.sel);
    if (!svg || svg.dataset.arcCharge === '1') return null;
    const tpl = document.createElement('template');
    tpl.innerHTML = '<svg xmlns="' + ARC_NS + '">' + arcChargeMarkup(cfg) + '</svg>';
    const src = tpl.content.firstElementChild;
    if (!src) return null;
    while (src.firstChild) svg.appendChild(src.firstChild);
    svg.dataset.arcCharge = '1';
    return svg.querySelector('.arc-charge');
  }

  function initArcCharge() {
    const groups = [];
    ARC_CORES.forEach((cfg) => {
      const g = mountArcCharge(cfg);
      if (g) groups.push(g);
    });
    if (!groups.length) return;

    const segGroups = groups.filter((g) => g.dataset.mode === 'segments');

    /* 100% 완충 — 코어·링이 한 번 짠! 밝아지는 완충 플래시 뒤 is-full 유지 */
    const burst = () => {
      groups.forEach((g) => {
        g.classList.remove('is-bracing');
        g.classList.add('is-full', 'is-flash');
      });
      setTimeout(() => {
        groups.forEach((g) => g.classList.remove('is-flash'));
      }, ARC_FLASH_MS + 80);
    };

    let step = 0;
    const light = () => {
      segGroups.forEach((g) => {
        const seg = g.querySelector('.as[data-i="' + (step + 1) + '"]');
        if (seg) seg.classList.add('is-on');
      });
      step += 1;
      if (step >= ARC_COUNT) { burst(); return; }
      if (step === ARC_COUNT - 1) {
        /* 9칸까지 차오름 — 마지막 10번 앞에서 에너지를 머금고 버티는 피칭 딜레이 */
        groups.forEach((g) => g.classList.add('is-bracing'));
        setTimeout(light, ARC_BRACE_MS);
        return;
      }
      setTimeout(light, ARC_STEP_MS);
    };

    groups.forEach((g) => g.classList.add('is-charging'));
    setTimeout(light, ARC_STEP_MS);
  }

  function boot() {
    initHeader();
    renderJarvisCore();
    renderSignal();
    renderAdpost();
    renderDrafts();
    renderSos();
    renderHot();
    renderMap();
    initArcCharge();
    renderCards();
    renderNextOp();
    renderSchedule();
    renderExperience();
    renderIT();

    document.querySelectorAll('.tab').forEach((t) => {
      t.addEventListener('click', () => switchView(t.dataset.view));
    });

    const expKpiWrap = $('#expKpi');
    if (expKpiWrap) {
      expKpiWrap.addEventListener('click', (e) => {
        const card = e.target.closest ? e.target.closest('[data-exp-kpi]') : null;
        if (!card) return;
        const kind = card.getAttribute('data-exp-kpi');
        if (kind === 'apps') openExpApps();
        else if (kind === 'wins') openExpWins();
        else if (kind === 'reviews') openExpReviews();
        else if (kind === 'points') openExpPoints();
      });
    }

    /* J.A.R.V.I.S. 코어의 '50 신청' 칩 → 체험단 누적 신청 상세(EXP-01) */
    const jcAppsChip = $('#jcApps');
    if (jcAppsChip) {
      jcAppsChip.addEventListener('click', (e) => {
        e.preventDefault();
        openExpApps();
      });
    }

    /* 아크 원자로 코어(자비스 가슴 + 전술 레이더 중앙) → 월간 당첨 성과 보드 모달 */
    ['jcReactor', 'fbCoreBtn'].forEach((id) => {
      const btn = $('#' + id);
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openWinModal();
      });
    });

    const winCloseBtn = $('#winModalClose');
    if (winCloseBtn) winCloseBtn.addEventListener('click', () => closeWinModal(false));

    const winBackdrop = $('#winModalBackdrop');
    if (winBackdrop) winBackdrop.addEventListener('click', () => closeWinModal(false));

    const backdrop = $('.sheet-backdrop');
    if (backdrop) backdrop.addEventListener('click', () => closeSheet(false));

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (winModalOpen) {
        closeWinModal(false);
        return;
      }
      if (sheetOpen) closeSheet(false);
    });

    window.addEventListener('popstate', () => {
      if (winModalOpen) {
        closeWinModal(true);
        return;
      }
      if (sheetOpen) closeSheet(true);
    });

    // keep "next operation" fresh
    setInterval(renderNextOp, 60000);

    // manifest shortcuts (#schedule / #exp / #it)
    const hash = (location.hash || '').replace('#', '');
    if (hash === 'schedule' || hash === 'exp' || hash === 'it' || hash === 'kw') switchView(hash);

    /* v296 — 오늘 할 일은 끝난 항목을 최근 3개만 남긴다 (과거 완료가 계속 쌓이지 않게) */
    const todoList = (tasks) => {
      const list = tasks || [];
      const doneIdx = [];
      list.forEach((t, i) => {
        if (t && typeof t === 'object' && t.done) doneIdx.push(i);
      });
      const keep = {};
      doneIdx.slice(-3).forEach((i) => { keep[i] = true; });
      return list
        .map((t, i) => ({ t, i }))
        .filter(({ t, i }) => !(t && typeof t === 'object' && t.done) || keep[i])
        .map(({ t, i }) => (t && typeof t === 'object' ? Object.assign({}, t, { _i: i }) : t));
    };

    const todoBtn = $('#todayTodoBtn');
    if (todoBtn) {
      todoBtn.addEventListener('click', () => {
        const t = HQ_META.todayTodos || { note: '', tasks: [], times: [] };
        openSheet({
          id: 'today-todos',
          code: 'TODAY',
          name: '오늘 할 일 & 진행 상황',
          en: 'Daily Action Board',
          emblem: '📋',
          status: '진행 중',
          summary: (HQ_META.signal && HQ_META.signal.text) || '',
          goal: t.note || '',
          tasks: todoList(t.tasks),
          times: t.times || [],
          agents: ['원장님', '피클부장', '뮤즈요원', 'Aside']
        }, 'div');
      });
    }

    initPWA();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ============================================================
   v176 · 게이지 3종 + 지금 뜨는 것 + 주간 검색량 (개편안 B)
   - 부스터(자동차 계기판 시동 세리머니): 스크롤 진입 1회 · 게이지 터치 · 발행 버튼
     게이지마다 180ms 딜레이를 두고 순차 구동
   ============================================================ */
(function () {
  var host = document.getElementById('gpBody');
  var listsHost = document.getElementById('gpLists');
  if (!host || typeof HQ_GAUGES === 'undefined') return;
  var C = 2 * Math.PI * 50;
  var state = { acct: '모카', sel: {}, coupas: {} };
  var NAMES = ['모카', '테디', '호야'];
  var LIST_MAX = 6;   /* v296 — 지금 뜨는 것 · 주간 검색량 · JARVIS LOG는 최근 6개까지만 보여준다 */
  var monthLbl = (new Date().getMonth() + 1) + '월';

  function stars(n) { var s = ''; for (var i = 0; i < 5; i++) s += i < n ? '★' : '☆'; return s; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function ring(frac, lab, num, cap, tone, extra) {
    var off = (C * (1 - Math.max(0, Math.min(1, frac)))).toFixed(2);
    return '<div class="gp-ringwrap tone-' + (tone || 'cyan') + '" role="button" aria-label="게이지 부스터"' + (extra || '') + '>' +
      '<svg viewBox="0 0 118 118" width="100%" height="100%">' +
      '<circle class="gp-track" cx="59" cy="59" r="50"></circle>' +
      '<circle class="gp-val ' + (tone || 'cyan') + '" cx="59" cy="59" r="50" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off + '" data-off="' + off + '"></circle></svg>' +
      '<div class="gp-center"><div class="gp-lab">' + lab + '</div><div class="gp-num">' + num + '</div><div class="gp-cap">' + cap + '</div></div></div>';
  }
  function tabs(activeFirst) {
    return '<div class="gp-tabs">' + NAMES.map(function (n) {
      return '<button type="button" class="gp-tab' + (state.acct === n ? ' on' : '') + '" data-acct="' + n + '">' + n + '</button>';
    }).join('') + '</div>';
  }
  function chk(id, on, gold, lab) {
    return (lab ? '<span class="gp-chk-lab' + (gold ? ' gold' : '') + '">' + lab + '</span>' : '') +
      '<button type="button" class="gp-chk' + (gold ? ' gold' : '') + (on ? ' on' : '') + '" data-chk="' + id + '" aria-pressed="' + !!on + '">' + (on ? '✓' : '') + '</button>';
  }

  function render() {
    var d = HQ_GAUGES.accounts[state.acct];
    var v = d.visit, a = d.adpost, r = d.rank;
    var vFrac = v.value == null ? 0 : v.value / v.goal;
    var aFrac = a.value == null ? 0 : a.value / 300000;
    var rFrac = r ? r.inCnt / r.total : 0;
    var html = '<div class="gp-gauges">' +
      '<div class="gp-g">' + ring(vFrac, 'VISIT · ' + state.acct, v.value == null ? '—' : v.value.toLocaleString(), '일 방문 / 목표 ' + v.goal.toLocaleString(), 'gold') +
        tabs() + '</div>' +
      '<div class="gp-g">' + ring(aFrac, 'ADPOST', a.value == null ? '—' : a.value.toLocaleString() + '<small>원</small>', monthLbl + ' 수익 / 월 30', 'cyan') +
        '<div class="gp-sub">' + esc(a.note) + '</div></div>' +
      '<div class="gp-g">' + ring(rFrac, 'RANK · ' + state.acct, r ? r.inCnt + '<small>/' + r.total + '</small>' : '—', '순위권 / 이번 주 발행', 'emerald', ' data-rank="1"') +
        tabs() + '</div>' +
      '</div>';

    var listsHtml = '<div class="gp-card"><h4>지금 뜨는 것 · ' + state.acct + '<button type="button" class="gp-refresh" id="gpRefreshHot">↻ 새로고침</button></h4>';
    if (!d.hot.length) listsHtml += '<div class="gp-empty">준비 중이에요</div>';
    d.hot.slice(0, LIST_MAX).forEach(function (h) {
      var id = 'hot:' + h.name;
      listsHtml += '<div class="gp-row"><div><div class="gp-name">' + esc(h.name) +
        '<span class="gp-tag">' + esc(h.tag) + '</span><span class="gp-tag' + (h.mood === '단발성' ? ' gold' : '') + '">' + h.mood + '</span></div>' +
        '<div class="gp-ksub">월 검색량 ' + h.vol + ' · ' + stars(h.stars) + '</div></div>' +
        '<span class="gp-chks">' + chk(id, !!state.sel[state.acct + '|' + id]) + '</span></div>';
    });
    listsHtml += '</div>';

    listsHtml += '<div class="gp-card"><h4>주간 검색량 · ' + state.acct + '</h4>';
    if (!d.weekly) listsHtml += '<div class="gp-empty">준비 중이에요</div>';
    else {
      listsHtml += '<div class="gp-period">집계 기간 · ' + esc(d.weekly.period) + '</div>';
      d.weekly.keywords.forEach(function (k) {
        var id = 'kw:' + k.name;
        var chks = '';
        if (k.coupas) chks += chk('cp:' + k.name, !!state.coupas[state.acct + '|' + id], true, '쿠파스');
        chks += chk(id, !!state.sel[state.acct + '|' + id], false, k.coupas ? '발행' : '');
        listsHtml += '<div class="gp-row"><div><div class="gp-name">' + esc(k.name) +
          (k.empty ? '<span class="gp-tag">빈집</span>' : '') +
          '<span class="gp-tag' + (k.mood === '단발성' ? ' gold' : '') + '">' + k.mood + '</span></div>' +
          '<div class="gp-ksub">월 검색량 ' + k.vol + ' · ' + stars(k.stars) +
          (k.coupas ? ' · <span class="gp-gold">쿠파스 가능</span>' : '') + '</div></div>' +
          '<span class="gp-chks">' + chks + '</span></div>';
      });
    }
    var nSel = Object.keys(state.sel).filter(function (k) { return state.sel[k] && k.indexOf(state.acct + '|') === 0; }).length;
    var nCp = Object.keys(state.coupas).filter(function (k) { return state.coupas[k] && k.indexOf(state.acct + '|') === 0; }).length;
    listsHtml += '<div class="gp-bar"><span class="gp-count">선택 ' + nSel + '개' +
      (nCp ? ' · 쿠파스 ' + nCp + '개는 공정위 문구 포함' : '') +
      '</span><button type="button" class="gp-go" id="gpGo">선택한 소재 발행하기</button></div></div>';
    listsHtml += '<div class="gp-note">탭을 바꾸면 계정별 현황·키워드로 교체 · 검색량은 검색광고 API 실측 · 목록은 최근 ' + LIST_MAX + '개까지</div>';
    host.innerHTML = html;
    if (listsHost) listsHost.innerHTML = listsHtml;
    bind();
  }

  function boost() {
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    host.querySelectorAll('.gp-val').forEach(function (el, i) {
      var rest = parseFloat(el.getAttribute('data-off'));
      if (reduce || !el.animate) { el.style.strokeDashoffset = rest; return; }
      if (el._gpAnim) { try { el._gpAnim.cancel(); } catch (e) {} }
      el.style.strokeDashoffset = C;
      /* 풀 스윕 세리머니: 9시 출발 → 시계방향 한 바퀴(9시 복귀) → 원위치 → 실제 수치로 */
      var anim = el.animate([
        { strokeDashoffset: C + 'px', offset: 0, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        { strokeDashoffset: '0px', offset: 0.34, easing: 'cubic-bezier(0.32, 0, 0.2, 1)' },
        { strokeDashoffset: C + 'px', offset: 0.55, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        { strokeDashoffset: rest + 'px', offset: 1 }
      ], { duration: 2400, delay: 90, fill: 'both' });
      el._gpAnim = anim;
      anim.onfinish = function () { el.style.strokeDashoffset = rest; try { anim.cancel(); } catch (e) {} };
    });
  }

  function openRank() {
    var old = document.getElementById('gpModal');
    if (old) old.remove();
    var d = HQ_GAUGES.accounts[state.acct];
    var r = d.rank;
    var rows = '';
    if (!r || !r.posts || !r.posts.length) {
      rows = '<div class="gp-empty">아직 집계 전이에요</div>';
    } else {
      var sorted = r.posts.slice().sort(function (x, y) {
        var rx = x.rank == null ? 9999 : x.rank, ry = y.rank == null ? 9999 : y.rank;
        return rx - ry;
      });
      rows = sorted.map(function (p) {
        var badge = p.rank == null ? '<span class="gp-rk none">확인 전</span>'
          : p.rank === 0 ? '<span class="gp-rk none">10위 밖</span>'
          : '<span class="gp-rk' + (p.rank <= 10 ? ' in' : '') + '">' + p.rank + '위</span>';
        return '<div class="gp-rk-row">' + badge + '<div class="gp-rk-main"><div class="gp-rk-title">' +
          esc(p.title) + '</div>' + (p.keyword ? '<div class="gp-rk-kw">검색어 · ' + esc(p.keyword) + '</div>' : '') + '</div></div>';
      }).join('');
    }
    var m = document.createElement('div');
    m.id = 'gpModal'; m.className = 'gp-modal';
    m.innerHTML = '<div class="gp-modal-card"><div class="gp-modal-head"><div><div class="gp-modal-title">이번 주 발행 순위 · ' +
      state.acct + '</div><div class="gp-modal-period">' + (r && r.period ? esc(r.period) : '') +
      (r ? ' · 순위권 ' + r.inCnt + '/' + r.total : '') + '</div></div>' +
      '<button type="button" class="gp-modal-x" aria-label="닫기">✕</button></div>' + rows +
      '<div class="gp-modal-foot">순위권 = 블로그 검색 10위 이내 · 주간 점검 때 실측해 채워요</div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) m.remove(); });
    m.querySelector('.gp-modal-x').addEventListener('click', function () { m.remove(); });
  }

  function toast(msg) {
    var t = document.getElementById('gpToast');
    if (!t) { t = document.createElement('div'); t.id = 'gpToast'; t.className = 'gp-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function copyText(text, done, fail) {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); }); }
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) done();
      else if (fail) fail();
      else toast('복사가 안 됐어요 — 채팅에 직접 적어주세요');
    }
  }

  function bind() {
    host.querySelectorAll('.gp-tab').forEach(function (b) {
      b.addEventListener('click', function () { state.acct = b.getAttribute('data-acct'); render(); });
    });
    (listsHost || host).querySelectorAll('.gp-chk').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-chk');
        if (id.indexOf('cp:') === 0) { var k = state.acct + '|kw:' + id.slice(3); state.coupas[k] = !state.coupas[k]; if (state.coupas[k]) state.sel[k] = true; }
        else { var pk = state.acct + '|' + id; state.sel[pk] = !state.sel[pk]; }
        render();
      });
    });
    host.querySelectorAll('.gp-ringwrap').forEach(function (w) { w.addEventListener('click', function () { boost(); if (w.hasAttribute('data-rank')) openRank(); }); });
    var rf = document.getElementById('gpRefreshHot');
    if (rf) rf.addEventListener('click', function () {
      var hookUrl = null;
      try { hookUrl = localStorage.getItem('hqSignalWebhook'); } catch (e) {}
      if (!hookUrl) {
        hookUrl = window.prompt('신호를 보낼 웹훅 주소를 한 번만 붙여넣어 주세요 (모카 공장에 넣어둔 주소와 같은 것)');
        if (!hookUrl) return;
        try { localStorage.setItem('hqSignalWebhook', hookUrl.trim()); } catch (e) {}
        hookUrl = hookUrl.trim();
      }
      var msg = '[상황실 새로고침] @뮤즈 ' + state.acct + ' 지금 뜨는 것 새로고침해줘';
      rf.disabled = true;
      rf.textContent = '신호 보내는 중…';
      fetch(hookUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'payload=' + encodeURIComponent(JSON.stringify({ text: msg })) }).then(function () {
        toast('신호 보냈어요 — 스캔이 끝나면 이 화면이 자동으로 바뀌어요');
        rf.textContent = '↻ 스캔 중…';
        rf.classList.add('is-scanning');
        var base = null;
        var tries = 0;
        var poll = setInterval(function () {
          tries++;
          fetch('js/data.js?poll=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (txt) {
            if (base === null) { base = txt; return; }
            if (txt !== base) { clearInterval(poll); location.reload(); }
            if (tries > 18) { clearInterval(poll); rf.textContent = '↻ 새로고침'; rf.classList.remove('is-scanning'); rf.disabled = false; }
          }).catch(function () {});
        }, 20000);
      }).catch(function () {
        try { localStorage.removeItem('hqSignalWebhook'); } catch (e) {}
        rf.disabled = false;
        rf.textContent = '↻ 새로고침';
        toast('신호 전송이 안 됐어요 — 버튼을 다시 누르면 주소를 다시 물어봐요');
      });
    });
    var go = document.getElementById('gpGo');
    if (go) go.addEventListener('click', function () {
      boost();
      var d = HQ_GAUGES.accounts[state.acct];
      var lines = [];
      d.hot.slice(0, LIST_MAX).forEach(function (h) { if (state.sel[state.acct + '|hot:' + h.name]) lines.push('- ' + h.name + ' (지금 뜨는 것)'); });
      if (d.weekly) d.weekly.keywords.forEach(function (k) {
        if (state.sel[state.acct + '|kw:' + k.name]) lines.push('- ' + k.name + ' (주간 검색량)' + (state.coupas[state.acct + '|kw:' + k.name] ? ' · 쿠파스 포함 — 공정위 문구를 넣어 작성' : ''));
      });
      if (!lines.length) { toast('선택한 소재가 없어요 — 먼저 체크해주세요'); return; }
      var text = '[상황실 발행주문] @뮤즈 ' + state.acct + ' 블로그 소재 ' + lines.length + '개 발행 준비해줘\n' + lines.join('\n');
      var hookUrl = null;
      try { hookUrl = localStorage.getItem('hqSignalWebhook'); } catch (e) {}
      if (!hookUrl) {
        // 웹훅이 저장 안 된 기기에서는 프롬프트로 막지 않고, 지시문 복사 + 뮤즈 채팅 열기로 자동 전환한다.
        // 모바일에서 새 탭을 먼저 열면 클립보드 권한이 끊길 수 있어 복사를 먼저 시작하고 채팅을 연다.
        var cmdText = text.replace('[상황실 발행주문] @뮤즈 ', '상황실 지시: ');
        copyText(cmdText, function () {
          toast('웹훅이 없어서 지시문을 복사했어요 — 채팅에 붙여넣으면 시작해요');
        }, function () {
          // 복사까지 실패하면 키워드 장부와 같은 수동 복사 모달로 지시문을 띄운다
          if (window.hqShowCmdModal) window.hqShowCmdModal(cmdText);
          else toast('복사가 안 됐어요 — 채팅에 직접 적어주세요');
        });
        window.open('https://muse.ai', '_blank');
        return;
      }
      go.disabled = true;
      var oldLbl = go.textContent;
      go.textContent = '신호 보내는 중…';
      fetch(hookUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'payload=' + encodeURIComponent(JSON.stringify({ text: text })) }).then(function () {
        go.textContent = '주문 접수됨 · 준비 중';
        toast('발행 주문을 슬랙에 보냈어요 — 준비되면 알려드릴게요');
        setTimeout(function () { go.disabled = false; go.textContent = oldLbl; }, 4000);
      }).catch(function () {
        try { localStorage.removeItem('hqSignalWebhook'); } catch (e) {}
        go.disabled = false;
        go.textContent = oldLbl;
        toast('신호 전송이 안 됐어요 — 다시 누르면 주소를 다시 물어봐요');
      });
    });
  }

  render();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { boost(); io.disconnect(); } });
    }, { threshold: 0.3 });
    io.observe(host);
  }
})();

/* v189 — 원자로 차징 라벨 사이클 (CSS 9초 사이클과 동기) */
(function () {
  var el = document.getElementById('fbCharge');
  if (!el) return;
  var steps = [
    [0, 'CHARGING', ''],
    [2700, 'CHARGING 1', 's1'],
    [4500, 'CHARGING 2', 's2'],
    [6300, 'CHARGING 3', 's3'],
    [7400, 'FULL CHARGE', 'full']
  ];
  function run() {
    steps.forEach(function (s) {
      setTimeout(function () { el.textContent = s[1]; el.className = 'fb-tag fb-charge ' + s[2]; }, s[0]);
    });
  }
  run();
  setInterval(run, 9000);
})();

/* ============================================================
   v195 · 자비스 작업 모니터 — 블로그 글 작업 라이브 현황
   - HQ_LIVE(jobs·log)를 자비스 HUD 결로 렌더. 블로그 작업만 표시.
   ============================================================ */
(function () {
  var host = document.getElementById('liveBody');
  if (!host || typeof HQ_LIVE === 'undefined') return;
  var upd = document.getElementById('liveUpdated');
  if (upd) upd.textContent = '업데이트 ' + HQ_LIVE.updated.slice(5).replace('-', '/');
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var runCnt = HQ_LIVE.jobs.filter(function (j) { return j.state === 'run'; }).length;
  /* v296 — 카드·로그는 최근 6개까지만 (진행 중 우선 → 최근 완료 순) */
  var LIVE_MAX = 6;
  var shownJobs = HQ_LIVE.jobs.filter(function (j) { return j.state === 'run'; })
    .concat(HQ_LIVE.jobs.filter(function (j) { return j.state === 'wait'; }))
    .concat(HQ_LIVE.jobs.filter(function (j) { return j.state === 'done'; }))
    .slice(0, LIVE_MAX);
  var reactor = '<span class="live-reactor' + (runCnt ? ' on' : '') + '" aria-hidden="true">' +
    '<svg viewBox="0 0 48 48"><defs><radialGradient id="lrCoreGrad"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#A5F3FC"/><stop offset="100%" stop-color="rgba(34,211,238,.15)"/></radialGradient></defs>' +
    '<circle class="lr-o" cx="24" cy="24" r="21.5"/><circle class="lr-h" cx="24" cy="24" r="18"/><circle class="lr-m" cx="24" cy="24" r="14.5"/><circle class="lr-i" cx="24" cy="24" r="9.5"/><circle class="lr-c" cx="24" cy="24" r="4.4" fill="url(#lrCoreGrad)"/></svg>' +
    '<span class="live-sweep"></span></span>';
  var html = '<div class="live-status">' + reactor +
    (runCnt
      ? '<span class="live-dot run"></span><b>작업 중 ' + runCnt + '건 진행</b><span class="live-st-sub">써칭 중 · 말씀하시면 바로 처리할게요</span>'
      : '<span class="live-dot"></span><b>STANDBY</b><span class="live-st-sub">대기 중 · 진행 중인 작업이 없어요</span>') +
    '</div>';
  shownJobs.forEach(function (j) {
    var steps = HQ_LIVE.stages.map(function (s, i) {
      var cls = i < j.stage ? 'done' : (i === j.stage ? (j.state === 'wait' && j.pct >= 100 ? 'done' : 'now') : '');
      return '<span class="live-step ' + cls + '">' + s + '</span>' + (i < HQ_LIVE.stages.length - 1 ? '<span class="live-arrow">›</span>' : '');
    }).join('');
    var stateLab = j.state === 'run' ? '작업 중' : (j.state === 'done' ? '완료' : '대기');
    html += '<div class="live-job ' + j.state + '">' +
      '<div class="live-job-top"><span class="live-acct">' + esc(j.acct) + '</span>' +
      '<span class="live-title">' + esc(j.title) + '</span>' +
      '<span class="live-state ' + j.state + '">' + stateLab + '</span></div>' +
      '<div class="live-steps">' + steps + '</div>' +
      '<div class="live-bar"><i style="width:' + Math.max(0, Math.min(100, j.pct)) + '%"></i></div>' +
      '<div class="live-note"><span>' + esc(j.note) + '</span><b>' + j.pct + '%</b></div></div>';
  });
  if (HQ_LIVE.log && HQ_LIVE.log.length) {
    var shownLog = HQ_LIVE.log.slice(0, LIVE_MAX);
    html += '<div class="live-log"><div class="live-log-h">JARVIS LOG<span class="live-log-cnt">최근 ' + shownLog.length + '건</span></div>' + shownLog.map(function (l) {
      return '<div class="live-log-row"><span class="live-log-t">' + esc(l.t) + '</span><span>' + esc(l.msg) + '</span></div>';
    }).join('') + '</div>';
  }
  host.innerHTML = html;
})();

/* ============================================================
   v196 · 부팅 인트로 — 접속 시 자비스 로그인 시퀀스 (세션당 1회, 탭하면 스킵)
   ============================================================ */
(function () {
  var el = document.getElementById('bootIntro');
  if (!el) return;
  var seen = false;
  try { seen = !!sessionStorage.getItem('hqBooted'); } catch (e) {}
  if (seen) { el.remove(); return; }
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  el.hidden = false;
  var timers = [];
  var done = false;
  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem('hqBooted', '1'); } catch (e) {}
    el.classList.add('off');
    setTimeout(function () { el.remove(); }, 600);
  }
  var step = reduce ? 40 : 1;
  // 글자 조립 J.A.R.V.I.S
  var word = document.getElementById('bootWord');
  'J.A.R.V.I.S'.split('').forEach(function (ch, i) {
    var s = document.createElement('span');
    s.textContent = ch;
    word.appendChild(s);
    timers.push(setTimeout(function () { s.classList.add('show'); }, 175 * step * (i + 1)));
  });
  // 신원 확인 시퀀스 (사용자 지정 문구) — 홀로그램 타이핑 + 점 진행
  var lines = [
    { base: '신원을 확인중입니다.', dots: 4 },
    { base: '스켄중', dots: 3 },
    { base: '걱정원장님 신원확인 - 입장가능합니다.', dots: 0 }
  ];
  var box = document.getElementById('bootLines');
  function typeLine(idx) {
    if (done || idx >= lines.length) return;
    var item = lines[idx];
    var txt = item.base;
    var full = txt + (item.dots ? ' ' + new Array(item.dots).fill('.').join(' ') : '');
    var d = document.createElement('div');
    d.className = 'boot-line type' + (idx === lines.length - 1 ? ' strong' : '');
    var span = document.createElement('span');
    var cur = document.createElement('span');
    cur.className = 'boot-cursor';
    cur.textContent = '▌';
    d.appendChild(span); d.appendChild(cur);
    box.appendChild(d);
    d.classList.add('show');
    if (reduce) {
      span.textContent = full;
      cur.remove();
      timers.push(setTimeout(function () { typeLine(idx + 1); }, 90));
      if (idx === lines.length - 1) timers.push(setTimeout(finish, 350));
      return;
    }
    var ci = 0;
    var iv = setInterval(function () {
      if (done) { clearInterval(iv); return; }
      ci++;
      span.textContent = txt.slice(0, ci);
      if (ci >= txt.length) {
        clearInterval(iv);
        var di = 0;
        function dotStep() {
          if (done) return;
          if (di < item.dots) {
            di++;
            span.textContent = txt + ' ' + new Array(di).fill('.').join(' ');
            timers.push(setTimeout(dotStep, 300));
          } else {
            span.textContent = full;
            cur.remove();
            timers.push(setTimeout(function () { typeLine(idx + 1); }, 200));
            if (idx === lines.length - 1) {
              timers.push(setTimeout(function () {
                var b = document.getElementById('bootBurst');
                if (b) b.classList.add('go');
              }, 200));
              timers.push(setTimeout(finish, 500));
            }
          }
        }
        if (item.dots) timers.push(setTimeout(dotStep, 300));
        else dotStep();
      }
    }, 30);
    timers.push(iv);
  }
  timers.push(setTimeout(function () { typeLine(0); }, reduce ? 200 : 1450));
  el.addEventListener('click', finish);
})();

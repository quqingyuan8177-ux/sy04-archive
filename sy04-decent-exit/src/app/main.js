window.SY04 = window.SY04 || {};
(function (S) {
  'use strict';

  /* ======================================================================
     数据挂载
     ====================================================================== */
  var W = window.WORLD_DATA || {};
  var CHARS = window.CHARACTERS || [];
  var RELS = window.RELATIONSHIPS || [];
  var LAYOUT = window.RELATIONSHIP_LAYOUT || {};
  var TL = window.TIMELINE || {};

  var META = W.meta || {};
  var GATE = W.loginGate || {};
  var U = W.uiCopy || {};
  var UC = U.clearance || {};
  var US = U.search || {};
  var UE = U.emptyState || {};
  var UR = U.redaction || {};
  var UCH = U.charts || {};
  var UO = U.outingSimulator || {};
  var UEG = U.easterEggs || {};
  var UEGG = U.emptyStateGroup || {};
  var UTL = U.timeline || {};
  var UTR = U.trpg || {};
  var UORG = U.org || {};
  var CORG = W.coverOrg || {};
  var L = U.labels || {};
  var F = L.fields || {};
  var LD = L.dept || {};
  var HB = W.handbook || {};
  var PRESETS = W.outingPresets || {};
  var KP = window.KP_RULES_DATA || {};
  var KP_SK = KP.storageKeys || {};

  var SVGNS = 'http://www.w3.org/2000/svg';
  var root = document.documentElement;

  var LIFE_KEYS = ['smoking', 'drinking', 'stamina', 'nightlife', 'obsession'];
  var LV2_KEYS = ['hiddenAlias', 'anomaly', 'secretHobby', 'note', 'connections'];
  var LV3_KEYS = ['trueRole', 'trueReason', 'mechanism', 'coreWound', 'taboo', 'chenYanLink', 'asymmetry', 'coreQuestion'];
  var SKIP_KEYS = { redacted: 1, unfiled: 1 };
  var FILTER_KEYS = { all: 'filterAll', formal: 'filterFormal', anchor_slot: 'filterAnchor', external: 'filterExternal', other_dept: 'filterOtherDept', liaison: 'filterLiaison', guest: 'filterGuest', case_linked: 'filterCaseLinked' };

  /* ======================================================================
     工具
     ====================================================================== */
  var motionMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(motionMQ && motionMQ.matches); }

  var store = {
    get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.sessionStorage.setItem(k, String(v)); } catch (e) { /* file:// 下不可用时静默 */ } }
  };
  var KEY_CLEAR = 'sy04.clearance';
  var KEY_ENTERED = 'sy04.entered';
  var KEY_MODE = 'sy04.appMode';

  function clampLv(n) { return n >= 3 ? 3 : (n === 2 ? 2 : 1); }
  function clampMode(m) { return (m === 'map' || m === 'trpg' || m === 'larp') ? m : 'archive'; }
  function $(id) { return document.getElementById(id); }
  function txt(v) { return v == null ? '' : String(v); }
  function asList(v) {
    if (v == null || v === '') return [];
    return Object.prototype.toString.call(v) === '[object Array]' ? v : [v];
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null && text !== '') n.textContent = String(text);
    return n;
  }
  function sv(tag, attrs, text) {
    var n = document.createElementNS(SVGNS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] != null) n.setAttribute(k, attrs[k]);
      }
    }
    if (text != null) n.textContent = String(text);
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }
  function later(fn, ms) { return window.setTimeout(fn, ms); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i], i); }
  function keys(o) { return o ? Object.keys(o) : []; }
  function restart(node, cls) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }

  function byId(id) {
    for (var i = 0; i < CHARS.length; i++) if (CHARS[i].id === id) return CHARS[i];
    return null;
  }
  function displayName(c) { return (c.alias && c.alias.length) ? c.alias[0] : c.name; }
  function playableChars() {
    var out = [];
    each(CHARS, function (c) { if (c.playable === true) out.push(c); });
    return out;
  }
  function tierByStamp(s) {
    var t = W.tiers || [];
    for (var i = 0; i < t.length; i++) if (t[i].stamp === s) return t[i];
    return null;
  }
  function tierByClearance(lv) {
    var t = W.tiers || [];
    for (var i = 0; i < t.length; i++) if (t[i].clearance === lv) return t[i];
    return null;
  }
  function hasEgg(name) {
    for (var i = 0; i < CHARS.length; i++) if (CHARS[i].easterEgg === name) return CHARS[i];
    return null;
  }
  function isDark() { return state.clearance >= 2; }
  function gateKey() { return state.clearance >= 3 ? 'lv3' : 'lv1'; }
  function orderedKeys(obj, preferred) {
    var out = [];
    each(preferred, function (k) { if (obj && obj[k] != null && !SKIP_KEYS[k]) out.push(k); });
    each(keys(obj), function (k) { if (out.indexOf(k) === -1 && !SKIP_KEYS[k] && obj[k] != null) out.push(k); });
    return out;
  }

  /* ======================================================================
     全局状态
     ====================================================================== */
  var state = {
    clearance: clampLv(parseInt(store.get(KEY_CLEAR), 10) || 1),
    entered: store.get(KEY_ENTERED) === '1',
    appMode: clampMode(store.get(KEY_MODE) || 'archive'),
    selectedId: CHARS.length ? CHARS[0].id : null,
    query: '',
    filter: 'all',
    dim: 'all',
    venue: null,
    caidao: null,
    tlFilter: 'all',
    openTiers: {},
    openCases: {},
    trpgCharId: (function () { for (var i = 0; i < CHARS.length; i++) if (CHARS[i].playable === true) return CHARS[i].id; return null; })(),
    trpgTarget: 60,
    trpgSkill: '',
    trpgLogs: [],
    banterTag: 'all',
    kpOpen: store.get(KP_SK.kpOpen || 'sy04.kpOpen') === '1',
    kpModuleId: store.get(KP_SK.moduleId || 'sy04.kpModuleId') || 'G-01',
    kpTab: 'scene',
    kpPlTab: 'plCard',
    kpSceneIdx: 0,
    kpSilence: 100,
    kpCaidao: 0,
    kpTimerSec: (KP.counters && KP.counters.qingjiao && KP.counters.qingjiao.durationSec) || 180,
    kpTimerRunning: false,
    kpTimerExpired: false,
    kpToast: null,
    kpDelivered: (function () {
      try {
        var raw = store.get(KP_SK.delivered || 'sy04.kpDelivered');
        return raw ? JSON.parse(raw) : {};
      } catch (e) { return {}; }
    })(),
    kpCopiedId: '',
    kpCopyStatus: '',
    kpHighlightClause: '',
    _kpInitialized: false,
    larpMode: false
  };
  var timers = { hint: 0, bulk: 0, ghost: 0, lost: 0, glitch: 0, glitchOff: 0, redact: [], tlRedact: [] };
  function clearRedactTimers(bucket) {
    if (!bucket || bucket === 'redact') {
      each(timers.redact, function (id) { clearTimeout(id); });
      timers.redact = [];
    }
    if (!bucket || bucket === 'tlRedact') {
      each(timers.tlRedact, function (id) { clearTimeout(id); });
      timers.tlRedact = [];
    }
  }

  /* ======================================================================
     印章
     ====================================================================== */
  function makeStamp(text) {
    var t = tierByStamp(text);
    var s = el('span', 'stamp stamp--' + (t ? t.code : 'G'));
    s.appendChild(el('span', 'stamp-text', text));
    if (t) s.setAttribute('title', t.code + ' · ' + t.label);
    return s;
  }
  function landStamp(s) {
    if (!s || reduced()) return;
    restart(s, 'is-landing');
  }

  /* ======================================================================
     模式切换（档案总览 / 跑团台 / 剧本杀）
     ====================================================================== */
  function syncModeView() {
    var mode = clampMode(state.appMode);
    state.appMode = mode;
    state.larpMode = (mode === 'larp');
    var app = $('app');
    if (app) {
      app.setAttribute('data-mode', mode);
      app.classList.toggle('is-larp-active', mode === 'larp');
      app.classList.toggle('is-trpg-active', mode === 'trpg');
    }
    var cm = $('cityMap');
    var kp = $('kpConsole');
    var larp = $('larpStage');
    if (cm) cm.hidden = (mode !== 'map');
    if (kp) kp.hidden = (mode !== 'trpg');
    if (larp) larp.hidden = (mode !== 'larp');

    var ms = $('modeSwitch');
    if (ms) {
      each(ms.querySelectorAll('.mode-btn'), function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === mode));
      });
    }
    if (mode === 'map' && S.renderCityMap) S.renderCityMap();
    if (mode === 'trpg' && S.renderKpConsole) S.renderKpConsole();
    if (mode === 'larp' && S.renderLarpStage) S.renderLarpStage();
  }

  function setAppMode(mode, opt) {
    opt = opt || {};
    var next = clampMode(mode);
    state.appMode = next;
    store.set(KEY_MODE, next);
    syncModeView();
    if (!opt.noScroll && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    }
  }

  /* ======================================================================
     顶栏 · 双层标题 / 权限切换
     ====================================================================== */
  function buildBrand() {
    var h = clear($('brandTitle'));
    var a = el('span', 't-lv1');
    a.appendChild(document.createTextNode(txt(META.lv1Title)));
    a.appendChild(el('span', 't-strike'));
    var b = el('span', 't-lv3', META.lv3Title);
    h.appendChild(a);
    h.appendChild(b);
  }

  function buildClearanceSwitch() {
    var wrap = clear($('clearanceSwitch'));
    wrap.setAttribute('aria-label', txt(L.clearanceGroup));
    each([1, 2, 3], function (lv) {
      var b = el('button', 'lv-btn', UC['lv' + lv + 'Label']);
      b.type = 'button';
      b.setAttribute('data-lv', String(lv));
      b.addEventListener('click', function () { setClearance(lv); });
      wrap.appendChild(b);
    });
  }

  function setClearance(lv) {
    lv = clampLv(lv);
    if (lv === state.clearance) return;
    clearRedactTimers();
    state.clearance = lv;
    store.set(KEY_CLEAR, lv);
    applyClearance({});
    showSwitchHint(lv);
  }

  function applyClearance(opt) {
    opt = opt || {};
    var lv = state.clearance;
    root.setAttribute('data-clearance', String(lv));

    var flipped = lv >= 2;
    var title = $('brandTitle');
    var wasFlipped = title.classList.contains('is-flipped');
    title.classList.toggle('is-flipped', flipped);
    title.setAttribute('aria-label', flipped ? txt(META.lv3Title) : txt(META.lv1Title));
    clearTimeout(timers.glitch);
    clearTimeout(timers.glitchOff);
    title.classList.remove('is-glitch');
    if (flipped !== wasFlipped && !opt.initial && !reduced()) {
      timers.glitch = later(function () {
        title.classList.add('is-glitch');
        timers.glitchOff = later(function () { title.classList.remove('is-glitch'); }, 340);
      }, flipped ? 430 : 250);
    }
    $('brandCode').textContent = txt(flipped ? META.lv3Code : META.lv1Code);
    document.title = txt(flipped ? META.lv3Title : META.lv1Title);

    var btns = $('clearanceSwitch').querySelectorAll('.lv-btn');
    each(btns, function (b) {
      b.setAttribute('aria-pressed', String(parseInt(b.getAttribute('data-lv'), 10) === lv));
    });

    renderStaticCopy();
    S.renderRoster();
    S.renderDept();
    S.renderDossier();
    S.renderOrgMap();
    S.renderRelations();
    S.renderTimeline();
    S.renderOuting();
    syncModeView();
    renderFooter();
    if (!$('handbook').hidden) S.renderHandbook();
  }

  function showSwitchHint(lv) {
    var n = $('switchHint');
    n.textContent = txt(UC['switchHintLv' + lv]);
    restart(n, 'is-on');
    clearTimeout(timers.hint);
    timers.hint = later(function () { n.classList.remove('is-on'); }, 2600);
  }

  function renderStaticCopy() {
    if ($('mapNavBtn')) $('mapNavBtn').textContent = txt(UC.mapNavBtn || '汐川地图');
    if ($('kpNavBtn')) $('kpNavBtn').textContent = txt(KP.navBtnLabel || '跑团台');
    if ($('larpNavBtn')) $('larpNavBtn').textContent = '剧本杀';
    $('handbookBtn').textContent = txt(UC.handbookBtn);
    $('backGateBtn').textContent = txt(UC.backToGateBtn);

    var input = $('searchInput');
    input.placeholder = txt(isDark() ? US.placeholderLv3 : US.placeholderLv1);
    input.setAttribute('aria-label', input.placeholder);
    var clr = $('searchClear');
    clr.textContent = txt(US.clearLabel);
    clr.hidden = !state.query;

    $('rosterKicker').textContent = txt(L.rosterKicker);
    $('rosterTitle').textContent = txt(L.rosterTitle);
    $('externalNote').textContent = txt(US.externalNote);

    var tabs = clear($('rosterFilters'));
    each(keys(FILTER_KEYS), function (k) {
      var b = el('button', 'tab', US[FILTER_KEYS[k]]);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.filter === k));
      b.addEventListener('click', function () {
        state.filter = k;
        renderStaticCopy();
        S.renderRoster();
      });
      tabs.appendChild(b);
    });
  }

  function renderFooter() {
    var g = GATE[gateKey()] || {};
    $('footLeft').textContent = txt(g.footerLeft);
    $('footRight').textContent = txt(g.footerRight);
    if (state.clearance >= 3 && hasEgg('chenyan_ghost') && state.entered) S.startGhost();
    else S.stopGhost();
  }

  function bind() {
    $('gateBtn').addEventListener('click', S.passGate);
    $('backGateBtn').addEventListener('click', S.showGate);
    $('handbookBtn').addEventListener('click', function () { S.openHandbook(); });

    var ms = $('modeSwitch');
    if (ms) {
      each(ms.querySelectorAll('.mode-btn'), function (b) {
        b.addEventListener('click', function () {
          setAppMode(b.getAttribute('data-mode'));
        });
      });
    }

    var input = $('searchInput');
    input.addEventListener('input', function () {
      state.query = input.value;
      $('searchClear').hidden = !state.query;
      S.renderRoster();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && input.value) { e.stopPropagation(); input.value = ''; state.query = ''; $('searchClear').hidden = true; S.renderRoster(); }
    });
    $('searchClear').addEventListener('click', function () {
      input.value = '';
      state.query = '';
      $('searchClear').hidden = true;
      S.renderRoster();
      input.focus();
    });

    $('handbook').addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.getAttribute && t.getAttribute('data-close')) S.closeHandbook();
    });
    document.addEventListener('keydown', function (e) {
      if ($('handbook').hidden) return;
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); S.closeHandbook(); }
      else if (e.key === 'Tab') S.trapFocus(e);
    });
  }

  function init() {
    if (!window.WORLD_DATA) return;
    buildBrand();
    buildClearanceSwitch();
    bind();
    root.setAttribute('data-clearance', String(state.clearance));
    if (state.entered) {
      $('gate').hidden = true;
      $('app').hidden = false;
      applyClearance({ initial: true });
    } else {
      applyClearance({ initial: true });
      S.showGate();
    }
  }

  S.W = W; S.CHARS = CHARS; S.RELS = RELS; S.LAYOUT = LAYOUT; S.TL = TL;
  S.META = META; S.GATE = GATE; S.U = U; S.UC = UC; S.US = US; S.UE = UE; S.UR = UR;
  S.UCH = UCH; S.UO = UO; S.UEG = UEG; S.UEGG = UEGG; S.UTL = UTL; S.UTR = UTR; S.UORG = UORG;
  S.CORG = CORG; S.L = L; S.F = F; S.LD = LD; S.HB = HB; S.PRESETS = PRESETS;
  S.SVGNS = SVGNS; S.root = root;
  S.LIFE_KEYS = LIFE_KEYS; S.LV2_KEYS = LV2_KEYS; S.LV3_KEYS = LV3_KEYS; S.SKIP_KEYS = SKIP_KEYS; S.FILTER_KEYS = FILTER_KEYS;
  S.KEY_CLEAR = KEY_CLEAR; S.KEY_ENTERED = KEY_ENTERED;
  S.reduced = reduced; S.store = store; S.clampLv = clampLv; S.$ = $; S.txt = txt; S.asList = asList;
  S.el = el; S.sv = sv; S.clear = clear; S.later = later; S.rand = rand; S.each = each; S.keys = keys;
  S.restart = restart; S.byId = byId; S.displayName = displayName; S.playableChars = playableChars;
  S.tierByStamp = tierByStamp; S.tierByClearance = tierByClearance; S.hasEgg = hasEgg;
  S.isDark = isDark; S.gateKey = gateKey; S.orderedKeys = orderedKeys;
  S.state = state; S.timers = timers; S.clearRedactTimers = clearRedactTimers;
  S.makeStamp = makeStamp; S.landStamp = landStamp;
  S.setClearance = setClearance; S.applyClearance = applyClearance; S.showSwitchHint = showSwitchHint;
  S.setAppMode = setAppMode; S.syncModeView = syncModeView;
  S.renderStaticCopy = renderStaticCopy; S.renderFooter = renderFooter; S.init = init;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    window.setTimeout(init, 0);
  }
})(window.SY04);

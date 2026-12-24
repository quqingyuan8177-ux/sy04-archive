(function (S) {
  'use strict';
  var W = S.W, CHARS = S.CHARS, RELS = S.RELS, LAYOUT = S.LAYOUT, TL = S.TL;
  var META = S.META, GATE = S.GATE, U = S.U, UC = S.UC, US = S.US, UE = S.UE, UR = S.UR;
  var UCH = S.UCH, UO = S.UO, UEG = S.UEG, UEGG = S.UEGG, UTL = S.UTL, UTR = S.UTR, UORG = S.UORG;
  var CORG = S.CORG, L = S.L, F = S.F, LD = S.LD, HB = S.HB, PRESETS = S.PRESETS;
  var SVGNS = S.SVGNS, root = S.root;
  var LIFE_KEYS = S.LIFE_KEYS, LV2_KEYS = S.LV2_KEYS, LV3_KEYS = S.LV3_KEYS, SKIP_KEYS = S.SKIP_KEYS, FILTER_KEYS = S.FILTER_KEYS;
  var KEY_CLEAR = S.KEY_CLEAR, KEY_ENTERED = S.KEY_ENTERED;
  var reduced = S.reduced, store = S.store, clampLv = S.clampLv, $ = S.$, txt = S.txt, asList = S.asList;
  var el = S.el, sv = S.sv, clear = S.clear, later = S.later, rand = S.rand, each = S.each, keys = S.keys;
  var restart = S.restart, byId = S.byId, displayName = S.displayName, playableChars = S.playableChars;
  var tierByStamp = S.tierByStamp, tierByClearance = S.tierByClearance, hasEgg = S.hasEgg;
  var isDark = S.isDark, gateKey = S.gateKey, orderedKeys = S.orderedKeys;
  var state = S.state, timers = S.timers, clearRedactTimers = S.clearRedactTimers;
  var makeStamp = S.makeStamp, landStamp = S.landStamp;

  /* ======================================================================
     登录页 · 4F 消防门
     ====================================================================== */
  function renderGate() {
    var key = gateKey();
    var g = GATE[key] || {};
    var gate = $('gate');
    gate.setAttribute('data-variant', key);
    gate.classList.remove('is-stamping', 'is-opening', 'is-leaving');

    $('gateTopLeft').textContent = txt(g.topLeft);
    $('gateTopRight').textContent = txt(g.topRight);
    $('gateTitle').textContent = txt(g.title);

    var sub = clear($('gateSubtitle'));
    if (g.struckSubtitle) sub.appendChild(el('span', 'gate-struck', g.struckSubtitle));
    sub.appendChild(el('span', 'gate-sub-text', g.subtitle));

    var ul = clear($('gateNotice'));
    each(asList(g.notice), function (line) { ul.appendChild(el('li', null, line)); });

    var ct = clear($('gateContact'));
    var cItems = asList(g.contact);
    ct.hidden = !cItems.length;
    each(cItems, function (it) {
      ct.appendChild(el('dt', null, it.label));
      ct.appendChild(el('dd', null, it.value));
    });

    var btn = $('gateBtn');
    btn.textContent = txt(g.buttonText);
    btn.disabled = false;
    btn.setAttribute('aria-describedby', 'gateHint');
    $('gateHint').textContent = txt(g.hoverHint);

    clear($('gateVerify'));
    $('gateFootLeft').textContent = txt(g.footerLeft);
    $('gateFootRight').textContent = txt(g.footerRight);

    var slot = clear($('gateStamp'));
    var tier = tierByClearance(state.clearance);
    if (tier) slot.appendChild(makeStamp(tier.stamp));
  }

  function showGate() {
    state.entered = false;
    store.set(KEY_ENTERED, '0');
    S.closeHandbook(true);
    if (S.closeGlossary) S.closeGlossary(true);
    clearRedactTimers();
    S.stopGhost();
    S.stopLost();
    renderGate();
    $('gate').hidden = false;
    $('app').hidden = true;
    document.body.classList.add('at-gate');
    later(function () { $('gateBtn').focus(); }, 40);
  }

  function passGate() {
    var btn = $('gateBtn');
    if (btn.disabled) return;
    btn.disabled = true;

    var g = GATE[gateKey()] || {};
    var seq = asList(g.verifySequence);
    var list = clear($('gateVerify'));
    var gate = $('gate');
    var quick = reduced();
    var step = quick ? 80 : Math.max(240, Math.round(1000 / Math.max(seq.length, 1)));

    each(seq, function (line, i) {
      later(function () {
        var li = el('li', 'verify-line', line);
        if (i === seq.length - 1) li.className += ' is-final';
        list.appendChild(li);
      }, 120 + step * i);
    });

    var t0 = 120 + step * seq.length + (quick ? 60 : 220);
    later(function () {
      gate.classList.add('is-stamping');
      landStamp(gate.querySelector('.stamp'));
    }, t0);
    later(function () { gate.classList.add('is-opening'); }, t0 + (quick ? 60 : 700));
    later(enterApp, t0 + (quick ? 140 : 1450));
  }

  function enterApp() {
    state.entered = true;
    store.set(KEY_ENTERED, '1');
    $('app').hidden = false;
    S.applyClearance({ initial: true });
    var gate = $('gate');
    gate.classList.add('is-leaving');
    later(function () {
      gate.hidden = true;
      gate.classList.remove('is-leaving', 'is-opening', 'is-stamping');
      document.body.classList.remove('at-gate');
    }, reduced() ? 0 : 560);
  }


  S.renderGate = renderGate;
  S.showGate = showGate;
  S.passGate = passGate;
  S.enterApp = enterApp;
})(window.SY04);

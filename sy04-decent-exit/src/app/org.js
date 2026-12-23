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
     对外马甲与跨部门架构（#orgMap）
     ====================================================================== */
  function renderOrgMap() {
    var sec = $('orgMap');
    if (!sec) return;
    clear(sec);
    var dark = isDark();

    var head = el('div', 'org-head');
    var hl = el('div');
    hl.appendChild(el('p', 'kicker', UORG.kicker));
    hl.appendChild(el('h2', 'panel-title', dark ? UORG.titleLv3 : UORG.titleLv1));
    hl.appendChild(el('p', 'panel-sub', dark ? UORG.subLv3 : UORG.subLv1));
    head.appendChild(hl);
    sec.appendChild(head);

    var meta = el('dl', 'def-dl org-meta');
    S.defRow(meta, UORG.companyFakeLabel, txt(CORG.companyFake));
    if (CORG.companyEnglish) S.defRow(meta, UORG.companyEnglishLabel, txt(CORG.companyEnglish));
    if (dark) S.defRow(meta, UORG.companyTrueLabel, txt(CORG.companyTrue));
    if (META.officeSite) S.defRow(meta, UORG.addressLabel, txt(META.officeSite) + (META.postalCode ? ('  [' + txt(META.postalCode) + ']') : ''));
    if (META.officePhone) S.defRow(meta, UORG.phoneLabel, txt(META.officePhone) + ' ' + txt(dark ? META.officePhoneNoteLv3 : META.officePhoneNoteLv1));
    S.defRow(meta, UORG.scopeLabel, txt(CORG.businessScope));
    S.defRow(meta, UORG.pitchLabel, txt(CORG.coverPitch));
    sec.appendChild(meta);

    var depts = asList(CORG.departments);
    if (depts.length) {
      sec.appendChild(el('h3', 'sec-title org-subhead', UORG.deptHeading));
      var dg = el('div', 'org-dept-grid');
      each(depts, function (dp) {
        var card = el('article', 'org-dept-card' + (dp.code === 'SY-04' ? ' is-core' : ''));
        var top = el('div', 'org-dept-top');
        top.appendChild(el('span', 'org-dept-code', dp.code));
        card.appendChild(top);
        card.appendChild(el('h4', 'org-dept-fake', dp.nameFake));
        if (dark) card.appendChild(el('p', 'org-dept-true', txt(UORG.deptTrueTag) + dp.nameTrue));
        else card.appendChild(el('p', 'org-dept-true is-locked', UORG.deptLockedTag));
        card.appendChild(el('p', 'org-dept-duty', dp.duty));
        card.appendChild(el('p', 'org-dept-hint', dp.linkHint));
        dg.appendChild(card);
      });
      sec.appendChild(dg);
    }

    var liaisons = asList(CORG.liaisons);
    if (liaisons.length) {
      sec.appendChild(el('h3', 'sec-title org-subhead', UORG.liaisonHeading));
      var lg = el('ul', 'org-liaison-list');
      each(liaisons, function (ls) {
        var li = el('li', 'org-liaison-item');
        li.appendChild(el('span', 'org-liaison-kind', ls.kind));
        li.appendChild(el('span', 'org-liaison-desc', ls.desc));
        lg.appendChild(li);
      });
      sec.appendChild(lg);
    }
  }


  S.renderOrgMap = renderOrgMap;
})(window.SY04);

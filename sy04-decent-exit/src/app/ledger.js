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
     卷宗台账与开放时间线（3 硬锚点 + 开放插槽池 + 伏笔表）
     ====================================================================== */
  function tlScrollToChar(id) {
    if (!byId(id)) return;
    S.selectChar(id, false);
    var dz = $('dossier');
    if (dz && dz.scrollIntoView) dz.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  }
  function tlScrollToCase(caseId) {
    state.tlFilter = 'all';
    state.openCases[caseId] = true;
    renderTimeline();
    later(function () {
      var node = document.getElementById('tl-case-' + caseId);
      if (node && node.scrollIntoView) node.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
    }, 30);
  }
  function makeCaseField(label, text, useRedact) {
    if (!text) return null;
    var row = el('div', 'tl-field');
    row.appendChild(el('dt', null, label));
    var dd = el('dd');
    if (useRedact) dd.appendChild(S.makeRedaction(text));
    else dd.textContent = txt(text);
    row.appendChild(dd);
    return row;
  }

  function renderTimeline() {
    clearRedactTimers('tlRedact');
    var sec = clear($('timeline'));
    var specs = asList(TL.idSpec);
    var cases = asList(TL.cases);
    var fList = asList(TL.foreshadowing);
    var lv = state.clearance;
    var filtersMap = UTL.filters || {};
    var kindMap = UTL.kindLabels || {};

    var head = el('div', 'tl-head');
    var hl = el('div');
    hl.appendChild(el('p', 'kicker', L.timelineKicker));
    hl.appendChild(el('h2', 'panel-title', isDark() ? UTL.titleLv3 : UTL.titleLv1));
    hl.appendChild(el('p', 'panel-sub', isDark() ? UTL.subtitleLv3 : UTL.subtitleLv1));
    head.appendChild(hl);
    sec.appendChild(head);

    if (specs.length) {
      sec.appendChild(el('h3', 'sec-title tl-subhead', UTL.specTitle));
      var sg = el('div', 'tl-phases');
      each(specs, function (sp) {
        var card = el('article', 'tl-phase tl-spec-card');
        card.appendChild(el('span', 'tl-phase-id', sp.prefix));
        card.appendChild(el('h4', 'tl-phase-title', sp.label));
        card.appendChild(el('p', 'tl-phase-desc', sp.desc));
        sg.appendChild(card);
      });
      sec.appendChild(sg);
    }

    var bar = el('div', 'tl-bar');
    var fGroup = el('div', 'tl-filters');
    fGroup.setAttribute('role', 'group');
    each(keys(filtersMap), function (fk) {
      var b = el('button', 'dim-btn', filtersMap[fk]);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.tlFilter === fk));
      b.addEventListener('click', function () { state.tlFilter = fk; renderTimeline(); });
      fGroup.appendChild(b);
    });
    bar.appendChild(fGroup);

    var actions = el('div', 'tl-actions');
    var exAll = el('button', 'btn-line tl-act-btn', UTL.expandAllBtn);
    var coAll = el('button', 'btn-line tl-act-btn', UTL.collapseAllBtn);
    var rvAll = el('button', 'btn-line tl-act-btn', UTL.revealAllBtn);
    var mkAll = el('button', 'btn-line tl-act-btn', UTL.maskAllBtn);
    exAll.type = coAll.type = rvAll.type = mkAll.type = 'button';
    if (lv < 2) {
      rvAll.disabled = mkAll.disabled = true;
      rvAll.title = mkAll.title = txt(UR.bulkDisabledLv1);
    }
    exAll.addEventListener('click', function () {
      each(cases, function (cs) { state.openCases[cs.id] = true; });
      renderTimeline();
    });
    coAll.addEventListener('click', function () {
      state.openCases = {};
      renderTimeline();
    });
    rvAll.addEventListener('click', function () { S.setAllRedactions(sec, true, 'tlRedact'); });
    mkAll.addEventListener('click', function () { S.setAllRedactions(sec, false, 'tlRedact'); });
    actions.appendChild(exAll);
    actions.appendChild(coAll);
    actions.appendChild(rvAll);
    actions.appendChild(mkAll);
    bar.appendChild(actions);
    sec.appendChild(bar);

    var sorted = cases.slice().sort(function (a, b) { return (Number(a.order) || 0) - (Number(b.order) || 0); });
    var flow = el('div', 'tl-flow');

    if (state.tlFilter === 'open') {
      each(specs, function (sp) {
        var sl = el('div', 'tl-slot');
        sl.appendChild(el('span', 'tl-badge tl-badge--slot', sp.prefix));
        sl.appendChild(el('p', 'tl-slot-tone', sp.label));
        sl.appendChild(el('p', 'tl-slot-note', sp.desc));
        flow.appendChild(sl);
      });
      sec.appendChild(flow);
    } else {
      var shown = [];
      each(sorted, function (cs) {
        var tCode = cs.tier || cs.tierActual || 'G';
        if (state.tlFilter === 'all' || state.tlFilter === tCode) shown.push(cs);
      });
      if (!shown.length) flow.appendChild(el('p', 'tl-empty', UTL.emptyFiltered));

      each(shown, function (cs) {
        var unlocked = (cs.clearance || 1) <= lv;
        var isOpen = !!state.openCases[cs.id];
        var kindCls = cs.kind === 'core' ? 'anchor' : 'module';
        var node = el('article', 'tl-case tl-case--' + kindCls + (unlocked ? '' : ' is-locked') + (isOpen ? ' is-open' : ''));
        node.id = 'tl-case-' + cs.id;

        var cHead = el('div', 'tl-case-head');
        var left = el('div', 'tl-case-main');

        var metaRow = el('div', 'tl-case-meta');
        metaRow.appendChild(el('span', 'tl-case-id', cs.id));
        metaRow.appendChild(el('span', 'tl-badge tl-badge--' + kindCls, kindMap[cs.kind] || cs.kind));

        var tierSpan = el('span', 'tl-tier');
        if (cs.mislabeled && unlocked) {
          tierSpan.appendChild(el('span', 'tl-tier-struck', cs.tierShown));
          tierSpan.appendChild(el('span', 'tl-tier-actual', txt(UTL.caseTierActualTag) + cs.tierActual + '\uff08' + txt(UTL.caseTierMislabeled) + '\uff09'));
        } else {
          tierSpan.textContent = txt(UTL.caseTierLabel) + '\uff1a' + txt(cs.tierShown);
        }
        metaRow.appendChild(tierSpan);

        if (cs.chapters) metaRow.appendChild(el('span', 'tl-chapters', cs.chapters));
        left.appendChild(metaRow);

        var displayTitle = unlocked ? cs.title : (cs.clearance >= 3 ? txt(UTL.caseLockedTitle) : cs.title);
        left.appendChild(el('h4', 'tl-case-title', displayTitle));

        if (unlocked) {
          left.appendChild(el('p', 'tl-case-goal', cs.goal));
        } else {
          left.appendChild(el('p', 'tl-case-lock', cs.clearance >= 3 ? UTL.caseLockedLv3 : UTL.caseLockedLv2));
        }
        cHead.appendChild(left);

        var right = el('div', 'tl-case-side');
        var stampText = unlocked ? cs.stamp : (cs.stampLv1 || cs.stamp);
        if (stampText) {
          var stp = makeStamp(stampText);
          stp.classList.add('stamp--mini');
          right.appendChild(stp);
        }
        if (unlocked) {
          var tog = el('button', 'btn-line tl-tog', isOpen ? UTL.caseToggleCollapse : UTL.caseToggleExpand);
          tog.type = 'button';
          tog.setAttribute('aria-expanded', String(isOpen));
          tog.addEventListener('click', function () {
            state.openCases[cs.id] = !state.openCases[cs.id];
            renderTimeline();
          });
          right.appendChild(tog);
        }
        cHead.appendChild(right);
        node.appendChild(cHead);

        if (unlocked && isOpen) {
          var body = el('div', 'tl-case-body');
          var dl = el('dl', 'tl-dl');
          var needRedact = !!cs.redactDetails && lv >= 2;
          var fc = makeCaseField(UTL.caseCoverLabel, cs.coverPlan, false);
          var f1 = makeCaseField(UTL.caseGoalLabel, cs.goal, false);
          var f2 = makeCaseField(UTL.caseResistanceLabel, cs.resistance, false);
          var f3 = makeCaseField(UTL.caseInfoGainLabel, cs.infoGain, needRedact);
          var f4 = makeCaseField(UTL.caseHookLabel, cs.softHook, needRedact);
          if (fc) dl.appendChild(fc);
          if (f1) dl.appendChild(f1);
          if (f2) dl.appendChild(f2);
          if (f3) dl.appendChild(f3);
          if (f4) dl.appendChild(f4);
          body.appendChild(dl);

          if (cs.handouts && cs.handouts.length) {
            var hoWrap = el('div', 'tl-handouts');
            hoWrap.appendChild(el('p', 'tl-ho-heading', L.trpgHandoutTitle));
            each(cs.handouts, function (ho) {
              var hoCard = el('div', 'tl-ho-card');
              var hoTop = el('div', 'tl-ho-top');
              hoTop.appendChild(el('span', 'tl-ho-id', ho.id));
              hoTop.appendChild(el('span', 'tl-ho-title', ho.title));
              hoCard.appendChild(hoTop);
              if ((ho.clearance || 1) > lv) {
                hoCard.appendChild(el('p', 'tl-ho-locked', txt(L.trpgHandoutLocked).replace('{lv}', String(ho.clearance))));
              } else if ((ho.clearance || 1) >= 2 && lv >= 2 && cs.redactDetails) {
                hoCard.appendChild(S.makeRedaction(ho.body));
              } else {
                hoCard.appendChild(el('pre', 'tl-ho-body', ho.body));
              }
              hoWrap.appendChild(hoCard);
            });
            body.appendChild(hoWrap);
          }

          if (cs.cast && cs.cast.length) {
            var castRow = el('div', 'tl-cast');
            castRow.appendChild(el('span', 'tl-cast-label', UTL.caseCastLabel));
            var cw = el('div', 'tl-cast-chips');
            each(cs.cast, function (cid) {
              var ch = byId(cid);
              if (!ch) return;
              var cb = el('button', 'chip tl-cast-btn', displayName(ch));
              cb.type = 'button';
              cb.setAttribute('title', txt(UTL.caseJumpHint));
              cb.addEventListener('click', function () { tlScrollToChar(cid); });
              cw.appendChild(cb);
            });
            castRow.appendChild(cw);
            body.appendChild(castRow);
          }
          node.appendChild(body);
        }
        flow.appendChild(node);
      });
      sec.appendChild(flow);
    }

    if (fList.length) {
      sec.appendChild(el('h3', 'sec-title tl-subhead', UTL.foreshadowTitle));
      var ful = el('ul', 'tl-fs-list');
      each(fList, function (fs) {
        var li = el('li', 'tl-fs-item');
        li.appendChild(el('span', 'tl-fs-id', fs.id));
        li.appendChild(el('span', 'tl-badge tl-badge--fs-' + fs.kind, (UTL.foreshadowKind || {})[fs.kind] || fs.kind));
        var body = el('div', 'tl-fs-body');
        if ((fs.minClearance || 1) > lv) {
          body.appendChild(el('span', 'tl-fs-locked', txt(UTL.foreshadowLocked).replace('{lv}', String(fs.minClearance))));
        } else {
          body.appendChild(S.makeRedaction(fs.label));
        }
        li.appendChild(body);

        var meta = el('div', 'tl-fs-meta');
        var pBtn = el('button', 'tl-fs-jump', txt(UTL.foreshadowPlanted) + '\uff1a' + fs.plantedIn);
        pBtn.type = 'button';
        pBtn.addEventListener('click', function () { tlScrollToCase(fs.plantedIn); });
        meta.appendChild(pBtn);
        meta.appendChild(el('span', 'tl-fs-payoff', txt(UTL.foreshadowPayoff) + '\uff1a' + fs.payOffPhase));
        li.appendChild(meta);
        ful.appendChild(li);
      });
      sec.appendChild(ful);
    }
  }

  /* ======================================================================
     团建去向推演
     ====================================================================== */
  function renderOuting() {
    var sec = clear($('outing'));
    var venues = UO.venues || {};

    var head = el('div', 'out-head');
    var hl = el('div');
    hl.appendChild(el('p', 'kicker', L.outingKicker));
    hl.appendChild(el('h2', 'panel-title', UO.title));
    hl.appendChild(el('p', 'panel-sub', UO.subtitle));
    head.appendChild(hl);
    sec.appendChild(head);
    sec.appendChild(el('p', 'out-intro', UO.intro));

    var vb = el('div', 'venues');
    vb.setAttribute('role', 'group');
    vb.setAttribute('aria-label', txt(UO.title));
    each(keys(venues), function (k) {
      var b = el('button', 'venue-btn', venues[k]);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.venue === k));
      b.addEventListener('click', function () {
        state.venue = k;
        renderOuting();
        var res = $('outing').querySelector('.out-result');
        if (res && !reduced()) res.classList.add('is-in');
      });
      vb.appendChild(b);
    });
    sec.appendChild(vb);

    var res = el('div', 'out-result');
    res.setAttribute('aria-live', 'polite');
    var preset = state.venue ? PRESETS[state.venue] : null;
    if (!preset) {
      res.appendChild(el('p', 'out-empty', UO.promptEmpty));
    } else {
      var dl = el('dl', 'out-dl');
      dl.appendChild(el('dt', null, L.compatibility));
      dl.appendChild(el('dd', null, preset.compatibility));
      dl.appendChild(el('dt', null, UO.roomSplitLabel));
      var dd = el('dd');
      var sl = el('ul', 'split-list');
      each(txt(preset.split).split('|'), function (part) {
        part = part.replace(/^\s+|\s+$/g, '');
        if (part) sl.appendChild(el('li', null, part));
      });
      dd.appendChild(sl);
      dl.appendChild(dd);
      dl.appendChild(el('dt', null, UO.triggerLabel));
      dl.appendChild(el('dd', null, preset.events));
      res.appendChild(dl);

      var cd = hasEgg('caidao_alert');
      if (cd && cd.easterEggData && cd.easterEggData.alertVenue === state.venue) {
        var al = el('p', 'out-alert');
        al.appendChild(S.makePressure(true));
        res.appendChild(al);
      }
    }
    sec.appendChild(res);

    sec.appendChild(el('p', 'out-foot', UO.disclaimer));
    if (isDark()) sec.appendChild(el('p', 'out-foot out-foot--lv3', UO.lv3Footnote));
  }


  S.renderTimeline = renderTimeline;
  S.renderOuting = renderOuting;
})(window.SY04);

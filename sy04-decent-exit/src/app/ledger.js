(function (S) {
  'use strict';
  var W = S.W, CHARS = S.CHARS, RELS = S.RELS, LAYOUT = S.LAYOUT, TL = S.TL;
  var META = S.META, GATE = S.GATE, U = S.U, UC = S.UC, US = S.US, UE = S.UE, UR = S.UR;
  var UCH = S.UCH, UO = S.UO, UEG = S.UEG, UEGG = S.UEGG, UTL = S.UTL, UORG = S.UORG;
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
  function tlFindCaseTier(caseId) {
    var list = asList(TL.cases);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === caseId) return list[i].tier || list[i].tierActual || 'G';
    }
    return 'G';
  }
  function tlFindCase(caseId) {
    var list = asList(TL.cases);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === caseId) return list[i];
    }
    return null;
  }
  function tlScrollToCase(caseId) {
    var cs = tlFindCase(caseId);
    var tCode = tlFindCaseTier(caseId);
    state.tlFilter = 'all';
    state.tlQuery = '';
    if (!state.openTiers) state.openTiers = {};
    state.openTiers[tCode] = true;
    state.openCases[caseId] = true;
    renderTimeline();
    if (cs && (cs.clearance || 1) > state.clearance && S.showSwitchHint) {
      S.showSwitchHint('卷宗 ' + caseId + ' 需切换至 Lv.' + cs.clearance + ' 及以上权限后拆封查阅。');
    }
    later(function () {
      var node = document.getElementById('tl-case-' + caseId);
      if (node && node.scrollIntoView) node.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
    }, 30);
  }
  function caseMatchesQuery(cs, q, lv) {
    if (!q) return true;
    var parts = [cs.id, cs.tierShown, cs.chapters];
    var unlocked = (cs.clearance || 1) <= lv;
    if (unlocked) {
      parts.push(cs.title, cs.tierActual, cs.coverPlan, cs.goal, cs.resistance, cs.infoGain, cs.softHook);
      each(asList(cs.cast), function (cid) {
        parts.push(cid);
        var ch = byId(cid);
        if (ch) {
          parts.push(displayName(ch), ch.name);
          if (ch.alias) parts.push(ch.alias.join(' '));
        }
      });
      each(asList(cs.handouts), function (ho) {
        if ((ho.clearance || 1) <= lv) parts.push(ho.id, ho.title, ho.body);
      });
    }
    return parts.join(' ').toLowerCase().indexOf(q) !== -1;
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
        var pCode = (sp.prefix || 'G').charAt(0);
        var card = el('button', 'tl-phase tl-spec-card tl-spec-btn' + (state.openTiers && state.openTiers[pCode] ? ' is-active' : ''));
        card.type = 'button';
        card.appendChild(el('span', 'tl-phase-id', sp.prefix));
        card.appendChild(el('h4', 'tl-phase-title', sp.label));
        card.appendChild(el('p', 'tl-phase-desc', sp.desc));
        card.addEventListener('click', function () {
          if (!state.openTiers) state.openTiers = {};
          state.tlFilter = 'all';
          state.openTiers[pCode] = !state.openTiers[pCode];
          renderTimeline();
        });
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
      b.addEventListener('click', function () {
        state.tlFilter = fk;
        if (!state.openTiers) state.openTiers = {};
        if (fk === 'G' || fk === 'D' || fk === 'R') state.openTiers[fk] = true;
        renderTimeline();
      });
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
      state.openTiers = { G: true, D: true, R: true };
      each(cases, function (cs) { state.openCases[cs.id] = true; });
      state.fsOpen = true;
      renderTimeline();
    });
    coAll.addEventListener('click', function () {
      state.openTiers = {};
      state.openCases = {};
      state.fsOpen = false;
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

    if (typeof state.tlQuery !== 'string') state.tlQuery = '';
    var sWrap = el('div', 'tl-search-wrap');
    var sBox = el('div', 'tl-search-box');
    var sInput = el('input', 'search-input tl-search-input');
    sInput.type = 'search';
    sInput.autocomplete = 'off';
    sInput.spellcheck = false;
    sInput.placeholder = isDark() ? '检索编号、标题、涉及人员或已解锁线索词……' : '检索事件编号、标题、人物或关键词……';
    sInput.value = state.tlQuery;
    var sClr = el('button', 'search-clear', '清空');
    sClr.type = 'button';
    sClr.hidden = !state.tlQuery;
    sBox.appendChild(sInput);
    sBox.appendChild(sClr);
    sWrap.appendChild(sBox);
    var sMeta = el('span', 'tl-search-meta', '');
    sWrap.appendChild(sMeta);
    sec.appendChild(sWrap);

    var flowWrap = el('div', 'tl-flow-wrap');
    sec.appendChild(flowWrap);

    var sorted = cases.slice().sort(function (a, b) { return (Number(a.order) || 0) - (Number(b.order) || 0); });

    function renderFlowOnly() {
      clear(flowWrap);
      var qRaw = (state.tlQuery || '').replace(/^\s+|\s+$/g, '');
      var q = qRaw.toLowerCase();
      sClr.hidden = !qRaw;
      var flow = el('div', 'tl-flow');

    if (state.tlFilter === 'open') {
      each(specs, function (sp) {
        var sl = el('div', 'tl-slot');
        sl.appendChild(el('span', 'tl-badge tl-badge--slot', sp.prefix));
        sl.appendChild(el('p', 'tl-slot-tone', sp.label));
        sl.appendChild(el('p', 'tl-slot-note', sp.desc));
        flow.appendChild(sl);
      });
      sMeta.textContent = '';
      flowWrap.appendChild(flow);
    } else {
      if (!state.openTiers) state.openTiers = {};
      var tierOrder = ['G', 'D', 'R'];
      var tierMetaMap = {};
      each(W.tiers || [], function (tm) { tierMetaMap[tm.code] = tm; });
      var tierSubs = UTL.tierGroupSub || {};
      var groups = { G: [], D: [], R: [] };
      var shownTotal = 0;

      each(sorted, function (cs) {
        var tCode = cs.tier || cs.tierActual || 'G';
        if (tCode !== 'G' && tCode !== 'D' && tCode !== 'R') tCode = 'G';
        if (state.tlFilter !== 'all' && state.tlFilter !== tCode) return;
        if (q && !caseMatchesQuery(cs, q, lv)) return;
        groups[tCode].push(cs);
        shownTotal++;
      });

      if (!shownTotal) flow.appendChild(el('p', 'tl-empty', UTL.emptyFiltered));

      function buildCaseCard(cs) {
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
        return node;
      }

      each(tierOrder, function (tCode) {
        var list = groups[tCode];
        if (!list || !list.length) return;
        var tm = tierMetaMap[tCode] || { code: tCode, label: tCode, clearance: 1 };
        var isTierOpen = !!state.openTiers[tCode] || !!q;
        var lockedCnt = 0;
        each(list, function (cs) { if ((cs.clearance || 1) > lv) lockedCnt++; });

        var grp = el('section', 'tl-tier-group tl-tier-group--' + tCode + (isTierOpen ? ' is-open' : ''));
        var hdr = el('button', 'tl-tier-header');
        hdr.type = 'button';
        hdr.setAttribute('aria-expanded', String(isTierOpen));
        hdr.setAttribute('aria-controls', 'tl-tier-body-' + tCode);

        var hLeft = el('span', 'tl-tier-hleft');
        hLeft.appendChild(el('span', 'tl-tier-code', tCode));
        var hText = el('span', 'tl-tier-htext');
        hText.appendChild(el('span', 'tl-tier-name', tm.label || tCode));
        var subLine = tierSubs[tCode] || tm.desc || '';
        if (subLine) hText.appendChild(el('span', 'tl-tier-sub', subLine));
        hLeft.appendChild(hText);
        hdr.appendChild(hLeft);

        var hRight = el('span', 'tl-tier-hright');
        hRight.appendChild(el('span', 'tl-tier-count', txt(UTL.tierCountTpl || '共 {n} 档').replace('{n}', String(list.length))));
        if (lockedCnt === list.length && tm.clearance > lv) {
          hRight.appendChild(el('span', 'tl-badge tl-badge--slot', txt(UTL.tierLockedTpl || '需 Lv.{lv}').replace('{lv}', String(tm.clearance))));
        } else if (lockedCnt > 0) {
          hRight.appendChild(el('span', 'tl-badge tl-badge--slot', lockedCnt + ' 档封存'));
        }
        hRight.appendChild(el('span', 'tl-tier-arrow', (isTierOpen ? '▾ ' + txt(UTL.tierCollapse || '收起该级') : '▸ ' + txt(UTL.tierExpand || '展开该级'))));
        hdr.appendChild(hRight);

        hdr.addEventListener('click', function () {
          state.openTiers[tCode] = !state.openTiers[tCode];
          renderTimeline();
        });
        grp.appendChild(hdr);

        if (isTierOpen) {
          var tBody = el('div', 'tl-tier-body');
          tBody.id = 'tl-tier-body-' + tCode;
          each(list, function (cs) {
            tBody.appendChild(buildCaseCard(cs));
          });
          grp.appendChild(tBody);
        }
        flow.appendChild(grp);
      });
      sMeta.textContent = qRaw ? ('匹配 ' + shownTotal + ' / ' + cases.length + ' 档（按当前 Lv.' + lv + ' 权限检索）') : ('当前台账共 ' + cases.length + ' 档');
      flowWrap.appendChild(flow);
    }
    }

    sInput.addEventListener('input', function () {
      state.tlQuery = sInput.value;
      if (state.tlFilter === 'open' && state.tlQuery) state.tlFilter = 'all';
      renderFlowOnly();
    });
    sClr.addEventListener('click', function () {
      state.tlQuery = '';
      sInput.value = '';
      renderFlowOnly();
      sInput.focus();
    });
    renderFlowOnly();

    if (fList.length) {
      var caseIdMap = {};
      each(cases, function (cs) { caseIdMap[cs.id] = true; });
      var fsLockedCnt = 0;
      each(fList, function (fs) { if ((fs.minClearance || 1) > lv) fsLockedCnt++; });
      var fsOpen = !!state.fsOpen;

      var fsBox = el('section', 'tl-fs-box' + (fsOpen ? ' is-open' : ''));
      var fsHdr = el('button', 'tl-tier-header tl-fs-header');
      fsHdr.type = 'button';
      fsHdr.setAttribute('aria-expanded', String(fsOpen));
      fsHdr.setAttribute('aria-controls', 'tl-fs-body');

      var fLeft = el('span', 'tl-tier-hleft');
      fLeft.appendChild(el('span', 'tl-fs-code', 'FS'));
      var fText = el('span', 'tl-tier-htext');
      fText.appendChild(el('span', 'tl-tier-name', UTL.foreshadowTitle || '跨事件呼应与暗线追踪'));
      if (UTL.foreshadowSub) fText.appendChild(el('span', 'tl-tier-sub', UTL.foreshadowSub));
      fLeft.appendChild(fText);
      fsHdr.appendChild(fLeft);

      var fRight = el('span', 'tl-tier-hright');
      fRight.appendChild(el('span', 'tl-tier-count', txt(UTL.foreshadowCountTpl || '共 {n} 条').replace('{n}', String(fList.length))));
      if (fsLockedCnt > 0) {
        fRight.appendChild(el('span', 'tl-badge tl-badge--slot', fsLockedCnt + ' 条封存'));
      }
      fRight.appendChild(el('span', 'tl-tier-arrow', fsOpen ? ('▾ ' + txt(UTL.foreshadowCollapse || '收起暗线')) : ('▸ ' + txt(UTL.foreshadowExpand || '展开暗线'))));
      fsHdr.appendChild(fRight);

      fsHdr.addEventListener('click', function () {
        state.fsOpen = !state.fsOpen;
        renderTimeline();
      });
      fsBox.appendChild(fsHdr);

      if (fsOpen) {
        var ful = el('ul', 'tl-fs-list tl-fs-panel');
        ful.id = 'tl-fs-body';
        each(fList, function (fs) {
          var li = el('li', 'tl-fs-item');
          li.appendChild(el('span', 'tl-fs-id', fs.id));
          li.appendChild(el('span', 'tl-badge tl-badge--fs-' + fs.kind, (UTL.foreshadowKind || {})[fs.kind] || fs.kind));
          var body = el('div', 'tl-fs-body');
          if ((fs.minClearance || 1) > lv) {
            body.appendChild(el('span', 'tl-fs-locked', txt(UTL.foreshadowLocked).replace('{lv}', String(fs.minClearance))));
          } else if ((fs.minClearance || 1) >= 2) {
            body.appendChild(S.makeRedaction(fs.label));
          } else {
            body.appendChild(el('span', 'tl-fs-plain', fs.label));
          }
          li.appendChild(body);

          var meta = el('div', 'tl-fs-meta');
          var pBtn = el('button', 'tl-fs-jump', txt(UTL.foreshadowPlanted) + '\uff1a' + fs.plantedIn);
          pBtn.type = 'button';
          pBtn.addEventListener('click', function () { tlScrollToCase(fs.plantedIn); });
          meta.appendChild(pBtn);

          var poWrap = el('span', 'tl-fs-payoff');
          poWrap.appendChild(document.createTextNode(txt(UTL.foreshadowPayoff) + '\uff1a'));
          var poParts = txt(fs.payOffPhase).split(' / ');
          each(poParts, function (part, idx) {
            if (idx > 0) poWrap.appendChild(document.createTextNode(' / '));
            var cleanPart = part.replace(/^\s+|\s+$/g, '');
            if (caseIdMap[cleanPart]) {
              var poBtn = el('button', 'tl-fs-jump', cleanPart);
              poBtn.type = 'button';
              poBtn.addEventListener('click', function () { tlScrollToCase(cleanPart); });
              poWrap.appendChild(poBtn);
            } else {
              poWrap.appendChild(document.createTextNode(part));
            }
          });
          meta.appendChild(poWrap);
          li.appendChild(meta);
          ful.appendChild(li);
        });
        fsBox.appendChild(ful);
      }
      sec.appendChild(fsBox);
    }
  }

  /* ======================================================================
     常去地点与团建去向备忘录（只读记录）
     ====================================================================== */
  function renderOuting() {
    var sec = clear($('outing'));
    var venues = UO.venues || {};
    var vKeys = keys(venues);
    var isOpen = !!state.outingOpen;

    var head = el('div', 'out-head');
    var hl = el('div');
    hl.appendChild(el('p', 'kicker', L.outingKicker));
    hl.appendChild(el('h2', 'panel-title', UO.title));
    hl.appendChild(el('p', 'panel-sub', isOpen ? UO.subtitle : (UO.collapsedHint || UO.subtitle)));
    head.appendChild(hl);

    var togBtn = el('button', 'btn-line rel-toggle-btn', isOpen ? (UO.collapseBtn || '收起备忘录') : (UO.expandBtn || '展开备忘录'));
    togBtn.type = 'button';
    togBtn.setAttribute('aria-expanded', String(isOpen));
    togBtn.addEventListener('click', function () {
      state.outingOpen = !state.outingOpen;
      renderOuting();
    });
    head.appendChild(togBtn);
    sec.appendChild(head);

    if (!isOpen) {
      sec.appendChild(el('p', 'rel-collapsed-note', '当前已折叠 6 类常去地点与聚餐分流备忘；点击右上角按钮展开查阅。'));
      return;
    }
    sec.appendChild(el('p', 'out-intro', UO.intro));

    var cd = hasEgg('caidao_alert');
    var grid = el('div', 'outing-memo-grid');
    each(vKeys, function (k) {
      var preset = PRESETS[k];
      if (!preset) return;
      var comp = txt(preset.compatibility);
      var tone = (comp.indexOf('极高') !== -1) ? ' is-safe' : ((comp.indexOf('高危') !== -1 || comp.indexOf('极低') !== -1) ? ' is-warn' : '');
      var card = el('article', 'outing-memo-card' + tone);

      var ch = el('div', 'outing-memo-head');
      ch.appendChild(el('h3', 'outing-memo-title', venues[k]));
      ch.appendChild(el('span', 'outing-memo-compat', txt(L.compatibility) + '：' + comp));
      card.appendChild(ch);

      var dl = el('dl', 'outing-memo-dl');
      var r1 = el('div', 'outing-memo-row');
      r1.appendChild(el('dt', null, UO.roomSplitLabel));
      var dd1 = el('dd');
      var sl = el('ul', 'split-list');
      each(txt(preset.split).split('|'), function (part) {
        part = part.replace(/^\s+|\s+$/g, '');
        if (part) sl.appendChild(el('li', null, part));
      });
      dd1.appendChild(sl);
      r1.appendChild(dd1);
      dl.appendChild(r1);

      var r2 = el('div', 'outing-memo-row');
      r2.appendChild(el('dt', null, UO.triggerLabel));
      r2.appendChild(el('dd', null, preset.events));
      dl.appendChild(r2);
      card.appendChild(dl);

      if (cd && cd.easterEggData && cd.easterEggData.alertVenue === k) {
        var al = el('p', 'out-alert');
        al.appendChild(S.makePressure(true));
        card.appendChild(al);
      }
      grid.appendChild(card);
    });
    sec.appendChild(grid);

    sec.appendChild(el('p', 'out-foot', UO.disclaimer));
    if (isDark()) sec.appendChild(el('p', 'out-foot out-foot--lv3', UO.lv3Footnote));
  }


  S.renderTimeline = renderTimeline;
  S.renderOuting = renderOuting;
})(window.SY04);

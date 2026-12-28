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

  var lastChart = null;
  /* ======================================================================
     人员名册 · 检索与筛选
     ====================================================================== */
  function collectText(parts, v) {
    if (v == null) return;
    if (typeof v === 'string' || typeof v === 'number') { parts.push(String(v)); return; }
    if (Object.prototype.toString.call(v) === '[object Array]') { each(v, function (x) { collectText(parts, x); }); return; }
    if (typeof v === 'object') {
      each(keys(v), function (k) { if (!SKIP_KEYS[k]) collectText(parts, v[k]); });
    }
  }
  function haystack(c) {
    var parts = [];
    collectText(parts, [c.id, c.name, c.nameNote, c.roleTag, c.coverIdentity, c.personalStance, c.adjustNote, c.heightBody, c.appearance, c.outfit, c.alias, c.lifeTags, c.speech, c.darkQuotes]);
    var t = c.tiers || {};
    collectText(parts, t.lv1);
    if (state.clearance >= 2) collectText(parts, t.lv2);
    if (state.clearance >= 3) collectText(parts, t.lv3);
    return parts.join('\n').toLowerCase();
  }
  function filteredChars() {
    var q = state.query.replace(/^\s+|\s+$/g, '').toLowerCase();
    var out = [];
    each(CHARS, function (c) {
      if (state.filter !== 'all' && c.group !== state.filter) return;
      if (q && haystack(c).indexOf(q) === -1) return;
      out.push(c);
    });
    return out;
  }

  var ROSTER_GROUP_ORDER = ['formal', 'anchor_slot', 'external', 'other_dept', 'liaison', 'guest', 'case_linked'];

  function makeRosterRow(c) {
    var li = el('li');
    var active = c.id === state.selectedId;
    var b = el('button', 'roster-item' + (active ? ' is-active' : '') + (c.group !== 'formal' ? ' is-ext' : ''));
    b.type = 'button';
    if (active) b.setAttribute('aria-current', 'true');
    var top = el('span', 'ri-top');
    top.appendChild(el('span', 'ri-name', displayName(c)));
    top.appendChild(el('span', 'ri-id', c.id));
    b.appendChild(top);
    var subParts = [];
    if (c.alias && c.alias.length && c.name) subParts.push(c.name);
    if (c.roleTag) subParts.push(c.roleTag);
    b.appendChild(el('span', 'ri-sub', subParts.join(' · ')));
    b.addEventListener('click', function () { selectChar(c.id, true); });
    li.appendChild(b);
    return li;
  }

  function renderRoster() {
    var collapsed = !!state.rosterCollapsed;
    var rBody = $('rosterBody');
    var rTog = $('rosterToggleBtn');
    var rBar = $('rosterCollapsedBar');
    var rPanel = $('rosterPanel');
    if (rPanel) rPanel.classList.toggle('is-collapsed', collapsed);
    if (rTog) {
      rTog.textContent = collapsed ? '展开名册' : '收起名册';
      rTog.setAttribute('aria-expanded', String(!collapsed));
    }
    if (rBody) rBody.hidden = collapsed;
    if (rBar) {
      rBar.hidden = !collapsed;
      if (collapsed) {
        var cur = byId(state.selectedId);
        rBar.textContent = (cur ? ('当前查阅：' + displayName(cur) + '（' + cur.id + '）') : '名册已收起') + ' · 共 ' + CHARS.length + ' 份留档';
      }
    }
    if (collapsed) return;

    var list = clear($('rosterList'));
    var items = filteredChars();
    var q = state.query.replace(/^\s+|\s+$/g, '');
    var useGrouped = (state.filter === 'all' && !q);

    if (useGrouped && items.length) {
      if (!state.openRosterGroups) state.openRosterGroups = { formal: true };
      var buckets = {};
      each(items, function (c) {
        var g = c.group || 'guest';
        if (!buckets[g]) buckets[g] = [];
        buckets[g].push(c);
      });
      var orderedGroups = ROSTER_GROUP_ORDER.slice();
      each(keys(buckets), function (gk) {
        if (orderedGroups.indexOf(gk) === -1) orderedGroups.push(gk);
      });

      each(orderedGroups, function (gk) {
        var grpItems = buckets[gk];
        if (!grpItems || !grpItems.length) return;
        var isOpen = !!state.openRosterGroups[gk];
        var gLi = el('li', 'roster-group' + (isOpen ? ' is-open' : ''));
        var gLabel = US[FILTER_KEYS[gk]] || (L.groupBadges && L.groupBadges[gk]) || gk;
        var gBtn = el('button', 'roster-group-hdr');
        gBtn.type = 'button';
        gBtn.setAttribute('aria-expanded', String(isOpen));
        gBtn.appendChild(el('span', 'rg-name', gLabel));
        var gRight = el('span', 'rg-right');
        gRight.appendChild(el('span', 'rg-count', String(grpItems.length)));
        gRight.appendChild(el('span', 'rg-arrow', isOpen ? '▾' : '▸'));
        gBtn.appendChild(gRight);
        gBtn.addEventListener('click', function () {
          state.openRosterGroups[gk] = !state.openRosterGroups[gk];
          renderRoster();
        });
        gLi.appendChild(gBtn);

        if (isOpen) {
          var subUl = el('ul', 'roster-group-body');
          each(grpItems, function (c) {
            subUl.appendChild(makeRosterRow(c));
          });
          gLi.appendChild(subUl);
        }
        list.appendChild(gLi);
      });
    } else {
      each(items, function (c) {
        list.appendChild(makeRosterRow(c));
      });
    }

    var gNote = $('externalNote');
    var noteMap = {
      formal: US.formalNote,
      anchor_slot: US.anchorNote,
      external: US.externalNote,
      other_dept: US.otherDeptNote,
      liaison: US.liaisonNote,
      guest: US.guestNote,
      case_linked: US.caseLinkedNote
    };
    if (noteMap[state.filter]) { gNote.textContent = txt(noteMap[state.filter]); gNote.hidden = false; }
    else { gNote.hidden = true; }

    var empty = $('rosterEmpty');
    empty.hidden = items.length > 0;
    clear(empty);
    if (!items.length) {
      var grpEs = (!state.query && UEGG[state.filter]) ? UEGG[state.filter] : UE;
      var es = grpEs[isDark() ? 'lv3' : 'lv1'] || UE[isDark() ? 'lv3' : 'lv1'] || {};
      empty.appendChild(el('p', 'empty-title', es.title));
      empty.appendChild(el('p', 'empty-body', es.body));
      var act = el('button', 'btn-line', es.actionLabel);
      act.type = 'button';
      act.addEventListener('click', function () {
        state.query = '';
        state.filter = 'all';
        $('searchInput').value = '';
        S.renderStaticCopy();
        renderRoster();
      });
      empty.appendChild(act);
    }
  }

  function selectChar(id, scrollOnMobile) {
    var picked = byId(id);
    if (!picked) return;
    clearRedactTimers('redact');
    state.selectedId = id;
    if (!state.openRosterGroups) state.openRosterGroups = { formal: true };
    if (picked.group) state.openRosterGroups[picked.group] = true;
    renderRoster();
    renderDossier();
    S.markRelSelection();
    if (scrollOnMobile && window.innerWidth <= 900) {
      var dz = $('dossier');
      if (dz && dz.scrollIntoView) dz.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  /* ======================================================================
     部门概况
     ====================================================================== */
  function renderDept() {
    var sec = clear($('dept'));
    sec.appendChild(el('h3', 'sec-title', L.deptTitle));
    var dl = el('dl', 'dept-dl');
    function row(label, valueNode) {
      dl.appendChild(el('dt', null, label));
      var dd = el('dd');
      if (typeof valueNode === 'string') dd.textContent = valueNode; else if (valueNode) dd.appendChild(valueNode);
      dl.appendChild(dd);
    }
    if (isDark()) {
      var both = document.createDocumentFragment();
      both.appendChild(el('span', 'dept-struck', META.departmentFake));
      both.appendChild(el('span', null, META.departmentTrue));
      row(LD.trueName, both);
    } else {
      row(LD.fake, txt(META.departmentFake));
    }
    if (META.companyAbbrFake || META.companyEnglishFake) row(LD.english, txt(META.companyAbbrFake) + " · " + txt(META.companyEnglishFake));
    row(LD.boss, txt(META.boss));
    row(LD.site, txt(META.officeSite));
    if (META.postalCode) row(LD.postal, txt(META.postalCode));
    if (META.officePhone) {
      var pNote = isDark() ? txt(META.officePhoneNoteLv3) : txt(META.officePhoneNoteLv1);
      row(LD.phone, txt(META.officePhone) + (pNote ? (' ' + pNote) : ''));
    }
    row(LD.kpi, txt(META.kpiName));

    var tl = el('ul', 'tier-list');
    each(W.tiers || [], function (t) {
      if (t.clearance > state.clearance) return;
      var li = el('li');
      li.appendChild(el('span', 'tier-code', t.code));
      li.appendChild(el('span', 'tier-name', t.label));
      li.appendChild(document.createTextNode(txt(t.desc)));
      tl.appendChild(li);
    });
    row(LD.tiers, tl);
    if (state.clearance >= 3) row(LD.law, txt(META.coreLaw));
    sec.appendChild(dl);
  }

  /* ======================================================================
     涂黑条
     ====================================================================== */
  function makeRedaction(text) {
    var r = el('div', 'redact');
    r.setAttribute('role', 'button');
    r.tabIndex = 0;
    var t = el('span', 'redact-text', text);
    var bar = el('span', 'redact-bar');
    bar.appendChild(el('span', 'redact-label', UR.barLabel));
    bar.setAttribute('aria-hidden', 'true');
    var tag = el('span', 'redact-tag', UR.revealedTag);
    tag.setAttribute('aria-hidden', 'true');
    r.appendChild(t);
    r.appendChild(bar);
    r.appendChild(tag);
    setRedaction(r, false);
    function toggle() { setRedaction(r, !r.classList.contains('is-open')); }
    r.addEventListener('click', toggle);
    r.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); toggle(); }
    });
    return r;
  }
  function setRedaction(r, open) {
    r.classList.toggle('is-open', open);
    r.setAttribute('aria-expanded', String(open));
    var t = r.querySelector('.redact-text');
    if (t) t.setAttribute('aria-hidden', String(!open));
    if (open) {
      r.removeAttribute('title');
      r.removeAttribute('aria-label');
    } else {
      r.setAttribute('title', txt(UR.barHoverHint));
      r.setAttribute('aria-label', txt(UR.barLabel));
    }
  }
  function setAllRedactions(scope, open, bucket) {
    bucket = bucket || 'redact';
    clearRedactTimers(bucket);
    var list = scope.querySelectorAll('.redact');
    var stagger = reduced() ? 0 : 70;
    each(list, function (r, i) {
      if (stagger && open) {
        timers[bucket].push(later(function () {
          if (document.body.contains(r)) setRedaction(r, true);
        }, i * stagger));
      } else {
        setRedaction(r, open);
      }
    });
  }
  function redactField(label, value) {
    var items = asList(value);
    if (!items.length) return null;
    var f = el('div', 'field');
    f.appendChild(el('p', 'field-label', label));
    each(items, function (it) { f.appendChild(makeRedaction(it)); });
    return f;
  }

  /* ======================================================================
     凡凡（SY04-04）彩蛋：词条微颤
     ====================================================================== */
  function appendWithTerm(parent, text, c) {
    text = txt(text);
    var term = c && c.easterEgg === 'hang_jitter' && c.easterEggData ? c.easterEggData.term : '';
    if (!term || text.indexOf(term) === -1) {
      parent.appendChild(document.createTextNode(text));
      return;
    }
    var parts = text.split(term);
    each(parts, function (p, i) {
      if (p) parent.appendChild(document.createTextNode(p));
      if (i < parts.length - 1) {
        var s = el('span', 'jitter-term', term);
        s.tabIndex = 0;
        s.setAttribute('data-hint', txt(UEG.hangStatusHint));
        s.setAttribute('aria-label', term + ' · ' + txt(UEG.hangStatusHint));
        parent.appendChild(s);
      }
    });
  }

  /* ======================================================================
     单人档案
     ====================================================================== */
  function defRow(dl, label, value, c) {
    if (value == null || value === '') return;
    dl.appendChild(el('dt', null, label));
    var dd = el('dd');
    if (typeof value === 'string') appendWithTerm(dd, value, c);
    else dd.appendChild(value);
    dl.appendChild(dd);
  }

  function renderDossier() {
    clearRedactTimers('redact');
    clearTimeout(timers.bulk);
    stopLost();
    var box = clear($('dossier'));
    var c = byId(state.selectedId);
    if (!c) return;
    var lv = state.clearance;
    var tiers = c.tiers || {};

    /* ---- 抬头 ---- */
    var head = el('header', 'd-head');
    var main = el('div', 'd-head-main');
    main.appendChild(el('p', 'd-kicker', txt(L.dossierTitle) + ' · ' + c.id + ((L.groupBadges && L.groupBadges[c.group]) ? (' · ' + L.groupBadges[c.group]) : '')));
    var h = el('h2', 'd-name');
    h.appendChild(document.createTextNode(displayName(c)));
    if (c.tentative && displayName(c) === c.name) h.appendChild(el('span', 'tag-tentative', L.tentative));
    main.appendChild(h);

    var meta = el('dl', 'd-meta');
    if (c.name) {
      var nameNode = document.createDocumentFragment();
      nameNode.appendChild(document.createTextNode(txt(c.name)));
      if (c.tentative) nameNode.appendChild(el('span', 'tag-tentative', L.tentative));
      defRow(meta, F.name, nameNode);
    }
    defRow(meta, F.nameNote, c.nameNote);
    defRow(meta, F.alias, (c.alias && c.alias.length) ? c.alias.join(' / ') : txt(L.noAlias));
    defRow(meta, F.roleTag, c.roleTag);
    main.appendChild(meta);
    head.appendChild(main);

    var stampWrap = el('div', 'd-stamp');
    stampWrap.appendChild(el('span', 'd-stamp-label', L.stampLabel));
    var stamp = makeStamp((c.stamp || {})['lv' + lv]);
    stampWrap.appendChild(stamp);
    head.appendChild(stampWrap);
    box.appendChild(head);
    later(function () { landStamp(stamp); }, 20);

    /* ---- 批量拆封 ---- */
    var bulk = el('div', 'd-bulk');
    var rv = el('button', 'btn-line', UR.revealAllBtn);
    var mk = el('button', 'btn-line', UR.maskAllBtn);
    rv.type = mk.type = 'button';
    var note = el('p', 'bulk-note', UR.bulkRevealNote);
    note.setAttribute('aria-live', 'polite');
    if (lv < 2) {
      rv.disabled = mk.disabled = true;
      rv.title = mk.title = txt(UR.bulkDisabledLv1);
      bulk.appendChild(el('span', 'sr-only', UR.bulkDisabledLv1));
    }
    rv.addEventListener('click', function () {
      setAllRedactions(box, true);
      note.classList.add('is-on');
      clearTimeout(timers.bulk);
      timers.bulk = later(function () { note.classList.remove('is-on'); }, Number(UR.bulkRevealDurationMs) || 2000);
    });
    mk.addEventListener('click', function () {
      setAllRedactions(box, false);
      clearTimeout(timers.bulk);
      note.classList.remove('is-on');
    });
    bulk.appendChild(rv);
    bulk.appendChild(mk);
    bulk.appendChild(note);
    box.appendChild(bulk);

    /* ---- 可调主角位提示（SY04-00 等） ---- */
    if (c.adjustable && c.adjustNote) {
      var adj = el('div', 'adj-banner');
      adj.appendChild(el('p', 'adj-title', L.adjustableTitle));
      adj.appendChild(el('p', 'adj-body', c.adjustNote));
      box.appendChild(adj);
    }

    /* ---- 对外马甲工作身份 ---- */
    if (c.coverIdentity) {
      var cov = el('section', 'cover-card');
      cov.appendChild(el('h3', 'sec-title cover-title', L.coverTitle));
      var cdl = el('dl', 'def-dl cover-dl');
      defRow(cdl, L.coverDeptFake, c.coverIdentity.deptFake, c);
      defRow(cdl, L.coverTitleFake, c.coverIdentity.titleFake, c);
      defRow(cdl, L.coverCardLine, c.coverIdentity.cardLine, c);
      defRow(cdl, L.coverPitch, c.coverIdentity.pitch, c);
      cov.appendChild(cdl);
      box.appendChild(cov);
    }

    /* ---- 个人本位立场与中立属性 ---- */
    if (c.personalStance) {
      var st = c.personalStance;
      var stCard = el('section', 'cover-card stance-card');
      var stHead = el('div', 'stance-head');
      stHead.appendChild(el('h3', 'sec-title stance-title', L.stanceTitle || '个人立场与中立属性'));
      if (st.neutralityTag) stHead.appendChild(el('span', 'tl-badge stance-badge', st.neutralityTag));
      stCard.appendChild(stHead);
      var sdl = el('dl', 'def-dl cover-dl');
      defRow(sdl, L.stanceAlignment || '个人立场', st.alignment, c);
      defRow(sdl, L.stanceNeutrality || '中立判断', st.neutrality, c);
      defRow(sdl, L.stanceCoreValues || '最在乎', st.coreValues, c);
      defRow(sdl, L.stanceInterestHook || '利益切入点', st.interestHook, c);
      defRow(sdl, L.stanceBoundary || '底线与雷区', st.boundary, c);
      defRow(sdl, L.stanceReaction || '遇事反应', st.reaction, c);
      defRow(sdl, L.stanceRoutingNote || '落位裁定', st.routingNote, c);
      stCard.appendChild(sdl);
      box.appendChild(stCard);
    }

    /* ---- 基本资料 + 五维图 ---- */
    var grid = el('div', 'd-grid');
    var colA = el('div', 'd-col');

    var prof = el('dl', 'def-dl');
    defRow(prof, F.heightBody, c.heightBody, c);
    defRow(prof, F.appearance, c.appearance, c);
    defRow(prof, F.outfit, c.outfit, c);
    if (prof.childNodes.length) colA.appendChild(wrapBlock(null, prof));

    if (c.lifeTags) {
      var life = el('dl', 'def-dl');
      each(orderedKeys(c.lifeTags, LIFE_KEYS), function (k) { defRow(life, F[k] || k, c.lifeTags[k], c); });
      colA.appendChild(wrapBlock(F.lifeTags, life));
    }

    if (c.speech) {
      var sp = el('dl', 'def-dl');
      defRow(sp, F.style, c.speech.style, c);
      if (c.speech.catchphrases && c.speech.catchphrases.length) {
        var chips = el('div', 'chips');
        each(c.speech.catchphrases, function (p) { chips.appendChild(el('span', 'chip', p)); });
        defRow(sp, F.catchphrases, chips);
      }
      if (c.speech.sampleLines && c.speech.sampleLines.length) {
        var ql = el('ul', 'quote-list');
        each(c.speech.sampleLines, function (p) { ql.appendChild(el('li', null, p)); });
        defRow(sp, F.sampleLines, ql);
      }
      if (sp.childNodes.length) colA.appendChild(wrapBlock(F.speech, sp));
    }
    if (c.darkQuotes && c.darkQuotes.length) {
      var dql = el('ul', 'quote-list dark-quote-list');
      each(c.darkQuotes, function (p) { dql.appendChild(el('li', null, p)); });
      colA.appendChild(wrapBlock(F.darkQuotes, dql));
    }

    var colB = el('div', 'd-col d-chart');
    renderMetrics(colB, c);
    grid.appendChild(colA);
    grid.appendChild(colB);
    box.appendChild(grid);

    /* ---- 剧本杀 / 游戏角色机制卡 ---- */
    if (c.trpg) {
      var trCard = el('section', 'trpg-char-card');
      var trHead = el('div', 'trpg-char-head');
      trHead.appendChild(el('h3', 'sec-title trpg-char-title', c.playable === true ? L.trpgCardTitle : L.trpgNpcCardTitle));
      trHead.appendChild(el('span', 'tl-badge', c.playable === true ? (L.playableBadge || '常驻核心') : L.npcBadge));
      trCard.appendChild(trHead);

      var tdl = el('dl', 'def-dl trpg-dl');
      defRow(tdl, L.trpgPosition, c.trpg.position, c);
      defRow(tdl, L.trpgPassive, c.trpg.passive, c);
      defRow(tdl, L.trpgFlaw, c.trpg.flaw, c);
      trCard.appendChild(tdl);

      if (c.trpg.secretTask && lv >= 3) {
        var sf = redactField(L.trpgSecretTask, c.trpg.secretTask);
        if (sf) trCard.appendChild(sf);
      }
      box.appendChild(trCard);
    }

    /* ---- Lv.1 公开档 ---- */
    var t1 = tiers.lv1 || {};
    var s1 = tierSection(1, UC.lv1Label);
    var sum = asList(t1.summary);
    if (sum.length) {
      var sw = el('div', 'summary');
      each(sum, function (p) { var para = el('p'); appendWithTerm(para, p, c); sw.appendChild(para); });
      s1.appendChild(sw);
    }
    var hr = asList(t1.hrNote);
    if (hr.length) {
      var memo = el('div', 'memo');
      memo.appendChild(el('p', 'memo-label', F.hrNote));
      var mul = el('ul');
      each(hr, function (p) { mul.appendChild(el('li', null, p)); });
      memo.appendChild(mul);
      s1.appendChild(memo);
    }
    renderEgg(s1, c);
    var dNoteMap = {
      anchor_slot: US.anchorNote,
      external: US.externalNote,
      other_dept: US.otherDeptNote,
      liaison: US.liaisonNote,
      guest: US.guestNote,
      case_linked: US.caseLinkedNote
    };
    if (dNoteMap[c.group]) s1.appendChild(el('p', 'ext-note', dNoteMap[c.group]));
    box.appendChild(s1);

    /* ---- Lv.2 / Lv.3 ---- */
    if (lv >= 2 && tiers.lv2) box.appendChild(redactSection(2, UC.lv2Label, tiers.lv2, LV2_KEYS));
    if (lv >= 3 && tiers.lv3) box.appendChild(redactSection(3, UC.lv3Label, tiers.lv3, LV3_KEYS));
    if (lv === 1 && (tiers.lv2 || tiers.lv3)) box.appendChild(el('p', 'locked-hint', UR.lockedHintLv1));
  }

  function wrapBlock(title, content) {
    var b = el('div', 'd-block');
    if (title) b.appendChild(el('h3', 'sec-title', title));
    b.appendChild(content);
    return b;
  }
  function tierSection(n, label) {
    var s = el('section', 'tier-sec tier-sec--' + n);
    s.appendChild(el('h3', 'tier-title', label));
    return s;
  }
  function redactSection(n, label, data, order) {
    var s = tierSection(n, label);
    if (data.unfiled) {
      s.appendChild(el('p', 'unfiled', L.unfiledLv3));
      return s;
    }
    each(orderedKeys(data, order), function (k) {
      var f = redactField(F[k] || k, data[k]);
      if (f) s.appendChild(f);
    });
    return s;
  }

  /* ======================================================================
     五维非战力评估图（内联 SVG）
     ====================================================================== */
  var RADAR = { w: 340, h: 300, cx: 170, cy: 150, r: 100 };
  function angle(i, n) { return -Math.PI / 2 + i * 2 * Math.PI / n; }
  function radarPoints(metrics, key) {
    var n = metrics.length;
    var out = [];
    each(metrics, function (m, i) {
      var a = angle(i, n);
      var v = Math.max(0, Math.min(100, Number(m[key]) || 0)) / 100;
      out.push([RADAR.cx + Math.cos(a) * RADAR.r * v, RADAR.cy + Math.sin(a) * RADAR.r * v]);
    });
    return out;
  }
  function ptsStr(p) {
    var s = [];
    each(p, function (q) { s.push(q[0].toFixed(1) + ',' + q[1].toFixed(1)); });
    return s.join(' ');
  }
  function tweenPolygon(node, from, to, ms) {
    if (reduced() || !from || from.length !== to.length) { node.setAttribute('points', ptsStr(to)); return; }
    var t0 = null;
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / ms);
      var e = ease(k);
      var cur = [];
      for (var i = 0; i < to.length; i++) {
        cur.push([from[i][0] + (to[i][0] - from[i][0]) * e, from[i][1] + (to[i][1] - from[i][1]) * e]);
      }
      node.setAttribute('points', ptsStr(cur));
      if (k < 1) window.requestAnimationFrame(frame);
    }
    node.setAttribute('points', ptsStr(from));
    window.requestAnimationFrame(frame);
  }

  function renderMetrics(parent, c) {
    var deepMode = state.clearance >= 2;
    var title = deepMode ? UCH.metricsTitleLv3 : UCH.metricsTitleLv1;
    parent.appendChild(el('h3', 'sec-title', title));

    if (!c.metrics || !c.metrics.length) {
      parent.appendChild(el('p', 'chart-empty', c.group === 'external' ? L.metricsExternal : (L.metricsLightweight || L.metricsExternal)));
      lastChart = null;
      return;
    }

    var n = c.metrics.length;
    var cx = RADAR.cx, cy = RADAR.cy, r = RADAR.r;
    var svgEl = sv('svg', {
      viewBox: '0 0 ' + RADAR.w + ' ' + RADAR.h,
      'class': 'radar' + (deepMode ? ' is-deep' : ''),
      role: 'img',
      'aria-label': title
    });

    for (var ring = 1; ring <= 5; ring++) {
      var rp = [];
      for (var i = 0; i < n; i++) {
        var a = angle(i, n);
        rp.push([cx + Math.cos(a) * r * ring / 5, cy + Math.sin(a) * r * ring / 5]);
      }
      svgEl.appendChild(sv('polygon', { points: ptsStr(rp), 'class': 'radar-ring' + (ring === 5 ? ' is-outer' : '') }));
    }
    for (var j = 0; j < n; j++) {
      var aj = angle(j, n);
      var ca = Math.cos(aj), sa = Math.sin(aj);
      svgEl.appendChild(sv('line', { x1: cx, y1: cy, x2: (cx + ca * r).toFixed(1), y2: (cy + sa * r).toFixed(1), 'class': 'radar-axis' }));
      for (var tk = 1; tk <= 5; tk++) {
        var px = cx + ca * r * tk / 5, py = cy + sa * r * tk / 5;
        var len = tk === 5 ? 5 : 3;
        svgEl.appendChild(sv('line', {
          x1: (px - sa * len).toFixed(1), y1: (py + ca * len).toFixed(1),
          x2: (px + sa * len).toFixed(1), y2: (py - ca * len).toFixed(1),
          'class': 'radar-tick'
        }));
      }
    }
    svgEl.appendChild(sv('line', { x1: cx - 9, y1: cy, x2: cx + 9, y2: cy, 'class': 'radar-cross' }));
    svgEl.appendChild(sv('line', { x1: cx, y1: cy - 9, x2: cx, y2: cy + 9, 'class': 'radar-cross' }));
    svgEl.appendChild(sv('circle', { cx: cx, cy: cy, r: 2.2, fill: 'none', 'class': 'radar-cross' }));

    var surfT = radarPoints(c.metrics, 'v1');
    var deepT = deepMode ? radarPoints(c.metrics, 'v3') : surfT;
    var deep = sv('polygon', { 'class': 'radar-deep' });
    var surf = sv('polygon', { 'class': 'radar-surface' });
    svgEl.appendChild(deep);
    svgEl.appendChild(surf);

    each(c.metrics, function (m, idx) {
      var a = angle(idx, n);
      var co = Math.cos(a), si = Math.sin(a);
      var lx = cx + co * (r + 20), ly = cy + si * (r + 20);
      if (si < -0.5) ly -= 14;
      if (si > 0.5) ly += 4;
      var anchor = Math.abs(co) < 0.2 ? 'middle' : (co > 0 ? 'start' : 'end');
      var t = sv('text', { x: lx.toFixed(1), y: ly.toFixed(1), 'text-anchor': anchor, 'class': 'radar-label' });
      t.appendChild(sv('tspan', { x: lx.toFixed(1), dy: '0' }, m.key));
      t.appendChild(sv('tspan', { x: lx.toFixed(1), dy: '1.35em', 'class': 'radar-val' }, deepMode ? (m.v1 + ' → ' + m.v3) : String(m.v1)));
      svgEl.appendChild(t);
    });

    parent.appendChild(svgEl);

    var prev = (lastChart && lastChart.id === c.id) ? lastChart : null;
    tweenPolygon(surf, prev ? prev.surface : surfT, surfT, 700);
    tweenPolygon(deep, prev ? prev.deep : surfT, deepT, 760);
    lastChart = { id: c.id, surface: surfT, deep: deepT };

    if (deepMode) {
      var lg = el('div', 'chart-legend');
      var a1 = el('span', 'lg-item'); a1.appendChild(el('span', 'lg-swatch lg-swatch--surface')); a1.appendChild(document.createTextNode(txt(L.metricsLegendSurface)));
      var a2 = el('span', 'lg-item'); a2.appendChild(el('span', 'lg-swatch lg-swatch--deep')); a2.appendChild(document.createTextNode(txt(L.metricsLegendDeep)));
      lg.appendChild(a1);
      lg.appendChild(a2);
      parent.appendChild(lg);
    }
    parent.appendChild(el('p', 'chart-note', UCH.metricsDisclaimer));
  }

  /* ======================================================================
     角色彩蛋
     ====================================================================== */
  function renderEgg(parent, c) {
    if (c.easterEgg === 'qingjiao_lost') renderLost(parent, c);
    else if (c.easterEgg === 'caidao_alert') renderCaidao(parent, c);
  }

  /* 青椒：遗失清单偶发 0.4s 淡隐再复现 */
  function renderLost(parent, c) {
    var d = c.easterEggData || {};
    var items = asList(d.items);
    var base = d.count != null ? Number(d.count) : items.length;
    var box = el('div', 'egg egg-lost');
    var head = el('div', 'egg-head');
    head.appendChild(el('span', 'egg-label', UEG.qingjiaoLostLabel));
    var num = el('span', 'egg-count', String(base));
    head.appendChild(num);
    box.appendChild(head);
    var ul = el('ul', 'lost-list');
    each(items, function (it) { ul.appendChild(el('li', 'lost-item', it)); });
    box.appendChild(ul);
    box.appendChild(el('p', 'egg-note', UEG.qingjiaoLostNote));
    parent.appendChild(box);
    if (!reduced() && items.length) scheduleLost(ul, num, base);
  }
  function scheduleLost(ul, num, base) {
    stopLost();
    function tick() {
      if (!document.body.contains(ul)) return;
      var lis = ul.children;
      var li = lis[Math.floor(Math.random() * lis.length)];
      restart(li, 'is-blink');
      num.textContent = String(base - 1);
      restart(num, 'is-blink');
      later(function () {
        num.textContent = String(base);
        num.classList.remove('is-blink');
        li.classList.remove('is-blink');
      }, 400);
      timers.lost = later(tick, rand(5200, 11000));
    }
    timers.lost = later(tick, rand(2600, 5000));
  }
  function stopLost() { clearTimeout(timers.lost); }

  /* 溜冰（SY04-02）：低体力掉电 / 圣地领域 → 黄铜色气压预警 */
  function makePressure(on) {
    var p = el('span', 'pressure' + (on ? ' is-on' : ''));
    p.appendChild(el('span', 'pressure-dot'));
    p.appendChild(el('span', 'pressure-tag', UEG.caidaoAlertTag));
    return p;
  }
  function renderCaidao(parent, c) {
    var d = c.easterEggData || {};
    var descs = d.states || {};
    var states = UEG.caidaoStates || {};
    var stateKeys = keys(states);
    if (!stateKeys.length) return;
    if (!state.caidao || stateKeys.indexOf(state.caidao) === -1) state.caidao = stateKeys[0];

    var box = el('div', 'egg egg-caidao');
    var head = el('div', 'egg-head');
    head.appendChild(el('span', 'egg-label', L.caidaoStateTitle));
    var alert = makePressure(false);
    head.appendChild(alert);
    box.appendChild(head);

    var seg = el('div', 'seg');
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', txt(L.caidaoStateTitle));
    var desc = el('p', 'egg-desc');
    var photo = el('p', 'egg-note');
    each(stateKeys, function (k) {
      var b = el('button', 'seg-btn', states[k]);
      b.type = 'button';
      b.setAttribute('data-k', k);
      b.addEventListener('click', function () { state.caidao = k; update(); });
      seg.appendChild(b);
    });
    function update() {
      each(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === state.caidao)); });
      var active = state.caidao !== stateKeys[0];
      alert.classList.toggle('is-on', active);
      desc.textContent = txt(descs[state.caidao]);
      photo.textContent = state.caidao === d.photoPromptOn ? txt(UEG.caidaoPhotoPrompt) : '';
      photo.hidden = !photo.textContent;
    }
    box.appendChild(seg);
    box.appendChild(desc);
    box.appendChild(photo);
    update();
    parent.appendChild(box);
  }

  /* 第五张桌前任残档（陈延）：Lv.3 页脚极偶尔闪现划掉的旧日期残影 */
  function startGhost() {
    stopGhost();
    var g = $('ghostDate');
    g.textContent = txt(UC.lv3FooterGhostDate);
    g.setAttribute('title', txt(UEG.chenyanPhantomHint));
    if (reduced()) { g.classList.add('is-static'); return; }
    function flash() {
      restart(g, 'is-flash');
      timers.ghost = later(flash, rand(24000, 46000));
    }
    timers.ghost = later(flash, rand(6000, 11000));
  }
  function stopGhost() {
    clearTimeout(timers.ghost);
    var g = $('ghostDate');
    g.classList.remove('is-flash', 'is-static');
    g.textContent = '';
    g.removeAttribute('title');
  }


  S.renderRoster = renderRoster;
  S.selectChar = selectChar;
  S.renderDept = renderDept;
  S.makeRedaction = makeRedaction;
  S.setRedaction = setRedaction;
  S.setAllRedactions = setAllRedactions;
  S.renderDossier = renderDossier;
  S.stopLost = stopLost;
  S.startGhost = startGhost;
  S.stopGhost = stopGhost;
  S.makePressure = makePressure;
  S.defRow = defRow;
})(window.SY04);

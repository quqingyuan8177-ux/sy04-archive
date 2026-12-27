(function (S) {
  'use strict';
  var META = S.META, UORG = S.UORG, CORG = S.CORG;
  var $ = S.$, txt = S.txt, asList = S.asList, el = S.el, clear = S.clear, each = S.each;
  var isDark = S.isDark, state = S.state;

  /* ======================================================================
     一处四司（四区散落）架构、跨区互嫌矩阵与外部势力预留（#orgMap · 默认折叠）
     ====================================================================== */
  function renderOrgMap() {
    var sec = $('orgMap');
    if (!sec) return;
    clear(sec);
    var dark = isDark();
    var isOpen = !!state.orgOpen;

    var head = el('div', 'org-head');
    var hl = el('div');
    hl.appendChild(el('p', 'kicker', UORG.kicker));
    hl.appendChild(el('h2', 'panel-title', dark ? UORG.titleLv3 : UORG.titleLv1));
    hl.appendChild(el('p', 'panel-sub', isOpen ? (dark ? UORG.subLv3 : UORG.subLv1) : (UORG.collapsedHint || (dark ? UORG.subLv3 : UORG.subLv1))));
    head.appendChild(hl);

    var hActs = el('div', 'org-head-actions');
    var mapBtn = el('button', 'btn-line org-open-map-btn', UORG.openMapBtn || '打开汐川市态势地图 →');
    mapBtn.type = 'button';
    mapBtn.addEventListener('click', function () {
      if (S.setAppMode) S.setAppMode('map');
    });
    hActs.appendChild(mapBtn);

    var togBtn = el('button', 'btn-line rel-toggle-btn', isOpen ? (UORG.collapseBtn || '收起四司架构') : (UORG.expandBtn || '展开四司架构'));
    togBtn.type = 'button';
    togBtn.setAttribute('aria-expanded', String(isOpen));
    togBtn.addEventListener('click', function () {
      state.orgOpen = !state.orgOpen;
      renderOrgMap();
    });
    hActs.appendChild(togBtn);

    head.appendChild(hActs);
    sec.appendChild(head);

    if (!isOpen) {
      sec.appendChild(el('p', 'rel-collapsed-note', '当前已折叠世界观底层协议（沉余坏账 / 平账三板斧 / 灰区与离岸生态）、「一处四司」架构、跨区互嫌生态与外界对接接口；点击右上角按钮展开查阅。'));
      return;
    }

    var meta = el('dl', 'def-dl org-meta');
    S.defRow(meta, UORG.companyFakeLabel, txt(CORG.companyFake));
    if (CORG.companyEnglish) S.defRow(meta, UORG.companyEnglishLabel, txt(CORG.companyEnglish));
    if (dark) S.defRow(meta, UORG.companyTrueLabel, txt(CORG.companyTrue));
    if (META.officeSite) S.defRow(meta, UORG.addressLabel, txt(META.officeSite) + (META.postalCode ? ('  [' + txt(META.postalCode) + ']') : ''));
    if (META.officePhone) S.defRow(meta, UORG.phoneLabel, txt(META.officePhone) + ' ' + txt(dark ? META.officePhoneNoteLv3 : META.officePhoneNoteLv1));
    S.defRow(meta, UORG.scopeLabel, txt(CORG.businessScope));
    S.defRow(meta, UORG.pitchLabel, txt(CORG.coverPitch));
    sec.appendChild(meta);


    var protocols = asList(CORG.protocols);
    if (protocols.length) {
      sec.appendChild(el('h3', 'sec-title org-subhead', UORG.protocolsHeading || CORG.protocolsHeading || '世界观底层协议'));
      var pg = el('div', 'org-rivalry-grid org-proto-grid');
      each(protocols, function (pr) {
        var card = el('article', 'org-rivalry-card org-proto-card' + (pr.code === 'AXCS-SOP-04' ? ' is-sy04' : ''));
        var top = el('div', 'org-dept-top');
        top.appendChild(el('span', 'org-dept-code', pr.code));
        if (pr.tag) top.appendChild(el('span', 'tl-badge', pr.tag));
        card.appendChild(top);
        card.appendChild(el('h4', 'org-rivalry-pair', pr.title));
        card.appendChild(el('p', 'org-rivalry-desc', pr.lv1));
        if (state.clearance >= 2 && pr.lv2) {
          var b2 = el('div', 'org-proto-tier');
          b2.appendChild(el('span', 'org-rivalry-tag', 'LV.2 // 外勤实操共识'));
          b2.appendChild(S.makeRedaction ? S.makeRedaction(pr.lv2) : el('p', 'org-rivalry-desc', pr.lv2));
          card.appendChild(b2);
        } else {
          card.appendChild(el('p', 'org-dept-true is-locked', '（外勤实操共识与铁律需 Lv.2 及以上权限查看）'));
        }
        if (state.clearance >= 3 && pr.lv3) {
          var b3 = el('div', 'org-proto-tier');
          b3.appendChild(el('span', 'org-rivalry-tag', 'LV.3 // 绝密批注'));
          b3.appendChild(S.makeRedaction ? S.makeRedaction(pr.lv3) : el('p', 'org-rivalry-desc', pr.lv3));
          card.appendChild(b3);
        }
        pg.appendChild(card);
      });
      sec.appendChild(pg);
    }

    var depts = asList(CORG.departments);
    if (depts.length) {
      sec.appendChild(el('h3', 'sec-title org-subhead', UORG.deptHeading));
      var dg = el('div', 'org-dept-grid org-dept-grid--four');
      each(depts, function (dp) {
        var isCore = dp.code === 'SY-04';
        var card = el('article', 'org-dept-card' + (isCore ? ' is-core' : ''));
        var top = el('div', 'org-dept-top');
        top.appendChild(el('span', 'org-dept-code', (dark ? (dp.code + ' · ') : '') + txt(dp.abbr || dp.code)));
        if (dp.district) top.appendChild(el('span', 'tl-badge', dp.district));
        card.appendChild(top);

        card.appendChild(el('h4', 'org-dept-fake', dp.nameFake));
        if (dp.englishFake) card.appendChild(el('p', 'org-dept-en', dp.englishFake));

        if (dark) card.appendChild(el('p', 'org-dept-true', txt(UORG.deptTrueTag) + dp.nameTrue));
        else card.appendChild(el('p', 'org-dept-true is-locked', UORG.deptLockedTag));

        card.appendChild(el('p', 'org-dept-duty', dp.duty));
        if (dp.address || dp.phone) {
          var ct = el('p', 'org-dept-contact');
          ct.textContent = txt(UORG.deptAddrTag) + txt(dp.address) + (dp.postal ? (' [' + dp.postal + ']') : '') + '\n' + txt(UORG.deptPhoneTag) + txt(dp.phone);
          ct.style.whiteSpace = 'pre-line';
          card.appendChild(ct);
        }
        if (dp.slotHint || dp.linkHint) card.appendChild(el('p', 'org-dept-hint', dp.slotHint || dp.linkHint));
        dg.appendChild(card);
      });
      sec.appendChild(dg);
    }

    var rivalries = asList(CORG.rivalries);
    if (rivalries.length) {
      sec.appendChild(el('h3', 'sec-title org-subhead', UORG.rivalryHeading));
      var rg = el('div', 'org-rivalry-grid');
      each(rivalries, function (rv) {
        var card = el('article', 'org-rivalry-card' + (txt(rv.pair).indexOf('SY-04') !== -1 ? ' is-sy04' : ''));
        card.appendChild(el('h4', 'org-rivalry-pair', rv.pair));
        if (rv.tag) card.appendChild(el('span', 'org-rivalry-tag', rv.tag));
        card.appendChild(el('p', 'org-rivalry-desc', rv.desc));
        rg.appendChild(card);
      });
      sec.appendChild(rg);
    }

    var extZones = asList(CORG.externalZones);
    if (extZones.length && dark) {
      sec.appendChild(el('h3', 'sec-title org-subhead', UORG.externalZoneHeading));
      var eg = el('ul', 'org-liaison-list');
      each(extZones, function (ez) {
        var li = el('li', 'org-liaison-item');
        li.appendChild(el('span', 'org-liaison-kind', ez.district));
        li.appendChild(el('span', 'org-liaison-desc', ez.factions));
        eg.appendChild(li);
      });
      sec.appendChild(eg);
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

(function (S) {
  'use strict';
  var UTR = S.UTR, L = S.L;
  var txt = S.txt, asList = S.asList, el = S.el, each = S.each, keys = S.keys;
  var displayName = S.displayName, playableChars = S.playableChars, isDark = S.isDark;
  var state = S.state;

  function d100Judge(roll, target) {
    var out = UTR.outcomes || {};
    var notes = UTR.outcomeNotes || {};
    var key = 'fail';
    if (roll <= 5 && roll <= target) key = 'crit';
    else if (roll >= 96 && (target < 50 || roll === 100)) key = 'fumble';
    else if (roll <= Math.max(1, Math.floor(target / 5))) key = 'extreme';
    else if (roll <= Math.max(1, Math.floor(target / 2))) key = 'hard';
    else if (roll <= target) key = 'ok';
    return { key: key, label: txt(out[key] || key), note: txt(notes[key] || '') };
  }

  function pushTrpgLog(entry) {
    state.trpgLogs.unshift(entry);
    if (state.trpgLogs.length > 8) state.trpgLogs.length = 8;
  }

  function renderDiceRoller(parent, forcedTier) {
    var pls = playableChars();
    var c = null;
    each(pls, function (p) { if (p.id === state.trpgCharId) c = p; });
    if (!c && pls.length) { c = pls[0]; state.trpgCharId = c.id; }

    var mKey = forcedTier || (isDark() ? 'v3' : 'v1');
    var tierBadge = mKey === 'v3' ? (UTR.tierDeepTag || '里层 v3') : (UTR.tierSurfaceTag || '表层 v1');

    var roller = el('aside', 'kp-dice-box');

    var topHead = el('div', 'kp-dice-head');
    topHead.appendChild(el('span', 'trpg-meta-label', UTR.activeCharLabel || '4-PL 检定骰盘'));
    topHead.appendChild(el('span', 'tl-badge', tierBadge));
    roller.appendChild(topHead);

    var plBar = el('div', 'kp-pl-pills');
    plBar.setAttribute('role', 'group');
    each(pls, function (pl) {
      var pb = el('button', 'btn-line kp-pl-pill', displayName(pl));
      pb.type = 'button';
      pb.setAttribute('aria-pressed', String(c && pl.id === c.id));
      pb.addEventListener('click', function () {
        state.trpgCharId = pl.id;
        state.trpgSkill = '';
        if (pl.metrics && pl.metrics.length) state.trpgTarget = Number(pl.metrics[0][mKey]) || 60;
        if (S.renderKpConsole) S.renderKpConsole();
      });
      plBar.appendChild(pb);
    });
    roller.appendChild(plBar);

    if (c && c.metrics && c.metrics.length) {
      var skills = el('div', 'kp-skill-pills');
      each(c.metrics, function (m) {
        var val = Number(m[mKey]) || 0;
        var sb = el('button', 'chip trpg-skill-btn' + (state.trpgSkill === m.key ? ' is-active' : ''), m.key + ' ' + val);
        sb.type = 'button';
        sb.addEventListener('click', function () {
          state.trpgSkill = m.key;
          state.trpgTarget = val;
          if (S.renderKpConsole) S.renderKpConsole();
        });
        skills.appendChild(sb);
      });
      roller.appendChild(skills);
    }

    var kpCfg = window.KP_RULES_DATA || {};
    var cdCfg = (kpCfg.counters && kpCfg.counters.caidao) || {};
    if (c && c.id === 'SY04-02' && state.kpCaidao >= 3) {
      var cdBar = el('div', 'trpg-caidao-bar');
      cdBar.appendChild(el('span', 'trpg-caidao-note', cdCfg.fullBuffText || '气压满 3 档：圆场 -20｜拆条 +15'));
      var cdActs = el('div', 'trpg-caidao-acts');
      var bSoc = el('button', 'btn-line kp-mini-btn is-accent', cdCfg.applySocialBtn || '圆场 -20');
      bSoc.type = 'button';
      bSoc.addEventListener('click', function () {
        var base = 25;
        each(c.metrics || [], function (m) { if (m.key === '社交圆场') base = Number(m[mKey]) || 25; });
        state.trpgTarget = Math.max(1, base - 20);
        state.trpgSkill = '社交圆场（气压 -20）';
        if (S.renderKpConsole) S.renderKpConsole();
      });
      var bRul = el('button', 'btn-line kp-mini-btn is-brass', cdCfg.applyRuleBtn || '拆条 +15');
      bRul.type = 'button';
      bRul.addEventListener('click', function () {
        var base = 82;
        each(c.metrics || [], function (m) { if (m.key === '规则抗性') base = Number(m[mKey]) || 82; });
        state.trpgTarget = Math.min(99, base + 15);
        state.trpgSkill = '规则拆条（气压 +15）';
        if (S.renderKpConsole) S.renderKpConsole();
      });
      cdActs.appendChild(bSoc);
      cdActs.appendChild(bRul);
      cdBar.appendChild(cdActs);
      roller.appendChild(cdBar);
    }

    var tRow = el('div', 'kp-target-line');
    var tLab = el('label', 'trpg-meta-label', '目标值 (≤成功)');
    tLab.setAttribute('for', 'trpgTargetInput');
    var tIn = document.createElement('input');
    tIn.id = 'trpgTargetInput';
    tIn.type = 'number';
    tIn.min = '1';
    tIn.max = '99';
    tIn.className = 'trpg-num-input';
    tIn.value = String(state.trpgTarget || 60);
    tIn.addEventListener('change', function () {
      var v = parseInt(tIn.value, 10);
      if (isNaN(v)) v = 60;
      if (v < 1) v = 1;
      if (v > 99) v = 99;
      state.trpgTarget = v;
      state.trpgSkill = '';
      tIn.value = String(v);
    });
    tRow.appendChild(tLab);
    tRow.appendChild(tIn);
    roller.appendChild(tRow);

    var btns = el('div', 'kp-dice-btns');
    function makeRollBtn(label, cls, fn) {
      var b = el('button', 'btn-line trpg-roll-btn ' + (cls || ''), label);
      b.type = 'button';
      b.addEventListener('click', function () { fn(); if (S.renderKpConsole) S.renderKpConsole(); });
      btns.appendChild(b);
    }
    makeRollBtn('D100', 'is-primary', function () {
      var r = Math.floor(Math.random() * 100) + 1;
      var t = state.trpgTarget || 60;
      var j = d100Judge(r, t);
      pushTrpgLog({
        kind: 'd100',
        who: c ? displayName(c) : '—',
        skill: state.trpgSkill || UTR.skillCustomLabel || '自定义',
        roll: r + '/' + t,
        badge: j.label,
        tone: j.key,
        note: j.note
      });
    });
    makeRollBtn('憋笑检定', '', function () {
      var r = Math.floor(Math.random() * 100) + 1;
      var t = 60;
      if (c && c.metrics && c.metrics.length) t = Number(c.metrics[c.metrics.length - 1][mKey]) || 60;
      var j = d100Judge(r, t);
      pushTrpgLog({
        kind: 'quiet',
        who: c ? displayName(c) : '—',
        skill: UTR.quietRollLabel || '憋笑/静默',
        roll: r + '/' + t,
        badge: j.label,
        tone: j.key,
        note: j.note
      });
    });
    makeRollBtn('1D6', '', function () {
      var r = Math.floor(Math.random() * 6) + 1;
      pushTrpgLog({ kind: 'd6', who: c ? displayName(c) : '—', skill: '1D6', roll: String(r), badge: '', tone: 'plain', note: '' });
    });
    makeRollBtn('2D6', '', function () {
      var a = Math.floor(Math.random() * 6) + 1;
      var b = Math.floor(Math.random() * 6) + 1;
      pushTrpgLog({ kind: '2d6', who: c ? displayName(c) : '—', skill: '2D6', roll: a + '+' + b + '=' + (a + b), badge: '', tone: 'plain', note: '' });
    });
    roller.appendChild(btns);

    var logWrap = el('div', 'trpg-logs');
    var logHead = el('div', 'kp-log-head');
    logHead.appendChild(el('span', 'trpg-meta-label', UTR.logPrefix || '骰录'));
    var clrBtn = el('button', 'btn-quiet kp-log-clr', UTR.clearLogBtn || '清空');
    clrBtn.type = 'button';
    clrBtn.disabled = !state.trpgLogs.length;
    clrBtn.addEventListener('click', function () { state.trpgLogs = []; if (S.renderKpConsole) S.renderKpConsole(); });
    logHead.appendChild(clrBtn);
    logWrap.appendChild(logHead);

    if (!state.trpgLogs.length) {
      logWrap.appendChild(el('p', 'trpg-empty', '选人点属性即可掷骰；KP 暗骰与桥洞抽签也会同步记录在此。'));
    } else {
      var ul = el('ul', 'trpg-log-list');
      each(state.trpgLogs, function (lg, idx) {
        var li = el('li', 'trpg-log-item' + (idx === 0 ? ' is-latest' : '') + ' is-' + lg.tone);
        var top = el('div', 'trpg-log-top');
        top.appendChild(el('span', 'trpg-log-who', lg.who + ' \u00b7 ' + lg.skill));
        top.appendChild(el('span', 'trpg-log-val', lg.roll));
        if (lg.badge) top.appendChild(el('span', 'trpg-outcome is-' + lg.tone, lg.badge));
        li.appendChild(top);
        if (lg.note) li.appendChild(el('p', 'trpg-log-note', lg.note));
        ul.appendChild(li);
      });
      logWrap.appendChild(ul);
    }
    roller.appendChild(logWrap);
    parent.appendChild(roller);
  }

  function renderBanterPanel(parent) {
    var box = el('div', 'kp-banter-wrap');
    var bfMap = UTR.banterFilters || {};
    var bfRow = el('div', 'trpg-b-filters');
    bfRow.setAttribute('role', 'group');
    each(keys(bfMap), function (bk) {
      var bb = el('button', 'dim-btn', bfMap[bk]);
      bb.type = 'button';
      bb.setAttribute('aria-pressed', String(state.banterTag === bk));
      bb.addEventListener('click', function () {
        state.banterTag = bk;
        if (S.renderKpConsole) S.renderKpConsole();
      });
      bfRow.appendChild(bb);
    });
    box.appendChild(bfRow);

    var cards = el('div', 'kp-banter-grid');
    each(asList(UTR.banterCards), function (bc) {
      if (state.banterTag !== 'all' && bc.tag !== state.banterTag) return;
      var item = el('article', 'trpg-b-card');
      var top = el('div', 'trpg-b-top');
      top.appendChild(el('span', 'trpg-b-speaker', bc.speaker));
      top.appendChild(el('span', 'tl-badge', bfMap[bc.tag] || bc.tag));
      item.appendChild(top);
      item.appendChild(el('p', 'trpg-b-line', bc.line));
      if (bc.ctx) item.appendChild(el('p', 'trpg-b-ctx', bc.ctx));
      cards.appendChild(item);
    });
    box.appendChild(cards);
    parent.appendChild(box);
  }

  S.pushTrpgLog = pushTrpgLog;
  S.renderDiceRoller = renderDiceRoller;
  S.renderBanterPanel = renderBanterPanel;
  S.renderTrpgDesk = function () {
    if (state.appMode === 'trpg' && S.renderKpConsole) S.renderKpConsole();
  };
})(window.SY04);

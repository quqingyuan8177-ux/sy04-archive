(function (S) {
  'use strict';
  var CHARS = S.CHARS;
  var $ = S.$, txt = S.txt, asList = S.asList, el = S.el, clear = S.clear, each = S.each, keys = S.keys;
  var store = S.store, displayName = S.displayName, playableChars = S.playableChars;
  var state = S.state;

  var KP = window.KP_RULES_DATA || {};
  var TABS = KP.tabs || {};
  var C_CFG = KP.counters || {};
  var S_CFG = C_CFG.silence || {};
  var D_CFG = C_CFG.caidao || {};
  var Q_CFG = C_CFG.qingjiao || {};
  var Y_CFG = C_CFG.yusir || {};
  var SK = KP.storageKeys || {};

  var qjInterval = 0;

  function listModules() {
    var mods = window.MODULES || {};
    var ids = keys(mods).sort();
    var out = [];
    each(ids, function (id) {
      if (mods[id] && mods[id].id) out.push(mods[id]);
    });
    return out;
  }

  function currentModule() {
    var mods = listModules();
    if (!mods.length) return null;
    for (var i = 0; i < mods.length; i++) {
      if (mods[i].id === state.kpModuleId) return mods[i];
    }
    for (var j = 0; j < mods.length; j++) {
      if (mods[j].id === 'G-01') { state.kpModuleId = 'G-01'; return mods[j]; }
    }
    state.kpModuleId = mods[0].id;
    return mods[0];
  }

  function resetModuleState(mod) {
    if (!mod) return;
    var init = mod.initialCounters || {};
    state.kpSceneIdx = 0;
    state.kpSilence = typeof init.silence === 'number' ? init.silence : 100;
    state.kpCaidao = typeof init.caidao === 'number' ? init.caidao : 0;
    stopTimer();
    state.kpTimerSec = Q_CFG.durationSec || 180;
    state.kpTimerExpired = false;
    state.kpToast = null;
    if (SK.moduleId) store.set(SK.moduleId, mod.id);
  }

  function fmtClock(sec) {
    var s = Math.max(0, sec);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function syncClockDom() {
    var clk = $('kpQjClock');
    if (clk) {
      clk.textContent = fmtClock(state.kpTimerSec);
      clk.classList.toggle('is-expired', !!state.kpTimerExpired);
    }
  }

  function stopTimer() {
    if (qjInterval) {
      window.clearInterval(qjInterval);
      qjInterval = 0;
    }
    state.kpTimerRunning = false;
  }

  function startTimer() {
    if (state.kpTimerRunning) return;
    if (state.kpTimerSec <= 0) state.kpTimerSec = Q_CFG.durationSec || 180;
    state.kpTimerExpired = false;
    state.kpTimerRunning = true;
    qjInterval = window.setInterval(function () {
      if (state.kpTimerSec > 0) {
        state.kpTimerSec -= 1;
        if (state.kpTimerSec === 0) {
          state.kpTimerExpired = true;
          stopTimer();
          state.kpToast = { tone: 'danger', title: '青椒三分钟已到', desc: Q_CFG.expiredHint || '建议立刻执行 1D6 丢物暗骰！' };
          renderKpConsole();
          return;
        }
        syncClockDom();
      } else {
        stopTimer();
      }
    }, 1000);
    renderKpConsole();
  }

  function rollQingjiao() {
    var r = Math.floor(Math.random() * 6) + 1;
    var rows = asList(Q_CFG.rollTable);
    var hit = rows[0] || { tone: 'warn', title: String(r), desc: '', publicTag: '' };
    each(rows, function (row) {
      if (r >= row.min && r <= row.max) hit = row;
    });
    state.kpTimerExpired = false;
    state.kpToast = {
      tone: hit.tone === 'warn' ? 'danger' : 'brass',
      title: '青椒丢物暗骰 1D6 = ' + r + '｜' + txt(hit.title),
      desc: hit.desc
    };
    if (S.pushTrpgLog) {
      S.pushTrpgLog({
        kind: 'kp',
        who: Q_CFG.logWho || 'KP · 青椒',
        skill: Q_CFG.logSkill || '丢物暗骰',
        roll: '1D6=' + r,
        badge: hit.publicTag || '',
        tone: hit.tone === 'crit' ? 'crit' : (hit.tone === 'ok' ? 'ok' : 'fail'),
        note: hit.title
      });
    }
    renderKpConsole();
  }

  function rollYusir() {
    var r = Math.floor(Math.random() * 6) + 1;
    var rows = asList(Y_CFG.table);
    var hit = rows[0] || { roll: r, title: String(r), desc: '', publicTag: '' };
    each(rows, function (row) {
      if (row.roll === r) hit = row;
    });
    state.kpToast = {
      tone: 'brass',
      title: '俞sir 桥洞突发 1D6 = ' + r + '｜' + txt(hit.title),
      desc: hit.desc
    };
    if (S.pushTrpgLog) {
      S.pushTrpgLog({
        kind: 'kp',
        who: Y_CFG.logWho || '俞sir',
        skill: Y_CFG.logSkill || '桥洞乌龙',
        roll: '1D6=' + r,
        badge: hit.publicTag || '',
        tone: 'hard',
        note: hit.title
      });
    }
    renderKpConsole();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyPlain(text, tagId) {
    function markDone(ok) {
      state.kpCopiedId = tagId;
      state.kpCopyStatus = ok ? 'ok' : 'fail';
      renderKpConsole();
      window.setTimeout(function () {
        if (state.kpCopiedId === tagId) {
          state.kpCopiedId = '';
          state.kpCopyStatus = '';
          renderKpConsole();
        }
      }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { markDone(true); }, function () { markDone(fallbackCopy(text)); });
    } else {
      markDone(fallbackCopy(text));
    }
  }

  function saveDelivered() {
    if (!SK.delivered) return;
    try { store.set(SK.delivered, JSON.stringify(state.kpDelivered || {})); } catch (e) { /* 静默 */ }
  }

  /* ======================================================================
     紧凑 4-Pill 顶部状态条（KP 主持视图）
     ====================================================================== */
  function renderCounterStrip(sec) {
    var strip = el('div', 'kp-strip');

    // 1. 社会静默率
    var sil = state.kpSilence;
    var warnAt = typeof S_CFG.warnAt === 'number' ? S_CFG.warnAt : 40;
    var silTone = sil <= 0 ? 'danger' : (sil <= warnAt ? 'warn' : 'ok');
    var p1 = el('div', 'kp-pill is-' + silTone);
    var p1Top = el('div', 'kp-pill-top');
    p1Top.appendChild(el('span', 'kp-pill-label', S_CFG.label || '社会静默率'));
    p1Top.appendChild(el('strong', 'kp-pill-val is-' + silTone, sil + '/100'));
    p1.appendChild(p1Top);
    var bar = el('div', 'kp-meter');
    var fill = el('div', 'kp-meter-fill is-' + silTone);
    fill.style.width = Math.max(0, Math.min(100, sil)) + '%';
    bar.appendChild(fill);
    p1.appendChild(bar);
    var p1Btns = el('div', 'kp-pill-btns');
    function addSil(lbl, d, cls) {
      var b = el('button', 'btn-line kp-chip-btn ' + (cls || ''), lbl);
      b.type = 'button';
      b.addEventListener('click', function () {
        state.kpSilence = Math.max(0, Math.min(100, state.kpSilence + d));
        renderKpConsole();
      });
      p1Btns.appendChild(b);
    }
    addSil('-15', -15, 'is-accent');
    addSil('-5', -5, '');
    addSil('+5', 5, '');
    addSil(S_CFG.resetLabel || '满', 100, '');
    p1.appendChild(p1Btns);
    strip.appendChild(p1);

    // 2. 菜刀气压
    var cd = state.kpCaidao;
    var cdTone = cd >= 3 ? 'danger' : (cd === 2 ? 'warn' : 'ok');
    var p2 = el('div', 'kp-pill is-' + cdTone);
    var p2Top = el('div', 'kp-pill-top');
    p2Top.appendChild(el('span', 'kp-pill-label', D_CFG.label || '菜刀气压'));
    p2Top.appendChild(el('strong', 'kp-pill-val is-' + cdTone, cd + '/3'));
    p2.appendChild(p2Top);
    var pBars = el('div', 'kp-pressure-bars');
    for (var i = 1; i <= 3; i++) {
      pBars.appendChild(el('span', 'kp-p-seg' + (cd >= i ? (cd >= 3 ? ' is-max' : ' is-on') : '')));
    }
    p2.appendChild(pBars);
    var p2Btns = el('div', 'kp-pill-btns');
    var bCm = el('button', 'btn-line kp-chip-btn', '-1');
    bCm.type = 'button';
    bCm.disabled = cd <= 0;
    bCm.addEventListener('click', function () { state.kpCaidao = Math.max(0, state.kpCaidao - 1); renderKpConsole(); });
    var bCp = el('button', 'btn-line kp-chip-btn is-accent', '+1');
    bCp.type = 'button';
    bCp.disabled = cd >= 3;
    bCp.addEventListener('click', function () { state.kpCaidao = Math.min(3, state.kpCaidao + 1); renderKpConsole(); });
    var bCr = el('button', 'btn-line kp-chip-btn is-brass', D_CFG.restBtn || '休整');
    bCr.type = 'button';
    bCr.addEventListener('click', function () { state.kpCaidao = 0; renderKpConsole(); });
    p2Btns.appendChild(bCm);
    p2Btns.appendChild(bCp);
    p2Btns.appendChild(bCr);
    p2.appendChild(p2Btns);
    strip.appendChild(p2);

    // 3. 青椒三分钟丢物
    var p3 = el('div', 'kp-pill' + (state.kpTimerExpired ? ' is-danger' : ''));
    var p3Top = el('div', 'kp-pill-top');
    p3Top.appendChild(el('span', 'kp-pill-label', Q_CFG.label || '青椒丢物'));
    var clk = el('strong', 'kp-pill-val' + (state.kpTimerExpired ? ' is-danger' : ''), fmtClock(state.kpTimerSec));
    clk.id = 'kpQjClock';
    p3Top.appendChild(clk);
    p3.appendChild(p3Top);
    var p3Btns = el('div', 'kp-pill-btns');
    var bQt = el('button', 'btn-line kp-chip-btn', state.kpTimerRunning ? (Q_CFG.pauseBtn || '暂停') : (Q_CFG.startBtn || '计时'));
    bQt.type = 'button';
    bQt.addEventListener('click', function () {
      if (state.kpTimerRunning) { stopTimer(); renderKpConsole(); }
      else startTimer();
    });
    var bQr = el('button', 'btn-line kp-chip-btn', Q_CFG.resetTimerBtn || '归位');
    bQr.type = 'button';
    bQr.addEventListener('click', function () {
      stopTimer();
      state.kpTimerSec = Q_CFG.durationSec || 180;
      state.kpTimerExpired = false;
      renderKpConsole();
    });
    var bQd = el('button', 'btn-line kp-chip-btn ' + (state.kpTimerExpired ? 'is-accent' : 'is-brass'), Q_CFG.rollBtn || '1D6 暗骰');
    bQd.type = 'button';
    bQd.addEventListener('click', rollQingjiao);
    p3Btns.appendChild(bQt);
    p3Btns.appendChild(bQr);
    p3Btns.appendChild(bQd);
    p3.appendChild(p3Btns);
    strip.appendChild(p3);

    // 4. 俞sir 桥洞乌龙
    var p4 = el('div', 'kp-pill');
    var p4Top = el('div', 'kp-pill-top');
    p4Top.appendChild(el('span', 'kp-pill-label', Y_CFG.label || '俞sir 桥洞'));
    p4Top.appendChild(el('span', 'kp-pill-sub', '突发事件'));
    p4.appendChild(p4Top);
    var p4Btns = el('div', 'kp-pill-btns');
    var bYu = el('button', 'btn-line kp-chip-btn is-accent', Y_CFG.rollBtn || '1D6 乌龙');
    bYu.type = 'button';
    bYu.addEventListener('click', rollYusir);
    p4Btns.appendChild(bYu);
    p4.appendChild(p4Btns);
    strip.appendChild(p4);

    sec.appendChild(strip);

    // 紧凑抽签/暗骰提示条（可随时关闭，不占常驻版面）
    if (state.kpToast) {
      var toast = el('div', 'kp-toast is-' + (state.kpToast.tone || 'brass'));
      var tBody = el('div', 'kp-toast-body');
      tBody.appendChild(el('strong', 'kp-toast-title', state.kpToast.title));
      if (state.kpToast.desc) tBody.appendChild(el('p', 'kp-toast-desc', state.kpToast.desc));
      toast.appendChild(tBody);
      var tClose = el('button', 'btn-quiet kp-toast-close', '收起');
      tClose.type = 'button';
      tClose.addEventListener('click', function () { state.kpToast = null; renderKpConsole(); });
      toast.appendChild(tClose);
      sec.appendChild(toast);
    }
  }

  /* ======================================================================
     左列主视图：KP 4 标签页（场景朗读 / 线索投放 / 简报与结局 / 桌边梗库）
     ====================================================================== */
  function renderKpLeft(col, mod) {
    if (!state.kpTab) state.kpTab = 'scene';
    var tabBar = el('div', 'kp-tabs');
    tabBar.setAttribute('role', 'tablist');
    var tabList = [
      { id: 'scene', label: TABS.scene || '场景与朗读' },
      { id: 'handouts', label: (TABS.handouts || '线索投放') + ' (' + asList(mod.handouts).length + ')' },
      { id: 'brief', label: TABS.brief || '简报与结局' },
      { id: 'banter', label: TABS.banter || '桌边梗库' }
    ];
    each(tabList, function (tb) {
      var b = el('button', 'btn-line kp-tab-btn', tb.label);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.kpTab === tb.id));
      b.addEventListener('click', function () { state.kpTab = tb.id; renderKpConsole(); });
      tabBar.appendChild(b);
    });
    col.appendChild(tabBar);

    /* ---- Tab 1: 场景与朗读 ---- */
    if (state.kpTab === 'scene') {
      var scenes = asList(mod.scenes);
      if (!scenes.length) {
        col.appendChild(el('p', 'tl-empty', '当前模组暂无场景数据。'));
        return;
      }
      if (state.kpSceneIdx >= scenes.length) state.kpSceneIdx = 0;
      if (state.kpSceneIdx < 0) state.kpSceneIdx = 0;
      var sc = scenes[state.kpSceneIdx];

      var sNav = el('div', 'kp-scene-nav');
      var sPills = el('div', 'kp-scene-tabs');
      each(scenes, function (item, idx) {
        var sb = el('button', 'btn-line kp-scene-tab', (item.label || item.id) + ' ' + item.title);
        sb.type = 'button';
        sb.setAttribute('aria-pressed', String(idx === state.kpSceneIdx));
        sb.addEventListener('click', function () { state.kpSceneIdx = idx; renderKpConsole(); });
        sPills.appendChild(sb);
      });
      sNav.appendChild(sPills);

      var stepWrap = el('div', 'kp-scene-step-btns');
      var prevB = el('button', 'btn-line kp-chip-btn', KP.scenes.prevBtn || '上一幕');
      prevB.type = 'button';
      prevB.disabled = state.kpSceneIdx <= 0;
      prevB.addEventListener('click', function () { state.kpSceneIdx -= 1; renderKpConsole(); });
      var nextB = el('button', 'btn-line kp-chip-btn', KP.scenes.nextBtn || '下一幕');
      nextB.type = 'button';
      nextB.disabled = state.kpSceneIdx >= scenes.length - 1;
      nextB.addEventListener('click', function () { state.kpSceneIdx += 1; renderKpConsole(); });
      stepWrap.appendChild(prevB);
      stepWrap.appendChild(nextB);
      sNav.appendChild(stepWrap);
      col.appendChild(sNav);

      var sCard = el('article', 'kp-scene-card');
      if (sc.readAloud) {
        var raHead = el('div', 'kp-block-row');
        raHead.appendChild(el('span', 'kp-block-label', KP.scenes.readAloudLabel || '朗读稿'));
        var raTag = 'ra-' + mod.id + '-' + sc.id;
        var raCopied = state.kpCopiedId === raTag && state.kpCopyStatus === 'ok';
        var cpRa = el('button', 'btn-line kp-chip-btn' + (raCopied ? ' is-brass' : ''),
          raCopied ? (KP.scenes.copiedReadAloudBtn || '已复制') : (KP.scenes.copyReadAloudBtn || '复制朗读稿'));
        cpRa.type = 'button';
        cpRa.addEventListener('click', function () { copyPlain(sc.readAloud, raTag); });
        raHead.appendChild(cpRa);
        sCard.appendChild(raHead);
        sCard.appendChild(el('div', 'kp-read-aloud', sc.readAloud));
      }

      if (sc.kpNotes) {
        sCard.appendChild(el('p', 'kp-block-label kp-mt', KP.scenes.kpNotesLabel || 'KP 实战备忘'));
        sCard.appendChild(el('div', 'kp-kp-notes', sc.kpNotes));
      }

      var checks = asList(sc.npcChecks);
      if (checks.length) {
        sCard.appendChild(el('p', 'kp-block-label kp-mt', KP.scenes.npcChecksLabel || '检定与 NPC 提示'));
        var ul = el('ul', 'kp-npc-hints');
        each(checks, function (line) { ul.appendChild(el('li', null, line)); });
        sCard.appendChild(ul);
      }

      var clauses = asList(sc.clauses);
      if (clauses.length) {
        var clRow = el('div', 'kp-clause-inline');
        clRow.appendChild(el('span', 'kp-block-label', KP.scenes.clausesLabel || '手册条款'));
        each(clauses, function (cl) {
          var cb = el('button', 'btn-line kp-clause-btn', cl);
          cb.type = 'button';
          cb.title = txt(KP.scenes.clauseJumpHint);
          cb.addEventListener('click', function () { if (S.openHandbook) S.openHandbook(cl); });
          clRow.appendChild(cb);
        });
        sCard.appendChild(clRow);
      }

      col.appendChild(sCard);
      return;
    }

    /* ---- Tab 2: 线索投放 ---- */
    if (state.kpTab === 'handouts') {
      var handouts = asList(mod.handouts);
      var hGrid = el('div', 'kp-ho-grid');
      each(handouts, function (ho) {
        var delivKey = mod.id + ':' + ho.id;
        var isDeliv = !!(state.kpDelivered && state.kpDelivered[delivKey]);
        var isCopied = state.kpCopiedId === ho.id;
        var hc = el('article', 'kp-ho-card' + (isDeliv ? ' is-delivered' : ''));
        var hTop = el('div', 'kp-ho-top');
        hTop.appendChild(el('span', 'tl-ho-id', ho.id));
        hTop.appendChild(el('strong', 'kp-ho-title', ho.title));
        if (ho.targetScene) hTop.appendChild(el('span', 'tl-badge', ho.targetScene));
        hTop.appendChild(el('span', 'tl-badge' + (isDeliv ? ' tl-badge--module' : ''), isDeliv ? KP.handouts.deliveredBadge : KP.handouts.pendingBadge));
        hc.appendChild(hTop);
        hc.appendChild(el('pre', 'kp-ho-body', ho.body));

        var hActs = el('div', 'kp-ho-actions');
        var cpText = isCopied ? (state.kpCopyStatus === 'ok' ? KP.handouts.copiedBtn : KP.handouts.copyFailBtn) : KP.handouts.copyBtn;
        var cpBtn = el('button', 'btn-line kp-copy-btn' + (isCopied && state.kpCopyStatus === 'ok' ? ' is-copied' : ''), cpText);
        cpBtn.type = 'button';
        cpBtn.addEventListener('click', function () {
          copyPlain('【线索卡 ' + txt(ho.id) + '｜' + txt(ho.title) + '】\n' + txt(ho.body), ho.id);
        });
        var dvBtn = el('button', 'btn-line', isDeliv ? KP.handouts.deliveredBtn : KP.handouts.markDeliveredBtn);
        dvBtn.type = 'button';
        dvBtn.addEventListener('click', function () {
          state.kpDelivered = state.kpDelivered || {};
          state.kpDelivered[delivKey] = !isDeliv;
          saveDelivered();
          renderKpConsole();
        });
        hActs.appendChild(cpBtn);
        hActs.appendChild(dvBtn);
        hc.appendChild(hActs);
        hGrid.appendChild(hc);
      });
      col.appendChild(hGrid);
      return;
    }

    /* ---- Tab 3: 简报、NPC 与结局 ---- */
    if (state.kpTab === 'brief') {
      var bGrid = el('div', 'kp-brief-grid');
      var cCard = el('article', 'kp-brief-card is-cover');
      cCard.appendChild(el('p', 'kp-block-label', KP.coverBriefLabel));
      cCard.appendChild(el('p', 'kp-brief-body', mod.coverBriefing));
      bGrid.appendChild(cCard);

      var tCard = el('article', 'kp-brief-card is-truth');
      tCard.appendChild(el('p', 'kp-block-label', KP.kpTruthLabel));
      tCard.appendChild(el('p', 'kp-brief-body', mod.kpTruth));
      bGrid.appendChild(tCard);
      col.appendChild(bGrid);

      var npcs = asList(mod.npcs);
      if (npcs.length) {
        col.appendChild(el('p', 'kp-block-label kp-mt', KP.npcSection.heading));
        var nGrid = el('div', 'kp-npc-list');
        each(npcs, function (npc) {
          var nc = el('article', 'kp-npc-card');
          nc.appendChild(el('h4', 'kp-npc-name', npc.name + (npc.role ? (' · ' + npc.role) : '')));
          if (npc.attitude) {
            var p1 = el('p', 'kp-npc-line');
            p1.appendChild(el('strong', null, KP.npcSection.attitudeLabel));
            p1.appendChild(document.createTextNode(txt(npc.attitude)));
            nc.appendChild(p1);
          }
          if (npc.counterTip) {
            var p2 = el('p', 'kp-npc-line');
            p2.appendChild(el('strong', null, KP.npcSection.counterLabel));
            p2.appendChild(document.createTextNode(txt(npc.counterTip)));
            nc.appendChild(p2);
          }
          nGrid.appendChild(nc);
        });
        col.appendChild(nGrid);
      }

      var endings = asList(mod.endings);
      if (endings.length) {
        col.appendChild(el('p', 'kp-block-label kp-mt', KP.endings.heading));
        var eGrid = el('div', 'kp-endings-stack');
        each(endings, function (end) {
          var matched = state.kpSilence >= (end.minSilence || 0) && state.kpSilence <= (end.maxSilence != null ? end.maxSilence : 100);
          var ec = el('article', 'kp-ending-card' + (matched ? ' is-matched' : ''));
          var eTop = el('div', 'kp-ending-top');
          eTop.appendChild(el('h4', 'kp-ending-title', end.title));
          if (matched) eTop.appendChild(el('span', 'tl-badge tl-badge--anchor', KP.endings.matchedBadge));
          ec.appendChild(eTop);
          ec.appendChild(el('p', 'kp-ending-cond', txt(KP.endings.conditionPrefix) + txt(end.condition)));
          ec.appendChild(el('p', 'kp-ending-body', end.summary));
          eGrid.appendChild(ec);
        });
        col.appendChild(eGrid);
      }
      return;
    }

    /* ---- Tab 4: 桌边梗库 ---- */
    if (S.renderBanterPanel) S.renderBanterPanel(col);
  }

  /* ======================================================================
     左列主视图：PL 玩家防剧透视图（无 KP 剧透）
     ====================================================================== */
  function renderPlLeft(col) {
    if (!state.kpPlTab) state.kpPlTab = 'plCard';
    var tabBar = el('div', 'kp-tabs');
    each([
      { id: 'plCard', label: TABS.plCard || 'PL 出勤卡' },
      { id: 'banter', label: TABS.banter || '桌边梗库' }
    ], function (tb) {
      var b = el('button', 'btn-line kp-tab-btn', tb.label);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.kpPlTab === tb.id));
      b.addEventListener('click', function () { state.kpPlTab = tb.id; renderKpConsole(); });
      tabBar.appendChild(b);
    });
    col.appendChild(tabBar);

    if (state.kpPlTab === 'banter') {
      if (S.renderBanterPanel) S.renderBanterPanel(col);
      return;
    }

    var pls = playableChars();
    var c = null;
    each(pls, function (p) { if (p.id === state.trpgCharId) c = p; });
    if (!c && pls.length) c = pls[0];
    if (!c) return;

    var card = el('article', 'kp-scene-card');
    card.appendChild(el('h3', 'kp-scene-title', displayName(c) + '（' + c.name + ' · ' + c.id + '）'));
    if (c.coverIdentity) {
      card.appendChild(el('p', 'kp-block-label kp-mt', '对外马甲'));
      card.appendChild(el('p', 'kp-brief-body', txt(c.coverIdentity.deptFake) + ' · ' + txt(c.coverIdentity.titleFake) + ' — ' + txt(c.coverIdentity.cardLine)));
    }
    if (c.trpg) {
      card.appendChild(el('p', 'kp-block-label kp-mt', '固有被动'));
      card.appendChild(el('p', 'kp-brief-body', c.trpg.passive));
      card.appendChild(el('p', 'kp-block-label kp-mt', '减值与雷区'));
      card.appendChild(el('p', 'kp-brief-body', c.trpg.flaw));
    }
    if (c.speech && c.speech.catchphrases && c.speech.catchphrases.length) {
      card.appendChild(el('p', 'kp-block-label kp-mt', '常用口癖'));
      var chips = el('div', 'chips');
      each(c.speech.catchphrases, function (p) { chips.appendChild(el('span', 'chip', p)); });
      card.appendChild(chips);
    }
    col.appendChild(card);
  }

  /* ======================================================================
     渲染主入口（#kpConsole）
     ====================================================================== */
  function renderKpConsole() {
    var sec = $('kpConsole');
    if (!sec) return;
    clear(sec);

    var kpMode = state.clearance >= 2 || !!state.kpOpen;
    var mods = listModules();
    var mod = currentModule();
    if (!state._kpInitialized && mod) {
      state._kpInitialized = true;
      var init = mod.initialCounters || {};
      state.kpSilence = typeof init.silence === 'number' ? init.silence : 100;
      state.kpCaidao = typeof init.caidao === 'number' ? init.caidao : 0;
    }

    // 顶部精简标题与操作条
    var head = el('div', 'kp-head');
    var hm = el('div', 'kp-head-main');
    hm.appendChild(el('p', 'kicker', KP.kicker));
    hm.appendChild(el('h2', 'panel-title', kpMode ? (KP.titleKp || '跑团主持台') : (KP.titlePl || '跑团出勤台')));
    hm.appendChild(el('p', 'panel-sub', kpMode ? KP.subtitleKp : KP.subtitlePl));
    head.appendChild(hm);

    var hActs = el('div', 'kp-head-actions');
    if (kpMode && mods.length && mod) {
      var sel = document.createElement('select');
      sel.id = 'kpModuleSelect';
      sel.className = 'kp-select';
      sel.setAttribute('aria-label', KP.moduleSelectorLabel || '选择模组');
      each(mods, function (m) {
        var opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = m.id + '｜' + m.title + '（' + (m.tierActual || m.tierShown) + '级）';
        if (m.id === mod.id) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', function () {
        state.kpModuleId = sel.value;
        resetModuleState(currentModule());
        renderKpConsole();
      });
      hActs.appendChild(sel);

      var rstBtn = el('button', 'btn-line kp-toggle-btn', KP.resetModuleBtn || '重置本场');
      rstBtn.type = 'button';
      rstBtn.addEventListener('click', function () { resetModuleState(mod); renderKpConsole(); });
      hActs.appendChild(rstBtn);
    }

    if (state.clearance === 1) {
      var togBtn = el('button', 'btn-line kp-toggle-btn' + (kpMode ? '' : ' is-accent'),
        kpMode ? (KP.closeSwitchLabel || '切回 PL 视图') : (KP.openSwitchLabel || '开启 KP 视图'));
      togBtn.type = 'button';
      togBtn.addEventListener('click', function () {
        state.kpOpen = !kpMode;
        if (SK.kpOpen) store.set(SK.kpOpen, state.kpOpen ? '1' : '0');
        renderKpConsole();
      });
      hActs.appendChild(togBtn);
    }

    var backBtn = el('button', 'btn-quiet kp-toggle-btn', KP.backArchiveLabel || '返回档案');
    backBtn.type = 'button';
    backBtn.addEventListener('click', function () {
      if (S.setAppMode) S.setAppMode('archive');
    });
    hActs.appendChild(backBtn);

    head.appendChild(hActs);
    sec.appendChild(head);

    if (kpMode && mod) {
      renderCounterStrip(sec);
    }

    // 主体 2 列：左侧内容（场景/线索/简报/梗库） + 右侧常驻 4-PL 检定骰盘
    var board = el('div', 'kp-board');
    var leftCol = el('div', 'kp-board-main');
    if (kpMode) {
      if (!mods.length || !mod) leftCol.appendChild(el('p', 'tl-empty', KP.moduleEmpty));
      else renderKpLeft(leftCol, mod);
    } else {
      renderPlLeft(leftCol);
    }
    board.appendChild(leftCol);

    var diceTier = (kpMode && mod && mod.metricTier) ? mod.metricTier : (state.clearance >= 2 ? 'v3' : 'v1');
    if (S.renderDiceRoller) S.renderDiceRoller(board, diceTier);

    sec.appendChild(board);
  }

  S.renderKpConsole = renderKpConsole;
})(window.SY04);

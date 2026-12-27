(function (S) {
  'use strict';

  var $ = S.$;
  var txt = S.txt;
  var asList = S.asList;
  var el = S.el;
  var clear = S.clear;
  var each = S.each;
  var keys = S.keys;
  var store = S.store;
  var state = S.state;

  var SK_PREFIX = 'sy04.larp.';
  var SK_MODE = SK_PREFIX + 'mode';
  var SK_SCRIPT = SK_PREFIX + 'scriptId';

  function getScripts() {
    var map = window.LARP_SCRIPTS || {};
    var ids = keys(map).sort();
    var list = [];
    each(ids, function (id) {
      if (map[id] && map[id].id) list.push(map[id]);
    });
    return list;
  }

  function currentScript() {
    var list = getScripts();
    if (!list.length) return null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.larpScriptId) return list[i];
    }
    state.larpScriptId = list[0].id;
    return list[0];
  }

  function storageKeyFor(scriptId, suffix) {
    return SK_PREFIX + txt(scriptId) + '.' + suffix;
  }

  function loadJson(key, fallback) {
    try {
      var raw = store.get(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, obj) {
    try {
      store.set(key, JSON.stringify(obj));
    } catch (e) { /* file:// 静默 */ }
  }

  function defaultSessionData(script) {
    var clueMap = {};
    each(asList(script && script.clues), function (c) {
      clueMap[c.id] = { mode: 'hidden', target: '' };
    });
    return {
      dmActs: { '1': true, '2': false, '3': false },
      clues: clueMap,
      codeActs: {},
      codeClues: {},
      choices: {
        'SY04-01': 'keep',
        'SY04-02': 'keep',
        'SY04-03': 'keep',
        'SY04-04': 'keep'
      }
    };
  }

  function getSession(script) {
    if (!script) return defaultSessionData(null);
    if (!state._larpCache) state._larpCache = {};
    if (!state._larpCache[script.id]) {
      var saved = loadJson(storageKeyFor(script.id, 'session'), null);
      var def = defaultSessionData(script);
      if (saved) {
        if (saved.dmActs) def.dmActs = saved.dmActs;
        if (saved.clues) {
          for (var cid in saved.clues) {
            if (Object.prototype.hasOwnProperty.call(saved.clues, cid)) {
              def.clues[cid] = saved.clues[cid];
            }
          }
        }
        if (saved.codeActs) def.codeActs = saved.codeActs;
        if (saved.codeClues) def.codeClues = saved.codeClues;
        if (saved.choices) def.choices = saved.choices;
      }
      state._larpCache[script.id] = def;
    }
    return state._larpCache[script.id];
  }

  function persistSession(script) {
    if (!script) return;
    saveJson(storageKeyFor(script.id, 'session'), getSession(script));
  }

  function resetSession(script) {
    if (!script) return;
    var fresh = defaultSessionData(script);
    if (!state._larpCache) state._larpCache = {};
    state._larpCache[script.id] = fresh;
    persistSession(script);
    state.larpFeedback = { tone: 'ok', text: '已重置本场分幕解锁、线索投放与暗码进度。' };
    renderLarpStage();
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

  function copyText(text, keyTag) {
    function done(ok) {
      state.larpCopiedTag = keyTag;
      state.larpCopyOk = ok;
      renderLarpStage();
      window.setTimeout(function () {
        if (state.larpCopiedTag === keyTag) {
          state.larpCopiedTag = '';
          renderLarpStage();
        }
      }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        done(true);
      }, function () {
        done(fallbackCopy(text));
      });
    } else {
      done(fallbackCopy(text));
    }
  }

  function downloadPlainText(filename, content) {
    try {
      var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      return true;
    } catch (e) {
      return false;
    }
  }

  function plLabel(pl) {
    return pl && pl.name ? (txt(pl.alias) + '（' + txt(pl.name) + '）') : txt(pl ? pl.alias : '');
  }

  function findPlayer(script, seatId) {
    var pls = asList(script && script.seats && script.seats.players);
    for (var i = 0; i < pls.length; i++) {
      if (pls[i].id === seatId) return pls[i];
    }
    return null;
  }

  function formatPlayerPlainText(script, pl) {
    var lines = [];
    lines.push('========================================');
    lines.push('【剧本杀个人本】' + txt(script.id) + '《' + txt(script.title) + '》');
    lines.push('席位：' + txt(pl.id) + '｜' + plLabel(pl));
    lines.push('职能定位：' + txt(pl.roleTitle));
    lines.push('对外马甲：' + txt(pl.coverRole));
    lines.push('席位进入口令：' + txt(pl.passcode));
    lines.push('========================================');
    lines.push('');
    lines.push('【个人秘密任务】');
    lines.push(txt(pl.secretTask));
    lines.push('');
    if (pl.funnySecret) {
      lines.push('【秘密一 · 不体面糗事】' + txt(pl.funnySecret.title));
      lines.push(txt(pl.funnySecret.detail));
      lines.push('');
    }
    if (pl.woundSecret) {
      lines.push('【秘密二 · 心底真伤口】' + txt(pl.woundSecret.title));
      lines.push(txt(pl.woundSecret.detail));
      lines.push('');
    }
    lines.push('【个人时间线】');
    each(asList(pl.timeline), function (t) {
      lines.push('- [' + txt(t.time) + '] ' + txt(t.event));
    });
    lines.push('');
    each(asList(pl.acts), function (a) {
      lines.push('----------------------------------------');
      lines.push(txt(a.title));
      if (a.objective) lines.push('本幕目标：' + txt(a.objective));
      lines.push('');
      lines.push(txt(a.body));
      if (a.tips) {
        lines.push('');
        lines.push('【扮演提示】' + txt(a.tips));
      }
      lines.push('');
    });
    return lines.join('\n');
  }

  function formatCluePlainText(clue, locName) {
    return '【线索卡 ' + txt(clue.id) + '｜暗码 ' + txt(clue.code) + '】' + txt(clue.title) +
      (locName ? '\n地点：' + locName : '') +
      '\n' + txt(clue.body);
  }

  function isActUnlocked(script, sess, actNum, seatId) {
    var k = String(actNum);
    if (sess.dmActs && sess.dmActs[k]) return true;
    var seatCodes = (sess.codeActs && sess.codeActs[seatId]) || {};
    return !!seatCodes[k];
  }

  function isClueVisibleToPlayer(sess, clue, seatId) {
    var cState = (sess.clues && sess.clues[clue.id]) || { mode: 'hidden', target: '' };
    if (cState.mode === 'public') return true;
    if (cState.mode === 'targeted' && cState.target === seatId) return true;
    var seatCodes = (sess.codeClues && sess.codeClues[seatId]) || {};
    return !!seatCodes[clue.id];
  }

  function tryUnlockByCode(script, sess, seatId, rawCode) {
    var code = txt(rawCode).replace(/^\s+|\s+$/g, '').toUpperCase();
    if (!code) {
      return { ok: false, msg: '请输入暗码后再解锁。' };
    }
    var acts = asList(script.actMeta);
    for (var i = 0; i < acts.length; i++) {
      if (txt(acts[i].unlockCode).toUpperCase() === code) {
        var actKey = String(acts[i].act);
        sess.codeActs[seatId] = sess.codeActs[seatId] || {};
        sess.codeActs[seatId][actKey] = true;
        persistSession(script);
        state.larpActiveAct = acts[i].act;
        return { ok: true, msg: '已通过暗码解锁「' + txt(acts[i].title) + '」。' };
      }
    }
    var clues = asList(script.clues);
    for (var j = 0; j < clues.length; j++) {
      var cl = clues[j];
      if (txt(cl.code).toUpperCase() === code || txt(cl.id).toUpperCase() === code) {
        if (cl.exclusiveTo && cl.exclusiveTo !== seatId) {
          return { ok: false, msg: '该暗码对应其他席位专属残档，当前席位无权解锁。' };
        }
        sess.codeClues[seatId] = sess.codeClues[seatId] || {};
        sess.codeClues[seatId][cl.id] = true;
        persistSession(script);
        return { ok: true, msg: '已解锁线索卡「' + txt(cl.title) + '」（' + txt(cl.code) + '）。' };
      }
    }
    return { ok: false, msg: '未识别的暗码「' + code + '」，请向 DM 核对。' };
  }

  /* ======================================================================
     模式切换（#app.is-larp-active 沉浸视图）
     ====================================================================== */
  function setLarpMode(on) {
    if (S.setAppMode) {
      S.setAppMode(on ? 'larp' : 'archive');
      return;
    }
    state.larpMode = !!on;
    var stage = $('larpStage');
    if (stage) stage.hidden = !state.larpMode;
    if (state.larpMode) renderLarpStage();
  }

  function exitSeat() {
    state.larpActiveSeat = '';
    state.larpPendingSeat = '';
    state.larpPinError = '';
    state.larpFeedback = null;
    state.larpShielded = false;
    renderLarpStage();
  }

  /* ======================================================================
     渲染：席位选择与 4 位防误点口令门禁
     ====================================================================== */
  function renderSeatGate(sec, script) {
    var wrap = el('div', 'larp-seat-wrap');
    wrap.appendChild(el('h3', 'sec-title', '选择本次入局席位（防剧透隔离门禁）'));
    wrap.appendChild(el('p', 'larp-seat-tip', '每位玩家仅可进入本人席位，需输入 4 位防误点口令；系统不会在 DOM 中渲染任何未解锁内容或其他玩家剧本。默认口令可在 DM 面板查看。'));

    var grid = el('div', 'larp-seat-grid');
    var dmInfo = (script.seats && script.seats.dm) || { id: 'dm', label: 'DM 主持总控', tag: 'DM // 主持与复盘', passcode: '0499' };

    function makeSeatCard(seatId, codeTag, nameText, roleText, isDm) {
      var isPending = state.larpPendingSeat === seatId;
      var card = el('button', 'larp-seat-card ' + (isDm ? 'is-dm' : 'is-pl') + (isPending ? ' is-pending' : ''));
      card.type = 'button';
      card.appendChild(el('span', 'larp-seat-code', codeTag));
      card.appendChild(el('strong', 'larp-seat-name', nameText));
      card.appendChild(el('p', 'larp-seat-role', roleText));
      card.appendChild(el('span', 'larp-seat-enter', isPending ? '请在下方输入 4 位口令' : '点击验证口令进入 ->'));
      card.addEventListener('click', function () {
        state.larpPendingSeat = seatId;
        state.larpPinError = '';
        renderLarpStage();
        var inp = $('larpPinInput');
        if (inp) inp.focus();
      });
      return card;
    }

    grid.appendChild(makeSeatCard('dm', dmInfo.tag || 'DM // HOST', dmInfo.label || 'DM 主持总控', dmInfo.hint || '分幕放行、线索投放、纯文本导出与复盘真相', true));
    each(asList(script.seats && script.seats.players), function (pl) {
      grid.appendChild(makeSeatCard(pl.id, pl.id + ' // PL', plLabel(pl), pl.roleTitle || pl.coverRole || '', false));
    });
    wrap.appendChild(grid);

    if (state.larpPendingSeat) {
      var targetLabel = '';
      var expectedPin = '';
      if (state.larpPendingSeat === 'dm') {
        targetLabel = dmInfo.label || 'DM 主持总控';
        expectedPin = txt(dmInfo.passcode);
      } else {
        var targetPl = findPlayer(script, state.larpPendingSeat);
        if (targetPl) {
          targetLabel = plLabel(targetPl);
          expectedPin = txt(targetPl.passcode);
        }
      }

      var box = el('div', 'larp-pin-box');
      box.appendChild(el('h4', 'larp-pin-title', '席位验证：' + targetLabel));
      box.appendChild(el('p', 'larp-pin-sub', '请输入 4 位防误点口令后进入该视角（切回大厅请使用「退回席位选择页」清除画面）。'));

      var form = el('form', 'larp-pin-form');
      var pinIn = document.createElement('input');
      pinIn.id = 'larpPinInput';
      pinIn.type = 'password';
      pinIn.maxLength = 4;
      pinIn.setAttribute('inputmode', 'numeric');
      pinIn.setAttribute('autocomplete', 'off');
      pinIn.placeholder = '••••';
      pinIn.className = 'larp-pin-input';
      form.appendChild(pinIn);

      var okBtn = el('button', 'btn-line', '解锁进入');
      okBtn.type = 'submit';
      form.appendChild(okBtn);

      var cancelBtn = el('button', 'btn-quiet', '取消');
      cancelBtn.type = 'button';
      cancelBtn.addEventListener('click', function () {
        state.larpPendingSeat = '';
        state.larpPinError = '';
        renderLarpStage();
      });
      form.appendChild(cancelBtn);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var entered = txt(pinIn.value).replace(/\s+/g, '');
        if (entered === expectedPin) {
          state.larpActiveSeat = state.larpPendingSeat;
          state.larpPendingSeat = '';
          state.larpPinError = '';
          state.larpActiveAct = 1;
          state.larpFeedback = null;
          state.larpShielded = false;
          renderLarpStage();
        } else {
          state.larpPinError = '口令不匹配，请向 DM 确认当前席位 4 位口令。';
          renderLarpStage();
          var again = $('larpPinInput');
          if (again) again.focus();
        }
      });

      box.appendChild(form);
      if (state.larpPinError) {
        box.appendChild(el('p', 'larp-error', state.larpPinError));
      }
      wrap.appendChild(box);
    }

    sec.appendChild(wrap);
  }

  /* ======================================================================
     渲染：玩家专属隔离视角（严格不渲染 DM 真相或其他玩家信息）
     ====================================================================== */
  function renderPlayerView(sec, script, sess, pl) {
    var sBar = el('div', 'larp-session-bar');
    var sId = el('div', 'larp-session-id');
    sId.appendChild(el('span', 'tl-badge tl-badge--module', pl.id));
    sId.appendChild(el('strong', 'larp-session-name', '当前席位：' + plLabel(pl)));
    sId.appendChild(el('span', 'tl-badge', pl.coverRole || pl.roleTitle));
    sBar.appendChild(sId);

    var sActs = el('div', 'larp-session-actions');
    var shieldBtn = el('button', 'btn-line', state.larpShielded ? '恢复显示剧本' : '防瞥屏遮罩');
    shieldBtn.type = 'button';
    shieldBtn.addEventListener('click', function () {
      state.larpShielded = !state.larpShielded;
      renderLarpStage();
    });
    sActs.appendChild(shieldBtn);

    var backSeatBtn = el('button', 'btn-line', '退回席位选择页');
    backSeatBtn.type = 'button';
    backSeatBtn.addEventListener('click', exitSeat);
    sActs.appendChild(backSeatBtn);
    sBar.appendChild(sActs);
    sec.appendChild(sBar);

    if (state.larpShielded) {
      var shieldBox = el('div', 'larp-locked-box');
      shieldBox.style.marginTop = '16px';
      shieldBox.appendChild(el('p', 'larp-locked-title', '当前画面已开启防瞥屏遮罩'));
      shieldBox.appendChild(el('p', 'larp-locked-desc', '剧本、秘密与线索已暂时收起。确认周边无人看屏后点击上方「恢复显示剧本」，或直接「退回席位选择页」。'));
      sec.appendChild(shieldBox);
      return;
    }

    // 轻量暗码解锁栏（支持异机各看各手机）
    var codeBar = el('div', 'larp-code-bar');
    var cInfo = el('div', 'larp-code-info');
    cInfo.appendChild(el('p', 'larp-code-title', 'OFFLINE CODE UNLOCK // 离线搜证与分幕暗码'));
    cInfo.appendChild(el('p', 'larp-code-desc', '输入 DM 在群聊/私聊中公布的幕次暗码（如 R04-A2）或线索暗码（如 K01），即可在本机解锁对应内容。'));
    codeBar.appendChild(cInfo);

    var cForm = el('form', 'larp-code-form');
    var cInput = document.createElement('input');
    cInput.id = 'larpCodeInput';
    cInput.type = 'text';
    cInput.className = 'larp-code-input';
    cInput.placeholder = '如 R04-A2 / K01';
    cInput.setAttribute('autocomplete', 'off');
    cForm.appendChild(cInput);

    var cBtn = el('button', 'btn-line', '输入暗码解锁');
    cBtn.type = 'submit';
    cForm.appendChild(cBtn);

    cForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = tryUnlockByCode(script, sess, pl.id, cInput.value);
      state.larpFeedback = { tone: res.ok ? 'ok' : 'err', text: res.msg };
      renderLarpStage();
    });
    codeBar.appendChild(cForm);
    sec.appendChild(codeBar);

    if (state.larpFeedback && state.larpFeedback.text) {
      sec.appendChild(el('p', state.larpFeedback.tone === 'ok' ? 'larp-ok-msg' : 'larp-error', state.larpFeedback.text));
    }

    // 分幕标签栏
    var actMetaList = asList(script.actMeta);
    if (!state.larpActiveAct) state.larpActiveAct = 1;
    var actTabs = el('div', 'larp-act-tabs');
    actTabs.setAttribute('role', 'group');
    each(actMetaList, function (am) {
      var unlocked = isActUnlocked(script, sess, am.act, pl.id);
      var btn = el('button', 'btn-line larp-act-tab' + (unlocked ? '' : ' is-locked'),
        (unlocked ? '' : '[未解锁] ') + 'Act ' + am.act);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(state.larpActiveAct === am.act));
      btn.addEventListener('click', function () {
        state.larpActiveAct = am.act;
        renderLarpStage();
      });
      actTabs.appendChild(btn);
    });
    sec.appendChild(actTabs);

    // 主体双列：左侧个人分幕剧本 + 右侧任务/秘密/时间线/私密笔记
    var grid = el('div', 'larp-pl-grid');

    // 左侧：仅当该幕已解锁时，才在 DOM 中渲染剧本正文
    var leftCard = el('article', 'larp-script-card');
    var activeActUnlocked = isActUnlocked(script, sess, state.larpActiveAct, pl.id);
    var actScript = null;
    each(asList(pl.acts), function (pa) {
      if (pa.act === state.larpActiveAct) actScript = pa;
    });

    if (!activeActUnlocked || !actScript) {
      var lockBox = el('div', 'larp-locked-box');
      lockBox.appendChild(el('p', 'larp-locked-title', 'Act ' + state.larpActiveAct + ' 个人剧本尚未解锁'));
      lockBox.appendChild(el('p', 'larp-locked-desc', '为防止提前剧透，当前页面未加载本幕文本。请等待 DM 统一开启，或在上方输入本幕暗码。'));
      leftCard.appendChild(lockBox);
    } else {
      leftCard.appendChild(el('h3', 'larp-script-title', actScript.title));
      if (actScript.objective) {
        leftCard.appendChild(el('p', 'larp-script-obj', '本幕目标：' + actScript.objective));
      }
      leftCard.appendChild(el('div', 'larp-script-body', actScript.body));
      if (actScript.tips) {
        leftCard.appendChild(el('p', 'larp-script-tips', '扮演与发言提示：' + actScript.tips));
      }
    }
    grid.appendChild(leftCard);

    // 右侧：个人秘密任务 / 双秘密 / 时间线 / 私密笔记
    var rightStack = el('div', 'larp-side-stack');

    // 1. 秘密任务与双秘密（Act 1 解锁后展示，且仅限本人）
    var secCard = el('section', 'larp-side-card');
    var secHead = el('div', 'larp-block-head');
    secHead.appendChild(el('h3', null, '个人任务与双秘密'));
    secHead.appendChild(el('span', 'tl-badge', '仅本席位可见'));
    secCard.appendChild(secHead);

    if (!isActUnlocked(script, sess, 1, pl.id)) {
      secCard.appendChild(el('p', 'larp-locked-desc', '解锁 Act 1 后自动显现你的个人秘密任务与两项私密底牌。'));
    } else {
      var taskItem = el('div', 'larp-secret-item');
      taskItem.appendChild(el('span', 'larp-secret-kicker', 'SECRET TASK // 个人秘密任务'));
      taskItem.appendChild(el('p', 'larp-secret-text', pl.secretTask));
      secCard.appendChild(taskItem);

      if (pl.funnySecret) {
        var fItem = el('div', 'larp-secret-item');
        fItem.appendChild(el('span', 'larp-secret-kicker', 'EMBARRASSING // 不体面糗事秘密'));
        fItem.appendChild(el('h4', 'larp-secret-title', pl.funnySecret.title));
        fItem.appendChild(el('p', 'larp-secret-text', pl.funnySecret.detail));
        secCard.appendChild(fItem);
      }

      if (pl.woundSecret) {
        var wItem = el('div', 'larp-secret-item is-wound');
        wItem.appendChild(el('span', 'larp-secret-kicker', 'CORE WOUND // 走心真伤口秘密'));
        wItem.appendChild(el('h4', 'larp-secret-title', pl.woundSecret.title));
        wItem.appendChild(el('p', 'larp-secret-text', pl.woundSecret.detail));
        secCard.appendChild(wItem);
      }
    }
    rightStack.appendChild(secCard);

    // 2. 个人专属时间线
    var tlCard = el('section', 'larp-side-card');
    var tlHead = el('div', 'larp-block-head');
    tlHead.appendChild(el('h3', null, '个人专属时间线'));
    tlCard.appendChild(tlHead);
    if (!isActUnlocked(script, sess, 1, pl.id)) {
      tlCard.appendChild(el('p', 'larp-locked-desc', '解锁 Act 1 后显示你的行动时间线。'));
    } else {
      var tlList = el('div', 'larp-timeline-list');
      each(asList(pl.timeline), function (row) {
        var r = el('div', 'larp-tl-row');
        r.appendChild(el('span', 'larp-tl-time', row.time));
        r.appendChild(document.createTextNode(txt(row.event)));
        tlList.appendChild(r);
      });
      tlCard.appendChild(tlList);
    }
    rightStack.appendChild(tlCard);

    // 3. 个人私密笔记（存 sessionStorage）
    var noteKey = storageKeyFor(script.id, 'note.' + pl.id);
    var noteCard = el('section', 'larp-side-card');
    var nHead = el('div', 'larp-block-head');
    nHead.appendChild(el('h3', null, '个人私密笔记'));
    nHead.appendChild(el('span', 'tl-badge', 'sessionStorage'));
    noteCard.appendChild(nHead);

    var ta = document.createElement('textarea');
    ta.className = 'larp-notes-area';
    ta.placeholder = '记录你的推理草稿、怀疑对象或待核对单据编号（仅存当前浏览器会话，不会同步给他人）...';
    ta.value = store.get(noteKey) || '';
    var nStatus = el('p', 'larp-notes-status', ta.value ? '已读取本机暂存笔记' : '输入即自动保存至 sessionStorage');
    ta.addEventListener('input', function () {
      store.set(noteKey, ta.value);
      nStatus.textContent = '已自动保存（' + ta.value.length + ' 字）';
    });
    noteCard.appendChild(ta);
    noteCard.appendChild(nStatus);
    rightStack.appendChild(noteCard);

    grid.appendChild(rightStack);
    sec.appendChild(grid);

    // 已解锁线索区（严格只渲染公开或定向给本席位或本机暗码解锁的线索）
    var clueHead = el('div', 'larp-sec-head');
    clueHead.appendChild(el('h3', 'sec-title', '已收到的公开与定向线索卡'));
    sec.appendChild(clueHead);

    var locs = asList(script.locations);
    var allClues = asList(script.clues);
    var unlockedCount = 0;

    each(locs, function (loc) {
      var locClues = [];
      each(allClues, function (cl) {
        if (cl.locationId === loc.id && isClueVisibleToPlayer(sess, cl, pl.id)) {
          locClues.push(cl);
          unlockedCount += 1;
        }
      });
      if (!locClues.length) return;

      var group = el('div', 'larp-loc-group');
      var lBar = el('div', 'larp-loc-bar');
      lBar.appendChild(el('strong', 'larp-loc-name', loc.name));
      lBar.appendChild(el('span', 'larp-loc-desc', '已解锁 ' + locClues.length + ' 张'));
      group.appendChild(lBar);

      var cGrid = el('div', 'larp-clue-grid');
      each(locClues, function (cl) {
        var cState = (sess.clues && sess.clues[cl.id]) || {};
        var isTargeted = cState.mode === 'targeted' && cState.target === pl.id;
        var card = el('article', 'larp-clue-card ' + (isTargeted ? 'is-targeted' : 'is-public'));
        var cTop = el('div', 'larp-clue-top');
        cTop.appendChild(el('span', 'tl-ho-id', cl.code));
        cTop.appendChild(el('strong', 'larp-clue-title', cl.title));
        cTop.appendChild(el('span', 'tl-badge' + (isTargeted ? ' tl-badge--anchor' : ' tl-badge--module'),
          isTargeted ? '定向私发' : '已解锁'));
        card.appendChild(cTop);
        card.appendChild(el('pre', 'larp-clue-body', cl.body));
        cGrid.appendChild(card);
      });
      group.appendChild(cGrid);
      sec.appendChild(group);
    });

    if (!unlockedCount) {
      sec.appendChild(el('p', 'larp-locked-desc', '暂未收到任何已搜出线索。DM 投放线索后，或你在上方输入线索暗码后，将在此处按地点展开。'));
    }
  }

  /* ======================================================================
     渲染：DM 主持总控台
     ====================================================================== */
  function renderDmView(sec, script, sess) {
    var dmInfo = (script.seats && script.seats.dm) || { label: 'DM 主持总控', passcode: '0499' };
    var pls = asList(script.seats && script.seats.players);

    var sBar = el('div', 'larp-session-bar');
    var sId = el('div', 'larp-session-id');
    sId.appendChild(el('span', 'tl-badge tl-badge--anchor', 'DM // HOST'));
    sId.appendChild(el('strong', 'larp-session-name', dmInfo.label || 'DM 主持总控'));
    sBar.appendChild(sId);

    var sActs = el('div', 'larp-session-actions');
    var rstBtn = el('button', 'btn-line', '重置本场解锁与投放');
    rstBtn.type = 'button';
    rstBtn.addEventListener('click', function () {
      resetSession(script);
    });
    sActs.appendChild(rstBtn);

    var backSeatBtn = el('button', 'btn-line', '退回席位选择页（防剧透清屏）');
    backSeatBtn.type = 'button';
    backSeatBtn.addEventListener('click', exitSeat);
    sActs.appendChild(backSeatBtn);
    sBar.appendChild(sActs);
    sec.appendChild(sBar);

    if (state.larpFeedback && state.larpFeedback.text) {
      sec.appendChild(el('p', state.larpFeedback.tone === 'ok' ? 'larp-ok-msg' : 'larp-error', state.larpFeedback.text));
    }

    // DM 分页签
    if (!state.larpDmTab) state.larpDmTab = 'flow';
    var dmTabs = el('div', 'larp-dm-tabs');
    dmTabs.setAttribute('role', 'group');
    var tabDefs = [
      { id: 'flow', label: '分幕控场与纯文本导出' },
      { id: 'clues', label: '线索投放板与暗码' },
      { id: 'truth', label: '复盘真相面板（仅 DM）' }
    ];
    each(tabDefs, function (td) {
      var tb = el('button', 'btn-line larp-dm-tab', td.label);
      tb.type = 'button';
      tb.setAttribute('aria-pressed', String(state.larpDmTab === td.id));
      tb.addEventListener('click', function () {
        state.larpDmTab = td.id;
        renderLarpStage();
      });
      dmTabs.appendChild(tb);
    });
    sec.appendChild(dmTabs);

    /* ---------- Tab 1: 分幕控场、口令表与纯文本导出 ---------- */
    if (state.larpDmTab === 'flow') {
      var pHead = el('div', 'larp-sec-head');
      pHead.appendChild(el('h3', 'sec-title', '席位 4 位防误点口令速查'));
      sec.appendChild(pHead);

      var pStrip = el('div', 'larp-passcode-strip');
      var dmPass = el('div', 'larp-pass-item');
      dmPass.appendChild(el('p', 'larp-pass-label', 'DM 主持总控'));
      dmPass.appendChild(el('p', 'larp-pass-val', dmInfo.passcode));
      pStrip.appendChild(dmPass);
      each(pls, function (pl) {
        var pi = el('div', 'larp-pass-item');
        pi.appendChild(el('p', 'larp-pass-label', pl.id + ' · ' + pl.alias));
        pi.appendChild(el('p', 'larp-pass-val', pl.passcode));
        pStrip.appendChild(pi);
      });
      sec.appendChild(pStrip);

      // 分幕开关与主持读稿
      var aHead = el('div', 'larp-sec-head');
      aHead.appendChild(el('h3', 'sec-title', '分幕进程开关与主持读稿'));
      sec.appendChild(aHead);

      var aGrid = el('div', 'larp-act-ctrl-grid');
      each(asList(script.actMeta), function (am) {
        var k = String(am.act);
        var isOpen = !!(sess.dmActs && sess.dmActs[k]);
        var card = el('article', 'larp-act-ctrl-card' + (isOpen ? ' is-open' : ''));
        var top = el('div', 'larp-act-ctrl-top');
        top.appendChild(el('strong', 'larp-clue-title', am.title));
        top.appendChild(el('span', 'tl-badge' + (isOpen ? ' tl-badge--anchor' : ''), isOpen ? '全员已解锁' : '未解锁'));
        card.appendChild(top);

        var subMeta = el('div', 'larp-meta-badges');
        if (am.duration) subMeta.appendChild(el('span', 'tl-badge', '建议时长：' + am.duration));
        if (am.unlockCode) subMeta.appendChild(el('span', 'tl-badge tl-badge--module', '暗码：' + am.unlockCode));
        card.appendChild(subMeta);

        if (am.readAloud) {
          card.appendChild(el('div', 'kp-read-aloud', am.readAloud));
        }
        if (am.dmTips) {
          card.appendChild(el('div', 'kp-kp-notes', '主持卡点：' + am.dmTips));
        }

        var acts = el('div', 'larp-act-ctrl-acts');
        var toggleBtn = el('button', 'btn-line', isOpen ? '锁回 Act ' + am.act : '一键解锁全员 Act ' + am.act);
        toggleBtn.type = 'button';
        toggleBtn.addEventListener('click', function () {
          sess.dmActs[k] = !isOpen;
          persistSession(script);
          renderLarpStage();
        });
        acts.appendChild(toggleBtn);

        if (am.readAloud) {
          var cpTag = 'act-' + k;
          var cpBtn = el('button', 'btn-line', state.larpCopiedTag === cpTag ? (state.larpCopyOk ? '已复制读稿' : '复制失败') : '复制主持读稿');
          cpBtn.type = 'button';
          cpBtn.addEventListener('click', function () {
            copyText('【' + am.title + ' · 主持读稿】\n' + am.readAloud + '\n（本幕解锁暗码：' + am.unlockCode + '）', cpTag);
          });
          acts.appendChild(cpBtn);
        }
        card.appendChild(acts);
        aGrid.appendChild(card);
      });
      sec.appendChild(aGrid);

      // 一键导出纯文本个人本
      var eHead = el('div', 'larp-sec-head');
      eHead.appendChild(el('h3', 'sec-title', '一键导出玩家纯文本个人本（微信私发 / 存档）'));
      sec.appendChild(eHead);

      var expBar = el('div', 'larp-export-bar');
      expBar.appendChild(el('p', 'larp-loc-desc', '点击可直接复制对应角色的完整 3 幕个人本纯文本（含时间线、双秘密与秘密任务），或导出 .txt 文件。'));
      var expBtns = el('div', 'larp-export-btns');
      each(pls, function (pl) {
        var cpKey = 'pl-copy-' + pl.id;
        var bCopy = el('button', 'btn-line', state.larpCopiedTag === cpKey ? (state.larpCopyOk ? '已复制：' + pl.alias : '复制失败') : '复制 ' + pl.alias + ' 全本');
        bCopy.type = 'button';
        bCopy.addEventListener('click', function () {
          copyText(formatPlayerPlainText(script, pl), cpKey);
        });
        expBtns.appendChild(bCopy);

        var bDl = el('button', 'btn-line', '下载 ' + pl.alias + '.txt');
        bDl.type = 'button';
        bDl.addEventListener('click', function () {
          var ok = downloadPlainText(script.id + '_' + pl.alias + '_个人本.txt', formatPlayerPlainText(script, pl));
          state.larpFeedback = { tone: ok ? 'ok' : 'err', text: ok ? '已触发下载：' + pl.alias + ' 纯文本个人本。' : '当前环境不支持 Blob 下载，请使用「复制全本」。' };
          renderLarpStage();
        });
        expBtns.appendChild(bDl);
      });
      expBar.appendChild(expBtns);
      sec.appendChild(expBar);
      return;
    }

    /* ---------- Tab 2: 线索投放板（按地点分组） ---------- */
    if (state.larpDmTab === 'clues') {
      var cHead = el('div', 'larp-sec-head');
      cHead.appendChild(el('h3', 'sec-title', '线索投放板（按地点分组 · 支持公投 / 定向私发 / 短暗码）'));
      sec.appendChild(cHead);

      var locs = asList(script.locations);
      var allClues = asList(script.clues);

      each(locs, function (loc) {
        var locClues = [];
        each(allClues, function (cl) { if (cl.locationId === loc.id) locClues.push(cl); });

        var group = el('div', 'larp-loc-group');
        var lBar = el('div', 'larp-loc-bar');
        var lInfo = el('div');
        lInfo.appendChild(el('strong', 'larp-loc-name', loc.name));
        if (loc.desc) lInfo.appendChild(el('p', 'larp-loc-desc', loc.desc));
        lBar.appendChild(lInfo);

        var lActs = el('div', 'larp-clue-actions');
        var pubAllBtn = el('button', 'btn-line', '本区全部公开');
        pubAllBtn.type = 'button';
        pubAllBtn.addEventListener('click', function () {
          each(locClues, function (cl) { sess.clues[cl.id] = { mode: 'public', target: '' }; });
          persistSession(script);
          renderLarpStage();
        });
        var hideAllBtn = el('button', 'btn-quiet', '本区全部收回');
        hideAllBtn.type = 'button';
        hideAllBtn.addEventListener('click', function () {
          each(locClues, function (cl) { sess.clues[cl.id] = { mode: 'hidden', target: '' }; });
          persistSession(script);
          renderLarpStage();
        });
        lActs.appendChild(pubAllBtn);
        lActs.appendChild(hideAllBtn);
        lBar.appendChild(lActs);
        group.appendChild(lBar);

        var cGrid = el('div', 'larp-clue-grid');
        each(locClues, function (cl) {
          var cs = (sess.clues && sess.clues[cl.id]) || { mode: 'hidden', target: '' };
          var modeCls = cs.mode === 'public' ? 'is-public' : (cs.mode === 'targeted' ? 'is-targeted' : 'is-hidden-clue');
          var card = el('article', 'larp-clue-card ' + modeCls);

          var cTop = el('div', 'larp-clue-top');
          cTop.appendChild(el('span', 'tl-ho-id', cl.id));
          cTop.appendChild(el('span', 'tl-badge tl-badge--module', '暗码 ' + cl.code));
          cTop.appendChild(el('strong', 'larp-clue-title', cl.title));
          if (cl.act) cTop.appendChild(el('span', 'tl-badge', 'Act ' + cl.act));
          card.appendChild(cTop);

          card.appendChild(el('pre', 'larp-clue-body', cl.body));

          var cActs = el('div', 'larp-clue-actions');
          var bHide = el('button', 'btn-line' + (cs.mode === 'hidden' ? ' is-active' : ''), '未搜出');
          bHide.type = 'button';
          bHide.addEventListener('click', function () {
            sess.clues[cl.id] = { mode: 'hidden', target: '' };
            persistSession(script);
            renderLarpStage();
          });

          var bPub = el('button', 'btn-line' + (cs.mode === 'public' ? ' is-active' : ''), '公开投放');
          bPub.type = 'button';
          bPub.addEventListener('click', function () {
            sess.clues[cl.id] = { mode: 'public', target: '' };
            persistSession(script);
            renderLarpStage();
          });

          var selPl = document.createElement('select');
          selPl.className = 'larp-clue-select';
          var defOpt = document.createElement('option');
          defOpt.value = '';
          defOpt.textContent = '定向私发给...';
          selPl.appendChild(defOpt);
          each(pls, function (pl) {
            var opt = document.createElement('option');
            opt.value = pl.id;
            opt.textContent = '私发：' + pl.alias;
            if (cs.mode === 'targeted' && cs.target === pl.id) opt.selected = true;
            selPl.appendChild(opt);
          });
          selPl.addEventListener('change', function () {
            if (!selPl.value) {
              sess.clues[cl.id] = { mode: 'hidden', target: '' };
            } else {
              sess.clues[cl.id] = { mode: 'targeted', target: selPl.value };
            }
            persistSession(script);
            renderLarpStage();
          });

          var cpTag = 'clue-' + cl.id;
          var bCopy = el('button', 'btn-line', state.larpCopiedTag === cpTag ? (state.larpCopyOk ? '已复制' : '失败') : '复制单条');
          bCopy.type = 'button';
          bCopy.addEventListener('click', function () {
            copyText(formatCluePlainText(cl, loc.name), cpTag);
          });

          cActs.appendChild(bHide);
          cActs.appendChild(bPub);
          cActs.appendChild(selPl);
          cActs.appendChild(bCopy);
          card.appendChild(cActs);
          cGrid.appendChild(card);
        });
        group.appendChild(cGrid);
        sec.appendChild(group);
      });
      return;
    }

    /* ---------- Tab 3: 复盘真相面板（仅 DM 可见） ---------- */
    var guide = script.dmGuide || {};
    var tHead = el('div', 'larp-sec-head');
    tHead.appendChild(el('h3', 'sec-title', '复盘真相面板（绝密 · 仅 DM 席位渲染）'));
    sec.appendChild(tHead);

    var tGrid = el('div', 'larp-truth-grid');

    if (guide.openingReadAloud) {
      var openCard = el('article', 'larp-truth-card is-accent');
      openCard.appendChild(el('h4', null, '开本导语与流程提要'));
      openCard.appendChild(el('div', 'larp-truth-text', guide.openingReadAloud));
      each(asList(guide.flowNotes), function (fn) {
        openCard.appendChild(el('div', 'kp-kp-notes', fn.phase + '：\n' + fn.steps));
      });
      tGrid.appendChild(openCard);
    }

    // 核心诡计与契约锁点
    var lockCard = el('article', 'larp-truth-card is-accent');
    lockCard.appendChild(el('h4', null, '核心诡计、证据链与契约锁点'));
    each(asList(guide.lockPoints), function (lp) {
      var item = el('div', 'larp-secret-item is-wound');
      item.appendChild(el('h4', 'larp-secret-title', lp.title));
      item.appendChild(el('p', 'larp-secret-text', lp.detail));
      lockCard.appendChild(item);
    });
    tGrid.appendChild(lockCard);

    // 完整时间线
    var tlCard = el('article', 'larp-truth-card');
    tlCard.appendChild(el('h4', null, '全案完整真相时间线'));
    var tlList = el('div', 'larp-timeline-list');
    each(asList(guide.fullTimeline), function (row) {
      var r = el('div', 'larp-tl-row');
      r.appendChild(el('span', 'larp-tl-time', row.time));
      r.appendChild(document.createTextNode(txt(row.event)));
      tlList.appendChild(r);
    });
    tlCard.appendChild(tlList);
    tGrid.appendChild(tlCard);

    // 每人糗事与秘密核对
    var chkCard = el('article', 'larp-truth-card');
    chkCard.appendChild(el('h4', null, '全员糗事、伤疤与订单认领核对表'));
    var chkGrid = el('div', 'larp-check-table');
    each(asList(guide.secretChecklist), function (sc) {
      var box = el('div', 'larp-secret-item');
      box.appendChild(el('span', 'larp-secret-kicker', sc.plId + ' · ' + sc.alias + '（订单代号：' + sc.aliasOrder + '）'));
      box.appendChild(el('p', 'larp-secret-text', '【糗事】' + sc.funny + '\n【伤口】' + sc.wound + '\n【抉择看点】' + sc.choiceHint));
      chkGrid.appendChild(box);
    });
    chkCard.appendChild(chkGrid);
    tGrid.appendChild(chkCard);

    // 终极抉择结算器与 3 种结局
    var endCard = el('article', 'larp-truth-card is-accent');
    endCard.appendChild(el('h4', null, '最终抉择结算器（Act 3 实时判读结局）'));
    endCard.appendChild(el('p', 'larp-loc-desc', '勾选 4 位玩家在柜台前的最终决定，系统将自动匹配对应结局高亮提示：'));

    var chRow = el('div', 'larp-choice-row');
    var forgetCount = 0;
    var stallCount = 0;
    each(pls, function (pl) {
      var val = (sess.choices && sess.choices[pl.id]) || 'keep';
      if (val === 'forget') forgetCount += 1;
      if (val === 'stall') stallCount += 1;
      var cc = el('div', 'larp-choice-card');
      var lab = el('label', null, pl.alias + ' 的抉择');
      lab.setAttribute('for', 'larpChoice_' + pl.id);
      var sel = document.createElement('select');
      sel.id = 'larpChoice_' + pl.id;
      var opts = [
        { v: 'keep', t: '认领残档 · 拒绝加十元拆条离开' },
        { v: 'forget', t: '支付加十元套餐 · 忘记为何想删' },
        { v: 'stall', t: '拒不认领 / 再次触犯第 43 条' }
      ];
      each(opts, function (o) {
        var op = document.createElement('option');
        op.value = o.v;
        op.textContent = o.t;
        if (val === o.v) op.selected = true;
        sel.appendChild(op);
      });
      sel.addEventListener('change', function () {
        sess.choices[pl.id] = sel.value;
        persistSession(script);
        renderLarpStage();
      });
      cc.appendChild(lab);
      cc.appendChild(sel);
      chRow.appendChild(cc);
    });
    endCard.appendChild(chRow);

    var matchedEndId = stallCount > 0 ? 'END-C' : (forgetCount > 0 ? 'END-B' : 'END-A');
    var eGrid = el('div', 'larp-endings-grid');
    each(asList(guide.endings), function (end) {
      var matched = end.id === matchedEndId;
      var ec = el('article', 'kp-ending-card' + (matched ? ' is-matched' : ''));
      var eTop = el('div', 'kp-ending-top');
      eTop.appendChild(el('h4', 'kp-ending-title', end.title));
      if (matched) eTop.appendChild(el('span', 'tl-badge tl-badge--anchor', '当前抉择匹配'));
      ec.appendChild(eTop);
      ec.appendChild(el('p', 'kp-ending-cond', '触发条件：' + txt(end.condition)));
      ec.appendChild(el('p', 'kp-ending-body', end.text));
      eGrid.appendChild(ec);
    });
    endCard.appendChild(eGrid);
    tGrid.appendChild(endCard);

    sec.appendChild(tGrid);
  }

  /* ======================================================================
     主渲染入口（#larpStage）
     ====================================================================== */
  function renderLarpStage() {
    var sec = $('larpStage');
    if (!sec) return;
    clear(sec);

    var scripts = getScripts();
    var script = currentScript();

    var head = el('div', 'larp-head');
    var hm = el('div', 'larp-head-main');
    hm.appendChild(el('p', 'kicker', 'LARP STAGE // 分幕防剧透剧本系统'));
    hm.appendChild(el('h2', 'panel-title', script ? script.id + '《' + script.title + '》' : '剧本杀工作台'));
    hm.appendChild(el('p', 'panel-sub', script ? script.subtitle : '未检测到剧本杀数据包（modules/larp_*.js）。'));
    head.appendChild(hm);

    var hActs = el('div', 'larp-head-actions');
    if (state.larpActiveSeat) {
      var quickExitSeat = el('button', 'btn-line', '退回席位选择页');
      quickExitSeat.type = 'button';
      quickExitSeat.addEventListener('click', exitSeat);
      hActs.appendChild(quickExitSeat);
    }
    var backArchiveBtn = el('button', 'btn-line', '返回档案总览');
    backArchiveBtn.type = 'button';
    backArchiveBtn.addEventListener('click', function () {
      setLarpMode(false);
    });
    hActs.appendChild(backArchiveBtn);
    head.appendChild(hActs);
    sec.appendChild(head);

    if (!script) {
      sec.appendChild(el('p', 'tl-empty', '未检测到 window.LARP_SCRIPTS 数据，请确认 modules/larp_R04.js 已正常引入。'));
      return;
    }

    var metaStrip = el('div', 'larp-meta-strip');
    var badges = el('div', 'larp-meta-badges');
    if (scripts.length > 1) {
      var sel = document.createElement('select');
      sel.className = 'larp-select';
      each(scripts, function (sc) {
        var op = document.createElement('option');
        op.value = sc.id;
        op.textContent = sc.id + '《' + sc.title + '》';
        if (sc.id === script.id) op.selected = true;
        sel.appendChild(op);
      });
      sel.addEventListener('change', function () {
        state.larpScriptId = sel.value;
        store.set(SK_SCRIPT, sel.value);
        exitSeat();
      });
      badges.appendChild(sel);
    }
    badges.appendChild(el('span', 'tl-badge tl-badge--module', '级档：' + txt(script.tier || 'R')));
    if (script.duration) badges.appendChild(el('span', 'tl-badge', script.duration));
    if (script.triggerClause) badges.appendChild(el('span', 'tl-badge tl-badge--anchor', '触发手册' + script.triggerClause));
    metaStrip.appendChild(badges);
    if (script.coverBriefing) {
      metaStrip.appendChild(el('span', 'larp-loc-desc', script.coverBriefing));
    }
    sec.appendChild(metaStrip);

    var sess = getSession(script);
    if (!state.larpActiveSeat) {
      renderSeatGate(sec, script);
      return;
    }
    if (state.larpActiveSeat === 'dm') {
      renderDmView(sec, script, sess);
      return;
    }
    var pl = findPlayer(script, state.larpActiveSeat);
    if (!pl) {
      exitSeat();
      return;
    }
    renderPlayerView(sec, script, sess, pl);
  }

  function initLarpDefaults() {
    if (typeof state.larpMode !== 'boolean') {
      state.larpMode = store.get(SK_MODE) === '1';
    }
    if (!state.larpScriptId) {
      state.larpScriptId = store.get(SK_SCRIPT) || 'R-04';
    }
    if (!state.larpActiveSeat) state.larpActiveSeat = '';
    if (!state.larpPendingSeat) state.larpPendingSeat = '';
    if (!state.larpActiveAct) state.larpActiveAct = 1;
    if (!state.larpDmTab) state.larpDmTab = 'flow';
  }

  function syncLarpView() {
    if (state.appMode === 'larp') renderLarpStage();
  }

  initLarpDefaults();
  S.renderLarpStage = renderLarpStage;
  S.syncLarpView = syncLarpView;
  S.setLarpMode = setLarpMode;
  S.toggleLarpMode = function () { setLarpMode(!state.larpMode); };
})(window.SY04);

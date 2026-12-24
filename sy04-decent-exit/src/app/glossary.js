(function (S) {
  'use strict';
  var $ = S.$, txt = S.txt, asList = S.asList, el = S.el, clear = S.clear, later = S.later, each = S.each;
  var L = S.L, state = S.state;

  var lastFocus = null;

  /* ======================================================================
     专有名词速查（#glossary）模态弹窗 · 简洁折叠 + Lv.3 现实对照
     ====================================================================== */
  function glossaryData() {
    return window.GLOSSARY_DATA || {};
  }

  function renderGlossary() {
    var G = glossaryData();
    var lv = state.clearance;
    var showReal = lv >= 3;
    var sheet = $('glSheet');
    if (sheet) sheet.setAttribute('data-variant', showReal ? 'annotated' : (lv === 2 ? 'dark' : 'paper'));
    if ($('glClose')) $('glClose').textContent = txt(L.close || '合上');

    var body = clear($('glBody'));
    body.appendChild(el('p', 'kicker', G.kicker || 'LEXICON'));
    var titleEl = el('h2', 'gl-title', G.title || '专有名词速查');
    titleEl.id = 'glTitle';
    body.appendChild(titleEl);
    body.appendChild(el('p', 'gl-sub', showReal ? (G.subLv3 || '') : (G.subLv1 || '')));

    /* 精简工具栏：单行搜索 + 展开/收起全部 */
    var bar = el('div', 'gl-bar');
    var sInput = document.createElement('input');
    sInput.type = 'search';
    sInput.className = 'search-input gl-search';
    sInput.placeholder = txt(G.searchPlaceholder || '检索名词……');
    sInput.value = txt(state.glossaryQuery);
    sInput.setAttribute('aria-label', sInput.placeholder);
    sInput.autocomplete = 'off';
    sInput.spellcheck = false;

    var btns = el('div', 'gl-bar-btns');
    var exBtn = el('button', 'btn-line gl-mini-btn', G.expandAllBtn || '展开全部');
    var coBtn = el('button', 'btn-line gl-mini-btn', G.collapseAllBtn || '收起全部');
    exBtn.type = coBtn.type = 'button';

    var listWrap = el('div', 'gl-groups');

    function drawGroups() {
      clear(listWrap);
      var q = txt(state.glossaryQuery).replace(/^\s+|\s+$/g, '').toLowerCase();
      var groups = asList(G.groups);
      var matchedTotal = 0;

      each(groups, function (grp) {
        var items = asList(grp.items);
        var filtered = [];
        each(items, function (it) {
          if (!q) {
            filtered.push(it);
            return;
          }
          var hay = (txt(it.term) + ' ' + txt(it.desc) + (showReal ? (' ' + txt(it.real)) : '')).toLowerCase();
          if (hay.indexOf(q) !== -1) filtered.push(it);
        });
        if (!filtered.length) return;
        matchedTotal += filtered.length;

        if (!state.openGlossaryGroups) state.openGlossaryGroups = {};
        var isOpen = q ? true : !!state.openGlossaryGroups[grp.id];
        var box = el('section', 'gl-group' + (isOpen ? ' is-open' : ''));

        var hdr = el('button', 'gl-group-hdr');
        hdr.type = 'button';
        hdr.setAttribute('aria-expanded', String(isOpen));
        hdr.appendChild(el('span', 'gl-group-name', grp.label));
        var hRight = el('span', 'gl-group-right');
        hRight.appendChild(el('span', 'gl-group-count', String(filtered.length)));
        hRight.appendChild(el('span', 'gl-group-arrow', isOpen ? '▾' : '▸'));
        hdr.appendChild(hRight);
        hdr.addEventListener('click', function () {
          if (q) return;
          state.openGlossaryGroups[grp.id] = !state.openGlossaryGroups[grp.id];
          drawGroups();
        });
        box.appendChild(hdr);

        if (isOpen) {
          var ul = el('ul', 'gl-list');
          each(filtered, function (it) {
            var li = el('li', 'gl-item');
            li.appendChild(el('span', 'gl-term', it.term));
            var dWrap = el('div', 'gl-desc-wrap');
            dWrap.appendChild(el('span', 'gl-desc', it.desc));
            if (showReal && it.real) {
              var realTag = el('span', 'gl-real');
              realTag.appendChild(el('span', 'gl-real-k', G.realLabel || '现实对应：'));
              realTag.appendChild(document.createTextNode(txt(it.real)));
              dWrap.appendChild(realTag);
            }
            li.appendChild(dWrap);
            ul.appendChild(li);
          });
          box.appendChild(ul);
        }
        listWrap.appendChild(box);
      });

      if (!matchedTotal) {
        listWrap.appendChild(el('p', 'gl-empty', G.emptyText || '未找到匹配词条。'));
      }
    }

    sInput.addEventListener('input', function () {
      state.glossaryQuery = sInput.value;
      drawGroups();
    });
    sInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sInput.value) {
        e.stopPropagation();
        sInput.value = '';
        state.glossaryQuery = '';
        drawGroups();
      }
    });
    exBtn.addEventListener('click', function () {
      if (!state.openGlossaryGroups) state.openGlossaryGroups = {};
      each(asList(G.groups), function (grp) { state.openGlossaryGroups[grp.id] = true; });
      drawGroups();
    });
    coBtn.addEventListener('click', function () {
      state.openGlossaryGroups = {};
      drawGroups();
    });

    btns.appendChild(exBtn);
    btns.appendChild(coBtn);
    bar.appendChild(sInput);
    bar.appendChild(btns);
    body.appendChild(bar);
    body.appendChild(listWrap);

    drawGroups();
    if (sheet) sheet.scrollTop = 0;
  }

  function openGlossary() {
    lastFocus = document.activeElement;
    renderGlossary();
    $('glossary').hidden = false;
    document.body.classList.add('modal-open');
    later(function () { $('glSheet').focus(); }, 30);
  }

  function closeGlossary(silent) {
    var m = $('glossary');
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.classList.remove('modal-open');
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function trapGlossaryFocus(e) {
    var sheet = $('glSheet');
    if (!sheet) return;
    var f = sheet.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
    if (!f.length) { e.preventDefault(); sheet.focus(); return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  S.renderGlossary = renderGlossary;
  S.openGlossary = openGlossary;
  S.closeGlossary = closeGlossary;
  S.trapGlossaryFocus = trapGlossaryFocus;
})(window.SY04);

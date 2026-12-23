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

  var lastFocus = null;
  /* ======================================================================
     《员工手册》模态弹窗
     ====================================================================== */
  function buildAnnotatedParagraph(text, annotations) {
    var p = el('p', 'hb-para');
    var hits = [];
    each(annotations, function (an) {
      var at = text.indexOf(an.original);
      if (at !== -1) hits.push({ at: at, end: at + an.original.length, an: an });
    });
    hits.sort(function (x, y) { return x.at - y.at; });
    var cursor = 0;
    var used = [];
    each(hits, function (hItem) {
      if (hItem.at < cursor) return;
      if (hItem.at > cursor) p.appendChild(document.createTextNode(text.slice(cursor, hItem.at)));
      p.appendChild(el('span', 'hb-strike', text.slice(hItem.at, hItem.end)));
      cursor = hItem.end;
      used.push(hItem.an);
    });
    if (cursor < text.length) p.appendChild(document.createTextNode(text.slice(cursor)));
    return { p: p, used: used };
  }

  function renderHandbook() {
    var lv = state.clearance;
    var variant = lv >= 3 ? 'annotated' : (lv === 2 ? 'dark' : 'paper');
    var p1 = HB.lv1 || {};
    var p3 = HB.lv3 || {};
    var sheet = $('hbSheet');
    sheet.setAttribute('data-variant', variant);
    $('hbClose').textContent = txt(L.close);

    var body = clear($('hbBody'));
    var stampSlot = el('div', 'hb-stamp');
    var stamp = makeStamp(variant === 'annotated' ? p3.statusStamp : p1.statusStamp);
    stampSlot.appendChild(stamp);
    body.appendChild(stampSlot);

    if (variant === 'annotated') {
      body.appendChild(el('span', 'hb-old-title hb-strike', p1.docTitle));
      var t3 = el('h2', 'hb-title', p3.docTitle);
      t3.id = 'hbTitle';
      body.appendChild(t3);
      body.appendChild(el('p', 'hb-version', p3.version));
      if (p3.leadNote) body.appendChild(el('p', 'hb-lead', p3.leadNote));
    } else {
      var t1 = el('h2', 'hb-title', p1.docTitle);
      t1.id = 'hbTitle';
      body.appendChild(t1);
      body.appendChild(el('p', 'hb-version', p1.version));
    }

    var main = el('div', 'hb-body');
    each(asList(p1.paragraphs), function (text) {
      if (variant === 'annotated') {
        var built = buildAnnotatedParagraph(text, asList(p3.annotations));
        main.appendChild(built.p);
        each(built.used, function (an) {
          var rv = el('p', 'hb-revision');
          rv.appendChild(el('span', 'hb-mark', L.annotationMark));
          rv.appendChild(document.createTextNode(txt(an.revision)));
          main.appendChild(rv);
        });
      } else {
        main.appendChild(el('p', 'hb-para', text));
      }
    });
    if (p1.signature) main.appendChild(el('p', 'hb-sign', p1.signature));
    if (p1.postscript) main.appendChild(el('p', 'hb-ps', p1.postscript));
    body.appendChild(main);

    var clauses = asList(HB.clauses);
    if (clauses.length) {
      var cs = el('section', 'hb-clauses');
      cs.appendChild(el('h3', 'hb-clauses-title', L.clausesTitle));
      each(clauses, function (cl) {
        var isHi = state.kpHighlightClause && txt(cl.no).indexOf(state.kpHighlightClause) !== -1;
        var row = el('div', 'hb-clause' + (isHi ? ' is-highlighted' : ''));
        row.appendChild(el('span', 'hb-clause-no', cl.no));
        row.appendChild(el('p', 'hb-clause-text', cl.text));
        if (cl.lv3Note) {
          if (variant === 'dark') row.appendChild(S.makeRedaction(cl.lv3Note));
          else if (variant === 'annotated') row.appendChild(el('p', 'hb-note', cl.lv3Note));
        }
        cs.appendChild(row);
      });
      body.appendChild(cs);
    }

    if (variant === 'annotated' && p3.closingLine) body.appendChild(el('p', 'hb-closing', p3.closingLine));

    sheet.scrollTop = 0;
    if (state.kpHighlightClause) {
      var hiNode = sheet.querySelector('.hb-clause.is-highlighted');
      if (hiNode && hiNode.scrollIntoView) {
        later(function () { hiNode.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); }, 60);
      }
    }
    later(function () { landStamp(stamp); }, 120);
  }

  function openHandbook(highlightClause) {
    lastFocus = document.activeElement;
    state.kpHighlightClause = typeof highlightClause === 'string' ? highlightClause : '';
    renderHandbook();
    $('handbook').hidden = false;
    document.body.classList.add('modal-open');
    later(function () { $('hbSheet').focus(); }, 30);
  }
  function closeHandbook(silent) {
    var m = $('handbook');
    if (m.hidden) return;
    state.kpHighlightClause = '';
    m.hidden = true;
    document.body.classList.remove('modal-open');
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function trapFocus(e) {
    var sheet = $('hbSheet');
    var f = sheet.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
    if (!f.length) { e.preventDefault(); sheet.focus(); return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }


  S.renderHandbook = renderHandbook;
  S.openHandbook = openHandbook;
  S.closeHandbook = closeHandbook;
  S.trapFocus = trapFocus;
})(window.SY04);

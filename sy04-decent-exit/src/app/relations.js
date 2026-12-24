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
     人员交叉连线图
     ====================================================================== */
  var REL_W = 680, REL_H = 480;

  function coreChars() {
    var out = [];
    each(CHARS, function (c) {
      if (c.group === 'formal' || c.group === 'anchor_slot' || c.group === 'external') out.push(c);
    });
    return out;
  }
  function nodePositions() {
    var pos = {};
    var missing = [];
    each(coreChars(), function (c) {
      if (LAYOUT[c.id]) pos[c.id] = LAYOUT[c.id];
      else missing.push(c.id);
    });
    each(missing, function (id, i) {
      var a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / missing.length;
      pos[id] = [REL_W / 2 + Math.cos(a) * 300, REL_H / 2 + Math.sin(a) * 190];
    });
    return pos;
  }


  function renderRelations() {
    var sec = clear($('relations'));
    var lv = state.clearance;
    var dims = UCH.relationsDimensions || {};
    if (state.dim !== 'all' && !dims[state.dim]) state.dim = 'all';

    var isOpen = !!state.relOpen;
    var head = el('div', 'rel-head');
    var hl = el('div');
    hl.appendChild(el('p', 'kicker', L.relationsKicker));
    hl.appendChild(el('h2', 'panel-title', UCH.relationsTitle));
    hl.appendChild(el('p', 'panel-sub', isOpen ? UCH.relationsSubtitle : (UCH.relationsCollapsedHint || UCH.relationsSubtitle)));
    head.appendChild(hl);

    var togBtn = el('button', 'btn-line rel-toggle-btn', isOpen ? (UCH.relationsCollapseBtn || '收起关系图') : (UCH.relationsExpandBtn || '展开关系图'));
    togBtn.type = 'button';
    togBtn.setAttribute('aria-expanded', String(isOpen));
    togBtn.addEventListener('click', function () {
      state.relOpen = !state.relOpen;
      renderRelations();
    });
    head.appendChild(togBtn);
    sec.appendChild(head);

    if (!isOpen) {
      sec.appendChild(el('p', 'rel-collapsed-note', UCH.relationsCoreOnlyNote || UCH.relationsCollapsedHint));
      return;
    }

    var filters = el('div', 'dim-filters');
    filters.setAttribute('role', 'group');
    each(keys(dims), function (k) {
      var b = el('button', 'dim-btn');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.dim === k));
      if (k !== 'all') b.appendChild(el('span', 'dim-swatch dim-' + k));
      b.appendChild(document.createTextNode(txt(dims[k])));
      b.addEventListener('click', function () { state.dim = k; renderRelations(); });
      filters.appendChild(b);
    });
    sec.appendChild(filters);

    var stage = el('div', 'rel-stage');
    var svgEl = sv('svg', { viewBox: '0 0 ' + REL_W + ' ' + REL_H, 'class': 'rel-svg', role: 'img', 'aria-label': txt(UCH.relationsTitle) });

    /* 制图网格与套准十字 */
    var grid = sv('g', { 'aria-hidden': 'true' });
    for (var gx = 20; gx < REL_W; gx += 20) grid.appendChild(sv('line', { x1: gx, y1: 0, x2: gx, y2: REL_H, 'class': 'rel-grid-line' }));
    for (var gy = 20; gy < REL_H; gy += 20) grid.appendChild(sv('line', { x1: 0, y1: gy, x2: REL_W, y2: gy, 'class': 'rel-grid-line' }));
    each([[14, 14], [REL_W - 14, 14], [14, REL_H - 14], [REL_W - 14, REL_H - 14]], function (p) {
      grid.appendChild(sv('line', { x1: p[0] - 6, y1: p[1], x2: p[0] + 6, y2: p[1], 'class': 'rel-reg' }));
      grid.appendChild(sv('line', { x1: p[0], y1: p[1] - 6, x2: p[0], y2: p[1] + 6, 'class': 'rel-reg' }));
      grid.appendChild(sv('circle', { cx: p[0], cy: p[1], r: 3, fill: 'none', 'class': 'rel-reg' }));
    });
    svgEl.appendChild(grid);

    var pos = nodePositions();
    var caption = el('p', 'rel-caption');
    caption.setAttribute('aria-live', 'polite');

    /* 同一对节点的多条边做弧线错开 */
    var pairCount = {}, pairIndex = {};
    each(RELS, function (e) {
      var k = [e.source, e.target].sort().join('|');
      pairCount[k] = (pairCount[k] || 0) + 1;
    });

    var edgeLayer = sv('g');
    var labelLayer = sv('g');
    var visibleList = [];

    each(RELS, function (e) {
      var p1 = pos[e.source], p2 = pos[e.target];
      if (!p1 || !p2) return;
      var pk = [e.source, e.target].sort().join('|');
      var idx = pairIndex[pk] = (pairIndex[pk] || 0);
      pairIndex[pk] = idx + 1;
      var n = pairCount[pk];

      /* 法线以字典序较小的一端为起点，保证同对边错开方向一致 */
      var a = e.source < e.target ? p1 : p2, b = e.source < e.target ? p2 : p1;
      var dx = b[0] - a[0], dy = b[1] - a[1];
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var off = (idx - (n - 1) / 2) * 26;
      if (e.curve) {
        var sdx = p2[0] - p1[0], sdy = p2[1] - p1[1];
        var sl = Math.sqrt(sdx * sdx + sdy * sdy) || 1;
        var cnx = -sdy / sl, cny = sdx / sl;
        var dot = cnx * nx + cny * ny;
        off += dot >= 0 ? e.curve : -e.curve;
      }
      var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      var cxp = mx + nx * off * 2, cyp = my + ny * off * 2;
      var d = off ? ('M' + p1[0] + ' ' + p1[1] + ' Q' + cxp.toFixed(1) + ' ' + cyp.toFixed(1) + ' ' + p2[0] + ' ' + p2[1])
                  : ('M' + p1[0] + ' ' + p1[1] + ' L' + p2[0] + ' ' + p2[1]);
      var lx = mx + nx * off, ly = my + ny * off;

      var locked = (e.minClearance || 1) > lv;
      var match = state.dim === 'all' || state.dim === e.dimension;
      var cls = 'rel-edge dim-' + e.dimension;
      if (e.dashed) cls += ' is-dashed';
      if (locked) cls += ' is-locked';
      if (!match) cls += ' is-dim';
      if (match && state.dim !== 'all' && !locked) cls += ' is-hi';
      var path = sv('path', { d: d, 'class': cls });
      edgeLayer.appendChild(path);

      if (locked) return;

      var sName = byId(e.source) ? displayName(byId(e.source)) : e.source;
      var tName = byId(e.target) ? displayName(byId(e.target)) : e.target;
      var pairText = sName + ' — ' + tName;
      var hit = sv('path', { d: d, 'class': 'rel-hit' });
      hit.appendChild(sv('title', null, pairText + ' · ' + txt(e.label)));
      hit.addEventListener('mouseenter', function () { path.classList.add('is-hover'); caption.textContent = pairText + ' · ' + txt(e.label); });
      hit.addEventListener('mouseleave', function () { path.classList.remove('is-hover'); caption.textContent = ''; });
      hit.addEventListener('click', function () { caption.textContent = pairText + ' · ' + txt(e.label); });
      edgeLayer.appendChild(hit);

      if (match) visibleList.push({ e: e, pair: pairText });
      if (match && state.dim !== 'all') {
        labelLayer.appendChild(sv('text', { x: lx.toFixed(1), y: (ly - 4).toFixed(1), 'text-anchor': 'middle', 'class': 'rel-label' }, e.label));
      }
    });
    svgEl.appendChild(edgeLayer);

    var nodeLayer = sv('g');
    each(coreChars(), function (c) {
      var p = pos[c.id];
      if (!p) return;
      var g = sv('g', {
        'class': 'rel-node' + (c.group !== 'formal' ? ' is-ext' : '') + (c.group === 'anchor_slot' ? ' is-anchor-slot' : '') + (c.id === state.selectedId ? ' is-selected' : ''),
        transform: 'translate(' + p[0] + ' ' + p[1] + ')',
        tabindex: '0',
        role: 'button',
        'data-id': c.id,
        'aria-label': displayName(c) + ' · ' + c.id
      });
      g.appendChild(sv('circle', { r: 25 }));
      g.appendChild(sv('text', { y: 5, 'text-anchor': 'middle', 'class': 'rel-node-name' }, displayName(c)));
      g.appendChild(sv('text', { y: 40, 'text-anchor': 'middle', 'class': 'rel-node-id' }, c.id));
      function go() {
        S.selectChar(c.id);
        var dz = $('dossier');
        if (dz.scrollIntoView) dz.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      }
      g.addEventListener('click', go);
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') { ev.preventDefault(); go(); }
      });
      nodeLayer.appendChild(g);
    });
    svgEl.appendChild(nodeLayer);
    svgEl.appendChild(labelLayer);

    stage.appendChild(svgEl);
    sec.appendChild(stage);
    sec.appendChild(caption);
    sec.appendChild(el('p', 'rel-hint', lv >= 2 ? UCH.relationsHintLv3 : UCH.relationsHintLv1));
    if (UCH.relationsCoreOnlyNote) sec.appendChild(el('p', 'rel-hint rel-hint--core', UCH.relationsCoreOnlyNote));

    var ul = el('ul', 'rel-list');
    each(visibleList, function (v) {
      var li = el('li');
      li.appendChild(el('span', 'dim-swatch dim-' + v.e.dimension));
      li.appendChild(el('span', 'rel-pair', v.pair));
      li.appendChild(el('span', 'rel-text', v.e.label));
      ul.appendChild(li);
    });
    sec.appendChild(ul);
  }

  function markRelSelection() {
    var nodes = $('relations').querySelectorAll('.rel-node');
    each(nodes, function (g) {
      g.classList.toggle('is-selected', g.getAttribute('data-id') === state.selectedId);
    });
  }




  S.renderRelations = renderRelations;
  S.markRelSelection = markRelSelection;
})(window.SY04);

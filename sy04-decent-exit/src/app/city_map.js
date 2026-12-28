(function (S) {
  'use strict';

  var $ = S.$;
  var txt = S.txt;
  var asList = S.asList;
  var el = S.el;
  var sv = S.sv;
  var clear = S.clear;
  var each = S.each;
  var isDark = S.isDark;
  var state = S.state;

  var dragMoved = false;
  var mapDragCleanup = null;

  function bindSvgActivate(node, fn) {
    node.addEventListener('click', function () {
      if (dragMoved) return;
      fn();
    });
    node.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn();
      }
    });
  }

  function getMapData() {
    return window.CITY_MAP_DATA || {};
  }

  function ensureMapState() {
    var data = getMapData();
    var vb = data.viewBox || { w: 1680, h: 1080, pad: 34 };
    if (!state.mapLayers) {
      state.mapLayers = {};
      each(asList(data.layers), function (ly) {
        state.mapLayers[ly.id] = ly.defaultOn !== false;
      });
    }
    if (!state.mapZoom) state.mapZoom = 1;
    if (typeof state.mapCamX !== 'number') state.mapCamX = vb.w / 2;
    if (typeof state.mapCamY !== 'number') state.mapCamY = vb.h / 2;
    if (typeof state.mapShowAllLod !== 'boolean') state.mapShowAllLod = false;
    if (!state.mapSelected) state.mapSelected = { type: 'hq', id: 'HQ-SY04' };
    if (typeof state.mapPreset !== 'string') state.mapPreset = 'all';
  }

  function getLodTier(zoom) {
    if (state.mapShowAllLod) return 3;
    if (zoom < 1.15) return 1;
    if (zoom < 1.55) return 2;
    return 3;
  }

  function clampCamera(vb) {
    var z = Math.max(0.95, Math.min(2.6, state.mapZoom || 1));
    state.mapZoom = z;
    var viewW = vb.w / z;
    var viewH = vb.h / z;
    var minX = viewW / 2 - 80;
    var maxX = vb.w - viewW / 2 + 80;
    var minY = viewH / 2 - 80;
    var maxY = vb.h - viewH / 2 + 80;
    if (minX > maxX) state.mapCamX = vb.w / 2;
    else state.mapCamX = Math.max(minX, Math.min(maxX, state.mapCamX));
    if (minY > maxY) state.mapCamY = vb.h / 2;
    else state.mapCamY = Math.max(minY, Math.min(maxY, state.mapCamY));
  }

  function computeViewBoxStr(vb) {
    clampCamera(vb);
    var viewW = vb.w / state.mapZoom;
    var viewH = vb.h / state.mapZoom;
    var vx = state.mapCamX - viewW / 2;
    var vy = state.mapCamY - viewH / 2;
    return vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + viewW.toFixed(1) + ' ' + viewH.toFixed(1);
  }

  function findItem(data, sel) {
    if (!sel) return null;
    var pools = {
      hq: asList(data.hqs),
      landmark: asList(data.landmarks),
      rivalry: asList(data.rivalries),
      grayZone: asList(data.grayZones),
      district: asList(data.districts)
    };
    var list = pools[sel.type] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === sel.id) return list[i];
    }
    return null;
  }

  function buildStandaloneSvg(svgNode, dark, data) {
    var vb = (data && data.viewBox) || { w: 1680, h: 1080, pad: 34 };
    var palette = dark ? {
      bg: '#0F1114', card: '#16191F', ink: '#E8E3D8', ink2: '#8C867A', line: '#2B303A',
      accent: '#BA3B32', brass: '#C29B56', water: '#131C26', waterStroke: '#2E455B',
      road: '#2B313B', roadCore: '#1B1F27', rail: '#7E96AE',
      zoneTech: 'rgba(130, 153, 176, 0.08)', zoneCbd: 'rgba(194, 155, 86, 0.08)',
      zoneOld: 'rgba(186, 59, 50, 0.08)', zonePort: 'rgba(145, 162, 133, 0.08)',
      zoneHub: 'rgba(194, 155, 86, 0.05)', zoneSouth: 'rgba(169, 139, 176, 0.07)',
      zoneNorth: 'rgba(134, 168, 122, 0.07)', zoneWest: 'rgba(186, 98, 92, 0.07)'
    } : {
      bg: '#F4F0E6', card: '#FAF8F2', ink: '#1E2022', ink2: '#666158', line: '#CFC7B8',
      accent: '#A23B32', brass: '#9A7638', water: '#DFEAEF', waterStroke: '#8EA6B4',
      road: '#C8BFAF', roadCore: '#FAF8F2', rail: '#536D84',
      zoneTech: 'rgba(63, 88, 112, 0.065)', zoneCbd: 'rgba(154, 118, 56, 0.07)',
      zoneOld: 'rgba(162, 59, 50, 0.065)', zonePort: 'rgba(93, 107, 79, 0.07)',
      zoneHub: 'rgba(154, 118, 56, 0.05)', zoneSouth: 'rgba(109, 80, 112, 0.06)',
      zoneNorth: 'rgba(90, 118, 76, 0.06)', zoneWest: 'rgba(156, 86, 78, 0.055)'
    };

    var styleText = [
      'svg { background:' + palette.bg + '; font-family:"PingFang SC","Microsoft YaHei",sans-serif; }',
      '.cm-frame-bg { fill:' + palette.card + '; }',
      '.cm-frame-outer { fill:none; stroke:' + palette.ink + '; stroke-width:1.6; }',
      '.cm-frame-inner { fill:none; stroke:' + palette.line + '; stroke-width:0.9; }',
      '.cm-border-block { fill:' + palette.ink2 + '; opacity:0.28; }',
      '.cm-grid-line { stroke:' + palette.line + '; stroke-width:0.65; stroke-opacity:0.5; }',
      '.cm-grid-tick { fill:' + palette.ink2 + '; font-family:ui-monospace,Consolas,monospace; font-size:9.5px; letter-spacing:1.4px; }',
      '.cm-contour { fill:none; stroke:' + palette.line + '; stroke-width:0.9; stroke-dasharray:3 3; opacity:0.85; }',
      '.cm-water { fill:' + palette.water + '; stroke:' + palette.waterStroke + '; stroke-width:1.3; }',
      '.cm-bathy { fill:none; stroke:' + palette.waterStroke + '; stroke-width:0.75; stroke-dasharray:4 4; opacity:0.6; }',
      '.cm-pier { fill:' + palette.card + '; stroke:' + palette.waterStroke + '; stroke-width:1.1; }',
      '.cm-water-label { fill:' + palette.waterStroke + '; font-family:"Songti SC","Noto Serif SC",Georgia,serif; font-size:12px; letter-spacing:4px; }',
      '.cm-water-label.is-big { font-size:16px; letter-spacing:6px; font-weight:600; }',
      '.cm-water-label.is-sub { font-family:ui-monospace,Consolas,monospace; font-size:9.5px; letter-spacing:2px; }',
      '.cm-dist { stroke:' + palette.line + '; stroke-width:1; stroke-dasharray:5 4; }',
      '.cm-dist.tone-tech { fill:' + palette.zoneTech + '; }',
      '.cm-dist.tone-cbd { fill:' + palette.zoneCbd + '; }',
      '.cm-dist.tone-old { fill:' + palette.zoneOld + '; }',
      '.cm-dist.tone-port { fill:' + palette.zonePort + '; }',
      '.cm-dist.tone-hub { fill:' + palette.zoneHub + '; }',
      '.cm-dist.tone-south { fill:' + palette.zoneSouth + '; }',
      '.cm-dist.tone-north { fill:' + palette.zoneNorth + '; }',
      '.cm-dist.tone-west { fill:' + palette.zoneWest + '; }',
      '.cm-dist-label { fill:' + palette.ink2 + '; font-family:"Songti SC","Noto Serif SC",Georgia,serif; font-size:13px; font-weight:600; letter-spacing:2px; opacity:0.84; }',
      '.cm-dist-code { fill:' + palette.ink2 + '; font-family:ui-monospace,Consolas,monospace; font-size:8.5px; letter-spacing:1.2px; opacity:0.65; }',
      '.cm-hwy-casing { fill:none; stroke:' + palette.road + '; stroke-width:5; stroke-linecap:round; stroke-linejoin:round; }',
      '.cm-hwy-core { fill:none; stroke:' + palette.roadCore + '; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }',
      '.cm-rail { fill:none; stroke:' + palette.rail + '; stroke-width:1.6; stroke-dasharray:6 5; opacity:0.82; }',
      '.cm-station { fill:' + palette.card + '; stroke:' + palette.rail + '; stroke-width:1.4; }',
      '.cm-station-label { fill:' + palette.ink2 + '; font-size:9px; paint-order:stroke; stroke:' + palette.card + '; stroke-width:3px; }',
      '.cm-bridge-box { fill:' + palette.card + '; stroke:' + palette.ink2 + '; stroke-width:0.9; }',
      '.cm-bridge-label { fill:' + palette.ink2 + '; font-family:ui-monospace,Consolas,monospace; font-size:8.5px; }',
      '.cm-gray-ring { fill:rgba(162,59,50,0.06); stroke:' + palette.brass + '; stroke-width:1.1; stroke-dasharray:3 3; }',
      '.cm-gray-label { fill:' + palette.brass + '; font-size:9.5px; font-family:ui-monospace,Consolas,monospace; paint-order:stroke; stroke:' + palette.card + '; stroke-width:3px; }',
      '.cm-gray-sub { fill:' + palette.ink2 + '; font-size:9.5px; paint-order:stroke; stroke:' + palette.card + '; stroke-width:3px; }',
      '.cm-riv-path { fill:none; stroke:' + palette.accent + '; stroke-width:1.7; stroke-dasharray:6 4; opacity:0.78; }',
      '.cm-riv-path.is-dump { stroke:' + palette.brass + '; stroke-dasharray:3 4; }',
      '.cm-riv-path.is-darkline { stroke:' + palette.rail + '; stroke-dasharray:8 4; opacity:0.86; }',
      '.cm-riv-pill { fill:' + palette.card + '; stroke:' + palette.accent + '; stroke-width:0.9; }',
      '.cm-riv-pill.is-dump { stroke:' + palette.brass + '; }',
      '.cm-riv-pill.is-darkline { stroke:' + palette.rail + '; }',
      '.cm-riv-text { fill:' + palette.accent + '; font-size:9.5px; font-weight:600; }',
      '.cm-riv-text.is-dump { fill:' + palette.brass + '; }',
      '.cm-riv-text.is-darkline { fill:' + palette.rail + '; }',
      '.cm-lm-shape { fill:' + palette.card + '; stroke:' + palette.ink + '; stroke-width:1.3; }',
      '.cm-lm-shape.kind-intel { stroke:' + palette.brass + '; fill:' + palette.brass + '; fill-opacity:0.18; }',
      '.cm-lm-core-intel { fill:' + palette.brass + '; }',
      '.cm-lm-shape.kind-case { stroke:' + palette.accent + '; }',
      '.cm-lm-label { fill:' + palette.ink + '; font-size:10.5px; paint-order:stroke; stroke:' + palette.card + '; stroke-width:3.5px; }',
      '.cm-hq-halo { fill:' + palette.brass + '; fill-opacity:0.12; stroke:' + palette.brass + '; stroke-width:1; stroke-dasharray:2 2; }',
      '.cm-hq-halo.is-primary { fill:' + palette.accent + '; fill-opacity:0.14; stroke:' + palette.accent + '; }',
      '.cm-hq-dot { fill:' + palette.card + '; stroke:' + palette.brass + '; stroke-width:2.2; }',
      '.cm-hq-dot.is-primary { fill:' + palette.accent + '; stroke:' + palette.card + '; stroke-width:2.2; }',
      '.cm-hq-tag { fill:' + palette.card + '; stroke:' + palette.brass + '; stroke-width:1.1; }',
      '.cm-hq-tag.is-primary { stroke:' + palette.accent + '; stroke-width:1.4; }',
      '.cm-hq-code { fill:' + palette.ink + '; font-family:ui-monospace,Consolas,monospace; font-size:10.5px; font-weight:700; }',
      '.cm-hq-sub { fill:' + palette.ink2 + '; font-size:9.5px; }',
      '.cm-cartouche { fill:' + palette.card + '; stroke:' + palette.ink + '; stroke-width:1.1; opacity:0.95; }',
      '.cm-cart-title { fill:' + palette.ink + '; font-family:"Songti SC","Noto Serif SC",Georgia,serif; font-size:14.5px; font-weight:700; letter-spacing:2px; }',
      '.cm-cart-sub { fill:' + palette.ink2 + '; font-family:ui-monospace,Consolas,monospace; font-size:9px; letter-spacing:1.2px; }',
      '.cm-compass-line { stroke:' + palette.ink2 + '; stroke-width:0.9; fill:none; }',
      '.cm-compass-n { fill:' + palette.accent + '; }',
      '.cm-compass-text { fill:' + palette.ink2 + '; font-family:ui-monospace,Consolas,monospace; font-size:9.5px; font-weight:700; }',
      '.cm-scale-dark { fill:' + palette.ink + '; }',
      '.cm-scale-light { fill:' + palette.card + '; stroke:' + palette.ink + '; stroke-width:0.8; }',
      '.cm-stamp-box { fill:none; stroke:' + palette.accent + '; stroke-width:1.6; }',
      '.cm-stamp-text { fill:' + palette.accent + '; font-family:"Songti SC","Noto Serif SC",Georgia,serif; font-size:11px; font-weight:700; letter-spacing:2px; }'
    ].join('\n');

    var clone = svgNode.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('viewBox', '0 0 ' + vb.w + ' ' + vb.h);
    clone.setAttribute('width', String(vb.w));
    clone.setAttribute('height', String(vb.h));
    var hiddenNodes = clone.querySelectorAll('[data-lod]');
    for (var i = 0; i < hiddenNodes.length; i++) {
      hiddenNodes[i].style.display = '';
    }
    var stEl = sv('style', null, styleText);
    if (clone.firstChild) clone.insertBefore(stEl, clone.firstChild);
    else clone.appendChild(stEl);
    var ser = new window.XMLSerializer();
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + ser.serializeToString(clone);
  }

  function downloadSvg(svgNode, dark, data) {
    try {
      var content = buildStandaloneSvg(svgNode, dark, data);
      var blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = dark ? 'xichuan_map_lv3_darkroom.svg' : 'xichuan_map_lv1_paper.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    } catch (e) { /* file:// 兜底静默 */ }
  }

  function applyCameraToSvg(svgEl, data) {
    if (!svgEl) return;
    var vb = data.viewBox || { w: 1680, h: 1080, pad: 34 };
    svgEl.setAttribute('viewBox', computeViewBoxStr(vb));

    var lod = getLodTier(state.mapZoom);
    var sel = state.mapSelected || {};
    var shown = 0;
    var total = 0;
    var lmNodes = svgEl.querySelectorAll('.cm-lm');
    each(lmNodes, function (nd) {
      total++;
      var req = parseInt(nd.getAttribute('data-lod'), 10) || 1;
      var isSel = sel.type === 'landmark' && nd.getAttribute('data-id') === sel.id;
      var vis = (req <= lod) || isSel;
      nd.style.display = vis ? '' : 'none';
      if (vis) shown++;
    });

    var hud = $('cmHud');
    if (hud) {
      var lodName = state.mapShowAllLod ? 'LOD 全显' : (lod === 1 ? 'LOD-1 全市鸟瞰' : (lod === 2 ? 'LOD-2 区域中景' : 'LOD-3 街区详图'));
      hud.textContent = '缩放 ' + Math.round(state.mapZoom * 100) + '% · ' + lodName + ' · 当前显示地标 ' + shown + '/' + total;
    }
  }

  function buildMapSvg(data) {
    var vb = data.viewBox || { w: 1680, h: 1080, pad: 34 };
    var W = vb.w, H = vb.h, P = vb.pad;
    var dark = isDark();
    var lv = state.clearance;
    var geo = data.geography || {};
    var sel = state.mapSelected || {};
    var ly = state.mapLayers || {};

    var svgEl = sv('svg', {
      viewBox: computeViewBoxStr(vb),
      'class': 'cm-svg',
      role: 'img',
      'aria-label': txt(dark ? data.meta.titleLv3 : data.meta.titleLv1)
    });

    var defs = sv('defs');
    var patWater = sv('pattern', { id: 'cmPatWater', width: 14, height: 14, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(35)' });
    patWater.appendChild(sv('line', { x1: 0, y1: 0, x2: 0, y2: 14, 'class': 'cm-pat-water-line' }));
    defs.appendChild(patWater);

    var patGray = sv('pattern', { id: 'cmPatGray', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(-45)' });
    patGray.appendChild(sv('line', { x1: 0, y1: 0, x2: 0, y2: 8, 'class': 'cm-pat-gray-line' }));
    defs.appendChild(patGray);

    var markerArr = sv('marker', { id: 'cmArrow', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
    markerArr.appendChild(sv('path', { d: 'M 0 1 L 10 5 L 0 9 z', 'class': 'cm-arrow-head' }));
    defs.appendChild(markerArr);

    var markerDump = sv('marker', { id: 'cmArrowDump', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' });
    markerDump.appendChild(sv('path', { d: 'M 0 1 L 10 5 L 0 9 z', 'class': 'cm-arrow-dump' }));
    defs.appendChild(markerDump);

    var markerDark = sv('marker', { id: 'cmArrowDark', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
    markerDark.appendChild(sv('path', { d: 'M 0 1 L 10 5 L 0 9 z', 'class': 'cm-arrow-dark' }));
    defs.appendChild(markerDark);
    svgEl.appendChild(defs);

    svgEl.appendChild(sv('rect', { x: 0, y: 0, width: W, height: H, 'class': 'cm-frame-bg' }));
    svgEl.appendChild(sv('rect', { x: 10, y: 10, width: W - 20, height: H - 20, 'class': 'cm-frame-outer' }));
    svgEl.appendChild(sv('rect', { x: P, y: P, width: W - P * 2, height: H - P * 2, 'class': 'cm-frame-inner' }));

    var gridG = sv('g', { 'class': 'cm-layer-grid', 'aria-hidden': 'true' });
    var cols = (data.grid && data.grid.cols) || ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
    var rows = (data.grid && data.grid.rows) || ['1', '2', '3', '4', '5', '6', '7', '8'];
    var innerW = W - P * 2;
    var innerH = H - P * 2;
    var stepX = innerW / cols.length;
    var stepY = innerH / rows.length;

    each(cols, function (col, i) {
      var x0 = P + i * stepX;
      if (i > 0) gridG.appendChild(sv('line', { x1: x0.toFixed(1), y1: P, x2: x0.toFixed(1), y2: H - P, 'class': 'cm-grid-line' }));
      var cx = (x0 + stepX / 2).toFixed(1);
      gridG.appendChild(sv('text', { x: cx, y: 25, 'text-anchor': 'middle', 'class': 'cm-grid-tick' }, col));
      gridG.appendChild(sv('text', { x: cx, y: H - 15, 'text-anchor': 'middle', 'class': 'cm-grid-tick' }, col));
      if (i % 2 === 0) {
        gridG.appendChild(sv('rect', { x: x0.toFixed(1), y: P - 4, width: stepX.toFixed(1), height: 4, 'class': 'cm-border-block' }));
        gridG.appendChild(sv('rect', { x: x0.toFixed(1), y: H - P, width: stepX.toFixed(1), height: 4, 'class': 'cm-border-block' }));
      }
    });
    each(rows, function (row, j) {
      var y0 = P + j * stepY;
      if (j > 0) gridG.appendChild(sv('line', { x1: P, y1: y0.toFixed(1), x2: W - P, y2: y0.toFixed(1), 'class': 'cm-grid-line' }));
      var cy = (y0 + stepY / 2 + 3).toFixed(1);
      gridG.appendChild(sv('text', { x: 22, y: cy, 'text-anchor': 'middle', 'class': 'cm-grid-tick' }, row));
      gridG.appendChild(sv('text', { x: W - 22, y: cy, 'text-anchor': 'middle', 'class': 'cm-grid-tick' }, row));
      if (j % 2 === 1) {
        gridG.appendChild(sv('rect', { x: P - 4, y: y0.toFixed(1), width: 4, height: stepY.toFixed(1), 'class': 'cm-border-block' }));
        gridG.appendChild(sv('rect', { x: W - P, y: y0.toFixed(1), width: 4, height: stepY.toFixed(1), 'class': 'cm-border-block' }));
      }
    });
    svgEl.appendChild(gridG);

    var terrainG = sv('g', { 'class': 'cm-layer-terrain' });
    each(asList(geo.contours), function (d) {
      terrainG.appendChild(sv('path', { d: d, 'class': 'cm-contour' }));
    });
    if (geo.hillLabel) {
      terrainG.appendChild(sv('text', { x: geo.hillLabel.x, y: geo.hillLabel.y, 'class': 'cm-dist-code' }, geo.hillLabel.text));
    }

    if (geo.waterMain) {
      terrainG.appendChild(sv('path', { d: geo.waterMain, 'class': 'cm-water' }));
      terrainG.appendChild(sv('path', { d: geo.waterMain, fill: 'url(#cmPatWater)', opacity: '0.45' }));
    }
    if (geo.waterPort) {
      terrainG.appendChild(sv('path', { d: geo.waterPort, 'class': 'cm-water' }));
      terrainG.appendChild(sv('path', { d: geo.waterPort, fill: 'url(#cmPatWater)', opacity: '0.4' }));
    }
    each(asList(geo.bathymetry), function (d) {
      terrainG.appendChild(sv('path', { d: d, 'class': 'cm-bathy' }));
    });
    each(asList(geo.piers), function (d) {
      terrainG.appendChild(sv('path', { d: d, 'class': 'cm-pier' }));
    });
    each(asList(geo.waterLabels), function (wl) {
      var cls = 'cm-water-label' + (wl.big ? ' is-big' : '') + (wl.sub ? ' is-sub' : '');
      var attrs = { x: wl.x, y: wl.y, 'text-anchor': 'middle', 'class': cls };
      if (wl.rot) attrs.transform = 'rotate(' + wl.rot + ' ' + wl.x + ' ' + wl.y + ')';
      terrainG.appendChild(sv('text', attrs, wl.text));
    });
    svgEl.appendChild(terrainG);

    var distG = sv('g', { 'class': 'cm-layer-districts' });
    each(asList(data.districts), function (dist) {
      var isSel = sel.type === 'district' && sel.id === dist.id;
      var g = sv('g', {
        'class': 'cm-dist-group' + (isSel ? ' is-selected' : ''),
        tabindex: '0',
        role: 'button',
        'aria-label': dist.name
      });
      g.appendChild(sv('polygon', { points: dist.polygon, 'class': 'cm-dist tone-' + (dist.tone || 'old') }));
      if (dist.labelPos) {
        g.appendChild(sv('text', { x: dist.labelPos.x, y: dist.labelPos.y, 'text-anchor': 'middle', 'class': 'cm-dist-label' }, dist.shortName || dist.name));
        g.appendChild(sv('text', { x: dist.labelPos.x, y: dist.labelPos.y + 13, 'text-anchor': 'middle', 'class': 'cm-dist-code' }, dist.code));
      }
      bindSvgActivate(g, function () {
        state.mapSelected = { type: 'district', id: dist.id };
        renderCityMap();
      });
      distG.appendChild(g);
    });
    svgEl.appendChild(distG);

    var roadG = sv('g', { 'class': 'cm-layer-roads' });
    each(asList(geo.highways), function (hw) {
      roadG.appendChild(sv('path', { d: hw.d, 'class': 'cm-hwy-casing' }));
      roadG.appendChild(sv('path', { d: hw.d, 'class': 'cm-hwy-core' }));
    });
    if (ly.transit !== false) {
      each(asList(geo.rails), function (rl) {
        roadG.appendChild(sv('path', { d: rl.d, 'class': 'cm-rail' }));
        each(asList(rl.stations), function (st) {
          roadG.appendChild(sv('circle', { cx: st.x, cy: st.y, r: 3.2, 'class': 'cm-station' }));
          roadG.appendChild(sv('text', { x: st.x, y: st.y - 7, 'text-anchor': 'middle', 'class': 'cm-station-label' }, st.name));
        });
      });
      each(asList(geo.bridges), function (br) {
        var bw = br.name.length * 10 + 10;
        roadG.appendChild(sv('rect', { x: (br.x - bw / 2).toFixed(1), y: br.y - 8, width: bw, height: 15, rx: 1, 'class': 'cm-bridge-box' }));
        roadG.appendChild(sv('text', { x: br.x, y: br.y + 3, 'text-anchor': 'middle', 'class': 'cm-bridge-label' }, br.name));
      });
    }
    svgEl.appendChild(roadG);

    if (ly.grayZones !== false) {
      var gzG = sv('g', { 'class': 'cm-layer-grayzones' });
      each(asList(data.grayZones), function (gz) {
        var isSel = sel.type === 'grayZone' && sel.id === gz.id;
        var g = sv('g', {
          'class': 'cm-clickable cm-gz' + (isSel ? ' is-selected' : ''),
          tabindex: '0',
          role: 'button',
          'aria-label': gz.name
        });
        g.appendChild(sv('circle', { cx: gz.x, cy: gz.y, r: gz.r, fill: 'url(#cmPatGray)', 'class': 'cm-gray-fill' }));
        g.appendChild(sv('circle', { cx: gz.x, cy: gz.y, r: gz.r, 'class': 'cm-gray-ring' }));
        g.appendChild(sv('text', { x: gz.x, y: gz.y - 2, 'text-anchor': 'middle', 'class': 'cm-gray-label' }, gz.code));
        g.appendChild(sv('text', { x: gz.x, y: gz.y + 11, 'text-anchor': 'middle', 'class': 'cm-gray-sub' }, gz.name));
        bindSvgActivate(g, function () {
          state.mapSelected = { type: 'grayZone', id: gz.id };
          renderCityMap();
        });
        gzG.appendChild(g);
      });
      svgEl.appendChild(gzG);
    }

    if (ly.rivalries !== false) {
      var rvG = sv('g', { 'class': 'cm-layer-rivalries' });
      each(asList(data.rivalries), function (rv) {
        if ((rv.clearance || 1) > lv) return;
        var isDump = rv.kind === 'dump';
        var isDarkLine = rv.kind === 'darkline';
        var isSel = sel.type === 'rivalry' && sel.id === rv.id;
        var modCls = isDarkLine ? ' is-darkline' : (isDump ? ' is-dump' : '');
        var g = sv('g', {
          'class': 'cm-clickable cm-riv' + (isSel ? ' is-selected' : '') + modCls,
          tabindex: '0',
          role: 'button',
          'aria-label': rv.title
        });
        var pathAttrs = { d: rv.d, 'class': 'cm-riv-path' + modCls };
        if (isDump) {
          pathAttrs['marker-end'] = 'url(#cmArrowDump)';
        } else if (isDarkLine) {
          pathAttrs['marker-start'] = 'url(#cmArrowDark)';
          pathAttrs['marker-end'] = 'url(#cmArrowDark)';
        } else {
          pathAttrs['marker-start'] = 'url(#cmArrow)';
          pathAttrs['marker-end'] = 'url(#cmArrow)';
        }
        g.appendChild(sv('path', pathAttrs));
        g.appendChild(sv('path', { d: rv.d, 'class': 'cm-riv-hit' }));
        if (rv.labelPos) {
          var lw = rv.shortLabel.length * 10 + 16;
          g.appendChild(sv('rect', {
            x: (rv.labelPos.x - lw / 2).toFixed(1),
            y: rv.labelPos.y - 10,
            width: lw,
            height: 18,
            rx: 2,
            'class': 'cm-riv-pill' + modCls
          }));
          g.appendChild(sv('text', {
            x: rv.labelPos.x,
            y: rv.labelPos.y + 3,
            'text-anchor': 'middle',
            'class': 'cm-riv-text' + modCls
          }, rv.shortLabel));
        }
        bindSvgActivate(g, function () {
          state.mapSelected = { type: 'rivalry', id: rv.id };
          renderCityMap();
        });
        rvG.appendChild(g);
      });
      svgEl.appendChild(rvG);
    }

    if (ly.landmarks !== false) {
      var lmG = sv('g', { 'class': 'cm-layer-landmarks' });
      each(asList(data.landmarks), function (lm) {
        var isSel = sel.type === 'landmark' && sel.id === lm.id;
        var showDeep = dark || !!lm.hideLinksLv1 || (lm.clearance || 1) <= lv;
        var lmKind = (dark && lm.kindLv3) ? lm.kindLv3 : (lm.kind || 'life');
        var labelText = dark ? lm.nameLv3 : lm.nameLv1;
        var g = sv('g', {
          'class': 'cm-clickable cm-lm kind-' + lmKind + (isSel ? ' is-selected' : ''),
          transform: 'translate(' + lm.x + ' ' + lm.y + ')',
          'data-lod': String(lm.lodTier || 2),
          'data-id': lm.id,
          tabindex: '0',
          role: 'button',
          'aria-label': labelText
        });
        if (lmKind === 'intel') {
          g.appendChild(sv('polygon', { points: '0,-9 8,0 0,9 -8,0', 'class': 'cm-lm-shape kind-intel' }));
          g.appendChild(sv('circle', { cx: 0, cy: 0, r: 2.5, 'class': 'cm-lm-core-intel' }));
        } else if (lmKind === 'case') {
          g.appendChild(sv('polygon', { points: '0,-8 7,5 -7,5', 'class': 'cm-lm-shape kind-case' }));
        } else if (lmKind === 'liaison') {
          g.appendChild(sv('rect', { x: -5.5, y: -5.5, width: 11, height: 11, 'class': 'cm-lm-shape kind-liaison' }));
        } else {
          g.appendChild(sv('circle', { cx: 0, cy: 0, r: 5.5, 'class': 'cm-lm-shape kind-' + lmKind }));
        }
        g.appendChild(sv('text', {
          x: lm.labelDx || 12,
          y: lm.labelDy || 4,
          'text-anchor': lm.align || 'start',
          'class': 'cm-lm-label' + (showDeep ? '' : ' is-muted')
        }, labelText));
        bindSvgActivate(g, function () {
          state.mapSelected = { type: 'landmark', id: lm.id };
          renderCityMap();
        });
        lmG.appendChild(g);
      });
      svgEl.appendChild(lmG);
    }

    if (ly.hqs !== false) {
      var hqG = sv('g', { 'class': 'cm-layer-hqs' });
      each(asList(data.hqs), function (hq) {
        var isSel = sel.type === 'hq' && sel.id === hq.id;
        var isPri = !!hq.isPrimary;
        var g = sv('g', {
          'class': 'cm-clickable cm-hq' + (isPri ? ' is-primary' : '') + (isSel ? ' is-selected' : ''),
          transform: 'translate(' + hq.x + ' ' + hq.y + ')',
          tabindex: '0',
          role: 'button',
          'aria-label': dark ? hq.nameLv3 : hq.nameLv1
        });
        g.appendChild(sv('circle', { cx: 0, cy: 0, r: isPri ? 18 : 14, 'class': 'cm-hq-halo' + (isPri ? ' is-primary' : '') }));
        g.appendChild(sv('line', { x1: -11, y1: 0, x2: 11, y2: 0, 'class': 'cm-hq-cross' }));
        g.appendChild(sv('line', { x1: 0, y1: -11, x2: 0, y2: 11, 'class': 'cm-hq-cross' }));
        g.appendChild(sv('circle', { cx: 0, cy: 0, r: isPri ? 7.5 : 6, 'class': 'cm-hq-dot' + (isPri ? ' is-primary' : '') }));

        var codeLine = dark ? (hq.deptCode + ' · ' + hq.abbr) : (hq.abbr + ' · ' + hq.district);
        var subLine = dark ? hq.nameLv3.replace(/^SY-\d+\s*/, '') : hq.nameLv1.replace(/（[A-Z]+）$/, '');
        var tx = hq.labelDx || 16;
        var ty = hq.labelDy || 0;
        var tagW = Math.max(codeLine.length * 7.5, subLine.length * 10) + 18;
        g.appendChild(sv('rect', {
          x: tx,
          y: ty - 16,
          width: Math.min(212, Math.max(122, tagW)),
          height: 34,
          rx: 2,
          'class': 'cm-hq-tag' + (isPri ? ' is-primary' : '')
        }));
        g.appendChild(sv('text', { x: tx + 8, y: ty - 3, 'class': 'cm-hq-code' }, codeLine));
        g.appendChild(sv('text', { x: tx + 8, y: ty + 11, 'class': 'cm-hq-sub' }, subLine));

        bindSvgActivate(g, function () {
          state.mapSelected = { type: 'hq', id: hq.id };
          renderCityMap();
        });
        hqG.appendChild(g);
      });
      svgEl.appendChild(hqG);
    }

    var ornG = sv('g', { 'class': 'cm-layer-ornaments', 'aria-hidden': 'true' });
    ornG.appendChild(sv('rect', { x: 48, y: 48, width: 312, height: 56, rx: 1, 'class': 'cm-cartouche' }));
    ornG.appendChild(sv('line', { x1: 54, y1: 54, x2: 354, y2: 54, 'class': 'cm-frame-inner' }));
    ornG.appendChild(sv('text', { x: 62, y: 74, 'class': 'cm-cart-title' }, dark ? '汐川市全域沉余态势布防密图' : '汐川市全域行政区划测绘图'));
    ornG.appendChild(sv('text', { x: 62, y: 92, 'class': 'cm-cart-sub' }, dark ? 'UNRECONCILED // SY-01~04 EXPANDED 0904' : 'XICHUAN MUNICIPAL SURVEY // EXPANDED 0904'));

    var cx = W - 82, cy = 88;
    ornG.appendChild(sv('circle', { cx: cx, cy: cy, r: 24, 'class': 'cm-compass-line' }));
    ornG.appendChild(sv('circle', { cx: cx, cy: cy, r: 19, 'class': 'cm-compass-line', 'stroke-dasharray': '2 2' }));
    ornG.appendChild(sv('polygon', { points: cx + ',' + (cy - 22) + ' ' + (cx + 5) + ',' + cy + ' ' + cx + ',' + (cy - 4) + ' ' + (cx - 5) + ',' + cy, 'class': 'cm-compass-n' }));
    ornG.appendChild(sv('polygon', { points: cx + ',' + (cy + 22) + ' ' + (cx + 4) + ',' + cy + ' ' + cx + ',' + (cy + 4) + ' ' + (cx - 4) + ',' + cy, 'class': 'cm-compass-line' }));
    ornG.appendChild(sv('line', { x1: cx - 18, y1: cy, x2: cx + 18, y2: cy, 'class': 'cm-compass-line' }));
    ornG.appendChild(sv('text', { x: cx, y: cy - 27, 'text-anchor': 'middle', 'class': 'cm-compass-text' }, 'N'));

    var sx = W - 266, sy = H - 74;
    ornG.appendChild(sv('rect', { x: sx - 12, y: sy - 20, width: 228, height: 48, rx: 1, 'class': 'cm-cartouche' }));
    ornG.appendChild(sv('text', { x: sx, y: sy - 5, 'class': 'cm-cart-sub' }, txt(data.meta.scaleLabel)));
    ornG.appendChild(sv('rect', { x: sx, y: sy + 3, width: 32, height: 5, 'class': 'cm-scale-dark' }));
    ornG.appendChild(sv('rect', { x: sx + 32, y: sy + 3, width: 32, height: 5, 'class': 'cm-scale-light' }));
    ornG.appendChild(sv('rect', { x: sx + 64, y: sy + 3, width: 48, height: 5, 'class': 'cm-scale-dark' }));
    ornG.appendChild(sv('text', { x: sx, y: sy + 20, 'class': 'cm-cart-sub' }, '0'));
    ornG.appendChild(sv('text', { x: sx + 32, y: sy + 20, 'text-anchor': 'middle', 'class': 'cm-cart-sub' }, '3'));
    ornG.appendChild(sv('text', { x: sx + 64, y: sy + 20, 'text-anchor': 'middle', 'class': 'cm-cart-sub' }, '8'));
    ornG.appendChild(sv('text', { x: sx + 112, y: sy + 20, 'text-anchor': 'middle', 'class': 'cm-cart-sub' }, '15 km'));

    var stampTxt = lv >= 3 ? data.meta.stampLv3 : (lv === 2 ? data.meta.stampLv2 : data.meta.stampLv1);
    var stBox = sv('g', { transform: 'translate(' + (sx + 168) + ' ' + (sy + 4) + ') rotate(-7)' });
    stBox.appendChild(sv('rect', { x: -34, y: -14, width: 68, height: 24, rx: 1, 'class': 'cm-stamp-box' }));
    stBox.appendChild(sv('text', { x: 0, y: 2, 'text-anchor': 'middle', 'class': 'cm-stamp-text' }, stampTxt));
    ornG.appendChild(stBox);

    svgEl.appendChild(ornG);
    return svgEl;
  }

  function renderInspector(parent, data) {
    var dark = isDark();
    var sel = state.mapSelected;
    var item = findItem(data, sel);

    var box = el('aside', 'cm-inspector');
    box.appendChild(el('p', 'kicker', 'FIELD INSPECTOR // 测绘详档'));

    if (!item) {
      box.appendChild(el('p', 'cm-ins-empty', data.meta.inspectorEmpty));
      parent.appendChild(box);
      return;
    }

    var badgeMap = {
      hq: item.deptCode ? (item.deptCode + ' · ' + item.abbr) : 'HQ',
      landmark: '外勤地标 · LOD-' + (item.lodTier || 2),
      rivalry: item.kind === 'darkline' ? '跨区暗线' : (item.kind === 'dump' ? '跨区甩锅/暗渠' : '兄弟部互嫌'),
      grayZone: item.code || '外部灰区',
      district: item.code || '片区'
    };
    var headRow = el('div', 'cm-ins-top');
    headRow.appendChild(el('span', 'tl-badge ' + (sel.type === 'hq' || sel.type === 'rivalry' ? 'tl-badge--anchor' : 'tl-badge--module'), badgeMap[sel.type] || sel.type));
    if (item.district) headRow.appendChild(el('span', 'tl-badge', item.district));
    if (item.godotSceneTag && dark) headRow.appendChild(el('span', 'tl-badge', item.godotSceneTag));
    box.appendChild(headRow);

    var title = '';
    if (sel.type === 'hq') title = dark ? item.nameLv3 : item.nameLv1;
    else if (sel.type === 'landmark') title = dark ? item.nameLv3 : item.nameLv1;
    else title = item.title || item.name;
    box.appendChild(el('h3', 'cm-ins-title', title));

    if (sel.type === 'hq' && item.english) {
      box.appendChild(el('p', 'cm-ins-en', item.english));
    }

    var dl = el('dl', 'def-dl cm-ins-dl');
    function row(k, v) {
      if (!v) return;
      dl.appendChild(el('dt', null, k));
      dl.appendChild(el('dd', null, v));
    }

    if (sel.type === 'hq') {
      if (dark) row('对外马甲', item.nameLv1);
      row('驻地地址', item.address);
      row('邮政编码', item.postal);
      row('联系电话', item.phone);
      row('业务职能', dark ? item.roleLv3 : item.roleLv1);
      if (dark || item.deptCode !== 'SY-04') row('跨区关系', item.rivalryNote);
    } else if (sel.type === 'landmark') {
      row('所在位置', (!dark && item.addressLv1) ? item.addressLv1 : item.address);
      row('地点概况', dark ? item.descLv3 : item.descLv1);
      if (dark && item.godotSceneTag) row('场景键', item.godotSceneTag + '（Godot 4 预留）');
    } else if (sel.type === 'rivalry') {
      row('关系性质', item.shortLabel);
      row('关联解析', item.detail);
    } else if (sel.type === 'grayZone') {
      row('表层现状', item.descLv1);
      row('势力预留', dark ? item.descLv3 : '（切换至 Lv.2 及以上权限查看外部组织导入规划）');
    } else if (sel.type === 'district') {
      row('片区概览', dark ? item.descLv3 : item.descLv1);
    }
    box.appendChild(dl);

    var hideLinks = !!(item.hideLinksLv1 && !dark);
    var acts = el('div', 'cm-ins-acts');
    if (!hideLinks && item.charId && S.byId && S.byId(item.charId)) {
      var ch = S.byId(item.charId);
      var bCh = el('button', 'btn-line cm-ins-btn', '查看关联人物：' + S.displayName(ch));
      bCh.type = 'button';
      bCh.addEventListener('click', function () {
        if (S.setAppMode) S.setAppMode('archive', { noScroll: true });
        if (S.selectChar) S.selectChar(item.charId, false);
        var dz = $('dossier');
        if (dz && dz.scrollIntoView) dz.scrollIntoView({ behavior: S.reduced() ? 'auto' : 'smooth', block: 'start' });
      });
      acts.appendChild(bCh);
    }
    if (!hideLinks && item.cases && item.cases.length) {
      var tlCases = asList(S.TL && S.TL.cases);
      each(item.cases, function (cid) {
        var cObj = null;
        for (var ci = 0; ci < tlCases.length; ci++) {
          if (tlCases[ci].id === cid) { cObj = tlCases[ci]; break; }
        }
        if (cObj && (cObj.clearance || 1) > state.clearance) return;
        var bCase = el('button', 'btn-line cm-ins-btn', '关联案件 ' + cid);
        bCase.type = 'button';
        bCase.addEventListener('click', function () {
          state.tlFilter = 'all';
          if (!state.openTiers) state.openTiers = {};
          var tCode = (cObj && (cObj.tier || cObj.tierActual)) || cid.charAt(0) || 'G';
          state.openTiers[tCode] = true;
          state.openCases[cid] = true;
          if (S.setAppMode) S.setAppMode('archive', { noScroll: true });
          if (S.renderTimeline) S.renderTimeline();
          S.later(function () {
            var nd = document.getElementById('tl-case-' + cid);
            if (nd && nd.scrollIntoView) nd.scrollIntoView({ behavior: S.reduced() ? 'auto' : 'smooth', block: 'center' });
          }, 40);
        });
        acts.appendChild(bCase);
      });
    }
    if (acts.childNodes.length) box.appendChild(acts);

    var quick = el('div', 'cm-quick-list');
    quick.appendChild(el('p', 'cm-quick-title', '四司驻地快切（点击定位）'));
    var qBtns = el('div', 'cm-quick-btns');
    each(asList(data.hqs), function (hq) {
      var active = sel.type === 'hq' && sel.id === hq.id;
      var qb = el('button', 'btn-line cm-q-btn' + (hq.isPrimary ? ' is-primary' : ''), hq.deptCode + ' ' + hq.abbr);
      qb.type = 'button';
      qb.setAttribute('aria-pressed', String(active));
      qb.addEventListener('click', function () {
        state.mapSelected = { type: 'hq', id: hq.id };
        state.mapCamX = hq.x;
        state.mapCamY = hq.y;
        if (state.mapZoom < 1.45) state.mapZoom = 1.55;
        renderCityMap();
      });
      qBtns.appendChild(qb);
    });
    quick.appendChild(qBtns);
    box.appendChild(quick);

    parent.appendChild(box);
  }

  function syncPresetBtns() {
    var sec = $('cityMap');
    if (!sec) return;
    var btns = sec.querySelectorAll('.cm-preset-btn');
    each(btns, function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-preset') === (state.mapPreset || '')));
    });
  }

  function bindPanZoom(stage, svgNode, data) {
    if (mapDragCleanup) {
      mapDragCleanup();
      mapDragCleanup = null;
    }

    var vb = data.viewBox || { w: 1680, h: 1080, pad: 34 };
    var dragging = false;
    var startX = 0, startY = 0, origCamX = 0, origCamY = 0;
    var pinching = false;
    var pinchStartDist = 0, pinchStartZoom = 1;

    function touchDist(t1, t2) {
      var dx = t2.clientX - t1.clientX;
      var dy = t2.clientY - t1.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }

    function zoomAtPoint(clientX, clientY, nextZoom) {
      var rect = svgNode.getBoundingClientRect();
      var prevZoom = state.mapZoom;
      nextZoom = Math.max(0.95, Math.min(2.6, nextZoom));
      if (rect.width > 0 && rect.height > 0) {
        var relX = (clientX - rect.left) / rect.width - 0.5;
        var relY = (clientY - rect.top) / rect.height - 0.5;
        var worldOffsetX = relX * (vb.w / prevZoom);
        var worldOffsetY = relY * (vb.h / prevZoom);
        var nextOffsetX = relX * (vb.w / nextZoom);
        var nextOffsetY = relY * (vb.h / nextZoom);
        state.mapCamX += (worldOffsetX - nextOffsetX);
        state.mapCamY += (worldOffsetY - nextOffsetY);
      }
      state.mapZoom = nextZoom;
      state.mapPreset = '';
      syncPresetBtns();
      applyCameraToSvg(svgNode, data);
    }

    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var factor = e.deltaY < 0 ? 1.16 : 0.86;
      zoomAtPoint(e.clientX, e.clientY, state.mapZoom * factor);
    }, { passive: false });

    stage.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      dragging = true;
      dragMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      origCamX = state.mapCamX;
      origCamY = state.mapCamY;
      stage.classList.add('is-dragging');
    });

    function onMove(e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
      var rect = svgNode.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        var scaleX = (vb.w / state.mapZoom) / rect.width;
        var scaleY = (vb.h / state.mapZoom) / rect.height;
        state.mapCamX = origCamX - dx * scaleX;
        state.mapCamY = origCamY - dy * scaleY;
        state.mapPreset = '';
        syncPresetBtns();
        applyCameraToSvg(svgNode, data);
      }
    }

    function onUp() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      window.setTimeout(function () { dragMoved = false; }, 30);
    }

    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) {
        pinching = false;
        dragging = true;
        dragMoved = false;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        origCamX = state.mapCamX;
        origCamY = state.mapCamY;
      } else if (e.touches.length === 2) {
        dragging = false;
        pinching = true;
        dragMoved = true;
        pinchStartDist = touchDist(e.touches[0], e.touches[1]) || 1;
        pinchStartZoom = state.mapZoom;
      }
    }, { passive: true });

    stage.addEventListener('touchmove', function (e) {
      if (pinching && e.touches.length === 2) {
        e.preventDefault();
        var dist = touchDist(e.touches[0], e.touches[1]);
        var midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        var midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        zoomAtPoint(midX, midY, pinchStartZoom * (dist / pinchStartDist));
      } else if (dragging && e.touches.length === 1) {
        var dx = e.touches[0].clientX - startX;
        var dy = e.touches[0].clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          dragMoved = true;
          e.preventDefault();
          var rect = svgNode.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            var scaleX = (vb.w / state.mapZoom) / rect.width;
            var scaleY = (vb.h / state.mapZoom) / rect.height;
            state.mapCamX = origCamX - dx * scaleX;
            state.mapCamY = origCamY - dy * scaleY;
            state.mapPreset = '';
            syncPresetBtns();
            applyCameraToSvg(svgNode, data);
          }
        }
      }
    }, { passive: false });

    stage.addEventListener('touchend', function (e) {
      if (e.touches.length === 0) {
        dragging = false;
        pinching = false;
        window.setTimeout(function () { dragMoved = false; }, 40);
      } else if (e.touches.length === 1 && pinching) {
        pinching = false;
        dragging = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        origCamX = state.mapCamX;
        origCamY = state.mapCamY;
      }
    }, { passive: true });

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    mapDragCleanup = function () {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }

  function renderCityMap() {
    var sec = $('cityMap');
    if (!sec) return;
    clear(sec);
    var data = getMapData();
    if (!data.meta) return;
    ensureMapState();

    var dark = isDark();
    var vb = data.viewBox || { w: 1680, h: 1080, pad: 34 };

    var head = el('div', 'cm-head');
    var hm = el('div', 'cm-head-main');
    hm.appendChild(el('p', 'kicker', data.meta.kicker));
    hm.appendChild(el('h2', 'panel-title', dark ? data.meta.titleLv3 : data.meta.titleLv1));
    hm.appendChild(el('p', 'panel-sub', dark ? data.meta.subLv3 : data.meta.subLv1));
    head.appendChild(hm);

    var hActs = el('div', 'cm-head-actions');
    var zGrp = el('div', 'cm-zoom-group');

    var zOut = el('button', 'btn-line cm-z-btn', '－');
    zOut.type = 'button';
    zOut.title = '缩小视野';
    zOut.addEventListener('click', function () {
      state.mapZoom = Math.max(0.95, state.mapZoom * 0.8);
      state.mapPreset = '';
      syncPresetBtns();
      applyCameraToSvg(svgNode, data);
    });
    zGrp.appendChild(zOut);

    var zIn = el('button', 'btn-line cm-z-btn', '＋');
    zIn.type = 'button';
    zIn.title = '放大视野';
    zIn.addEventListener('click', function () {
      state.mapZoom = Math.min(2.6, state.mapZoom * 1.25);
      state.mapPreset = '';
      syncPresetBtns();
      applyCameraToSvg(svgNode, data);
    });
    zGrp.appendChild(zIn);

    var zRst = el('button', 'btn-line cm-z-btn', data.meta.resetViewBtn || '重置全景');
    zRst.type = 'button';
    zRst.addEventListener('click', function () {
      state.mapZoom = 1.0;
      state.mapCamX = vb.w / 2;
      state.mapCamY = vb.h / 2;
      state.mapPreset = 'all';
      syncPresetBtns();
      applyCameraToSvg(svgNode, data);
    });
    zGrp.appendChild(zRst);

    var lodBtn = el('button', 'btn-line cm-z-btn', state.mapShowAllLod ? 'LOD：全显' : 'LOD：自动分级');
    lodBtn.type = 'button';
    lodBtn.setAttribute('aria-pressed', String(state.mapShowAllLod));
    lodBtn.addEventListener('click', function () {
      state.mapShowAllLod = !state.mapShowAllLod;
      renderCityMap();
    });
    zGrp.appendChild(lodBtn);
    hActs.appendChild(zGrp);

    var expBtn = el('button', 'btn-line cm-exp-btn', data.meta.exportBtn);
    expBtn.type = 'button';
    hActs.appendChild(expBtn);

    var backBtn = el('button', 'btn-quiet cm-back-btn', '返回档案');
    backBtn.type = 'button';
    backBtn.addEventListener('click', function () {
      if (S.setAppMode) S.setAppMode('archive');
    });
    hActs.appendChild(backBtn);
    head.appendChild(hActs);
    sec.appendChild(head);

    var presets = asList(data.presets);
    if (presets.length) {
      var pBar = el('div', 'cm-preset-bar');
      pBar.setAttribute('role', 'group');
      pBar.appendChild(el('span', 'cm-preset-label', '板块快切：'));
      each(presets, function (pr) {
        var pb = el('button', 'btn-line cm-preset-btn', pr.label);
        pb.type = 'button';
        pb.setAttribute('data-preset', pr.id);
        pb.setAttribute('aria-pressed', String(state.mapPreset === pr.id));
        pb.addEventListener('click', function () {
          state.mapCamX = pr.x;
          state.mapCamY = pr.y;
          state.mapZoom = pr.zoom;
          state.mapPreset = pr.id;
          syncPresetBtns();
          applyCameraToSvg(svgNode, data);
        });
        pBar.appendChild(pb);
      });
      sec.appendChild(pBar);
    }

    var lyBar = el('div', 'cm-layer-bar');
    lyBar.setAttribute('role', 'group');
    each(asList(data.layers), function (ly) {
      var on = state.mapLayers[ly.id] !== false;
      var lb = el('button', 'dim-btn cm-layer-btn', ly.label);
      lb.type = 'button';
      lb.setAttribute('aria-pressed', String(on));
      lb.addEventListener('click', function () {
        state.mapLayers[ly.id] = !on;
        renderCityMap();
      });
      lyBar.appendChild(lb);
    });
    sec.appendChild(lyBar);

    var board = el('div', 'cm-board');
    var stage = el('div', 'cm-stage cm-stage--panzoom');
    var canvas = el('div', 'cm-canvas cm-canvas--panzoom');
    var svgNode = buildMapSvg(data);
    canvas.appendChild(svgNode);
    stage.appendChild(canvas);

    var hud = el('div', 'cm-hud', '');
    hud.id = 'cmHud';
    stage.appendChild(hud);
    board.appendChild(stage);

    bindPanZoom(stage, svgNode, data);
    applyCameraToSvg(svgNode, data);

    expBtn.addEventListener('click', function () {
      downloadSvg(svgNode, dark, data);
    });

    renderInspector(board, data);
    sec.appendChild(board);

    sec.appendChild(el('p', 'cm-footnote', data.meta.coordNote));
  }

  S.renderCityMap = renderCityMap;
})(window.SY04);

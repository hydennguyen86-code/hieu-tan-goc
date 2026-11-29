(function (root) {
  'use strict';
  var KL = root.KL;
  var SOURCE_X = 90, BLOCK_X = 290, CENTER_Y = 146, BLOCK_HALF = 32;
  var NEAR = 420, FAR = 555;
  var SOURCE_SIZES = { point: 0, wide: 40 };
  var BLOCK = '#334155', INK = '#172554', UMBRA = '#1e293b', PENUMBRA = '#93c5fd', LIT = '#fef3c7';

  function project(start, edge, screenX) {
    return start + (edge - start) * (screenX - SOURCE_X) / (BLOCK_X - SOURCE_X);
  }

  // Straight rays from a centered line source past an opaque segment.
  function shadow(halfSource, screenX) {
    return {
      outer: project(-halfSource, BLOCK_HALF, screenX),
      inner: Math.max(0, project(halfSource, BLOCK_HALF, screenX))
    };
  }

  function observatory(host, ctx) {
    var S = KL.svg, ui = KL.ui, el = S.el, h = ui.h, bi = ui.bi;
    var size = 'point', screen = FAR, viewed = new Set(), lastObservation;
    var svg = S.create(640, 302, { alt: { vi: 'Mặt cắt của vùng bóng trên màn', en: 'Cross-section of the shadow on a screen' } });
    var scene = el('g'), out = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'observation' });
    var marker = S.arrowMarker(svg, '#9a3412');
    svg.appendChild(scene);

    function button(role, value, label, click) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, 'data-value': value, onclick: click }, bi(label));
    }
    var point = button('light-source', 'point', { vi: 'Nguồn điểm', en: 'Point source' }, function () { size = 'point'; draw(); });
    var wide = button('light-source', 'wide', { vi: 'Nguồn rộng', en: 'Wide source' }, function () { size = 'wide'; draw(); });
    var near = button('shadow-screen', 'near', { vi: 'Màn gần', en: 'Near screen' }, function () { screen = NEAR; draw(); });
    var far = button('shadow-screen', 'far', { vi: 'Màn xa', en: 'Far screen' }, function () { screen = FAR; draw(); });

    function group(label, controls) {
      return h('div.wk-group', null, [bi(label, 'p', 'wk-label'), h('div.wk-seg', null, controls)]);
    }
    function add(tag, attrs) { scene.appendChild(el(tag, attrs)); }
    function label(x, y, vi, en) {
      scene.appendChild(S.biText(x, y, { vi: vi, en: en }, { size: 15, fill: INK, weight: 700 }));
    }
    function line(x1, y1, x2, y2, attrs) {
      add('line', Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2 }, attrs));
    }
    function ray(sourceY, edgeY) {
      var endY = project(sourceY, edgeY, screen);
      var midX = (SOURCE_X + BLOCK_X) / 2;
      var midY = CENTER_Y + (sourceY + edgeY) / 2;
      var rayStyle = { stroke: '#9a3412', 'stroke-width': 1.6 };
      line(SOURCE_X, CENTER_Y + sourceY, screen, CENTER_Y + endY, rayStyle);
      line(SOURCE_X, CENTER_Y + sourceY, midX, midY, Object.assign({ 'marker-end': marker }, rayStyle));
    }
    function polygon(half, fill, opacity) {
      add('polygon', { points: [
        [BLOCK_X, CENTER_Y - BLOCK_HALF], [screen, CENTER_Y - half],
        [screen, CENTER_Y + half], [BLOCK_X, CENTER_Y + BLOCK_HALF]
      ].map(function (p) { return p.join(','); }).join(' '), fill: fill, opacity: opacity });
    }
    function screenLine(from, to, color) {
      line(screen, CENTER_Y + from, screen, CENTER_Y + to, { stroke: color, 'stroke-width': 16 });
    }
    function updateAlt() { svg.setAttribute('aria-label', KL.i18n.plain(lastObservation)); }

    function draw() {
      var halfSource = SOURCE_SIZES[size], edges = shadow(halfSource, screen);
      S.clear(scene);
      add('rect', { width: 640, height: 302, rx: 12, fill: '#f8fafc' });
      polygon(edges.outer, PENUMBRA, 0.68);
      polygon(edges.inner, UMBRA, 0.88);
      [-BLOCK_HALF, BLOCK_HALF].forEach(function (edge) {
        ray(-halfSource, edge);
        if (halfSource) ray(halfSource, edge);
      });
      line(BLOCK_X, CENTER_Y - BLOCK_HALF, BLOCK_X, CENTER_Y + BLOCK_HALF, { stroke: BLOCK, 'stroke-width': 12 });
      if (halfSource) line(SOURCE_X, CENTER_Y - halfSource, SOURCE_X, CENTER_Y + halfSource, { stroke: '#b45309', 'stroke-width': 9, 'stroke-linecap': 'round' });
      else add('circle', { cx: SOURCE_X, cy: CENTER_Y, r: 6, fill: '#b45309' });
      screenLine(-117, 117, LIT);
      screenLine(-edges.outer, edges.outer, PENUMBRA);
      screenLine(-edges.inner, edges.inner, UMBRA);
      add('rect', { x: screen - 8, y: CENTER_Y - 117, width: 16, height: 234, fill: 'none', stroke: BLOCK, 'stroke-width': 2 });
      label(SOURCE_X, 275, 'Nguồn sáng', 'Light source');
      label(BLOCK_X, 275, 'Vật chắn', 'Opaque blocker');
      label(screen, 275, 'Màn', 'Screen');
      point.setAttribute('aria-pressed', String(size === 'point'));
      wide.setAttribute('aria-pressed', String(size === 'wide'));
      near.setAttribute('aria-pressed', String(screen === NEAR));
      far.setAttribute('aria-pressed', String(screen === FAR));

      lastObservation = halfSource
        ? { vi: 'Nguồn rộng. Vùng tối ở giữa, vùng nửa tối ở hai bên. Màn ' + (screen === NEAR ? 'gần.' : 'xa.'),
          en: 'Wide source. Full shadow at the centre, partial shadow on both sides. ' + (screen === NEAR ? 'Near screen.' : 'Far screen.') }
        : { vi: 'Nguồn điểm. Bóng có rìa rõ trong mô hình. Màn ' + (screen === NEAR ? 'gần.' : 'xa.'),
          en: 'Point source. The shadow has a sharp edge in this model. ' + (screen === NEAR ? 'Near screen.' : 'Far screen.') };
      updateAlt();
      ui.clear(out).appendChild(bi(lastObservation));
      viewed.add(size + ':' + screen);
      if (viewed.has('point:' + FAR) && viewed.has('wide:' + FAR)) ctx.done('compare-source');
      if (viewed.has('wide:' + NEAR) && viewed.has('wide:' + FAR)) ctx.done('compare-screen');
    }

    host.appendChild(h('div.wk-controls', null, [
      group({ vi: 'Bề rộng nguồn', en: 'Source width' }, [point, wide]),
      group({ vi: 'Vị trí màn', en: 'Screen position' }, [near, far])
    ]));
    host.appendChild(svg);
    host.appendChild(h('div.wk-readout', null, [
      bi({ vi: 'Kem: sáng', en: 'Cream: fully lit' }, 'span', 'wk-value'),
      bi({ vi: 'Xanh nhạt: vùng nửa tối', en: 'Light blue: partial shadow' }, 'span', 'wk-value'),
      bi({ vi: 'Xanh đậm: vùng tối', en: 'Dark blue: full shadow' }, 'span', 'wk-value')
    ]));
    host.appendChild(out);
    draw();
    ctx.onLang(updateAlt);
  }

  observatory.model = { project: project, shadow: shadow };
  KL.registerWidget('p7-light-shadow/shadow-lab', observatory);
})(typeof window !== 'undefined' ? window : globalThis);

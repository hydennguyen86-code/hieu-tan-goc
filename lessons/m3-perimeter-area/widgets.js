/* [Sonnet-B] m3-perimeter-area widgets: "rect-lab" = drag a rectangle on a 1 cm grid; see the border (perimeter) and the squares inside (area);
 * "rope" mode keeps the perimeter at 12 cm. Pure model: KL.widgets['m3-perimeter-area/rect-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    MAX: 10,
    ROPE: 12,
    /** Perimeter = length of the border = (long side + short side) x 2. */
    perimeter: function (w, h) { return (w + h) * 2; },
    /** Area = number of unit squares that cover the inside. */
    area: function (w, h) { return w * h; },
    /** The unit squares themselves (as [col,row] pairs) - counting them gives the area. */
    cells: function (w, h) { var out = [], r, c; for (r = 0; r < h; r++) for (c = 0; c < w; c++) out.push([c, r]); return out; },
    /** Unit edges along the border, walked once around. */
    borderEdges: function (w, h) { return w + h + w + h; },
    isSquare: function (w, h) { return w === h; },
    /** All rectangles (w <= h, whole numbers) with the given perimeter. */
    sameBorder: function (P) {
      var out = [], w;
      for (w = 1; w <= P / 2 - 1; w++) { var h = P / 2 - w; if (w <= h) out.push({ w: w, h: h, area: w * h }); }
      return out;
    },
    /** All rectangles (w <= h, sides up to MAX) with the given area. */
    sameArea: function (A) {
      var out = [], w, h;
      for (w = 1; w <= model.MAX; w++) for (h = w; h <= model.MAX; h++) if (w * h === A) out.push({ w: w, h: h, perimeter: model.perimeter(w, h) });
      return out;
    },
    ropeWidths: function () { var a = [], i; for (i = 1; i < model.ROPE / 2; i++) a.push(i); return a; }
  };

  function rectLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { mode: 'free', w: 4, h: 3, tried: {}, changed: false };
    var CELL = 24, X0 = 52, Y0 = 46;   // labels are size 30 (about 15px on a phone): the grid leaves room for them
    KL.ui.addStyle('m3-perimeter-area', '.pa-lab .wk-seg button{min-height:46px}.pa-pane[hidden]{display:none}.pa-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}.pa-log{margin:.2rem 0 0;padding-left:1.3rem;font-weight:700;font-size:.9rem;min-height:1.4rem}');
    var wrap = h('div.pa-lab');
    host.appendChild(wrap);

    var svg = S.create(640, 340, { alt: { vi: 'Hình chữ nhật trên lưới ô vuông 1 cm', en: 'A rectangle on a 1 cm square grid' } });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var log = h('ol.pa-log', { 'data-role': 'log' });

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }
    function range(label, role, get, set) {
      var input = h('input.wk-range', { type: 'range', min: 1, max: model.MAX, step: 1, value: get(), 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      var val = h('span.wk-value', { 'data-role': role + '-out' }, String(get()));
      input.addEventListener('input', function () { set(parseInt(input.value, 10)); });
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), h('div', { style: 'display:flex;gap:.5rem;align-items:center' }, [input, val])]), input: input, val: val };
    }

    var modeSeg = seg({ vi: 'Chế độ', en: 'Mode' }, [
      { value: 'free', label: { vi: 'Tự kéo hình', en: 'Drag freely' } },
      { value: 'rope', label: { vi: 'Sợi dây 12 cm', en: '12 cm rope' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; if (v === 'rope') { st.w = 3; st.h = 3; } updateModeUi(); render(); }, 'mode');
    var wR = range({ vi: 'Cạnh ngang (ô)', en: 'Horizontal side (squares)' }, 'w', function () { return st.w; }, function (v) { st.w = v; st.changed = true; render(); });
    var hR = range({ vi: 'Cạnh dọc (ô)', en: 'Vertical side (squares)' }, 'h', function () { return st.h; }, function (v) { st.h = v; st.changed = true; render(); });
    var ropeSeg = seg({ vi: 'Cạnh ngang của hình', en: 'Horizontal side of the shape' }, model.ropeWidths().map(function (n) { return { value: n, label: n + ' cm' }; }),
      function () { return st.w; }, function (v) { st.w = v; st.h = model.ROPE / 2 - v; tryRope(); render(); }, 'rope-w');
    var freeBox = h('div.pa-row', null, [wR.node, hR.node]);
    var ropeBox = h('div.pa-row', null, [ropeSeg.node]);
    var logBox = h('div.wk-group.pa-row', null, [bi({ vi: 'Sổ ghi các hình làm từ sợi dây 12 cm', en: 'Notebook: shapes made with the 12 cm rope' }, 'span', 'wk-label'), log]);

    wrap.appendChild(h('div.wk-controls', null, [modeSeg.node]));
    var dyn = el('g');
    var handle = el('circle', { cx: X0, cy: Y0, r: 15, fill: '#f59e0b', stroke: '#9a3412', 'stroke-width': 4, 'data-role': 'handle', role: 'slider', 'aria-label': 'resize' });
    svg.appendChild(dyn); svg.appendChild(handle);
    S.drag(svg, handle, {
      move: function (p) { if (st.mode !== 'free') return; st.w = Math.max(1, Math.min(model.MAX, Math.round((p.x - X0) / CELL))); st.h = Math.max(1, Math.min(model.MAX, Math.round((p.y - Y0) / CELL))); st.changed = true; render(); },
      key: function (dx, dy) { if (st.mode !== 'free') return; st.w = Math.max(1, Math.min(model.MAX, st.w + dx)); st.h = Math.max(1, Math.min(model.MAX, st.h + dy)); st.changed = true; render(); }
    });
    wrap.appendChild(svg);
    wrap.appendChild(freeBox); wrap.appendChild(ropeBox); wrap.appendChild(logBox);
    wrap.appendChild(out); wrap.appendChild(msg);

    function updateModeUi() { freeBox.hidden = st.mode !== 'free'; ropeBox.hidden = st.mode !== 'rope'; logBox.hidden = st.mode !== 'rope'; ropeSeg.redraw(); }
    function tryRope() {
      var key = Math.min(st.w, st.h) + 'x' + Math.max(st.w, st.h);
      if (!st.tried[key]) {
        st.tried[key] = model.area(st.w, st.h);
        var row = h('li', null, bi({ vi: st.w + ' cm × ' + st.h + ' cm: diện tích ' + st.tried[key] + ' cm²', en: st.w + ' cm × ' + st.h + ' cm: area ' + st.tried[key] + ' cm²' }));
        log.insertBefore(row, log.firstChild);
      }
      if (Object.keys(st.tried).length >= 3) ctx.done('rope');
    }

    function render() {
      var w = st.w, hh = st.h, P = model.perimeter(w, hh), A = model.area(w, hh);
      if (st.mode === 'free') {
        wR.input.value = w; hR.input.value = hh; wR.val.textContent = String(w); hR.val.textContent = String(hh);
        if (st.changed && A >= 6) ctx.done('area');
        if (st.changed && w === hh && w >= 2) ctx.done('square');
      }
      S.clear(dyn);
      // faint grid
      var i;
      for (i = 0; i <= model.MAX; i++) {
        dyn.appendChild(el('line', { x1: X0 + i * CELL, y1: Y0, x2: X0 + i * CELL, y2: Y0 + model.MAX * CELL, stroke: '#e2e8f0', 'stroke-width': 2 }));
        dyn.appendChild(el('line', { x1: X0, y1: Y0 + i * CELL, x2: X0 + model.MAX * CELL, y2: Y0 + i * CELL, stroke: '#e2e8f0', 'stroke-width': 2 }));
      }
      model.cells(w, hh).forEach(function (c) {
        dyn.appendChild(el('rect', { x: X0 + c[0] * CELL, y: Y0 + c[1] * CELL, width: CELL, height: CELL, fill: '#ddd6fe', stroke: '#7c3aed', 'stroke-width': 2 }));
      });
      dyn.appendChild(el('rect', { x: X0, y: Y0, width: w * CELL, height: hh * CELL, fill: 'none', stroke: '#ea580c', 'stroke-width': 7, 'stroke-linejoin': 'round', 'pointer-events': 'none' }));
      // side labels
      dyn.appendChild(el('text', { x: X0 + w * CELL / 2, y: Y0 - 12, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#c2410c', text: w + ' cm' }));
      var ly = Y0 + hh * CELL / 2;   // the vertical side is labelled on the left, written upwards, so it never runs into the panel
      dyn.appendChild(el('text', { x: X0 - 14, y: ly, transform: 'rotate(-90 ' + (X0 - 14) + ' ' + ly + ')', 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#c2410c', text: hh + ' cm' }));
      // right panel
      var tx = 468;
      dyn.appendChild(S.biText(tx, 60, { vi: 'Chu vi (viền cam)', en: 'Perimeter (orange border)' }, { size: 30, weight: 800, fill: '#c2410c' }));
      dyn.appendChild(S.biText(tx, 134, { vi: '(' + w + ' + ' + hh + ') × 2 = ' + P + ' cm', en: '(' + w + ' + ' + hh + ') × 2 = ' + P + ' cm' }, { size: 30, weight: 800, fill: '#c2410c' }));
      dyn.appendChild(S.biText(tx, 206, { vi: 'Diện tích (ô tím)', en: 'Area (purple squares)' }, { size: 30, weight: 800, fill: '#6d28d9' }));
      dyn.appendChild(S.biText(tx, 280, { vi: w + ' × ' + hh + ' = ' + A + ' cm²', en: w + ' × ' + hh + ' = ' + A + ' cm²' }, { size: 30, weight: 800, fill: '#6d28d9' }));
      handle.setAttribute('cx', X0 + w * CELL); handle.setAttribute('cy', Y0 + hh * CELL); handle.style.display = st.mode === 'free' ? '' : 'none';
      // readout + message
      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Chu vi: ' + P + ' cm', en: 'Perimeter: ' + P + ' cm' }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Diện tích: ' + A + ' cm²', en: 'Area: ' + A + ' cm²' }, 'span', 'wk-value'));
      out.appendChild(bi({ vi: 'Mỗi ô: 1 cm × 1 cm', en: 'Each square: 1 cm × 1 cm' }, 'span', 'wk-value'));
      var m;
      if (st.mode === 'rope') {
        var areas = Object.keys(st.tried).map(function (k) { return st.tried[k]; }), distinct = areas.filter(function (a, i2) { return areas.indexOf(a) === i2; });
        m = distinct.length >= 2
          ? { vi: 'Sợi dây vẫn dài 12 cm (chu vi ' + P + ' cm), nhưng diện tích thì khác nhau! Hình càng gần hình vuông thì diện tích càng lớn.', en: 'The rope is still 12 cm (perimeter ' + P + ' cm), but the areas differ! The closer to a square, the bigger the area.' }
          : { vi: 'Sợi dây dài 12 cm uốn thành hình chữ nhật. Hãy thử các chiều dài khác nhau và xem diện tích.', en: 'A 12 cm rope is bent into a rectangle. Try different lengths and watch the area.' };
      } else if (w === hh) m = { vi: 'Đây là hình vuông: 4 cạnh bằng nhau. Chu vi = ' + w + ' × 4 = ' + P + ' cm.', en: 'This is a square: 4 equal sides. Perimeter = ' + w + ' × 4 = ' + P + ' cm.' };
      else m = { vi: 'Có ' + hh + ' hàng, mỗi hàng ' + w + ' ô tím, nên diện tích là ' + w + ' × ' + hh + ' = ' + A + ' cm². Đường cam đi một vòng, qua 2 cạnh dài và 2 cạnh rộng.', en: 'There are ' + hh + ' rows of ' + w + ' purple squares, so the area is ' + w + ' × ' + hh + ' = ' + A + ' cm². The orange path goes round once: 2 long sides and 2 short sides.' };
      KL.ui.clear(msg).appendChild(bi(m));
    }
    updateModeUi();
    render();
    return { destroy: function () {} };
  }
  rectLab.model = model;

  KL.registerWidget('m3-perimeter-area/rect-lab', rectLab);
})(typeof window !== 'undefined' ? window : globalThis);

/* [Qoder-dot10] m7-triangle-medians-bisectors widgets.
 *
 * "m7-triangle-medians-bisectors/median-bisector-lab" (phòng thí nghiệm hai điểm cùng tên):
 *   Tam giác ABC với B(0,0), C(9,0) cố định, đỉnh A kéo được (bám lưới 0,5). Hai chế độ:
 *     - 'median'  : ba ĐƯỜNG TRUNG TUYẾN. Chân của mỗi đường là midpoint(đỉnh, cạnh đối) — tính lại MỖI LƯT kéo,
 *                   nên bất biến "M là trung điểm BC" luôn đúng với hình đang vẽ. Điểm đồng quy G = centroid.
 *                   Bảng số hiện GA/MA, GB/NB, GC/PC (luôn = 2/3 ≈ 0,667) và AG : GM = 2 : 1.
 *     - 'bisector': ba ĐƯỜNG PHÂN GIÁC. Chân phân giác = bisectorFoot (tỉ lệ hai cạnh kề), điểm đồng quy I = incenter.
 *                   Bảng số hiện khoảng cách từ I tới ba cạnh (luôn bằng nhau) và |G − I|.
 *   Nút "So sánh hai điểm" vẽ cả G và I trên cùng hình kèm đoạn GI, để con thấy trọng tâm KHÁC giao điểm phân giác.
 *   Mọi toạ độ do model tính; phần tử vẽ chỉ đọc model.triangle + model.layout.
 * Pure model (no DOM) is exposed as KL.widgets['m7-triangle-medians-bisectors/median-bisector-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var EPS = 1e-9;

  /* ---------- pure geometry (model axes: y up, unit = "cm") ---------- */
  var model = {
    W: 640, H: 430, GRID: 0.5, SPAN: 470, MARGIN: 60,
    /* A is clamped so the triangle stays a real triangle with room for labels */
    AX: [-1, 10], AY: [1, 8],
    B: { x: 0, y: 0 }, C: { x: 9, y: 0 },
    MODES: ['median', 'bisector'],
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); },
    /* apex of the equilateral triangle on BC = 9: (4,5 ; 9·√3/2). Not on the 0,5 grid, so it is a magnet point:
     * within a quarter of a grid step it wins over the grid (otherwise "Make it equilateral" snapped to (4,5 ; 8)). */
    EQ: { x: 4.5, y: 9 * Math.sqrt(3) / 2 },
    snap: function (P) {
      var g = model.GRID, Q = { x: model.clamp(P.x, model.AX[0], model.AX[1]), y: model.clamp(P.y, model.AY[0], model.AY[1]) };
      if (Math.abs(Q.x - model.EQ.x) <= g / 4 && Math.abs(Q.y - model.EQ.y) <= g / 4) return { x: model.EQ.x, y: model.EQ.y };
      return { x: Math.round(Q.x / g) * g, y: Math.round(Q.y / g) * g };
    },
    midpoint: function (P, Q) { return { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 }; },
    dist: function (P, Q) { return Math.sqrt(Math.pow(P.x - Q.x, 2) + Math.pow(P.y - Q.y, 2)); },
    /** cross product (Q-P) x (R-P): sign tells which side of line PQ the point R lies on. */
    cross: function (P, Q, R) { return (Q.x - P.x) * (R.y - P.y) - (Q.y - P.y) * (R.x - P.x); },
    dot: function (P, Q, R) { return (Q.x - P.x) * (R.x - P.x) + (Q.y - P.y) * (R.y - P.y); },
    distToLine: function (P, U, V) { return Math.abs(model.cross(U, V, P)) / model.dist(U, V); },
    centroid: function (A, B, C) { return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }; },
    sides: function (A, B, C) { return { a: model.dist(B, C), b: model.dist(C, A), c: model.dist(A, B) }; },
    /** Incenter = (a*A + b*B + c*C) / (a + b + c), a = |BC| opposite A. */
    incenter: function (A, B, C) {
      var s = model.sides(A, B, C), p = s.a + s.b + s.c;
      return { x: (s.a * A.x + s.b * B.x + s.c * C.x) / p, y: (s.a * A.y + s.b * B.y + s.c * C.y) / p };
    },
    /** Where the internal bisector from V meets the line UX. Angle-bisector theorem: WU / WX = |VU| / |VX|,
     *  so the weight of U is |VU| measured from U's own side: W = U + t*(X - U), t = |VU| / (|VU| + |VX|). */
    bisectorFoot: function (V, U, X) {
      var dU = model.dist(V, U), dX = model.dist(V, X), t = dU / (dU + dX);
      return { x: U.x + (X.x - U.x) * t, y: U.y + (X.y - U.y) * t };
    },
    /** A median from A to midpoint M is split by the centroid G in the ratio 2 : 1 from the vertex. */
    medianSplit: function (A, M, G) {
      var GA = model.dist(A, G), GM = model.dist(G, M), MA = model.dist(A, M);
      return { GA: GA, GM: GM, MA: MA, fromVertex: MA ? GA / MA : 0, fromMid: MA ? GM / MA : 0 };
    },
    ratio: function (P, Q, R) { var PR = model.dist(P, R); return PR ? model.dist(P, Q) / PR : 0; },
    isInside: function (P, A, B, C) {
      var c1 = model.cross(A, B, P), c2 = model.cross(B, C, P), c3 = model.cross(C, A, P);
      var pos = c1 > EPS && c2 > EPS && c3 > EPS, neg = c1 < -EPS && c2 < -EPS && c3 < -EPS;
      return pos || neg;
    },
    samePoint: function (P, Q, tol) {
      var t = tol === undefined ? 1e-6 : tol;
      return Math.abs(P.x - Q.x) <= t && Math.abs(P.y - Q.y) <= t;
    },
    /** Everything the drawing and the tests need, derived from A only. */
    triangle: function (A) {
      var B = model.B, C = model.C;
      A = model.snap(A);
      var M = model.midpoint(B, C), N = model.midpoint(C, A), P = model.midpoint(A, B);
      var D = model.bisectorFoot(A, B, C), E = model.bisectorFoot(B, C, A), F = model.bisectorFoot(C, A, B);
      var G = model.centroid(A, B, C), I = model.incenter(A, B, C);
      var s = model.sides(A, B, C), semi = (s.a + s.b + s.c) / 2;
      var area = Math.abs(model.cross(B, C, A)) / 2;
      return {
        A: A, B: B, C: C, M: M, N: N, P: P, D: D, E: E, F: F, G: G, I: I, sides: s,
        medians: [{ from: 'A', to: 'M' }, { from: 'B', to: 'N' }, { from: 'C', to: 'P' }],
        bisectors: [{ from: 'A', to: 'D' }, { from: 'B', to: 'E' }, { from: 'C', to: 'F' }],
        medRatios: { A: model.medianSplit(A, M, G).fromVertex, B: model.medianSplit(B, N, G).fromVertex, C: model.medianSplit(C, P, G).fromVertex },
        dists: { BC: model.distToLine(I, B, C), CA: model.distToLine(I, C, A), AB: model.distToLine(I, A, B) },
        inradius: area / semi,
        GI: model.dist(G, I),
        coincident: model.samePoint(G, I, 1e-6),
        gInside: model.isInside(G, A, B, C), iInside: model.isInside(I, A, B, C),
        isEquilateral: Math.abs(s.a - s.b) < 1e-6 && Math.abs(s.b - s.c) < 1e-6
      };
    },
    /** Pixel layout. The frame is FIXED (model.UNIT px per unit; ORG is the pixel of model (-0.5 ; 0)),
     *  so dragging A never slides the picture under the finger. */
    UNIT: 38, ORG: { x: 40, y: 330 },
    /* Static figure frame used by lesson.js (400 x 280 card): pixel = (X0 + (x + 0.5) * U, Y0 - y * U).
     * lesson.js keeps the same numbers; the test inverts pixels with these constants and matches every label. */
    FIG: { W: 400, H: 280, U: 28, X0: 60, Y0: 226, base: 0.5 },
    figPix: function (p) { var F = model.FIG; return { x: F.X0 + (p.x + F.base) * F.U, y: F.Y0 - p.y * F.U }; },
    layout: function (A) {
      var T = model.triangle(A), pts = {};
      Object.keys(T).forEach(function (k) {
        var P = T[k];
        if (P && typeof P.x === 'number' && typeof P.y === 'number') {
          pts[k] = { x: model.ORG.x + (P.x + 0.5) * model.UNIT, y: model.ORG.y - P.y * model.UNIT };
        }
      });
      return { u: model.UNIT, pts: pts, T: T };
    },
    /** Inverse of layout: a pixel point back to model coordinates (used by the drag handler). */
    fromPixel: function (p) { return { x: (p.x - model.ORG.x) / model.UNIT - 0.5, y: (model.ORG.y - p.y) / model.UNIT }; }
  };
  /* the three medians of a computed triangle, as {fromVertex, fromMid, total, frac} records */
  model.mediansOf = function (T) {
    return [model.medianSplit(T.A, T.M, T.G), model.medianSplit(T.B, T.N, T.G), model.medianSplit(T.C, T.P, T.G)];
  };

  /* ---------- widget ---------- */
  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var RED = '#dc2626', PURPLE = '#7c3aed', GREEN = '#15803d', INK = '#1e293b', MUTED = '#64748b';
    var st = { A: { x: 1, y: 5 }, mode: 'median', compare: false, moved: false };

    KL.ui.addStyle('m7-triangle-medians-bisectors',
      '.tm-lab .tm-seg button[aria-pressed="true"]{background:#ede9fe;border-color:#7c3aed;color:#4c1d95}' +
      '.tm-lab .tm-grid{display:flex;flex-wrap:wrap;gap:.4rem 1rem;margin-top:.4rem}' +
      '.tm-lab .tm-cell{background:#f8fafc;border:2px solid #e2e8f0;border-radius:12px;padding:.35rem .6rem;min-width:8.5rem}' +
      '.tm-lab .tm-cell b{font-size:1.15rem}' +
      '.tm-lab .tm-eq{border-color:#7c3aed;background:#f5f3ff}' +
      '.tm-lab .tm-note{font-weight:700;margin-top:.4rem}' +
      '.tm-lab .tm-warn{border-color:#dc2626;background:#fef2f2;color:#991b1b}');

    var wrap = h('div.tm-lab');
    host.appendChild(wrap);
    var svg = S.create(model.W, model.H, { maxWidth: 640, alt: {
      vi: 'Tam giác ABC với đỉnh A kéo được. Chế độ trung tuyến vẽ ba đoạn từ đỉnh tới trung điểm cạnh đối và điểm G. Chế độ phân giác vẽ ba đoạn phân giác và điểm I.',
      en: 'Triangle ABC with a draggable corner A. The median mode draws the three segments from each corner to the midpoint of the opposite side and the point G. The bisector mode draws the three angle bisectors and the point I.' } });
    wrap.appendChild(svg);
    var layer = el('g'); svg.appendChild(layer);
    var handle = el('circle', { r: 24, fill: '#fff', 'fill-opacity': 0.85, stroke: INK, 'stroke-width': 4, 'data-role': 'drag-a', style: 'cursor:grab' });
    svg.appendChild(handle);

    var seg = h('div.wk-seg', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'mode-median', onclick: function () { st.mode = 'median'; draw(); } }, [bi({ vi: 'Ba đường trung tuyến', en: 'Three medians' })]),
      h('button.wk-btn', { type: 'button', 'data-role': 'mode-bisector', onclick: function () { st.mode = 'bisector'; draw(); } }, [bi({ vi: 'Ba đường phân giác', en: 'Three bisectors' })])
    ]);
    var cmp = h('button.wk-btn', { type: 'button', 'data-role': 'compare', onclick: function () { st.compare = !st.compare; draw(); } }, [bi({ vi: 'So sánh hai điểm G và I', en: 'Compare the two points G and I' })]);
    var presetA = h('button.wk-btn', { type: 'button', 'data-role': 'preset-equilateral', onclick: function () { st.A = model.snap(model.EQ); st.moved = true; draw(); } }, [bi({ vi: 'Đưa về tam giác đều', en: 'Make it equilateral' })]);
    wrap.appendChild(h('div.wk-controls', null, [seg, cmp, presetA]));
    var msg = h('div.tm-note', { 'data-role': 'msg' });
    var grid = h('div.tm-grid', { 'data-role': 'readout' });
    wrap.appendChild(msg); wrap.appendChild(grid);

    function cell(label, value, cls) {
      return h('div.tm-cell' + (cls ? '.' + cls : ''), null, [
        h('span.wk-label', null, [bi(label, 'span')]),
        h('b', { 'data-role': 'val-' + label.en.replace(/\W+/g, '-') }, [typeof value === 'string' ? value : bi(value, 'span')])
      ]);
    }
    /** number in the app's format: comma in Vietnamese, point in English */
    function n3(v) { var t = v.toFixed(3); return { vi: t.replace('.', ','), en: t }; }
    function pair(a, b, sep) { return { vi: a.vi + sep + b.vi, en: a.en + sep + b.en }; }

    function draw() {
      var L = model.layout(st.A), p = L.pts, T = L.T;
      seg.childNodes.forEach(function (b, i) { b.setAttribute('aria-pressed', st.mode === model.MODES[i] ? 'true' : 'false'); });
      cmp.setAttribute('aria-pressed', st.compare ? 'true' : 'false');

      var s = '';
      /* fill the triangle first */
      s += '<polygon points="' + p.A.x.toFixed(1) + ',' + p.A.y.toFixed(1) + ' ' + p.B.x.toFixed(1) + ',' + p.B.y.toFixed(1) + ' ' +
        p.C.x.toFixed(1) + ',' + p.C.y.toFixed(1) + '" fill="#7c3aed" fill-opacity="0.07"/>';
      function ln(X, Y, col, w, dash) {
        return '<line x1="' + X.x.toFixed(1) + '" y1="' + X.y.toFixed(1) + '" x2="' + Y.x.toFixed(1) + '" y2="' + Y.y.toFixed(1) +
          '" stroke="' + col + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
      }
      function lab2(x, y, vi, en, size, fill) { return S.t(x, y, vi, en, { size: size || 28, weight: 800, fill: fill || INK }); }
      s += ln(p.A, p.B, INK, 4) + ln(p.B, p.C, INK, 4) + ln(p.C, p.A, INK, 4);
      /* midpoint ticks: two short marks, one on each half of BC, proving M really is the midpoint */
      function tick2(X, Y, col) {
        var mx = (X.x + Y.x) / 2, my = (X.y + Y.y) / 2, dx = Y.x - X.x, dy = Y.y - X.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var nx = -dy / d, ny = dx / d, a = { x: mx - dx / d * 18, y: my - dy / d * 18 }, b = { x: mx + dx / d * 18, y: my + dy / d * 18 };
        function m(Q) { return '<line x1="' + (Q.x - nx * 8).toFixed(1) + '" y1="' + (Q.y - ny * 8).toFixed(1) + '" x2="' + (Q.x + nx * 8).toFixed(1) +
          '" y2="' + (Q.y + ny * 8).toFixed(1) + '" stroke="' + col + '" stroke-width="3"/>'; }
        return m(a) + m(b);
      }
      var mid = { A: p.M, B: p.N, C: p.P }, bis = { A: p.D, B: p.E, C: p.F };
      var col = st.mode === 'median' ? PURPLE : GREEN;
      ['A', 'B', 'C'].forEach(function (k) {
        var to = st.mode === 'median' ? mid[k] : bis[k];
        s += ln(p[k], to, col, 4);
      });
      if (st.mode === 'median') s += tick2(p.B, p.C, PURPLE) + tick2(p.C, p.A, PURPLE) + tick2(p.A, p.B, PURPLE);
      if (st.compare) {
        s += ln(p.M, p.A, '#cbd5e1', 3, '7 6');
        s += ln(p.G, p.I, RED, 3, '5 5');
        s += '<circle cx="' + p.G.x.toFixed(1) + '" cy="' + p.G.y.toFixed(1) + '" r="8" fill="' + RED + '"/>';
        s += lab2(p.G.x + 46, p.G.y - 12, 'G', 'G', 28, RED);
        s += '<circle cx="' + p.I.x.toFixed(1) + '" cy="' + p.I.y.toFixed(1) + '" r="8" fill="' + '#2563eb' + '"/>';
        s += lab2(p.I.x - 44, p.I.y + 30, 'I', 'I', 28, '#2563eb');
      } else {
        var main = st.mode === 'median' ? p.G : p.I;
        s += '<circle cx="' + main.x.toFixed(1) + '" cy="' + main.y.toFixed(1) + '" r="9" fill="' + (st.mode === 'median' ? RED : '#2563eb') + '"/>';
        s += lab2(main.x + 44, main.y - 14, st.mode === 'median' ? 'G' : 'I', st.mode === 'median' ? 'G' : 'I', 30, st.mode === 'median' ? RED : '#2563eb');
      }
      /* labels for the feet of the lines */
      var footKey = st.mode === 'median' ? mid : bis;
      ['A', 'B', 'C'].forEach(function (k) {
        var q = footKey[k];
        s += '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) + '" r="5" fill="' + col + '"/>';
        var nm = st.mode === 'median' ? { A: 'M', B: 'N', C: 'P' }[k] : { A: 'D', B: 'E', C: 'F' }[k];
        s += lab2(q.x, q.y + (k === 'A' ? 34 : -22), nm, nm, 28, col);
      });
      ['A', 'B', 'C'].forEach(function (k) {
        var o = { A: [p.A.x < 90 ? 42 : -42, 10], B: [-24, 12], C: [24, 12] }[k];   // A sits beside the drag handle, not under it
        s += lab2(p[k].x + o[0], p[k].y + o[1], k, k, 30, INK);
      });
      layer.innerHTML = s;
      handle.setAttribute('cx', p.A.x); handle.setAttribute('cy', p.A.y);

      /* HTML readout — never text inside the SVG */
      S.clear(grid);
      S.clear(msg);
      if (st.mode === 'median') {
        var sp = model.mediansOf(T);
        grid.appendChild(cell({ vi: 'AM là trung tuyến', en: 'median AM' }, { vi: 'M(' + n3(T.M.x).vi + ' ; ' + n3(T.M.y).vi + ')', en: 'M(' + n3(T.M.x).en + ', ' + n3(T.M.y).en + ')' }));
        grid.appendChild(cell({ vi: 'GA : GM', en: 'GA : GM' }, pair(n3(sp[0].GA), n3(sp[0].GM), ' : '), 'tm-eq'));
        grid.appendChild(cell({ vi: 'GA / MA', en: 'GA / MA' }, n3(sp[0].fromVertex), 'tm-eq'));
        grid.appendChild(cell({ vi: 'GB / NB', en: 'GB / NB' }, n3(sp[1].fromVertex), 'tm-eq'));
        grid.appendChild(cell({ vi: 'GC / PC', en: 'GC / PC' }, n3(sp[2].fromVertex), 'tm-eq'));
        msg.appendChild(bi({ vi: 'Cả ba tỉ lệ đều bằng 0,667 ≈ 2/3. G là trọng tâm.', en: 'All three ratios are 0.667 ≈ 2/3. G is the centroid.' }, 'span'));
      } else {
        grid.appendChild(cell({ vi: 'I đến BC', en: 'I to BC' }, n3(T.dists.BC)));
        grid.appendChild(cell({ vi: 'I đến CA', en: 'I to CA' }, n3(T.dists.CA), 'tm-eq'));
        grid.appendChild(cell({ vi: 'I đến AB', en: 'I to AB' }, n3(T.dists.AB), 'tm-eq'));
        grid.appendChild(cell({ vi: 'G có trùng I không?', en: 'Is G the same as I?' }, T.coincident ? { vi: 'có', en: 'yes' } : { vi: 'không', en: 'no' }, T.coincident ? '' : 'tm-warn'));
        grid.appendChild(cell({ vi: 'Khoảng cách G–I', en: 'Distance G–I' }, n3(T.GI)));
        msg.appendChild(bi(T.coincident
          ? { vi: 'Bây giờ I trùng G, vì tam giác này đều.', en: 'Now I coincides with G, because this triangle is equilateral.' }
          : { vi: 'I cách đều ba cạnh, G chia trung tuyến 2/3. Hai điểm khác nhau.', en: 'I is equally far from the three sides, G splits a median in 2/3. Two different points.' }, 'span'));
      }
      if (ctx.done) {
        /* "wherever you drag A": the ratio task needs at least one move of A */
        if (st.mode === 'median' && st.moved && Math.abs(model.mediansOf(T)[0].fromVertex - 2 / 3) < 1e-9) ctx.done('medians');
        if (st.mode === 'bisector' && Math.abs(T.dists.BC - T.dists.CA) < 1e-9 && Math.abs(T.dists.CA - T.dists.AB) < 1e-9) ctx.done('bisector-eq');
        if (st.compare && !T.coincident) ctx.done('compare');
        if (T.coincident) ctx.done('equal-side');
      }
    }

    S.drag(svg, handle, {
      move: function (pt) { st.A = model.snap(model.fromPixel(pt)); st.moved = true; draw(); },
      key: function (dx, dy) { st.A = model.snap({ x: st.A.x + dx * model.GRID, y: st.A.y - dy * model.GRID }); st.moved = true; draw(); }
    });

    draw();
    return { destroy: function () { host.removeChild(wrap); } };
  }

  lab.model = model;
  KL.registerWidget('m7-triangle-medians-bisectors/median-bisector-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);

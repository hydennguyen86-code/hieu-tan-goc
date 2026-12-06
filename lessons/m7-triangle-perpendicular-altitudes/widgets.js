/* [Qoder-dot10] m7-triangle-perpendicular-altitudes widgets.
 *
 * "m7-triangle-perpendicular-altitudes/altitude-lab" (phòng thí nghiệm đường cao & đường trung trực):
 *   Tam giác ABC với B(0,0), C(8,0) cố định, đỉnh A kéo được (lưới 0,5). Hai chế độ:
 *     - 'altitude': ba ĐƯỜNG CAO. Chân đường cao từ V xuống cạnh đối = hình chiếu vuông góc proj(V, U, X);
 *                   model trả kèm tham số t để hình biết chân đó Ở TRONG hay NGOÀI cạnh (tam giác tù!).
 *                   Ba đường cao luôn đồng quy tại trực tâm H = giao của hai đường cao (tính bằng lineIntersect).
 *     - 'bisector': ba ĐƯỜNG TRUNG TRỰC, mỗi đường đi qua trung điểm cạnh và vuông góc với cạnh ấy.
 *                   Chúng đồng quy tại O, và model tính OA, OB, OC (luôn bằng nhau) + đường tròn ngoại tiếp.
 *   Nút "So sánh H và O" vẽ cả hai điểm trên cùng hình. Ba nút preset đưa tam giác về Nhọn / Vuông tại A / Tù tại A,
 *   để con thấy đúng ba vị trí của trực tâm trong SGK (trong / tại đỉnh / ngoài).
 *   Mọi toạ độ do model tính; phần tử vẽ chỉ đọc model.triangle + model.layout. Kéo đỉnh A thì chân đường cao,
 *   trung điểm, H, O đều tính lại -> bất biến vuông góc và bất biến đồng quy luôn đúng với hình đang vẽ.
 * Pure model (no DOM) is exposed as KL.widgets['m7-triangle-perpendicular-altitudes/altitude-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var EPS = 1e-9;

  /* ---------- pure geometry (model axes: y up, unit = "cm") ---------- */
  var model = {
    W: 640, H: 430, GRID: 0.5,
    AX: [-1, 9], AY: [1, 8],
    B: { x: 0, y: 0 }, C: { x: 8, y: 0 },
    MODES: ['altitude', 'bisector'],
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); },
    snap: function (P) {
      var g = model.GRID;
      return { x: Math.round(model.clamp(P.x, model.AX[0], model.AX[1]) / g) * g,
               y: Math.round(model.clamp(P.y, model.AY[0], model.AY[1]) / g) * g };
    },
    midpoint: function (P, Q) { return { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 }; },
    dist: function (P, Q) { return Math.sqrt(Math.pow(P.x - Q.x, 2) + Math.pow(P.y - Q.y, 2)); },
    cross: function (P, Q, R) { return (Q.x - P.x) * (R.y - P.y) - (Q.y - P.y) * (R.x - P.x); },
    dot: function (P, Q, R) { return (Q.x - P.x) * (R.x - P.x) + (Q.y - P.y) * (R.y - P.y); },
    distToLine: function (P, U, V) { return Math.abs(model.cross(U, V, P)) / model.dist(U, V); },
    /** Foot of the perpendicular from P to the LINE UV, plus the parameter t = UP/UV.
     *  t between 0 and 1 -> the foot lies on the SEGMENT UV; outside -> it falls beyond an endpoint. */
    proj: function (P, U, V) {
      var dx = V.x - U.x, dy = V.y - U.y, n = dx * dx + dy * dy;
      var t = n ? ((P.x - U.x) * dx + (P.y - U.y) * dy) / n : 0;
      var point = { x: U.x + t * dx, y: U.y + t * dy };
      return { point: point, t: t, onSide: t >= -EPS && t <= 1 + EPS, beyond: t < -EPS ? U : (t > 1 + EPS ? V : null) };
    },
    /** Intersection of the lines PQ and UV, or null when they are parallel. */
    lineIntersect: function (P, Q, U, V) {
      var d1x = Q.x - P.x, d1y = Q.y - P.y, d2x = V.x - U.x, d2y = V.y - U.y;
      var den = d1x * d2y - d1y * d2x;
      if (Math.abs(den) < 1e-12) return null;
      var t = ((U.x - P.x) * d2y - (U.y - P.y) * d2x) / den;
      return { x: P.x + t * d1x, y: P.y + t * d1y };
    },
    orthocenter: function (A, B, C) {
      var D = model.proj(A, B, C).point, E = model.proj(B, C, A).point;
      return model.lineIntersect(A, D, B, E);
    },
    circumcenter: function (A, B, C) {
      var m1 = model.midpoint(B, C), m2 = model.midpoint(C, A);
      var e1 = { x: m1.x - (C.y - B.y), y: m1.y + (C.x - B.x) }, e2 = { x: m2.x - (A.y - C.y), y: m2.y + (A.x - C.x) };
      return model.lineIntersect(m1, e1, m2, e2);
    },
    centroid: function (A, B, C) { return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }; },
    incenter: function (A, B, C) {
      var a = model.dist(B, C), b = model.dist(C, A), c = model.dist(A, B), p = a + b + c;
      return { x: (a * A.x + b * B.x + c * C.x) / p, y: (a * A.y + b * B.y + c * C.y) / p };
    },
    /** cosine of the angle at V, so the shape of the triangle is decided by a formula, not by looking */
    cosAt: function (V, P, Q) { return model.dot(V, P, Q) / (model.dist(V, P) * model.dist(V, Q)); },
    kindOf: function (A, B, C) {
      var cs = { A: model.cosAt(A, B, C), B: model.cosAt(B, C, A), C: model.cosAt(C, A, B) };
      var k = 'acute', at = null;
      Object.keys(cs).forEach(function (n) { if (cs[n] < -1e-9 && !at) { k = 'obtuse'; at = n; } });
      if (!at) Object.keys(cs).forEach(function (n) { if (Math.abs(cs[n]) <= 1e-9 && !at) { k = 'right'; at = n; } });
      return { kind: k, at: at, cos: cs };
    },
    isInside: function (P, A, B, C) {
      var c1 = model.cross(A, B, P), c2 = model.cross(B, C, P), c3 = model.cross(C, A, P);
      return (c1 > EPS && c2 > EPS && c3 > EPS) || (c1 < -EPS && c2 < -EPS && c3 < -EPS);
    },
    samePoint: function (P, Q, tol) { var t = tol === undefined ? 1e-6 : tol; return Math.abs(P.x - Q.x) <= t && Math.abs(P.y - Q.y) <= t; },
    /** Everything the drawing and the tests need. A is the movable corner; B and C default to the widget base,
     *  but the static pictures need other bases too (the equilateral card sits on B(0,0) C(6,0)), so both are
     *  optional arguments - the pure geometry never rounds, so A(2 ; can 12) really gives the right angle at A.
     *  Snapping to the grid belongs to the drag handler, not to this function. */
    triangle: function (A, Bp, Cp) {
      var B = Bp || model.B, C = Cp || model.C;
      var alt = {
        A: model.proj(A, B, C), B: model.proj(B, C, A), C: model.proj(C, A, B)
      };
      var mbc = model.midpoint(B, C), mca = model.midpoint(C, A), mab = model.midpoint(A, B);
      var H = model.orthocenter(A, B, C), O = model.circumcenter(A, B, C), G = model.centroid(A, B, C);
      var sh = model.kindOf(A, B, C);
      var outside = ['A', 'B', 'C'].filter(function (k) { return !alt[k].onSide; });
      return {
        A: A, B: B, C: C, G: G, I: model.incenter(A, B, C),
        D: alt.A.point, E: alt.B.point, F: alt.C.point, alt: alt,
        Mbc: mbc, Mca: mca, Mab: mab,
        H: H, O: O, R: O ? model.dist(O, A) : null,
        radii: O ? [model.dist(O, A), model.dist(O, B), model.dist(O, C)] : null,
        HO: H && O ? model.dist(H, O) : null,
        kind: sh, obtuseAt: sh.at, cos: sh.cos.A,
        sides: { a: model.dist(B, C), b: model.dist(C, A), c: model.dist(A, B) },
        outside: outside,
        hInside: H ? model.isInside(H, A, B, C) : false,
        oInside: O ? model.isInside(O, A, B, C) : false,
        hOnVertex: H ? model.samePoint(H, A, 1e-9) || model.samePoint(H, B, 1e-9) || model.samePoint(H, C, 1e-9) : false,
        isEquilateral: Math.abs(model.dist(A, B) - model.dist(B, C)) < 1e-9 && Math.abs(model.dist(B, C) - model.dist(C, A)) < 1e-9
      };
    },
    /* Pixel layout of the widget canvas: a FIXED frame, so dragging A never slides the picture. */
    UNIT: 34, ORG: { x: 60, y: 340 },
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
    fromPixel: function (p) { return { x: (p.x - model.ORG.x) / model.UNIT - 0.5, y: (model.ORG.y - p.y) / model.UNIT }; },
    /** Static figure frame shared with lesson.js: pixel = (X0 + (x + 0.5) * U, Y0 - y * U). */
    FIG: { W: 400, H: 300, U: 28, X0: 56, Y0: 228, base: 0.5 },
    figPix: function (p) { var F = model.FIG; return { x: F.X0 + (p.x + F.base) * F.U, y: F.Y0 - p.y * F.U }; }
  };

  /* ---------- widget ---------- */
  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', INK = '#1e293b', MUTED = '#64748b';
    var st = { A: { x: 2, y: 6 }, mode: 'altitude', compare: false, dragged: false };

    KL.ui.addStyle('m7-triangle-perpendicular-altitudes',
      '.pa-lab .pa-seg button[aria-pressed="true"]{background:#dbeafe;border-color:#2563eb;color:#1e40af}' +
      '.pa-lab .pa-grid{display:flex;flex-wrap:wrap;gap:.4rem 1rem;margin-top:.4rem}' +
      '.pa-lab .pa-cell{background:#f8fafc;border:2px solid #e2e8f0;border-radius:12px;padding:.35rem .6rem;min-width:8.5rem}' +
      '.pa-lab .pa-cell b{font-size:1.15rem}' +
      '.pa-lab .pa-cell .wk-label{display:block}' +
      '.pa-lab .pa-eq{border-color:#2563eb;background:#eff6ff}' +
      '.pa-lab .pa-out{border-color:#ea580c;background:#fff7ed;color:#9a3412}' +
      '.pa-lab .pa-note{font-weight:700;margin-top:.4rem}');

    var wrap = h('div.pa-lab');
    host.appendChild(wrap);
    var svg = S.create(model.W, model.H, { maxWidth: 640, alt: {
      vi: 'Tam giác ABC với đỉnh A kéo được. Chế độ đường cao vẽ ba đoạn vuông góc từ mỗi đỉnh xuống cạnh đối (có thể rơi ngoài cạnh) và trực tâm H. Chế độ trung trực vẽ ba đường vuông góc tại trung điểm mỗi cạnh và điểm O cách đều ba đỉnh.',
      en: 'Triangle ABC with a draggable corner A. The altitude mode draws the three perpendiculars from each corner to the opposite side (a foot may fall outside the side) and the orthocenter H. The bisector mode draws the three perpendicular bisectors and the point O, equally far from the three corners.' } });
    wrap.appendChild(svg);
    var layer = el('g'); svg.appendChild(layer);
    var handle = el('circle', { r: 15, fill: '#fff', stroke: INK, 'stroke-width': 4, 'data-role': 'drag-a', style: 'cursor:grab' });
    svg.appendChild(handle);

    var seg = h('div.wk-seg', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'mode-altitude', onclick: function () { st.mode = 'altitude'; draw(); } }, bi({ vi: 'Ba đường cao', en: 'Three altitudes' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'mode-bisector', onclick: function () { st.mode = 'bisector'; draw(); } }, bi({ vi: 'Ba đường trung trực', en: 'Three perpendicular bisectors' }))
    ]);
    var cmp = h('button.wk-btn', { type: 'button', 'data-role': 'compare', onclick: function () { st.compare = !st.compare; draw(); } }, bi({ vi: 'So sánh H và O', en: 'Compare H and O' }));
    var presets = [
      ['preset-acute', { vi: 'Nhọn', en: 'Acute' }, { x: 4, y: 6 }],
      ['preset-right', { vi: 'Vuông tại A', en: 'Right at A' }, { x: 4, y: 4 }],
      ['preset-obtuse', { vi: 'Tù tại A', en: 'Obtuse at A' }, { x: 2, y: 2 }]
    ].map(function (p) {
      return h('button.wk-btn', { type: 'button', 'data-role': p[0], onclick: function () { st.A = p[2]; draw(); } }, bi(p[1]));
    });
    wrap.appendChild(h('div.wk-controls', null, [seg, cmp].concat(presets)));
    var msg = h('div.pa-note', { 'data-role': 'msg' });
    var grid = h('div.pa-grid', { 'data-role': 'readout' });
    wrap.appendChild(msg); wrap.appendChild(grid);

    function cell(label, value, cls) {
      return h('div.pa-cell' + (cls ? '.' + cls : ''), null, [
        h('span.wk-label', null, [bi(label, 'span')]),
        h('b', { 'data-role': 'val-' + label.en.replace(/\W+/g, '-') }, typeof value === 'string' ? value : [bi(value, 'span')])
      ]);
    }
    /* lengths in the figure's own unit, one decimal, Vietnamese comma */
    function n1(v) { var t = v.toFixed(1); return { vi: '≈ ' + t.replace('.', ','), en: '≈ ' + t }; }
    var WHERE = { inside: { vi: 'trong tam giác', en: 'inside' }, outside: { vi: 'ngoài tam giác', en: 'outside' }, corner: { vi: 'tại một đỉnh', en: 'at a corner' } };

    function draw() {
      var L = model.layout(st.A), p = L.pts, T = L.T;
      seg.childNodes.forEach(function (b, i) { b.setAttribute('aria-pressed', st.mode === model.MODES[i] ? 'true' : 'false'); });
      cmp.setAttribute('aria-pressed', st.compare ? 'true' : 'false');

      function ln(X, Y, col, w, dash) {
        return '<line x1="' + X.x.toFixed(1) + '" y1="' + X.y.toFixed(1) + '" x2="' + Y.x.toFixed(1) + '" y2="' + Y.y.toFixed(1) +
          '" stroke="' + col + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
      }
      function lab2(x, y, vi, en, size, fill) { return S.t(x, y, vi, en, { size: size || 28, weight: 800, fill: fill || INK }); }
      function mark(V, U, X, s, col) {   /* the little square that says "90 degrees", drawn AT the vertex V */
        var d1 = model.dist(V, U) || 1, d2 = model.dist(V, X) || 1;
        var u1 = { x: (U.x - V.x) / d1, y: (U.y - V.y) / d1 };
        var a = { x: V.x + u1.x * s, y: V.y + u1.y * s };
        var u2 = { x: (X.x - V.x) / d2, y: (X.y - V.y) / d2 };
        var b = { x: a.x + u2.x * s, y: a.y + u2.y * s }, c = { x: V.x + u2.x * s, y: V.y + u2.y * s };
        return '<path d="M' + a.x.toFixed(1) + ',' + a.y.toFixed(1) + ' L' + b.x.toFixed(1) + ',' + b.y.toFixed(1) +
          ' L' + c.x.toFixed(1) + ',' + c.y.toFixed(1) + '" fill="none" stroke="' + (col || INK) + '" stroke-width="3"/>';
      }

      var s = '<polygon points="' + p.A.x.toFixed(1) + ',' + p.A.y.toFixed(1) + ' ' + p.B.x.toFixed(1) + ',' + p.B.y.toFixed(1) + ' ' +
        p.C.x.toFixed(1) + ',' + p.C.y.toFixed(1) + '" fill="' + (st.mode === 'altitude' ? BLUE : GREEN) + '" fill-opacity="0.07"/>';
      s += ln(p.A, p.B, INK, 4) + ln(p.B, p.C, INK, 4) + ln(p.C, p.A, INK, 4);
      s += lab2(p.A.x, p.A.y - 34, 'A', 'A', 30) + lab2(p.B.x - 34, p.B.y + 26, 'B', 'B', 30) + lab2(p.C.x + 34, p.C.y + 26, 'C', 'C', 30);

      if (st.mode === 'altitude') {
        var sideOf = { A: ['B', 'C'], B: ['C', 'A'], C: ['A', 'B'] };
        ['A', 'B', 'C'].forEach(function (k) {
          var nm = { A: 'D', B: 'E', C: 'F' }[k], foot = p[nm], pr = T.alt[k], sd = sideOf[k];
          /* when the foot misses the segment, the side itself has to be drawn further out (dashed) */
          if (!pr.onSide) s += ln(p[pr.t > 1 ? sd[1] : sd[0]], foot, MUTED, 3, '6 6');
          s += ln(p[k], foot, BLUE, 4);
          s += '<circle cx="' + foot.x.toFixed(1) + '" cy="' + foot.y.toFixed(1) + '" r="5" fill="' + BLUE + '"/>';
          s += lab2(foot.x + (k === 'C' ? -40 : 34), foot.y + (k === 'A' ? 32 : -26), nm, nm, 30, BLUE);
          s += mark(foot, p[k], p[pr.t > 1 ? sd[1] : sd[0]], 14, BLUE);
        });
        if (T.H) {
          s += '<circle cx="' + p.H.x.toFixed(1) + '" cy="' + p.H.y.toFixed(1) + '" r="9" fill="' + RED + '"/>';
          s += lab2(p.H.x + 40, p.H.y - 16, 'H', 'H', 30, RED);
        }
      } else {
        [[p.B, p.C, p.Mbc], [p.C, p.A, p.Mca], [p.A, p.B, p.Mab]].forEach(function (tr) {
          var mid = tr[2], dir = { x: -(tr[1].y - tr[0].y), y: tr[1].x - tr[0].x }, len = Math.hypot(dir.x, dir.y) || 1;
          var ux = dir.x / len, uy = dir.y / len, reach = 150;
          s += ln({ x: mid.x - ux * reach, y: mid.y - uy * reach }, { x: mid.x + ux * reach, y: mid.y + uy * reach }, GREEN, 3, '9 7');
          s += '<circle cx="' + mid.x.toFixed(1) + '" cy="' + mid.y.toFixed(1) + '" r="5" fill="' + GREEN + '"/>';
          s += mark(mid, tr[0], { x: mid.x + ux * 40, y: mid.y + uy * 40 }, 13, GREEN);
        });
        if (T.O) {
          s += '<circle cx="' + p.O.x.toFixed(1) + '" cy="' + p.O.y.toFixed(1) + '" r="' + (model.dist(p.O, p.A)).toFixed(1) +
            '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7"/>';
          s += '<circle cx="' + p.O.x.toFixed(1) + '" cy="' + p.O.y.toFixed(1) + '" r="9" fill="' + ORANGE + '"/>';
          s += lab2(p.O.x + 40, p.O.y - 16, 'O', 'O', 30, ORANGE);
        }
      }
      if (st.compare && T.H && T.O) {
        s += ln(p.H, p.O, RED, 3, '5 5');
        s += '<circle cx="' + p.H.x.toFixed(1) + '" cy="' + p.H.y.toFixed(1) + '" r="8" fill="' + RED + '"/>';
        s += '<circle cx="' + p.O.x.toFixed(1) + '" cy="' + p.O.y.toFixed(1) + '" r="8" fill="' + ORANGE + '"/>';
      }
      layer.innerHTML = s;
      handle.setAttribute('cx', p.A.x); handle.setAttribute('cy', p.A.y);

      grid.innerHTML = '';
      while (msg.firstChild) msg.removeChild(msg.firstChild);
      if (st.mode === 'altitude') {
        ['A', 'B', 'C'].forEach(function (k) {
          var nm = { A: 'D', B: 'E', C: 'F' }[k], side = { A: 'BC', B: 'CA', C: 'AB' }[k], on = T.alt[k].onSide;
          grid.appendChild(cell({ vi: 'Chân từ ' + k + ' (' + nm + ')', en: 'Foot from ' + k + ' (' + nm + ')' },
            on ? { vi: 'trên cạnh ' + side, en: 'on side ' + side } : { vi: 'ngoài cạnh ' + side, en: 'outside side ' + side }, on ? '' : 'pa-out'));
        });
        grid.appendChild(cell({ vi: 'Chân ngoài cạnh', en: 'Feet outside a side' }, String(T.outside.length)));
        grid.appendChild(cell({ vi: 'Trực tâm H ở đâu?', en: 'Where is the orthocentre H?' },
          T.hOnVertex ? WHERE.corner : T.hInside ? WHERE.inside : WHERE.outside, T.hInside || T.hOnVertex ? '' : 'pa-out'));
        msg.appendChild(bi(T.outside.length
          ? { vi: 'Có ' + T.outside.length + ' chân đường cao rơi ngoài cạnh: tam giác này tù tại ' + T.obtuseAt + '.', en: T.outside.length + ' feet fall outside the side: this triangle is obtuse at ' + T.obtuseAt + '.' }
          : { vi: 'Ba đường cao cùng đi qua H và mọi chân đều nằm trên cạnh.', en: 'The three altitudes pass through H and every foot lies on its side.' }, 'span'));
      } else {
        grid.appendChild(cell({ vi: 'OA', en: 'OA' }, n1(T.radii[0]), 'pa-eq'));
        grid.appendChild(cell({ vi: 'OB', en: 'OB' }, n1(T.radii[1]), 'pa-eq'));
        grid.appendChild(cell({ vi: 'OC', en: 'OC' }, n1(T.radii[2]), 'pa-eq'));
        grid.appendChild(cell({ vi: 'O ở đâu?', en: 'Where is O?' },
          T.oInside ? WHERE.inside : WHERE.outside, T.oInside ? '' : 'pa-out'));
        msg.appendChild(bi({ vi: 'Ba trung trực cùng qua O và OA = OB = OC, nên đường tròn tâm O (nét đứt) đi qua cả ba đỉnh A, B, C.', en: 'The three perpendicular bisectors meet at O and OA = OB = OC, so the dashed circle centred at O passes through A, B and C.' }, 'span'));
      }
      if (ctx.done) {
        /* 'altitudes' asks the child to drag A and look again, so it waits for one real drag */
        if (st.dragged && st.mode === 'altitude' && T.H && Math.abs(model.cross(T.A, T.D, T.H)) < 1e-9 &&
            Math.abs(model.cross(T.B, T.E, T.H)) < 1e-9 && Math.abs(model.cross(T.C, T.F, T.H)) < 1e-9) ctx.done('altitudes');
        if (T.outside.length >= 2 && !T.hInside) ctx.done('outside');
        if (T.kind.kind === 'right' && T.hOnVertex) ctx.done('right');
        if (st.mode === 'bisector' && Math.abs(T.radii[0] - T.radii[1]) < 1e-9 && Math.abs(T.radii[1] - T.radii[2]) < 1e-9) ctx.done('circum');
      }
    }

    S.drag(svg, handle, {
      move: function (pt) { st.A = model.snap(model.fromPixel(pt)); st.dragged = true; draw(); },
      key: function (dx, dy) { st.A = model.snap({ x: st.A.x + dx * model.GRID, y: st.A.y - dy * model.GRID }); st.dragged = true; draw(); }
    });
    draw();
  }

  lab.model = model;
  KL.registerWidget('m7-triangle-perpendicular-altitudes/altitude-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);

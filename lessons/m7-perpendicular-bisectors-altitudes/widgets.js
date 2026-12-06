/* [Claude] m7-perpendicular-bisectors-altitudes widgets.
 *
 * "m7-perpendicular-bisectors-altitudes/o-h-lab" (O và H chạy đi đâu?):
 *   Tam giác ABC với B(0 ; 0), C(10 ; 0) cố định, đỉnh A kéo được (bám lưới 0,5; phím mũi tên trên chấm A và bốn nút
 *   mũi tên HTML cũng dời A, nên không bắt buộc phải kéo). Ba chế độ:
 *     - 'perp': ba ĐƯỜNG TRUNG TRỰC (qua trung điểm, vuông góc với cạnh), điểm đồng quy O = circumcenter, vẽ đường tròn
 *               tâm O bán kính OA (tính, không ước chừng). Bảng số hiện OA, OB, OC (luôn bằng nhau).
 *     - 'alt' : ba ĐƯỜNG CAO (chân = hình chiếu vuông góc của đỉnh lên ĐƯỜNG THẲNG chứa cạnh đối, có thể ở ngoài đoạn),
 *               điểm đồng quy H = orthocenter = A + B + C − 2·O.
 *     - 'both': chỉ O (kèm đường tròn) và H.
 *   Nút "Thêm G và I" vẽ thêm trọng tâm G và giao điểm ba đường phân giác I (bài trước), để so sánh bốn điểm.
 *   Nút "Tam giác đều" đưa A tới (5 ; 5√3): khi đó O, H, G, I trùng nhau.
 *   Nhiệm vụ tự tích (chỉ sau khi con đã dời A ít nhất một lần):
 *     'acute'  : đã xem cả O và H trên một tam giác nhọn;
 *     'right'  : đã xem cả O và H trên một tam giác vuông;
 *     'obtuse' : đã xem cả O và H trên một tam giác tù;
 *     'four'   : tam giác đều và đang hiện G, I (bốn điểm trùng nhau).
 *   Mọi toạ độ do model tính; phần vẽ chỉ đọc model.triangle + model.layout. Chữ hướng dẫn nằm trong HTML, không trong SVG.
 * Pure model (no DOM) is exposed as KL.widgets['m7-perpendicular-bisectors-altitudes/o-h-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var EPS = 1e-9;

  var model = {
    W: 560, H: 560, UNIT: 36, ORG: { x: 100, y: 394 },
    GRID: 0.5, AX: [-1, 11], AY: [3, 9],
    B: { x: 0, y: 0 }, C: { x: 10, y: 0 },
    START: { x: 4, y: 6 },
    /* apex of the equilateral triangle on BC = 10; off the 0,5 grid, so it is a magnet point */
    EQ: { x: 5, y: 5 * Math.sqrt(3) },
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); },
    snap: function (P) {
      var g = model.GRID, Q = { x: model.clamp(P.x, model.AX[0], model.AX[1]), y: model.clamp(P.y, model.AY[0], model.AY[1]) };
      if (Math.abs(Q.x - model.EQ.x) <= g / 4 && Math.abs(Q.y - model.EQ.y) <= g / 4) return { x: model.EQ.x, y: model.EQ.y };
      return { x: Math.round(Q.x / g) * g, y: Math.round(Q.y / g) * g };
    },
    dist: function (P, Q) { return Math.sqrt((P.x - Q.x) * (P.x - Q.x) + (P.y - Q.y) * (P.y - Q.y)); },
    cross: function (P, Q, R) { return (Q.x - P.x) * (R.y - P.y) - (Q.y - P.y) * (R.x - P.x); },
    /** (Q − P)·(R − P): negative = obtuse angle at P, zero = right angle at P. */
    dot: function (P, Q, R) { return (Q.x - P.x) * (R.x - P.x) + (Q.y - P.y) * (R.y - P.y); },
    midpoint: function (P, Q) { return { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 }; },
    /** The point equally far from A, B, C: crossing of the perpendicular bisectors. */
    circumcenter: function (A, B, C) {
      var d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
      var a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y;
      return { x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d,
        y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d };
    },
    /** Crossing of the three altitudes. H = A + B + C − 2·O (the vector form of the Euler line); the tests re-check it
     *  directly with AH ⊥ BC, BH ⊥ CA, CH ⊥ AB. */
    orthocenter: function (A, B, C) {
      var O = model.circumcenter(A, B, C);
      return { x: A.x + B.x + C.x - 2 * O.x, y: A.y + B.y + C.y - 2 * O.y };
    },
    centroid: function (A, B, C) { return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }; },
    incenter: function (A, B, C) {
      var a = model.dist(B, C), b = model.dist(C, A), c = model.dist(A, B), p = a + b + c;
      return { x: (a * A.x + b * B.x + c * C.x) / p, y: (a * A.y + b * B.y + c * C.y) / p };
    },
    /** Orthogonal projection of P on the LINE UV (may fall outside the segment UV). */
    foot: function (P, U, V) {
      var dx = V.x - U.x, dy = V.y - U.y, t = ((P.x - U.x) * dx + (P.y - U.y) * dy) / (dx * dx + dy * dy);
      return { x: U.x + t * dx, y: U.y + t * dy, t: t };
    },
    angleDeg: function (P, Q, R) {
      var c = model.dot(P, Q, R) / (model.dist(P, Q) * model.dist(P, R));
      return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI;
    },
    /** 'acute' | 'right' | 'obtuse' and the vertex of the special angle. */
    kind: function (A, B, C) {
      var d = { A: model.dot(A, B, C), B: model.dot(B, A, C), C: model.dot(C, A, B) }, at = null, type = 'acute';
      ['A', 'B', 'C'].forEach(function (k) {
        if (Math.abs(d[k]) < EPS) { type = 'right'; at = k; } else if (d[k] < 0) { type = 'obtuse'; at = k; }
      });
      return { type: type, at: at };
    },
    /** Where P is with respect to triangle ABC: { pos: 'inside' | 'vertex' | 'side' | 'outside', name } */
    where: function (P, A, B, C) {
      var V = { A: A, B: B, C: C }, k;
      for (k in V) if (model.dist(P, V[k]) < 1e-7) return { pos: 'vertex', name: k };
      var sides = [['A', 'B'], ['B', 'C'], ['C', 'A']];
      for (var i = 0; i < sides.length; i++) {
        var U = V[sides[i][0]], W = V[sides[i][1]];
        if (Math.abs(model.cross(U, W, P)) / model.dist(U, W) < 1e-7 && model.dot(P, U, W) <= EPS) return { pos: 'side', name: sides[i][0] + sides[i][1] };
      }
      var c1 = model.cross(A, B, P), c2 = model.cross(B, C, P), c3 = model.cross(C, A, P);
      if ((c1 > 0 && c2 > 0 && c3 > 0) || (c1 < 0 && c2 < 0 && c3 < 0)) return { pos: 'inside', name: null };
      return { pos: 'outside', name: null };
    },
    /** Everything the drawing and the tests need, derived from A only. */
    triangle: function (A) {
      var B = model.B, C = model.C;
      A = model.snap(A);
      var O = model.circumcenter(A, B, C), H = model.orthocenter(A, B, C);
      var G = model.centroid(A, B, C), I = model.incenter(A, B, C);
      var D = model.foot(A, B, C), E = model.foot(B, C, A), F = model.foot(C, A, B);
      var a = model.dist(B, C), b = model.dist(C, A), c = model.dist(A, B);
      return {
        A: A, B: B, C: C, O: O, H: H, G: G, I: I, D: D, E: E, F: F,
        Ma: model.midpoint(B, C), Mb: model.midpoint(C, A), Mc: model.midpoint(A, B),
        R: { OA: model.dist(O, A), OB: model.dist(O, B), OC: model.dist(O, C) },
        angles: { A: model.angleDeg(A, B, C), B: model.angleDeg(B, A, C), C: model.angleDeg(C, A, B) },
        kind: model.kind(A, B, C),
        oWhere: model.where(O, A, B, C), hWhere: model.where(H, A, B, C),
        gWhere: model.where(G, A, B, C), iWhere: model.where(I, A, B, C),
        isEquilateral: Math.abs(a - b) < 1e-9 && Math.abs(b - c) < 1e-9,
        allFour: model.dist(O, H) < 1e-9 && model.dist(O, G) < 1e-9 && model.dist(O, I) < 1e-9
      };
    },
    /* Fixed frame: dragging A never slides the picture under the finger. */
    px: function (P) { return { x: model.ORG.x + P.x * model.UNIT, y: model.ORG.y - P.y * model.UNIT }; },
    fromPixel: function (p) { return { x: (p.x - model.ORG.x) / model.UNIT, y: (model.ORG.y - p.y) / model.UNIT }; },
    layout: function (A) {
      var T = model.triangle(A), pts = {};
      Object.keys(T).forEach(function (k) { var P = T[k]; if (P && typeof P.x === 'number' && typeof P.y === 'number') pts[k] = model.px(P); });
      return { pts: pts, T: T };
    }
  };

  var NAMES = {
    acute: { vi: 'nhọn', en: 'acute' }, right: { vi: 'vuông', en: 'right' }, obtuse: { vi: 'tù', en: 'obtuse' }
  };

  /* ---------- widget ---------- */
  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', PURPLE = '#7c3aed', GREEN = '#15803d', GREY = '#94a3b8';
    var st = { A: { x: model.START.x, y: model.START.y }, mode: 'perp', extra: false, moved: false,
      seen: { acute: {}, right: {}, obtuse: {} } };

    KL.ui.addStyle('m7-perpendicular-bisectors-altitudes',
      '.oh-lab .oh-grid{display:flex;flex-wrap:wrap;gap:.4rem 1rem;margin-top:.4rem}' +
      '.oh-lab .oh-cell{background:#f8fafc;border:2px solid #e2e8f0;border-radius:12px;padding:.35rem .6rem;min-width:8.5rem}' +
      '.oh-lab .oh-cell b{font-size:1.1rem}' +
      '.oh-lab .oh-eq{border-color:#2563eb;background:#eff6ff}' +
      '.oh-lab .oh-out{border-color:#dc2626;background:#fef2f2;color:#991b1b}' +
      '.oh-lab .oh-pad{display:flex;gap:.3rem;flex-wrap:wrap}' +
      '.oh-lab .oh-pad .wk-btn{min-width:3rem}');

    var wrap = h('div.oh-lab');
    host.appendChild(wrap);
    var svg = S.create(model.W, model.H, { maxWidth: 560, alt: {
      vi: 'Tam giác ABC, cạnh BC nằm ngang, đỉnh A kéo được. Chế độ trung trực vẽ ba đường trung trực, điểm O và đường tròn tâm O qua ba đỉnh. Chế độ đường cao vẽ ba đường cao và trực tâm H.',
      en: 'Triangle ABC with horizontal side BC and a draggable vertex A. Perpendicular-bisector mode draws the three perpendicular bisectors, the point O and the circle centred at O through the three vertices. Altitude mode draws the three altitudes and the orthocentre H.' } });
    wrap.appendChild(svg);
    var layer = el('g'); svg.appendChild(layer);
    var handle = el('circle', { r: 24, fill: '#fff', 'fill-opacity': 0.85, stroke: INK, 'stroke-width': 4, 'data-role': 'drag-a', style: 'cursor:grab' });
    svg.appendChild(handle);

    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, [bi(label)]); }
    function setMode(m) { return function () { st.mode = m; draw(); }; }
    function moveA(dx, dy) { return function () { st.A = model.snap({ x: st.A.x + dx * model.GRID, y: st.A.y + dy * model.GRID }); st.moved = true; draw(); }; }
    var seg = h('div.wk-seg', null, [
      btn('mode-perp', { vi: 'Ba đường trung trực', en: 'Perpendicular bisectors' }, setMode('perp')),
      btn('mode-alt', { vi: 'Ba đường cao', en: 'Altitudes' }, setMode('alt')),
      btn('mode-both', { vi: 'Cả O và H', en: 'Both O and H' }, setMode('both'))
    ]);
    var extra = btn('show-gi', { vi: 'Thêm G và I', en: 'Add G and I' }, function () { st.extra = !st.extra; draw(); });
    var eq = btn('preset-equilateral', { vi: 'Tam giác đều', en: 'Equilateral' }, function () { st.A = model.snap(model.EQ); st.moved = true; draw(); });
    var pad = h('div.oh-pad', null, [
      btn('move-left', { vi: 'A ←', en: 'A ←' }, moveA(-1, 0)), btn('move-up', { vi: 'A ↑', en: 'A ↑' }, moveA(0, 1)),
      btn('move-down', { vi: 'A ↓', en: 'A ↓' }, moveA(0, -1)), btn('move-right', { vi: 'A →', en: 'A →' }, moveA(1, 0))
    ]);
    wrap.appendChild(h('div.wk-controls', null, [seg, extra, eq, pad]));
    var msg = h('div.wk-msg', { 'data-role': 'msg' });
    var grid = h('div.oh-grid', { 'data-role': 'readout' });
    wrap.appendChild(msg); wrap.appendChild(grid);

    function cell(role, label, value, cls) {
      return h('div.oh-cell' + (cls ? '.' + cls : ''), { 'data-role': role }, [
        h('span.wk-label', null, [bi(label, 'span')]), h('br'),
        h('b', null, [typeof value === 'string' ? value : bi(value, 'span')])
      ]);
    }
    function n2(v) { var t = v.toFixed(2); return { vi: t.replace('.', ','), en: t }; }
    function deg(v) { var t = String(Math.round(v)); return t + '°'; }
    function posText(w, isH) {
      if (w.pos === 'inside') return { vi: 'bên trong', en: 'inside' };
      if (w.pos === 'outside') return { vi: 'bên ngoài', en: 'outside' };
      if (w.pos === 'vertex') return { vi: 'trùng đỉnh ' + w.name, en: 'at vertex ' + w.name };
      return isH ? { vi: 'trên cạnh ' + w.name, en: 'on side ' + w.name } : { vi: 'trung điểm cạnh ' + w.name, en: 'midpoint of side ' + w.name };
    }

    function f1(n) { return n.toFixed(1); }
    function ln(X, Y, col, w, dash) {
      return '<line x1="' + f1(X.x) + '" y1="' + f1(X.y) + '" x2="' + f1(Y.x) + '" y2="' + f1(Y.y) + '" stroke="' + col +
        '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
    }
    function lab2(x, y, s, fill, size) { return S.t(f1(x), f1(y), s, s, { size: size || 30, weight: 800, fill: fill || INK }); }
    function dotAt(P, r, fill) { return '<circle cx="' + f1(P.x) + '" cy="' + f1(P.y) + '" r="' + r + '" fill="' + fill + '" stroke="#fff" stroke-width="2"/>'; }
    function unit(P, Q) { var d = Math.hypot(Q.x - P.x, Q.y - P.y) || 1; return { x: (Q.x - P.x) / d, y: (Q.y - P.y) / d }; }
    function rightMark(V, P, Q, s, col) {   // little square at V between rays V->P and V->Q
      var u = unit(V, P), w = unit(V, Q);
      var a = { x: V.x + u.x * s, y: V.y + u.y * s }, b = { x: a.x + w.x * s, y: a.y + w.y * s }, c = { x: V.x + w.x * s, y: V.y + w.y * s };
      return '<path d="M' + f1(a.x) + ',' + f1(a.y) + ' L' + f1(b.x) + ',' + f1(b.y) + ' L' + f1(c.x) + ',' + f1(c.y) + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>';
    }
    /** Long line through P with direction d (pixels); the svg viewport clips it. */
    function longLine(P, d, col, w, dash) { return ln({ x: P.x - d.x * 900, y: P.y - d.y * 900 }, { x: P.x + d.x * 900, y: P.y + d.y * 900 }, col, w, dash); }

    function draw() {
      var L = model.layout(st.A), p = L.pts, T = L.T;
      seg.childNodes.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-role') === 'mode-' + st.mode ? 'true' : 'false'); });
      extra.setAttribute('aria-pressed', st.extra ? 'true' : 'false');
      var showO = st.mode !== 'alt', showH = st.mode !== 'perp';
      var s = '';
      s += '<polygon points="' + [p.A, p.B, p.C].map(function (q) { return f1(q.x) + ',' + f1(q.y); }).join(' ') + '" fill="#2563eb" fill-opacity="0.06"/>';
      if (showO) {
        s += '<circle cx="' + f1(p.O.x) + '" cy="' + f1(p.O.y) + '" r="' + f1(T.R.OA * model.UNIT) + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="8 6" data-role="circumcircle"/>';
      }
      if (st.mode === 'perp') {
        [['B', 'C', 'Ma'], ['C', 'A', 'Mb'], ['A', 'B', 'Mc']].forEach(function (k) {
          var X = p[k[0]], Y = p[k[1]], M = p[k[2]], u = unit(X, Y), n = { x: -u.y, y: u.x };
          s += longLine(M, n, BLUE, 3);
          s += rightMark(M, Y, { x: M.x + n.x * 30, y: M.y + n.y * 30 }, 13, BLUE);
          s += dotAt(M, 5, BLUE);
        });
        ['A', 'B', 'C'].forEach(function (k) { s += ln(p.O, p[k], BLUE, 2.5, '3 6'); });
      }
      /* the triangle on top of the construction lines */
      s += ln(p.A, p.B, INK, 4) + ln(p.B, p.C, INK, 4) + ln(p.C, p.A, INK, 4);
      if (st.mode === 'alt') {
        [['A', 'B', 'C', 'D'], ['B', 'C', 'A', 'E'], ['C', 'A', 'B', 'F']].forEach(function (k) {
          var V = p[k[0]], U = p[k[1]], W = p[k[2]], Fp = p[k[3]], t = T[k[3]].t;
          /* the side's line extended (dashed) when the foot falls outside the side */
          if (t < -1e-9) s += ln(Fp, U, GREY, 3, '7 6');
          if (t > 1 + 1e-9) s += ln(W, Fp, GREY, 3, '7 6');
          /* the altitude's line through H (dashed) when H is beyond the segment V-foot */
          s += ln(V, p.H, RED, 2.5, '6 6') + ln(Fp, p.H, RED, 2.5, '6 6');
          s += ln(V, Fp, RED, 4);
          if (model.dist(T[k[3]], T[k[0]]) > 1e-9 && model.dist(T[k[3]], T[k[1]]) > 1e-9 && model.dist(T[k[3]], T[k[2]]) > 1e-9) {
            s += rightMark(Fp, V, Math.abs(t) < 1e-9 || t < 0 ? W : U, 13, RED);
          }
        });
      }
      if (T.kind.type === 'right') {
        var Rv = p[T.kind.at], others = ['A', 'B', 'C'].filter(function (k) { return k !== T.kind.at; });
        s += rightMark(Rv, p[others[0]], p[others[1]], 16, INK);
      }
      if (st.extra) {
        s += dotAt(p.G, 8, PURPLE) + dotAt(p.I, 8, GREEN);
        if (!T.allFour) s += lab2(p.G.x + 26, p.G.y - 12, 'G', PURPLE, 26) + lab2(p.I.x - 26, p.I.y + 30, 'I', GREEN, 26);
      }
      if (showO) s += dotAt(p.O, 9, BLUE);
      if (showH) s += dotAt(p.H, 9, RED);
      if (T.allFour && showO && showH && st.extra) s += lab2(p.O.x + 6, p.O.y + 46, 'O = H = G = I', INK, 28);
      else if (T.allFour && showO && showH) s += lab2(p.O.x + 6, p.O.y + 46, 'O = H', INK, 28);
      else {
        if (showO) s += lab2(p.O.x + 28, p.O.y + 34, 'O', BLUE, 30);
        if (showH) s += lab2(p.H.x - 28, p.H.y - 14, 'H', RED, 30);
      }
      s += lab2(p.A.x + (p.A.x < 120 ? 38 : -38), p.A.y + 6, 'A', INK, 30);
      s += lab2(p.B.x - 22, p.B.y + 32, 'B', INK, 30) + lab2(p.C.x + 22, p.C.y + 32, 'C', INK, 30);
      layer.innerHTML = s;
      handle.setAttribute('cx', f1(p.A.x)); handle.setAttribute('cy', f1(p.A.y));

      /* HTML readout */
      S.clear(grid); S.clear(msg);
      var kd = T.kind, nm = NAMES[kd.type];
      var kindText = T.isEquilateral ? { vi: 'đều (nhọn)', en: 'equilateral (acute)' } : kd.type === 'acute' ? nm : { vi: nm.vi + ' tại ' + kd.at, en: nm.en + ' at ' + kd.at };
      grid.appendChild(cell('val-kind', { vi: 'Tam giác', en: 'Triangle' }, kindText, kd.type === 'acute' ? '' : 'oh-eq'));
      grid.appendChild(cell('val-angles', { vi: 'Góc A, B, C', en: 'Angles A, B, C' }, deg(T.angles.A) + ', ' + deg(T.angles.B) + ', ' + deg(T.angles.C)));
      if (showO) {
        grid.appendChild(cell('val-radii', { vi: 'OA, OB, OC', en: 'OA, OB, OC' },
          { vi: [T.R.OA, T.R.OB, T.R.OC].map(function (v) { return n2(v).vi; }).join(' ; '), en: [T.R.OA, T.R.OB, T.R.OC].map(function (v) { return n2(v).en; }).join(', ') }, 'oh-eq'));
        grid.appendChild(cell('val-o', { vi: 'O ở đâu?', en: 'Where is O?' }, posText(T.oWhere, false), T.oWhere.pos === 'outside' ? 'oh-out' : ''));
      }
      if (showH) grid.appendChild(cell('val-h', { vi: 'H ở đâu?', en: 'Where is H?' }, posText(T.hWhere, true), T.hWhere.pos === 'outside' ? 'oh-out' : ''));
      var m;
      if (T.allFour) m = { vi: 'Tam giác đều: O, H, G, I trùng nhau tại một điểm.', en: 'Equilateral: O, H, G and I are one and the same point.' };
      else if (kd.type === 'acute') m = { vi: 'Tam giác nhọn: O và H đều nằm bên trong.', en: 'Acute triangle: O and H are both inside.' };
      else if (kd.type === 'right') m = { vi: 'Vuông tại ' + kd.at + ': O là trung điểm cạnh huyền, H trùng đỉnh ' + kd.at + '.', en: 'Right angle at ' + kd.at + ': O is the midpoint of the hypotenuse, H is vertex ' + kd.at + '.' };
      else m = { vi: 'Tù tại ' + kd.at + ': O và H đều chạy ra ngoài tam giác.', en: 'Obtuse at ' + kd.at + ': O and H both move outside the triangle.' };
      msg.appendChild(bi(m, 'span'));

      if (st.moved && !T.isEquilateral) {
        var sn = st.seen[kd.type];
        if (showO) sn.O = true;
        if (showH) sn.H = true;
      }
      if (ctx && ctx.done) {
        ['acute', 'right', 'obtuse'].forEach(function (k) { if (st.seen[k].O && st.seen[k].H) ctx.done(k); });
        if (T.allFour && st.extra) ctx.done('four');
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
  KL.registerWidget('m7-perpendicular-bisectors-altitudes/o-h-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);

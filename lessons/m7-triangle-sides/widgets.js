/* [Opus] m7-triangle-sides widgets.
 *
 * "m7-triangle-sides/sticks" (ghép ba que): three sticks a = BC, b = CA, c = AB, each 1..12, set with +/- buttons,
 * presets, or the "stick a" strip. Three cases:
 *   - triangle: the longest stick is less than the sum of the other two. The triangle is drawn TO SCALE from its three
 *     side lengths (coordinates come from the sides, never guessed). The longest side and the angle opposite it are
 *     orange, the shortest side and its opposite angle blue; the angles are shown rounded to 1°.
 *   - flat: the longest stick equals the sum of the other two. The two short sticks lie on the long one and their ends
 *     meet ON the long stick: the three corners are on one line.
 *   - gap: the longest stick is longer than the sum. Even lying flat, the two short sticks do not touch: a red gap.
 *   Dashed compass arcs (centre = an end of the longest stick, radius = the stick attached there) show the same thing.
 * Pure model (no DOM) is exposed as KL.widgets['m7-triangle-sides/sticks'].model for unit tests.
 *
 * Model (side names: a = BC opposite A, b = CA opposite B, c = AB opposite C):
 *   canForm(a, b, c)        true when a triangle with these sides exists (strict inequalities)
 *   status(a, b, c)         'triangle' | 'flat' | 'gap'
 *   gap(a, b, c)            longest - (sum of the other two): > 0 gap, 0 flat, < 0 triangle
 *   coords(a, b, c)         { A, B, C } with B = (0,0), C = (a,0), A above (maths axes, y up); null if no triangle
 *   angles(a, b, c)         { A, B, C } in degrees (law of cosines, used ONLY to draw; not taught); null if no triangle
 *   largestOpposite(a,b,c)  { side: 'a', name: 'BC', angle: 'A', ties: ['a', ...] } for the longest side
 *   range(b, c)             [|b - c|, b + c]: the third side must lie strictly between the two ends
 *   validThird(b, c)        the whole numbers 1..12 that work as the third side
 *   layout(a, b, c)         drawing geometry in pixels (W x H frame), longest side horizontal at the bottom
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var DEG = 180 / Math.PI;
  var NAMES = { a: 'BC', b: 'CA', c: 'AB' }, OPP = { a: 'A', b: 'B', c: 'C' };
  /* the two ends of each side, in counter-clockwise order with the opposite corner (B->C->A is counter-clockwise) */
  var ENDS = { a: ['B', 'C', 'A'], b: ['C', 'A', 'B'], c: ['A', 'B', 'C'] };

  var model = {
    MIN: 1, MAX: 12, W: 440, H: 340, BASE_Y: 286, MAX_U: 50, SPAN: 280,
    clamp: function (n) { return Math.max(model.MIN, Math.min(model.MAX, Math.round(n))); },
    sides: function (a, b, c) { return { a: a, b: b, c: c }; },
    /** The sticks sorted: { longest: 'a'|'b'|'c', others: [k1, k2] } (ties: the first in a, b, c order is "longest"). */
    order: function (a, b, c) {
      var s = { a: a, b: b, c: c }, keys = ['a', 'b', 'c'], L = 'a';
      keys.forEach(function (k) { if (s[k] > s[L]) L = k; });
      return { longest: L, others: keys.filter(function (k) { return k !== L; }) };
    },
    gap: function (a, b, c) { var m = Math.max(a, b, c); return m - (a + b + c - m); },
    status: function (a, b, c) { var g = model.gap(a, b, c); return g < 0 ? 'triangle' : g === 0 ? 'flat' : 'gap'; },
    canForm: function (a, b, c) { return a > 0 && b > 0 && c > 0 && a < b + c && b < a + c && c < a + b; },
    coords: function (a, b, c) {
      if (!model.canForm(a, b, c)) return null;
      var x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x));
      return { A: { x: x, y: y }, B: { x: 0, y: 0 }, C: { x: a, y: 0 } };
    },
    angles: function (a, b, c) {
      if (!model.canForm(a, b, c)) return null;
      function ang(opp, s1, s2) { return Math.acos(Math.max(-1, Math.min(1, (s1 * s1 + s2 * s2 - opp * opp) / (2 * s1 * s2)))) * DEG; }
      var A = ang(a, b, c), B = ang(b, a, c);
      return { A: A, B: B, C: 180 - A - B };
    },
    roundedAngles: function (a, b, c) {
      var g = model.angles(a, b, c);
      return g && { A: Math.round(g.A), B: Math.round(g.B), C: Math.round(g.C) };
    },
    largestOpposite: function (a, b, c) {
      var s = { a: a, b: b, c: c }, m = Math.max(a, b, c);
      var ties = ['a', 'b', 'c'].filter(function (k) { return s[k] === m; });
      return { side: ties[0], name: NAMES[ties[0]], angle: OPP[ties[0]], ties: ties };
    },
    smallestOpposite: function (a, b, c) {
      var s = { a: a, b: b, c: c }, m = Math.min(a, b, c);
      var ties = ['a', 'b', 'c'].filter(function (k) { return s[k] === m; });
      return { side: ties[0], name: NAMES[ties[0]], angle: OPP[ties[0]], ties: ties };
    },
    range: function (b, c) { return [Math.abs(b - c), b + c]; },
    validThird: function (b, c) {
      var r = model.range(b, c), out = [];
      for (var x = model.MIN; x <= model.MAX; x++) if (x > r[0] && x < r[1]) out.push(x);
      return out;
    },
    NAMES: NAMES, OPP: OPP,
    /** Drawing geometry. Pixels per unit u = min(50, 280 / longest). The longest side is the base, horizontal, centred.
     *  triangle: { kind, u, pts: {A,B,C} (pixels, y down), base: 'a'|'b'|'c' }
     *  flat / gap: { kind, u, base, P, Q (base ends), left: { side, from, to }, right: { side, from, to }, gapFrom, gapTo } */
    layout: function (a, b, c) {
      var s = { a: a, b: b, c: c }, o = model.order(a, b, c), L = o.longest, len = s[L];
      var u = Math.min(model.MAX_U, model.SPAN / len), x0 = model.W / 2 - len * u / 2, y0 = model.BASE_Y;
      var e = ENDS[L], kind = model.status(a, b, c);
      if (kind === 'triangle') {
        var k = model.coords(a, b, c), P = k[e[0]], Q = k[e[1]], R = k[e[2]];
        var ang = Math.atan2(Q.y - P.y, Q.x - P.x), cs = Math.cos(-ang), sn = Math.sin(-ang), pts = {};
        [['P', P, e[0]], ['Q', Q, e[1]], ['R', R, e[2]]].forEach(function (t) {
          var dx = t[1].x - P.x, dy = t[1].y - P.y, X = dx * cs - dy * sn, Y = dx * sn + dy * cs;
          pts[t[2]] = { x: x0 + X * u, y: y0 - Y * u };
        });
        return { kind: kind, u: u, base: L, ends: e, pts: pts };
      }
      // the stick attached at P (left end) is the side joining P and the missing corner R: that side is opposite Q
      var inv = { A: 'a', B: 'b', C: 'c' }, atP = inv[e[1]], atQ = inv[e[0]];
      var P2 = { x: x0, y: y0 }, Q2 = { x: x0 + len * u, y: y0 };
      return { kind: kind, u: u, base: L, ends: e, P: P2, Q: Q2,
        left: { side: atP, from: x0, to: x0 + s[atP] * u },
        right: { side: atQ, from: x0 + len * u - s[atQ] * u, to: x0 + len * u },
        gapFrom: x0 + s[atP] * u, gapTo: x0 + len * u - s[atQ] * u };
    }
  };

  function sticks(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = model.W, H = model.H;
    var BIG = '#ea580c', SMALL = '#2563eb', MID = '#334155', ARC = '#94a3b8';
    var st = { a: 6, b: 5, c: 4 };
    var seenLargest = {}, bounds = {};
    KL.ui.addStyle('m7-triangle-sides', '.ts-lab .ts-step{display:flex;align-items:center;gap:.35rem}' +
      '.ts-lab .ts-step .wk-btn{min-width:46px;min-height:46px;font-size:1.25rem;padding:0 .5rem}' +
      '.ts-lab .ts-num{min-width:2.4rem;text-align:center;font-weight:900;font-size:1.2rem}' +
      '.ts-lab .ts-strip{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.25rem}' +
      '.ts-lab .ts-strip button{min-width:40px;min-height:40px;border-radius:10px;border:2px solid var(--line);background:#f1f5f9;font-weight:900;cursor:pointer;color:#64748b}' +
      '.ts-lab .ts-strip button.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.ts-lab .ts-strip button[aria-pressed="true"]{outline:3px solid #ea580c;outline-offset:1px}' +
      '.ts-lab .ts-row{display:flex;flex-wrap:wrap;gap:.6rem 1.1rem;align-items:flex-end;margin-top:.6rem}');

    var wrap = h('div.ts-lab');
    host.appendChild(wrap);
    var svg = S.create(W, H, { maxWidth: 560, alt: { vi: 'Ba que a, b, c. Nếu ghép được thì hiện tam giác vẽ đúng tỉ lệ, cạnh lớn nhất và góc đối diện tô cam.', en: 'Three sticks a, b, c. If they fit, a triangle drawn to scale appears; the longest side and the angle opposite it are orange.' } });
    wrap.appendChild(svg);

    function stepper(key, label) {
      var num = h('span.ts-num', { 'data-role': 'val-' + key }, String(st[key]));
      var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus-' + key, 'aria-label': KL.i18n.plain(label) + ' -1', onclick: function () { set(key, st[key] - 1); } }, '−');
      var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus-' + key, 'aria-label': KL.i18n.plain(label) + ' +1', onclick: function () { set(key, st[key] + 1); } }, '+');
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), h('div.ts-step', null, [minus, num, plus])]), num: num };
    }
    var steps = {
      a: stepper('a', { vi: 'Que a (cạnh BC)', en: 'Stick a (side BC)' }),
      b: stepper('b', { vi: 'Que b (cạnh CA)', en: 'Stick b (side CA)' }),
      c: stepper('c', { vi: 'Que c (cạnh AB)', en: 'Stick c (side AB)' })
    };
    wrap.appendChild(h('div.ts-row', null, [steps.a.node, steps.b.node, steps.c.node]));

    var PRESETS = [[5, 4, 3], [6, 3, 2], [4, 2, 1], [5, 3, 2], [6, 5, 4], [7, 7, 7]];
    var presetBox = h('div.wk-seg', { role: 'group', 'data-role': 'presets' });
    PRESETS.forEach(function (p) {
      presetBox.appendChild(h('button', { type: 'button', 'data-value': p.join(','), onclick: function () { st.a = p[0]; st.b = p[1]; st.c = p[2]; render(); } }, p.join(', ')));
    });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bộ que có sẵn (a, b, c)', en: 'Ready-made sets (a, b, c)' }, 'span', 'wk-label'), presetBox])]));

    var stripLabel = h('div.wk-label', { 'data-role': 'strip-label' });
    var strip = h('div.ts-strip', { role: 'group', 'data-role': 'strip' });
    wrap.appendChild(h('div.wk-group', { style: 'margin-top:.6rem' }, [stripLabel, strip]));
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function set(key, v) { st[key] = model.clamp(v); render(); }

    /* ---------- drawing ---------- */
    function f(n) { return Math.round(n * 10) / 10; }
    function txt(x, y, s, fill, size, role) {
      return el('text', { x: f(x), y: f(y), 'text-anchor': 'middle', 'font-size': size || 20, 'font-weight': 800, fill: fill || C.ink, stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null });
    }
    function line(p, q, color, w, extra) {
      return el('line', Object.assign({ x1: f(p.x), y1: f(p.y), x2: f(q.x), y2: f(q.y), stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' }, extra || {}));
    }
    function arcD(cx, cy, r, a0, a1) {   // screen angles in radians, sweeping in the positive (clockwise on screen) direction
      var p0 = { x: cx + r * Math.cos(a0), y: cy + r * Math.sin(a0) }, p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
      return 'M' + f(p0.x) + ',' + f(p0.y) + ' A' + f(r) + ',' + f(r) + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + f(p1.x) + ',' + f(p1.y);
    }
    function wedge(V, U, X, r, color) {
      var a1 = Math.atan2(U.y - V.y, U.x - V.x), a2 = Math.atan2(X.y - V.y, X.x - V.x), d = a2 - a1;
      while (d <= -Math.PI) d += 2 * Math.PI;
      while (d > Math.PI) d -= 2 * Math.PI;
      var s0 = d > 0 ? a1 : a2, sz = Math.abs(d);
      var p0 = { x: V.x + r * Math.cos(s0), y: V.y + r * Math.sin(s0) }, p1 = { x: V.x + r * Math.cos(s0 + sz), y: V.y + r * Math.sin(s0 + sz) };
      return el('path', { d: 'M' + f(V.x) + ',' + f(V.y) + ' L' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 0 1 ' + f(p1.x) + ',' + f(p1.y) + ' Z',
        fill: color, 'fill-opacity': 0.3, stroke: color, 'stroke-width': 2 });
    }
    function unit(p, q) { var dx = q.x - p.x, dy = q.y - p.y, n = Math.sqrt(dx * dx + dy * dy) || 1; return { x: dx / n, y: dy / n }; }
    function colorOf(key, big, small) {
      if (big.ties.length === 3) return BIG;
      if (big.ties.indexOf(key) >= 0) return BIG;
      if (small.ties.indexOf(key) >= 0) return SMALL;
      return MID;
    }
    function ticks(P, len, u) {   // unit marks along the base, so lengths can be counted
      var g = el('g');
      for (var i = 0; i <= len; i++) g.appendChild(line({ x: P.x + i * u, y: P.y + 9 }, { x: P.x + i * u, y: P.y + 17 }, ARC, 2));
      return g;
    }

    function drawTriangle(lay, s) {
      var p = lay.pts, big = model.largestOpposite(s.a, s.b, s.c), small = model.smallestOpposite(s.a, s.b, s.c), ang = model.roundedAngles(s.a, s.b, s.c);
      var G = { x: (p.A.x + p.B.x + p.C.x) / 3, y: (p.A.y + p.B.y + p.C.y) / 3 };
      var sideEnds = { a: ['B', 'C'], b: ['C', 'A'], c: ['A', 'B'] }, oppOf = { A: 'a', B: 'b', C: 'c' };
      // compass arcs near the top corner (centres = ends of the base)
      var e = lay.ends, R = p[e[2]];
      [[p[e[0]], R], [p[e[1]], R]].forEach(function (pq) {
        var cx = pq[0].x, cy = pq[0].y, r = Math.sqrt(Math.pow(pq[1].x - cx, 2) + Math.pow(pq[1].y - cy, 2)), mid = Math.atan2(pq[1].y - cy, pq[1].x - cx), w = Math.min(0.5, 40 / r + 0.08);
        svg.appendChild(el('path', { d: arcD(cx, cy, r, mid - w, mid + w), fill: 'none', stroke: ARC, 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'data-role': 'arc' }));
      });
      // angle wedges
      ['A', 'B', 'C'].forEach(function (V) {
        var others = ['A', 'B', 'C'].filter(function (x) { return x !== V; }), col = colorOf(oppOf[V], big, small);
        var adj = Math.min(s[oppOf[others[0]]], s[oppOf[others[1]]]) * lay.u;   // the two sides at V are opposite the other two corners
        var r = Math.max(18, Math.min(40, 0.32 * adj));
        svg.appendChild(wedge(p[V], p[others[0]], p[others[1]], r, col === MID ? '#94a3b8' : col));
      });
      // sides
      ['a', 'b', 'c'].forEach(function (k) {
        var q0 = p[sideEnds[k][0]], q1 = p[sideEnds[k][1]], col = colorOf(k, big, small);
        svg.appendChild(line(q0, q1, col, col === MID ? 6 : 8, { 'data-side': k, 'data-color': col }));
      });
      svg.appendChild(ticks(p[e[0]], s[lay.base], lay.u));
      // side lengths, outside each side
      ['a', 'b', 'c'].forEach(function (k) {
        var q0 = p[sideEnds[k][0]], q1 = p[sideEnds[k][1]], m = { x: (q0.x + q1.x) / 2, y: (q0.y + q1.y) / 2 }, n = unit(G, m);
        var off = k === lay.base ? 34 : 22;
        svg.appendChild(txt(m.x + n.x * off, m.y + n.y * off + 7, String(s[k]), colorOf(k, big, small) === MID ? C.ink : colorOf(k, big, small), 22, 'len-' + k));
      });
      // corner names and angle values
      // (an angle value is left out of the picture when it is tiny or would sit on another one; the readout below always has all three)
      var placed = [];
      ['A', 'B', 'C'].forEach(function (V) {
        var n = unit(G, p[V]), col = colorOf(oppOf[V], big, small);
        svg.appendChild(txt(p[V].x + n.x * 24, p[V].y + n.y * 24 + 8, V, C.ink, 24, 'name-' + V));
        var dIn = Math.sqrt(Math.pow(G.x - p[V].x, 2) + Math.pow(G.y - p[V].y, 2)), dist = Math.min(62, Math.max(30, dIn * 0.62));
        var q = { x: p[V].x - n.x * dist, y: p[V].y - n.y * dist };
        var clash = placed.some(function (o) { return Math.abs(o.x - q.x) < 46 && Math.abs(o.y - q.y) < 24; });
        if (ang[V] < 12 || clash) return;
        placed.push(q);
        svg.appendChild(txt(q.x, q.y + 7, ang[V] + '°', col === MID ? C.ink : col, 19, 'ang-' + V));
      });
    }

    function drawFlat(lay, s) {
      var gapCase = lay.kind === 'gap', y = lay.P.y, lift = 16;
      // compass arcs: centre P radius left stick, centre Q radius right stick (upper half)
      var rL = s[lay.left.side] * lay.u, rR = s[lay.right.side] * lay.u;
      svg.appendChild(el('path', { d: arcD(lay.P.x, y, rL, 1.5 * Math.PI, 2 * Math.PI), fill: 'none', stroke: ARC, 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'data-role': 'arc' }));
      svg.appendChild(el('path', { d: arcD(lay.Q.x, y, rR, Math.PI, 1.5 * Math.PI), fill: 'none', stroke: ARC, 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'data-role': 'arc' }));
      // the long stick (base)
      svg.appendChild(line(lay.P, lay.Q, BIG, 8, { 'data-side': lay.base }));
      svg.appendChild(ticks(lay.P, s[lay.base], lay.u));
      // the two short sticks lying flat just above it
      svg.appendChild(line({ x: lay.left.from, y: y - lift }, { x: lay.left.to, y: y - lift }, SMALL, 8, { 'data-side': lay.left.side }));
      svg.appendChild(line({ x: lay.right.from, y: y - lift }, { x: lay.right.to, y: y - lift }, '#0d9488', 8, { 'data-side': lay.right.side }));
      svg.appendChild(txt((lay.left.from + lay.left.to) / 2, y - lift - 16, String(s[lay.left.side]), SMALL, 22, 'len-' + lay.left.side));
      svg.appendChild(txt((lay.right.from + lay.right.to) / 2, y - lift - 16, String(s[lay.right.side]), '#0d9488', 22, 'len-' + lay.right.side));
      svg.appendChild(txt((lay.P.x + lay.Q.x) / 2, y + 42, String(s[lay.base]), BIG, 22, 'len-' + lay.base));
      svg.appendChild(txt(lay.P.x - 18, y + 8, lay.ends[0], C.ink, 24, 'name-' + lay.ends[0]));
      svg.appendChild(txt(lay.Q.x + 18, y + 8, lay.ends[1], C.ink, 24, 'name-' + lay.ends[1]));
      if (gapCase) {
        var g0 = lay.gapFrom, g1 = lay.gapTo;
        svg.appendChild(el('rect', { x: f(g0), y: y - lift - 12, width: f(g1 - g0), height: 24, fill: C.red, 'fill-opacity': 0.18, 'data-role': 'gap' }));
        svg.appendChild(line({ x: g0, y: y - lift - 30 }, { x: g1, y: y - lift - 30 }, C.red, 3));
        svg.appendChild(line({ x: g0, y: y - lift - 38 }, { x: g0, y: y - lift - 22 }, C.red, 3));
        svg.appendChild(line({ x: g1, y: y - lift - 38 }, { x: g1, y: y - lift - 22 }, C.red, 3));
        svg.appendChild(txt((g0 + g1) / 2, y - lift - 44, String(model.gap(s.a, s.b, s.c)), C.red, 22, 'gap-label'));
      } else {
        var mx = lay.gapFrom;
        svg.appendChild(el('circle', { cx: f(mx), cy: y - lift, r: 8, fill: '#fff', stroke: C.red, 'stroke-width': 4, 'data-role': 'meet' }));
        svg.appendChild(txt(mx, y - lift - 26, lay.ends[2], C.ink, 24, 'name-' + lay.ends[2]));
      }
    }

    function render() {
      ['a', 'b', 'c'].forEach(function (k) { steps[k].num.textContent = String(st[k]); });
      S.clear(svg);
      var s = { a: st.a, b: st.b, c: st.c }, lay = model.layout(s.a, s.b, s.c);
      if (lay.kind === 'triangle') drawTriangle(lay, s); else drawFlat(lay, s);
      svg.setAttribute('data-kind', lay.kind);
      // strip for stick a
      var r = model.range(s.b, s.c), ok = model.validThird(s.b, s.c);
      KL.ui.clear(stripLabel).appendChild(bi({ vi: 'Que a ghép được khi dài (với b = ' + s.b + ', c = ' + s.c + '): ' + r[0] + ' < a < ' + r[1],
        en: 'Stick a fits when (with b = ' + s.b + ', c = ' + s.c + '): ' + r[0] + ' < a < ' + r[1] }));
      KL.ui.clear(strip);
      for (var x = model.MIN; x <= model.MAX; x++) (function (v) {
        strip.appendChild(h('button' + (ok.indexOf(v) >= 0 ? '.ok' : ''), { type: 'button', 'data-value': String(v), 'aria-pressed': v === s.a ? 'true' : 'false', onclick: function () { set('a', v); } }, String(v)));
      })(x);
      sync(s, lay);
    }

    function sync(s, lay) {
      var o = model.order(s.a, s.b, s.c), L = s[o.longest], s1 = s[o.others[0]], s2 = s[o.others[1]], m;
      KL.ui.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'sides' }, 'BC = ' + s.a + ', CA = ' + s.b + ', AB = ' + s.c));
      if (lay.kind === 'triangle') {
        var ang = model.roundedAngles(s.a, s.b, s.c), big = model.largestOpposite(s.a, s.b, s.c);
        readout.appendChild(h('span.wk-value', { 'data-role': 'angles' }, '∠A ≈ ' + ang.A + '°, ∠B ≈ ' + ang.B + '°, ∠C ≈ ' + ang.C + '°'));
        if (big.ties.length === 3) m = { vi: 'Ghép được, đây là tam giác đều. Ba cạnh bằng nhau nên ba góc cũng bằng nhau, mỗi góc 60°.', en: 'It fits: an equilateral triangle. Three equal sides, so three equal angles of 60° each.' };
        else {
          var names = big.ties.map(function (k) { return model.NAMES[k]; }).join(', '), angs = big.ties.map(function (k) { return '∠' + model.OPP[k]; }).join(', ');
          m = { vi: 'Ghép được, vì ' + L + ' < ' + s1 + ' + ' + s2 + ' = ' + (s1 + s2) + '. Cạnh lớn nhất ' + names + ' tô cam, góc đối diện nó (' + angs + ' ≈ ' + ang[big.angle] + '°) cũng tô cam và là góc lớn nhất.',
            en: 'It fits, because ' + L + ' < ' + s1 + ' + ' + s2 + ' = ' + (s1 + s2) + '. The longest side ' + names + ' is orange; the angle opposite it (' + angs + ' ≈ ' + ang[big.angle] + '°) is orange too, and it is the largest angle.' };
          if (big.ties.length === 1) seenLargest[big.side] = true;
        }
        var key = s.b + ',' + s.c, rg = model.range(s.b, s.c);
        bounds[key] = bounds[key] || {};
        if (s.a === rg[0] + 1) bounds[key].lo = true;
        if (s.a === rg[1] - 1) bounds[key].hi = true;
        if (bounds[key].lo && bounds[key].hi) ctx.done('range');
        if (Object.keys(seenLargest).length >= 2) ctx.done('largest');
      } else if (lay.kind === 'flat') {
        m = { vi: s1 + ' + ' + s2 + ' = ' + L + ', đúng bằng que dài nhất. Hai que ngắn nằm thẳng trên que ' + L + ' và chạm nhau ngay trên nó. Ba đỉnh thẳng hàng nên không thành tam giác.',
          en: s1 + ' + ' + s2 + ' = ' + L + ', exactly the longest stick. The two short sticks lie flat on the ' + L + ' and meet right on it. The three corners are on one line: no triangle.' };
        ctx.done('flat');
      } else {
        m = { vi: s1 + ' + ' + s2 + ' = ' + (s1 + s2) + ' < ' + L + '. Dù nằm sát xuống que dài, hai que ngắn vẫn hở ' + (L - s1 - s2) + ', không chạm nhau. Không ghép được tam giác.',
          en: s1 + ' + ' + s2 + ' = ' + (s1 + s2) + ' < ' + L + '. Even lying flat on the long stick, the two short sticks are ' + (L - s1 - s2) + ' apart and never touch. No triangle.' };
        ctx.done('gap');
      }
      KL.ui.clear(msg).appendChild(bi(m));
      msg.setAttribute('data-kind', lay.kind);
    }

    render();
    return { destroy: function () {} };
  }
  sticks.model = model;

  KL.registerWidget('m7-triangle-sides/sticks', sticks);
})(typeof window !== 'undefined' ? window : globalThis);

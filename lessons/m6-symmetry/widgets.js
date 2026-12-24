/* [Opus] m6-symmetry widgets.
 *
 * "m6-symmetry/mirror" (gương và quay): the child picks a shape (triangle, square, rectangle, parallelogram,
 * isosceles trapezoid, circle) or a letter (H, N, S, A), predicts whether folding or turning will fit,
 * taps one of the ready-made lines to FOLD the shape over it (the machine flips a copy across the line and says whether
 * it lands exactly on the shape), and taps "Half-turn about O" to test the centre (the copy turns 180 degrees about O).
 *
 * Pure model (no DOM) is exposed as KL.widgets['m6-symmetry/mirror'].model for unit tests and for the lesson figures:
 *   reflect(points, axis)      axis = { a: {x,y}, b: {x,y} } (two points on the line)
 *   rotate180(points, center)  center = {x,y}
 *   same(pointsA, pointsB)     equal as sets of points (order free, tolerance 1e-6)
 *   sameSegs(segsA, segsB)     equal as sets of segments (order and direction free)
 *   isAxis(shapeId, lineId)    folding over that ready-made line maps the shape onto itself
 *   axesOf(shapeId)            ids of the ready-made lines that are axes (every true axis is among them)
 *   axisCount(shapeId)         number of axes (Infinity for the circle)
 *   hasCenter(shapeId)         a half-turn about the shape's point O maps it onto itself
 *   put(book, key, guess)      writes the FIRST guess of a case; a missed case opens again after another case is right
 *   tasks(book)                the tasks whose cases are all predicted right
 * SHAPES also holds the rhombus and the hexagon, for the figures and the tests only.
 * Coordinates are maths units: x to the right, y UP, shape centred on O = (0, 0).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var EPS = 1e-6;

  function P(x, y) { return { x: x, y: y }; }
  function polarU(r, deg) { var a = deg * Math.PI / 180; return P(r * Math.cos(a), r * Math.sin(a)); }
  function regular(n, r, startDeg) { var out = []; for (var i = 0; i < n; i++) out.push(polarU(r, startDeg + 360 * i / n)); return out; }
  function edges(pts) { return pts.map(function (p, i) { return [p, pts[(i + 1) % pts.length]]; }); }
  /** Line through O at `deg` degrees (maths convention). */
  function thru(deg, o) { o = o || P(0, 0); var d = polarU(1, deg); return { a: o, b: P(o.x + d.x, o.y + d.y) }; }
  function line(p, q) { return { a: p, b: q }; }

  /* ---------- the shapes ---------- */
  var TRI = regular(3, 1.5, 90);                                         // vertex on top
  var SQ = [P(1.2, 1.2), P(-1.2, 1.2), P(-1.2, -1.2), P(1.2, -1.2)];
  var RECT = [P(1.7, 1), P(-1.7, 1), P(-1.7, -1), P(1.7, -1)];
  var RHOMB = [P(1.7, 0), P(0, 1.1), P(-1.7, 0), P(0, -1.1)];
  var PARA = [P(-1.9, -1), P(1.1, -1), P(1.9, 1), P(-1.1, 1)];
  var TRAP = [P(-1.8, -1), P(1.8, -1), P(1, 1), P(-1, 1)];
  var HEX = regular(6, 1.5, 0);
  var LETTERS = {
    H: [[P(-1, -1.4), P(-1, 1.4)], [P(1, -1.4), P(1, 1.4)], [P(-1, 0), P(1, 0)]],
    N: [[P(-1, -1.4), P(-1, 1.4)], [P(-1, 1.4), P(1, -1.4)], [P(1, -1.4), P(1, 1.4)]],
    S: [[P(1, 1.4), P(-1, 1.4)], [P(-1, 1.4), P(-1, 0)], [P(-1, 0), P(1, 0)], [P(1, 0), P(1, -1.4)], [P(1, -1.4), P(-1, -1.4)]],
    A: [[P(-1, -1.4), P(0, 1.4)], [P(0, 1.4), P(1, -1.4)], [P(-0.625, -0.35), P(0.625, -0.35)]]   // bar ends lie on the legs
  };
  var diagRect = Math.atan2(1, 1.7) * 180 / Math.PI, diagRh = Math.atan2(0.55, 0.85) * 180 / Math.PI;

  var SHAPES = {
    tri: { group: 'shape', name: { vi: 'Tam giác đều', en: 'Equilateral triangle' }, pts: TRI,
      lines: [thru(90), thru(30), thru(150), thru(0)] },
    square: { group: 'shape', name: { vi: 'Hình vuông', en: 'Square' }, pts: SQ,
      lines: [thru(0), thru(45), thru(90), thru(135)] },
    rect: { group: 'shape', name: { vi: 'Hình chữ nhật', en: 'Rectangle' }, pts: RECT,
      lines: [thru(0), thru(90), line(RECT[2], RECT[0]), line(RECT[3], RECT[1])] },
    rhombus: { group: 'shape', name: { vi: 'Hình thoi', en: 'Rhombus' }, pts: RHOMB,
      lines: [thru(0), thru(90), thru(diagRh), thru(180 - diagRh)] },
    para: { group: 'shape', name: { vi: 'Hình bình hành', en: 'Parallelogram' }, pts: PARA,
      lines: [thru(0), line(P(-0.4, -1), P(0.4, 1)), line(PARA[0], PARA[2]), line(PARA[1], PARA[3])] },
    trap: { group: 'shape', name: { vi: 'Hình thang cân', en: 'Isosceles trapezoid' }, pts: TRAP,
      lines: [thru(90), thru(0), line(TRAP[0], TRAP[2]), line(TRAP[1], TRAP[3])] },
    hex: { group: 'shape', name: { vi: 'Lục giác đều', en: 'Regular hexagon' }, pts: HEX,
      lines: [thru(0), thru(30), thru(60), thru(90), thru(120), thru(150)] },
    circle: { group: 'shape', name: { vi: 'Hình tròn', en: 'Circle' }, r: 1.5,
      lines: [thru(0), thru(60), thru(90), thru(90, P(0.75, 0))] },
    H: { group: 'letter', name: { vi: 'Chữ H', en: 'Letter H' }, segs: LETTERS.H,
      lines: [thru(90), thru(0), line(P(-1, -1.4), P(1, 1.4)), line(P(1, -1.4), P(-1, 1.4))] },
    N: { group: 'letter', name: { vi: 'Chữ N', en: 'Letter N' }, segs: LETTERS.N,
      lines: [thru(90), thru(0), line(P(-1, 1.4), P(1, -1.4)), line(P(-1, -1.4), P(1, 1.4))] },
    S: { group: 'letter', name: { vi: 'Chữ S', en: 'Letter S' }, segs: LETTERS.S,
      lines: [thru(90), thru(0), line(P(-1, -1.4), P(1, 1.4)), line(P(1, -1.4), P(-1, 1.4))] },
    A: { group: 'letter', name: { vi: 'Chữ A', en: 'Letter A' }, segs: LETTERS.A,
      lines: [thru(90), thru(0), line(P(-1, -1.4), P(1, 1.4)), line(P(1, -1.4), P(-1, 1.4))] }
  };
  Object.keys(SHAPES).forEach(function (k) {
    var s = SHAPES[k];
    s.id = k; s.center = P(0, 0);
    if (s.pts) s.segs = edges(s.pts);
    s.lines.forEach(function (l, i) { l.id = String(i + 1); });
  });

  /* ---------- pure geometry ---------- */
  function reflectPoint(p, axis) {
    var dx = axis.b.x - axis.a.x, dy = axis.b.y - axis.a.y, L2 = dx * dx + dy * dy;
    var t = ((p.x - axis.a.x) * dx + (p.y - axis.a.y) * dy) / L2;
    var fx = axis.a.x + t * dx, fy = axis.a.y + t * dy;
    return P(2 * fx - p.x, 2 * fy - p.y);
  }
  function near(p, q) { return Math.abs(p.x - q.x) < EPS && Math.abs(p.y - q.y) < EPS; }
  function sameSeg(s, t) { return (near(s[0], t[0]) && near(s[1], t[1])) || (near(s[0], t[1]) && near(s[1], t[0])); }
  function matchAll(A, B, eq) {
    if (A.length !== B.length) return false;
    var used = B.map(function () { return false; });
    return A.every(function (a) {
      for (var i = 0; i < B.length; i++) if (!used[i] && eq(a, B[i])) { used[i] = true; return true; }
      return false;
    });
  }
  function distToLine(p, axis) {
    var dx = axis.b.x - axis.a.x, dy = axis.b.y - axis.a.y;
    return Math.abs((p.x - axis.a.x) * dy - (p.y - axis.a.y) * dx) / Math.sqrt(dx * dx + dy * dy);
  }

  var model = {
    SHAPES: SHAPES,
    /** Shapes on the buttons. The rhombus and the hexagon are left out: questions p-rhombus and p-hex ask for their axes. */
    ORDER: ['tri', 'square', 'rect', 'para', 'trap', 'circle', 'H', 'N', 'S', 'A'],
    reflect: function (points, axis) { return points.map(function (p) { return reflectPoint(p, axis); }); },
    rotate180: function (points, center) { center = center || P(0, 0); return points.map(function (p) { return P(2 * center.x - p.x, 2 * center.y - p.y); }); },
    same: function (A, B) { return matchAll(A, B, near); },
    sameSegs: function (A, B) { return matchAll(A, B, sameSeg); },
    reflectSegs: function (segs, axis) { return segs.map(function (s) { return model.reflect(s, axis); }); },
    rotateSegs: function (segs, center) { return segs.map(function (s) { return model.rotate180(s, center); }); },
    line: function (shapeId, lineId) { var s = SHAPES[shapeId]; return s && s.lines.filter(function (l) { return l.id === String(lineId); })[0]; },
    /** Does folding over `axis` (a ready-made line id, or any { a, b } line) map the shape onto itself? */
    isAxis: function (shapeId, lineOrId) {
      var s = SHAPES[shapeId], axis = typeof lineOrId === 'object' ? lineOrId : model.line(shapeId, lineOrId);
      if (!s || !axis) return false;
      if (s.r) return distToLine(s.center, axis) < EPS;        // circle: every line through the centre, and only those
      return model.sameSegs(model.reflectSegs(s.segs, axis), s.segs);
    },
    axesOf: function (shapeId) { var s = SHAPES[shapeId]; return s ? s.lines.filter(function (l) { return model.isAxis(shapeId, l); }).map(function (l) { return l.id; }) : []; },
    axisCount: function (shapeId) { return SHAPES[shapeId] && SHAPES[shapeId].r ? Infinity : model.axesOf(shapeId).length; },
    hasCenter: function (shapeId) {
      var s = SHAPES[shapeId];
      if (!s) return false;
      if (s.r) return true;
      return model.sameSegs(model.rotateSegs(s.segs, s.center), s.segs);
    },
    /** In-between picture of a fold: t = 0 the shape, t = 1 its mirror image (the copy is squashed across the line). */
    foldAt: function (points, axis, t) {
      return points.map(function (p) {
        var q = reflectPoint(p, axis), fx = (p.x + q.x) / 2, fy = (p.y + q.y) / 2, k = 1 - 2 * t;
        return P(fx + (p.x - fx) * k, fy + (p.y - fy) * k);
      });
    },
    turnAt: function (points, center, deg) {
      var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      return points.map(function (p) { var x = p.x - center.x, y = p.y - center.y; return P(center.x + x * c - y * s, center.y + x * s + y * c); });
    }
  };

  /* ---------- predictions: one book for the whole widget ---------- */
  /** A case is one shape with one test: "rect:3" (fold over line 3) or "rect:turn" (half-turn about O). */
  model.key = function (shapeId, test) { return shapeId + ':' + test; };
  model.TESTS = [].concat.apply([], model.ORDER.map(function (k) { return SHAPES[k].lines.map(function (l) { return model.key(k, l.id); }).concat(model.key(k, 'turn')); }));
  /** Does the shape land exactly on itself in this case? */
  model.fits = function (key) { var p = key.split(':'); return p[1] === 'turn' ? model.hasCenter(p[0]) : model.isAxis(p[0], p[1]); };
  /** "Fits" stands on the left for one shape and on the right for the next one. */
  model.fitsFirst = function (shapeId) { return model.ORDER.indexOf(shapeId) % 2 === 0; };
  model.book = function () { return { state: {}, guess: {} }; };
  /** Writes the first guess ('yes' | 'no') of a case. Wrong: the case is used up. Right: every used case opens again. It also opens the
   *  used cases when no open case is left, so that nobody gets stuck. Returns null when the case already has a guess, else { ok, opened }. */
  model.put = function (book, key, guess) {
    if (book.state[key]) return null;
    var ok = (guess === 'yes') === model.fits(key), opened = 0;
    book.state[key] = ok ? 'right' : 'used'; book.guess[key] = guess;
    if (ok || model.TESTS.every(function (k) { return book.state[k]; })) Object.keys(book.state).forEach(function (k) {
      if (book.state[k] === 'used') { delete book.state[k]; delete book.guess[k]; opened++; }
    });
    return { ok: ok, opened: opened };
  };
  /** Tasks whose cases are all predicted right at the first guess. */
  model.tasks = function (book) {
    function right(k, t) { return book.state[model.key(k, t)] === 'right'; }
    function lines(k) { return SHAPES[k].lines.filter(function (l) { return right(k, l.id); }).length; }
    var out = [];
    if ((right('rect', '1') || right('rect', '2')) && (right('rect', '3') || right('rect', '4'))) out.push('rectdiag');
    if (lines('square') === 4) out.push('square-4');
    if (lines('para') >= 2 && right('para', 'turn')) out.push('para');
    if (lines('N') >= 2 && right('N', 'turn')) out.push('letter-n');
    return out;
  };

  /* ---------- the widget ---------- */
  function mirror(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 400, H = 372, OX = 200, OY = 186, K = 62, HALF = 2.4;
    var LINE_COLORS = ['#7c3aed', '#0d9488', '#db2777', '#ca8a04'];
    var O_AT = { H: [32, 30], S: [32, 30], N: [32, -13], A: [11, 52], para: [10, 35] };   // where the name O stands clear of lines and strokes
    var props = (ctx && ctx.props) || {};
    var shapeId = model.ORDER.indexOf(props.shape) >= 0 ? props.shape : 'rect';
    var book = model.book();                      // first guesses; nothing on screen clears it
    var ticked = {};
    var anim = null;                              // { kind: 'fold'|'turn', line, t, guess }
    var result = null;                            // { kind, line, ok }
    var guess = null;                             // 'yes' | 'no' | null, waiting for its test

    KL.ui.addStyle('m6-symmetry', '.msym-row{display:flex;flex-wrap:wrap;gap:.5rem 1rem;margin-top:.5rem}' +
      '.msym-lines button{min-width:3.2rem}.msym-row button[data-ok="yes"]{border-color:var(--ok);background:#ecfdf5}' +
      '.msym-row button[data-ok="no"]{border-color:var(--no);background:#fef2f2}');

    var svg = S.create(W, H, { alt: altText(), maxWidth: 520 });
    var gLines = el('g'), gShape = el('g'), gGhost = el('g'), gTop = el('g');
    [gShape, gLines, gGhost, gTop].forEach(function (n) { svg.appendChild(n); });

    /* The button elements stay the same all the time, so the keyboard focus is kept. */
    var shapeBox = h('div.wk-seg', { role: 'group', 'data-role': 'shapes' });
    var letterBox = h('div.wk-seg', { role: 'group', 'data-role': 'letters' });
    var guessBox = h('div.wk-seg', { role: 'group', 'data-role': 'guess' });
    var lineBox = h('div.wk-seg.msym-lines', { role: 'group', 'data-role': 'lines' });
    var shapeBtns = model.ORDER.map(function (k) {
      var s = SHAPES[k], b = h('button', { type: 'button', 'data-shape': k, onclick: function () { if (!anim) pick(k); } }, bi(s.group === 'letter' ? { vi: k, en: k } : s.name));
      (s.group === 'letter' ? letterBox : shapeBox).appendChild(b);
      return b;
    });
    var guessBtns = [0, 1].map(function (i) { var b = h('button', { type: 'button', onclick: function () { pickGuess(guessAt(i)); } }); guessBox.appendChild(b); return b; });
    var lineBtns = ['1', '2', '3', '4'].map(function (id) {
      var b = h('button', { type: 'button', 'data-line': id, 'aria-label': KL.i18n.plain({ vi: 'Gấp theo đường số ' + id, en: 'Fold over line ' + id }), onclick: function () { start('fold', model.line(shapeId, id)); } }, id);
      lineBox.appendChild(b);
      return b;
    });
    var turnBtn = h('button.wk-btn', { type: 'button', 'data-role': 'turn', onclick: function () { start('turn', null); } },
      bi({ vi: 'Quay nửa vòng quanh O', en: 'Half-turn about O' }));
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    host.appendChild(svg);
    host.appendChild(h('div.msym-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Chọn hình', en: 'Pick a shape' }, 'span', 'wk-label'), shapeBox]),
      h('div.wk-group', null, [bi({ vi: 'hoặc chữ cái', en: 'or a letter' }, 'span', 'wk-label'), letterBox])
    ]));
    host.appendChild(h('div.msym-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Đoán trước khi thử', en: 'Predict before testing' }, 'span', 'wk-label'), guessBox])
    ]));
    host.appendChild(h('div.msym-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Gấp theo đường số…', en: 'Fold over line number…' }, 'span', 'wk-label'), lineBox]),
      h('div.wk-group', null, [bi({ vi: 'Thử tâm', en: 'Test the centre' }, 'span', 'wk-label'), turnBtn])
    ]));
    host.appendChild(readout);
    host.appendChild(msg);

    function altText() {
      var n = SHAPES[shapeId].name;
      return { vi: n.vi + ' với bốn đường thẳng đánh số để thử gấp và điểm O để thử quay nửa vòng', en: n.en + ' with four numbered lines to try folding over and point O for a half-turn' };
    }
    function guessAt(i) { return (i === 0) === model.fitsFirst(shapeId) ? 'yes' : 'no'; }
    function stateOf(test) { return book.state[model.key(shapeId, test)]; }
    function X(p) { return +(OX + K * p.x).toFixed(1); }
    function Y(p) { return +(OY - K * p.y).toFixed(1); }
    function polyPts(pts) { return pts.map(function (p) { return X(p) + ',' + Y(p); }).join(' '); }
    function lineEnds(l) {
      var dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, n = Math.sqrt(dx * dx + dy * dy); dx /= n; dy /= n;
      // centre the drawn piece on the foot of O on the line
      var t = -(l.a.x * dx + l.a.y * dy), m = P(l.a.x + t * dx, l.a.y + t * dy);
      if (dy < -EPS || (Math.abs(dy) < EPS && dx < 0)) { dx = -dx; dy = -dy; }       // label end: the upper (or right) one
      return { p: P(m.x - HALF * dx, m.y - HALF * dy), q: P(m.x + HALF * dx, m.y + HALF * dy), lab: P(m.x + (HALF + 0.27) * dx, m.y + (HALF + 0.27) * dy) };
    }
    function drawFigure(g, sh, pts, segs, center, style) {
      if (sh.r) {
        g.appendChild(el('circle', { cx: X(center), cy: Y(center), r: K * sh.r, fill: style.fill, 'fill-opacity': style.op, stroke: style.stroke, 'stroke-width': style.w, 'stroke-dasharray': style.dash || null }));
      } else if (sh.pts) {
        g.appendChild(el('polygon', { points: polyPts(pts), fill: style.fill, 'fill-opacity': style.op, stroke: style.stroke, 'stroke-width': style.w, 'stroke-linejoin': 'round', 'stroke-dasharray': style.dash || null }));
      } else {
        segs.forEach(function (s) {
          g.appendChild(el('line', { x1: X(s[0]), y1: Y(s[0]), x2: X(s[1]), y2: Y(s[1]), stroke: style.letter, 'stroke-width': style.lw, 'stroke-linecap': 'round', 'stroke-opacity': style.lop }));
        });
      }
    }

    function draw() {
      var sh = SHAPES[shapeId], showO = true;
      [gLines, gShape, gGhost, gTop].forEach(S.clear);
      svg.setAttribute('aria-label', KL.i18n.plain(altText()));
      drawFigure(gShape, sh, sh.pts, sh.segs, sh.center, { fill: '#93c5fd', op: 0.55, stroke: C.ink, w: 3, letter: '#1d4ed8', lw: 22, lop: 0.9 });
      // candidate lines: green or red only after the child has predicted and tested them
      sh.lines.forEach(function (l, i) {
        var e = lineEnds(l), col = stateOf(l.id) ? (model.isAxis(shapeId, l) ? C.green : C.red) : LINE_COLORS[i];
        var active = (anim && anim.line === l) || (result && result.line === l);
        gLines.appendChild(el('line', { x1: X(e.p), y1: Y(e.p), x2: X(e.q), y2: Y(e.q), stroke: col, 'stroke-width': active ? 5 : 3, 'stroke-dasharray': '10 7', 'stroke-linecap': 'round', 'data-line': l.id }));
        gLines.appendChild(el('circle', { cx: X(e.lab), cy: Y(e.lab), r: 15, fill: '#fff', stroke: col, 'stroke-width': 3 }));
        gLines.appendChild(el('text', { x: X(e.lab), y: Y(e.lab) + 7, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: C.ink, text: l.id }));
      });
      // the moving copy
      if (anim || result) {
        var kind = anim ? anim.kind : result.kind, t = anim ? anim.t : 1, ln = anim ? anim.line : result.line;
        var map = function (pts) { return kind === 'fold' ? model.foldAt(pts, ln, t) : model.turnAt(pts, sh.center, 180 * t); };
        var ok = result && !anim ? result.ok : null;
        var col = ok === true ? C.green : (ok === false ? C.red : C.orange);
        var c2 = map([sh.center])[0];
        drawFigure(gGhost, sh, sh.pts ? map(sh.pts) : null, sh.segs ? sh.segs.map(map) : null, c2,
          { fill: col, op: 0.25, stroke: col, w: 4, dash: '9 6', letter: col, lw: 10, lop: 0.85 });
        // a marked corner (or stroke end) shows where it travels
        var mark = sh.pts ? sh.pts[0] : (sh.r ? P(sh.r, 0) : sh.segs[0][0]);
        var m2 = map([mark])[0];
        gGhost.appendChild(el('circle', { cx: X(mark), cy: Y(mark), r: 7, fill: C.ink }));
        gGhost.appendChild(el('circle', { cx: X(m2), cy: Y(m2), r: 7, fill: '#fff', stroke: col, 'stroke-width': 4 }));
        showO = sh.group !== 'letter' || ok === true;      // the strokes of a copy that is off would run over the name O
      }
      gTop.appendChild(el('circle', { cx: OX, cy: OY, r: 6, fill: C.ink }));
      if (showO) {
        var at = O_AT[shapeId] || [11, 31];
        gTop.appendChild(el('text', { x: OX + at[0], y: OY + at[1], 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: C.ink, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', text: 'O' }));
      }
      drawButtons();
      drawReadout();
    }

    function pickGuess(val) {
      if (anim || guess !== null) return;       // the prediction stays until a line or the half-turn is tested
      guess = val;
      say(val === 'yes'
        ? { vi: 'Con đoán sẽ chồng khít. Giờ bấm một số để gấp hoặc bấm “Quay nửa vòng quanh O” để kiểm chứng.', en: 'You predicted an exact fit. Now tap a line number to fold or tap “Half-turn about O” to check.' }
        : { vi: 'Con đoán sẽ không khít. Giờ bấm một số để gấp hoặc bấm “Quay nửa vòng quanh O” để kiểm chứng.', en: 'You predicted no fit. Now tap a line number to fold or tap “Half-turn about O” to check.' });
      drawButtons();
    }

    function mark(btn, test) {
      if (stateOf(test)) btn.setAttribute('data-ok', model.fits(model.key(shapeId, test)) ? 'yes' : 'no'); else btn.removeAttribute('data-ok');
      btn.setAttribute('aria-disabled', anim ? 'true' : 'false');
    }
    function drawButtons() {
      shapeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-shape') === shapeId ? 'true' : 'false'); });
      guessBtns.forEach(function (b, i) {
        var v = guessAt(i);
        if (b.getAttribute('data-guess') !== v) { b.setAttribute('data-guess', v); KL.ui.clear(b).appendChild(bi(v === 'yes' ? { vi: 'Chồng khít', en: 'Fits' } : { vi: 'Không khít', en: 'Does not fit' })); }
        b.setAttribute('aria-pressed', guess === v ? 'true' : 'false');
        b.setAttribute('aria-disabled', anim || guess !== null ? 'true' : 'false');
      });
      lineBtns.forEach(function (b) { mark(b, b.getAttribute('data-line')); });
      mark(turnBtn, 'turn');
    }

    function drawReadout() {
      KL.ui.clear(readout);
      var lines = SHAPES[shapeId].lines, t = lines.filter(function (l) { return stateOf(l.id); }), f = t.filter(function (l) { return model.isAxis(shapeId, l); }).length;
      readout.appendChild(h('span.wk-value', { 'data-role': 'tried' }, bi({ vi: 'Đã thử ' + t.length + '/' + lines.length + ' đường', en: 'Tried ' + t.length + '/' + lines.length + ' lines' })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'found' }, bi({ vi: 'Trục tìm được: ' + f, en: 'Axes found: ' + f })));
      if (stateOf('turn')) readout.appendChild(h('span.wk-value', { 'data-role': 'center' }, bi(model.hasCenter(shapeId) ? { vi: 'O là tâm đối xứng', en: 'O is a centre of symmetry' } : { vi: 'O không phải tâm', en: 'O is not a centre' })));
    }

    function say(t) { KL.ui.clear(msg).appendChild(bi(t)); }

    function pick(k) {
      shapeId = k; anim = null; result = null; guess = null;
      say({ vi: SHAPES[k].name.vi + '. Con đoán trước (Chồng khít hay Không khít), rồi bấm một số để gấp hoặc bấm “Quay nửa vòng quanh O”.',
        en: SHAPES[k].name.en + '. Predict first (Fits or Does not fit), then tap a line number to fold or tap “Half-turn about O”.' });
      draw();
    }

    function start(kind, l) {
      if (anim) return;
      var known = stateOf(kind === 'fold' ? l.id : 'turn');       // a decided case is only played again; it takes no new prediction
      if (!known && guess === null) {
        say({ vi: 'Con đoán trước đã: Chồng khít hay Không khít?', en: 'Predict first: Fits or Does not fit?' });
        return;
      }
      result = null;
      anim = { kind: kind, line: l, t: 0 };
      if (S.reducedMotion()) { anim.t = 1; finish(); } else draw();
    }

    function finish() {
      var a = anim, test = a.kind === 'fold' ? a.line.id : 'turn', key = model.key(shapeId, test), first = null, said = book.guess[key];
      anim = null;
      result = { kind: a.kind, line: a.line, ok: model.fits(key) };
      if (!book.state[key]) { said = guess; guess = null; first = model.put(book, key, said); }
      say(resultText(a, key, said, first));
      draw();
      if (first && ctx && ctx.done) model.tasks(book).forEach(function (id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } });
    }

    /** True on every replay: it speaks of the first prediction, which cannot change any more. */
    function resultText(a, key, said, first) {
      var sh = SHAPES[shapeId], fit = model.fits(key), right = (said === 'yes') === fit, letter = sh.group === 'letter', v = [], e = [];
      var whoVi = letter ? 'chữ ' + shapeId : sh.name.vi.toLowerCase(), whoEn = letter ? 'the letter ' + shapeId : 'the ' + sh.name.en.toLowerCase();
      var W2 = { yes: ['chồng khít', 'an exact fit'], no: ['không khít', 'no fit'] }, got = fit ? 'yes' : 'no';
      if (right) { v.push('Dự đoán của con đúng.'); e.push('Your prediction is right.'); }
      else { v.push('Con đoán ' + W2[said][0] + ', kết quả là ' + W2[got][0] + '.'); e.push('You predicted ' + W2[said][1] + '; the result is ' + W2[got][1] + '.'); }
      if (a.kind === 'turn') {
        if (fit) { v.push('Quay nửa vòng (180°) quanh O, ' + whoVi + ' chồng khít chính nó. O là tâm đối xứng.'); e.push('After a half-turn (180°) about O, ' + whoEn + ' lands exactly on itself. O is a centre of symmetry.'); }
        else { v.push('Quay nửa vòng quanh O, ' + whoVi + ' không chồng khít (phần đỏ lệch ra). Hình này không có tâm đối xứng.'); e.push('After a half-turn about O, ' + whoEn + ' does not fit (the red copy is off). This shape has no centre of symmetry.'); }
      } else {
        var n = a.line.id;
        if (fit) { v.push('Chồng khít! Đường số ' + n + ' là một trục đối xứng của ' + whoVi + '.'); e.push('A perfect fit! Line ' + n + ' is an axis of symmetry of ' + whoEn + '.'); }
        else if (sh.r) { v.push('Phần lật sang (màu đỏ) lệch ra ngoài. Đường số ' + n + ' không đi qua tâm nên không phải trục đối xứng.'); e.push('The flipped copy (red) is off. Line ' + n + ' misses the centre, so it is not an axis of symmetry.'); }
        else { v.push('Phần lật sang (màu đỏ) thò ra ngoài hình. Đường số ' + n + ' không phải trục đối xứng.'); e.push('The flipped copy (red) sticks out of the shape. Line ' + n + ' is not an axis of symmetry.'); }
        if (sh.lines.every(function (l) { return stateOf(l.id); })) { var c = countText(); v.push(c.vi); e.push(c.en); }
      }
      if (!right && !(first && first.opened)) { v.push('Con thử một trường hợp khác rồi hãy quay lại.'); e.push('Try another case, then come back.'); }
      if (first && first.opened) { v.push('Con được thử lại trường hợp đã đoán sai.'); e.push('You can try the missed case again.'); }
      if (right) { var m = missing(); if (m) { v.push(m.vi); e.push(m.en); } }
      return { vi: v.join(' '), en: e.join(' ') };
    }

    /** What the task about this shape still needs; it names tests, never their results. */
    function missing() {
      function ok(t) { return stateOf(t) === 'right'; }
      if (shapeId === 'rect') {
        if (!ok('1') && !ok('2')) return { vi: 'Còn một đường giữa nữa: số 1 hoặc số 2.', en: 'Still to do: one middle line, 1 or 2.' };
        if (!ok('3') && !ok('4')) return { vi: 'Còn một đường chéo nữa: số 3 hoặc số 4.', en: 'Still to do: one diagonal, 3 or 4.' };
      }
      if (shapeId === 'para' || shapeId === 'N') {
        var n = SHAPES[shapeId].lines.filter(function (l) { return ok(l.id); }).length;
        if (n < 2) return { vi: 'Con đoán đúng thêm ' + (2 - n) + ' đường gấp nữa nhé.', en: 'Predict ' + (2 - n) + ' more fold' + (n === 1 ? '' : 's') + ' right.' };
        if (!ok('turn')) return { vi: 'Còn phép quay nửa vòng nữa.', en: 'Still to do: the half-turn.' };
      }
      return null;
    }

    function countText() {
      var n = model.axisCount(shapeId);
      if (n === Infinity) return { vi: 'Hình tròn có vô số trục: mọi đường đi qua tâm.', en: 'A circle has infinitely many axes: every line through the centre.' };
      if (n === 0) return { vi: 'Không đường nào là trục: hình này không có trục đối xứng.', en: 'No line works: this shape has no axis of symmetry.' };
      return { vi: 'Hình này có đúng ' + n + ' trục đối xứng.', en: 'This shape has exactly ' + n + (n === 1 ? ' axis' : ' axes') + ' of symmetry.' };
    }

    function frame(dt) {
      if (!anim) return;
      anim.t = Math.min(1, anim.t + dt / 1.1);
      if (anim.t >= 1) finish(); else draw();
    }

    pick(shapeId);
    var stop = S.animate(host, frame);
    return { destroy: function () { stop(); } };
  }
  mirror.model = model;

  KL.registerWidget('m6-symmetry/mirror', mirror);
})(typeof window !== 'undefined' ? window : globalThis);

/* [Opus] m6-symmetry: Hình có trục đối xứng, hình có tâm đối xứng (Toán 6 KNTT, Chương V Bài 21–22).
 * Original content and figures. Graph data (title, ref) lives in lessons/manifest.js.
 * Every shape is taken from this lesson's own widget model (widgets.js loads first), and every drawn axis or centre is
 * checked numerically when the figure is built: a wrong axis throws, so the lesson fails to load and the tests go red.
 * Colour code: GREEN dashed = an axis of symmetry, RED dashed = a line that is NOT an axis, ORANGE dot = centre O,
 * ORANGE dashed outline = the copy after folding or turning.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['m6-symmetry/mirror'].model, SH = M.SHAPES;
  var INK = '#1e293b', BLUE = '#1d4ed8', FILL = '#bfdbfe', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c', MUTED = '#64748b', PURPLE = '#7c3aed';

  function must(ok, what) { if (!ok) throw new Error('m6-symmetry figure is wrong: ' + what); }
  function f(n) { return Math.round(n * 10) / 10; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function big(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" fill="#f8fafc"/>' + inner + '</svg>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function cross(x, y, s, color) { return '<path d="M' + (x - s) + ',' + (y - s) + ' L' + (x + s) + ',' + (y + s) + ' M' + (x + s) + ',' + (y - s) + ' L' + (x - s) + ',' + (y + s) + '" stroke="' + (color || RED) + '" stroke-width="6" stroke-linecap="round"/>'; }
  function tick(x, y, color) { return '<path d="M' + (x - 10) + ',' + (y + 12) + ' l8,9 l16,-22" fill="none" stroke="' + (color || GREEN) + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** Line through O at deg degrees (maths convention), used for the circle. */
  function thru(deg) { var a = deg * Math.PI / 180; return { a: { x: 0, y: 0 }, b: { x: Math.cos(a), y: Math.sin(a) } }; }

  /* ---------- drawing a model shape at (cx, cy), k pixels per unit (maths y up -> screen y down) ---------- */
  function X(cx, k, p) { return f(cx + k * p.x); }
  function Y(cy, k, p) { return f(cy - k * p.y); }
  function allPts(sh) { return sh.pts || [].concat.apply([], sh.segs); }
  function body(sh, cx, cy, k, pts, segs, st) {
    if (sh.r) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(k * sh.r) + '" fill="' + st.fill + '" fill-opacity="' + (st.op == null ? 1 : st.op) + '" stroke="' + st.stroke + '" stroke-width="' + st.w + '"' + (st.dash ? ' stroke-dasharray="' + st.dash + '"' : '') + '/>';
    if (sh.pts) return '<polygon points="' + pts.map(function (p) { return X(cx, k, p) + ',' + Y(cy, k, p); }).join(' ') + '" fill="' + st.fill + '" fill-opacity="' + (st.op == null ? 1 : st.op) + '" stroke="' + st.stroke + '" stroke-width="' + st.w + '" stroke-linejoin="round"' + (st.dash ? ' stroke-dasharray="' + st.dash + '"' : '') + '/>';
    return segs.map(function (s) { return ln(X(cx, k, s[0]), Y(cy, k, s[0]), X(cx, k, s[1]), Y(cy, k, s[1]), st.letter || BLUE, st.lw || k * 0.3); }).join('');
  }
  /** End points (screen) of a drawn piece of line l, just longer than the shape along that line. */
  function lineEnds(sh, l, cx, cy, k, pad) {
    var dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, n = Math.sqrt(dx * dx + dy * dy); dx /= n; dy /= n;
    var t0 = -((l.a.x) * dx + (l.a.y) * dy), m = { x: l.a.x + t0 * dx, y: l.a.y + t0 * dy }, ext = 0;
    if (sh.r) ext = sh.r; else allPts(sh).forEach(function (p) { ext = Math.max(ext, Math.abs((p.x - m.x) * dx + (p.y - m.y) * dy)); });
    ext += pad == null ? 0.35 : pad;
    var p = { x: m.x - ext * dx, y: m.y - ext * dy }, q = { x: m.x + ext * dx, y: m.y + ext * dy };
    return [X(cx, k, p), Y(cy, k, p), X(cx, k, q), Y(cy, k, q)];
  }
  /** o: { axes: [lineId] | 'all', lines: [line objects that must be axes], bad: [lineId], center: true, noCenter: true, fill, letter, pad } */
  function shape(id, cx, cy, k, o) {
    o = o || {};
    var sh = SH[id], s = body(sh, cx, cy, k, sh.pts, sh.segs, { fill: o.fill || FILL, stroke: INK, w: 3, letter: o.letter, lw: o.lw });
    var axes = (o.axes === 'all' ? M.axesOf(id) : (o.axes || [])).map(function (a) { return M.line(id, a); }).concat(o.lines || []);
    if (o.axes === 'all' && !sh.r) must(axes.length === M.axisCount(id), id + ' axis count');
    axes.forEach(function (l) { must(M.isAxis(id, l), id + ': a drawn axis is not an axis'); var e = lineEnds(sh, l, cx, cy, k, o.pad); s += ln(e[0], e[1], e[2], e[3], GREEN, o.aw || 3.5, '10 7'); });
    (o.bad || []).forEach(function (a) { var l = M.line(id, a); must(!M.isAxis(id, l), id + ': a crossed-out line is an axis'); var e = lineEnds(sh, l, cx, cy, k, o.pad); s += ln(e[0], e[1], e[2], e[3], RED, 3.5, '10 7'); });
    if (o.center) { must(M.hasCenter(id), id + ': drawn centre is not a centre'); s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (o.cr || 7) + '" fill="' + ORANGE + '" stroke="#fff" stroke-width="2.5"/>'; }
    if (o.noCenter) must(!M.hasCenter(id), id + ': said to have no centre but has one');
    return s;
  }
  /** Extra display-only letters (Z: centre only; M: vertical axis only) verified via M.sameSegs. */
  var EXTRA_LETTERS = {
    Z: { segs: [[{ x: -1, y: 1.4 }, { x: 1, y: 1.4 }], [{ x: 1, y: 1.4 }, { x: -1, y: -1.4 }], [{ x: -1, y: -1.4 }, { x: 1, y: -1.4 }]] },
    M: { segs: [[{ x: -1.1, y: -1.4 }, { x: -1.1, y: 1.4 }], [{ x: -1.1, y: 1.4 }, { x: 0, y: -0.1 }], [{ x: 0, y: -0.1 }, { x: 1.1, y: 1.4 }], [{ x: 1.1, y: 1.4 }, { x: 1.1, y: -1.4 }]] }
  };
  function drawExtraLetter(id, cx, cy, k, o) {
    o = o || {};
    var sh = EXTRA_LETTERS[id], s = body(sh, cx, cy, k, null, sh.segs, { letter: o.letter || BLUE, lw: o.lw || k * 0.3 });
    if (o.vertAxis) {
      must(M.sameSegs(M.reflectSegs(sh.segs, thru(90)), sh.segs), id + ' vertical axis');
      s += ln(cx, cy - k * 1.75, cx, cy + k * 1.75, GREEN, 3.5, '10 7');
    }
    if (o.center) {
      must(M.sameSegs(M.rotateSegs(sh.segs, { x: 0, y: 0 }), sh.segs), id + ' centre');
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (o.cr || 7) + '" fill="' + ORANGE + '" stroke="#fff" stroke-width="2.5"/>';
    }
    if (o.noCenter) must(!M.sameSegs(M.rotateSegs(sh.segs, { x: 0, y: 0 }), sh.segs), id + ' no centre');
    return s;
  }
  /** The orange copy of a shape folded over a line that is NOT an axis (so it visibly sticks out). */
  function foldedCopy(id, lineId, cx, cy, k) {
    var sh = SH[id], l = M.line(id, lineId);
    must(!M.isAxis(id, l), id + ': the fold should fail');
    return body(sh, cx, cy, k, M.reflect(sh.pts, l), null, { fill: ORANGE, op: 0.22, stroke: ORANGE, w: 3.5, dash: '9 6' });
  }
  function vLabel(id, idx, name, cx, cy, k, dx, dy) { var p = SH[id].pts[idx]; return L(X(cx, k, p) + dx, Y(cy, k, p) + dy, name); }
  /** Half-circle arrow around (cx, cy) from angle a0 to a1 (degrees, maths convention). */
  function turnArrow(cx, cy, r, a0, a1, color) {
    var p0 = { x: cx + r * Math.cos(a0 * Math.PI / 180), y: cy - r * Math.sin(a0 * Math.PI / 180) };
    var p1 = { x: cx + r * Math.cos(a1 * Math.PI / 180), y: cy - r * Math.sin(a1 * Math.PI / 180) };
    var sweep = a1 < a0 ? 1 : 0, s = '<path d="M' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 0 ' + sweep + ' ' + f(p1.x) + ',' + f(p1.y) + '" fill="none" stroke="' + (color || PURPLE) + '" stroke-width="4" stroke-dasharray="9 6"/>';
    var t = (a1 < a0 ? -1 : 1), ta = (a1 + t * 90) * Math.PI / 180, hx = Math.cos(ta), hy = -Math.sin(ta);
    var bx = p1.x - 14 * hx, by = p1.y - 14 * hy, nx = -hy, ny = hx;
    return s + '<path d="M' + f(bx + 7 * nx) + ',' + f(by + 7 * ny) + ' L' + f(p1.x) + ',' + f(p1.y) + ' L' + f(bx - 7 * nx) + ',' + f(by - 7 * ny) + '" fill="none" stroke="' + (color || PURPLE) + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** Curved (quadratic) arrow from (x0,y0) bending toward (qx,qy) and ending at (x1,y1). */
  function curveArrow(x0, y0, qx, qy, x1, y1, color) {
    var dx = x1 - qx, dy = y1 - qy, n = Math.sqrt(dx * dx + dy * dy); dx /= n; dy /= n;
    var bx = x1 - 15 * dx, by = y1 - 15 * dy;
    return '<path d="M' + x0 + ',' + y0 + ' Q' + qx + ',' + qy + ' ' + x1 + ',' + y1 + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-dasharray="9 6"/>' +
      '<path d="M' + f(bx - 8 * dy) + ',' + f(by + 8 * dx) + ' L' + x1 + ',' + y1 + ' L' + f(bx + 8 * dy) + ',' + f(by - 8 * dx) + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ---------- butterfly: the right half is the exact mirror image of the left half (transform over x = 200) ---------- */
  var wingHalf = '<ellipse cx="150" cy="84" rx="54" ry="36" transform="rotate(-24 150 84)" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>' +
    '<ellipse cx="162" cy="146" rx="38" ry="27" transform="rotate(28 162 146)" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>' +
    '<circle cx="132" cy="76" r="10" fill="#fff7ed"/><circle cx="158" cy="148" r="7" fill="#fff7ed"/>' +
    '<path d="M196,74 Q186,40 168,30" fill="none" stroke="#431407" stroke-width="3" stroke-linecap="round"/>';
  function butterfly(withAxis, noName) {
    var s = '<g>' + wingHalf + '</g><g transform="matrix(-1 0 0 1 400 0)">' + wingHalf + '</g>' +
      '<ellipse cx="200" cy="114" rx="8" ry="50" fill="#431407"/>';
    if (withAxis) s += ln(200, 18, 200, 204, GREEN, 4, '10 7') + (noName ? '' : L(212, 204, 'd', GREEN, 21, 'start'));
    return s;
  }

  /* ---------- 1. hook: fold a rectangle along its diagonal? (place 1 of 2 for rectangle diagonal) ---------- */
  var picHook = pic(shape('rect', 200, 130, 55, { fill: '#fef9c3' }) +
    (function () { var e = lineEnds(SH.rect, M.line('rect', '3'), 200, 130, 55, 0.25); return ln(e[0], e[1], e[2], e[3], PURPLE, 4, '10 7'); })() +
    curveArrow(258, 162, 236, 62, 150, 102, PURPLE) +
    T(200, 36, 'Gấp theo đường chéo?', 'Fold along the diagonal?', { size: 23, weight: 800, fill: PURPLE }));

  /* ---------- 2. chain: axis of symmetry (no rectangle diagonal, no "2 trục") ---------- */
  var picButterfly = pic(butterfly(true));
  var picPair = pic((function () {
    var cx = 200, cy = 122, k = 48, s = shape('trap', cx, cy, k, { axes: ['1'] });
    var A = SH.trap.pts[3], A2 = SH.trap.pts[2], B = SH.trap.pts[0], B2 = SH.trap.pts[1];
    var Ar = M.reflect([A, B], M.line('trap', '1'));
    must(M.same(Ar, [A2, B2]), 'A, B mirror onto A\', B\'');
    s += ln(X(cx, k, A), Y(cy, k, A), X(cx, k, A2), Y(cy, k, A2), ORANGE, 3, '4 5') + ln(X(cx, k, B), Y(cy, k, B), X(cx, k, B2), Y(cy, k, B2), ORANGE, 3, '4 5');
    [A, A2, B, B2].forEach(function (p) { s += dot(X(cx, k, p), Y(cy, k, p), 6, ORANGE); });
    [A, B].forEach(function (p) { var y = Y(cy, k, p); s += '<path d="M200,' + (y - 12) + ' h12 v12" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; });
    s += L(X(cx, k, A) - 12, Y(cy, k, A) - 10, 'A', INK, 21) + L(X(cx, k, A2) + 14, Y(cy, k, A2) - 10, 'A\'', INK, 21) +
      L(X(cx, k, B) - 16, Y(cy, k, B) + 8, 'B', INK, 21) + L(X(cx, k, B2) + 18, Y(cy, k, B2) + 8, 'B\'', INK, 21) + L(214, 46, 'd', GREEN, 21, 'start');
    return s;
  })());
  var picTrapFold = pic(shape('trap', 175, 118, 45, { bad: ['2'], pad: 0.15 }) + foldedCopy('trap', '2', 175, 118, 45) +
    cross(331, 74, 14) + T(331, 124, 'không khít', 'no fit', { size: 23, weight: 800, fill: RED }));
  var picTriAxes = pic(shape('tri', 175, 118, 52, { axes: 'all', noCenter: true }) +
    tick(338, 74) + T(338, 124, '3 trục', '3 axes', { size: 23, weight: 800, fill: GREEN }));

  /* ---------- 3. gallery: eight familiar shapes (no leaked axis counts or pre-drawn axes for asked shapes) ---------- */
  var GALLERY = [
    ['tri', 'Tam giác đều', 'Equilateral triangle', '3 trục', '3 axes', { axes: 'all' }],
    ['square', 'Hình vuông', 'Square', 'thử gấp', 'try folding', {}],
    ['rect', 'Hình chữ nhật', 'Rectangle', 'thử gấp', 'try folding', {}],
    ['rhombus', 'Hình thoi', 'Rhombus', 'thử gấp', 'try folding', {}],
    ['trap', 'Hình thang cân', 'Isosceles trapezoid', 'thử gấp', 'try folding', {}],
    ['hex', 'Lục giác đều', 'Regular hexagon', 'thử gấp', 'try folding', {}],
    ['circle', 'Hình tròn', 'Circle', 'vô số trục', 'infinitely many', { lines: [thru(0), thru(45), thru(90), thru(135)] }],
    ['para', 'Hình bình hành', 'Parallelogram', 'không có trục', 'no axis', {}]
  ];
  var figGallery = big(400, 856, GALLERY.map(function (g, i) {
    var row = Math.floor(i / 2), cx = i % 2 ? 297 : 103, y0 = row * 214, id = g[0];
    var col = id === 'para' ? RED : (g[5].axes || g[5].lines ? GREEN : PURPLE);
    return (i % 2 ? '' : (row ? ln(8, y0, 392, y0, '#cbd5e1', 2) : '') + ln(200, y0 + 66, 200, y0 + 200, '#cbd5e1', 2)) +
      T(cx, y0 + 30, g[1], g[2], { size: 23, weight: 800, fill: INK }) + shape(id, cx, cy(id, y0), 25, Object.assign({ pad: 0.2 }, g[5])) +
      T(cx, y0 + 180, g[3], g[4], { size: 23, weight: 800, fill: col });
  }).join(''));
  function cy(id, y0) { return y0 + (id === 'tri' ? 113 : 110); }

  /* ---------- 4. chain: centre of symmetry (parallelogram ABCD, O = where the diagonals cross) ---------- */
  var PK = 45, PX = 200, PY = 122;
  function paraNames(dy) {
    return vLabel('para', 0, 'A', PX, PY, PK, -14, 20 + (dy || 0)) + vLabel('para', 1, 'B', PX, PY, PK, 12, 22 + (dy || 0)) +
      vLabel('para', 2, 'C', PX, PY, PK, 16, -6) + vLabel('para', 3, 'D', PX, PY, PK, -7, -9);
  }
  function paraDiagonals(color, w) {
    var P = SH.para.pts;
    return ln(X(PX, PK, P[0]), Y(PY, PK, P[0]), X(PX, PK, P[2]), Y(PY, PK, P[2]), color || MUTED, w || 2, w ? null : '6 5') +
      ln(X(PX, PK, P[1]), Y(PY, PK, P[1]), X(PX, PK, P[3]), Y(PY, PK, P[3]), color || MUTED, w || 2, w ? null : '6 5');
  }
  var picParaPin = pic(shape('para', PX, PY, PK, { center: true }) + paraDiagonals() + paraNames() +
    L(PX, PY + 31, 'O', ORANGE) + turnArrow(PX, PY, 36, 180, 0, PURPLE) + L(PX, PY - 56, '180°', PURPLE));
  var picParaTurn = pic((function () {
    var P = SH.para.pts, img = M.rotate180(P, { x: 0, y: 0 });
    must(M.same(img, P), 'parallelogram onto itself');
    must(M.same([img[0]], [P[2]]) && M.same([img[1]], [P[3]]), 'A goes to C, B goes to D');
    var rA = Math.sqrt(P[0].x * P[0].x + P[0].y * P[0].y) * PK, aA = Math.atan2(P[0].y, P[0].x) * 180 / Math.PI;
    return shape('para', PX, PY, PK, { center: true }) +
      body(SH.para, PX, PY, PK, img, null, { fill: 'none', stroke: ORANGE, w: 4, dash: '9 6' }) +
      turnArrow(PX, PY, f(rA), aA + 360, aA + 180, PURPLE) + paraNames() + L(PX, 60, '180°', PURPLE) + tick(50, 40);
  })());
  var picPointPair = pic((function () {
    var P = SH.para.pts, s = shape('para', PX, PY, PK, { fill: '#eff6ff' }) + paraDiagonals(INK, 4);
    must(M.same(M.rotate180([P[0], P[1]], { x: 0, y: 0 }), [P[2], P[3]]), 'O is the midpoint of AC and BD');
    function marks(p, n) {
      var mx = PX + PK * p.x / 2, my = PY - PK * p.y / 2, dx = p.x, dy = -p.y, L0 = Math.sqrt(dx * dx + dy * dy), nx = -dy / L0, ny = dx / L0, ux = dx / L0, uy = dy / L0, out = '';
      for (var i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 6; out += ln(mx + o * ux - 8 * nx, my + o * uy - 8 * ny, mx + o * ux + 8 * nx, my + o * uy + 8 * ny, ORANGE, 3); }
      return out;
    }
    s += marks(P[0], 1) + marks(P[2], 1) + marks(P[1], 2) + marks(P[3], 2);
    return s + dot(PX, PY, 7, ORANGE) + paraNames() + L(PX, PY + 32, 'O', ORANGE) + L(200, 34, 'OA = OC, OB = OD', INK, 21);
  })());
  var picParaFold = pic(shape('para', 164, PY, PK, { bad: ['1'], pad: 0.2 }) + foldedCopy('para', '1', 164, PY, PK) +
    cross(331, 74, 14) + T(331, 124, 'không khít', 'no fit', { size: 23, weight: 800, fill: RED }));

  /* ---------- 5. letters H, Z, S, M (2 × 2 grid — no N, no "1 trục" or "2 trục") ---------- */
  var LETTERS_CARD = [
    ['H', 'model', { axes: 'all', center: true }, 'có trục và tâm', 'axis and centre'],
    ['Z', 'extra', { center: true }, 'chỉ có tâm', 'only a centre'],
    ['S', 'model', { center: true }, 'chỉ có tâm', 'only a centre'],
    ['M', 'extra', { vertAxis: true, noCenter: true }, 'chỉ có trục', 'only an axis']
  ];
  var figLetters = big(400, 556, (function () {
    var s = ln(18, 26, 52, 26, GREEN, 3.5, '9 6') + T(66, 33, 'trục đối xứng', 'axis of symmetry', { size: 23, weight: 700, fill: GREEN, anchor: 'start' }) +
      '<circle cx="35" cy="82" r="7" fill="' + ORANGE + '"/>' + T(66, 89, 'tâm đối xứng', 'centre of symmetry', { size: 23, weight: 700, fill: ORANGE, anchor: 'start' });
    LETTERS_CARD.forEach(function (g, i) {
      var x0 = (i % 2) * 200, y0 = 128 + Math.floor(i / 2) * 214, cx = x0 + 100, id = g[0];
      var art = g[1] === 'model'
        ? shape(id, cx, y0 + 82, 34, Object.assign({ lw: 12, letter: BLUE }, g[2]))
        : drawExtraLetter(id, cx, y0 + 82, 34, Object.assign({ lw: 12, letter: BLUE }, g[2]));
      s += '<rect x="' + (x0 + 4) + '" y="' + y0 + '" width="192" height="208" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
        art + T(cx, y0 + 174, g[3], g[4], { size: 23, weight: 800, fill: INK });
    });
    return s;
  })());

  /* ---------- 6. nature: a leaf (axis) and a 5-petal flower (5 axes, no centre — no snowflake / no "6 trục" / no "1 trục") ---------- */
  var leafHalf = '<path d="M100,30 C60,62 52,124 100,190 Z" fill="#86efac" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M100,80 L76,66 M100,116 L72,100 M100,152 L78,140" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>';
  var petal = '<path d="M0,0 C-18,-22 -24,-56 0,-74 C24,-56 18,-22 0,0 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5" stroke-linejoin="round"/>';
  var figNature = big(400, 372, (function () {
    var s = '<g>' + leafHalf + '</g><g transform="matrix(-1 0 0 1 200 0)">' + leafHalf + '</g>' + ln(100, 16, 100, 204, GREEN, 3.5, '10 7');
    s += '<g transform="translate(300 110)">';
    for (var i = 0; i < 5; i++) s += '<g transform="rotate(' + (72 * i) + ')">' + petal + '</g>';
    s += '<circle r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/></g>';
    function say(x, y, vi, en, color) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color }); }
    return s + say(100, 234, 'chiếc lá', 'leaf', INK) + say(100, 286, 'có trục', 'line symmetry', GREEN) +
      say(300, 234, 'hoa 5 cánh', '5-petal flower', INK) + say(300, 286, '5 trục', '5 axes', GREEN) + say(300, 338, 'không có tâm', 'no centre', MUTED);
  })());

  /* ---------- pictures of the questions (every claim is checked on the drawn coordinates) ---------- */
  function axisLine(cx, cy, deg) { var a = deg * Math.PI / 180; return { a: { x: cx, y: cy }, b: { x: cx + Math.cos(a), y: cy + Math.sin(a) } }; }
  function said(x, y, vi, en, color) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color }); }
  function strokes(pts) { return pts.slice(1).map(function (p, i) { return [{ x: pts[i][0], y: pts[i][1] }, { x: p[0], y: p[1] }]; }); }
  /* c-square: a 3 x 3 window, centre (200, 96), the middle pane red */
  var picWindow = pic((function () {
    var s = '', panes = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) panes.push({ x: 122 + 52 * c, y: 18 + 52 * r, red: r === 1 && c === 1 });
    [0, 45, 90, 135].forEach(function (deg) {
      panes.forEach(function (p) {
        var m = M.reflect([{ x: p.x + 26, y: p.y + 26 }], axisLine(200, 96, deg));
        must(panes.some(function (o) { return o.red === p.red && M.same(m, [{ x: o.x + 26, y: o.y + 26 }]); }), 'window axis ' + deg);
      });
    });
    panes.forEach(function (p) { s += '<rect class="pane" x="' + p.x + '" y="' + p.y + '" width="52" height="52" fill="' + (p.red ? '#ef4444' : '#dbeafe') + '" stroke="' + INK + '" stroke-width="4"/>'; });
    return s + said(200, 208, 'Mấy trục đối xứng?', 'How many axes?', PURPLE);
  })(), 246);
  /* c-letter-n: the word SOS in straight strokes, centre (200, 76) */
  var picSOS = pic((function () {
    function S1(x) { return [[x + 52, 30], [x, 30], [x, 76], [x + 52, 76], [x + 52, 122], [x, 122]]; }
    var word = [S1(94), [[174, 30], [226, 30], [226, 122], [174, 122], [174, 30]], S1(254)];
    var segs = [].concat.apply([], word.map(strokes));
    must(M.sameSegs(M.rotateSegs(segs, { x: 200, y: 76 }), segs), 'SOS centre');
    [0, 90].forEach(function (deg) { must(!M.sameSegs(M.reflectSegs(segs, axisLine(200, 76, deg)), segs), 'SOS has no axis'); });
    return word.map(function (p) { return '<polyline class="chu" points="' + p.map(function (z) { return z.join(','); }).join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') +
      said(200, 170, 'Có trục? Có tâm?', 'An axis? A centre?', PURPLE);
  })(), 208);
  /* p-rect: two equal squares side by side */
  var picTwoSquares = pic('<rect class="sq" x="80" y="20" width="120" height="120" fill="#dbeafe" stroke="' + INK + '" stroke-width="3"/><rect class="sq" x="200" y="20" width="120" height="120" fill="#dcfce7" stroke="' + INK + '" stroke-width="3"/>' +
    said(140, 82, '4 trục', '4 axes', BLUE) + said(260, 82, '4 trục', '4 axes', GREEN) + said(200, 176, 'Cả hình: 8 trục?', 'Whole shape: 8 axes?', PURPLE), 214);
  /* a-snow: a six-armed snowflake, centre (130, 108); every other arm is cut off (dashed grey) */
  var picSnowCut = pic((function () {
    var s = '', left = [], cx = 130, cy = 108;
    for (var i = 0; i < 6; i++) {
      var a = (60 * i - 90) * Math.PI / 180, gone = i % 2 === 1;
      var at = function (d, e) { return { x: cx + Math.cos(a) * d - Math.sin(a) * e, y: cy + Math.sin(a) * d + Math.cos(a) * e }; };
      var arm = [[at(16, 0), at(86, 0)], [at(46, 0), at(64, -18)], [at(46, 0), at(64, 18)]];
      if (!gone) left = left.concat(arm);
      s += '<g class="' + (gone ? 'gone' : 'arm') + '">' + arm.map(function (z) { return ln(z[0].x, z[0].y, z[1].x, z[1].y, gone ? '#94a3b8' : '#0284c7', gone ? 3 : 8, gone ? '8 7' : null); }).join('') + '</g>';
    }
    var n = 0;
    for (var deg = 0; deg < 180; deg += 30) if (M.sameSegs(M.reflectSegs(left, axisLine(cx, cy, deg)), left)) n++;
    must(n === 3 && !M.sameSegs(M.rotateSegs(left, { x: cx, y: cy }), left), 'three arms: 3 axes, no centre');
    return s + dot(cx, cy, 12, '#0284c7') + said(314, 104, 'cắt 3 cánh', '3 arms cut', MUTED);
  })(), 216);
  /* a-cut: a folded sheet, the fold on the left; no letter is drawn */
  var picFoldCut = pic('<rect x="66" y="20" width="104" height="140" rx="2" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' + ln(66, 14, 66, 166, GREEN, 5, '8 7') +
    '<path d="M 170 20 L 178 28 L 178 168 L 74 168 L 66 160" fill="none" stroke="#92400e" stroke-width="3"/>' + L(118, 105, '?', PURPLE, 44) +
    ln(196, 84, 250, 122, INK, 5) + ln(196, 122, 250, 84, INK, 5) + '<circle cx="262" cy="78" r="13" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="262" cy="128" r="13" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' +
    said(72, 200, 'nếp gấp', 'the fold', GREEN) + said(290, 200, 'cắt rồi mở ra', 'cut, then open', INK), 236);

  /* ---------- key-point and question cards ---------- */
  var picCounts = pic(shape('tri', 78, 96, 33, { axes: 'all', pad: 0.3 }) + shape('circle', 200, 92, 33, { lines: [thru(0), thru(45), thru(90), thru(135)], pad: 0.3 }) +
    shape('para', 322, 94, 26) +
    T(78, 186, '3 trục', '3 axes', { size: 23, weight: 800, fill: GREEN }) + T(200, 186, 'vô số', 'infinitely many', { size: 23, weight: 800, fill: GREEN }) +
    T(322, 186, 'không có', 'no axis', { size: 23, weight: 800, fill: RED }));
  var picZM = pic(drawExtraLetter('Z', 115, 98, 40, { center: true, lw: 13 }) + drawExtraLetter('M', 285, 98, 40, { vertAxis: true, noCenter: true, lw: 13 }) +
    T(115, 194, 'chỉ có tâm', 'only a centre', { size: 23, weight: 800, fill: ORANGE }) + T(285, 194, 'chỉ có trục', 'only an axis', { size: 23, weight: 800, fill: GREEN }), 226);
  var picSqRh = pic(shape('square', 90, 98, 40, { axes: 'all', pad: 0.25 }) + '<path d="M164,98 L210,98 M198,86 L210,98 L198,110" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    shape('rhombus', 306, 98, 46) + T(90, 190, '4 trục', '4 axes', { size: 23, weight: 800, fill: GREEN }) + T(308, 190, '? trục', '? axes', { size: 23, weight: 800, fill: PURPLE }));
  var picHex = pic(shape('hex', 160, 112, 62) + T(320, 116, '? trục', '? axes', { size: 24, weight: 800, fill: PURPLE }));
  var picTri = pic(shape('tri', 200, 124, 48, { axes: 'all', noCenter: true, pad: 0.12 }) + dot(200, 124, 6, INK) + L(224, 131, 'O', INK, 21) + turnArrow(200, 124, 96, 180, 0, PURPLE) + L(334, 60, '180°?', PURPLE, 23));

  /* ---------- summary map (400 wide: four boxes around "Symmetry") ---------- */
  var figMap = big(400, 630, (function () {
    function cell(x, y, stroke, inner, title, sub, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="192" height="268" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 96, y + (sub ? 178 : 220), title[0], title[1], { size: 23, weight: 800, fill: ink }) + (sub ? T(x + 96, y + 230, sub[0], sub[1], { size: 23, weight: 700, fill: INK }) : '');
    }
    var s = ln(200, 274, 200, 285, '#94a3b8', 3) + ln(200, 345, 200, 356, '#94a3b8', 3) +
      '<rect x="110" y="285" width="180" height="60" rx="30" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(200, 310, 'ĐỐI XỨNG', 'SYMMETRY', { size: 23, weight: 800, fill: '#4c1d95' });
    s += cell(4, 5, GREEN, '<g transform="translate(-20 15) scale(0.6)">' + butterfly(true, true) + '</g>', ['Trục đối xứng', 'Axis of symmetry'], ['gấp lại: khít', 'fold: it fits'], GREEN);
    s += cell(204, 5, ORANGE, shape('para', 300, 110, 30, { center: true }) + turnArrow(300, 110, 24, 180, 0, PURPLE) + L(300, 62, '180°', PURPLE),
      ['Tâm đối xứng', 'Centre of symmetry'], ['quay 180°: khít', 'half-turn: it fits'], ORANGE);
    s += cell(4, 356, BLUE, shape('tri', 44, 448, 17, { axes: 'all', pad: 0.25 }) +
      shape('circle', 102, 443, 17, { lines: [thru(0), thru(45), thru(90), thru(135)], pad: 0.18 }) +
      shape('para', 158, 445, 14) +
      L(44, 516, '3', GREEN, 24) + L(102, 516, '∞', GREEN, 26) + L(158, 516, '0', RED, 24), ['Số trục', 'Number of axes'], null, BLUE);
    s += cell(204, 356, PURPLE, shape('H', 243, 438, 15, { axes: 'all', center: true, lw: 8, pad: 0.25 }) + drawExtraLetter('Z', 311, 438, 15, { center: true, lw: 8 }) +
      drawExtraLetter('M', 367, 438, 15, { vertAxis: true, noCenter: true, lw: 8 }) +
      T(243, 503, 'cả hai', 'both', { size: 23, weight: 800, fill: INK }) + T(311, 503, 'tâm', 'centre', { size: 23, weight: 800, fill: ORANGE }) +
      T(367, 503, 'trục', 'axis', { size: 23, weight: 800, fill: GREEN }), ['Chữ cái', 'Letters'], null, '#4c1d95');
    return s;
  })());

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) ---------- */
  /* why, after the "real" callout: an 8 × 5 grid of 30 px squares (x = 80..320, y = 34..184), axis d at x = 200. The left half is
   * given (blue); the right half (orange, dashed) is built by counting squares: every vertex has its mirror image as far from d. */
  var GRID_LEFT = [[200, 64], [140, 64], [110, 124], [170, 154], [200, 154]];
  var picGridHalf = pic((function () {
    var s = '', i;
    for (i = 0; i <= 8; i++) s += '<line class="grid" x1="' + (80 + 30 * i) + '" y1="34" x2="' + (80 + 30 * i) + '" y2="184" stroke="#cbd5e1" stroke-width="1.5"/>';
    for (i = 0; i <= 5; i++) s += '<line class="grid" x1="80" y1="' + (34 + 30 * i) + '" x2="320" y2="' + (34 + 30 * i) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    var right = GRID_LEFT.map(function (p) { return [400 - p[0], p[1]]; });
    right.forEach(function (p, k) { must(p[0] - 200 === 200 - GRID_LEFT[k][0], 'grid half: mirror point'); });
    s += '<polygon class="half-given" points="' + GRID_LEFT.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + FILL + '" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<polygon class="half-built" points="' + right.map(function (p) { return p.join(','); }).join(' ') + '" fill="#fed7aa" fill-opacity="0.8" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6" stroke-linejoin="round"/>';
    s += ln(200, 8, 200, 190, GREEN, 3.5, '10 7') + L(216, 26, 'd', GREEN);
    s += ln(110, 130, 110, 198, INK, 2, '3 5') + ln(290, 130, 290, 198, INK, 2, '3 5');
    [[110, 197], [203, 290]].forEach(function (z) { s += ln(z[0], 202, z[1], 202, INK, 3) + ln(z[0], 196, z[0], 208, INK, 3) + ln(z[1], 196, z[1], 208, INK, 3); });
    s += ln(110, 124, 290, 124, INK, 2.5, '3 5') + dot(110, 124, 6, BLUE) + dot(290, 124, 6, ORANGE);
    s += T(152, 232, '3 ô', '3 squares', { size: 23, weight: 800, fill: INK }) + T(248, 232, '3 ô', '3 squares', { size: 23, weight: 800, fill: INK });
    return s;
  })(), 266);
  /* practice, after p-hex: a regular hexagon drawn with a vertex on top (centre (165, 112), radius 68, KL.svg.onCircle every 60°),
   * the top vertex red, the other five blue. No axis is drawn. */
  var HEX_DOTS = [0, 60, 120, 180, 240, 300].map(function (a) { var p = KL.svg.onCircle(165, 112, 68, a); return { x: f(p.x), y: f(p.y), red: a === 0 }; });
  var picHexRed = pic('<polygon class="hex" points="' + HEX_DOTS.map(function (p) { return p.x + ',' + p.y; }).join(' ') + '" fill="#eff6ff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    HEX_DOTS.map(function (p) { return '<circle class="' + (p.red ? 'v-red' : 'v-blue') + '" cx="' + p.x + '" cy="' + p.y + '" r="' + (p.red ? 10 : 8) + '" fill="' + (p.red ? RED : '#2563eb') + '"/>'; }).join('') +
    T(318, 118, '? trục', '? axes', { size: 24, weight: 800, fill: PURPLE }));
  /* apply, after a-rug: the "No entry" sign: a red disc (centre (165, 110), radius 74) with a white 104 × 30 bar whose centre is the
   * disc's centre. No axis is drawn. */
  var picNoEntry = pic('<circle cx="165" cy="110" r="77" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle class="sign" cx="165" cy="110" r="74" fill="' + RED + '" stroke="#fff" stroke-width="3"/>' +
    '<rect class="bar" x="113" y="95" width="104" height="30" rx="4" fill="#fff"/>' +
    T(318, 116, '? trục', '? axes', { size: 24, weight: 800, fill: PURPLE }));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-symmetry',
    version: 5,
    minutes: 30,
    summary: q('Khi nào gấp một hình thì hai phần chồng khít, và khi nào quay ngược đầu hình vẫn y như cũ?',
      'When does folding a shape make the two parts fit exactly, and when does turning it upside down leave it unchanged?'),

    terms: [
      { vi: 'hình có trục đối xứng', en: 'shape with line symmetry' },
      { vi: 'trục đối xứng', en: 'axis of symmetry (line of symmetry)', note: q('gấp hình theo đường này thì hai phần chồng khít', 'fold the shape along it and the two parts fit exactly') },
      { vi: 'hình có tâm đối xứng', en: 'shape with point symmetry' },
      { vi: 'tâm đối xứng', en: 'centre of symmetry', note: q('quay hình nửa vòng quanh điểm này thì hình chồng khít chính nó', 'a half-turn about this point puts the shape exactly on itself') },
      { vi: 'chồng khít', en: 'fit exactly on top', note: q('nằm đúng lên nhau, không thừa, không thiếu', 'lie exactly on each other, nothing left over') },
      { vi: 'quay nửa vòng (180°)', en: 'half-turn (180°)' },
      { vi: 'đường chéo', en: 'diagonal' },
      { vi: 'trung điểm', en: 'midpoint' },
      { vi: 'tam giác đều', en: 'equilateral triangle' },
      { vi: 'hình thang cân', en: 'isosceles trapezoid' },
      { vi: 'hình bình hành', en: 'parallelogram' },
      { vi: 'hình thoi', en: 'rhombus' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khám phá đối xứng trục và tâm trong tự nhiên, đời sống', en: 'Line and point symmetry in nature and daily life' },
        url: 'https://www.youtube.com/watch?v=4uMaPkSpXgk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết hình có trục đối xứng qua phép gấp hình', en: 'Identifying line symmetry by folding flat shapes' },
        url: 'https://www.youtube.com/watch?v=1ITm9vLtBzo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm tâm đối xứng bằng cách quay nửa vòng quanh điểm O', en: 'Finding center of symmetry via half-turn rotation' },
        url: 'https://www.youtube.com/watch?v=7pxVRzrFgOQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đối xứng trục và đối xứng tâm (tiếng Anh)', 'Line symmetry and point symmetry'),
        url: search('line symmetry and point symmetry for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con có một tờ giấy hình chữ nhật, như tờ giấy A4. Con gấp nó theo **đường chéo**, tức là đường nối hai góc đối diện.',
          'You have a rectangular sheet of paper, like an A4 sheet. You fold it along a **diagonal**, the line joining two opposite corners.'),
        figure: { svg: picHook, alt: q('Tờ giấy hình chữ nhật có một đường chéo nét đứt và mũi tên cong chỉ cách gấp.', 'A rectangular sheet with a dashed diagonal and a curved arrow showing the fold.') },
        prompt: q('Hai nửa tờ giấy có chồng khít lên nhau không?', 'Do the two halves of the sheet fit exactly on each other?'),
        options: [
          { text: q('Có, vì đường chéo chia tờ giấy thành hai nửa bằng nhau.', 'Yes, because the diagonal cuts the sheet into two equal halves.') },
          { text: q('Không, sẽ có hai góc giấy thò ra ngoài.', 'No, two corners of the paper will stick out.') },
          { text: q('Chỉ chồng khít khi tờ giấy đủ to.', 'Only if the sheet is big enough.') }
        ],
        answer: 1,
        reveal: q('Hai tam giác bằng nhau thật, nhưng gấp là **lật** một nửa sang. Nửa lật sang nằm lệch nên hai góc thò ra. Vậy đường chéo hình chữ nhật **không phải** trục đối xứng. Với hình vuông thì khác: đường chéo của nó là trục.',
          'The two triangles really are equal, but folding **flips** one half over. The flipped half lands askew, so two corners stick out. So the diagonal of a rectangle is **not** an axis of symmetry. A square is different: its diagonals are axes.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con chọn một hình, **đoán trước** chồng khít hay không, rồi bấm một số để gấp, hoặc bấm “Quay nửa vòng quanh O” để thử **tâm đối xứng**. Mỗi phép thử chỉ tính lần đoán đầu.',
          'Pick a shape, **predict first** whether it will fit, then tap a number to fold, or tap “Half-turn about O” to test for a **centre of symmetry**. Only your first guess in each test counts.'),
        widget: 'm6-symmetry/mirror',
        tasks: [
          { id: 'rectdiag', auto: true, text: q('Chọn hình chữ nhật. Đoán trước rồi gấp thử ít nhất một đường giữa và một đường chéo. Đường nào chồng khít?', 'Pick the rectangle. Predict, then fold along at least one middle line and one diagonal. Which one fits?') },
          { id: 'square-4', auto: true, text: q('Chọn hình vuông, đoán trước từng đường rồi gấp tìm đủ mọi trục đối xứng của nó.', 'Pick the square, predict each line first, then fold to find all of its axes of symmetry.') },
          { id: 'para', auto: true, text: q('Chọn hình bình hành. Đoán và thử gấp các đường, rồi đoán và quay nửa vòng quanh O. Hình có trục không? Có tâm không?', 'Pick the parallelogram. Predict and fold the lines, then predict and do a half-turn about O. Does it have an axis? A centre?') },
          { id: 'letter-n', auto: true, text: q('Chọn chữ N. Đoán trước rồi thử gấp và quay nửa vòng quanh O để xem phép thử nào chồng khít.', 'Pick the letter N. Predict first, then try folding and a half-turn about O to see which one fits.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Gấp một hình theo đường thẳng d. Nếu hai phần **chồng khít** lên nhau thì đó là **hình có trục đối xứng**, và d là **trục đối xứng** của hình.',
            'Fold a shape along a straight line d. If the two parts **fit exactly** on each other, it is a **shape with line symmetry**, and d is its **axis of symmetry**.') },
          { type: 'chain', title: q('Gấp thế nào thì gọi là chồng khít?', 'What does “fit exactly” mean when we fold?'), items: [
            { svg: picButterfly, alt: q('Con bướm với đường nét đứt d dọc giữa thân; cánh trái và cánh phải giống nhau như soi gương.', 'A butterfly with a dashed line d down its body; the left and right wings are mirror images.'),
              text: q('Gấp theo đường d giữa thân, cánh trái phủ đúng lên cánh phải. Đường d là trục đối xứng của con bướm.', 'Fold along line d through the body and the left wing covers the right wing exactly. Line d is the butterfly\'s axis of symmetry.') },
            { svg: picPair, alt: q('Hình thang cân với trục d thẳng đứng. Điểm A và A\', B và B\' nằm hai bên d, nối bằng đoạn vuông góc với d.', 'An isosceles trapezoid with a vertical axis d. Points A and A\', B and B\' lie on either side of d, joined by segments perpendicular to d.'),
              text: q('Mỗi điểm A có một điểm A\' ở bên kia d. Hai điểm cách d bằng nhau, như ảnh trong gương.', 'Every point A has a partner A\' on the other side of d, the same distance from d, like a mirror image.') },
            { svg: picTrapFold, alt: q('Hình thang cân gấp theo đường ngang ở giữa (nét đỏ): đáy nhỏ và đáy lớn lệch nhau, không chồng khít.', 'An isosceles trapezoid folded along its middle horizontal line (red): the short and long bases miss each other and do not fit.'),
              text: q('Gấp hình thang cân theo đường ngang thì hai đáy lệch nhau. Phải gấp đúng đường làm hai phần chồng khít.', 'Fold an isosceles trapezoid horizontally and its two bases miss each other. The fold must make both halves fit.') },
            { svg: picTriAxes, alt: q('Tam giác đều với ba đường nét đứt màu xanh là 3 trục đối xứng đi qua ba đỉnh và trung điểm cạnh đối diện.', 'An equilateral triangle with three green dashed lines showing its 3 axes of symmetry through each vertex and the opposite midpoint.'),
              text: q('Một hình có thể có nhiều trục. Tam giác đều có 3 trục, mỗi trục nối một đỉnh với trung điểm cạnh đối diện.', 'A shape can have several axes. An equilateral triangle has 3 axes, each joining a vertex to the midpoint of the opposite side.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cứ chia hình thành hai phần bằng nhau thì đường chia là trục đối xứng.”** Sai. Hai phần bằng nhau chưa đủ: khi **lật** một nửa qua đường chia, nó phải nằm **đúng khít lên** nửa kia.',
            '**“Any line that splits a shape into two equal halves is an axis of symmetry.”** Wrong. Equal halves are not enough: when you **flip** one half across the line, it must land **exactly on** the other.') },
          { type: 'figure', svg: figGallery,
            alt: q('Tám hình phẳng quen thuộc: tam giác đều có 3 trục, hình tròn có vô số trục, hình bình hành không có trục; còn hình vuông, hình chữ nhật, hình thoi, hình thang cân và lục giác đều để trống để học sinh tự thử gấp đếm trục.',
              'Eight familiar flat shapes: equilateral triangle with 3 axes, circle with infinitely many axes, parallelogram with no axis; square, rectangle, rhombus, isosceles trapezoid and regular hexagon left unlined for students to test by folding.'),
            caption: q('Một hình có thể có nhiều trục hoặc không có trục nào. Hình tròn có vô số trục: mọi đường đi qua tâm.', 'A shape can have many axes or none. A circle has infinitely many: every line through its centre.') },
          { type: 'check', question: { id: 'c-square', type: 'mcq',
            figure: { svg: picWindow, alt: q('Cửa sổ 3 hàng 3 cột, ô chính giữa màu đỏ.', 'A 3 by 3 window with a red middle pane.') },
            prompt: q('Cửa sổ hình vuông có 9 ô vuông bằng nhau, chỉ ô chính giữa là kính đỏ. Tính cả màu, cửa sổ có bao nhiêu trục đối xứng?', 'A square window has 9 equal square panes; only the middle one is red. Counting colours, how many axes of symmetry does it have?'),
            options: [
              { text: q('4 trục', '4 axes'), correct: true, feedback: q('Đúng. Cả bốn trục của hình vuông đều đi qua ô giữa, nên gấp lại ô đỏ vẫn nằm lên chính nó.', 'Right. All four axes of the square pass through the middle, so the red pane folds onto itself.') },
              { text: q('2 trục', '2 axes'), feedback: q('Con mới tìm một loại đường. Còn loại đường nào nữa gấp vẫn khít cả màu?', 'You found only one kind of line. Is there another kind of fold that still matches the colours?') },
              { text: q('Không có trục', 'No axes'), feedback: q('Con thử gấp đôi cửa sổ: ô đỏ nằm lên ô nào?', 'Try folding the window in half: which pane does the red one land on?') }
            ],
            explain: q('Thêm màu ở đúng giữa không làm mất trục. Thêm màu ở chỗ khác thì phải thử gấp lại.', 'Colour at the very middle removes no axis. Colour anywhere else means you must test the folds again.') } },
          { type: 'text', text: q('Giờ không gấp mà **quay**. Ghim hình tại điểm O rồi quay **nửa vòng** (180°). Nếu hình chồng khít chính nó thì đó là **hình có tâm đối xứng**, O là **tâm đối xứng**.',
            'Now we turn instead of folding. Pin the shape at a point O and turn it **half a turn** (180°). If it fits exactly on itself, it is a **shape with point symmetry** and O is its **centre of symmetry**.') },
          { type: 'chain', title: q('Quay nửa vòng quanh O', 'A half-turn about O'), items: [
            { svg: picParaPin, alt: q('Hình bình hành ABCD với hai đường chéo cắt nhau tại O; mũi tên cong ghi 180° quanh O.', 'Parallelogram ABCD with its diagonals crossing at O; a curved arrow marked 180° around O.'),
              text: q('Ghim hình bình hành ABCD tại O, giao điểm của hai đường chéo, rồi quay nửa vòng.', 'Pin parallelogram ABCD at O, where its diagonals cross, and give it a half-turn.') },
            { svg: picParaTurn, alt: q('Sau khi quay nửa vòng, hình bình hành (viền cam) nằm đúng chỗ cũ; mũi tên cong đưa A đến C.', 'After the half-turn the parallelogram (orange outline) sits exactly in its old place; a curved arrow takes A to C.'),
              text: q('Quay xong, A đến đúng chỗ C, B đến chỗ D. Hình chồng khít chính nó, nên O là tâm đối xứng.', 'After turning, A lands exactly on C and B on D. The shape fits on itself, so O is a centre of symmetry.') },
            { svg: picPointPair, alt: q('Hai đường chéo AC và BD cắt nhau tại O; các vạch nhỏ cho thấy OA = OC và OB = OD.', 'Diagonals AC and BD cross at O; small marks show OA = OC and OB = OD.'),
              text: q('Vì sao? O là trung điểm của AC và của BD. Quay nửa vòng đưa đầu này của đường chéo đến đầu kia.', 'Why? O is the midpoint of AC and of BD. A half-turn takes each end of a diagonal to the other end.') },
            { svg: picParaFold, alt: q('Hình bình hành gấp theo đường ngang ở giữa (nét đỏ): phần lật sang (màu cam) lệch ra ở hai đầu.', 'A parallelogram folded over its middle horizontal line (red): the flipped part (orange) is off at both ends.'),
              text: q('Nhưng gấp theo đường nào cũng có góc thò ra. Hình bình hành có tâm mà không có trục đối xứng.', 'But every fold leaves corners sticking out. A parallelogram has a centre but no axis of symmetry.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hình bình hành cũng có trục đối xứng, là đường chéo.”** Sai. Gấp theo đường chéo thì hai góc không gặp nhau. Nhớ: **gấp** để tìm trục, **quay** để tìm tâm, đừng lẫn hai việc.',
            '**“A parallelogram has an axis too: its diagonal.”** Wrong. Fold along a diagonal and the two corners do not meet. Remember: **fold** to find an axis, **turn** to find a centre; do not mix them up.') },
          { type: 'figure', svg: figLetters,
            alt: q('Bốn chữ in hoa. H có cả trục và tâm. Z và S chỉ có tâm. M chỉ có trục dọc, không có tâm.', 'Four capital letters. H has both axes and a centre. Z and S have only a centre. M has only a vertical axis and no centre.'),
            caption: q('Chữ cái cũng vậy: có chữ chỉ có trục, có chữ chỉ có tâm, có chữ có cả hai.', 'Letters too: some have only an axis, some only a centre, some both.') },
          { type: 'check', question: { id: 'c-letter-n', type: 'mcq',
            figure: { svg: picSOS, alt: q('Dòng chữ SOS viết bằng nét thẳng.', 'The word SOS drawn with straight strokes.') },
            prompt: q('Dòng chữ SOS viết như trong hình. Cả dòng chữ có tính đối xứng nào?', 'The word SOS is drawn as in the picture. Which symmetry does the whole word have?'),
            options: [
              { text: q('Chỉ có tâm đối xứng', 'Only a centre of symmetry'), correct: true, feedback: q('Đúng. Quay nửa vòng, hai chữ S đổi chỗ cho nhau và chữ O giữ nguyên. Gấp thì chữ S bị lật ngược.', 'Right. After a half-turn the two S swap places and the O stays. Folding flips each S.') },
              { text: q('Chỉ có một trục đứng', 'Only one vertical axis'), feedback: q('Hai đầu đều là chữ S nên trông cân. Con thử gấp đôi: chữ S lật sang có còn là chữ S không?', 'Both ends are S, so it looks balanced. Try the fold: is a flipped S still an S?') },
              { text: q('Có cả trục lẫn tâm', 'Both an axis and a centre'), feedback: q('Riêng chữ O thì có cả hai. Con thử với cả dòng chữ.', 'That is true for the O alone. Try the whole word.') }
            ],
            explain: q('SOS quay nửa vòng thì khít, gấp đường nào cũng lệch. Riêng một chữ S cũng vậy.', 'SOS fits after a half-turn, but every fold leaves it askew. The same is true of a single S.') } },
          { type: 'figure', svg: figNature,
            alt: q('Chiếc lá có đường nét đứt xanh là trục đối xứng dọc. Bông hoa 5 cánh đều có 5 trục đối xứng và không có tâm đối xứng.', 'A leaf with a green dashed vertical axis of symmetry. A regular 5-petal flower with 5 axes of symmetry and no centre.'),
            caption: q('Đối xứng có sẵn trong tự nhiên.', 'Symmetry is all around in nature.') },
          { type: 'callout', kind: 'model', text: q('Hình trong bài là hình lí tưởng. Chiếc lá, con bướm thật chỉ **gần** đối xứng: hai bên không giống hệt nhau đến từng đường gân.',
            'The pictures here are ideal shapes. A real leaf or butterfly is only **nearly** symmetric: the two sides are not identical down to every vein.') },
          { type: 'callout', kind: 'real', text: q('Người ta dùng đối xứng trong kiến trúc, biển báo, hoa văn vì nhìn cân đối, hài hoà. Muốn cắt hình trái tim hay chữ M bằng giấy, con chỉ cần gấp đôi tờ giấy và cắt một nửa.',
            'People use symmetry in buildings, road signs and patterns because it looks balanced. To cut a heart or letter M from paper, fold the sheet in half and cut only half of it.') },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm6-sy-chain-grid', svg: picGridHalf,
            alt: q('Lưới ô vuông có trục đối xứng d ở giữa; nửa hình bên trái và nửa nét đứt dựng thêm bên phải đối xứng qua d, cặp đỉnh xa nhất đều cách trục d đúng 3 ô.', 'Square grid with vertical axis d in the middle; left half and dashed right half drawn across d, with the farthest vertices each 3 squares from d.'),
            caption: q('Muốn vẽ nửa còn lại, đếm số ô từ mỗi đỉnh tới d, rồi đếm bằng ấy ô sang bên kia.', 'To draw the other half, count the squares from each vertex to d, then count the same number across.') }
        ]

      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: giữa là chữ Đối xứng. Bốn ô: trục, gấp lại chồng khít (con bướm); tâm, quay nửa vòng chồng khít (hình bình hành); số trục của tam giác đều 3, hình tròn vô số, hình bình hành 0; chữ H có cả hai, Z chỉ có tâm, M chỉ có trục.',
            'Map: “Symmetry” in the middle. Four boxes: axis, fold for an exact fit (butterfly); centre, half-turn for an exact fit (parallelogram); number of axes of an equilateral triangle 3, circle infinitely many, parallelogram 0; letter H has both, Z only a centre, M only an axis.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picButterfly, alt: q('Con bướm với trục đối xứng d.', 'A butterfly with its axis of symmetry d.'),
            text: q('Gấp theo trục đối xứng, hai nửa chồng khít lên nhau.', 'Fold along an axis of symmetry and the halves fit exactly.') },
          { svg: picCounts, alt: q('Tam giác đều 3 trục, hình tròn vô số trục, hình bình hành không có trục.', 'Equilateral triangle 3 axes, circle infinitely many, parallelogram no axis.'),
            text: q('Tam giác đều 3 trục, hình tròn vô số, hình bình hành 0 trục.', 'Equilateral triangle: 3 axes; circle: infinitely many; parallelogram: none.') },
          { svg: picTrapFold, alt: q('Hình thang cân gấp theo đường ngang không chồng khít.', 'An isosceles trapezoid folded horizontally does not fit.'),
            text: q('Hai nửa bằng nhau mà gấp lại bị lệch thì không phải trục.', 'Equal halves that land askew when folded do not give an axis.') },
          { svg: picParaTurn, alt: q('Hình bình hành quay nửa vòng quanh O chồng khít chính nó.', 'A parallelogram turned half a turn about O fits on itself.'),
            text: q('Quay nửa vòng quanh O mà chồng khít thì O là tâm đối xứng.', 'If a half-turn about O gives an exact fit, O is a centre of symmetry.') },
          { svg: picParaFold, alt: q('Hình bình hành gấp lại không chồng khít.', 'A folded parallelogram does not fit.'),
            text: q('Hình bình hành không có trục, có tâm là giao hai đường chéo.', 'A parallelogram has no axis; its centre is where the diagonals cross.') },
          { svg: picZM, alt: q('Chữ Z chỉ có tâm, chữ M chỉ có một trục dọc.', 'Letter Z with a centre, letter M with one vertical axis.'),
            text: q('Chữ Z, S chỉ có tâm; chữ M chỉ có trục dọc.', 'Z and S have only a centre; M has only a vertical axis.') }
        ],
        links: [
          { lesson: 'm7-angles', note: q('Lên lớp 7, quay nửa vòng quanh giao điểm của hai đường thẳng giúp con thấy vì sao hai góc đối đỉnh bằng nhau.', 'In grade 7, a half-turn about the point where two lines cross shows why vertical angles are equal.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi hình vào đúng nhóm. Nhớ thử cả gấp lẫn quay.', 'Put each shape in the right group. Try both folding and turning.'),
            buckets: [
              { id: 'axis', label: q('Chỉ có trục', 'Only an axis') },
              { id: 'center', label: q('Chỉ có tâm', 'Only a centre') },
              { id: 'both', label: q('Có cả trục và tâm', 'Both') },
              { id: 'none', label: q('Không có cả hai', 'Neither') }
            ],
            items: [
              { text: q('Hình trái tim cân đối', 'A balanced heart'), bucket: 'axis', feedback: q('1 trục dọc. Quay nửa vòng thì mũi nhọn chỉ lên trên: không có tâm.', '1 vertical axis. A half-turn makes the point face up: no centre.') },
              { text: q('Hình thang cân', 'Isosceles trapezoid'), bucket: 'axis', feedback: q('1 trục qua trung điểm hai đáy. Quay nửa vòng thì đáy lớn lên trên: không có tâm.', '1 axis through the midpoints of the two bases. A half-turn puts the long base on top: no centre.') },
              { text: q('Chữ A', 'Letter A'), bucket: 'axis', feedback: q('Một trục dọc. Quay nửa vòng thì chữ A chổng ngược.', 'One vertical axis. A half-turn turns the A upside down.') },
              { text: q('Hình bình hành', 'Parallelogram'), bucket: 'center', feedback: q('Có tâm là giao điểm hai đường chéo, nhưng gấp đường nào cũng thò góc.', 'Its centre is where the diagonals cross, but every fold leaves corners sticking out.') },
              { text: q('Chữ N', 'Letter N'), bucket: 'center', feedback: q('Quay nửa vòng vẫn là chữ N, nhưng gấp thì nét chéo lật sai hướng.', 'A half-turn still gives N, but folding flips the slanted stroke the wrong way.') },
              { text: q('Hình vuông', 'Square'), bucket: 'both', feedback: q('4 trục và có tâm là giao điểm hai đường chéo.', '4 axes, and a centre where the diagonals cross.') },
              { text: q('Hình tròn', 'Circle'), bucket: 'both', feedback: q('Vô số trục, và tâm đối xứng chính là tâm hình tròn.', 'Infinitely many axes, and its centre of symmetry is the centre of the circle.') },
              { text: q('Chữ F', 'Letter F'), bucket: 'none', feedback: q('Gấp hay quay thì chữ F đều lệch: không có trục, không có tâm.', 'Folded or turned, an F never fits: no axis and no centre.') }
            ],
            explain: q('Hai câu hỏi riêng: gấp có khít không (trục)? Quay nửa vòng có khít không (tâm)? Có hình được cả hai, có hình không được cái nào.', 'Two separate questions: does a fold fit (axis)? Does a half-turn fit (centre)? Some shapes pass both, some pass neither.') },

          { id: 'p-rect', type: 'mcq', kind: 'find-error',
            figure: { svg: picTwoSquares, alt: q('Hai hình vuông bằng nhau ghép cạnh nhau, mỗi hình ghi 4 trục; bên dưới hỏi cả hình có 8 trục không.', 'Two equal squares joined side by side, each marked 4 axes; below: does the whole shape have 8?') },
            prompt: q('Lan ghép hai hình vuông bằng nhau thành một hình chữ nhật rồi nói: “Mỗi hình vuông có 4 trục, nên hình chữ nhật này có 8 trục.” Lan sai ở đâu?', 'Lan joins two equal squares into a rectangle and says: “Each square has 4 axes, so this rectangle has 8.” Where is Lan wrong?'),
            options: [
              { text: q('Trục của một phần chưa chắc là trục cả hình', 'An axis of one part may not fit the whole shape'), correct: true, feedback: q('Đúng. Gấp theo trục đứng của hình vuông bên trái thì hình vuông bên phải thò ra. Cả hình chỉ có 2 trục.', 'Right. Fold along the upright axis of the left square and the right square sticks out. The whole has only 2 axes.') },
              { text: q('Hai hình giống nhau nên chỉ tính 4 trục thôi', 'The squares are the same, so count only 4 axes'), feedback: q('Con thử gấp cả hình theo đường chéo của một hình vuông xem có khít không.', 'Try folding the whole shape along a diagonal of one square. Does it fit?') },
              { text: q('Hai hình chung một cạnh nên còn lại 7 trục', 'The squares share one side, so 7 axes are left'), feedback: q('Cạnh chung không làm mất đúng một trục. Con thử gấp cả hình theo từng đường.', 'A shared side does not remove exactly one axis. Try folding the whole shape along each line.') },
              { text: q('Ghép hai hình lại thì không còn trục nào nữa', 'Once the two are joined, no axis is left at all'), feedback: q('Con thử gấp cho hình vuông này úp lên hình vuông kia.', 'Try folding one square onto the other.') }
            ],
            explain: q('Muốn biết một đường có là trục không, phải gấp cả hình. Hình chữ nhật này chỉ khít theo 2 đường qua trung điểm hai cạnh đối diện.', 'To test an axis, fold the whole shape. This rectangle fits only along the 2 lines through midpoints of opposite sides.') },

          { id: 'p-rhombus', type: 'mcq', kind: 'what-if',
            figure: { svg: picSqRh, alt: q('Hình vuông với 4 trục, mũi tên sang hình thoi chưa vẽ trục, có dấu hỏi.', 'A square with its 4 axes, an arrow to a rhombus with no axes drawn and a question mark.') },
            prompt: q('Con đẩy lệch hình vuông thành hình thoi: bốn cạnh vẫn bằng nhau nhưng góc không còn vuông. Hình thoi còn mấy trục đối xứng?', 'You push a square out of shape into a rhombus: the four sides stay equal but the angles are no longer right angles. How many axes does the rhombus have?'),
            options: [
              { text: q('2 trục, là hai đường chéo', '2 axes: the two diagonals'), correct: true, feedback: q('Gấp theo mỗi đường chéo, hai nửa hình thoi khít nhau. Hai đường qua trung điểm cạnh thì không còn là trục.', 'Fold along either diagonal and the halves fit. The lines through the midpoints of the sides are no longer axes.') },
              { text: q('Vẫn 4 trục như hình vuông', 'Still 4, like the square'), feedback: q('Hình đã đổi thì số trục có thể đổi. Thử gấp hình thoi theo đường qua trung điểm hai cạnh: góc thò ra.', 'Change the shape and the number of axes can change. Fold the rhombus through the midpoints of two sides: corners stick out.') },
              { text: q('2 trục, qua trung điểm cạnh', '2 axes through side midpoints'), feedback: q('Đó là trục của hình chữ nhật. Con cắt một hình thoi giấy và thử gấp lại theo đường ấy.', 'Those are the rectangle\'s axes. Cut out a paper rhombus and try that fold.') },
              { text: q('Không còn trục nào cả', 'No axis of symmetry'), feedback: q('Hình bình hành thường mới như vậy. Hình thoi có bốn cạnh bằng nhau: con thử gấp cho hai cạnh kề nhau trùng lên nhau.', 'That is an ordinary parallelogram. A rhombus has four equal sides: try folding one side onto the next.') }
            ],
            explain: q('Hình vuông vừa là hình chữ nhật vừa là hình thoi, nên có 2 trục của hình chữ nhật cộng 2 trục của hình thoi: 4 trục.', 'A square is both a rectangle and a rhombus, so it has the rectangle\'s 2 axes plus the rhombus\'s 2 axes: 4 axes.') },

          { id: 'p-hex', type: 'numeric', kind: 'compute',
            figure: { svg: picHex, alt: q('Một hình lục giác đều, chưa vẽ trục nào.', 'A regular hexagon with no axes drawn.') },
            prompt: q('Hình lục giác đều có bao nhiêu trục đối xứng?', 'How many axes of symmetry does a regular hexagon have?'),
            answer: 6, tolerance: 0, unit: q('trục', 'axes'),
            commonErrors: [
              { value: 3, feedback: q('Con mới đếm một loại đường. Có loại đường nào khác gấp cũng khít không?', 'You counted one kind of line. Is there another kind of fold that fits?') },
              { value: 12, feedback: q('Mỗi trục đi qua hình ở hai đầu, con đã đếm mỗi trục hai lần.', 'Each axis touches the shape at two ends: you counted each one twice.') },
              { value: 2, feedback: q('Lục giác đều không giống hình chữ nhật. Sáu cạnh bằng nhau cho nhiều cách gấp khít hơn.', 'A regular hexagon is not like a rectangle. Six equal sides give many more folds that fit.') }
            ],
            wrongFeedback: q('Con vẽ lục giác đều, thử gấp theo đường đi qua đỉnh rồi thử đường không đi qua đỉnh nào.', 'Draw a regular hexagon. Try folds through a vertex, then folds that miss every vertex.'),
            explain: q('3 đường qua hai đỉnh đối diện + 3 đường qua trung điểm hai cạnh đối diện = 6 trục.', '3 lines through opposite vertices + 3 lines through midpoints of opposite sides = 6 axes.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) */
          { id: 'm6-sy-whatif-hex', type: 'mcq', kind: 'what-if',
            figure: { svg: picHexRed, alt: q('Hình lục giác đều có một đỉnh trên cùng tô chấm đỏ và năm đỉnh còn lại chấm xanh dương; bên phải ghi ? trục.', 'A regular hexagon with one red vertex at the top and five blue vertices; ? axes on the right.') },
            prompt: q('Trên một hình lục giác đều, nếu con tô đỏ đúng 1 đỉnh (5 đỉnh còn lại giữ nguyên màu xanh) thì hình mới còn mấy trục đối xứng?', 'On a regular hexagon, if you colour exactly 1 vertex red (leaving the other 5 blue), how many axes of symmetry does the coloured shape have?'),
            options: [
              { text: q('1 trục', '1 axis'), correct: true, feedback: q('Đúng! Chỉ còn 1 trục đi qua đỉnh đỏ và đỉnh đối diện: gấp theo trục này thì đỉnh đỏ nằm nguyên chỗ cũ, hai bên xanh chồng khít.', 'Right! Only the 1 axis through the red vertex and the opposite vertex keeps the red vertex in place and matches the blue sides.') },
              { text: q('6 trục', '6 axes'), feedback: q('Khung ngoài vẫn thế, nhưng màu cũng phải khít. Con thử từng đường: đỉnh đỏ nằm lên đỉnh màu gì?', 'The outline is the same, but the colours must match too. Try each line: which colour does the red vertex land on?') },
              { text: q('0 trục', '0 axes'), feedback: q('Con thử tìm đường gấp mà đỉnh đỏ vẫn nằm yên chỗ cũ. Hai bên có khít không?', 'Look for a fold that leaves the red vertex where it is. Do the two sides match?') }
            ],
            explain: q('Trục đối xứng phải đưa đỉnh đỏ về chính đỉnh đỏ, nên chỉ còn duy nhất 1 trục đi qua đỉnh đỏ và đỉnh đối diện.', 'An axis must map the red vertex to itself, leaving only the 1 axis through the red vertex and its opposite.') },

          { id: 'p-turn-n', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “Chữ N có trục đối xứng, vì quay nửa vòng thì nó vẫn là chữ N.” Lan nhầm ở đâu?', 'Lan says: “N has an axis of symmetry, because after a half-turn it is still an N.” What is Lan\'s mistake?'),
            options: [
              { text: q('Quay nửa vòng là thử tâm, không phải thử trục', 'A half-turn tests a centre, not an axis'), correct: true, feedback: q('Chữ N có tâm đối xứng. Muốn biết có trục không phải gấp, mà gấp kiểu nào N cũng lệch.', 'N has a centre of symmetry. To test for an axis you must fold, and every fold leaves N askew.') },
              { text: q('Lan nói đúng vì chữ N có một trục đứng chính giữa', 'Lan is right because N has a vertical axis down the middle'), feedback: q('Gấp N theo đường đứng thì nét chéo lật thành chữ И ngược, không khít.', 'Fold N down the middle and the slanted stroke flips into a backwards И: no fit.') },
              { text: q('Quay nửa vòng thì chữ N sẽ biến thành chữ Z', 'After a half-turn the letter N becomes a Z'), feedback: q('Quay một phần tư vòng (90°) mới ra chữ Z. Quay nửa vòng (180°) thì vẫn là chữ N.', 'A quarter-turn (90°) gives a Z. A half-turn (180°) still gives N.') },
              { text: q('Chữ N không có tâm, không có trục', 'N has neither a centre nor an axis'), feedback: q('Con viết chữ N ra giấy rồi quay tờ giấy nửa vòng. Có còn là chữ N không?', 'Write an N on paper and give the paper a half-turn. Is it still an N?') }
            ],
            explain: q('Trục: gấp mà khít. Tâm: quay 180° mà khít. Hai phép thử khác nhau, kết quả có thể khác nhau.', 'Axis: a fold fits. Centre: a 180° turn fits. Two different tests that can give different answers.') },

          { id: 'p-tri', type: 'mcq', kind: 'predict',
            figure: { svg: picTri, alt: q('Tam giác đều với 3 trục cắt nhau tại O, mũi tên cong ghi 180° và dấu hỏi.', 'An equilateral triangle with its 3 axes meeting at O, a curved arrow marked 180° and a question mark.') },
            prompt: q('Ba trục của tam giác đều cắt nhau tại O. Con đoán xem: quay tam giác nửa vòng quanh O thì sao?', 'The three axes of an equilateral triangle meet at O. Predict: what happens if you turn the triangle half a turn about O?'),
            options: [
              { text: q('Đỉnh trên chúc xuống, không chồng khít', 'The top vertex points down, so no fit'), correct: true, feedback: q('Tam giác đều có 3 trục nhưng không có tâm đối xứng. Quay nửa vòng, đỉnh ở trên chuyển xuống dưới.', 'An equilateral triangle has 3 axes but no centre of symmetry. A half-turn moves the top vertex to the bottom.') },
              { text: q('Chồng khít hoàn toàn vì ba trục gặp nhau ở O', 'It fits exactly because all three axes meet at O'), feedback: q('Các trục gặp nhau ở O chưa đủ. Con vẽ tam giác ra giấy, ghim ở O rồi quay thử.', 'Axes meeting at O is not enough. Draw the triangle, pin it at O and turn it.') },
              { text: q('Chồng khít vì có nhiều trục', 'It fits because it has many axes'), feedback: q('Số trục không quyết định có tâm hay không. Con theo dõi đỉnh trên cùng khi quay nửa vòng.', 'The number of axes does not decide it. Follow the top vertex through a half-turn.') }
            ],
            explain: q('Có trục chưa chắc có tâm. Muốn biết có tâm không, phải thử quay nửa vòng.', 'Having axes does not guarantee a centre. To know, test with a half-turn.') },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: q('Chọn **tất cả** các hình có tâm đối xứng.', 'Choose **all** the shapes that have a centre of symmetry.'),
            options: [
              { text: q('Hình thoi', 'Rhombus'), correct: true, feedback: q('Tâm là giao điểm hai đường chéo.', 'Its centre is where the diagonals cross.') },
              { text: q('Hình chữ nhật', 'Rectangle'), correct: true, feedback: q('Tâm là giao điểm hai đường chéo, như mọi hình bình hành.', 'Its centre is where the diagonals cross, as for every parallelogram.') },
              { text: q('Hình lục giác đều', 'Regular hexagon'), correct: true, feedback: q('Quay nửa vòng, mỗi đỉnh đến đúng chỗ đỉnh đối diện.', 'A half-turn takes each vertex to the opposite vertex.') },
              { text: q('Ngôi sao 5 cánh đều', 'Regular 5-pointed star'), feedback: q('Con vẽ ngôi sao rồi quay nửa vòng: cánh trên cùng có rơi đúng vào một cánh khác không?', 'Draw the star and give it a half-turn: does the top point land on another point?') },
              { text: q('Nửa hình tròn', 'Half a circle'), feedback: q('Con thử quay nửa vòng: cạnh thẳng ở dưới đi đâu?', 'Try a half-turn: where does the straight edge at the bottom go?') }
            ],
            explain: q('Hình bình hành, hình chữ nhật, hình thoi, hình vuông đều có tâm là giao điểm hai đường chéo.', 'Parallelograms, rectangles, rhombuses and squares all have a centre where the diagonals cross.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Đối xứng có ở khắp nơi: chiếc lá, bông hoa, biển báo, chữ cắt giấy. Con dùng cách gấp và cách quay để trả lời.', 'Symmetry is everywhere: leaves, flowers, road signs, paper-cut letters. Use folding and turning to answer.'),
        figure: { svg: figNature, alt: q('Chiếc lá có trục đối xứng dọc. Bông hoa 5 cánh đều có 5 trục đối xứng và không có tâm.', 'A leaf with a vertical axis of symmetry. A regular 5-petal flower with 5 axes of symmetry and no centre.') },
        questions: [
          { id: 'a-cut', type: 'mcq', kind: 'connect',
            figure: { svg: picFoldCut, alt: q('Tờ giấy gấp đôi, nếp gấp ở bên trái, có dấu hỏi; cạnh đó là cái kéo.', 'A sheet folded in half with the fold on the left and a question mark; scissors beside it.') },
            prompt: q('Con gấp đôi tờ giấy, chỉ cắt một nửa chữ sát nếp gấp, rồi mở ra. Cách này cắt được chữ nào?', 'You fold a sheet in half, cut only half a letter against the fold, then open it. Which letter can you get this way?'),
            options: [
              { text: q('Chữ T', 'Letter T'), correct: true, feedback: q('Chữ T có một trục dọc. Nếp gấp nằm đúng trên trục, nên mở ra được chữ T đủ hai bên.', 'T has a vertical axis. The fold sits on that axis, so opening it gives the whole T.') },
              { text: q('Chữ N', 'Letter N'), feedback: q('Chữ N chỉ có tâm, không có trục. Mở giấy ra, hai nửa giống nhau như soi gương, không thành chữ N.', 'N has only a centre, no axis. Opening the paper gives two mirror-image halves, not an N.') },
              { text: q('Chữ S', 'Letter S'), feedback: q('Chữ S cũng chỉ có tâm. Cách gấp đôi chỉ cắt được chữ có trục đối xứng.', 'S also has only a centre. Folding in half only works for letters with an axis.') },
              { text: q('Chữ F', 'Letter F'), feedback: q('Chữ F không có trục. Hai nửa mở ra sẽ giống nhau như soi gương, còn chữ F thì không.', 'F has no axis. The opened halves are mirror images, but an F is not.') }
            ],
            explain: q('Gấp đôi để cắt chỉ dùng được cho chữ có trục đối xứng, và nếp gấp phải nằm trên trục.', 'Fold-and-cut only works for letters with an axis, with the fold on that axis.') },

          { id: 'a-snow', type: 'mcq', kind: 'real-world',
            figure: { svg: picSnowCut, alt: q('Bông tuyết 6 cánh, ba cánh xen kẽ vẽ nét đứt là đã cắt bỏ.', 'A 6-armed snowflake; every other arm is dashed, meaning cut off.') },
            prompt: q('Bông tuyết giấy có 6 cánh giống nhau, xếp đều quanh tâm, mỗi cánh có hai bên như nhau. Con cắt bỏ 3 cánh xen kẽ như trong hình. Phần còn lại có gì?', 'A paper snowflake has 6 identical, evenly spaced arms, each the same on both sides. You cut off 3 of them, every other arm, as shown. What does the rest have?'),
            options: [
              { text: q('Có 3 trục, không có tâm', '3 axes, but no centre'), correct: true, feedback: q('Đúng. Mỗi trục đi dọc một cánh còn lại. Quay nửa vòng thì cánh rơi vào chỗ đã cắt.', 'Right. Each axis runs along one remaining arm. A half-turn puts an arm where one was cut.') },
              { text: q('Có 3 trục và có tâm', '3 axes, and a centre'), feedback: q('Con thử quay nửa vòng: cánh ở trên cùng xuống chỗ nào?', 'Try a half-turn: where does the top arm go?') },
              { text: q('Có 6 trục, không có tâm', '6 axes, but no centre'), feedback: q('Con đếm trục của bông tuyết lúc đầu. Con thử gấp theo đường nằm giữa hai cánh cạnh nhau của bông tuyết cũ.', 'You counted the old snowflake. Try folding along a line midway between two neighbouring old arms.') },
              { text: q('Có 1 trục, không có tâm', '1 axis, but no centre'), feedback: q('Con mới tìm trục thẳng đứng. Con thử gấp dọc theo các cánh khác.', 'You found only the upright one. Try folding along the other arms.') }
            ],
            explain: q('Ba cánh còn lại cách đều nhau, nên gấp dọc cánh nào cũng khít. Quay nửa vòng thì không khít, nên không có tâm.', 'The three arms left are evenly spaced, so a fold along any of them fits. A half-turn does not, so there is no centre.') },

          { id: 'a-mirror', type: 'mcq', kind: 'real-world',
            prompt: q('Con dựng một chiếc gương nhỏ thẳng đứng trên tranh con bướm, đúng dọc theo trục đối xứng. Nhìn vào gương từ một bên, con thấy gì?', 'You stand a small mirror upright on a butterfly picture, exactly along its axis of symmetry. Looking into the mirror from one side, what do you see?'),
            options: [
              { text: q('Đủ một con bướm như bình thường', 'A whole butterfly as usual'), correct: true, feedback: q('Nửa con bướm cộng với ảnh của nó trong gương đúng bằng nửa còn lại, nên con thấy đủ con bướm.', 'Half the butterfly plus its mirror image equals the other half, so you see a whole butterfly.') },
              { text: q('Một con bướm lộn ngược đầu xuống', 'A butterfly turned upside down'), feedback: q('Gương dựng dọc chỉ đổi trái thành phải, không đổi trên thành dưới.', 'An upright mirror swaps left and right, not top and bottom.') },
              { text: q('Chỉ một nửa con bướm', 'Only half a butterfly'), feedback: q('Con quên ảnh trong gương. Ngoài nửa con đang nhìn, gương còn cho con thấy gì?', 'You forgot the image. What does the mirror show besides the half you look at?') }
            ],
            explain: q('Trục đối xứng giống như chỗ đặt gương: một nửa và ảnh của nó tạo lại cả hình.', 'An axis of symmetry is like a mirror line: one half and its image rebuild the whole shape.') },

          { id: 'a-rug', type: 'mcq', kind: 'explain',
            prompt: q('Mẹ xoay tấm thảm hoa văn ngược đầu (nửa vòng) mà nhìn vẫn y như cũ. Điều này cho biết gì?', 'Mum turns a patterned rug round (a half-turn) and it looks exactly the same. What does this tell you?'),
            options: [
              { text: q('Hoa văn có tâm đối xứng', 'The pattern has a centre of symmetry'), correct: true, feedback: q('Quay nửa vòng mà khít là dấu hiệu của tâm đối xứng, nằm ở giữa tấm thảm.', 'Fitting after a half-turn is the sign of a centre of symmetry, in the middle of the rug.') },
              { text: q('Hoa văn chắc chắn có trục đối xứng', 'The pattern surely has an axis of symmetry'), feedback: q('Mẹ mới quay chứ chưa gấp. Con nhớ một hình quay thì khít mà gấp thì không.', 'Mum turned the rug but did not fold it. Think of a shape that fits after a turn but not after a fold.') },
              { text: q('Hoa văn chắc chắn có 2 trục đối xứng', 'The pattern surely has 2 axes of symmetry'), feedback: q('Chưa thử gấp thì chưa biết có trục nào không.', 'Without folding you cannot know about axes.') }
            ],
            explain: q('Quay nửa vòng mà khít cho biết có tâm. Muốn biết có trục, phải thử gấp.', 'A half-turn fit tells you there is a centre. For an axis you must try folding.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) */
          { id: 'm6-sy-apply-sign', type: 'mcq', kind: 'real-world',
            prompt: q('Biển báo "Cấm đi ngược chiều" gồm hình tròn đỏ và vạch trắng hình chữ nhật nằm ngang, tâm vạch trùng tâm hình tròn. Hỏi biển báo này có bao nhiêu trục đối xứng?', 'A "No Entry" sign is a red circle with a horizontal white rectangle whose centre matches the circle\'s centre. How many axes of symmetry does it have?'),
            figure: { svg: picNoEntry, alt: q('Biển báo hình tròn đỏ có vạch trắng hình chữ nhật nằm ngang ở chính giữa; bên phải ghi ? trục.', 'A red circular sign with a centered horizontal white rectangle; ? axes on the right.') },
            options: [
              { text: q('2 trục', '2 axes'), correct: true, feedback: q('Đúng! Gấp theo đường ngang dọc vạch trắng hoặc đường dọc qua giữa vạch trắng đều chồng khít, giống hình chữ nhật.', 'Right! Folding along the horizontal line or the vertical line through the middle both fit, just like a rectangle.') },
              { text: q('Vô số trục', 'Infinitely many'), feedback: q('Vô số trục là của hình tròn trơn. Vì có thêm vạch trắng hình chữ nhật ở giữa nên gấp xiên sẽ bị lệch vạch trắng.', 'Infinitely many is for a plain circle. With the white rectangle inside, slanted folds leave the bar askew.') },
              { text: q('4 trục', '4 axes'), feedback: q('Vạch trắng là hình chữ nhật (dài hơn rộng), không phải hình vuông, nên gấp theo đường chéo 45° không chồng khít.', 'The white bar is a rectangle (longer than it is tall), not a square, so diagonal folds do not fit.') }
            ],
            explain: q('Hình tròn có vô số trục, nhưng vạch trắng hình chữ nhật chỉ có 2 trục (ngang và dọc qua tâm), nên cả biển báo có 2 trục đối xứng.', 'A circle has infinitely many axes, but the centered white rectangle has only 2 (horizontal and vertical), so the sign has 2 axes.') }
        ],
        mission: q('Con gấp đôi một tờ giấy, vẽ nửa hình trái tim hoặc nửa chữ M sát nếp gấp, cắt theo nét vẽ (dùng kéo cẩn thận, nhờ bố mẹ giúp nếu cần) rồi mở ra. Sau đó con viết tên mình bằng chữ in hoa và tìm xem chữ nào có trục, chữ nào có tâm.',
          'Fold a sheet in half, draw half a heart or half an M against the fold, cut along the line (use scissors carefully, ask a parent if needed) and open it. Then write your name in capitals and find which letters have an axis and which have a centre.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'sym-axis-def', front: q('Thế nào là trục đối xứng của một hình?', 'What is an axis of symmetry of a shape?'),
            back: q('Là đường thẳng d mà gấp hình theo d thì hai phần chồng khít lên nhau.', 'A straight line d such that folding the shape along d makes the two parts fit exactly.') },
          { id: 'sym-center-def', front: q('Thế nào là tâm đối xứng của một hình?', 'What is a centre of symmetry of a shape?'),
            back: q('Là điểm O mà quay hình nửa vòng quanh O thì hình chồng khít chính nó.', 'A point O such that a half-turn about O makes the shape fit exactly on itself.') },
          { id: 'sym-rect-diag', front: q('Vì sao đường chéo hình chữ nhật không phải trục đối xứng?', 'Why is a rectangle\'s diagonal not an axis of symmetry?'),
            back: q('Gấp theo đường chéo thì hai góc thò ra. Hai tam giác bằng nhau nhưng không nằm đúng lên nhau.', 'Folding along it leaves two corners sticking out. The two triangles are equal but do not lie exactly on each other.') },
          { id: 'sym-counts', front: q('Hình vuông, tam giác đều, hình tròn có bao nhiêu trục đối xứng?', 'How many axes do a square, an equilateral triangle and a circle have?'),
            back: q('Hình vuông 4, tam giác đều 3, hình tròn vô số (mọi đường đi qua tâm).', 'Square 4, equilateral triangle 3, circle infinitely many (every line through the centre).') },
          { id: 'sym-para', front: q('Hình bình hành có trục đối xứng không? Có tâm không?', 'Does a parallelogram have an axis of symmetry? A centre?'),
            back: q('Không có trục. Có tâm là giao điểm của hai đường chéo.', 'No axis. Its centre is where the two diagonals cross.') },
          { id: 'sym-letters', front: q('Cho ví dụ một chữ cái chỉ có tâm và một chữ chỉ có trục.', 'Give a letter with only a centre and a letter with only an axis.'),
            back: q('Chữ Z (hoặc S) chỉ có tâm. Chữ M (hoặc A) chỉ có một trục.', 'Z (or S) has only a centre. M (or A) has only one axis.') },
          { id: 'sym-tri', front: q('Tam giác đều có 3 trục. Vậy nó có tâm đối xứng không? Vì sao?', 'An equilateral triangle has 3 axes. Does it have a centre? Why?'),
            back: q('Không. Quay nửa vòng thì đỉnh trên chúc xuống dưới, không chồng khít.', 'No. A half-turn points the top vertex down, so it does not fit.') },
          { id: 'sym-nature', front: q('Cho ví dụ đối xứng trong tự nhiên.', 'Give examples of symmetry in nature.'),
            back: q('Chiếc lá, con bướm có một trục. Bông hoa 5 cánh đều có 5 trục.', 'A leaf and a butterfly have one axis. A regular 5-petal flower has 5 axes.') },
          { id: 'sym-next', front: q('Quay nửa vòng còn giúp gì ở lớp 7?', 'How does a half-turn help in grade 7?'),
            back: q('Quay nửa vòng quanh giao điểm hai đường thẳng đưa một góc lên góc đối đỉnh, nên hai góc đối đỉnh bằng nhau.', 'A half-turn about the crossing point of two lines takes an angle onto its vertical angle, so vertical angles are equal.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

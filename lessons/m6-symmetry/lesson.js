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
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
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
  /** The orange copy of a shape folded over a line that is NOT an axis (so it visibly sticks out). */
  function foldedCopy(id, lineId, cx, cy, k) {
    var sh = SH[id], l = M.line(id, lineId);
    must(!M.isAxis(id, l), id + ': the fold should fail');
    return body(sh, cx, cy, k, M.reflect(sh.pts, l), null, { fill: ORANGE, op: 0.22, stroke: ORANGE, w: 3.5, dash: '9 6' });
  }
  function vLabel(id, idx, name, cx, cy, k, dx, dy) { var p = SH[id].pts[idx]; return L(X(cx, k, p) + dx, Y(cy, k, p) + dy, name, INK, 18); }
  /** Half-circle arrow around (cx, cy) from angle a0 to a1 (degrees, maths convention, through the shorter... given direction). */
  function turnArrow(cx, cy, r, a0, a1, color) {
    var p0 = { x: cx + r * Math.cos(a0 * Math.PI / 180), y: cy - r * Math.sin(a0 * Math.PI / 180) };
    var p1 = { x: cx + r * Math.cos(a1 * Math.PI / 180), y: cy - r * Math.sin(a1 * Math.PI / 180) };
    var sweep = a1 < a0 ? 1 : 0, s = '<path d="M' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 0 ' + sweep + ' ' + f(p1.x) + ',' + f(p1.y) + '" fill="none" stroke="' + (color || PURPLE) + '" stroke-width="4" stroke-dasharray="9 6"/>';
    // arrow head at p1, tangent to the circle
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
  function butterfly(withAxis) {
    var s = '<g>' + wingHalf + '</g><g transform="matrix(-1 0 0 1 400 0)">' + wingHalf + '</g>' +
      '<ellipse cx="200" cy="114" rx="8" ry="50" fill="#431407"/>';
    if (withAxis) s += ln(200, 18, 200, 204, GREEN, 4, '10 7') + L(212, 204, 'd', GREEN, 20, 'start');
    return s;
  }

  /* ---------- 1. hook: fold a rectangle along its diagonal? ---------- */
  var picHook = pic(shape('rect', 200, 130, 55, { fill: '#fef9c3' }) +
    (function () { var e = lineEnds(SH.rect, M.line('rect', '3'), 200, 130, 55, 0.25); return ln(e[0], e[1], e[2], e[3], PURPLE, 4, '10 7'); })() +
    curveArrow(258, 162, 236, 62, 150, 102, PURPLE) +
    T(200, 36, 'Gấp theo đường chéo?', 'Fold along the diagonal?', { size: 19, weight: 800, fill: PURPLE }));

  /* ---------- 2. chain: axis of symmetry ---------- */
  var picButterfly = pic(butterfly(true));
  var picPair = pic((function () {
    var cx = 200, cy = 122, k = 48, s = shape('trap', cx, cy, k, { axes: ['1'] });
    var A = SH.trap.pts[3], A2 = SH.trap.pts[2], B = SH.trap.pts[0], B2 = SH.trap.pts[1];
    var Ar = M.reflect([A, B], M.line('trap', '1'));
    must(M.same(Ar, [A2, B2]), 'A, B mirror onto A\', B\'');
    s += ln(X(cx, k, A), Y(cy, k, A), X(cx, k, A2), Y(cy, k, A2), ORANGE, 3, '4 5') + ln(X(cx, k, B), Y(cy, k, B), X(cx, k, B2), Y(cy, k, B2), ORANGE, 3, '4 5');
    [A, A2, B, B2].forEach(function (p) { s += dot(X(cx, k, p), Y(cy, k, p), 6, ORANGE); });
    // right-angle marks where the dotted segments meet d
    [A, B].forEach(function (p) { var y = Y(cy, k, p); s += '<path d="M200,' + (y - 12) + ' h12 v12" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; });
    s += L(X(cx, k, A) - 12, Y(cy, k, A) - 10, 'A', INK, 19) + L(X(cx, k, A2) + 14, Y(cy, k, A2) - 10, 'A\'', INK, 19) +
      L(X(cx, k, B) - 16, Y(cy, k, B) + 8, 'B', INK, 19) + L(X(cx, k, B2) + 18, Y(cy, k, B2) + 8, 'B\'', INK, 19) + L(214, 46, 'd', GREEN, 20, 'start');
    return s;
  })());
  var picRectFold = pic(shape('rect', 175, 120, 45, { bad: ['3'], pad: 0.15 }) + foldedCopy('rect', '3', 175, 120, 45) +
    cross(338, 74, 14) + T(338, 124, 'không khít', 'no fit', { size: 19, weight: 800, fill: RED }));
  var picRectAxes = pic(shape('rect', 175, 112, 50, { axes: 'all', center: false }) +
    tick(338, 74) + T(338, 124, '2 trục', '2 axes', { size: 22, weight: 800, fill: GREEN }));

  /* ---------- 3. gallery: every axis of eight shapes ---------- */
  var GALLERY = [
    ['tri', 'Tam giác đều', 'Equilateral triangle', '3 trục', '3 axes'],
    ['square', 'Hình vuông', 'Square', '4 trục', '4 axes'],
    ['rect', 'Hình chữ nhật', 'Rectangle', '2 trục', '2 axes'],
    ['rhombus', 'Hình thoi', 'Rhombus', '2 trục', '2 axes'],
    ['trap', 'Hình thang cân', 'Isosceles trapezoid', '1 trục', '1 axis'],
    ['hex', 'Lục giác đều', 'Regular hexagon', '6 trục', '6 axes'],
    ['circle', 'Hình tròn', 'Circle', 'vô số trục', 'infinitely many'],
    ['para', 'Hình bình hành', 'Parallelogram', '0 trục', 'no axis']
  ];
  var figGallery = big(400, 740, GALLERY.map(function (g, i) {
    var x0 = (i % 2) * 200, y0 = Math.floor(i / 2) * 185, cx = x0 + 100, cy = y0 + 97, id = g[0];
    var n = M.axisCount(id), say = parseInt(g[3], 10);
    must(id === 'circle' ? n === Infinity : n === say, id + ' label ' + g[3]);
    var o = id === 'circle' ? { lines: [thru(0), thru(45), thru(90), thru(135)] } : { axes: 'all' };
    return '<rect x="' + (x0 + 4) + '" y="' + (y0 + 4) + '" width="192" height="177" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
      T(cx, y0 + 28, g[1], g[2], { size: 18, weight: 800, fill: INK }) + shape(id, cx, cy, 26, Object.assign({ pad: 0.25 }, o)) +
      T(cx, y0 + 156, g[3], g[4], { size: 18, weight: 800, fill: n === 0 ? RED : GREEN });
  }).join(''));

  /* ---------- 4. chain: centre of symmetry (parallelogram ABCD, O = where the diagonals cross) ---------- */
  var PK = 45, PX = 200, PY = 122;
  function paraNames(dy) {
    return vLabel('para', 0, 'A', PX, PY, PK, -14, 20 + (dy || 0)) + vLabel('para', 1, 'B', PX, PY, PK, 12, 22 + (dy || 0)) +
      vLabel('para', 2, 'C', PX, PY, PK, 16, -6) + vLabel('para', 3, 'D', PX, PY, PK, -14, -8);
  }
  function paraDiagonals(color, w) {
    var P = SH.para.pts;
    return ln(X(PX, PK, P[0]), Y(PY, PK, P[0]), X(PX, PK, P[2]), Y(PY, PK, P[2]), color || MUTED, w || 2, w ? null : '6 5') +
      ln(X(PX, PK, P[1]), Y(PY, PK, P[1]), X(PX, PK, P[3]), Y(PY, PK, P[3]), color || MUTED, w || 2, w ? null : '6 5');
  }
  var picParaPin = pic(shape('para', PX, PY, PK, { center: true }) + paraDiagonals() + paraNames() +
    L(PX - 8, PY + 36, 'O', ORANGE, 19) + turnArrow(PX, PY, 34, 160, 20, PURPLE) + L(PX, PY - 50, '180°', PURPLE, 19));
  var picParaTurn = pic((function () {
    var P = SH.para.pts, img = M.rotate180(P, { x: 0, y: 0 });
    must(M.same(img, P), 'parallelogram onto itself');
    must(M.same([img[0]], [P[2]]) && M.same([img[1]], [P[3]]), 'A goes to C, B goes to D');
    var rA = Math.sqrt(P[0].x * P[0].x + P[0].y * P[0].y) * PK, aA = Math.atan2(P[0].y, P[0].x) * 180 / Math.PI;
    return shape('para', PX, PY, PK, { center: true }) +
      body(SH.para, PX, PY, PK, img, null, { fill: 'none', stroke: ORANGE, w: 4, dash: '9 6' }) +
      turnArrow(PX, PY, f(rA), aA + 360, aA + 180, PURPLE) + paraNames() + L(PX, 56, '180°', PURPLE, 19) + tick(50, 40);
  })());
  var picPointPair = pic((function () {
    var P = SH.para.pts, s = shape('para', PX, PY, PK, { fill: '#eff6ff' }) + paraDiagonals(INK, 4);
    must(M.same(M.rotate180([P[0], P[1]], { x: 0, y: 0 }), [P[2], P[3]]), 'O is the midpoint of AC and BD');
    // one tick on OA and OC, two ticks on OB and OD
    function marks(p, n) {
      var mx = PX + PK * p.x / 2, my = PY - PK * p.y / 2, dx = p.x, dy = -p.y, L0 = Math.sqrt(dx * dx + dy * dy), nx = -dy / L0, ny = dx / L0, ux = dx / L0, uy = dy / L0, out = '';
      for (var i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 6; out += ln(mx + o * ux - 8 * nx, my + o * uy - 8 * ny, mx + o * ux + 8 * nx, my + o * uy + 8 * ny, ORANGE, 3); }
      return out;
    }
    s += marks(P[0], 1) + marks(P[2], 1) + marks(P[1], 2) + marks(P[3], 2);
    return s + dot(PX, PY, 7, ORANGE) + paraNames() + L(PX - 8, PY + 40, 'O', ORANGE, 19) + L(200, 34, 'OA = OC, OB = OD', INK, 19);
  })());
  var picParaFold = pic(shape('para', 175, PY, PK, { bad: ['1'], pad: 0.2 }) + foldedCopy('para', '1', 175, PY, PK) +
    cross(345, 74, 14) + T(345, 124, 'không khít', 'no fit', { size: 19, weight: 800, fill: RED }));

  /* ---------- 5. letters H, N, S, A (2 × 2 grid) ---------- */
  var LETTERS = [
    ['H', { axes: 'all', center: true }, '2 trục, có tâm', '2 axes, a centre'],
    ['N', { center: true }, 'chỉ có tâm', 'only a centre'],
    ['S', { center: true }, 'chỉ có tâm', 'only a centre'],
    ['A', { axes: 'all', noCenter: true }, '1 trục, không tâm', '1 axis, no centre']
  ];
  var figLetters = big(400, 470, (function () {
    var s = ln(18, 26, 52, 26, GREEN, 3.5, '9 6') + T(60, 32, 'trục đối xứng', 'axis of symmetry', { size: 18, weight: 700, fill: GREEN, anchor: 'start' }) +
      '<circle cx="232" cy="26" r="7" fill="' + ORANGE + '"/>' + T(246, 32, 'tâm đối xứng', 'centre of symmetry', { size: 18, weight: 700, fill: ORANGE, anchor: 'start' });
    LETTERS.forEach(function (g, i) {
      var x0 = (i % 2) * 200, y0 = 64 + Math.floor(i / 2) * 202, cx = x0 + 100, id = g[0];
      if (!g[1].axes) must(M.axisCount(id) === 0, id + ' has no axis');
      s += '<rect x="' + (x0 + 4) + '" y="' + y0 + '" width="192" height="196" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
        shape(id, cx, y0 + 82, 34, Object.assign({ lw: 12, letter: BLUE }, g[1])) + T(cx, y0 + 170, g[2], g[3], { size: 18, weight: 800, fill: INK });
    });
    return s;
  })());

  /* ---------- 6. nature: a leaf (1 axis) and a snowflake (6 axes, a centre) ---------- */
  var leafHalf = '<path d="M100,30 C60,62 52,124 100,190 Z" fill="#86efac" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M100,80 L76,66 M100,116 L72,100 M100,152 L78,140" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>';
  var snowArm = '<path d="M0,0 L0,-80 M0,-36 L-19,-54 M0,-36 L19,-54 M0,-60 L-12,-72 M0,-60 L12,-72" stroke="#0369a1" stroke-width="6" stroke-linecap="round" fill="none"/>';
  var figNature = big(400, 290, (function () {
    var s = '<g>' + leafHalf + '</g><g transform="matrix(-1 0 0 1 200 0)">' + leafHalf + '</g>' + ln(100, 16, 100, 204, GREEN, 3.5, '10 7');
    s += '<g transform="translate(300 110)">';
    for (var i = 0; i < 6; i++) s += '<g transform="rotate(' + (60 * i) + ')">' + snowArm + '</g>';
    s += '<circle r="8" fill="' + ORANGE + '" stroke="#fff" stroke-width="2.5"/></g>';
    return s + T(100, 234, 'chiếc lá: 1 trục', 'leaf: 1 axis', { size: 18, weight: 800, fill: INK }) +
      T(300, 218, 'bông tuyết: 6 trục', 'snowflake: 6 axes', { size: 18, weight: 800, fill: INK }) +
      T(300, 262, 'có tâm', 'and a centre', { size: 18, weight: 800, fill: ORANGE });
  })());

  /* ---------- key-point and question cards ---------- */
  var picCounts = pic(shape('square', 75, 92, 33, { axes: 'all', pad: 0.3 }) + shape('tri', 200, 98, 33, { axes: 'all', pad: 0.3 }) +
    shape('circle', 325, 92, 33, { lines: [thru(0), thru(45), thru(90), thru(135)], pad: 0.3 }) +
    T(75, 186, '4 trục', '4 axes', { size: 19, weight: 800, fill: GREEN }) + T(200, 186, '3 trục', '3 axes', { size: 19, weight: 800, fill: GREEN }) +
    T(325, 186, 'vô số', 'infinitely many', { size: 19, weight: 800, fill: GREEN }));
  var picNA = pic(shape('N', 115, 98, 40, { center: true, lw: 13 }) + shape('A', 285, 98, 40, { axes: 'all', noCenter: true, lw: 13 }) +
    T(115, 186, 'chỉ có tâm', 'only a centre', { size: 19, weight: 800, fill: ORANGE }) + T(285, 186, 'chỉ có trục', 'only an axis', { size: 19, weight: 800, fill: GREEN }));
  var picSqRh = pic(shape('square', 90, 98, 40, { axes: 'all', pad: 0.25 }) + '<path d="M164,98 L210,98 M198,86 L210,98 L198,110" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    shape('rhombus', 306, 98, 46) + T(90, 190, '4 trục', '4 axes', { size: 19, weight: 800, fill: GREEN }) + T(308, 190, '? trục', '? axes', { size: 19, weight: 800, fill: PURPLE }));
  var picHex = pic(shape('hex', 160, 112, 62) + T(320, 116, '? trục', '? axes', { size: 24, weight: 800, fill: PURPLE }));
  var picTri = pic(shape('tri', 200, 120, 60, { axes: 'all', noCenter: true, pad: 0.2 }) + dot(200, 120, 6, INK) + L(220, 127, 'O', INK, 19, 'start') + turnArrow(200, 120, 90, 150, 30, PURPLE) + L(332, 60, '180°?', PURPLE, 19));

  /* ---------- summary map (400 wide: four boxes around "Symmetry") ---------- */
  var figMap = big(400, 600, (function () {
    function cell(x, y, stroke, inner, title, sub, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="192" height="250" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 96, y + (sub ? 182 : 206), title[0], title[1], { size: 18, weight: 800, fill: ink }) + (sub ? T(x + 96, y + 226, sub[0], sub[1], { size: 18, weight: 700, fill: INK }) : '');
    }
    var s = '<path d="M200,255 L200,270 M200,330 L200,345" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="110" y="270" width="180" height="60" rx="30" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(200, 296, 'ĐỐI XỨNG', 'SYMMETRY', { size: 22, weight: 800, fill: '#4c1d95' });
    s += cell(4, 5, GREEN, '<g transform="translate(-19 15) scale(0.6)">' + butterfly(true) + '</g>', ['Trục đối xứng', 'Axis of symmetry'], ['gấp lại: khít', 'fold: exact fit'], GREEN);
    s += cell(204, 5, ORANGE, shape('para', 300, 110, 30, { center: true }) + turnArrow(300, 110, 30, 160, 20, PURPLE) + L(300, 56, '180°', PURPLE, 18),
      ['Tâm đối xứng', 'Centre of symmetry'], ['quay 180°: khít', 'half-turn: exact fit'], ORANGE);
    s += cell(4, 345, BLUE, shape('square', 38, 432, 17, { axes: 'all', pad: 0.25 }) + shape('tri', 100, 437, 17, { axes: 'all', pad: 0.25 }) +
      shape('circle', 160, 432, 17, { lines: [thru(0), thru(45), thru(90), thru(135)], pad: 0.18 }) +
      L(38, 500, '4', GREEN, 22) + L(100, 500, '3', GREEN, 22) + L(160, 500, '∞', GREEN, 24), ['Số trục', 'Number of axes'], null, BLUE);
    s += cell(204, 345, PURPLE, shape('H', 240, 425, 21, { axes: 'all', center: true, lw: 8, pad: 0.25 }) + shape('N', 302, 425, 21, { center: true, lw: 8 }) +
      shape('A', 362, 425, 21, { axes: 'all', noCenter: true, lw: 8, pad: 0.25 }) +
      T(240, 492, 'cả hai', 'both', { size: 18, weight: 800, fill: INK }) + T(302, 492, 'tâm', 'centre', { size: 18, weight: 800, fill: ORANGE }) +
      T(362, 492, 'trục', 'axis', { size: 18, weight: 800, fill: GREEN }), ['Chữ cái', 'Letters'], null, '#4c1d95');
    return s;
  })());

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) ---------- */
  function TH(x, y, vi, en, o) { return T(x, y, vi, en, o).replace(/<text/g, '<text stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"'); }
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
    s += ln(200, 16, 200, 202, GREEN, 3.5, '10 7') + L(214, 30, 'd', GREEN, 20);
    s += ln(110, 124, 290, 124, INK, 2.5, '3 5') + dot(110, 124, 6, BLUE) + dot(290, 124, 6, ORANGE);
    s += TH(155, 100, '3 ô', '3 squares', { size: 18, weight: 800, fill: INK }) + TH(245, 100, '3 ô', '3 squares', { size: 18, weight: 800, fill: INK });
    return s;
  })());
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
    version: 4,
    minutes: 30,
    summary: q('Vì sao gấp tờ giấy hình chữ nhật theo đường chéo lại không khít, còn chữ N quay ngược đầu vẫn là chữ N?',
      'Why does a rectangle folded along its diagonal not fit, while the letter N turned upside down is still an N?'),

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
        intro: q('Con chọn một hình rồi bấm một số: máy sẽ gấp hình theo đường có số đó. Phần lật sang mà chồng khít thì đường đó là **trục đối xứng**. Nút “Quay nửa vòng quanh O” dùng để thử **tâm đối xứng**.',
          'Pick a shape and tap a number: the machine folds the shape over that line. If the flipped part fits exactly, the line is an **axis of symmetry**. The “Half-turn about O” button tests for a **centre of symmetry**.'),
        widget: 'm6-symmetry/mirror',
        tasks: [
          { id: 'rectdiag', auto: true, text: q('Chọn hình chữ nhật và gấp theo cả bốn đường. Hai đường chéo (số 3 và 4) có phải trục không?', 'Pick the rectangle and fold over all four lines. Are the two diagonals (lines 3 and 4) axes?') },
          { id: 'square-4', auto: true, text: q('Chọn hình vuông. Con tìm đủ 4 trục đối xứng của nó.', 'Pick the square. Find all 4 of its axes of symmetry.') },
          { id: 'para', auto: true, text: q('Chọn hình bình hành. Thử gấp theo các đường, rồi quay nửa vòng quanh O. Hình có trục không? Có tâm không?', 'Pick the parallelogram. Try folding over the lines, then do a half-turn about O. Does it have an axis? A centre?') },
          { id: 'letter-n', auto: true, text: q('Chọn chữ N. Thử gấp, rồi quay nửa vòng quanh O. Cách nào làm chữ N chồng khít?', 'Pick the letter N. Try folding, then a half-turn about O. Which one makes the N fit exactly?') }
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
            { svg: picRectFold, alt: q('Hình chữ nhật gấp theo đường chéo (nét đỏ): phần lật sang (màu cam) thò ra ở hai góc.', 'A rectangle folded along a diagonal (red line): the flipped part (orange) sticks out at two corners.'),
              text: q('Gấp hình chữ nhật theo đường chéo thì hai góc thò ra. Hai nửa bằng nhau mà nằm lệch thì vẫn không chồng khít.', 'Fold a rectangle along a diagonal and two corners stick out. Equal halves that land askew still do not fit.') },
            { svg: picRectAxes, alt: q('Hình chữ nhật với hai trục đối xứng: một đường ngang và một đường dọc qua giữa.', 'A rectangle with its two axes of symmetry: one across and one down the middle.'),
              text: q('Hình chữ nhật chỉ có 2 trục. Mỗi trục đi qua trung điểm của hai cạnh đối diện.', 'A rectangle has only 2 axes. Each one passes through the midpoints of two opposite sides.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Đường chéo chia hình chữ nhật thành hai tam giác bằng nhau, nên nó là trục đối xứng.”** Sai. Hai phần bằng nhau chưa đủ. Gấp lại, phần này phải nằm **đúng lên** phần kia.',
            '**“The diagonal cuts a rectangle into two equal triangles, so it is an axis of symmetry.”** Wrong. Equal parts are not enough. After folding, one part must lie **exactly on** the other.') },
          { type: 'figure', svg: figGallery,
            alt: q('Tám hình, nét đứt xanh là các trục đối xứng: tam giác đều 3 trục, hình vuông 4, hình chữ nhật 2, hình thoi 2 (hai đường chéo), hình thang cân 1, lục giác đều 6, hình tròn vô số, hình bình hành không có trục.',
              'Eight shapes with their axes as green dashed lines: equilateral triangle 3, square 4, rectangle 2, rhombus 2 (its diagonals), isosceles trapezoid 1, regular hexagon 6, circle infinitely many, parallelogram none.'),
            caption: q('Một hình có thể có nhiều trục. Hình tròn có vô số trục: mọi đường đi qua tâm.', 'A shape can have many axes. A circle has infinitely many: every line through its centre.') },
          { type: 'check', question: { id: 'c-square', type: 'mcq',
            prompt: q('Hình vuông có bao nhiêu trục đối xứng?', 'How many axes of symmetry does a square have?'),
            options: [
              { text: q('4 trục', '4 axes'), correct: true, feedback: q('Hai đường chéo và hai đường qua trung điểm hai cạnh đối diện. Gấp theo cả bốn đường đều chồng khít.', 'The two diagonals and the two lines through midpoints of opposite sides. Folding over any of the four gives an exact fit.') },
              { text: q('2 trục', '2 axes'), feedback: q('Con mới đếm hai đường chéo, hoặc hai đường giữa. Hình vuông có cả hai loại, nên có 4 trục.', 'You counted only the diagonals, or only the middle lines. A square has both kinds, so 4 axes.') },
              { text: q('Vô số trục', 'Infinitely many'), feedback: q('Vô số trục là của hình tròn. Gấp hình vuông theo một đường xiên bất kì thì các góc thò ra.', 'Infinitely many is the circle. Fold a square along a random slanted line and the corners stick out.') }
            ],
            explain: q('Đếm trục bằng cách thử gấp từng đường, đừng đoán theo cảm giác.', 'Count axes by trying each fold, not by guessing.') } },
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
            alt: q('Bốn chữ in hoa. H có trục dọc, trục ngang và tâm. N và S chỉ có tâm. A có một trục dọc, không có tâm.', 'Four capital letters. H has a vertical axis, a horizontal axis and a centre. N and S have only a centre. A has one vertical axis and no centre.'),
            caption: q('Chữ cái cũng vậy: có chữ có trục, có chữ có tâm, có chữ có cả hai.', 'Letters too: some have an axis, some a centre, some both.') },
          { type: 'check', question: { id: 'c-letter-n', type: 'mcq',
            prompt: q('Chữ N in hoa có gì?', 'What does a capital N have?'),
            options: [
              { text: q('Chỉ có tâm đối xứng', 'Only a centre of symmetry'), correct: true, feedback: q('Quay chữ N nửa vòng thì nó vẫn là chữ N. Nhưng gấp theo đường nào thì nét chéo cũng bị lật sai hướng.', 'Turn an N half a turn and it is still an N. But any fold flips the slanted stroke the wrong way.') },
              { text: q('Chỉ có một trục đứng', 'Only one vertical axis'), feedback: q('Gấp theo đường đứng, nét chéo lật thành chữ И ngược. Chữ có trục đứng là A, H, T.', 'Fold down the middle and the slanted stroke flips into a backwards И. Letters with a vertical axis are A, H, T.') },
              { text: q('Có cả trục lẫn tâm', 'Both an axis and a centre'), feedback: q('Như chữ H thì đúng, nhưng chữ N không có trục: không có đường gấp nào làm nó chồng khít.', 'True for H, but N has no axis: no fold makes it fit.') }
            ],
            explain: q('Quay nửa vòng chỉ kiểm tra tâm. Muốn biết có trục không thì phải thử gấp.', 'A half-turn only tests for a centre. To know about an axis, you must try folding.') } },
          { type: 'figure', svg: figNature,
            alt: q('Chiếc lá có một trục dọc. Bông tuyết sáu cánh có 6 trục và có tâm.', 'A leaf with one vertical axis. A six-armed snowflake with 6 axes and a centre.'),
            caption: q('Đối xứng có sẵn trong tự nhiên.', 'Symmetry is all around in nature.') },
          { type: 'callout', kind: 'model', text: q('Hình trong bài là hình lí tưởng. Chiếc lá, con bướm thật chỉ **gần** đối xứng: hai bên không giống hệt nhau đến từng đường gân.',
            'The pictures here are ideal shapes. A real leaf or butterfly is only **nearly** symmetric: the two sides are not identical down to every vein.') },
          { type: 'callout', kind: 'real', text: q('Người ta dùng đối xứng trong kiến trúc, biển báo, hoa văn vì nhìn cân đối, hài hoà. Muốn cắt chữ T bằng giấy, con chỉ cần gấp đôi tờ giấy và cắt một nửa.',
            'People use symmetry in buildings, road signs and patterns because it looks balanced. To cut a letter T from paper, fold the sheet in half and cut only half of it.') },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm6-sy-chain-grid', svg: picGridHalf,
            alt: q('Lưới ô vuông có trục đối xứng d ở giữa; nửa hình bên trái và nửa nét đứt dựng thêm bên phải đối xứng qua d, cặp đỉnh xa nhất đều cách trục d đúng 3 ô.', 'Square grid with vertical axis d in the middle; left half and dashed right half drawn across d, with the farthest vertices each 3 squares from d.'),
            caption: q('Muốn vẽ nửa còn lại, đếm số ô từ mỗi đỉnh tới d, rồi đếm bằng ấy ô sang bên kia.', 'To draw the other half, count the squares from each vertex to d, then count the same number across.') }
        ]

      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: giữa là chữ Đối xứng. Bốn ô: trục, gấp lại chồng khít (con bướm); tâm, quay nửa vòng chồng khít (hình bình hành); số trục của hình vuông 4, tam giác đều 3, hình tròn vô số; chữ H có cả hai, N chỉ có tâm, A chỉ có trục.',
            'Map: “Symmetry” in the middle. Four boxes: axis, fold for an exact fit (butterfly); centre, half-turn for an exact fit (parallelogram); number of axes of a square 4, equilateral triangle 3, circle infinitely many; letter H has both, N only a centre, A only an axis.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picButterfly, alt: q('Con bướm với trục đối xứng d.', 'A butterfly with its axis of symmetry d.'),
            text: q('Gấp theo trục đối xứng, hai nửa chồng khít lên nhau.', 'Fold along an axis of symmetry and the halves fit exactly.') },
          { svg: picCounts, alt: q('Hình vuông 4 trục, tam giác đều 3 trục, hình tròn vô số trục.', 'Square 4 axes, equilateral triangle 3, circle infinitely many.'),
            text: q('Hình vuông 4 trục, tam giác đều 3, hình tròn vô số trục.', 'Square: 4 axes; equilateral triangle: 3; circle: infinitely many.') },
          { svg: picRectFold, alt: q('Hình chữ nhật gấp theo đường chéo bị thò góc.', 'A rectangle folded along a diagonal: the corners stick out.'),
            text: q('Đường chéo hình chữ nhật không phải trục đối xứng.', 'A rectangle\'s diagonal is not an axis of symmetry.') },
          { svg: picParaTurn, alt: q('Hình bình hành quay nửa vòng quanh O chồng khít chính nó.', 'A parallelogram turned half a turn about O fits on itself.'),
            text: q('Quay nửa vòng quanh O mà chồng khít thì O là tâm đối xứng.', 'If a half-turn about O gives an exact fit, O is a centre of symmetry.') },
          { svg: picParaFold, alt: q('Hình bình hành gấp lại không chồng khít.', 'A folded parallelogram does not fit.'),
            text: q('Hình bình hành không có trục, có tâm là giao hai đường chéo.', 'A parallelogram has no axis; its centre is where the diagonals cross.') },
          { svg: picNA, alt: q('Chữ N có tâm, chữ A có một trục dọc.', 'Letter N with a centre, letter A with one vertical axis.'),
            text: q('Chữ N, S chỉ có tâm; chữ A chỉ có một trục.', 'N and S have only a centre; A has only one axis.') }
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
              { text: q('Tam giác đều', 'Equilateral triangle'), bucket: 'axis', feedback: q('3 trục, nhưng quay nửa vòng thì đỉnh chúc xuống: không có tâm.', '3 axes, but a half-turn points the top vertex down: no centre.') },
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
            figure: { svg: picRectFold, alt: q('Hình chữ nhật gấp theo đường chéo, hai góc thò ra.', 'A rectangle folded along a diagonal; two corners stick out.') },
            prompt: q('Minh nói: “Hình chữ nhật có 4 trục đối xứng: hai đường qua trung điểm các cạnh và hai đường chéo.” Minh sai ở đâu?', 'Minh says: “A rectangle has 4 axes of symmetry: the two lines through the midpoints of the sides and the two diagonals.” Where is Minh wrong?'),
            options: [
              { text: q('Gấp theo đường chéo thì góc thò ra, nên đó không phải trục.', 'Folding along a diagonal leaves corners out, so it is not an axis.'), correct: true, feedback: q('Đúng vậy. Hình chữ nhật chỉ có 2 trục. Chỉ khi bốn cạnh bằng nhau (hình vuông) thì đường chéo mới là trục.', 'Right. A rectangle has only 2 axes. Only when all four sides are equal (a square) is a diagonal an axis.') },
              { text: q('Minh đúng, hình chữ nhật có đủ 4 trục như hình vuông.', 'Minh is right: a rectangle has 4 axes, like a square.'), feedback: q('Con thử trong máy ở bước 2: gấp theo đường số 3, 4 đều báo không khít. Hình chữ nhật không giống hình vuông ở chỗ này.', 'Try it in step 2: folding over lines 3 and 4 both say “no fit”. Here a rectangle is not like a square.') },
              { text: q('Hình chữ nhật chỉ có 1 trục, là đường ngang ở giữa.', 'A rectangle has only 1 axis, the middle line across.'), feedback: q('Đường dọc ở giữa cũng là trục: gấp đôi tờ giấy theo chiều dọc thì hai nửa khít nhau.', 'The middle line going down is an axis too: fold the sheet the other way and the halves fit.') },
              { text: q('Hình chữ nhật không có trục, nó chỉ có tâm.', 'A rectangle has no axis, only a centre.'), feedback: q('Hình chữ nhật có cả tâm lẫn 2 trục. Gấp đôi tờ giấy A4 theo chiều nào cũng khít.', 'A rectangle has a centre and 2 axes. Fold an A4 sheet in half either way and it fits.') }
            ],
            explain: q('Hai phần bằng nhau chưa chắc chồng khít. Trục đối xứng phải làm hai phần nằm đúng lên nhau khi gấp.', 'Equal parts do not always fit. An axis of symmetry must make the parts lie exactly on each other when folded.') },

          { id: 'p-rhombus', type: 'mcq', kind: 'what-if',
            figure: { svg: picSqRh, alt: q('Hình vuông với 4 trục, mũi tên sang hình thoi chưa vẽ trục, có dấu hỏi.', 'A square with its 4 axes, an arrow to a rhombus with no axes drawn and a question mark.') },
            prompt: q('Con đẩy lệch hình vuông thành hình thoi: bốn cạnh vẫn bằng nhau nhưng góc không còn vuông. Hình thoi còn mấy trục đối xứng?', 'You push a square out of shape into a rhombus: the four sides stay equal but the angles are no longer right angles. How many axes does the rhombus have?'),
            options: [
              { text: q('2 trục, là hai đường chéo', '2 axes: the two diagonals'), correct: true, feedback: q('Gấp theo mỗi đường chéo, hai nửa hình thoi khít nhau. Hai đường qua trung điểm cạnh thì không còn là trục.', 'Fold along either diagonal and the halves fit. The lines through the midpoints of the sides are no longer axes.') },
              { text: q('Vẫn 4 trục như hình vuông', 'Still 4, like the square'), feedback: q('Hình đã đổi thì số trục có thể đổi. Thử gấp hình thoi theo đường qua trung điểm hai cạnh: góc thò ra.', 'Change the shape and the number of axes can change. Fold the rhombus through the midpoints of two sides: corners stick out.') },
              { text: q('2 trục, qua trung điểm các cạnh', '2 axes, through the side midpoints'), feedback: q('Đó là trục của hình chữ nhật. Với hình thoi, trục là hai đường chéo.', 'Those are the rectangle\'s axes. For a rhombus the axes are the diagonals.') },
              { text: q('Không còn trục nào cả', 'No axis at all'), feedback: q('Con đang nghĩ tới hình bình hành. Hình thoi có bốn cạnh bằng nhau nên gấp theo đường chéo vẫn khít.', 'You are thinking of a parallelogram. A rhombus has four equal sides, so a fold along a diagonal still fits.') }
            ],
            explain: q('Hình vuông vừa là hình chữ nhật vừa là hình thoi, nên có 2 trục của hình chữ nhật cộng 2 trục của hình thoi: 4 trục.', 'A square is both a rectangle and a rhombus, so it has the rectangle\'s 2 axes plus the rhombus\'s 2 axes: 4 axes.') },

          { id: 'p-hex', type: 'numeric', kind: 'compute',
            figure: { svg: picHex, alt: q('Một hình lục giác đều, chưa vẽ trục nào.', 'A regular hexagon with no axes drawn.') },
            prompt: q('Hình lục giác đều có bao nhiêu trục đối xứng?', 'How many axes of symmetry does a regular hexagon have?'),
            answer: 6, tolerance: 0, unit: q('trục', 'axes'),
            commonErrors: [
              { value: 3, feedback: q('Con mới đếm 3 đường nối hai đỉnh đối diện. Còn 3 đường đi qua trung điểm hai cạnh đối diện nữa.', 'You counted the 3 lines joining opposite vertices. There are 3 more through the midpoints of opposite sides.') },
              { value: 12, feedback: q('Mỗi trục đi qua hình ở hai đầu, con đã đếm mỗi trục hai lần.', 'Each axis touches the shape at two ends: you counted each one twice.') },
              { value: 2, feedback: q('Lục giác đều không giống hình chữ nhật. Sáu cạnh bằng nhau cho nhiều cách gấp khít hơn.', 'A regular hexagon is not like a rectangle. Six equal sides give many more folds that fit.') }
            ],
            wrongFeedback: q('Đếm hai loại đường: nối hai đỉnh đối diện, và nối trung điểm hai cạnh đối diện.', 'Count two kinds of line: joining opposite vertices, and joining midpoints of opposite sides.'),
            explain: q('3 đường qua hai đỉnh đối diện + 3 đường qua trung điểm hai cạnh đối diện = 6 trục.', '3 lines through opposite vertices + 3 lines through midpoints of opposite sides = 6 axes.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0; words and pictures our own) */
          { id: 'm6-sy-whatif-hex', type: 'mcq', kind: 'what-if',
            figure: { svg: picHexRed, alt: q('Hình lục giác đều có một đỉnh trên cùng tô chấm đỏ và năm đỉnh còn lại chấm xanh dương; bên phải ghi ? trục.', 'A regular hexagon with one red vertex at the top and five blue vertices; ? axes on the right.') },
            prompt: q('Hình lục giác đều có 6 trục đối xứng. Nếu con tô đỏ đúng 1 đỉnh (5 đỉnh còn lại giữ nguyên màu xanh) thì hình mới còn mấy trục đối xứng?', 'A regular hexagon has 6 axes of symmetry. If you colour exactly 1 vertex red (leaving the other 5 blue), how many axes remain?'),
            options: [
              { text: q('1 trục', '1 axis'), correct: true, feedback: q('Đúng! Chỉ còn 1 trục đi qua đỉnh đỏ và đỉnh đối diện: gấp theo trục này thì đỉnh đỏ nằm nguyên chỗ cũ, hai bên xanh chồng khít.', 'Right! Only the 1 axis through the red vertex and the opposite vertex keeps the red vertex in place and matches the blue sides.') },
              { text: q('6 trục', '6 axes'), feedback: q('Khung ngoài vẫn là lục giác đều, nhưng gấp theo 5 trục kia sẽ làm đỉnh đỏ chồng lên đỉnh xanh nên không khít màu.', 'The outline is still a hexagon, but the other 5 folds map the red vertex onto a blue one, so the colours do not match.') },
              { text: q('0 trục', '0 axes'), feedback: q('Chưa mất hết trục đâu. Nếu gấp theo đường nối đỉnh đỏ với đỉnh đối diện, hai nửa vẫn chồng khít hoàn toàn.', 'Not all axes are lost. Folding along the line from the red vertex to the opposite one still fits exactly.') }
            ],
            explain: q('Trục đối xứng phải đưa đỉnh đỏ về chính đỉnh đỏ, nên chỉ còn duy nhất 1 trục đi qua đỉnh đỏ và đỉnh đối diện.', 'An axis must map the red vertex to itself, leaving only the 1 axis through the red vertex and its opposite.') },

          { id: 'p-turn-n', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “Chữ N có trục đối xứng, vì quay nửa vòng thì nó vẫn là chữ N.” Lan nhầm ở đâu?', 'Lan says: “N has an axis of symmetry, because after a half-turn it is still an N.” What is Lan\'s mistake?'),
            options: [
              { text: q('Quay nửa vòng là để thử tâm, không phải thử trục.', 'A half-turn tests for a centre, not an axis.'), correct: true, feedback: q('Chữ N có tâm đối xứng. Muốn biết có trục không phải gấp, mà gấp kiểu nào N cũng lệch.', 'N has a centre of symmetry. To test for an axis you must fold, and every fold leaves N askew.') },
              { text: q('Lan đúng, chữ N có một trục đứng ở giữa.', 'Lan is right: N has a vertical axis.'), feedback: q('Gấp N theo đường đứng thì nét chéo lật thành chữ И ngược, không khít.', 'Fold N down the middle and the slanted stroke flips into a backwards И: no fit.') },
              { text: q('Quay nửa vòng thì chữ N biến thành chữ Z.', 'After a half-turn N becomes a Z.'), feedback: q('Quay một phần tư vòng (90°) mới ra chữ Z. Quay nửa vòng (180°) thì vẫn là chữ N.', 'A quarter-turn (90°) gives a Z. A half-turn (180°) still gives N.') },
              { text: q('Chữ N không có tâm, cũng không có trục.', 'N has neither a centre nor an axis.'), feedback: q('Lan nói đúng một nửa: quay nửa vòng N vẫn khít, nên N có tâm.', 'Lan got half of it right: a half-turn fits, so N has a centre.') }
            ],
            explain: q('Trục: gấp mà khít. Tâm: quay 180° mà khít. Hai phép thử khác nhau, kết quả có thể khác nhau.', 'Axis: a fold fits. Centre: a 180° turn fits. Two different tests that can give different answers.') },

          { id: 'p-tri', type: 'mcq', kind: 'predict',
            figure: { svg: picTri, alt: q('Tam giác đều với 3 trục cắt nhau tại O, mũi tên cong ghi 180° và dấu hỏi.', 'An equilateral triangle with its 3 axes meeting at O, a curved arrow marked 180° and a question mark.') },
            prompt: q('Ba trục của tam giác đều cắt nhau tại O. Con đoán xem: quay tam giác nửa vòng quanh O thì sao?', 'The 3 axes of an equilateral triangle meet at O. Predict: what happens if you turn the triangle half a turn about O?'),
            options: [
              { text: q('Đỉnh trên chúc xuống, không chồng khít.', 'The top vertex points down: no fit.'), correct: true, feedback: q('Tam giác đều có 3 trục nhưng không có tâm đối xứng. Quay nửa vòng, đỉnh ở trên chuyển xuống dưới.', 'An equilateral triangle has 3 axes but no centre of symmetry. A half-turn moves the top vertex to the bottom.') },
              { text: q('Chồng khít, vì ba trục gặp nhau ở O.', 'It fits, because the three axes meet at O.'), feedback: q('Các trục gặp nhau ở O chưa đủ. Con phải thử quay: đỉnh trên chúc xuống dưới, lệch khỏi hình cũ.', 'Axes meeting at O is not enough. Try the turn: the top vertex ends up pointing down, off the old shape.') },
              { text: q('Chồng khít, vì hình nhiều trục thì có tâm.', 'It fits: a shape with many axes has a centre.'), feedback: q('Tam giác đều có tới 3 trục mà vẫn không có tâm. Số trục không quyết định có tâm hay không.', 'The equilateral triangle has 3 axes and still no centre. The number of axes does not decide it.') }
            ],
            explain: q('Có trục chưa chắc có tâm. Muốn biết có tâm không, phải thử quay nửa vòng.', 'Having axes does not guarantee a centre. To know, test with a half-turn.') },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: q('Chọn **tất cả** các hình có tâm đối xứng.', 'Choose **all** the shapes that have a centre of symmetry.'),
            options: [
              { text: q('Hình bình hành', 'Parallelogram'), correct: true, feedback: q('Tâm là giao điểm hai đường chéo.', 'Its centre is where the diagonals cross.') },
              { text: q('Hình chữ nhật', 'Rectangle'), correct: true, feedback: q('Tâm là giao điểm hai đường chéo, như mọi hình bình hành.', 'Its centre is where the diagonals cross, as for every parallelogram.') },
              { text: q('Hình tròn', 'Circle'), correct: true, feedback: q('Tâm hình tròn cũng là tâm đối xứng.', 'The centre of the circle is its centre of symmetry.') },
              { text: q('Tam giác đều', 'Equilateral triangle'), feedback: q('Quay nửa vòng thì đỉnh chúc xuống, nên không có tâm, dù có 3 trục.', 'A half-turn points a vertex down, so no centre, even with 3 axes.') },
              { text: q('Hình thang cân', 'Isosceles trapezoid'), feedback: q('Quay nửa vòng thì đáy lớn lên trên, nên không có tâm. Nó chỉ có 1 trục.', 'A half-turn puts the long base on top, so no centre. It has just 1 axis.') }
            ],
            explain: q('Hình bình hành, hình chữ nhật, hình thoi, hình vuông đều có tâm là giao điểm hai đường chéo.', 'Parallelograms, rectangles, rhombuses and squares all have a centre where the diagonals cross.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Đối xứng có ở khắp nơi: chiếc lá, bông tuyết, biển báo, chữ cắt giấy. Con dùng cách gấp và cách quay để trả lời.', 'Symmetry is everywhere: leaves, snowflakes, road signs, paper-cut letters. Use folding and turning to answer.'),
        figure: { svg: figNature, alt: q('Chiếc lá có một trục dọc. Bông tuyết sáu cánh có 6 trục và có tâm.', 'A leaf with one vertical axis. A six-armed snowflake with 6 axes and a centre.') },
        questions: [
          { id: 'a-cut', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối đường đối xứng lớp 3 với cắt giấy đối xứng trục lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Gấp theo trục</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Fold line</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Nếp gấp = trục đối xứng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Fold line = line of symmetry</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Hai nửa chồng khít lên nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Both halves match exactly</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Mở tờ giấy sau khi cắt</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Unfold after cutting</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Nhận được chữ đối xứng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">You get a symmetric letter</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Cắt 1 nửa → được hình cân đối</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Cut half → symmetric shape</text></g></svg>", alt: {"vi":"Nếp gấp đóng vai trò trục đối xứng nên khi mở ra hai nửa chữ đối xứng nhau qua nếp gấp.","en":"The fold acts as a line of symmetry, so unfolding reveals a symmetric letter."} },
            prompt: q('Con gấp đôi tờ giấy, chỉ cắt một nửa chữ sát nếp gấp, rồi mở ra. Cách này cắt được chữ nào?', 'You fold a sheet in half, cut only half a letter against the fold, then open it. Which letter can you get this way?'),
            options: [
              { text: q('Chữ T', 'Letter T'), correct: true, feedback: q('Chữ T có một trục dọc. Nếp gấp nằm đúng trên trục, nên mở ra được chữ T đủ hai bên.', 'T has a vertical axis. The fold sits on that axis, so opening it gives the whole T.') },
              { text: q('Chữ N', 'Letter N'), feedback: q('Chữ N chỉ có tâm, không có trục. Mở giấy ra, hai nửa giống nhau như soi gương, không thành chữ N.', 'N has only a centre, no axis. Opening the paper gives two mirror-image halves, not an N.') },
              { text: q('Chữ S', 'Letter S'), feedback: q('Chữ S cũng chỉ có tâm. Cách gấp đôi chỉ cắt được chữ có trục đối xứng.', 'S also has only a centre. Folding in half only works for letters with an axis.') },
              { text: q('Chữ F', 'Letter F'), feedback: q('Chữ F không có trục. Hai nửa mở ra sẽ giống nhau như soi gương, còn chữ F thì không.', 'F has no axis. The opened halves are mirror images, but an F is not.') }
            ],
            explain: q('Gấp đôi để cắt chỉ dùng được cho chữ có trục đối xứng, và nếp gấp phải nằm trên trục.', 'Fold-and-cut only works for letters with an axis, with the fold on that axis.') },

          { id: 'a-snow', type: 'mcq', kind: 'real-world',
            prompt: q('Một bông tuyết có 6 cánh giống hệt nhau, xếp đều quanh tâm, và mỗi cánh có hai bên như nhau. Bông tuyết có mấy trục đối xứng?', 'A snowflake has 6 identical arms spaced evenly round the centre, each arm the same on both sides. How many axes of symmetry does it have?'),
            options: [
              { text: q('6 trục', '6 axes'), correct: true, feedback: q('Giống lục giác đều: 3 trục dọc theo cánh và 3 trục nằm giữa hai cánh liền nhau.', 'Like a regular hexagon: 3 axes along the arms and 3 halfway between neighbouring arms.') },
              { text: q('3 trục', '3 axes'), feedback: q('Con mới đếm trục dọc theo cánh. Đường nằm giữa hai cánh liền nhau cũng là trục.', 'You counted only the lines along the arms. Lines halfway between two neighbouring arms are axes too.') },
              { text: q('12 trục', '12 axes'), feedback: q('Mỗi trục đi qua hai cánh đối diện, con đã đếm mỗi trục hai lần.', 'Each axis runs through two opposite arms: you counted each one twice.') },
              { text: q('1 trục', '1 axis'), feedback: q('Chiếc lá mới có 1 trục. Bông tuyết đều quanh tâm nên gấp theo nhiều đường vẫn khít.', 'A leaf has 1 axis. A snowflake is even all round, so many folds fit.') }
            ],
            explain: q('Hình đều quanh tâm với 6 phần giống nhau thường có 6 trục, như lục giác đều.', 'A shape that is even all round with 6 identical parts usually has 6 axes, like a regular hexagon.') },

          { id: 'a-mirror', type: 'mcq', kind: 'real-world',
            prompt: q('Con dựng một chiếc gương nhỏ thẳng đứng trên tranh con bướm, đúng dọc theo trục đối xứng. Nhìn vào gương từ một bên, con thấy gì?', 'You stand a small mirror upright on a butterfly picture, exactly along its axis of symmetry. Looking into the mirror from one side, what do you see?'),
            options: [
              { text: q('Đủ một con bướm, như không có gương', 'A whole butterfly, as if no mirror'), correct: true, feedback: q('Nửa con bướm cộng với ảnh của nó trong gương đúng bằng nửa còn lại, nên con thấy đủ con bướm.', 'Half the butterfly plus its mirror image equals the other half, so you see a whole butterfly.') },
              { text: q('Một con bướm lộn ngược đầu', 'An upside-down butterfly'), feedback: q('Gương dựng dọc chỉ đổi trái thành phải, không đổi trên thành dưới.', 'An upright mirror swaps left and right, not top and bottom.') },
              { text: q('Chỉ một nửa con bướm', 'Only half a butterfly'), feedback: q('Gương cho thêm ảnh của nửa đang nhìn. Vì con bướm đối xứng, ảnh đó lấp đúng nửa bị che.', 'The mirror adds an image of the half you see. Since the butterfly is symmetric, that image fills the hidden half.') }
            ],
            explain: q('Trục đối xứng giống như chỗ đặt gương: một nửa và ảnh của nó tạo lại cả hình.', 'An axis of symmetry is like a mirror line: one half and its image rebuild the whole shape.') },

          { id: 'a-rug', type: 'mcq', kind: 'explain',
            prompt: q('Mẹ xoay tấm thảm hoa văn ngược đầu (nửa vòng) mà nhìn vẫn y như cũ. Điều này cho biết gì?', 'Mum turns a patterned rug round (a half-turn) and it looks exactly the same. What does this tell you?'),
            options: [
              { text: q('Hoa văn có tâm đối xứng', 'The pattern has a centre of symmetry'), correct: true, feedback: q('Quay nửa vòng mà khít là dấu hiệu của tâm đối xứng, nằm ở giữa tấm thảm.', 'Fitting after a half-turn is the sign of a centre of symmetry, in the middle of the rug.') },
              { text: q('Hoa văn chắc chắn có trục', 'The pattern surely has an axis'), feedback: q('Quay chỉ kiểm tra tâm. Hình bình hành và chữ N quay khít mà vẫn không có trục.', 'Turning only tests for a centre. A parallelogram and the letter N fit after a turn and still have no axis.') },
              { text: q('Hoa văn chắc chắn có 2 trục', 'The pattern surely has 2 axes'), feedback: q('Chưa thử gấp thì chưa biết có trục nào không. Nhiều hình có tâm mà không có trục.', 'Without folding you cannot know about axes. Many shapes have a centre and no axis.') }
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
        mission: q('Con gấp đôi một tờ giấy, vẽ nửa chữ T hoặc chữ H sát nếp gấp, cắt theo nét vẽ (dùng kéo cẩn thận, nhờ bố mẹ giúp nếu cần) rồi mở ra. Sau đó con viết tên mình bằng chữ in hoa và tìm xem chữ nào có trục, chữ nào có tâm.',
          'Fold a sheet in half, draw half a T or H against the fold, cut along the line (use scissors carefully, ask a parent if needed) and open it. Then write your name in capitals and find which letters have an axis and which have a centre.')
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
            back: q('Chữ N (hoặc S) chỉ có tâm. Chữ A (hoặc T) chỉ có một trục.', 'N (or S) has only a centre. A (or T) has only one axis.') },
          { id: 'sym-tri', front: q('Tam giác đều có 3 trục. Vậy nó có tâm đối xứng không? Vì sao?', 'An equilateral triangle has 3 axes. Does it have a centre? Why?'),
            back: q('Không. Quay nửa vòng thì đỉnh trên chúc xuống dưới, không chồng khít.', 'No. A half-turn points the top vertex down, so it does not fit.') },
          { id: 'sym-nature', front: q('Cho ví dụ đối xứng trong tự nhiên.', 'Give examples of symmetry in nature.'),
            back: q('Chiếc lá, con bướm có một trục. Bông tuyết có 6 trục và có tâm.', 'A leaf and a butterfly have one axis. A snowflake has 6 axes and a centre.') },
          { id: 'sym-next', front: q('Quay nửa vòng còn giúp gì ở lớp 7?', 'How does a half-turn help in grade 7?'),
            back: q('Quay nửa vòng quanh giao điểm hai đường thẳng đưa một góc lên góc đối đỉnh, nên hai góc đối đỉnh bằng nhau.', 'A half-turn about the crossing point of two lines takes an angle onto its vertical angle, so vertical angles are equal.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

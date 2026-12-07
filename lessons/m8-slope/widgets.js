/* [Qoder-dot11] m8-slope · widgets.js — Hệ số góc của đường thẳng.
 * Nguồn phạm vi + thuật ngữ: SGK Toán 8 tập hai, Chương VII Bài 29, trang in 51–54 = trang PDF 52–55.
 * Toàn bộ câu chữ, số liệu và hình ở đây tự viết; không chép lời văn hay hình của SGK.
 *
 * slope-lab    : kéo hai điểm A, B trên lưới ô vuông. Tam giác "lên / sang", số a, góc α và
 *                phương trình y = ax + b đổi ngay theo tay kéo. Nhiệm vụ khám phá tự tick qua ctx.done.
 * line-compare : hai đường thẳng chồng lên nhau, mỗi đường có thanh trượt a và b.
 *                Đọc được ngay: song song / trùng nhau / cắt nhau, kèm cung góc α của từng đường.
 * Model thuần (không DOM) gắn ở KL.widgets['m8-slope/slope-lab'].model. lesson.js dùng lại các hàm vẽ
 * chuỗi (panel, svgGrid, svgLine, svgSlope, svgAngle) để hình trong bài và hình trong widget giống nhau.
 * Số học đúng phân số (không làm tròn), dấu trừ là U+2212.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#2563eb', ORANGE = '#ea580c', PURPLE = '#7c3aed';
  var LAB = { xmin: -4, xmax: 4, ymin: -2, ymax: 4 };
  var CMP = { xmin: -4, xmax: 4, ymin: -3, ymax: 3 };

  /* ---------- phân số chính xác ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function frac(n, d) {
    if (d === 0) return null;
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1;
    return { n: n / g + 0, d: d / g };
  }
  function toFrac(v) {
    if (typeof v !== 'number') return v;
    if (Number.isInteger(v)) return { n: v, d: 1 };
    return frac(Math.round(v * 1000), 1000);
  }
  function value(f) { f = toFrac(f); return f.n / f.d; }
  /** số nguyên với dấu trừ thật: −3 */
  function num(n) { return (n < 0 ? MINUS : '') + Math.abs(n); }
  /** 3, −3, 3/2, −3/2 (đọc giống nhau ở hai ngôn ngữ) */
  function fracStr(f) { f = toFrac(f); return f.d === 1 ? num(f.n) : num(f.n) + '/' + f.d; }

  /* ---------- mô hình kỹ năng ---------- */
  /** Độ dốc giữa hai điểm, luôn đọc từ trái sang phải.
   *  { kind: 'up'|'down'|'flat'|'vertical', run, rise, a } — a = null khi hai điểm thẳng đứng. */
  function slopeOf(p, q) {
    var run = q.x - p.x, rise = q.y - p.y;
    if (run < 0) { run = -run; rise = -rise; }
    if (run === 0) return { kind: 'vertical', run: 0, rise: rise, a: null };
    if (rise === 0) return { kind: 'flat', run: run, rise: 0, a: { n: 0, d: 1 } };
    return { kind: rise > 0 ? 'up' : 'down', run: run, rise: rise, a: frac(rise, run) };
  }
  /** Đường thẳng qua hai điểm: { a, b } với y = ax + b, hoặc null khi thẳng đứng. */
  function lineOf(p, q) {
    var s = slopeOf(p, q);
    if (!s.a) return null;
    return { a: s.a, b: frac(q.y * s.a.d - s.a.n * q.x, s.a.d) };
  }
  /** Bảng giá trị [{x, y}, ...] đọc theo hàng. { kind: 'ok'|'flat'|'vertical'|'uneven'|'short', run, rise, a } */
  function slopeFromTable(rows) {
    if (!rows || rows.length < 2) return { kind: 'short', run: 0, rise: 0, a: null };
    var dx = rows[1].x - rows[0].x, dy = rows[1].y - rows[0].y, i;
    for (i = 2; i < rows.length; i++) {
      if (rows[i].x - rows[i - 1].x !== dx || rows[i].y - rows[i - 1].y !== dy) return { kind: 'uneven', run: dx, rise: dy, a: null };
    }
    if (dx < 0) { dx = -dx; dy = -dy; }
    if (dx === 0) return { kind: 'vertical', run: 0, rise: dy, a: null };
    if (dy === 0) return { kind: 'flat', run: dx, rise: 0, a: { n: 0, d: 1 } };
    return { kind: 'ok', run: dx, rise: dy, a: frac(dy, dx) };
  }
  /** Góc α tạo bởi đường thẳng y = ax + b (a ≠ 0) và trục Ox: 0° < α < 180° (tan α = a).
   *  SGK chỉ định nghĩa α khi a ≠ 0, nên đường nằm ngang (a = 0) trả null: không có góc α. */
  function angleOf(a) {
    var v = value(a);
    if (v === 0) return null;
    var d = Math.atan(v) * 180 / Math.PI;
    return d < 0 ? 180 + d : d;
  }
  function angleRound(a) { var d = angleOf(a); return d === null ? null : Math.round(d); }
  /** chữ hiện trong ô số: "α = 63°", hoặc "α: không có" khi a = 0 */
  function angleStr(name, a) {
    var d = angleRound(a);
    return d === null ? { vi: name + ': không có', en: name + ': none' } : { vi: name + ' = ' + d + '°', en: name + ' = ' + d + '°' };
  }
  /** 'acute' (α nhọn, a > 0) · 'obtuse' (α tù, a < 0) · 'flat' (đường nằm ngang) */
  function angleKind(a) { var v = value(a); return v > 0 ? 'acute' : v < 0 ? 'obtuse' : 'flat'; }
  /** Vị trí tương đối của hai đường y = ax + b và y = cx + d: 'parallel' | 'same' | 'cut'. */
  function positionOf(l1, l2) {
    var a1 = value(l1.a), b1 = value(l1.b), a2 = value(l2.a), b2 = value(l2.b);
    if (a1 === a2) return b1 === b2 ? 'same' : 'parallel';
    return 'cut';
  }
  /** Giao điểm của hai đường cắt nhau, dạng phân số; null khi song song hoặc trùng nhau. */
  function intersection(l1, l2) {
    var A = toFrac(l1.a), B = toFrac(l1.b), C = toFrac(l2.a), D = toFrac(l2.b);
    var kN = A.n * C.d - C.n * A.d, kD = A.d * C.d;
    if (kN === 0) return null;
    var mN = D.n * B.d - B.n * D.d, mD = D.d * B.d;
    var x = frac(mN * kD, mD * kN);
    var y = frac(A.n * x.n * B.d + B.n * A.d * x.d, A.d * x.d * B.d);
    return { x: x, y: y };
  }
  /** "y = 2x + 1" · "y = −x + 3" · "y = (3/4)x − 1/2" · "y = 5" (a = 0) */
  function eqStr(l) {
    var a = toFrac(l.a), b = toFrac(l.b);
    var coef;
    if (value(a) === 0) return 'y = ' + fracStr(b);
    if (value(a) === 1) coef = 'x';
    else if (value(a) === -1) coef = MINUS + 'x';
    else if (a.d === 1) coef = num(a.n) + 'x';
    else coef = '(' + fracStr(a) + ')x';
    if (value(b) === 0) return 'y = ' + coef;
    return 'y = ' + coef + ' ' + (value(b) < 0 ? MINUS : '+') + ' ' + (b.d === 1 ? Math.abs(b.n) : '(' + Math.abs(b.n) + '/' + b.d + ')');
  }

  /* ---------- vẽ chuỗi SVG (dùng chung cho bài và widget) ---------- */
  /** view: lưới ô vuông, box theo đơn vị toán, góc trái trên của box đặt tại (X0, Y0), u px mỗi ô */
  function view(box, X0, Y0, u) {
    return { box: box, X0: X0, Y0: Y0, u: u,
      px: function (x) { return Math.round((X0 + (x - box.xmin) * u) * 10) / 10; },
      py: function (y) { return Math.round((Y0 + (box.ymax - y) * u) * 10) / 10; } };
  }
  /** nhãn một dòng (công thức, số): có viền trắng nên đọc được trên nền lưới */
  function F(x, y, txt, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#ffffff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + KL.svg.esc(txt) + '</text>';
  }
  /** hai đầu nhìn thấy được của đoạn y = ax + b nằm trong box */
  function linePts(a, b, box) {
    var av = value(a), bv = value(b), pts = [], eps = 1e-9;
    function add(x, y) {
      if (x < box.xmin - eps || x > box.xmax + eps || y < box.ymin - eps || y > box.ymax + eps) return;
      for (var i = 0; i < pts.length; i++) if (Math.abs(pts[i].x - x) < 1e-7 && Math.abs(pts[i].y - y) < 1e-7) return;
      pts.push({ x: x, y: y });
    }
    add(box.xmin, av * box.xmin + bv); add(box.xmax, av * box.xmax + bv);
    if (av !== 0) { add((box.ymin - bv) / av, box.ymin); add((box.ymax - bv) / av, box.ymax); }
    if (pts.length < 2) return null;
    var best = [pts[0], pts[1]], far = -1;
    for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
      var d = Math.pow(pts[i].x - pts[j].x, 2) + Math.pow(pts[i].y - pts[j].y, 2);
      if (d > far) { far = d; best = [pts[i], pts[j]]; }
    }
    return far > 1e-12 ? best : null;
  }
  /** lưới + hai trục có mũi tên + tên trục + số ở mép dưới và mép trái */
  function svgGrid(v, o) {
    o = o || {};
    var b = v.box, step = o.step || 1, size = o.size || 18, s = '', k;
    var x0 = v.px(b.xmin), x1 = v.px(b.xmax), y0 = v.py(b.ymax), y1 = v.py(b.ymin);
    var ink = '#475569';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#ffffff"/>';
    for (k = Math.ceil(b.xmin / step) * step; k <= b.xmax; k += step) s += '<line x1="' + v.px(k) + '" y1="' + y0 + '" x2="' + v.px(k) + '" y2="' + y1 + '" stroke="#dbe3ec" stroke-width="1"/>';
    for (k = Math.ceil(b.ymin / step) * step; k <= b.ymax; k += step) s += '<line x1="' + x0 + '" y1="' + v.py(k) + '" x2="' + x1 + '" y2="' + v.py(k) + '" stroke="#dbe3ec" stroke-width="1"/>';
    var X = v.py(0), Y = v.px(0);
    s += '<line x1="' + x0 + '" y1="' + X + '" x2="' + (x1 + 12) + '" y2="' + X + '" stroke="' + ink + '" stroke-width="2"/>';
    s += '<path d="M' + (x1 + 12) + ',' + X + ' l-9,-5 v10 z" fill="' + ink + '"/>';
    s += '<line x1="' + Y + '" y1="' + y1 + '" x2="' + Y + '" y2="' + (y0 - 12) + '" stroke="' + ink + '" stroke-width="2"/>';
    s += '<path d="M' + Y + ',' + (y0 - 12) + ' l-5,9 h10 z" fill="' + ink + '"/>';
    if (o.axisNames !== false) {
      s += F(x1 + 8, X - 8, 'x', ink, size + 2) + F(Y + 9, y0 + size, 'y', ink, size + 2, 'start');
      if (!o.originLast) s += svgOrigin(v, size);
    }
    (o.xLabels || []).forEach(function (t) { s += F(v.px(t), y1 + size + 3, num(t), ink, size); });
    /* số đáy trục tung dời lên một chút để không chạm số đầu trục hoành ở góc dưới trái */
    var corner = (o.xLabels || []).indexOf(b.xmin) >= 0;
    (o.yLabels || []).forEach(function (t) { s += F(x0 - 7, v.py(t) + Math.round(size * 0.35) - (corner && t === b.ymin ? 7 : 0), num(t), ink, size, 'end'); });
    return s;
  }
  /** chữ O ở gốc: viền trắng của F che phần đường thẳng đi qua gốc, nên vẽ SAU các đường (o.originLast) */
  function svgOrigin(v, size) {
    size = size || 18;
    return F(v.px(0) - 7, v.py(0) + size + 2, 'O', '#475569', size, 'end');
  }
  /** đường y = ax + b cắt theo khung */
  function svgLine(v, a, b, color, o) {
    o = o || {};
    var p = linePts(a, b, v.box);
    if (!p) return '';
    return '<line class="ln" x1="' + v.px(p[0].x) + '" y1="' + v.py(p[0].y) + '" x2="' + v.px(p[1].x) + '" y2="' + v.py(p[1].y) +
      '" stroke="' + color + '" stroke-width="' + (o.width || 4) + '" stroke-linecap="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') +
      (o.opacity ? ' stroke-opacity="' + o.opacity + '"' : '') + '/>';
  }
  /** đoạn nối hai điểm (dùng khi đường thẳng đứng, không viết được y = ax + b) */
  function svgSeg(v, p, q, color, o) {
    o = o || {};
    return '<line class="seg" x1="' + v.px(p.x) + '" y1="' + v.py(p.y) + '" x2="' + v.px(q.x) + '" y2="' + v.py(q.y) +
      '" stroke="' + color + '" stroke-width="' + (o.width || 4) + '" stroke-linecap="round"/>';
  }
  /** dấu chấm tại một điểm nguyên, kèm nhãn chữ (A, B, M...) */
  function svgDot(v, p, color, o) {
    o = o || {};
    var X = v.px(p.x), Y = v.py(p.y), s = '<circle class="pt" data-x="' + p.x + '" data-y="' + p.y + '" cx="' + X + '" cy="' + Y +
      '" r="' + (o.r || 7) + '" fill="' + color + '" stroke="#ffffff" stroke-width="2.5"/>';
    if (o.label) s += F(X + (o.dx || 0), Y - (o.dy || 12), o.label, o.labelColor || color, o.size || 18);
    return s;
  }
  /** tam giác độ dốc: cạnh ngang = "sang", cạnh đứng = "lên"; số ô hiện ngay dưới/cạnh */
  function svgSlope(v, p, q, o) {
    o = o || {};
    var left = p.x <= q.x ? p : q, right = p.x <= q.x ? q : p;
    var run = right.x - left.x, rise = right.y - left.y;
    var col = o.color || PURPLE, s = '';
    var Xl = v.px(left.x), Yl = v.py(left.y), Xr = v.px(right.x), Yr = v.py(right.y);
    if (run > 0) {
      s += '<path class="run" d="M' + Xl + ',' + Yl + ' H' + Xr + '" stroke="' + col + '" stroke-width="3" stroke-dasharray="7 5" fill="none"/>';
      s += F((Xl + Xr) / 2 + (o.runDx || 0), Yl + (rise >= 0 ? o.below || 22 : -(o.below || 22)), num(run), col, o.size || 18);
    }
    if (rise !== 0) {
      s += '<path class="rise" d="M' + Xr + ',' + Yl + ' V' + Yr + '" stroke="' + col + '" stroke-width="3" stroke-dasharray="7 5" fill="none"/>';
      s += F(Xr + (o.riseLeft ? -14 : 16), (Yl + Yr) / 2 + 6, num(Math.abs(rise)), col, o.size || 18);
    }
    return s;
  }
  /** cung góc α tại giao điểm của đường y = ax + b với trục Ox; trả '' khi đỉnh rơi ngoài khung */
  function svgAngle(v, a, b, o) {
    o = o || {};
    var av = value(a);
    if (av === 0) return '';
    var apexX = -value(b) / av;
    if (apexX < v.box.xmin || apexX > v.box.xmax) return '';
    var alpha = angleOf(a), cx = v.px(apexX), cy = v.py(0), r = o.r || 32;
    var s = '<path class="ang" d="' + KL.svg.arcPath(cx, cy, r, 0, alpha) + '" fill="none" stroke="' + (o.color || RED) + '" stroke-width="3"/>';
    if (o.text === '') return s;
    var mid = KL.svg.polar(cx, cy, r + 15, alpha / 2);
    var lx = o.lx == null ? Math.round(mid.x) : o.lx;
    var ly = o.ly == null ? Math.round(mid.y) + 5 : o.ly;
    return s + F(lx, ly, o.text || 'α', o.color || RED, o.size || 18);
  }
  /** một thẻ hình 400 rộng: lưới vừa khít, chừa chỗ cho nhãn dưới và trái nên không bị cắt.
   *  o.inner là chuỗi hoặc hàm nhận view -> chuỗi, vẽ thêm sau lưới theo đúng toạ độ. */
  function panel(box, o) {
    o = o || {};
    var u = o.u || 38, size = o.size || 18;
    var padL = Math.round(size * 2 + 8), padR = 24, padT = 14, padB = Math.round(size + 14);
    var W = u * (box.xmax - box.xmin), H = u * (box.ymax - box.ymin);
    var h = o.h || (padT + H + padB);
    var X0 = Math.round(padL + Math.max(0, (400 - padL - padR - W) / 2));
    var Y0 = Math.round(padT + Math.max(0, (h - padT - padB - H) / 2));
    var v = view(box, X0, Y0, u);
    var extra = typeof o.inner === 'function' ? o.inner(v) : (o.inner || '');
    var inner = svgGrid(v, { xLabels: o.xLabels || [], yLabels: o.yLabels || [], size: size, axisNames: o.axisNames, originLast: true }) + extra +
      (o.axisNames !== false ? svgOrigin(v, size) : '');
    return { v: v, svg: KL.svg.card(inner, h), h: h };
  }
  /** bảng giá trị: hàng đầu nền xám, mỗi ô một hình chữ nhật, chữ kẻ giữa ô */
  function svgTable(x, y, colW, rowH, rows, o) {
    o = o || {};
    var size = o.size || 18, s = '';
    var w0 = o.firstW || colW;   // cột đầu (tên hàng) có thể rộng hơn để chữ cỡ 18 không tràn ô
    function cx(c) { return c === 0 ? x : x + w0 + (c - 1) * colW; }
    rows.forEach(function (row, r) {
      row.forEach(function (cell, c) {
        var w = c === 0 ? w0 : colW;
        s += '<rect class="cell" x="' + cx(c) + '" y="' + (y + r * rowH) + '" width="' + w + '" height="' + rowH +
          '" fill="' + (r === 0 ? '#e2e8f0' : '#ffffff') + '" stroke="#94a3b8" stroke-width="1.5"/>';
        s += F(cx(c) + w / 2, y + r * rowH + rowH / 2 + Math.round(size * 0.35), String(cell), r === 0 ? MUTED : (o.color || INK), size);
      });
    });
    return s;
  }

  var model = {
    LAB: LAB, CMP: CMP, INK: INK, BLUE: BLUE, ORANGE: ORANGE, PURPLE: PURPLE, RED: RED, GREEN: GREEN, MUTED: MUTED,
    gcd: gcd, frac: frac, value: value, num: num, fracStr: fracStr, toFrac: toFrac,
    slopeOf: slopeOf, lineOf: lineOf, slopeFromTable: slopeFromTable,
    angleOf: angleOf, angleRound: angleRound, angleStr: angleStr, angleKind: angleKind,
    positionOf: positionOf, intersection: intersection, eqStr: eqStr,
    view: view, F: F, linePts: linePts, svgGrid: svgGrid, svgOrigin: svgOrigin, svgLine: svgLine, svgSeg: svgSeg,
    svgDot: svgDot, svgSlope: svgSlope, svgAngle: svgAngle, panel: panel, svgTable: svgTable
  };

  /* ================= widget 1: kéo hai điểm ================= */
  function slopeLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi, el = S.el;
    var u = 30, box = LAB;
    var W = u * (box.xmax - box.xmin), H = u * (box.ymax - box.ymin);
    var X0 = Math.round((400 - W) / 2), Y0 = 16;
    var v = view(box, X0, Y0, u);
    var svg = S.create(400, Y0 + H + 34, { alt: { vi: 'Lưới ô vuông có hai điểm kéo được và tam giác độ dốc', en: 'A grid with two draggable points and the slope triangle' } });
    var scene = el('g', { class: 'wk-scene', 'data-role': 'scene' });
    svg.appendChild(scene);
    var state = { p: { x: -3, y: -1 }, q: { x: 1, y: 2 } };
    var handleP = el('circle', { class: 'wk-handle', 'data-role': 'handle-a', r: 13, cx: v.px(state.p.x), cy: v.py(state.p.y), fill: BLUE, stroke: '#ffffff', 'stroke-width': 3 });
    var handleQ = el('circle', { class: 'wk-handle', 'data-role': 'handle-b', r: 13, cx: v.px(state.q.x), cy: v.py(state.q.y), fill: ORANGE, stroke: '#ffffff', 'stroke-width': 3 });
    svg.appendChild(handleP); svg.appendChild(handleQ);
    var out = h('div.wk-readout', { 'aria-live': 'polite', 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function clampPoint(pt) {
      return { x: Math.max(box.xmin, Math.min(box.xmax, Math.round(pt.x))), y: Math.max(box.ymin, Math.min(box.ymax, Math.round(pt.y))) };
    }
    function moveTo(which, maths) {
      var pt = clampPoint(maths), other = which === 'p' ? state.q : state.p;
      if (pt.x === other.x && pt.y === other.y) return false;
      state[which] = pt;
      return true;
    }
    function fromPointer(pt) { return { x: box.xmin + (pt.x - X0) / u, y: box.ymax - (pt.y - Y0) / u }; }
    /** Nhiệm vụ khám phá tick khi trẻ thật sự thao tác (js/lesson-view.js:93). */
    function tickTask(id) { if (ctx && ctx.done) ctx.done(id); }

    function draw() {
      var ln = model.lineOf(state.p, state.q);
      var s = svgGrid(v, { xLabels: [-4, -2, 2, 4], yLabels: [-2, 2, 4], size: 18, originLast: true });
      s += ln ? model.svgLine(v, ln.a, ln.b, BLUE, { width: 4 }) : model.svgSeg(v, state.p, state.q, BLUE, { width: 4 });
      s += model.svgSlope(v, state.p, state.q, { size: 18 });
      s += ln ? model.svgAngle(v, ln.a, ln.b, { r: 28, size: 18 }) : '';
      s += model.svgDot(v, state.p, BLUE, { r: 0, label: 'A', dx: -16, dy: 14, size: 18, labelColor: BLUE });
      s += model.svgDot(v, state.q, ORANGE, { r: 0, label: 'B', dx: 16, dy: 16, size: 18, labelColor: ORANGE });
      scene.innerHTML = s + svgOrigin(v, 18);
      handleP.setAttribute('cx', v.px(state.p.x)); handleP.setAttribute('cy', v.py(state.p.y));
      handleQ.setAttribute('cx', v.px(state.q.x)); handleQ.setAttribute('cy', v.py(state.q.y));
      var sp = model.slopeOf(state.p, state.q);
      KL.ui.clear(out);
      if (sp.kind === 'vertical') {
        out.appendChild(bi({ vi: 'lên ' + Math.abs(sp.rise) + ' · sang 0', en: 'rise ' + Math.abs(sp.rise) + ' · run 0' }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: 'a: không có', en: 'a: none' }, 'span', 'wk-value'));
      } else {
        out.appendChild(bi({ vi: 'lên ' + num(sp.rise) + ' · sang ' + sp.run, en: 'rise ' + num(sp.rise) + ' · run ' + sp.run }, 'span', 'wk-value'));
        out.appendChild(bi({ vi: 'a = ' + fracStr(sp.a), en: 'a = ' + fracStr(sp.a) }, 'span', 'wk-value'));
        out.appendChild(bi(angleStr('α', sp.a), 'span', 'wk-value'));
        out.appendChild(bi({ vi: eqStr(ln), en: eqStr(ln) }, 'span', 'wk-value'));
      }
      var a = sp.a ? value(sp.a) : null;
      KL.ui.clear(msg);
      msg.appendChild(bi(a === null
        ? { vi: 'Hai điểm thẳng đứng: đường không đi lên hay đi sang, nên không viết được dưới dạng y = ax + b.', en: 'The points are in a vertical line: there is no run, so the line is not of the form y = ax + b.' }
        : a > 0
          ? { vi: 'Đường đi lên từ trái sang phải: a dương, góc α nhỏ hơn 90°.', en: 'The line climbs from left to right: a is positive and α is below 90°.' }
          : a < 0
            ? { vi: 'Đường đi xuống từ trái sang phải: a âm, góc α lớn hơn 90°.', en: 'The line falls from left to right: a is negative and α is above 90°.' }
            : { vi: 'Hai điểm cao bằng nhau: đường nằm ngang, a = 0. Góc α chỉ có khi a ≠ 0, nên ở đây không có α.', en: 'Both points sit at the same height: a flat line, a = 0. The angle α exists only when a ≠ 0, so there is none here.' }));
      if (a !== null) {
        if (a < 0) tickTask('down');
        if (a === 0) tickTask('flat');
        if (Math.abs(a) >= 2) tickTask('steep');
      }
    }

    function touch() { tickTask('drag'); }
    var dragP = S.drag(svg, handleP, {
      start: touch,
      move: function (pt) { if (moveTo('p', fromPointer(pt))) draw(); },
      key: function (dx, dy) { if (moveTo('p', { x: state.p.x + dx, y: state.p.y - dy })) { touch(); draw(); } }
    });
    var dragQ = S.drag(svg, handleQ, {
      start: touch,
      move: function (pt) { if (moveTo('q', fromPointer(pt))) draw(); },
      key: function (dx, dy) { if (moveTo('q', { x: state.q.x + dx, y: state.q.y - dy })) { touch(); draw(); } }
    });

    host.appendChild(svg);
    host.appendChild(out);
    host.appendChild(h('div.wk-controls', null, [h('button.wk-btn', {
      type: 'button', 'data-role': 'reset', onclick: function () { state.p = { x: -3, y: -1 }; state.q = { x: 1, y: 2 }; draw(); }
    }, bi({ vi: 'Làm lại', en: 'Reset' }))]));
    host.appendChild(msg);
    draw();
    return { destroy: function () { dragP(); dragQ(); } };
  }
  slopeLab.model = model;

  /* ================= widget 2: hai đường thẳng chồng nhau ================= */
  function lineCompare(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var u = 30, box = CMP;
    var W = u * (box.xmax - box.xmin), H = u * (box.ymax - box.ymin);
    var v = view(box, Math.round((400 - W) / 2), 16, u);
    var svg = S.create(400, v.Y0 + H + 34, { alt: { vi: 'Hai đường thẳng chồng nhau trên lưới ô vuông', en: 'Two lines drawn on the same grid' } });
    var state = { a1: 2, b1: 1, a2: -2, b2: 1 };
    var out = h('div.wk-readout', { 'aria-live': 'polite', 'data-role': 'out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function draw() {
      var s = svgGrid(v, { xLabels: [-4, -2, 2, 4], yLabels: [-2, 2], size: 18, originLast: true });
      var l1 = { a: toFrac(state.a1), b: toFrac(state.b1) }, l2 = { a: toFrac(state.a2), b: toFrac(state.b2) };
      var kind = model.positionOf(l1, l2);
      s += model.svgLine(v, l1.a, l1.b, BLUE, { width: 4 });
      s += model.svgLine(v, l2.a, l2.b, ORANGE, { width: 4, dash: kind === 'same' ? '10 8' : null });
      s += model.svgAngle(v, l1.a, l1.b, { r: 26, size: 18, text: 'α' });
      s += model.svgAngle(v, l2.a, l2.b, { r: 44, size: 18, text: 'β', color: ORANGE });
      if (kind === 'cut') {
        var r = model.intersection(l1, l2);
        if (r && value(r.x) >= box.xmin && value(r.x) <= box.xmax && value(r.y) >= box.ymin && value(r.y) <= box.ymax && r.x.d === 1 && r.y.d === 1) {
          s += model.svgDot(v, { x: value(r.x), y: value(r.y) }, RED, { r: 8 });
        }
      }
      svg.innerHTML = s + svgOrigin(v, 18);
      KL.ui.clear(out);
      [eqStr(l1), eqStr(l2)].forEach(function (e, i) { out.appendChild(bi({ vi: e, en: e }, 'span', 'wk-value')); });
      out.appendChild(bi(angleStr('α', l1.a), 'span', 'wk-value'));
      out.appendChild(bi(angleStr('β', l2.a), 'span', 'wk-value'));
      KL.ui.clear(msg);
      var r2 = kind === 'cut' ? model.intersection(l1, l2) : null;
      msg.appendChild(bi(kind === 'parallel'
        ? { vi: 'Hai hệ số góc bằng nhau (' + fracStr(l1.a) + '), hai tung độ gốc khác nhau: hai đường song song, không cắt nhau.',
            en: 'The two slopes are equal (' + fracStr(l1.a) + ') but the y-intercepts differ: the lines are parallel and never meet.' }
        : kind === 'same'
          ? { vi: 'Cả hệ số góc và tung độ gốc đều bằng nhau: hai đường trùng nhau, mọi điểm của đường này đều thuộc đường kia.',
              en: 'Both the slope and the y-intercept match: the two lines are the same line, every point is shared.' }
          : { vi: 'Hai hệ số góc khác nhau (' + fracStr(l1.a) + ' và ' + fracStr(l2.a) + ') nên hai đường cắt nhau' +
              (r2 ? ' tại (' + fracStr(r2.x) + '; ' + fracStr(r2.y) + ').' : ' tại một điểm ngoài khung hình.'),
              en: 'The slopes differ (' + fracStr(l1.a) + ' and ' + fracStr(l2.a) + '), so the lines cross' +
              (r2 ? ' at (' + fracStr(r2.x) + ', ' + fracStr(r2.y) + ').' : ' at a point outside the picture.') }));
      if (ctx && ctx.done) ctx.done('compare');
    }

    function slider(key, label, min, max, step) {
      return h('label.wk-group', null, [bi(label, 'span', 'wk-label'),
        h('input.wk-range', { type: 'range', min: min, max: max, step: step, value: state[key], 'data-role': 's-' + key,
          oninput: function (e) { state[key] = Number(e.target.value); draw(); } })]);
    }
    host.appendChild(svg);
    host.appendChild(h('div.wk-controls', null, [
      slider('a1', { vi: 'a của đường xanh', en: 'Slope of the blue line' }, -3, 3, 0.5),
      slider('b1', { vi: 'b của đường xanh', en: 'Intercept of the blue line' }, -3, 3, 1),
      slider('a2', { vi: 'a của đường cam', en: 'Slope of the orange line' }, -3, 3, 0.5),
      slider('b2', { vi: 'b của đường cam', en: 'Intercept of the orange line' }, -3, 3, 1)
    ]));
    host.appendChild(out);
    host.appendChild(msg);
    draw();
  }
  lineCompare.model = model;

  KL.registerWidget('m8-slope/slope-lab', slopeLab);
  KL.registerWidget('m8-slope/line-compare', lineCompare);
  KL.widgets['m8-slope/line-compare'].model = model;
})(typeof window !== 'undefined' ? window : globalThis);

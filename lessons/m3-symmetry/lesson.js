/* [Qoder-dot9] m3-symmetry — Hình đối xứng và khối (Toán 3). Hình trước, chữ sau (SPEC §21).
 * Bài tự soạn theo chuẩn chung chương trình lớp 3: máy KHÔNG có SGK Toán 3.
 * Số đường đối xứng KHÔNG chép tay: toạ độ hình tính bằng số, đường đối xứng tìm bằng phép gương.
 * Không dùng chữ "trục tung", "toạ độ": chỉ nói gấp giấy và kẻ đường.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, AR = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', BLUE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function num(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 30) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }

  /* ---------- toạ độ thật (khớp bài kiểm tra; khung 0..100) ---------- */
  function triEqu(cx, cy, R) {
    return [90, 210, 330].map(function (d) {
      var a = d * Math.PI / 180;
      return [cx + R * Math.cos(a), cy - R * Math.sin(a)];
    });
  }
  function verts(shape) {
    if (shape === 'square') return [[10, 10], [90, 10], [90, 90], [10, 90]];
    if (shape === 'rectangle') return [[0, 20], [100, 20], [100, 80], [0, 80]];
    if (shape === 'tri-equ') return triEqu(50, 56, 46);
    if (shape === 'tri-iso') return [[50, 8], [12, 92], [88, 92]];
    if (shape === 'parallelogram') return [[2, 80], [68, 80], [98, 24], [32, 24]];
    throw new Error('chưa vẽ hình này: ' + shape);
  }
  function centroid(V) {
    var x = 0, y = 0;
    V.forEach(function (p) { x += p[0]; y += p[1]; });
    return [x / V.length, y / V.length];
  }
  function reflect(p, c, ang) {
    var a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
    var t = (p[0] - c[0]) * ux + (p[1] - c[1]) * uy;
    return [2 * (c[0] + t * ux) - p[0], 2 * (c[1] + t * uy) - p[1]];
  }
  function foldsOn(V, ang) {
    var c = centroid(V);
    return V.every(function (p) {
      var r = reflect(p, c, ang);
      return V.some(function (w) { return Math.abs(w[0] - r[0]) < 0.5 && Math.abs(w[1] - r[1]) < 0.5; });
    });
  }
  /** Đường đối xứng phải qua tâm và qua một đỉnh hoặc giữa một cạnh. */
  function axisAngles(V) {
    var c = centroid(V), cand = [], out = [];
    for (var i = 0; i < V.length; i++) {
      cand.push([V[i], [(V[i][0] + V[(i + 1) % V.length][0]) / 2, (V[i][1] + V[(i + 1) % V.length][1]) / 2]]);
    }
    cand.forEach(function (pair) {
      pair.forEach(function (p) {
        var a = ((Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI) % 180 + 180) % 180;
        if (out.some(function (o) { return Math.abs(o - a) < 0.5; })) return;
        if (foldsOn(V, a)) out.push(a);
      });
    });
    return out.sort(function (x, y) { return x - y; });
  }
  function seg(V, ang, pad) {
    var c = centroid(V), a = ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), t = 1e9, i;
    var lo = [1e9, 1e9], hi = [-1e9, -1e9];
    for (i = 0; i < V.length; i++) { lo[0] = Math.min(lo[0], V[i][0]); hi[0] = Math.max(hi[0], V[i][0]); lo[1] = Math.min(lo[1], V[i][1]); hi[1] = Math.max(hi[1], V[i][1]); }
    [[dx, c[0], lo[0] - pad, hi[0] + pad], [dy, c[1], lo[1] - pad, hi[1] + pad]].forEach(function (row) {
      if (Math.abs(row[0]) < 1e-9) return;
      t = Math.min(t, (row[3] - row[1]) / Math.abs(row[0]), (row[1] - row[2]) / Math.abs(row[0]));
    });
    return { x1: c[0] - t * dx, y1: c[1] - t * dy, x2: c[0] + t * dx, y2: c[1] + t * dy };
  }

  /* ---------- vẽ một thẻ hình: đa giác + các đường kẻ + số đếm ---------- */
  function P(pts) { return pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function map(V, ox, oy, k) { return V.map(function (p) { return [ox + p[0] * k, oy + p[1] * k]; }); }
  /** cls="ax" là đường đối xứng thật; cls="no" là đường dễ nhầm nhưng gấp không khít. */
  function lines(V, ox, oy, k, angles, cls, color, numbered) {
    var s = '';
    angles.forEach(function (a, i) {
      var g = seg(V, a, 11), A = map([[g.x1, g.y1], [g.x2, g.y2]], ox, oy, k);
      s += '<line class="' + cls + '" x1="' + A[0][0].toFixed(1) + '" y1="' + A[0][1].toFixed(1) + '" x2="' + A[1][0].toFixed(1) + '" y2="' + A[1][1].toFixed(1) +
        '" stroke="' + color + '" stroke-width="4" stroke-dasharray="11 8"/>';
      if (numbered) s += num(A[1][0].toFixed(1), (A[1][1] - 14).toFixed(1), String(i + 1), color, 26);
    });
    return s;
  }
  function shapeCard(shape, opts) {
    opts = opts || {};
    var V = verts(shape), k = opts.k || 1.5, ox = opts.ox == null ? 34 : opts.ox, oy = opts.oy == null ? 30 : opts.oy;
    var A = map(V, ox, oy, k);
    var s = '<polygon points="' + P(A) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5" stroke-linejoin="round"/>';
    var good = axisAngles(V);
    s += lines(V, ox, oy, k, good, 'ax', GREEN);
    (opts.wrong || []).forEach(function (a) { s += lines(V, ox, oy, k, [a], 'no', RED); });
    var n = good.length;
    s += num(320, 118, String(n), n ? DPURPLE : RED, 66);
    s += T(320, 158, 'đường', 'lines', { size: 24, weight: 800, fill: MUTED });
    return pic(s);
  }
  /** góc (độ) của đường đi từ tâm hình tới đỉnh thứ i: dùng để vẽ đúng đường chéo / đường qua đỉnh đáy */
  function toVertex(shape, i) { var V = verts(shape), c = centroid(V); return ((Math.atan2(V[i][1] - c[1], V[i][0] - c[0]) * 180 / Math.PI) % 180 + 180) % 180; }
  var picSquare = shapeCard('square', {});
  /* đường đỏ của hình chữ nhật là HAI ĐƯỜNG CHÉO thật (qua 4 góc), không phải đường 45° */
  var picRect = shapeCard('rectangle', { k: 1.42, ox: 26, wrong: [toVertex('rectangle', 0), toVertex('rectangle', 1)] });
  var picTriEqu = shapeCard('tri-equ', { k: 1.5, oy: 22 });
  /* tam giác cân: hai đường đỏ đi qua hai đỉnh đáy (gấp thử, không khít) */
  var picTriIso = shapeCard('tri-iso', { k: 1.45, ox: 38, wrong: [toVertex('tri-iso', 1), toVertex('tri-iso', 2)] });
  var picPara = shapeCard('parallelogram', { k: 1.5, ox: 30, wrong: [0, 45, 90, 135] });

  /* vuông to và vuông nhỏ: cùng 4 đường (chống ngộ nhận "hình to nhiều đường hơn") */
  var picSizes = (function () {
    var big = verts('square'), small = verts('square');
    var s = '<polygon points="' + P(map(big, 30, 20, 1.7)) + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="5" stroke-linejoin="round"/>' +
      lines(big, 30, 20, 1.7, axisAngles(big), 'ax', GREEN) + num(120, 205, '4', GREEN, 34) +
      '<polygon points="' + P(map(small, 250, 62, 0.85)) + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="5" stroke-linejoin="round"/>' +
      lines(small, 250, 62, 0.85, axisAngles(small), 'ax', GREEN) + num(292, 205, '4', GREEN, 34);
    return pic(s);
  })();

  /* ba hình cỡ khác nhau, mỗi hình vẽ kèm đường đối xứng thật của nó */
  var picThree = (function () {
    var s = '';
    [['rectangle', 18, 76, 1.2], ['tri-equ', 172, 58, 1.0], ['square', 296, 82, 0.8]].forEach(function (row) {
      var V = verts(row[0]);
      s += '<polygon points="' + P(map(V, row[1], row[2], row[3])) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5" stroke-linejoin="round"/>' +
        lines(V, row[1], row[2], row[3], axisAngles(V), 'ax', GREEN);
    });
    return pic(s);
  })();

  /* ---------- chữ cái và số 8 vẽ bằng nét gương nhau ---------- */
  function letterParts(ch) {
    if (ch === 'A') return [{ k: 'seg', x1: 18, y1: 88, x2: 50, y2: 14 }, { k: 'seg', x1: 50, y1: 14, x2: 82, y2: 88 }, { k: 'seg', x1: 31, y1: 62, x2: 69, y2: 62 }];
    if (ch === 'V') return [{ k: 'seg', x1: 20, y1: 18, x2: 50, y2: 84 }, { k: 'seg', x1: 50, y1: 84, x2: 80, y2: 18 }];
    if (ch === 'M') return [{ k: 'seg', x1: 20, y1: 86, x2: 20, y2: 16 }, { k: 'seg', x1: 80, y1: 16, x2: 80, y2: 86 },
      { k: 'seg', x1: 20, y1: 16, x2: 50, y2: 60 }, { k: 'seg', x1: 50, y1: 60, x2: 80, y2: 16 }];
    if (ch === 'S') return [{ k: 'seg', x1: 18, y1: 16, x2: 82, y2: 16 }, { k: 'seg', x1: 18, y1: 16, x2: 18, y2: 50 },
      { k: 'seg', x1: 18, y1: 50, x2: 82, y2: 50 }, { k: 'seg', x1: 82, y1: 50, x2: 82, y2: 84 }, { k: 'seg', x1: 18, y1: 84, x2: 82, y2: 84 }];
    if (ch === '8') return [{ k: 'circle', cx: 50, cy: 28, r: 22 }, { k: 'circle', cx: 50, cy: 72, r: 22 }];
    throw new Error('chưa vẽ chữ này: ' + ch);
  }
  function mirrorPart(p, ang) {
    var c = [50, 50];
    if (p.k === 'circle') { var m = reflect([p.cx, p.cy], c, ang); return { k: 'circle', cx: m[0], cy: m[1], r: p.r }; }
    var a = reflect([p.x1, p.y1], c, ang), b = reflect([p.x2, p.y2], c, ang);
    return { k: 'seg', x1: a[0], y1: a[1], x2: b[0], y2: b[1] };
  }
  function samePart(u, v) {
    if (u.k !== v.k) return false;
    if (u.k === 'circle') return Math.abs(u.cx - v.cx) < 0.4 && Math.abs(u.cy - v.cy) < 0.4 && Math.abs(u.r - v.r) < 0.4;
    var d1 = Math.abs(u.x1 - v.x1) + Math.abs(u.y1 - v.y1) + Math.abs(u.x2 - v.x2) + Math.abs(u.y2 - v.y2);
    var d2 = Math.abs(u.x1 - v.x2) + Math.abs(u.y1 - v.y2) + Math.abs(u.x2 - v.x1) + Math.abs(u.y2 - v.y1);
    return Math.min(d1, d2) < 0.8;
  }
  function letterAxes(ch) {
    var L = letterParts(ch), out = [];
    [0, 45, 90, 135].forEach(function (a) {
      if (L.every(function (p) { var m = mirrorPart(p, a); return L.some(function (t) { return samePart(m, t); }); })) out.push(a);
    });
    return out;
  }
  function drawLetters(ox, oy, k, list) {
    var s = '';
    list.forEach(function (ch, i) {
      var cx = ox + i * 96 * k;
      letterParts(ch).forEach(function (p) {
        if (p.k === 'circle') s += '<circle cx="' + (cx + (p.cx - 50) * k).toFixed(1) + '" cy="' + (oy + (p.cy - 50) * k).toFixed(1) + '" r="' + (p.r * k).toFixed(1) + '" fill="none" stroke="' + INK + '" stroke-width="7"/>';
        else s += '<line x1="' + (cx + (p.x1 - 50) * k).toFixed(1) + '" y1="' + (oy + (p.y1 - 50) * k).toFixed(1) + '" x2="' + (cx + (p.x2 - 50) * k).toFixed(1) + '" y2="' + (oy + (p.y2 - 50) * k).toFixed(1) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
      });
      letterAxes(ch).forEach(function (a) {
        var g = seg([[cx - 46 * k, oy - 46 * k], [cx + 46 * k, oy - 46 * k], [cx + 46 * k, oy + 46 * k], [cx - 46 * k, oy + 46 * k]], a, 0);
        s += '<line class="ax" x1="' + g.x1.toFixed(1) + '" y1="' + g.y1.toFixed(1) + '" x2="' + g.x2.toFixed(1) + '" y2="' + g.y2.toFixed(1) + '" stroke="' + GREEN + '" stroke-width="3.5" stroke-dasharray="10 8"/>';
      });
      s += num(cx, oy + 66 * k, String(letterAxes(ch).length), DPURPLE, 28);
    });
    return s;
  }
  var picLetters = pic(drawLetters(100, 96, 1, ['A', 'V', 'M']));
  var picEight = pic(drawLetters(150, 100, 1.2, ['8']) + T(320, 100, 'số 8', 'the digit 8', { size: 24, weight: 800, fill: MUTED }));

  /* ---------- lưới ô vuông: tìm nửa còn lại ---------- */
  var GC = 6, GR = 4, CELL = 34;
  function gridPic(given, answer, axis, ox, oy, solidAnswer) {
    var s = '', r, c;
    for (r = 0; r < GR; r++) for (c = 0; c < GC; c++) {
      var idx = r * GC + c, x = ox + c * CELL, y = oy + r * CELL;
      var hit = answer && answer.indexOf(idx) >= 0;
      var fill = given.indexOf(idx) >= 0 ? '#c4b5fd' : (hit ? '#fde68a' : '#ffffff');
      var dash = hit && !solidAnswer ? ' stroke-dasharray="7 5"' : '';
      s += '<rect x="' + x + '" y="' + y + '" width="' + CELL + '" height="' + CELL + '" fill="' + fill + '" stroke="' + (given.indexOf(idx) >= 0 ? DPURPLE : (hit ? ORANGE : '#94a3b8')) + '" stroke-width="2.5"' + dash + '/>';
    }
    s += axis === 'v'
      ? '<line x1="' + (ox + 3 * CELL) + '" y1="' + (oy - 12) + '" x2="' + (ox + 3 * CELL) + '" y2="' + (oy + GR * CELL + 12) + '" stroke="' + DPURPLE + '" stroke-width="6" stroke-dasharray="13 9"/>'
      : '<line x1="' + (ox - 12) + '" y1="' + (oy + 2 * CELL) + '" x2="' + (ox + GC * CELL + 12) + '" y2="' + (oy + 2 * CELL) + '" stroke="' + DPURPLE + '" stroke-width="6" stroke-dasharray="13 9"/>';
    return s;
  }
  function mir(idx, axis) { var r = Math.floor(idx / GC), c = idx % GC; return axis === 'v' ? r * GC + (GC - 1 - c) : (GR - 1 - r) * GC + c; }
  var HALF = [2, 8, 13, 20];
  var HALF_ANS = HALF.map(function (i) { return mir(i, 'v'); });
  var picMirrorHalf = pic(gridPic(HALF, HALF_ANS, 'v', 40, 44) +
    AR(268, 70, 300, 70, MUTED) + num(334, 96, String(HALF.length), DPURPLE, 40) + T(334, 140, 'ô đã tô', 'filled cells', { size: 24, weight: 800, fill: MUTED }));
  var picMirrorFull = pic(gridPic(HALF, HALF_ANS, 'v', 40, 44, true) +
    [[1, '2'], [2, '1'], [3, '1'], [4, '2']].map(function (row) {
      return num(40 + row[0] * CELL + CELL / 2, 32, row[1], row[1] === '1' ? GREEN : ORANGE, 28);
    }).join('') +
    T(318, 100, 'cách đều', 'same gap', { size: 26, weight: 800, fill: INK }));

  /* ---------- khối vẽ nghiêng: mặt bên là hình bình hành thật ---------- */
  function solid(kind, cx, cy, s) {
    var ox = s * 0.32, oy = s * 0.32, w = s, h = s, x = cx - s / 2, y = cy - s / 2, out = '';
    function Pt(px, py) { return [px.toFixed(1), py.toFixed(1)]; }
    function S(pts, fill, cls) { return '<polygon ' + (cls ? 'class="' + cls + '" ' : '') + 'points="' + pts.join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'; }
    if (kind === 'sphere') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s / 2).toFixed(1) + '" fill="#dbeafe" stroke="' + INK + '" stroke-width="4"/>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (s / 2 - 3).toFixed(1) + '" ry="' + (s * 0.16).toFixed(1) + '" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    }
    if (kind === 'cylinder') {
      var r = s * 0.33, hh = s * 0.84, top = cy - hh / 2, bot = cy + hh / 2;
      return '<path d="M' + Pt(cx - r, top) + ' L' + Pt(cx - r, bot) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>' +
        '<path d="M' + Pt(cx + r, top) + ' L' + Pt(cx + r, bot) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>' +
        '<path d="M' + Pt(cx - r, bot) + ' A' + r.toFixed(1) + ',' + (r * 0.33).toFixed(1) + ' 0 0 0 ' + Pt(cx + r, bot) + '" fill="#fed7aa" stroke="' + INK + '" stroke-width="4"/>' +
        '<ellipse cx="' + cx + '" cy="' + top.toFixed(1) + '" rx="' + r.toFixed(1) + '" ry="' + (r * 0.33).toFixed(1) + '" fill="#ffedd5" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M' + Pt(cx - r, bot) + ' A' + r.toFixed(1) + ',' + (r * 0.33).toFixed(1) + ' 0 0 1 ' + Pt(cx + r, bot) + '" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    }
    if (kind === 'cuboid') { w = s * 1.2; h = s * 0.8; x = cx - w / 2; y = cy - h / 2; }
    var x2 = x + w, y2 = y + h;
    out += S([Pt(x, y), Pt(x2, y), Pt(x2 + ox, y - oy), Pt(x + ox, y - oy)], '#ddd6fe', 'face');
    out += S([Pt(x2, y), Pt(x2 + ox, y - oy), Pt(x2 + ox, y2 - oy), Pt(x2, y2)], '#c7d2fe', 'face');
    out += S([Pt(x, y), Pt(x2, y), Pt(x2, y2), Pt(x, y2)], '#ede9fe', 'face');
    out += '<path d="M' + Pt(x, y2) + ' L' + Pt(x + ox, y2 - oy) + ' L' + Pt(x2 + ox, y2 - oy) + ' M' + Pt(x + ox, y2 - oy) + ' L' + Pt(x + ox, y - oy) +
      '" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    return out;
  }
  function solidCard(kind, label, sub) {
    return pic(solid(kind, 118, 100, 108) + T(118, 184, label[0], label[1], { size: 24, weight: 800, fill: INK }) +
      T(300, 92, sub[0], sub[1], { size: 26, weight: 800, fill: sub[2] }));
  }
  var picCube = solidCard('cube', ['xúc xắc', 'dice'], ['6 mặt vuông', '6 square faces', DPURPLE]);
  var picCuboid = solidCard('cuboid', ['hộp sữa', 'milk carton'], ['6 mặt', '6 faces', DPURPLE]);
  var picCylinder = solidCard('cylinder', ['lon nước', 'drink can'], ['lăn được', 'can roll', GREEN]);
  var picSphere = solidCard('sphere', ['quả bóng', 'ball'], ['lăn khắp', 'rolls anywhere', GREEN]);

  /* ---------- hình mở đầu: gấp hình chữ nhật theo đường chéo ---------- */
  var figFoldFail = (function () {
    var R = [[0, 0], [100, 0], [100, 60], [0, 60]], k = 1.5, ox = 26, oy = 46;
    var diag = Math.atan2(60, 100) * 180 / Math.PI;
    var b = reflect([100, 0], [0, 0], diag);
    var s = '<polygon points="' + P(map(R, ox, oy, k)) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5" stroke-linejoin="round"/>';
    s += '<line class="no" x1="' + (ox + 0 * k) + '" y1="' + (oy + 0 * k) + '" x2="' + (ox + 100 * k) + '" y2="' + (oy + 60 * k) + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="11 8"/>';
    s += '<polygon points="' + P(map([[0, 0], [b[0], b[1]], [100, 60]], ox, oy, k)) + '" fill="#fecaca" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>';
    s += AR(192, 104, 222, 104, MUTED);
    s += T(312, 78, 'gấp theo chéo', 'fold the diagonal', { size: 24, weight: 800, fill: INK });
    s += T(312, 140, 'hai nửa lệch', 'they stick out', { size: 24, weight: 800, fill: RED });
    return pic(s);
  })();

  /* ---------- sơ đồ tổng kết: một hình chứa cả bài ---------- */
  function cell(x, y, inner, title, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="306" height="204" rx="18" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>' +
      '<g transform="translate(' + (x + 28) + ' ' + y + ')">' + inner + '</g>' +
      T(x + 153, y + 160, title[0], title[1], { size: 30, weight: 800, fill: stroke });
  }
  function miniShape(shape, ox, oy, k) {
    var V = verts(shape);
    return '<polygon points="' + P(map(V, ox, oy, k)) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="4" stroke-linejoin="round"/>' +
      lines(V, ox, oy, k, axisAngles(V), 'ax', GREEN);
  }
  var figMap = (function () {
    var s = '<svg viewBox="0 0 660 552" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="552" fill="#f8fafc"/>';
    s += cell(16, 16, miniShape('square', 46, 16, 1.15) + num(200, 78, '4', DPURPLE, 46), ['vuông: 4 đường', 'square: 4 lines'], DPURPLE);
    s += cell(338, 16, miniShape('rectangle', 52, 28, 1.2) + num(222, 84, '2', DPURPLE, 46), ['chữ nhật: 2 đường', 'rectangle: 2 lines'], BLUE);
    s += cell(16, 332, miniShape('tri-equ', 60, 20, 1.05) + num(216, 60, '3', DPURPLE, 46) + num(214, 112, '0', RED, 34) +
      '<polygon points="' + P(map(verts('parallelogram'), 146, 64, 0.45)) + '" fill="#fee2e2" stroke="' + RED + '" stroke-width="3.5"/>', ['3 đường và 0 đường', '3 lines and 0 lines'], GREEN);
    s += cell(338, 332, solid('cylinder', 70, 102, 68) + solid('sphere', 176, 102, 68) + T(125, 34, 'lăn được', 'rolls', { size: 30, weight: 800, fill: GREEN }), ['trụ và cầu: lăn', 'cylinder and sphere roll'], ORANGE);
    s += '<rect x="150" y="234" width="360" height="84" rx="42" fill="' + PURPLE + '"/>' +
      T(330, 266, 'Đường đối xứng', 'Line of symmetry', { size: 30, weight: 800, fill: '#ffffff' });
    return s + '</svg>';
  })();

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, type, kind, prompt, rest) {
    var o = { id: id, type: type, kind: kind, prompt: prompt };
    Object.keys(rest).forEach(function (k) { o[k] = rest[k]; });
    return o;
  }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 7, CC BY 4.0; words and pictures our own) ---------- */
  function heart(cx, cy, k) {   // a heart symmetric about x = cx, top dip at cy - 30k, tip at cy + 50k
    function P(dx, dy) { return (cx + dx * k).toFixed(1) + ',' + (cy + dy * k).toFixed(1); }
    return 'M' + P(0, -30) + ' C' + P(-20, -62) + ' ' + P(-74, -48) + ' ' + P(-64, -6) + ' C' + P(-56, 22) + ' ' + P(-20, 34) + ' ' + P(0, 50) +
      ' C' + P(20, 34) + ' ' + P(56, 22) + ' ' + P(64, -6) + ' C' + P(74, -48) + ' ' + P(20, -62) + ' ' + P(0, -30) + ' Z';
  }
  function halfHeart(cx, cy, k) {   // the right half only, closed along x = cx
    function P(dx, dy) { return (cx + dx * k).toFixed(1) + ',' + (cy + dy * k).toFixed(1); }
    return 'M' + P(0, -30) + ' C' + P(20, -62) + ' ' + P(74, -48) + ' ' + P(64, -6) + ' C' + P(56, 22) + ' ' + P(20, 34) + ' ' + P(0, 50) + ' Z';
  }
  /* why, after the opening text: a paper heart folded on its dashed line, the halves land shut */
  var picPaperFold = pic(
    '<path d="' + heart(98, 96, 1.1) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="3"/>' +
    '<line x1="98" y1="40" x2="98" y2="164" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="8 6"/>' +
    '<path d="M64,40 Q98,14 132,40" fill="none" stroke="' + ORANGE + '" stroke-width="3"/><path d="M122,32 L132,40 L120,44" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    AR(184, 104, 216, 104, MUTED, 4) +
    '<path d="' + halfHeart(262, 96, 1.1) + '" fill="#c7d2fe" stroke="' + DPURPLE + '" stroke-width="3"/>' +
    '<line x1="262" y1="54" x2="262" y2="160" stroke="' + GREEN + '" stroke-width="3"/>' +
    T(300, 190, 'Gấp khít', 'Folds shut', { size: 22, weight: 800, fill: GREEN }), 220);
  /* why check after "Find the missing half": a dot 2 cells left of the line, its twin moved from 2 to 3 cells right */
  var picDotMoved = (function () {
    var s = '', r, c, X = function (col) { return 98 + col * 34 + 17; }, Y = function (row) { return 42 + row * 34 + 17; };
    for (r = 0; r < 4; r++) for (c = 0; c < 6; c++) s += '<rect x="' + (98 + c * 34) + '" y="' + (42 + r * 34) + '" width="34" height="34" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<line x1="200" y1="30" x2="200" y2="190" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="8 6"/>';
    s += '<circle class="dot" data-from-line="-2" cx="' + X(1) + '" cy="' + Y(1) + '" r="11" fill="' + PURPLE + '"/>';
    s += '<circle cx="' + X(4) + '" cy="' + Y(1) + '" r="11" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<circle class="dot" data-from-line="3" cx="' + X(5) + '" cy="' + Y(1) + '" r="11" fill="' + PURPLE + '"/>';
    s += AR(X(4) + 6, Y(1) + 26, X(5) - 4, Y(1) + 26, ORANGE, 3);
    return pic(s + T(200, 212, 'dời 1 ô', 'move 1', { size: 22, weight: 800, fill: ORANGE }), 240);
  })();
  /* apply: a butterfly, big front wings and small back wings; two same-colour dashed lines, no answer shown */
  var picButterfly = pic(
    '<ellipse cx="150" cy="80" rx="58" ry="44" fill="#fdba74" stroke="#9a3412" stroke-width="3" transform="rotate(-20 150 80)"/>' +
    '<ellipse cx="250" cy="80" rx="58" ry="44" fill="#fdba74" stroke="#9a3412" stroke-width="3" transform="rotate(20 250 80)"/>' +
    '<ellipse cx="166" cy="146" rx="34" ry="28" fill="#fde68a" stroke="#9a3412" stroke-width="3" transform="rotate(25 166 146)"/>' +
    '<ellipse cx="234" cy="146" rx="34" ry="28" fill="#fde68a" stroke="#9a3412" stroke-width="3" transform="rotate(-25 234 146)"/>' +
    '<circle cx="140" cy="78" r="12" fill="#1e293b"/><circle cx="260" cy="78" r="12" fill="#1e293b"/>' +
    '<ellipse cx="200" cy="112" rx="9" ry="62" fill="#44403c"/>' +
    '<path d="M196,52 Q184,24 170,20 M204,52 Q216,24 230,20" fill="none" stroke="#44403c" stroke-width="3"/>' +
    '<line x1="200" y1="10" x2="200" y2="206" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 6"/>' +
    '<line x1="70" y1="118" x2="330" y2="118" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 6"/>', 216);

  KL.registerLesson({
    id: 'm3-symmetry',
    version: 6,
    owner: 'Qoder-dot9',
    minutes: 20,
    summary: q('Gấp giấy mà hai nửa đè khít thì đường kẻ đó là đường đối xứng. Hình vuông có 4 đường, hình bình hành không có đường nào.', 'If folded paper lands shut, that crease is a line of symmetry. A square has 4, a plain parallelogram has none.'),

    terms: [
      { vi: 'đường đối xứng', en: 'line of symmetry', note: q('đường gấp để hai nửa đè khít', 'the fold line where both halves match') },
      { vi: 'gấp khít', en: 'fold shut', note: q('hai nửa nằm đúng lên nhau', 'the halves sit exactly on each other') },
      { vi: 'nửa còn lại', en: 'the other half', note: q('phần ta phải tô thêm cho đối xứng', 'the part you add to make it symmetrical') },
      { vi: 'khối lập phương', en: 'cube', note: q('6 mặt đều là hình vuông, 12 cạnh, 8 đỉnh', 'six square faces, 12 edges, 8 corners') },
      { vi: 'khối hộp chữ nhật', en: 'cuboid', note: q('6 mặt là hình chữ nhật, 12 cạnh, 8 đỉnh', 'six rectangle faces, 12 edges, 8 corners') },
      { vi: 'khối trụ', en: 'cylinder', note: q('hai mặt phẳng tròn, một mặt cong', 'two flat round ends and one curved side') },
      { vi: 'khối cầu', en: 'sphere', note: q('chỉ có mặt cong, lăn mọi hướng', 'only a curved surface, rolls any way') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-16',
        title: { vi: 'Khối hình và hình đối xứng (mở rộng): video 1', en: 'Solids and symmetry (extension): video 1 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=gxBA8D9bahM' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Khối hình và hình đối xứng (mở rộng): video 2', en: 'Solids and symmetry (extension): video 2 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=cqkdxX11Hv4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khối hình và hình đối xứng (mở rộng): video 3', en: 'Solids and symmetry (extension): video 3 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=7gzRxhvXRAw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm đường đối xứng bằng cách gấp giấy', 'Finding lines of symmetry by folding paper'), url: search('lines of symmetry folding paper for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khối lập phương, khối trụ, khối cầu', 'Cubes, cuboids, cylinders and spheres'), url: search('3d shapes for kids cube cuboid cylinder sphere') }
    ],

    steps: {
      hook: {
        scenario: q('Giờ toán, Mai gấp tờ giấy hình chữ nhật theo đường chéo. Mai bảo hai tam giác bằng nhau nên gấp thế nào cũng khít.', 'In class Mai folds a rectangular sheet along its diagonal. She says the two triangles are equal, so the fold must be shut.'),
        figure: { svg: figFoldFail, alt: q('Tờ giấy hình chữ nhật kẻ đường chéo đỏ. Gấp theo đó, một góc tam giác thò ra ngoài mép giấy.', 'A rectangular sheet with a red diagonal. Folded on it, one triangle corner pokes past the edge.'), caption: q('Hai nửa bằng nhau, mà lại không khít.', 'Two equal halves that do not land shut.') },
        prompt: q('Hai nửa giấy của Mai có đè khít nhau không?', 'Do Mai’s two halves land exactly on each other?'),
        options: [
          { text: q('Không, có phần thò ra ngoài', 'No, part of it sticks out') },
          { text: q('Có, vì hai tam giác bằng nhau', 'Yes, the triangles are equal') },
          { text: q('Có, vì giấy mềm nên luôn khít', 'Yes, paper is soft so it always fits') }
        ],
        answer: 0,
        reveal: q('Không khít. Hai tam giác **bằng nhau** thật, nhưng khi gấp thì một góc **thò ra ngoài**. Đường đối xứng phải là đường gấp **khít**.', 'Not shut. The triangles are **equal**, but when folded a corner **sticks out**. A line of symmetry must fold **shut**.')
      },

      explore: {
        intro: q('Ba bàn chơi: gấp giấy đếm đường, tô nửa còn lại, rồi xem khối nào lăn được.', 'Three benches: fold and count, fill the other half, then see which blocks roll.'),
        widget: 'm3-symmetry/fold-and-build',
        tasks: [
          { id: 'fold4', auto: true, text: q('Bàn “Gấp giấy”: chọn hình vuông, bấm thử cả 4 đường.', 'At the Fold bench pick the square and try all 4 lines.') },
          { id: 'fold0', auto: true, text: q('Chọn hình bình hành, thử hết các đường. Có đường nào khít không?', 'Pick the parallelogram and try every line. Does any fold shut?') },
          { id: 'mirror', auto: true, text: q('Bàn “Tô nửa kia”: tô xong 2 hình rồi bấm Kiểm tra.', 'At the Mirror bench fill 2 pictures, then press Check.') },
          { id: 'roll', auto: true, text: q('Bàn “Lăn và xếp”: chọn khối lăn được, kiểm tra hai lần.', 'At the Roll bench choose the rolling blocks, check twice.') },
          { id: 'stack', auto: true, text: q('Đổi sang câu “xếp chồng vững”, chọn đúng nhóm khối.', 'Switch to “stack well” and choose the right group.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Gấp giấy theo một đường mà hai nửa **đè khít** nhau, thì đường đó là **đường đối xứng**.', 'Fold along a line and the two halves land on each other: that line is a **line of symmetry**.') },
          { type: 'figure', id: 'm3-sym-fig-paper-fold', svg: picPaperFold,
            alt: q('Hình trái tim có đường nét đứt dọc ở giữa, mũi tên chỉ sang phải là hình đã gấp đôi với hai nửa đè khít lên nhau.', 'A paper heart with a vertical dashed fold line, followed by an arrow to the folded half matching cleanly with no overhang.'),
            caption: q('Gấp đôi tờ giấy theo nếp gấp, hai nửa đè khít nhau.', 'Fold the paper along the crease and both halves match exactly.') },
          { type: 'chain', title: q('Đếm đường gấp khít', 'Count the folds that shut'), items: [
            { svg: picSquare, alt: q('Hình vuông có 4 đường kẻ xanh đi qua tâm.', 'A square with 4 green lines crossing at the middle.'), text: q('Hình vuông gấp khít được 4 đường.', 'A square folds shut along 4 lines.') },
            { svg: picRect, alt: q('Hình chữ nhật có 2 đường xanh; hai đường chéo đỏ gạch bỏ.', 'A rectangle with 2 green lines; the two red diagonals do not work.'), text: q('Hình chữ nhật chỉ có 2 đường.', 'A rectangle has only 2 lines.') },
            { svg: picTriEqu, alt: q('Tam giác đều có 3 đường xanh qua tâm.', 'An equilateral triangle with 3 green lines through the middle.'), text: q('Tam giác đều có 3 đường.', 'An equilateral triangle has 3.') }
          ] },
          { type: 'check', question: question('c-most', 'mcq', 'explain', q('Ba hình dưới đây, hình nào có nhiều đường đối xứng nhất?', 'Of the three shapes below, which has the most lines of symmetry?'), {
            figure: { svg: picThree, alt: q('Chữ nhật to vẽ 2 đường, tam giác vừa vẽ 3 đường, vuông nhỏ vẽ 4 đường.', 'A big rectangle with 2 lines, a medium triangle with 3, a small square with 4.') },
            options: [
              choice(q('Hình vuông', 'The square'), q('Đúng: vuông 4, tam giác đều 3, chữ nhật 2.', 'Right: square 4, equilateral triangle 3, rectangle 2.'), true),
              choice(q('Tam giác đều', 'The equilateral triangle'), q('Nó có 3 đường, vẫn kém hình vuông.', 'It has 3 lines, still fewer than the square.')),
              choice(q('Hình chữ nhật', 'The rectangle'), q('Chữ nhật chỉ có 2 đường thôi.', 'A rectangle has only 2 lines.'))
            ],
            explain: q('Đếm đường gấp khít, đừng nhìn hình to hay nhỏ.', 'Count the folds that shut, ignore the size.') }) },
          { type: 'chain', title: q('Còn mấy hình kia thì sao?', 'What about the other shapes?'), items: [
            { svg: picTriIso, alt: q('Tam giác cân có 1 đường xanh đứng; hai đường đỏ qua hai đỉnh đáy thì gấp không khít.', 'An isosceles triangle with 1 green upright line; two red lines through the base corners do not fold shut.'), text: q('Tam giác cân có đúng 1 đường.', 'An isosceles triangle has exactly 1 line.') },
            { svg: picPara, alt: q('Hình bình hành với 4 đường đỏ đứt, không đường nào gấp khít.', 'A parallelogram with 4 red dashed lines, none of which folds shut.'), text: q('Hình bình hành: không đường nào.', 'A plain parallelogram: none at all.') },
            { svg: picLetters, alt: q('Chữ A, chữ V, chữ M, mỗi chữ có một đường kẻ dọc.', 'Letters A, V and M, each with one vertical line.'), text: q('Chữ A, V, M: mỗi chữ 1 đường.', 'Letters A, V, M: 1 line each.') },
            { svg: picEight, alt: q('Số 8 vẽ bằng hai vòng tròn bằng nhau, có 2 đường kẻ.', 'The digit 8 drawn as two equal loops, with 2 lines.'), text: q('Số 8 viết khối có 2 đường.', 'A block-digit 8 has 2 lines.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hình to thì nhiều đường đối xứng.”** Sai. Phóng to hình vuông vẫn chỉ 4 đường; số đường tuỳ dạng hình.', '“**Bigger shapes have more lines**.” No. Enlarge a square and it still has 4. The count follows the shape.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia đôi bằng nhau là đối xứng.”** Không. Đường chéo chia hình chữ nhật thành hai tam giác bằng nhau nhưng gấp vẫn lệch.', '“**Equal halves mean symmetry**.” No. A diagonal splits a rectangle into two equal triangles, yet the fold is off.') },
          { type: 'chain', title: q('Tìm nửa còn lại', 'Find the missing half'), items: [
            { svg: picMirrorHalf, alt: q('Lưới 6 cột 4 hàng, nửa trái có 4 ô tô tím, nửa phải 4 ô viền vàng nét đứt.', 'A 6 by 4 grid, four purple cells on the left, four dashed yellow cells on the right.'), text: q('Đếm ô, rồi tô đúng số ô bên kia.', 'Count the cells, then fill the same number across.') },
            { svg: picMirrorFull, alt: q('Cùng lưới ấy nhưng cả hai nửa đều đã tô, cân nhau qua đường kẻ.', 'The same grid with both halves filled, balanced across the line.'), text: q('Cách đều đường kẻ thì hai nửa khít.', 'Same distance from the line, so halves match.') }
          ] },
          { type: 'check', question: question('m3-sym-check-whatif-dot', 'mcq', 'what-if', q('Hình đang đối xứng. Nếu dời một chấm bên phải xa đường kẻ thêm 1 ô, hình còn đối xứng không?', 'The shape is symmetrical. If one dot on the right moves 1 cell farther from the line, is it still symmetrical?'), {
            figure: { svg: picDotMoved, alt: q('Lưới ô vuông có đường nét đứt dọc ở giữa, chấm bên trái cách đường kẻ 2 ô, chấm bên phải bị dời sang ô cách đường kẻ 3 ô.', 'A square grid with a vertical dashed line, a dot 2 cells left of the line, and a dot on the right moved to 3 cells away.') },
            options: [
              choice(q('Không, vì hai chấm không cách đều đường kẻ', 'No, the dots are not the same distance'), q('Đúng rồi. Khi gấp lại, hai chấm không đè khít lên nhau vì một chấm xa hơn 1 ô.', 'Right. When folded, the two dots miss each other because one is 1 cell farther.'), true),
              choice(q('Còn, vì hai bên vẫn có cùng số chấm', 'Yes, both sides still have the same dots'), q('Chưa đúng. Cùng số chấm chưa đủ; mỗi chấm phải cách đường kẻ đúng bằng nhau.', 'Not yet. The same number of dots is not enough; each pair must sit equally far.')),
              choice(q('Còn, vì đường kẻ ở giữa không đổi', 'Yes, the middle line did not move'), q('Chưa đúng. Đường kẻ không đổi nhưng một chấm đã lệch chỗ, nên gấp lại sẽ không khít.', 'Not yet. The line stayed, but one dot moved out of place, so the fold misses.'))
            ],
            explain: q('Dời một chấm ở một nửa làm mất đối xứng. Muốn đối xứng lại, phải dời chấm bên kia giống vậy.', 'Moving a dot on one side breaks symmetry. To restore it, move its twin the same way.') }) },
          { type: 'callout', kind: 'tip', text: q('Đếm ô: ô đã tô cách đường kẻ bao nhiêu ô thì bên kia tô cách đúng bấy nhiêu ô.', 'Count cells: a filled cell so many cells from the line means the same number on the far side.') },
          { type: 'chain', title: q('Bốn khối quanh nhà', 'Four shapes at home'), items: [
            { svg: picCube, alt: q('Khối lập phương vẽ nghiêng, bên cạnh ghi 6 mặt vuông.', 'A cube drawn tilted, with the note 6 square faces.'), text: q('Xúc xắc: 6 mặt đều hình vuông.', 'A dice has 6 square faces.') },
            { svg: picCuboid, alt: q('Khối hộp chữ nhật vẽ nghiêng, mặt trên dài.', 'A cuboid drawn tilted with a long top face.'), text: q('Hộp sữa: khối hộp chữ nhật, 6 mặt.', 'A milk carton: cuboid, 6 faces.') },
            { svg: picCylinder, alt: q('Khối trụ đứng, hai đáy tròn.', 'An upright cylinder with two round ends.'), text: q('Lon nước: khối trụ, lăn được.', 'A can is a cylinder, it rolls.') },
            { svg: picSphere, alt: q('Khối cầu vẽ thành hình tròn có đường ngang cong.', 'A sphere drawn as a circle with a curved line across.'), text: q('Quả bóng: khối cầu, lăn mọi hướng.', 'A ball is a sphere, it rolls anywhere.') }
          ] },
          { type: 'check', question: question('c-solid', 'mcq', 'explain', q('Khối nào vừa lăn được vừa xếp chồng vững?', 'Which block can both roll and stack well?'), {
            options: [
              choice(q('Khối trụ', 'The cylinder'), q('Đúng: đứng thì xếp, nằm nghiêng thì lăn.', 'Yes: it stacks upright, rolls on its side.'), true),
              choice(q('Khối cầu', 'The sphere'), q('Cầu lăn tốt nhưng không có mặt phẳng nên chồng không vững.', 'A sphere rolls well but has no flat face to hold a stack.')),
              choice(q('Khối lập phương', 'The cube'), q('Lập phương xếp rất vững nhưng không lăn, chỉ trượt.', 'A cube stacks well but slides, it cannot roll.'))
            ],
            explain: q('Mặt cong thì lăn, mặt phẳng thì chồng được. Có khối có cả hai.', 'Curved faces roll, flat faces stack. One block can have both.') }) },
          { type: 'callout', kind: 'model', text: q('Hình vẽ là bản đơn giản hoá: khối vẽ nghiêng nên mắt chỉ thấy 3 mặt, khối thật có 6 mặt.', 'The pictures are simplified: a tilted block shows 3 faces, a real one has 6.') },
          { type: 'callout', kind: 'real', text: q('Cánh bướm, chiếc lá, con diều đều có đường đối xứng. Gấp tờ nháp lại là thấy ngay.', 'Butterflies, leaves and kites all have lines of symmetry. Fold a scrap of paper and look.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn ô: vuông 4 đường, chữ nhật 2 đường, tam giác đều 3 và bình hành 0, trụ cùng cầu lăn được. Giữa sơ đồ là nhãn đường đối xứng.', 'A four-box map: square 4 lines, rectangle 2, triangle 3 with parallelogram 0, cylinder and sphere roll. The middle pill names the line of symmetry.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picSquare, alt: q('Hình vuông với 4 đường kẻ.', 'A square with 4 lines.'), text: q('Vuông có bốn đường.', 'The square has four.') },
          { svg: picRect, alt: q('Hình chữ nhật với 2 đường kẻ.', 'A rectangle with 2 lines.'), text: q('Chữ nhật chỉ hai.', 'Rectangle has two.') },
          { svg: picPara, alt: q('Hình bình hành, mọi đường đều đỏ.', 'A parallelogram, all lines red.'), text: q('Bình hành: không đường.', 'Parallelogram: none.') },
          { svg: picMirrorHalf, alt: q('Lưới ô với nửa phải còn trống.', 'A grid whose right half is empty.'), text: q('Đếm ô rồi tô.', 'Count cells, then fill.') },
          { svg: picSphere, alt: q('Khối cầu vẽ nghiêng.', 'A sphere drawn tilted.'), text: q('Cầu lăn, hộp xếp.', 'Balls roll, boxes stack.') },
          { svg: picSizes, alt: q('Hai hình vuông khác cỡ, cùng 4 đường.', 'Two squares of different size, both with 4 lines.'), text: q('To nhỏ không đổi số.', 'Size changes nothing.') }
        ],
        links: [
          { lesson: 'm3-perimeter-area', note: q('Cùng lưới ô vuông ấy: chu vi đi quanh biên, còn nay ta tô cho đầy hai nửa.', 'The same cell grid: perimeter walked the edge, now we fill the two halves.') },
          { lesson: 'm3-measure', note: q('Thước kẻ đo cạnh để vẽ hình vuông chính xác như trong bài.', 'A ruler measures the sides so the squares really are square.') }
        ]
      },

      practice: {
        questions: [
          question('p-diag', 'mcq', 'explain', q('Vì sao đường chéo hình chữ nhật không phải đường đối xứng?', 'Why is a rectangle’s diagonal not a line of symmetry?'), {
            figure: { svg: figFoldFail, alt: q('Hình chữ nhật gấp theo đường chéo, một góc thò ra ngoài.', 'A rectangle folded on its diagonal, one corner sticking out.') },
            options: [
              choice(q('Gấp lên thì hai nửa lệch nhau', 'Folded, the two halves miss each other'), q('Đúng! Mảng hồng thò ra ngoài mép giấy.', 'Yes! The pink part pokes past the paper.'), true),
              choice(q('Vì hai tam giác không bằng nhau', 'Because the two triangles are not equal'), q('Hai tam giác đó bằng nhau, nhưng bằng nhau chưa phải là đối xứng.', 'They are equal, but equal is not yet symmetry.')),
              choice(q('Vì hình chữ nhật không gấp được', 'Because a rectangle cannot be folded'), q('Gấp được, chỉ là đường chéo thì không khít.', 'You can fold it; only the diagonal does not shut.'))
            ],
            explain: q('Đối xứng là phải đè khít khi gấp, không chỉ là chia đôi bằng nhau.', 'Symmetry means the fold shuts, not merely two equal halves.') }),

          question('p-error', 'mcq', 'find-error', q('Bạn Sơn nói hình bình hành có 2 đường đối xứng vì hai cạnh đối bằng nhau. Sơn sai chỗ nào?', 'Son says a parallelogram has 2 lines of symmetry because opposite sides are equal. Where is he wrong?'), {
            options: [
              choice(q('Chưa gấp thử: không đường nào khít', 'He never folded it: none shut'), q('Đúng! Gấp theo đường nào cũng có phần thò ra.', 'Right! On every fold some part sticks out.'), true),
              choice(q('Thực ra hình bình hành có 4 đường', 'Actually it has 4 lines'), q('Hình vuông mới có 4. Hình bình hành thường không có đường nào.', 'Only a square has 4. A plain parallelogram has none.')),
              choice(q('Cạnh bằng nhau thì luôn đối xứng', 'Equal sides always mean symmetry'), q('Cạnh bằng nhau chưa đủ; cái chính là hai nửa có đè khít không.', 'Equal sides are not enough; the halves must land shut.'))
            ],
            explain: q('Cách chắc nhất là gấp giấy, không phải nhìn cạnh bằng nhau.', 'Folding the paper decides, not equal sides.') }),

          question('p-size', 'mcq', 'what-if', q('Vẽ lại hình vuông to gấp đôi. Số đường đối xứng thay đổi thế nào?', 'You redraw the square twice as big. How does the number of lines change?'), {
            figure: { svg: picSizes, alt: q('Hai hình vuông khác cỡ, mỗi hình 4 đường kẻ.', 'Two squares of different size, each with 4 lines.') },
            options: [
              choice(q('Vẫn 4 đường', 'Still 4 lines'), q('Đúng! Cỡ thay đổi, dạng hình không đổi.', 'Yes! The size changes, the shape does not.'), true),
              choice(q('Thành 8 đường', 'It becomes 8 lines'), q('To thêm không đẻ thêm đường gấp khít.', 'Bigger does not create new folds.')),
              choice(q('Thành 2 đường', 'It becomes 2 lines'), q('Đó là số đường của hình chữ nhật, không phải vuông.', 'That is the rectangle’s count, not the square’s.'))
            ],
            explain: q('Số đường đối xứng phụ thuộc dạng hình, không phụ thuộc cỡ.', 'The count follows the shape, not the size.') }),

          question('p-many', 'multi', 'real-world', q('Những hình nào có **nhiều hơn 1** đường đối xứng?', 'Which shapes have **more than 1** line of symmetry?'), {
            options: [
              choice(q('Hình vuông', 'A square'), q('Đúng: 4 đường.', 'Right: 4 lines.'), true),
              choice(q('Tam giác đều', 'An equilateral triangle'), q('Đúng: 3 đường.', 'Right: 3 lines.'), true),
              choice(q('Hình chữ nhật', 'A rectangle'), q('Đúng: 2 đường qua giữa các cạnh.', 'Right: 2 lines through the middle of the sides.'), true),
              choice(q('Tam giác cân', 'An isosceles triangle'), q('Cân nhưng không đều thì chỉ 1 đường.', 'Isosceles but not equilateral gives just 1 line.')),
              choice(q('Chữ cái S', 'The letter S'), q('S xoay nửa vòng thì khớp, nhưng gấp thì lệch: 0 đường.', 'S matches after a half turn, but a fold misses it: 0 lines.'))
            ],
            explain: q('Phải thử từng đường, không đoán bằng cảm giác cân cân.', 'Try each line instead of guessing by eye.') }),

          question('p-total', 'numeric', 'compute', q('Hình vuông 4, hình chữ nhật 2, tam giác đều 3. Cả ba có bao nhiêu đường?', 'Square 4, rectangle 2, equilateral triangle 3. How many lines in all?'), {
            answer: 9, tolerance: 0,
            commonErrors: [
              { value: 8, feedback: q('8 là tính tam giác đều 2 đường. Nó có 3: 4 + 2 + 3 = 9.', '8 counts the triangle as 2. It has 3: 4 + 2 + 3 = 9.') },
              { value: 11, feedback: q('11 là đếm thêm 2 đường chéo chữ nhật: 4 + 4 + 3. Đường chéo không gấp khít.', '11 adds the rectangle’s 2 diagonals: 4 + 4 + 3. Diagonals never fold shut.') }
            ],
            wrongFeedback: q('Đếm từng hình trước: vuông 4, chữ nhật 2, tam giác đều 3.', 'Count each shape first: square 4, rectangle 2, triangle 3.'),
            explain: q('4 + 2 + 3 = 9 đường.', '4 + 2 + 3 = 9 lines.') }),

          question('p-solid', 'classify', 'real-world', q('Ghép mỗi đồ vật vào đúng khối.', 'Put each object in the right block.'), {
            buckets: [
              { id: 'cube', label: q('khối lập phương', 'cube') },
              { id: 'cuboid', label: q('khối hộp chữ nhật', 'cuboid') },
              { id: 'cylinder', label: q('khối trụ', 'cylinder') },
              { id: 'sphere', label: q('khối cầu', 'sphere') }
            ],
            items: [
              { text: q('Xúc xắc', 'A dice'), bucket: 'cube', feedback: q('Xúc xắc có 6 mặt đều là hình vuông.', 'A dice has 6 square faces.') },
              { text: q('Hộp sữa', 'A milk carton'), bucket: 'cuboid', feedback: q('Hộp sữa cao hơn ngang: khối hộp chữ nhật.', 'It is taller than wide: a cuboid.') },
              { text: q('Lon nước', 'A drink can'), bucket: 'cylinder', feedback: q('Lon có hai đáy tròn và một mặt cong.', 'A can has two round ends and a curved side.') },
              { text: q('Quả bóng', 'A ball'), bucket: 'sphere', feedback: q('Bóng tròn xoe, chỉ có mặt cong.', 'A ball is round with one curved surface.') },
              { text: q('Viên bi', 'A marble'), bucket: 'sphere', feedback: q('Viên bi nhỏ nhưng vẫn là khối cầu.', 'A marble is small but still a sphere.') },
              { text: q('Hộp bút', 'A pencil case'), bucket: 'cuboid', feedback: q('Hộp bút dài, các mặt là hình chữ nhật.', 'It is long and its faces are rectangles.') }
            ],
            explain: q('Nhìn hình dạng đồ vật, đừng nhìn nó làm bằng gì.', 'Look at the shape of the thing, not what it is made of.') }),

          question('p-corners', 'numeric', 'compute', q('Con xúc xắc là khối lập phương. Nó có mấy đỉnh?', 'A dice is a cube. How many corners (vertices) does it have?'), {
            figure: { svg: picCube, alt: q('Khối lập phương vẽ nghiêng, thấy cả các cạnh khuất nét đứt.', 'A tilted cube with its hidden edges dashed.') },
            answer: 8, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: q('6 là số mặt. Đỉnh là chỗ các cạnh gặp nhau: 4 ở trên, 4 ở dưới.', '6 is the number of faces. Corners are where edges meet: 4 on top, 4 below.') },
              { value: 12, feedback: q('12 là số cạnh. Đếm góc nhọn thôi: 4 ở trên, 4 ở dưới.', '12 is the number of edges. Count only the corners: 4 on top, 4 below.') }
            ],
            wrongFeedback: q('Đếm 4 đỉnh của mặt trên rồi 4 đỉnh của mặt dưới.', 'Count the 4 corners of the top face, then the 4 of the bottom.'),
            explain: q('4 + 4 = 8 đỉnh. Khối lập phương có 8 đỉnh, 12 cạnh, 6 mặt.', '4 + 4 = 8 corners. A cube has 8 corners, 12 edges and 6 faces.') }),

          Object.assign(question('p-grid', 'mcq', 'connect', q('Bài chu vi dùng lưới ô vuông. Một ô cách đường kẻ 2 ô thì ô đối xứng cách đường kẻ mấy ô?', 'The perimeter lesson used a cell grid. A cell 2 cells from the line: how far is its twin?'), {
            options: [
              choice(q('2 ô', '2 cells'), q('Đúng! Hai nửa phải cách đều đường kẻ.', 'Yes! Both halves stay the same distance from the line.'), true),
              choice(q('4 ô', '4 cells'), q('4 là khoảng cách giữa hai ô, không phải tới đường kẻ.', '4 is the gap between the cells, not to the line.')),
              choice(q('1 ô', '1 cell'), q('Nếu gần hơn thì hai nửa lệch nhau.', 'Closer and the halves would not match.'))
            ],
            explain: q('Đối xứng trên lưới là giữ nguyên khoảng cách tới đường kẻ.', 'Symmetry on a grid means keeping the distance to the line.') }), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 469\" role=\"img\" aria-label=\"Sơ đồ nối lưới ô vuông bài chu vi với khoảng cách đối xứng qua trục\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"212\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Lưới ô vuông</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Square grid</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Ô gốc cách trục 2 ô</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">The square is 2 squares from the</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"153\" font-size=\"19\">line</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"22\">Đếm số ô vuông đến đường kẻ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"208\" font-size=\"18\">Count squares to the fold line</text></g><path d=\"M200,232 L200,260 M193,251 L200,260 L207,251\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"266\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"22\">Hình đối xứng qua trục</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"323\" font-size=\"18\">Line symmetry</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"357\" font-size=\"24\">Ô đối xứng cũng cách 2 ô</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"382\" font-size=\"19\">Its mirror is also 2 squares away</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"22\">Gấp theo trục hai ô trùng khít</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"437\" font-size=\"18\">Both squares match when folded</text></g></svg>", alt: {"vi":"Trên lưới ô vuông, ô đối xứng nằm phía bên kia trục và cách trục đúng bằng khoảng cách 2 ô.","en":"On a grid, the symmetric square sits on the other side at the exact same distance of 2 squares."} } })
        ]
      },

      apply: {
        intro: q('Đối xứng ở khắp nơi: chữ cái, cánh bướm, hộp sữa trong bếp.', 'Symmetry is everywhere: letters, butterfly wings, the milk carton in your kitchen.'),
        figure: { svg: picLetters, alt: q('Ba chữ A, V, M mỗi chữ có một đường kẻ dọc.', 'Letters A, V and M, each with one vertical line.') },
        questions: [
          question('a-letter', 'mcq', 'real-world', q('Trong chữ in block, chữ nào không có đường đối xứng?', 'In block letters, which one has no line of symmetry?'), {
            options: [
              choice(q('Chữ S', 'The letter S'), q('Đúng! Gấp ngang hay dọc đều lệch, dù xoay nửa vòng thì khớp.', 'Right! It misses on every fold, even though a half turn matches.'), true),
              choice(q('Chữ A', 'The letter A'), q('Chữ A gấp theo đường dọc là khít.', 'A folds shut along the vertical line.')),
              choice(q('Chữ M', 'The letter M'), q('Chữ M cũng có một đường dọc.', 'M also has one vertical line.'))
            ],
            explain: q('Nhìn giống nhau hai nửa chưa đủ, phải gấp mới biết.', 'Looking alike is not enough; fold it to be sure.') }),

          question('m3-sym-apply-butterfly', 'mcq', 'real-world', q('Nhìn con bướm đang xòe cánh. Đường nào là đường đối xứng của con bướm?', 'Look at a butterfly with open wings. Which line is its line of symmetry?'), {
            figure: { svg: picButterfly, alt: q('Con bướm đang xòe cánh với một đường nét đứt chạy dọc thân và một đường nét đứt chạy ngang cánh.', 'A butterfly with open wings showing a dashed vertical line down its body and a dashed horizontal line across its wings.') },
            options: [
              choice(q('Đường dọc chạy dọc thân bướm', 'The line down its body'), q('Đúng rồi. Gấp theo đường dọc thân bướm thì hai cánh trái và phải đè khít lên nhau.', 'Right. Folding down the body makes the left and right wings land right on each other.'), true),
              choice(q('Đường ngang cắt giữa hai cánh', 'The line across both wings'), q('Chưa đúng. Cánh trên to hơn cánh dưới, nên gấp ngang hai phần sẽ không đè khít.', 'Not yet. The top wings are larger than the bottom ones, so a horizontal fold misses.')),
              choice(q('Con bướm không có đường đối xứng', 'A butterfly has no line of symmetry'), q('Chưa đúng. Hai bên cánh trái và phải giống nhau như ảnh gương qua thân bướm.', 'Not yet. The left and right wings mirror each other across the butterfly\'s body.'))
            ],
            explain: q('Đường chạy dọc thân bướm chia con bướm thành hai nửa trái phải đè khít khi gấp.', 'The line down the body splits the butterfly into left and right halves that fold shut.') }),

          question('a-stack', 'mcq', 'real-world', q('Mẹ xếp hộp lên chồng. Khối nào dễ lăn khỏi chồng nhất?', 'Mum stacks boxes. Which block is most likely to roll off?'), {
            options: [
              choice(q('Quả bóng', 'A ball'), q('Đúng! Khối cầu không có mặt phẳng nào để đứng yên.', 'Yes! A sphere has no flat face to rest on.'), true),
              choice(q('Hộp sữa', 'A milk carton'), q('Hộp chữ nhật có 6 mặt phẳng nên chồng được.', 'A cuboid has 6 flat faces, so it stacks.')),
              choice(q('Xúc xắc', 'A dice'), q('Xúc xắc là khối lập phương, chồng rất vững.', 'A dice is a cube, it stacks firmly.'))
            ],
            explain: q('Mặt phẳng càng nhiều thì chồng càng vững.', 'More flat faces, steadier the stack.') }),

          question('a-cut', 'mcq', 'what-if', q('Gấp đôi tờ giấy, cắt nửa hình ngôi sao rồi mở ra. Con được gì?', 'Fold a sheet in half, cut half a star, then open it. What do you get?'), {
            figure: { svg: picMirrorHalf, alt: q('Lưới ô có nửa hình đã tô và nửa kia để trống.', 'A grid with one half filled and the other half empty.') },
            options: [
              choice(q('Một ngôi sao có đường gấp ở giữa', 'One star with the crease in the middle'), q('Đúng! Hai nửa là ảnh gương của nhau.', 'Yes! The halves mirror each other.'), true),
              choice(q('Hai nửa ngôi sao rời nhau', 'Two separate half stars'), q('Giấy đang gấp nên một nét cắt ra cả hai nửa.', 'The paper is folded, so one cut makes both halves.')),
              choice(q('Một ngôi sao lệch, hai nửa khác nhau', 'A lopsided star with different halves'), q('Hai nửa cắt từ giấy gấp thì luôn giống nhau.', 'Two halves from folded paper are always the same.'))
            ],
            explain: q('Đường gấp chính là đường đối xứng của hình vừa mở.', 'The crease is the line of symmetry of the opened shape.') })
        ],
        mission: q('Tìm 3 đồ vật có đường đối xứng trong nhà (đĩa, khăn, cánh cửa), gấp giấy vẽ theo rồi kẻ đường gấp. Nhờ người lớn cắt giúp bằng kéo.', 'Find 3 things at home with a line of symmetry (a plate, a towel, a door), trace them on folded paper and draw the crease. Ask a grown-up to help with scissors.')
      },

      review: {
        cards: [
          { id: 'r-mean', front: q('Đường đối xứng là đường gì?', 'What is a line of symmetry?'), back: q('Đường gấp để hai nửa đè khít lên nhau.', 'The fold line where both halves land on each other.'), figure: { svg: figFoldFail, alt: q('Gấp theo đường chéo thì lệch.', 'Folding on the diagonal misses.') } },
          { id: 'r-square', front: q('Hình vuông có mấy đường đối xứng?', 'How many lines does a square have?'), back: q('4 đường: 2 đường qua giữa cạnh, 2 đường chéo.', '4: two through the midpoints and two diagonals.'), figure: { svg: picSquare, alt: q('Hình vuông với 4 đường kẻ.', 'A square with 4 lines.') } },
          { id: 'r-rect', front: q('Vì sao hình chữ nhật chỉ có 2 đường?', 'Why does a rectangle have only 2?'), back: q('Gấp theo đường chéo thì hai góc thò ra, chỉ còn 2 đường qua giữa.', 'Its diagonals make corners stick out, so only the two middle lines work.'), figure: { svg: picRect, alt: q('Chữ nhật 2 đường xanh, chéo đỏ.', 'Rectangle with 2 green lines and red diagonals.') } },
          { id: 'r-para', front: q('Hình bình hành thường có mấy đường đối xứng?', 'How many lines has a plain parallelogram?'), back: q('Không đường nào. Gấp đường nào cũng lệch.', 'None. Every fold lands off.'), figure: { svg: picPara, alt: q('Hình bình hành với toàn đường đỏ.', 'A parallelogram with only red lines.') } },
          { id: 'r-tri', front: q('Tam giác đều và tam giác cân khác nhau thế nào?', 'How do the two triangles differ?'), back: q('Đều có 3 đường vì 3 cạnh bằng nhau; cân có 1.', 'Equilateral has 3 because all sides match; isosceles has 1.') },
          { id: 'r-grid', front: q('Trên lưới ô, tìm nửa còn lại bằng cách nào?', 'How do you find the missing half on a grid?'), back: q('Đếm ô cách đường kẻ rồi tô số ô bằng nhau ở bên kia.', 'Count cells from the line, then fill the same number on the far side.'), figure: { svg: picMirrorHalf, alt: q('Lưới ô thiếu nửa phải.', 'A grid missing its right half.') } },
          { id: 'r-cube', front: q('Khối lập phương có mấy mặt, mấy cạnh, mấy đỉnh?', 'How many faces, edges and corners has a cube?'), back: q('6 mặt, 12 cạnh, 8 đỉnh. Khối hộp chữ nhật cũng thế.', '6 faces, 12 edges, 8 corners. A cuboid has the same.'), figure: { svg: picCube, alt: q('Khối lập phương vẽ nghiêng.', 'A tilted cube.') } },
          { id: 'r-roll', front: q('Những khối nào lăn được?', 'Which blocks roll?'), back: q('Khối cầu và khối trụ, vì chúng có mặt cong.', 'The sphere and the cylinder, because they have a curved surface.') },
          { id: 'r-stack', front: q('Vì sao khối trụ xếp được mà khối cầu không?', 'Why can cylinders stack but spheres not?'), back: q('Trụ có 2 mặt phẳng để đứng; cầu chỉ có mặt cong.', 'A cylinder has 2 flat ends to rest on; a sphere is all curve.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* Vị trí trong chương trình (rà 05/12/2026): khối lập phương, khối hộp chữ nhật = Toán 3 KNTT Bài 21 (tập một).
 * Đường/trục đối xứng KHÔNG có trong Toán 3 KNTT: là Toán 6 KNTT tập một, Bài 21 “Hình có trục đối xứng” (mở rộng). */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-symmetry", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><polygon points=\"64,160 112,56 248,56 200,160\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"156\" y1=\"40\" x2=\"156\" y2=\"178\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><rect x=\"264\" y=\"62\" width=\"114\" height=\"86\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"321\" y=\"114\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">2 ?</text></svg>",
   "alt": {
    "vi": "Hình bình hành có đường nét đứt gấp lệch kèm lời Sơn 2 đường?",
    "en": "Parallelogram with dashed fold line and Son claiming 2 lines?"
   }
  },
  "p-total": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"26\" y=\"40\" width=\"82\" height=\"82\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"67\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">4</text><text x=\"126\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+</text><rect x=\"144\" y=\"52\" width=\"100\" height=\"58\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"194\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#16a34a\">2</text><text x=\"262\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+</text><polygon points=\"326,40 280,122 372,122\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"326\" y=\"108\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#d97706\">3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">Tổng = ?</text><text class=\"en\" x=\"200\" y=\"201\" text-anchor=\"middle\" font-size=\"21\" fill=\"#ea580c\">Sum = ?</text></g></svg>",
   "alt": {
    "vi": "Hình vuông 4, chữ nhật 2, tam giác đều 3 hỏi tổng",
    "en": "Square 4, rectangle 2, equilateral triangle 3 asking sum"
   }
  },
  "a-letter": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"56\" y=\"38\" width=\"200\" height=\"144\" rx=\"14\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"156\" y=\"122\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">A · M · S</text><circle cx=\"324\" cy=\"110\" r=\"28\" fill=\"#ea580c\"/><text x=\"324\" y=\"121\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Tờ giấy cắt chữ in hoa kèm dấu hỏi chữ nào không đối xứng",
    "en": "Paper cutout asking which block letter has no symmetry"
   }
  }
 },
 "prompts": {
  "p-error": "Nhìn hình bình hành khi gấp thử. Sơn nói có 2 đường đối xứng. Sơn sai ở đâu?"
 },
 "optionPics": {
  "a-letter": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"68\" font-weight=\"700\" fill=\"#1e293b\">S</text></svg>",
    "alt": {
     "vi": "Chữ in đậm S",
     "en": "Bold letter S"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"68\" font-weight=\"700\" fill=\"#1e293b\">A</text></svg>",
    "alt": {
     "vi": "Chữ in đậm A",
     "en": "Bold letter A"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"68\" font-weight=\"700\" fill=\"#1e293b\">M</text></svg>",
    "alt": {
     "vi": "Chữ in đậm M",
     "en": "Bold letter M"
    }
   }
  ]
 },
 "cards": {
  "r-stack": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"56\" y=\"52\" width=\"74\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><rect x=\"56\" y=\"102\" width=\"74\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"152\" cy=\"56\" r=\"16\" fill=\"#16a34a\"/><polyline points=\"144.8,56 150.4,62.08 159.68,50.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"272\" cy=\"126\" r=\"28\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"308\" cy=\"80\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"352\" cy=\"56\" r=\"16\" fill=\"#dc2626\"/><line x1=\"346\" y1=\"50\" x2=\"358\" y2=\"62\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"358\" y1=\"50\" x2=\"346\" y2=\"62\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Xếp được</text><text class=\"en\" x=\"104\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Stacks</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lăn mất</text><text class=\"en\" x=\"296\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Rolls</text></g></svg>",
   "alt": {
    "vi": "Khối trụ xếp chồng được (tích xanh), khối cầu lăn (X đỏ)",
    "en": "Cylinders stack (green tick), spheres roll (red X)"
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-sym-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi hình hoặc chữ cái vào đúng nhóm: có đường đối xứng hay không có đường đối xứng.",
     "en": "Sort each shape or letter into whether it has a line of symmetry or not."
    },
    "explain": {
     "vi": "Một hình có đường đối xứng khi gấp theo đường đó làm hai nửa trùng khít lên nhau hoàn toàn.",
     "en": "A shape has symmetry when folding along a line makes both halves match completely."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Có đường đối xứng",
       "en": "Has symmetry"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Không đối xứng",
       "en": "No symmetry"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Chữ in A",
       "en": "Letter A"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"64\" font-weight=\"700\" fill=\"#1e293b\">A</text></svg>",
      "alt": {
       "vi": "Chữ in A cân đối",
       "en": "Symmetric letter A"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Gấp đôi chữ A theo đường thẳng đứng ở giữa thì hai nửa trùng khít nhau.",
       "en": "Folding letter A along the middle vertical line matches both halves."
      }
     },
     {
      "text": {
       "vi": "Chữ in S",
       "en": "Letter S"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\" font-size=\"64\" font-weight=\"700\" fill=\"#1e293b\">S</text></svg>",
      "alt": {
       "vi": "Chữ in S",
       "en": "Letter S"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Gấp chữ S theo đường dọc hay đường ngang thì hai nửa đều lệch nhau.",
       "en": "Folding letter S vertically or horizontally never matches both halves."
      }
     },
     {
      "text": {
       "vi": "Hình chữ nhật",
       "en": "Rectangle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"36\" y=\"36\" width=\"128\" height=\"68\" rx=\"4\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/></svg>",
      "alt": {
       "vi": "Hình chữ nhật nằm ngang",
       "en": "Horizontal rectangle"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hình chữ nhật có 2 đường đối xứng đi qua trung điểm các cạnh đối.",
       "en": "A rectangle has 2 lines of symmetry through opposite side midpoints."
      }
     },
     {
      "text": {
       "vi": "Hình bình hành",
       "en": "Parallelogram"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"34,104 62,36 166,36 138,104\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/></svg>",
      "alt": {
       "vi": "Hình bình hành nghiêng",
       "en": "Tilted parallelogram"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Gấp hình bình hành theo đường nào hai góc nhọn và tù cũng bị lệch nhau.",
       "en": "Folding a parallelogram along any line leaves its corners mismatched."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Mai có hộp sữa, lon nước và quả bóng. Vì sao lon nước (khối trụ) vừa lăn được vừa xếp chồng được?",
   "en": "Mai has a milk carton (cuboid), a soda can (cylinder), and a ball (sphere). Why can a can both roll and stack?"
  },
  "points": [
   {
    "vi": "Lon nước là khối trụ nên có mặt cong xung quanh để lăn.",
    "en": "A can is a cylinder, so its curved side lets it roll."
   },
   {
    "vi": "Lon nước có hai mặt đáy phẳng nên xếp chồng đứng vững.",
    "en": "A can also has two flat circular ends, so it stacks safely."
   }
  ],
  "model": {
   "vi": "Lon nước là khối trụ. Nó có mặt xung quanh cong nên lăn được. Nó có hai mặt đáy phẳng nên đặt đứng và xếp chồng được.",
   "en": "A can is a cylinder. Its curved side lets it roll. Its two flat circular ends let it stand and stack neatly."
  },
  "explain": {
   "vi": "Khối trụ kết hợp cả mặt cong (lăn được) và hai mặt đáy phẳng (xếp chồng được).",
   "en": "A cylinder combines a curved surface for rolling with two flat ends for stacking."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"34\" y=\"62\" width=\"68\" height=\"96\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><rect x=\"164\" y=\"66\" width=\"72\" height=\"90\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"3\"/><ellipse cx=\"200\" cy=\"66\" rx=\"36\" ry=\"11\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><circle cx=\"326\" cy=\"112\" r=\"42\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"112\" r=\"20\" fill=\"#ea580c\"/><text x=\"200\" y=\"120\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Hộp sữa, lon nước khối trụ và quả bóng với dấu hỏi ở lon",
    "en": "Milk carton, soda can cylinder, and ball with question on can"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */

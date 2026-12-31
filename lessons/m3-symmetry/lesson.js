/* [Qoder-dot9] m3-symmetry — Hình đối xứng và khối (Toán 3). Hình trước, chữ sau (SPEC §21).
 * Bài tự soạn theo chuẩn chung chương trình lớp 3: máy KHÔNG có SGK Toán 3.
 * Số đường đối xứng KHÔNG chép tay: toạ độ hình tính bằng số, đường đối xứng tìm bằng phép gương.
 * Không dùng chữ "trục tung", "toạ độ": chỉ nói gấp giấy và kẻ đường.
 */
(function (root) {
  'use strict';
  var KL = root.KL, AR = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', BLUE = '#1d4ed8';
  function escXml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var vs = Math.max(22, opts.size || 22);
    var es = Math.max(18, Math.round(vs * 0.82));
    var gap = Math.max(Math.ceil(vs * 1.15), opts.gap || 0);
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || INK;
    var weight = opts.weight || 700;
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + vs + '" font-weight="' + weight + '" fill="' + fill + '">' + escXml(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + es + '" font-weight="' + weight + '" fill="' + fill + '"' + (opts.enFill ? ' style="fill:' + opts.enFill + '"' : '') + '>' + escXml(en) + '</text></g>';
  }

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
    s += T(320, 158, 'đường', n === 1 ? 'line' : 'lines', { size: 24, weight: 800, fill: MUTED });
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
    var s = '<polygon points="' + P(map(big, 34, 6, 1.5)) + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="5" stroke-linejoin="round"/>' +
      lines(big, 34, 6, 1.5, axisAngles(big), 'ax', GREEN) + num(109, 206, '4', GREEN, 34) +
      '<polygon points="' + P(map(small, 250, 38, 0.85)) + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="5" stroke-linejoin="round"/>' +
      lines(small, 250, 38, 0.85, axisAngles(small), 'ax', GREEN) + num(292.5, 206, '4', GREEN, 34);
    return pic(s);
  })();

  /* ba hình cỡ khác nhau, KHÔNG kẻ đường nào: trẻ phải nhớ hoặc gấp thử trong đầu */
  var picThree = (function () {
    var s = '';
    [['rectangle', 18, 76, 1.2], ['tri-equ', 172, 58, 1.0], ['square', 296, 82, 0.8]].forEach(function (row) {
      var V = verts(row[0]);
      s += '<polygon points="' + P(map(V, row[1], row[2], row[3])) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5" stroke-linejoin="round"/>';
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
      s += num(cx, oy + 74 * k, String(letterAxes(ch).length), DPURPLE, 28);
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
    AR(258, 70, 286, 70, MUTED) + num(326, 96, String(HALF.length), DPURPLE, 40) + T(326, 140, 'ô đã tô', 'filled cells', { size: 22, weight: 800, fill: MUTED }));
  var picMirrorFull = pic(gridPic(HALF, HALF_ANS, 'v', 40, 44, true) +
    '<path d="M92,30 Q142,2 186,26" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><path d="M174,14 L188,28 L170,32" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>' +
    T(318, 104, 'gấp thử', 'try the fold', { size: 24, weight: 800, fill: INK }));
  var AREA_HALF = [1, 2, 8, 14, 20];
  var picGridArea = pic(gridPic(AREA_HALF, [], 'v', 98, 42) +
    num(98 + 4.5 * CELL, 42 + 2.4 * CELL, '?', ORANGE, 42));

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
    if (kind === 'cuboid') { w = s * 0.72; h = s * 1.04; x = cx - w / 2; y = cy - h / 2; }   // hộp sữa dựng đứng
    var x2 = x + w, y2 = y + h;
    out += S([Pt(x, y), Pt(x2, y), Pt(x2 + ox, y - oy), Pt(x + ox, y - oy)], '#ddd6fe', 'face');
    out += S([Pt(x2, y), Pt(x2 + ox, y - oy), Pt(x2 + ox, y2 - oy), Pt(x2, y2)], '#c7d2fe', 'face');
    out += S([Pt(x, y), Pt(x2, y), Pt(x2, y2), Pt(x, y2)], '#ede9fe', 'face');
    out += '<path d="M' + Pt(x, y2) + ' L' + Pt(x + ox, y2 - oy) + ' L' + Pt(x2 + ox, y2 - oy) + ' M' + Pt(x + ox, y2 - oy) + ' L' + Pt(x + ox, y - oy) +
      '" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    return out;
  }
  function solidCard(kind, label, sub) {
    return pic(solid(kind, 118, 96, 104) + T(118, 184, label[0], label[1], { size: 22, weight: 800, fill: INK }) +
      T(300, 92, sub[0], sub[1], { size: 22, weight: 800, fill: sub[2] }));
  }
  var picCube = solidCard('cube', ['xúc xắc', 'die'], ['6 mặt vuông', '6 square faces', DPURPLE]);
  var picCuboid = solidCard('cuboid', ['hộp sữa', 'milk carton'], ['6 mặt', '6 faces', DPURPLE]);
  var picCylinder = solidCard('cylinder', ['lon nước', 'drink can'], ['lăn được', 'can roll', GREEN]);
  var picSphere = solidCard('sphere', ['quả bóng', 'ball'], ['lăn khắp', 'rolls anywhere', GREEN]);

  /* ---------- hình mở đầu: gấp hình chữ nhật theo đường chéo ---------- */
  var figFoldHook = (function () {
    var R = [[0, 0], [100, 0], [100, 60], [0, 60]], k = 1.5, ox = 26, oy = 46;
    var s = '<polygon points="' + P(map(R, ox, oy, k)) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5" stroke-linejoin="round"/>';
    s += '<line class="no" x1="' + (ox + 0 * k) + '" y1="' + (oy + 0 * k) + '" x2="' + (ox + 100 * k) + '" y2="' + (oy + 60 * k) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="11 8"/>';
    s += AR(192, 104, 220, 104, MUTED);
    s += T(304, 76, 'gấp theo chéo', 'fold diagonal', { size: 22, weight: 800, fill: INK });
    s += T(304, 142, 'có khít không?', 'does it fit?', { size: 22, weight: 800, fill: ORANGE });
    return pic(s);
  })();
  var figFoldFail = (function () {
    var R = [[0, 0], [100, 0], [100, 60], [0, 60]], k = 1.5, ox = 26, oy = 46;
    var diag = Math.atan2(60, 100) * 180 / Math.PI;
    var b = reflect([100, 0], [0, 0], diag);
    var s = '<polygon points="' + P(map(R, ox, oy, k)) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5" stroke-linejoin="round"/>';
    s += '<line class="no" x1="' + (ox + 0 * k) + '" y1="' + (oy + 0 * k) + '" x2="' + (ox + 100 * k) + '" y2="' + (oy + 60 * k) + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="11 8"/>';
    s += '<polygon points="' + P(map([[0, 0], [b[0], b[1]], [100, 60]], ox, oy, k)) + '" fill="#fecaca" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>';
    s += AR(192, 104, 220, 104, MUTED);
    s += T(304, 76, 'gấp theo chéo', 'fold diagonal', { size: 22, weight: 800, fill: INK });
    s += T(304, 142, 'hai nửa lệch', 'they stick out', { size: 22, weight: 800, fill: RED });
    return pic(s);
  })();

  /* p-diag: hình vuông và hình chữ nhật CÙNG gấp theo đường chéo (nửa gấp lên tính bằng phép gương), cùng màu, không chữ */
  function foldedOnDiagonal(w, h, ox, oy) {
    var b = reflect([w, 0], [0, 0], Math.atan2(h, w) * 180 / Math.PI);
    function M(V) { return P(map(V, ox, oy, 1)); }
    return '<polygon class="ghost" points="' + M([[0, 0], [w, 0], [w, h]]) + '" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 6"/>' +
      '<polygon class="under" points="' + M([[0, 0], [w, h], [0, h]]) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon class="flap" points="' + M([[0, 0], [w, h], b]) + '" fill="#fde68a" fill-opacity="0.75" stroke="' + ORANGE + '" stroke-width="4" stroke-linejoin="round"/>';
  }
  var figDiagPair = pic(foldedOnDiagonal(112, 112, 44, 46) + foldedOnDiagonal(150, 90, 216, 40));
  /* p-size: kéo dài hình vuông thành hình chữ nhật cùng chiều cao; không kẻ đường đối xứng nào */
  var figStretch = pic('<rect class="shape" x="34" y="66" width="88" height="88" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5"/>' +
    AR(140, 110, 182, 110, MUTED, 5) +
    '<rect class="shape" x="202" y="66" width="164" height="88" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="5"/>' + num(284, 125, '?', ORANGE, 42));
  /* a-cut: tờ giấy gấp đôi (hai lớp), nếp gấp nét đứt ở mép trái, nửa ngôi sao có cạnh giữa nằm đúng trên nếp gấp */
  var HALF_STAR = (function () {
    var out = [], i, a, R;
    for (i = 0; i <= 5; i++) { a = (90 - 36 * i) * Math.PI / 180; R = i % 2 ? 27 : 70; out.push([R * Math.cos(a), -R * Math.sin(a)]); }
    return out;
  })();
  var figHalfStar = pic('<rect x="80" y="30" width="146" height="164" fill="#c7d2fe" stroke="' + DPURPLE + '" stroke-width="3"/>' +
    '<rect x="74" y="24" width="146" height="164" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="3"/>' +
    '<polygon class="half-star" points="' + P(map(HALF_STAR, 74, 106, 1)) + '" fill="#fde68a" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<line class="fold" x1="74" y1="14" x2="74" y2="200" stroke="' + GREEN + '" stroke-width="5" stroke-dasharray="9 6"/>' +
    '<path d="M306,112 L250,90 M306,100 L250,122" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M306,112 L330,122 M306,100 L330,90" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="346" cy="80" r="17" fill="none" stroke="' + ORANGE + '" stroke-width="8"/><circle cx="346" cy="132" r="17" fill="none" stroke="' + ORANGE + '" stroke-width="8"/>' +
    '<circle cx="306" cy="106" r="5" fill="' + INK + '"/>');

  /* ---------- sơ đồ tổng kết: một hình chứa cả bài (khung rộng 400) ---------- */
  function cell(x, y, inner, title, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="186" height="204" rx="16" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>' +
      '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g>' +
      T(x + 93, y + 160, title[0], title[1], { size: 22, weight: 800, fill: stroke });
  }
  function miniShape(shape, ox, oy, k) {
    var V = verts(shape);
    return '<polygon points="' + P(map(V, ox, oy, k)) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="4" stroke-linejoin="round"/>' +
      lines(V, ox, oy, k, axisAngles(V), 'ax', GREEN);
  }
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 536" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="536" fill="#f8fafc"/>';
    s += cell(10, 12, miniShape('square', 18, 22, 0.92) + num(148, 76, '4', DPURPLE, 38), ['vuông: 4', 'square: 4'], DPURPLE);
    s += cell(204, 12, miniShape('rectangle', 20, 26, 0.86) + num(148, 76, '2', DPURPLE, 38), ['chữ nhật: 2', 'rectangle: 2'], BLUE);
    s += cell(10, 318, miniShape('tri-equ', 12, 18, 0.85) + num(146, 56, '3', DPURPLE, 38) + num(162, 124, '0', RED, 36) +
      '<polygon points="' + P(map(verts('parallelogram'), 100, 88, 0.42)) + '" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>', ['3 và 0 đường', '3 and 0 lines'], GREEN);
    s += cell(204, 318, solid('cylinder', 48, 86, 56) + solid('sphere', 132, 86, 56), ['trụ, cầu: lăn', 'can, ball roll'], ORANGE);
    s += '<rect x="36" y="228" width="328" height="76" rx="38" fill="' + PURPLE + '"/>' +
      T(200, 258, 'Đường đối xứng', 'Line of symmetry', { size: 22, weight: 800, fill: '#ffffff', enFill: '#fff' });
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
    T(300, 186, 'Gấp khít', 'Folds shut', { size: 22, weight: 800, fill: GREEN }), 220);
  /* why check after "Find the missing half": a dot 2 cells left of the line, its twin moved from 2 to 3 cells right */
  var picDotMoved = (function () {
    var s = '', r, c, X = function (col) { return 98 + col * 34 + 17; }, Y = function (row) { return 42 + row * 34 + 17; };
    for (r = 0; r < 4; r++) for (c = 0; c < 6; c++) s += '<rect x="' + (98 + c * 34) + '" y="' + (42 + r * 34) + '" width="34" height="34" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<line x1="200" y1="30" x2="200" y2="184" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="8 6"/>';
    s += '<circle class="dot" data-from-line="-2" cx="' + X(1) + '" cy="' + Y(1) + '" r="11" fill="' + PURPLE + '"/>';
    s += '<circle cx="' + X(4) + '" cy="' + Y(1) + '" r="11" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<circle class="dot" data-from-line="3" cx="' + X(5) + '" cy="' + Y(1) + '" r="11" fill="' + PURPLE + '"/>';
    s += AR(X(4) + 6, Y(1) + 26, X(5) - 4, Y(1) + 26, ORANGE, 3);
    return pic(s + T(200, 208, 'dời 1 ô', 'move 1', { size: 22, weight: 800, fill: ORANGE }), 244);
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
    version: 7,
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
        title: { vi: 'Gấp giấy, cắt rồi mở ra để thấy trục đối xứng', en: 'Fold, cut and open paper to see a line of symmetry' },
        url: 'https://www.youtube.com/watch?v=gxBA8D9bahM' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Hình vuông có 4 trục đối xứng, hình chữ nhật có 2', en: 'A square has 4 lines of symmetry, a rectangle 2' },
        url: 'https://www.youtube.com/watch?v=cqkdxX11Hv4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Mặt, cạnh, đỉnh của khối hộp và khối lập phương', en: 'Faces, edges and corners of cuboids and cubes' },
        url: 'https://www.youtube.com/watch?v=7gzRxhvXRAw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm đường đối xứng bằng cách gấp giấy', 'Finding lines of symmetry by folding paper'), url: search('lines of symmetry folding paper for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khối lập phương, khối trụ, khối cầu', 'Cubes, cuboids, cylinders and spheres'), url: search('3d shapes for kids cube cuboid cylinder sphere') }
    ],

    steps: {
      hook: {
        scenario: q('Giờ toán, Mai gấp tờ giấy hình chữ nhật theo đường chéo. Mai bảo hai tam giác bằng nhau nên gấp thế nào cũng khít.', 'In class Mai folds a rectangular sheet along its diagonal. Mai says the two triangles are equal, so any fold must shut.'),
        figure: { svg: figFoldHook, alt: q('Tờ giấy hình chữ nhật kẻ đường chéo nét đứt màu cam, hỏi gấp theo đường đó có khít không.', 'A rectangular sheet with an orange dashed diagonal, asking whether folding along it fits shut.'), caption: q('Gấp theo đường chéo có khít không?', 'Does folding the diagonal fit shut?') },
        prompt: q('Hai nửa giấy của Mai có đè khít nhau không?', 'Do Mai’s two halves land exactly on each other?'),
        options: [
          { text: q('Không, có phần góc thò ra ngoài', 'No, one corner sticks past the edge') },
          { text: q('Có, vì hai tam giác bằng nhau', 'Yes, the two triangles are equal') },
          { text: q('Có, vì giấy mỏng dễ ép cho khít', 'Yes, thin paper presses down flat') }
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
            figure: { svg: picThree, alt: q('Một chữ nhật to, một tam giác đều vừa, một hình vuông nhỏ.', 'A big rectangle, a medium equilateral triangle, a small square.') },
            options: [
              choice(q('Hình vuông', 'The square'), q('Đúng: vuông 4, tam giác đều 3, chữ nhật 2.', 'Right: square 4, equilateral triangle 3, rectangle 2.'), true),
              choice(q('Tam giác đều', 'The equilateral triangle'), q('Tam giác đều có 3 đường đối xứng, nhưng vẫn còn hình có nhiều đường hơn nữa.', 'An equilateral triangle has 3 lines of symmetry, but another shape has even more.')),
              choice(q('Hình chữ nhật', 'The rectangle'), q('Chữ nhật chỉ có 2 đường thôi.', 'A rectangle has only 2 lines.'))
            ],
            explain: q('Đếm đường gấp khít, đừng nhìn hình to hay nhỏ.', 'Count the folds that shut, ignore the size.') }) },
          { type: 'chain', title: q('Còn mấy hình kia thì sao?', 'What about the other shapes?'), items: [
            { svg: picTriIso, alt: q('Tam giác cân có 1 đường xanh đứng; hai đường đỏ qua hai đỉnh đáy thì gấp không khít.', 'An isosceles triangle with 1 green upright line; two red lines through the base corners do not fold shut.'), text: q('Tam giác cân có đúng 1 đường.', 'An isosceles triangle has exactly 1 line.') },
            { svg: picPara, alt: q('Hình bình hành với 4 đường đỏ đứt, không đường nào gấp khít.', 'A parallelogram with 4 red dashed lines, none of which folds shut.'), text: q('Hình bình hành: không đường nào.', 'A plain parallelogram: none at all.') },
            { svg: picLetters, alt: q('Chữ A, chữ V, chữ M, mỗi chữ có một đường kẻ dọc.', 'Letters A, V and M, each with one vertical line.'), text: q('Chữ A, V, M: mỗi chữ 1 đường.', 'Letters A, V, M: 1 line each.') },
            { svg: picEight, alt: q('Số 8 vẽ bằng hai vòng tròn bằng nhau, có 2 đường kẻ.', 'The digit 8 drawn as two equal loops, with 2 lines.'), text: q('Số 8 viết khối có 2 đường.', 'A block-digit 8 has 2 lines.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hình to thì nhiều đường đối xứng.”** Sai. Phóng to một hình thì số đường vẫn giữ nguyên.', '“**Bigger shapes have more lines**.” No. Enlarge a shape and its count stays the same.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia đôi bằng nhau là đối xứng.”** Chưa chắc. Con phải gấp thử xem hai nửa có khít không.', '“**Equal halves mean symmetry**.” Not always. Fold it and see whether the halves match.') },
          { type: 'chain', title: q('Tìm nửa còn lại', 'Find the missing half'), items: [
            { svg: picMirrorHalf, alt: q('Lưới 6 cột 4 hàng, nửa trái có 4 ô tô tím, nửa phải 4 ô viền vàng nét đứt.', 'A 6 by 4 grid, four purple cells on the left, four dashed yellow cells on the right.'), text: q('Đếm ô, rồi tô đúng số ô bên kia.', 'Count the cells, then fill the same number across.') },
            { svg: picMirrorFull, alt: q('Cùng lưới ấy nhưng cả hai nửa đều đã tô, mũi tên cong chỉ chiều gấp thử.', 'The same grid with both halves filled; a curved arrow shows the test fold.'), text: q('Tô xong, gấp thử theo đường kẻ.', 'When done, test it by folding on the line.') }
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
            { svg: picCube, alt: q('Khối lập phương vẽ nghiêng, bên cạnh ghi 6 mặt vuông.', 'A cube drawn tilted, with the note 6 square faces.'), text: q('Xúc xắc: 6 mặt đều hình vuông.', 'A die has 6 square faces.') },
            { svg: picCuboid, alt: q('Khối hộp chữ nhật vẽ nghiêng, dựng đứng.', 'A cuboid drawn tilted, standing upright.'), text: q('Hộp sữa: khối hộp chữ nhật, 6 mặt.', 'A milk carton: cuboid, 6 faces.') },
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
          { type: 'callout', kind: 'real', text: q('Cánh bướm, chiếc lá, con diều đều có đường đối xứng. Khi cắt giấy, con dùng kéo đầu tròn và có người lớn ở bên.', 'Butterflies, leaves and kites all have lines of symmetry. When you cut paper, use round-tipped scissors with an adult nearby.') }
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
          { svg: picMirrorHalf, alt: q('Lưới ô, nửa trái đã tô tím, nửa phải viền nét đứt chờ tô.', 'A grid: purple cells on the left, dashed cells to fill on the right.'), text: q('Đếm ô rồi tô.', 'Count cells, then fill.') },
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
          question('p-diag', 'mcq', 'explain', q('Hình vuông gấp theo đường chéo thì khít. Hình chữ nhật dài gấp theo đường chéo lại không khít. Vì sao?', 'A square folds shut along its diagonal. A long rectangle does not. Why?'), {
            figure: { svg: figDiagPair, alt: q('Hình vuông và hình chữ nhật cùng gấp theo đường chéo.', 'A square and a rectangle, each folded along a diagonal.') },
            options: [
              choice(q('Vì chiều dài khác chiều rộng', 'Because its length and width differ'), q('Đúng. Khi gấp, cạnh dài nằm lên cạnh ngắn nên một góc thò ra.', 'Yes. The long side lands on the short side, so a corner sticks out.'), true),
              choice(q('Vì hai tam giác không bằng nhau', 'Because the two triangles differ'), q('Hai tam giác đó bằng nhau, nhưng gấp lại vẫn chưa khít.', 'The two triangles are equal, yet the fold still misses.')),
              choice(q('Vì nó to hơn hình vuông nhiều', 'Because it is bigger than the square'), q('To hay nhỏ không làm đổi việc gấp có khít không.', 'Big or small does not change whether the fold shuts.'))
            ],
            explain: q('Gấp theo đường chéo thì hai cạnh kề nhau phải nằm chồng lên nhau. Hình vuông có hai cạnh ấy bằng nhau, hình chữ nhật dài thì không.', 'A diagonal fold puts two neighbouring sides on each other. In a square they are equal; in a long rectangle they are not.') }),

          question('p-error', 'mcq', 'find-error', q('Gấp đôi tờ giấy, Sơn vẽ nửa chiếc lá như trong hình rồi cắt. Mở ra, Sơn được hai mảnh rời nhau. Sơn sai ở đâu?', 'Son folds a sheet in half, draws half a leaf as in the picture and cuts it out. It opens into two loose pieces. What went wrong?'), {
            options: [
              choice(q('Vẽ nửa lá không chạm vào nếp gấp', 'The half leaf never touches the fold'), q('Đúng. Chỗ nếp gấp giữ cho hai nửa dính liền nhau.', 'Yes. The fold is what keeps the two halves joined.'), true),
              choice(q('Vẽ nửa lá quá nhỏ so với tờ giấy', 'The half leaf is small for the sheet'), q('Lá nhỏ mà vẽ đúng chỗ thì mở ra vẫn liền một chiếc.', 'A small leaf drawn in the right place still opens as one.')),
              choice(q('Cắt qua cả hai lớp giấy cùng lúc', 'Both layers were cut at the same time'), q('Phải cắt cả hai lớp thì hai nửa mới giống nhau.', 'You must cut both layers so the halves match.'))
            ],
            explain: q('Hai nửa chiếc lá chỉ nối với nhau ở nếp gấp. Cạnh giữa của lá phải nằm đúng trên nếp gấp.', 'The two halves of the leaf are joined only at the fold. The middle edge of the leaf must lie on the fold.') }),

          question('p-size', 'mcq', 'what-if', q('Kéo dài hình vuông ra thành hình chữ nhật. Số đường đối xứng thay đổi thế nào?', 'Stretch a square into a rectangle. How does the number of lines of symmetry change?'), {
            figure: { svg: figStretch, alt: q('Hình vuông được kéo dài thành hình chữ nhật.', 'A square stretched into a rectangle.') },
            options: [
              choice(q('Còn 2 đường', 'Only 2 are left'), q('Đúng. Hai đường chéo không còn gấp khít nữa.', 'Yes. The two diagonals no longer fold shut.'), true),
              choice(q('Vẫn 4 đường', 'It stays at 4'), q('Con thử gấp hình chữ nhật theo đường chéo xem có khít không.', 'Try folding the rectangle along a diagonal. Does it shut?')),
              choice(q('Lên 6 đường', 'It goes up to 6'), q('Hình dài ra không làm có thêm đường gấp khít.', 'A longer shape does not gain new folds.'))
            ],
            explain: q('Dạng hình đổi thì số đường đối xứng đổi: hình vuông có 4, hình chữ nhật có 2.', 'When the shape changes, the count changes: a square has 4, a rectangle has 2.') }),

          question('p-many', 'multi', 'real-world', q('Minh có những tờ giấy hình chữ nhật dài. Chọn mọi cách làm để khi mở ra, tờ giấy hoặc hình cắt được có đường đối xứng.', 'Minh has long rectangular sheets. Choose every way that gives a sheet or cutout with a line of symmetry once it is opened.'), {
            options: [
              choice(q('Gấp đôi giấy, cắt nửa cái cây ở nếp gấp', 'Fold in half, cut half a tree on the fold'), q('Đúng. Hai nửa cái cây giống hệt nhau.', 'Yes. The two halves of the tree are exactly alike.'), true),
              choice(q('Gấp đôi giấy, bấm một lỗ xuyên hai lớp', 'Fold in half, punch through both layers'), q('Đúng. Mở ra có hai lỗ cách đều nếp gấp.', 'Yes. It opens with two holes the same distance from the fold.'), true),
              choice(q('Gấp đôi giấy, cắt một góc xuyên hai lớp', 'Fold in half, cut a corner off both layers'), q('Đúng. Hai bên nếp gấp mất đi hai phần giống nhau.', 'Yes. Both sides of the fold lose matching parts.'), true),
              choice(q('Gấp đôi giấy, mở ra rồi mới cắt một góc', 'Fold in half, open it, then cut one corner'), q('Giấy đã mở nên chỉ một góc bị cắt, hai bên khác nhau.', 'The sheet is open, so only one corner is cut and the sides differ.')),
              choice(q('Gấp đôi giấy, mở ra rồi bấm lỗ ở một góc', 'Fold in half, open it, punch near a corner'), q('Chỉ một góc có lỗ, gấp lại thì không khớp.', 'Only one corner has a hole, so the two sides do not match.'))
            ],
            explain: q('Cắt hay bấm lúc giấy còn gấp thì cả hai lớp giống nhau. Mở ra, nếp gấp là đường đối xứng.', 'Cut or punch while the sheet is folded and both layers match. Opened, the fold is a line of symmetry.') }),

          question('p-total', 'numeric', 'compute', q('Lan kẻ hết các đường đối xứng của một hình vuông, một hình chữ nhật dài và một tam giác đều. Lan kẻ tất cả bao nhiêu đường?', 'Lan draws every line of symmetry of a square, a long rectangle and an equilateral triangle. How many lines does Lan draw in all?'), {
            answer: 9, tolerance: 0,
            commonErrors: [
              { value: 8, feedback: q('Con đếm lại các đường của tam giác đều.', 'Count the equilateral triangle’s lines again.') },
              { value: 11, feedback: q('Đường chéo của hình chữ nhật dài gấp không khít, con bỏ ra nhé.', 'The diagonals of a long rectangle do not fold shut, so leave them out.') }
            ],
            wrongFeedback: q('Đếm riêng từng hình, rồi cộng ba số lại.', 'Count each shape on its own, then add the three numbers.'),
            explain: q('4 + 2 + 3 = 9 đường.', '4 + 2 + 3 = 9 lines.') }),

          question('p-solid', 'classify', 'real-world', q('Ghép mỗi đồ vật vào đúng khối.', 'Put each object in the right block.'), {
            buckets: [
              { id: 'cube', label: q('khối lập phương', 'cube') },
              { id: 'cuboid', label: q('khối hộp chữ nhật', 'cuboid') },
              { id: 'cylinder', label: q('khối trụ', 'cylinder') },
              { id: 'sphere', label: q('khối cầu', 'sphere') }
            ],
            items: [
              { text: q('Xúc xắc', 'A die'), bucket: 'cube', feedback: q('Xúc xắc có 6 mặt đều là hình vuông.', 'A die has 6 square faces.') },
              { text: q('Hộp sữa', 'A milk carton'), bucket: 'cuboid', feedback: q('Hộp sữa cao hơn ngang: khối hộp chữ nhật.', 'It is taller than wide: a cuboid.') },
              { text: q('Lon nước', 'A drink can'), bucket: 'cylinder', feedback: q('Lon có hai đáy tròn và một mặt cong.', 'A can has two round ends and a curved side.') },
              { text: q('Quả bóng', 'A ball'), bucket: 'sphere', feedback: q('Bóng tròn xoe, chỉ có mặt cong.', 'A ball is round with one curved surface.') },
              { text: q('Viên bi', 'A marble'), bucket: 'sphere', feedback: q('Viên bi nhỏ nhưng vẫn là khối cầu.', 'A marble is small but still a sphere.') },
              { text: q('Hộp bút', 'A pencil case'), bucket: 'cuboid', feedback: q('Hộp bút dài, các mặt là hình chữ nhật.', 'It is long and its faces are rectangles.') }
            ],
            explain: q('Nhìn hình dạng đồ vật, đừng nhìn nó làm bằng gì.', 'Look at the shape of the thing, not what it is made of.') }),

          question('p-corners', 'numeric', 'compute', q('Con xúc xắc là khối lập phương. Nó có mấy đỉnh?', 'A die is a cube. How many corners (vertices) does it have?'), {
            figure: { svg: picCube, alt: q('Khối lập phương vẽ nghiêng, thấy cả các cạnh khuất nét đứt.', 'A tilted cube with its hidden edges dashed.') },
            answer: 8, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: q('6 là số mặt. Đỉnh là chỗ các cạnh gặp nhau: 4 ở trên, 4 ở dưới.', '6 is the number of faces. Corners are where edges meet: 4 on top, 4 below.') },
              { value: 12, feedback: q('12 là số cạnh. Đếm góc nhọn thôi: 4 ở trên, 4 ở dưới.', '12 is the number of edges. Count only the corners: 4 on top, 4 below.') }
            ],
            wrongFeedback: q('Đếm 4 đỉnh của mặt trên rồi 4 đỉnh của mặt dưới.', 'Count the 4 corners of the top face, then the 4 of the bottom.'),
            explain: q('4 + 4 = 8 đỉnh. Khối lập phương có 8 đỉnh, 12 cạnh, 6 mặt.', '4 + 4 = 8 corners. A cube has 8 corners, 12 edges and 6 faces.') }),

          question('p-grid', 'mcq', 'connect', q('Nối bài diện tích: nửa bên trái đường kẻ đã tô như trong hình. Tô nốt nửa bên phải cho đối xứng thì cả hình rộng mấy ô vuông?', 'Linking area: the left half is coloured as shown. Colour the right half to match. How many squares is the whole shape?'), {
            figure: { svg: picGridArea, alt: q('Lưới 6 cột 4 hàng, đường kẻ dọc ở giữa, nửa trái có một số ô tô tím, nửa phải để trống.', 'A 6 by 4 grid with a line down the middle, some purple squares on the left, the right half empty.') },
            options: [
              choice(q('10 ô vuông, vì hai nửa có số ô bằng nhau', '10 squares, as both halves are equal'), q('Đúng! Nửa trái 5 ô nên nửa phải cũng 5 ô, cả hình là 5 + 5 = 10 ô vuông.', 'Right! 5 squares on the left means 5 on the right, so 5 + 5 = 10 squares in all.'), true),
              choice(q('5 ô vuông, vì chỉ tính phần đã tô lúc đầu', '5 squares, counting only the first half'), q('Đó mới là nửa bên trái. Nửa bên phải cũng phải tô.', 'That is only the left half. The right half gets coloured too.')),
              choice(q('15 ô vuông, vì tính thêm một cột ở giữa', '15 squares, with an extra middle column'), q('Đường kẻ nằm trên mép ô, không thêm cột ô nào ở giữa hai nửa.', 'The fold line runs along the cell edge and adds no extra column in the middle.'))
            ],
            explain: q('Hai nửa đối xứng có số ô bằng nhau nên diện tích cả hình gấp đôi một nửa.', 'Symmetrical halves hold equal squares, so the whole area doubles one half.') })
        ]
      },

      apply: {
        intro: q('Đối xứng ở khắp nơi: chữ cái, cánh bướm, hộp sữa trong bếp.', 'Symmetry is everywhere: letters, butterfly wings, the milk carton in your kitchen.'),
        figure: { svg: picLetters, alt: q('Ba chữ A, V, M mỗi chữ có một đường kẻ dọc.', 'Letters A, V and M, each with one vertical line.') },
        questions: [
          question('a-letter', 'mcq', 'real-world', q('Trong các chữ in vẽ bằng nét thẳng dưới đây, chữ nào không có đường đối xứng?', 'Of these letters drawn with straight strokes, which has no line of symmetry?'), {
            options: [
              choice(q('Chữ S', 'The letter S'), q('Đúng! Gấp ngang hay dọc đều lệch, dù xoay nửa vòng thì khớp.', 'Right! It misses on every fold, even though a half turn matches.'), true),
              choice(q('Chữ Y', 'The letter Y'), q('Chữ Y gấp theo đường dọc ở giữa là khít.', 'Y folds shut along its middle vertical line.')),
              choice(q('Chữ W', 'The letter W'), q('Chữ W gấp theo đường dọc ở giữa là khít.', 'W folds shut along its middle vertical line.'))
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

          question('a-stack', 'mcq', 'real-world', q('Hộp quà hình khối lập phương đặt trên bàn. Nam dán giấy màu kín các mặt, chỉ chừa mặt đáy (giả sử). Nam cần mấy miếng giấy vuông?', 'A cube gift box sits on a table. Nam covers every face with coloured paper except the bottom (assumed). How many square sheets are needed?'), {
            options: [
              choice(q('5 miếng', '5 sheets'), q('Đúng. 1 mặt trên và 4 mặt xung quanh.', 'Yes. 1 on top and 4 around the sides.'), true),
              choice(q('4 miếng', '4 sheets'), q('4 miếng mới kín xung quanh. Mặt trên còn trống.', '4 sheets cover the sides. The top is still bare.')),
              choice(q('6 miếng', '6 sheets'), q('6 miếng là dán cả mặt đáy. Nam chừa mặt đáy mà.', '6 sheets would cover the bottom too, but Nam leaves it out.'))
            ],
            explain: q('Khối lập phương có 6 mặt vuông. Chừa mặt đáy thì còn 5 mặt cần dán.', 'A cube has 6 square faces. Leave out the bottom and 5 faces are left to cover.') }),

          question('a-cut', 'mcq', 'what-if', q('Gấp đôi tờ giấy, vẽ nửa ngôi sao có cạnh giữa nằm trên nếp gấp. Cắt theo nét vẽ rồi mở ra, con được gì?', 'Fold a sheet in half and draw half a star with its middle edge on the fold. Cut along the line and open it. What do you get?'), {
            figure: { svg: figHalfStar, alt: q('Tờ giấy gấp đôi, nửa ngôi sao vẽ dính nếp gấp.', 'A sheet folded in half with half a star drawn on the fold.') },
            options: [
              choice(q('Một ngôi sao có nếp gấp ở giữa', 'One star with the fold in the middle'), q('Đúng! Hai nửa là ảnh gương của nhau.', 'Yes! The halves mirror each other.'), true),
              choice(q('Hai nửa ngôi sao rời hẳn nhau', 'Two half stars that come apart'), q('Nửa ngôi sao dính vào nếp gấp nên mở ra vẫn liền.', 'The half star sits on the fold, so it opens in one piece.')),
              choice(q('Một ngôi sao có hai nửa khác nhau', 'One star whose halves do not match'), q('Hai nửa cắt từ giấy gấp thì luôn giống nhau.', 'Two halves from folded paper are always the same.'))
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
          { id: 'r-grid', front: q('Trên lưới ô, tìm nửa còn lại bằng cách nào?', 'How do you find the missing half on a grid?'), back: q('Đếm ô cách đường kẻ rồi tô số ô bằng nhau ở bên kia.', 'Count cells from the line, then fill the same number on the far side.'), figure: { svg: picMirrorHalf, alt: q('Lưới ô, nửa phải viền nét đứt chờ tô.', 'A grid with dashed cells to fill on the right.') } },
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"44\" y=\"34\" width=\"186\" height=\"152\" rx=\"6\" fill=\"#e0e7ff\" stroke=\"#6d28d9\" stroke-width=\"3\"/><line x1=\"44\" y1=\"24\" x2=\"44\" y2=\"196\" stroke=\"#15803d\" stroke-width=\"5\" stroke-dasharray=\"9 6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"104\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#15803d\">nếp gấp</text><text class=\"en\" x=\"56\" y=\"130\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">fold</text></g><path d=\"M180,58 C142,84 142,136 180,162 L180,58 Z\" fill=\"#bbf7d0\" stroke=\"#dc2626\" stroke-width=\"3.5\" stroke-dasharray=\"7 5\"/><circle cx=\"318\" cy=\"110\" r=\"30\" fill=\"#ea580c\"/><text x=\"318\" y=\"122\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Tờ giấy gấp đôi, nếp gấp ở mép trái, nửa chiếc lá vẽ gần mép phải.",
    "en": "A sheet folded in half with the fold on the left; half a leaf is drawn near the right edge."
   }
  },
  "p-total": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"26\" y=\"32\" width=\"88\" height=\"88\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"142\" y=\"46\" width=\"112\" height=\"60\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"328,36 280,119.1 376,119.1\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><circle cx=\"200\" cy=\"172\" r=\"28\" fill=\"#ea580c\"/><text x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"800\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Một hình vuông, một hình chữ nhật và một tam giác đều.",
    "en": "A square, a rectangle and an equilateral triangle."
   }
  },
  "a-letter": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"16\" y=\"34\" width=\"296\" height=\"152\" rx=\"14\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"35.6\" y1=\"70.4\" x2=\"66\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"96.4\" y1=\"70.4\" x2=\"66\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"110\" x2=\"66\" y2=\"149.6\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"125.6\" y1=\"70.4\" x2=\"144.8\" y2=\"149.6\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"144.8\" y1=\"149.6\" x2=\"164\" y2=\"101.4\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"164\" y1=\"101.4\" x2=\"183.2\" y2=\"149.6\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"183.2\" y1=\"149.6\" x2=\"202.4\" y2=\"70.4\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"233.2\" y1=\"70.4\" x2=\"290.8\" y2=\"70.4\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"233.2\" y1=\"70.4\" x2=\"233.2\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"233.2\" y1=\"110\" x2=\"290.8\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"290.8\" y1=\"110\" x2=\"290.8\" y2=\"149.6\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"233.2\" y1=\"149.6\" x2=\"290.8\" y2=\"149.6\" stroke=\"#1e293b\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"354\" cy=\"110\" r=\"28\" fill=\"#ea580c\"/><text x=\"354\" y=\"122\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"800\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Ba chữ in nét thẳng Y, W, S.",
    "en": "Three straight-stroke letters Y, W and S."
   }
  }
 },
 "prompts": {
  "p-error": "Gấp đôi tờ giấy, Sơn vẽ nửa chiếc lá như trong hình rồi cắt. Mở ra, Sơn được hai mảnh rời nhau. Sơn sai ở đâu?"
 },
 "optionPics": {
  "a-letter": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"64\" y1=\"24\" x2=\"136\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"24\" x2=\"64\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"70\" x2=\"136\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"136\" y1=\"70\" x2=\"136\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"116\" x2=\"136\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
    "alt": {
     "vi": "Chữ S vẽ bằng nét thẳng",
     "en": "Straight-stroke letter S"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"62\" y1=\"24\" x2=\"100\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"24\" x2=\"100\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
    "alt": {
     "vi": "Chữ Y vẽ bằng nét thẳng",
     "en": "Straight-stroke letter Y"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"52\" y1=\"24\" x2=\"76\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"76\" y1=\"116\" x2=\"100\" y2=\"60\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"60\" x2=\"124\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"124\" y1=\"116\" x2=\"148\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
    "alt": {
     "vi": "Chữ W vẽ bằng nét thẳng",
     "en": "Straight-stroke letter W"
    }
   }
  ]
 },
 "cards": {
  "r-stack": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"56\" y=\"46\" width=\"74\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><rect x=\"56\" y=\"96\" width=\"74\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"152\" cy=\"52\" r=\"16\" fill=\"#16a34a\"/><polyline points=\"144.8,52 150.4,58.08 159.68,46.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"272\" cy=\"120\" r=\"28\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"308\" cy=\"74\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"352\" cy=\"52\" r=\"16\" fill=\"#dc2626\"/><line x1=\"346\" y1=\"46\" x2=\"358\" y2=\"58\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"358\" y1=\"46\" x2=\"346\" y2=\"58\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Xếp được</text><text class=\"en\" x=\"104\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Stacks</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lăn mất</text><text class=\"en\" x=\"296\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Rolls</text></g></svg>",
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
     "vi": "Xếp mỗi chữ cái vẽ bằng nét thẳng vào đúng nhóm: có đường đối xứng hay không có đường đối xứng.",
     "en": "Sort each straight-stroke letter into whether it has a line of symmetry or not."
    },
    "explain": {
     "vi": "Chữ H và chữ T gấp đôi theo đường thẳng đứng thì hai nửa trùng khít; chữ F và chữ N gấp đường nào cũng lệch.",
     "en": "Letters H and T fold shut along a vertical line; letters F and N miss on every fold."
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
       "vi": "Chữ in H",
       "en": "Letter H"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"64\" y1=\"24\" x2=\"64\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"136\" y1=\"24\" x2=\"136\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"70\" x2=\"136\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Chữ H vẽ bằng nét thẳng",
       "en": "Straight-stroke letter H"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Gấp chữ H theo đường dọc giữa hoặc đường ngang giữa thì hai nửa đều khít nhau.",
       "en": "Folding letter H vertically or horizontally matches both halves."
      }
     },
     {
      "text": {
       "vi": "Chữ in F",
       "en": "Letter F"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"68\" y1=\"24\" x2=\"68\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"68\" y1=\"24\" x2=\"136\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"68\" y1=\"68\" x2=\"124\" y2=\"68\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Chữ F vẽ bằng nét thẳng",
       "en": "Straight-stroke letter F"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Chữ F có hai gạch ngang chỉ chĩa sang phải nên gấp đường nào cũng lệch.",
       "en": "Letter F has bars pointing only right, so every fold misses."
      }
     },
     {
      "text": {
       "vi": "Chữ in T",
       "en": "Letter T"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"60\" y1=\"24\" x2=\"140\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"24\" x2=\"100\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Chữ T vẽ bằng nét thẳng",
       "en": "Straight-stroke letter T"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Gấp chữ T theo nét thẳng đứng ở giữa thì hai nửa trái phải đè khít nhau.",
       "en": "Folding letter T down the middle vertical line matches both halves."
      }
     },
     {
      "text": {
       "vi": "Chữ in N",
       "en": "Letter N"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"64\" y1=\"116\" x2=\"64\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"24\" x2=\"136\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"136\" y1=\"116\" x2=\"136\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Chữ N vẽ bằng nét thẳng",
       "en": "Straight-stroke letter N"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Nét chéo của chữ N chạy từ góc trên trái xuống góc dưới phải nên gấp theo đường nào cũng lệch.",
       "en": "The diagonal of letter N runs top-left to bottom-right, so every fold misses."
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
   "vi": "Con xếp hộp sữa, lon nước và quả bóng thành một chồng cao. Con đặt thứ tự thế nào từ dưới lên? Vì sao?",
   "en": "You stack a milk carton, a drink can and a ball into one tall tower. What order do you use from the bottom up? Why?"
  },
  "points": [
   {
    "vi": "Quả bóng ở trên cùng, vì nó không có mặt phẳng để đỡ vật khác.",
    "en": "The ball goes on top, because it has no flat face to hold anything."
   },
   {
    "vi": "Hộp sữa và lon nước ở dưới, vì chúng có mặt phẳng; lon phải dựng đứng.",
    "en": "The carton and the can go below, because they have flat faces; the can must stand upright."
   }
  ],
  "model": {
   "vi": "Con đặt hộp sữa dưới cùng vì mặt đáy phẳng và rộng. Lon nước dựng đứng ở giữa, hai đáy phẳng. Quả bóng ở trên cùng, phải giữ nhẹ vì nó dễ lăn.",
   "en": "I put the carton at the bottom because its base is flat and wide. The can stands upright in the middle on its flat ends. The ball goes on top, held gently because it rolls easily."
  },
  "explain": {
   "vi": "Mặt phẳng thì đỡ được vật khác, mặt cong thì dễ lăn.",
   "en": "Flat faces can hold things up; curved faces roll."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"20\" y=\"172\" width=\"360\" height=\"14\" rx=\"5\" fill=\"#d6a56b\" stroke=\"#92400e\" stroke-width=\"2.5\"/><polygon points=\"48,70 110,70 132,48 70,48\" fill=\"#ddd6fe\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"110,70 132,48 132,150 110,172\" fill=\"#c7d2fe\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"48,70 110,70 110,172 48,172\" fill=\"#ede9fe\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><path d=\"M172,86 L172,162 A30,10 0 0 0 232,162 L232,86 Z\" fill=\"#fed7aa\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><ellipse cx=\"202\" cy=\"86\" rx=\"30\" ry=\"10\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><circle cx=\"322\" cy=\"131\" r=\"40\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><path d=\"M283,131 A39,13 0 0 0 361,131\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/></svg>",
   "alt": {
    "vi": "Hộp sữa, lon nước và quả bóng đặt rời nhau trên bàn.",
    "en": "A milk carton, a drink can and a ball set apart on a table."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */

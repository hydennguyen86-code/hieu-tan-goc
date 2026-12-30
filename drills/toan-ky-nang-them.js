/* Luyện thêm kỹ năng Toán 3 và Toán 7: 17 kỹ năng còn ít câu, mỗi kỹ năng 4 câu mới (68 câu).
 * Câu do Gemini soạn, Claude giải lại và sửa (bản chốt: "Gemini sua tieng Viet/cau-hoi-ky-nang/cau-hoi-chot.md", ngoài repo).
 * Câu "điền số" của bản soạn được đổi thành trắc nghiệm: đáp án đúng, các đáp án sai hay gặp, thêm một lỗi hay gặp nữa.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan7-skills.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kỹ năng một nhóm.
 * Gắn kỹ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-ky-nang.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', FILL = '#e0f2fe', WATER = '#bae6fd';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- vẽ hình (chuỗi SVG) ---------- */
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function line(x1, y1, x2, y2, opt) {
    opt = opt || {};
    return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function text(x, y, s, opt) {
    opt = opt || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 22) + '" font-weight="' + (opt.weight || 700) +
      '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + esc(s) + '</text>';
  }
  function poly(pts, opt) {
    opt = opt || {};
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + (opt.fill || 'none') + '" stroke="' + (opt.color || INK) +
      '" stroke-width="' + (opt.w || 3) + '" stroke-linejoin="round"/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function ring(x, y, r, opt) {
    opt = opt || {};
    return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (opt.fill || 'none') + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"/>';
  }
  /** Điểm cách (cx, cy) một khoảng r theo góc deg (độ, ngược chiều kim đồng hồ, 0° là bên phải). */
  function pt(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  function arc(cx, cy, r, a0, a1, opt) {
    opt = opt || {};
    var p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1), big = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + big + ' 0 ' + f(p1[0]) + ' ' + f(p1[1]) + '" fill="none" stroke="' + (opt.color || BLUE) +
      '" stroke-width="' + (opt.w || 3) + '"/>';
  }
  function svg(w, h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  /** Các tia chung gốc O. rays: [[góc, nhãn], ...]; lines: cặp tia thẳng hàng; arcs: [[a0, a1, nhãn, r]]. */
  function rays(spec, altVi, altEn) {
    var cx = spec.cx || 220, cy = spec.cy || 170, R = spec.r || 130, s = '';
    (spec.arcs || []).forEach(function (a) {
      var r = a[3] || 44;
      s += arc(cx, cy, r, a[0], a[1], { color: a[4] || BLUE });
      if (a[2]) { var m = pt(cx, cy, r + 26, (a[0] + a[1]) / 2); s += text(m[0], m[1] + 8, a[2], { size: 21, color: a[4] || BLUE }); }
    });
    spec.rays.forEach(function (r) {
      var p = pt(cx, cy, R, r[0]);
      s += line(cx, cy, p[0], p[1], { dash: r[2] });
      var q2 = pt(cx, cy, R + 20, r[0]);
      if (r[1]) s += text(q2[0], q2[1] + 8, r[1], { italic: true, size: 24 });
    });
    s += dot(cx, cy, 5) + text(cx + (spec.oDx || -6), cy + (spec.oDy || 30), 'O', { size: 22 });
    return svg(spec.w || 440, spec.h || 340, s, altVi, altEn);
  }

  /** Trục số: from..to, nhãn ở mỗi số nguyên; extra: [[giá trị, nhãn]] vạch phụ. */
  function numberLine(from, to, extra, altVi, altEn, unit) {
    var W = 460, x0 = 40, x1 = W - 40, y = 70, s = '';
    function X(v) { return x0 + (v - from) * (x1 - x0) / (to - from); }
    s += line(x0 - 20, y, x1 + 22, y) + poly([[x1 + 26, y], [x1 + 12, y - 8], [x1 + 12, y + 8]], { fill: INK, w: 1 });
    for (var v = from; v <= to; v++) { s += line(X(v), y - 10, X(v), y + 10); s += text(X(v), y + 40, String(v).replace('-', '−') + (unit || '')); }
    (extra || []).forEach(function (e) { s += line(X(e[0]), y - 7, X(e[0]), y + 7, { w: 2, color: SOFT }); s += text(X(e[0]), y - 18, e[1], { size: 18, color: SOFT }); });
    return svg(W, 130, s, altVi, altEn);
  }

  /** Biểu đồ đoạn thẳng. labels: nhãn trục ngang; vals: giá trị; ymin, ymax, step: trục đứng. */
  function lineChart(labels, vals, ymin, ymax, step, altVi, altEn) {
    var W = 420, H = 300, x0 = 58, x1 = W - 14, y0 = H - 46, y1 = 40, s = '';
    function Y(v) { return y0 - (v - ymin) * (y0 - y1) / (ymax - ymin); }
    var dx = (x1 - x0) / labels.length;
    for (var v = ymin; v <= ymax + 1e-9; v += step) {
      s += line(x0, Y(v), x1, Y(v), { w: 1, color: '#cbd5e1' });
      s += text(x0 - 8, Y(v) + 7, String(v), { anchor: 'end', size: 19, color: SOFT });
    }
    s += line(x0, y0, x1, y0, { w: 2 }) + line(x0, y0, x0, y1 - 6, { w: 2 });
    var P = vals.map(function (v, i) { return [x0 + dx * (i + 0.5), Y(v)]; });
    for (var i = 1; i < P.length; i++) s += line(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], { color: BLUE, w: 4 });
    P.forEach(function (p, i) {
      s += dot(p[0], p[1], 6, BLUE) + text(p[0], p[1] - 14, String(vals[i]), { size: 20 });
      s += text(p[0], y0 + 30, labels[i], { size: 19 });
    });
    return svg(W, H, s, altVi, altEn);
  }

  /** Hình chữ nhật có số đo: w, h (đơn vị vẽ), nhãn cạnh dưới và cạnh phải. */
  function rect(x, y, w, h, bottom, right, opt) {
    opt = opt || {};
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (opt.fill || FILL) + '" stroke="' + INK + '" stroke-width="3"/>';
    if (opt.grid) {
      for (var i = 1; i < opt.grid[0]; i++) s += line(x + w * i / opt.grid[0], y, x + w * i / opt.grid[0], y + h, { w: 1.5, color: SOFT });
      for (var j = 1; j < opt.grid[1]; j++) s += line(x, y + h * j / opt.grid[1], x + w, y + h * j / opt.grid[1], { w: 1.5, color: SOFT });
    }
    if (bottom) s += text(x + w / 2, y + h + 32, bottom, { size: opt.size });
    if (right) s += text(x + w + 12, y + h / 2 + 8, right, { anchor: 'start', size: opt.size });
    return s;
  }

  /* Tam giác: tâm đường tròn nội tiếp, ngoại tiếp, chân đường vuông góc. */
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function incenter(A, B, C) {
    var a = dist(B, C), b = dist(A, C), c = dist(A, B), s = a + b + c;
    return [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s];
  }
  function circumcenter(A, B, C) {
    var d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    var a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = C[0] * C[0] + C[1] * C[1];
    return [(a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d, (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d];
  }
  function foot(P, A, B) {
    var dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy);
    return [A[0] + t * dx, A[1] + t * dy];
  }
  function mid(A, B) { return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; }
  /** Nhãn đỉnh đặt ra xa trọng tâm. */
  function vlabel(P, G, s) { var dx = P[0] - G[0], dy = P[1] - G[1], k = 24 / Math.hypot(dx, dy); return text(P[0] + dx * k, P[1] + dy * k + 8, s, { size: 24 }); }
  function tri(A, B, C, names, opt) {
    opt = opt || {};
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    return poly([A, B, C], { fill: opt.fill || 'none' }) + vlabel(A, G, names[0]) + vlabel(B, G, names[1]) + vlabel(C, G, names[2]);
  }

  /* Hình khối vẽ phối cảnh: (x, y, z) -> màn hình. x sang phải, y lên trên, z ra sau. */
  function proj(ox, oy) { return function (p) { return [ox + p[0] + p[2] * 0.5, oy - p[1] - p[2] * 0.38]; }; }
  function edges(P, list, dashed) { return list.map(function (e) { var a = P(e[0]), b = P(e[1]); return line(a[0], a[1], b[0], b[1], { dash: dashed }); }).join(''); }
  /** Hình hộp dài a, cao b, sâu c. */
  function box(ox, oy, a, b, c) {
    var P = proj(ox, oy), v = [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]];
    function E(i, j) { return [v[i], v[j]]; }
    return {
      P: P, v: v,
      draw: edges(P, [E(0, 1), E(1, 2), E(2, 3), E(3, 0), E(1, 5), E(5, 6), E(6, 7), E(7, 3), E(2, 6)]) + edges(P, [E(0, 4), E(4, 5), E(4, 7)], true)
    };
  }
  /** Lăng trụ đứng: đáy (x, z) nằm dưới, cao h. hidden: chỉ số các cạnh đáy dưới và cạnh bên bị khuất. */
  function prism(ox, oy, base, h, hidden) {
    var P = proj(ox, oy), n = base.length, s = '';
    var lo = base.map(function (b) { return [b[0], 0, b[1]]; }), hi = base.map(function (b) { return [b[0], h, b[1]]; });
    for (var i = 0; i < n; i++) {
      var j = (i + 1) % n;
      s += edges(P, [[lo[i], lo[j]]], hidden.bottom.indexOf(i) >= 0);
      s += edges(P, [[hi[i], hi[j]]]);
      s += edges(P, [[lo[i], hi[i]]], hidden.side.indexOf(i) >= 0);
    }
    return { P: P, lo: lo, hi: hi, draw: s };
  }
  function at(P, p, s, dx, dy, opt) { var q2 = P(p); return text(q2[0] + (dx || 0), q2[1] + (dy || 0), s, opt); }

  /** Tờ lịch một tháng: tiêu đề, ô ngày (mảng 35 ô, '' là ô trống). */
  function calendar(x, y, title, cells, cw) {
    cw = cw || 52;
    var days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + (cw * 7) + '" height="' + (34 + 30 + cw * 0.7 * 5) + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + (cw * 7) + '" height="34" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>';
    s += text(x + cw * 3.5, y + 26, title, { size: 24 });
    days.forEach(function (d, i) { s += text(x + cw * (i + 0.5), y + 57, d, { size: 20, color: i === 6 ? '#dc2626' : SOFT }); });
    for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) {
      var cy = y + 64 + r * cw * 0.7;
      s += '<rect x="' + (x + c * cw + 3) + '" y="' + (cy + 3) + '" width="' + (cw - 6) + '" height="' + (cw * 0.7 - 6) + '" rx="4" fill="#f1f5f9"/>';
      var v = cells[r * 7 + c];
      if (v) s += text(x + cw * (c + 0.5), cy + cw * 0.48, v, { size: 23 });
    }
    return s;
  }

  var FIG = {};

  /* ============ Hình của từng câu ============ */
  (function () {
    var s = '<path d="M60 90 L380 90 L350 250 L90 250 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i < 12; i++) { var r = Math.floor(i / 6), c = i % 6; s += ring(105 + c * 46 + r * 14, 138 + r * 56, 20, { fill: '#86efac', color: '#15803d' }); }
    FIG['fr-of-g4'] = svg(440, 280, s, 'Một rổ có 12 quả ổi.', 'A basket with 12 guavas.');
  })();
  (function () {
    var cells = []; for (var i = 0; i < 35; i++) cells.push(i === 4 ? '1' : '');
    FIG['ck-cal-g2'] = svg(380, 300, calendar(8, 8, 'Tháng 5', cells), 'Tờ lịch tháng 5: ngày 1 ở cột Thứ Sáu, các ô khác để trống.', 'A May calendar: the 1st is under Friday, the other boxes are blank.');
  })();
  (function () {
    var s = '', u = 80, x0 = 90;
    s += text(40, 72, 'A', { size: 26 }) + line(x0, 64, x0 + u, 64, { w: 4, color: BLUE }) + line(x0, 54, x0, 74) + line(x0 + u, 54, x0 + u, 74) + text(x0 + u / 2 + 10, 42, '14 000 kg', { size: 24 });
    s += text(40, 142, 'B', { size: 26 });
    for (var i = 0; i < 3; i++) s += line(x0 + i * u, 134, x0 + (i + 1) * u, 134, { w: 4, color: BLUE }) + line(x0 + i * u, 124, x0 + i * u, 144);
    s += line(x0 + 3 * u, 124, x0 + 3 * u, 144);
    s += '<path d="M' + (x0 + 3 * u + 24) + ' 54 q14 0 14 14 v26 q0 10 12 10 q-12 0 -12 10 v26 q0 14 -14 14" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    s += text(x0 + 3 * u + 58, 112, '? kg', { anchor: 'start', size: 26 });
    FIG['m5-story-g4'] = svg(440, 180, s, 'Sơ đồ đoạn thẳng: kho A một đoạn 14 000 kg, kho B ba đoạn như thế, hỏi cả hai kho.', 'Bar model: store A is one bar of 14,000 kg, store B is three such bars, the total is unknown.');
  })();
  FIG['pa-which-g1'] = svg(420, 250, rect(60, 30, 280, 180, '', '', { grid: [7, 4], fill: '#fef3c7' }), 'Nền phòng bếp hình chữ nhật lát kín các viên gạch vuông.', 'A rectangular kitchen floor covered with square tiles.');
  FIG['pa-which-g2'] = svg(420, 260, rect(60, 30, 240, 180, '20 cm', '15 cm', { fill: '#fce7f3', size: 26 }) + rect(84, 54, 192, 132, '', '', { fill: '#fff' }), 'Khung ảnh hình chữ nhật dài 20 cm, rộng 15 cm.', 'A rectangular photo frame 20 cm long and 15 cm wide.');
  FIG['pa-which-g3'] = svg(420, 240, rect(40, 30, 256, 160, '80 cm', '50 cm', { fill: '#fde68a', size: 26 }), 'Mặt bàn hình chữ nhật dài 80 cm, rộng 50 cm.', 'A rectangular tabletop 80 cm long and 50 cm wide.');
  FIG['pa-which-g4'] = svg(460, 220, rect(30, 42, 120, 120, '6 cm', '', { fill: '#fde68a', size: 26 }) +
    rect(190, 82, 180, 80, '9 cm', '4 cm', { fill: '#bfdbfe', size: 26 }), 'Hình vuông cạnh 6 cm và hình chữ nhật dài 9 cm, rộng 4 cm.', 'A square with 6 cm sides and a rectangle 9 cm by 4 cm.');
  (function () {
    var s = '', boxes = [['4 kệ', 60], ['4 ngăn', 165], ['4 hộp', 270], ['4 quyển', 375]];
    boxes.forEach(function (b, i) {
      s += '<rect x="' + (b[1] - 46) + '" y="40" width="92" height="44" rx="10" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>' + text(b[1], 70, b[0], { size: 21 });
      if (i) s += line(boxes[i - 1][1] + 46, 62, b[1] - 50, 62, { color: BLUE }) + text((boxes[i - 1][1] + b[1]) / 2, 112, '× 4', { size: 21, color: BLUE });
    });
    FIG['pow-value-g3'] = svg(436, 130, s, 'Bốn kệ, mỗi kệ 4 ngăn, mỗi ngăn 4 hộp, mỗi hộp 4 quyển sách.', 'Four bookcases, each with 4 shelves, each shelf 4 boxes, each box 4 books.');
  })();
  FIG['real-line-g1'] = numberLine(0, 5, null, 'Trục số có các số 0, 1, 2, 3, 4, 5.', 'A number line with 0, 1, 2, 3, 4, 5.');
  FIG['real-line-g2'] = numberLine(-3, 1, null, 'Trục số có các số −3, −2, −1, 0, 1.', 'A number line with −3, −2, −1, 0, 1.');
  (function () {
    var W = 460, x0 = 34, u = 72, s = '';
    s += '<rect x="20" y="70" width="420" height="50" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>';
    for (var v = 0; v <= 5; v++) { s += line(x0 + v * u, 70, x0 + v * u, 90); s += text(x0 + v * u, 114, v === 5 ? '5 dm' : String(v), { size: 21 }); }
    s += '<rect x="' + x0 + '" y="16" width="190" height="54" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="' + (x0 + 120) + '" y="6" width="170" height="70" rx="12" fill="#e2e8f0" stroke="' + SOFT + '" stroke-width="2"/>' + text(x0 + 205, 52, '?', { size: 30 });
    FIG['real-line-g3'] = svg(W, 130, s, 'Cạnh viên gạch đặt từ vạch 0 trên thước, đầu kia bị che.', 'The tile edge starts at 0 on the ruler; its other end is covered.');
  })();
  FIG['real-line-g4'] = numberLine(0, 4, [[2.5, '2,5']], 'Trục số từ 0 đến 4 có vạch 2,5.', 'A number line from 0 to 4 with a mark at 2.5.');
  FIG['ang-proof-g1'] = rays({ rays: [[180, 'A'], [0, 'B'], [115, 'C'], [295, 'D']], arcs: [[115, 180, '65°'], [295, 360, '?']] },
    'Hai đường thẳng AB và CD cắt nhau tại O, ∠AOC = 65°, ∠BOD chưa biết.', 'Lines AB and CD cross at O; angle AOC is 65 degrees, angle BOD is unknown.');
  FIG['ang-proof-g2'] = rays({ cy: 200, h: 260, rays: [[180, 'x'], [0, 'z'], [108, 'y']], arcs: [[108, 180, '72°'], [0, 108, '?', 56]] },
    'Đường thẳng xz qua O, tia Oy, ∠xOy = 72°, ∠yOz chưa biết.', 'Line xz through O with ray Oy; angle xOy is 72 degrees, angle yOz is unknown.');
  FIG['ang-proof-g3'] = rays({ rays: [[27.5], [152.5], [207.5], [332.5]], arcs: [[27.5, 152.5, '125°'], [152.5, 207.5, '?', 60]], oDy: 40 },
    'Hai thanh tre cắt nhau tại O, góc phía trên 125°, góc kề bên chưa biết.', 'Two bamboo sticks cross at O; the top angle is 125 degrees, the angle next to it is unknown.');
  FIG['ang-proof-g4'] = rays({ rays: [[180, 'x'], [0, 'y'], [45, 'z'], [225, 't']], arcs: [[45, 180, '', 40], [0, 45, '', 56, '#dc2626']] },
    'Hai đường thẳng xy và zt cắt nhau tại O, ∠xOz là góc tù, ∠zOy là góc nhọn.', 'Lines xy and zt cross at O; angle xOz is obtuse and angle zOy is acute.');
  FIG['ang-bisect-g1'] = rays({ cx: 90, cy: 240, w: 420, h: 280, r: 230, rays: [[0, 'x'], [68, 'y'], [34, 'z']], arcs: [[0, 34, '34°', 70], [34, 68, '', 70]] },
    'Tia Oz nằm giữa Ox và Oy, ∠xOz = 34° bằng ∠zOy.', 'Ray Oz lies between Ox and Oy; angle xOz is 34 degrees, equal to angle zOy.');
  FIG['ang-bisect-g2'] = rays({ cx: 150, cy: 170, w: 440, h: 330, r: 140, rays: [[0, 'm'], [100, 'n'], [-50, 't']], arcs: [[0, 100, '100°', 46], [-50, 0, '50°', 62, '#dc2626']] },
    'Góc mOn bằng 100°, tia Ot nằm ngoài góc, ∠mOt = 50°.', 'Angle mOn is 100 degrees; ray Ot is outside it, with angle mOt of 50 degrees.');
  (function () {
    var cx = 220, cy = 250, s = '<path d="M' + cx + ' ' + cy + ' L' + pt(cx, cy, 200, 30).map(f).join(' ') + ' A200 200 0 0 0 ' + pt(cx, cy, 200, 150).map(f).join(' ') + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>';
    s += line(cx, cy, pt(cx, cy, 200, 90)[0], pt(cx, cy, 200, 90)[1], { dash: true });
    s += arc(cx, cy, 60, 30, 150, { color: SOFT }) + text(pt(cx, cy, 82, 50)[0], pt(cx, cy, 82, 50)[1], '120°', { size: 20, color: SOFT });
    s += arc(cx, cy, 100, 90, 150) + text(pt(cx, cy, 124, 120)[0], pt(cx, cy, 124, 120)[1] + 8, '?', { size: 24, color: BLUE });
    FIG['ang-bisect-g3'] = svg(440, 280, s, 'Quạt giấy mở 120°, nếp gấp nét đứt ở giữa, góc giữa nếp gấp và một mép chưa biết.', 'A paper fan open at 120 degrees with a dashed fold in the middle; the angle between the fold and one edge is unknown.');
  })();
  FIG['ang-bisect-g4'] = rays({ cy: 200, h: 250, rays: [[180, 'x'], [0, 'z'], [70, 'y'], [125, 'm', true], [35, 'n', true]], arcs: [[125, 180, '', 46], [70, 125, '', 46], [0, 35, '', 62, '#dc2626'], [35, 70, '', 62, '#dc2626']] },
    'Đường thẳng xz qua O, tia Oy; Om là phân giác ∠xOy, On là phân giác ∠yOz.', 'Line xz through O and ray Oy; Om bisects angle xOy and On bisects angle yOz.');
  FIG['data-line-g1'] = lineChart(['6 giờ', '9 giờ', '12 giờ', '15 giờ', '18 giờ'], [22, 26, 31, 33, 29], 20, 35, 5,
    'Biểu đồ nhiệt độ (°C): 6 giờ 22, 9 giờ 26, 12 giờ 31, 15 giờ 33, 18 giờ 29.', 'Temperature chart (degrees C): 6:00 is 22, 9:00 is 26, 12:00 is 31, 15:00 is 33, 18:00 is 29.');
  FIG['data-line-g2'] = lineChart(['T2', 'T3', 'T4', 'T5', 'T6'], [200, 180, 240, 210, 300], 150, 300, 50,
    'Biểu đồ lượt khách: T2 200, T3 180, T4 240, T5 210, T6 300.', 'Visitors chart: Mon 200, Tue 180, Wed 240, Thu 210, Fri 300.');
  FIG['data-line-g3'] = lineChart(['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'], [120, 150, 150, 190], 100, 200, 25,
    'Biểu đồ số sách mượn: tuần 1: 120, tuần 2: 150, tuần 3: 150, tuần 4: 190.', 'Books borrowed chart: week 1 is 120, week 2 is 150, week 3 is 150, week 4 is 190.');
  FIG['data-line-g4'] = lineChart(['Tháng 9', 'Tháng 10', 'Tháng 11'], [40, 45, 65], 30, 70, 10,
    'Biểu đồ doanh thu (triệu đồng): tháng 9 40, tháng 10 45, tháng 11 65.', 'Sales chart (million dong): September 40, October 45, November 65.');
  FIG['pop-check-g3'] = svg(420, 240, rect(40, 30, 260, 150, '(x + 5) m', '(x + 1) m', { fill: '#bbf7d0' }), 'Vườn hình chữ nhật dài (x + 5) m, rộng (x + 1) m.', 'A rectangular garden (x + 5) m long and (x + 1) m wide.');
  (function () {
    var A = [190, 30], B = [40, 250], C = [400, 250], I = incenter(A, B, C), F1 = foot(I, A, B), F2 = foot(I, B, C);
    var s = tri(A, B, C, ['A', 'B', 'C']) + [A, B, C].map(function (P) { return line(P[0], P[1], I[0], I[1], { w: 1.5, color: SOFT }); }).join('');
    s += line(I[0], I[1], F1[0], F1[1], { color: BLUE }) + line(I[0], I[1], F2[0], F2[1], { color: '#dc2626' }) + dot(I[0], I[1], 5);
    s += text(I[0] + 16, I[1] - 8, 'I', { size: 22, anchor: 'start' }) + text(F1[0] - 14, F1[1] + 4, '4 cm', { size: 21, color: BLUE, anchor: 'end' });
    s += text((I[0] + F2[0]) / 2 + 12, (I[1] + F2[1]) / 2 + 8, '?', { size: 24, color: '#dc2626', anchor: 'start' });
    FIG['tm-bisector-g1'] = svg(440, 300, s, 'Tam giác ABC, I là giao điểm ba đường phân giác; I cách AB 4 cm, khoảng cách tới BC chưa biết.', 'Triangle ABC with I where the angle bisectors meet; I is 4 cm from AB, its distance to BC is unknown.');
  })();
  (function () {
    var A = [120, 30], B = [40, 250], C = [400, 250], I = incenter(A, B, C);
    var s = tri(A, B, C, ['A', 'B', 'C']) + line(B[0], B[1], I[0], I[1], { w: 2, color: BLUE }) + line(C[0], C[1], I[0], I[1], { w: 2, color: BLUE }) + dot(I[0], I[1], 5) + text(I[0], I[1] - 14, 'I', { size: 22 });
    FIG['tm-bisector-g2'] = svg(440, 300, s, 'Tam giác ABC không đều, I là giao điểm hai đường phân giác góc B và góc C.', 'A scalene triangle ABC; I is where the bisectors of angles B and C meet.');
  })();
  FIG['tm-bisector-g3'] = svg(440, 290, tri([210, 34], [40, 250], [400, 230], ['A', 'B', 'C'], { fill: '#fbcfe8' }), 'Mảnh vải hình tam giác ABC.', 'A triangular piece of fabric ABC.');
  (function () {
    var A = [50, 280], B = [410, 280], C = pt(50, 280, 250, 70), I = incenter(A, B, C);
    var s = tri(A, B, C, ['A', 'B', 'C']) + line(A[0], A[1], I[0], I[1], { color: BLUE, w: 2 }) + dot(I[0], I[1], 5) + text(I[0] + 14, I[1] - 6, 'I', { size: 22, anchor: 'start' });
    var a = Math.atan2(-(I[1] - A[1]), I[0] - A[0]) * 180 / Math.PI;
    s += arc(A[0], A[1], 70, a, 70, { color: SOFT }) + text(pt(A[0], A[1], 90, 55)[0], pt(A[0], A[1], 90, 55)[1], '70°', { size: 21, color: SOFT });
    s += arc(A[0], A[1], 46, 0, a, { color: '#dc2626' }) + text(pt(A[0], A[1], 64, a / 2)[0] + 6, pt(A[0], A[1], 64, a / 2)[1] + 8, '?', { size: 22, color: '#dc2626' });
    FIG['tm-bisector-g4'] = svg(460, 330, s, 'Tam giác ABC có góc A bằng 70°, I là giao điểm ba đường phân giác, ∠BAI chưa biết.', 'Triangle ABC with angle A of 70 degrees; I is where the bisectors meet; angle BAI is unknown.');
  })();
  (function () {
    var A = [170, 40], B = [50, 250], C = [390, 250], O = circumcenter(A, B, C);
    var s = tri(A, B, C, ['A', 'B', 'C']) + line(O[0], O[1], A[0], A[1], { color: BLUE }) + line(O[0], O[1], C[0], C[1], { color: '#dc2626' }) + dot(O[0], O[1], 5);
    s += text(O[0] - 8, O[1] + 26, 'O', { size: 22 }) + text((O[0] + A[0]) / 2 - 12, (O[1] + A[1]) / 2 + 6, '6,5 cm', { size: 21, color: BLUE, anchor: 'end' });
    s += text((O[0] + C[0]) / 2 + 4, (O[1] + C[1]) / 2 - 12, '?', { size: 24, color: '#dc2626' });
    FIG['alt-circum-g1'] = svg(440, 300, s, 'Tam giác ABC, O là giao điểm ba đường trung trực, OA = 6,5 cm, OC chưa biết.', 'Triangle ABC with O where the perpendicular bisectors meet; OA is 6.5 cm, OC is unknown.');
  })();
  (function () {
    var M = [150, 40], N = [40, 250], P = [400, 250], O = circumcenter(M, N, P), s = tri(M, N, P, ['M', 'N', 'P']);
    [[M, N], [M, P]].forEach(function (e) {
      var m = mid(e[0], e[1]), dx = O[0] - m[0], dy = O[1] - m[1], k = 1.35;
      s += line(m[0] - dx * 0.5, m[1] - dy * 0.5, m[0] + dx * k, m[1] + dy * k, { dash: true, color: BLUE, w: 2 });
    });
    s += dot(O[0], O[1], 5) + text(O[0] + 14, O[1] + 24, 'O', { size: 22 });
    FIG['alt-circum-g2'] = svg(440, 300, s, 'Tam giác MNP, đường trung trực của MN và MP cắt nhau tại O.', 'Triangle MNP; the perpendicular bisectors of MN and MP meet at O.');
  })();
  (function () {
    var A = [90, 70], B = [360, 90], C = [210, 250], s = '<rect x="10" y="10" width="420" height="280" rx="18" fill="#dcfce7"/>';
    s += poly([A, B, C], { w: 1.5, color: SOFT });
    [[A, 'A'], [B, 'B'], [C, 'C']].forEach(function (t) { s += ring(t[0][0], t[0][1], 16, { fill: '#a16207', color: '#713f12' }) + text(t[0][0], t[0][1] - 26, t[1], { size: 22 }); });
    FIG['alt-circum-g3'] = svg(440, 300, s, 'Mặt bằng công viên có ba gốc cây A, B, C nối thành tam giác.', 'A park plan with three tree trunks A, B, C joined into a triangle.');
  })();
  FIG['alt-circum-g4'] = svg(460, 240, tri([170, 110], [40, 200], [420, 200], ['A', 'B', 'C']), 'Tam giác ABC có góc A tù.', 'Triangle ABC with an obtuse angle at A.');
  (function () {
    var b = box(90, 230, 200, 110, 140), P = b.P;
    var s = b.draw + at(P, [100, 0, 0], '8 cm', 0, 30) + at(P, [200, 0, 70], '5 cm', 22, 18, { anchor: 'start' }) + at(P, [0, 55, 0], '4 cm', -12, 8, { anchor: 'end' });
    FIG['box-cube-g1'] = svg(440, 280, s, 'Hình hộp chữ nhật dài 8 cm, rộng 5 cm, cao 4 cm.', 'A rectangular box 8 cm long, 5 cm wide and 4 cm high.');
  })();
  (function () {
    var b = box(90, 250, 170, 170, 170), P = b.P;
    FIG['box-cube-g2'] = svg(400, 300, b.draw + at(P, [85, 0, 0], '4 cm', 0, 30), 'Hình lập phương cạnh 4 cm, các cạnh khuất vẽ nét đứt.', 'A cube with 4 cm edges; hidden edges are dashed.');
  })();
  (function () {
    var a = 220, h = 160, c = 130, P = proj(100, 240), hw = h * 30 / 40;
    var water = [[0, 0, 0], [a, 0, 0], [a, hw, 0], [0, hw, 0]].map(P);
    var top = [[0, hw, 0], [a, hw, 0], [a, hw, c], [0, hw, c]].map(P);
    var side = [[a, 0, 0], [a, 0, c], [a, hw, c], [a, hw, 0]].map(P);
    var s = poly(water, { fill: WATER, w: 0 }) + poly(side, { fill: '#7dd3fc', w: 0 }) + poly(top, { fill: '#e0f2fe', w: 1.5, color: BLUE });
    s += box(100, 240, a, h, c).draw + at(P, [a / 2, 0, 0], '50 cm', 0, 30) + at(P, [a, 0, c / 2], '30 cm', 30, 18, { anchor: 'start' }) + at(P, [0, h, 0], '40 cm', -12, 22, { anchor: 'end' });
    s += at(P, [0, hw / 2, 0], '30 cm', -12, 30, { anchor: 'end', color: BLUE });
    FIG['box-cube-g3'] = svg(480, 290, s, 'Bể cá dài 50 cm, rộng 30 cm, cao 40 cm, mực nước cao 30 cm.', 'A fish tank 50 cm long, 30 cm wide, 40 cm high, with water 30 cm deep.');
  })();
  (function () {
    var b1 = box(40, 230, 70, 70, 70), b2 = box(190, 230, 140, 140, 140);
    var s = b1.draw + b2.draw + at(b1.P, [35, 0, 0], 'a', 0, 30, { italic: true }) + at(b2.P, [70, 0, 0], '2a', 0, 30, { italic: true });
    FIG['box-cube-g4'] = svg(440, 270, s, 'Hai hình lập phương: cạnh a và cạnh 2a.', 'Two cubes: one with edge a, one with edge 2a.');
  })();
  (function () {
    var p = prism(80, 250, [[0, 0], [200, 0], [70, 150]], 160, { bottom: [1, 2], side: [2] }), P = p.P, s = p.draw;
    s += at(P, p.lo[0], 'A', -18, 14) + at(P, p.lo[1], 'B', 18, 14) + at(P, p.lo[2], 'C', 18, 22);
    s += at(P, p.hi[0], "A'", -22, 0) + at(P, p.hi[1], "B'", 24, 0) + at(P, p.hi[2], "C'", 0, -12);
    FIG['prism-faces-g1'] = svg(420, 300, s, "Lăng trụ đứng tam giác ABC.A'B'C', cạnh khuất vẽ nét đứt.", "Right triangular prism ABC.A'B'C'; hidden edges are dashed.");
  })();
  (function () {
    var x0 = 30, y0 = 150, w = 120, h = 90, s = '';
    for (var i = 0; i < 3; i++) s += '<rect x="' + (x0 + i * w) + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>';
    s += poly([[x0, y0], [x0 + w, y0], [x0 + w / 2, y0 - 90]], { fill: '#fde68a' }) + poly([[x0 + 2 * w, y0], [x0 + 3 * w, y0], [x0 + 2.5 * w, y0 - 90]], { fill: '#fde68a' });
    FIG['prism-faces-g2'] = svg(420, 260, s, 'Hình khai triển của Hà: dải 3 hình chữ nhật, cả 2 tam giác gắn ở cạnh trên.', "Ha's net: a strip of 3 rectangles with both triangles attached to the top edge.");
  })();
  (function () {
    var P = proj(40, 230), lo = [[0, 0, 0], [220, 0, 0], [110, 150, 0]], hi = lo.map(function (p) { return [p[0], p[1], 220]; });
    var s = poly([P(lo[1]), P(hi[1]), P(hi[2]), P(lo[2])], { fill: '#fdba74' }) + poly(lo.map(P), { fill: '#fb923c' });
    s += edges(P, [[lo[0], hi[0]]], true) + edges(P, [[hi[0], hi[1]], [hi[0], hi[2]]], true);
    s += poly([P([90, 0, 0]), P([130, 0, 0]), P([110, 70, 0])], { fill: '#7c2d12', w: 2 });
    FIG['prism-faces-g3'] = svg(440, 280, s, 'Chiếc lều cắm trại có hai đầu là hai tam giác.', 'A camping tent with two triangular ends.');
  })();
  (function () {
    var p = prism(70, 260, [[0, 0], [230, 0], [82.8, 110.4]], 150, { bottom: [1, 2], side: [2] }), P = p.P, s = p.draw;
    s += at(P, [115, 0, 0], '10 cm', 0, 30) + at(P, [156.4, 150, 55.2], '8 cm', 14, -6, { anchor: 'start' }) + at(P, [41.4, 150, 55.2], '6 cm', -14, -6, { anchor: 'end' });
    s += at(P, [230, 75, 0], '15 cm', 14, 8, { anchor: 'start' });
    FIG['prism-faces-g4'] = svg(440, 300, s, 'Hộp bánh lăng trụ đứng tam giác: cạnh đáy 6 cm, 8 cm, 10 cm, cạnh bên 15 cm.', 'A triangular prism cake box: base sides 6 cm, 8 cm, 10 cm, lateral edge 15 cm.');
  })();
  (function () {
    var p = prism(70, 250, [[0, 0], [210, 0], [0, 160]], 150, { bottom: [1, 2], side: [2] }), P = p.P, s = p.draw;
    var r1 = P([22, 150, 0]), r2 = P([0, 150, 22]), r3 = P([22, 150, 22]);
    s += '<path d="M' + f(r1[0]) + ' ' + f(r1[1]) + ' L' + f(r3[0]) + ' ' + f(r3[1]) + ' L' + f(r2[0]) + ' ' + f(r2[1]) + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += at(P, [105, 0, 0], '8 cm', 0, 30) + at(P, [0, 150, 80], '6 cm', -14, -4, { anchor: 'end' }) + at(P, [210, 75, 0], '10 cm', 14, 8, { anchor: 'start' });
    FIG['prism-volume-g1'] = svg(420, 290, s, 'Lăng trụ đứng đáy tam giác vuông, hai cạnh góc vuông 6 cm và 8 cm, cao 10 cm.', 'A right prism with a right-triangle base, legs 6 cm and 8 cm, height 10 cm.');
  })();
  (function () {
    var p = prism(60, 260, [[0, 0], [240, 0], [140, 140]], 140, { bottom: [1, 2], side: [2] }), P = p.P, s = p.draw;
    var top = P([140, 140, 140]), bot = P([140, 140, 0]);
    s += line(top[0], top[1], bot[0], bot[1], { dash: true, color: BLUE, w: 2 });
    s += at(P, [120, 0, 0], '10 cm', 0, 30) + at(P, [140, 140, 140], '6 cm', 0, -14, { color: BLUE }) + at(P, [240, 70, 0], '12 cm', 14, 8, { anchor: 'start' });
    FIG['prism-volume-g2'] = svg(460, 300, s, 'Lăng trụ đứng tam giác: cạnh đáy 10 cm, đường cao đáy 6 cm, chiều cao 12 cm.', 'A right triangular prism: base edge 10 cm, base altitude 6 cm, height 12 cm.');
  })();
  (function () {
    var P = proj(70, 120), L = 280, end = [[0, 0], [100, 0], [75, -60], [25, -60]];
    function E(z) { return end.map(function (p) { return [p[0], p[1], z]; }); }
    var near = E(0), far = E(L), s = '';
    s += poly([P(far[0]), P(far[1]), P(near[1]), P(near[0])], { fill: '#e2e8f0', w: 1.5, color: SOFT });
    s += poly(near.map(P), { fill: WATER });
    s += edges(P, [[near[0], far[0]], [near[1], far[1]], [far[0], far[1]], [near[2], far[2]], [far[1], far[2]]]) + edges(P, [[near[3], far[3]], [far[2], far[3]], [far[3], far[0]]], true);
    s += at(P, [50, 0, 0], '2 m', 0, -12) + at(P, [50, -60, 0], '1 m', 0, 30) + at(P, [0, -30, 0], '1 m', -12, 8, { anchor: 'end' }) + at(P, [100, -60, L / 2], '20 m', 18, 24, { anchor: 'start' });
    FIG['prism-volume-g3'] = svg(440, 230, s, 'Mương nước dài 20 m, mặt cắt hình thang: miệng 2 m, đáy 1 m, sâu 1 m.', 'A canal 20 m long with a trapezoid cross-section: top 2 m, bottom 1 m, depth 1 m.');
  })();
  (function () {
    var p = prism(70, 260, [[0, 0], [190, 0], [230, 120], [40, 120]], 160, { bottom: [2, 3], side: [3] }), P = p.P;
    var s = poly(p.lo.map(P), { fill: '#fde68a', w: 0 }) + p.draw + at(P, [110, 0, 60], 'S = ?', 0, 8, { color: '#a16207' }) + at(P, [190, 80, 0], '12 cm', 14, 8, { anchor: 'start' });
    s += text(400, 40, 'V = 180 cm³', { anchor: 'end', size: 20, color: BLUE });
    FIG['prism-volume-g4'] = svg(420, 300, s, 'Khối gỗ lăng trụ đứng tứ giác cao 12 cm, thể tích 180 cm³, diện tích đáy chưa biết.', 'A right quadrilateral prism block 12 cm high with volume 180 cm3; the base area is unknown.');
  })();


  /* ---------- m7-data-problems: 3 câu đề thi (Gemini soạn, Claude rà; "Gemini sua tieng Viet/bai-thieu-cau-de/m7-data-problems.md") ---------- */
  /** Biểu đồ cột có trục đứng từ ymin (không phải 0): cột cao (giá trị − ymin) × đơn vị. */
  function cutBars(labels, vals, ymin, ymax, step, altVi, altEn) {
    var W = 400, H = 260, x0 = 70, x1 = W - 30, y0 = H - 52, y1 = 40, s = '';
    function Y(v) { return y0 - (v - ymin) * (y0 - y1) / (ymax - ymin); }
    for (var v = ymin; v <= ymax + 1e-9; v += step) {
      s += line(x0, Y(v), x1, Y(v), { w: 1, color: '#cbd5e1' });
      s += text(x0 - 8, Y(v) + 7, String(v), { anchor: 'end', size: 19, color: SOFT });
    }
    s += line(x0, y0, x1, y0, { w: 2 }) + line(x0, y0, x0, y1 - 6, { w: 2 });
    var dx = (x1 - x0) / labels.length;
    vals.forEach(function (v, i) {
      var cx = x0 + dx * (i + 0.5);
      s += '<rect class="bar" data-v="' + v + '" x="' + f(cx - 32) + '" y="' + f(Y(v)) + '" width="64" height="' + f(y0 - Y(v)) + '" fill="' + BLUE + '"/>';
      s += text(cx, Y(v) - 10, String(v), { size: 20 }) + text(cx, y0 + 30, labels[i], { size: 20 });
    });
    return svg(W, H, s, altVi, altEn);
  }
  /** Biểu đồ quạt tròn vẽ đúng góc: mỗi phần pct × 3,6°, bắt đầu từ 12 giờ, theo chiều kim đồng hồ. */
  function pieChart(labels, pcts, altVi, altEn) {
    var cx = 110, cy = 130, r = 95, at = 90, s = '', cols = ['#2563eb', '#16a34a', '#ea580c', '#7c3aed'];
    pcts.forEach(function (p, i) {
      var a1 = at - p * 3.6, p0 = pt(cx, cy, r, at), p1 = pt(cx, cy, r, a1), mid = pt(cx, cy, r * 0.6, (at + a1) / 2);
      s += '<path class="slice" data-pct="' + p + '" d="M' + cx + ' ' + cy + ' L' + f(p0[0]) + ' ' + f(p0[1]) + ' A' + r + ' ' + r + ' 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + f(p1[0]) + ' ' + f(p1[1]) + ' Z" fill="' + cols[i] + '" stroke="#fff" stroke-width="3"/>';
      s += text(mid[0], mid[1] + 7, p + '%', { size: 19, color: '#ffffff' });
      s += '<rect x="226" y="' + (76 + i * 44) + '" width="18" height="18" fill="' + cols[i] + '"/>' + text(252, 92 + i * 44, labels[i] + ' ' + p + '%', { anchor: 'start', size: 19 });
      at = a1;
    });
    return svg(400, 260, s, altVi, altEn);
  }
  FIG['dp-check-g2'] = cutBars(['A', 'B'], [52, 56], 50, 60, 2, 'Biểu đồ cột, trục đứng bắt đầu từ 50 đến 60: cột A chạm 52, cột B chạm 56 và trông cao gấp ba cột A.',
    'Bar chart, vertical axis from 50 to 60: bar A reaches 52, bar B reaches 56 and looks three times as tall.');
  FIG['dp-decide-g1'] = pieChart(['Bánh mì', 'Xôi', 'Phở'], [40, 35, 25], 'Biểu đồ quạt tròn 80 học sinh ăn sáng: Bánh mì 40%, Xôi 35%, Phở 25%.',
    'Pie chart of 80 students\' breakfasts: bread 40%, sticky rice 35%, pho 25%.');

  KL.toan3SkillDrills = [
    { id: "them-toan3", title: { vi: "Luyện thêm · Phân số, lịch, bài toán hai bước, chu vi", en: "Extra practice · Fractions, calendars, two-step problems, perimeter" },
      goal: { vi: "Mỗi kỹ năng 4 câu mới, có câu tìm lỗi sai và câu gắn với đời sống.", en: "Four new questions per skill, with find-the-error and real-life questions." },
      reviews: ["m3-fractions","m3-clock","m3-muldiv-100000","m3-perimeter-area"],
      levels: [
        { key: "fr-of", title: { vi: "Tìm một phần mấy của một số", en: "Finding a fraction of a number" }, count: 4 },
        { key: "ck-cal", title: { vi: "Ngày, tháng trên tờ lịch", en: "Days and months on a calendar" }, count: 4 },
        { key: "m5-story", title: { vi: "Bài toán nhân, chia hai bước", en: "Two-step multiply and divide problems" }, count: 4 },
        { key: "pa-which", title: { vi: "Chu vi hay diện tích", en: "Perimeter or area" }, count: 4 }],
      questions: [
    q("fr-of-g1", "compute", "fr-of", "m3-fractions", "Tìm 1/5 của 35 quả cam.", "Find 1/5 of 35 oranges.",
      [
        o("7 quả cam", "7 oranges", "Đúng rồi. 35 : 5 = 7 quả cam.", "Right. 35 ÷ 5 = 7 oranges.", true),
        o("30 quả cam", "30 oranges", "Con lấy 35 trừ 5. Tìm 1/5 là chia 35 thành 5 phần bằng nhau.", "You took 5 away from 35. To find 1/5, split 35 into 5 equal parts."),
        o("175 quả cam", "175 oranges", "Con lấy 35 nhân 5. 1/5 của 35 phải nhỏ hơn 35, nên con chia.", "You multiplied 35 by 5. 1/5 of 35 must be less than 35, so divide."),
        o("5 quả cam", "5 oranges", "5 là số phần, không phải số quả. Mỗi phần có 35 : 5 quả, con tính nốt nhé.", "5 is the number of parts, not oranges. Each part has 35 ÷ 5 oranges; work it out.")],
      "Muốn tìm 1/5 của 35, con lấy 35 chia cho 5 được 7 quả cam.",
      "To find 1/5 of 35, divide 35 by 5 to get 7 oranges.", FIG["fr-of-g1"]),
    q("fr-of-g2", "real-world", "fr-of", "m3-fractions", "Mẹ mua 24 cái bánh chưng nhỏ, biếu bà 1/6 số bánh. Mẹ đã biếu bà mấy cái bánh?", "Mum buys 24 small rice cakes and gives Grandma 1/6 of them. How many cakes does Grandma get?",
      [
        o("6 cái bánh", "6 cakes", "6 là số phần bằng nhau, không phải số bánh của một phần. Con lấy 24 : 6.", "6 is the number of equal parts, not the cakes in one part. Divide 24 by 6."),
        o("4 cái bánh", "4 cakes", "Đúng rồi. Lấy 24 : 6 = 4 cái bánh.", "Correct. 24 divided by 6 equals 4 cakes.", true),
        o("18 cái bánh", "18 cakes", "Tìm 1/6 là chia đều thành 6 phần, không phải trừ đi 6.", "Finding 1/6 means dividing into 6 equal parts, not subtracting 6."),
        o("20 cái bánh", "20 cakes", "20 là số bánh còn lại ở nhà. Đề hỏi số bánh mẹ biếu bà.", "20 is the number of cakes left at home. The question asks how many Grandma gets.")],
      "Chia đều 24 cái bánh thành 6 phần, mỗi phần có 24 : 6 = 4 cái bánh.",
      "Divide 24 cakes into 6 equal parts. Each part has 24 ÷ 6 = 4 cakes.", FIG["fr-of-g2"]),
    q("fr-of-g3", "find-error", "fr-of", "m3-fractions", "Để tìm 1/4 của 20 bông hoa, Nam tính 20 − 4 = 16 bông. Nam sai ở đâu?", "To find 1/4 of 20 flowers, Nam calculates 20 − 4 = 16 flowers. What is his mistake?",
      [
        o("Nam phải lấy 20 × 4 mới đúng", "Nam should multiply 20 by 4", "1/4 của 20 nhỏ hơn 20, nên không thể nhân 20 với 4.", "1/4 of 20 is smaller than 20, so you cannot multiply 20 by 4."),
        o("Nam tính sai phép trừ 20 − 4", "Nam calculated 20 − 4 incorrectly", "Phép trừ 20 − 4 = 16 đúng, nhưng Nam đã chọn sai phép tính.", "20 − 4 = 16 is correct, but Nam chose the wrong operation."),
        o("Nam làm phép trừ thay vì chia cho 4", "Nam subtracted instead of dividing by 4", "Đúng rồi. Tìm 1/4 của 20 phải lấy 20 : 4 = 5 bông hoa.", "Correct. To find 1/4 of 20, divide 20 by 4 to get 5 flowers.", true),
        o("Nam phải cộng thêm 4 vào 20", "Nam should add 4 to 20", "Tìm một phần mấy của một số luôn dùng phép chia, không dùng phép cộng.", "Finding a unit fraction of a number always uses division, not addition.")],
      "Muốn tìm một phần mấy của một số, ta lấy số đó chia cho số phần, tức 20 : 4 = 5.",
      "To find a unit fraction of a number, divide the number by the number of parts: 20 ÷ 4 = 5.", FIG["fr-of-g3"]),
    q("fr-of-g4", "what-if", "fr-of", "m3-fractions", "Một rổ có 12 quả ổi. 1/3 số ổi hay 1/4 số ổi, phần nào nhiều hơn?", "A basket has 12 guavas. Which is more: 1/3 of the guavas or 1/4 of the guavas?",
      [
        o("1/4 rổ nhiều hơn vì 4 lớn hơn 3", "1/4 is more because 4 is bigger than 3", "Chia thành 4 phần thì mỗi phần nhỏ hơn chia thành 3 phần. 12 : 4 = 3 quả.", "Dividing into 4 parts makes each part smaller than dividing into 3 parts. 12 ÷ 4 = 3."),
        o("Hai phần bằng nhau vì cùng một rổ", "Both are equal because it is one basket", "Cùng 12 quả nhưng chia thành 3 phần và chia thành 4 phần thì mỗi phần khác nhau. Con tính thử hai phép chia.", "The same 12 guavas split into 3 parts or 4 parts give different shares. Work out both divisions."),
        o("1/4 rổ nhiều hơn vì có 4 quả", "1/4 is more because it has 4 guavas", "4 là số phần, không phải số quả. 1/4 của 12 là 12 : 4 = 3 quả.", "4 is the number of parts, not guavas. 1/4 of 12 is 12 ÷ 4 = 3 guavas."),
        o("1/3 rổ nhiều hơn vì được 4 quả", "1/3 is more because it is 4 guavas", "Đúng rồi. 1/3 của 12 là 4 quả, còn 1/4 của 12 chỉ là 3 quả.", "Correct. 1/3 of 12 is 4 guavas, while 1/4 of 12 is only 3 guavas.", true)],
      "Ta có 12 : 3 = 4 quả và 12 : 4 = 3 quả. Vì 4 lớn hơn 3 nên 1/3 rổ nhiều hơn.",
      "12 ÷ 3 = 4 guavas and 12 ÷ 4 = 3 guavas. Since 4 > 3, 1/3 of the basket is more.", FIG["fr-of-g4"]),
    q("ck-cal-g1", "compute", "ck-cal", "m3-clock", "Ngày 28 tháng 4 là Thứ Hai. Ngày 1 tháng 5 cùng năm đó là thứ mấy?", "April 28 is a Monday. What day of the week is May 1 of the same year?",
      [
        o("Thứ Sáu", "Friday", "Tháng 4 chỉ có 30 ngày, không có ngày 31. Con đếm tiếp từng ngày từ 28/4.", "April has only 30 days, not 31. Count on day by day from April 28."),
        o("Thứ Năm", "Thursday", "Đúng rồi. Tháng 4 có 30 ngày nên 29/4 Thứ Ba, 30/4 Thứ Tư và 1/5 là Thứ Năm.", "Correct. April has 30 days, so Apr 29 is Tuesday, Apr 30 is Wednesday, and May 1 is Thursday.", true),
        o("Thứ Tư", "Wednesday", "Từ 28/4 sang 1/5 là 3 ngày (29/4, 30/4, 1/5). Con đếm tiếp 3 thứ từ Thứ Hai.", "From April 28 to May 1 is 3 days (Apr 29, Apr 30, May 1). Count on 3 weekdays from Monday."),
        o("Thứ Ba", "Tuesday", "Giữa ngày 28 tháng 4 và ngày 1 tháng 5 còn có ngày 29 và ngày 30 tháng 4.", "Between April 28 and May 1, there are still April 29 and April 30.")],
      "Tháng 4 có 30 ngày. Đếm tiếp: 29/4 là Thứ Ba, 30/4 là Thứ Tư, vậy 1/5 là Thứ Năm.",
      "April has 30 days. Counting on: Apr 29 is Tuesday, Apr 30 is Wednesday, so May 1 is Thursday.", FIG["ck-cal-g1"]),
    q("ck-cal-g2", "real-world", "ck-cal", "m3-clock", "Xem tờ lịch tháng 5: ngày 1 tháng 5 là Thứ Sáu. Ngày 15 tháng 5 là thứ mấy?", "Look at the May calendar: May 1 is a Friday. What day of the week is May 15?",
      [
        o("Thứ Bảy", "Saturday", "Từ ngày 1 đến ngày 15 chỉ thêm 14 ngày, không phải 15 ngày.", "From May 1 to May 15 is 14 days later, not 15 days."),
        o("Thứ Năm", "Thursday", "Một tuần có 7 ngày. 1 + 7 = 8 và 8 + 7 = 15, nên ba ngày này cùng một thứ.", "A week has 7 days. 1 + 7 = 8 and 8 + 7 = 15, so all three dates share one weekday."),
        o("Thứ Sáu", "Friday", "Đúng rồi. Từ ngày 1 đến ngày 15 cách 14 ngày, đúng 2 tuần nên vẫn là Thứ Sáu.", "Correct. From May 1 to May 15 is 14 days, or 2 full weeks, so it is Friday.", true),
        o("Chủ Nhật", "Sunday", "14 ngày là tròn 2 tuần, nên quay lại đúng thứ của ngày 1 chứ không cộng thêm 2 thứ.", "14 days is exactly 2 weeks, so it lands back on the weekday of day 1.")],
      "Ta có 15 − 1 = 14 ngày, bằng đúng 2 tuần. Nên ngày 15 tháng 5 vẫn là Thứ Sáu.",
      "15 − 1 = 14 days, which is exactly 2 weeks. So May 15 is also a Friday.", FIG["ck-cal-g2"]),
    q("ck-cal-g3", "find-error", "ck-cal", "m3-clock", "Mai nói: \"Ngày 30 tháng 9 là Thứ Tư, nên ngày 1 tháng 10 là Thứ Sáu.\" Mai sai ở đâu?", "Mai says: \"September 30 is Wednesday, so October 1 is Friday.\" What is her mistake?",
      [
        o("Tháng 9 có 31 ngày nên Mai tính đúng", "September has 31 days, so Mai is right", "Tháng 9 chỉ có 30 ngày, không có ngày 31.", "September only has 30 days, not 31."),
        o("Ngày 1 tháng 10 phải là Thứ Tư", "October 1 must be Wednesday", "Sang ngày hôm sau thì thứ cũng phải sang thứ tiếp theo, không giữ nguyên.", "On the next day the weekday moves on too; it does not stay the same."),
        o("Tháng 9 có 28 ngày như tháng 2", "September has 28 days like February", "Chỉ có tháng 2 có 28 hoặc 29 ngày, còn tháng 9 có 30 ngày.", "Only February has 28 or 29 days; September has 30 days."),
        o("Tháng 9 có 30 ngày nên ngày 1 tháng 10 là Thứ Năm", "September has 30 days, so October 1 is Thursday", "Đúng rồi. Ngày 1 tháng 10 liền sau ngày 30 tháng 9, nên là Thứ Năm.", "Correct. October 1 is right after September 30, so it is Thursday.", true)],
      "Tháng 9 có đúng 30 ngày. Hôm sau ngày 30 tháng 9 (Thứ Tư) là ngày 1 tháng 10 (Thứ Năm).",
      "September has 30 days. The day after Wednesday, September 30 is Thursday, October 1.", FIG["ck-cal-g3"]),
    q("ck-cal-g4", "real-world", "ck-cal", "m3-clock", "Trường cắm trại từ ngày 29 tháng 3 đến hết ngày 1 tháng 4. Chuyến đi dài mấy ngày?", "A school camp runs from March 29 to the end of April 1. How many days is it?",
      [
        o("4 ngày", "4 days", "Đúng rồi. Tháng 3 có 31 ngày nên gồm ngày 29, 30, 31 tháng 3 và 1 tháng 4.", "Correct. March has 31 days: March 29, 30, 31, and April 1 make 4 days.", true),
        o("3 ngày", "3 days", "Tháng 3 có 31 ngày chứ không phải 30 ngày. Con đếm đủ cả ngày 31.", "March has 31 days, not 30. Include March 31 in your count."),
        o("2 ngày", "2 days", "Giữa ngày 29 tháng 3 và ngày 1 tháng 4 còn có ngày 30 và ngày 31 tháng 3.", "Between March 29 and April 1, there are also March 30 and March 31."),
        o("5 ngày", "5 days", "Các ngày cắm trại là 29/3, 30/3, 31/3 và 1/4. Con đếm lại xem có mấy ngày.", "The camp days are Mar 29, 30, 31 and Apr 1. Count them again.")],
      "Tháng 3 có 31 ngày. Các ngày đi cắm trại là 29/3, 30/3, 31/3 và 1/4, gồm 4 ngày.",
      "March has 31 days. The camp lasts across March 29, 30, 31, and April 1, totalling 4 days.", FIG["ck-cal-g4"]),
    q("m5-story-g1", "real-world", "m5-story", "m3-muldiv-100000", "Mẹ mua 4 hộp sữa, mỗi hộp 12 000 đồng. Mẹ đưa 50 000 đồng thì được thối lại mấy đồng?", "Mum buys 4 boxes of milk at 12,000 VND each. She pays 50,000 VND. How much change does she get?",
      [
        o("38 000 đồng", "38,000 VND", "Con mới trừ giá 1 hộp. Mẹ mua 4 hộp, nên tính 12 000 × 4 trước.", "You took away the price of only 1 box. Mum buys 4 boxes, so find 12,000 × 4 first."),
        o("48 000 đồng", "48,000 VND", "48 000 đồng là tiền 4 hộp sữa. Còn phải lấy 50 000 trừ đi số đó.", "48,000 VND is what 4 boxes cost. You still subtract it from 50,000."),
        o("2000 đồng", "2,000 VND", "Đúng rồi. 4 hộp hết 48 000 đồng, thối lại 50 000 − 48 000 = 2000 đồng.", "Right. 4 boxes cost 48,000 VND, so the change is 2,000 VND.", true),
        o("62 000 đồng", "62,000 VND", "Con cộng 50 000 với 12 000. Tiền thối lại phải ít hơn tiền mẹ đưa.", "You added 50,000 and 12,000. The change must be less than the money Mum gave.")],
      "4 hộp sữa hết 12 000 × 4 = 48 000 đồng. Tiền thối lại là 50 000 − 48 000 = 2000 đồng.",
      "4 boxes cost 12,000 × 4 = 48,000 VND. Change is 50,000 − 48,000 = 2,000 VND.", FIG["m5-story-g1"]),
    q("m5-story-g2", "compute", "m5-story", "m3-muldiv-100000", "Có 36 000 quyển vở chia đều vào 6 thùng. Hỏi 4 thùng như thế có bao nhiêu quyển vở?", "36,000 notebooks are packed equally into 6 boxes. How many notebooks are in 4 such boxes?",
      [
        o("6000 quyển", "6,000 notebooks", "6000 quyển mới là số vở của 1 thùng. Nhân tiếp với 4.", "6,000 is only 1 box. Now multiply by 4."),
        o("9000 quyển", "9,000 notebooks", "Con chia 36 000 cho 4. Số vở được chia vào 6 thùng, nên chia cho 6.", "You divided 36,000 by 4. The notebooks fill 6 boxes, so divide by 6."),
        o("144 000 quyển", "144,000 notebooks", "Con nhân 36 000 với 4. 36 000 là số vở của cả 6 thùng.", "You multiplied 36,000 by 4. 36,000 is for all 6 boxes."),
        o("24 000 quyển", "24,000 notebooks", "Đúng rồi. 1 thùng có 36 000 : 6 = 6000 quyển, 4 thùng có 24 000 quyển.", "Right. 1 box holds 36,000 ÷ 6 = 6,000, so 4 boxes hold 24,000.", true)],
      "Một thùng có 36 000 : 6 = 6 000 quyển. Bốn thùng có 6 000 × 4 = 24 000 quyển vở.",
      "One box holds 36,000 ÷ 6 = 6,000 notebooks. Four boxes hold 6,000 × 4 = 24,000 notebooks.", FIG["m5-story-g2"]),
    q("m5-story-g3", "find-error", "m5-story", "m3-muldiv-100000", "15 000 quả vải chia đều vào 5 sọt. Bán 2 sọt là mấy quả? Huy tính 15 000 : 2. Sai ở đâu?", "15,000 lychees are shared equally into 5 baskets. How many lychees are in 2 baskets? Huy computes 15,000 / 2. What is wrong?",
      [
        o("Phải chia cho 5 tìm 1 sọt rồi nhân 2", "Must divide by 5 for 1 basket, then multiply by 2", "Đúng rồi. 1 sọt có 15 000 : 5 = 3000 quả, 2 sọt là 3000 × 2 = 6000 quả.", "Correct. 1 basket has 15,000 ÷ 5 = 3,000 lychees, so 2 baskets have 6,000.", true),
        o("Phải lấy 15 000 × 2 mới đúng", "Must multiply 15,000 by 2", "15 000 là tổng số vải của cả 5 sọt, không phải của 1 sọt.", "15,000 is the total for all 5 baskets, not 1 basket."),
        o("Chỉ cần lấy 15 000 : 5 = 3000 quả", "Just divide 15,000 by 5 to get 3,000", "3000 quả mới là số vải trong 1 sọt. Đã bán 2 sọt nên phải nhân tiếp với 2.", "3,000 is only 1 basket. Since 2 baskets were sold, you must multiply by 2."),
        o("Huy tính sai phép chia 15 000 : 2", "Huy divided 15,000 by 2 incorrectly", "15 000 : 2 = 7500 không sai kết quả, mà sai ở cách lập phép tính.", "15,000 ÷ 2 = 7,500 is right, but the problem needs dividing by 5 first.")],
      "Cần rút về đơn vị trước: 1 sọt có 15 000 : 5 = 3000 quả, nên 2 sọt có 3000 × 2 = 6000 quả.",
      "Find 1 basket first: 15,000 ÷ 5 = 3,000 lychees. Then 2 baskets have 3,000 × 2 = 6,000 lychees.", FIG["m5-story-g3"]),
    q("m5-story-g4", "real-world", "m5-story", "m3-muldiv-100000", "Kho A có 14 000 kg gạo, kho B gấp 3 lần kho A. Cả hai kho có bao nhiêu kg gạo?", "Warehouse A has 14,000 kg of rice. Warehouse B has 3 times as much as A. How much rice is in both?",
      [
        o("42 000 kg", "42,000 kg", "42 000 kg mới là gạo ở kho B. Đề hỏi tổng cả hai kho.", "42,000 kg is only Warehouse B. The question asks for both warehouses."),
        o("56 000 kg", "56,000 kg", "Đúng rồi. Kho B có 42 000 kg, cộng kho A 14 000 kg được 56 000 kg.", "Correct. Warehouse B has 42,000 kg, plus 14,000 kg in A equals 56,000 kg.", true),
        o("28 000 kg", "28,000 kg", "Kho B gấp 3 lần kho A là 42 000 kg, nên tổng cả hai kho lớn hơn 42 000 kg.", "Warehouse B is 3 times A (42,000 kg), so the total must exceed 42,000 kg."),
        o("46 000 kg", "46,000 kg", "Khi nhân 14 000 với 3, con nhớ 1 sang hàng chục nghìn. Tính lại kho B rồi cộng với kho A.", "When you multiply 14,000 by 3, carry 1 into the ten thousands. Redo store B, then add store A.")],
      "Kho B có 14 000 × 3 = 42 000 kg. Cả hai kho có 14 000 + 42 000 = 56 000 kg.",
      "Warehouse B has 14,000 × 3 = 42,000 kg. Together they have 14,000 + 42,000 = 56,000 kg.", FIG["m5-story-g4"]),
    q("pa-which-g1", "real-world", "pa-which", "m3-perimeter-area", "Mẹ muốn mua gạch lát kín nền phòng bếp hình chữ nhật. Mẹ cần biết số đo nào?", "Mum wants to buy tiles to cover a rectangular kitchen floor. Which measurement does she need?",
      [
        o("Chu vi nền phòng", "The perimeter of the floor", "Chu vi chỉ đo đường viền quanh mép tường, không đo phần mặt nền cần lát gạch.", "Perimeter only measures the edge around the room, not the floor surface."),
        o("Chỉ cần biết chiều dài", "Only the length", "Biết mỗi chiều dài chưa đủ để biết nền phòng rộng bao nhiêu.", "Knowing only the length is not enough to find how much space to cover."),
        o("Chỉ cần biết chiều rộng", "Only the width", "Cần biết cả chiều dài và chiều rộng để tính diện tích mặt nền.", "You need both length and width to find the floor area."),
        o("Diện tích nền phòng", "The area of the floor", "Đúng rồi. Lát gạch kín mặt nền là phủ bề mặt bên trong nên tính diện tích.", "Correct. Covering the inside surface with tiles requires finding the area.", true)],
      "Lát gạch phủ kín bề mặt bên trong phòng bếp, nên mẹ cần tính diện tích nền phòng.",
      "Tiling covers the flat surface inside the room, so Mum needs to find the area.", FIG["pa-which-g1"]),
    q("pa-which-g2", "find-error", "pa-which", "m3-perimeter-area", "An viền dây quanh khung 20 cm × 15 cm và tính 20 × 15 = 300 cm. An sai gì?", "An wants ribbon around a 20 cm by 15 cm photo frame and computes 20 × 15 = 300 cm. What is wrong?",
      [
        o("An đã tính diện tích thay vì tính chu vi", "An found the area instead of the perimeter", "Đúng rồi. Viền quanh khung là đo đường bao ngoài, phải tính chu vi (20 + 15) × 2 = 70 cm.", "Correct. Going around the frame needs perimeter: (20 + 15) × 2 = 70 cm.", true),
        o("An nhân sai 20 × 15", "An multiplied 20 × 15 wrongly", "20 × 15 = 300 là diện tích (cm²), nhưng viền khung ảnh cần tính chu vi.", "20 × 15 = 300 is the area (cm²), not the ribbon length around the edge."),
        o("An cần chia 300 cho 2", "An should divide 300 by 2", "Chu vi hình chữ nhật không bằng nửa diện tích. Phải lấy (dài + rộng) × 2.", "Perimeter is not half the area. Use (length + width) × 2."),
        o("An làm đúng vì khung ảnh là hình chữ nhật", "An is right because it is a rectangle", "Hình chữ nhật có cả chu vi và diện tích. Viền quanh mép thì tính chu vi.", "A rectangle has both perimeter and area. Edging around it requires perimeter.")],
      "Viền ruy băng đi dọc bốn cạnh quanh khung nên phải tính chu vi, không phải diện tích.",
      "Ribbon goes around all four sides, so An needs the perimeter, not the area.", FIG["pa-which-g2"]),
    q("pa-which-g3", "compute", "pa-which", "m3-perimeter-area", "Bố đóng nẹp gỗ quanh mặt bàn dài 80 cm, rộng 50 cm. Bố cần bao nhiêu cm nẹp gỗ?", "Dad puts wooden trim around a tabletop 80 cm long and 50 cm wide. How many cm of trim does he need?",
      [
        o("130 cm", "130 cm", "130 cm mới là nửa chu vi. Nhân tiếp với 2.", "130 cm is only half the perimeter. Multiply by 2."),
        o("260 cm", "260 cm", "Đúng rồi. Nẹp quanh mặt bàn là chu vi: (80 + 50) × 2 = 260 cm.", "Right. Trim goes around, so it is the perimeter: (80 + 50) × 2 = 260 cm.", true),
        o("4000 cm²", "4,000 cm²", "Con tính diện tích. Nẹp chạy quanh mép bàn, nên tính chu vi.", "You found the area. The trim runs around the edge, so find the perimeter."),
        o("160 cm", "160 cm", "Con chỉ tính hai chiều dài. Còn hai chiều rộng 50 cm nữa.", "You only counted the two long sides. Add the two 50 cm sides.")],
      "Viền quanh mặt bàn là tính chu vi hình chữ nhật: (80 + 50) × 2 = 260 cm.",
      "Trim goes around the edge, which is the perimeter: (80 + 50) × 2 = 260 cm.", FIG["pa-which-g3"]),
    q("pa-which-g4", "what-if", "pa-which", "m3-perimeter-area", "Hình vuông cạnh 6 cm và hình chữ nhật 9 cm × 4 cm cùng 36 cm². Chu vi nào dài hơn?", "A 6 cm square and a 9 cm × 4 cm rectangle both have area 36 cm². Which has a longer perimeter?",
      [
        o("Hai hình có chu vi bằng nhau", "Both shapes have the same perimeter", "Cùng diện tích chưa chắc cùng chu vi. Con tính chu vi từng hình rồi so sánh.", "Equal areas do not mean equal perimeters. Work out each perimeter, then compare."),
        o("Hình vuông vì các cạnh bằng nhau", "The square because all sides are equal", "Hình vuông có chu vi 6 × 4 = 24 cm. Con tính tiếp chu vi hình chữ nhật rồi so sánh.", "The square has perimeter 6 × 4 = 24 cm. Now work out the rectangle's perimeter and compare."),
        o("Hình chữ nhật vì chu vi là 26 cm", "The rectangle because its perimeter is 26 cm", "Đúng rồi. Chu vi hình vuông là 24 cm, còn hình chữ nhật là 26 cm.", "Correct. The square perimeter is 24 cm, while the rectangle perimeter is 26 cm.", true),
        o("Không so sánh được vì khác hình dạng", "Cannot compare different shapes", "Đều tính được chu vi từng hình rồi so sánh hai số đo bằng xăng-ti-mét.", "You can compute both perimeters in centimetres and compare them directly.")],
      "Chu vi hình vuông cạnh 6 cm là 24 cm, hình chữ nhật 9 cm × 4 cm là 26 cm, nên hình chữ nhật dài hơn.",
      "The 6 cm square has perimeter 24 cm and the 9 cm × 4 cm rectangle has perimeter 26 cm, so the rectangle is longer.", FIG["pa-which-g4"])
      ] }
  ];

  KL.toan7SkillDrills = [
    { id: "them-so-dai-so", title: { vi: "Luyện thêm · Luỹ thừa, trục số, đa thức, biểu đồ", en: "Extra practice · Powers, number line, polynomials, line graphs" },
      goal: { vi: "Mỗi kỹ năng 4 câu mới: tính, tìm lỗi sai và vận dụng thực tế.", en: "Four new questions per skill: compute, find the error, real life." },
      reviews: ["m7-powers","m7-real","m7-polynomial","m7-polynomial-operations","m7-data"],
      levels: [
        { key: "pow-rules", title: { vi: "Nhân, chia luỹ thừa cùng cơ số", en: "Multiplying and dividing powers" }, count: 4 },
        { key: "pow-value", title: { vi: "Giá trị của luỹ thừa", en: "The value of a power" }, count: 4 },
        { key: "real-line", title: { vi: "Số thực trên trục số", en: "Real numbers on the number line" }, count: 4 },
        { key: "poly-root", title: { vi: "Nghiệm của đa thức", en: "Roots of a polynomial" }, count: 4 },
        { key: "pop-check", title: { vi: "Thử lại bằng một số", en: "Checking with a number" }, count: 4 },
        { key: "data-line", title: { vi: "Đọc biểu đồ đoạn thẳng", en: "Reading line graphs" }, count: 4 }],
      questions: [
    q("pow-rules-g1", "compute", "pow-rules", "m7-powers", "Tính giá trị của 2⁷ : 2⁴.", "Calculate the value of 2⁷ ÷ 2⁴.",
      [
        o("8", "8", "Đúng rồi. 2⁷ : 2⁴ = 2³ = 8.", "Right. 2⁷ ÷ 2⁴ = 2³ = 8.", true),
        o("3", "3", "3 chỉ là số mũ mới. Con tính tiếp giá trị của 2³.", "3 is only the new exponent. Now work out the value of 2³."),
        o("2048", "2048", "Con cộng số mũ thành 2¹¹. Chia hai luỹ thừa cùng cơ số thì trừ số mũ.", "You added the exponents to get 2¹¹. When dividing, subtract them."),
        o("6", "6", "Con tính nhầm 2³ = 2 · 3; hãy nhân ba thừa số 2 với nhau nhé.", "You worked out 2 × 3 instead of 2³; multiply three factors of 2.")],
      "Chia hai luỹ thừa cùng cơ số, ta giữ nguyên cơ số và trừ hai số mũ: 2⁷ : 2⁴ = 2⁷⁻⁴ = 2³ = 8.",
      "When dividing powers with the same base, subtract the exponents: 2⁷ / 2⁴ = 2³ = 8.", FIG["pow-rules-g1"]),
    q("pow-rules-g2", "find-error", "pow-rules", "m7-powers", "Để rút gọn (3²)⁴, Minh viết (3²)⁴ = 3²⁺⁴ = 3⁶. Minh đã sai ở đâu?", "To simplify (3²)⁴, Minh writes (3²)⁴ = 3²⁺⁴ = 3⁶. What is his mistake?",
      [
        o("Minh phải nhân cơ số 3 với 4", "Minh should multiply the base 3 by 4", "Cơ số 3 giữ nguyên, chỉ thực hiện phép nhân ở hai số mũ 2 và 4.", "Keep the base 3 unchanged and multiply the exponents 2 and 4."),
        o("Minh cộng hai số mũ thay vì nhân chúng", "Minh added the exponents instead of multiplying them", "Đúng rồi. Luỹ thừa của luỹ thừa phải nhân số mũ: (3²)⁴ = 3²·⁴ = 3⁸.", "Correct. For a power of a power, multiply exponents: (3²)⁴ = 3⁸.", true),
        o("Minh phải lấy 4 trừ 2", "Minh should subtract 2 from 4", "Trừ số mũ chỉ dùng khi chia hai luỹ thừa cùng cơ số, không dùng cho luỹ thừa của luỹ thừa.", "Subtracting exponents is for dividing powers, not for a power of a power."),
        o("Minh làm đúng vì có cùng cơ số 3", "Minh is right because the base is 3", "Cộng số mũ chỉ dùng cho 3² · 3⁴, còn (3²)⁴ có tới 4 thừa số 3² nên là 3⁸.", "Adding exponents is for 3² · 3⁴, whereas (3²)⁴ equals 3⁸.")],
      "Quy tắc luỹ thừa của luỹ thừa là (xᵐ)ⁿ = xᵐ·ⁿ. Do đó (3²)⁴ = 3²·⁴ = 3⁸, không phải 3⁶.",
      "The power-of-a-power rule is (xᵐ)ⁿ = xᵐ·ⁿ, so (3²)⁴ = 3⁸, not 3⁶.", FIG["pow-rules-g2"]),
    q("pow-rules-g3", "real-world", "pow-rules", "m7-powers", "Một thẻ nhớ điện thoại chứa được 2¹⁰ bức ảnh, chia đều vào 2⁶ album. Mỗi album chứa bao nhiêu bức ảnh?", "A phone memory card holds 2¹⁰ photos, divided equally into 2⁶ albums. How many photos are in each album?",
      [
        o("8 bức ảnh", "8 photos", "Con nhân lại bốn thừa số 2 (2 · 2 · 2 · 2) để kiểm tra kết quả 2⁴ nhé.", "Multiply four factors of 2 (2 × 2 × 2 × 2) again to check 2⁴."),
        o("4 bức ảnh", "4 photos", "4 chỉ là số mũ mới. Con tính tiếp giá trị của 2⁴.", "4 is only the new exponent. Now work out the value of 2⁴."),
        o("16 bức ảnh", "16 photos", "Đúng rồi. 2¹⁰ : 2⁶ = 2⁴ = 16 bức ảnh.", "Correct. 2¹⁰ / 2⁶ = 2⁴ = 16 photos.", true),
        o("2¹⁶ bức ảnh", "2¹⁶ photos", "Chia đều là phép chia luỹ thừa cùng cơ số, phải trừ số mũ: 10 − 6 = 4.", "Dividing equally means dividing powers, so subtract exponents: 10 − 6 = 4.")],
      "Số bức ảnh trong mỗi album là 2¹⁰ : 2⁶ = 2¹⁰⁻⁶ = 2⁴ = 16 bức ảnh.",
      "Each album holds 2¹⁰ / 2⁶ = 2⁴ = 16 photos.", FIG["pow-rules-g3"]),
    q("pow-rules-g4", "compute", "pow-rules", "m7-powers", "Kết quả của phép tính (−0,5)³ · (−0,5)² viết dưới dạng một luỹ thừa là gì?", "Write the result of (−0.5)³ · (−0.5)² as a single power.",
      [
        o("(−0,5)⁶", "(−0.5)⁶", "Khi nhân hai luỹ thừa cùng cơ số, ta cộng hai số mũ chứ không nhân nhé.", "When multiplying powers with the same base, add the exponents rather than multiplying."),
        o("(0,25)⁵", "(0.25)⁵", "Cơ số phải giữ nguyên là −0,5, không nhân hai cơ số với nhau.", "Keep the base as −0.5; do not multiply the bases together."),
        o("(−0,5)¹", "(−0.5)¹", "Đây là phép nhân nên ta cộng số mũ, không trừ số mũ.", "This is multiplication, so add the exponents instead of subtracting."),
        o("(−0,5)⁵", "(−0.5)⁵", "Đúng rồi. Giữ nguyên cơ số −0,5 và cộng hai số mũ: 3 + 2 = 5.", "Correct. Keep the base −0.5 and add the exponents: 3 + 2 = 5.", true)],
      "Áp dụng quy tắc xᵐ · xⁿ = xᵐ⁺ⁿ, ta có (−0,5)³ · (−0,5)² = (−0,5)³⁺² = (−0,5)⁵.",
      "Using xᵐ · xⁿ = xᵐ⁺ⁿ, we get (−0.5)³ · (−0.5)² = (−0.5)⁵.", FIG["pow-rules-g4"]),
    q("pow-value-g1", "compute", "pow-value", "m7-powers", "Tính giá trị của (−3)⁴.", "Calculate the value of (−3)⁴.",
      [
        o("−81", "−81", "Số mũ 4 là số chẵn, nên kết quả là số dương.", "The exponent 4 is even, so the result is positive."),
        o("81", "81", "Đúng rồi. Bốn thừa số −3 nhân với nhau được 81.", "Right. Four factors of −3 multiply to 81.", true),
        o("−12", "−12", "Con lấy −3 nhân 4. Luỹ thừa là nhân −3 với chính nó 4 lần.", "You multiplied −3 by 4. A power multiplies −3 by itself 4 times."),
        o("12", "12", "Con lấy 3 nhân 4 và bỏ dấu. Phải tính (−3) · (−3) · (−3) · (−3).", "You multiplied 3 by 4. Work out (−3) · (−3) · (−3) · (−3).")],
      "(−3)⁴ = (−3) · (−3) · (−3) · (−3) = 81. Luỹ thừa bậc chẵn của số âm luôn là số dương.",
      "(−3)⁴ = (−3) · (−3) · (−3) · (−3) = 81. An even power of a negative number is positive.", FIG["pow-value-g1"]),
    q("pow-value-g2", "find-error", "pow-value", "m7-powers", "Bạn Hùng tính (−2/3)³ = −6/9. Hùng đã mắc lỗi nào?", "Hung calculates (−2/3)³ = −6/9. What mistake did he make?",
      [
        o("Hùng sai dấu, kết quả phải là 6/9", "Hung got the sign wrong; it should be 6/9", "Số mũ 3 là số lẻ nên kết quả vẫn âm, nhưng 2³ = 8 và 3³ = 27.", "The exponent 3 is odd so the result is negative, and 2³ = 8, 3³ = 27."),
        o("Hùng quên rút gọn −6/9 thành −2/3", "Hung forgot to simplify −6/9 to −2/3", "−6/9 đã sai ngay từ bước tính luỹ thừa vì (−2/3)³ bằng −8/27.", "−6/9 is wrong from the start because (−2/3)³ equals −8/27."),
        o("Hùng nhân với 3 thay vì lập phương", "Hung multiplied by 3 instead of cubing", "Đúng rồi. (−2/3)³ = (−2/3) · (−2/3) · (−2/3) = −8/27.", "Correct. (−2/3)³ = (−2/3) · (−2/3) · (−2/3) = −8/27.", true),
        o("Hùng chỉ cần tính 2³ = 8 còn giữ nguyên mẫu 3", "Hung should only cube 2 and keep 3", "Cả tử và mẫu đều nằm trong ngoặc nên phải nâng cả hai lên luỹ thừa bậc 3.", "Both numerator and denominator are inside parentheses, so cube both.")],
      "(−2/3)³ là tích của ba thừa số −2/3, bằng (−2)³/3³ = −8/27, không phải nhân tử và mẫu với 3.",
      "(−2/3)³ is the product of three factors of −2/3, which equals −8/27, not multiplying by 3.", FIG["pow-value-g2"]),
    q("pow-value-g3", "real-world", "pow-value", "m7-powers", "Một thư viện có 4 kệ lớn, mỗi kệ có 4 ngăn, mỗi ngăn xếp 4 hộp sách, mỗi hộp có 4 quyển. Thư viện có bao nhiêu quyển sách?", "A library has 4 bookcases, each with 4 shelves, each shelf holds 4 boxes, and each box has 4 books. How many books are there?",
      [
        o("16 quyển", "16 books", "16 chỉ là số sách trên 1 ngăn (4 · 4); con tính tiếp giá trị 4⁴ cho cả thư viện nhé.", "16 is only one shelf (4 × 4); now work out 4⁴ for the whole library."),
        o("64 quyển", "64 books", "64 = 4³ mới là số sách của 1 kệ; có 4 kệ nên con nhân thêm 4 nữa nhé.", "64 = 4³ is only one bookcase; there are 4 bookcases, so multiply by 4 again."),
        o("1024 quyển", "1024 books", "Có 4 bậc (kệ, ngăn, hộp, quyển) nên chỉ tính 4⁴, không phải 4⁵ nhé.", "There are 4 levels (bookcase, shelf, box, book), so calculate 4⁴, not 4⁵."),
        o("256 quyển", "256 books", "Đúng rồi. Số sách là 4 · 4 · 4 · 4 = 4⁴ = 256 quyển.", "Correct. The total is 4 · 4 · 4 · 4 = 4⁴ = 256 books.", true)],
      "Tổng số sách bằng tích bốn thừa số 4: 4 · 4 · 4 · 4 = 4⁴ = 256 quyển.",
      "Total books equal four factors of 4 multiplied together: 4 · 4 · 4 · 4 = 4⁴ = 256 books.", FIG["pow-value-g3"]),
    q("pow-value-g4", "what-if", "pow-value", "m7-powers", "So sánh hai giá trị (−5)² và −5². Kết luận nào đúng?", "Compare the values of (−5)² and −5². Which statement is true?",
      [
        o("(−5)² = 25 còn −5² = −25", "(−5)² = 25 while −5² = −25", "Đúng rồi. Dấu ngoặc quyết định dấu trừ có được bình phương hay không.", "Correct. The parentheses decide whether the minus sign is squared.", true),
        o("Cả hai đều bằng 25", "Both equal 25", "Trong −5², luỹ thừa tính trước dấu trừ nên dấu kết quả khác với (−5)² nhé.", "In −5², the power is worked out before the minus sign, so its sign differs from (−5)²."),
        o("Cả hai đều bằng −25", "Both equal −25", "Có ngoặc nên (−5)² = (−5) · (−5) là số dương, con kiểm tra lại giá trị nhé.", "With brackets, (−5)² = (−5) × (−5) is positive; check its value again."),
        o("(−5)² = −10 còn −5² = 10", "(−5)² = −10 while −5² = 10", "5² = 5 · 5 = 25, không phải 5 · 2 = 10.", "5² = 5 · 5 = 25, not 5 · 2 = 10.")],
      "(−5)² = (−5) · (−5) = 25, còn −5² = −(5 · 5) = −25. Hai biểu thức có giá trị đối nhau.",
      "(−5)² = (−5) · (−5) = 25, whereas −5² = −(5 · 5) = −25. They are opposites.", FIG["pow-value-g4"]),
    q("real-line-g1", "compute", "real-line", "m7-real", "Trên trục số, số √10 nằm giữa hai số nguyên liên tiếp nào?", "On the number line, √10 lies between which two consecutive integers?",
      [
        o("5 và 6", "5 and 6", "Con chia đôi 10. Căn bậc hai không phải là chia đôi: 5² = 25 lớn hơn 10 nhiều.", "You halved 10. A square root is not half: 5² = 25 is far more than 10."),
        o("4 và 5", "4 and 5", "4² = 16 lớn hơn 10, nên √10 nhỏ hơn 4.", "4² = 16 is more than 10, so √10 is less than 4."),
        o("3 và 4", "3 and 4", "Đúng rồi. 3² = 9 < 10 < 16 = 4² nên 3 < √10 < 4.", "Right. 3² = 9 < 10 < 16 = 4², so 3 < √10 < 4.", true),
        o("9 và 10", "9 and 10", "Con nhầm √10 với 10. Hãy tìm hai số chính phương kẹp quanh 10 rồi khai căn.", "You confused √10 with 10. Find the two square numbers either side of 10 and take their roots.")],
      "Vì 9 < 10 < 16 nên √9 < √10 < √16, tức là 3 < √10 < 4. Số nguyên nhỏ hơn là 3.",
      "Since 9 < 10 < 16, we have 3 < √10 < 4. The smaller integer is 3.", FIG["real-line-g1"]),
    q("real-line-g2", "find-error", "real-line", "m7-real", "Quân nói: \"Vì −2,5 < −2 nên điểm −2,5 nằm bên phải điểm −2 trên trục số.\" Quân sai ở đâu?", "Quan says: \"Since −2.5 < −2, the point −2.5 lies to the right of −2 on the number line.\" What is wrong?",
      [
        o("−2,5 lớn hơn −2 nên phải nằm bên phải", "−2.5 is greater than −2, so it is on the right", "Với số âm, số có giá trị tuyệt đối lớn hơn thì nhỏ hơn: −2,5 < −2.", "For negative numbers, a larger magnitude means a smaller value: −2.5 < −2."),
        o("Điểm −2,5 nằm giữa −2 và −1", "The point −2.5 lies between −2 and −1", "Giữa −2 và −1 là các số như −1,5; còn −2,5 nằm giữa −3 và −2.", "Between −2 and −1 are numbers like −1.5; −2.5 lies between −3 and −2."),
        o("Quân nói đúng vì 2,5 lớn hơn 2", "Quan is right because 2.5 is greater than 2", "2,5 nằm bên phải 2, nhưng sang phía âm thì thứ tự trên trục số bị đảo ngược.", "2.5 is to the right of 2, but on the negative side the order on the number line reverses."),
        o("Số nhỏ hơn nằm bên trái, nên −2,5 ở bên trái −2", "Smaller numbers lie to the left, so −2.5 is left of −2", "Đúng rồi. Trên trục số ngang hướng sang phải, số nhỏ hơn luôn nằm bên trái.", "Correct. On a horizontal number line, smaller numbers are always to the left.", true)],
      "Trên trục số nằm ngang, nếu a < b thì điểm a nằm bên trái điểm b. Vì −2,5 < −2 nên −2,5 nằm bên trái −2.",
      "On a horizontal number line, if a < b then a is to the left of b. Since −2.5 < −2, −2.5 is to the left of −2.", FIG["real-line-g2"]),
    q("real-line-g3", "real-world", "real-line", "m7-real", "Viên gạch hình vuông diện tích 5 dm² có cạnh dài √5 dm. Đặt một đầu cạnh ở vạch 0 trên thước kẻ (như trục số), đầu kia nằm giữa hai vạch nào?", "A square tile of area 5 dm² has side length √5 dm. Placing one end at 0 on a ruler (like a number line), which two marks is the other end between?",
      [
        o("Giữa 2 dm và 3 dm", "Between 2 dm and 3 dm", "Đúng rồi. Vì 2² = 4 < 5 < 9 = 3² nên 2 < √5 < 3.", "Correct. Since 2² = 4 < 5 < 9 = 3², we have 2 < √5 < 3.", true),
        o("Giữa 1 dm và 2 dm", "Between 1 dm and 2 dm", "Vì 5 > 4 = 2² nên √5 lớn hơn 2 dm, không thể nằm dưới vạch 2 dm.", "Since 5 > 4 = 2², √5 is greater than 2 dm."),
        o("Giữa 4 dm và 5 dm", "Between 4 dm and 5 dm", "5 dm² là diện tích, còn độ dài cạnh là √5 dm. Hãy kẹp 5 giữa hai số chính phương.", "5 dm² is the area, while the side length is √5 dm. Bound 5 between two square numbers."),
        o("Đúng tại vạch 2,5 dm", "Exactly at 2.5 dm", "2,5² = 6,25 > 5 nên √5 nhỏ hơn 2,5 dm; lấy căn bậc hai khác với chia đôi.", "2.5² = 6.25 > 5, so √5 is less than 2.5 dm; square root is not dividing by 2.")],
      "Ta có 4 < 5 < 9 nên √4 < √5 < √9, suy ra 2 < √5 < 3. Đầu kia nằm giữa vạch 2 dm và 3 dm.",
      "Since 4 < 5 < 9, √4 < √5 < √9, so 2 < √5 < 3. The other end lies between 2 dm and 3 dm.", FIG["real-line-g3"]),
    q("real-line-g4", "what-if", "real-line", "m7-real", "Trên trục số, điểm A biểu diễn số √7. Điểm A nằm gần số nguyên nào hơn: 2 hay 3?", "On the number line, point A represents √7. Is point A closer to 2 or to 3?",
      [
        o("Gần 2 hơn vì 7 gần 4 hơn 9", "Closer to 2 because 7 is closer to 4 than 9", "Khoảng cách từ 7 đến 9 chỉ là 2, nhỏ hơn khoảng cách từ 7 đến 4 là 3.", "7 is only 2 away from 9, compared to 3 away from 4."),
        o("Gần 3 hơn vì 2,5² = 6,25 < 7", "Closer to 3 because 2.5² = 6.25 < 7", "Đúng rồi. Vì √7 > 2,5 nên điểm A nằm bên phải điểm giữa 2,5, gần 3 hơn.", "Correct. Since √7 > 2.5, point A lies right of 2.5, closer to 3.", true),
        o("Nằm đúng chính giữa 2 và 3", "Exactly halfway between 2 and 3", "Điểm chính giữa là 2,5 có 2,5² = 6,25 ≠ 7, nên √7 lớn hơn 2,5.", "The midpoint is 2.5 and 2.5² = 6.25 ≠ 7, so √7 > 2.5."),
        o("Không ở giữa 2 và 3 mà lớn hơn 3", "Not between 2 and 3, greater than 3", "Vì 7 < 9 = 3² nên √7 < 3.", "Since 7 < 9 = 3², √7 must be less than 3.")],
      "Điểm giữa 2 và 3 là 2,5. Vì 2,5² = 6,25 < 7 < 9 = 3² nên 2,5 < √7 < 3, tức A gần 3 hơn.",
      "The midpoint is 2.5. Since 2.5² = 6.25 < 7 < 9, we get 2.5 < √7 < 3, so A is closer to 3.", FIG["real-line-g4"]),
    q("poly-root-g1", "compute", "poly-root", "m7-polynomial", "Tìm nghiệm của đa thức P(x) = 3x − 12.", "Find the root of the polynomial P(x) = 3x − 12.",
      [
        o("x = −4", "x = −4", "Con đổi dấu sai khi chuyển vế. Thử lại: P(−4) = −24, không bằng 0.", "The sign went wrong when moving the term. Check: P(−4) = −24, not 0."),
        o("x = 9", "x = 9", "Con lấy 12 trừ 3. Từ 3x = 12 phải chia: x = 12 : 3.", "You did 12 − 3. From 3x = 12, divide: x = 12 : 3."),
        o("x = 36", "x = 36", "Con nhân 12 với 3. Từ 3x = 12 phải chia cho 3.", "You multiplied 12 by 3. From 3x = 12, divide by 3."),
        o("x = 4", "x = 4", "Đúng rồi. 3x − 12 = 0 nên 3x = 12 và x = 4.", "Right. 3x − 12 = 0, so 3x = 12 and x = 4.", true)],
      "Cho P(x) = 0 ta được 3x − 12 = 0, suy ra 3x = 12, nên x = 12 : 3 = 4.",
      "Set P(x) = 0: 3x − 12 = 0, so 3x = 12, giving x = 4.", FIG["poly-root-g1"]),
    q("poly-root-g2", "find-error", "poly-root", "m7-polynomial", "Cho A(x) = 2x + 6. Khoa nói: \"x = 3 là nghiệm của A(x) vì 2 · 3 = 6.\" Khoa sai ở đâu?", "Given A(x) = 2x + 6, Khoa says: \"x = 3 is a root because 2 · 3 = 6.\" What is Khoa's mistake?",
      [
        o("A(3) = 12 ≠ 0; nghiệm đúng là x = −3", "A(3) = 12 ≠ 0; the real root is x = −3", "Đúng rồi. Nghiệm phải làm đa thức bằng 0: A(−3) = 2 · (−3) + 6 = 0.", "Correct. A root makes the polynomial zero: A(−3) = 2(−3) + 6 = 0.", true),
        o("Đa thức A(x) không có nghiệm nào", "A(x) has no roots", "Đa thức bậc nhất 2x + 6 vẫn có nghiệm; con giải 2x + 6 = 0 để tìm x nhé.", "The linear polynomial 2x + 6 still has a root; solve 2x + 6 = 0 to find x."),
        o("Nghiệm đúng là x = 6", "The true root is x = 6", "Thay x = 6 thì A(6) = 2 · 6 + 6 = 18 ≠ 0.", "Substituting x = 6 gives A(6) = 18 ≠ 0."),
        o("Khoa đúng vì hai hạng tử đều bằng 6", "Khoa is right because both terms equal 6", "Phép tính là cộng: 6 + 6 = 12, không bằng 0. Muốn bằng 0 thì 2x phải bằng −6.", "The operation is addition: 6 + 6 = 12 ≠ 0. We need 2x = −6.")],
      "Giá trị x = a là nghiệm của A(x) khi A(a) = 0. Với x = 3, A(3) = 12 ≠ 0; còn với x = −3, A(−3) = 0.",
      "x = a is a root when A(a) = 0. Here A(3) = 12 ≠ 0, while A(−3) = 0.", FIG["poly-root-g2"]),
    q("poly-root-g3", "real-world", "poly-root", "m7-polynomial", "Bể có 200 lít nước, xả mỗi phút 25 lít. Sau t phút, bể còn V(t) = 200 − 25t (lít). Nghiệm của V(t) cho biết điều gì và bằng mấy?", "A tank holds 200 L of water and drains at 25 L/min. After t minutes, V(t) = 200 − 25t (L) remains. What does the root of V(t) mean, and what is it?",
      [
        o("Lượng nước ban đầu là 200 lít", "Initial amount of water is 200 litres", "200 là giá trị V(0) lúc chưa xả; nghiệm là giá trị t làm V(t) = 0.", "200 is V(0) at the start; the root is the value of t making V(t) = 0."),
        o("Thời gian để bể cạn hết nước là t = 8 phút", "Time until the tank is empty: t = 8 minutes", "Đúng rồi. Bể cạn nghĩa là V(t) = 0, suy ra 200 − 25t = 0, được t = 8 phút.", "Correct. Empty means V(t) = 0, so 200 − 25t = 0, giving t = 8 minutes.", true),
        o("Thời gian xả hết là t = 25 phút", "Time to drain is t = 25 minutes", "25 là số lít xả mỗi phút; con giải 200 − 25t = 0 để tìm thời gian bể cạn nhé.", "25 is the litres drained per minute; solve 200 − 25t = 0 to find the time."),
        o("Thời gian xả hết là t = 175 phút", "Time to drain is t = 175 minutes", "Phải lấy 200 chia cho 25 để tìm thời gian, không lấy 200 trừ 25 nhé.", "Divide 200 by 25 to find the time rather than subtracting 25 from 200.")],
      "Bể cạn hết nước khi V(t) = 0, tức 200 − 25t = 0, suy ra t = 200 : 25 = 8 phút.",
      "The tank is empty when V(t) = 0, so 200 − 25t = 0 and t = 200 ÷ 25 = 8 minutes.", FIG["poly-root-g3"]),
    q("poly-root-g4", "what-if", "poly-root", "m7-polynomial", "Đa thức M(x) = x² + 4 có bao nhiêu nghiệm?", "How many roots does the polynomial M(x) = x² + 4 have?",
      [
        o("Có hai nghiệm là x = 2 và x = −2", "Two roots: x = 2 and x = −2", "Thay x = 2 hay x = −2 đều ra 4 + 4 = 8 ≠ 0.", "Both x = 2 and x = −2 give 4 + 4 = 8 ≠ 0."),
        o("Có một nghiệm là x = −2", "One root: x = −2", "(−2)² = 4, nên M(−2) = 4 + 4 = 8 ≠ 0.", "(−2)² = 4, so M(−2) = 4 + 4 = 8 ≠ 0."),
        o("Không có nghiệm nào vì x² + 4 luôn lớn hơn 0", "No roots because x² + 4 is always greater than 0", "Đúng rồi. Với mọi số thực x, x² ≥ 0 nên x² + 4 ≥ 4 > 0, không thể bằng 0.", "Correct. For every real x, x² ≥ 0 so x² + 4 ≥ 4 > 0; it can never be 0.", true),
        o("Có một nghiệm là x = 0", "One root: x = 0", "Thay x = 0 ta được M(0) = 0² + 4 = 4 ≠ 0.", "Substituting x = 0 gives M(0) = 4 ≠ 0.")],
      "Vì x² ≥ 0 với mọi số x nên M(x) = x² + 4 ≥ 4 > 0. Do đó không có giá trị x nào làm M(x) = 0.",
      "Since x² ≥ 0 for all x, M(x) = x² + 4 ≥ 4 > 0, so M(x) never equals 0.", FIG["poly-root-g4"]),
    q("pop-check-g1", "compute", "pop-check", "m7-polynomial-operations", "Để kiểm tra phép nhân (x + 4)(x − 1) = x² + 3x − 4, con thay x = 4 vào vế trái. Vế trái bằng bao nhiêu?", "To check (x + 4)(x − 1) = x² + 3x − 4, substitute x = 4 into the left side. What value do you get?",
      [
        o("24", "24", "Đúng rồi. (4 + 4)(4 − 1) = 8 · 3 = 24, vế phải cũng ra 24.", "Right. (4 + 4)(4 − 1) = 8 · 3 = 24, and the right side is also 24.", true),
        o("11", "11", "Con cộng 8 với 3. Hai ngoặc đặt cạnh nhau là phép nhân.", "You added 8 and 3. Two brackets side by side mean multiply."),
        o("40", "40", "Con tính x − 1 thành 5. Với x = 4 thì x − 1 = 3.", "You worked out x − 1 as 5. With x = 4, x − 1 = 3."),
        o("12", "12", "Con thay x + 4 thành 4. Với x = 4 thì x + 4 = 8.", "You replaced x + 4 by 4. With x = 4, x + 4 = 8.")],
      "Thay x = 4 vào vế trái: (4 + 4)(4 − 1) = 8 · 3 = 24. Vế phải cũng là 4² + 3 · 4 − 4 = 24.",
      "Substituting x = 4 into the left side gives (4 + 4)(4 − 1) = 8 · 3 = 24, matching 4² + 3 · 4 − 4 = 24.", FIG["pop-check-g1"]),
    q("pop-check-g2", "find-error", "pop-check", "m7-polynomial-operations", "Mai thu gọn (2x + 1)(x − 3) thành 2x² − 3. Để thử lại, Mai thay x = 2 vào hai vế. Mai sẽ phát hiện điều gì?", "Mai expands (2x + 1)(x − 3) as 2x² − 3. She tests x = 2 in both sides. What does she discover?",
      [
        o("Cả hai vế cùng bằng 5 nên kết quả đúng", "Both sides equal 5, so her answer is right", "Con thử tính lại vế trái (4 + 1)(2 − 3) cẩn thận dấu rồi so với vế phải nhé.", "Recalculate the left-hand side (4 + 1)(2 − 3) carefully with signs and compare with the right-hand side."),
        o("Vế trái bằng −5, vế phải bằng 5 nên kết quả sai", "Left side is −5 and right side is 5, so her answer is wrong", "Đúng rồi. Hai vế khác nhau chứng tỏ phép nhân sai (đúng là 2x² − 5x − 3).", "Correct. Different values prove the expansion is wrong (it should be 2x² − 5x − 3).", true),
        o("Vế trái bằng 5, vế phải bằng −5", "Left side is 5 and right side is −5", "Con kiểm tra lại dấu của (2 − 3) ở vế trái và phép trừ 2 · 4 − 3 ở vế phải nhé.", "Check the sign of (2 − 3) on the left-hand side and 2 × 4 − 3 on the right-hand side."),
        o("Không phát hiện được vì x = 2 quá nhỏ", "Cannot tell because x = 2 is too small", "Chỉ cần tìm được một giá trị x làm hai vế khác nhau là đủ kết luận sai.", "Finding even one value of x where the two sides differ proves the result is wrong.")],
      "Thay x = 2: vế trái (2·2 + 1)(2 − 3) = −5, vế phải 2·2² − 3 = 5. Hai vế khác nhau nên Mai làm sai.",
      "At x = 2, left side is (5)(−1) = −5 and right side is 8 − 3 = 5. Since −5 ≠ 5, Mai's answer is wrong.", FIG["pop-check-g2"]),
    q("pop-check-g3", "real-world", "pop-check", "m7-polynomial-operations", "Vườn chữ nhật dài (x + 5) m, rộng (x + 1) m. Bác Tư ghi diện tích là x² + 5 (m²). Thử với x = 3 thì thấy gì?", "A rectangular garden is (x + 5) m by (x + 1) m. Mr. Tu writes the area as x² + 5 (m²). Testing with x = 3, what happens?",
      [
        o("Cả hai đều ra 32 m² nên bác Tư tính đúng", "Both give 32 m², so Mr. Tu is right", "Con thay x = 3 vào công thức x² + 5 xem có thật sự ra 32 m² không nhé.", "Substitute x = 3 into x² + 5 to see whether it really gives 32 m²."),
        o("Diện tích thật là 12 m², công thức ra 14 m²", "True area is 12 m², formula gives 14 m²", "Diện tích là tích hai cạnh (3 + 5)(3 + 1); con tính lại tích này nhé.", "Area is the product of the two sides (3 + 5)(3 + 1); recalculate this product."),
        o("Diện tích thật là 32 m², công thức ra 14 m² nên sai", "True area is 32 m², formula gives 14 m², so it is wrong", "Đúng rồi. Với x = 3, vườn rộng 4 m dài 8 m nên diện tích 32 m², khác 3² + 5 = 14.", "Correct. For x = 3, the garden is 8 m by 4 m = 32 m², not 3² + 5 = 14 m².", true),
        o("Diện tích thật là 24 m², công thức ra 14 m²", "True area is 24 m², formula gives 14 m²", "Chiều rộng là 3 + 1 = 4 m và chiều dài là 3 + 5 = 8 m; con nhân lại hai cạnh nhé.", "Width is 3 + 1 = 4 m and length is 3 + 5 = 8 m; multiply the two sides again.")],
      "Với x = 3, vườn có kích thước 8 m · 4 m nên diện tích 32 m², còn 3² + 5 = 14 m². Bác Tư đã quên phần 6x.",
      "At x = 3, actual area is 8 · 4 = 32 m², whereas 3² + 5 = 14 m². The 6x term was missed.", FIG["pop-check-g3"]),
    q("pop-check-g4", "explain", "pop-check", "m7-polynomial-operations", "Thử lại (x + 2)(x + 4) = x² + 8 bằng x = 0, hai vế đều bằng 8. Vì sao không nên chỉ thử x = 0?", "Testing (x + 2)(x + 4) = x² + 8 with x = 0 gives 8 on both sides. Why should you not test only x = 0?",
      [
        o("Vì không được thay x = 0 vào đa thức", "Because you are not allowed to plug 0 into a polynomial", "Ta hoàn toàn thay được x = 0, nhưng nó dễ bỏ sót lỗi ở các hạng tử có biến x.", "You can plug in x = 0, but it hides mistakes in terms containing x."),
        o("Vì phép nhân (x + 2)(x + 4) = x² + 8 là đúng rồi", "Because (x + 2)(x + 4) = x² + 8 is actually correct", "Sai rồi, (x + 2)(x + 4) = x² + 6x + 8. Thử x = 1 sẽ thấy 15 ≠ 9.", "No, (x + 2)(x + 4) = x² + 6x + 8. Testing x = 1 gives 15 ≠ 9."),
        o("Vì số 8 quá nhỏ để kiểm tra", "Because 8 is too small to check", "Vấn đề không nằm ở số 8; con thử xem các hạng tử chứa x ra sao khi thay x = 0 nhé.", "The issue is not the number 8; check what happens to the x-terms when x = 0."),
        o("x = 0 xoá hết hạng tử chứa x nên không lộ lỗi", "x = 0 wipes out every x term, so the error stays hidden", "Đúng rồi. Thử x = 0 chỉ kiểm được hệ số tự do; nên thử số như x = 2 hoặc x = 3.", "Correct. Testing x = 0 only checks the constant term; try x = 2 or x = 3 instead.", true)],
      "Khi x = 0, mọi hạng tử chứa x đều bằng 0 nên dễ bỏ sót lỗi thiếu hạng tử bậc nhất. Hãy chọn x khác 0 và 1 như x = 2.",
      "At x = 0, every term with x vanishes, hiding missing x-terms. Choose a value like x = 2 instead.", FIG["pop-check-g4"]),
    q("data-line-g1", "compute", "data-line", "m7-data", "Xem biểu đồ nhiệt độ Hà Nội theo giờ trong ngày. Từ 6 giờ đến 15 giờ, nhiệt độ tăng thêm bao nhiêu °C?", "Look at the hourly temperature line chart for Hanoi. How many °C did the temperature rise from 6:00 to 15:00?",
      [
        o("33 °C", "33 °C", "33 °C là nhiệt độ lúc 15 giờ. Đề hỏi tăng thêm bao nhiêu, nên lấy hiệu.", "33 °C is the temperature at 15:00. The question asks how much it rose, so subtract."),
        o("11 °C", "11 °C", "Đúng rồi. Lúc 6 giờ là 22 °C, lúc 15 giờ là 33 °C: 33 − 22 = 11.", "Right. 22 °C at 6:00 and 33 °C at 15:00: 33 − 22 = 11.", true),
        o("9 °C", "9 °C", "Con đọc nhầm 31 °C của mốc 12 giờ. Lúc 15 giờ là 33 °C.", "You read 31 °C, which is at 12:00. At 15:00 it is 33 °C."),
        o("7 °C", "7 °C", "Con bắt đầu từ mốc 9 giờ (26 °C). Đề hỏi từ 6 giờ (22 °C).", "You started at 9:00 (26 °C). The question starts at 6:00 (22 °C).")],
      "Lúc 6 giờ nhiệt độ là 22 °C, lúc 15 giờ là 33 °C. Mức tăng là 33 − 22 = 11 °C.",
      "Temperature was 22 °C at 6:00 and 33 °C at 15:00. The increase is 33 − 22 = 11 °C.", FIG["data-line-g1"]),
    q("data-line-g2", "find-error", "data-line", "m7-data", "Trên biểu đồ số khách tham quan bảo tàng từ Thứ Hai đến Thứ Sáu (200, 180, 240, 210, 300 lượt), Bình bảo Thứ Năm có ít khách nhất. Bình sai ở đâu?", "On a line chart of museum visitors from Mon to Fri (200, 180, 240, 210, 300), Binh says Thursday had the fewest visitors. What is wrong?",
      [
        o("Điểm thấp nhất là Thứ Hai với 200 lượt", "The lowest point is Monday with 200 visitors", "Thứ Hai có 200 lượt, vẫn cao hơn Thứ Ba là 180 lượt.", "Monday has 200 visitors, which is still higher than Tuesday's 180."),
        o("Thứ Năm có 240 lượt nên là cao nhất", "Thursday has 240 visitors, the highest", "240 là số liệu của Thứ Tư, còn Thứ Sáu mới cao nhất với 300 lượt.", "240 is Wednesday's value; Friday is the highest with 300 visitors."),
        o("Thứ Ba thấp nhất, chỉ 180 lượt", "Tuesday is the lowest, with only 180 visits", "Đúng rồi. Thứ Năm giảm so với Thứ Tư (210 lượt), nhưng vẫn cao hơn Thứ Ba (180 lượt).", "Correct. Thursday dropped from Wednesday (210), but Tuesday is still lower (180).", true),
        o("Bình đúng vì đoạn thẳng đi xuống ở Thứ Năm", "Binh is right because the line goes down at Thursday", "Đoạn đi xuống chỉ cho biết giảm so với ngày trước; muốn tìm ít nhất phải tìm điểm thấp nhất toàn biểu đồ.", "A downward segment only means a drop from the prior day; the lowest point overall is Tuesday.")],
      "So sánh 5 điểm (200, 180, 240, 210, 300), điểm thấp nhất là Thứ Ba (180 lượt). Bình nhầm chỗ đường đi xuống với giá trị nhỏ nhất.",
      "Comparing all five points (200, 180, 240, 210, 300), Tuesday (180) is lowest. A downward slope does not always mean the minimum.", FIG["data-line-g2"]),
    q("data-line-g3", "real-world", "data-line", "m7-data", "Biểu đồ đoạn thẳng ghi số sách mượn ở thư viện trường trong 4 tuần: 120, 150, 150, 190 quyển. Đoạn nằm ngang giữa tuần 2 và tuần 3 cho biết điều gì?", "A line chart shows school library books borrowed over 4 weeks: 120, 150, 150, 190. What does the flat segment between week 2 and week 3 mean?",
      [
        o("Tuần 3 thư viện đóng cửa không cho mượn sách", "The library closed in week 3 with no books borrowed", "Nếu đóng cửa thì điểm phải tụt xuống 0. Ở đây điểm vẫn ở mức 150 quyển.", "Closing would mean 0 books. Here the point stays at 150 books."),
        o("Số sách mượn giảm dần ở tuần 3", "Books borrowed decreased in week 3", "Giảm dần thì đoạn thẳng phải dốc xuống, còn đoạn nằm ngang là giữ nguyên.", "A decrease slopes downward; a flat segment means unchanged."),
        o("Không có dữ liệu ở tuần 3", "There is no data for week 3", "Vẫn có điểm dữ liệu ở tuần 3 bằng đúng 150 quyển.", "Week 3 still has a recorded data point equal to 150 books."),
        o("Số sách mượn ở tuần 2 và tuần 3 bằng nhau", "The number of books borrowed in weeks 2 and 3 is the same", "Đúng rồi. Đường nằm ngang nghĩa là giá trị không đổi, đều là 150 quyển.", "Correct. A horizontal segment means no change: both weeks are 150 books.", true)],
      "Trên biểu đồ đoạn thẳng, đoạn nằm ngang nối hai mốc liên tiếp cho biết đại lượng giữ nguyên, không tăng không giảm.",
      "On a line chart, a flat horizontal segment shows that the quantity stayed constant between two periods.", FIG["data-line-g3"]),
    q("data-line-g4", "explain", "data-line", "m7-data", "Trên biểu đồ doanh thu quán phở theo tháng, đoạn nối tháng 10–11 dốc lên mạnh hơn đoạn nối tháng 9–10. Điều đó có nghĩa là gì?", "On a pho shop's monthly sales line chart, the segment from Oct to Nov rises steeper than Sep to Oct. What does that mean?",
      [
        o("Mức tăng doanh thu từ tháng 10 sang tháng 11 lớn hơn", "Sales increased by a larger amount from October to November", "Đúng rồi. Đoạn thẳng càng dốc lên thì mức tăng giữa hai mốc liên tiếp càng lớn.", "Correct. A steeper upward segment means a bigger increase between consecutive months.", true),
        o("Doanh thu tháng 10 giảm so với tháng 9", "Sales dropped from September to October", "Đoạn nối tháng 9–10 vẫn đi lên (từ 40 lên 45 triệu), chỉ là tăng ít hơn.", "The Sep-to-Oct segment still goes up (40 to 45 million), just more slowly."),
        o("Quán bán nhiều ngày hơn trong tháng 11", "The shop was open more days in November", "Biểu đồ chỉ thể hiện doanh thu theo tháng, không cho biết số ngày mở cửa.", "The chart only shows monthly sales, not how many days the shop opened."),
        o("Độ dốc không mang ý nghĩa gì", "The steepness has no meaning", "Độ dốc của đoạn thẳng cho thấy tốc độ tăng hoặc giảm nhanh hay chậm.", "The slope shows how fast or slow the value increases or decreases.")],
      "Khi các mốc thời gian cách đều nhau, đoạn đi lên càng dốc thì mức tăng càng lớn (20 triệu so với 5 triệu).",
      "With equal time intervals, a steeper upward segment shows a larger increase (20 million vs 5 million).", FIG["data-line-g4"])
      ] },
    { id: "them-goc-tam-giac", title: { vi: "Luyện thêm · Góc và các điểm đặc biệt của tam giác", en: "Extra practice · Angles and special points of a triangle" },
      goal: { vi: "Lập luận thay cho đo, tia phân giác, giao điểm các đường phân giác và trung trực.", en: "Reasoning instead of measuring, bisectors, and where bisectors and perpendicular bisectors meet." },
      reviews: ["m7-angles","m7-triangle-medians-bisectors","m7-triangle-perpendicular-altitudes"],
      levels: [
        { key: "ang-proof", title: { vi: "Lập luận thay cho đo góc", en: "Reasoning instead of measuring" }, count: 4 },
        { key: "ang-bisect", title: { vi: "Tia phân giác của góc", en: "Angle bisectors" }, count: 4 },
        { key: "tm-bisector", title: { vi: "Giao điểm ba đường phân giác", en: "Where the angle bisectors meet" }, count: 4 },
        { key: "alt-circum", title: { vi: "Điểm cách đều ba đỉnh", en: "The point equally far from the vertices" }, count: 4 }],
      questions: [
    q("ang-proof-g1", "compute", "ang-proof", "m7-angles", "Hai đường thẳng AB và CD cắt nhau tại O, biết ∠AOC = 65°. Không cần đo, tính số đo ∠BOD (độ).", "Lines AB and CD intersect at O with ∠AOC = 65°. Without measuring, find ∠BOD in degrees.",
      [
        o("65°", "65°", "Đúng rồi. ∠BOD và ∠AOC là hai góc đối đỉnh nên bằng nhau.", "Right. Angles BOD and AOC are vertically opposite, so they are equal.", true),
        o("115°", "115°", "115° là số đo ∠AOD, góc kề bù với ∠AOC. ∠BOD là góc đối đỉnh.", "115° is angle AOD, next to angle AOC. Angle BOD is the opposite angle."),
        o("25°", "25°", "Con lấy 90° − 65°. Ở đây không có góc vuông nào.", "You did 90° − 65°. There is no right angle here."),
        o("130°", "130°", "Con cộng 65° với 65°. Hai góc đối đỉnh bằng nhau, không cộng lại.", "You added 65° and 65°. Opposite angles are equal; do not add them.")],
      "∠AOC và ∠BOD là hai góc đối đỉnh nên luôn bằng nhau. Do đó ∠BOD = ∠AOC = 65°.",
      "∠AOC and ∠BOD are vertically opposite angles, so they are equal: ∠BOD = 65°.", FIG["ang-proof-g1"]),
    q("ang-proof-g2", "find-error", "ang-proof", "m7-angles", "Hai góc kề bù ∠xOy và ∠yOz có ∠xOy = 72°. Linh đo hình thấy ∠yOz = 110° rồi ghi 110°. Linh sai ở đâu?", "Adjacent supplementary angles ∠xOy and ∠yOz have ∠xOy = 72°. Linh measures 110° on the sketch and writes 110°. What is wrong?",
      [
        o("Linh đo sai thước, thật ra ∠yOz = 72°", "Linh misread the protractor; ∠yOz is 72°", "Hai góc này kề bù chứ không đối đỉnh, nên tổng của chúng bằng 180°.", "These angles are supplementary, not vertically opposite, so they sum to 180°."),
        o("Phải tính 180° − 72° = 108°, không tin vào số đo trên hình phác", "Must calculate 180° − 72° = 108°, not rely on measuring a sketch", "Đúng rồi. Lập luận cho kết quả chính xác 108°, còn đo hình dễ có sai số.", "Correct. Reasoning gives the exact 108°, whereas measuring a sketch has error.", true),
        o("Linh làm đúng vì 110° gần bằng 108°", "Linh is right since 110° is close to 108°", "Trong toán học, con phải tính chính xác từ tổng hai góc kề bù, không lấy số đo gần đúng.", "In maths, work out the exact value from the sum of supplementary angles; a rough measurement is not enough."),
        o("Phải tính 90° − 72° = 18° mới đúng", "Must calculate 90° − 72° = 18°", "Hai góc kề bù có tổng bằng 180°, không phải 90°.", "Supplementary angles add up to 180°, not 90°.")],
      "Hai góc kề bù có tổng đúng bằng 180°, nên ∠yOz = 180° − 72° = 108°. Hình vẽ chỉ minh hoạ, không thay cho lập luận.",
      "Adjacent supplementary angles sum to 180°, so ∠yOz = 180° − 72° = 108°. Measuring a sketch cannot replace reasoning.", FIG["ang-proof-g2"]),
    q("ang-proof-g3", "real-world", "ang-proof", "m7-angles", "Hai thanh tre trên khung diều bắt chéo nhau tại O tạo ra một góc 125°. Không cần thước đo góc, góc kề bên nó bằng bao nhiêu?", "Two bamboo sticks on a kite frame cross at O, forming a 125° angle. Without a protractor, what is the adjacent angle?",
      [
        o("125° vì hai góc cạnh nhau luôn bằng nhau", "125° because angles next to each other are equal", "Hai góc đối đỉnh mới bằng nhau; hai góc kề nhau trên đường thẳng có tổng 180°.", "Opposite angles are equal; adjacent angles on a straight line sum to 180°."),
        o("65° vì 180° − 125° = 65°", "65° because 180° − 125° = 65°", "Con kiểm tra lại phép trừ: 125 + 65 = 190, vượt quá 180° rồi.", "Check the subtraction again: 125 + 65 = 190, which is over 180°."),
        o("55° vì hai góc kề bù có tổng 180°", "55° because adjacent supplementary angles sum to 180°", "Đúng rồi. Lấy 180° − 125° = 55°, chắc chắn đúng mà không cần đo.", "Correct. 180° − 125° = 55°, exact without needing to measure.", true),
        o("Không tính được nếu không có thước đo góc", "Cannot find it without a protractor", "Chỉ cần dùng tính chất hai góc kề bù có tổng 180° là tính được ngay.", "You only need the fact that adjacent angles on a straight line add up to 180°.")],
      "Hai góc kề nhau tạo bởi hai thanh thẳng cắt nhau là hai góc kề bù, nên góc cần tìm là 180° − 125° = 55°.",
      "Two adjacent angles formed by crossing straight sticks are supplementary, so 180° − 125° = 55°.", FIG["ang-proof-g3"]),
    q("ang-proof-g4", "explain", "ang-proof", "m7-angles", "Hai đường thẳng xy và zt cắt nhau tại O. Biết ∠xOz = 3 · ∠zOy. Không cần đo, lập luận nào tìm đúng số đo ∠zOy?", "Lines xy and zt intersect at O, with ∠xOz = 3 · ∠zOy. Without measuring, which reasoning correctly finds ∠zOy?",
      [
        o("Vì ∠xOz + ∠zOy = 180° nên 3 · ∠zOy = 180°, suy ra ∠zOy = 60°", "Since ∠xOz + ∠zOy = 180°, 3 · ∠zOy = 180°, so ∠zOy = 60°", "∠xOz chiếm 3 phần và ∠zOy chiếm 1 phần, tổng là 4 phần bằng 180°. Con tính lại 1 phần.", "∠xOz is 3 parts and ∠zOy is 1 part, making 4 parts equal to 180°. Work out 1 part again."),
        o("Vì hai góc kề bù có tổng 90° nên 4 · ∠zOy = 90°, suy ra ∠zOy = 22,5°", "Since supplementary angles sum to 90°, 4 · ∠zOy = 90°, so ∠zOy = 22.5°", "Hai góc kề bù có tổng bằng 180°, không phải 90°.", "Adjacent supplementary angles sum to 180°, not 90°."),
        o("Phải dùng thước đo góc trên hình vẽ mới biết được ∠zOy", "You must use a protractor on the drawing to find ∠zOy", "Chỉ từ tính chất kề bù và tỉ số 3 lần là tính chính xác được góc mà không cần đo.", "Using supplementary angles and the 3-to-1 ratio gives the exact angle without measuring."),
        o("Vì ∠xOz + ∠zOy = 180° nên 4 · ∠zOy = 180°, suy ra ∠zOy = 45°", "Since ∠xOz + ∠zOy = 180°, 4 · ∠zOy = 180°, so ∠zOy = 45°", "Đúng rồi. Dùng tính chất hai góc kề bù lập luận ra ngay ∠zOy = 45° và ∠xOz = 135°.", "Correct. Using supplementary angles gives ∠zOy = 45° and ∠xOz = 135°.", true)],
      "Vì ∠xOz và ∠zOy kề bù nên tổng bằng 180°. Thay ∠xOz = 3 · ∠zOy ta được 4 · ∠zOy = 180°, suy ra ∠zOy = 45°.",
      "Since ∠xOz and ∠zOy are supplementary, their sum is 180°. Substituting ∠xOz = 3 · ∠zOy gives 4 · ∠zOy = 180°, so ∠zOy = 45°.", FIG["ang-proof-g4"]),
    q("ang-bisect-g1", "compute", "ang-bisect", "m7-angles", "Tia Oz là tia phân giác của ∠xOy. Biết ∠xOz = 34°, tính số đo ∠xOy (độ).", "Ray Oz is the angle bisector of ∠xOy. Given ∠xOz = 34°, find ∠xOy in degrees.",
      [
        o("17°", "17°", "Con chia đôi 34°. ∠xOz đã là một nửa rồi, nên phải nhân đôi.", "You halved 34°. Angle xOz is already half, so double it."),
        o("68°", "68°", "Đúng rồi. Tia phân giác chia đôi góc, nên ∠xOy = 2 · 34° = 68°.", "Right. The bisector halves the angle, so angle xOy = 2 · 34° = 68°.", true),
        o("34°", "34°", "34° chỉ là ∠xOz, một nửa của ∠xOy.", "34° is only angle xOz, half of angle xOy."),
        o("146°", "146°", "Con lấy 180° − 34°. Hai góc ở đây không kề bù.", "You did 180° − 34°. These angles are not supplementary.")],
      "Vì Oz là tia phân giác của ∠xOy nên ∠xOy = 2 · ∠xOz = 2 · 34° = 68°.",
      "Since Oz bisects ∠xOy, ∠xOy = 2 · ∠xOz = 2 · 34° = 68°.", FIG["ang-bisect-g1"]),
    q("ang-bisect-g2", "find-error", "ang-bisect", "m7-angles", "Cho ∠mOn = 100°. Tia Ot nằm ngoài góc sao cho ∠mOt = 50°. Bảo kết luận Ot là tia phân giác của ∠mOn. Bảo sai ở đâu?", "Given ∠mOn = 100°, ray Ot lies outside the angle with ∠mOt = 50°. Bao says Ot bisects ∠mOn. What is wrong?",
      [
        o("∠mOt phải bằng 100° mới là tia phân giác", "∠mOt must be 100° to be a bisector", "Tia phân giác chia đôi góc 100° thành hai góc 50°, nhưng phải nằm bên trong góc.", "A bisector splits 100° into two 50° angles, and it must lie inside the angle."),
        o("Góc tù 100° không có tia phân giác", "An obtuse 100° angle has no bisector", "Mọi góc lớn hơn 0° và nhỏ hơn 180° đều có đúng một tia phân giác nằm bên trong nó.", "Every angle between 0° and 180° has a unique bisector inside it."),
        o("Tia phân giác phải nằm giữa hai cạnh của góc", "An angle bisector must lie between the two sides of the angle", "Đúng rồi. Tia Ot nằm ngoài ∠mOn nên không chia góc đó thành hai phần bằng nhau.", "Correct. Ray Ot is outside ∠mOn, so it cannot divide the angle into two equal parts.", true),
        o("Bảo nói đúng vì 50° bằng một nửa 100°", "Bao is right because 50° is half of 100°", "Điều kiện bằng một nửa chưa đủ; tia phân giác bắt buộc phải nằm giữa hai cạnh góc.", "Being half is not enough; the ray must also lie inside the angle.")],
      "Tia phân giác của một góc phải thoả mãn hai điều kiện: nằm giữa hai cạnh của góc và tạo với hai cạnh hai góc bằng nhau.",
      "An angle bisector must satisfy two conditions: lie between the two sides and form two equal angles with them.", FIG["ang-bisect-g2"]),
    q("ang-bisect-g3", "real-world", "ang-bisect", "m7-angles", "Con gấp đôi một chiếc quạt giấy mở góc 120° sao cho hai mép quạt trùng khít nhau. Nếp gấp tạo với mỗi mép quạt góc bao nhiêu độ?", "You fold a paper fan opened to 120° so its two edges match exactly. What angle does the fold make with each edge?",
      [
        o("30°", "30°", "Gấp đôi một lần chỉ chia góc 120° làm 2 phần bằng nhau, không phải 4 phần.", "Folding in half once splits 120° into 2 equal parts, not 4."),
        o("90°", "90°", "Nếp gấp chỉ tạo góc 90° nếu góc ban đầu là 180°. Hãy chia đôi 120°.", "The fold only makes 90° if the starting angle is 180°. Halve 120° instead."),
        o("240°", "240°", "Nửa góc phải nhỏ hơn góc ban đầu, nên con chia 120° cho 2.", "Half the angle must be smaller than the original, so divide 120° by 2."),
        o("60°", "60°", "Đúng rồi. Nếp gấp là tia phân giác chia góc 120° thành hai góc 60° bằng nhau.", "Correct. The fold is the angle bisector, splitting 120° into two 60° angles.", true)],
      "Khi hai mép quạt trùng khít, nếp gấp là tia phân giác của góc 120°, chia thành hai góc bằng 120° : 2 = 60°.",
      "When the edges align, the fold bisects the 120° angle into two equal angles of 120° / 2 = 60°.", FIG["ang-bisect-g3"]),
    q("ang-bisect-g4", "what-if", "ang-bisect", "m7-angles", "Cho hai góc kề bù ∠xOy và ∠yOz. Tia Om là phân giác ∠xOy, tia On là phân giác ∠yOz. Số đo ∠mOn bằng bao nhiêu?", "Angles ∠xOy and ∠yOz are adjacent and supplementary. Rays Om and On bisect them. What is ∠mOn?",
      [
        o("90°", "90°", "Đúng rồi. ∠mOn = 1/2 · (∠xOy + ∠yOz) = 1/2 · 180° = 90°.", "Correct. ∠mOn = 1/2 · (∠xOy + ∠yOz) = 1/2 · 180° = 90°.", true),
        o("180°", "180°", "180° là tổng cả hai góc ∠xOy và ∠yOz; ∠mOn chỉ lấy một nửa của mỗi góc.", "180° is the sum of both angles; ∠mOn only takes half of each angle."),
        o("45°", "45°", "Ta lấy nửa góc thứ nhất cộng nửa góc thứ hai, tức một nửa của 180°.", "Take half of the first angle plus half of the second, which is half of 180°."),
        o("Thay đổi tuỳ theo số đo ∠xOy", "Depends on the size of ∠xOy", "Dù ∠xOy lớn hay nhỏ, tổng ∠xOy + ∠yOz luôn bằng 180° nên một nửa tổng không đổi.", "Whatever ∠xOy is, ∠xOy + ∠yOz is always 180°, so half that sum stays constant.")],
      "Vì ∠mOy = 1/2 · ∠xOy và ∠yOn = 1/2 · ∠yOz nên ∠mOn = 1/2 · (∠xOy + ∠yOz) = 1/2 · 180° = 90°.",
      "Since ∠mOy = 1/2 · ∠xOy and ∠yOn = 1/2 · ∠yOz, ∠mOn = 1/2 · 180° = 90°.", FIG["ang-bisect-g4"]),
    q("tm-bisector-g1", "compute", "tm-bisector", "m7-triangle-medians-bisectors", "Điểm I là giao điểm ba đường phân giác của tam giác ABC. Khoảng cách từ I đến cạnh AB bằng 4 cm. Khoảng cách từ I đến cạnh BC bằng bao nhiêu cm?", "Point I is the intersection of the three angle bisectors of triangle ABC. The distance from I to side AB is 4 cm. What is the distance from I to side BC?",
      [
        o("2 cm", "2 cm", "Con chia đôi 4 cm. Khoảng cách từ I đến ba cạnh bằng nhau.", "You halved 4 cm. The distances from I to the three sides are equal."),
        o("8 cm", "8 cm", "Con nhân đôi 4 cm. Khoảng cách từ I đến ba cạnh bằng nhau.", "You doubled 4 cm. The distances from I to the three sides are equal."),
        o("4 cm", "4 cm", "Đúng rồi. I cách đều ba cạnh, nên I cách BC cũng 4 cm.", "Right. I is the same distance from all three sides, so 4 cm from BC too.", true),
        o("Chưa đủ dữ kiện để tính", "Not enough information", "Đã đủ rồi. I là giao điểm ba đường phân giác nên cách đều ba cạnh.", "There is enough. I is where the bisectors meet, so it is equally far from all sides.")],
      "Giao điểm ba đường phân giác của tam giác cách đều ba cạnh, nên khoảng cách từ I đến BC cũng bằng 4 cm.",
      "The intersection of the three angle bisectors is equidistant from all three sides, so the distance to BC is 4 cm.", FIG["tm-bisector-g1"]),
    q("tm-bisector-g2", "find-error", "tm-bisector", "m7-triangle-medians-bisectors", "I là giao điểm hai đường phân giác góc B, C của tam giác ABC. Dũng nói \"IA = IB = IC\". Dũng sai ở đâu?", "Point I is where the angle bisectors of B and C meet in triangle ABC. Dung says: \"So IA = IB = IC.\" What is Dung's mistake?",
      [
        o("Phải vẽ đủ cả ba đường phân giác thì IA = IB = IC", "Drawing all three bisectors makes IA = IB = IC", "Giao điểm hai đường phân giác cũng là giao điểm cả ba đường. Xem lại tính chất điểm này.", "The intersection of two angle bisectors is the intersection of all three. Check its property."),
        o("Dũng đúng vì I nằm chính giữa tam giác", "Dung is right because I is in the middle", "Trong tam giác thường, I không cách đều ba đỉnh. Xem lại tính chất giao điểm ba phân giác.", "In a general triangle, I is not equally far from the three vertices. Recall what the angle bisectors tell you."),
        o("I chỉ cách đều hai cạnh AB và AC", "I is only equidistant from AB and AC", "I nằm trên cả phân giác góc B và góc C. Con xét thêm khoảng cách từ I tới cạnh BC.", "I lies on the bisectors of angles B and C. Think about its distance to side BC as well."),
        o("I cách đều ba cạnh của tam giác, không phải cách đều ba đỉnh", "I is equidistant from the three sides, not the three vertices", "Đúng rồi. Giao điểm ba đường trung trực mới cách đều ba đỉnh A, B, C.", "Correct. The intersection of perpendicular bisectors is equidistant from the three vertices.", true)],
      "Giao điểm ba đường phân giác cách đều ba cạnh tam giác. Điểm cách đều ba đỉnh (OA = OB = OC) là giao điểm ba đường trung trực.",
      "The incentre is equidistant from the three sides. The point equidistant from the three vertices is the circumcentre.", FIG["tm-bisector-g2"]),
    q("tm-bisector-g3", "real-world", "tm-bisector", "m7-triangle-medians-bisectors", "Mảnh vải hình tam giác ABC có ba mép vải. Thợ may muốn đính một chiếc cúc nằm bên trong mảnh vải, cách đều cả ba mép vải. Đặt cúc ở đâu?", "A triangular piece of fabric ABC has three edges. A tailor wants to sew a button inside the fabric, equidistant from all three edges. Where should the button go?",
      [
        o("Giao điểm hai đường phân giác trong của tam giác ABC", "Intersection of two interior angle bisectors of triangle ABC", "Đúng rồi. Điểm nằm bên trong tam giác và cách đều ba cạnh là giao điểm ba đường phân giác trong.", "Correct. The point inside the triangle equidistant from all three sides is where the interior angle bisectors meet.", true),
        o("Giao điểm hai đường trung tuyến của tam giác ABC", "Intersection of two medians of triangle ABC", "Trong tam giác thường, trọng tâm không cách đều ba cạnh của tam giác.", "In a general triangle, the centroid is not equidistant from the three sides."),
        o("Giao điểm hai đường trung trực của tam giác ABC", "Intersection of two perpendicular bisectors of triangle ABC", "Trong tam giác thường, giao điểm ba đường trung trực cách đều ba đỉnh, không cách đều ba mép vải.", "In a general triangle, perpendicular bisectors meet at a point equidistant from the vertices, not the edges."),
        o("Giao điểm hai đường cao của tam giác ABC", "Intersection of two altitudes of triangle ABC", "Trong tam giác thường, trực tâm không cách đều ba cạnh của tam giác.", "In a general triangle, the orthocentre is not equidistant from the three sides.")],
      "Ba mép vải là ba cạnh của tam giác ABC. Điểm nằm bên trong tam giác và cách đều ba cạnh là giao điểm ba đường phân giác trong.",
      "The three edges are the triangle's sides. The interior point equidistant from all three sides is the intersection of the interior angle bisectors.", FIG["tm-bisector-g3"]),
    q("tm-bisector-g4", "compute", "tm-bisector", "m7-triangle-medians-bisectors", "Trong tam giác ABC, giao điểm ba đường phân giác là I. Biết ∠BAC = 70°, tính số đo ∠BAI (độ).", "In triangle ABC, I is the intersection of the three angle bisectors. Given ∠BAC = 70°, find ∠BAI in degrees.",
      [
        o("70°", "70°", "70° là cả góc A. AI chia góc A thành hai nửa bằng nhau.", "70° is the whole angle A. AI splits it into two equal halves."),
        o("35°", "35°", "Đúng rồi. AI là phân giác góc A nên ∠BAI = 70° : 2 = 35°.", "Right. AI bisects angle A, so angle BAI = 70° : 2 = 35°.", true),
        o("140°", "140°", "Con nhân đôi 70°. Tia phân giác chia đôi góc, không nhân đôi.", "You doubled 70°. A bisector halves the angle."),
        o("110°", "110°", "Con lấy 180° − 70°. Ở đây chỉ cần chia đôi góc A.", "You did 180° − 70°. Here you only halve angle A.")],
      "Vì ba đường phân giác đồng quy tại I nên AI là tia phân giác của ∠BAC. Suy ra ∠BAI = 70° : 2 = 35°.",
      "Since all three bisectors meet at I, AI bisects ∠BAC, so ∠BAI = 70° / 2 = 35°.", FIG["tm-bisector-g4"]),
    q("alt-circum-g1", "compute", "alt-circum", "m7-triangle-perpendicular-altitudes", "Điểm O là giao điểm ba đường trung trực của tam giác ABC. Biết OA = 6,5 cm, tính độ dài đoạn OC (cm).", "Point O is the intersection of the three perpendicular bisectors of triangle ABC. Given OA = 6.5 cm, find the length of OC in cm.",
      [
        o("13 cm", "13 cm", "Con nhân đôi 6,5 cm. Khoảng cách từ O đến ba đỉnh bằng nhau.", "You doubled 6.5 cm. The distances from O to the vertices are equal."),
        o("3,25 cm", "3.25 cm", "Con chia đôi 6,5 cm. Khoảng cách từ O đến ba đỉnh bằng nhau.", "You halved 6.5 cm. The distances from O to the vertices are equal."),
        o("Chưa đủ dữ kiện để tính", "Not enough information", "Đã đủ rồi. O là giao điểm ba đường trung trực nên OA = OB = OC.", "There is enough. O is where the perpendicular bisectors meet, so OA = OB = OC."),
        o("6,5 cm", "6.5 cm", "Đúng rồi. O cách đều ba đỉnh nên OC = OA = 6,5 cm.", "Right. O is equally far from the three vertices, so OC = OA = 6.5 cm.", true)],
      "Giao điểm ba đường trung trực của tam giác cách đều ba đỉnh, nên OC = OA = 6,5 cm.",
      "The intersection of the three perpendicular bisectors is equidistant from all three vertices, so OC = OA = 6.5 cm.", FIG["alt-circum-g1"]),
    q("alt-circum-g2", "find-error", "alt-circum", "m7-triangle-perpendicular-altitudes", "O là giao điểm hai đường trung trực của đoạn MN và đoạn MP trong tam giác MNP. Trang nói \"chưa chắc ON = OP\". Trang sai ở đâu?", "O is the intersection of the perpendicular bisectors of segments MN and MP in triangle MNP. Trang says \"ON = OP is not certain.\" What is wrong?",
      [
        o("Ta đã có OM = ON và OM = OP nên chắc chắn ON = OP", "We already have OM = ON and OM = OP, so ON = OP is guaranteed", "Đúng rồi. Nhờ tính chất bắc cầu, O tự động nằm trên đường trung trực của NP và ON = OP.", "Correct. Since OM = ON and OM = OP, ON = OP automatically holds and O lies on NP's bisector.", true),
        o("Trang đúng vì phải vẽ cả ba đường mới chứng minh được", "Trang is right; you must draw all three lines first", "Chỉ cần giao điểm của hai đường trung trực là đủ suy ra O cách đều cả ba đỉnh.", "Two perpendicular bisectors already suffice to prove O is equidistant from all three vertices."),
        o("O chỉ có OM = ON chứ không có OM = OP", "Only OM = ON holds, not OM = OP", "O nằm trên đường trung trực của MP nên cũng có OM = OP.", "Because O lies on the perpendicular bisector of MP, OM = OP also holds."),
        o("Điều đó chỉ đúng khi tam giác MNP là tam giác đều", "That only holds if triangle MNP is equilateral", "Tính chất ba đường trung trực đồng quy đúng với mọi tam giác.", "The three perpendicular bisectors meet at one point in every triangle.")],
      "O thuộc trung trực MN nên OM = ON; O thuộc trung trực MP nên OM = OP. Suy ra ON = OP mà không cần vẽ thêm đường thứ ba.",
      "O on MN's bisector gives OM = ON; O on MP's bisector gives OM = OP. Hence ON = OP immediately.", FIG["alt-circum-g2"]),
    q("alt-circum-g3", "real-world", "alt-circum", "m7-triangle-perpendicular-altitudes", "Công viên có ba cây cổ thụ A, B, C không thẳng hàng. Muốn vẽ vòng hoa hình tròn đi qua cả ba gốc cây, tâm vòng hoa đặt ở đâu?", "A park has three old trees A, B, and C not on a line. To draw a circular flower ring passing through all three trees, where should the centre be?",
      [
        o("Giao điểm các đường phân giác của tam giác ABC", "Intersection of the angle bisectors of triangle ABC", "Trong tam giác thường, giao điểm ba đường phân giác cách đều ba cạnh, không cách đều ba đỉnh A, B, C.", "In a general triangle, the angle bisector intersection is equidistant from the sides, not vertices A, B, and C."),
        o("Giao điểm các đường trung trực của tam giác ABC", "Intersection of the perpendicular bisectors of triangle ABC", "Đúng rồi. Tâm vòng tròn phải cách đều ba gốc cây A, B, C, đó là giao điểm ba đường trung trực.", "Correct. The circle's centre must be equidistant from A, B, and C, which is where the perpendicular bisectors meet.", true),
        o("Giao điểm các đường cao của tam giác ABC", "Intersection of the altitudes of triangle ABC", "Trong tam giác thường, trực tâm không cách đều ba đỉnh A, B, C.", "In a general triangle, the orthocentre is not equidistant from vertices A, B, and C."),
        o("Giao điểm các đường trung tuyến của tam giác ABC", "Intersection of the medians of triangle ABC", "Trong tam giác thường, trọng tâm không cách đều ba đỉnh A, B, C.", "In a general triangle, the centroid is not equidistant from vertices A, B, and C.")],
      "Tâm đường tròn đi qua A, B, C phải cách đều cả ba điểm đó, nên chính là giao điểm ba đường trung trực của tam giác ABC.",
      "The centre of a circle passing through A, B, and C must be equidistant from all three points, so it is the intersection of the perpendicular bisectors.", FIG["alt-circum-g3"]),
    q("alt-circum-g4", "what-if", "alt-circum", "m7-triangle-perpendicular-altitudes", "Với tam giác tù ABC, giao điểm O của ba đường trung trực nằm ở vị trí nào so với tam giác?", "For an obtuse triangle ABC, where does the intersection O of the three perpendicular bisectors lie?",
      [
        o("Luôn nằm bên trong mọi tam giác", "Always inside every triangle", "Chỉ tam giác nhọn mới có O nằm bên trong. Hãy thử vẽ trung trực của một tam giác tù.", "Only acute triangles have O inside. Try drawing the perpendicular bisectors of an obtuse triangle."),
        o("Nằm trùng với đỉnh góc tù A", "Coincides with the obtuse vertex A", "Nếu O trùng A thì OA = 0, không thể bằng OB và OC.", "If O were at A, OA would be 0, which cannot equal OB or OC."),
        o("Nằm bên ngoài tam giác ABC", "Outside triangle ABC", "Đúng rồi. Trong tam giác tù, giao điểm ba đường trung trực nằm ngoài tam giác, vẫn đảm bảo OA = OB = OC.", "Correct. In an obtuse triangle, the circumcentre lies outside the triangle while still satisfying OA = OB = OC.", true),
        o("Tam giác tù không có giao điểm ba đường trung trực", "An obtuse triangle has no such intersection", "Mọi tam giác đều có ba đường trung trực đồng quy tại một điểm O cách đều ba đỉnh.", "Every triangle has three concurrent perpendicular bisectors meeting at a single point O.")],
      "Trong tam giác nhọn O nằm trong, tam giác vuông O là trung điểm cạnh huyền, còn tam giác tù O nằm bên ngoài tam giác.",
      "O lies inside an acute triangle, at the hypotenuse midpoint of a right triangle, and outside an obtuse triangle.", FIG["alt-circum-g4"])
      ] },
    { id: "them-hinh-khoi", title: { vi: "Luyện thêm · Hình hộp và lăng trụ đứng", en: "Extra practice · Boxes and right prisms" },
      goal: { vi: "Đếm mặt, cạnh; hình khai triển; diện tích xung quanh và thể tích.", en: "Counting faces and edges; nets; lateral area and volume." },
      reviews: ["m7-prisms"],
      levels: [
        { key: "box-cube", title: { vi: "Hình hộp chữ nhật, hình lập phương", en: "Boxes and cubes" }, count: 4 },
        { key: "prism-faces", title: { vi: "Mặt, cạnh, hình khai triển lăng trụ", en: "Faces, edges and nets of prisms" }, count: 4 },
        { key: "prism-volume", title: { vi: "Thể tích lăng trụ đứng", en: "Volume of right prisms" }, count: 4 }],
      questions: [
    q("box-cube-g1", "compute", "box-cube", "m7-prisms", "Một hình hộp chữ nhật có chiều dài 8 cm, chiều rộng 5 cm và chiều cao 4 cm. Tính thể tích hình hộp đó (cm³).", "A rectangular prism is 8 cm long, 5 cm wide, and 4 cm high. Find its volume in cm³.",
      [
        o("160 cm³", "160 cm³", "Đúng rồi. V = 8 · 5 · 4 = 160 cm³.", "Right. V = 8 · 5 · 4 = 160 cm³.", true),
        o("17 cm³", "17 cm³", "Con cộng 8 + 5 + 4. Thể tích là tích ba kích thước.", "You added 8 + 5 + 4. Volume multiplies the three lengths."),
        o("104 cm³", "104 cm³", "104 là diện tích xung quanh (8 + 5) · 2 · 4. Đề hỏi thể tích.", "104 is the lateral area (8 + 5) · 2 · 4. The question asks for volume."),
        o("40 cm³", "40 cm³", "40 là diện tích đáy 8 · 5. Nhân tiếp với chiều cao 4 cm.", "40 is the base area 8 · 5. Multiply by the height 4 cm.")],
      "Thể tích hình hộp chữ nhật bằng tích ba kích thước: 8 · 5 · 4 = 160 cm³.",
      "Volume of a rectangular prism equals length · width · height: 8 · 5 · 4 = 160 cm³.", FIG["box-cube-g1"]),
    q("box-cube-g2", "find-error", "box-cube", "m7-prisms", "Một khối lập phương cạnh 4 cm. Quân nói: \"Khối lập phương này có 6 mặt, 8 đỉnh và 8 cạnh.\" Quân nói sai ở chi tiết nào?", "A cube has edge length 4 cm. Quan says: \"This cube has 6 faces, 8 vertices, and 8 edges.\" Which part is wrong?",
      [
        o("Hình lập phương chỉ có 4 mặt", "A cube only has 4 faces", "Hình lập phương có 4 mặt bên và 2 mặt đáy, tổng cộng 6 mặt.", "A cube has 4 lateral faces plus 2 bases, making 6 faces."),
        o("Hình lập phương có 12 cạnh, không phải 8 cạnh", "A cube has 12 edges, not 8 edges", "Đúng rồi. Hình lập phương có 6 mặt, 8 đỉnh và 12 cạnh bằng nhau.", "Correct. A cube has 6 faces, 8 vertices, and 12 equal edges.", true),
        o("Hình lập phương có 12 đỉnh", "A cube has 12 vertices", "Hình lập phương chỉ có 8 đỉnh (4 đỉnh trên, 4 đỉnh dưới). Hãy đếm lại số cạnh.", "A cube has only 8 vertices (4 on top and 4 on the bottom). Count the edges again."),
        o("Quân nói đúng cả ba số", "Quan got all three numbers right", "Hãy đếm lại số cạnh: 4 cạnh đáy trên, 4 cạnh đáy dưới và 4 cạnh bên.", "Count the edges again: 4 on the top face, 4 on the bottom face and 4 vertical edges.")],
      "Mọi hình hộp chữ nhật và hình lập phương đều có 6 mặt, 8 đỉnh và 12 cạnh. Quân nhầm số cạnh thành 8.",
      "Every rectangular prism and cube has 6 faces, 8 vertices, and 12 edges. Quan miscounted the edges as 8.", FIG["box-cube-g2"]),
    q("box-cube-g3", "real-world", "box-cube", "m7-prisms", "Bể cá hình hộp chữ nhật dài 50 cm, rộng 30 cm, cao 40 cm. Nước trong bể cao 30 cm. Thể tích nước là bao nhiêu cm³?", "A rectangular fish tank is 50 cm long, 30 cm wide, and 40 cm high. Water in the tank is 30 cm deep. What is the volume of water in cm³?",
      [
        o("60 000 cm³", "60,000 cm³", "Con dùng chiều cao cả bể 40 cm. Nước chỉ cao 30 cm.", "You used the full tank height of 40 cm. The water is only 30 cm deep."),
        o("15 000 cm³", "15,000 cm³", "Con tính phần trống cao 10 cm. Đề hỏi phần có nước.", "You found the empty part, 10 cm high. The question asks about the water."),
        o("45 000 cm³", "45,000 cm³", "Đúng rồi. Nước cao 30 cm nên V = 50 · 30 · 30 = 45 000 cm³.", "Right. The water is 30 cm deep, so V = 50 · 30 · 30 = 45,000 cm³.", true),
        o("1500 cm³", "1,500 cm³", "1500 là diện tích đáy 50 · 30. Nhân tiếp với mực nước 30 cm.", "1,500 is the base area 50 · 30. Multiply by the water depth 30 cm.")],
      "Khối nước có dạng hình hộp chữ nhật dài 50 cm, rộng 30 cm, cao 30 cm nên V = 50 · 30 · 30 = 45 000 cm³.",
      "The water forms a 50 cm · 30 cm · 30 cm prism, so its volume is 50 · 30 · 30 = 45,000 cm³.", FIG["box-cube-g3"]),
    q("box-cube-g4", "what-if", "box-cube", "m7-prisms", "Nếu tăng độ dài mỗi cạnh của một hình lập phương lên gấp 2 lần thì thể tích của nó thay đổi thế nào?", "If you double every edge length of a cube, how does its volume change?",
      [
        o("Tăng lên gấp 2 lần", "It becomes 2 times larger", "Cả ba chiều dài, rộng, cao đều gấp đôi nên thể tích nhân với 2 · 2 · 2.", "Length, width and height all double, so multiply the volume by 2 × 2 × 2."),
        o("Tăng lên gấp 4 lần", "It becomes 4 times larger", "Gấp 4 lần là diện tích một mặt (2²). Thể tích phải tính theo luỹ thừa bậc 3.", "Four times is for one face's area (2²). For volume, use the cube of the scale factor."),
        o("Tăng lên gấp 6 lần", "It becomes 6 times larger", "Thể tích tính bằng luỹ thừa bậc 3 (2³), không phải phép nhân 2 · 3.", "Volume uses the cube (2³), not the product 2 × 3."),
        o("Tăng lên gấp 8 lần", "It becomes 8 times larger", "Đúng rồi. (2a)³ = 2³ · a³ = 8a³, nên thể tích gấp 8 lần.", "Correct. (2a)³ = 8a³, so the volume becomes 8 times as large.", true)],
      "Khi cạnh mới là 2a, thể tích mới là (2a) · (2a) · (2a) = 8a³, gấp 8 lần thể tích cũ a³.",
      "With edge 2a, the new volume is (2a)³ = 8a³, which is 8 times the original volume a³.", FIG["box-cube-g4"]),
    q("prism-faces-g1", "compute", "prism-faces", "m7-prisms", "Một hình lăng trụ đứng tam giác có tổng cộng bao nhiêu cạnh (gồm cạnh đáy và cạnh bên)?", "How many edges in total (base edges and lateral edges) does a right triangular prism have?",
      [
        o("6 cạnh", "6 edges", "Con mới đếm cạnh của hai đáy. Còn 3 cạnh bên nữa.", "You only counted the base edges. There are 3 lateral edges too."),
        o("9 cạnh", "9 edges", "Đúng rồi. Hai đáy có 3 + 3 cạnh, thêm 3 cạnh bên là 9 cạnh.", "Right. The two bases have 3 + 3 edges, plus 3 lateral edges: 9.", true),
        o("5 cạnh", "5 edges", "5 là số mặt của lăng trụ tam giác, không phải số cạnh.", "5 is the number of faces, not edges."),
        o("12 cạnh", "12 edges", "12 cạnh là của hình hộp chữ nhật. Đáy tam giác chỉ có 3 cạnh.", "12 edges belong to a box. A triangular base has only 3 edges.")],
      "Lăng trụ đứng tam giác có 3 cạnh đáy dưới, 3 cạnh đáy trên và 3 cạnh bên, tổng cộng 3 + 3 + 3 = 9 cạnh.",
      "A triangular prism has 3 bottom edges, 3 top edges, and 3 lateral edges, making 9 edges in total.", FIG["prism-faces-g1"]),
    q("prism-faces-g2", "find-error", "prism-faces", "m7-prisms", "Vẽ hình khai triển lăng trụ đứng tam giác, Hà đặt cả 2 tam giác ở cùng một phía của dải 3 hình chữ nhật. Hà sai ở đâu?", "To draw the net of a right triangular prism, Ha places both triangles on the same side of the strip of 3 rectangles. What is wrong?",
      [
        o("Phải vẽ 4 hình chữ nhật mới đủ mặt bên", "She must draw 4 rectangles for the lateral faces", "Đáy là tam giác có 3 cạnh nên chỉ cần đúng 3 hình chữ nhật làm mặt bên.", "A triangular base has 3 edges, so only 3 rectangular lateral faces are needed."),
        o("Các mặt bên phải là hình tam giác", "The lateral faces must be triangles", "Các mặt bên của lăng trụ đứng luôn là hình chữ nhật, không phải tam giác.", "Lateral faces of a right prism are always rectangles, not triangles."),
        o("Hai mặt đáy tam giác phải nằm ở hai phía đối nhau của dải mặt bên", "The two triangular bases must be on opposite sides of the lateral strip", "Đúng rồi. Đặt cùng một phía thì khi gấp lại hai tam giác chồng lên nhau, để hở đáy còn lại.", "Correct. On the same side, they overlap when folded and leave the other end open.", true),
        o("Hà vẽ đúng vì đã có đủ 5 mặt", "Ha is right because there are 5 faces", "Đủ 5 mặt nhưng sai vị trí nên không gấp thành hình lăng trụ kín được.", "Having 5 faces is not enough; both bases on one side cannot fold into a closed prism.")],
      "Trong hình khai triển lăng trụ đứng, hai mặt đáy phải gắn ở hai cạnh đối diện nhau của dải mặt bên để đóng kín cả hai đầu.",
      "In a prism net, the two bases must attach to opposite edges of the lateral strip to close both ends.", FIG["prism-faces-g2"]),
    q("prism-faces-g3", "real-world", "prism-faces", "m7-prisms", "Chiếc lều cắm trại có dạng lăng trụ đứng tam giác với hai đầu là hai tam giác. Các mặt còn lại của lều là hình gì?", "A camping tent is shaped like a right triangular prism with two triangular ends. What shape are the remaining faces of the tent?",
      [
        o("3 hình tam giác", "3 triangles", "Lăng trụ đứng tam giác chỉ có 2 mặt đáy là tam giác. Xem lại hình dạng các mặt bên.", "A triangular prism has only 2 triangular bases. Check the shape of its lateral faces."),
        o("4 hình chữ nhật", "4 rectangles", "Đáy tam giác chỉ có 3 cạnh, nên hãy đếm lại số mặt bên (2 mái và 1 sàn).", "A triangular base has only 3 edges, so recount the lateral faces (2 roof sides and 1 floor)."),
        o("2 hình chữ nhật và 1 hình tam giác", "2 rectangles and 1 triangle", "Mọi mặt bên nối giữa hai đáy của lăng trụ đứng đều có cùng một hình dạng.", "Every lateral face connecting the two bases of a right prism has the same shape."),
        o("3 hình chữ nhật", "3 rectangles", "Đúng rồi. Hai mái nghiêng và mặt sàn đều là hình chữ nhật, tạo thành 3 mặt bên của lăng trụ đứng.", "Correct. The two roof panels and the floor are 3 rectangular lateral faces.", true)],
      "Mọi lăng trụ đứng tam giác đều gồm 2 mặt đáy là tam giác bằng nhau và 3 mặt bên là hình chữ nhật.",
      "Every right triangular prism has 2 congruent triangular bases and 3 rectangular lateral faces.", FIG["prism-faces-g3"]),
    q("prism-faces-g4", "compute", "prism-faces", "m7-prisms", "Hộp bánh dạng lăng trụ đứng tam giác có các cạnh đáy 6 cm, 8 cm, 10 cm và chiều cao 15 cm. Tính diện tích xung quanh (cm²).", "A cake box is a right triangular prism with base sides 6 cm, 8 cm, 10 cm and height 15 cm. Find its lateral surface area in cm².",
      [
        o("360 cm²", "360 cm²", "Đúng rồi. Chu vi đáy 6 + 8 + 10 = 24 cm, nhân chiều cao 15 cm được 360 cm².", "Right. Base perimeter 6 + 8 + 10 = 24 cm, times height 15 cm: 360 cm².", true),
        o("24 cm²", "24 cm²", "24 cm là chu vi đáy. Nhân tiếp với chiều cao 15 cm.", "24 cm is the base perimeter. Multiply by the height 15 cm."),
        o("180 cm²", "180 cm²", "Con chia đôi. Diện tích xung quanh là chu vi đáy nhân chiều cao, không chia 2.", "You halved it. Lateral area is base perimeter times height, with no halving."),
        o("90 cm²", "90 cm²", "90 cm² là một mặt bên 6 · 15. Phải cộng cả ba mặt bên.", "90 cm² is one side face, 6 · 15. Add all three side faces.")],
      "Chu vi đáy là 6 + 8 + 10 = 24 cm. Diện tích xung quanh bằng chu vi đáy nhân chiều cao: 24 · 15 = 360 cm².",
      "Base perimeter is 6 + 8 + 10 = 24 cm. Lateral area equals perimeter times height: 24 · 15 = 360 cm².", FIG["prism-faces-g4"]),
    q("prism-volume-g1", "compute", "prism-volume", "m7-prisms", "Một lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 6 cm và 8 cm. Chiều cao lăng trụ là 10 cm. Tính thể tích lăng trụ (cm³).", "A right prism has a right-triangle base with legs 6 cm and 8 cm, and height 10 cm. Find its volume in cm³.",
      [
        o("480 cm³", "480 cm³", "Con quên chia 2 khi tính diện tích tam giác đáy.", "You forgot to halve when finding the triangle base area."),
        o("24 cm³", "24 cm³", "24 cm² mới là diện tích đáy. Nhân tiếp với chiều cao 10 cm.", "24 cm² is only the base area. Multiply by the height 10 cm."),
        o("240 cm³", "240 cm³", "Đúng rồi. Diện tích đáy (6 · 8) : 2 = 24 cm², V = 24 · 10 = 240 cm³.", "Right. Base area (6 · 8) / 2 = 24 cm², V = 24 · 10 = 240 cm³.", true),
        o("140 cm³", "140 cm³", "Con cộng hai cạnh góc vuông. Diện tích tam giác vuông là (6 · 8) : 2.", "You added the two legs. The right-triangle area is (6 · 8) / 2.")],
      "Diện tích đáy tam giác vuông là (6 · 8) : 2 = 24 cm². Thể tích lăng trụ là 24 · 10 = 240 cm³.",
      "Base area is (6 · 8) / 2 = 24 cm². Volume equals base area times height: 24 · 10 = 240 cm³.", FIG["prism-volume-g1"]),
    q("prism-volume-g2", "find-error", "prism-volume", "m7-prisms", "Lăng trụ đứng tam giác có cạnh đáy 10 cm, đường cao đáy 6 cm, cao 12 cm. Nam tính V = 10 · 6 · 12 = 720 cm³. Nam sai ở đâu?", "A right triangular prism has base edge 10 cm, base altitude 6 cm, and height 12 cm. Nam computes V = 10 · 6 · 12 = 720 cm³. What is his mistake?",
      [
        o("Nam phải cộng ba số rồi nhân 2", "Nam should add the three numbers and multiply by 2", "Thể tích lăng trụ bằng diện tích đáy nhân chiều cao, không cộng các độ dài.", "Prism volume equals base area times height, not adding lengths."),
        o("Nam nhân sai 10 · 6 · 12", "Nam multiplied 10 · 6 · 12 incorrectly", "Phép nhân 10 · 6 · 12 = 720 đúng, nhưng đó là thể tích hình hộp chữ nhật chứ không phải lăng trụ tam giác.", "10 · 6 · 12 = 720 is right for a box, not a triangular prism."),
        o("Nam phải chia cho 3 vì đáy có 3 cạnh", "Nam should divide by 3 because the base has 3 sides", "Công thức thể tích lăng trụ đứng là S đáy · h (không chia 3). Kiểm tra lại cách tính S đáy.", "The volume of a right prism is base area × height (not divided by 3). Check how to find the base area."),
        o("Nam quên chia 2 khi tính diện tích tam giác đáy", "Nam forgot to divide by 2 for the triangular base area", "Đúng rồi. Diện tích tam giác đáy là (10 · 6) : 2 = 30 cm², nên thể tích đúng là 30 · 12 = 360 cm³.", "Correct. Base area is (10 · 6) / 2 = 30 cm², so the true volume is 30 · 12 = 360 cm³.", true)],
      "Diện tích đáy tam giác là 1/2 · 10 · 6 = 30 cm². Do đó V = 30 · 12 = 360 cm³, bằng một nửa kết quả của Nam.",
      "The triangular base area is 1/2 · 10 · 6 = 30 cm², so V = 30 · 12 = 360 cm³, half of Nam's result.", FIG["prism-volume-g2"]),
    q("prism-volume-g3", "real-world", "prism-volume", "m7-prisms", "Mương nước dài 20 m, mặt cắt hình thang có hai đáy 2 m, 1 m và sâu 1 m. Khi đầy mương, thể tích nước là bao nhiêu m³?", "An irrigation canal is 20 m long with a trapezoid cross-section of bases 2 m and 1 m, and depth 1 m. When full, what is the volume of water in m³?",
      [
        o("30 m³", "30 m³", "Đúng rồi. Mặt cắt (2 + 1) · 1 : 2 = 1,5 m², V = 1,5 · 20 = 30 m³.", "Right. Cross-section (2 + 1) · 1 / 2 = 1.5 m², V = 1.5 · 20 = 30 m³.", true),
        o("60 m³", "60 m³", "Con quên chia 2 khi tính diện tích hình thang.", "You forgot to halve when finding the trapezoid area."),
        o("40 m³", "40 m³", "Con chỉ lấy miệng mương 2 m. Mặt cắt là hình thang, không phải hình chữ nhật.", "You used only the 2 m top. The cross-section is a trapezoid, not a rectangle."),
        o("1,5 m³", "1.5 m³", "1,5 m² là diện tích mặt cắt. Nhân tiếp với chiều dài 20 m.", "1.5 m² is the cross-section area. Multiply by the length 20 m.")],
      "Diện tích mặt cắt hình thang là (2 + 1) · 1 : 2 = 1,5 m². Thể tích nước là 1,5 · 20 = 30 m³.",
      "Cross-section area is (2 + 1) · 1 / 2 = 1.5 m². Water volume is 1.5 · 20 = 30 m³.", FIG["prism-volume-g3"]),
    q("prism-volume-g4", "compute", "prism-volume", "m7-prisms", "Một khối gỗ dạng lăng trụ đứng tứ giác có thể tích 180 cm³ và chiều cao 12 cm. Tính diện tích mặt đáy của khối gỗ (cm²).", "A right quadrangular prism wooden block has volume 180 cm³ and height 12 cm. Find its base area in cm².",
      [
        o("2160 cm²", "2160 cm²", "Con nhân 180 với 12. Từ V = S · h, muốn tìm S thì chia V cho h.", "You multiplied 180 by 12. From V = S · h, find S by dividing V by h."),
        o("15 cm²", "15 cm²", "Đúng rồi. S đáy = V : h = 180 : 12 = 15 cm².", "Right. Base area = V / h = 180 ÷ 12 = 15 cm².", true),
        o("168 cm²", "168 cm²", "Con lấy 180 trừ 12. Từ V = S · h phải chia, không trừ.", "You did 180 − 12. From V = S · h, divide, do not subtract."),
        o("7,5 cm²", "7.5 cm²", "Con chia thêm cho 2. Đáy tứ giác không chia 2 như tam giác.", "You also halved it. A four-sided base is not halved like a triangle.")],
      "Từ công thức V = S đáy · h, suy ra S đáy = V : h = 180 : 12 = 15 cm².",
      "From V = Base Area · h, we get Base Area = V / h = 180 ÷ 12 = 15 cm².", FIG["prism-volume-g4"])
      ] },
    /* Câu đề thi của bài m7-data-problems. Chương V là học kỳ 1, ngoài lịch đề tháng và đề ôn cuối năm (Chương VI–X), nên đặt ở bộ luyện này. */
    { id: "them-du-lieu", title: { vi: "Luyện thêm · Số liệu và biểu đồ gây hiểu lầm", en: "Extra practice · Invalid data and misleading charts" },
      goal: { vi: "Ba câu kiểu đề thi: nhận biết, thông hiểu, vận dụng.", en: "Three exam-style questions: recall, understanding, applying." },
      reviews: ["m7-data-problems"],
      levels: [
        { key: "dp-check", title: { vi: "Số liệu vô lí, biểu đồ gây hiểu lầm", en: "Invalid data, misleading charts" }, count: 2 },
        { key: "dp-decide", title: { vi: "Quyết định từ dữ liệu", en: "Deciding from data" }, count: 1 }],
      questions: [
    q("dp-check-g1", "explain", "dp-check", "m7-data-problems", "Trong một biểu đồ hình quạt tròn vẽ đúng, tổng các tỉ lệ phần trăm của tất cả các hình quạt luôn bằng bao nhiêu?", "In a valid pie chart, what must the percentages of all slices add up to?",
      [
        o("50%", "50%", "50% chỉ là một nửa hình tròn. Cả hình tròn phải là toàn bộ dữ liệu.", "50% is only half the circle. The whole circle represents all of the data."),
        o("100%", "100%", "Đúng rồi. Cả hình tròn biểu diễn toàn bộ dữ liệu.", "Right. The whole circle stands for all the data.", true),
        o("360%", "360%", "360 là số độ của cả hình tròn, không phải đơn vị phần trăm.", "360 is the number of degrees in a full circle, not a percentage."),
        o("Tuỳ vào số lượng nhóm dữ liệu", "Depends on the number of groups", "Dù chia mấy nhóm thì cả hình tròn vẫn biểu diễn toàn bộ dữ liệu.", "No matter how many groups there are, the full circle still shows the whole data set.")],
      "Cả hình tròn biểu diễn toàn bộ dữ liệu nên tổng phần trăm luôn đúng 100%.",
      "The whole circle represents all data, so the percentages always sum to 100%."),
    q("dp-check-g2", "explain", "dp-check", "m7-data-problems", "Một biểu đồ cột có trục đứng bắt đầu từ 50 thay vì 0 sẽ dễ gây ra hiểu lầm nào cho người xem?", "What misunderstanding can a bar chart cause if its vertical axis starts at 50 instead of 0?",
      [
        o("Làm các cột trông ngắn bằng nhau", "Makes bars look equally short", "Cắt trục từ 50 làm phần chênh lệch phía trên trông lớn hơn hẳn, không bằng nhau.", "Starting at 50 makes differences look much bigger, not equal."),
        o("Làm thay đổi thứ tự cột lớn và cột bé", "Reverses which bar is larger", "Cột lớn hơn vẫn đứng cao hơn, chỉ tỉ lệ chênh lệch bị phóng đại.", "The larger bar stays taller; only the visual ratio is exaggerated."),
        o("Làm chênh lệch giữa các cột trông lớn hơn thực tế", "Makes gaps between bars look larger than reality", "Đúng rồi. 56 chỉ hơn 52 có 4, nhưng cột B trông cao gấp ba cột A.", "Right. 56 is only 4 more than 52, yet bar B looks three times as tall.", true),
        o("Không gây hiểu lầm gì nếu có màu đẹp", "Causes no confusion if nicely coloured", "Màu sắc không sửa được việc mắt bị đánh lừa khi trục đứng bị cắt gốc 0.", "Nice colours do not fix a distorted scale caused by cutting off 0.")],
      "Trục đứng không bắt đầu từ 0 làm chiều cao cột không còn tỉ lệ đúng với số liệu thật, dễ phóng đại chênh lệch.",
      "Skipping 0 breaks true height proportions, exaggerating differences between bars.", FIG["dp-check-g2"]),
    q("dp-decide-g1", "real-world", "dp-decide", "m7-data-problems", "Khảo sát 80 học sinh ăn sáng: Bánh mì 40%, Xôi 35%, Phở 25%. Căng tin cần chuẩn bị nhiều bánh mì hơn phở bao nhiêu suất?", "A survey of 80 Grade 7 students on breakfast shows Bread 40%, Sticky rice 35%, Pho 25%. How many more bread servings than pho should the canteen prepare?",
      [
        o("15 suất", "15 servings", "15% là hiệu tỉ lệ phần trăm, chưa phải số suất. Con hãy tính 15% của 80 học sinh.", "15% is the percentage difference, not the number of meals. Work out 15% of 80 students."),
        o("32 suất", "32 servings", "32 suất là số bạn chọn bánh mì (40% của 80). Con tính thêm số suất phở rồi trừ.", "32 is the number choosing banh mi (40% of 80). Find the pho count and subtract."),
        o("20 suất", "20 servings", "20 suất là số bạn chọn phở (25% của 80), không phải phần bánh mì nhiều hơn phở.", "20 is the pho servings, not how many more chose bread."),
        o("12 suất", "12 servings", "Đúng rồi. 32 − 20 = 12 suất.", "Right. 32 − 20 = 12 servings.", true)],
      "Bánh mì có 80 × 40% = 32 suất, phở có 80 × 25% = 20 suất. Chênh lệch là 32 − 20 = 12 suất (hoặc 80 × 15% = 12).",
      "Bread has 80 × 40% = 32 servings and pho has 80 × 25% = 20, a difference of 12 servings.", FIG["dp-decide-g1"])
      ] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3SkillDrills, toan7: KL.toan7SkillDrills };
})(typeof window === 'undefined' ? globalThis : window);

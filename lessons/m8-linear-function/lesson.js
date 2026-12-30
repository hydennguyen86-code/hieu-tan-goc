/* [Qoder-dot11] m8-linear-function — Hàm số bậc nhất và đồ thị của nó.
 * SGK Toán 8 tập hai, Chương VII Bài 28: trang in 47–50 = trang PDF 48–51 (sách scan, đọc trực tiếp).
 * Toàn bộ câu hỏi, số liệu, hình và lời giải tự soạn; lấy ý đồ và dữ liệu gốc từ SGK (ghi "SGK Toán 8 tr. X").
 *
 * Năm cụm kỹ năng (kiểu IXL), mỗi câu gắn q.skills:
 *   C1 "Nhận diện hàm số bậc nhất (a ≠ 0)"      — concept, reason   : check-linear-form, which-linear
 *   C2 "Chỉ ra hệ số a và b"                    — concept, compute  : coefficients, taxi
 *   C3 "Tính giá trị f(x), tìm x khi biết f(x)" — compute, reason   : value, table-error, solve-for-x, phone-bill
 *   C4 "Vẽ đồ thị từ hai điểm, kiểm tra điểm"   — visual, reason    : on-graph, tilt-what-if, bus-graph
 *   C5 "Dịch giữa công thức – bảng số – lời văn"— apply, compute    : taxi, shirts, bus-distance, temperature
 * Widget "line-lab": hai điểm kéo được + thanh trượt a, b + nút kiểm tra điểm (widgets.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, esc = KL.svg.esc;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#2563eb',
    ORANGE = '#ea580c', PURPLE = '#7c3aed', TEAL = '#0d9488';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /** one-line neutral text, identical in both languages (formulas, numbers, coordinates) */
  function F(x, y, s, size, fill, anchor) {
    var fs = Math.max(18, size || 22);
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + fs +
      '" font-weight="800" fill="' + (fill || INK) + '">' + esc(String(s)) + '</text>';
  }
  /** bilingual label (Rule 91: vi >= 21, en >= 18, dy >= 1.15 * vi.fs) */
  function L(x, y, vi, en, size, fill, anchor) {
    var fs = Math.max(21, size || 21);
    var enFs = Math.max(18, Math.round(fs * 0.85));
    var dy = Math.ceil(fs * 1.15);
    var anc = anchor || 'middle', col = fill || INK;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="800" fill="' + col + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="700" fill="' + col + '">' + esc(en) + '</text>' +
      '</g>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 6) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  /** chấm trên mặt phẳng toạ độ, tính theo toạ độ thật (x, y) */
  function pt(x, y, r, fill) { return dot(gx(x), gy(y), r, fill); }

  /* ---------- mặt phẳng toạ độ dùng chung cho hình tĩnh (400 × 220) ---------- */
  var OX = 200, OY = 112, UU = 16, VX = 11, VY = 6;
  function gx(x) { return +(OX + x * UU).toFixed(1); }
  function gy(y) { return +(OY - y * UU).toFixed(1); }
  function axes() {
    var s = '', x, y;
    for (x = -VX; x <= VX; x++) s += '<line x1="' + gx(x) + '" y1="6" x2="' + gx(x) + '" y2="214" stroke="#e2e8f0" stroke-width="1"/>';
    for (y = -VY; y <= VY; y++) s += '<line x1="26" y1="' + gy(y) + '" x2="374" y2="' + gy(y) + '" stroke="#e2e8f0" stroke-width="1"/>';
    s += '<line x1="20" y1="' + OY + '" x2="380" y2="' + OY + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + OX + '" y1="210" x2="' + OX + '" y2="10" stroke="' + INK + '" stroke-width="2"/>';
    s += '<path d="M380,' + OY + ' l-11,-6 v12 z" fill="' + INK + '"/><path d="M' + OX + ',10 l-6,11 h12 z" fill="' + INK + '"/>';
    s += F(384, OY + 16, 'x', 18, MUTED) + F(OX - 14, 22, 'y', 18, MUTED);
    return s;
  }
  /** số trên trục và chữ O: mỗi số chọn bên không bị đường nào chạy qua; cả hai bên đều vướng thì bỏ số đó.
   *  lines: các đường [a, b]; dots: các chấm [x, y] */
  function ticks(lines, dots, xs) {
    var s = '<g stroke="#f8fafc" stroke-width="4" paint-order="stroke" stroke-linejoin="round">';
    function free(cx, base, w) {
      var l = cx - w / 2 - 3, r = cx + w / 2 + 3, t = base - 16, b = base + 6;
      return !lines.some(function (ab) {
        for (var i = 0; i <= 40; i++) { var y = gy(ab[0] * ((l + (r - l) * i / 40) - OX) / UU + ab[1]); if (y > t && y < b) return true; }
        for (i = 0; i <= 20; i++) { var X = ab[0] ? gx(((OY - (t + (b - t) * i / 20)) / UU - ab[1]) / ab[0]) : -1; if (X > l && X < r) return true; }
        return false;
      }) && !dots.some(function (d) { return gx(d[0]) + 10 > l && gx(d[0]) - 10 < r && gy(d[1]) + 10 > t && gy(d[1]) - 10 < b; });
    }
    function place(txt, spots) {
      var w = txt.length * 9.9;
      for (var i = 0; i < spots.length; i++) {
        var cx = spots[i][0] + (spots[i][2] || 0) * w / 2;
        if (free(cx, spots[i][1], w)) { s += F(+cx.toFixed(1), spots[i][1], txt, 18, MUTED); return; }
      }
    }
    (xs || [-6, -3, 3, 6]).forEach(function (v) { place(String(v).replace('-', '−'), [[gx(v), OY + 20], [gx(v), OY - 8]]); });
    [-3, 3].forEach(function (v) { place(String(v).replace('-', '−'), [[OX - 9, gy(v) + 6, -1], [OX + 9, gy(v) + 6, 1]]); });
    place('O', [[OX - 10, OY + 20], [OX + 12, OY + 20], [OX - 10, OY - 8], [OX + 12, OY - 8]]);
    return s + '</g>';
  }
  /** đoạn thẳng vẽ đồ thị y = ax + b, cắt theo khung nhìn */
  function line(a, b, color, width, dash) {
    var cand = [-VX, VX];
    if (a !== 0) cand.push((VY - b) / a, (-VY - b) / a);
    var good = cand.filter(function (x) { return x >= -VX - 1e-9 && x <= VX + 1e-9; })
      .map(function (x) { return { x: x, y: a * x + b }; })
      .filter(function (p) { return p.y >= -VY - 1e-9 && p.y <= VY + 1e-9; });
    if (good.length < 2) good = [{ x: -VX, y: a * -VX + b }, { x: VX, y: a * VX + b }];
    good.sort(function (u, v) { return u.x - v.x; });
    return '<line class="lf-static-line" x1="' + gx(good[0].x) + '" y1="' + gy(good[0].y) + '" x2="' + gx(good[good.length - 1].x) +
      '" y2="' + gy(good[good.length - 1].y) + '" stroke="' + (color || PURPLE) + '" stroke-width="' + (width || 3.5) +
      '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  /** mặt phẳng toạ độ: lines và dots chỉ để số trên trục tránh nét vẽ */
  function plane(inner, lines, dots, xs) {
    return card(axes() + inner + ticks(lines, dots || [], xs), 220);
  }

  /* ---------- bảng giá trị 2 hàng (trung tính về ngôn ngữ: chỉ số và công thức) ---------- */
  function valTable(topLabel, bottomLabel, xs, ys) {
    var n = xs.length, x0 = 10, labW = 124, cellW = (380 - labW) / n, y0 = 44, rowH = 46, s = '';
    s += box(x0, y0, 380, rowH * 2, '#fff', '#94a3b8');
    s += '<line x1="' + x0 + '" y1="' + (y0 + rowH) + '" x2="' + (x0 + 380) + '" y2="' + (y0 + rowH) + '" stroke="#94a3b8" stroke-width="2"/>';
    s += '<line x1="' + (x0 + labW) + '" y1="' + y0 + '" x2="' + (x0 + labW) + '" y2="' + (y0 + rowH * 2) + '" stroke="#94a3b8" stroke-width="2"/>';
    for (var i = 1; i < n; i++) {
      var cx = x0 + labW + i * cellW;
      s += '<line x1="' + cx + '" y1="' + y0 + '" x2="' + cx + '" y2="' + (y0 + rowH * 2) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    }
    s += F(x0 + labW / 2, y0 + 30, topLabel, 19);
    s += F(x0 + labW / 2, y0 + rowH + 30, bottomLabel, 18);
    for (i = 0; i < n; i++) {
      var mx = x0 + labW + cellW * (i + 0.5);
      s += F(mx, y0 + 30, String(xs[i]).replace('-', '−'), 19);
      s += F(mx, y0 + rowH + 30, String(ys[i]).replace('-', '−'), 19);
    }
    return card(s, 180);
  }

  /* ---------- hình 1: chuyến xe mở đầu (9 km, 50 km/h) ---------- */
  var picRoad = card(
    '<line x1="26" y1="138" x2="374" y2="138" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="26" y1="150" x2="374" y2="150" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 8"/>' +
    dot(62, 138, 7, INK) + dot(176, 138, 7, INK) + dot(336, 138, 7, INK) +
    box(212, 92, 62, 28, '#fbbf24', ORANGE) +
    '<rect x="220" y="97" width="16" height="10" rx="2" fill="#fff"/>' +
    '<rect x="242" y="97" width="22" height="10" rx="2" fill="#fff"/>' +
    '<circle cx="224" cy="126" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<circle cx="262" cy="126" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M62,120 h114" stroke="' + TEAL + '" stroke-width="2.5"/>' +
    '<path d="M62,120 v8 M176,120 v8" stroke="' + TEAL + '" stroke-width="2.5"/>' +
    KL.svg.arrow(284, 106, 344, 106, PURPLE, 4) +
    F(119, 110, '9 km', 18, TEAL) + F(316, 92, '50 km/h', 18, PURPLE) +
    L(62, 180, 'Trung tâm', 'Centre', 21, INK) +
    L(176, 180, 'Bến xe', 'Station', 21, INK) +
    L(336, 180, 'Bến sau', 'Next stop', 21, INK) +
    L(200, 34, 'Hình không theo tỉ lệ', 'Not to scale', 21, MUTED),
    230);

  /* ---------- hình 2: bảng số của chuyến xe mở đầu ---------- */
  var picBusTable = valTable('t (h)', 'd (km)', [1, 2, 3, 4, 5], [59, 109, 159, 209, 259]);

  /* ---------- hình 3: khớp dạng y = ax + b ---------- */
  var picForm = card(
    box(14, 62, 172, 56, '#e0f2fe', BLUE) + F(100, 98, 'd = 50t + 9', 21) +
    box(214, 62, 172, 56, '#ede9fe', PURPLE) + F(300, 98, 'y = ax + b', 21) +
    KL.svg.arrow(186, 90, 214, 90, MUTED, 4) +
    '<path d="M99,118 V148 H300 V118" fill="none" stroke="' + TEAL + '" stroke-width="2.5"/>' +
    '<path d="M144,118 V164 H340 V118" fill="none" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(100, 174, 'a = 50', 19, TEAL) + F(340, 192, 'b = 9', 19, ORANGE),
    220);

  /* ---------- hình 4: a = 0 thì đường nằm ngang ---------- */
  var picFlat = plane(
    line(0, 5, MUTED, 4, '9 6') + pt(0, 5, 7, MUTED) +
    L(296, 62, 'y luôn bằng 5', 'y stays 5', 21, RED) +
    F(96, 190, 'y = 0 · x + 5', 19, RED),
    [[0, 5]], [[0, 5]]);

  /* ---------- hình 5: hai điểm dựng đường thẳng ---------- */
  var picTwoPoints = plane(
    line(2, 3, PURPLE, 3.5) + pt(0, 3, 8, BLUE) + pt(1, 5, 8, ORANGE) +
    F(140, 58, 'P(0; 3)', 18, BLUE) + F(278, 40, 'Q(1; 5)', 18, ORANGE),
    [[2, 3]], [[0, 3], [1, 5]]);

  /* ---------- hình 6: mọi điểm trên đường thẳng đều thoả ---------- */
  var picCheckPoint = plane(
    line(2, 3, PURPLE, 3.5) + pt(1, 5, 8, GREEN) +
    '<path d="M' + gx(1) + ',' + gy(5) + ' V' + OY + ' M' + gx(1) + ',' + gy(5) + ' H' + OX + '" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    F(270, 34, 'M(1; 5)', 18, GREEN) + F(300, 186, '2 · 1 + 3 = 5', 18, GREEN),
    [[2, 3]], [[1, 5]]);

  /* ---------- hình 7: a lớn lên thì đường dốc lên ---------- */
  var picTilt = plane(
    line(1, 2, '#94a3b8', 3, '8 6') + line(2, 2, BLUE, 3.5) + line(3, 2, PURPLE, 4) +
    pt(0, 2, 8, GREEN) +
    '<path d="M36,30 H66" stroke="' + PURPLE + '" stroke-width="4"/><path d="M36,54 H66" stroke="' + BLUE + '" stroke-width="3.5"/><path d="M36,78 H66" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 6"/>' +
    F(76, 36, 'a = 3', 18, PURPLE, 'start') + F(76, 60, 'a = 2', 18, BLUE, 'start') + F(76, 84, 'a = 1', 18, MUTED, 'start'),
    [[1, 2], [2, 2], [3, 2]], [[0, 2]]);
  /* câu tilt-what-if: chỉ vẽ đường lúc đầu (a = 1, b = −2) */
  var picShift = plane(
    line(1, -2, BLUE, 3.5) + pt(0, -2, 8, GREEN) + pt(2, 0, 8, ORANGE) +
    F(216, 160, '(0; −2)', 18, GREEN, 'start') + F(242, 134, '(2; 0)', 18, ORANGE, 'start') + F(296, 34, 'y = x − 2', 18, BLUE, 'end'),
    [[1, -2]], [[0, -2], [2, 0]], [-6, -3]);

  /* ---------- hình 8: bảng của y = 4x − 3 có một ô sai, không tô ô nào ---------- */
  var picBadTable = valTable('x', 'y = 4x − 3', [0, 1, 2, 3], [-3, 1, 6, 9]);

  /* ---------- hình 9: hoá đơn taxi (không ghi sẵn công thức đáp án) ---------- */
  var picTaxi = card(
    box(110, 8, 180, 60, '#fbbf24', ORANGE) + L(200, 33, 'Taxi giả sử', 'Sample taxi', 21, INK) +
    box(36, 80, 328, 114, '#f8fafc', '#94a3b8') +
    L(54, 108, 'Mở cửa', 'Door fee', 21, INK, 'start') + F(346, 108, '11 000', 21, TEAL, 'end') +
    L(54, 160, 'Mỗi km', 'Per km', 21, INK, 'start') + F(346, 160, '13 500', 21, PURPLE, 'end') +
    L(200, 222, 'Tổng tiền y = ?', 'Total fare y = ?', 21, INK),
    258);

  /* ---------- hình 10: mặt phẳng toạ độ cho câu bus-graph (d = 7 + 60t, không lộ 127) ---------- */
  var picBusGraph = (function () {
    var x0 = 62, y0 = 180, sx = 86, sy = 0.72;
    function tx(t) { return +(x0 + t * sx).toFixed(1); }
    function td(d) { return +(y0 - d * sy).toFixed(1); }
    var s = '';
    for (var t = 1; t <= 3; t++) s += '<line x1="' + tx(t) + '" y1="22" x2="' + tx(t) + '" y2="' + y0 + '" stroke="#e2e8f0" stroke-width="1"/>';
    [50, 100, 150, 200].forEach(function (d) { s += '<line x1="' + x0 + '" y1="' + td(d) + '" x2="366" y2="' + td(d) + '" stroke="#e2e8f0" stroke-width="1"/>'; });
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="372" y2="' + y0 + '" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="18" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<path d="M372,' + y0 + ' l-10,-5 v10 z" fill="' + INK + '"/><path d="M' + x0 + ',18 l-5,10 h10 z" fill="' + INK + '"/>';
    s += '<line class="bg-line" x1="' + tx(0) + '" y1="' + td(7) + '" x2="' + tx(3) + '" y2="' + td(187) + '" stroke="' + TEAL + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M' + tx(2) + ',' + y0 + ' V' + td(127) + ' H' + x0 + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += dot(tx(0), td(7), 6, BLUE) + dot(tx(2), td(127), 8, ORANGE, '#fff');
    s += F(tx(2) + 12, td(127) + 28, '(2; ?)', 21, ORANGE, 'start');
    s += F(172, 44, 'd = 7 + 60t', 21, TEAL);
    s += F(tx(1), y0 + 24, '1', 18, MUTED) + F(tx(2), y0 + 24, '2', 18, ORANGE) + F(tx(3), y0 + 24, '3', 18, MUTED);
    s += F(382, y0 + 6, 't', 18, INK);
    s += F(x0 - 12, td(100) + 6, '100', 18, MUTED, 'end') + F(x0 - 12, td(200) + 6, '200', 18, MUTED, 'end');
    s += F(x0 - 12, y0 + 20, 'O', 18, MUTED, 'end') + F(x0 + 18, 28, 'd', 18, INK);
    return card(s, 224);
  })();

  /* ---------- hình tổng kết ---------- */
  var miniAx = function (x, y) {
    return '<line x1="' + (x + 6) + '" y1="' + (y + 44) + '" x2="' + (x + 84) + '" y2="' + (y + 44) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
      '<line x1="' + (x + 22) + '" y1="' + (y + 74) + '" x2="' + (x + 22) + '" y2="' + (y + 6) + '" stroke="' + MUTED + '" stroke-width="2"/>';
  };
  function sumCell(i, X, Y, draw, vi, en) {
    var xi = 6 + 97 * i;
    return box(X, Y, 190, 136, '#fff', '#cbd5e1') +
      '<g transform="translate(' + (X + 47 - xi) + ',' + (Y - 68) + ')">' + miniAx(xi, 70) + draw + '</g>' +
      L(X + 95, Y + 100, vi, en, 21);
  }
  var picSummary = card(
    box(126, 8, 148, 38, '#ddd6fe', PURPLE) + F(200, 34, 'y = ax + b', 21) +
    '<path d="M200,46 V53 M101,53 H299 M101,53 V60 M299,53 V60" fill="none" stroke="' + MUTED + '" stroke-width="2"/>' +
    sumCell(0, 6, 60, '<line x1="20" y1="128" x2="88" y2="80" stroke="' + PURPLE + '" stroke-width="3.5"/>', 'a: độ dốc', 'a: tilt') +
    sumCell(1, 204, 60, '<line x1="117" y1="112" x2="185" y2="96" stroke="' + BLUE + '" stroke-width="3.5"/>' + dot(125, 110, 6, BLUE), 'b: điểm đầu', 'b: start') +
    sumCell(2, 6, 204, '<line x1="214" y1="126" x2="282" y2="76" stroke="' + ORANGE + '" stroke-width="3"/>' + dot(232, 114, 6, ORANGE) + dot(268, 86, 6, ORANGE), 'Hai điểm', 'Two points') +
    sumCell(3, 204, 204, '<line x1="311" y1="122" x2="379" y2="82" stroke="' + TEAL + '" stroke-width="3"/>' + dot(345, 102, 7, GREEN) +
      '<path d="M338,96 l6 7 l12 -14" fill="none" stroke="' + GREEN + '" stroke-width="3"/>', 'Điểm thuộc', 'On the line'),
    348);

  /* ---------- 4 thẻ chốt ---------- */
  var kpForm = card(
    box(58, 74, 284, 62, '#ede9fe', PURPLE) + F(200, 112, 'y = ax + b', 26) +
    F(200, 166, 'a ≠ 0', 22, RED), 220);
  var kpRoles = plane(
    line(2, 3, PURPLE, 3.5) + pt(0, 3, 8, BLUE) +
    '<path d="M' + gx(0) + ',' + gy(3) + ' h' + UU + ' v' + -2 * UU + '" fill="none" stroke="' + TEAL + '" stroke-width="3"/>' +
    F(228, 56, 'a = 2', 18, TEAL, 'start') + F(146, 58, 'b = 3', 18, BLUE), [[2, 3]], [[0, 3]]);
  var kpTwo = plane(
    line(-2, 2, ORANGE, 3.5) + pt(0, 2, 8, BLUE) + pt(2, -2, 8, ORANGE) +
    F(216, 78, '(0; 2)', 18, BLUE, 'start') + F(250, 158, '(2; −2)', 18, ORANGE, 'start'), [[-2, 2]], [[0, 2], [2, -2]]);
  var kpPoint = plane(
    line(0.5, 1, TEAL, 3.5) + pt(4, 3, 8, GREEN) +
    '<path d="M' + gx(4) + ',' + gy(3) + ' V' + OY + ' M' + gx(4) + ',' + gy(3) + ' H' + OX + '" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    '<g class="bi-svg"><text class="vi" x="290" y="190" text-anchor="middle" font-size="21" font-weight="800" fill="' + GREEN + '">3 = 0,5 · 4 + 1</text>' +
    '<text class="en en-swap" x="290" y="190" text-anchor="middle" font-size="21" font-weight="800" fill="' + GREEN + '">3 = 0.5 · 4 + 1</text></g>' +
    F(234, 48, '(4; 3)', 18, GREEN), [[0.5, 1]], [[4, 3]]);

  /* ================= BÀI ================= */
  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 3 "Linear Relationships", CC BY 4.0; words and pictures our own) */
  /* why: the table of y = 2x + 1 for x = 0, 1, 2, 3, then the same four pairs as points: own grid, origin (244, 186), 22 px per unit */
  var picTableLine = (function () {
    var O = { x: 244, y: 186 }, U = 22, s = '', i, rows = [0, 1, 2, 3];
    function px(x) { return +(O.x + x * U).toFixed(1); }
    function py(y) { return +(O.y - y * U).toFixed(1); }
    s += F(85, 36, 'y = 2x + 1', 20, BLUE);
    s += '<rect x="20" y="50" width="130" height="30" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>' + F(45, 72, 'x', 18) + F(110, 72, 'y', 18) +
      '<line x1="70" y1="50" x2="70" y2="200" stroke="#94a3b8" stroke-width="1.5"/>';
    rows.forEach(function (x, k) {
      var y0 = 80 + k * 30;
      s += '<rect class="row" data-x="' + x + '" data-y="' + (2 * x + 1) + '" x="20" y="' + y0 + '" width="130" height="30" fill="none" stroke="#94a3b8" stroke-width="1.5"/>' +
        F(45, y0 + 22, String(x).replace('-', '−'), 18) + F(110, y0 + 22, String(2 * x + 1).replace('-', '−'), 18, BLUE);
    });
    s += '<path d="M158,124 L184,124 M175,117 L184,124 L175,131" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    for (i = -1; i <= 5; i++) s += '<line x1="' + px(i) + '" y1="14" x2="' + px(i) + '" y2="206" stroke="#e2e8f0" stroke-width="1"/>';
    for (i = 0; i <= 7; i++) s += '<line x1="194" y1="' + py(i) + '" x2="386" y2="' + py(i) + '" stroke="#e2e8f0" stroke-width="1"/>';
    s += '<line x1="194" y1="' + O.y + '" x2="386" y2="' + O.y + '" stroke="' + INK + '" stroke-width="2"/><line x1="' + O.x + '" y1="208" x2="' + O.x + '" y2="12" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line class="lf-line" x1="' + px(-0.3) + '" y1="' + py(0.4) + '" x2="' + px(3.3) + '" y2="' + py(7.6) + '" stroke="' + BLUE + '" stroke-width="3.5"/>';
    rows.forEach(function (x) { s += '<circle class="lf-pt" data-x="' + x + '" data-y="' + (2 * x + 1) + '" cx="' + px(x) + '" cy="' + py(2 * x + 1) + '" r="6" fill="#1e3a8a"/>'; });
    s += '<g stroke="#f8fafc" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + F(px(0) - 8, py(1) - 6, '(0; 1)', 18, INK, 'end') + F(O.x + 8, O.y + 20, 'O', 18, MUTED, 'start') + '</g>';
    return card(s, 220);
  })();
  /* practice what-if: f(x) = −2x + 5, f(−3) = 11 → g(x) = 2x + 5, g(−3) = ? */
  var picValueA = card(F(200, 36, 'a: −2 → 2', 20, ORANGE) +
    box(8, 54, 168, 112, '#dbeafe', BLUE) + F(92, 100, 'f(x) = −2x + 5', 18, BLUE) + F(92, 140, 'f(−3) = 11', 18, BLUE) +
    '<path d="M182,110 L218,110 M209,103 L218,110 L209,117" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="224" y="54" width="168" height="112" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    F(308, 100, 'g(x) = 2x + 5', 18, ORANGE) + F(308, 140, 'g(−3) = ?', 18, ORANGE), 190);

  KL.registerLesson({
    id: 'm8-linear-function',
    version: 6,
    minutes: 24,
    summary: q(
      'Hàm số bậc nhất có dạng y = ax + b với a khác 0. Con đọc được a và b, tính giá trị, vẽ đường thẳng qua hai điểm và dùng nó tính tiền taxi.',
      'A linear function is y = ax + b with a not zero. Read a and b, find values, draw the line through two points and use it for taxi fares.'),
    terms: [
      { vi: 'hàm số bậc nhất', en: 'linear function', note: q('công thức y = ax + b, trong đó a ≠ 0', 'the formula y = ax + b, where a ≠ 0') },
      { vi: 'hệ số a', en: 'coefficient a', note: q('phần y thay đổi mỗi khi x tăng 1', 'how much y changes when x grows by 1') },
      { vi: 'hệ số b', en: 'constant term b', note: q('giá trị của y lúc x = 0', 'the value of y when x = 0') },
      { vi: 'bảng giá trị', en: 'table of values' },
      { vi: 'đồ thị của hàm số bậc nhất', en: 'graph of a linear function', note: q('một đường thẳng', 'a straight line') },
      { vi: 'điểm thuộc đồ thị', en: 'point on the graph', note: q('toạ độ làm đúng công thức', 'its coordinates fit the formula') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách vẽ và vận dụng đồ thị hàm số bậc nhất', en: 'Graphing and applying linear functions on the plane' },
        url: 'https://www.youtube.com/watch?v=m6-8LLJDx1Q' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết hàm số bậc nhất y = ax + b qua ví dụ', en: 'Recognize linear functions y = ax + b with examples' },
        url: 'https://www.youtube.com/watch?v=aRAVAEMuxu0' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-16',
        title: { vi: 'Xác định hệ số a, b và tính giá trị hàm số bậc nhất', en: 'Find coefficients a, b and evaluate linear functions' },
        url: 'https://www.youtube.com/watch?v=gBWC9bRI16I' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hàm số bậc nhất và đồ thị', 'Linear functions and their graphs'), url: searchUrl('linear function graph y = mx + b grade 8') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử một xe khách rời bến cách trung tâm 9 km, chạy đều 50 km/h trên đường thẳng.',
          'Suppose a coach leaves a station 9 km from the centre and drives steadily at 50 km/h along a straight road.'),
        prompt: q('Sau 2 giờ, xe khách cách trung tâm bao nhiêu kilômét?', 'After 2 hours, how far is the coach from the centre?'),
        figure: { alt: q('Đường thẳng có ba mốc: trung tâm, bến xe cách 9 km, rồi xe khách chạy 50 km/h.', 'A straight road with three marks: the centre, a station 9 km away, then the coach at 50 km/h.'), svg: picRoad },
        options: [
          { text: q('109 km', '109 km') },
          { text: q('100 km', '100 km') },
          { text: q('59 km', '59 km') }
        ],
        answer: 0,
        reveal: q('Mỗi giờ thêm 50 km, nên 9 + 50 · 2 = 109 km.', 'Each hour adds 50 km, so 9 + 50 · 2 = 109 km.')
      },

      explore: {
        intro: q(
          'Con kéo hai điểm P và Q trên mặt phẳng toạ độ, hoặc kéo thanh trượt a và b. Đường thẳng vẽ lại ngay, a và b hiện to bên dưới.',
          'Drag the two points P and Q on the plane, or move the a and b sliders. The line redraws at once and a, b show below.'),
        widget: 'm8-linear-function/line-lab',
        tasks: [
          { id: 'drag-line', text: q('Kéo một điểm cho đường thẳng nghiêng đi.', 'Drag one point until the line tilts.'), auto: true },
          { id: 'flat-line', text: q('Làm cho a = 0 rồi xem đồ thị.', 'Make a = 0 and watch the graph.'), auto: true },
          { id: 'test-point', text: q('Bấm kiểm tra một điểm có thuộc đồ thị không.', 'Tap a point to check whether it lies on the graph.'), auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ chuyến xe đến công thức', 'From the coach ride to the formula'),
            items: [
              {
                text: q('Mỗi giờ trôi qua, khoảng cách tăng thêm đúng 50 km.', 'Each hour the distance grows by exactly 50 km.'),
                alt: q('Bảng: t bằng 1, 2, 3, 4, 5 giờ thì d bằng 59, 109, 159, 209, 259 km.', 'Table: t = 1, 2, 3, 4, 5 hours gives d = 59, 109, 159, 209, 259 km.'),
                svg: picBusTable
              },
              {
                text: q('Nó đúng dạng y = ax + b với a = 50 và b = 9.', 'It has the form y = ax + b with a = 50 and b = 9.'),
                alt: q('Hai thẻ công thức nối nhau: d = 50t + 9 khớp với y = ax + b.', 'Two formula cards joined: d = 50t + 9 matches y = ax + b.'),
                svg: picForm
              },
              {
                text: q('Nếu a = 0 thì y không đổi, đồ thị thành đường nằm ngang.', 'If a = 0 then y never changes and the graph becomes a flat line.'),
                alt: q('Đồ thị y = 0 · x + 5 là đường nằm ngang cao bằng 5.', 'The graph of y = 0 · x + 5 is a flat line at height 5.'),
                svg: picFlat
              }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Trong y = ax + b, **a** là phần tăng thêm mỗi đơn vị của x, **b** là giá trị còn lại khi x = 0.', 'In y = ax + b, **a** is the amount added for each unit of x, **b** is the value left when x = 0.') },
          { type: 'callout', kind: 'myth', text: q('**y = 5 là một hàm số bậc nhất.** Sai. Số nhân với x phải khác 0, nên điều kiện a ≠ 0 là một phần của định nghĩa.', '**y = 5 is a linear function.** Wrong. The number multiplying x must be non-zero, so a ≠ 0 is part of the definition.') },
          {
            type: 'chain',
            title: q('Vẽ đồ thị chỉ cần hai điểm', 'Two points are enough for the graph'),
            items: [
              {
                text: q('Chấm hai điểm phân biệt, rồi vẽ đường thẳng đi qua chúng.', 'Plot two different points, then draw the straight line through them.'),
                alt: q('Điểm P(0; 3) và Q(1; 5) với đường thẳng đi qua.', 'Points P(0; 3) and Q(1; 5) with the line through them.'),
                svg: picTwoPoints
              },
              {
                text: q('Đồ thị của y = ax + b là một đường thẳng, không cần chấm nhiều điểm.', 'The graph of y = ax + b is one straight line, so there is no need to plot many points.'),
                alt: q('Ba đường thẳng với a bằng 1, 2, 3; a càng lớn đường càng dốc.', 'Three lines with a = 1, 2, 3; the bigger a is, the steeper the line.'),
                svg: picTilt
              },
              {
                text: q('Điểm khác muốn biết có thuộc đường thẳng, thay toạ độ vào công thức.', 'For any other point, put its coordinates into the formula to test it.'),
                alt: q('Điểm (1; 5) nằm trên đường thẳng y = 2x + 3.', 'The point (1; 5) lies on the line y = 2x + 3.'),
                svg: picCheckPoint
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'check-linear-form', type: 'mcq', kind: 'explain', skills: ['concept'],
              prompt: q('Để y = (m − 2)x + 7 là hàm số bậc nhất, số m phải thoả điều kiện nào?', 'For y = (m − 2)x + 7 to be a linear function, what condition must m satisfy?'),
              explain: q('Hệ số của x là m − 2 phải khác 0, nên m ≠ 2.', 'The coefficient of x is m − 2 and must be non-zero, so m ≠ 2.'),
              options: [
                { text: q('m ≠ 2', 'm ≠ 2'), feedback: q('Khi m ≠ 2 thì m − 2 khác 0, đúng định nghĩa hàm số bậc nhất.', 'When m ≠ 2, m − 2 is non-zero, fitting the definition of a linear function.'), correct: true },
                { text: q('m = 2', 'm = 2'), feedback: q('Nếu m = 2 thì hệ số của x bằng 0, chỉ còn y = 7.', 'If m = 2, the coefficient of x is 0, leaving only y = 7.') },
                { text: q('m ≠ 0', 'm ≠ 0'), feedback: q('Phải xét cả hệ số m − 2, không xét riêng m. Với m = 0 ta có y = −2x + 7, vẫn là hàm số bậc nhất.', 'Look at the whole coefficient m − 2, not at m alone. With m = 0 we get y = −2x + 7, still a linear function.') }
              ]
            }
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 3 "Linear Relationships", CC BY 4.0; words and pictures our own) */
          {
            type: 'figure', id: 'm8-lf-chain-table-line', svg: picTableLine,
            alt: q('Bảng bốn cặp (x; y) của hàm số y = 2x + 1 với x = 0, 1, 2, 3 bên trái, mũi tên sang bốn điểm thẳng hàng nối thành đường thẳng đi qua (0; 1) bên phải.', 'Table of four (x, y) pairs for y = 2x + 1 at x = 0, 1, 2, 3 on the left, arrow to four collinear points forming a line through (0, 1) on the right.'),
            caption: q('Mỗi cặp (x; y) trong bảng là một điểm trên mặt phẳng; các điểm của hàm số bậc nhất luôn thẳng hàng.', 'Each (x, y) pair in the table plots a point; points of a linear function always lie on one straight line.')
          }
        ]
      },

      summary: {
        figure: {
          alt: q('Sơ đồ: công thức y = ax + b, vai trò a, vai trò b, hai điểm để vẽ, kiểm tra điểm thuộc đồ thị.', 'Map: the formula y = ax + b, the role of a, the role of b, two points to draw, testing a point.'),
          svg: picSummary
        },
        keyPoints: [
          { text: q('Dạng chung y = ax + b, luôn có a ≠ 0.', 'The form is y = ax + b, always with a ≠ 0.'), alt: q('Thẻ công thức y = ax + b kèm điều kiện a ≠ 0.', 'A formula card y = ax + b with the condition a ≠ 0.'), svg: kpForm },
          { text: q('a làm đường dốc, b định điểm đầu.', 'a tilts the line, b sets the starting point.'), alt: q('Đường thẳng y = 2x + 3 với a = 2, b = 3 chỉ trên hình.', 'The line y = 2x + 3 with a = 2 and b = 3 marked on it.'), svg: kpRoles },
          { text: q('Hai điểm phân biệt là đủ để vẽ.', 'Two different points are enough to draw it.'), alt: q('Đường thẳng đi qua (0; 2) và (2; −2).', 'A line through (0; 2) and (2; −2).'), svg: kpTwo },
          { text: q('Toạ độ thoả công thức thì điểm thuộc đồ thị.', 'Coordinates that fit the formula put the point on the graph.'), alt: q('Điểm (4; 3) nằm trên đường y = 0,5x + 1.', 'The point (4; 3) on the line y = 0.5x + 1.'), svg: kpPoint }
        ],
        links: [
          { lesson: 'm8-functions-graphs', note: q('Bài trước: đồ thị là tập hợp các điểm của hàm số. Bài này chỉ xét đồ thị là đường thẳng.', 'Earlier: a graph is the set of points of a function. Here every graph is a straight line.') },
          { lesson: 'm8-linear-eq', note: q('Cách chuyển vế và chia ở bài đó được dùng lại khi làm việc với y = ax + b.', 'Moving terms and dividing from that lesson come back when you work with y = ax + b.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'which-linear', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: q('Trong bốn công thức sau, công thức nào là hàm số bậc nhất của x?', 'Which of these four formulas is a linear function of x?'),
            explain: q('Chỉ y = 5 − 2x viết được thành y = ax + b với a = −2 khác 0.', 'Only y = 5 − 2x can be written as y = ax + b with a = −2, which is not 0.'),
            hint: q('Viết lại từng công thức xem số nào đi cùng x.', 'Rewrite each formula and see which number travels with x.'),
            variants: [
              {
                prompt: q('Bạn Tròn nói y = (x + 1) / 2 không phải hàm bậc nhất vì có dấu gạch ngang. Bạn ấy đúng không?', 'Tron says y = (x + 1) / 2 is not linear because of the fraction bar. Is he right?'),
                explain: q('(x + 1) / 2 tức là 0,5x + 0,5, vẫn đúng dạng y = ax + b.', '(x + 1) / 2 is 0.5x + 0.5, still the form y = ax + b.'),
                options: [
                  { text: q('Sai, nó là hàm bậc nhất với a = 0,5 và b = 0,5', 'Wrong: it is linear with a = 0.5 and b = 0.5'), feedback: q('Chia cho 2 cũng là nhân với 0,5.', 'Dividing by 2 is multiplying by 0.5.'), correct: true },
                  { text: q('Đúng, vì x nằm ở tử số', 'Right: because x is in the numerator'), feedback: q('Vị trí trên dưới không quan trọng, dạng mới quan trọng.', 'Top or bottom does not matter; the form does.') },
                  { text: q('Đúng, vì 0,5 không phải số nguyên', 'Right: because 0.5 is not a whole number'), feedback: q('a và b là số bất kì, không cần nguyên.', 'a and b may be any numbers, not only whole ones.') }
                ]
              }
            ],
            options: [
              { text: q('y = 5 − 2x', 'y = 5 − 2x'), feedback: q('Đây là y = ax + b với a = −2, b = 5.', 'This is y = ax + b with a = −2 and b = 5.'), correct: true },
              { text: q('y = 2x² − 3', 'y = 2x² − 3'), feedback: q('x mang số mũ 2 nên không phải bậc nhất.', 'The x is to the power 2, so it is not first degree.') },
              { text: q('y = 0 · x + 9', 'y = 0 · x + 9'), feedback: q('Hệ số của x bằng 0 nên y luôn bằng 9.', 'The coefficient of x is 0, so y stays 9.'),
                gate: {
                  prompt: q('Vì sao y = 0 · x + 9 không phải hàm số bậc nhất?', 'Why is y = 0 · x + 9 not a linear function?'),
                  options: [
                    { text: q('Vì định nghĩa bắt buộc a ≠ 0.', 'Because the definition requires a ≠ 0.'), correct: true },
                    { text: q('Vì số 9 đứng một mình.', 'Because the number 9 stands alone.') },
                    { text: q('Vì b = 9 khác 0.', 'Because b = 9 is not 0.') }
                  ]
                } },
              { text: q('y = 9', 'y = 9'), feedback: q('Không còn x nữa, nên không có hệ số a khác 0.', 'There is no x left, so there is no non-zero a.') }
            ]
          },
          {
            id: 'coefficients', type: 'mcq', kind: 'explain', skills: ['concept', 'compute'],
            prompt: q('Hàm số y = 1 − 3x có hai hệ số a và b là bao nhiêu?', 'For the function y = 1 − 3x, what are the coefficients a and b?'),
            explain: q('Số đi cùng x là −3 nên a = −3; số đứng một mình là 1 nên b = 1.', 'The number with x is −3, so a = −3; the lone number is 1, so b = 1.'),
            variants: [
              {
                prompt: q('Giả sử hoá đơn điện gồm 30 000 đồng cố định và 2 500 đồng mỗi số. Viết thành y = ax + b thì a, b là gì?', 'Suppose an electricity bill is 30 000 fixed plus 2 500 per unit. Written as y = ax + b, what are a and b?'),
                explain: q('Mỗi số thêm 2 500 đồng nên a = 2 500; chưa dùng vẫn mất 30 000 nên b = 30 000.', 'Each unit adds 2 500 so a = 2 500; with no use you still pay 30 000 so b = 30 000.'),
                options: [
                  { text: q('a = 2 500, b = 30 000', 'a = 2500, b = 30000'), feedback: q('Phần đổi theo số điện là a, phần giữ nguyên là b.', 'The part that changes with the reading is a, the fixed part is b.'), correct: true },
                  { text: q('a = 30 000, b = 2 500', 'a = 30000, b = 2500'), feedback: q('30 000 không đổi theo số điện, nên nó là b.', '30 000 does not change with the reading, so it is b.') },
                  { text: q('a = 2 500, b = 0', 'a = 2500, b = 0'), feedback: q('Con bỏ quên 30 000 đồng cố định.', 'You dropped the fixed 30 000.') }
                ]
              },
              {
                prompt: q('Một đường thẳng được viết là y = −7 + 4x. Hệ số a và b là gì?', 'A line is written as y = −7 + 4x. What are a and b?'),
                explain: q('a là số nhân với x nên a = 4; b = −7 dù nó đứng trước.', 'a multiplies x so a = 4; b = −7 even though it is written first.'),
                options: [
                  { text: q('a = 4, b = −7', 'a = 4, b = −7'), feedback: q('Thứ tự viết không đổi vai trò của hai số.', 'The written order does not change their roles.'), correct: true },
                  { text: q('a = −7, b = 4', 'a = −7, b = 4'), feedback: q('−7 không đi cùng x.', '−7 is not attached to x.') },
                  { text: q('a = 4, b = 7', 'a = 4, b = 7'), feedback: q('Quên dấu trừ của 7.', 'You lost the minus sign of 7.') }
                ]
              }
            ],
            options: [
              { text: q('a = −3, b = 1', 'a = −3, b = 1'), feedback: q('a đi cùng x, b đứng một mình.', 'a travels with x, b stands alone.'), correct: true },
              { text: q('a = 1, b = −3', 'a = 1, b = −3'), feedback: q('Con lấy số viết đầu làm a, nhưng 1 không nhân với x.', 'You took the first number as a, but 1 does not multiply x.'),
                gate: {
                  prompt: q('Muốn tìm a, con nhìn vào chỗ nào của công thức?', 'To find a, which part of the formula do you look at?'),
                  options: [
                    { text: q('Nhìn số nhân với x.', 'Look at the number multiplying x.'), correct: true },
                    { text: q('Nhìn số viết đầu tiên.', 'Look at the number written first.') },
                    { text: q('Nhìn kết quả của y.', 'Look at the value of y.') }
                  ]
                } },
              { text: q('a = 3, b = 1', 'a = 3, b = 1'), feedback: q('Trước 3x có dấu trừ, con nhớ giữ cả dấu của hệ số a nhé.', 'There is a minus sign in front of 3x; remember to include the sign in a.') }
            ]
          },
          {
            id: 'value', type: 'mcq', kind: 'compute', skills: ['compute'],
            prompt: q('Cho f(x) = −4x − 1. Tính f(−3).', 'Let f(x) = −4x − 1. Find f(−3).'),
            explain: q('f(−3) = −4 · (−3) − 1 = 12 − 1 = 11.', 'f(−3) = −4 · (−3) − 1 = 12 − 1 = 11.'),
            variants: [
              {
                prompt: q('Với hàm đó, tính f(4).', 'For the same function, find f(4).'),
                explain: q('f(4) = −4 · 4 − 1 = −16 − 1 = −17.', 'f(4) = −4 · 4 − 1 = −16 − 1 = −17.'),
                options: [
                  { text: q('−17', '−17'), feedback: q('−4 · 4 = −16, bớt thêm 1 được −17.', '−4 · 4 = −16, then take 1 more away to get −17.'), correct: true },
                  { text: q('15', '15'), feedback: q('−4 · 4 là −16, không phải 16.', '−4 · 4 is −16, not 16.') },
                  { text: q('−15', '−15'), feedback: q('Công thức trừ 1, con lại cộng 1.', 'The formula takes 1 away, but you added 1.') },
                  { text: q('17', '17'), feedback: q('−16 − 1 là −17, con bỏ mất dấu trừ.', '−16 − 1 is −17; you lost the minus sign.') }
                ]
              },
              {
                prompt: q('Một hàm bậc nhất có f(0) = 4 và mỗi lần x tăng 1 thì f tăng 3. Tính f(2).', 'A linear function has f(0) = 4 and f grows by 3 each time x grows by 1. Find f(2).'),
                explain: q('a = 3, b = 4 nên f(2) = 3 · 2 + 4 = 10.', 'a = 3 and b = 4, so f(2) = 3 · 2 + 4 = 10.'),
                options: [
                  { text: q('10', '10'), feedback: q('Từ 4 bước hai lần, mỗi lần thêm 3.', 'Two steps from 4, each step adds 3.'), correct: true },
                  { text: q('14', '14'), feedback: q('Con cộng 4 hai lần.', 'You added 4 twice.') },
                  { text: q('6', '6'), feedback: q('Con chỉ tính 3 · 2, quên cộng b = 4.', 'You did only 3 · 2 and forgot b = 4.') },
                  { text: q('7', '7'), feedback: q('f(1) = 7 rồi còn phải thêm 3 nữa.', 'f(1) = 7, and one more step of 3 is still needed.') }
                ]
              }
            ],
            options: [
              { text: q('11', '11'), correct: true,
                feedback: q('Đúng. −4 · (−3) = 12, rồi 12 − 1 = 11.', 'Right. −4 · (−3) = 12, then 12 − 1 = 11.') },
              { text: q('−13', '−13'),
                feedback: q('Con nhân −4 với 3, bỏ mất dấu trừ của −3.', 'You multiplied −4 by 3 and lost the minus of −3.'),
                gate: { prompt: q('Khi thay x = −3 vào −4x − 1, con phải làm gì trước?', 'To put x = −3 into −4x − 1, what must you do first?'), options: [
                  { text: q('Đặt −3 trong ngoặc rồi nhân với −4', 'Put −3 in brackets and multiply by −4'), correct: true },
                  { text: q('Trừ −3 đi 1 trước', 'Take 1 away from −3 first') },
                  { text: q('Nhân −4 với 3 được −12, rồi trừ 1', 'Multiply −4 by 3 to get −12, then take 1 away') }
                ] } },
              { text: q('13', '13'),
                feedback: q('Công thức trừ 1, con lại cộng 1.', 'The formula takes 1 away, but you added 1.') }
            ]},
          {
            id: 'table-error', type: 'mcq', kind: 'find-error', skills: ['visual', 'compute'],
            figure: { alt: q('Bảng x bằng 0, 1, 2, 3 và y = 4x − 3 ghi −3, 1, 6, 9.', 'Table x = 0, 1, 2, 3 with y = 4x − 3 filled −3, 1, 6, 9.'), svg: picBadTable },
            prompt: q('Bảng giá trị của hàm số y = 4x − 3 có đúng một ô ghi sai. Ô nào?', 'The value table of y = 4x − 3 has exactly one wrong cell. Which one?'),
            explain: q('Thay từng x vào 4x − 3 được −3, 1, 5, 9. Bảng ghi 6 ở x = 2 nên ô đó sai.', 'Putting each x into 4x − 3 gives −3, 1, 5, 9. The table has 6 at x = 2, so that cell is wrong.'),
            options: [
              { text: q('Ô x = 2', 'The cell x = 2'), correct: true,
                feedback: q('Đúng. 4 · 2 − 3 = 5, nhưng bảng ghi 6.', 'Right. 4 · 2 − 3 = 5, but the table says 6.') },
              { text: q('Ô x = 0', 'The cell x = 0'),
                feedback: q('4 · 0 − 3 = −3, khớp với bảng.', '4 · 0 − 3 = −3, which matches the table.') },
              { text: q('Ô x = 1', 'The cell x = 1'),
                feedback: q('4 · 1 − 3 = 1, khớp với bảng.', '4 · 1 − 3 = 1, which matches the table.') },
              { text: q('Ô x = 3', 'The cell x = 3'),
                feedback: q('4 · 3 − 3 = 9, khớp với bảng.', '4 · 3 − 3 = 9, which matches the table.') }
            ]},
          {
            id: 'on-graph', type: 'mcq', kind: 'predict', skills: ['visual', 'reason'],
            prompt: q('Chưa vẽ đồ thị: điểm nào thuộc đường thẳng y = −3x + 2?', 'Without drawing: which point lies on the line y = −3x + 2?'),
            explain: q('Thay x = −2 được −3 · (−2) + 2 = 8, đúng tung độ của điểm (−2; 8).', 'Putting x = −2 gives −3 · (−2) + 2 = 8, exactly the height of (−2; 8).'),
            hint: q('So sánh y tính được với tung độ của điểm, không so với hoành độ.', 'Compare the y you compute with the second number of the point, not the first.'),
            options: [
              { text: q('(−2; 8)', '(−2; 8)'), feedback: q('Tung độ phải bằng y vừa tính được.', 'The second coordinate must equal the y you found.'), correct: true },
              { text: q('(2; 8)', '(2; 8)'), feedback: q('Quên dấu của a: −3 · 2 + 2 = −4, không phải 8.', 'You dropped the sign of a: −3 · 2 + 2 = −4, not 8.') },
              { text: q('(−2; 4)', '(−2; 4)'), feedback: q('−3 · (−2) = 6, con nhớ cộng thêm 2 theo công thức y = −3x + 2 rồi đối chiếu tung độ.', '−3 × (−2) = 6; remember to add 2 from y = −3x + 2 and compare with the y-coordinate.') },
              { text: q('(2; −8)', '(2; −8)'), feedback: q('−3 · 2 = −6, rồi cộng 2 được −4. Con đã trừ 2.', '−3 · 2 = −6, then add 2 to get −4. You took 2 away.') }
            ]
          },
          {
            id: 'tilt-what-if', type: 'mcq', kind: 'what-if', skills: ['reason', 'visual'],
            figure: { alt: q('Đường thẳng y = x − 2 đi qua (0; −2) và (2; 0).', 'The line y = x − 2 through (0; −2) and (2; 0).'), svg: picShift },
            prompt: q('Giữ b = −2 và tăng a từ 1 lên 3. Điểm trên đồ thị có hoành độ 2 thay đổi thế nào?', 'Keep b = −2 and raise a from 1 to 3. What happens to the point of the graph with x = 2?'),
            explain: q('Với a = 1 thì y = 0, với a = 3 thì y = 4. Điểm có hoành độ 2 lên cao thêm 4 đơn vị, còn điểm (0; −2) đứng yên.', 'With a = 1, y = 0; with a = 3, y = 4. The point at x = 2 rises 4 units while (0; −2) stays put.'),
            options: [
              { text: q('Lên cao thêm 4 đơn vị', 'It moves up 4 units'), correct: true,
                feedback: q('Đúng. Tung độ đổi từ 1 · 2 − 2 = 0 thành 3 · 2 − 2 = 4.', 'Right. Its height goes from 1 · 2 − 2 = 0 to 3 · 2 − 2 = 4.') },
              { text: q('Lên cao thêm 2 đơn vị', 'It moves up 2 units'),
                feedback: q('2 là phần tăng của a. Ở x = 2, phần tăng đó còn nhân với 2.', '2 is how much a grows. At x = 2 that growth is multiplied by 2.') },
              { text: q('Đứng yên ở chỗ cũ', 'It stays where it was'),
                feedback: q('Chỉ điểm (0; −2) đứng yên, vì ở đó x = 0. Điểm có x = 2 thì đổi.', 'Only the point (0; −2) stays, because x = 0 there. The point with x = 2 moves.') }
            ]},
          {
            id: 'solve-for-x', type: 'mcq', kind: 'connect', skills: ['reason', 'concept'],
            prompt: q('Với y = −2x + 5, muốn tìm x để y = 12 thì con làm việc nào?', 'For y = −2x + 5, to find x that makes y = 12, what do you do?'),
            explain: q('Cho hai giá trị bằng nhau rồi giải: −2x + 5 = 12, suy ra x = −3,5.', 'Set them equal and solve: −2x + 5 = 12, so x = −3.5.'),
            options: [
              { text: q('Giải phương trình −2x + 5 = 12', 'Solve the equation −2x + 5 = 12'), feedback: q('Đây chính là phương trình bậc nhất một ẩn ở bài trước.', 'That is exactly a first degree equation in one unknown.'), correct: true },
              { text: q('Thay x = 12 vào công thức rồi tính y', 'Put x = 12 into the formula and compute y'), feedback: q('12 là giá trị của y, không phải của x.', '12 is the value of y, not of x.') },
              { text: q('Cộng 5 vào 12 rồi chia cho −2', 'Add 5 to 12, then divide by −2'), feedback: q('Phải trừ 5 khỏi 12 trước, được 7 rồi mới chia cho −2.', 'Subtract 5 from 12 first to get 7, then divide by −2.') }
            ]
          },
          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương VII, Bài 28, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          {
            id: 'm8-lf-whatif-value-a', type: 'mcq', kind: 'what-if', skills: ['compute', 'reason'],
            figure: { alt: q('Thẻ trái ghi f(x) = −2x + 5 với f(−3) = 11; mũi tên đổi a từ −2 sang 2 tới thẻ phải ghi g(x) = 2x + 5 với g(−3) = ?.', 'Left card shows f(x) = −2x + 5 with f(−3) = 11; arrow changes a from −2 to 2 to right card showing g(x) = 2x + 5 with g(−3) = ?.'), svg: picValueA },
            prompt: q('Cho f(x) = −2x + 5 có f(−3) = 11. Nếu đổi a = −2 thành a = 2 để thành g(x) = 2x + 5, thì g(−3) bằng bao nhiêu?', 'Given f(x) = −2x + 5 with f(−3) = 11, if a = −2 changes to a = 2 to make g(x) = 2x + 5, what is g(−3)?'),
            explain: q('Thay x = −3 vào g(x) = 2x + 5: g(−3) = 2·(−3) + 5 = −6 + 5 = −1.', 'Substitute x = −3 into g(x) = 2x + 5: g(−3) = 2·(−3) + 5 = −6 + 5 = −1.'),
            options: [
              { text: q('−1', '−1'), feedback: q('Thay x = −3 vào g(x) = 2x + 5 ta có 2·(−3) + 5 = −6 + 5 = −1.', 'Plugging x = −3 into g(x) = 2x + 5 gives 2·(−3) + 5 = −6 + 5 = −1.'), correct: true },
              { text: q('11', '11'), feedback: q('11 là giá trị của f(−3) khi a = −2. Khi a = 2 thì 2·(−3) = −6 âm, không phải +6.', '11 is f(−3) when a = −2. With a = 2, 2·(−3) = −6 is negative, not +6.') },
              { text: q('−11', '−11'), feedback: q('Đổi dấu hệ số a không làm đổi dấu của cả kết quả; con tính lại −6 + 5 nhé.', 'Changing the sign of a does not flip the sign of the whole answer; recalculate −6 + 5.') }
            ]
          }
        ]
      },

      apply: {
        intro: q('Bây giờ đến các tình huống giả sử gần đời sống: tiền taxi, tiền in áo, cước điện thoại và quãng đường xe chạy.', 'Now for practical scenarios: a taxi fare, printing T-shirts, a phone bill and a bus trip.'),
        figure: { alt: q('Hoá đơn taxi giả sử: mở cửa 11 000 đồng, mỗi kilômét 13 500 đồng.', 'A sample taxi ticket: 11 000 to start, 13 500 per kilometre.'), svg: picTaxi },
        questions: [
          {
            id: 'taxi', type: 'mcq', kind: 'real-world', skills: ['apply', 'concept'],
            prompt: q('Giả sử taxi tính 11 000 đồng lúc mở cửa và 13 500 đồng mỗi kilômét. Tiền y theo số kilômét x là công thức nào?', 'Suppose a taxi charges 11 000 when the door closes plus 13 500 per kilometre. Which formula gives the fare y for x kilometres?'),
            explain: q('Phần tăng theo x là 13 500 nên a = 13 500; 11 000 trả một lần nên b = 11 000.', 'The part growing with x is 13 500 so a = 13 500; the 11 000 is paid once so b = 11 000.'),
            options: [
              { text: q('y = 13 500x + 11 000', 'y = 13500x + 11000'), feedback: q('Đi 0 km vẫn trả 11 000, đúng vai trò của b.', 'With 0 km you still pay 11 000, which is what b does.'), correct: true },
              { text: q('y = 11 000x + 13 500', 'y = 11000x + 13500'), feedback: q('11 000 không đổi theo quãng đường nên không nhân với x.', '11 000 does not change with distance, so it must not multiply x.'),
                gate: {
                  prompt: q('Đi 2 km thì tiền mở cửa 11 000 đồng bị tính mấy lần?', 'On a 2 km ride, how many times is the 11 000 starting fee charged?'),
                  options: [
                    { text: q('Một lần', 'Once'), correct: true },
                    { text: q('Hai lần, mỗi kilômét một lần', 'Twice, once per kilometre') },
                    { text: q('Không lần nào, vì đã tính trong 13 500', 'Never, since it is inside the 13 500') }
                  ]
                } },
              { text: q('y = (13 500 + 11 000)x', 'y = (13500 + 11000)x'), feedback: q('Như vậy tiền mở cửa cũng tăng theo từng kilômét, vô lí.', 'That makes the door fee grow every kilometre, which is nonsense.') }
            ]
          },
          {
            id: 'bus-distance', type: 'mcq', kind: 'compute', skills: ['compute', 'apply'],
            prompt: q('Giả sử lúc 8 giờ một xe tải cách cảng 52 km và chạy ra xa cảng đều 45 km/h. Lúc 11 giờ xe cách cảng bao nhiêu kilômét?', 'Suppose at 8 a.m. a truck is 52 km from a port and drives away steadily at 45 km/h. How many kilometres from the port is it at 11 a.m.?'),
            explain: q('Gọi t là số giờ tính từ 8 giờ: d = 52 + 45t. Lúc 11 giờ t = 3, nên d = 52 + 45 · 3 = 187 km.', 'Let t be the hours after 8 a.m.: d = 52 + 45t. At 11 a.m., t = 3, so d = 52 + 45 · 3 = 187 km.'),
            options: [
              { text: q('187 km', '187 km'), correct: true,
                feedback: q('Đúng. Từ 8 giờ đến 11 giờ là 3 giờ, xe đi thêm 45 · 3 = 135 km, rồi cộng 52 km.', 'Right. From 8 to 11 a.m. is 3 hours, so it covers 45 · 3 = 135 km more, plus 52 km.') },
              { text: q('135 km', '135 km'),
                feedback: q('135 km mới là quãng đường đi thêm. Lúc 8 giờ xe đã cách cảng 52 km rồi.', '135 km is only the extra distance. At 8 a.m. the truck was already 52 km away.') },
              { text: q('547 km', '547 km'),
                feedback: q('Con thay 11 vào chỗ số giờ. Xe chỉ chạy từ 8 giờ đến 11 giờ, tức là 3 giờ.', 'You used 11 as the number of hours. The truck only drives from 8 to 11 a.m., which is 3 hours.') }
            ]},
          {
            id: 'shirts', type: 'mcq', kind: 'real-world', skills: ['apply', 'compute'],
            prompt: q('Giả sử xưởng in lấy 500 000 đồng tiền khuôn và 45 000 đồng mỗi áo. In 8 áo hết bao nhiêu tiền?', 'Suppose a print shop charges 500 000 for the stencil and 45 000 per T-shirt. What is the cost of 8 shirts?'),
            explain: q('y = 45 000 · 8 + 500 000 = 360 000 + 500 000 = 860 000 đồng.', 'y = 45 000 · 8 + 500 000 = 360 000 + 500 000 = 860 000 dong.'),
            variants: [
              {
                prompt: q('Cùng xưởng đó: chi phí 635 000 đồng in được mấy áo?', 'Same shop: how many shirts does 635 000 pay for?'),
                explain: q('(635 000 − 500 000) : 45 000 = 135 000 : 45 000 = 3 áo.', '(635 000 − 500 000) : 45 000 = 135 000 : 45 000 = 3 shirts.'),
                options: [
                  { text: q('3 áo', '3 shirts'), feedback: q('Trừ tiền khuôn trước rồi mới chia.', 'Subtract the stencil cost first, then divide.'), correct: true },
                  { text: q('14 áo', '14 shirts'), feedback: q('635 000 : 45 000 là 14, nhưng chưa trừ tiền khuôn.', '635 000 : 45 000 is 14, but the stencil cost is still inside.') },
                  { text: q('25 áo', '25 shirts'), feedback: q('Con chia 1 135 000 cho 45 000, tức là cộng nhầm tiền khuôn.', 'You divided 1 135 000 by 45 000, adding the stencil cost by mistake.') }
                ]
              }
            ],
            options: [
              { text: q('860 000 đồng', '860 000 dong'), feedback: q('Tiền mỗi áo nhân với 8 rồi cộng tiền khuôn.', 'Multiply the per-shirt cost by 8, then add the stencil.'), correct: true },
              { text: q('360 000 đồng', '360 000 dong'), feedback: q('Con quên 500 000 đồng tiền khuôn.', 'You left out the 500 000 stencil cost.') },
              { text: q('4 360 000 đồng', '4 360 000 dong'), feedback: q('Con nhân cả tiền khuôn với 8, nhưng khuôn chỉ làm một lần.', 'You multiplied the stencil cost by 8 too, but it is paid once.') }
            ]
          },
          {
            id: 'phone-bill', type: 'mcq', kind: 'compute', skills: ['compute', 'apply'],
            prompt: q('Giả sử cước điện thoại là 20 000 đồng mỗi tháng và 800 đồng mỗi phút. Hoá đơn 92 000 đồng ứng với bao nhiêu phút?', 'Suppose a phone plan costs 20 000 a month plus 800 per minute. A bill of 92 000 means how many minutes?'),
            explain: q('800x + 20 000 = 92 000 nên 800x = 72 000, x = 72 000 : 800 = 90 phút.', '800x + 20 000 = 92 000, so 800x = 72 000 and x = 72 000 : 800 = 90 minutes.'),
            options: [
              { text: q('90 phút', '90 minutes'), feedback: q('Trừ phần cố định trước khi chia cho 800.', 'Take off the fixed part before dividing by 800.'), correct: true },
              { text: q('115 phút', '115 minutes'), feedback: q('92 000 : 800 = 115, nhưng chưa trừ 20 000 đồng.', '92 000 : 800 = 115, but the fixed 20 000 is still inside.') },
              { text: q('140 phút', '140 minutes'), feedback: q('Con cộng 20 000 với 92 000 thay vì trừ.', 'You added 20 000 to 92 000 instead of subtracting.') }
            ]
          },
          {
            id: 'bus-graph', type: 'mcq', kind: 'connect', skills: ['visual', 'concept'],
            prompt: q('Bài trước: điểm thuộc đồ thị khi toạ độ thoả công thức. Giả sử sau t giờ, ô tô cách bến d = 7 + 60t (km). Điểm (t; d) nào thuộc đồ thị?', 'Earlier: a point is on a graph when its coordinates fit the formula. Suppose after t hours a car is d = 7 + 60t (km) away. Which point (t; d) lies on the graph?'),
            figure: {
              svg: picBusGraph,
              alt: q('Mặt phẳng toạ độ vẽ đường d = 7 + 60t với trục ngang t, trục đứng d, đánh dấu điểm (2; ?) trên đường thẳng.', 'Coordinate plane showing the line d = 7 + 60t with horizontal axis t, vertical axis d, and the point (2; ?) marked on the line.')
            },
            explain: q('t = 2 cho d = 7 + 60 · 2 = 127 nên điểm (2; 127) thuộc đồ thị.', 't = 2 gives d = 7 + 60 · 2 = 127, so (2; 127) is on the graph.'),
            options: [
              { text: q('(2; 127)', '(2; 127)'), feedback: q('Cặp số đầu là thời gian, cặp sau là khoảng cách.', 'The first number is the time, the second is the distance.'), correct: true },
              { text: q('(2; 120)', '(2; 120)'), feedback: q('120 là quãng đường đi được, thiếu 7 km đầu.', '120 is only the road covered, without the first 7 km.') },
              { text: q('(7; 60)', '(7; 60)'), feedback: q('Con lấy 7 và 60 đặt cạnh nhau; thay t = 7 được 427.', 'You just put 7 and 60 side by side; t = 7 gives 427.') }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'dang-chung', front: q('Dạng chung của hàm số bậc nhất?', 'What is the general form of a linear function?'), back: q('y = ax + b, trong đó a, b cho trước và a ≠ 0 (SGK Toán 8 tr. 47).', 'y = ax + b with given numbers a, b and a ≠ 0 (Maths 8, p. 47).') },
          { id: 'vai-tro-a', front: q('Hệ số a cho biết gì?', 'What does the coefficient a tell you?'), back: q('Mỗi khi x tăng 1 thì y tăng a đơn vị; a còn quyết định độ dốc của đường thẳng.', 'Each step of x changes y by a; a also sets how steep the line is.') },
          { id: 'vai-tro-b', front: q('Còn hệ số b?', 'And the coefficient b?'), back: q('b là giá trị của y lúc x = 0, tức là điểm đồ thị cắt trục tung tại (0; b).', 'b is the value of y when x = 0, so the graph meets the y-axis at (0; b).') },
          { id: 've-bao-nhieu-diem', front: q('Cần mấy điểm để vẽ đồ thị hàm bậc nhất?', 'How many points do you need to draw the graph?'), back: q('Hai điểm phân biệt là đủ, vì đồ thị của y = ax + b là một đường thẳng (SGK tr. 49).', 'Two different points are enough, because the graph of y = ax + b is a straight line (p. 49).') },
          { id: 'kiem-tra-diem', front: q('Kiểm tra một điểm có thuộc đồ thị thế nào?', 'How do you test whether a point lies on the graph?'), back: q('Thay hoành độ vào công thức, tính ra y rồi so sánh với tung độ của điểm đó.', 'Put the first coordinate into the formula, compute y, then compare it with the second coordinate.') },
          { id: 'tien-taxi', front: q('Trong công thức cước giả sử y = 14 000x + 12 000, số 12 000 là gì?', 'In the sample fare y = 14 000x + 12 000, what is the 12 000?'), back: q('Là tiền mở cửa trả một lần, không đổi theo quãng đường, nên nó là hệ số b.', 'It is the door fee paid once, unchanged by distance, so it is the coefficient b.') },
          { id: 'tim-x', front: q('Biết y = 17 với hàm y = −4x + 9 thì tìm x ra sao?', 'Given y = 17 for y = −4x + 9, how do you find x?'), back: q('Giải phương trình −4x + 9 = 17: chuyển 9 sang phải được −4x = 8, nên x = −2.', 'Solve −4x + 9 = 17: move 9 across to get −4x = 8, so x = −2.') }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

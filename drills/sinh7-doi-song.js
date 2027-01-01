/* Bộ luyện Sinh học 7 "Sinh học quanh con": 28 kĩ năng, mỗi kĩ năng 2 câu (de1, de2), 56 câu, 5 bộ.
 * Câu gốc trong 14 bài b7-* (mồ hôi, bữa ăn, chiều cao, nước ở lá, cân chậu cây, giâm cành, hướng sáng, thanh long, vòng gỗ,
 * nảy mầm, ấp trứng, bể cá, chó cắn, ong và kiến ba khoang). Số liệu đều là số giả sử, khác số trong bài gốc.
 * An toàn: lời khuyên và số điện thoại (115, 112) lấy đúng theo b7-sweat-refill, b7-dog-bite, b7-sting-insects.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/vatly7-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ, không ghi đáp án. Kiểm: tests/drills-sinh7-doi-song.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** n = 1 hoặc 2: mã câu là '<kĩ năng>-de<n>'. */
  function q(skill, n, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: skill + '-de' + n, type: 'mcq', kind: kind, level: skill, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', SKY = '#7dd3fc', RED = '#dc2626', GREEN = '#16a34a', BROWN = '#92400e', LIGHT = '#e2e8f0', YELLOW = '#facc15', NIGHT = '#1e3a5f', BG = '#f8fafc';
  function f(n) { return String(Math.round(n * 10) / 10); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function raw(x, y, s, p, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (p.anchor || 'middle') + '" font-size="' + (p.size || 20) + '" font-weight="' + (p.weight || 700) + '" fill="' + (p.fill || INK) + '">' + esc(s) + '</text>';
  }
  /** Nhãn song ngữ hai dòng: tiếng Anh nằm dưới. Giống nhau thì một dòng. */
  function T(x, y, vi, en, p) {
    p = p || {};
    if (vi === en) return raw(x, y, vi, p);
    return '<g class="bi-svg">' + raw(x, y, vi, p, 'vi') + raw(x, y + 23, en, p, 'en') + '</g>';
  }
  /** Nhãn chật: tiếng Anh đặt cùng chỗ, chỉ hiện ở chế độ EN. */
  function W(x, y, vi, en, p) {
    p = p || {};
    if (vi === en) return raw(x, y, vi, p);
    return raw(x, y, vi, p, 'vi') + raw(x, y, en, p, 'en en-swap');
  }
  function line(x1, y1, x2, y2, c, w, dash) {
    return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, rx, name) {
    return '<rect' + (name ? ' data-n="' + name + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  function circle(x, y, r, fill, stroke, name) {
    return '<circle' + (name ? ' data-n="' + name + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function arrow(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return line(x1, y1, x2, y2, c, w || 4) + path('M' + f(x2 - L * Math.cos(a - 0.5)) + ' ' + f(y2 - L * Math.sin(a - 0.5)) + ' L' + f(x2) + ' ' + f(y2) + ' L' + f(x2 - L * Math.cos(a + 0.5)) + ' ' + f(y2 - L * Math.sin(a + 0.5)), c, w || 4);
  }
  function leaf(x, y, deg) { return '<ellipse data-n="leaf" cx="' + f(x) + '" cy="' + f(y) + '" rx="13" ry="6" fill="' + GREEN + '" transform="rotate(' + deg + ' ' + f(x) + ' ' + f(y) + ')"/>'; }
  function fig(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(0, 0, 400, h, BG, null, 14) + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  /* Hai lần cân, một lần uống */
  function figWeigh() {
    function scale(cx, vi, en, a, b) {
      return T(cx, 34, vi, en) + rect(cx - 55, 78, 110, 46, '#fff', INK, 10) + W(cx, 108, a, b, { size: 22, fill: BLUE }) + rect(cx - 45, 124, 90, 12, SOFT, null, 4);
    }
    return fig(156, scale(70, 'Cân trước', 'Before', '56,0 kg', '56.0 kg') + scale(330, 'Cân sau', 'After', '55,3 kg', '55.3 kg') +
      T(200, 34, 'Uống', 'Drank') + rect(191, 70, 18, 10, SOFT) + rect(168, 80, 64, 56, '#e0f2fe', BLUE, 10) + W(200, 115, '0,6 L', '0.6 L', { fill: BLUE }),
      'Ba ô: cân trước buổi chạy 56,0 kg; uống trong lúc chạy 0,6 L; cân sau buổi chạy 55,3 kg.', 'Three boxes: weight before the run 56.0 kg; water drunk during the run 0.6 L; weight after the run 55.3 kg.');
  }
  /* Hai lịch uống: 0,15 px cho 1 mL */
  function figDrinks() {
    var K = 0.15, y0 = 200, s = '';
    function bar(x, ml) { return rect(x - 18, y0 - ml * K, 36, ml * K, SKY, BLUE, 0, 'ml' + ml) + raw(x, y0 - ml * K - 9, String(ml), { fill: BLUE }); }
    [[20, 'A'], [215, 'B']].forEach(function (p) {
      s += W(p[0] + 80, 28, 'Lịch ' + p[1] + ' (mL)', 'Plan ' + p[1] + ' (mL)') + line(p[0], y0, p[0] + 165, y0);
      [0, 30, 60].forEach(function (m, i) { s += raw(p[0] + 28 + i * 54, y0 + 24, String(m), {}); });
    });
    s += bar(48, 900) + bar(243, 300) + bar(297, 300) + bar(351, 300) + W(200, y0 + 50, 'phút sau buổi tập', 'minutes after training', { fill: SOFT });
    return fig(262, s, 'Lịch A: một cột 900 mL ở phút 0. Lịch B: ba cột 300 mL ở phút 0, 30 và 60.', 'Plan A: one 900 mL bar at minute 0. Plan B: three 300 mL bars at minutes 0, 30 and 60.');
  }
  function figLabel() {
    var s = rect(50, 14, 300, 192, '#fff', INK, 10) + W(200, 42, 'Một hũ sữa chua', 'One yogurt pot', { size: 22 }) + line(50, 54, 350, 54, INK, 2.5);
    [['Chất đạm', 'Protein', '6 g'], ['Bột đường', 'Carbs', '22 g'], ['Chất béo', 'Fat', '5 g']].forEach(function (r, i) {
      var y = 74 + i * 48;
      if (i) s += line(60, y - 20, 340, y - 20, LIGHT, 2);
      s += T(70, y, r[0], r[1], { anchor: 'start' }) + raw(330, y + 12, r[2], { anchor: 'end', size: 24, fill: BLUE });
    });
    return fig(220, s, 'Nhãn một hũ sữa chua: chất đạm 6 g, bột đường 22 g, chất béo 5 g.', 'Label of one yogurt pot: protein 6 g, carbs 22 g, fat 5 g.');
  }
  function figBags() {
    var s = '';
    [['Chất đạm', 'Protein', '#fecaca'], ['Bột đường', 'Carbs', '#fef3c7'], ['Chất béo', 'Fat', '#fde047']].forEach(function (b, i) {
      var x = 70 + i * 130;
      s += path('M' + (x - 36) + ' 46 L' + (x + 36) + ' 46 L' + (x + 46) + ' 124 L' + (x - 46) + ' 124 Z', INK, 2.5, b[2]) + rect(x - 30, 34, 60, 13, SOFT, null, 4) + raw(x, 96, '12 g', { size: 24 }) + T(x, 152, b[0], b[1]);
    });
    return fig(190, s, 'Ba túi cùng nặng 12 g: túi chất đạm, túi bột đường, túi chất béo.', 'Three bags of 12 g each: protein, carbs, fat.');
  }
  /* Chiều cao: 6 px cho 1 cm */
  function figGrowth() {
    var s = '', X = function (t) { return 95 + (t - 11) * 64; }, Y = function (h) { return 220 - (h - 140) * 6; }, H = [141, 146, 155, 161, 164], i;
    for (i = 140; i <= 165; i += 5) s += line(60, Y(i), 365, Y(i), LIGHT, 2) + raw(52, Y(i) + 7, String(i), { anchor: 'end' });
    s += line(60, 220, 365, 220) + line(60, 220, 60, 56);
    H.forEach(function (h, k) { if (k) s += line(X(10 + k), Y(H[k - 1]), X(11 + k), Y(h), BLUE, 4); });
    H.forEach(function (h, k) { s += circle(X(11 + k), Y(h), 6, BLUE, null, 'dot') + raw(X(11 + k) - (k ? 6 : -4), Y(h) - 13, String(h), { fill: BLUE, anchor: k ? 'end' : 'middle' }) + raw(X(11 + k), 246, String(11 + k), {}); });
    s += raw(30, 34, 'cm', {}) + W(212, 274, 'tuổi', 'age (years)');
    return fig(288, s, 'Biểu đồ đoạn thẳng chiều cao của Sơn: 11 tuổi 141 cm, 12 tuổi 146 cm, 13 tuổi 155 cm, 14 tuổi 161 cm, 15 tuổi 164 cm.', 'Line graph of the height of Son: age 11, 141 cm; age 12, 146 cm; age 13, 155 cm; age 14, 161 cm; age 15, 164 cm.');
  }
  /* Trục bắt đầu từ 150 cm, mỗi ô 2 cm cao 30 px */
  function figAxis() {
    var s = '', i, Y = function (h) { return 200 - (h - 150) * 15; };
    for (i = 150; i <= 160; i += 2) s += line(90, Y(i), 340, Y(i), i === 150 ? INK : '#cbd5e1', i === 150 ? 3 : 2) + raw(82, Y(i) + 7, String(i), { anchor: 'end' });
    s += line(90, 200, 90, 44) + line(160, Y(152), 270, Y(158), BLUE, 4) + circle(160, Y(152), 7, BLUE, null, 'dot') + circle(270, Y(158), 7, BLUE, null, 'dot') +
      raw(160, 226, '12', {}) + raw(270, 226, '13', {}) + raw(64, 28, 'cm', {}) + W(340, 226, 'tuổi', 'age');
    return fig(240, s, 'Trục đứng bắt đầu từ 150 cm, mỗi ô 2 cm. Chấm tuổi 12 ở 152 cm, chấm tuổi 13 ở 158 cm.', 'The vertical axis starts at 150 cm, 2 cm per square. The age-12 dot is at 152 cm, the age-13 dot at 158 cm.');
  }
  function figTwoBags() {
    var s = '', i;
    function bag(cx, water) {
      return path('M' + (cx - 60) + ' 60 Q' + (cx - 76) + ' 180 ' + (cx - 40) + ' 186 L' + (cx + 40) + ' 186 Q' + (cx + 76) + ' 180 ' + (cx + 60) + ' 60 Z', '#94a3b8', 2.5, '#eef6ff') +
        (water ? rect(cx - 40, 186 - water, 80, water, SKY, null, 3) : '') + line(cx, 34, cx, 160, BROWN, 6) + line(cx - 24, 60, cx + 24, 60, RED, 4);
    }
    s += bag(100, 18) + bag(300, 1.5);
    for (i = 0; i < 6; i++) s += leaf(83, 78 + i * 15, 25) + leaf(117, 78 + i * 15, -25);
    s += T(100, 214, 'Cành A: 12 lá', 'Branch A: 12 leaves') + T(300, 214, 'Cành B: 0 lá', 'Branch B: 0 leaves') + raw(100, 268, '6 mL', { fill: BLUE, size: 22 }) + W(300, 268, '0,3 mL', '0.3 mL', { fill: BLUE, size: 22 });
    return fig(282, s, 'Hai cành bọc túi ni lông. Cành A có 12 lá, túi đọng 6 mL nước. Cành B đã ngắt hết lá, túi đọng 0,3 mL.', 'Two branches in plastic bags. Branch A has 12 leaves and its bag holds 6 mL of water. Branch B has no leaves and its bag holds 0.3 mL.');
  }
  /* Độ giảm khối lượng: 1,5 px cho 1 g */
  function figPots() {
    var s = line(50, 190, 350, 190);
    [[105, 96, 'P'], [295, 24, 'Q']].forEach(function (b) { s += rect(b[0] - 32, 190 - b[1] * 1.5, 64, b[1] * 1.5, SKY, BLUE, 0, 'loss') + raw(b[0], 180 - b[1] * 1.5, b[1] + ' g', { fill: BLUE, size: 22 }); });
    s += T(105, 216, 'Chậu P: có cây', 'Pot P: with plant') + T(295, 216, 'Chậu Q: chỉ đất', 'Pot Q: soil only');
    return fig(250, s, 'Biểu đồ cột độ giảm khối lượng sau 8 giờ: chậu P có cây giảm 96 g, chậu Q chỉ có đất giảm 24 g.', 'Bar chart of mass lost over 8 hours: pot P with a plant lost 96 g, pot Q with soil only lost 24 g.');
  }
  function figInOut() {
    var s = rect(0, 165, 400, 85, '#fde68a') + line(200, 60, 200, 165, GREEN, 8) + leaf(182, 76, 25) + leaf(218, 76, -25) + leaf(182, 100, 25) + leaf(218, 100, -25) + leaf(182, 124, 25) + leaf(218, 124, -25);
    s += path('M200 165 L200 230 M200 178 L170 218 M200 178 L230 218', BROWN, 5);
    s += arrow(240, 84, 285, 50, BLUE) + T(316, 104, 'Lá thoát 5 g', 'Leaves lose 5 g', { fill: BLUE });
    s += arrow(92, 238, 160, 230, BLUE) + T(82, 186, 'Rễ hút 14 g', 'Roots take 14 g', { fill: BLUE });
    return fig(250, s, 'Một cây trong hai giờ ban đêm: rễ hút vào 14 g nước, lá thoát ra 5 g nước.', 'A plant over two night hours: roots take in 14 g of water, leaves lose 5 g.');
  }
  /* 4 px cho 1 cành */
  function figRooted() {
    var s = '';
    [['A', 16, 20], ['B', 45, 50], ['C', 46, 60]].forEach(function (r, i) {
      var y = 24 + i * 52;
      s += W(16, y + 24, 'Cách ' + r[0], 'Way ' + r[0], { anchor: 'start' }) + rect(88, y, r[2] * 4, 34, '#fff', INK, 0, 'total') + rect(88, y, r[1] * 4, 34, '#86efac', INK, 0, 'rooted') + raw(96 + r[2] * 4, y + 24, r[1] + '/' + r[2], { anchor: 'start' });
    });
    s += rect(40, 186, 20, 20, '#86efac', INK) + T(70, 203, 'cành ra rễ', 'rooted', { anchor: 'start' }) + rect(210, 186, 20, 20, '#fff', INK) + T(240, 203, 'cành chưa ra rễ', 'not rooted', { anchor: 'start' });
    return fig(240, s, 'Ba thanh ngang: cách A 16 trên 20 cành ra rễ, cách B 45 trên 50 cành, cách C 46 trên 60 cành.', 'Three horizontal bars: way A 16 of 20 cuttings rooted, way B 45 of 50, way C 46 of 60.');
  }
  /* Góc đo từ phương thẳng đứng, nghiêng sang phải */
  function figTilt() {
    var cx = 170, cy = 215, a = 31 * Math.PI / 180, P = function (r, t) { return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; };
    var tip = P(170, a), m = P(105, a / 2), s = '';
    s += rect(0, cy, 400, 45, '#fde68a') + line(20, cy, 380, cy, INK, 3) + line(cx, cy, cx, 35, SOFT, 2.5, true) + line(cx, cy, tip[0], tip[1], GREEN, 8) + leaf(tip[0] - 4, tip[1] - 8, 0) + leaf(tip[0] + 12, tip[1] + 6, 30);
    var p1 = P(78, 0), p2 = P(78, a), g1 = P(42, a);
    s += path('M' + f(p1[0]) + ' ' + f(p1[1]) + ' A78 78 0 0 1 ' + f(p2[0]) + ' ' + f(p2[1]), RED, 3) + raw(m[0] + 1, m[1] + 2, '31°', { fill: RED });
    s += path('M' + f(g1[0]) + ' ' + f(g1[1]) + ' A42 42 0 0 1 ' + (cx + 42) + ' ' + cy, BLUE, 3) + raw(cx + 58, cy - 22, '?', { fill: BLUE, size: 26 });
    s += rect(330, 60, 44, 90, '#bae6fd', INK) + line(352, 60, 352, 150, INK, 2) + line(330, 105, 374, 105, INK, 2) + T(345, 174, 'Cửa sổ', 'Window') + W(200, 243, 'mặt đất nằm ngang', 'level ground');
    return fig(260, s, 'Thân cây nghiêng về cửa sổ bên phải, lệch 31 độ so với phương thẳng đứng. Dấu hỏi ở góc giữa thân và mặt đất phía cửa sổ.', 'A stem leans toward the window on the right, 31 degrees from vertical. A question mark sits in the angle between the stem and the ground on the window side.');
  }
  /* 5,5 px cho 1 độ */
  function figTiltDays() {
    var s = '', i, X = function (d) { return 75 + d * 56; }, Y = function (g) { return 215 - g * 5.5; }, D = [[0, 0], [3, 15], [5, 27]];
    for (i = 0; i <= 30; i += 5) s += line(75, Y(i), 365, Y(i), LIGHT, 2) + raw(66, Y(i) + 7, i + '°', { anchor: 'end' });
    for (i = 0; i <= 5; i++) s += raw(X(i), 241, String(i), {});
    s += line(75, 215, 365, 215) + line(75, 215, 75, 44) + line(X(0), Y(0), X(3), Y(15), BLUE, 4) + line(X(3), Y(15), X(5), Y(27), BLUE, 4);
    D.forEach(function (d) { s += circle(X(d[0]), Y(d[1]), 6, BLUE, null, 'dot'); });
    s += raw(X(3) - 6, Y(15) - 14, '15°', { fill: BLUE, anchor: 'end' }) + raw(X(5) - 10, Y(27) - 8, '27°', { fill: BLUE, anchor: 'end' }) + W(220, 266, 'ngày', 'day');
    return fig(280, s, 'Biểu đồ góc nghiêng: ngày 0 là 0 độ, ngày 3 là 15 độ, ngày 5 là 27 độ.', 'Graph of the lean: day 0, 0 degrees; day 3, 15 degrees; day 5, 27 degrees.');
  }
  function figRings() {
    var s = circle(200, 125, 112, '#a8a29e'), i;
    for (i = 7; i >= 1; i--) s += circle(200, 125, 14 * i + 2, '#b45309', null, 'dark') + circle(200, 125, 14 * i - 3, '#fef3c7', null, 'light');
    s += line(303, 92, 330, 72, INK, 2.5) + T(350, 40, 'Vỏ cây', 'Bark') + line(200, 125, 58, 192, INK, 2.5) + circle(200, 125, 4, INK) + T(42, 212, 'Tâm', 'Centre');
    return fig(252, s, 'Mặt cắt một thân cây: các dải sáng và dải sẫm xen kẽ từ tâm ra tới lớp vỏ.', 'A cut trunk: light and dark bands alternate from the centre out to the bark.');
  }
  /* 30 px cho 1 mm */
  function figWidths() {
    var s = line(40, 199, 375, 199);
    [[2019, 4], [2020, 4], [2021, 1.5], [2022, 3.5], [2023, 4]].forEach(function (b, i) {
      var x = 75 + i * 66;
      s += rect(x - 20, 199 - b[1] * 30, 40, b[1] * 30, '#fbbf24', BROWN, 0, 'ring') + W(x, 190 - b[1] * 30, String(b[1]).replace('.', ','), String(b[1])) + raw(x, 224, String(b[0]), {});
    });
    s += W(200, 28, 'Bề rộng vòng gỗ (mm)', 'Ring width (mm)');
    return fig(238, s, 'Biểu đồ cột bề rộng vòng gỗ: 2019 là 4 mm, 2020 là 4 mm, 2021 là 1,5 mm, 2022 là 3,5 mm, 2023 là 4 mm.', 'Bar chart of ring width: 2019, 4 mm; 2020, 4 mm; 2021, 1.5 mm; 2022, 3.5 mm; 2023, 4 mm.');
  }
  /* Đêm 18:00–06:00, 27 px cho 1 giờ, x = 38 lúc 18:00 */
  function night(y, h, lit) {
    return rect(38, y, 324, h, NIGHT, INK, 0, 'night') + lit.map(function (p) { return rect(38 + p[0] * 27, y, (p[1] - p[0]) * 27, h, YELLOW, INK, 0, 'lit'); }).join('');
  }
  function figPlans() {
    var s = '';
    [[0, 4], [4, 8], [8, 12]].forEach(function (p, i) { var y = 34 + i * 62; s += W(38, y - 8, 'Lịch ' + (i + 1), 'Plan ' + (i + 1), { anchor: 'start' }) + night(y, 28, [p]); });
    ['18:00', '22:00', '02:00', '06:00'].forEach(function (h, i) { s += raw(38 + i * 108, 208, h, {}); });
    s += rect(60, 224, 20, 20, YELLOW, INK) + W(88, 241, 'đèn sáng', 'lamps on', { anchor: 'start' }) + rect(215, 224, 20, 20, NIGHT, INK) + W(243, 241, 'trời tối', 'dark', { anchor: 'start' });
    return fig(256, s, 'Đêm từ 18:00 tới 06:00. Lịch 1 bật đèn 18:00–22:00, lịch 2 bật 22:00–02:00, lịch 3 bật 02:00–06:00.', 'A night from 18:00 to 06:00. Plan 1 lights 18:00–22:00, plan 2 lights 22:00–02:00, plan 3 lights 02:00–06:00.');
  }
  function figShifts() {
    var s = night(56, 40, [[1.5, 5], [7, 10.5]]);
    s += raw(38 + 1.5 * 27, 44, '19:30', {}) + raw(38 + 5 * 27, 122, '23:00', {}) + raw(38 + 7 * 27, 44, '01:00', {}) + raw(38 + 10.5 * 27, 122, '04:30', {});
    s += rect(60, 142, 20, 20, YELLOW, INK) + W(88, 159, 'đèn sáng', 'lamps on', { anchor: 'start' }) + rect(215, 142, 20, 20, NIGHT, INK) + W(243, 159, 'trời tối', 'dark', { anchor: 'start' });
    return fig(174, s, 'Một đêm có hai đợt đèn: 19:30 tới 23:00 và 01:00 tới 04:30.', 'One night with two lighting shifts: 19:30 to 23:00 and 01:00 to 04:30.');
  }
  function figCups() {
    var s = '', cols = [['ẩm', 'moist', 'có', 'yes', '28'], ['khô', 'dry', 'có', 'yes', '28'], ['ẩm', 'moist', 'có', 'yes', '5'], ['ẩm', 'moist', 'không', 'no', '28']];
    [['Cốc', 'Cup'], ['Bông', 'Cotton'], ['Không khí', 'Air'], ['Nhiệt độ', '°C']].forEach(function (r, i) { if (i) s += line(12, 10 + i * 52, 388, 10 + i * 52, '#cbd5e1', 2); s += i === 3 ? raw(16, 198, '°C', { anchor: 'start' }) : T(16, 34 + i * 52, r[0], r[1], { anchor: 'start' }); });
    cols.forEach(function (c, i) { var x = 148 + i * 70; s += raw(x, 44, String(i + 1), { size: 24, fill: BLUE }) + W(x, 94, c[0], c[1]) + W(x, 146, c[2], c[3]) + raw(x, 198, c[4], {}); });
    return fig(218, s, 'Bảng bốn cốc. Cốc 1: bông ẩm, có không khí, 28 °C. Cốc 2: bông khô, có không khí, 28 °C. Cốc 3: bông ẩm, có không khí, 5 °C. Cốc 4: bông ẩm, không có không khí, 28 °C.', 'Table of four cups. Cup 1: moist cotton, air, 28 °C. Cup 2: dry cotton, air, 28 °C. Cup 3: moist cotton, air, 5 °C. Cup 4: moist cotton, no air, 28 °C.');
  }
  function figEggs() {
    var s = '';
    function egg(x, fill) { return path('M' + x + ' 140 C' + (x + 40) + ' 140 ' + (x + 54) + ' 84 ' + (x + 50) + ' 60 C' + (x + 46) + ' 18 ' + (x - 46) + ' 18 ' + (x - 50) + ' 60 C' + (x - 54) + ' 84 ' + (x - 40) + ' 140 ' + x + ' 140 Z', INK, 2.5, fill); }   // đầu tù ở trên, có túi khí
    s += egg(70, '#7c2d12') + '<ellipse cx="70" cy="46" rx="33" ry="11" fill="#fde68a"/>';
    s += egg(200, '#fef3c7') + circle(200, 82, 24, '#fde68a');
    s += egg(330, '#fef3c7') + '<circle cx="330" cy="82" r="26" fill="none" stroke="' + RED + '" stroke-width="5"/>';
    [70, 200, 330].forEach(function (x, i) { s += T(x, 170, 'Quả ' + (i + 1), 'Egg ' + (i + 1)); });
    return fig(206, s, 'Ba quả trứng soi sau 14 ngày. Quả 1 tối gần kín, chỉ còn một khoảng sáng nhỏ ở đầu. Quả 2 sáng trong, không có mạch máu. Quả 3 sáng, có một vòng đỏ tách rời.', 'Three eggs candled after 14 days. Egg 1 is almost fully dark with a small bright space at one end. Egg 2 is clear with no blood vessels. Egg 3 is bright with a separate red ring.');
  }
  /* Nhiệt kế: 20 px cho 1 °C, đáy thang là 35 °C ở y = 190 */
  function figThermo() {
    var s = '', Y = function (t) { return 190 - (t - 35) * 20; };
    [[110, 36, 'X'], [290, 41, 'Y']].forEach(function (p) {
      s += rect(p[0] - 9, 40, 18, 160, '#fff', INK, 9) + rect(p[0] - 5, Y(p[1]), 10, 200 - Y(p[1]), RED, null, 0, 'mercury') + circle(p[0], 208, 15, RED, INK) + raw(p[0] + (p[2] === 'X' ? -20 : 20), Y(p[1]) + 7, p[1] + ' °C', { anchor: p[2] === 'X' ? 'end' : 'start', fill: RED }) + T(p[0], 250, 'Máy ' + p[2], 'Incubator ' + p[2]);
    });
    s += line(60, Y(37.5), 340, Y(37.5), BLUE, 2.5, true) + W(200, Y(37.5) - 10, '37,5 °C', '37.5 °C', { fill: BLUE }) + W(200, Y(37.5) + 24, 'cần giữ', 'target', { fill: BLUE });
    return fig(284, s, 'Hai nhiệt kế. Máy X chỉ 36 °C, máy Y chỉ 41 °C. Đường nét đứt ở mức cần giữ 37,5 °C.', 'Two thermometers. Incubator X reads 36 °C, incubator Y reads 41 °C. A dashed line marks the 37.5 °C target.');
  }
  /* 2,3 px cho 1 cm */
  function figTank() {
    var x = 72, w = 230, yb = 190, H = 45 * 2.3, h = 32 * 2.3, dx = 45, dy = -30;
    var s = path('M' + x + ' ' + (yb - H) + ' l' + dx + ' ' + dy + ' h' + w + ' l' + (-dx) + ' ' + (-dy) + ' M' + (x + w + dx) + ' ' + (yb - H + dy) + ' v' + H + ' l' + (-dx) + ' ' + (-dy), INK, 2.5) +
      path('M' + x + ' ' + (yb - h) + ' l' + dx + ' ' + dy + ' h' + w + ' l' + (-dx) + ' ' + (-dy) + ' Z', BLUE, 2, '#bae6fd') + path('M' + (x + w) + ' ' + (yb - h) + ' l' + dx + ' ' + dy + ' v' + h + ' l' + (-dx) + ' ' + (-dy) + ' Z', BLUE, 2, '#7dd3fc') +
      rect(x, yb - h, w, h, '#93c5fd', null, 0, 'water') + rect(x, yb - H, w, H, 'none', INK, 0, 'wall');
    s += raw(x + w / 2, 216, '100 cm', {}) + raw(332, 192, '30 cm', { anchor: 'start' });
    s += line(56, yb - h, 56, yb, BLUE, 3) + W(8, 142, 'sâu', 'deep', { fill: BLUE, anchor: 'start' }) + raw(8, 166, '32', { fill: BLUE, anchor: 'start' }) + raw(8, 188, 'cm', { fill: BLUE, anchor: 'start' });
    s += W(x + w / 2 + 22, 34, 'thành cao 45 cm', 'wall 45 cm high');
    return fig(230, s, 'Bể kính hình hộp chữ nhật dài 100 cm, rộng 30 cm, thành cao 45 cm, nước sâu 32 cm.', 'A box-shaped glass tank 100 cm long, 30 cm wide, with walls 45 cm high and water 32 cm deep.');
  }
  /* 15 px cho 1 dm, nhìn từ phía trước */
  function figThreeTanks() {
    var s = '';
    [[62, 3, 5, '5'], [177, 5, 3, '3'], [315, 10, 1.5, '1,5']].forEach(function (t, i) {
      var w = t[1] * 15, h = t[2] * 15, x = t[0] - w / 2;
      s += rect(x, 125 - h, w, h, '#93c5fd', null, 0, 'water') + path('M' + f(x) + ' ' + f(110 - h) + ' V125 H' + f(x + w) + ' V' + f(110 - h), INK, 3);
      s += T(t[0], 150, 'Bể ' + (i + 1), 'Tank ' + (i + 1)) + W(t[0], 200, 'dài ' + t[1] + ' dm', t[1] + ' dm long') + W(t[0], 226, 'sâu ' + t[3] + ' dm', t[3].replace(',', '.') + ' dm deep', { fill: BLUE });
    });
    return fig(240, s, 'Ba bể nhìn từ phía trước. Bể 1 dài 3 dm, nước sâu 5 dm. Bể 2 dài 5 dm, nước sâu 3 dm. Bể 3 dài 10 dm, nước sâu 1,5 dm.', 'Three tanks seen from the front. Tank 1: 3 dm long, water 5 dm deep. Tank 2: 5 dm long, water 3 dm deep. Tank 3: 10 dm long, water 1.5 dm deep.');
  }
  function figRooms() {
    var s = '';
    function lamp(x, y) { return circle(x, y, 15, '#fef08a') + circle(x, y, 7, YELLOW, '#ca8a04') + line(x, y + 9, x, y + 22, SOFT, 4); }
    [[68, 'A'], [200, 'B'], [332, 'C']].forEach(function (r, i) {
      var x = r[0] - 56;
      s += T(r[0], 28, 'Phòng ' + r[1], 'Room ' + r[1]) + rect(x, 62, 112, 96, '#fff', INK, 4) + rect(x + 8, 74, 46, 60, '#1e3a5f', INK);
      if (i === 0) s += lamp(x + 72, 112);
      if (i === 1) s += lamp(x + 95, 112);
      if (i === 2) {
        s += rect(x + 5, 72, 26, 66, '#f9a8d4', '#be185d') + rect(x + 31, 72, 26, 66, '#f9a8d4', '#be185d') + lamp(x + 95, 112);
      }
      var c = [['cửa mở', 'open', 'đèn sát cửa', 'lamp close'], ['cửa mở', 'open', 'đèn góc xa', 'lamp far off'], ['đóng lưới', 'screen shut', 'kéo kín rèm', 'curtain shut']][i];
      s += W(r[0], 184, c[0], c[1]) + W(r[0], 208, c[2], c[3]);
    });
    return fig(224, s, 'Ba phòng buổi tối đều bật đèn. Phòng A mở cửa sổ, đèn sát cửa. Phòng B mở cửa sổ, đèn ở góc xa. Phòng C đóng cửa lưới và kéo kín rèm.', 'Three rooms at night, all with a lamp on. Room A: window open, lamp close to it. Room B: window open, lamp in the far corner. Room C: screen shut and curtain drawn.');
  }

  /* ============ Bộ 1 · Cơ thể con: nước, bữa ăn, chiều cao ============ */
  var s1 = [
    q('b7-sr-calc', 1, 'compute', 'b7-sweat-refill',
      'Số liệu giả sử của cô Thảo (người lớn): xem hai lần cân và lượng nước uống khi chạy trên hình. Cô đã lau khô người và không đi tiểu. Cô ra khoảng bao nhiêu lít mồ hôi (1 kg ≈ 1 L)?',
      'Assumed data for Thao, an adult: see the two weigh-ins and the water drunk while running. Thao dried off and passed no urine. About how many litres of sweat were lost (1 kg ≈ 1 L)?',
      [o('0,1 L', '0.1 L', 'Số này lấy cân giảm trừ nước uống. Nước uống vào che bớt phần đã mất, vậy phải bù lại theo chiều nào?', 'This subtracts the drink from the weight drop. The drink hid part of the loss, so which way should it be corrected?'),
       o('0,7 L', '0.7 L', 'Số này mới là phần cân giảm. Xem lại ô ở giữa hình rồi tính tiếp.', 'This is only the weight drop. Look at the middle box in the picture and go on.'),
       o('1,3 L', '1.3 L', 'Đúng! Cân giảm 0,7 kg, cộng 0,6 L đã uống thì ra tổng lượng mồ hôi.', 'Right! The 0.7 kg drop plus the 0.6 L drunk gives the total sweat.', true),
       o('1,95 L', '1.95 L', 'Số này đã nhân thêm 1,5, là mức uống bù tham khảo. Đề chỉ hỏi lượng mồ hôi đã mất.', 'This was multiplied by 1.5, the reference refill level. The question asks only for the sweat lost.')],
      'Cân giảm 56,0 − 55,3 = 0,7 kg. Mồ hôi ≈ cân giảm + nước đã uống = 0,7 + 0,6 = 1,3 L.',
      'The drop is 56.0 − 55.3 = 0.7 kg. Sweat ≈ weight drop + water drunk = 0.7 + 0.6 = 1.3 L.', figWeigh()),
    q('b7-sr-calc', 2, 'find-error', 'b7-sweat-refill',
      'Sổ của chú Khôi (người lớn, số giả sử): trước trận 62,0 kg, sau trận 61,2 kg, đã lau khô, không đi tiểu. Chú muốn tính tổng lượng mồ hôi đã mất. Sổ còn thiếu dữ kiện nào?',
      'Khoi, an adult, notes (assumed): 62.0 kg before the match, 61.2 kg after, dried off, no urine passed. Khoi wants the total sweat lost. Which piece of data is missing?',
      [o('Lượng nước chú uống trong trận', 'The water drunk during the match', 'Đúng! Nước uống vào làm cân giảm ít đi, không ghi thì tính thiếu mồ hôi.', 'Right! Drinking makes the drop smaller, so leaving it out gives too little sweat.', true),
       o('Thời gian của cả trận đấu', 'How long the match lasted', 'Thời gian chỉ cần khi hỏi mỗi giờ ra bao nhiêu. Đọc lại xem đề hỏi tổng hay hỏi mỗi giờ.', 'Time matters only for sweat per hour. Check whether the question asks for a total or a rate.'),
       o('Nhiệt độ ngoài sân lúc đá', 'The temperature on the field', 'Trời nóng thì ra nhiều mồ hôi, nhưng công thức hai lần cân không dùng nhiệt độ. Nghĩ xem thứ gì đi vào cơ thể.', 'Heat causes more sweat, but the two-weigh-in formula does not use temperature. Think about what went into the body.'),
       o('Chiều cao của chú khi đo', 'The height of Khoi that day', 'Chiều cao không đổi trong một trận đấu. Tìm thứ làm số cân thay đổi.', 'Height does not change during a match. Look for something that changes the weight.')],
      'Tổng mồ hôi ≈ (cân trước − cân sau) + nước đã uống. Hai số cân đã có, còn thiếu lượng nước đã uống.',
      'Total sweat ≈ (weight before − weight after) + water drunk. Both weights are there; the water drunk is missing.'),
    q('b7-sr-refill', 1, 'real-world', 'b7-sweat-refill',
      'Giờ thể dục trời nắng, một bạn chạy xong thì chóng mặt, đứng lảo đảo. Con nên làm gì trước tiên?',
      'In a sunny PE lesson, a classmate finishes running, feels dizzy and sways. What should you do first?',
      [o('Rủ bạn đi bộ thêm một vòng sân cho người đỡ choáng', 'Walk one more lap together so the dizziness fades', 'Chóng mặt là lúc phải dừng, đi thêm dưới nắng càng nguy hiểm. Nghĩ xem ai cần biết ngay.', 'Dizziness means stop; more walking in the sun is riskier. Think about who must know at once.'),
       o('Đưa bạn một chai lớn và giục uống hết thật nhanh', 'Hand over a large bottle and say to drink it all fast', 'Uống dồn dễ đầy bụng, và bạn vẫn đang đứng dưới nắng. Lo chỗ nghỉ và người giúp trước.', 'Gulping fills the stomach, and your friend is still in the sun. Sort out shade and help first.'),
       o('Để bạn ngồi nghỉ giữa sân, chờ tự hết chóng mặt', 'Let your friend sit in the open field until it passes', 'Ngồi giữa nắng thì người càng nóng. Tìm chỗ khác và đừng tự xử lí một mình.', 'Sitting in the sun makes the body hotter. Find a better place and do not handle it alone.'),
       o('Cho bạn dừng lại, vào chỗ mát và gọi thầy cô ngay', 'Stop, move into the shade and call a teacher at once', 'Đúng! Dừng ngay, vào chỗ mát, gọi người lớn.', 'Right! Stop at once, get to a cool place, call an adult.', true)],
      'Chóng mặt khi vận động trời nóng: dừng ngay, vào chỗ mát, gọi người lớn. Nếu bạn lơ mơ hay ngất: gọi 115 ngay, làm mát người, không cho uống nước.',
      'Dizzy while exercising in heat: stop at once, get to a cool place, call an adult. If your friend is confused or faints: call 115 at once, cool them down, give no drink.'),
    q('b7-sr-refill', 2, 'real-world', 'b7-sweat-refill',
      'Sau buổi tập, một người lớn cần uống bù 900 mL (giả sử). So hai lịch uống trên hình, lịch nào nên chọn?',
      'After training, an adult needs to drink back 900 mL (assumed). Compare the two plans in the picture. Which should be chosen?',
      [o('Lịch A, vì uống một lần thì được nhiều nước hơn', 'Plan A, because one big drink gives more water', 'Cộng các cột của lịch B rồi so với lịch A, xem tổng có khác nhau không.', 'Add up the bars of plan B, compare with plan A and see whether the totals differ.'),
       o('Lịch B, vì uống dần từng ít một dễ chịu hơn', 'Plan B, because small steady drinks are easier', 'Đúng! Cùng 900 mL nhưng uống dần thì đỡ đầy bụng.', 'Right! It is the same 900 mL, but sipping it in steps avoids a bloated stomach.', true),
       o('Lịch nào cũng được, vì đều cộng lại 900 mL', 'Either plan, because both add up to 900 mL', 'Tổng bằng nhau là đúng, nhưng cách uống khác nhau. Nghĩ xem uống dồn thì bụng thấy thế nào.', 'The totals do match, but the way of drinking differs. Think how a big gulp feels in the stomach.'),
       o('Không cần lịch nào, dội nước mát lên người là đủ', 'Neither plan, pouring cool water on the skin is enough', 'Dội nước chỉ làm mát da. Nước đã mất thì cơ thể lấy lại bằng đường nào?', 'Pouring water only cools the skin. By which route does the body get its lost water back?')],
      'Nên uống bù dần theo từng chặng. Uống dồn một lần dễ đầy bụng. Học sinh tập nặng cần người lớn theo dõi.',
      'Drink back in stages. One big gulp can bloat the stomach. Students who train hard need an adult to watch over them.', figDrinks()),

    q('b7-me-expr', 1, 'compute', 'b7-meal-energy',
      'Nhãn giả sử của một hũ sữa chua ở trên hình. Dùng E = 4p + 4c + 9f, hũ này cho khoảng bao nhiêu kcal?',
      'The picture shows an assumed label of a yogurt pot. Using E = 4p + 4c + 9f, about how many kcal does the pot give?',
      [o('33 kcal', '33 kcal', 'Số này là tổng số gam. Mỗi gam cho nhiều hơn 1 kcal, nên phải nhân hệ số trước.', 'This is the total in grams. Each gram gives more than 1 kcal, so multiply by the factors first.'),
       o('157 kcal', '157 kcal', 'Đúng! Đạm 24, bột đường 88, chất béo 45, cộng lại là 157.', 'Right! Protein 24, carbs 88, fat 45, which adds up to 157.', true),
       o('132 kcal', '132 kcal', 'Số này nhân cả ba chất với 4. Xem lại hệ số của chất béo.', 'This multiplies all three by 4. Check the factor for fat.'),
       o('297 kcal', '297 kcal', 'Số này nhân cả ba chất với 9. Chỉ một chất có hệ số 9, con tìm lại chất đó.', 'This multiplies all three by 9. Only one of them has the factor 9; find which one.')],
      'E = 4 × 6 + 4 × 22 + 9 × 5 = 24 + 88 + 45 = 157 kcal.', 'E = 4 × 6 + 4 × 22 + 9 × 5 = 24 + 88 + 45 = 157 kcal.', figLabel()),
    q('b7-me-expr', 2, 'find-error', 'b7-meal-energy',
      'Một bữa sáng giả sử có E = 395 kcal, p = 15 g, c = 50 g. Bảo tìm chất béo: “9f = 395 − 15 − 50 = 330, vậy f = 330 : 9.” Bảo sai ở đâu?',
      'An assumed breakfast has E = 395 kcal, p = 15 g, c = 50 g. Bao finds the fat: “9f = 395 − 15 − 50 = 330, so f = 330 ÷ 9.” Where is the mistake?',
      [o('Bảo phải chia cho 4, vì mỗi gam béo cho 4 kcal', 'Bao should divide by 4, as fat gives 4 kcal per gram', 'Hệ số 4 là của đạm và bột đường. Bước chia của Bảo ổn, con xem lại bước trừ.', 'The factor 4 belongs to protein and carbs. The dividing step is fine; check the subtracting step.'),
       o('Bảo phải cộng 15 và 50 vào 395 rồi mới chia', 'Bao should add 15 and 50 to 395 before dividing', 'E đã gồm cả đạm và bột đường rồi, nên không cộng thêm. Xem 15 và 50 đang có đơn vị gì.', 'E already includes protein and carbs, so nothing is added. Check the units of 15 and 50.'),
       o('Bảo lấy kcal trừ gam, chưa nhân p và c với 4', 'Bao took grams from kcal without multiplying by 4', 'Đúng! Phải đổi đạm và bột đường ra kcal rồi mới trừ.', 'Right! Protein and carbs must be turned into kcal before subtracting.', true),
       o('Bảo không sai, bớt đạm và bột đường còn chất béo', 'No mistake, taking away protein and carbs leaves fat', 'Ý bớt đi thì hợp lí, nhưng hai vế phải cùng đơn vị. Con kiểm lại đơn vị của từng số.', 'Taking them away makes sense, but the units must match. Check the unit of each number.')],
      'Đạm và bột đường cho 4 × 15 + 4 × 50 = 260 kcal. 9f = 395 − 260 = 135, nên f = 15 g.',
      'Protein and carbs give 4 × 15 + 4 × 50 = 260 kcal. 9f = 395 − 260 = 135, so f = 15 g.'),
    q('b7-me-compare', 1, 'explain', 'b7-meal-energy',
      'Ba túi trên hình (giả sử), mỗi túi chỉ chứa một chất. So năng lượng ba túi, câu nào đúng?',
      'Each bag in the picture (assumed) holds just one nutrient. Comparing their energy, which statement is right?',
      [o('Ba túi cho năng lượng bằng nhau vì cùng nặng 12 g', 'All three give the same energy as each weighs 12 g', 'Cùng số gam chưa chắc cùng số kcal. Xem lại mỗi gam của từng chất cho bao nhiêu kcal.', 'Equal grams need not mean equal kcal. Check how many kcal each gram of each nutrient gives.'),
       o('Túi bột đường nhiều nhất vì cơm là món chính', 'Carbs give the most because rice is the main food', 'Bữa ăn có nhiều cơm, nhưng đây đang so cùng 12 g. So hệ số trong biểu thức E.', 'Meals contain a lot of rice, but here every bag is 12 g. Compare the factors in the expression E.'),
       o('Túi chất đạm nhiều nhất vì đạm giúp cơ thể lớn', 'Protein gives the most because it helps you grow', 'Đạm cần để lớn, nhưng đó là vai trò khác. Câu hỏi là số kcal, con so các hệ số.', 'Protein is needed for growth, but that is another role. The question is about kcal, so compare the factors.'),
       o('Túi chất béo nhiều nhất, hai túi kia bằng nhau', 'Fat gives the most, and the other two are equal', 'Đúng! Mỗi gam béo cho 9 kcal, còn đạm và bột đường đều cho 4 kcal.', 'Right! Fat gives 9 kcal per gram, while protein and carbs both give 4 kcal.', true)],
      'Túi béo: 9 × 12 = 108 kcal. Túi đạm và túi bột đường: 4 × 12 = 48 kcal mỗi túi. Cơ thể vẫn cần đủ cả ba chất.',
      'Fat: 9 × 12 = 108 kcal. Protein and carbs: 4 × 12 = 48 kcal each. The body still needs all three.', figBags()),
    q('b7-me-compare', 2, 'find-error', 'b7-meal-energy',
      'Hai gói bánh cùng ghi “Khối lượng tịnh 40 g”. My nói: “Cùng 40 g nên năng lượng bằng nhau.” Cần thêm dữ kiện nào để kiểm tra lời My?',
      'Two snack packs both say “Net weight 40 g”. My says: “Same 40 g, so same energy.” Which extra data would let you check this?',
      [o('Số gam đạm, bột đường, béo mỗi gói', 'Grams of protein, carbs and fat in each', 'Đúng! Có ba số này của từng gói thì tính được E rồi so.', 'Right! With these three numbers for each pack you can work out E and compare.', true),
       o('Số miếng bánh nằm trong mỗi gói bánh', 'The number of pieces inside each pack', 'Chia thành nhiều hay ít miếng thì tổng vẫn 40 g. Nghĩ xem biểu thức E cần những số nào.', 'However many pieces there are, the total is still 40 g. Think which numbers E needs.'),
       o('Khối lượng của mỗi gói tính cả vỏ bao', 'The weight of each pack with its wrapper', 'Vỏ bao không ăn được nên không cho năng lượng. Tìm dữ kiện về phần bánh.', 'You do not eat the wrapper, so it gives no energy. Look for data about the food itself.'),
       o('Giá tiền của mỗi gói bánh ở cửa hàng', 'The price of each snack pack in the shop', 'Đắt hay rẻ không cho biết số kcal. Con xem lại nhãn dinh dưỡng ghi những gì.', 'Price says nothing about kcal. Recall what a nutrition label lists.')],
      'Năng lượng phụ thuộc vào số gam từng chất: E = 4p + 4c + 9f. Chỉ biết tổng 40 g thì chưa so được.',
      'Energy depends on the grams of each nutrient: E = 4p + 4c + 9f. Knowing only the 40 g total is not enough.'),

    q('b7-hc-graph', 1, 'explain', 'b7-height-chart',
      'Biểu đồ chiều cao của Sơn (giả sử) ở trên hình. Sơn lớn nhanh nhất trong khoảng nào?',
      'The picture shows an assumed height graph for Son. In which interval did Son grow fastest?',
      [o('Từ 11 đến 12 tuổi', 'From age 11 to 12', 'Đoạn này có đi lên nhưng chưa phải đoạn dốc nhất. So mức tăng của từng đoạn.', 'This part does rise, but it is not the steepest. Compare the gain in each part.'),
       o('Từ 12 đến 13 tuổi', 'From age 12 to 13', 'Đúng! Đoạn này dốc nhất, tăng 9 cm trong một năm.', 'Right! This part is the steepest, with a 9 cm gain in one year.', true),
       o('Từ 13 đến 14 tuổi', 'From age 13 to 14', 'Đoạn này tăng khá nhiều, nhưng còn một đoạn tăng hơn. Lấy số sau trừ số trước ở mọi đoạn.', 'The gain here is fairly large, but another part gains more. Subtract the earlier number from the later one in every part.'),
       o('Từ 14 đến 15 tuổi', 'From age 14 to 15', 'Chấm cuối cao nhất chỉ cho biết lúc đó Sơn cao nhất. Muốn biết lớn nhanh thì nhìn độ dốc.', 'The last dot is highest, which only shows the greatest height. For speed of growth, look at the slope.')],
      'Các mức tăng: 146 − 141 = 5; 155 − 146 = 9; 161 − 155 = 6; 164 − 161 = 3 (cm). Lớn nhất là 9 cm, từ 12 đến 13 tuổi.',
      'The gains are 146 − 141 = 5; 155 − 146 = 9; 161 − 155 = 6; 164 − 161 = 3 (cm). The largest is 9 cm, from 12 to 13.', figGrowth()),
    q('b7-hc-graph', 2, 'find-error', 'b7-height-chart',
      'Nhìn biểu đồ giả sử, Quân nói: “Chấm tuổi 13 cách trục ngang 4 ô, chấm tuổi 12 cách 1 ô. Vậy lúc 13 tuổi cao gấp 4 lần lúc 12 tuổi.” Quân sai ở đâu?',
      'Looking at the assumed graph, Quan says: “The age-13 dot is 4 squares above the axis, the age-12 dot is 1. So the height at 13 is 4 times the height at 12.” What is wrong?',
      [o('Chiều cao phải đọc theo số ô ngang, không theo ô dọc', 'Height is read by squares across, not squares up', 'Trục ngang ghi tuổi. Chiều cao đúng là ở trục đứng, con nhìn số ghi ở chân trục đó.', 'The horizontal axis shows age. Height is on the vertical axis; look at the number at its foot.'),
       o('Hai chấm hơn nhau 3 ô nên chỉ cao gấp 3 lần thôi', 'The dots differ by 3 squares, so it is only 3 times', 'Cách này vẫn so bằng số ô. Đọc số cm của hai chấm rồi xem chúng gần nhau hay xa nhau.', 'This still compares squares. Read both dots in cm and see how close they really are.'),
       o('Quân không sai, vì chấm cao gấp 4 thì người cũng vậy', 'Nothing is wrong, 4 times higher dot, 4 times taller', 'Thử nghĩ xem một bạn có thể cao gấp 4 lần sau một năm không, rồi đọc lại trục đứng.', 'Could anyone become 4 times as tall in a year? Then read the vertical axis again.'),
       o('Trục đứng bắt đầu từ 150 cm nên không so số ô được', 'The axis starts at 150 cm, so squares cannot be compared', 'Đúng! Số ô chỉ cho biết phần cao hơn 150 cm. Phải đọc số cm thật.', 'Right! The squares show only the part above 150 cm. Read the real cm.', true)],
      'Hai số thật là 152 cm và 158 cm, chỉ hơn nhau 6 cm. Trước khi nhận xét, luôn xem trục đứng bắt đầu từ số nào.',
      'The real heights are 152 cm and 158 cm, just 6 cm apart. Always check where the vertical axis starts.', figAxis()),
    q('b7-hc-puberty', 1, 'explain', 'b7-height-chart',
      'Năm 11 tuổi, Nhi và Trâm cao bằng nhau. Một năm sau, Nhi cao thêm 8 cm, Trâm cao thêm 4 cm (giả sử). Cách hiểu nào hợp lí?',
      'At 11, Nhi and Tram were the same height. A year later Nhi had gained 8 cm and Tram 4 cm (assumed). Which reading makes sense?',
      [o('Mỗi bạn có nhịp lớn riêng, chưa biết sau này ai cao hơn', 'Each has their own growth timing; nobody knows who will be taller', 'Đúng! Có bạn lớn vọt sớm, có bạn lớn vọt muộn.', 'Right! Some people have their growth spurt early, some late.', true),
       o('Trâm lớn chậm hơn nên chắc chắn đang bị bệnh gì đó', 'Tram grew more slowly, so Tram must certainly have some illness', 'Lớn chậm hơn bạn trong một năm chưa nói lên bệnh gì. Nghĩ tới tuổi bắt đầu lớn vọt của từng người.', 'One slower year does not mean illness. Think about when each person starts the growth spurt.'),
       o('Nhi sẽ cao thêm đúng 8 cm ở tất cả các năm sau đó', 'Nhi will go on to gain exactly 8 cm in every single year after that', 'Mức tăng mỗi năm một khác, có năm nhanh có năm chậm. Xem lại các đoạn dốc trên biểu đồ chiều cao.', 'The yearly gain changes: some years fast, some slow. Recall the slopes on a height graph.'),
       o('Trâm chắc chắn ăn ít hơn Nhi trong suốt cả năm vừa rồi', 'Tram must surely have eaten less food than Nhi all through last year', 'Đề không cho biết hai bạn ăn thế nào. Đừng đoán thêm, hãy nhớ mỗi người dậy thì một lúc khác nhau.', 'Nothing here tells how they ate. Do not guess; remember that puberty starts at different times.')],
      'Tuổi lớn vọt ở mỗi người một khác nên không so sánh hay chê chiều cao. Nếu lo lắng, con hỏi bác sĩ hoặc y tế trường học.',
      'The growth spurt comes at different ages, so do not compare or tease about height. If you are worried, ask a doctor or the school nurse.'),
    q('b7-hc-puberty', 2, 'real-world', 'b7-height-chart',
      'Bạn con hơi lo về chiều cao và thấy quảng cáo: “Viên uống X, cao thêm 10 cm sau 3 tháng!” Lời khuyên nào tốt nhất?',
      'A friend feels a bit worried about height and sees an ad: “Pill X, 10 cm taller in 3 months!” Which advice is best?',
      [o('Mua về uống thử, vì quảng cáo đã ghi rõ số cm tăng thêm', 'Buy it and try, since the ad states the exact number of cm', 'Ghi rõ số chưa phải là bằng chứng. Không món nào hứa chắc được số cm, con nghĩ xem nên hỏi ai.', 'A clear number is not proof. Nothing can promise you cm; think about whom to ask.'),
       o('Mỗi ngày đo một lần và so với các bạn trong lớp', 'Measure every day and compare with classmates', 'So với bạn chỉ thêm lo vì nhịp lớn mỗi người một khác. Nghĩ tới những thói quen giúp cơ thể khoẻ.', 'Comparing only adds worry, since everyone has their own timing. Think of habits that keep the body healthy.'),
       o('Ngủ đủ, ăn cân đối, vận động đều, lo thì hỏi bác sĩ', 'Sleep, balanced meals, exercise; if worried, ask a doctor', 'Đúng! Đó là những việc tốt cho cơ thể đang lớn, và bác sĩ là người nên hỏi.', 'Right! These are good for a growing body, and a doctor is the person to ask.', true),
       o('Thức khuya tập nhảy thật nhiều cho chân mau dài ra', 'Stay up late jumping a lot to make the legs longer', 'Vận động là tốt, nhưng thức khuya làm thiếu ngủ. Tìm cách nào giữ được cả hai điều.', 'Exercise is good, but staying up late costs sleep. Find an option that keeps both.')],
      'Ngủ đủ, ăn cân đối, vận động đều đều tốt cho sức khoẻ nhưng không hứa số cm. Lo lắng thì hỏi bố mẹ, bác sĩ hoặc y tế trường.',
      'Enough sleep, balanced meals and regular exercise are good for health but promise no exact cm. If worried, ask parents, a doctor or the school nurse.')
  ];

  /* ============ Bộ 2 · Nước trong cây và cành giâm ============ */
  var s2 = [
    q('b7-lw-transpire', 1, 'explain', 'b7-leaf-water',
      'Trưa nắng, cây ngoài vườn thoát rất nhiều hơi nước qua lá. Việc đó có ích gì cho cây?',
      'At sunny midday, garden plants lose a lot of water vapour through their leaves. How does this help the plant?',
      [o('Giúp lá hút thêm nước từ không khí vào trong cây', 'It lets leaves draw extra water in from the air', 'Hơi nước đang đi từ lá ra ngoài, không đi vào. Nghĩ xem nước ở đâu được kéo lên thay.', 'The vapour is leaving the leaf, not entering. Think where the replacement water is pulled from.'),
       o('Kéo nước từ rễ lên và làm cho lá mát hơn', 'It pulls water up from the roots and cools leaves', 'Đúng! Nước thoát ở lá tạo lực kéo nước trong mạch gỗ và làm mát lá.', 'Right! Water leaving the leaves pulls water up the xylem and cools the leaf.', true),
       o('Làm cho rễ ngừng hút nước để cây đỡ bị úng', 'It stops the roots taking in water to avoid flooding', 'Thoát hơi nước không khoá rễ lại. Xem lại chiều đi của nước trong mạch gỗ.', 'Transpiration does not shut the roots off. Recall which way water moves in the xylem.'),
       o('Đưa đường làm ra ở lá xuống nuôi các rễ cây', 'It carries sugar made in the leaves down to the roots', 'Đường không bay theo hơi nước. Ở đây chỉ nói về nước, con nghĩ tới đường đi từ rễ lên lá.', 'Sugar does not leave with the vapour. This is about water; think of the route from root to leaf.')],
      'Thoát hơi nước qua khí khổng tạo lực hút nước từ rễ lên lá và giúp lá đỡ nóng.',
      'Transpiration through stomata pulls water from roots to leaves and keeps the leaves from overheating.'),
    q('b7-lw-transpire', 2, 'explain', 'b7-leaf-water',
      'Hai cành cùng cây, dài bằng nhau, cùng nắng gió, bọc túi trong 2 giờ. Cành B đã ngắt hết lá. Lượng nước đọng (giả sử) ghi trên hình. Kết luận nào hợp lí nhất?',
      'Two branches of the same plant and length, in the same sun and wind, are bagged for 2 hours. Branch B has had all its leaves removed. The water collected (assumed) is shown. Which conclusion fits best?',
      [o('Nước thoát ra chủ yếu qua lá, qua cành thì rất ít', 'Water leaves mainly through leaves, very little through the branch', 'Đúng! Hai cành chỉ khác nhau ở lá, nên phần chênh lớn là do lá.', 'Right! The branches differ only in leaves, so the big gap comes from the leaves.', true),
       o('Cành B đọng ít nước vì nằm trong chỗ râm mát hơn hẳn', 'Branch B has less water because it hangs in a much shadier place', 'Đề cho hai cành cùng nắng gió. Tìm điểm duy nhất khác nhau giữa hai cành.', 'Both branches get the same sun and wind. Find the one thing that differs.'),
       o('Nước trong túi A là nước mưa đọng lại từ hôm trước', 'The water in bag A is rain left over from the day before', 'Nếu là nước mưa thì túi B cũng phải có gần bằng thế. So hai túi rồi nghĩ lại.', 'If it were rain, bag B would hold about as much. Compare the two bags again.'),
       o('Lá và cành thoát nước như nhau, túi B bị thủng lỗ', 'Leaves and branch lose the same; bag B must have a hole', 'Không có dữ kiện nào nói túi bị thủng. Dựa vào điều đề cho, không đoán thêm.', 'Nothing says the bag has a hole. Use what is given; do not add guesses.')],
      'Cành có lá đọng 6 mL, cành không lá chỉ 0,3 mL. Lá có nhiều khí khổng, nơi hơi nước thoát ra.',
      'The leafy branch gives 6 mL, the bare one only 0.3 mL. Leaves have many stomata, where vapour escapes.', figTwoBags()),
    q('b7-lw-ratio', 1, 'compute', 'b7-leaf-water',
      'Ngoài nắng, cành 14 lá thoát 4,2 mL nước trong 1 giờ (giả sử). Một cành cùng cây, cùng điều kiện, có 35 lá. Ước tính cành này thoát bao nhiêu mL trong 1 giờ?',
      'In the sun, a branch with 14 leaves loses 4.2 mL in 1 hour (assumed). Another branch of the same plant, in the same conditions, has 35 leaves. About how many mL does it lose in 1 hour?',
      [o('25,2 mL', '25.2 mL', 'Số này cộng thêm 21 mL cho 21 lá hơn. Mỗi lá thoát chưa tới 1 mL, con tính lượng của một lá trước.', 'This adds 21 mL for the 21 extra leaves. One leaf loses less than 1 mL; work out one leaf first.'),
       o('1,68 mL', '1.68 mL', 'Nhiều lá hơn mà lại ít nước hơn thì tỉ lệ đang bị lập ngược. Đặt lại số mL và số lá cho tương ứng.', 'More leaves but less water means the ratio is upside down. Match mL with leaves again.'),
       o('10,5 mL', '10.5 mL', 'Đúng! Mỗi lá khoảng 0,3 mL, 35 lá thì khoảng 10,5 mL.', 'Right! About 0.3 mL per leaf, so about 10.5 mL for 35 leaves.', true),
       o('8,4 mL', '8.4 mL', 'Số này chỉ nhân đôi. 35 lá nhiều hơn gấp đôi 14 lá, con lập tỉ lệ thức cho chính xác.', 'This only doubles. 35 leaves is more than twice 14; set up the proportion exactly.')],
      '4,2/14 = x/35, nên x = 4,2 × 35 : 14 = 10,5 mL. Cách tính này chỉ gần đúng khi cùng điều kiện.',
      '4.2/14 = x/35, so x = 4.2 × 35 ÷ 14 = 10.5 mL. This is only an estimate and needs the same conditions.'),
    q('b7-lw-ratio', 2, 'find-error', 'b7-leaf-water',
      'Hai cành cùng cây, cùng nắng gió (giả sử). Cành X: 10 lá, 3 mL sau 1 giờ. Cành Y: 20 lá, 8 mL. Hoa nói: “Mỗi giờ, một lá của cành Y thoát nhiều nước hơn.” Muốn kiểm tra, cần biết thêm gì?',
      'Two branches of one plant, same sun and wind (assumed). Branch X: 10 leaves, 3 mL after 1 hour. Branch Y: 20 leaves, 8 mL. Hoa says: “Per hour, one leaf on Y loses more water.” What else must you know to check?',
      [o('Số rễ của cây mang cành Y', 'How many roots the plant has', 'Hai cành mọc trên cùng một cây nên chung bộ rễ. Xem số đo nào của cành X mà cành Y chưa có.', 'Both branches share the same roots. See which measurement X has but Y lacks.'),
       o('Chiều cao của cây hôm đó', 'How tall the plant is that day', 'Chiều cao cây chung cho cả hai cành. So hai bản ghi, xem bản ghi nào còn thiếu số.', 'The plant height is shared by both. Compare the two records and see which lacks a number.'),
       o('Khối lượng của túi bọc Y', 'The mass of the bag on Y', 'Đề đã cho lượng nước theo mL, không cần cân túi. Đọc lại hai chữ “mỗi giờ” trong lời Hoa.', 'The water is given in mL, so the bag need not be weighed. Reread “per hour” in what Hoa says.'),
       o('Thời gian bọc túi cành Y', 'How long Y was in the bag', 'Đúng! Chưa biết bao nhiêu giờ thì chưa tính được mỗi lá thoát bao nhiêu mỗi giờ.', 'Right! Without the hours you cannot find the loss per leaf per hour.', true)],
      'Cành X: 3 : 10 = 0,3 mL mỗi lá mỗi giờ. Cành Y nếu bọc 1 giờ là 0,4; nếu bọc 2 giờ chỉ là 0,2. Phải biết thời gian.',
      'Branch X: 3 ÷ 10 = 0.3 mL per leaf per hour. For Y it is 0.4 if bagged for 1 hour, but only 0.2 if for 2 hours. The time is needed.'),

    q('b7-wb-split', 1, 'compute', 'b7-water-budget',
      'Sau 8 giờ, chậu P (có cây, đất hở) và chậu Q (chỉ đất, để hở) giảm khối lượng như hình (giả sử). Coi đất hai chậu bay hơi như nhau. Trung bình mỗi giờ lá thoát bao nhiêu gam nước?',
      'After 8 hours, pot P (plant, open soil) and pot Q (open soil only) lost the masses shown (assumed). Take soil evaporation as equal in both. On average, how many grams per hour did the leaves lose?',
      [o('9 g mỗi giờ', '9 g per hour', 'Đúng! Bớt phần của đất rồi mới chia cho 8 giờ.', 'Right! Take away the soil part, then divide by 8 hours.', true),
       o('12 g mỗi giờ', '12 g per hour', 'Số này gồm cả nước bay hơi từ đất chậu P. Dùng chậu Q để tách phần của đất ra.', 'This still includes water from the soil of P. Use pot Q to take out the soil part.'),
       o('15 g mỗi giờ', '15 g per hour', 'Số này cộng hai chậu lại. Chậu Q cho biết phần của đất, vậy phải cộng vào hay bớt ra?', 'This adds the two pots. Pot Q shows the soil part, so should it be added or taken away?'),
       o('3 g mỗi giờ', '3 g per hour', 'Số này là phần bay hơi từ đất. Đề hỏi phần thoát qua lá, con dùng cả hai cột.', 'This is the soil part. The question is about the leaves; use both bars.')],
      'Phần qua lá: 96 − 24 = 72 g. Mỗi giờ: 72 : 8 = 9 g. Đây là ước tính, vì đất dưới tán lá có thể bay hơi khác chậu Q.',
      'Leaf part: 96 − 24 = 72 g. Per hour: 72 ÷ 8 = 9 g. This is an estimate, since soil under leaves may evaporate differently from Q.', figPots()),
    q('b7-wb-split', 2, 'find-error', 'b7-water-budget',
      'Vy cân chậu M (có cây, đất hở) để ngoài sân nắng và chậu N (chỉ đất, để hở) để trong phòng râm, cùng 5 giờ. Vy lấy độ giảm của M trừ độ giảm của N để ra phần nước qua lá. Sai ở đâu?',
      'Vy weighs pot M (plant, open soil) in the sunny yard and pot N (open soil only) in a shady room, both for 5 hours. Vy subtracts the loss of N from the loss of M to get the leaf part. What is wrong?',
      [o('Phải cộng hai độ giảm thì mới ra phần nước qua lá', 'The two losses must be added to get the leaf part', 'Chậu M gồm phần của lá và của đất, nên trừ là đúng hướng. Xem lại chỗ đặt hai chậu.', 'Pot M has a leaf part and a soil part, so subtracting is the right idea. Check where the pots stood.'),
       o('Chậu N cũng phải trồng một cây giống hệt chậu M', 'Pot N should also hold a plant just like pot M', 'Chậu đối chứng cần không có cây để đo riêng phần của đất. Tìm điều kiện khác đang lệch.', 'The control must have no plant so it shows the soil part alone. Find another condition that differs.'),
       o('Hai chậu phải đặt cạnh nhau, cùng nắng cùng gió', 'Both pots must stand together in the same sun and wind', 'Đúng! Đất trong phòng râm bay hơi chậm hơn đất ngoài nắng, nên trừ như vậy bị lệch.', 'Right! Soil in the shade dries more slowly than soil in the sun, so the subtraction is off.', true),
       o('Hai chậu phải cân vào hai ngày khác hẳn nhau mới đúng', 'The two pots must be weighed on two entirely different days', 'Khác ngày thì nắng gió càng khác. Nghĩ xem cần giữ giống nhau những gì.', 'On different days the weather differs even more. Think about what must be kept the same.')],
      'Chậu đối chứng chỉ khác đúng một điều là không có cây. Nắng, gió, thời gian, cỡ chậu phải giống nhau.',
      'The control pot should differ in just one thing: no plant. Sun, wind, time and pot size must match.'),
    q('b7-wb-uptake', 1, 'compute', 'b7-water-budget',
      'Trong 2 giờ ban đêm, rễ hút và lá thoát nước như trên hình (giả sử). Lượng nước trong cây thay đổi thế nào?',
      'Over 2 hours at night, the roots take in and the leaves lose the water shown (assumed). How does the water inside the plant change?',
      [o('Tăng 14 g', 'It rises by 14 g', 'Số này mới tính nước vào. Trong 2 giờ đó vẫn có nước đi ra, con xem mũi tên ở lá.', 'This counts only water coming in. Some also went out in those 2 hours; see the arrow at the leaves.'),
       o('Giảm 5 g', 'It falls by 5 g', 'Số này mới tính nước ra. So nó với lượng rễ hút vào.', 'This counts only water going out. Compare it with what the roots took in.'),
       o('Tăng 19 g', 'It rises by 19 g', 'Số này cộng cả nước ra lẫn nước vào. Nước ra làm cây có thêm hay bớt nước?', 'This adds water out to water in. Does water leaving give the plant more or less?'),
       o('Tăng 9 g', 'It rises by 9 g', 'Đúng! Rễ hút nhiều hơn lá thoát, phần dư ở lại trong cây.', 'Right! The roots take in more than the leaves lose, and the rest stays inside.', true)],
      'Nước vào trừ nước ra: 14 − 5 = 9 g. Nước rễ hút và nước lá thoát không nhất thiết bằng nhau.',
      'Water in minus water out: 14 − 5 = 9 g. Root uptake and leaf loss need not be equal.', figInOut()),
    q('b7-wb-uptake', 2, 'explain', 'b7-water-budget',
      'Chậu ớt bọc kín đất giảm 40 g trong một buổi chiều gió mạnh (giả sử, không rơi vãi, không tưới thêm). Kết luận nào chắc nhất?',
      'A chilli pot with sealed soil loses 40 g on one very windy afternoon (assumed; nothing spilled, no water added). Which conclusion is safest?',
      [o('Rễ ớt đã hút đúng 40 g nước trong buổi chiều đó', 'The roots took in exactly 40 g of water that afternoon', 'Cân cho biết nước rời khỏi chậu, không cho biết rễ hút bao nhiêu. Tìm câu chỉ nói về nước đã rời chậu.', 'The scale shows water leaving the pot, not what the roots took in. Look for a claim about water that left.'),
       o('Khoảng 40 g nước đã rời chậu trong buổi chiều đó', 'About 40 g of water left the pot that afternoon', 'Đúng! Đó là điều duy nhất cân đo được.', 'Right! That is the one thing the scale measured.', true),
       o('Chiều nào cây ớt này cũng mất đúng 40 g nước', 'This chilli plant loses exactly 40 g every afternoon', 'Hôm ít gió hay râm mát thì lượng nước mất sẽ khác. Kết quả chỉ nói về lúc đo.', 'On a calm or cloudy day the loss will differ. The result is only about the time measured.'),
       o('Cây nào trồng trong chậu cỡ này cũng mất 40 g', 'Any plant in a pot this size would also lose 40 g', 'Loài cây và diện tích lá khác nhau thì thoát nước khác nhau. Đừng suy rộng ra cây chưa đo.', 'Different species and leaf areas lose different amounts. Do not extend it to plants not measured.')],
      'Cân cả chậu chỉ đo nước rời khỏi chậu trong đúng lúc đo. Nắng, gió, độ ẩm, diện tích lá, loài cây đổi thì số đo đổi.',
      'Weighing the pot measures only the water that left at that time. Change the sun, wind, humidity, leaf area or species and the number changes.'),

    q('b7-cr-cutting', 1, 'explain', 'b7-cutting-roots',
      'Mẹ cắt 6 cành từ cây dâm bụt hoa đỏ đem giâm. Khi lớn, các cây con sẽ ra hoa màu gì?',
      'Mum takes 6 cuttings from a red-flowered hibiscus. When they grow up, what colour will the flowers be?',
      [o('Mỗi cây một màu, vì cành nào cũng được thụ tinh', 'Each a different colour, as every cutting is fertilised', 'Giâm cành không có thụ tinh. Nghĩ xem cây con mọc lên từ bộ phận nào.', 'Cuttings involve no fertilisation. Think which part the new plant grows from.'),
       o('Không có hoa, vì cây giâm từ cành không ra hoa được', 'No flowers at all, as plants from cuttings cannot bloom', 'Cây giâm vẫn lớn và ra hoa được. Xem cây con nhận đặc điểm từ đâu.', 'A plant from a cutting still grows and can bloom. Think where its traits come from.'),
       o('Hoa đỏ, vì cây con giữ đặc điểm của cây mẹ', 'Red, as the new plants keep the parent’s traits', 'Đúng! Giâm cành là sinh sản vô tính nên cây con giống cây mẹ.', 'Right! Cuttings are asexual reproduction, so the new plants match the parent.', true),
       o('Hoa trắng, vì cây con phải mọc lại từ đầu', 'White, as the new plants must start all over again', 'Cây con mọc tiếp từ một đoạn thân của cây mẹ. Nghĩ xem đoạn thân đó mang đặc điểm của ai.', 'It grows on from a piece of the parent stem. Think whose traits that piece carries.')],
      'Giâm cành là sinh sản sinh dưỡng, một kiểu sinh sản vô tính. Cây con mang đặc điểm của cây mẹ.',
      'Growing from cuttings is vegetative reproduction, a kind of asexual reproduction. New plants carry the parent’s traits.'),
    q('b7-cr-cutting', 2, 'real-world', 'b7-cutting-roots',
      'Cành bạc hà mới giâm hôm qua, còn 9 lá to. Hôm nay lá rũ xuống dù đất vẫn ẩm. Nên làm gì để cành dễ ra rễ hơn?',
      'A mint cutting was planted yesterday with 9 big leaves. Today they droop although the soil is moist. What should you do to help it root?',
      [o('Tỉa bớt lá, chỉ giữ lại vài lá', 'Trim it, keeping just a few leaves', 'Đúng! Cành chưa có rễ nên phải bớt lá để đỡ mất nước, mà vẫn còn lá để quang hợp.', 'Right! With no roots yet it needs fewer leaves to save water, but still some to photosynthesise.', true),
       o('Vặt sạch lá để cành khỏi mất nước', 'Strip all leaves to stop water loss', 'Hết lá thì đỡ mất nước nhưng cành không còn chỗ quang hợp để nuôi rễ. Tìm mức vừa phải.', 'With no leaves it saves water but cannot photosynthesise to feed new roots. Look for a middle way.'),
       o('Đem ra nắng gắt cho lá quang hợp', 'Put it in strong sun for the leaves', 'Nắng gắt làm lá thoát nước nhanh hơn nữa, mà cành chưa có rễ. Nghĩ cách giảm mất nước.', 'Strong sun makes the leaves lose water even faster, and there are no roots yet. Think how to cut the loss.'),
       o('Đổ nước cho ngập kín cả khay giâm', 'Flood the whole tray with water', 'Đất cần ẩm và thoáng, không cần ngập. Chỗ mất nước nhiều đang là lá.', 'The soil should be moist and airy, not flooded. The leaves are where the water is going.')],
      'Cành giâm chưa có rễ để hút nước. Giữ ít lá vừa đủ giúp cành vừa quang hợp vừa không mất nước quá nhanh.',
      'A cutting has no roots to take up water. Keeping just enough leaves lets it photosynthesise without drying out.'),
    q('b7-cr-percent', 1, 'compute', 'b7-cutting-roots',
      'Ba cách giâm cành cho kết quả như hình (giả sử), mỗi thanh dài theo số cành đã giâm. Cách nào có tỉ lệ ra rễ cao nhất?',
      'Three ways of planting cuttings gave the results shown (assumed); each bar is as long as the number planted. Which way has the highest rooting rate?',
      [o('Cách A, vì chỉ có 4 cành chưa ra rễ', 'Way A, as only 4 cuttings failed to root', 'A chưa ra rễ ít nhất vì chỉ giâm 20 cành. Đổi cả ba kết quả ra phần trăm rồi so.', 'A has the fewest failures because only 20 were planted. Turn all three into percentages.'),
       o('Cách B, vì 45/50 là tỉ lệ lớn nhất', 'Way B, as 45/50 is the largest rate', 'Đúng! 45/50 = 90%, cao hơn hai cách kia.', 'Right! 45/50 = 90%, higher than the other two.', true),
       o('Cách C, vì có tới 46 cành ra rễ', 'Way C, as 46 cuttings have rooted', 'C giâm nhiều cành nhất nên số cành ra rễ cũng nhiều. Phải chia cho tổng số cành đã giâm.', 'C planted the most, so more rooted. Divide by the total number planted.'),
       o('Bằng nhau, vì đều hơn một nửa', 'They tie, as all are over half', 'Cùng hơn một nửa chưa có nghĩa là bằng nhau. Tính từng tỉ lệ phần trăm.', 'All being over half does not make them equal. Work out each percentage.')],
      'A: 16/20 = 80%. B: 45/50 = 90%. C: 46/60 ≈ 77%. Tổng số cành khác nhau thì phải so tỉ lệ phần trăm.',
      'A: 16/20 = 80%. B: 45/50 = 90%. C: 46/60 ≈ 77%. When totals differ, compare percentages.', figRooted()),
    q('b7-cr-percent', 2, 'find-error', 'b7-cutting-roots',
      'Tú nhúng 3 cành hồng vào nước gừng rồi giâm, cả 3 đều ra rễ. Tú viết: “3/3 = 100%, nước gừng giúp cành ra rễ.” Cần làm thêm gì để kiểm tra kết luận này?',
      'Tu dips 3 rose cuttings in ginger water, plants them, and all 3 root. Tu writes: “3/3 = 100%, ginger water helps rooting.” What more is needed to test this claim?',
      [o('Đổi 3/3 ra số thập phân để cho kết quả chính xác hơn', 'Turn 3/3 into a decimal to make the result more exact', 'Viết kiểu nào thì vẫn chỉ có 3 cành. Nghĩ xem 3 cành đã đủ nhiều chưa.', 'However it is written, there are still only 3 cuttings. Is 3 enough?'),
       o('Vẽ biểu đồ quạt tròn tô kín để thấy rõ mức 100%', 'Draw a fully shaded pie chart to make 100% stand out', 'Biểu đồ chỉ trình bày số đã có, không thêm bằng chứng. Nghĩ xem cần so với nhóm nào.', 'A chart only displays the data; it adds no evidence. Think what group to compare with.'),
       o('Không cần làm thêm, vì 100% đã là mức cao nhất rồi', 'Nothing more, because 100% is already the highest rate', 'Với 3 cành, tỉ lệ cao có thể do may mắn. Nếu không nhúng nước gừng thì sao?', 'With 3 cuttings a high rate can be luck. What would happen without ginger water?'),
       o('Giâm nhiều cành hơn, thêm một nhóm không nhúng', 'Plant many more, plus a group with no ginger water', 'Đúng! Mẫu lớn hơn và có nhóm đối chứng thì kết luận mới đáng tin.', 'Right! A larger sample and a control group make the conclusion trustworthy.', true)],
      'Mẫu 3 cành quá nhỏ. Cũng chưa biết cành không nhúng nước gừng có ra rễ như vậy không, nên cần nhóm đối chứng.',
      'Three cuttings is too small a sample. We also do not know whether undipped cuttings would root just as well, so a control group is needed.')
  ];

  /* ============ Bộ 3 · Ánh sáng, ra hoa và vòng gỗ ============ */
  var s3 = [
    q('b7-lb-angle', 1, 'compute', 'b7-light-bend',
      'Chậu cây đặt trên nền nằm ngang, thân nghiêng 31° so với phương thẳng đứng (giả sử). Góc có dấu “?” trên hình bằng bao nhiêu độ?',
      'A pot stands on level ground and the stem leans 31° from vertical (assumed). What is the angle marked “?” in the picture?',
      [o('31°', '31°', 'Đây là góc với phương thẳng đứng, đã ghi sẵn trên hình. Dấu “?” nằm giữa thân cây và mặt đất.', 'This is the angle from vertical, already marked. The “?” is between the stem and the ground.'),
       o('121°', '121°', 'Đây là góc tù ở phía bên kia thân cây. Dấu “?” nằm ở phía cửa sổ.', 'This is the obtuse angle on the other side of the stem. The “?” is on the window side.'),
       o('59°', '59°', 'Đúng! Hai góc này ghép thành góc vuông: 90° − 31°.', 'Right! The two angles make a right angle: 90° − 31°.', true),
       o('149°', '149°', 'Số này lấy từ góc bẹt. Phương thẳng đứng và mặt đất tạo thành góc gì?', 'This was taken from a straight angle. What angle do the vertical and the ground make?')],
      'Nền nằm ngang nên góc nghiêng và góc với mặt đất phía cửa sổ có tổng 90°: 90° − 31° = 59°.',
      'The ground is level, so the lean and the ground angle on the window side add up to 90°: 90° − 31° = 59°.', figTilt()),
    q('b7-lb-angle', 2, 'find-error', 'b7-light-bend',
      'Cây mọc trên sườn dốc. Hùng đo góc giữa thân cây và mặt dốc được 70°, rồi viết: “Cây nghiêng 90° − 70° = 20° so với phương thẳng đứng.” Vì sao chưa chắc đúng?',
      'A plant grows on a slope. Hung measures 70° between the stem and the slope and writes: “It leans 90° − 70° = 20° from vertical.” Why may this be wrong?',
      [o('Phải lấy 180° trừ 70° mới ra góc nghiêng của thân', 'The lean should be found by taking 70° from 180°', 'Phép trừ từ 180° cho góc ở phía bên kia thân, không cho góc nghiêng. Xem lại mặt đất ở đây có gì khác.', 'Taking from 180° gives the angle on the other side, not the lean. Check what is special about this ground.'),
       o('Mặt dốc không nằm ngang nên tổng chưa chắc là 90°', 'The slope is not level, so the sum may not be 90°', 'Đúng! Phương thẳng đứng chỉ vuông góc với mặt đất nằm ngang.', 'Right! The vertical is at right angles only to level ground.', true),
       o('Góc nghiêng luôn bằng góc với mặt đất, tức là 70°', 'The lean always equals the ground angle, that is 70°', 'Hai góc này không luôn bằng nhau, kể cả trên đất phẳng. Nghĩ xem quy tắc 90° cần điều kiện gì.', 'These two are not always equal, even on flat ground. Think what condition the 90° rule needs.'),
       o('Góc với mặt đất phải đo ban đêm khi cây đứng yên', 'The ground angle must be measured at night when still', 'Thân cây cong rất chậm, đo ngày hay đêm không khác mấy. Xem lại chỗ cây mọc.', 'Stems bend very slowly, so day or night hardly matters. Look at where the plant grows.')],
      'Quy tắc tổng 90° chỉ dùng khi nền nằm ngang. Trên dốc, phải đo thẳng góc giữa thân cây và dây dọi thẳng đứng.',
      'The 90° rule works only on level ground. On a slope, measure the angle between the stem and a plumb line directly.'),
    q('b7-lb-tropism', 1, 'what-if', 'b7-light-bend',
      'Chậu đậu để cạnh cửa sổ, ngọn nghiêng ra phía cửa sổ. Con xoay chậu nửa vòng, ngọn quay vào trong phòng, rồi để yên nhiều ngày. Ngọn cây sẽ thế nào?',
      'A bean pot stands by a window and the shoot leans toward it. You turn the pot half way round, so the shoot points into the room, and leave it for many days. What happens?',
      [o('Cong dần trở lại về phía cửa sổ', 'It slowly bends back to the window', 'Đúng! Ngọn cây hướng về nguồn sáng, và cong dần qua nhiều ngày.', 'Right! The shoot grows toward the light, bending little by little over days.', true),
       o('Vẫn nghiêng vào trong phòng mãi', 'It keeps leaning into the room', 'Nguồn sáng giờ ở phía ngược lại so với ngọn. Nghĩ xem phía tối của thân sẽ dài nhanh hay chậm.', 'The light is now on the opposite side. Think whether the dark side of the stem grows faster or slower.'),
       o('Quay lại cửa sổ sau vài phút', 'It turns back in a few minutes', 'Hướng quay thì hợp lí, nhưng cây cong được là nhờ lớn lên. Nghĩ xem lớn lên mất bao lâu.', 'The direction makes sense, but the bend comes from growth. Think how long growth takes.'),
       o('Cúi xuống đất để tránh ánh nắng', 'It bends down to avoid the light', 'Ngọn cây hướng về phía sáng, không tránh sáng. Tìm xem nguồn sáng ở đâu.', 'Shoots grow toward light, not away from it. Find where the light is.')],
      'Tế bào ở phía tối của thân dài nhanh hơn, nên ngọn cong dần về phía sáng.',
      'Cells on the dark side of the stem lengthen faster, so the shoot slowly bends toward the light.'),
    q('b7-lb-tropism', 2, 'compute', 'b7-light-bend',
      'Biểu đồ góc nghiêng của một cây luôn nghiêng về cùng một phía (giả sử). Tính trung bình mỗi ngày, giai đoạn nào cây nghiêng thêm nhanh hơn?',
      'The graph shows the lean of a plant that always leans the same way (assumed). On average per day, in which stage did the lean grow faster?',
      [o('Từ ngày 0 đến ngày 3, vì tăng tới 15°', 'Day 0 to day 3, as it gained a full 15°', 'Tăng nhiều hơn nhưng cũng lâu hơn. Chia mức tăng cho số ngày của từng giai đoạn.', 'The gain is larger, but so is the time. Divide each gain by its number of days.'),
       o('Hai giai đoạn như nhau, vì cùng một cây', 'Both the same, as it is the same plant', 'Cùng một cây vẫn có lúc nhanh lúc chậm. Tính mức tăng mỗi ngày ở từng giai đoạn.', 'One plant can still speed up or slow down. Work out the daily gain in each stage.'),
       o('Không so được, vì số ngày khác nhau', 'Cannot compare, as the days differ', 'Số ngày khác nhau vẫn so được, nếu tính theo mỗi ngày.', 'Different numbers of days can be compared if you work out the gain per day.'),
       o('Từ ngày 3 đến ngày 5, vì mỗi ngày tăng 6°', 'Day 3 to day 5, as it gained 6° per day', 'Đúng! 12° trong 2 ngày là 6° mỗi ngày, hơn 5° mỗi ngày lúc đầu.', 'Right! 12° in 2 days is 6° per day, more than 5° per day at first.', true)],
      'Ngày 0 → 3: 15 : 3 = 5° mỗi ngày. Ngày 3 → 5: (27 − 15) : 2 = 6° mỗi ngày.',
      'Day 0 → 3: 15 ÷ 3 = 5° per day. Day 3 → 5: (27 − 15) ÷ 2 = 6° per day.', figTiltDays()),

    q('b7-dl-photoperiod', 1, 'explain', 'b7-dragonfruit-lights',
      'Đêm dài từ 18:00 đến 06:00. Ba lịch chong đèn trên hình (giả sử) đều bật 4 giờ. Lịch nào làm cho đoạn tối liền dài nhất trở nên ngắn nhất?',
      'The night runs from 18:00 to 06:00. The three plans shown (assumed) all light for 4 hours. Which one makes the longest unbroken dark stretch as short as possible?',
      [o('Lịch 1, vì bật đèn ngay khi trời tối', 'Plan 1, as it lights right at nightfall', 'Tắt đèn rồi thì trời còn tối bao lâu nữa mới sáng? Đo đoạn tối của lịch này.', 'After the lamps go off, how long is it dark until dawn? Measure the dark stretch of this plan.'),
       o('Lịch 2, vì đèn cắt đêm ở chính giữa', 'Plan 2, as it cuts the night in the middle', 'Đúng! Đêm bị cắt thành hai đoạn tối, mỗi đoạn 4 giờ.', 'Right! The night is cut into two dark stretches of 4 hours each.', true),
       o('Lịch 3, vì đèn sáng tới lúc bình minh', 'Plan 3, as the lamps stay on until dawn', 'Trước khi bật đèn, trời đã tối liền bao lâu rồi? Đo đoạn đó.', 'How long has it been dark before the lamps come on? Measure that stretch.'),
       o('Như nhau, vì lịch nào cũng bật 4 giờ', 'All the same, as each lights for 4 hours', 'Tổng giờ đèn như nhau, nhưng chỗ đặt đèn khác nhau. So các đoạn tối trên hình.', 'The hours of light match, but their place differs. Compare the dark stretches in the picture.')],
      'Lịch 1 và lịch 3 còn 8 giờ tối liền. Lịch 2 chỉ còn 4 giờ. Bật đèn giữa đêm chia nhỏ khoảng tối tốt nhất.',
      'Plans 1 and 3 leave 8 unbroken dark hours. Plan 2 leaves just 4. Lighting mid-night breaks up the darkness best.', figPlans()),
    q('b7-dl-photoperiod', 2, 'find-error', 'b7-dragonfruit-lights',
      'Mùa đêm dài, bác Ba chong đèn thanh long đúng 3 đêm rồi thôi, vườn không ra nụ. Bác nói: “Thanh long không phản ứng với ánh sáng.” Bác nhầm ở đâu?',
      'In the season of long nights, farmer Ba lights the dragon fruit for just 3 nights, stops, and sees no buds. Ba says: “Dragon fruit does not respond to light.” What is the mistake?',
      [o('Đèn phải làm ấm đất dưới gốc thì cây mới ra nụ', 'The lamps must warm the soil before buds can form', 'Đèn gửi tín hiệu sáng tới cành, không dùng để sưởi đất. Xem lại số đêm đã chong.', 'The lamps send a light signal to the stems; they are not heaters. Check the number of nights.'),
       o('Cây cần ánh đèn thêm vào ban ngày, không phải ban đêm', 'The plant needs extra lamplight by day rather than at night', 'Ban ngày trời đã sáng. Đèn có tác dụng khi cắt ngắn đoạn tối. Xem lại số đêm.', 'It is already bright by day. Lamps work by breaking the dark stretch. Check the number of nights.'),
       o('Thanh long ra nụ nhờ nước tưới, không nhờ ánh sáng', 'Dragon fruit buds because of watering, not of light', 'Nước giúp cây khoẻ, còn tín hiệu ra hoa là độ dài của đêm. Nghĩ xem tín hiệu cần lặp lại không.', 'Water keeps it healthy, but the flowering signal is night length. Does that signal need repeating?'),
       o('Ba đêm là quá ít, cây cần tín hiệu nhiều đêm liền', 'Three nights is too few; many in a row are needed', 'Đúng! Thường phải chong liền khoảng 12–18 đêm tuỳ mùa.', 'Right! It usually takes about 12–18 nights in a row, depending on the season.', true)],
      'Thanh long là cây ngày dài. Cây cần tín hiệu ngắt đêm lặp lại nhiều đêm liền, khoảng 12–18 đêm tuỳ mùa, mới phân hoá mầm hoa.',
      'Dragon fruit is a long-day plant. It needs the night-break signal many nights in a row, about 12–18 depending on the season, to form flower buds.'),
    q('b7-dl-schedule', 1, 'compute', 'b7-dragonfruit-lights',
      'Một vườn bắt đầu chong đèn từ tối 20/10, tính là đêm thứ 1, và chong liền 16 đêm (giả sử). Đêm thứ 16 là tối ngày nào? (Tháng 10 có 31 ngày.)',
      'A farm starts lighting on the evening of 20 October, counted as night 1, and lights for 16 nights in a row (assumed). On which evening is night 16? (October has 31 days.)',
      [o('Tối 5/11', '5 November', 'Số này cộng cả 16 vào ngày 20. Tối 20/10 đã là đêm thứ 1, con thử đếm đêm thứ 2, thứ 3.', 'This adds the full 16 to the 20th. The 20th is already night 1; try counting nights 2 and 3.'),
       o('Tối 3/11', '3 November', 'Số này bớt đi hai đêm, thừa một lần bớt. Đêm thứ 2 là tối 21/10, con đếm tiếp từ đó.', 'This takes off two nights, one too many. Night 2 is 21 October; count on from there.'),
       o('Tối 4/11', '4 November', 'Đúng! Sau đêm 1 còn 15 đêm nữa: 11 đêm tới 31/10, thêm 4 đêm.', 'Right! After night 1 there are 15 more: 11 nights to 31 October, then 4 more.', true),
       o('Tối 6/11', '6 November', 'Số này coi tháng 10 có 30 ngày và cộng cả 16. Xem lại hai chỗ đó.', 'This treats October as 30 days and adds the full 16. Check both points.')],
      'Đêm 16 cách đêm 1 đúng 15 ngày: 20 + 15 = 35, 35 − 31 = 4, tức tối 4/11.',
      'Night 16 is 15 days after night 1: 20 + 15 = 35, 35 − 31 = 4, so 4 November.'),
    q('b7-dl-schedule', 2, 'compute', 'b7-dragonfruit-lights',
      'Mỗi đêm vườn bật đèn hai đợt như hình (giả sử), liên tiếp 14 đêm. Cả đợt chong, đèn sáng tổng cộng bao nhiêu giờ?',
      'Each night a farm runs two lighting shifts as shown (assumed), for 14 nights in a row. How many hours are the lamps on in total?',
      [o('98 giờ', '98 hours', 'Đúng! Mỗi đêm 3,5 + 3,5 = 7 giờ, nhân 14 đêm.', 'Right! 3.5 + 3.5 = 7 hours a night, times 14 nights.', true),
       o('126 giờ', '126 hours', 'Số này tính cả lúc nghỉ giữa hai đợt. Tính riêng từng đợt đèn sáng.', 'This includes the break between shifts. Work out each lit shift on its own.'),
       o('49 giờ', '49 hours', 'Số này mới tính một đợt mỗi đêm. Trên hình có mấy đoạn màu vàng?', 'This counts one shift per night. How many yellow parts are in the picture?'),
       o('7 giờ', '7 hours', 'Số này mới là của một đêm. Đề hỏi cả đợt chong đèn.', 'This is for a single night. The question asks about the whole run.')],
      '19:30–23:00 là 3,5 giờ, 01:00–04:30 là 3,5 giờ, mỗi đêm 7 giờ. 7 × 14 = 98 giờ. Lắp và sửa đèn là việc của người lớn.',
      '19:30–23:00 is 3.5 h and 01:00–04:30 is 3.5 h, so 7 h a night. 7 × 14 = 98 h. Installing and fixing lamps is a job for adults.', figShifts()),

    q('b7-tr-read', 1, 'explain', 'b7-tree-rings',
      'Hình vẽ mặt cắt một cây gỗ ở nơi có mùa rõ rệt. Cây khoảng bao nhiêu tuổi?',
      'The picture shows a cut trunk from a place with clear seasons. About how old is the tree?',
      [o('Khoảng 14 tuổi', 'About 14 years', 'Số này đếm riêng dải sáng và dải sẫm. Mỗi năm có một dải sáng và một dải sẫm đi cùng nhau.', 'This counts light and dark bands separately. Each year has one light and one dark band together.'),
       o('Khoảng 7 tuổi', 'About 7 years', 'Đúng! Có 7 cặp dải sáng và dải sẫm, mỗi cặp là một năm.', 'Right! There are 7 pairs of light and dark bands, one pair per year.', true),
       o('Khoảng 8 tuổi', 'About 8 years', 'Số này đếm thêm lớp vỏ. Vỏ cây không phải là vòng gỗ, con đếm lại từ tâm tới sát vỏ.', 'This counts the bark as well. Bark is not a wood ring; count again from the centre up to it.'),
       o('Khoảng 6 tuổi', 'About 6 years', 'Số này thiếu một vòng. Đếm chậm lại từ tâm, đừng bỏ vòng sát tâm hay sát vỏ.', 'This is one ring short. Count slowly from the centre and do not skip the first or last ring.')],
      'Một vòng gỗ năm gồm một dải sáng và một dải sẫm. Đếm đủ từ tâm tới sát vỏ được 7 vòng, khoảng 7 tuổi.',
      'One annual ring is a light band plus a dark band. Counting from the centre to the bark gives 7 rings, about 7 years.', figRings()),
    q('b7-tr-read', 2, 'compute', 'b7-tree-rings',
      'Một cây thông đổ cuối năm 2024. Đếm đủ từ tâm ra sát vỏ được 20 vòng, vòng ngoài cùng ứng với năm 2024 (giả sử). Vòng thứ 5 tính từ vỏ đi vào ứng với năm nào?',
      'A pine fell at the end of 2024. Counting from centre to bark gives 20 rings, and the outermost ring is for 2024 (assumed). Which year is the 5th ring counting inward from the bark?',
      [o('Năm 2019', '2019', 'Số này lùi hẳn 5 năm. Vòng thứ 1 đã là năm 2024, vậy vòng thứ 2 là năm nào?', 'This goes back a full 5 years. Ring 1 is already 2024, so which year is ring 2?'),
       o('Năm 2009', '2009', 'Số này đếm từ tâm đi ra. Đọc lại xem đề bắt đầu đếm từ phía nào.', 'This counts outward from the centre. Reread which side the count starts from.'),
       o('Năm 2020', '2020', 'Đúng! Từ vỏ đi vào: 2024, 2023, 2022, 2021, 2020.', 'Right! From the bark inward: 2024, 2023, 2022, 2021, 2020.', true),
       o('Năm 2028', '2028', 'Cây đã đổ năm 2024 nên không có vòng nào sau năm đó. Đi vào trong là về quá khứ.', 'The tree fell in 2024, so no ring is later than that. Going inward means going back in time.')],
      'Vòng ngoài cùng trẻ nhất. Vòng thứ 5 cách vòng ngoài cùng 4 năm: 2024 − 4 = 2020.',
      'The outermost ring is the youngest. The 5th ring is 4 years before it: 2024 − 4 = 2020.'),
    q('b7-tr-climate', 1, 'compute', 'b7-tree-rings',
      'Một cây gỗ sống có chu vi thân 62,8 cm. Giả sử mỗi vòng rộng trung bình 4 mm, bỏ qua lớp vỏ, π ≈ 3,14. Ước tính cây bao nhiêu tuổi?',
      'A living tree has a girth of 62.8 cm. Assume rings average 4 mm wide, ignore the bark, π ≈ 3.14. About how old is it?',
      [o('25 tuổi', '25 years', 'Đúng! Đường kính 20 cm, bán kính 10 cm = 100 mm, chia 4 mm được 25.', 'Right! Diameter 20 cm, radius 10 cm = 100 mm, divided by 4 mm gives 25.', true),
       o('50 tuổi', '50 years', 'Số này dùng đường kính. Các vòng xếp từ tâm ra vỏ, vậy phải chia độ dài nào?', 'This uses the diameter. Rings stack from the centre to the bark, so which length should be divided?'),
       o('157 tuổi', '157 years', 'Số này chia thẳng chu vi cho 4 mm. Từ chu vi, tìm bán kính trước đã.', 'This divides the girth itself by 4 mm. Find the radius from the girth first.'),
       o('10 tuổi', '10 years', 'Số này là bán kính tính theo cm. Còn phải đổi ra mm và chia cho bề rộng một vòng.', 'This is the radius in cm. It still has to be turned into mm and divided by one ring width.')],
      '62,8 : 3,14 = 20 cm; bán kính 10 cm = 100 mm; 100 : 4 = 25. Đây chỉ là số gần đúng vì bề rộng vòng đổi theo năm.',
      '62.8 ÷ 3.14 = 20 cm; radius 10 cm = 100 mm; 100 ÷ 4 = 25. This is approximate, as ring width changes from year to year.'),
    q('b7-tr-climate', 2, 'find-error', 'b7-tree-rings',
      'Xem bề rộng vòng gỗ của một cây trên hình (giả sử). Mai nói: “Vòng năm 2021 hẹp nhất, vậy chắc chắn năm đó ít mưa.” Nhận xét nào hợp lí?',
      'Look at the ring widths of one tree (assumed). Mai says: “The 2021 ring is the narrowest, so it certainly rained little that year.” Which comment makes sense?',
      [o('Mai đúng, vì chỉ có thiếu mưa mới làm vòng gỗ hẹp', 'Mai is right, as only a lack of rain can make a ring narrow', 'Nhiệt độ, ánh sáng, sâu bệnh cũng làm cây lớn chậm. Nghĩ xem cần thêm bằng chứng gì.', 'Temperature, light and pests can also slow growth. Think what further evidence is needed.'),
       o('Mai sai, vì vòng hẹp là năm cây lớn nhanh nhất', 'Mai is wrong, as a narrow ring means the fastest growth', 'Vòng hẹp nghĩa là năm đó thân dày thêm ít. Nghĩ lại vòng rộng và vòng hẹp nói gì.', 'A narrow ring means the trunk thickened little that year. Rethink what wide and narrow rings say.'),
       o('Mai sai, vì bề rộng vòng gỗ không liên quan tới mưa', 'Mai is wrong, as ring width has nothing to do with rain', 'Lượng mưa có ảnh hưởng, ít nước thì cây lớn chậm. Vấn đề nằm ở hai chữ “chắc chắn”.', 'Rain does matter: with little water a tree grows slowly. The problem is the word “certainly”.'),
       o('Chưa chắc, cần xem thêm lượng mưa đo được năm 2021', 'Not certain yet; check the rainfall measured in 2021', 'Đúng! Ít mưa là một khả năng, còn phải có số đo để kiểm.', 'Right! Low rain is one possibility, and it needs data to back it up.', true)],
      'Vòng hẹp cho biết năm đó cây lớn chậm. Hạn hán là lí do hay gặp nhưng không phải lí do duy nhất, nên cần số đo mưa hoặc so với cây khác cùng rừng.',
      'A narrow ring shows slow growth that year. Drought is a common reason but not the only one, so check rainfall data or other trees in the same forest.', figWidths())
  ];

  /* ============ Bộ 4 · Hạt nảy mầm, trứng ấp và bể cá ============ */
  var s4 = [
    q('b7-sg-conditions', 1, 'explain', 'b7-seed-germination',
      'Bốn cốc hạt đậu cùng loại, cùng số hạt, đặt trong các điều kiện như bảng. Muốn biết hạt có cần không khí để nảy mầm không, phải so hai cốc nào?',
      'Four cups hold the same kind and number of bean seeds under the conditions in the table. To find out whether seeds need air to sprout, which two cups should be compared?',
      [o('Cốc 1 và cốc 2', 'Cup 1 and cup 2', 'Hai cốc này khác nhau ở độ ẩm của bông. Dò từng hàng để tìm cặp chỉ khác hàng không khí.', 'These two differ in how moist the cotton is. Go row by row to find the pair that differs only in air.'),
       o('Cốc 1 và cốc 3', 'Cup 1 and cup 3', 'Hai cốc này khác nhau ở nhiệt độ. Tìm cặp mà hàng nhiệt độ giống nhau.', 'These two differ in temperature. Look for a pair with the same temperature.'),
       o('Cốc 1 và cốc 4', 'Cup 1 and cup 4', 'Đúng! Hai cốc này chỉ khác đúng một điều là không khí.', 'Right! These two differ in just one thing: air.', true),
       o('Cốc 2 và cốc 4', 'Cup 2 and cup 4', 'Hai cốc này khác cả bông lẫn không khí nên không biết do cái nào. Tìm cặp chỉ khác một điều.', 'These two differ in both cotton and air, so you cannot tell which matters. Find a pair with one difference.')],
      'So công bằng thì chỉ đổi một yếu tố. Cốc 1 và cốc 4 cùng bông ẩm, cùng 28 °C, chỉ khác không khí.',
      'A fair test changes just one thing. Cups 1 and 4 both have moist cotton at 28 °C and differ only in air.', figCups()),
    q('b7-sg-conditions', 2, 'real-world', 'b7-seed-germination',
      'Bà ngâm hạt đậu vài giờ cho ngấm nước, rồi vớt ra ủ trong khăn ẩm chứ không ngâm tiếp. Vì sao bà làm vậy?',
      'Grandma soaks beans for a few hours, then takes them out and wraps them in a damp cloth instead of soaking on. Why?',
      [o('Để hạt vừa đủ ẩm vừa có không khí mà hô hấp', 'So the seeds stay moist and still get air to respire', 'Đúng! Ngâm ngập mãi thì hạt thiếu oxygen.', 'Right! Left under water, the seeds would lack oxygen.', true),
       o('Để hạt khô hẳn lại thì mới bắt đầu nảy mầm được', 'So the seeds dry out fully, which lets them start to sprout', 'Khăn ẩm giữ nước cho hạt, không làm hạt khô. Nghĩ xem trong khăn có gì mà dưới nước thiếu.', 'A damp cloth keeps the seeds moist, not dry. What does the cloth allow that water does not?'),
       o('Để hạt lạnh đi, vì hạt càng lạnh càng nhanh nảy mầm', 'So the seeds cool, as colder seeds sprout sooner', 'Lạnh làm hạt nảy mầm chậm hơn. Nghĩ tới ba điều hạt cần.', 'Cold slows sprouting. Think of the three things a seed needs.'),
       o('Để hạt quang hợp được ở trong khăn suốt cả ngày đêm', 'So the seeds can photosynthesise in the cloth day and night', 'Hạt chưa có lá xanh nên chưa quang hợp. Nghĩ xem hạt đang nảy mầm hô hấp cần khí gì.', 'Seeds have no green leaves yet, so they do not photosynthesise. Which gas does a sprouting seed need to respire?')],
      'Hạt nảy mầm cần nước vừa đủ ẩm, không khí và nhiệt độ thích hợp. Khăn ẩm cho cả nước lẫn không khí.',
      'To sprout, seeds need enough moisture, air and a suitable temperature. A damp cloth gives both water and air.'),
    q('b7-sg-chance', 1, 'compute', 'b7-seed-germination',
      'Gieo thử 50 hạt cải, có 42 hạt nảy mầm (giả sử). Dựa vào tỉ lệ này, gieo 200 hạt cùng loại trong cùng điều kiện thì ước chừng bao nhiêu hạt nảy mầm?',
      'In a trial, 42 of 50 mustard seeds sprouted (assumed). Using this rate, about how many of 200 seeds of the same kind would sprout in the same conditions?',
      [o('Khoảng 84 hạt', 'About 84 seeds', 'Số này là tỉ lệ phần trăm, chưa phải số hạt trong 200. Lấy tỉ lệ đó nhân với tổng số hạt gieo.', 'This is the percentage, not the count out of 200. Multiply the rate by the number of seeds planted.'),
       o('Khoảng 168 hạt', 'About 168 seeds', 'Đúng! 200 gấp 4 lần 50, nên khoảng 42 × 4 hạt.', 'Right! 200 is 4 times 50, so about 42 × 4 seeds.', true),
       o('Khoảng 192 hạt', 'About 192 seeds', 'Số này trừ đúng 8 hạt như lần thử. Gieo nhiều hơn thì số hạt không mọc cũng nhiều hơn.', 'This takes away the same 8 seeds as in the trial. With more seeds, more will fail too.'),
       o('Khoảng 126 hạt', 'About 126 seeds', 'Số này nhân 42 với 3. Xem lại 200 gấp mấy lần 50.', 'This multiplies 42 by 3. Check how many times 50 goes into 200.')],
      '42/50 = 84%. 200 × 84% = 168 hạt. Đây là con số ước chừng, lần gieo thật có thể lệch vài hạt.',
      '42/50 = 84%. 200 × 84% = 168 seeds. This is an estimate; the real count may be a little off.'),
    q('b7-sg-chance', 2, 'find-error', 'b7-seed-germination',
      'Nga để 8 hạt đậu còn sống trong ngăn mát tủ lạnh, sau 3 ngày chưa hạt nào nảy mầm. Nga viết: “0/8, vậy hạt nảy mầm trong ngăn mát là biến cố không thể.” Nga sai ở đâu?',
      'Nga keeps 8 live bean seeds in the fridge; after 3 days none have sprouted. Nga writes: “0/8, so sprouting in the fridge is an impossible event.” What is wrong?',
      [o('Kết quả 0/8 phải gọi là biến cố chắc chắn mới đúng', 'A result of 0/8 should be called a certain event instead', 'Biến cố chắc chắn là việc luôn xảy ra. Ở đây việc nảy mầm chưa xảy ra lần nào.', 'A certain event always happens. Here sprouting has not happened even once.'),
       o('Không tính được tỉ lệ khi chẳng có hạt nào nảy mầm', 'No rate can be worked out when not one seed has sprouted', 'Tỉ lệ vẫn tính được, đó là 0 : 8. Xem lại chữ “không thể” có nghĩa gì.', 'The rate can be found: 0 ÷ 8. Think again what “impossible” means.'),
       o('Nga không sai, vì tỉ lệ 0% nghĩa là không thể xảy ra', 'Nothing is wrong, as a 0% rate means it is impossible', 'Tỉ lệ 0% này chỉ của một lần thử ít hạt, trong ít ngày. Nếu thử nhiều hạt hơn thì sao?', 'This 0% comes from one small, short trial. What if many more seeds were tried?'),
       o('0/8 chỉ là chưa thấy xảy ra, chưa phải là không thể', '0/8 only means not seen yet, not that it is impossible', 'Đúng! Hạt còn sống vẫn có thể nảy mầm chậm khi trời lạnh.', 'Right! Live seeds may still sprout slowly in the cold.', true)],
      'Biến cố không thể là việc không bao giờ xảy ra, ví dụ hạt đã luộc chín nảy mầm. Thử 8 hạt trong 3 ngày chưa đủ để nói như vậy.',
      'An impossible event can never happen, such as a boiled seed sprouting. Trying 8 seeds for 3 days is not enough to say that.'),

    q('b7-ei-stages', 1, 'compute', 'b7-egg-incubator',
      'Trứng gà đặt vào máy ấp sáng 10/4, tính là ngày 0. Sau 18 ngày thì ngừng đảo trứng. Đó là ngày nào?',
      'Chicken eggs go into the incubator on the morning of 10 April, counted as day 0. Turning stops after 18 days. Which date is that?',
      [o('Ngày 24/4', '24 April', 'Số này là mốc 14 ngày, lúc soi trứng. Đọc lại số ngày trong đề.', 'This is the 14-day mark, for candling. Reread the number of days given.'),
       o('Ngày 27/4', '27 April', 'Số này coi ngày đặt trứng là ngày 1. Đề tính ngày đó là ngày 0.', 'This treats the setting day as day 1. The question counts it as day 0.'),
       o('Ngày 28/4', '28 April', 'Đúng! 10 + 18 = 28.', 'Right! 10 + 18 = 28.', true),
       o('Ngày 1/5', '1 May', 'Số này là mốc 21 ngày, lúc gà nở. Ngừng đảo phải sớm hơn.', 'This is the 21-day mark, when chicks hatch. Turning stops earlier.')],
      'Ngày đặt là ngày 0 nên cộng thẳng: 10 + 18 = 28, tức 28/4. Từ đó tăng độ ẩm và chờ gà nở quanh ngày 21.',
      'The setting day is day 0, so just add: 10 + 18 = 28, that is 28 April. From then on raise the humidity and wait for hatching around day 21.'),
    q('b7-ei-stages', 2, 'explain', 'b7-egg-incubator',
      'Soi ba quả trứng đặt cùng ngày, sau 14 ngày thấy như hình. Nên giữ lại quả nào để ấp tiếp?',
      'Three eggs set on the same day are candled after 14 days and look as shown. Which should stay in the incubator?',
      [o('Chỉ giữ quả 1, vì bên trong đã tối gần kín', 'Keep only egg 1, as it is almost fully dark inside', 'Đúng! Phôi lớn dần, che gần kín vỏ, chỉ còn túi khí sáng.', 'Right! The embryo has grown and nearly fills the shell; only the air cell is bright.', true),
       o('Chỉ giữ quả 2, vì quả trong sáng là quả sạch', 'Keep only egg 2, as a clear egg is a clean egg', 'Sáng trong sau 14 ngày nghĩa là không có gì lớn lên bên trong. Nghĩ xem phôi khoẻ soi thấy thế nào.', 'Clear after 14 days means nothing has grown inside. Think how a healthy embryo looks.'),
       o('Giữ quả 1 và quả 3, vì quả 3 đã có máu bên trong', 'Keep eggs 1 and 3, as egg 3 already has blood inside', 'Vòng máu tách rời là dấu hiệu phôi đã chết, không phải mạch máu đang lớn. Xem lại quả 3.', 'A separate blood ring is a sign that the embryo has died, not of growing vessels. Look at egg 3 again.'),
       o('Giữ cả ba quả, chờ tới ngày 21 rồi mới tính tiếp', 'Keep all three and wait until day 21 before deciding', 'Trứng hỏng để trong máy ấm dễ phân huỷ, lây bẩn sang trứng khoẻ. Con chọn lại từng quả.', 'A bad egg in the warm machine can rot and spoil the healthy ones. Judge each egg again.')],
      'Quả 1 có phôi đang lớn. Quả 2 không có phôi. Quả 3 có vòng máu, phôi đã chết. Nhờ người lớn soi lại rồi mới bỏ, xong rửa tay xà phòng.',
      'Egg 1 has a growing embryo. Egg 2 has none. Egg 3 has a blood ring, so its embryo has died. Ask an adult to check again before removing any, then wash hands with soap.', figEggs()),
    q('b7-ei-conditions', 1, 'explain', 'b7-egg-incubator',
      'Máy ấp X vừa nguội còn 36 °C, máy ấp Y vừa nóng lên 41 °C (giả sử). Người lớn chỉ chỉnh được từng máy một. Nên chỉnh máy nào trước?',
      'Incubator X has just cooled to 36 °C and incubator Y has just heated up to 41 °C (assumed). An adult can adjust only one at a time. Which should come first?',
      [o('Máy X, vì cứ nguội đi một chút là phôi chết ngay', 'X, because even slight cooling kills embryos at once', 'Phôi chịu được nguội nhẹ trong lúc ngắn, như khi gà mẹ rời ổ. So lại phía nóng.', 'Embryos can stand brief mild cooling, as when a hen leaves the nest. Look again at the hot side.'),
       o('Máy nào trước cũng được, vì cả hai đều đang lệch', 'Either one, because both are away from the target', 'Cả hai đều lệch, nhưng lệch bao nhiêu và về phía nào thì khác nhau. Đo khoảng lệch trên hình.', 'Both are off, but by how much and which way differ. Measure the gaps in the picture.'),
       o('Chưa cần chỉnh, vì phôi có vỏ trứng che chở rồi', 'Neither yet, because the shell protects the embryo', 'Vỏ trứng không cản được nóng lạnh kéo dài. So hai nhiệt độ với mức cần giữ trên hình.', 'A shell does not keep out lasting heat or cold. Compare both readings with the target in the picture.'),
       o('Máy Y, vì quá nóng hại phôi nhanh hơn nguội nhẹ', 'Y, because overheating harms faster than mild cooling', 'Đúng! Máy Y cao hơn mức cần giữ tới 3,5 °C.', 'Right! Y is a full 3.5 °C above the target.', true)],
      'Máy X thấp hơn 1,5 °C, máy Y cao hơn 3,5 °C. Phôi chịu nguội nhẹ ngắn tốt hơn chịu nóng. Con cùng người lớn chỉnh lại máy.',
      'X is 1.5 °C low, Y is 3.5 °C high. Embryos cope better with brief mild cooling than with heat. Adjust the machine together with an adult.', figThermo()),
    q('b7-ei-conditions', 2, 'what-if', 'b7-egg-incubator',
      'Để giữ ấm, Hiếu định dán kín mọi lỗ thông khí của máy ấp suốt 21 ngày. Điều gì đáng lo nhất?',
      'To keep the heat in, Hieu plans to tape over every air vent of the incubator for all 21 days. What is the biggest worry?',
      [o('Trứng bị khô rất nhanh vì hơi nước thoát đi hết', 'The eggs dry out fast as all the vapour escapes', 'Bịt kín thì hơi nước khó thoát ra hơn. Nghĩ xem thứ gì từ bên ngoài không vào được nữa.', 'With the vents taped, vapour escapes less easily. Think what can no longer come in.'),
       o('Phôi thiếu oxygen vì không khí mới không vào được', 'Embryos lack oxygen as fresh air cannot get in', 'Đúng! Phôi hô hấp suốt kì ấp, lấy oxygen qua lỗ khí trên vỏ.', 'Right! Embryos respire all through, taking in oxygen through pores in the shell.', true),
       o('Không lo gì, vì phôi nằm trong vỏ thì không cần thở', 'Nothing, as embryos inside a shell do not respire', 'Vỏ trứng có rất nhiều lỗ khí nhỏ. Nghĩ xem các lỗ đó để làm gì.', 'The shell has a great many tiny pores. Think what they are for.'),
       o('Gà con nở sớm hơn nhiều ngày vì trong máy ấm hơn', 'Chicks hatch many days early as it is warmer', 'Trứng gà cần khoảng 21 ngày, không vì bịt kín mà nở sớm nhiều ngày. Nghĩ tới việc trao đổi khí.', 'Chicken eggs need about 21 days; sealing does not make them hatch many days early. Think about gas exchange.')],
      'Phôi cần cả ba: nhiệt độ ổn định, độ ẩm phù hợp và không khí mới. Bịt kín lỗ thông khí là cắt nguồn oxygen.',
      'Embryos need all three: steady warmth, suitable humidity and fresh air. Taping the vents cuts off the oxygen.'),

    q('b7-ft-volume', 1, 'compute', 'b7-fish-tank',
      'Bể cá ở thư viện trường có số đo như hình (giả sử). Trong bể đang có bao nhiêu lít nước?',
      'The fish tank in the school library has the measurements shown (assumed). How many litres of water are in it now?',
      [o('135 lít', '135 L', 'Số này dùng chiều cao của thành bể. Nước chưa đầy, con xem mực nước trên hình.', 'This uses the height of the wall. The tank is not full; check the water depth in the picture.'),
       o('96 lít', '96 L', 'Đúng! 10 × 3 × 3,2 = 96 dm³, tức 96 lít.', 'Right! 10 × 3 × 3.2 = 96 dm³, which is 96 L.', true),
       o('30 lít', '30 L', 'Số này mới là dài nhân rộng theo dm, tức diện tích mặt thoáng. Còn thiếu một kích thước.', 'This is only length times width in dm, the surface area. One measurement is missing.'),
       o('960 lít', '960 L', 'Số này lớn gấp 10 lần vì đổi đơn vị sai một chỗ. Đổi lại từng số đo từ cm ra dm.', 'This is 10 times too big, from one wrong unit change. Turn each length from cm into dm again.')],
      'Đổi ra dm: 10; 3 và 3,2. V = 10 × 3 × 3,2 = 96 dm³ = 96 lít. Phải dùng mực nước, không dùng chiều cao thành bể.',
      'In dm: 10, 3 and 3.2. V = 10 × 3 × 3.2 = 96 dm³ = 96 L. Use the water depth, not the wall height.', figTank()),
    q('b7-ft-volume', 2, 'find-error', 'b7-fish-tank',
      'Nam đo bể cá: dài 60 cm, rộng 40 cm, thành bể cao 45 cm (giả sử, bể chưa đầy nước). Nam ghi: “Trong bể có 108 lít nước.” Muốn tính đúng, Nam cần đo thêm gì?',
      'Nam measures a tank: 60 cm long, 40 cm wide, walls 45 cm high (assumed; the tank is not full). Nam writes: “It holds 108 L of water now.” What else must be measured?',
      [o('Nhiệt độ của nước', 'The water temperature', 'Nhiệt độ ảnh hưởng tới oxygen hoà tan, không dùng để tính số lít. Xem lại công thức thể tích nước.', 'Temperature affects dissolved oxygen, not the number of litres. Recall the water volume formula.'),
       o('Số cá trong bể', 'The number of fish', 'Số cá không có trong công thức thể tích. Nghĩ xem 45 cm là chiều cao của cái gì.', 'The number of fish is not in the volume formula. What is 45 cm the height of?'),
       o('Diện tích đáy bể', 'The area of the base', 'Diện tích đáy tính được từ chiều dài và chiều rộng đã có. Còn thiếu một số đo khác.', 'The base area follows from the length and width given. Another measurement is missing.'),
       o('Mực nước trong bể', 'The depth of the water', 'Đúng! 108 lít là khi nước đầy tới miệng bể.', 'Right! 108 L would be the tank filled to the brim.', true)],
      'Thể tích nước = dài × rộng × mực nước. 6 × 4 × 4,5 = 108 lít là thể tích khi bể đầy, không phải lượng nước đang có.',
      'Water volume = length × width × water depth. 6 × 4 × 4.5 = 108 L is the full tank, not the water in it now.'),
    q('b7-ft-gas', 1, 'explain', 'b7-fish-tank',
      'Trưa hè, bể nuôi đông cá, máy sục tắt. Cá vừa ăn xong mà vẫn ngoi sát mặt nước, đớp liên tục. Dấu hiệu này gợi ý điều gì?',
      'On a hot noon, a crowded tank has its air pump off. The fish have just been fed, yet they keep gasping at the surface. What does this suggest?',
      [o('Nước đang ít oxygen hoà tan', 'The water is low in dissolved oxygen', 'Đúng! Nước ấm giữ ít oxygen, bể đông cá lại dùng nhiều.', 'Right! Warm water holds little oxygen, and many fish use it up.', true),
       o('Cá đang đói và chờ thêm thức ăn', 'The fish are hungry and want more food', 'Đề cho biết cá vừa ăn xong. Nghĩ xem trời nóng và đông cá ảnh hưởng gì tới nước.', 'They have just been fed. Think how heat and crowding affect the water.'),
       o('Cá chuyển sang thở bằng phổi', 'The fish are switching to lungs', 'Các loài cá cảnh thường gặp thở bằng mang. Nghĩ xem mang lấy oxygen từ đâu.', 'Common aquarium fish breathe with gills. Think where gills get their oxygen.'),
       o('Nước đang có quá nhiều oxygen', 'The water holds too much oxygen', 'Nước ấm lên thì giữ được ít oxygen hơn. Xem lại chiều thay đổi.', 'Warmer water holds less oxygen. Check which way it changes.')],
      'Mang cá lấy oxygen đã tan trong nước. Trưa nóng, đông cá, tắt máy sục đều làm oxygen hoà tan giảm. Nên bật lại máy sục, nhờ người lớn cắm điện.',
      'Gills take in oxygen dissolved in water. Heat, crowding and no pump all lower it. Turn the pump back on; ask an adult to handle the plug.'),
    q('b7-ft-gas', 2, 'explain', 'b7-fish-tank',
      'Ba bể trên hình cùng rộng 3 dm và cùng chứa 45 lít nước (giả sử), chưa có máy sục khí. Bể nào để oxygen từ không khí tan vào nước tốt nhất?',
      'The three tanks shown are all 3 dm wide and hold 45 L each (assumed), with no air pump. Which one lets oxygen from the air dissolve best?',
      [o('Bể 1, vì nước ở bể này sâu nhất', 'Tank 1, as its water is the deepest', 'Oxygen vào nước từ phía trên, qua chỗ nước chạm không khí. Nước sâu không làm chỗ đó rộng ra.', 'Oxygen enters from above, where water meets air. Depth does not make that area larger.'),
       o('Bể 2, vì vừa khá sâu vừa khá rộng', 'Tank 2, as it is fairly deep and long', 'Độ sâu không giúp oxygen vào nhanh hơn. Tính mặt thoáng của từng bể rồi so.', 'Depth does not speed oxygen in. Work out the surface area of each tank and compare.'),
       o('Bể 3, vì mặt thoáng rộng nhất', 'Tank 3, as its surface is the largest', 'Đúng! Mặt thoáng bể 3 là 10 × 3 = 30 dm².', 'Right! The surface of tank 3 is 10 × 3 = 30 dm².', true),
       o('Như nhau, vì cùng chứa 45 lít nước', 'All the same, as each holds 45 L', 'Cùng thể tích nhưng hình dạng khác nhau. So phần mặt nước chạm không khí.', 'The volumes match but the shapes differ. Compare the water surface touching the air.')],
      'Mặt thoáng: 3 × 3 = 9; 5 × 3 = 15; 10 × 3 = 30 (dm²). Mặt thoáng càng rộng, oxygen càng dễ tan vào nước.',
      'Surface areas: 3 × 3 = 9; 5 × 3 = 15; 10 × 3 = 30 (dm²). The larger the surface, the more easily oxygen dissolves.', figThreeTanks())
  ];

  /* ============ Bộ 5 · An toàn với chó, ong và kiến ba khoang ============ */
  var s5 = [
    q('b7-db-read', 1, 'real-world', 'b7-dog-bite',
      'Chó nhà cô Lan đang ăn. Thấy con tới gần, nó ngừng ăn, cúi che bát, thân cứng lại. Con nên hiểu và làm thế nào?',
      'A neighbour’s dog is eating. As you come near, it stops, lowers its head over the bowl and goes stiff. How should you read this and act?',
      [o('Nó mời con lại chơi, con tới gần vuốt đầu nó', 'It is inviting you to play, so go up and pat its head', 'Thân cứng và che bát không phải lời mời. Nhìn cả cơ thể chó rồi nghĩ xem nó đang giữ gì.', 'A stiff body over a bowl is no invitation. Look at the whole dog and think what it is guarding.'),
       o('Nó đang giữ thức ăn, con lùi chậm ra xa', 'It is guarding its food, so back away slowly', 'Đúng! Bảo vệ thức ăn là bản năng, kể cả với chó vốn hiền.', 'Right! Guarding food is instinct, even in a gentle dog.', true),
       o('Nó đã no rồi, con cất bát đi giúp cô Lan', 'It is full, so help by taking the bowl away', 'Thò tay vào bát lúc này rất dễ bị cắn. Nghĩ xem vì sao nó cúi che bát.', 'Reaching for the bowl now could easily get you bitten. Think why it covers the bowl.'),
       o('Nó đang sợ con, con hét to cho nó chạy đi', 'It is scared of you, so shout to make it run away', 'Tiếng hét làm chó thêm căng thẳng. Chọn cách giữ bình tĩnh và cho nó khoảng trống.', 'Shouting makes the dog more tense. Choose a calm way that gives it space.')],
      'Chó có tập tính bẩm sinh bảo vệ thức ăn, con non, lãnh thổ. Thân cứng, che bát là lời cảnh báo: lùi chậm ra xa và báo người lớn.',
      'Dogs are born with the urge to guard food, puppies and territory. A stiff body over a bowl is a warning: back away slowly and tell an adult.'),
    q('b7-db-read', 2, 'explain', 'b7-dog-bite',
      'Chó mẹ nhà con vốn rất hiền, vừa đẻ một đàn con. Em của con muốn bế một chú cún, chó mẹ gầm nhẹ. Vì sao nên ngăn em lại?',
      'The family dog is usually gentle and has just had puppies. Your little brother or sister wants to pick one up and the mother growls softly. Why should you stop them?',
      [o('Vì chó mẹ chỉ cắn người lạ chứ không cắn người nhà', 'Because the mother only bites strangers, never family', 'Nếu vậy thì đâu cần ngăn em. Chó vẫn có thể cắn người quen khi thấy con nó bị chạm vào.', 'If so, there would be no need to stop them. A dog may bite people it knows when its puppies are touched.'),
       o('Vì gầm nhẹ nghĩa là chó mẹ đang vui và khoe đàn con', 'Because a soft growl shows it is happily showing them off', 'Gầm là tín hiệu cảnh báo, dù nhỏ. Nghĩ xem chó mẹ đang bảo vệ gì.', 'A growl is a warning, even a soft one. Think what the mother is protecting.'),
       o('Vì em bế chậm quá, bế thật nhanh thì sẽ không sao', 'Because they are too slow; a quick grab would be fine', 'Động tác nhanh càng làm chó giật mình. Điều cần tránh là chạm vào chó con lúc này.', 'A quick move startles the dog even more. The thing to avoid is touching the puppies now.'),
       o('Vì chó mẹ có thể cắn để bảo vệ con theo bản năng', 'Because the mother may bite to protect its young', 'Đúng! Chó hiền vẫn bảo vệ con non.', 'Right! Even a gentle dog guards its puppies.', true)],
      'Bảo vệ con non là tập tính bẩm sinh. Thấy chó mẹ gầm, cả hai anh em, chị em lùi ra xa và báo người lớn.',
      'Guarding the young is innate behaviour. If the mother growls, both of you should move away and tell an adult.'),
    q('b7-db-rabies', 1, 'find-error', 'b7-dog-bite',
      'Con bị chó nhà cắn, vết nhỏ rớm máu. Chó chưa tiêm phòng dại. Một chú bảo: “Chó nhà nuôi, không phải chó hoang, khỏi đi khám.” Điều nào đúng?',
      'Your family dog bites you, leaving a small bleeding wound. It has not had a rabies shot. A neighbour says: “It is a house dog, not a stray, so no need to see a doctor.” Which is right?',
      [o('Chó nhà cũng có thể mang virus dại, vẫn phải đi khám ngay', 'A house dog can carry rabies too, so see a doctor at once', 'Đúng! Báo người lớn rửa vết thương với xà phòng ít nhất 15 phút rồi đi khám ngay.', 'Right! Tell an adult, wash the wound with soap for at least 15 minutes, then see a doctor at once.', true),
       o('Chú nói đúng, vì chó nuôi trong nhà không bao giờ bị dại', 'The neighbour is right, as dogs kept at home never get rabies', 'Con chó nào chưa tiêm phòng dại đầy đủ đều có nguy cơ. Đọc lại đề xem chó đã tiêm chưa.', 'Any dog without full rabies shots is a risk. Reread whether this dog has had its shot.'),
       o('Cứ chờ 10 ngày, chó có dấu hiệu ốm thì mới cần đi khám', 'Wait 10 days and see a doctor only if the dog looks ill', 'Không được chờ xem chó có ốm không, vì bệnh dại phải xử lí kịp thời. Nghĩ xem việc nào làm ngay.', 'Do not wait to see if the dog gets ill, as rabies must be dealt with in time. Think what to do at once.'),
       o('Đắp lá thuốc lên là đủ, vì vết cắn nhỏ và chỉ rớm máu', 'A leaf poultice is enough, as the bite is small', 'Không đắp lá, không theo mẹo. Vết nhỏ vẫn có thể dính nước bọt có virus.', 'No leaves and no folk cures. Even a small wound can have virus-carrying saliva in it.')],
      'Báo người lớn ngay, rửa kỹ với xà phòng ít nhất 15 phút, đi khám ngay để bác sĩ quyết định việc tiêm phòng. Chó, mèo cần tiêm phòng dại hằng năm.',
      'Tell an adult at once, wash well with soap for at least 15 minutes, then see a doctor at once, who decides about the shots. Dogs and cats need a rabies shot every year.'),
    q('b7-db-rabies', 2, 'real-world', 'b7-dog-bite',
      'Con bị chó cắn ở chân, máu chảy nhiều. Ở nhà lúc đó chỉ có bà. Con nên làm gì ngay?',
      'A dog bites your leg and it is bleeding heavily. Only Grandma is at home. What should you do right away?',
      [o('Tự đạp xe một mình ra trạm y tế cho nhanh', 'Cycle to the clinic alone to save time', 'Máu đang chảy nhiều mà đi một mình thì rất nguy hiểm. Nghĩ xem gần con đang có ai.', 'Going alone while bleeding heavily is very dangerous. Think who is close by.'),
       o('Tự băng lại và giấu đi để khỏi bị mắng', 'Bandage it yourself and hide it to avoid a scolding', 'Giấu đi thì không ai giúp kịp. Bị cắn không phải chuyện để giấu, con cần người lớn ngay.', 'If you hide it, no one can help in time. A bite is not something to hide; you need an adult at once.'),
       o('Báo bà ngay và gọi số 115 hoặc 112', 'Tell Grandma at once and call 115 or 112', 'Đúng! Chảy máu nhiều là phải gọi cấp cứu.', 'Right! Heavy bleeding means calling for emergency help.', true),
       o('Đi tìm chủ con chó để hỏi về mũi tiêm phòng', 'Go and find the owner to ask about its shots', 'Biết lịch tiêm là có ích nhưng để sau. Việc gấp là vết thương đang chảy máu nhiều.', 'Knowing about its shots helps, but later. The urgent thing is the heavy bleeding.')],
      'Bị chó cắn thì báo người lớn ngay. Chảy máu nhiều: gọi 115 hoặc 112. Sau đó vẫn phải khám để bác sĩ quyết định việc tiêm phòng dại.',
      'After a dog bite, tell an adult at once. Heavy bleeding: call 115 or 112. A doctor must still decide about rabies shots.'),

    q('b7-si-beetle', 1, 'real-world', 'b7-sting-insects',
      'Con đang viết bài thì một con kiến ba khoang bò lên trang vở. Làm thế nào là an toàn nhất?',
      'You are writing when a rove beetle crawls onto your page. What is the safest thing to do?',
      [o('Lấy ngón tay di thật nhanh, vì nó chết là hết độc', 'Squash it fast with a finger, as a dead one is harmless', 'Độc tố nằm trong thân, thân dập ra là dính vào tay. Tìm cách không làm dập nó.', 'The toxin is inside the body; crush it and it gets on your finger. Find a way that does not crush it.'),
       o('Nhặt nó bằng tay không, vì nó chỉ gây hại khi cắn', 'Pick it up barehanded, as it only harms by biting', 'Kiến ba khoang không cắn. Tay không dễ bóp dập nó, con nghĩ xem nên dùng vật gì.', 'Rove beetles do not bite. Bare fingers may crush it; think what to use instead.'),
       o('Rọi đèn học thật sáng vào nó, vì nó sợ ánh sáng', 'Shine a bright lamp on it, as it is afraid of light', 'Kiến ba khoang bay về phía ánh đèn, nên rọi đèn không đuổi được nó.', 'Rove beetles fly toward light, so a lamp will not drive it off.'),
       o('Gạt nó ra bằng tờ giấy, không để thân nó bị dập', 'Brush it off with paper without crushing its body', 'Đúng! Thân nó chứa độc tố pederin, không làm dập thì không dính vào da.', 'Right! Its body holds the toxin pederin; left uncrushed, it does not get on your skin.', true)],
      'Thổi nhẹ hoặc dùng giấy gạt đi. Lỡ chạm thì rửa ngay bằng nước sạch và xà phòng, không dụi mắt, và báo người lớn.',
      'Blow gently or brush it off with paper. If you touch it, wash at once with clean water and soap, do not rub your eyes, and tell an adult.'),
    q('b7-si-beetle', 2, 'explain', 'b7-sting-insects',
      'Tối mùa mưa, ba phòng cạnh nhau cùng nhìn ra ruộng lúa đang gặt, phòng nào cũng bật đèn như hình. Phòng nào ít bị kiến ba khoang bay vào nhất?',
      'On a rainy-season night, three rooms side by side face a rice field being harvested, each with a lamp on as shown. Which room will probably get the fewest rove beetles?',
      [o('Phòng A, vì đèn sát cửa sẽ đuổi chúng đi', 'Room A, as a lamp at the window drives them off', 'Đèn sáng gọi kiến ba khoang tới chứ không đuổi đi. Tìm phòng ít ánh sáng lọt ra ngoài.', 'Bright light draws rove beetles in; it does not drive them off. Find the room that lets out little light.'),
       o('Phòng B, vì cửa mở cho chúng tự bay ra', 'Room B, as they can fly out of the open window', 'Cửa mở thì chúng bay ra được mà bay vào cũng được. Nghĩ xem cái gì chặn được chúng.', 'An open window lets them out, but also in. Think what can keep them out.'),
       o('Phòng C, vì có lưới và rèm che bớt ánh đèn', 'Room C, as the screen and curtain block the way and light', 'Đúng! Lưới chặn đường vào, rèm che bớt ánh sáng hút chúng tới.', 'Right! The screen blocks the way in and the curtain hides the light that attracts them.', true),
       o('Như nhau, vì phòng nào cũng đang bật đèn', 'All the same, as every room has a lamp on', 'Đều bật đèn, nhưng ánh sáng lọt ra và đường bay vào thì khác. So lại cửa sổ từng phòng.', 'All have lamps on, but the light getting out and the way in differ. Compare the windows again.')],
      'Kiến ba khoang bay về phía ánh đèn, nhất là mùa mưa và mùa gặt. Đóng cửa lưới, kéo rèm, tắt đèn gần cửa giúp phòng tránh.',
      'Rove beetles fly toward light, above all in the rainy and harvest seasons. Screens, curtains and no lamp near the window help keep them out.', figRooms()),
    q('b7-si-bee', 1, 'real-world', 'b7-sting-insects',
      'Đi dã ngoại, con bị ong mật đốt vào tay, ngòi còn cắm trên da. Một bạn bảo chờ về nhà tìm nhíp rồi hãy lấy ra. Nên làm thế nào?',
      'On a trip, a honeybee stings your hand and the stinger is still in your skin. A friend says to wait until you get home and find tweezers. What should you do?',
      [o('Nhờ người lớn lấy ngòi ra ngay, càng nhanh càng tốt', 'Ask an adult to take it out now, the sooner the better', 'Đúng! Lấy sớm bằng cách thuận tiện nhất, không cần chờ có nhíp.', 'Right! Take it out early in whatever way is easiest; there is no need to wait for tweezers.', true),
       o('Chờ về nhà, vì chỉ có nhíp mới lấy được ngòi ra', 'Wait until you are home, as only tweezers can take it out', 'Điều quan trọng là lấy nhanh, không phải lấy bằng dụng cụ gì. Nghĩ xem ai ở gần có thể giúp.', 'What matters is speed, not the tool. Think who nearby can help.'),
       o('Cứ để yên, vì vài hôm nữa ngòi sẽ tự rụng ra thôi', 'Leave it alone, as it will drop out by itself in a few days', 'Không nên để ngòi nằm lại trên da. Nghĩ xem nên làm sớm hay muộn.', 'The stinger should not stay in your skin. Think whether to act early or late.'),
       o('Gãi thật mạnh lên chỗ đốt cho cái ngòi tự bật ra', 'Scratch the sting very hard until the stinger pops out', 'Gãi làm da thêm trầy và sưng. Hãy tìm người giúp thay vì gãi.', 'Scratching hurts and swells the skin more. Get help instead.')],
      'Nhờ người lớn lấy ngòi ra càng nhanh càng tốt, rồi rửa sạch, chườm mát. Theo dõi tiếp: khó thở, sưng môi hoặc mặt, chóng mặt, ngất thì gọi 115 ngay.',
      'Ask an adult to take the stinger out as soon as possible, then wash and cool the spot. Keep watching: trouble breathing, swollen lips or face, dizziness or fainting means calling 115 at once.'),
    q('b7-si-bee', 2, 'find-error', 'b7-sting-insects',
      'Em họ con bị ong đốt đúng một nốt. Một lúc sau, em nổi mề đay khắp người và khó thở. Có người nói: “Đốt một nốt thôi, nằm nghỉ là khỏi.” Câu nào đúng?',
      'Your cousin is stung just once. A while later, hives appear all over and breathing becomes hard. Someone says: “It is only one sting; lying down will fix it.” Which is right?',
      [o('Một nốt đốt thì không thể có dấu hiệu nặng được', 'A single sting can never cause severe signs', 'Dấu hiệu trên người mới quan trọng, không phải số nốt đốt. Đọc lại em đang bị gì.', 'The signs matter, not the number of stings. Reread what is happening to your cousin.'),
       o('Khó thở là dấu hiệu nặng, báo người lớn, gọi 115', 'Hard breathing is severe: tell an adult, call 115', 'Đúng! Gọi 115 ngay, không chờ xem có đỡ không.', 'Right! Call 115 at once; do not wait to see if it eases.', true),
       o('Nên đợi thêm một giờ, còn khó thở thì mới báo', 'Wait another hour and tell someone if it goes on', 'Phản ứng nặng có thể xấu đi rất nhanh nên không được chờ. Nghĩ xem phải báo ai ngay.', 'A severe reaction can get worse very fast, so do not wait. Think who must be told at once.'),
       o('Chỉ cần chườm mát vết đốt là em sẽ thở lại được', 'Cooling the sting is enough to bring back easy breathing', 'Chườm mát chỉ làm dịu chỗ đốt. Khó thở là chuyện của cả cơ thể, cần được cấp cứu.', 'Cooling only soothes the spot. Trouble breathing affects the whole body and needs emergency care.')],
      'Khó thở, sưng môi hoặc mặt, chóng mặt, ngất, nổi mề đay khắp người hay bị đốt nhiều nốt đều là dấu hiệu nặng. Báo người lớn và gọi 115 ngay.',
      'Trouble breathing, swollen lips or face, dizziness, fainting, hives all over or many stings are all severe signs. Tell an adult and call 115 at once.')
  ];

  /* ---------- 5 bộ, mỗi kĩ năng một nhóm 2 câu ---------- */
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  KL.sinh7DoiSongDrills = [
    { id: 'sinh7-co-the', title: { vi: 'Bộ 5 · Cơ thể con: nước, bữa ăn, chiều cao', en: 'Set 5 · Your body: water, meals, height' },
      goal: { vi: 'Tính lượng mồ hôi, bù nước an toàn, tính năng lượng bữa ăn và đọc biểu đồ chiều cao.', en: 'Work out sweat loss, refill safely, find the energy in a meal and read a height graph.' },
      reviews: ['b7-sweat-refill', 'b7-meal-energy', 'b7-height-chart'],
      levels: [lv('b7-sr-calc', 'Tính lượng mồ hôi', 'Working out sweat loss'), lv('b7-sr-refill', 'Bù nước an toàn', 'Refilling safely'), lv('b7-me-expr', 'Biểu thức năng lượng', 'The energy expression'),
        lv('b7-me-compare', 'So sánh năng lượng', 'Comparing energy'), lv('b7-hc-graph', 'Đọc biểu đồ chiều cao', 'Reading a height graph'), lv('b7-hc-puberty', 'Nhịp lớn tuổi dậy thì', 'Growth in puberty')],
      questions: s1 },
    { id: 'sinh7-nuoc-trong-cay', title: { vi: 'Bộ 6 · Nước trong cây và cành giâm', en: 'Set 6 · Water in plants and cuttings' },
      goal: { vi: 'Giải thích thoát hơi nước ở lá, tách nước của lá với của đất, chọn cách giâm cành theo số liệu.', en: 'Explain transpiration, separate leaf water from soil water, and choose a way of planting cuttings from data.' },
      reviews: ['b7-leaf-water', 'b7-water-budget', 'b7-cutting-roots'],
      levels: [lv('b7-lw-transpire', 'Thoát hơi nước ở lá', 'Water loss from leaves'), lv('b7-lw-ratio', 'Ước tính bằng tỉ lệ thức', 'Estimating with proportions'), lv('b7-wb-split', 'Tách nước của lá và đất', 'Splitting leaf and soil water'),
        lv('b7-wb-uptake', 'Nước hút và nước thoát', 'Water in and water out'), lv('b7-cr-cutting', 'Giâm cành', 'Planting cuttings'), lv('b7-cr-percent', 'So tỉ lệ ra rễ', 'Comparing rooting rates')],
      questions: s2 },
    { id: 'sinh7-anh-sang-vong-go', title: { vi: 'Bộ 7 · Ánh sáng, ra hoa và vòng gỗ', en: 'Set 7 · Light, flowering and tree rings' },
      goal: { vi: 'Đo góc cây hướng sáng, tính lịch chong đèn thanh long, đọc tuổi cây và khí hậu từ vòng gỗ.', en: 'Measure how plants lean to light, plan dragon fruit lighting, and read age and climate from tree rings.' },
      reviews: ['b7-light-bend', 'b7-dragonfruit-lights', 'b7-tree-rings'],
      levels: [lv('b7-lb-angle', 'Góc nghiêng của thân cây', 'The angle of the stem'), lv('b7-lb-tropism', 'Cây hướng sáng', 'Growing toward light'), lv('b7-dl-photoperiod', 'Ngắt đoạn tối', 'Breaking the dark'),
        lv('b7-dl-schedule', 'Lịch chong đèn', 'The lighting schedule'), lv('b7-tr-read', 'Đọc vòng gỗ', 'Reading tree rings'), lv('b7-tr-climate', 'Vòng gỗ, khí hậu và chu vi', 'Rings, climate and girth')],
      questions: s3 },
    { id: 'sinh7-hat-trung-be-ca', title: { vi: 'Bộ 8 · Hạt nảy mầm, trứng ấp và bể cá', en: 'Set 8 · Sprouting seeds, hatching eggs and fish tanks' },
      goal: { vi: 'Hiểu hạt, phôi gà và cá cần gì để sống, và tính các số liệu đi kèm.', en: 'Understand what seeds, chick embryos and fish need to live, and work out the numbers.' },
      reviews: ['b7-seed-germination', 'b7-egg-incubator', 'b7-fish-tank'],
      levels: [lv('b7-sg-conditions', 'Điều kiện nảy mầm', 'What seeds need'), lv('b7-sg-chance', 'Tỉ lệ và biến cố', 'Rates and events'), lv('b7-ei-stages', 'Các mốc ấp trứng', 'Hatching timeline'),
        lv('b7-ei-conditions', 'Nhiệt, ẩm và không khí', 'Warmth, humidity and air'), lv('b7-ft-volume', 'Nước trong bể cá', 'Water in a tank'), lv('b7-ft-gas', 'Cá lấy oxygen', 'How fish get oxygen')],
      questions: s4 },
    { id: 'sinh7-cho-ong-kien', title: { vi: 'Bộ 9 · An toàn với chó, ong và kiến ba khoang', en: 'Set 9 · Staying safe around dogs, bees and rove beetles' },
      goal: { vi: 'Đọc tín hiệu của chó, xử trí khi bị chó cắn, ong đốt hay gặp kiến ba khoang, và luôn báo người lớn.', en: 'Read dog signals, know what to do about dog bites, stings and rove beetles, and always tell an adult.' },
      reviews: ['b7-dog-bite', 'b7-sting-insects'],
      levels: [lv('b7-db-read', 'Đọc tín hiệu của chó', 'Reading dog signals'), lv('b7-db-rabies', 'Khi bị chó cắn', 'After a dog bite'), lv('b7-si-beetle', 'Kiến ba khoang', 'Rove beetles'), lv('b7-si-bee', 'Khi bị ong đốt', 'Bee and wasp stings')],
      questions: s5 }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = KL.sinh7DoiSongDrills;
})(typeof window === 'undefined' ? globalThis : window);

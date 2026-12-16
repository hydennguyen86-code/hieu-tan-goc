/* [Opus] p8-density - Khối lượng riêng / Density (KHTN 8, Chương III).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Numbers: densities are rounded school values (water 1000, aluminium 2700, iron 7800, copper 8900 kg/m3; cooking oil about 800).
 * Every block, bar and cylinder below is drawn from the numbers written next to it (see the comments).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', NAVY = '#1e3a8a', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#7c3aed';
  var AL = '#cbd5e1', FE = '#64748b', CU = '#c2410c', WATER = '#bfdbfe', STONE = '#a8a29e', EDGE = '#334155';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- picture kit ---------- */
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function rect(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  function line(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 14, hw = 8, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  /* electronic scale: platform top at y = top, centred on cx, display shows `reading` */
  function scale(cx, top, reading, w) {
    w = w || 120;
    return rect(cx - w / 2, top, w, 8, MUTED, null, 3) + rect(cx - w / 2 + 8, top + 8, w - 16, 34, '#e2e8f0', MUTED, 6) +
      rect(cx - 38, top + 13, 76, 24, '#0f172a', null, 4) +
      '<text x="' + cx + '" y="' + (top + 31) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#4ade80">' + reading + '</text>';
  }
  /* a slab of metal: 70 x 30 = one 10 cm3 piece in the bar pictures */
  function slab(cx, y, fill, label, textFill) {
    return rect(cx - 35, y, 70, 30, fill, EDGE, 3) +
      (label ? '<text x="' + cx + '" y="' + (y + 21) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (textFill || '#fff') + '">' + label + '</text>' : '');
  }
  /* measuring cylinder: inner left x, inner width w, bottom y, px per mL, water level (mL); ticks every 10 mL, numbers every 20 */
  function cylinder(x, w, bottom, px, level, opts) {
    opts = opts || {};
    var s = '', top = bottom - 100 * px;
    s += rect(x, bottom - level * px, w, level * px, WATER, null, 0) + line(x, bottom - level * px, x + w, bottom - level * px, BLUE, 2.5);
    s += opts.inside || '';
    if (opts.before != null) s += line(x - 4, bottom - opts.before * px, x + w + 4, bottom - opts.before * px, MUTED, 2, '6 5');
    s += '<path d="M' + x + ',' + (top - 10) + ' L' + x + ',' + bottom + ' L' + (x + w) + ',' + bottom + ' L' + (x + w) + ',' + (top - 10) + '" fill="none" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>';
    s += rect(x - 14, bottom, w + 28, 7, EDGE, null, 3);
    for (var i = 10; i <= 100; i += 10) {
      var y = bottom - i * px;
      s += line(x, y, x + (i % 20 ? 8 : 15), y, EDGE, 2);
      if (!opts.noNumbers && i % 20 === 0) s += '<text x="' + (x - 6) + '" y="' + (y + 6) + '" text-anchor="end" font-size="18" font-weight="700" fill="' + EDGE + '">' + i + '</text>';
    }
    if (!opts.noNumbers) s += '<text x="' + (x + w + 6) + '" y="' + (top + 6) + '" font-size="18" font-weight="800" fill="' + EDGE + '">mL</text>';
    return s;
  }
  /* a pebble whose drawn area is a x b x PI */
  function pebble(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + STONE + '" stroke="#57534e" stroke-width="2.5"/>'; }

  /* ---------- figures ---------- */

  /* Hook: a small iron nail (5 g) and a big aluminium pot (500 g) on two scales (illustrative masses) */
  var figHook = pic(
    T(200, 30, '“Sắt nặng hơn nhôm”?', '"Iron is heavier than aluminium"?', { size: 19, weight: 800, fill: INK }) +
    /* nail lying on the left scale */
    rect(70, 160, 72, 6, FE, EDGE, 2) + rect(64, 153, 7, 20, FE, EDGE, 1) + '<path d="M142,160 L152,163 L142,166 Z" fill="' + FE + '" stroke="' + EDGE + '" stroke-width="2"/>' +
    scale(105, 170, '5 g', 150) +
    /* pot on the right scale */
    '<path d="M232,100 L358,100 L352,160 Q350,170 340,170 L250,170 Q240,170 238,160 Z" fill="' + AL + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>' +
    rect(226, 94, 138, 9, '#e2e8f0', EDGE, 3) + rect(208, 106, 26, 8, EDGE, null, 3) + rect(356, 106, 26, 8, EDGE, null, 3) +
    scale(295, 170, '500 g', 170) +
    T(105, 236, 'đinh sắt', 'iron nail', { size: 18, weight: 800, fill: INK }) +
    T(295, 236, 'nồi nhôm', 'aluminium pot', { size: 18, weight: 800, fill: INK }), 262);

  /* Chain 1a: three iron bars of 10, 20, 30 cm3 (1, 2, 3 slabs of 10 cm3) weigh 78, 156, 234 g */
  function ironBar(cx, n) { var s = ''; for (var k = 0; k < n; k++) s += slab(cx, 170 - (k + 1) * 30, FE, '10 cm³'); return s; }
  var picSameSub = pic(
    T(200, 30, 'Ba thỏi sắt', 'Three iron bars', { size: 18, weight: 800, fill: INK }) +
    ironBar(70, 1) + scale(70, 170, '78 g') +
    ironBar(200, 2) + scale(200, 170, '156 g') +
    ironBar(330, 3) + scale(330, 170, '234 g') +
    T(200, 240, 'V gấp 2, gấp 3 → m gấp 2, gấp 3', 'V × 2, × 3 → m × 2, × 3', { size: 18, weight: 800, fill: BLUE }), 266);

  /* Chain 1b: 78/10 = 156/20 = 234/30 = 7,8 (m in g over V in cm3) */
  function frac(cx, top, bottom) {
    return T(cx, 80, top, top, { size: 24, weight: 800, fill: INK }) + line(cx - 22, 90, cx + 22, 90, INK, 3) + T(cx, 117, bottom, bottom, { size: 24, weight: 800, fill: INK });
  }
  function eq(x) { return T(x, 98, '=', '=', { size: 22, weight: 800, fill: INK }); }
  var picRatio = pic(
    T(200, 32, 'Chia m cho V', 'Divide m by V', { size: 18, weight: 800, fill: INK }) +
    T(34, 80, 'm (g)', 'm (g)', { size: 18, weight: 800, fill: MUTED }) + T(34, 117, 'V (cm³)', 'V (cm³)', { size: 18, weight: 800, fill: MUTED }) +
    frac(100, '78', '10') + eq(136) + frac(172, '156', '20') + eq(208) + frac(244, '234', '30') + eq(280) +
    T(343, 99, '7,8 g/cm³', '7.8 g/cm³', { size: 20, weight: 800, fill: BLUE }) +
    rect(40, 152, 28, 28, FE, EDGE, 3) +
    T(80, 174, 'mỗi 1 cm³ sắt nặng 7,8 g', 'each 1 cm³ of iron: 7.8 g', { size: 18, weight: 800, fill: BLUE, anchor: 'start' }), 206);

  /* Chain 1c: the same 10 cm3 of aluminium, iron, copper: 27 g, 78 g, 89 g */
  function metal(cx, fill, textFill, reading, d, vi, en) {
    return T(cx, 92, d.vi, d.en, { size: 18, weight: 800, fill: BLUE }) + slab(cx, 140, fill, '10 cm³', textFill) + scale(cx, 170, reading) +
      T(cx, 238, vi, en, { size: 18, weight: 800, fill: INK });
  }
  var picDiffSub = pic(
    T(200, 30, 'Cùng 10 cm³, khác chất', 'Same 10 cm³, different substances', { size: 18, weight: 800, fill: INK }) +
    metal(70, AL, INK, '27 g', q('2,7 g/cm³', '2.7 g/cm³'), 'nhôm', 'aluminium') +
    metal(200, FE, '#fff', '78 g', q('7,8 g/cm³', '7.8 g/cm³'), 'sắt', 'iron') +
    metal(330, CU, '#fff', '89 g', q('8,9 g/cm³', '8.9 g/cm³'), 'đồng', 'copper'), 264);

  /* Chain 1d: the formula */
  var picFormula = pic(
    rect(90, 14, 220, 90, '#dbeafe', BLUE, 16) +
    T(200, 76, 'D = m/V', 'D = m/V', { size: 44, weight: 800, fill: NAVY }) +
    T(36, 140, 'D: khối lượng riêng', 'D: density', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(36, 184, 'm: khối lượng', 'm: mass', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(36, 228, 'V: thể tích', 'V: volume', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(316, 140, 'đơn vị', 'units', { size: 18, weight: 700, fill: MUTED }) +
    T(316, 184, 'kg/m³', 'kg/m³', { size: 22, weight: 800, fill: GREEN }) +
    T(316, 228, 'g/cm³', 'g/cm³', { size: 22, weight: 800, fill: GREEN }), 256);

  /* Figure: cut an iron bar of 40 cm3 / 312 g in half: two bars of 20 cm3 / 156 g; D = 7,8 g/cm3 for all (312/40 = 156/20 = 7,8) */
  var picCut = pic(
    T(200, 26, 'D = 312/40 = 7,8 g/cm³', 'D = 312/40 = 7.8 g/cm³', { size: 18, weight: 800, fill: BLUE }) +
    T(52, 86, '40 cm³', '40 cm³', { size: 18, weight: 800, fill: INK }) +
    rect(100, 56, 200, 50, FE, EDGE, 4) +
    T(350, 86, '312 g', '312 g', { size: 18, weight: 800, fill: INK }) +
    line(200, 48, 200, 114, RED, 4, '7 5') +
    arr(176, 118, 116, 142, MUTED, 4) + arr(224, 118, 284, 142, MUTED, 4) +
    rect(50, 148, 100, 50, FE, EDGE, 4) + rect(250, 148, 100, 50, FE, EDGE, 4) +
    T(100, 170, '20 cm³', '20 cm³', { size: 18, weight: 800, fill: '#fff' }) + T(100, 192, '156 g', '156 g', { size: 18, weight: 800, fill: '#fff' }) +
    T(300, 170, '20 cm³', '20 cm³', { size: 18, weight: 800, fill: '#fff' }) + T(300, 192, '156 g', '156 g', { size: 18, weight: 800, fill: '#fff' }) +
    T(100, 226, 'D = 7,8 g/cm³', 'D = 7.8 g/cm³', { size: 18, weight: 800, fill: BLUE }) +
    T(300, 226, 'D = 7,8 g/cm³', 'D = 7.8 g/cm³', { size: 18, weight: 800, fill: BLUE }) +
    T(200, 274, 'm và V cùng giảm một nửa, D giữ nguyên', 'm and V both halve: D stays the same', { size: 18, weight: 800, fill: INK }), 302);

  /* Chain 2a: 1 m3 = 100 cm x 100 cm x 100 cm = 1 000 000 cm3 of water = 1 000 000 g = 1000 kg */
  var picM3 = pic(
    T(100, 34, '1 m³', '1 m³', { size: 22, weight: 800, fill: BLUE }) +
    '<path d="M20,80 L48,52 L178,52 L150,80 Z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M150,80 L178,52 L178,182 L150,210 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    rect(20, 80, 130, 130, WATER, BLUE, 0) +
    T(85, 234, '100 cm', '100 cm', { size: 18, weight: 800, fill: INK }) +
    T(290, 40, 'Nước', 'Water', { size: 18, weight: 800, fill: INK }) +
    T(290, 100, '1 cm³ → 1 g', '1 cm³ → 1 g', { size: 20, weight: 800, fill: INK }) +
    T(290, 146, '1 m³ = 1 000 000 cm³', '1 m³ = 1 000 000 cm³', { size: 18, weight: 800, fill: INK }) +
    T(290, 190, '1 m³ → 1 000 000 g', '1 m³ → 1 000 000 g', { size: 18, weight: 800, fill: INK }) +
    T(290, 232, '= 1000 kg', '= 1000 kg', { size: 22, weight: 800, fill: GREEN }), 254);

  /* Chain 2b: g/cm3 x 1000 = kg/m3 */
  var picConvertD = pic(
    rect(16, 50, 120, 60, '#dbeafe', BLUE, 14) + T(76, 89, 'g/cm³', 'g/cm³', { size: 26, weight: 800, fill: BLUE }) +
    rect(264, 50, 120, 60, '#dcfce7', GREEN, 14) + T(324, 89, 'kg/m³', 'kg/m³', { size: 26, weight: 800, fill: GREEN }) +
    arr(146, 64, 254, 64, INK, 5) + T(200, 44, '× 1000', '× 1000', { size: 20, weight: 800, fill: INK }) +
    arr(254, 98, 146, 98, INK, 5) + T(200, 128, ': 1000', '÷ 1000', { size: 20, weight: 800, fill: INK }) +
    T(200, 184, '1 g/cm³ = 1000 kg/m³', '1 g/cm³ = 1000 kg/m³', { size: 21, weight: 800, fill: PURPLE }) +
    T(200, 220, '7,8 g/cm³ = 7800 kg/m³', '7.8 g/cm³ = 7800 kg/m³', { size: 18, weight: 800, fill: INK }) +
    T(200, 266, '1 mL = 1 cm³', '1 mL = 1 cm³', { size: 18, weight: 800, fill: MUTED }), 286);

  /* Chain 2c: bar chart drawn to scale, 240 px for 9000 kg/m3 */
  function bars() {
    var rows = [['Dầu ăn', 'Cooking oil', 800, '#facc15', '≈ 800'], ['Nước', 'Water', 1000, '#60a5fa', '1000'], ['Nhôm', 'Aluminium', 2700, AL, '2700'],
      ['Sắt', 'Iron', 7800, FE, '7800'], ['Đồng', 'Copper', 8900, CU, '8900']];
    return rows.map(function (r, i) {
      var yc = 80 + i * 44, L = +(r[2] * 240 / 9000).toFixed(1);
      return T(100, yc + 5, r[0], r[1], { size: 18, weight: 800, fill: INK, anchor: 'end' }) +
        rect(110, yc - 11, L, 22, r[3], EDGE, 3) +
        T(110 + L + 6, yc + 6, r[4], r[4], { size: 18, weight: 800, fill: INK, anchor: 'start' });
    }).join('');
  }
  var picBars = pic(T(200, 28, 'Khối lượng riêng (kg/m³)', 'Density (kg/m³)', { size: 18, weight: 800, fill: INK }) + bars(), 290);

  /* Chain 3: measure a pebble. m = 52 g; water 50 mL -> 70 mL so V = 20 cm3; D = 52/20 = 2,6 g/cm3 = 2600 kg/m3.
   * Cylinders: inner width 60 px, 1 mL = 1,4 px, so 1 mL = 84 px^2; the pebble is an ellipse of 26 x 20,6 x PI = 1682 px^2 = 20 mL. */
  var picWeigh = pic(
    T(200, 34, 'Bước 1: cân để đo m', 'Step 1: weigh it to get m', { size: 19, weight: 800, fill: INK }) +
    pebble(200, 128, 34, 22) + scale(200, 150, '52 g', 170) +
    T(200, 224, 'cân khi sỏi còn khô', 'weigh while the pebble is dry', { size: 18, weight: 700, fill: MUTED }), 250);
  var picCyl = pic(
    T(200, 30, 'Bước 2: thả chìm, đọc nước dâng', 'Step 2: sink it, read the rise', { size: 18, weight: 800, fill: INK }) +
    cylinder(70, 60, 220, 1.4, 50) +
    cylinder(260, 60, 220, 1.4, 70, { before: 50, inside: pebble(290, 199.4, 26, 20.6) }) +
    arr(150, 150, 206, 150, MUTED, 4) +
    T(100, 252, 'V₁ = 50 mL', 'V₁ = 50 mL', { size: 18, weight: 800, fill: INK }) +
    T(290, 252, 'V₂ = 70 mL', 'V₂ = 70 mL', { size: 18, weight: 800, fill: INK }) +
    T(200, 290, 'V = 70 − 50 = 20 cm³', 'V = 70 − 50 = 20 cm³', { size: 20, weight: 800, fill: BLUE }), 306);
  var picCalc = pic(
    T(200, 38, 'Bước 3: tính D', 'Step 3: work out D', { size: 19, weight: 800, fill: INK }) +
    T(200, 104, 'D = m/V = 52/20', 'D = m/V = 52/20', { size: 26, weight: 800, fill: NAVY }) +
    T(200, 150, '= 2,6 g/cm³', '= 2.6 g/cm³', { size: 24, weight: 800, fill: BLUE }) +
    T(200, 210, '= 2600 kg/m³', '= 2600 kg/m³', { size: 24, weight: 800, fill: GREEN }), 232);

  /* Summary map (400 wide so labels stay readable on a phone) */
  var figMap = (function () {
    function cell(x, y, w, h, inner, vi, en, stroke) {
      return rect(x, y, w, h, '#fff', stroke, 16) + inner + T(x + w / 2, y + h - 34, vi, en, { size: 18, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 660" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="660" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,112 L100,130"/><path d="M200,112 L300,130"/><path d="M200,112 L200,502"/></g>';
    /* 1: same substance, same D (iron stacks of 1, 2, 3 pieces) */
    var st = '';
    [1, 2, 3].forEach(function (n, i) { for (var k = 0; k < n; k++) st += rect(34 + i * 50, 236 - (k + 1) * 18, 34, 18, FE, EDGE, 2); });
    s += cell(8, 130, 184, 170, st, 'Cùng chất: cùng D', 'Same substance: same D', BLUE);
    /* 2: different substance, different D (aluminium 2700, iron 7800, copper 8900; 100 px for 9000) */
    var b = '';
    [[2700, AL, 'Al', INK], [7800, FE, 'Fe', '#fff'], [8900, CU, 'Cu', '#fff']].forEach(function (r, i) { var hh = +(r[0] * 100 / 9000).toFixed(1); b += rect(240 + i * 46, 244 - hh, 30, hh, r[1], EDGE, 2) +
      '<text x="' + (255 + i * 46) + '" y="238" text-anchor="middle" font-size="18" font-weight="800" fill="' + r[3] + '">' + r[2] + '</text>'; });
    s += cell(208, 130, 184, 170, b + line(228, 244, 372, 244, EDGE, 2), 'Chất khác: D khác', 'Other substance: other D', BLUE);
    /* 3: units */
    s += cell(8, 316, 184, 170, T(100, 370, '1 g/cm³', '1 g/cm³', { size: 22, weight: 800, fill: PURPLE }) + T(100, 406, '= 1000 kg/m³', '= 1000 kg/m³', { size: 20, weight: 800, fill: PURPLE }),
      'Đổi đơn vị: × 1000', 'Units: × 1000', GREEN);
    /* 4: cut in half */
    s += cell(208, 316, 184, 170, rect(240, 340, 120, 30, FE, EDGE, 3) + line(300, 332, 300, 378, RED, 3, '6 4') +
      rect(228, 392, 60, 30, FE, EDGE, 3) + rect(312, 392, 60, 30, FE, EDGE, 3), 'Cắt đôi: D giữ nguyên', 'Cut in half: D unchanged', GREEN);
    /* 5: measuring */
    s += cell(8, 502, 384, 150, pebble(110, 542, 26, 14) + scale(110, 556, '52 g', 130) +
      cylinder(260, 50, 584, 0.6, 70, { before: 50, inside: pebble(285, 574, 18, 10), noNumbers: true }) + arr(196, 560, 236, 560, MUTED, 4), 'Cân lấy m, nước dâng cho V', 'Weigh for m; rising water gives V', PURPLE);
    s += rect(70, 12, 260, 100, '#dbeafe', BLUE, 18) +
      T(200, 46, 'KHỐI LƯỢNG RIÊNG', 'DENSITY', { size: 22, weight: 800, fill: NAVY }) +
      T(200, 100, 'D = m/V', 'D = m/V', { size: 24, weight: 800, fill: NAVY });
    return s + '</svg>';
  })();


  /* Added 12/12/2026 (idea only from PhET "Density" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
  /* What-if after p-calc: the same 2 x 5 x 4 = 40 cm3 block, aluminium (2,7 g/cm3, 108 g) then copper (8,9 g/cm3).
   * Both blocks are drawn the same size (same V); the copper scale reads "? g", so 356 g is not shown. */
  var picSwapCopperQ = pic(
    T(200, 30, 'Cùng 40 cm³', 'Same 40 cm³', { size: 19, weight: 800, fill: INK }) +
    rect(40, 80, 100, 50, AL, EDGE, 4) + T(90, 111, '40 cm³', '40 cm³', { size: 18, weight: 800, fill: INK }) + scale(90, 130, '108 g', 150) +
    rect(260, 80, 100, 50, CU, EDGE, 4) + T(310, 111, '40 cm³', '40 cm³', { size: 18, weight: 800, fill: '#fff' }) + scale(310, 130, '? g', 150) +
    arr(160, 108, 240, 108, MUTED, 4) + T(200, 76, 'đổi chất', 'swap', { size: 18, weight: 800, fill: MUTED }) +
    T(90, 206, 'nhôm 2,7 g/cm³', 'aluminium 2.7 g/cm³', { size: 18, weight: 800, fill: INK }) +
    T(310, 206, 'đồng 8,9 g/cm³', 'copper 8.9 g/cm³', { size: 18, weight: 800, fill: CU }), 236);

  KL.registerLesson({
    id: 'p8-density',
    version: 5,
    minutes: 35,
    summary: q('Cái nồi nhôm nặng hơn cái đinh sắt, sao người ta vẫn nói “sắt nặng hơn nhôm”? Muốn so các chất nặng nhẹ cho công bằng thì làm thế nào?',
      'An aluminium pot is heavier than an iron nail, so why do people say "iron is heavier than aluminium"? How do we compare substances fairly?'),

    terms: [
      { vi: 'khối lượng riêng', en: 'density', note: q('khối lượng của một đơn vị thể tích chất đó', 'the mass of one unit of volume of a substance') },
      { vi: 'khối lượng', en: 'mass' },
      { vi: 'thể tích', en: 'volume' },
      { vi: 'ki-lô-gam trên mét khối (kg/m³)', en: 'kilograms per cubic metre (kg/m³)' },
      { vi: 'gam trên xăng-ti-mét khối (g/cm³)', en: 'grams per cubic centimetre (g/cm³)' },
      { vi: 'cân điện tử', en: 'electronic balance' },
      { vi: 'bình chia độ', en: 'measuring cylinder', note: q('còn gọi là ống đong', 'also called a graduated cylinder') },
      { vi: 'mi-li-lít (mL)', en: 'millilitre (mL)', note: q('1 mL = 1 cm³', '1 mL = 1 cm³') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Thực hành đo khối lượng riêng vật rắn và nước', en: 'Lab measuring density of solids and water' },
        url: 'https://www.youtube.com/watch?v=TagXl7JINFA' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Khái niệm, công thức và đơn vị khối lượng riêng', en: 'Density concept, formula, and units' },
        url: 'https://www.youtube.com/watch?v=5fakBxfbDGM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm hình thành công thức khối lượng riêng', en: 'Experiments deriving the density formula' },
        url: 'https://www.youtube.com/watch?v=0oY96KxHkM8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khối lượng riêng là gì (tiếng Anh)', 'What is density? (English)'),
        url: search('what is density science for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đo thể tích bằng nước dâng (tiếng Anh)', 'Measuring volume by water displacement (English)'),
        url: search('measuring volume by water displacement density') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Trong bếp, con cầm một cái đinh sắt nhỏ và một cái nồi nhôm to. Cái nồi nặng hơn hẳn. Thế mà người lớn vẫn hay nói “sắt nặng hơn nhôm”.',
          'In the kitchen you hold a small iron nail and a big aluminium pot. The pot is much heavier. Yet adults often say "iron is heavier than aluminium".'),
        figure: { svg: figHook,
          alt: q('Hai cái cân. Cân trái có cái đinh sắt nhỏ, chỉ 5 g. Cân phải có cái nồi nhôm to, chỉ 500 g.', 'Two scales. The left one holds a small iron nail and reads 5 g. The right one holds a big aluminium pot and reads 500 g.'),
          caption: q('Số liệu minh hoạ.', 'Illustrative numbers.') },
        prompt: q('Câu “sắt nặng hơn nhôm” có đúng không?', 'Is "iron is heavier than aluminium" true?'),
        options: [
          { text: q('Sai, vì cái nồi nhôm nặng hơn cái đinh sắt.', 'False, because the aluminium pot is heavier than the iron nail.') },
          { text: q('Đúng, nếu so hai miếng sắt và nhôm to bằng nhau.', 'True, if you compare pieces of iron and aluminium of the same size.') },
          { text: q('Đúng, vì vật bằng sắt nào cũng nặng hơn vật bằng nhôm.', 'True, because any iron object is heavier than any aluminium object.') }
        ],
        answer: 1,
        reveal: q('Câu ấy đúng, nhưng phải hiểu là so **hai miếng to bằng nhau**. Cùng 1 cm³, sắt nặng khoảng 7,8 g, còn nhôm chỉ khoảng 2,7 g. Cái nồi nặng hơn vì có nhiều nhôm hơn hẳn, chứ không phải nhôm nặng hơn sắt. Đại lượng dùng để so như vậy gọi là **khối lượng riêng**.',
          'It is true, but it means comparing **pieces of the same size**. For the same 1 cm³, iron has a mass of about 7.8 g and aluminium only about 2.7 g. The pot is heavier because it contains far more aluminium, not because aluminium is heavier than iron. The quantity used for this comparison is called **density**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Sáu khối kim loại sơn cùng một màu nên nhìn mắt thường không biết khối nào làm bằng gì. Con chọn một khối, đem **cân**, rồi **thả vào bình chia độ** đang có 50 mL nước. Từ khối lượng m và thể tích V, con thử đoán xem khối đó làm bằng chất gì.',
          'Six metal blocks are painted the same colour, so you cannot tell by eye what they are made of. Pick a block, **weigh** it, then **drop it into a measuring cylinder** holding 50 mL of water. From the mass m and the volume V, try to work out the substance.'),
        widget: 'p8-density/lab',
        tasks: [
          { id: 'measure', auto: true, text: q('Con thử đo một khối bằng cách cân trước rồi thả vào nước. Mực nước dâng thêm bao nhiêu mL?', 'Measure one block: weigh it first, then drop it in. By how many mL does the water rise?') },
          { id: 'equal-v', auto: true, text: q('Đo khối 1, 2 và 3. Ba khối có cùng thể tích không? Khối nào nặng nhất?', 'Measure blocks 1, 2 and 3. Do they have the same volume? Which one is heaviest?') },
          { id: 'same', auto: true, text: q('Tìm hai khối to nhỏ khác nhau nhưng có cùng D. Hai khối đó có làm bằng cùng một chất không?', 'Find two blocks of different sizes with the same D. Are they made of the same substance?') },
          { id: 'guess', auto: true, text: q('So D với bảng rồi đoán đúng chất của ít nhất 3 khối.', 'Compare D with the table and name the substance of at least 3 blocks correctly.') }
        ],
        phet: {
          sim: 'density', locale: 'vi',
          title: q('Mật độ (Khối lượng riêng)', 'Density'),
          task: q('Mở màn hình thứ ba (Mystery). Con đặt từng khối có chữ cái lên cân để đọc khối lượng, thả vào bể để xem thể tích nước dâng, tính D = m/V rồi so với bảng trong mô phỏng.',
            'Open the third screen (Mystery). Put each lettered block on the scale to read its mass, drop it in the pool to read the rise in volume, work out D = m/V and compare with the table in the sim.')
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, các khối sơn cùng màu nên mắt thường không phân biệt được. Vậy con số nào cho biết khối làm bằng chất gì? Ta cùng xét ba thỏi sắt to nhỏ khác nhau.',
            'In step 2 the blocks were painted the same colour, so your eyes could not tell them apart. So which number tells us the substance? Start with three iron bars of different sizes.') },
          { type: 'chain', title: q('Từ “nặng hơn” đến khối lượng riêng', 'From "heavier" to density'), items: [
            { svg: picSameSub,
              alt: q('Ba thỏi sắt trên ba cái cân. Thỏi 1 gồm 1 miếng 10 cm³, nặng 78 g. Thỏi 2 gồm 2 miếng, 20 cm³, nặng 156 g. Thỏi 3 gồm 3 miếng, 30 cm³, nặng 234 g.',
                'Three iron bars on three scales. Bar 1 is one 10 cm³ piece, 78 g. Bar 2 is two pieces, 20 cm³, 156 g. Bar 3 is three pieces, 30 cm³, 234 g.'),
              text: q('Cùng là sắt, thể tích gấp 2, gấp 3 thì khối lượng cũng gấp 2, gấp 3.', 'All iron: twice or three times the volume gives twice or three times the mass.') },
            { svg: picRatio,
              alt: q('78 g chia 10 cm³, 156 g chia 20 cm³, 234 g chia 30 cm³ đều bằng 7,8 g/cm³. Mỗi 1 cm³ sắt nặng 7,8 g.', '78 g over 10 cm³, 156 g over 20 cm³ and 234 g over 30 cm³ all equal 7.8 g/cm³. Each 1 cm³ of iron has a mass of 7.8 g.'),
              text: q('Lấy khối lượng chia cho thể tích, cả ba thỏi đều ra 7,8 g mỗi cm³, dù thỏi to hay nhỏ.', 'Divide mass by volume: all three bars give 7.8 g for each cm³, big bar or small.') },
            { svg: picDiffSub,
              alt: q('Ba miếng cùng 10 cm³ trên ba cái cân: nhôm 27 g (2,7 g/cm³), sắt 78 g (7,8 g/cm³), đồng 89 g (8,9 g/cm³).', 'Three pieces of the same 10 cm³ on three scales: aluminium 27 g (2.7 g/cm³), iron 78 g (7.8 g/cm³), copper 89 g (8.9 g/cm³).'),
              text: q('Cùng 10 cm³, nhôm 27 g, sắt 78 g, đồng 89 g. Chất khác nhau thì tỉ số m : V khác nhau.', 'The same 10 cm³: aluminium 27 g, iron 78 g, copper 89 g. Different substances give different ratios m : V.') },
            { svg: picFormula,
              alt: q('Công thức D = m/V. D là khối lượng riêng, m là khối lượng, V là thể tích. Đơn vị kg/m³ hoặc g/cm³.', 'The formula D = m/V. D is density, m is mass, V is volume. Units kg/m³ or g/cm³.'),
              text: q('Tỉ số đó là **khối lượng riêng**, tức khối lượng của một đơn vị thể tích chất đó. **D = m/V**.', 'That ratio is the **density** of the substance: the mass of one unit of volume of it. **D = m/V**.') }
          ] },
          { type: 'check', question: { id: 'c-same', type: 'mcq',
            prompt: q('Khối A nặng 54 g, thể tích 20 cm³. Khối B nặng 135 g, thể tích 50 cm³. Hai khối có thể làm bằng cùng một chất không?',
              'Block A has a mass of 54 g and a volume of 20 cm³. Block B has 135 g and 50 cm³. Could the two blocks be made of the same substance?'),
            options: [
              { text: q('Có, vì cả hai đều có D = 2,7 g/cm³', 'Yes, because both have D = 2.7 g/cm³'), correct: true,
                feedback: q('Chính xác. 54 : 20 = 2,7 và 135 : 50 = 2,7. Cùng D nên rất có thể hai khối làm bằng cùng một chất (ở đây là nhôm).', 'Right. 54 / 20 = 2.7 and 135 / 50 = 2.7. The same D, so very likely the same substance (here aluminium).') },
              { text: q('Không, vì khối B nặng hơn khối A nhiều', 'No, because block B is much heavier than block A'),
                feedback: q('Khối B nặng hơn chỉ vì to hơn. Muốn biết chất gì thì con chia m cho V, cả hai đều ra 2,7 g/cm³.', 'B is heavier because B is bigger. To identify the substance, divide m by V: both give 2.7 g/cm³.') },
              { text: q('Không biết được, phải xem màu của hai khối', 'You cannot tell; you must look at their colours'),
                feedback: q('Màu có thể bị sơn che mất, giống sáu khối ở bước 2. Chỉ cần m và V là đủ để tính D rồi so sánh.', 'Paint can hide the colour, like the six blocks in step 2. The numbers m and V are enough to work out D and compare.') }
            ],
            explain: q('Muốn biết hai vật có cùng chất hay không, con so khối lượng riêng D = m/V, chứ không chỉ so khối lượng.', 'To check whether two objects are the same substance, compare their densities D = m/V, not their masses alone.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cắt đôi thanh sắt thì khối lượng riêng giảm một nửa.”** Sai. Khối lượng giảm một nửa, nhưng thể tích cũng giảm một nửa, nên m/V vẫn là 7,8 g/cm³.',
            '**"Cut an iron bar in half and its density halves."** Wrong. The mass halves, but so does the volume, so m/V is still 7.8 g/cm³.') },
          { type: 'figure', svg: picCut,
            alt: q('Thanh sắt 40 cm³ nặng 312 g, D = 312/40 = 7,8 g/cm³. Cắt đôi được hai thanh, mỗi thanh 20 cm³ nặng 156 g, D vẫn là 7,8 g/cm³.',
              'An iron bar of 40 cm³ and 312 g, D = 312/40 = 7.8 g/cm³. Cut in half: two bars of 20 cm³ and 156 g each, D still 7.8 g/cm³.') },
          { type: 'callout', kind: 'myth', text: q('**“Vật to hơn, nặng hơn thì khối lượng riêng lớn hơn.”** Sai. Cái nồi nhôm có **khối lượng** lớn vì làm từ nhiều nhôm. **Khối lượng riêng** là đặc trưng của chất, không phụ thuộc vật to hay nhỏ.',
            '**"A bigger, heavier object has a bigger density."** Wrong. The aluminium pot has a large **mass** because it contains a lot of aluminium. **Density** belongs to the substance and does not depend on the size of the object.') },
          { type: 'chain', title: q('Vì sao 1 g/cm³ = 1000 kg/m³?', 'Why is 1 g/cm³ = 1000 kg/m³?'), items: [
            { svg: picM3,
              alt: q('Một khối nước 1 m³, mỗi cạnh 100 cm. 1 cm³ nước nặng 1 g. 1 m³ = 1 000 000 cm³, nên nặng 1 000 000 g = 1000 kg.', 'A 1 m³ block of water, each edge 100 cm. 1 cm³ of water has a mass of 1 g. 1 m³ = 1 000 000 cm³, so its mass is 1 000 000 g = 1000 kg.'),
              text: q('1 m³ = 1 000 000 cm³. Mỗi cm³ nước nặng 1 g, nên 1 m³ nước nặng 1000 kg.', '1 m³ = 1 000 000 cm³. Each cm³ of water has a mass of 1 g, so 1 m³ of water has 1000 kg.') },
            { svg: picConvertD,
              alt: q('Từ g/cm³ sang kg/m³: nhân 1000. Từ kg/m³ sang g/cm³: chia 1000. 1 g/cm³ = 1000 kg/m³; 7,8 g/cm³ = 7800 kg/m³.', 'From g/cm³ to kg/m³: multiply by 1000. From kg/m³ to g/cm³: divide by 1000. 1 g/cm³ = 1000 kg/m³; 7.8 g/cm³ = 7800 kg/m³.'),
              text: q('Vậy 1 g/cm³ = 1000 kg/m³. Đổi sang kg/m³ thì **nhân 1000**, nên sắt 7,8 g/cm³ = 7800 kg/m³.', 'So 1 g/cm³ = 1000 kg/m³. To get kg/m³, **multiply by 1000**: iron 7.8 g/cm³ = 7800 kg/m³.') },
            { svg: picBars,
              alt: q('Biểu đồ cột vẽ đúng tỉ lệ, đơn vị kg/m³: dầu ăn khoảng 800, nước 1000, nhôm 2700, sắt 7800, đồng 8900.', 'Bar chart drawn to scale, in kg/m³: cooking oil about 800, water 1000, aluminium 2700, iron 7800, copper 8900.'),
              text: q('Bảng khối lượng riêng cho biết chất nào “nặng hơn” khi cùng thể tích, như sắt 7800 kg/m³, còn nhôm chỉ 2700 kg/m³.', 'A density table shows which substance is "heavier" for the same volume: iron 7800 kg/m³, aluminium only 2700 kg/m³.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Khi đổi từ g/cm³ sang kg/m³, con số phải **lớn lên 1000 lần**, dễ nhớ nhất là mốc của nước 1 g/cm³ = 1000 kg/m³. Với chất lỏng, ta còn dùng g/mL vì 1 mL = 1 cm³.',
            'Check yourself: going from g/cm³ to kg/m³, the number must get **1000 times bigger**. Remember water: 1 g/cm³ = 1000 kg/m³. For liquids we also use g/mL, because 1 mL = 1 cm³.') },
          { type: 'check', question: { id: 'c-units', type: 'mcq',
            prompt: q('Dầu ăn có khối lượng riêng khoảng 0,8 g/cm³. Đổi ra kg/m³ thì được bao nhiêu?', 'Cooking oil has a density of about 0.8 g/cm³. What is that in kg/m³?'),
            options: [
              { text: q('Khoảng 800 kg/m³', 'About 800 kg/m³'), correct: true,
                feedback: q('Đúng rồi, 0,8 × 1000 = 800, nhỏ hơn nước (1000 kg/m³) một chút.', 'Right: 0.8 × 1000 = 800. A little less than water (1000 kg/m³).') },
              { text: q('Khoảng 0,0008 kg/m³', 'About 0.0008 kg/m³'),
                feedback: q('Con vừa chia cho 1000 rồi. Đổi sang kg/m³ thì con số phải lớn lên, vì 1 m³ chứa rất nhiều cm³.', 'You divided by 1000. In kg/m³ the number must get bigger, because 1 m³ holds a huge number of cm³.') },
              { text: q('Khoảng 80 kg/m³', 'About 80 kg/m³'),
                feedback: q('Con mới nhân 100 thôi. Vì 1 m³ = 1 000 000 cm³ và 1 kg = 1000 g, nên phải nhân với 1000.', 'You multiplied by only 100. 1 m³ = 1 000 000 cm³ and 1 kg = 1000 g, so the factor is 1000.') }
            ],
            explain: q('Đổi từ g/cm³ sang kg/m³ thì nhân 1000, từ kg/m³ sang g/cm³ thì chia 1000.', 'From g/cm³ to kg/m³: multiply by 1000. From kg/m³ to g/cm³: divide by 1000.') } },
          { type: 'chain', title: q('Đo khối lượng riêng của một hòn sỏi', 'Measuring the density of a pebble'), items: [
            { svg: picWeigh,
              alt: q('Hòn sỏi trên cân điện tử, cân chỉ 52 g. Cân khi sỏi còn khô.', 'A pebble on an electronic balance reading 52 g. Weigh it while it is dry.'),
              text: q('Bước 1: dùng cân để đo khối lượng m. Cân trước khi thả vào nước, vì sỏi ướt sẽ nặng thêm.', 'Step 1: use a balance to measure the mass m. Weigh before it goes in the water, because a wet pebble weighs more.') },
            { svg: picCyl,
              alt: q('Hai bình chia độ. Bình trái có 50 mL nước. Bình phải có hòn sỏi chìm hẳn, nước dâng lên 70 mL. V = 70 − 50 = 20 cm³.', 'Two measuring cylinders. The left one holds 50 mL of water. In the right one the pebble is fully under water and the level is 70 mL. V = 70 − 50 = 20 cm³.'),
              text: q('Bước 2: đọc mực nước đầu (50 mL), thả sỏi chìm hẳn rồi đọc lại (70 mL). Phần dâng 20 cm³ là V.', 'Step 2: read the water first (50 mL), sink the pebble fully and read again (70 mL). The rise, 20 cm³, is V.') },
            { svg: picCalc,
              alt: q('D = m/V = 52/20 = 2,6 g/cm³ = 2600 kg/m³.', 'D = m/V = 52/20 = 2.6 g/cm³ = 2600 kg/m³.'),
              text: q('Bước 3: D = 52 : 20 = 2,6 g/cm³ = 2600 kg/m³. Vật hình hộp thì V = dài × rộng × cao.', 'Step 3: D = 52 / 20 = 2.6 g/cm³ = 2600 kg/m³. For a box shape, V = length × width × height.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Cách đo thể tích bằng nước dâng chỉ đúng với vật **chìm hẳn** và **không thấm nước**. Vật nổi như gỗ, xốp, hay vật thấm nước như bọt biển cần cách khác. Các số trong bài là số minh hoạ, đã làm tròn.',
            'Measuring volume by the rise of water only works for objects that **sink completely** and **do not soak up water**. Floating things like wood or foam, or spongy things, need another method. The numbers in this lesson are illustrative and rounded.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: KHỐI LƯỢNG RIÊNG, D = m/V ở trên cùng. Năm ô: cùng chất thì cùng D (ba thỏi sắt to nhỏ); chất khác thì D khác (cột nhôm, sắt, đồng); 1 g/cm³ = 1000 kg/m³; cắt đôi thì D giữ nguyên; đo bằng cân và nước dâng trong bình chia độ.',
            'Diagram: DENSITY, D = m/V at the top. Five boxes: same substance, same D (three iron bars of different sizes); different substance, different D (bars for aluminium, iron, copper); 1 g/cm³ = 1000 kg/m³; cutting in half keeps D; measure with a balance and the rise of water in a measuring cylinder.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picFormula, alt: q('D = m/V.', 'D = m/V.'), text: q('Khối lượng riêng D = m/V là khối lượng một đơn vị thể tích.', 'Density D = m/V: the mass of one unit of volume.') },
          { svg: picSameSub, alt: q('Ba thỏi sắt to nhỏ khác nhau đều có D = 7,8 g/cm³.', 'Three iron bars of different sizes all have D = 7.8 g/cm³.'), text: q('Cùng một chất thì D như nhau, dù vật to hay nhỏ.', 'The same substance has the same D, big object or small.') },
          { svg: picDiffSub, alt: q('Cùng 10 cm³: nhôm 27 g, sắt 78 g, đồng 89 g.', 'Same 10 cm³: aluminium 27 g, iron 78 g, copper 89 g.'), text: q('Chất khác nhau thì D khác nhau, như đồng > sắt > nhôm.', 'Different substances have different D: copper > iron > aluminium.') },
          { svg: picConvertD, alt: q('g/cm³ nhân 1000 ra kg/m³.', 'g/cm³ times 1000 gives kg/m³.'), text: q('1 g/cm³ = 1000 kg/m³, và 1 mL = 1 cm³.', '1 g/cm³ = 1000 kg/m³, and 1 mL = 1 cm³.') },
          { svg: picCyl, alt: q('Nước dâng từ 50 mL lên 70 mL: V = 20 cm³.', 'Water rises from 50 mL to 70 mL: V = 20 cm³.'), text: q('Đo D: cân lấy m, nước dâng trong bình chia độ cho V.', 'To measure D: weigh for m, the water rise in a cylinder gives V.') }
        ],
        links: [
          { lesson: 'p7-speed', note: q('Ở lớp 7, tốc độ v = s/t là quãng đường trong một đơn vị thời gian. Khối lượng riêng D = m/V là khối lượng trong một đơn vị thể tích. Cả hai đều chia để đưa về “một đơn vị” rồi mới so cho công bằng.',
            'In grade 7, speed v = s/t is the distance in one unit of time. Density D = m/V is the mass in one unit of volume. Both divide to bring things to "one unit" before comparing fairly.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-meaning', type: 'mcq', kind: 'explain',
            prompt: q('Nói “khối lượng riêng của nhôm là 2700 kg/m³” nghĩa là gì?', 'What does "the density of aluminium is 2700 kg/m³" mean?'),
            options: [
              { text: q('1 m³ nhôm có khối lượng 2700 kg', '1 m³ of aluminium has a mass of 2700 kg'), correct: true,
                feedback: q('Đúng. Khối lượng riêng là khối lượng của một đơn vị thể tích, ở đây là 1 m³.', 'Right. Density is the mass of one unit of volume, here 1 m³.') },
              { text: q('Mọi vật bằng nhôm đều nặng 2700 kg', 'Every aluminium object has a mass of 2700 kg'),
                feedback: q('Không phải đâu, cái thìa nhôm chỉ nặng vài chục gam thôi. Khối lượng của vật còn tuỳ to hay nhỏ, còn 2700 kg chỉ ứng với 1 m³.', 'An aluminium spoon has a mass of a few tens of grams. An object\'s mass depends on its size; 2700 kg goes with 1 m³ only.') },
              { text: q('1 kg nhôm chiếm thể tích 2700 m³', '1 kg of aluminium takes up 2700 m³'),
                feedback: q('Con bị đảo ngược rồi. 2700 kg/m³ là số kg trong 1 m³, chứ không phải số m³ trong 1 kg.', 'You turned the ratio upside down. 2700 kg/m³ is the kilograms in 1 m³, not the cubic metres in 1 kg.') }
            ],
            explain: q('Đọc đơn vị kg/m³ là “số ki-lô-gam trong mỗi mét khối”. Đơn vị cho biết ý nghĩa của con số.', 'Read kg/m³ as "kilograms in each cubic metre". The unit tells you what the number means.') },

          { id: 'p-cut', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu cưa một khối đồng thành 3 phần bằng nhau thì khối lượng riêng của mỗi phần thay đổi thế nào?', 'If you saw a copper block into 3 equal parts, what happens to the density of each part?'),
            options: [
              { text: q('Bằng khối lượng riêng của khối ban đầu', 'It equals the density of the original block'), correct: true,
                feedback: q('Chính xác. Mỗi phần có khối lượng bằng 1/3 và thể tích cũng bằng 1/3, nên m/V không đổi. Vẫn là đồng thì vẫn là 8900 kg/m³.', 'Each part has 1/3 of the mass and 1/3 of the volume, so m/V is unchanged. Still copper, still 8900 kg/m³.') },
              { text: q('Chỉ còn 1/3 khối lượng riêng ban đầu', 'It drops to 1/3 of the original density'),
                feedback: q('Con đang nhầm khối lượng với khối lượng riêng rồi. Khối lượng giảm còn 1/3, nhưng thể tích cũng giảm còn 1/3.', 'This mixes up mass and density. The mass drops to 1/3, but so does the volume.') },
              { text: q('Gấp 3 lần, vì miếng nhỏ thì đặc hơn', 'It triples, because small pieces are more compact'),
                feedback: q('Cưa ra không nén chất chặt lại. Chất vẫn là đồng như cũ nên mỗi cm³ vẫn nặng như trước.', 'Sawing does not squeeze the metal. It is the same copper, so each cm³ has the same mass as before.') }
            ],
            explain: q('Khối lượng riêng là đặc trưng của chất. Cắt, cưa hay đổi hình dạng vật đều không làm đổi D.', 'Density belongs to the substance. Cutting, sawing or reshaping an object does not change D.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam nói: “Túi bông 1 kg to hơn cục sắt 1 kg nhiều, nên bông có khối lượng riêng lớn hơn sắt.” Nam sai ở đâu?', 'Nam says: "A 1 kg bag of cotton is much bigger than a 1 kg lump of iron, so cotton has a bigger density than iron." Where is Nam wrong?'),
            options: [
              { text: q('Cùng khối lượng, vật nào to hơn thì D nhỏ hơn', 'For the same mass, the bigger object has the smaller D'), correct: true,
                feedback: q('Đúng vậy. Vì D = m/V, cùng m = 1 kg mà V của bông lớn hơn, nên D của bông nhỏ hơn nhiều.', 'Right. D = m/V: the same m = 1 kg, but cotton has a much bigger V, so its D is much smaller.') },
              { text: q('Sai ở chỗ cục sắt 1 kg nặng hơn túi bông 1 kg', 'His mistake: the 1 kg of iron is heavier than the 1 kg of cotton'),
                feedback: q('Cả hai cùng 1 kg nên nặng như nhau. Sắt chỉ chiếm ít chỗ hơn vì khối lượng riêng lớn hơn.', 'Both are 1 kg, so they have the same mass. Iron just takes up less space because its density is bigger.') },
              { text: q('Nam không sai, vật to hơn thì D lớn hơn', 'Nam is right: a bigger object has a bigger D'),
                feedback: q('Vật to hơn không có nghĩa là mỗi cm³ nặng hơn. Con nhớ ba thỏi sắt to nhỏ khác nhau vẫn có cùng D chứ.', 'A bigger object is not heavier per cm³. Remember the three iron bars of different sizes with the same D.') }
            ],
            explain: q('Với cùng khối lượng, chất có D nhỏ chiếm thể tích lớn. Đừng nhầm “to” với “có khối lượng riêng lớn”.', 'For the same mass, a substance with small D takes up a large volume. Do not confuse "big" with "dense".') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Cắt đôi một thanh nhôm. Mỗi đại lượng sau của một nửa thanh thay đổi thế nào?', 'Cut an aluminium bar in half. How does each quantity of one half change?'),
            buckets: [
              { id: 'half', label: q('Giảm một nửa', 'Halves') },
              { id: 'same', label: q('Giữ nguyên', 'Stays the same') }
            ],
            items: [
              { text: q('Khối lượng', 'Mass'), bucket: 'half', feedback: q('Một nửa thanh chỉ có một nửa lượng nhôm, nên khối lượng giảm một nửa.', 'Half the bar has half the aluminium, so the mass halves.') },
              { text: q('Thể tích', 'Volume'), bucket: 'half', feedback: q('Một nửa thanh chiếm một nửa chỗ, nên thể tích giảm một nửa.', 'Half the bar takes up half the space, so the volume halves.') },
              { text: q('Khối lượng riêng', 'Density'), bucket: 'same', feedback: q('m và V cùng giảm một nửa nên m/V giữ nguyên 2700 kg/m³.', 'm and V both halve, so m/V stays at 2700 kg/m³.') },
              { text: q('Chất làm nên thanh', 'The substance the bar is made of'), bucket: 'same', feedback: q('Cắt đôi không làm nhôm biến thành chất khác, vẫn là nhôm.', 'Cutting does not turn aluminium into anything else. It is still aluminium.') },
              { text: q('Khối lượng của mỗi cm³ nhôm', 'The mass of each cm³ of aluminium'), bucket: 'same', feedback: q('Mỗi cm³ nhôm vẫn nặng 2,7 g, đó chính là khối lượng riêng.', 'Each cm³ of aluminium still has 2.7 g; that is exactly the density.') }
            ],
            explain: q('Cắt vật làm đổi m và V của vật, nhưng không đổi D của chất.', 'Cutting changes the m and V of the object, but not the D of the substance.') },

          { id: 'p-calc', type: 'numeric', kind: 'compute',
            prompt: q('Một khối kim loại hình hộp có các cạnh 2 cm, 5 cm, 4 cm và nặng 108 g. Khối lượng riêng của khối đó là bao nhiêu kg/m³?', 'A metal box-shaped block has edges of 2 cm, 5 cm and 4 cm and a mass of 108 g. What is its density in kg/m³?'),
            answer: 2700, tolerance: 1, unit: q('kg/m³', 'kg/m³'),
            commonErrors: [
              { value: 2.7, feedback: q('2,7 là D theo đơn vị g/cm³. Đề hỏi kg/m³ nên con nhớ nhân thêm 1000 nhé.', '2.7 is D in g/cm³. The question asks for kg/m³, so multiply by 1000.') },
              { value: 0.37, feedback: q('Con lấy nhầm thể tích chia cho khối lượng (40 : 108) rồi. Khối lượng riêng phải là m chia V.', 'You divided volume by mass (40 / 108). Density is m divided by V.') },
              { value: 0.0027, feedback: q('Con chia 2,7 cho 1000 mất rồi. Đổi sang kg/m³ thì phải nhân 1000 để con số lớn lên.', 'You divided 2.7 by 1000. Going to kg/m³ means multiplying by 1000, so the number gets bigger.') },
              { value: 4320, feedback: q('Con lại nhân m với V rồi. Khối lượng riêng là m chia cho V cơ mà.', 'You multiplied m by V. Density is m divided by V.') }
            ],
            wrongFeedback: q('Con tính thể tích trước: V = 2 × 5 × 4, rồi tính D = m : V (g/cm³) và nhân 1000 để đổi ra kg/m³.', 'First find the volume: V = 2 × 5 × 4. Then D = m / V (g/cm³), and multiply by 1000 for kg/m³.'),
            explain: q('V = 2 × 5 × 4 = 40 cm³. D = 108 : 40 = 2,7 g/cm³ = 2700 kg/m³, đúng bằng khối lượng riêng của nhôm.', 'V = 2 × 5 × 4 = 40 cm³. D = 108 / 40 = 2.7 g/cm³ = 2700 kg/m³, exactly the density of aluminium.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước đo khối lượng riêng của một hòn sỏi theo đúng thứ tự.', 'Put the steps for measuring the density of a pebble in the right order.'),
            items: [
              { text: q('Cân hòn sỏi khô, ghi khối lượng m', 'Weigh the dry pebble and write down m') },
              { text: q('Đổ nước vào bình chia độ, đọc V₁', 'Pour water into the measuring cylinder and read V₁') },
              { text: q('Thả sỏi chìm hẳn vào nước, đọc V₂', 'Sink the pebble fully and read V₂') },
              { text: q('Tính thể tích sỏi V = V₂ − V₁', 'Work out the pebble volume V = V₂ − V₁') },
              { text: q('Tính D = m/V', 'Work out D = m/V') }
            ],
            wrongFeedback: q('Con nhớ cân khi sỏi còn khô, vì nước bám vào sẽ làm cân nặng hơn. Phải có V₁ và V₂ mới tìm được V, rồi có cả m và V mới tính được D.', 'Weigh while the pebble is dry, because clinging water adds to the reading. You need V₁ and V₂ to get V, and both m and V to get D.'),
            explain: q('Thứ tự đúng là: cân sỏi khô → đọc mực nước đầu → thả chìm rồi đọc lại → lấy hiệu → chia m cho V.', 'Order: weigh (dry) → read the water before → sink it, read after → take the difference → divide m by V.') },

          { id: 'p-same-mass', type: 'mcq', kind: 'predict',
            prompt: q('Một khối nhôm và một khối sắt cùng nặng 1 kg. Khối nào to hơn?', 'An aluminium block and an iron block both have a mass of 1 kg. Which one is bigger?'),
            options: [
              { text: q('Khối nhôm, vì D của nhôm nhỏ hơn', 'The aluminium block, because aluminium has a smaller D'), correct: true,
                feedback: q('Đúng rồi. Vì V = m/D nên cùng m, D nhỏ thì V lớn, khối nhôm to gần gấp 3 lần khối sắt (7800 : 2700 ≈ 2,9).', 'V = m/D. For the same m, a smaller D gives a bigger V: the aluminium block is almost 3 times the size (7800 / 2700 ≈ 2.9).') },
              { text: q('Khối sắt, vì sắt nặng hơn nhôm', 'The iron block, because iron is heavier'),
                feedback: q('“Sắt nặng hơn” nghĩa là mỗi cm³ sắt nặng hơn. Vì vậy chỉ cần ít cm³ sắt là đủ 1 kg, nên khối sắt nhỏ hơn.', '"Iron is heavier" means each cm³ of iron has more mass. So fewer cm³ of iron make up 1 kg, and the iron block is smaller.') },
              { text: q('Bằng nhau, vì hai khối cùng nặng 1 kg', 'The same, because both have a mass of 1 kg'),
                feedback: q('Cùng khối lượng chưa chắc cùng thể tích. Muốn biết thể tích, con chia khối lượng cho khối lượng riêng của từng chất.', 'The same mass does not mean the same volume. To find the volume, divide the mass by each substance\'s density.') }
            ],
            explain: q('Từ D = m/V suy ra V = m/D, nên cùng khối lượng thì chất có D nhỏ sẽ chiếm nhiều chỗ hơn.', 'From D = m/V we get V = m/D: for the same mass, the substance with smaller D takes up more space.') },

          /* Added 12/12/2026 (idea only from PhET "Density" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
          { id: 'p8-den-whatif-swap-copper', type: 'mcq', kind: 'what-if',
            prompt: q('Khối hộp 40 cm³ bằng nhôm (D = 2,7 g/cm³) nặng 108 g. Nếu giữ thể tích 40 cm³ nhưng đổi sang đồng (D = 8,9 g/cm³), khối mới nặng bao nhiêu gam?', 'A 40 cm³ aluminium block (D = 2.7 g/cm³) has mass 108 g. If the same 40 cm³ block is made of copper (D = 8.9 g/cm³), what is its new mass in grams?'),
            figure: { svg: picSwapCopperQ, alt: q('Khối nhôm 40 cm³ nặng 108 g bên trái, mũi tên đổi sang khối đồng cùng thể tích 40 cm³ có dấu hỏi khối lượng bên phải.', 'A 40 cm³ aluminium block of 108 g on the left, arrow to a 40 cm³ copper block with a question mark for mass on the right.') },
            options: [
              { text: q('356 g', '356 g'), correct: true,
                feedback: q('Đúng! Ta áp dụng m = D · V = 8,9 · 40 = 356 g (nặng hơn gấp ba lần khối nhôm cùng thể tích).', 'Right! Using m = D · V = 8.9 × 40 = 356 g (more than three times heavier than the aluminium block).') },
              { text: q('108 g', '108 g'),
                feedback: q('Cùng thể tích 40 cm³ nhưng đồng có khối lượng riêng lớn hơn nhôm nhiều nên khối đồng phải nặng hơn 108 g.', 'Same 40 cm³ volume, but copper is much denser than aluminium, so the copper block must be heavier than 108 g.') },
              { text: q('khoảng 4,5 g', 'about 4.5 g'),
                feedback: q('Con đang lấy 40 : 8,9 ≈ 4,5. Muốn tìm khối lượng phải nhân m = D · V, không chia V cho D.', 'You divided 40 / 8.9 ≈ 4.5. To find mass, multiply m = D · V instead of dividing V by D.') }
            ],
            explain: q('Từ công thức D = m/V suy ra m = D · V = 8,9 · 40 = 356 g.', 'From D = m/V we get m = D · V = 8.9 × 40 = 356 g.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Khối lượng riêng giúp chọn vật liệu, kiểm tra hàng giả và tính khối lượng mà không cần cân. Con vận dụng điều vừa học để trả lời nhé.',
          'Density helps people choose materials, spot fakes and work out masses without weighing. Use what you have just learned.'),
        questions: [
          { id: 'a-ring', type: 'mcq', kind: 'real-world',
            prompt: q('Một chiếc nhẫn được quảng cáo là vàng nguyên chất, đo được m = 21 g và V = 2 cm³. Biết vàng là 19,3 g/cm³, bạc là 10,5 g/cm³. Nhẫn đó có phải vàng nguyên chất không?',
              'A ring is sold as pure gold. Measurements give m = 21 g and V = 2 cm³. Table: gold 19.3 g/cm³, silver 10.5 g/cm³. Is the ring pure gold?'),
            options: [
              { text: q('Không, vì D của nhẫn chỉ là 10,5 g/cm³', 'No, because the ring has D of only 10.5 g/cm³'), correct: true,
                feedback: q('D = 21 : 2 = 10,5 g/cm³, khớp với bạc chứ không phải vàng (19,3). Nhẫn vàng thật cùng 2 cm³ phải nặng khoảng 38,6 g.', 'D = 21 / 2 = 10.5 g/cm³, which matches silver, not gold (19.3). A real gold ring of 2 cm³ would have about 38.6 g.') },
              { text: q('Có, vì 21 g là một chiếc nhẫn khá nặng', 'Yes, because 21 g is quite a heavy ring'),
                feedback: q('Chỉ nhìn nặng hay nhẹ chưa biết được làm bằng chất gì. Con phải chia khối lượng cho thể tích rồi so với bảng.', 'Heavy or light does not tell you the substance. Divide mass by volume and compare with the table.') },
              { text: q('Chưa biết, vì nhẫn nhỏ quá nên không có D', 'Cannot tell, because a ring is too small to have a D'),
                feedback: q('Vật nhỏ đến đâu cũng có khối lượng riêng, vì D là của chất. Chỉ là đo V của vật nhỏ cần dụng cụ chính xác.', 'Any object, however small, has a density, because D belongs to the substance. Measuring a small V just needs a precise tool.') }
            ],
            explain: q('Khối lượng riêng giúp nhận biết chất, con chỉ cần tính D = m/V rồi so với bảng khối lượng riêng.', 'Density identifies substances: work out D = m/V and compare with a density table.') },

          { id: 'a-bottle', type: 'mcq', kind: 'real-world',
            prompt: q('Hai chai giống hệt nhau, mỗi chai chứa 1 lít. Một chai đầy nước, một chai đầy dầu ăn. Chai nào nặng hơn?', 'Two identical bottles each hold 1 litre. One is full of water, the other full of cooking oil. Which is heavier?'),
            options: [
              { text: q('Chai nước, vì D của nước lớn hơn', 'The water bottle, because water has a bigger D'), correct: true,
                feedback: q('Chuẩn rồi. 1 lít = 1000 cm³, nên nước nặng khoảng 1000 g, còn dầu ăn chỉ khoảng 800 g (0,8 g/cm³).', '1 litre = 1000 cm³. Water gives about 1000 g, cooking oil only about 800 g (0.8 g/cm³).') },
              { text: q('Chai dầu, vì dầu ăn sánh và đặc hơn nước', 'The oil bottle, because oil is thicker than water'),
                feedback: q('Dầu chảy chậm hơn nước, nhưng chảy chậm không có nghĩa là nặng hơn. Mỗi cm³ dầu ăn nhẹ hơn mỗi cm³ nước.', 'Oil flows more slowly than water, but flowing slowly does not mean heavier. Each cm³ of cooking oil has less mass than each cm³ of water.') },
              { text: q('Bằng nhau, vì cùng là 1 lít chất lỏng', 'The same, because both are 1 litre of liquid'),
                feedback: q('Cùng thể tích nhưng khác chất thì khối lượng khác nhau, như nhôm, sắt và đồng cùng 10 cm³.', 'The same volume of different substances gives different masses, like aluminium, iron and copper of the same 10 cm³.') }
            ],
            explain: q('Cùng thể tích, chất nào có khối lượng riêng lớn hơn thì nặng hơn, vì m = D × V.', 'For the same volume, the substance with the bigger density is heavier: m = D × V.') },

          { id: 'a-tank', type: 'numeric', kind: 'compute',
            prompt: q('Một bể cá hình hộp dài 50 cm, rộng 30 cm, cao 40 cm, chứa đầy nước. Nước trong bể nặng bao nhiêu ki-lô-gam?', 'A box-shaped fish tank is 50 cm long, 30 cm wide and 40 cm high, full of water. What is the mass of the water in kilograms?'),
            answer: 60, tolerance: 0.01, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 60000, feedback: q('60 000 là số gam (mỗi cm³ nước nặng 1 g). Đổi ra ki-lô-gam thì con chia 1000.', '60 000 is the number of grams (1 g per cm³ of water). In kilograms, divide by 1000.') },
              { value: 60000000, feedback: q('Con đã nhân 60 000 cm³ với 1000 kg/m³ mà chưa đổi cm³ ra m³. 60 000 cm³ = 0,06 m³.', 'You multiplied 60 000 cm³ by 1000 kg/m³ without changing cm³ into m³. 60 000 cm³ = 0.06 m³.') },
              { value: 120, feedback: q('Con cộng ba cạnh rồi nhân với 1 mất rồi. Thể tích hình hộp là dài × rộng × cao.', 'You added the three edges. The volume of a box is length × width × height.') }
            ],
            wrongFeedback: q('Con tính thể tích theo cm³ trước, biết mỗi cm³ nước nặng 1 g, cuối cùng đổi gam ra ki-lô-gam.', 'Work out the volume in cm³ first, then use: each cm³ of water has 1 g. Finally convert grams to kilograms.'),
            explain: q('V = 50 × 30 × 40 = 60 000 cm³ = 0,06 m³. m = D × V = 1000 kg/m³ × 0,06 m³ = 60 kg (hoặc 60 000 g).', 'V = 50 × 30 × 40 = 60 000 cm³ = 0.06 m³. m = D × V = 1000 kg/m³ × 0.06 m³ = 60 kg (or 60 000 g).') },

          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: {
              svg: pic(
                rect(14, 14, 372, 160, '#dbeafe', BLUE, 12) +
                T(200, 46, 'Tốc độ (Lớp 7)', 'Speed (Grade 7)', { size: 22, weight: 800, fill: NAVY }) +
                T(200, 102, 'v = s / t', 'v = s / t', { size: 26, weight: 800, fill: BLUE }) +
                T(200, 136, 'đưa về 1 giây', 'per 1 second', { size: 22, weight: 700, fill: INK }) +
                arr(200, 180, 200, 210, MUTED, 4) +
                rect(14, 216, 372, 160, '#dcfce7', GREEN, 12) +
                T(200, 248, 'Khối lượng riêng (Lớp 8)', 'Density (Grade 8)', { size: 22, weight: 800, fill: GREEN }) +
                T(200, 304, 'D = m / V', 'D = m / V', { size: 26, weight: 800, fill: GREEN }) +
                T(200, 338, 'đưa về 1 đơn vị thể tích', 'per 1 unit of volume', { size: 22, weight: 700, fill: INK }) +
                T(200, 414, 'Cùng một cách so sánh:', 'The same idea:', { size: 22, weight: 800, fill: PURPLE }) +
                T(200, 462, 'chia để đưa về 1 đơn vị', 'divide to get per 1 unit', { size: 22, weight: 800, fill: PURPLE }), 500),
              alt: q('Sơ đồ nối Tốc độ (v = s/t, đưa về 1 giây) với Khối lượng riêng (D = m/V, đưa về 1 đơn vị thể tích).', 'Diagram linking Speed (v = s/t, per 1 second) to Density (D = m/V, per 1 unit of volume).')
            },
            prompt: q('Ở bài Tốc độ, muốn so ai nhanh hơn ta đưa về cùng 1 giây. Muốn so chất nào “nặng hơn”, ta đưa về cái gì?', 'In the Speed lesson, to compare who is faster we bring both to 1 second. To compare which substance is "heavier", what do we bring them to?'),
            options: [
              { text: q('Cùng một đơn vị thể tích, như 1 cm³', 'The same unit of volume, such as 1 cm³'), correct: true,
                feedback: q('Đúng. Khối lượng trong 1 cm³ (hay 1 m³) chính là khối lượng riêng, giống như quãng đường trong 1 giây là tốc độ.', 'Right. The mass in 1 cm³ (or 1 m³) is the density, just as the distance in 1 second is the speed.') },
              { text: q('Cùng một khoảng thời gian, như 1 giây', 'The same amount of time, such as 1 second'),
                feedback: q('Thời gian dùng cho tốc độ. Khối lượng của một miếng sắt không đổi theo thời gian; thứ cần đưa về giống nhau là thể tích.', 'Time is for speed. A piece of iron keeps its mass over time; what we need to make equal is the volume.') },
              { text: q('Cùng một hình dạng, như hình lập phương', 'The same shape, such as a cube'),
                feedback: q('Hình dạng không quan trọng, thỏi sắt dài hay khối sắt vuông vẫn có cùng D. Thứ cần đưa về giống nhau là thể tích.', 'Shape does not matter: a long iron bar and a square iron block have the same D. What must match is the volume.') }
            ],
            explain: q('Cả tốc độ lẫn khối lượng riêng đều là “chia để đưa về một đơn vị”: v = s/t, D = m/V.', 'Speed and density are both "divide to bring to one unit": v = s/t, D = m/V.') }
        ],
        mission: q('Con thử tự đo khối lượng riêng của nước bằng cân nhà bếp và cốc đong có vạch mL nhé. Con cân cốc rỗng trước, đổ đúng 200 mL nước rồi cân lại, lấy hiệu hai lần cân chia cho 200 mL. Kết quả có gần 1 g/mL không? Con có thể thử thêm với dầu ăn (nhờ bố mẹ giúp và lau sạch nếu lỡ đổ ra).',
          'Measure the density of water with a kitchen scale and a measuring jug marked in mL. Weigh the empty jug, pour in exactly 200 mL of water, weigh again. Divide the difference by 200 mL. Is it close to 1 g/mL? Try cooking oil too (ask a parent to help and wipe up any spills).')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'def', front: q('Khối lượng riêng của một chất cho biết điều gì? Tính thế nào?', 'What does the density of a substance tell you? How is it worked out?'),
            back: q('Cho biết khối lượng của một đơn vị thể tích chất đó. D = m/V, ví dụ 1 m³ sắt có khối lượng khoảng 7800 kg.', 'The mass of one unit of volume of that substance. D = m/V; for example 1 m³ of iron has a mass of about 7800 kg.') },
          { id: 'same', front: q('Cái đinh sắt và thanh ray sắt, cái nào có khối lượng riêng lớn hơn? Vì sao?', 'An iron nail and an iron rail: which has the bigger density? Why?'),
            back: q('Bằng nhau, vì cùng là sắt nên tỉ số m/V như nhau. Thanh ray chỉ có khối lượng lớn hơn vì to hơn.', 'The same: both are iron, so m/V is the same. The rail just has a bigger mass because it is bigger.') },
          { id: 'cut', front: q('Câu “cắt đôi khối nhôm thì khối lượng riêng giảm một nửa” đúng hay sai?', 'True or false: "cut an aluminium block in half and its density halves"?'),
            back: q('Sai. m và V cùng giảm một nửa nên D giữ nguyên 2700 kg/m³.', 'False. m and V both halve, so D stays at 2700 kg/m³.'),
            figure: { svg: picCut, alt: q('Thanh sắt 40 cm³, 312 g cắt thành hai thanh 20 cm³, 156 g; D đều là 7,8 g/cm³.', 'An iron bar of 40 cm³ and 312 g cut into two bars of 20 cm³ and 156 g; D is 7.8 g/cm³ for all.') } },
          { id: 'units', front: q('Vì sao 1 g/cm³ = 1000 kg/m³?', 'Why is 1 g/cm³ = 1000 kg/m³?'),
            back: q('1 m³ = 1 000 000 cm³. Mỗi cm³ nặng 1 g thì 1 m³ nặng 1 000 000 g, tức là 1000 kg.', '1 m³ = 1 000 000 cm³. If each cm³ has 1 g, then 1 m³ has 1 000 000 g, which is 1000 kg.') },
          { id: 'measure', front: q('Muốn đo khối lượng riêng của một hòn sỏi, con cần dụng cụ gì và làm thế nào?', 'To measure the density of a pebble, what tools do you need and what do you do?'),
            back: q('Dùng cân đo m khi sỏi còn khô. Thả sỏi chìm hẳn vào bình chia độ có nước, phần nước dâng thêm là V. Sau đó tính D = m/V.', 'A balance for m while the pebble is dry. A measuring cylinder with water: sink the pebble, the rise in water is V. Then D = m/V.') },
          { id: 'cotton', front: q('Câu “1 kg sắt nặng hơn 1 kg bông” đúng hay sai?', 'True or false: "1 kg of iron is heavier than 1 kg of cotton"?'),
            back: q('Sai, cả hai cùng 1 kg. Sắt chỉ có khối lượng riêng lớn hơn, nên 1 kg sắt chiếm ít chỗ hơn nhiều.', 'False: both are 1 kg. Iron just has a bigger density, so 1 kg of iron takes up much less space.') },
          { id: 'oil', front: q('Chai 1 lít nước và chai 1 lít dầu ăn, chai nào nặng hơn? Vì sao?', 'A 1 litre bottle of water and a 1 litre bottle of cooking oil: which is heavier? Why?'),
            back: q('Chai nước. 1 lít nước khoảng 1 kg, còn 1 lít dầu ăn chỉ khoảng 0,8 kg vì dầu có D nhỏ hơn.', 'The water. 1 litre of water is about 1 kg, 1 litre of cooking oil only about 0.8 kg because oil has a smaller D.') },
          { id: 'to-speed', front: q('Tốc độ v = s/t và khối lượng riêng D = m/V giống nhau ở chỗ nào?', 'How are speed v = s/t and density D = m/V alike?'),
            back: q('Cả hai đều chia để đưa về một đơn vị: quãng đường trong 1 giây, khối lượng trong 1 đơn vị thể tích. Nhờ vậy mới so cho công bằng.', 'Both divide to bring things to one unit: distance in 1 second, mass in one unit of volume. That makes the comparison fair.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-density", [
 {
  "q": "p-error",
  "img": "cotton-bag-and-iron-block",
  "h": 225,
  "alt": {
   "vi": "Một túi vải lớn phồng đầy bông trắng đặt trên bàn gỗ ngay cạnh một khối sắt đặc nhỏ gọn màu xám đậm.",
   "en": "A large fluffy white bag bulging with cotton on a wooden table beside a small compact dark gray solid iron block."
  }
 },
 {
  "q": "a-ring",
  "img": "metallic-ring-and-cylinder",
  "h": 225,
  "alt": {
   "vi": "Một chiếc nhẫn kim loại màu vàng bóng đặt trên khay nhung tối màu cạnh một bình thuỷ tinh chia vạch trên bàn thí nghiệm.",
   "en": "A single smooth shiny yellow metallic ring on a dark velvet tray beside a clear glass laboratory cylinder on a wooden bench."
  }
 },
 {
  "q": "a-bottle",
  "img": "water-and-oil-bottles",
  "h": 225,
  "alt": {
   "vi": "Hai chai nhựa trong suốt giống hệt nhau đặt cạnh nhau trên bàn bếp gỗ: một chai đựng nước trong không màu, một chai đựng dầu ăn màu vàng nhạt.",
   "en": "Two identical clear plastic bottles side by side on a wooden kitchen table, one filled with colorless water and the other with golden cooking oil."
  }
 },
 {
  "q": "a-tank",
  "img": "rectangular-fish-tank",
  "h": 225,
  "alt": {
   "vi": "Một bể cá hình hộp chữ nhật bằng kính trong suốt chứa đầy nước tĩnh đặt trên kệ gỗ chắc chắn trong căn phòng sáng.",
   "en": "A clean rectangular glass aquarium tank filled to the top with clear still water on a sturdy wooden stand in a bright room."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

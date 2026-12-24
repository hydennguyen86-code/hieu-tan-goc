/* [Opus] p8-density - Khối lượng riêng / Density (KHTN 8, Chương III).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Numbers: densities are rounded school values (water 1000, glass 2500, zinc 7100, iron 7800, copper 8900, lead 11 300 kg/m3; cooking oil about 800, ethanol about 790).
 * Aluminium (2700) is the answer of p-calc, so that number is shown nowhere before it (the widget uses titanium, 4500).
 * Every block, bar and cylinder below is drawn from the numbers written next to it (see the comments).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', NAVY = '#1e3a8a', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#7c3aed';
  var AL = '#cbd5e1', GLASS = '#bae6fd', ZN = '#0284c7', FE = '#64748b', CU = '#c2410c', WATER = '#bfdbfe', STONE = '#a8a29e', EDGE = '#334155';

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
      '<text x="' + cx + '" y="' + (top + 31) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#4ade80">' + reading + '</text>';
  }
  /* a slab of metal: 82 x 30 = one 10 cm3 piece in the bar pictures */
  function slab(cx, y, fill, label, textFill) {
    return rect(cx - 41, y, 82, 30, fill, EDGE, 3) +
      (label ? '<text x="' + cx + '" y="' + (y + 21) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + (textFill || '#fff') + '">' + label + '</text>' : '');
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
      if (!opts.noNumbers && i % 20 === 0) s += '<text x="' + (x - 6) + '" y="' + (y + 7) + '" text-anchor="end" font-size="21" font-weight="700" fill="' + EDGE + '">' + i + '</text>';
    }
    if (!opts.noNumbers) s += '<text x="' + (x + w + 6) + '" y="' + (top + 7) + '" font-size="21" font-weight="800" fill="' + EDGE + '">mL</text>';
    return s;
  }
  /* a pebble whose drawn area is a x b x PI */
  function pebble(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + STONE + '" stroke="#57534e" stroke-width="2.5"/>'; }

  /* ---------- figures ---------- */

  /* Sizes: a two-language label is 23 (Vietnamese) + 18 (English); a label shared by both languages is at least 21. */
  var L23 = { size: 23, weight: 800, fill: INK };
  function opt(o) { return Object.assign({}, L23, o); }
  function sym(x, y, s, o) { return T(x, y, s, s, Object.assign({ size: 21, weight: 800, fill: INK }, o)); }   // numbers, units and formulas: one label for both languages

  /* Hook: a small iron nail (5 g) and a big aluminium pot (500 g) on two scales (illustrative masses) */
  var figHook = pic(
    T(200, 30, '“Sắt nặng hơn nhôm”?', '"Iron is heavier than aluminium"?', L23) +
    /* nail lying on the left scale */
    rect(70, 160, 72, 6, FE, EDGE, 2) + rect(64, 153, 7, 20, FE, EDGE, 1) + '<path d="M142,160 L152,163 L142,166 Z" fill="' + FE + '" stroke="' + EDGE + '" stroke-width="2"/>' +
    scale(105, 170, '5 g', 150) +
    /* pot on the right scale */
    '<path d="M232,100 L358,100 L352,160 Q350,170 340,170 L250,170 Q240,170 238,160 Z" fill="' + AL + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>' +
    rect(226, 94, 138, 9, '#e2e8f0', EDGE, 3) + rect(208, 106, 26, 8, EDGE, null, 3) + rect(356, 106, 26, 8, EDGE, null, 3) +
    scale(295, 170, '500 g', 170) +
    T(105, 238, 'đinh sắt', 'iron nail', L23) + T(295, 238, 'nồi nhôm', 'aluminium pot', L23), 276);

  /* Chain 1a: three iron bars of 10, 20, 30 cm3 (1, 2, 3 slabs of 10 cm3) weigh 78, 156, 234 g */
  function ironBar(cx, n) { var s = ''; for (var k = 0; k < n; k++) s += slab(cx, 170 - (k + 1) * 30, FE, '10 cm³'); return s; }
  var picSameSub = pic(
    T(200, 30, 'Ba thỏi sắt đặc', 'Three solid iron bars', L23) +
    ironBar(70, 1) + scale(70, 170, '78 g') +
    ironBar(200, 2) + scale(200, 170, '156 g') +
    ironBar(330, 3) + scale(330, 170, '234 g') +
    T(200, 242, 'V gấp 2, 3 → m gấp 2, 3', 'V × 2, × 3 → m × 2, × 3', opt({ fill: BLUE })), 280);

  /* Chain 1b: 78/10 = 156/20 = 234/30 = 7,8 (m in g over V in cm3) */
  function frac(cx, top, bottom) {
    return sym(cx, 88, top, { size: 24 }) + line(cx - 20, 98, cx + 20, 98, INK, 3) + sym(cx, 126, bottom, { size: 24 });
  }
  function eq(x) { return sym(x, 106, '=', { size: 22 }); }
  var picRatio = pic(
    T(200, 30, 'Chia m cho V', 'Divide m by V', L23) +
    sym(8, 88, 'm (g)', { fill: MUTED, anchor: 'start' }) + sym(8, 126, 'V (cm³)', { fill: MUTED, anchor: 'start' }) +
    frac(114, '78', '10') + eq(144) + frac(174, '156', '20') + eq(204) + frac(234, '234', '30') + eq(264) +
    T(335, 107, '7,8 g/cm³', '7.8 g/cm³', opt({ fill: BLUE })) +
    rect(40, 162, 28, 28, FE, EDGE, 3) +
    T(80, 184, 'mỗi 1 cm³ sắt nặng 7,8 g', 'each 1 cm³ of iron: 7.8 g', opt({ fill: BLUE, anchor: 'start' })), 222);

  /* Chain 1c: the same 10 cm3 of glass, iron, copper: 25 g, 78 g, 89 g */
  function metal(cx, fill, textFill, reading, d, vi, en) {
    return T(cx, 92, d.vi, d.en, opt({ fill: BLUE })) + slab(cx, 140, fill, '10 cm³', textFill) + scale(cx, 170, reading) +
      T(cx, 238, vi, en, L23);
  }
  var picDiffSub = pic(
    T(200, 30, 'Cùng 10 cm³, khác chất', 'Same 10 cm³, different substances', L23) +
    metal(70, GLASS, INK, '25 g', q('2,5 g/cm³', '2.5 g/cm³'), 'thuỷ tinh', 'glass') +
    metal(200, FE, '#fff', '78 g', q('7,8 g/cm³', '7.8 g/cm³'), 'sắt', 'iron') +
    metal(330, CU, '#fff', '89 g', q('8,9 g/cm³', '8.9 g/cm³'), 'đồng', 'copper'), 276);

  /* Chain 1d: the formula */
  var picFormula = pic(
    rect(90, 14, 220, 90, '#dbeafe', BLUE, 16) +
    sym(200, 76, 'D = m/V', { size: 44, fill: NAVY }) +
    T(22, 142, 'D: khối lượng riêng', 'D: density', opt({ anchor: 'start' })) +
    T(22, 192, 'm: khối lượng', 'm: mass', opt({ anchor: 'start' })) +
    T(22, 242, 'V: thể tích', 'V: volume', opt({ anchor: 'start' })) +
    T(326, 142, 'đơn vị', 'units', opt({ weight: 700, fill: MUTED })) +
    sym(326, 196, 'kg/m³', { size: 22, fill: GREEN }) + sym(326, 242, 'g/cm³', { size: 22, fill: GREEN }), 280);

  /* Figure: cut a solid iron bar of 40 cm3 / 312 g in half: two bars of 20 cm3 / 156 g; D = 7,8 g/cm3 for all (312/40 = 156/20 = 7,8) */
  var picCut = pic(
    T(200, 28, 'D = 312/40 = 7,8 g/cm³', 'D = 312/40 = 7.8 g/cm³', opt({ fill: BLUE })) +
    sym(52, 104, '40 cm³') + rect(100, 72, 200, 50, FE, EDGE, 4) + sym(350, 104, '312 g') +
    line(200, 64, 200, 130, RED, 4, '7 5') +
    arr(176, 134, 116, 158, MUTED, 4) + arr(224, 134, 284, 158, MUTED, 4) +
    rect(50, 164, 100, 50, FE, EDGE, 4) + rect(250, 164, 100, 50, FE, EDGE, 4) +
    sym(100, 185, '20 cm³', { fill: '#fff' }) + sym(100, 207, '156 g', { fill: '#fff' }) +
    sym(300, 185, '20 cm³', { fill: '#fff' }) + sym(300, 207, '156 g', { fill: '#fff' }) +
    T(100, 242, 'D = 7,8 g/cm³', 'D = 7.8 g/cm³', opt({ fill: BLUE })) + T(300, 242, 'D = 7,8 g/cm³', 'D = 7.8 g/cm³', opt({ fill: BLUE })) +
    T(200, 300, 'm, V giảm một nửa, D như cũ', 'm and V both halve: same D', L23), 338);

  /* Chain 2a: 1 m3 = 100 cm x 100 cm x 100 cm = 1 000 000 cm3 of water = 1 000 000 g = 1000 kg */
  var picM3 = pic(
    sym(100, 34, '1 m³', { size: 22, fill: BLUE }) +
    '<path d="M20,80 L48,52 L178,52 L150,80 Z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M150,80 L178,52 L178,182 L150,210 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    rect(20, 80, 130, 130, WATER, BLUE, 0) +
    sym(85, 236, '100 cm') +
    T(290, 96, 'Nước', 'Water', L23) +
    sym(290, 160, '1 cm³ → 1 g', { size: 22 }) +
    sym(200, 280, '1 m³ = 1 000 000 cm³', { size: 22 }) +
    sym(200, 316, '1 m³ → 1 000 000 g', { size: 22 }) +
    sym(200, 354, '= 1000 kg', { size: 24, fill: GREEN }), 374);

  /* Chain 2b: g/cm3 x 1000 = kg/m3 */
  var picConvertD = pic(
    rect(16, 50, 120, 60, '#dbeafe', BLUE, 14) + sym(76, 89, 'g/cm³', { size: 26, fill: BLUE }) +
    rect(264, 50, 120, 60, '#dcfce7', GREEN, 14) + sym(324, 89, 'kg/m³', { size: 26, fill: GREEN }) +
    arr(146, 64, 254, 64, INK, 5) + sym(200, 44, '× 1000') +
    arr(254, 98, 146, 98, INK, 5) + T(200, 130, ': 1000', '÷ 1000', L23) +
    sym(200, 192, '1 g/cm³ = 1000 kg/m³', { size: 22, fill: PURPLE }) +
    T(200, 232, '7,8 g/cm³ = 7800 kg/m³', '7.8 g/cm³ = 7800 kg/m³', L23) +
    sym(200, 290, '1 mL = 1 cm³', { fill: MUTED }), 306);

  /* Chain 2c: bar chart drawn to scale, 200 px for 9000 kg/m3 */
  function bars() {
    var rows = [['Dầu ăn', 'Cooking oil', 800, '#facc15', '≈ 800'], ['Nước', 'Water', 1000, '#60a5fa', '1000'], ['Thuỷ tinh', 'Glass', 2500, GLASS, '2500'],
      ['Sắt', 'Iron', 7800, FE, '7800'], ['Đồng', 'Copper', 8900, CU, '8900']];
    return rows.map(function (r, i) {
      var yc = 88 + i * 50, L = +(r[2] * 200 / 9000).toFixed(1);
      return T(118, yc + 2, r[0], r[1], opt({ anchor: 'end' })) + rect(126, yc - 11, L, 22, r[3], EDGE, 3) +
        sym(126 + L + 6, yc + 7, r[4], { anchor: 'start' });
    }).join('');
  }
  var picBars = pic(T(200, 28, 'Khối lượng riêng (kg/m³)', 'Density (kg/m³)', L23) + bars(), 324);

  /* Chain 3: measure a pebble. m = 52 g; water 50 mL -> 70 mL so V = 20 cm3; D = 52/20 = 2,6 g/cm3 = 2600 kg/m3.
   * Cylinders: inner width 60 px, 1 mL = 1,4 px, so 1 mL = 84 px^2; the pebble is an ellipse of 26 x 20,6 x PI = 1682 px^2 = 20 mL. */
  var picWeigh = pic(
    T(200, 32, 'Bước 1: cân để đo m', 'Step 1: weigh it to get m', L23) +
    pebble(200, 128, 34, 22) + scale(200, 150, '52 g', 170) +
    T(200, 226, 'cân khi sỏi còn khô', 'weigh while the pebble is dry', opt({ weight: 700, fill: MUTED })), 264);
  var picCyl = pic(
    T(200, 28, 'Bước 2: thả chìm, đọc mực nước', 'Step 2: sink it, read the level', L23) +
    cylinder(70, 60, 226, 1.4, 50) +
    cylinder(260, 60, 226, 1.4, 70, { before: 50, inside: pebble(290, 205.4, 26, 20.6) }) +
    arr(158, 156, 212, 156, MUTED, 4) +
    sym(100, 260, 'V₁ = 50 mL') + sym(290, 260, 'V₂ = 70 mL') +
    sym(200, 298, 'V = 70 − 50 = 20 cm³', { size: 22, fill: BLUE }), 316);
  var picCalc = pic(
    T(200, 34, 'Bước 3: tính D', 'Step 3: work out D', L23) +
    sym(200, 104, 'D = m/V = 52/20', { size: 26, fill: NAVY }) +
    T(200, 150, '= 2,6 g/cm³', '= 2.6 g/cm³', { size: 24, weight: 800, fill: BLUE }) +
    sym(200, 210, '= 2600 kg/m³', { size: 24, fill: GREEN }), 232);

  /* Summary map (400 wide so labels stay readable on a phone): two-line labels under each picture */
  var figMap = (function () {
    var H = 750;
    function cell(x, y, w, h, inner, vi, en, stroke) {
      var s = rect(x, y, w, h, '#fff', stroke, 16) + inner, cx = x + w / 2, a = ' text-anchor="middle" font-weight="800" fill="' + INK + '"';
      /* two lines per language, Vietnamese lines first; line i of both languages is one pair, so EN mode lifts it to the Vietnamese place */
      vi.forEach(function (v, i) {
        s += '<g class="bi-svg"><text class="vi" x="' + cx + '" y="' + (y + 138 + i * 26) + '" font-size="23"' + a + '>' + v + '</text>' +
          '<text class="en" x="' + cx + '" y="' + (y + 188 + i * 21) + '" font-size="18"' + a + '>' + en[i] + '</text></g>';
      });
      return s;
    }
    var s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,112 L100,130"/><path d="M200,112 L300,130"/><path d="M200,112 L200,590"/></g>';
    /* 1: same substance, same D (iron stacks of 1, 2, 3 pieces) */
    var st = '';
    [1, 2, 3].forEach(function (n, i) { for (var k = 0; k < n; k++) st += rect(34 + i * 50, 236 - (k + 1) * 18, 34, 18, FE, EDGE, 2); });
    s += cell(8, 130, 184, 218, st, ['Cùng chất:', 'cùng D'], ['Same substance:', 'same D'], BLUE);
    /* 2: different substance, different D (zinc 7100, iron 7800, copper 8900; 100 px for 9000) */
    var b = '';
    [[7100, ZN, 'Zn', '#fff'], [7800, FE, 'Fe', '#fff'], [8900, CU, 'Cu', '#fff']].forEach(function (r, i) { var hh = +(r[0] * 100 / 9000).toFixed(1); b += rect(240 + i * 46, 244 - hh, 30, hh, r[1], EDGE, 2) +
      '<text x="' + (255 + i * 46) + '" y="236" text-anchor="middle" font-size="21" font-weight="800" fill="' + r[3] + '">' + r[2] + '</text>'; });
    s += cell(208, 130, 184, 218, b + line(228, 244, 372, 244, EDGE, 2), ['Chất khác:', 'D khác'], ['Other substance:', 'other D'], BLUE);
    /* 3: units */
    s += cell(8, 362, 184, 218, sym(100, 416, '1 g/cm³', { size: 22, fill: PURPLE }) + sym(100, 452, '= 1000 kg/m³', { fill: PURPLE }),
      ['Ra kg/m³:', 'nhân 1000'], ['To kg/m³:', 'multiply by 1000'], GREEN);
    /* 4: cut in half */
    s += cell(208, 362, 184, 218, rect(240, 386, 120, 30, FE, EDGE, 3) + line(300, 378, 300, 424, RED, 3, '6 4') +
      rect(228, 438, 60, 30, FE, EDGE, 3) + rect(312, 438, 60, 30, FE, EDGE, 3), ['Cắt đôi:', 'D như cũ'], ['Cut in half:', 'same D'], GREEN);
    /* 5: measuring */
    s += rect(8, 590, 384, 152, '#fff', PURPLE, 16) + pebble(110, 630, 26, 14) + scale(110, 644, '52 g', 130) +
      cylinder(260, 50, 672, 0.6, 70, { before: 50, inside: pebble(285, 662, 18, 10), noNumbers: true }) + arr(196, 648, 236, 648, MUTED, 4) +
      T(200, 710, 'Cân lấy m, nước dâng cho V', 'Weigh for m; rising water gives V', L23);
    s += rect(70, 12, 260, 100, '#dbeafe', BLUE, 18) + T(200, 42, 'KHỐI LƯỢNG RIÊNG', 'DENSITY', opt({ fill: NAVY })) + sym(200, 98, 'D = m/V', { size: 24, fill: NAVY });
    return s + '</svg>';
  })();

  /* Added 12/12/2026 (idea only from PhET "Density" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
  /* What-if after p-calc: a 40 cm3 solid glass block (2,5 g/cm3, 100 g) swapped to solid copper (8,9 g/cm3).
   * Both blocks are drawn the same size (same V); the copper scale reads "? g", so 356 g is not shown. */
  var picSwapCopperQ = pic(
    T(200, 28, 'Cùng 40 cm³', 'Same 40 cm³', L23) +
    rect(40, 100, 100, 50, GLASS, EDGE, 4) + sym(90, 132, '40 cm³') + scale(90, 150, '100 g', 150) +
    rect(260, 100, 100, 50, CU, EDGE, 4) + sym(310, 132, '40 cm³', { fill: '#fff' }) + scale(310, 150, '? g', 150) +
    arr(160, 138, 240, 138, MUTED, 4) + T(200, 94, 'đổi chất', 'swap', opt({ fill: MUTED })) +
    T(90, 230, 'thuỷ tinh', 'glass', L23) + T(90, 282, '2,5 g/cm³', '2.5 g/cm³', opt({ weight: 700, fill: MUTED })) +
    T(310, 230, 'đồng', 'copper', opt({ fill: CU })) + T(310, 282, '8,9 g/cm³', '8.9 g/cm³', opt({ weight: 700, fill: CU })), 320);

  /* a-connect: speed is "per 1 second"; what density is "per" is the question, so the picture only asks it */
  var figConnect = pic(
    rect(14, 14, 372, 160, '#dbeafe', BLUE, 12) +
    T(200, 46, 'Tốc độ (Lớp 7)', 'Speed (Grade 7)', opt({ fill: NAVY })) +
    sym(200, 104, 'v = s / t', { size: 26, fill: BLUE }) +
    T(200, 138, 'đưa về 1 giây', 'per 1 second', opt({ weight: 700 })) +
    arr(200, 180, 200, 210, MUTED, 4) +
    rect(14, 216, 372, 160, '#dcfce7', GREEN, 12) +
    T(200, 248, 'Khối lượng riêng (Lớp 8)', 'Density (Grade 8)', opt({ fill: GREEN })) +
    sym(200, 306, 'D = m / V', { size: 26, fill: GREEN }) +
    T(200, 340, 'đưa về cái gì?', 'per what?', opt({ weight: 700 })), 390);


  KL.registerLesson({
    id: 'p8-density',
    version: 6,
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
          alt: q('Hai cái cân. Cân trái có cái đinh sắt nhỏ, chỉ số 5 g. Cân phải có cái nồi nhôm to, chỉ số 500 g.', 'Two scales. The left one holds a small iron nail and reads 5 g. The right one holds a big aluminium pot and reads 500 g.'),
          caption: q('Giả sử khối lượng minh hoạ của đinh sắt là 5 g và nồi nhôm là 500 g.', 'Illustrative assumed masses: 5 g iron nail and 500 g aluminium pot.') },
        prompt: q('Câu “sắt nặng hơn nhôm” có đúng không?', 'Is "iron is heavier than aluminium" true?'),
        options: [
          { text: q('Sai, vì nồi nhôm nặng hơn hẳn đinh sắt.', 'False, because the aluminium pot is much heavier.') },
          { text: q('Đúng, nếu so hai miếng sắt và nhôm cùng thể tích.', 'True, if comparing iron and aluminium of equal volume.') },
          { text: q('Đúng, vì vật bằng sắt nào cũng nặng hơn hẳn vật bằng nhôm.', 'True, because every iron object is heavier than any aluminium one.') }
        ],
        answer: 1,
        reveal: q('Câu ấy đúng, nhưng phải hiểu là so **hai miếng đặc to bằng nhau**. Cùng 1 cm³, sắt nặng gần gấp 3 lần nhôm. Cái nồi nặng hơn vì có nhiều nhôm hơn hẳn, chứ không phải nhôm nặng hơn sắt. Đại lượng dùng để so như vậy gọi là **khối lượng riêng**.',
          'It is true, but it means comparing **solid pieces of the same size**. For the same 1 cm³, iron has nearly three times the mass of aluminium. The pot is heavier because it contains far more aluminium, not because aluminium is heavier than iron. The quantity used for this comparison is called **density**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Sáu khối kim loại đặc sơn cùng một màu nên nhìn mắt thường không biết khối nào làm bằng gì. Con chọn một khối, đem **cân**, rồi **thả vào bình chia độ** đang có 50 mL nước. Từ khối lượng m và thể tích V, con thử đoán xem khối đó làm bằng chất gì.',
          'Six solid metal blocks are painted the same colour, so you cannot tell by eye what they are made of. Pick a block, **weigh** it, then **drop it into a measuring cylinder** holding 50 mL of water. From the mass m and the volume V, try to work out the substance.'),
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
          { type: 'text', text: q('Ở bước 2, các khối đặc sơn cùng màu nên mắt thường không phân biệt được. Vậy con số nào cho biết khối làm bằng chất gì? Ta cùng xét ba thỏi sắt đặc to nhỏ khác nhau.',
            'In step 2 the solid blocks were painted the same colour, so your eyes could not tell them apart. So which number tells us the substance? Start with three solid iron bars of different sizes.') },
          { type: 'chain', title: q('Từ “nặng hơn” đến khối lượng riêng', 'From "heavier" to density'), items: [
            { svg: picSameSub,
              alt: q('Ba thỏi sắt đặc trên ba cái cân. Thỏi 1 gồm 1 miếng 10 cm³, nặng 78 g. Thỏi 2 gồm 2 miếng, 20 cm³, nặng 156 g. Thỏi 3 gồm 3 miếng, 30 cm³, nặng 234 g.',
                'Three solid iron bars on three scales. Bar 1 is one 10 cm³ piece, 78 g. Bar 2 is two pieces, 20 cm³, 156 g. Bar 3 is three pieces, 30 cm³, 234 g.'),
              text: q('Cùng là sắt đặc, thể tích gấp 2, gấp 3 thì khối lượng cũng gấp 2, gấp 3.', 'All solid iron: twice or three times the volume gives twice or three times the mass.') },
            { svg: picRatio,
              alt: q('78 g chia 10 cm³, 156 g chia 20 cm³, 234 g chia 30 cm³ đều bằng 7,8 g/cm³. Mỗi 1 cm³ sắt nặng 7,8 g.', '78 g over 10 cm³, 156 g over 20 cm³ and 234 g over 30 cm³ all equal 7.8 g/cm³. Each 1 cm³ of iron has a mass of 7.8 g.'),
              text: q('Lấy khối lượng chia cho thể tích, cả ba thỏi đều ra 7,8 g mỗi cm³, dù thỏi to hay nhỏ.', 'Divide mass by volume: all three bars give 7.8 g for each cm³, big bar or small.') },
            { svg: picDiffSub,
              alt: q('Ba miếng đặc cùng 10 cm³ trên ba cái cân: thuỷ tinh 25 g (2,5 g/cm³), sắt 78 g (7,8 g/cm³), đồng 89 g (8,9 g/cm³).', 'Three solid pieces of the same 10 cm³ on three scales: glass 25 g (2.5 g/cm³), iron 78 g (7.8 g/cm³), copper 89 g (8.9 g/cm³).'),
              text: q('Cùng 10 cm³, thuỷ tinh 25 g, sắt 78 g, đồng 89 g. Chất khác nhau thì tỉ số m : V khác nhau.', 'The same 10 cm³: glass 25 g, iron 78 g, copper 89 g. Different substances give different ratios m : V.') },
            { svg: picFormula,
              alt: q('Công thức D = m/V. D là khối lượng riêng, m là khối lượng, V là thể tích. Đơn vị kg/m³ hoặc g/cm³.', 'The formula D = m/V. D is density, m is mass, V is volume. Units kg/m³ or g/cm³.'),
              text: q('Tỉ số đó là **khối lượng riêng**, tức khối lượng của một đơn vị thể tích chất đó. **D = m/V**.', 'That ratio is the **density** of the substance: the mass of one unit of volume of it. **D = m/V**.') }
          ] },
          { type: 'check', question: { id: 'c-same', type: 'mcq',
            prompt: q('Khối đặc A nặng 142 g, thể tích 20 cm³. Khối đặc B nặng 355 g, thể tích 50 cm³. Hai khối có thể làm bằng cùng một chất không?',
              'Solid block A has a mass of 142 g and a volume of 20 cm³. Solid block B has 355 g and 50 cm³. Could the two blocks be made of the same substance?'),
            options: [
              { text: q('Có thể cùng một chất', 'They could be the same substance'), correct: true,
                feedback: q('Chính xác. 142 : 20 = 7,1 và 355 : 50 = 7,1. Cùng D nên có thể hai khối đặc làm bằng cùng một chất (ví dụ kẽm).', 'Right. 142 / 20 = 7.1 and 355 / 50 = 7.1. The same D, so the two solid blocks could be the same substance (such as zinc).') },
              { text: q('Không, vì khối B nặng hơn', 'No, because block B is heavier'),
                feedback: q('Khối B nặng hơn chỉ vì to hơn. Muốn kiểm tra chất thì con chia m cho V, cả hai đều ra 7,1 g/cm³.', 'B is heavier because B is bigger. To check the substance, divide m by V: both give 7.1 g/cm³.') },
              { text: q('Phải xem màu mới biết được', 'You must see the colours to decide'),
                feedback: q('Màu có thể bị sơn che mất, giống sáu khối ở bước 2. Với hai khối đặc, chỉ cần tính D = m/V là so sánh được ngay.', 'Paint can hide the colour, like the six blocks in step 2. For two solid blocks, calculating D = m/V lets you compare straight away.') }
            ],
            explain: q('Muốn biết hai vật đặc có thể cùng chất hay không, con so khối lượng riêng D = m/V, chứ không chỉ so khối lượng.', 'To check whether two solid objects could be the same substance, compare their densities D = m/V, not their masses alone.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cắt đôi thanh sắt đặc thì khối lượng riêng giảm một nửa.”** Sai. Khối lượng giảm một nửa, nhưng thể tích cũng giảm một nửa, nên m/V vẫn là 7,8 g/cm³.',
            '**"Cut a solid iron bar in half and its density halves."** Wrong. The mass halves, but so does the volume, so m/V is still 7.8 g/cm³.') },
          { type: 'figure', svg: picCut,
            alt: q('Thanh sắt đặc 40 cm³ nặng 312 g, D = 312/40 = 7,8 g/cm³. Cắt đôi được hai thanh, mỗi thanh 20 cm³ nặng 156 g, D vẫn là 7,8 g/cm³.',
              'A solid iron bar of 40 cm³ and 312 g, D = 312/40 = 7.8 g/cm³. Cut in half: two bars of 20 cm³ and 156 g each, D still 7.8 g/cm³.') },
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
              alt: q('Biểu đồ cột vẽ đúng tỉ lệ, đơn vị kg/m³: dầu ăn khoảng 800, nước 1000, thuỷ tinh 2500, sắt 7800, đồng 8900.', 'Bar chart drawn to scale, in kg/m³: cooking oil about 800, water 1000, glass 2500, iron 7800, copper 8900.'),
              text: q('Bảng khối lượng riêng cho biết chất nào “nặng hơn” khi cùng thể tích, như sắt 7800 kg/m³, còn thuỷ tinh chỉ 2500 kg/m³.', 'A density table shows which substance is "heavier" for the same volume: iron 7800 kg/m³, glass only 2500 kg/m³.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Khi đổi từ g/cm³ sang kg/m³, con số phải **lớn lên 1000 lần**, dễ nhớ nhất là mốc của nước 1 g/cm³ = 1000 kg/m³. Với chất lỏng, ta còn dùng g/mL vì 1 mL = 1 cm³.',
            'Check yourself: going from g/cm³ to kg/m³, the number must get **1000 times bigger**. Remember water: 1 g/cm³ = 1000 kg/m³. For liquids we also use g/mL, because 1 mL = 1 cm³.') },
          { type: 'check', question: { id: 'c-units', type: 'mcq',
            prompt: q('Cồn nguyên chất có khối lượng riêng khoảng 0,79 g/cm³. Đổi ra kg/m³ thì được bao nhiêu?', 'Pure alcohol (ethanol) has a density of about 0.79 g/cm³. What is that in kg/m³?'),
            options: [
              { text: q('Khoảng 790 kg/m³', 'About 790 kg/m³'), correct: true,
                feedback: q('Đúng rồi, 0,79 × 1000 = 790, nhỏ hơn nước (1000 kg/m³).', 'Right: 0.79 × 1000 = 790, less than water (1000 kg/m³).') },
              { text: q('Khoảng 0,00079 kg/m³', 'About 0.00079 kg/m³'),
                feedback: q('Con vừa chia cho 1000 rồi. Đổi sang kg/m³ thì con số phải lớn lên, vì 1 m³ chứa rất nhiều cm³.', 'You divided by 1000. In kg/m³ the number must get bigger, because 1 m³ holds a huge number of cm³.') },
              { text: q('Khoảng 79 kg/m³', 'About 79 kg/m³'),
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
              text: q('Bước 3: D = 52 : 20 = 2,6 g/cm³ = 2600 kg/m³. Khối hộp đặc: V = dài × rộng × cao.', 'Step 3: D = 52 / 20 = 2.6 g/cm³ = 2600 kg/m³. Solid box: V = length × width × height.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Cách đo thể tích bằng nước dâng chỉ đúng với vật **đặc, chìm hẳn** và **không thấm nước**. Vật nổi như gỗ, xốp, hay vật thấm nước như bọt biển cần cách khác. Các số trong bài là số minh hoạ, đã làm tròn.',
            'Measuring volume by the rise of water only works for **solid** objects that **sink completely** and **do not soak up water**. Floating things like wood or foam, or spongy things, need another method. The numbers in this lesson are illustrative and rounded.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: KHỐI LƯỢNG RIÊNG, D = m/V ở trên cùng. Năm ô: cùng chất thì cùng D (ba thỏi sắt đặc to nhỏ); chất khác thì D khác (cột kẽm, sắt, đồng); 1 g/cm³ = 1000 kg/m³; cắt đôi thì D giữ nguyên; đo bằng cân và nước dâng trong bình chia độ.',
            'Diagram: DENSITY, D = m/V at the top. Five boxes: same substance, same D (three solid iron bars of different sizes); different substance, different D (bars for zinc, iron, copper); 1 g/cm³ = 1000 kg/m³; cutting in half keeps D; measure with a balance and the rise of water in a measuring cylinder.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picFormula, alt: q('D = m/V.', 'D = m/V.'), text: q('Khối lượng riêng D = m/V là khối lượng một đơn vị thể tích.', 'Density D = m/V: the mass of one unit of volume.') },
          { svg: picSameSub, alt: q('Ba thỏi sắt đặc to nhỏ khác nhau đều có D = 7,8 g/cm³.', 'Three solid iron bars of different sizes all have D = 7.8 g/cm³.'), text: q('Cùng một chất đặc thì D như nhau, dù vật to hay nhỏ.', 'The same solid substance has the same D, big object or small.') },
          { svg: picDiffSub, alt: q('Cùng 10 cm³: thuỷ tinh 25 g, sắt 78 g, đồng 89 g.', 'Same 10 cm³: glass 25 g, iron 78 g, copper 89 g.'), text: q('Chất khác nhau thì D khác nhau, như đồng > sắt > thuỷ tinh.', 'Different substances have different D: copper > iron > glass.') },
          { svg: picConvertD, alt: q('g/cm³ nhân 1000 ra kg/m³.', 'g/cm³ times 1000 gives kg/m³.'), text: q('1 g/cm³ = 1000 kg/m³, và 1 mL = 1 cm³.', '1 g/cm³ = 1000 kg/m³, and 1 mL = 1 cm³.') },
          { svg: picCyl, alt: q('Nước dâng từ 50 mL lên 70 mL: V = 20 cm³.', 'Water rises from 50 mL to 70 mL: V = 20 cm³.'), text: q('Đo D: cân lấy m, nước dâng trong bình chia độ cho V.', 'To measure D: weigh for m, the water rise in a cylinder gives V.') }
        ],
        links: [
          { lesson: 'p7-speed', note: q('Ở lớp 7, con so ai nhanh hơn bằng tốc độ v = s/t. Khối lượng riêng D = m/V cũng là một phép chia để so cho công bằng.',
            'In grade 7 you compared who is faster with speed v = s/t. Density D = m/V is also a division that makes a comparison fair.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-meaning', type: 'mcq', kind: 'explain',
            prompt: q('Nói “khối lượng riêng của chì là 11 300 kg/m³” nghĩa là gì?', 'What does "the density of lead is 11 300 kg/m³" mean?'),
            options: [
              { text: q('1 m³ chì có khối lượng 11 300 kg', '1 m³ of lead has a mass of 11 300 kg'), correct: true,
                feedback: q('Đúng. Khối lượng riêng là khối lượng của một đơn vị thể tích, ở đây là 1 m³ chì đặc.', 'Right. Density is the mass of one unit of volume, here 1 m³ of solid lead.') },
              { text: q('Mọi vật làm bằng chì đều có khối lượng 11 300 kg', 'Every object made of lead has a mass of 11 300 kg'),
                feedback: q('Không phải đâu, một viên chì câu cá chỉ nặng vài gam thôi. Khối lượng của vật còn tuỳ to hay nhỏ, còn 11 300 kg chỉ ứng với 1 m³.', 'A small fishing sinker weighs only a few grams. An object\'s mass depends on its size; 11 300 kg goes with 1 m³ only.') },
              { text: q('1 kg chì chiếm 11 300 m³', '1 kg of lead fills 11 300 m³'),
                feedback: q('Con bị đảo ngược rồi. 11 300 kg/m³ là số kg trong 1 m³, chứ không phải số m³ trong 1 kg.', 'You turned the ratio upside down. 11 300 kg/m³ is the kilograms in 1 m³, not the cubic metres in 1 kg.') }
            ],
            explain: q('Đọc đơn vị kg/m³ là “số ki-lô-gam trong mỗi mét khối”. Đơn vị cho biết ý nghĩa của con số.', 'Read kg/m³ as "kilograms in each cubic metre". The unit tells you what the number means.') },

          { id: 'p-cut', type: 'mcq', kind: 'what-if',
            prompt: q('An cân hòn sỏi còn ướt nên cân đo cả phần nước bám. Thể tích sỏi thì An đo đúng. Khối lượng riêng An tính ra so với giá trị thật thế nào?', 'An weighs a pebble while it is still wet, so the scale also counts the clinging water. The volume of the pebble is measured correctly. How does the density An works out compare with the true value?'),
            options: [
              { text: q('Lớn hơn giá trị thật', 'Bigger than the true value'), correct: true,
                feedback: q('Đúng. Số đo m lớn hơn thật mà V đúng, nên m/V lớn hơn thật.', 'Right. The measured m is too big and V is correct, so m/V comes out too big.') },
              { text: q('Nhỏ hơn giá trị thật', 'Smaller than the true value'),
                feedback: q('V nằm dưới dấu chia và vẫn đúng. Chỉ có m bị tăng, mà m tăng thì m/V tăng.', 'V is below the line and is still correct. Only m is too big, and a bigger m makes m/V bigger.') },
              { text: q('Vẫn bằng giá trị thật', 'Equal to the true value'),
                feedback: q('D của sỏi không đổi, nhưng con số tính ra thì sai, vì m đo được có lẫn cả nước.', 'The pebble\'s real D has not changed, but the calculated number is wrong, because the measured m includes water.') }
            ],
            explain: q('D tính ra chỉ đúng khi cả m và V đều đo đúng. Lau khô vật rồi mới cân.', 'The calculated D is right only when both m and V are measured correctly. Dry the object before weighing it.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam cân túi bông và cục sắt đặc, cả hai đều đúng 1 kg. Nam nói: “Cân bằng nhau, vậy bông và sắt có khối lượng riêng bằng nhau.” Nam sai ở đâu?', 'Nam weighs a bag of cotton and a solid iron lump: exactly 1 kg each. Nam says: "They weigh the same, so cotton and iron have the same density." Where is Nam wrong?'),
            options: [
              { text: q('Nam mới so khối lượng, chưa xét thể tích', 'Nam compared mass and ignored volume'), correct: true,
                feedback: q('Đúng vậy. D = m/V, nên biết m bằng nhau thôi thì chưa kết luận được về D.', 'Right. D = m/V, so equal m alone does not tell you about D.') },
              { text: q('Cục sắt 1 kg phải nặng hơn túi bông 1 kg', '1 kg of iron must be heavier than 1 kg of cotton'),
                feedback: q('Cả hai cùng 1 kg nên khối lượng bằng nhau. Chỗ Nam cân thì đúng rồi.', 'Both are 1 kg, so their masses are equal. Nam\'s weighing is fine.') },
              { text: q('Bông quá nhẹ nên không tính được khối lượng riêng', 'Cotton is too light to have any density'),
                feedback: q('Vật nào có khối lượng và thể tích cũng tính được m/V, kể cả túi bông.', 'Anything with a mass and a volume has an m/V, even a bag of cotton.') }
            ],
            explain: q('Muốn so khối lượng riêng phải biết cả m và V, rồi mới tính D = m/V.', 'To compare densities you need both m and V, then work out D = m/V.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Chai 500 mL đang đầy nước. Con rót ra đúng một nửa. Mỗi đại lượng sau thay đổi thế nào?', 'A 500 mL bottle is full of water. You pour out exactly half. How does each quantity change?'),
            buckets: [
              { id: 'half', label: q('Giảm một nửa', 'Halves') },
              { id: 'same', label: q('Giữ nguyên', 'Stays the same') }
            ],
            items: [
              { text: q('Khối lượng nước trong chai', 'Mass of water in the bottle'), bucket: 'half', feedback: q('Còn một nửa lượng nước nên khối lượng giảm một nửa.', 'Half the water is left, so its mass halves.') },
              { text: q('Thể tích nước trong chai', 'Volume of water in the bottle'), bucket: 'half', feedback: q('Nước còn 250 mL, bằng một nửa lúc đầu.', '250 mL of water is left, half of the start.') },
              { text: q('Khối lượng riêng của nước', 'Density of the water'), bucket: 'same', feedback: q('m và V của nước cùng giảm một nửa nên m/V không đổi.', 'The m and V of the water both halve, so m/V does not change.') },
              { text: q('Khối lượng của mỗi mL nước', 'Mass of each mL of water'), bucket: 'same', feedback: q('Mỗi mL nước vẫn nặng khoảng 1 g.', 'Each mL of water still has a mass of about 1 g.') },
              { text: q('Sức chứa của chai', 'How much the bottle can hold'), bucket: 'same', feedback: q('Chai vẫn chứa được 500 mL. Đừng nhầm sức chứa của chai với thể tích nước còn lại.', 'The bottle can still hold 500 mL. Do not mix this up with the volume of water left.') }
            ],
            explain: q('Rót bớt nước làm đổi m và V của phần nước, không làm đổi D của nước.', 'Pouring some out changes the m and V of the water left, not the D of water.') },

          { id: 'p-calc', type: 'numeric', kind: 'compute',
            prompt: q('Một khối kim loại đặc hình hộp có các cạnh 2 cm, 5 cm, 4 cm và nặng 108 g. Khối lượng riêng của khối đó là bao nhiêu kg/m³?', 'A solid box-shaped metal block has edges of 2 cm, 5 cm and 4 cm and a mass of 108 g. What is its density in kg/m³?'),
            answer: 2700, tolerance: 1, unit: q('kg/m³', 'kg/m³'),
            commonErrors: [
              { value: 2.7, feedback: q('2,7 là D theo đơn vị g/cm³. Đề hỏi kg/m³ nên con nhớ nhân thêm 1000 nhé.', '2.7 is D in g/cm³. The question asks for kg/m³, so multiply by 1000.') },
              { value: 0.37, feedback: q('Con lấy nhầm thể tích chia cho khối lượng (40 : 108) rồi. Khối lượng riêng phải là m chia V.', 'You divided volume by mass (40 / 108). Density is m divided by V.') },
              { value: 0.0027, feedback: q('Con chia 2,7 cho 1000 mất rồi. Đổi sang kg/m³ thì phải nhân 1000 để con số lớn lên.', 'You divided 2.7 by 1000. Going to kg/m³ means multiplying by 1000, so the number gets bigger.') },
              { value: 4320, feedback: q('Con lại nhân m với V rồi. Khối lượng riêng là m chia cho V cơ mà.', 'You multiplied m by V. Density is m divided by V.') }
            ],
            wrongFeedback: q('Con tính thể tích trước: V = 2 × 5 × 4, rồi tính D = m : V (g/cm³) và nhân 1000 để đổi ra kg/m³.', 'First find the volume: V = 2 × 5 × 4. Then D = m / V (g/cm³), and multiply by 1000 for kg/m³.'),
            explain: q('V = 2 × 5 × 4 = 40 cm³. D = 108 : 40 = 2,7 g/cm³ = 2700 kg/m³, khớp với khối lượng riêng của nhôm.', 'V = 2 × 5 × 4 = 40 cm³. D = 108 / 40 = 2.7 g/cm³ = 2700 kg/m³, matching the density of aluminium.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Con có cân, một bình chia độ khô và chai dầu ăn. Xếp các bước đo khối lượng riêng của dầu ăn theo đúng thứ tự.', 'You have a balance, a dry measuring cylinder and a bottle of cooking oil. Put the steps for measuring the density of the oil in order.'),
            items: [
              { text: q('Cân bình chia độ rỗng, được m₁', 'Weigh the empty cylinder: m₁') },
              { text: q('Rót vào bình vừa cân 100 mL dầu (V)', 'Pour 100 mL of oil (V) into that cylinder') },
              { text: q('Cân bình đang chứa dầu, được m₂', 'Weigh the cylinder with the oil in it: m₂') },
              { text: q('Tính khối lượng dầu m = m₂ − m₁', 'Work out the mass of the oil m = m₂ − m₁') },
              { text: q('Tính D = m/V', 'Work out D = m/V') }
            ],
            wrongFeedback: q('Cân luôn đo cả bình lẫn dầu. Con nghĩ xem cần biết thêm số nào, và phải đo số đó lúc nào.', 'The balance always weighs the cylinder and the oil together. Which other number do you need, and when must you measure it?'),
            explain: q('Phải cân bình rỗng trước khi rót, vì dầu dính vào thành bình thì không còn cân được bình khô nữa.', 'Weigh the empty cylinder before pouring: once oil sticks to the walls you can no longer weigh it dry.') },

          { id: 'p-same-mass', type: 'mcq', kind: 'predict',
            prompt: q('Thả chìm hẳn khối kẽm đặc 1 kg (D = 7100 kg/m³) và khối đồng đặc 1 kg (D = 8900 kg/m³) vào hai bình chia độ giống nhau đựng cùng lượng nước. Mực nước bên nào dâng cao hơn?', 'A 1 kg solid zinc block (D = 7100 kg/m³) and a 1 kg solid copper block (D = 8900 kg/m³) are fully sunk in two identical cylinders with equal water. Which water level rises higher?'),
            options: [
              { text: q('Bình thả khối kẽm', 'The zinc cylinder'), correct: true,
                feedback: q('Đúng rồi. Vì V = m/D nên cùng 1 kg, kẽm có D nhỏ hơn (7100 < 8900) sẽ chiếm thể tích lớn hơn (khoảng 141 cm³ so với 112 cm³), làm nước dâng cao hơn.', 'V = m/D. For the same 1 kg, zinc has the smaller D (7100 < 8900) so it has a larger volume (about 141 cm³ vs 112 cm³) and pushes the water higher.') },
              { text: q('Bình thả khối đồng', 'The copper cylinder'),
                feedback: q('Đồng có khối lượng riêng lớn hơn nên chỉ cần ít cm³ đồng là đủ 1 kg. Khối đồng nhỏ hơn khối kẽm, nên nước dâng ít hơn.', 'Copper has a larger density, so fewer cm³ make up 1 kg. The copper block is smaller than the zinc one, so the water rises less.') },
              { text: q('Hai bình dâng bằng nhau', 'Both rise equally'),
                feedback: q('Mực nước dâng theo thể tích phần chìm chứ không theo khối lượng. Cùng 1 kg nhưng D khác nhau nên hai khối có thể tích khác nhau.', 'Water rises according to the submerged volume, not the mass. Same 1 kg with different D gives different volumes.') }
            ],
            explain: q('Từ D = m/V suy ra V = m/D, nên cùng khối lượng thì khối đặc có D nhỏ hơn chiếm thể tích lớn hơn và làm nước dâng cao hơn.', 'From D = m/V we get V = m/D: for the same mass, the solid block with smaller D has a larger volume and makes the water rise higher.') },

          /* Added 12/12/2026 (idea only from PhET "Density" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
          { id: 'p8-den-whatif-swap-copper', type: 'mcq', kind: 'what-if',
            prompt: q('Khối hộp đặc 40 cm³ bằng thuỷ tinh (D = 2,5 g/cm³) nặng 100 g. Nếu giữ thể tích 40 cm³ nhưng đổi sang đồng đặc (D = 8,9 g/cm³), khối mới nặng bao nhiêu gam?', 'A 40 cm³ solid glass block (D = 2.5 g/cm³) has mass 100 g. If the same 40 cm³ block is made of solid copper (D = 8.9 g/cm³), what is its new mass in grams?'),
            figure: { svg: picSwapCopperQ, alt: q('Khối thuỷ tinh đặc 40 cm³ nặng 100 g bên trái, mũi tên đổi sang khối đồng đặc cùng thể tích 40 cm³ có dấu hỏi khối lượng bên phải.', 'A 40 cm³ solid glass block of 100 g on the left, arrow to a 40 cm³ solid copper block with a question mark for mass on the right.') },
            options: [
              { text: q('356 g', '356 g'), correct: true,
                feedback: q('Đúng! Ta áp dụng m = D · V = 8,9 · 40 = 356 g (nặng hơn hơn ba lần khối thuỷ tinh cùng thể tích).', 'Right! Using m = D · V = 8.9 × 40 = 356 g (more than three times heavier than the glass block).') },
              { text: q('100 g', '100 g'),
                feedback: q('Cùng thể tích 40 cm³ nhưng đồng có khối lượng riêng lớn hơn thuỷ tinh nhiều nên khối đồng phải nặng hơn 100 g.', 'Same 40 cm³ volume, but copper is much denser than glass, so the copper block must be heavier than 100 g.') },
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
            prompt: q('Một chiếc nhẫn đặc được quảng cáo là vàng nguyên chất, đo được m = 21 g và V = 2 cm³. Biết vàng là 19,3 g/cm³, bạc là 10,5 g/cm³. Nhẫn đó có phải vàng nguyên chất không?',
              'A solid ring is sold as pure gold. Measurements give m = 21 g and V = 2 cm³. Table: gold 19.3 g/cm³, silver 10.5 g/cm³. Is the ring pure gold?'),
            options: [
              { text: q('Không, nhẫn không phải vàng nguyên chất', 'No, it cannot be pure gold'), correct: true,
                feedback: q('D = 21 : 2 = 10,5 g/cm³, khớp với bạc chứ không phải vàng (19,3). Nhẫn vàng đặc thật cùng 2 cm³ phải nặng khoảng 38,6 g.', 'D = 21 / 2 = 10.5 g/cm³, which matches silver, not gold (19.3). A real solid gold ring of 2 cm³ would have about 38.6 g.') },
              { text: q('Có, vì 21 g là khá nặng với một chiếc nhẫn', 'Yes, 21 g is quite heavy for a ring'),
                feedback: q('Chỉ nhìn nặng hay nhẹ chưa biết được làm bằng chất gì. Con phải chia khối lượng cho thể tích rồi so với bảng.', 'Heavy or light does not tell you the substance. Divide mass by volume and compare with the table.') },
              { text: q('Chưa biết, phải có nhẫn vàng thật để so', 'Cannot tell without a real gold ring'),
                feedback: q('Bảng đã cho D của vàng. Con chỉ cần tính D của nhẫn rồi so với 19,3 g/cm³.', 'The table already gives the D of gold. Just work out the D of the ring and compare it with 19.3 g/cm³.') }
            ],
            explain: q('Với vật đặc, khối lượng riêng giúp kiểm tra xem có đúng chất quảng cáo hay không: tính D = m/V rồi so với bảng.', 'For a solid object, density helps check the claimed substance: work out D = m/V and compare with a density table.') },

          { id: 'a-bottle', type: 'mcq', kind: 'real-world',
            prompt: q('Hai chai giống hệt nhau, một chai chứa 1,5 lít nước, chai kia chứa 1,5 lít dầu ăn (D khoảng 800 kg/m³). Rót bớt nước ra tới khi hai chai nặng bằng nhau. Trong chai nước còn bao nhiêu nước?', 'Two identical bottles: one holds 1.5 litres of water, the other 1.5 litres of cooking oil (D about 800 kg/m³). Pour out water until both bottles weigh the same. How much water is left?'),
            options: [
              { text: q('Khoảng 1200 mL', 'About 1200 mL'), correct: true,
                feedback: q('Đúng. 1,5 lít dầu nặng khoảng 1200 g, mà mỗi mL nước nặng 1 g, nên cần 1200 mL nước.', 'Right. 1.5 litres of oil has a mass of about 1200 g, and each mL of water is 1 g, so 1200 mL of water is needed.') },
              { text: q('Khoảng 300 mL', 'About 300 mL'),
                feedback: q('300 mL là phần nước phải rót ra. Đề hỏi phần nước còn lại trong chai.', '300 mL is the amount you pour out. The question asks how much is left.') },
              { text: q('Khoảng 1350 mL', 'About 1350 mL'),
                feedback: q('1350 mL nước nặng 1350 g, vẫn nặng hơn 1200 g dầu.', '1350 mL of water has a mass of 1350 g, still more than 1200 g of oil.') }
            ],
            explain: q('Tính khối lượng dầu trước: 0,8 g/mL × 1500 mL = 1200 g. Rồi tìm thể tích nước có khối lượng đó: V = m/D = 1200 mL.', 'First find the mass of the oil: 0.8 g/mL × 1500 mL = 1200 g. Then the volume of water with that mass: V = m/D = 1200 mL.') },

          { id: 'a-tank', type: 'numeric', kind: 'compute',
            prompt: q('Một bể cá hình hộp có đáy dài 50 cm, rộng 30 cm. Nước trong bể cao 40 cm, D của nước là 1000 kg/m³. Nước trong bể nặng bao nhiêu ki-lô-gam?', 'A box-shaped fish tank has a base 50 cm long and 30 cm wide. The water in it is 40 cm deep and has D = 1000 kg/m³. What is the mass of the water in kilograms?'),
            answer: 60, tolerance: 0.01, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 60000, feedback: q('60 000 là số gam (mỗi cm³ nước nặng 1 g). Đổi ra ki-lô-gam thì con chia 1000.', '60 000 is the number of grams (1 g per cm³ of water). In kilograms, divide by 1000.') },
              { value: 60000000, feedback: q('Con nhân 60 000 cm³ với 1000 kg/m³ mà chưa đổi cm³ ra m³. Hai đơn vị thể tích phải giống nhau.', 'You multiplied 60 000 cm³ by 1000 kg/m³ without changing cm³ into m³. The two volume units must match.') },
              { value: 0.06, feedback: q('0,06 là thể tích nước tính theo m³. Đề hỏi khối lượng nên còn phải nhân với D.', '0.06 is the volume of water in m³. The question asks for the mass, so you still have to multiply by D.') }
            ],
            wrongFeedback: q('Con tính thể tích theo cm³, đổi sang m³ (1 m³ = 1 000 000 cm³), rồi nhân với D của nước.', 'Work out the volume in cm³, change it into m³ (1 m³ = 1 000 000 cm³), then multiply by the D of water.'),
            explain: q('V = 50 × 30 × 40 = 60 000 cm³ = 60 lít = 0,06 m³. Vì D = 1000 kg/m³ nên m = D × V = 1000 × 0,06 = 60 kg (hoặc 60 000 g = 60 kg).', 'V = 50 × 30 × 40 = 60 000 cm³ = 60 litres = 0.06 m³. With D = 1000 kg/m³, m = D × V = 1000 × 0.06 = 60 kg (or 60 000 g = 60 kg).') },

          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: q('Sơ đồ nối Tốc độ (v = s/t, đưa về 1 giây) với Khối lượng riêng (D = m/V, có dấu hỏi).', 'Diagram linking Speed (v = s/t, per 1 second) to Density (D = m/V, with a question mark).')
            },
            prompt: q('Ở bài Tốc độ, muốn so ai nhanh hơn ta đưa về cùng 1 giây. Muốn so chất nào “nặng hơn”, ta đưa về cái gì?', 'In the Speed lesson, to compare who is faster we bring both to 1 second. To compare which substance is "heavier", what do we bring them to?'),
            options: [
              { text: q('Cùng một đơn vị thể tích', 'The same unit of volume'), correct: true,
                feedback: q('Đúng. Khối lượng trong 1 cm³ (hay 1 m³) chính là khối lượng riêng, giống như quãng đường trong 1 giây là tốc độ.', 'Right. The mass in 1 cm³ (or 1 m³) is the density, just as the distance in 1 second is the speed.') },
              { text: q('Cùng một quãng thời gian', 'The same length of time'),
                feedback: q('Thời gian dùng cho tốc độ. Khối lượng của một miếng sắt không đổi theo thời gian; thứ cần đưa về giống nhau là thể tích.', 'Time is for speed. A piece of iron keeps its mass over time; what we need to make equal is the volume.') },
              { text: q('Cùng một hình dạng bên ngoài', 'The same outer shape'),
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
            back: q('Cho biết khối lượng của một đơn vị thể tích chất đó. D = m/V, ví dụ 1 m³ sắt đặc có khối lượng khoảng 7800 kg.', 'The mass of one unit of volume of that substance. D = m/V; for example 1 m³ of solid iron has a mass of about 7800 kg.') },
          { id: 'same', front: q('Cái đinh sắt đặc và thanh ray sắt đặc, cái nào có khối lượng riêng lớn hơn? Vì sao?', 'A solid iron nail and a solid iron rail: which has the bigger density? Why?'),
            back: q('Bằng nhau, vì cùng là sắt đặc nên tỉ số m/V như nhau. Thanh ray chỉ có khối lượng lớn hơn vì to hơn.', 'The same: both are solid iron, so m/V is the same. The rail just has a bigger mass because it is bigger.') },
          { id: 'cut', front: q('Câu “cắt đôi thanh sắt đặc thì khối lượng riêng giảm một nửa” đúng hay sai?', 'True or false: "cut a solid iron bar in half and its density halves"?'),
            back: q('Sai. m và V cùng giảm một nửa nên D giữ nguyên 7800 kg/m³.', 'False. m and V both halve, so D stays at 7800 kg/m³.'),
            figure: { svg: picCut, alt: q('Thanh sắt đặc 40 cm³, 312 g cắt thành hai thanh 20 cm³, 156 g; D đều là 7,8 g/cm³.', 'A solid iron bar of 40 cm³ and 312 g cut into two bars of 20 cm³ and 156 g; D is 7.8 g/cm³ for all.') } },
          { id: 'units', front: q('Vì sao 1 g/cm³ = 1000 kg/m³?', 'Why is 1 g/cm³ = 1000 kg/m³?'),
            back: q('1 m³ = 1 000 000 cm³. Mỗi cm³ nặng 1 g thì 1 m³ nặng 1 000 000 g, tức là 1000 kg.', '1 m³ = 1 000 000 cm³. If each cm³ has 1 g, then 1 m³ has 1 000 000 g, which is 1000 kg.') },
          { id: 'measure', front: q('Muốn đo khối lượng riêng của một hòn sỏi, con cần dụng cụ gì và làm thế nào?', 'To measure the density of a pebble, what tools do you need and what do you do?'),
            back: q('Dùng cân đo m khi sỏi còn khô. Thả sỏi chìm hẳn vào bình chia độ có nước, phần nước dâng thêm là V. Sau đó tính D = m/V.', 'A balance for m while the pebble is dry. A measuring cylinder with water: sink the pebble, the rise in water is V. Then D = m/V.') },
          { id: 'cotton', front: q('Câu “1 kg sắt nặng hơn 1 kg bông” đúng hay sai?', 'True or false: "1 kg of iron is heavier than 1 kg of cotton"?'),
            back: q('Sai, cả hai cùng 1 kg. Sắt đặc chỉ có khối lượng riêng lớn hơn, nên 1 kg sắt chiếm ít chỗ hơn nhiều.', 'False: both are 1 kg. Solid iron just has a bigger density, so 1 kg of iron takes up much less space.') },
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
   "vi": "Một chiếc nhẫn kim loại màu vàng bóng đặt trên khay nhung tối màu cạnh một bình thuỷ tinh trên bàn thí nghiệm.",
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
   "vi": "Một bể cá hình hộp bằng kính có nước, đặt trên kệ gỗ.",
   "en": "A box-shaped glass fish tank with water in it, on a wooden stand."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

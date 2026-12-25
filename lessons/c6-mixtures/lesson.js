/* c6-mixtures — Hỗn hợp các chất
 * (KHTN 6, Chương IV Bài 16, Kết nối tri thức; trang 56–59).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Sugar in 100 mL of water: 204 g at 20 °C, 487 g at 100 °C (KHTN 6, p. 59). Water volume is taken as unchanged on cooling.
 * - Milk is called an emulsion as the textbook does (p. 57): fat droplets in water (https://en.wikipedia.org/wiki/Milk); raw milk slowly forms a cream layer
 *   (https://books.lib.uoguelph.ca/dairyscienceandtechnologyebook/chapter/homogenization-of-milk-and-milk-products).
 * - Cold water holds more dissolved gas than warm water (https://www.epa.gov/caddis/dissolved-oxygen).
 * - Rain with dissolved carbon dioxide slowly dissolves limestone (https://www.nps.gov/cave/learn/nature/geologicformations.htm);
 *   "millions of years" is the wording of KHTN 6, p. 59.
 * - Unknown liquids are never tasted (https://www.pugetsound.edu/lab-safety-rules).
 * The boiling point 102 °C, the dissolving times and the spoon counts are made-up ("giả sử" or a sketch).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';
  var WATER = '#bfdbfe', OIL = '#fbbf24', MUD = '#92400e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* A glass: x, y = top left corner, w x h; the liquid starts `gap` under the rim. */
  function glass(x, y, w, h, gap, fill, inside) {
    return '<path d="M ' + (x + 2) + ' ' + (y + gap) + ' H ' + (x + w - 2) + ' V ' + (y + h - 8) + ' Q ' + (x + w - 2) + ' ' + (y + h - 2) + ' ' + (x + w - 8) + ' ' + (y + h - 2) + ' H ' + (x + 8) + ' Q ' + (x + 2) + ' ' + (y + h - 2) + ' ' + (x + 2) + ' ' + (y + h - 8) + ' Z" fill="' + fill + '"/>' +
      (inside || '') +
      curve('M ' + x + ' ' + y + ' V ' + (y + h - 10) + ' Q ' + x + ' ' + (y + h) + ' ' + (x + 10) + ' ' + (y + h) + ' H ' + (x + w - 10) + ' Q ' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 10) + ' V ' + y, LINE, 3);
  }
  function arrow(x1, y, x2) { return curve('M ' + x1 + ' ' + y + ' H ' + x2, MUTED, 4) + curve('M ' + (x2 - 10) + ' ' + (y - 8) + ' L ' + x2 + ' ' + y + ' L ' + (x2 - 10) + ' ' + (y + 8), MUTED, 4); }
  function steam(x, y) { return curve('M ' + x + ' ' + y + ' Q ' + (x - 7) + ' ' + (y - 9) + ' ' + x + ' ' + (y - 18) + ' Q ' + (x + 7) + ' ' + (y - 27) + ' ' + x + ' ' + (y - 36), '#94a3b8', 3); }
  /* Fixed places inside a 110 x 100 glass, spread evenly (a solution) or as they float (the others). */
  var EVEN = [[18, 38], [43, 38], [68, 38], [93, 38], [18, 60], [43, 60], [68, 60], [93, 60], [18, 82], [43, 82], [68, 82], [93, 82]];
  var FLOAT = [[20, 44], [46, 36], [74, 48], [94, 38], [30, 66], [58, 62], [86, 70], [18, 86], [48, 84], [74, 88]];
  function many(x, y, list, r, fill, stroke) { return list.map(function (p) { return dot(x + p[0], y + p[1], r, fill, stroke); }).join(''); }
  function cube(x, y, s) { return box(x, y, s || 18, s || 18, '#ffffff', '#64748b', 3); }
  function thermo(x, y, h, fill) { return box(x - 6, y, 12, h, '#ffffff', LINE, 6) + box(x - 2.5, y + fill, 5, h - fill, '#dc2626') + dot(x, y + h + 4, 10, '#dc2626', LINE); }
  function lens(x, y, r, fill, inside) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="3"/>' + inside; }

  /* Hook: a few drops of each water have dried on a dark glass plate; only the right plate has a white mark */
  function picHook() {
    function bottle(x, cap, fill, stroke) {
      return box(x + 24, 12, 24, 13, cap, LINE, 3) + '<path d="M ' + (x + 27) + ' 25 V 36 L ' + (x + 8) + ' 54 V 108 Q ' + (x + 8) + ' 116 ' + (x + 16) + ' 116 H ' + (x + 56) + ' Q ' + (x + 64) + ' 116 ' + (x + 64) + ' 108 V 54 L ' + (x + 45) + ' 36 V 25 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
    }
    var s = bottle(64, '#64748b', '#e0f2fe', LINE) + bottle(264, '#0ea5e9', '#e0f2fe', LINE);
    s += box(40, 128, 120, 44, '#334155', '#0f172a', 6) + box(240, 128, 120, 44, '#334155', '#0f172a', 6);
    s += '<ellipse class="mark" cx="300" cy="150" rx="34" ry="13" fill="#e2e8f0" stroke="#ffffff" stroke-width="4"/>';
    s += T(100, 200, 'Nước cất', 'Distilled') + T(300, 200, 'Nước khoáng', 'Mineral water');
    return svgWrap(236, s);
  }
  /* Chain 1 */
  function picPure() {
    return svgWrap(170, glass(40, 30, 110, 112, 22, '#eff6ff', many(40, 36, EVEN, 6, BLUE)) + T(270, 82, 'Chỉ có nước', 'Water only', { fill: BLUE }));
  }
  function picFixed() {
    var s = glass(50, 30, 110, 112, 44, WATER, cube(66, 60, 24) + cube(100, 54, 24) + cube(84, 84, 24)) + thermo(145, 14, 92, 52);
    return svgWrap(170, s + T(280, 82, 'Luôn ở 0 °C', 'Always at 0 °C', { fill: BLUE }));
  }
  function picMix() {
    var sugar = [1, 3, 4, 6, 9, 11];
    var s = glass(40, 30, 110, 112, 22, '#eff6ff', EVEN.map(function (p, i) { return sugar.indexOf(i) < 0 ? dot(40 + p[0], 36 + p[1], 6, BLUE) : '<rect class="sugar" x="' + (34 + p[0]) + '" y="' + (30 + p[1]) + '" width="12" height="12" rx="2" fill="#ea580c"/>'; }).join(''));
    s += dot(214, 54, 7, BLUE) + T(236, 62, 'Nước', 'Water', { anchor: 'start' });
    s += '<rect x="207" y="107" width="14" height="14" rx="2" fill="#ea580c"/>' + T(236, 122, 'Đường', 'Sugar', { anchor: 'start' });
    return svgWrap(170, s);
  }
  function picVary() {
    var s = glass(52, 56, 96, 90, 20, '#e0f2fe') + cube(91, 24) + glass(252, 56, 96, 90, 20, '#e0f2fe') + cube(262, 24) + cube(291, 24) + cube(320, 24);
    return svgWrap(212, s + T(100, 174, 'Ngọt ít', 'A little sweet') + T(300, 174, 'Ngọt nhiều', 'Very sweet'));
  }
  /* Chain 2: a solution is coloured on purpose: clear does not mean colourless */
  function picSolution() {
    var s = glass(40, 24, 110, 118, 28, '#fecdd3', box(42, 84, 106, 20, '#fda4af'));   // a ruler behind the glass, seen through the drink
    s += box(14, 84, 24, 20, '#fde047') + box(152, 84, 24, 20, '#fde047') + curve([24, 48, 62, 76, 90, 104, 118, 132, 162].map(function (x) { return 'M ' + x + ' 84 V 93'; }).join(' '), LINE, 2);
    return svgWrap(170, s + T(275, 64, 'Đều khắp cốc', 'Even all over', { fill: RED }) + T(275, 124, 'Nhìn xuyên qua', 'See through it', { fill: RED }));
  }
  function picSolute() {
    var s = cube(56, 66, 28) + T(110, 90, '+') + glass(134, 46, 84, 78, 18, '#dbeafe') + arrow(232, 86, 270) + glass(284, 46, 84, 78, 18, '#dbeafe', many(268, 28, [[36, 48], [62, 48], [84, 48], [36, 72], [62, 72], [84, 72]], 3, '#ffffff', '#64748b'));
    return svgWrap(192, s + T(68, 152, 'Chất tan', 'Solute', { fill: RUST }) + T(190, 152, 'Dung môi', 'Solvent', { fill: BLUE }) + T(326, 152, 'Dung dịch', 'Solution'));
  }
  function picSuspension() {
    var s = glass(40, 30, 100, 112, 24, '#f1f5f9', many(36, 32, FLOAT, 3, '#94a3b8')) + curve('M 130 72 L 166 50 M 130 90 L 166 118', MUTED, 2);
    s += lens(204, 84, 46, '#f8fafc', '<polygon class="grain" points="180,62 196,58 202,72 188,80" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><polygon class="grain" points="212,70 230,74 226,90 210,86" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><polygon class="grain" points="182,96 200,94 204,110 188,112" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>');
    return svgWrap(170, s + T(326, 82, 'Hạt rắn', 'Solid grains'));
  }
  function picEmulsion() {
    var s = glass(40, 30, 100, 112, 24, '#fef3c7') + curve('M 130 72 L 166 50 M 130 90 L 166 118', MUTED, 2);
    s += lens(204, 84, 46, '#e0f2fe', [[188, 66, 9], [216, 74, 12], [190, 98, 12], [220, 106, 8]].map(function (d) { return dot(d[0], d[1], d[2], '#fde68a', RUST); }).join(''));
    return svgWrap(170, s + T(326, 82, 'Giọt lỏng', 'Droplets'));
  }
  function picRest() {
    var s = glass(52, 24, 96, 112, 24, WATER, box(54, 48, 92, 30, OIL)) + glass(252, 24, 96, 112, 24, '#fef3c7');
    return svgWrap(202, s + T(100, 164, 'Dầu và nước', 'Oil and water') + T(300, 164, 'Sữa', 'Milk'));
  }
  /* Chain 3 */
  function picFaster() {
    function cup(x, left, fill) { return glass(x, 50, 86, 92, 20, fill, box(x + 43 - left / 2, 138 - left, left, left, '#ffffff', '#64748b', 3)); }
    var s = cup(24, 34, '#dbeafe') + cup(157, 13, '#dbeafe') + curve('M 222 30 L 190 118', '#64748b', 5) + cup(290, 13, '#ffedd5') + steam(318, 58) + steam(348, 58);
    return svgWrap(208, s + T(67, 170, 'Để yên', 'Still') + T(200, 170, 'Có khuấy', 'Stirred') + T(333, 170, 'Nước ấm', 'Warm'));
  }
  function picMore() {
    function spoon(x, y) { return curve('M ' + (x + 12) + ' ' + y + ' H ' + (x + 34), '#64748b', 4) + '<ellipse class="spoon" cx="' + (x + 4) + '" cy="' + y + '" rx="11" ry="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>'; }
    var s = glass(20, 50, 90, 92, 20, '#dbeafe') + spoon(128, 126) + spoon(128, 104) + glass(214, 50, 90, 92, 20, '#ffedd5') + steam(242, 58) + steam(274, 58);
    [126, 104, 82, 60, 38].forEach(function (y) { s += spoon(324, y); });
    return svgWrap(208, s + T(94, 170, 'Nước lạnh', 'Cold water') + T(290, 170, 'Nước nóng', 'Hot water'));
  }
  function picGas() {
    var s = box(24, 24, 170, 112, '#bae6fd', LINE, 10) + many(24, 10, [[24, 36], [54, 30], [92, 40], [134, 32], [152, 62], [22, 74], [30, 108], [74, 112], [118, 108], [150, 104]], 3.5, '#ffffff', BLUE);
    s += '<ellipse cx="104" cy="84" rx="32" ry="16" fill="#fb923c" stroke="' + RUST + '" stroke-width="2.5"/><polygon points="74,84 54,70 54,98" fill="#fb923c" stroke="' + RUST + '" stroke-width="2.5"/>' + dot(122, 80, 3, INK);
    return svgWrap(160, s + dot(222, 72, 4.5, '#ffffff', BLUE) + T(238, 80, 'Khí oxygen', 'Oxygen gas', { anchor: 'start', fill: BLUE }));
  }
  function picGasWarm() {
    var s = glass(48, 46, 104, 96, 18, '#dbeafe', EVEN.map(function (p) { return '<circle class="in-cold" cx="' + (45 + p[0]) + '" cy="' + (42 + p[1]) + '" r="3.5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.5"/>'; }).join(''));
    s += glass(248, 46, 104, 96, 18, '#ffedd5', [[270, 90], [300, 112], [330, 94], [286, 128]].map(function (p) { return '<circle class="in-warm" cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.5"/>'; }).join(''));
    s += [[272, 34], [292, 20], [312, 38], [330, 22], [284, 50], [322, 52]].map(function (p) { return dot(p[0], p[1], 6, '#ffffff', BLUE); }).join('');
    return svgWrap(208, s + T(100, 170, 'Nước lạnh', 'Cold water') + T(300, 170, 'Nước ấm', 'Warm water'));
  }
  /* Question figures */
  function picTwoRed() {
    var s = glass(52, 20, 96, 104, 24, '#fca5a5') + glass(252, 20, 96, 104, 24, '#fca5a5', many(248, 20, FLOAT, 3, RED));
    return svgWrap(190, s + T(100, 152, 'Màu thực phẩm', 'Food colour') + T(300, 152, 'Bột gạch', 'Brick powder'));
  }
  function picGasTable() {
    var rows = [['Khí oxygen', 'Oxygen', 1, 0], ['Khí nitrogen', 'Nitrogen', 0, 0], ['Carbon dioxide', 'Carbon dioxide gas', 0, 1], ['Không khí', 'Air', 1, 0]];
    var s = T(212, 30, 'Que cháy', 'Flame') + T(334, 30, 'Nước vôi', 'Limewater');
    rows.forEach(function (r, i) {
      var y = 68 + i * 60;
      s += box(6, y, 388, 55, '#ffffff', '#94a3b8', 8);
      s += T(18, y + 23, r[0], r[1], { anchor: 'start' });
      s += curve('M 238 ' + (y + 40) + ' L 254 ' + (y + 24), '#a16207', 4);
      s += r[2] ? '<path class="flame" d="M 256 ' + (y + 26) + ' Q 246 ' + (y + 14) + ' 258 ' + (y + 5) + ' Q 270 ' + (y + 14) + ' 260 ' + (y + 26) + ' Z" fill="#f97316"/>' : curve('M 258 ' + (y + 20) + ' Q 252 ' + (y + 14) + ' 258 ' + (y + 7), '#94a3b8', 2.5);
      s += glass(326, y + 8, 30, 36, 8, r[3] ? '#94a3b8' : '#f0f9ff');
    });
    return svgWrap(312, s);
  }
  function picBoil() {
    function cup(x, up) { return glass(x, 50, 96, 92, 22, '#dbeafe', many(x - 6, 50, [[30, 40], [62, 34], [44, 62], [72, 58], [28, 80], [58, 82]], 5, '#ffffff', BLUE)) + steam(x + 26, 62) + steam(x + 52, 62) + thermo(x + 80, 18, 84, up); }
    return svgWrap(180, cup(40, 18) + cup(240, 13) + T(88, 170, 'A: 100 °C') + T(288, 170, 'B: 102 °C'));
  }
  /* Four drinks with the letters of the options; nothing tells which one stays even */
  function picDrinks() {
    function b(x, fill, cap, bits) {
      return box(x + 22, 12, 26, 13, cap, LINE, 3) + '<path d="M ' + (x + 25) + ' 25 V 38 L ' + (x + 6) + ' 56 V 132 Q ' + (x + 6) + ' 140 ' + (x + 14) + ' 140 H ' + (x + 56) + ' Q ' + (x + 64) + ' 140 ' + (x + 64) + ' 132 V 56 L ' + (x + 45) + ' 38 V 25 Z" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5"/>' + (bits || '');
    }
    var s = b(12, '#fcd9a0', '#64748b') + '<path d="M 26 64 V 126" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none"/>';
    s += b(114, '#fdba74', '#64748b', [[130, 74], [150, 66], [164, 86], [134, 98], [156, 108], [140, 124], [166, 126]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6" ry="3" fill="#ea580c"/>'; }).join(''));
    s += b(216, '#fef08a', '#64748b') + b(318, '#fb923c', '#64748b');
    ['Trà', 'Cam', 'Bắp', 'Cà rốt'].forEach(function (vi, i) { s += T([47, 149, 251, 350][i], 168, vi, ['Tea', 'Orange', 'Corn', 'Carrot'][i]); });
    return svgWrap(206, s);
  }
  function picShake() {
    var s = '<polygon points="84,44 148,44 136,20 96,20" fill="#dbeafe" stroke="' + LINE + '" stroke-width="2.5"/>' + box(84, 44, 64, 96, '#ffffff', LINE, 4) + box(86, 78, 60, 30, '#dbeafe');
    s += curve('M 66 60 Q 56 84 66 108 M 166 60 Q 176 84 166 108', '#64748b', 4);
    s += box(272, 14, 26, 13, '#64748b', LINE, 3) + '<path d="M 275 27 V 40 L 256 58 V 132 Q 256 140 264 140 H 306 Q 314 140 314 132 V 58 L 295 40 V 27 Z" fill="#fdba74" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += curve('M 238 60 Q 228 84 238 108 M 332 60 Q 342 84 332 108', '#64748b', 4);
    return svgWrap(206, s + T(116, 168, 'Sữa', 'Milk') + T(285, 168, 'Nước cam', 'Orange juice'));
  }
  function picMap() {
    var s = '';
    [[20, 14, '#eff6ff', EVEN, 4, BLUE, 'Tinh khiết', 'Pure'], [216, 14, '#fecdd3', EVEN, 3, '#e11d48', 'Dung dịch', 'Solution'], [20, 176, '#f1f5f9', FLOAT, 4, '#64748b', 'Huyền phù', 'Suspension'], [216, 176, '#e0f2fe', FLOAT, 5, '#f59e0b', 'Nhũ tương', 'Emulsion']].forEach(function (c) {
      s += glass(c[0] + 26, c[1], 112, 102, 20, c[2], many(c[0] + 26, c[1] + 2, c[3], c[4], c[5])) + T(c[0] + 82, c[1] + 126, c[6], c[7]);
    });
    return svgWrap(338, s);
  }

  KL.registerLesson({
    id: 'c6-mixtures',
    version: 2,
    minutes: 30,
    summary: q(
      'Nước trong vắt có phải chỉ có nước không, và vì sao nước đường, nước vo gạo, sữa lại khác nhau?',
      'Is crystal-clear water only water, and why are sugar water, rice-washing water and milk different?'
    ),

    terms: [
      { vi: 'chất tinh khiết', en: 'pure substance', note: q('chỉ có một chất và có tính chất xác định, ví dụ nước cất', 'only one substance, with fixed properties, such as distilled water') },
      { vi: 'hỗn hợp', en: 'mixture', note: q('có từ hai chất trở lên; tính chất đổi theo lượng mỗi chất', 'two or more substances; its properties change with the amounts') },
      { vi: 'dung dịch', en: 'solution', note: q('hỗn hợp đồng nhất của dung môi và chất tan, trong suốt, có thể có màu', 'an even mixture of a solvent and a solute; clear, sometimes coloured') },
      { vi: 'huyền phù / nhũ tương', en: 'suspension / emulsion', note: q('hỗn hợp không đồng nhất: huyền phù có hạt rắn lơ lửng, nhũ tương có giọt lỏng lơ lửng', 'uneven mixtures: solid grains float in a suspension, liquid droplets in an emulsion') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Hỗn hợp các chất', en: 'Mixtures' }, url: 'https://www.youtube.com/watch?v=vSrNr4yXYUQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Dung dịch, huyền phù, nhũ tương', en: 'Solutions, suspensions, emulsions' }, url: 'https://www.youtube.com/watch?v=zUyq_VAFzkk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Chất tinh khiết và hỗn hợp', en: 'Pure substances and mixtures' }, url: 'https://www.youtube.com/watch?v=DkeDRnzh02Y' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Pure substances vs mixtures for kids (tiếng Anh)', 'Pure substances vs mixtures (English)'), url: search('pure substances mixtures solutions suspensions kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solute solvent and solubility (tiếng Anh)', 'Solute solvent and solubility (English)'), url: search('solute solvent solution temperature solubility kids') }
    ],

    steps: {
      hook: {
        scenario: q('Cô nhỏ vài giọt nước cất và vài giọt nước khoáng lên hai tấm kính sạch, rồi để khô. Tấm có nước cất vẫn sạch, tấm có nước khoáng còn một vệt trắng.',
          'The teacher puts drops of distilled water and of mineral water on two clean glass plates and lets them dry. The distilled water plate is clean; the mineral water plate has a white mark.'),
        figure: { svg: picHook(), alt: q('Hai chai nước cùng trong suốt. Tấm kính dưới chai nước khoáng có vệt trắng, tấm kia thì không.', 'Two bottles of clear water. The plate under the mineral water has a white mark, the other has none.') },
        text: q('Lúc đầu cả hai loại nước đều trong suốt, nhìn không khác gì nhau.', 'At the start both kinds of water were clear and looked the same.'),
        prompt: q('Vệt trắng cho con biết điều gì về nước khoáng?', 'What does the white mark tell you about mineral water?'),
        options: [
          { text: q('Nước khoáng chỉ có một chất là nước', 'Mineral water is only one substance: water') },
          { text: q('Nước khoáng có chất khác tan ở trong', 'Mineral water has something else dissolved in it') },
          { text: q('Nước khoáng khô đi thì hoá thành bột', 'Mineral water turns into powder when it dries') }
        ],
        answer: 1,
        reveal: q('Nước đã bay hơi hết, vệt trắng là chất khoáng còn lại. Nước trong suốt vẫn có thể chứa chất khác, nên con không uống nước lạ chỉ vì thấy nó trong.',
          'The water has evaporated and the white mark is the minerals left behind. Clear water can still hold other substances, so never drink unknown water just because it looks clear.')
      },

      explore: {
        intro: q('Chọn một chất, đoán xem khuấy vào nước rồi để yên thì cốc nước thế nào. Sau đó hình mới hiện ra.',
          'Pick a substance and predict how the glass looks after stirring and resting. Then the picture appears.'),
        widget: 'c6-mixtures/mix-in-water',
        tasks: [
          { id: 'try-two', auto: true, text: q('Đoán đúng ngay lần đầu ở 2 loại hỗn hợp khác nhau.', 'Predict right the first time for 2 different kinds of mixture.') },
          { id: 'find-all-three', auto: true, text: q('Đoán đúng ngay lần đầu ở cả 3 loại hỗn hợp.', 'Predict right the first time for all 3 kinds of mixture.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một chất hay nhiều chất?', 'One substance or more?'),
            items: [
              { svg: picPure(), alt: q('Cốc nước cất: mọi hạt đều giống nhau.', 'A glass of distilled water: all the particles are the same.'),
                text: q('Nước cất chỉ có một chất là nước, nên nó là chất tinh khiết.', 'Distilled water is only one substance, water, so it is a pure substance.') },
              { svg: picFixed(), alt: q('Nước đá đang tan, nhiệt kế chỉ 0 °C.', 'Melting ice with a thermometer at 0 °C.'),
                text: q('Chất tinh khiết có tính chất xác định: nước đá tinh khiết luôn tan ở 0 °C (áp suất thường).', 'A pure substance has fixed properties: pure ice always melts at 0 °C (normal pressure).') },
              { svg: picMix(), alt: q('Cốc nước đường có hai loại hạt: nước và đường.', 'A glass of sugar water with two kinds of particles: water and sugar.'),
                text: q('Nước đường có hai chất là nước và đường, nên nó là hỗn hợp.', 'Sugar water has two substances, water and sugar, so it is a mixture.') },
              { svg: picVary(), alt: q('Một cốc thêm 1 viên đường, một cốc thêm 3 viên đường.', 'One glass gets 1 sugar cube, the other gets 3.'),
                text: q('Tính chất của hỗn hợp đổi theo lượng mỗi chất: thêm đường thì nước ngọt hơn.', 'The properties of a mixture change with the amounts: more sugar makes the water sweeter.') }
            ]
          },
          {
            type: 'chain',
            title: q('Ba loại hỗn hợp', 'Three kinds of mixture'),
            items: [
              { svg: picSolution(), alt: q('Cốc nước màu hồng, nhìn xuyên qua thấy cái thước ở phía sau.', 'A pink drink; the ruler behind it can be seen through the glass.'),
                text: q('Dung dịch là hỗn hợp đồng nhất: chỗ nào trong cốc cũng giống nhau.', 'A solution is a uniform mixture: every part of the glass is the same.') },
              { svg: picSolute(), alt: q('Viên đường cho vào cốc nước thì thành nước đường.', 'A sugar cube goes into a glass of water and makes sugar water.'),
                text: q('Đường bị hoà tan nên là chất tan; nước dùng để hoà tan nên là dung môi.', 'Sugar gets dissolved, so it is the solute; water does the dissolving, so it is the solvent.') },
              { svg: picSuspension(), alt: q('Cốc nước vo gạo; kính phóng to cho thấy các hạt rắn.', 'A glass of rice-washing water; a magnifier shows solid grains.'),
                text: q('Huyền phù có những hạt rắn nhỏ lơ lửng trong chất lỏng, như nước vo gạo.', 'A suspension has small solid grains floating in a liquid, like rice-washing water.') },
              { svg: picEmulsion(), alt: q('Cốc sữa; kính phóng to cho thấy các giọt tròn.', 'A glass of milk; a magnifier shows round droplets.'),
                text: q('Nhũ tương có những giọt lỏng nhỏ lơ lửng trong một chất lỏng khác, như sữa.', 'An emulsion has small liquid droplets floating in another liquid, like milk.') },
              { svg: picRest(), alt: q('Sau khi để yên: dầu nổi thành một lớp trên nước, còn cốc sữa trông vẫn đều.', 'After resting: oil lies in a layer on the water, while the milk still looks even.'),
                text: q('Có nhũ tương tách lớp rất nhanh như dầu với nước, có loại bền hơn như sữa.', 'Some emulsions split very fast, like oil and water; others last longer, like milk.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đường tan không biến mất: nó tách thành những hạt nhỏ đến mức mắt không thấy. Muốn biết đường còn trong nước không, con không nếm thử mà nhờ người lớn làm bay hơi hết nước rồi xem.',
              'Dissolved sugar does not vanish: it splits into bits too small to see. To check that the sugar is still there, do not taste it; ask an adult to evaporate the water and look.')
          },
          {
            type: 'check',
            question: {
              id: 'c6mx-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Cô thả vài hạt iodine rắn vào cồn. Iodine tan hết, chất lỏng có màu nâu và trong suốt. Câu nào đúng?',
                'The teacher drops a few grains of solid iodine into alcohol. They dissolve, and the liquid is brown and clear. Which is right?'),
              options: [
                { text: q('Cồn là dung môi, iodine là chất tan', 'Alcohol is the solvent, iodine the solute'), correct: true, feedback: q('Đúng rồi. Dung môi không nhất thiết phải là nước.', 'Right. A solvent does not have to be water.') },
                { text: q('Iodine là dung môi, cồn là chất tan', 'Iodine is the solvent, alcohol the solute'), feedback: q('Con xem lại: chất nào bị hoà tan, chất nào dùng để hoà tan?', 'Look again: which one was dissolved, and which one did the dissolving?') },
                { text: q('Ở đây không có dung môi vì không có nước', 'There is no solvent here as there is no water'), feedback: q('Nước chỉ là dung môi hay gặp nhất, chưa phải là dung môi duy nhất.', 'Water is just the most common solvent, not the only one.') }
              ],
              explain: q('Hạt iodine rắn tan vào cồn và phân bố đều. Dung dịch này có màu mà vẫn trong suốt.', 'The solid iodine dissolved in the alcohol and spread evenly. This solution has a colour and is still clear.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c6mx-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picTwoRed(), alt: q('Hai cốc nước cùng màu đỏ: một cốc pha màu thực phẩm, một cốc pha bột gạch.', 'Two glasses of red water: one with food colour, one with brick powder.') },
              prompt: q('Hai cốc nước cùng đỏ: màu thực phẩm tan trong nước, bột gạch nghiền thì không. Để yên đến chiều, cốc bột gạch trông thế nào?',
                'Two glasses of water are both red: food colour dissolves in water, crushed brick does not. By the afternoon, how does the brick glass look?'),
              options: [
                { text: q('Có lớp bột đỏ ở đáy, nước bên trên nhạt màu', 'Red powder at the bottom, paler water above'), correct: true, feedback: q('Đúng rồi. Hạt gạch rắn không tan nên chìm dần.', 'Right. The solid brick grains do not dissolve, so they slowly sink.') },
                { text: q('Vẫn đỏ đều khắp cốc như cốc màu thực phẩm', 'Still evenly red, just like the food colour'), feedback: q('Cùng màu nhưng một cốc có chất tan, một cốc có hạt rắn không tan.', 'Same colour, but one has a dissolved substance and the other has solid grains.') },
                { text: q('Có một lớp chất lỏng màu đỏ nổi lên trên mặt', 'A layer of red liquid floating on the top'), feedback: q('Bột gạch là chất rắn và nặng hơn nước khi so cùng thể tích.', 'Brick powder is solid, and heavier than water for the same volume.') }
              ],
              explain: q('Lúc đầu hai cốc trông giống nhau. Để yên một lúc mới lộ ra cốc nào là huyền phù.', 'At first the two glasses look alike. Resting shows which one is a suspension.')
            }
          },
          {
            type: 'chain',
            title: q('Tan nhanh và tan nhiều là hai chuyện khác nhau', 'Dissolving faster and dissolving more are two different things'),
            items: [
              { svg: picFaster(), alt: q('Ba cốc sau cùng một lúc: cốc để yên còn viên đường to, cốc khuấy và cốc nước ấm chỉ còn mẩu nhỏ.', 'Three glasses after the same time: a big lump is left in the still one, small bits in the stirred one and the warm one.'),
                text: q('Khuấy đều hoặc dùng nước ấm giúp chất rắn tan nhanh hơn.', 'Stirring or using warm water makes a solid dissolve faster.') },
              { svg: picMore(), alt: q('Cùng lượng nước: nước lạnh hoà tan được 2 thìa, nước nóng hoà tan được 5 thìa (minh hoạ).', 'Same amount of water: cold water dissolves 2 spoons, hot water 5 spoons (just a sketch).'),
                text: q('Nước càng nóng thì hoà tan được càng nhiều hầu hết các chất rắn.', 'The hotter the water, the more of most solids it can dissolve.') },
              { svg: picGas(), alt: q('Cá bơi trong nước có nhiều chấm nhỏ là khí oxygen hoà tan.', 'A fish in water with many small dots of dissolved oxygen.'),
                text: q('Chất khí cũng tan được trong nước: cá thở nhờ khí oxygen hoà tan.', 'Gases dissolve in water too: fish breathe the dissolved oxygen.') },
              { svg: picGasWarm(), alt: q('Cốc nước lạnh giữ nhiều chấm khí, cốc nước ấm còn ít chấm khí và bọt bay ra ngoài.', 'The cold glass keeps many gas dots; the warm one keeps few, and bubbles leave it.'),
                text: q('Với chất khí thì ngược lại: nước càng ấm, khí tan được càng ít.', 'For gases it is the other way round: the warmer the water, the less gas dissolves.') }
            ]
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Bốn cốc: chất tinh khiết, dung dịch, huyền phù có hạt rắn, nhũ tương có giọt lỏng.', 'Four glasses: a pure substance, a solution, a suspension with grains, an emulsion with droplets.') },
        keyPoints: [
          { svg: picMix(), alt: q('Hỗn hợp có hai loại hạt.', 'A mixture has two kinds of particles.'), text: q('Chất tinh khiết có một chất; hỗn hợp có từ hai chất.', 'A pure substance has one substance; a mixture has two or more.') },
          { svg: picSuspension(), alt: q('Hạt rắn lơ lửng trong huyền phù.', 'Solid grains floating in a suspension.'), text: q('Dung dịch đồng nhất; huyền phù và nhũ tương không đồng nhất.', 'Solutions are uniform; suspensions and emulsions are not.') },
          { svg: picMore(), alt: q('Nước nóng hoà tan được nhiều thìa hơn nước lạnh.', 'Hot water dissolves more spoons than cold water.'), text: q('Nước nóng hoà tan hầu hết chất rắn nhiều hơn, chất khí ít hơn.', 'Hot water dissolves more of most solids, but less gas.') }
        ],
        links: [
          { lesson: 'c6-states', note: q('Bài Các thể của chất cho con biết nhiệt độ nóng chảy và nhiệt độ sôi của nước tinh khiết.', 'The States of Matter lesson gives the melting and boiling temperatures of pure water.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6mx-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picGasTable(), alt: q('Bảng thử bốn khí. Oxygen và không khí: que còn cháy, nước vôi trong. Nitrogen: que tắt, nước vôi trong. Carbon dioxide: que tắt, nước vôi đục.', 'A table of tests for four gases. Oxygen and air: the flame burns on, limewater stays clear. Nitrogen: the flame goes out, limewater stays clear. Carbon dioxide: the flame goes out, limewater turns cloudy.') },
            prompt: q('Cô thử khí thoát ra từ nước ngọt có ga: que đang cháy thì tắt, nước vôi trong thì hoá đục. Theo bảng, khí nào đã tan trong nước ngọt?',
              'The teacher tests the gas leaving a fizzy drink: a burning stick goes out and clear limewater turns cloudy. By the table, which gas was dissolved in the drink?'),
            options: [
              { text: q('Khí carbon dioxide', 'Carbon dioxide'), correct: true, feedback: q('Đúng rồi. Chỉ khí này khớp với cả hai phép thử.', 'Right. Only this gas matches both tests.') },
              { text: q('Khí nitrogen', 'Nitrogen'), feedback: q('Khí này mới khớp phép thử với que cháy. Con xem thêm cột nước vôi.', 'This one only matches the flame test. Check the limewater column too.') },
              { text: q('Khí oxygen', 'Oxygen'), feedback: q('Con xem lại cột que cháy của khí này.', 'Look again at the flame column for this gas.') },
              { text: q('Không khí thường', 'Ordinary air'), feedback: q('Que cháy trong không khí có tắt ngay không?', 'Does a burning stick go out at once in air?') }
            ],
            explain: q('Khí được nén cho tan vào nước ngọt trong chai kín. Mở nắp ra, một phần khí thoát ra thành bọt.', 'The gas is pressed into the drink in a closed bottle. When you open it, some gas leaves as bubbles.')
          },
          {
            id: 'c6mx-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Ở 100 °C, cô hoà tan hết 487 g đường vào 100 mL nước. Khi nguội về 20 °C, lượng nước đó chỉ còn hoà tan được 204 g. Bao nhiêu gam đường tách ra thành hạt rắn?',
              'At 100 °C the teacher dissolves all 487 g of sugar in 100 mL of water. Cooled to 20 °C, this water can only keep 204 g dissolved. How many grams come out as solid sugar?'),
            options: [
              { text: q('283 g', '283 g'), correct: true, feedback: q('Đúng rồi. Đó là phần đường mà nước nguội không giữ tan được nữa.', 'Right. That is the sugar the cool water can no longer keep dissolved.') },
              { text: q('691 g', '691 g'), feedback: q('Trong cốc chỉ có 487 g đường, nên phần tách ra không thể nhiều hơn thế.', 'There are only 487 g of sugar in the glass, so no more than that can come out.') },
              { text: q('204 g', '204 g'), feedback: q('Đây là phần đường vẫn còn tan trong nước ở 20 °C.', 'This is the sugar that stays dissolved at 20 °C.') },
              { text: q('487 g', '487 g'), feedback: q('Nước nguội vẫn giữ tan được một phần đường, nên không phải tất cả đều tách ra.', 'Cool water still keeps some sugar dissolved, so not all of it comes out.') }
            ],
            explain: q('487 − 204 = 283 (g). Nước nguội hoà tan được ít đường hơn nên phần dư hiện ra thành hạt.', '487 − 204 = 283 (g). Cool water dissolves less sugar, so the extra appears as grains.')
          },
          {
            id: 'c6mx-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picBoil(), alt: q('Hai cốc nước đang sôi có nhiệt kế: cốc A 100 °C, cốc B 102 °C.', 'Two glasses of boiling water with thermometers: glass A 100 °C, glass B 102 °C.') },
            prompt: q('Ở áp suất thường, cô đun hai cốc nước trong suốt. Cốc A sôi ở 100 °C, cốc B sôi ở 102 °C (giả sử). Con kết luận được gì?',
              'At normal pressure the teacher heats two glasses of clear water. Glass A boils at 100 °C, glass B at 102 °C (say). What can you conclude?'),
            options: [
              { text: q('Cốc B không phải là nước tinh khiết', 'Glass B is not pure water'), correct: true, feedback: q('Đúng rồi. Nước tinh khiết không thể có nhiệt độ sôi khác ở cùng áp suất.', 'Right. Pure water cannot boil at another temperature under the same pressure.') },
              { text: q('Cốc B được đun bằng lửa to hơn', 'Glass B was heated on a bigger flame'), feedback: q('Lửa to làm nước sôi mạnh hơn, còn nhiệt độ sôi thì không đổi.', 'A bigger flame makes water boil harder, but the boiling temperature does not change.') },
              { text: q('Cốc B có nhiều nước hơn cốc A', 'Glass B holds more water than glass A'), feedback: q('Nhiều nước thì lâu sôi hơn, chứ nhiệt độ sôi vẫn thế.', 'More water takes longer to boil, but the boiling temperature stays the same.') },
              { text: q('Cả hai cốc đều là nước tinh khiết', 'Both glasses are pure water'), feedback: q('Nếu vậy thì hai nhiệt độ sôi phải thế nào với nhau?', 'If so, how should the two boiling temperatures compare?') }
            ],
            explain: q('Ở áp suất thường, nước tinh khiết luôn sôi ở 100 °C. Có thêm chất tan, như muối, thì nhiệt độ sôi đổi theo lượng chất tan.', 'At normal pressure pure water always boils at 100 °C. With a solute such as salt, the boiling temperature changes with the amount.')
          },
          {
            id: 'c6mx-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Thầy khuấy một chất lạ vào nước, nước đục. Hùng ghi ngay: “Đục nên là huyền phù.” Hùng cần xem thêm điều gì?',
              'The teacher stirs an unknown substance into water and it turns cloudy. Hung writes at once: “Cloudy, so it is a suspension.” What else must he check?'),
            options: [
              { text: q('Thứ lơ lửng là hạt rắn hay giọt lỏng', 'If solid grains or liquid drops are floating'), correct: true, feedback: q('Đúng rồi. Cả huyền phù và nhũ tương đều có thể làm nước đục.', 'Right. Both suspensions and emulsions can look cloudy.') },
              { text: q('Nước trong cốc đục nhiều hay đục ít', 'If the water is very cloudy or a bit cloudy'), feedback: q('Đục nhiều hay ít là do lượng chất cho vào, chưa cho biết loại hỗn hợp.', 'How cloudy it is depends on the amount added, not on the kind of mixture.') },
              { text: q('Nước trong cốc có màu trắng hay màu vàng', 'If the water in the glass is white or yellow'), feedback: q('Loại nào cũng có thể có màu trắng hoặc vàng.', 'Any kind can be white or yellow.') },
              { text: q('Nước trong cốc đang ấm hay đang nguội', 'If the water in the glass is warm or cool'), feedback: q('Nhiệt độ không quyết định tên của loại hỗn hợp.', 'Temperature does not decide the name of the mixture.') }
            ],
            explain: q('Hùng kết luận vội vì mới thấy một dấu hiệu chung của hai loại. Sữa cũng đục mà không phải huyền phù.', 'Hung was too quick: he saw a sign that two kinds share. Milk is cloudy too, and it is not a suspension.')
          },
          {
            id: 'c6mx-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Ba cốc nước như nhau, không khuấy, mỗi cốc 10 g đường. Đường cục to tan hết sau 12 phút, đường hạt sau 5 phút (giả sử). Đường xay mịn thì sao?',
              'Three equal glasses of water, no stirring, 10 g of sugar each. Big lumps dissolve in 12 minutes, grains in 5 minutes (say). What about finely ground sugar?'),
            options: [
              { text: q('Tan hết khi chưa tới 5 phút', 'All dissolved in under 5 minutes'), correct: true, feedback: q('Đúng rồi. Hạt càng nhỏ thì tan càng nhanh.', 'Right. The smaller the grains, the faster they dissolve.') },
              { text: q('Tan hết sau đúng 5 phút', 'All dissolved in exactly 5 minutes'), feedback: q('Con so cục to với hạt: kích thước đổi thì thời gian có đổi không?', 'Compare lumps with grains: when the size changes, does the time change?') },
              { text: q('Tan hết sau hơn 12 phút', 'All dissolved in over 12 minutes'), feedback: q('Con xem lại số liệu: từ cục to sang hạt nhỏ hơn, thời gian tăng hay giảm?', 'Look at the data: from lumps to smaller grains, does the time go up or down?') },
              { text: q('Không tan mà lắng ở đáy cốc', 'It stays undissolved at the bottom'), feedback: q('Xay nhỏ ra thì vẫn là đường, một chất tan được trong nước.', 'Ground sugar is still sugar, which dissolves in water.') }
            ],
            explain: q('Hạt nhỏ thì nước chạm được vào nhiều chỗ hơn. Vì vậy nghiền nhỏ là một cách làm chất rắn tan nhanh.', 'Water touches small grains in more places. So crushing is one way to make a solid dissolve faster.')
          },
          {
            id: 'c6mx-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Chai nước ngọt có ga uống dở một nửa. Muốn ngày mai còn nhiều ga nhất, con nên cất thế nào?',
              'A bottle of fizzy drink is half empty. How should you keep it so that it is as fizzy as possible tomorrow?'),
            options: [
              { text: q('Vặn chặt nắp, để trong ngăn mát tủ lạnh', 'Close it tightly and put it in the fridge'), correct: true, feedback: q('Đúng rồi. Nước lạnh giữ được nhiều khí hoà tan hơn.', 'Right. Cold water keeps more gas dissolved.') },
              { text: q('Vặn chặt nắp, để trên kệ bếp nóng', 'Close it tightly and leave it in a hot kitchen'), feedback: q('Nước ấm lên thì lượng khí nó giữ được thay đổi thế nào?', 'When the water gets warm, how does the gas it can hold change?') },
              { text: q('Mở sẵn nắp, để trong ngăn mát tủ lạnh', 'Leave the cap off and put it in the fridge'), feedback: q('Lạnh là tốt, nhưng nắp mở thì khí đi đâu?', 'Cold is good, but where does the gas go with the cap off?') },
              { text: q('Lắc thật mạnh rồi để trên bàn ăn', 'Shake it hard and leave it on the table'), feedback: q('Lắc mạnh làm khí thoát ra khỏi nước nhanh hơn.', 'Shaking makes the gas leave the drink faster.') }
            ],
            explain: q('Khí tan nhiều hơn trong nước lạnh, và nắp kín giữ khí không bay đi. Cả hai việc đều cần.', 'More gas stays dissolved in cold water, and a tight cap stops it escaping. You need both.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng ba loại hỗn hợp để giải thích đồ uống và hang động.', 'Use the kinds of mixture to explain drinks and caves.'),
        figure: { svg: picShake(), alt: q('Hộp sữa và chai nước cam đang được lắc.', 'A milk carton and an orange juice bottle being shaken.') },
        mission: q('Cùng người lớn xem nhãn 3 đồ uống ở nhà. Tìm loại ghi “Lắc đều trước khi uống” và đoán đó là huyền phù hay nhũ tương.',
          'With an adult, read the labels of 3 drinks at home. Find one that says “Shake well” and guess if it is a suspension or an emulsion.'),
        questions: [
          {
            id: 'c6mx-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picDrinks(), alt: q('Bốn chai: trà trong suốt, nước cam có tép, sữa bắp đục, nước ép cà rốt đục.', 'Four bottles: clear tea, orange juice with pulp, cloudy corn milk, cloudy carrot juice.') },
            prompt: q('Xưởng đóng bốn loại đồ uống như hình. Chai nào không cần in dòng “Lắc đều trước khi uống”?',
              'A workshop bottles the four drinks in the picture. Which bottle does not need the words “Shake well before drinking”?'),
            options: [
              { text: q('Trà đã lọc trong', 'Filtered clear tea'), correct: true, feedback: q('Đúng rồi. Trà trong là dung dịch, để yên vẫn đều.', 'Right. Clear tea is a solution and stays even.') },
              { text: q('Nước cam có tép', 'Orange juice with pulp'), feedback: q('Để lâu, tép cam trong chai nằm ở đâu?', 'After a while, where does the pulp go?') },
              { text: q('Sữa bắp xay đục', 'Cloudy corn milk'), feedback: q('Bột bắp xay có tan hết trong nước không?', 'Does ground corn dissolve completely in water?') },
              { text: q('Nước ép cà rốt đục', 'Cloudy carrot juice'), feedback: q('Nước đục cho biết còn thứ gì đó lơ lửng.', 'Cloudy juice shows that something is still floating in it.') }
            ],
            explain: q('Hỗn hợp không đồng nhất để lâu có thể lắng hoặc tách lớp nên cần lắc. Dung dịch thì không.', 'Uneven mixtures can settle or split over time, so they need shaking. Solutions do not.')
          },
          {
            id: 'c6mx-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Minh nói: “Nước chỉ hoà tan được rất ít đá vôi, nên không thể tạo ra hang động lớn.” Minh quên điều gì?',
              'Minh says: “Water dissolves only a tiny bit of limestone, so it cannot make a big cave.” What did Minh forget?'),
            options: [
              { text: q('Nước chảy qua đá suốt thời gian rất dài', 'Water runs through the rock for a very long time'), correct: true, feedback: q('Đúng rồi. Rất nhiều lần “một chút” cộng lại thành rất nhiều.', 'Right. A tiny bit, very many times, adds up to a lot.') },
              { text: q('Gặp mưa to thì đá vôi tan nhanh như đường', 'In heavy rain limestone dissolves as fast as sugar'), feedback: q('Nếu vậy thì sau mỗi trận mưa, núi đá vôi sẽ ra sao?', 'If so, what would happen to limestone hills after each rain?') },
              { text: q('Nước trong hang luôn nóng hơn nước mưa', 'Water inside a cave is always hotter than rain'), feedback: q('Trong hang thường mát, nên đây không phải lí do.', 'Caves are usually cool, so this is not the reason.') },
              { text: q('Nước mưa là chất tinh khiết nên tan mạnh', 'Rainwater is pure, so it dissolves things better'), feedback: q('Nước mưa có khí từ không khí tan vào, nên nó không tinh khiết.', 'Gases from the air dissolve in rain, so it is not pure.') }
            ],
            explain: q('Mỗi lần nước chỉ lấy đi một chút đá vôi, nhưng việc đó lặp lại suốt hàng triệu năm. Nước mưa có carbon dioxide hoà tan nên ăn mòn đá vôi mạnh hơn nước tinh khiết.', 'Each time the water takes only a little limestone, but this goes on for millions of years. Rain holds dissolved carbon dioxide, so it wears limestone away more than pure water does.')
          },
          {
            id: 'c6mx-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Có ba cốc mất nhãn: nước muối, nước phù sa (nước sông lẫn bùn), dầu ăn vừa lắc với nước. Không nếm, con nhận ra từng cốc bằng cách nào? Mỗi cốc là loại hỗn hợp gì?',
              'Three glasses lost their labels: salt water, muddy river water, and cooking oil just shaken with water. Without tasting, how do you tell them apart? What kind of mixture is each?'),
            points: [
              q('Nước muối: trong, để yên không đổi; là dung dịch', 'Salt water: clear, no change when it rests; a solution'),
              q('Nước phù sa: đục, để yên có bùn lắng xuống; là huyền phù', 'Muddy water: cloudy, mud sinks when it rests; a suspension'),
              q('Dầu ăn với nước: có giọt, để yên có lớp dầu nổi; là nhũ tương', 'Oil and water: droplets, an oil layer rises when it rests; an emulsion')
            ],
            model: q('Con để yên cả ba cốc rồi quan sát. Cốc vẫn trong và đều là nước muối, đó là dung dịch. Cốc có bùn lắng xuống đáy là nước phù sa, đó là huyền phù. Cốc có lớp dầu nổi lên là dầu ăn với nước, lúc vừa lắc nó là nhũ tương.',
              'I let all three glasses rest and watch. The one that stays clear and even is salt water, a solution. The one with mud at the bottom is river water, a suspension. The one with an oil layer on top is oil and water; when just shaken it is an emulsion.'),
            explain: q('Để yên rồi quan sát là cách phân biệt an toàn. Con không nếm chất lạ.', 'Letting them rest and watching is a safe way to tell. Never taste unknown things.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-mx-pure', front: q('Chất tinh khiết khác hỗn hợp ở điểm nào?', 'How does a pure substance differ from a mixture?'), back: q('Chất tinh khiết chỉ có một chất, tính chất xác định. Hỗn hợp có từ hai chất, tính chất đổi theo lượng mỗi chất.', 'A pure substance has one substance and fixed properties. A mixture has two or more, and its properties change with the amounts.'), figure: { svg: picMix(), alt: q('Hỗn hợp nước và đường.', 'A mixture of water and sugar.') } },
          { id: 'r-mx-sol', front: q('Dung dịch là gì? Cho ví dụ chất tan và dung môi.', 'What is a solution? Give an example of a solute and a solvent.'), back: q('Dung dịch là hỗn hợp đồng nhất của chất tan và dung môi. Trong nước đường, đường là chất tan, nước là dung môi.', 'A solution is a uniform mixture of a solute and a solvent. In sugar water, sugar is the solute and water the solvent.'), figure: { svg: picSolute(), alt: q('Chất tan và dung môi tạo thành dung dịch.', 'A solute and a solvent make a solution.') } },
          { id: 'r-mx-susp', front: q('Phân biệt huyền phù và nhũ tương.', 'Tell a suspension from an emulsion.'), back: q('Huyền phù có hạt rắn lơ lửng trong chất lỏng. Nhũ tương có giọt chất lỏng này lơ lửng trong chất lỏng khác.', 'A suspension has solid grains floating in a liquid. An emulsion has droplets of one liquid floating in another.'), figure: { svg: picEmulsion(), alt: q('Giọt lỏng trong nhũ tương.', 'Droplets in an emulsion.') } },
          { id: 'r-mx-temp', front: q('Nước nóng lên thì chất rắn và chất khí tan được nhiều hơn hay ít hơn?', 'When water gets hotter, does it dissolve more or less of a solid and of a gas?'), back: q('Hầu hết chất rắn tan được nhiều hơn, còn chất khí tan được ít hơn.', 'More of most solids, but less gas.'), figure: { svg: picGasWarm(), alt: q('Nước ấm giữ ít khí hơn nước lạnh.', 'Warm water holds less gas than cold water.') } },
          { id: 'r-mx-fast', front: q('Ba cách giúp chất rắn tan nhanh hơn trong nước?', 'Three ways to make a solid dissolve faster in water?'), back: q('Khuấy đều, nghiền nhỏ chất rắn, dùng nước ấm (nhờ người lớn).', 'Stir it, crush the solid, or use warm water (with an adult).'), figure: { svg: picFaster(), alt: q('Để yên thì tan chậm, khuấy hoặc nước ấm thì tan nhanh.', 'Slow when still, fast when stirred or warm.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

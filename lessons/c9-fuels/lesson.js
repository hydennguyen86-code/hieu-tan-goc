/* Lesson: c9-fuels, v2. Sources read 2026-12-25:
 * - NIST Chemistry WebBook, enthalpy of combustion of the gases (to liquid water): methane 890.7 kJ/mol, propane 2219.2 kJ/mol (50.3 kJ/g, "about 50"
 *   in p5), butane 2877.5 kJ/mol: https://webbook.nist.gov/cgi/cbook.cgi?ID=C74986&Mask=1 (C74828, C106978). Boiling points, Mask=4: propane −42 °C,
 *   butane 0 ± 1 °C (−0.5 °C in tables), C₅H₁₂ 36, C₇H₁₆ 98, C₈H₁₈ 126, C₁₂H₂₆ 216, C₁₃H₂₈ 234 ± 2, C₁₇H₃₆ 302, C₁₈H₃₈ 316, C₂₂H₄₆ 369 °C.
 * - U.S. EIA, crude oil comes from tiny sea life (diatoms) and sits in tiny spaces of rock: https://www.eia.gov/energyexplained/oil-and-petroleum-products/
 *   natural gas has no smell, an odorant is added: https://www.eia.gov/energyexplained/natural-gas/
 *   distillation, light fractions on top, heavy at the bottom, cracking is a later step: https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-the-refining-process.php
 * - Penn State FSC 432, cut points differ between refineries (search summary only); the tower of the game is a simplified one:
 *   https://courses.ems.psu.edu/fsc432/content/cut-points
 * - Petrovietnam, Bạch Hổ field, oil mostly from cracked granite (search summary only): https://pvn.vn/DataStore/Documents/2021/Tin%20bai%20TCDK/T%2011/p.37-44%20-%20Tran%20Van%20Hoi.pdf
 * - UK HSE, LPG is heavier than air, settles in low places, odorant added: https://www.hse.gov.uk/GAS/lpg/about.htm
 * - US CDC, carbon monoxide has no colour and no smell; headache, dizziness, upset stomach; gas stoves, charcoal: https://www.cdc.gov/carbon-monoxide/about/index.html
 * - Vietnam Fire and Rescue Police advice for a gas smell (valve, open doors, no switches or fans, go outside, call): https://lsvn.vn/cuc-canh-sat-pccc-va-cnch-khuyen-cao-an-toan-trong-su-dung-gas-a183076.html
 * The shares 75% and 95% of methane are typical values; they differ from field to field.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e', GREY = '#334155';
  var GAS = '#fde68a', OIL = '#57534e', WATER = '#bae6fd', ROCK = '#d6c7a8';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function rect(x, y, w, h, fill, line, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, line, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function path(d, fill, line, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  /** a flame w wide and h high standing on (x, y) */
  function flame(x, y, w, h, fill, line) { return path('M' + x + ',' + (y - h) + ' C' + (x + w * 0.7) + ',' + (y - h * 0.5) + ' ' + (x + w * 0.6) + ',' + y + ' ' + x + ',' + y + ' C' + (x - w * 0.6) + ',' + y + ' ' + (x - w * 0.7) + ',' + (y - h * 0.5) + ' ' + x + ',' + (y - h) + ' Z', fill, line, 2); }
  function derrick(x, y) { return path('M' + (x - 26) + ',' + y + ' L' + (x - 6) + ',' + (y - 70) + ' H' + (x + 6) + ' L' + (x + 26) + ',' + y + ' M' + (x - 20) + ',' + (y - 20) + ' H' + (x + 20) + ' M' + (x - 14) + ',' + (y - 44) + ' H' + (x + 14), null, GREY, 4); }

  var picHook = card(rect(0, 92, 400, 34, WATER) + rect(0, 126, 400, 114, ROCK) + path('M0,126 H400', null, '#78716c', 4) + rect(82, 74, 76, 10, '#64748b', GREY) + path('M92,84 V124 M148,84 V124', null, GREY, 5) + derrick(120, 74) + path('M120,84 V170', null, GREY, 5) +
    path('M20,150 H70 M172,146 H226 M24,214 H64', null, '#a8977a', 4) + '<ellipse cx="120" cy="200" rx="46" ry="28" fill="#ffffff" stroke="#334155" stroke-width="3"/>' + same(120, 210, '?', RED, 30) + lab(306, 190, '3 000 m', '3,000 m', INK), 240);

  /* old sea, buried remains, oil and gas: one under the other */
  var picOrigin = card(rect(14, 14, 190, 62, WATER) + [[36, 32], [70, 48], [104, 30], [140, 50], [176, 34], [54, 62], [122, 64]].map(function (p) { return circle(p[0], p[1], 5, '#86efac', GREEN); }).join('') +
    rect(14, 76, 190, 62, ROCK) + path('M20,92 H86 M112,96 H196', null, '#a8977a', 3) + [[36, 126], [64, 120], [92, 127], [120, 121], [148, 127], [178, 122]].map(function (p) { return circle(p[0], p[1], 5, '#a3b18a', '#4d5b36'); }).join('') +
    rect(14, 138, 190, 68, '#b8a27c') + [[40, 188], [68, 182], [96, 190], [126, 183], [152, 190], [180, 184]].map(function (p) { return circle(p[0], p[1], 7, OIL); }).join('') + [[54, 160], [110, 158], [166, 162]].map(function (p) { return circle(p[0], p[1], 6, GAS, AMBER); }).join('') +
    lab(222, 46, 'Biển cổ xưa', 'Ancient sea', BLUE, 22, 'start') + lab(222, 104, 'Bùn, cát đè', 'Mud and sand', AMBER, 22, 'start') + lab(222, 170, 'Dầu, khí', 'Oil and gas', INK, 22, 'start'), 220);

  /* a dome of porous rock: grains everywhere, the gaps hold gas, oil or salt water */
  function depositInner() {
    var grains = '';
    for (var r = 0; r < 7; r++) for (var c = 0; c < 9; c++) {
      var x = 30 + c * 23 + (r % 2) * 11, y = 62 + r * 23, top = 44 + Math.pow((x - 124) / 104, 2) * 62;
      if (y - 12 > top && x < 221) grains += circle(x, y, 8, ROCK, '#8a7650', 'grain');
    }
    return path('M16,214 V106 Q124,-18 232,106 V214 Z', '#e7e5e4') + '<path class="gas" d="M52,84 Q124,14 196,84 Z" fill="' + GAS + '"/><path class="oil" d="M52,84 H196 L232,112 V140 H16 V112 Z" fill="' + OIL + '"/><rect class="brine" x="16" y="140" width="216" height="74" fill="' + WATER + '"/>' + grains +
      path('M16,214 V106 Q124,-18 232,106 V214 Z', null, GREY, 4);
  }
  var picDeposit = card(depositInner() + lab(244, 72, 'Khí mỏ dầu', 'Oil-field gas', AMBER, 22, 'start') + lab(244, 126, 'Dầu thô', 'Crude oil', INK, 22, 'start') + lab(244, 184, 'Nước mặn', 'Salt water', BLUE, 22, 'start'), 228);

  /* 20 squares for 100% of the gas: one square is 5% */
  function squares(x, n, cls) {
    var s = '';
    for (var i = 0; i < 20; i++) s += rect(x + 28 * (i % 5), 56 + 28 * Math.floor(i / 5), 26, 26, i < n ? '#93c5fd' : '#fde68a', '#ffffff', 3, cls + (i < n ? ' ch4' : ' other'));
    return s;
  }
  var picGases = card(lab(100, 30, 'Khí mỏ dầu', 'Oil-field gas', AMBER) + squares(31, 15, 'a') + same(100, 204, '75% CH₄', BLUE) + lab(289, 30, 'Khí thiên nhiên', 'Natural gas', BLUE) + squares(219, 19, 'b') + same(289, 204, '95% CH₄', BLUE), 220);

  var picWell = card(rect(0, 104, 400, 126, ROCK) + path('M0,104 H400', null, '#78716c', 4) + '<ellipse cx="120" cy="186" rx="92" ry="32" fill="' + GAS + '" stroke="#92400e" stroke-width="3"/>' + rect(112, 60, 16, 108, '#ffffff', GREY) +
    S.arrow(120, 162, 120, 24, RED) + S.arrow(56, 186, 96, 186, RED) + S.arrow(184, 186, 144, 186, RED) + lab(306, 62, 'Áp suất nhỏ', 'Low pressure', INK) + lab(306, 186, 'Áp suất lớn', 'High pressure', RED), 230);

  /* one bead for one carbon atom */
  function chain(y, n) {
    var p = [], s = '';
    for (var i = 0; i < n; i++) p.push([26 + i * 19, y + (i % 2 ? 7 : -7)]);
    s += path('M' + p.map(function (a) { return a.join(','); }).join(' L'), null, GREY, 3);
    return s + p.map(function (a) { return circle(a[0], a[1], 7, '#cbd5e1', GREY, 'c' + n); }).join('');
  }
  var picMolecules = card(lab(334, 32, 'Sôi ở', 'Boils at', RED) + chain(64, 3) + same(118, 72, 'C₃H₈', INK, 22, 'start') + same(334, 78, '−42 °C', RED) + chain(116, 8) + same(190, 124, 'C₈H₁₈', INK, 22, 'start') + same(334, 124, '126 °C', RED) +
    chain(168, 12) + same(334, 176, '216 °C', RED) + same(130, 212, 'C₁₂H₂₆', INK), 226);

  function towerInner() {
    var s = rect(150, 14, 110, 196, '#e0f2fe', GREY, 22) + path('M151.5,78 H258.5 V122 H151.5 Z', '#fef3c7') + path('M151.5,122 H258.5 V188 Q258.5,208.5 238,208.5 H172 Q151.5,208.5 151.5,188 Z', '#fecaca');
    [66, 104, 142, 178].forEach(function (y, i) { s += path(i % 2 ? 'M152,' + y + ' H228' : 'M182,' + y + ' H258', null, GREY, 4) + S.arrow(264, y, 304, y, AMBER, 4); });
    s += path('M205,18 V8 H300', null, AMBER, 4) + S.arrow(205, 200, 205, 154, RED, 4) + S.arrow(205, 134, 205, 116, RED, 4) + S.arrow(205, 96, 205, 78, RED, 4);
    return s + rect(22, 150, 76, 60, '#e2e8f0', GREY, 6) + flame(60, 206, 30, 44, '#fb923c', '#c2410c') + S.arrow(102, 188, 144, 188, OIL);
  }
  var picTower = card(towerInner() + lab(76, 44, 'Mát hơn', 'Cooler', BLUE) + lab(66, 118, 'Lò nung', 'Furnace', INK) + lab(346, 74, 'Nhẹ', 'Light', AMBER) + lab(346, 182, 'Nặng', 'Heavy', AMBER) + lab(205, 238, 'Nóng nhất', 'Hottest', RED), 272);

  function use(old, vi, en, fill, icon) {   // rows 58 apart; the icons were drawn for rows 52 apart
    var i = (old - 10) / 52, y = 10 + 58 * i;
    return rect(14, y, 190, 54, fill, GREY, 8) + lab(109, y + 22, vi, en, INK) + '<g transform="translate(0 ' + (6 * i + 4) + ')">' + icon + '</g>' + path('M212,' + (y + 26) + ' H238', null, '#64748b', 4);
  }
  function wheel(x, y) { return circle(x, y, 9, '#ffffff', INK); }
  var picUses = card(
    use(10, 'Khí hoá lỏng', 'LPG', GAS, path('M272,46 H352 M284,46 V52 M340,46 V52', null, GREY, 4) + flame(296, 42, 14, 24, '#60a5fa', BLUE) + flame(312, 42, 14, 28, '#60a5fa', BLUE) + flame(328, 42, 14, 24, '#60a5fa', BLUE)) +
    use(62, 'Xăng', 'Petrol', '#fed7aa', wheel(284, 96) + wheel(342, 96) + path('M284,96 L294,82 H318 L330,72 L342,96', null, INK, 4) + path('M298,84 H322 L316,98 H302 Z', '#dc2626', INK, 2) + path('M278,80 H304 M330,72 L322,66', null, INK, 6)) +
    use(114, 'Dầu hoả', 'Kerosene', '#fdba74', path('M262,140 L278,132 H340 Q360,134 360,138 Q360,142 340,144 H278 Z', '#e2e8f0', GREY, 2.5) + path('M300,144 L286,158 H298 L322,144 Z', '#94a3b8', GREY, 2.5) + path('M266,136 L258,120 H268 L280,132 Z', '#94a3b8', GREY, 2.5)) +
    use(166, 'Dầu diesel', 'Diesel', '#d6d3d1', rect(262, 172, 60, 26, '#93c5fd', GREY, 2) + path('M324,198 V180 H342 L352,190 V198 Z', '#e2e8f0', GREY, 2.5) + wheel(280, 200) + wheel(338, 200)) +
    use(218, 'Nhựa đường', 'Bitumen', '#a8a29e', path('M290,222 H326 L354,262 H262 Z', '#44403c') + path('M308,226 V232 M308,238 V246 M308,252 V260', null, '#ffffff', 4)), 304);

  var picStates = card(path('M30,120 L118,96 L122,116 L34,140 Z', '#a16207', '#713f12') + path('M30,150 H122 V130 H30 Z', '#ca8a04', '#713f12') + circle(76, 74, 14, '#44403c', INK) + circle(50, 84, 12, '#57534e', INK) +
    rect(158, 74, 84, 78, '#fca5a5', RED, 8) + path('M170,74 V60 H204 V74 M222,74 V58 H234 V74', null, RED, 5) + path('M172,90 L228,138 M228,90 L172,138', null, RED, 4) +
    rect(298, 78, 68, 76, '#93c5fd', BLUE, 18) + rect(322, 62, 20, 16, '#64748b', GREY) + path('M308,72 V52 H356 V72', null, BLUE, 5) + lab(76, 186, 'Rắn', 'Solid') + lab(200, 186, 'Lỏng', 'Liquid') + lab(332, 186, 'Khí', 'Gas'), 218);

  function burner(x, y) { return rect(x - 44, y, 88, 12, '#64748b', GREY, 4) + rect(x - 10, y + 12, 20, 14, '#94a3b8', GREY); }
  var picBurn = card(lab(100, 28, 'Đủ khí O₂', 'Enough O₂', BLUE) + lab(300, 28, 'Thiếu khí O₂', 'Too little O₂', RED) + [70, 100, 130].map(function (x) { return flame(x, 124, 22, 56, '#93c5fd', '#2563eb'); }).join('') + burner(100, 126) +
    [270, 300, 330].map(function (x) { return flame(x, 124, 26, 58, '#fcd34d', '#d97706'); }).join('') + burner(300, 126) + [[262, 60], [290, 58], [318, 60], [342, 62], [306, 64]].map(function (p) { return circle(p[0], p[1], 4, '#292524'); }).join('') +
    same(200, 192, 'CH₄ + 2O₂ → CO₂ + 2H₂O', BLUE) + same(200, 228, '2CH₄ + 3O₂ → 2CO + 4H₂O', RED), 244);

  function room(x) { return rect(x, 14, 176, 150, '#ffffff', GREY, 4); }
  function dots(x, ys, fill) { var s = ''; ys.forEach(function (y, r) { for (var i = 0; i < 7; i++) s += circle(x + 16 + i * 24 + (r % 2) * 8 - 4, y, 5, fill, GREY); }); return s; }
  var picRoom = card(room(14) + dots(14, [28, 44, 60], '#93c5fd') + S.arrow(102, 146, 102, 84, '#2563eb') + room(210) + dots(210, [120, 136, 152], '#fdba74') + S.arrow(298, 34, 298, 100, '#c2410c') +
    lab(102, 194, 'Khí methane', 'Methane', BLUE) + lab(298, 194, 'Gas bình', 'Bottled gas', '#9a3412') + same(102, 244, 'M = 16', BLUE) + same(298, 244, 'M = 44, 58', '#9a3412'), 260);

  function pot(x) { return rect(x - 50, 50, 100, 56, '#cbd5e1', GREY, 8) + path('M' + (x - 56) + ',48 H' + (x + 56) + ' M' + (x - 8) + ',40 H' + (x + 8), null, GREY, 5); }
  var picPot = card(pot(100) + flame(78, 144, 18, 30, '#93c5fd', '#2563eb') + flame(100, 144, 18, 30, '#93c5fd', '#2563eb') + flame(122, 144, 18, 30, '#93c5fd', '#2563eb') + burner(100, 146) +
    pot(300) + [234, 366].map(function (x) { return flame(x, 144, 26, 100, '#fdba74', '#c2410c'); }).join('') + [270, 300, 330].map(function (x) { return flame(x, 144, 20, 32, '#93c5fd', '#2563eb'); }).join('') + burner(300, 146) +
    lab(100, 204, 'Lửa vừa đáy', 'Flame fits', GREEN) + lab(300, 204, 'Lửa trùm ra', 'Flame spills', RED), 236);

  /* p3: what 100 mL of each sample holds (invented) */
  var ROWS = [['CH₄', 94, 76], ['C₂H₆', 4, 10], ['C₃H₈', 1, 8], ['C₄H₁₀', 1, 6]];
  var picSamples = card(rect(14, 12, 372, 214, '#ffffff', GREY, 6) + path('M14,60 H386 M150,12 V226 M268,12 V226', null, '#94a3b8', 2) + lab(209, 32, 'Mẫu A', 'Gas A', BLUE) + lab(327, 32, 'Mẫu B', 'Gas B', AMBER) +
    ROWS.map(function (r, i) { var y = 88 + i * 41; return same(82, y, r[0]) + same(209, y, r[1] + ' mL', BLUE) + same(327, y, r[2] + ' mL', AMBER); }).join(''), 238);

  var picSummary = card(rect(14, 14, 372, 54, GAS, AMBER, 10) + lab(200, 36, 'Khí từ mỏ khí, mỏ dầu', 'Natural and oil-field gas', AMBER) + rect(14, 82, 150, 60, '#d6d3d1', INK, 10) + lab(89, 106, 'Dầu thô', 'Crude oil', INK) +
    S.arrow(172, 112, 214, 112, '#64748b') + rect(222, 82, 164, 60, '#e2e8f0', GREY, 10) + lab(304, 106, 'Chưng cất', 'Distillation', INK) + S.arrow(304, 148, 304, 174, '#64748b') +
    rect(14, 182, 372, 60, '#fed7aa', '#c2410c', 10) + lab(200, 206, 'Gas, xăng, dầu, nhựa đường', 'LPG, petrol, oils, bitumen', '#7c2d12') + rect(14, 256, 372, 60, '#dcfce7', GREEN, 10) + lab(200, 280, 'Tiết kiệm, thoáng khí', 'Save fuel, let air in', GREEN), 330);

  KL.registerLesson({
    id: 'c9-fuels',
    version: 2,
    minutes: 30,
    summary: q(
      'Từ dầu thô đen sánh dưới lòng đất, làm sao tách ra cả gas, xăng, dầu hoả lẫn nhựa đường? Và gas bị rò thì đọng ở đâu trong nhà?',
      'How does thick black crude oil from underground yield gas, petrol, kerosene and bitumen? And where in a house does leaked gas gather?'
    ),
    terms: [
      { vi: 'dầu mỏ', en: 'crude oil (petroleum)' },
      { vi: 'khí mỏ dầu', en: 'oil-field gas' },
      { vi: 'khí thiên nhiên', en: 'natural gas' },
      { vi: 'chưng cất dầu mỏ', en: 'fractional distillation' },
      { vi: 'khí hoá lỏng (LPG)', en: 'liquefied petroleum gas (LPG)' },
      { vi: 'nhiên liệu', en: 'fuel' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nguồn nhiên liệu', en: 'Fuel sources' }, url: 'https://www.youtube.com/watch?v=ziljRrHcN4s' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Dầu mỏ và khí thiên nhiên', en: 'Petroleum and natural gas' }, url: 'https://www.youtube.com/watch?v=aQa02tCEXW8' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Dùng nhiên liệu an toàn', en: 'Using fuels safely' }, url: 'https://www.youtube.com/watch?v=adkvVBMJmxM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tháp chưng cất dầu mỏ (tiếng Anh)', 'Fractional distillation of crude oil (English)'), url: search('fractional distillation of crude oil fractions chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sử dụng nhiên liệu tiết kiệm và an toàn (tiếng Anh)', 'Using fossil fuels safely and efficiently (English)'), url: search('fossil fuels crude oil natural gas efficiency safety') }
    ],
    steps: {
      hook: {
        scenario: q('Ngoài khơi Vũng Tàu, mũi khoan xuyên qua hàng nghìn mét đá rồi chạm tới dầu mỏ.', 'Off the coast of Vung Tau in southern Vietnam, a drill goes through thousands of metres of rock and reaches oil.'),
        figure: { svg: picHook, alt: q('Giàn khoan trên biển, ống khoan đi sâu xuống đá, chỗ có dầu còn là dấu hỏi.', 'A drilling platform at sea, a pipe going deep into rock, and a question mark where the oil is.') },
        prompt: q('Con đoán dầu nằm ở dưới đó thế nào?', 'How do you think the oil sits down there?'),
        options: [
          { text: q('Nằm trong lỗ nhỏ, khe nứt của đá', 'In small holes and cracks of the rock') },
          { text: q('Đọng thành hồ lớn trong hang đá', 'As a big lake inside a rock cave') },
          { text: q('Chảy thành dòng như sông ngầm', 'Flowing like an underground river') }
        ],
        answer: 0,
        reveal: q('Dưới đó không có hồ dầu nào. Dầu nằm trong các lỗ và khe nứt li ti của đá, giống nước ngấm trong miếng bọt biển. Ở mỏ Bạch Hổ, phần lớn dầu lấy lên từ đá granite nứt nẻ.', 'There is no lake of oil. The oil fills tiny holes and cracks in the rock, like water in a sponge. At Vietnam’s Bach Ho field, most of the oil comes from cracked granite.')
      },
      explore: {
        intro: q('**Tháp chưng cất:** đoán mỗi chất ra ở cửa nào. **Khí rò:** đoán khí bay về đâu. Mỗi câu chỉ tính lần đoán đầu. Tháp ở đây đã vẽ đơn giản hơn tháp thật.', '**Distillation tower:** guess which outlet each substance leaves by. **Leaking gas:** guess where the gas goes. Only the first guess of each case counts. This tower is simpler than a real one.'),
        widget: 'c9-fuels/distillation-tower',
        tasks: [
          { id: 'c9fu-t1', auto: true, text: q('Mở Tháp chưng cất. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Distillation tower. Guess right the first time in 4 different cases.') },
          { id: 'c9fu-t2', auto: true, text: q('Mở Khí rò. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Leaking gas. Guess right the first time in 4 different cases.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Dầu và khí ở dưới đất', 'Oil and gas underground'),
            items: [
              { svg: picOrigin, alt: q('Sinh vật tí hon trong biển cổ, xác bị bùn cát đè, lâu ngày thành dầu và khí.', 'Tiny life in an ancient sea is buried under mud and sand and slowly becomes oil and gas.'),
                text: q('Xác sinh vật biển bị bùn cát chôn vùi. Sức nén và hơi nóng biến chúng thành dầu và khí sau hàng triệu năm.', 'Dead sea life was buried in mud and sand. Pressure and heat turned it into oil and gas over millions of years.') },
              { svg: picDeposit, alt: q('Vòm đá xốp có ba lớp từ trên xuống: khí mỏ dầu, dầu thô, nước mặn.', 'A dome of porous rock with three layers from the top: oil-field gas, crude oil, salt water.'),
                text: q('Mỏ dầu thường có ba lớp trong đá xốp. Khí nhẹ nhất ở trên, dầu ở giữa, nước mặn ở dưới.', 'An oil field often has three layers in porous rock. Gas, the lightest, is on top, oil is in the middle, salt water below.') },
              { svg: picGases, alt: q('Mỗi ô là 5%. Khí mỏ dầu có 15 ô methane trên 20 ô, khí thiên nhiên có 19 ô.', 'Each square is 5%. Oil-field gas has 15 methane squares out of 20, natural gas has 19.'),
                text: q('Khí mỏ dầu có khoảng 75% methane, còn lại là ethane, propane, butane. Khí thiên nhiên có khoảng 95% methane.', 'Oil-field gas is about 75% methane, the rest mostly ethane, propane and butane. Natural gas is about 95% methane.') },
              { svg: picWell, alt: q('Khí trong mỏ bị nén, khoan tới thì khí theo ống phun lên mặt đất.', 'Gas in the field is squeezed; when the well reaches it, gas shoots up the pipe.'),
                text: q('Khí thiên nhiên bị nén mạnh dưới mỏ, áp suất lớn hơn áp suất không khí. Khoan tới là khí tự phun lên.', 'Natural gas is squeezed hard underground, above air pressure. Once the well reaches it, it shoots up by itself.') }
            ]
          },
          {
            type: 'chain',
            title: q('Tách dầu thô', 'Separating crude oil'),
            items: [
              { svg: picMolecules, alt: q('Mỗi hạt là một nguyên tử C. C₃H₈ sôi ở −42 °C, C₈H₁₈ ở 126 °C, C₁₂H₂₆ ở 216 °C.', 'Each bead is one C atom. C₃H₈ boils at −42 °C, C₈H₁₈ at 126 °C, C₁₂H₂₆ at 216 °C.'),
                text: q('Dầu thô là hỗn hợp nhiều hydrocarbon. Phân tử càng dài càng hút nhau mạnh, nên phải nóng hơn mới sôi.', 'Crude oil is a mixture of many hydrocarbons. Longer molecules attract each other more, so they boil at higher temperatures.') },
              { svg: picTower, alt: q('Dầu thô qua lò nung vào đáy tháp nóng nhất. Hơi bay lên chỗ mát hơn và được lấy ra ở nhiều khay.', 'Crude oil goes through a furnace into the hottest part, the bottom. Vapour rises to cooler parts and is taken out at several trays.'),
                text: q('Hơi dầu bay lên, càng cao tháp càng mát. Mỗi chất hoá lỏng ở khay nguội xuống dưới nhiệt độ sôi của nó.', 'Oil vapour rises, and the tower is cooler higher up. Each substance turns liquid at a tray just below its boiling point.') },
              { svg: picUses, alt: q('Khí hoá lỏng cho bếp gas, xăng cho xe máy, dầu hoả cho máy bay, dầu diesel cho xe tải, nhựa đường cho mặt đường.', 'LPG for stoves, petrol for motorbikes, kerosene for planes, diesel for lorries, bitumen for roads.'),
                text: q('Mỗi phần có việc riêng. Naphtha, phần lỏng nhẹ gần xăng, còn được chế thành ethylene, nguyên liệu của nhiều loại nhựa.', 'Each fraction has its job. Naphtha, a light liquid close to petrol, is also turned into ethylene, from which many plastics are made.') }
            ]
          },
          {
            type: 'chain',
            title: q('Đốt nhiên liệu', 'Burning fuels'),
            items: [
              { svg: picStates, alt: q('Củi và than là nhiên liệu rắn, can xăng là nhiên liệu lỏng, gas là nhiên liệu khí.', 'Wood and coal are solid fuels, petrol in a can is liquid, bottled gas is a gas fuel.'),
                text: q('Nhiên liệu là chất cháy được, khi cháy toả nhiệt và phát sáng. Có nhiên liệu rắn, lỏng (cả ethanol) và khí.', 'A fuel burns and gives off heat and light. Fuels can be solid, liquid (ethanol too) or gas.') },
              { svg: picBurn, alt: q('Đủ oxygen, lửa xanh, CH₄ + 2O₂ → CO₂ + 2H₂O. Thiếu oxygen, lửa vàng, 2CH₄ + 3O₂ → 2CO + 4H₂O.', 'With enough oxygen the flame is blue, CH₄ + 2O₂ → CO₂ + 2H₂O. With too little it is yellow, 2CH₄ + 3O₂ → 2CO + 4H₂O.'),
                text: q('Thiếu không khí, nhiên liệu cháy dở. Lửa ngả vàng, có muội than, toả ít nhiệt hơn và sinh khí độc CO.', 'With too little air, fuel burns only partly. The flame turns yellow, with soot, less heat and poisonous CO gas.') },
              { svg: picPot, alt: q('Nồi có lửa vừa đáy và nồi có lửa trùm ra hai bên thành nồi.', 'One pot with a flame that fits its base and one with flames spilling up its sides.'),
                text: q('Lửa trùm ra ngoài đáy nồi chỉ hâm nóng không khí. Vặn lửa vừa đáy và đậy vung thì đỡ tốn gas.', 'A flame that spills past the pot only warms the air. Fit the flame to the base and use a lid to save gas.') },
              { svg: picRoom, alt: q('Methane bay lên trần. Propane và butane trong bình gas chìm xuống sàn.', 'Methane rises to the ceiling. Propane and butane from a gas bottle sink to the floor.'),
                text: q('Không khí có M khoảng 29. Methane nhẹ hơn nên bay lên. Propane, butane trong bình gas nặng hơn nên đọng sát sàn.', 'Air has M of about 29. Methane is lighter and rises. Propane and butane from a gas bottle are heavier and stay near the floor.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Ngửi thấy mùi gas thì mở cửa, khoá van, không bật tắt công tắc hay quạt, ra ngoài báo người lớn. Con không tự đốt gì ở nhà.', 'If you smell gas, open the doors, close the valve, touch no switch or fan, go outside and tell an adult. Never burn things yourself at home.') },
          { type: 'callout', kind: 'warning', text: q('Khí CO không màu, không mùi, hít nhiều có thể chết. Không đốt than hay chạy bếp trong phòng đóng kín, không thông gió.', 'CO gas has no colour and no smell, and breathing a lot of it can kill. Never burn coal or run a stove in a closed room without ventilation.') },
          { type: 'callout', kind: 'myth', text: q('“Gas vốn có mùi hôi.” Không phải. Propane, butane, methane đều không mùi. Người ta pha thêm chất có mùi để con biết khi gas rò.', '“Gas smells bad by nature.” No. Propane, butane and methane have no smell. A smelly substance is added so that you notice a leak.') },
          { type: 'callout', kind: 'myth', text: q('“Dầu mỏ là xác khủng long.” Chưa đúng. Phần lớn dầu mỏ do sinh vật biển tí hon như tảo để lại.', '“Oil is made of dead dinosaurs.” Not so. Most oil comes from tiny sea life such as algae.') },
          { type: 'text', text: q('Xăng đựng trong bình đúng chuẩn. Bình gas để nơi thoáng, xa lửa. Than, dầu, khí cần hàng triệu năm mới có, khi cháy lại thải CO₂, nên ta dùng tiết kiệm.', 'Keep petrol in approved containers and gas bottles in airy places away from fire. Coal, oil and gas took millions of years to form and give off CO₂, so use them sparingly.') },
          {
            type: 'check',
            question: {
              id: 'c9fu-c1', type: 'mcq',
              prompt: q('Một giếng hút dầu từ lớp giữa của mỏ. Nhiều năm sau, giếng hút lên ngày càng nhiều nước mặn. Vì sao?', 'A well pumps oil from the middle layer of a field. Years later it brings up more and more salt water. Why?'),
              options: [
                { text: q('Nước ở lớp dưới dâng lên thế chỗ dầu', 'Water from below moves up into the oil’s place'), correct: true, feedback: q('Dầu vơi đi thì nước mặn bên dưới dâng lên, tới tận miệng giếng.', 'As oil leaves, the salt water below rises until it reaches the well.') },
                { text: q('Dầu nằm lâu trong đá đã hoá thành nước', 'Oil left in the rock for years became water'), feedback: q('Dầu gồm C và H, nằm yên trong đá hàng triệu năm vẫn là dầu. Con xem lại ba lớp của mỏ.', 'Oil is made of C and H and stayed oil for millions of years. Look again at the three layers.') },
                { text: q('Nước mưa thấm xuống rồi hoà vào dầu', 'Rain water soaked down and mixed into the oil'), feedback: q('Nước mưa là nước ngọt, dầu lại không tan trong nước. Nước hút lên đây có vị mặn.', 'Rain is fresh water, and oil does not dissolve in water. The water from this well is salty.') },
                { text: q('Khí ở lớp trên nguội đi, ngưng thành nước', 'Gas in the top layer cooled and became water'), feedback: q('Khí ở lớp trên chủ yếu là methane. Methane có nguội đi cũng không thành nước được.', 'The gas on top is mostly methane. Cooling methane can never give water.') }
              ],
              explain: q('Ba lớp cùng nằm trong một khối đá xốp. Hút bớt lớp giữa thì chỗ trống được nước bên dưới lấp dần.', 'The three layers share one block of porous rock. When the middle is pumped out, water from beneath slowly fills the space.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Khí thiên nhiên và khí mỏ dầu; dầu thô đem chưng cất thành gas, xăng, các loại dầu, nhựa đường; dùng tiết kiệm ở nơi thoáng khí.', 'Natural gas and oil-field gas; crude oil is distilled into LPG, petrol, oils and bitumen; use them sparingly where air is fresh.'),
          caption: q('Từ mỏ tới bếp nhà con.', 'From the field to your kitchen.')
        },
        keyPoints: [
          { svg: picDeposit, alt: q('Ba lớp khí, dầu, nước mặn trong đá xốp.', 'Three layers in porous rock: gas, oil, salt water.'), text: q('Trong đá xốp của mỏ dầu, khí ở trên, dầu giữa, nước mặn dưới.', 'In the porous rock of an oil field: gas, then oil, then salt water.') },
          { svg: picTower, alt: q('Tháp chưng cất nóng ở đáy, mát dần lên đỉnh.', 'A distillation tower, hot at the bottom and cooler at the top.'), text: q('Phân tử ngắn ra gần đỉnh tháp, phân tử dài ở gần đáy.', 'Short molecules leave near the top of the tower, long ones near the bottom.') },
          { svg: picBurn, alt: q('Lửa xanh khi đủ oxygen, lửa vàng và CO khi thiếu oxygen.', 'A blue flame with enough oxygen, a yellow one with CO when oxygen is short.'), text: q('Thiếu không khí, nhiên liệu cháy dở và sinh khí độc CO.', 'With too little air, fuel burns partly and makes poisonous CO.') },
          { svg: picRoom, alt: q('Methane bay lên, gas trong bình chìm xuống.', 'Methane rises, bottled gas sinks.'), text: q('Gas trong bình nặng hơn không khí. Methane thì nhẹ hơn.', 'Bottled gas is heavier than air. Methane is lighter.') }
        ],
        links: [
          { lesson: 'c9-organic-alkanes', note: q('Methane, propane, butane trong khí mỏ dầu đều là alkane. Bài về alkane cho con biết cấu tạo và phản ứng cháy của chúng.', 'Methane, propane and butane in oil-field gas are all alkanes. The alkane lesson shows their structure and how they burn.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9fu-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Huy viết: “Trong tháp chưng cất, nhiệt cắt phân tử dầu thô thành mẩu nhỏ, nhờ vậy mới có xăng và dầu hoả.” Huy sai ở đâu?', 'Huy writes: “In the distillation tower, heat cuts crude oil molecules into small pieces. That is how petrol and kerosene are made.” What is wrong?'),
            options: [
              { text: q('Xăng có sẵn trong dầu thô, tháp chỉ tách ra', 'Petrol is already in crude oil; the tower only sorts'), correct: true, feedback: q('Chưng cất dựa vào nhiệt độ sôi, không tạo ra chất mới.', 'Distillation uses boiling points and makes no new substance.') },
              { text: q('Nhiệt ghép các phân tử ngắn thành phân tử dài', 'Heat joins the short molecules into longer ones'), feedback: q('Ghép lại cũng là tạo ra chất mới. Con nghĩ xem trong tháp có phản ứng hoá học không?', 'Joining would also make new substances. Is there a chemical reaction in the tower at all?') },
              { text: q('Phải đốt cháy dầu thô trước thì mới có xăng', 'Crude oil has to be burned first to give petrol'), feedback: q('Cháy rồi thì hydrocarbon thành CO₂ và nước, chẳng còn gì để đổ vào bình xăng.', 'Once burned, hydrocarbons become CO₂ and water. Nothing is left to fill a tank.') },
              { text: q('Tháp chỉ cho xăng, không lấy được dầu hoả', 'The tower gives only petrol and never kerosene'), feedback: q('Tháp có nhiều khay ở những độ cao khác nhau. Con nhớ lại mỗi khay lấy ra gì.', 'The tower has trays at several heights. Recall what each tray gives.') }
            ],
            explain: q('Hơi của từng chất hoá lỏng ở những khay khác nhau, phân tử vẫn nguyên vẹn. Nhà máy cũng có công đoạn cắt phân tử dài, nhưng làm ở thiết bị khác, sau khi chưng cất.', 'Each vapour turns liquid at a different tray, and the molecules stay whole. Refineries do cut long molecules too, but in other equipment, after distillation.')
          },
          {
            id: 'c9fu-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Một hôm phần trên của tháp nóng hơn bình thường, khay lấy xăng cũng nóng hơn. Thứ lấy ra ở khay xăng thay đổi thế nào?', 'One day the upper part of the tower is hotter than usual, and so is the petrol tray. How does the product of that tray change?'),
            options: [
              { text: q('Lẫn thêm chất có phân tử dài hơn', 'It holds more of the longer molecules'), correct: true, feedback: q('Chất khó sôi hơn nay vẫn còn là hơi khi lên tới khay này.', 'Substances that boil higher are now still vapour when they reach this tray.') },
              { text: q('Lẫn thêm chất có phân tử ngắn hơn', 'It holds more of the shorter molecules'), feedback: q('Khay nóng lên thì chất dễ sôi càng khó hoá lỏng ở đó. Chúng sẽ đi đâu?', 'On a hotter tray, easy boilers find it harder to turn liquid. Where do they go?') },
              { text: q('Vẫn như cũ vì dầu thô không đổi', 'No change, as the crude oil is the same'), feedback: q('Dầu thô vẫn thế, nhưng chất nào dừng ở khay nào còn tuỳ nhiệt độ của khay.', 'The crude is the same, but which substance stops at a tray depends on its temperature.') },
              { text: q('Chỉ còn khí vì xăng đã cháy hết', 'Only gas is left, as the petrol burned'), feedback: q('Trong tháp không có không khí, nên hơi xăng có nóng cũng không cháy.', 'There is no air in the tower, so hot petrol vapour does not burn.') }
            ],
            explain: q('Khay nóng hơn thì chất nhẹ bay tiếp lên trên, còn chất sôi ở nhiệt độ cao hơn lại lên được tới đây rồi mới hoá lỏng. Vì thế nhà máy phải giữ nhiệt độ từng khay thật đều.', 'On a hotter tray light substances fly on upwards, while higher boiling ones now get this far before turning liquid. That is why refineries keep each tray at a steady temperature.')
          },
          {
            id: 'c9fu-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picSamples, alt: q('Bảng thành phần. Mẫu A có 94 mL CH₄, 4 mL C₂H₆, 1 mL C₃H₈, 1 mL C₄H₁₀. Mẫu B có 76 mL CH₄, 10 mL C₂H₆, 8 mL C₃H₈, 6 mL C₄H₁₀.', 'A table. Gas A: 94 mL CH₄, 4 mL C₂H₆, 1 mL C₃H₈, 1 mL C₄H₁₀. Gas B: 76 mL CH₄, 10 mL C₂H₆, 8 mL C₃H₈, 6 mL C₄H₁₀.') },
            prompt: q('Bảng ghi các alkane có trong 100 mL mỗi mẫu khí (số liệu giả sử). Nhà máy cần nhiều propane và butane để nạp bình gas. Chọn mẫu nào, và đó là khí gì?', 'The table shows the alkanes in 100 mL of each gas (invented data). A factory needs plenty of propane and butane for gas bottles. Which sample, and what gas is it?'),
            options: [
              { text: q('Mẫu B, khí mỏ dầu', 'Gas B, oil-field gas'), correct: true, feedback: q('14 mL propane và butane, còn mẫu kia chỉ có 2 mL.', 'It has 14 mL of propane and butane, the other only 2 mL.') },
              { text: q('Mẫu B, khí thiên nhiên', 'Gas B, natural gas'), feedback: q('Con chọn mẫu hợp lí rồi. Giờ so phần methane của mẫu với hai loại khí đã học.', 'The sample makes sense. Now compare its methane share with the two gases you know.') },
              { text: q('Mẫu A, khí mỏ dầu', 'Gas A, oil-field gas'), feedback: q('Con cộng C₃H₈ và C₄H₁₀ ở mỗi cột rồi so lại nhé.', 'Add C₃H₈ and C₄H₁₀ in each column and compare again.') },
              { text: q('Mẫu A, khí thiên nhiên', 'Gas A, natural gas'), feedback: q('Tên khí hợp với mẫu này, nhưng con xem nó có được bao nhiêu C₃H₈ và C₄H₁₀.', 'The name fits this sample, but check how much C₃H₈ and C₄H₁₀ it holds.') }
            ],
            explain: q('Mẫu có 76% methane gần với khí mỏ dầu (khoảng 75%). Phần còn lại của nó giàu propane và butane, nên đáng tách để nạp bình gas. Mẫu 94% methane giống khí thiên nhiên.', 'The sample with 76% methane is close to oil-field gas (about 75%). The rest of it is rich in propane and butane, worth separating for gas bottles. The sample with 94% methane looks like natural gas.')
          },
          {
            id: 'c9fu-p4', type: 'mcq', kind: 'explain',
            prompt: q('Ở một mỏ khí, giếng mới khoan phun rất mạnh. Vài chục năm sau khí chỉ còn lên yếu, dù trong mỏ vẫn còn khí. Vì sao?', 'At a gas field, a new well blows very strongly. Some decades later the gas comes up only weakly, though some is still down there. Why?'),
            options: [
              { text: q('Khí trong mỏ vơi đi nên áp suất giảm', 'With less gas left, the pressure has dropped'), correct: true, feedback: q('Giống quả bóng xì dần, hơi còn ít thì đẩy ra yếu.', 'Like a ball going flat: with less gas inside, the push is weaker.') },
              { text: q('Khí còn lại nặng hơn nên nằm ở đáy mỏ', 'The gas left is heavier and lies at the bottom'), feedback: q('Khí còn lại vẫn chủ yếu là methane. Con nghĩ xem lúc đầu cái gì đã đẩy khí lên.', 'What is left is still mostly methane. Think about what pushed the gas up at first.') },
              { text: q('Khí trong mỏ đang dần biến thành dầu thô', 'The gas in the field is turning into crude oil'), feedback: q('Dầu và khí hình thành trong hàng triệu năm. Vài chục năm không đủ để khí đổi thành chất khác.', 'Oil and gas form over millions of years. A few decades change nothing.') },
              { text: q('Không khí ở mặt đất ép xuống mạnh hơn trước', 'The air at the surface pushes down harder now'), feedback: q('Áp suất không khí gần như không đổi qua các năm. Con xem phía bên kia, ở dưới mỏ.', 'Air pressure hardly changes over the years. Look at the other side, down in the field.') }
            ],
            explain: q('Khí tự phun nhờ áp suất trong mỏ lớn hơn áp suất không khí. Lấy khí lên thì chênh lệch này nhỏ dần, về sau có khi phải dùng máy để hút.', 'Gas flows up because the pressure in the field is above air pressure. As gas is taken out this gap shrinks, and later machines may be needed to draw it up.')
          },
          {
            id: 'c9fu-p5', type: 'mcq', kind: 'explain',
            prompt: q('Một ấm nước cần nhận 600 kJ thì sôi. Nhà An đun sôi ấm ấy hết 24 g propane, gas cháy hoàn toàn. Mỗi gam propane toả khoảng 50 kJ. Con rút ra điều gì?', 'A kettle of water needs 600 kJ to boil. An’s family burns 24 g of propane completely to boil it. Each gram of propane gives about 50 kJ. What does this tell you?'),
            options: [
              { text: q('Khoảng một nửa nhiệt không vào tới nước', 'About half of the heat never got to the water'), correct: true, feedback: q('24 · 50 = 1200 kJ toả ra, nước chỉ nhận 600 kJ.', '24 · 50 = 1200 kJ came out; the water took only 600 kJ.') },
              { text: q('Toàn bộ nhiệt của gas đã vào hết trong nước', 'All the heat of the gas went into the water'), feedback: q('Con thử nhân số gam gas với nhiệt mỗi gam toả ra, rồi so với 600 kJ.', 'Multiply the grams of gas by the heat of each gram, then compare with 600 kJ.') },
              { text: q('Chỉ một nửa số gas ấy cháy được trong bếp', 'Only half of that gas could burn on the stove'), feedback: q('Đề bài cho biết gas cháy hoàn toàn. Vậy nhiệt toả ra là bao nhiêu và đi đâu?', 'The gas burned completely, as the question says. So how much heat came out, and where did it go?') },
              { text: q('Bếp toả ra ít nhiệt hơn mức nước cần để sôi', 'The stove gave less heat than the water needed'), feedback: q('Nếu vậy thì ấm nước chưa sôi được. Con tính lại nhiệt mà 24 g gas toả ra.', 'Then the water could not have boiled. Work out the heat from 24 g of gas again.') }
            ],
            explain: q('Phần nhiệt còn lại làm nóng vỏ ấm và không khí quanh bếp. Vặn lửa vừa đáy ấm và đậy nắp thì cùng việc ấy tốn ít gas hơn.', 'The rest of the heat warmed the kettle itself and the air around it. A flame that fits the base and a closed lid do the same job with less gas.')
          },
          {
            id: 'c9fu-p6', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử cả thành phố đã đổi sang xe điện và bếp điện. Thứ nào dưới đây vẫn được làm ra từ dầu mỏ?', 'Suppose a whole city has changed to electric vehicles and electric stoves. Which of these are still made from crude oil?'),
            options: [
              { text: q('Áo mưa nilon và lớp nhựa trải đường', 'Plastic raincoats and the black road surface'), correct: true, feedback: q('Dầu mỏ còn là nguyên liệu, không chỉ để đốt.', 'Crude oil is a raw material too, not only something to burn.') },
              { text: q('Nồi nhôm và lõi đồng của dây điện', 'Aluminium pots and the copper inside wires'), feedback: q('Đây là kim loại, lấy từ quặng. Dầu mỏ thì gồm các hydrocarbon.', 'These are metals and come from ores. Crude oil is made of hydrocarbons.') },
              { text: q('Cửa kính và gạch lát nền trong nhà', 'Window glass and the tiles on the floor'), feedback: q('Kính nấu từ cát, gạch nung từ đất sét. Trong đó không có hydrocarbon.', 'Glass is melted from sand and tiles are baked from clay. There are no hydrocarbons in them.') },
              { text: q('Xi măng và lớp vôi quét trên tường', 'Cement and the white lime coat on walls'), feedback: q('Xi măng và vôi làm từ đá vôi. Con tìm thứ có gốc là các phân tử C và H.', 'Cement and lime come from limestone. Look for something that began as molecules of C and H.') }
            ],
            explain: q('Naphtha được chế thành ethylene rồi thành nhựa. Phần nặng ở đáy tháp cho nhựa đường. Vì vậy bớt đốt xăng dầu rồi ta vẫn phải dùng dè dầu mỏ.', 'Naphtha is turned into ethylene and then plastics. The heavy part from the bottom of the tower gives bitumen. So even when we burn less, crude oil still has to be used with care.')
          }
        ]
      },
      apply: {
        intro: q('Con chọn cách đi đỡ tốn nhiên liệu và xử lí khi có khí nguy hiểm trong nhà.', 'Choose how to travel with less fuel, and decide what to do about dangerous gases at home.'),
        questions: [
          {
            id: 'c9fu-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Có bốn cách đi cùng quãng đường 100 km (số liệu giả sử). Đi cách nào thì mỗi người tốn ít nhiên liệu nhất?', 'Here are four ways to travel the same 100 km (invented data). Which way uses the least fuel for each person?'),
            options: [
              { text: q('Xe buýt hết 30 L, chở 40 người', 'A bus using 30 L with 40 people'), correct: true, feedback: q('30 : 40 = 0,75 L cho mỗi người.', '30 : 40 = 0.75 L for each person.') },
              { text: q('Xe máy hết 2 L, chở 1 người', 'A motorbike using 2 L with 1 person'), feedback: q('Tổng lượng xăng ít thật, nhưng một người gánh cả 2 L. Con chia cho số người ở từng xe nhé.', 'The total is small, but one person uses all 2 L. Divide by the number of people for every vehicle.') },
              { text: q('Xe máy hết 2 L, chở 2 người', 'A motorbike using 2 L with 2 people'), feedback: q('Mỗi người 1 L. Con chia thử cho các xe còn lại xem có xe nào thấp hơn không.', 'That is 1 L each. Divide for the other vehicles too: is any of them lower?') },
              { text: q('Ô tô hết 7 L, chở 4 người', 'A car using 7 L with 4 people'), feedback: q('7 : 4 = 1,75 L mỗi người, còn nhiều hơn hai bạn đi chung một xe máy.', '7 : 4 = 1.75 L each, more than two friends sharing a motorbike.') }
            ],
            explain: q('So nhiên liệu phải chia cho số người. Xe buýt tốn nhiều nhất trên cả chuyến, nhưng chở đông nên mỗi người dùng ít nhất. Xe vắng khách thì lợi ích này mất đi.', 'To compare fuel use, divide by the number of people. The bus uses the most for the whole trip, but it carries so many that each person uses the least. An empty bus loses this advantage.')
          },
          {
            id: 'c9fu-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Lan bỏ bình gas, chuyển sang dùng khí thiên nhiên dẫn theo ống. Đầu báo rò khí dùng được cho cả hai loại, đang gắn sát sàn. Giờ nên làm gì với nó?', 'Lan’s family changes from a gas bottle to natural gas from a pipe. Their leak alarm works for both gases and is fixed near the floor. What should they do with it now?'),
            options: [
              { text: q('Chuyển lên gần trần nhà', 'Move it up near the ceiling'), correct: true, feedback: q('Khí thiên nhiên chủ yếu là methane, rò ra sẽ dồn lên cao.', 'Natural gas is mostly methane, and a leak collects high up.') },
              { text: q('Để nguyên ở sát sàn nhà', 'Leave it near the floor'), feedback: q('Chỗ này hợp với propane và butane. Con so M của khí mới với 29 xem.', 'That place suits propane and butane. Compare M of the new gas with 29.') },
              { text: q('Mang ra gắn ở ngoài sân', 'Fix it outside in the yard'), feedback: q('Ngoài sân gió thổi khí tan ngay, trong bếp có rò thì đầu báo cũng không biết.', 'Outside, wind scatters the gas, and the alarm would miss a leak in the kitchen.') },
              { text: q('Tháo đi vì không cần nữa', 'Take it off, it is not needed'), feedback: q('Khí thiên nhiên cũng dễ cháy nổ như gas trong bình, rò ra vẫn nguy hiểm.', 'Natural gas burns and explodes as easily as bottled gas, so a leak is still dangerous.') }
            ],
            explain: q('Methane có M = 16, nhẹ hơn không khí. Propane và butane có M = 44 và 58, nặng hơn không khí. Đổi loại khí thì phải đổi chỗ đặt đầu báo, theo hướng dẫn của nhà sản xuất.', 'Methane has M = 16, lighter than air. Propane and butane have M = 44 and 58, heavier than air. A new gas means a new place for the alarm, following the maker’s instructions.')
          },
          {
            id: 'c9fu-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Trời rét, cả nhà đóng kín cửa ngồi ăn lẩu nấu bằng bếp gas nhỏ. Được một lúc, mấy người cùng đau đầu, buồn nôn. Không ai ngửi thấy mùi gì. Việc đầu tiên nên làm là gì?', 'On a cold day a family shuts all the doors and eats hotpot cooked on a small gas stove. After a while several people have headaches and feel sick. Nobody smells anything. What comes first?'),
            options: [
              { text: q('Đưa mọi người ra ngoài chỗ thoáng', 'Get everyone out into the fresh air'), correct: true, feedback: q('Nhiều người cùng mệt trong phòng kín có lửa là dấu hiệu nhiễm CO.', 'Several people ill at once in a closed room with a flame points to CO.') },
              { text: q('Đi tìm xem bình gas bị rò ở đâu', 'Look for a leak on the gas bottle'), feedback: q('Gas rò thì phải có mùi. Ở đây không có mùi mà người vẫn mệt, ở lại tìm chỉ hít thêm khí độc.', 'Leaking gas would smell. Here nothing smells and people are ill, so staying to search means breathing more poison.') },
              { text: q('Uống thuốc đau đầu rồi nằm nghỉ', 'Take a headache pill and lie down'), feedback: q('Thuốc làm bớt đau nhưng khí trong phòng vẫn còn đó. Ngủ đi lúc này rất nguy hiểm.', 'A pill eases the pain, but the gas is still in the room. Falling asleep now is very dangerous.') },
              { text: q('Vặn nhỏ lửa lại rồi ngồi ăn tiếp', 'Turn the flame down and keep eating'), feedback: q('Lửa nhỏ vẫn dùng oxygen của phòng kín, và khí độc đã sinh ra vẫn còn.', 'A small flame still uses the oxygen of the closed room, and the poison already made stays.') }
            ],
            explain: q('Phòng kín thiếu oxygen nên gas cháy dở và sinh CO. Ra chỗ thoáng ngay, mở cửa, nhờ người lớn tắt bếp nếu tắt được an toàn, rồi gọi 115.', 'The closed room ran short of oxygen, so the gas burned partly and made CO. Go out at once, open the doors, let an adult turn off the stove if it is safe, then call 115.')
          },
          {
            id: 'c9fu-a4', type: 'open', kind: 'explain',
            prompt: q('Vừa vào bếp, con ngửi thấy mùi gas rất nồng. Em con nói: “Bật quạt cho gas bay đi nhanh.” Con giải thích cho em vì sao không được, rồi kể việc hai anh chị em làm tiếp.', 'You walk into the kitchen and smell gas strongly. Your little brother says: “Turn on the fan to blow the gas away.” Explain why not, then say what you two do next.'),
            points: [
              q('Công tắc, quạt có thể bật tia lửa. Gas lẫn không khí gặp tia lửa là nổ.', 'A switch or fan can make an electric spark. Gas mixed with air can explode at a spark.'),
              q('Mở cửa, khoá van nếu tới được an toàn. Gas trong bình nặng nên đọng ở chỗ thấp.', 'Open the doors; close the valve if it is safe. Bottled gas is heavy and stays low.'),
              q('Ra ngoài, báo người lớn, đứng xa rồi mới gọi điện (114).', 'Go outside, tell an adult, and phone (114) only from a distance.')
            ],
            model: q('Không bật quạt được, vì công tắc và quạt có thể bật tia lửa làm gas nổ. Hai anh chị em mở cửa, khoá van bình nếu tới được an toàn. Gas trong bình nặng hơn không khí, đọng sát sàn nên phải chờ lâu mới tan hết. Hai anh chị em ra ngoài báo người lớn, đứng xa nhà rồi mới gọi 114.', 'We cannot use the fan, because a switch or fan may spark and make the gas explode. We open the doors and close the valve if we can reach it safely. Bottled gas is heavier than air and lies near the floor, so it takes long to clear. We go outside, tell an adult, and call 114 only when we are away from the house.'),
            explain: q('Hai điều cần nhớ là không tạo tia lửa, và đưa người ra khỏi chỗ có gas trước.', 'Two things matter: make no spark, and get people away from the gas first.')
          }
        ],
        mission: q('Cùng người lớn xem bếp nhà mình: van gas ở đâu, bình có gần lửa không, bếp có thoáng không. Con chỉ nhìn và hỏi, không tự vặn van hay châm lửa.', 'With an adult, look at your kitchen: where is the gas valve, is the bottle near any flame, does fresh air get in? Only look and ask. Do not turn valves or light anything yourself.')
      },
      review: {
        cards: [
          { id: 'c9fu-r1', front: q('Mỏ dầu trong tự nhiên thường có mấy lớp? Kể từ trên xuống.', 'How many layers does an oil deposit have? List top to bottom.'), back: q('3 lớp: trên cùng là khí mỏ dầu, ở giữa là lớp dầu lỏng, dưới đáy là lớp nước mặn.', '3 layers: oil-field gas on top, liquid crude oil in the middle, saltwater at the bottom.') },
          { id: 'c9fu-r2', front: q('So sánh hàm lượng methane trong khí mỏ dầu và khí thiên nhiên?', 'Compare methane content in oil-field gas and natural gas?'), back: q('Khí mỏ dầu chứa khoảng 75% methane; khí thiên nhiên chứa khoảng 95% methane.', 'Oil-field gas has ~75% methane; natural gas has ~95% methane.') },
          { id: 'c9fu-r3', front: q('Tại nhà máy lọc dầu, người ta chế biến dầu thô bằng phương pháp chính nào?', 'What main process refines crude oil at a refinery?'), back: q('Chưng cất ở các khoảng nhiệt độ khác nhau để tách thành khí hoá lỏng, xăng, dầu hoả, diesel, dầu bôi trơn, sáp, nhựa đường.', 'Distillation across temperature ranges to separate LPG, petrol, kerosene, diesel, lube oil, wax, and bitumen.') },
          { id: 'c9fu-r4', front: q('Nhiên liệu là gì và được phân loại thế nào theo trạng thái?', 'What is a fuel and how is it classified by state?'), back: q('Chất cháy được, toả nhiệt và phát sáng; gồm nhiên liệu rắn (gỗ, than mỏ), lỏng (xăng, diesel, ethanol) và khí (CH₄, gas, H₂).', 'Combustible substances releasing heat and light: solid (wood, coal), liquid (petrol, diesel, ethanol), and gas (CH₄, LPG, H₂).') },
          { id: 'c9fu-r5', front: q('Nêu 3 biện pháp sử dụng nhiên liệu tiết kiệm và hiệu quả?', 'Name 3 ways to use fuels efficiently?'), back: q('Tắt thiết bị khi không dùng, ưu tiên phương tiện công cộng, bảo dưỡng xe thường xuyên.', 'Turn off unused devices, use public transit, and maintain vehicles regularly.') },
          { id: 'c9fu-r6', front: q('Nguyên tắc an toàn cháy nổ quan trọng khi lưu trữ xăng và bình gas?', 'Key fire-safety rules for storing petrol and gas cylinders?'), back: q('Xăng đựng trong bình đúng chuẩn; bình gas đặt nơi thoáng, xa nguồn nhiệt, kiểm tra rò rỉ; không đốt than/gas trong phòng kín.', 'Store petrol in standard containers; keep gas cylinders ventilated away from heat; never burn coal/gas in a closed, unventilated room.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


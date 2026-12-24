/* s4-hot-car — Vì sao không ngồi chờ trong ô tô đóng kín? (Khoa học 4 · Chương trình GDPT 2018 · Năng lượng: Nhiệt).
 * Original text and SVG drawings for Hiểu Tận Gốc.
 * Source: NHTSA Child Heatstroke Prevention (https://www.nhtsa.gov/campaign/heatstroke), seen through search excerpts on 24/12/2026, page not opened in full.
 * Illustrative cabin temperature examples are marked "giả sử" (assumed).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;

  var INK = '#1e293b', MUTED = '#475569', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 21, weight: 700, fill: fill || INK }; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(21, opt.size || 21);
    var fill = opt.fill || INK;
    var weight = opt.weight || 700;
    var anchor = opt.anchor || 'middle';
    var a = ' x="' + x + '" text-anchor="' + anchor + '" fill="' + fill + '" font-weight="' + weight + '"';
    if (!en || en === vi) {
      return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
  }

  var figHook = (function () {
    var s = '<rect width="400" height="278" rx="16" fill="#fffbeb"/>';
    s += '<circle cx="50" cy="44" r="18" fill="#facc15" stroke="#ea580c" stroke-width="3"/>';
    s += T(220, 38, 'Ngoài trời: 25 °C', 'Outside: 25 °C', lbl(AMBER, 21));
    s += '<rect x="66" y="138" width="268" height="58" rx="12" fill="#475569"/>';
    s += '<path d="M92,138 L116,86 L284,86 L308,138 Z" fill="#fef3c7" stroke="#334155" stroke-width="4"/>';
    s += '<circle cx="122" cy="196" r="16" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>';
    s += '<circle cx="278" cy="196" r="16" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>';
    s += T(200, 106, 'Sau 20 phút?', 'After 20 min?', lbl(RED, 21));
    s += T(200, 240, 'Đóng kín xe đỗ nắng', 'Closed car in the sun', lbl(INK, 21));
    return '<svg viewBox="0 0 400 278" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  })();

  /* ---------- small drawings (classes are counted by the tests). No child is ever drawn inside a car. ---------- */
  function flow(cls, x1, y1, x2, y2, color, width) { return '<g class="' + cls + '">' + arrow(x1, y1, x2, y2, color, width || 4) + '</g>'; }
  function line(d, color, width) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** standing person, feet at (x, y), h tall; hands = [[x, y], [x, y]]; step = half distance between the feet */
  function person(cls, x, y, h, shirt, hands, step) {
    var r = h * (cls === 'child' ? 0.17 : 0.125), head = y - h + r, neck = head + r, hip = y - h * 0.34, half = h * 0.13, s = '<g class="' + cls + '">';
    s += line('M' + (x - 4) + ',' + hip + ' L' + (x - step) + ',' + (y - 3) + ' M' + (x + 4) + ',' + hip + ' L' + (x + step) + ',' + (y - 3), '#334155', 7);
    hands.forEach(function (p) { s += line('M' + x + ',' + (neck + 9) + ' L' + p[0] + ',' + p[1], '#92400e', 8) + line('M' + x + ',' + (neck + 9) + ' L' + p[0] + ',' + p[1], '#fcd9b6', 5); });
    s += '<rect x="' + (x - half) + '" y="' + neck + '" width="' + (2 * half) + '" height="' + (hip - neck + 5) + '" rx="8" fill="' + shirt + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + x + '" cy="' + head + '" r="' + r + '" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2"/>';
    s += '<path d="M' + (x - r) + ',' + head + ' Q' + (x - r) + ',' + (head - r * 1.25) + ' ' + x + ',' + (head - r * 1.2) + ' Q' + (x + r) + ',' + (head - r * 1.25) + ' ' + (x + r) + ',' + head + ' Q' + x + ',' + (head - r * 0.8) + ' ' + (x - r) + ',' + head + ' Z" fill="' + INK + '"/>';
    s += '<circle cx="' + (x - r * 0.35) + '" cy="' + (head + r * 0.1) + '" r="1.8" fill="' + INK + '"/><circle cx="' + (x + r * 0.35) + '" cy="' + (head + r * 0.1) + '" r="1.8" fill="' + INK + '"/>';
    return s + line('M' + (x - r * 0.35) + ',' + (head + r * 0.45) + ' Q' + x + ',' + (head + r * 0.8) + ' ' + (x + r * 0.35) + ',' + (head + r * 0.45), INK, 2) + '</g>';
  }
  /** empty parked car from the side, 300 x 140, top left corner at (0, 0) */
  function car(glassFill) {
    var s = '<g class="car">' + line('M4,138 H296', '#a3a3a3', 3);
    s += '<path d="M54,66 L86,10 Q90,2 100,2 H206 Q216,2 220,10 L254,66 Z" fill="#475569" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>';
    s += '<rect x="2" y="64" width="296" height="54" rx="16" fill="#60a5fa" stroke="#334155" stroke-width="3"/>';
    s += '<path class="window" d="M72,62 L96,13 H146 V62 Z" fill="' + glassFill + '"/><path class="window" d="M156,62 V13 H208 L236,62 Z" fill="' + glassFill + '"/>';
    s += line('M151,66 V112 M166,80 H182', '#334155', 3) + '<circle cx="12" cy="82" r="6" fill="#fde047" stroke="#334155" stroke-width="2"/>';
    [66, 232].forEach(function (x) { s += '<circle cx="' + x + '" cy="118" r="20" fill="#1e293b" stroke="#cbd5e1" stroke-width="5"/>'; });
    return s + '</g>';
  }
  function put(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  /** adult and child walking to the left, hand in hand; feet at y */
  function walkPair(x, y) {
    return person('adult', x, y, 126, '#34d399', [[x - 22, y - 52], [x + 24, y - 47]], 13) + person('child', x + 46, y, 88, '#fbbf24', [[x + 24, y - 47], [x + 64, y - 34]], 10);
  }
  /** steering wheel, centre (x, y), with a hand pressing the horn pad in the middle */
  function hornWheel(x, y) {
    var s = '<g class="wheel"><circle cx="' + x + '" cy="' + y + '" r="38" fill="none" stroke="#334155" stroke-width="9"/>' + line('M' + (x - 34) + ',' + y + ' H' + (x + 34) + ' M' + x + ',' + y + ' V' + (y + 34), '#334155', 7);
    s += '<circle class="horn" cx="' + x + '" cy="' + y + '" r="17" fill="#cbd5e1" stroke="#334155" stroke-width="3"/></g>';
    s += '<g class="hand">' + line('M' + (x + 34) + ',' + (y + 44) + ' L' + (x + 20) + ',' + (y + 22) + ' L' + (x + 4) + ',' + (y + 3), '#92400e', 15) + line('M' + (x + 34) + ',' + (y + 44) + ' L' + (x + 20) + ',' + (y + 22) + ' L' + (x + 4) + ',' + (y + 3), '#fcd9b6', 11) + '</g>';
    return s + '<g class="sound">' + line('M' + (x - 16) + ',' + (y - 56) + ' Q' + x + ',' + (y - 64) + ' ' + (x + 16) + ',' + (y - 56), AMBER, 3) + '</g>';
  }
  /** hazard light button: red triangle on a dark key, centre (x, y) */
  function hazard(x, y) {
    return '<g class="hazard"><rect x="' + (x - 23) + '" y="' + (y - 21) + '" width="46" height="42" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="3"/>' +
      '<path d="M' + x + ',' + (y - 12) + ' L' + (x + 14) + ',' + (y + 11) + ' L' + (x - 14) + ',' + (y + 11) + ' Z" fill="none" stroke="#ef4444" stroke-width="5" stroke-linejoin="round"/></g>';
  }
  /** back of a car with an open, empty boot, crossed out; centre (x, y) */
  function boot(x, y) {
    return '<g class="boot"><path d="M' + (x - 22) + ',' + (y - 28) + ' H' + (x + 22) + ' L' + (x + 27) + ',' + (y - 8) + ' H' + (x - 27) + ' Z" fill="#93c5fd" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x - 26) + '" y="' + (y + 18) + '" width="10" height="12" rx="3" fill="#1e293b"/><rect x="' + (x + 16) + '" y="' + (y + 18) + '" width="10" height="12" rx="3" fill="#1e293b"/>' +
      '<rect x="' + (x - 31) + '" y="' + (y - 8) + '" width="62" height="30" rx="6" fill="#60a5fa" stroke="#334155" stroke-width="3"/><rect x="' + (x - 21) + '" y="' + (y - 5) + '" width="42" height="17" rx="3" fill="#334155"/>' +
      '<rect x="' + (x - 29) + '" y="' + (y + 2) + '" width="6" height="8" fill="#ef4444"/><rect x="' + (x + 23) + '" y="' + (y + 2) + '" width="6" height="8" fill="#ef4444"/></g>' +
      '<g class="no">' + line('M' + (x - 15) + ',' + (y - 12) + ' L' + (x + 15) + ',' + (y + 18) + ' M' + (x + 15) + ',' + (y - 12) + ' L' + (x - 15) + ',' + (y + 18), RED, 6) + '</g>';
  }
  function phone(x, y) {
    return '<g class="phone"><rect x="' + (x - 16) + '" y="' + (y - 29) + '" width="32" height="58" rx="7" fill="#1e293b" stroke="#64748b" stroke-width="3"/><rect x="' + (x - 11) + '" y="' + (y - 21) + '" width="22" height="36" rx="2" fill="#bbf7d0"/>' +
      line('M' + (x - 5) + ',' + (y - 9) + ' Q' + (x - 4) + ',' + (y + 5) + ' ' + (x + 6) + ',' + (y + 7), GREEN, 5) + '</g>';
  }
  /** one child standing in the open, heat going out of the body (air below 37 °C) or into it (air above 37 °C); 176 x 242 */
  function heatPanel(x, y, hot) {
    var c = hot ? RED : BLUE, m = x + 88, s = '<rect x="' + x + '" y="' + y + '" width="176" height="242" rx="12" fill="' + (hot ? '#fee2e2' : '#e0f2fe') + '" stroke="' + c + '" stroke-width="2"/>';
    s += T(m, y + 32, hot ? 'Khí > 37 °C' : 'Khí < 37 °C', hot ? 'Air > 37 °C' : 'Air < 37 °C', lbl(c, 21));
    s += person('child', m, y + 180, 108, '#fbbf24', [[m - 20, y + 142], [m + 20, y + 142]], 10);
    [[-1, 98], [1, 98], [-1, 126], [1, 126]].forEach(function (p) {
      var near = m + p[0] * 32, far = m + p[0] * 72, yy = y + p[1];
      s += hot ? flow('heat-in', far, yy, near, yy, c) : flow('heat-out', near, yy, far, yy, c);
    });
    return s + T(m, y + 204, hot ? 'nhiệt vào' : 'nhiệt ra', hot ? 'heat in' : 'heat out', lbl(c, 21));
  }

  /* sunlight goes in through the windows; the warm air stays in the empty car */
  var picTrapHeat = (function () {
    var s = '<circle class="sun" cx="44" cy="42" r="20" fill="#facc15" stroke="#ea580c" stroke-width="3"/>' + put(60, 82, 1, car('#ffedd5'));
    [[170, 140], [231, 140], [249, 140], [267, 140]].forEach(function (p) { s += '<g class="warm">' + line('M' + p[0] + ',' + p[1] + ' Q' + (p[0] + 7) + ',' + (p[1] - 8) + ' ' + p[0] + ',' + (p[1] - 15) + ' Q' + (p[0] - 7) + ',' + (p[1] - 22) + ' ' + p[0] + ',' + (p[1] - 28), RED, 4) + '</g>'; });
    s += flow('ray', 58, 66, 150, 130, AMBER) + flow('ray', 66, 58, 184, 112, AMBER) + flow('ray', 70, 48, 228, 104, AMBER);
    return card(s + T(200, 250, 'Hơi nóng ở lại trong xe', 'Warm air stays inside', lbl(RED, 21)), 292);
  })();

  var picFlow37 = card(heatPanel(14, 14, false) + heatPanel(210, 14, true), 270);

  /* bars drawn from 0 °C, 3 px for 1 °C */
  var picCrack = (function () {
    var base = 212, hClosed = 44 * 3, hCrack = 43 * 3;
    var s = '<rect x="14" y="14" width="372" height="260" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>';
    s += T(200, 44, 'Giả sử sau 30 phút (25 °C)', 'Assumed: 30 min (25 °C out)', lbl(INK, 21));
    s += '<rect class="bar" x="86" y="' + (base - hClosed) + '" width="44" height="' + hClosed + '" fill="#dc2626"/>';
    s += '<rect class="bar" x="270" y="' + (base - hCrack) + '" width="44" height="' + hCrack + '" fill="#ea580c"/>';
    s += '<line class="base" x1="56" y1="' + base + '" x2="344" y2="' + base + '" stroke="#475569" stroke-width="3"/>';
    s += T(200, 176, 'từ 0 °C', 'from 0 °C', lbl(MUTED, 21));
    s += T(108, 240, 'Kín: 44 °C', 'Closed: 44 °C', lbl(RED, 21));
    s += T(292, 240, 'Hé: 43 °C', 'Cracked: 43 °C', lbl(AMBER, 21));
    return card(s, 286);
  })();

  var picTableP1 = (function () {
    var s = '<rect x="14" y="14" width="372" height="270" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
    s += T(200, 44, 'Bảng giả sử mức tăng nhiệt', 'Assumed heat-rise table', lbl(INK, 21));
    s += '<line x1="24" y1="88" x2="376" y2="88" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(116, 120, '0 → 10 phút', '0 → 10 min', lbl(RED, 21)) + T(304, 120, '+11 °C', '+11 °C', lbl(RED, 21));
    s += '<line x1="24" y1="158" x2="376" y2="158" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(116, 186, '10 → 20 phút', '10 → 20 min', lbl(AMBER, 21)) + T(304, 186, '+5 °C', '+5 °C', lbl(AMBER, 21));
    s += '<line x1="24" y1="222" x2="376" y2="222" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += T(116, 248, '20 → 30 phút', '20 → 30 min', lbl(MUTED, 21)) + T(304, 248, '+3 °C', '+3 °C', lbl(MUTED, 21));
    return card(s, 298);
  })();

  var picRules = (function () {
    var s = '<rect x="14" y="14" width="176" height="280" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(102, 44, 'Xuống cùng', 'Exit together', lbl(GREEN, 21)) + put(122, 214, 0.2, car('#e0f2fe')) + walkPair(50, 244) + flow('away', 108, 262, 40, 262, GREEN);
    s += '<rect x="210" y="14" width="176" height="280" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(298, 44, 'Nếu bị kẹt', 'If trapped', lbl(RED, 21)) + hornWheel(268, 142) + T(348, 136, 'còi', 'horn', lbl(INK, 21));
    s += hazard(298, 218) + T(298, 262, 'đèn khẩn cấp', 'hazard lights', lbl(INK, 21));
    return card(s, 308);
  })();

  /* two things to touch; nothing says which one passes heat faster */
  var picConnect = (function () {
    var s = '<rect x="14" y="14" width="160" height="210" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><rect x="226" y="14" width="160" height="210" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<g class="buckle"><rect x="80" y="26" width="28" height="42" fill="#475569"/><rect x="66" y="64" width="56" height="34" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><rect x="78" y="72" width="32" height="8" rx="3" fill="#475569"/>' +
      '<path d="M80,98 H108 V130 H80 Z" fill="#e2e8f0" stroke="#475569" stroke-width="3" stroke-linejoin="round"/><rect x="87" y="106" width="14" height="12" rx="2" fill="#94a3b8"/></g>';
    s += '<g class="seat"><rect x="270" y="28" width="30" height="20" rx="7" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><path d="M262,52 H308 Q316,52 316,60 L320,112 H352 Q362,112 362,122 V134 Q362,142 352,142 H272 Q262,142 261,132 L254,60 Q254,52 262,52 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M274,64 L279,122 M296,64 L301,122 M322,127 H350" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="5 4"/></g>';
    s += T(200, 120, '?', '?', lbl('#7c3aed', 48));
    s += T(94, 176, 'khoá kim loại', 'metal buckle', lbl(INK, 21)) + T(306, 176, 'ghế vải', 'cloth seat', lbl(INK, 21));
    return card(s, 238);
  })();

  /* Summary figure: the two heat pictures, then four rules, each with its icon */
  var figSummary = (function () {
    var s = '<svg viewBox="0 0 400 584" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="584" rx="16" fill="#f8fafc"/>';
    s += heatPanel(14, 12, false) + heatPanel(210, 12, true);
    s += '<rect x="14" y="262" width="372" height="310" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += put(43, 276, 0.44, walkPair(26, 132));
    s += put(12, 337, 0.8, boot(60, 56));
    s += put(23, 424, 0.5, hornWheel(50, 62)) + put(60, 442, 0.5, hazard(50, 26));
    s += phone(62, 534);
    [['Xuống xe cùng người lớn', 'Get out with an adult'], ['Không trốn trong cốp xe', 'Do not hide in the trunk'], ['Kẹt: còi và đèn khẩn cấp', 'Trapped: horn, hazard lights'], ['Gọi 112, 114 hoặc 115', 'Call 112, 114 or 115']].forEach(function (r, i) {
      s += T(104, 298 + i * 76, r[0], r[1], { size: 21, weight: 700, fill: i === 3 ? RED : INK, anchor: 'start' });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-hot-car',
    version: 2,
    minutes: 20,
    summary: q('Trời chỉ khoảng 25 °C, ngồi chờ trong ô tô đóng kín vài phút có sao không? Cùng khám phá sự truyền nhiệt trong xe.',
      'It is only ~25 °C outside—is waiting inside a closed car safe? Explore how heat flows inside a parked car.'),

    terms: [
      { vi: 'truyền nhiệt', en: 'heat transfer', note: q('nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn', 'heat always moves from warmer objects to cooler ones') },
      { vi: 'thân nhiệt (37 °C)', en: 'body temperature (37 °C)', note: q('nhiệt độ bình thường của cơ thể người khoảng 37 °C', 'normal human body temperature is around 37 °C') },
      { vi: 'đèn khẩn cấp', en: 'hazard lights', note: q('nút hình tam giác đỏ làm bốn đèn góc xe nháy liên tục', 'red triangle button that flashes all four corner lights') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học 1 biết 10', verified: '2026-12-21',
        title: q('Khoa học 4: Sự truyền nhiệt (Hoc10)', 'Grade 4 Science: Heat transfer (Hoc10, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Y3DPmpnh56s' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-21',
        title: q('Khoa học 4: Nhiệt độ và sự truyền nhiệt (OLM)', 'Grade 4 Science: Temperature and heat transfer (OLM, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Sgg9ZlFxH8A' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vì sao ô tô nóng lên rất nhanh ngoài nắng (tiếng Anh)', 'Why parked cars heat up fast in the sun for kids'),
        url: search('why do parked cars get so hot science for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhiệt truyền từ nóng sang lạnh (tiếng Anh)', 'Heat flows from hot to cold for kids'),
        url: search('heat transfer hot to cold science for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Giả sử trời nắng nhẹ 25 °C. Bố đỗ xe ngoài sân. Con xin ngồi lại trong xe đóng kín chờ bố một lát.',
          'Suppose it is a mild 25 °C sunny day. Dad parks outside. You ask to stay in the closed car and wait for him.'),
        figure: { svg: figHook, alt: q('Ô tô đỗ ngoài trời nắng 25 °C, hỏi nhiệt độ trong xe sau 20 phút.', 'A closed car parked in 25 °C sun, asking how hot it gets after 20 minutes.') },
        prompt: q('Sau 20 phút, không khí trong ô tô đóng kín sẽ thế nào?', 'After 20 minutes, what happens to the air inside the closed car?'),
        options: [
          { text: q('Nóng lên nhanh, vượt quá 37 °C và gây nguy hiểm', 'Heats up fast past 37 °C and becomes unsafe') },
          { text: q('Vẫn giữ nguyên khoảng 25 °C như ở ngoài trời', 'Stays right around 25 °C just like outside air') },
          { text: q('Mát hơn ngoài trời vì xe có mái che nắng trực tiếp', 'Feels cooler because the roof blocks direct sun') }
        ],
        answer: 0,
        reveal: q('Nắng chiếu qua kính làm ghế và không khí trong xe nóng lên rất nhanh ngay ở những phút đầu. Dù ngoài trời mát, bên trong xe đóng kín vẫn dễ vượt 37 °C và rất nguy hiểm. Vì vậy con luôn xuống xe cùng bố mẹ.',
          'Sunlight through glass heats seats and cabin air fast in the first minutes. Even when outside feels mild, a closed car can quickly pass 37 °C and turn dangerous. So always get out together with your parents.')
      },

      explore: {
        intro: q('Con bấm các mốc **thời gian** và nút **Đóng kín / Hé kính** để xem ví dụ giả sử về nhiệt độ trong xe và chiều truyền nhiệt.',
          'Tap the **time** buttons and **Closed / Cracked** to see assumed cabin temperature examples and heat-flow arrows.'),
        widget: 's4-hot-car/sun-car',
        tasks: [
          { id: 'reach-20', auto: true, text: q('Bấm mốc 20 phút. Xem nhiệt độ so với vạch 37 °C và chiều mũi tên.', 'Tap 20 min. Watch the temperature past 37 °C and the arrow.') },
          { id: 'try-cracked', auto: true, text: q('Đổi sang “Hé kính một chút” ở mốc 20 hoặc 30 phút rồi so số đo.', 'Switch to “Windows cracked” at 20 or 30 min and compare.') },
          { id: 'reach-30', auto: true, text: q('Bấm mốc 30 phút để xem trong xe nóng lên tới mức nào.', 'Tap 30 min to see how hot the cabin gets.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Vì sao trời ngoài chưa nóng lắm mà ngồi trong ô tô đóng kín lại rất nguy hiểm?',
            'Why is waiting in a closed car dangerous even when outside air feels mild?') },
          { type: 'chain', title: q('Vì sao trong xe nóng nhanh và nguy hiểm?', 'Why does a car heat fast and turn dangerous?'), items: [
            { svg: picTrapHeat, alt: q('Ô tô đỗ, trong xe không có ai. Tia nắng đi qua cửa kính, hơi nóng ở lại trong xe.', 'An empty parked car. Sun rays go in through the windows and the warm air stays inside.'),
              text: q('Nắng chiếu qua kính làm xe nóng nhanh nhất ở những phút đầu.', 'Sunlight heats the car fastest during the first few minutes.') },
            { svg: picFlow37, alt: q('Hai hình bạn nhỏ đứng: không khí dưới 37 °C, mũi tên nhiệt đi ra; không khí trên 37 °C, mũi tên nhiệt đi vào.', 'Two pictures of a standing child: in air below 37 °C the heat arrows point out; above 37 °C they point in.'),
              text: q('Trên **37 °C**, nhiệt truyền **vào người**, cơ thể rất khó mát lại.', 'Above **37 °C**, heat flows **into** you, so cooling down is hard.') },
            { svg: picCrack, alt: q('Ví dụ giả sử sau 30 phút dưới trời 25 °C: đóng kín 44 °C, hé kính 43 °C.', 'Assumed example after 30 min at 25 °C: closed 44 °C, cracked 43 °C.'),
              text: q('Theo NHTSA, hé kính hay đỗ râm gần như không làm xe mát.', 'Per NHTSA, cracking windows or shade barely cools the cabin.') },
            { svg: picRules, alt: q('Bên trái: người lớn và bạn nhỏ nắm tay đi ra xa ô tô. Bên phải: bàn tay bấm còi trên vô lăng và nút tam giác đỏ.', 'Left: an adult and a child walk away from the car hand in hand. Right: a hand presses the horn on the wheel, and the red triangle button.'),
              text: q('Không ngồi lại hay thử trong xe; kẹt thì bấm còi thật to.', 'Never stay or test in cars; if trapped, honk loudly.') }
          ] },
          { type: 'check', question: { id: 's4hc-c1', type: 'mcq', kind: 'explain',
            prompt: q('Tay con chạm chai nước 10 °C, mặt bàn 25 °C, cốc sữa 45 °C. Vật nào truyền nhiệt vào tay?', 'You touch a 10 °C bottle, a 25 °C table and a 45 °C milk cup. Which sends heat into your hand?'),
            options: [
              { text: q('Cốc sữa', 'The milk cup'), correct: true,
                feedback: q('Đúng rồi. Cốc sữa nóng hơn tay con nên nhiệt truyền từ cốc vào tay.', 'Yes. The cup is warmer than your hand, so heat flows from the cup into your hand.') },
              { text: q('Chai nước', 'The bottle'),
                feedback: q('Chai nước lạnh hơn tay, nên nhiệt truyền từ tay sang chai.', 'The bottle is colder than your hand, so heat flows from your hand to it.') },
              { text: q('Mặt bàn', 'The table'),
                feedback: q('Mặt bàn 25 °C vẫn mát hơn tay con, nên nhiệt đi từ tay sang bàn.', 'At 25 °C the table is still cooler than your hand, so heat flows out of your hand.') }
            ],
            explain: q('Nhiệt truyền từ nơi nóng hơn sang nơi lạnh hơn. Trong xe nóng trên 37 °C, cơ thể con giống bàn tay chạm cốc sữa.', 'Heat flows from warmer to cooler. In a car above 37 °C, your body is like the hand on the milk cup.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nóng thì ra mồ hôi là mát lại.”** Không đủ đâu! Khi xe kín nóng trên 37 °C, nhiệt truyền vào làm cơ thể trẻ quá nóng rất nhanh.',
            '**“Sweating will cool me down.”** Not enough! Above 37 °C in a closed car, incoming heat overwhelms a child’s body very fast.') },
          { type: 'callout', kind: 'warning', text: q('Không bao giờ ngồi lại trong xe dù một lát, không tự thử nghiệm trong xe và không chui vào cốp xe.',
            'Never stay in a parked car even for a moment, never test inside a car, and never climb into a trunk.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Trên: nhiệt đi ra khi không khí dưới 37 °C, đi vào khi trên 37 °C. Dưới: bốn quy tắc có hình: xuống xe cùng người lớn; không trốn trong cốp; kẹt thì bấm còi, bật đèn khẩn cấp; gọi 112, 114 hoặc 115.', 'Top: heat goes out when the air is below 37 °C and in when it is above. Bottom: four rules with icons: get out with an adult; do not hide in the trunk; if trapped use the horn and hazard lights; call 112, 114 or 115.'),
          caption: q('Nhớ mốc 37 °C và bốn quy tắc an toàn ô tô.', 'Remember the 37 °C mark and four hot car safety rules.') },
        keyPoints: [
          { svg: picTrapHeat, alt: q('Nắng qua kính làm xe kín nóng nhanh ở những phút đầu.', 'Sun through glass heats a closed car fast at first.'),
            text: q('Xe kín nóng nhanh ngay phút đầu.', 'Closed cars heat fast right away.') },
          { svg: picFlow37, alt: q('Khi không khí trên 37 °C, nhiệt truyền vào người.', 'Above 37 °C, heat flows into the body.'),
            text: q('Trên 37 °C, nhiệt truyền vào người.', 'Above 37 °C, heat flows in.') },
          { svg: picCrack, alt: q('So nhiệt độ giả sử trong xe đóng kín và hé kính sau 30 phút.', 'Compare assumed closed vs cracked car temperature after 30 minutes.'),
            text: q('Hé kính gần như không giúp mát.', 'Cracking windows barely cools cars.') },
          { svg: picRules, alt: q('Quy tắc an toàn khi dừng xe và cách phát tín hiệu nếu bị kẹt.', 'Safety rules when stopping and how to signal if trapped.'),
            text: q('Không ngồi lại hay thử trong xe.', 'Never stay or test in cars.') }
        ],
        links: [
          { lesson: 's3-heat', note: q('Ở lớp 3 con đã học nhiệt truyền từ vật nóng sang vật lạnh; bài này vận dụng vào ô tô đỗ nắng.', 'Grade 3 introduced heat flow from hot to cold; this lesson applies it to parked cars.') },
          { lesson: 'b8-skin-temperature', note: q('Lên lớp 8 con sẽ tìm hiểu sâu hơn cách da điều hoà thân nhiệt của cơ thể.', 'In grade 8 you will learn how skin regulates body temperature.') }
        ]
      },

      practice: {
        questions: [
          { id: 's4hc-p1', type: 'mcq', kind: 'what-if',
            figure: { svg: picTableP1, alt: q('Bảng giả sử mức tăng nhiệt trong xe đỗ nắng: 0 đến 10 phút tăng 11 °C, 10 đến 20 phút tăng 5 °C, 20 đến 30 phút tăng 3 °C.', 'Assumed heat-rise table in a sunny car: 0–10 min +11 °C, 10–20 min +5 °C, 20–30 min +3 °C.') },
            prompt: q('Giả sử lúc đỗ, trong xe là 28 °C rồi nóng thêm như bảng. Đến mốc nào thì xe vượt 37 °C lần đầu?', 'Suppose the car is 28 °C when parked and warms up as in the table. At which mark is it first over 37 °C?'),
            options: [
              { text: q('Mốc 20 phút', 'The 20 min mark'),
                feedback: q('Mốc 20 phút là 28 + 11 + 5 = 44 °C, nhưng xe đã vượt 37 °C trước đó.', 'At 20 min it is 28 + 11 + 5 = 44 °C, but the car passed 37 °C before that.') },
              { text: q('Mốc 10 phút', 'The 10 min mark'), correct: true,
                feedback: q('Đúng rồi. 28 + 11 = 39 °C, mới 10 phút đã vượt 37 °C. Đừng bao giờ ngồi chờ trong xe.', 'Yes. 28 + 11 = 39 °C: over 37 °C after only 10 min. Never wait inside a parked car.') },
              { text: q('Mốc 30 phút', 'The 30 min mark'),
                feedback: q('Mốc 30 phút xe nóng nhất, nhưng xe đã vượt 37 °C từ trước. Con cộng thử hàng đầu của bảng.', 'At 30 min the car is hottest, but it passed 37 °C earlier. Try adding the first row.') }
            ],
            explain: q('28 + 11 = 39 °C, nên chỉ 10 phút trong xe đã nóng hơn thân nhiệt. Dừng ngắn cũng phải xuống xe.', '28 + 11 = 39 °C, so in just 10 min the car is hotter than your body. Get out even for a short stop.') },

          { id: 's4hc-p2', type: 'order', kind: 'explain',
            prompt: q('Nếu chẳng may bị kẹt một mình trên ô tô đã tắt máy, con xếp các việc cần làm theo thứ tự hợp lí.',
              'If ever trapped alone in a car with the engine off, put what you should do in a sensible order.'),
            items: [
              { text: q('Bình tĩnh trèo lên ghế lái, thử mở cửa trước', 'Stay calm, climb to the driver seat and try the front door') },
              { text: q('Cửa không mở: giữ còi, bấm nút tam giác đỏ', 'If it will not open, hold the horn and press the red triangle') },
              { text: q('Có người nhìn tới: vẫy tay, gõ kính', 'When someone looks over, wave and knock on the glass') },
              { text: q('Cửa mở: ra ngay chỗ thoáng mát với người lớn', 'Door open: go straight to a cool place with the adult') }
            ],
            wrongFeedback: q('Con nghĩ xem: việc nào có thể tự làm ngay, việc nào cần có người ở ngoài?', 'Think: what can you do yourself at once, and what needs someone outside?'),
            explain: q('Còi và đèn khẩn cấp thường vẫn dùng được khi xe đã tắt máy.', 'The horn and hazard lights usually still work with the engine off.') },

          { id: 's4hc-p3', type: 'mcq', kind: 'find-error',
            figure: { svg: picCrack, alt: q('Hai cột giả sử sau 30 phút, vẽ từ 0 °C: đóng kín 44 °C và hé kính 43 °C.', 'Two assumed bars after 30 minutes, drawn from 0 °C: closed 44 °C and cracked 43 °C.') },
            prompt: q('Chú Hùng bảo: “Xe đã hé kính, ngồi chờ được rồi.” Nhìn hai cột giả sử, con trả lời chú thế nào?', 'Uncle Hung says: “The window is open a little, so we can wait inside.” Look at the two assumed bars. What do you reply?'),
            options: [
              { text: q('Vâng, cột hé kính thấp hơn nên xe đã đủ mát', 'Yes, the cracked bar is lower, so it is cool'),
                feedback: q('Con đọc lại số: 44 °C và 43 °C chỉ chênh nhau 1 °C, cả hai đều trên 37 °C.', 'Read the numbers again: 44 °C and 43 °C are only 1 °C apart, and both are above 37 °C.') },
              { text: q('Không, chỉ kém 1 °C, vẫn nóng hơn cơ thể', 'No, only 1 °C less, still hotter than us'), correct: true,
                feedback: q('Đúng rồi. 43 °C vẫn cao hơn 37 °C, ngồi trong xe rất nguy hiểm.', 'Yes. 43 °C is still above 37 °C, so staying in the car is very dangerous.') },
              { text: q('Không, vì hé kính lại làm xe nóng hơn', 'No, because a cracked window makes it hotter'),
                feedback: q('Không ngồi chờ là đúng, nhưng con đọc lại hai cột: hé kính 43 °C, đóng kín 44 °C.', 'Not waiting is right, but read the bars again: cracked 43 °C, closed 44 °C.') }
            ],
            explain: q('Trong ví dụ này, hé kính chỉ bớt 1 °C. Xe vẫn nóng trên 37 °C, không được ngồi chờ.', 'In this example a cracked window takes off only 1 °C. The car is still above 37 °C, so never wait inside.') },

          { id: 's4hc-p4', type: 'classify', kind: 'real-world',
            prompt: q('Xếp từng hành động quanh ô tô vào nhóm An toàn hoặc Nguy hiểm.', 'Sort each action around a car into Safe or Dangerous.'),
            buckets: [
              { id: 'safe', label: q('An toàn', 'Safe') },
              { id: 'risk', label: q('Nguy hiểm', 'Dangerous') }
            ],
            items: [
              { text: q('Luôn xuống xe cùng bố mẹ dù chỉ dừng vài phút', 'Always step out with parents even for a short stop'), bucket: 'safe', feedback: q('Xuống cùng người lớn là cách an toàn nhất.', 'Exiting together with adults is the safest habit.') },
              { text: q('Nhắc bố mẹ nhìn lại hàng ghế sau trước khi khoá xe', 'Remind parents to check the back seat before locking'), bucket: 'safe', feedback: q('Thói quen nhìn ghế sau giúp không ai bị bỏ quên.', 'Checking the back seat prevents anyone being left behind.') },
              { text: q('Đứng chờ cùng người lớn ở chỗ râm ngoài xe', 'Wait with an adult in a shaded spot outside the car'), bucket: 'safe', feedback: q('Ngoài trời thoáng gió an toàn hơn trong xe đóng kín.', 'Open shaded air is far safer than a closed cabin.') },
              { text: q('Chơi trốn tìm rồi chui vào cốp ô tô đóng nắp lại', 'Hide inside a car trunk during hide-and-seek'), bucket: 'risk', feedback: q('Cốp xe đóng kín rất nhanh nóng và khó mở từ bên trong.', 'A closed trunk heats rapidly and is hard to open from inside.') },
              { text: q('Tự ngồi vào ô tô đỗ nắng để thử đo xem xe nóng mấy độ', 'Sit in a parked sunny car to test how hot it gets'), bucket: 'risk', feedback: q('Tuyệt đối không tự thử nghiệm trong xe đỗ vì nhiệt tăng rất nhanh và cửa có thể tự khoá.', 'Never test inside a parked car—heat rises fast and doors can lock.') },
              { text: q('Tự mở cửa xe đỗ ngoài sân vào ngồi chơi một mình', 'Climb alone into a parked car in the yard to play'), bucket: 'risk', feedback: q('Ô tô không phải chỗ chơi vì cửa có thể tự khoá và xe nóng rất nhanh.', 'Cars are not play spaces; doors can lock and cabins heat fast.') }
            ],
            explain: q('Ô tô không phải chỗ chơi, chỗ thử nghiệm hay chỗ ngồi chờ một mình; luôn xuống xe cùng người lớn.', 'Cars are never for playing, testing or waiting alone; always exit with adults.') },

          { id: 's4hc-p5', type: 'mcq', kind: 'explain',
            prompt: q('Theo NHTSA (Cơ quan An toàn Giao thông Mỹ), vì sao trẻ em trong ô tô nóng dễ gặp nguy hiểm nhanh hơn người lớn?',
              'According to NHTSA, why are children in a hot car in danger much sooner than adults?'),
            options: [
              { text: q('Thân nhiệt trẻ tăng nhanh gấp 3 đến 5 lần người lớn', 'A child heats up 3 to 5 times faster than an adult'), correct: true,
                feedback: q('Đúng rồi! Theo NHTSA, thân nhiệt trẻ em tăng nhanh gấp 3 đến 5 lần người lớn nên rất dễ sốc nhiệt.', 'Yes! Per NHTSA, a child’s body temperature rises 3 to 5 times faster than an adult’s.') },
              { text: q('Thân nhiệt bình thường của trẻ luôn cao hơn 40 °C', 'A child’s normal body temperature is over 40 °C'),
                feedback: q('Thân nhiệt bình thường của trẻ vẫn khoảng 37 °C như người lớn, nhưng tăng lên nhanh hơn nhiều khi ở chỗ nóng.', 'Normal body temperature is still ~37 °C, yet a child heats up much faster in a hot car.') },
              { text: q('Hàng ghế sau luôn nóng hơn hàng ghế trước', 'The back seat is always hotter than the front'),
                feedback: q('Cả khoang xe kín đều nóng lên nhanh; điểm khác lớn là cơ thể trẻ nóng nhanh hơn người lớn.', 'The whole cabin heats fast; the key difference is how quickly a child’s body warms.') }
            ],
            explain: q('Theo NHTSA, thân nhiệt trẻ em tăng nhanh gấp 3 đến 5 lần người lớn, nên vài phút trong xe nóng cũng rất nguy hiểm.', 'Per NHTSA, a child’s body temperature rises 3 to 5 times faster than an adult’s, making even minutes unsafe.') }
        ]
      },

      apply: {
        intro: q('Áp dụng kiến thức truyền nhiệt và quy tắc an toàn để xử lí bốn tình huống quanh ô tô nhé.',
          'Apply heat transfer and safety rules to handle four real situations around parked cars.'),
        questions: [
          { id: 's4hc-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Khoá dây an toàn bằng kim loại và ghế vải đặt cạnh nhau, ở giữa có dấu hỏi.', 'A metal seatbelt buckle and a cloth seat side by side with a question mark between them.') },
            prompt: q('Nối bài Nhiệt lớp 3: mở cửa ô tô đỗ nắng, chạm vào khoá dây an toàn kim loại thấy bỏng rát hơn vải ghế. Vì sao?',
              'Link to Grade 3 Heat: entering a sunny car, the metal buckle feels much hotter than the cloth seat. Why?'),
            options: [
              { text: q('Kim loại truyền nhiệt vào tay nhanh hơn', 'Metal passes heat to your hand faster'), correct: true,
                feedback: q('Chính xác! Kim loại dẫn nhiệt tốt hơn vải nên truyền nhiệt sang tay con nhanh hơn nhiều.', 'Spot on! Metal conducts heat far faster than cloth, heating your skin quickly.') },
              { text: q('Khoá kim loại luôn hứng nhiều nắng hơn', 'The metal buckle always gets more sun'),
                feedback: q('Dù cùng nằm trong một khoang xe nóng như nhau, kim loại vẫn làm tay thấy rát hơn vì dẫn nhiệt sang tay nhanh hơn vải.', 'Even at the same cabin temperature, metal feels hotter because it transfers heat into your hand faster than cloth.') },
              { text: q('Vải ghế không nóng lên khi đỗ nắng', 'Cloth seats never warm up in the sun'),
                feedback: q('Ghế vải vẫn nóng lên trong xe đỗ nắng, nhưng vải dẫn nhiệt kém hơn kim loại nên truyền nhiệt sang tay chậm hơn.', 'Cloth seats do heat up in a sunny car, yet cloth conducts heat slower than metal so it warms your hand less fast.') }
            ],
            explain: q('Kim loại dẫn nhiệt tốt nên truyền nhiệt nhanh vào tay; hãy để xe thoáng gió trước khi cài khoá.', 'Metal conducts heat fast into your hand; air out the car before touching metal buckles.') },

          { id: 's4hc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Xe nhà con đỗ ngoài sân. Em ba tuổi hay ra đó chơi. Việc nào giữ em an toàn nhất?', 'Your family car is parked in the yard. Your three-year-old sibling often plays there. What keeps them safest?'),
            options: [
              { text: q('Dặn em chỉ ngồi trong xe một lát thôi', 'Tell them to sit in the car only briefly'),
                feedback: q('Em còn nhỏ, có thể tự nhốt mình trong xe. Ngồi một lát cũng nguy hiểm.', 'A small child can get locked in. Even a short time is dangerous.') },
              { text: q('Nhờ bố mẹ khoá xe, cất chìa khoá', 'Have parents lock it and hide the keys'), correct: true,
                feedback: q('Đúng rồi. Xe khoá, chìa khoá ngoài tầm tay thì em không tự vào xe được.', 'Yes. With the car locked and the keys out of reach, they cannot climb in.') },
              { text: q('Hé sẵn cửa kính cho xe thoáng khí', 'Leave a window cracked to let air in'),
                feedback: q('Hé kính gần như không làm xe mát, và em vẫn vào xe được.', 'A cracked window barely cools the car, and they can still get in.') }
            ],
            explain: q('Xe không dùng thì khoá lại và để chìa khoá xa tầm tay trẻ nhỏ.', 'Lock a parked car and keep the keys out of reach of small children.') },

          { id: 's4hc-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Bạn muốn biết xe đỗ nắng nóng nhanh thế nào nên rủ con vào ngồi thử. Con chọn cách nào?', 'A friend wants to see how fast a parked car heats up and asks you to sit inside and try. What do you choose?'),
            options: [
              { text: q('Rủ bạn xem mô phỏng trong bài này', 'Show them this lesson’s simulation'), correct: true,
                feedback: q('Đúng rồi. Xem mô phỏng vẫn biết xe nóng nhanh thế nào mà không ai gặp nguy hiểm.', 'Yes. The simulation shows how fast a car heats up, and nobody is in danger.') },
              { text: q('Vào ngồi đúng 2 phút rồi ra ngay', 'Sit inside for 2 minutes, then get out'),
                feedback: q('Xe nóng rất nhanh, cửa có thể khoá lại. Đừng thử, dù chỉ 2 phút.', 'A car heats up fast and the doors could lock. Do not try it, not even for 2 minutes.') },
              { text: q('Vào ngồi nhưng mở hé cửa kính cho mát', 'Sit inside with a window cracked open'),
                feedback: q('Hé kính gần như không làm xe mát. Không dùng chính mình để thử.', 'A cracked window barely cools a car. Never use yourself as the test.') }
            ],
            explain: q('Muốn tìm hiểu thì xem mô phỏng hoặc hỏi người lớn, không tự ngồi thử trong xe.', 'To find out, use a simulation or ask an adult. Never test it by sitting in a car.') },

          { id: 's4hc-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Đi qua bãi đỗ xe ngoài nắng cùng chị, con thấy một em nhỏ ngồi một mình trong ô tô đóng kín. Việc cần làm ngay là gì?',
              'Walking past a sunny parking lot with your sister, you see a young child alone in a closed car. What must you do first?'),
            options: [
              { text: q('Đứng chờ khoảng 10 phút xem bố mẹ bé có quay lại', 'Wait about 10 minutes to see if parents return'),
                feedback: q('Chờ 10 phút là quá lâu với trẻ nhỏ trong xe đóng kín ngoài nắng!', 'Waiting 10 minutes is far too long for a child in a closed sunny car!') },
              { text: q('Báo ngay người lớn gần nhất và gọi 112, 114 hoặc 115', 'Alert the nearest adult and call 112, 114 or 115'), correct: true,
                feedback: q('Đúng rồi! Báo người lớn ngay và gọi 112 (số chung miễn phí), 114 hoặc 115 để hỗ trợ kịp thời.', 'Right! Alert adults nearby and call 112 (free national line), 114, or 115 at once.') },
              { text: q('Gõ nhẹ vào cửa kính rồi rời đi để khỏi làm phiền', 'Tap gently on the glass and leave without fuss'),
                feedback: q('Không bỏ đi! Em nhỏ trong xe đóng kín có thể đang gặp nguy hiểm rất nhanh.', 'Never walk away! A child alone in a closed car can be in danger quickly.') }
            ],
            explain: q('Thấy trẻ nhỏ một mình trong ô tô đóng kín, báo ngay người lớn gần nhất và gọi 112, 114 hoặc 115.', 'If you spot a child alone in a closed car, alert nearby adults and call 112, 114, or 115.') }
        ],
        mission: q('**Thực hành cùng bố mẹ (bố mẹ luôn ở bên, xe đỗ chỗ mát, tắt máy, mở cửa):**\n1. Nhờ bố mẹ chỉ cho con vị trí **còi giữa vô lăng** và **nút tam giác đỏ** (đèn khẩn cấp) trên xe gia đình.\n2. Tập bấm thử một lần để biết lực nhấn cần thiết.\n3. Cùng đặt quy ước cả nhà: trước khi khoá xe luôn nhìn lại hàng ghế sau, và không bao giờ chơi hay thử nghiệm trong xe đỗ.',
          '**Practice with a parent (a parent stays with you, car in a cool place, engine off, doors open):**\n1. Ask a parent to show you the **centre horn** and **red triangle hazard button**.\n2. Press each once so you know how firm to push.\n3. Set a family habit: always check the back seat before locking, and never play or test in a parked car.')
      },

      review: {
        cards: [
          { id: 's4hc-r1', front: q('Vì sao khi không khí trong xe trên 37 °C thì cơ thể rất nguy hiểm?', 'Why is cabin air above 37 °C dangerous for the body?'),
            back: q('Vì thân nhiệt người khoảng 37 °C; không khí nóng hơn 37 °C sẽ truyền nhiệt ngược vào người, cơ thể rất khó tự làm mát.', 'Body temperature is ~37 °C; hotter air transfers heat into the body, so it struggles to cool down.') },
          { id: 's4hc-r2', front: q('Trời ngoài mát hoặc xe đỗ bóng râm thì ngồi lại trong xe có an toàn không?', 'Is waiting in a parked car safe when outside is mild or shaded?'),
            back: q('Không. Theo NHTSA, không bao giờ để trẻ ở lại trong xe dù một lát; xe nóng nhanh nhất ngay ở những phút đầu.', 'No. Per NHTSA, never leave a child in a car for any length of time; cabins heat fastest in the first minutes.') },
          { id: 's4hc-r3', front: q('Hé kính xe một chút có làm xe mát hơn đáng kể không?', 'Does cracking a car window keep it much cooler?'),
            back: q('Không. Theo NHTSA, hé kính hay đỗ trong bóng râm gần như không làm thay đổi nhiệt độ bên trong xe.', 'No. Per NHTSA, rolling windows down or parking in shade does little to change interior car temperature.') },
          { id: 's4hc-r4', front: q('Nếu bị kẹt trên ô tô, con làm những bước nào để gọi người giúp?', 'If trapped in a car, what steps do you take to get help?'),
            back: q('Giữ bình tĩnh, lên ghế lái, thử mở cửa trước. Không mở được thì giữ còi, bấm nút tam giác đỏ, vẫy tay và gõ kính.', 'Stay calm, go to the driver seat and try the front door. If it will not open, hold the horn, press the red triangle, wave and knock on the glass.') },
          { id: 's4hc-r5', front: q('Thấy em nhỏ một mình trong ô tô đóng kín, con báo số khẩn cấp nào?', 'Which emergency numbers help if a child is alone in a closed car?'),
            back: q('Báo người lớn gần nhất ngay và gọi 112 (tổng đài chung miễn phí), 114 (cứu nạn) hoặc 115 (cấp cứu).', 'Alert the nearest adult and call 112 (free national line), 114 (rescue), or 115 (medical).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

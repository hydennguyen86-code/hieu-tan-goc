/* c6-separation — Tách chất khỏi hỗn hợp
 * (KHTN 6, Chương IV Bài 17, Kết nối tri thức; trang 60–63).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Salt from sea water dried by sun and wind on the southern coast
 *   (https://www.vietnamplus.vn/phat-trien-ben-vung-di-san-nghe-muoi-ca-mau-post1153130.vnp). No old province names: provinces were merged in 2025.
 * - A respirator seals to the face; masks leave gaps that let small particles in
 *   (https://www.cdc.gov/niosh/ppe/php/community-respirators-masks/index.html).
 * - Most home water filters are not designed to remove germs and cartridges must be changed on time
 *   (https://www.cdc.gov/drinking-water/prevention/about-choosing-home-water-filters.html); a rolling boil
 *   for one minute kills germs but does not remove chemicals, so boiling is only for the wait until the filter is changed
 *   (https://www.epa.gov/ground-water-and-drinking-water/emergency-disinfection-drinking-water).
 * - Fish tank: rinse the filter in tank water, change only part of the water, do not clean everything at once
 *   (https://kb.rspca.org.au/knowledge-base/why-is-water-quality-important-when-setting-up-a-fish-aquarium/).
 * The masses of liquids A and B are made-up ("giả sử").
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
  function many(x, y, list, r, fill, stroke) { return list.map(function (p) { return dot(x + p[0], y + p[1], r, fill, stroke); }).join(''); }
  var MESS = [[20, 40], [46, 34], [74, 46], [90, 34], [30, 62], [58, 58], [84, 68], [18, 82], [48, 82], [72, 86]];
  function layer(x, y, w, h, fill) { return '<path class="mud" d="M ' + (x + 2) + ' ' + y + ' H ' + (x + w - 2) + ' V ' + (y + h - 6) + ' Q ' + (x + w - 2) + ' ' + (y + h) + ' ' + (x + w - 8) + ' ' + (y + h) + ' H ' + (x + 8) + ' Q ' + (x + 2) + ' ' + (y + h) + ' ' + (x + 2) + ' ' + (y + h - 6) + ' Z" fill="' + fill + '"/>'; }

  /* Hook: a wide, very shallow salt field; nothing names the way of separating */
  function picHook() {
    var s = dot(330, 46, 24, '#fde047', '#f59e0b') + curve('M 24 40 Q 44 28 64 40 Q 84 52 104 40 M 44 62 Q 64 50 84 62 Q 104 74 124 62', '#94a3b8', 4);
    s += '<polygon points="20,142 60,104 380,104 350,142" fill="#bae6fd" stroke="#a16207" stroke-width="5"/>';
    s += [[110, 132], [190, 126], [282, 132]].map(function (p) { return '<polygon class="salt" points="' + (p[0] - 26) + ',' + p[1] + ' ' + p[0] + ',' + (p[1] - 24) + ' ' + (p[0] + 26) + ',' + p[1] + '" fill="#ffffff" stroke="#64748b" stroke-width="2"/>'; }).join('');
    return svgWrap(206, s + T(200, 172, 'Ruộng muối', 'Salt field'));
  }
  /* Chain 1 */
  function picSieve() {
    var s = box(40, 50, 150, 34, '#fef3c7', LINE, 4) + [52, 66, 82, 98, 114, 130, 146, 162, 178].map(function (x) { return dot(x, 84, 2.5, LINE); }).join('');
    s += [[62, 68], [92, 66], [122, 69], [150, 66], [176, 69]].map(function (p) { return '<ellipse class="bean" cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="8" fill="#16a34a" stroke="' + LINE + '" stroke-width="1.5"/>'; }).join('');
    s += [[70, 104], [96, 112], [120, 102], [146, 116], [166, 104], [84, 130], [108, 136], [134, 132], [158, 138], [60, 138]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="2.5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>'; }).join('');
    return svgWrap(170, s + T(300, 66, 'Đậu: hạt to', 'Beans: big') + T(300, 122, 'Gạo: hạt nhỏ', 'Rice: small'));
  }
  function picSettle() {
    var s = glass(48, 24, 104, 108, 22, '#e7d3b1', many(48, 28, MESS, 4, MUD)) + arrow(178, 78, 222) + glass(248, 24, 104, 108, 22, WATER, layer(248, 106, 104, 24, MUD));
    return svgWrap(196, s + T(100, 160, 'Vừa khuấy', 'Just stirred') + T(300, 160, 'Để yên', 'After resting'));
  }
  function picDecant() {
    // the full glass is tilted by 62 degrees: the water stays level with the lower lip, the mud stays in the corner
    var s = '<polygon points="166,64 90,104 68,64" fill="' + WATER + '"/><polygon class="mud" points="90,104 76,78 114,91" fill="' + MUD + '"/>' + curve('M 136 7 L 60 47 L 90 104 L 166 64', LINE, 3);
    s += curve('M 168 65 Q 190 68 192 128', '#60a5fa', 5) + glass(152, 98, 80, 66, 30, WATER);
    return svgWrap(176, s + T(318, 80, 'Rót nhẹ', 'Pour gently') + T(318, 136, 'nước trong', 'clear water', { fill: BLUE }));
  }
  function funnel(x, y, liquid) {   // a glass funnel with a paper cone; x = middle, y = rim
    return '<polygon points="' + (x - 48) + ',' + y + ' ' + (x + 48) + ',' + y + ' ' + (x + 7) + ',' + (y + 58) + ' ' + (x + 7) + ',' + (y + 84) + ' ' + (x - 7) + ',' + (y + 84) + ' ' + (x - 7) + ',' + (y + 58) + '" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<polygon points="' + (x - 40) + ',' + (y + 2) + ' ' + (x + 40) + ',' + (y + 2) + ' ' + x + ',' + (y + 56) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<polygon points="' + (x - 26) + ',' + (y + 20) + ' ' + (x + 26) + ',' + (y + 20) + ' ' + x + ',' + (y + 55) + '" fill="' + liquid + '"/>';
  }
  /* Filtration: 3 grains stay on the paper (counted in the test) */
  function picFilter() {
    var s = funnel(102, 14, WATER) + [[94, 48], [108, 50], [102, 60]].map(function (p) { return dot(p[0], p[1], 4.5, MUD); }).join('');
    s += dot(102, 106, 3, '#60a5fa') + glass(64, 116, 76, 62, 26, WATER);
    return svgWrap(192, s + T(274, 46, 'Hạt ở lại giấy', 'Grains stay here', { fill: MUD }) + T(274, 142, 'Nước chảy qua', 'Water runs through', { fill: BLUE }));
  }
  /* Chain 2 */
  function picEvaporate() {
    var s = '<path d="M 44 74 H 160 Q 150 112 102 112 Q 54 112 44 74 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><path d="M 58 86 H 146 Q 136 106 102 106 Q 68 106 58 86 Z" fill="' + WATER + '"/>';
    s += [[84, 98], [96, 101], [108, 101], [120, 98]].map(function (p) { return box(p[0] - 4, p[1] - 4, 8, 8, '#ffffff', '#64748b', 1); }).join('');
    s += steam(78, 62) + steam(102, 62) + steam(126, 62) + curve('M 40 118 H 164 M 52 118 L 40 190 M 152 118 L 164 190', '#64748b', 4);
    s += '<path d="M 102 126 Q 86 146 102 156 Q 118 146 102 126 Z" fill="#f97316"/><path d="M 94 158 H 110 V 166 L 124 178 V 190 H 80 V 178 L 94 166 Z" fill="#c4b5fd" stroke="' + LINE + '" stroke-width="2"/>';
    return svgWrap(200, s + T(282, 46, 'Nước bay hơi', 'Water leaves', { fill: BLUE }) + T(282, 116, 'Chất rắn ở lại', 'The solid stays', { fill: RUST }));
  }
  function picLayers() {
    var s = glass(48, 24, 110, 118, 24, WATER, box(50, 48, 106, 40, OIL));
    return svgWrap(170, s + T(278, 62, 'Nhẹ hơn: nổi', 'Lighter: floats', { fill: RUST }) + T(278, 122, 'Nặng hơn: chìm', 'Heavier: sinks', { fill: BLUE }));
  }
  function sepFunnel(x, y, top, bottom) {   // x = middle; tap at y + 116
    return '<path d="M ' + (x - 38) + ' ' + (y + 30) + ' H ' + (x + 38) + ' V ' + (y + 58) + ' H ' + (x - 38) + ' Z" fill="' + top + '"/><path d="M ' + (x - 38) + ' ' + (y + 58) + ' H ' + (x + 38) + ' L ' + (x + 5) + ' ' + (y + 104) + ' H ' + (x - 5) + ' Z" fill="' + bottom + '"/>' +
      curve('M ' + (x - 39) + ' ' + y + ' V ' + (y + 58) + ' L ' + (x - 6) + ' ' + (y + 105) + ' V ' + (y + 136) + ' M ' + (x + 39) + ' ' + y + ' V ' + (y + 58) + ' L ' + (x + 6) + ' ' + (y + 105) + ' V ' + (y + 136), LINE, 3) +
      box(x - 18, y + 111, 36, 10, '#dc2626', LINE, 4);
  }
  function picExtract() {
    var s = sepFunnel(102, 10, OIL, WATER) + dot(102, 152, 3.5, '#60a5fa') + glass(62, 160, 80, 56, 30, WATER);
    return svgWrap(228, s + T(276, 62, 'Lớp trên ở lại', 'Top layer stays', { fill: RUST }) + T(276, 128, 'Khoá', 'Tap', { fill: RED }) + T(276, 190, 'Lớp dưới chảy ra', 'Bottom layer out', { fill: BLUE }));
  }
  /* Question figures */
  function picProps() {
    var s = T(248, 30, 'Cát', 'Sand') + T(342, 30, 'Vụn xốp', 'Foam');
    [['Nổi hay chìm?', 'Float or sink?', 'chìm', 'sinks', 'nổi', 'floats'], ['Tan không?', 'Dissolves?', 'không', 'no', 'không', 'no'], ['Nam châm hút?', 'Magnet pulls it?', 'không', 'no', 'không', 'no']].forEach(function (r, i) {
      var y = 68 + i * 60;
      s += box(6, y, 388, 55, '#ffffff', '#94a3b8', 8) + T(16, y + 23, r[0], r[1], { anchor: 'start', fill: BLUE }) + T(248, y + 23, r[2], r[3]) + T(342, y + 23, r[4], r[5]);
    });
    return svgWrap(254, s);
  }
  function picWeigh() {
    function one(x, fill, g) { return glass(x + 28, 14, 74, 84, 20, fill) + box(x, 104, 130, 46, '#e2e8f0', LINE, 8) + T(x + 65, 135, g); }
    return svgWrap(210, one(35, '#a7f3d0', '126 g') + one(235, '#fde68a', '92 g') + T(100, 176, '100 mL chất A', '100 mL of A') + T(300, 176, '100 mL chất B', '100 mL of B'));
  }
  function picThree() {
    var s = glass(26, 20, 92, 98, 20, '#e7d3b1', many(20, 18, MESS, 3.5, MUD)) + glass(154, 20, 92, 98, 20, '#dbeafe') + glass(282, 20, 92, 98, 20, WATER, box(284, 40, 88, 30, OIL));
    ['Cốc 1', 'Cốc 2', 'Cốc 3'].forEach(function (vi, i) { s += T([72, 200, 328][i], 146, vi, 'Glass ' + (i + 1)); });
    return svgWrap(184, s);
  }
  function picRedFilter() {
    var s = funnel(110, 14, '#fca5a5') + [[100, 52], [112, 48], [108, 60], [122, 50]].map(function (p) { return dot(p[0], p[1], 4, '#a16207'); }).join('') + dot(110, 106, 3, '#ef4444') + glass(72, 116, 76, 62, 26, '#fca5a5');
    return svgWrap(192, s + T(272, 46, 'Cát', 'Sand', { fill: RUST }) + T(272, 142, 'Nước vẫn đỏ', 'Still red', { fill: RED }));
  }
  function picTank() {
    var s = box(30, 20, 270, 60, '#57534e') + box(30, 80, 270, 82, WATER) + curve('M 30 14 V 162 H 300 V 14', LINE, 4);
    [44, 80, 144].forEach(function (y) { s += box(292, y - 8, 46, 16, '#cbd5e1', LINE, 2); });
    [44, 80, 144].forEach(function (y, i) { s += T(366, y + 8, String(i + 1)); });
    return svgWrap(180, s);
  }
  function picPurifier() {
    var s = curve('M 14 40 H 54 M 104 40 H 134 M 184 40 H 214 M 264 40 H 316 V 76', '#64748b', 6);
    [54, 134, 214].forEach(function (x, i) { s += box(x, 22, 50, 104, ['#a8a29e', '#57534e', '#d6d3d1'][i], LINE, 8) + box(x - 3, 16, 56, 18, '#94a3b8', LINE, 4); });
    s += glass(282, 72, 74, 62, 14, '#dbeafe');
    return svgWrap(202, s + T(159, 164, 'Lõi quá hạn', 'Old filters') + T(320, 164, 'Nước trong', 'Clear'));
  }
  function picMap() {
    var s = glass(56, 24, 88, 96, 18, WATER, layer(56, 98, 88, 20, MUD)) + T(100, 148, 'Lắng, gạn', 'Settle, pour');
    s += funnel(300, 18, WATER) + [[292, 52], [306, 54], [300, 64]].map(function (p) { return dot(p[0], p[1], 4, MUD); }).join('') + T(300, 148, 'Lọc', 'Filter');
    s += '<g transform="translate(-2 188)">' + '<path d="M 44 54 H 160 Q 150 92 102 92 Q 54 92 44 54 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><path d="M 58 66 H 146 Q 136 86 102 86 Q 68 86 58 66 Z" fill="' + WATER + '"/>' + steam(82, 44) + steam(122, 44) + '<path d="M 102 98 Q 88 116 102 126 Q 116 116 102 98 Z" fill="#f97316"/></g>' + T(100, 352, 'Cô cạn', 'Evaporate');
    s += sepFunnel(300, 188, OIL, WATER) + T(300, 352, 'Chiết', 'Tap off');
    return svgWrap(390, s);
  }
  function picSaltSand() {
    var sand = [[34, 70], [54, 72], [74, 70], [44, 64], [64, 64]];
    var s = glass(14, 44, 90, 82, 16, '#dbeafe', many(6, 48, sand, 4, '#a16207')) + curve('M 84 28 L 56 106', '#64748b', 5) + arrow(114, 84, 134);
    s += funnel(196, 26, '#dbeafe') + [[188, 60], [202, 62], [196, 72]].map(function (p) { return dot(p[0], p[1], 4, '#a16207'); }).join('') + arrow(256, 84, 276);
    s += '<path d="M 286 76 H 386 Q 378 108 336 108 Q 294 108 286 76 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + steam(318, 62) + steam(352, 62) + '<path d="M 336 112 Q 324 126 336 134 Q 348 126 336 112 Z" fill="#f97316"/>';
    return svgWrap(200, s + T(60, 164, 'Hoà tan', 'Dissolve') + T(196, 164, 'Lọc', 'Filter') + T(336, 164, 'Cô cạn', 'Evaporate'));
  }

  KL.registerLesson({
    id: 'c6-separation',
    version: 2,
    minutes: 30,
    summary: q(
      'Làm sao lấy bùn ra khỏi nước, lấy muối ra khỏi nước biển và tách dầu khỏi nước?',
      'How do we take mud out of water, salt out of sea water, and oil off water?'
    ),

    terms: [
      { vi: 'lắng và gạn', en: 'settling and decanting', note: q('để yên cho hạt rắn chìm xuống đáy, rồi rót nhẹ lớp chất lỏng trong ở trên ra', 'let the solid grains sink, then gently pour off the clear liquid on top') },
      { vi: 'lọc', en: 'filtration', note: q('cho hỗn hợp đi qua giấy lọc để giữ lại hạt rắn không tan', 'pass the mixture through filter paper, which keeps the undissolved grains') },
      { vi: 'cô cạn', en: 'evaporation', note: q('làm bay hơi hết chất lỏng để lấy chất rắn khó bay hơi', 'evaporate all the liquid to get the solid that does not evaporate easily') },
      { vi: 'chiết', en: 'separating with a tap funnel', note: q('dùng phễu có khoá để tách hai chất lỏng không tan vào nhau', 'use a funnel with a tap to part two liquids that do not mix') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Tách chất khỏi hỗn hợp', en: 'Separating mixtures' }, url: 'https://www.youtube.com/watch?v=sjmtniDrW_s' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lọc, cô cạn, chiết', en: 'Filtering, evaporating, decanting' }, url: 'https://www.youtube.com/watch?v=ITTkFZYmuoY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tách chất trong thực tế', en: 'Separation in real life' }, url: 'https://www.youtube.com/watch?v=9wY8STZcQ4A' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Separating mixtures filtration evaporation kids (tiếng Anh)', 'Separating mixtures for kids (English)'), url: search('separating mixtures filtration evaporation separating funnel kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How sea salt is harvested by evaporation (tiếng Anh)', 'Sea salt by evaporation (English)'), url: search('how sea salt is made evaporation for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Ở ven biển miền Nam, người làm muối đưa nước biển vào những ô ruộng rộng và rất nông. Sau nhiều ngày nắng gió, nước cạn dần, trên ruộng còn lại những hạt muối trắng.',
          'On the southern coast, salt farmers lead sea water into wide, very shallow fields. After many days of sun and wind the water is gone and white grains of salt are left.'),
        figure: { svg: picHook(), alt: q('Ruộng muối nông dưới nắng gió, trên ruộng có các đống muối trắng.', 'A shallow salt field in the sun and wind, with heaps of white salt.') },
        text: q('Nước biển là dung dịch, muối tan đều ở trong đó.', 'Sea water is a solution, with salt dissolved evenly in it.'),
        prompt: q('Vì sao muối không bay đi cùng với nước?', 'Why does the salt not leave together with the water?'),
        options: [
          { text: q('Muối bị nắng làm biến thành chất khác', 'The sun turned the salt into something else') },
          { text: q('Muối khó bay hơi hơn nước rất nhiều', 'Salt is much harder to evaporate than water') },
          { text: q('Muối đã chìm hết xuống đáy từ trước', 'The salt had already sunk to the bottom') }
        ],
        answer: 1,
        reveal: q('Nước dễ bay hơi, còn muối ăn thì rất khó bay hơi nên ở lại. Người ta dựa vào chỗ khác nhau đó để tách muối.',
          'Water evaporates easily, but salt hardly does, so it stays. People use this difference to separate the salt.')
      },

      explore: {
        intro: q('Chọn một hỗn hợp, tìm xem các chất trong đó khác nhau ở đâu, rồi chọn cách tách. Hình sẽ cho con thấy từng chất nằm ở đâu.',
          'Pick a mixture, find how its substances differ, then choose how to separate them. The picture shows where each substance ends up.'),
        widget: 'c6-separation/choose-method',
        tasks: [
          { id: 'solve-two', auto: true, text: q('Chọn đúng ngay lần đầu cả đặc điểm và cách tách, ở 2 cách tách khác nhau.', 'Get both the feature and the method right the first time, for 2 different methods.') },
          { id: 'solve-all-three', auto: true, text: q('Chọn đúng ngay lần đầu như vậy ở cả 3 cách: lọc, cô cạn, chiết.', 'Do the same for all 3 methods: filtering, evaporating, tapping off.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tách chất rắn không tan', 'Separating an undissolved solid'),
            items: [
              { svg: picSieve(), alt: q('Cái sàng giữ lại hạt đậu to, gạo nhỏ rơi xuống dưới.', 'A sieve keeps the big beans while small rice grains fall through.'),
                text: q('Muốn tách hai chất, ta tìm một tính chất khác nhau giữa chúng.', 'To separate two substances, we look for a property that differs.') },
              { svg: picSettle(), alt: q('Cốc nước đục để yên thì bùn nằm ở đáy.', 'A cloudy glass is left to rest and the mud lies at the bottom.'),
                text: q('Lắng là để yên cho những hạt rắn nặng chìm xuống đáy.', 'Settling means letting heavy solid grains sink to the bottom.') },
              { svg: picDecant(), alt: q('Nghiêng cốc, rót nước trong ở trên sang cốc khác, bùn ở lại.', 'The glass is tilted; clear water goes into another glass and the mud stays.'),
                text: q('Gạn là rót nhẹ lớp nước trong ở trên sang cốc khác.', 'Decanting means gently pouring the clear water on top into another glass.') },
              { svg: picFilter(), alt: q('Phễu lót giấy lọc: 3 hạt rắn nằm trên giấy, nước chảy xuống cốc.', 'A funnel with filter paper: 3 solid grains lie on the paper, water runs into the glass.'),
                text: q('Lọc là dùng giấy có những lỗ rất nhỏ để giữ lại hạt rắn không tan.', 'Filtering uses paper with very tiny holes to keep the undissolved grains.') }
            ]
          },
          {
            type: 'chain',
            title: q('Tách chất đã tan, tách hai chất lỏng', 'Separating a dissolved solid, or two liquids'),
            items: [
              { svg: picEvaporate(), alt: q('Bát sứ trên đèn cồn: nước bay hơi, chất rắn ở lại trong bát.', 'A dish over a spirit lamp: water evaporates, the solid stays in the dish.'),
                text: q('Cô cạn là làm bay hơi hết nước để lấy lại chất rắn đã tan.', 'Evaporating all the water gives back the dissolved solid.') },
              { svg: picLayers(), alt: q('Hai chất lỏng không tan vào nhau nằm thành hai lớp trong cốc.', 'Two liquids that do not mix lie in two layers in a glass.'),
                text: q('Hai chất lỏng không tan vào nhau: cùng một thể tích, chất nhẹ hơn nổi lên trên.', 'Two liquids that do not mix: for the same volume, the lighter one floats on top.') },
              { svg: picExtract(), alt: q('Phễu chiết: mở khoá thì lớp dưới chảy xuống cốc, lớp trên ở lại.', 'A tap funnel: when the tap opens, the bottom layer runs into the glass and the top layer stays.'),
                text: q('Chiết là mở khoá phễu cho lớp dưới chảy ra, rồi khoá lại để giữ lớp trên.', 'Open the tap to let the bottom layer out, then close it to keep the top layer.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('An toàn: đun cô cạn, dùng đèn cồn và tách dầu hoả là việc của thầy cô ở phòng thí nghiệm. Con đứng xa ngọn lửa, không chạm vào bát vừa đun.',
              'Safety: heating a dish, using a spirit lamp and separating kerosene are jobs for the teacher in the lab. Stay away from the flame and never touch a dish that was just heated.')
          },
          {
            type: 'check',
            question: {
              id: 'c6sp-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picProps(), alt: q('Bảng so cát với vụn xốp: cát chìm, xốp nổi; cả hai không tan; cả hai không bị nam châm hút.', 'A table comparing sand and foam bits: sand sinks, foam floats; neither dissolves; a magnet pulls neither.') },
              prompt: q('Cát khô lẫn với vụn xốp trắng. Theo bảng, con dựa vào điều nào để tách chúng?', 'Dry sand is mixed with white foam bits. By the table, which one helps you separate them?'),
              options: [
                { text: q('Chìm hay nổi trong nước', 'Whether it sinks or floats'), correct: true, feedback: q('Đúng rồi. Chỉ dòng này trong bảng là khác nhau.', 'Right. Only this row of the table differs.') },
                { text: q('Tan hay không tan trong nước', 'Whether it dissolves in water'), feedback: q('Con so hai ô của dòng này: cát và xốp có khác nhau không?', 'Compare the two boxes in this row: do sand and foam differ?') },
                { text: q('Có bị nam châm hút hay không', 'Whether a magnet pulls it'), feedback: q('Đưa nam châm lại gần thì chất nào dính lên?', 'If you bring a magnet near, which one sticks to it?') }
              ],
              explain: q('Đổ hỗn hợp vào nước rồi vớt vụn xốp là tách được. Tính chất giống nhau thì không giúp gì.', 'Put the mixture in water and scoop off the foam. A property they share does not help.')
            }
          },
          {
            id: 'c6sp-w2-blk',
            type: 'check',
            question: {
              id: 'c6sp-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picWeigh(), alt: q('Cân 100 mL chất lỏng A được 126 g, 100 mL chất lỏng B được 92 g.', '100 mL of liquid A weighs 126 g; 100 mL of liquid B weighs 92 g.') },
              prompt: q('A và B không tan vào nhau; hình ghi khối lượng của chúng (giả sử). Rót cả hai vào phễu chiết, để yên. Khi mở khoá, chất nào chảy ra trước?',
                'A and B do not mix; the picture gives their masses (say). Pour both into a tap funnel and let them rest. When the tap opens, which runs out first?'),
              options: [
                { text: q('Chất A chảy ra trước', 'A runs out first'), correct: true, feedback: q('Đúng rồi. Cùng 100 mL mà A nặng hơn nên A nằm dưới.', 'Right. For the same 100 mL, A is heavier, so A lies below.') },
                { text: q('Chất B chảy ra trước', 'B runs out first'), feedback: q('Con so khối lượng của cùng 100 mL: chất này nổi hay chìm?', 'Compare the masses of the same 100 mL: does this one float or sink?') },
                { text: q('A và B chảy ra cùng lúc', 'A and B run out together'), feedback: q('Hai chất không tan vào nhau, để yên thì chúng nằm thế nào?', 'They do not mix. How do they lie after resting?') }
              ],
              explain: q('Khoá nằm ở đáy phễu nên lớp dưới ra trước. Phải so cùng một thể tích mới biết chất nào nằm dưới.', 'The tap is at the bottom, so the bottom layer leaves first. Compare equal volumes to know which one lies below.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Bốn hình: lắng gạn, lọc, cô cạn và chiết.', 'Four pictures: settling and pouring, filtering, evaporating, and tapping off.') },
        keyPoints: [
          { svg: picFilter(), alt: q('Hạt rắn ở lại trên giấy lọc.', 'Solid grains stay on the filter paper.'), text: q('Lắng, gạn và lọc tách chất rắn không tan khỏi chất lỏng.', 'Settling, decanting and filtering take undissolved solids out of a liquid.') },
          { svg: picEvaporate(), alt: q('Nước bay hơi, chất rắn ở lại.', 'Water evaporates and the solid stays.'), text: q('Cô cạn giữ lại chất rắn khó bay hơi.', 'Evaporating keeps the solid that hardly evaporates.') },
          { svg: picExtract(), alt: q('Phễu chiết tách hai lớp chất lỏng.', 'A tap funnel parts two layers of liquid.'), text: q('Chiết tách hai chất lỏng không tan vào nhau.', 'A tap funnel separates two liquids that do not mix.') }
        ],
        links: [
          { lesson: 'c6-mixtures', note: q('Biết hỗn hợp là dung dịch, huyền phù hay hai lớp chất lỏng thì dễ chọn cách tách (bài Hỗn hợp các chất).', 'Knowing if it is a solution, a suspension or two liquid layers makes it easier to choose a method (Mixtures lesson).') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6sp-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong phễu chiết, dầu nằm trên nước. Bình mở khoá hết cỡ cho nước chảy xuống cốc và đóng khoá hơi muộn. Cốc hứng bên dưới có gì?',
              'In a tap funnel, oil lies on water. Binh opens the tap fully to drain the water into a glass and closes it a bit late. What is in the glass?'),
            options: [
              { text: q('Nước và một ít dầu', 'Water and a little oil'), correct: true, feedback: q('Đúng rồi. Vì vậy gần hết lớp dưới thì phải vặn nhỏ khoá.', 'Right. So turn the tap down when the bottom layer is nearly gone.') },
              { text: q('Chỉ có nước, không có dầu', 'Only water, no oil at all'), feedback: q('Khi lớp dưới đã chảy hết mà khoá vẫn mở thì sao?', 'What happens if the bottom layer is gone and the tap is still open?') },
              { text: q('Chỉ có dầu, không có nước', 'Only oil, no water at all'), feedback: q('Khoá ở đáy phễu. Lớp nào ở gần khoá nhất?', 'The tap is at the bottom. Which layer is closest to it?') },
              { text: q('Nước có dầu đã tan hết', 'Water with all oil dissolved'), feedback: q('Chảy qua khoá không làm dầu tan được vào nước.', 'Running through a tap does not make oil dissolve in water.') }
            ],
            explain: q('Nước chảy ra hết thì đến lượt dầu. Mở khoá từ từ giúp con kịp đóng lại đúng lúc.', 'When the water is gone, the oil follows. Opening the tap slowly gives you time to close it.')
          },
          {
            id: 'c6sp-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picThree(), alt: q('Cốc 1 có hạt rắn lơ lửng, cốc 2 trong suốt, cốc 3 có hai lớp chất lỏng.', 'Glass 1 has floating grains, glass 2 is clear, glass 3 has two layers of liquid.') },
            prompt: q('Cốc 1 là huyền phù, cốc 2 là nước có chất rắn đã tan, cốc 3 là hai chất lỏng tách lớp. Cần dụng cụ nào để tách, theo thứ tự cốc 1, 2, 3?',
              'Glass 1 is a suspension, glass 2 is water with a dissolved solid, glass 3 has two liquid layers. Which tools separate them, in the order 1, 2, 3?'),
            options: [
              { text: q('Giấy lọc, bát đun, phễu có khoá', 'Filter paper, heating dish, tap funnel'), correct: true, feedback: q('Đúng rồi. Đó là lọc, cô cạn rồi chiết.', 'Right. That is filtering, evaporating, then tapping off.') },
              { text: q('Bát đun, giấy lọc, phễu có khoá', 'Heating dish, filter paper, tap funnel'), feedback: q('Cốc 2 trong suốt: giấy lọc có giữ được gì không?', 'Glass 2 is clear: can filter paper catch anything there?') },
              { text: q('Phễu có khoá, bát đun, giấy lọc', 'Tap funnel, heating dish, filter paper'), feedback: q('Cốc 3 toàn chất lỏng: cái gì sẽ ở lại trên giấy?', 'Glass 3 is all liquid: what would stay on the paper?') },
              { text: q('Giấy lọc, phễu có khoá, bát đun', 'Filter paper, tap funnel, heating dish'), feedback: q('Cốc 2 chỉ có một lớp: phễu có khoá tách được gì?', 'Glass 2 has only one layer: what could a tap funnel part?') }
            ],
            explain: q('Loại hỗn hợp cho con biết nên dựa vào kích thước hạt, sự bay hơi hay việc tách lớp.', 'The kind of mixture tells you whether to use grain size, evaporation or layers.')
          },
          {
            id: 'c6sp-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picRedFilter(), alt: q('Lọc nước màu đỏ lẫn cát: cát ở trên giấy, nước chảy xuống vẫn đỏ.', 'Filtering red water with sand: sand stays on the paper, the water below is still red.') },
            prompt: q('Lan lọc nước pha màu thực phẩm có lẫn cát. Cát ở lại trên giấy, nước chảy xuống vẫn đỏ. Lan nói: “Giấy lọc bị thủng rồi.” Thật ra vì sao nước vẫn đỏ?',
              'Lan filters water with food colour and sand. The sand stays on the paper, but the water below is still red. Lan says: “The paper has a hole.” Why is the water really still red?'),
            options: [
              { text: q('Chất màu đã tan nên lọt qua giấy', 'The colour is dissolved, so it gets through'), correct: true, feedback: q('Đúng rồi. Giấy còn giữ được cát nên không hề thủng.', 'Right. The paper still caught the sand, so it has no hole.') },
              { text: q('Cát đã nhuộm đỏ nước trong cốc', 'The sand has dyed the water in the glass red'), feedback: q('Trước khi lọc, nước đã có màu gì?', 'What colour was the water before filtering?') },
              { text: q('Lan chưa lọc lại lần thứ hai', 'Lan has not filtered it a second time'), feedback: q('Thứ đã qua được giấy một lần thì lần sau có bị giữ lại không?', 'If it got through once, would it be caught the next time?') },
              { text: q('Lan rót nước vào phễu quá chậm', 'Lan poured the water in too slowly'), feedback: q('Rót chậm hay nhanh không làm lỗ của giấy to ra hay nhỏ đi.', 'Pouring slowly or quickly does not change the size of the holes.') }
            ],
            explain: q('Chất đã tan có hạt nhỏ hơn lỗ giấy rất nhiều. Muốn lấy lại nó thì phải dùng cách khác.', 'A dissolved substance has bits far smaller than the holes. You need another way to get it back.')
          },
          {
            id: 'c6sp-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picTank(), alt: q('Bể có lớp đen ở trên, lớp nước ở dưới; ống 1 ở lớp trên, ống 2 ở ranh giới, ống 3 gần đáy.', 'A tank with a black layer above water; pipe 1 in the top layer, pipe 2 at the border, pipe 3 near the bottom.') },
            prompt: q('Ở giàn khoan, dầu mỏ lẫn nước biển được để yên trong bể cho tách lớp. Cùng thể tích, dầu mỏ nhẹ hơn. Muốn lấy dầu ít lẫn nước nhất thì mở ống nào?',
              'On an oil platform, crude oil mixed with sea water rests in a tank until it forms layers. For the same volume, the oil is lighter. Which pipe gives oil with the least water?'),
            options: [
              { text: q('Ống số 1', 'Pipe 1'), correct: true, feedback: q('Đúng rồi. Dầu nằm ở lớp trên.', 'Right. The oil is the top layer.') },
              { text: q('Ống số 2', 'Pipe 2'), feedback: q('Ống này ở ranh giới nên lấy cả hai chất.', 'This pipe is at the border, so it takes both.') },
              { text: q('Ống số 3', 'Pipe 3'), feedback: q('Lớp ở gần đáy là chất nặng hơn hay nhẹ hơn?', 'Is the layer near the bottom the heavier or the lighter one?') },
              { text: q('Ống nào cũng được', 'Any pipe will do'), feedback: q('Ba ống nằm ở ba độ cao. Trong bể, mỗi độ cao có gì?', 'The pipes are at three heights. What is in the tank at each height?') }
            ],
            explain: q('Bể này làm việc theo nguyên tắc chiết: để tách lớp, rồi lấy riêng từng lớp.', 'The tank works like a tap funnel: let layers form, then take each layer out by itself.')
          },
          {
            id: 'c6sp-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm con lọc một xô nước rất nhiều bùn. Vừa rót vào phễu, giấy lọc đã bị bùn bịt kín. Nên làm gì trước khi lọc?',
              'Your group filters a bucket of very muddy water. As soon as you pour it in, mud blocks the paper. What should you do before filtering?'),
            options: [
              { text: q('Để yên, rồi rót lấy nước ở trên', 'Let it rest, then pour off the top'), correct: true, feedback: q('Đúng rồi. Phần lớn bùn ở lại trong xô nên giấy lâu tắc hơn.', 'Right. Most mud stays in the bucket, so the paper blocks less.') },
              { text: q('Khuấy mạnh cho bùn tan vào nước', 'Stir hard so the mud dissolves'), feedback: q('Bùn là hạt rắn không tan, khuấy lên thì nước càng đục.', 'Mud does not dissolve; stirring only makes the water cloudier.') },
              { text: q('Đun cho nước trong xô nóng lên', 'Heat the water in the bucket'), feedback: q('Nước nóng lên thì bùn vẫn còn nguyên trong xô.', 'Hot water still has all its mud.') },
              { text: q('Thay giấy lọc có lỗ nhỏ hơn', 'Use paper with even smaller holes'), feedback: q('Lỗ nhỏ hơn thì càng nhanh hay càng chậm bị bịt?', 'Would smaller holes be blocked sooner or later?') }
            ],
            explain: q('Lắng và gạn trước, lọc sau thì đỡ tắc giấy. Nước này trong hơn nhưng vẫn chưa uống được.', 'Settle and decant first, then filter: the paper blocks less. This water is clearer but still not for drinking.')
          },
          {
            id: 'c6sp-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Trên phố nhiều bụi, một người đeo khẩu trang loại lọc bụi mịn nhưng để hở hai bên má. Khi người đó hít vào, điều gì dễ xảy ra?',
              'On a dusty street, someone wears a fine-dust mask but leaves gaps at both cheeks. What is likely when they breathe in?'),
            options: [
              { text: q('Không khí lẫn bụi lọt vào qua chỗ hở', 'Dusty air gets in through the gaps'), correct: true, feedback: q('Đúng rồi. Không khí đi vòng qua lớp lọc.', 'Right. The air goes around the filter.') },
              { text: q('Lớp lọc vẫn giữ được mọi hạt bụi', 'The filter still catches all the dust'), feedback: q('Lớp lọc chỉ giữ được bụi khi không khí đi xuyên qua nó.', 'A filter only catches dust when air passes through it.') },
              { text: q('Bụi bay hết ra ngoài qua chỗ hở', 'All the dust flies out through the gaps'), feedback: q('Khi hít vào, không khí đi theo chiều nào?', 'Which way does air move when you breathe in?') },
              { text: q('Lớp lọc hút sạch bụi quanh mặt', 'The filter sucks up dust around the face'), feedback: q('Lớp lọc giống giấy lọc: nó không tự hút được gì.', 'The filter is like filter paper: it sucks up nothing by itself.') }
            ],
            explain: q('Khẩu trang hoạt động như giấy lọc. Cần đúng loại, vừa cỡ và ôm kín mũi miệng.', 'A mask works like filter paper. It should be the right kind, the right size, and close around nose and mouth.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng các cách tách chất để xử lí chuyện ở nhà.', 'Use what you know about separating to handle things at home.'),
        figure: { svg: picFilter(), alt: q('Phễu lót giấy lọc giữ hạt rắn, nước chảy xuống cốc.', 'A funnel with filter paper keeps grains, water runs into the glass.') },
        mission: q('Cùng người lớn xem phin cà phê hoặc cái rây ở nhà. Bộ phận nào làm việc giống giấy lọc, và nó giữ lại thứ gì?',
          'With an adult, look at a coffee dripper or a strainer at home. Which part works like filter paper, and what does it catch?'),
        questions: [
          {
            id: 'c6sp-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picPurifier(), alt: q('Máy lọc nước có ba lõi đã quá hạn thay, nước chảy ra trông vẫn trong.', 'A water purifier with three filters past their date; the water coming out still looks clear.') },
            prompt: q('Máy lọc nước ở nhà đã quá hạn thay lõi nửa năm, nước chảy ra vẫn trong. Con nên làm gì?',
              'The filters of your home water purifier should have been changed half a year ago. The water still looks clear. What should you do?'),
            options: [
              { text: q('Báo người lớn, tạm dùng nước đun sôi', 'Tell an adult and use boiled water for now'), correct: true, feedback: q('Đúng rồi. Lõi cần được thay, còn nước uống thì đun sôi trước.', 'Right. The filters need changing, and drinking water should be boiled.') },
              { text: q('Uống bình thường vì nước vẫn trong', 'Drink it as usual because it is clear'), feedback: q('Có những thứ mắt không thấy được, như vi khuẩn.', 'Some things, like bacteria, cannot be seen.') },
              { text: q('Cho nước chảy qua máy thêm một lần', 'Run the water through the machine again'), feedback: q('Lõi vẫn là lõi cũ, lọc thêm lần nữa có khác không?', 'The filters are still the old ones. Would a second time change anything?') },
              { text: q('Cho thêm đá lạnh rồi mới uống nước', 'Add ice to the water before drinking'), feedback: q('Làm lạnh không lấy được chất bẩn ra khỏi nước.', 'Cooling does not take dirt out of water.') }
            ],
            explain: q('Lõi dùng quá lâu giữ đầy chất bẩn nên lọc kém đi. Nước trong chưa chắc là nước sạch.', 'A filter used for too long is full of dirt and works badly. Clear water is not always clean water.')
          },
          {
            id: 'c6sp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bể cá bị đục vì cặn thức ăn. Bông lọc trong máy đã bám đầy cặn nên nước chảy qua rất yếu. Nên nhờ người lớn cùng làm gì?',
              'A fish tank is cloudy with bits of food. The filter wool is full of dirt, so water hardly gets through. What should you do with an adult?'),
            options: [
              { text: q('Rửa nhẹ bông lọc bằng nước lấy từ bể', 'Rinse the wool gently in water from the tank'), correct: true, feedback: q('Đúng rồi. Bông sạch cặn thì nước lại chảy qua được.', 'Right. Once the dirt is out, water can pass through again.') },
              { text: q('Tắt máy lọc để cặn trong bể tự tan đi', 'Turn the filter off so the dirt dissolves'), feedback: q('Cặn thức ăn là hạt rắn, để yên thì nó có tan không?', 'Bits of food are solid. Do they dissolve if left alone?') },
              { text: q('Thay hết nước và cọ sạch cả bể một lần', 'Change all the water and scrub everything'), feedback: q('Cá khó quen khi mọi thứ đổi cùng lúc; mỗi lần chỉ nên thay một phần nước.', 'It is hard on the fish if all changes at once; change only part of the water.') },
              { text: q('Cho cá ăn nhiều hơn để cá dọn bớt cặn', 'Feed the fish more so they clean it up'), feedback: q('Thêm thức ăn thì trong bể thêm hay bớt cặn?', 'Does more food mean more or less dirt?') }
            ],
            explain: q('Bông lọc giữ hạt cặn như giấy lọc nên đầy thì phải làm sạch. Rửa bằng nước bể để giữ lại vi khuẩn có ích cho cá.', 'The wool catches dirt like filter paper, so it must be cleaned when full. Tank water keeps the helpful bacteria alive.')
          },
          {
            id: 'c6sp-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Muối ăn bị đổ lẫn vào cát. Con viết 4 bước để lấy lại muối. Bước nào phải để thầy cô làm?',
              'Table salt was spilled into sand. Write 4 steps to get the salt back. Which step must the teacher do?'),
            points: [
              q('Bước 1 và 2: cho vào nước rồi khuấy; muối tan, cát không tan', 'Steps 1 and 2: add water and stir; salt dissolves, sand does not'),
              q('Bước 3: lọc; cát ở lại trên giấy, nước muối chảy xuống', 'Step 3: filter; sand stays on the paper, salt water runs through'),
              q('Bước 4: cô cạn nước muối để lấy muối; thầy cô đun', 'Step 4: evaporate the salt water to get the salt; the teacher heats it')
            ],
            model: q('Bước 1: cho hỗn hợp vào nước. Bước 2: khuấy cho muối tan hết, cát thì không tan. Bước 3: rót qua phễu có giấy lọc, cát ở lại trên giấy. Bước 4: thầy cô đun cô cạn nước muối, nước bay hơi còn muối ở lại. Muối này chỉ để thí nghiệm, không ăn.',
              'Step 1: put the mixture into water. Step 2: stir until the salt has dissolved; the sand does not. Step 3: pour it through filter paper; the sand stays on the paper. Step 4: the teacher heats the salt water until the water has evaporated and the salt is left. This salt is for the experiment only, not for eating.'),
            explain: q('Mỗi bước dùng một chỗ khác nhau giữa muối và cát, hoặc giữa muối và nước.', 'Each step uses one difference between salt and sand, or between salt and water.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-sp-rule', front: q('Muốn tách các chất trong hỗn hợp, ta dựa vào điều gì?', 'What do we use to separate the substances in a mixture?'), back: q('Dựa vào một tính chất khác nhau giữa chúng: hạt to hay nhỏ, chìm hay nổi, tan hay không, dễ hay khó bay hơi.', 'A property that differs: big or small grains, sinking or floating, dissolving or not, easy or hard to evaporate.'), figure: { svg: picSieve(), alt: q('Sàng giữ hạt to, cho hạt nhỏ rơi qua.', 'A sieve keeps big grains and lets small ones through.') } },
          { id: 'r-sp-filt', front: q('Lắng, gạn và lọc dùng cho loại hỗn hợp nào?', 'What kind of mixture are settling, decanting and filtering for?'), back: q('Chất lỏng có lẫn chất rắn không tan. Lọc còn tách được bụi khỏi không khí.', 'A liquid with an undissolved solid in it. Filtering can also take dust out of air.'), figure: { svg: picFilter(), alt: q('Phễu có giấy lọc.', 'A funnel with filter paper.') } },
          { id: 'r-sp-evap', front: q('Khi nào dùng cô cạn? Cho một ví dụ.', 'When do we evaporate? Give an example.'), back: q('Khi muốn lấy chất rắn đã tan và khó bay hơi, ví dụ lấy muối từ nước biển.', 'To get back a dissolved solid that hardly evaporates, such as salt from sea water.'), figure: { svg: picEvaporate(), alt: q('Đun cho nước bay hơi, chất rắn ở lại.', 'Heating makes the water leave; the solid stays.') } },
          { id: 'r-sp-extr', front: q('Chiết dùng dụng cụ gì và tách hỗn hợp nào?', 'Which tool taps off liquids, and which mixture does it separate?'), back: q('Dùng phễu chiết có khoá để tách hai chất lỏng không tan vào nhau, như dầu ăn và nước.', 'A funnel with a tap separates two liquids that do not mix, such as cooking oil and water.'), figure: { svg: picExtract(), alt: q('Phễu chiết có hai lớp chất lỏng.', 'A tap funnel with two layers of liquid.') } },
          { id: 'r-sp-salt', front: q('Kể 4 bước lấy lại muối ăn bị lẫn cát.', 'Name the 4 steps to get salt back from sand.'), back: q('Cho vào nước, khuấy cho muối tan, lọc bỏ cát, rồi thầy cô cô cạn nước muối.', 'Add water, stir until the salt dissolves, filter out the sand, then the teacher evaporates the salt water.'), figure: { svg: picSaltSand(), alt: q('Hoà tan, lọc, rồi cô cạn.', 'Dissolve, filter, then evaporate.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

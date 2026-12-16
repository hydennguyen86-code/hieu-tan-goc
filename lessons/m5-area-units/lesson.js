/* [Opus] m5-area-units - Ki-lô-mét vuông. Héc-ta (Toán 5). Original text and figures.
 * Builds on m3-perimeter-area (area = number of unit squares). Every figure is drawn to scale:
 *   <rect class="cell-dm2">  = one 1 dm² square inside a 1 m² square (10 × 10 = 100 per square metre),
 *   <rect class="cell-cm2">  = one 1 cm² square inside 1 dm²,
 *   <rect class="cell-10m">  = one square with 10 m sides (100 m²) inside 1 ha,
 *   <rect class="cell-ha">   = one 1 ha square (100 m sides) inside 1 km², or inside the 300 m × 200 m field (6 of them),
 *   <rect class="pitch">     = a 105 m × 68 m football pitch (7 140 m², about 0,7 ha) at the same scale as the 1 ha square beside it,
 *   <rect class="rung">      = one rung of the unit ladder; <g class="x100"> = one "× 100" step (5 between km² and cm²).
 * "on" in a class marks the highlighted (orange) squares. tests/m5-area-units.test.js counts them. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', ORANGE = '#ea580c', DORANGE = '#c2410c';
  var GREEN = '#15803d', LGREEN = '#bbf7d0', PURPLE = '#7c3aed', LPURPLE = '#ddd6fe', BLUE = '#1d4ed8', LBLUE = '#bfdbfe', HOT = '#fdba74';

  /* n × n squares of `cell` px at (x, y), class cls; hot(i) colours square i orange (class "on") */
  function grid(x, y, cell, n, cls, fill, stroke, hot) {
    var s = '', r, c, i;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) {
      i = r * n + c;
      var on = hot && hot(i, r, c);
      s += '<rect class="' + cls + (on ? ' on' : '') + '" x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell +
        '" fill="' + (on ? HOT : fill) + '" stroke="' + (on ? ORANGE : stroke) + '" stroke-width="' + (on ? 2.5 : 1.2) + '"/>';
    }
    return s + '<rect x="' + x + '" y="' + y + '" width="' + (n * cell) + '" height="' + (n * cell) + '" fill="none" stroke="' + stroke + '" stroke-width="3.5"/>';
  }
  /* a side label turned to run up the left edge of a shape, centred on (cx, cy) */
  function sideLabel(cx, cy, s, size, fill) {
    return '<g transform="rotate(-90 ' + cx + ' ' + cy + ')">' + T(cx, cy + Math.round(size * 0.35), s, s, { size: size, weight: 800, fill: fill || INK }) + '</g>';
  }
  /* a field seen from above, w × h px */
  function field(x, y, w, h, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + LGREEN + '" stroke="' + GREEN + '" stroke-width="4"/>';
  }
  /* a football pitch of 105 m × 68 m at k px per metre, white lines (halfway line, centre circle, two penalty areas) */
  function pitch(x, y, k) {
    var w = +(105 * k).toFixed(1), h = +(68 * k).toFixed(1), pw = +(16.5 * k).toFixed(1), ph = +(40.3 * k).toFixed(1), py = +(y + (h - ph) / 2).toFixed(1);
    var line = ' fill="none" stroke="#ffffff" stroke-width="2.5"';
    return '<rect class="pitch" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#16a34a" stroke="#14532d" stroke-width="3"/>' +
      '<path d="M' + (x + w / 2).toFixed(1) + ',' + y + ' v' + h + '"' + line + '/>' +
      '<circle cx="' + (x + w / 2).toFixed(1) + '" cy="' + (y + h / 2).toFixed(1) + '" r="' + (9.15 * k).toFixed(1) + '"' + line + '/>' +
      '<rect x="' + x + '" y="' + py + '" width="' + pw + '" height="' + ph + '"' + line + '/>' +
      '<rect x="' + (x + w - pw).toFixed(1) + '" y="' + py + '" width="' + pw + '" height="' + ph + '"' + line + '/>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l28,28 M' + (x + 28) + ',' + y + ' l-28,28" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>'; }
  function B(size, fill) { return { size: size, weight: 800, fill: fill || INK }; }
  var firstRow = function (i, r) { return r === 0; }, firstOne = function (i) { return i === 0; };

  /* ---------- hook: a square with 1 km sides ---------- */
  var picHook = card(field(80, 44, 130, 130) + T(145, 34, '1 km', '1 km', B(24)) + sideLabel(56, 109, '1 km', 24) +
    T(145, 206, '1 km = 1 000 m', '1 km = 1 000 m', B(22, MUTED)) +
    T(305, 95, '1 km²', '1 km²', B(40, GREEN)) + T(305, 160, '= ? m²', '= ? m²', B(36)));

  /* ---------- review: 1 m² = 100 dm², 1 dm² = 100 cm² (10 × 10 squares) ---------- */
  var picRow = card(grid(30, 46, 15, 10, 'cell-dm2', LPURPLE, PURPLE, firstRow) + T(105, 34, '1 m = 10 dm', '1 m = 10 dm', B(22)) +
    T(295, 92, '10 ô', '10 squares', B(36, PURPLE)) + T(295, 172, 'mỗi hàng', 'in each row', B(26)));
  var picM2 = card(grid(30, 46, 15, 10, 'cell-dm2', LPURPLE, PURPLE) + T(105, 34, '1 m = 10 dm', '1 m = 10 dm', B(22)) +
    T(295, 78, '10 × 10', '10 × 10', B(32, PURPLE)) + T(295, 126, '= 100', '= 100', B(32, PURPLE)) + T(295, 186, '1 m² = 100 dm²', '1 m² = 100 dm²', B(22)));
  var picDm2 = card(grid(30, 46, 15, 10, 'cell-cm2', LBLUE, BLUE) + T(105, 34, '1 dm = 10 cm', '1 dm = 10 cm', B(22)) +
    T(295, 78, '10 × 10', '10 × 10', B(32, BLUE)) + T(295, 126, '= 100', '= 100', B(32, BLUE)) + T(295, 186, '1 dm² = 100 cm²', '1 dm² = 100 cm²', B(22)));
  /* check: 3 m² = 300 dm² */
  var picThree = card(grid(30, 20, 10, 10, 'cell-dm2', LPURPLE, PURPLE) + grid(150, 20, 10, 10, 'cell-dm2', LPURPLE, PURPLE) + grid(270, 20, 10, 10, 'cell-dm2', LPURPLE, PURPLE) +
    T(80, 150, '1 m²', '1 m²', B(24)) + T(200, 150, '1 m²', '1 m²', B(24)) + T(320, 150, '1 m²', '1 m²', B(24)) +
    T(200, 200, '3 m² = ? dm²', '3 m² = ? dm²', B(28, PURPLE)));
  /* myth: length × 10, area × 100 (the 1 m stick and the 1 m² square share one scale: 12 px per dm) */
  var picLenArea = (function () {
    var s = '', i;
    for (i = 0; i < 10; i++) s += '<rect class="seg-dm" x="' + (40 + i * 12) + '" y="76" width="12" height="26" fill="' + (i % 2 ? '#fde68a' : '#fcd34d') + '" stroke="#a16207" stroke-width="1.5"/>';
    s += T(100, 60, '1 m', '1 m', B(24)) + T(100, 146, '1 m = 10 dm', '1 m = 10 dm', B(22)) + T(100, 202, '× 10', '× 10', B(32, MUTED));
    s += grid(240, 16, 12, 10, 'cell-dm2', LPURPLE, PURPLE) + T(300, 166, '1 m² = 100 dm²', '1 m² = 100 dm²', B(22)) + T(300, 210, '× 100', '× 100', B(32, PURPLE));
    return card(s);
  })();

  /* ---------- 1 ha: the square with 100 m sides ---------- */
  var picHa1 = card(field(52, 46, 140, 140, 'ha-square') + T(122, 34, '100 m', '100 m', B(24)) + sideLabel(30, 116, '100 m', 22) +
    T(300, 100, '1 ha', '1 ha', B(48, GREEN)) + T(300, 158, 'héc-ta', 'hectare', B(28)));
  var picHa2 = card(grid(52, 30, 14, 10, 'cell-10m', LGREEN, GREEN, firstOne) +
    '<path d="M52,178 v8 h14 v-8" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + T(52, 210, '10 m', '10 m', { size: 22, weight: 800, fill: DORANGE, anchor: 'start' }) +
    T(300, 72, '1 ô', '1 square', B(30, DORANGE)) + T(300, 148, '10 × 10', '10 × 10', B(30)) + T(300, 194, '= 100 m²', '= 100 m²', B(30, DORANGE)));
  var picHa3 = card(grid(52, 20, 14, 10, 'cell-10m', LGREEN, GREEN) + T(122, 192, '100 ô', '100 squares', B(24, GREEN)) +
    T(296, 72, '100 × 100', '100 × 100', B(32)) + T(296, 124, '= 10 000', '= 10 000', B(32, GREEN)) + T(296, 186, '1 ha = 10 000 m²', '1 ha = 10 000 m²', B(22)), 236);
  /* the 1 ha square and a 105 m × 68 m pitch at the same scale (1.3 px per metre) */
  var picPitch = card(field(24, 20, 130, 130, 'ha-square') + T(89, 182, '100 m × 100 m', '100 m × 100 m', B(22)) + T(89, 222, '1 ha', '1 ha', B(28, GREEN)) +
    pitch(214, 40, 1.3) + T(282, 162, '105 m × 68 m', '105 m × 68 m', B(22)) + T(282, 202, '≈ 0,7 ha', '≈ 0.7 ha', B(28, GREEN)), 244);

  /* ---------- 1 km²: 10 × 10 squares of 1 ha ---------- */
  var picKm = card(grid(30, 44, 16, 10, 'cell-ha', LGREEN, GREEN, firstOne) + T(110, 34, '1 km = 1 000 m', '1 km = 1 000 m', B(22)) +
    T(300, 92, '100 ô', '100 squares', B(36, GREEN)) + T(300, 172, '1 ô = 1 ha', '1 square = 1 ha', B(26, DORANGE)));
  var picKmM2 = card(grid(24, 62, 11, 10, 'cell-ha', LGREEN, GREEN) + T(79, 48, '1 km²', '1 km²', B(26, GREEN)) +
    T(270, 62, '1 km² = 100 ha', '1 km² = 100 ha', B(26, GREEN)) + T(270, 120, '= 100 × 10 000 m²', '= 100 × 10 000 m²', B(22)) +
    T(270, 182, '= 1 000 000 m²', '= 1 000 000 m²', B(28, DORANGE)));

  /* ---------- the ladder: km² -> ha -> (square with 10 m sides) -> m² -> dm² -> cm², every step × 100 ---------- */
  var picLadder = (function () {
    var rungs = ['km²', 'ha', '…', 'm²', 'dm²', 'cm²'], s = '', i;
    function yc(k) { return 36 + k * 60; }
    for (i = 0; i < rungs.length; i++) {
      s += '<rect class="rung" x="140" y="' + (yc(i) - 22) + '" width="120" height="44" rx="10" fill="#ffffff" stroke="' + (rungs[i] === '…' ? MUTED : INK) + '" stroke-width="2.5"' +
        (rungs[i] === '…' ? ' stroke-dasharray="6 5"' : '') + '/>' + T(200, yc(i) + 9, rungs[i], rungs[i], B(26, rungs[i] === '…' ? MUTED : INK));
      if (i < rungs.length - 1) {
        var mid = (yc(i) + yc(i + 1)) / 2;
        s += arrow(120, yc(i) + 6, 120, yc(i + 1) - 6, ORANGE, 4) + '<g class="x100">' + T(108, mid + 8, '× 100', '× 100', { size: 24, weight: 800, fill: DORANGE, anchor: 'end' }) + '</g>';
        s += arrow(280, yc(i + 1) - 6, 280, yc(i) + 6, BLUE, 4) + T(292, mid + 2, ': 100', '÷ 100', { size: 24, weight: 800, fill: BLUE, anchor: 'start' });
      }
    }
    return card(s, 372);
  })();

  /* ---------- summary map: four stacked cards under "× 100" (frame 400, labels ≥ 22) ---------- */
  var figMap = (function () {
    function box(x, y, h, stroke) { return '<rect x="' + x + '" y="' + y + '" width="376" height="' + h + '" rx="18" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>'; }
    var s = '<svg viewBox="0 0 400 892" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="892" fill="#f8fafc"/>';
    s += '<circle cx="200" cy="46" r="38" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="4"/>' + T(200, 54, '× 100', '× 100', B(26, DORANGE));
    s += box(12, 98, 166, PURPLE) + T(81, 128, '1 m', '1 m', B(22)) + grid(26, 138, 11, 10, 'cell-dm2', LPURPLE, PURPLE) +
      T(264, 174, '1 m² = 100 dm²', '1 m² = 100 dm²', B(24, PURPLE)) + T(264, 228, '1 dm² = 100 cm²', '1 dm² = 100 cm²', B(22, BLUE));
    s += box(12, 278, 206, GREEN) + T(94, 308, '100 m', '100 m', B(22)) + field(42, 318, 104, 104, 'ha-square') + pitch(214, 330, 1.05) +
      T(94, 446, '1 ha', '1 ha', B(24, GREEN)) + T(268, 434, '≈ 0,7 ha', '≈ 0.7 ha', B(22, GREEN)) + T(200, 474, '1 ha = 10 000 m²', '1 ha = 10 000 m²', B(24, GREEN));
    s += box(12, 498, 166, GREEN) + T(81, 528, '1 km', '1 km', B(22)) + grid(26, 538, 11, 10, 'cell-ha', LGREEN, GREEN, firstOne) +
      T(264, 574, '1 km² = 100 ha', '1 km² = 100 ha', B(24, GREEN)) + T(264, 628, '= 1 000 000 m²', '= 1 000 000 m²', B(22, DORANGE));
    /* city blocks and a rice field */
    var city = [[46, 718, 26, 68], [76, 690, 30, 96], [110, 728, 24, 58]].map(function (b) {
      var w = '', r, c;
      for (r = b[1] + 10; r < b[1] + b[3] - 12; r += 16) for (c = b[0] + 6; c < b[0] + b[2] - 6; c += 10) w += '<rect x="' + c + '" y="' + r + '" width="5" height="7" fill="#fde68a"/>';
      return '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' + w;
    }).join('');
    var rice = field(224, 716, 116, 70);
    for (var k = 0; k < 5; k++) rice += '<path d="M' + (236 + k * 23) + ',724 v54" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="6 5"/>';
    s += box(12, 678, 200, ORANGE) + city + rice + T(94, 814, 'thành phố', 'city', B(22)) + T(282, 814, 'ruộng', 'fields', B(22)) +
      T(94, 864, 'km²', 'km²', B(28, DORANGE)) + T(282, 864, 'ha', 'ha', B(28, GREEN));
    return s + '</svg>';
  })();

  /* ---------- practice and apply ---------- */
  var picGarden = card('<rect x="130" y="40" width="140" height="140" fill="' + LGREEN + '" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="14 6"/>' +
    T(200, 30, '20 m', '20 m', B(24)) + sideLabel(106, 110, '20 m', 24));
  /* the 300 m × 200 m field at 0.8 px per metre, with its 6 squares of 1 ha (100 m sides) dashed */
  var figField = (function () {
    var s = '', r, c;
    for (r = 0; r < 2; r++) for (c = 0; c < 3; c++) s += '<rect class="cell-ha" x="' + (80 + c * 80) + '" y="' + (36 + r * 80) + '" width="80" height="80" fill="' + LGREEN + '" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="7 5"/>';
    s += '<rect x="80" y="36" width="240" height="160" fill="none" stroke="' + DORANGE + '" stroke-width="5"/>';
    return card(s + T(200, 28, '300 m', '300 m', B(22)) + sideLabel(58, 116, '200 m', 22) +
      T(200, 228, 'mỗi ô cạnh 100 m', 'each square: 100 m sides', B(22, GREEN)), 258);
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0, https://im.kendallhunt.com/; words and pictures our own) ---------- */
  /* apply after a-district: two garden plots drawn the SAME size on purpose (not to scale), so the picture does not answer */
  var picTwoGardens = card(
    '<rect x="24" y="46" width="148" height="116" rx="10" fill="' + LGREEN + '" stroke="' + GREEN + '" stroke-width="4"/>' +
    '<rect x="228" y="46" width="148" height="116" rx="10" fill="#ccfbf1" stroke="#0f766e" stroke-width="4"/>' +
    T(98, 84, 'Vườn Mai', "Mai's garden", B(22)) + T(98, 144, '2 ha', '2 ha', B(26, GREEN)) +
    T(302, 84, 'Vườn Nam', "Nam's garden", B(22)) + T(302, 144, '15 000 m²', '15 000 m²', B(24, '#0f766e')) +
    T(200, 118, '?', '?', B(40, ORANGE)));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm5-area-units',
    version: 4,
    minutes: 25,
    summary: q('1 km = 1 000 m, vậy 1 km² có phải là 1 000 m² không? Con sẽ phóng to một hình vuông để tự đếm.', '1 km = 1 000 m, so is 1 km² equal to 1 000 m²? Zoom into a square and count for yourself.'),

    terms: [
      { vi: 'diện tích', en: 'area', note: q('số ô vuông đơn vị phủ kín một hình', 'how many unit squares cover a shape') },
      { vi: 'ki-lô-mét vuông (km²)', en: 'square kilometre (km²)', note: q('diện tích hình vuông cạnh 1 km', 'the area of a square with 1 km sides') },
      { vi: 'héc-ta (ha)', en: 'hectare (ha)', note: q('diện tích hình vuông cạnh 100 m; 1 ha = 10 000 m²', 'the area of a square with 100 m sides; 1 ha = 10 000 m²') },
      { vi: 'mét vuông (m²)', en: 'square metre (m²)' },
      { vi: 'đề-xi-mét vuông (dm²)', en: 'square decimetre (dm²)' },
      { vi: 'xăng-ti-mét vuông (cm²)', en: 'square centimetre (cm²)' },
      { vi: 'chu vi', en: 'perimeter', note: q('độ dài đường bao quanh hình, đo bằng m, km', 'the length around a shape, measured in m or km') },
      { vi: 'đổi đơn vị', en: 'convert units' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Tính và đổi diện tích cánh đồng theo héc-ta, km²', en: 'Finding and converting field areas in ha and km²' },
        url: 'https://www.youtube.com/watch?v=O0niYW1RmPs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Làm quen đơn vị héc-ta và mối đổi 1 ha = 10 000 m²', en: 'Meet the hectare and why 1 ha equals 10 000 m²' },
        url: 'https://www.youtube.com/watch?v=-NZ9WDTQgpI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết đơn vị ki-lô-mét vuông và đổi ra héc-ta', en: 'Understanding square kilometers and hectares' },
        url: 'https://www.youtube.com/watch?v=BkmfgGzGmec' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Héc-ta là gì? (tiếng Anh)', 'What is a hectare? (English)'),
        url: search('what is a hectare for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đổi đơn vị đo diện tích (tiếng Anh)', 'Converting units of area (English)'),
        url: search('converting square units area for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trên bản đồ, một khu rừng hình vuông có cạnh 1 km. Bạn Nam nói: “1 km = 1 000 m, nên khu rừng rộng 1 000 m².”', 'On a map, a square forest has 1 km sides. Nam says: “1 km = 1 000 m, so the forest is 1 000 m².”'),
        figure: { svg: picHook, alt: q('Một hình vuông màu xanh, mỗi cạnh dài 1 km. Bên cạnh ghi 1 km² bằng bao nhiêu m².', 'A green square with 1 km sides. Next to it: 1 km² equals how many m²?') },
        prompt: q('1 km² bằng bao nhiêu m²?', 'How many m² are there in 1 km²?'),
        options: [
          { text: q('1 000 m²', '1 000 m²') },
          { text: q('10 000 m²', '10 000 m²') },
          { text: q('1 000 000 m²', '1 000 000 m²') }
        ],
        answer: 2,
        reveal: q('1 km² = 1 000 000 m². Hình vuông cạnh 1 km có 1 000 hàng, mỗi hàng 1 000 ô 1 m², nên có 1 000 × 1 000 ô.\nBạn Nam nhầm vì 1 000 là số dùng để đổi độ dài. Với diện tích, con phải nhân cả chiều ngang lẫn chiều dọc.', '1 km² = 1 000 000 m². A square with 1 km sides has 1 000 rows of 1 000 squares of 1 m², so 1 000 × 1 000 squares.\nNam is wrong because 1 000 is the number for changing lengths. For area, you multiply across and down.')
      },

      explore: {
        intro: q('Con có hai cách xem: **phóng to, thu nhỏ** một hình vuông và **máy đổi đơn vị**. Con cứ bấm các nút to nhé.', 'Two views: **zoom in and out** of a square, and a **unit converter**. Press the big buttons.'),
        widget: 'm5-area-units/area-zoom',
        tasks: [
          { id: 'zoom-ha', auto: true, text: q('Ở hình vuông 1 km², con bấm phóng to ô màu cam. Ô đó có cạnh bao nhiêu mét?', 'In the 1 km² square, zoom into the orange square. How long is its side?') },
          { id: 'zoom-m2', auto: true, text: q('Phóng to tiếp đến 1 m². Phủ kín 1 km² cần bao nhiêu ô 1 m²?', 'Keep zooming to 1 m². How many squares of 1 m² cover 1 km²?') },
          { id: 'convert-km', auto: true, text: q('Sang máy đổi đơn vị, đổi 3 km² ra ha.', 'In the converter, change 3 km² into hectares.') },
          { id: 'convert-ha', auto: true, text: q('Đổi 1 ha ra m². Con phải đi xuống mấy bậc?', 'Change 1 ha into m². How many steps down?') },
          { id: 'convert-half', auto: true, text: q('Đổi 0,5 ha ra m² xem được bao nhiêu.', 'Change 0.5 ha into m². What do you get?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Con đã đo diện tích bằng ô 1 cm². Đo ruộng, rừng thì cần ô vuông to hơn nhiều.', 'You measured area with 1 cm² squares. Fields and forests need much bigger squares.') },
          { type: 'chain', title: q('Ôn lại: 1 m² = 100 dm²', 'Review: 1 m² = 100 dm²'), items: [
            { svg: picRow, alt: q('Hình vuông cạnh 1 m chia 10 hàng. Hàng đầu có 10 ô 1 dm² tô màu cam.', 'A square with 1 m sides in 10 rows. The top row has 10 orange squares of 1 dm².'),
              text: q('Cạnh 1 m dài 10 dm. Mỗi hàng có 10 ô 1 dm².', 'A 1 m side is 10 dm long. Each row holds 10 squares of 1 dm².') },
            { svg: picM2, alt: q('Hình vuông 1 m² có 10 hàng, mỗi hàng 10 ô: 10 × 10 = 100 ô 1 dm².', 'A 1 m² square with 10 rows of 10: 10 × 10 = 100 squares of 1 dm².'),
              text: q('10 hàng, mỗi hàng 10 ô, nên 1 m² = 100 dm².', '10 rows of 10 squares: 1 m² = 100 dm².') },
            { svg: picDm2, alt: q('Hình vuông 1 dm² có 10 × 10 = 100 ô 1 cm².', 'A 1 dm² square holds 10 × 10 = 100 squares of 1 cm².'),
              text: q('Cũng như vậy, 1 dm² = 100 cm².', 'In the same way, 1 dm² = 100 cm².') }
          ] },
          { type: 'check', question: { id: 'c-three-m2', type: 'mcq',
            prompt: q('Đổi 3 m² ra đề-xi-mét vuông thì được bao nhiêu?', 'Change 3 m² into square decimetres. What do you get?'),
            figure: { svg: picThree, alt: q('Ba hình vuông 1 m², mỗi hình có 100 ô 1 dm².', 'Three 1 m² squares, each made of 100 squares of 1 dm².') },
            options: [
              { text: q('300 dm²', '300 dm²'), correct: true, feedback: q('Chuẩn rồi. Mỗi mét vuông có 100 ô 1 dm², ba mét vuông có 3 × 100 = 300 ô.', 'Yes. Each square metre holds 100 squares of 1 dm², so three hold 3 × 100 = 300.') },
              { text: q('30 dm²', '30 dm²'), feedback: q('Con đang nhân 10 như khi đổi độ dài. Đếm trong hình xem, mỗi hình 1 m² có 100 ô chứ không phải 10 ô.', 'You multiplied by 10, as for lengths. Count in the picture: each 1 m² has 100 small squares, not 10.') },
              { text: q('3 000 dm²', '3 000 dm²'), feedback: q('Nhân 1 000 là nhiều quá rồi. Từ m² sang dm² chỉ đi một bậc, tức là nhân 100.', 'Multiplying by 1 000 is too much. From m² to dm² is one step: × 100.') }
            ],
            explain: q('Hai đơn vị đo diện tích liền nhau hơn kém nhau 100 lần.', 'Two neighbouring units of area differ by 100 times.') } },
          { type: 'callout', kind: 'myth', text: q('**“1 m = 10 dm nên 1 m² = 10 dm².”** Sai rồi. Cạnh gấp 10 lần thì diện tích gấp 10 × 10 = 100 lần.', '**“1 m = 10 dm, so 1 m² = 10 dm².”** Wrong. When the side is 10 times longer, the area is 10 × 10 = 100 times bigger.') },
          { type: 'figure', svg: picLenArea,
            alt: q('Bên trái: thước 1 m chia 10 đoạn 1 dm, nhân 10. Bên phải: hình vuông 1 m² chia 100 ô 1 dm², nhân 100.', 'Left: a 1 m stick in 10 pieces of 1 dm, × 10. Right: a 1 m² square in 100 squares of 1 dm², × 100.'),
            caption: q('Độ dài thì nhân 10, còn diện tích thì nhân 100.', 'Length: × 10. Area: × 100.') },
          { type: 'chain', title: q('Héc-ta là gì?', 'What is a hectare?'), items: [
            { svg: picHa1, alt: q('Một cánh đồng hình vuông cạnh 100 m, diện tích 1 héc-ta.', 'A square field with 100 m sides: 1 hectare.'),
              text: q('Hình vuông cạnh 100 m có diện tích 1 **héc-ta**, viết 1 ha.', 'A square with 100 m sides has an area of 1 **hectare**, written 1 ha.') },
            { svg: picHa2, alt: q('Hình vuông 1 ha chia 10 × 10 ô. Một ô cạnh 10 m tô cam, có diện tích 100 m².', 'The 1 ha square split into 10 × 10. One square with 10 m sides is orange: 100 m².'),
              text: q('Chia thành 100 ô vuông cạnh 10 m. Mỗi ô 100 m².', 'Split it into 100 squares with 10 m sides. Each is 100 m².') },
            { svg: picHa3, alt: q('100 ô, mỗi ô 100 m², nên 100 × 100 = 10 000 m².', '100 squares of 100 m²: 100 × 100 = 10 000 m².'),
              text: q('100 ô, mỗi ô 100 m², nên 1 ha = 10 000 m².', '100 squares of 100 m²: 1 ha = 10 000 m².') },
            { svg: picPitch, alt: q('Hình vuông 1 ha bên cạnh sân bóng đá 105 m × 68 m vẽ cùng tỉ lệ. Sân bóng khoảng 0,7 ha.', 'The 1 ha square next to a 105 m × 68 m football pitch at the same scale. The pitch is about 0.7 ha.'),
              text: q('Sân bóng đá cỡ 105 m × 68 m chỉ khoảng 0,7 ha.', 'A 105 m × 68 m football pitch is only about 0.7 ha.') }
          ] },
          { type: 'chain', title: q('Ki-lô-mét vuông là gì?', 'What is a square kilometre?'), items: [
            { svg: picKm, alt: q('Hình vuông cạnh 1 km chia 10 × 10 = 100 ô, mỗi ô cạnh 100 m là 1 ha. Một ô tô cam.', 'A square with 1 km sides in 10 × 10 = 100 squares; each has 100 m sides, so is 1 ha. One is orange.'),
              text: q('Cạnh 1 km gồm 10 đoạn 100 m, nên có 100 ô 1 ha.', 'A 1 km side is 10 pieces of 100 m, so there are 100 squares of 1 ha.') },
            { svg: picKmM2, alt: q('1 km² = 100 ha = 100 × 10 000 m² = 1 000 000 m².', '1 km² = 100 ha = 100 × 10 000 m² = 1 000 000 m².'),
              text: q('Vậy 1 km² = 1 000 000 m².', 'So 1 km² = 1 000 000 m².') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“1 km = 1 000 m nên 1 km² = 1 000 m².”** Sai. 1 km² có 1 000 hàng, mỗi hàng 1 000 ô 1 m².', '**“1 km = 1 000 m, so 1 km² = 1 000 m².”** Wrong. 1 km² has 1 000 rows, each with 1 000 squares of 1 m².') },
          { type: 'callout', kind: 'myth', text: q('**“1 ha = 100 m².”** Nhầm rồi. 100 m là cạnh của hình vuông. Diện tích là 100 × 100 = 10 000 m².', '**“1 ha = 100 m².”** No. 100 m is the side of the square. The area is 100 × 100 = 10 000 m².') },
          { type: 'figure', svg: picLadder,
            alt: q('Bậc thang đơn vị: km², ha, một bậc chấm chấm, m², dm², cm². Đi xuống mỗi bậc nhân 100, đi lên mỗi bậc chia 100.', 'The unit ladder: km², ha, a dotted step, m², dm², cm². Each step down is × 100, each step up is ÷ 100.'),
            caption: q('Mỗi bậc gấp 100 lần. Bậc “…” là ô vuông cạnh 10 m (100 m²), nên từ ha xuống m² đi 2 bậc, nhân 10 000.', 'Each step is 100 times. The “…” step is a square with 10 m sides (100 m²), so ha to m² is 2 steps: × 10 000.') },
          { type: 'check', question: { id: 'c-forest', type: 'mcq',
            prompt: q('Một khu rừng rộng 3 km². Khu rừng rộng bao nhiêu héc-ta?', 'A forest covers 3 km². How many hectares is that?'),
            options: [
              { text: q('300 ha', '300 ha'), correct: true, feedback: q('Đúng vậy. 1 km² = 100 ha, nên 3 km² = 3 × 100 = 300 ha.', 'Yes. 1 km² = 100 ha, so 3 km² = 3 × 100 = 300 ha.') },
              { text: q('30 ha', '30 ha'), feedback: q('Con nhân 10 như đổi độ dài rồi. Từ km² xuống ha là một bậc diện tích, nhân 100.', 'You multiplied by 10, as for lengths. km² to ha is one area step: × 100.') },
              { text: q('3 000 ha', '3 000 ha'), feedback: q('1 000 là số để đổi km ra m. Còn 1 km² chỉ có 100 ô 1 ha thôi.', '1 000 changes km into m. 1 km² holds only 100 squares of 1 ha.') }
            ],
            explain: q('1 km² = 100 ha, nên số km² nhân 100 ra số héc-ta.', '1 km² = 100 ha: multiply the km² by 100 to get hectares.') } },
          { type: 'callout', kind: 'real', text: q('Diện tích thành phố, tỉnh thường đo bằng km². Ruộng, rừng, công viên thường đo bằng ha. Phòng học thì đo bằng m².', 'Cities and provinces are measured in km². Fields, forests and parks are measured in ha. A classroom is measured in m².') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn ô quanh chữ × 100. Ô 1: hình vuông 1 m² có 100 ô 1 dm², và 1 dm² = 100 cm². Ô 2: hình vuông cạnh 100 m là 1 ha = 10 000 m², bên cạnh sân bóng khoảng 0,7 ha. Ô 3: hình vuông cạnh 1 km có 100 ô 1 ha, bằng 1 000 000 m². Ô 4: thành phố đo bằng km², ruộng đo bằng ha.', 'A map of four boxes around “× 100”. Box 1: a 1 m² square of 100 squares of 1 dm², and 1 dm² = 100 cm². Box 2: a square with 100 m sides is 1 ha = 10 000 m², next to a pitch of about 0.7 ha. Box 3: a square with 1 km sides holds 100 squares of 1 ha, 1 000 000 m². Box 4: cities in km², fields in ha.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picM2, alt: q('Hình vuông 1 m² có 10 × 10 = 100 ô 1 dm².', 'A 1 m² square of 10 × 10 = 100 squares of 1 dm².'), text: q('Cạnh gấp 10, diện tích gấp 100.', 'Side × 10, area × 100.') },
          { svg: picHa3, alt: q('Hình vuông cạnh 100 m có diện tích 1 ha = 10 000 m².', 'A square with 100 m sides: 1 ha = 10 000 m².'), text: q('1 ha = 10 000 m²', '1 ha = 10 000 m²') },
          { svg: picKm, alt: q('Hình vuông cạnh 1 km có 100 ô 1 ha.', 'A square with 1 km sides holds 100 squares of 1 ha.'), text: q('1 km² = 100 ha', '1 km² = 100 ha') },
          { svg: picLadder, alt: q('Bậc thang km², ha, …, m², dm², cm², mỗi bậc nhân 100.', 'The ladder km², ha, …, m², dm², cm², × 100 each step.'), text: q('Mỗi bậc đơn vị hơn kém 100 lần.', 'Each step on the ladder is 100 times.') },
          { svg: picPitch, alt: q('Sân bóng đá 105 m × 68 m bên cạnh 1 ha.', 'A 105 m × 68 m pitch next to 1 ha.'), text: q('Sân bóng đá khoảng 0,7 ha.', 'A football pitch is about 0.7 ha.') }
        ],
        links: [
          { lesson: 'm3-perimeter-area', note: q('Ở lớp 3, con tính diện tích bằng cách đếm ô vuông 1 cm². km² và ha cũng là ô vuông, chỉ to hơn rất nhiều.', 'In grade 3 you found area by counting 1 cm² squares. km² and ha are squares too, just much bigger.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình viết: 3 m² = 30 dm². Bình sai ở đâu?', 'Binh writes: 3 m² = 30 dm². What is wrong?'),
            options: [
              { text: q('Phải nhân 100, được 300 dm²', 'Multiply by 100: 300 dm²'), correct: true, feedback: q('Con tìm đúng lỗi rồi. 1 m² = 100 dm², nên 3 m² = 300 dm².', 'Right. 1 m² = 100 dm², so 3 m² = 300 dm².') },
              { text: q('Phải nhân 1 000, được 3 000 dm²', 'Multiply by 1 000: 3 000 dm²'), feedback: q('Từ m² sang dm² chỉ một bậc thôi. Một bậc là nhân 100, không phải 1 000.', 'm² to dm² is only one step, and one step is × 100, not × 1 000.') },
              { text: q('Bình đúng, vì 1 m = 10 dm', 'Binh is right: 1 m = 10 dm'), feedback: q('1 m = 10 dm là độ dài. Hình vuông 1 m² có 10 hàng, mỗi hàng 10 ô, tức là 100 ô.', '1 m = 10 dm is a length. A 1 m² square has 10 rows of 10: 100 squares.') }
            ],
            explain: q('Đổi diện tích thì mỗi bậc nhân 100, vì cả chiều ngang lẫn chiều dọc đều gấp 10.', 'For area, each step is × 100, because both across and down are × 10.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Một ô vuông cạnh 10 m. Nếu cạnh dài gấp 10 lần thành 100 m thì diện tích gấp mấy lần?', 'A square has 10 m sides. If the side becomes 10 times longer (100 m), how many times bigger is the area?'),
            options: [
              { text: q('Gấp 100 lần', '100 times'), correct: true, feedback: q('Đúng rồi. Hình mới có 10 hàng, mỗi hàng 10 ô cũ, tức là 100 ô cũ. 100 m² thành 10 000 m², chính là 1 ha.', 'Yes. The new square has 10 rows of 10 old squares: 100 of them. 100 m² becomes 10 000 m², which is 1 ha.') },
              { text: q('Gấp 10 lần', '10 times'), feedback: q('Cạnh gấp 10 nhưng diện tích còn phải tính cả chiều dọc nữa. Có 10 hàng, mỗi hàng 10 ô cũ.', 'The side is × 10, but area counts down as well: 10 rows of 10 old squares.') },
              { text: q('Gấp 1 000 lần', '1 000 times'), feedback: q('1 000 lần là nhiều quá. Con đếm thử xem, 10 hàng × 10 ô = 100 ô cũ.', '1 000 is too many. Count: 10 rows × 10 squares = 100 old squares.') }
            ],
            explain: q('Cạnh gấp 10 lần thì diện tích gấp 10 × 10 = 100 lần.', 'Side × 10 means area × 10 × 10 = × 100.') },

          { id: 'p-which-unit', type: 'classify', kind: 'real-world',
            prompt: q('Con chọn đơn vị phù hợp nhất để đo diện tích mỗi nơi sau.', 'Pick the best unit to measure the area of each.'),
            buckets: [ { id: 'km2', label: q('km²', 'km²') }, { id: 'ha', label: q('ha', 'ha') }, { id: 'm2', label: q('m²', 'm²') } ],
            items: [
              { text: q('Một tỉnh', 'A province'), bucket: 'km2', feedback: q('Một tỉnh rất rộng, phải tính bằng km².', 'A province is huge: use km².') },
              { text: q('Một thành phố', 'A city'), bucket: 'km2', feedback: q('Thành phố rộng nhiều ki-lô-mét mỗi chiều, nên dùng km².', 'A city is many kilometres across: use km².') },
              { text: q('Một cánh đồng lúa', 'A rice field'), bucket: 'ha', feedback: q('Ruộng lúa thường tính bằng héc-ta.', 'Rice fields are usually measured in hectares.') },
              { text: q('Một khu rừng nhỏ', 'A small forest'), bucket: 'ha', feedback: q('Khu rừng nhỏ rộng vài héc-ta, đo bằng ha là vừa.', 'A small forest is a few hectares: use ha.') },
              { text: q('Một phòng học', 'A classroom'), bucket: 'm2', feedback: q('Phòng học chỉ rộng vài chục m², nhỏ hơn 1 ha rất nhiều.', 'A classroom is a few dozen m², far smaller than 1 ha.') },
              { text: q('Sân nhà con', 'Your yard at home'), bucket: 'm2', feedback: q('Sân nhà đo bằng m² là vừa.', 'A yard at home fits m².') }
            ],
            explain: q('Chỗ càng rộng thì chọn đơn vị càng lớn: m², rồi ha, rồi km².', 'The bigger the place, the bigger the unit: m², then ha, then km².') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con hãy xếp các diện tích từ bé đến lớn.', 'Put these areas in order, smallest first.'),
            items: [
              { text: q('1 cm²', '1 cm²') },
              { text: q('1 dm²', '1 dm²') },
              { text: q('1 m²', '1 m²') },
              { text: q('1 ha', '1 ha') },
              { text: q('1 km²', '1 km²') }
            ],
            wrongFeedback: q('Con nhìn lại bậc thang đơn vị nhé. Đi từ cm² lên km², mỗi bậc gấp 100 lần.', 'Look at the unit ladder again. From cm² up to km², each step is 100 times bigger.'),
            explain: q('cm² < dm² < m² < ha < km². Giữa ha và m² có 2 bậc, nên 1 ha = 10 000 m².', 'cm² < dm² < m² < ha < km². There are 2 steps between ha and m², so 1 ha = 10 000 m².') },

          { id: 'p-half-ha', type: 'numeric', kind: 'compute',
            prompt: q('0,5 ha bằng bao nhiêu m²?', 'How many m² is 0.5 ha?'),
            answer: 5000, tolerance: 0, unit: q('m²', 'm²'),
            commonErrors: [
              { value: 50, feedback: q('Con đang nghĩ 1 ha = 100 m². Thật ra 1 ha = 10 000 m², nên nửa héc-ta là 5 000 m².', 'You used 1 ha = 100 m². In fact 1 ha = 10 000 m², so half a hectare is 5 000 m².') },
              { value: 500, feedback: q('Con mới nhân 1 000. Từ ha xuống m² là 2 bậc, nhân 10 000.', 'You multiplied by 1 000. ha to m² is 2 steps: × 10 000.') },
              { value: 50000, feedback: q('Con nhân nhiều quá. 0,5 × 10 000 = 5 000.', 'That is too much. 0.5 × 10 000 = 5 000.') }
            ],
            wrongFeedback: q('1 ha = 10 000 m². Nửa héc-ta là một nửa của 10 000 m².', '1 ha = 10 000 m². Half a hectare is half of 10 000 m².'),
            explain: q('0,5 ha = 0,5 × 10 000 m² = 5 000 m².', '0.5 ha = 0.5 × 10 000 m² = 5 000 m².') },

          { id: 'p-km-ha', type: 'numeric', kind: 'compute',
            prompt: q('2 km² bằng bao nhiêu héc-ta?', 'How many hectares is 2 km²?'),
            answer: 200, tolerance: 0, unit: q('ha', 'ha'),
            commonErrors: [
              { value: 20, feedback: q('Con nhân 10 như đổi độ dài rồi. 1 km² = 100 ha.', 'You multiplied by 10, as for lengths. 1 km² = 100 ha.') },
              { value: 2000, feedback: q('1 000 là số đổi km ra m. Với diện tích, 1 km² = 100 ha.', '1 000 changes km into m. For area, 1 km² = 100 ha.') },
              { value: 2000000, feedback: q('Đó là số m² rồi. Đề hỏi héc-ta, mà 1 km² chỉ có 100 ha.', 'That is the number of m². The question asks for hectares: 1 km² is 100 ha.') }
            ],
            wrongFeedback: q('Nhớ lại hình vuông 1 km² chia thành 100 ô, mỗi ô là 1 ha.', 'Think of the 1 km² square split into 100 squares of 1 ha.'),
            explain: q('2 km² = 2 × 100 ha = 200 ha.', '2 km² = 2 × 100 ha = 200 ha.') },

          { id: 'p-garden', type: 'mcq', kind: 'explain',
            prompt: q('Mảnh vườn hình vuông cạnh 20 m. Hà nói: “Diện tích vườn là 80 m.” Con thấy sao?', 'A square garden has 20 m sides. Ha says: “The garden’s area is 80 m.” What do you think?'),
            figure: { svg: picGarden, alt: q('Mảnh vườn hình vuông, mỗi cạnh 20 m, có hàng rào màu cam bao quanh.', 'A square garden with 20 m sides and an orange fence around it.') },
            options: [
              { text: q('80 m là chu vi, diện tích là 400 m²', '80 m is the perimeter; the area is 400 m²'), correct: true, feedback: q('Đúng. 20 × 4 = 80 m là hàng rào bao quanh. Diện tích là 20 × 20 = 400 m².', 'Yes. 20 × 4 = 80 m is the fence around it. The area is 20 × 20 = 400 m².') },
              { text: q('Hà đúng, vì 20 × 4 = 80', 'Ha is right: 20 × 4 = 80'), feedback: q('20 × 4 là cộng bốn cạnh, tức là chu vi. Diện tích phải đếm ô vuông bên trong, đơn vị là m².', '20 × 4 adds the four sides: the perimeter. Area counts the squares inside, in m².') },
              { text: q('Diện tích là 40 m², vì 20 × 2', 'The area is 40 m², because 20 × 2'), feedback: q('20 × 2 chỉ là hai cạnh nối nhau. Muốn tính diện tích hình vuông phải lấy cạnh nhân cạnh, tức 20 × 20.', '20 × 2 is two sides end to end. A square’s area is side × side: 20 × 20.') }
            ],
            explain: q('Chu vi đo bằng m (độ dài). Diện tích đo bằng m², ha, km².', 'Perimeter is in m (a length). Area is in m², ha, km².') }
        ]
      },

      apply: {
        intro: q('Bác Tư có một cánh đồng hình chữ nhật dài 300 m, rộng 200 m. Con giúp bác tính nhé.', 'Uncle Tu has a rectangular field, 300 m long and 200 m wide. Help him with the numbers.'),
        figure: { svg: figField,
          alt: q('Cánh đồng 300 m × 200 m vẽ thu nhỏ, chia bằng nét đứt thành 3 × 2 = 6 ô vuông cạnh 100 m.', 'The 300 m × 200 m field drawn to scale, split by dashed lines into 3 × 2 = 6 squares with 100 m sides.'),
          caption: q('Mỗi ô vuông nét đứt có cạnh 100 m.', 'Each dashed square has 100 m sides.') },
        questions: [
          { id: 'a-field', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối diện tích hình chữ nhật lớp 3 với đổi mét vuông sang héc-ta lớp 5\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Diện tích HCN</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Rectangle area</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">300 m × 200 m = 60 000 m²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Tính theo mét vuông trước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Find area in square metres first</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Lớp 5: Đổi sang héc-ta</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Gr 5: Convert to hectares</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">1 ha = 10 000 m²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">60 000 : 10 000 = 6 ha</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">60 000 ÷ 10 000 = 6 ha</text></g></svg>", alt: {"vi":"Tính diện tích cánh đồng bằng m² trước (300 × 200 = 60 000 m²), rồi chia cho 10 000 để đổi ra héc-ta.","en":"Compute the field area in m² (300 × 200 = 60 000 m²), then divide by 10 000 to convert to hectares."} },
            prompt: q('Cánh đồng 300 m × 200 m rộng bao nhiêu héc-ta?', 'How many hectares is the 300 m × 200 m field?'),
            options: [
              { text: q('6 ha', '6 ha'), correct: true, feedback: q('Đúng rồi. 300 × 200 = 60 000 m², mà 1 ha = 10 000 m², nên được 6 ha. Đếm trong hình cũng thấy 6 ô.', 'Yes. 300 × 200 = 60 000 m², and 1 ha = 10 000 m², so 6 ha. The picture shows 6 squares too.') },
              { text: q('60 ha', '60 ha'), feedback: q('Con đã chia 60 000 cho 1 000. Nhưng 1 ha = 10 000 m², nên phải chia cho 10 000.', 'You divided 60 000 by 1 000. But 1 ha = 10 000 m², so divide by 10 000.') },
              { text: q('600 ha', '600 ha'), feedback: q('Con đang nghĩ 1 ha = 100 m². 100 m chỉ là cạnh, còn 1 ha = 10 000 m².', 'You used 1 ha = 100 m². 100 m is only the side; 1 ha = 10 000 m².') }
            ],
            explain: q('Tính ra m² trước, rồi chia cho 10 000 để ra héc-ta.', 'Find the m² first, then divide by 10 000 to get hectares.') },

          { id: 'a-fence', type: 'mcq', kind: 'real-world',
            prompt: q('Bác Tư muốn rào quanh cánh đồng. Bác cần hàng rào dài bao nhiêu?', 'Uncle Tu wants a fence around the field. How long must the fence be?'),
            options: [
              { text: q('1 000 m', '1 000 m'), correct: true, feedback: q('Chính xác. Hàng rào chính là chu vi, bằng (300 + 200) × 2 = 1 000 m.', 'Exactly. The fence is the perimeter: (300 + 200) × 2 = 1 000 m.') },
              { text: q('60 000 m', '60 000 m'), feedback: q('60 000 là số m² bên trong, tức là diện tích. Hàng rào chỉ chạy quanh mép.', '60 000 is the m² inside: the area. A fence only runs round the edge.') },
              { text: q('6 ha', '6 ha'), feedback: q('Héc-ta đo diện tích, không đo được độ dài hàng rào.', 'Hectares measure area. They cannot measure the length of a fence.') }
            ],
            explain: q('Rào quanh là chu vi (m). Phủ kín bên trong là diện tích (m², ha).', 'Fencing round is perimeter (m). Covering the inside is area (m², ha).') },

          { id: 'a-pitch', type: 'mcq', kind: 'real-world',
            prompt: q('Một sân bóng đá dài 105 m, rộng 68 m. So với 1 ha thì sân thế nào?', 'A football pitch is 105 m long and 68 m wide. How does it compare with 1 ha?'),
            options: [
              { text: q('Nhỏ hơn 1 ha', 'Smaller than 1 ha'), correct: true, feedback: q('Đúng. 105 × 68 = 7 140 m², chưa tới 10 000 m², tức là khoảng 0,7 ha.', 'Yes. 105 × 68 = 7 140 m², less than 10 000 m²: about 0.7 ha.') },
              { text: q('Lớn hơn 1 ha', 'Bigger than 1 ha'), feedback: q('Sân dài hơn 100 m một chút, nhưng chỉ rộng 68 m. Con nhân cả hai cạnh sẽ ra 7 140 m².', 'It is a bit longer than 100 m but only 68 m wide. Multiply both sides: 7 140 m².') },
              { text: q('Bằng đúng 1 ha', 'Exactly 1 ha'), feedback: q('1 ha = 10 000 m², còn sân bóng chỉ có 105 × 68 = 7 140 m².', '1 ha = 10 000 m², but the pitch is 105 × 68 = 7 140 m².') }
            ],
            explain: q('Muốn so sánh diện tích, con nhân hai cạnh rồi so bằng m².', 'To compare areas, multiply the two sides and compare in m².') },

          { id: 'a-district', type: 'mcq', kind: 'real-world',
            prompt: q('Một huyện rộng 300 km². Huyện đó rộng bao nhiêu héc-ta?', 'A district covers 300 km². How many hectares is that?'),
            options: [
              { text: q('30 000 ha', '30 000 ha'), correct: true, feedback: q('Đúng rồi. 300 × 100 = 30 000 ha.', 'Right. 300 × 100 = 30 000 ha.') },
              { text: q('3 000 ha', '3 000 ha'), feedback: q('Con nhân 10 rồi. Mỗi km² có 100 ha.', 'You multiplied by 10. Each km² is 100 ha.') },
              { text: q('300 000 ha', '300 000 ha'), feedback: q('Con nhân 1 000 như đổi km ra m. Mỗi km² chỉ có 100 ha.', 'You multiplied by 1 000, as for km to m. Each km² is just 100 ha.') }
            ],
            explain: q('Từ km² xuống ha là một bậc, nhân 100.', 'km² to ha is one step: × 100.') },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 5 (unit not checked), CC BY 4.0; words and pictures our own) */
          { id: 'm5-au-apply-compare', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn nhà Mai rộng 2 ha, vườn nhà Nam rộng 15 000 m². Vườn nào rộng hơn?', "Mai's garden is 2 ha and Nam's garden is 15 000 m². Which garden has the larger area?"),
            figure: { svg: picTwoGardens, alt: q('Hai mảnh vườn vẽ cùng cỡ khung: vườn nhà Mai ghi 2 ha và vườn nhà Nam ghi 15 000 m², ở giữa có dấu hỏi so sánh.', "Two equal-sized garden boxes labelled Mai's garden (2 ha) and Nam's garden (15 000 m²) with a comparison question mark between them.") },
            options: [
              { text: q('Vườn nhà Mai', "Mai's garden"), correct: true, feedback: q('Đúng! Đổi 2 ha = 20 000 m², lớn hơn 15 000 m², nên vườn nhà Mai rộng hơn.', "Right! Converting gives 2 ha = 20 000 m², which is greater than 15 000 m², so Mai's garden is larger.") },
              { text: q('Vườn nhà Nam, vì 15 000 lớn hơn 2', "Nam's garden, because 15 000 is greater than 2"), feedback: q('Không so trực tiếp 2 với 15 000 vì khác đơn vị. Phải đổi 2 ha = 20 000 m² trước.', 'You cannot compare 2 and 15 000 directly with different units. Convert 2 ha = 20 000 m² first.') },
              { text: q('Không so được vì khác đơn vị', 'Cannot compare because the units differ'), feedback: q('Ta đổi được về cùng đơn vị m²: 2 ha = 20 000 m², từ đó so ngay với 15 000 m².', 'We can convert to the same unit m²: 2 ha = 20 000 m², then compare directly with 15 000 m².') }
            ],
            explain: q('Đổi 2 ha = 20 000 m². Vì 20 000 m² > 15 000 m² nên vườn nhà Mai rộng hơn.', "Convert 2 ha = 20 000 m². Since 20 000 m² > 15 000 m², Mai's garden is larger.") }
        ],
        mission: q('Con cùng bố mẹ đo chiều dài, chiều rộng phòng của con bằng thước dây hoặc bằng bước chân, rồi tính diện tích ra m². Sau đó con đoán xem cần bao nhiêu phòng như thế để phủ kín 1 ha (10 000 m²).', 'With a parent, measure the length and width of your room with a tape measure or with your steps, and work out its area in m². Then guess how many rooms like it would cover 1 ha (10 000 m²).')
      },

      review: {
        cards: [
          { id: 'au-m2-dm2', front: q('Vì sao 1 m² = 100 dm² chứ không phải 10 dm²?', 'Why is 1 m² = 100 dm² and not 10 dm²?'),
            back: q('Hình vuông 1 m có 10 hàng, mỗi hàng 10 ô 1 dm². 10 × 10 = 100 ô.', 'A 1 m square has 10 rows of 10 squares of 1 dm². 10 × 10 = 100.'),
            figure: { svg: picM2, alt: q('Hình vuông 1 m² có 10 × 10 = 100 ô 1 dm².', 'A 1 m² square of 10 × 10 = 100 squares of 1 dm².') } },
          { id: 'au-ha', front: q('1 héc-ta là gì? Bằng bao nhiêu m²?', 'What is 1 hectare? How many m²?'),
            back: q('Đó là diện tích hình vuông cạnh 100 m, bằng 100 × 100 = 10 000 m².', 'The area of a square with 100 m sides: 100 × 100 = 10 000 m².') },
          { id: 'au-km2', front: q('Vì sao 1 km² = 100 ha?', 'Why is 1 km² = 100 ha?'),
            back: q('Cạnh 1 km gồm 10 đoạn 100 m, nên hình vuông chia được 10 × 10 = 100 ô 1 ha.', 'A 1 km side is 10 pieces of 100 m, so the square holds 10 × 10 = 100 squares of 1 ha.'),
            figure: { svg: picKm, alt: q('Hình vuông cạnh 1 km có 100 ô 1 ha.', 'A square with 1 km sides holds 100 squares of 1 ha.') } },
          { id: 'au-myth-1000', front: q('Bạn nói 1 km² = 1 000 m². Bạn sai ở đâu?', 'A friend says 1 km² = 1 000 m². What is the mistake?'),
            back: q('1 000 là số đổi độ dài. Với diện tích, con phải nhân cả hai chiều, nên 1 000 × 1 000 = 1 000 000 m².', '1 000 is for lengths. Area multiplies both ways: 1 000 × 1 000 = 1 000 000 m².') },
          { id: 'au-ladder', front: q('Đổi từ đơn vị lớn sang đơn vị bé thì làm thế nào? Cho ví dụ.', 'How do you change a big unit into a small one? Give an example.'),
            back: q('Mỗi bậc đi xuống nhân 100. Ví dụ 4 m² = 400 dm².', 'Multiply by 100 for each step down. For example 4 m² = 400 dm².') },
          { id: 'au-which', front: q('Cho một ví dụ đo bằng km² và một ví dụ đo bằng ha.', 'Give one thing measured in km² and one measured in ha.'),
            back: q('Thành phố, tỉnh đo bằng km². Ruộng, rừng, công viên đo bằng ha.', 'Cities and provinces: km². Fields, forests, parks: ha.') },
          { id: 'au-perimeter', front: q('Chu vi và diện tích khác nhau thế nào về đơn vị?', 'How do the units of perimeter and area differ?'),
            back: q('Chu vi là độ dài, đo bằng m, km. Diện tích đo bằng m², ha, km².', 'Perimeter is a length, in m or km. Area is in m², ha, km².') },
          { id: 'au-grade3', front: q('Ở lớp 3 con đo diện tích thế nào? Lên lớp 5 có gì giống?', 'How did you measure area in grade 3? What stays the same in grade 5?'),
            back: q('Lớp 3 con đếm ô vuông 1 cm². km² và ha cũng là ô vuông, chỉ to hơn rất nhiều.', 'In grade 3 you counted 1 cm² squares. km² and ha are squares too, just much bigger.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

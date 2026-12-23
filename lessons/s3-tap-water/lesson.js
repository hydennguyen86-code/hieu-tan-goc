/* s3-tap-water - Đánh răng tốn bao nhiêu lít nước? (Liên môn TNXH 3 Sử dụng hợp lí x Toán 3 Lít, mi-li-lít).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Unified assumed tap flow rate: 6 L/min; cup volume: 250 ml (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, esc = KL.svg.esc;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  /* F: number or unit that reads the same in both languages. B: Vietnamese line + English line (hidden by the language switch). */
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + esc(text) + '</text>';
  }
  function B(x, y, vi, en, size, color, anchor) {
    var vs = size || 22;
    var es = Math.max(18, Math.round(vs * 0.82));
    var gap = Math.ceil(vs * 1.15);
    var a = ' x="' + r1(x) + '" text-anchor="' + (anchor || 'middle') + '" font-weight="800" fill="' + (color || INK) + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + r1(y) + '" font-size="' + vs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + r1(y + gap) + '" font-size="' + es + '">' + esc(en) + '</text></g>';
  }
  function box(x, y, w, h, color, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + color + '" stroke-width="2.2"/>';
  }
  function path(d, fill, stroke, w) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.4) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
  }
  function at(x, y, s, inner) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + s + ')">' + inner + '</g>'; }

  /* Drawings. Each one is drawn around (0, 0) and placed with at(x, y, scale, ...). */
  var WATER = '#38bdf8', STEEL = '#94a3b8';
  function drop(x, y, s) { return at(x, y, s || 1, path('M0,-9 C-7,2 -7,9 0,9 C7,9 7,2 0,-9 Z', '#0284c7')); }
  /* tap: spout opening at (0, 0). flow = length of the water stream, 0 when the tap is closed (handle turned across) */
  function tap(x, y, s, flow) {
    return at(x, y, s, (flow ? path('M-5,0 h10 v' + flow + ' h-10 Z', WATER) : '') +
      path('M-62,-34 H-6 Q9,-34 9,-18 V0 H-9 V-14 Q-9,-17 -13,-17 H-62 Z', STEEL, '#334155') + path('M-36,-34 V-44', '', '#334155', 6) +
      (flow ? path('M-36,-60 V-44', '', '#334155', 8) : path('M-52,-46 H-20', '', '#334155', 8)) + path('M-68,-40 V-11', '', '#334155', 6));
  }
  function cup(x, y, s) {   // full cup, about 44 x 50
    return at(x, y, s, path('M-19,-14 H19 L16,24 H-16 Z', WATER) + path('M-22,-25 L-17,25 H17 L22,-25', '', '#334155', 3) + path('M21,-14 Q36,-12 32,2 Q28,12 18,12', '', '#334155', 3));
  }
  function bottle(x, y, s) {   // full bottle, about 40 x 92
    return at(x, y, s, path('M-18,44 V-14 Q-18,-24 -9,-30 H9 Q18,-24 18,-14 V44 Z', WATER) + path('M-20,46 V-14 Q-20,-26 -8,-32 V-40 H8 V-32 Q20,-26 20,-14 V46 Z', '', '#334155', 3) + path('M-10,-48 h20 v8 h-20 Z', '#1d4ed8'));
  }
  function jug(x, y, s) {   // measuring jug filled to its top tick
    return at(x, y, s, path('M-24,-22 H24 V44 H-24 Z', WATER) + path('M-32,-40 L-26,-34 V46 H26 V-36', '', '#334155', 3) + path('M26,-22 Q46,-20 44,6 Q42,26 26,28', '', '#334155', 4) + path('M8,-22 H24 M14,-5 H24 M8,11 H24 M14,28 H24', '', INK, 2.4));
  }
  function bucket(x, y, s, level, open) {   // level: 0..1 of the inside height; open: no handle, so drops can fall in
    var t = 34 - 62 * level, k = 29 + (34 - t) * 0.157;
    return at(x, y, s, path('M' + r1(-k) + ',' + r1(t) + ' H' + r1(k) + ' L29,34 H-29 Z', WATER) + path('M-42,-34 L-31,36 H31 L42,-34 Z', '', '#334155', 3.2) + (open ? '' : path('M-42,-34 Q0,-70 42,-34', '', '#334155', 2.6)));
  }
  function brush(x, y, s) { return at(x, y, s, path('M-40,0 H16', '', '#7c3aed', 7) + path('M16,0 H40', '', '#a78bfa', 7) + path('M20,-5 v-11 M26,-5 v-11 M32,-5 v-11 M38,-5 v-11', '', '#38bdf8', 4)); }
  function person(x, y, s, color) {
    return at(x, y, s, '<circle cx="0" cy="-30" r="11" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2"/>' + path('M-11,-32 Q-10,-44 0,-44 Q10,-44 11,-32 Q0,-38 -11,-32 Z', INK) +
      path('M-13,-14 Q0,-22 13,-14 L10,14 H-10 Z', color, INK, 2) + path('M-13,-12 L-19,8 M13,-12 L19,8', '', INK, 3.2) + path('M-5,14 V40 M5,14 V40', '', INK, 4.6));
  }
  function family(x, y, s) { return [[-48, 0, 1.05, '#93c5fd'], [-14, 0, 1, '#fcd34d'], [18, 9, 0.78, '#c4b5fd'], [44, 14, 0.64, '#86efac']].map(function (p) { return person(x + p[0] * s, y + p[1] * s, p[2] * s, p[3]); }).join(''); }
  function plant(x, y, s) { return at(x, y, s, path('M0,8 V-22 M0,-6 Q-16,-8 -16,-20 Q-2,-20 0,-6 M0,-12 Q16,-14 16,-28 Q2,-26 0,-12', '#4ade80', '#15803d', 2.6) + path('M-16,8 H16 L11,32 H-11 Z', '#d97706', '#78350f')); }
  function can(x, y, s) {   // watering can with water falling from the rose
    return at(x, y, s, path('M20,16 L52,-14', '', '#2563eb', 7) + path('M-24,-16 H22 V30 H-24 Z', '#60a5fa', '#1e3a8a') + path('M-24,-10 Q-46,-6 -44,10 Q-42,24 -24,22 M-18,-16 Q0,-36 16,-16', '', '#1e3a8a', 4) + path('M46,-24 L62,-10', '', '#1e3a8a', 5) + path('M58,-6 v10 M66,-10 v10 M64,8 v9', '', WATER, 3.4));
  }
  function hose(x, y, s) {   // coiled hose with a spray
    return at(x, y, s, '<circle cx="-24" cy="12" r="19" fill="none" stroke="#15803d" stroke-width="6"/><circle cx="-24" cy="12" r="10" fill="none" stroke="#15803d" stroke-width="5"/>' +
      path('M-6,18 Q12,26 14,2 Q14,-14 26,-16', '', '#15803d', 6) + path('M24,-23 L42,-21 V-9 L24,-11 Z', '#475569') + path('M48,-20 L70,-30 M48,-16 H74 M48,-11 L70,-2 M48,-8 L64,10', '', WATER, 4));
  }
  function filter(x, y, s) {   // filter tank: gravel, sand, clean drop below
    return at(x, y, s, path('M-28,-40 H28 V22 H-28 Z', '#e0f2fe') + path('M-28,-14 H28 V4 H-28 Z', '#fcd34d') + path('M-28,4 H28 V22 H-28 Z', '#94a3b8') +
      path('M-28,-44 V22 H-5 V32 M5,32 V22 H28 V-44', '', '#334155', 3) + '<circle cx="-16" cy="12" r="4" fill="#475569"/><circle cx="0" cy="15" r="4" fill="#475569"/><circle cx="15" cy="11" r="4" fill="#475569"/>') + drop(x, y - 27 * s, s) + drop(x, y + 46 * s, s);
  }

  /* Hook: a tap left running for 2 min, and one cup with the tap closed. The litres stay open. */
  var figHook = card(
    box(10, 10, 185, 286, BLUE) + box(205, 10, 185, 286, BLUE) +
    tap(110, 84, 0.95, 74) + path('M56,150 H166 Q160,172 140,172 H82 Q62,172 56,150 Z', '#e2e8f0', '#334155') + path('M104,172 v10 h14 v-10', '', '#334155', 3) +
    B(102, 208, '2 phút', '2 min') + B(102, 262, '6 l/phút', '6 L/min') +
    tap(312, 84, 0.95, 0) + cup(296, 144, 1.15) + B(298, 208, '1 cốc', '1 cup') + F(298, 262, '250 ml'), 306);

  /* Why figure 1: litres and millilitres side by side */
  var picConvert = card([1, 2, 3].map(function (n) {
    var y = 10 + (n - 1) * 92, s = box(10, y, 380, 84, BLUE);
    for (var i = 0; i < n; i++) s += bottle(42 + i * 38, y + 44, 0.7);
    return s + B(262, y + 38, n + ' lít = ' + n + ' 000 ml', n + ' L = ' + n + ' 000 ml');
  }).join(''), 288);

  /* Why figure 2: 1 person, 2 brushes a day (assumed 6 L/min for 2 min): 24 L in 12-litre buckets, or 2 cups */
  var picCompare = card(
    box(10, 10, 380, 62, BLUE, FILL.blue) + B(200, 36, '1 người, 1 ngày (giả sử)', '1 person, 1 day (assumed)', 22, BLUE) +
    box(10, 80, 185, 178, BLUE) + box(205, 80, 185, 178, BLUE) + tap(66, 126, 0.66, 22) + bucket(66, 170, 0.8, 0.9, true) + bucket(142, 170, 0.8, 0.9) + cup(262, 168, 1) + cup(322, 168, 1) +
    B(102, 224, '24 lít', '24 L') + F(298, 224, '500 ml'), 268);

  /* Connect figure: a yard tap drips into a bucket; the ml stay a question mark */
  var picConnect = card(
    box(10, 10, 380, 206, BLUE) + tap(128, 72, 1, 0) + drop(128, 88, 1) + drop(128, 108, 1) + bucket(128, 162, 1.1, 0.8, true) +
    B(282, 100, '6 lít', '6 L', 26) + F(282, 172, '= ? ml', INK, 26), 226);

  /* Apply figure: Hoa's garden table (assumed), same colours in both rows */
  var figApply = card(
    box(10, 10, 380, 62, BLUE, FILL.blue) + B(200, 36, 'Tưới vườn nhà Hoa (giả sử)', 'Hoa’s garden (assumed)', 22, BLUE) +
    box(10, 80, 380, 126, BLUE) + hose(64, 142, 1.05) + plant(168, 150, 1.1) + B(292, 112, 'Vòi phun', 'Hose') + B(292, 170, '55 lít/buổi', '55 L each time') +
    box(10, 214, 380, 126, BLUE) + can(60, 276, 1.05) + plant(168, 284, 1.1) + B(292, 246, 'Bình tưới', 'Watering can') + B(292, 304, '8 lít/buổi', '8 L each time'), 350);

  /* Summary map: four pictures, one short label each */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="520" rx="16" fill="#f8fafc"/>';
    function band(y, color, pic, vi, en) { return box(12, y, 376, 98, color) + pic + B(264, y + 44, vi, en, 22, color); }
    s += box(12, 10, 376, 66, BLUE, FILL.blue) + B(200, 38, 'TIẾT KIỆM NƯỚC', 'SAVE WATER', 22, BLUE);
    s += band(86, BLUE, bottle(48, 138, 0.85) + path('M74,130 h14 M74,140 h14', '', INK, 3.6) + jug(122, 135, 0.85), '1 lít = 1 000 ml', '1 L = 1 000 ml');
    s += band(194, GREEN, tap(84, 242, 0.85, 0) + brush(84, 268, 0.9), 'Khoá vòi khi chải', 'Tap off to brush');
    s += band(302, ORANGE, family(86, 351, 0.9), 'Nhân số người', 'Times the people');
    s += band(410, PURPLE, filter(80, 455, 0.78), 'Nước sạch có hạn', 'Water is limited');
    return s + '</svg>';
  })();

  /* Key point cards: the picture carries the idea, the sentence stands under the card */
  var kpUnit = card(bottle(110, 84, 1.3) + path('M160,76 h28 M160,92 h28', '', INK, 5) + jug(246, 80, 1.3), 160);
  var kpTap = card(tap(160, 82, 1.25, 0) + brush(270, 92, 1.4), 160);
  var kpSave = card([[50, 1.15, 90, '#93c5fd'], [146, 1.1, 92, '#fcd34d'], [240, 0.86, 101, '#c4b5fd'], [322, 0.72, 107, '#86efac']].map(function (p) { return person(p[0], p[2], p[1], p[3]) + cup(p[0] + 42, 112, 0.7); }).join(''), 160);
  var kpValue = card(filter(200, 72, 1.25), 160);

  KL.registerLesson({
    id: 's3-tap-water',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Mở vòi suốt 2 phút đánh răng tốn bao nhiêu lít nước, và dùng cốc 250 ml giúp cả nhà tiết kiệm mấy chục lít mỗi ngày?',
      en: 'How many litres does an open tap waste during 2-minute brushing, and how much can a 250 ml cup save a family each day?'
    },

    terms: [
      { vi: 'lít (l)', en: 'litre (L)', note: { vi: 'đơn vị đo dung tích nước quen thuộc, 1 lít = 1 000 mi-li-lít', en: 'common liquid volume unit where 1 litre equals 1 000 millilitres' } },
      { vi: 'mi-li-lít (ml)', en: 'millilitre (ml)', note: { vi: 'đơn vị đo lượng nước nhỏ như một cốc nước 250 ml', en: 'small liquid unit used for amounts like a 250 ml rinse cup' } },
      { vi: 'tiết kiệm nước', en: 'water saving', note: { vi: 'khoá vòi khi không dùng để tránh lãng phí nguồn nước sạch', en: 'turning off the tap when unused to avoid wasting clean water' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: '10 mẹo tiết kiệm nước khi đánh răng và sinh hoạt', en: '10 practical tips to save water at home' },
        url: 'https://www.youtube.com/watch?v=K4HdGkw8Wds' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Vòi rỉ nước và cách tiết kiệm nước sinh hoạt', en: 'How much water leaks and how families save water' },
        url: 'https://www.youtube.com/watch?v=EWSOX2Att4Q' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Bé học tiết kiệm nước khi đánh răng, rửa tay', en: 'Kids learn to save water when brushing teeth' },
        url: 'https://www.youtube.com/watch?v=83N3As7uzr8' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tiết kiệm nước khi đánh răng cho thiếu nhi (tiếng Anh)', en: 'Save water turn off the tap while brushing teeth for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('turn off tap while brushing teeth save water kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đổi lít sang mi-li-lít lớp 3 (tiếng Anh)', en: 'Litres and millilitres grade 3 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('litres and millilitres grade 3 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Minh đánh răng 2 phút nhưng mở vòi chảy suốt (giả sử vòi chảy 6 lít/phút). Minh nghĩ: "Chỉ 2 phút thôi, chắc tốn cỡ 1 lít nước!" Còn Hà chỉ hứng 1 cốc 250 ml.',
          en: 'Minh leaves the tap running for 2 minutes while brushing (assumed 6 L/min). Minh thinks: "Only 2 minutes, maybe 1 litre!" Ha uses one 250 ml cup.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bên trái vòi chảy 2 phút, giả sử 6 lít mỗi phút; bên phải vòi đã khoá, có 1 cốc 250 ml.', en: 'Left: a tap runs for 2 min, assumed 6 L per minute. Right: the tap is closed, with one 250 ml cup.' }
        },
        prompt: { vi: 'Theo con, mở vòi 2 phút như Minh thật ra tốn khoảng bao nhiêu nước?', en: 'How much water did Minh actually use in 2 minutes?' },
        options: [
          { text: { vi: 'Đúng 1 lít vì 2 phút rất ngắn', en: 'Just 1 litre, as 2 min is short' } },
          { text: { vi: '8 lít vì lấy 6 cộng thêm 2', en: '8 litres, from adding 6 and 2' } },
          { text: { vi: '12 lít vì lấy 6 nhân với 2', en: '12 litres, multiplying 6 by 2' } }
        ],
        answer: 2,
        reveal: {
          vi: '**12 lít!** Mỗi phút chảy 6 lít nên 2 phút chảy 6 × 2 = **12 lít** = 12 000 ml, gấp 48 cốc nước 250 ml chảy thẳng xuống cống.',
          en: '**12 litres!** At 6 L/min, 2 minutes uses 6 × 2 = **12 L** = 12 000 ml — equal to 48 cups wasted down the drain.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn cách đánh răng, số người và số ngày (lưu lượng vòi giả sử 6 l/phút) để xem mực nước trong xô rồi giải hai nhiệm vụ.',
          en: 'Pick a brushing method, number of people, and days (assumed 6 L/min tap) to watch the bucket fill, then solve both tasks.'
        },
        widget: 's3-tap-water/water-bucket',
        tasks: [
          { id: 'try-way', auto: true, text: { vi: 'Thử cả hai cách: Dùng cốc 250 ml và Mở vòi 2 phút.', en: 'Try both ways: 250 ml cup and 2-min open tap.' } },
          { id: 'try-family', auto: true, text: { vi: 'Chọn quy mô cả nhà 4 người.', en: 'Select a family of 4 people.' } },
          { id: 'check-day', auto: true, text: { vi: 'Tính lượng nước (lít) cả nhà 4 người dùng cốc trong 1 ngày.', en: 'Find daily litres used by 4 people with cups.' } },
          { id: 'check-saved', auto: true, text: { vi: 'Tính số lít nước cả nhà 4 người tiết kiệm được mỗi ngày.', en: 'Find daily litres saved by 4 people using cups.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đổi lít sang ml giúp thấy rõ độ chênh giữa hai cách dùng nước.',
            en: 'Converting litres to ml shows the huge gap between two habits.'
          } },
          { type: 'chain', title: { vi: 'Đổi đơn vị và so sánh hai cách', en: 'Converting units and comparing methods' }, items: [
            { svg: picConvert, alt: { vi: 'Một chai, hai chai, ba chai 1 lít: 1 lít = 1 000 ml, 2 lít = 2 000 ml, 3 lít = 3 000 ml.', en: 'One, two and three 1-litre bottles: 1 L = 1 000 ml, 2 L = 2 000 ml, 3 L = 3 000 ml.' },
              text: { vi: 'Đổi **1 lít = 1 000 ml** để so sánh công bằng.', en: 'Convert **1 L = 1 000 ml** to compare fairly.' } },
            { svg: picCompare, alt: { vi: '1 người, 1 ngày đánh răng 2 lần (giả sử): mở vòi hết 24 lít, đầy hai xô; dùng cốc hết 500 ml, là hai cốc.', en: '1 person, 2 brushes a day (assumed): the open tap uses 24 L, two buckets; cups use 500 ml, two cups.' },
              text: { vi: 'Khoá vòi lúc chải răng giúp **tiết kiệm nước** mà răng vẫn sạch.', en: 'Turning off the tap while brushing **saves water** and keeps teeth clean.' } }
          ] },
          { type: 'check', question: { id: 's3tw-c1', type: 'mcq',
            prompt: { vi: 'Tưới cây bằng 3 ca nước mưa, mỗi ca 400 ml (giả sử). Tổng lượng nước tưới bằng bao nhiêu?', en: 'Watering plants with 3 jugs of 400 ml rainwater (assumed): what is the total volume?' },
            options: [
              { text: { vi: '1 200 ml', en: '1 200 ml' }, correct: true, feedback: { vi: 'Đúng! 3 × 400 ml = 1 200 ml (tức 1 lít 200 ml).', en: 'Right! 3 × 400 ml = 1 200 ml (1 L 200 ml).' } },
              { text: { vi: '800 ml', en: '800 ml' }, feedback: { vi: '800 ml mới là 2 ca. Con còn thiếu một ca.', en: '800 ml is only 2 jugs. One jug is missing.' } },
              { text: { vi: '1 000 ml', en: '1 000 ml' }, feedback: { vi: '1 000 ml là 1 lít. Con nhân lại 3 với 400 nhé.', en: '1 000 ml is 1 litre. Multiply 3 by 400 again.' } },
              { text: { vi: '1 600 ml', en: '1 600 ml' }, feedback: { vi: '1 600 ml là 4 ca. Ở đây chỉ có 3 ca.', en: '1 600 ml is 4 jugs. There are only 3 here.' } }
            ],
            explain: { vi: '3 × 400 ml = 1 200 ml (1 lít 200 ml).', en: '3 × 400 ml = 1 200 ml (1 L 200 ml).' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Thói quen nhỏ, lợi ích lớn:** Hứng sẵn 1 cốc nước, **khoá vòi** suốt lúc chải răng, rồi súc miệng thật sạch.',
            en: '**Small habit, big savings:** Fill one cup, **turn off the tap** while brushing, then rinse thoroughly.'
          } },
          { type: 'check', question: { id: 's3tw-c2', type: 'mcq',
            prompt: { vi: 'Vì sao vẫn cần tiết kiệm nước máy dù mở vòi lúc nào cũng thấy nước chảy?', en: 'Why must we save tap water even when water flows whenever we open the faucet?' },
            options: [
              { text: { vi: 'Vì nước sạch phải lọc kĩ và nguồn có hạn', en: 'Clean water needs treatment and is limited' }, correct: true, feedback: { vi: 'Chính xác! Lọc nước sạch tốn công sức, năng lượng và nguồn nước ngọt không vô tận.', en: 'Exact! Treating water takes energy and freshwater supplies are finite.' } },
              { text: { vi: 'Vì trong ống chỉ có đủ nước cho một ngày', en: 'The pipes hold just one day of water' }, feedback: { vi: 'Nước được bơm về liên tục. Điều cần nhớ là làm sạch nước rất tốn công.', en: 'Water is pumped in all the time. The point is that cleaning it takes a lot.' } },
              { text: { vi: 'Vì nước chảy từ vòi ra chưa được lọc sạch', en: 'Tap water has never been filtered at all' }, feedback: { vi: 'Ngược lại, nước máy đã qua nhà máy lọc xử lí nên càng quý và không nên xả phí.', en: 'Actually tap water is already treated, making it even more precious.' } },
              { text: { vi: 'Vì nước dùng xong thì mất hẳn, không còn nữa', en: 'Used water is gone from Earth for good' }, feedback: { vi: 'Nước vẫn quay vòng trong tự nhiên, nhưng phải lọc lại mới dùng được.', en: 'Water keeps cycling in nature, but it must be cleaned again before use.' } }
            ],
            explain: { vi: 'Nước sạch có hạn và phải qua xử lí tốn kém nên cần dùng tiết kiệm.', en: 'Clean water is finite and costly to treat, so it must be used wisely.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình: chai 1 lít và ca đong, vòi đã khoá và bàn chải, bốn người, bể lọc nước.', en: 'Four pictures: a 1-litre bottle and a measuring jug, a closed tap and a toothbrush, four people, a water filter tank.' },
          caption: { vi: 'Tóm tắt cách đổi lít sang ml và tiết kiệm nước sạch hằng ngày.', en: 'Summary of converting L to ml and saving clean water daily.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Chai 1 lít bằng ca đong 1 000 ml.', en: 'A 1-litre bottle equals a 1 000 ml measuring jug.' },
            text: { vi: 'Đổi 1 lít bằng 1 000 ml.', en: 'Convert 1 litre to 1 000 ml.' } },
          { svg: kpTap, alt: { vi: 'Vòi nước đã khoá, bên cạnh có bàn chải răng.', en: 'A closed tap next to a toothbrush.' },
            text: { vi: 'Khoá vòi khi đang chải răng.', en: 'Turn off the tap while brushing.' } },
          { svg: kpSave, alt: { vi: 'Bốn người trong nhà, mỗi người một cốc nước.', en: 'Four family members, one cup of water each.' },
            text: { vi: 'Nhân số người để tính cả nhà.', en: 'Multiply by people for the family.' } },
          { svg: kpValue, alt: { vi: 'Nước nhỏ qua bể lọc có cát và sỏi.', en: 'Water drips through a filter tank with sand and gravel.' },
            text: { vi: 'Nước sạch có hạn, phải xử lí.', en: 'Clean water is limited and treated.' } }
        ],
        links: [
          { lesson: 's3-home-hygiene', note: { vi: 'Bài Giữ vệ sinh quanh nhà nhắc cách giữ sạch nhà cửa và thói quen vệ sinh hằng ngày.', en: 'Home hygiene covers keeping the home clean and daily hygiene habits.' } },
          { lesson: 'm3-measure', note: { vi: 'Bài Đo lường giúp con luyện thêm cách đổi lít sang mi-li-lít và chọn đơn vị phù hợp.', en: 'Measurement practises converting litres to millilitres and picking units.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3tw-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Vòi sân nhỏ giọt vào xô 6 lít, bên cạnh có dấu hỏi số ml.', en: 'A yard tap drips into a 6-litre bucket, with a question mark for the ml.' }
            },
            prompt: { vi: 'Nối bài Đo lường: vòi sân bị rỉ, mỗi đêm mất 6 lít nước (giả sử). 6 lít bằng bao nhiêu mi-li-lít?', en: 'Linking Measurement: a leaking yard tap loses 6 litres each night (assumed). How many millilitres is 6 litres?' },
            options: [
              { text: { vi: '6 000 ml, vì mỗi lít là 1 000 ml', en: '6 000 ml, as 1 litre is 1 000 ml' }, correct: true, feedback: { vi: 'Đúng. 6 × 1 000 = 6 000 ml. Thấy vòi rỉ, con báo người lớn sửa nhé.', en: 'Yes. 6 × 1 000 = 6 000 ml. If you see a leak, tell an adult.' } },
              { text: { vi: '600 ml, vì mỗi lít chỉ là 100 ml', en: '600 ml, as each litre is 100 ml' }, feedback: { vi: '100 ml chưa được nửa cốc 250 ml. Một lít nhiều hơn thế.', en: '100 ml is less than half a 250 ml cup. A litre is much more.' } },
              { text: { vi: '60 ml, vì mỗi lít chỉ là 10 ml', en: '60 ml, as each litre is 10 ml' }, feedback: { vi: '10 ml chỉ bằng hai thìa nhỏ. Một lít nhiều hơn thế.', en: '10 ml is about two small spoons. A litre is much more.' } },
              { text: { vi: '1 006 ml, vì lấy 1 000 cộng 6', en: '1 006 ml, from adding 1 000 and 6' }, feedback: { vi: 'Có tới 6 lít, lít nào cũng đổi ra ml nên phải nhân.', en: 'There are 6 litres and each one converts, so multiply.' } }
            ],
            explain: { vi: '1 lít = 1 000 ml nên 6 lít = 6 000 ml.', en: '1 L = 1 000 ml, so 6 L = 6 000 ml.' } },

          { id: 's3tw-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Xô có 4 lít nước mưa. Lớp 3A tưới 3 chậu hoa, mỗi chậu 500 ml (giả sử). Trong xô còn lại bao nhiêu mi-li-lít (ml) nước?', en: 'A bucket holds 4 litres of rainwater. Class 3A waters 3 flower pots with 500 ml each (assumed). How many millilitres (ml) are left in the bucket?' },
            answer: 2500, tolerance: 0, unit: { vi: 'ml', en: 'ml' },
            commonErrors: [
              { value: 1500, feedback: { vi: 'Đó là nước đã tưới. Đề hỏi nước còn trong xô.', en: 'That is the water used. The question asks what is left.' } },
              { value: 3500, feedback: { vi: 'Con mới bớt nước của 1 chậu. Có mấy chậu?', en: 'You took away only 1 pot. How many pots are there?' } }
            ],
            wrongFeedback: { vi: 'Đổi 4 lít ra ml, rồi bớt đi phần nước đã tưới.', en: 'Change 4 litres to ml, then take away the water used.' },
            explain: { vi: '4 lít = 4 000 ml; 3 × 500 = 1 500 (ml); 4 000 − 1 500 = 2 500 (ml).', en: '4 L = 4 000 ml; 3 × 500 = 1 500 ml; 4 000 − 1 500 = 2 500 ml.' } },

          { id: 's3tw-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: "1 cốc 250 ml nhiều nước hơn 1 lít, vì 250 lớn hơn 1." Vì sao Nam nói sai?', en: 'Nam says, "A 250 ml cup holds more than 1 litre, because 250 is more than 1." Why is that wrong?' },
            options: [
              { text: { vi: 'Vì 1 lít gồm tới 4 cốc 250 ml như thế', en: 'Because 1 litre is 4 cups of that' }, correct: true, feedback: { vi: 'Đúng. 4 × 250 = 1 000 ml, đúng bằng 1 lít.', en: 'Yes. 4 × 250 = 1 000 ml, exactly 1 litre.' } },
              { text: { vi: 'Vì 1 lít cũng chỉ bằng đúng 250 ml thôi', en: 'Because 1 litre is just 250 ml too' }, feedback: { vi: '1 lít là 1 000 ml, nhiều hơn 250 ml.', en: '1 litre is 1 000 ml, more than 250 ml.' } },
              { text: { vi: 'Vì cốc nhỏ thì không đo được bằng ml', en: 'Because small cups cannot use ml' }, feedback: { vi: 'Cốc nhỏ đo bằng ml rất hợp. Con xem 1 lít là mấy cốc.', en: 'Millilitres suit small cups. See how many cups make 1 litre.' } },
              { text: { vi: 'Vì cốc và lít thì không so với nhau được', en: 'Because cups and litres cannot compare' }, feedback: { vi: 'So được: con đổi cả hai ra ml rồi so.', en: 'They can: change both to ml, then compare.' } }
            ],
            explain: { vi: 'Nam so 250 với 1 mà quên nhìn đơn vị. 1 lít = 1 000 ml, bằng 4 cốc 250 ml.', en: 'Nam compared 250 with 1 and ignored the units. 1 litre = 1 000 ml, which is 4 cups of 250 ml.' } },

          { id: 's3tw-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mẹ rửa rau bằng chậu: 2 lần rửa, mỗi lần 4 lít, rồi 1 lần tráng 5 lít (giả sử). Rửa rau hết tất cả bao nhiêu lít nước?', en: 'Mum washes greens in a basin: 2 washes of 4 litres each, then 1 rinse of 5 litres (assumed). How many litres does she use in all?' },
            answer: 13, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 9, feedback: { vi: 'Con mới tính một lần rửa. Mẹ rửa mấy lần?', en: 'You counted only one wash. How many washes were there?' } },
              { value: 18, feedback: { vi: 'Lần tráng chỉ có một, không nhân đôi.', en: 'There is only one rinse, so do not double it.' } }
            ],
            wrongFeedback: { vi: 'Tính nước của các lần rửa trước, rồi thêm lần tráng.', en: 'Work out the washes first, then add the rinse.' },
            explain: { vi: '2 × 4 = 8 (lít); 8 + 5 = 13 (lít).', en: '2 × 4 = 8 litres; 8 + 5 = 13 litres.' } },

          { id: 's3tw-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu con rót đầy cốc 250 ml, súc miệng hết nửa cốc rồi đổ phần còn lại đi thì sao?', en: 'What if you fill a 250 ml cup, rinse with half of it and pour the rest away?' },
            options: [
              { text: { vi: 'Có phí, vì nửa cốc nước sạch bị đổ đi', en: 'Wasted, as half a cup is poured away' }, correct: true, feedback: { vi: 'Đúng. Vòi đã khoá, nhưng rót thừa thì vẫn phí nước. Con rót vừa đủ dùng nhé.', en: 'Yes. The tap was off, but pouring too much still wastes water. Pour only what you need.' } },
              { text: { vi: 'Không phí, vì vòi nước đã khoá lại rồi', en: 'No waste, as the tap was turned off' }, feedback: { vi: 'Khoá vòi là tốt. Nhưng nước rót thừa vẫn chảy xuống cống.', en: 'Turning it off is good. But the extra water still goes down the drain.' } },
              { text: { vi: 'Không phí, vì nửa cốc nước là quá ít', en: 'No waste, as half a cup is so little' }, feedback: { vi: 'Một lần thì ít. Cả nhà ngày nào cũng thế thì thành nhiều lít.', en: 'Once is little. A whole family every day makes many litres.' } },
              { text: { vi: 'Phí cả cốc, vì chỉ súc hết có nửa cốc', en: 'All wasted, as only half was used up' }, feedback: { vi: 'Nửa cốc đã dùng để súc miệng thì không phí.', en: 'The half used for rinsing is not wasted.' } }
            ],
            explain: { vi: 'Khoá vòi và rót vừa đủ, cả hai việc đều giúp tiết kiệm nước.', en: 'Turning off the tap and pouring only what you need both save water.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng nước tưới vườn nhà Hoa (giả sử) trên hình rồi trả lời câu 1 và câu 2.',
          en: 'Read Hoa’s garden watering table (assumed) above, then answer questions 1 and 2.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng tưới vườn nhà Hoa (giả sử): vòi phun hết 55 lít một buổi, bình tưới hết 8 lít một buổi.', en: 'Hoa’s garden table (assumed): the hose uses 55 litres each time, the watering can 8 litres.' }
        },
        questions: [
          { id: 's3tw-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng tưới vườn nhà Hoa ở trên, mỗi buổi dùng bình tưới thay cho vòi phun thì bớt được bao nhiêu lít nước?', en: 'From Hoa’s garden table above, how many litres are saved each time a watering can replaces the hose?' },
            answer: 47, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 63, feedback: { vi: '63 là hai cách cộng lại. Đề hỏi bớt được bao nhiêu.', en: '63 is both ways added. The question asks how much is saved.' } }
            ],
            wrongFeedback: { vi: 'So lượng nước của hai cách tưới trong bảng.', en: 'Compare the water used by the two ways in the table.' },
            explain: { vi: '55 − 8 = 47 (lít).', en: '55 − 8 = 47 litres.' } },

          { id: 's3tw-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Mỗi tuần nhà Hoa tưới vườn 5 buổi. Nếu buổi nào cũng dùng bình tưới thay cho vòi phun thì cả tuần bớt được bao nhiêu lít nước?', en: 'Hoa’s family waters the garden 5 times a week. If the can replaces the hose every time, how many litres are saved in a week?' },
            answer: 235, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 275, feedback: { vi: '275 là nước vòi phun trong 5 buổi. Bình tưới cũng dùng nước mà.', en: '275 is the hose for 5 times. The can uses water too.' } },
              { value: 40, feedback: { vi: '40 là nước bình tưới dùng, chưa phải phần bớt được.', en: '40 is what the can uses, not what is saved.' } }
            ],
            wrongFeedback: { vi: 'Tìm phần bớt được trong một buổi trước, rồi tính cho cả tuần.', en: 'First find what is saved in one go, then the whole week.' },
            explain: { vi: '(55 − 8) × 5 = 47 × 5 = 235 (lít).', en: '(55 − 8) × 5 = 47 × 5 = 235 litres.' } },

          { id: 's3tw-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Rửa bát sau bữa tối, cách nào vừa sạch vừa ít tốn nước nhất?', en: 'When washing up after dinner, which way cleans well and uses the least water?' },
            options: [
              { text: { vi: 'Tắt vòi lúc xoa xà phòng, rồi mở tráng', en: 'Tap off to soap, then on to rinse' }, correct: true, feedback: { vi: 'Đúng. Lúc xoa xà phòng không cần nước chảy.', en: 'Yes. No running water is needed while you soap.' } },
              { text: { vi: 'Mở vòi chảy nhỏ suốt từ đầu đến cuối', en: 'Keep a thin stream on all the time' }, feedback: { vi: 'Chảy nhỏ mà chảy suốt thì cộng lại vẫn hết nhiều nước.', en: 'A thin stream that never stops still adds up to a lot.' } },
              { text: { vi: 'Tráng qua thật nhanh, bỏ bước xà phòng', en: 'Rinse fast and skip the soap step' }, feedback: { vi: 'Ít nước thật, nhưng dầu mỡ vẫn bám trên bát.', en: 'It uses little water, but grease stays on the bowls.' } },
              { text: { vi: 'Thay một chậu nước mới cho từng cái bát', en: 'Use fresh basin water for each bowl' }, feedback: { vi: 'Thay nước cho từng cái bát thì hết rất nhiều chậu.', en: 'New water for each bowl takes a great many basins.' } }
            ],
            explain: { vi: 'Tắt vòi lúc xoa xà phòng, chỉ mở khi tráng.', en: 'Turn the tap off while soaping and open it only to rinse.' } }
        ],
        mission: {
          vi: 'Tối nay và sáng mai, con hãy dùng 1 cốc nước khoảng 250 ml để đánh răng, khoá vòi lúc chải rồi nhắc cả nhà cùng làm nhé.',
          en: 'Tonight and tomorrow morning, brush using one 250 ml cup, turn off the tap while brushing, and invite your family to join.'
        }
      },

      review: {
        cards: [
          { id: 's3tw-r1', front: { vi: '3 lít nước đổi sang mi-li-lít (ml) bằng bao nhiêu?', en: 'How many millilitres (ml) are in 3 litres of water?' },
            back: { vi: '3 lít = 3 000 ml (vì 1 lít = 1 000 ml).', en: '3 L = 3 000 ml (since 1 L = 1 000 ml).' } },
          { id: 's3tw-r2', front: { vi: 'Một bình nước chứa 1 lít 500 ml. Đổi sang đơn vị mi-li-lít (ml) bằng bao nhiêu?', en: 'A pitcher holds 1 litre 500 ml. How many millilitres (ml) is that?' },
            back: { vi: '1 lít = 1 000 ml, cộng thêm 500 ml thành 1 500 ml.', en: '1 L = 1 000 ml, plus 500 ml equals 1 500 ml.' } },
          { id: 's3tw-r3', front: { vi: 'Muốn biết rửa bằng chậu (3 lít) tiết kiệm hơn mở vòi (14 lít) bao nhiêu lít, ta làm phép tính gì?', en: 'How do you find how much a 3 L basin saves over a 14 L open tap?' },
            back: { vi: 'Lấy 14 − 3 = 11 lít.', en: 'Subtract 14 − 3 = 11 litres.' } },
          { id: 's3tw-r4', front: { vi: 'Một vòi nước chảy 6 lít mỗi phút. Nếu mở vòi 4 phút không khoá thì chảy mất bao nhiêu lít?', en: 'A tap flows at 6 litres per minute. How many litres run out in 4 minutes?' },
            back: { vi: '6 × 4 = 24 lít nước sạch.', en: '6 × 4 = 24 litres of clean water.' } },
          { id: 's3tw-r5', front: { vi: 'Thói quen đánh răng nào giúp gia đình tiết kiệm hàng chục lít nước mỗi ngày?', en: 'Which brushing habit saves a family dozens of litres daily?' },
            back: { vi: 'Hứng nước vào cốc và khoá vòi trong suốt thời gian chải răng.', en: 'Fill a rinse cup and keep the tap turned off while brushing.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

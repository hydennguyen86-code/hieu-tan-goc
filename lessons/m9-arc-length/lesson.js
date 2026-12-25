/* m9-arc-length — Độ dài cung tròn, diện tích hình quạt và hình vành khuyên
 * (Toán 9 tập một, Chương V Bài 15, Kết nối tri thức; trang 92–99).
 * Uses π and explicit rounding rules matching SGK Toán 9: exact answers keep π, real-life ones say π ≈ 3,14 and where to round.
 * All examples, diagrams and exercises are self-written (not copied from SGK). Sizes of rugs, ponds and gardens are made up.
 * A4 sheet: 210 mm × 297 mm (ISO 216).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, on = S.onCircle;
  var INK = '#0f172a', GREY = '#475569', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#166534', RED = '#b91c1c';

  /** Text in both languages; short formulas, and a number with its unit, stay on one line. */
  function tie(s) { return s.replace(/ ([·−]) (?=\S)/g, '\u00a0$1\u00a0').replace(/(\d) : (?=\d)/g, '$1\u00a0:\u00a0').replace(/(^|[ (])(S|l|R²|π|7π) ([=≈]) (?=\S)/g, '$1$2\u00a0$3\u00a0').replace(/(\d|π) (c?m²?)(?![A-Za-zÀ-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function raw(vi, en) { return { vi: vi, en: en }; }   // review cards: unchanged since version 1
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r1(x), r1(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function line(d, color, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function ring(cls, x, y, r, fill, color) { return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + color + '" stroke-width="2.5"/>'; }
  function dot(x, y, fill) { return '<circle class="dot" cx="' + r1(x) + '" cy="' + r1(y) + '" r="4.5" fill="' + (fill || INK) + '"/>'; }
  /* Angles in degrees, clockwise from 12 o'clock. */
  function arcD(cx, cy, r, a, b) { var p = on(cx, cy, r, a), e = on(cx, cy, r, b); return 'M' + p.x + ',' + p.y + ' A' + r + ',' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + e.x + ',' + e.y; }
  function arc(cls, cx, cy, r, a, b, color, w) { return '<path class="' + cls + '" d="' + arcD(cx, cy, r, a, b) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 7) + '"/>'; }
  function wedge(cls, cx, cy, r, a, b, fill, color) { return '<path class="' + cls + '" d="' + arcD(cx, cy, r, a, b) + ' L' + cx + ',' + cy + ' Z" fill="' + fill + '" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function spoke(cx, cy, r, a, color, w) { var p = on(cx, cy, r, a); return line('M' + cx + ',' + cy + ' L' + p.x + ',' + p.y, color || INK, w || 2.5); }

  /* 1. Hook: the rug from above, blue disc and orange border both 50 cm wide. */
  var picHook = card(ring('big', 128, 118, 108, '#fdba74', ORANGE) + ring('small', 128, 118, 54, '#93c5fd', BLUE) + dot(128, 118) +
    line('M128,118 H182', BLUE, 5) + line('M182,118 H236', ORANGE, 5) + line('M155,112 L258,52', GREY, 1.8) + line('M209,124 L258,178', GREY, 1.8) +
    same(268, 58, '50 cm', BLUE, 'start') + same(268, 190, '50 cm', ORANGE, 'start'), 236);

  /* 2. Why: one degree, n degrees, two arcs of the same angle, the sector, the slices, the ring. */
  var picOne = card('<circle class="degrees" cx="112" cy="112" r="84" fill="none" stroke="#64748b" stroke-width="16" pathLength="360" stroke-dasharray="0.5 0.5"/>' + arc('one', 112, 112, 84, 89.5, 90.5, RED, 34) + dot(112, 112) +
    line('M214,112 H238', RED) + lab(306, 82, 'cung 1°', '1° arc', RED) + same(306, 146, '2πR : 360', RED), 224);
  var picArc = card(ring('whole', 112, 116, 88, 'none', '#94a3b8') + spoke(112, 116, 88, 0, BLUE) + spoke(112, 116, 88, 100, BLUE) + arc('part', 112, 116, 88, 0, 100, ORANGE) + arc('angle', 112, 116, 22, 0, 100, INK, 2) + dot(112, 116) +
    same(96, 76, 'R', BLUE, 'end') + same(162, 102, 'n°') + same(196, 60, 'l', ORANGE, 'start') + same(306, 124, 'l = πRn/180', ORANGE), 232);
  var picSame = card(wedge('far', 118, 190, 156, 10, 80, '#fff7ed', '#94a3b8') + arc('outer', 118, 190, 156, 10, 80, ORANGE) + arc('inner', 118, 190, 96, 10, 80, BLUE) + arc('angle', 118, 190, 18, 10, 80, INK, 2) + dot(118, 190) +
    same(166, 168, '70°') + lab(328, 78, 'dài hơn', 'longer', ORANGE) + lab(66, 92, 'ngắn hơn', 'shorter', BLUE), 214);
  var picSector = card(ring('whole', 112, 116, 90, '#f1f5f9', '#94a3b8') + wedge('part', 112, 116, 90, 0, 100, '#bbf7d0', GREEN) + dot(112, 116) +
    same(152, 102, 'n°') + lab(306, 74, 'cả hình: πR²', 'whole: πR²', GREY) + same(306, 146, 'S = πR²n/360', GREEN), 232);
  /* 12 slices of 10°, first as a 120° sector, then head to tail: base l/2, height R. */
  function slicesFan(cx, cy, r) { var s = ''; for (var i = 0; i < 12; i++) s += wedge('slice', cx, cy, r, -60 + 10 * i, -50 + 10 * i, i % 2 ? '#fed7aa' : '#bbf7d0', GREEN); return s; }
  function slicesRow(x, y, r) {
    var s = '', w = r * Math.sin(5 * Math.PI / 180), h = r * Math.cos(5 * Math.PI / 180);
    for (var i = 0; i < 12; i++) {
      var a = x + w * i, up = i % 2, tip = up ? y + h : y, end = up ? y : y + h, f = function (v) { return Math.round(v * 100) / 100; };   // tip at the top for even slices
      s += '<path class="laid" d="M' + f(a) + ',' + f(tip) + ' L' + f(a - w) + ',' + f(end) + ' A' + r + ',' + r + ' 0 0 ' + (up ? 1 : 0) + ' ' + f(a + w) + ',' + f(end) + ' Z" fill="' + (up ? '#fed7aa' : '#bbf7d0') + '" stroke="' + GREEN + '" stroke-width="1.5"/>';
    }
    return s;
  }
  var picSlices = card(slicesFan(104, 152, 96) + S.arrow(196, 96, 228, 96, GREY) + slicesRow(256, 48, 96) + line('M249,158 H360 M249,151 V165 M360,151 V165', ORANGE) + same(306, 190, 'l/2', ORANGE) + same(378, 104, 'R', BLUE) +
    same(104, 38, 'l', ORANGE) + same(50, 154, 'R', BLUE), 208);
  var picRing = card(ring('big', 64, 80, 52, '#fdba74', ORANGE) + ring('small', 184, 80, 30, '#93c5fd', BLUE) + '<path class="hole" fill-rule="evenodd" d="M254,80 A52,52 0 1 1 358,80 A52,52 0 1 1 254,80 Z M276,80 A30,30 0 1 1 336,80 A30,30 0 1 1 276,80 Z" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    line('M126,80 H144', INK, 4) + line('M226,74 H240 M226,86 H240', INK, 3) + same(64, 166, 'πR²', ORANGE) + same(184, 166, 'πr²', BLUE) + same(306, 166, 'π(R² − r²)', ORANGE), 186);

  /* 3. Summary: one whole, one factor, two parts; the ring is a difference. */
  var picMap = card(ring('whole', 66, 66, 44, '#f1f5f9', GREY) + wedge('part', 334, 66, 44, 0, 100, '#bbf7d0', GREEN) + arc('part2', 334, 66, 44, 0, 100, ORANGE) + S.arrow(130, 66, 270, 66, GREY) + same(200, 48, '× n/360', RED) +
    same(82, 142, 'C = 2πR', ORANGE) + S.arrow(156, 134, 202, 134, GREY, 3) + same(302, 142, 'l = πRn/180', ORANGE) + same(82, 186, 'πR²', GREEN) + S.arrow(156, 178, 202, 178, GREY, 3) + same(302, 186, 'S = πR²n/360', GREEN) +
    line('M20,210 H380', '#94a3b8', 1.5) + '<path class="hole" fill-rule="evenodd" d="M24,262 A34,34 0 1 1 92,262 A34,34 0 1 1 24,262 Z M38,262 A20,20 0 1 1 78,262 A20,20 0 1 1 38,262 Z" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    lab(236, 252, 'vành: lớn − nhỏ', 'ring: big − small', ORANGE) + same(236, 304, 'π(R² − r²)', ORANGE), 320);
  /* Card r-al-scale: the same angle, radius 60 and 120. */
  var picScale = card(wedge('small', 84, 160, 60, -40, 40, '#bfdbfe', BLUE) + wedge('big', 270, 160, 120, -40, 40, '#fed7aa', ORANGE) + same(84, 192, 'R', BLUE) + same(270, 192, '2R', ORANGE), 208);

  /* 4. Question pictures. p1: a slice with side 15 and curved edge 12 → 12/15 rad = 45,8°. */
  var SL = 12 / 15 * 180 / Math.PI;
  var picSlice = card(wedge('crust', 150, 214, 180, -SL / 2, SL / 2, '#fde68a', '#92400e') + arc('edge', 150, 214, 180, -SL / 2, SL / 2, '#92400e', 9) + [[136, 70], [172, 92], [146, 130]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#dc2626"/>'; }).join('') +
    lab(312, 40, 'viền 12 cm', 'crust 12 cm', '#92400e') + same(100, 150, '15 cm', INK, 'end'), 228);
  /* p6: chord AB as long as the radius. */
  var A6 = on(120, 122, 92, -30), B6 = on(120, 122, 92, 30);
  var picChord = card(ring('whole', 120, 122, 92, 'none', '#94a3b8') + arc('part', 120, 122, 92, -30, 30, ORANGE) + '<path class="tri" d="M120,122 L' + A6.x + ',' + A6.y + ' L' + B6.x + ',' + B6.y + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + dot(120, 122) + dot(A6.x, A6.y) + dot(B6.x, B6.y) +
    same(120, 154, 'O') + same(58, 34, 'A') + same(182, 34, 'B') + same(306, 100, 'OA = 15 cm') + same(306, 142, 'AB = 15 cm'), 230);
  /* a1: 22 units for 1 m: flowerbed 5 m across, path 1,5 m wide. */
  var picGarden = card(ring('path', 108, 112, 88, '#fde68a', '#92400e') + ring('bed', 108, 112, 55, '#bbf7d0', GREEN) + line('M53,112 H163', GREEN, 3) + same(108, 100, '5 m', GREEN) + line('M163,112 H196', '#92400e', 5) + line('M180,118 L220,146', GREY, 1.8) +
    lab(306, 66, 'lối đi', 'path', '#92400e') + lab(278, 172, 'rộng 1,5 m', '1.5 m wide', '#92400e'), 226);
  /* a2: the round lake, 2 units for 1 m. */
  var A8 = on(132, 116, 100, -60), B8 = on(132, 116, 100, 60);
  var picLake = card(ring('lake', 132, 116, 100, '#bae6fd', '#0369a1') + line('M' + A8.x + ',' + A8.y + ' L132,116 L' + B8.x + ',' + B8.y, '#92400e', 7) + '<circle class="island" cx="132" cy="116" r="11" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>' + arc('angle', 132, 116, 30, -60, 60, INK, 2) + dot(A8.x, A8.y, RED) + dot(B8.x, B8.y, RED) +
    same(132, 74, '120°') + same(24, 58, 'A', RED) + same(240, 58, 'B', RED) + same(132, 156, 'O') + same(318, 122, 'OA = 50 m'), 232);
  /* a3: the fan, 6 units for 1 cm: ribs 26 cm, paper from 10 cm. */
  function band(cx, cy, r, R, a, b) { var p = on(cx, cy, r, b), e = on(cx, cy, r, a); return '<path class="paper" d="' + arcD(cx, cy, R, a, b) + ' L' + p.x + ',' + p.y + ' A' + r + ',' + r + ' 0 0 0 ' + e.x + ',' + e.y + ' Z" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>'; }
  var ribs = ''; for (var k = 0; k <= 10; k++) ribs += spoke(200, 184, 156, -75 + 15 * k, '#92400e', 1.8);
  var picFan = card(band(200, 184, 60, 156, -75, 75) + ribs + dot(200, 184) + line('M40,214 H100 M40,207 V221 M100,207 V221', INK) + line('M40,246 H196 M40,239 V253 M196,239 V253', '#92400e') +
    same(112, 222, '10 cm', INK, 'start') + same(208, 254, '26 cm', '#92400e', 'start') + same(306, 222, '150°'), 268);

  KL.registerLesson({
    id: 'm9-arc-length',
    version: 2,
    minutes: 35,
    summary: q('Biết cả vòng tròn, con tính được một đoạn cung, một miếng quạt và cả phần viền nằm giữa hai đường tròn.',
      'From the whole circle you can work out a piece of its edge, a slice of its area, and the ring between two circles.'),

    terms: [
      { vi: 'độ dài cung tròn', en: 'arc length', note: q('l = πRn/180 với R là bán kính và n° là số đo cung; đo bằng cm, m…', 'l = πRn/180 for radius R and an arc of n°; measured in cm, m…') },
      { vi: 'số đo cung', en: 'arc measure', note: q('đo bằng độ; cung nhỏ có số đo bằng góc ở tâm chắn nó', 'in degrees; a minor arc has the same measure as its central angle') },
      { vi: 'hình quạt tròn', en: 'circular sector', note: q('phần hình tròn giới hạn bởi một cung và hai bán kính đi qua hai đầu cung; S = πR²n/360 = l · R/2', 'the part of a disc between an arc and the two radii to its ends; S = πR²n/360 = l · R/2') },
      { vi: 'hình vành khuyên', en: 'annulus (ring)', note: q('phần nằm giữa hai đường tròn cùng tâm, bán kính R > r; S = π(R² − r²)', 'the region between two circles with the same center and radii R > r; S = π(R² − r²)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Độ dài cung, hình quạt', en: 'Arc length and sectors' }, url: 'https://www.youtube.com/watch?v=Ev7lfL_mvsg' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Quạt tròn, vành khuyên', en: 'Sectors and annuli' }, url: 'https://www.youtube.com/watch?v=wmOyuB6MKdM' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 15 Chương V', en: 'Lesson 15, Chapter V' }, url: 'https://www.youtube.com/watch?v=9Bx13Jm5Yxs' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Arc length and area of a sector (tiếng Anh)', 'Arc length and area of a sector (English)'), url: search('arc length and area of a sector geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Area of an annulus / concentric circles (tiếng Anh)', 'Area of an annulus / concentric circles (English)'), url: search('area of annulus concentric circles geometry') }
    ],

    steps: {
      hook: {
        scenario: q('Cô Mai móc một tấm thảm tròn. Phần giữa màu xanh có bán kính 50 cm. Viền cam bao quanh cũng rộng 50 cm.',
          'Ms. Mai crochets a round rug. The blue middle has radius 50 cm. The orange border around it is also 50 cm wide.'),
        figure: { svg: picHook, alt: q('Tấm thảm tròn nhìn từ trên xuống: giữa màu xanh, viền màu cam, mỗi phần rộng 50 cm.', 'A round rug from above: a blue middle and an orange border, each 50 cm wide.') },
        prompt: q('Diện tích viền cam so với phần xanh thế nào?', 'How does the area of the orange border compare with the blue part?'),
        options: [{ text: q('Bằng nhau', 'Same area') }, { text: q('Gấp ba', 'Three times') }, { text: q('Gấp đôi', 'Two times') }],
        answer: 1,
        reveal: q('Gấp ba. Bán kính cả tấm thảm gấp đôi bán kính phần xanh, nên diện tích cả tấm gấp 2 · 2 = 4 lần phần xanh. Bớt phần xanh ở giữa đi, viền cam còn lại 3 phần.',
          'Three times. The radius of the whole rug is twice the radius of the blue part, so the rug has 2 · 2 = 4 times the area. Take away the blue middle and the border still has 3 parts.')
      },

      explore: {
        intro: q('Trò “Lấy một phần”: biết cả vòng tròn, con đoán độ dài cung hoặc diện tích quạt. Trò “Đổi chiếc quạt”: con đoán quạt mới so với quạt cũ. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'In “Take a part” you know the whole circle and guess the arc length or the sector area. In “Change the fan” you compare a new fan with the old one. Only the first guess of each picture counts.'),
        widget: 'm9-arc-length/paper-fan',
        tasks: [
          { id: 'set-120', auto: true, text: q('Mở trò “Lấy một phần”. Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open “Take a part”. Guess right the first time on 4 different pictures.') },
          { id: 'change-r', auto: true, text: q('Mở trò “Đổi chiếc quạt”. Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open “Change the fan”. Guess right the first time on 4 different pictures.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { svg: picOne, alt: q('Đường tròn chia thành 360 vạch, một vạch đỏ là cung 1°.', 'A circle split into 360 marks; one red mark is a 1° arc.'),
                text: q('Cả đường tròn dài 2πR, chia đều cho 360°. Vậy cung 1° dài 2πR/360 = πR/180.', 'The whole circle is 2πR long, shared equally by 360°. So a 1° arc is 2πR/360 = πR/180 long.') },
              { svg: picArc, alt: q('Đường tròn bán kính R, cung n° tô cam, độ dài l.', 'A circle of radius R with an n° arc in orange, length l.'),
                text: q('Cung n° gồm n cung 1° nối tiếp nhau, nên dài l = πRn/180.', 'An n° arc is n arcs of 1° in a row, so its length is l = πRn/180.') },
              { svg: picSame, alt: q('Một góc 70° chắn hai cung cùng tâm; cung ở xa tâm dài hơn cung ở gần tâm.', 'One 70° angle cuts two arcs with the same center; the arc farther out is longer.'),
                text: q('Hai cung này cùng số đo 70° nhưng cung ngoài dài hơn. Số đo cung tính bằng độ, độ dài cung tính bằng cm.', 'Both arcs measure 70°, but the outer one is longer. Arc measure is in degrees; arc length is in cm.') },
              { svg: picSector, alt: q('Hình tròn có một hình quạt n° tô xanh.', 'A disc with an n° sector in green.'),
                text: q('Hình tròn có diện tích πR². Hình quạt n° chiếm n phần trong 360 phần, nên S = πR²n/360.', 'The disc has area πR². An n° sector takes n parts out of 360, so S = πR²n/360.') },
              { svg: picSlices, alt: q('Hình quạt cắt thành 12 lát mỏng rồi xếp xen kẽ, thành hình gần giống hình chữ nhật có cạnh l/2 và R.', 'A sector cut into 12 thin slices, laid head to tail into almost a rectangle with sides l/2 and R.'),
                text: q('Cắt quạt thành lát mỏng, xếp xen kẽ thành hình gần như chữ nhật cạnh l/2 và R. Vậy S = l · R/2.', 'Cut it into thin slices and lay them head to tail: almost a rectangle with sides l/2 and R. So S = l · R/2.') },
              { svg: picRing, alt: q('Hình tròn lớn bớt đi hình tròn nhỏ cùng tâm còn lại hình vành khuyên.', 'A big disc minus a small one with the same center leaves a ring.'),
                text: q('Hình vành khuyên là hình tròn lớn bớt đi hình tròn nhỏ cùng tâm: πR² − πr² = π(R² − r²).', 'A ring is the big disc minus the small disc with the same center: πR² − πr² = π(R² − r²).') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Vành khuyên có diện tích π(R − r)².” Không phải. Đó là một hình tròn bán kính R − r. Viền thảm lúc nãy lớn hơn thế nhiều.', '“A ring has area π(R − r)².” No. That is a disc of radius R − r. The rug border you saw is much larger than that.') },
          { type: 'callout', kind: 'myth', text: q('“Công thức nào cũng chia cho 360.” Độ dài cung chia cho 180, vì số 2 trong 2πR đã rút gọn với 360 rồi.', '“Every formula divides by 360.” Arc length divides by 180, because the 2 in 2πR has already cancelled with 360.') },
          { type: 'text', text: q('Hai điểm A, B chia đường tròn thành hai cung. Cung nhỏ có số đo bằng góc ở tâm AOB. Cung lớn có số đo bằng 360° trừ số đo cung nhỏ.', 'Two points A, B split a circle into two arcs. The minor arc has the measure of the central angle AOB. The major arc measures 360° minus the minor arc.') },
          {
            type: 'check',
            question: {
              id: 'm9al-w1', type: 'mcq', kind: 'explain',
              prompt: q('Trên đường tròn (O; 9 cm) có hai điểm A, B với góc AOB = 80°. Cung lớn AB dài bao nhiêu (giữ nguyên π)?', 'On circle (O; 9 cm), points A and B make angle AOB = 80°. How long is the major arc AB (keep π)?'),
              options: [
                { text: q('14π cm', '14π cm'), correct: true, feedback: q('Cung lớn có số đo 280°, nên l = π · 9 · 280/180.', 'The major arc measures 280°, so l = π · 9 · 280/180.') },
                { text: q('4π cm', '4π cm'), feedback: q('Con đã tính với 80°. Đó là số đo của cung nào?', 'You used 80°. Which of the two arcs has that measure?') },
                { text: q('28π cm', '28π cm'), feedback: q('Cả đường tròn chỉ dài 18π cm, một cung không thể dài hơn thế. Con xem lại số chia.', 'The whole circle is only 18π cm long, and no arc can be longer. Check the number you divide by.') },
                { text: q('63π cm', '63π cm'), feedback: q('Con đã bình phương bán kính, đó là cách tính diện tích quạt.', 'You squared the radius; that is how to find a sector area.') }
              ],
              explain: q('Cung lớn AB có số đo 360° − 80° = 280°. Độ dài là π · 9 · 280/180 = 14π cm.', 'The major arc AB measures 360° − 80° = 280°. Its length is π · 9 · 280/180 = 14π cm.')
            }
          },
          { type: 'callout', kind: 'tip', text: q('Đề bảo giữ nguyên π thì để chữ π. Đề bảo lấy π ≈ 3,14 thì thay số ở bước cuối rồi mới làm tròn, ví dụ 7π ≈ 21,98 ≈ 22,0.', 'If the question says keep π, leave the letter π. If it says use π ≈ 3.14, put the number in at the last step, then round, e.g. 7π ≈ 21.98 ≈ 22.0.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Cả vòng nhân với n/360 thành cung và hình quạt n°. Phía dưới, hình vành khuyên bằng hình tròn lớn trừ hình tròn nhỏ.', 'The whole circle times n/360 gives the n° arc and sector. Below, a ring is the big disc minus the small one.') },
        keyPoints: [
          { svg: picArc, alt: q('Cung n° bán kính R có độ dài l.', 'An n° arc of radius R with length l.'), text: q('Độ dài cung n°: l = πRn/180.', 'Length of an n° arc: l = πRn/180.') },
          { svg: picSlices, alt: q('Hình quạt cắt lát xếp thành gần hình chữ nhật cạnh l/2 và R.', 'Sector slices laid into almost a rectangle with sides l/2 and R.'), text: q('Diện tích quạt: S = πR²n/360 = l · R/2.', 'Sector area: S = πR²n/360 = l · R/2.') },
          { svg: picRing, alt: q('Hình tròn lớn trừ hình tròn nhỏ ra hình vành khuyên.', 'Big disc minus small disc gives a ring.'), text: q('Vành khuyên: S = π(R² − r²) với R > r.', 'Ring: S = π(R² − r²) with R > r.') }
        ],
        links: [
          { lesson: 'm9-circle-intro', note: q('Tâm O và bán kính R con đã gặp ở bài Mở đầu về đường tròn. Ở đây R quyết định cả độ dài cung lẫn diện tích.', 'You met the center O and radius R in the introduction to circles. Here R decides both the arc length and the area.') },
          { lesson: 'm9-inscribed-angles', note: q('Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó. Bài Góc nội tiếp cũng dùng ý này.', 'A minor arc has the same measure as the central angle that cuts it off. The lesson on inscribed angles uses this too.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9al-p1', type: 'mcq', kind: 'explain',
            prompt: q('Một miếng pizza hình quạt có cạnh thẳng 15 cm. Nam áp sợi dây theo viền cong, đo được 12 cm. Diện tích mặt miếng bánh là bao nhiêu?', 'A pizza slice is a sector with straight sides of 15 cm. Nam lays a string along the curved edge and measures 12 cm. What is the area of the slice?'),
            figure: { svg: picSlice, alt: q('Miếng pizza hình quạt, cạnh thẳng 15 cm, viền cong 12 cm.', 'A sector-shaped pizza slice, straight side 15 cm, curved edge 12 cm.') },
            options: [
              { text: q('90 cm²', '90 cm²'), correct: true, feedback: q('Có l và R là đủ, S = l · R/2.', 'l and R are enough: S = l · R/2.') },
              { text: q('180 cm²', '180 cm²'), feedback: q('Đây là diện tích hình chữ nhật cạnh 12 cm và 15 cm. Miếng bánh nhọn ở một đầu nên phải nhỏ hơn.', 'That is a 12 cm by 15 cm rectangle. The slice has a pointed end, so it must be smaller.') },
              { text: q('42 cm²', '42 cm²'), feedback: q('Con đã cộng ba cạnh của miếng bánh. Phép cộng đó cho chu vi, đơn vị là cm.', 'You added the three edges. That gives the perimeter, in cm.') },
              { text: q('Chưa tính được vì thiếu góc', 'Cannot be found without the angle'), feedback: q('Độ dài cung đã cho biết miếng bánh rộng hay hẹp. Con nhớ lại hình các lát mỏng xếp xen kẽ.', 'The arc length already tells how wide the slice is. Think of the thin slices laid head to tail.') }
            ],
            explain: q('Xếp các lát mỏng xen kẽ thì được hình gần như hình chữ nhật cạnh 12 : 2 = 6 cm và 15 cm. Diện tích là 12 · 15/2 = 90 cm².', 'Thin slices laid head to tail make almost a rectangle with sides 12 : 2 = 6 cm and 15 cm. The area is 12 · 15/2 = 90 cm².')
          },
          {
            id: 'm9al-p2', type: 'mcq', kind: 'compute',
            prompt: q('Trên tấm áp phích có biểu đồ hình quạt tròn bán kính 20 cm. Phần tô màu biểu thị 35%. Diện tích phần tô màu là bao nhiêu (giữ nguyên π)?', 'A poster shows a pie chart of radius 20 cm. The colored sector stands for 35%. What is the area of the colored sector (keep π)?'),
            options: [
              { text: q('140π cm²', '140π cm²'), correct: true, feedback: q('35% của 360° là 126°, mà π · 20² · 126/360 cũng chính là 35% của 400π.', '35% of 360° is 126°, and π · 20² · 126/360 is the same as 35% of 400π.') },
              { text: q('14π cm²', '14π cm²'), feedback: q('Con quên bình phương bán kính. Kết quả này mang đơn vị cm, chưa phải cm².', 'You did not square the radius. This result is in cm, not in cm².') },
              { text: q('280π cm²', '280π cm²'), feedback: q('Nửa hình tròn là 200π cm², mà 35% thì chưa tới một nửa. Con xem lại số chia.', 'Half the disc is 200π cm², and 35% is less than half. Check the number you divide by.') },
              { text: q('126π cm²', '126π cm²'), feedback: q('126 là số độ của góc ở tâm. Con mới xong bước đầu.', '126 is the central angle in degrees. That is only the first step.') }
            ],
            explain: q('Góc ở tâm là 35% của 360°, bằng 126°. Diện tích là π · 20² · 126/360 = 140π cm².', 'The central angle is 35% of 360°, which is 126°. The area is π · 20² · 126/360 = 140π cm².')
          },
          {
            id: 'm9al-p3', type: 'mcq', kind: 'compute',
            prompt: q('Hình vành khuyên có diện tích 64π cm², bán kính đường tròn nhỏ là 6 cm. Bán kính đường tròn lớn là bao nhiêu?', 'A ring has area 64π cm². The radius of its small circle is 6 cm. What is the radius of the big circle?'),
            options: [
              { text: q('10 cm', '10 cm'), correct: true, feedback: q('R² = 64 + 36 = 100.', 'R² = 64 + 36 = 100.') },
              { text: q('14 cm', '14 cm'), feedback: q('Con thử lại xem, 14² − 6² = 160. Lấy căn của 64 rồi cộng 6 là dùng nhầm π(R − r)².', 'Check it: 14² − 6² = 160. Taking the root of 64 and adding 6 uses the wrong formula π(R − r)².') },
              { text: q('8 cm', '8 cm'), feedback: q('Hình tròn bán kính 8 cm đúng là có diện tích 64π cm², nhưng nó chưa bị khoét lỗ ở giữa.', 'A disc of radius 8 cm does have area 64π cm², but it has no hole in the middle.') },
              { text: q('100 cm', '100 cm'), feedback: q('Con đã tìm được bình phương của bán kính. Còn thiếu một bước.', 'You found the square of the radius. One step is missing.') }
            ],
            explain: q('π(R² − 6²) = 64π nên R² = 64 + 36 = 100, vậy R = 10 cm.', 'π(R² − 6²) = 64π, so R² = 64 + 36 = 100 and R = 10 cm.')
          },
          {
            id: 'm9al-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Đề yêu cầu tính diện tích hình quạt bán kính 8 cm, góc 45°. Lan viết π · 8 · 45/180 = 2π cm². Lan sai ở đâu?', 'The task is to find the area of a sector with radius 8 cm and angle 45°. Lan writes π · 8 · 45/180 = 2π cm². What is her mistake?'),
            options: [
              { text: q('Lan đã tính độ dài cung', 'She found the arc length'), correct: true, feedback: q('Biểu thức chỉ có một số 8 và chia cho 180, nên 2π là số cm của cung.', 'There is only one 8 and it divides by 180, so 2π is the length of the arc in cm.') },
              { text: q('Lan rút gọn phân số sai', 'She simplified the fraction wrongly'), feedback: q('45/180 = 1/4 và 8 · 1/4 = 2. Phần tính này của Lan ổn.', '45/180 = 1/4 and 8 · 1/4 = 2. This part of her work is fine.') },
              { text: q('Lan phải nhân với đường kính', 'She should use the diameter'), feedback: q('Hình quạt cho sẵn bán kính, và cả hai công thức đều dùng bán kính.', 'The radius is given, and both formulas use the radius.') }
            ],
            explain: q('Lan dùng công thức πRn/180, công thức của độ dài cung. Diện tích quạt phải là π · 8² · 45/360 = 8π cm².', 'Lan used πRn/180, the formula for arc length. The sector area should be π · 8² · 45/360 = 8π cm².')
          },
          {
            id: 'm9al-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Hai khúc cua đều là nửa đường tròn, một khúc bán kính 5 m, một khúc bán kính 50 m. Nếu chạy lệch ra ngoài thêm 1 m thì quãng đường ở khúc nào tăng nhiều hơn?', 'Two bends are both half circles, one of radius 5 m and one of radius 50 m. If you ride 1 m farther out, on which bend does your path grow more?'),
            options: [
              { text: q('Hai khúc tăng bằng nhau', 'Both grow by the same amount'), correct: true, feedback: q('Nửa đường tròn dài πR, nên R thêm 1 m thì đường dài thêm π mét, dù R lớn hay nhỏ.', 'A half circle is πR long, so 1 m more radius adds π meters, whether R is large or small.') },
              { text: q('Khúc 5 m tăng nhiều hơn', 'The 5 m bend grows by more'), feedback: q('1 m so với 5 m trông rất lớn, nhưng câu hỏi là dài thêm bao nhiêu mét. Con tính π · 6 − π · 5.', '1 m looks large next to 5 m, but the question is how many meters are added. Work out π · 6 − π · 5.') },
              { text: q('Khúc 50 m tăng nhiều hơn', 'The 50 m bend grows by more'), feedback: q('Khúc này dài hơn, nhưng phần tăng thêm thì sao? Con tính π · 51 − π · 50.', 'This bend is longer, but what about the extra part? Work out π · 51 − π · 50.') }
            ],
            explain: q('Khúc nhỏ tăng π · 6 − π · 5 = π mét. Khúc lớn tăng π · 51 − π · 50 = π mét. Cả hai cùng dài thêm khoảng 3,14 m.', 'The small bend grows by π · 6 − π · 5 = π meters. The large one grows by π · 51 − π · 50 = π meters. Both are about 3.14 m longer.')
          },
          {
            id: 'm9al-p6', type: 'mcq', kind: 'connect',
            prompt: q('Trên đường tròn (O; 15 cm), dây AB cũng dài 15 cm. Cung nhỏ AB dài bao nhiêu (giữ nguyên π)? Con nhìn xem tam giác OAB là tam giác gì.', 'On circle (O; 15 cm), chord AB is also 15 cm long. How long is the minor arc AB (keep π)? Look at what kind of triangle OAB is.'),
            figure: { svg: picChord, alt: q('Đường tròn tâm O với tam giác OAB, OA = 15 cm, AB = 15 cm, cung nhỏ AB tô cam.', 'A circle with center O and triangle OAB, OA = 15 cm, AB = 15 cm, the minor arc AB in orange.') },
            options: [
              { text: q('5π cm', '5π cm'), correct: true, feedback: q('Tam giác OAB đều nên góc AOB = 60°.', 'Triangle OAB is equilateral, so angle AOB = 60°.') },
              { text: q('15 cm', '15 cm'), feedback: q('Đó là độ dài dây AB. Đi vòng theo cung từ A tới B thì dài hơn đi thẳng.', 'That is the chord AB. Going round the arc from A to B is longer than going straight.') },
              { text: q('25π cm', '25π cm'), feedback: q('Con đã đi vòng phía bên kia, theo cung lớn.', 'You went round the other side, along the major arc.') }
            ],
            explain: q('OA = OB = AB = 15 cm nên tam giác OAB đều, góc AOB = 60°. Cung nhỏ AB dài π · 15 · 60/180 = 5π cm, khoảng 15,7 cm, dài hơn dây một chút.', 'OA = OB = AB = 15 cm, so triangle OAB is equilateral and angle AOB = 60°. The minor arc is π · 15 · 60/180 = 5π cm, about 15.7 cm, a little longer than the chord.')
          }
        ]
      },

      apply: {
        intro: q('Ba việc ngoài đời, số đo trong đề là giả sử. Con nhớ xem đề hỏi độ dài hay diện tích, và làm tròn thế nào cho hợp lí.', 'Three real jobs with made-up measurements. Check whether each one asks for a length or an area, and which way of rounding makes sense.'),
        questions: [
          {
            id: 'm9al-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Bồn hoa tròn có đường kính 5 m, quanh bồn là lối đi rộng 1,5 m. Mỗi hộp gạch lát được 2 m². Bỏ qua gạch vỡ, cần mua ít nhất mấy hộp để lát lối đi (lấy π ≈ 3,14)?', 'A round flowerbed is 5 m across, with a path 1.5 m wide around it. One box of tiles covers 2 m². Ignoring broken tiles, at least how many boxes are needed for the path (use π ≈ 3.14)?'),
            figure: { svg: picGarden, alt: q('Bồn hoa tròn rộng 5 m, quanh bồn là lối đi rộng 1,5 m.', 'A round flowerbed 5 m across with a path 1.5 m wide around it.') },
            options: [
              { text: q('16 hộp', '16 boxes'), correct: true, feedback: q('Diện tích lối đi là 30,615 m², 15 hộp chỉ lát được 30 m².', 'The path is 30.615 m², and 15 boxes cover only 30 m².') },
              { text: q('15 hộp', '15 boxes'), feedback: q('Con thử tính 15 hộp lát được bao nhiêu mét vuông rồi so với diện tích lối đi.', 'Work out how many square meters 15 boxes cover, then compare with the area of the path.') },
              { text: q('26 hộp', '26 boxes'), feedback: q('Số này lát kín cả chỗ trồng hoa.', 'That many would cover the flowers as well.') },
              { text: q('4 hộp', '4 boxes'), feedback: q('Con đã bình phương bề rộng 1,5 m của lối đi. Như thế chỉ ra một hình tròn nhỏ bán kính 1,5 m.', 'You squared the 1.5 m width of the path. That gives only a small disc of radius 1.5 m.') }
            ],
            explain: q('Bán kính bồn là 2,5 m, bán kính ngoài là 2,5 + 1,5 = 4 m. Diện tích lối đi là 3,14 · (4² − 2,5²) = 30,615 m². Lấy 30,615 : 2 ≈ 15,3 nên phải mua 16 hộp.', 'The bed has radius 2.5 m and the outer radius is 2.5 + 1.5 = 4 m. The path is 3.14 · (4² − 2.5²) = 30.615 m². Since 30.615 : 2 ≈ 15.3, buy 16 boxes.')
          },
          {
            id: 'm9al-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Hồ tròn bán kính 50 m, giữa hồ có đảo nhỏ O. Hai cầu thẳng nối đảo với bến A và bến B, góc AOB = 120°. Từ A sang B, đi đường nào gần hơn (lấy π ≈ 3,14, làm tròn đến mét)?', 'A round lake has radius 50 m and a small island O in the middle. Straight bridges join it to docks A and B, with angle AOB = 120°. Which way from A to B is shorter (use π ≈ 3.14, round to the meter)?'),
            figure: { svg: picLake, alt: q('Hồ tròn, đảo O ở giữa, hai cầu OA và OB dài 50 m tạo góc 120°.', 'A round lake with island O in the middle; bridges OA and OB, 50 m long, make a 120° angle.') },
            options: [
              { text: q('Qua cầu, gần hơn khoảng 5 m', 'The bridges, by about 5 m'), correct: true, feedback: q('Đi qua cầu 100 m, theo bờ khoảng 104,7 m.', 'The bridges are 100 m, the shore about 104.7 m.') },
              { text: q('Theo bờ, gần hơn khoảng 5 m', 'The shore, by about 5 m'), feedback: q('Chênh lệch thì đúng. Con so lại xem con số nào nhỏ hơn.', 'The difference is right. Compare again which of the two lengths is smaller.') },
              { text: q('Theo bờ, gần hơn khoảng 48 m', 'The shore, by about 48 m'), feedback: q('Đoạn bờ chắn góc 120° phải bằng một phần ba vòng hồ. Vòng hồ dài khoảng 314 m, con thử lại nhé.', 'The shore for 120° must be one third of the way round. The whole lake is about 314 m round, so try again.') },
              { text: q('Qua cầu, gần hơn khoảng 109 m', 'The bridges, by about 109 m'), feedback: q('Con đã đi theo phía bờ dài. Từ A sang B còn một phía bờ ngắn hơn.', 'You took the long side of the lake. There is a shorter way along the shore from A to B.') }
            ],
            explain: q('Qua cầu: 50 + 50 = 100 m. Theo cung nhỏ AB: 3,14 · 50 · 120/180 ≈ 104,7 m. Đi qua cầu gần hơn khoảng 4,7 m, làm tròn là 5 m.', 'Over the bridges: 50 + 50 = 100 m. Along the minor arc AB: 3.14 · 50 · 120/180 ≈ 104.7 m. The bridges are shorter by about 4.7 m, which rounds to 5 m.')
          },
          {
            id: 'm9al-a3', type: 'open', kind: 'real-world',
            prompt: q('Quạt giấy xoè góc 150°, nan dài 26 cm. Giấy dán từ chỗ cách trục 10 cm ra tới đầu nan. Tính diện tích giấy một mặt theo π. Một tờ A4 (21 cm × 29,7 cm) có đủ giấy cho mặt quạt không?', 'A paper fan opens to 150°. Its ribs are 26 cm long; paper covers them from 10 cm out to the tip. Find the paper area (one side) in terms of π. Is one A4 sheet (21 cm × 29.7 cm) enough?'),
            figure: { svg: picFan, alt: q('Quạt giấy xoè 150°, nan dài 26 cm, phần giấy bắt đầu cách trục 10 cm.', 'A paper fan open to 150°, ribs 26 cm long, the paper starting 10 cm from the pivot.') },
            points: [
              q('Phần giấy là quạt lớn (bán kính 26 cm) bớt quạt nhỏ (bán kính 10 cm), cùng góc 150°', 'The paper is the large sector (radius 26 cm) minus the small one (radius 10 cm), both 150°'),
              q('Diện tích giấy là 240π cm², khoảng 753,6 cm²', 'The paper area is 240π cm², about 753.6 cm²'),
              q('So với tờ A4 khoảng 623,7 cm² nên một tờ không đủ', 'Compares with A4, about 623.7 cm², so one sheet is not enough')
            ],
            model: q('Quạt lớn trừ quạt nhỏ: π(26² − 10²) · 150/360 = 576π · 150/360 = 240π cm². Với π ≈ 3,14 thì khoảng 753,6 cm². Tờ A4 có diện tích 21 · 29,7 = 623,7 cm², nhỏ hơn phần giấy cần dùng. Vậy một tờ không đủ, dù cắt khéo đến đâu.',
              'Large sector minus small sector: π(26² − 10²) · 150/360 = 576π · 150/360 = 240π cm². With π ≈ 3.14 that is about 753.6 cm². An A4 sheet is 21 · 29.7 = 623.7 cm², less than the paper needed. So one sheet is not enough, however cleverly you cut it.'),
            explain: q('Phần giấy là 150/360 của một hình vành khuyên. So diện tích trước cho biết ngay một tờ có thể đủ hay chắc chắn thiếu.', 'The paper is 150/360 of a ring. Comparing areas first tells you whether one sheet could be enough or is surely too small.')
          }
        ],
        mission: q('Con cắt một hình tròn bằng giấy, gấp đôi ba lần rồi mở ra được 8 phần bằng nhau. Áp sợi chỉ theo viền một phần để đo, rồi so với kết quả tính bằng công thức với góc 45°.',
          'Cut out a paper circle, fold it in half three times and open it: 8 equal parts. Lay a thread along the edge of one part and measure it. Then compare with the formula for a 45° angle.')
      },

      review: {
        cards: [
          { id: 'r-al-arc', front: raw('Viết công thức tính độ dài cung n° của đường tròn bán kính R.', 'Write the arc-length formula for an n° arc of radius R.'), back: raw('l = πRn / 180 (rút gọn từ (n/360) · 2πR).', 'l = πRn / 180 (simplified from (n/360) · 2πR).'), figure: { svg: picArc, alt: q('Độ dài cung tròn.', 'Arc length.') } },
          { id: 'r-al-sec', front: raw('Viết hai công thức tính diện tích hình quạt tròn bán kính R, cung n°.', 'Write both formulas for the area of an n° sector of radius R.'), back: raw('S_q = πR²n / 360 = l · R / 2.', 'S_q = πR²n / 360 = l · R / 2.'), figure: { svg: picSector, alt: q('Diện tích hình quạt.', 'Sector area.') } },
          { id: 'r-al-ann', front: raw('Viết công thức tính diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm bán kính R > r.', 'Write the area formula for an annulus with radii R > r.'), back: raw('S_v = π(R² − r²), lưu ý bình phương từng bán kính trước rồi mới trừ.', 'S_v = π(R² − r²); square each radius first before subtracting.'), figure: { svg: picRing, alt: q('Diện tích hình vành khuyên.', 'Annulus area.') } },
          { id: 'r-al-ratio', front: raw('Trên cùng đường tròn, tỉ số l / C và S_q / S bằng gì?', 'On the same circle, what do l / C and S_q / S equal?'), back: raw('Cả hai đều bằng đúng n / 360.', 'Both equal exactly n / 360.'), figure: { svg: picMap, alt: q('Tỉ lệ n/360.', 'n/360 proportion.') } },
          { id: 'r-al-scale', front: raw('Nếu giữ nguyên góc n° và nhân đôi bán kính R thì l và S_q tăng mấy lần?', 'If angle n° stays fixed and radius R doubles, how do l and S_q scale?'), back: raw('Độ dài cung l tăng gấp 2 lần; diện tích hình quạt S_q tăng gấp 4 lần.', 'Arc length l doubles (2×); sector area S_q quadruples (4×).'), figure: { svg: picScale, alt: q('Hai hình quạt cùng góc, bán kính R và 2R.', 'Two sectors with the same angle, radii R and 2R.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

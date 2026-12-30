/* s3-rain-gauge - Đo mưa bằng chai nhựa: hôm nào mưa nhiều nhất? (Liên môn TNXH 3 Thời tiết x Toán 3 Đo độ dài mm, bảng số liệu).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All rainfall readings (mm) are assumed illustrative data (số liệu giả sử), natural numbers only (Grade 3).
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
  function drop(x, y, s) { return at(x, y, s || 1, path('M0,-9 C-7,2 -7,9 0,9 C7,9 7,2 0,-9 Z', '#0284c7')); }
  function cloud(x, y, s, fill) { return at(x, y, s, path('M-34,14 Q-52,12 -46,-4 Q-40,-14 -28,-10 Q-22,-28 -2,-24 Q12,-36 26,-18 Q46,-20 46,0 Q46,14 32,14 Z', fill || '#cbd5e1', '#64748b')); }
  /* straight-walled gauge: left x, top y, inside width w, height h, water height wh, thick base 8 below the water */
  function gauge(x, y, w, h, wh) {
    return path('M' + x + ',' + (y + h) + ' h' + w + ' v8 h-' + w + ' Z', '#94a3b8', '#334155', 2) + (wh ? path('M' + x + ',' + (y + h - wh) + ' h' + w + ' v' + wh + ' h-' + w + ' Z', '#38bdf8') : '') +
      path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, '', '#334155', 3);
  }
  function grass(x1, x2, y) {
    var d = 'M' + x1 + ',' + y;
    for (var x = x1; x < x2 - 5; x += 12) d += ' l4,-8 l4,8 l4,0';
    return path(d, '', '#15803d', 2.6);
  }
  function house(x, y, s) { return at(x, y, s, path('M-30,40 V-6 H30 V40 Z', '#fde68a', '#92400e') + path('M-44,-4 L0,-36 L44,-4 Z', '#b45309', '#78350f') + path('M-8,40 V14 H10 V40 Z', '#78350f') + path('M-24,4 h12 v12 h-12 Z', '#e0f2fe', '#92400e', 1.8)); }
  function tree(x, y, s) { return at(x, y, s, path('M-6,40 V-4 H6 V40 Z', '#92400e') + path('M-24,8 Q-44,2 -34,-16 Q-36,-36 -12,-38 Q0,-52 14,-38 Q38,-36 34,-14 Q42,4 22,8 Z', '#4ade80', '#15803d')); }
  function bolt(x, y, s) { return at(x, y, s, path('M4,-20 L-12,4 H-1 L-6,22 L12,-4 H1 Z', '#facc15', '#a16207', 2)); }
  function table(x, y, s) {   // small two-column log sheet
    var g = path('M-36,-32 H36 V32 H-36 Z', '#fff', '#475569') + path('M-36,-16 H36 M-36,0 H36 M-36,16 H36 M-4,-32 V32', '', '#475569', 2);
    [-24, -8, 8, 24].forEach(function (ry, i) { g += path('M-28,' + ry + ' h14', '', '#94a3b8', 3) + path('M6,' + ry + ' h' + [20, 12, 24, 16][i], '', '#0284c7', 4); });
    return at(x, y, s, g);
  }

  /* Hook: two empty jars before the rain (rule 51: no water level, the equal levels are the answer) */
  var figHook = card(
    B(200, 32, 'Cùng trận mưa (giả sử)', 'Same rain (assumed)', 22, BLUE) +
    path('M66,124 Q30,122 40,98 Q52,82 78,90 Q92,66 124,74 Q150,62 176,78 Q206,64 236,76 Q264,64 290,80 Q322,72 332,94 Q364,96 356,114 Q350,124 334,124 Z', '#cbd5e1', '#64748b') +
    [66, 92, 118, 144, 236, 262, 288, 314, 340].map(function (x, i) { return drop(x, 142 + (i % 2) * 14); }).join('') +
    gauge(62, 176, 46, 106, 0) + gauge(214, 176, 92, 106, 0) + grass(20, 380, 294) +
    F(144, 238, '? mm') + F(344, 238, '? mm') +
    B(85, 324, 'Lọ hẹp', 'Narrow jar') + B(260, 324, 'Lọ rộng', 'Wide jar'), 364);

  /* Why figure 1: open yard, or right by the eaves and under a tree (the reason is left open for the question below) */
  var picPlace = card(
    box(10, 10, 185, 226, BLUE) + box(205, 10, 185, 226, BLUE) +
    cloud(102, 48, 0.95) + [66, 90, 114, 138].map(function (x, i) { return drop(x, 80 + (i % 2) * 12, 0.9); }).join('') + gauge(88, 116, 30, 46, 16) + grass(22, 180, 172) +
    cloud(298, 44, 0.85) + [234, 262, 290, 318, 346].map(function (x, i) { return drop(x, 72 + (i % 2) * 10, 0.8); }).join('') + house(258, 136, 0.86) + tree(352, 140, 0.72) + gauge(302, 134, 18, 28, 0) + grass(216, 376, 172) +
    B(102, 200, 'Sân trống', 'Open yard') + B(298, 200, 'Vì sao không?', 'Why not here?'), 246);

  /* Why figure 2: equal level in straight jars; zero at the inside bottom, above the thick base */
  var picRead = card(
    box(10, 10, 185, 206, BLUE) + box(205, 10, 185, 206, BLUE) +
    gauge(36, 36, 30, 100, 54) + gauge(98, 36, 72, 100, 54) + '<line x1="24" y1="82" x2="182" y2="82" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6,5"/>' +
    gauge(236, 36, 54, 100, 0) + path('M290,136 h12 M290,111 h8 M290,86 h12 M290,61 h8', '', INK, 2.6) + F(314, 144, '0') +
    path('M364,136 H336', '', ORANGE, 3.6) + path('M340,128 L328,136 L340,144 Z', ORANGE) +
    B(102, 180, 'Cùng mực nước', 'Same level') + B(298, 180, '0 ở đáy trong', '0 at inside base'), 226);

  /* Connect figure: scale 0..30 mm, 3.6 px per mm (0 at y=192, 10 at 156, 20 at 120, 30 at 84). All ticks look the same. */
  var picConnect = card(
    box(10, 10, 380, 216, BLUE) + B(112, 62, 'Sáng nay', 'This morning', 22, BLUE) + B(112, 124, '(giả sử)', '(assumed)', 22, BLUE) + drop(82, 190, 1.3) + drop(112, 182, 1.3) + drop(142, 190, 1.3) +
    '<rect x="222" y="120" width="80" height="72" fill="#38bdf8"/>' + path('M222,192 h80 v8 h-80 Z', '#94a3b8', '#334155', 2) + path('M220,58 V192 H304 V58', '', '#334155', 3) +
    [0, 10, 20, 30].map(function (mm) { var y = 192 - mm * 3.6; return path('M304,' + y + ' h14', '', INK, 2.4) + F(326, y + 8, String(mm), INK, 22, 'start'); }).join('') +
    F(326, 58, 'mm', INK, 22, 'start'), 236);

  /* Flared jar: mouth 120 wide, body 60 wide; scale 2.8 px per mm (0 at y = 176), water at the 30 mm tick */
  var picFlared = card(
    box(10, 10, 380, 206, BLUE) + path('M130,92 H190 V176 H130 Z', '#38bdf8') + path('M100,36 L130,60 V176 H190 V60 L220,36', '', '#334155', 3.2) + path('M130,176 h60 v8 h-60 Z', '#94a3b8', '#334155', 2) +
    [0, 10, 20, 30, 40].map(function (mm) { var y = 176 - mm * 2.8; return path('M192,' + y + ' h14', '', INK, 2.4) + F(214, y + 8, String(mm), INK, 22, 'start'); }).join('') + F(272, 72, 'mm') +
    [112, 136, 160, 184, 208].map(function (x, i) { return drop(x, 22 + (i % 2) * 8, 0.7); }).join('') + B(326, 118, '(giả sử)', '(assumed)', 22, BLUE), 226);

  /* Apply figure: assumed Week 2 table; the bars above it are 4.5 px per mm, all the same colour */
  var figApply = card(
    box(10, 10, 380, 62, BLUE, FILL.blue) + B(200, 36, 'Mưa Tuần 2 (mm, giả sử)', 'Week 2 rain (mm, assumed)', 22, BLUE) +
    path('M11,190 H389 V290 H11 Z', '#fff', '#64748b', 2.2) + path('M11,250 H389' + [1, 2, 3, 4, 5, 6].map(function (i) { return ' M' + (11 + i * 54) + ',190 V290'; }).join(''), '', '#94a3b8', 1.8) +
    [['T2', 'Mon', 8], ['T3', 'Tue', 14], ['T4', 'Wed', 0], ['T5', 'Thu', 22], ['T6', 'Fri', 10], ['T7', 'Sat', 6], ['CN', 'Sun', 0]].map(function (d, i) {
      var x = 38 + i * 54, h = d[2] * 4.5;
      return (h ? path('M' + (x - 16) + ',' + (189 - h) + ' h32 v' + h + ' h-32 Z', '#38bdf8', '#0369a1', 2) : '') + B(x, 214, d[0], d[1]) + F(x, 278, String(d[2]));
    }).join(''), 300);

  /* Summary map: four pictures, one short label each */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="520" rx="16" fill="#f8fafc"/>';
    function band(y, color, pic, vi, en) { return box(12, y, 376, 98, color) + pic + B(264, y + 44, vi, en, 22, color); }
    s += box(12, 10, 376, 66, BLUE, FILL.blue) + B(200, 38, 'ỐNG ĐO MƯA', 'RAIN GAUGE', 22, BLUE);
    s += band(86, GREEN, drop(52, 112, 0.8) + drop(80, 104, 0.8) + drop(108, 112, 0.8) + gauge(66, 122, 28, 40, 14) + grass(26, 136, 172), 'Đặt ở sân trống', 'Open yard');
    s += band(194, BLUE, gauge(44, 208, 40, 62, 0) + path('M84,270 h10 M84,254 h7 M84,238 h10 M84,222 h7', '', INK, 2.4) + F(106, 278, '0') + path('M142,270 H126', '', ORANGE, 3.4) + path('M129,263 L118,270 L129,277 Z', ORANGE), 'Vạch 0 ở đáy trong', '0 at inside base');
    s += band(302, ORANGE, table(80, 351, 1.15), 'Ghi mm mỗi ngày', 'Log mm daily');
    s += band(410, PURPLE, house(112, 464, 0.78) + cloud(56, 438, 0.7, '#94a3b8') + bolt(56, 472, 0.95), 'Đợi hết sấm sét', 'Wait out storms');
    return s + '</svg>';
  })();

  /* Key point cards: the picture carries the idea, the sentence stands under the card */
  var kpOpen = card(cloud(200, 38, 1) + [[150, 86], [188, 70], [212, 74], [250, 86]].map(function (p) { return drop(p[0], p[1], 0.9); }).join('') + gauge(182, 84, 36, 50, 18) + grass(60, 340, 144), 160);
  var kpWall = card(gauge(110, 22, 40, 108, 58) + gauge(206, 22, 92, 108, 58) + '<line x1="84" y1="72" x2="324" y2="72" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6,5"/>', 160);
  var kpZero = card(gauge(144, 22, 66, 108, 0) + path('M210,130 h14 M210,103 h9 M210,76 h14 M210,49 h9', '', INK, 2.6) + F(238, 138, '0') + path('M294,130 H266', '', ORANGE, 3.8) + path('M270,122 L257,130 L270,138 Z', ORANGE), 160);
  var kpMath = card(table(130, 80, 1.6) + path('M224,130 H344', '', INK, 2.6) + path('M234,129 v-46 h24 v46 Z M272,129 v-86 h24 v86 Z M310,129 v-28 h24 v28 Z', '#38bdf8', '#0369a1', 2), 160);

  KL.registerLesson({
    id: 's3-rain-gauge',
    version: 3,
    minutes: 22,
    summary: {
      vi: 'Tự làm ống đo mưa bằng chai nhựa, làm sao đọc đúng vạch mm và biết hôm nào mưa nhiều nhất?',
      en: 'With a plastic bottle rain gauge, how do you read mm accurately and find the wettest day?'
    },

    terms: [
      { vi: 'lượng mưa', en: 'rainfall', note: { vi: 'chiều cao lớp nước mưa rơi xuống mặt phẳng, đo bằng mi-li-mét (mm)', en: 'depth of rainwater collected on a flat surface, measured in millimetres (mm)' } },
      { vi: 'ống đo mưa (vũ kế)', en: 'rain gauge', note: { vi: 'ống thẳng thành có vạch chia mm đặt ngoài trời để đo lượng mưa', en: 'straight-walled cylinder with a mm scale placed outdoors to measure rain' } },
      { vi: 'mi-li-mét (mm)', en: 'millimetre (mm)', note: { vi: 'đơn vị đo độ dài nhỏ dùng để đo chiều cao mực nước mưa, 10 mm = 1 cm', en: 'small length unit used for rain depth, where 10 mm equals 1 cm' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Tự làm ống đo mưa đơn giản (S4W)', en: 'DIY simple rain gauge (S4W)' },
        url: 'https://www.youtube.com/watch?v=dA8c5eH_Kmc' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'STEM mô hình đo lượng mưa và cảnh báo lũ', en: 'STEM rain gauge and flood alert model' },
        url: 'https://www.youtube.com/watch?v=N4_SdW0o7kw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Thực hành STEM đo lượng mưa ngoài trời', en: 'Hands-on STEM rainfall measurement' },
        url: 'https://www.youtube.com/watch?v=abLW1jm-AhA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách làm ống đo mưa bằng chai nhựa cho bé (tiếng Anh)', en: 'How to make a rain gauge science experiment for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to make a rain gauge science experiment for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc bảng số liệu lượng mưa lớp 3 (tiếng Anh)', en: 'Reading rainfall bar graph and table grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('reading rainfall bar graph and table grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Đặt hai lọ thẳng thành ngoài sân trống (giả sử): một lọ miệng hẹp, một lọ miệng rộng gấp đôi. Sau trận mưa, Nam nhìn hai lọ rồi nói: "Lọ miệng rộng hơn nên mực mưa đo bằng mm phải cao gấp đôi!"',
          en: 'Two straight-walled jars sit in an open yard (assumed): one narrow, one twice as wide. After a storm, Nam says: "The wide jar catches more water, so its mm level must be twice as high!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Một lọ hẹp và một lọ rộng, thẳng thành, còn trống, đặt ngoài trời dưới cùng một trận mưa (giả sử).', en: 'One narrow and one wide straight-walled jar, still empty, outdoors in the same rain (assumed).' }
        },
        prompt: { vi: 'Theo con, nhận xét của Nam đúng hay sai?', en: 'Is Nam’s claim right or wrong?' },
        options: [
          { text: { vi: 'Đúng, lọ rộng gấp đôi thì mực nước cao gấp đôi', en: 'Right, twice as wide means twice the water height' } },
          { text: { vi: 'Sai, lọ hẹp mới có mực nước cao hơn gấp đôi', en: 'Wrong, the narrow jar gets twice as high instead' } },
          { text: { vi: 'Sai, hai lọ thẳng thành có mực nước cao bằng nhau', en: 'Wrong, both straight jars reach the same mm height' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Sai!** Lọ rộng hứng được nhiều giọt nước hơn nhưng đáy cũng rộng tương ứng, nên chiều cao mực nước (**15 mm**) ở hai lọ thẳng thành (miệng và đáy rộng như nhau) **bằng nhau**, miễn là nước chưa tràn.',
          en: '**Wrong!** The wide jar catches more rain, yet its base is equally wider, so the water depth (**15 mm**) in both straight-walled jars (same width top to bottom) is **identical**, as long as neither overflows.'
        }
      },

      explore: {
        intro: {
          vi: '**Trò 1:** bấm từng ngày để đọc mưa Tuần 1 (giả sử). **Trò 2:** cho mưa vào bốn hộp, xem hộp nào đo đúng.',
          en: '**Game 1:** tap each day to read Week 1 rainfall (assumed). **Game 2:** make it rain into four boxes and see which one measures correctly.'
        },
        widget: 's3-rain-gauge/rain-gauge',
        tasks: [
          { id: 'try-dry', auto: true, text: { vi: 'Bấm xem một ngày trời không mưa (0 mm).', en: 'Inspect a dry day with no rain (0 mm).' } },
          { id: 'check-wettest', auto: true, text: { vi: 'Tìm ngày mưa nhiều nhất trong tuần.', en: 'Find the wettest day of the week.' } },
          { id: 'check-total', auto: true, text: { vi: 'Tính tổng lượng mưa ba ngày T4, T5 và T6.', en: 'Find the total rainfall for Wed, Thu, and Fri.' } },
          { id: 'box-odd', auto: true, text: { vi: 'Ở trò 2, cho mưa rồi tìm một hộp chứng tỏ Nam nói sai.', en: 'In game 2, make it rain and find a box that proves Nam wrong.' } },
          { id: 'box-rule', auto: true, text: { vi: 'Chọn kiểu hộp đo mưa đúng.', en: 'Choose the kind of box that measures rain correctly.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đo mưa chính xác cần đặt ống đúng chỗ và đọc đúng vạch mm.',
            en: 'Accurate rain data needs an open spot and careful mm reading.'
          } },
          { type: 'chain', title: { vi: 'Cách đặt ống đo mưa và đọc vạch mm', en: 'Placing the gauge and reading mm' }, items: [
            { svg: picPlace, alt: { vi: 'Hai hình: ống đo ở giữa sân trống; ống đo đặt giữa ngôi nhà và cái cây, có câu hỏi vì sao không.', en: 'Two pictures: a gauge in the middle of an open yard; a gauge between a house and a tree, asking why not here.' },
              text: { vi: 'Đặt ống ngoài **sân trống**, nơi mưa rơi thẳng vào.', en: 'Place the gauge in an **open yard**, where rain falls straight in.' } },
            { svg: picRead, alt: { vi: 'Lọ hẹp và lọ rộng có cùng mực nước; một ống có mũi tên chỉ vạch 0 ở mặt đáy bên trong.', en: 'A narrow and a wide jar with the same water level; a gauge with an arrow to the 0 tick at the inside bottom.' },
              text: { vi: 'Căn **vạch 0 ở đáy trong** và đổ sạch ống sau khi ghi.', en: 'Align **0 mm at the inside bottom** and empty it after logging.' } }
          ] },
          { type: 'check', question: { id: 's3rg-c1', type: 'mcq',
            prompt: { vi: 'Cùng trận mưa, ống ở sân trống đo 6 mm, ống sát hiên đo 45 mm (giả sử). Nên tin số nào?', en: 'In the same rain, a jar in the open yard reads 6 mm, one by the porch reads 45 mm (assumed). Which should you trust?' },
            options: [
              { text: { vi: 'Tin số 6 mm, vì ống kia hứng thêm nước mái', en: '6 mm; that other jar caught roof water' }, correct: true, feedback: { vi: 'Đúng. Nước từ mái dồn xuống nên ống sát hiên đo cao hơn mưa thật.', en: 'Yes. Water runs off the roof, so the porch jar reads more than the real rain.' } },
              { text: { vi: 'Tin số 45 mm, vì ống đó hứng được nhiều hơn', en: '45 mm; that jar caught much more water' }, feedback: { vi: 'Nhiều hơn chưa chắc đúng hơn. Nước thừa ở đâu chảy tới?', en: 'More is not always right. Where did the extra water come from?' } },
              { text: { vi: 'Cộng cả hai số lại thì mới đủ lượng nước mưa', en: 'Add both numbers to get all of the rain' }, feedback: { vi: 'Hai ống đo cùng một trận mưa, cộng lại là đếm hai lần.', en: 'Both jars measured the same rain. Adding counts it twice.' } },
              { text: { vi: 'Số nào cũng được, vì là cùng một trận mưa', en: 'Either one, as it was the very same rain' }, feedback: { vi: 'Cùng trận mưa thì hai số phải gần nhau. Lệch nhiều là có ống đặt sai chỗ.', en: 'The same rain should give close numbers. A big gap means a bad spot.' } }
            ],
            explain: { vi: 'Ở sân trống, mưa rơi thẳng vào ống. Sát hiên, ống còn hứng thêm nước từ mái.', en: 'In an open yard rain falls straight in. By the porch, the jar also catches roof water.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**An toàn khi đo mưa:** Đợi tạnh hẳn **sấm sét** mới ra sân đọc vạch mm, và **đổ sạch nước** sau khi đo để không đọng nước sinh muỗi.',
            en: '**Rain gauge safety:** Wait until **lightning and thunder** stop before going outside, and **empty the bottle** after reading so mosquitoes cannot breed.'
          } },
          { type: 'check', question: { id: 's3rg-c2', type: 'mcq',
            prompt: { vi: 'Cùng một ống đo, Lan nhìn từ trên cao xuống, Nam cúi cho mắt ngang mặt nước. Ai đọc mm đúng hơn?', en: 'Same gauge: Lan looks down from above, Nam bends to be level with the water. Who reads mm better?' },
            options: [
              { text: { vi: 'Nam, vì Lan nhìn xiên nên thấy lệch vạch', en: 'Nam, as Lan’s slanted view shifts the tick' }, correct: true, feedback: { vi: 'Đúng. Nhìn xiên thì mắt thấy mặt nước nằm ở vạch khác.', en: 'Yes. From a slant, the water seems to sit at a different tick.' } },
              { text: { vi: 'Lan, vì đứng cao thì thấy rõ cả ống đo', en: 'Lan, as from above you see the whole jar' }, feedback: { vi: 'Thấy cả ống nhưng mắt nhìn xiên, nên vạch bị lệch.', en: 'You see the whole jar, but at a slant, so the tick shifts.' } },
              { text: { vi: 'Cả hai, vì nước trong ống vẫn đứng yên', en: 'Both, as the water in the jar stays still' }, feedback: { vi: 'Nước đứng yên, nhưng chỗ đặt mắt khác nhau cho hai số khác nhau.', en: 'The water is still, but different eye positions give different numbers.' } },
              { text: { vi: 'Không ai, vì phải đổ nước ra cốc mới đo', en: 'Neither, as it must first go into a cup' }, feedback: { vi: 'Đổ sang cốc khác thì mực nước đổi, không còn đúng số mm mưa.', en: 'In another cup the level changes, so it no longer shows the rain in mm.' } }
            ],
            explain: { vi: 'Mắt ngang mặt nước thì đọc đúng vạch. Nhìn từ trên xuống hay từ dưới lên đều bị lệch.', en: 'Keep your eyes level with the water to read the right tick. Looking from above or below shifts it.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình: ống ở sân trống, vạch 0 ở đáy ống, bảng ghi, mây có tia chớp cạnh ngôi nhà.', en: 'Four pictures: a gauge in an open yard, the 0 mark at the base, a log table, a storm cloud by a house.' },
          caption: { vi: 'Tóm tắt cách làm ống đo mưa, đọc vạch mm và phân tích bảng số liệu tuần.', en: 'Summary of making a rain gauge, reading mm, and analysing weekly data.' }
        },
        keyPoints: [
          { svg: kpOpen, alt: { vi: 'Mưa rơi thẳng vào ống đo giữa bãi cỏ trống.', en: 'Rain falls straight into a gauge on open grass.' },
            text: { vi: 'Đặt ống đo mưa ở sân trống.', en: 'Place rain gauge in open yard.' } },
          { svg: kpWall, alt: { vi: 'Ống hẹp và ống rộng, mực nước cao bằng nhau.', en: 'A narrow and a wide gauge with equal water levels.' },
            text: { vi: 'Ống thẳng thành đo cùng mực mm.', en: 'Straight walls give same mm height.' } },
          { svg: kpZero, alt: { vi: 'Mũi tên chỉ vạch 0 ở mặt đáy bên trong ống.', en: 'An arrow points to the 0 tick at the inside bottom.' },
            text: { vi: 'Đặt vạch 0 ngay đáy trong ống.', en: 'Align 0 mm at inside bottom.' } },
          { svg: kpMath, alt: { vi: 'Bảng ghi và ba cột cao thấp khác nhau.', en: 'A log table and three bars of different heights.' },
            text: { vi: 'Ghi bảng mm để so các ngày.', en: 'Log daily mm to compare days.' } }
        ],
        links: [
          { lesson: 's3-climate-temps', note: { vi: 'Bài Nhiệt độ các vùng khí hậu giúp con mở rộng cách đọc số liệu thời tiết.', en: 'Climate temperatures extends reading weather data across regions.' } },
          { lesson: 'm3-measure', note: { vi: 'Bài Đo lường ôn lại đơn vị mm, cm và cách đặt thước thẳng từ vạch 0.', en: 'Measurement reviews mm, cm, and aligning rulers from 0.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3rg-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Ống đo mưa sáng nay (giả sử), thước chia 0, 10, 20, 30 mm, trong ống có nước màu xanh.', en: 'This morning’s rain gauge (assumed), a scale marked 0, 10, 20, 30 mm, with blue water inside.' }
            },
            prompt: { vi: 'Nhìn ống đo mưa nối bài Đo lường (giả sử). Mực nước đang ở vạch bao nhiêu mm và bằng mấy cm?', en: 'Look at the rain gauge (assumed). What is the water level in mm, and how many cm is that?' },
            options: [
              { text: { vi: '20 mm và bằng 2 cm', en: '20 mm, which equals 2 cm' }, correct: true, feedback: { vi: 'Chuẩn! Mực nước ngang vạch 20 mm, và vì 10 mm = 1 cm nên 20 mm = 2 cm.', en: 'Spot on! The water hits 20 mm, and since 10 mm = 1 cm, 20 mm = 2 cm.' } },
              { text: { vi: '20 mm và bằng 20 cm', en: '20 mm, which equals 20 cm' }, feedback: { vi: 'Đọc 20 mm đúng rồi, nhưng 10 mm mới bằng 1 cm. Con đổi lại sang cm nhé.', en: 'Reading 20 mm is right, but 10 mm equals 1 cm. Convert to cm again.' } },
              { text: { vi: '10 mm và bằng 1 cm', en: '10 mm, which equals 1 cm' }, feedback: { vi: 'Con dóng ngang từ mặt nước sang thước xem trúng vạch nào.', en: 'Trace straight across from the water to the scale and see which tick it meets.' } },
              { text: { vi: '30 mm và bằng 3 cm', en: '30 mm, which equals 3 cm' }, feedback: { vi: 'Vạch 30 mm nằm cao hơn mặt nước.', en: 'The 30 mm tick is above the water.' } }
            ],
            explain: { vi: 'Mặt nước ở vạch 20 mm; đổi sang cm: 20 mm = 2 cm (vì 10 mm = 1 cm).', en: 'Water is at 20 mm; since 10 mm = 1 cm, 20 mm = 2 cm.' } },

          { id: 's3rg-p6', type: 'mcq', kind: 'find-error',
            figure: {
              svg: picFlared,
              alt: { vi: 'Lọ có miệng loe rộng hơn thân (giả sử). Thước ở thân lọ có vạch 0 ngang đáy trong, nước ngang vạch 30 mm.', en: 'A jar whose mouth is wider than its body (assumed). The scale starts at 0 on the inside base, and the water is at 30 mm.' }
            },
            prompt: { vi: 'Bình hứng mưa bằng lọ này. Bình nói: “Trời mưa đúng 30 mm.” Con nghĩ sao?', en: 'Binh collects rain in this jar and says: “It rained exactly 30 mm.” What do you think?' },
            options: [
              { text: { vi: 'Bình sai, mưa thật ít hơn 30 mm', en: 'Binh is wrong; the real rain is less than 30 mm' }, correct: true, feedback: { vi: 'Đúng! Miệng rộng hứng thêm nước, dồn vào thân hẹp nên mực nước cao hơn mưa thật.', en: 'Right! The wide mouth catches extra water, so the level in the narrow body is higher than the real rain.' } },
              { text: { vi: 'Bình đúng, vì thước chỉ 30 mm', en: 'Binh is right, as the scale shows 30 mm' }, feedback: { vi: 'Con đọc thước đúng rồi. Giờ con so miệng lọ với thân lọ xem.', en: 'You read the scale correctly. Now compare the mouth of the jar with its body.' } },
              { text: { vi: 'Bình sai, mưa thật nhiều hơn 30 mm', en: 'Binh is wrong; the real rain is more than 30 mm' }, feedback: { vi: 'Miệng lọ này hứng được nhiều nước hay ít nước hơn lọ thẳng?', en: 'Does this mouth catch more or less water than a straight jar?' } }
            ],
            explain: { vi: 'Lọ chỉ đo đúng khi miệng rộng bằng thân. Lọ loe làm nước dâng cao hơn mưa thật.', en: 'A jar is right only when its mouth is as wide as its body. A flared jar reads more than the real rain.' } },

          { id: 's3rg-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hai ống giống hệt nhau đặt cạnh nhau. Sau trận mưa, ống của Nam chỉ 18 mm, ống của Lan chỉ 28 mm (giả sử). Lan có thể đã sai ở đâu?', en: 'Two identical gauges stand side by side. After the rain Nam’s reads 18 mm and Lan’s reads 28 mm (assumed). What may Lan have done wrong?' },
            options: [
              { text: { vi: 'Dán vạch 0 ngang mặt bàn, tính cả đáy chai', en: 'Set 0 at table level, counting the base' }, correct: true, feedback: { vi: 'Đúng. Đáy chai dày cũng bị tính vào, nên số đo cao hơn mưa thật.', en: 'Yes. The thick base was counted too, so it reads more than the real rain.' } },
              { text: { vi: 'Dán vạch 0 cao hơn mặt đáy bên trong chai', en: 'Set 0 higher than the inside bottom' }, feedback: { vi: 'Dán cao hơn thì số đọc được sẽ nhỏ đi, không lớn lên.', en: 'With 0 set higher, the reading gets smaller, not bigger.' } },
              { text: { vi: 'Để một ít nước mưa bắn ra ngoài miệng chai', en: 'Let some rain splash out of the top' }, feedback: { vi: 'Nước bắn ra ngoài thì mực nước thấp hơn.', en: 'If water splashes out, the level is lower.' } },
              { text: { vi: 'Đọc nhầm xăng-ti-mét thành mi-li-mét rồi', en: 'Mixed up centimetres and millimetres' }, feedback: { vi: 'Nhầm hai đơn vị này thì số sai gấp 10 lần, không phải hơn 10.', en: 'That mix-up makes it 10 times off, not 10 more.' } }
            ],
            explain: { vi: 'Vạch 0 phải ở mặt đáy bên trong. Dán thấp hơn thì đáy chai cũng bị tính là mưa.', en: 'Zero belongs at the inside bottom. Set it lower and the base is counted as rain.' } },

          { id: 's3rg-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tuần này vườn trường được 19 mm nước mưa (giả sử). Bác bảo vệ muốn nước mưa và nước tưới cộng lại bằng 36 mm. Bác cần tưới thêm bao nhiêu mm?', en: 'This week the school garden got 19 mm of rain (assumed). The caretaker wants rain and watering together to make 36 mm. How many mm of water must be added?' },
            answer: 17, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 27, feedback: { vi: 'Con xem lại phép trừ có nhớ ở hàng chục.', en: 'Check the borrowing in the tens place.' } },
              { value: 55, feedback: { vi: '55 là 36 cộng 19. Đề hỏi phần còn thiếu để đủ 36 mm.', en: '55 is 36 plus 19. The question asks for the gap up to 36 mm.' } }
            ],
            wrongFeedback: { vi: 'Đã có 19 mm, còn thiếu bao nhiêu mm nữa thì đủ 36 mm?', en: 'There are 19 mm already. How many more make 36 mm?' },
            explain: { vi: '36 − 19 = 17 (mm).', en: '36 − 19 = 17 mm.' } },

          { id: 's3rg-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sáng Thứ Hai đo được 12 mm nhưng con quên đổ nước đi. Sáng Thứ Ba thước chỉ 20 mm (giả sử). Riêng ngày Thứ Ba mưa bao nhiêu mm?', en: 'Monday read 12 mm and you forgot to empty the jar. Tuesday reads 20 mm (assumed). How much rained on Tuesday alone?' },
            options: [
              { text: { vi: '8 mm', en: '8 mm' }, correct: true, feedback: { vi: 'Đúng! Nước cũ 12 mm vẫn còn trong ống, nên mưa riêng Thứ Ba là 20 − 12 = 8 mm.', en: 'Right! Monday’s 12 mm stayed inside, so Tuesday’s rain is 20 − 12 = 8 mm.' } },
              { text: { vi: '20 mm', en: '20 mm' }, feedback: { vi: '20 mm là tổng cả hai ngày gộp lại vì sáng Thứ Hai chưa đổ ống.', en: '20 mm is both days combined because Monday’s water was not emptied.' } },
              { text: { vi: '32 mm', en: '32 mm' }, feedback: { vi: '12 + 20 = 32 là cộng trùng lượng mưa Thứ Hai thêm một lần nữa.', en: '12 + 20 = 32 double-counts Monday’s rain.' } },
              { text: { vi: '12 mm', en: '12 mm' }, feedback: { vi: '12 mm là mưa của Thứ Hai; con tìm xem mực nước tăng thêm bao nhiêu nhé.', en: '12 mm was Monday\'s rain; work out how much higher the water rose.' } }
            ],
            explain: { vi: 'Phải trừ phần nước cũ còn sót lại: 20 − 12 = 8 mm.', en: 'Subtract the leftover water from Monday: 20 − 12 = 8 mm.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng lượng mưa Tuần 2 (giả sử) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed Week 2 rainfall table above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng lượng mưa Tuần 2 (giả sử, mm): T2: 8, T3: 14, T4: 0, T5: 22, T6: 10, T7: 6, CN: 0.', en: 'Assumed Week 2 rainfall (mm): Mon 8, Tue 14, Wed 0, Thu 22, Fri 10, Sat 6, Sun 0.' }
        },
        questions: [
          { id: 's3rg-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vườn trường không cần bơm nước nếu cả tuần mưa đạt từ 50 mm trở lên (giả sử). Theo bảng Tuần 2 trên, tổng lượng mưa 7 ngày là bao nhiêu mm?', en: 'The school garden skips pumping if weekly rain reaches 50 mm (assumed). From the Week 2 table above, what is the 7-day total in mm?' },
            answer: 60, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 54, feedback: { vi: 'Con bỏ sót một ngày có mưa cuối tuần rồi.', en: 'You missed one rainy day at the weekend.' } }
            ],
            wrongFeedback: { vi: 'Cộng lần lượt từng ngày trong bảng, đánh dấu ngày đã cộng.', en: 'Add day by day from the table and tick each day you add.' },
            explain: { vi: '8 + 14 + 0 + 22 + 10 + 6 + 0 = 60 (mm), vượt mức 50 mm nên vườn đủ nước.', en: '8 + 14 + 0 + 22 + 10 + 6 + 0 = 60 mm, above 50 mm so no pumping is needed.' } },

          { id: 's3rg-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Trong bảng Tuần 2 trên, ngày mưa nhiều nhất hơn Thứ Hai bao nhiêu mm?', en: 'In the Week 2 table above, how many more mm fell on the wettest day than on Monday?' },
            answer: 14, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 30, feedback: { vi: '30 là hai ngày cộng lại. Đề hỏi hơn bao nhiêu.', en: '30 is the two days added. The question asks how many more.' } }
            ],
            wrongFeedback: { vi: 'Tìm ngày có số lớn nhất trong bảng, rồi so với Thứ Hai.', en: 'Find the biggest number in the table, then compare it with Monday.' },
            explain: { vi: '22 − 8 = 14 (mm).', en: '22 − 8 = 14 mm.' } },

          { id: 's3rg-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao các bác nông dân và đài khí tượng đều cần theo dõi lượng mưa (mm) mỗi ngày?', en: 'Why do farmers and weather stations track daily rainfall in mm?' },
            options: [
              { text: { vi: 'Để biết lúc cần tưới và lúc dễ bị ngập', en: 'To know when to water or expect floods' }, correct: true, feedback: { vi: 'Chính xác! Mưa ít thì cần tưới thêm, còn mưa quá to nhiều ngày liền cần khơi rãnh, cảnh báo lũ.', en: 'Exact! Light rain means watering crops; heavy rain warns of flooding.' } },
              { text: { vi: 'Để biết hôm nay trời nóng hay trời lạnh', en: 'To know whether today is hot or cold' }, feedback: { vi: 'Nóng hay lạnh thì đo bằng nhiệt kế, không phải ống đo mưa.', en: 'Hot or cold is measured with a thermometer, not a rain gauge.' } },
              { text: { vi: 'Để biết ngày mai gió thổi mạnh hay nhẹ', en: 'To know how strong tomorrow’s wind will be' }, feedback: { vi: 'Ống đo mưa chỉ cho biết lượng nước đã rơi, không đo gió.', en: 'A rain gauge shows the rain that fell, not the wind.' } },
              { text: { vi: 'Để biết chắc chắn ngày mai có mưa không', en: 'To know for sure if it rains tomorrow' }, feedback: { vi: 'Số đo là mưa đã rơi. Muốn đoán ngày mai cần thêm nhiều số liệu khác.', en: 'It measures rain already fallen. A forecast needs much more data.' } }
            ],
            explain: { vi: 'Số liệu lượng mưa giúp nông dân chủ động tưới tiêu và giúp địa phương cảnh báo ngập, lũ kịp thời.', en: 'Rainfall data guides irrigation for crops and provides early flood warnings.' } },

          { id: 's3rg-a4', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bể bơi có thành thẳng đứng, không ai dùng. Đêm qua mưa 15 mm (giả sử), chỉ có nước mưa rơi thẳng vào bể và bể không tràn. Nước bể dâng thêm bao nhiêu?', en: 'A pool has upright walls and nobody used it. Last night it rained 15 mm (assumed); only rain falling straight in was added and nothing overflowed. How much did the water rise?' },
            options: [
              { text: { vi: '15 mm, vì thành bể thẳng đứng', en: '15 mm, as the walls are upright' }, correct: true, feedback: { vi: 'Đúng! Bể bơi cũng như một ống đo mưa rất to.', en: 'Right! The pool works like a very big rain gauge.' } },
              { text: { vi: 'Nhiều hơn 15 mm, vì bể rất rộng', en: 'More than 15 mm, as the pool is wide' }, feedback: { vi: 'Bể rộng hứng nhiều nước hơn, nhưng đáy bể cũng rộng như miệng.', en: 'A wide pool catches more water, but its base is just as wide as its top.' } },
              { text: { vi: 'Ít hơn 15 mm, vì nước trải rộng ra', en: 'Less than 15 mm, as the water spreads out' }, feedback: { vi: 'Nước trải rộng, nhưng bể cũng hứng mưa trên khắp mặt rộng ấy.', en: 'The water spreads, but the pool also catches rain over that whole width.' } }
            ],
            explain: { vi: 'Miệng rộng bằng đáy thì nước dâng đúng bằng lượng mưa, dù là lọ nhỏ hay bể to.', en: 'When the top is as wide as the base, the water rises by exactly the rainfall, in a small jar or a big pool.' } },

          { id: 's3rg-a5', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ống đo đặt ở sân trường Lan chỉ 20 mm (giả sử). Lan nói: “Hôm nay cả tỉnh mưa 20 mm.” Nói vậy đã chắc chưa?', en: 'The gauge in Lan’s school yard reads 20 mm (assumed). Lan says: “The whole province had 20 mm today.” Is that certain?' },
            options: [
              { text: { vi: 'Chưa chắc, nơi khác có thể mưa khác', en: 'Not yet; other places may have had other rain' }, correct: true, feedback: { vi: 'Đúng! Một ống chỉ cho biết mưa ở chỗ đặt ống.', en: 'Right! One gauge only tells you the rain where it stands.' } },
              { text: { vi: 'Chắc rồi, vì ống đặt ở sân trống', en: 'Yes, as the gauge stands in an open yard' }, feedback: { vi: 'Đặt đúng chỗ thì đo đúng ở sân trường. Còn nơi khác thì sao?', en: 'A good spot gives a correct reading for the school. What about other places?' } },
              { text: { vi: 'Chắc rồi, vì cả tỉnh chung bầu trời', en: 'Yes, as the province shares one sky' }, feedback: { vi: 'Có khi con phố này mưa mà phố bên lại tạnh.', en: 'Sometimes one street gets rain while the next stays dry.' } }
            ],
            explain: { vi: 'Muốn biết mưa cả tỉnh, người ta đặt ống đo ở nhiều nơi rồi so các số với nhau.', en: 'To learn about a whole province, people place gauges in many spots and compare the numbers.' } }
        ],
        mission: {
          vi: 'Cuối tuần này con thử cùng người lớn cắt một chai nhựa thẳng thành, dán thước mm từ đáy trong, đặt ngoài sân trống và ghi lượng mưa 3 ngày nhé.',
          en: 'This weekend, cut a straight plastic bottle with an adult, tape a mm ruler from the inside base, place it in an open yard, and log 3 days of rain.'
        }
      },

      review: {
        cards: [
          { id: 's3rg-r1', front: { vi: 'Ngày không có giọt mưa nào rơi, bảng lượng mưa ghi mấy mm?', en: 'On a completely dry day with no rain, what does the table record?' },
            back: { vi: '0 mm (trời không mưa).', en: '0 mm (no rainfall).' } },
          { id: 's3rg-r2', front: { vi: 'Sau khi đọc và ghi lượng mưa mỗi sáng, con cần làm gì với ống đo mưa?', en: 'After reading and logging rainfall each morning, what should you do with the gauge?' },
            back: { vi: 'Đổ sạch nước cũ đi để ngày hôm sau đo đúng lượng mưa mới.', en: 'Empty the old water so the next day measures only new rain.' } },
          { id: 's3rg-r3', front: { vi: 'Nên đặt ống đo mưa ở đâu để số đo chính xác nhất?', en: 'Where should you place a rain gauge for the most accurate reading?' },
            back: { vi: 'Ở nơi sân trống, mặt đất bằng phẳng, cách xa tán cây và mái nhà.', en: 'On flat ground in an open yard, away from trees and roofs.' } },
          { id: 's3rg-r4', front: { vi: 'Ngày đầu mưa 16 mm, ngày sau mưa 19 mm (giả sử). Cả hai ngày mưa mấy mm?', en: 'Day 1 had 16 mm and Day 2 had 19 mm (assumed). What is the total?' },
            back: { vi: '16 + 19 = 35 mm.', en: '16 + 19 = 35 mm.' } },
          { id: 's3rg-r5', front: { vi: 'Đang có sấm sét thì có ra đọc ống đo mưa không?', en: 'Do you go out to read the gauge while there is thunder?' },
            back: { vi: 'Không. Ở trong nhà, đợi hết sấm sét rồi mới ra.', en: 'No. Stay indoors and wait until the storm is over.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

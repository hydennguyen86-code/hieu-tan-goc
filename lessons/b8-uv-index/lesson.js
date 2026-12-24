/* b8-uv-index - Chỉ số UV giữa trưa: lúc nào da và mắt cần che? (Liên môn KHTN 8 Da x Toán 8 Đồ thị hàm số).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 8 (Bài 37: Da và điều hòa thân nhiệt) & Toán 8 Tập 2 (Chương VII: Đồ thị hàm số).
 * UV Index bands (High 6–7), height and surface reflection: WHO / WMO / UNEP / ICNIRP, Global Solar UV Index: A Practical Guide (2002),
 *   https://www.who.int/publications/i/item/9241590076 — the guide itself was read only as excerpts (24/12/2026).
 * Protection marks 3 and 8: WHO, Radiation: The ultraviolet (UV) index (20/06/2022), https://www.who.int/news-room/questions-and-answers/item/radiation-the-ultraviolet-(uv)-index
 * Cloud, height, skin colour: WHO, Ultraviolet radiation (21/06/2022), https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation
 * Sunscreen every two hours and after swimming, UV400: WHO (16/07/2024), https://www.who.int/news-room/questions-and-answers/item/radiation-protecting-against-skin-cancer
 * Shadow Rule: US EPA (updated 15/06/2026, read 24/12/2026), https://www.epa.gov/sunsafety/uv-index-scale-0 — this page puts 3–7 in one group.
 * Vitamin D: NIH Office of Dietary Supplements, https://ods.od.nih.gov/factsheets/VitaminD-Consumer/ (opened by the lot reviewer, 24/12/2026).
 * All hourly UV curves and trip scenarios are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#0f172a', SLATE = '#334155', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  /* Labels: VI 23 / EN 18 for bilingual text, 21 or more for text shared by both languages (rule 91, width 400). */
  function B(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function N(x, y, text, color, size, anchor) { return T(x, y, text, text, { size: size || 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(a, b, c, d, color, w, extra) { return path('M' + a + ',' + b + 'L' + c + ',' + d, 'none', color, w, extra); }
  function box(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function dot(x, y, r, fill, stroke, w, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (extra ? ' ' + extra : '') + '/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function sun(r) {
    var s = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, c = Math.cos(a), d = Math.sin(a); s += line((c * (r + 3)).toFixed(1), (d * (r + 3)).toFixed(1), (c * (r + 8)).toFixed(1), (d * (r + 8)).toFixed(1), '#f59e0b', 3); }
    return s + dot(0, 0, r, '#facc15', '#d97706', 2);
  }
  function cloud(fill) { return path('M-34,10Q-44,-8 -24,-10Q-14,-28 6,-18Q28,-22 30,-4Q42,8 28,10Z', fill, SLATE, 1.8); }

  /* A person 1.6 m tall in the sun. The shadow is always on the side away from the sun; the ray runs from the sun over the top of the head to the end of the shadow.
   * x, base: the feet; m: shadow length in metres; h: height of the person in px; reach: distance from the head to the sun; side: 1 = sun at the left, -1 = sun at the right. */
  var TALL = 1.6;
  function person(h, color) { return dot(0, -h + 7, 7, '#fcd9b6', '#9a3412', 1.5) + box(-7, -h + 15, 14, +(h * 0.42).toFixed(1), color || '#2563eb', null, 4) + line(-4, -h * 0.4, -4, -3, SLATE, 5) + line(4, -h * 0.4, 4, -3, SLATE, 5); }
  function inSun(x, base, m, h, reach, side, r) {
    var L = m / TALL * h, d = Math.sqrt(L * L + h * h), sx = x - side * L / d * reach, sy = base - h - h / d * reach, ex = x + side * L;
    return '<g data-sunlit="' + m + '" data-person="' + x + ',' + base + ',' + h + '">' + line(sx.toFixed(1), sy.toFixed(1), ex.toFixed(1), base, '#f59e0b', 2.5, 'stroke-dasharray="6 6"') +
      '<g transform="translate(' + sx.toFixed(1) + ',' + sy.toFixed(1) + ')" data-sun="' + sx.toFixed(2) + ',' + sy.toFixed(2) + '">' + sun(r || 13) + '</g>' +
      line(x, base, ex.toFixed(1), base, '#475569', 9, 'data-shadow="' + x + ',' + ex.toFixed(2) + '"') + '<g transform="translate(' + x + ',' + (base - 2) + ')">' + person(h - 2) + '</g></g>';
  }
  function thermo(x, y, level, color) { return box(x - 7, y - 66, 14, 66, '#fff', '#64748b', 7) + box(x - 3, y - 4 - level, 6, level, color, null, 2) + dot(x, y + 4, 11, color, '#64748b', 2); }

  /* The five UV bands of the WHO guide (2002) */
  var BANDS = [
    { r: '0–2', vi: 'Thấp', en: 'Low', soft: '#dcfce7', ink: '#166534', c: '#4ade80' },
    { r: '3–5', vi: 'Trung bình', en: 'Moderate', soft: '#fef9c3', ink: '#854d0e', c: '#fde047' },
    { r: '6–7', vi: 'Cao', en: 'High', soft: '#ffedd5', ink: '#9a3412', c: '#fb923c' },
    { r: '8–10', vi: 'Rất cao', en: 'Very high', soft: '#fee2e2', ink: '#b91c1c', c: '#ef4444' },
    { r: '11+', vi: 'Cực cao', en: 'Extreme', soft: '#f3e8ff', ink: '#6b21a8', c: '#a855f7' }
  ];
  function strip(x, y, w) { return BANDS.map(function (b, i) { return box(x + i * w, y, w, 30, b.c, SLATE, 0); }).join(''); }

  /* Hook: three slots; thermometers and cloud only, no UV value and no shadow (the game asks about the shadow) */
  var figHook = card([8, 140, 272].map(function (x) { return box(x, 8, 120, 166, '#e0f2fe', BLUE); }).join('') +
    at(42, 56, 1, sun(13)) + thermo(92, 150, 20, '#0284c7') + at(174, 50, 1, sun(13)) + at(182, 72, 0.8, cloud('#e2e8f0')) + thermo(224, 150, 36, '#ea580c') + at(306, 56, 1, sun(13)) + thermo(356, 150, 52, '#dc2626') +
    N(68, 202, '8h', BLUE, 24) + N(200, 202, '12h', BLUE, 24) + N(332, 202, '16h', BLUE, 24) + B(200, 234, 'Giờ nào hại da hơn?', 'Which hour harms skin more?', PURPLE), 268);

  /* Why 1: the scale */
  var picUvScale = card(BANDS.map(function (b, i) {
    var x = i === 4 ? 106 : 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 92;
    return box(x, y, 188, 84, b.soft, b.ink) + N(x + 94, y + 28, b.r, b.ink, 24) + B(x + 94, y + 53, b.vi, b.en, b.ink);
  }).join(''), 288);

  /* Why 2: low sun and high sun; the same person, 60 px = 1.6 m */
  var picShadowRule = card(line(8, 190, 196, 190, SLATE, 3) + line(212, 190, 392, 190, SLATE, 3) + inSun(100, 190, 2.4, 60, 84, 1) + inSun(300, 190, 0.4, 60, 86, 1) +
    B(100, 220, 'Mặt Trời thấp', 'Low sun', BLUE) + B(300, 220, 'Mặt Trời cao', 'High sun', RED), 256);

  /* p1: summer day; both axes to scale: 29 px for one hour, 18 px for one UV unit */
  var figConnect = (function () {
    var P = [[7, 1], [9, 4], [11, 8], [13, 9], [15, 5], [17, 2]];
    function X(h) { return 74 + (h - 7) * 29; }
    function Y(v) { return 236 - v * 18; }
    return card([3, 6, 9].map(function (v) { return line(54, Y(v), 390, Y(v), '#cbd5e1', 2) + N(46, Y(v) + 7, String(v), SLATE, 21, 'end'); }).join('') + path('M54,52V236H390', 'none', SLATE, 2.5) +
      path('M' + P.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join('L'), 'none', ORANGE, 4) +
      P.map(function (p) { return dot(X(p[0]), Y(p[1]), 7, ORANGE, '#fff', 2, 'data-uv="' + p[1] + '" data-hour="' + p[0] + '"') + N(X(p[0]), 262, p[0] + 'h', INK, 21); }).join('') +
      B(222, 24, 'Chỉ số UV ngày hè (giả sử)', 'Summer UV Index (assumed)', PURPLE), 274);
  })();

  /* Apply: three assumed readings */
  function row(y, icon, vi, en, value) { return box(8, y, 384, 66, '#fff', SLATE) + icon + B(70, y + 28, vi, en, INK, 'start') + N(382, y + 43, value, INK, 28, 'end'); }
  var figApply = card(row(8, at(38, 41, 0.85, sun(13)), 'Biển, trời quang', 'Beach, clear sky', 'UV 10') + row(82, at(34, 108, 0.7, sun(13)) + at(42, 120, 0.6, cloud('#e2e8f0')), 'Biển, mây mỏng', 'Beach, thin cloud', 'UV 7') +
    row(156, path('M16,214L36,174L46,190L52,182L64,214Z', '#93c5fd', BLUE, 2), 'Núi cao, 22 °C', 'Highland, 22 °C', 'UV 9') + B(200, 250, 'Giữa trưa (giả sử)', 'Midday (assumed)', BLUE), 284);

  /* Summary: four cells; the key points use the same pictures */
  function cell(i, vi, en, stroke, fill, icon) { var x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 136; return box(x, y, 188, 128, fill, stroke) + icon(x + 94, y + 44) + B(x + 94, y + 96, vi, en, stroke); }
  function places() { return path('M-70,26L-36,-26L-4,26Z', '#93c5fd', BLUE, 2) + path('M4,26Q36,4 70,26Z', '#fde68a', '#a16207', 2) + path('M8,2Q16,-8 24,2Q32,12 40,2Q48,-8 56,2', 'none', BLUE, 3); }
  function gear() {
    return '<ellipse cx="-34" cy="14" rx="32" ry="9" fill="#fde68a" stroke="#a16207" stroke-width="2"/>' + path('M-52,12Q-34,-28 -16,12Z', '#fde68a', '#a16207', 2) +
      box(10, -4, 24, 18, INK, null, 7) + box(42, -4, 24, 18, INK, null, 7) + line(34, 2, 42, 2, INK, 3);
  }
  var figMap = card(cell(0, 'Xem chỉ số UV', 'Check UV Index', PURPLE, '#f5f3ff', function (x, y) { return strip(x - 70, y - 14, 28); }) +
    cell(1, 'So bóng', 'Compare shadow', BLUE, '#e0f2fe', function (x, y) { return inSun(x + 4, y + 22, 1.6, 32, 20, 1, 7); }) +
    cell(2, 'Cát, sóng, núi', 'Sand, sea, height', ORANGE, '#fff7ed', function (x, y) { return at(x, y, 1, places()); }) +
    cell(3, 'Che da, mắt', 'Cover skin, eyes', GREEN, '#dcfce7', function (x, y) { return at(x, y, 1, gear()); }), 280);
  var kpGraph = card(path('M70,24V150H340', 'none', SLATE, 3) + path('M84,136L148,96L212,44L268,70L324,126', 'none', ORANGE, 5) + [[84, 136], [148, 96], [212, 44], [268, 70], [324, 126]].map(function (p) { return dot(p[0], p[1], 7, ORANGE, '#fff', 2); }).join('') +
    B(200, 184, 'UV đổi theo giờ', 'UV changes by the hour', ORANGE), 218);
  var kpScale = card(strip(50, 60, 60) + B(200, 144, 'Năm mức UV của WHO', 'Five WHO UV levels', PURPLE), 180);
  var kpShadow = card(line(40, 150, 360, 150, SLATE, 3) + inSun(190, 150, 1.0, 64, 60, 1) + B(200, 184, 'So bóng với người', 'Shadow against height', BLUE), 218);
  var kpCare = card(at(200, 72, 1.5, gear()) + B(200, 144, 'Che da và mắt', 'Cover skin and eyes', GREEN), 180);

  KL.registerLesson({
    id: 'b8-uv-index',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Đọc đồ thị chỉ số UV theo giờ và áp dụng quy tắc bóng để bảo vệ da, mắt khỏi tia cực tím.',
      en: 'Read hourly UV graphs and apply the Shadow Rule for safe sun protection of skin and eyes.'
    },

    terms: [
      { vi: 'chỉ số UV (UVI)', en: 'UV Index (UVI)', note: { vi: 'thang đo quốc tế của WHO/WMO/UNEP biểu thị cường độ tia cực tím gây cháy nắng ở mặt đất', en: 'WHO/WMO/UNEP scale measuring sunburn-producing ultraviolet radiation at ground level' } },
      { vi: 'tia cực tím (UV)', en: 'ultraviolet (UV) radiation', note: { vi: 'bức xạ không nhìn thấy trong ánh nắng gây hại tế bào da và mắt khi cường độ cao', en: 'invisible solar radiation that can damage skin cells and eyes when intense' } },
      { vi: 'quy tắc bóng', en: 'Shadow Rule', note: { vi: 'mẹo thực hành của US EPA dùng sự so sánh giữa độ dài bóng trên mặt đất với chiều cao cơ thể để ước lượng nhanh cường độ tia UV', en: 'US EPA practical guide comparing ground shadow length against body height to estimate UV strength' } },
      { vi: 'sắc tố melanin', en: 'melanin pigment', note: { vi: 'sắc tố tự nhiên trong biểu bì giúp hấp thụ một phần tia UV nhưng không chặn được hoàn toàn tổn thương da', en: 'skin pigment in the epidermis that absorbs some UV but cannot block all UV damage' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Cách bảo vệ da khi chỉ số UV cao', en: 'Protecting skin when UV index is high' },
        url: 'https://www.youtube.com/watch?v=kEKOP7jpTrs' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Cảnh báo chỉ số tia cực tím UV cao', en: 'High ultraviolet index warning' },
        url: 'https://www.youtube.com/watch?v=5DBa60uonLE' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Đọc dự báo chỉ số tia cực tím hằng ngày', en: 'Reading daily UV index forecasts' },
        url: 'https://www.youtube.com/watch?v=uv2tuXWBTQ8' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chỉ số UV hoạt động thế nào và quy tắc bóng (tiếng Anh)', en: 'What is the UV index and shadow rule explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what is UV index and shadow rule sun safety science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tia UV tác động lên da và kem chống nắng (tiếng Anh)', en: 'How UV rays affect skin and how sunscreen works' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how UV rays affect skin melanin sunscreen science') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Hội khoẻ của trường có ba khung giờ ngoài sân: 8 giờ trời mát, 12 giờ có mây mỏng, 16 giờ nóng nhất trong ba khung (giả sử).',
          en: 'The school sports day has three outdoor slots: a cool 08:00, a thinly clouded 12:00, and 16:00, the hottest of the three (assumed).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Ba khung giờ 8h, 12h và 16h, mỗi khung có Mặt Trời và một nhiệt kế; khung 12h có thêm mây mỏng.', en: 'Three slots at 08:00, 12:00 and 16:00, each with the sun and a thermometer; thin cloud at 12:00.' }
        },
        prompt: { vi: 'Muốn biết khung nào dễ hại da và mắt nhất, ban tổ chức nên xem gì?', en: 'Which slot is most likely to harm skin and eyes? What should organizers check?' },
        options: [
          { text: { vi: 'Chỉ số UV dự báo cho từng khung giờ', en: 'The UV Index forecast for each slot' } },
          { text: { vi: 'Nhiệt độ, vì giờ nóng nhất hại da nhất', en: 'Temperature, as the hottest hour harms skin most' } },
          { text: { vi: 'Mây, vì có mây che là không có tia UV', en: 'Clouds, as a cloudy hour has no UV at all' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mắt không nhìn thấy, da không cảm thấy tia UV. Con vào trò để đọc đồ thị và so bóng nhé.',
          en: 'Eyes cannot see UV and skin cannot feel it. Go to the graph and compare shadows.'
        }
      },

      explore: {
        intro: { vi: 'Trong trò này, giả sử trời quang và bạn trong hình cao 1,6 m. Đọc đồ thị rồi đoán; mỗi ngày chỉ tính lần chọn đầu tiên.', en: 'In this game, assume a clear sky and a student 1.6 m tall. Read the graph, then predict; only your first choice of each day counts.' },
        widget: 'b8-uv-index/uv-shadow-lab',
        tasks: [
          { id: 'pick-shadow-warn', auto: true, text: { vi: 'Nhìn đồ thị UV, đoán giờ nào bóng trên sân ngắn nhất. Phải đúng ngay lần đầu của một ngày.', en: 'Look at the UV graph and predict the hour with the shortest shadow. Get it right on the first try of a day.' } },
          { id: 'pick-cover', auto: true, text: { vi: 'Lớp phải ra sân vào giờ UV cao nhất. Chọn cách che chắn đầy đủ, đúng ngay lần đầu.', en: 'The class must go out at the hour with the highest UV. Choose full sun protection on the first try.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: { vi: 'Đồ thị UV(t) cho biết tia cực tím mạnh yếu theo giờ. Thang mức và bóng nắng giúp ta chọn cách che chắn.', en: 'A UV(t) graph shows how ultraviolet changes by the hour. The levels and your shadow help you choose protection.' } },
          { type: 'chain', title: { vi: 'Thang Chỉ số UV và bóng nắng theo giờ', en: 'UV Index Scale and Hourly Shadows' }, items: [
            { svg: picUvScale, alt: { vi: 'Năm mức UV của WHO: 0–2 Thấp, 3–5 Trung bình, 6–7 Cao, 8–10 Rất cao, từ 11 Cực cao.', en: 'Five WHO UV levels: 0–2 Low, 3–5 Moderate, 6–7 High, 8–10 Very high, 11+ Extreme.' },
              text: { vi: '**Chỉ số UV** cho biết tia cực tím mạnh cỡ nào. WHO chia thành **5 mức** từ Thấp đến Cực cao.', en: 'The **UV Index** tells how strong ultraviolet is. WHO sorts it into **5 levels** from Low to Extreme.' } },
            { svg: picShadowRule, alt: { vi: 'Mặt Trời thấp thì bóng dài, Mặt Trời cao thì bóng ngắn. Bóng luôn ở phía đối diện Mặt Trời.', en: 'A low sun gives a long shadow, a high sun a short one. The shadow is always on the side away from the sun.' },
              text: { vi: 'Mặt Trời lên cao hay xuống thấp thì **độ dài bóng** đổi theo, và gợi ý tia UV mạnh hay yếu khi trời quang.', en: 'As the sun climbs or sinks, your **shadow length** changes and hints at how strong UV is under a clear sky.' } }
          ] },
          { type: 'check', question: { id: 'b8uv-c1', type: 'mcq',
            prompt: { vi: 'Dự báo hôm nay (giả sử): buổi sáng UV = 4, giữa trưa UV = 9. Theo thang của WHO, lớp cần che chắn vào lúc nào?', en: 'Today’s forecast (assumed): UV 4 in the morning, UV 9 at midday. On the WHO scale, when does the class need sun protection?' },
            options: [
              { text: { vi: 'Chưa cần buổi nào, vì cả hai chưa tới mức Cực cao', en: 'Neither time, since neither has reached Extreme' }, feedback: { vi: 'Không đợi tới Cực cao. WHO khuyên che chắn từ UV 3.', en: 'Do not wait for Extreme. WHO advises protection from UV 3.' } },
              { text: { vi: 'Cả hai buổi, và buổi trưa phải che kĩ hơn hẳn', en: 'Both times, with much more care at midday' }, correct: true, feedback: { vi: 'Chuẩn! Từ UV 3 đã cần che. Từ UV 8 cần thêm: tránh ra nắng giữa trưa.', en: 'Spot on! Protection starts at UV 3. From UV 8 do more: avoid the midday sun.' } },
              { text: { vi: 'Chỉ buổi trưa, vì buổi sáng UV còn ở mức Thấp', en: 'Only midday, since the morning UV is still Low' }, feedback: { vi: 'Mức Thấp chỉ tới 2. UV 4 là mức Trung bình, đã cần che chắn.', en: 'Low goes only up to 2. UV 4 is Moderate and already needs protection.' } },
              { text: { vi: 'Cả hai buổi, nhưng che giống hệt nhau là đủ', en: 'Both times, with exactly the same cover' }, feedback: { vi: 'Chưa đủ. UV 9 đã qua mốc 8 nên phải che kĩ hơn lúc UV 4.', en: 'Not enough. UV 9 is past the mark of 8, so it needs more care than UV 4.' } }
            ],
            explain: { vi: 'WHO dùng hai mốc: từ 3 thì che chắn (bóng râm, áo dài, mũ, kính, kem chống nắng), từ 8 thì che kĩ hơn và tránh nắng giữa trưa.', en: 'WHO uses two marks: from 3, protect yourself (shade, long sleeves, hat, sunglasses, sunscreen); from 8, take extra care and avoid the midday sun.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**An toàn ngoài trời:** Không nhìn thẳng Mặt Trời; nếu **chóng mặt, say nắng hay phồng rộp da**, vào bóng râm ngay, báo người lớn, khám bác sĩ hoặc gọi 115.',
            en: '**Outdoor safety:** Never look directly at the Sun; if you feel **dizzy, heat-exhausted, or get blistered skin**, move to shade, tell an adult, see a doctor, or call 115.'
          } },
          { type: 'check', question: { id: 'b8uv-c2', type: 'mcq',
            prompt: { vi: 'Nam cao 1,5 m, đo bóng mình trên sân phẳng (giả sử). Theo quy tắc bóng của US EPA, lúc nào Nam nên tìm chỗ râm?', en: 'Nam is 1.5 m tall and measures his shadow on flat ground (assumed). By the US EPA shadow rule, when should he look for shade?' },
            options: [
              { text: { vi: '7 giờ, bóng dài 3,9 m', en: '07:00, shadow 3.9 m' }, feedback: { vi: 'Bóng dài hơn Nam nhiều: Mặt Trời còn thấp, UV thường yếu hơn.', en: 'The shadow is much longer than Nam: the sun is low and UV is usually weaker.' } },
              { text: { vi: '8 giờ 30, bóng dài 2,1 m', en: '08:30, shadow 2.1 m' }, feedback: { vi: 'So với chiều cao 1,5 m, bóng này vẫn dài hơn.', en: 'Compared with his height of 1.5 m, this shadow is still longer.' } },
              { text: { vi: '10 giờ, bóng dài 1,1 m', en: '10:00, shadow 1.1 m' }, correct: true, feedback: { vi: 'Đúng! 1,1 m ngắn hơn 1,5 m, nên UV có thể đang mạnh. Đây chỉ là cách ước lượng, vẫn nên xem chỉ số UV.', en: 'Right! 1.1 m is shorter than 1.5 m, so UV may be strong. It is only an estimate; still check the UV Index.' } },
              { text: { vi: '16 giờ 30, bóng dài 2,8 m', en: '16:30, shadow 2.8 m' }, feedback: { vi: 'Bóng dài gần gấp đôi Nam: Mặt Trời đã xuống thấp.', en: 'The shadow is nearly twice his height: the sun is already low.' } }
            ],
            explain: { vi: 'Khi Mặt Trời cao hơn 45°, bóng ngắn hơn người. Lúc đó tia UV đi qua ít không khí hơn. Mây và mặt đất sáng cũng làm UV thay đổi.', en: 'When the sun is higher than 45°, your shadow is shorter than you. UV then passes through less air. Clouds and bright ground also change UV.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn ô: năm ô màu của chỉ số UV; một người đứng nắng và bóng ở phía đối diện Mặt Trời; núi, cát và sóng; mũ và kính râm.', en: 'Four boxes: the five UV colours; a person in the sun with the shadow on the far side; mountain, sand and waves; a hat and sunglasses.' },
          caption: { vi: 'Đọc chỉ số UV, so bóng, rồi chọn cách che da và mắt. Không nhìn thẳng Mặt Trời.', en: 'Read the UV Index, compare your shadow, then choose cover. Never look straight at the Sun.' }
        },
        keyPoints: [
          { svg: kpGraph, alt: { vi: 'Đồ thị UV theo giờ lên cao rồi xuống thấp.', en: 'An hourly UV graph that rises and then falls.' },
            text: { vi: 'Đọc đồ thị UV(t) để chọn giờ UV thấp.', en: 'Read the UV(t) graph to choose low-UV hours.' } },
          { svg: kpScale, alt: { vi: 'Năm mức UV của WHO, từ Thấp đến Cực cao.', en: 'The five WHO UV levels, from Low to Extreme.' },
            text: { vi: 'WHO: từ UV 3 thì che chắn, từ UV 8 thì che kĩ hơn.', en: 'WHO: protect from UV 3, take extra care from UV 8.' } },
          { svg: kpShadow, alt: { vi: 'Một người đứng nắng, bóng ngắn hơn người và ở phía đối diện Mặt Trời.', en: 'A person in the sun; the shadow is shorter than the person and on the side away from the sun.' },
            text: { vi: 'Bóng ngắn hơn người: gợi ý UV mạnh.', en: 'Shadow shorter than you hints at strong UV.' } },
          { svg: kpCare, alt: { vi: 'Mũ rộng vành và kính râm.', en: 'A wide-brimmed hat and sunglasses.' },
            text: { vi: 'Bóng râm, áo, mũ, kính trước; kem chống nắng thêm vào.', en: 'Shade, clothes, hat, glasses first; sunscreen adds to them.' } }
        ],
        links: [
          { lesson: 'b8-skin-temperature', note: { vi: 'Bài Da và điều hòa thân nhiệt ôn lại cấu tạo da và cách cơ thể tỏa nhiệt.', en: 'Skin and thermoregulation reviews skin layers and heat regulation.' } },
          { lesson: 'm8-functions-graphs', note: { vi: 'Bài Hàm số và đồ thị ôn lại cách đọc tọa độ điểm và khoảng giá trị trên đồ thị.', en: 'Functions and graphs reviews reading coordinates and intervals on a graph.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b8uv-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Đồ thị UV một ngày hè (giả sử): 7h là 1, 9h là 4, 11h là 8, 13h là 9, 15h là 5, 17h là 2.', en: 'UV on a summer day (assumed): 07:00 1, 09:00 4, 11:00 8, 13:00 9, 15:00 5, 17:00 2.' }
            },
            prompt: { vi: 'Đồ thị trên ghi UV một ngày hè (giả sử). Trong các giờ có chấm, hai giờ nào có UV thấp nhất để lớp tập ngoài sân?', en: 'The graph above shows UV on a summer day (assumed). Among the plotted hours, which two have the lowest UV for outdoor PE?' },
            options: [
              { text: { vi: '7 giờ và 9 giờ', en: '07:00 and 09:00' }, feedback: { vi: '7 giờ đúng, nhưng lúc 9 giờ UV đã là 4, cao hơn điểm cuối bên phải.', en: '07:00 is right, but at 09:00 UV is already 4, higher than the last point on the right.' } },
              { text: { vi: '7 giờ và 17 giờ', en: '07:00 and 17:00' }, correct: true, feedback: { vi: 'Đúng! UV lần lượt là 1 và 2, đều ở mức Thấp.', en: 'Right! UV is 1 and 2, both in the Low band.' } },
              { text: { vi: '9 giờ và 15 giờ', en: '09:00 and 15:00' }, feedback: { vi: 'Hai giờ này UV là 4 và 5, đã ở mức Trung bình.', en: 'At these hours UV is 4 and 5, already Moderate.' } },
              { text: { vi: '11 giờ và 13 giờ', en: '11:00 and 13:00' }, feedback: { vi: 'Đây là hai điểm cao nhất, UV 8 và 9.', en: 'These are the two highest points, UV 8 and 9.' } }
            ],
            explain: { vi: 'Đọc giá trị ở từng chấm rồi so. Sáng sớm và chiều muộn Mặt Trời thấp nên UV thường yếu hơn.', en: 'Read the value at each point and compare. Early morning and late afternoon the sun is low, so UV is usually weaker.' } },

          { id: 'b8uv-p2', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Giữa trưa ở bãi biển, Minh ngồi dưới một chiếc dù nhỏ trên cát trắng, không mặc áo dài, không bôi kem. Vì sao da Minh vẫn có thể cháy nắng?', en: 'At midday on a beach, Minh sits under a small umbrella on white sand with no long sleeves or sunscreen. Why can his skin still burn?' },
            options: [
              { text: { vi: 'Cát, sóng và bầu trời vẫn hắt tia UV vào dưới dù', en: 'Sand, waves and sky still send UV in under the umbrella' }, correct: true, feedback: { vi: 'Chuẩn! Tia UV tới cả từ bên cạnh và từ dưới lên. Cần thêm áo dài, mũ, kính và kem chống nắng.', en: 'Spot on! UV also arrives from the sides and from below. Add long sleeves, a hat, sunglasses and sunscreen.' } },
              { text: { vi: 'Dưới dù vẫn nóng, mà không khí nóng làm da cháy nắng', en: 'It is still hot there, and hot air is what causes sunburn' }, feedback: { vi: 'Cháy nắng là do tia UV, không phải do không khí nóng.', en: 'Sunburn comes from UV rays, not from hot air.' } },
              { text: { vi: 'Dù chỉ che được ánh sáng, không cản được tia UV nào', en: 'An umbrella stops light only and never blocks any UV' }, feedback: { vi: 'Dù có cản một phần tia UV từ trên xuống. Phần còn lại tới từ xung quanh.', en: 'It does block some UV from above. The rest arrives from around it.' } },
              { text: { vi: 'Nước biển đọng trên da hút thêm tia UV từ trên cao', en: 'Sea water on the skin pulls in more UV from above' }, feedback: { vi: 'Nước không hút tia UV về phía da. Tia UV đi thẳng và bị cát, sóng hắt lại.', en: 'Water does not pull UV towards skin. UV travels straight and bounces off sand and waves.' } }
            ],
            explain: { vi: 'Theo WHO (2002), cát khô hắt lại khoảng 15% tia UV, bọt sóng khoảng 25%, tuyết mới tới 80%. Bóng râm nhỏ chưa đủ để che kín.', en: 'WHO (2002): dry sand reflects about 15% of UV, sea foam about 25%, fresh snow up to 80%. A small patch of shade is not full cover.' } },

          { id: 'b8uv-p3', type: 'mcq', kind: 'explain',
            prompt: { vi: 'WHO (2002): lên cao thêm 1 000 m, UV tăng khoảng 10–12%. Ven biển UV = 8 (giả sử). Cùng lúc, trời cũng quang, nơi cao 1 500 m có UV khoảng mấy?', en: 'WHO (2002): UV rises about 10–12% for every 1,000 m of height. At the coast UV is 8 (assumed). At the same time under a clear sky, about what UV has a town at 1,500 m?' },
            options: [
              { text: { vi: 'Khoảng 9, vì không khí phía trên ít hơn', en: 'About 9, as there is less air above it' }, correct: true, feedback: { vi: 'Chuẩn! Lên 1 500 m thì tăng khoảng 15–18%, tức thêm hơn 1 một chút. UV 9 là mức Rất cao.', en: 'Spot on! At 1,500 m the rise is about 15–18%, a little over 1. UV 9 is Very High.' } },
              { text: { vi: 'Khoảng 7, vì tia UV yếu dần khi lên cao', en: 'About 7, as UV rays fade with height' }, feedback: { vi: 'Đọc lại đề: theo WHO, lên cao thì UV tăng, không giảm.', en: 'Read the question again: WHO says UV rises with height, not falls.' } },
              { text: { vi: 'Vẫn là 8, vì cùng chung một Mặt Trời', en: 'Still 8, as it is the same Sun for both' }, feedback: { vi: 'Cùng Mặt Trời, nhưng tia UV tới nơi cao đi qua ít không khí hơn nên bị lọc ít hơn.', en: 'Same Sun, but UV reaching a high place crosses less air, so less is filtered out.' } },
              { text: { vi: 'Khoảng 16, vì nơi cao gần Mặt Trời hơn', en: 'About 16, as it is closer to the Sun' }, feedback: { vi: '1,5 km không đáng kể so với khoảng 150 triệu km tới Mặt Trời. UV cũng không tăng gấp đôi.', en: '1.5 km is nothing next to about 150 million km to the Sun. UV does not double either.' } }
            ],
            explain: { vi: '8 × 1,15 = 9,2 và 8 × 1,18 ≈ 9,4, làm tròn được 9. Đi chơi núi cũng nhớ xem chỉ số UV.', en: '8 × 1.15 = 9.2 and 8 × 1.18 ≈ 9.4, which round to 9. Check the UV Index on mountain trips too.' } },

          { id: 'b8uv-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan mua kính râm thật đen, không có nhãn UV400, vì nghĩ "kính càng tối càng chắn được nhiều UV". Lan hiểu sai ở đâu?', en: 'Lan buys very dark sunglasses with no UV400 label, thinking "the darker the lens, the more UV it blocks". What is her mistake?' },
            options: [
              { text: { vi: 'Độ tối không cho biết kính lọc được bao nhiêu UV', en: 'Darkness does not tell how much UV a lens filters' }, correct: true, feedback: { vi: 'Chuẩn! Phải xem nhãn UV400 hoặc "chặn 99–100% UV". Sau kính tối, đồng tử có thể mở to hơn nên kính không lọc UV còn có thể hại hơn.', en: 'Spot on! Look for UV400 or "blocks 99–100% UV". Behind dark lenses pupils may open wider, so lenses with no UV filter can be worse.' } },
              { text: { vi: 'Kính tối chỉ chắn được UV vào những ngày có mây', en: 'Dark lenses block UV only on days with some cloud' }, feedback: { vi: 'Mây không làm kính lọc tốt hơn. Khả năng lọc nằm ở chất liệu hoặc lớp phủ của kính.', en: 'Clouds do not improve a lens. Filtering depends on its material or coating.' } },
              { text: { vi: 'Kính tối hút UV về mắt nên không bao giờ nên đeo', en: 'Dark lenses draw UV to the eyes, so never wear them' }, feedback: { vi: 'Kính không hút tia UV. Kính tối có nhãn UV400 vẫn dùng tốt.', en: 'Lenses do not attract UV. Dark lenses with a UV400 label are fine.' } },
              { text: { vi: 'Kính trong mới chắn UV, còn kính có màu thì không', en: 'Only clear lenses block UV; coloured ones never do' }, feedback: { vi: 'Màu không quyết định. Kính trong hay kính tối đều phải có lớp lọc UV.', en: 'Colour does not decide it. Clear or dark, a lens needs a UV filter.' } }
            ],
            explain: { vi: 'Chọn kính theo nhãn lọc UV, không theo màu. Dù đeo kính nào cũng không nhìn thẳng Mặt Trời.', en: 'Choose sunglasses by the UV label, not the colour. Whatever you wear, never look straight at the Sun.' } },

          { id: 'b8uv-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Cách nào giúp cơ thể có đủ vitamin D mà vẫn bảo vệ da và mắt?', en: 'Which way helps your body get enough vitamin D while still protecting skin and eyes?' },
            options: [
              { text: { vi: 'Bỏ che nắng giữa trưa để da tạo thật nhiều vitamin D', en: 'Skip midday cover so skin makes plenty of vitamin D' }, feedback: { vi: 'Lúc UV cao, da không che chắn dễ cháy nắng và bị hại lâu dài.', en: 'When UV is high, bare skin can burn and suffer lasting harm.' } },
              { text: { vi: 'Chỉ phơi nắng sáng sớm vì lúc đó tia UVB mạnh nhất', en: 'Use only early sun, as UVB is strongest at that time' }, feedback: { vi: 'Ra ngoài sáng sớm vẫn tốt để vận động, nhưng lúc đó UVB yếu nên da tạo ít vitamin D.', en: 'Early outdoor play is healthy, but UVB is weak then, so skin makes little vitamin D.' } },
              { text: { vi: 'Ăn món giàu vitamin D và che chắn khi chỉ số UV cao', en: 'Eat foods rich in vitamin D and cover up at high UV' }, correct: true, feedback: { vi: 'Đúng! Cá béo, trứng, sữa có bổ sung vitamin D đều giúp. Muốn uống thuốc bổ thì hỏi bác sĩ trước.', en: 'Right! Oily fish, eggs and fortified milk all help. Ask a doctor before taking any supplement.' } },
              { text: { vi: 'Ngồi sau cửa kính để nhận UVB mà không sợ cháy nắng', en: 'Sit behind a window to get UVB without any sunburn' }, feedback: { vi: 'Kính cửa sổ chặn gần hết UVB, nên da không tạo được vitamin D qua kính.', en: 'Window glass blocks almost all UVB, so skin does not make vitamin D through it.' } }
            ],
            explain: { vi: 'Không cần phơi nắng để lấy vitamin D. Thức ăn và sinh hoạt ngoài trời hằng ngày, có che chắn, đều giúp. Lo bị thiếu thì hỏi bác sĩ.', en: 'There is no need to sunbathe for vitamin D. Food and everyday outdoor life with sun protection both help. If you worry about a lack, ask a doctor.' } },

          { id: 'b8uv-p6', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hùng có da sẫm màu và nghĩ: "Da mình nhiều melanin nên đứng nắng trưa UV = 10 cũng không sao." Vì sao nghĩ vậy chưa đúng?', en: 'Hung has darker skin and thinks, "My skin has plenty of melanin, so noon sun at UV 10 is fine." Why is that not right?' },
            options: [
              { text: { vi: 'Da sẫm chỉ sợ nóng, nên tránh nóng là đủ rồi', en: 'Dark skin only minds heat, so staying cool is enough' }, feedback: { vi: 'Da bị hại là do tia UV, không phải do nóng.', en: 'UV rays do the harm, not heat.' } },
              { text: { vi: 'Melanin chỉ có tác dụng buổi sáng, đến trưa thì hết', en: 'Melanin works only in the morning and is gone by noon' }, feedback: { vi: 'Melanin có trong da cả ngày, nhưng chỉ cản được một phần tia UV.', en: 'Melanin is in the skin all day, but it blocks only part of the UV.' } },
              { text: { vi: 'Melanin cản một phần UV, da và mắt vẫn có thể bị hại', en: 'Melanin blocks some UV; skin and eyes can still be harmed' }, correct: true, feedback: { vi: 'Chuẩn! Mọi màu da đều cần che chắn khi UV cao, nhất là đôi mắt.', en: 'Spot on! Every skin tone needs protection at high UV, especially the eyes.' } },
              { text: { vi: 'Da sẫm không bị hại, chỉ có đôi mắt cần đeo kính thôi', en: 'Dark skin is never harmed; only the eyes need glasses' }, feedback: { vi: 'Mắt cần được che, nhưng da sẫm màu cũng vẫn có thể bị tia UV làm hại.', en: 'Eyes do need cover, but darker skin can be harmed by UV as well.' } }
            ],
            explain: { vi: 'Da sẫm màu ít bị cháy nắng hơn, nhưng không được bảo vệ hoàn toàn. Khi UV từ 3 trở lên, ai cũng nên che chắn.', en: 'Darker skin burns less easily but is not fully protected. When UV is 3 or more, everyone should cover up.' } }
        ]
      },

      apply: {
        intro: { vi: 'Dùng ba số đo của chuyến đi cuối tuần (giả sử) ở trên cho các tình huống.', en: 'Use the three weekend trip readings (assumed) above for these situations.' },
        figure: {
          svg: figApply,
          alt: { vi: 'Ba số đo giữa trưa (giả sử): biển trời quang UV 10, biển mây mỏng UV 7, núi cao 22 °C UV 9.', en: 'Three midday readings (assumed): clear beach UV 10, thinly clouded beach UV 7, highland at 22 °C UV 9.' }
        },
        questions: [
          { id: 'b8uv-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trưa nay mây mỏng, trời dịu hẳn. Trạm đo báo UV = 7 (giả sử; hôm trời quang là 10). Lớp nên làm gì khi ra sân?', en: 'Thin clouds make this noon feel mild. The station reads UV 7 (assumed; 10 on a clear day). What should the class do outdoors?' },
            options: [
              { text: { vi: 'Vẫn tìm bóng râm, mặc áo dài, đội mũ và đeo kính', en: 'Still use shade, long sleeves, a hat and sunglasses' }, correct: true, feedback: { vi: 'Chuẩn! Mây mỏng chỉ bớt một phần UV. Số 7 vẫn trên mốc 3, nên vẫn phải che chắn.', en: 'Spot on! Thin cloud cuts only some UV. 7 is still above the mark of 3, so protection is needed.' } },
              { text: { vi: 'Chơi thoải mái, vì đã có mây che thì không cháy nắng', en: 'Play freely, since clouds overhead prevent sunburn' }, feedback: { vi: 'Tia UV vẫn xuyên qua mây mỏng. Trạm đo đang báo 7.', en: 'UV still passes through thin cloud. The station reads 7.' } },
              { text: { vi: 'Chỉ cần uống nước, vì trời dịu là tia UV đã yếu hẳn', en: 'Just drink water, as mild weather means weak UV' }, feedback: { vi: 'Uống nước là tốt, nhưng trời dịu không cho biết UV yếu. Phải nhìn chỉ số.', en: 'Drinking water is good, but mild weather does not mean weak UV. Look at the index.' } },
              { text: { vi: 'Ở trong nhà cả ngày, vì UV 7 là mức cao nhất của thang', en: 'Stay in all day, as UV 7 is the top of the scale' }, feedback: { vi: 'Thang còn lên 8, 10, 11 và hơn. UV cũng thay đổi theo giờ, chiều muộn thường thấp hơn.', en: 'The scale goes on to 8, 10, 11 and more. UV also changes by the hour and is usually lower late in the day.' } }
            ],
            explain: { vi: 'WHO (2022) ghi: có mây, tia UV vẫn có thể mạnh. Hãy tin chỉ số UV, đừng đoán theo trời nắng hay râm.', en: 'WHO (2022) notes that UV can be high even with cloud cover. Trust the UV Index rather than guessing from sun or cloud.' } },

          { id: 'b8uv-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mai bôi kem chống nắng lúc 8 giờ 30, tắm biển cùng bố mẹ từ 9 giờ 30 đến 10 giờ, rồi chơi trên bãi tới 12 giờ. Mai cần bôi lại khi nào?', en: 'Mai puts on sunscreen at 08:30, swims with her parents from 09:30 to 10:00, then plays on the beach until 12:00. When should she reapply?' },
            options: [
              { text: { vi: 'Ngay khi lên bờ lúc 10 giờ, rồi cứ 2 giờ một lần', en: 'Right after the swim at 10:00, then every 2 hours' }, correct: true, feedback: { vi: 'Đúng! Nước và khăn lau làm kem trôi đi. Vẫn cần bóng râm, áo, mũ, kính.', en: 'Right! Water and towels take sunscreen off. Shade, clothes, a hat and sunglasses are still needed.' } },
              { text: { vi: 'Lúc 10 giờ 30, vì kem luôn giữ đủ 2 giờ dù có bơi', en: 'At 10:30, as sunscreen always lasts 2 hours, swim or not' }, feedback: { vi: 'Mốc 2 giờ là khi không xuống nước. Bơi xong phải bôi lại ngay.', en: 'Two hours applies when you stay dry. After a swim, reapply at once.' } },
              { text: { vi: 'Không cần, nếu lúc 8 giờ 30 đã bôi một lớp thật dày', en: 'Not at all, if the 08:30 layer was thick enough' }, feedback: { vi: 'Bôi đủ dày là tốt, nhưng kem vẫn trôi khi bơi và đổ mồ hôi.', en: 'A thick layer is good, but it still comes off with swimming and sweat.' } },
              { text: { vi: 'Khi thấy da đỏ lên, vì lúc đó kem mới hết tác dụng', en: 'When the skin turns red, as only then has it worn off' }, feedback: { vi: 'Da đỏ là đã bị hại rồi. Phải bôi lại trước khi da đỏ.', en: 'Red skin is already harmed. Reapply before that happens.' } }
            ],
            explain: { vi: 'WHO (2024) khuyên bôi lại mỗi 2 giờ và ngay sau khi bơi hoặc ra nhiều mồ hôi. Bôi kem không phải để ở ngoài nắng lâu hơn.', en: 'WHO (2024) advises reapplying every 2 hours and right after swimming or heavy sweating. Sunscreen is not a way to stay in the sun longer.' } },

          { id: 'b8uv-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cùng buổi trưa (giả sử): cao nguyên 22 °C, UV = 9; bãi biển mây mỏng 33 °C, UV = 7. An nói: "Cao nguyên mát hơn nên ít phải che hơn." Con nghĩ sao?', en: 'Same noon (assumed): highland 22 °C, UV 9; thinly clouded beach 33 °C, UV 7. An says, "The highland is cooler, so it needs less cover." What do you think?' },
            options: [
              { text: { vi: 'Đúng, vì trời mát thì da không thể bị cháy nắng', en: 'Yes, since skin cannot get sunburnt in cool air' }, feedback: { vi: 'Da cháy nắng do tia UV. Trời mát vẫn có thể cháy nắng.', en: 'Sunburn comes from UV. It can happen in cool weather too.' } },
              { text: { vi: 'Sai, vì cao nguyên có UV cao hơn nên phải che kĩ hơn', en: 'No, the highland has higher UV, so it needs more cover' }, correct: true, feedback: { vi: 'Chuẩn! So 9 với 7, không so 22 °C với 33 °C. Ở bãi biển vẫn phải che, còn cao nguyên cần kĩ hơn.', en: 'Spot on! Compare 9 with 7, not 22 °C with 33 °C. The beach still needs cover; the highland needs more.' } },
              { text: { vi: 'Đúng, vì trạm báo UV 9 ở nơi mát chắc là bị hỏng', en: 'Yes, since a UV 9 reading in a cool place must be faulty' }, feedback: { vi: 'Nơi mát vẫn có thể có UV rất cao, không phải trạm hỏng.', en: 'A cool place can have very high UV. The station need not be faulty.' } },
              { text: { vi: 'Chưa rõ, phải nhân UV với nhiệt độ rồi mới so được', en: 'Unclear, multiply UV by temperature before comparing' }, feedback: { vi: 'Không có phép nhân này. Chỉ số UV đã cho biết tia UV mạnh cỡ nào.', en: 'There is no such rule. The UV Index already tells how strong UV is.' } }
            ],
            explain: { vi: 'Nhiệt độ cho biết không khí nóng hay mát. Chỉ số UV cho biết tia cực tím mạnh hay yếu. Ta không nhìn thấy, cũng không cảm thấy tia UV.', en: 'Temperature tells how warm the air is. The UV Index tells how strong ultraviolet is. We can neither see nor feel UV rays.' } }
        ],
        mission: {
          vi: 'Trưa mai, cùng người lớn, đội mũ, con ra sân vài giây để so bóng mình với chiều cao (không nhìn lên Mặt Trời). Sau đó vào chỗ râm, xem chỉ số UV nơi mình sống để đối chiếu.',
          en: 'Tomorrow at midday, with an adult and wearing a hat, step out for a few seconds and compare your shadow with your height (never look up at the Sun). Then go to the shade and check your local UV Index.'
        }
      },

      review: {
        cards: [
          { id: 'b8uv-r1', front: { vi: 'WHO khuyên bắt đầu che chắn từ chỉ số UV nào, và khi nào cần che kĩ hơn?', en: 'From which UV Index does WHO advise protection, and when is extra care needed?' },
            back: { vi: 'Từ 3 thì che chắn: bóng râm, áo dài, mũ, kính, kem chống nắng. Từ 8 thì tránh nắng giữa trưa và che kĩ hơn.', en: 'From 3, protect yourself: shade, long sleeves, hat, sunglasses, sunscreen. From 8, avoid the midday sun and take extra care.' } },
          { id: 'b8uv-r2', front: { vi: 'Quy tắc bóng (US EPA) giúp ước lượng nhanh cường độ tia UV ngoài trời thế nào?', en: 'How does the US EPA Shadow Rule estimate outdoor UV quickly?' },
            back: { vi: 'Bóng người ngắn hơn chiều cao cơ thể là gợi ý tia UV đang mạnh, nên tìm bóng râm/che chắn. Đây chỉ là gợi ý nhanh; vẫn xem chỉ số UV.', en: 'A shadow shorter than your height hints that UV is strong, so seek shade or cover. It is only a quick hint; still check the UV Index.' } },
          { id: 'b8uv-r3', front: { vi: 'Bãi cát biển, kính tối không lọc UV hay vùng cao mát 22 °C ảnh hưởng thế nào tới bảo vệ UV?', en: 'How do beach sand, non-UV dark sunglasses, or cool 22 °C highlands affect UV safety?' },
            back: { vi: 'Cát và bọt sóng hắt thêm tia UV; kính tối không lọc UV có thể làm đồng tử mở to hơn, để thêm UV vào mắt; nơi cao không khí loãng hơn nên UV mạnh dù trời mát.', en: 'Sand and sea foam reflect extra UV; dark lenses with no UV filter may let pupils open wider, letting more UV in; high places have thinner air, so UV is strong even when cool.' } },
          { id: 'b8uv-r4', front: { vi: 'Người có làn da ngăm nhiều melanin có cần bảo vệ da khi UV cao không?', en: 'Do people with darker, melanin-rich skin still need sun protection at high UV?' },
            back: { vi: 'Có. Melanin cản một phần tia UV, nhưng da và mắt của ai cũng có thể bị hại khi UV cao.', en: 'Yes. Melanin blocks part of the UV, but anyone’s skin and eyes can be harmed when UV is high.' } },
          { id: 'b8uv-r5', front: { vi: 'Làm sao vừa bảo vệ da, mắt khỏi UV cao vừa đảm bảo đủ vitamin D an toàn?', en: 'How do you protect skin and eyes at high UV while maintaining healthy vitamin D?' },
            back: { vi: 'Lấy vitamin D từ thức ăn (cá béo, trứng, sữa có bổ sung) và sinh hoạt ngoài trời hằng ngày có che chắn; lo thiếu thì hỏi bác sĩ. Bôi lại kem mỗi 2 giờ và sau khi bơi. Không nhìn thẳng Mặt Trời.', en: 'Get vitamin D from food (oily fish, eggs, fortified milk) and everyday outdoor life with protection; if worried, ask a doctor. Reapply sunscreen every 2 hours and after swimming. Never look at the Sun.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

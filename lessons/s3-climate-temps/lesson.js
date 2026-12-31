/* s3-climate-temps - Nhiệt độ ba nơi trên Trái Đất (Liên môn TNXH 3 Các đới khí hậu x Toán 3 Nhiệt độ °C).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All temperatures are assumed illustrative summer-day natural numbers (giả sử, no negative numbers).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: 3 climate zones on Earth (assumed summer-day °C) */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="66" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Đới lạnh (gần cực): 6 °C', 'Polar zone (summer): 6 °C', 18, BLUE) +
    '<rect x="12" y="90" width="376" height="66" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 118, 'Đới ôn hoà (giữa): 18 °C', 'Temperate zone: 18 °C', 18, GREEN) +
    '<rect x="12" y="168" width="376" height="66" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 196, 'Đới nóng (xích đạo): 32 °C', 'Tropical (equator): 32 °C', 18, RED), 248);

  /* Why chain 1: Thermometer scale where each small tick = 2 °C (showing 24 °C) */
  var picThermo = card(
    '<rect x="12" y="10" width="376" height="96" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="34" y="38" width="332" height="24" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="36" y="40" width="192" height="20" rx="10" fill="' + RED + '"/>' +
    seg(60, 30, 60, 70, INK, 2.2) + seg(180, 30, 180, 70, INK, 2.2) + seg(228, 30, 228, 70, RED, 2.8) + seg(300, 30, 300, 70, INK, 2.2) +
    seg(204, 40, 204, 60, INK, 1.6) + seg(228, 40, 228, 60, INK, 1.6) +
    F(60, 92, '10°C', INK, 18) + F(180, 92, '20°C', INK, 18) + F(228, 92, '24°C', RED, 18) + F(300, 92, '30°C', INK, 18) +
    '<rect x="12" y="116" width="376" height="108" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 144, 'Mỗi vạch nhỏ = 2 °C', 'Each small tick = 2 °C', 18, BLUE) +
    B(200, 194, '20 + 2 vạch × 2 = 24 °C', '20 + 2 ticks × 2 = 24 °C', 18, INK), 238);

  /* Why chain 2: Compare & subtract natural °C across 3 zones */
  var picZones = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Gần xích đạo: nóng hơn', 'Near equator: hotter', 18, RED) +
    B(200, 86, 'Gần hai cực: lạnh hơn', 'Near poles: colder', 18, BLUE) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 154, 'Trừ để biết chênh lệch:', 'Subtract to compare:', 18, PURPLE) +
    B(200, 196, 'Giả sử: 30 − 10 = 20 °C', 'Assume: 30 − 10 = 20 °C', 20, INK), 242);

  /* Connect figure: Three thermometers side-by-side (32 °C, 18 °C, 6 °C, assumed) */
  var picThree = card(
    '<rect x="12" y="12" width="118" height="218" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    '<rect x="61" y="28" width="20" height="104" rx="10" fill="#fff" stroke="' + RED + '" stroke-width="2"/>' +
    '<rect x="63" y="42" width="16" height="88" rx="8" fill="' + RED + '"/>' +
    B(71, 160, 'Đới nóng', 'Tropical', 18, RED) + F(71, 214, '32 °C', RED, 20) +
    '<rect x="141" y="12" width="118" height="218" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="190" y="28" width="20" height="104" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect x="192" y="76" width="16" height="54" rx="8" fill="' + GREEN + '"/>' +
    B(200, 160, 'Ôn hoà', 'Temperate', 18, GREEN) + F(200, 214, '18 °C', GREEN, 20) +
    '<rect x="270" y="12" width="118" height="218" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="319" y="28" width="20" height="104" rx="10" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect x="321" y="108" width="16" height="22" rx="8" fill="' + BLUE + '"/>' +
    B(329, 160, 'Đới lạnh', 'Polar', 18, BLUE) + F(329, 214, '6 °C', BLUE, 20), 242);

  /* Apply figure: Assumed summer-day table of 3 places */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.blue + '"/>' +
    seg(12, 70, 388, 70, BLUE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(142, 12, 142, 234, '#cbd5e1', 1.8) + seg(272, 12, 272, 234, '#cbd5e1', 1.8) +
    B(77, 36, 'Nơi', 'Place', 18, BLUE) + B(207, 36, 'Đới khí hậu', 'Zone', 18, BLUE) + B(330, 36, 'Nhiệt độ', 'Temp', 18, RED) +
    F(77, 104, 'Cần Thơ', INK, 19) + B(207, 94, 'Đới nóng', 'Tropical', 18, RED) + F(330, 104, '34 °C', RED, 19) +
    F(77, 158, 'Pa-ri', INK, 19) + B(207, 148, 'Ôn hoà', 'Temperate', 18, GREEN) + F(330, 158, '22 °C', GREEN, 19) +
    F(77, 212, 'Mũi Bắc', INK, 19) + B(207, 202, 'Đới lạnh', 'Polar', 18, BLUE) + F(330, 212, '8 °C', BLUE, 19), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'NHIỆT ĐỘ BA ĐỚI KHÍ HẬU', 'THREE CLIMATE ZONES (°C)', { size: 20, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, RED) + B(122, 140, 'Đới nóng', 'Tropical zone', 18, RED) +
      B(122, 196, 'Gần xích đạo', 'Near equator', 18, INK) +
      B(122, 252, 'Nóng quanh năm', 'Hot all year', 18, RED);
    s += cell(245, 100, GREEN) + B(357, 140, 'Đới ôn hoà', 'Temperate zone', 18, GREEN) +
      B(357, 196, 'Ở khoảng giữa', 'Mid-latitudes', 18, INK) +
      B(357, 252, 'Bốn mùa rõ rệt', 'Four seasons', 18, GREEN);
    s += cell(10, 322, BLUE) + B(122, 362, 'Đới lạnh', 'Polar zone', 18, BLUE) +
      B(122, 418, 'Gần hai cực', 'Near the poles', 18, INK) +
      B(122, 474, 'Lạnh, có băng tuyết', 'Very cold, icy', 18, BLUE);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Đọc nhiệt kế °C', 'Read thermometer', 18, ORANGE) +
      B(357, 418, 'Xem 1 vạch = mấy °C', 'Check tick step', 18, INK) +
      B(357, 474, 'Trừ để so chênh', 'Subtract to compare', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Gần cực càng lạnh, không nóng!', 'Closer to poles is colder!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpHot = card(B(200, 62, 'Xích đạo nóng, hai cực lạnh', 'Hot equator, cold poles', 20, RED) +
    B(200, 134, 'Ôn hoà ở giữa, bốn mùa rõ', 'Temperate has four seasons', 18, GREEN), 210);
  var kpTick = card(B(200, 62, 'Xem kĩ mỗi vạch nhiệt kế', 'Check each thermometer tick', 20, ORANGE) +
    B(200, 134, 'Mỗi vạch có thể là 2 °C', 'Each tick can be 2 °C', 18, INK), 210);
  var kpDiff = card(B(200, 62, 'Số °C lớn hơn thì nóng hơn', 'Higher °C means hotter', 20, BLUE) +
    B(200, 134, 'Trừ hai số để biết chênh lệch', 'Subtract to find difference', 18, INK), 210);
  var kpCold = card(B(200, 62, 'Mùa đông đới lạnh dưới 0 °C', 'Polar winter drops below 0 °C', 20, PURPLE) +
    B(200, 134, 'Rất lạnh, cần mặc áo thật ấm', 'Very cold, wear warm coats', 18, INK), 210);

  KL.registerLesson({
    id: 's3-climate-temps',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Cùng một ngày mùa hè, vì sao nơi gần xích đạo nóng 32 °C mà nơi gần cực chỉ 6 °C, và đọc nhiệt kế thế nào cho đúng?',
      en: 'On the same summer day, why is it 32 °C near the equator but 6 °C near a pole, and how do you read a thermometer?'
    },

    terms: [
      { vi: 'đới nóng', en: 'tropical zone', note: { vi: 'vùng gần xích đạo, nhiệt độ cao quanh năm', en: 'region near the equator that stays hot all year' } },
      { vi: 'đới ôn hoà', en: 'temperate zone', note: { vi: 'vùng nằm giữa đới nóng và đới lạnh, có bốn mùa rõ rệt', en: 'region between tropical and polar zones with four seasons' } },
      { vi: 'đới lạnh', en: 'polar zone', note: { vi: 'vùng gần hai cực Bắc và Nam, rất lạnh, mùa đông dưới 0 °C', en: 'region near the poles; very cold, below 0 °C in winter' } },
      { vi: 'nhiệt kế (°C)', en: 'thermometer (°C)', note: { vi: 'dụng cụ đo nhiệt độ theo độ Xê-xi-út (°C)', en: 'tool that measures temperature in degrees Celsius (°C)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Ngân Hà TV', verified: '2026-12-17',
        title: { vi: 'Vì sao xích đạo nóng, hai cực lạnh', en: 'Why the equator is hot and the poles are cold' },
        url: 'https://www.youtube.com/watch?v=LUCSnc6DEUk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17',
        title: { vi: 'Năm đới khí hậu và vị trí của Việt Nam', en: 'The five climate zones and where Viet Nam is' },
        url: 'https://www.youtube.com/watch?v=7qyqRDEhySo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ba đới khí hậu: nóng, ôn hoà, lạnh (tiếng Anh)', en: 'Climate zones of the Earth for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('climate zones of the earth tropical temperate polar kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách đọc nhiệt kế độ C lớp 3 (tiếng Anh)', en: 'How to read a Celsius thermometer for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to read a thermometer celsius grade 3 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Cùng một ngày mùa hè (số giả sử): nơi ở đới nóng là 32 °C, nơi ở đới ôn hoà là 18 °C, còn nơi ở đới lạnh chỉ 6 °C.',
          en: 'On the same assumed summer day: a tropical place is 32 °C, a temperate place is 18 °C, and a polar place is 6 °C.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Nhiệt độ giả sử: đới lạnh 6 °C, đới ôn hoà 18 °C, đới nóng 32 °C.', en: 'Assumed temps: polar 6 °C, temperate 18 °C, tropical 32 °C.' }
        },
        prompt: { vi: 'Có bạn đoán "càng đi gần hai cực của Trái Đất thì càng nóng". Dự đoán đó có đúng không?', en: 'A friend guesses "closer to Earth\'s poles means hotter." Is that guess right?' },
        options: [
          { text: { vi: 'Sai, càng gần cực càng lạnh', en: 'No, closer to poles is colder' } },
          { text: { vi: 'Đúng, hai cực nóng nhất Trái Đất', en: 'Yes, poles are hottest on Earth' } },
          { text: { vi: 'Mọi nơi trên Trái Đất đều bằng nhau', en: 'Everywhere on Earth has same temp' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Gần xích đạo (đới nóng) nhận nắng chiếu thẳng nên nóng nhất (`32 °C`). Càng gần hai cực (đới lạnh) càng lạnh (`6 °C` vào mùa hè, mùa đông rất lạnh dưới 0 °C).',
          en: '**No!** Near the equator (tropical) gets direct sunlight and is hottest (`32 °C`). Closer to the poles (polar) is coldest (`6 °C` in summer, below 0 °C in winter).'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn từng nơi thuộc ba đới khí hậu trên Trái Đất (số giả sử ngày mùa hè) để xem nhiệt kế thay đổi và so sánh chênh lệch.',
          en: 'Click each place in the three climate zones (assumed summer day) to watch the thermometer move and compare temperatures.'
        },
        widget: 's3-climate-temps/zone-thermo',
        tasks: [
          { id: 'visit-hot', auto: true, text: { vi: 'Bấm chọn nơi thuộc Đới nóng để xem cột nhiệt kế 32 °C.', en: 'Click the Tropical place to see 32 °C on the thermometer.' } },
          { id: 'visit-cold', auto: true, text: { vi: 'Bấm chọn nơi thuộc Đới lạnh (mùa hè) để thấy 6 °C.', en: 'Click the Polar place (summer) to see 6 °C.' } },
          { id: 'check-order', auto: true, text: { vi: 'Chọn đúng thứ tự ba đới từ nóng đến lạnh.', en: 'Pick the right order from hottest to coldest zone.' } },
          { id: 'check-diff', auto: true, text: { vi: 'Tính đúng độ chênh giữa 30 °C và 10 °C.', en: 'Compute the difference between 30 °C and 10 °C.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đọc đúng vạch nhiệt kế (°C) và trừ hai số giúp con so sánh ba đới khí hậu thật rõ.',
            en: 'Reading thermometer ticks (°C) and subtracting lets you compare the three climate zones clearly.'
          } },
          { type: 'chain', title: { vi: 'Đọc nhiệt kế và so ba đới khí hậu', en: 'Read thermometers & compare zones' }, items: [
            { svg: picThermo, alt: { vi: 'Nhiệt kế mỗi vạch nhỏ 2 °C: trên 20 °C hai vạch là 24 °C.', en: 'Thermometer with 2 °C ticks: two ticks past 20 °C is 24 °C.' },
              text: { vi: 'Kiểm tra mỗi vạch nhỏ là **2 °C** hay 1 °C trước khi đọc.', en: 'Check if each tick is **2 °C** or 1 °C before reading.' } },
            { svg: picZones, alt: { vi: 'Gần xích đạo nóng hơn, gần cực lạnh hơn; 30 trừ 10 bằng 20 °C.', en: 'Equator is hotter, poles colder; 30 minus 10 equals 20 °C.' },
              text: { vi: 'Đới nóng cao nhất, ôn hoà ở giữa, đới lạnh thấp nhất.', en: 'Tropical is highest, temperate in the middle, polar is lowest.' } }
          ] },
          { type: 'check', question: { id: 's3ct-c1', type: 'mcq',
            prompt: { vi: 'Mỗi vạch nhỏ ứng với 2 °C. Trên vạch 20 °C thêm 3 vạch nhỏ là mấy °C?', en: 'Each small tick is 2 °C. What temperature is 3 ticks above 20 °C?' },
            options: [
              { text: { vi: '26 °C', en: '26 °C' }, correct: true, feedback: { vi: 'Chuẩn! Ba vạch nhỏ bằng 6 °C, cộng thêm vào mốc 20 °C.', en: 'Right! Three 2 °C ticks add 6 °C onto the 20 °C mark.' } },
              { text: { vi: '23 °C', en: '23 °C' }, feedback: { vi: '23 °C là đếm nhầm mỗi vạch 1 °C; mỗi vạch ở đây là 2 °C.', en: '23 °C counts 1 °C per tick; each tick here is 2 °C.' } },
              { text: { vi: '22 °C', en: '22 °C' }, feedback: { vi: '22 °C chỉ mới lên 1 vạch nhỏ; đề hỏi 3 vạch.', en: '22 °C is only 1 tick up; the question says 3 ticks.' } },
              { text: { vi: '30 °C', en: '30 °C' }, feedback: { vi: '30 °C cần tới 5 vạch nhỏ trên vạch 20 °C.', en: '30 °C would be 5 small ticks above 20 °C.' } }
            ],
            explain: { vi: 'Mỗi vạch nhỏ ứng với 2 °C nên 3 vạch thêm 6 °C vào mốc 20 °C.', en: 'Three 2 °C ticks add 6 °C above the 20 °C mark.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Lưu ý đới lạnh:** Mùa hè đới lạnh có thể ấm nhẹ (giả sử 6 °C), còn mùa đông thì **rất lạnh, dưới 0 °C**, nhiều băng tuyết quanh năm.',
            en: '**Polar note:** Polar summers can be mild (assumed 6 °C), while winters drop **below 0 °C** with snow and ice.'
          } },
          { type: 'check', question: { id: 's3ct-c2', type: 'mcq',
            prompt: { vi: 'Đới khí hậu nào nằm ở khoảng giữa, có bốn mùa xuân, hạ, thu, đông rõ rệt?', en: 'Which climate zone lies in the middle and has four clear seasons?' },
            options: [
              { text: { vi: 'Đới ôn hoà', en: 'Temperate zone' }, correct: true, feedback: { vi: 'Đúng! Đới ôn hoà mát hơn đới nóng và có bốn mùa rõ rệt.', en: 'Right! The temperate zone is milder and has four clear seasons.' } },
              { text: { vi: 'Đới nóng quanh năm', en: 'Hot tropical zone' }, feedback: { vi: 'Đới nóng gần xích đạo nên nóng quanh năm, không chia 4 mùa lạnh rõ như ôn hoà.', en: 'The tropical zone stays hot all year.' } },
              { text: { vi: 'Đới lạnh gần cực', en: 'Cold polar zone' }, feedback: { vi: 'Đới lạnh rất lạnh quanh năm, gần hai cực.', en: 'The polar zone stays very cold near the poles.' } },
              { text: { vi: 'Cả ba đới đều giống nhau', en: 'All three zones are identical' }, feedback: { vi: 'Mỗi đới có nhiệt độ và mùa khác nhau rõ rệt.', en: 'Each climate zone has distinct temperatures and seasons.' } }
            ],
            explain: { vi: 'Đới ôn hoà nằm giữa đới nóng và đới lạnh, có bốn mùa rõ rệt.', en: 'The temperate zone lies between tropical and polar zones and has four clear seasons.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đới nóng gần xích đạo, đới ôn hoà 4 mùa, đới lạnh gần cực, đọc vạch nhiệt kế và trừ so chênh lệch.', en: 'Four-box map: tropical near equator, temperate four seasons, polar near poles, read thermometer ticks and subtract.' },
          caption: { vi: 'Tóm tắt ba đới khí hậu và cách đọc, so sánh nhiệt độ °C.', en: 'Summary of three climate zones and reading °C.' }
        },
        keyPoints: [
          { svg: kpHot, alt: { vi: 'Xích đạo nóng, hai cực lạnh.', en: 'Hot equator, cold poles.' },
            text: { vi: 'Xích đạo nóng, hai cực lạnh.', en: 'Equator is hot, poles are cold.' } },
          { svg: kpTick, alt: { vi: 'Xem kĩ mỗi vạch nhiệt kế.', en: 'Check each thermometer tick.' },
            text: { vi: 'Xem kĩ mỗi vạch nhiệt kế.', en: 'Check each thermometer tick.' } },
          { svg: kpDiff, alt: { vi: 'Trừ hai số để biết chênh lệch.', en: 'Subtract to find temperature difference.' },
            text: { vi: 'Trừ hai số để biết chênh lệch.', en: 'Subtract to compare temperatures.' } },
          { svg: kpCold, alt: { vi: 'Mùa đông đới lạnh dưới 0 °C.', en: 'Polar winter drops below 0 °C.' },
            text: { vi: 'Mùa đông đới lạnh dưới 0 °C.', en: 'Polar winter drops below 0 °C.' } }
        ],
        links: [
          { lesson: 's3-climate-zones', note: { vi: 'Bài Các đới khí hậu giải thích vị trí đới nóng, ôn hoà, lạnh trên Trái Đất.', en: 'Climate zones explains where tropical, temperate, and polar zones lie.' } },
          { lesson: 'm3-measure', note: { vi: 'Bài Đo lường giúp con đọc đúng vạch nhiệt kế (°C) và tính chênh lệch.', en: 'Measurement builds skill in reading thermometer scales (°C).' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3ct-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picThree,
              alt: { vi: 'Ba nhiệt kế giả sử: Đới nóng 32 °C, Đới ôn hoà 18 °C, Đới lạnh 6 °C.', en: 'Three assumed thermometers: Tropical 32 °C, Temperate 18 °C, Polar 6 °C.' }
            },
            prompt: { vi: 'Nhìn ba nhiệt kế giả sử trên. Xếp ba đới khí hậu theo nhiệt độ từ NÓNG đến LẠNH:', en: 'Look at the three assumed thermometers. Order the zones from HOTTEST to COLDEST:' },
            options: [
              { text: { vi: 'Đới nóng → Ôn hoà → Đới lạnh', en: 'Tropical → Temperate → Polar' }, correct: true, feedback: { vi: 'Chuẩn! 32 °C > 18 °C > 6 °C.', en: 'Right! 32 °C > 18 °C > 6 °C.' } },
              { text: { vi: 'Đới lạnh → Ôn hoà → Đới nóng', en: 'Polar → Temperate → Tropical' }, feedback: { vi: 'Đó là thứ tự từ lạnh đến nóng (6 < 18 < 32), ngược yêu cầu đề.', en: 'That is coldest to hottest; the question asks hottest to coldest.' } },
              { text: { vi: 'Ôn hoà → Đới nóng → Đới lạnh', en: 'Temperate → Tropical → Polar' }, feedback: { vi: 'Đới nóng (32 °C) nóng hơn đới ôn hoà (18 °C).', en: 'Tropical (32 °C) is hotter than temperate (18 °C).' } },
              { text: { vi: 'Đới nóng → Đới lạnh → Ôn hoà', en: 'Tropical → Polar → Temperate' }, feedback: { vi: 'Đới ôn hoà (18 °C) ấm hơn đới lạnh (6 °C).', en: 'Temperate (18 °C) is warmer than polar (6 °C).' } }
            ],
            explain: { vi: 'Vì 32 °C > 18 °C > 6 °C nên thứ tự nóng đến lạnh là Đới nóng → Ôn hoà → Đới lạnh.', en: 'Since 32 > 18 > 6, the order is Tropical → Temperate → Polar.' } },

          { id: 's3ct-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo ba nhiệt kế giả sử trên, nơi ở đới nóng (32 °C) nóng hơn nơi ở đới lạnh (6 °C) bao nhiêu °C?', en: 'From the assumed thermometers, how many °C hotter is the tropical place (32 °C) than the polar place (6 °C)?' },
            answer: 26, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 38, feedback: { vi: 'Hỏi nóng hơn bao nhiêu thì trừ: 32 − 6 = 26 °C, không cộng.', en: 'Subtract 32 − 6 = 26 °C, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 32 trừ 6.', en: 'Subtract 6 from 32.' },
            explain: { vi: '32 − 6 = 26 (°C).', en: '32 − 6 = 26 °C.' } },

          { id: 's3ct-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nhiệt kế có mỗi vạch nhỏ là 2 °C. Cột đỏ cao hơn vạch 10 °C đúng 4 vạch nhỏ, Minh đọc là 14 °C. Minh sai ở đâu?', en: 'Each small thermometer tick is 2 °C. The bar is 4 ticks above 10 °C, and Minh reads 14 °C. What is the mistake?' },
            options: [
              { text: { vi: 'Đếm 1 °C/vạch thay vì 2 °C', en: 'Counted 1 °C/tick not 2 °C' }, correct: true, feedback: { vi: 'Chính xác! 4 vạch × 2 °C = 8 °C, nên đúng là 10 + 8 = 18 °C.', en: 'Exact! 4 ticks × 2 °C = 8 °C, so 10 + 8 = 18 °C.' } },
              { text: { vi: 'Cộng sai phép tính 10 + 4', en: 'Added 10 + 4 incorrectly' }, feedback: { vi: 'Phép cộng 10 với 4 không sai, nhưng mỗi vạch ứng với 2 °C chứ không phải 1 °C.', en: 'Adding 4 to 10 is fine arithmetic, but each tick equals 2 °C.' } },
              { text: { vi: 'Phải trừ 4 thay vì cộng 4', en: 'Should subtract 4 instead' }, feedback: { vi: 'Cột đỏ cao hơn vạch 10 °C nên phải cộng thêm 4 × 2 = 8 °C.', en: 'The bar is above 10 °C, so add 4 × 2 = 8 °C.' } },
              { text: { vi: 'Không sai, 14 °C là đúng', en: 'No mistake, 14 °C is right' }, feedback: { vi: 'Mức đó chỉ tương ứng với 2 vạch nhỏ (2 × 2 = 4 °C), chưa đủ 4 vạch.', en: 'That reading is only 2 small ticks above 10 °C, not 4 ticks.' } }
            ],
            explain: { vi: 'Mỗi vạch nhỏ bằng 2 °C nên 4 vạch là 8 °C; nhiệt độ đúng là 10 + 8 = 18 °C.', en: 'Four 2 °C ticks equal 8 °C, so 10 + 8 = 18 °C.' } },

          { id: 's3ct-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Nơi đới nóng là 32 °C, nơi đới ôn hoà là 18 °C (giả sử). Đới nóng cao hơn đới ôn hoà bao nhiêu °C?', en: 'The tropical place is 32 °C and the temperate place is 18 °C (assumed). How many °C higher is tropical?' },
            answer: 14, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 50, feedback: { vi: 'Hỏi cao hơn bao nhiêu thì lấy 32 trừ 18, không cộng hai số.', en: 'To find how much higher, subtract 18 from 32; do not add.' } },
              { value: 24, feedback: { vi: 'Đặt tính trừ có nhớ cẩn thận giữa 32 và 18.', en: 'Check borrowing carefully when subtracting 18 from 32.' } }
            ],
            wrongFeedback: { vi: 'Lấy 32 trừ 18.', en: 'Subtract 18 from 32.' },
            explain: { vi: 'Lấy nhiệt độ đới nóng trừ nhiệt độ đới ôn hoà (32 trừ 18).', en: 'Subtract the temperate temperature from the tropical one (32 minus 18).' } },

          { id: 's3ct-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu đến thăm một vùng đới lạnh vào mùa đông (rất lạnh, dưới 0 °C, có tuyết), con nên chọn trang phục nào?', en: 'If visiting a polar region in winter (below 0 °C with snow), what should you wear?' },
            options: [
              { text: { vi: 'Áo khoác dày, mũ len, găng tay', en: 'Thick coat, wool hat, gloves' }, correct: true, feedback: { vi: 'Đúng! Giữ ấm đầu, tay và cơ thể khi nhiệt độ xuống dưới 0 °C.', en: 'Right! Warm layers protect your body below 0 °C.' } },
              { text: { vi: 'Áo phông mỏng và quần cộc', en: 'Thin T-shirt and light shorts' }, feedback: { vi: 'Đồ mỏng chỉ hợp nơi nóng; ở đới lạnh sẽ bị rét cóng.', en: 'Light clothes are for hot weather, not freezing polar winter.' } },
              { text: { vi: 'Chỉ cần một chiếc mũ che nắng', en: 'Only a thin sun hat is enough' }, feedback: { vi: 'Mùa đông đới lạnh rất rét, cần áo khoác dày và giày ấm.', en: 'Polar winters are freezing and need heavy winter gear.' } },
              { text: { vi: 'Áo mưa mỏng như ngày mưa rào', en: 'A thin summer rain poncho' }, feedback: { vi: 'Áo mưa mỏng không giữ ấm được khi trời băng tuyết dưới 0 °C.', en: 'A thin poncho does not keep you warm below 0 °C.' } }
            ],
            explain: { vi: 'Mùa đông đới lạnh rất rét (dưới 0 °C) nên cần áo khoác dày, mũ len, khăn và găng tay giữ ấm.', en: 'Polar winters drop below 0 °C, requiring thick coats, hats, and gloves.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng nhiệt độ giả sử một ngày mùa hè của 3 nơi trên hình và trả lời 3 câu hỏi.',
          en: 'Read the assumed summer-day temperature table of 3 places above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng nhiệt độ giả sử: Cần Thơ (đới nóng) 34 °C, Pa-ri (ôn hoà) 22 °C, Mũi Bắc (đới lạnh) 8 °C.', en: 'Assumed table: Can Tho (tropical) 34 °C, Paris (temperate) 22 °C, North Cape (polar) 8 °C.' }
        },
        questions: [
          { id: 's3ct-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Nhiệt độ giả sử ở Cần Thơ (34 °C) cao hơn ở Pa-ri (22 °C) bao nhiêu °C?', en: 'How many °C hotter is Can Tho (34 °C) than Paris (22 °C) in the table?' },
            answer: 12, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 56, feedback: { vi: 'Tìm chênh lệch thì trừ: 34 − 22 = 12 °C.', en: 'Subtract 34 − 22 = 12 °C.' } }
            ],
            wrongFeedback: { vi: 'Lấy 34 trừ 22.', en: 'Subtract 22 from 34.' },
            explain: { vi: '34 − 22 = 12 (°C).', en: '34 − 22 = 12 °C.' } },

          { id: 's3ct-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Nhiệt độ giả sử ở Pa-ri (22 °C) cao hơn ở Mũi Bắc (8 °C) bao nhiêu °C?', en: 'How many °C warmer is Paris (22 °C) than North Cape (8 °C)?' },
            answer: 14, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 30, feedback: { vi: 'Lấy 22 − 8 = 14 °C, không cộng lại.', en: 'Subtract 22 − 8 = 14 °C.' } }
            ],
            wrongFeedback: { vi: 'Lấy 22 trừ 8.', en: 'Subtract 8 from 22.' },
            explain: { vi: '22 − 8 = 14 (°C).', en: '22 − 8 = 14 °C.' } },

          { id: 's3ct-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhìn bảng trên, nơi nào nằm ở đới lạnh (gần cực)?', en: 'From the table above, which place is in the polar zone (near a pole)?' },
            options: [
              { text: { vi: 'Mũi Bắc (8 °C)', en: 'North Cape (8 °C)' }, correct: true, feedback: { vi: 'Chuẩn! Mũi Bắc ở đới lạnh nên ngày mùa hè cũng chỉ mát lạnh 8 °C.', en: 'Right! North Cape is in the polar zone (only 8 °C even in summer).' } },
              { text: { vi: 'Cần Thơ (34 °C)', en: 'Can Tho (34 °C)' }, feedback: { vi: 'Cần Thơ ở Việt Nam, thuộc đới nóng (34 °C).', en: 'Can Tho is in the tropical zone (34 °C).' } },
              { text: { vi: 'Pa-ri (22 °C)', en: 'Paris (22 °C)' }, feedback: { vi: 'Pa-ri thuộc đới ôn hoà (22 °C).', en: 'Paris is in the temperate zone (22 °C).' } },
              { text: { vi: 'Cả Pa-ri và Mũi Bắc', en: 'Both Paris and North Cape' }, feedback: { vi: 'Pa-ri thuộc đới ôn hoà, không ở đới lạnh. Con chọn lại nhé.', en: 'Paris is in the temperate zone, not the polar zone. Try again.' } }
            ],
            explain: { vi: 'Mũi Bắc (8 °C) thuộc đới lạnh; Pa-ri thuộc đới ôn hoà; Cần Thơ thuộc đới nóng.', en: 'North Cape (8 °C) is in the polar zone.' } }
        ],
        mission: {
          vi: 'Xem nhiệt độ dự báo hôm nay ở nơi con ở (°C) trên bản tin thời tiết, rồi tự tính xem nóng hơn hay mát hơn con số 20 °C bao nhiêu độ nhé.',
          en: 'Check today\'s local temperature (°C) on a weather forecast and calculate how many degrees warmer or cooler it is than 20 °C.'
        }
      },

      review: {
        cards: [
          { id: 's3ct-r1', front: { vi: 'Ba đới khí hậu chính trên Trái Đất là gì?', en: 'What are the three main climate zones on Earth?' },
            back: { vi: 'Đới nóng (gần xích đạo), đới ôn hoà (ở giữa) và đới lạnh (gần hai cực).', en: 'Tropical (equator), temperate (middle), and polar (poles).' } },
          { id: 's3ct-r2', front: { vi: 'Càng đi về phía hai cực, nhiệt độ thường thay đổi thế nào?', en: 'How does temperature generally change as you move toward the poles?' },
            back: { vi: 'Càng gần hai cực thì trời càng lạnh.', en: 'It gets colder as you get closer to the poles.' } },
          { id: 's3ct-r3', front: { vi: 'Trước khi đọc số trên nhiệt kế, cần kiểm tra điều gì?', en: 'What should you check before reading a thermometer?' },
            back: { vi: 'Kiểm tra mỗi vạch nhỏ ứng với bao nhiêu °C (1 °C hay 2 °C).', en: 'Check how many °C each small tick stands for (1 °C or 2 °C).' } },
          { id: 's3ct-r4', front: { vi: 'Đới ôn hoà có nóng quanh năm như đới nóng không?', en: 'Is the temperate zone hot all year like the tropical zone?' },
            back: { vi: 'Không, đới ôn hoà có bốn mùa xuân, hạ, thu, đông rõ rệt.', en: 'No, the temperate zone has four distinct seasons.' } },
          { id: 's3ct-r5', front: { vi: 'Muốn biết nơi A nóng hơn nơi B bao nhiêu °C, ta làm phép tính gì?', en: 'Which operation finds how many °C hotter Place A is than Place B?' },
            back: { vi: 'Lấy nhiệt độ nơi nóng hơn trừ đi nhiệt độ nơi lạnh hơn.', en: 'Subtract the cooler temperature from the hotter one.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

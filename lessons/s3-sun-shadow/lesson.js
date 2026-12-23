/* s3-sun-shadow - Bóng nắng chỉ phương, chỉ giờ (Liên môn TNXH 3 Bài 26 x Toán 3 Xem đồng hồ, đo độ dài).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  /* Two-line label: Vietnamese 22, English 18, lines 25 apart (at least 1.1 x 22). */
  function B(x, y, vi, en, size, color) {
    var fs = size || 22, a = ' x="' + x + '" text-anchor="middle" font-weight="800" fill="' + (color || INK) + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + vi + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.ceil(fs * 1.12)) + '" font-size="' + Math.max(18, Math.round(fs * 0.8)) + '">' + en + '</text></g>';
  }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Simple analog clock SVG at (cx, cy), radius R, showing hour:min. Both hands stop before the numbers, so no number is covered. */
  function clockFace(cx, cy, R, hour, min) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="#334155" stroke-width="3"/>';
    for (var i = 0; i < 12; i++) {
      var a = (i / 12) * 2 * Math.PI;
      var major = (i % 3 === 0);
      var rO = R - 3, rI = major ? R - 11 : R - 7;
      s += '<line x1="' + r1(cx + rO * Math.sin(a)) + '" y1="' + r1(cy - rO * Math.cos(a)) +
        '" x2="' + r1(cx + rI * Math.sin(a)) + '" y2="' + r1(cy - rI * Math.cos(a)) +
        '" stroke="' + INK + '" stroke-width="' + (major ? 2.5 : 1.4) + '"/>';
    }
    var nums = [12, 3, 6, 9];
    for (var k = 0; k < nums.length; k++) {
      var n = nums[k], an = (n / 12) * 2 * Math.PI, rN = R - 23;
      s += F(cx + rN * Math.sin(an), cy - rN * Math.cos(an) + 8, String(n), INK, 22);
    }
    var ma = (min / 60) * 2 * Math.PI;
    var ha = (((hour % 12) + min / 60) / 12) * 2 * Math.PI;
    s += '<line class="hand-min" data-min="' + min + '" x1="' + cx + '" y1="' + cy +
      '" x2="' + r1(cx + (R - 36) * Math.sin(ma)) + '" y2="' + r1(cy - (R - 36) * Math.cos(ma)) +
      '" stroke="' + BLUE + '" stroke-width="3.2" stroke-linecap="round"/>';
    s += '<line class="hand-hour" data-hour="' + hour + '" x1="' + cx + '" y1="' + cy +
      '" x2="' + r1(cx + (R - 36) * 0.62 * Math.sin(ha)) + '" y2="' + r1(cy - (R - 36) * 0.62 * Math.cos(ha)) +
      '" stroke="' + RED + '" stroke-width="4.4" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
    return s;
  }

  /* Hook figure: stick in schoolyard at 8:00 (Sun in East; shadow hidden so student predicts direction) */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="210" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="152" width="376" height="70" rx="10" fill="#fef3c7"/>' +
    '<circle cx="332" cy="56" r="22" fill="#f59e0b" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    seg(304, 68, 206, 152, '#f59e0b', 2.2, '6,5') +
    '<line x1="200" y1="88" x2="200" y2="156" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>' +
    F(112, 146, '?', MUTED, 28) + F(288, 146, '?', MUTED, 28) +
    B(96, 184, 'Phía Tây', 'West', 22, INK) +
    B(304, 184, 'Đông (nắng)', 'East (sun)', 22, ORANGE) +
    B(108, 48, 'Sáng 8:00', '8:00 AM', 22, BLUE), 236);

  /* Why chain 1: Morning vs Noon vs Afternoon shadows (Rule 18 checked: 3 stacked horizontal rows) */
  var picSunMove = card(
    '<rect x="12" y="12" width="376" height="78" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(102, 46, 'Sáng (7:00)', 'Morning', 22, ORANGE) +
    B(283, 46, 'Bóng dài về Tây', 'Long, West', 22, INK) +
    '<rect x="12" y="100" width="376" height="78" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(102, 134, 'Trưa (12:00)', 'Noon', 22, GREEN) +
    B(283, 134, 'Bóng ngắn nhất', 'Shortest', 22, INK) +
    '<rect x="12" y="188" width="376" height="78" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 222, 'Chiều (17:00)', 'Afternoon', 22, BLUE) +
    B(283, 222, 'Bóng dài về Đông', 'Long, East', 22, INK), 280);

  /* Why chain 2: Measuring shadow length (assumed cm values) across the day */
  var picBarLen = card(
    '<rect x="12" y="12" width="376" height="230" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    B(200, 42, 'Độ dài bóng que (giả sử)', 'Shadow length (assumed)', 22, PURPLE) +
    F(64, 102, '7:00', ORANGE, 22) + '<rect x="108" y="84" width="180" height="24" rx="6" fill="#fdba74"/>' + F(334, 102, '150 cm', ORANGE, 22) +
    F(64, 140, '9:00', BLUE, 22) + '<rect x="108" y="122" width="96" height="24" rx="6" fill="#93c5fd"/>' + F(248, 140, '80 cm', BLUE, 22) +
    F(64, 178, '12:00', GREEN, 22) + '<rect x="108" y="160" width="24" height="24" rx="6" fill="#86efac"/>' + F(178, 178, '20 cm', GREEN, 22) +
    F(64, 216, '15:00', PURPLE, 22) + '<rect x="108" y="198" width="102" height="24" rx="6" fill="#c4b5fd"/>' + F(254, 216, '85 cm', PURPLE, 22), 256);

  /* Connect figure (m3-clock + s3-directions): clock at 4:00 PM; the sides of the Sun and the shadow are not shown */
  var picConnectClock = card(
    clockFace(98, 118, 80, 4, 0) +
    '<rect x="190" y="20" width="198" height="196" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(289, 86, 'Buổi chiều', 'Afternoon', 22, BLUE) +
    B(289, 154, 'Quay về đâu?', 'Face which way?', 22, RED), 236);

  /* Apply figure: two readings of a stick shadow (9:00 = 80 cm, 12:00 = 20 cm) */
  var figApply = card(
    '<rect x="12" y="12" width="182" height="228" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    clockFace(103, 98, 74, 9, 0) +
    B(103, 200, 'Bóng: 80 cm', 'Shadow: 80 cm', 22, ORANGE) +
    '<rect x="206" y="12" width="182" height="228" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    clockFace(297, 98, 74, 12, 0) +
    B(297, 200, 'Bóng: 20 cm', 'Shadow: 20 cm', 22, GREEN), 252);

  /* Summary concept map (400 x 616, viewBox <= 400 per Rule 91) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 616" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="616" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="186" height="208" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="12" y="10" width="376" height="76" rx="16" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
      B(200, 42, 'BÓNG NẮNG VÀ PHƯƠNG', 'SHADOWS AND DIRECTION', 22, '#9a3412');
    s += cell(10, 98, ORANGE) + B(103, 136, 'Sáng (7 giờ)', 'Morning', 22, ORANGE) +
      B(103, 194, 'Nắng phía Đông', 'Sun in East', 22, INK) +
      B(103, 252, 'Bóng về Tây', 'Shadow West', 22, BLUE);
    s += cell(204, 98, GREEN) + B(297, 136, 'Trưa (12 giờ)', 'Noon', 22, GREEN) +
      B(297, 194, 'Nắng lên cao', 'Sun high up', 22, INK) +
      B(297, 252, 'Bóng ngắn nhất', 'Shortest', 22, GREEN);
    s += cell(10, 318, BLUE) + B(103, 356, 'Chiều (17 giờ)', 'Afternoon', 22, BLUE) +
      B(103, 414, 'Nắng phía Tây', 'Sun in West', 22, INK) +
      B(103, 472, 'Bóng về Đông', 'Shadow East', 22, ORANGE);
    s += cell(204, 318, PURPLE) + B(297, 356, 'Toán đo bóng', 'Measuring', 22, PURPLE) +
      B(297, 414, 'Xem giờ đúng', 'Read clock', 22, INK) +
      B(297, 472, 'So dài ngắn', 'Compare cm', 22, MUTED);
    s += '<rect x="10" y="540" width="380" height="64" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(24, 564) + B(216, 568, 'Không nhìn thẳng Mặt Trời', 'Never look at the Sun', 22, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint text <= 8 words!) */
  var kpOpp = card(B(200, 62, 'Bóng ngược phía Mặt Trời', 'Shadow opposite the Sun', 22, ORANGE) +
    B(200, 138, 'Sáng: Tây · Chiều: Đông', 'AM: West · PM: East', 22, BLUE), 216);
  var kpNoon = card(B(200, 62, 'Giữa trưa bóng ngắn nhất', 'Shortest shadow at noon', 22, GREEN) +
    B(200, 138, 'Sáng sớm, chiều muộn dài', 'Longest early and late', 22, INK), 216);
  var kpMath = card(B(200, 62, 'Xem giờ và đo bằng cm', 'Read time, measure in cm', 22, PURPLE) +
    B(200, 138, 'Trừ hai số để biết hơn kém', 'Subtract to compare', 22, INK), 216);
  var kpSafe = card(B(200, 62, 'Không nhìn thẳng Mặt Trời', 'Never look at the Sun', 22, RED) +
    B(200, 138, 'Chỉ nhìn bóng trên mặt đất', 'Look at the shadow only', 22, GREEN), 216);

  KL.registerLesson({
    id: 's3-sun-shadow',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Chỉ nhìn bóng cái que trên sân và xem đồng hồ, làm sao con đoán được phương Đông Tây và buổi nào?',
      en: 'By measuring a stick shadow and reading a clock, how can you tell East, West, and the time of day?'
    },

    terms: [
      { vi: 'bóng nắng', en: 'sun shadow', note: { vi: 'vùng tối in trên mặt đất khi vật chắn ánh nắng Mặt Trời', en: 'the dark patch on the ground when an object blocks sunlight' } },
      { vi: 'ngược phía', en: 'opposite side', note: { vi: 'Mặt Trời ở phía đông thì bóng đổ sang phía tây và ngược lại', en: 'when the Sun is in the east, the shadow points west' } },
      { vi: 'giữa trưa', en: 'noon', note: { vi: 'khoảng 12 giờ trưa, lúc Mặt Trời lên cao và bóng ngắn nhất', en: 'around 12:00 when the Sun is high and shadows are shortest' } },
      { vi: 'đo độ dài (cm)', en: 'length in cm', note: { vi: 'dùng thước đo bóng que bằng xăng-ti-mét để so dài ngắn', en: 'measuring shadow length in centimetres to compare' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17',
        title: { vi: 'Xác định bốn phương bằng Mặt Trời (TNXH 3)', en: 'Finding four directions by the Sun (Grade 3)' },
        url: 'https://www.youtube.com/watch?v=kI-PrY1yDC4' },
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-17',
        title: { vi: 'Bài 26: Bốn phương Đông Tây Nam Bắc (Thầy Kiệt)', en: 'Four directions East West South North (Grade 3)' },
        url: 'https://www.youtube.com/watch?v=E9v6mJxNi7c' },
      { kind: 'video', lang: 'vi', source: 'Ông Giáo Vlog', verified: '2026-12-17',
        title: { vi: 'Cách xem hướng nắng sáng và chiều (Ông Giáo Vlog)', en: 'Morning and afternoon sun directions (Grade 3)' },
        url: 'https://www.youtube.com/watch?v=oYXNr065Khg' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vì sao bóng nắng đổi hướng và độ dài? (tiếng Anh)', en: 'Why shadows change length and direction during the day' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how shadows change during the day kids science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Làm đồng hồ Mặt Trời đơn giản (tiếng Anh)', en: 'Simple stick sundial experiment for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('make a stick sundial science for kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Lúc 8 giờ sáng, lớp con cắm một que thẳng ở sân trường. Nắng chiếu từ phía đông tạo ra một vệt bóng dài trên sân.',
          en: 'At 8:00 AM, your class places a vertical stick in the schoolyard. Sunlight from the east casts a long shadow.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Que cắm trên sân lúc 8 giờ sáng: Mặt Trời phía đông, dấu hỏi hai bên để đoán hướng bóng.', en: 'Stick at 8:00 AM: Sun in the east, question marks on both sides to predict the shadow.' }
        },
        prompt: { vi: 'Bóng của que lúc 8 giờ sáng đổ về phía nào?', en: 'Which way does the stick shadow point at 8:00 AM?' },
        options: [
          { text: { vi: 'Phía tây (ngược nắng)', en: 'West (opposite the Sun)' } },
          { text: { vi: 'Phía đông (cùng nắng)', en: 'East (toward the Sun)' } },
          { text: { vi: 'Không có bóng lúc sáng', en: 'No shadow in the morning' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mặt Trời mọc phía **đông**, nên buổi sáng bóng nằm về phía **tây** (ngược phía Mặt Trời)! Đo bóng cùng với xem giờ giúp con biết cả phương hướng lẫn buổi trong ngày.',
          en: 'The Sun rises in the **east**, so the morning shadow points **west** (opposite the Sun)! Measuring shadows with a clock reveals both direction and time.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn các mốc giờ từ sáng đến chiều để xem Mặt Trời di chuyển, bóng que đổi hướng và đổi độ dài (cm, số giả sử), rồi chọn đúng hướng bóng.',
          en: 'Tap each time from morning to afternoon to see the Sun move and the shadow change direction and length (assumed cm), then pick the shadow direction.'
        },
        widget: 's3-sun-shadow/sun-dial',
        tasks: [
          { id: 'pick-morning', auto: true, text: { vi: 'Bấm 7 giờ hoặc 9 giờ để xem bóng buổi sáng đổ về phía nào.', en: 'Tap 7:00 or 9:00 to see which way the morning shadow points.' } },
          { id: 'pick-noon', auto: true, text: { vi: 'Bấm 12 giờ để xem bóng giữa trưa dài hay ngắn.', en: 'Tap 12:00 to see if the noon shadow is long or short.' } },
          { id: 'pick-afternoon', auto: true, text: { vi: 'Bấm 15 giờ hoặc 17 giờ để xem bóng buổi chiều đổ về phía nào.', en: 'Tap 15:00 or 17:00 to see which way the afternoon shadow points.' } },
          { id: 'check-dir', auto: true, text: { vi: 'Trả lời đúng câu chọn hướng bóng trong hộp khám phá.', en: 'Pick the right shadow direction in the explorer box.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Dùng đồng hồ và thước cm đo bóng nắng, con biết ngay hướng Đông Tây và buổi nào.',
            en: 'Measuring sun shadows with a clock and cm ruler tells you East, West, and the time of day.'
          } },
          { type: 'chain', title: { vi: 'Bóng đổi hướng và đổi dài theo giờ', en: 'Shadows change direction and length with time' }, items: [
            { svg: picSunMove, alt: { vi: 'Sáng 7 giờ bóng dài về tây; trưa 12 giờ bóng ngắn nhất; chiều 17 giờ bóng dài về đông.', en: '7:00 AM long west shadow; 12:00 noon shortest; 5:00 PM long east shadow.' },
              text: { vi: 'Sáng bóng về **tây**, trưa **ngắn nhất**, chiều bóng về **đông**.', en: 'Morning points **west**, noon is **shortest**, afternoon points **east**.' } },
            { svg: picBarLen, alt: { vi: 'Biểu đồ độ dài bóng giả sử: 7 giờ 150 cm, 9 giờ 80 cm, 12 giờ 20 cm, 15 giờ 85 cm.', en: 'Assumed shadow lengths: 7:00 is 150 cm, 9:00 is 80 cm, 12:00 is 20 cm, 15:00 is 85 cm.' },
              text: { vi: 'Đo bóng bằng **cm** giúp con so sánh bóng dài hơn bao nhiêu.', en: 'Measuring in **cm** lets you compare how much longer a shadow is.' } }
          ] },
          { type: 'check', question: { id: 's3ss-c1', type: 'mcq',
            prompt: { vi: 'Que cao 100 cm. Theo bảng giả sử trên, lúc mấy giờ bóng dài hơn que?', en: 'The stick is 100 cm tall. In the assumed chart above, when is the shadow longer than the stick?' },
            options: [
              { text: { vi: 'Lúc 7 giờ sáng', en: 'At 7:00 AM' }, correct: true, feedback: { vi: 'Đúng! 150 cm dài hơn 100 cm. Sáng sớm Mặt Trời còn thấp nên bóng dài.', en: 'Right! 150 cm is longer than 100 cm. Early on the Sun is low, so the shadow is long.' } },
              { text: { vi: 'Lúc 12 giờ trưa', en: 'At 12:00 noon' }, feedback: { vi: 'Lúc đó bóng dài 20 cm, vẫn ngắn hơn que 100 cm.', en: 'The shadow is 20 cm then, still shorter than the 100 cm stick.' } },
              { text: { vi: 'Lúc 9 giờ sáng', en: 'At 9:00 AM' }, feedback: { vi: 'Lúc đó bóng dài 80 cm, vẫn ngắn hơn que 100 cm.', en: 'The shadow is 80 cm then, still shorter than the 100 cm stick.' } },
              { text: { vi: 'Lúc 15 giờ chiều', en: 'At 3:00 PM' }, feedback: { vi: 'Lúc đó bóng dài 85 cm, vẫn ngắn hơn que 100 cm.', en: 'The shadow is 85 cm then, still shorter than the 100 cm stick.' } }
            ],
            explain: { vi: 'Trong bảng, chỉ có bóng 150 cm dài hơn que 100 cm.', en: 'In the chart, only the 150 cm shadow is longer than the 100 cm stick.' } } },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn cho mắt:** Con **không bao giờ nhìn thẳng vào Mặt Trời**. Khi đo bóng ngoài sân, chỉ nhìn xuống bóng que trên mặt đất.',
            en: '**Eye safety:** **Never look straight at the Sun**. When measuring outdoors, only look at the shadow on the ground.'
          } },
          { type: 'check', question: { id: 's3ss-c2', type: 'mcq',
            prompt: { vi: 'Lan muốn biết lúc nào bóng que ngắn nhất. Cách nào vừa đúng vừa an toàn cho mắt?', en: 'Lan wants to know when the stick shadow is shortest. Which way is correct and safe for her eyes?' },
            options: [
              { text: { vi: 'Đo bóng nhiều giờ rồi so số đo', en: 'Measure at several times and compare' }, correct: true, feedback: { vi: 'Đúng! Bóng nằm dưới đất nên mắt an toàn, và có số đo để so.', en: 'Right! The shadow is on the ground, so eyes are safe, and there are numbers to compare.' } },
              { text: { vi: 'Nhìn Mặt Trời xem lúc nào cao nhất', en: 'Watch the Sun to see when it is highest' }, feedback: { vi: 'Không bao giờ nhìn thẳng Mặt Trời, rất hại mắt.', en: 'Never look straight at the Sun; it harms your eyes.' } },
              { text: { vi: 'Đo một lần lúc sáng là đủ biết', en: 'Measuring once in the morning is enough' }, feedback: { vi: 'Chỉ có một số đo thì không so được với giờ khác.', en: 'With only one measurement you cannot compare with other times.' } },
              { text: { vi: 'Nheo mắt nhìn nắng rồi đoán giờ', en: 'Squint at the Sun and guess the time' }, feedback: { vi: 'Nheo mắt nhìn Mặt Trời vẫn hại mắt.', en: 'Squinting at the Sun still harms your eyes.' } }
            ],
            explain: { vi: 'Đo bóng dưới đất ở nhiều giờ, rồi so xem số nào nhỏ nhất.', en: 'Measure the shadow on the ground at several times, then see which number is smallest.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: sáng bóng về tây, trưa bóng ngắn nhất, chiều bóng về đông, dùng đồng hồ và thước cm để đo; không nhìn thẳng Mặt Trời.', en: 'Four-box map: morning west shadow, noon shortest, afternoon east shadow, clock and cm ruler; never stare at the Sun.' },
          caption: { vi: 'Tóm tắt cách dùng bóng nắng chỉ phương và chỉ giờ.', en: 'Summary of using shadows for direction and time.' }
        },
        keyPoints: [
          { svg: kpOpp, alt: { vi: 'Bóng luôn nằm ngược phía Mặt Trời.', en: 'Shadows point opposite the Sun.' },
            text: { vi: 'Bóng luôn nằm ngược phía Mặt Trời.', en: 'Shadows always point opposite the Sun.' } },
          { svg: kpNoon, alt: { vi: 'Giữa trưa bóng ngắn nhất.', en: 'Shortest shadow at noon.' },
            text: { vi: 'Khoảng giữa trưa bóng ngắn nhất.', en: 'Shadows are shortest around noon.' } },
          { svg: kpMath, alt: { vi: 'Xem đồng hồ và đo bóng bằng cm.', en: 'Read clocks and measure in cm.' },
            text: { vi: 'Xem giờ và đo bóng bằng cm.', en: 'Read the clock and measure in cm.' } },
          { svg: kpSafe, alt: { vi: 'Không nhìn thẳng vào Mặt Trời.', en: 'Never stare at the Sun.' },
            text: { vi: 'Không nhìn thẳng vào Mặt Trời.', en: 'Never look straight at the Sun.' } }
        ],
        links: [
          { lesson: 's3-directions', note: { vi: 'Bài Xác định các phương cho con biết Mặt Trời mọc phía đông, lặn phía tây để suy ra hướng bóng.', en: 'Directions teaches that the Sun rises in the east and sets in the west.' } },
          { lesson: 'm3-clock', note: { vi: 'Bài Xem đồng hồ giúp con đọc đúng giờ sáng, trưa, chiều khi ghi kết quả đo bóng.', en: 'Clocks helps you read morning, noon, and afternoon times accurately.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3ss-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectClock,
              alt: { vi: 'Đồng hồ kim chỉ 4 giờ, buổi chiều. Câu hỏi: quay về đâu?', en: 'Clock showing 4:00, afternoon. Question: face which way?' }
            },
            prompt: { vi: 'Đồng hồ chỉ 4 giờ chiều, trời nắng. Mai muốn thấy bóng mình ở ngay trước mặt. Mai phải quay mặt về phía nào?', en: 'The clock shows 4:00 PM and it is sunny. Mai wants to see her own shadow right in front of her. Which way should she face?' },
            options: [
              { text: { vi: 'Phía đông', en: 'East' }, correct: true, feedback: { vi: 'Đúng! Buổi chiều Mặt Trời ở phía tây, bóng ngả sang đông. Quay về đông là thấy bóng trước mặt.', en: 'Right! In the afternoon the Sun is in the west and shadows fall east. Face east to see yours in front.' } },
              { text: { vi: 'Phía tây', en: 'West' }, feedback: { vi: 'Quay về tây thì nắng chiếu vào mặt, bóng ở sau lưng.', en: 'Facing west, the Sun is in your face and the shadow is behind you.' } },
              { text: { vi: 'Phía bắc', en: 'North' }, feedback: { vi: 'Quay về bắc thì bóng ở bên tay phải, không ở trước mặt.', en: 'Facing north, the shadow is on your right, not in front of you.' } },
              { text: { vi: 'Phía nam', en: 'South' }, feedback: { vi: 'Quay về nam thì bóng ở bên tay trái, không ở trước mặt.', en: 'Facing south, the shadow is on your left, not in front of you.' } }
            ],
            explain: { vi: '4 giờ chiều, Mặt Trời ở phía tây nên bóng ngả về đông. Mai quay mặt về phía đông.', en: 'At 4:00 PM the Sun is in the west, so shadows fall east. Mai should face east.' } },

          { id: 's3ss-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử lúc 7 giờ bóng que dài 150 cm, lúc 9 giờ bóng que dài 80 cm. Bóng lúc 7 giờ dài hơn lúc 9 giờ bao nhiêu cm?', en: 'Suppose a stick shadow is 150 cm at 7:00 AM and 80 cm at 9:00 AM. How many cm longer is it at 7:00 AM?' },
            answer: 70, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 230, feedback: { vi: 'Con đã cộng 150 + 80. Hỏi dài hơn bao nhiêu thì làm phép trừ: 150 − 80 = 70 cm.', en: 'You added instead of subtracting: 150 − 80 = 70 cm.' } },
              { value: 80, feedback: { vi: '80 cm là độ dài lúc 9 giờ; lấy 150 − 80 = 70 cm.', en: '80 cm is the 9:00 length; 150 − 80 = 70 cm.' } }
            ],
            wrongFeedback: { vi: 'Lấy 150 trừ 80 để tìm phần dài hơn.', en: 'Subtract 80 from 150.' },
            explain: { vi: '150 − 80 = 70 (cm).', en: '150 − 80 = 70 cm.' } },

          { id: 's3ss-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: "Từ sáng đến chiều, bóng que cứ ngắn dần mãi." Nam sai ở đâu?', en: 'Nam says: "From morning to late afternoon, the stick shadow keeps getting shorter." What is wrong?' },
            options: [
              { text: { vi: 'Qua trưa, bóng lại dài dần ra', en: 'After noon, shadows grow longer' }, correct: true, feedback: { vi: 'Đúng! Buổi chiều Mặt Trời xuống thấp dần nên bóng dài ra.', en: 'Right! In the afternoon the Sun gets lower, so shadows grow longer.' } },
              { text: { vi: 'Buổi sáng, bóng que dài dần ra', en: 'In the morning, shadows grow longer' }, feedback: { vi: 'Buổi sáng Mặt Trời lên cao dần nên bóng ngắn lại.', en: 'In the morning the Sun climbs higher, so shadows get shorter.' } },
              { text: { vi: 'Cả ngày, bóng que dài như nhau', en: 'All day long, shadows stay the same' }, feedback: { vi: 'Mỗi giờ đo được một số khác nhau, bóng không dài như nhau.', en: 'Each hour gives a different length; shadows do not stay the same.' } },
              { text: { vi: 'Đến trưa, bóng que dài nhất', en: 'At noon, the shadow is longest' }, feedback: { vi: 'Giữa trưa Mặt Trời cao nhất nên bóng ngắn nhất.', en: 'At noon the Sun is highest, so the shadow is shortest.' } }
            ],
            explain: { vi: 'Bóng ngắn dần đến giữa trưa, rồi lại dài dần ra vào buổi chiều.', en: 'Shadows get shorter until noon, then grow longer again in the afternoon.' } },

          { id: 's3ss-p4', type: 'order', kind: 'explain',
            prompt: { vi: 'Minh đo bóng que 4 lần trong một ngày nắng (số giả sử) mà quên ghi giờ. Xếp các lần đo từ sáng sớm đến chiều muộn.', en: 'Minh measured the stick shadow 4 times on a sunny day (assumed numbers) but forgot to note the times. Order the readings from early morning to late afternoon.' },
            items: [
              { text: { vi: 'Bóng dài 140 cm, về phía tây', en: '140 cm shadow pointing west' } },
              { text: { vi: 'Bóng dài 75 cm, về phía tây', en: '75 cm shadow pointing west' } },
              { text: { vi: 'Bóng ngắn nhất, 25 cm', en: 'Shortest shadow, 25 cm' } },
              { text: { vi: 'Bóng dài 120 cm, về phía đông', en: '120 cm shadow pointing east' } }
            ],
            wrongFeedback: { vi: 'Nhìn hướng bóng trước: phía nào là buổi sáng? Rồi so các số đo.', en: 'Look at the direction first: which side means morning? Then compare the lengths.' },
            explain: { vi: 'Sáng bóng về tây và ngắn dần, trưa ngắn nhất, chiều bóng sang đông.', en: 'Morning shadows point west and shrink, noon is shortest, afternoon shadows point east.' } },

          { id: 's3ss-p5', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Cây bút chì dựng đứng có bóng dài 3 cm lúc 12 giờ và 24 cm lúc 17 giờ (số giả sử). Bóng lúc 17 giờ dài gấp mấy lần bóng lúc 12 giờ?', en: 'An upright pencil has a 3 cm shadow at 12:00 and a 24 cm shadow at 17:00 (assumed numbers). How many times as long as the 12:00 shadow is the 17:00 shadow?' },
            answer: 8, tolerance: 0, unit: { vi: 'lần', en: 'times' },
            commonErrors: [
              { value: 21, feedback: { vi: '21 cm là phần dài hơn (24 − 3). Hỏi gấp mấy lần thì làm phép chia: 24 : 3 = 8 lần.', en: '21 cm is how much longer it is (24 − 3). For how many times, divide: 24 ÷ 3 = 8 times.' } },
              { value: 27, feedback: { vi: 'Con đã cộng 24 + 3. Hỏi gấp mấy lần thì làm phép chia: 24 : 3 = 8 lần.', en: 'You added 24 + 3. For how many times, divide: 24 ÷ 3 = 8 times.' } }
            ],
            wrongFeedback: { vi: 'Lấy 24 chia cho 3.', en: 'Divide 24 by 3.' },
            explain: { vi: '24 : 3 = 8 (lần).', en: '24 ÷ 3 = 8 times.' } },

          { id: 's3ss-p6', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu hôm đó mây đen che kín Mặt Trời, bóng cái que trên sân sẽ ra sao?', en: 'What happens to the stick shadow if thick clouds cover the Sun?' },
            options: [
              { text: { vi: 'Mờ hoặc không thấy bóng', en: 'Faint or no clear shadow' }, correct: true, feedback: { vi: 'Đúng! Phải có ánh nắng chiếu vào que mới tạo ra bóng rõ để đo.', en: 'Right! Direct sunlight is needed to cast a clear shadow.' } },
              { text: { vi: 'Bóng dài gấp đôi ngày nắng', en: 'Twice as long as sunny days' }, feedback: { vi: 'Không có nắng chiếu thẳng thì bóng bị mờ đi, không dài ra.', en: 'Without direct sunlight the shadow fades instead of growing.' } },
              { text: { vi: 'Bóng vẫn rõ như lúc nắng', en: 'Just as clear as in sunshine' }, feedback: { vi: 'Mây che mất nắng chiếu thẳng nên bóng không còn rõ.', en: 'Clouds block the direct sunlight, so the shadow is no longer clear.' } },
              { text: { vi: 'Bóng đổi sang phía bên kia', en: 'It moves to the other side' }, feedback: { vi: 'Mây không làm Mặt Trời đổi phía. Bóng chỉ mờ đi hoặc mất.', en: 'Clouds do not move the Sun to another side. The shadow just fades or disappears.' } }
            ],
            explain: { vi: 'Cần có ánh nắng Mặt Trời chiếu vào vật mới có bóng rõ để xác định phương.', en: 'Direct sunlight is needed for a clear shadow to show direction.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Lớp con cắm một que thẳng giữa sân. Hãy đọc đồng hồ và số đo bóng (giả sử) trên hình để trả lời.',
          en: 'Your class puts a straight stick in the yard. Read the clocks and assumed shadow lengths in the picture to answer.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Hai lần đo bóng giả sử: đồng hồ 9 giờ bóng 80 cm; đồng hồ 12 giờ bóng 20 cm.', en: 'Two assumed readings: 9:00 clock with 80 cm shadow; 12:00 clock with 20 cm shadow.' }
        },
        questions: [
          { id: 's3ss-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Nhìn hai đồng hồ trên hình, từ lần đo thứ nhất đến lần đo thứ hai cách nhau mấy giờ?', en: 'Looking at the two clocks above, how many hours pass between the first and second reading?' },
            answer: 3, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 21, feedback: { vi: 'Lấy 12 − 9 = 3 giờ, không cộng 12 + 9.', en: 'Subtract 12 − 9 = 3 hours, do not add.' } },
              { value: 4, feedback: { vi: 'Đếm từ 9 giờ đến 12 giờ: 10, 11, 12 là 3 giờ.', en: 'Count from 9 to 12: that is 3 hours.' } }
            ],
            wrongFeedback: { vi: 'Đọc giờ trên hai đồng hồ (9 giờ và 12 giờ) rồi trừ.', en: 'Read both clocks (9:00 and 12:00) and subtract.' },
            explain: { vi: '12 − 9 = 3 (giờ).', en: '12 − 9 = 3 hours.' } },

          { id: 's3ss-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Từ lần đo thứ nhất đến lần đo thứ hai, bóng trên hình ngắn đi bao nhiêu cm?', en: 'From the first reading to the second, how many cm shorter did the shadow become?' },
            answer: 60, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 100, feedback: { vi: '100 là 80 + 20; tìm phần ngắn đi lấy 80 − 20 = 60 cm.', en: 'Subtract 80 − 20 = 60 cm, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 80 cm trừ 20 cm.', en: 'Subtract 20 cm from 80 cm.' },
            explain: { vi: '80 − 20 = 60 (cm).', en: '80 − 20 = 60 cm.' } },

          { id: 's3ss-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: '9 giờ sáng, nắng gắt. Sân có bức tường cao chạy từ bắc xuống nam. Con đứng bên nào của tường thì mát?', en: 'It is 9:00 AM and very sunny. A tall wall in the yard runs from north to south. Which side of the wall is shady?' },
            options: [
              { text: { vi: 'Bên phía tây', en: 'The west side' }, correct: true, feedback: { vi: 'Đúng! Buổi sáng Mặt Trời ở phía đông, bóng tường ngả sang tây.', en: 'Right! In the morning the Sun is in the east, so the wall\'s shadow falls west.' } },
              { text: { vi: 'Bên phía đông', en: 'The east side' }, feedback: { vi: 'Buổi sáng, bên phía đông đang bị nắng chiếu thẳng vào.', en: 'In the morning, the east side is in full sun.' } },
              { text: { vi: 'Cả hai bên', en: 'Both sides' }, feedback: { vi: 'Bóng tường chỉ ngả về một phía, ngược phía Mặt Trời.', en: 'The wall\'s shadow falls on one side only, opposite the Sun.' } },
              { text: { vi: 'Không bên nào', en: 'Neither side' }, feedback: { vi: '9 giờ sáng, bức tường cao vẫn có bóng đủ rộng để đứng.', en: 'At 9:00 AM a tall wall still has a shadow wide enough to stand in.' } }
            ],
            explain: { vi: '9 giờ sáng, Mặt Trời ở phía đông nên bóng tường ngả sang phía tây.', en: 'At 9:00 AM the Sun is in the east, so the wall\'s shadow falls to the west.' } }
        ],
        mission: {
          vi: 'Cùng bố mẹ đặt một chai nước ở sân nắng vào buổi sáng và buổi chiều (không nhìn thẳng Mặt Trời). Dùng thước đo bóng chai (cm) và xem đồng hồ để so sánh.',
          en: 'With a parent, place a bottle in a sunny yard in the morning and afternoon (never stare at the Sun). Measure its shadow in cm and note the clock time.'
        }
      },

      review: {
        cards: [
          { id: 's3ss-r1', front: { vi: 'Buổi sáng Mặt Trời mọc phía nào? Bóng đổ về phía nào?', en: 'Where does the Sun rise, and which way do morning shadows point?' },
            back: { vi: 'Mặt Trời mọc phía đông, bóng đổ về phía tây.', en: 'The Sun rises in the east; morning shadows point west.' } },
          { id: 's3ss-r2', front: { vi: 'Buổi chiều bóng nắng đổ về phía nào?', en: 'Which way do afternoon shadows point?' },
            back: { vi: 'Mặt Trời lặn phía tây nên bóng đổ về phía đông.', en: 'The Sun sets in the west, so afternoon shadows point east.' } },
          { id: 's3ss-r3', front: { vi: 'Lúc nào trong ngày bóng nắng ngắn nhất?', en: 'When during the day is a shadow shortest?' },
            back: { vi: 'Khoảng giữa trưa (12 giờ) khi Mặt Trời lên cao.', en: 'Around noon (12:00) when the Sun is highest.' } },
          { id: 's3ss-r4', front: { vi: 'Muốn biết bóng sáng dài hơn bóng trưa mấy cm, làm phép tính gì?', en: 'How do you find how many cm longer a morning shadow is than a noon shadow?' },
            back: { vi: 'Lấy độ dài bóng sáng trừ độ dài bóng trưa.', en: 'Subtract the noon length from the morning length.' } },
          { id: 's3ss-r5', front: { vi: 'Quy tắc an toàn mắt khi quan sát bóng nắng?', en: 'What is the eye safety rule when observing sun shadows?' },
            back: { vi: 'Không bao giờ nhìn thẳng vào Mặt Trời; chỉ nhìn bóng trên đất.', en: 'Never look directly at the Sun; only look at the shadow on the ground.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

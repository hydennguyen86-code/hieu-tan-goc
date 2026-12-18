/* s3-sun-shadow - Bóng nắng chỉ phương, chỉ giờ (Liên môn TNXH 3 Bài 26 x Toán 3 Xem đồng hồ, đo độ dài).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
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

  /* Simple analog clock SVG at (cx, cy), radius R, showing hour:min */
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
      var n = nums[k], an = (n / 12) * 2 * Math.PI, rN = R - 20;
      s += F(cx + rN * Math.sin(an), cy - rN * Math.cos(an) + 6, String(n), INK, 18);
    }
    var ma = (min / 60) * 2 * Math.PI;
    var ha = (((hour % 12) + min / 60) / 12) * 2 * Math.PI;
    s += '<line class="hand-min" data-min="' + min + '" x1="' + cx + '" y1="' + cy +
      '" x2="' + r1(cx + (R - 14) * Math.sin(ma)) + '" y2="' + r1(cy - (R - 14) * Math.cos(ma)) +
      '" stroke="' + BLUE + '" stroke-width="3.2" stroke-linecap="round"/>';
    s += '<line class="hand-hour" data-hour="' + hour + '" x1="' + cx + '" y1="' + cy +
      '" x2="' + r1(cx + (R - 24) * Math.sin(ha)) + '" y2="' + r1(cy - (R - 24) * Math.cos(ha)) +
      '" stroke="' + RED + '" stroke-width="4.4" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
    return s;
  }

  /* Hook figure: stick in schoolyard at 8:00 (Sun in East, long shadow pointing West) */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="198" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="148" width="376" height="62" rx="10" fill="#fef3c7"/>' +
    '<circle cx="332" cy="56" r="22" fill="#f59e0b" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    seg(304, 68, 204, 152, '#f59e0b', 2.2, '6,5') +
    '<line x1="200" y1="88" x2="200" y2="154" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>' +
    '<line x1="200" y1="154" x2="66" y2="154" stroke="#475569" stroke-width="9" stroke-linecap="round"/>' +
    B(72, 182, 'Tây (bóng)', 'West (shadow)', 18, INK) +
    B(320, 182, 'Đông (nắng)', 'East (sun)', 18, ORANGE) +
    B(118, 46, 'Sáng 8:00', '8:00 AM', 18, BLUE), 226);

  /* Why chain 1: Morning vs Noon vs Afternoon shadows (Rule 18 checked: 3 stacked horizontal rows) */
  var picSunMove = card(
    '<rect x="12" y="12" width="376" height="72" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(106, 40, 'Sáng (7:00)', 'Morning', 18, ORANGE) +
    B(284, 40, 'Bóng dài về Tây', 'Long, West', 18, INK) +
    '<rect x="12" y="94" width="376" height="72" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(106, 122, 'Trưa (12:00)', 'Noon', 18, GREEN) +
    B(284, 122, 'Bóng ngắn nhất', 'Shortest', 18, INK) +
    '<rect x="12" y="176" width="376" height="72" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(106, 204, 'Chiều (17:00)', 'Afternoon', 18, BLUE) +
    B(284, 204, 'Bóng dài về Đông', 'Long, East', 18, INK), 262);

  /* Why chain 2: Measuring shadow length (assumed cm values) across the day */
  var picBarLen = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    B(200, 38, 'Độ dài bóng que (giả sử)', 'Shadow length (assumed)', 18, PURPLE) +
    F(64, 96, '7:00', ORANGE, 18) + '<rect x="108" y="78" width="180" height="24" rx="6" fill="#fdba74"/>' + F(332, 96, '150 cm', ORANGE, 18) +
    F(64, 134, '9:00', BLUE, 18) + '<rect x="108" y="116" width="96" height="24" rx="6" fill="#93c5fd"/>' + F(246, 134, '80 cm', BLUE, 18) +
    F(64, 172, '12:00', GREEN, 18) + '<rect x="108" y="154" width="24" height="24" rx="6" fill="#86efac"/>' + F(176, 172, '20 cm', GREEN, 18) +
    F(64, 210, '15:00', PURPLE, 18) + '<rect x="108" y="192" width="102" height="24" rx="6" fill="#c4b5fd"/>' + F(252, 210, '85 cm', PURPLE, 18), 248);

  /* Connect figure (m3-clock + s3-directions): Clock showing 3:00 PM (15:00) + shadow east */
  var picConnectClock = card(
    clockFace(104, 114, 72, 3, 0) +
    '<rect x="200" y="28" width="186" height="172" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(293, 62, 'Buổi chiều', 'Afternoon', 18, BLUE) +
    B(293, 116, 'Nắng phía Tây', 'Sun in West', 18, ORANGE) +
    B(293, 168, 'Bóng về đâu?', 'Shadow side?', 18, RED), 228);

  /* Apply figure: Two readings on schoolyard flagpole (9:00 = 80 cm, 12:00 = 20 cm) */
  var figApply = card(
    '<rect x="12" y="12" width="182" height="196" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    clockFace(103, 76, 48, 9, 0) +
    B(103, 152, 'Bóng: 80 cm', 'Shadow: 80 cm', 18, ORANGE) +
    '<rect x="206" y="12" width="182" height="196" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    clockFace(297, 76, 48, 12, 0) +
    B(297, 152, 'Bóng: 20 cm', 'Shadow: 20 cm', 18, GREEN), 224);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="34" y="10" width="412" height="76" rx="18" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="4"/>' +
      T(240, 42, 'BÓNG NẮNG CHỈ PHƯƠNG, GIỜ', 'SHADOWS, DIRECTION & TIME', { size: 20, weight: 800, fill: '#9a3412' });
    s += cell(10, 100, ORANGE) + B(122, 140, 'Sáng (7–9 giờ)', 'Morning', 19, ORANGE) +
      B(122, 196, 'Nắng phía Đông', 'Sun in East', 18, INK) +
      B(122, 252, 'Bóng về Tây', 'Shadow West', 18, BLUE);
    s += cell(245, 100, GREEN) + B(357, 140, 'Trưa (12 giờ)', 'Noon', 19, GREEN) +
      B(357, 196, 'Nắng lên cao', 'Sun high up', 18, INK) +
      B(357, 252, 'Bóng ngắn nhất', 'Shortest', 18, GREEN);
    s += cell(10, 322, BLUE) + B(122, 362, 'Chiều (15–17 giờ)', 'Afternoon', 19, BLUE) +
      B(122, 418, 'Nắng phía Tây', 'Sun in West', 18, INK) +
      B(122, 474, 'Bóng về Đông', 'Shadow East', 18, ORANGE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Toán đo bóng', 'Measuring', 19, PURPLE) +
      B(357, 418, 'Xem giờ đúng', 'Read the clock', 18, INK) +
      B(357, 474, 'So dài ngắn (cm)', 'Compare cm', 18, MUTED);
    s += '<rect x="28" y="548" width="424" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(46, 569) + B(258, 572, 'Không nhìn thẳng Mặt Trời', 'Never stare at the Sun', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint text <= 8 words!) */
  var kpOpp = card(B(200, 62, 'Bóng ngược phía Mặt Trời', 'Shadow opposite the Sun', 20, ORANGE) +
    B(200, 134, 'Sáng: Tây · Chiều: Đông', 'AM: West · PM: East', 18, BLUE), 210);
  var kpNoon = card(B(200, 62, 'Giữa trưa bóng ngắn nhất', 'Shortest shadow at noon', 20, GREEN) +
    B(200, 134, 'Sáng sớm, chiều muộn dài', 'Longest early & late', 18, INK), 210);
  var kpMath = card(B(200, 62, 'Xem giờ và đo bằng cm', 'Read time & measure cm', 20, PURPLE) +
    B(200, 134, 'Trừ hai số để biết hơn kém', 'Subtract to compare', 18, INK), 210);
  var kpSafe = card(B(200, 62, 'Không nhìn thẳng Mặt Trời', 'Never look at the Sun', 20, RED) +
    B(200, 134, 'Chỉ nhìn bóng trên mặt đất', 'Look at the shadow only', 18, GREEN), 210);

  KL.registerLesson({
    id: 's3-sun-shadow',
    version: 1,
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
          alt: { vi: 'Que cắm trên sân lúc 8 giờ sáng: Mặt Trời phía đông, bóng que đổ dài sang phía tây.', en: 'Stick at 8:00 AM: Sun in the east, long shadow pointing west.' }
        },
        prompt: { vi: 'Bóng của que lúc 8 giờ sáng đổ về phía nào?', en: 'Which way does the stick shadow point at 8:00 AM?' },
        options: [
          { text: { vi: 'Phía tây (ngược nắng)', en: 'West (opposite the Sun)' } },
          { text: { vi: 'Phía đông (cùng nắng)', en: 'East (toward the Sun)' } },
          { text: { vi: 'Không có bóng lúc sáng', en: 'No shadow in the morning' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Mặt Trời mọc phía **đông**, nên bóng luôn nằm về phía **tây** (ngược phía Mặt Trời)! Đo bóng cùng với xem giờ giúp con biết cả phương hướng lẫn buổi trong ngày.',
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
          { id: 'pick-morning', auto: true, text: { vi: 'Bấm 7 giờ hoặc 9 giờ để xem bóng buổi sáng đổ sang phía tây.', en: 'Tap 7:00 or 9:00 to see the morning shadow point west.' } },
          { id: 'pick-noon', auto: true, text: { vi: 'Bấm 12 giờ để xem bóng giữa trưa ngắn nhất.', en: 'Tap 12:00 to see the shortest shadow at noon.' } },
          { id: 'pick-afternoon', auto: true, text: { vi: 'Bấm 15 giờ hoặc 17 giờ để xem bóng chiều đổi sang phía đông.', en: 'Tap 15:00 or 17:00 to see the afternoon shadow point east.' } },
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
            prompt: { vi: 'Trong bảng số giả sử trên, bóng que ngắn nhất vào lúc mấy giờ?', en: 'In the assumed chart above, at what time is the shadow shortest?' },
            options: [
              { text: { vi: '12 giờ trưa (20 cm)', en: '12:00 noon (20 cm)' }, correct: true, feedback: { vi: 'Đúng! Giữa trưa Mặt Trời lên cao nên bóng ngắn nhất (20 cm).', en: 'Right! At noon the Sun is high, so the shadow is shortest (20 cm).' } },
              { text: { vi: '7 giờ sáng (150 cm)', en: '7:00 AM (150 cm)' }, feedback: { vi: '150 cm là bóng rất dài lúc sáng sớm.', en: '150 cm is a very long early-morning shadow.' } },
              { text: { vi: '9 giờ sáng (80 cm)', en: '9:00 AM (80 cm)' }, feedback: { vi: '80 cm vẫn dài hơn 20 cm lúc 12 giờ.', en: '80 cm is still longer than 20 cm at noon.' } },
              { text: { vi: '15 giờ chiều (85 cm)', en: '3:00 PM (85 cm)' }, feedback: { vi: 'Buổi chiều Mặt Trời hạ thấp nên bóng dài ra 85 cm.', en: 'In the afternoon the Sun drops lower, so the shadow grows to 85 cm.' } }
            ],
            explain: { vi: 'Giữa trưa (12 giờ) Mặt Trời lên cao nhất nên bóng ngắn nhất.', en: 'At noon (12:00) the Sun is highest, so the shadow is shortest.' } } },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn cho mắt:** Con **không bao giờ nhìn thẳng vào Mặt Trời**. Khi đo bóng ngoài sân, chỉ nhìn xuống bóng que trên mặt đất.',
            en: '**Eye safety:** **Never look straight at the Sun**. When measuring outdoors, only look at the shadow on the ground.'
          } },
          { type: 'check', question: { id: 's3ss-c2', type: 'mcq',
            prompt: { vi: 'Cách quan sát nào an toàn nhất khi đo bóng nắng ngoài sân trường?', en: 'Which way is safest when observing sun shadows in the yard?' },
            options: [
              { text: { vi: 'Chỉ nhìn bóng trên đất', en: 'Only look at the shadow' }, correct: true, feedback: { vi: 'Chuẩn! Không nhìn thẳng vào Mặt Trời giúp bảo vệ mắt an toàn.', en: 'Right! Looking only at the shadow keeps your eyes safe.' } },
              { text: { vi: 'Ngước nhìn thẳng Mặt Trời', en: 'Stare straight at the Sun' }, feedback: { vi: 'Rất hại mắt! Tuyệt đối không nhìn thẳng vào Mặt Trời.', en: 'That hurts your eyes! Never stare at the Sun.' } },
              { text: { vi: 'Dùng kính lúp soi Mặt Trời', en: 'View the Sun with a lens' }, feedback: { vi: 'Kính lúp hội tụ nắng rất nguy hiểm, không bao giờ làm vậy.', en: 'A lens focuses sunlight dangerously; never do that.' } },
              { text: { vi: 'Nheo mắt nhìn Mặt Trời', en: 'Squint directly at the Sun' }, feedback: { vi: 'Nheo mắt vẫn bị tia nắng làm tổn thương mắt.', en: 'Squinting still lets bright sunlight harm your eyes.' } }
            ],
            explain: { vi: 'Tuyệt đối không nhìn thẳng vào Mặt Trời; chỉ quan sát bóng trên mặt đất.', en: 'Never look directly at the Sun; only observe shadows on the ground.' } } }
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
              alt: { vi: 'Đồng hồ kim chỉ 3 giờ chiều (15 giờ), nắng chiếu từ phía tây.', en: 'Clock showing 3:00 PM (15:00), Sun in the west.' }
            },
            prompt: { vi: 'Nhìn đồng hồ buổi chiều trên hình (kim ngắn số 3, kim dài số 12). Lúc này là 15 giờ, bóng que đổ về phía nào?', en: 'Look at the afternoon clock (3:00 PM / 15:00). Which way does the shadow point?' },
            options: [
              { text: { vi: 'Phía đông', en: 'East' }, correct: true, feedback: { vi: 'Chuẩn! 15 giờ là buổi chiều, Mặt Trời ngả về tây nên bóng đổ sang đông.', en: 'Right! At 3:00 PM the Sun is in the west, so the shadow points east.' } },
              { text: { vi: 'Phía tây', en: 'West' }, feedback: { vi: 'Buổi chiều Mặt Trời ở phía tây, bóng nằm phía ngược lại là phía đông.', en: 'In the afternoon the Sun is west, so the shadow points the opposite way: east.' } },
              { text: { vi: 'Phía bắc thẳng đứng', en: 'Straight north only' }, feedback: { vi: 'Chiều muộn nắng xiên từ tây sang nên bóng ngả rõ về phía đông.', en: 'Afternoon sunlight comes from the west, casting the shadow toward the east.' } },
              { text: { vi: 'Không có bóng nào', en: 'No shadow at all' }, feedback: { vi: 'Lúc 15 giờ Mặt Trời đã hạ thấp nên bóng dài ra rõ rệt.', en: 'At 3:00 PM the Sun is lower, making a clear long shadow.' } }
            ],
            explain: { vi: 'Đồng hồ chỉ 3 giờ chiều (15 giờ), Mặt Trời ở phía tây nên bóng đổ về phía đông.', en: 'At 3:00 PM (15:00) the Sun is in the west, so the shadow points east.' } },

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
            prompt: { vi: 'Nam nói: "Buổi sáng Mặt Trời ở phía đông nên bóng của que cũng chỉ về phía đông." Nam sai ở đâu?', en: 'Nam says: "In the morning the Sun is in the east, so the shadow also points east." What is Nam\'s mistake?' },
            options: [
              { text: { vi: 'Bóng nằm ngược nắng (phía tây)', en: 'Shadow is opposite Sun (west)' }, correct: true, feedback: { vi: 'Chính xác! Ánh nắng từ đông chiếu qua que nên bóng đổ sang phía tây.', en: 'Exact! Sunlight from the east casts the shadow toward the west.' } },
              { text: { vi: 'Mặt Trời mọc ở phía tây', en: 'The Sun rises in the west' }, feedback: { vi: 'Mặt Trời luôn mọc ở phía đông vào buổi sáng.', en: 'The Sun rises in the east every morning.' } },
              { text: { vi: 'Buổi sáng không có bóng que', en: 'Sticks have no morning shadow' }, feedback: { vi: 'Buổi sáng nắng chiếu xiên nên bóng que rất dài và rõ.', en: 'Morning sunlight is low, casting a long clear shadow.' } },
              { text: { vi: 'Chỉ buổi chiều bóng mới ngược', en: 'Only afternoon shadows oppose Sun' }, feedback: { vi: 'Cả sáng lẫn chiều, bóng đều nằm ở phía ngược Mặt Trời.', en: 'Both morning and afternoon shadows lie opposite the Sun.' } }
            ],
            explain: { vi: 'Bóng luôn nằm ở phía ngược với Mặt Trời, nên buổi sáng bóng đổ về phía tây.', en: 'Shadows always lie opposite the Sun, so morning shadows point west.' } },

          { id: 's3ss-p4', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp 4 lần đo bóng que (số giả sử) theo đúng thứ tự từ sáng sớm đến chiều muộn.', en: 'Order these 4 assumed shadow readings from early morning to late afternoon.' },
            items: [
              { text: { vi: '7 giờ: bóng dài 150 cm về phía tây', en: '7:00 AM: 150 cm shadow pointing west' } },
              { text: { vi: '9 giờ: bóng dài 80 cm về phía tây', en: '9:00 AM: 80 cm shadow pointing west' } },
              { text: { vi: '12 giờ: bóng ngắn nhất, 20 cm', en: '12:00 PM: shortest shadow, 20 cm' } },
              { text: { vi: '17 giờ: bóng dài 160 cm về phía đông', en: '5:00 PM: 160 cm shadow pointing east' } }
            ],
            wrongFeedback: { vi: 'Sáng bóng về tây ngắn dần tới 12 giờ, chiều bóng đổi sang đông và dài dần.', en: 'Morning west shadows shrink until noon, then afternoon east shadows grow.' },
            explain: { vi: 'Thứ tự thời gian: 7 giờ → 9 giờ → 12 giờ → 17 giờ.', en: 'Time order: 7:00 → 9:00 → 12:00 → 17:00.' } },

          { id: 's3ss-p5', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử lúc 12 giờ bóng que dài 20 cm, đến 17 giờ bóng que dài 160 cm. Lúc 17 giờ bóng dài gấp mấy lần lúc 12 giờ?', en: 'Suppose the shadow is 20 cm at 12:00 and 160 cm at 17:00. How many times longer is it at 17:00?' },
            answer: 8, tolerance: 0, unit: { vi: 'lần', en: 'times' },
            commonErrors: [
              { value: 140, feedback: { vi: '140 cm là dài hơn bao nhiêu cm; hỏi gấp mấy lần thì chia: 160 : 20 = 8 lần.', en: '140 cm is the difference; divide 160 ÷ 20 = 8 times.' } },
              { value: 6, feedback: { vi: 'Thử nhân lại: 20 × 8 = 160, nên đáp số là 8 lần.', en: 'Check: 20 × 8 = 160, so the answer is 8.' } }
            ],
            wrongFeedback: { vi: 'Chia 160 cho 20 (nhẩm 16 : 2).', en: 'Divide 160 by 20.' },
            explain: { vi: '160 : 20 = 8 (lần).', en: '160 ÷ 20 = 8 times.' } },

          { id: 's3ss-p6', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu hôm đó mây đen che kín Mặt Trời, bóng cái que trên sân sẽ ra sao?', en: 'What happens to the stick shadow if thick clouds cover the Sun?' },
            options: [
              { text: { vi: 'Mờ hoặc không thấy bóng', en: 'Faint or no clear shadow' }, correct: true, feedback: { vi: 'Đúng! Phải có ánh nắng chiếu vào que mới tạo ra bóng rõ để đo.', en: 'Right! Direct sunlight is needed to cast a clear shadow.' } },
              { text: { vi: 'Bóng dài gấp đôi ngày nắng', en: 'Twice as long as sunny days' }, feedback: { vi: 'Không có nắng chiếu thẳng thì bóng bị mờ đi, không dài ra.', en: 'Without direct sunlight the shadow fades instead of growing.' } },
              { text: { vi: 'Bóng đổi màu sang màu đỏ', en: 'Shadow turns bright red' }, feedback: { vi: 'Bóng là vùng tối chắn sáng, không đổi sang màu đỏ.', en: 'A shadow is just a dark patch, not a red shape.' } },
              { text: { vi: 'Bóng chỉ thẳng lên trời', en: 'Shadow points up to the sky' }, feedback: { vi: 'Bóng in trên mặt đất, không bay lên trời.', en: 'Shadows fall on the ground, not into the sky.' } }
            ],
            explain: { vi: 'Cần có ánh nắng Mặt Trời chiếu vào vật mới có bóng rõ để xác định phương.', en: 'Direct sunlight is needed for a clear shadow to show direction.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Cột cờ ở sân trường cũng giống một chiếc que lớn. Hãy đọc đồng hồ và số đo bóng (giả sử) trên hình để trả lời.',
          en: 'The school flagpole acts like a giant stick. Read the clocks and assumed shadow lengths above to answer.'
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
            prompt: { vi: 'Trong 3 giờ đó (từ 9 giờ đến 12 giờ), bóng cột cờ trên hình đã ngắn đi bao nhiêu cm?', en: 'During those 3 hours (9:00 to 12:00), how many cm shorter did the shadow become?' },
            answer: 60, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 100, feedback: { vi: '100 là 80 + 20; tìm phần ngắn đi lấy 80 − 20 = 60 cm.', en: 'Subtract 80 − 20 = 60 cm, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 80 cm trừ 20 cm.', en: 'Subtract 20 cm from 80 cm.' },
            explain: { vi: '80 − 20 = 60 (cm).', en: '80 − 20 = 60 cm.' } },

          { id: 's3ss-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Giờ ra chơi chiều lúc 15 giờ 30 phút, bạn thấy bóng cột cờ đổ về phía cổng trường. Cổng trường nằm ở phía nào của sân?', en: 'At 3:30 PM recess, the flagpole shadow points toward the school gate. Which side of the yard is the gate on?' },
            options: [
              { text: { vi: 'Phía đông', en: 'East' }, correct: true, feedback: { vi: 'Đúng rồi! 15 giờ 30 là buổi chiều, Mặt Trời ở phía tây nên bóng chỉ về phía đông.', en: 'Right! At 3:30 PM the Sun is in the west, so the shadow points east.' } },
              { text: { vi: 'Phía tây', en: 'West' }, feedback: { vi: 'Buổi chiều Mặt Trời ở phía tây, bóng đổ sang phía ngược lại là đông.', en: 'In the afternoon the Sun is west, so shadows point east.' } },
              { text: { vi: 'Phía bắc', en: 'North' }, feedback: { vi: 'Nắng chiều xiên từ tây sang đông nên bóng ngả về phía đông.', en: 'Afternoon sun shines from the west, casting shadows east.' } },
              { text: { vi: 'Không đoán được', en: 'Cannot tell' }, feedback: { vi: 'Biết giờ buổi chiều (15:30) là suy ra ngay bóng đổ về phía đông.', en: 'Knowing it is 3:30 PM tells you the shadow points east.' } }
            ],
            explain: { vi: 'Lúc 15 giờ 30 (chiều), Mặt Trời ở phía tây nên bóng cột cờ chỉ về phía đông.', en: 'At 3:30 PM the Sun is in the west, so the shadow points east.' } }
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

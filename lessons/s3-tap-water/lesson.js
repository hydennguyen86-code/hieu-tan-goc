/* s3-tap-water - Đánh răng tốn bao nhiêu lít nước? (Liên môn TNXH 3 Sử dụng hợp lí x Toán 3 Lít, mi-li-lít).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Unified assumed tap flow rate: 6 L/min; cup volume: 250 ml (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Open tap 2 min (6 L/min = 12 L) vs 1 cup 250 ml (assumed, bilingual B()) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="226" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(102, 42, 'Mở vòi 2 phút', 'Open tap 2 min', 18, RED) +
    B(102, 108, '6 l/phút', '6 L/min', 19, RED) +
    B(102, 174, '(giả sử)', '(assumed)', 18, INK) +
    '<rect x="208" y="12" width="180" height="226" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(298, 42, 'Hứng 1 cốc', 'Use 1 cup', 18, BLUE) +
    F(298, 124, '250 ml', BLUE, 22) +
    B(298, 174, 'khoá vòi lại', 'turn tap off', 18, INK), 252);

  /* Why figure 1: General L <-> ml conversion (no 4 cups = 1 L overlap with m3-measure) */
  var picConvert = card(
    '<rect x="12" y="12" width="376" height="106" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Đổi cùng đơn vị trước khi so', 'Match units before comparing', 18, BLUE) +
    B(200, 88, '1 lít = 1 000 ml', '1 L = 1 000 ml', 19, INK) +
    '<rect x="12" y="130" width="376" height="114" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 158, '2 lít = 2 000 ml', '2 L = 2 000 ml', 18, GREEN) +
    B(200, 208, '3 lít = 3 000 ml', '3 L = 3 000 ml', 18, INK), 258);

  /* Why figure 2: 1 person 1 day (2 brushes, unified 6 L/min -> 24 L vs 500 ml) */
  var picCompare = card(
    '<rect x="12" y="12" width="376" height="236" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 36, '1 người · 2 lần/ngày (giả sử)', '1 person · 2×/day (assumed)', 18, BLUE) +
    seg(12, 70, 388, 70, BLUE, 2) + seg(12, 160, 388, 160, '#cbd5e1', 1.5) +
    B(200, 96, 'Mở vòi: 2 lần × 2 ph × 6 l = 24 l', 'Open tap: 2×2 min × 6 L = 24 L', 18, RED) +
    B(200, 186, 'Dùng cốc 250 ml: chỉ 500 ml', 'Use 250 ml cup: only 500 ml', 18, GREEN), 262);

  /* Connect figure: 1 min open tap (unified 6 L/min = 6 L) vs cup 250 ml (assumed, bilingual B()) */
  var picConnect = card(
    '<rect x="10" y="12" width="184" height="196" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(102, 44, 'Mở vòi 1 phút', 'Tap open 1 min', 18, RED) +
    B(102, 108, '6 lít', '6 L', 20, RED) +
    B(102, 166, '(giả sử)', '(assumed)', 18, INK) +
    '<rect x="206" y="12" width="184" height="196" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 44, 'Hứng cốc súc', 'Use a rinse cup', 18, GREEN) +
    F(298, 128, '250 ml', GREEN, 22) +
    B(298, 166, 'khoá vòi ngay', 'turn tap off', 18, INK), 222);

  /* Apply figure: Hoa's family morning brush (4 people, 1 morning × 2 min at unified 6 L/min -> 48 L vs 1 L) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="226" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Nhà Hoa · 1 buổi sáng (giả sử)', 'Hoa family · 1 morning (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 154, 388, 154, '#cbd5e1', 1.5) +
    B(200, 96, 'Mở vòi (4 người): 48 lít / sáng', 'Open tap (4 people): 48 L / am', 18, RED) +
    B(200, 180, 'Hứng cốc (4 người): 1 lít / sáng', 'Use cup (4 people): 1 L / am', 18, BLUE), 252);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'TIẾT KIỆM NƯỚC & ĐO LÍT, ML', 'SAVING WATER & LITRES, ML', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Đổi lít và ml', 'Convert L and ml', 18, BLUE) +
      B(122, 196, '1 lít = 1 000 ml', '1 L = 1 000 ml', 18, INK) +
      B(122, 252, 'Cùng đơn vị mới so', 'Match units first', 18, GREEN);
    s += cell(245, 100, GREEN) + B(357, 140, 'Tính cho cả nhà', 'Family total', 18, GREEN) +
      B(357, 196, 'Nhân số người, lần', 'Multiply people', 18, INK) +
      B(357, 252, 'Trừ tìm nước dư', 'Subtract to save', 18, BLUE);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Nước sạch rất quý', 'Clean water matters', 18, ORANGE) +
      B(122, 418, 'Phải lọc xử lí kỹ', 'Needs treatment', 18, INK) +
      B(122, 474, 'Nguồn nước có hạn', 'Supply is limited', 18, RED);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Thói quen tốt', 'Smart habits', 18, PURPLE) +
      B(357, 418, 'Khoá vòi lúc chải', 'Turn off tap', 18, GREEN) +
      B(357, 474, 'Dùng cốc súc miệng', 'Use a rinse cup', 18, INK);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Đừng để vòi chảy suốt lúc chải răng!', 'Never leave the tap on while brushing!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: <= 8 words) */
  var kpUnit = card(B(200, 64, 'Đổi 1 lít bằng 1 000 ml', 'Convert 1 litre to 1000 ml', 18, BLUE) +
    B(200, 134, 'Cùng đơn vị mới so sánh được', 'Match units before comparing', 18, INK), 210);
  var kpTap = card(B(200, 64, 'Khoá vòi khi đang chải răng', 'Turn off the tap while brushing', 18, GREEN) +
    B(200, 134, 'Dùng cốc vẫn súc miệng sạch', 'A rinse cup still cleans well', 18, INK), 210);
  var kpSave = card(B(200, 64, 'Nhân số người ra lượng tiết kiệm', 'Multiply people to find savings', 18, ORANGE) +
    B(200, 134, 'Mỗi nhà tiết kiệm hàng chục lít', 'Families save dozens of litres', 18, INK), 210);
  var kpValue = card(B(200, 64, 'Nước sạch có hạn, phải xử lí', 'Clean water is limited and treated', 18, PURPLE) +
    B(200, 134, 'Dùng hợp lí bảo vệ nguồn nước', 'Wise use protects our water', 18, INK), 210);

  KL.registerLesson({
    id: 's3-tap-water',
    version: 1,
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
          alt: { vi: 'Mở vòi 2 phút với lưu lượng giả sử 6 lít/phút so với hứng 1 cốc 250 ml.', en: 'Open tap 2 min at assumed 6 L/min vs one 250 ml cup.' }
        },
        prompt: { vi: 'Theo con, mở vòi 2 phút như Minh thật ra tốn khoảng bao nhiêu nước?', en: 'How much water did Minh actually use in 2 minutes?' },
        options: [
          { text: { vi: 'Đúng 1 lít vì 2 phút rất ngắn', en: 'Just 1 litre since 2 min is short' } },
          { text: { vi: '8 lít vì lấy 6 cộng thêm 2', en: '8 litres from adding 6 plus 2' } },
          { text: { vi: '12 lít (gấp 48 lần cốc 250 ml)', en: '12 litres (48 times a 250 ml cup)' } }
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
            { svg: picConvert, alt: { vi: 'Đổi cùng đơn vị trước khi so: 1 lít = 1 000 ml, 2 lít = 2 000 ml, 3 lít = 3 000 ml.', en: 'Match units before comparing: 1 L = 1 000 ml, 2 L = 2 000 ml, 3 L = 3 000 ml.' },
              text: { vi: 'Đổi **1 lít = 1 000 ml** để so sánh công bằng.', en: 'Convert **1 L = 1 000 ml** to compare fairly.' } },
            { svg: picCompare, alt: { vi: '1 người 2 lần/ngày (giả sử vòi 6 l/phút): mở vòi 24 lít, dùng cốc 500 ml.', en: '1 person 2×/day (assumed 6 L/min): open tap 24 L vs cup 500 ml.' },
              text: { vi: 'Khoá vòi lúc chải răng giúp **tiết kiệm nước** mà răng vẫn sạch.', en: 'Turning off the tap while brushing **saves water** and keeps teeth clean.' } }
          ] },
          { type: 'check', question: { id: 's3tw-c1', type: 'mcq',
            prompt: { vi: 'Con rót đầy 3 bình nước nhỏ, mỗi bình 400 ml. Tổng lượng nước bằng bao nhiêu ml?', en: 'You fill 3 small jugs of 400 ml each. What is the total volume in ml?' },
            options: [
              { text: { vi: '1 200 ml', en: '1 200 ml' }, correct: true, feedback: { vi: 'Đúng! 3 × 400 ml = 1 200 ml (tức 1 lít 200 ml).', en: 'Right! 3 × 400 ml = 1 200 ml (1 L 200 ml).' } },
              { text: { vi: '700 ml', en: '700 ml' }, feedback: { vi: 'Phải nhân 3 × 400 ml chứ không cộng 300 + 400.', en: 'Multiply 3 × 400 ml instead of adding.' } },
              { text: { vi: '1 000 ml', en: '1 000 ml' }, feedback: { vi: '3 × 400 = 1 200 ml, nhiều hơn 1 000 ml (1 lít).', en: '3 × 400 = 1 200 ml, more than 1 000 ml (1 L).' } },
              { text: { vi: '1 600 ml', en: '1 600 ml' }, feedback: { vi: '1 600 ml là 4 bình; ở đây chỉ có 3 bình 400 ml.', en: '1 600 ml is 4 jugs; here there are 3 jugs of 400 ml.' } }
            ],
            explain: { vi: '3 × 400 ml = 1 200 ml.', en: '3 × 400 ml = 1 200 ml.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Thói quen nhỏ, lợi ích lớn:** Hứng sẵn 1 cốc nước, **khoá vòi** suốt lúc chải răng, rồi súc miệng thật sạch.',
            en: '**Small habit, big savings:** Fill one cup, **turn off the tap** while brushing, then rinse thoroughly.'
          } },
          { type: 'check', question: { id: 's3tw-c2', type: 'mcq',
            prompt: { vi: 'Vì sao chúng ta vẫn phải tiết kiệm nước máy dù mở vòi lúc nào cũng thấy nước chảy?', en: 'Why must we save tap water even when water flows whenever we open the faucet?' },
            options: [
              { text: { vi: 'Nước sạch phải xử lí, nguồn có hạn', en: 'Clean water needs treatment and is limited' }, correct: true, feedback: { vi: 'Chính xác! Lọc nước sạch tốn công sức, năng lượng và nguồn nước ngọt không vô tận.', en: 'Exact! Treating water takes energy and freshwater supplies are finite.' } },
              { text: { vi: 'Mở vòi nhiều làm nước biến thành muối', en: 'Running the tap turns water into salt' }, feedback: { vi: 'Nước máy không biến thành nước mặn; vấn đề là lãng phí nước sạch đã xử lí.', en: 'Tap water does not turn salty; the issue is wasting treated freshwater.' } },
              { text: { vi: 'Để giữ chiếc vòi nước không bị rỉ sét', en: 'Only to stop the faucet from rusting' }, feedback: { vi: 'Lý do chính là bảo vệ nguồn nước ngọt và tiết kiệm chi phí xử lí nước sạch.', en: 'The main reason is protecting limited freshwater and treatment energy.' } },
              { text: { vi: 'Vì nước chảy từ vòi chưa được làm sạch', en: 'Because tap water has never been cleaned' }, feedback: { vi: 'Ngược lại, nước máy đã qua nhà máy lọc xử lí nên càng quý và không nên xả phí.', en: 'Actually tap water is already treated, making it even more precious.' } }
            ],
            explain: { vi: 'Nước sạch có hạn và phải qua xử lí tốn kém nên cần dùng tiết kiệm.', en: 'Clean water is finite and costly to treat, so it must be used wisely.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đổi 1 lít = 1 000 ml, tính lượng nước cả nhà, nước sạch có hạn, khoá vòi dùng cốc.', en: 'Four-box map: 1 L = 1 000 ml, family total, limited clean water, turn off tap and use a cup.' },
          caption: { vi: 'Tóm tắt cách tính lượng nước đánh răng và tiết kiệm nước sạch.', en: 'Summary of calculating brushing water and saving clean water.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Đổi 1 lít bằng 1 000 ml.', en: 'Convert 1 litre to 1000 ml.' },
            text: { vi: 'Đổi 1 lít bằng 1 000 ml.', en: 'Convert 1 litre to 1000 ml.' } },
          { svg: kpTap, alt: { vi: 'Khoá vòi khi đang chải răng.', en: 'Turn off the tap while brushing.' },
            text: { vi: 'Khoá vòi khi đang chải răng.', en: 'Turn off the tap while brushing.' } },
          { svg: kpSave, alt: { vi: 'Nhân số người ra lượng tiết kiệm.', en: 'Multiply people to find savings.' },
            text: { vi: 'Nhân số người ra lượng tiết kiệm.', en: 'Multiply people to find savings.' } },
          { svg: kpValue, alt: { vi: 'Nước sạch có hạn, phải xử lí.', en: 'Clean water is limited and treated.' },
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
              alt: { vi: 'So sánh mở vòi 1 phút tốn 6 lít giả sử với hứng 1 cốc 250 ml.', en: 'Compare 1 min open tap (assumed 6 L) vs one 250 ml cup.' }
            },
            prompt: { vi: 'Nhìn hình nối bài Đo lường và Giữ vệ sinh (giả sử). 6 lít nước bằng bao nhiêu ml, và cách nào hợp lí hơn?', en: 'Look at the linked diagram (assumed). How many ml is 6 L, and which method is wiser?' },
            options: [
              { text: { vi: '6 000 ml và dùng cốc 250 ml', en: '6 000 ml and use a 250 ml cup' }, correct: true, feedback: { vi: 'Chuẩn! 6 lít = 6 000 ml (gấp 24 lần cốc 250 ml), nên khoá vòi dùng cốc rất tiết kiệm.', en: 'Spot on! 6 L = 6 000 ml (24 times a 250 ml cup), so using a cup saves tons of water.' } },
              { text: { vi: '600 ml và mở vòi chảy liên tục', en: '600 ml and keep the tap running' }, feedback: { vi: '6 lít = 6 000 ml (không phải 600 ml), và mở vòi gây lãng phí lớn.', en: '6 L = 6 000 ml (not 600 ml), and leaving the tap on wastes water.' } },
              { text: { vi: '60 ml và mở vòi chảy thật mạnh', en: '60 ml and open the tap wide' }, feedback: { vi: '1 lít đã là 1 000 ml nên 6 lít là 6 000 ml; cần khoá vòi lúc chải răng.', en: '1 L is 1 000 ml so 6 L is 6 000 ml; turn off the tap while brushing.' } },
              { text: { vi: '6 000 ml và mở vòi cho răng sạch', en: '6 000 ml and keep tap running' }, feedback: { vi: 'Đổi 6 000 ml đúng rồi, nhưng mở vòi chảy thẳng xuống cống không làm răng sạch hơn.', en: '6 000 ml is right, but water running down the drain does not clean teeth better.' } }
            ],
            explain: { vi: '6 lít = 6 000 ml; dùng cốc 250 ml vừa sạch răng vừa tiết kiệm nước.', en: '6 L = 6 000 ml; a 250 ml cup cleans teeth while saving water.' } },

          { id: 's3tw-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Nhà có 5 người, mỗi người đánh răng 2 lần một ngày bằng cốc 250 ml (giả sử). Một ngày cả nhà dùng hết bao nhiêu mi-li-lít (ml) nước?', en: 'A family of 5 brushes twice a day using a 250 ml cup (assumed). How many millilitres (ml) do they use in 1 day?' },
            answer: 2500, tolerance: 0, unit: { vi: 'ml', en: 'ml' },
            commonErrors: [
              { value: 1250, feedback: { vi: '1 250 ml mới là 1 lần/ngày (5 × 250); mỗi người đánh răng 2 lần/ngày nhé.', en: '1 250 ml is once a day (5 × 250); remember twice a day.' } },
              { value: 500, feedback: { vi: '500 ml là lượng nước của 1 người; nhớ nhân cho 5 người.', en: '500 ml is for 1 person; multiply by 5 people.' } }
            ],
            wrongFeedback: { vi: 'Tính 5 × 2 = 10 cốc, rồi lấy 10 × 250 ml.', en: 'Compute 5 × 2 = 10 cups, then 10 × 250 ml.' },
            explain: { vi: '5 × 2 × 250 = 2 500 (ml).', en: '5 × 2 × 250 = 2 500 ml.' } },

          { id: 's3tw-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam thấy số 250 lớn hơn số 1 nên nói: "1 cốc 250 ml chứa nhiều nước hơn 1 lít." Nam sai ở đâu?', en: 'Nam sees 250 > 1 and says: "A 250 ml cup holds more water than 1 litre." What is Nam’s mistake?' },
            options: [
              { text: { vi: 'Quên đổi 1 lít = 1 000 ml trước khi so', en: 'Forgot to convert 1 L = 1 000 ml first' }, correct: true, feedback: { vi: 'Đúng! Khi đổi cùng đơn vị ml thì 250 ml nhỏ hơn 1 000 ml rất nhiều.', en: 'Right! In matching ml units, 250 ml is much less than 1 000 ml.' } },
              { text: { vi: 'Vì 1 lít chỉ bằng 100 ml nên 250 lớn hơn', en: 'Because 1 litre only equals 100 ml' }, feedback: { vi: '1 lít bằng 1 000 ml (không phải 100 ml), lớn hơn hẳn 250 ml.', en: '1 L equals 1 000 ml (not 100 ml), far larger than 250 ml.' } },
              { text: { vi: 'Nam đúng vì số 250 luôn lớn hơn số 1', en: 'Nam is right because 250 beats 1' }, feedback: { vi: 'Chỉ so hai số trực tiếp khi chúng có cùng đơn vị đo.', en: 'You can only compare numbers directly when they share the same unit.' } },
              { text: { vi: 'Vì cốc nước không thể đo bằng mi-li-lít', en: 'Because cups cannot be measured in ml' }, feedback: { vi: 'Cốc nhỏ đo bằng ml rất chuẩn; lỗi của Nam là chưa đổi lít sang ml.', en: 'Cups are measured in ml; Nam simply forgot to convert L to ml.' } }
            ],
            explain: { vi: 'Phải đổi cùng đơn vị: 1 lít = 1 000 ml > 250 ml.', en: 'Convert to the same unit first: 1 L = 1 000 ml > 250 ml.' } },

          { id: 's3tw-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Vẫn với vòi chảy 6 lít/phút (giả sử), rửa rau dưới vòi mở suốt 3 phút tốn 18 lít, còn rửa bằng chậu chỉ hết 5 lít. Rửa bằng chậu tiết kiệm được bao nhiêu lít?', en: 'With the same 6 L/min tap (assumed), washing greens for 3 min under an open tap uses 18 L, while a basin uses 5 L. How many litres does the basin save?' },
            answer: 13, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 23, feedback: { vi: 'Tìm lượng tiết kiệm thì lấy 18 − 5 = 13 lít, không cộng.', en: 'Subtract 18 − 5 = 13 L to find savings, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy lượng nước mở vòi (18 lít) trừ lượng nước dùng chậu (5 lít).', en: 'Subtract basin water (5 L) from open-tap water (18 L).' },
            explain: { vi: '18 − 5 = 13 (lít).', en: '18 − 5 = 13 L.' } },

          { id: 's3tw-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu bạn nhỏ để vòi chảy suốt 2 phút trong khi tay đang bận chải răng, phần nước chảy lúc đó đi đâu?', en: 'If a child leaves the tap running for 2 minutes while brushing, where does that water go?' },
            options: [
              { text: { vi: 'Chảy thẳng xuống cống, không giúp sạch răng', en: 'Flows down the drain without cleaning' }, correct: true, feedback: { vi: 'Đúng! Lúc chải răng ta chưa dùng nước, nên nước chảy xuống cống rất phí.', en: 'Right! Water is unused while brushing, so it goes straight down the drain.' } },
              { text: { vi: 'Tự chảy quay ngược trở lại vào bể nước sạch', en: 'Flows right back into the clean water tank' }, feedback: { vi: 'Nước xuống cống đã lẫn nước thải, không tự quay lại thành nước sạch ngay được.', en: 'Drain water becomes wastewater and cannot flow straight back as clean water.' } },
              { text: { vi: 'Giúp bàn chải tạo nhiều bọt và sạch răng hơn', en: 'Helps the toothbrush make more foam' }, feedback: { vi: 'Chỉ cần nhúng ướt bàn chải trước rồi khoá vòi là đủ tạo bọt sạch răng.', en: 'Wetting the brush once and turning off the tap is plenty for foam.' } },
              { text: { vi: 'Đọng lại trong đường ống để dùng vào ngày mai', en: 'Stays stored inside the pipe for tomorrow' }, feedback: { vi: 'Nước đã chảy ra khỏi vòi sẽ trôi đi hết xuống ống thoát nước.', en: 'Water leaving the faucet drains completely away.' } }
            ],
            explain: { vi: 'Nước chảy khi đang chải răng trôi thẳng xuống cống, gây lãng phí nước sạch.', en: 'Water running during brushing goes straight down the drain wasted.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng lượng nước đánh răng buổi sáng giả sử của nhà Hoa (4 người, vòi 6 lít/phút) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read Hoa’s assumed morning brushing water table (4 people, 6 L/min tap) above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Nhà Hoa 4 người trong 1 buổi sáng (giả sử): mở vòi hết 48 lít, hứng cốc 250 ml hết 1 lít.', en: 'Hoa family of 4 in 1 morning (assumed): open tap 48 L, 250 ml cup 1 L.' }
        },
        questions: [
          { id: 's3tw-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng buổi sáng của nhà Hoa trên, mỗi buổi sáng cả nhà tiết kiệm được bao nhiêu lít nước khi chuyển sang dùng cốc?', en: 'From Hoa’s morning table above, how many litres does the family save each morning by using cups?' },
            answer: 47, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 49, feedback: { vi: 'Tìm lượng tiết kiệm phải trừ 48 − 1 = 47 lít, không cộng.', en: 'Subtract 48 − 1 = 47 L, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 48 trừ 1.', en: 'Subtract 1 from 48.' },
            explain: { vi: '48 − 1 = 47 (lít).', en: '48 − 1 = 47 L.' } },

          { id: 's3tw-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Với mức tiết kiệm mỗi sáng ở bảng nhà Hoa (48 lít giảm còn 1 lít), trong 5 sáng đi học cả nhà tiết kiệm được bao nhiêu lít nước?', en: 'At Hoa’s morning savings rate (dropping from 48 L to 1 L), how many litres does the family save over 5 school mornings?' },
            answer: 235, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 240, feedback: { vi: '240 lít là 48 × 5 (chưa trừ 1 lít/sáng dùng cốc).', en: '240 L is 48 × 5 (forgetting the 1 L/morning used by cups).' } }
            ],
            wrongFeedback: { vi: 'Tính lượng tiết kiệm 1 sáng (48 − 1) rồi nhân với 5 sáng.', en: 'Find morning savings (48 − 1) then multiply by 5 mornings.' },
            explain: { vi: '(48 − 1) × 5 = 47 × 5 = 235 (lít).', en: '(48 − 1) × 5 = 47 × 5 = 235 L.' } },

          { id: 's3tw-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi phụ bố mẹ rửa bát đĩa ở nhà, cách làm nào vừa sạch vừa tiết kiệm nước hợp lí nhất?', en: 'When helping parents wash dishes at home, which habit cleans well and saves the most water?' },
            options: [
              { text: { vi: 'Rửa trong chậu rồi tráng nước sạch', en: 'Wash in a basin then rinse clean' }, correct: true, feedback: { vi: 'Chính xác! Rửa trong chậu và khoá vòi lúc xoa xà phòng giảm lượng nước xả đi rất nhiều.', en: 'Exact! Washing in a basin and shutting the tap while scrubbing saves lots of water.' } },
              { text: { vi: 'Mở vòi xả mạnh liên tục suốt buổi rửa', en: 'Keep the tap blasting the whole time' }, feedback: { vi: 'Mở vòi liên tục làm hàng chục lít nước sạch trôi thẳng xuống cống.', en: 'Running the tap continuously sends dozens of clean litres down the drain.' } },
              { text: { vi: 'Không dùng nước rửa mà chỉ lau khăn khô', en: 'Skip water and only wipe with dry cloth' }, feedback: { vi: 'Không rửa bằng nước sẽ không sạch dầu mỡ và mất vệ sinh an toàn thực phẩm.', en: 'Dry wiping leaves grease and germs; dishes still need proper washing.' } },
              { text: { vi: 'Tráng mỗi chiếc bát bằng một xô nước đầy', en: 'Rinse every single bowl with a full bucket' }, feedback: { vi: 'Mỗi bát một xô nước gây lãng phí còn nhiều hơn cả mở vòi.', en: 'A full bucket per bowl wastes huge amounts of water.' } }
            ],
            explain: { vi: 'Rửa trong chậu và tráng hợp lí giúp bát đĩa sạch mà vẫn tiết kiệm tối đa nước sạch.', en: 'Using a basin and rinsing carefully keeps dishes clean while saving water.' } }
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

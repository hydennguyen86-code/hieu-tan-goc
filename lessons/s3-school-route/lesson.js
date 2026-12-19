/* s3-school-route - Đường đến trường: đi hướng nào, bao nhiêu mét? (Liên môn TNXH 3 Phương hướng x Toán 3 Mét, ki-lô-mét).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All neighbourhood street distances (m, km) are assumed illustrative data (số liệu giả sử).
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

  /* Hook figure: Route A (250 + 350 m, no sidewalk) vs Route B (300 + 400 m, sidewalk & lights) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="226" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(102, 42, 'Đường A (ngõ)', 'Route A (alley)', 18, RED) +
    F(102, 122, '250 + 350 m', RED, 20) +
    B(102, 166, 'Không có vỉa hè', 'No sidewalk', 18, INK) +
    '<rect x="208" y="12" width="180" height="226" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 42, 'Đường B (phố)', 'Route B (main)', 18, GREEN) +
    F(298, 122, '300 + 400 m', GREEN, 20) +
    B(298, 166, 'Có vỉa hè, đèn', 'Sidewalk & lights', 18, INK), 252);

  /* Why figure 1 (S1): Add every route leg & compare two routes by subtracting */
  var picCompass = card(
    '<rect x="12" y="12" width="376" height="114" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Cộng từng chặng ra độ dài tuyến:', 'Add each leg for route length:', 18, BLUE) +
    F(200, 102, '240 m + 350 m = 590 m', INK, 20) +
    '<rect x="12" y="138" width="376" height="114" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 166, 'So hai tuyến: lấy dài trừ ngắn:', 'Compare routes: long minus short:', 18, ORANGE) +
    F(200, 228, '860 m − 590 m = 270 m', INK, 20), 266);

  /* Why figure 2: Add legs and match metres to compare two routes */
  var picRoute = card(
    '<rect x="12" y="12" width="376" height="106" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Đổi cùng đơn vị mét để so', 'Match metres before comparing', 18, GREEN) +
    F(200, 98, '1 km 200 m = 1 200 m', INK, 20) +
    '<rect x="12" y="130" width="376" height="114" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 158, 'Cộng từng đoạn ra tổng đường', 'Add each leg for total length', 18, BLUE) +
    B(200, 208, 'Ưu tiên vỉa hè & đèn tín hiệu', 'Prefer sidewalks & crossings', 18, GREEN), 258);

  /* Connect figure: Home -> West 260 m (78 px) -> North 380 m (114 px) -> School (exact 0.3 px/m scale).
   * The map sits 34 px below the title so the "Trường/School" label clears the English title line. */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="248" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Sơ đồ (↑ Bắc · giả sử)', 'Map (↑ North · assumed)', 18, BLUE) +
    seg(244, 220, 166, 220, BLUE, 4) + seg(166, 220, 166, 106, GREEN, 4) +
    '<circle cx="244" cy="220" r="7" fill="' + BLUE + '"/><circle cx="166" cy="106" r="7" fill="' + GREEN + '"/>' +
    B(296, 212, 'Nhà', 'Home', 18, BLUE) + B(234, 104, 'Trường', 'School', 18, GREEN) +
    F(205, 244, '260 m', BLUE, 19) + F(116, 168, '380 m', GREEN, 19), 272);

  /* Apply figure: Lan's 2 routes (assumed): Route 1 Bus station 480 + 460 m vs Route 2 Library 620 + 500 m */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="226" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, '2 tuyến đường của Lan (giả sử)', 'Lan two routes (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 154, 388, 154, '#cbd5e1', 1.5) +
    B(200, 96, 'Tuyến 1 (Bến xe): 480 m + 460 m', 'Route 1 (Bus): 480 m + 460 m', 18, RED) +
    B(200, 180, 'Tuyến 2 (Thư viện): 620 m + 500 m', 'Route 2 (Lib): 620 m + 500 m', 18, BLUE), 252);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐƯỜNG ĐẾN TRƯỜNG & QUÃNG ĐƯỜNG', 'SCHOOL ROUTE & DISTANCE', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Cộng từng chặng', 'Add each leg', 18, BLUE) +
      B(122, 196, 'Cộng đủ mọi đoạn m', 'Sum every segment', 18, INK) +
      B(122, 252, 'Không bỏ sót chặng', 'Count all legs', 18, BLUE);
    s += cell(245, 100, ORANGE) + B(357, 140, 'So hai tuyến đường', 'Compare two routes', 18, ORANGE) +
      B(357, 196, 'Tìm tuyến ngắn hơn', 'Find shorter route', 18, INK) +
      B(357, 252, 'Trừ tìm độ chênh m', 'Subtract for gap', 18, ORANGE);
    s += cell(10, 322, GREEN) + B(122, 362, 'Đổi cùng đơn vị', 'Match units', 18, GREEN) +
      B(122, 418, '1 km = 1 000 m', '1 km = 1 000 m', 18, INK) +
      B(122, 474, 'Đổi m trước khi so', 'Convert to m first', 18, GREEN);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Chọn đường an toàn', 'Safe walking', 18, PURPLE) +
      B(357, 418, 'Có vỉa hè rõ ràng', 'Use sidewalks', 18, GREEN) +
      B(357, 474, 'Có đèn, vạch kẻ', 'Use crosswalks', 18, INK);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Đường ngắn nhất CHƯA chắc an toàn!', 'Shortest is NOT always safest!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: <= 8 words) */
  var kpDir = card(B(200, 64, 'So hai tuyến: lấy dài trừ ngắn', 'Compare routes: longer minus shorter', 18, BLUE) +
    B(200, 134, 'Biết rõ ngắn hơn bao nhiêu mét', 'See how many metres shorter', 18, INK), 210);
  var kpKm = card(B(200, 64, 'Đổi cùng đơn vị mét rồi so', 'Match metres before comparing routes', 18, GREEN) +
    B(200, 134, 'Lấy tuyến dài trừ tuyến ngắn', 'Subtract shorter from longer route', 18, INK), 210);
  var kpSum = card(B(200, 64, 'Cộng các đoạn ra cả tuyến', 'Add each leg for total route', 18, ORANGE) +
    B(200, 134, 'Cộng từng chặng rồi mới so', 'Add every leg, then compare', 18, INK), 210);
  var kpSafe = card(B(200, 64, 'Ưu tiên đường có vỉa hè rộng', 'Prefer routes with wide sidewalks', 18, PURPLE) +
    B(200, 134, 'Đường ngắn chưa chắc an toàn', 'Shorter is not always safer', 18, INK), 210);

  KL.registerLesson({
    id: 's3-school-route',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Nhìn sơ đồ khu phố, làm sao cộng từng chặng, so hai tuyến đường và chọn lối đến trường an toàn nhất?',
      en: 'Using a street map, how do you add route legs, compare two paths, and pick the safest walk to school?'
    },

    terms: [
      { vi: 'tuyến đường', en: 'route', note: { vi: 'đường đi nối liền nhiều đoạn đường từ điểm xuất phát tới đích', en: 'a path joining street segments from start to destination' } },
      { vi: 'chặng đường', en: 'route leg', note: { vi: 'một đoạn thẳng giữa hai ngã rẽ trong cả tuyến đường đi bộ', en: 'one straight segment between turns along a walking route' } },
      { vi: 'vỉa hè', en: 'sidewalk', note: { vi: 'phần đường dành riêng cho người đi bộ giúp tránh xe cộ an toàn', en: 'paved walkway reserved for pedestrians away from traffic' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'VTV7: Phương hướng và cách đọc bản đồ', en: 'VTV7: Cardinal directions and reading maps' },
        url: 'https://www.youtube.com/watch?v=A3mMA6Z6KLA' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Bài giảng TNXH 3: Xác định 4 phương chính', en: 'Grade 3 lesson: Finding the 4 main directions' },
        url: 'https://www.youtube.com/watch?v=ATaLaEQjs6U' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Xác định phương hướng dựa vào Mặt Trời mọc', en: 'Finding directions using sunrise and sunset' },
        url: 'https://www.youtube.com/watch?v=tXUUH4E7cwc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc phương hướng trên bản đồ cho thiếu nhi (tiếng Anh)', en: 'Cardinal directions map skills for kids grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('cardinal directions map skills for kids grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cộng trừ mét và ki-lô-mét lớp 3 (tiếng Anh)', en: 'Metres and kilometres word problems grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('metres and kilometres word problems grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Từ nhà đến trường có hai tuyến đường (giả sử): Đường A đi ngõ nhỏ không có vỉa hè (250 m rồi 350 m); Đường B đi phố lớn có vỉa hè và đèn tín hiệu (300 m rồi 400 m). Minh nói: "Đường A ngắn hơn nên lúc nào cũng chọn Đường A!"',
          en: 'Two assumed routes go to school: Route A uses a narrow alley with no sidewalk (250 m + 350 m); Route B uses a main street with sidewalks and traffic lights (300 m + 400 m). Minh says: "Route A is shorter, so always take Route A!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Đường A: 250 + 350 m không vỉa hè; Đường B: 300 + 400 m có vỉa hè và đèn tín hiệu.', en: 'Route A: 250 + 350 m no sidewalk; Route B: 300 + 400 m with sidewalk and lights.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Minh đúng hay chưa hợp lí?', en: 'Is Minh’s advice right or unsafe?' },
        options: [
          { text: { vi: 'Đúng, đường ngắn hơn bao giờ cũng là lựa chọn tốt nhất', en: 'Right, the shortest route is always the best choice' } },
          { text: { vi: 'Chưa hợp lí, Đường B chỉ dài hơn 100 m nhưng an toàn hơn', en: 'Unsafe, Route B is just 100 m longer yet much safer' } },
          { text: { vi: 'Chưa hợp lí vì Đường B thật ra ngắn hơn Đường A', en: 'Wrong because Route B is actually shorter than Route A' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Chưa hợp lí!** Đường A dài 600 m, Đường B dài 700 m (chỉ hơn **100 m**, đi bộ thêm khoảng 1–2 phút) nhưng có vỉa hè và đèn tín hiệu an toàn hơn nhiều.',
          en: '**Unsafe!** Route A is 600 m and Route B is 700 m (only **100 m** longer), yet sidewalks and traffic lights make Route B much safer.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn từng tuyến đường (hoặc bấm trực tiếp các đoạn đường) trên sơ đồ khu phố (giả sử) rồi hoàn thành hai nhiệm vụ.',
          en: 'Select each route (or tap road segments directly) on the assumed street map, then complete both tasks.'
        },
        widget: 's3-school-route/street-map',
        tasks: [
          { id: 'try-route1', auto: true, text: { vi: 'Xem đường qua Chợ (Bắc → Đông).', en: 'Inspect the route via Market (N → E).' } },
          { id: 'try-route2', auto: true, text: { vi: 'Xem đường qua Công viên (Đông → Bắc → Tây).', en: 'Inspect the route via Park (E → N → W).' } },
          { id: 'check-len', auto: true, text: { vi: 'Tính tổng quãng đường từ Nhà qua Công viên tới Trường.', en: 'Find the total distance from Home via Park to School.' } },
          { id: 'check-safe', auto: true, text: { vi: 'Chọn tuyến đường đi bộ đến trường an toàn hơn.', en: 'Choose the safer walking route to school.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Chọn tuyến đến trường cần cộng đủ từng chặng, so khoảng cách và ưu tiên đường an toàn.',
            en: 'Choosing a school route means adding every leg, comparing lengths, and putting safety first.'
          } },
          { type: 'chain', title: { vi: 'Cộng từng chặng, so hai tuyến và chọn đường an toàn', en: 'Adding legs, comparing routes, and picking a safe path' }, items: [
            { svg: picCompass, alt: { vi: 'Cộng từng chặng ra độ dài tuyến (240 + 350 = 590 m) và lấy tuyến dài trừ tuyến ngắn (860 − 590 = 270 m).', en: 'Add legs for total route length (240 + 350 = 590 m) and subtract to compare two routes (860 − 590 = 270 m).' },
              text: { vi: 'Cộng đủ **từng chặng** rồi lấy tuyến dài trừ tuyến ngắn để so.', en: 'Add **every leg**, then subtract shorter from longer to compare.' } },
            { svg: picRoute, alt: { vi: 'Đổi cùng đơn vị mét trước khi so hai tuyến; ưu tiên đường có vỉa hè và đèn tín hiệu.', en: 'Match metres before comparing two routes; prefer sidewalks and crossings.' },
              text: { vi: 'Đổi **cùng đơn vị mét** để so và chọn lối **an toàn**.', en: 'Match **metres** to compare and pick a **safe** path.' } }
          ] },
          { type: 'check', question: { id: 's3sr-c1', type: 'mcq',
            prompt: { vi: 'Đường A dài 850 m, đường B dài 680 m (giả sử). Đường nào ngắn hơn và ngắn hơn mấy mét?', en: 'Route A is 850 m and Route B is 680 m (assumed). Which route is shorter and by how many metres?' },
            options: [
              { text: { vi: 'Đường B, ngắn hơn 170 m', en: 'Route B, 170 m shorter' }, correct: true, feedback: { vi: 'Đúng! 850 − 680 = 170 m nên Đường B ngắn hơn 170 m.', en: 'Right! 850 − 680 = 170 m, so Route B is 170 m shorter.' } },
              { text: { vi: 'Đường B, ngắn hơn 270 m', en: 'Route B, 270 m shorter' }, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 850 − 680 = 170 m, không phải 270 m.', en: 'Check the borrow: 850 − 680 = 170 m, not 270 m.' } },
              { text: { vi: 'Đường A, ngắn hơn 170 m', en: 'Route A, 170 m shorter' }, feedback: { vi: '680 m nhỏ hơn 850 m nên Đường B mới là đường ngắn hơn.', en: '680 m is less than 850 m, so Route B is shorter.' } },
              { text: { vi: 'Hai đường dài bằng nhau', en: 'Both routes are the same length' }, feedback: { vi: 'Hai đường chênh nhau 850 − 680 = 170 m.', en: 'The two routes differ by 850 − 680 = 170 m.' } }
            ],
            explain: { vi: '680 m < 850 m và 850 − 680 = 170 m nên Đường B ngắn hơn 170 m.', en: '680 m < 850 m and 850 − 680 = 170 m, so Route B is 170 m shorter.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo chọn đường đi bộ:** Cộng đủ từng chặng theo đơn vị **mét** để so khoảng cách, rồi luôn kiểm tra **vỉa hè** và **đèn tín hiệu**.',
            en: '**Walking route tip:** Add every leg in **metres** to compare distances, then check for **sidewalks** and **traffic lights**.'
          } },
          { type: 'check', question: { id: 's3sr-c2', type: 'mcq',
            prompt: { vi: 'Đoạn một dài 420 m, đoạn hai dài 380 m (giả sử). Tổng cả hai đoạn dài mấy mét?', en: 'Leg one is 420 m and leg two is 380 m (assumed). What is the total length?' },
            options: [
              { text: { vi: '800 m', en: '800 m' }, correct: true, feedback: { vi: 'Chuẩn! 420 + 380 = 800 m.', en: 'Spot on! 420 + 380 = 800 m.' } },
              { text: { vi: '700 m', en: '700 m' }, feedback: { vi: 'Con quên nhớ 1 ở hàng trăm: 20 + 80 = 100, nên 400 + 300 + 100 = 800 m.', en: 'Remember to carry 100: 20 + 80 = 100, so 400 + 300 + 100 = 800 m.' } },
              { text: { vi: '40 m', en: '40 m' }, feedback: { vi: '420 − 380 = 40 là hiệu hai đoạn; tìm tổng phải cộng.', en: '420 − 380 = 40 is the difference; add for the total.' } },
              { text: { vi: '900 m', en: '900 m' }, feedback: { vi: 'Kiểm lại: 420 + 380 = 800 m, chưa tới 900 m.', en: 'Check again: 420 + 380 = 800 m, less than 900 m.' } }
            ],
            explain: { vi: '420 m + 380 m = 800 m.', en: '420 m + 380 m = 800 m.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: cộng từng chặng, so hai tuyến đường, đổi cùng đơn vị mét, ưu tiên đường có vỉa hè và đèn tín hiệu.', en: 'Four-box map: add each leg, compare two routes, match metres, prefer sidewalks and traffic lights.' },
          caption: { vi: 'Tóm tắt cách cộng chặng, so hai tuyến đường và chọn lối đến trường an toàn.', en: 'Summary of adding legs, comparing routes, and picking a safe walk.' }
        },
        keyPoints: [
          { svg: kpDir, alt: { vi: 'So hai tuyến: lấy dài trừ ngắn.', en: 'Compare routes: longer minus shorter.' },
            text: { vi: 'So hai tuyến: lấy dài trừ ngắn.', en: 'Compare routes: longer minus shorter.' } },
          { svg: kpKm, alt: { vi: 'Đổi cùng đơn vị mét rồi so.', en: 'Match metres before comparing routes.' },
            text: { vi: 'Đổi cùng đơn vị mét rồi so.', en: 'Match metres before comparing routes.' } },
          { svg: kpSum, alt: { vi: 'Cộng các đoạn ra cả tuyến.', en: 'Add each leg for total route.' },
            text: { vi: 'Cộng các đoạn ra cả tuyến.', en: 'Add each leg for total route.' } },
          { svg: kpSafe, alt: { vi: 'Ưu tiên đường có vỉa hè rộng.', en: 'Prefer routes with wide sidewalks.' },
            text: { vi: 'Ưu tiên đường có vỉa hè rộng.', en: 'Prefer routes with wide sidewalks.' } }
        ],
        links: [
          { lesson: 's3-directions', note: { vi: 'Bài Phương hướng ôn lại bốn phương chính, Mặt Trời mọc – lặn và cách dùng la bàn.', en: 'Directions reviews the four cardinal points, sunrise/sunset, and compasses.' } },
          { lesson: 'm3-km', note: { vi: 'Bài Ki-lô-mét luyện thêm cách đổi km sang m và ước lượng quãng đường.', en: 'Kilometre practises converting km to m and estimating distances.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3sr-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Sơ đồ giả sử (↑ Bắc): từ Nhà đi sang trái 260 m rồi đi lên 380 m tới Trường.', en: 'Assumed map (↑ North): Home goes left 260 m then up 380 m to School.' }
            },
            prompt: { vi: 'Nhìn sơ đồ nối bài Phương hướng và Ki-lô-mét (giả sử). Đoạn 380 m đi theo hướng nào và tổng quãng đường dài mấy mét?', en: 'Look at the linked map (assumed). Which direction is the 380 m leg, and what is the total distance?' },
            options: [
              { text: { vi: 'Hướng Bắc và tổng là 640 m', en: 'North and total is 640 m' }, correct: true, feedback: { vi: 'Chuẩn! Mũi tên đi lên là hướng Bắc, và 260 + 380 = 640 m.', en: 'Spot on! Going up is North, and 260 + 380 = 640 m.' } },
              { text: { vi: 'Hướng Nam và tổng là 640 m', en: 'South and total is 640 m' }, feedback: { vi: 'Tổng 640 m đúng, nhưng đi lên trên sơ đồ là hướng Bắc, không phải Nam.', en: '640 m is right, but up on the map is North, not South.' } },
              { text: { vi: 'Hướng Bắc và tổng là 540 m', en: 'North and total is 540 m' }, feedback: { vi: 'Hướng Bắc đúng, nhưng 260 + 380 = 640 m (nhớ 1 ở hàng trăm).', en: 'North is right, but 260 + 380 = 640 m (carry 100).' } },
              { text: { vi: 'Hướng Đông và tổng là 120 m', en: 'East and total is 120 m' }, feedback: { vi: '380 − 260 = 120 là hiệu; đi lên trên sơ đồ là hướng Bắc.', en: '380 − 260 = 120 is the difference; up on the map is North.' } }
            ],
            explain: { vi: 'Đi lên trên sơ đồ là hướng Bắc; tổng độ dài là 260 + 380 = 640 m.', en: 'Up on the map is North; total length is 260 + 380 = 640 m.' } },

          { id: 's3sr-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đường qua công viên dài 1 km 150 m, còn đường qua chợ dài 920 m (giả sử). Đường qua công viên dài hơn đường qua chợ bao nhiêu mét?', en: 'The park route is 1 km 150 m and the market route is 920 m (assumed). How many metres longer is the park route?' },
            answer: 230, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 770, feedback: { vi: 'Con quên đổi 1 km = 1 000 m nên lấy 920 − 150 = 770 rồi!', en: 'Convert 1 km 150 m = 1 150 m first instead of subtracting 920 − 150.' } },
              { value: 330, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 1 150 − 920 = 230 m.', en: 'Check the borrow: 1 150 − 920 = 230 m.' } }
            ],
            wrongFeedback: { vi: 'Đổi 1 km 150 m = 1 150 m rồi lấy 1 150 − 920.', en: 'Convert 1 km 150 m = 1 150 m, then compute 1 150 − 920.' },
            explain: { vi: '1 km 150 m = 1 150 m; 1 150 − 920 = 230 (m).', en: '1 km 150 m = 1 150 m; 1 150 − 920 = 230 m.' } },

          { id: 's3sr-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Một tuyến đi bộ có 3 chặng: 220 m, 310 m và 190 m (giả sử). Tuấn chỉ cộng hai chặng đầu (220 + 310 = 530 m) rồi kết luận cả tuyến dài 530 m. Tuấn sai ở đâu?', en: 'A walking route has 3 legs: 220 m, 310 m, and 190 m (assumed). Tuan only adds the first two (220 + 310 = 530 m) and calls 530 m the total. What is his mistake?' },
            options: [
              { text: { vi: 'Bỏ sót chặng thứ ba dài 190 m', en: 'Left out the third leg of 190 m' }, correct: true, feedback: { vi: 'Chính xác! Phải cộng đủ cả 3 chặng: 220 + 310 + 190 = 720 m.', en: 'Exact! You must add all 3 legs: 220 + 310 + 190 = 720 m.' } },
              { text: { vi: 'Tính nhầm 220 + 310, phải ra 630 m', en: 'Added 220 + 310 wrong; it is 630 m' }, feedback: { vi: '220 + 310 = 530 tính đúng rồi; lỗi là Tuấn chưa cộng nốt chặng 190 m.', en: '220 + 310 = 530 is right; the mistake is skipping the 190 m leg.' } },
              { text: { vi: 'Phải lấy 310 trừ 220 thay vì cộng', en: 'Should subtract 310 minus 220' }, feedback: { vi: 'Tìm tổng quãng đường cả tuyến luôn phải cộng các chặng lại.', en: 'Finding total route distance always requires adding the legs.' } },
              { text: { vi: 'Tuấn đúng vì chặng cuối 190 m rất ngắn', en: 'Tuan is right since 190 m is short' }, feedback: { vi: 'Mọi chặng đều tính vào quãng đường thực tế phải đi, không được bỏ sót.', en: 'Every leg counts toward the real walking distance and cannot be skipped.' } }
            ],
            explain: { vi: 'Cộng đủ cả 3 chặng: 220 + 310 + 190 = 720 m.', en: 'Add all 3 legs: 220 + 310 + 190 = 720 m.' } },

          { id: 's3sr-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'An đi bộ từ nhà về phía Đông 340 m đến hiệu sách, rồi đi tiếp về phía Bắc 470 m đến thư viện (giả sử). Tổng quãng đường An đi là bao nhiêu mét?', en: 'An walks East 340 m from home to a bookshop, then North 470 m to the library (assumed). How many metres did An walk in total?' },
            answer: 810, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 710, feedback: { vi: 'Nhớ cộng có nhớ: 40 + 70 = 110, nên 300 + 400 + 110 = 810 m.', en: 'Carry 100: 40 + 70 = 110, so 300 + 400 + 110 = 810 m.' } },
              { value: 130, feedback: { vi: '470 − 340 = 130 là hiệu hai đoạn; tìm tổng phải cộng lại.', en: '470 − 340 = 130 is the difference; add for the total.' } }
            ],
            wrongFeedback: { vi: 'Cộng 340 và 470.', en: 'Add 340 and 470.' },
            explain: { vi: '340 + 470 = 810 (m).', en: '340 + 470 = 810 m.' } },

          { id: 's3sr-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu đường ngắn nhất đến trường đang sửa, không có vỉa hè và nhiều xe tải, còn đường vòng xa hơn 120 m có vỉa hè rộng, con nên làm gì?', en: 'If the shortest road to school is under repair with trucks and no sidewalk, while a route 120 m longer has a wide sidewalk, what should you do?' },
            options: [
              { text: { vi: 'Đi đường vòng có vỉa hè rộng để an toàn', en: 'Take the sidewalk route for safety' }, correct: true, feedback: { vi: 'Đúng! Đi thêm 120 m chỉ mất chừng 2 phút nhưng tránh được nguy hiểm xe cộ.', en: 'Right! An extra 120 m takes about 2 minutes and keeps you safe from trucks.' } },
              { text: { vi: 'Chạy thật nhanh qua đoạn đường đang sửa', en: 'Sprint quickly through the roadworks' }, feedback: { vi: 'Chạy dưới lòng đường cạnh xe tải rất nguy hiểm, tuyệt đối không làm vậy.', en: 'Running beside trucks in roadworks is very dangerous.' } },
              { text: { vi: 'Đi đường ngắn nhất vì tiết kiệm đúng 120 m', en: 'Take the shortest road to save 120 m' }, feedback: { vi: 'An toàn luôn quan trọng hơn tiết kiệm vài phút đi bộ.', en: 'Safety always matters more than saving a couple of minutes.' } },
              { text: { vi: 'Đi giữa lòng đường cho dễ nhìn xe tải', en: 'Walk down the middle to spot trucks' }, feedback: { vi: 'Người đi bộ phải đi trên vỉa hè hoặc sát lề đường an toàn, không đi giữa đường.', en: 'Pedestrians must stay on sidewalks, never in the middle of the road.' } }
            ],
            explain: { vi: 'Luôn ưu tiên tuyến đường có vỉa hè và đèn tín hiệu thay vì chọn liều đường ngắn nhất.', en: 'Always prioritise sidewalks and safe crossings over the shortest path.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát hai tuyến đường đến trường giả sử của Lan trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read Lan’s two assumed school routes above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Tuyến 1 qua Bến xe: 480 m + 460 m; Tuyến 2 qua Thư viện: 620 m + 500 m (giả sử).', en: 'Route 1 via Bus station: 480 m + 460 m; Route 2 via Library: 620 m + 500 m (assumed).' }
        },
        questions: [
          { id: 's3sr-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng của Lan trên, Tuyến 2 (qua Thư viện, có vỉa hè rộng) dài tổng cộng bao nhiêu mét?', en: 'From Lan’s table above, how many metres in total is Route 2 (via Library, with wide sidewalks)?' },
            answer: 1120, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 1020, feedback: { vi: '600 + 500 = 1 100, thêm 20 thành 1 120 m.', en: '600 + 500 = 1 100, plus 20 makes 1 120 m.' } }
            ],
            wrongFeedback: { vi: 'Cộng 620 m và 500 m.', en: 'Add 620 m and 500 m.' },
            explain: { vi: '620 + 500 = 1 120 (m), tức 1 km 120 m.', en: '620 + 500 = 1 120 m (1 km 120 m).' } },

          { id: 's3sr-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tuyến 1 (qua Bến xe) gồm hai đoạn 480 m và 460 m. Tuyến 2 (620 m và 500 m) dài hơn Tuyến 1 bao nhiêu mét?', en: 'Route 1 (via Bus station) has segments of 480 m and 460 m. How many metres longer is Route 2 (620 m and 500 m) than Route 1?' },
            answer: 180, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 280, feedback: { vi: 'Kiểm lại tổng Tuyến 1: 480 + 460 = 940 m (không phải 840 m), nên 1 120 − 940 = 180 m.', en: 'Check Route 1: 480 + 460 = 940 m (not 840 m), so 1 120 − 940 = 180 m.' } }
            ],
            wrongFeedback: { vi: 'Tính tổng Tuyến 1 (480 + 460 = 940 m) rồi lấy tổng Tuyến 2 trừ đi 940 m.', en: 'Find Route 1 total (480 + 460 = 940 m), then subtract it from Route 2 total.' },
            explain: { vi: 'Tuyến 1 = 940 m; Tuyến 2 = 1 120 m; hiệu = 1 120 − 940 = 180 (m).', en: 'Route 1 = 940 m; Route 2 = 1 120 m; difference = 1 120 − 940 = 180 m.' } },

          { id: 's3sr-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Tuyến 1 qua Bến xe có nhiều xe khách ra vào và không có vỉa hè, còn Tuyến 2 qua Thư viện có vỉa hè rộng và đèn tín hiệu. Lan nên chọn tuyến nào?', en: 'Route 1 by the Bus station has heavy buses and no sidewalk, while Route 2 by the Library has wide sidewalks and traffic lights. Which should Lan pick?' },
            options: [
              { text: { vi: 'Tuyến 2, vì an toàn quan trọng hơn', en: 'Route 2, because safety comes first' }, correct: true, feedback: { vi: 'Chính xác! Đi thêm 180 m chỉ mất thêm chừng 2–3 phút nhưng tránh hẳn khu bến xe đông đúc.', en: 'Exact! Walking 180 m extra takes 2–3 minutes and avoids busy buses.' } },
              { text: { vi: 'Tuyến 1, vì ngắn hơn đúng 180 m', en: 'Route 1, because it is 180 m shorter' }, feedback: { vi: 'Bến xe nhiều xe lớn và thiếu vỉa hè rất nguy hiểm cho học sinh đi bộ.', en: 'Heavy buses without sidewalks are unsafe for walking.' } },
              { text: { vi: 'Tuyến 1, rồi chạy thật nhanh qua cổng bến xe', en: 'Route 1, and run fast past the bus gate' }, feedback: { vi: 'Chạy qua cổng bến xe càng dễ bị khuất tầm nhìn xe khách, rất nguy hiểm.', en: 'Running past bus gates increases blind-spot danger.' } },
              { text: { vi: 'Đi luân phiên mỗi ngày một tuyến cho vui', en: 'Alternate both routes every other day' }, feedback: { vi: 'Luôn giữ thói quen đi tuyến có vỉa hè và đèn tín hiệu để bảo đảm an toàn mỗi ngày.', en: 'Stick consistently to the sidewalk route every day for safety.' } }
            ],
            explain: { vi: 'Tuyến 2 dài hơn 180 m nhưng có vỉa hè rộng và đèn tín hiệu, an toàn hơn hẳn khu bến xe.', en: 'Route 2 is 180 m longer but has wide sidewalks and traffic lights, making it far safer.' } }
        ],
        mission: {
          vi: 'Cùng bố mẹ vẽ nhanh sơ đồ đường từ nhà con đến trường (hoặc công viên gần nhà), ước lượng độ dài từng chặng và đánh dấu chỗ có vạch kẻ qua đường an toàn nhé.',
          en: 'With a parent, sketch your route from home to school (or a nearby park), estimate each leg, and mark safe crosswalks.'
        }
      },

      review: {
        cards: [
          { id: 's3sr-r1', front: { vi: 'Vì sao khi đi bộ đến trường nên ưu tiên tuyến có vỉa hè và đèn tín hiệu dù dài hơn 100–200 m?', en: 'Why prefer a school route with sidewalks and traffic lights even if it is 100–200 m longer?' },
            back: { vi: 'Vì an toàn giao thông quan trọng hơn tiết kiệm 1–2 phút đi bộ.', en: 'Because traffic safety matters more than saving 1–2 minutes of walking.' } },
          { id: 's3sr-r2', front: { vi: 'Muốn so độ dài hai tuyến 1 km 50 m và 980 m, việc đầu tiên cần làm là gì?', en: 'To compare 1 km 50 m and 980 m, what must you do first?' },
            back: { vi: 'Đổi 1 km 50 m = 1 050 m để cùng đơn vị mét rồi mới so sánh hoặc trừ.', en: 'Convert 1 km 50 m = 1 050 m to match units before comparing or subtracting.' } },
          { id: 's3sr-r3', front: { vi: 'Một tuyến đường gồm hai đoạn 410 m và 320 m (giả sử). Tổng độ dài là mấy mét?', en: 'A route has two segments of 410 m and 320 m (assumed). What is the total length?' },
            back: { vi: '410 + 320 = 730 m.', en: '410 + 320 = 730 m.' } },
          { id: 's3sr-r4', front: { vi: 'Đi từ nhà tới trường rồi về nhà theo đúng đường cũ: quãng đường cả đi lẫn về tính thế nào?', en: 'Home to school and back the same way: how do you find the whole round trip?' },
            back: { vi: 'Lấy quãng đường một lượt nhân 2 (hoặc cộng hai lần).', en: 'Take the one-way distance times 2 (or add it twice).' } },
          { id: 's3sr-r5', front: { vi: 'Tuyến đường đi bộ gồm ba chặng 200 m, 350 m và 150 m (giả sử) dài tổng cộng mấy mét?', en: 'A walking route with three legs of 200 m, 350 m, and 150 m (assumed) is how long in total?' },
            back: { vi: '200 + 350 + 150 = 700 m.', en: '200 + 350 + 150 = 700 m.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

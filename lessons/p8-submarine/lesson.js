/* Lesson: p8-submarine — Tàu ngầm: sao nặng nghìn tấn mà lơ lửng được giữa biển?
 * ("Submarines: how can thousands of tonnes hover in mid-sea?"):
 * khoang người kín, khoang dằn có lỗ đáy và van nóc, chỉnh trọng lượng để lặn, lơ lửng hay nổi lên,
 * ảnh hưởng của nước mặn nhạt ở vùng cửa sông, so sánh với áo phao thợ lặn và an toàn gần nước
 * (bài mở rộng của phần lực đẩy Archimedes, KHTN 8).
 *
 * Nguồn (đã đọc ngày 2026-12-27):
 * - Học viện Hải quân Mĩ, chương 10, https://www.usna.edu/NAOE/_files/documents/Courses/EN400/02.10_Chapter_10_July_20_.pdf [trích]:
 *   khoang dằn chính; lơ lửng khi lực đẩy bằng trọng lượng; nước nhạt hơn thì phải bơm bớt nước ra;
 *   dồn người làm tàu chúi; vỏ bị ép nhỏ đi khi xuống sâu (bài coi như không).
 * - Bảo tàng tàu ngầm Hải quân Mĩ, https://www.history.navy.mil/content/dam/museums/undersea/education/Submarines%20and%20Buoyancy.pdf [trích]:
 *   đổi lượng khí trong khoang để chìm hay nổi.
 * - Hiệp hội Hàng hải San Francisco, https://legacy.maritime.org/doc/oberon/tanks/index.php [trích]:
 *   lỗ ở đáy khoang, van trên nóc; khí nén đẩy nước ra; lên mặt nước rồi dùng quạt áp suất thấp.
 * - VnExpress (14/06/2016), https://vnexpress.net/tau-ngam-lan-va-noi-len-mat-nuoc-nhu-the-nao-3419850.html [trích]:
 *   két dằn chứa khí hoặc nước.
 * - Dân trí (08/11/2013), https://dantri.com.vn/the-gioi/tau-ngam-kilo-viet-nam-la-chan-phong-thu-bien-1384391801.htm [trích]:
 *   tàu Kilo chiếm chỗ khoảng 2 300 tấn nước khi nổi, 3 100 tấn khi lặn. Kiến Thức (29/12/2013) ghi khi lặn 3 950 tấn.
 *
 * Quy ước tính toán: trong bài coi như vỏ tàu không bị bóp nhỏ khi xuống sâu.
 * Mọi kích thước, khối lượng, bảng tàu mô hình và tên người trong các bài tập là giả sử (ghi rõ trên màn hình),
 * dùng khối lượng riêng nước biển giả sử 1 030 kg/m³. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-submarine/lab'].model.draw;
  var path = D.path, rect = D.rect, sea = D.sea, bubbles = D.bubbles, sub = D.sub;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', SALT = '#7dd3fc', FRESH = '#e0f2fe',
    ORANGE = '#f97316', SAND = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg\/m³|N\/m³|N\/kg|m³|m²|cm³|cm|m|kg|N|L|tấn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg\/m³|N\/m³|N\/kg|m³|m²|cm³|cm|m|kg|N|L|tonnes)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }

  /* ---------- hook figure: hovering submarine in mid-sea, F_A ? P (before result) ---------- */
  var figHook = card(
    sea(12, 46, 376, 152) +
    sub(156, 126, { w: 156, h: 52, fill: 0.5 }) +
    same(310, 96, 'F_A', BLUE) +
    same(310, 134, '?', RED, 28) +
    same(310, 174, 'P', RED) +
    lab(200, 220, 'lơ lửng giữa biển', 'hovering in mid-sea', BLUE),
    252
  );

  /* ---------- learning part 1: cabin + ballast tanks, vents & holes, fixed hull, hovering ---------- */
  var figParts = card(
    lab(200, 24, 'khoang người kín', 'sealed cabin') +
    sea(12, 60, 376, 132) +
    sub(200, 134, { w: 170, h: 56, fill: 0.35 }) +
    lab(200, 218, 'khoang dằn hai bên', 'side ballast tanks', BLUE),
    252
  );

  var figVents = card(
    lab(200, 24, 'van nóc đóng mở', 'top air vent', RED) +
    sea(12, 116, 376, 76) +
    sub(200, 114, { w: 170, h: 56, fill: 0, vent: 'closed' }) +
    go(151, 62, 151, 82, RED, 4) + go(249, 62, 249, 82, RED, 4) +
    go(151, 178, 151, 150, BLUE, 4) + go(249, 178, 249, 150, BLUE, 4) +
    lab(200, 218, 'lỗ đáy thông biển', 'bottom sea holes', BLUE),
    252
  );

  var figFixedHull = card(
    sea(12, 28, 376, 164) +
    sub(160, 116, { w: 156, h: 52, fill: 0.5 }) +
    go(286, 166, 286, 86, BLUE, 6) +
    same(332, 132, 'F_A', BLUE) +
    lab(200, 218, 'vỏ ngập kín → F_A cố định', 'submerged → fixed F_A', BLUE),
    252
  );

  var figHover = card(
    sea(12, 28, 376, 164) +
    sub(148, 118, { w: 152, h: 52, fill: 0.5 }) +
    go(280, 174, 280, 106, BLUE, 6) +
    go(340, 106, 340, 174, RED, 6) +
    same(280, 86, 'F_A', BLUE) +
    same(340, 86, 'P', RED) +
    same(200, 228, 'F_A = P', INK),
    252
  );

  /* ---------- learning part 2: surfacing with air, blowers at surface, salty vs fresher water ---------- */
  var figSurfaceAir = card(
    sea(12, 42, 376, 150) +
    sub(186, 104, { w: 162, h: 52, fill: 0.3, vent: 'closed' }) +
    go(140, 134, 140, 176, BLUE, 5) + go(233, 134, 233, 176, BLUE, 5) +
    go(342, 160, 342, 82, GREEN, 6) +
    lab(200, 218, 'khí nén đẩy nước ra đáy', 'compressed air pushes water out', BLUE),
    252
  );

  var figBlower = card(
    sea(12, 92, 376, 100) +
    sub(200, 88, { w: 162, h: 52, fill: 0.12, vent: 'closed' }) +
    path('M98,46 Q110,32 122,46 M88,36 Q110,16 132,36', BLUE, 3, ' stroke-linecap="round"') +
    go(154, 120, 154, 162, SURF, 4) + go(247, 120, 247, 162, SURF, 4) +
    lab(200, 218, 'lên mặt biển: quạt thổi nốt', 'at surface: blowers clear rest', GREEN),
    252
  );

  var figSalinity = card(
    lab(102, 24, 'nặng hơn', 'heavier', BLUE) +
    lab(298, 24, 'nhẹ hơn', 'lighter', SURF) +
    sea(12, 60, 180, 132, SALT, SURF) +
    sea(208, 60, 180, 132, FRESH, SURF) +
    rect(64, 88, 76, 76, '#0284c7', LINE, 2, 6) +
    same(102, 134, '1 m³', '#ffffff') +
    rect(260, 88, 76, 76, '#38bdf8', LINE, 2, 6) +
    same(298, 134, '1 m³', INK) +
    path('M200,16 V192', '#cbd5e1', 2) +
    lab(102, 218, 'biển mặn', 'saltier sea', BLUE) +
    lab(298, 218, 'nước nhạt', 'fresher', SURF),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    sea(12, 92, 118, 98) + sub(71, 88, { w: 92, h: 36, fill: 0, prop: false }) +
    sea(141, 46, 118, 144) + sub(200, 116, { w: 92, h: 36, fill: 0.5, prop: false }) +
    sea(270, 46, 118, 144) + sub(329, 146, { w: 92, h: 36, fill: 0.9, prop: false }) +
    lab(71, 216, 'nổi', 'surface', GREEN) +
    lab(200, 216, 'lơ lửng', 'hover', BLUE) +
    lab(329, 216, 'lặn', 'dive', RED),
    252
  );

  /* ---------- question figures (NO answers revealed!) ---------- */
  var figC1 = card(
    sea(12, 92, 376, 100) +
    sub(176, 88, { w: 156, h: 52, fill: 0, vent: 'open' }) +
    bubbles(132, 54, 3, 12) + bubbles(220, 54, 3, 12) +
    same(326, 134, '?', RED, 36) +
    lab(200, 218, 'mở van nóc → lặn xuống', 'vents open → dives', RED),
    252
  );

  var figC2 = card(
    sea(12, 38, 180, 154, SALT, SURF) +
    sea(208, 38, 180, 154, FRESH, SURF) +
    path('M200,38 V192', '#cbd5e1', 2) +
    sub(102, 114, { w: 118, h: 42, fill: 0.5, prop: false }) +
    sub(298, 144, { w: 118, h: 42, fill: 0.5, prop: false }) +
    same(298, 76, '?', RED, 32) +
    lab(102, 218, 'ngoài biển', 'open sea', BLUE) +
    lab(298, 218, 'cửa sông', 'river mouth', SURF),
    252
  );

  var figP1 = card(
    sea(12, 24, 376, 212) +
    sub(148, 84, { w: 136, h: 44, fill: 0.5 }) +
    sub(148, 184, { w: 136, h: 44, fill: 0.5 }) +
    same(296, 92, '20 m', BLUE) +
    same(296, 192, '100 m', BLUE) +
    same(356, 142, '?', RED, 34),
    252
  );

  var figP2 = card(
    sea(12, 42, 376, 150) +
    sub(186, 120, { w: 156, h: 52, fill: 0.5, prop: true }) +
    same(330, 128, '?', RED, 38) +
    lab(200, 218, 'vỏ thép và chân vịt', 'steel hull and propeller', INK),
    252
  );

  var figP3 = card(
    sea(12, 30, 376, 162) +
    rect(12, 174, 376, 18, '#d6d3d1', null, 0, 4) +
    sub(168, 108, { w: 146, h: 48, fill: 0.5 }) +
    path('M230,126 L272,148 L262,166', LINE, 4, ' stroke-linecap="round" stroke-linejoin="round"') +
    '<circle cx="256" cy="168" r="7" fill="#64748b" stroke="' + LINE + '" stroke-width="1.5"/>' +
    '<circle cx="274" cy="168" r="7" fill="#64748b" stroke="' + LINE + '" stroke-width="1.5"/>' +
    '<circle cx="290" cy="168" r="6" fill="#64748b" stroke="' + LINE + '" stroke-width="1.5"/>' +
    same(334, 114, '?', RED, 36) +
    lab(200, 218, 'nhặt thêm đá vào khoang', 'adds rocks inside cabin', RED),
    252
  );

  var figP4 = card(
    same(96, 36, '40 m³', BLUE) +
    lab(272, 24, '36 000 kg', '36,000 kg', RED) +
    sea(12, 60, 376, 132) +
    sub(200, 130, { w: 158, h: 52, fill: 0 }) +
    lab(200, 218, 'lấy thêm ? kg nước', 'add ? kg seawater', BLUE),
    252
  );

  var figP5 = card(
    rect(16, 68, 50, 50, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(70, 93, 91, 93, LINE, 4) +
    rect(95, 68, 50, 50, '#dbeafe', BLUE, 3, 10) + same(120, 102, '2', BLUE, 26) +
    go(149, 93, 170, 93, LINE, 4) +
    rect(174, 68, 50, 50, '#dbeafe', BLUE, 3, 10) + same(199, 102, '3', BLUE, 26) +
    go(228, 93, 249, 93, LINE, 4) +
    rect(253, 68, 50, 50, '#dbeafe', BLUE, 3, 10) + same(278, 102, '4', BLUE, 26) +
    go(307, 93, 328, 93, LINE, 4) +
    rect(332, 68, 50, 50, '#dbeafe', BLUE, 3, 10) + same(357, 102, '5', BLUE, 26),
    186
  );

  var figP6 = card(
    rect(14, 12, 372, 272, '#ffffff', LINE, 2, 10) +
    rect(14, 12, 372, 54, '#e2e8f0', LINE, 2, 10) +
    path('M14,66 H386 M14,120 H386 M14,174 H386 M14,228 H386 M82,12 V284 M216,12 V284', LINE, 1.5) +
    lab(48, 34, 'Tàu', 'Sub', INK) +
    lab(149, 34, 'Thể tích', 'Volume', INK) +
    lab(301, 34, 'Khối lượng', 'Total mass', INK) +
    same(48, 100, 'A', INK) + same(149, 100, '20 m³', BLUE) + lab(301, 88, '20 000 kg', '20,000 kg', RED) +
    same(48, 154, 'B', INK) + same(149, 154, '30 m³', BLUE) + lab(301, 142, '30 900 kg', '30,900 kg', RED) +
    same(48, 208, 'C', INK) + same(149, 208, '50 m³', BLUE) + lab(301, 196, '52 500 kg', '52,500 kg', RED) +
    same(48, 262, 'D', INK) + same(149, 262, '60 m³', BLUE) + lab(301, 250, '60 000 kg', '60,000 kg', RED),
    296
  );

  /* figA1: diver on left has flat vest (36x24), diver on right has visibly bigger inflated vest (52x40) */
  function diver(cx, cy, vw, vh) {
    return rect(cx - 26, cy - 28, 36, 12, '#94a3b8', LINE, 1.5, 5) +
      rect(cx - vw / 2, cy - vh / 2 + 4, vw, vh, ORANGE, LINE, 2, 8, ' class="vest" data-w="' + vw + '" data-h="' + vh + '"') +
      '<circle cx="' + (cx + vw / 2 + 12) + '" cy="' + (cy - 2) + '" r="10" fill="#fde68a" stroke="' + LINE + '" stroke-width="2"/>' +
      path('M' + (cx - vw / 2) + ',' + (cy + 8) + ' L' + (cx - vw / 2 - 22) + ',' + (cy + 16), LINE, 5, ' stroke-linecap="round"');
  }
  var figA1 = card(
    sea(12, 34, 180, 158) +
    sea(208, 34, 180, 158) +
    path('M200,16 V192', '#cbd5e1', 2) +
    diver(102, 118, 36, 24) +
    diver(284, 118, 52, 40) +
    same(356, 72, '?', RED, 30) +
    lab(102, 218, 'áo xẹp', 'flat vest', BLUE) +
    lab(298, 218, 'bơm thêm khí', 'air pumped in', RED),
    252
  );

  var figA2 = card(
    rect(18, 60, 222, 132, '#f8fafc', LINE, 3, 6) +
    sea(21, 96, 216, 93) +
    rect(94, 78, 72, 34, '#fef08a', LINE, 2.5, 5) +
    rect(286, 136, 56, 54, '#e2e8f0', LINE, 2, 5) +
    rect(290, 154, 48, 32, SAND, null, 0, 3) +
    same(314, 106, '?', RED, 36) +
    lab(129, 218, 'hộp đang nổi', 'floating box', BLUE) +
    lab(314, 218, 'cát', 'sand', INK),
    252
  );

  /* figA3: strictly neutral question figure — same sub at two depths, no arrows, no checks/crosses */
  var figA3 = card(
    sea(12, 24, 376, 168) +
    sub(156, 74, { w: 124, h: 40, fill: 0.5 }) +
    sub(156, 152, { w: 124, h: 40, fill: 0.5 }) +
    path('M248,74 V152', LINE, 2.5, ' stroke-dasharray="6 5"') +
    same(324, 122, '?', RED, 38) +
    lab(200, 218, 'sâu hơn: đẩy mạnh hơn?', 'deeper: stronger lift?', INK),
    252
  );

  var altHover = q('Tàu ngầm lơ lửng dưới biển. Mũi tên F_A hướng lên và mũi tên P hướng xuống dài bằng nhau, bên dưới ghi F_A = P.',
    'A submarine hovering underwater. Upward arrow F_A and downward arrow P have equal length, with F_A = P below.');
  var altVents = q('Tàu ngầm nổi trên mặt biển với van đóng mở trên nóc khoang dằn và lỗ thông biển ở đáy khoang.',
    'A surfaced submarine with top air vents and bottom holes open to the sea.');
  var altSurfaceAir = q('Tàu ngầm đóng van nóc, nước bị đẩy ra khỏi lỗ đáy khoang dằn và mũi tên xanh chỉ lên.',
    'A submarine with top vents closed, water pushed out of bottom holes, and a green arrow upward.');
  var altSalinity = q('Hai khối nước cùng 1 m³: bên trái biển mặn nặng hơn, bên phải nước nhạt nhẹ hơn.',
    'Two 1 m³ water cubes: saltier seawater on the left is heavier, fresher water on the right is lighter.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) {
        var r = { text: x[0], feedback: x[1] };
        if (x[2]) r.correct = true;
        return r;
      }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-submarine',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần lực đẩy Archimedes. Vỏ thép cứng không đổi cỡ, vậy nhờ đâu tàu ngầm nặng nghìn tấn lặn, nổi và lơ lửng được giữa biển?',
      'An extension of Archimedes’ buoyant force. The stiff steel hull keeps its size, so how can a huge submarine dive, surface and hover?'),
    terms: [
      q('khoang dằn', 'ballast tank'),
      q('van thông khí', 'air vent valve'),
      q('khí nén', 'compressed air'),
      q('trạng thái lơ lửng', 'hovering (neutral buoyancy)'),
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Babble Media', verified: '2026-12-29', title: q('Tàu ngầm hoạt động thế nào', 'How submarines work (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9wrI9EbvLtk' },
      { kind: 'video', lang: 'en', source: 'Science Channel', verified: '2026-12-29', title: q('Tàu ngầm lặn và nổi thế nào? (tiếng Anh)', 'How do submarines dive and surface?'), url: 'https://www.youtube.com/watch?v=BTis6GioP2g' }
    ],
    steps: {
      hook: {
        scenario: q('Tàu ngầm Kilo có vỏ thép nặng hàng nghìn tấn. Khi nổi, tàu chiếm chỗ khoảng 2 300 tấn nước; khi lặn, tàu chiếm chỗ khoảng 3 100 đến 3 950 tấn nước (các tài liệu ghi khác nhau). Giả sử tàu đang đứng yên lơ lửng giữa biển.',
          'A steel Kilo submarine weighs thousands of tonnes. Surfaced, it displaces about 2,300 tonnes of water; submerged, about 3,100 to 3,950 tonnes (sources differ). Suppose it hovers still in mid-sea.'),
        prompt: q('Lúc tàu ngầm đứng yên giữa biển như vậy, lực đẩy của nước lên tàu so với trọng lượng cả tàu thế nào?',
          'While the submarine hovers still in mid-sea, how does the water’s buoyant force compare with the submarine’s total weight?'),
        figure: {
          svg: figHook,
          alt: q('Tàu ngầm đang đứng yên giữa biển, bên phải ghi F_A, dấu hỏi và P.',
            'A submarine hovering in mid-sea, with F_A, a question mark and P on the right.')
        },
        options: [
          { text: q('Lực đẩy lớn hơn trọng lượng để giữ tàu khỏi rơi', 'Buoyant force is bigger than weight to hold it up') },
          { text: q('Lực đẩy bằng đúng trọng lượng của cả con tàu', 'Buoyant force equals the submarine’s total weight') },
          { text: q('Lực đẩy nhỏ hơn trọng lượng vì tàu đã chìm sâu', 'Buoyant force is smaller since the sub is under water') }
        ],
        answer: 1,
        reveal: q('Hai lực đó bằng nhau. Nếu lực đẩy lớn hơn, tàu sẽ trồi lên mặt biển; nếu nhỏ hơn, tàu sẽ tụt xuống đáy. Để tàu nặng nghìn tấn đứng yên giữa biển mà vỏ thép không đổi cỡ, người ta phải chỉnh cân nặng của chính con tàu.',
          'The two forces are equal. If buoyant force were larger, the sub would rise to the surface; if smaller, it would sink. To hold thousands of tonnes still without changing hull size, crew must adjust the ship’s own weight.')
      },
      explore: {
        intro: q('Mọi tình huống dưới đây đều là mô hình giả sử, coi như vỏ tàu không bị bóp nhỏ khi xuống sâu. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases below are made-up models treating the hull as rigid at depth. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-submarine/lab',
        tasks: [
          { id: 'p8sm-t1', auto: true, text: q('Mở Cần nhiều nước hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Need more water or less? Get 4 cases right on the first guess.') },
          { id: 'p8sm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this sign tell you? Get 4 cases right on the first guess.') },
          { id: 'p8sm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao vỏ tàu giữ nguyên cỡ mà người ta vẫn chỉnh được cho tàu nổi, lặn hay lơ lửng?', 'Answer for yourself, then tick: how can crew make a fixed-size hull float, dive or hover?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong tàu ngầm có gì?', 'What is inside a submarine?'),
            items: [
              {
                svg: figParts,
                alt: q('Mặt cắt tàu ngầm gồm khoang kín màu vàng ở giữa cho người ở và các khoang dằn ở hai bên.',
                  'Cross-section of a submarine with a yellow sealed cabin in the middle and ballast tanks on both sides.'),
                text: q('Tàu ngầm có hai phần: khoang kín cho người ở và các khoang dằn bao quanh.',
                  'A submarine has two parts: a sealed cabin for people and outer ballast tanks.')
              },
              {
                svg: figVents,
                alt: altVents,
                text: q('Đáy khoang dằn có lỗ thông với biển, nóc có van đóng mở. Khi nổi, khoang dằn đầy không khí.',
                  'Ballast tanks have bottom holes open to the sea and top vents. At the surface, they hold air.')
              },
              {
                svg: figFixedHull,
                alt: q('Tàu ngầm ngập kín trong nước với mũi tên F_A hướng lên, bên dưới ghi vỏ ngập kín thì F_A cố định.',
                  'A fully submerged submarine with an upward arrow F_A, labelled fixed F_A when submerged.'),
                text: q('Khi tàu ngập kín (coi vỏ không bị bóp), lực đẩy cố định, bằng trọng lượng nước bị chiếm chỗ.',
                  'Once fully submerged (treating the hull as rigid), buoyant force stays fixed, equal to displaced water weight.')
              },
              {
                svg: figHover,
                alt: altHover,
                text: q('Người ta chỉnh trọng lượng tàu cho bằng lực đẩy để lơ lửng, thêm khoang nhỏ để chỉnh từng chút.',
                  'Crew adjust ship weight to match buoyant force to hover, using a smaller tank for fine trim.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Tàu Kilo khi nổi chiếm chỗ khoảng 2 300 tấn nước; khi lặn khoảng 3 100 đến 3 950 tấn (các báo ghi khác nhau).',
              'A Kilo sub displaces about 2,300 tonnes of water surfaced, and about 3,100 to 3,950 tonnes submerged (reports differ).')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Khoang dằn phải đầy hẳn hoặc rỗng hẳn? Không. Người ta giữ một phần nước, một phần khí để tàu đứng yên giữa biển.',
              'Must ballast tanks be completely full or empty? No. Crew keep part water and part air to hold the sub still in mid-sea.')
          },
          {
            type: 'check',
            question: mc('p8sm-c1', 'predict',
              q('Tàu ngầm đang nổi mở van trên nóc khoang dằn cho khí thoát ra. Vài phút sau cả tàu khuất dưới nước dù vỏ không đổi cỡ. Vì sao tàu lặn?',
                'A surfaced submarine opens the top vents of its ballast tanks to let air out. Minutes later it slips under water while its hull keeps the same size. Why does it dive?'),
              [
                [q('Khoang mất không khí nên nước biển đẩy thân tàu yếu đi', 'Losing air inside makes seawater push up less'),
                  q('Khi cả vỏ tàu đã ngập kín trong nước, thể tích nước bị tàu chiếm chỗ tăng lên hay giảm đi?', 'Once the whole hull is under water, did the volume of water it displaces grow or shrink?')],
                [q('Luồng bọt khí thoát lên trên đã đẩy ngược thân tàu xuống', 'The stream of rising bubbles pushes the hull straight down'),
                  q('Khi bọt khí thoát hết và van đã đóng lại, con tàu có bật ngay lên mặt biển không?', 'Once the bubbles stop and the vents shut, does the submarine pop right back to the surface?')],
                [q('Nước vào khoang dằn làm tàu nặng hơn lực đẩy lớn nhất', 'Water enters so weight beats full buoyant force'),
                  q('Nước biển tràn qua lỗ đáy thế chỗ khí làm tổng trọng lượng tàu vượt quá lực đẩy khi ngập kín.', 'Seawater enters through bottom holes to replace air, pushing total weight above full buoyant force.'), true]
              ],
              q('Khi mở van nóc cho khí thoát ra, nước biển tràn vào qua lỗ ở đáy khoang dằn. Trọng lượng tàu tăng vượt quá lực đẩy lớn nhất của cả thân tàu nên tàu chìm xuống.',
                'Opening top vents lets air escape while seawater enters through bottom holes. Total ship weight grows larger than the maximum buoyant force of the hull, so the submarine dives.'),
              {
                svg: figC1,
                alt: q('Tàu ngầm nổi trên mặt biển có van nóc mở, bọt khí bay lên và dấu hỏi màu đỏ ở dưới nước.',
                  'A surfaced submarine with open top vents, rising air bubbles and a red question mark underwater.')
              })
          },
          {
            type: 'chain',
            title: q('Nổi lên lại và chuyện nước mặn, nước nhạt', 'Surfacing again and salty vs fresher water'),
            items: [
              {
                svg: figSurfaceAir,
                alt: altSurfaceAir,
                text: q('Muốn nổi lên, tàu đóng van nóc rồi thổi khí nén đẩy nước qua lỗ đáy cho tàu nhẹ đi.',
                  'To surface, crew shut top vents and blow compressed air, pushing water out bottom holes to lighten the sub.')
              },
              {
                svg: figBlower,
                alt: q('Tàu ngầm đã nổi lên mặt biển, có luồng gió quạt và dòng nước còn sót chảy ra dưới đáy khoang.',
                  'A submarine at the sea surface with airflow arcs and leftover water clearing from the bottom holes.'),
                text: q('Khi tàu đã lên mặt biển, quạt áp suất thấp thổi nốt nước còn lại để đỡ tốn khí nén.',
                  'Once at the surface, low-pressure blowers push out the leftover water to save compressed air.')
              },
              {
                svg: figSalinity,
                alt: altSalinity,
                text: q('Nước vùng cửa sông nhạt hơn nước biển, nên cùng một thể tích nước thì nước nhạt nặng ít hơn.',
                  'Water near a river mouth is fresher than seawater, so the same volume of fresher water weighs less.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nước biển ở đâu cũng nặng như nhau? Không đâu. Gần cửa sông đổ ra biển, nước pha nhạt hơn nên khối lượng riêng nhỏ hơn.',
              'Does seawater weigh the same everywhere? No. Near river mouths, fresh water mixes in, lowering the water’s density.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Trong bài coi như vỏ tàu không bị bóp nhỏ khi xuống sâu. Các câu tính giả sử nước biển có khối lượng riêng 1 030 kg/m³.',
              'Here we treat the hull as rigid at depth. Calculation questions assume seawater has a density of 1,030 kg/m³.')
          },
          {
            type: 'check',
            question: mc('p8sm-c2', 'real-world',
              q('Giả sử tàu ngầm đang lơ lửng yên ngoài biển rồi trôi vào vùng nước nhạt gần cửa sông nên cứ chìm dần. Muốn tàu lơ lửng trở lại, thuỷ thủ nên làm gì?',
                'Suppose a submarine hovering at sea drifts into fresher water near a river mouth and slowly sinks. What should the crew do to make it hover again?'),
              [
                [q('Bơm bớt một phần nước trong khoang dằn ra', 'Pump some water out of the ballast tanks'),
                  q('Nước nhạt đẩy yếu hơn nên giảm bớt nước trong khoang giúp trọng lượng tàu bằng lại lực đẩy mới.', 'Fresher water gives less lift, so removing some ballast water brings ship weight down to match.'), true],
                [q('Lấy thêm nước vào khoang dằn cho thật đầy', 'Take more water in until the tanks are full'),
                  q('Tàu đang chìm dần tức là đã nặng hơn lực đẩy. Lấy thêm nước nữa thì tàu nhẹ đi hay nặng thêm?', 'Sinking means the sub is already heavier than lift. Does adding water make it lighter or heavier?')],
                [q('Cứ để yên vì xuống sâu nước đẩy mạnh hơn', 'Leave it alone as deeper water pushes harder'),
                  q('Cả thân tàu đã chìm kín trong nước rồi. Xuống sâu hơn, thể tích nước bị chiếm chỗ có tăng thêm không?', 'The whole hull is already submerged. Going deeper, does the volume of displaced water grow?')],
                [q('Dồn mọi người trong tàu về phía mũi', 'Move everyone on board to the bow'),
                  q('Mọi người đi về mũi tàu thì vẫn ở trong tàu. Tổng cân nặng của tàu có giảm đi chút nào không?', 'Walking to the bow keeps everyone on board. Does the total weight of the submarine drop at all?')]
              ],
              q('Nước vùng cửa sông nhạt hơn nên cùng thể tích vỏ tàu, lực đẩy nhỏ hơn ngoài biển. Tàu đang nặng hơn lực đẩy, nên thuỷ thủ bơm bớt nước ra khỏi khoang dằn để trọng lượng giảm về bằng lực đẩy mới.',
                'River-mouth water is fresher, so for the same hull volume buoyant force is smaller than at sea. Since the sub outweighs this lift, pumping out some ballast water lowers its weight to match.'),
              {
                svg: figC2,
                alt: q('Bên trái là tàu ngầm lơ lửng ngoài biển, bên phải là tàu ngầm ở vùng nước nhạt cửa sông nằm sâu hơn kèm dấu hỏi.',
                  'On the left a submarine hovers in open sea; on the right it sits lower in fresher river-mouth water with a question mark.')
              })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không tự bơi hay lặn khi không có người lớn đi cùng. Không bao giờ chui vào thùng hay hộp kín để thử.',
              'Never swim or dive without an adult present. Never climb inside any sealed barrel, tank or box to test things.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Ba hình tàu ngầm cạnh nhau: nổi trên mặt biển với khoang đầy khí, lơ lửng với khoang nửa nước, và lặn sâu với khoang nhiều nước.',
            'Three submarines side by side: surfaced with air-filled tanks, hovering half-filled, and diving with full tanks.')
        },
        keyPoints: [
          { svg: figHover, alt: altHover, text: q('Tàu ngầm lơ lửng khi tổng trọng lượng bằng lực đẩy nước biển.', 'A submarine hovers when total weight equals seawater’s buoyant force.') },
          { svg: figVents, alt: altVents, text: q('Mở van nóc lấy nước vào khoang dằn làm tàu nặng thêm.', 'Opening top vents lets water into ballast tanks to add weight.') },
          { svg: figSurfaceAir, alt: altSurfaceAir, text: q('Thổi khí nén đẩy nước ra lỗ đáy giúp tàu nhẹ và nổi.', 'Compressed air pushes water out bottom holes so the sub rises.') },
          { svg: figSalinity, alt: altSalinity, text: q('Vào nước nhạt, lực đẩy giảm nên phải chỉnh bớt nước trong khoang.', 'In fresher water, buoyant force drops so tanks need less water.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Bài này mở rộng bài Lực đẩy Archimedes: khi vỏ tàu chìm kín, thể tích chiếm chỗ giữ nguyên nên F_A không đổi.', 'This lesson extends Archimedes’ buoyant force: once submerged, fixed hull volume keeps F_A constant.') },
          { lesson: 'p8-density', note: q('Khối lượng riêng của nước biển và nước cửa sông khác nhau nên cùng thể tích mà lực đẩy khác nhau.', 'Seawater and river-mouth water have different densities, giving different buoyant forces for the same volume.') }
        ]
      },
      practice: {
        questions: [
          mc('p8sm-p1', 'connect',
            q('Nối với bài Lực đẩy Archimedes. Một tàu ngầm lặn hẳn ở 20 m rồi xuống 100 m trong cùng vùng biển, coi vỏ không bị bóp. Lực đẩy ở hai độ sâu thế nào?',
              'Link to Archimedes’ buoyant force. A fully submerged submarine goes from 20 m to 100 m in the same seawater, treating the hull as rigid. How do the buoyant forces at those depths compare?'),
            [
              [q('Ở độ sâu 100 m lực đẩy lớn hơn nhiều vì nước ép mạnh hơn', 'At 100 m the buoyant force is much larger as pressure grows'),
                q('Xuống sâu hơn thì mặt dưới bị ép mạnh hơn, nhưng mặt trên vỏ tàu cũng bị ép mạnh hơn đúng từng ấy.', 'Deeper down, water pushes harder on the bottom, yet it pushes harder on the top by just as much.')],
              [q('Bằng nhau vì vỏ tàu chiếm chỗ cùng thể tích nước như cũ', 'Equal, since the hull displaces the same volume of seawater'),
                q('Trong cùng vùng biển, thể tích vỏ tàu không đổi nên trọng lượng phần nước bị chiếm chỗ không đổi.', 'In the same seawater, an unchanged hull volume displaces the same weight of water.'), true],
              [q('Ở độ sâu 20 m lực đẩy lớn hơn vì tàu gần mặt biển hơn', 'At 20 m the buoyant force is larger as it sits near the top'),
                q('Trong công thức F_A = d · V của bài Lực đẩy Archimedes, có đại lượng nào là độ sâu không?', 'In F_A = d · V from Archimedes’ buoyant force, does depth appear anywhere in the formula?')]
            ],
            q('Áp suất nước ở 100 m lớn hơn ở 20 m, nhưng áp suất ở mặt trên và mặt dưới vỏ tàu tăng như nhau nên hiệu lực đẩy không đổi. Theo F_A = d · V, cùng nước biển và cùng thể tích vỏ thì lực đẩy bằng nhau.',
              'Water pressure is greater at 100 m than at 20 m, yet pressure on both top and bottom rises equally, leaving the upward push unchanged. By F_A = d · V, equal seawater and hull volume give equal buoyant force.'),
            {
              svg: figP1,
              alt: q('Cùng một tàu ngầm lặn hẳn vẽ ở hai độ sâu ghi 20 m và 100 m, bên phải có dấu hỏi.',
                'The same fully submerged submarine shown at 20 m and 100 m depth, with a question mark on the right.')
            }),
          mc('p8sm-p2', 'find-error',
            q('Khoa nói: “Tàu ngầm làm bằng thép nên lúc nào cũng tự chìm, muốn nổi lên mặt biển phải nhờ chân vịt đẩy.” Câu nói của Khoa sai ở đâu?',
              'Khoa says: “A submarine is made of steel so it always sinks on its own; to rise to the surface it must use its propeller.” Where is Khoa wrong?'),
            [
              [q('Tàu ngầm thật ra làm bằng nhựa nhẹ chứ không phải thép', 'Submarines are really built of light plastic rather than steel'),
                q('Vỏ tàu ngầm phải chịu áp suất nước rất lớn ở dưới sâu. Nhựa mỏng có chịu nổi không?', 'A submarine hull must withstand huge water pressure deep down. Could light plastic handle that?')],
              [q('Chân vịt chỉ dùng để đẩy tàu lặn xuống chứ không đẩy lên', 'The propeller is only used to push the submarine downward'),
                q('Chân vịt quay đẩy tàu chạy tới trong nước, còn tàu có tự nổi lên được hay không lại do lực nào quyết định?', 'The propeller drives the sub forward, whereas which force decides whether it floats up on its own?')],
              [q('Thép chìm trong nước ngọt nhưng tự nổi trong nước biển mặn', 'Steel sinks in fresh water yet floats on its own in seawater'),
                q('Con thử thả một chiếc đinh sắt đặc vào cốc nước muối đậm, chiếc đinh có tự nổi lên không?', 'Drop a solid iron nail into a cup of strong salt water: does the nail float on its own?')],
              [q('Thân tàu có khoang chứa khí nên có thể nhẹ hơn lực đẩy', 'Its hull holds air spaces, so it can weigh less than lift'),
                q('Khi đẩy nước khỏi khoang dằn, tổng trọng lượng tàu nhỏ hơn lực đẩy nên tàu tự nổi lên được.', 'Expelling water from ballast tanks lowers weight below buoyant force, so the sub rises on its own.'), true]
            ],
            q('Thép đặc chìm, nhưng tàu ngầm có khoang người và khoang dằn rỗng chứa không khí. Khi đẩy bớt nước ra khỏi khoang dằn, cả tàu nhẹ hơn lực đẩy nên tự nổi lên mà không cần chân vịt.',
              'Solid steel sinks, but a submarine has hollow crew and ballast spaces holding air. Expelling ballast water makes the whole sub lighter than buoyant force, so it rises without the propeller.'),
            {
              svg: figP2,
              alt: q('Tàu ngầm vỏ thép có chân vịt ở đuôi đang ở dưới biển, bên phải có dấu hỏi.',
                'A steel submarine with a rear propeller underwater, with a question mark on the right.')
            }),
          mc('p8sm-p3', 'what-if',
            q('Một tàu nghiên cứu nhỏ đang lơ lửng yên. Tay máy nhặt thêm vài viên đá cho vào giỏ trong khoang, thể tích ngoài của tàu như cũ và không ai chỉnh gì. Tàu sẽ thế nào?',
              'A small research submarine hovers at rest. Its robotic arm picks up rocks into a basket inside the cabin, keeping outer hull volume unchanged with no adjustments made. What happens to the sub?'),
            [
              [q('Tàu bắt đầu chìm dần xuống sâu hơn trước', 'The submarine slowly sinks deeper than before'),
                q('Thêm đá làm tổng trọng lượng lớn hơn lực đẩy trong khi thể tích ngoài không đổi.', 'Adding rocks makes total weight exceed buoyant force while outer volume stays unchanged.'), true],
              [q('Tàu vẫn lơ lửng yên tại đúng độ sâu ban đầu', 'It keeps hovering steadily at the starting depth'),
                q('Trước khi nhặt đá, trọng lượng tàu đã bằng đúng lực đẩy. Thêm đá vào khoang thì hai lực còn bằng nhau không?', 'Before picking up rocks, weight matched buoyant force. After adding rocks inside, are the two forces still equal?')],
              [q('Tàu nổi dần lên vì đá ở trong khoang kín', 'It slowly rises because rocks sit inside'),
                q('Con cầm thêm vài viên đá trên tay khi đứng dưới bể bơi thì thấy người nhẹ đi hay nặng thêm?', 'Holding extra rocks while standing in a pool: do you feel lighter or heavier?')],
              [q('Tàu tụt xuống một chút rồi tự bật lên lại', 'It dips briefly and then springs back up'),
                q('Thể tích ngoài không đổi nên lực đẩy không tăng. Khi tàu nặng thêm thì tàu bị kéo đi hướng nào?', 'Outer volume did not grow, so lift did not grow. When the sub gets heavier, which way is it pulled?')]
            ],
            q('Đá cho vào trong khoang làm tổng trọng lượng tàu tăng lên, trong khi thể tích vỏ ngoài không đổi nên lực đẩy giữ nguyên. Trọng lượng lớn hơn lực đẩy làm tàu chìm dần xuống.',
              'Rocks placed inside raise the sub’s total weight, while its fixed outer hull keeps buoyant force unchanged. Since weight exceeds buoyant force, the submarine slowly sinks.'),
            {
              svg: figP3,
              alt: q('Tàu nghiên cứu nhỏ đang lơ lửng có tay máy nhặt đá từ đáy biển đưa vào khoang, kèm dấu hỏi.',
                'A hovering research submarine using a robotic arm to pick rocks from the seabed into its cabin, with a question mark.')
            }),
          {
            id: 'p8sm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử tàu du lịch nhỏ có thể tích ngoài 40 m³, nặng 36 000 kg khi khoang dằn rỗng, nước biển 1 030 kg/m³. Cần lấy vào khoang bao nhiêu kg nước để tàu lơ lửng?',
              'Suppose a small tourist submarine has an outer volume of 40 m³, a mass of 36,000 kg with empty ballast tanks, and seawater of 1,030 kg/m³. How many kg of seawater must enter the tanks to hover?'),
            figure: {
              svg: figP4,
              alt: q('Tàu ngầm du lịch nhỏ ghi thể tích 40 m³ và khối lượng 36 000 kg khi khoang rỗng, bên dưới ghi lấy thêm ? kg nước.',
                'A small tourist submarine labelled 40 m³ and 36,000 kg with empty tanks, asking add ? kg seawater below.')
            },
            answer: 5200, tolerance: 1, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 4000, feedback: q('Con đã dùng 1 000 kg/m³ của nước ngọt rồi. Đề cho nước biển 1 030 kg/m³ nhé.', 'You used 1,000 kg/m³ for fresh water. The question gives seawater at 1,030 kg/m³.') },
              { value: 41200, feedback: q('41 200 kg là tổng khối lượng cả tàu lẫn nước cần có. Con đã trừ phần 36 000 kg của tàu chưa?', '41,200 kg is the total mass needed for sub plus water. Did you subtract the sub’s 36,000 kg?') },
              { value: 77200, feedback: q('Con vừa cộng hai khối lượng lại rồi. Khoang chỉ cần thêm phần chênh lệch để vừa bằng nước bị chiếm chỗ.', 'You added the two masses. The tanks only need the difference to match the displaced seawater.') }
            ],
            wrongFeedback: q('Con tìm khối lượng của 40 m³ nước biển bị tàu chiếm chỗ trước, rồi so với 36 000 kg sẵn có của tàu.', 'First find the mass of the 40 m³ of displaced seawater, then compare it with the sub’s own 36,000 kg.'),
            hint: q('40 m³ nước biển (mỗi m³ nặng 1 030 kg) nặng bao nhiêu kg?', 'What is the mass of 40 m³ of seawater at 1,030 kg per m³?'),
            explain: q('Phần nước biển bị tàu chiếm chỗ nặng 40 · 1 030 = 41 200 kg. Để tàu lơ lửng, tổng khối lượng phải bằng 41 200 kg, nên cần lấy thêm 41 200 − 36 000 = 5 200 kg nước biển.',
              'The displaced seawater has mass 40 · 1,030 = 41,200 kg. To hover, total mass must equal 41,200 kg, so 41,200 − 36,000 = 5,200 kg of seawater must enter.')
          },
          {
            id: 'p8sm-p5', type: 'order', kind: 'explain',
            prompt: q('Tàu ngầm đang lặn dưới biển chuẩn bị nổi lên mặt nước. Xếp năm bước sau theo đúng thứ tự.',
              'A submerged submarine is getting ready to return to the surface. Put these five steps in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Đóng chặt các van thông khí trên nóc khoang dằn', 'Close the air vent valves on top of the ballast tanks') },
              { text: q('Mở bình thổi khí nén vào bên trong khoang dằn', 'Release compressed air into the ballast tanks') },
              { text: q('Khí nén ép nước biển thoát ra ngoài qua lỗ đáy khoang', 'Compressed air pushes seawater out through the bottom holes') },
              { text: q('Tàu nhẹ hơn lực đẩy của nước biển và đi lên mặt nước', 'The submarine becomes lighter than buoyant force and rises') },
              { text: q('Quạt áp suất thấp thổi nốt phần nước còn lại ở mặt biển', 'Low-pressure blowers clear the remaining water at the surface') }
            ],
            wrongFeedback: q('Con nghĩ xem nếu chưa đóng van nóc mà đã thổi khí nén thì khí sẽ chạy đi đâu, và khi nào mới dùng tới quạt.', 'Think where compressed air would escape if top vents stayed open, and when blowers can be used.'),
            hint: q('Cần bịt kín lối thoát khí ở nóc trước khi thổi khí nén vào khoang.', 'Seal the top air outlet before letting compressed air into the tanks.'),
            explain: q('Phải đóng van nóc trước để giữ khí nén lại trong khoang. Khí nén đẩy nước ra lỗ đáy làm tàu nhẹ hơn lực đẩy và nổi lên; khi đã ở mặt biển, quạt áp suất thấp mới thổi nốt nước còn lại.',
              'Top vents must shut first so compressed air stays in the tanks. It pushes water out the bottom holes until the sub is lighter than buoyant force and rises; once at the surface, blowers clear the rest.')
          },
          mc('p8sm-p6', 'real-world',
            q('Hình cho bảng bốn tàu mô hình (giả sử) đang chìm hẳn trong nước biển 1 030 kg/m³, gồm thể tích ngoài và tổng khối lượng. Khi tắt máy, tàu nào lơ lửng yên?',
              'The table shows four made-up model submarines fully submerged in 1,030 kg/m³ seawater, with outer volume and total mass. With engines off, which submarine hovers at rest?'),
            [
              [q('Tàu A, vì tổng khối lượng nhỏ nhất bảng', 'Sub A, as it has the smallest total mass'),
                q('Tàu A nhẹ thật, nhưng thể tích 20 m³ chiếm chỗ bao nhiêu kg nước biển? So hai số đó xem.', 'Sub A is light, yet how many kg of seawater does 20 m³ displace? Compare those two numbers.')],
              [q('Tàu B, vì nặng đúng bằng nước nó chiếm chỗ', 'Sub B, as it matches its displaced water'),
                q('30 m³ nước biển nặng đúng 30 900 kg, khớp tổng khối lượng của tàu B.', '30 m³ of seawater has mass 30,900 kg, matching sub B’s total mass.'), true],
              [q('Tàu C, vì nặng nhất nên đứng yên một chỗ', 'Sub C, as being heaviest keeps it still'),
                q('Tính thử 50 m³ nước biển nặng bao nhiêu kg rồi so với 52 500 kg của tàu C xem.', 'Work out the mass of 50 m³ of seawater and compare it with sub C’s 52,500 kg.')],
              [q('Tàu D, vì vỏ to nhất nên lực đẩy mạnh nhất', 'Sub D, as its biggest hull gets most lift'),
                q('Tàu D được đẩy mạnh nhất thật, nhưng 60 m³ nước biển nặng hơn hay bằng 60 000 kg?', 'Sub D does get the largest lift, yet is 60 m³ of seawater heavier than or equal to 60,000 kg?')]
            ],
            q('Nhân mỗi thể tích với 1 030 kg/m³ được lượng nước bị chiếm chỗ: A là 20 600 kg (lớn hơn tàu nên nổi), B là 30 900 kg (bằng tàu nên lơ lửng), C là 51 500 kg (nhỏ hơn nên chìm), D là 61 800 kg (lớn hơn nên nổi).',
              'Multiplying each volume by 1,030 kg/m³ gives displaced seawater: A is 20,600 kg (rises), B is 30,900 kg (hovers), C is 51,500 kg (sinks), and D is 61,800 kg (rises).'),
            {
              svg: figP6,
              alt: q('Bảng bốn tàu mô hình A (20 m³, 20 000 kg), B (30 m³, 30 900 kg), C (50 m³, 52 500 kg), D (60 m³, 60 000 kg).',
                'Table of four model submarines: A (20 m³, 20,000 kg), B (30 m³, 30,900 kg), C (50 m³, 52,500 kg), D (60 m³, 60,000 kg).')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống vận dụng nguyên lí lơ lửng ngoài đời và trong bể thí nghiệm. Các tình huống đều là giả sử.',
          'Three situations applying hovering in real life and a test tank. All situations are made up.'),
        questions: [
          mc('p8sm-a1', 'real-world',
            q('Một thợ lặn đang chìm dần dưới biển, bèn bơm thêm chút khí từ bình vào áo phao lặn thì thôi chìm, dù tổng khối lượng người và đồ không giảm. Vì sao?',
              'A scuba diver slowly sinking underwater pumps a little air from the tank into the diving vest and stops sinking, even though total mass did not drop. Why?'),
            [
              [q('Khí từ bình nhẹ hơn nước nên kéo thẳng thợ lặn lên', 'Air from the tank is light and pulls the diver upward'),
                q('Chỗ khí đó vốn đã nằm trong bình trên lưng thợ lặn từ trước. Nó đâu có mới xuất hiện thêm?', 'That air was already inside the tank on the diver’s back. It was not newly brought in.')],
              [q('Áo phồng lên làm giảm trọng lượng của bộ đồ lặn', 'The inflated vest reduces the weight of the gear'),
                q('Đề đã cho tổng khối lượng người và đồ không giảm. Nếu trọng lượng giữ nguyên thì lực nào phải tăng lên?', 'The prompt says total mass did not drop. If weight stays the same, which force had to grow?')],
              [q('Bơm khí làm nước quanh áo đặc hơn nên đẩy mạnh hơn', 'Pumping air makes nearby seawater denser to push harder'),
                q('Khí nằm kín bên trong lớp áo phao, không tan ra biển. Nước biển xung quanh có đổi độ mặn không?', 'The air stays sealed inside the vest and does not change the sea. Did seawater density change?')],
              [q('Áo phồng lên, thể tích tăng nên lực đẩy tăng lên', 'The vest swells, increasing volume and buoyant force'),
                q('Áo phồng to chiếm chỗ nhiều nước hơn làm lực đẩy tăng bằng trọng lượng người và đồ.', 'The swollen vest displaces more water, raising buoyant force to match total weight.'), true]
            ],
            q('Áo phao lặn mềm nên khi bơm khí vào, áo phồng to ra, chiếm chỗ nhiều nước hơn làm lực đẩy tăng tới khi bằng trọng lượng. Tàu ngầm đổi trọng lượng, còn thợ lặn đổi thể tích.',
              'A diving vest is flexible, so pumping air makes it swell, displacing more water until buoyant force matches weight. A submarine changes weight, whereas a diver changes volume.'),
            {
              svg: figA1,
              alt: q('Bên trái là thợ lặn có áo phao xẹp. Bên phải là thợ lặn sau khi bơm thêm khí có áo phao phồng to hơn kèm dấu hỏi.',
                'On the left a diver wears a flat vest. On the right the vest is larger after air is pumped in, with a question mark.')
            }),
          mc('p8sm-a2', 'real-world',
            q('Một nhóm muốn làm chiếc hộp nhựa kín lơ lửng giữa bể nước ngọt. Hiện tại hộp đang nổi trên mặt nước. Nhóm nên làm cách nào để hộp lơ lửng?',
              'A group wants a sealed plastic box to hover in the middle of a freshwater tank. Right now it floats at the surface. What should they do to make it hover?'),
            [
              [q('Đổ cát thật đầy hộp một lần rồi đóng kín nắp thả xuống', 'Fill the box full of sand at once, seal it and drop it in'),
                q('Cát đặc hơn nước nhiều. Đổ đầy hộp một lần thì hộp vừa đủ lơ lửng hay chìm thẳng xuống đáy?', 'Sand is much denser than water. Filling the whole box at once—will it hover or sink straight down?')],
              [q('Ấn hộp xuống sâu cho ngập hẳn rồi buông tay ra', 'Push the box down deep and let it go'),
                q('Hộp vẫn nặng như cũ và cỡ vẫn như cũ. Buông tay ở dưới sâu thì lực đẩy so với trọng lượng hộp thế nào?', 'The box has the same weight and size. When released deep down, how does lift compare with its weight?')],
              [q('Thêm từng ít cát, đậy kín nắp rồi thả thử nhiều lần', 'Add sand bit by bit, seal the lid and test each time'),
                q('Chỉnh từng chút giúp trọng lượng hộp tiến sát bằng lực đẩy khi ngập kín mà không quá tay.', 'Small adjustments bring the box’s weight right up to full buoyant force without overshooting.'), true],
              [q('Đổi sang hộp to hơn nhiều mà giữ nguyên lượng cát cũ', 'Switch to a much bigger box while keeping the same sand'),
                q('Hộp to hơn thì lực đẩy lớn nhất tăng lên, trong khi lượng cát vẫn như cũ. Hộp dễ chìm hơn hay càng nổi hơn?', 'A bigger box raises maximum buoyant force while sand stays unchanged. Will it sink or float even more?')]
            ],
            q('Muốn hộp lơ lửng, tổng trọng lượng phải bằng đúng lực đẩy khi hộp chìm kín. Thêm từng ít cát và thử lại giống cách tàu ngầm dùng khoang chỉnh nhỏ để cân từng chút một.',
              'To hover, total weight must match the buoyant force when fully submerged. Adding sand bit by bit works like a submarine’s small trim tank for fine adjustments.'),
            {
              svg: figA2,
              alt: q('Chiếc hộp nhựa kín màu vàng đang nổi trên mặt nước trong bể, bên cạnh có cốc cát và dấu hỏi.',
                'A sealed yellow plastic box floating on water in a tank, with a cup of sand and a question mark beside it.')
            }),
          {
            id: 'p8sm-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Tàu ngầm lặn càng sâu thì nước đẩy lên càng mạnh, nên khỏi cần làm gì tàu cũng tự bật lên.” Con giải thích cho bạn thế nào?',
              'Your friend says: “The deeper a submarine dives, the harder water pushes it up, so it will pop back up on its own.” How do you reply to your friend?'),
            figure: {
              svg: figA3,
              alt: q('Cùng một tàu ngầm vẽ ở hai độ sâu nối bằng nét đứt, bên phải có dấu hỏi và dòng chữ sâu hơn: đẩy mạnh hơn?',
                'The same submarine shown at two depths joined by a dashed line, with a question mark and deeper: stronger lift?')
            },
            points: [
              q('Xuống sâu áp suất nước lớn hơn, nhưng ép mạnh thêm đều ở cả mặt trên lẫn mặt dưới.', 'Deeper down water pressure grows, yet it increases equally on both top and bottom.'),
              q('Coi vỏ không bị bóp, thể tích chiếm chỗ như cũ nên lực đẩy không tăng theo độ sâu.', 'With a rigid hull, displaced volume stays fixed so buoyant force does not grow.'),
              q('Muốn nổi lên, tàu phải dùng khí nén đẩy bớt nước khỏi khoang dằn để nhẹ hơn lực đẩy.', 'To rise, the sub must use compressed air to push ballast water out and weigh less.')
            ],
            model: q('Cậu nhầm áp suất nước với lực đẩy rồi. Xuống sâu nước ép mạnh hơn thật, nhưng ép mạnh thêm cả mặt trên lẫn mặt dưới nên lực đẩy vẫn vậy (coi vỏ không đổi cỡ). Tàu không tự bật lên đâu, phải đóng van nóc rồi thổi khí nén đẩy bớt nước ra cho nhẹ đi.',
              'You mixed up water pressure with buoyant force. Deeper water presses harder, yet it adds the same push on top and bottom, so buoyant force stays unchanged (treating the hull as rigid). The sub will not pop up on its own; compressed air must push ballast water out.'),
            explain: q('Cần phân biệt áp suất nước (tăng theo độ sâu) với lực đẩy Archimedes (phụ thuộc thể tích nước bị chiếm chỗ). Nếu vỏ tàu coi như không đổi cỡ thì xuống sâu hơn lực đẩy không tăng.',
              'Separate water pressure (grows with depth) from buoyant force (depends on displaced water volume). Treating the hull as rigid, going deeper does not increase buoyant force.')
          }
        ],
        mission: q('Đổ gần đầy nước vào một chai nhựa trong. Gắn cục đất nặn nhỏ vào đuôi nắp bút bi (nhớ bịt kín nếu đầu nắp có lỗ) và chỉnh trong cốc nước sao cho nắp bút vừa đủ nổi với bọt khí bên trong. Thả nắp bút vào chai rồi vặn thật chặt nắp chai. Bóp thân chai thấy nắp bút chìm xuống, buông tay thì nổi lên. Con quan sát kĩ bọt khí trong nắp bút lúc bóp và lúc buông, ghi lại điều nhìn thấy rồi viết một câu giải thích vì sao.',
          'Fill a clear plastic bottle nearly to the top with water. Stick a small lump of clay to the clip of a ballpoint pen cap (seal any tiny top hole with clay) and test in a cup until it barely floats with air trapped inside. Drop it into the bottle and screw the lid on tight. Squeeze the bottle to see the cap sink, then release to watch it rise. Watch the air bubble inside the cap closely, note what you see, and write one sentence explaining why.')
      },
      review: {
        cards: [
          {
            id: 'p8sm-r1',
            front: q('Tàu ngầm có hai phần chính nào, và khoang dằn thông với biển ra sao?', 'What are a submarine’s two main parts, and how do ballast tanks open to the sea?'),
            back: q('Khoang kín cho người ở và các khoang dằn. Đáy khoang dằn có lỗ thông với biển, nóc có van thông khí đóng mở được.', 'A sealed crew cabin and ballast tanks. Ballast tanks have bottom holes open to the sea and top air vents that open or shut.')
          },
          {
            id: 'p8sm-r2',
            front: q('Khi tàu ngầm đã lặn kín, vì sao nó lơ lửng đứng yên giữa biển được?', 'Once fully submerged, how can a submarine hover at rest in mid-sea?'),
            back: q('Cả vỏ tàu ngập nước nên lực đẩy gần như không đổi. Người ta chỉnh nước trong khoang dằn và khoang chỉnh nhỏ để tổng trọng lượng bằng đúng lực đẩy.', 'With the whole hull submerged, buoyant force stays nearly fixed. Crew adjust water in ballast and trim tanks until total weight equals buoyant force.')
          },
          {
            id: 'p8sm-r3',
            front: q('Tàu ngầm dùng cách nào để nổi lên từ dưới sâu, và lúc lên mặt biển thì làm gì thêm?', 'How does a submarine rise from depth, and what happens once it reaches the surface?'),
            back: q('Đóng van nóc, thổi khí nén đẩy nước ra lỗ đáy cho tàu nhẹ hơn lực đẩy. Lên tới mặt biển, quạt áp suất thấp thổi nốt nước còn lại để đỡ tốn khí nén.', 'Top vents shut and compressed air pushes water out bottom holes until weight is less than lift. At the surface, low-pressure blowers clear the remaining water.')
          },
          {
            id: 'p8sm-r4',
            front: q('Vì sao tàu ngầm đang lơ lửng ngoài biển trôi vào vùng cửa sông lại chìm dần, và phải chỉnh thế nào?', 'Why does a hovering submarine sink upon entering river-mouth water, and how should crew adjust it?'),
            back: q('Nước vùng cửa sông nhạt hơn nên khối lượng riêng nhỏ hơn, làm lực đẩy giảm. Thuỷ thủ phải bơm bớt nước trong khoang ra để tàu nhẹ bớt.', 'River-mouth water is fresher and less dense, so buoyant force drops. Crew must pump some water out of the tanks to make the sub lighter.')
          },
          {
            id: 'p8sm-r5',
            front: q('So với tàu ngầm, thợ lặn dùng áo phao lặn chỉnh độ nổi khác ở điểm nào?', 'How does a diver’s buoyancy vest differ from a submarine’s way of adjusting lift?'),
            back: q('Vỏ tàu ngầm cứng nên tàu thay đổi trọng lượng bằng lượng nước trong khoang. Áo phao lặn mềm nên thợ lặn bơm khí để tăng thể tích, làm lực đẩy tăng.', 'A submarine has a rigid hull and changes its weight via ballast water. A diving vest is flexible, so the diver pumps air to increase volume and buoyant force.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

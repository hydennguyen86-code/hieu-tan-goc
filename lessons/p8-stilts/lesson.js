/* Lesson: p8-stilts — Đi cà kheo dưới biển: chân bằng cây tre sao không cắm lút xuống cát? /
 * Stilt fishing: why do bamboo legs not sink into the sea bed?:
 * sáng sớm ở biển Hải Hậu, Nghĩa Hưng (Nam Định), ngư dân đứng trên hai cây tre cao đẩy lưới
 * bắt con moi giữa sóng; bãi biển thoải, xa bờ vẫn cạn nên tàu lớn không vào sát được, đi kheo
 * giúp ra chỗ nước sâu mà không ngâm mình cả buổi; áp suất p = F : S quyết định độ lún: cùng một
 * người, diện tích chạm đáy càng nhỏ thì áp suất càng lớn, cát chặt chịu được áp suất lớn còn
 * bùn nhão thì không nên lún sâu; gắn miếng đế rộng làm tăng diện tích, giảm áp suất nhưng đế quá
 * to khó rút khỏi bùn và bị sóng đẩy mạnh; lúc bước nhấc một chân thì toàn bộ trọng lượng dồn
 * sang chân còn lại làm áp suất tăng gấp đôi; giữ thăng bằng nhờ bước nhẹ liên tục đưa chân về
 * dưới thân, cán lưới chạm đáy làm điểm tựa thứ ba và nước cản đổ nhanh; trên cạn nền cứng ngã
 * đau hơn dưới nước; lực đẩy nước lên hai cây tre nhỏ không đáng kể so với người; số thật có
 * nguồn: kheo thường 1,5–2,5 m, giỏi 3–4 m, kỉ lục Việt Nam 4,8 m, tập khoảng một tháng, tre đực
 * già ngâm bùn hong khói bếp, đi 2–3 giờ mỗi buổi vào ngày ít gió, biển lặng (bài mở rộng phần
 * Áp suất, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-kh-why: p8kh-c1 p8kh-p1 p8kh-p2 p8kh-p3 p8kh-a1
 * - p8-kh-act: p8kh-c2 p8kh-p4 p8kh-p5 p8kh-p6 p8kh-a2 p8kh-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Tiền Phong 3/4/2022, https://tienphong.vn/ca-kheo-nam-dinh-post1427902.tpo [trích]:
 *   kheo thường 1,5–2,5 m, giỏi 3–4 m, kỉ lục Việt Nam 4,8 m; tre đực già ngâm bùn, hong khói bếp;
 *   có bàn đạp và vòng nén ở gối; trên cạn khó hơn dưới nước vì nền cứng; tập khoảng một tháng.
 * - Lao Động 19/11/2023, https://www.vietnam.vn/ngu-dan-nam-dinh-di-ca-kheo-san-loc-troi-tu-bien [trích]:
 *   đi bắt con moi ở Hải Hậu, mỗi buổi 2–3 giờ, chỉ đi ngày ít gió, biển lặng; kheo 1–3 m.
 * - Dân Việt 24/6/2014, https://danviet.vn/la-ngu-phu-nam-dinh-danh-ca-tren-nhung-chiec-ca-kheo-7777448846-d321420.html [trích]:
 *   vừa giữ thăng bằng vừa kéo lưới; tập khoảng một tháng rồi nâng dần độ cao.
 * - Hoà Nhập 21/3/2018, https://hoanhap.vn/chi-tiet/vet-chan-tron-tren-cat-23839.html [trích]:
 *   người đi kheo dựa vào nước để lấy thăng bằng; trên bờ khó hơn.
 * - Tin Tức Nam Định, https://www.youtube.com/watch?v=iKAyHbYh7h8 [xem]:
 *   đi kheo cào ngao ở Nghĩa Thắng, kheo 1–2 m, tập gần một tháng, dựa vào cây cào để đứng vững.
 * - Kiến thức chung: áp suất p = F : S, lún trong bùn mềm.
 *
 * Quy ước số liệu: bác Tư và bác Năm cùng miếng đế gỗ tròn ở p8kh-c1, tình huống đứng chờ ở p8kh-c2,
 * chân kheo mắc bùn ở p8kh-p3, bài toán 600 N và đế 0,003 m² ở p8kh-p4, bảng bốn đôi kheo A–D ở
 * p8kh-p6 (12; 60; 60; 10 cm² và 1,6; 1,6; 0,7; 0,8 m), bãi cửa sông ở p8kh-a1, thí nghiệm hai cây
 * bút chì ở p8kh-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-stilts/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, beachBox = D.beachBox, stiltWalker = D.stiltWalker;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SEA_DARK = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', WOOD = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|m²|cm|m|kPa|Pa|N|giờ|tháng|câu|lần|bước)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|m²|cm|m|kPa|Pa|N|hours?|months?|cases?|steps?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SEA_DARK, w || 5); }

  /* ---------- Hook & learning figures ---------- */
  var figHook = card(
    beachBox(16, 20, 174, 148, 108, 140, false) +
    stiltWalker(94, 140, { tall: true, net: true, sink: 2 }) +
    go(196, 94, 226, 94, SEA_DARK, 5) +
    rect(234, 28, 148, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 110, '?', RED, 40) +
    lab(102, 202, 'hai đầu tre', 'two tips', BLUE) +
    lab(296, 202, 'sao không lút?', 'why not sink?', RED),
    244
  );

  var figBeach = card(
    beachBox(16, 22, 368, 148, 114, 144, false) +
    '<polygon points="18,144 18,122 108,144" fill="#fde047"/>' +
    stiltWalker(202, 144, { net: true, sink: 2 }) +
    lab(200, 212, 'bãi cạn dài, đi kheo ra xa', 'shallow shore, stilts go out', BLUE),
    252
  );

  var figSandMud = card(
    beachBox(16, 22, 168, 148, 108, 134, false) +
    stiltWalker(100, 134, { sink: 2 }) +
    beachBox(216, 22, 168, 148, 108, 134, true) +
    stiltWalker(300, 134, { sink: 18 }) +
    lab(102, 212, 'cát chặt', 'firm sand', GREEN) +
    lab(298, 212, 'bùn mềm', 'soft mud', RED),
    252
  );

  var figPad = card(
    beachBox(16, 22, 168, 148, 108, 134, true) +
    stiltWalker(100, 134, { sharp: true, sink: 18 }) +
    beachBox(216, 22, 168, 148, 108, 134, true) +
    stiltWalker(300, 134, { pad: true, sink: 3 }) +
    lab(102, 212, 'đầu nhỏ', 'small tip', RED) +
    lab(298, 212, 'đế rộng', 'wide pad', GREEN),
    252
  );

  var figStep = card(
    beachBox(16, 22, 168, 148, 110, 138, true) +
    stiltWalker(100, 138, { sink: 3 }) +
    go(190, 96, 212, 96, SEA_DARK, 4.5) +
    beachBox(216, 22, 168, 148, 110, 138, true) +
    stiltWalker(300, 138, { step: true, sink: 12 }) +
    lab(200, 212, 'nhấc 1 chân: áp suất × 2', '1 leg up: pressure × 2', BLUE),
    252
  );

  var figBalance = card(
    beachBox(16, 22, 368, 148, 110, 140, false) +
    stiltWalker(182, 140, { tall: true, net: true, step: true, sink: 2 }) +
    lab(200, 212, 'bước nhẹ và chống cán lưới', 'step lightly, brace net pole', GREEN),
    252
  );

  var figSummary = card(
    beachBox(16, 18, 168, 108, 80, 102, true) +
    stiltWalker(100, 102, { pad: true, sink: 2 }) +
    beachBox(216, 18, 168, 108, 80, 102, false) +
    stiltWalker(292, 102, { net: true, step: true, sink: 2 }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(104, 168, 'p = F : S', 'p = F / S', BLUE) +
    lab(296, 168, 'cát chịu lực', 'firm sand holds', GREEN) +
    lab(104, 228, 'nhấc chân: ×2', 'one leg: ×2', RED) +
    lab(296, 228, '3 điểm tựa', '3 support pts', AMBER),
    274
  );

  /* ---------- Question figures (strictly neutral, no leaked answers) ---------- */
  var figC1 = card(
    same(68, 28, 'A', INK) +
    same(176, 28, 'B', INK) +
    beachBox(16, 38, 104, 128, 108, 134, true) +
    stiltWalker(68, 134, { sink: 4 }) +
    beachBox(124, 38, 104, 128, 108, 134, true) +
    stiltWalker(176, 134, { sink: 4 }) +
    rect(188, 58, 24, 22, '#b45309', INK, 1.8, 4) +
    rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 108, '?', RED, 38) +
    lab(200, 208, 'lún bằng nhau: đế ra sao?', 'to sink equally: what pads?', BLUE),
    248
  );

  var figC2 = card(
    beachBox(16, 22, 214, 144, 108, 136, false) +
    stiltWalker(122, 136, { sink: 2 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đứng chờ: cách nào vững?', 'waiting: which is steadier?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 20, 110, 136, '#ffffff', LINE, 1.8, 10) +
    rect(30, 112, 82, 12, WOOD, INK, 1.4, 2) +
    path('M46,68 V112 M96,68 V112 M42,68 H100', LINE, 3.5) +
    rect(144, 20, 110, 136, '#ffffff', LINE, 1.8, 10) +
    path('M199,44 V112', SLATE, 5) +
    '<polygon points="194,112 204,112 199,130" fill="' + INK + '"/>' +
    rect(272, 20, 110, 136, '#ffffff', LINE, 1.8, 10) +
    '<polygon points="292,94 358,82 358,104 292,104" fill="#cbd5e1" stroke="' + INK + '" stroke-width="1.6"/>' +
    rect(282, 90, 16, 14, WOOD, INK, 1.2, 3) +
    lab(71, 186, 'ván ghế', 'board', INK) +
    lab(199, 186, 'đinh nhọn', 'nail tip', INK) +
    lab(327, 186, 'lưỡi dao', 'knife', INK) +
    lab(200, 236, 'vật nào tăng diện tích?', 'which widens contact?', BLUE),
    274
  );

  var figP2 = card(
    beachBox(16, 38, 104, 128, 112, 138, false) +
    stiltWalker(68, 138, { sink: 3 }) +
    beachBox(124, 38, 104, 128, 112, 138, false) +
    stiltWalker(176, 138, { tall: true, sink: 3 }) +
    rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 108, '?', RED, 38) +
    lab(200, 208, 'bạn Hà nhầm chỗ nào?', 'where is Ha wrong?', RED),
    248
  );

  var figP3 = card(
    beachBox(16, 22, 214, 144, 108, 136, true) +
    stiltWalker(114, 136, { net: true, sink: 14 }) +
    go(136, 54, 196, 54, AMBER, 4.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'kẹt bùn, rướn tới: ra sao?', 'stuck, lean forward: next?', RED),
    248
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SEA_DARK, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'lực: 600 N', 'force: 600 N', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'đế 0,0030 m²', 'pad 0.0030 m²', GREEN) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1 chân chạm', '1 leg down', SLATE) +
    rect(206, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'đổi sang kPa', 'give in kPa', AMBER) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'áp suất là bao nhiêu kPa?', 'pressure in kPa?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '12 cm²', '1,6 m', '1.6 m'],
      ['B', '60 cm²', '1,6 m', '1.6 m'],
      ['C', '60 cm²', '0,7 m', '0.7 m'],
      ['D', '10 cm²', '0,8 m', '0.8 m']
    ];
    var s = lab(48, 28, 'Đôi', 'Pair', INK) +
      lab(170, 28, 'Mỗi đế', 'Each pad', BLUE) +
      lab(320, 28, 'Bàn đạp', 'Step height', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 66 * i;
      s += rect(4, y0, 392, 62, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow" data-pair="' + r[0] + '"') +
        same(48, y0 + 38, r[0], INK) +
        same(170, y0 + 38, r[1], INK) +
        lab(320, y0 + 26, r[2], r[3], INK);
    });
    return card(s + lab(200, 354, 'chọn đôi kheo nào?', 'which pair fits?', BLUE), 394);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#e0f2fe', LINE, 2, 10) +
    rect(18, 126, 210, 38, '#fde68a', null, 0, 6) +
    path('M118,74 L78,130 M120,74 L122,132 M124,76 L172,150', INK, 5, ' stroke-linecap="round"') +
    '<g transform="rotate(12 121 58)">' + rect(94, 42, 54, 32, '#475569', INK, 2, 5) + dot(121, 58, 10, '#bae6fd', INK) + '</g>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'một chân lún: làm sao?', 'one leg sinks: what to do?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 120, 198, 38, '#fef3c7', AMBER, 1.5, 4) +
    rect(72, 48, 10, 64, '#f59e0b', INK, 1.4, 2) +
    '<polygon points="72,112 82,112 77,122" fill="' + INK + '"/>' +
    rect(160, 48, 10, 64, '#f59e0b', INK, 1.4, 2) +
    rect(144, 112, 42, 8, '#cbd5e1', INK, 1.4, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bày thử sao cho công bằng?', 'how to make it fair?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral slate/ink/grey */
  var figA3 = card(
    rect(24, 28, 204, 132, '#f8fafc', LINE, 2, 10) +
    rect(26, 126, 200, 32, '#cbd5e1', null, 0, 4) +
    path('M26,126 H226', LINE, 2) +
    path('M114,68 V126 M132,68 V126', '#475569', 4) +
    path('M110,92 H118 M128,92 H136', INK, 3) +
    dot(123, 44, 6, '#e2e8f0', LINE) +
    rect(116, 52, 14, 16, '#94a3b8', INK, 1.3, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'tập sân cứng: con nói gì?', 'concrete yard: what to say?', INK),
    238
  );

  var altBeach = q('Bãi biển thoải cạn dài, ngư dân đi cà kheo tre bước ra vùng nước sâu đẩy lưới chữ V.', 'A gently sloping shallow beach with a fisher walking out on bamboo stilts pushing a V-net.');
  var altSandMud = q('Trái: chân kheo đứng trên cát chặt ít lún. Phải: cùng chân kheo lún sâu trong bùn mềm.', 'Left: stilts barely sink on firm sand. Right: the same stilts sink deeply in soft mud.');
  var altPad = q('Trái: đầu kheo nhỏ áp suất lớn nên lún sâu. Phải: đế rộng giảm áp suất nên lún ít hơn.', 'Left: narrow tips create high pressure and sink deep. Right: wide pads lower pressure and sink less.');
  var altStep = q('Trái: đứng hai chân kheo. Phải: nhấc một chân lên làm toàn bộ trọng lượng dồn sang chân còn lại.', 'Left: standing on two stilts. Right: lifting one leg shifts full weight onto the other.');
  var altBalance = q('Người đi cà kheo bước nhẹ liên tục giữa nước nông và chống cán lưới tre chạm đáy làm điểm tựa thứ ba.', 'A stilt walker stepping lightly in shallow water while bracing a net pole on the seabed as a third support.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-stilts',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất. Sáng sớm ở biển Nam Định, ngư dân đứng trên hai cây tre mảnh đẩy lưới bắt moi mà không cắm lút xuống cát nhờ đâu?',
      'An extension on Pressure. At dawn off Nam Dinh, how do fishers walk on two slender bamboo poles pushing nets without plunging into the seabed?'),
    terms: [
      q('áp lực', 'pressing force'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'contact area'),
      q('trọng lượng', 'weight'),
      q('cân bằng', 'balance'),
      q('điểm tựa', 'support point')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tin Tức Nam Định', verified: '2026-12-31', title: q('Đi cà kheo cào ngao ở Nam Định', 'Stilt clam raking in Nam Dinh (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=iKAyHbYh7h8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm thêm video đi cà kheo bắt moi ở Nam Định', 'Search: Nam Dinh Vietnam bamboo stilt fishing'), url: 'https://www.youtube.com/results?search_query=Nam+Dinh+Vietnam+bamboo+stilt+fishing' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm ở biển Hải Hậu, Nghĩa Hưng (Nam Định), có người đi giữa sóng mà mặt nước chỉ tới dưới bàn chân. Họ đứng trên hai cây tre cao, đẩy lưới xúc con moi. Cả người nặng dồn lên hai đầu tre nhỏ xíu, vậy mà vẫn bước đi được.',
          'At dawn off Hai Hau and Nghia Hung (Nam Dinh), fishers walk through waves with water below their feet. Standing on two tall bamboo poles pushing shrimp nets, their full weight rests on two narrow tips, yet they stride along.'),
        prompt: q('Theo con, điều nào giúp họ không cắm lút ngay xuống đáy biển?',
          'What mainly keeps them from plunging straight into the seabed?'),
        figure: { svg: figHook, alt: q('Ngư dân đứng trên hai cây cà kheo tre đẩy lưới chữ V giữa biển nông bên trái, khung dấu hỏi bên phải.', 'A fisher on two bamboo stilts pushing a V-net in shallow sea on the left, beside a question mark box on the right.') },
        options: [
          { text: q('Nước biển đẩy hai cây tre mảnh lên mạnh ngang trọng lượng cả người', 'Seawater buoys two thin bamboo poles up as hard as an adult’s weight') },
          { text: q('Bãi cát chặt chịu được áp suất lớn dưới hai đầu tre nhỏ', 'Packed seabed sand resists the high pressure under both tips') },
          { text: q('Cây tre càng cao thì lực đè xuống đáy biển càng nhẹ bớt đi', 'Taller bamboo poles press much more lightly down onto the seabed') }
        ],
        answer: 1,
        reveal: q('Đáy cát biển mịn và chặt chịu được áp suất lớn dưới hai đầu tre, còn lực đẩy của nước lên hai cây tre nhỏ không đáng kể so với người. Gặp vũng bùn nhão không chịu nổi áp suất đó, chân kheo sẽ lún ngay.',
          'Compact seabed sand resists the high pressure under both bamboo tips, whereas buoyant lift on thin poles is tiny beside a person’s weight. Hit soft mud that yields to that pressure, and the stilts sink right in.')
      },
      explore: {
        intro: q('Người mẫu ở trò 1 là giả sử: đứng trên hai chân kheo tre đầu vừa, đáy cát pha bùn, biển lặng. Đoán trước rồi mới thấy kết quả; chỉ tính lần đoán đầu.',
          'The sample walker in game 1 is supposed: standing on two medium-tipped bamboo stilts over sandy mud in calm sea. Guess first before seeing the result; only your first guess counts.'),
        widget: 'p8-stilts/lab',
        tasks: [
          { id: 'p8kh-t1', auto: true, text: q('Mở Chân kheo lún hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do the stilts sink more or less? Get 4 cases right on the first guess.') },
          { id: 'p8kh-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8kh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào làm chân kheo lún hơn, ít hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make stilts sink more, less or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đi kheo và điều gì quyết định độ lún?', 'Why use stilts, and what sets how deep they sink?'),
            items: [
              { svg: figBeach, alt: altBeach,
                text: q('Bãi biển thoải cạn nên tàu lớn không vào sát được; đi kheo giúp ra nước sâu mà không ngâm mình.', 'Shallow sloping shores block big boats; stilts let fishers wade deeper without soaking all morning.') },
              { svg: figSandMud, alt: altSandMud,
                text: q('**Áp suất** $p = F : S$: cát chặt chịu được áp suất lớn, còn bùn nhão không chịu nổi nên lún.', '**Pressure** $p = F / S$: compact sand withstands high pressure, while soft mud gives way and sinks.') },
              { svg: figPad, alt: altPad,
                text: q('Tăng **diện tích bị ép** bằng đế rộng thì áp suất giảm, đỡ lún; lực đẩy nước lên tre rất nhỏ.', 'Widening **contact area** lowers pressure and sinking; water’s buoyant lift on thin poles is tiny.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Kheo làm bằng tre đực già ngâm bùn, hong khói bếp; thường cao 1,5–2,5 m, giỏi 3–4 m, kỉ lục 4,8 m; đi 2–3 giờ vào ngày ít gió, biển lặng.', 'Stilts use cured old bamboo; usually 1.5–2.5 m tall, skilled 3–4 m, record 4.8 m; fishers work 2–3 hours on calm, light-wind days.') },
          { type: 'callout', kind: 'myth', text: q('Đế càng to càng tốt? Không. Đế quá lớn rất khó rút khỏi bùn nhão và dễ bị sóng biển đẩy mạnh hơn.', 'Is a bigger footpad always better? No. Oversized pads stick hard in mud and catch much stronger waves.') },
          {
            type: 'check',
            question: mc('p8kh-c1', 'explain',
              q('Giả sử trên cùng bãi bùn, bác Năm cả người lẫn mẻ moi nặng gấp đôi bác Tư. Muốn hai người lún như nhau thì đế kheo bác Năm phải ra sao?', 'Suppose on one mudflat, Uncle Nam with his catch weighs twice as much as Uncle Tu. For both to sink equally, what must Uncle Nam’s stilt pads be like?'),
            [
              [q('Diện tích gấp đôi đế của bác Tư, để áp suất xuống bùn bằng nhau', 'Twice the area of Uncle Tu’s, so the pressure on the mud is equal'),
                q('Lực gấp đôi chia cho diện tích gấp đôi thì áp suất không đổi.', 'Twice the force over twice the area leaves the pressure unchanged.'), true],
              [q('Diện tích bằng đế của bác Tư, vì cả hai đi trên cùng một bãi bùn', 'The same area as Uncle Tu’s, because both walk on the same mud'),
                q('Cùng diện tích mà lực gấp đôi thì áp suất của bác Năm có bằng bác Tư không?', 'With the same area but twice the force, is the pressure really equal?')],
              [q('Diện tích bằng nửa đế của bác Tư, cho bùn đỡ bám vào chân kheo', 'Half the area of Uncle Tu’s, so less mud sticks to the stilts'),
                q('Lực đã lớn hơn mà diện tích lại nhỏ đi thì áp suất tăng hay giảm?', 'If force grows while area shrinks, does pressure rise or fall?')],
              [q('Diện tích giữ nguyên, chỉ cần kheo cao gấp đôi để ép xuống nhẹ hơn', 'The same area, just twice as tall so the stilts press more lightly'),
                q('Kheo cao hơn có làm người và mẻ moi nhẹ đi không?', 'Do taller stilts make the person and the catch any lighter?')]
            ],
            q('Độ lún trên cùng một nền phụ thuộc áp suất $p = F : S$. Lực $F$ của bác Năm gấp đôi, nên diện tích $S$ cũng phải gấp đôi thì áp suất mới bằng của bác Tư.', 'On the same ground, sinking depends on pressure $p = F / S$. Uncle Nam’s force $F$ is doubled, so the area $S$ must double too for the pressure to match Uncle Tu’s.'),
            { svg: figC1, alt: q('Bác Tư và bác Năm cùng đi kheo trên bùn, bác Năm đeo thêm giỏ nặng; bên phải là khung dấu hỏi.', 'Uncle Tu and Uncle Nam on stilts in mud, Uncle Nam carrying a heavy basket; right is a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Lúc bước đi và cách giữ thăng bằng trên kheo', 'Stepping forward and keeping balance on stilts'),
            items: [
              { svg: figStep, alt: altStep,
                text: q('Nhấc một chân kheo lên, cả **trọng lượng** dồn vào chân còn lại nên áp suất tăng gấp đôi.', 'Lifting one stilt shifts all **weight** onto the other leg, doubling pressure under that tip.') },
              { svg: figBalance, alt: altBalance,
                text: q('Người đi luôn bước nhẹ giữ chân dưới thân; cán lưới chạm đáy là **điểm tựa** thứ ba, nước cản đổ.', 'Walkers step lightly to stay **balanced**; the net pole adds a third **support point**, and water slows tipping.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đứng thật im thì dễ giữ thăng bằng hơn? Không. Đứng im trên hai điểm nhỏ lệch một chút là ngã; kheo càng cao càng khó.', 'Is standing still easier? No. Freezing on two tiny points tips at the slightest lean; taller stilts are harder still.') },
          {
            type: 'check',
            question: mc('p8kh-c2', 'real-world',
              q('Giả sử một người đứng chờ trên kheo giữa nước lặng, lưới đã để trên bờ. Cách nào giúp họ khó ngã nhất?',
                'Suppose someone waits on stilts in calm shallow water with their net left ashore. Which way keeps them from falling best?'),
              [
                [q('Đứng thật im, khép hai chân kheo sát nhau để giữ người thẳng', 'Stand completely still with both stilt poles pressed close together'),
                  q('Đứng bất động trên hai điểm sát nhau có dễ chỉnh lại khi thân hơi nghiêng không?', 'When both tips are close and still, can you recover easily from a slight lean?')],
                [q('Nhấc hẳn một chân kheo lên khỏi đáy biển cho đỡ mỏi chân', 'Lift one stilt completely off the seabed to rest that leg'),
                  q('Chỉ còn một điểm chạm đáy thì giữ thăng bằng dễ hơn hay khó hơn nhiều?', 'Is balancing on a single point easier or much harder?')],
                [q('Bước nhẹ liên tục tại chỗ và chống thêm một cây sào xuống đáy', 'Keep stepping lightly in place while bracing a pole on the seabed'),
                  q('Bước nhẹ đưa chân về dưới thân và cây sào tạo thêm điểm tựa thứ ba rất vững.', 'Light steps keep legs under the body and a pole adds a sturdy third support point.'), true],
                [q('Giơ cả hai tay thật cao và cầm thêm một vật nặng trên đầu', 'Raise both arms high while holding a heavy object overhead'),
                  q('Đưa khối nặng lên cao khiến người vững hơn hay dễ nghiêng đổ hơn?', 'Does raising heavy weight overhead make a person steadier or tippier?')]
              ],
              q('Trên hai đầu kheo nhỏ, bước nhẹ tại chỗ giúp đưa chân về dưới thân liên tục, còn chống thêm cây sào chạm đáy tạo điểm tựa thứ ba nên khó ngã nhất.',
                'On two small tips, light steps keep the stilts under the body, while bracing an extra pole on the seabed creates a third support point for steady balance.'),
              { svg: figC2, alt: q('Người đứng chờ trên đôi cà kheo giữa nước biển lặng bên trái, khung dấu hỏi bên phải.', 'A person waiting on stilts in calm shallow water on the left, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tự làm và tập kheo cao; muốn thử kheo thấp phải có người lớn đỡ, đội mũ và tập trên nền mềm; không lội biển một mình.', 'Never build or try tall stilts yourself; low stilts need an adult holding you, a helmet and soft ground; never wade into the sea alone.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung hình tóm tắt người đi cà kheo và bốn ý chính về áp suất cùng thăng bằng.', 'Two summary scenes of stilt fishing with four key ideas on pressure and balance.') },
        keyPoints: [
          { svg: figSandMud, alt: altSandMud, text: q('Cát chặt chịu được áp suất lớn; bùn mềm không chịu nổi nên lún.', 'Firm sand withstands high pressure; soft mud yields and sinks.') },
          { svg: figPad, alt: altPad, text: q('Đế rộng giúp giảm áp suất, nhưng đế quá to khó rút khỏi bùn.', 'Wider pads cut pressure, yet oversized ones stick in mud.') },
          { svg: figStep, alt: altStep, text: q('Nhấc một chân kheo lên làm áp suất chân kia tăng gấp đôi.', 'Lifting one stilt doubles pressure under the resting leg.') },
          { svg: figBalance, alt: altBalance, text: q('Bước nhẹ liên tục và chống cán lưới giúp giữ thăng bằng.', 'Light continuous steps and a braced net pole keep balance.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Mở rộng trực tiếp bài Áp suất: p = F : S giải thích vì sao đầu tre nhỏ lún trong bùn và đế rộng giúp đỡ lún.', 'Extends Pressure directly: p = F / S explains why narrow tips sink in mud and wider pads reduce sinking.') },
          { lesson: 'p8-buoyancy', note: q('Nối với bài Lực đẩy Archimedes: hai cây tre mảnh chiếm chỗ rất ít nước nên lực đẩy nước không đáng kể so với người.', 'Links to Buoyancy: two thin poles displace little water, so buoyant force is tiny beside a person’s weight.') }
        ]
      },
      practice: {
        questions: [
          mc('p8kh-p1', 'connect',
            q('Nối với bài Áp suất. Miếng đế gỗ làm rộng chỗ tiếp xúc để đỡ lún. Trong ba vật trên hình, vật nào dùng đúng cùng cách ấy?',
              'Link to Pressure. A wooden footpad widens contact area to reduce sinking. Which of the three items shown uses that exact same method?'),
            [
              [q('Mũi đinh nhọn và lưỡi dao mài vì cả hai đều gọn nhẹ', 'The sharp nail and knife blade because both are slim and light'),
                q('Mũi đinh và lưỡi dao làm nhỏ hay làm rộng diện tích bị ép?', 'Do a nail tip and knife edge shrink or widen the contact area?')],
              [q('Chỉ có tấm ván lót dưới chân ghế đặt trên bãi cát mềm', 'Only the wide flat board placed under chair legs on soft sand'),
                q('Tấm ván tăng diện tích bị ép xuống cát để giảm áp suất, giống miếng đế gỗ.', 'The board widens contact area on sand to lower pressure, just like a footpad.'), true],
              [q('Chỉ có lưỡi dao mài vì mặt hông dao phẳng và rất dài', 'Only the sharpened knife blade because its side is flat and long'),
                q('Khi cắt, phần nào của lưỡi dao ép trực tiếp lên thức ăn?', 'When cutting, which part of the knife actually presses into the food?')],
              [q('Cả ba vật đều dùng cùng cách là giảm áp suất xuống nền', 'All three items use the same method of lowering pressure'),
                q('Đinh nhọn và dao sắc cần áp suất thật lớn hay thật nhỏ để cắm và cắt dễ?', 'Do sharp nails and knives need very high or very low pressure to work?')]
            ],
            q('Tấm ván lót dưới chân ghế tăng diện tích bị ép trên cát để giảm áp suất, giống miếng đế gỗ. Mũi đinh và lưỡi dao làm ngược lại: thu nhỏ diện tích để tăng áp suất.',
              'A board under chair legs widens contact area on sand to cut pressure, just like a footpad. A nail tip and knife blade do the opposite, shrinking area to boost pressure.'),
            { svg: figP1, alt: q('Ba hình so sánh: tấm ván lót chân ghế, mũi đinh nhọn và lưỡi dao mài, hỏi vật nào tăng diện tích tiếp xúc.', 'Three items: a board under chair legs, a sharp nail tip and a knife blade, asking which widens contact area.') }),
          mc('p8kh-p2', 'find-error',
            q('Giả sử bạn Hà nói: “Đổi kheo 1,4 m sang kheo 2,6 m, vẫn đầu tre ấy, thì đáy biển bị ép mạnh hơn nhiều vì người ở cao hơn.” Câu đó sai ở đâu?',
              'Suppose Ha says: “Switching from 1.4 m to 2.6 m stilts with the same tip presses the seabed much harder because you are higher.” What is wrong?'),
            [
              [q('Kheo càng cao thì trọng lượng người giảm dần nên áp suất nhỏ đi', 'Taller stilts reduce a person’s weight, so pressure gets smaller'),
                q('Đứng cao hơn một chút có làm trọng lượng của người nhẹ đi không?', 'Does standing a bit higher make a person weigh less?')],
              [q('Kheo cao hơn luôn làm tăng diện tích đầu tre chạm xuống cát', 'Taller stilts always enlarge the bamboo tip area touching the sand'),
                q('Đề đã nêu rõ vẫn dùng đúng kích cỡ đầu tre ấy mà.', 'The prompt clearly states the tip size stays the same.')],
              [q('Áp suất dưới đáy chỉ phụ thuộc chiều cao kheo chứ không do người', 'Seabed pressure depends only on stilt height and not on the walker'),
                q('Thứ đè xuống đáy mạnh nhất là trọng lượng của người hay chiều cao cây tre?', 'What presses hardest on the seabed: the walker’s weight or the pole height?')],
              [q('Chiều cao kheo làm khó giữ thăng bằng; áp suất hầu như không đổi', 'Extra height makes balance harder; tip pressure barely changes'),
                q('Trọng lượng tăng rất ít và diện tích đầu tre giữ nguyên nên áp suất gần như vẫn thế.', 'Weight barely changes and tip area stays equal, so seabed pressure stays nearly the same.'), true]
            ],
            q('Áp suất phụ thuộc vào áp lực F và diện tích bị ép S. Đổi sang kheo 2,6 m chỉ thêm ít khối lượng tre còn đầu tre vẫn vậy, nên áp suất hầu như không đổi; cái khó hơn là giữ thăng bằng.',
              'Pressure depends on force F and contact area S. Moving to 2.6 m stilts adds very little bamboo weight while keeping the same tip, so pressure barely changes; only balancing gets harder.'),
            { svg: figP2, alt: q('Hai đôi cà kheo cùng cỡ đầu tre, một đôi thấp và một đôi cao hơn ở bên trái, khung dấu hỏi bên phải.', 'Two pairs of stilts with equal tips, one shorter and one taller on the left, beside a question mark box.') }),
          mc('p8kh-p3', 'what-if',
            q('Giả sử đang đi thì một chân kheo mắc lại không rút lên được, người đi cứ cố rướn cả người ra trước. Chuyện gì dễ xảy ra và nên làm gì?',
              'Suppose one stilt gets stuck fast in mud and the walker keeps leaning hard forward. What will likely happen, and what should they do?'),
            [
              [q('Càng rướn mạnh thì chân kheo càng tự bật thẳng lên khỏi bùn', 'Leaning harder makes the stuck stilt pop straight out of the mud'),
                q('Khi đầu kheo bị giữ chặt dưới đáy mà thân trên nghiêng quá xa, thân người sẽ đi đâu?', 'If the tip stays pinned below while the torso leans far out, where does the body go?')],
              [q('Người sẽ đứng vững hơn vì thân ngả ra trước đỡ cho chân sau', 'The walker gets steadier because leaning forward supports the back leg'),
                q('Đẩy thân ra khỏi phía trên điểm tựa có giúp giữ thăng bằng không?', 'Does pushing your body far past the support point help balance?')],
              [q('Dễ ngã sấp về trước; cần dừng rướn, chống cán lưới và lắc nhẹ kheo', 'They may pitch forward; stop leaning, brace the net pole and wiggle free'),
                q('Dừng rướn và chống cán lưới tạo điểm tựa vững để lắc nhẹ rút chân kheo ra an toàn.', 'Stopping the lean and bracing the net pole lets them rock the stilt free safely.'), true],
              [q('Nên nhấc nốt chân còn lại lên cao để cả hai chân cùng thoát bùn', 'Lift the other stilt high so both legs break free at once'),
                q('Nhấc nốt chân đang đỡ mình thì còn điểm tựa nào giữ người khỏi đổ?', 'If you lift the only free supporting leg, what holds you up?')]
            ],
            q('Chân kheo bị kẹt giữ chặt ở dưới nên rướn mạnh ra trước sẽ làm mất thăng bằng và ngã sấp. Cần dừng rướn, chống cán lưới xuống đáy làm điểm tựa rồi lắc nhẹ rút kheo lên.',
              'A stuck stilt pins the bottom down, so leaning hard forward tips the walker face-first. Stop leaning, brace the net pole on the seabed, and gently rock the stilt free.'),
            { svg: figP3, alt: q('Một chân kheo lún sâu trong bùn, mũi tên chỉ hướng người rướn mạnh ra trước bên trái, khung dấu hỏi bên phải.', 'One stilt stuck in mud with a forward-lean arrow on the left, beside a question mark box on the right.') }),
          {
            id: 'p8kh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử người cùng kheo và lưới nặng 600 N; mỗi đầu kheo có miếng đế diện tích 0,0030 m². Lúc bước, một chân nhấc hẳn lên. Áp suất dưới chân còn lại là bao nhiêu kPa?',
              'Suppose a walker with stilts and net weighs 600 N, and each footpad has area 0.0030 m². Mid-step, one leg lifts completely. What is the pressure under the resting leg in kPa?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: lực 600 N, mỗi đế 0,0030 m², một chân chạm đáy lúc bước, đổi sang kPa và ô dấu hỏi.', 'Four supposed data tiles: 600 N force, 0.0030 m² per pad, one leg down mid-step, convert to kPa, plus a question mark.') },
            answer: 200, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 100, feedback: q('Con đang chia cho diện tích cả hai đế; lúc bước chỉ còn một chân chạm đáy thôi.', 'You divided by both footpads; mid-step only one leg touches the seabed.') },
              { value: 1.8, feedback: q('Con đang lấy áp lực nhân với diện tích; hãy xem lại công thức áp suất p = F : S.', 'You multiplied force by area; check the pressure formula p = F / S.') },
              { value: 200000, feedback: q('Con đã tính đúng ra đơn vị Pa, giờ đổi sang kPa bằng cách chia cho 1 000 nhé.', 'That value is in Pa; convert to kPa by dividing by 1 000.') }
            ],
            wrongFeedback: q('Lấy toàn bộ trọng lượng chia cho diện tích của đúng một miếng đế, rồi đổi từ Pa sang kPa.', 'Divide the full weight by the area of just one footpad, then convert Pa to kPa.'),
            hint: q('Lúc nhấc một chân, áp lực 600 N dồn vào một đế 0,0030 m². Tính ra Pa rồi chia 1 000.', 'With one leg up, 600 N presses on one 0.0030 m² pad. Find Pa, then divide by 1 000.'),
            explain: q('Khi một chân nhấc hẳn lên, cả 600 N dồn xuống một miếng đế 0,0030 m². Áp suất là p = 600 : 0,0030 = 200 000 Pa = 200 kPa.',
              'With one leg lifted, all 600 N rests on one 0.0030 m² footpad. Pressure is p = 600 / 0.0030 = 200 000 Pa = 200 kPa.')
          },
          {
            id: 'p8kh-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp năm việc của một buổi đi cà kheo bắt moi theo đúng thứ tự từ sáng sớm tới khi về bờ.',
              'Put these five steps of a stilt-fishing trip in order from early morning to returning ashore.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Xem gió và sóng lúc sáng sớm xem biển có lặng không', 'Check early-morning wind and waves to confirm a calm sea') },
              { text: q('Buộc hai cây kheo vào ống chân ở trên bờ', 'Tie both bamboo stilts to the shins on shore') },
              { text: q('Đứng lên có người đỡ ở chỗ nước nông', 'Stand up with a helper in shallow water') },
              { text: q('Đẩy lưới đi dọc bờ để xúc con moi', 'Push the net along the shore to scoop tiny shrimp') },
              { text: q('Gỡ kheo rồi trút mẻ moi vào rổ', 'Untie the stilts and empty the shrimp into a basket') }
            ],
            wrongFeedback: q('Với mỗi việc, con tự hỏi phải làm xong việc nào ngay trước đó thì mới thực hiện tiếp được?', 'For each step, ask which step must finish right before the next one is safe.'),
            hint: q('Lần theo hành trình từ lúc kiểm tra thời tiết cho tới khi lên bờ cất đồ.', 'Trace the trip from checking weather through returning ashore.'),
            explain: q('Ngư dân xem gió sóng trước cho an toàn, rồi buộc kheo, đứng lên có người đỡ ở nước nông, đẩy lưới dọc bờ bắt moi, cuối cùng lên bờ gỡ kheo trút moi vào rổ.',
              'Fishers check wind and waves first, strap on the stilts, stand up with help in shallow water, push the net along shore, and finally untie the stilts and empty the catch.')
          },
          mc('p8kh-p6', 'real-world',
            q('Bảng ghi bốn đôi kheo giả sử cho cùng một người: mỗi đế (cm²) và chiều cao bàn đạp (m). Đáy bùn cần đế từ 50 cm², nước sâu 1,2 m. Chọn đôi nào?',
              'The table lists four supposed stilt pairs: pad area (cm²) and footrest height (m). Soft mud needs at least 50 cm², water is 1.2 m deep. Which pair fits?'),
            [
              [q('Đôi A vì bàn đạp cao hơn mặt nước nên chân không bị ướt', 'Pair A because the footrest sits above water so feet stay dry'),
                q('Đôi A đủ cao, nhưng diện tích mỗi đế 12 cm² có đạt ít nhất 50 cm² không?', 'Pair A is tall enough, yet does a 12 cm² pad reach at least 50 cm²?')],
              [q('Đôi B vì có đế 60 cm² đủ rộng và bàn đạp cao 1,6 m trên nước', 'Pair B because 60 cm² pads are wide enough and 1.6 m sits above water'),
                q('Đôi B thỏa cả hai điều kiện: đế 60 cm² rộng hơn 50 cm² và bàn đạp 1,6 m cao hơn 1,2 m.', 'Pair B meets both rules: 60 cm² exceeds 50 cm² and 1.6 m is above 1.2 m.'), true],
              [q('Đôi C vì diện tích mỗi đế rộng nên bước qua bùn mềm êm', 'Pair C because its wide pads step across soft mud smoothly'),
                q('Đế đôi C đủ rộng, nhưng bàn đạp cao 0,7 m có cao hơn mực nước 1,2 m không?', 'Pair C has wide pads, yet is a 0.7 m footrest above 1.2 m water?')],
              [q('Đôi D vì cả đế và chiều cao đều gọn nhẹ dễ mang vác', 'Pair D because small pads and short height make it light to carry'),
                q('Đôi D vừa có đế 10 cm² nhỏ hơn 50 cm² vừa có bàn đạp 0,8 m thấp hơn 1,2 m.', 'Pair D fails both rules: 10 cm² is under 50 cm² and 0.8 m is below 1.2 m.')]
            ],
            q('Cần đạt đồng thời đế từ 50 cm² trở lên và bàn đạp cao hơn 1,2 m. Đôi A đế quá nhỏ (12 cm²), đôi C quá thấp (0,7 m), đôi D hỏng cả hai; chỉ đôi B đạt đủ.',
              'Both rules must hold: pads of at least 50 cm² and footrests above 1.2 m. Pair A’s pads are too small (12 cm²), Pair C is too low (0.7 m), and Pair D fails both; only Pair B qualifies.'),
            { svg: figP6, alt: q('Bảng bốn đôi kheo giả sử: A 12 cm² và 1,6 m; B 60 cm² và 1,6 m; C 60 cm² và 0,7 m; D 10 cm² và 0,8 m.', 'Table of four supposed stilt pairs: A 12 cm², 1.6 m; B 60 cm², 1.6 m; C 60 cm², 0.7 m; D 10 cm², 0.8 m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về bãi cửa sông, thí nghiệm với bút chì trên bột ẩm và lời khuyên cho bạn định tập kheo trên sân cứng.',
          'Three supposed situations about a river mouth, a pencil test on damp flour, and advising a friend on hard concrete.'),
        questions: [
          mc('p8kh-a1', 'real-world',
              q('Giả sử chú thợ ảnh dựng máy trên giá ba chân ở bãi cát mềm. Một chân cứ lún dần nên ảnh bị nghiêng. Chú nên làm gì?', 'Suppose a photographer sets a camera on a tripod on soft sand. One leg keeps sinking, so the photos tilt. What should the photographer do?'),
            [
              [q('Vót nhọn cả ba đầu chân, để cả ba cùng cắm xuống cát thật nhanh', 'Sharpen all three tips so that every leg digs into the sand quickly'),
                q('Đầu nhọn hơn thì áp suất lên cát tăng hay giảm?', 'Do sharper tips raise or lower the pressure on the sand?')],
              [q('Treo thêm túi đá nặng vào giữa giá, để máy đứng đầm và hết lún', 'Hang a heavy bag of stones in the middle so it stands firm and stops sinking'),
                q('Thêm sức nặng mà đầu chân vẫn nhỏ như cũ thì cát bị ép mạnh hơn hay nhẹ hơn?', 'With more weight on the same small tips, is the sand pressed harder or less?')],
              [q('Kéo dài riêng chân bị lún ra, còn chỗ chạm cát thì cứ để như cũ', 'Just extend the sinking leg and leave its contact with the sand unchanged'),
                q('Chỉnh thẳng được một lúc, nhưng chỗ chạm cát chưa đổi thì chân ấy có lún tiếp không?', 'It looks level for a while, but with the same contact, will that leg keep sinking?')],
              [q('Kê dưới mỗi chân một miếng gỗ phẳng cùng cỡ, rồi chỉnh thẳng', 'Put an equal flat piece of wood under each leg, then level it again'),
                q('Miếng gỗ trải lực ra diện tích rộng nên cát đỡ được cả ba chân.', 'The wood spreads the force over a wide area, so the sand can hold all three legs.'), true]
            ],
            q('Cát mềm chỉ chịu được áp suất nhỏ. Miếng gỗ phẳng làm tăng diện tích bị ép nên áp suất giảm, chân máy thôi lún. Kê cả ba chân cùng cỡ thì máy giữ được thăng bằng.', 'Soft sand can bear only a small pressure. Flat wood increases the contact area, so pressure drops and the legs stop sinking. Equal pads under all three legs keep the camera level.'),
            { svg: figA1, alt: q('Máy ảnh trên giá ba chân ở bãi cát, một chân lún sâu nên máy nghiêng; bên phải là khung dấu hỏi.', 'A camera on a tripod on sand, tilted because one leg has sunk deep; right is a question mark box.') }),
          mc('p8kh-a2', 'real-world',
            q('Giả sử con muốn kiểm xem đế rộng có giúp đỡ lún không bằng hai cây bút chì, hai miếng bìa và một khay bột ẩm. Bày thử thế nào cho công bằng?',
              'Suppose you test whether a wider base sinks less using two pencils, two cardboard pieces and a tray of damp flour. How do you make it fair?'),
            [
              [q('Chỉ đổi cỡ miếng bìa; giữ nguyên lực ấn, độ dày bột và dựng thẳng', 'Change only cardboard size; keep push force, flour depth and angle equal'),
                q('Đổi đúng diện tích tiếp xúc và giữ mọi yếu tố khác như nhau mới thấy rõ tác dụng của đế.', 'Changing only contact area while holding everything else equal isolates the base’s effect.'), true],
              [q('Ấn thật mạnh cây có bìa to để xem miếng bìa có bị gãy trong bột không', 'Press much harder on the wide-base pencil to see if the cardboard bends'),
                q('Nếu hai cây chịu lực ấn khác nhau, ta còn biết độ lún khác là do đế hay do lực không?', 'If both pencils get different forces, can you tell whether base size or force caused the change?')],
              [q('Dựng cây đầu nhỏ ở chỗ bột khô cứng, còn cây có bìa to ở chỗ bột ướt nhão', 'Place the narrow tip on dry packed flour and the wide base on wet soft flour'),
                q('Đổi luôn độ mềm của bột thì có còn so sánh công bằng hai cỡ đế được nữa không?', 'Changing how soft the flour is spoils a fair comparison between the two bases.')],
              [q('Để một cây dựng thẳng đứng, cây kia nghiêng hẳn sang một bên khi ấn xuống', 'Hold one pencil straight upright and tilt the other sideways while pressing'),
                q('Giữ góc nghiêng khác nhau sẽ làm hướng lực và vết lún thay đổi theo.', 'Tilting one pencil changes both force direction and how the dent forms.')]
            ],
            q('Để kiểm chứng công bằng vai trò của diện tích bị ép, con chỉ đổi kích thước miếng bìa lót dưới chân bút, còn lực ấn, độ ẩm độ dày bột và tư thế dựng thẳng phải giữ giống hệt nhau.',
              'For a fair test of contact area, change only the cardboard base size under the pencil while keeping pressing force, flour moisture and depth, and upright hold identical.'),
            { svg: figA2, alt: q('Hai cây bút chì dựng trên khay bột ẩm, một cây lót miếng bìa bên trái, khung dấu hỏi bên phải.', 'Two pencils over a tray of damp flour, one with a cardboard base on the left, beside a question mark box.') }),
          {
            id: 'p8kh-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con định buộc hai cây tre 2 m vào chân, tập đi ngay trên sân xi măng cho “giống chú ở biển”. Con nói gì với bạn?',
              'Your friend plans to tie two 2 m bamboo poles to their legs and practice on a concrete yard to imitate sea fishers. What do you tell them?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ người định buộc hai cây tre cao tập trên sân xi măng bên trái, khung dấu hỏi bên phải.', 'A neutral frame showing someone planning to tie tall bamboo poles on concrete on the left, beside a question mark box.') },
            points: [
              q('Sân xi măng cứng không có nước đỡ, ngã từ độ cao 2 m rất đau và nguy hiểm.', 'Hard concrete has no water cushion; falling from 2 m hurts badly and is unsafe.'),
              q('Ngư dân tập khoảng 1 tháng, có người đỡ và nâng dần từ kheo thấp lên cao.', 'Fishers train about 1 month with helpers, raising stilt height gradually.'),
              q('Dưới nước có nước cản đổ và đỡ khi ngã; không nên tự buộc kheo cao tập.', 'Water slows and cushions falls; never strap on tall stilts to practice alone.')
            ],
            model: q('Đừng buộc tre 2 m tập trên sân xi măng nhé! Nền cứng không có nước đỡ, ngã xuống rất đau và dễ chấn thương. Các chú ở biển cũng phải tập cả tháng, có người đỡ và lên dần từ kheo thấp đấy.',
              'Do not tie 2 m poles on concrete! Hard ground has no water cushion, so a fall hurts badly and risks injury. Even sea fishers train for about a month with helpers, starting low.'),
            explain: q('Câu trả lời tốt nêu được sân xi măng cứng ngã rất đau vì không có nước đỡ, và ngư dân phải tập khoảng một tháng có người đỡ rồi mới nâng dần độ cao.',
              'A strong answer notes hard concrete causes painful falls without water cushioning, and sea fishers train for about a month with helpers while raising height gradually.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không đi kheo): đổ lớp cát ẩm vào một khay nhỏ, dựng thẳng một cây bút chì rồi đặt nhẹ lên đầu bút một cuốn vở có tay người lớn giữ; đo độ sâu vết lún. Lặp lại với một đồng xu lót dưới chân bút, vẽ hai vết và viết 2 câu so sánh.',
          'At-home task (no stilt walking): fill a small tray with damp sand, stand a pencil upright, gently rest a notebook on top while an adult steadies it, and measure the dent. Repeat with a coin under the pencil tip, sketch both dents, and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'p8kh-r1', front: q('Vì sao cùng một người nhưng đi trên cát chặt không lún mà gặp bùn mềm lại lún sâu?', 'Why does the same walker stay steady on firm sand yet sink in soft mud?'),
            back: q('Áp suất dưới đầu kheo như nhau, nhưng cát chặt chịu được áp suất lớn còn bùn mềm thì không.', 'Pressure under the tips is the same, but compact sand withstands it while soft mud gives way.') },
          { id: 'p8kh-r2', front: q('Gắn đế rộng hơn vào đầu kheo giúp gì, và vì sao không làm đế quá to?', 'How does a wider footpad help, and why not make it huge?'),
            back: q('Đế rộng tăng diện tích bị ép để giảm áp suất; nhưng đế quá to khó rút khỏi bùn và bị sóng đẩy mạnh.', 'A wider pad enlarges contact area to cut pressure, but an oversized one sticks in mud and catches waves.') },
          { id: 'p8kh-r3', front: q('Khi người đi kheo nhấc hẳn một chân lên để bước, áp suất dưới chân còn lại đổi ra sao?', 'When a stilt walker lifts one leg to step, how does pressure under the other leg change?'),
            back: q('Toàn bộ trọng lượng dồn vào một đầu kheo nên diện tích chịu lực giảm một nửa, áp suất tăng gấp đôi.', 'All weight shifts to one tip, halving contact area and doubling pressure.') },
          { id: 'p8kh-r4', front: q('Người đi kheo giữ thăng bằng bằng những cách nào?', 'How do stilt walkers keep their balance?'),
            back: q('Họ bước nhẹ liên tục để đưa chân về dưới thân, chống cán lưới xuống đáy làm điểm tựa thứ ba và chỉ đi khi biển lặng.', 'They step lightly to keep legs under their body, brace the net pole as a third point, and go out only in calm seas.') },
          { id: 'p8kh-r5', front: q('Vì sao tập đi cà kheo trên sân cứng nguy hiểm hơn dưới nước nông?', 'Why is practicing stilts on hard ground riskier than in shallow water?'),
            back: q('Sân cứng không có nước cản đổ và không đỡ lực ngã, nên ngã từ kheo cao xuống rất đau và dễ chấn thương.', 'Hard ground has no water to slow or cushion a fall, making falls from tall stilts far more painful and risky.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

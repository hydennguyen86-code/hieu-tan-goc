/* Lesson: p8-basket-boat — Thuyền thúng: cái rổ tre đầy khe hở sao chở được người trên biển? /
 * Basket boat: how can a woven bamboo basket carry people at sea?:
 * bãi biển Phú Yên có những chiếc thúng tròn to đan bằng nan tre giống rổ rửa rau, nhưng chở được
 * nhiều người ra tới tàu lớn mà lòng thúng vẫn khô; nan tre chỉ giữ hình và chịu lực, thợ trét
 * hai lớp phân bò tươi bịt khe nan, phơi khô, rồi quét hai lớp dầu rái để chống thấm (nên gọi là
 * thúng chai); nước đẩy lên lực đẩy Archimedes F_A = d · V bằng trọng lượng phần nước bị phần chìm
 * chiếm chỗ; lòng thúng rỗng và kín nên chìm ít đã chiếm chỗ rất nhiều nước, tính cả khoảng rỗng
 * thì khối lượng riêng trung bình nhỏ hơn nước nhiều; chở thêm người thì thúng chìm thêm tới khi
 * F_A bằng tổng trọng lượng, giới hạn là mép thúng; nước rỉ vào làm tổng trọng lượng tăng và chìm
 * dần, phải tát nước về bờ trét lại; hình tròn đáy rộng khó lật hơn, dễ xoay nhưng đi thẳng chậm,
 * ngồi thấp và chia đều hai bên thì vững hơn; số thật: đường kính 70 cm tới 3 m, vành buộc 9 thanh
 * tre, làm khoảng một tuần, lớp chống thấm bền 4–5 năm; nước biển mặn nặng hơn nước ngọt một chút
 * nên cùng tải thúng chìm nông hơn một chút; an toàn: không tự lên thúng, không nghịch thúng úp,
 * đi phải có người lớn chèo quen, mặc áo phao và tránh biển động (bài mở rộng phần Lực đẩy
 * Archimedes, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-tt-why: p8tt-c1 p8tt-p1 p8tt-p2 p8tt-p3 p8tt-a1
 * - p8-tt-act: p8tt-c2 p8tt-p4 p8tt-p5 p8tt-p6 p8tt-a2 p8tt-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Tuổi Trẻ 11/8/2024,
 *   https://tuoitre.vn/lang-nghe-thung-chai-voi-tuyet-chieu-chong-tham-bang-phan-bo-20240811153209823.htm
 *   [trích]: đan mê thúng, ép xuống hố đất, trét hai lớp phân bò, quét hai lớp dầu rái; lớp chống
 *   thấm chịu nước biển 4–5 năm; khó lật, dễ xoay.
 * - Nhân Dân 23/6/2023, https://nhandan.vn/thung-chai-ra-bien-post758983.html [trích]: tre 1 tới
 *   1,5 năm; phân bò khô gặp nước nở ra trám khe; dầu rái phủ ngoài; thúng nhỏ đi từ bờ ra thuyền,
 *   thúng to đi câu mực.
 * - Công Thương 17/5/2024,
 *   https://congthuong.vn/doc-dao-thung-chai-tret-phan-bo-o-phu-yen-xuat-khau-5-chau-320740.html
 *   [trích]: đường kính 70 cm tới 3 m; vành 9 thanh tre; khoảng một tuần một chiếc.
 * - VTV 12/12/2018, https://vtv.vn/co-gi-hay/lang-thung-chai-khong-lo-20181212134839139.htm
 *   [trích]: phủ phân bò rồi dầu rái khép kín kẽ nan.
 * - VTV4, https://www.youtube.com/watch?v=1UUEsSv8hys [xem]: các công đoạn làm thúng chai ở Phú
 *   Yên; thúng đưa người từ bờ ra tàu lớn.
 * - Kiến thức chung: lực đẩy Archimedes F_A = d · V, tre khô nhẹ hơn nước, ngồi thấp vững hơn.
 *
 * Quy ước số liệu: hai thúng và bao cát 40 kg ở p8tt-c1, tình huống nước ngập mắt cá ở p8tt-c2,
 * thúng hẹp nửa bề ngang ở p8tt-p3, bài toán thúng 60 kg chở lưới 90 kg chìm tối đa 25 cm (20 lít
 * mỗi 1 cm) ở p8tt-p4, bảng bốn thúng A–D ở p8tt-p6 (thành 12, 34, 32, 14 cm; rỉ 2, 9, 2, 8 lít/giờ;
 * ngưỡng ít nhất 26 cm và không quá 3 lít/giờ để tránh trùng số với p4), thúng đọng mưa nửa thành
 * ở p8tt-a1, thí nghiệm hai bát nhựa ở p8tt-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-basket-boat/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    basketBoat = D.basketBoat, seaBox = D.seaBox;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SEA_DARK = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', SEA = '#7dd3fc', RESIN = '#92400e', BAMBOO = '#eab308';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kg|lít|giờ|năm|tuần|câu|lớp|thanh|người|viên|thúng|bát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|kg|litres?|hours?|years?|weeks?|cases?|layers?|strips?|people|coins?|boats?|bowls?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: woven basket boat carrying person out to big ship + ? ---------- */
  var figHook = (function () {
    var b = seaBox(16, 20, 174, 148, 0.56, { ship: true });
    return card(
      b.svg +
      basketBoat(84, b.waterY, 86, 48, { sink: 0.44, person: true, paddle: true }) +
      go(196, 94, 226, 94, SEA_DARK, 5) +
      rect(234, 28, 148, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(308, 110, '?', RED, 40) +
      lab(100, 202, 'rổ tre kín', 'sealed basket', BLUE) +
      lab(296, 202, 'sao nổi được?', 'how it floats?', RED),
      238
    );
  })();

  /* ---------- learning part 1: sealing layers, hollow buoyancy, load & rim limit ---------- */
  var figSeal = card(
    rect(16, 22, 168, 148, '#fefce8', AMBER, 2, 10) +
    basketBoat(100, 112, 92, 52, { sink: 0.5, unsealed: true }) +
    go(190, 94, 214, 94, RESIN, 4.5) +
    rect(216, 22, 168, 148, '#fffbeb', RESIN, 2, 10) +
    basketBoat(300, 112, 92, 52, { sink: 0.5 }) +
    lab(100, 212, 'nan tre hở', 'open strips', AMBER) +
    lab(296, 212, 'đã trét kín', 'sealed coat', RESIN),
    252
  );

  var figFloat = (function () {
    var b = seaBox(16, 22, 368, 148, 0.54);
    return card(
      b.svg +
      basketBoat(200, b.waterY, 134, 62, { sink: 0.45 }) +
      go(164, b.waterY + 46, 164, b.waterY + 8, GREEN, 5) +
      go(236, b.waterY + 46, 236, b.waterY + 8, GREEN, 5) +
      lab(200, 212, 'lòng rỗng kín: F_A = d · V', 'sealed hollow: F_A = d · V', BLUE),
      252
    );
  })();

  var figLoad = (function () {
    var b1 = seaBox(16, 22, 168, 148, 0.54);
    var b2 = seaBox(216, 22, 168, 148, 0.54);
    return card(
      b1.svg + basketBoat(100, b1.waterY, 92, 50, { sink: 0.36, person: true }) +
      b2.svg + basketBoat(300, b2.waterY, 92, 50, { sink: 0.72, person: true, fish: true }) +
      lab(104, 212, 'nhẹ: nổi cao', 'light: high', GREEN) +
      lab(296, 212, 'nặng: chìm sâu', 'heavier: deep', RED),
      252
    );
  })();

  /* ---------- learning part 2: leak risk, round shape & sitting low ---------- */
  var figLeak = (function () {
    var b = seaBox(16, 22, 368, 148, 0.52);
    return card(
      b.svg +
      basketBoat(200, b.waterY, 134, 60, { sink: 0.74, waterIn: true, flake: true }) +
      go(200, 38, 200, 74, RED, 4.5) +
      lab(200, 212, 'nước rỉ làm thúng nặng dần', 'leaking water adds weight', RED),
      252
    );
  })();

  var figRound = (function () {
    var b = seaBox(16, 22, 368, 148, 0.56);
    return card(
      b.svg +
      basketBoat(200, b.waterY, 146, 56, { sink: 0.42, person: true, paddle: true }) +
      lab(200, 212, 'đáy rộng, ngồi thấp, cân', 'wide base, sit low, even', GREEN),
      252
    );
  })();

  /* ---------- summary map ---------- */
  var figSummary = (function () {
    var b1 = seaBox(16, 18, 168, 108, 0.56);
    var b2 = seaBox(216, 18, 168, 108, 0.56);
    return card(
      b1.svg + basketBoat(100, b1.waterY, 82, 42, { sink: 0.42 }) +
      b2.svg + basketBoat(300, b2.waterY, 82, 42, { sink: 0.45, person: true, paddle: true }) +
      path('M200,140 V266', '#cbd5e1', 2) +
      lab(104, 168, 'trét kín khe', 'sealed weave', RESIN) +
      lab(296, 168, 'lòng rỗng nổi', 'hollow floats', BLUE) +
      lab(104, 228, 'mép là mốc', 'rim is limit', RED) +
      lab(300, 228, 'ngồi thấp', 'sit low', GREEN),
      274
    );
  })();

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  var figC1 = (function () {
    var b = seaBox(16, 38, 214, 128, 0.54);
    return card(
      lab(122, 28, 'nặng 1 500 N', 'weight 1,500 N', INK) +
      b.svg + basketBoat(122, b.waterY, 114, 52, { sink: 0.6, person: true }) +
      rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(314, 108, '?', RED, 38) +
      lab(200, 208, 'nước đẩy lên bao nhiêu?', 'how strong is the push?', BLUE),
      248
    );
  })();

  var figC2 = (function () {
    var b = seaBox(16, 22, 214, 144, 0.54);
    return card(
      b.svg +
      basketBoat(122, b.waterY, 118, 56, { sink: 0.65, person: true, fish: true, waterIn: true }) +
      rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(314, 106, '?', RED, 38) +
      lab(200, 208, 'nước rỉ ngập chân: làm gì?', 'water ankle-deep: act?', BLUE),
      248
    );
  })();

  /* figP1 (connect): clay ball vs clay hollow bowl on neutral white frame + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 96, 198, 62, SEA, null, 0, 6) +
    path('M24,96 H222', SEA_DARK, 2) +
    dot(74, 142, 14, RESIN, INK) +
    '<path d="M132,88 C134,116 196,116 198,88 Z" fill="' + RESIN + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M138,88 C140,104 190,104 192,88 Z" fill="#fef9c3"/>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'giống thuyền thúng ở đâu?', 'how is it like the boat?', BLUE),
    248
  );

  var figP2 = (function () {
    var b = seaBox(16, 38, 214, 128, 0.54);
    return card(
      lab(122, 28, 'chở ba người', 'three aboard', BLUE) +
      b.svg +
      basketBoat(122, b.waterY, 114, 52, { sink: 0.7, person: true, people: [-30, -4, 22] }) +
      rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(314, 108, '?', RED, 38) +
      lab(200, 208, 'bạn Bin nhầm chỗ nào?', 'where is Bin wrong?', RED),
      248
    );
  })();

  var figP3 = (function () {
    var b = seaBox(16, 38, 214, 128, 0.54);
    return card(
      lab(124, 28, 'hẹp nửa ngang', 'half as wide', RED) +
      b.svg +
      basketBoat(122, b.waterY, 114, 52, { sink: 0.5, person: true, narrow: true }) +
      rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(314, 108, '?', RED, 38) +
      lab(200, 208, 'chuyện gì dễ xảy ra?', 'what easily happens?', RED),
      248
    );
  })();

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SEA_DARK, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'thúng: 60 kg', 'boat: 60 kg', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'lưới: 90 kg', 'nets: 90 kg', GREEN) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1 cm: 20 lít', '1 cm: 20 L', SLATE) +
    rect(206, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'tối đa 25 cm', 'max 25 cm', AMBER) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'chở thêm tối đa mấy kg?', 'max extra load in kg?', RED),
    274
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed boats A-D, ALL rows neutral white, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '12 cm', '2 lít', '2 L'],
      ['B', '34 cm', '9 lít', '9 L'],
      ['C', '32 cm', '2 lít', '2 L'],
      ['D', '14 cm', '8 lít', '8 L']
    ];
    var s = lab(48, 28, 'Thúng', 'Boat', INK) +
      lab(168, 28, 'Thành nổi', 'Freeboard', BLUE) +
      lab(320, 28, 'Rỉ / giờ', 'Leak / h', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 66 * i;
      s += rect(4, y0, 392, 62, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow" data-boat="' + r[0] + '"') +
        same(48, y0 + 38, r[0], INK) +
        same(168, y0 + 38, r[1], INK) +
        lab(320, y0 + 26, r[2], r[3], INK);
    });
    return card(s + lab(200, 354, 'chọn chiếc thúng nào?', 'which boat is safe?', BLUE), 394);
  })();

  var figA1 = (function () {
    var b = seaBox(16, 22, 214, 144, 0.54);
    return card(
      b.svg +
      basketBoat(122, b.waterY, 118, 56, { sink: 0.7, person: true, fish: true }) +
      rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(314, 106, '?', RED, 38) +
      lab(200, 204, 'không cân, sao biết đủ?', 'no scale: when to stop?', BLUE),
      244
    );
  })();

  var figA2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 96, 198, 62, SEA, null, 0, 6) +
    path('M24,96 H222', SEA_DARK, 2) +
    '<path d="M40,78 C42,114 96,114 98,78 Z" fill="#fef3c7" stroke="' + LINE + '" stroke-width="2"/>' +
    '<path d="M114,78 C118,114 206,114 210,78 Z" fill="#fef3c7" stroke="' + LINE + '" stroke-width="2"/>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'đổi gì và giữ gì cho đều?', 'what to change and keep?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — bamboo kitchen basket vs basket boat + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    '<path d="M42,84 C44,126 106,126 108,84 Z" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="2"/>' +
    path('M56,92 V114 M74,92 V118 M92,92 V114 M48,104 H102', SLATE, 1.4, ' stroke-dasharray="3 3"') +
    '<path d="M132,84 C134,126 208,126 210,84 Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2"/>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'sao rổ ướt mà thúng khô?', 'why basket wets, boat dry?', INK),
    234
  );

  var altSeal = q('Bên trái là mê tre đan còn hở khe; bên phải đã trét phân bò và quét dầu rái kín nước.', 'Left: woven bamboo with open gaps; right: sealed with cow dung and resin oil.');
  var altFloat = q('Thuyền thúng rỗng kín nổi trên biển, hai mũi tên xanh chỉ lực đẩy Archimedes hướng lên.', 'A sealed hollow basket boat floating on the sea with green upward buoyant-force arrows.');
  var altLoad = q('Bên trái thúng nhẹ nổi cao; bên phải thêm tải nên thúng chìm sâu gần mép hơn.', 'Left: lightly loaded boat rides high; right: heavier load makes it sit deeper.');
  var altLeak = q('Thúng bị rỉ nước vào lòng khiến trọng lượng tăng và mép thúng tụt gần sát mặt biển.', 'A leaking boat taking in water grows heavier and sinks closer to the rim.');
  var altRound = q('Thuyền thúng tròn đáy rộng, người mặc áo phao ngồi thấp và giữ mái dầm cân bằng.', 'A wide round basket boat with a person in a life jacket sitting low with a paddle.');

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
    id: 'p8-basket-boat',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Lực đẩy Archimedes. Thúng đan bằng nan tre giống cái rổ rửa rau, sao vẫn đưa được người ra tàu lớn mà lòng khô ráo?',
      'An extension on Archimedes’ force. Woven from bamboo strips like a kitchen basket, how does a basket boat carry people dryly out to ships?'),
    terms: [
      q('thuyền thúng (thúng chai)', 'basket boat'),
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('thể tích phần chìm', 'submerged volume'),
      q('trọng lượng', 'weight'),
      q('trọng lượng riêng', 'specific weight'),
      q('khối lượng riêng', 'density'),
      q('cân bằng', 'balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-31', title: q('Nghề làm thuyền thúng ở Phú Yên', 'Making basket boats in Phu Yen (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=1UUEsSv8hys' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video thuyền thúng Việt Nam (tiếng Anh)', 'Search: Vietnamese bamboo basket boat (thung chai)'), url: 'https://www.youtube.com/results?search_query=Vietnamese+bamboo+basket+boat+thung+chai' }
    ],
    steps: {
      hook: {
        scenario: q('Bãi biển Phú Yên có những cái **thúng** tròn to úp trên cát. Nhìn gần thấy rõ nan tre đan như cái rổ rửa rau. Rổ nhúng nước thì nước ùa vào ngay, vậy mà thúng này đưa mấy người ra tới tàu lớn, lòng vẫn khô.',
          'On Phu Yen beaches sit huge round **basket boats** upside down on the sand. Up close you see woven bamboo strips like a kitchen colander, yet they ferry people dryly out to ships.'),
        prompt: q('Theo con, điều gì biến cái rổ nan tre thành chiếc thuyền thúng chở được người?',
          'What turns a woven bamboo basket into a boat that can carry people at sea?'),
        figure: { svg: figHook, alt: q('Thuyền thúng tròn chở người mặc áo phao chèo ra tàu lớn xa bờ, mũi tên chỉ sang khung dấu hỏi.', 'A round basket boat carrying a person in a life jacket toward a distant ship, pointing to a question mark box.') },
        options: [
          { text: q('Người thợ đan nan tre thật khít tay là nước biển tự động không lọt qua được', 'Weaving the bamboo strips tightly alone stops seawater from passing through') },
          { text: q('Lớp trét kín và dầu rái bịt khe nan, giữ lòng rỗng chiếm chỗ nhiều nước', 'Sealing coats block all gaps so the hollow hull displaces plenty of water') },
          { text: q('Thân tre khô vốn nhẹ hơn nước nên ghép càng nhiều tre càng chở vô hạn', 'Dry bamboo is lighter than water so extra bamboo carries unlimited weight') }
        ],
        answer: 1,
        reveal: q('Đan khít mấy vẫn còn kẽ hở nhỏ để nước len vào, còn tre khô dù nhẹ cũng không tự chở nổi nhiều người. Thợ phải trét kín khe nan rồi quét dầu rái, tạo lòng rỗng kín chiếm chỗ nhiều nước để lực đẩy nâng cả thúng lẫn người.',
          'Even tight weaving leaves tiny gaps, and bamboo alone cannot carry several people. Makers seal the gaps with cow dung and resin oil so the dry hollow displaces plenty of water to lift boat and passengers.')
      },
      explore: {
        intro: q('Thúng mẫu ở trò 1 là giả sử: kín nước, đang chở một người lớn, cuộn lưới ướt và ít nước đọng trên biển lặng. Đoán trước rồi mới thấy kết quả; chỉ tính lần đoán đầu.',
          'The sample boat in game 1 is supposed: sealed, carrying one adult, a wet net coil and a little bilge water on calm sea. Guess first before seeing the result; only your first guess counts.'),
        widget: 'p8-basket-boat/lab',
        tasks: [
          { id: 'p8tt-t1', auto: true, text: q('Mở Thúng chìm sâu hơn hay nông hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the boat sit deeper or higher? Get 4 cases right on the first guess.') },
          { id: 'p8tt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8tt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào làm thúng chìm sâu hơn, nông hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the boat sit deeper, higher or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Làm kín thế nào và vì sao thúng nổi chở được người?', 'How is it sealed and why can it float with people?'),
            items: [
              { svg: figSeal, alt: altSeal,
                text: q('Nan tre chỉ giữ hình; thợ trét hai lớp phân bò tươi, phơi khô rồi quét hai lớp dầu rái kín khe.', 'Bamboo holds shape; makers coat two cow-dung layers, dry them, then brush two resin-oil coats.') },
              { svg: figFloat, alt: altFloat,
                text: q('Lòng thúng rỗng kín chiếm chỗ nhiều nước, tạo **lực đẩy Archimedes** $F_A = d \\cdot V$ nâng thúng lên.', 'The sealed hollow displaces much water, creating **Archimedes’ buoyant force** $F_A = d \\cdot V$.') },
              { svg: figLoad, alt: altLoad,
                text: q('Chở thêm người thì thúng chìm thêm tới khi $F_A$ lại **cân bằng** tổng **trọng lượng**; giới hạn là mép thúng.', 'Adding load sinks it until $F_A$ **balances** total **weight** again; the rim is the limit.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thúng chai Phú Yên rộng khoảng 70 cm tới 3 m, vành buộc 9 thanh tre, làm chừng một tuần; lớp chống thấm chịu nước biển khoảng 4–5 năm.', 'Phu Yen basket boats span 70 cm to 3 m, have a 9-strip bamboo rim, take about a week to make, and stay waterproof for 4–5 years.') },
          { type: 'callout', kind: 'myth', text: q('Thúng nổi vì không khí bên trong hút nó lên? Không. Chính nước bên dưới đẩy lên nhờ thể tích phần chìm chiếm chỗ nước.', 'Does air inside pull the boat upward? No. Water below pushes up because the submerged hollow displaces water.') },
          {
            type: 'check',
            question: mc('p8tt-c1', 'explain',
              q('Giả sử thúng, người và đồ nặng tất cả 1 500 N, đang nổi đứng yên trên biển lặng. Nước đẩy thúng lên bằng một lực bao nhiêu?', 'Suppose the boat, person and gear weigh 1,500 N in total, floating still on a calm sea. How strong is the upward push of the water?'),
            [
              [q('Lớn hơn 1 500 N, vì thắng được trọng lượng thì thúng mới nổi', 'More than 1,500 N, because it must beat the weight to float'),
                q('Nếu lực đẩy lớn hơn trọng lượng thì thúng có đứng yên không, hay còn trồi lên nữa?', 'If the push beat the weight, would the boat stay still or keep rising?')],
              [q('Đúng bằng 1 500 N, vì thúng đang đứng yên, không lên không xuống', 'Exactly 1,500 N, because the boat is still, neither rising nor sinking'),
                q('Hai lực ngược chiều và bằng nhau nên thúng giữ nguyên độ chìm.', 'Two equal, opposite forces keep the boat at the same depth.'), true],
              [q('Nhỏ hơn 1 500 N, vì chỉ một phần thúng nằm dưới mặt nước', 'Less than 1,500 N, because only part of the boat is underwater'),
                q('Nếu lực đẩy nhỏ hơn trọng lượng thì thúng đứng yên hay còn chìm thêm?', 'If the push were smaller than the weight, would the boat stay still or sink more?')]
            ],
            q('Vật nổi đứng yên thì lực đẩy Archimedes bằng trọng lượng, ở đây là 1 500 N. Lực đẩy chỉ lớn hơn trọng lượng trong lúc vật đang trồi lên, chẳng hạn khi vừa bớt đồ ra.', 'For a still, floating object, the buoyant force equals the weight, here 1,500 N. It is larger only while the object is rising, such as just after cargo is removed.'),
            { svg: figC1, alt: q('Thúng chở một người nổi trên biển lặng ở bên trái, khung dấu hỏi ở bên phải.', 'A boat with one person floating on a calm sea on the left, a question mark box on the right.') })
          },
          {
            type: 'chain',
            title: q('Khi bị rỉ nước và khi ngồi trên thúng cần biết gì?', 'What happens when it leaks, and how should people sit?'),
            items: [
              { svg: figLeak, alt: altLeak,
                text: q('Nước rỉ vào làm tổng trọng lượng tăng dần, thúng chìm dần; phải tát nước và về bờ trét lại.', 'Leaking water raises total weight so the boat sinks; you must bail out and reseal ashore.') },
              { svg: figRound, alt: altRound,
                text: q('Đáy rộng hình tròn khó lật, dễ xoay nhưng đi thẳng chậm; ngồi thấp và đều hai bên thì vững hơn.', 'Its wide round hull resists tipping and turns easily, yet goes straight slowly; sit low and balanced.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nước biển mặn nặng hơn nước ngọt một chút nên cùng tải trọng, thuyền thúng nổi trên biển chìm nông hơn ở ao nước ngọt một chút.', 'Salty seawater is slightly heavier than fresh water, so with the same load a basket boat sits slightly higher at sea than in a freshwater pond.') },
          {
            type: 'check',
            question: mc('p8tt-c2', 'real-world',
              q('Giả sử đang ở gần bờ thì thấy nước rỉ vào lòng thúng ngập mắt cá, trên thúng có hai người lớn và một thùng cá nặng. Nên làm gì?',
                'Suppose near shore water leaks ankle-deep inside a boat holding two adults and a heavy fish crate. What should they do?'),
              [
                [q('Vừa tát nước vừa chèo vào bờ, bớt đồ nặng nếu cần', 'Bail water while paddling to shore, lightening heavy gear if needed'),
                  q('Tát nước giảm sức nặng và chèo ngay vào bờ giữ mép thúng không bị nước tràn qua.', 'Bailing cuts extra weight and heading ashore keeps water from spilling over the rim.'), true],
                [q('Dùng dao khoét thêm lỗ ở đáy cho nước tự chảy bớt ra ngoài', 'Cut another hole in the bottom so the water drains back out'),
                  q('Đáy thúng đang nằm thấp hơn mặt biển. Khoét thêm lỗ thì nước chảy ra hay ùa vào mạnh hơn?', 'The bottom sits below sea level. Will another hole let water out, or rush more sea water in?')],
                [q('Đứng cả hai người dậy về một bên cho nước dồn lại dễ múc', 'Have both people stand up on one side to pool the water'),
                  q('Đứng dậy và dồn sang một bên làm mép thúng bên đó nâng cao lên hay nghiêng sát mặt nước?', 'Standing and crowding one side lifts that rim higher, or tips it closer to the sea?')],
                [q('Cứ ngồi yên chờ một lúc để nước trong lòng thúng tự rút xuống', 'Sit still and wait for the water inside the boat to drain away'),
                  q('Lòng thúng đang ngập nước rỉ vào liên tục. Ngồi chờ không tát thì mực nước trong thúng tăng hay giảm?', 'With water leaking in below sea level, will waiting without bailing lower or raise water inside?')]
              ],
              q('Nước rỉ vào làm tổng trọng lượng tăng dần và kéo mép thúng sát mặt biển. Cách an toàn là vừa tát nước giảm tải, vừa chèo ngay về bờ và bớt đồ nặng nếu cần.',
                'Leaking water keeps adding weight and pulls the rim closer to the sea. The safe move is to bail water, paddle straight ashore and lighten heavy gear if needed.'),
              { svg: figC2, alt: q('Thuyền thúng có nước đọng dưới chân cùng người và thùng cá bên trái, khung dấu hỏi bên phải.', 'A basket boat with bilge water, people and a fish crate on the left, beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'myth', text: q('Thúng to hơn thì luôn an toàn? Không. Nếu chở quá tải, rỉ nước hoặc đứng lệch một bên, nước vẫn có thể tràn qua mép.', 'Is a bigger basket boat always safe? No. Overloading, leaks or standing on one side can still let water spill over the rim.') },
          { type: 'callout', kind: 'warning', text: q('Không tự lên thúng, không nghịch thúng úp trên bãi; đi thúng phải có người lớn chèo quen, mặc áo phao và không đi khi biển động.', 'Never climb into boats or play under upturned ones; ride only with an experienced adult, wear a life jacket and avoid rough seas.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung hình tóm tắt thuyền thúng trét kín nổi trên biển và bốn ý chính.', 'Two summary scenes of a sealed basket boat floating at sea with four key points.') },
        keyPoints: [
          { svg: figSeal, alt: altSeal, text: q('Trét phân bò và quét dầu rái bịt khe nan giữ lòng thúng khô.', 'Cow dung and resin oil seal gaps to keep the hull dry.') },
          { svg: figFloat, alt: altFloat, text: q('Lòng rỗng kín chiếm chỗ nhiều nước tạo lực đẩy Archimedes nâng tải.', 'The sealed hollow displaces much water for buoyant lift.') },
          { svg: figLoad, alt: altLoad, text: q('Chở thêm tải thì chìm sâu hơn; giới hạn an toàn là mép thúng.', 'Heavier loads sit deeper; the rim sets the safe limit.') },
          { svg: figRound, alt: altRound, text: q('Tát nước rỉ kịp thời, ngồi thấp cân đều và mặc áo phao.', 'Bail leaks promptly, sit low and balanced, wear life jackets.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Mở rộng trực tiếp bài Lực đẩy Archimedes: F_A = d · V giải thích vì sao lòng rỗng kín giúp thúng chở nặng và chìm thêm khi tăng tải.', 'Extends Archimedes’ buoyant force: F_A = d · V explains why a sealed hollow carries loads and sits deeper as load grows.') },
          { lesson: 'p8-density', note: q('Nối với bài Khối lượng riêng: tính cả khoảng không khí rỗng bên trong, khối lượng riêng trung bình của thúng nhỏ hơn nước rất nhiều.', 'Links to Density: including the air space inside, the boat’s average density is far lower than water.') }
        ]
      },
      practice: {
        questions: [
          mc('p8tt-p1', 'connect',
            q('Nối với bài Khối lượng riêng. Một cục đất sét nặn đặc thả xuống nước thì chìm, nhưng nặn lại thành cái bát kín thì nổi. Điều này giống thuyền thúng ở điểm nào?',
              'Link to Density. A solid lump of clay sinks in water, yet shaped into a sealed hollow bowl it floats. How is this like a basket boat?'),
            [
              [q('Khi nặn thành bát thì khối lượng đất sét giảm đi một nửa nên nhẹ hơn nước', 'Shaping it into a bowl cuts the clay’s mass in half so it weighs less'),
                q('Vẫn đúng cục đất sét đó, chỉ đổi hình dáng từ đặc sang rỗng thì khối lượng đất sét có đổi không?', 'It is the exact same lump of clay—does reshaping it from solid to hollow change its mass?')],
              [q('Đất sét nặn thành bát thì hút không khí trên trời kéo cả cái bát bay lên', 'Shaping clay into a bowl lets overhead air pull the whole bowl upward'),
                q('Lực đẩy nâng chiếc bát lên đến từ không khí hút phía trên hay từ nước đẩy phía dưới?', 'Does upward lift come from air pulling above, or from water pushing below?')],
              [q('Nặn rỗng kín giúp đẩy ra nhiều nước hơn, hạ khối lượng riêng chung xuống', 'Shaping a sealed hollow pushes aside much water, lowering overall density'),
                q('Khoảng rỗng kín tăng thể tích chiếm chỗ nước nên lực đẩy đủ nâng vật, giống lòng rỗng của thúng.', 'The sealed hollow raises displaced water volume so buoyant force holds it up, just like a basket boat.'), true],
              [q('Đất sét gặp nước sẽ nở thành chất nhẹ hơn nước giống như thanh tre khô', 'Clay swells in water into a material lighter than water like dry bamboo'),
                q('Nếu đất sét tự biến thành chất nhẹ hơn nước thì cục đất sét đặc thả xuống sao lại chìm?', 'If clay itself turned lighter than water, why did the solid lump of clay sink?')]
            ],
            q('Cùng một lượng đất sét nhưng khi nặn thành bát rỗng kín, vật chiếm chỗ nhiều nước hơn hẳn nên khối lượng riêng trung bình nhỏ hơn nước và nổi được — giống hệt lòng rỗng kín của thuyền thúng.',
              'The same clay shaped into a sealed hollow bowl displaces far more water, lowering its average density below water so it floats—just like a sealed basket boat.'),
            { svg: figP1, alt: q('Khung trắng vẽ cục đất sét đặc chìm dưới đáy và bát đất sét rỗng nổi trên mặt nước bên trái, khung dấu hỏi bên phải.', 'A white frame showing a solid clay lump on the bottom and a hollow clay bowl floating on the left, beside a question mark box.') }),
          mc('p8tt-p2', 'find-error',
            q('Bạn Bin nói: “Thúng chở ba người chìm sâu hơn lúc chở một người, tức là nước đẩy nó yếu hơn.” Bạn Bin nhầm ở đâu?',
              'Bin says: “A boat with three people sits deeper than with one person, so the water pushes up on it less.” Where is Bin wrong?'),
            [
              [q('Thúng chở ba người phải nổi cao hơn lúc chở một người nên Bin nhìn ngược', 'A boat with three people must ride higher than with one person, so Bin got it backward'),
                q('Khi thêm người lên thúng thì tổng trọng lượng tăng, thúng sẽ nổi cao hơn hay chìm sâu hơn?', 'When more people climb aboard, total weight grows—does the boat ride higher or sit deeper?')],
              [q('Nước biển luôn đẩy mọi chiếc thúng bằng đúng một lực cố định không đổi', 'Seawater always pushes every basket boat upward with one fixed force'),
                q('Nếu lực đẩy không đổi thì khi thêm người nặng hơn, làm sao thúng vẫn nổi cân bằng được?', 'If buoyant force never changed, how could the boat stay balanced when weight triples?')],
              [q('Lực đẩy chỉ phụ thuộc màu dầu rái quét ngoài thúng chứ không phụ thuộc độ chìm', 'Buoyant force depends only on resin colour, not on submerged depth'),
                q('Nhớ lại công thức F_A = d · V: khi thể tích phần chìm V tăng thì F_A đổi thế nào?', 'Recall F_A = d · V: when submerged volume V increases, how does F_A change?')],
              [q('Chìm sâu hơn thì chiếm chỗ nhiều nước hơn nên lực đẩy Archimedes mạnh hơn', 'Sitting deeper displaces more water, so Archimedes’ buoyant lift is stronger'),
                q('Phần chìm lớn hơn làm V tăng, nên F_A mạnh hơn để nâng đủ cả ba người.', 'Greater submerged volume increases V, so F_A grows stronger to support all three people.'), true]
            ],
            q('Khi chở ba người, tổng trọng lượng lớn hơn nên thúng phải chìm sâu hơn. Chìm sâu hơn nghĩa là chiếm chỗ nhiều nước hơn (V lớn hơn), nên lực đẩy Archimedes mạnh hơn chứ không yếu đi.',
              'With three people, total weight is greater so the boat sits deeper. Sitting deeper displaces more water (larger V), making buoyant force stronger, not weaker.'),
            { svg: figP2, alt: q('Thuyền thúng chìm sâu khi chở ba người bên trái và khung dấu hỏi bên phải.', 'A basket boat sitting deep with three people on the left, beside a question mark box on the right.') }),
          mc('p8tt-p3', 'what-if',
            q('Giả sử giữ nguyên khối lượng thúng và người nhưng làm chiếc thúng hẹp lại còn nửa bề ngang mà thành không cao thêm. Chuyện gì dễ xảy ra?',
              'Suppose boat and passenger mass stay the same, yet the boat is made half as wide without taller sides. What easily happens?'),
            [
              [q('Thúng nổi cao hơn hẳn vì mặt đáy nhỏ đỡ bị nước níu xuống', 'The boat rides much higher because a smaller base faces less drag'),
                q('Trọng lượng không đổi nên thúng vẫn cần chiếm chỗ cùng lượng nước. Đáy hẹp lại thì phải chìm nông hay sâu hơn?', 'Weight is unchanged, so it still needs the same displaced water volume. With a narrower base, must it sit higher or deeper?')],
              [q('Thúng phải chìm sâu hơn nhiều để chiếm đủ nước, dễ tràn mép và dễ nghiêng', 'It must sit much deeper for enough lift, risking rim spills and tipping'),
                q('Đáy hẹp nên muốn chiếm đủ thể tích nước phải chìm sâu sát mép, lại kém vững khi sóng xô.', 'A narrow hull must sink much deeper for the same volume, bringing the rim near water and reducing stability.'), true],
              [q('Độ chìm giữ nguyên như cũ vì khối lượng người và thúng không hề đổi', 'Submerged depth stays identical since boat and passenger mass did not change'),
                q('Cùng thể tích nước cần chiếm chỗ: một cái cốc hẹp và một cái bát rộng thì cái nào phải ngập sâu hơn?', 'For equal displaced water volume, does a narrow cup or a wide bowl have to sink deeper?')],
              [q('Thúng sẽ tự đứng thẳng vững vàng trên sóng lớn và chạy nhanh như tàu máy', 'It stays completely upright in big waves and moves as fast as a motorboat'),
                q('Thúng hẹp lại mà vẫn chở người cao bên trên thì vững hơn hay dễ nghiêng hơn?', 'Does making a boat narrower with people aboard make it steadier or tippier?')]
            ],
            q('Trọng lượng không đổi nên thúng vẫn cần chiếm chỗ đúng lượng nước cũ. Khi bề ngang thu hẹp còn một nửa mà thành không cao thêm, thúng phải chìm sâu hơn nhiều nên nước dễ tràn mép và dễ nghiêng hơn.',
              'Unchanged weight still requires the same displaced water volume. Half the width with no taller walls forces it to sit far deeper, risking water over the rim and tipping.'),
            { svg: figP3, alt: q('Chiếc thúng hẹp còn nửa bề ngang nổi trên biển bên trái, khung dấu hỏi bên phải.', 'A basket boat half as wide on the sea on the left, beside a question mark box on the right.') }),
          {
            id: 'p8tt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thúng 60 kg, thành thẳng; chìm thêm 1 cm chiếm 20 lít nước (mỗi lít 1 kg), tối đa chìm 25 cm. Đã có lưới 90 kg, chở thêm tối đa mấy kg?',
              'Suppose a 60 kg vertical-sided boat displaces 20 litres (1 kg each) per 1 cm submerged, max depth 25 cm. With 90 kg of nets aboard, what max extra load in kg can it carry?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: thúng 60 kg, lưới 90 kg, mỗi 1 cm chiếm 20 lít, tối đa 25 cm và ô dấu hỏi chở thêm tối đa mấy kg.', 'Four supposed data tiles: boat 60 kg, nets 90 kg, 1 cm displaces 20 L, max 25 cm, plus a question mark asking max extra kg.') },
            answer: 350, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 500, feedback: q('500 kg là tổng sức nâng tối đa ở mức chìm 25 cm. Con đã trừ khối lượng thúng và lưới chưa?', '500 kg is total lift at 25 cm depth. Did you subtract the boat and nets?') },
              { value: 440, feedback: q('Con đã trừ 60 kg của thúng nhưng quên trừ thêm 90 kg lưới đang để sẵn trên thúng rồi.', 'You subtracted the 60 kg boat, yet forgot the 90 kg of nets already aboard.') },
              { value: 410, feedback: q('Con đã trừ 90 kg lưới nhưng quên trừ thêm 60 kg của chính chiếc thúng rồi.', 'You subtracted the 90 kg of nets, yet forgot the 60 kg mass of the boat itself.') }
            ],
            wrongFeedback: q('Ở độ chìm tối đa 25 cm, thúng chiếm chỗ bao nhiêu lít nước, và trên thúng đã sẵn có những khối lượng nào?', 'At the 25 cm depth limit, how many litres of water are displaced, and what masses are already aboard?'),
            hint: q('Tính tổng khối lượng nước chiếm chỗ ở mức 25 cm trước, rồi trừ phần của thúng và lưới.', 'Find total displaced water mass at 25 cm first, then subtract boat and nets.'),
            explain: q('Chìm 25 cm chiếm chỗ 25 · 20 = 500 lít nước, nâng tối đa 500 kg. Trừ thúng 60 kg và lưới 90 kg, còn chở thêm tối đa 500 − 60 − 90 = 350 kg.',
              'At 25 cm depth it displaces 25 · 20 = 500 litres, supporting 500 kg total. Subtracting the 60 kg boat and 90 kg nets leaves 500 − 60 − 90 = 350 kg.')
          },
          {
            id: 'p8tt-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc sau theo đúng thứ tự làm ra một chiếc thuyền thúng.',
              'Put these five steps in the right order for making a basket boat.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Chẻ tre vót thành các nan mỏng đều nhau', 'Split bamboo and shave into even thin strips') },
              { text: q('Đan các nan tre thành tấm mê phẳng', 'Weave the bamboo strips into a flat mat') },
              { text: q('Ép tấm mê xuống hố tròn cho cong thành lòng thúng', 'Press the mat into a round pit to curve the hull') },
              { text: q('Buộc vành tre dày quanh miệng thúng cho cứng', 'Bind a thick bamboo rim around the boat mouth') },
              { text: q('Quét dầu rái lên lớp trét phân bò đã phơi khô', 'Brush resin oil over the dried cow-dung sealing coat') }
            ],
            wrongFeedback: q('Với mỗi việc, con tự hỏi phải có sẵn cái gì từ việc ngay trước đó thì thợ mới làm tiếp được?', 'For each step, ask what must already be finished right before the maker can do this step.'),
            hint: q('Lần theo chiếc thúng từ cây tre ban đầu cho tới lớp chống thấm ngoài cùng.', 'Follow the boat from raw bamboo through to its final waterproof coat.'),
            explain: q('Thợ chẻ tre vót nan trước rồi mới đan thành tấm mê phẳng. Sau đó ép mê xuống hố tròn cho cong, buộc vành quanh miệng, rồi trét kín và quét dầu rái lên lớp trét đã khô.',
              'Makers split strips first and weave a flat mat, then press it in a round pit to curve, bind the rim, and finally brush resin oil over the dried sealing coat.')
          },
          mc('p8tt-p6', 'real-world',
            q('Bảng ghi bốn thúng giả sử khi chở đủ người: thành nổi trên nước (cm) và rỉ mỗi giờ (lít). Cần thành nổi từ 26 cm trở lên và rỉ tối đa 3 lít/giờ. Chọn chiếc nào?',
              'The table lists four supposed loaded boats: freeboard above water (cm) and leak per hour (litres). You need at least 26 cm freeboard and at most 3 litres per hour leak. Which boat?'),
            [
              [q('Thúng A, vì nước rỉ chỉ 2 lít mỗi giờ là rất ít', 'Boat A, because a 2-litre-per-hour leak is very small'),
                q('Thúng A rỉ ít, nhưng nhìn cột thành nổi 12 cm xem có đạt mức ít nhất 26 cm không?', 'Boat A leaks little, yet check its 12 cm freeboard—does it meet at least 26 cm?')],
              [q('Thúng B, vì thành còn cao tới 34 cm là cao nhất bảng', 'Boat B, because its 34 cm freeboard is the highest in the table'),
                q('Thúng B thành cao, nhưng lượng nước rỉ 9 lít mỗi giờ so với giới hạn 3 lít thì sao?', 'Boat B has high freeboard, yet how does 9 litres per hour compare with the 3-litre limit?')],
              [q('Thúng C, vì thành 32 cm và rỉ 2 lít mỗi giờ đều đạt', 'Boat C: 32 cm freeboard and 2 litres/h meet both rules'),
                q('Thúng C thoả cả hai điều kiện: 32 cm lớn hơn 26 cm và 2 lít mỗi giờ nhỏ hơn 3 lít.', 'Boat C meets both rules: 32 cm exceeds 26 cm and 2 litres per hour stays under 3 litres.'), true],
              [q('Thúng D, vì thành 14 cm vẫn chưa bị nước biển tràn vào ngay', 'Boat D, because 14 cm freeboard is not yet underwater'),
                q('Thúng D vừa thấp hơn 26 cm vừa rỉ tới 8 lít mỗi giờ nên không đạt cả hai yêu cầu.', 'Boat D fails both rules: 14 cm is below 26 cm and 8 litres per hour exceeds 3 litres.')]
            ],
            q('Cần đạt đồng thời thành cao từ 26 cm trở lên và nước rỉ tối đa 3 lít mỗi giờ. Thúng A quá thấp (12 cm), thúng B rỉ nhiều (9 lít/giờ), thúng D hỏng cả hai; chỉ thúng C đạt đủ.',
              'Both rules must hold: at least 26 cm freeboard and at most 3 litres/h leak. Boat A sits too low (12 cm), Boat B leaks too fast (9 L/h), and Boat D fails both; only Boat C qualifies.'),
            { svg: figP6, alt: q('Bảng bốn thúng giả sử: A 12 cm và 2 lít; B 34 cm và 9 lít; C 32 cm và 2 lít; D 14 cm và 8 lít.', 'Table of four supposed boats: A 12 cm, 2 L; B 34 cm, 9 L; C 32 cm, 2 L; D 14 cm, 8 L.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về thúng đọng mưa trên bãi, thí nghiệm với hai bát nhựa và câu hỏi của em nhỏ. Các tình huống đều là giả sử.',
          'Three situations about a rain-filled boat, a plastic-bowl test and a younger sibling’s question. All situations are made up.'),
        questions: [
          mc('p8tt-a1', 'real-world',
              q('Giả sử một bác chài hay chở quá nặng mà ngoài bãi không có cân. Bác làm dấu thế nào để biết lúc phải ngừng chất đồ?', 'Suppose a fisher often overloads the boat and has no scale on the beach. What mark shows when to stop loading?'),
            [
              [q('Kẻ một vạch ngoài thành, dưới mép một quãng; nước chạm vạch thì ngừng', 'Paint a line outside, some way below the rim; stop when water touches it'),
                q('Chở càng nặng thì thúng chìm càng sâu, nên mực nước ngoài thành cho biết tải.', 'A heavier load makes the boat sit deeper, so the outside water level shows the load.'), true],
              [q('Kẻ một vạch trong lòng thúng; đồ chất cao tới vạch thì ngừng lại', 'Paint a line inside the boat; stop when the cargo reaches that line'),
                q('Một đống phao xốp và một đống lưới ướt cao bằng nhau có nặng như nhau không?', 'Do a pile of foam floats and an equally tall pile of wet nets weigh the same?')],
              [q('Đếm số món đồ; đủ mười món thì ngừng, không cần nhìn mực nước', 'Count the items; stop at ten without looking at the water level'),
                q('Mười cái áo và mười thùng cá có đè thúng xuống như nhau không?', 'Do ten shirts and ten fish crates press the boat down equally?')],
              [q('Nhìn màu dầu rái ngoài thúng; màu sậm hơn thì biết là đã đủ nặng', 'Look at the resin colour; a darker coat means it is heavy enough'),
                q('Chất thêm đồ thì màu lớp dầu có đổi không, hay thứ khác ngoài thành đổi?', 'Does loading change the coat’s colour, or does something else outside change?')]
            ],
            q('Tải tăng thì thúng chìm thêm để lực đẩy cân bằng trọng lượng, nên mực nước ngoài thành cho biết tải. Vạch phải nằm dưới mép một quãng để sóng nhỏ không tràn vào. Tàu lớn cũng sơn vạch như vậy.', 'More load sinks the boat until the push balances the weight, so the outside water level shows the load. The line sits below the rim so small waves stay out. Large ships carry such lines too.'),
            { svg: figA1, alt: q('Thúng chở một người và một thùng cá nổi trên biển ở bên trái, khung dấu hỏi ở bên phải.', 'A boat carrying one person and a fish crate at sea on the left, a question mark box on the right.') }),
          mc('p8tt-a2', 'real-world',
            q('Giả sử con có hai cái bát nhựa và một chậu nước, muốn kiểm “bát rộng hơn chở được nhiều hơn”. Con đổi gì và giữ gì cho công bằng?',
              'Suppose you have two plastic bowls and a water basin to test “a wider bowl carries more.” What should you change and keep equal for a fair test?'),
            [
              [q('Đổi cả bề rộng lẫn chiều cao thành bát, một bát thả vào nước ngọt, một bát thả vào nước muối', 'Change both bowl width and wall height, testing one in fresh water and one in salt water'),
                q('Nếu đổi cả chiều cao lẫn loại nước thì sao biết bát chở nhiều hơn là do rộng hơn?', 'If you change wall height and water type too, how do you know width caused the difference?')],
              [q('Dùng hai bát y hệt nhau, chỉ đổi màu sơn bên ngoài rồi đếm số đồng xu', 'Use two identical bowls, change only their paint colour, and count coins'),
                q('Hai bát giống hệt bề rộng thì con có kiểm được ý “bát rộng hơn” không?', 'If both bowls have the same width, can you test whether a wider bowl carries more?')],
              [q('Cho bát hẹp đựng sỏi to còn bát rộng đựng đồng xu nhỏ rồi so số viên', 'Load the narrow bowl with big pebbles and the wide bowl with tiny coins, then compare counts'),
                q('Sỏi to và đồng xu nhỏ nặng khác nhau thì đếm số viên có công bằng không?', 'Big pebbles and small coins have different weights, so is comparing counts fair?')],
              [q('Chỉ đổi bề rộng bát; giữ nguyên thành cao, chất liệu, nước và loại xu', 'Change only width; keep wall height, material, water and coins equal'),
                q('Giữ mọi thứ khác như nhau và chỉ đổi bề rộng bát giúp so sánh sức chở công bằng.', 'Keeping everything else identical while varying only bowl width makes a fair load test.'), true]
            ],
            q('Thí nghiệm công bằng chỉ đổi đúng một yếu tố là bề rộng bát; giữ nguyên chiều cao thành bát, chất liệu, nước trong chậu và cùng loại đồng xu rồi đếm tới khi nước chạm mép.',
              'A fair test varies only bowl width while keeping wall height, material, basin water and coin type identical, counting coins until water reaches the rim.'),
            { svg: figA2, alt: q('Hai chiếc bát cùng chiều cao thành nhưng bề rộng khác nhau nổi trong chậu nước bên trái, khung dấu hỏi bên phải.', 'Two bowls of equal height but different widths floating in a water basin on the left, beside a question mark box.') }),
          {
            id: 'p8tt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ hỏi: “Rổ nhà mình cũng đan tre, sao em thả đồ chơi vào thì ướt hết, còn thúng của chú kia thì không?” Con trả lời em thế nào?',
              'A younger sibling asks: “Our kitchen basket is woven bamboo too—why do toys inside get soaked, while that fisherman’s boat stays dry?” How do you answer?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ cái rổ nan tre có khe hở bên cạnh cái thúng kín ở bên trái, khung dấu hỏi ở bên phải.', 'A neutral frame showing an open-weave bamboo basket beside a sealed basket boat on the left, and a question mark box on the right.') },
            points: [
              q('Rổ rửa rau có nhiều khe hở giữa nan tre nên nước ùa thẳng vào trong.', 'A kitchen basket has gaps between strips so water rushes straight in.'),
              q('Thuyền thúng được trét kín khe bằng phân bò và phủ dầu rái chống thấm.', 'A basket boat is sealed with cow dung and coated in waterproof resin oil.'),
              q('Nhờ kín nước, lòng thúng giữ khô rỗng, chiếm chỗ nước nên nổi và chở được đồ.', 'Staying sealed keeps the hollow dry so it displaces water and floats.')
            ],
            model: q('Rổ nhà mình đan có khe hở nên nhúng xuống là nước chui thẳng vào làm ướt đồ chơi. Còn thuyền thúng tuy cũng đan tre nhưng thợ đã trét kín khe rồi quét dầu rái chống thấm. Nhờ lòng kín và rỗng, nước đẩy thúng nổi lên mà bên trong vẫn khô ráo.',
              'Our kitchen basket has open gaps so water rushes in and soaks toys. A basket boat is woven from bamboo too, yet makers seal all gaps and brush on waterproof resin oil. Its dry sealed hollow displaces water so it floats and stays dry inside.'),
            explain: q('Câu trả lời tốt nêu được rổ nhà có khe hở cho nước vào, còn thuyền thúng được trét kín và quét dầu rái nên giữ được lòng rỗng khô để nước đẩy nổi.',
              'A strong answer contrasts open gaps in a kitchen basket with the sealed, resin-coated basket boat whose dry hollow displaces water to float.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: gấp một chiếc bát từ tờ giấy bạc, thả vào chậu nước rồi đặt dần từng đồng xu (hoặc viên bi) tới khi nước tràn mép và đếm số viên. Sau đó vo chính tờ giấy bạc ấy thành cục chặt rồi thả lại; vẽ hai lần, viết 2 câu và lau khô chỗ nước đổ.',
          'At-home task: fold a sheet of foil into a bowl, float it in a water basin, and add coins (or marbles) one by one until water spills over; count them. Then crush that same foil into a tight ball and drop it in; sketch both, write 2 sentences and wipe dry.')
      },
      review: {
        cards: [
          { id: 'p8tt-r1', front: q('Vì sao thuyền thúng đan bằng nan tre nhưng nước biển không thấm vào lòng thúng?', 'Why does seawater not leak through a woven bamboo basket boat?'),
            back: q('Nan tre chỉ giữ hình và chịu lực. Thợ trét hai lớp phân bò tươi bịt kín kẽ nan, phơi khô rồi quét hai lớp dầu rái chống thấm nên nước không lọt qua được.', 'Bamboo strips only hold shape and strength. Makers seal gaps with two dried cow-dung layers and brush on two waterproof resin-oil coats.') },
          { id: 'p8tt-r2', front: q('Thuyền thúng nổi và chở được nhiều người nhờ nguyên lí vật lí nào?', 'What physics principle lets a basket boat float and carry several people?'),
            back: q('Lòng thúng rỗng và kín nên chỉ chìm một ít đã chiếm chỗ rất nhiều nước, tạo lực đẩy Archimedes F_A = d · V đủ cân bằng tổng trọng lượng của thúng và người.', 'Its sealed hollow displaces a large volume of water even at shallow depth, creating buoyant force F_A = d · V matching total weight.') },
          { id: 'p8tt-r3', front: q('Chở thêm người hoặc để nước rỉ vào lòng thúng thì điều gì xảy ra, và giới hạn ở đâu?', 'What happens when more people board or water leaks in, and where is the limit?'),
            back: q('Tổng trọng lượng tăng nên thúng chìm sâu thêm tới khi lực đẩy lại bằng trọng lượng. Giới hạn là mép thúng: nước tràn qua mép sẽ lấp khoảng rỗng khiến thúng nặng nhanh.', 'Total weight grows so it sits deeper until lift matches weight again. The rim is the limit: once water spills over, the hollow floods rapidly.') },
          { id: 'p8tt-r4', front: q('Hình tròn đáy rộng của thuyền thúng có ưu và nhược điểm gì, và ngồi thế nào cho vững?', 'What are the pros and cons of a wide round hull, and how should people sit?'),
            back: q('Đáy rộng hình tròn khó lật hơn và dễ xoay quanh sóng sát bờ, nhưng đi thẳng chậm và chèo lệch một bên thì quay tròn. Ngồi thấp và chia đều hai bên giúp thúng vững hơn.', 'A wide round hull resists tipping and turns easily near shore, yet tracks straight slowly and spins if paddled on one side. Sitting low and balanced keeps it steadier.') },
          { id: 'p8tt-r5', front: q('Cần nhớ những quy tắc an toàn nào khi gặp hoặc đi thuyền thúng ngoài bãi biển?', 'What safety rules apply around or aboard basket boats at the beach?'),
            back: q('Không tự lên thúng hay nghịch thúng úp trên bãi; đi thúng phải có người lớn chèo quen, mặc áo phao đúng cỡ và không ra biển khi biển động.', 'Never climb into boats or play under upturned ones; ride only with a skilled adult, wear a fitted life jacket and stay ashore in rough seas.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

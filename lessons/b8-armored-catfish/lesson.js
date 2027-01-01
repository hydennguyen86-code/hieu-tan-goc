/* Lesson: b8-armored-catfish — Cá lau kiếng ra sông: sao càng ngày càng đông? /
 * Tank cleaner on the loose: why are there more and more?:
 * cá lau kiếng (Pterygoplichthys) là loài ngoại lai gốc Nam Mỹ, được nhập về nuôi làm cá cảnh dọn
 * rêu hồ kiếng; khi cá lớn quá hồ chật, nhiều người thả ra kênh, rạch, sông; thân cá có các hàng
 * tấm xương cứng như áo giáp, gai vây cứng nhọn, miệng nằm ở mặt dưới tròn rộng như giác để bám
 * và nạo rêu, bùn bã hữu cơ dưới đáy; dạ dày có nhiều mạch máu lấy thêm oxygen khi cá ngoi lên
 * đớp khí; hoạt động chủ yếu vào ban đêm (77–83% cử động trong ngày); sinh sản gần như quanh năm,
 * mạnh nhất tháng 7–8; đào hang ngang ăn sâu vô bờ đất sát mép nước để đẻ trứng, con đực nằm chặn
 * cửa hang canh trứng; số đo thật: ở sông Dinh trung bình 4 812 (khoảng 4 800) trứng lứa đầu mỗi
 * con cái, ở hồ Suối Trầu 841 trứng (Trần Đức Diễn et al. 2023); khảo sát 694 mẫu ở Cần Thơ gồm
 * hai loài (Nguyễn Thị Vàng et al.); khảo sát 2006 ở Florida đếm 118 hang ở bờ sông, kênh, hang
 * dài nhất hơn 4 feet (> 1,2 m), nhưng việc hang làm bờ lở nhanh hơn bao nhiêu vẫn chưa đo xong;
 * an toàn: không tự xuống kênh hay thò tay vô hang ở bờ, gai vây cá cứng và nhọn nên đừng cầm tay
 * không, muốn coi thì đứng trên bờ với người lớn (bài mở rộng phần Quần thể, Quần xã sinh vật và
 * Nhân tố sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-nn-why: b8nn-c1 b8nn-p1 b8nn-p2 b8nn-p3 b8nn-a1
 * - b8-nn-act: b8nn-c2 b8nn-p4 b8nn-p5 b8nn-p6 b8nn-a2 b8nn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Trần Đức Diễn và cộng sự, Water 2023, 15(20), 3616, https://doi.org/10.3390/w15203616 [trích]:
 *   sông Dinh trung bình 4 812 (~4 800) trứng lứa đầu mỗi con cái, hồ Suối Trầu 841 trứng; sinh
 *   sản gần như quanh năm, mạnh nhất tháng 7–8; loài ngoại lai lan rộng ở Việt Nam.
 * - Pavlov và cộng sự, PLOS One 2023, https://doi.org/10.1371/journal.pone.0296222 [trích]:
 *   77–83% cử động trong ngày diễn ra vào ban đêm; cá ngoi lên đớp khí; dạ dày có nhiều mạch máu
 *   lấy thêm oxygen.
 * - Nguyễn Thị Vàng và cộng sự, Tạp chí Khoa học ĐH Cần Thơ,
 *   https://ctujsvn.ctu.edu.vn/index.php/ctujsvn/article/download/1871/1948 [trích]: khảo sát 694
 *   mẫu cá lau kiếng ở Cần Thơ thuộc hai loài.
 * - Nature’s War Room (video tiếng Anh, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=EnquzTI_lZQ [trích]: khảo sát năm 2006 ở Florida đếm 118 hang
 *   ở bờ sông, kênh, hang dài nhất hơn 4 feet (> 1,2 m); mức độ làm bờ lở nhanh hơn chưa đo xong.
 * - Quyền Nói Khoa Học (video tiếng Việt, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=8Dh8iI6muO0 [trích]: giáp cứng, ăn tạp dưới đáy, ngoi lên thở,
 *   không phóng sinh cá lau kiếng ra sông.
 *
 * Quy ước số liệu: kênh mùa khô ở b8nn-c1, thí nghiệm 10 đoạn bờ ở b8nn-c2, vớt cá 1 ngày ở
 * b8nn-p3, bài toán 4 000 trứng ở b8nn-p4 (2%, một nửa con cái), bảng 4 loài cá dọn hồ A–D ở
 * b8nn-p6 (4 tới 45 cm, 5 tới 60 cm²), hai kênh gần nhau ở b8nn-a1, thí nghiệm sáng tắt đèn ở
 * b8nn-a2 và các ca trò 1 (kênh mẫu 20 lên 60 con sau 1 năm) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-armored-catfish/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    catfish = D.catfish, smallFish = D.smallFish, eggCluster = D.eggCluster,
    bubbles = D.bubbles, canalBank = D.canalBank, waterBox = D.waterBox,
    netIcon = D.netIcon, checkMark = D.checkMark, crossMark = D.crossMark;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', BANK = '#a16207', BANK_LIGHT = '#d6b38c',
    BURROW = '#292524', ALGAE = '#4d7c0f', NIGHT = '#1e293b', YELLOW = '#facc15';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|cm|m|km|câu|con|trứng|hạt|lưới|tháng|năm|phút|hang|mẫu|đoạn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm²|cm|m|km|cases?|fish|eggs?|beans?|nets?|months?|years?|minutes?|burrows?|samples?|stretches?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  /* ---------- hook figure: small tank fish -> released in canal -> many armored catfish + ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    waterBox(18, 72, 164, 94) +
    catfish(62, 106, 0.72) +
    catfish(132, 104, 0.72, { flip: true }) +
    catfish(74, 142, 0.72) +
    catfish(138, 142, 0.7, { flip: true }) +
    smallFish(102, 86, 0.75) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'đông ở kênh', 'packed canal', BLUE) +
    lab(300, 202, 'vì sao đông?', 'why so many?', RED),
    238
  );

  /* ---------- learning part 1: origin/tank->canal, armor & sucker mouth, breathing & night, eggs & burrow ---------- */
  var figOrigin = card(
    rect(16, 22, 168, 148, '#ffffff', LINE, 2, 10) +
    rect(34, 48, 132, 96, SKY, SURF, 2.2, 6) +
    waterBox(36, 66, 128, 76) +
    catfish(100, 112, 1.05) +
    go(188, 96, 212, 96, SLATE, 4.2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    waterBox(218, 78, 164, 90) +
    catfish(272, 112, 0.78) +
    catfish(336, 136, 0.76, { flip: true }) +
    smallFish(336, 98, 0.72, true) +
    lab(100, 212, 'hồ kiếng chật', 'cramped tank', BLUE) +
    lab(300, 212, 'thả ra sông', 'released out', RED),
    252
  );

  var figArmor = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    waterBox(18, 56, 364, 112) +
    rect(18, 146, 364, 22, '#78350f', null, 0, 4) +
    oval(110, 148, 36, 7, ALGAE, GREEN) +
    oval(270, 148, 42, 7, ALGAE, GREEN) +
    catfish(196, 110, 1.9, { highlightMouth: true, highlightPlates: true }) +
    go(126, 64, 166, 86, SLATE, 3.6) +
    go(286, 142, 246, 128, SLATE, 3.6) +
    lab(200, 212, 'giáp cứng, miệng giác dưới', 'bony plates, sucker mouth', BLUE),
    252
  );

  var figBreathNight = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    waterBox(18, 72, 164, 96) +
    catfish(100, 108, 0.92, { angle: -24 }) +
    bubbles(132, 84, 3) +
    go(64, 136, 64, 82, SLATE, 3.6) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, NIGHT, LINE, 2, 10) +
    dot(252, 52, 12, YELLOW, AMBER) +
    catfish(286, 116, 0.82) +
    catfish(338, 86, 0.72, { flip: true }) +
    lab(100, 212, 'ngoi đớp khí', 'gulps air', BLUE) +
    lab(300, 212, '77–83% về đêm', '77–83% night', AMBER),
    252
  );

  var figBurrow = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    waterBox(18, 74, 198, 94) +
    canalBank(212, 46, 170, 122, true, true) +
    eggCluster(340, 112, 4.4) +
    eggCluster(356, 114, 4.2) +
    catfish(258, 114, 0.92) +
    catfish(114, 128, 0.84, { flip: true }) +
    go(206, 114, 172, 114, SLATE, 3.6) +
    lab(200, 212, 'hang bờ, cá đực canh trứng', 'burrow, male guards eggs', AMBER),
    252
  );

  /* ---------- learning part 2: real numbers (Song Dinh 4800, Can Tho 694, Florida 118), community impact, action ---------- */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Field measurements', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'Sông Dinh: ~4 800 trứng', 'Dinh River: ~4,800 eggs', BLUE) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Florida: đếm 118 hang', 'Florida: 118 burrows', AMBER),
    208
  );

  var figCommunity = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    waterBox(18, 66, 164, 102) +
    catfish(62, 100, 0.64) + catfish(126, 98, 0.64, { flip: true }) +
    catfish(74, 138, 0.64) + catfish(138, 138, 0.64, { flip: true }) +
    smallFish(100, 80, 0.56) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    waterBox(218, 66, 164, 102) +
    smallFish(262, 98, 0.85) + smallFish(326, 96, 0.85, true) +
    smallFish(284, 134, 0.85) + smallFish(342, 134, 0.85, true) +
    lab(100, 212, 'lấn cá quê', 'crowds locals', RED) +
    lab(300, 212, 'nhiều cá quê', 'balanced group', GREEN),
    252
  );

  var figAction = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    waterBox(18, 92, 164, 76) +
    catfish(100, 128, 0.82) +
    go(100, 44, 100, 84, SLATE, 3.6) +
    crossMark(152, 52, 9) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(236, 46, 128, 96, SKY, SURF, 2.2, 6) +
    waterBox(238, 66, 124, 74) +
    catfish(296, 110, 0.88) +
    checkMark(352, 52) +
    lab(100, 212, 'đừng thả sông', 'do not release', RED) +
    lab(300, 212, 'trả tiệm cá', 'rehome, return', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    waterBox(18, 56, 164, 68) +
    catfish(100, 92, 1.05, { highlightPlates: true }) +
    bubbles(142, 68, 2) +
    rect(216, 18, 168, 108, SKY, LINE, 2, 10) +
    waterBox(218, 58, 96, 66) +
    canalBank(310, 38, 72, 86, true, true) +
    eggCluster(360, 84, 3.2) +
    catfish(286, 86, 0.62) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'giáp, đớp khí', 'armour, air', BLUE) +
    lab(300, 168, 'hang có trứng', 'guarded eggs', AMBER) +
    lab(100, 228, 'đông ở kênh', 'crowds canals', RED) +
    lab(300, 228, 'không thả ra', 'do not release', GREEN),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  /* figC1: shallow stagnant dry-season canal, armored catfish near bottom rising for bubbles + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    dot(54, 48, 12, YELLOW, AMBER) +
    waterBox(18, 90, 210, 74) +
    catfish(116, 134, 0.92, { angle: -18 }) +
    bubbles(154, 106, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao cá lau kiếng chịu được?', 'why does it survive?', BLUE),
    248
  );

  /* figC2: bank with burrows vs bank without burrows + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    waterBox(18, 88, 98, 76) +
    canalBank(112, 54, 116, 110, true, true) +
    rect(112, 126, 72, 22, BURROW, LINE, 1.4, 7) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đo bờ lở cách nào đúng?', 'how to test bank erosion?', BLUE),
    248
  );

  /* figP1 (connect): canal with big/small armored catfish, perch, snails, water plants + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    waterBox(20, 44, 206, 118) +
    catfish(78, 94, 0.78) +
    catfish(138, 132, 0.56, { flip: true }) +
    smallFish(168, 76, 0.85, true) +
    dot(64, 144, 7, '#a16207', LINE) +
    path('M192,158 Q186,130 198,112 M206,158 Q212,134 202,116', GREEN, 3, ' stroke-linecap="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nhóm nào là một quần thể?', 'which group is a population?', BLUE),
    248
  );

  /* figP2 (find-error): neutral white frame showing large armored catfish beside predator fish + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    waterBox(20, 44, 206, 118) +
    catfish(86, 112, 1.02, { highlightPlates: true }) +
    smallFish(178, 86, 1.35, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cá dữ có ăn hết được không?', 'will predators eat them all?', RED),
    248
  );

  /* figP3 (what-if): netting fish on 1 day while burrow with eggs sits in bank + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    waterBox(18, 72, 210, 92) +
    netIcon(110, 98, 1.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vớt 1 ngày: 1 năm sau?', 'net 1 day: 1 year later?', RED),
    248
  );

  /* figP4 (numeric): 3 data tiles + ? box, ZERO answers or intermediates (80, 40, 2000, 800) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '4 000 trứng', '4,000 eggs', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '2% sống lớn', '2% grow up', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'một nửa cái', 'half female', AMBER) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 132, '?', RED, 34) +
    lab(200, 204, 'còn bao nhiêu con cái lớn?', 'how many adult females?', RED),
    242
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

  /* figP6 (table): 4 supposed tank-cleaning fish A-D, ALL rows neutral white, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '45 cm', '60 cm²'],
      ['B', '4 cm', '5 cm²'],
      ['C', '6 cm', '25 cm²'],
      ['D', '30 cm', '10 cm²']
    ];
    var s = lab(56, 28, 'Loài', 'Fish', INK) +
      lab(174, 28, 'Dài tối đa', 'Max size', BLUE) +
      lab(318, 28, 'Rêu/ngày', 'Algae/day', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        same(174, y0 + 37, r[1], INK) +
        same(320, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'loài nào hợp hồ nhỏ?', 'which fits a small tank?', BLUE), 380);
  })();

  /* figA1: two nearby canals (left crowded, right sparse) + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    waterBox(18, 66, 98, 98) +
    catfish(58, 96, 0.56) + catfish(86, 126, 0.56, { flip: true }) + catfish(56, 148, 0.54) +
    path('M122,26 V162', SLATE, 2, ' stroke-dasharray="4 3"') +
    waterBox(128, 66, 100, 98) +
    smallFish(164, 104, 0.85) + smallFish(196, 134, 0.82, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'kiểm tra nghi ngờ cách nào?', 'how to test the idea?', BLUE),
    244
  );

  /* figA2: fish tank with light on vs light off + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(22, 34, 96, 120, SKY, SURF, 1.8, 6) +
    dot(70, 52, 9, YELLOW, AMBER) +
    catfish(70, 118, 0.68) +
    rect(128, 34, 96, 120, NIGHT, LINE, 1.8, 6) +
    catfish(176, 104, 0.68, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so sáng và tối ra sao?', 'how to compare light vs dark?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — small tank with big armored catfish beside canal + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    rect(34, 48, 86, 86, SKY, SURF, 2, 6) +
    catfish(77, 102, 0.78) +
    waterBox(132, 82, 86, 68) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', BLUE),
    234
  );

  var altArmor = q('Cá lau kiếng thân có hàng tấm xương cứng màu nâu xám, miệng nằm ở mặt dưới tròn như giác đang bám đáy có rêu.',
    'An armored catfish with grey-brown bony body plates and a round ventral sucker mouth grazing on bottom algae.');
  var altBurrow = q('Bờ đất bên phải có hang ngang sát mặt nước chứa ổ trứng cam và cá đực nằm chặn cửa hang canh trứng.',
    'An earthen canal bank with a horizontal burrow near the waterline holding orange eggs guarded by a male fish.');
  var altCommunity = q('Bên trái là kênh đông cá lau kiếng lấn chỗ cá nhỏ; bên phải là kênh cân bằng có nhiều cá bản địa.',
    'Left: a canal crowded with armored catfish squeezing small fish; right: a balanced canal with native fish.');
  var altAction = q('Bên trái là mũi tên thả cá ra sông bị gạch chéo đỏ; bên phải là cá trong hồ lớn được đánh dấu xanh.',
    'Left: releasing a catfish into a river marked with a red cross; right: keeping or rehoming it in a large tank marked green.');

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
    id: 'b8-armored-catfish',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Quần thể, Quần xã và Nhân tố sinh thái: vì sao cá lau kiếng đông lên ở sông và cách tránh thả ra.',
      'Extension of Populations, Communities and Ecological Factors: why armored catfish multiply in rivers and why not to release them.'),
    terms: [
      q('loài ngoại lai', 'alien species'),
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('kích thước quần thể', 'population size'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('môi trường sống', 'habitat')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quyền Nói Khoa Học', verified: '2027-01-01', title: q('Vì sao đừng thả cá lau kiếng ra sông', 'Why not to release armored catfish (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=8Dh8iI6muO0' },
      { kind: 'video', lang: 'en', source: 'Nature’s War Room', verified: '2027-01-01', title: q('Hang cá lau kiếng ở bờ sông Florida (tiếng Anh)', 'Armored catfish burrows in Florida riverbanks'), url: 'https://www.youtube.com/watch?v=EnquzTI_lZQ' }
    ],
    steps: {
      hook: {
        scenario: q('Nhiều người mua một con **cá lau kiếng** nhỏ xíu về dọn rêu hồ kiếng. Vài tháng sau cá lớn quá, bị thả ra kênh rạch. Chẳng mấy chốc kéo lưới ở nhiều khúc sông lại thấy đầy cá lau kiếng.',
          'People often buy a tiny **armored catfish** to clean tank algae. Months later it outgrows the tank and gets dumped into a canal. Soon local nets pull up plenty of them.'),
        prompt: q('Theo con, vì sao loài cá nuôi kiểng này lại dễ đông lên ở kênh sông ngoài tự nhiên?',
          'Why do you think this aquarium fish multiplies so easily in wild canals and rivers?'),
        figure: { svg: figHook, alt: q('Khúc kênh có nhiều con cá lau kiếng nâu xám thân có vạch giáp và một con cá nhỏ màu xanh; mũi tên chỉ sang ô dấu hỏi.',
          'A canal crowded with grey-brown striped armored catfish and one small blue fish; an arrow points to a question mark box.') },
        options: [
          { text: q('Vì nó bơi nhanh nhất sông nên không con cá dữ nào đuổi kịp', 'Because it is the fastest swimmer in the river and no hunter can catch it') },
          { text: q('Vì nó chịu giỏi, có giáp cứng, đẻ nhiều trứng và canh hang kĩ', 'Because it is tough, armoured, lays many eggs and guards burrows') },
          { text: q('Vì các loài cá quê mình không ăn gì ở đáy nên nó một mình một chợ', 'Because no local fish feeds on the bottom, so it has the whole place to itself') }
        ],
        answer: 1,
        reveal: q('Nó không bơi nhanh, và nhiều cá quê mình cũng kiếm ăn ở đáy. Cá lau kiếng sống dai, có áo giáp cứng, đẻ nhiều trứng và canh hang rất kĩ. Nhờ đâu nó trụ vững đến vậy, và ta nên ứng xử thế nào?', 'It is not fast, and many local fish feed on the bottom too. Armored catfish are hardy, wear bony plates, lay many eggs and guard them in burrows. How do they thrive so well, and what should we do?')
      },
      explore: {
        intro: q('Khúc kênh mẫu (20 con thường lên 60 con sau 1 năm) và các tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The model canal (20 fish reaching 60 in 1 year) and cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'b8-armored-catfish/lab',
        tasks: [
          { id: 'b8nn-t1', auto: true, text: q('Mở Đàn cá đông hơn hay thưa hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer fish? Get 4 cases right on the first guess.') },
          { id: 'b8nn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8nn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm đàn cá đông hơn, thưa hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave more fish, fewer fish, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cá lau kiếng dễ trụ và đông lên ở kênh sông?', 'Why do armored catfish thrive and multiply in canals?'),
            items: [
              { svg: figOrigin, alt: q('Bên trái là cá lau kiếng lớn trong hồ kiếng nhỏ; mũi tên chỉ sang bên phải là nhiều cá lau kiếng ngoài kênh sông.', 'Left: a large armored catfish in a small glass tank; an arrow points right to several catfish in a wild canal.'),
                text: q('Cá lau kiếng là **loài ngoại lai** gốc Nam Mỹ; lớn quá hồ kiếng bị thả ra sông nên lan rộng.', 'Armored catfish are an **alien species** from South America; released when they outgrow tanks, they spread wide.') },
              { svg: figArmor, alt: altArmor,
                text: q('Thân phủ tấm xương cứng như áo giáp, gai vây nhọn; miệng mặt dưới dạng giác bám đáy nạo rêu.', 'Hard bony plates armour its body with stiff fin spines; its ventral sucker mouth scrapes bottom algae and silt.') },
              { svg: figBreathNight, alt: q('Bên trái là cá ngoi lên đớp khí có bọt trắng; bên phải là khung nền tối có mặt trăng và cá bơi nhiều vào ban đêm.', 'Left: a catfish rising to gulp air with bubbles; right: a dark night scene with moon and fish moving actively.'),
                text: q('Dạ dày nhiều mạch máu lấy thêm oxygen khi ngoi đớp khí; 77–83% cử động trong ngày vào ban đêm.', 'Its blood-rich stomach absorbs oxygen from gulped air; 77–83% of its daily movement happens at night.') },
              { svg: figBurrow, alt: altBurrow,
                text: q('Cá đẻ gần như quanh năm (mạnh nhất tháng 7–8), đào hang bờ đất và con đực canh trứng.', 'It breeds almost year-round (peaking in July–August), digging bank burrows where males guard the eggs.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Khảo sát 694 mẫu cá lau kiếng ở Cần Thơ cho thấy chúng thuộc hai loài gần nhau, đều đang sống khoẻ ngoài tự nhiên.', 'A survey of 694 armored catfish specimens in Can Tho found two closely related species thriving in the wild.') },
          { type: 'callout', kind: 'myth', text: q('Cá lau kiếng là cá gốc sông nước quê mình? Không. Nó là loài ngoại lai gốc Nam Mỹ, theo đường cá cảnh mà ra sông.', 'Are armored catfish native to local rivers? No. They are alien species from South America brought via the aquarium trade.') },
          {
            type: 'check',
            question: mc('b8nn-c1', 'explain',
              q('Giả sử mùa khô kênh cạn nước tù, oxygen hoà tan rất thấp làm cá sặc, cá mè chết nổi, còn cá lau kiếng vẫn bám đáy lâu lâu trồi lên. Vì sao?',
                'Suppose a dry-season canal turns shallow and stagnant with very low dissolved oxygen; native fish die, while armored catfish stay below and surface at times. Why?'),
              [
                [q('Vì cá lau kiếng có thể nhịn thở hoàn toàn suốt cả mùa khô dài', 'Because armored catfish can hold their breath all dry season long'),
                  q('Mọi loài cá đều cần oxygen để hô hấp. Nếu nhịn thở hẳn thì nó trồi lên mặt nước để làm gì?', 'Every fish needs oxygen to respire. If it held its breath all season, why would it rise to the surface?')],
                [q('Vì lớp giáp xương cứng giúp tự tạo ra oxygen ngay trong nước tù', 'Because bony armour plates generate fresh oxygen right in stagnant water'),
                  q('Áo giáp xương bảo vệ cơ thể khỏi va chạm và kẻ dữ, có tự tạo ra khí oxygen được không?', 'Bony plates protect the body from predators; can hard bone plates create oxygen gas?')],
                [q('Vì nó ngoi lên đớp khí trời và lấy thêm oxygen qua thành dạ dày', 'Because it rises to gulp air and takes in oxygen through its stomach'),
                  q('Nhờ ngoi đớp khí trời và hấp thụ oxygen qua dạ dày giàu mạch máu, nó vẫn qua được lúc nước thiếu oxygen.', 'Gulping surface air and absorbing oxygen via its blood-rich stomach lets it cope when water lacks oxygen.'), true]
              ],
              q('Khi nước tù có rất ít oxygen hoà tan, cá chỉ thở bằng mang dễ ngạt. Cá lau kiếng ngoi lên đớp khí trời rồi hấp thụ thêm oxygen qua dạ dày nhiều mạch máu nên vẫn trụ được.',
                'When stagnant water holds very little dissolved oxygen, gill-only fish suffocate. Armored catfish gulp air at the surface and absorb extra oxygen through their blood-rich stomach.'),
              { svg: figC1, alt: q('Khúc kênh cạn dưới nắng có cá lau kiếng ngoi lên mặt nước kèm bọt khí ở bên trái, ô dấu hỏi ở bên phải.', 'A shallow sunny canal with an armored catfish surfacing with air bubbles on the left, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Số đo ngoài đời, ảnh hưởng quần xã và cách ngăn lan rộng', 'Field numbers, community impact, and stopping the spread'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số liệu: sông Dinh trung bình khoảng 4 800 trứng lứa đầu mỗi con cái; Florida đếm được 118 hang.', 'Two data cards: Dinh River about 4,800 first-batch eggs per female; Florida 118 burrows counted.'),
                text: q('Đo ở sông Dinh: trung bình khoảng 4 800 trứng lứa đầu mỗi con cái (hồ Suối Trầu 841 trứng).', 'Measured in Dinh River: about 4,800 first-batch eggs per female on average (841 in Suoi Trau Lake).') },
              { svg: figCommunity, alt: altCommunity,
                text: q('Khi **kích thước quần thể** tăng nhanh, cá giành chỗ ở, thức ăn đáy, làm đổi **quần xã** cá bản địa.', 'As **population size** surges, armored catfish crowd out bottom shelter and food, shifting the native fish **community**.') },
              { svg: figAction, alt: altAction,
                text: q('Florida 2006 đếm 118 hang, hang dài nhất hơn 1,2 m; bờ lở mau thêm bao nhiêu thì chưa đo xong.', 'A 2006 Florida survey counted 118 burrows, the longest over 1.2 m; how much faster banks erode is still unmeasured.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá lau kiếng hiền lành, chỉ ăn rêu không đụng tới ai? Không. Nó ăn nhiều thứ dưới đáy, giành chỗ ở và cái ăn của cá bản địa.', 'Are armored catfish harmless algae-only eaters? No. They feed broadly on the bottom and crowd native fish out of shelter and food.') },
          {
            type: 'check',
            question: mc('b8nn-c2', 'real-world',
              q('Giả sử muốn kiểm tra bờ kênh nhiều hang cá lau kiếng có lở mau hơn không. Cách đo nào cho bằng chứng đáng tin nhất?',
                'Suppose you want to test whether canal banks with many armored catfish burrows erode faster. Which study gives the most reliable evidence?'),
              [
                [q('So 10 đoạn bờ cùng đất, dốc, sóng: 5 nhiều hang, 5 không hang, đo 1 năm', 'Compare 10 matched banks: 5 burrowed vs 5 unburrowed, measured monthly 1 year'),
                  q('Giữ giống nhau loại đất, độ dốc, ghe chạy rồi so 5 đoạn có hang với 5 đoạn không hang suốt 1 năm giúp tách riêng tác động của hang.', 'Matching soil, slope and boat traffic across 5 burrowed and 5 unburrowed banks over a year isolates the burrows’ effect.'), true],
                [q('Đứng xem một đoạn bờ bị sạt sau cơn bão lớn rồi kết luận ngay là do hang cá làm lở', 'Inspect one bank that collapsed right after a big storm and conclude burrows caused it'),
                  q('Sau bão lớn, bờ không có hang cũng có thể sạt vì sóng và mưa. Chỉ nhìn 1 đoạn sau bão có so sánh được không?', 'After a big storm, banks without burrows can collapse too. Can inspecting one bank isolate the cause?')],
                [q('So một đoạn bờ đất cát mềm có hang ở khúc ghe chạy mạnh với bờ kè bê tông không hang', 'Compare a soft sandy burrowed bank with heavy boats against a concrete wall with no burrows'),
                  q('Đất cát mềm, sóng ghe và bờ bê tông khác nhau quá nhiều yếu tố. Vậy làm sao biết bờ lở vì hang hay vì đất và sóng?', 'Soft sand, boat wakes and concrete differ in too many ways. How could you tell if burrows or soil caused erosion?')],
                [q('Chỉ đếm tổng số hang dọc bờ trong đúng một buổi sáng mùa khô rồi suy ra tốc độ bờ lở', 'Count total burrows along the bank on one dry-season morning and infer the erosion rate'),
                  q('Đếm số hang một lần chỉ cho biết bờ có bao nhiêu hang, chứ có đo xem bờ thực sự lùi bao nhiêu mét theo thời gian không?', 'Counting burrows once only tells how many holes exist, not how much the bank actually retreats over time.')]
              ],
              q('Muốn biết hang có làm bờ lở mau hơn hay không, cần so nhiều đoạn bờ giống nhau về loại đất, độ dốc và sóng ghe, chỉ khác ở có hang hay không hang, và đo độ lùi bờ đều đặn nhiều tháng.',
                'To test whether burrows speed up erosion, compare multiple stretches matched in soil, slope and boat waves, differing only in burrows, and measure bank retreat regularly over months.'),
              { svg: figC2, alt: q('Bờ đất bên kênh có hai hang tối ăn sâu vô bờ ở bên trái, ô dấu hỏi ở bên phải.', 'An earthen canal bank with two dark burrows tunnelling inward on the left, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tự xuống kênh hay thò tay vô hang ở bờ; gai vây cá cứng và nhọn, đừng cầm tay không; muốn coi thì đứng trên bờ với người lớn.', 'Never wade into canals or reach into bank holes; stiff sharp fin spines can cut bare hands; watch from the bank with an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: cá lau kiếng có giáp cứng ngoi đớp khí và hang bờ có trứng được canh giữ, kèm bốn ý chính.', 'Two summary panels: an armoured catfish gulping air and a guarded egg burrow in a bank, with four key ideas.') },
        keyPoints: [
          { svg: figArmor, alt: altArmor, text: q('Cá lau kiếng là loài ngoại lai, có giáp cứng và ngoi đớp khí.', 'Armored catfish are alien fish with bony plates that gulp air.') },
          { svg: figBurrow, alt: altBurrow, text: q('Đẻ nhiều trứng quanh năm, đào hang ở bờ và cá đực canh ổ.', 'They lay many eggs year-round in bank burrows guarded by males.') },
          { svg: figCommunity, alt: altCommunity, text: q('Đông lên nhanh sẽ giành chỗ ở, thức ăn với cá bản địa.', 'Fast population growth crowds native fish out of shelter and food.') },
          { svg: figAction, alt: altAction, text: q('Không thả cá cảnh ra sông; nhờ người lớn trả tiệm hoặc cho lại.', 'Never release tank fish; ask an adult to return or rehome them.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Bài này mở rộng bài Quần thể và quần xã sinh vật: đàn cá lau kiếng đông lên làm biến đổi cả quần xã dưới kênh.', 'Extends Populations and communities: a surging armored catfish population reshapes the whole canal community.') },
          { lesson: 'b8-ecological-factors', note: q('Nối với bài Môi trường và các nhân tố sinh thái: nước ít oxygen, bờ đất, thức ăn đáy và việc thả cá đều tác động mạnh.', 'Links to Ecological factors: low-oxygen water, earthen banks, bottom food and human releases all shape survival.') }
        ]
      },
      practice: {
        questions: [
          mc('b8nn-p1', 'connect',
            q('Nối với bài Quần thể và quần xã sinh vật. Trong một khúc kênh có nhiều cá lau kiếng cùng loài đủ cỡ lớn nhỏ, thêm cá rô, ốc và rong. Nhóm nào là một quần thể?',
              'Link to Populations and communities. A canal holds armored catfish of one species in all sizes, plus perch, snails and pondweed. Which group is one population?'),
            [
              [q('Tất cả cá lau kiếng, cá rô, ốc và rong sống chung khúc kênh đó', 'All armored catfish, perch, snails and pondweed in that canal'),
                q('Gộp nhiều loài khác nhau cùng sống một nơi gọi là quần thể hay quần xã sinh vật?', 'Grouping many different species living together in one place is a population or a community?')],
              [q('Tất cả cá lau kiếng cùng loài sống cùng lúc và sinh sản được với nhau', 'All armored catfish of the same species living and breeding there'),
                q('Một quần thể gồm các cá thể cùng loài, sống chung một nơi vào cùng thời điểm và có khả năng sinh sản tạo thế hệ mới.', 'A population consists of individuals of the same species sharing one habitat at the same time and able to breed.'), true],
              [q('Chỉ riêng các con cá lau kiếng lớn, không tính đàn cá con mới nở', 'Only the large adult armored catfish, leaving out the young fry'),
                q('Cá con cùng loài sống chung khúc kênh có thuộc cùng quần thể với cá bố mẹ không?', 'Do young fish of the same species in the same canal belong to the same population as their parents?')],
              [q('Các con cá lau kiếng ở khúc kênh này cộng với cá trong hồ kiếng ở nhà', 'Armored catfish in this canal plus pet catfish in home glass tanks'),
                q('Cá ở kênh và cá nhốt trong hồ kiếng ở nhà có sống chung một khoảng không gian và giao phối với nhau được không?', 'Can wild canal fish and fish inside home tanks share one habitat and breed together?')]
            ],
            q('Quần thể là tập hợp các cá thể cùng loài sống cùng một nơi, cùng thời điểm và có khả năng sinh sản. Vì vậy tất cả cá lau kiếng cùng loài đủ cỡ trong khúc kênh là một quần thể; gộp thêm cá rô, ốc, rong thành quần xã.',
              'A population is all individuals of one species in the same place and time that can interbreed. All sizes of one armored catfish species in the canal form a population; adding perch, snails and plants makes a community.'),
            { svg: figP1, alt: q('Khung nước có cá lau kiếng lớn nhỏ, cá rô xanh, ốc và rong bên trái; ô dấu hỏi ở bên phải.', 'A water frame with large and small armored catfish, blue perch, a snail and waterweed on the left; question mark on the right.') }),
          mc('b8nn-p2', 'find-error',
            q('Bạn Nam nói: “Thả cá lau kiếng ra sông cũng chẳng sao, cá lóc ăn hết ngay thôi.” Bạn Nam nhầm ở đâu?',
              'Nam says: “Releasing armored catfish into the river is fine—snakeheads will eat them all right away.” Where is Nam wrong?'),
            [
              [q('Cá lóc chỉ ăn rong rêu dưới đáy chứ không bao giờ săn mồi', 'Snakeheads eat only bottom algae and never hunt other fish'),
                q('Cá lóc là loài cá ăn thực vật hay cá săn mồi?', 'Are snakeheads plant-eaters or predatory fish?')],
              [q('Cá lau kiếng bơi nhanh hơn hẳn mọi loài cá săn mồi trên sông', 'Armored catfish outswim every predatory river fish by far'),
                q('Đặc điểm nổi bật giúp cá lau kiếng lớn khó bị nuốt là tốc độ bơi hay lớp giáp trên thân?', 'Is speed the main defence of adult armored catfish, or the hard armour on their body?')],
              [q('Cá lau kiếng nằm trong hang suốt đời nên cá lóc không gặp được', 'Armored catfish stay in burrows all their lives, so snakeheads never meet them'),
                q('Nằm hoài trong hang thì nó lấy rêu và bã đáy ở đâu mà ăn?', 'If it never left the burrow, where would it find algae and bottom scraps to eat?')],
              [q('Cá lóc ăn được con nhỏ, nhưng con lớn có giáp cứng ít bị ăn và vẫn đẻ tiếp', 'Snakeheads eat small ones, yet armoured adults survive and keep breeding'),
                q('Cá săn mồi chỉ ăn bớt cá con; cá lau kiếng trưởng thành có giáp xương cứng và gai vây nên khó bị ăn, vẫn đẻ đều.', 'Predators take small fry, while bony plates and spines protect adults so they survive and keep laying eggs.'), true]
            ],
            q('Cá lóc có thể ăn cá lau kiếng nhỏ, nhưng con trưởng thành có áo giáp xương cứng và gai vây nhọn nên rất ít bị ăn. Chúng vẫn sống sót và tiếp tục đẻ nhiều lứa trứng mới.',
              'Snakeheads can eat small fry, yet grown armored catfish have hard bony plates and sharp spines, so predators rarely eat them and they keep breeding.'),
            { svg: figP2, alt: q('Khung trắng có một con cá lau kiếng lớn phủ giáp cứng bên cạnh một con cá săn mồi ở bên trái, ô dấu hỏi ở bên phải.', 'A white frame with a large armoured catfish beside a predator fish on the left, and a question mark box on the right.') }),
          mc('b8nn-p3', 'what-if',
            q('Giả sử ở một khúc kênh nối với nhiều rạch khác, người dân vớt hết cá lau kiếng lớn trong đúng 1 ngày rồi nghỉ luôn. 1 năm sau đàn cá dễ ra sao?',
              'Suppose locals net out every adult armored catfish in a canal linked to nearby creeks on just 1 day, then stop completely. What is likely 1 year later?'),
            [
              [q('Đàn đông lại vì trứng, cá con trong hang và cá từ rạch khác bơi tới', 'Numbers rebound from eggs in burrows and fish from linked creeks'),
                q('Vớt đúng 1 ngày không lấy hết trứng, cá con trong hang bờ, còn cá từ rạch nối thông vẫn bơi sang đẻ tiếp.', 'One day of netting leaves eggs and fry inside bank burrows, and fish from connected creeks swim in to breed.'), true],
              [q('Khúc kênh sạch hẳn cá lau kiếng từ đó về sau vì con lớn đã bị vớt hết rồi', 'The canal stays free of them for good because every adult has been removed'),
                q('Con lớn thì hết rồi. Khúc kênh này có hoàn toàn tách biệt với chỗ khác không?', 'The adults are gone. But is this canal completely cut off from other places?')],
              [q('Đàn cứ thưa dần rồi hết vì cá con không còn con lớn nuôi ăn', 'The group fades away because the young have no adults to feed them'),
                q('Cá con lau kiếng tự nạo rêu ăn hay phải chờ con lớn đút?', 'Do young armored catfish scrape their own algae or wait for adults to feed them?')],
              [q('Đàn giữ đúng số con nhỏ còn sót lại vì một năm chưa đủ để thêm', 'The group stays at the few young left because one year is too short to grow'),
                q('Trong một năm, cá có đẻ thêm hay bơi từ chỗ khác tới được không?', 'Within one year, could any fish breed or swim in from elsewhere?')]
            ],
            q('Vớt đúng một ngày chỉ giảm tạm thời cá lớn. Trứng và cá con nằm trong hang ở bờ cùng cá từ các rạch nối thông bơi sang sẽ nhanh chóng làm đàn cá đông trở lại sau một năm.',
              'One day of netting only cuts adults briefly. Eggs and young inside bank burrows plus fish swimming in from linked creeks rebuild the population within a year.'),
            { svg: figP3, alt: q('Khúc kênh có cái vợt đang vớt cá; bên phải là ô dấu hỏi.', 'A canal with a net scooping fish; on the right is a question mark box.') }),
          {
            id: 'b8nn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một con cá lau kiếng cái đẻ 4 000 trứng. Chỉ 2% số trứng sống tới trưởng thành, và một nửa số sống sót là con cái. Có bao nhiêu con cái trưởng thành?',
              'Suppose one female armored catfish lays 4,000 eggs. Only 2% survive to adulthood, and half of those survivors are female. How many adult females result?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: 4 000 trứng, 2% sống lớn, một nửa là con cái và ô dấu hỏi còn bao nhiêu con cái lớn.', 'Three supposed data tiles: 4,000 eggs, 2% grow up, half female, plus a question mark asking how many adult females.') },
            answer: 40, tolerance: 0, unit: q('con', 'fish'),
            commonErrors: [
              { value: 80, feedback: q('Trong 80 con đó có cả đực lẫn cái không? Đề hỏi con nào?', 'Do those 80 include both males and females? Which does the question ask for?') },
              { value: 2000, feedback: q('Có phải trứng nào cũng sống tới lớn không? Con đã dùng con số 2% chưa?', 'Does every egg survive to adulthood? Have you used the 2% yet?') },
              { value: 800, feedback: q('2% nghĩa là mấy phần trong 100 phần? Con tính lại thử?', '2% means how many parts out of 100? Try again?') }
            ],
            wrongFeedback: q('Chưa khớp. Đề cho hai con số để giảm dần số trứng: con đã dùng đủ cả hai chưa?', 'Not yet. The question gives two facts that shrink the number of eggs: have you used both?'),
            hint: q('Trong số trứng đó, mấy con lớn được? Trong số lớn được, mấy con là cái?', 'Of those eggs, how many grow up? Of the grown ones, how many are female?'),
            explain: q('Số cá sống tới trưởng thành là 4 000 · 2% = 80 con. Một nửa là con cái nên có 80 : 2 = 40 con cái trưởng thành.',
              'Adults surviving: 4,000 · 2% = 80 fish. Half are female, giving 80 ÷ 2 = 40 adult females.')
          },
          {
            id: 'b8nn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm sự việc sau theo đúng thứ tự từ lúc mua cá lau kiếng nhỏ về nuôi tới khi chúng lan rộng ngoài kênh rạch.',
              'Put these five events in the right order from buying a small armored catfish to the species spreading through canals.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Người nuôi mua cá lau kiếng con nhỏ về thả dọn rêu hồ kiếng', 'An owner buys a tiny armored catfish to clean tank algae') },
              { text: q('Cá ăn khoẻ và lớn nhanh khiến chiếc hồ kiếng trở nên quá chật', 'The fish eats well and grows too big for the glass tank') },
              { text: q('Người nuôi mang cá lớn ra thả xuống khúc kênh gần nhà', 'The owner releases the grown fish into a nearby canal') },
              { text: q('Cá chiếm hang đất ở bờ kênh rồi đẻ nhiều lứa trứng quanh năm', 'It occupies bank burrows and lays many clutches year-round') },
              { text: q('Đàn cá con lớn lên rồi bơi toả sang nhiều kênh rạch nối liền', 'The young grow up and swim out into connected canals') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Mọi chuyện bắt đầu khi mua cá nhỏ về dọn hồ, cá lớn quá hồ chật nên bị thả ra kênh, sau đó chiếm hang ở bờ đẻ trứng rồi cá con lớn lên bơi qua các kênh rạch khác.',
              'It starts with buying a small tank cleaner, which outgrows the tank, gets released into a canal, breeds in bank burrows, and sends grown offspring into linked waterways.')
          },
          mc('b8nn-p6', 'real-world',
            q('Bảng ghi bốn loài cá dọn rêu giả sử. Hồ nhỏ cần loài dài tối đa từ 8 cm trở xuống để khỏi quá chật và ăn ít nhất 20 cm² rêu mỗi ngày. Nên chọn loài nào?',
              'The table lists four supposed algae-eating fish. A small tank needs a fish at most 8 cm long so it stays compact, eating at least 20 cm² of algae daily. Which should you pick?'),
            [
              [q('Loài A, vì ăn được tới 60 cm² rêu mỗi ngày rất sạch', 'Fish A, because it eats a full 60 cm² of algae daily'),
                q('Loài A ăn rêu giỏi rồi. Còn chiều dài thì sao?', 'Species A eats plenty of algae. What about its length?')],
              [q('Loài B, vì chỉ dài tối đa 4 cm nên rất gọn trong hồ nhỏ', 'Fish B, because it stays very compact at just 4 cm long'),
                q('Loài B gọn rồi. Còn sức ăn rêu thì sao?', 'Species B is small enough. What about how much algae it eats?')],
              [q('Loài C, vì dài tối đa 6 cm và ăn tới 25 cm² rêu mỗi ngày', 'Fish C, at 6 cm max length and 25 cm² of algae daily'),
                q('Loài C đạt cả hai yêu cầu: dài tối đa 6 cm (không quá 8 cm) và ăn 25 cm² rêu (từ 20 cm² trở lên).', 'Fish C meets both limits: max 6 cm (at most 8 cm) and 25 cm² of algae (at least 20 cm²).'), true],
              [q('Loài D, vì dài 30 cm và ăn đều 10 cm² rêu mỗi ngày', 'Fish D, at 30 cm long and 10 cm² of algae every day'),
                q('Con so từng số của loài D với hai điều kiện: số nào đạt?', 'Compare each number of species D with the two rules: which one passes?')]
            ],
            q('Hồ nhỏ cần loài dài không quá 8 cm và ăn ít nhất 20 cm² rêu mỗi ngày. Loài A và D quá dài, loài B ăn quá ít; chỉ loài C (6 cm; 25 cm² mỗi ngày) đạt cả hai.', 'A small tank needs a fish no longer than 8 cm that eats at least 20 cm² of algae a day. A and D are too long, B eats too little; only C (6 cm; 25 cm² a day) meets both.'),
            { svg: figP6, alt: q('Bảng bốn loài cá dọn hồ giả sử: A 45 cm, 60 cm²; B 4 cm, 5 cm²; C 6 cm, 25 cm²; D 30 cm, 10 cm².', 'Table of four supposed tank-cleaning fish: A 45 cm, 60 cm²; B 4 cm, 5 cm²; C 6 cm, 25 cm²; D 30 cm, 10 cm².') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về kiểm tra hai khúc kênh, đo thói quen ban đêm trong hồ và khuyên em nhỏ khi hồ cá chật.',
          'Three supposed situations about checking two canals, testing night activity in a tank and advising a younger sibling when a tank gets crowded.'),
        questions: [
          mc('b8nn-a1', 'real-world',
            q('Giả sử hai kênh gần nhau: kênh trái kéo 10 lưới thì 8 lưới có cá lau kiếng, kênh phải chỉ 1 lưới; đầu kênh trái hay bị bỏ cá cảnh. Cách kiểm tra nào đúng?',
              'Suppose two nearby canals differ: 8 of 10 nets catch armored catfish in the left canal versus 1 in the right, and people often dump pet fish at the left. How do you test this?'),
            [
              [q('Đứng xem đúng một buổi trưa, không thấy ai thả thì kết luận nghi ngờ sai', 'Watch for just one midday; if no one dumps fish, rule the idea out'),
                q('Người ta có thể mang cá ra bỏ vào sáng sớm, chiều tối hoặc cuối tuần. Xem đúng một buổi trưa có đủ kết luận không?', 'People might dump fish early, late or on weekends. Is watching one single midday enough?')],
              [q('Chỉ hỏi thăm hai người đi ngang rồi ghi ngay kết quả mà không cần kéo lưới', 'Ask only two passers-by and write the conclusion without netting'),
                q('Hỏi hai người qua đường có cho biết chính xác số cá bị trả và tỉ lệ lưới ở hai kênh thay đổi ra sao không?', 'Can asking two passers-by measure how many fish are returned or how net catches change in both canals?')],
              [q('Chỉ kéo lưới đo kênh trái sau này, bỏ qua không cần theo dõi kênh phải', 'Net only the left canal later and skip tracking the right canal'),
                q('Nếu không đo song song kênh phải làm đối chứng, sao biết thay đổi là do hết thả cá hay do thời tiết cả vùng?', 'Without tracking the right canal as a comparison, how do you know changes are not just seasonal weather?')],
              [q('Đặt chỗ nhận lại cá cảnh, đếm cá trả, kéo lưới đều ở cả hai kênh nhiều tháng', 'Set up a drop-off, count returns, and net both canals monthly for months'),
                q('Có chỗ nhận cá thay vì thả, đếm số cá trả và kéo lưới giống nhau ở cả hai kênh nhiều tháng trước sau cho bằng chứng rõ nhất.', 'Offering a drop-off, counting returns and netting both canals identically over months before and after gives clear evidence.'), true]
            ],
            q('Muốn kiểm tra xem việc bỏ cá cảnh có làm kênh trái đông hẳn lên không, cần đặt điểm nhận lại cá, ghi số cá được trả và kéo lưới cùng cách ở cả hai kênh đều đặn nhiều tháng trước và sau.',
              'To test whether pet dumping crowds the left canal, set up a fish drop-off, count returns, and run identical monthly net surveys in both canals for months before and after.'),
            { svg: figA1, alt: q('Khung chia đôi: kênh trái đông cá lau kiếng, kênh phải chủ yếu cá nhỏ màu xanh; ô dấu hỏi ở bên phải.', 'Split frame: left canal packed with armored catfish, right canal mostly small blue fish; question mark box on the right.') }),
          mc('b8nn-a2', 'real-world',
            q('Giả sử muốn thử xem cá lau kiếng trong hồ có hoạt động lúc tối nhiều hơn lúc sáng không. Cách thử nào công bằng nhất?',
              'Suppose you want to test whether an armored catfish in a tank moves more in the dark than in the light. Which test is fairest?'),
            [
              [q('Cho ăn thật nhiều vào buổi tối rồi chỉ đếm cử động trong một tối duy nhất', 'Feed a huge meal at night and count movement on one night only'),
                q('Nếu buổi tối cho ăn nhiều hơn buổi sáng thì cá bơi vì tối hay vì có thêm thức ăn? Đo một tối có đủ chắc không?', 'If you feed more at night, does it move because of darkness or extra food? And is one night enough?')],
              [q('Cùng con cá, hồ, thức ăn; đếm đổi chỗ 10 phút lúc sáng và tắt đèn nhiều ngày', 'Same fish, tank and food; count moves in 10 minutes lit vs dark over days'),
                q('Giữ nguyên cá, hồ, thức ăn, chỉ đổi sáng và tắt đèn rồi lặp nhiều ngày, nhiều con giúp so sánh công bằng.', 'Keeping fish, tank and food constant while changing only light across days and individuals makes a fair test.'), true],
              [q('So một con cá lớn để ngoài nắng trưa với một con cá nhỏ nuôi trong phòng tối', 'Compare one big fish in midday sun against one small fish in a dark room'),
                q('Ở đây có tới ba điểm khác nhau cùng lúc: cỡ cá, hồ và nhiệt độ nắng trưa. Vậy sao tách riêng ảnh hưởng của ánh sáng?', 'Three things change at once here: fish size, tank and midday heat. How can you isolate light alone?')],
              [q('Gõ mạnh vào thành kiếng lúc tắt đèn xem cá có giật mình bơi nhanh hơn không', 'Tap hard on the glass with lights off to see if the fish darts faster'),
                q('Cá bơi vì trời tối, hay vì bị giật mình?', 'Is the fish moving because it is dark, or because it was startled?')]
            ],
            q('Thí nghiệm công bằng chỉ đổi một yếu tố là ánh sáng (sáng đèn và tắt đèn), giữ giống nhau con cá, hồ, thức ăn, đếm số lần đổi chỗ trong cùng 10 phút và lặp lại nhiều ngày, nhiều con.',
              'A fair test changes only light (on vs off) while keeping the same fish, tank and food, counting moves over the same 10 minutes across multiple days and individuals.'),
            { svg: figA2, alt: q('Hai khung hồ cạnh nhau: bên trái sáng đèn có cá lau kiếng, bên phải tắt đèn nền tối có cá lau kiếng; ô dấu hỏi bên phải.', 'Two side-by-side tanks: lit on the left and dark on the right, each with an armored catfish; question mark box on the right.') }),
          {
            id: 'b8nn-a3', type: 'open', kind: 'explain',
            prompt: q('Hồ kiếng ở nhà quá chật, em nhỏ định bắt con cá lau kiếng lớn mang ra thả xuống kênh gần nhà. Con sẽ khuyên em những gì và làm cách nào?',
              'The home tank is too cramped, and your younger sibling wants to catch the big armored catfish and release it into a nearby canal. What would you advise and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ hồ kiếng nhỏ có cá lau kiếng lớn bên cạnh khúc kênh nước, kèm ô dấu hỏi.', 'A neutral frame showing a large armored catfish in a small glass tank beside a canal, with a question mark box.') },
            points: [
              q('Khuyên em đừng thả ra kênh vì cá ngoại lai dễ sinh đông, lấn chỗ và thức ăn cá bản địa.', 'Tell them not to release it: alien catfish multiply fast and crowd native fish.'),
              q('Nhắc đừng cầm cá bằng tay không vì gai vây cá cứng và nhọn dễ làm đau tay.', 'Warn not to grab it bare-handed because stiff sharp fin spines can hurt.'),
              q('Nhờ người lớn dùng vợt đưa cá trả tiệm cá cảnh hoặc cho người có hồ lớn.', 'Ask an adult to net it and return it to a fish shop or someone with a large tank.')
            ],
            model: q('Đừng thả ra kênh nhé, vì cá lau kiếng là loài ngoại lai, đẻ nhiều rồi giành chỗ ở và thức ăn của cá quê. Đừng bắt tay không vì gai vây rất nhọn. Mình nhờ người lớn dùng vợt trả tiệm cá hoặc cho người có hồ lớn.',
              'Do not release it into the canal: armored catfish are alien fish that breed fast and crowd native fish out of shelter and food. Never grab it bare-handed as its fin spines are sharp. Ask an adult to net it and return it to a shop or a large tank.'),
            explain: q('Lời khuyên đầy đủ cần ba ý: không thả ra kênh để tránh lan loài ngoại lai, không cầm tay không vì gai vây cứng nhọn, và nhờ người lớn trả tiệm cá hoặc cho người có hồ lớn.',
              'A complete answer covers three points: do not release an alien fish into wild water, do not handle it bare-handed because of sharp fin spines, and ask an adult to return it to a shop or rehome it to a large tank.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 40 hạt đậu làm trứng bỏ vô tô, nhắm mắt bốc bỏ 38 hạt còn 2 hạt. Làm lại với 200 hạt đậu, bốc bỏ 190 hạt giữ lại 10 hạt. Kẻ bảng ghi số trứng và số còn lại, rồi viết 2 câu vì sao đẻ nhiều trứng thì đàn vẫn đông dù mất gần hết.',
          'At-home task: put 40 beans in a bowl as eggs, close your eyes, remove 38 and keep 2. Repeat with 200 beans, removing 190 and keeping 10. Make a small table of starting eggs and survivors, then write 2 sentences on why laying many eggs still grows a population even when most are lost.')
      },
      review: {
        cards: [
          { id: 'b8nn-r1', front: q('Cá lau kiếng từ đâu tới và vì sao lại xuất hiện nhiều ngoài kênh sông?', 'Where do armored catfish come from, and why are so many in wild canals?'),
            back: q('Cá lau kiếng là loài ngoại lai gốc Nam Mỹ, được nuôi dọn rêu hồ kiếng. Khi cá lớn quá hồ chật, nhiều người thả ra kênh rạch, từ đó chúng sinh sản và lan rộng.', 'Armored catfish are alien species from South America kept to clean tank algae. When they outgrow home tanks, people release them into canals where they breed and spread.') },
          { id: 'b8nn-r2', front: q('Những đặc điểm cơ thể nào giúp cá lau kiếng sống dai ngoài tự nhiên?', 'Which body features help armored catfish survive so well in the wild?'),
            back: q('Thân có các hàng tấm xương cứng như áo giáp và gai vây nhọn giúp cá lớn ít bị cá dữ ăn; miệng mặt dưới dạng giác bám đáy nạo rêu, bùn bã; dạ dày nhiều mạch máu lấy thêm oxygen khi ngoi đớp khí.', 'Bony armour plates and sharp fin spines deter predators; a ventral sucker mouth scrapes bottom algae and silt; a blood-rich stomach absorbs oxygen from gulped surface air.') },
          { id: 'b8nn-r3', front: q('Cá lau kiếng sinh sản và hoạt động trong ngày ra sao?', 'How do armored catfish breed and move through the day?'),
            back: q('Chúng hoạt động chủ yếu ban đêm (77–83% cử động), sinh sản gần như quanh năm (mạnh nhất tháng 7–8), đào hang ngang ở bờ đất và con đực nằm chặn cửa hang canh trứng. Đo ở sông Dinh trung bình khoảng 4 800 trứng lứa đầu mỗi con cái.', 'They are mainly nocturnal (77–83% of movement), breed nearly year-round (peaking July–August), and males guard eggs in horizontal bank burrows. Dinh River females averaged about 4,800 first-batch eggs.') },
          { id: 'b8nn-r4', front: q('Đàn cá lau kiếng đông lên tác động thế nào tới quần xã sinh vật và bờ kênh?', 'How does a growing armored catfish population affect communities and canal banks?'),
            back: q('Khi kích thước quần thể tăng nhanh, chúng giành chỗ ở và thức ăn dưới đáy, làm đổi quần xã cá bản địa. Chúng đào hang ngang sâu ở bờ đất (Florida 2006 đếm 118 hang, hang dài nhất trên 1,2 m), nhưng mức độ làm bờ lở nhanh hơn vẫn chưa đo xong.', 'Rapid population growth crowds native fish out of bottom shelter and food. They dig deep bank burrows (118 counted in Florida in 2006, longest over 1.2 m), though how much faster banks erode is still unmeasured.') },
          { id: 'b8nn-r5', front: q('Cần làm gì khi hồ cá chật và cần nhớ quy tắc an toàn nào ngoài bờ kênh?', 'What should you do when a tank gets cramped, and what canal-bank safety rules apply?'),
            back: q('Không thả cá lau kiếng ra sông, không cầm tay không vì gai vây cứng nhọn; nhờ người lớn trả tiệm cá hoặc cho người có hồ lớn. Ngoài bờ kênh, không tự xuống nước hay thò tay vô hang ở bờ; muốn coi thì đứng trên bờ với người lớn.', 'Never release armored catfish or grab them bare-handed because of sharp fin spines; ask an adult to return or rehome them. Never wade into canals or reach into bank holes; watch from the bank with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

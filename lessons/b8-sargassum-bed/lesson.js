/* Lesson: b8-sargassum-bed — Rong mơ ven biển: sao cá con cứ kéo vô ở? /
 * Brown seaweed beds: why do young fish move in?:
 * Rong mơ bám vô đá ở vùng nước nông ven biển, mọc rậm như một khu rừng thấp dưới nước. Phần lớn
 * cá con nhỏ, bơi chậm, dễ bị cá lớn ăn. Len vô giữa đám rong thì cá lớn khó thấy và khó đuổi theo;
 * trên lá rong lại có nhiều con vật nhỏ xíu cho cá con ăn, và một số loài cá, mực tới đẻ trứng ở đó.
 * Rong, cá, mực, ốc cùng với nước, đá và ánh sáng làm thành một hệ sinh thái ven bờ. Ở Khánh Hoà,
 * người ta dặn nhau vớt rong đúng mùa và chừa lại một phần để giữ chỗ ở cho quần xã mùa sau.
 * An toàn: Không tự lội biển, không trèo bãi đá. Có người rớt nước: la to, ném phao, đừng nhảy xuống,
 * gọi 114 hoặc 113. Bài mở rộng của phần Sinh vật và môi trường, KHTN 8.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * bỏ tiền tố giao thức với liên kết ngoài YouTube theo quy định công cụ):
 * - Eggertsen và cộng sự, 2017, lecaruff.com.br/uploads/site_publicacoes/Eggertsen_et_al_2017.pdf [trích]:
 *   ven biển đông Brazil, mỗi 40 m² có trung bình 32,6 con cá con trong thảm rong mơ, 11,2 con ở rạn phía trong.
 * - Chan và cộng sự, 2026, doi.org/10.1093/icesjms/fsag083 [trích]:
 *   ở Hong Kong, thảm rong mơ là nơi nương náu quan trọng của cá con; 58 loài chỉ gặp trong rong mơ.
 * - Liên hiệp các Hội KH và KT Việt Nam, vusta.vn/nguon-loi-va-thu-hoach-rong-mo-sargassum-o-ninh-thuan-p69949.html [trích]:
 *   rong mơ bám đá bằng đĩa bám, có túi chứa không khí gọi là phao, có thể dài tới 6 tới 8 m.
 * - Báo Khánh Hoà, baokhanhhoa.vn/chinh-tri/201206/mat-mua-rong-mo-hau-qua-cua-viec-khai-thac-qua-muc-2165228/ [trích]:
 *   khi vớt phải chừa gốc và đoạn thân 10 cm, chừa lại 20% bãi rong.
 * - Viện Hải dương học, 2016, vjst.vast.vn/jmst/article/download/7827/7489/33840 [trích]:
 *   thảm rong mơ trong vịnh Nha Trang là bãi đẻ và nơi lớn lên của mực lá, cá dìa, cá giò.
 * - An toàn: số gọi 114 hoặc 113 (QĐ 1166/QĐ-TTg).
 * - Video YouTube (xác minh 2027-01-01): VTV8 (https://www.youtube.com/watch?v=jjjVkPo6zKg) và
 *   Nat Geo Animals (https://www.youtube.com/watch?v=qlgAVARPAOQ — rong mơ trôi nổi giữa biển).
 *
 * Lưu ý số liệu và phạm vi: dùng thuật ngữ sinh học lớp 8, không dùng từ ngoài lớp 8. Mọi tình huống,
 * bảng bốn cách vớt rong và số liệu trong câu hỏi (nhánh rong có hạt tròn, thử rong nhựa, chim sâu bụi tre,
 * bạn Thảo, nhổ sạch rong non, 5 khung 20 m² / 80 con / 500 m², bảng A/B/C/D, lưới mắt nhỏ, chừa gốc 5 cm
 * hay 15 cm, bạn rủ lội bãi đá) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-sargassum-bed/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    rocks = D.rocks, frond = D.frond, bed = D.bed,
    smallFish = D.smallFish, bigFish = D.bigFish, boat = D.boat;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', WATER = '#e0f2fe', SAND = '#fde68a',
    SLATE = '#64748b', AMBER = '#ca8a04', GOLD = '#a16207', LEAF = '#eab308', ORANGE = '#f97316',
    NAVY = '#1e3a8a', BOAT = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|%|con|tuần|tháng|lần|giây|s|câu|khung|khúc|bụi|hạt|sợi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|%|fish|weeks?|months?|times?|sec|seconds?|s|cases?|frames?|clumps?|beans?|strips?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: seaweed bed full of young fish vs bare sand ---------- */
  var figHook = card(
    bed(18, 26, 170, 134, 5, { tall: true }) +
    smallFish(52, 82, 1) + smallFish(92, 68, -1) + smallFish(126, 98, 1) +
    smallFish(72, 118, 1) + smallFish(148, 76, -1) +
    rect(212, 26, 170, 134, WATER, SURF, 1.8, 10) +
    rect(214, 138, 166, 20, SAND, null, 0, 6) +
    same(297, 102, '?', RED, 34) +
    lab(103, 198, 'vạt rong: đông', 'bed: crowded', GOLD) +
    lab(297, 198, 'cát trống: ít', 'bare sand: few', BLUE),
    240
  );

  /* ---------- chain 1 (BEFORE c1): tall bed -> shelter from big fish -> tiny food & eggs -> ecosystem ---------- */
  var figForest = card(
    bed(30, 26, 340, 134, 8, { tall: true }) +
    lab(104, 198, 'rong bám đá', 'anchored on rock', GOLD) +
    lab(300, 198, 'nước nông', 'shallow sea', BLUE),
    240
  );

  var figShelter = card(
    bed(22, 26, 194, 134, 6, { tall: true }) +
    smallFish(64, 92, 1) + smallFish(112, 76, 1) + smallFish(154, 106, -1) + smallFish(88, 118, 1) +
    rect(226, 26, 152, 134, WATER, SURF, 1.8, 10) +
    bigFish(304, 88, -1) +
    go(264, 88, 226, 88, RED, 4.5) +
    lab(118, 198, 'cá con núp', 'young fish hide', ORANGE) +
    lab(300, 198, 'khó săn mồi', 'hard to hunt', NAVY),
    240
  );

  var figFoodEggs = card(
    bed(24, 26, 164, 134, 4, { tall: true }) +
    dot(64, 72, 3.2, RED) + dot(108, 90, 3.2, RED) + dot(142, 68, 3.2, RED) +
    smallFish(88, 82, 1) + smallFish(126, 104, -1) +
    go(198, 92, 226, 92, GREEN, 4.5) +
    bed(236, 26, 140, 134, 3, { tall: true }) +
    dot(288, 86, 4.5, '#fef08a', AMBER) + dot(298, 92, 4.5, '#fef08a', AMBER) +
    dot(308, 84, 4.5, '#fef08a', AMBER) + dot(296, 78, 4.5, '#fef08a', AMBER) +
    lab(100, 198, 'mồi trên lá', 'prey on leaf', ORANGE) +
    lab(306, 198, 'nơi đẻ trứng', 'spawning spot', GREEN),
    240
  );

  var figEcosystem = card(
    rect(22, 24, 356, 138, WATER, SURF, 2, 12, ' stroke-dasharray="6 4"') +
    dot(64, 52, 14, '#fde047', AMBER) +
    rocks(34, 140, 332, 6) +
    frond(96, 142, 74) + frond(154, 142, 80) + frond(224, 142, 72) + frond(284, 142, 78) +
    smallFish(126, 98, 1) + smallFish(192, 84, -1) + bigFish(318, 72, -1) +
    lab(100, 198, 'quần xã + đá', 'life + rock', BLUE) +
    lab(306, 198, 'hệ sinh thái', 'ecosystem', GREEN),
    240
  );

  /* ---------- real numbers visual card (exact y specs) ---------- */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', BLUE) +
    rect(18, 62, 364, 58, WATER, SURF, 2, 10) +
    lab(200, 86, 'Brazil 40 m²: ~33 / ~11', 'Brazil 40 m²: ~33 vs ~11', BLUE) +
    rect(18, 132, 364, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, 'Rong biển ta: dài 6–8 m', 'Local seaweed: 6–8 m long', GREEN),
    208
  );

  /* ---------- chain 2 (BEFORE c2): harvest wisely + safety ---------- */
  var figKeepSafe = card(
    bed(22, 28, 140, 128, 4, { tall: true }) +
    boat(92, 18, 52) +
    go(172, 92, 200, 92, GREEN, 4.5) +
    rect(210, 34, 174, 116, '#dcfce7', GREEN, 2.2, 10) +
    same(297, 78, '114 · 113', RED, 22) +
    lab(297, 104, 'cấm trèo đá', 'no wet rocks', GREEN) +
    lab(100, 198, 'vớt có chừa', 'leave some', GOLD) +
    lab(297, 198, 'giữ an toàn', 'stay safe', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    bed(20, 24, 92, 98, 3, { tall: true }) +
    smallFish(58, 72, 1) +
    go(122, 72, 150, 72, ORANGE, 4.5) +
    bed(158, 24, 92, 98, 3, { tall: true }) +
    smallFish(190, 60, 1) +
    smallFish(212, 88, 1) +
    go(260, 72, 288, 72, GREEN, 4.5) +
    bed(296, 24, 84, 98, 3, { tall: true }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'chỗ núp cá', 'safe shelter', GOLD) +
    lab(300, 176, 'mồi & trứng', 'prey & eggs', ORANGE) +
    lab(100, 234, 'hệ sinh thái', 'ecosystem', BLUE) +
    lab(300, 234, 'vớt có chừa', 'harvest wisely', GREEN),
    276
  );

  /* ---------- question figures (neutral frames, NO answers shown!) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    path('M30,126 Q70,120 112,128', GOLD, 3.2) +
    dot(54, 122, 3, LEAF, GOLD) + dot(82, 122, 3, LEAF, GOLD) +
    rect(144, 24, 112, 134, WATER, SLATE, 2.2, 10) +
    frond(200, 146, 94, { beads: true, leaves: 5 }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'sao ngọn rong dựng lên?', 'why does it stand up?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 24, 112, 134, WATER, SLATE, 2.2, 10) +
    rocks(22, 134, 96, 3) +
    same(70, 96, '1', BLUE, 32) +
    same(200, 96, '2', BLUE, 32) +
    rect(144, 24, 112, 134, WATER, SLATE, 2.2, 10) +
    rocks(152, 134, 96, 3) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'kiểm cách nào chắc nhất?', 'which test is best?', BLUE),
    244
  );

  var figP1 = card(
    bed(20, 24, 156, 136, 4, { tall: true }) +
    smallFish(78, 92, 1) + smallFish(120, 76, -1) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'chuyện nào cùng kiểu núp?', 'which shares shelter?', BLUE),
    244
  );

  var figP2 = card(
    rect(20, 24, 156, 136, WATER, SLATE, 2.2, 10) +
    rocks(32, 134, 132, 3) +
    frond(98, 136, 86, { leaves: 5 }) +
    go(188, 92, 228, 92, RED, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Thảo nhầm ở đâu?', 'where is Thao wrong?', RED),
    244
  );

  var figP3 = card(
    rect(20, 24, 156, 136, WATER, SLATE, 2.2, 10) +
    rocks(32, 134, 132, 3) +
    go(188, 92, 228, 92, ORANGE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'nhổ sạch rong non?', 'pull young seaweed?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 16, 224, 62, WATER, SURF, 2, 10) +
    lab(126, 42, '5 khung × 20 m²', '5 frames × 20 m²', BLUE) +
    rect(246, 16, 140, 62, '#fff7ed', ORANGE, 2, 10) +
    lab(316, 42, '80 con', '80 fish', ORANGE) +
    rect(14, 88, 372, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(200, 112, 'Cả thảm rộng: 500 m²', 'Whole bed: 500 m²', INK) +
    lab(200, 188, 'Ước lượng cả thảm: ? con', 'Estimate whole bed: ? fish', RED),
    232
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn cách vớt rong giả sử', 'Four harvest ways (model)', BLUE) +
    rect(10, 62, 76, 54, WATER, SLATE, 2, 6) + lab(48, 85, 'Cách', 'Way', INK) +
    rect(92, 62, 146, 54, WATER, SLATE, 2, 6) + lab(165, 85, 'Chừa (%)', 'Left (%)', INK) +
    rect(244, 62, 146, 54, WATER, SLATE, 2, 6) + lab(317, 85, 'Gốc (cm)', 'Base (cm)', INK) +

    rect(10, 122, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 158, 'A', INK, 22) +
    rect(92, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 158, '5%', INK, 22) +
    rect(244, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 158, '18 cm', INK, 22) +

    rect(10, 182, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 218, 'B', INK, 22) +
    rect(92, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 218, '45%', INK, 22) +
    rect(244, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 218, '0 cm', INK, 22) +

    rect(10, 242, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 278, 'C', INK, 22) +
    rect(92, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 278, '25%', INK, 22) +
    rect(244, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 278, '12 cm', INK, 22) +

    rect(10, 302, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 338, 'D', INK, 22) +
    rect(92, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 338, '15%', INK, 22) +
    rect(244, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 338, '6 cm', INK, 22) +

    lab(200, 386, 'Đạt ≥ 20% và gốc ≥ 10 cm?', '≥ 20% & base ≥ 10 cm?', RED),
    426
  );

  var figA1 = card(
    bed(20, 34, 156, 126, 5, { tall: true }) +
    boat(98, 18, 54) +
    path('M112,36 L136,112 M122,36 L146,112', SLATE, 2, ' stroke-dasharray="3 3"') +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'rong rậm sao cá ít hẳn?', 'thick bed, few fish?', BLUE),
    244
  );

  var figA2 = card(
    rect(14, 24, 112, 134, WATER, SLATE, 2.2, 10) +
    rocks(22, 134, 96, 3) +
    frond(70, 136, 30, { leaves: 2 }) +
    same(70, 56, '5 cm', BLUE, 22) +
    rect(144, 24, 112, 134, WATER, SLATE, 2.2, 10) +
    rocks(152, 134, 96, 3) +
    frond(200, 136, 62, { leaves: 4 }) +
    same(200, 56, '15 cm', GOLD, 22) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'so 5 cm và 15 cm sao?', 'how to compare 5 & 15?', BLUE),
    244
  );

  /* Neutral a3 figure: offshore rocks + waves + neutral ? (NO children in water or on rocks) */
  var figA3 = card(
    rect(20, 24, 156, 136, WATER, SLATE, 2.2, 10) +
    rocks(32, 132, 132, 3) +
    frond(68, 134, 52) + frond(126, 134, 56) +
    path('M36,56 Q68,44 100,56 Q132,68 164,56', SURF, 3, ' stroke-linecap="round"') +
    go(188, 92, 228, 92, SLATE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bạn rủ lội bãi đá?', 'invited onto wet rocks?', RED),
    244
  );

  var altForest = q('Thảm rong mơ vàng nâu mọc rậm trên các khối đá xám ở đáy vùng nước nông xanh nhạt.',
    'Thick golden-brown seaweed fronds grow from grey rocks across a light-blue shallow seafloor.');
  var altShelter = q('Bên trái là bốn con cá con màu cam núp giữa đám rong mơ; bên phải con cá lớn màu xanh đậm bị chặn ngoài mép rong.',
    'On the left, four tiny orange fish shelter inside seaweed fronds; on the right, a big dark-blue fish is kept out.');
  var altFoodEggs = q('Bên trái cá con ăn con vật nhỏ trên lá rong; bên phải là chùm trứng vàng đẻ giữa đám rong mơ.',
    'On the left, young fish eat tiny prey on seaweed leaves; on the right, yellow eggs rest among the fronds.');
  var altEcosystem = q('Khung nét đứt bao quanh mặt trời, nước, đá xám, rong mơ, cá con và cá lớn tạo thành một hệ sinh thái.',
    'A dashed frame encloses sunlight, water, grey rocks, seaweed, young fish and big fish forming an ecosystem.');
  var altKeepSafe = q('Thảm rong mơ có ghe nâu phía trên chỉ mũi tên sang khung nhắc đừng trèo bãi đá và gọi 114 hoặc 113.',
    'A seaweed bed beneath a brown boat points to a safety box reminding to stay off rocks and call 114 or 113.');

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
    id: 'b8-sargassum-bed',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng sinh học lớp 8. Dưới vạt rong mơ ven biển, vì sao cá con lại tụ tập đông đúc đến vậy?',
      'Grade 8 biology extension. Under brown seaweed beds near shore, why do young fish gather in crowds?'),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('quần xã', 'community'),
      q('quần thể', 'population'),
      q('sinh cảnh', 'habitat'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('chuỗi thức ăn', 'food chain'),
      q('vật ăn thịt', 'predator'),
      q('con mồi', 'prey'),
      q('mật độ', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV8', verified: '2027-01-01', title: q('Quảng Ngãi giữ rừng rong mơ dưới biển', 'Protecting the seaweed forest in Quang Ngai (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=jjjVkPo6zKg' },
      { kind: 'video', lang: 'en', source: 'Nat Geo Animals', verified: '2027-01-01', title: q('Rùa con núp trong rong mơ trôi giữa biển (tiếng Anh)', 'A young turtle shelters in drifting sargassum'), url: 'https://www.youtube.com/watch?v=qlgAVARPAOQ' }
    ],
    steps: {
      hook: {
        scenario: q('Mùa hè, cả nhà ra chơi biển Khánh Hoà. Ngồi trên thúng có đáy kiếng, con thấy dưới nước một vạt rong vàng nâu cao hơn đầu người đong đưa theo sóng; cá con nhỏ bằng hạt dưa lúc nhúc bên trong. Chèo qua bãi cát trống kế bên thì gần như không thấy con cá con nào.',
          'In summer, your family visits a beach in Khanh Hoa. Through a glass-bottomed coracle, you spot a golden-brown seaweed bed taller than a person, packed with tiny seed-sized young fish. Over the bare sand next door, almost none appear.'),
        prompt: q('Theo con, vì sao phần lớn cá con lại kéo vô vạt rong mơ thay vì bơi ngoài bãi cát trống?',
          'Why do most young fish move into the seaweed bed instead of swimming over bare sand?'),
        figure: { svg: figHook, alt: q('Bên trái là vạt rong mơ vàng nâu có nhiều cá con cam bơi giữa lá; bên phải là bãi cát trống chỉ có dấu hỏi.', 'On the left, a golden-brown seaweed bed holds many tiny orange fish; on the right, bare sand shows a question mark.') },
        options: [
          { text: q('Nước ngoài bãi cát trống quá mặn khiến cá con không bơi được', 'Water over the bare sand is too salty for young fish') },
          { text: q('Đám rong rậm giúp cá con núp cá lớn và tìm mồi nhỏ xíu', 'Thick fronds shelter young fish and hold tiny prey') },
          { text: q('Cá con vô đó chủ yếu để gặm lá rong vàng nâu cho mau lớn', 'Young fish go mainly to chew the brown seaweed leaves') }
        ],
        answer: 1,
        reveal: q('Phần lớn cá con vô đám rong mơ để **núp vật ăn thịt** và ăn các con vật nhỏ xíu sống trên lá rong. Ở vùng biển đông Brazil, các nhà khoa học đếm trên mỗi 40 m²: thảm rong mơ có chừng 33 con cá con, còn rạn phía trong chỉ chừng 11 con.',
          'Most young fish enter seaweed beds to **hide from predators** and feed on tiny animals living on the fronds. Off eastern Brazil, scientists counted about 33 young fish per 40 m² in seaweed beds versus roughly 11 on inner reefs.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là thảm rong mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use a made-up model bed. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-sargassum-bed/lab',
        tasks: [
          { id: 'b8ck-t1', auto: true, text: q('Mở Cá con nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer young fish? Get 4 cases right on the first guess.') },
          { id: 'b8ck-t2', auto: true, text: q('Mở Cái gì tác động lên rong? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What affects the seaweed? Get 4 cases right on the first guess.') },
          { id: 'b8ck-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm cá con trong thảm rong nhiều hơn hoặc ít hơn?', 'Answer for yourself, then tick: in Game 1, which changes gave more or fewer young fish in the bed?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cá con kéo vô thảm rong mơ ven biển?', 'Why do young fish gather in coastal seaweed beds?'),
            items: [
              { svg: figForest, alt: altForest,
                text: q('Rong mơ bám vô đá vùng nước nông, mọc rậm thành khu rừng thấp đong đưa dưới biển.', 'Brown seaweed anchors on shallow rocks, growing into a swaying underwater forest.') },
              { svg: figShelter, alt: altShelter,
                text: q('Cá con nhỏ, bơi chậm; len vô giữa đám rong thì cá lớn khó thấy và khó đuổi.', 'Young fish are tiny and slow; among thick fronds, big predators struggle to spot or chase them.') },
              { svg: figFoodEggs, alt: altFoodEggs,
                text: q('Trên lá rong có nhiều con vật nhỏ xíu cho cá con ăn; vài loài cá, mực còn đẻ trứng.', 'Tiny animals on the fronds feed young fish, and several fish and squid lay eggs there.') },
              { svg: figEcosystem, alt: altEcosystem,
                text: q('Rong, cá, mực, ốc cùng nước, đá, ánh sáng tạo thành một hệ sinh thái ven bờ.', 'Seaweed, fish, squid and snails with water, rock and light form a coastal ecosystem.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8ck-c1', 'explain',
              q('Giả sử vớt một nhánh rong mơ lên bờ thì mềm oặt; thả xuống nước ngọn lại dựng lên. Trên nhánh có hạt tròn bóp kêu lốp bốp. Sao ngọn dựng được?',
                'Suppose a seaweed frond flops flat on shore yet stands upright underwater. It has tiny round beads that pop when pinched. Why does its tip stand up?'),
              [
                [q('Thân rong có lõi cứng như gỗ, hễ ngâm vô nước biển thì tự cứng lại', 'The stem has a woody core that turns stiff once soaked in seawater'),
                  q('Cùng nhánh đó, vớt lên bờ thì mềm oặt; thân có lõi cứng thì có mềm vậy không?', 'On shore the same frond goes limp; would a woody core do that?')],
                [q('Sóng biển luôn đẩy thẳng từ dưới đáy lên nên nhánh nào cũng dựng đứng', 'Ocean waves always push straight up from the bottom to lift every frond'),
                  q('Sóng biển đánh tới lui theo phương ngang là chính; lúc nước êm sao ngọn rong vẫn dựng được?', 'Waves mainly sweep sideways—why can the frond still stand upright in calm water?')],
                [q('Các hạt đó là túi chứa khí, nhẹ hơn nước nên kéo ngọn lên gần nắng', 'Those beads are gas sacs, lighter than water, lifting tips toward light'),
                  q('Các túi khí nhẹ hơn nước tạo lực đẩy hướng lên, kéo ngọn rong vươn cao để đón ánh sáng.', 'Air-filled sacs are lighter than water, buoying the frond upright to catch sunlight.'), true],
                [q('Mấy hạt tròn là trái chứa nước ngọt, nặng nên kéo giữ gốc đứng vững', 'The round beads are heavy freshwater fruits that weigh the base down'),
                  q('Nếu các hạt nặng kéo xuống đáy thì ngọn rong sẽ chìm bẹp hay dựng ngược lên mặt nước?', 'If heavy beads pulled downward, would the tip sink flat or stand up toward the surface?')]
              ],
              q('Những hạt tròn bóp kêu lốp bốp là các túi chứa khí nhẹ hơn nước nhiều. Chúng nâng nhánh rong dựng đứng trong nước để lá đón được nhiều ánh sáng hơn.',
                'Those popping beads are gas-filled sacs much lighter than water. They lift the frond upright underwater so its leaves catch more sunlight.'),
              { svg: figC1, alt: q('Ba khung trung tính: nhánh rong nằm bẹp trên bờ, nhánh rong có hạt tròn dựng đứng trong nước và ô dấu hỏi.', 'Three neutral frames: a flat frond on shore, a beaded frond standing in water, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Cá con vô rong chủ yếu để ăn lá rong?” Không. Phần lớn cá con vô để núp cá lớn và ăn con vật nhỏ xíu bám trên lá.', '“Do young fish enter mainly to eat seaweed leaves?” No. Most come for shelter and tiny animals on the fronds.') },
          {
            type: 'chain',
            title: q('Hai con số thật và cách giữ rừng rong an toàn', 'Two real numbers and staying safe by the sea'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: ở Brazil mỗi 40 m² có ~33 con cá con trong rong so với ~11 con ở rạn trong; rong biển nước ta dài tới 6–8 m.', 'Two real-number boxes: in Brazil ~33 vs ~11 young fish per 40 m²; local seaweed reaches 6–8 m long.'),
                text: q('Ở Brazil: mỗi 40 m² có ~33 cá con trong rong, ~11 ở rạn trong; rong biển ta dài 6–8 m.', 'In Brazil: ~33 young fish per 40 m² in seaweed vs ~11 on inner reefs; local fronds reach 6–8 m.') },
              { svg: figKeepSafe, alt: altKeepSafe,
                text: q('Ở Khánh Hoà, người dân dặn vớt rong đúng mùa và chừa lại một phần cho quần xã.', 'In Khanh Hoa, people harvest in season and leave part of the bed for the community.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8ck-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn kiểm xem cá con tới nhiều nhờ chỗ núp chứ không nhờ ăn lá rong. Cách thử nào chắc nhất?',
                'Suppose scientists want to test whether young fish gather for shelter rather than eating seaweed leaves. Which test is best?'),
              [
                [q('Cùng bãi đá: 10 ô buộc rong nhựa sạch, 10 ô trống xen kẽ, 1 tuần đếm cá', 'Same rocks: 10 plots with clean plastic fronds, 10 bare, count fish in 1 week'),
                  q('Rong nhựa sạch không ăn được nhưng vẫn cho chỗ núp; đặt xen kẽ 10 ô trống cùng bãi giúp so công bằng.', 'Clean plastic fronds give shelter without food; alternating 10 bare plots on the same rocks gives a fair check.'), true],
                [q('Chỉ buộc rong nhựa sạch vô 10 ô trên bãi đá rồi sau 1 tuần đếm số cá con', 'Only tie clean plastic seaweed in 10 rock plots and count young fish in 1 week'),
                  q('Không có 10 ô trống đặt cạnh để so thì làm sao biết cá con tới nhiều hơn hay vẫn bằng bãi trống?', 'Without 10 bare plots alongside, how can you tell if young fish gather more than on bare rock?')],
                [q('Buộc rong nhựa ở bãi nước nông còn 10 ô để trống đặt hẳn ra bãi nước sâu', 'Tie plastic seaweed in shallow water and leave 10 bare plots in deep water'),
                  q('Đổi cả độ sâu nước lẫn có rong hay không thì sao chắc sự khác biệt là do chỗ núp?', 'Changing both water depth and shelter at once hides which factor changed fish numbers.')],
                [q('Đi hỏi các cô bán cá ngoài chợ xem cá con thích ăn lá rong hay thích núp', 'Ask fish sellers at the market whether young fish prefer eating leaves or hiding'),
                  q('Lời kể ngoài chợ có thay cho phép đếm có đối chứng ngay tại bãi đá được không?', 'Can market opinions replace a controlled field count right on the rocky bed?')]
              ],
              q('Rong nhựa mềm đã rửa sạch không phải thức ăn nhưng vẫn tạo chỗ núp. Đặt xen kẽ 10 ô có rong nhựa với 10 ô trống trên cùng bãi đá rồi đếm cá con sau 1 tuần giúp tách riêng vai trò chỗ núp.',
                'Clean soft plastic fronds offer shelter with no food. Alternating 10 plastic-frond plots and 10 bare plots on the same rocky site and counting after 1 week isolates the shelter effect.'),
              { svg: figC2, alt: q('Ba khung trung tính: hai ô đá giống nhau đánh số 1, 2 và ô dấu hỏi về cách thử chắc nhất.', 'Three neutral frames: two identical rocky plots numbered 1 and 2, and a question mark box asking which test is best.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Rong mơ là rác biển, càng vớt sạch biển càng tốt?” Không. Thảm rong là chỗ ở, nơi kiếm ăn và bãi đẻ của nhiều loài.', '“Is brown seaweed sea trash better cleared completely?” No. Seaweed beds are shelter, feeding and spawning grounds.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, thảm mẫu trò 1, bảng bốn cách vớt và số liệu câu hỏi (trừ số đo Brazil và dài 6–8 m) đều là giả sử.', 'All scenarios, Game 1 model bed, harvest table and question figures (except Brazil counts and 6–8 m length) are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không tự lội biển, không trèo bãi đá. Có người rớt nước: la to, ném phao, đừng nhảy xuống, gọi 114 hoặc 113.', 'Never wade alone or climb wet sea rocks. If someone falls in: shout, throw a float, do not jump in, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: thảm rong mơ làm chỗ núp cho cá con, cung cấp mồi nhỏ và chỗ đẻ trứng, tạo hệ sinh thái ven bờ cần vớt có chừa.', 'Summary diagram: seaweed bed shelters young fish, provides tiny prey and spawning space, forms a coastal ecosystem harvested wisely.') },
        keyPoints: [
          { svg: figForest, alt: altForest, text: q('Rong mơ bám đá nước nông, tạo rừng thấp dưới biển.', 'Brown seaweed anchors on shallow rocks as an underwater forest.') },
          { svg: figShelter, alt: altShelter, text: q('Phần lớn cá con vô rong núp cá lớn đuổi săn.', 'Most young fish hide in fronds from larger predators.') },
          { svg: figFoodEggs, alt: altFoodEggs, text: q('Lá rong có mồi nhỏ xíu; vài loài cá, mực tới đẻ trứng.', 'Fronds hold tiny prey, and several fish and squid spawn there.') },
          { svg: figEcosystem, alt: altEcosystem, text: q('Quần xã rong, cá cùng nước, đá, nắng thành hệ sinh thái.', 'Seaweed, fish, water, rock and light form one ecosystem.') },
          { svg: figKeepSafe, alt: altKeepSafe, text: q('Vớt rong đúng mùa có chừa; không trèo đá, gọi 114/113.', 'Harvest in season with reserve; stay off rocks, call 114/113.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài Hệ sinh thái nhắc lại cách quần xã và sinh cảnh gắn thành một thể thống nhất và chuỗi thức ăn vận hành ra sao.', 'Ecosystems reviews how communities and habitats unite and how food chains work.') },
          { lesson: 'b8-environment', note: q('Bài Cân bằng tự nhiên và bảo vệ môi trường cho thấy giữ gìn sinh cảnh giúp quần xã duy trì bền vững.', 'Natural balance and protecting the environment shows how protecting habitats sustains communities.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ck-p1', 'connect',
            q('Nối với bài Hệ sinh thái. Trong bãi biển, một sinh vật làm chỗ núp cho con vật nhỏ. Chuyện nào cũng cùng kiểu đó?',
              'Link to Ecosystems. On the coast, one organism shelters a small animal. Which event works the same way?'),
            [
              [q('Đàn trâu đi thành hàng gặm cỏ non dọc theo bờ đê buổi chiều', 'Water buffalo walk along a dyke grazing on fresh afternoon grass'),
                q('Ở đây cỏ là thức ăn cho trâu ăn, có phải là nơi trâu chui vô núp kẻ săn mồi không?', 'Here grass is food for the buffalo—is it a shelter where buffalo hide from predators?')],
              [q('Chim sâu nhỏ chui nhanh vô bụi tre rậm khi thấy diều hâu lượn', 'A tiny tailorbird darts into thick bamboo when a hawk circles'),
                q('Bụi tre rậm che chắn cho chim sâu khỏi diều hâu, hệt như đám rong mơ che cho cá con khỏi cá lớn.', 'Thick bamboo shields the small bird from a hawk, just as seaweed fronds shelter young fish from big fish.'), true],
              [q('Đàn ong mật bay từ vườn qua hút mật trên các bông bí vàng nở', 'Honeybees fly over to sip nectar from open yellow squash blooms'),
                q('Ong tới bông bí để hút mật làm thức ăn chứ có chui vô núp vật ăn thịt không?', 'Bees visit squash flowers for nectar—are they hiding inside from a predator?')],
              [q('Nhiều tai nấm trắng mọc dày trên khúc gỗ mục nằm ẩm sau vườn', 'Clusters of white fungi grow across a damp rotting garden log'),
                q('Nấm đang phân giải khúc gỗ mục để lấy chất dinh dưỡng, có phải con vật nhỏ núp kẻ săn mồi không?', 'Fungi are breaking down dead wood for nutrients, not hiding as small prey from predators.')]
            ],
            q('Chim sâu nhỏ chui vô bụi tre rậm để tránh diều hâu cũng giống cá con len vô thảm rong mơ tránh cá lớn: một sinh vật mọc rậm làm chỗ núp cho con mồi nhỏ.',
              'A small tailorbird hiding in thick bamboo from a hawk mirrors young fish hiding in seaweed from big fish: dense growth shelters small prey.'),
            { svg: figP1, alt: q('Thảm rong mơ có cá con núp chỉ mũi tên sang ô dấu hỏi xem chuyện nào có cùng kiểu sinh vật làm chỗ núp.', 'A seaweed bed sheltering young fish points to a question mark box asking which event shares this shelter role.') }),
          mc('b8ck-p2', 'find-error',
            q('Bạn Thảo nói: “Gốc rong mơ bám chặt vô đá để hút chất dinh dưỡng trong đá, y như rễ lúa hút từ đất.” Thảo nhầm ở đâu?',
              'Thao says: “Seaweed bases grip rocks to soak up nutrients from stone, just like rice roots drink from soil.” Where is Thao wrong?'),
            [
              [q('Rong mơ không cần bất kì chất dinh dưỡng nào vì chỉ cần ánh nắng là sống', 'Brown seaweed needs no nutrients at all and lives on sunlight alone'),
                q('Mọi sinh vật tự quang hợp vẫn cần nước và chất khoáng hoà tan; rong lấy chúng từ đâu?', 'All photosynthesising organisms still need dissolved minerals—where does seaweed get them?')],
              [q('Rong mơ thực ra trôi tự do trên mặt nước chứ không bám vô đá dưới đáy', 'This seaweed actually floats freely at the surface and never grips rocks'),
                q('Loại rong mơ trong bài bám chặt trên bãi đá nước nông; phần bám đó có nhiệm vụ gì?', 'The coastal seaweed in this lesson anchors firmly to shallow rocks—what is that grip for?')],
              [q('Đá biển chứa đầy đất bùn bên trong nên rong phải đâm rễ sâu để hút ăn', 'Sea rocks hold rich mud inside so seaweed sends deep roots in to feed'),
                q('Đá tảng cứng đặc có lớp đất bùn bên trong cho rễ đâm xuyên qua không?', 'Does solid hard rock hold soil inside for roots to grow through?')],
              [q('Gốc rong chỉ bám khỏi trôi; rong lấy chất dinh dưỡng từ nước qua thân, lá', 'The base only anchors it; seaweed absorbs nutrients from water via fronds'),
                q('Gốc rong bám đá giữ khỏi bị sóng cuốn, còn chất dinh dưỡng hoà tan được lấy trực tiếp từ nước biển.', 'The holdfast only keeps waves from sweeping it away; dissolved nutrients enter from seawater across its fronds.'), true]
            ],
            q('Gốc rong mơ chỉ làm nhiệm vụ bám chắc vô đá cho khỏi trôi theo sóng, không hút chất trong đá. Rong lấy chất dinh dưỡng hoà tan trực tiếp từ nước biển qua khắp bề mặt thân và lá.',
              'The seaweed base only grips rock to resist waves instead of feeding on stone. Seaweed takes dissolved nutrients straight from seawater across its stems and leaves.'),
            { svg: figP2, alt: q('Nhánh rong mơ bám trên khối đá xám chỉ mũi tên đỏ sang ô dấu hỏi xem lời bạn Thảo nhầm ở đâu.', 'A seaweed frond anchored on grey rock points with a red arrow to a question mark box asking where Thao is wrong.') }),
          mc('b8ck-p3', 'what-if',
            q('Giả sử năm nào người ta cũng nhổ sạch rong mơ từ lúc còn non, nhổ luôn cả gốc. Vài năm sau chuyện gì dễ xảy ra ở bãi đá đó?',
              'Suppose every year people pull out all seaweed while still young, ripping out the bases too. What is likely to happen there after a few years?'),
            [
              [q('Rong thưa dần vì không kịp sinh sản, mất gốc; cá con và cá lớn đều ít đi', 'Seaweed thins with no bases to regrow; young fish and nearby big fish drop'),
                q('Nhổ sạch khi còn non và mất cả gốc làm rong không mọc lại kịp, kéo theo cá con mất chỗ núp rồi cá lớn ít mồi.', 'Ripping out young fronds and bases stops regrowth, so young fish lose shelter and nearby big fish lose prey.'), true],
              [q('Rong năm sau mọc rậm gấp đôi vì nhổ sạch hết gốc giúp đá trống rộng hơn', 'Seaweed grows twice as thick next year because bare rock gives more room'),
                q('Không còn gốc để mọc chồi và rong non chưa kịp sinh sản thì rong mới lấy từ đâu ra nhiều hơn?', 'With no bases left and young fronds gone before reproducing, where would twice as much seaweed come from?')],
              [q('Rong có thể thưa hơn chút ít nhưng cá con vẫn đông nguyên trên bãi đá trống', 'Seaweed thins out slightly, yet young fish stay just as crowded on the bare rock'),
                q('Ngoài bãi trống không có đám rong che chắn, cá con nhỏ bơi chậm có dễ sống sót trước cá lớn không?', 'On bare rock with no dense fronds to hide in, can slow young fish survive predators as easily?')],
              [q('Cá lớn kéo tới sống đông hẳn trên bãi đá vì không còn rong vướng đường bơi', 'Big fish crowd permanently onto the bare rocks with no fronds in the way'),
                q('Khi mất bãi rong nuôi lớn cá con và mồi nhỏ, cá lớn tới đó lấy nguồn thức ăn lâu dài ở đâu?', 'Once the nursery of young fish and small prey disappears, what long-term food would keep big fish there?')]
            ],
            q('Nhổ sạch rong khi còn non và nhổ luôn gốc khiến rong không kịp sinh sản và không còn gốc mọc lại nên thưa dần; cá con mất chỗ núp nên ít đi, kéo theo cá lớn vùng biển gần đó cũng giảm.',
              'Pulling young seaweed with its bases stops reproduction and regrowth so beds thin out; young fish lose shelter and drop, and nearby larger fish decline too.'),
            { svg: figP3, alt: q('Bãi đá xám trống trơn không còn rong mơ chỉ mũi tên cam sang ô dấu hỏi xem vài năm sau chuyện gì xảy ra.', 'Bare grey rocks cleared of seaweed point with an orange arrow to a question mark box asking what happens in a few years.') }),
          {
            id: 'b8ck-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nhóm khảo sát đặt 5 khung trong thảm rong, mỗi khung 20 m², đếm được tổng cộng 80 con cá con. Cả thảm rộng 500 m². Ước lượng cả thảm có mấy con?',
              'Suppose surveyors place 5 frames of 20 m² each in a seaweed bed and count 80 young fish in total. The whole bed covers 500 m². Estimate total young fish.'),
            figure: { svg: figP4, alt: q('Ba khung ghi 5 khung nhân 20 m², đếm 80 con, cả thảm rộng 500 m²; bên dưới hỏi ước lượng cả thảm có mấy con.', 'Three boxes show 5 frames × 20 m², 80 counted, whole bed 500 m²; below asks for the estimated total.') },
            answer: 400, tolerance: 0, unit: q('con', 'fish'),
            commonErrors: [
              { value: 16, feedback: q('Số này là cho một khung hay cho cả thảm? Đề hỏi chỗ nào?', 'Is this for one frame or the whole bed? Which one is asked for?') },
              { value: 2000, feedback: q('Con đã kể đủ diện tích của mọi khung đã đếm chưa?', 'Have you included the area of every frame that was counted?') },
              { value: 80, feedback: q('Nhóm đã đếm hết cả thảm chưa, hay mới đếm một phần?', 'Did the team count the whole bed, or only part of it?') }
            ],
            wrongFeedback: q('Con kiểm lại: phần đã đếm rộng bao nhiêu, và cả thảm rộng hơn phần đó mấy lần?', 'Check again: how large is the counted part, and how many times larger is the whole bed?'),
            hint: q('Muốn ước lượng cả thảm, con cần biết trên mỗi mét vuông có chừng mấy con. Tìm số đó bằng cách nào?', 'To estimate the whole bed you need the number per square metre. How can you find that?'),
            explain: q('Diện tích đã đếm là 5 × 20 = 100 m². Mật độ cá con là 80 : 100 = 0,8 con/m². Ước lượng cả thảm rộng 500 m² có 0,8 × 500 = 400 con.',
              'Sampled area is 5 × 20 = 100 m². Density is 80 / 100 = 0.8 fish/m². For the full 500 m² bed, the estimate is 0.8 × 500 = 400 fish.')
          },
          {
            id: 'b8ck-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng từ lúc rong mọc tới khi cá lớn bơi ra xa theo đúng thứ tự xảy ra.',
              'Put these five stages from seaweed sprouting to growing fish swimming out to deeper water in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Gốc rong bám trên đá mọc ra nhánh mới', 'Seaweed bases on rocks sprout new fronds') },
              { text: q('Thảm rong lên cao, mọc thành đám rậm', 'The seaweed bed grows tall and dense') },
              { text: q('Cá mẹ bơi tới đẻ trứng trong đám rong', 'Adult fish swim in to lay eggs in the bed') },
              { text: q('Trứng nở, cá con núp giữa đám rong', 'Eggs hatch and young fish hide among fronds') },
              { text: q('Cá lớn dần, bơi ra vùng nước sâu hơn', 'Fish grow bigger and swim to deeper water') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Gốc rong mọc nhánh mới tạo thảm cao rậm; cá mẹ tới đẻ trứng; trứng nở ra cá con núp trong rong; lớn dần cá bơi ra vùng nước sâu.',
              'Bases sprout new fronds into a dense bed; adults spawn there; eggs hatch into sheltered young fish; as they grow, they swim out deeper.')
          },
          mc('b8ck-p6', 'real-world',
            q('Bảng ghi bốn cách vớt rong giả sử (chừa 5 tới 45%, gốc 0 tới 18 cm). Xã cần chừa ít nhất 20% và gốc ít nhất 10 cm. Chọn cách nào?',
              'The table shows four made-up harvest ways (5 to 45% left, 0 to 18 cm base). The village requires at least 20% left and at least 10 cm base. Which way?'),
            [
              [q('Cách A vì đoạn gốc chừa lại dài nhất bảng, tới 18 cm', 'Way A because its 18 cm base left is the longest'),
                q('Cách A chừa gốc dài thật, nhưng phần bãi rong chừa lại có đủ không?', 'Way A leaves long bases, but does it leave enough of the bed?')],
              [q('Cách B vì phần bãi rong chừa lại nhiều nhất bảng, 45%', 'Way B because 45% of the bed left is the highest'),
                q('Cách B chừa nhiều bãi thật, nhưng đoạn gốc chừa lại có đủ dài không?', 'Way B leaves much of the bed, but are the bases left long enough?')],
              [q('Cách C vì chừa 25% bãi rong và đoạn gốc 12 cm đều đạt', 'Way C because 25% bed left and 12 cm base both pass'),
                q('Cách C đạt cả hai yêu cầu: chừa 25% bãi rong và đoạn gốc 12 cm.', 'Way C meets both needs: 25% of the bed left and 12 cm bases.'), true],
              [q('Cách D vì cả phần chừa 15% lẫn gốc 6 cm đều nằm mức giữa', 'Way D because 15% left and 6 cm base sit in the middle'),
                q('Cách D có đạt được yêu cầu nào trong hai yêu cầu không?', 'Does Way D meet either of the two needs?')]
            ],
            q('Chỉ có cách C đạt cả hai mức: chừa 25% bãi và đoạn gốc 12 cm. Cách A chừa quá ít bãi (5%), cách B không chừa gốc (0 cm), còn cách D trượt cả hai.', 'Only way C meets both: 25% of the bed and 12 cm bases. Way A leaves too little of the bed (5%), way B leaves no bases (0 cm), and way D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách vớt rong giả sử: A 5%, 18 cm; B 45%, 0 cm; C 25%, 12 cm; D 15%, 6 cm; hỏi cách đạt ≥ 20% và gốc ≥ 10 cm.', 'Table of four harvest ways: A 5%, 18 cm; B 45%, 0 cm; C 25%, 12 cm; D 15%, 6 cm; asks which meets ≥ 20% and ≥ 10 cm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về bãi rong thưa cá con, so sánh độ dài gốc chừa lại và xử lí an toàn khi bạn rủ lội ra bãi đá.',
          'Three made-up cases about a bed losing young fish, comparing left base lengths, and staying safe near wet rocks.'),
        questions: [
          mc('b8ck-a1', 'real-world',
            q('Giả sử một bãi rong vẫn rậm như mọi năm mà cá con tự nhiên ít hẳn, từ tháng có ghe kéo lưới mắt nhỏ xíu. Nghi gì và kiểm sao?',
              'Suppose a seaweed bed stays thick as ever yet young fish drop sharply after boats start dragging fine-mesh nets. What to suspect and test?'),
            [
              [q('Nghi rong mọc quá rậm; xin xã nhổ bớt nửa bãi rong rồi theo dõi 2 tháng', 'Suspect overly thick seaweed; ask the village to pull half and watch 2 months'),
                q('Bãi rong vốn rậm như mọi năm; nhổ bớt rong làm cá con thêm hay mất chỗ núp?', 'The bed was just as thick before—would pulling half give young fish more or less shelter?')],
              [q('Nghi nước biển năm nay lạnh; đứng trên bờ nhìn mặt nước thêm 2 tháng nữa', 'Suspect colder seawater; watch the water surface from shore for 2 more months'),
                q('Đứng trên bờ nhìn mặt nước có kiểm chứng được tác động của lưới mắt nhỏ không?', 'Can staring at the water from shore test the impact of fine-mesh nets?')],
              [q('Nghi ốc, nhum ăn hết cá con; xin xã gom hết ốc, nhum rồi chờ 2 tháng', 'Suspect snails and urchins eat the fish; ask the village to remove them and wait 2 months'),
                q('Ốc và nhum thường gặm gì? Từ tháng rồi ở bãi này có thay đổi nào mới?', 'What do snails and urchins usually graze on? What is new at this bed lately?')],
              [q('Nghi lưới bắt cá con; xin xã 5 khúc ngưng kéo, 5 khúc như cũ, 2 tháng đếm', 'Suspect nets catch fry; 5 stretches pause netting, 5 stay, count in 2 months'),
                q('Cho 5 khúc bãi ngưng kéo lưới mắt nhỏ và giữ 5 khúc giống vậy làm đối chứng giúp kiểm rõ sau 2 tháng.', 'Pausing fine-mesh nets in 5 stretches alongside 5 control stretches tests the cause cleanly in 2 months.'), true]
            ],
            q('Bãi rong vẫn rậm mà cá con giảm ngay khi có ghe kéo lưới mắt nhỏ thì nghi lưới bắt luôn cá con. Xin xã cho 5 khúc bãi ngưng kéo lưới đó, 5 khúc giống vậy vẫn như cũ, sau 2 tháng đếm cùng một kiểu.',
              'When young fish drop right after fine-mesh netting begins in a thick bed, suspect the nets catch fry. Ask the village to pause fine-mesh netting in 5 stretches while keeping 5 similar ones, then count both after 2 months.'),
            { svg: figA1, alt: q('Bãi rong mơ rậm có ghe nâu kéo lưới phía trên chỉ mũi tên sang ô dấu hỏi xem vì sao cá con ít hẳn.', 'A thick seaweed bed beneath a brown boat dragging a net points to a question mark box asking why young fish dropped.') }),
          mc('b8ck-a2', 'real-world',
            q('Giả sử trại rong muốn biết sau 2 tháng, chừa gốc 5 cm hay 15 cm thì rong mọc lại mau hơn. Cách so nào công bằng nhất?',
              'Suppose a seaweed farm wants to know whether a 5 cm or 15 cm base regrows faster after 2 months. Which comparison is fairest?'),
            [
              [q('Cắt chừa 5 cm ở bãi nước sâu còn chừa 15 cm ở bãi nước nông, đo mỗi nơi 1 bụi', 'Leave 5 cm bases in deep water and 15 cm bases in shallow water, measuring 1 clump each'),
                q('Khác độ sâu nước và chỉ đo 1 bụi thì sao chắc nhánh dài hơn là nhờ chừa gốc 15 cm?', 'With different depths and only 1 clump each, how can you tell regrowth came from base length?')],
              [q('Cùng bãi, độ sâu, loại rong, cắt cùng ngày, mỗi kiểu 10 bụi, 2 tháng đo cm', 'Same bed, depth, species, cut same day, 10 clumps each, measure cm in 2 months'),
                q('Giữ giống hệt bãi, độ sâu, loại rong, ngày cắt và đo 10 bụi mỗi kiểu sau 2 tháng giúp so sánh công bằng.', 'Matching site, depth, species and cut date across 10 clumps each gives a fair test after 2 months.'), true],
              [q('Cắt chừa 5 cm vào đầu mùa mưa còn cắt chừa 15 cm vào giữa mùa nắng nóng', 'Cut 5 cm bases in early rainy season and 15 cm bases in peak sunny season'),
                q('Cắt ở hai mùa khác nắng mưa nhau thì sao biết khác biệt là do độ dài gốc hay do thời tiết?', 'Cutting in two different seasons mixes weather changes with base length.')],
              [q('Chỉ cắt chừa gốc 15 cm trên 10 bụi rồi sau 2 tháng đo chiều dài nhánh mới', 'Only cut 15 cm bases on 10 clumps and measure new fronds after 2 months'),
                q('Không có nhóm chừa 5 cm cắt cùng điều kiện thì lấy gì so xem kiểu nào mọc mau hơn?', 'Without a 5 cm group cut under matching conditions, what can you compare against?')]
            ],
            q('Muốn so công bằng chừa gốc 5 cm với 15 cm, cần làm trên cùng bãi, cùng độ sâu, cùng loại rong, cắt cùng ngày, mỗi kiểu 10 bụi, rồi sau 2 tháng đo nhánh dài mấy cm.',
              'For a fair comparison of 5 cm vs 15 cm bases, use the same bed, depth, species and cut day, test 10 clumps each, and measure frond length in cm after 2 months.'),
            { svg: figA2, alt: q('Ba khung trung tính: gốc rong chừa 5 cm, gốc rong chừa 15 cm và ô dấu hỏi về cách so sánh công bằng.', 'Three neutral frames: 5 cm seaweed base, 15 cm seaweed base, and a question mark box asking how to compare fairly.') }),
          {
            id: 'b8ck-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn rủ con lội ra bãi đá ngoài xa bứt rong mơ về chơi. Con nói gì và làm gì?',
              'A friend invites you to wade out to distant rocks and pull seaweed fronds to play with. What do you say and do?'),
            figure: { svg: figA3, alt: q('Bãi đá xám có sóng xanh ngoài xa chỉ mũi tên sang ô dấu hỏi xem cần nói gì và làm gì khi bạn rủ lội ra.', 'Grey offshore rocks with waves point to a question mark box asking what to say and do when invited to wade out.') },
            points: [
              q('Từ chối không đi vì bãi đá ngoài xa trơn trượt và có sóng nguy hiểm.', 'Refuse to go because offshore rocks are slippery and waves are dangerous.'),
              q('Nói với bạn rong mơ là chỗ ở và nơi núp của cá con nên không bứt.', 'Tell the friend seaweed is home and shelter for young fish, so do not pull it.'),
              q('Rủ bạn nhặt nhánh rong trôi dạt trên bờ cát, có người lớn đi cùng.', 'Suggest picking washed-up fronds on the sand instead, with an adult along.')
            ],
            model: q('Con không đi và kêu bạn đừng ra, vì bãi đá ngoài xa rất trơn lại có sóng dễ trượt ngã. Con giải thích thảm rong mơ là chỗ ở và chỗ núp của cá con nên đừng bứt. Con rủ bạn ở trên bờ cát, có người lớn đi cùng, nhặt nhánh rong trôi dạt xem cho vui.',
              'I say no and ask my friend not to go, because offshore rocks are slippery and waves can knock us down. I explain that seaweed beds shelter young fish so we should not pull them, and suggest collecting washed-up fronds on the sand with an adult.'),
            explain: q('Câu trả lời đầy đủ gồm ba ý: không đi vì đá trơn và có sóng, giải thích rong là chỗ ở của cá con nên không bứt, và rủ bạn nhặt nhánh rong trôi dạt trên cát có người lớn đi cùng.',
              'A complete reply covers three points: refuse because wet rocks and waves are unsafe, explain seaweed shelters young fish, and offer to collect washed-up fronds on the sand with an adult.')
          }
        ],
        mission: q('Làm trên bàn (hạt đậu để xa em nhỏ): cắt 30 sợi giấy màu nâu dài 10 cm; lấy hai khay giống nhau, khay A bỏ sợi giấy rối vô, khay B để trống; rải vô mỗi khay 20 hạt đậu; cho người nhà nhìn mỗi khay đúng 5 giây rồi nói đếm được mấy hạt; làm 3 lần; kẻ bảng; viết 2 câu: khay nào khó thấy hạt hơn, và chuyện đó giống gì với cá con trong rong.',
          'Tabletop activity (keep beans away from young children): cut 30 brown paper strips 10 cm long; take two identical trays, put tangled strips in Tray A and leave Tray B empty; scatter 20 beans in each; let a family member look at each tray for 5 seconds and say how many they spotted; repeat 3 times; make a table and write 2 sentences on which tray hid beans better and how it mirrors young fish in seaweed.')
      },
      review: {
        cards: [
          { id: 'b8ck-r1', front: q('Vì sao phần lớn cá con lại tập trung đông trong thảm rong mơ ven biển?', 'Why do most young fish gather in coastal brown seaweed beds?'),
            back: q('Đám rong rậm giúp cá con nhỏ, bơi chậm núp cá lớn; trên lá rong có nhiều mồi nhỏ xíu và nhiều loài còn tới đẻ trứng.', 'Thick fronds hide tiny, slow young fish from big predators, hold tiny prey on the leaves, and serve as spawning sites.') },
          { id: 'b8ck-r2', front: q('Vì sao nói “cá con vô rong chủ yếu để ăn lá rong” là chưa đúng?', 'Why is it wrong to say “young fish enter seaweed mainly to eat the leaves”?'),
            back: q('Phần lớn cá con vô thảm rong để núp vật ăn thịt và săn các con vật nhỏ xíu bám trên lá rong, chứ không chủ yếu ăn lá.', 'Most young fish enter for shelter from predators and to eat tiny animals living on the fronds rather than the leaves.') },
          { id: 'b8ck-r3', front: q('Thảm rong mơ ven biển là hệ sinh thái vì gồm những phần nào?', 'Why is a coastal brown seaweed bed an ecosystem?'),
            back: q('Vì nó gồm quần xã sinh vật (rong, cá, mực, ốc…) gắn bó với sinh cảnh vô sinh (nước biển, đá, ánh sáng).', 'Because it combines a living community (seaweed, fish, squid, snails) with its abiotic habitat (seawater, rocks, light).') },
          { id: 'b8ck-r4', front: q('Vì sao khi vớt rong mơ cần làm đúng mùa và chừa lại một phần?', 'Why must people harvest brown seaweed in season and leave part of the bed?'),
            back: q('Chừa lại một phần bãi rong và đoạn gốc giúp rong mọc lại cho mùa sau, đồng thời giữ chỗ ở cho cá con và quần xã.', 'Leaving part of the bed and the bases lets seaweed regrow next season while keeping shelter for young fish.') },
          { id: 'b8ck-r5', front: q('Cần nhớ quy tắc an toàn nào khi đi chơi vùng biển có bãi đá?', 'What safety rule must you follow near beaches with sea rocks?'),
            back: q('Không tự lội biển, không trèo bãi đá. Có người rớt nước: la to, ném phao, đừng nhảy xuống, gọi 114 hoặc 113.', 'Never wade alone or climb wet sea rocks. If someone falls in: shout, throw a float, do not jump in, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

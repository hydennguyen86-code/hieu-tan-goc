/* Lesson: p8-fishing-float — Phao câu: sao phải kẹp thêm chì cho phao chìm gần hết, chỉ ló cái đầu tăm? /
 * Fishing float: why add weight until almost all of it sinks and only the thin tip shows?:
 * Bên bờ ao, người câu thả phao xuống, chưa kẹp chì thì phao nằm nghiêng, nổi gần hết. Kẹp thêm chì, phao
 * đứng dậy, thân phao chìm hẳn, chỉ còn cái tăm mảnh có vạch màu ló lên ("cân phao"). Phao gồm ba phần:
 * tăm (ngọn) mảnh ló lên để nhìn, thân phình chiếm chỗ nhiều nước nhất tạo phần lớn lực đẩy Archimedes, và
 * chân mảnh ở dưới. Phao đứng yên khi lực đẩy của nước bằng tổng trọng lượng của phao, chì, lưỡi và mồi.
 * Thêm chì làm tổng trọng lượng tăng nên phao lún thêm tới khi phần chìm chiếm thêm đủ nước (mỗi 1 cm³ nước
 * ao bị chiếm chỗ đỡ được khoảng 1 g). Chì treo ở dưới kéo chân phao xuống còn thân nhẹ ở trên được nước
 * đẩy lên giúp phao đứng thẳng. Vì cá nhỏ chỉ rỉa nhẹ: 1 cm thân phao to (rộng 2 cm) chiếm khoảng 3,1 cm³
 * nước (cần khoảng 3,1 g), còn 1 cm tăm mảnh (rộng 2 mm) chỉ chiếm khoảng 0,03 cm³ (cần khoảng 0,03 g, dễ
 * lún hơn khoảng 100 lần). Tăm quá mảnh thì đứng xa khó nhìn và dễ rung vì gió, sóng; nước chảy cần phao
 * thân lớn, chì nặng và tăm to hơn một chút. Nước mặn có trọng lượng riêng lớn hơn nên cùng cây phao sẽ
 * nổi cao hơn một chút. Mô hình: coi miếng chì rất nhỏ nên phần nước chì chiếm chỗ không đáng kể. An toàn:
 * không ra bờ ao sông một mình, luôn có người lớn và áo phao; lưỡi câu nhọn để người lớn móc; chì là kim
 * loại độc, không cắn chì bằng răng, chạm xong rửa tay xà phòng trước khi ăn; tránh dây điện (bài mở rộng
 * của phần Lực đẩy Archimedes, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Kivsmate, How Does a Fishing Float Show a Bite?,
 *   https://kivsmate.com/learn/physics/how-does-a-fishing-float-show-a-bite [trích]:
 *   mỗi cm³ phao chìm đỡ 1 g; tăm rộng 2 mm: 1 cm khoảng 0,03 cm³; thân rộng 2 cm: 1 cm khoảng 3,1 cm³;
 *   tăm mảnh dễ lún hơn khoảng 100 lần.
 * - Spławik i Grunt, https://splawikigrunt.pl/artykuly-i-porady/splawik/splawik-i-jego-czulosc [trích]:
 *   cân phao là thêm chì tới khi chỉ còn tăm ló lên; tăm càng nhỏ càng nhạy; thân bằng gỗ nhẹ hoặc xốp.
 * - Đồ câu Dũ Li, https://www.docauduli.com/cac-thong-so-phao-cau-dai [trích]:
 *   ba phần ngọn, thân, chân; ngọn mảnh nhạy nhưng dễ rung vì gió sóng; thiếu chì nổi cao, dư chì chìm mất;
 *   nước chảy dùng thân lớn, tải chì cao.
 * - Cần Thủ Việt 17/10/2026, https://canthuviet.vn/community/1822 [trích]:
 *   tăm to tín hiệu giảm, nhỏ quá khó nhìn; ba cỡ phao 1,4 g, 1,7 g và 2 g.
 * - Đam Mê Câu Cá 8/10/2026,
 *   https://cauca.com.vn/thu-vien/can-phao-co-ban-cho-nguoi-moi-hieu-dung-truoc-khi-chinh-nhay-hay-ly [trích]:
 *   lực nâng mỗi nấc phụ thuộc đường kính tăm; phao nhạy dễ bị ảnh hưởng của gió và dòng nước.
 *
 * Lưu ý số liệu và phạm vi: nước mặn làm phao nổi cao hơn, phao nứt ngấm nước, chì là kim loại độc và
 * không cắn chì là kiến thức chung. Không dùng thuật ngữ ngoài lớp 8 (sức căng bề mặt, mômen, quán tính,
 * vi phân, độ nhạy đơn vị). Mọi tình huống, bảng và số liệu trong câu hỏi (hai phao c1, phao chìm c2, bạn
 * Khoa p2, đầm nước mặn p3, phao 1,2 g / 4,5 cm³ / 0,5 g ở p4, bảng bốn phao A/B/C/D ở p6, vết nứt a1,
 * thử hai phao a2, phao xốp tròn a3) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-fishing-float/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    checkMark = D.checkMark, crossMark = D.crossMark,
    waterBox = D.waterBox, floatRig = D.floatRig, forceArrow = D.forceArrow;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c', BODY = '#fde68a', LEAD = '#475569';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mm|cm|cm³|m|N|N\/m³|câu|vạch|kẹp)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mm|cm|cm³|m|N|N\/m³|cases?|marks?|clips?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: unweighted tilted float -> weighted upright float showing only thin tip ---------- */
  var figHook = card(
    waterBox(16, 22, 158, 140, 74) +
    floatRig(95, 74, { scale: 0.88, tilted: true, noLine: true }) +
    go(182, 92, 218, 92, AMBER, 5) +
    waterBox(226, 22, 158, 140, 74) +
    floatRig(305, 98, { scale: 0.88, lineLen: 14, baitDrop: 10 }) +
    same(354, 58, '?', RED, 32) +
    lab(95, 198, 'chưa kẹp chì', 'no lead yet', SLATE) +
    lab(305, 198, 'chỉ ló tăm?', 'tip only?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): 3 parts -> upright & balance -> 1 cm3=1 g -> thin tip vs thick body ---------- */
  var figParts = card(
    waterBox(22, 20, 166, 146, 74) +
    floatRig(105, 100, { scale: 0.9, lineLen: 14, baitDrop: 10 }) +
    path('M112,48 H198', RED, 2) +
    path('M118,98 H198', AMBER, 2) +
    path('M112,144 H198', SLATE, 2) +
    lab(294, 30, 'tăm mảnh', 'thin tip', RED) +
    lab(294, 84, 'thân phình', 'plump body', AMBER) +
    lab(294, 138, 'chân, chì', 'foot, lead', SLATE) +
    lab(200, 198, 'Ba phần của phao câu', 'Three parts of a float', BLUE),
    240
  );

  var figBalance = card(
    waterBox(22, 20, 160, 146, 74) +
    floatRig(102, 98, { scale: 0.9, lineLen: 14, baitDrop: 10 }) +
    forceArrow(62, 114, 62, GREEN) +
    forceArrow(142, 74, 126, RED) +
    path('M196,20 V166', '#cbd5e1', 2) +
    rect(210, 46, 174, 94, MIST, SURF, 2, 10) +
    same(297, 86, 'F_A = P', BLUE, 24) +
    lab(297, 110, 'đứng thẳng', 'upright', GREEN) +
    lab(102, 198, 'lực đẩy = P', 'lift = P', GREEN) +
    lab(297, 198, 'chì kéo chân', 'lead pulls foot', RED),
    240
  );

  var figOneGram = card(
    rect(26, 36, 144, 114, MIST, SURF, 2, 10) +
    same(98, 102, '1 cm³', BLUE, 28) +
    go(178, 92, 222, 92, GREEN, 5) +
    rect(230, 36, 144, 114, '#fef9c3', AMBER, 2, 10) +
    same(302, 102, '1 g', AMBER, 28) +
    lab(100, 198, 'chiếm 1 cm³', '1 cm³ water', BLUE) +
    lab(300, 198, 'đỡ được 1 g', 'holds 1 g', AMBER),
    240
  );

  var figTipVsBody = card(
    waterBox(16, 20, 166, 146, 74) +
    rect(96, 48, 6, 46, RED, LINE, 1.2, 1) +
    path('M76,74 H122', SURF, 2.2) +
    path('M198,20 V166', '#cbd5e1', 2) +
    waterBox(216, 20, 168, 146, 74) +
    ellipse(300, 78, 22, 40, BODY, AMBER, 2) +
    path('M240,74 H360', SURF, 2.2) +
    lab(99, 198, 'tăm: 0,03 g', 'tip: 0.03 g', GREEN) +
    lab(300, 198, 'thân: 3,1 g', 'body: 3.1 g', RED),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): too much lead -> too thin tip -> salt water ---------- */
  var figTooHeavy = card(
    waterBox(16, 20, 168, 146, 68) +
    floatRig(100, 94, { scale: 0.88, lineLen: 12, baitDrop: 9 }) +
    checkMark(156, 44) +
    path('M200,20 V166', '#cbd5e1', 2) +
    waterBox(216, 20, 168, 146, 68) +
    floatRig(300, 120, { scale: 0.8, lineLen: 8, baitDrop: 8, heavyLead: true }) +
    crossMark(356, 44, 10) +
    lab(100, 198, 'cân vừa đủ', 'balanced', GREEN) +
    lab(300, 198, 'dư chì: chìm', 'too heavy', RED),
    240
  );

  var figTooThin = card(
    waterBox(16, 20, 168, 146, 74) +
    floatRig(100, 98, { scale: 0.85, lineLen: 12, baitDrop: 9 }) +
    path('M32,46 Q52,38 72,46 M126,52 Q146,44 166,52', SURF, 2.2) +
    path('M200,20 V166', '#cbd5e1', 2) +
    waterBox(216, 20, 168, 146, 74) +
    floatRig(300, 98, { scale: 0.85, lineLen: 12, baitDrop: 9, thickTip: true, bigBody: true }) +
    lab(100, 198, 'mảnh: dễ rung', 'thin: shakes', AMBER) +
    lab(300, 198, 'to hơn: vững', 'thicker: calm', BLUE),
    240
  );

  var figSaltFresh = card(
    waterBox(16, 20, 168, 146, 76) +
    floatRig(100, 100, { scale: 0.85, lineLen: 12, baitDrop: 9 }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    waterBox(216, 20, 168, 146, 76, { salty: true }) +
    floatRig(300, 88, { scale: 0.85, lineLen: 12, baitDrop: 9 }) +
    lab(100, 198, 'nước ngọt', 'fresh water', SURF) +
    lab(300, 198, 'mặn: nổi cao', 'salty: higher', GREEN),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): wind/current -> crack/leak -> lead safety ---------- */
  var figCurrent = card(
    waterBox(16, 20, 168, 146, 74) +
    floatRig(100, 98, { scale: 0.82, lineLen: 12, baitDrop: 9 }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    waterBox(216, 20, 168, 146, 74) +
    floatRig(300, 98, { scale: 0.88, lineLen: 12, baitDrop: 9, bigBody: true, heavyLead: true, thickTip: true }) +
    go(226, 114, 270, 114, SURF, 4) +
    lab(100, 198, 'ao lặng', 'calm pond', SLATE) +
    lab(300, 198, 'sông chảy', 'flowing river', BLUE),
    240
  );

  var figNoLeak = card(
    waterBox(16, 20, 168, 146, 74) +
    floatRig(100, 96, { scale: 0.86, lineLen: 12, baitDrop: 9 }) +
    checkMark(156, 44) +
    path('M200,20 V166', '#cbd5e1', 2) +
    waterBox(216, 20, 168, 146, 74) +
    floatRig(300, 96, { scale: 0.86, lineLen: 12, baitDrop: 9 }) +
    path('M297,86 l5,6 l-6,5 l6,7', INK, 2) +
    crossMark(356, 44, 10) +
    lab(100, 198, 'thân kín nhẹ', 'sealed body', GREEN) +
    lab(300, 198, 'có vết nứt', 'cracked', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    waterBox(18, 16, 108, 110, 56) +
    floatRig(72, 56, { scale: 0.68, tilted: true, noLine: true }) +
    go(132, 72, 164, 72, AMBER, 4.5) +
    waterBox(170, 16, 108, 110, 56) +
    floatRig(224, 76, { scale: 0.68, lineLen: 10, baitDrop: 8 }) +
    go(284, 72, 314, 72, GREEN, 4.5) +
    waterBox(320, 16, 66, 110, 56) +
    floatRig(353, 86, { scale: 0.62, lineLen: 8, baitDrop: 6 }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'F_A = tổng P', 'F_A = total P', BLUE) +
    lab(300, 176, 'tăm mảnh nhạy', 'thin tip dips', GREEN) +
    lab(100, 234, '1 cm³ đỡ 1 g', '1 cm³: 1 g', AMBER) +
    lab(300, 234, 'mặn: nổi cao', 'salty: higher', RED),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(22, 32, 96, 118, 86) +
    floatRig(70, 86, { scale: 0.72, lineLen: 12, baitDrop: 8, lightLead: true }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(152, 32, 96, 118, 72) +
    floatRig(200, 94, { scale: 0.72, lineLen: 12, baitDrop: 8 }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'sao phao hai lún rõ hơn?', 'why does float 2 dip more?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2.2, 10) +
    waterBox(32, 34, 136, 114, 62, { bed: true }) +
    floatRig(100, 106, { scale: 0.72, lineLen: 10, baitDrop: 8, heavyLead: true }) +
    go(190, 92, 234, 92, AMBER, 5) +
    rect(246, 26, 132, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, 'chìm mất tăm: làm gì?', 'sunk under: what to do?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(22, 32, 96, 118, 86) +
    floatRig(70, 88, { scale: 0.72, lineLen: 10, baitDrop: 8, lightLead: true }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(152, 32, 96, 118, 72) +
    floatRig(200, 94, { scale: 0.72, lineLen: 10, baitDrop: 8, heavyLead: true }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'kẹp thêm chì: lực đẩy sao?', 'more lead: buoyant force?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2.2, 10) +
    waterBox(32, 34, 136, 114, 54) +
    floatRig(100, 104, { scale: 0.72, lineLen: 8, baitDrop: 7, heavyLead: true }) +
    go(190, 92, 234, 92, ORANGE, 5) +
    rect(246, 26, 132, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    244
  );

  var figP3 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(22, 32, 96, 118, 72, { salty: true }) +
    floatRig(70, 105, { scale: 0.72, lineLen: 10, baitDrop: 8 }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(152, 32, 96, 118, 72) +
    same(200, 116, '?', RED, 32) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'đầm mặn về ao ngọt?', 'lagoon to fresh pond?', BLUE),
    244
  );

  var figP4 = card(
    rect(12, 22, 80, 120, '#f8fafc', SLATE, 2, 12) +
    waterBox(18, 28, 68, 108, 62) +
    floatRig(52, 82, { scale: 0.65, lineLen: 10, baitDrop: 8 }) +
    rect(98, 18, 290, 56, MIST, SURF, 2, 10) +
    lab(243, 42, 'chìm 4,5 cm³', 'sub 4.5 cm³', BLUE) +
    rect(98, 86, 290, 56, '#fef9c3', AMBER, 2, 10) +
    lab(243, 110, 'phao 1,2 + 0,5 g', 'float 1.2 + 0.5 g', INK) +
    lab(200, 188, 'Cần kẹp ? g chì', 'Need ? g of lead', RED),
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
    lab(200, 26, 'Bốn cây phao (giả sử)', 'Four floats (made-up)', BLUE) +

    rect(10, 62, 74, 54, MIST, SLATE, 2, 6) + lab(47, 85, 'Phao', 'ID', INK) +
    rect(90, 62, 152, 54, MIST, SLATE, 2, 6) + lab(166, 85, 'Lún 1 cm', 'Dip 1 cm', INK) +
    rect(248, 62, 142, 54, MIST, SLATE, 2, 6) + lab(319, 85, 'Nhìn xa', 'See far', INK) +

    rect(10, 122, 74, 56, '#ffffff', SLATE, 2, 6, ' class="trow" data-id="A" data-g="0.02" data-m="3"') + same(47, 158, 'A', INK, 22) +
    rect(90, 122, 152, 56, '#ffffff', SLATE, 2, 6) + lab(166, 145, '0,02 g', '0.02 g', INK) +
    rect(248, 122, 142, 56, '#ffffff', SLATE, 2, 6) + same(319, 158, '3 m', INK, 22) +

    rect(10, 182, 74, 56, '#ffffff', SLATE, 2, 6, ' class="trow" data-id="B" data-g="0.04" data-m="7"') + same(47, 218, 'B', INK, 22) +
    rect(90, 182, 152, 56, '#ffffff', SLATE, 2, 6) + lab(166, 205, '0,04 g', '0.04 g', INK) +
    rect(248, 182, 142, 56, '#ffffff', SLATE, 2, 6) + same(319, 218, '7 m', INK, 22) +

    rect(10, 242, 74, 56, '#ffffff', SLATE, 2, 6, ' class="trow" data-id="C" data-g="0.09" data-m="11"') + same(47, 278, 'C', INK, 22) +
    rect(90, 242, 152, 56, '#ffffff', SLATE, 2, 6) + lab(166, 265, '0,09 g', '0.09 g', INK) +
    rect(248, 242, 142, 56, '#ffffff', SLATE, 2, 6) + same(319, 278, '11 m', INK, 22) +

    rect(10, 302, 74, 56, '#ffffff', SLATE, 2, 6, ' class="trow" data-id="D" data-g="0.3" data-m="15"') + same(47, 338, 'D', INK, 22) +
    rect(90, 302, 152, 56, '#ffffff', SLATE, 2, 6) + lab(166, 325, '0,3 g', '0.3 g', INK) +
    rect(248, 302, 142, 56, '#ffffff', SLATE, 2, 6) + same(319, 338, '15 m', INK, 22) +

    lab(200, 392, 'Chọn cây phao nào?', 'Which float fits?', RED),
    432
  );

  var figA1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(22, 32, 96, 118, 72) +
    floatRig(70, 94, { scale: 0.72, lineLen: 10, baitDrop: 8 }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterBox(152, 32, 96, 118, 72) +
    floatRig(200, 114, { scale: 0.72, lineLen: 8, baitDrop: 6, bodyFill: '#93c5fd' }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'nứt ngấm nước: sao chìm?', 'cracked body: why sink?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2.2, 10) +
    waterBox(32, 34, 136, 114, 72) +
    floatRig(70, 94, { scale: 0.72, lineLen: 10, baitDrop: 8, noBait: true }) +
    floatRig(130, 94, { scale: 0.72, lineLen: 10, baitDrop: 8, noBait: true }) +
    go(190, 92, 234, 92, AMBER, 5) +
    rect(246, 26, 132, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', RED, 36) +
    lab(200, 198, 'cây nào nhạy hơn?', 'which is more sensitive?', AMBER),
    244
  );

  /* Neutral figure for a3: plain monochrome/slate float with lead and neutral ? (NO answer cues!) */
  var figA3 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2.2, 10) +
    rect(34, 38, 132, 106, '#f8fafc', SLATE, 1.6, 6) +
    path('M36,74 H164', SLATE, 2) +
    path('M100,84 V134', LINE, 2) +
    ellipse(100, 72, 22, 22, '#e2e8f0', LINE, 1.8) +
    path('M190,92 H234 M226,86 L234,92 L226,98', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"') +
    rect(246, 26, 132, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 104, '?', INK, 36) +
    lab(200, 198, 'phao xốp tròn: sửa sao?', 'foam ball: how to fix?', INK),
    244
  );

  var altBalance = q('Phao đứng thẳng trong nước với mũi tên lực đẩy hướng lên bằng mũi tên trọng lượng hướng xuống.', 'Upright float in water with an upward buoyant-force arrow matching a downward weight arrow.');
  var altTipVsBody = q('Bên trái là đoạn tăm mảnh 0,03 g cắt mặt nước; bên phải là đoạn thân phao to 3,1 g cắt mặt nước.', 'On the left, a thin 0.03 g tip crossing the waterline; on the right, a wide 3.1 g body crossing the waterline.');
  var altOneGram = q('Khối nước 1 cm³ bên trái nối mũi tên sang cục chì 1 g bên phải.', 'A 1 cm³ cube of water on the left pointing to a 1 g lead weight on the right.');
  var altSaltFresh = q('Cùng cây phao: bên trái trong nước ngọt nổi vừa, bên phải trong nước mặn nổi cao hơn.', 'The same float: on the left in fresh water at normal height, on the right in salt water riding higher.');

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
    id: 'p8-fishing-float',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng lực đẩy Archimedes. Vì sao cân phao phải kẹp chì cho thân chìm hẳn, chỉ ló đầu tăm?',
      'Archimedes’ buoyant force extension. Why weight a fishing float so its body sinks and only the thin tip shows?'),
    terms: [
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('trọng lượng', 'weight'),
      q('trọng lượng riêng', 'specific weight'),
      q('thể tích phần chìm', 'submerged volume'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Gà Fishing', verified: '2026-12-31', title: q('Cân phao câu trong 5 phút: cắt bớt chì tới khi tăm ló bảy vạch', 'Balancing a fishing float in 5 minutes (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=hjBuZF8WyuQ' },
      { kind: 'video', lang: 'en', source: 'GPB Education', verified: '2026-12-31', title: q('Tàu nổi được nhờ đâu? Lực đẩy và phần nước bị chiếm chỗ (tiếng Anh)', 'How Do Ships Float? | Things Explained: Buoyancy'), url: 'https://www.youtube.com/watch?v=06TFRgPlmxU' }
    ],
    steps: {
      hook: {
        scenario: q('Bên bờ ao, người câu thả cây phao mới xuống nước: chưa kẹp chì thì phao nằm nghiêng, nổi gần hết. Kẹp thêm chì xong, phao đứng thẳng, cả thân phao chìm hẳn dưới nước, chỉ còn đầu tăm mảnh ló lên.',
          'By a pond, an angler drops a new float in: without lead it lies sideways, almost all above water. After adding lead, it stands upright with its whole body sunk and only the thin tip showing.'),
        prompt: q('Theo con, vì sao người câu lại kẹp thêm chì cho thân phao chìm hẳn như thế?',
          'Why do you guess anglers add lead until the float’s whole body sinks like that?'),
        figure: { svg: figHook, alt: q('Bên trái là phao chưa kẹp chì nằm nghiêng trên mặt nước; qua mũi tên sang phao đã kẹp chì đứng thẳng, chỉ ló đầu tăm kèm dấu hỏi.', 'Left shows an unweighted float lying flat; an arrow points to a weighted upright float showing only its thin tip with a question mark.') },
        options: [
          { text: q('Để giấu thân phao dưới nước cho cá khỏi thấy mà bơi đi', 'To hide the float body underwater so fish do not swim away') },
          { text: q('Để phao đứng thẳng và cá rỉa nhẹ là đầu tăm lún rõ ngay', 'To stand upright so a light nibble pulls the thin tip down') },
          { text: q('Để phao thật nặng cho gió thổi mạnh cũng không trôi nổi', 'To make the float heavy so strong wind cannot move it') }
        ],
        answer: 1,
        reveal: q('Chính xác là để **phao đứng thẳng và dễ lún khi cá rỉa nhẹ**. Nếu thân phao to còn ló trên mặt nước, cá nhỏ kéo nhẹ sẽ không làm phao tụt xuống đáng kể. Nhưng vì sao chỉ đổi từ thân to sang tăm mảnh lại khác xa đến thế?',
          'It is to **stand upright and dip easily on a light nibble**. While the plump body sticks above water, a small fish pulling lightly barely moves it. Yet why does switching from the wide body to the thin tip make such a huge difference?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'p8-fishing-float/lab',
        tasks: [
          { id: 'p8ff-t1', auto: true, text: q('Mở Tăm ló cao hơn hay thấp hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the tip show higher or lower? Get 4 cases right on the first guess.') },
          { id: 'p8ff-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'p8ff-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm đầu tăm ló cao hơn, thấp hơn hay giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made the tip show higher, lower, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu tạo phao, lực đẩy Archimedes và bí mật của đầu tăm mảnh', 'Float parts, buoyant force and the secret of the thin tip'),
            items: [
              { svg: figParts, alt: q('Phao đứng trong nước gồm tăm mảnh ở trên, thân phình ở giữa và chân mảnh nối chì ở dưới.', 'Upright float showing the thin tip on top, plump body in the middle, and thin foot with lead below.'),
                text: q('Phao gồm ba phần: tăm mảnh để nhìn, thân phình tạo phần lớn lực đẩy và chân mảnh ở dưới.', 'A float has three parts: a thin tip to watch, a plump body giving most lift, and a thin foot.') },
              { svg: figBalance, alt: altBalance,
                text: q('Chì kéo chân xuống, nước đẩy thân lên nên phao đứng thẳng; phao yên khi lực đẩy bằng tổng trọng lượng.', 'Lead pulls the foot down while water lifts the body upright; it rests when buoyant force equals total weight.') },
              { svg: figOneGram, alt: altOneGram,
                text: q('Trong nước ao, mỗi 1 cm³ phao chìm chiếm chỗ 1 cm³ nước nên đỡ được khoảng 1 g.', 'In pond water, each 1 cm³ submerged displaces 1 cm³ of water and supports about 1 g.') },
              { svg: figTipVsBody, alt: altTipVsBody,
                text: q('1 cm tăm rộng 2 mm chỉ cỡ 0,03 cm³ (0,03 g), còn 1 cm thân rộng 2 cm tới 3,1 g.', '1 cm of a 2 mm tip is about 0.03 cm³ (0.03 g), while 1 cm of a 2 cm body is 3.1 g.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8ff-c1', 'explain',
              q('Giả sử hai phao giống hệt: phao một kẹp chì nhẹ nên nửa thân còn ló, phao hai chỉ ló tăm. Cá rỉa nhẹ như nhau, sao phao hai lún rõ hơn?',
                'Suppose two identical floats have different lead: float one shows half its body, float two shows only its tip. With the same light nibble, why does float two dip clearly?'),
              [
                [q('Phao hai nặng chì hơn nên hễ cá chạm là tự kéo tuột xuống đáy', 'Float two has more lead so any touch pulls it straight down'),
                  q('Lúc chưa có cá rỉa, lực đẩy nước lên phao hai đã cân bằng hoàn toàn với cả phao lẫn chì rồi mà.', 'Before any nibble, water’s buoyant force on float two already balanced both float and lead completely.')],
                [q('Phao một nổi cao hơn nên nước đẩy thân phao yếu hơn phao hai', 'Float one rides higher so water pushes its body much less'),
                  q('Lúc phao một lún thêm 1 cm, phần thân to hay phần tăm mảnh phải chìm thêm xuống nước?', 'When float one sinks 1 cm more, is it the wide body or the thin tip that has to go underwater?')],
                [q('1 cm đầu tăm chiếm ít nước hơn nhiều so với 1 cm thân phao', '1 cm of thin tip displaces far less water than 1 cm of body'),
                  q('Đầu tăm rất mảnh nên chỉ một lực kéo nhỏ đã đủ nhấn tăm lún xuống rõ rệt.', 'Because the tip is so thin, even a tiny downward pull sinks it noticeably.'), true],
                [q('Đầu tăm nhọn và trơn hơn nên đâm xuyên mặt nước dễ hơn thân', 'The smooth pointed tip slices through water easier than body'),
                  q('Hai phần cùng đứng yên ngập trong nước, điều gì quyết định lực cần thêm để nhấn chìm thêm 1 cm?', 'Both sit quietly in water; what actually sets the extra force needed to submerge 1 cm more?')]
              ],
              q('Muốn nhấn phao lún thêm 1 cm, lực kéo phải thắng phần lực đẩy tăng thêm của đoạn 1 cm mới chìm. Đoạn 1 cm tăm mảnh chiếm chỗ ít nước hơn thân to khoảng 100 lần nên lực kéo nhỏ đã làm tăm lún rõ.',
                'Sinking a float by 1 cm must overcome the added buoyant force of that 1 cm slice. A 1 cm thin tip displaces roughly 100 times less water than a wide body, so a tiny tug dips it clearly.'),
              { svg: figC1, alt: q('Ba khung trung tính: phao một ló nửa thân, phao hai chỉ ló tăm và ô dấu hỏi vì sao phao hai lún rõ hơn.', 'Three neutral frames: float one showing half body, float two showing tip only, and a question mark box asking why float two dips more.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Đã kẹp chì thì phao nào cũng chìm?” Không. Phao chỉ chìm khi cả bộ nặng hơn lực đẩy lớn nhất mà nó nhận được.', '“Does lead make every float sink?” No. A float sinks only when the whole rig outweighs the greatest buoyant force it can get.') },
          {
            type: 'chain',
            title: q('Dư chì, cỡ đầu tăm và sự khác nhau giữa nước ngọt với nước mặn', 'Too much lead, tip thickness and fresh versus salty water'),
            items: [
              { svg: figTooHeavy, alt: q('Bên trái là phao cân vừa đủ có dấu tích; bên phải là phao dư chì chìm hẳn xuống nước bị gạch chéo.', 'On the left, a properly balanced float with a tick; on the right, an over-weighted sunk float crossed out.'),
                text: q('Chì nặng hơn mức lực đẩy lớn nhất của cả phao thì phao chìm hẳn khỏi mặt nước.', 'When lead exceeds the float’s maximum buoyant lift, the whole float sinks under the surface.') },
              { svg: figTooThin, alt: q('Bên trái là phao tăm quá mảnh bị gió làm rung; bên phải là phao tăm to hơn đứng vững hơn.', 'On the left, an ultra-thin tip shaking in breeze; on the right, a slightly thicker tip staying steady.'),
                text: q('Tăm không làm mảnh mãi được: mảnh quá thì đứng xa khó thấy, gặp gió sóng nhỏ đã rung.', 'Tips cannot be infinitely thin: too thin is hard to spot from afar and shakes in light wind or ripples.') },
              { svg: figSaltFresh, alt: altSaltFresh,
                text: q('Nước mặn có trọng lượng riêng lớn hơn nước ngọt nên cùng cây phao ấy sẽ nổi cao hơn một chút.', 'Salt water has greater specific weight than fresh water, so the exact same float rides a little higher.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8ff-c2', 'real-world',
              q('Giả sử thả phao mới xuống ao thì cả phao chìm mất hẳn, dù miếng chì chưa chạm đáy. Người câu nên làm gì để đầu tăm ló lên lại?',
                'Suppose a new float sinks completely out of sight even though the lead has not touched bottom. What should the angler do so the tip shows again?'),
              [
                [q('Cắt bớt từng chút chì rồi thả lại cho ló tăm', 'Trim off tiny bits of lead and test until the tip shows'),
                  q('Giảm bớt khối lượng chì giúp tổng trọng lượng nhỏ hơn lực đẩy lớn nhất để đầu tăm nhô lên.', 'Reducing lead lowers total weight below maximum buoyant lift so the tip rises back above water.'), true],
                [q('Kẹp thêm một mẩu chì nữa cho chân phao đứng vững hơn', 'Clip on one more bit of lead so the foot stands steadier'),
                  q('Phao đang chìm hẳn tức là tổng trọng lượng đã lớn hơn lực đẩy. Thêm chì sẽ kéo phao lên hay kéo xuống nữa?', 'Sinking completely means total weight already beats buoyant force. Will more lead pull it up or deeper?')],
                [q('Thay dây câu dài hơn để phao dễ nổi lên', 'Switch to a longer fishing line so the float rises easier'),
                  q('Miếng chì vẫn đang lơ lửng không chạm đáy. Thay dây dài hơn có làm phao và chì nhẹ bớt không?', 'The lead is already hanging clear of the bottom. Does a longer line make float and lead lighter?')],
                [q('Sơn lại đầu tăm màu sáng hơn để nhìn rõ dưới mặt nước', 'Paint the tip a brighter colour to see it underwater'),
                  q('Phao đang nằm hẳn dưới nước; đổi màu sơn có giúp đầu tăm nổi lên khỏi mặt ao không?', 'The float sits completely underwater; will brighter paint lift the tip above the surface?')]
              ],
              q('Cả phao chìm mất khi chì chưa chạm đáy nghĩa là tổng trọng lượng lớn hơn lực đẩy tối đa của phao. Cắt bớt từng chút chì làm giảm trọng lượng tới khi đầu tăm ló lên vừa ý.',
                'Sinking out of sight while the lead hangs freely means total weight exceeds the float’s maximum lift. Trimming tiny bits of lead lowers weight until the tip shows at the desired height.'),
              { svg: figC2, alt: q('Phao chìm hẳn dưới nước với chì lơ lửng chưa chạm đáy, chỉ mũi tên sang ô dấu hỏi nên làm gì.', 'A fully submerged float with lead hanging clear of the bottom points to a question mark box asking what to do.') })
          },
          {
            type: 'chain',
            title: q('Chọn phao theo chỗ câu và giữ thân phao luôn kín', 'Matching floats to water conditions and keeping the body sealed'),
            items: [
              { svg: figCurrent, alt: q('Bên trái là ao lặng dùng phao nhỏ; bên phải là sông chảy dùng phao thân lớn, chì nặng và tăm to hơn.', 'On the left, a calm pond with a small float; on the right, a flowing river with a larger body, heavier lead and thicker tip.'),
                text: q('Chỗ nước chảy hay có gió cần phao thân lớn, tải chì cao và tăm to hơn để đỡ rung lệch.', 'Flowing or windy water needs a larger body, heavier lead and slightly thicker tip so it stays steady.') },
              { svg: figNoLeak, alt: q('Bên trái là thân phao kín nổi đúng mức có dấu tích; bên phải là thân có vết nứt bị gạch chéo.', 'On the left, a sealed float riding properly with a tick; on the right, a float with a cracked body crossed out.'),
                text: q('Thân phao bằng gỗ nhẹ hay xốp, sơn kín; trước khi thả, người câu xem kĩ có vết nứt không.', 'Bodies are light wood or foam sealed with paint; anglers check for cracks before casting.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ví dụ thật: 1 cm tăm rộng 2 mm cần khoảng 0,03 g để lún, còn 1 cm thân rộng 2 cm cần khoảng 3,1 g, chênh nhau cỡ 100 lần.', 'Real example: sinking 1 cm of a 2 mm tip takes about 0.03 g, whereas 1 cm of a 2 cm body takes about 3.1 g—roughly 100 times more.') },
          { type: 'callout', kind: 'myth', text: q('“Phao đứng yên là hết lực tác dụng?” Không: lực đẩy Archimedes lên trên và tổng trọng lượng xuống dưới vẫn luôn tác dụng và cân bằng nhau.', '“Are there no forces on a still float?” No: upward buoyant force and downward total weight still act and balance each other.') },
          { type: 'callout', kind: 'model', text: q('Trong bài coi miếng chì rất nhỏ nên thể tích nước chì chiếm chỗ không đáng kể. Mọi số liệu bài tập và trò 1 đều giả sử.', 'Here the lead is treated as tiny so its displaced water is negligible. All exercise figures and Game 1 cases are made up.') },
          { type: 'callout', kind: 'warning', text: q('Đi câu luôn có người lớn và áo phao; để người lớn móc lưỡi câu; chì độc, không cắn chì, rửa tay xà phòng; tránh dây điện.', 'Never go near ponds alone—always go with adults and a life jacket; adults handle sharp hooks; lead is toxic—never bite it, wash hands; stay clear of power lines.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: phao nằm nghiêng khi chưa kẹp chì, đứng thẳng ló tăm khi cân đủ chì, lún rõ khi cá rỉa; bốn ý gồm cân bằng lực, tăm mảnh nhạy, 1 cm³ đỡ 1 g và nước mặn nổi cao.', 'Summary diagram: flat unweighted float, upright balanced float, dipping tip; four points cover force balance, thin-tip sensitivity, 1 cm³ per 1 g, and riding higher in salt water.') },
        keyPoints: [
          { svg: figBalance, alt: altBalance, text: q('Phao đứng yên khi lực đẩy Archimedes bằng tổng trọng lượng.', 'A float rests when Archimedes’ buoyant force equals total weight.') },
          { svg: figTipVsBody, alt: altTipVsBody, text: q('Tăm mảnh chiếm ít nước nên cá rỉa nhẹ đã lún rõ.', 'A thin tip displaces little water, dipping on light nibbles.') },
          { svg: figOneGram, alt: altOneGram, text: q('Mỗi 1 cm³ phao chìm trong nước ao đỡ được khoảng 1 g.', 'Each 1 cm³ submerged in pond water supports roughly 1 g.') },
          { svg: figSaltFresh, alt: altSaltFresh, text: q('Nước mặn trọng lượng riêng lớn hơn làm phao nổi cao hơn.', 'Denser salt water has greater specific weight, making floats ride higher.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Bài Lực đẩy Archimedes giải thích công thức F_A = d · V và điều kiện cân bằng F_A = P của cây phao.', 'Buoyancy explains F_A = d · V and the F_A = P balance that holds a fishing float upright.') },
          { lesson: 'p8-density', note: q('Bài Khối lượng riêng giúp hiểu vì sao nước mặn nặng hơn nước ngọt trên mỗi cm³ nên đẩy phao nổi cao hơn.', 'Density explains why salt water has more mass per cm³ than fresh water and pushes the float higher.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ff-p1', 'connect',
            q('Nối với bài Lực đẩy Archimedes. Phao đang nổi yên rồi được kẹp thêm chì để chìm sâu hơn và đứng yên trở lại. Lực đẩy của nước lúc sau so với lúc đầu thế nào?',
              'Link to Buoyancy. A floating bobber gets extra lead clipped on, sinks deeper, and rests again. How does the water’s buoyant force now compare with before?'),
            [
              [q('Nhỏ hơn, vì phao đã bị kéo chìm sâu hơn xuống dưới nước', 'Smaller, because the float was pulled deeper underwater'),
                q('Trong công thức F_A = d · V, khi phao chìm sâu hơn thì thể tích phần chìm V tăng hay giảm?', 'In F_A = d · V, when a float sinks deeper, does submerged volume V grow or shrink?')],
              [q('Bằng nhau, vì vẫn thả cây phao ấy trong ao', 'Equal, because the exact same float sits in the same pond'),
                q('Nước ao giữ nguyên d, nhưng phao có giữ nguyên thể tích phần chìm V sau khi thêm chì không?', 'Pond water keeps the same d, yet did submerged volume V stay unchanged after adding lead?')],
              [q('Bằng không, vì phao đang đứng yên trên mặt ao không di chuyển', 'Zero, because the float sits still on the pond without moving'),
                q('Nếu nước không đẩy lên nữa thì trọng lượng của phao và chì sẽ kéo phao đi đâu?', 'If water stopped pushing up, where would the weight of float and lead pull it?')],
              [q('Lớn hơn, vì phần phao chìm chiếm nhiều nước hơn', 'Larger, because the deeper float displaces more pond water'),
                q('Phần chìm V lớn hơn trong cùng nước ao làm lực đẩy F_A tăng lên để cân bằng trọng lượng mới.', 'A larger submerged volume V in the same water increases F_A to balance the heavier total weight.'), true]
            ],
            q('Khi kẹp thêm chì, phao chìm sâu hơn nên thể tích phần chìm V tăng. Theo F_A = d · V, lực đẩy Archimedes tăng lên cho đúng bằng tổng trọng lượng mới của phao và chì.',
              'Adding lead makes the float sink deeper, increasing submerged volume V. By F_A = d · V, buoyant force grows until it matches the new total weight of float and lead.'),
            { svg: figP1, alt: q('Ba khung trung tính: phao ít chì nổi cao, phao nhiều chì chìm sâu hơn và ô dấu hỏi về lực đẩy lúc sau.', 'Three neutral frames: lightly weighted float riding high, heavier float sitting deeper, and a question mark box about buoyant force.') }),
          mc('p8ff-p2', 'find-error',
            q('Cả cây phao vừa chìm hẳn vì dư chì. Bạn Khoa nói: “Cứ chờ, phao càng xuống sâu thì lực đẩy càng mạnh, rồi nó sẽ tự dừng.” Bạn Khoa nhầm ở đâu?',
              'A float has just gone fully under with too much lead. Khoa says: “Wait. The deeper it goes, the stronger the buoyant force, so it will stop.” Where is Khoa wrong?'),
            [
              [q('Đã chìm hẳn thì phần chìm không lớn thêm, lực đẩy giữ nguyên', 'Once fully under, no more volume goes under, so the force stays'),
                q('V là phần chìm. Cả cây phao đã nằm trong nước thì V không còn chỗ để tăng.', 'V is the part under water. With the whole float under, V has no room to grow.'), true],
              [q('Càng xuống sâu lực đẩy càng yếu dần nên phao chìm nhanh hơn', 'The force fades with depth, so the float sinks faster'),
                q('Trong F_A = d · V có đại lượng nào là độ sâu không?', 'Does F_A = d · V have any quantity for depth?')],
              [q('Phao đã chìm hẳn thì nước không còn đẩy phao lên nữa', 'Once fully under, water no longer pushes the float up'),
                q('Con dìm quả bóng nhỏ dưới nước rồi buông tay. Lúc còn chìm, có gì đẩy nó lên không?', 'Hold a small ball under water and let go. While still under, does anything push it up?')],
              [q('Xuống sâu thì chì nhẹ bớt nên phao sẽ tự nổi trở lại', 'Lead gets lighter deep down, so the float will rise again'),
                q('Miếng chì có mất đi chút nào khi xuống sâu hơn không?', 'Does the lead lose any of itself on the way down?')]
            ],
            q('Lực đẩy phụ thuộc trọng lượng riêng của nước và thể tích phần chìm, không phụ thuộc độ sâu. Phao dư chì sẽ xuống mãi tới khi chì chạm đáy.',
              'Buoyant force depends on the specific weight of water and the volume under water, not on depth. A float with too much lead keeps going until the lead touches the bottom.'),
            { svg: figP2, alt: q('Cả cây phao và chì nằm dưới mặt nước; mũi tên chỉ sang ô dấu hỏi.', 'The whole float and its lead are under water; an arrow points to a question mark box.') }),
          mc('p8ff-p3', 'what-if',
            q('Giả sử người câu cân phao ở đầm nước mặn cho tăm chỉ ló một vạch, rồi đem nguyên cả bộ về thả ở ao nước ngọt. Phao sẽ thế nào?',
              'Suppose an angler balances a float in a salty lagoon so that one band of the tip shows, then drops the same rig into a freshwater pond. What happens?'),
            [
              [q('Ló cao hơn, vì nước ngọt nhẹ nên phao dễ nổi lên', 'It rides higher, since light fresh water lets it float easily'),
                q('Mỗi 1 cm³ nước ngọt đỡ được nhiều gam hơn hay ít gam hơn nước mặn?', 'Does each 1 cm³ of fresh water hold up more grams than salt water, or fewer?')],
              [q('Vẫn ló một vạch, vì phao, chì và mồi không đổi', 'It still shows one band, since float, lead and bait are the same'),
                q('Cả bộ vẫn nặng như cũ. Còn d trong F_A = d · V thì sao?', 'The rig weighs the same. What about d in F_A = d · V?')],
              [q('Tụt xuống, có thể chìm hẳn, phải bớt chì', 'It drops and may go fully under, so lead must come off'),
                q('Nước ngọt có d nhỏ hơn nên phải chìm nhiều hơn mới đủ lực đẩy, mà tăm chỉ còn dư một vạch.', 'Fresh water has a smaller d, so more must go under, yet only one band is left to give.'), true],
              [q('Nằm nghiêng, vì nước ngọt không giữ được chì', 'It lies on its side, since fresh water cannot hold the lead'),
                q('Miếng chì vẫn treo dưới chân phao. Nó còn kéo chân phao xuống không?', 'The lead still hangs below the foot. Does it still pull the foot down?')]
            ],
            q('Cả bộ vẫn nặng như cũ nên cần lực đẩy như cũ. Nước ngọt có trọng lượng riêng nhỏ hơn, phần chìm phải lớn hơn. Vì thế đổi chỗ câu thì phải cân lại phao.',
              'The rig weighs the same, so it needs the same buoyant force. Fresh water has a smaller specific weight, so more of the float must go under. That is why floats are rebalanced at each new spot.'),
            { svg: figP3, alt: q('Khung đầu là phao trong đầm nước mặn; khung giữa là ao nước ngọt có dấu hỏi; khung cuối là ô dấu hỏi.', 'First frame: a float in a salty lagoon. Middle frame: a freshwater pond with a question mark. Last frame: a question mark box.') }),
          {
            id: 'p8ff-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử phao nặng 1,2 g; khi cân đúng, phần chìm chiếm 4,5 cm³ nước (mỗi 1 cm³ nước đỡ 1 g). Lưỡi và mồi nặng 0,5 g. Cần kẹp bao nhiêu gam chì?',
              'Suppose a float has mass 1.2 g; when balanced, it displaces 4.5 cm³ of water (each 1 cm³ supports 1 g). Hook and bait are 0.5 g. How many grams of lead are needed?'),
            figure: { svg: figP4, alt: q('Phao trong nước cạnh khung ghi chìm 4,5 cm³ đỡ 4,5 g và khung ghi phao 1,2 g, mồi 0,5 g; bên dưới hỏi cần kẹp mấy gam chì.', 'Float in water beside boxes showing 4.5 cm³ (4.5 g) and float 1.2 g, bait 0.5 g; below asks how many grams of lead are needed.') },
            answer: 2.8, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 3.3, feedback: q('Con mới trừ phần nặng của phao (1,2 g) mà quên lưỡi và mồi nặng 0,5 g đấy.', 'You subtracted the float’s 1.2 g yet forgot the 0.5 g hook and bait.') },
              { value: 4.5, feedback: q('4,5 g là tổng cả phao, chì, lưỡi và mồi mà lực đẩy đỡ được. Bản thân phao, lưỡi và mồi đã chiếm bao nhiêu gam?', '4.5 g is the total mass of float, lead, hook and bait supported by lift. How much do float, hook and bait take up?') },
              { value: 6.2, feedback: q('Con đã cộng hết các số lại rồi. Tổng phao, chì, lưỡi và mồi phải bằng mức lực đẩy đỡ được chứ?', 'You added all the numbers together. Should float plus lead plus hook and bait equal what buoyant lift supports?') }
            ],
            wrongFeedback: q('Khi phao đứng yên, tổng trọng lượng cả bộ bằng lực đẩy của 4,5 cm³ nước. Trong đó phao, lưỡi và mồi đã chiếm sẵn mấy gam?', 'When balanced, total weight matches the lift of 4.5 cm³ of water. How many grams are already taken by float, hook and bait?'),
            hint: q('Lực đẩy của 4,5 cm³ nước đỡ được tổng cộng bao nhiêu gam, và phao cùng lưỡi mồi đã nặng mấy gam?', 'How many grams in total does 4.5 cm³ of water support, and how much do float, hook and bait weigh together?'),
            explain: q('Khi đứng yên, lực đẩy Archimedes của 4,5 cm³ nước cân bằng tổng trọng lượng ứng với 4,5 g. Trừ phần phao (1,2 g) và lưỡi mồi (0,5 g), lượng chì cần kẹp là 4,5 − 1,2 − 0,5 = 2,8 g.',
              'At rest, the buoyant force of 4.5 cm³ of water balances a total weight matching 4.5 g. Subtracting the float (1.2 g) and hook with bait (0.5 g) leaves 4.5 − 1.2 − 0.5 = 2.8 g of lead.')
          },
          {
            id: 'p8ff-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc khi cân một cây phao mới theo đúng thứ tự từ lúc bắt đầu tới lúc sẵn sàng câu.',
              'Put these five steps of balancing a new fishing float in the right order, from start to ready to fish.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Kẹp lượng chì nặng hơn mức phao đỡ được', 'Clip on more lead than the float can support') },
              { text: q('Thả xuống, cả phao chìm khỏi mặt nước', 'Drop it in so the whole float sinks out of sight') },
              { text: q('Cắt bớt từng mẩu chì nhỏ rồi thả lại', 'Trim off tiny bits of lead and test again') },
              { text: q('Tăm ló lên bảy vạch thì ngừng cắt chì', 'Stop trimming once seven marks of the tip show') },
              { text: q('Móc mồi vào, tăm hạ xuống còn vài vạch', 'Add bait so the tip lowers to a few marks') }
            ],
            wrongFeedback: q('Con kiểm từng cặp việc liền nhau: việc đứng trước đã tạo đúng tình huống cho việc ngay sau chưa?', 'Check each neighbouring pair: does the earlier step set up what the next step needs?'),
            hint: q('Muốn thấy phao chìm rồi cắt bớt chì dần cho tới khi ló bảy vạch, việc nào phải làm trước?', 'To watch the float sink and trim lead down until seven marks show, which step must come first?'),
            explain: q('Người câu kẹp chì hơi dư rồi thả xuống cho phao chìm hẳn. Sau đó cắt bớt từng mẩu chì nhỏ và thả thử tới khi tăm ló bảy vạch thì dừng, rồi mới móc mồi cho tăm hạ xuống còn vài vạch.',
              'Anglers start with slightly too much lead so the float sinks under. They trim tiny bits and retest until seven tip marks show, then add bait so the tip settles down to a few marks.')
          },
          mc('p8ff-p6', 'real-world',
            q('Bảng ghi bốn phao giả sử: số gam làm tăm lún 1 cm và tầm nhìn rõ. Cần đứng cách 6 m vẫn thấy và cú rỉa 0,06 g làm lún ít nhất 1 cm. Chọn cây nào?',
              'The table lists four made-up floats: grams to dip 1 cm and max viewing range. You must see clearly from 6 m and a 0.06 g nibble must dip at least 1 cm. Which fits?'),
            [
              [q('Phao A vì chỉ cần 0,02 g đã làm đầu tăm lún đủ 1 cm', 'Float A because only 0.02 g dips the tip by 1 cm'),
                q('Phao A rất nhạy, nhưng tầm nhìn rõ xa nhất chỉ 3 m. Đứng cách 6 m có nhìn thấy đầu tăm không?', 'Float A is very sensitive, yet its viewing range is only 3 m. Can you see it clearly from 6 m?')],
              [q('Phao B vì nhìn rõ tới 7 m và chỉ 0,04 g đã lún 1 cm', 'Float B because it is clear at 7 m and 0.04 g dips 1 cm'),
                q('Phao B đáp ứng cả hai: nhìn rõ tới 7 m (hơn 6 m) và chỉ cần 0,04 g (nhỏ hơn 0,06 g) để lún 1 cm.', 'Float B meets both needs: clear to 7 m (over 6 m) and needs only 0.04 g (under 0.06 g) to dip 1 cm.'), true],
              [q('Phao C vì nhìn rõ tới 11 m, xa hơn nhiều mức 6 m', 'Float C because it stays clear to 11 m, well past 6 m'),
                q('Phao C cần tới 0,09 g mới lún 1 cm. Vậy cú rỉa 0,06 g có làm tăm lún được 1 cm không?', 'Float C needs 0.09 g to dip 1 cm. Will a 0.06 g nibble manage to dip it by 1 cm?')],
              [q('Phao D vì đầu tăm lớn nhìn rõ xa nhất tới tận 15 m', 'Float D because its thick tip stays clear out to 15 m'),
                q('Phao D cần tới 0,3 g mới lún 1 cm, gấp năm lần cú rỉa 0,06 g đấy.', 'Float D needs 0.3 g to dip 1 cm, which is five times larger than a 0.06 g nibble.')]
            ],
            q('Đứng cách 6 m nên tầm nhìn phải từ 6 m trở lên (loại A chỉ 3 m). Cú rỉa 0,06 g phải làm lún ít nhất 1 cm nên mức cần để lún 1 cm không quá 0,06 g (loại C 0,09 g và D 0,3 g). Chỉ có phao B đạt cả hai.',
              'Standing 6 m away requires at least 6 m range (ruling out A at 3 m). A 0.06 g nibble must dip at least 1 cm, so grams per cm must be at most 0.06 g (ruling out C at 0.09 g and D at 0.3 g). Only B fits both.'),
            { svg: figP6, alt: q('Bảng bốn phao giả sử: A 0,02 g và 3 m; B 0,04 g và 7 m; C 0,09 g và 11 m; D 0,3 g và 15 m.', 'Table of four made-up floats: A 0.02 g and 3 m; B 0.04 g and 7 m; C 0.09 g and 11 m; D 0.3 g and 15 m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh vết nứt thân phao, chỗ sông nước chảy và câu hỏi của em nhỏ. Các tình huống đều là giả sử.',
          'Three real-world situations about a cracked float, a flowing river, and a younger sibling’s question. All scenarios are made up.'),
        questions: [
          mc('p8ff-a1', 'real-world',
            q('Giả sử sáng nay phao đứng đúng vạch, tới chiều nước ngấm vào thân phao qua một vết nứt nhỏ, tăm hạ dần rồi chìm mất dù chì và mồi không đổi. Vì sao?',
              'Suppose the float sat right on its mark this morning, but by afternoon water seeped into its body through a tiny crack and the tip sank away, with lead and bait unchanged. Why?'),
            [
              [q('Nước ngấm làm phao nở to ra nên lực đẩy giảm dần đi', 'Seeping water makes the float swell so buoyant force drops'),
                q('Nếu vật nở to hơn mà chiếm chỗ nhiều nước hơn thì lực đẩy sẽ tăng lên hay giảm đi?', 'If an object swelled and displaced more water, would buoyant force rise or drop?')],
              [q('Vết nứt làm hỏng sơn nên tăm không nổi', 'The crack ruins the paint so the tip can no longer float'),
                q('Sơn chỉ là lớp màu rất mỏng bên ngoài. Thứ gì đã đi thêm vào trong thân phao làm tổng trọng lượng đổi?', 'Paint is just a thin outer coat. What actually entered the float body and changed total weight?')],
              [q('Chiều xuống nước ao ấm lên làm lực đẩy yếu hẳn đi', 'Afternoon water warms up and makes buoyant force drop sharply'),
                q('Đề cho biết nước đã ngấm thẳng vào bên trong thân phao qua vết nứt. Điều đó làm phao nặng thêm hay nhẹ đi?', 'The prompt says water seeped inside the body through a crack. Does that make the float heavier or lighter?')],
              [q('Phao nặng thêm do ngấm nước mà thể tích không tăng', 'Water inside adds weight while outer displaced volume stays fixed'),
                q('Nước thế chỗ khoảng rỗng làm phao nặng hơn mà vỏ ngoài không to thêm, nên trọng lượng vượt quá lực đẩy.', 'Water fills air spaces, raising weight without enlarging the outer hull, so weight beats buoyant force.'), true]
            ],
            q('Nước ngấm vào vết nứt thay thế không khí trong thân phao, làm tổng trọng lượng tăng dần trong khi thể tích ngoài của thân phao không tăng. Khi trọng lượng vượt quá lực đẩy tối đa, phao chìm mất.',
              'Water seeping through the crack replaces air inside the body, increasing total weight while outer volume stays unchanged. Once weight exceeds maximum buoyant lift, the float sinks.'),
            { svg: figA1, alt: q('Ba khung trung tính: phao sáng nổi đúng vạch, phao chiều ngấm nước tụt sâu và ô dấu hỏi vì sao phao chìm.', 'Three neutral frames: morning float on mark, afternoon waterlogged float sinking, and a question mark box asking why.') }),
          mc('p8ff-a2', 'real-world',
            q('Giả sử con có hai cây phao đã cân xong, mỗi cây đang ló năm vạch. Muốn biết cây nào nhạy hơn mà không cần ra ao, con thử thế nào?',
              'Suppose you have two balanced floats, each showing five bands. How could you find out at home which one is more sensitive?'),
            [
              [q('Đặt từng cây lên cân, cây nào nhẹ hơn thì nhạy hơn', 'Weigh each float; the lighter one is more sensitive'),
                q('Cú rỉa làm phần nào của phao lún thêm? Cân cả cây có cho biết phần ấy to hay mảnh không?', 'Which part dips further on a nibble? Does weighing the whole float tell you how thin that part is?')],
              [q('Thả cùng xô nước, móc thêm vào mỗi cây một kẹp giấy như nhau', 'Use the same bucket and hang one identical paper clip on each'),
                q('Lực kéo thêm như nhau nên cây nào lún nhiều vạch hơn là nhạy hơn.', 'The added pull is equal, so the float that dips more bands is more sensitive.'), true],
              [q('Móc một kẹp vào cây này, hai kẹp vào cây kia rồi so độ lún', 'Hang one clip on one float and two on the other, then compare'),
                q('Cây móc hai kẹp lún nhiều hơn thì do phao hay do số kẹp?', 'If the one with two clips dips more, is that due to the float or the clips?')],
              [q('Thả một cây vào nước ngọt, cây kia vào nước muối rồi so', 'Put one float in fresh water, the other in salt water, and compare'),
                q('Lúc ấy hai cây khác nhau ở phao, hay còn khác thứ gì nữa?', 'Would they differ only in the float, or in something else too?')]
            ],
            q('Muốn so hai cây phao thì mọi thứ khác phải như nhau: cùng nước, cùng vật móc thêm. Khi đó số vạch lún chỉ còn do cây phao quyết định.',
              'To compare two floats, everything else must match: the same water and the same added object. Then the number of bands dipped depends only on the float.'),
            { svg: figA2, alt: q('Hai cây phao cùng ló tăm trong một chậu nước; mũi tên chỉ sang ô dấu hỏi.', 'Two floats with tips showing in one tub of water; an arrow points to a question mark box.') }),
          {
            id: 'p8ff-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con làm phao bằng một cục xốp tròn to, không gắn tăm, không treo gì ở dưới. Cá nhỏ rỉa hết mồi mà phao không nhúc nhích. Con giải thích và chỉ bạn cách sửa.',
              'Your friend made a float from one big round foam ball, with no tip and nothing hung below. Small fish ate all the bait and it never moved. Explain why and say how to fix it.'),
            figure: { svg: figA3, alt: q('Cục xốp tròn to nổi trên mặt nước, dưới có dây; mũi tên chỉ sang ô dấu hỏi.', 'A big round foam ball floating on water with a line below; an arrow points to a question mark box.') },
            points: [
              q('Cục xốp to: muốn lún thêm 1 cm phải chiếm thêm rất nhiều nước, cá nhỏ kéo không nổi.', 'To dip a big ball 1 cm, a lot more water must be displaced, too much for a small fish.'),
              q('Gắn một que tăm mảnh lên trên, vì đoạn mảnh lún nhiều khi lực kéo nhỏ.', 'Add a thin tip on top, since a thin part dips a long way for a small pull.'),
              q('Treo vật nặng vừa đủ ở dưới để phao đứng thẳng, cục xốp chìm hết, chỉ ló tăm.', 'Hang just enough weight below so it stands up, the foam goes under and only the tip shows.')
            ],
            model: q('Cục xốp to quá, muốn nó lún thêm một chút phải lấn rất nhiều nước, nên cá nhỏ kéo không nổi. Bạn gắn thêm một que tăm mảnh ở trên. Rồi treo vật nặng ở dưới, thêm dần tới khi cục xốp chìm hết, phao đứng thẳng và chỉ ló que tăm.',
              'The foam is too big. To dip it even a little, a lot of water must be pushed aside, so a small fish cannot do it. Add a thin stick on top. Then hang weight below, bit by bit, until the foam is under, the float stands up and only the stick shows.'),
            explain: q('Câu trả lời tốt nói được vì sao cục xốp to khó lún, rồi nêu cả hai việc cần làm: gắn tăm mảnh và treo vật nặng vừa đủ.',
              'A good answer says why the big ball hardly dips, then gives both fixes: add a thin tip and hang just enough weight.')
          }
        ],
        mission: q('Ở nhà (không dùng lưỡi câu, không dùng chì): cắm một que tăm đã bẻ hai đầu nhọn vào mẩu xốp nhỏ, buộc sợi chỉ có móc kẹp giấy ở dưới, thả vào một ca nước cao. Thêm từng chiếc kẹp giấy, ghi số kẹp tới khi xốp vừa chìm hết còn ló que; ấn nhẹ đầu que thử, viết 2 câu nhận xét và lau khô chỗ nước đổ.',
          'At home (no hooks, no lead): push a toothpick with both sharp tips snapped off into a small piece of foam, tie thread with paper clips underneath, and float it in a tall jug of water. Add paper clips one by one, note how many just submerge the foam leaving the stick showing, tap the stick gently, write 2 sentences on what you notice, and wipe up any spilled water.')
      },
      review: {
        cards: [
          { id: 'p8ff-r1', front: q('Phao câu có ba phần nào, và phao đứng yên khi nào?', 'What are the three parts of a fishing float, and when does it rest still?'),
            back: q('Gồm tăm (ngọn) mảnh ở trên, thân phình ở giữa tạo phần lớn lực đẩy và chân mảnh ở dưới. Phao đứng yên khi lực đẩy Archimedes bằng tổng trọng lượng phao, chì, lưỡi và mồi.', 'A thin tip on top, a plump body supplying most lift, and a thin foot below. It rests when buoyant force equals the total weight of float, lead, hook and bait.') },
          { id: 'p8ff-r2', front: q('Vì sao kẹp chì làm phao đứng thẳng và lún sâu thêm?', 'Why does clipping on lead make a float stand upright and sink deeper?'),
            back: q('Chì ở dưới kéo chân phao xuống còn nước đẩy thân nhẹ lên nên phao đứng thẳng. Thêm chì làm tổng trọng lượng tăng nên phao chìm sâu thêm để lực đẩy tăng bằng trọng lượng mới.', 'Lead pulls the foot down while water lifts the buoyant body upright. Extra lead raises total weight, so the float sinks deeper until buoyant force grows to match.') },
          { id: 'p8ff-r3', front: q('Vì sao phải cân phao cho thân chìm hẳn, chỉ còn đầu tăm mảnh ló lên?', 'Why balance a float so its body sinks completely and only the thin tip shows?'),
            back: q('1 cm tăm mảnh (rộng 2 mm, khoảng 0,03 g) chiếm ít nước hơn 1 cm thân to (rộng 2 cm, khoảng 3,1 g) cỡ 100 lần, nên cá rỉa nhẹ đã làm đầu tăm lún rõ.', '1 cm of a 2 mm tip (about 0.03 g) displaces roughly 100 times less water than 1 cm of a 2 cm body (about 3.1 g), so light nibbles dip the tip clearly.') },
          { id: 'p8ff-r4', front: q('Vì sao không làm tăm mảnh mãi, và nước mặn đổi mực phao thế nào?', 'Why not make the tip infinitely thin, and how does salt water change the float’s height?'),
            back: q('Tăm quá mảnh khó nhìn xa và dễ rung vì gió sóng; nước chảy cần thân lớn, chì nặng và tăm to hơn. Nước mặn có trọng lượng riêng lớn hơn nên đẩy phao nổi cao hơn.', 'An ultra-thin tip is hard to see far away and shakes in breeze; currents need a larger body, heavier lead and thicker tip. Denser salt water makes the float ride higher.') },
          { id: 'p8ff-r5', front: q('Khi đi câu hay tiếp xúc với đồ câu cần nhớ những quy tắc an toàn nào?', 'What safety rules matter when fishing or handling fishing gear?'),
            back: q('Không ra bờ ao sông một mình, luôn có người lớn và áo phao; để người lớn móc lưỡi câu nhọn; chì là kim loại độc, không cắn chì, rửa tay xà phòng; tránh dây điện.', 'Never go near water alone—always go with adults and a life jacket; adults handle sharp hooks; lead is toxic—never bite it, wash hands with soap; keep clear of power lines.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

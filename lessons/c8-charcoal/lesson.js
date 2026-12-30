/* Lesson: c8-charcoal — Hầm than đước: sao đốt lò cả tháng mà củi thành than, không thành tro? /
 * Mangrove charcoal: why does a month in a hot kiln turn wood into charcoal, not ash?:
 * ở Cà Mau, thợ xếp củi đước (rừng ngập mặn) đầy lò gạch dáng nón úp (tới khoảng 50 m³), xây
 * bít cửa chừa lỗ gió nhỏ và lỗ khói, đốt khoảng 1 tháng, bít kín khoảng 10 ngày cho nguội, thu
 * khoảng 180–200 kg than mỗi m³ củi; một ít củi gần lỗ gió cháy toả nhiệt, phần còn lại nóng lên
 * trong điều kiện hầu như thiếu oxygen: quanh 100 °C củi khô dần, tới khoảng 280 °C gỗ tự phân
 * huỷ vì nhiệt thành than (rắn, đen, phần lớn là carbon) cùng hơi nước, các khí (CO₂, CO, H₂) và
 * hơi hắc ín, tới khoảng 500 °C cho than tốt (biến đổi hoá học, phương trình chữ: gỗ → than + hơi
 * nước + các khí, KHÔNG cần oxygen); carbon chỉ cháy mất khi gặp oxygen lúc còn nóng nên lò gần
 * kín giữ lại than, còn đốt ngoài trời đủ gió chỉ còn chút tro khoáng; than nhẹ hơn củi vì hơi
 * nước, khí và khói đã bay ra (bảo toàn khối lượng; gỗ khô hẳn nung tới 500 °C cho khoảng một phần
 * ba khối lượng than); thợ "đọc khói" từ trắng dày sang xanh nhạt rồi gần trong suốt để bít hết
 * lỗ, trét bùn kín vết nứt và chờ nguội hẳn mới mở; củi từ rừng được phép khai thác, nay lò thưa
 * dần để giữ rừng và nhiều nhà chuyển sang bếp gas, bếp điện; an toàn khí carbon monoxide không
 * màu, không mùi, rất độc, không đốt than trong phòng kín và con không tự đốt than hay nhóm lò
 * (bài mở rộng của phần Phản ứng hoá học và Định luật bảo toàn khối lượng, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - FAO, Simple technologies for charcoal making, chương 4,
 *   https://www.fao.org/4/x5328e/x5328e05.htm [trích]:
 *   củi khô ở khoảng 100 °C; tới khoảng 280 °C gỗ tự phân huỷ thành than, hơi nước, khí và hắc ín,
 *   có toả nhiệt; ở 500 °C được khoảng 33% khối lượng gỗ khô hẳn.
 * - FAO, chương 7,
 *   https://www.fao.org/4/x5328e/x5328e08.htm [trích]:
 *   khói trắng, rồi xanh, rồi gần trong suốt; bít lỗ, trét bùn; khe hở làm mất than và thêm tro;
 *   không mở lò khi chưa nguội vì than tự bùng cháy, phải có sẵn nước.
 * - FAO, Industrial charcoal making, chương 2,
 *   https://www.fao.org/4/X5555E/x5555e03.htm [trích]:
 *   không có oxygen gỗ phân huỷ, có oxygen thì cháy thành tro; than phần lớn là carbon.
 * - FAO, chương 10,
 *   https://www.fao.org/4/X5328E/x5328e0b.htm [trích]:
 *   than cháy có thể sinh khí carbon monoxide rất độc, phải thoáng.
 * - Báo Thanh Niên 2026,
 *   https://thanhnien.vn/giua-rung-ngap-man-ca-mau-nghe-ham-than-tram-nam-van-do-lua-185260221140021744.htm [trích]:
 *   lò gạch như nón úp, tới 50 m³, 180–200 kg than mỗi m³; nghề "đọc khói"; than chín thì bít kín
 *   để ngăn oxygen; lò thưa dần.
 * - Báo Cần Thơ 2019,
 *   https://baocantho.com.vn/nghe-ham-than-duoc-o-ca-mau-a111885.html [trích]:
 *   đốt khoảng 1 tháng, bít cửa lò 10 ngày.
 *
 * Lưu ý số liệu và phạm vi: thỏi than giữ vân gỗ, thỏi ruột nâu khi đốt nhiều khói và cách cất
 * than còn ấm là kiến thức chung. Không viết phương trình có công thức của gỗ, chỉ viết phương
 * trình chữ. Mọi tình huống và con số trong câu hỏi (ống sắt, 100 kg gỗ khô, 800 kg củi tươi và
 * 300 kg nước, bảng bốn lò A–D, bao than ruột nâu, mẻ than còn ấm) cùng các ca ở trò 1 đều là
 * giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-charcoal/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, flame = D.flame, ashPile = D.ashPile,
    logStick = D.logStick, kiln = D.kiln, ironTube = D.ironTube;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    CHAR = '#1e293b', CHAR_DARK = '#0f172a', WOOD = '#92400e', WOOD_LIGHT = '#b45309',
    BRICK = '#c2410c', BRICK_LIGHT = '#fed7aa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|lò|thỏi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|kilns?|sticks?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: month-long hot dome kiln -> ? ---------- */
  var figHook = card(
    rect(24, 34, 152, 122, '#ffffff', SLATE, 2.2, 10) +
    kiln(100, 146, 104, 70, { door: 'smallVent', smoke: 'white' }) +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 140, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(306, 108, '?', RED, 36) +
    lab(100, 198, 'đốt 1 tháng', '1 month kiln', BLUE) +
    lab(300, 198, 'còn lại gì?', 'what is left?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): dome kiln -> 100 °C drying -> 280 °C breakdown -> 500 °C firm charcoal ---------- */
  var figKilnDome = card(
    kiln(200, 150, 156, 98, { cutaway: true, door: 'smallVent', smoke: 'white' }) +
    lab(200, 198, 'lò nón úp, lỗ nhỏ', 'dome kiln, small vents', INK),
    240
  );

  var figDry100 = card(
    kiln(100, 150, 108, 80, { cutaway: true, fireCorner: true, door: 'smallVent' }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    logStick(246, 108, 108, 28, { char: false, grain: true }) +
    path('M272,96 Q266,76 274,56 M300,92 Q294,72 302,52 M328,96 Q322,76 330,56', SURF, 2.8, ' stroke-linecap="round"') +
    lab(100, 198, 'ít củi cháy', 'little burns', ORANGE) +
    lab(300, 198, '100 °C: khô', '100 °C: dry', BLUE),
    240
  );

  var figDecomp280 = card(
    logStick(24, 96, 92, 26, { char: false, grain: true }) +
    same(156, 74, '280 °C', RED, 21) +
    go(126, 109, 192, 109, RED, 5) +
    logStick(212, 102, 118, 24, { char: true, grain: true }) +
    path('M240,90 Q234,68 242,46 M272,88 Q266,66 274,44 M304,90 Q298,68 306,46', SLATE, 2.8, ' stroke-linecap="round"') +
    dot(344, 72, 6, '#94a3b8') + dot(358, 56, 7, '#cbd5e1', SLATE) +
    lab(200, 198, 'gỗ → than + hơi + khí', 'wood → char + steam + gas', INK),
    240
  );

  var figHeat500 = card(
    same(100, 56, '280 °C', AMBER, 22) +
    logStick(46, 92, 108, 26, { char: true, brownCore: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    same(300, 56, '500 °C', GREEN, 22) +
    logStick(246, 92, 108, 26, { char: true, grain: true }) +
    lab(100, 198, 'bắt đầu đổi', 'starts to change', AMBER) +
    lab(300, 198, 'than đen chắc', 'firm charcoal', GREEN),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2: open air -> ash, low air -> charcoal, reading smoke, sealing 10 days; NO flaring-up answer!) ---------- */
  var figOpenAsh = card(
    logStick(48, 122, 92, 20, { char: false }) +
    flame(94, 122, 34, 46) +
    go(18, 98, 56, 98, SURF, 4) +
    same(94, 48, 'CO₂', BLUE, 22) +
    path('M200,20 V162', '#cbd5e1', 2) +
    ashPile(300, 144, 104, 48) +
    lab(100, 198, 'đủ gió: cháy', 'open air: burns', ORANGE) +
    lab(300, 198, 'còn chút tro', 'only ash left', SLATE),
    240
  );

  var figAirCompare = card(
    flame(100, 124, 34, 44) +
    ashPile(100, 146, 86, 26) +
    path('M200,20 V162', '#cbd5e1', 2) +
    kiln(300, 148, 114, 88, { cutaway: true, charInside: true, door: 'smallVent' }) +
    lab(100, 198, 'đủ gió → tro', 'full air → ash', RED) +
    lab(300, 198, 'ít gió → than', 'low air → char', GREEN),
    240
  );

  var figReadSmoke = card(
    kiln(70, 150, 74, 62, { door: 'smallVent', smoke: 'white' }) +
    go(114, 120, 148, 120, SLATE, 4) +
    kiln(200, 150, 74, 62, { door: 'smallVent', smoke: 'blue' }) +
    go(244, 120, 278, 120, SLATE, 4) +
    kiln(330, 150, 74, 62, { door: 'smallVent', smoke: 'clear' }) +
    lab(200, 198, 'trắng → xanh → trong suốt', 'white → blue → clear', BLUE),
    240
  );

  var figSealWait = card(
    kiln(200, 152, 140, 98, { door: 'sealed', topSealed: true }) +
    lab(200, 198, 'chín: bít kín 10 ngày', 'done: seal 10 days', GREEN),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): cooling before opening -> mud cracks -> mass balance -> low smoke -> forests & stoves ---------- */
  var figSmokeCool = card(
    kiln(100, 148, 96, 78, { door: 'openHot', topSealed: true }) +
    flame(100, 144, 24, 30) +
    path('M200,20 V162', '#cbd5e1', 2) +
    logStick(248, 68, 104, 20, { char: true, grain: true }) +
    logStick(248, 96, 104, 20, { char: true, grain: true }) +
    logStick(248, 124, 104, 20, { char: true, grain: true }) +
    lab(100, 198, 'mở nóng: cháy', 'open hot: burns', RED) +
    lab(300, 198, 'nguội: mở lò', 'cool: safe', GREEN),
    240
  );

  var figCrackMud = card(
    kiln(100, 148, 106, 84, { door: 'smallVent', crack: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    kiln(300, 148, 106, 84, { door: 'smallVent', mudPatch: true }) +
    lab(100, 198, 'nứt: lọt gió', 'crack: air in', RED) +
    lab(300, 198, 'trét bùn kín', 'seal with mud', GREEN),
    240
  );

  /* Mass bar drawn to 1/3 charcoal (35 px) + 2/3 steam and gases (70 px) = 105 px dry wood */
  var figMassKeep = card(
    rect(56, 46, 88, 105, WOOD_LIGHT, WOOD, 2.2, 6, ' class="wood-bar"') +
    go(162, 98, 214, 98, BLUE, 5) +
    rect(236, 46, 88, 70, MIST, SURF, 2.2, 6, ' class="gas-bar" stroke-dasharray="5 3"') +
    rect(236, 116, 88, 35, CHAR, CHAR_DARK, 2.2, 6, ' class="char-bar"') +
    lab(100, 198, 'gỗ khô hẳn', 'dry wood', WOOD) +
    lab(300, 198, 'còn 1/3 than', '1/3 as charcoal', INK),
    240
  );

  var figFirmLowSmoke = card(
    logStick(110, 92, 180, 38, { char: true, grain: true }) +
    path('M170,78 Q165,62 174,48 M230,78 Q225,62 234,48', '#cbd5e1', 2.2, ' stroke-dasharray="3 3" stroke-linecap="round"') +
    lab(200, 198, 'than đước chắc, ít khói', 'firm, low-smoke charcoal', INK),
    240
  );

  var figForestGas = card(
    rect(58, 104, 10, 44, WOOD, LINE, 1.5, 2) +
    dot(63, 86, 22, '#22c55e', GREEN) +
    rect(118, 96, 12, 52, WOOD, LINE, 1.5, 2) +
    dot(124, 74, 26, '#16a34a', GREEN) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(244, 62, 112, 82, '#e2e8f0', LINE, 2.2, 8) +
    dot(276, 102, 16, '#dbeafe', BLUE) +
    dot(324, 102, 16, '#dbeafe', BLUE) +
    lab(100, 198, 'giữ rừng đước', 'keep forests', GREEN) +
    lab(300, 198, 'bếp gas, điện', 'gas, electric', BLUE),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    logStick(24, 66, 74, 24, { char: false, grain: true }) +
    go(108, 78, 140, 78, AMBER, 5) +
    kiln(200, 118, 92, 72, { door: 'smallVent', smoke: 'clear' }) +
    go(256, 78, 288, 78, BLUE, 5) +
    logStick(300, 66, 76, 24, { char: true, grain: true }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'tự phân huỷ', 'heat splits', RED) +
    lab(300, 176, 'ít gió → than', 'low air → char', INK) +
    lab(100, 234, 'đủ khối lượng', 'mass stays', BLUE) +
    lab(300, 234, 'bít chờ nguội', 'seal and cool', GREEN),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    ironTube(22, 62, 82, 40, { char: false, smoke: false, heat: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    ironTube(152, 62, 82, 40, { char: true, smoke: true, heat: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao gỗ thành thỏi đen?', 'why turn black inside?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    kiln(70, 140, 86, 72, { door: 'sealed', topSealed: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    kiln(200, 140, 86, 72, { door: 'openHot', topSealed: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'còn đỏ đã mở: ra sao?', 'open red-hot: what next?', RED),
    244
  );

  var figP1 = card(
    rect(14, 24, 154, 134, '#ffffff', SLATE, 2.2, 10) +
    lab(91, 48, '100 kg gỗ', '100 kg wood', WOOD) +
    logStick(38, 104, 106, 26, { char: false, grain: true }) +
    go(174, 91, 200, 91, BLUE, 4) +
    rect(206, 24, 180, 60, '#ffffff', SLATE, 2.2, 10) +
    lab(296, 48, '33 kg than', '33 kg char', INK) +
    rect(206, 98, 180, 60, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    lab(296, 122, 'còn 67 kg?', '67 kg left?', RED) +
    lab(200, 198, '67 kg còn lại đi đâu?', 'where did 67 kg go?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    dot(70, 56, 10, YELLOW, ORANGE) +
    logStick(28, 92, 84, 24, { char: false, grain: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    logStick(158, 92, 84, 24, { char: true, grain: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'Mai nhầm ở chỗ nào?', 'where is Mai wrong?', RED),
    244
  );

  var figP3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    kiln(70, 140, 86, 72, { door: 'sealed', topSealed: true, crack: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    path('M162,86 H208 M200,78 L208,86 L200,94', SURF, 3.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    path('M162,114 H208 M200,106 L208,114 L200,122', SURF, 3.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    rect(218, 56, 20, 82, BRICK_LIGHT, BRICK, 2, 3) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'vách nứt: mẻ than sao?', 'wall crack: what result?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    logStick(26, 42, 58, 22, { char: false, grain: true }) +
    logStick(26, 72, 58, 22, { char: false, grain: true }) +
    logStick(26, 102, 58, 22, { char: false, grain: true }) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '800 kg · 300 nước', '800 kg · 300 water', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, 'gỗ khô → 30% than', 'dry wood → 30% char', INK) +
    lab(200, 188, 'Thu được ? kg than', 'How many kg charcoal?', RED),
    232
  );

  var figP5 = card(
    logStick(20, 24, 48, 16, { char: false, grain: true }) +
    logStick(20, 44, 48, 14, { char: false }) +
    logStick(332, 24, 48, 16, { char: true, grain: true }) +
    logStick(332, 44, 48, 14, { char: true }) +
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
    lab(200, 26, 'Bốn lò củi như nhau', 'Four kilns, equal wood', BLUE) +

    rect(8, 60, 40, 104, MIST, SLATE, 2, 8, ' class="kiln-row"') + same(28, 120, 'A', INK, 22) +
    rect(54, 60, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 83, 'đốt: cửa mở toang', 'burn: door wide open', INK) +
    lab(223, 132, 'chín: bít · mở nguội', 'done: seal · open cool', SLATE) +

    rect(8, 170, 40, 104, MIST, SLATE, 2, 8, ' class="kiln-row"') + same(28, 230, 'B', INK, 22) +
    rect(54, 170, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 193, 'đốt: chừa lỗ nhỏ', 'burn: tiny air vent', INK) +
    lab(223, 242, 'chín: bít · mở nguội', 'done: seal · open cool', SLATE) +

    rect(8, 280, 40, 104, MIST, SLATE, 2, 8, ' class="kiln-row"') + same(28, 340, 'C', INK, 22) +
    rect(54, 280, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 303, 'đốt: chừa lỗ nhỏ', 'burn: tiny air vent', INK) +
    lab(223, 352, 'chín: để hở · mở nguội', 'done: open · open cool', SLATE) +

    rect(8, 390, 40, 104, MIST, SLATE, 2, 8, ' class="kiln-row"') + same(28, 450, 'D', INK, 22) +
    rect(54, 390, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 413, 'đốt: chừa lỗ nhỏ', 'burn: tiny air vent', INK) +
    lab(223, 462, 'chín: bít · mở còn đỏ', 'done: seal · open red', SLATE) +

    lab(200, 520, 'Lò nào nhiều than nhất?', 'Which yields most char?', RED),
    560
  );

  var figA1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    logStick(28, 82, 84, 28, { char: true, brownCore: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    dot(190, 68, 9, '#cbd5e1', SLATE) +
    dot(208, 56, 11, '#e2e8f0', SLATE) +
    dot(194, 48, 7, '#cbd5e1', SLATE) +
    flame(200, 114, 20, 24) +
    logStick(164, 114, 72, 20, { char: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'ruột nâu, lắm khói: sao?', 'brown core, smoky: why?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    path('M74,76 Q68,62 76,50 M100,74 Q94,60 102,48 M126,76 Q120,62 128,50', ORANGE, 2.4, ' stroke-linecap="round"') +
    logStick(46, 86, 108, 22, { char: true, glow: true }) +
    logStick(54, 114, 92, 20, { char: true, glow: true }) +
    go(190, 95, 234, 95, ORANGE, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'than còn ấm: xử lí sao?', 'still warm: what to do?', RED),
    244
  );

  /* Neutral figure for a3: brick dome kiln, black charcoal sticks, and neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    kiln(70, 144, 86, 66, { door: 'smallVent', smoke: 'white' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    logStick(160, 74, 80, 18, { char: true, grain: true }) +
    logStick(160, 102, 80, 18, { char: true, grain: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'đốt lâu, sao không tro?', 'hot so long: why not ash?', RED),
    244
  );

  var altDecomp280 = q('Khúc gỗ ở 280 °C biến đổi qua mũi tên đỏ thành thỏi than đen rắn cùng các luồng hơi nước và khí bay lên.',
    'A log at 280 °C transforms across a red arrow into a black charcoal stick with rising steam and gas streams.');
  var altAirCompare = q('Bên trái là lửa cháy ngoài trời đủ gió để lại đống tro xám; bên phải là lò gạch gần kín giữ lại các thỏi than đen.',
    'On the left, an open-air fire leaves grey ash; on the right, a nearly sealed brick kiln preserves black charcoal sticks.');
  var altMassKeep = q('Thanh gỗ khô cao bên trái chia thành 1/3 chiều cao là phần than rắn và 2/3 chiều cao là hơi nước và khí đã bay ra.',
    'A tall dry-wood bar on the left splits into 1/3 solid charcoal and 2/3 escaped steam and gases on the right.');
  var altSmokeCool = q('Bên trái là lò mở khi còn nóng đỏ làm bùng lửa; bên phải là các thỏi than đen chắc khi mở lò đã nguội hẳn.',
    'On the left, opening a red-hot kiln flares up flames; on the right, firm black charcoal sticks come from a cooled kiln.');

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
    id: 'c8-charcoal',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Thợ Cà Mau "đọc khói" thế nào để biến củi đước thành than chắc?',
      'Grade 8 chemistry extension. How do Ca Mau kiln workers "read smoke" to turn mangrove wood into firm charcoal?'),
    terms: [
      q('lò hầm than', 'charcoal kiln'),
      q('củi đước', 'mangrove wood'),
      q('đọc khói', 'reading the smoke'),
      q('hơi hắc ín', 'wood tar vapour'),
      q('tro khoáng', 'mineral ash')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tuổi Trẻ Media', verified: '2026-12-30', title: q('Nghề hầm than đước trăm tuổi ở Cà Mau', 'The century-old mangrove charcoal trade in Ca Mau (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=e814vuIHUec' },
      { kind: 'video', lang: 'en', source: 'History of Simple Things', verified: '2026-12-30', title: q('Than củi được làm ra thế nào? (tiếng Anh)', 'How Is Charcoal Made?'), url: 'https://www.youtube.com/watch?v=5j4WGY_Y6Bs' }
    ],
    steps: {
      hook: {
        scenario: q('Ở vùng rừng ngập mặn Cà Mau, thợ xếp đầy củi đước vào chiếc lò gạch dáng như chiếc nón úp, đốt lửa nóng suốt khoảng một tháng rồi bít kín cửa chờ nguội.',
          'In Ca Mau’s mangrove region, workers pack brick dome kilns full of mangrove wood, heat them for about a month, then seal the door shut to cool.'),
        prompt: q('Theo con, khi mở cửa lò đã nguội, bên trong sẽ còn lại thứ gì là chủ yếu?',
          'When the cooled kiln door is finally opened, what do you guess makes up most of what is inside?'),
        figure: { svg: figHook, alt: q('Lò gạch dáng nón úp đốt suốt 1 tháng có mũi tên chỉ sang ô dấu hỏi xem mở lò còn lại gì.',
          'A dome brick kiln fired for 1 month points to a question mark box asking what remains inside.') },
        options: [
          { text: q('Một đống tro trắng xám tơi vụn, không còn lại dáng khúc củi nào', 'A loose pile of grey-white ash with no trace of the wood shape left') },
          { text: q('Những thỏi than đen rắn chắc, vẫn còn dáng khúc củi', 'Firm black charcoal sticks that still keep wood shape') },
          { text: q('Củi đước khô giòn màu nâu vàng, gần như chưa đổi chất gì cả', 'Crispy brown-yellow dry wood with almost no change inside') }
        ],
        answer: 1,
        reveal: q('Bên trong là **những thỏi than đen rắn chắc**, vẫn giữ dáng khúc củi chứ không hoá thành tro. Lạ thật, ngoài trời đốt củi một lúc đã thành tro tàn, còn trong lò hầm nóng cả tháng mà củi vẫn hoá thành than. Điều gì khác biệt bên trong chiếc lò gạch gần kín ấy?',
          'Inside sit **firm black charcoal sticks** keeping the shape of the wood, not ash. Strange—outdoors a wood fire quickly leaves ash, yet a month in a hot kiln turns wood into charcoal. What is different inside that nearly sealed brick kiln?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-charcoal/lab',
        tasks: [
          { id: 'c8hc-t1', auto: true, text: q('Mở Mẻ than ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How will the charcoal batch turn out? Get 4 cases right on the first guess.') },
          { id: 'c8hc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8hc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm mẻ than nhiều hay ít đi, và thay đổi nào gần như không đổi?', 'Answer for yourself, then tick: in Game 1, which changes gave more or less charcoal, and which changed almost nothing?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong lò hầm than nóng cả tháng, gỗ biến đổi ra sao?', 'Inside a month-long hot kiln, how does wood change?'),
            items: [
              { svg: figKilnDome, alt: q('Lò gạch dáng nón úp xếp đầy củi đước bên trong, xây bít cửa, chừa lỗ gió nhỏ và lỗ khói trên nóc.', 'A dome brick kiln packed with mangrove wood, bricked door with a tiny air vent, and a smoke vent on top.'),
                text: q('Ở Cà Mau, thợ xếp củi đước đầy lò gạch nón úp, bít cửa, chừa lỗ gió và lỗ khói.', 'In Ca Mau, workers pack mangrove wood in dome brick kilns, seal the door, and leave tiny air and smoke vents.') },
              { svg: figDry100, alt: q('Bên trái là ít củi gần lỗ gió cháy toả nhiệt; bên phải là khúc củi nóng quanh 100 °C bay hơi nước khô dần.', 'On the left, a little wood near the vent burns for heat; on the right, wood dries near 100 °C as steam leaves.'),
                text: q('Ít củi gần lỗ cháy toả nhiệt; khối củi còn lại nóng quanh 100 °C nên khô dần, bay hơi nước.', 'A little wood near the vent burns, releasing heat; the rest warms near 100 °C, drying out as steam leaves.') },
              { svg: figDecomp280, alt: altDecomp280,
                text: q('Tới khoảng 280 °C, gỗ phân huỷ vì nhiệt thành than (chủ yếu carbon), hơi nước, khí và hắc ín.', 'Around 280 °C, hot wood decomposes into charcoal (mostly carbon), steam, gases, and tar vapour.') },
              { svg: figHeat500, alt: q('Bên trái ở 280 °C gỗ mới bắt đầu đổi; bên phải nung tới 500 °C cho thỏi than đen chắc.', 'On the left at 280 °C wood starts splitting; on the right heating to 500 °C yields firm black charcoal.'),
                text: q('Đây là biến đổi hoá học (gỗ → than + hơi nước + các khí), tới 500 °C than chắc.', 'This chemical change (wood → charcoal + steam + gases) makes firm charcoal near 500 °C.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8hc-c1', 'explain',
              q('Giả sử nung thanh gỗ trong ống sắt chỉ có một lỗ nhỏ cho khói ra, lửa ở ngoài ống. Thanh gỗ không bén lửa mà vẫn thành thỏi đen. Vì sao?',
                'Suppose you heat a wood stick in an iron tube with one tiny smoke vent and fire outside. The wood never catches fire yet turns black. Why?'),
              [
                [q('Khói từ ngọn lửa bên ngoài chui ngược qua lỗ nhỏ vào nhuộm đen thanh gỗ', 'Smoke from the outside flame crept back through the small vent to stain it'),
                  q('Nếu bẻ đôi thỏi than vừa nung, phần lõi bên trong cũng đen như ngoài vỏ. Khói bên ngoài có chui tới tận lõi không?', 'If you snap that stick in half, its core is black too. Could outside smoke reach all the way inside?')],
                [q('Ống sắt nóng truyền màu đen sẫm thấm sâu vào thanh gỗ ở chỗ tiếp xúc', 'Hot iron rubbed dark colour onto the wood where they touched'),
                  q('Nếu đặt thanh gỗ trong ống thuỷ tinh chịu nhiệt không màu, gỗ nung nóng vẫn hoá đen. Vậy màu đen có do sắt không?', 'Even heated inside a clear heat-proof glass tube, wood still turns black. So does iron cause the blackness?')],
                [q('Nhiệt cao làm gỗ phân huỷ thành than và chất bay hơi, không cần oxygen', 'High heat breaks wood into charcoal and escaping gases without oxygen'),
                  q('Nhiệt truyền qua vỏ ống đủ cao làm gỗ tự phân huỷ hoá học thành than và khí bay ra dù thiếu oxygen.', 'Heat passing through the tube is high enough to decompose wood chemically into charcoal and escaping gases without oxygen.'), true],
                [q('Nước trong thanh gỗ bị nóng nên tự hoá thành lớp bột đen bao quanh gỗ', 'Water inside the wood got hot and turned into a dark powder coating it'),
                  q('Khi nước nóng tới 100 °C, nước bay ra thành hơi hay tự biến thành chất rắn màu đen?', 'When water heats to 100 °C, does it leave as vapour or turn into a black solid?')]
              ],
              q('Gỗ không cần gặp oxygen hay bén lửa mới biến đổi được. Chỉ cần đủ nóng trong ống kín, gỗ tự phân huỷ vì nhiệt thành than rắn và các chất bay hơi thoát qua lỗ nhỏ.',
                'Wood does not need oxygen or flames to change. With enough heat in a nearly sealed tube, thermal decomposition turns it into solid charcoal plus vapours escaping the vent.'),
              { svg: figC1, alt: q('Ba khung trung tính: thanh gỗ trong ống sắt nung từ bên ngoài, thanh gỗ hoá đen có khói thoát ra lỗ nhỏ và ô dấu hỏi.', 'Three neutral frames: wood stick in an externally heated iron tube, blackened stick with smoke leaving the vent, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Hễ đốt là phải có oxygen mới biến đổi được?” Không. Khi đủ nóng, gỗ tự phân huỷ thành than dù hầu như không có oxygen.', '“Does wood always need oxygen to change when heated?” No. Hot enough, wood decomposes into charcoal with almost no oxygen.') },
          {
            type: 'chain',
            title: q('Vì sao không thành tro, và nghề “đọc khói”', 'Why wood becomes charcoal, not ash, and “reading the smoke”'),
            items: [
              { svg: figOpenAsh, alt: q('Bên trái là củi cháy ngoài trời đủ gió tạo khí CO₂ bay lên; bên phải chỉ còn đống tro khoáng xám.', 'On the left, wood burning in open air releases CO₂ gas; on the right, only grey mineral ash remains.'),
                text: q('Đốt ngoài trời đủ gió, carbon cháy với oxygen thành khí CO₂ bay đi, chỉ còn chút tro khoáng.', 'Burning in open air lets carbon react with oxygen into CO₂ gas, leaving only a little mineral ash.') },
              { svg: figAirCompare, alt: altAirCompare,
                text: q('Lò gần kín giữ lại phần lớn carbon; carbon chỉ cháy mất khi gặp đủ oxygen lúc nóng.', 'A nearly sealed kiln keeps most carbon behind; hot carbon burns away only with plenty of oxygen.') },
              { svg: figReadSmoke, alt: q('Ba lò nối tiếp: đầu lò khói trắng dày, giữa mẻ khói ngả xanh nhạt, lúc than chín khói gần trong suốt.', 'Three kilns in sequence: thick white smoke early on, pale blue mid-batch, and nearly clear smoke when charcoal is ready.'),
                text: q('Thợ “đọc khói”: đầu lò khói trắng dày, sau ngả xanh nhạt, tới gần trong suốt là than chín.', 'Workers “read smoke”: thick white at first, then pale blue, and nearly clear when the charcoal is done.') },
              { svg: figSealWait, alt: q('Lò gạch đã xây bít kín cả cửa lẫn lỗ khói trên nóc để chờ nguội trong khoảng 10 ngày.', 'A dome kiln with both door and top smoke vent sealed shut for about 10 cooling days.'),
                text: q('Thấy khói gần trong suốt, thợ bít kín hết lỗ; lò lớn đốt khoảng 1 tháng, bít khoảng 10 ngày.', 'Once smoke turns nearly clear, workers seal every vent; a large kiln fires about 1 month and seals about 10 days.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8hc-c2', 'explain',
              q('Giả sử lò than đã chín, bên trong còn nóng đỏ, một thợ mới mở toang cửa để lấy than sớm. Điều gì dễ xảy ra và vì sao?',
                'Suppose a kiln is done but still glowing red inside, and a new worker opens the door wide early to unload charcoal. What is likely to happen and why?'),
              [
                [q('Oxygen ùa vào gặp than còn nóng đỏ làm mẻ than bùng cháy thành tro', 'Oxygen rushes onto glowing-hot charcoal, making the batch flare to ash'),
                  q('Than đang nóng đỏ gặp luồng oxygen mới tràn vào sẽ bùng cháy thành khí CO₂ và để lại tro.', 'Glowing-hot charcoal meeting fresh oxygen flares up into CO₂ gas and leaves ash behind.'), true],
                [q('Gió mát làm than nguội thật nhanh nên thỏi than chắc hẳn lên', 'Cool wind chills the sticks fast, making the charcoal harder'),
                  q('Gió mát mang thêm nhiều oxygen vào gặp than còn đỏ rực. Than đang nóng đỏ gặp oxygen có chịu nguội yên không?', 'Cool wind carries fresh oxygen onto red-hot charcoal. Will glowing charcoal simply cool down calmly?')],
                [q('Hơi ẩm ngoài trời thấm vào làm thỏi than biến ngược lại thành củi nâu', 'Outside moisture seeps in and turns the charcoal back into raw brown wood'),
                  q('Biến đổi từ gỗ thành than là biến đổi hoá học. Gặp không khí ẩm thì than có quay lại thành củi được không?', 'Turning wood into charcoal is a chemical change. Can humid air turn charcoal back into wood?')],
                [q('Khói trắng dày bùng lên lại vì củi lúc này mới bắt đầu khô nước', 'Thick white smoke returns because the wood only now starts drying'),
                  q('Mẻ than đã chín nghĩa là hơi nước đã thoát hết từ lâu rồi. Lúc này bên trong lò đang có chất gì còn nóng đỏ?', 'A finished batch lost its water long ago. What glowing-hot solid is inside the kiln right now?')]
              ],
              q('Carbon trong than chỉ cần gặp oxygen lúc còn nóng là cháy ngay. Vì thế thợ phải bít kín lò chờ khoảng 10 ngày cho nguội hẳn mới mở cửa lấy than.',
                'Carbon in charcoal burns as soon as it meets oxygen while hot. That is why workers seal the kiln and wait about 10 days until it is completely cool before opening.'),
              { svg: figC2, alt: q('Ba khung trung tính: lò bít kín khi than chín, lò mở cửa khi bên trong còn nóng đỏ và ô dấu hỏi.', 'Three neutral frames: sealed finished kiln, door opened while glowing red inside, and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Chờ nguội, bảo toàn khối lượng và nghề than hôm nay', 'Cooling, mass conservation, and charcoal making today'),
            items: [
              { svg: figSmokeCool, alt: altSmokeCool,
                text: q('Phải chờ lò nguội hẳn mới mở; mở lúc còn nóng thì oxygen ùa vào làm than bùng cháy.', 'Always wait until the kiln cools fully before opening; opening while hot lets oxygen rush in and ignite charcoal.') },
              { svg: figCrackMud, alt: q('Bên trái là lò có vết nứt đỏ trên vách để gió lọt vào; bên phải vết nứt đã được trét bùn kín.', 'On the left, a cracked kiln wall lets air leak in; on the right, the crack is plastered shut with mud.'),
                text: q('Vách nứt khiến gió lọt vào làm mất than, thêm nhiều tro nên thợ luôn trét bùn kín.', 'Wall cracks let air leak in, burning charcoal to extra ash, so workers always plaster cracks shut with mud.') },
              { svg: figMassKeep, alt: altMassKeep,
                text: q('Than nhẹ hơn củi nhiều; gỗ khô hẳn nung tới 500 °C còn khoảng một phần ba khối lượng than.', 'Charcoal weighs far less than wood; dry wood heated to 500 °C leaves roughly one third of its mass as charcoal.') },
              { svg: figFirmLowSmoke, alt: q('Thỏi than đước đen chắc có vân gỗ rõ và hầu như không có khói dày.', 'A firm black mangrove charcoal stick with clear wood grain and very little smoke.'),
                text: q('Phần khối lượng hụt bay ra thành hơi nước, khí và khói; nhờ vậy than đước chắc và ít khói.', 'The missing mass left as steam, gases, and smoke; that is why mangrove charcoal burns firm with little smoke.') },
              { svg: figForestGas, alt: q('Bên trái là rừng đước xanh cần giữ gìn; bên phải là bếp gas, bếp điện trong nhà bếp hiện đại.', 'On the left, green mangrove trees to protect; on the right, a modern gas or electric stove.'),
                text: q('Củi từ rừng được phép khai thác; nay lò thưa dần để giữ rừng, nhiều nhà dùng bếp gas, điện.', 'Wood must come from permitted forests; kilns are now fewer to protect mangroves as homes switch to gas or electric stoves.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Lò lớn ở Cà Mau chứa khoảng 50 m³ củi đước, đốt gần 1 tháng, bít 10 ngày, mỗi 1 m³ củi cho khoảng 180–200 kg than.', 'Large kilns in Ca Mau hold about 50 m³ of mangrove wood, fire nearly 1 month, seal 10 days, and yield 180–200 kg per m³.') },
          { type: 'callout', kind: 'myth', text: q('“Than đen chính là tro của củi?” Không. Than phần lớn là carbon còn lại; chỉ khi carbon cháy hết với oxygen mới còn tro khoáng.', '“Is black charcoal just wood ash?” No. Charcoal is mostly remaining carbon; only when carbon burns away in oxygen does mineral ash remain.') },
          { type: 'callout', kind: 'model', text: q('Số 50 m³, 180–200 kg/m³, 280 °C và 500 °C lấy từ tài liệu; các bảng, mẻ lò và số liệu trong câu hỏi đều là giả sử.', 'Figures 50 m³, 180–200 kg/m³, 280 °C, and 500 °C come from sources; all tables, batches, and question numbers here are made up.') },
          { type: 'callout', kind: 'warning', text: q('Than đang cháy sinh khí carbon monoxide không màu, không mùi, rất độc. Không đốt than trong phòng kín; con không tự đốt than hay nhóm lò.', 'Burning charcoal releases colourless, odourless, highly toxic carbon monoxide. Never burn charcoal indoors; never light charcoal or kilns yourself.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: gỗ qua lò hầm gần kín thành than đen; nhớ gỗ tự phân huỷ vì nhiệt, ít gió giữ thành than, bảo toàn khối lượng, bít kín chờ nguội.', 'Summary diagram: wood enters a nearly sealed kiln and becomes charcoal; remember heat splits wood, low air keeps charcoal, mass stays conserved, seal and cool fully.') },
        keyPoints: [
          { svg: figDecomp280, alt: altDecomp280, text: q('Nhiệt cao làm gỗ phân huỷ thành than và khí, không cần oxygen.', 'High heat decomposes wood into charcoal and gases without oxygen.') },
          { svg: figAirCompare, alt: altAirCompare, text: q('Lò gần kín giữ lại carbon; đốt đủ gió thì cháy thành tro.', 'Nearly sealed kilns keep carbon; open air burns it to ash.') },
          { svg: figMassKeep, alt: altMassKeep, text: q('Than nhẹ hơn củi vì nước, khí và khói đã thoát ra ngoài.', 'Charcoal weighs less as steam, gases, and smoke have escaped.') },
          { svg: figSmokeCool, alt: altSmokeCool, text: q('Thợ đọc khói để bít lò, trét nứt, chờ nguội hẳn mới mở.', 'Workers read smoke to seal, patch cracks, and cool fully first.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học phân biệt biến đổi tạo chất mới và phản ứng toả nhiệt, thu nhiệt, rất rõ trong lò hầm than.', 'Chemical Reactions covers changes making new substances plus exothermic and endothermic reactions, both seen in a charcoal kiln.') },
          { lesson: 'c8-conservation', note: q('Bài Định luật bảo toàn khối lượng giải thích vì sao thỏi than nhẹ hơn củi nhiều mà tổng khối lượng vẫn không đổi.', 'Conservation of Mass explains why charcoal weighs far less than wood while total mass stays unchanged.') }
        ]
      },
      practice: {
        questions: [
          mc('c8hc-p1', 'connect',
            q('Nối với bài Bảo toàn khối lượng. Giả sử 100 kg gỗ khô hẳn sau khi nung trong lò than chỉ cho 33 kg than. Phần 67 kg còn lại đã đi đâu?',
              'Link to Conservation of Mass. Suppose 100 kg of completely dry wood heated in a charcoal kiln yields only 33 kg of charcoal. Where did the remaining 67 kg go?'),
            [
              [q('Bị nhiệt độ cao trong lò thiêu biến mất hẳn nên tổng khối lượng giảm', 'Destroyed completely by high kiln heat so total mass became smaller'),
                q('Theo định luật bảo toàn khối lượng, các nguyên tử trong gỗ có tự biến mất khi xảy ra phản ứng hoá học không?', 'By conservation of mass, do atoms inside wood ever vanish during a chemical reaction?')],
              [q('Thoát khỏi lò thành hơi nước, khí và khói; tổng khối lượng vẫn đủ', 'Escaped the kiln as steam, gases, and smoke; total mass stays equal'),
                q('Gỗ phân huỷ tạo than rắn cùng hơi nước, khí và hơi hắc ín thoát qua lỗ khói, nên tổng khối lượng không đổi.', 'Wood decomposes into solid charcoal plus steam, gases, and tar vapour leaving the vent, keeping total mass equal.'), true],
              [q('Gỗ co nhỏ kích thước lại nên 67 kg tự mất theo phần thể tích co đi', 'The wood shrank in size so 67 kg vanished along with lost volume'),
                q('Vật co nhỏ chỉ làm các hạt xích gần nhau hơn. Nếu không có chất thoát ra thì cân nặng có giảm đi 67 kg không?', 'Shrinking only packs particles closer. Without matter leaving, could the weight drop by 67 kg?')],
              [q('Ngấm hết vào gạch vách lò rồi biến thành lớp đất nung màu đỏ nặng thêm', 'Soaked straight into the kiln bricks and turned them into heavier clay'),
                q('Suốt cả tháng đốt lò, có luồng gì liên tục thoát ra từ lỗ khói phía trên vách lò?', 'Throughout a full month of firing, what streams steadily out of the smoke vent at the top?')]
            ],
            q('Định luật bảo toàn khối lượng vẫn đúng. Khi 100 kg gỗ khô hẳn phân huỷ thành 33 kg than, đúng 67 kg còn lại đã thoát ra qua lỗ khói ở dạng hơi nước, các khí và hơi hắc ín.',
              'Conservation of mass still holds. When 100 kg of dry wood decomposes into 33 kg of charcoal, the other 67 kg escaped through the smoke vent as steam, gases, and tar vapour.'),
            { svg: figP1, alt: q('Khung trái ghi 100 kg gỗ khô, chỉ mũi tên sang hai khung bên phải: 33 kg than và ô nét đứt hỏi 67 kg còn lại đi đâu.', 'Left box shows 100 kg dry wood pointing right to two boxes: 33 kg charcoal and a dashed box asking where the other 67 kg went.') }),
          mc('c8hc-p2', 'find-error',
            q('Bạn Mai nói: “Than đước chỉ là củi phơi thật khô rồi bị khói lò nhuộm đen, nên đây chỉ là biến đổi vật lí.” Bạn Mai nhầm ở chỗ nào?',
              'Mai says: “Mangrove charcoal is just wood dried completely and stained black by kiln smoke, so it is only a physical change.” Where is Mai wrong?'),
            [
              [q('Củi chỉ cần phơi nắng nhiều tháng cũng tự đen vào tới lõi như than', 'Wood left in the sun for months also turns black to its core like charcoal'),
                q('Khúc củi phơi nắng thật khô bẻ ra bên trong vẫn là gỗ nâu hay đã hoá thành thỏi carbon đen?', 'When you snap a sun-dried log open, is its core still brown wood or black carbon?')],
              [q('Than đước vẫn là củi khô nhưng cứng hơn nên gọi là biến đổi hoá học', 'Mangrove charcoal is still dry wood, only harder, so it is chemical'),
                q('Ở bài Phản ứng hoá học, điều kiện để gọi là biến đổi hoá học là vật cứng hơn hay là có chất mới tạo thành?', 'In Chemical Reactions, is a chemical change defined by getting harder or by forming new substances?')],
              [q('Khói lò chỉ làm đổi mùi của củi chứ không làm đổi màu bề mặt bên ngoài', 'Kiln smoke only changes the wood’s smell without changing surface colour'),
                q('Khói bám có thể làm đen mặt ngoài, nhưng vì sao cả phần ruột bên trong thỏi than cũng đen, giòn và ít khói?', 'Smoke can darken an outside surface, yet why is the entire inside of charcoal black, brittle, and low-smoke?')],
              [q('Gỗ phân huỷ tạo than và khí, sinh chất mới nên là biến đổi hoá học', 'Wood decomposed into charcoal and gases, forming new matter chemically'),
                q('Nhiệt cao làm gỗ phân huỷ thành chất mới là than (chủ yếu là carbon), hơi nước và khí, không trở lại thành gỗ được.', 'High heat breaks wood into new substances—charcoal (mostly carbon), steam, and gases—which never turn back into wood.'), true]
            ],
            q('Bẻ đôi thỏi than thấy cả lõi bên trong đều đen và giòn, đốt lên rất ít khói, khác hẳn củi khô. Gỗ đã qua phản ứng phân huỷ tạo chất mới, là biến đổi hoá học.',
              'Snapping a charcoal stick reveals a black, brittle core that burns with little smoke, unlike dry wood. Wood underwent thermal decomposition into new substances—a chemical change.'),
            { svg: figP2, alt: q('Ba khung trung tính: khúc củi phơi nắng, thỏi than đen và ô dấu hỏi hỏi bạn Mai nhầm ở đâu.', 'Three neutral frames: sun-dried log, black charcoal stick, and a question mark box asking where Mai is wrong.') }),
          mc('c8hc-p3', 'what-if',
            q('Giả sử vách một lò than có vết nứt mà không ai trét bùn kín suốt những ngày chờ nguội. Khi mở lò, mẻ than dễ ra sao?',
              'Suppose a charcoal kiln wall has a crack that nobody seals with mud during the cooling days. When the kiln opens, how is the batch likely to turn out?'),
            [
              [q('Lò nguội nhanh hơn hẳn và thu được nhiều than đen nguyên vẹn hơn', 'The kiln cools much faster and yields more intact black charcoal'),
                q('Không khí lọt qua khe nứt gặp than đang nóng đỏ có làm lò mát ngay hay làm than cháy tiếp, toả thêm nhiệt?', 'Does air leaking onto hot charcoal cool it right away, or keep it burning and releasing more heat?')],
              [q('Hơi ẩm theo khe nứt vào làm than gần đó mềm lại thành củi nâu', 'Damp air enters the crack and turns nearby charcoal back into brown wood'),
                q('Gỗ đã biến đổi hoá học thành than rồi; không khí có làm than quay ngược lại thành gỗ được không?', 'Wood already changed chemically into charcoal; can outside air turn charcoal back into wood?')],
              [q('Gần khe nứt than cháy thành tro, mẻ ít than hơn và lò lâu nguội', 'Charcoal near the crack burns to ash, cutting yield and slowing cooling'),
                q('Gió mang oxygen lọt qua khe nứt đốt mất phần than nóng gần đó thành tro và tiếp tục toả nhiệt nên lò lâu nguội.', 'Air carrying oxygen leaks through the crack, burning nearby hot charcoal into ash and releasing extra heat that delays cooling.'), true],
              [q('Vết nứt nhỏ trên vách gạch không ảnh hưởng gì tới mẻ than bên trong', 'A small crack in the brick wall has no effect on the charcoal inside'),
                q('Dù khe nứt nhỏ, không khí vẫn rỉ vào suốt nhiều ngày khi than bên trong còn rất nóng. Carbon gặp oxygen lúc nóng sẽ ra sao?', 'Even a small crack lets air seep in for days while charcoal stays very hot. What happens when hot carbon meets oxygen?')]
            ],
            q('Trong những ngày chờ nguội, than vẫn còn rất nóng. Nếu vách có khe nứt không trét bùn, oxygen lọt vào làm than gần khe cháy thành tro, giảm lượng than và toả nhiệt khiến lò lâu nguội.',
              'During cooling days, charcoal stays very hot. An unsealed crack lets oxygen seep in, burning nearby charcoal into ash, reducing yield, and releasing heat that slows cooling.'),
            { svg: figP3, alt: q('Ba khung trung tính: lò gạch bít cửa có vết nứt đỏ trên vách, mũi tên gió thổi vào tường gạch và ô dấu hỏi.', 'Three neutral frames: sealed brick kiln with a wall crack, air arrows blowing at bricks, and a question mark box.') }),
          {
            id: 'c8hc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một lò nhỏ xếp 800 kg củi tươi, trong đó 300 kg là nước bay hết khi củi khô; phần gỗ khô còn lại cho 30% khối lượng than. Thu được bao nhiêu ki-lô-gam than?',
              'Suppose a small kiln holds 800 kg of fresh wood, including 300 kg of water that leaves during drying; the remaining dry wood gives 30% of its mass as charcoal. How many kilograms of charcoal form?'),
            figure: { svg: figP4, alt: q('Ba khúc củi xếp chồng cạnh hai khung ghi 800 kg với 300 nước và gỗ khô cho 30% than; bên dưới hỏi thu được bao nhiêu kg than.', 'Three stacked logs beside boxes reading 800 kg with 300 water and dry wood gives 30% charcoal; below asks how many kg of charcoal.') },
            answer: 150, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 240, feedback: q('240 kg là lấy 30% của cả 800 kg củi tươi. Con đã trừ đi 300 kg nước bay hơi trước chưa?', '240 kg takes 30% of all 800 kg of fresh wood. Did you subtract the 300 kg of water first?') },
              { value: 350, feedback: q('350 kg là phần gỗ khô đã bay ra thành hơi và khí. Đề đang hỏi phần than chiếm 30% hay phần bay đi?', '350 kg is the part of dry wood that escaped as vapour and gas. Does the question ask for the 30% charcoal or what escaped?') },
              { value: 90, feedback: q('90 kg là lấy 30% của 300 kg nước. Nước có hoá thành than không, hay phần gỗ khô mới tạo than?', '90 kg takes 30% of the 300 kg of water. Does water turn into charcoal, or does the dry wood?') }
            ],
            wrongFeedback: q('Con đã trừ phần nước bay hơi để tìm khối lượng gỗ khô trước khi tính 30% lượng than chưa?', 'Have you subtracted the water that leaves to find the dry wood mass before taking 30% for charcoal?'),
            hint: q('Bỏ 300 kg nước khỏi 800 kg củi tươi thì còn bao nhiêu gỗ khô, rồi 30% của phần gỗ khô đó bằng mấy?', 'After removing 300 kg of water from 800 kg of fresh wood, how much dry wood stays, and what is 30% of it?'),
            explain: q('Khối lượng gỗ khô còn lại là 800 − 300 = 500 kg. Lượng than thu được bằng 30% phần gỗ khô đó: 500 · 30% = 150 kg.',
              'Remaining dry wood mass is 800 − 300 = 500 kg. Charcoal formed is 30% of that dry wood: 500 · 30% = 150 kg.')
          },
          {
            id: 'c8hc-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm giai đoạn của một mẻ hầm than đước theo đúng thứ tự.',
              'Put these five stages of a mangrove charcoal batch in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, trên ô 1 là khúc củi đước và trên ô 5 là thỏi than đen.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with mangrove logs above box 1 and black charcoal above box 5.') },
            items: [
              { text: q('Xếp củi đước đầy vào trong lòng lò gạch', 'Stack mangrove wood tightly inside the brick kiln') },
              { text: q('Xây bít cửa lò, chừa lỗ gió nhỏ và lỗ khói rồi nhóm lửa', 'Brick up the door, leaving small air and smoke vents, and light the fire') },
              { text: q('Khói trắng dày bay ra ở lỗ khói khi củi khô dần', 'Thick white smoke pours from the vent as wood dries out') },
              { text: q('Khói chuyển gần như trong suốt, thợ bít kín tất cả các lỗ', 'Smoke turns nearly clear and workers seal every vent shut') },
              { text: q('Lò nguội hẳn, thợ tháo cửa gạch để dỡ lấy than', 'The kiln cools completely and workers open the door to unload charcoal') }
            ],
            wrongFeedback: q('Con kiểm từng cặp giai đoạn: dấu hiệu ở bước trước đã mở đường cho việc làm ở bước ngay sau chưa?', 'Check each pair of stages: does the earlier stage make the next action possible?'),
            hint: q('Chưa xếp củi vào lò có xây bít cửa được không, và khi khói còn trắng dày thì đã bít hết lỗ chưa?', 'Can you brick the door before stacking wood, or seal all vents while thick white smoke still pours out?'),
            explain: q('Thợ xếp củi đầy lò rồi mới xây bít cửa, chừa lỗ nhỏ và nhóm lửa. Khi củi khô có khói trắng dày; tới lúc khói gần trong suốt mới bít hết lỗ, chờ lò nguội hẳn rồi mở cửa lấy than.',
              'Workers stack wood before bricking the door with small vents and lighting the fire. Drying gives thick white smoke; once smoke turns nearly clear they seal all vents and wait until cool to unload.')
          },
          mc('c8hc-p6', 'real-world',
            q('Bảng ghi cách làm giả sử ở bốn lò có cùng lượng củi đước. Lò nào thu được nhiều than nhất?',
              'The table shows made-up methods for four kilns packed with equal mangrove wood. Which kiln yields the most charcoal?'),
            [
              [q('Lò A vì cửa mở toang lúc đốt giúp lò nóng mạnh và nhanh hơn', 'Kiln A because leaving the door wide open heats the wood faster'),
                q('Cửa mở toang suốt lúc đốt cho rất nhiều oxygen vào lò. Củi trong lò A sẽ thành than hay cháy thành tro?', 'Leaving the door wide open lets plenty of oxygen in. Will the wood turn into charcoal or burn into ash?')],
              [q('Lò B vì hạn chế gió lúc đốt, bít kín khi chín và chờ nguội hẳn', 'Kiln B because airflow stays low, vents seal when done, and it cools'),
                q('Lò B giữ đủ ít gió khi đốt để gỗ phân huỷ thành than, rồi bít kín và chờ nguội hẳn nên không bị cháy hao.', 'Kiln B limits air during firing so wood forms charcoal, then seals shut and cools fully so none burns away.'), true],
              [q('Lò C vì để hở lỗ khi than chín giúp hơi nóng thoát ra nhanh hơn', 'Kiln C because leaving vents open when done lets heat escape faster'),
                q('Khi than đã chín mà vẫn để hở lỗ thì oxygen tiếp tục tràn vào lò nóng. Phần than chín sẽ ra sao?', 'If vents stay open once charcoal is ready, oxygen keeps entering the hot kiln. What happens to the charcoal?')],
              [q('Lò D vì mở cửa lúc còn đỏ lấy than ra sớm sẽ tránh mất thêm chất', 'Kiln D because unloading while still red-hot avoids losing extra mass'),
                q('Con xem cột mở lò của lò D: mở cửa khi than bên trong vẫn còn nóng đỏ sẽ làm than gặp gì từ ngoài?', 'Check Kiln D’s opening column: opening the door while charcoal still glows red exposes it to what from outside?')]
            ],
            q('Lò A mở toang lúc đốt, lò C để hở khi chín và lò D mở lúc còn đỏ đều khiến oxygen vào đốt mất than thành tro. Chỉ lò B giữ đúng cả ba bước nên thu được nhiều than nhất.',
              'Kiln A burns wide open, Kiln C stays open when done, and Kiln D opens red-hot—all let oxygen burn charcoal to ash. Only Kiln B gets all three steps right for the highest yield.'),
            { svg: figP6, alt: q('Bảng bốn lò cùng lượng củi: A lúc đốt mở toang, khi chín bít kín, mở khi nguội; B lúc đốt chừa lỗ nhỏ, khi chín bít kín, mở khi nguội; C lúc đốt chừa lỗ nhỏ, khi chín để hở, mở khi nguội; D lúc đốt chừa lỗ nhỏ, khi chín bít kín, mở khi còn đỏ.', 'Table of four kilns with equal wood: A door wide open while firing, sealed when done, opened cool; B tiny vent, sealed when done, opened cool; C tiny vent, left open when done, opened cool; D tiny vent, sealed when done, opened red-hot.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh nghề hầm than và cách dùng, cất than an toàn. Các tình huống đều là giả sử.',
          'Three real-world situations around charcoal making and safe handling. All situations are made up.'),
        questions: [
          mc('c8hc-a1', 'explain',
            q('Giả sử cô chủ quán mua một bao than đước; vài thỏi bẻ ra thấy ruột còn nâu, khi nhóm đốt thì bốc rất nhiều khói. Vì sao những thỏi đó lại như vậy?',
              'Suppose a shop owner buys a sack of mangrove charcoal; a few sticks snap open with brown cores and smoke heavily when lit. Why are those sticks like that?'),
            [
              [q('Chỗ đó chưa đủ nóng nên gỗ chưa phân huỷ hết, còn chất bay hơi', 'That kiln spot stayed too cool, leaving raw wood and volatiles'),
                q('Phần gỗ ở góc lò chưa đủ nhiệt nên còn dở dang; khi đốt, chất bay hơi còn sót thoát ra tạo nhiều khói.', 'Wood in a cooler spot decomposed only partly; when burned, leftover volatile substances escape as heavy smoke.'), true],
              [q('Thỏi đó bị nung quá lâu nên than đen đổi lại thành màu nâu', 'Those sticks fired too long and turned from black to brown'),
                q('Nung càng đủ nóng trong lò kín thì gỗ càng phân huỷ kĩ thành than đen chắc và ít khói chứ có ngả nâu lại không?', 'Higher heat in a sealed kiln turns wood more completely into black low-smoke charcoal—would it turn brown again?')],
              [q('Than đước tốt vốn phải có lõi nâu mới giữ được nhiều chất dễ cháy', 'Good mangrove charcoal always keeps a brown core to burn hotter'),
                q('Than đước chín kĩ có đặc điểm gì: ruột đen đều ít khói hay ruột nâu nhiều khói?', 'What marks well-made mangrove charcoal: an evenly black low-smoke core or a smoky brown core?')],
              [q('Thợ không trét bùn kín vách nên tro trắng bám vào làm ruột thỏi nâu', 'Unsealed wall cracks let white ash seep in and turn the core brown'),
                q('Tro có màu trắng xám và tơi vụn; nó có biến thành lõi gỗ nâu chắc bên trong thỏi than được không?', 'Ash is loose and grey-white; could it turn into a firm brown wooden core inside a stick?')]
            ],
            q('Than đước chín kĩ có ruột đen đều và ít khói vì chất bay hơi đã thoát hết trong lò. Thỏi ruột nâu là chỗ gỗ chưa nhận đủ nhiệt, phân huỷ dở nên khi đốt còn nhiều khói.',
              'Well-finished mangrove charcoal is black right through and low-smoke because volatiles already escaped. Brown cores came from cooler kiln spots where wood barely decomposed, smoking heavily when lit.'),
            { svg: figA1, alt: q('Ba khung trung tính: thỏi than bẻ ra thấy lõi nâu ở giữa, thỏi than đốt bốc nhiều khói dày và ô dấu hỏi.', 'Three neutral frames: charcoal stick with a brown core inside, burning stick giving off heavy smoke, and a question mark box.') }),
          mc('c8hc-a2', 'real-world',
            q('Giả sử thợ vừa dỡ xong một mẻ than, kiểm tra thấy vài thỏi bên trong vẫn còn ấm. Cách xử lí nào an toàn nhất?',
              'Suppose workers just unloaded a charcoal batch and notice a few sticks still feel warm inside. Which handling choice is safest?'),
            [
              [q('Đổ ngay cả mẻ than vào kho mái lá gần đó cho đỡ bị nắng mưa', 'Dump the whole batch straight into a thatch shed to stay dry'),
                q('Than còn ấm có thể âm ỉ bén lửa lại khi gặp gió. Để cạnh mái lá dễ cháy có an toàn không?', 'Warm charcoal can flare up again in a breeze. Is placing it inside a flammable thatch shed safe?')],
              [q('Đóng kín vào bao tải rồi chất chồng ngay lên ghe để kịp đi bán', 'Pack them tightly into sacks and stack onto a boat for market'),
                q('Chất chồng kín trong bao giữ nhiệt bên trong; thỏi còn âm ỉ có thể nóng lên rồi bốc cháy trên ghe đấy.', 'Stacking tight sacks traps heat inside; smouldering pieces can heat up and catch fire on the boat.')],
              [q('Phủ dày một lớp rơm khô lên trên đống than để tránh bị ướt nước', 'Cover the charcoal pile thickly with dry straw to keep rain off'),
                q('Rơm khô là chất rất dễ bắt lửa. Phủ rơm lên những thỏi than còn ấm dễ gây ra chuyện gì?', 'Dry straw catches fire very easily. What could happen if dry straw covers warm charcoal sticks?')],
              [q('Để riêng ngoài sân trống chờ nguội, có sẵn nước và người lớn trông', 'Leave apart in an open yard to cool with water and adults near'),
                q('Tách riêng ở sân trống xa đồ dễ cháy, có người lớn trông và sẵn nước giúp ngăn than âm ỉ bùng cháy lan.', 'Keeping warm sticks separate in an open yard with adults and water ready stops smouldering from spreading fire.'), true]
            ],
            q('Than vừa dỡ còn ấm có thể còn điểm âm ỉ bên trong và gặp không khí sẽ bùng cháy lại. Cần để riêng ngoài sân trống xa rơm, mái lá, có sẵn nước và người lớn theo dõi tới khi nguội hẳn.',
              'Freshly unloaded warm charcoal may still smoulder inside and reignite in open air. Keep it separate in an open yard away from straw or thatch, with water ready and adults watching until completely cool.'),
            { svg: figA2, alt: q('Hai thỏi than còn điểm đỏ ấm toả nhiệt chỉ mũi tên sang ô dấu hỏi hỏi cách xử lí an toàn.', 'Two warm charcoal sticks with glowing specks point to a question mark box asking for safe handling.') }),
          {
            id: 'c8hc-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Đốt lò nóng cả tháng trời, sao củi đước không cháy thành tro hết mà lại biến thành than?” Con trả lời bạn thế nào?',
              'A friend asks: “If the kiln stays hot for a whole month, why doesn’t the mangrove wood burn all into ash instead of turning into charcoal?” How do you answer?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: lò gạch hầm than, hai thỏi than đen và ô dấu hỏi hỏi vì sao đốt lâu mà không thành tro.', 'Three neutral frames: brick charcoal kiln, two black charcoal sticks, and a question mark box asking why wood does not turn to ash.') },
            points: [
              q('Lò xây bít kín, chỉ chừa lỗ nhỏ nên hầu như thiếu oxygen, carbon không cháy hết.', 'The bricked kiln has tiny vents, limiting oxygen so carbon does not burn away.'),
              q('Nhiệt cao làm gỗ phân huỷ thành than (carbon) cùng hơi nước, khí và khói bay ra.', 'High heat decomposes wood into charcoal (carbon) plus escaping steam and gases.'),
              q('Than chín thì bít hết lỗ chờ nguội hẳn, ngăn oxygen vào làm than cháy thành tro.', 'Once ready, all vents seal until cool, keeping oxygen from burning charcoal to ash.')
            ],
            model: q('Củi chỉ thành tro khi gặp đủ oxygen lúc nóng. Trong lò than, thợ xây bít cửa, chỉ chừa lỗ nhỏ để ít củi cháy sinh nhiệt. Gỗ còn lại nóng lên trong chỗ thiếu oxygen nên phân huỷ thành than và khí bay ra. Than chín thì bít kín chờ nguội hẳn nên không cháy.',
              'Wood turns to ash only when hot carbon meets enough oxygen. Workers brick the kiln with tiny vents so little wood burns for heat. The rest heats with little oxygen, decomposing into charcoal and gases. Sealing it until cool stops burning.'),
            explain: q('Câu trả lời tốt nêu được lò gần kín nên thiếu oxygen để carbon cháy thành tro, nhiệt cao làm gỗ phân huỷ thành than và khí, rồi bít kín chờ nguội hẳn.',
              'A strong answer explains that the nearly sealed kiln limits oxygen so carbon does not burn to ash, heat decomposes wood into charcoal and gases, and sealing until cool protects it.')
          }
        ],
        mission: q('Ở nhà (không dùng lửa): trên một tờ giấy, con vẽ hai hình đặt cạnh nhau là bếp củi ngoài trời và lò hầm than gần kín. Ở mỗi hình, con vẽ mũi tên ghi rõ chất đi vào, chất đi ra và ghi tên chất rắn còn lại sau cùng. Bên dưới, con viết 2 câu giải thích vì sao chất rắn còn lại ở hai nơi lại khác nhau.',
          'At home (no fire): on one sheet of paper, draw an open-air wood fire and a nearly sealed charcoal kiln side by side. On each drawing, add arrows labelling what goes in, what comes out, and the solid left behind. Below, write 2 sentences explaining why the leftover solids differ.')
      },
      review: {
        cards: [
          { id: 'c8hc-r1', front: q('Vì sao nung gỗ trong lò gần kín tạo ra than mà không cần oxygen?', 'Why does heating wood in a nearly sealed kiln make charcoal without needing oxygen?'),
            back: q('Tới khoảng 280 °C, gỗ tự phân huỷ vì nhiệt (biến đổi hoá học) thành than (phần lớn là carbon), hơi nước, khí và hơi hắc ín; muốn than tốt cần tới khoảng 500 °C. Phương trình chữ: gỗ → than + hơi nước + các khí.', 'Around 280 °C, wood thermally decomposes (a chemical change) into charcoal (mostly carbon), steam, gases, and tar vapour; firm charcoal needs about 500 °C. Word equation: wood → charcoal + steam + gases.') },
          { id: 'c8hc-r2', front: q('Vì sao đốt củi ngoài trời còn tro, còn trong lò hầm than lại thu được than?', 'Why does burning wood outdoors leave ash, while a charcoal kiln yields charcoal?'),
            back: q('Carbon chỉ cháy thành khí carbon dioxide khi gặp oxygen lúc còn nóng. Lò gần kín hạn chế oxygen nên giữ lại carbon thành than; đốt ngoài trời đủ gió làm carbon cháy hết, chỉ còn chút tro khoáng.', 'Carbon burns into carbon dioxide only when it meets oxygen while hot. A nearly sealed kiln limits oxygen so carbon stays as charcoal; outdoors with plenty of air, carbon burns away, leaving only mineral ash.') },
          { id: 'c8hc-r3', front: q('Thỏi than nhẹ hơn khúc củi rất nhiều, vậy phần khối lượng hụt đi đâu?', 'Charcoal weighs far less than the starting wood—where did the missing mass go?'),
            back: q('Phần hụt không biến mất mà thoát qua lỗ khói thành hơi nước, các khí và khói (bảo toàn khối lượng). Gỗ khô hẳn nung tới 500 °C còn khoảng một phần ba khối lượng thành than.', 'The missing mass did not vanish; it left through the smoke vent as steam, gases, and smoke (conservation of mass). Dry wood heated to 500 °C yields roughly one third of its mass as charcoal.') },
          { id: 'c8hc-r4', front: q('Thợ hầm than “đọc khói” thế nào, và vì sao phải trét bùn khe nứt, chờ nguội hẳn mới mở lò?', 'How do kiln workers “read smoke”, and why seal cracks with mud and wait until cool to open?'),
            back: q('Khói đổi từ trắng dày (nhiều hơi nước) sang xanh nhạt rồi gần trong suốt là than chín, thợ bít hết lỗ. Vách nứt hay mở lò lúc còn nóng đỏ đều khiến oxygen vào đốt than thành tro.', 'Smoke shifts from thick white (steam) to pale blue to nearly clear when ready, so workers seal every vent. Cracks or opening while red-hot let oxygen in to burn charcoal to ash.') },
          { id: 'c8hc-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi ở gần than đang cháy và lò hầm than?', 'What safety rule must you remember around burning charcoal and charcoal kilns?'),
            back: q('Than đang cháy sinh khí carbon monoxide không màu, không mùi, rất độc. Không đốt than trong phòng kín; con không tự đốt than hay nhóm lò.', 'Burning charcoal releases colourless, odourless, highly toxic carbon monoxide. Never burn charcoal indoors; never light charcoal or kilns yourself.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

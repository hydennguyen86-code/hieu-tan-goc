/* Lesson: c8-tomato-glasshouse — Trưa hè nóng, nhà kính cà chua vẫn đốt khí: để làm gì? /
 * A tomato glasshouse burns gas on a hot summer noon: what for?:
 * Nhiều nhà kính trồng cà chua vùng ôn đới đốt khí thiên nhiên (thành phần chính là methane CH₄)
 * cả vào trưa hè nóng. Không khí ngoài trời chỉ có khoảng 4 phân tử carbon dioxide trên 10 000
 * phân tử khí; trong nhà kính đóng kín lúc nắng gắt, lá cà chua quang hợp mạnh có thể kéo mức này
 * xuống còn khoảng 2 trên 10 000, làm cây chậm tạo đường. Đốt hoàn toàn khí thiên nhiên theo
 * phương trình hoá học CH₄ + 2O₂ → CO₂ + 2H₂O tạo ra khoảng 1,8 kg carbon dioxide trên mỗi 1 m³
 * khí đốt; nguyên tử carbon từ methane chuyển vào carbon dioxide. Khí thải được lọc sạch, làm
 * nguội rồi thổi qua ống trắng đục lỗ đặt dưới tán lá, còn nhiệt dư được trữ trong bồn nước lớn
 * để sưởi vào ban đêm. Bổ sung carbon dioxide đúng cách quanh năm có thể tăng năng suất khoảng
 * 20–30%. Tuy nhiên khi mở cửa mái giải nhiệt, một phần lớn carbon dioxide thoát ra trời, nên
 * người trồng cũng tìm thêm các nguồn carbon dioxide sạch khác.
 *
 * Kĩ năng đo:
 * - c8-tp-why: c8tp-c1 c8tp-p1 c8tp-p2 c8tp-p3 c8tp-a1
 * - c8-tp-act: c8tp-c2 c8tp-p4 c8tp-p5 c8tp-p6 c8tp-a2 c8tp-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài YouTube lược tiền tố https:// theo quy định an toàn hệ thống):
 * - Oklahoma State Univ [trích], extension.okstate.edu/fact-sheets/greenhouse-carbon-dioxide-supplementation:
 *   nồng độ carbon dioxide ngoài trời ~4 trên 10 000 phân tử khí; nhà kính đóng kín nắng gắt tụt mạnh.
 * - Ontario Gov [trích], www.ontario.ca/page/supplemental-carbon-dioxide-greenhouses:
 *   đốt khí thiên nhiên (~1,8 kg CO₂ trên 1 m³ khí), làm sạch khí thải, phân phối dưới tán lá và lưu trữ nhiệt.
 * - AHDB [trích], horticulture.ahdb.org.uk/knowledge-library/co2-best-practice-guide-background:
 *   bổ sung CO₂ quanh năm tăng năng suất khoảng 20–30%; mở cửa mái làm thất thoát phần lớn CO₂.
 * - An toàn khí độc trong phòng kín: NHS [trích], www.nhs.uk/conditions/carbon-monoxide-poisoning/;
 *   Quyết định 1166/QĐ-TTg (gọi 115 hoặc 113 khi cấp cứu).
 *
 * Quy ước số liệu: hai nhà kính A và B ở c8tp-c1, thử nghiệm bốn mức CO₂ ở c8tp-c2, bài toán 48 kg
 * methane ở c8tp-p4 (16 kg tạo 44 kg CO₂, nửa thoát cửa mái), bảng bốn nguồn khí A–D ở c8tp-p6
 * (khí bẩn 3–95 phần triệu, giá 4–19 nghìn đồng), sự cố rụng hoa ở c8tp-a1, so sánh giờ thổi ở
 * c8tp-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#eff6ff', WATER = '#bae6fd', YELLOW = '#facc15', ORANGE = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|m³|m|cm|câu|ngày|tháng|giờ|phút|buồng|ô|bước|cây|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|m³|m|cm|cases?|days?|months?|hours?|minutes?|chambers?|squares?|steps?|plants?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function path(d, stroke, sw, extra, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 4.5); }

  /* Shared SVG primitives matching prompt style */
  function co2Mol(x, y, s) {
    var k = s || 1;
    return dot(x - 6 * k, y, 3.6 * k, RED) + dot(x, y, 4.2 * k, LINE) + dot(x + 6 * k, y, 3.6 * k, RED);
  }
  function tomato(x, y, s) {
    var k = s || 1;
    return path('M ' + x + ' ' + y + ' V ' + (y - 38 * k), GREEN, 3.2 * k, ' stroke-linecap="round"') +
      path('M ' + x + ' ' + (y - 26 * k) + ' L ' + (x - 11 * k) + ' ' + (y - 32 * k) +
        ' M ' + x + ' ' + (y - 18 * k) + ' L ' + (x + 11 * k) + ' ' + (y - 24 * k), GREEN, 2.4 * k) +
      dot(x - 7 * k, y - 14 * k, 4.2 * k, RED) + dot(x + 7 * k, y - 22 * k, 4.2 * k, RED);
  }
  function furnace(x, y, yellowFlame) {
    var fc = yellowFlame ? '#f59e0b' : '#2563eb';
    return rect(x, y, 44, 52, '#cbd5e1', LINE, 1.8, 6) +
      path('M ' + (x + 22) + ' ' + (y + 12) + ' C ' + (x + 31) + ' ' + (y + 24) + ' ' + (x + 31) + ' ' + (y + 38) + ' ' + (x + 22) + ' ' + (y + 42) +
        ' C ' + (x + 13) + ' ' + (y + 38) + ' ' + (x + 13) + ' ' + (y + 24) + ' ' + (x + 22) + ' ' + (y + 12) + ' Z', null, 0, '', fc);
  }
  function glasshouse(x, y, w, h, roofOpen) {
    var mid = x + w / 2, eave = y + 30;
    var s = '<polygon points="' + x + ',' + eave + ' ' + mid + ',' + y + ' ' + (x + w) + ',' + eave + ' ' + (x + w) + ',' + (y + h) + ' ' + x + ',' + (y + h) +
      '" fill="#ffffff" fill-opacity="0.78" stroke="' + SLATE + '" stroke-width="2"/>';
    if (roofOpen) {
      s += path('M ' + (mid + 8) + ' ' + (y + 6) + ' L ' + (mid + 34) + ' ' + (y - 4), SURF, 3, ' stroke-linecap="round"');
    }
    return s;
  }
  function perfPipe(x, y, w) {
    return rect(x, y, w, 8, '#ffffff', SLATE, 1.3, 4) +
      dot(x + w * 0.25, y + 4, 1.5, LINE) + dot(x + w * 0.5, y + 4, 1.5, LINE) + dot(x + w * 0.75, y + 4, 1.5, LINE);
  }

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(16, 18, 200, 148, SKY, LINE, 2, 10) +
    dot(192, 40, 14, YELLOW, AMBER) +
    furnace(24, 104, false) +
    glasshouse(82, 48, 122, 110, false) +
    perfPipe(92, 146, 102) +
    tomato(120, 146, 0.9) +
    tomato(162, 146, 0.9) +
    path('M 68 150 H 92', LINE, 3) +
    go(222, 92, 248, 92, SURF, 4.5) +
    rect(254, 26, 130, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(319, 104, '?', RED, 40) +
    lab(116, 200, 'trưa hè đốt khí', 'hot noon furnace', BLUE) +
    lab(319, 200, 'để làm gì?', 'what for?', RED),
    238
  );

  /* ---------- learning part 1 figures (4 items) ---------- */
  var figLowAir = card(
    rect(16, 18, 368, 148, SKY, LINE, 2, 10) +
    dot(352, 42, 15, YELLOW, AMBER) +
    glasshouse(64, 46, 224, 112, false) +
    tomato(120, 154, 1.0) + tomato(176, 154, 1.0) + tomato(232, 154, 1.0) +
    co2Mol(148, 92, 0.95) + co2Mol(208, 92, 0.95) +
    lab(200, 206, 'nhà kín trưa nắng: thiếu CO₂', 'closed sunny noon: low CO₂', RED),
    246
  );

  var figEq = card(
    rect(16, 18, 368, 148, '#ffffff', LINE, 2, 10) +
    rect(24, 34, 154, 116, '#eff6ff', BLUE, 2, 10) +
    same(101, 74, 'CH₄ + 2O₂', BLUE, 22) +
    lab(101, 108, 'tham gia', 'reactants', SLATE) +
    go(182, 92, 212, 92, INK, 4) +
    rect(218, 34, 158, 116, '#f0fdf4', GREEN, 2, 10) +
    same(297, 74, 'CO₂ + 2H₂O', GREEN, 22) +
    lab(297, 108, 'sản phẩm', 'products', SLATE) +
    lab(200, 206, 'nguyên tử C chuyển vào CO₂', 'carbon moves into CO₂', BLUE),
    246
  );

  var figCleanPipe = card(
    rect(16, 18, 368, 148, SKY, LINE, 2, 10) +
    furnace(24, 98, false) +
    rect(78, 94, 78, 56, '#e0f2fe', SURF, 1.8, 8) +
    lab(117, 118, 'lọc', 'clean', BLUE) +
    path('M 68 124 H 78 M 156 124 H 170', LINE, 3) +
    glasshouse(170, 44, 202, 114, false) +
    perfPipe(182, 146, 178) +
    tomato(220, 146, 0.95) + tomato(272, 146, 0.95) + tomato(322, 146, 0.95) +
    co2Mol(244, 116, 0.8) + co2Mol(298, 116, 0.8) +
    dot(224, 136, 3, WATER, SURF) + dot(314, 136, 3, WATER, SURF) +
    lab(200, 206, 'lọc nguội, thổi ống dưới lá', 'cleaned, piped under leaves', GREEN),
    246
  );

  var figTank = card(
    rect(16, 18, 168, 148, '#fff7ed', ORANGE, 2, 10) +
    furnace(26, 86, false) +
    go(74, 112, 98, 112, ORANGE, 4) +
    rect(102, 62, 74, 84, '#fed7aa', ORANGE, 2, 8) +
    lab(139, 98, 'nước', 'water', ORANGE) +
    path('M 200 18 V 166', '#cbd5e1', 2) +
    rect(216, 18, 168, 148, '#eff6ff', BLUE, 2, 10) +
    glasshouse(236, 52, 128, 102, false) +
    tomato(280, 150, 0.85) + tomato(324, 150, 0.85) +
    lab(100, 206, 'trữ nhiệt', 'store heat', ORANGE) +
    lab(300, 206, 'sưởi đêm', 'night heat', BLUE),
    246
  );

  /* ---------- learning part 2 figures (4 items) ---------- */
  var figRealNum = card(
    lab(200, 22, 'Số đo thật, tính chừng', 'Rough real numbers', BLUE) +
    rect(16, 62, 368, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Ngoài: 4; kín: 2 / 10 000', 'Air: 4; closed: 2 / 10,000', BLUE) +
    rect(16, 132, 368, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, '1 m³: 1,8 kg CO₂; +20–30%', '1 m³: 1.8 kg CO₂; +20–30%', GREEN),
    208
  );

  var figCarbonMass = card(
    rect(16, 18, 368, 148, '#ffffff', LINE, 2, 10) +
    dot(64, 52, 16, YELLOW, AMBER) +
    dot(64, 114, 12, WATER, SURF) +
    co2Mol(154, 84, 1.3) +
    go(192, 84, 232, 84, GREEN, 4.5) +
    tomato(296, 144, 1.35) +
    lab(200, 206, 'chất khô của cây giàu carbon', 'dry plant mass rich in carbon', GREEN),
    246
  );

  var figRoofLoss = card(
    rect(16, 18, 368, 148, SKY, LINE, 2, 10) +
    glasshouse(76, 52, 248, 106, true) +
    tomato(148, 154, 0.9) + tomato(252, 154, 0.9) +
    co2Mol(224, 72, 0.9) +
    go(228, 66, 266, 30, RED, 4) +
    co2Mol(278, 32, 0.9) +
    lab(200, 206, 'mở cửa mái: CO₂ bay ra trời', 'open roof vent: CO₂ escapes', RED),
    246
  );

  var figSafe = card(
    rect(16, 18, 368, 148, '#fef2f2', RED, 2, 10) +
    rect(108, 42, 184, 104, '#ffffff', LINE, 2, 8) + furnace(178, 66, true) +
    path('M 128 56 L 272 132 M 272 56 L 128 132', RED, 5, ' stroke-linecap="round"') +
    lab(200, 206, 'cấm đốt trong phòng kín', 'never burn indoors', RED),
    246
  );

  var figSummary = card(
    rect(16, 16, 168, 108, SKY, LINE, 2, 10) +
    furnace(26, 62, false) +
    glasshouse(82, 34, 92, 82, false) +
    tomato(128, 112, 0.72) +
    rect(216, 16, 168, 108, '#fff7ed', ORANGE, 2, 10) +
    rect(226, 36, 148, 68, '#fed7aa', ORANGE, 2, 8) +
    lab(300, 66, 'bồn nước', 'water tank', ORANGE) +
    path('M 200 138 V 264', '#cbd5e1', 2) +
    lab(100, 166, 'tạo CO₂ sạch', 'clean CO₂', BLUE) +
    lab(300, 166, 'trữ nhiệt dư', 'store heat', ORANGE) +
    lab(100, 226, 'giữ kín khí', 'limit escape', GREEN) +
    lab(300, 226, 'giữ thoáng', 'fresh air', RED),
    272
  );

  /* ---------- question figures (NEUTRAL, no #dcfce7/#16a34a!) ---------- */
  var figC1 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    path('M 122 22 V 162', SLATE, 2, ' stroke-dasharray="4 3"') +
    lab(68, 42, 'Nhà A', 'House A', INK) +
    lab(176, 42, 'Nhà B', 'House B', INK) +
    same(68, 92, '22 °C', SLATE, 22) +
    same(176, 92, '22 °C', SLATE, 22) +
    lab(68, 122, 'nặng', 'heavy', BLUE) +
    lab(176, 122, 'nhẹ', 'light', SLATE) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'vì sao Nhà A nặng hơn?', 'why is House A heavier?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(26, 46, 42, 92, '#ffffff', SLATE, 1.6, 6) +
    rect(76, 46, 42, 92, '#ffffff', SLATE, 1.6, 6) +
    rect(126, 46, 42, 92, '#ffffff', SLATE, 1.6, 6) +
    rect(176, 46, 42, 92, '#ffffff', SLATE, 1.6, 6) +
    co2Mol(47, 88, 0.7) + co2Mol(97, 88, 0.7) + co2Mol(147, 88, 0.7) + co2Mol(197, 88, 0.7) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'thử riêng mức CO₂ ra sao?', 'how to test CO₂ alone?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    furnace(36, 66, false) +
    go(90, 92, 124, 92, SURF, 4) +
    co2Mol(162, 74, 1.0) +
    dot(150, 112, 6, WATER, SURF) + dot(174, 112, 6, WATER, SURF) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'chất nào cháy cũng ra thế?', 'which burns the same way?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    furnace(24, 66, false) +
    go(74, 92, 104, 92, SURF, 4) +
    same(162, 98, 'CH₄ → ?', BLUE, 22) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'khí đốt có biến mất?', 'does fuel vanish?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(34, 52, 86, 80, '#e2e8f0', LINE, 1.8, 8) +
    same(77, 98, '1 m³', INK, 22) +
    go(126, 92, 160, 92, SURF, 4) +
    furnace(166, 66, false) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'khí bị pha: CO₂ ra sao?', 'diluted gas: CO₂ output?', RED),
    246
  );

  /* figP4 (numeric): ZERO 66, 132, 24, 22! */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10) +
    lab(101, 38, '48 kg CH₄', '48 kg gas', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10) +
    lab(299, 38, '16 → 44 kg', '16 to 44 kg', AMBER) +
    rect(8, 88, 384, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(200, 112, 'một nửa thoát qua cửa mái', 'half escapes through roof vents', SLATE) +
    rect(156, 158, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 190, '?', RED, 30) +
    lab(200, 232, 'còn lại bao nhiêu kg CO₂?', 'how many kg CO₂ remain?', RED),
    270
  );

  /* figP5 (order): ONLY five empty numbered boxes 1..5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 CO2 sources A-D, neutral white rows, NO p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '3', '19'],
      ['B', '95', '4'],
      ['C', '9', '6'],
      ['D', '61', '14']
    ];
    var s = lab(56, 28, 'Nguồn', 'Source', INK) +
      lab(176, 28, 'Khí bẩn', 'Impurity', RED) +
      lab(314, 28, 'Giá (nghìn)', 'Cost (k)', BLUE) +
      path('M 4 62 H 396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="batch-row"') +
        same(56, y0 + 37, r[0], INK) +
        same(176, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'Nguồn nào hợp cả hai mức?', 'Which source fits both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    furnace(34, 74, true) +
    rect(34, 74, 44, 10, '#334155', null, 0, 2) +
    glasshouse(98, 48, 118, 104, false) +
    dot(140, 134, 4, AMBER) + dot(172, 138, 4, AMBER) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'nghi do đâu, xử lí sao?', 'what cause, what action?', RED),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(28, 44, 86, 100, '#ffffff', SLATE, 1.8, 8) +
    same(71, 102, '8h', BLUE, 26) +
    rect(130, 44, 86, 100, '#ffffff', SLATE, 1.8, 8) +
    same(173, 102, '12h', AMBER, 26) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'thử giờ thổi ra sao?', 'how to test blow time?', BLUE),
    246
  );

  /* figA3 (open): strictly neutral slate/grey/white, NO green/blue/purple/orange/brown cues */
  var figA3 = card(
    rect(20, 24, 208, 132, '#f8fafc', SLATE, 2, 10) +
    rect(38, 44, 172, 92, '#ffffff', '#475569', 1.8, 6) +
    rect(58, 72, 46, 48, '#e2e8f0', '#475569', 1.6, 4) +
    rect(142, 94, 34, 26, '#cbd5e1', '#475569', 1.6, 4) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 194, 'bê lò vào phòng kín?', 'bring stove indoors?', INK),
    234
  );

  var altEq = q('Phương trình hoá học: CH₄ cộng 2O₂ (chất tham gia) tạo thành CO₂ cộng 2H₂O (sản phẩm), nguyên tử C chuyển vào CO₂.',
    'Chemical equation: CH₄ plus 2O₂ (reactants) yields CO₂ plus 2H₂O (products), moving carbon into CO₂.');
  var altCleanPipe = q('Lò đốt bên ngoài nối qua bộ lọc làm nguội, dẫn khí sạch qua ống trắng đục lỗ đặt dưới tán cây cà chua trong nhà kính.',
    'Outside furnace linked to a cleaner and cooler, piping clean gas through a white perforated tube under tomato leaves.');
  var altTank = q('Bên trái là lò đốt ban ngày trữ nhiệt dư vào bồn nước lớn; bên phải là nhà kính dùng nhiệt đó sưởi vào đêm lạnh.',
    'Left: daytime furnace storing extra heat in a water tank; right: glasshouse warmed at night.');
  var altRoofLoss = q('Nhà kính mở cửa mái, mũi tên đỏ chỉ các cụm phân tử CO₂ thoát ngược lên trời.',
    'Glasshouse with open roof vent and a red arrow showing CO₂ molecules escaping to the sky.');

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
    id: 'c8-tomato-glasshouse',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học. Vì sao nhà kính cà chua đốt khí trưa hè và giữ an toàn?',
      'Chemical reactions extension. Why do tomato glasshouses burn gas at summer noon, and how to stay safe?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactants'),
      q('sản phẩm', 'products'),
      q('phương trình hoá học', 'chemical equation'),
      q('khối lượng mol', 'molar mass'),
      q('carbon dioxide', 'carbon dioxide'),
      q('oxygen', 'oxygen'),
      q('quang hợp', 'photosynthesis')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bên Trong Nhà Máy Official', verified: '2027-01-02', title: q('Bên trong nhà kính cà chua giữa sa mạc nước Úc', 'Inside a tomato glasshouse in the Australian desert (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=6l1EnG5_jY0' },
      { kind: 'video', lang: 'en', source: 'Peekanism', verified: '2027-01-02', title: q('Vì sao nhà kính đốt khí giữa mùa hè? (tiếng Anh)', 'Why greenhouses burn gas in summer'), url: 'https://www.youtube.com/watch?v=lOWP2tLDTTA' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè nắng gắt, trong nhà kính trồng cà chua ở vùng ôn đới vốn đã nóng. Vậy mà lò khí thiên nhiên bên ngoài vẫn cháy lửa xanh, dẫn khí đã lọc theo ống trắng dưới tán lá.',
          'On a hot summer noon, a temperate tomato glasshouse is already warm. Yet its outside natural gas furnace still burns blue, piping cleaned gas under the leaves.'),
        prompt: q('Theo con, họ chạy lò đốt khí vào trưa hè nóng chủ yếu để làm gì?',
          'Why do growers mainly run that gas furnace on a hot summer noon?'),
        figure: { svg: figHook, alt: q('Lò đốt lửa xanh bên ngoài nối ống trắng vào dưới cây cà chua trong nhà kính giữa trưa nắng, mũi tên chỉ sang ô dấu hỏi.', 'Outside blue-flame furnace piped under tomato plants in a sunny glasshouse, with an arrow to a question mark.') },
        options: [
          { text: q('Lấy carbon dioxide sạch cho lá tạo đường nuôi trái', 'Get clean carbon dioxide so leaves make sugar') },
          { text: q('Sưởi không khí nhà kính nóng hơn nữa cho trái cà chua chín thật nhanh', 'Heat the glasshouse air much hotter so tomato fruit ripens faster') },
          { text: q('Thổi luồng khói ấm qua tán cây để làm khô giọt nước và đuổi sâu bọ', 'Blow warm smoke over tomato plants to dry droplets and chase pests away') }
        ],
        answer: 0,
        reveal: q('Họ không cần sưởi trưa hè cũng không thổi khói bẩn lên lá. Lò đốt khí thiên nhiên sinh carbon dioxide sạch cho lá quang hợp, còn nhiệt dư trữ trong bồn nước. Phản ứng đó diễn ra ra sao?',
          'They do not need summer heating or dirty smoke. Burning natural gas yields clean carbon dioxide for leaves to photosynthesise, while extra heat goes to water tanks. How does that reaction work?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng tình huống giả sử. Con chọn từng câu, đoán trước rồi mới xem kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Both games below use supposed models. Pick a case, guess first, then see the result; only your first guess per case counts.'),
        widget: 'c8-tomato-glasshouse/lab',
        tasks: [
          { id: 'c8tp-t1', auto: true, text: q('Mở Cà chua làm ra đường chậm hơn hay nhanh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do tomatoes make sugar slower or faster? Get 4 first-try hits.') },
          { id: 'c8tp-t2', auto: true, text: q('Mở Cháy hết thì ra chất gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What forms when it burns completely? Get 4 first-try hits.') },
          { id: 'c8tp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 2, chất nào cháy hết tạo CO₂ và nước, chất nào không?', 'Answer for yourself, then tick: in game 2, which substances yield CO₂ and water, and which do not?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phản ứng đốt khí và đường đi của carbon dioxide', 'The burning reaction and the path of carbon dioxide'),
            items: [
              { svg: figLowAir, alt: q('Nhà kính đóng kín dưới nắng trưa chỉ còn vài cụm phân tử CO₂ quanh các cây cà chua.', 'Closed glasshouse under noon sun with only a few CO₂ molecules left around tomato plants.'),
                text: q('Trưa nắng trong nhà kín, lá **quang hợp** mạnh làm **carbon dioxide** tụt nhanh, cây chậm tạo đường.', 'At sunny noon in a closed house, fast **photosynthesis** drains **carbon dioxide**, slowing sugar making.') },
              { svg: figEq, alt: altEq,
                text: q('Khí thiên nhiên chủ yếu là methane: **CH₄ + 2O₂ → CO₂ + 2H₂O**; nguyên tử C chuyển vào CO₂.', 'Natural gas is mainly methane: **CH₄ + 2O₂ → CO₂ + 2H₂O**; carbon atoms move into CO₂.') },
              { svg: figCleanPipe, alt: altCleanPipe,
                text: q('Khí thải được lọc sạch, làm nguội rồi thổi qua ống trắng đục lỗ đặt dưới tán lá cà chua.', 'Exhaust gas is cleaned, cooled, and blown through perforated white pipes under tomato leaves.') },
              { svg: figTank, alt: altTank,
                text: q('Nhiệt dư từ lò đốt ban ngày được trữ trong bồn nước lớn để sưởi ấm nhà kính ban đêm.', 'Extra furnace heat during the day is stored in big water tanks to warm the house at night.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đốt khí mùa hè để sưởi cây? Không. Lúc đó họ cần carbon dioxide cho lá, còn nhiệt dư trữ trong bồn nước để dùng đêm lạnh.', 'Burn gas in summer to heat plants? No. Growers need carbon dioxide for leaves, and store extra heat in water tanks for night.') },
          {
            type: 'check',
            question: mc('c8tp-c1', 'explain',
              q('Giả sử mùa lạnh, Nhà A, B đóng kín, cùng 22 °C, nắng, nước. Nhà A dùng lò khí lọc, Nhà B dùng lò điện. Sau một tháng, sao cây Nhà A nặng hơn?',
                'Suppose closed Houses A and B stay 22 °C with equal sun and water. House A pipes cleaned gas exhaust in; House B uses electric heat. Why is House A heavier?'),
              [
                [q('Lò khí làm đất ẩm ướt hơn nên rễ cà chua hút nhiều muối khoáng hơn hẳn', 'The gas furnace makes soil wetter so tomato roots absorb far more minerals'),
                  q('Đề nói nước tưới hai nhà ra sao? Vậy đất có khác nhau không?', 'What does the question say about watering? So would the soil differ?')],
                [q('Lò điện chỉ cấp nhiệt; đốt khí còn thêm carbon dioxide cho lá tạo đường', 'Electric heat gives warmth only; gas burning adds carbon dioxide for sugar'),
                  q('Cả hai nhà cùng 22 °C, nắng và nước; Nhà A lớn nặng hơn nhờ có thêm carbon dioxide sạch cho quang hợp.', 'Both share 22 °C, sun and water; House A grows heavier from the extra clean carbon dioxide.'), true],
                [q('Ánh lửa từ lò ngoài trời chiếu xuyên tường giúp lá cà chua quang hợp lâu hơn', 'Flame light from the outside furnace shines through walls for longer growth'),
                  q('Lửa trong lò so với nắng trưa thì bên nào sáng hơn nhiều?', 'Which is far brighter, the furnace flame or the noon sun?')],
                [q('Lò điện hút hết oxygen quanh lá nên cây ở Nhà B không thể hô hấp bình thường', 'Electric heaters pull all oxygen off leaves so House B plants cannot breathe'),
                  q('Dây điện nóng lên có phải là đang cháy, cần oxygen không?', 'Is a hot electric wire burning and using up oxygen?')]
              ],
              q('Hai nhà giống nhau về nhiệt độ 22 °C, nắng và nước. Lò điện chỉ cấp nhiệt, còn lò khí sạch của Nhà A cấp thêm carbon dioxide để lá quang hợp tạo đường và tăng khối lượng cây.',
                'Both houses share 22 °C, sun and water. An electric heater gives heat alone, while House A’s clean gas furnace adds carbon dioxide so leaves make more sugar and biomass.'),
              { svg: figC1, alt: q('Hai khung Nhà A và Nhà B đều 22 °C, Nhà A nặng hơn, Nhà B nhẹ hơn; bên phải là ô dấu hỏi.', 'Houses A and B both at 22 °C, House A heavier and House B lighter; right side has a question mark.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật, thất thoát qua cửa mái và an toàn', 'Field numbers, roof-vent loss, and safety'),
            items: [
              { svg: figRealNum, alt: q('Số đo ngoài đời: không khí ngoài trời có khoảng 4 phân tử CO₂ trên 10 000, nhà kính kín trưa nắng tụt còn khoảng 2; đốt 1 m³ khí tạo khoảng 1,8 kg CO₂, giúp tăng năng suất 20 đến 30%.', 'Field data: outside air has about 4 CO₂ per 10,000 molecules, closed sunny glasshouse drops near 2; burning 1 m³ gas yields about 1.8 kg CO₂, lifting yield 20 to 30%.'),
                text: q('Ngoài trời chỉ khoảng 4 CO₂ trên 10 000 phân tử khí; đốt 1 m³ khí tạo khoảng 1,8 kg CO₂.', 'Outside air has only about 4 CO₂ per 10,000 air molecules; burning 1 m³ of gas yields about 1.8 kg CO₂.') },
              { svg: figCarbonMass, alt: q('Nắng vàng, giọt nước xanh và phân tử CO₂ hướng mũi tên tới cây cà chua xanh có trái đỏ.', 'Yellow sun, blue water drop and CO₂ molecule pointing toward a green tomato plant with red fruit.'),
                text: q('Thổi đủ CO₂ quanh năm tăng năng suất khoảng 20–30%, vì phần lớn chất khô chứa carbon từ CO₂.', 'Adding clean CO₂ year-round can raise yield about 20–30%, since most dry plant mass holds carbon from CO₂.') },
              { svg: figRoofLoss, alt: altRoofLoss,
                text: q('Mở cửa mái giải nhiệt làm phần lớn CO₂ bay ra trời, nên người trồng tìm thêm nguồn CO₂ sạch khác.', 'Opening roof vents for cooling lets much CO₂ escape to the sky, so growers seek other clean CO₂ sources.') },
              { svg: figSafe, alt: q('Khung đỏ cảnh báo dấu gạch chéo lớn lên phòng đóng kín không được đốt than hay đốt khí.', 'Red warning frame with a large cross over a closed room showing never to burn charcoal or gas indoors.'),
                text: q('Khí thải nhà kính phải qua lọc ngoài trời; đừng bao giờ tự đốt khí hay than trong phòng kín.', 'Glasshouse exhaust is cleaned outside; never burn gas or charcoal inside a closed room.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cây chỉ cần nắng và nước là đủ lớn? Không. Phần lớn chất khô của cây chứa nguyên tử carbon lấy từ carbon dioxide trong không khí.', 'Do plants need only sun and water to grow? No. Most dry mass in a plant holds carbon taken from carbon dioxide in the air.') },
          {
            type: 'check',
            question: mc('c8tp-c2', 'real-world',
              q('Giả sử một viện nghiên cứu muốn thử riêng ảnh hưởng của lượng carbon dioxide lên cây cà chua. Cách thiết kế nào công bằng nhất?',
                'Suppose a research institute wants to test only how carbon dioxide amount affects tomato plants. Which design is fairest?'),
              [
                [q('Đặt bốn nhà kính ở bốn vùng khí hậu khác nhau rồi so tổng số trái thu hoạch', 'Put four glasshouses in four climates and compare total fruit harvested'),
                  q('Bốn vùng khác nắng và nhiệt độ thì sao biết chênh lệch là do lượng carbon dioxide?', 'Four climates differ in light and heat, mixing other factors with carbon dioxide.')],
                [q('Bốn mức CO₂, nhưng mỗi mức trồng một giống cà chua và dùng một loại đèn khác', 'Four CO₂ levels, yet each level uses its own tomato variety and its own kind of lamp, then weigh them all'),
                  q('Nếu cây nặng hơn thì do khí, do giống hay do đèn?', 'If plants weigh more, is it the gas, the variety or the lamps?')],
                [q('Bốn mức CO₂, mỗi mức 3 buồng giống nhau, cùng giống, đèn, nước, cân sau 30 ngày', 'Four CO₂ levels, 3 identical chambers each, same variety, lamps, water, weigh at 30 days'),
                  q('Chỉ đổi đúng mức carbon dioxide, giữ nguyên giống, đèn, nước và lặp 3 buồng mỗi mức là chuẩn công bằng.', 'Changing only CO₂ level while keeping variety, lamps, water and 3 replicates equal isolates the cause.'), true],
                [q('Trồng hai giống cà chua khác nhau trong cùng một buồng rồi đo chiều cao sau 1 tuần', 'Grow two different tomato varieties in one chamber and measure height after 1 week'),
                  q('Cách này có thay đổi lượng carbon dioxide chỗ nào không?', 'Does this plan change the amount of carbon dioxide anywhere?')]
              ],
              q('Thí nghiệm công bằng chỉ đổi một yếu tố là mức carbon dioxide (4 mức, mỗi mức lặp 3 buồng giống nhau), giữ y hệt giống cà chua, đèn chiếu sáng, nước tưới và cân khối lượng cây sau 30 ngày.',
                'A fair test changes only carbon dioxide level (4 levels, 3 identical chambers each) while keeping variety, lamps and water identical and weighing plants after 30 days.'),
              { svg: figC2, alt: q('Bốn buồng thí nghiệm giống nhau chứa phân tử CO₂ đặt cạnh khung dấu hỏi.', 'Four identical test chambers with CO₂ symbols beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đừng đốt than, đốt khí trong phòng kín: có khí độc. Ai nhức đầu, lơ mơ: ra ngoài ngay, kêu người lớn, gọi 115 hoặc 113.', 'Never burn charcoal or gas in a closed room: toxic gas builds up. If dizzy or headachy: go outside right away, tell an adult, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt hai khung: lò đốt cung cấp CO₂ sạch cho nhà kính cà chua và bồn nước trữ nhiệt dư, kèm bốn ý chính.', 'Two summary panels: furnace giving clean CO₂ to the tomato glasshouse and water tank storing extra heat, with four key ideas.') },
        keyPoints: [
          { svg: figEq, alt: altEq, text: q('Đốt methane tạo CO₂ và H₂O; nguyên tử C được bảo toàn.', 'Burning methane gives CO₂ and H₂O; carbon atoms are conserved.') },
          { svg: figCleanPipe, alt: altCleanPipe, text: q('Khí thải phải lọc, làm nguội rồi thổi qua ống dưới lá.', 'Exhaust is cleaned, cooled, and piped under tomato leaves.') },
          { svg: figTank, alt: altTank, text: q('Nhiệt dư trữ trong bồn nước; mở cửa mái làm thất thoát CO₂.', 'Extra heat goes to water tanks; open vents lose CO₂.') },
          { svg: figSafe, alt: q('Khung đỏ cảnh báo không đốt than hay khí trong phòng kín.', 'Red warning frame showing never to burn charcoal or gas indoors.'), text: q('Không đốt than, khí trong phòng kín; gặp nguy gọi 115, 113.', 'Never burn charcoal or gas indoors; in danger call 115 or 113.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: CH₄ và O₂ là chất tham gia, CO₂ và H₂O là sản phẩm mới, nguyên tử không mất đi.', 'Links to Chemical reactions: CH₄ and O₂ react into new products CO₂ and H₂O while atoms are conserved.') },
          { lesson: 'c8-stoichiometry', note: q('Nối với bài Tính theo phương trình hoá học: dùng khối lượng mol và tỉ lệ phương trình để tính khối lượng CO₂ sinh ra.', 'Links to Stoichiometry: use molar mass and equation ratios to compute how much CO₂ forms.') }
        ]
      },
      practice: {
        questions: [
          mc('c8tp-p1', 'connect',
            q('Trong phòng thí nghiệm, chất nào khi cháy hoàn toàn trong oxygen cũng tạo ra carbon dioxide và nước giống khí thiên nhiên?',
              'In the school lab, which substance also burns completely in oxygen to give carbon dioxide and water like natural gas?'),
            [
              [q('Cồn lỏng cháy trong đèn cồn phòng thí nghiệm', 'Liquid alcohol burning inside a lab spirit lamp'),
                q('Cồn chứa nguyên tố carbon và hydrogen, nên khi cháy hoàn toàn với oxygen cũng tạo ra CO₂ và H₂O.', 'Alcohol contains carbon and hydrogen, so complete burning with oxygen also yields CO₂ and H₂O.'), true],
              [q('Dải kim loại magnesium cháy sáng trong bình khí', 'A magnesium metal ribbon burning in an oxygen jar'),
                q('Dải magnesium có chứa carbon để tạo ra CO₂ không?', 'Does a magnesium ribbon contain any carbon to make CO₂?')],
              [q('Bột sắt rắc đều trên ngọn lửa đang cháy mạnh', 'Fine iron powder sprinkled into a bright hot flame'),
                q('Bột sắt cháy xong để lại thứ gì: khí hay hạt rắn?', 'What does burning iron powder leave behind: a gas or solid grains?')],
              [q('Bột lưu huỳnh vàng cháy tạo khí có mùi hắc', 'Yellow sulfur powder burning into pungent gas'),
                q('Khí có mùi hắc đó có phải carbon dioxide không?', 'Is that sharp-smelling gas carbon dioxide?')]
            ],
            q('Để cháy hoàn toàn tạo CO₂ và H₂O, chất cháy cần có cả carbon và hydrogen. Cồn trong đèn cồn thoả mãn điều đó, còn magnesium, sắt và lưu huỳnh thì không.',
              'Complete burning into CO₂ and H₂O requires both carbon and hydrogen. Spirit-lamp alcohol has both, whereas magnesium, iron and sulfur do not.'),
            { svg: figP1, alt: q('Lò đốt lửa xanh có mũi tên chỉ sang phân tử CO₂ và giọt nước xanh, bên phải là khung dấu hỏi.', 'Blue-flame furnace with an arrow to a CO₂ molecule and blue water drops, beside a question mark box.') }),
          mc('c8tp-p2', 'find-error',
            q('Bạn Bảo nói: “Đốt xong thì khí đốt biến mất, chỉ còn lại hơi nóng.” Nhận xét nào chỉ đúng chỗ sai của Bảo?',
              'Bao says: “After burning, the fuel gas vanishes and only heat is left.” Which reply fixes Bao’s mistake?'),
            [
              [q('Sai: methane vẫn còn nguyên, chỉ nóng lên rồi lẫn vô không khí', 'Wrong: the methane is still whole; it just warmed up and mixed into the air'),
                q('Nếu methane còn nguyên thì ngọn lửa xanh trong lò là gì?', 'If the methane is still whole, what is the blue flame in the furnace?')],
              [q('Sai: khí đốt đổi hết thành oxygen để lá cây lấy lại', 'Wrong: all of the gas changes into oxygen for leaves to take back'),
                q('Oxygen có sẵn lúc bắt đầu cháy, hay cháy xong mới có?', 'Was the oxygen there at the start, or only after burning?')],
              [q('Bảo nói đúng: mọi nguyên tử trong khí đốt đã biến thành hơi nóng hết', 'Bao is right: every atom in the gas has turned into heat and is gone'),
                q('Trong phản ứng hoá học, nguyên tử có mất đi được không?', 'Can atoms disappear in a chemical reaction?')],
              [q('Sai: methane và oxygen biến thành CO₂ và nước, nguyên tử C còn nguyên', 'Wrong: methane and oxygen become CO₂ and water, keeping C atoms intact'),
                q('Trong phản ứng hoá học, nguyên tử không mất đi; nguyên tử C trong methane chuyển vào phân tử CO₂ mới.', 'Atoms never vanish in chemical reactions; carbon atoms from methane move into new CO₂ molecules.'), true]
            ],
            q('Khí đốt không hề biến mất. Methane phản ứng với oxygen tạo thành carbon dioxide và hơi nước; số nguyên tử carbon, hydrogen và oxygen trước và sau phản ứng vẫn giữ nguyên.',
              'The fuel does not vanish. Methane reacts with oxygen to form carbon dioxide and water vapour; every carbon, hydrogen and oxygen atom is conserved.'),
            { svg: figP2, alt: q('Lò đốt lửa xanh có mũi tên tới dòng CH₄ → ?, bên phải là khung dấu hỏi.', 'Blue-flame furnace pointing to CH₄ → ?, beside a question mark box.') }),
          mc('c8tp-p3', 'what-if',
            q('Giả sử một lô khí bị pha nhiều khí nitrogen không cháy. Nếu lò đốt cùng số m³ khí đó với lửa xanh, lượng carbon dioxide tạo ra sẽ ra sao?',
              'Suppose a gas batch is mixed with much non-flammable nitrogen. If the furnace burns the same m³ with a blue flame, what happens to CO₂ output?'),
            [
              [q('Nhiều hơn, vì nitrogen cháy cùng oxygen tạo thêm nhiều carbon dioxide', 'More, because nitrogen burns with oxygen to make extra carbon dioxide'),
                q('Đề nói nitrogen có cháy không? Trong nó có carbon không?', 'Does the question say nitrogen burns? Does it hold any carbon?')],
              [q('Ít đi, vì mỗi m³ chứa ít methane hơn mà CO₂ lấy C từ methane', 'Less, because each m³ holds less methane, which supplies C for CO₂'),
                q('Pha thêm khí không cháy làm giảm lượng CH₄ trong mỗi m³, nên lượng CO₂ sinh ra giảm theo.', 'Diluting with non-flammable gas leaves less CH₄ per m³, so less CO₂ forms.'), true],
              [q('Không đổi, vì miễn ngọn lửa màu xanh thì mỗi m³ luôn tạo đúng một lượng', 'Unchanged, because any blue flame always gives one fixed mass per m³'),
                q('Trong 1 m³ khí đã pha, phần methane còn nhiều như cũ không?', 'Does 1 m³ of the mixed gas still hold as much methane?')],
              [q('Bằng không, vì có nitrogen pha chung thì methane không thể cháy được', 'Zero, because mixing nitrogen in stops methane from burning at all'),
                q('Đề tả ngọn lửa ra sao? Nếu không có gì cháy thì có lửa không?', 'How does the question describe the flame? Would there be one if nothing burned?')]
            ],
            q('Khí nitrogen không cháy và không mang nguyên tử carbon. Khi pha nhiều nitrogen, mỗi m³ khí chứa ít methane hơn, nên lượng carbon dioxide tạo ra ít đi.',
              'Nitrogen neither burns nor carries carbon atoms. Mixing in more nitrogen leaves less methane per cubic metre, so less carbon dioxide is produced.'),
            { svg: figP3, alt: q('Khối khí 1 m³ có mũi tên đi vào lò đốt lửa xanh, bên phải là khung dấu hỏi.', 'A 1 m³ gas block with an arrow into a blue-flame furnace, beside a question mark box.') }),
          {
            id: 'c8tp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lò đốt cháy hoàn toàn 48 kg methane. Biết cứ 16 kg methane tạo 44 kg CO₂, nhưng một nửa lượng đó thoát qua cửa mái. Còn lại bao nhiêu kg CO₂ trong nhà kính?',
              'Suppose a furnace burns 48 kg of methane completely. Every 16 kg of methane makes 44 kg of CO₂, but half escapes through roof vents. How many kg of CO₂ stay inside?'),
            figure: { svg: figP4, alt: q('Các ô số liệu giả sử: 48 kg methane, 16 tạo 44 kg, một nửa thoát qua cửa mái, và ô dấu hỏi còn lại bao nhiêu kg CO₂.', 'Supposed data tiles: 48 kg methane, 16 yields 44 kg, half escapes through roof vents, and a question mark asking how many kg CO₂ remain.') },
            answer: 66, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 132, feedback: q('Khí sinh ra có ở lại hết trong nhà kính không?', 'Does all the gas that forms stay inside the glasshouse?') },
              { value: 24, feedback: q('Con số này là của methane hay của carbon dioxide?', 'Is this number for methane or for carbon dioxide?') },
              { value: 22, feedback: q('Con đang tính cho bao nhiêu kg methane? Đề đốt bao nhiêu?', 'How much methane is this for? How much does the question burn?') }
            ],
            wrongFeedback: q('Con tìm lượng khí sinh ra trước đã. Rồi cửa mái làm lượng đó đổi ra sao?', 'First find how much gas forms. Then how do the roof vents change that amount?'),
            hint: q('Lượng methane này gấp mấy lần lượng ghi trong tỉ lệ? Khí có ở lại hết không?', 'How many times the amount in the ratio is this methane? Does all the gas stay?'),
            explain: q('48 ÷ 16 = 3 lần, nên tổng CO₂ tạo ra là 3 · 44 = 132 kg. Một nửa thoát qua cửa mái, còn lại 132 ÷ 2 = 66 kg CO₂.',
              '48 ÷ 16 = 3, so total CO₂ made is 3 · 44 = 132 kg. Half escapes through roof vents, leaving 132 ÷ 2 = 66 kg.')
          },
          {
            id: 'c8tp-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng thứ tự từ lúc khí thiên nhiên vào lò tới lúc lá cà chua tạo đường.',
              'Put these five steps in order from natural gas entering the furnace to tomato leaves making sugar.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Khí thiên nhiên gặp oxygen trong lò và cháy', 'Natural gas meets oxygen in the furnace and burns') },
              { text: q('Phản ứng sinh ra carbon dioxide và hơi nước', 'The reaction forms carbon dioxide and water vapour') },
              { text: q('Khí thải được lọc sạch và làm nguội', 'Exhaust gas is cleaned and cooled down') },
              { text: q('Quạt thổi khí qua ống đục lỗ dưới tán lá', 'Fans blow the gas through perforated pipes under leaves') },
              { text: q('Lá hút carbon dioxide, làm ra đường nuôi trái', 'Leaves absorb carbon dioxide and make sugar for fruit') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Khí thải phải qua khâu nào rồi mới được thổi tới gần lá?', 'What must be done to the exhaust before it is blown near the leaves?'),
            explain: q('Khí thiên nhiên cháy với oxygen trong lò sinh CO₂ và hơi nước; khí thải được lọc sạch, làm nguội, quạt thổi qua ống đục lỗ dưới tán lá để lá hút tạo đường nuôi trái.',
              'Natural gas burns with oxygen to make CO₂ and water; exhaust is cleaned and cooled, blown through perforated pipes under leaves, and absorbed to make sugar.')
          },
          mc('c8tp-p6', 'real-world',
            q('Bảng ghi bốn nguồn CO₂ giả sử A–D theo khí bẩn (phần triệu) và giá (nghìn đồng). Nhà kính cần khí bẩn tối đa 15 và giá tối đa 8. Nguồn nào hợp cả hai mức?',
              'The table shows four supposed CO₂ sources A–D by impurities (parts per million) and cost (thousand VND). Need impurities at most 15 and cost at most 8. Which fits both?'),
            [
              [q('Nguồn A, vì mức khí bẩn chỉ 3 phần triệu, sạch nhất trong bảng', 'Source A, because impurities are only 3, the cleanest in the table'),
                q('Nguồn A sạch nhất bảng, còn cột giá thì sao?', 'Source A is the cleanest, but what does the cost column say?')],
              [q('Nguồn B, vì giá chỉ 4 nghìn đồng, rẻ nhất trong cả bốn nguồn', 'Source B, because cost is only 4 thousand, the cheapest of all'),
                q('Nguồn B rẻ nhất bảng, còn cột khí bẩn thì sao?', 'Source B is the cheapest, but what does the impurity column say?')],
              [q('Nguồn C, vì khí bẩn 9 (không quá 15) và giá 6 (không quá 8)', 'Source C, with impurities 9 (at most 15) and cost 6 (at most 8)'),
                q('Khí bẩn 9 là dưới mức 15; giá 6 là dưới mức 8.', 'Impurities of 9 are below the 15 limit, and a cost of 6 is below 8.'), true],
              [q('Nguồn D, vì cả khí bẩn 61 lẫn giá 14 đều nằm ở mức giữa bảng', 'Source D, because 61 impurities and cost 14 both sit in the middle'),
                q('Con đặt từng số của nguồn D cạnh mức cần, số nào đạt?', 'Put each number for Source D beside what is needed. Which one passes?')]
            ],
            q('Nguồn A giá 19, quá mức 8. Nguồn B có khí bẩn 95, quá mức 15; nguồn D vượt cả hai mức. Chỉ nguồn C hợp cả hai.', 'Source A costs 19, over the 8 limit. Source B has 95 impurities, over 15; Source D is over both. Only Source C fits both.'),
            { svg: figP6, alt: q('Bảng bốn nguồn CO₂ giả sử: A 3 và 19; B 95 và 4; C 9 và 6; D 61 và 14.', 'Table of four supposed CO₂ sources: A 3 and 19; B 95 and 4; C 9 and 6; D 61 and 14.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về sự cố hoa rụng, thử nghiệm giờ thổi khí và giữ an toàn sưởi ấm tại nhà.',
          'Three supposed situations on flower drop, testing gas blow timing, and staying safe with heating at home.'),
        questions: [
          mc('c8tp-a1', 'real-world',
            q('Giả sử ba ngày liền hoa cà chua rụng; nắng, nước, phân, nhiệt độ không đổi, chỉ thấy lửa lò chuyển vàng, kính lò bám muội đen. Nên nghi gì và xử lí ra sao?',
              'Suppose tomato flowers drop for three days; sun, water, fertilizer and heat stayed unchanged, yet the furnace flame turned yellow with black soot. What to suspect and do?'),
            [
              [q('Nghi thiếu khí cháy dở lọt khí bẩn: tắt lò, mở cửa mái, không người vô, thợ đo khí chỉnh lò và đếm hoa rụng', 'Suspect dirty incomplete burn: turn furnace off, open vents, clear people out, tech tests and tunes it, count flower drop'),
                q('Lửa vàng và muội đen báo cháy thiếu oxygen sinh khí bẩn; tắt lò, mở thoáng, giữ không người vào và gọi thợ đo chỉnh là an toàn nhất.', 'Yellow flame and soot warn of incomplete burning; shutting off, venting, clearing people and calling a tech is safest.'), true],
              [q('Nghi cây thiếu phân: bón thêm cho 3 hàng, giữ 3 hàng như cũ, đếm hoa rụng mỗi ngày trong 1 tuần', 'Suspect low fertilizer: feed 3 rows extra, keep 3 rows as before and count dropped flowers each day for 1 week'),
                q('Đề nói phân bón có đổi không? Thứ gì mới khác đi mấy ngày nay?', 'Does the question say the fertilizer changed? What is new these past days?')],
              [q('Nghi không khí quá khô: treo máy đo độ ẩm ở 4 góc rồi ghi số mỗi sáng, mỗi chiều trong 3 ngày', 'Suspect dry air: hang humidity meters in all 4 corners and write down the readings every morning and every evening for 3 days'),
                q('Nếu không khí khô thì có giải thích được lớp muội đen không?', 'Would dry air explain the black soot?')],
              [q('Nghi sâu cắn cuống hoa: đếm sâu trên 20 cây mỗi sáng rồi so với số hoa rụng', 'Suspect pests on stems: count insects on 20 plants each morning and compare with dropped flowers'),
                q('Sâu có làm ngọn lửa đổi màu được không?', 'Could insects change the colour of a flame?')]
            ],
            q('Lửa vàng và muội đen là dấu hiệu cháy thiếu oxygen, tạo khí bẩn làm rụng hoa và có thể gây nguy hiểm cho người. Cần tắt lò ngay, mở hết cửa mái, không ai ở trong, gọi thợ đo khí chỉnh lò và đếm số hoa rụng mỗi ngày.',
              'Yellow flame and soot show incomplete burning that creates dirty gas harming flowers and threatening people. Shut the furnace off, open all roof vents, keep people out, have a technician measure and tune it, and count daily flower drop.'),
            { svg: figA1, alt: q('Lò đốt lửa vàng bám muội đen cạnh nhà kính có cánh hoa rụng, bên phải là khung dấu hỏi.', 'Yellow-flame furnace with soot beside a glasshouse with falling blossoms, next to a question mark box.') }),
          mc('c8tp-a2', 'real-world',
            q('Giả sử muốn kiểm xem thổi cùng một lượng CO₂ vào buổi sáng hay buổi trưa làm cây nặng hơn. Cách thử nào công bằng nhất?',
              'Suppose you want to test whether blowing the same CO₂ amount in the morning or at noon makes plants heavier. Which test is fairest?'),
            [
              [q('Thổi buổi sáng ở tuần nắng to rồi tuần sau trời âm u đổi sang thổi buổi trưa để so', 'Blow in the morning during a sunny week, then switch to noon on a cloudy week'),
                q('Đổi cả thời tiết nắng và âm u thì sao biết chênh lệch là do giờ thổi hay do ánh nắng?', 'Changing sunny vs cloudy weather mixes sunlight with blow time.')],
              [q('Dùng hai giống cà chua khác nhau, buồng sáng bón thêm phân còn buồng trưa mở cửa mái', 'Use two different varieties, fertilizing the morning chamber while venting the noon one'),
                q('Ngoài giờ thổi, hai buồng này còn khác nhau những gì?', 'Besides the time of blowing, what else differs between these chambers?')],
              [q('Chỉ chạy một buồng thổi buổi sáng rồi hỏi người trồng xem cây có vẻ nặng hơn năm ngoái', 'Run only one morning chamber and ask growers if plants look heavier than last year'),
                q('Có buồng thổi buổi trưa để so không? Nhìn bằng mắt có biết cây nặng bao nhiêu không?', 'Is there a noon chamber to compare with? Can you tell weight just by looking?')],
              [q('Dùng 6 buồng giống nhau: 3 buồng thổi 8h, 3 buồng 12h, cùng kg khí, cùng giống, cân sau 30 ngày', 'Use 6 identical chambers: 3 blown at 8h, 3 at 12h, same gas kg, same variety, weigh at 30 days'),
                q('Cùng lượng khí, cùng giống, lặp 3 buồng cho mỗi giờ (8h và 12h) và cân sau 30 ngày là công bằng nhất.', 'Equal gas mass, same variety, 3 replicates per time (8h vs 12h) and 30-day weighing is fairest.'), true]
            ],
            q('Thử nghiệm công bằng chỉ đổi giờ thổi (8h với 12h), giữ giống hệt số kg khí, giống cây trên 6 buồng giống nhau (3 buồng mỗi nhóm) và cân sau 30 ngày.',
              'A fair test changes only blow time (8h vs 12h) across 6 identical chambers (3 each) with the same gas mass and variety, weighing plants after 30 days.'),
            { svg: figA2, alt: q('Hai khung buồng ghi 8h và 12h ở bên trái, khung dấu hỏi ở bên phải.', 'Two chamber boxes labelled 8h and 12h on the left, beside a question mark box.') }),
          {
            id: 'c8tp-a3', type: 'open', kind: 'explain',
            prompt: q('Đêm lạnh, em nhỏ đòi bê bếp than vô phòng ngủ đóng kín cửa vì nghĩ “mấy chậu cây trong phòng sẽ hút hết khói”. Con khuyên em và xử lí ra sao?',
              'On a cold night, a younger sibling wants to bring a charcoal stove into a closed bedroom thinking “the potted plants will absorb all the smoke.” What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung xám trung tính vẽ phòng đóng kín cửa có cửa sổ và vật đặt bên trong, bên phải là khung dấu hỏi.', 'Neutral grey frame showing a closed room with a window and object inside, beside a question mark box.') },
            points: [
              q('Đốt than phòng kín sinh khí độc không mùi, chậu cây không hút được.', 'Burning charcoal indoors makes odourless toxic gas plants cannot remove.'),
              q('Giữ bếp than ở ngoài, mở cửa cho thoáng, lấy thêm mền cho em.', 'Keep the stove outside, open the door for fresh air and fetch another blanket.'),
              q('Kêu người lớn; ai nhức đầu, lơ mơ thì ra ngoài ngay, gọi 115 hoặc 113.', 'Tell an adult; if anyone feels dizzy or drowsy, go outside at once and call 115 or 113.')
            ],
            model: q('Mình kêu em để bếp than ở ngoài. Mình nói: than cháy trong phòng kín sinh khí độc, không có mùi nên mình không hay; mấy chậu cây không hút hết được đâu. Mình lấy thêm mền cho em rồi kêu người lớn tới.', 'I tell my sibling to leave the stove outside. Charcoal burning in a closed room makes a toxic gas with no smell, and a few potted plants cannot remove it. I bring another blanket and call an adult.'),
            explain: q('Câu trả lời tốt gồm ngăn bê bếp vào phòng, nêu đúng lí do (đốt than phòng kín sinh khí độc không mùi, cây không hút được), chọn cách an toàn (để bếp ngoài, mở thoáng, đắp thêm chăn) và gọi người lớn.',
              'A strong answer keeps the stove outside, explains the risk (odourless toxic gas indoors that plants cannot absorb), chooses safe warmth (open air, extra blankets), and tells an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (chỉ vẽ, không đốt gì): trên giấy ô li, đóng 3 khung 50 × 50 ô (2 500 ô không khí). Tô đỏ số ô carbon dioxide: ngoài trời 1 ô; nhà kính đóng kín trưa nắng nửa ô; nhà kính thổi thêm khí 2 ô rưỡi. Viết 2 câu: carbon dioxide trong không khí nhiều hay ít, và vì sao lá cà chua cần thổi thêm.',
          'At-home task (drawing only, burn nothing): on grid paper, draw 3 frames of 50 × 50 squares (2,500 air squares). Colour carbon dioxide red: outside 1 square; closed sunny glasshouse half a square; boosted glasshouse 2.5 squares. Write 2 sentences on how small CO₂’s share is and why tomato leaves need extra gas.')
      },
      review: {
        cards: [
          { id: 'c8tp-r1', front: q('Vì sao nhà kính trồng cà chua lại đốt khí thiên nhiên vào trưa hè nóng?', 'Why do tomato glasshouses burn natural gas on a hot summer noon?'),
            back: q('Vì nắng gắt làm lá quang hợp mạnh, hút cạn lượng carbon dioxide vốn rất ít trong nhà kín (tụt từ chừng 4 xuống chừng 2 trên 10 000). Lò đốt sinh CO₂ sạch cho lá tạo đường, còn nhiệt dư trữ trong bồn nước.', 'Bright noon sun drives fast photosynthesis, draining scarce CO₂ in a closed house (from about 4 down near about 2 per 10,000). The furnace supplies clean CO₂ for leaves while extra heat is stored in water tanks.') },
          { id: 'c8tp-r2', front: q('Phương trình hoá học khi đốt hoàn toàn khí thiên nhiên (methane) là gì và cho biết điều gì?', 'What is the chemical equation for burning natural gas (methane), and what does it show?'),
            back: q('CH₄ + 2O₂ → CO₂ + 2H₂O. Methane và oxygen là chất tham gia; carbon dioxide và nước là sản phẩm; nguyên tử C trong methane không mất đi mà chuyển sang CO₂ (chừng 1,8 kg CO₂ trên mỗi 1 m³ khí).', 'CH₄ + 2O₂ → CO₂ + 2H₂O. Methane and oxygen are reactants; carbon dioxide and water are products; carbon atoms are conserved into CO₂ (about 1.8 kg CO₂ per 1 m³ gas).') },
          { id: 'c8tp-r3', front: q('Khí thải từ lò đốt được xử lí thế nào trước khi đưa tới cây cà chua?', 'How is furnace exhaust handled before reaching tomato plants?'),
            back: q('Khí thải được lọc sạch tạp chất và làm nguội trước khi quạt thổi qua các ống trắng đục lỗ đặt dưới tán lá; nhiệt dư được chuyển vào bồn nước lớn để sưởi ấm vào ban đêm.', 'Exhaust is cleaned of impurities and cooled before fans blow it through perforated white pipes under the leaves; excess heat is stored in large water tanks for night heating.') },
          { id: 'c8tp-r4', front: q('Mở cửa mái giải nhiệt ảnh hưởng ra sao tới lượng carbon dioxide trong nhà kính?', 'How does opening roof vents for cooling affect carbon dioxide in the glasshouse?'),
            back: q('Khi mở cửa mái cho mát, phần lớn carbon dioxide mới thổi vào sẽ thoát ra trời, nên nhiều nhà kính lớn đang tìm các nguồn carbon dioxide sạch khác thay vì đốt khí mãi.', 'Opening roof vents lets much of the added carbon dioxide escape to the sky, pushing large glasshouses to seek other clean carbon dioxide sources.') },
          { id: 'c8tp-r5', front: q('Cần nhớ quy tắc an toàn bắt buộc nào với than và khí đốt trong phòng kín?', 'What mandatory safety rule applies to charcoal and gas indoors?'),
            back: q('Đừng đốt than, đốt khí trong phòng kín: có khí độc. Ai nhức đầu, lơ mơ: ra ngoài ngay, kêu người lớn, gọi 115 hoặc 113.', 'Never burn charcoal or gas in a closed room: toxic gas builds up. If dizzy or headachy: go outside right away, tell an adult, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

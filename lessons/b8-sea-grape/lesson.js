/* Lesson: b8-sea-grape — Rong nho sống nhờ nắng, sao người nuôi lại căng lưới che nắng? /
 * Sea grapes live on sunlight, so why do growers shade them?:
 * rong nho là tảo biển màu lục (không phải cây nho, không có rễ, thân, lá thật), có sợi bò trên
 * đáy cát bùn, rễ giả bám đáy và nhánh đứng mang chùm hạt tròn xanh giòn (không phải quả, không có
 * hột bên trong); cả tản rong dài là một tế bào khổng lồ nhiều nhân; rong lấy nước và muối khoáng
 * qua khắp bề mặt, tự tạo thức ăn nhờ quang hợp; ba khoảng sống chính: độ mặn tốt nhất 33–34‰
 * (dưới 25‰ ngừng lớn, dưới 20‰ chết; ‰ đọc là phần nghìn: 33‰ là 33 gam muối trong 1 000 gam nước
 * biển), nhiệt độ hợp 28–30 °C (xuống gần 20 °C gần như ngừng lớn), ánh sáng 10 000–20 000 lux
 * (trưa nắng gắt ngoài trời khoảng 100 000 lux, sáng quá làm quang hợp giảm và rong nhạt màu, tối
 * quá thì thiếu thức ăn); người nuôi ở Khánh Hoà căng lưới đen che khoảng 65% nắng, mở cống thay
 * nước theo thuỷ triều chừng hai ngày một lần, đo độ mặn mỗi ngày, trồng ở vịnh Vân Phong khoảng
 * tháng 3 tới tháng 10 và nghỉ mùa mưa; điều kiện hợp rong tăng khoảng 2,5–3% khối lượng mỗi ngày
 * (tính dồn 60 ngày: 1,025^60 ≈ 4,4; 1,03^60 ≈ 5,9 lần); là sinh vật sản xuất, hút bớt muối khoáng dư ở ao tôm nhưng
 * không thay việc xử lí nước thải và nước quá bẩn thì rong ăn sống không an toàn; an toàn: không tự
 * xuống ao hay ra biển, không hái rong lạ ngoài bãi để ăn, rong ăn sống mua nơi rõ nguồn và rửa
 * nước sạch ngay trước khi ăn (bài mở rộng phần Nhân tố sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-rn-why: b8rn-c1 b8rn-p1 b8rn-p2 b8rn-p3 b8rn-a1
 * - b8-rn-act: b8rn-c2 b8rn-p4 b8rn-p5 b8rn-p6 b8rn-a2 b8rn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Trung tâm Khuyến nông Quốc gia 10/1/2014,
 *   https://khuyennongvn.gov.vn/hoat-dong-khuyen-nong/chuyen-giao-tbkt/tiem-nang-trong-rong-nho-bien-sea-grapes-o-viet-nam-9180.html
 *   [trích]: dưới 25‰ ngừng phát triển, dưới 20‰ chết, tốt nhất 33–34‰; hợp 28–30 °C, 20 °C gần
 *   như ngừng; ánh sáng 10 000–20 000 lux; 2,5–3,19% mỗi ngày; 60 ngày gấp 10–15 lần; hút muối
 *   khoáng nhanh.
 * - Viện Hải dương học 2006, http://tvhdh.vnio.org.vn:8080/dspace/handle/123456789/18906 [trích]:
 *   tốt nhất ở 33‰, đáy bùn pha cát; ánh sáng quá mạnh thì năng suất thấp; tới 34 °C quang hợp giảm.
 * - Journal of Applied Phycology 2023, https://doi.org/10.1007/s10811-023-03030-y [trích]: nuôi ở
 *   vịnh Vân Phong tháng 3–10, lưới đen che, thay nước khoảng hai ngày một lần, hái mỗi khoảng 15
 *   ngày, nhánh 7–10 cm; rong là một tế bào.
 * - Journal of Applied Phycology 2020, https://doi.org/10.1007/s10811-020-02322-x [trích]: nắng
 *   mạnh làm quang hợp giảm; cất trong tối 12 ngày thì hỏng không hồi lại, có ánh sáng nhẹ vẫn tốt.
 * - CESTI 12/4/2017,
 *   https://cesti.gov.vn/bai-viet/CGCN/rong-nho-huong-di-moi-cho-nganh-nuoi-trong-thuy-san-01005669-0000-0000-0000-000000000000
 *   [trích]: ao phải cách xa nguồn nước ngọt; 25–35‰; có cống thay nước.
 * - Truyền hình Đồng Tháp, https://www.youtube.com/watch?v=gJXWyDYa9tI [xem]: độ mặn tối thiểu 25‰,
 *   che lưới khoảng 65%, hái mỗi 10–15 ngày, dưỡng 2–3 ngày trong bể.
 * - Kiến thức chung: nắng trưa ngoài trời khoảng 100 000 lux.
 *
 * Quy ước số liệu: hai khay rong ở b8rn-c1, ao 30‰ trước đêm mưa ở b8rn-c2, khay rong trong nhà kho
 * tối ở b8rn-p3, bài toán ao 90 m³ độ mặn 32‰ thêm 30 m³ mưa ở b8rn-p4, bảng bốn ao A–D ở b8rn-p6
 * (18‰, 33‰, 34‰, 22‰; 15 000, 60 000, 16 000, 70 000 lux; ngưỡng 31–35‰), nhà vùng rẫy ở b8rn-a1,
 * lưới 50% và 80% ở b8rn-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-sea-grape/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    seaGrape = D.seaGrape, seaPond = D.seaPond, sunIcon = D.sunIcon,
    checkMark = D.checkMark, crossMark = D.crossMark;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SAND = '#d6b38c', MUD = '#92400e', NET = '#1e293b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|lux|m³|kg|gam|g|cm|m|ngày|tuần|tháng|câu|ao|khay|chậu|lớp|nhánh|hạt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|lux|m³|kg|grams?|g|cm|m|days?|weeks?|months?|cases?|ponds?|trays?|pots?|layers?|stems?|beads?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: coastal seawater pond under black shade net + ? ---------- */
  var figHook = card(
    seaPond(16, 20, 168, 148, { stems: 4 }) +
    sunIcon(156, 38, 10) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'lưới đen', 'shade net', BLUE) +
    lab(300, 202, 'sao che nắng?', 'why shade it?', RED),
    238
  );

  /* ---------- learning part 1: anatomy, light range, salinity & warmth, tide gate ---------- */
  var figParts = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    rect(18, 132, 364, 36, SAND, null, 0, 6) +
    seaGrape(58, 131, 284, { stems: 5, tall: true, bubbles: true }) +
    lab(200, 212, 'sợi bò, rễ giả, nhánh hạt', 'runner, rhizoids, beads', GREEN),
    252
  );

  var figLight = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    sunIcon(100, 56, 16) +
    lab(100, 126, '100 000 lux', '100,000 lux', RED) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(230, 44, 140, 10, NET, INK, 1.2, 2) +
    seaGrape(244, 144, 112, { stems: 3 }) +
    lab(300, 88, '10–20k', '10–20k lux', GREEN) +
    lab(100, 212, 'trưa quá gắt', 'too harsh', RED) +
    lab(300, 212, 'dưới lưới êm', 'filtered sun', GREEN),
    252
  );

  var figRanges = card(
    rect(16, 20, 368, 150, '#ffffff', LINE, 2, 10) +
    /* Salinity bar: <20 red, 20-25 amber, 33-34 green */
    rect(42, 36, 90, 44, '#fecaca', RED, 1.8, 4) +
    rect(132, 36, 76, 44, '#fde68a', AMBER, 1.8, 4) +
    rect(208, 36, 146, 44, '#bbf7d0', GREEN, 1.8, 4) +
    same(87, 66, '<20‰', RED) +
    same(170, 66, '<25‰', AMBER) +
    same(281, 66, '33–34‰', GREEN) +
    /* Temperature bar */
    rect(42, 102, 120, 44, '#bae6fd', BLUE, 1.8, 4) +
    rect(162, 102, 192, 44, '#bbf7d0', GREEN, 1.8, 4) +
    same(102, 132, '20 °C', BLUE) +
    same(258, 132, '28–30 °C', GREEN) +
    lab(200, 212, 'độ mặn và nhiệt độ hợp', 'salinity and warmth ranges', BLUE),
    252
  );

  var figGate = card(
    seaPond(16, 22, 368, 148, { gateOpen: true, stems: 6 }) +
    lab(200, 212, 'che 65% nắng, thay triều', '65% shade, tidal swap', BLUE),
    252
  );

  /* ---------- learning part 2: growth rate, producer & shrimp pond, season ---------- */
  var figGrowth = card(
    rect(16, 22, 168, 148, WATER, LINE, 2, 10) +
    rect(18, 132, 164, 36, SAND, null, 0, 6) +
    seaGrape(66, 131, 68, { stems: 2 }) +
    go(190, 94, 214, 94, GREEN, 4.5) +
    rect(216, 22, 168, 148, WATER, LINE, 2, 10) +
    rect(218, 132, 164, 36, SAND, null, 0, 6) +
    seaGrape(232, 131, 136, { stems: 5, tall: true }) +
    lab(100, 212, 'ngày đầu', 'day one', SLATE) +
    lab(300, 212, 'sau 60 ngày', 'after 60 days', GREEN),
    252
  );

  var figRole = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    rect(18, 132, 364, 36, SAND, null, 0, 6) +
    seaGrape(42, 131, 142, { stems: 4, bubbles: true }) +
    /* Dissolved mineral dots moving toward sea grapes */
    dot(232, 74, 4, AMBER) + dot(252, 92, 4, AMBER) + dot(244, 110, 4, AMBER) +
    go(222, 92, 192, 92, GREEN, 4) +
    /* Simple shrimp outline */
    oval(318, 92, 22, 10, '#fb923c', MUD) +
    lab(200, 212, 'hút muối khoáng dư ao tôm', 'absorbs extra pond minerals', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    seaPond(16, 18, 168, 108, { stems: 3 }) +
    rect(216, 18, 168, 108, WATER, LINE, 2, 10) +
    rect(218, 98, 164, 26, SAND, null, 0, 4) +
    seaGrape(234, 97, 132, { stems: 4, bubbles: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'tảo biển lục', 'green algae', GREEN) +
    lab(300, 168, 'che nắng gắt', 'shade sun', AMBER) +
    lab(100, 228, 'mặn 33–34‰', '33–34‰ salt', BLUE) +
    lab(300, 228, 'thay nước đều', 'tidal water', RED),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    seaPond(16, 46, 214, 120, { stems: 4 }) +
    oval(80, 28, 26, 11, '#94a3b8') + oval(102, 24, 20, 13, '#94a3b8') +
    oval(156, 28, 26, 11, '#94a3b8') + oval(178, 24, 20, 13, '#94a3b8') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'trời âm u: lưới tính sao?', 'gloomy sky: what about the net?', BLUE),
    248
  );

  var figC2 = card(
    same(122, 28, '30‰', BLUE) +
    seaPond(16, 38, 214, 128, { stems: 4 }) +
    path('M52,48 L46,64 M96,48 L90,64 M142,48 L136,64 M186,48 L180,64', BLUE, 2.4) +
    rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 108, '?', RED, 38) +
    lab(200, 208, 'sắp mưa to: làm gì trước?', 'heavy rain coming: act first?', BLUE),
    248
  );

  /* figP1 (connect): neutral white panel showing salt, sun, small fish, wild algae + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    sunIcon(68, 56, 10) +
    same(168, 64, '33‰', BLUE) +
    oval(68, 126, 18, 9, SURF, BLUE) +
    seaGrape(138, 146, 68, { stems: 2, pale: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vô sinh và hữu sinh?', 'abiotic and biotic?', BLUE),
    248
  );

  var figP2 = card(
    seaPond(16, 38, 214, 128, { stems: 9 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'để dày mãi có gấp 25 lần?', '25 times if left to crowd?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#334155', INK, 2, 10) +
    rect(46, 86, 154, 62, WATER, LINE, 1.8, 6) +
    seaGrape(66, 142, 114, { stems: 3 }) +
    same(122, 62, '33‰ · 29 °C', '#fde68a') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, '2 tuần trong kho tối?', '2 weeks in dark room?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'ao: 90 m³', 'pond: 90 m³', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'mặn: 32‰', 'salt: 32‰', GREEN) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'mưa: 30 m³', 'rain: 30 m³', SLATE) +
    rect(206, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'mưa: 0‰', 'rain: 0‰', AMBER) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'độ mặn mới bao nhiêu ‰?', 'what is the new ‰?', RED),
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

  /* figP6 (table): 4 supposed ponds A-D, ALL rows neutral white, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '18‰', '15 000 lux', '15,000 lux'],
      ['B', '33‰', '60 000 lux', '60,000 lux'],
      ['C', '34‰', '16 000 lux', '16,000 lux'],
      ['D', '22‰', '70 000 lux', '70,000 lux']
    ];
    var s = lab(48, 28, 'Ao', 'Pond', INK) +
      lab(156, 28, 'Độ mặn', 'Salinity', BLUE) +
      lab(306, 28, 'Ánh sáng', 'Light', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 66 * i;
      s += rect(4, y0, 392, 62, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(48, y0 + 38, r[0], INK) +
        same(156, y0 + 38, r[1], INK) +
        lab(306, y0 + 26, r[2], r[3], INK);
    });
    return card(s + lab(200, 354, 'chọn ao nào thả rong?', 'which pond fits best?', BLUE), 394);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(40, 74, 166, 76, WATER, LINE, 1.8, 6) +
    rect(34, 42, 178, 8, NET, INK, 1.2, 2) +
    sunIcon(194, 34, 7) +
    lab(122, 104, 'nước giếng', 'well water', BLUE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'còn thiếu thứ gì nhất?', 'what is still missing?', BLUE),
    244
  );

  var figA2 = card(
    same(69, 28, '50%', INK) +
    same(177, 28, '80%', INK) +
    seaPond(16, 38, 106, 128, { stems: 3 }) +
    seaPond(124, 38, 106, 128, { darkNet: true, stems: 3 }) +
    rect(246, 38, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 108, '?', RED, 38) +
    lab(200, 204, 'bày thử hai lưới sao?', 'how to compare nets?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — basket of fresh sea grapes under sun with tap water + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    sunIcon(184, 52, 10) +
    rect(56, 94, 132, 46, '#fde68a', MUD, 1.8, 10) +
    seaGrape(74, 128, 96, { stems: 3 }) +
    dot(96, 70, 4, SURF) + dot(122, 76, 4, SURF) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'để nắng, rưới nước máy?', 'sun and tap water?', BLUE),
    234
  );

  var altParts = q('Rong nho bám đáy cát bùn bằng rễ giả, có sợi bò ngang và nhánh đứng mang chùm hạt xanh lục.', 'Sea grapes anchored in sand-mud by rhizoids, with a green runner and upright beaded stems.');
  var altLight = q('Bên trái là nắng trưa gắt tới 100 000 lux; bên phải là ánh sáng dịu 10 000–20 000 lux dưới lưới đen.', 'Left: harsh noon sun at 100,000 lux; right: gentle 10,000–20,000 lux under black shade net.');
  var altRanges = q('Hai thanh khoảng sống của rong nho: độ mặn tốt nhất 33–34‰ và nhiệt độ hợp 28–30 °C.', 'Two tolerance bars for sea grapes: best salinity 33–34‰ and suitable temperature 28–30 °C.');
  var altGate = q('Ao rong nho ven biển căng lưới đen che nắng và có cống mở thay nước theo thuỷ triều.', 'A coastal sea-grape pond under black shade net with an open tidal exchange gate.');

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
    id: 'b8-sea-grape',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Nhân tố sinh thái. Rong nho tự tạo thức ăn nhờ nắng, nhưng ao nuôi ở Khánh Hoà lại căng kín lưới đen. Vì sao phải che bớt nắng?',
      'An extension on Ecological factors. Sea grapes live on sunlight, yet coastal ponds in Khanh Hoa stretch black shade nets overhead. Why shade them?'),
    terms: [
      q('rong nho', 'sea grapes'),
      q('môi trường', 'habitat'),
      q('nhân tố sinh thái vô sinh', 'abiotic factor'),
      q('nhân tố sinh thái hữu sinh', 'biotic factor'),
      q('khoảng thuận lợi', 'optimal range'),
      q('giới hạn sinh thái', 'tolerance range'),
      q('quang hợp', 'photosynthesis'),
      q('sinh vật sản xuất', 'producer')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-31', title: q('Rong nho, đặc sản Khánh Hoà', 'Sea grapes of Khanh Hoa (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=gJXWyDYa9tI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video nuôi rong nho (tiếng Anh)', 'Search: how sea grapes (Caulerpa lentillifera) are farmed'), url: 'https://www.youtube.com/results?search_query=Caulerpa+lentillifera+sea+grapes+farming' }
    ],
    steps: {
      hook: {
        scenario: q('Ven biển Khánh Hoà có những ao nước biển căng kín lưới đen. Dưới lưới là **rong nho**, từng chùm hạt xanh giòn như trứng cá. Rong sống nhờ ánh sáng mặt trời, vậy mà người nuôi lại che bớt nắng.',
          'Along the Khanh Hoa coast sit seawater ponds stretched tight with black shade nets. Beneath them grow **sea grapes**, crisp green beaded clusters. They live on sunlight, yet growers shade them.'),
        prompt: q('Theo con, vì sao người nuôi lại căng lưới đen che bớt nắng cho một loài sống nhờ ánh sáng?',
          'Why do you think growers stretch black shade nets over an organism that lives on sunlight?'),
        figure: { svg: figHook, alt: q('Ao nước biển nông có rong nho bám đáy cát bùn dưới lớp lưới đen che nắng mặt trời, mũi tên chỉ sang khung dấu hỏi.', 'A shallow seawater pond with sea grapes anchored on sand-mud under a black shade net below the sun, pointing to a question mark box.') },
        options: [
          { text: q('Rong nho chỉ mọc được trong bóng tối hoàn toàn như nấm trong hang', 'Sea grapes only grow in total darkness like cave mushrooms') },
          { text: q('Ánh nắng trưa quá gắt vượt mức rong cần, lưới giữ độ sáng vừa đủ', 'Noon sun is far too harsh, so nets keep light gentle') },
          { text: q('Lưới đen giúp hút nước mưa từ trên trời xuống cho ao nước biển đỡ mặn hơn', 'Black nets pull rainwater into the seawater pond to make it less salty') }
        ],
        answer: 1,
        reveal: q('Rong nho vẫn cần ánh sáng để quang hợp, và nước mưa lại làm loãng nước biển khiến rong dễ hỏng. Nắng trưa ngoài trời gắt gấp nhiều lần mức rong ưa, nên lưới đen chỉ che bớt để giữ ánh sáng nằm trong khoảng thuận lợi. Rong nho còn cần những điều kiện nào nữa?',
          'Sea grapes still need light to photosynthesise, and rainwater dilutes seawater too much. Direct noon sun is far brighter than they prefer, so shade nets keep light inside their optimal range. What other conditions do they need?')
      },
      explore: {
        intro: q('Ao mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample pond and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-sea-grape/lab',
        tasks: [
          { id: 'b8rn-t1', auto: true, text: q('Mở Rong lớn nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower growth? Get 4 cases right on the first guess.') },
          { id: 'b8rn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8rn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào giúp rong lớn nhanh hơn, chậm hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes speed growth, slow it, or keep it about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Rong nho là gì và cần ba điều kiện nào?', 'What are sea grapes and what three conditions do they need?'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('**Rong nho** là tảo biển lục có sợi bò, rễ giả bám đáy, nhánh mang hạt tròn không hột.', '**Sea grapes** are green seaweeds with runners, anchoring rhizoids and seedless beaded stems.') },
              { svg: figLight, alt: altLight,
                text: q('Rong cần 10 000–20 000 lux; nắng trưa tới 100 000 lux quá gắt, tối quá lại thiếu thức ăn.', 'They need 10,000–20,000 lux; 100,000 lux noon sun is too harsh, yet dark starves them.') },
              { svg: figRanges, alt: altRanges,
                text: q('Độ mặn hợp nhất 33–34‰ (dưới 25‰ ngừng lớn, dưới 20‰ chết); nhiệt độ hợp 28–30 °C.', 'Best salinity is 33–34‰ (stops below 25‰, dies below 20‰); warmth suits 28–30 °C.') },
              { svg: figGate, alt: altGate,
                text: q('Người nuôi che khoảng 65% nắng, thay nước triều hai ngày một lần và đo độ mặn hằng ngày.', 'Growers shade about 65% of sun, swap tidal water every two days and check salinity daily.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Cả tản rong nho dài là một tế bào khổng lồ nhiều nhân. ‰ là phần nghìn: 33‰ là 33 gam muối trong 1 000 gam nước biển.', 'A whole sea-grape frond is one giant cell with many nuclei. ‰ means parts per thousand: 33‰ is 33 g salt per 1,000 g seawater.') },
          { type: 'callout', kind: 'myth', text: q('Rong nho là quả nho biển và hút nước bằng rễ? Không. Đây là tảo biển không rễ thật; rong hút nước và muối khoáng qua khắp bề mặt.', 'Are sea grapes ocean fruit drinking through roots? No. They are seaweeds without true roots, absorbing water and minerals across their whole surface.') },
          {
            type: 'check',
            question: mc('b8rn-c1', 'explain',
              q('Giả sử trời âm u suốt hai tuần, dưới lưới chỉ còn 3 000 lux. Nước ao vẫn đủ mặn và ấm. Người nuôi nên làm gì với tấm lưới?', 'Suppose skies stay gloomy for two weeks and only 3,000 lux gets under the net. The water is still salty and warm enough. What should the grower do with the net?'),
            [
              [q('Căng thêm một lớp lưới nữa vì rong nho luôn thích chỗ râm', 'Add a second net because sea grapes always prefer shade'),
                q('So 3 000 lux với mức rong cần: đang thừa hay đang thiếu sáng?', 'Compare 3,000 lux with what the seaweed needs: too much or too little?')],
              [q('Giữ nguyên lưới vì đã che đúng 65% thì trời nào cũng hợp', 'Leave the net alone because 65% shade suits any weather'),
                q('Lưới vẫn che 65%, nhưng nắng phía trên lưới có còn như ngày quang mây không?', 'The net still blocks 65%, but is the sun above it as strong as on a clear day?')],
              [q('Cuộn bớt lưới cho thêm ánh sáng xuống, nắng gắt lại thì căng ra', 'Roll back some net to let light in, then cover again in harsh sun'),
                q('Lưới chỉ là cách chỉnh ánh sáng. Trời tối thì mở bớt, trời gắt thì che lại.', 'The net is just a way to adjust light: open it in gloom, close it in harsh sun.'), true]
            ],
            q('Rong cần khoảng 10 000–20 000 lux, mà dưới lưới chỉ còn 3 000 lux nên đang thiếu sáng. Cuộn bớt lưới giúp rong quang hợp tốt hơn; khi nắng gắt trở lại thì phải che ngay.', 'Sea grapes need about 10,000–20,000 lux, but only 3,000 lux gets through, so they lack light. Rolling back the net helps photosynthesis; once harsh sun returns, cover them again.'),
            { svg: figC1, alt: q('Ao rong nho dưới lưới đen, phía trên có mây xám; bên phải là khung dấu hỏi.', 'A sea-grape pond under a black net with grey clouds above; right is a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Rong lớn nhanh cỡ nào và có vai trò gì?', 'How fast do sea grapes grow, and what is their role?'),
            items: [
              { svg: figGrowth, alt: q('Bên trái là nhánh rong ngày đầu; bên phải sau 60 ngày bụi rong lớn gấp khoảng 4 đến 6 lần.', 'Left: young frond on day one; right: after 60 days the cluster is about 4 to 6 times larger.'),
                text: q('Trong **khoảng thuận lợi**, rong tăng 2,5–3% khối lượng mỗi ngày; sau 60 ngày gấp khoảng 4–6 lần.', 'In their **optimal range**, sea grapes gain 2.5–3% mass daily, reaching about 4–6 times in 60 days.') },
              { svg: figRole, alt: q('Rong nho xanh hút muối khoáng dư trong ao nuôi tôm nhưng cần nước sạch để ăn sống an toàn.', 'Green sea grapes absorbing extra minerals in a shrimp pond, needing clean water to be safe raw.'),
                text: q('Là **sinh vật sản xuất**, rong hút bớt muối khoáng dư ao tôm nhưng không thay xử lí nước thải.', 'As **producers**, they absorb extra shrimp-pond minerals, yet cannot replace proper wastewater treatment.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở vịnh Vân Phong (Khánh Hoà), vụ nuôi kéo dài khoảng tháng 3 tới tháng 10; mùa mưa nước nhạt và lạnh nên người nuôi nghỉ.', 'In Van Phong Bay (Khanh Hoa), farming runs roughly March to October; growers pause during rainy months when water turns fresher and cooler.') },
          {
            type: 'check',
            question: mc('b8rn-c2', 'real-world',
              q('Giả sử đài báo đêm nay có mưa to, còn ao rong nho đang ở độ mặn 30‰. Người nuôi nên làm việc nào trước để giữ ao?',
                'Suppose the forecast warns of heavy rain tonight while a sea-grape pond stands at 30‰. What should the grower do first to protect the pond?'),
              [
                [q('Che bạt dẫn mưa ra ngoài, giữ nước biển cao và chờ lấy nước triều lên', 'Divert rain with tarps, hold seawater high and plan tidal intake'),
                  q('Chặn bớt nước mưa, giữ mực nước mặn cao và sẵn sàng lấy thêm nước biển giúp độ mặn không tụt sâu.', 'Keeping rainwater out, holding seawater high and taking in tidal seawater keeps salinity from dropping too low.'), true],
                [q('Căng thêm một lớp lưới đen thật dày chồng lên lưới cũ để ao mát hơn', 'Add an extra thick layer of black shade net over the pond for shade'),
                  q('Mưa to ban đêm gây rủi ro chính là nắng gắt hay là nước ngọt làm loãng độ mặn ao?', 'During heavy night rain, is the main risk harsh sun, or fresh water diluting pond salinity?')],
                [q('Rải thêm thật nhiều phân bón xuống ao cho rong khoẻ lên trước cơn mưa', 'Scatter heavy fertilizer into the pond to strengthen sea grapes before rain'),
                  q('Rải nhiều phân bón có giữ được độ mặn của nước biển khi mưa ngọt đổ xuống không?', 'Does adding fertilizer stop heavy freshwater rain from lowering seawater salinity?')],
                [q('Tháo cạn bớt nước biển trong ao từ chiều để đón nước mưa mới vào', 'Drain seawater out in the afternoon so fresh rainwater can fill the pond'),
                  q('Nếu tháo bớt nước biển để đón nước mưa ngọt thì độ mặn trong ao sẽ tăng hay tụt mạnh?', 'If you drain seawater to collect fresh rain, will pond salinity rise or plunge?')]
              ],
              q('Mưa to đổ nước ngọt xuống sẽ làm loãng độ mặn ao vốn đang ở 30‰. Dẫn nước mưa ra ngoài, giữ mực nước biển cao và chuẩn bị lấy thêm nước biển theo triều lên giúp tránh tụt dưới 25‰.',
                'Heavy rain adds fresh water that dilutes a 30‰ pond. Diverting rain, keeping seawater depth high and preparing to bring in high-tide seawater prevents salinity from dropping below 25‰.'),
              { svg: figC2, alt: q('Ao rong nho ghi 30‰ dưới mây mưa bên trái và khung dấu hỏi bên phải.', 'A 30‰ sea-grape pond under rain on the left, beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'myth', text: q('Sống nhờ ánh sáng thì càng nắng càng tốt, hay nước càng mặn càng tốt? Không. Mỗi nhân tố đều có khoảng thuận lợi và giới hạn riêng.', 'Does living on light mean brighter is always better, or saltier is always better? No. Each factor has its own optimal and tolerance range.') },
          { type: 'callout', kind: 'warning', text: q('Không tự xuống ao hay ra biển; không hái rong lạ ngoài bãi ăn. Rong ăn sống cần mua nơi rõ nguồn và rửa nước sạch ngay trước khi ăn.', 'Never enter ponds or the sea alone or eat wild beach seaweed. Buy raw sea grapes from trusted sources and rinse in clean water right before eating.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung hình tóm tắt: ao rong nho dưới lưới đen và nhánh rong quang hợp, kèm bốn ý chính.', 'Two summary scenes: a shaded sea-grape pond and photosynthesising fronds, with four key ideas.') },
        keyPoints: [
          { svg: figParts, alt: altParts, text: q('Rong nho là tảo biển lục, hút nước và muối khoáng qua bề mặt.', 'Sea grapes are green seaweeds absorbing water and minerals across their surface.') },
          { svg: figLight, alt: altLight, text: q('Rong cần 10 000–20 000 lux nên phải căng lưới che nắng trưa gắt.', 'They need 10,000–20,000 lux, so nets block harsh noon sun.') },
          { svg: figRanges, alt: altRanges, text: q('Độ mặn hợp 33–34‰, ấm 28–30 °C; lệch một yếu tố là ao hỏng.', 'Salinity 33–34‰ and 28–30 °C matter; one bad factor ruins the pond.') },
          { svg: figGate, alt: altGate, text: q('Thay nước theo triều, nghỉ mùa mưa và rửa sạch ngay trước khi ăn.', 'Swap tidal water, pause in rainy months and rinse right before eating.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng bài Môi trường và các nhân tố sinh thái: ánh sáng, độ mặn và nhiệt độ đều có khoảng thuận lợi và giới hạn sinh thái riêng.', 'Extends Habitats and ecological factors: light, salinity and warmth each have optimal and tolerance ranges.') },
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: rong nho là sinh vật sản xuất tự tạo thức ăn nhờ quang hợp và hút bớt muối khoáng dư trong ao.', 'Links to Ecosystem: sea grapes act as producers photosynthesising food and absorbing extra pond minerals.') }
        ]
      },
      practice: {
        questions: [
          mc('b8rn-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái. Quanh ao rong nho có bốn thứ: độ mặn, ánh sáng, cá con rỉa rong và rong tạp mọc chen. Cách xếp nhóm nào đúng?',
              'Link to Ecological factors. Around a sea-grape pond are four things: salinity, light, small fish nibbling fronds and wild algae crowding in. Which grouping is right?'),
            [
              [q('Vô sinh: cá con, rong tạp; hữu sinh: độ mặn, ánh sáng', 'Abiotic: small fish, wild algae; biotic: salinity, light'),
                q('Cá con và rong tạp có phải sinh vật sống không? Độ mặn và ánh sáng có sống không?', 'Are small fish and wild algae living organisms? Are salinity and light alive?')],
              [q('Vô sinh: độ mặn, ánh sáng; hữu sinh: cá con, rong tạp', 'Abiotic: salinity, light; biotic: small fish, wild algae'),
                q('Độ mặn và ánh sáng là điều kiện không sống; cá con và rong tạp là các sinh vật sống.', 'Salinity and light are non-living conditions; small fish and wild algae are living organisms.'), true],
              [q('Vô sinh: độ mặn, rong tạp; hữu sinh: ánh sáng, cá con', 'Abiotic: salinity, wild algae; biotic: light, small fish'),
                q('Kiểm lại từng nhóm: rong tạp là sinh vật sống hay không sống, còn ánh sáng thuộc nhóm nào?', 'Check each pair: is wild algae alive or non-living, and which group holds sunlight?')],
              [q('Cả độ mặn, ánh sáng, cá con và rong tạp đều là nhân tố hữu sinh', 'Salinity, light, small fish and wild algae are all biotic factors'),
                q('Nhóm hữu sinh chỉ gồm sinh vật sống. Độ mặn của nước và ánh sáng có phải sinh vật không?', 'Biotic factors are living things only. Are water salinity and light living organisms?')]
            ],
            q('Nhân tố vô sinh là các yếu tố không sống như độ mặn và ánh sáng. Nhân tố hữu sinh là các sinh vật sống tác động tới rong như cá con rỉa rong và rong tạp mọc chen.',
              'Abiotic factors are non-living conditions like salinity and light. Biotic factors are living organisms such as nibbling fish and competing wild algae.'),
            { svg: figP1, alt: q('Khung trắng vẽ mặt trời, độ mặn 33‰, cá con và rong tạp bên trái, khung dấu hỏi bên phải.', 'A white frame showing sun, 33‰ salinity, a small fish and wild algae on the left, beside a question mark box.') }),
          mc('b8rn-p2', 'find-error',
              q('Bạn Phúc nói: “Rong 60 ngày gấp 5 lần. Vậy cứ để yên trong ao, không tỉa hái, 120 ngày sẽ gấp 25 lần.” Bạn Phúc nhầm ở đâu?', 'Phuc says: “Seaweed grew 5 times in 60 days. So if I leave it untrimmed in the pond, it will be 25 times in 120 days.” Where is Phuc wrong?'),
            [
              [q('Bạn tính sai, vì 5 nhân 5 không phải là 25', 'The sum is wrong, because 5 times 5 is not 25'),
                q('Phép nhân của bạn Phúc đúng. Vậy ngoài ao thật có gì thay đổi khi rong dày lên?', 'Phuc’s multiplication is right. So what changes in a real pond as the seaweed thickens?')],
              [q('Rong nho không lớn thêm chút nào sau ngày thứ 60', 'Sea grapes never grow at all after day 60'),
                q('Con số 60 ngày là mốc để đo, hay là ngày rong bắt buộc phải ngừng lớn?', 'Is day 60 a time for measuring, or a day when growth must stop?')],
              [q('Rong càng dày thì mỗi nhánh càng được nhiều nắng hơn', 'Thicker seaweed gives every stem even more sunlight'),
                q('Khi nhánh trên phủ kín, các nhánh nằm dưới nhận thêm hay mất bớt ánh sáng?', 'When top stems cover everything, do lower stems gain or lose light?')],
              [q('Rong chen dày thì che nắng nhau và tranh muối khoáng, nên lớn chậm lại', 'Crowded stems shade each other and compete for minerals, so growth slows'),
                q('Tốc độ cũ chỉ giữ được khi mỗi nhánh vẫn còn đủ sáng và muối khoáng.', 'The old rate holds only while every stem still gets enough light and minerals.'), true]
            ],
            q('Phép tính chỉ đúng nếu điều kiện không đổi. Rong dày lên thì các nhánh cạnh tranh ánh sáng và muối khoáng nên lớn chậm lại. Vì vậy người nuôi tỉa hái đều.', 'The sum works only if conditions stay the same. As the seaweed thickens, stems compete for light and minerals, so growth slows. That is why growers trim regularly.'),
            { svg: figP2, alt: q('Khay rong mọc chen dày đặc dưới nước ở bên trái, khung dấu hỏi ở bên phải.', 'A tray packed with crowded seaweed under water on the left, a question mark box on the right.') }),
          mc('b8rn-p3', 'what-if',
            q('Giả sử nhà nuôi đem một khay rong nho vào nhà kho kín, vẫn ngâm nước biển 33‰, 29 °C nhưng không bật đèn suốt 2 tuần. Rong sẽ thế nào?',
              'Suppose a grower puts a sea-grape tray in a dark storeroom, still in 33‰ seawater at 29 °C, with no lights for 2 weeks. What happens?'),
            [
              [q('Rong không quang hợp được, yếu dần rồi hỏng không hồi lại', 'It cannot photosynthesise, weakens and spoils beyond recovery'),
                q('Nghiên cứu cho thấy để trong tối suốt 12 ngày là rong nho đã hỏng không hồi lại được.', 'Research shows keeping sea grapes in total darkness for 12 days spoils them beyond recovery.'), true],
              [q('Rong lớn nhanh hơn vì không bị nắng trưa gắt chiếu xuống khay', 'It grows faster because harsh noon sun never hits the tray'),
                q('Tránh nắng gắt nghĩa là giữ ánh sáng dịu hay là tắt sạch ánh sáng suốt 2 tuần?', 'Avoiding harsh sun means gentle filtered light, or zero light for 2 whole weeks?')],
              [q('Rong giữ nguyên tươi xanh mãi vì nước biển đã đủ mặn và ấm', 'It stays fresh and green forever since the seawater is salty and warm'),
                q('Nước mặn và hơi ấm có thay được ánh sáng để rong tự tạo thức ăn không?', 'Can salty warm water replace sunlight so sea grapes can make food?')],
              [q('Rong đổi sang tự hút đường trong không khí để sống tiếp', 'It switches to absorbing sugar from the storeroom air to survive'),
                q('Trong không khí có đường sẵn cho rong hút không, hay rong tự tạo thức ăn nhờ ánh sáng?', 'Is there sugar floating in the air, or do sea grapes make food using light?')]
            ],
            q('Rong nho cần ánh sáng nhẹ để quang hợp. Thử nghiệm thực tế cho thấy để rong trong bóng tối hoàn toàn 12 ngày là rong đã hỏng không hồi lại dù nước vẫn đủ mặn và ấm.',
              'Sea grapes need gentle light to photosynthesise. Experiments show 12 days in total darkness spoils them beyond recovery even in ideal salinity and warmth.'),
            { svg: figP3, alt: q('Khay rong ngâm nước 33‰, 29 °C trong phòng tối kín bên trái, khung dấu hỏi bên phải.', 'A tray of sea grapes in 33‰, 29 °C water inside a dark room on the left, beside a question mark box on the right.') }),
          {
            id: 'b8rn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ao có 90 m³ nước biển độ mặn 32‰ (coi mỗi m³ nặng 1 000 kg, mưa không mang muối). Mưa thêm 30 m³ nước, trộn đều thì độ mặn còn bao nhiêu ‰?',
              'Suppose a pond holds 90 m³ of 32‰ seawater (each m³ weighs 1,000 kg; rain carries no salt). After 30 m³ of rain mixes in evenly, what is the new salinity in ‰?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: ao 90 m³, mặn 32‰, mưa 30 m³, mưa 0‰ và ô dấu hỏi độ mặn mới bao nhiêu ‰.', 'Four supposed data tiles: pond 90 m³, salt 32‰, rain 30 m³, rain 0‰, plus a question mark asking the new salinity.') },
            answer: 24, tolerance: 0, unit: q('‰', '‰'),
            commonErrors: [
              { value: 32, feedback: q('32‰ là độ mặn lúc chưa mưa. Thêm 30 m³ nước ngọt thì tổng lượng nước tăng lên nên nước loãng đi.', '32‰ was the salinity before rain. Adding 30 m³ of fresh water raises total volume and dilutes the salt.') },
              { value: 96, feedback: q('Con đang chia khối lượng muối cho riêng lượng nước mưa. Tổng thể tích nước sau mưa là bao nhiêu m³?', 'You divided salt mass by rainwater alone. What is the total water volume in m³ after the rain?') },
              { value: 2880, feedback: q('2 880 kg là tổng khối lượng muối trong ao. Con cần chia cho tổng số m³ nước sau mưa để ra ‰.', '2,880 kg is the total salt mass in the pond. Divide by total m³ of water after rain to get ‰.') }
            ],
            wrongFeedback: q('Lượng muối trong ao có đổi khi mưa rơi xuống không, và tổng số m³ nước sau mưa là bao nhiêu?', 'Does the total salt mass change when rain falls, and what is the total m³ of water afterward?'),
            hint: q('Tính tổng số kg muối trước mưa, rồi chia cho tổng số m³ nước sau khi mưa trộn đều.', 'Find total kg of salt before rain, then divide by total m³ of water once mixed.'),
            explain: q('Lượng muối là 90 · 32 = 2 880 kg. Sau mưa ao có 90 + 30 = 120 m³ nước nên độ mặn là 2 880 : 120 = 24‰, đã dưới mức 25‰ rong ngừng lớn.',
              'Total salt is 90 · 32 = 2,880 kg. Rain brings total volume to 90 + 30 = 120 m³, giving 2,880 / 120 = 24‰—already below the 25‰ growth limit.')
          },
          {
            id: 'b8rn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc sau theo đúng thứ tự của một đợt trồng và thu hái rong nho trong ao.',
              'Put these five steps in the right order for one cycle of planting and harvesting sea grapes in a pond.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Rải lớp cát bùn mỏng dưới đáy khay trồng', 'Spread a thin sand-mud layer on the tray bottom') },
              { text: q('Gắn các đoạn rong nho giống lên mặt khay', 'Attach seed sea-grape stems onto the tray') },
              { text: q('Hạ khay rong xuống ao nước biển đã căng lưới che', 'Lower the tray into the shaded seawater pond') },
              { text: q('Tỉa hái những nhánh rong đứng đã mọc đủ dài', 'Trim and harvest upright stems once long enough') },
              { text: q('Thả nhánh vừa hái vào bể nước biển sạch để dưỡng', 'Place freshly picked stems into a clean seawater tank') }
            ],
            wrongFeedback: q('Với mỗi việc, con tự hỏi phải làm xong việc gì ngay trước đó thì người nuôi mới làm bước này được?', 'For each step, ask which task must finish right before the grower can do this one.'),
            hint: q('Lần theo hành trình của rong từ lúc chuẩn bị khay trồng tới lúc thu hái xong.', 'Follow the sea grapes from preparing the planting tray through finishing harvest.'),
            explain: q('Người nuôi rải cát bùn lên khay trước, gắn rong giống rồi mới hạ khay xuống ao có lưới che. Khi nhánh đứng mọc đủ dài thì tỉa hái và thả vào bể nước biển sạch.',
              'Growers spread sand-mud first, pin seed stems, then lower trays into the shaded pond. Once upright stems grow long enough, they trim and hold them in clean seawater.')
          },
          mc('b8rn-p6', 'real-world',
            q('Bảng ghi bốn ao giả sử: độ mặn và ánh sáng dưới lưới lúc trưa. Cần độ mặn từ 31 tới 35‰ và ánh sáng từ 10 000 tới 20 000 lux. Nên chọn ao nào?',
              'The table lists four supposed ponds: salinity and noon light under nets. You need 31 to 35‰ salinity and 10,000 to 20,000 lux light. Which pond fits?'),
            [
              [q('Ao A, vì ánh sáng 15 000 lux nằm gọn trong mức rong nho ưa', 'Pond A, because 15,000 lux sits neatly inside the preferred light range'),
                q('Ao A có ánh sáng đạt, nhưng nhìn cột độ mặn 18‰ xem rong có sống nổi không?', 'Pond A has suitable light, yet check its 18‰ salinity—can sea grapes survive below 20‰?')],
              [q('Ao B, vì độ mặn 33‰ rơi đúng khoảng thuận lợi của rong nho', 'Pond B, because 33‰ salinity sits right in the optimal range'),
                q('Ao B có độ mặn đẹp, nhưng ánh sáng 60 000 lux so với mức 10 000–20 000 lux thì sao?', 'Pond B has ideal salinity, yet how does 60,000 lux compare with 10,000–20,000 lux?')],
              [q('Ao C, vì độ mặn 34‰ và ánh sáng 16 000 lux đều đạt yêu cầu', 'Pond C, because both 34‰ salinity and 16,000 lux meet the targets'),
                q('Ao C thỏa cả hai điều kiện: 34‰ nằm trong 31–35‰ và 16 000 lux nằm trong 10 000–20 000 lux.', 'Pond C meets both rules: 34‰ lies in 31–35‰ and 16,000 lux lies in 10,000–20,000 lux.'), true],
              [q('Ao D, vì độ mặn 22‰ đã vượt trên ngưỡng 20‰ nên rong sống được', 'Pond D, because 22‰ salinity is above the 20‰ survival limit'),
                q('Ao D vừa dưới mức 31‰ (thậm chí dưới 25‰ ngừng lớn) vừa sáng gắt tới 70 000 lux.', 'Pond D fails both: 22‰ sits below 31‰ (even under 25‰) and 70,000 lux is far too bright.')]
            ],
            q('Cần đạt đồng thời cả hai khoảng: 31–35‰ và 10 000–20 000 lux. Ao A quá nhạt (18‰), ao B quá sáng (60 000 lux), ao D hỏng cả hai; chỉ ao C đạt đủ.',
              'Both ranges must hold together: 31–35‰ and 10,000–20,000 lux. Pond A is too fresh (18‰), Pond B too bright (60,000 lux), and Pond D fails both; only Pond C qualifies.'),
            { svg: figP6, alt: q('Bảng bốn ao giả sử: A 18‰ và 15 000 lux; B 33‰ và 60 000 lux; C 34‰ và 16 000 lux; D 22‰ và 70 000 lux.', 'Table of four supposed ponds: A 18‰, 15,000 lux; B 33‰, 60,000 lux; C 34‰, 16,000 lux; D 22‰, 70,000 lux.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về nuôi rong xa biển, so hai loại lưới che và cách bày bán rong nho tươi. Các tình huống đều là giả sử.',
          'Three situations about inland tanks, comparing two shade nets and displaying fresh sea grapes. All situations are made up.'),
        questions: [
          mc('b8rn-a1', 'real-world',
            q('Giả sử một nhà ở vùng rẫy xa biển muốn nuôi rong nho trong bể. Họ có nước giếng ngọt, có lưới che và trời ấm. Họ còn thiếu điều gì quan trọng nhất, và kiểm thế nào?',
              'Suppose a family far inland wants to grow sea grapes in a tank. They have fresh well water, shade nets and warm weather. What key thing is missing, and how do they check it?'),
            [
              [q('Thiếu đất thịt thật dày dưới đáy bể, chỉ cần sờ tay thấy đất dẻo là đủ', 'Thick clay soil at the tank bottom, checked by feeling if the mud is sticky'),
                q('Rong nho là tảo biển. Liệu có sống được trong nước giếng ngọt nếu chỉ thêm đất thịt không?', 'Sea grapes are marine algae. Can they survive in fresh well water if you only add clay?')],
              [q('Thiếu ánh nắng trưa chiếu thẳng nên chỉ cần tháo bỏ lưới che rồi nhìn màu nước', 'Direct noon sun, so just remove the shade net and look at water colour'),
                q('Nắng trưa trực tiếp mạnh hay dịu với rong nho? Còn nước giếng ngọt có đủ độ mặn không?', 'Is direct noon sun helpful or harsh, and does fresh well water have seawater salinity?')],
              [q('Thiếu cá thả chung cho vui bể, chỉ cần thấy cá bơi khoẻ là rong sẽ lớn', 'Fish swimming in the tank, checked by seeing whether the fish swim well'),
                q('Nước giếng ngọt cá nước ngọt bơi khoẻ, nhưng rong nho biển có sống được trong nước ngọt không?', 'Freshwater fish thrive in well water, yet can marine sea grapes live in fresh water?')],
              [q('Thiếu nước biển mặn khoảng 33–34‰ cùng muối khoáng, phải đo bằng máy đo độ mặn hằng ngày', 'Salty seawater near 33–34‰ with marine minerals, checked daily using a salinity meter'),
                q('Rong nho chết dưới 20‰ nên không thể sống trong nước giếng ngọt; cần nước biển đúng độ mặn và đo hằng ngày.', 'Sea grapes die below 20‰, so fresh well water will not work; they need seawater checked daily with a meter.'), true]
            ],
            q('Rong nho là tảo biển, chết khi độ mặn dưới 20‰ nên không thể nuôi bằng nước giếng ngọt. Nhà ấy thiếu nước biển (hoặc nước pha muối biển đủ khoáng) đạt khoảng 33–34‰ và cần đo độ mặn hằng ngày.',
              'Sea grapes are marine algae that die below 20‰, so fresh well water cannot grow them. They need seawater (or mineral-rich sea-salt water) around 33–34‰, checked daily with a salinity meter.'),
            { svg: figA1, alt: q('Bể nước giếng ngọt có lưới che dưới trời ấm ở bên trái, khung dấu hỏi ở bên phải.', 'A fresh well-water tank under a shade net in warm sun on the left, beside a question mark box on the right.') }),
          mc('b8rn-a2', 'real-world',
            q('Giả sử con muốn biết lưới che 50% hay lưới che 80% hợp với ao nhà hơn. Bày thử thế nào cho công bằng?',
              'Suppose you want to know whether a 50% or 80% shade net suits your pond better. How do you set up a fair test?'),
            [
              [q('Thử lưới 50% vào tháng nắng rồi thử lưới 80% vào tháng mưa để so sánh', 'Test the 50% net in a sunny month and the 80% net in a rainy month'),
                q('Đổi cả mùa nắng sang mùa mưa thì độ mặn và nhiệt độ cũng đổi theo, sao biết do lưới nào?', 'Changing from sunny to rainy months also changes salinity and warmth, so how could you credit the net?')],
              [q('Chia cùng ao, thả cùng lượng rong, chỉ đổi lưới 50% và 80% rồi cân lại', 'Split one pond with equal seed weight under 50% and 80% nets, then weigh'),
                q('Giữ nguyên ao, nước, lượng rong giống và thời gian, chỉ đổi mỗi loại lưới giúp so sánh công bằng.', 'Keeping pond, water, seed weight and days identical while changing only the net makes a fair test.'), true],
              [q('Đặt lưới 50% ở ao sâu nước mặn 33‰ và lưới 80% ở ao cạn gần cống nước ngọt', 'Put the 50% net on a deep 33‰ pond and the 80% net on a shallow fresh-water pond'),
                q('Hai ao khác nhau cả độ sâu lẫn độ mặn thì kết quả chênh lệch chưa chắc do lưới che.', 'When two ponds differ in depth and salinity, any difference may not come from the shade net.')],
              [q('Căng cả hai lớp lưới 50% và 80% chồng lên nhau rồi cân rong sau một tuần', 'Stack both 50% and 80% nets together over one pond and weigh after a week'),
                q('Chồng cả hai lưới lên một chỗ thì con đâu có hai kết quả riêng để so lưới 50% với lưới 80%.', 'Stacking both nets in one spot gives no separate results to compare 50% against 80%.')]
            ],
            q('Thí nghiệm công bằng chỉ đổi đúng một yếu tố là lưới che 50% và 80%; còn ao nước, lượng rong giống ban đầu và số ngày trồng phải giống nhau rồi cân so sánh.',
              'A fair test changes only one factor—50% versus 80% shade—while keeping the pond water, starting seed weight and growing days identical before weighing both.'),
            { svg: figA2, alt: q('Hai phần ao cạnh nhau ghi lưới 50% và lưới 80% ở bên trái, khung dấu hỏi ở bên phải.', 'Two pond sections labelled 50% and 80% shade on the left, beside a question mark box on the right.') }),
          {
            id: 'b8rn-a3', type: 'open', kind: 'explain',
            prompt: q('Cô bán hàng để rổ rong nho tươi ngoài nắng trưa gắt và thỉnh thoảng rưới nước máy cho “tươi lâu”. Con giải thích vì sao rong mau hỏng và chỉ cách để tốt hơn.',
              'A market seller leaves a basket of fresh sea grapes in harsh noon sun and sprinkles tap water to “keep them fresh.” Explain why they spoil fast and suggest a better way.'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ rổ rong nho tươi ngoài nắng có giọt nước rưới lên bên trái, khung dấu hỏi bên phải.', 'A neutral frame showing a basket of fresh sea grapes under sun with water drops on the left, beside a question mark box.') },
            points: [
              q('Nắng trưa quá gắt và nóng làm rong yếu, nhạt màu và mau mềm hỏng.', 'Harsh hot noon sun weakens sea grapes, paling and spoiling them fast.'),
              q('Nước máy là nước ngọt (0‰), rưới hay ngâm lâu làm rong teo hỏng.', 'Tap water is fresh (0‰); sprinkling or soaking long makes beads shrivel.'),
              q('Nên để chỗ mát, sáng nhẹ, không ngâm nước ngọt lâu, chỉ rửa ngay trước khi ăn.', 'Keep cool with gentle light; do not soak in fresh water, rinse right before eating.')
            ],
            model: q('Cô ơi, nắng trưa quá gắt và nóng làm rong nhanh nhạt, mềm hỏng, còn nước máy là nước ngọt nên rưới nhiều cũng làm rong mau hỏng. Cô đưa rổ vào chỗ mát có ánh sáng nhẹ, đừng ngâm nước ngọt lâu; người mua về chỉ cần rửa nước sạch ngay trước khi ăn thôi ạ.',
              'Harsh hot noon sun makes sea grapes pale and mushy fast, and fresh tap water also ruins them if left wet. Keep the basket in a cool spot with gentle light instead of soaking in fresh water; buyers only need to rinse them right before eating.'),
            explain: q('Câu trả lời tốt nêu được cả hai nguyên nhân (nắng trưa quá gắt và nước máy ngọt) cùng cách bảo quản đúng: để chỗ mát có ánh sáng nhẹ, không ngâm nước ngọt lâu, chỉ rửa nước sạch ngay trước khi ăn.',
              'A strong answer names both causes (harsh noon sun and fresh tap water) plus proper care: keep cool in gentle light, avoid soaking in fresh water, and rinse in clean water right before eating.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: chuẩn bị hai chậu rau mầm cùng loại, cùng đất và lượng nước. Đặt một chậu chỗ nắng nhẹ, một chậu trong góc tối. Mỗi ngày nhìn một lần trong 5 ngày, vẽ màu lá và chiều cao rồi viết 2 câu; nêu rõ rau mầm khác rong nho ở điểm nào.',
          'At-home task: prepare two pots of the same sprouts with equal soil and water. Put one in gentle sunlight and one in a dark corner. Check daily for 5 days, sketch leaf colour and height, write 2 sentences, and explain how sprouts differ from sea grapes.')
      },
      review: {
        cards: [
          { id: 'b8rn-r1', front: q('Rong nho là loài gì, có cấu tạo ra sao và lấy thức ăn bằng cách nào?', 'What are sea grapes, how are they structured, and how do they get food?'),
            back: q('Rong nho là tảo biển màu lục, không có rễ, thân, lá thật mà có sợi bò, rễ giả bám đáy cát bùn và nhánh đứng mang chùm hạt tròn không hột. Rong hút nước, muối khoáng qua khắp bề mặt và tự tạo thức ăn nhờ quang hợp.', 'Green marine algae without true roots, stems or leaves—instead having runners, anchoring rhizoids and upright stems of seedless beads. They absorb water and minerals across their surface and photosynthesise.') },
          { id: 'b8rn-r2', front: q('Vì sao rong nho sống nhờ ánh sáng nhưng người nuôi ở Khánh Hoà vẫn căng lưới đen che nắng?', 'Why do Khanh Hoa growers shade sea grapes with black nets even though they live on sunlight?'),
            back: q('Rong nho ưa ánh sáng khoảng 10 000–20 000 lux, trong khi nắng trưa ngoài trời tới khoảng 100 000 lux. Sáng quá gắt làm quang hợp giảm và rong nhạt màu, còn tối quá thì thiếu thức ăn, nên lưới đen che khoảng 65% nắng để giữ mức vừa đủ.', 'Sea grapes prefer 10,000–20,000 lux, whereas direct noon sun reaches about 100,000 lux. Too bright lowers photosynthesis and pales them, while too dark starves them, so nets block about 65% of sunlight.') },
          { id: 'b8rn-r3', front: q('Khoảng độ mặn và nhiệt độ sống của rong nho là bao nhiêu? Kí hiệu ‰ nghĩa là gì?', 'What salinity and temperature ranges suit sea grapes, and what does ‰ mean?'),
            back: q('Độ mặn tốt nhất 33–34‰, dưới 25‰ ngừng lớn, dưới 20‰ thì chết; 33‰ là 33 gam muối trong 1 000 gam nước biển. Nhiệt độ hợp 28–30 °C, xuống gần 20 °C thì gần như ngừng lớn.', 'Best salinity is 33–34‰; growth stops below 25‰ and they die below 20‰ (33‰ means 33 g salt per 1,000 g seawater). Ideal warmth is 28–30 °C, nearly stopping near 20 °C.') },
          { id: 'b8rn-r4', front: q('Người nuôi điều chỉnh ao rong nho thế nào, và vì sao vịnh Vân Phong nghỉ vụ mùa mưa?', 'How do growers manage sea-grape ponds, and why pause during the rainy season?'),
            back: q('Người nuôi căng lưới che nắng, mở cống thay nước theo thuỷ triều chừng hai ngày một lần và đo độ mặn mỗi ngày. Mùa mưa làm nước biển nhạt và lạnh hơn, vượt khỏi khoảng thuận lợi nên vụ nuôi thường từ tháng 3 tới tháng 10.', 'Growers use shade nets, exchange tidal water about every two days and test salinity daily. Rainy months make water too fresh and cool, so farming usually runs from March to October.') },
          { id: 'b8rn-r5', front: q('Rong nho có vai trò gì trong hệ sinh thái ao nuôi, và cần nhớ quy tắc an toàn nào?', 'What role do sea grapes play in ponds, and what safety rules apply?'),
            back: q('Rong là sinh vật sản xuất, hút bớt muối khoáng dư từ ao tôm nhưng không thay được việc xử lí nước thải. Không tự xuống ao, ra biển; không hái rong lạ ăn; rong ăn sống phải rõ nguồn và rửa nước sạch ngay trước khi ăn.', 'As producers they absorb extra shrimp-pond minerals, though they cannot replace wastewater treatment. Never enter ponds or the sea alone, do not eat wild seaweed, and rinse trusted sea grapes right before eating.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: p8-freezer-door — Cửa tủ đông vừa đóng xong: sao mở lại nặng vậy? /
 * Freezer door just closed: why is it so hard to reopen?:
 * Khi mở cửa tủ đông đứng, không khí lạnh trong tủ tràn ra và không khí ấm ngoài phòng tràn vô thế chỗ.
 * Đóng cửa lại, phần khí ấm bị nhốt trong tủ nguội đi rất nhanh. Các phân tử khí chuyển động chậm lại,
 * va vô thành tủ yếu hơn nên áp suất trong tủ giảm xuống thấp hơn áp suất khí quyển bên ngoài. Không khí
 * bên ngoài đẩy cửa mạnh hơn không khí bên trong, ép chặt cánh cửa vô tủ. Độ chênh áp suất tuy nhỏ
 * (một nhóm ở Brazil đo khoảng 150 Pa ngay sau khi đóng) nhưng cánh cửa rộng nên lực ép F = Δp × S rất lớn.
 * Sau chừng 50 giây (hoặc chừng một phút, tuỳ tủ), không khí bên ngoài rỉ vô từ từ qua khe nhỏ, áp suất
 * hai bên cân bằng lại và cửa mở nhẹ như cũ. An toàn: Không đu cửa tủ, không chui vô tủ. Có người kẹt
 * trong tủ: mở cửa ngay, la to gọi người lớn, gọi 115 hoặc 113. Bài mở rộng của phần Áp suất, KHTN 8.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * bỏ tiền tố giao thức với liên kết ngoài YouTube theo quy định công cụ):
 * - Nhóm Đại học Ponta Grossa (Brazil), 2021, dialnet.unirioja.es/descarga/articulo/8358265.pdf [trích]:
 *   vừa đóng cửa tủ lạnh thì áp suất giảm chừng 150 Pa; chừng 50 giây sau trở lại như cũ; cửa 0,96 m² chịu lực ~144 N.
 * - Behind The Things, behindthethings.com/episodes/refrigerator [trích]:
 *   khí ấm lọt vô nguội đi làm giảm áp suất; thời gian chờ tuỳ tủ 10 tới 60 giây; kéo tay nắm nhẹ hơn lực trên cả cánh cửa.
 * - Trung tâm DESY (Đức), desy.de/school/school_lab/zeuthen_site/vacuum_lab/vacuum_information/applications/the_freezer/index_eng.html [trích]:
 *   khí ấm vô tủ rồi nguội đi nên áp suất trong tủ thấp hơn bên ngoài, cần chờ cân bằng lại.
 * - CPSC (Uỷ ban an toàn hàng tiêu dùng Mỹ), cpsc.gov/Recalls/2000/cpsc-appliance-manufacturers-announce-voluntary-recall-initiative-for-old-chest [trích]:
 *   trẻ em chui vô tủ đông cũ có thể bị kẹt và ngạt; QĐ 1166/QĐ-TTg: gọi 115 hoặc 113.
 * - Video YouTube (xác minh 2027-01-01): Quen Mà Lạ (https://www.youtube.com/watch?v=de-Tzz8yB14) và
 *   Everyday Uncovered (https://www.youtube.com/watch?v=UB8FfcaIruo).
 *
 * Lưu ý số liệu và phạm vi: dùng thuật ngữ vật lí lớp 8, không dùng từ ngoài lớp 8. Mọi tình huống,
 * bảng bốn tủ đông và số liệu trong câu hỏi (tủ lớn với tủ nhỏ để bàn, thử phòng 30 °C với kho lạnh,
 * túi hút mền, bạn Khang, viền rách, cửa 1,5 m × 0,6 m, bảng A/B/C/D, tủ dính nước ngọt, thử viền X và Y,
 * em nhỏ đu tay nắm) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-freezer-door/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    freezerBox = D.freezerBox, airDots = D.airDots, gauge = D.gauge,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', COLD = '#3b82f6',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c', NAVY = '#1e3a8a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|m²|m|cm|kWh|s|giây|phút|lần|lượt|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|m²|m|cm|kWh|s|sec|seconds?|minutes?|min|times?|trials?|cases?|sentences?|°C)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: freezer door just closed -> hard to pull? ---------- */
  var figHook = card(
    freezerBox(48, 24, 92, 138) +
    go(162, 92, 214, 92, RED, 5) +
    rect(230, 24, 146, 138, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 106, '?', RED, 36) +
    lab(94, 198, 'vừa đóng cửa', 'just closed', NAVY) +
    lab(303, 198, 'sao mở nặng?', 'why so hard?', RED),
    240
  );

  /* ---------- chain 1 (BEFORE c1): open swaps air -> trapped air cools -> outside pushes harder -> air seeps back ---------- */
  var figOpenSwap = card(
    freezerBox(44, 24, 86, 138, { open: true, inner: true }) +
    airDots(52, 94, 70, 60, 'cold', 5) +
    go(132, 126, 198, 126, BLUE, 5) +
    airDots(224, 34, 92, 62, 'warm', 6) +
    go(228, 62, 152, 62, ORANGE, 5) +
    lab(100, 198, 'khí lạnh ra', 'cold air out', BLUE) +
    lab(300, 198, 'khí ấm vô', 'warm air in', ORANGE),
    240
  );

  var figCoolDrop = card(
    freezerBox(32, 24, 84, 136, { inner: true }) +
    airDots(40, 36, 66, 112, 'warm', 6) +
    gauge(150, 92, 26, 'high') +
    go(186, 92, 216, 92, BLUE, 5) +
    freezerBox(228, 24, 84, 136, { inner: true }) +
    airDots(236, 36, 66, 112, 'cold', 6) +
    gauge(348, 92, 26, 'low') +
    lab(100, 198, 'mới đóng: ấm', 'closed: warm', ORANGE) +
    lab(300, 198, 'nguội: p giảm', 'cool: p drops', BLUE),
    240
  );

  var figPushHard = card(
    freezerBox(46, 24, 110, 138, { inner: true }) +
    airDots(54, 38, 92, 110, 'cold', 6) +
    go(136, 92, 168, 92, BLUE, 4.5) +
    go(252, 60, 174, 60, RED, 5.5) +
    go(252, 92, 174, 92, RED, 5.5) +
    go(252, 124, 174, 124, RED, 5.5) +
    rect(260, 46, 130, 90, '#fff1f2', RED, 2, 10) +
    lab(325, 76, 'F = Δp·S', 'F = Δp×S', RED) +
    lab(100, 198, 'trong: yếu', 'inside: weak', BLUE) +
    lab(300, 198, 'ngoài ép mạnh', 'outside push', RED),
    240
  );

  var figSeepBack = card(
    freezerBox(34, 24, 86, 136, { inner: true }) +
    go(164, 92, 124, 92, ORANGE, 4.5) +
    go(176, 92, 214, 92, GREEN, 5) +
    freezerBox(226, 24, 86, 136, { inner: true }) +
    gauge(350, 92, 26, 'mid') +
    lab(100, 198, 'khí rỉ vô dần', 'air seeps in', ORANGE) +
    lab(300, 198, 'đều: mở nhẹ', 'equal: easy', GREEN),
    240
  );

  /* ---------- real numbers visual card (exact y specs) ---------- */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', BLUE) +
    rect(18, 62, 364, 58, MIST, SURF, 2, 10) +
    lab(200, 86, 'Vừa đóng: thấp ~150 Pa', 'Just closed: ~150 Pa lower', BLUE) +
    rect(18, 132, 364, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, 'Chừng 50 s: bằng lại', 'About 50 s: balanced', GREEN),
    208
  );

  /* ---------- chain 2 (BEFORE c2): wait a moment -> safe rules ---------- */
  var figWaitSafe = card(
    freezerBox(38, 28, 76, 128) +
    dot(154, 92, 28, '#ffffff', NAVY) +
    path('M154,92 V72 M154,92 L168,100', GREEN, 3.2, ' stroke-linecap="round"') +
    dot(154, 92, 3, INK) +
    go(192, 92, 224, 92, GREEN, 5) +
    rect(228, 36, 156, 112, '#dcfce7', GREEN, 2.2, 10) +
    same(306, 80, '115 · 113', RED, 22) +
    lab(306, 106, 'cấm đu tủ', 'no hanging', GREEN) +
    lab(100, 198, 'chờ ~1 phút', 'wait ~1 min', BLUE) +
    lab(306, 198, 'giữ an toàn', 'stay safe', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    freezerBox(24, 24, 62, 98, { open: true, inner: true }) +
    go(108, 72, 138, 72, ORANGE, 4.5) +
    freezerBox(148, 24, 62, 98, { inner: true }) +
    gauge(238, 72, 20, 'low') +
    go(264, 72, 294, 72, RED, 4.5) +
    freezerBox(304, 24, 62, 98) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'khí ấm nguội', 'warm air cools', ORANGE) +
    lab(300, 176, 'ngoài ép vô', 'outside pushes', RED) +
    lab(100, 234, 'F = Δp · S', 'F = Δp × S', BLUE) +
    lab(300, 234, 'chờ ~1 phút', 'wait ~1 min', GREEN),
    276
  );

  /* ---------- question figures (neutral frames, NO answers shown!) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(38, 36, 64, 112) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(182, 86, 36, 60) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'cùng 150 Pa: sao tủ nhỏ nhẹ?', 'same 150 Pa: why easier?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(44, 32, 52, 68) +
    same(70, 138, '1', ORANGE, 24) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(174, 32, 52, 68) +
    same(200, 138, '2', BLUE, 24) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'thử cách nào chắc nhất?', 'which test is best?', BLUE),
    244
  );

  var figP1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(64, 38, 68, 108) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'chuyện nào cùng kiểu ép?', 'which shares the push?', BLUE),
    244
  );

  var figP2 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(64, 38, 68, 108) +
    go(188, 92, 228, 92, RED, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Khang nhầm ở đâu?', 'where is Khang wrong?', RED),
    244
  );

  var figP3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(62, 38, 72, 108) +
    path('M134,82 L144,90 L134,98', RED, 3.2) +
    go(188, 92, 228, 92, ORANGE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'viền cao su bị rách?', 'torn rubber seal?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    freezerBox(32, 38, 46, 90) +
    rect(106, 16, 280, 60, MIST, SURF, 2, 10) +
    lab(246, 40, 'chênh: 150 Pa', 'Δp = 150 Pa', BLUE) +
    rect(106, 86, 280, 60, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 110, '1,5 m × 0,6 m', '1.5 m × 0.6 m', INK) +
    lab(200, 188, 'Lực ép cả cửa: ? N', 'Total door force: ? N', RED),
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
    lab(200, 26, 'Bốn tủ đông giả sử', 'Four test freezers', BLUE) +
    rect(10, 62, 76, 54, MIST, SLATE, 2, 6) + lab(48, 85, 'Tủ', 'ID', INK) +
    rect(92, 62, 146, 54, MIST, SLATE, 2, 6) + lab(165, 85, 'Lực kéo', 'Pull (N)', INK) +
    rect(244, 62, 146, 54, MIST, SLATE, 2, 6) + lab(317, 85, 'Điện/ngày', 'kWh/day', INK) +

    rect(10, 122, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 158, 'A', INK, 22) +
    rect(92, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 158, '40 N', INK, 22) +
    rect(244, 122, 146, 56, '#ffffff', SLATE, 2, 6) + lab(317, 144, '2,8', '2.8', INK) +

    rect(10, 182, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 218, 'B', INK, 22) +
    rect(92, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 218, '95 N', INK, 22) +
    rect(244, 182, 146, 56, '#ffffff', SLATE, 2, 6) + lab(317, 204, '1,1', '1.1', INK) +

    rect(10, 242, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 278, 'C', INK, 22) +
    rect(92, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 278, '45 N', INK, 22) +
    rect(244, 242, 146, 56, '#ffffff', SLATE, 2, 6) + lab(317, 264, '1,3', '1.3', INK) +

    rect(10, 302, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 338, 'D', INK, 22) +
    rect(92, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 338, '75 N', INK, 22) +
    rect(244, 302, 146, 56, '#ffffff', SLATE, 2, 6) + lab(317, 324, '1,9', '1.9', INK) +

    lab(200, 386, 'Đạt ≤ 60 N và ≤ 1,5 kWh?', '≤ 60 N & ≤ 1.5 kWh?', RED),
    426
  );

  var figA1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(64, 38, 68, 108) +
    dot(132, 74, 4, AMBER) + dot(132, 104, 4, AMBER) +
    go(188, 92, 228, 92, AMBER, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'qua đêm vẫn nặng: sao?', 'still hard next day?', BLUE),
    244
  );

  var figA2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(44, 38, 52, 84) +
    same(70, 146, 'X', BLUE, 22) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(174, 38, 52, 84) +
    same(200, 146, 'Y', ORANGE, 22) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'so viền X và Y sao?', 'how to compare X & Y?', BLUE),
    244
  );

  /* Neutral a3 figure: freezer door only + neutral ? (NO child hanging, NO answer) */
  var figA3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    freezerBox(64, 38, 68, 108) +
    go(188, 92, 228, 92, SLATE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'em giật tay nắm: làm gì?', 'kid tugs handle: what now?', RED),
    244
  );

  var altOpenSwap = q('Cửa tủ đông mở hé: mũi tên xanh chỉ không khí lạnh tràn ra và mũi tên cam chỉ không khí ấm ngoài phòng tràn vô.',
    'An open freezer door shows blue arrows for cold air spilling out and orange arrows for warm room air entering.');
  var altCoolDrop = q('Bên trái là tủ mới đóng có khí ấm cam và đồng hồ áp suất cao; bên phải khí nguội xanh làm kim đồng hồ áp suất tụt xuống.',
    'On the left, a just-closed freezer holds warm orange air and a high gauge; on the right, cooled blue air drops the pressure gauge.');
  var altPushHard = q('Tủ đông có mũi tên xanh ngắn đẩy ra từ bên trong và ba mũi tên đỏ dài từ không khí ngoài ép mạnh vô cửa, kèm F = Δp·S.',
    'A freezer has a short blue inside arrow and three long red outside arrows pressing the door shut, labelled F = Δp × S.');
  var altSeepBack = q('Mũi tên cam chỉ không khí ngoài rỉ vô qua khe nhỏ; qua mũi tên xanh, đồng hồ áp suất cân bằng lại và cửa mở nhẹ.',
    'An orange arrow shows outside air seeping through tiny gaps; across a green arrow, the gauge balances and the door opens easily.');
  var altWaitSafe = q('Tủ đông cạnh đồng hồ chờ chừng một phút, chỉ mũi tên xanh sang khung nhắc không đu cửa tủ và gọi 115 hoặc 113 khi có người kẹt.',
    'A freezer beside a clock for waiting about a minute points to a safety panel reminding never to hang on doors and to call 115 or 113 if trapped.');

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
    id: 'p8-freezer-door',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng vật lí lớp 8. Vì sao cửa tủ đông vừa đóng xong lại nặng trịch như có ai giữ?',
      'Grade 8 physics extension. Why does a freezer door feel stuck right after you close it?'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('áp lực', 'pressing force'),
      q('diện tích', 'area'),
      q('lực', 'force'),
      q('pascal (Pa)', 'pascal (Pa)'),
      q('niutơn (N)', 'newton (N)'),
      q('phân tử', 'molecule'),
      q('nhiệt độ', 'temperature')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quen Mà Lạ', verified: '2027-01-01', title: q('Vừa đóng cửa tủ lạnh, sao mở lại không được?', 'Why will a just-closed fridge door not reopen? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=de-Tzz8yB14' },
      { kind: 'video', lang: 'en', source: 'Everyday Uncovered', verified: '2027-01-01', title: q('Vì sao cửa tủ đông khó mở lại ngay? (tiếng Anh)', 'Why is a freezer door harder to reopen right after closing?'), url: 'https://www.youtube.com/watch?v=UB8FfcaIruo' }
    ],
    steps: {
      hook: {
        scenario: q('Con lấy cây kem trong tủ đông đứng ở tiệm của dì, đóng cửa lại rồi mới nhớ quên lấy phần cho em. Con kéo tay nắm lần nữa, cánh cửa nặng trịch như có ai ở trong giữ lại. Đứng chờ một lát, kéo lại thì cửa mở nhẹ như không.',
          'You grab an ice cream from your aunt’s upright freezer, close the door, and remember your sibling’s treat. You pull the handle again and the door feels locked shut. Wait a moment, pull again, and it swings right open.'),
        prompt: q('Con đoán điều gì đã giữ chặt cánh cửa tủ đông ngay lúc vừa đóng xong?',
          'What do you guess held the freezer door shut right after it closed?'),
        figure: { svg: figHook, alt: q('Tủ đông đứng màu xám viền xanh đậm vừa đóng cửa, mũi tên đỏ chỉ sang ô dấu hỏi xem vì sao mở lại nặng.', 'An upright light-grey freezer with dark-blue border just closed, pointing to a question mark box asking why reopening is hard.') },
        options: [
          { text: q('Bộ khoá điện tử tự gài chốt trong khoảng một phút rồi mở', 'An electronic lock bolts the door for about a minute') },
          { text: q('Không khí bên ngoài ép cửa mạnh hơn không khí bên trong', 'Outside air pushes the door harder than air inside') },
          { text: q('Lớp băng mỏng lập tức đông cứng mép cửa rồi tan chảy lại', 'Thin ice instantly freezes the door edge and melts back') }
        ],
        answer: 1,
        reveal: q('Không có chốt khoá nào cả: chính **không khí bên ngoài đẩy cửa vô mạnh hơn không khí bên trong**. Một nhóm đo ở Brazil ghi nhận áp suất trong tủ vừa đóng thấp hơn bên ngoài chừng 150 Pa, và chừng 50 giây sau mới bằng lại. Vì sao khí trong tủ lại giảm áp suất nhanh vậy?',
          'There is no lock: **outside air pushes the door in harder than inside air**. A team in Brazil measured inside pressure dropping about 150 Pa right after closing, returning to normal after roughly 50 seconds. Why does inside air lose pressure so quickly?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là tủ đông mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use a made-up model freezer. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-freezer-door/lab',
        tasks: [
          { id: 'p8cr-t1', auto: true, text: q('Mở Kéo cửa nặng hay nhẹ? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harder or easier to open? Get 4 cases right on the first guess.') },
          { id: 'p8cr-t2', auto: true, text: q('Mở Đại lượng nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which quantity is this? Get 4 cases right on the first guess.') },
          { id: 'p8cr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm cửa tủ kéo nặng hơn hoặc nhẹ hơn tủ mẫu?', 'Answer for yourself, then tick: in Game 1, which changes made the freezer door harder or easier to open?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao vừa đóng cửa tủ đông lại kéo rất nặng?', 'Why is a just-closed freezer door so hard to pull?'),
            items: [
              { svg: figOpenSwap, alt: altOpenSwap,
                text: q('Lúc cửa mở, không khí lạnh trong tủ tràn ra còn không khí ấm ngoài phòng tràn vô thế chỗ.', 'When open, cold air spills out of the freezer while warm room air rushes in to take its place.') },
              { svg: figCoolDrop, alt: altCoolDrop,
                text: q('Đóng cửa lại, khí ấm bị nhốt nguội nhanh; phân tử chậm lại, va yếu hơn nên áp suất giảm.', 'Once closed, trapped warm air cools fast; molecules slow down and hit walls more weakly, dropping pressure.') },
              { svg: figPushHard, alt: altPushHard,
                text: q('Áp suất trong tủ thấp hơn ngoài phòng; không khí ngoài đẩy cửa vô với lực F = Δp × S.', 'Inside pressure is lower than outside; room air pushes the door shut with force F = Δp × S.') },
              { svg: figSeepBack, alt: altSeepBack,
                text: q('Chờ chừng một phút, tuỳ tủ, khí ngoài rỉ vô qua khe nhỏ cho hai bên bằng nhau, cửa nhẹ lại.', 'Wait about a minute, depending on the freezer, and air seeps in through tiny gaps until the door eases.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8cr-c1', 'explain',
              q('Giả sử quán có một tủ đông lớn và một tủ đông nhỏ để bàn; vừa đóng, cả hai đều thấp hơn ngoài phòng 150 Pa. Sao cửa tủ nhỏ nhẹ hơn nhiều?',
                'Suppose a shop has a large freezer and a tiny tabletop freezer; both drop 150 Pa below room air on closing. Why is the small door much easier?'),
              [
                [q('Tủ nhỏ chứa ít đồ ăn hơn nên cánh cửa tủ nhẹ cân hơn hẳn', 'The small freezer holds less food so its door weighs far less'),
                  q('Chờ một lát thì cửa kéo nhẹ lại; cánh cửa có đổi cân nặng đâu, vậy thứ gì đã đổi?', 'After a moment the door pulls easily again; the door weighs the same, so what changed?')],
                [q('Cùng độ chênh 150 Pa nhưng diện tích cửa nhỏ nên lực ép nhỏ', 'Same 150 Pa difference, yet a smaller door area gives a smaller force'),
                  q('Lực ép bằng độ chênh áp suất nhân diện tích cửa; cửa nhỏ có diện tích nhỏ hơn nhiều nên lực ép nhỏ hơn.', 'Pressing force equals pressure difference times door area; a much smaller area gives a smaller force.'), true],
                [q('Không khí trong tủ nhỏ lạnh hơn nên đẩy cửa bật ra mạnh hơn', 'Air inside the small freezer is colder so it pushes outward harder'),
                  q('Khi không khí lạnh đi thì các phân tử va vào cửa mạnh hơn hay yếu đi?', 'When air gets colder, do its molecules strike the door harder or more weakly?')],
                [q('Tủ nhỏ đặt trên bàn cao nên áp suất không khí ở đó yếu hơn hẳn', 'The small freezer sits on a table where air pressure is much weaker'),
                  q('Cao hơn mặt sàn chừng một mét có làm áp suất khí quyển giảm mạnh tới mức đó không?', 'Does sitting one metre higher on a table noticeably reduce atmospheric pressure?')]
              ],
              q('Lực không khí ép cửa bằng độ chênh áp suất nhân với diện tích cửa (F = Δp × S). Cùng chênh 150 Pa nhưng tủ nhỏ có diện tích cửa nhỏ hơn nhiều nên lực ép nhỏ hơn nhiều.',
                'Air’s pressing force equals pressure difference times door area (F = Δp × S). With the same 150 Pa drop, the tiny door has far less area, so the force is much smaller.'),
              { svg: figC1, alt: q('Ba khung trung tính: tủ đông đứng lớn, tủ đông nhỏ để bàn và ô dấu hỏi vì sao tủ nhỏ kéo nhẹ hơn.', 'Three neutral frames: a tall upright freezer, a small tabletop freezer, and a question mark box asking why the small door is easier.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Trong tủ có máy hút cửa vô?” Không. Chính không khí ngoài phòng có áp suất lớn hơn đang đẩy cánh cửa từ bên ngoài.', '“Does a pump inside suck the door shut?” No. Higher-pressure room air pushes the door inward from outside.') },
          {
            type: 'chain',
            title: q('Hai con số thật và cách mở tủ an toàn', 'Two real numbers and safe habits'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: vừa đóng áp suất thấp hơn khoảng 150 Pa, và chừng 50 giây sau thì áp suất cân bằng lại.', 'Two real-number boxes: pressure drops about 150 Pa right after closing, and balances after roughly 50 seconds.'),
                text: q('Nhóm đo ở Brazil ghi nhận vừa đóng tủ áp suất giảm ~150 Pa và sau ~50 giây bằng lại.', 'A team in Brazil measured roughly a 150 Pa drop on closing, balancing again after about 50 seconds.') },
              { svg: figWaitSafe, alt: altWaitSafe,
                text: q('Gặp cửa nặng, chờ chừng một phút, tuỳ tủ, rồi kéo nhẹ; không đu cửa hay chui vô tủ.', 'If the door resists, wait about a minute, depending on the freezer, then pull gently; never hang on it.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8cr-c2', 'real-world',
              q('Giả sử kĩ sư muốn kiểm xem đúng là khí ấm vô rồi nguội làm cửa nặng không. Cách thử nào chắc nhất?',
                'Suppose an engineer wants to test whether warm air entering and cooling makes the door hard to open. Which test is best?'),
              [
                [q('Cùng tủ, mở 20 s rồi đóng, đo sau 5 s: 10 lần ở 30 °C, 10 lần kho lạnh', 'Same freezer, 20 s open, test at 5 s: 10 runs at 30 °C, 10 in a cold store'),
                  q('Đặt cùng tủ ở phòng 30 °C và kho lạnh bằng nhiệt độ tủ giúp tách riêng ảnh hưởng của khí ấm.', 'Running the same freezer in a 30 °C room and a matching cold room isolates the effect of warm air.'), true],
                [q('Chỉ thử mở cửa 20 s rồi đóng, làm 10 lần liền trong một căn phòng nóng 30 °C', 'Only test opening 20 s and closing, 10 times in a row inside a warm 30 °C room'),
                  q('Không có nhóm so sánh ở nơi không có khí ấm lọt vô thì làm sao khẳng định do khí ấm?', 'Without a comparison where no warm air enters, how can you prove warm air is the cause?')],
                [q('Thử tủ đông lớn trong phòng nóng và thử tủ đông nhỏ trong kho lạnh', 'Test a large freezer in a hot room and a small one in a cold room'),
                  q('Đổi cả cỡ tủ lẫn nhiệt độ phòng cùng lúc thì sao biết do nhiệt độ hay do diện tích cửa?', 'Changing both freezer size and room temperature at once hides which one caused the difference.')],
                [q('Đi hỏi ý kiến vài người bán tủ đông xem họ thấy cửa nào hay nặng', 'Ask several freezer sellers which doors they think feel hard to open'),
                  q('Ý kiến cảm tính có thay thế được phép đo lặp lại kiểm soát nhiệt độ không?', 'Can casual opinions replace a controlled, repeated measurement?')]
              ],
              q('Muốn kiểm chắc vai trò của khí ấm, cần giữ nguyên một tủ, thời gian mở 20 s và thời điểm đo 5 s, chỉ đổi môi trường giữa phòng 30 °C và kho lạnh bằng đúng nhiệt độ trong tủ, lặp 10 lần mỗi nơi.',
                'To confirm warm air’s role, keep the same freezer, 20 s opening and 5 s check, changing only the room between 30 °C and a cold room matching inside temperature, with 10 trials each.'),
              { svg: figC2, alt: q('Ba khung trung tính: hai tủ đông giống nhau đánh số 1, 2 và ô dấu hỏi về cách thử chắc nhất.', 'Three neutral frames: two identical freezers numbered 1 and 2, and a question mark box asking which test is best.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Chênh có chút xíu áp suất thì không đáng kể?” Sai. Lực bằng độ chênh áp suất nhân diện tích, cửa rộng thì lực ép rất lớn.', '“Does a tiny pressure drop barely matter?” No. Force equals pressure difference times area, so a wide door feels a big push.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, tủ mẫu trò 1, bảng bốn tủ đông và số liệu câu hỏi (trừ số đo 150 Pa, 50 giây) đều là giả sử.', 'All scenarios, Game 1 model cases, the four-freezer table and question numbers (except measured 150 Pa and 50 s) are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không đu cửa tủ, không chui vô tủ. Có người kẹt trong tủ: mở cửa ngay, la to gọi người lớn, gọi 115 hoặc 113.', 'Never hang on freezer doors or climb inside. If someone is trapped: open the door at once, shout for adults, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: mở cửa khí ấm vô, đóng cửa nguội đi làm áp suất giảm, không khí ngoài ép chặt cửa với F = Δp·S, chờ chừng 1 phút cửa nhẹ lại.', 'Summary diagram: warm air enters when open, cools when closed so pressure drops, outside air presses door with F = Δp × S, wait about 1 min.') },
        keyPoints: [
          { svg: figOpenSwap, alt: altOpenSwap, text: q('Mở cửa: khí lạnh tràn ra, khí ấm tràn vô thế chỗ.', 'Opening lets cold air out and warm room air in.') },
          { svg: figCoolDrop, alt: altCoolDrop, text: q('Đóng cửa: khí ấm nguội nhanh nên áp suất trong tủ giảm.', 'Closed warm air cools fast, dropping pressure inside.') },
          { svg: figPushHard, alt: altPushHard, text: q('Không khí ngoài đẩy cửa mạnh hơn: lực F = Δp × S.', 'Outside air pushes harder: force F = Δp × S.') },
          { svg: figSeepBack, alt: altSeepBack, text: q('Chờ chừng một phút, tuỳ tủ, khí rỉ vô làm cửa nhẹ lại.', 'Wait about a minute as air seeps in and eases the door.') },
          { svg: figWaitSafe, alt: altWaitSafe, text: q('Không đu cửa hay chui vô tủ; có người kẹt gọi 115/113.', 'Never hang or climb inside; if trapped call 115/113.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Bài Áp suất cho công thức F = p × S, giải thích vì sao chênh áp suất nhỏ trên cánh cửa rộng vẫn tạo lực ép lớn.', 'Pressure gives F = p × S, explaining why a small pressure difference across a wide door still creates a large force.') },
          { lesson: 'p8-thermal-energy', note: q('Bài Năng lượng nhiệt giải thích khi nhiệt độ giảm, các phân tử chuyển động chậm lại và va đập yếu hơn.', 'Thermal energy explains why cooling slows molecules down so they strike surfaces more weakly.') }
        ]
      },
      practice: {
        questions: [
          mc('p8cr-p1', 'connect',
            q('Nối với bài Áp suất. Hai bên một mặt có áp suất khác nhau thì bên mạnh ép qua bên yếu. Chuyện nào cùng kiểu đó?',
              'Link to Pressure. When two sides have different pressures, the stronger side pushes toward the weaker. Which event works the same way?'),
            [
              [q('Nam châm nhỏ giữ tờ giấy ghi chú dính yên trên cánh tủ sắt', 'A small magnet holds a paper note onto a steel cabinet door'),
                q('Thổi bớt không khí quanh tủ thì tờ giấy có rớt không? Thứ gì giữ nó lại?', 'If there were less air around it, would the paper fall? What really holds it?')],
              [q('Cánh cửa gỗ mùa mưa hút ẩm nở to ra nên bị kẹt cứng trong khung', 'A wooden door swells in rainy weather and jams tight in its frame'),
                q('Cánh cửa gỗ bị giữ ở mép khung hay bị ép từ một phía? Không khí hai bên cửa có khác nhau không?', 'Is the wooden door held at its edges or pushed from one side? Does the air differ on its two sides?')],
              [q('Bỏ mền vô túi kín rồi hút bớt khí ra, túi xẹp ép sát vô mền', 'Put a quilt in a sealed bag and pump air out; the bag presses flat'),
                q('Hút bớt khí trong túi làm áp suất trong nhỏ hơn ngoài, nên không khí bên ngoài ép chặt túi vô mền.', 'Pumping air out lowers inside pressure so outside air presses the bag tightly onto the quilt.'), true],
              [q('Dán nhiều vòng băng keo chặt lên nắp thùng giấy để nắp khỏi bật', 'Wrap tight tape strips across a cardboard box lid to keep it shut'),
                q('Thứ gì giữ nắp thùng lại? Không khí trong và ngoài thùng có khác áp suất không?', 'What holds the lid down? Is the air pressure different inside and outside the box?')]
            ],
            q('Khi hút bớt không khí khỏi túi đựng mền, áp suất bên trong nhỏ hơn áp suất khí quyển bên ngoài, nên không khí bên ngoài ép xẹp túi sát vô mền — hệt cách không khí ngoài ép cửa tủ đông.',
              'Pumping air out of a quilt bag lowers inside pressure below atmospheric pressure, so outside air presses the bag flat—just as room air presses a freezer door shut.'),
            { svg: figP1, alt: q('Tủ đông đóng kín chỉ mũi tên sang ô dấu hỏi xem chuyện nào có cùng kiểu bên áp suất mạnh ép qua bên yếu.', 'A closed freezer points to a question mark box asking which event shares the same unequal-pressure push.') }),
          mc('p8cr-p2', 'find-error',
            q('Bạn Khang nói: “Cửa tủ đông vừa đóng mà nặng là do nam châm trong viền cao su, lúc mới đóng thì nam châm hút mạnh hơn.” Khang nhầm ở đâu?',
              'Khang says: “A just-closed freezer door feels heavy because the magnet in the rubber seal pulls harder right after closing.” Where is Khang wrong?'),
            [
              [q('Trong viền cao su quanh cánh cửa tủ đông không hề có dải nam châm', 'Rubber seals around freezer doors never contain any magnetic strip'),
                q('Nhiều viền tủ lạnh, tủ đông thực ra có dải nam châm thật, nhưng sức hút của nó có thay đổi sau một phút không?', 'Many freezer seals really do have a magnetic strip—does its pull change after one minute?')],
              [q('Nam châm chỉ bắt đầu hút mạnh sau khi đóng cửa được vài giờ liền', 'The magnet only starts pulling strongly after several hours closed'),
                q('Nếu nam châm chỉ hút mạnh sau vài giờ thì sao vừa đóng xong cửa đã nặng, còn chờ một lát lại nhẹ?', 'If the magnet grew stronger later, why is the door hardest right after closing and easier after a minute?')],
              [q('Nam châm gặp lạnh thì hút mạnh lên, chờ một lát ấm lại nên hút yếu đi', 'The magnet pulls harder when cold, then warms up and weakens after a moment'),
                q('Tủ vẫn đóng kín và chạy lạnh; chờ một phút thì viền cửa có ấm lên không?', 'The freezer stays shut and cold; would its seal really warm up in a minute?')],
              [q('Nam châm hút lúc nào cũng vậy; phần nặng thêm là do chênh áp suất', 'The magnet stays the same; the pressure difference adds the extra pull'),
                q('Chờ một lát cửa nhẹ lại thì nam châm đâu có yếu đi; phần nặng thêm lúc mới đóng là do chênh áp suất.', 'When the door eases after a moment the magnet did not weaken; pressure difference caused the extra pull.'), true]
            ],
            q('Lực hút của nam châm trong viền cao su không tự mạnh lên lúc mới đóng rồi yếu đi sau một phút. Phần nặng thêm ngay sau khi đóng là do không khí ngoài phòng đẩy cửa khi áp suất trong tủ giảm.',
              'The seal magnet’s pull does not surge on closing and fade a minute later. The extra pull comes from outside air pushing the door when inside pressure drops.'),
            { svg: figP2, alt: q('Tủ đông đứng chỉ mũi tên đỏ sang ô dấu hỏi xem lời bạn Khang nói về nam châm nhầm ở đâu.', 'An upright freezer points with a red arrow to a question mark box asking where Khang’s magnet claim is wrong.') }),
          mc('p8cr-p3', 'what-if',
            q('Giả sử viền cao su quanh cửa tủ đông bị rách một đoạn dài bằng ngón tay. Chuyện gì dễ xảy ra nhất?',
              'Suppose the rubber seal around a freezer door tears open by a finger’s length. What is most likely to happen?'),
            [
              [q('Cửa vừa đóng xong càng kéo nặng gấp đôi vì không khí lạnh thoát ra rất nhanh', 'The door feels twice as hard right after closing as cold air escapes'),
                q('Có khe thông hai bên thì áp suất hai bên còn chênh nhau lâu được không?', 'With a gap joining both sides, can the pressure difference last long?')],
              [q('Kéo lại vẫn nhẹ vì khí ngoài vô liền, nhưng tủ chạy nhiều, tốn điện', 'Reopening stays easy as air enters, yet the freezer wastes power'),
                q('Khe rách cho khí ngoài cân bằng áp suất ngay nên cửa nhẹ, nhưng khí ấm lọt vô hoài làm tủ tốn điện và đóng tuyết.', 'Air enters immediately so reopening stays easy, yet constant warm air makes the freezer run hard and frost up.'), true],
              [q('Tủ chạy êm và tiết kiệm điện hơn vì không phải hút chặt cánh cửa', 'The freezer runs quieter and saves power since it stops pulling the door'),
                q('Không khí trong phòng và trong tủ khác nhiệt độ; có khe rách thì tủ phải làm lạnh ít hay nhiều hơn?', 'Room air and freezer air differ in temperature; with a tear, must it cool less or more?')],
              [q('Cửa tủ tự động bung mở hẳn ra ngay mỗi khi con vừa thả tay khỏi cửa', 'The door springs wide open by itself the instant you let go'),
                q('Khi áp suất hai bên bằng nhau qua khe rách, có luồng lực nào đẩy bật cánh cửa ra ngoài không?', 'When pressures match across the tear, what force would push the door wide open?')]
            ],
            q('Khe rách lớn làm không khí ngoài lùa vô tức thì nên không tạo chênh áp suất, cửa vừa đóng kéo lại vẫn nhẹ; nhưng khí ấm tràn vô liên tục khiến tủ phải chạy nhiều, tốn điện và dễ đóng tuyết.',
              'A large tear lets outside air equalize pressure right away so reopening stays easy, yet warm air keeps leaking in, forcing the freezer to run harder, waste electricity and build frost.'),
            { svg: figP3, alt: q('Tủ đông có vết rách nhỏ ở viền cửa chỉ mũi tên cam sang ô dấu hỏi xem chuyện gì dễ xảy ra.', 'A freezer with a tear on its door edge points with an orange arrow to a question mark box asking what happens.') }),
          {
            id: 'p8cr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử vừa đóng cửa, áp suất trong tủ thấp hơn ngoài phòng 150 Pa. Cửa tủ cao 1,5 m, rộng 0,6 m. Không khí ép cả cánh cửa vô tủ với lực tổng cộng mấy niutơn?',
              'Suppose right after closing, inside pressure is 150 Pa below room air. The door is 1.5 m tall and 0.6 m wide. With how many newtons in total does air press the door shut?'),
            figure: { svg: figP4, alt: q('Tủ đông đứng cạnh hai khung ghi độ chênh 150 Pa và kích thước cửa 1,5 m × 0,6 m; bên dưới hỏi lực ép cả cửa bằng mấy niutơn.', 'An upright freezer beside boxes showing 150 Pa difference and 1.5 m × 0.6 m door; below asks for total force in newtons.') },
            answer: 135, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 0.9, feedback: q('Số này đo bằng mét vuông hay niutơn? Đề hỏi đại lượng nào?', 'Is this in square metres or newtons? Which quantity is asked for?') },
              { value: 90, feedback: q('Con đã dùng đủ cả hai kích thước của cánh cửa chưa?', 'Have you used both dimensions of the door?') },
              { value: 225, feedback: q('Không khí ép lên cả mặt cửa; muốn biết mặt cửa rộng bao nhiêu thì cần mấy số đo?', 'Air pushes on the whole door face; how many measurements give its size?') }
            ],
            wrongFeedback: q('Con kiểm lại: đề cho những số nào, và số nào con chưa dùng tới?', 'Check again: which numbers are given, and which have you not used yet?'),
            hint: q('Áp suất cho biết lực ép lên mỗi mét vuông. Vậy con cần biết điều gì về cánh cửa trước?', 'Pressure tells the force on each square metre. So what must you find about the door first?'),
            explain: q('Diện tích cánh cửa là 1,5 × 0,6 = 0,9 m². Lực không khí ép cả cánh cửa là 150 × 0,9 = 135 N. Đây là lực trên cả cánh cửa; khi kéo ở tay nắm sẽ nhẹ hơn vì mép cửa hở ra trước.',
              'Door area is 1.5 × 0.6 = 0.9 m². Total pressing force is 150 × 0.9 = 135 N. That acts across the whole door; pulling at the handle feels lighter because the door edge peels open first.')
          },
          {
            id: 'p8cr-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng khiến cửa tủ đông vừa đóng xong lại nặng khi kéo theo đúng thứ tự xảy ra.',
              'Put these five stages explaining why a just-closed freezer door feels hard to pull in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Mở cửa tủ đông để lấy đồ bên trong', 'Open the freezer door to take out an item') },
              { text: q('Không khí ấm ngoài phòng lọt vô thế chỗ khí lạnh', 'Warm room air flows in to replace the cold air') },
              { text: q('Đóng cửa tủ lại, phần khí ấm bị nhốt bên trong', 'Close the door so the warm air is trapped inside') },
              { text: q('Khí bị nhốt nguội đi nhanh, áp suất trong tủ giảm', 'Trapped air cools quickly and inside pressure drops') },
              { text: q('Không khí ngoài phòng ép chặt cánh cửa vô tủ', 'Outside room air presses the door tightly shut') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Khi mở cửa, khí ấm ngoài phòng lọt vô; đóng cửa lại thì khí ấm bị nhốt và nguội đi nhanh làm áp suất trong tủ giảm, nên không khí ngoài phòng ép chặt cánh cửa vô tủ.',
              'Opening lets warm air in; closing traps it so it cools fast and lowers inside pressure, letting outside air press the door tightly shut.')
          },
          mc('p8cr-p6', 'real-world',
            q('Bảng ghi bốn tủ đông giả sử (40 tới 95 N, 1,1 tới 2,8 kWh). Quán cần tủ kéo không quá 60 N và dùng không quá 1,5 kWh mỗi ngày. Chọn tủ nào?',
              'The table lists four made-up freezers (40 to 95 N, 1.1 to 2.8 kWh). The shop needs a pull of at most 60 N and at most 1.5 kWh per day. Which freezer?'),
            [
              [q('Tủ A vì có lực kéo ở tay nắm nhẹ nhất bảng, chỉ 40 N', 'Freezer A because its 40 N handle pull is the lightest'),
                q('Tủ A kéo nhẹ thật, nhưng điện dùng mỗi ngày có đạt yêu cầu không?', 'Freezer A is easy to pull, but does its daily power use meet the limit?')],
              [q('Tủ B vì tiết kiệm điện nhất bảng, chỉ dùng 1,1 kWh mỗi ngày', 'Freezer B because 1.1 kWh per day uses the least power'),
                q('Tủ B ít tốn điện thật, nhưng lực kéo có đạt yêu cầu không?', 'Freezer B uses little power, but does its pull meet the limit?')],
              [q('Tủ C vì lực kéo 45 N và điện dùng mỗi ngày 1,3 kWh đều đạt', 'Freezer C because 45 N pull and 1.3 kWh daily both pass'),
                q('Tủ C đạt cả hai yêu cầu: lực kéo 45 N và điện dùng 1,3 kWh mỗi ngày.', 'Freezer C meets both limits: a 45 N pull and 1.3 kWh a day.'), true],
              [q('Tủ D vì cả lực kéo 75 N lẫn điện dùng 1,9 kWh đều ở mức giữa', 'Freezer D because 75 N pull and 1.9 kWh sit in the middle'),
                q('Tủ D có đạt được yêu cầu nào trong hai yêu cầu không?', 'Does Freezer D meet either of the two limits?')]
            ],
            q('Chỉ có tủ C đạt cả hai mức: kéo 45 N và dùng 1,3 kWh mỗi ngày. Tủ A tốn quá nhiều điện (2,8 kWh), tủ B kéo quá nặng (95 N), còn tủ D trượt cả hai.', 'Only freezer C meets both limits: a 45 N pull and 1.3 kWh a day. Freezer A uses too much power (2.8 kWh), freezer B pulls too hard (95 N), and freezer D fails both.'),
            { svg: figP6, alt: q('Bảng bốn tủ đông giả sử: A 40 N, 2,8 kWh; B 95 N, 1,1 kWh; C 45 N, 1,3 kWh; D 75 N, 1,9 kWh; hỏi tủ đạt ≤ 60 N và ≤ 1,5 kWh.', 'Table of four test freezers: A 40 N, 2.8 kWh; B 95 N, 1.1 kWh; C 45 N, 1.3 kWh; D 75 N, 1.9 kWh; asks which meets ≤ 60 N and ≤ 1.5 kWh.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử quanh tủ đông dính cửa, so sánh hai loại viền cao su và xử lí an toàn khi em nhỏ giật cửa tủ.',
          'Three made-up situations around a sticky freezer door, comparing two rubber seals, and keeping a younger child safe.'),
        questions: [
          mc('p8cr-a1', 'real-world',
            q('Giả sử tủ đông ở quán để yên cả đêm sáng ra kéo vẫn nặng; quanh viền cao su có vệt nước ngọt khô. Nghi điều gì và kiểm sao?',
              'Suppose a shop freezer stays hard to open even after sitting all night, with dried soda spots on the rubber seal. What to suspect and test?'),
            [
              [q('Nghi viền dính; chủ quán đo 5 lần, lau khăn ấm, để khô qua đêm đo lại 5 lần', 'Suspect sticky seal; owner measures 5×, wipes warm, dries, tests 5× again'),
                q('Để qua đêm vẫn nặng thì không do chênh áp suất; đo trước và sau khi lau sạch viền giúp kiểm tra chắc.', 'Staying hard overnight rules out pressure drop; measuring 5 times before and after wiping confirms a sticky seal.'), true],
              [q('Nghi chênh áp suất kéo dài cả đêm; mở tủ 5 phút rồi đóng lại thử ngay', 'Suspect pressure drop lasts all night; open 5 min then close and test at once'),
                q('Chênh áp suất thường cân bằng sau chừng một phút chứ đâu kéo dài suốt cả đêm?', 'Pressure differences usually balance within a minute—would they last all night long?')],
              [q('Nghi cửa tủ quá rộng nên nặng; chủ quán đổi qua tủ nhỏ hơn rồi kéo thử vài lần', 'Suspect the door is too wide; the owner swaps in a smaller freezer and pulls a few times'),
                q('Cửa tủ vẫn rộng như mọi hôm; vậy dấu vết nào ở viền cao su mới là điều khác lạ?', 'The door is as wide as ever; so what clue on the seal is new?')],
              [q('Nghi máy lạnh chạy yếu; vặn tủ lạnh sâu thêm hết cỡ rồi theo dõi một tuần', 'Suspect weak cooling; turn the freezer to max cold and watch for a week'),
                q('Tủ lạnh hơn chỉ làm lạnh sâu hơn chứ có làm sạch vệt nước ngọt dính trên viền cao su không?', 'Making the freezer colder will not clean sticky dried soda off the rubber seal, will it?')]
            ],
            q('Để yên cả đêm vẫn nặng thì không phải chênh áp suất. Vệt nước ngọt khô gợi ý viền cao su bị dính: chủ quán đo lực kéo 5 lần, lau sạch bằng khăn ấm, để khô, đóng qua đêm rồi đo lại 5 lần.',
              'Staying hard all night rules out pressure difference. Dried soda spots point to a sticky seal: the owner measures pull 5 times, wipes with a warm cloth, dries overnight, and measures 5 times again.'),
            { svg: figA1, alt: q('Tủ đông có chấm nâu vệt nước ngọt ở mép cửa chỉ mũi tên sang ô dấu hỏi xem vì sao để qua đêm vẫn nặng.', 'A freezer with amber dried spots on its edge points to a question mark box asking why it stays hard overnight.') }),
          mc('p8cr-a2', 'real-world',
            q('Giả sử hãng muốn biết viền cao su loại X hay loại Y cho cửa nhẹ lại sớm hơn. Cách so nào công bằng nhất?',
              'Suppose a maker wants to know whether seal X or seal Y lets the door ease sooner. Which comparison is fairest?'),
            [
              [q('Gắn viền X lên tủ lớn, gắn viền Y lên tủ nhỏ rồi mở đóng đo một lần', 'Fit seal X on a large freezer and seal Y on a small one, test once'),
                q('Khác cỡ tủ mà chỉ đo 1 lần thì sao biết nhanh hay chậm do loại viền cao su?', 'With different freezer sizes and just 1 trial, how can you tell which seal caused the difference?')],
              [q('Thử viền X trong phòng nóng 30 °C, thử viền Y trong phòng mát điều hoà', 'Test seal X in a warm 30 °C room and seal Y in a cool room'),
                q('Nhiệt độ phòng khác nhau làm khí ấm lọt vô khác nhau; như vậy có công bằng cho hai loại viền không?', 'Different room temperatures change the warm air entering—is that fair to both seals?')],
              [q('Mở cửa viền X trong 5 giây, mở cửa viền Y tới 60 giây rồi bấm giờ', 'Open the seal X door for 5 seconds and the seal Y door for 60 seconds'),
                q('Thời gian mở cửa khác nhau gấp nhiều lần làm lượng khí ấm lọt vô khác hẳn nhau.', 'Opening one door much longer lets in far more warm air than the other.')],
              [q('Cùng tủ, cùng nhiệt độ phòng, mở 20 s rồi đóng, đo giây nhẹ lại, mỗi loại 10 lần', 'Same freezer, same room, open 20 s, time recovery, 10 trials each'),
                q('Giữ giống hệt tủ, nhiệt độ phòng, 20 giây mở và lặp 10 lần mỗi loại giúp so sánh hai viền công bằng.', 'Keeping freezer, room temp and 20 s opening identical over 10 trials each gives a fair test.'), true]
            ],
            q('Muốn so sánh công bằng viền X và viền Y, kĩ sư phải dùng cùng một tủ, cùng nhiệt độ phòng, cùng mở 20 giây rồi đóng, đo số giây để lực kéo trở lại như đầu, mỗi loại lặp 10 lần.',
              'For a fair comparison of seals X and Y, engineers use the same freezer, same room temperature, 20 s opening, time how many seconds pull takes to return to normal, and run 10 trials each.'),
            { svg: figA2, alt: q('Ba khung trung tính: tủ gắn viền X, tủ gắn viền Y và ô dấu hỏi về cách thử so sánh công bằng.', 'Three neutral frames: freezer with seal X, freezer with seal Y, and a question mark box asking how to compare fairly.') }),
          {
            id: 'p8cr-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử em nhỏ vừa đóng tủ đông đứng, quên lấy kem, đang đu người vô tay nắm mà giật mạnh. Con nói gì và làm gì ngay lúc đó?',
              'Suppose a younger child just closed an upright freezer, forgot the ice cream, and is hanging on the handle yanking hard. What do you say and do right away?'),
            figure: { svg: figA3, alt: q('Tủ đông đứng đóng kín chỉ mũi tên sang ô dấu hỏi xem cần nói gì và làm gì khi em nhỏ đu tay nắm giật.', 'A closed upright freezer points to a question mark box asking what to say and do when a young child yanks the handle.') },
            points: [
              q('Kêu em buông tay nắm và đứng lùi xa tủ vì kéo đu dễ làm tủ ngã đè.', 'Tell the child to let go and step back because hanging can tip the freezer.'),
              q('Giải thích chờ chừng một phút để không khí rỉ vô bớt cho cửa nhẹ lại.', 'Explain waiting about a minute lets air seep in so the door opens easily.'),
              q('Nhờ người lớn mở giùm cánh cửa thay vì tự giật mạnh.', 'Ask an adult to open the door instead of yanking hard.')
            ],
            model: q('Con kêu em buông tay nắm ngay và đứng lùi ra xa tủ, vì đu người kéo mạnh có thể làm tủ ngã rất nguy hiểm. Con nói em đứng chờ chừng một phút cho không khí rỉ vô bớt thì cửa sẽ nhẹ lại, rồi nhờ người lớn tới mở giùm.',
              'I tell my sibling to let go of the handle right away and step back because hanging on it can tip the freezer over. I explain we should wait about a minute for air to seep back in so it eases, then ask an adult to open it.'),
            explain: q('Câu trả lời đầy đủ gồm ba ý: kêu em buông tay và đứng xa kẻo tủ ngã, nói em chờ chừng một phút cho không khí vô bớt để cửa nhẹ lại, và nhờ người lớn mở giùm.',
              'A strong reply covers three points: tell the child to let go and step back so the freezer cannot tip, wait about a minute for air to seep in, and ask an adult to open it.')
          }
        ],
        mission: q('Có người lớn đứng cạnh (kéo nhẹ, không giật, không đu cửa): nhờ người lớn mở ngăn đá 10 giây rồi đóng lại; con kéo nhẹ tay nắm ngay lúc đó, chấm điểm nặng từ 1 tới 5. Đóng lại, chờ 2 phút, kéo nhẹ lần nữa, chấm điểm (chỉ làm 2 lượt để tủ không mất lạnh). Đo bề cao, bề rộng cửa ngăn đá, tính diện tích ra mét vuông rồi tính lực ép nếu chênh 150 Pa; kẻ bảng và viết 2 câu: lần nào nặng hơn, và vì sao.',
          'With an adult beside you (pull gently, never yank or hang): ask the adult to open the freezer 10 s and close it; pull the handle gently right away and score heaviness 1 to 5. Close, wait 2 minutes, pull gently again and score (only 2 tries to save cold). Measure door height and width, find area in m² and force for a 150 Pa drop; make a table and write 2 sentences on which try was harder and why.')
      },
      review: {
        cards: [
          { id: 'p8cr-r1', front: q('Chuyện gì xảy ra với không khí trong tủ đông khi ta mở cửa rồi đóng lại ngay?', 'What happens to air inside a freezer when you open and close the door?'),
            back: q('Khi mở, khí lạnh tràn ra và khí ấm ngoài phòng tràn vô. Đóng lại, khí ấm bị nhốt nguội nhanh, phân tử va yếu hơn nên áp suất trong tủ giảm.', 'Cold air spills out and warm room air enters. Once closed, trapped warm air cools fast; molecules hit more weakly and inside pressure drops.') },
          { id: 'p8cr-r2', front: q('Vì sao cánh cửa tủ đông vừa đóng xong lại nặng, dù độ chênh áp suất chỉ khoảng 150 Pa?', 'Why does a just-closed freezer door feel so heavy even for only a ~150 Pa pressure drop?'),
            back: q('Không khí ngoài phòng đẩy cửa từ bên ngoài; lực ép F = Δp × S nên dù Δp nhỏ, cánh cửa rộng vẫn chịu lực ép lớn.', 'Outside air pushes the door from outside; since F = Δp × S, even a small Δp across a wide door creates a large force.') },
          { id: 'p8cr-r3', front: q('Vì sao đứng chờ chừng một phút, tuỳ tủ, thì cửa lại mở nhẹ như cũ?', 'Why does waiting about a minute, depending on the freezer, make the door easy to open again?'),
            back: q('Không khí bên ngoài rỉ vô từ từ qua các khe nhỏ tới khi áp suất hai bên bằng nhau (nhóm ở Brazil đo khoảng 50 giây).', 'Outside air seeps in slowly through tiny gaps until inside and outside pressures match (a Brazil team measured about 50 seconds).') },
          { id: 'p8cr-r4', front: q('Vì sao nói “trong tủ có máy hút cửa vô” là sai?', 'Why is it wrong to say “a pump inside sucks the door shut”?'),
            back: q('Không có máy hút cửa; chính không khí bên ngoài có áp suất lớn hơn đang đẩy cánh cửa áp chặt vào tủ.', 'No pump sucks the door; higher-pressure outside air pushes the door firmly against the freezer.') },
          { id: 'p8cr-r5', front: q('Cần nhớ quy tắc an toàn nào quanh tủ đông?', 'What safety rule must you always follow around freezers?'),
            back: q('Không đu cửa tủ, không chui vô tủ. Có người kẹt trong tủ: mở cửa ngay, la to gọi người lớn, gọi 115 hoặc 113.', 'Never hang on freezer doors or climb inside. If someone is trapped: open the door at once, shout for adults, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

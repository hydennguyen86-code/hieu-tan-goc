/* Lesson: p8-air-stone — Máy sủi hồ cá: sao thả viên đá bọt sâu quá thì bọt yếu hẳn? /
 * Aquarium bubbler: why do bubbles weaken when the stone sits deep?:
 * Máy sủi ép không khí vô ống dẫn tới viên đá bọt đầy lỗ nhỏ. Muốn ra khỏi lỗ, khí phải đẩy được
 * nước đang ép ở đó. Nước càng sâu thì áp suất chất lỏng càng lớn: p = d × h, với d là trọng lượng
 * riêng của nước (chừng 10 000 N/m³) và h là độ sâu. Khí trong ống phải có áp suất lớn hơn áp suất
 * nước ở viên đá thì bọt mới ra. Sức ép của máy có hạn nên thả viên đá càng sâu thì khí ra càng ít;
 * sâu quá mức đó thì khí không ra nữa. Khi đã ra khỏi lỗ, bọt khí nhẹ hơn nước nên được lực đẩy của
 * nước đẩy nổi lên. Bài mở rộng phần Áp suất (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-sd-why: p8sd-c1 p8sd-p1 p8sd-p2 p8sd-p3 p8sd-a1
 * - p8-sd-act: p8sd-c2 p8sd-p4 p8sd-p5 p8sd-p6 p8sd-a2 p8sd-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - sera (hãng đồ hồ cá, Đức), sera.de/us/service/info/fresh-air-in-the-aquarium-air-pumps/
 *   [trích]: máy ép được ít nhất 0,010 tới 0,014 MPa (10 000 tới 14 000 Pa), viên đá vẫn sủi bình
 *   thường ở độ sâu 1,0 tới 1,4 m.
 * - Fluval, fluvalaquatics.com/us/wp-content/uploads/2025/12/AP_AIR_PUMP_IM_English.pdf [trích]:
 *   đặt máy cao hơn mặt nước ít nhất 30 cm và nên gắn van chặn nước chảy ngược khi cúp điện; rút
 *   điện mọi thiết bị trước khi cho tay vô nước; viên đá bị bít làm khí khó ra.
 * - AquariumSpecs, aquariumspecs.com/sizing/air-pumps/depth-and-resistance/ [trích]: áp suất nước
 *   chỉ tuỳ độ sâu theo phương thẳng đứng; viên đá cũng làm tốn thêm một phần áp suất, chừng 1 tới
 *   17 kPa tuỳ loại.
 * - AN TOÀN: St John Ambulance, sja.org.uk/first-aid-advice/electrocution/ [trích]: đừng chạm vô
 *   người bị điện giật, ngắt nguồn điện trước, gọi cấp cứu. Số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg,
 *   đang chuyển tiếp).
 * - Cô Xuân chuyên lý, https://www.youtube.com/watch?v=sdYrBWAXrIQ [đọc trọn lời thoại, tiếng
 *   Việt]: chai ba lỗ, lỗ càng sâu thì nước phun càng xa vì áp suất nước ở đó lớn hơn.
 * - Innehagen, https://www.youtube.com/watch?v=74w4tI_XknE [đọc trọn lời thoại, tiếng Anh]: thử
 *   ngắt khí khi máy thấp hơn mặt nước: nước chạy ngược vô ống; gắn van một chiều thì nước bị chặn.
 *
 * Quy ước số liệu: viên đá X sâu 20 cm và Y sâu 80 cm ở p8sd-c1, các độ sâu thử 20/40/60/80 cm ở
 * p8sd-c2, viên đá sâu 40 cm và ống dài 2 m ở p8sd-p2, máy ép 14 000 Pa và lỗ đá 2 000 Pa ở
 * p8sd-p4 (120 cm), bảng bốn máy A–D ở p8sd-p6 (ép 12 tới 30 kPa, ồn 28 tới 58 dB), 3 tháng ở
 * p8sd-a1, độ sâu 60 cm với 5 viên mỗi loại ở p8sd-a2 và hồ mẫu sâu 40 cm ở trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-air-stone/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, fish = D.fish, tank = D.tank;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    WATER = '#bae6fd', PUMP = '#1e3a8a', TUBE = '#ea580c', STONE = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kPa|Pa|dB|N\/m³|phút|tháng|lần|viên|câu|vạch|nhánh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kPa|Pa|dB|N\/m³|min|months?|times?|stones?|cases?|marks?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: shallow tank strong bubbles vs deep pond weak bubbles ---------- */
  var figHook = card(
    tank(48, 30, 126, 130, { waterOff: 32, stoneOff: 72, pump: true, bubbles: 'strong' }) +
    go(184, 96, 214, 96, SURF, 5) +
    tank(232, 22, 148, 142, { waterOff: 16, stoneOff: 120, bubbles: 'weak' }) +
    lab(104, 202, 'để nông: mạnh', 'shallow: strong', BLUE) +
    lab(304, 202, 'sâu: sao yếu?', 'deep: why weak?', RED),
    238
  );

  /* ---------- learning figures ---------- */
  var figPumpStone = card(
    tank(54, 28, 132, 132, { waterOff: 28, stoneOff: 92, pump: true, bubbles: 'mid' }) +
    path('M204,16 V168', '#cbd5e1', 2) +
    /* Close-up of stone pores with air pushing water */
    rect(222, 24, 162, 138, WATER, LINE, 2, 10) +
    rect(260, 86, 86, 36, STONE, LINE, 2, 12) +
    dot(280, 96, 3, '#ffffff', BLUE) + dot(302, 92, 3.5, '#ffffff', BLUE) + dot(324, 96, 3, '#ffffff', BLUE) +
    go(303, 76, 303, 40, BLUE, 4) +
    lab(108, 208, 'máy ép khí', 'pump pushes air', BLUE) +
    lab(302, 208, 'ra khỏi lỗ đá', 'exits stone', SURF),
    248
  );

  var figDepthPress = card(
    rect(16, 22, 168, 144, '#ffffff', LINE, 2, 10) +
    tank(34, 34, 132, 120, { waterOff: 22, stoneOff: 56, bubbles: 'strong', fish: false }) +
    go(60, 90, 84, 90, SURF, 3.5) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#fef2f2', LINE, 2, 10) +
    tank(234, 34, 132, 120, { waterOff: 22, stoneOff: 102, bubbles: 'weak', fish: false }) +
    go(244, 134, 286, 134, RED, 4.5) +
    lab(100, 208, 'nông: ép yếu', 'shallow: weak', BLUE) +
    lab(300, 208, 'sâu: ép mạnh', 'deep: strong', RED),
    248
  );

  var figFormula = card(
    rect(16, 24, 368, 136, '#ffffff', LINE, 2, 10) +
    same(200, 84, 'p = d × h', BLUE, 30) +
    lab(200, 134, 'd ≈ 10 000 N/m³', 'd ≈ 10 000 N/m³', SURF) +
    lab(200, 208, 'càng sâu h càng lớn', 'deeper means bigger h', AMBER),
    248
  );

  var figRise = card(
    tank(106, 20, 188, 144, { waterOff: 22, stoneOff: 118, bubbles: 'strong' }) +
    go(252, 130, 252, 56, GREEN, 5) +
    lab(200, 208, 'bọt nhẹ nên nổi lên', 'light bubbles rise', GREEN),
    248
  );

  /* ---------- figRealNum (EXACT geometry: box1 y=62 h=58 ty=86, box2 y=132 h=58 ty=154, h=208) ---------- */
  var figRealNum = card(
    lab(200, 32, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(18, 62, 364, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'máy nhỏ: 10 000–14 000 Pa', 'small pump: 10–14 kPa', BLUE) +
    rect(18, 132, 364, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'máy cao hơn nước 30 cm', 'pump 30 cm above water', AMBER),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    tank(24, 18, 152, 106, { waterOff: 18, stoneOff: 48, bubbles: 'strong', fish: false }) +
    tank(224, 18, 152, 106, { waterOff: 18, stoneOff: 88, bubbles: 'weak', fish: false }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'p = d × h', 'p = d × h', BLUE) +
    lab(300, 168, 'sâu: bọt yếu', 'deep: weaker', RED) +
    lab(100, 228, 'khí hơn nước', 'air wins', GREEN) +
    lab(300, 228, 'tránh điện', 'mind power', AMBER),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown, 1 '?' at end of label!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    /* Tank with two branches: X at shallow 20 cm, Y at deep 80 cm (neutral, no bubbles drawn) */
    rect(30, 42, 186, 114, WATER, null, 0, 2) +
    path('M30,34 V156 H216 V34', LINE, 2.4) +
    path('M30,42 H216', SURF, 1.8) +
    /* Split tube */
    path('M122,22 V48 M122,48 H76 V76 M122,48 H168 V134', TUBE, 2.8, ' stroke-linecap="round"') +
    rect(68, 74, 16, 9, STONE, LINE, 1.5, 4) +
    rect(160, 132, 16, 9, STONE, LINE, 1.5, 4) +
    same(52, 84, 'X', BLUE, 22) +
    same(192, 140, 'Y', AMBER, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao chỉ X ra bọt?', 'why only stone X?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    tank(34, 34, 178, 120, { waterOff: 18, stoneOff: 96, bubbles: 'none', fish: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đo cách nào chắc nhất?', 'which test is clearest?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    path('M16,42 H230', SURF, 2) +
    go(72, 68, 102, 68, BLUE, 3.2) +
    go(56, 108, 118, 108, BLUE, 4) +
    go(40, 144, 134, 144, RED, 4.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chuyện nào cùng lí do?', 'which shares this cause?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    /* Shelf on left with coiled orange tube */
    path('M24,62 H94', LINE, 2.4) +
    rect(28, 40, 24, 18, PUMP, '#172554', 1.5, 4) +
    dot(72, 48, 11, 'none', TUBE) + dot(72, 48, 7, 'none', TUBE) +
    /* Tank on right with stone at 40 cm */
    tank(106, 46, 112, 108, { waterOff: 18, stoneOff: 74, bubbles: 'none', tube: false, fish: false }) +
    path('M82,48 Q114,34 114,60 V120 H160', TUBE, 2.6, ' stroke-linecap="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'Phúc tính sai ở đâu?', 'where is Phuc wrong?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    /* Tank on upper shelf */
    tank(96, 28, 120, 74, { waterOff: 14, stoneOff: 56, bubbles: 'none', tube: false, fish: false }) +
    path('M24,104 H222', LINE, 2.4) +
    /* Pump sitting BELOW water level on lower shelf */
    rect(34, 126, 30, 22, PUMP, '#172554', 1.6, 5) +
    path('M64,136 H82 V38 H108 V84 H156', TUBE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cúp điện sẽ sao?', 'what if power cuts?', RED),
    248
  );

  /* figP4 (numeric): 14 000 Pa, stone 2 000 Pa, d = 10 000 -> ? cm (NO 120, 1.2, 140, 20!) */
  var figP4 = card(
    rect(12, 22, 182, 74, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 52, '14 000 Pa', '14 000 Pa', BLUE) +
    rect(206, 22, 182, 74, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(297, 52, 'đá: 2 000 Pa', 'stone: 2 000 Pa', AMBER) +
    rect(136, 114, 128, 56, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 152, '? cm', RED, 28) +
    lab(200, 208, 'thả sâu nhất mấy cm?', 'max depth in cm?', RED),
    248
  );

  /* figP5 (order): ONLY five empty numbered boxes 1..5 joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed pumps A-D, pure numbers, neutral white rows, NO conclusions */
  var figP6 = (function () {
    var rows = [
      ['A', '12', '28'],
      ['B', '30', '58'],
      ['C', '22', '35'],
      ['D', '15', '47']
    ];
    var s = lab(56, 28, 'Máy', 'Pump', INK) +
      lab(188, 28, 'Ép (kPa)', 'Max (kPa)', BLUE) +
      lab(324, 28, 'Ồn (dB)', 'Noise (dB)', AMBER) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 60 * i;
      s += rect(8, y0, 384, 54, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-pump="' + r[0] + '" data-kpa="' + r[1] + '" data-db="' + r[2] + '"') +
        same(56, y0 + 35, r[0], INK) +
        same(188, y0 + 35, r[1], BLUE) +
        same(324, y0 + 35, r[2], AMBER);
    });
    return card(s + lab(200, 338, 'chọn máy nào hợp hồ sâu?', 'which pump fits deep tank?', BLUE), 376);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    tank(34, 34, 178, 120, { waterOff: 22, stoneOff: 96, bubbles: 'weak', fish: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nghi gì và kiểm sao?', 'suspect what and how?', BLUE),
    248
  );

  var figA2 = card(
    rect(16, 14, 214, 152, '#ffffff', LINE, 2, 10) +
    tank(28, 56, 86, 98, { waterOff: 16, stoneOff: 76, bubbles: 'none', fish: false }) +
    same(71, 44, 'X', BLUE, 22) +
    tank(132, 56, 86, 98, { waterOff: 16, stoneOff: 76, bubbles: 'none', fish: false }) +
    same(175, 44, 'Y', AMBER, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'so X với Y sao cho đúng?', 'how to compare X and Y?', BLUE),
    248
  );

  /* figA3 (open): STRICTLY NEUTRAL grey/slate/light-cyan — tank running + stool beside it, NO hand in water, NO socket! */
  var figA3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(92, 42, 120, 82, '#e2e8f0', LINE, 2.2, 4) +
    rect(94, 58, 116, 64, '#cbd5e1', null, 0, 2) +
    path('M94,58 H210', SLATE, 1.8) +
    /* Small wooden-style neutral stool beside tank */
    rect(34, 112, 42, 10, '#94a3b8', LINE, 1.8, 3) +
    path('M40,122 V152 M70,122 V152', LINE, 2.4) +
    path('M24,154 H222', SLATE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'con nói gì và làm gì?', 'what do you say and do?', RED),
    248
  );

  var altPumpStone = q('Bên trái là hồ cá có máy sủi xanh đậm trên kệ, ống cam nối xuống viên đá xám; bên phải là phóng to lỗ viên đá có bọt khí đi ra.',
    'Left: aquarium with dark-blue pump on shelf, orange tube to grey stone; right: close-up of stone pores releasing bubbles.');
  var altDepthPress = q('Bên trái viên đá ở nông có mũi tên nước ép ngắn và nhiều bọt; bên phải viên đá ở sâu có mũi tên nước ép dài và rất ít bọt.',
    'Left: shallow stone with short water-pressure arrow and many bubbles; right: deep stone with long arrow and few bubbles.');
  var altFormula = q('Công thức áp suất chất lỏng p = d × h với d khoảng 10 000 N/m³.',
    'Liquid pressure formula p = d × h with d about 10 000 N/m³.');
  var altRise = q('Hồ cá có viên đá bọt ở dưới và mũi tên xanh lá chỉ thẳng lên cho thấy bọt khí nhẹ nổi lên mặt nước.',
    'Aquarium with air stone below and green upward arrow showing light air bubbles rising to the surface.');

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
    id: 'p8-air-stone',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất chất lỏng: thả viên đá bọt hồ cá sâu quá, sao bọt lại yếu hẳn?',
      'Extension on Liquid pressure: why do aquarium air-stone bubbles weaken when placed too deep?'),
    terms: [
      q('áp suất chất lỏng', 'liquid pressure'),
      q('độ sâu', 'depth'),
      q('trọng lượng riêng', 'specific weight'),
      q('áp suất', 'pressure'),
      q('lực đẩy của nước', 'upward push of water'),
      q('pascal (Pa)', 'pascal (Pa)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Xuân chuyên lý', verified: '2027-01-01', title: q('Chai ba lỗ: nước càng sâu ép càng mạnh', 'A bottle with three holes: deeper water pushes harder (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=sdYrBWAXrIQ' },
      { kind: 'video', lang: 'en', source: 'Innehagen', verified: '2027-01-01', title: q('Van chặn nước chảy ngược về máy sủi (tiếng Anh, chỉ xem)', 'Air pump check valves: do you need them? (watch only)'), url: 'https://www.youtube.com/watch?v=74w4tI_XknE' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà cậu mới xây hồ cá ngoài sân, sâu hơn 1 m. Cậu đem máy sủi nhỏ của hồ kiếng cũ ra xài: ở hồ kiếng bọt ra ào ào, mà thả viên đá xuống đáy hồ mới thì chỉ còn vài bọt lèo tèo; kéo lên gần mặt nước thì bọt mạnh lại.',
          'Your uncle built an outdoor fish pond over 1 m deep and used the small bubbler from his old glass tank. Bubbles poured out in the tank, shrank to a trickle at the pond bottom, and grew strong again near the surface.'),
        prompt: q('Theo con, vì sao cùng cái máy đó mà thả viên đá sâu quá thì bọt lại yếu hẳn?',
          'Why do bubbles from the very same pump weaken sharply when the air stone sits too deep?'),
        figure: { svg: figHook, alt: q('Bên trái là hồ nông có máy sủi trên kệ, ống cam xuống viên đá gần mặt nước sủi nhiều bọt; mũi tên chỉ sang hồ sâu có viên đá dưới đáy chỉ ra vài bọt nhỏ.',
          'Left: shallow tank with pump on shelf, orange tube to shallow stone making many bubbles; arrow points right to deep tank with stone near bottom making few bubbles.') },
        options: [
          { text: q('Nước ở dưới đáy hồ ngoài sân lạnh hơn mặt nước nên làm máy sủi bị yếu dần đi', 'Water at the bottom of an outdoor pond is colder, making the pump run weaker') },
          { text: q('Nước càng sâu ép càng mạnh nên máy sủi khó đẩy khí ra khỏi viên đá', 'Deeper water presses harder, making it harder for the pump to push air out') },
          { text: q('Không khí trong ống phải đi đường dài nên mất sức trước khi xuống đáy', 'Air loses strength travelling down the tube before reaching the bottom') }
        ],
        answer: 1,
        reveal: q('Ở dưới sâu, nước ép vô lỗ viên đá mạnh hơn nhiều. Muốn có bọt, khí trong ống phải ép mạnh hơn nước ở chỗ viên đá. Sức ép của máy có hạn nên thả càng sâu khí ra càng ít. Kéo viên đá lên nông thì nước ép yếu đi, bọt lại mạnh.',
          'Deep down, water presses much harder on the stone pores. For bubbles to exit, air in the tube must press harder than water there. Because the pump push is limited, deeper water means fewer bubbles; lifting the stone makes them strong again.')
      },
      explore: {
        intro: q('Hồ mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The model tank and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'p8-air-stone/lab',
        tasks: [
          { id: 'p8sd-t1', auto: true, text: q('Mở Bọt mạnh hay yếu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker bubbles? Get 4 cases right on the first guess.') },
          { id: 'p8sd-t2', auto: true, text: q('Mở Đang nói tới cái nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which one is this about? Get 4 cases right on the first guess.') },
          { id: 'p8sd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm bọt yếu đi, mạnh lên hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make bubbles weaker, stronger, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao thả viên đá càng sâu thì bọt càng yếu?', 'Why do bubbles weaken when the stone sits deeper?'),
            items: [
              { svg: figPumpStone, alt: altPumpStone,
                text: q('Máy sủi ép khí vô ống tới viên đá đầy lỗ nhỏ; muốn ra, khí phải đẩy được nước ở lỗ.', 'The pump pushes air through the tube to a porous stone; to exit, air must push water back.') },
              { svg: figDepthPress, alt: altDepthPress,
                text: q('Nước càng sâu thì **áp suất chất lỏng** càng lớn, ép vô các lỗ viên đá càng mạnh.', 'Deeper water has higher **liquid pressure**, pressing much harder on the air-stone pores.') },
              { svg: figFormula, alt: altFormula,
                text: q('Tính bằng p = d × h, với **trọng lượng riêng** nước d ≈ 10 000 N/m³ và **độ sâu** h.', 'Use p = d × h, with water **specific weight** d ≈ 10 000 N/m³ and **depth** h.') },
              { svg: figRise, alt: altRise,
                text: q('Khi ra khỏi lỗ, bọt nhẹ hơn nước nên được **lực đẩy của nước** đẩy nổi lên mặt thoáng.', 'Once free, bubbles are lighter than water so the **upward push of water** lifts them up.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bọt yếu là máy sắp hư? Không hẳn: kéo viên đá lên gần mặt nước mà bọt mạnh lại thì máy vẫn tốt.', 'Weak bubbles mean a broken pump? Not always: if lifting the stone makes bubbles strong again, the pump works.') },
          {
            type: 'check',
            question: mc('p8sd-c1', 'explain',
              q('Giả sử một máy nối ống hai nhánh tới hai viên đá giống nhau: X sâu 20 cm, Y sâu 80 cm. Bọt ra hết ở X, Y hầu như không. Vì sao?',
                'Suppose one pump splits into two tubes with identical stones: X at 20 cm deep, Y at 80 cm deep. Bubbles all exit X, almost none at Y. Why?'),
              [
                [q('Khí nhẹ hơn nước nên luôn đi lên, không chịu chạy xuống nhánh Y sâu hơn', 'Air is lighter than water so it always goes up and refuses to travel down branch Y'),
                  q('Nếu chỉ có một mình viên Y ở độ sâu 80 cm, máy đủ mạnh có đẩy khí xuống dưới được không?', 'If stone Y sat alone at 80 cm with a strong pump, could air be pushed down to it?')],
                [q('Nhánh Y dài hơn nhánh X nhiều nên khí chưa kịp đi tới viên đá Y', 'Branch Y is longer than branch X so air has not had time to reach stone Y'),
                  q('Bật máy chạy suốt nhiều phút mà viên Y vẫn không ra bọt: vậy có phải do khí đi chưa kịp không?', 'Even after running for minutes, Y still has no bubbles—is travel time really the reason?')],
                [q('Nước ở X ép yếu hơn nên khí thoát hết ở X, không đủ sức thắng nước ở Y', 'Water at X presses less so air exits there, leaving too little pressure to beat water at Y'),
                  q('Ở độ sâu 20 cm nước ép yếu hơn nhiều so với 80 cm nên khí thoát hết ở viên X, áp suất trong ống không lên đủ để thắng nước ở Y.', 'Water at 20 cm presses far less than at 80 cm, so air escapes at X and tube pressure never builds enough to beat water at Y.'), true],
                [q('Nước ở độ sâu 80 cm lạnh hơn hẳn mặt nước nên giữ chặt bọt khí lại dưới đáy', 'Water at 80 cm is much colder than surface water so it holds bubbles down at the bottom'),
                  q('Trong cùng một hồ cá nhỏ, nhiệt độ ở 20 cm và 80 cm khác nhau tới mức ngăn hết bọt khí sao?', 'In one small fish tank, does temperature differ enough between 20 cm and 80 cm to stop bubbles?')]
              ],
              q('Nước ở viên X (20 cm) ép yếu hơn hẳn ở viên Y (80 cm). Khí thoát hết qua chỗ dễ hơn là viên X, nên áp suất trong ống không lên đủ để thắng nước ở viên Y.',
                'Water at stone X (20 cm) presses far less than at Y (80 cm). Air escapes through the easier outlet X, so pressure in the tube never rises enough to push past water at Y.'),
              { svg: figC1, alt: q('Hồ cá có ống cam chia hai nhánh tới viên đá X ở nông và viên đá Y ở sâu, bên phải là khung dấu hỏi.', 'Tank with an orange split tube to shallow stone X and deep stone Y, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Sức ép có hạn của máy và cách tính áp suất', 'The pump’s pressure limit and how pressure is measured'),
            items: [
              { svg: figPumpStone, alt: altPumpStone,
                text: q('**Áp suất** khí trong ống phải lớn hơn nước ở viên đá; đơn vị là **pascal (Pa)**.', 'Air **pressure** in the tube must exceed water pressure at the stone; the unit is **pascal (Pa)**.') },
              { svg: figDepthPress, alt: altDepthPress,
                text: q('Sức ép của máy có hạn nên thả càng sâu khí ra càng ít; sâu quá thì ngừng.', 'A pump’s push is limited, so deeper water means less air exits; too deep, it stops.') },
              { svg: figFormula, alt: altFormula,
                text: q('Các số áp suất ở đây tính phần hơn áp suất không khí.', 'All pressure numbers here count the amount above room air pressure.') }
            ]
          },
          { type: 'figure', svg: figRealNum, alt: q('Khung số thật có nguồn: máy sủi nhỏ ép được chừng 10 000 tới 14 000 Pa cho độ sâu 1 tới 1,4 m; hãng dặn đặt máy cao hơn mặt nước ít nhất 30 cm để giữ an toàn.', 'Sourced real numbers: small pumps push 10 000 to 14 000 Pa for 1 to 1.4 m depth; makers advise placing the pump at least 30 cm above water for safety.') },
          { type: 'callout', kind: 'myth', text: q('Hồ sâu thì không khí trong ống tự rơi xuống đáy dễ hơn? Không: nước dưới sâu ép mạnh hơn nên khí khó ra hơn.', 'Does air in the tube fall down more easily in a deep pond? No: deeper water presses harder so air exits less easily.') },
          {
            type: 'check',
            question: mc('p8sd-c2', 'real-world',
              q('Giả sử nhóm kĩ thuật muốn biết bọt yếu đi có đúng là do độ sâu không. Cách thử nào chắc nhất?',
                'Suppose technicians want to check whether weaker bubbles are truly caused by depth. Which test is clearest?'),
              [
                [q('Cùng máy, ống và viên đá, lần lượt thả ở 20, 40, 60, 80 cm, đo khí trong 1 phút, 5 lần', 'Same pump, tube and stone at 20, 40, 60, 80 cm, measuring 1 min air output 5 times each'),
                  q('Giữ nguyên máy, ống, viên đá và chỉ đổi độ sâu ở 4 mức lặp 5 lần cho kết quả rõ ràng nhất.', 'Keeping pump, tube and stone fixed while testing 4 depths 5 times each isolates depth cleanly.'), true],
                [q('Chỉ thả viên đá ở đúng một mức sâu 80 cm rồi đo lượng khí ra trong 1 phút lặp lại 5 lần', 'Place the stone at only one depth of 80 cm and measure 1 min air output 5 times'),
                  q('Chỉ đo ở một độ sâu 80 cm mà không so với các độ sâu nông hơn thì sao thấy bọt đổi theo độ sâu?', 'Measuring at only 80 cm without shallower depths cannot show how bubbles change with depth, right?')],
                [q('Dùng máy lớn thả ở 20 cm và máy nhỏ thả ở 80 cm rồi so lượng bọt của hai hồ', 'Use a large pump at 20 cm depth and a small pump at 80 cm depth, then compare bubbles'),
                  q('Đổi cả cỡ máy lẫn độ sâu thì làm sao biết bọt yếu đi là do độ sâu hay do máy nhỏ hơn?', 'Changing both pump size and depth hides whether depth or the smaller pump made bubbles weaker.')],
                [q('Hỏi vài người bán cá cảnh xem theo kinh nghiệm họ thấy thả sâu bao nhiêu thì bọt hay yếu', 'Ask several aquarium shopkeepers how deep a stone usually sits before bubbles look weak'),
                  q('Lời kể kinh nghiệm có đo trực tiếp lượng khí thay đổi theo từng mức độ sâu khi giữ nguyên máy không?', 'Can shopkeepers’ stories directly measure air output at each depth with the same pump?')]
              ],
              q('Nhóm kĩ thuật cần giữ giống nhau máy, ống và viên đá, chỉ đổi độ sâu ở 20, 40, 60 và 80 cm, mỗi mức đo lượng khí trong 1 phút lặp 5 lần để so công bằng.',
                'Technicians must keep the pump, tube and stone identical while changing only depth across 20, 40, 60 and 80 cm, measuring 1 min air output 5 times at each depth.'),
              { svg: figC2, alt: q('Hồ cá có một viên đá bọt bên trong, bên phải là khung dấu hỏi.', 'Fish tank with an air stone inside, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Máy còn cắm điện thì không thò tay vô hồ. Có người bị điện giật: đừng chạm vô, kêu người lớn ngắt điện, gọi 115 hoặc 113.', 'Never put hands in the tank while the pump is plugged in. For electric shock: do not touch, get an adult to cut power, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung hồ tóm tắt: viên đá ở nông bọt mạnh và ở sâu bọt yếu, cùng công thức p = d × h và nhắc an toàn điện nước.', 'Two summary tanks: shallow stone strong bubbles and deep stone weak bubbles, with p = d × h and electrical safety reminder.') },
        keyPoints: [
          { svg: figDepthPress, alt: altDepthPress, text: q('Nước càng sâu áp suất chất lỏng càng lớn: p = d × h.', 'Deeper water brings greater liquid pressure: p = d × h.') },
          { svg: figPumpStone, alt: altPumpStone, text: q('Áp suất khí thắng nước ở viên đá thì bọt mới ra.', 'Air pressure must beat water pressure at the stone for bubbles.') },
          { svg: figRise, alt: altRise, text: q('Ra khỏi đá, bọt khí nhẹ nên được nước đẩy nổi lên.', 'Once free of the stone, light air bubbles rise to the surface.') },
          { svg: figFormula, alt: altFormula, text: q('Máy còn cắm điện thì không được thò tay vô hồ cá.', 'Never put your hand in an aquarium while the pump is plugged in.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Mở rộng bài Áp suất chất lỏng: nước càng sâu ép càng mạnh theo công thức p = d × h.', 'Extends Liquid pressure: deeper water presses harder following p = d × h.') },
          { lesson: 'p8-buoyancy', note: q('Nối với bài Lực đẩy Archimedes: khi thoát khỏi viên đá, bọt khí nhẹ hơn nước nên nổi lên.', 'Links to Buoyancy: once free from the stone, air bubbles are lighter than water so they rise.') }
        ]
      },
      practice: {
        questions: [
          mc('p8sd-p1', 'connect',
            q('Nối với bài Áp suất chất lỏng: càng xuống sâu, nước ép càng mạnh. Chuyện nào dưới đây cũng cùng lí do đó?',
              'Link to Liquid pressure: the deeper you go, the harder water presses. Which everyday fact shares this same reason?'),
            [
              [q('Muỗng đường khuấy trong ly nước nóng tan mau hơn trong ly nước nguội', 'A spoon of sugar stirred into hot water dissolves faster than in cold water'),
                q('Đường tan mau hơn trong nước nóng liên quan tới nhiệt độ hay tới độ sâu của nước?', 'Does sugar dissolving faster in hot water depend on temperature or water depth?')],
              [q('Người thợ lặn xuống càng sâu thì càng thấy nước ép mạnh vô hai bên tai', 'The deeper a diver swims, the harder water presses on both ears'),
                q('Giống viên đá bọt ở sâu, càng lặn sâu áp suất chất lỏng càng lớn nên nước ép mạnh vô tai thợ lặn.', 'Just like a deep air stone, liquid pressure grows with depth so water presses harder on a diver’s ears.'), true],
              [q('Thả vô thau nước, miếng xốp nổi lên mặt nước còn viên sỏi chìm xuống đáy', 'Dropped into a basin, a foam piece floats on top while a pebble sinks to the bottom'),
                q('Miếng xốp nổi và viên sỏi chìm phụ thuộc trọng lượng riêng của vật hay độ sâu của nước?', 'Do floating foam and sinking pebbles depend on object specific weight or water depth?')],
              [q('Ly nước đặt ngoài trời nắng vài ngày thì mực nước trong ly cạn dần đi', 'A glass of water left in the sun for days slowly drops in level'),
                q('Nước trong ly cạn dần ngoài nắng là do bay hơi hay do áp suất nước ở sâu lớn?', 'Does water in a sunny glass drop from evaporation or from deep water pressure?')]
            ],
            q('Thợ lặn xuống càng sâu thì áp suất chất lỏng càng lớn nên cảm thấy nước ép mạnh vô tai, cùng lí do khiến bọt ở viên đá sâu khó ra hơn.',
              'Liquid pressure grows with depth, pressing harder on a diver’s ears—the same reason bubbles struggle to exit a deep air stone.'),
            { svg: figP1, alt: q('Cột nước xanh nhạt có ba mũi tên áp suất dài dần từ trên xuống dưới, bên phải là khung dấu hỏi.', 'Light-blue water column with three pressure arrows growing longer downward, beside a question mark box.') }),
          mc('p8sd-p2', 'find-error',
            q('Giả sử viên đá nằm ở độ sâu 40 cm, còn ống khí dài 2,5 m phần lớn cuộn trên kệ. Phúc nói: “Khí phải thắng nước sâu 2,5 m vì ống dài 2,5 m.” Phúc sai ở đâu?',
              'Suppose the stone sits 40 cm deep, while a 2.5 m air tube sits mostly coiled on a shelf. Phuc says: “Air must beat 2.5 m of water since the tube is 2.5 m long.” Where is Phuc wrong?'),
            [
              [q('Ống khí bằng nhựa mềm nên phần cuộn lại tự tăng thêm áp suất cho máy sủi', 'The soft plastic tube coils boost the pump’s air pressure on their own'),
                q('Ống chỉ nằm cuộn yên trên kệ thì lấy gì ép thêm cho khí?', 'The tube just lies coiled on the shelf. What could push the air harder?')],
              [q('Chỉ cần cộng 40 cm với 2,5 m thành 290 cm mới ra đúng độ sâu của viên đá bọt', 'You must add 40 cm and 2.5 m to get 290 cm as the real depth of the stone'),
                q('Nếu cuộn thêm 10 m ống trên kệ thì nước ở viên đá có ép mạnh hơn không?', 'If 10 m more tube were coiled on the shelf, would water at the stone press harder?')],
              [q('Chỉ phần ống nằm trong hồ mới tính, nên lấy một nửa ống là 1,25 m nước', 'Only the tube inside the tank counts, so take half of its length, 1.25 m of water'),
                q('Đề có nói một nửa ống nằm trong nước không? Con đọc lại các số trong đề.', 'Does the question say half the tube is under water? Read its numbers again.')], 
              [q('Chỉ tính độ sâu từ mặt nước tới viên đá là 40 cm; ống trên kệ không ngập nước', 'Only vertical depth (40 cm) counts; coiled tube on the shelf is not underwater'),
                q('Áp suất nước ở viên đá chỉ phụ thuộc độ sâu thẳng đứng 40 cm từ mặt nước, không tính phần ống cuộn ngoài hồ.', 'Water pressure at the stone depends only on the 40 cm vertical depth from the surface, not tubing coiled outside.'), true]
            ],
            q('Áp suất nước chỉ tính theo độ sâu thẳng đứng từ mặt nước tới viên đá là 40 cm. Phần ống cuộn trên kệ nằm ngoài không khí nên không có nước ép.',
              'Water pressure depends only on vertical depth from the surface to the stone (40 cm). The tube coiled on the shelf is in air, not under water.'),
            { svg: figP2, alt: q('Máy sủi và cuộn ống cam dài đặt trên kệ bên trái, nối sang hồ cá có viên đá sâu 40 cm bên phải, kèm khung dấu hỏi.', 'Pump and coiled orange tube on left shelf feeding a tank with a stone 40 cm deep, beside a question mark box.') }),
          mc('p8sd-p3', 'what-if',
            q('Giả sử máy sủi đặt dưới gầm hồ, thấp hơn mặt nước, và ống khí không gắn van chặn. Lúc cúp điện thì chuyện gì dễ xảy ra?',
              'Suppose the bubbler sits under the tank, below the water surface, with no check valve on the tube. What is likely when the power goes out?'),
            [
              [q('Không còn khí ép, nước vô ống và có thể theo ống chảy ngược xuống máy sủi', 'With no air pushing, water enters the tube and may flow back down into the pump'),
                q('Khi máy ngừng chạy, không còn khí ép giữ lại nên nước vô ống và chảy ngược xuống nơi đặt máy thấp hơn mặt nước.', 'When the pump stops, no air pressure holds water back, so water enters the tube and flows back down to the lower pump.'), true],
              [q('Bọt khí vẫn tự nổi ra đều từ viên đá suốt nhiều giờ nhờ lượng khí còn sẵn trong máy', 'Bubbles keep streaming from the stone for hours using leftover air stored in the pump'),
                q('Máy ngừng rồi thì còn gì đẩy khí ra tiếp suốt mấy giờ?', 'Once the pump stops, what would keep pushing air out for hours?')],
              [q('Viên đá bọt tự nổi lên mặt nước vì không còn luồng khí trong ống giữ nó dưới đáy', 'The air stone floats up to the surface because airflow no longer holds it down'),
                q('Viên đá bọt nặng hơn nước nên nằm dưới đáy nhờ trọng lượng của nó hay nhờ luồng khí?', 'Does the heavy air stone stay at the bottom because of its weight or because of airflow?')],
              [q('Nước đứng yên ngoài viên đá vì các lỗ nhỏ quá, nước không chui vô được', 'Water stays outside the stone because the pores are too tiny for water to enter'),
                q('Khí chui ra được qua mấy lỗ đó. Vậy nước có chui vô được không?', 'Air can get out through those pores. So could water get in?')]
            ],
            q('Khi cúp điện, máy không còn ép khí nữa. Nước trong hồ ép vô lỗ viên đá, tràn vô ống và có thể chảy ngược xuống chiếc máy đặt thấp hơn mặt nước.',
              'When power cuts, the pump stops pushing air. Tank water pushes into the stone and tube, and can flow backward down into the pump sitting below water level.'),
            { svg: figP3, alt: q('Hồ cá đặt trên kệ cao và máy sủi xanh đậm đặt dưới gầm thấp hơn mặt nước, nối bằng ống cam không có van, bên phải là khung dấu hỏi.', 'Tank on upper shelf and dark-blue pump sitting lower underneath, joined by an orange tube without a valve, beside a question mark box.') }),
          {
            id: 'p8sd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử máy ép khí tối đa 14 000 Pa. Khí cần 2 000 Pa để qua lỗ viên đá, phần còn lại thắng áp suất nước (d = 10 000 N/m³). Viên đá thả sâu nhất bao nhiêu cm?',
              'Suppose a pump pushes at most 14 000 Pa. Air needs 2 000 Pa to pass the stone pores, leaving the rest to beat water pressure (d = 10 000 N/m³). Max stone depth in cm?'),
            figure: { svg: figP4, alt: q('Hai ô dữ kiện giả sử: máy ép 14 000 Pa và lỗ đá tốn 2 000 Pa, cùng ô dấu hỏi cm.', 'Two supposed data tiles: 14 000 Pa pump and 2 000 Pa stone, plus a question mark in cm.') },
            answer: 120, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 1.2, feedback: q('Số này đang tính theo đơn vị nào? Đề hỏi đơn vị gì?', 'Which unit is this number in? Which unit does the question ask for?') },
              { value: 140, feedback: q('Máy có dùng hết sức ép để thắng nước không, hay còn phải lo chỗ nào nữa?', 'Does the pump use all its pressure against water, or is some needed elsewhere?') },
              { value: 20, feedback: q('Con đang tính với phần khí chui qua lỗ viên đá. Phần nào mới dùng để thắng nước?', 'You used the part for getting through the pores. Which part is left to beat the water?') }
            ],
            wrongFeedback: q('Trong sức ép của máy, phần nào lo cho viên đá, phần nào lo cho nước?', 'Of the pump pressure, which part deals with the stone and which with the water?'),
            hint: q('Còn bao nhiêu Pa để thắng nước? Công thức p = d × h giúp con tìm gì?', 'How many Pa are left to beat the water? What can p = d × h help you find?'),
            explain: q('Phần áp suất để thắng nước là 14 000 − 2 000 = 12 000 Pa. Độ sâu lớn nhất h = 12 000 : 10 000 = 1,2 m = 120 cm.',
              'Pressure left to beat water: 14 000 − 2 000 = 12 000 Pa. Max depth h = 12 000 / 10 000 = 1.2 m = 120 cm.')
          },
          {
            id: 'p8sd-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự từ lúc không khí còn ngoài phòng cho tới khi bọt lên tới mặt nước.',
              'Put these five stages in the right order from room air outside until bubbles reach the water surface.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Máy hút không khí trong phòng', 'The pump draws in room air') },
              { text: q('Máy ép khí vô ống', 'The pump squeezes air into the tube') },
              { text: q('Khí đẩy phần nước nằm trong ống xuống', 'Air pushes water sitting in the tube down') },
              { text: q('Khí chui qua lỗ nhỏ của viên đá', 'Air passes through tiny stone pores') },
              { text: q('Bọt khí nổi lên mặt nước', 'Air bubbles rise to the water surface') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Con lần theo đường đi của luồng không khí từ ngoài máy, dọc theo ống, qua viên đá rồi ra nước.', 'Trace the air path from outside the pump, down the tube, through the stone and into the water.'),
            explain: q('Máy hút không khí trong phòng rồi ép vô ống; khí đẩy nước trong ống xuống, chui qua lỗ nhỏ viên đá rồi tạo bọt nổi lên mặt nước.',
              'The pump draws in room air and squeezes it into the tube; air pushes tube water down, passes through tiny stone pores, and rises as bubbles to the surface.')
          },
          mc('p8sd-p6', 'real-world',
            q('Bảng ghi bốn máy sủi giả sử (ép 12 tới 30 kPa, ồn 28 tới 58 dB). Hồ sâu cần máy ép ít nhất 18 kPa và ồn không quá 40 dB. Chọn máy nào?',
              'The table lists four supposed pumps (12 to 30 kPa, 28 to 58 dB). A deep pond needs at least 18 kPa and at most 40 dB noise. Which pump fits?'),
            [
              [q('Máy A, vì tiếng ồn chỉ 28 dB là êm nhất trong bảng', 'Pump A, since 28 dB is the quietest noise in the table'),
                q('Máy A rất êm (28 dB), nhưng áp suất ép 12 kPa có đạt mức ít nhất 18 kPa không?', 'Pump A is quiet (28 dB), yet does 12 kPa reach the 18 kPa minimum?')],
              [q('Máy B, vì áp suất ép tới 30 kPa là mạnh nhất bảng', 'Pump B, since 30 kPa is the strongest push in the table'),
                q('Máy B ép rất mạnh (30 kPa), nhưng độ ồn 58 dB có vượt quá giới hạn 40 dB không?', 'Pump B pushes hard (30 kPa), yet does 58 dB noise exceed the 40 dB limit?')],
              [q('Máy C, vì ép được 22 kPa và tiếng ồn chỉ 35 dB', 'Pump C, pushing 22 kPa with only 35 dB noise'),
                q('Máy C đạt cả hai yêu cầu: ép 22 kPa không dưới 18 kPa và ồn 35 dB không quá 40 dB.', 'Pump C meets both needs: 22 kPa is at least 18 kPa and 35 dB stays within 40 dB.'), true],
              [q('Máy D, vì ép 15 kPa và ồn 47 dB ở mức vừa', 'Pump D, pushing 15 kPa with mid-range 47 dB noise'),
                q('Con so cả hai số của máy D với mốc ít nhất 18 kPa và không quá 40 dB xem có đạt không?', 'Compare both numbers for Pump D against at least 18 kPa and at most 40 dB.')]
            ],
            q('Máy A ép chỉ 12 kPa (dưới 18 kPa), máy B ồn tới 58 dB (quá 40 dB), máy D không đạt cả hai. Chỉ máy C ép 22 kPa và ồn 35 dB, đạt đủ yêu cầu.',
              'Pump A pushes only 12 kPa (under 18 kPa), Pump B is 58 dB (over 40 dB), and Pump D misses both. Only Pump C hits 22 kPa and 35 dB, meeting both limits.'),
            { svg: figP6, alt: q('Bảng bốn máy sủi giả sử: A 12 kPa và 28 dB, B 30 kPa và 58 dB, C 22 kPa và 35 dB, D 15 kPa và 47 dB.', 'Table of four supposed pumps: A 12 kPa and 28 dB, B 30 kPa and 58 dB, C 22 kPa and 35 dB, D 15 kPa and 47 dB.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về bọt yếu sau vài tháng, so hai loại viên đá và an toàn điện gần hồ cá. Các tình huống đều là giả sử.',
          'Three situations about weaker bubbles after months, comparing two air stones and electrical safety near a tank. All are supposed.'),
        questions: [
          mc('p8sd-a1', 'real-world',
            q('Giả sử viên đá vẫn nằm đúng chỗ cũ, mực nước y như cũ, mà sau 3 tháng bọt yếu dần. Người lớn nghi gì và kiểm thế nào?',
              'Suppose the air stone and water level never moved, yet bubbles weaken after 3 months. What should an adult suspect and test?'),
            [
              [q('Nghi nước hồ ấm lên nên ép mạnh hơn; đo nhiệt độ nước mỗi sáng trong 1 tuần rồi so', 'Suspect warmer water presses harder; measure the water temperature every morning for 1 week'),
                q('Nước ấm lên vài độ thì có nặng thêm nhiều không?', 'If water warms a few degrees, does it get much heavier?')],
              [q('Nghi lỗ đá bị rong bít; rút điện, thử viên mới cùng loại ở đúng độ sâu đó rồi thử lại viên cũ', 'Suspect clogged pores; unplug, test a matching new stone at that depth, then refit the old one'),
                q('Rút điện trước cho an toàn, thay viên mới đúng độ sâu đó rồi thử lại viên cũ giúp kiểm tra ngay nguyên nhân.', 'Unplugging first, testing a new stone at the same depth, then refitting the old one checks clogging safely.'), true],
              [q('Nghi cá lớn lên nên nước ép mạnh hơn; người lớn chuyển bớt cá sang hồ khác rồi coi bọt', 'Suspect bigger fish make water press harder; an adult moves some fish out and watches the bubbles'),
                q('Áp suất nước ở viên đá tính theo gì? Thứ đó có đổi không?', 'What does water pressure at the stone depend on? Has that changed?')],
              [q('Nghi ống khí nằm gần cửa sổ nên khí bị nóng; che ống bằng vải rồi coi bọt thêm 3 ngày nữa', 'Suspect sun from the window heats the air tube; cover it with cloth and watch for 3 days'),
                q('Ống vẫn nằm chỗ đó từ đầu. Sao 3 tháng trước bọt vẫn mạnh?', 'The tube has been there from the start. Why were bubbles strong 3 months ago?')]
            ],
            q('Độ sâu và mực nước không đổi mà bọt yếu dần thì nghi lỗ viên đá bị rong và cặn bít. Người lớn rút điện, thay viên đá mới cùng loại ở đúng độ sâu đó để coi bọt, rồi gắn viên cũ lại coi có yếu lại không.',
              'With depth unchanged, weakening bubbles point to algae and mineral buildup clogging the stone. An adult unplugs power, tests a matching new stone at the same depth, then refits the old one to confirm.'),
            { svg: figA1, alt: q('Hồ cá có viên đá nằm nguyên độ sâu cũ nhưng bọt ra yếu hẳn, bên phải là khung dấu hỏi.', 'Fish tank with the stone at its usual depth yet bubbles coming out weak, beside a question mark box.') }),
          mc('p8sd-a2', 'real-world',
            q('Giả sử hãng muốn biết viên đá loại X hay loại Y cho khí ra dễ hơn. Cách so sánh nào công bằng nhất?',
              'Suppose a maker wants to know whether air stone X or Y lets air pass more easily. Which comparison is fairest?'),
            [
              [q('Thả 5 viên loại X ở độ sâu 30 cm và 5 viên loại Y ở độ sâu 90 cm rồi so lượng bọt', 'Put 5 type X stones at 30 cm depth and 5 type Y stones at 90 cm depth, then compare'),
                q('Thả X ở 30 cm còn Y ở 90 cm thì khác biệt do loại viên đá hay do độ sâu nước khác nhau?', 'Testing X at 30 cm and Y at 90 cm mixes stone type with different water depths, right?')],
              [q('Chỉ thử 5 viên loại X với máy sủi mạnh trong 1 phút rồi nhìn xem bọt ra có nhiều không', 'Test only 5 type X stones with a strong pump for 1 min and see if bubbles look strong'),
                q('Chỉ thử mỗi loại X mà không thử loại Y thì làm sao so sánh được loại nào cho khí ra dễ hơn?', 'Testing only X without testing Y leaves nothing to compare against, right?')],
              [q('Lắp loại X với ống khí mới và máy lớn, còn loại Y với ống cũ và máy nhỏ ở cùng độ sâu 60 cm', 'Run X on a new tube and large pump, and Y on an old tube and small pump at 60 cm'),
                q('Đổi cả cỡ máy lẫn ống khí giữa hai loại thì sao biết loại đá nào thật sự cho khí ra dễ hơn?', 'Changing pump size and tubing between X and Y hides which stone really lets air out more easily.')],
              [q('Cùng máy, cùng ống, cùng độ sâu 60 cm, viên cùng cỡ, mỗi loại 5 viên mới, đo lượng khí trong 1 phút', 'Same pump, tube and 60 cm depth, same-size stones, 5 new of each, measure 1 min air output'),
                q('Giữ giống nhau máy, ống, độ sâu 60 cm, cỡ viên và đo 5 viên mới mỗi loại giúp so X với Y công bằng.', 'Matching pump, tube, 60 cm depth, stone size and 5 new stones each compares X and Y fairly.'), true]
            ],
            q('Để so công bằng, phải dùng cùng máy, cùng ống, cùng độ sâu 60 cm, viên đá cùng cỡ, thử mỗi loại 5 viên mới và đo lượng khí ra trong 1 phút.',
              'A fair test uses the same pump, tube, 60 cm depth and stone size across 5 new stones of each type, measuring 1 min air output.'),
            { svg: figA2, alt: q('Hai hồ thử giống nhau đặt cạnh nhau cho viên đá loại X và loại Y, bên phải là khung dấu hỏi.', 'Two identical test tanks side by side for stone types X and Y, beside a question mark box.') }),
          {
            id: 'p8sd-a3', type: 'open', kind: 'explain',
            prompt: q('Hồ cá đang chạy máy sủi, em nhỏ bắc ghế tính thò tay vô nước lấy món đồ chơi. Con nói gì và làm gì?',
              'The aquarium bubbler is running and a young child climbs a stool to reach into the water for a toy. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ hồ cá xám đặt cạnh một chiếc ghế đẩu nhỏ, không có tay người trong nước và không có ổ điện, kèm khung dấu hỏi.', 'Neutral frame of a grey fish tank beside a small stool, no hand in water and no power socket, beside a question mark box.') },
            points: [
              q('Kêu em nhỏ dừng lại và bước xuống khỏi ghế ngay lập tức.', 'Tell the young child to stop and step down off the stool right away.'),
              q('Nói cho em biết máy đang cắm điện, nước với điện rất nguy hiểm.', 'Explain that the pump is plugged in and mixing water with power is dangerous.'),
              q('Nhờ người lớn rút điện máy trước rồi lấy món đồ chơi giùm.', 'Ask an adult to unplug the pump first and take the toy out.')
            ],
            model: q('Em ơi dừng lại, bước xuống ghế liền đi! Máy sủi đang cắm điện, thò tay vô nước dễ bị điện giật, nguy hiểm lắm. Đợi mình kêu người lớn rút điện ra rồi lấy đồ chơi giùm em nha.', 'Stop and step down from the chair right now! The bubbler is plugged in, and putting your hand in the water could give you an electric shock. Wait while I get an adult to unplug it and take the toy out for you.'),
            explain: q('Câu trả lời tốt gồm đủ ý: kêu em dừng và bước xuống ghế ngay, giải thích máy đang cắm điện nên nước với điện rất nguy hiểm, và nhờ người lớn rút điện trước rồi lấy giùm.',
              'A strong answer covers all points: stop the child and have them step down at once, explain the tank is plugged in and water plus electricity is dangerous, and ask an adult to unplug it before retrieving the toy.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (KHÔNG đụng hồ cá, KHÔNG dùng điện): lấy chai hay bình cao chừng 25 cm đổ đầy nước sạch, đặt trong thau. Dùng ống hút của riêng con, đánh dấu 5, 10 và 20 cm từ đầu dưới; nhúng tới từng vạch rồi thổi thiệt nhẹ cho ra bọt (chỉ thổi, KHÔNG hút); chấm điểm khó thổi từ 1 tới 5; mỗi vạch 2 lần, nghỉ giữa các lần; kẻ bảng; viết 2 câu: vạch nào khó ra bọt nhất, và vì sao.',
          'At-home task (NO aquarium, NO electricity): fill a 25 cm tall bottle or jar with clean water inside a basin. On your own straw, mark 5, 10 and 20 cm from the bottom end; dip to each mark and blow gently for bubbles (blow ONLY, never suck); rate effort from 1 to 5; do each mark 2 times with rests; make a table; write 2 sentences: which mark was hardest to bubble, and why.')
      },
      review: {
        cards: [
          { id: 'p8sd-r1', front: q('Vì sao thả viên đá bọt xuống sâu thì bọt ra yếu hẳn?', 'Why do bubbles weaken sharply when an air stone sits deep?'),
            back: q('Nước càng sâu thì áp suất chất lỏng càng lớn, ép mạnh vô lỗ viên đá. Sức ép của máy có hạn nên thả càng sâu khí ra càng ít; sâu quá mức đó thì khí không ra nữa.', 'Deeper water brings greater liquid pressure pressing on the stone pores. Since the pump’s push is limited, less air exits deeper down, and past its limit none exits.') },
          { id: 'p8sd-r2', front: q('Công thức tính áp suất chất lỏng theo độ sâu là gì?', 'What formula gives liquid pressure at a given depth?'),
            back: q('p = d × h, trong đó d là trọng lượng riêng của chất lỏng (nước chừng 10 000 N/m³), h là độ sâu tính theo mét và p đo bằng pascal (Pa).', 'p = d × h, where d is liquid specific weight (about 10 000 N/m³ for water), h is depth in metres, and p is in pascals (Pa).') },
          { id: 'p8sd-r3', front: q('Điều kiện để bọt khí thoát ra khỏi viên đá bọt và vì sao bọt nổi lên?', 'When do bubbles exit an air stone, and why do they rise?'),
            back: q('Áp suất khí trong ống phải lớn hơn áp suất nước ở chỗ viên đá thì bọt mới ra được. Ra khỏi lỗ, bọt khí nhẹ hơn nước nên được lực đẩy của nước đẩy nổi lên mặt.', 'Air pressure in the tube must beat water pressure at the stone for bubbles to exit. Once free, air bubbles are lighter than water so the upward push lifts them up.') },
          { id: 'p8sd-r4', front: q('Các số áp suất của máy sủi và của nước trong bài được tính thế nào?', 'How are pump and water pressure numbers counted in this lesson?'),
            back: q('Các số áp suất ở đây tính phần hơn áp suất không khí. Ví dụ máy sủi nhỏ ép được chừng 10 000 tới 14 000 Pa, đủ cho độ sâu 1 tới 1,4 m.', 'All pressure numbers here count the amount above room air pressure. For example, small pumps push about 10 000 to 14 000 Pa, enough for 1 to 1.4 m depth.') },
          { id: 'p8sd-r5', front: q('Cần nhớ quy tắc an toàn điện nước nào quanh hồ cá đang chạy máy sủi?', 'What electrical safety rule must you follow around a running aquarium?'),
            back: q('Máy còn cắm điện thì không thò tay vô hồ. Có người bị điện giật: đừng chạm vô, kêu người lớn ngắt điện, gọi 115 hoặc 113.', 'Never put hands in the tank while the pump is plugged in. For electric shock: do not touch, get an adult to cut power, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

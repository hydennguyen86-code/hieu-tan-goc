/* Lesson: p8-water-clock — Đồng hồ nước: sao bình càng cạn, giờ càng trôi chậm? / Water clocks: why does time crawl as the pot runs low?:
 * áp suất ở lỗ đáy bình phụ thuộc độ sâu cột nước, không phụ thuộc độ rộng hay tổng lượng nước; bình thẳng đứng
 * cạn dần làm tốc độ nước ra chậm dần; hai cách khắc phục của người xưa (bình loe miệng như đồng hồ Karnak và
 * giữ mực nước bình trên cố định bằng ống tràn); chén đồng thủng đáy ở Đàng Ngoài và nghĩa gốc chữ "đồng hồ";
 * ảnh hưởng của trời lạnh và cặn bẩn; tính khoảng cách vạch giờ và đọc bảng thử (bài mở rộng phần Áp suất chất lỏng, KHTN 8).
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Đại học Oxford, Cabinet, https://www.cabinet.ox.ac.uk/water-clocks [trích]:
 *   mực nước hạ thì áp suất và tốc độ chảy giảm; giữ bình trên luôn đầy cho phần thừa tràn đi thì chảy đều; nhiệt độ ảnh hưởng.
 * - Bảo tàng Đồng hồ, Horology Atlas, https://atlas.watchmuseum.org/academy/how-a-water-clock-works [trích]:
 *   bình loe miệng chỉ chữa được một phần; nước lạnh sánh hơn; cặn làm hẹp lỗ.
 * - Schomberg 2018, The Karnak Clepsydra, https://doi.org/10.17171/3-53-12 [trích]:
 *   đồng hồ Karnak hình nón cụt; bình trụ không hợp vì áp suất giảm khi mực nước hạ.
 * - Illustrated Physics, https://www.illustrated-physics.com/essays/the-vessel-whose-level-falls-evenly/ [trích]:
 *   Karnak khoảng 1400 trước Công nguyên; bình loe chạy đều hơn nhiều nhưng chưa đều hẳn.
 * - MacTutor, Đại học St Andrews, https://mathshistory.st-andrews.ac.uk/HistTopics/Water_clocks/ [trích]:
 *   ống tràn giữ mực nước không đổi.
 * - VUSTA 21/02/2011, https://vusta.vn/sac-dien-thoi-gian-viet-p71106.html [trích]:
 *   đồng hồ nước thời Lý, Trần, Lê; lời kể của Tavernier về chén đồng thủng đáy và kẻng báo giờ ở Đàng Ngoài.
 * - Thanh Niên 06/09/2025, https://thanhnien.vn/lat-leo-chu-nghia-vi-sao-goi-la-dong-ho-185250905222127085.htm [trích]:
 *   nghĩa gốc chữ "đồng hồ".
 * - An ninh Thủ đô 05/05/2019, https://anninhthudo.vn/cau-chuyen-trong-canh-va-nhung-chiec-dong-ho-cua-thanh-thang-long-post392085.antd [trích]:
 *   Bắc thành dùng gáo đồng chìm để báo canh.
 *
 * Quy ước tính toán: mọi kích thước bình, tốc độ nhỏ giọt, diện tích đáy, bảng thử và tình huống bài tập
 * đều là giả sử (ghi rõ trên màn hình); lấy 1 ml = 1 cm³ và 1 cm = 10 mm. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-water-clock/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    pot = D.pot, bowl = D.bowl, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', BRONZE = '#d97706',
    BRONZE_LIGHT = '#fde68a', ORANGE = '#ea580c', GREY = '#cbd5e1', COLD = '#60a5fa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm³|cm²|cm|mm|ml|m|°C|giọt|phút|giờ|tháng|vạch|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm³|cm²|cm|mm|ml|m|°C|drops|min|hr|hours|hour|months|marks)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }

  /* ---------- hook figure: straight pot with dashed half line + bottom hole + ? ---------- */
  var figHook = card(
    pot(174, 168, 108, 108, 134, 120, { holeW: 8, streamLen: 26, drops: true }) +
    path('M112,108 H236', RED, 2.5, ' stroke-dasharray="6 5"') +
    same(322, 106, '?', RED, 40),
    220
  );

  /* ---------- learning part 1: column pressure, height -> speed, width independent ---------- */
  var figColumn = card(
    pot(196, 160, 104, 104, 124, 104, { holeW: 8, streamLen: 24, streamW: 4 }) +
    go(172, 68, 172, 146, RED, 4) +
    go(196, 68, 196, 146, RED, 4) +
    go(220, 68, 220, 146, RED, 4) +
    lab(200, 218, 'cột nước ép xuống lỗ đáy', 'water column pushes hole', RED),
    252
  );

  var figDepth = card(
    pot(100, 152, 72, 72, 118, 102, { holeW: 8, streamLen: 36, streamW: 6 }) +
    pot(300, 152, 72, 72, 118, 36, { holeW: 8, streamLen: 18, streamW: 2.5 }) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'sâu: ra nhanh', 'deep: faster', BLUE) +
    lab(300, 218, 'nông: ra chậm', 'shallow: slow', RED),
    252
  );

  var figWidth = card(
    pot(106, 154, 122, 122, 114, 78, { holeW: 8, streamLen: 28, streamW: 4 }) +
    pot(300, 154, 52, 52, 114, 78, { holeW: 8, streamLen: 28, streamW: 4 }) +
    path('M24,76 H376', SURF, 2, ' stroke-dasharray="6 4"') +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'bình rộng', 'wide pot', BLUE) +
    lab(300, 218, 'bình hẹp', 'narrow pot', BLUE),
    252
  );

  /* ---------- learning part 2: steady pressure -> steady flow, Karnak flared pot ---------- */
  var figPressureFlow = card(
    pot(100, 152, 72, 72, 116, 96, { holeW: 8, streamLen: 34, streamW: 6 }) +
    go(152, 92, 152, 138, BLUE, 5) +
    pot(300, 152, 72, 72, 116, 52, { holeW: 8, streamLen: 20, streamW: 3 }) +
    go(352, 118, 352, 138, ORANGE, 4) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'ép mạnh', 'high push', BLUE) +
    lab(300, 218, 'ép yếu hơn', 'weaker push', ORANGE),
    252
  );

  var figKarnak = card(
    pot(200, 162, 164, 76, 128, 102, { holeW: 8, streamLen: 22, drops: true, ticks: [24, 49, 75, 102] }) +
    lab(200, 218, 'đồng hồ loe kiểu Karnak', 'Karnak-style flared pot', ORANGE),
    252
  );

  var figFlaredWhy = card(
    pot(100, 156, 126, 62, 116, 98, { holeW: 6, streamLen: 30, streamW: 5 }) +
    pot(300, 156, 126, 62, 116, 36, { holeW: 6, streamLen: 16, streamW: 2.5 }) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'rộng và nhanh', 'wide & fast', BLUE) +
    lab(300, 218, 'hẹp và chậm', 'narrow & slow', GREEN),
    252
  );

  /* ---------- learning part 3: overflow two-vessel clock, sinking bronze bowl, cold & grit ---------- */
  var figOverflow = card(
    path('M176,12 V34', SURF, 5, ' stroke-linecap="round"') +
    pot(188, 92, 84, 84, 62, 44, { holeW: 6, streamLen: 26, drops: true, overflowH: 44, overflowFlow: true }) +
    pot(188, 184, 96, 96, 68, 42, { ticks: [14, 28, 42], tickCol: GREEN }) +
    lab(200, 218, 'ống tràn giữ mực cố định', 'overflow keeps level fixed', GREEN),
    252
  );

  var figBowl = card(
    bowl(200, 178, 184, 118, 0.45, { fillFrac: 0.35 }) +
    go(200, 166, 200, 134, SURF, 4) +
    lab(200, 218, 'chén đồng thủng đáy nổi', 'floating pierced bronze bowl', BRONZE),
    252
  );

  var figColdGrit = card(
    pot(100, 152, 74, 74, 110, 74, { waterCol: COLD, holeW: 6, streamLen: 18, drops: true }) +
    path('M152,58 L168,74 M168,58 L152,74 M160,54 V78 M148,66 H172', BLUE, 2.5, ' stroke-linecap="round"') +
    pot(300, 152, 74, 74, 110, 74, { grit: true, sand: true, holeW: 6, streamLen: 16, drops: true }) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'nước lạnh', 'cold water', BLUE) +
    lab(300, 218, 'cặn hẹp lỗ', 'grit narrows', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    pot(100, 132, 68, 68, 96, 76, { holeW: 6, streamLen: 18, drops: true, ticks: [12, 28, 50, 76] }) +
    crossMark(164, 34) +
    path('M286,18 V32', SURF, 4, ' stroke-linecap="round"') +
    pot(294, 86, 62, 62, 54, 38, { holeW: 5, streamLen: 18, drops: true, overflowH: 38, overflowFlow: true }) +
    pot(294, 146, 68, 68, 44, 30, { ticks: [10, 20, 30], tickCol: GREEN }) +
    checkMark(366, 34) +
    path('M200,14 V266', GREY, 2) +
    lab(100, 178, 'cạn: ra chậm', 'low: slower', RED) +
    lab(300, 178, 'mực cố định', 'fixed level', GREEN) +
    lab(100, 228, 'vạch gần dần', 'shrinking gaps', BLUE) +
    lab(300, 228, 'bình dưới đều', 'even jar', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    pot(172, 166, 98, 98, 128, 112, { holeW: 8, streamLen: 20, drops: true, ticks: [16, 40, 72, 112] }) +
    same(326, 104, '?', RED, 38) +
    lab(200, 218, 'giờ đầu 6 cm, giờ tư 2 cm', 'first hr 6 cm, fourth 2 cm', RED),
    252
  );

  var figC2 = card(
    pot(162, 92, 86, 86, 66, 44, { holeW: 6, streamLen: 26, drops: true }) +
    pot(162, 184, 98, 98, 68, 36, {}) +
    same(314, 72, '?', RED, 38) +
    lab(200, 218, 'làm sao nhỏ đều suốt đêm?', 'how to drip evenly all night?', RED),
    252
  );

  /* figP1: four pots A(wide, 18 cm), B(narrow, 12 cm), C(medium, 24 cm), D(wide, 12 cm), drawn to exact scale (4 px/cm) */
  var figP1 = card(
    same(56, 38, '18 cm', BLUE, 21) +
    same(152, 38, '12 cm', BLUE, 21) +
    same(246, 38, '24 cm', BLUE, 21) +
    same(342, 38, '12 cm', BLUE, 21) +
    pot(56, 168, 64, 64, 110, 72, { holeW: 6, streamLen: 14, streamW: 3 }) +
    pot(152, 168, 34, 34, 110, 48, { holeW: 6, streamLen: 14, streamW: 3 }) +
    pot(246, 168, 46, 46, 110, 96, { holeW: 6, streamLen: 14, streamW: 3 }) +
    pot(342, 168, 64, 64, 110, 48, { holeW: 6, streamLen: 14, streamW: 3 }) +
    same(56, 218, 'A', INK, 24) +
    same(152, 218, 'B', INK, 24) +
    same(246, 218, 'C', INK, 24) +
    same(342, 218, 'D', INK, 24),
    240
  );

  var figP2 = card(
    pot(174, 166, 98, 98, 128, 108, { holeW: 8, streamLen: 20, drops: true, ticks: [10, 21, 32, 43, 54, 65, 76, 86, 97, 108] }) +
    same(324, 104, '?', RED, 38) +
    lab(200, 218, '10 vạch cách đều nhau?', '10 evenly spaced marks?', RED),
    252
  );

  var figP3 = card(
    pot(86, 158, 76, 76, 118, 94, { holeW: 6, streamLen: 22, drops: true }) +
    go(146, 104, 190, 104, BLUE, 5) +
    pot(274, 158, 134, 64, 118, 94, { holeW: 6, streamLen: 22, drops: true }) +
    same(366, 98, '?', RED, 34) +
    lab(200, 218, 'đổi sang bình loe miệng?', 'swap to a flared pot?', BLUE),
    252
  );

  var figP4 = card(
    path('M82,18 V44', SURF, 4, ' stroke-linecap="round"') +
    pot(90, 106, 80, 80, 62, 42, { holeW: 6, streamLen: 24, drops: true, overflowH: 42, overflowFlow: true }) +
    pot(90, 192, 92, 92, 60, 34, { ticks: [14, 28], tickCol: BLUE }) +
    lab(274, 48, '50 giọt / phút', '50 drops / min', BLUE) +
    lab(274, 108, '20 giọt = 1 ml', '20 drops = 1 ml', INK) +
    lab(274, 168, 'đáy 200 cm²', 'base 200 cm²', SURF) +
    lab(200, 222, 'hai vạch cách mấy mm?', 'marks how many mm apart?', RED),
    256
  );

  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(72, 93, 88, 93, LINE, 4) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    go(150, 93, 166, 93, LINE, 4) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    go(228, 93, 244, 93, LINE, 4) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    go(306, 93, 322, 93, LINE, 4) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral table of four made-up test clocks; all rows share the same styling */
  var P6_ROWS = [
    ['A', 5, 9, 12],
    ['B', 4, 8, 12],
    ['C', 6, 11, 15],
    ['D', 3, 7, 12]
  ];
  var figP6 = card(
    lab(200, 24, 'mực nước (cm, giả sử)', 'water height (cm, assumed)', BLUE) +
    lab(134, 74, '1 giờ', '1 hr', INK) +
    lab(236, 74, '2 giờ', '2 hr', INK) +
    lab(338, 74, '3 giờ', '3 hr', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 110 + i * 46;
      return rect(14, y0, 372, 40, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-clock="' + r[0] + '" data-h="' + r[1] + ',' + r[2] + ',' + r[3] + '"') +
        same(46, y0 + 27, r[0], INK, 22) +
        same(134, y0 + 27, String(r[1]), BLUE, 22) +
        same(236, y0 + 27, String(r[2]), BLUE, 22) +
        same(338, y0 + 27, String(r[3]), BLUE, 22);
    }).join(''),
    300
  );

  var figA1 = card(
    pot(100, 152, 74, 74, 108, 72, { holeW: 6, streamLen: 24, drops: true, overflowH: 72, overflowFlow: true }) +
    path('M44,30 A15,15 0 1 0 54,52 A13,13 0 0 1 44,30 Z', ORANGE, 2.5) +
    pot(300, 152, 74, 74, 108, 72, { waterCol: COLD, holeW: 6, streamLen: 16, drops: true, overflowH: 72, overflowFlow: true }) +
    path('M232,36 L248,52 M248,36 L232,52 M240,32 V56 M228,44 H252', BLUE, 2.5, ' stroke-linecap="round"') +
    same(364, 48, '?', RED, 32) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'đêm hè ấm', 'warm night', ORANGE) +
    lab(300, 218, 'đêm đông trễ', 'cold night late', BLUE),
    252
  );

  var figA2 = card(
    path('M164,12 V34', SURF, 4, ' stroke-linecap="round"') +
    pot(174, 96, 86, 86, 66, 44, { grit: true, sand: true, holeW: 6, streamLen: 18, drops: true, overflowH: 44, overflowFlow: true }) +
    pot(174, 184, 96, 96, 64, 28, {}) +
    same(324, 96, '?', RED, 36) +
    lab(200, 218, 'sau 3 tháng có cặn đáy', 'grit after 3 months', RED),
    252
  );

  var figA3 = card(
    pot(172, 166, 154, 154, 128, 106, { holeW: 8, streamLen: 22, drops: true }) +
    same(332, 102, '?', RED, 38) +
    lab(200, 218, 'bình thật to là chạy đều?', 'huge pot runs evenly?', RED),
    252
  );

  var altWidth = q('Hai bình thẳng có cùng mực nước ngang nhau, bên trái bình rộng, bên phải bình hẹp, hai dòng nước thoát ra ở đáy dài bằng nhau.',
    'Two straight pots with matching water levels, a wide pot on the left and a narrow one on the right, showing equal outflow streams.');
  var altKarnak = q('Đồng hồ nước kiểu Karnak thành loe rộng trên miệng, thu hẹp về đáy, có bốn vạch giờ gần như cách đều bên trong.',
    'A Karnak-style flared water clock wide at the rim and narrow at the base, with four nearly even hour marks inside.');
  var altOverflow = q('Đồng hồ nước hai tầng: bình trên có nước chảy vào và ống tràn bên thành giữ mực cố định, nhỏ giọt đều xuống bình dưới có các vạch cách đều.',
    'A two-vessel water clock: the upper pot has continuous inflow and a side overflow tube keeping a fixed level, dripping evenly into a lower jar with even marks.');
  var altColdGrit = q('Bên trái là bình chứa nước lạnh với biểu tượng bông tuyết, nhỏ giọt chậm. Bên phải là bình có lớp cặn nâu dưới đáy làm hẹp lỗ.',
    'On the left, a pot with chilled water and a snowflake icon dripping slowly. On the right, a pot with brown grit at the bottom narrowing the hole.');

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
    id: 'p8-water-clock',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng áp suất chất lỏng. Sao đồng hồ nước càng cạn, giờ đo được lại càng trôi chậm?',
      'An extension of liquid pressure. Why does a dripping water clock run slower as its pot runs low?'),
    terms: [
      q('đồng hồ nước (khắc lậu)', 'water clock (clepsydra)'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('mực nước', 'water level'),
      q('vạch chia giờ', 'hour mark'),
      q('chén đồng thủng đáy', 'sinking bronze bowl')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tự học khoa học tự nhiên', verified: '2026-12-27', title: q('Thí nghiệm về áp suất chất lỏng', 'Liquid pressure experiment (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NYFNhKcZvWw' },
      { kind: 'video', lang: 'en', source: 'Deconstructed', verified: '2026-12-27', title: q('Đồng hồ nước của Ctesibius (tiếng Anh)', 'Ctesibius’s Water Clock'), url: 'https://www.youtube.com/watch?v=QQ2HjdkHVZM' }
    ],
    steps: {
      hook: {
        scenario: q('Từ xưa, người ta đã dùng bình nhỏ giọt qua lỗ đáy để đo thời gian. Giả sử một bình thẳng đứng đổ đầy nước, có vạch chia đúng nửa chiều cao. Mở lỗ đáy để nước chảy ra cho tới khi cạn.',
          'Long ago, people measured time with pots dripping through a tiny bottom hole. Suppose a straight-walled pot is filled with water and marked at half its height. You open the bottom hole until it drains empty.'),
        prompt: q('So với nửa bình trên, nửa bình dưới chảy hết trong thời gian thế nào?',
          'Compared with the top half, how long does the bottom half take to drain?'),
        figure: {
          svg: figHook,
          alt: q('Bình thẳng đứng đầy nước có vạch đứt ngang giữa thân bình, lỗ nhỏ ở đáy đang nhỏ giọt và dấu hỏi bên phải.',
            'A straight-walled pot filled with water, a dashed line across its midpoint, a small dripping bottom hole and a question mark on the right.')
        },
        options: [
          { text: q('Nhanh hơn nửa bình trên', 'Less time than the top half') },
          { text: q('Bằng đúng nửa bình trên', 'The same time as the top half') },
          { text: q('Lâu hơn nửa bình trên', 'More time than the top half') }
        ],
        answer: 2,
        reveal: q('Nửa bình dưới chảy lâu hơn hẳn nửa bình trên, dù hai phần chứa lượng nước bằng nhau và lỗ đáy không hề đổi cỡ. Thế nên bình càng cạn, mực nước tụt càng chậm. Điều gì đẩy nước qua lỗ đáy, và người xưa xử lí chuyện này ra sao?',
          'The bottom half takes much longer to drain than the top half, even though both halves hold equal water and the hole keeps its size. As the pot runs low, the level falls slower and slower. What pushes water out of the hole, and how did ancient makers deal with it?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán cách đồng hồ nước chạy. Các số đo đổi từng yếu tố đều là giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games below let you predict how water clocks behave. The test numbers that change one factor are made up. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-water-clock/lab',
        tasks: [
          { id: 'p8wc-t1', auto: true, text: q('Mở Nước ra nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower outflow? Get 4 cases right on the first guess.') },
          { id: 'p8wc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8wc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: giữ nguyên cỡ lỗ đáy, điều gì quyết định nước thoát ra nhanh hay chậm?', 'Answer for yourself, then tick: with the same bottom hole size, what decides whether water flows out fast or slow?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cái gì đẩy nước chảy qua lỗ ở đáy bình?', 'What pushes water out through the bottom hole?'),
            items: [
              {
                svg: figColumn,
                alt: q('Bình nước thẳng đứng có ba mũi tên đỏ chỉ xuống từ cột nước ép tới lỗ nhỏ ở đáy bình.',
                  'A straight pot of water with three red downward arrows showing the water column pushing on the bottom hole.'),
                text: q('Nước ở đáy bình phải đỡ toàn bộ cột nước phía trên, nên gây áp suất đẩy nước qua lỗ.',
                  'Water at the bottom supports the column above it, creating pressure that pushes water through the hole.')
              },
              {
                svg: figDepth,
                alt: q('Hai bình giống nhau: bên trái nước sâu có dòng thoát mạnh, bên phải nước nông có dòng thoát yếu hơn.',
                  'Two matching pots: deep water on the left gives a strong stream, shallow water on the right gives a weak stream.'),
                text: q('Mực nước phía trên lỗ càng cao, áp suất ở lỗ càng lớn và dòng nước thoát ra càng nhanh.',
                  'The higher the water level above the hole, the greater the pressure there and the faster water leaves.')
              },
              {
                svg: figWidth,
                alt: altWidth,
                text: q('Áp suất ở lỗ chỉ phụ thuộc độ sâu mực nước (cùng chất lỏng), không phụ thuộc bình rộng hay hẹp.',
                  'Hole pressure depends only on water depth (same liquid), never on how wide or narrow the pot is.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Chữ “đồng hồ” xưa chỉ chiếc bình đồng nhỏ giọt (khắc lậu). Triều Lý, Trần, Lê đã đặt đồng hồ nước trong cung để báo giờ.',
              'The Vietnamese word “dong ho” meant a dripping bronze pot. The Ly, Tran and Le dynasties kept water clocks at court.')
          },
          {
            type: 'check',
            question: mc('p8wc-c1', 'explain',
              q('Giả sử một bình thẳng đứng nhỏ nước qua lỗ đáy. Giờ đầu mực nước hạ 6 cm, giờ thứ tư chỉ hạ 2 cm dù lỗ vẫn sạch. Vì sao?',
                'Suppose a straight-walled pot drips through a clean bottom hole. In the first hour the level falls 6 cm, in the fourth only 2 cm. Why?'),
              [
                [q('Lỗ đáy không đổi cỡ nên nước phải chảy đều mãi, chắc người đo nhìn nhầm vạch', 'The hole keeps one fixed size so outflow stays steady; the reader misread it'),
                  q('Nếu mở vòi một bình cao rồi chờ gần cạn, con có thấy tia nước yếu hẳn đi không?', 'When you drain a tall bottle, does the stream stay just as strong near the bottom?')],
                [q('Bình cạn dần, cột nước thấp đi làm áp suất ở lỗ giảm nên nước ra chậm lại', 'As the pot drains, the shorter column lowers hole pressure so flow slows'),
                  q('Mực nước hạ thấp làm áp suất tại lỗ đáy nhỏ dần, dòng thoát ra chậm theo.', 'A lower level reduces pressure at the hole, so water leaves more slowly.'), true],
                [q('Nước ở sát đáy bình bị nén lâu nên nặng đặc hơn và khó lọt qua lỗ nhỏ hơn', 'Water near the bottom sits longer, gets thicker and squeezes out slower'),
                  q('Nước trên mặt và nước dưới đáy cùng một bình có phải cùng một thứ nước không?', 'Is water at the bottom any different liquid from the water near the top?')]
              ],
              q('Lỗ vẫn sạch và cùng cỡ, nhưng sau mỗi giờ mực nước trong bình thấp đi. Áp suất ở lỗ giảm dần nên lượng nước thoát ra mỗi giờ ít dần.',
                'The hole stays clean and unchanged, yet the water level drops each hour. Falling pressure at the hole means less water escapes in each later hour.'),
              {
                svg: figC1,
                alt: q('Bình thẳng đứng có bốn vạch giờ gần nhau dần về đáy, kèm dấu hỏi và nhãn giờ đầu 6 cm, giờ tư 2 cm.',
                  'A straight pot with four hour marks growing closer toward the bottom, a question mark and label first hr 6 cm, fourth 2 cm.')
              })
          },
          {
            type: 'chain',
            title: q('Làm sao để đồng hồ nước chạy đều hơn?', 'How can a water clock keep steadier time?'),
            items: [
              {
                svg: figPressureFlow,
                alt: q('Bên trái bình đầy có mũi tên ép mạnh và dòng chảy dày. Bên phải bình vơi có mũi tên ép yếu hơn và dòng chảy mảnh.',
                  'On the left, a fuller pot has a long push arrow and thick stream. On the right, a lower pot has a shorter arrow and thinner stream.'),
                text: q('Áp suất ở lỗ đổi thì tốc độ nước ra đổi theo; muốn chảy đều, áp suất ở lỗ phải giữ nguyên.',
                  'When hole pressure changes, outflow speed changes too; for steady dripping, pressure at the hole must stay fixed.')
              },
              {
                svg: figKarnak,
                alt: altKarnak,
                text: q('Đồng hồ Karnak ở Ai Cập (khoảng 1 400 năm trước Công nguyên) làm thành bình loe rộng miệng, hẹp đáy.',
                  'Egypt’s Karnak water clock (around 1400 BCE) shaped its pot wide at the rim and narrow at the bottom.')
              },
              {
                svg: figFlaredWhy,
                alt: q('Hai hình bình loe miệng: bên trái nước đầy mặt thoáng rộng chảy nhanh, bên phải nước cạn đáy hẹp chảy chậm.',
                  'Two views of a flared pot: full with a wide surface and fast stream on the left, low with a narrow base and slow stream on the right.'),
                text: q('Lúc đầy nước chảy nhanh trên mặt rộng; lúc cạn chảy chậm ở đáy hẹp, nên đồng hồ loe chạy đều hơn.',
                  'When full, fast flow drops a wide surface; when low, slow flow drops a narrow one, so it runs steadier.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Bình loe miệng chỉ để dễ rót nước? Không hẳn. Thành nghiêng giúp đồng hồ chạy đều hơn nhiều, dù vẫn chưa đều hoàn toàn.',
              'Is a flared pot just for easy pouring? No. The sloped wall makes the level drop much more evenly, though not perfectly.')
          },
          {
            type: 'check',
            question: mc('p8wc-c2', 'real-world',
              q('Một đồng hồ hai tầng có bình trên nhỏ nước xuống bình dưới để đo giờ. Muốn nước nhỏ xuống bình dưới đều suốt đêm, cần làm gì với bình trên?',
                'A two-vessel water clock drips from an upper pot into a lower jar. What should you do to the upper pot so water drips evenly all night?'),
              [
                [q('Khoét lỗ đáy rộng gấp đôi mức cũ để dòng nước chảy mạnh suốt cả đêm', 'Double the bottom hole width so a stronger stream pours out all night'),
                  q('Lỗ rộng hơn giúp nước ra nhanh hơn lúc đầu, nhưng mực nước bình trên có giữ nguyên được không?', 'A wider hole speeds outflow at first, yet does it keep the upper water level fixed?')],
                [q('Thay bằng một bình thật cao rồi rót đầy một lần duy nhất lúc tối', 'Switch to a much taller pot and fill it just once at nightfall'),
                  q('Bình cao chảy được lâu hơn, nhưng từ tối tới sáng mực nước trong bình có hạ xuống không?', 'A taller pot lasts longer, yet does its water level stay fixed from dusk to dawn?')],
                [q('Rót thêm liên tục cho nước luôn tràn nhẹ ở miệng ống tràn bên thành', 'Pour water in steadily so excess always trickles out a side overflow'),
                  q('Mực nước bình trên giữ nguyên ngang miệng ống tràn nên áp suất ở lỗ không đổi.', 'Water stays level with the side overflow, keeping hole pressure constant.'), true],
                [q('Đậy thật kín miệng bình trên để không khí bên ngoài khỏi ép xuống nước', 'Seal the lid of the upper pot tight so outside air cannot press in'),
                  q('Khi nước nhỏ ra mà không khí không lọt vào thay chỗ được, dòng nước sẽ chạy đều hay bị nghẽn?', 'If water leaves while no air can enter to replace it, does flow stay steady or stall?')]
              ],
              q('Muốn nước nhỏ xuống bình dưới đều, mực nước ở bình trên phải không đổi. Rót dư một chút để nước thừa chảy qua ống tràn giúp giữ đúng một độ cao mực nước suốt đêm.',
                'Steady dripping into the lower jar needs a constant water level above. Pouring a slight surplus past a side overflow tube keeps that height fixed all night.'),
              {
                svg: figC2,
                alt: q('Đồng hồ nước hai tầng với bình trên nhỏ giọt xuống bình dưới, bên cạnh bình trên có dấu hỏi.',
                  'A two-vessel water clock with an upper pot dripping into a lower jar, and a question mark beside the upper pot.')
              })
          },
          {
            type: 'chain',
            title: q('Ống tràn, chén đồng ở Việt Nam và sai số ngoài đời', 'Overflow tubes, Vietnam’s bronze bowl and real-life errors'),
            items: [
              {
                svg: figOverflow,
                alt: altOverflow,
                text: q('Giữ mực nước bình trên ngang miệng ống tràn, nước nhỏ xuống bình dưới đều nên mực bình dưới dâng đều.',
                  'Holding the upper pot level at an overflow tube makes steady drops, so the lower jar fills at an even pace.')
              },
              {
                svg: figBowl,
                alt: q('Chén đồng nhỏ có lỗ đáy đang nổi trong chậu nước, mũi tên xanh chỉ nước từ dưới len qua lỗ vào lòng chén.',
                  'A small pierced bronze bowl floating in a water basin, with a blue arrow showing water seeping up through the bottom hole.'),
                text: q('Thế kỉ 17, nhà du hành Tavernier kể ở Đàng Ngoài có chén đồng thủng đáy thả nổi để báo canh giờ.',
                  'In the 17th century, traveller Tavernier noted a pierced bronze bowl floated on water in Dang Ngoai to mark watches.')
              },
              {
                svg: figColdGrit,
                alt: altColdGrit,
                text: q('Nước lạnh sánh hơn nên khó lọt qua khe hẹp, còn cặn bẩn lâu ngày bám quanh lỗ làm lỗ nhỏ lại.',
                  'Chilled water grows slightly more sluggish in tiny openings, while grit or mineral scale gradually narrows the bottom hole.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Bình càng to, chứa càng nhiều nước thì chảy càng mạnh? Sai. Cùng một độ sâu mực nước, bình rộng hay hẹp đều ép lên lỗ đáy như nhau.',
              'Does a bigger pot with more water push harder? No. At the same water depth, wide and narrow pots exert equal pressure at the hole.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Đục lỗ chai bằng đinh, kim phải nhờ người lớn làm. Lau ngay nước đổ kẻo trượt ngã, và không để chậu nước sâu gần em nhỏ.',
              'Ask an adult to poke holes with a nail or pin. Wipe up spilled water right away to avoid slips, and keep deep basins away from young children.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là bình thẳng cạn dần chảy chậm, vạch gần dần. Bên phải là đồng hồ ống tràn giữ mực trên cố định để bình dưới dâng đều.',
            'On the left, a straight pot slows as it drains with shrinking gaps. On the right, an overflow clock holds the top level fixed so the lower jar fills evenly.')
        },
        keyPoints: [
          { svg: figWidth, alt: altWidth, text: q('Áp suất ở lỗ tuỳ độ sâu mực nước, không tuỳ độ rộng bình.', 'Hole pressure depends on water depth, not pot width.') },
          { svg: figKarnak, alt: altKarnak, text: q('Bình thẳng cạn dần thì nước ra chậm dần, vạch giờ không cách đều.', 'As a straight pot drains, outflow slows so hour marks shrink.') },
          { svg: figOverflow, alt: altOverflow, text: q('Bình loe chạy đều hơn; giữ cố định mực bình trên thì nhỏ đều.', 'Flared pots run steadier; a constant upper level gives steady drops.') },
          { svg: figColdGrit, alt: altColdGrit, text: q('Nước lạnh sánh hơn, cặn làm hẹp lỗ; đục lỗ nhờ người lớn giúp.', 'Cold water and grit slow drops; let adults poke any holes.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Bài này mở rộng bài Áp suất chất lỏng: độ sâu cột nước quyết định áp suất ở lỗ đáy và tốc độ nước thoát ra.', 'This extends Liquid pressure: water column depth sets the pressure at the bottom hole and how fast water leaves.') },
          { lesson: 'p8-buoyancy', note: q('Chén đồng thủng đáy ban đầu nổi nhờ lực đẩy Archimedes; nước vào làm chén nặng dần vượt lực đẩy rồi chìm báo giờ.', 'A pierced bronze bowl floats at first by buoyant force; water entering makes it heavier until weight beats lift and it sinks.') }
        ]
      },
      practice: {
        questions: [
          mc('p8wc-p1', 'connect',
            q('Nối với bài Áp suất chất lỏng. Bốn bình A, B, C, D rộng hẹp khác nhau, lỗ đáy giống hệt nhau, mực nước như hình (giả sử). Lúc vừa mở lỗ, hai bình nào chảy nhanh bằng nhau?',
              'Link to Liquid pressure. Pots A, B, C and D have different widths, identical bottom holes and water depths shown (assumed). Right when opened, which two pots drain equally fast?'),
            [
              [q('Bình A và bình D vì hai bình cùng bề rộng như nhau', 'Pots A and D because both pots have the same wide width'),
                q('Hai bình cùng rộng nhưng mực nước cao 18 cm và 12 cm. Độ rộng hay độ sâu quyết định áp suất ở lỗ?', 'Both are wide, yet their depths are 18 cm and 12 cm. Does width or depth set pressure at the hole?')],
              [q('Bình A và bình C vì hai bình có tổng lượng nước gần bằng nhau', 'Pots A and C because both hold nearly the same amount of water'),
                q('Tổng lượng nước có nằm trong yếu tố quyết định áp suất chất lỏng ở đáy bình không?', 'Does total water volume decide liquid pressure at the bottom hole?')],
              [q('Cả bốn bình vì lỗ thoát nước ở đáy đều có cùng một kích cỡ', 'All four pots because all four bottom holes have the exact same size'),
                q('Lỗ giống nhau nhưng cột nước đè lên mỗi lỗ cao thấp khác nhau thì lực đẩy nước có bằng nhau không?', 'Equal holes sit under different water heights; do they push water out equally hard?')],
              [q('Bình B và bình D vì cả hai bình có cùng mực nước trên lỗ', 'Pots B and D because both share the same depth over the hole'),
                q('Cùng độ sâu 12 cm nên áp suất ở lỗ đáy bằng nhau dù bình D rộng hơn bình B.', 'Both have 12 cm depth, giving equal hole pressure despite different widths.'), true]
            ],
            q('Áp suất chất lỏng tại lỗ đáy chỉ phụ thuộc độ sâu mực nước (cùng là nước). Bình B hẹp và bình D rộng nhưng cùng sâu 12 cm nên lúc đầu chảy nhanh bằng nhau.',
              'Liquid pressure at the bottom hole depends only on water depth for the same liquid. Narrow pot B and wide pot D both hold 12 cm of water, so they start draining equally fast.'),
            {
              svg: figP1,
              alt: q('Bốn bình A, B, C, D có bề rộng khác nhau và lỗ đáy giống nhau: A rộng sâu 18 cm, B hẹp sâu 12 cm, C vừa sâu 24 cm, D rộng sâu 12 cm.',
                'Four pots A, B, C and D of different widths with identical bottom holes: A wide 18 cm, B narrow 12 cm, C medium 24 cm, D wide 12 cm.')
            }),
          mc('p8wc-p2', 'find-error',
            q('Đức dùng một bình thẳng đứng có lỗ nhỏ ở đáy, khắc 10 vạch cách đều nhau dọc thân bình rồi nói mỗi khoảng vạch là đúng một giờ. Đức nhầm ở chỗ nào?',
              'Duc marks 10 evenly spaced lines down a straight-walled pot with a tiny bottom hole and says each space equals one hour. Where is Duc wrong?'),
            [
              [q('Bình càng cạn thì nước ra càng chậm nên các vạch giờ phải gần nhau dần về đáy', 'Outflow slows as the pot empties, so hour marks must sit closer near the bottom'),
                q('Áp suất ở lỗ giảm dần theo mực nước nên các giờ sau mực nước hạ ít hơn giờ đầu.', 'Hole pressure drops with water level, so later hours lower the level less.'), true],
              [q('Bình phải khắc đúng 12 vạch thì mới chia được giờ, khắc 10 vạch là thiếu', 'The pot must carry 12 marks to tell time; carving only 10 marks leaves hours out'),
                q('Một chiếc đồng hồ nước có thể chỉ đo trong vài giờ. Lỗi nằm ở số vạch hay ở khoảng cách giữa các vạch?', 'A water clock need only measure a few hours. Is the flaw the count of marks or their spacing?')],
              [q('Càng gần đáy nước chảy càng nhanh nên các vạch giờ phải thưa dần xuống dưới', 'Water flows faster near the bottom, so hour marks should spread wider going down'),
                q('Lúc bình sắp cạn, cột nước phía trên lỗ cao hơn hay thấp hơn lúc mới đổ đầy?', 'When the pot is nearly empty, is the water column higher or lower than when full?')],
              [q('Chỉ cần khắc vạch cách đều rồi đục lỗ đáy to thêm là mỗi vạch sẽ đúng một giờ', 'Even marks still work as long as you make the bottom hole wider for faster flow'),
                q('Lỗ to hơn làm bình cạn nhanh hơn, nhưng mực nước có hết hạ xuống dần không?', 'A wider hole drains the pot sooner, yet does the water level stop falling as it empties?')]
            ],
            q('Trên bình thẳng đứng, mực nước càng thấp thì áp suất ở lỗ càng nhỏ và nước thoát càng chậm. Muốn đo đúng giờ, khoảng cách giữa các vạch phải ngắn dần khi đi xuống đáy.',
              'In a straight-walled pot, lower water gives less pressure at the hole and slower outflow. For accurate hours, the gaps between marks must grow shorter toward the bottom.'),
            {
              svg: figP2,
              alt: q('Bình thẳng đứng có các vạch chia cách đều nhau dọc thân bình, lỗ nhỏ ở đáy và dấu hỏi bên phải.',
                'A straight-walled pot with evenly spaced marks down its side, a tiny bottom hole and a question mark on the right.')
            }),
          mc('p8wc-p3', 'what-if',
            q('Nếu thay chiếc bình thẳng đứng bằng bình loe miệng (rộng ở trên, hẹp dần về đáy) có cùng cỡ lỗ đáy, mực nước sẽ hạ ra sao và vì sao?',
              'If you swap a straight-walled pot for a flared pot (wide at the rim, narrow at the bottom) with the same hole, how does the water level fall and why?'),
            [
              [q('Hạ đều hoàn toàn vì thành nghiêng giữ áp suất lỗ đáy đứng yên', 'Falls perfectly evenly since sloped walls keep hole pressure fixed'),
                q('Khi bình loe cạn dần, độ sâu mực nước trên lỗ có giữ nguyên không? Ngay cả đồng hồ Karnak cũng chưa đều hẳn.', 'As a flared pot empties, does the water depth stay fixed? Even the Karnak clock was not perfectly even.')],
              [q('Hạ chênh lệch hơn vì lúc đầy miệng rộng làm mực nước tụt nhanh hơn bình thẳng', 'Falls less evenly since the wide top makes the level drop faster than a straight pot'),
                q('Rút cùng một cốc nước từ chậu rộng và từ cốc hẹp, bên nào mực nước hạ ít xăng-ti-mét hơn?', 'Scoop one cup out of a wide tub and a narrow mug: which surface drops fewer centimetres?')],
              [q('Hạ đều hơn trước vì lúc đầy mặt thoáng rộng còn lúc cạn đáy bình hẹp lại', 'Falls more evenly because the top surface is wide while the low pot narrows'),
                q('Mặt rộng ghìm mức hạ lúc chảy nhanh, đáy hẹp bù lại lúc chảy chậm, nên chạy đều hơn.', 'The wide top slows the drop during fast flow and the narrow base compensates later.'), true]
            ],
            q('Ở bình loe miệng, lúc đầy nước ra nhanh nhưng phải hạ cả mặt thoáng rộng; lúc cạn nước ra chậm nhưng đáy hẹp. Nhờ vậy mực nước hạ đều hơn nhiều, dù vẫn chưa đều hoàn toàn.',
              'In a flared pot, fast early outflow drains a wide surface while slow late outflow drains a narrow base. That makes the level fall much more evenly, though not perfectly.'),
            {
              svg: figP3,
              alt: q('Bình thẳng đứng bên trái có mũi tên chỉ sang bình loe miệng bên phải kèm dấu hỏi.',
                'A straight-walled pot on the left with an arrow pointing to a flared pot on the right and a question mark.')
            }),
          {
            id: 'p8wc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bình trên giữ mực nước cố định, nhỏ 50 giọt mỗi phút (20 giọt là 1 ml) xuống bình dưới thẳng đứng, đáy 200 cm². Hai vạch giờ liền nhau cách nhau bao nhiêu mm?',
              'Suppose the upper pot keeps a steady level, dripping 50 drops per minute (20 drops make 1 ml) into a straight lower jar of base 200 cm². How many mm apart are adjacent hour marks?'),
            figure: {
              svg: figP4,
              alt: q('Đồng hồ nước hai tầng với bình trên có ống tràn, nhỏ xuống bình dưới thẳng đứng. Bên phải ghi 50 giọt mỗi phút, 20 giọt là 1 ml và đáy 200 cm².',
                'A two-vessel water clock with an overflow upper pot dripping into a straight lower jar, labelled 50 drops per min, 20 drops = 1 ml and base 200 cm².')
            },
            answer: 7.5, tolerance: 0.01, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 0.75, feedback: q('Con tính đúng ra xăng-ti-mét rồi. Đề hỏi khoảng cách theo đơn vị mi-li-mét.', 'You found the height in centimetres. The question asks for the spacing in millimetres.') },
              { value: 150, feedback: q('150 ml mới là thể tích nước chảy vào trong một giờ. Con đã chia cho diện tích đáy chưa?', '150 ml is only the water volume entering in one hour. Did you divide by the base area?') },
              { value: 0.125, feedback: q('Con mới tính mực nước dâng lên trong một phút. Một giờ có bao nhiêu phút?', 'That is the rise in just one minute. How many minutes make one hour?') }
            ],
            wrongFeedback: q('Con tính lượng nước vào bình dưới trong một giờ (cm³), chia cho diện tích đáy rồi đổi ra mm.', 'Find the water entering the lower jar in one hour (cm³), divide by base area, then convert to mm.'),
            hint: q('Nhớ nhân số phút trong một giờ, đổi ml sang cm³ (1 ml = 1 cm³) và cuối cùng đổi cm sang mm.', 'Multiply by minutes in an hour, note 1 ml = 1 cm³, and convert cm to mm at the end.'),
            explain: q('Trong 1 giờ (60 phút) có 50 × 60 = 3 000 giọt, tức 3 000 : 20 = 150 ml = 150 cm³. Chia cho đáy 200 cm² được 0,75 cm = 7,5 mm.',
              'In 1 hour (60 min), 50 × 60 = 3,000 drops fall, which is 3,000 / 20 = 150 ml = 150 cm³. Dividing by 200 cm² gives 0.75 cm = 7.5 mm.')
          },
          {
            id: 'p8wc-p5', type: 'order', kind: 'explain',
            prompt: q('Theo lời kể của nhà du hành Tavernier về đồng hồ chén đồng thủng đáy ở Đàng Ngoài, hãy xếp năm giai đoạn của một lần báo giờ theo đúng thứ tự.',
              'Based on traveller Tavernier’s account of the pierced bronze bowl clock in Dang Ngoai, put the five stages of one time-keeping cycle in order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Người canh đặt chiếc chén đồng rỗng có lỗ đáy nổi trên mặt chậu nước', 'The guard sets the empty pierced bronze bowl afloat on the water basin') },
              { text: q('Nước từ chậu len qua lỗ nhỏ ở đáy chảy dần vào lòng chén đồng', 'Water from the basin seeps through the small bottom hole into the bowl') },
              { text: q('Chén chứa thêm nước nên nặng dần và chìm thấp xuống trong chậu', 'Water inside makes the bowl heavier so it sits lower in the basin') },
              { text: q('Lòng chén ngập đầy nước, trọng lượng vượt lực đẩy làm chén chìm hẳn xuống đáy', 'The bowl fills with water, weight beats buoyant force, and it sinks to the bottom') },
              { text: q('Lính canh nghe tiếng chìm, gõ kẻng báo giờ và vớt chén đổ cạn nước', 'The guard notes the sunken bowl, strikes the gong and lifts the bowl to empty it') }
            ],
            wrongFeedback: q('Con theo dõi chiếc chén từ lúc còn rỗng trên mặt nước cho tới khi ngập đầy, chìm xuống đáy và báo giờ.', 'Follow the bowl from floating empty on the surface until it fills, sinks to the bottom and marks the hour.'),
            hint: q('Chén chưa chìm xuống đáy thì lính canh đã gõ kẻng và vớt chén lên chưa?', 'Would the guard strike the gong and lift the bowl before it has sunk to the bottom?'),
            explain: q('Chén rỗng nổi nhờ lực đẩy Archimedes. Nước chui qua lỗ làm chén nặng và chìm thấp dần tới khi đầy và chìm hẳn xuống đáy, lúc đó lính gõ kẻng báo giờ rồi vớt chén thả lại.',
              'The empty bowl floats by buoyant force. Water seeps in, making it heavier and deeper until it fills and sinks to the bottom; the guard then strikes the gong and resets it.')
          },
          mc('p8wc-p6', 'real-world',
            q('Bảng ghi mực nước bình dưới (từ đáy cạn) của bốn đồng hồ thử (giả sử) sau mỗi giờ trong ba giờ đầu. Đồng hồ nào chạy đều nhất?',
              'The table records lower-jar water heights (from empty) for four test clocks (assumed) across the first three hours. Which clock keeps time most evenly?'),
            [
              [q('Đồng hồ C vì sau 3 giờ mực nước dâng tới 15 cm, cao nhất bảng', 'Clock C because after 3 hours it reaches 15 cm, highest in the table'),
                q('Con trừ từng giờ của C: giờ 1 thêm 6 cm, giờ 2 thêm 5 cm, giờ 3 thêm mấy cm?', 'Check each hour for C: +6 cm in hour 1, +5 cm in hour 2, and how much in hour 3?')],
              [q('Đồng hồ B vì cứ qua mỗi giờ mực nước lại dâng thêm đúng 4 cm', 'Clock B because each passing hour adds an equal 4 cm to the jar'),
                q('B tăng 4 cm ở mỗi giờ nên tốc độ chảy ổn định nhất trong bốn chiếc.', 'B rises 4 cm in every hour, giving the steadiest pace of the four.'), true],
              [q('Cả A và B như nhau vì sau 3 giờ đều đạt đúng mực 12 cm', 'Both A and B equally since both reach exactly 12 cm after 3 hours'),
                q('Cuối giờ 3 cả hai cùng ở 12 cm, nhưng giờ 1 và giờ 3 của A có dâng bằng nhau không?', 'Both finish at 12 cm, yet did clock A rise as much in hour 3 as in hour 1?')],
              [q('Đồng hồ D vì lượng nước dâng mỗi giờ tăng dần, bù cho bình cạn', 'Clock D because each hourly rise grows larger over time'),
                q('D tăng 3 cm, rồi 4 cm, rồi 5 cm. Mỗi giờ dâng khác nhau thì vạch chia có đều được không?', 'D rises 3 cm, then 4 cm, then 5 cm. If each hour differs, can marks tell even time?')]
            ],
            q('Tính phần dâng thêm mỗi giờ: A là 5, 4, 3 cm (chậm dần); B là 4, 4, 4 cm (đều nhau); C là 6, 5, 4 cm (chậm dần); D là 3, 4, 5 cm (nhanh dần). Chỉ đồng hồ B chạy đều.',
              'Hourly rises: A adds 5, 4, 3 cm (slowing); B adds 4, 4, 4 cm (steady); C adds 6, 5, 4 cm (slowing); D adds 3, 4, 5 cm (speeding up). Only clock B keeps even time.'),
            {
              svg: figP6,
              alt: q('Bảng mực nước giả sử theo cm sau 1, 2, 3 giờ: A là 5, 9, 12; B là 4, 8, 12; C là 6, 11, 15; D là 3, 7, 12.',
                'Table of assumed water heights in cm after 1, 2 and 3 hours: A 5, 9, 12; B 4, 8, 12; C 6, 11, 15; D 3, 7, 12.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời với đồng hồ nước. Các tình huống và số liệu đều là giả sử.',
          'Three real-world situations with water clocks. The situations and numbers are made up.'),
        questions: [
          mc('p8wc-a1', 'real-world',
            q('Cùng một chiếc đồng hồ nước có ống tràn giữ mực bình trên không đổi. Vậy mà đêm đông lạnh, đồng hồ lại báo giờ trễ hơn so với đêm hè ấm. Vì sao?',
              'The same water clock keeps a constant upper water level with an overflow tube. Yet on a cold winter night it reports the hour later than on a warm summer night. Why?'),
            [
              [q('Nước đêm lạnh sánh hơn nên chảy qua lỗ nhỏ chậm, bình dưới lâu dâng tới vạch', 'Cold water is more viscous, passes through the tiny hole slower and hits marks late'),
                q('Độ sánh tăng khi trời lạnh làm dòng nước qua lỗ nhỏ chậm lại dù mực nước không đổi.', 'Cold water flows more sluggishly through tiny holes even at the same water level.'), true],
              [q('Trời lạnh làm không khí bên ngoài ép mạnh hơn hẳn nên chặn dòng nước chảy ra', 'Cold winter air pushes much harder outside and blocks water from leaving the hole'),
                q('Không khí ép cả lên mặt nước bình trên lẫn ngoài lỗ đáy. Chênh lệch áp suất có đổi vì trời lạnh không?', 'Air presses on both the top surface and outside the hole. Does cold air block only the hole?')],
              [q('Đêm mùa đông dài hơn đêm mùa hè nên đồng hồ nước tự chạy chậm lại cho khớp giờ', 'Winter nights last longer than summer nights, so the water clock slows itself to fit'),
                q('Nước trong bình có tự biết mùa đông đêm dài hơn để đổi tốc độ chảy không?', 'Can water in a pot know that winter nights are longer and slow itself down?')],
              [q('Nước lạnh nhẹ hẳn đi nên cùng cột nước ấy gây áp suất yếu đi một nửa', 'Cold water turns much lighter so the same column exerts half the pressure'),
                q('Nước lạnh còn hơi đặc hơn nước ấm một chút chứ có nhẹ đi một nửa đâu.', 'Cold liquid water is slightly denser than warm water, not half as heavy.')]
            ],
            q('Nước lạnh có độ sánh lớn hơn nước ấm nên khó lọt qua lỗ rất nhỏ. Dù mực nước bình trên giữ nguyên, dòng nước vẫn chảy chậm hơn, làm đồng hồ báo giờ trễ.',
              'Cold water is more viscous than warm water, so it moves more slowly through a tiny hole. Even with the same water level, slower flow makes the clock run late.'),
            {
              svg: figA1,
              alt: q('Bên trái là đồng hồ ống tràn trong đêm hè ấm có trăng khuyết. Bên phải là cùng đồng hồ trong đêm đông lạnh có bông tuyết, nhỏ giọt thưa hơn kèm dấu hỏi.',
                'On the left, an overflow clock on a warm night with a crescent moon. On the right, the same clock on a cold night with a snowflake, slower drops and a question mark.')
            }),
          mc('p8wc-a2', 'real-world',
            q('Giả sử một chiếc đồng hồ nước hai tầng ở góc trưng bày chạy chậm dần sau 3 tháng, đáy bình trên có lớp cặn bẩn. Người phụ trách nên làm gì?',
              'Suppose a two-vessel water clock in an exhibit runs slower after 3 months, with grit settling at the upper pot’s bottom. What should the staff do?'),
            [
              [q('Khắc lại vạch giờ trên bình dưới sát nhau hơn cho khớp tốc độ chậm hiện nay', 'Re-carve all hour marks closer on the lower jar to fit the slow drip'),
                q('Cặn vẫn tiếp tục bám thêm vào lỗ. Vài tuần nữa lỗ hẹp thêm thì vạch vừa khắc lại có còn đúng không?', 'Grit will keep building up in the hole. Will those newly carved marks still be right next month?')],
              [q('Bịt ống tràn lại rồi đổ nước thật cao quá mức cũ để ép nước chạy nhanh hơn qua lớp cặn', 'Plug the overflow tube and fill the pot much higher to force water past the grit'),
                q('Bịt ống tràn thì mực nước không còn cố định nữa, mà lớp cặn ở lỗ vẫn còn nguyên.', 'Plugging the overflow ruins the constant water level, and the grit still narrows the hole.')],
              [q('Lấy mũi khoan khoét lỗ đáy rộng thêm một chút cho dòng nước chảy mạnh trở lại như cũ', 'Drill the bottom hole slightly wider so the water stream returns to its old speed'),
                q('Khoét rộng lỗ sẽ làm hỏng cỡ lỗ chuẩn ban đầu; khi cặn bong ra thì đồng hồ sẽ chạy thế nào?', 'Drilling permanently alters the hole size; what happens if the grit later flakes away?')],
              [q('Tháo rửa sạch cặn ở bình và lỗ, thay nước đã lọc rồi so lại với một đồng hồ chuẩn', 'Clean grit from the pot and hole, use filtered water and check with a clock'),
                q('Rửa sạch lỗ, dùng nước lọc và kiểm lại giờ giúp đồng hồ về đúng tốc độ gốc.', 'Cleaning the hole, filtering water and rechecking restores the clock’s original pace.'), true]
            ],
            q('Cặn bám lâu ngày làm hẹp lỗ thoát nước nên đồng hồ chạy chậm dần. Cách đúng là vệ sinh sạch bình và lỗ, dùng nước sạch đã lọc rồi so lại với đồng hồ khác; không khoét hỏng lỗ hay sửa vạch.',
              'Built-up grit narrows the hole and slows the clock. Cleaning the pot and hole, using filtered water and checking against another clock fixes the cause without ruining the hole or marks.'),
            {
              svg: figA2,
              alt: q('Đồng hồ nước hai tầng có lớp cặn nâu bám ở đáy và lỗ bình trên sau 3 tháng, kèm dấu hỏi bên phải.',
                'A two-vessel water clock with brown grit settled across the bottom and hole of the upper pot after 3 months, plus a question mark on the right.')
            }),
          {
            id: 'p8wc-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Làm đồng hồ nước dễ lắm, chỉ cần lấy một bình thẳng thật to, chứa nhiều nước là chảy mạnh và chạy đều ngay.” Con trả lời bạn thế nào?',
              'Your friend says: “Making a water clock is easy: just use a huge straight pot with lots of water so it flows hard and runs evenly.” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Một chiếc bình thẳng đứng rất rộng chứa nhiều nước có lỗ nhỏ ở đáy và dấu hỏi bên phải.',
                'A very wide straight-walled pot holding lots of water with a tiny bottom hole and a question mark on the right.')
            },
            points: [
              q('Áp suất ở lỗ tuỳ độ sâu mực nước, không tuỳ bình to hay tổng lượng nước.', 'Hole pressure depends on water depth, not pot width or total volume.'),
              q('Bình thẳng dù to vẫn cạn dần, áp suất ở lỗ giảm nên nước chảy chậm dần.', 'Even a huge straight pot drains lower, cutting hole pressure so flow slows.'),
              q('Muốn chạy đều cần giữ mực bình trên cố định bằng ống tràn, hoặc bình loe để đều hơn.', 'For steady time, keep the upper level fixed with an overflow, or use a flared pot.')
            ],
            model: q('Bình to chỉ lâu hết nước thôi cậu ạ, không làm đồng hồ chạy đều đâu. Áp suất ở lỗ chỉ tuỳ độ sâu mực nước. Bình thẳng dù to vẫn cạn dần nên nước vẫn chảy chậm dần. Muốn đều cần giữ mực bình trên cố định bằng ống tràn, hoặc dùng bình loe.',
              'A huge pot just lasts longer; it will not run evenly. Hole pressure depends on water depth, not pot size. Even a big straight pot still drains lower and slows down. For steady time, keep the upper level fixed with an overflow, or use a flared pot.'),
            explain: q('Bình to chỉ giúp đồng hồ chạy được nhiều giờ hơn trước khi cạn. Chừng nào mực nước phía trên lỗ còn hạ dần thì áp suất ở lỗ vẫn giảm và nước vẫn chảy chậm dần; muốn đều phải giữ mực nước bình trên không đổi (ống tràn), hoặc dùng bình loe miệng để hạ đều hơn.',
              'A larger pot only runs longer before emptying. As long as the water level drops, hole pressure falls and outflow slows; steady time requires a constant upper level (overflow tube) or a flared pot for a steadier drop.')
          }
        ],
        mission: q('Nhờ người lớn đục một lỗ nhỏ ở đáy chai nhựa thành thẳng đã cắt bỏ phần miệng, rồi kê chai trên cốc hứng thẳng đứng. Rót nước đầy chai, đánh dấu mực nước trong chai sau mỗi phút trong 5 phút. Đo khoảng cách giữa các vạch, giải thích vì sao chúng gần nhau dần, rồi lau khô chỗ nước đổ.',
          'Ask an adult to poke one tiny hole in the bottom of a straight plastic bottle with its top cut off, and prop it over a straight catch cup. Fill the bottle, mark its water level every minute for 5 minutes, measure the gaps between marks, explain why they shrink, and wipe up any spills.')
      },
      review: {
        cards: [
          {
            id: 'p8wc-r1',
            front: q('Vì sao đồng hồ nước bình thẳng đứng chạy càng lúc càng chậm khi cạn dần?', 'Why does a straight-walled water clock run slower as it empties?'),
            back: q('Mực nước hạ thấp làm cột nước phía trên lỗ ngắn đi, áp suất ở lỗ đáy giảm nên nước chảy ra chậm dần và mỗi giờ mực nước hạ ít hơn.', 'As the level falls, the shorter water column lowers pressure at the hole, so water leaves more slowly and drops less each hour.')
          },
          {
            id: 'p8wc-r2',
            front: q('Áp suất nước ở lỗ đáy bình phụ thuộc vào yếu tố nào?', 'What decides the water pressure at a pot’s bottom hole?'),
            back: q('Với cùng một chất lỏng, áp suất chỉ phụ thuộc độ sâu mực nước tính từ mặt thoáng tới lỗ, không phụ thuộc bình rộng hay hẹp hay tổng lượng nước.', 'For the same liquid, pressure depends only on water depth above the hole, not on pot width or total water volume.')
          },
          {
            id: 'p8wc-r3',
            front: q('Người xưa sửa lỗi chạy chậm dần của đồng hồ nước bằng hai cách nào?', 'What two ways did ancient makers use to fix a slowing water clock?'),
            back: q('Một là làm bình loe miệng như đồng hồ Karnak để mực nước hạ đều hơn; hai là dùng ống tràn giữ mực nước bình trên không đổi để bình dưới dâng đều.', 'Either flare the pot wider at the top like Karnak so the level falls steadier, or hold an upper pot level with an overflow so a lower jar fills evenly.')
          },
          {
            id: 'p8wc-r4',
            front: q('Chén đồng thủng đáy ở Đàng Ngoài báo giờ theo cách nào?', 'How did the pierced bronze bowl in Dang Ngoai mark each hour?'),
            back: q('Đặt chén rỗng nổi trên mặt nước; nước chui qua lỗ đáy làm chén nặng dần, đầy rồi chìm hẳn xuống đáy, lính gõ kẻng báo giờ và vớt chén thả lại.', 'Floated empty on water, the bowl takes water through its bottom hole, grows heavier and sinks when full; a guard strikes a gong and resets it.')
          },
          {
            id: 'p8wc-r5',
            front: q('Trời lạnh và cặn bẩn ảnh hưởng thế nào tới đồng hồ nước?', 'How do cold weather and grit affect a water clock?'),
            back: q('Nước lạnh sánh hơn nên qua lỗ nhỏ chậm hơn; cặn bẩn bám làm hẹp lỗ. Cả hai đều làm đồng hồ chạy chậm và báo giờ trễ.', 'Cold water is more viscous and drips slower; grit narrows the hole. Both slow the clock down so it reports time late.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

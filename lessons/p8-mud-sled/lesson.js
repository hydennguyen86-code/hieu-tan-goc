/* Lesson: p8-mud-sled — Lướt ván trên bùn: sao gối trên ván không lún mà chân kia lại cần lún? /
 * Mud sleds: why must one knee stay up while the other foot sinks?
 * Ba ý vật lí: (1) áp suất p = F/S trên mặt bùn mềm (chân nhỏ lún sâu, chiếc mong rộng nằm trên mặt);
 * (2) chân đạp cần lún nhẹ để bùn phía sau giữ chân đẩy ván tới, còn mặt ván nhẵn và mũi cong giảm ma sát và tránh cắm bùn;
 * (3) rút chân khó hơn dẫm xuống do khoảng áp suất thấp dưới đế, khí hay nước len vào thì hết lực giữ (tiếng “ọp”), bùn nhiều nước yếu hơn;
 * tính sức chở mong, đọc bảng chọn ván và xử trí an toàn trên bãi bùn (bài mở rộng phần Áp suất, KHTN 8).
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Tuổi Trẻ 12/09/2020, https://tuoitre.vn/truot-van-san-bat-ca-20200912103748522.htm [trích]:
 *   bãi biển Mỏ Ó; bùn lún gần tới gối; mỗi cú đạp lướt tới 3 m.
 * - Nhân Dân 18/06/2023, https://nhandan.vn/di-mong-tren-bien-bai-boi-post758281.html [trích]:
 *   ván dày cỡ 3 cm, dài hơn 1 m, rộng chừng 50 cm; mũi hơ lửa uốn cong; mặt dưới bào láng.
 * - Tiền Phong 04/05/2026, https://tienphong.vn/ky-la-cuoc-dua-luot-van-tren-bun-post1840513.tpo [trích]:
 *   Trần Đề nay thuộc Cần Thơ; ván rộng khoảng 30 cm; đạp xa 2–3 m; hội đua mong.
 * - Godon và cộng sự 2022, An Insight on Mud Behavior Upon Stepping, https://doi.org/10.1109/lra.2022.3194667 [trích]:
 *   rút chân tạo lực hút; không khí lọt xuống dưới chân thì lực hút mất; bùn nhiều nước chịu lực kém.
 * - Huang 2026, https://arxiv.org/html/2604.12006 [trích]:
 *   lực đỡ tăng theo diện tích tiếp xúc; khi rút chân có khoảng áp suất thấp dưới đế.
 * - Cảnh sát biển Anh (HM Coastguard), https://hmcoastguard.uk/coastguard-episode-one và
 *   https://hmcoastguard.uk/news/ready-respond-skills-save-lives-coast [trích]:
 *   không vùng vẫy, trải rộng trọng lượng, người khác không lao ra; giày bùn, cáng rộng.
 * - Kiến thức chung: số cứu nạn cứu hộ 114 ở Việt Nam, chân chim ngón dài xoè rộng trên bãi bùn và xe trượt bùn vịnh Bridgwater (Anh).
 *
 * Quy ước tính toán: mọi cân nặng, kích thước ván trong bài tập, bảng bốn tấm ván và tình huống đều là giả sử
 * (ghi rõ trên màn hình); lấy 1 kg nặng khoảng 10 N và 1 Pa = 1 N/m². */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-mud-sled/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    mud = D.mud, sled = D.sled, personStand = D.personStand, personSled = D.personSled,
    footInMud = D.footInMud;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', WOOD = '#d97706', WOOD_LIGHT = '#fde68a',
    ORANGE = '#ea580c', GREY = '#cbd5e1', MUD = '#b08d6a', MUD_DARK = '#78563a',
    MUD_DEEP = '#8c6a4a', ALU = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|cm²|cm|mm|m|kg|Pa|N\/m²|N\/kg|N)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m²|cm²|cm|mm|m|kg|Pa|N\/m²|N\/kg|N)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: bare foot deep in mud with upward pull arrow + sled nearby + ? ---------- */
  var figHook = card(
    mud(14, 132, 268, 66, { deepLayer: true }) +
    footInMud(116, 132, 34, { lift: 0 }) +
    go(174, 120, 174, 64, RED, 5) +
    sled(244, 134, 72, { handleH: 26, thick: 6 }) +
    same(342, 108, '?', RED, 40),
    220
  );

  /* ---------- learning part 1: p = F/S, mud bearing limit, real mong dimensions ---------- */
  var figPressure = card(
    same(200, 32, 'p = F / S', INK, 24) +
    mud(14, 144, 176, 48, { deepLayer: true }) +
    rect(84, 132, 32, 42, WOOD_LIGHT, WOOD, 2.5, 4) +
    go(100, 62, 100, 122, RED, 5) +
    mud(210, 144, 176, 48, { deepLayer: true }) +
    rect(240, 136, 116, 14, WOOD_LIGHT, WOOD, 2.5, 4) +
    go(298, 62, 298, 122, RED, 5) +
    path('M200,48 V192', GREY, 2) +
    lab(100, 218, 'S nhỏ: p lớn', 'small S: high p', RED) +
    lab(300, 218, 'S lớn: p nhỏ', 'wide S: low p', GREEN),
    252
  );

  var figMudLimit = card(
    rect(14, 116, 176, 38, MUD, null, 0, 4) +
    rect(14, 152, 176, 40, MUD_DEEP, null, 0, 4) +
    path('M14,116 H190', MUD_DARK, 3) +
    rect(46, 104, 112, 16, WOOD_LIGHT, WOOD, 2.5, 4) +
    rect(210, 116, 176, 38, MUD, null, 0, 4) +
    rect(210, 152, 176, 40, MUD_DEEP, null, 0, 4) +
    path('M210,116 H386', MUD_DARK, 3) +
    rect(282, 104, 32, 54, WOOD_LIGHT, WOOD, 2.5, 4) +
    go(298, 52, 298, 96, RED, 5) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'đỡ nổi trên', 'held on top', GREEN) +
    lab(300, 218, 'lún sâu hơn', 'sinks deeper', RED),
    252
  );

  var figMongSize = card(
    lab(200, 28, 'dài 1–2 m, rộng 30–50 cm', '1–2 m long, 30–50 cm wide', BLUE) +
    path('M88,72 H312 M88,66 V78 M312,66 V78', BLUE, 2.5) +
    mud(14, 150, 372, 42, { wet: true }) +
    sled(200, 152, 224, { thick: 10, handleH: 40 }) +
    lab(200, 218, 'chiếc mong dày cỡ 3 cm', 'mud sled ~3 cm thick', ORANGE),
    252
  );

  /* ---------- learning part 2: pushing foot grips, smooth & curved nose, suction, pop release ---------- */
  var figPushFoot = card(
    mud(14, 140, 372, 52, { deepLayer: true }) +
    personSled(204, 140, { sledSink: 3, footSink: 20, len: 112 }) +
    go(142, 166, 92, 166, RED, 5) +
    go(284, 114, 344, 114, GREEN, 5) +
    lab(200, 218, 'chân cắm bùn để đẩy tới', 'foot grips mud to push', GREEN),
    252
  );

  var figSmoothNose = card(
    mud(14, 142, 372, 50, { wet: true }) +
    sled(184, 144, 196, { thick: 10, handleH: 38 }) +
    path('M92,150 H264', WATER, 3.5, ' stroke-linecap="round"') +
    go(296, 102, 336, 86, ORANGE, 4) +
    go(296, 128, 358, 128, BLUE, 5) +
    lab(200, 218, 'bào nhẵn và mũi cong lên', 'smooth base, curved nose', BLUE),
    252
  );

  var figSuction = card(
    mud(14, 118, 372, 74, { deepLayer: true }) +
    footInMud(196, 118, 36, { lift: 8, suction: true }) +
    go(268, 108, 268, 52, RED, 5) +
    go(132, 74, 132, 110, BLUE, 4) +
    go(238, 74, 238, 110, BLUE, 4) +
    lab(200, 218, 'dưới đế có áp suất thấp', 'low pressure under sole', RED),
    252
  );

  var figPopRelease = card(
    mud(14, 118, 372, 74, { deepLayer: true }) +
    footInMud(196, 118, 34, { lift: 18, air: true }) +
    path('M136,102 Q150,134 168,148', SURF, 3.5, ' stroke-linecap="round"') +
    go(268, 106, 268, 52, GREEN, 5) +
    lab(200, 218, 'khí, nước vào: nghe “ọp”', 'air/water enters: “pop”', GREEN),
    252
  );

  /* ---------- learning part 3: wet mud weaker, estimation formula, UK rescue gear ---------- */
  var figWetMud = card(
    mud(14, 136, 176, 56, { deepLayer: true }) +
    rect(78, 116, 48, 30, WOOD_LIGHT, WOOD, 2.5, 4) +
    mud(210, 136, 176, 56, { wet: true }) +
    dot(246, 86, 5, WATER, SURF) + dot(346, 78, 5, WATER, SURF) + dot(354, 106, 4, WATER, SURF) +
    rect(274, 140, 48, 34, WOOD_LIGHT, WOOD, 2.5, 4) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'bùn ít nước', 'drier mud', GREEN) +
    lab(300, 218, 'nhiều nước', 'more water', RED),
    252
  );

  var figEstimate = card(
    rect(44, 34, 312, 66, '#eff6ff', BLUE, 2.5, 12) +
    lab(200, 60, '1 kg nặng ≈ 10 N', '1 kg weighs ≈ 10 N', BLUE) +
    rect(44, 118, 312, 66, '#f0fdf4', GREEN, 2.5, 12) +
    same(200, 159, 'p = F / S', GREEN, 26) +
    lab(200, 218, 'so p với mức bùn chịu', 'check p vs mud limit', INK),
    252
  );

  var figRescueGear = card(
    mud(14, 146, 176, 46, { wet: true }) +
    rect(34, 138, 56, 10, BLUE, INK, 2, 3) + rect(44, 114, 24, 24, BLUE, INK, 2, 4) +
    rect(108, 138, 56, 10, BLUE, INK, 2, 3) + rect(118, 114, 24, 24, BLUE, INK, 2, 4) +
    mud(210, 146, 176, 46, { wet: true }) +
    rect(232, 134, 132, 14, ORANGE, LINE, 2.5, 6) +
    path('M220,141 H232 M364,141 H376', LINE, 4, ' stroke-linecap="round"') +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'giày đi bùn', 'mud shoes', BLUE) +
    lab(300, 218, 'cáng cứu hộ', 'wide stretcher', ORANGE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    mud(14, 118, 176, 36, { wet: true }) +
    personSled(104, 118, { sledSink: 2, footSink: 12, len: 86 }) +
    mud(210, 118, 176, 36, { deepLayer: true }) +
    footInMud(298, 118, 22, { lift: 6, suction: true }) +
    path('M200,14 V160', GREY, 2) +
    lab(100, 180, 'S lớn: p nhỏ', 'wide S: low p', GREEN) +
    lab(300, 180, 'rút chân khó', 'hard to pull', RED) +
    lab(100, 232, 'nhẵn và cong', 'smooth, bent', BLUE) +
    lab(300, 232, 'an toàn: 114', 'safety: 114', ORANGE),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    mud(14, 134, 176, 58, { deepLayer: true }) +
    personStand(102, 134, { sink: 32 }) +
    mud(210, 134, 176, 58, { deepLayer: true }) +
    personSled(284, 134, { sledSink: 3, footSink: 14, len: 88 }) +
    same(362, 54, '?', RED, 36) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'đi chân trần', 'barefoot', RED) +
    lab(300, 218, 'quỳ trên ván', 'on mud sled', BLUE),
    252
  );

  var figC2 = card(
    mud(14, 122, 246, 68, { deepLayer: true }) +
    rect(260, 114, 126, 76, '#d6d3d1', LINE, 2, 4) +
    rect(260, 110, 126, 8, GREEN, null, 0, 2) +
    rect(112, 130, 56, 26, BLUE, INK, 2, 8) +
    rect(118, 110, 26, 24, '#93c5fd', INK, 2, 4) +
    same(324, 72, '?', RED, 38) +
    lab(200, 218, 'lấy giày ra sao cho nhẹ?', 'how to free the shoe?', RED),
    252
  );

  /* figP1: connect question — four stances A, B, C, D with visibly different sizes, neutral styling */
  var figP1 = card(
    lab(200, 26, 'nặng 540 N, diện tích (m²)', '540 N, contact area (m²)', INK) +
    same(54, 80, 'A', INK, 22) +
    same(148, 80, 'B', INK, 22) +
    same(242, 80, 'C', INK, 22) +
    same(336, 80, 'D', INK, 22) +
    rect(12, 92, 376, 96, MUD, null, 0, 8) +
    rect(45, 127, 18, 26, '#fef3c7', INK, 2, 4, ' class="pad" data-id="A" data-area="0.02"') +
    rect(128, 127, 18, 26, '#fef3c7', INK, 2, 4, ' class="pad" data-id="B1" data-area="0.02"') +
    rect(150, 127, 18, 26, '#fef3c7', INK, 2, 4, ' class="pad" data-id="B2" data-area="0.02"') +
    rect(213, 108, 58, 64, '#fef3c7', INK, 2, 6, ' class="pad" data-id="C" data-area="0.30"') +
    rect(298, 101, 76, 78, '#fef3c7', INK, 2, 6, ' class="pad" data-id="D" data-area="0.45"') +
    lab(54, 218, '0,02', '0.02', BLUE) +
    lab(148, 218, '0,04', '0.04', BLUE) +
    lab(242, 218, '0,30', '0.30', BLUE) +
    lab(336, 218, '0,45', '0.45', BLUE),
    252
  );

  var figP2 = card(
    mud(14, 142, 176, 50, { wet: true }) +
    sled(102, 144, 124, { thick: 10, handleH: 34 }) +
    mud(210, 142, 176, 50, { wet: true }) +
    sled(298, 144, 124, { thick: 10, handleH: 34, fill: ALU, stroke: LINE }) +
    same(358, 56, '?', RED, 36) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'ván gỗ', 'wood sled', ORANGE) +
    lab(300, 218, 'ván nhôm', 'aluminium', LINE),
    252
  );

  var figP3 = card(
    mud(14, 144, 372, 48, { wet: true }) +
    personSled(180, 144, { sledSink: 2, secondBoard: true, len: 104 }) +
    same(342, 92, '?', RED, 38) +
    lab(200, 218, 'chân đạp trên ván nhẵn?', 'push foot on smooth sled?', RED),
    252
  );

  var figP4 = card(
    mud(12, 148, 176, 44, { deepLayer: true }) +
    sled(100, 150, 132, { thick: 8, handleH: 30 }) +
    personStand(84, 142, { sink: 0 }) +
    rect(122, 118, 26, 22, '#fde68a', ORANGE, 2, 4) +
    lab(290, 46, '1,2 m × 0,4 m', '1.2 m × 0.4 m', BLUE) +
    lab(290, 104, 'mong 8 kg', 'sled 8 kg', ORANGE) +
    lab(290, 160, 'người 52 kg', 'fisher 52 kg', INK) +
    lab(200, 222, '≤ 1 500 Pa: thêm mấy kg cá?', '≤ 1,500 Pa: extra kg fish?', RED),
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

  /* figP6: neutral table of four made-up boards; every row uses identical styling */
  var P6_ROWS = [
    ['A', '0,30', '0.30', 640, 4],
    ['B', '0,60', '0.60', 690, 9],
    ['C', '1,20', '1.20', 880, 28],
    ['D', '0,42', '0.42', 660, 6]
  ];
  var figP6 = card(
    lab(200, 26, '4 tấm ván (giả sử)', '4 boards (assumed)', BLUE) +
    same(120, 86, 'S (m²)', INK, 22) +
    same(232, 86, 'F (N)', INK, 22) +
    lab(334, 76, 'ván (kg)', 'sled (kg)', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 112 + i * 60;
      return rect(12, y0, 376, 54, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-board="' + r[0] + '" data-s="' + r[2] + '" data-f="' + r[3] + '" data-m="' + r[4] + '"') +
        same(38, y0 + 35, r[0], INK, 22) +
        lab(120, y0 + 21, r[1], r[2], BLUE) +
        same(232, y0 + 35, String(r[3]), BLUE, 22) +
        same(334, y0 + 35, String(r[4]), INK, 22);
    }).join(''),
    360
  );

  var figA1 = card(
    mud(14, 144, 372, 48, { deepLayer: true }) +
    rect(48, 134, 132, 12, ORANGE, LINE, 2, 5) +
    path('M72,134 L120,122 L152,132', BLUE, 10, ' stroke-linecap="round"') +
    dot(162, 118, 9, '#fdba74', INK) +
    personStand(272, 144, { sink: 34, shirt: ORANGE }) +
    same(352, 76, '?', RED, 38) +
    lab(200, 218, 'vì sao dùng cáng rộng?', 'why use a wide stretcher?', BLUE),
    252
  );

  var figA2 = card(
    mud(14, 144, 232, 48, { wet: true }) +
    rect(14, 132, 68, 14, WATER, null, 0, 4) +
    path('M14,132 H82', SURF, 3) +
    personStand(152, 144, { sink: 36, shirt: ORANGE }) +
    rect(246, 128, 140, 64, '#d6d3d1', LINE, 2, 4) +
    rect(246, 124, 140, 8, GREEN, null, 0, 2) +
    personStand(298, 124, { sink: 0, shirt: BLUE }) +
    same(358, 72, '?', RED, 36) +
    lab(200, 218, 'triều lên, nên làm gì?', 'tide rising—what to do?', RED),
    252
  );

  var figA3 = card(
    mud(14, 146, 372, 46, { wet: true }) +
    sled(74, 148, 84, { thick: 8, handleH: 28 }) +
    sled(252, 148, 210, { thick: 12, handleH: 34 }) +
    same(252, 72, '3 m × 1 m', INK, 22) +
    same(356, 72, '?', RED, 36) +
    lab(200, 218, 'ván càng to càng tốt?', 'is bigger always better?', RED),
    252
  );

  var altPressure = q('Cùng áp lực ép xuống bùn: mặt nhỏ lún sâu vì áp suất lớn, mặt rộng lún nông vì áp suất nhỏ, phía trên ghi p = F / S.',
    'Equal downward force on mud: a narrow contact sinks deep from high pressure while a wide board stays shallow from low pressure, with p = F / S above.');
  var altPushFoot = q('Ngư dân quỳ một gối trên chiếc mong, chân kia cắm nhẹ xuống bùn với mũi tên đạp về sau và mũi tên ván lướt tới.',
    'A fisher kneels on a mud sled with the free foot planted slightly in mud, a red backward push arrow and a green forward glide arrow.');
  var altSuction = q('Bàn chân đang nhấc khỏi lớp bùn đặc, dưới đế có khoảng áp suất thấp và các mũi tên áp suất bên ngoài ép xuống.',
    'A foot lifting out of thick mud, showing a low-pressure pocket under the sole and downward outside-pressure arrows.');
  var altRescueGear = q('Bên trái là đôi giày đi bùn đế rộng. Bên phải là chiếc cáng cứu hộ bản rộng đặt trên mặt bùn.',
    'On the left, a pair of wide-soled mud shoes. On the right, a broad orange rescue stretcher resting on mud.');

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
    id: 'p8-mud-sled',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần Áp suất. Sao chiếc mong rộng nằm trên bùn, còn chân đạp lại cần lún nhẹ?',
      'An extension of Surface pressure. Why does a wide mud sled stay up while the pushing foot sinks slightly?'),
    terms: [
      q('chiếc mong (ván trượt bùn)', 'mud sled (mud board)'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'contact area'),
      q('ma sát', 'friction'),
      q('vùng áp suất thấp', 'low-pressure zone')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTC14', verified: '2026-12-27', title: q('Trượt ván bắt hải sản', 'Catching seafood on mud boards (Vietnamese)'), url: 'https://www.youtube.com/watch?v=huYT4fsDLak' },
      { kind: 'video', lang: 'en', source: 'Vintage TV Club', verified: '2026-12-27', title: q('Xe trượt bùn ở Somerset (tiếng Anh)', 'Mud Horse Fishing in Somerset'), url: 'https://www.youtube.com/watch?v=nicPg17Uy6M' }
    ],
    steps: {
      hook: {
        scenario: q('Ở bãi biển Mỏ Ó (Trần Đề, trước thuộc Sóc Trăng, nay thuộc Cần Thơ), khi thuỷ triều rút, bãi bùn mềm lún tới gối. Ngư dân quỳ một gối lên chiếc mong gỗ, hai tay vịn, chân kia đạp bùn cho ván lướt 2 đến 3 m mỗi nhịp.',
          'At Mo O beach (Tran De, formerly Soc Trang, now Can Tho), low tide leaves soft mud knee-deep. Fishers rest one knee on a wooden mud sled, hold its handle, and push off the mud to glide 2 to 3 m per stroke.'),
        prompt: q('Nếu đi bộ chân trần qua bãi bùn đặc ấy, lúc nào bàn chân thấy bị níu nặng nhất?',
          'If someone walks barefoot across that thick mud, when does a foot feel held back the hardest?'),
        figure: {
          svg: figHook,
          alt: q('Bàn chân trần lún sâu trong lớp bùn đặc có mũi tên đỏ kéo lên, cạnh đó là chiếc mong nhỏ và dấu hỏi bên phải.',
            'A bare foot sunk deep in thick mud with a red upward pull arrow, a small mud sled nearby and a question mark on the right.')
        },
        options: [
          { text: q('Lúc mới đặt bàn chân chạm nhẹ mặt bùn', 'When the foot first touches the mud surface') },
          { text: q('Lúc kéo bàn chân từ dưới bùn đặc lên', 'When pulling the foot back up out of thick mud') },
          { text: q('Lúc đứng yên chờ chân không lún thêm', 'When standing still once the foot stops sinking') }
        ],
        answer: 1,
        reveal: q('Lúc kéo chân lên mới thấy nặng như bị bùn níu chặt. Đi bộ trên bùn tốn sức ở cả hai việc là dẫm xuống rồi nhấc lên. Vậy sao chiếc mong gỗ chỉ dày cỡ 3 cm đỡ được cả người trên mặt bùn, còn chân kia lại cần chạm bùn?',
          'Pulling the foot back up feels heaviest, as if the mud grips it tight. Walking in mud drains energy twice, sinking in and pulling out. So how does a 3 cm wooden sled hold a fisher up while the other foot still needs the mud?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán độ lún và đọc dấu vết trên bãi bùn. Mọi tình huống đều là mô hình giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games below let you predict sink depth and read clues on a mudflat. Every case is a made-up model. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-mud-sled/lab',
        tasks: [
          { id: 'p8ms-t1', auto: true, text: q('Mở Lún sâu hay nông hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sink deeper or shallower? Get 4 cases right on the first guess.') },
          { id: 'p8ms-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8ms-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: cùng một người đứng trên bãi bùn mềm, điều gì quyết định vết lún sâu hay nông?', 'Answer for yourself, then tick: for the same person on soft mud, what decides whether the print is deep or shallow?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bàn chân lún sâu còn ván rộng nằm trên mặt?', 'Why do bare feet sink while a wide board stays up?'),
            items: [
              {
                svg: figPressure,
                alt: altPressure,
                text: q('Áp suất p = F/S là áp lực chia diện tích bị ép, đo bằng Pa (N/m²).',
                  'Pressure p = F/S is pressing force divided by contact area, measured in pascals (N/m²).')
              },
              {
                svg: figMudLimit,
                alt: q('Bên trái tấm rộng nằm trên lớp bùn mềm. Bên phải khối nhỏ lún xuống tận lớp bùn sâu đặc hơn.',
                  'On the left, a wide board rests on soft top mud. On the right, a narrow block sinks down to denser mud.'),
                text: q('Bùn mềm chỉ đỡ được tới một mức áp suất; vượt mức ấy, vật lún tới lớp bùn đặc hơn.',
                  'Soft mud supports pressure only up to a limit; beyond it, an object sinks down to firmer mud.')
              },
              {
                svg: figMongSize,
                alt: q('Chiếc mong gỗ dài 1 đến 2 m, rộng 30 đến 50 cm, dày cỡ 3 cm, có thanh vịn và mũi cong lên.',
                  'A wooden mud sled 1 to 2 m long, 30 to 50 cm wide and about 3 cm thick, with a handle and curved nose.'),
                text: q('Chiếc mong Mỏ Ó dài khoảng 1 đến 2 m, rộng 30 đến 50 cm, dày cỡ 3 cm.',
                  'A Mo O mud sled runs about 1 to 2 m long, 30 to 50 cm wide, and around 3 cm thick.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Ở vịnh Bridgwater (Anh), ngư dân cũng đẩy xe trượt bùn trên bãi triều rộng, dùng chung nguyên lí với chiếc mong Mỏ Ó.',
              'In Bridgwater Bay (England), fishers also push wooden mud horses across tidal mudflats, using the same idea as Mo O sleds.')
          },
          {
            type: 'check',
            question: mc('p8ms-c1', 'explain',
              q('Giả sử một chú nặng 60 kg đi chân trần trên bãi bùn thì lún tới gối, còn quỳ một gối lên chiếc mong thì ván chỉ hằn rãnh nông. Vì sao?',
                'Suppose a 60 kg fisher walking barefoot on mud sinks knee-deep, while kneeling on a mud sled leaves only a shallow track. Why?'),
              [
                [q('Chiếc mong gánh bớt hơn nửa cân nặng của chú nên lực ép xuống bùn nhỏ đi', 'The sled removes over half the fisher’s weight, cutting downward force on mud'),
                  q('Chiếc mong và người vẫn nằm chung trên bùn. Đặt thêm ván có làm tổng trọng lượng giảm đi không?', 'Both sled and fisher still rest on the mud. Does adding a board reduce their total weight?')],
                [q('Bãi bùn chỗ đặt chiếc mong chắc hơn hẳn chỗ bàn chân chú vừa bước qua', 'The mud under the sled happens to be much firmer than where the bare feet stepped'),
                  q('Đề xét trên cùng một bãi bùn mềm. Con so diện tích chạm bùn của bàn chân và của chiếc mong.', 'Both happen on the same soft mudflat. Compare the contact area of a bare foot and a sled.')],
                [q('Tấm ván có diện tích chạm bùn lớn hơn nhiều nên áp suất đè xuống nhỏ đi', 'The wide board spreads weight over a much larger area, lowering pressure on mud'),
                  q('Cùng trọng lượng người, mặt ván rộng hơn bàn chân nhiều lần nên áp suất p = F/S giảm mạnh.', 'With the same body weight, the broad board makes p = F/S much smaller than bare feet do.'), true]
              ],
              q('Áp suất bằng áp lực chia diện tích bị ép (p = F/S). Bàn chân nhỏ dồn cả trọng lượng vào chỗ hẹp nên áp suất lớn và lún sâu. Chiếc mong trải lực ra mặt rộng nên áp suất nhỏ, nằm được trên mặt bùn.',
                'Pressure equals force divided by area (p = F/S). A small bare foot concentrates weight into high pressure and sinks deep, whereas a broad sled spreads it into low pressure and stays on top.'),
              {
                svg: figC1,
                alt: q('Bên trái người đi chân trần lún sâu trong bùn. Bên phải cùng người ấy quỳ trên chiếc mong chỉ hằn rãnh nông, kèm dấu hỏi.',
                  'On the left, a barefoot fisher sinks deep in mud. On the right, the same fisher kneels on a mud sled leaving a shallow track, with a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Chân đạp và lực giữ khi rút chân khỏi bùn', 'The pushing foot and why mud grips when lifting'),
            items: [
              {
                svg: figPushFoot,
                alt: altPushFoot,
                text: q('Chân đạp cần lún nhẹ vào bùn để lớp bùn phía sau giữ bàn chân khi người đẩy ván tới.',
                  'The pushing foot needs to sink slightly so mud behind it holds the foot while driving the sled ahead.')
              },
              {
                svg: figSmoothNose,
                alt: q('Chiếc mong mặt dưới bào nhẵn trượt trên lớp bùn ướt có mũi cong lên phía trước.',
                  'A smooth-bottomed mud sled gliding across wet mud with its front nose curved upward.'),
                text: q('Mặt ván bào nhẵn gặp bùn ướt nên ma sát nhỏ, còn mũi ván uốn cong để không cắm xuống bùn.',
                  'A smooth board has low friction on wet mud, while its curved nose stops it from digging in.')
              },
              {
                svg: figSuction,
                alt: altSuction,
                text: q('Khi nhấc chân, dưới đế xuất hiện khoảng áp suất thấp; bùn đặc tràn vào chậm nên giữ chặt chân.',
                  'Lifting a foot creates low pressure under the sole; thick mud flows in slowly and holds the foot back.')
              },
              {
                svg: figPopRelease,
                alt: q('Không khí và nước len vào khe hở xuống dưới bàn chân đang nhấc lên trong bùn, mũi tên xanh chỉ lên.',
                  'Air and water slip down into the gap beneath a lifting foot in mud, with a green upward arrow.'),
                text: q('Khi khí hay nước len vào dưới chân, áp suất hai phía bớt chênh, lực giữ mất và nghe tiếng “ọp”.',
                  'Once air or water slips beneath the foot, pressure evens out, the grip breaks, and you hear a “pop”.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Chỉ người nặng mới lún xuống bùn? Không hẳn. Độ lún tuỳ cả lực ép lẫn diện tích chạm bùn, không chỉ tuỳ cân nặng.',
              'Do only heavy people sink in mud? Not really. Sinking depends on both force and contact area, not just body weight.')
          },
          {
            type: 'check',
            question: mc('p8ms-c2', 'real-world',
              q('Giả sử giày của con mắc trong lớp bùn đặc ở mép ruộng, con đang đứng trên bờ chắc. Muốn lấy giày lên ít tốn sức nhất, nên làm gì?',
                'Suppose your shoe is stuck in thick mud at a field edge while you stand on firm ground. What is the easiest way to get it out?'),
              [
                [q('Lắc nhẹ quanh cổ giày cho khí hay nước len xuống dưới đế rồi mới nhấc lên', 'Wiggle the shoe gently so air or water slips under the sole, then lift it out'),
                  q('Khí hay nước len được xuống dưới đế làm mất chênh lệch áp suất nên giày rời khỏi bùn dễ dàng.', 'Air or water reaching under the sole breaks the pressure difference, freeing the shoe easily.'), true],
                [q('Nắm cổ giày rồi giật thật mạnh theo phương thẳng đứng lên trên một lần cho dứt', 'Grab the top of the shoe and yank straight upward as hard as possible in one pull'),
                  q('Kéo giật thẳng lên tạo khoảng áp suất thấp mạnh hơn dưới đế giày. Bùn có kịp chảy vào lấp chỗ trống không?', 'Yanking straight up creates an even lower-pressure gap under the sole. Can thick mud rush in fast enough?')],
                [q('Ấn chiếc giày lún sâu thêm xuống bùn một đoạn nữa rồi mới bắt đầu kéo lên', 'Press the shoe even deeper into the thick mud first before pulling it back up'),
                  q('Ấn sâu thêm thì lớp bùn phủ quanh giày dày và chặt hơn. Việc rút giày lúc đó dễ hay khó hơn?', 'Pushing deeper buries the shoe under even more thick mud. Does that make pulling it out easier or harder?')],
                [q('Đắp thêm nhiều bùn đặc bám kín quanh miệng giày để có điểm tì khi kéo lên', 'Pack extra thick mud tightly around the shoe collar to get a firmer grip when pulling'),
                  q('Đắp thêm bùn kín quanh giày càng ngăn không khí và nước lọt xuống dưới đế.', 'Packing more thick mud around the shoe blocks air and water from reaching under the sole even more.')]
              ],
              q('Khi nhấc giày khỏi bùn đặc, dưới đế có vùng áp suất thấp nên bùn như níu chặt lại. Lắc nhẹ tạo khe hở cho khí hoặc nước len vào dưới đế, làm áp suất hai phía cân bằng rồi nhấc lên rất nhẹ.',
                'Lifting a shoe from thick mud leaves a low-pressure gap beneath the sole that holds it back. Wiggling opens a gap for air or water to slip underneath, balancing the pressure so it lifts out easily.'),
              {
                svg: figC2,
                alt: q('Chiếc giày xanh mắc sâu trong lớp bùn đặc sát bờ đất chắc màu xám xanh, bên trên có dấu hỏi.',
                  'A blue shoe stuck deep in thick mud beside a firm bank, with a question mark above.')
              })
          },
          {
            type: 'chain',
            title: q('Nước trong bùn, cách tính sức chở và an toàn', 'Water in mud, load limits and staying safe'),
            items: [
              {
                svg: figWetMud,
                alt: q('Cùng một khối gỗ: bên trái trên bùn ít nước lún nông, bên phải trên bùn nhiều nước lún sâu hơn hẳn.',
                  'The same wooden block sinks shallowly in drier mud on the left, and sinks much deeper in wetter mud on the right.'),
                text: q('Bùn càng pha nhiều nước thì càng yếu, chịu áp suất kém hơn nên vật càng dễ lún sâu.',
                  'The more water mixed into mud, the weaker it becomes, so it bears less pressure and objects sink deeper.')
              },
              {
                svg: figEstimate,
                alt: q('Hai khung công thức: 1 kg nặng khoảng 10 N và p = F / S để so với mức bùn chịu.',
                  'Two formula boxes: 1 kg weighs about 10 N, and p = F / S to compare with the mud limit.'),
                text: q('Khi ước tính, lấy 1 kg nặng khoảng 10 N rồi chia tổng áp lực F cho diện tích S.',
                  'For estimates here, take 1 kg as about 10 N, then divide total pressing force F by area S.')
              },
              {
                svg: figRescueGear,
                alt: altRescueGear,
                text: q('Đội cứu hộ bờ biển Anh mang giày bùn và dùng cáng rộng trên bãi lầy để giữ an toàn.',
                  'UK coastal rescue teams wear mud shoes and bring wide stretchers on mudflats to work safely.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Kéo giật chân thẳng lên giúp rút khỏi bùn nhanh nhất? Sai. Kéo giật làm áp suất dưới đế giảm mạnh hơn, càng bị giữ chặt.',
              'Is yanking straight up the fastest way out of mud? No. Yanking drops pressure under the foot even more, tightening the grip.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không tự xuống bãi bùn, đầm lầy. Lỡ lún thì gọi to, ngả ra sau cho trải rộng, đừng giãy. Người ngoài không lao ra, gọi người lớn và 114.',
              'Never enter mudflats or marshes. If stuck, shout, lean back to spread weight, and do not thrash. Others stay back and call adults and 114.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái ngư dân đi mong có S lớn nên p nhỏ, mặt ván nhẵn và mũi cong. Bên phải bàn chân rút lên khỏi bùn bị giữ và nhắc gọi 114 khi gặp nạn.',
            'On the left, a mud sledder with wide area, low pressure, smooth curved board. On the right, a foot gripped when lifting and a 114 safety reminder.')
        },
        keyPoints: [
          { svg: figPressure, alt: altPressure, text: q('Mặt ván rộng giảm áp suất p = F/S nên nằm trên bùn.', 'A wide sled lowers pressure p = F/S so it stays on top.') },
          { svg: figPushFoot, alt: altPushFoot, text: q('Chân đạp lún nhẹ để bám bùn; ván nhẵn, mũi cong dễ lướt.', 'The pushing foot sinks slightly for grip; smooth curved sleds glide easily.') },
          { svg: figSuction, alt: altSuction, text: q('Khi nhấc chân, áp suất thấp dưới đế khiến bùn đặc níu chặt.', 'Lifting creates low pressure under the foot, making thick mud hold on.') },
          { svg: figRescueGear, alt: altRescueGear, text: q('Không tự xuống bãi bùn; khi gặp nạn hãy gọi người lớn, 114.', 'Stay off mudflats; in a mud emergency, call adults and 114.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Bài này mở rộng bài Áp suất trên một bề mặt: chiếc mong giảm áp suất p = F/S nhờ mặt ván rộng, giống ván trượt tuyết hay bánh xích đỡ lún.', 'This extends Surface pressure: a mud sled lowers pressure p = F/S using wide area, just as skis or tank tracks reduce sinking.') },
          { lesson: 'p8-fluid-pressure', note: q('Cảm giác bùn giữ chặt khi nhấc chân liên quan tới chênh lệch giữa khoảng áp suất thấp dưới đế và áp suất bên ngoài.', 'The gripping pull when lifting a foot comes from the gap between low pressure under the sole and higher outside pressure.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ms-p1', 'connect',
            q('Nối với bài Áp suất trên một bề mặt. Cùng một người nặng 540 N thử bốn cách đứng trên bùn (giả sử) với diện tích chạm bùn như hình. Cách nào tạo áp suất nhỏ nhất?',
              'Link to Surface pressure. The same 540 N person tries four stances on mud (assumed) with contact areas shown. Which stance gives the smallest pressure?'),
            [
              [q('Cách A có diện tích chạm bùn 0,02 m²', 'Stance A with contact area 0.02 m²'),
                q('Con tính thử 540 : 0,02 = 27 000 Pa. Diện tích nhỏ nhất có cho áp suất nhỏ nhất không?', 'Try 540 / 0.02 = 27,000 Pa. Does the smallest contact area give the smallest pressure?')],
              [q('Cách B có diện tích chạm bùn 0,04 m²', 'Stance B with contact area 0.04 m²'),
                q('0,04 m² rộng gấp đôi 0,02 m², nhưng trong hình còn cách nào có diện tích lớn hơn nữa không?', '0.04 m² is twice 0.02 m², yet does another stance in the picture have an even larger area?')],
              [q('Cách C có diện tích chạm bùn 0,30 m²', 'Stance C with contact area 0.30 m²'),
                q('Cách C cho 540 : 0,30 = 1 800 Pa. Con so tiếp 0,30 m² với diện tích ở cách D.', 'Stance C gives 540 / 0.30 = 1,800 Pa. Compare 0.30 m² with the area of stance D.')],
              [q('Cách D có diện tích chạm bùn 0,45 m²', 'Stance D with contact area 0.45 m²'),
                q('Cùng áp lực 540 N, diện tích lớn nhất 0,45 m² cho áp suất nhỏ nhất (1 200 Pa).', 'For the same 540 N force, the largest area 0.45 m² gives the lowest pressure (1,200 Pa).'), true]
            ],
            q('Theo p = F/S, khi áp lực F = 540 N không đổi, diện tích chạm bùn S càng lớn thì áp suất p càng nhỏ. Cách D có S = 0,45 m² lớn nhất nên áp suất nhỏ nhất: 540 : 0,45 = 1 200 Pa.',
              'By p = F/S, with force F = 540 N fixed, a larger contact area S gives smaller pressure p. Stance D has the largest area 0.45 m², giving the lowest pressure: 540 / 0.45 = 1,200 Pa.'),
            {
              svg: figP1,
              alt: q('Bốn cách chạm bùn vẽ khác cỡ cho cùng người nặng 540 N: A là 0,02 m², B là 0,04 m², C là 0,30 m², D là 0,45 m².',
                'Four contact shapes drawn to different sizes for the same 540 N person: A 0.02 m², B 0.04 m², C 0.30 m², D 0.45 m².')
            }),
          mc('p8ms-p2', 'find-error',
            q('Phúc nói: “Chiếc mong không lún sâu vì gỗ nhẹ hơn nước nên nổi; thay bằng ván nhôm cùng cỡ và cùng khối lượng là lún ngay.” Phúc sai ở đâu?',
              'Phuc says: “A mud sled stays up because wood is lighter than water and floats; an aluminium board of the same size and mass would sink right away.” Where is Phuc wrong?'),
            [
              [q('Cùng cỡ và cùng khối lượng thì hai ván tạo áp suất như nhau lên mặt bùn', 'With equal size and mass, both boards exert the same pressure on mud'),
                q('Chiếc mong nằm trên bùn nhờ áp suất p = F/S nhỏ; cùng F và S thì ván nhôm ép xuống y hệt ván gỗ.', 'The sled stays up due to low pressure p = F/S; equal F and S press on mud identically.'), true],
              [q('Nhôm nhẹ hơn gỗ nên ván nhôm còn giữ người cao hơn ván gỗ khi trượt bùn', 'Aluminium is lighter than wood, so an aluminium sled rides even higher'),
                q('Đề đã giả sử hai tấm ván có cùng khối lượng. Vật liệu nhẹ hơn hay nặng hơn còn đổi tổng trọng lượng không?', 'Both boards already have the same mass here. Does the material change the total weight then?')],
              [q('Gỗ hút bùn ướt nên nặng dần, chỉ có ván nhôm mới giữ được người khỏi lún', 'Wood soaks up wet mud and gets heavier, so only an aluminium board works'),
                q('Ngoài đời ngư dân Mỏ Ó vẫn dùng mong gỗ lướt bùn hằng ngày. Điều gì thực sự quyết định áp suất lên bùn?', 'Mo O fishers glide on wooden sleds every day. What actually sets the pressure on the mud?')],
              [q('Bùn ở bãi biển đặc hơn nước nên không có vật nào có thể lún xuống được', 'Beach mud is thicker than water, so nothing can sink deep into it'),
                q('Ngư dân bước chân trần xuống bãi bùn Mỏ Ó vẫn lún tới gối. Sao bàn chân lún còn chiếc mong lại không?', 'Barefoot fishers at Mo O still sink knee-deep. Why do bare feet sink while the sled does not?')]
            ],
            q('Chiếc mong không lún trên bùn đặc là do mặt ván rộng làm giảm áp suất p = F/S, không phải vì gỗ nổi trên nước. Hai tấm ván cùng diện tích và cùng khối lượng sẽ tạo cùng một áp suất lên bùn.',
              'A sled stays on top of mud because its broad surface keeps pressure p = F/S low, not because wood floats on water. Two boards of the same size and mass exert the same pressure on mud.'),
            {
              svg: figP2,
              alt: q('Bên trái là chiếc mong gỗ, bên phải là chiếc mong nhôm cùng kích cỡ đặt trên bùn, kèm dấu hỏi.',
                'On the left, a wooden mud sled; on the right, an aluminium sled of the exact same size on mud, with a question mark.')
            }),
          mc('p8ms-p3', 'what-if',
            q('Nếu ngư dân đi luôn chân đạp trên một tấm ván rộng thứ hai, bào nhẵn hệt chiếc mong, thì chuyện gì sẽ xảy ra khi đạp?',
              'If a fisher also puts the pushing foot onto a second wide board planed just as smooth as the sled, what happens when pushing off?'),
            [
              [q('Ván lướt nhanh gấp đôi vì cả hai bên đều không tốn sức rút chân khỏi bùn', 'The sled glides twice as fast because neither foot wastes effort leaving mud'),
                q('Con thử đứng trên sàn đá hoa ướt thật trơn rồi đạp mạnh về sau xem người có tiến nhanh lên được không.', 'Try standing on a very slippery wet smooth floor and pushing back: do you shoot forward?')],
              [q('Tấm ván thứ hai lún sâu hơn bàn chân vì gỗ nặng hơn bàn chân người', 'The second board sinks deeper than a bare foot because wood weighs more'),
                q('Tấm ván rộng chia trọng lượng ra diện tích lớn hơn nhiều so với bàn chân. Vậy nó lún sâu hay nông hơn?', 'A wide board spreads weight over a much larger area than a foot. Does it sink deeper or shallower?')],
              [q('Chân đạp không lún nhưng trượt trên mặt bùn ướt nên rất khó đẩy ván tới', 'The foot stays up yet slips on wet mud, making it very hard to push ahead'),
                q('Mặt ván nhẵn có ma sát rất nhỏ với bùn ướt nên không bám được điểm tì để đẩy người và mong tới trước.', 'A smooth board has very low friction on wet mud, giving no grip to push the sled forward.'), true]
            ],
            q('Tấm ván thứ hai rộng và nhẵn nên không lún, nhưng ma sát với bùn ướt quá nhỏ khiến chân bị trượt về sau. Ngư dân cần bàn chân đạp cắm nhẹ xuống bùn để có chỗ bùn phía sau giữ chân lại khi đẩy.',
              'The second smooth board stays up, yet its low friction on wet mud makes the pushing foot slip backward. Fishers need the bare pushing foot to sink slightly so mud behind it holds the foot while pushing.'),
            {
              svg: figP3,
              alt: q('Ngư dân quỳ một gối trên mong, bàn chân đạp phía sau cũng đặt trên một tấm ván nhẵn thứ hai, bên phải có dấu hỏi.',
                'A fisher kneeling on a mud sled with the pushing foot resting on a second smooth board behind, and a question mark on the right.')
            }),
          {
            id: 'p8ms-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bùn chịu tối đa 1 500 Pa (1 kg nặng 10 N). Mong 1,2 m × 0,4 m nặng 8 kg, người 52 kg đè hết lên ván. Chở thêm nhiều nhất mấy kg cá?',
              'Suppose mud holds at most 1,500 Pa (1 kg weighs 10 N). A 1.2 m × 0.4 m sled (8 kg) carries a 52 kg fisher fully on it. How many extra kg of fish fit?'),
            figure: {
              svg: figP4,
              alt: q('Chiếc mong trên bùn kèm số liệu giả sử: 1,2 m × 0,4 m, mong 8 kg, người 52 kg, bùn chịu tối đa 1 500 Pa, hỏi thêm mấy kg cá.',
                'A mud sled with assumed data: 1.2 m × 0.4 m, sled 8 kg, fisher 52 kg, mud limit 1,500 Pa, asking how many extra kg of fish fit.')
            },
            answer: 12, tolerance: 0.1, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 20, feedback: q('Con mới trừ khối lượng người (52 kg) mà quên cộng khối lượng chiếc mong 8 kg.', 'You subtracted the 52 kg fisher but forgot to include the 8 kg sled mass.') },
              { value: 72, feedback: q('72 kg là tổng khối lượng cả người, mong và cá mà bùn đỡ được. Con trừ phần người và mong đi nhé.', '72 kg is the total mass of fisher, sled and fish the mud can bear. Subtract the fisher and sled.') },
              { value: 120, feedback: q('120 là trọng lượng cá tính bằng niutơn (N). Con đổi sang ki-lô-gam (1 kg nặng 10 N) nhé.', '120 is the fish weight in newtons (N). Convert that to kilograms using 1 kg weighs 10 N.') }
            ],
            wrongFeedback: q('Con tính diện tích mặt ván trước, tìm lực tối đa bùn đỡ được, đổi ra kg rồi trừ cả người lẫn mong.', 'Find the board area first, get the max force mud supports, convert to kg, then subtract both fisher and sled.'),
            hint: q('Đừng quên trừ cả khối lượng chiếc mong và đổi niutơn sang ki-lô-gam.', 'Remember to subtract the sled’s mass too and convert newtons to kilograms.'),
            explain: q('Diện tích ván S = 1,2 × 0,4 = 0,48 m². Lực tối đa bùn chịu là F = 1 500 × 0,48 = 720 N, ứng với 72 kg. Trừ người và mong còn 72 − 52 − 8 = 12 kg cá.',
              'Board area is S = 1.2 × 0.4 = 0.48 m². Max force is F = 1,500 × 0.48 = 720 N, or 72 kg. Subtracting fisher and sled leaves 72 − 52 − 8 = 12 kg of fish.')
          },
          {
            id: 'p8ms-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm bước của một nhịp đạp mong trên bãi bùn theo đúng thứ tự xảy ra.',
              'Put these five stages of one mud-sled push stroke in the order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Tì một gối lên chiếc mong và đặt hai tay nắm chắc thanh vịn', 'Rest one knee on the mud sled and grip the wooden handle with both hands') },
              { text: q('Đặt bàn chân còn lại xuống mặt bùn cho chân cắm vững thành điểm tì', 'Set the free foot down into the mud until it plants firmly for grip') },
              { text: q('Đạp mạnh bàn chân đang cắm trong bùn về phía sau để đẩy ván', 'Push backward hard with the planted foot to drive the sled ahead') },
              { text: q('Chiếc mong trượt lướt về phía trước trong khi bàn chân đạp duỗi thẳng dần ra sau', 'The sled glides forward while the pushing leg straightens out behind') },
              { text: q('Nhấc bàn chân vừa duỗi sau lưng lên khỏi hố bùn để đưa về trước', 'Lift that outstretched foot out of its mud print to swing it forward') }
            ],
            wrongFeedback: q('Con hình dung từng động tác một nhịp đạp mong: giữ thân trên ván, cắm chân làm điểm tì, đạp, lướt rồi mới rút chân.', 'Picture each move of one push stroke: steady yourself on the sled, plant the foot, push, glide, then lift that leg.'),
            hint: q('Bàn chân chưa cắm xuống bùn thì đã đạp đẩy được chưa, và ván chưa lướt đi thì chân đã duỗi ra sau chưa?', 'Can you push before planting the foot, or lift the outstretched leg before the sled has glided forward?'),
            explain: q('Người đi mong tì gối và nắm thanh vịn trước, rồi đặt chân kia cắm vững xuống bùn làm điểm tì. Khi đạp mạnh về sau, mong lướt tới làm chân duỗi thẳng ra sau, lúc đó mới nhấc chân lên khỏi hố bùn đưa về trước.',
              'First kneel on the sled and grip the handle, then plant the free foot in the mud. Pushing backward sends the sled gliding forward as that leg straightens behind, and only then do you lift it out to swing forward.')
          },
          mc('p8ms-p6', 'real-world',
            q('Bảng 4 tấm ván (giả sử) cho bãi bùn chịu áp suất tối đa 1 500 Pa. Người đi mong chỉ vác được ván nặng không quá 12 kg. Nên chọn tấm nào?',
              'The table lists 4 boards (assumed) for mud holding at most 1,500 Pa. The fisher can carry a board of at most 12 kg. Which board fits?'),
            [
              [q('Tấm A vì ván nhẹ nhất trong bảng và tổng trọng lực đè xuống nhỏ nhất', 'Board A because it is the lightest board and has the lowest total weight'),
                q('Tấm A nhẹ nhất nhưng diện tích 0,30 m² nhỏ. Con tính 640 : 0,30 xem có vượt 1 500 Pa không.', 'Board A is lightest, yet 0.30 m² is narrow. Check whether 640 / 0.30 exceeds 1,500 Pa.')],
              [q('Tấm B vì áp suất dưới mức bùn chịu được và ván đủ nhẹ để vác', 'Board B because its pressure stays under the limit and it is light enough'),
                q('Tấm B tạo áp suất 690 : 0,60 = 1 150 Pa (dưới 1 500 Pa) và nặng 9 kg (không quá 12 kg).', 'Board B exerts 690 / 0.60 = 1,150 Pa (under 1,500 Pa) and weighs 9 kg (at most 12 kg).'), true],
              [q('Tấm C vì mặt ván rộng nhất nên áp suất lên mặt bùn nhỏ nhất', 'Board C because it has the widest area so it gives the lowest pressure on mud'),
                q('Áp suất của tấm C nhỏ nhất (khoảng 733 Pa), nhưng nặng 28 kg có vượt mức vác được không?', 'Board C has the lowest pressure (about 733 Pa), yet does 28 kg exceed what the fisher can carry?')],
              [q('Tấm D vì nhẹ hơn tấm B mà mặt ván lại rộng hơn hẳn tấm A', 'Board D because it is lighter than board B while wider than board A'),
                q('Con tính thử 660 : 0,42 xem áp suất tấm D là bao nhiêu, có nhỏ hơn 1 500 Pa không.', 'Check 660 / 0.42 to see what pressure board D makes and whether it stays under 1,500 Pa.')]
            ],
            q('Tính p = F/S cho từng tấm: A khoảng 2 133 Pa và D khoảng 1 571 Pa đều vượt 1 500 Pa nên lún. C khoảng 733 Pa nhưng nặng 28 kg, quá mức 12 kg. Chỉ tấm B (1 150 Pa, nặng 9 kg) đạt cả hai điều kiện.',
              'Check p = F/S: A is about 2,133 Pa and D about 1,571 Pa, both over 1,500 Pa. C gives about 733 Pa yet weighs 28 kg, above 12 kg. Only board B (1,150 Pa, 9 kg) meets both rules.'),
            {
              svg: figP6,
              alt: q('Bảng 4 tấm ván giả sử với diện tích, tổng trọng lực và khối lượng ván: A 0,30 m², 640 N, 4 kg; B 0,60 m², 690 N, 9 kg; C 1,20 m², 880 N, 28 kg; D 0,42 m², 660 N, 6 kg.',
                'Table of 4 assumed boards with area, total force and board mass: A 0.30 m², 640 N, 4 kg; B 0.60 m², 690 N, 9 kg; C 1.20 m², 880 N, 28 kg; D 0.42 m², 660 N, 6 kg.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời trên bãi bùn. Các tình huống và số liệu đều là giả sử.',
          'Three real-world mudflat situations. The situations and numbers are made up.'),
        questions: [
          mc('p8ms-a1', 'real-world',
            q('Giả sử đội cứu hộ bờ biển phải ra cứu người mắc ở chỗ bùn sâu. Thay vì chạy bộ ra, họ trải cáng rộng rồi nằm hoặc quỳ trên đó tiến tới. Vì sao?',
              'Suppose coastal rescuers must reach someone stuck in deep mud. Instead of running out, they lay a wide stretcher and lie or kneel on it to move. Why?'),
            [
              [q('Để cả đội đi thật nhanh, kịp tới nơi trước khi mặt bùn kịp khô lại', 'So rescuers can run much faster before the deep mud dries up'),
                q('Nằm bò trên cáng di chuyển chậm hơn chạy bộ nhiều. Mục đích chính của họ có phải là tốc độ không?', 'Crawling on a stretcher is much slower than running. Is speed their main goal here?')],
              [q('Để chiếc cáng hút bớt nước trong bùn làm bãi bùn xung quanh cứng lên', 'So the stretcher absorbs water from the mud and turns the ground firm'),
                q('Chiếc cáng làm bằng nhựa hay kim loại kín, nó có hút được nước từ cả bãi bùn sâu không?', 'A rescue stretcher is solid plastic or metal. Can it soak up water from a whole mudflat?')],
              [q('Để giảm trọng lượng của người cứu hộ xuống còn một nửa so với khi đứng', 'So the rescuers weigh only half as much as they do when standing upright'),
                q('Nằm hay quỳ trên cáng có làm cân nặng của người cứu hộ thay đổi chút nào không?', 'Does lying or kneeling on a stretcher change a rescuer’s body weight at all?')],
              [q('Để trải trọng lượng lên diện tích rộng, giảm áp suất nên không bị lún', 'To spread weight across a broad area, cutting pressure so they stay up'),
                q('Cáng rộng chia trọng lượng người cứu hộ lên diện tích lớn nên áp suất nhỏ, tránh lún sâu như khi chạy bộ.', 'The broad stretcher spreads body weight over a wide area, keeping pressure low instead of sinking.'), true]
            ],
            q('Chạy bộ dồn toàn bộ trọng lượng lên một bàn chân nhỏ nên áp suất rất lớn, người cứu hộ cũng sẽ mắc kẹt. Nằm hay quỳ trên cáng rộng làm diện tích bị ép lớn hơn nhiều, giảm áp suất để tiếp cận an toàn.',
              'Running puts all body weight onto one small foot, causing high pressure that traps the rescuer too. Lying or kneeling on a wide stretcher greatly increases area, keeping pressure low enough to move safely.'),
            {
              svg: figA1,
              alt: q('Người cứu hộ nằm trên chiếc cáng rộng màu cam tiến về phía người đang lún sâu trong bùn, phía trên có dấu hỏi.',
                'A rescuer lying on a wide orange stretcher moving across deep mud toward a stuck person, with a question mark above.')
            }),
          mc('p8ms-a2', 'real-world',
            q('Giả sử con thấy một bạn lún tới đùi ở bãi bùn, nước triều sắp lên. Con đứng trên bờ chắc. Việc nào sau đây đúng và an toàn nhất?',
              'Suppose you see a friend stuck thigh-deep on a mudflat with the tide coming in, while you stand on firm ground. Which action is safest?'),
            [
              [q('Lao ngay xuống bãi bùn nắm tay bạn kéo thật mạnh lên bờ trước khi nước vào', 'Rush straight into the mud, grab your friend’s arms, and pull hard toward shore'),
                q('Chạy xuống bãi bùn sâu thì chính con cũng dễ lún mắc kẹt, thành hai người cần cứu.', 'Running onto deep mud will likely trap you too, leaving two people stuck instead of one.')],
              [q('Đứng trên bờ gọi người lớn và 114, nhắc bạn ngả ra sau và đừng vùng vẫy', 'Stay on firm ground, call adults and 114, tell your friend to lean back calmly'),
                q('Đứng chỗ chắc gọi cứu hộ 114 giúp không thêm người gặp nạn, còn ngả người giảm áp suất lên bùn.', 'Calling adults and 114 from firm ground keeps you safe while leaning back spreads their weight.'), true],
              [q('Hô to bảo bạn cố giãy mạnh hai chân liên tục để tự thoát ra thật nhanh', 'Shout for your friend to kick and thrash both legs hard to break free quickly'),
                q('Vùng vẫy mạnh trong bùn ướt làm bùn loãng hơn và kéo người lún sâu thêm chứ không thoát ra được.', 'Thrashing in wet mud churns it softer and works a stuck person even deeper.')],
              [q('Chạy bỏ đi một mình tìm tấm ván gỗ mang tới rồi lát sau mới gọi người lớn', 'Leave your friend alone to hunt for a wooden board first and call adults much later'),
                q('Nước triều đang lên, chậm gọi cứu hộ rất nguy hiểm; lại không để bạn một mình lúc hoảng sợ.', 'With the tide rising, delaying emergency help is dangerous, and leaving them alone increases panic.')]
            ],
            q('Người ở ngoài không lao xuống bùn kẻo lún theo; cần đứng chỗ chắc gọi người lớn và gọi 114 ngay. Trong lúc chờ, nhắc bạn giữ bình tĩnh, đừng vùng vẫy và ngả người ra sau cho trọng lượng trải rộng.',
              'Stay on firm ground so you do not get trapped too; call adults and 114 right away. While waiting, remind your friend to stay calm, stop thrashing, and lean back to spread their weight.'),
            {
              svg: figA2,
              alt: q('Một bạn lún sâu trong bùn khi nước triều bắt đầu tràn vào từ bên trái, người còn lại đứng trên bờ chắc bên phải kèm dấu hỏi.',
                'A friend stuck deep in mud as tide water approaches from the left, with another person standing on firm ground on the right and a question mark.')
            }),
          {
            id: 'p8ms-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nói: “Ván càng to càng tốt, làm hẳn chiếc mong dài 3 m, rộng 1 m đi trên bùn cho sướng!” Con trả lời bạn thế nào?',
              'A friend says: “Bigger is always better—let’s build a 3 m by 1 m mud sled so it glides great!” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Chiếc mong cỡ thường đặt cạnh tấm ván khổng lồ ghi 3 m × 1 m trên mặt bùn kèm dấu hỏi.',
                'A normal-sized mud sled next to a giant board labelled 3 m × 1 m on mud, with a question mark.')
            },
            points: [
              q('Ván 3 m × 1 m giảm áp suất hơn thật nhưng quá nặng, khó vác và khó xoay trở.', 'A 3 m × 1 m board lowers pressure, yet it is too heavy to carry, push or steer.'),
              q('Chỉ cần diện tích đủ lớn để áp suất nhỏ hơn mức mặt bùn chịu được là ván không lún.', 'You only need enough area to keep pressure below what the mud can support.'),
              q('Ván rộng quá còn làm chân đạp khó vươn xuống bùn để đẩy người tới trước.', 'An overly wide board also stops the pushing foot from reaching the mud well.')
            ],
            model: q('Không hẳn ván càng to càng tốt đâu cậu. Tấm 3 m rộng 1 m giảm áp suất thật nhưng sẽ rất nặng, khó vác, khó xoay và chân đạp khó chạm bùn. Chỉ cần mong đủ rộng để áp suất nhỏ hơn mức bùn chịu được, cỡ ngư dân hay dùng dài khoảng 1 đến 2 m là gọn và dễ đẩy nhất.',
              'Bigger is not always better. A 3 m by 1 m sled lowers pressure, yet it would be way too heavy to carry, push, or steer, and hard for your foot to reach the mud. You only need enough area to stay below the mud’s limit—around 1 to 2 m long works far better.'),
            explain: q('Ván quá lớn đúng là giảm áp suất hơn, nhưng tăng mạnh khối lượng, cồng kềnh, khó xoay và vướng chân đạp. Ngoài đời chỉ cần kích thước đủ để áp suất nhỏ hơn sức chịu của bùn mà vẫn nhẹ, dễ đẩy.',
              'An oversized sled does lower pressure further, yet it becomes heavy, awkward to steer, and gets in the way of the pushing foot. A practical sled stays just wide enough for the mud while remaining light and easy to push.')
          }
        ],
        mission: q('Trộn bột mì hoặc đất với nước thành khay bùn sệt sâu cỡ 5 cm. Đặt một hòn đá nhỏ lên mặt bùn rồi đo vết lún. Đặt cùng vật ấy lên miếng bìa cứng bọc ni lông cỡ bàn tay, đo lại vết lún và viết một câu so sánh có chữ áp suất. Xong thì bỏ bột vào thùng rác, không đổ xuống bồn rửa.',
          'Mix flour or soil with water in a tray to make thick mud about 5 cm deep. Set a small stone on the mud and measure the print depth. Place the same weight on a hand-sized piece of cardboard wrapped in plastic, measure again, and write one comparison sentence using the word pressure. Put waste flour in the bin, never down the sink.')
      },
      review: {
        cards: [
          {
            id: 'p8ms-r1',
            front: q('Vì sao chiếc mong gỗ giúp ngư dân đi qua bãi bùn mà không lún sâu như đi chân trần?', 'Why does a wooden mud sled keep a fisher from sinking knee-deep like bare feet do?'),
            back: q('Cùng trọng lượng nhưng mặt chiếc mong rộng hơn bàn chân nhiều lần nên áp suất p = F/S giảm nhỏ hơn mức bùn chịu được, giúp ván nằm trên mặt bùn.', 'For the same weight, the sled’s broad contact area is much larger than bare feet, lowering pressure p = F/S below the mud’s limit so it stays on top.')
          },
          {
            id: 'p8ms-r2',
            front: q('Vì sao chân đạp của người đi mong lại cần lún nhẹ, còn mặt dưới ván phải bào nhẵn và uốn cong mũi?', 'Why must the pushing foot sink slightly while the sled underside is planed smooth with a curved nose?'),
            back: q('Chân đạp cắm nhẹ để lớp bùn phía sau giữ bàn chân khi đẩy tới; mặt ván nhẵn giảm ma sát trên bùn ướt, còn mũi cong giúp ván không cắm chúi vào bùn.', 'A slight sink lets mud behind the foot hold it while pushing; a smooth base cuts friction on wet mud, and an upturned nose prevents digging in.')
          },
          {
            id: 'p8ms-r3',
            front: q('Vì sao rút bàn chân khỏi bùn đặc lại khó hơn dẫm xuống, và tiếng “ọp” báo hiệu điều gì?', 'Why is pulling a foot out of thick mud harder than stepping in, and what does the “pop” sound mean?'),
            back: q('Khi nhấc chân, dưới đế tạo khoảng áp suất thấp mà bùn đặc tràn vào chậm nên áp suất ngoài giữ chân lại; khi khí hay nước len vào dưới đế thì lực giữ mất và nghe tiếng “ọp”.', 'Lifting creates low pressure under the sole that thick mud fills slowly, holding the foot back; once air or water slips underneath, pressure evens out with a “pop”.')
          },
          {
            id: 'p8ms-r4',
            front: q('Muốn ước tính chiếc mong có đỡ nổi người và đồ trên bãi bùn không, ta làm thế nào?', 'How do you estimate whether a mud sled can hold fisher and gear without sinking on mud?'),
            back: q('Tính diện tích tiếp xúc S của ván, đổi tổng khối lượng (gồm cả ván, người và đồ) ra niutơn (1 kg ≈ 10 N) rồi kiểm xem p = F/S có nhỏ hơn mức bùn chịu được không.', 'Find the board area S, convert total mass (sled, fisher and load) to newtons (1 kg ≈ 10 N), and check whether p = F/S stays below the mud’s limit.')
          },
          {
            id: 'p8ms-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào trước bãi bùn, đầm lầy và khi thấy người bị lún?', 'What safety rules apply around mudflats and marshes, and if you see someone stuck?'),
            back: q('Không tự xuống bãi bùn; lỡ lún thì gọi to, ngả người ra sau cho trọng lượng trải rộng và đừng giãy. Người ngoài đứng ở chỗ chắc gọi người lớn và 114, không lao xuống.', 'Never enter mudflats alone; if stuck, shout, lean back to spread your weight, and do not thrash. Onlookers stay on firm ground and call adults and 114.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

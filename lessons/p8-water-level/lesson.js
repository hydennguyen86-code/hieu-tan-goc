/* Lesson: p8-water-level — Ống nước của thợ hồ: sao lấy mực ngang chuẩn vậy? /
 * The builder and the clear hose: how does water find level?:
 * nước trong ống nhựa trong nối liền từ đầu này tới đầu kia (bình thông nhau); hai đầu ống đều để
 * hở nên áp suất khí quyển ép lên hai mặt nước như nhau; áp suất chất lỏng chỉ tuỳ vô độ sâu tính
 * từ mặt nước xuống; nếu một bên cao hơn, áp suất ở đáy ống bên đó lớn hơn nên đẩy nước chảy sang
 * bên kia tới khi hai mặt nước cao bằng nhau dù ống uốn lượn hay vòng qua tường; số thật có nguồn:
 * FAO — ống dài 10 tới 15 m, sai nhiều nhất khoảng 1 cm trên 10 m; Pospíšil và Dandoš 2018 — máy
 * đo trắc địa cùng nguyên lí đọc tới 0,01 mm; an toàn: công trường có hố sâu, đinh nhọn, gạch rơi,
 * chỉ đứng ngoài hàng rào nhìn cùng người lớn, không ngậm ống nước của thợ (bài mở rộng phần Áp
 * suất chất lỏng, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-kg-why: p8kg-c1 p8kg-p1 p8kg-p2 p8kg-p3 p8kg-a1
 * - p8-kg-act: p8kg-c2 p8kg-p4 p8kg-p5 p8kg-p6 p8kg-a2 p8kg-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - FAO, https://www.fao.org/4/R7021E/r7021e07.htm [trích]: ống mềm trong suốt dài khoảng 14 m,
 *   hai mặt nước hở luôn cùng mực; không được để bọt khí; phải rút nút khi đo; chênh độ cao bằng
 *   hiệu hai số đọc.
 * - FAO, https://www.fao.org/fishery/static/FAO_Training/FAO_Training/General/x6707e/x6707e06.htm
 *   [trích]: ống dài 10 tới 15 m, sai nhiều nhất khoảng 1 cm trên 10 m.
 * - Pospíšil và Dandoš 2018, GeoScience Engineering, https://doi.org/10.2478/gse-2018-0008 [trích]:
 *   đo mực bằng bình thông nhau đọc được tới 0,01 mm; áp suất chỉ tuỳ độ sâu.
 * - SLAC, Đại học Stanford, https://www.slac.stanford.edu/econf/C971013/papers/019.PDF [trích]:
 *   bọt khí chặn kín ống và nước nóng lạnh không đều là hai nguồn sai lớn; khí ép lên hai mặt nước
 *   phải như nhau.
 * - Tạp chí thợ xây JLC,
 *   https://www.jlconline.com/wp-content/uploads/sites/4/2007/making-and-using-a-water-level-tcm122-1378635.pdf
 *   [trích]: nửa ống trong râm, nửa ống ngoài nắng có thể lệch tới gần 1 cm.
 * - An toàn: Cơ quan An toàn lao động Anh (HSE),
 *   https://www.hse.gov.uk/construction/safetytopics/publicprotection.htm [trích]: trẻ em dễ bị
 *   thương ở công trường vì hố, vật rơi, xe máy; phải giữ các em ở ngoài.
 * - The Restoration Journey, https://www.youtube.com/watch?v=ZUdC2z8iIDg [đọc trọn lời thoại, tiếng
 *   Việt]: thợ dùng ống nước lấy hai vạch ngang nhau trên tường, kiểm lại bằng máy laser khớp 48 cm.
 * - TedsDixieSheds, https://www.youtube.com/watch?v=U-r12l904ow [đọc trọn lời thoại, tiếng Anh]:
 *   thợ dùng ống trong lấy mực cho hai cây cột.
 *
 * Quy ước số liệu: đầu ống quên rút nút ở p8kg-c1, thử ống to ống nhỏ mỗi ống 5 lần ở p8kg-c2,
 * bọt khí chặn giữa ống ở p8kg-p3, bài toán hai cây thước 45 cm và 1,3 m ở p8kg-p4, bảng bốn ống
 * A–D ở p8kg-p6 (sai 1–6 mm, dài 8–30 m), nửa ống nắng nửa ống râm lệch 4 mm ở p8kg-a1, thử 6 thợ
 * đọc 5 lần ở p8kg-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-water-level/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    brickPost = D.brickPost, waterHose = D.waterHose;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', WALL = '#fef3c7', GROUND = '#92400e', TUBE = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m|g|°C|lít|câu|lần|thợ|cột|vạch|chai|kiểu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|mm|m|g|°C|L|cases?|times?|builders?|posts?|marks?|bottles?|ways?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: clear hose around wall with two red marks -> ? ---------- */
  var figHook = card(
    rect(14, 18, 218, 152, '#f8fafc', LINE, 2, 10) +
    waterHose({ lx: 56, rx: 192, lyTop: 42, ryTop: 42, yBot: 148, lSurf: 88, rSurf: 88, posts: true, marks: true, noGround: true }) +
    brickPost(106, 42, 34, 96) +
    path('M22,158 H224', GROUND, 3) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 206, 'sao hai vạch ngang nhau?', 'why are marks level?', BLUE),
    244
  );

  /* ---------- learning part 1: linked water, depth pressure, balanced level ---------- */
  var figLinked = card(
    rect(16, 20, 368, 150, '#f8fafc', LINE, 2, 10) +
    waterHose({ lx: 84, rx: 316, lyTop: 48, ryTop: 48, yBot: 148, lSurf: 92, rSurf: 92 }) +
    go(84, 24, 84, 42, BLUE, 4) + go(316, 24, 316, 42, BLUE, 4) +
    lab(200, 208, 'hai đầu hở, khí ép đều', 'open ends, equal air', BLUE),
    248
  );

  var figDepth = card(
    rect(16, 20, 168, 150, '#fef2f2', LINE, 2, 10) +
    waterHose({ lx: 54, rx: 146, lyTop: 42, ryTop: 42, yBot: 148, lSurf: 66, rSurf: 112, noGround: true }) +
    go(76, 134, 124, 134, RED, 4) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 20, 168, 150, '#dcfce7', LINE, 2, 10) +
    waterHose({ lx: 254, rx: 346, lyTop: 42, ryTop: 42, yBot: 148, lSurf: 90, rSurf: 90, levelLine: true, noGround: true }) +
    lab(100, 208, 'lệch: chảy', 'uneven: flow', RED) +
    lab(300, 208, 'bằng: yên', 'even: still', GREEN),
    248
  );

  var figBend = card(
    rect(16, 20, 368, 150, '#f8fafc', LINE, 2, 10) +
    waterHose({ lx: 78, rx: 322, lyTop: 46, ryTop: 46, yBot: 150, lSurf: 88, rSurf: 88, coiled: true, wall: true, marks: true, levelLine: true }) +
    lab(200, 208, 'vòng tường vẫn ngang mực', 'level even around walls', BLUE),
    248
  );

  /* Exact coordinates requested by prompt:
   * box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; total height=208 */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'ống 10–15 m: sai tới 1 cm', '10–15 m hose: up to 1 cm', BLUE) +
    rect(4, 132, 392, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, 'trắc địa: đọc tới 0,01 mm', 'survey tool: to 0.01 mm', GREEN),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    waterHose({ lx: 54, rx: 146, lyTop: 34, ryTop: 34, yBot: 110, lSurf: 66, rSurf: 66, levelLine: true, noGround: true }) +
    rect(216, 18, 168, 108, '#fef3c7', LINE, 2, 10) +
    waterHose({ lx: 254, rx: 346, lyTop: 34, ryTop: 34, yBot: 110, lSurf: 66, rSurf: 66, coiled: true, noGround: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'khí ép đều', 'equal air', BLUE) +
    lab(300, 168, 'tuỳ vô độ sâu', 'set by depth', GREEN) +
    lab(100, 228, 'uốn vẫn ngang', 'bends stay even', AMBER) +
    lab(300, 228, 'ở ngoài rào', 'stay outside', RED),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    waterHose({ lx: 64, rx: 184, lyTop: 58, ryTop: 38, yBot: 148, lSurf: 102, rSurf: 102, capRight: true, noGround: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'quên rút nút sao bị lệch?', 'why off with cap still on?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    path('M56,48 V142 H112 V48', SLATE, 22, 'none') +
    path('M56,48 V142 H112 V48', WATER, 15, 'none') +
    path('M150,48 V142 H198 V48', SLATE, 11, 'none') +
    path('M150,48 V142 H198 V48', WATER, 6, 'none') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so ống to và nhỏ sao chắc?', 'how compare wide vs thin?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    waterHose({ lx: 64, rx: 184, lyTop: 46, ryTop: 46, yBot: 146, lSurf: 92, rSurf: 92, noGround: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'việc nào cùng kiểu nước nối?', 'which uses linked water?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    path('M68,46 V142 H180 V46', SLATE, 14, 'none') +
    path('M68,46 V142 H180 V46', TUBE, 10, 'none') +
    rect(50, 44, 36, 98, TUBE, SLATE, 2.2, 4) +
    rect(52, 92, 32, 48, WATER, 'none', 0, 2) +
    path('M68,142 H180 V92', WATER, 10, 'none') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đầu to gấp 3 có đẩy cao hơn?', 'does 3x wider push higher?', RED),
    246
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    waterHose({ lx: 64, rx: 184, lyTop: 46, ryTop: 46, yBot: 146, lSurf: 92, rSurf: 92, bubble: true, noGround: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bọt lớn chặn giữa sẽ ra sao?', 'what if a big bubble blocks?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'nền: 45 cm', 'floor: 45 cm', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'đường: 1,3 m', 'road: 1.3 m', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1 m = 100 cm', '1 m = 100 cm', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'chênh cao?', 'height gap?', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'nền cao hơn đường mấy cm?', 'how many cm higher?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '1 mm', '1.0 mm', '8 m', '8.0 m'],
      ['B', '6 mm', '6.0 mm', '30 m', '30.0 m'],
      ['C', '2 mm', '2.0 mm', '20 m', '20.0 m'],
      ['D', '4 mm', '4.0 mm', '12 m', '12.0 m']
    ];
    var s = lab(56, 28, 'Ống', 'Hose', INK) +
      lab(178, 28, 'Sai tối đa', 'Max error', RED) +
      lab(322, 28, 'Chiều dài', 'Length', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        lab(178, y0 + 24, r[1], r[2], INK) +
        lab(322, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'ống nào đạt cả hai mức?', 'which hose meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 22, 107, 144, '#fef3c7', LINE, 2, 10) +
    rect(123, 22, 107, 144, '#e2e8f0', LINE, 2, 10) +
    dot(68, 52, 14, '#f59e0b', '#d97706') +
    waterHose({ lx: 58, rx: 188, lyTop: 72, ryTop: 72, yBot: 148, lSurf: 108, rSurf: 108, noGround: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nửa nắng nửa râm sao lệch?', 'why off in sun vs shade?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    waterHose({ lx: 52, rx: 112, lyTop: 48, ryTop: 48, yBot: 148, lSurf: 94, rSurf: 94, noGround: true }) +
    waterHose({ lx: 138, rx: 198, lyTop: 48, ryTop: 48, yBot: 148, lSurf: 94, rSurf: 94, tinted: true, noGround: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so trong và màu sao đều?', 'test clear vs tinted?', BLUE),
    246
  );

  /* figA3 (open): strictly neutral — fence + hose outside, no child inside construction site */
  var figA3 = card(
    rect(20, 26, 210, 134, '#f8fafc', LINE, 2, 10) +
    path('M42,134 H210', GROUND, 3) +
    rect(50, 74, 12, 60, '#cbd5e1', LINE, 1.5, 2) +
    rect(96, 74, 12, 60, '#cbd5e1', LINE, 1.5, 2) +
    rect(142, 74, 12, 60, '#cbd5e1', LINE, 1.5, 2) +
    rect(188, 74, 12, 60, '#cbd5e1', LINE, 1.5, 2) +
    path('M44,92 H206 M44,116 H206', LINE, 2.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', BLUE),
    238
  );

  var altLink = q('Ống nhựa trong hình chữ U chứa nước xanh nhạt, hai đầu để hở với hai mũi tên xanh chỉ áp suất khí quyển ép xuống như nhau.',
    'A clear U-shaped hose holding light-blue water with open ends and equal downward air-pressure arrows.');
  var altDepth = q('Bên trái là ống có mặt nước lệch nên nước chảy từ bên cao sang bên thấp; bên phải hai mặt nước ngang nhau và đứng yên.',
    'Left: uneven water surfaces push water across; right: equal heights sit still.');
  var altBend = q('Ống nước uốn lượn trên mặt đất và vòng qua bức tường gạch vàng, hai mặt nước ở hai đầu vẫn ngang nhau đúng vạch đỏ.',
    'A hose curving along the ground around a pale-yellow brick wall with both water surfaces level at red marks.');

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
    id: 'p8-water-level',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất chất lỏng. Chỉ một ống nhựa trong đựng nước, sao hai chú thợ đứng cách nhau cả bức tường vẫn kẻ được hai vạch ngang nhau?',
      'An extension on Fluid pressure. With just a clear hose of water, how do two builders separated by a wall mark two points at the exact same level?'),
    terms: [
      q('áp suất chất lỏng', 'fluid pressure'),
      q('độ sâu', 'depth'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('bình thông nhau', 'communicating vessels'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'The Restoration Journey', verified: '2027-01-01', title: q('Thợ dùng ống nước lấy hai vạch ngang nhau', 'A builder marks two level points with a water hose (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZUdC2z8iIDg' },
      { kind: 'video', lang: 'en', source: 'TedsDixieSheds', verified: '2027-01-01', title: q('Cách dùng ống nước lấy mực ngang (tiếng Anh)', 'How to use a water level'), url: 'https://www.youtube.com/watch?v=U-r12l904ow' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà chú Bảy đang xây, con đi cùng ba đứng ngoài hàng rào coi. Hai chú thợ hồ cầm hai đầu một ống nhựa trong dài đựng nước, một chú vòng ra sau tường tới cột bên kia rồi kẻ vạch.',
          'At a neighbour’s house build, you watch with your dad from outside the fence. Two builders hold the ends of a long clear water hose, one around a wall at another post, and each draws a mark.'),
        prompt: q('Hai chú thợ đâu có nhìn thấy nhau; chỉ nhờ ống nước mà sao biết hai vạch cao bằng nhau?',
          'The two builders cannot see each other; how does a water hose show both marks are at the same height?'),
        figure: { svg: figHook, alt: q('Hai cột gạch vàng ngăn bởi bức tường ở giữa, ống nhựa trong đựng nước nối hai đầu có vạch đỏ ngang nhau, bên phải là khung dấu hỏi.',
          'Two yellow brick posts separated by a wall, linked by a clear water hose with level red marks, beside a question mark box.') },
        options: [
          { text: q('Vì sợi ống nhựa dài thẳng tắp như một cây thước cứng trên đất', 'Because the long hose stays rigid and straight like a ruler on the ground') },
          { text: q('Vì nước nối liền hai đầu hở tự đứng ngang nhau khi yên', 'Because connected water in open ends settles at the same height') },
          { text: q('Vì tường gạch truyền lực ngang qua làm hai đầu ống bằng nhau', 'Because the brick wall pushes across to align the two ends') }
        ],
        answer: 1,
        reveal: q('Ống nhựa mềm uốn lượn chứ không cứng như thước và tường không đẩy ống. Vì nước nối liền hai đầu hở chịu không khí ép như nhau, hai mặt nước tự đứng ngang nhau khi yên.',
          'The hose bends freely and the wall does not align it. Because water connects two open ends under equal air pressure, both surfaces settle at the exact same level.')
      },
      explore: {
        intro: q('Vạch 50 cm và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 50 cm mark and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'p8-water-level/lab',
        tasks: [
          { id: 'p8kg-t1', auto: true, text: q('Mở Mặt nước so với vạch dán. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Water level vs tape mark. Get 4 cases right on the first guess.') },
          { id: 'p8kg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8kg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm mặt nước cao hơn, thấp hơn, hay gần như vẫn thế so với vạch dán?', 'Answer for yourself, then tick: in game 1, which changes leave the water above, below, or right at the tape mark?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao hai mặt nước trong ống luôn tự ngang nhau?', 'Why do both water surfaces in the hose always level out?'),
            items: [
              { svg: figLinked, alt: altLink,
                text: q('Nước trong ống nối liền như **bình thông nhau**; hai đầu để hở nên **áp suất khí quyển** ép như nhau.', 'Water links both ends like **communicating vessels**; open ends receive equal **atmospheric pressure**.') },
              { svg: figDepth, alt: altDepth,
                text: q('**Áp suất chất lỏng** chỉ tuỳ vô **độ sâu**; bên nào cao hơn ép đáy mạnh hơn nên đẩy nước chảy qua.', '**Fluid pressure** depends only on **depth**; the higher side pushes harder at the bottom, driving flow across.') },
              { svg: figBend, alt: altBend,
                text: q('Nước chỉ đứng yên khi hai mặt ngang nhau, dù ống uốn lượn hay vòng tường, miễn nước thông suốt.', 'Water stops only when both surfaces match in height, even around walls, as long as water links freely.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ống phải nằm thẳng trên đất mới đo đúng? Không: ống uốn lượn hay vòng tường vẫn chuẩn miễn nước thông suốt.', 'Must the hose lie flat and straight? No: it works coiled or around walls as long as water stays linked.') },
          {
            type: 'check',
            question: mc('p8kg-c1', 'explain',
              q('Giả sử thợ bịt nút hai đầu ống; tới nơi chú rút nút đầu trái, quên rút đầu phải rồi nhấc đầu phải lên cao. Hai mặt nước lệch rõ. Vì sao?',
                'Suppose a builder plugs both ends, removes only the left plug on site, and lifts the plugged right end. The water levels sit uneven. Why?'),
              [
                [q('Cái nút nhựa nặng đè mạnh xuống nên làm mặt nước đầu phải đổi vị trí', 'The heavy plastic plug presses down and shifts the right water surface'),
                  q('Một cái nút nhựa nhẹ có đè đủ mạnh để giữ cả cột nước lơ lửng cao hơn không?', 'Can a tiny plastic plug press hard enough to hold a whole water column higher?')],
                [q('Nước ở đầu ống bịt kín đã bay hơi bớt khiến hai bên không còn bằng nhau', 'Water inside the plugged end evaporated away so both sides no longer match'),
                  q('Đầu ống đang bịt kín thì nước có bay hơi thoát ra ngoài nhanh hơn đầu để hở không?', 'Can water evaporate faster out of a sealed end than out of an open end?')],
                [q('Khí bị nhốt dưới nút không ép như khí ngoài nên hai mặt nước bị lệch', 'Trapped air under the plug pushes differently from outside air on the open end'),
                  q('Khi một đầu bị bịt kín, khí bị nhốt không còn ép bằng áp suất khí quyển nên hai mặt nước bị lệch.', 'With one end plugged, trapped air no longer matches outside air pressure, so the two levels separate.'), true],
                [q('Đầu phải đưa lên cao hơn nên trọng lượng nước bên đó giảm đi rõ rệt', 'Lifting the right end higher noticeably reduces the weight of water on that side'),
                  q('Nhấc đầu ống lên vài chục xăng-ti-mét có làm trọng lượng nước giảm đi đáng kể không?', 'Does lifting a hose end by tens of centimetres noticeably reduce the weight of water?')]
              ],
              q('Hai mặt nước chỉ ngang nhau khi cả hai đầu đều để hở để không khí ngoài trời ép như nhau. Quên rút nút đầu phải khiến không khí bị nhốt dưới nút ép khác bên ngoài nên hai mặt nước lệch nhau.',
                'Both surfaces match only when both ends are open to equal outside air pressure. Leaving one end plugged traps air at a different pressure, making the two water levels uneven.'),
              { svg: figC1, alt: q('Ống nước có đầu trái để hở, đầu phải bịt nút xám và nhấc cao hơn, bên phải là khung dấu hỏi.', 'A water hose with an open left end and a capped right end lifted higher, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về độ chuẩn của mực nước', 'Two real numbers on water-level accuracy'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: ống 10–15 m sai nhiều nhất khoảng 1 cm trên 10 m; máy trắc địa dùng cùng cách đọc tới 0,01 mm.', 'Two real-number boxes: 10–15 m hose errs by at most 1 cm per 10 m; survey tools reach 0.01 mm.'),
                text: q('Theo Tổ chức Lương Nông Liên Hiệp Quốc, ống 10 tới 15 m sai nhiều nhất khoảng 1 cm trên 10 m.', 'According to the FAO, a 10 to 15 m hose errs by at most about 1 cm over 10 m.') },
              { svg: figLinked, alt: altLink,
                text: q('Máy đo ngành trắc địa dùng cùng cách bình thông nhau có thể đọc chuẩn tới 0,01 mm.', 'Geodetic survey instruments using the same linked-water principle can read down to 0.01 mm.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhấc đầu ống lên cao thì mặt nước ở đó cao hơn? Không: nước tụt xuống so với miệng ống, hai mặt nước vẫn ngang nhau.', 'Does lifting one end raise its water surface? No: water drops relative to the rim while both surfaces stay level.') },
          {
            type: 'check',
            question: mc('p8kg-c2', 'real-world',
              q('Giả sử đội thợ muốn biết ống to có lấy mực chuẩn hơn ống nhỏ không. Cách thử nào cho kết quả chắc nhất?',
                'Suppose builders want to know whether a wider hose gives a truer level than a thinner hose. Which test is clearest?'),
              [
                [q('Hai ống bằng nhau, cùng nước, hai cột, mỗi ống đo 5 lần so máy laser', 'Equal-length hoses, same water and two posts, 5 tries each checked by laser'),
                  q('Giữ giống chiều dài, nước, hai cột và đo lặp 5 lần đối chiếu máy laser giúp so sánh chắc chắn.', 'Keeping length, water and posts fixed with 5 tries each against a laser gives a fair comparison.'), true],
                [q('Ống to đo giữa hai cột gần nhau, còn ống nhỏ đo giữa hai cột xa nhau rồi so', 'Test the wide hose between close posts and the thin hose between far posts'),
                  q('Đổi cả khoảng cách hai cột thì làm sao biết sai lệch do cỡ ống hay do đoạn đo xa hơn?', 'Changing post distance mixes two variables; which one caused any difference in error?')],
                [q('Ống to đợi nước đứng yên mới kẻ, còn ống nhỏ kẻ ngay lúc nước còn lắc rồi so', 'Mark the wide hose after water settles, but mark the thin hose while still bobbing'),
                  q('Một bên đợi nước yên còn bên kia kẻ lúc nước đang lắc thì phép so sánh có công bằng không?', 'Waiting for still water on one hose but not the other makes the comparison unfair, right?')],
                [q('Mỗi ống chỉ đo 1 lần rồi hỏi chú thợ thích cầm ống nào hơn', 'Try each hose just 1 time and ask which hose the builder prefers holding'),
                  q('Chỉ đo 1 lần và hỏi cảm giác cầm có cho biết ống nào lấy mực chuẩn hơn không?', 'Testing just 1 time and asking comfort cannot tell which hose is more accurate.')]
              ],
              q('Để kiểm chứng chắc chắn, phải giữ hai ống dài bằng nhau, dùng cùng nước, đo trên cùng hai cây cột, cùng thợ thực hiện 5 lần mỗi ống rồi so sai lệch với máy laser.',
                'A reliable test uses equal-length hoses with the same water, posts and builder, measuring 5 times each and comparing against a laser level.'),
              { svg: figC2, alt: q('Hai ống hình chữ U đựng nước: ống trái to hơn hẳn ống phải, bên phải là khung dấu hỏi.', 'Two U-shaped water hoses, the left clearly wider than the right, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Công trường có hố sâu, đinh nhọn, gạch rơi: chỉ đứng ngoài hàng rào nhìn, đi cùng người lớn. Không ngậm ống nước của thợ.', 'Construction sites have deep pits, nails and falling bricks: watch from outside the fence with an adult. Never put a hose in your mouth.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: hai đầu hở chịu áp suất khí quyển như nhau và ống uốn lượn vẫn cho mặt nước ngang nhau, kèm bốn ý chính.', 'Two summary scenes: open ends under equal air pressure and a coiled hose staying level, with four key ideas.') },
        keyPoints: [
          { svg: figLinked, alt: altLink, text: q('Ống nước hai đầu hở là bình thông nhau chịu khí ép như nhau.', 'An open water hose acts as communicating vessels under equal air push.') },
          { svg: figDepth, alt: altDepth, text: q('Áp suất chất lỏng tuỳ độ sâu nên nước chảy tới khi ngang mực.', 'Fluid pressure depends on depth, so water flows until levels match.') },
          { svg: figBend, alt: altBend, text: q('Ống uốn lượn hay vòng tường vẫn chuẩn miễn nước thông suốt.', 'Coiled hoses or walls do not affect level if water connects freely.') },
          { svg: figRealNum, alt: q('Hai con số thật về độ chuẩn ống 10–15 m và máy trắc địa.', 'Two real numbers on 10–15 m hose and survey instrument accuracy.'), text: q('Luôn đứng ngoài hàng rào công trường cùng người lớn, không ngậm ống.', 'Always watch outside the fence with an adult and never mouth a hose.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Nối với bài Áp suất chất lỏng: áp suất trong chất lỏng chỉ phụ thuộc vào độ sâu và khối lượng riêng.', 'Links to Fluid pressure: liquid pressure depends only on depth and liquid density.') },
          { lesson: 'p8-density', note: q('Nối với bài Khối lượng riêng: cùng độ sâu, nước có khối lượng riêng khác nhau sẽ tạo áp suất khác nhau.', 'Links to Density: at equal depth, liquids of different density create different pressure.') }
        ]
      },
      practice: {
        questions: [
          mc('p8kg-p1', 'connect',
            q('Nối với bài Áp suất chất lỏng. Việc nào sau đây cũng dựa vào nước nối liền hai nhánh hở thì hai mặt nước ngang nhau?',
              'Link to Fluid pressure. Which situation below also relies on connected water settling at the same height in two open branches?'),
            [
              [q('Hút nước ngọt trong li lên miệng bằng một chiếc ống hút nhựa', 'Drinking soda from a glass by sucking up through a plastic straw'),
                q('Khi hút ống hút, ta làm giảm áp suất không khí trong miệng; hai đầu có cùng áp suất khí quyển không?', 'Sucking lowers air pressure in your mouth; are both ends at the same air pressure?')],
              [q('Vòi ấm trà phải thiết kế cao ít nhất bằng miệng ấm mới rót đầy được', 'A teapot spout must reach at least as high as the lid to fill the pot'),
                q('Thân ấm và vòi ấm là hai nhánh thông nhau cùng hở nên nước trong vòi luôn dâng ngang nước trong thân.', 'The pot and spout are open communicating vessels, so water rises equally high in both.'), true],
              [q('Trái banh nhựa rỗng nổi bồng bềnh trên mặt nước hồ yên tĩnh', 'A hollow plastic ball floating steadily on the surface of a calm pond'),
                q('Trái banh nổi là nhờ lực đẩy của nước lên vật; có hai nhánh chất lỏng thông nhau không?', 'A floating ball is held up by buoyancy; are there two connected liquid branches?')],
              [q('Dây dọi của thợ treo cục chì nặng kéo sợi dây thẳng đứng xuống đất', 'A builder’s plumb line hanging a heavy weight straight down toward ground'),
                q('Cục chì treo thẳng xuống là nhờ gì, và ở đó có chất lỏng nào không?', 'What makes the weight hang straight down, and is there any liquid involved?')]
            ],
            q('Thân ấm trà và vòi ấm thông đáy với nhau, cả hai đều hở ra không khí. Khi đổ nước vào, mặt nước ở vòi luôn ngang mặt nước trong ấm, nên vòi phải cao ít nhất bằng miệng ấm mới không bị tràn sớm.',
              'A teapot body and spout connect at the bottom with both open to air. Water always reaches the same level in both, so the spout must be at least as high as the rim to fill completely.'),
            { svg: figP1, alt: q('Khung trắng trung tính vẽ ống nhựa trong hình chữ U đựng nước, bên phải là khung dấu hỏi.', 'A neutral white frame showing a clear U-shaped water hose beside a question mark box.') }),
          mc('p8kg-p2', 'find-error',
            q('Bạn Thảo nói: “Đầu ống bên trái to gấp 3 lần nên chứa nhiều nước hơn, sẽ đẩy mặt nước bên phải lên cao hơn.” Bạn Thảo nhầm ở đâu?',
              'Thao says: “The left end is 3 times wider so it holds more water and will push the right surface higher.” Where is Thao wrong?'),
            [
              [q('Đầu ống nhỏ chứa ít nước hơn nên sẽ đẩy ngược sang đầu to cao hơn', 'The narrower end holds less water so it pushes the wide side higher'),
                q('Nếu một bên cứ bị đẩy cao hơn thì nước trong ống có đứng yên được không?', 'If one side kept being pushed higher, could the water in the tube stay still?')],
              [q('Đầu ống to gấp 3 khiến nước nặng quá nên chảy hết ra ngoài miệng ống', 'Being 3 times wider makes the water too heavy so it spills right out'),
                q('Nước trong ống rộng hơn có tự dâng vọt lên trào ra ngoài miệng ống không?', 'Does water in a wider tube jump upward and spill out of its own open top?')],
              [q('Hai đầu khác cỡ nên nước trong ống sẽ tách đôi không nối liền nữa', 'Different tube widths make the water split apart and stop connecting'),
                q('Ống to nối với ống nhỏ ở đáy thì nước ở giữa vẫn nối liền thành một khối chứ?', 'When a wide tube joins a narrow one at the bottom, is the water still one linked body?')],
              [q('Áp suất tuỳ độ sâu chứ không tuỳ lượng nước; hai mặt nước vẫn ngang nhau', 'Pressure depends on depth, not water volume; both surfaces stay level'),
                q('Áp suất chất lỏng ở đáy chỉ phụ thuộc vào độ sâu cột nước chứ không phụ thuộc độ rộng ống.', 'Liquid pressure at the bottom depends only on depth, not tube width or total volume.'), true]
            ],
            q('Áp suất trong nước chỉ phụ thuộc vào độ sâu tính từ mặt thoáng, không phụ thuộc vào ống to hay nhỏ hay lượng nước nhiều hay ít. Vì vậy dù một đầu to gấp 3 lần, hai mặt nước vẫn đứng ngang nhau.',
              'Liquid pressure depends only on depth below the surface, not tube width or volume. Even with one side 3 times wider, both open water surfaces settle at the exact same height.'),
            { svg: figP2, alt: q('Ống nối đáy có nhánh trái to gấp 3 nhánh phải chứa nước, bên phải là khung dấu hỏi.', 'A bottom-linked tube with the left branch 3 times wider than the right, beside a question mark box.') }),
          mc('p8kg-p3', 'what-if',
            q('Giả sử có một bọt khí lớn nằm chặn kín khúc giữa ống mà thợ không để ý. Vạch kẻ được dễ ra sao?',
              'Suppose a large air bubble completely blocks the middle of the hose unnoticed. What is likely to happen to the marks?'),
            [
              [q('Dễ bị lệch mực vì nước bị ngắt quãng; phải đuổi bọt rồi đo lại', 'Likely off-level since water is no longer linked; clear the bubble and recheck'),
                q('Bọt khí chặn kín cắt đứt cột nước nối liền làm áp suất hai bên không truyền đều; cần đuổi hết bọt.', 'A blocking bubble breaks the continuous water column so levels no longer match; clear it first.'), true],
              [q('Vẫn chuẩn như thường vì bọt khí rất nhẹ nên không ảnh hưởng gì tới nước', 'Still accurate because air bubbles are very light and never affect water'),
                q('Bọt nhẹ thật, nhưng nó đang chiếm chỗ của cái gì trong lòng ống?', 'The bubble is light, but what is it taking the place of inside the hose?')],
              [q('Hai vạch tự hạ đều như nhau nên lấy mực vẫn đúng chuẩn', 'Both marks shift down by the exact same amount so the level stays true'),
                q('Điều gì buộc hai mặt nước phải hạ đều y như nhau lúc này?', 'What would force both water surfaces to drop by exactly the same amount now?')],
              [q('Nước hai bên tự nén tan hết bọt khí trong ống sau vài giây rồi mới chảy', 'Water on both sides quickly dissolves the big bubble in seconds before flowing'),
                q('Một bọt khí lớn nằm trong ống áp suất thường có tự biến mất trong vài giây không?', 'Does a large air pocket at normal pressure just dissolve away in a few seconds?')]
            ],
            q('Bọt khí lớn chặn kín lòng ống làm cột nước hai bên bị ngắt quãng, không còn là một khối nước nối liền nên hai vạch dễ bị lệch. Thợ phải đuổi sạch bọt khí ra ngoài rồi mới đo lại.',
              'A large bubble blocking the bore breaks the continuous water column, causing level errors. Builders must flush all air bubbles out before taking marks.'),
            { svg: figP3, alt: q('Ống nhựa trong hình chữ U đựng nước có một bọt khí trắng nằm chặn khúc đáy giữa, bên phải là khung dấu hỏi.', 'A clear U-shaped water hose with a large white air bubble blocking the middle bottom, beside a question mark box.') }),
          {
            id: 'p8kg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thợ dựng hai thước ở nền nhà và mặt đường, mỗi thước buộc một đầu ống. Mặt nước chỉ 45 cm ở nền và 1,3 m ở đường. Nền nhà cao hơn mặt đường mấy cm?',
              'Suppose builders stand rulers on a floor and the road, holding both hose ends. Water reads 45 cm on the floor ruler and 1.3 m on the road ruler. How many cm higher is the floor?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: nền 45 cm, đường 1,3 m, đổi 1 m bằng 100 cm, hỏi chênh cao cùng ô dấu hỏi.', 'Four supposed data tiles: floor 45 cm, road 1.3 m, 1 m = 100 cm, height gap, plus a question mark box.') },
            answer: 85, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 175, feedback: q('Con đã cộng hai số đọc. Hai mặt nước đang ngang nhau thì cộng có cho ra độ chênh không?', 'You added the readings. With level water surfaces, does adding give the height gap?') },
              { value: 130, feedback: q('Đó mới là số đọc ngoài đường; cây thước trong nhà còn cho biết điều gì?', 'That is only the road reading; what does the indoor ruler also tell you?') },
              { value: 45, feedback: q('Đó là đoạn từ nền nhà lên mặt nước; đề hỏi đoạn nào?', 'That is from the floor up to the water; which gap does the question ask for?') }
            ],
            wrongFeedback: q('Con vẽ thử một đường ngang qua hai mặt nước: từ đường đó xuống nền và xuống đường, bên nào sâu hơn?', 'Draw one level line through both water surfaces: from it, is the floor or the road farther down?'),
            hint: q('Hai số đọc đã cùng đơn vị chưa? Hai mặt nước ngang nhau giúp con so được điều gì?', 'Are both readings in the same unit? What can you compare since the water surfaces are level?'),
            explain: q('Hai mặt nước nằm trên cùng một đường ngang. Đổi 1,3 m = 130 cm; nền nhà cao hơn mặt đường là 130 − 45 = 85 cm.',
              'Both water surfaces lie on the same horizontal line. Since 1.3 m = 130 cm, the floor is 130 − 45 = 85 cm higher than the road.')
          },
          {
            id: 'p8kg-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự thợ hồ lấy mực ngang giữa hai cây cột bằng ống nước.',
              'Put these five stages in the right order for builders marking a level line between two posts with a water hose.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đổ nước vô ống trong suốt và đuổi sạch các bọt khí bên trong', 'Fill the clear hose with water and flush out all air bubbles') },
              { text: q('Kéo một đầu ống tới cây cột xa cần lấy dấu mực ngang', 'Carry one end of the hose over to the distant post to be marked') },
              { text: q('Chỉnh cho mặt nước ở đầu ống gần trùng đúng vạch mẫu trên cột', 'Align the near water surface right on the reference mark on its post') },
              { text: q('Giữ yên hai đầu ống và đợi nước hai bên đứng yên hoàn toàn', 'Hold both ends steady and wait until both water surfaces sit completely still') },
              { text: q('Kẻ một vạch ngang đúng vị trí mặt nước ở cây cột đầu xa', 'Draw a pencil mark right at the water surface on the distant post') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Thợ đổ nước và đuổi hết bọt trước, kéo đầu ống tới cột xa, chỉnh đầu gần khớp vạch mẫu, đợi hai mặt nước đứng yên rồi mới kẻ vạch ngang ở đầu xa.',
              'Builders fill and clear bubbles first, carry the hose to the far post, align the near end with the reference mark, wait for still water, and then draw the far mark.')
          },
          mc('p8kg-p6', 'real-world',
            q('Bảng bốn ống giả sử: sai 1 tới 6 mm, dài 8 tới 30 m. Đội thợ cần sai không quá 2 mm và ống dài ít nhất 15 m. Chọn ống nào?',
              'Four supposed hoses: 1 to 6 mm error, 8 to 30 m long. Builders need at most 2 mm error and at least 15 m length. Which hose?'),
            [
              [q('Ống A, vì sai lệch nhỏ nhất bảng chỉ 1 mm', 'Hose A, because it has the smallest error at 1 mm'),
                q('Ống A chỉ sai 1 mm rất chuẩn, nhưng dài 8 m có đạt mức ít nhất 15 m không?', 'Hose A errs by only 1 mm, yet is 8 m at least 15 m long?')],
              [q('Ống B, vì chiều dài lớn nhất bảng tới 30 m', 'Hose B, because it is the longest hose at 30 m'),
                q('Ống B dài 30 m dư yêu cầu, nhưng sai 6 mm có đạt mức không quá 2 mm không?', 'Hose B is 30 m long, yet is 6 mm error at most 2 mm?')],
              [q('Ống C, vì sai 2 mm và dài tới 20 m', 'Hose C, with 2 mm error and 20 m length'),
                q('Ống C đạt cả hai yêu cầu: sai 2 mm (không quá 2 mm) và dài 20 m (ít nhất 15 m).', 'Hose C meets both targets: 2 mm error (at most 2 mm) and 20 m length (at least 15 m).'), true],
              [q('Ống D, vì cả hai số đều ở mức vừa phải', 'Hose D, because both numbers are mid-range'),
                q('Con so hai số của ống D (4 mm và 12 m) với mốc 2 mm và 15 m xem có đạt cột nào không?', 'Compare Hose D (4 mm and 12 m) with 2 mm and 15 m; does either meet the target?')]
            ],
            q('Ống A quá ngắn (8 m), ống B sai quá lớn (6 mm), ống D không đạt cả hai (4 mm và 12 m). Chỉ ống C (sai 2 mm, dài 20 m) đạt cả hai yêu cầu.',
              'Hose A is too short (8 m), Hose B errs too much (6 mm), and Hose D misses both (4 mm and 12 m). Only Hose C (2 mm, 20 m) meets both criteria.'),
            { svg: figP6, alt: q('Bảng bốn ống giả sử: A 1 mm, 8 m; B 6 mm, 30 m; C 2 mm, 20 m; D 4 mm, 12 m.', 'Table of four supposed hoses: A 1 mm, 8 m; B 6 mm, 30 m; C 2 mm, 20 m; D 4 mm, 12 m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về ống phơi nửa nắng nửa râm, thử nước màu so với nước trong và giữ an toàn gần công trường. Các tình huống đều là giả sử.',
          'Three situations about a half-shaded hose, testing tinted vs clear water and staying safe near a build site. All situations are made up.'),
        questions: [
          mc('p8kg-a1', 'real-world',
            q('Giả sử sáng sớm hai vạch khớp máy laser, tới trưa cùng ống đó lệch 4 mm; nửa ống ngoài nắng, nửa trong râm. Nghi gì và kiểm ra sao?',
              'Suppose morning marks matched a laser, but at noon the same hose is off by 4 mm with half in sun and half in shade. Suspect what and test how?'),
            [
              [q('Nghi nắng làm hỏng tia laser; đổi sang máy khác đo lại', 'Suspect sunlight broke the laser beam; switch to another laser and recheck'),
                q('Nếu máy laser hỏng thì sao sáng sớm nó còn khớp, và nó có nằm ngoài nắng không?', 'If the laser broke, why did it match this morning, and was it even in the sun?')],
              [q('Nghi ánh nắng đẩy ống cong đi; kéo thật căng sợi ống cho thẳng rồi đo', 'Suspect sunlight bent the hose; pull the whole hose tight and straight to recheck'),
                q('Hồi sáng ống cũng uốn lượn mà hai vạch vẫn khớp; vậy từ sáng tới trưa điều gì đã đổi?', 'The hose was curvy this morning too and still matched; what has changed since then?')],
              [q('Nghi nước bên nắng bay hơi hết nên nhẹ đi; đổ thêm nước vô đầu bên râm', 'Suspect sun-side water evaporated; pour extra water into the shaded end'),
                q('Đổ thêm nước thì hai mặt nước cùng dâng; con có biết được vì sao chúng lệch không?', 'Adding water raises both surfaces; would that tell you why they differ?')],
              [q('Nghi nước nắng khối lượng riêng nhỏ hơn; dời ống vô râm đo 3 lần', 'Suspect warm water expands, lower density; move full hose into shade, test 3 times'),
                q('Nước nóng nở ra nên khối lượng riêng nhỏ hơn làm cột nước bên đó cao hơn; dời cả ống vô râm đo 3 lần sẽ rõ.', 'Warmer water has lower density so its column sits higher; moving the whole hose into shade and testing 3 times verifies it.'), true]
            ],
            q('Nước ở nửa ống phơi nắng nóng lên và nở ra nên khối lượng riêng nhỏ hơn, cần cột nước cao hơn để tạo cùng áp suất đáy. Thợ dời cả ống vô bóng râm, đợi bằng nhiệt độ rồi giữ nguyên hai cột đo 3 lần để kiểm chứng.',
              'Sun-warmed water expands and has lower density, needing a taller column for the same bottom pressure. Moving the full hose into shade until temperatures match and testing 3 times on the same posts verifies this.'),
            { svg: figA1, alt: q('Ống nước có nửa trái nằm dưới nắng vàng và nửa phải nằm trong bóng râm xám, bên phải là khung dấu hỏi.', 'A water hose with its left half under yellow sun and right half in grey shade, beside a question mark box.') }),
          mc('p8kg-a2', 'real-world',
            q('Giả sử đội thợ muốn biết nhỏ màu vô nước có giúp đọc mực chuẩn hơn không. Cách so nào công bằng nhất?',
              'Suppose builders want to know if tinting the water helps read levels more accurately. Which comparison is fairest?'),
            [
              [q('6 thợ chỉ đọc nước màu 5 lần rồi hỏi xem ai thấy dễ nhìn hơn', 'Have 6 builders read tinted water 5 times and ask who found it clearer'),
                q('Không có lần đo đối chiếu với nước trong và không so máy laser thì sao biết có chuẩn hơn không?', 'Without clear-water readings and a laser check to compare, how do you know it is truer?')],
              [q('Cùng ống, hai cột, 6 thợ: đọc 5 lần trong và 5 lần màu, so laser', 'Same hose, posts, 6 builders: 5 clear and 5 tinted reads each vs laser'),
                q('Giữ cùng ống, cùng hai cột, 6 thợ đều đọc 5 lần nước trong và 5 lần nước màu rồi so với máy laser là công bằng nhất.', 'Same hose and posts with 6 builders doing 5 clear and 5 tinted reads each against a laser is fairest.'), true],
              [q('3 thợ lâu năm đọc 5 lần nước màu, 3 thợ mới đọc 5 lần nước trong rồi so', 'Have 3 senior builders do 5 tinted reads and 3 new builders do 5 clear reads'),
                q('Chia nhóm thợ khác tay nghề cho hai loại nước thì kết quả khác do màu nước hay do tay nghề?', 'Putting different skill levels on each water type mixes skill with water colour, right?')],
              [q('6 thợ đọc 5 lần nước màu buổi sáng và 5 lần nước trong lúc chiều tối', 'Have 6 builders do 5 tinted reads in morning light and 5 clear reads at dusk'),
                q('Khác ánh sáng sáng và chiều tối thì làm sao biết đọc chuẩn hơn do màu nước hay do trời sáng?', 'Changing light between morning and dusk mixes lighting with water colour, right?')]
            ],
            q('Để so công bằng, dùng cùng một ống, cùng hai cây cột và cùng 6 thợ; mỗi người đọc 5 lần với nước trong và 5 lần với nước màu trong cùng điều kiện rồi đối chiếu sai lệch với máy laser.',
              'A fair test uses the same hose, posts and 6 builders, each taking 5 clear-water and 5 tinted-water readings under the same light and checking errors against a laser.'),
            { svg: figA2, alt: q('Hai ống nước giống nhau đặt cạnh nhau: ống trái nước trong nhạt, ống phải nước pha màu xanh đậm hơn, kèm khung dấu hỏi.', 'Two identical hoses side by side, left with pale clear water and right with tinted blue water, beside a question mark box.') }),
          {
            id: 'p8kg-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ đòi chui qua hàng rào vô chỗ đang xây để ngậm đầu ống thổi bọt khí ra giúp chú thợ. Con sẽ nói gì và làm gì?',
              'Your younger sibling wants to slip past the fence into the build site to put the hose in their mouth and blow bubbles out for the builder. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ hàng rào công trường phía trước, bên phải là khung dấu hỏi con nói gì và làm gì.', 'A neutral frame showing a construction fence beside a question mark asking what you say and do.') },
            points: [
              q('Giữ em ở ngoài hàng rào vì công trường có hố sâu, đinh nhọn, gạch rơi.', 'Keep your sibling outside the fence; sites have pits, nails and falling bricks.'),
              q('Nhắc không ngậm ống nước của thợ vì nước trong ống dơ, không an toàn.', 'Warn never to mouth the builder’s hose because the water inside is dirty.'),
              q('Đứng ngoài nhìn cùng người lớn; thấy bọt thì gọi nói cho chú thợ biết.', 'Watch from outside with an adult; tell the builder from outside if you spot bubbles.')
            ],
            model: q('Em dừng lại, không được chui qua hàng rào nhé! Trong công trường có hố sâu, đinh nhọn và gạch rơi nguy hiểm lắm, còn nước trong ống của thợ cũng dơ không được ngậm vô miệng. Tụi mình đứng ngoài hàng rào với ba thôi, thấy bọt thì gọi nói chú thợ tự xử lí.',
              'Stop—do not slip past the fence! The build site has deep pits, nails and falling bricks, and the water inside the builder’s hose is dirty so never put it in your mouth. Stay outside with Dad and just call out to tell the builder if we see bubbles.'),
            explain: q('Câu trả lời tốt giữ em nhỏ ở ngoài hàng rào công trường, nhắc không ngậm ống nước dơ và đứng ngoài cùng người lớn báo cho thợ nếu thấy bọt khí.',
              'A strong answer keeps the sibling outside the fence, warns against mouthing dirty hose water, and watches with an adult to alert the builder from outside.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 1 chai nhựa trong, đổ nước tới nửa chai rồi vặn chặt nắp. Đặt chai đứng, nằm ngang và nghiêng 3 kiểu khác nhau trên bàn; mỗi kiểu đợi nước đứng yên rồi vẽ chai cùng mặt nước, so mặt nước với mép bàn. Viết 2 câu: mặt nước thế nào khi chai nghiêng, và chai này khác ống của thợ ở chỗ nào. Nước đổ ra sàn thì lau ngay.',
          'At-home task: take 1 clear plastic bottle, fill halfway with water and screw the cap tight. Set it upright, flat, and tilted 3 different ways on a table; wait for still water each time, sketch the bottle and water surface, and compare with the table edge. Write 2 sentences: how the surface behaves when tilted, and how this bottle differs from the builder’s hose. Wipe spills right away.')
      },
      review: {
        cards: [
          { id: 'p8kg-r1', front: q('Vì sao hai mặt nước ở hai đầu ống nhựa trong để hở luôn tự đứng ngang nhau?', 'Why do both water surfaces in an open clear hose always settle level?'),
            back: q('Nước nối liền hai đầu hở như bình thông nhau nên chịu áp suất khí quyển như nhau; áp suất đáy chỉ tuỳ độ sâu nên nước chảy tới khi hai mặt nước cao bằng nhau.', 'Connected water in open ends faces equal atmospheric pressure; since bottom pressure depends only on depth, water flows until both surfaces reach the same height.') },
          { id: 'p8kg-r2', front: q('Nếu ống nước uốn lượn trên đất hay vòng ra sau tường thì hai vạch có còn ngang nhau không?', 'If the hose coils on the ground or loops behind a wall, do the two marks stay level?'),
            back: q('Vẫn ngang nhau, miễn hai đầu ống đều để hở và nước bên trong thông suốt không bị ngắt quãng.', 'Yes, as long as both ends stay open and the water inside connects without interruption.') },
          { id: 'p8kg-r3', front: q('Hai con số thật nào cho thấy độ chuẩn của cách lấy mực bằng nước nối liền?', 'What two real numbers show how accurate linked-water levelling can be?'),
            back: q('Theo FAO, ống dài 10 tới 15 m sai nhiều nhất khoảng 1 cm trên 10 m; còn máy đo trắc địa cùng nguyên lí có thể đọc chuẩn tới 0,01 mm.', 'According to the FAO, a 10 to 15 m hose errs by at most about 1 cm over 10 m, while survey instruments using the same principle read down to 0.01 mm.') },
          { id: 'p8kg-r4', front: q('Vì sao nhấc một đầu ống lên cao không làm mặt nước ở đó cao hơn mặt nước đầu kia?', 'Why does lifting one end of the hose not make its water surface higher than the other?'),
            back: q('Khi nhấc đầu ống lên, vỏ ống đi lên còn mặt nước tụt xuống so với miệng ống để giữ ngang bằng với mặt nước ở đầu kia.', 'Lifting the end raises the plastic tube while the water drops relative to the rim so both surfaces stay at the same height.') },
          { id: 'p8kg-r5', front: q('Cần nhớ quy tắc an toàn nào khi xem thợ xây nhà bằng ống nước?', 'What safety rule applies when watching builders use a water level?'),
            back: q('Công trường có hố sâu, đinh nhọn và gạch rơi nên chỉ đứng ngoài hàng rào nhìn cùng người lớn, tuyệt nhiên không chui vô hay ngậm ống nước của thợ.', 'Construction sites have deep pits, sharp nails and falling bricks: always watch from outside the fence with an adult and never put a builder’s hose in your mouth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

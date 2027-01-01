/* Lesson: b8-porcupine — Con nhím xù gai: có bắn lông được như tên không? /
 * The bristling porcupine: can it shoot its quills?:
 * nhím đuôi ngắn sống trong rừng ở Việt Nam và Đông Nam Á, là thú thuộc bộ gặm nhấm; gai nhím là
 * lông biến đổi, cứng, nhọn, rỗng ruột, có khoang trắng đen, dài tới khoảng 20 cm; khi bị đe doạ
 * nhím dựng gai, rung đuôi kêu lách cách để báo trước, nếu kẻ thù vẫn tới thì lùi nhanh đưa lưng
 * đầy gai về phía đó; gai dính vô da không chặt nên khi đâm trúng sẽ rời ra ở lại trên mình kẻ thù,
 * chứ nhím không bắn gai đi xa được; ban ngày ngủ trong hang hay hốc đá, ban đêm ra tìm rễ, củ,
 * vỏ cây, quả rụng; khảo sát ở Singapore năm 2011 đặt 107 máy chụp ảnh tự động khoảng ba tháng chỉ
 * ghi được nhím đúng 1 lần; an toàn: đứng xa nhìn, không sờ, không dồn vô góc, lỡ bị gai đâm báo
 * người lớn đưa đi khám (bài mở rộng phần Môi trường sống và Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-ca-why: b8ca-c1 b8ca-p1 b8ca-p2 b8ca-p3 b8ca-a1
 * - b8-ca-act: b8ca-c2 b8ca-p4 b8ca-p5 b8ca-p6 b8ca-a2 b8ca-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Animal Diversity Web, Đại học Michigan, https://animaldiversity.org/accounts/Hystricidae/ [trích]:
 *   gai dài tới 20 cm, rung kêu để báo trước, lùi về phía kẻ thù; gai dính không chặt nhưng không
 *   phóng đi được; gặm xương.
 * - Chung và nhóm 2016, Nature in Singapore,
 *   https://www.science.nus.edu.sg/wp-content/uploads/sites/11/2024/02/2016nis063-068.pdf [trích]:
 *   không có bằng chứng nhím phóng gai; 107 máy chụp ảnh tự động từ tháng 3 tới tháng 5 năm 2011,
 *   nhím chỉ được ghi lại một lần; an toàn khi bị quấy nhím dựng gai lùi đâm nên đứng xa, không chạm.
 * - NParks Singapore, https://www.nparks.gov.sg/florafaunaweb/fauna/2/3/238 [trích]: nhím đuôi ngắn
 *   hoạt động ban đêm, ăn quả, rễ, thân cây, ban ngày ở trong hang đào.
 * - MR THT, https://www.youtube.com/watch?v=3aYYJJ7lGGE [đọc trọn lời thoại, tiếng Việt]: nhím thuộc
 *   bộ gặm nhấm, ăn đêm, gặm xương, gai không phóng ra được.
 * - Deep Look, https://www.youtube.com/watch?v=ZphlCdI2yqA [đọc trọn lời thoại, tiếng Anh]: bắn gai
 *   chỉ là chuyện đồn (video quay loài nhím Bắc Mĩ có ngạnh; bài không đưa chuyện ngạnh).
 *
 * Quy ước số liệu: con báo non ở b8ca-c1, thử nghiệm 8 con nhím nghe tiếng chó sủa ở b8ca-c2,
 * bật máy ban ngày ở b8ca-p3, bài toán 12 máy × 30 đêm (18 lần) ở b8ca-p4, bảng bốn khu rừng A–D ở
 * b8ca-p6 (20–70%, 1–8 km), hai máy sau cơn giông ở b8ca-a1, so củ khoai và quả ổi ở b8ca-a2 và
 * các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-porcupine/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    porcupine = D.porcupine, leopard = D.leopard, cameraTrap = D.cameraTrap,
    forestDen = D.forestDen, moonIcon = D.moonIcon;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', NIGHT = '#1e293b', GROUND = '#d6b38c', BARK = '#78350f', DEN = '#451a03';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|g|lần|đêm|tháng|máy|câu|con|cây|giây|lượt|phút|giờ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|g|times?|nights?|months?|cams?|cameras?|cases?|porcupines?|trees?|seconds?|rounds?|minutes?|hours?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: bristling porcupine rattling tail -> ? ---------- */
  var figHook = card(
    rect(16, 20, 174, 148, SKY, LINE, 2, 10) +
    rect(18, 128, 170, 38, GROUND, null, 0, 6) +
    porcupine(108, 114, 1.35, { raised: true, rattle: true }) +
    go(194, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(103, 202, 'xù gai, rung', 'bristling', BLUE) +
    lab(307, 202, 'có bắn gai?', 'shoots quills?', RED),
    238
  );

  /* ---------- learning part 1: rodent, banded quills, rattle & back up, contact detach ---------- */
  var figRodent = card(
    rect(16, 22, 368, 148, NIGHT, LINE, 2, 10) +
    rect(18, 126, 364, 42, GROUND, null, 0, 6) +
    moonIcon(342, 48, 12) +
    forestDen(78, 120, 1.1) +
    porcupine(212, 114, 1.4, {}) +
    dot(286, 128, 6, '#ef4444', INK) +
    oval(316, 130, 10, 6, '#b45309', INK) +
    lab(200, 212, 'thú gặm nhấm sống trong rừng', 'forest-dwelling rodent', BLUE),
    252
  );

  var figQuill = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    /* Enlarged hollow black-and-white banded quill */
    rect(48, 82, 284, 24, '#ffffff', INK, 2.2, 8) +
    rect(48, 82, 62, 24, '#1e293b', INK, 1.8, 6) +
    rect(162, 82, 64, 24, '#1e293b', INK, 1.8) +
    poly('332,82 368,94 332,106', '#1e293b', INK, 2) +
    /* Hollow tube indicator circle on left */
    dot(62, 94, 6, '#e2e8f0', '#ffffff') +
    lab(200, 212, 'lông rỗng, khoang trắng đen', 'hollow banded hair', BLUE),
    252
  );

  var figDefend = card(
    rect(16, 22, 168, 148, NIGHT, LINE, 2, 10) +
    rect(18, 126, 164, 42, GROUND, null, 0, 6) +
    porcupine(108, 114, 1.25, { raised: true, rattle: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, NIGHT, LINE, 2, 10) +
    rect(218, 126, 164, 42, GROUND, null, 0, 6) +
    porcupine(278, 114, 1.15, { flip: true, raised: true }) +
    go(326, 86, 294, 86, AMBER, 4.5) +
    leopard(346, 112, 0.85, { flip: true }) +
    lab(100, 212, 'dựng gai báo', 'warn first', AMBER) +
    lab(300, 212, 'lùi đưa lưng', 'back up', RED),
    252
  );

  var figContact = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    rect(18, 128, 364, 40, GROUND, null, 0, 6) +
    porcupine(174, 116, 1.3, { flip: true, raised: true }) +
    leopard(252, 112, 1.05, { flip: true, quillsOnNose: true }) +
    lab(200, 212, 'chạm trúng gai mới rời', 'detaches on contact', RED),
    252
  );

  /* ---------- learning part 2: night habits & real numbers ---------- */
  var figNight = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 126, 164, 42, GROUND, null, 0, 6) +
    dot(154, 46, 11, '#facc15', AMBER) +
    forestDen(92, 120, 1.05) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, NIGHT, LINE, 2, 10) +
    rect(218, 126, 164, 42, GROUND, null, 0, 6) +
    moonIcon(354, 46, 11) +
    porcupine(284, 114, 1.15, {}) +
    dot(344, 130, 5.5, '#ef4444', INK) +
    lab(100, 212, 'ngày ngủ hang', 'day: in den', BLUE) +
    lab(300, 212, 'đêm kiếm ăn', 'night: forage', AMBER),
    252
  );

  /* Exact coordinates requested by prompt:
   * box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; total height=208 */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(16, 62, 368, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'gai dài tới 20 cm', 'quills up to 20 cm', BLUE) +
    rect(16, 132, 368, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, '107 máy: gặp 1 lần', '107 cams: 1 sighting', GREEN),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, NIGHT, LINE, 2, 10) +
    rect(18, 96, 164, 28, GROUND, null, 0, 4) +
    porcupine(102, 84, 1.05, { raised: true, rattle: true }) +
    rect(216, 18, 168, 108, NIGHT, LINE, 2, 10) +
    rect(218, 96, 164, 28, GROUND, null, 0, 4) +
    moonIcon(358, 38, 9) +
    cameraTrap(244, 72, 0.72, true) +
    porcupine(314, 86, 0.9, {}) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'không bắn gai', 'cannot shoot', RED) +
    lab(300, 168, 'chạm mới rời', 'on contact', BLUE) +
    lab(100, 228, 'kiếm ăn đêm', 'night feeder', AMBER) +
    lab(300, 228, 'đứng xa nhìn', 'keep afar', GREEN),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, NIGHT, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    porcupine(82, 114, 1.05, { raised: true, rattle: true }) +
    leopard(172, 112, 0.85, { flip: true }) +
    go(174, 80, 206, 80, AMBER, 3.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao báo lùi xa?', 'why did it back off?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, NIGHT, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    rect(34, 62, 24, 34, '#334155', '#ffffff', 1.6, 4) +
    path('M64,70 Q72,78 64,86 M72,64 Q82,78 72,92', AMBER, 2.2) +
    porcupine(152, 114, 1.15, { raised: true, rattle: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is fairest?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    porcupine(122, 112, 1.3, { raised: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'ví dụ nào cùng kiểu?', 'which shares this trait?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    porcupine(118, 112, 1.25, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'gai rụng: trống suốt đời?', 'lost quills: bare forever?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    dot(186, 52, 14, '#facc15', AMBER) +
    cameraTrap(72, 92, 1.05, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chỉ bật máy ban ngày?', 'cameras on by day only?', RED),
    248
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '12 máy chụp', '12 cameras', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '30 đêm đặt', '30 nights', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'gặp 18 lần', '18 sightings', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, '100 đêm máy', '100 cam-nights', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'trung bình mấy lần?', 'how many sightings?', RED),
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
      ['A', '70%', '70 %', '1 km', '1.0 km'],
      ['B', '20%', '20 %', '8 km', '8.0 km'],
      ['C', '60%', '60 %', '5 km', '5.0 km'],
      ['D', '40%', '40 %', '2 km', '2.0 km']
    ];
    var s = lab(56, 28, 'Khu', 'Zone', INK) +
      lab(176, 28, 'Thức ăn', 'Food', GREEN) +
      lab(326, 28, 'Xa đường', 'To road', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        lab(182, y0 + 24, r[1], r[2], INK) +
        lab(326, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'khu nào đạt cả hai mức?', 'which zone meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, NIGHT, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    cameraTrap(58, 92, 0.9, true) +
    cameraTrap(158, 92, 0.9, true) +
    dot(198, 86, 16, GREEN, INK) + dot(204, 102, 14, '#22c55e', INK) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm ra sao?', 'suspect and test how?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 214, 144, NIGHT, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    porcupine(120, 106, 1.05, {}) +
    oval(64, 138, 16, 8, '#c2410c', INK) +
    dot(182, 136, 10, '#84cc16', INK) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so hai món sao công bằng?', 'how to compare fairly?', BLUE),
    244
  );

  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    rect(26, 126, 200, 28, GROUND, null, 0, 4) +
    path('M44,52 V128 M72,52 V128 M100,52 V128 M36,72 H110 M36,102 H110', SLATE, 3) +
    porcupine(92, 114, 0.95, { raised: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'con nói gì và làm gì?', 'what do you say and do?', BLUE),
    234
  );

  var altQuill = q('Một chiếc gai nhím phóng to: rỗng ruột, cứng, nhọn, có các khoang trắng đen xen kẽ.',
    'An enlarged porcupine quill: hollow, stiff, sharp, with alternating black-and-white bands.');
  var altDefend = q('Bên trái là con nhím dựng gai và rung đuôi kêu; bên phải là nhím quay lưng lùi về phía con báo.',
    'Left: a porcupine raising quills and rattling its tail; right: backing its spiny rear toward a leopard.');
  var altContact = q('Con nhím quay lưng đầy gai áp sát con báo; vài chiếc gai rời ra dính trên mõm báo khi chạm trúng.',
    'A porcupine with raised quills touching a leopard; a few quills detach onto the leopard’s snout on contact.');
  var altNight = q('Bên trái là ban ngày nhím ngủ trong hang dưới gốc cây; bên phải là ban đêm có trăng, nhím ra tìm quả rụng.',
    'Left: daytime with a den under tree roots where the porcupine sleeps; right: moonlight with the porcupine foraging.');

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
    id: 'b8-porcupine',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Môi trường sống và Hệ sinh thái. Con nhím xù gai rung đuôi lách cách: nó có bắn lông đi xa như tên không?',
      'An extension on Habitats and Ecosystems. A bristling porcupine rattles its tail: can it really shoot its quills like arrows?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('sinh vật', 'organism'),
      q('quần thể', 'population'),
      q('hệ sinh thái', 'ecosystem'),
      q('chuỗi thức ăn', 'food chain'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'MR THT', verified: '2027-01-01', title: q('Những điều thú vị về loài nhím', 'Interesting facts about porcupines (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=3aYYJJ7lGGE' },
      { kind: 'video', lang: 'en', source: 'Deep Look', verified: '2027-01-01', title: q('Bộ gai của loài nhím Bắc Mĩ (tiếng Anh)', 'Porcupines Give You 30,000 Reasons to Back Off'), url: 'https://www.youtube.com/watch?v=ZphlCdI2yqA' }
    ],
    steps: {
      hook: {
        scenario: q('Buổi chiều ở vườn thú, con nhím đang nằm im bỗng xù hết gai, đuôi rung kêu lách cách. Em nhỏ kéo áo con la lên: chạy đi, nó bắn lông trúng mình bây giờ! Trong phim hoạt hình cũng hay vẽ nhím bắn gai vèo vèo.',
          'At the zoo one afternoon, a quiet porcupine suddenly raises its quills and rattles its tail. Your younger sibling tugs your shirt: run, it will shoot quills at us! Cartoons often show porcupines firing quills too.'),
        prompt: q('Theo con, con nhím có bắn gai bay xa tới chỗ mình được không?',
          'Can a porcupine really shoot its quills through the air at you?'),
        figure: { svg: figHook, alt: q('Con nhím thân nâu đen đang xù gai khoang trắng đen và rung đuôi kêu lách cách, mũi tên chỉ sang khung dấu hỏi.',
          'A dark-brown porcupine raising black-and-white banded quills and rattling its tail, with an arrow pointing to a question mark box.') },
        options: [
          { text: q('Có, nó phóng gai bay xa vài mét như bắn mũi tên', 'Yes, it fires quills several metres like arrows') },
          { text: q('Không, gai chỉ rời ra khi đã chạm trúng kẻ thù', 'No, quills detach only when they touch a foe') },
          { text: q('Có, nó rung đuôi thật mạnh để văng gai đi xa', 'Yes, shaking its tail flings quills far away') }
        ],
        answer: 1,
        reveal: q('Nhím không bắn gai đi xa được. Khi bị đe doạ, nó dựng gai và rung đuôi để báo trước. Gai chỉ rời ra khỏi da khi đã chạm vô kẻ thù. Vậy bộ gai này giúp nhím tự vệ ra sao trong rừng?',
          'Porcupines cannot shoot quills through the air. When threatened, they raise quills and rattle their tail as a warning. Quills detach only on contact. How does this spiny coat help them survive in the forest?')
      },
      explore: {
        intro: q('Khu rừng mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample forest and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-porcupine/lab',
        tasks: [
          { id: 'b8ca-t1', auto: true, text: q('Mở Gặp nhím nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer sightings? Get 4 cases right on the first guess.') },
          { id: 'b8ca-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8ca-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm gặp nhím nhiều hơn, ít hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes bring more, fewer, or about the same sightings?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bộ gai nhím có gì đặc biệt và dùng để làm gì?', 'What is special about porcupine quills and how are they used?'),
            items: [
              { svg: figRodent, alt: q('Con nhím đuôi ngắn thân nâu đen sống trong rừng cùng hang dưới gốc cây và quả rụng.', 'A dark-brown short-tailed porcupine in a forest beside a den under tree roots and fallen fruit.'),
                text: q('Nhím đuôi ngắn sống trong rừng Việt Nam, thuộc bộ gặm nhấm; là **sinh vật tiêu thụ** ăn thực vật.', 'Short-tailed porcupines live in Vietnamese forests; as rodents, they are plant-eating **consumers**.') },
              { svg: figQuill, alt: altQuill,
                text: q('Gai nhím là lông biến đổi, cứng, nhọn, rỗng ruột, có khoang trắng đen, là đặc điểm **thích nghi** rõ rệt.', 'Quills are stiff, sharp, hollow modified hairs with black-and-white bands, a clear **adaptation**.') },
              { svg: figDefend, alt: altDefend,
                text: q('Bị đe doạ, nhím dựng gai, rung đuôi kêu báo trước; kẻ thù vẫn tới thì nhím lùi đưa lưng gai.', 'When threatened, it raises quills and rattles to warn; if a predator keeps coming, it backs up spiny-side first.') },
              { svg: figContact, alt: altContact,
                text: q('Gai dính da không chặt nên đâm trúng thì rời ra trên mình kẻ thù, không phóng gai đi xa.', 'Quills sit loosely in skin so they detach on contact into the attacker, never shot through the air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhím bắn gai như bắn tên? Không: gai chỉ rời ra khi đã chạm vô kẻ thù, nhím không phóng gai đi xa được.', 'Do porcupines shoot quills like arrows? No: quills only detach on contact; porcupines cannot launch them.') },
          {
            type: 'check',
            question: mc('b8ca-c1', 'explain',
              q('Giả sử một con báo non từng lao vô con nhím và bị gai đâm đau. Tháng sau gặp con nhím khác, vừa nghe tiếng lách cách là nó lùi xa. Vì sao?',
                'Suppose a young leopard once lunged at a porcupine and got painfully poked. A month later it meets another porcupine, hears the rattle and backs off. Why?'),
              [
                [q('Báo non sợ bóng tối nên nghe tiếng động lạ nào cũng phải lùi', 'The young leopard fears the dark and backs off from any odd sound'),
                  q('Tháng trước nó còn lao vô con nhím đầu tiên; từ đó tới nay có chuyện gì khác?', 'Last month it rushed at the first porcupine; what has changed since then?')],
                [q('Con nhím mới đã bắn gai từ xa trúng người con báo', 'The new porcupine shot quills from afar and hit it'),
                  q('Nhím có phóng gai bay đi xa được không, hay gai chỉ rời ra khi chạm?', 'Can a porcupine shoot quills from afar, or do they detach only on contact?')],
                [q('Báo gắn tiếng đó với lần đau nên tránh, cả hai khỏi thương', 'It links the rattle with pain and backs off, sparing both'),
                  q('Tiếng rung đuôi báo trước giúp báo tránh lần đau nữa, còn nhím cũng không phải đánh nhau.', 'The warning rattle reminds the leopard of pain so both animals avoid injury.'), true],
                [q('Con báo nhận ra đúng con nhím cũ nên chủ động nhường đường', 'The leopard recognizes the old porcupine and lets it pass'),
                  q('Đề nói đây là một con nhím khác, không phải con cũ. Dấu hiệu nào làm báo lùi ngay?', 'The prompt says it is a different porcupine. Which signal made the leopard back off?')]
              ],
              q('Tiếng rung đuôi lách cách là tín hiệu báo trước rõ ràng. Con báo đã gắn âm thanh đó với lần bị gai đâm đau trước đây nên chủ động lùi ra xa, nhờ vậy cả hai con đều tránh bị thương.',
                'Tail rattling is a clear warning signal. The leopard linked that sound with its earlier painful encounter and backed away, keeping both animals unhurt.'),
              { svg: figC1, alt: q('Con nhím dựng gai rung đuôi bên trái, con báo có mũi tên lùi ra xa bên phải, kèm khung dấu hỏi.', 'A bristling rattling porcupine on the left and a leopard with a backing-away arrow on the right, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Nhím sống thế nào trong rừng và con số ngoài đời', 'How porcupines live in the forest and real-world numbers'),
            items: [
              { svg: figNight, alt: altNight,
                text: q('Ban ngày nhím ngủ hang, hốc đá; ban đêm ra tìm rễ, củ, vỏ cây, quả rụng.', 'By day they sleep in dens or rocks; at night they forage for roots, tubers, bark and fruit.') },
              { svg: figRealNum, alt: q('Hai khung số thật: gai nhím dài tới 20 cm; khảo sát Singapore 2011 đặt 107 máy chụp tự động chỉ gặp 1 lần.', 'Two real-number boxes: quills up to 20 cm long; 2011 Singapore survey with 107 camera traps recorded 1 sighting.'),
                text: q('Gai dài tới khoảng 20 cm. Ở Singapore năm 2011, 107 máy chụp đặt ba tháng chỉ ghi được nhím 1 lần.', 'Quills reach about 20 cm long. In Singapore in 2011, 107 camera traps over three months recorded a porcupine just once.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhím xù gai là để đi tấn công? Không: đó là cách doạ và tự vệ; nhím ăn rễ, củ, vỏ cây, quả rụng.', 'Do porcupines bristle to attack? No: bristling is for warning and defence; they eat roots, tubers, bark and fruit.') },
          {
            type: 'check',
            question: mc('b8ca-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn biết nhím có rung đuôi nhiều hơn khi nghe tiếng chó sủa không. Cách làm nào cho kết quả chắc nhất?',
                'Suppose researchers want to test if porcupines rattle their tails more when hearing dog barks. Which test gives the clearest answer?'),
              [
                [q('Cùng 8 con, cùng chỗ và giờ, mở chó sủa và mưa to bằng nhau, đếm 1 phút', 'Same 8 porcupines, spot and time, equal-loudness bark and rain, count 1 min'),
                  q('Giữ nguyên con vật, chỗ, giờ và độ to, chỉ đổi loại âm thanh giúp so sánh công bằng.', 'Keeping animals, place, time and loudness fixed while changing only the sound makes a fair comparison.'), true],
                [q('Cho 8 con nghe tiếng chó sủa ban đêm còn tiếng mưa nghe ban ngày', 'Play dog barks to 8 porcupines at night and rain during the day'),
                  q('Ban ngày nhím ngủ còn ban đêm nhím thức; đổi cả giờ lẫn tiếng thì biết do cái nào?', 'Porcupines sleep by day and wake at night; changing both time and sound mixes up the cause.')],
                [q('Chỉ mở loa tiếng chó sủa cho 8 con nghe rồi đếm số lần rung đuôi', 'Play only dog barks to 8 porcupines and count how often they rattle'),
                  q('Nếu không có tiếng khác để so cùng điều kiện, sao biết nhím rung nhiều hơn vì chó sủa?', 'Without another sound to compare under the same conditions, how do you know barks caused more rattling?')],
                [q('Cho 4 con ở vườn thú nghe chó sủa và 4 con trong rừng nghe tiếng mưa', 'Play barks to 4 zoo porcupines and rain to 4 wild forest porcupines'),
                  q('Nhím ở vườn thú và nhím trong rừng sống khác hẳn nhau; đổi cả nơi ở thì có công bằng không?', 'Zoo and wild porcupines live in very different places; changing the group too makes it unfair.')]
              ],
              q('Để biết chắc tiếng chó sủa có làm nhím rung đuôi nhiều hơn không, phải giữ giống nhau con vật, chỗ, giờ và độ to loa, chỉ đổi giữa tiếng chó sủa và tiếng mưa làm đối chứng.',
                'To test whether dog barks increase tail rattling, keep the animals, place, time and speaker loudness the same, changing only between dog barks and rain as a control.'),
              { svg: figC2, alt: q('Chiếc loa phát sóng âm về phía con nhím đang dựng gai rung đuôi vào ban đêm, bên phải là khung dấu hỏi.', 'A speaker playing sound waves toward a bristling porcupine at night, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Gặp nhím thì đứng xa nhìn, không sờ, không dồn nó vô góc. Lỡ bị gai đâm: báo người lớn đưa đi khám.', 'If you see a porcupine, watch from afar; never touch or corner it. If poked by a quill, tell an adult to see a doctor.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: nhím xù gai rung đuôi và nhím kiếm ăn đêm trước máy chụp ảnh tự động, kèm bốn ý chính.', 'Two summary scenes: a bristling rattling porcupine and a night-foraging porcupine by a camera trap, with four key ideas.') },
        keyPoints: [
          { svg: figQuill, alt: altQuill, text: q('Gai nhím là lông biến đổi cứng, nhọn, khoang trắng đen.', 'Quills are stiff, sharp, black-and-white modified hairs.') },
          { svg: figContact, alt: altContact, text: q('Nhím không bắn gai; gai chỉ rời ra khi đã chạm trúng.', 'Porcupines cannot shoot quills; quills detach only on contact.') },
          { svg: figNight, alt: altNight, text: q('Ban ngày nhím ngủ hang, ban đêm ra ăn rễ, củ, quả rụng.', 'By day they sleep in dens; at night they eat roots and fruit.') },
          { svg: figDefend, alt: altDefend, text: q('Dựng gai, rung đuôi để tự vệ; gặp nhím nhớ đứng xa nhìn.', 'Bristling and rattling are defence; always watch from afar.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: nhím là sinh vật tiêu thụ ăn thực vật trong chuỗi thức ăn rừng.', 'Links to Ecosystems: porcupines are plant-eating consumers inside forest food chains.') },
          { lesson: 'b8-environment', note: q('Nối với bài Môi trường sống: giữ hang trú và nguồn củ quả giúp duy trì quần thể nhím.', 'Links to Habitats: preserving dens and forest food helps maintain porcupine populations.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ca-p1', 'connect',
            q('Nối với bài Môi trường sống. Gai là đặc điểm cơ thể giúp nhím tránh bị ăn trong chuỗi thức ăn. Việc nào sau đây cũng cùng kiểu đó?',
              'Link to Habitats. Quills are a body feature helping porcupines avoid being eaten in a food chain. Which example below is the same kind?'),
            [
              [q('Cây lúa trong ruộng cần nước để lớn lên', 'Rice plants in a field need water to grow'),
                q('Cần nước để lớn là nhu cầu sống từ môi trường, có phải bộ phận cơ thể cản kẻ thù không?', 'Needing water to grow is a habitat need; is it a body part blocking predators?')],
              [q('Con rùa có chiếc mai cứng che kín phần thân', 'A turtle has a hard shell shielding its body'),
                q('Mai cứng của rùa giống bộ gai nhím: đều là cấu tạo cơ thể giúp tự vệ trước kẻ thù.', 'A turtle’s hard shell, like porcupine quills, is a body structure that defends against predators.'), true],
              [q('Đàn trâu rủ nhau xuống sông uống nước lúc trưa', 'A herd of buffalo walks to a river to drink at noon'),
                q('Đi uống nước là hoạt động tìm nước uống, không phải đặc điểm cấu tạo cơ thể tự vệ.', 'Walking to drink is a behaviour for water, not a defensive body structure.')],
              [q('Con mèo rình chuột ngoài sân lúc trời vừa tối', 'A cat stalks a mouse in the yard at nightfall'),
                q('Con mèo đang đi săn hay đang có bộ phận cơ thể giúp nó khỏi bị ăn?', 'Is the cat hunting, or does a body part keep it from being eaten?')]
            ],
            q('Gai nhím và mai cứng của rùa đều là đặc điểm cấu tạo cơ thể giúp sinh vật thích nghi và giảm nguy cơ bị kẻ thù ăn thịt trong hệ sinh thái.',
              'Both porcupine quills and a turtle’s hard shell are defensive body structures helping organisms avoid predators in an ecosystem.'),
            { svg: figP1, alt: q('Khung trắng trung tính vẽ con nhím dựng gai, bên phải là khung dấu hỏi.', 'A neutral white frame showing a bristling porcupine beside a question mark box.') }),
          mc('b8ca-p2', 'find-error',
            q('Bạn Bảo nói: “Con nhím rụng mất mấy cái gai rồi thì chỗ đó trên lưng sẽ trống suốt đời.” Bạn Bảo nhầm ở chỗ nào?',
              'Bao says: “Once a porcupine loses a few quills, that patch on its back stays bare for life.” Where is Bao wrong?'),
            [
              [q('Gai nhím dính rất chặt nên không bao giờ rụng khỏi da', 'Porcupine quills stick so tightly they never fall out'),
                q('Lúc đâm vô kẻ thù, gai nhím có rời ra khỏi da không?', 'When quills poke an attacker, do they detach from the porcupine’s skin?')],
              [q('Gai bên cạnh sẽ dài dần ra rồi che kín hết chỗ trống đó', 'Nearby quills slowly grow longer and cover the bare spot'),
                q('Tóc con rụng một sợi thì chỗ đó về sau ra sao?', 'When you lose one hair, what happens at that spot later?')],
              [q('Nhím chỉ có gai lúc còn nhỏ, lớn lên gai tự rụng hết', 'Porcupines have quills only when young and lose them all'),
                q('Nhím trưởng thành vẫn cần bộ gai để tự vệ suốt đời chứ, sao lại rụng hết?', 'Adult porcupines still need quills for defence all their lives, don’t they?')],
              [q('Gai là lông biến đổi nên rụng rồi vẫn mọc lại như tóc', 'Quills are modified hairs, so lost ones grow back like hair'),
                q('Gai nhím vốn là lông biến đổi; giống như lông và tóc, cái nào rụng đi sẽ có cái mới mọc thay.', 'Quills are modified hairs; just like fur and hair, lost quills are replaced by new ones.'), true]
            ],
            q('Gai nhím thực chất là lông đã biến đổi. Giống như lông ở các loài thú hay tóc ở người, gai bị rụng hoặc rời ra khi tự vệ sẽ dần mọc lại cái mới.',
              'Porcupine quills are modified hairs. Just like animal fur or human hair, quills lost during defence gradually grow back.'),
            { svg: figP2, alt: q('Khung trắng vẽ con nhím đang đứng yên, bên phải là khung dấu hỏi gai rụng có trống suốt đời không.', 'A white frame showing a standing porcupine beside a question mark asking if lost quills leave bare patches forever.') }),
          mc('b8ca-p3', 'what-if',
            q('Giả sử nhóm khảo sát chỉ bật máy chụp ảnh tự động từ 8 giờ sáng tới 16 giờ chiều suốt một tháng. Chuyện gì dễ xảy ra nhất?',
              'Suppose a survey team turns camera traps on only from 8:00 to 16:00 for a full month. What is most likely to happen?'),
            [
              [q('Gần như không chụp được nhím, nhưng chưa thể nói rừng hết nhím', 'Almost no porcupine photos, yet that does not prove none live there'),
                q('Nhím ngủ trong hang ban ngày và ra ngoài ban đêm, nên chỉ bật máy ban ngày sẽ bỏ sót nhím.', 'Porcupines sleep in dens by day and roam at night, so daytime-only cameras will miss them.'), true],
              [q('Chụp được rất nhiều nhím vì ban ngày trời sáng rõ dễ thấy', 'Many porcupine photos because bright daylight makes them easy to see'),
                q('Trời sáng rõ nhưng ban ngày con nhím thường đang ở đâu?', 'Daylight is bright, yet where is a porcupine usually during the day?')],
              [q('Không chụp được con nào nên kết luận chắc chắn rừng đã hết nhím', 'Zero photos prove for certain that porcupines are gone from the forest'),
                q('Nếu bật máy sai khung giờ nhím hoạt động thì ảnh trống có đủ chứng minh rừng hết nhím không?', 'If cameras run when porcupines are asleep, do empty cards prove the forest has none?')],
              [q('Thấy máy bật ban ngày nên nhím đổi sang đi kiếm ăn buổi trưa', 'Seeing daytime cameras, porcupines switch to foraging at noon'),
                q('Máy chụp buộc yên trên thân cây có làm nhím đổi hẳn thói quen ăn đêm sang ăn trưa không?', 'Does a silent camera strapped to a tree make porcupines switch from night to noon foraging?')]
            ],
            q('Nhím hoạt động vào ban đêm và ngủ trong hang suốt ban ngày. Chỉ bật máy từ 8 giờ sáng tới 16 giờ chiều sẽ hầu như không chụp được nhím, và kết quả đó không chứng minh được rừng hết nhím.',
              'Porcupines are active at night and sleep in dens by day. Running cameras only from 8:00 to 16:00 misses them almost completely, without proving the forest has no porcupines.'),
            { svg: figP3, alt: q('Cảnh rừng ban ngày có mặt trời sáng và máy chụp ảnh tự động buộc trên thân cây, bên phải là khung dấu hỏi.', 'A bright daytime forest scene with a sun and a camera trap on a tree trunk, beside a question mark box.') }),
          {
            id: 'b8ca-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 12 máy chụp ảnh tự động đặt trong rừng 30 đêm, tất cả ghi được nhím 18 lần. Trung bình cứ 100 đêm máy (1 máy chạy 1 đêm là 1 đêm máy) ghi được nhím mấy lần?',
              'Suppose 12 camera traps run in a forest for 30 nights and record porcupines 18 times in total. On average, how many times per 100 camera-nights (1 camera for 1 night = 1 camera-night) is a porcupine recorded?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 12 máy chụp, 30 đêm đặt, ghi được 18 lần, tính trên 100 đêm máy, cùng ô dấu hỏi.', 'Four supposed data tiles: 12 cameras, 30 nights, 18 sightings, per 100 camera-nights, plus a question mark box.') },
            answer: 5, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 18, feedback: q('18 là số lần ghi được của cả đợt; đề hỏi tính trên bao nhiêu đêm máy?', '18 is the count for the whole survey; how many camera-nights does the question ask about?') },
              { value: 60, feedback: q('Con mới chia cho số đêm; mỗi đêm có mấy máy cùng chạy?', 'You divided by nights only; how many cameras ran each night?') },
              { value: 20, feedback: q('Con thử xem phép chia của mình có bị lật ngược không: đề hỏi số lần hay số đêm máy?', 'Is your division upside down: does the question ask for sightings or camera-nights?') }
            ],
            wrongFeedback: q('Con đã tính cả đợt có bao nhiêu đêm máy chưa, rồi mới quy về mốc đề hỏi?', 'Have you found the total camera-nights first, then scaled to the amount asked?'),
            hint: q('Một máy chạy một đêm là một đêm máy; vậy nhiều máy chạy nhiều đêm thì tính sao?', 'One camera for one night is one camera-night; so how do you count many cameras over many nights?'),
            explain: q('Tổng số đêm máy là 12 × 30 = 360. Trung bình trên 100 đêm máy ghi được 18 : 360 × 100 = 5 lần.', 'Total camera-nights are 12 × 30 = 360. On average, 100 camera-nights record 18 ÷ 360 × 100 = 5 sightings.')
          },
          {
            id: 'b8ca-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự một cuộc chạm trán trong rừng đêm giữa con nhím và con báo.',
              'Put these five stages in the right order for a night encounter in the forest between a porcupine and a leopard.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nhím ra khỏi hang đi tìm củ, quả trong đêm', 'The porcupine leaves its den to forage at night') },
              { text: q('Một con báo phát hiện và tiến lại gần con nhím', 'A leopard spots the porcupine and approaches closely') },
              { text: q('Nhím dựng bộ gai lên và rung đuôi kêu lách cách', 'The porcupine raises its quills and rattles its tail') },
              { text: q('Con báo vẫn xông tới nên nhím lùi nhanh, đưa lưng gai về phía nó', 'The leopard still charges, so the porcupine backs up spiny-side first') },
              { text: q('Gai đâm trúng rồi rời ra khỏi da nhím, con báo đau bỏ đi', 'Quills poke and detach from the porcupine, and the leopard retreats') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nhím ra khỏi hang kiếm ăn đêm, gặp báo tiến gần thì dựng gai rung đuôi cảnh báo. Khi báo vẫn xông tới, nhím lùi nhanh đưa lưng gai về phía nó làm gai đâm trúng, rời ra khiến báo bỏ đi.',
              'The porcupine leaves its den at night, raises quills and rattles when a leopard nears, backs up when the leopard charges, and detaches quills on contact so the leopard retreats.')
          },
          mc('b8ca-p6', 'real-world',
            q('Bảng bốn khu rừng giả sử: củ, quả 20 tới 70%, cách đường 1 tới 8 km. Nhóm bảo tồn cần thức ăn từ 50% và cách đường từ 3 km. Chọn khu nào?',
              'Four supposed forest zones: 20 to 70% food area, 1 to 8 km from roads. Conservationists need at least 50% food and at least 3 km from roads. Which zone?'),
            [
              [q('Khu A, vì phần đất có củ, quả cao nhất bảng tới 70%', 'Zone A, because its food area is highest at 70%'),
                q('Khu A có 70% đất thức ăn, nhưng cách đường xe chạy 1 km có đạt mức ít nhất 3 km không?', 'Zone A has 70% food area, yet is 1 km from the road at least 3 km?')],
              [q('Khu B, vì nằm xa đường xe chạy nhất tới 8 km', 'Zone B, because it lies farthest from roads at 8 km'),
                q('Khu B cách đường 8 km rất yên tĩnh, nhưng 20% đất có củ quả có đạt mức ít nhất 50% không?', 'Zone B is 8 km from roads, yet is 20% food area at least 50%?')],
              [q('Khu C, vì có 60% đất củ quả và cách đường xe 5 km', 'Zone C, with 60% food area and 5 km from roads'),
                q('Khu C đạt cả hai điều kiện: 60% lớn hơn 50% và cách đường 5 km xa hơn 3 km.', 'Zone C meets both targets: 60% beats 50% and 5 km beats 3 km.'), true],
              [q('Khu D, vì các số liệu đều ở mức vừa phải giữa bảng', 'Zone D, because both numbers sit near the middle'),
                q('Con so từng cột của khu D với hai mốc 50% và 3 km xem có cột nào đạt không?', 'Compare both columns of Zone D against 50% and 3 km; does either meet the mark?')]
            ],
            q('Khu A quá gần đường (1 km), khu B quá ít thức ăn (20%), khu D thiếu cả hai (40% và 2 km). Chỉ khu C (60% và 5 km) đạt cả hai mức nhóm bảo tồn cần.',
              'Zone A is too close to roads (1 km), Zone B has too little food (20%), and Zone D misses both (40% and 2 km). Only Zone C (60% and 5 km) meets both criteria.'),
            { svg: figP6, alt: q('Bảng bốn khu rừng giả sử: A 70%, 1 km; B 20%, 8 km; C 60%, 5 km; D 40%, 2 km.', 'Table of four supposed forest zones: A 70%, 1 km; B 20%, 8 km; C 60%, 5 km; D 40%, 2 km.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về đặt máy chụp ảnh tự động, thử thức ăn ở vườn thú và giữ an toàn khi gặp nhím. Các tình huống đều là giả sử.',
          'Three situations about camera traps, a zoo food test and staying safe near a porcupine. All situations are made up.'),
        questions: [
          mc('b8ca-a1', 'real-world',
            q('Giả sử hai máy chụp đặt gần nhau; máy phải từ hôm buộc lại sau giông chỉ chụp toàn lá, còn máy trái vẫn chụp được nhím. Nghi gì và kiểm ra sao?',
              'Suppose two nearby cameras run together; since being re-tied after a storm, the right camera photographs only leaves while the left still catches porcupines. What to suspect and test?'),
            [
              [q('Nghi nhím sợ máy phải; tháo bỏ luôn máy phải đem về', 'Suspect porcupines fear the right camera; remove it now'),
                q('Tháo máy đem về thì có kiểm chứng được nguyên nhân vì sao máy chỉ chụp toàn lá không?', 'Does taking the camera away test why it was photographing only leaves?')],
              [q('Nghi khu bên phải hết nhím; chỉ cần xem lại thẻ nhớ cũ', 'Suspect the right side has no porcupines; just check old cards'),
                q('Hai máy đặt rất gần nhau và sự cố bắt đầu đúng hôm buộc lại máy; chi tiết đó gợi điều gì?', 'Both cameras are close together and the issue began right after re-tying; what does that suggest?')],
              [q('Nghi máy phải hết pin; đổi sang bật máy đó vào ban ngày', 'Suspect a dead battery; switch that camera to daytime only'),
                q('Máy vẫn chụp được nhiều ảnh lá chứng tỏ còn pin, và bật ban ngày có chụp được nhím không?', 'Photos of leaves show the battery works, and would daytime cameras catch nocturnal porcupines?')],
              [q('Nghi máy buộc lệch vô lá; chỉnh theo máy trái, thử 10 đêm', 'Suspect tilted aim at leaves; match left aim, test 10 nights'),
                q('Chỉnh lại độ cao và hướng cho giống máy trái, giữ nguyên vị trí rồi chạy 10 đêm giúp kiểm tra đúng nguyên nhân.', 'Matching the left camera’s height and angle at the same spot for 10 nights directly tests the cause.'), true]
            ],
            q('Sự cố xảy ra đúng sau khi buộc lại máy phải và ảnh chỉ toàn lá, nên nghi ống kính quay lệch vô bụi lá. Chỉnh cùng độ cao, hướng với máy trái, giữ nguyên chỗ và chạy thêm 10 đêm sẽ kiểm chứng rõ.',
              'The issue began right after re-tying and produced only leaf shots, pointing to a tilted aim. Matching the left camera’s height and direction at the same spot for 10 nights tests this cleanly.'),
            { svg: figA1, alt: q('Hai máy chụp ảnh tự động đặt gần nhau trong rừng đêm, trước máy bên phải có bụi lá rậm, kèm khung dấu hỏi.', 'Two nearby camera traps in a night forest with dense leaves right in front of the right camera, beside a question mark box.') }),
          mc('b8ca-a2', 'real-world',
            q('Giả sử vườn thú muốn biết nhím thích củ khoai hay quả ổi hơn. Cách so nào sau đây công bằng nhất?',
              'Suppose a zoo wants to know if a porcupine prefers sweet potato or guava. Which comparison below is fairest?'),
            [
              [q('Đêm 1 cho 500 g khoai, đêm 2 cho 100 g ổi rồi so phần ăn', 'Give 500 g sweet potato night 1 and 100 g guava night 2'),
                q('Hai món khác hẳn khối lượng và đặt ở hai đêm khác nhau thì so sánh có công bằng không?', 'Different weights on different nights mix up two factors; is that a fair comparison?')],
              [q('Cùng con nhím, giờ tối, mỗi thứ 200 g, đổi bên trái phải, cân 6 đêm', 'Same porcupine, night time, 200 g each, swap sides, weigh 6 nights'),
                q('Cùng khối lượng 200 g, cùng giờ, đổi bên mỗi đêm và lặp 6 đêm loại trừ thói quen ăn một bên.', 'Equal 200 g portions at the same time, swapping sides over 6 nights rules out side preference.'), true],
              [q('Cho nhím ăn khoai buổi trưa và ăn ổi lúc nửa đêm rồi nhìn', 'Feed sweet potato at noon and guava at midnight and watch'),
                q('Nhím ngủ buổi trưa và ăn ban đêm; đổi khung giờ sẽ làm kết quả lệch về món nào?', 'Porcupines sleep at noon and eat at night; changing the hour skews the result.')],
              [q('Đặt khoai gần cửa hang còn ổi đặt ở góc xa chuồng suốt 1 đêm', 'Put sweet potato near the den and guava in a far corner for 1 night'),
                q('Đặt một món gần hơn và chỉ thử 1 đêm thì biết nhím chọn vì ngon hơn hay vì gần hơn?', 'Putting one closer for just 1 night cannot separate taste preference from convenience.')]
            ],
            q('Muốn so công bằng phải dùng cùng con nhím, cùng giờ tối, cùng khối lượng 200 g đặt cạnh nhau, đổi bên trái phải mỗi đêm để tránh thói quen chọn một phía và cân phần còn lại qua 6 đêm.',
              'A fair test uses the same porcupine at night with equal 200 g portions side by side, swapping left and right each night to remove side bias and weighing leftovers across 6 nights.'),
            { svg: figA2, alt: q('Con nhím ban đêm đứng giữa củ khoai bên trái và quả ổi bên phải, kèm khung dấu hỏi.', 'A porcupine at night between a sweet potato on the left and a guava on the right, beside a question mark box.') }),
          {
            id: 'b8ca-a3', type: 'open', kind: 'explain',
            prompt: q('Đi vườn quốc gia cùng gia đình, em nhỏ thấy một con nhím đứng trong góc hàng rào, muốn lại gần vuốt lưng nó. Con sẽ nói gì và làm gì?',
              'At a national park with your family, your younger sibling spots a porcupine in a fence corner and wants to walk up and pet its back. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ con nhím đứng gần góc hàng rào, bên phải là khung dấu hỏi con nói gì và làm gì.', 'A neutral frame showing a porcupine near a fence corner beside a question mark asking what you say and do.') },
            points: [
              q('Giữ em nhỏ lại, không lại gần, không vuốt và không dồn con nhím vô góc.', 'Hold your sibling back; do not approach, pet or corner the porcupine.'),
              q('Giải thích gai nhím rất nhọn, chạm vô là đâm và rời ra chứ không vuốt được.', 'Explain quills are sharp and detach on contact, so it cannot be petted.'),
              q('Đứng xa quan sát cùng người lớn và chừa lối trống cho con nhím tự bỏ đi.', 'Watch from afar with adults and leave a clear path for it to walk away.')
            ],
            model: q('Em ơi đứng lại, đừng tới gần hay dồn bạn nhím vô góc nhé. Gai nhím rất nhọn, mình chạm vô hay làm nó sợ lùi lại là bị đâm đau lắm. Tụi mình lùi ra xa đứng cùng ba mẹ nhìn thôi, chừa lối trống cho bạn ấy tự đi.',
              'Stop, do not walk closer or corner the porcupine. Its quills are very sharp, and touching it or scaring it into backing up will hurt us. Let us step back with our parents, watch from afar and leave it a clear path to go.'),
            explain: q('Câu trả lời tốt ngăn em nhỏ lại gần hay dồn nhím vô góc, giải thích rõ gai nhọn đâm khi chạm, rồi cùng người lớn đứng xa quan sát và chừa lối cho nhím tự đi.',
              'A strong answer stops the sibling from approaching or cornering the porcupine, explains sharp quills poke on contact, and steps back with adults to leave it an open path.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 10 cây tăm bông (không dùng tăm nhọn) cắm vô một cục đất nặn. Lần 1 lắc nhẹ cục đất trên không 10 giây, đếm số cây rơi. Lần 2 ấn nhẹ đầu các cây vô miếng bọt biển ẩm rồi nhấc lên, đếm số cây rời ra. Mỗi lần làm 3 lượt, kẻ bảng rồi viết 2 câu: lúc nào cây rời ra nhiều hơn, và chuyện này giúp con hiểu gì về gai nhím.',
          'At-home task: stick 10 cotton swabs (never sharp toothpicks) into a lump of modelling clay. Test 1: gently shake the clay in mid-air for 10 seconds and count how many fall. Test 2: lightly press the tips into a damp sponge, lift up and count how many pull out. Do 3 rounds each, make a table and write 2 sentences: when did more swabs detach, and what does this show about porcupine quills?')
      },
      review: {
        cards: [
          { id: 'b8ca-r1', front: q('Nhím đuôi ngắn thuộc nhóm thú nào và bộ gai của nó thực chất là gì?', 'Which mammal group does the short-tailed porcupine belong to, and what are its quills?'),
            back: q('Nhím đuôi ngắn là thú thuộc bộ gặm nhấm, sống trong rừng ở Việt Nam và Đông Nam Á. Gai nhím là lông đã biến đổi, cứng, nhọn, rỗng ruột, có khoang trắng đen và có thể dài tới khoảng 20 cm.', 'The short-tailed porcupine is a rodent living in forests of Vietnam and Southeast Asia. Its quills are stiff, sharp, hollow modified hairs with black-and-white bands reaching about 20 cm long.') },
          { id: 'b8ca-r2', front: q('Nhím có bắn gai đi xa như tên không? Khi bị đe doạ nó tự vệ thế nào?', 'Can porcupines shoot quills like arrows? How do they defend themselves when threatened?'),
            back: q('Không, nhím không phóng gai đi xa được. Khi bị đe doạ, nhím dựng gai, rung đuôi kêu lách cách báo trước; nếu kẻ thù vẫn tới, nhím lùi nhanh đưa lưng đầy gai về phía đó để gai chạm trúng rồi rời ra.', 'No, porcupines cannot shoot quills. When threatened, they raise quills and rattle their tail as a warning; if a predator still approaches, they back up spiny-side first so quills detach on contact.') },
          { id: 'b8ca-r3', front: q('Nhím đuôi ngắn hoạt động vào lúc nào và ăn những gì trong hệ sinh thái rừng?', 'When are short-tailed porcupines active and what do they eat in forest ecosystems?'),
            back: q('Ban ngày nhím ngủ trong hang hoặc hốc đá; ban đêm mới ra kiếm ăn. Nhím là sinh vật tiêu thụ ăn rễ, củ, vỏ cây, quả rụng và thỉnh thoảng gặm xương cũ lấy chất khoáng.', 'By day they sleep in dens or rock crevices; at night they forage. They are consumers eating roots, tubers, bark and fallen fruit, and sometimes gnawing old bones for minerals.') },
          { id: 'b8ca-r4', front: q('Khảo sát năm 2011 ở Singapore cho thấy điều gì về việc gặp nhím ngoài tự nhiên?', 'What did the 2011 survey in Singapore show about spotting porcupines in the wild?'),
            back: q('Đặt 107 máy chụp ảnh tự động trong rừng khoảng ba tháng chỉ ghi được nhím đúng 1 lần, cho thấy chúng rất kín đáo và khó bắt gặp ngoài tự nhiên.', 'Running 107 camera traps in the forest for about three months recorded a porcupine just once, showing how secretive and hard to spot they are in the wild.') },
          { id: 'b8ca-r5', front: q('Cần nhớ quy tắc an toàn nào nếu tình cờ gặp nhím ngoài tự nhiên hay ở vườn thú?', 'What safety rule should you remember if you see a porcupine in the wild or at a zoo?'),
            back: q('Gặp nhím thì đứng xa nhìn, không sờ, không dồn nó vô góc. Lỡ bị gai đâm thì báo ngay người lớn đưa đi khám.', 'Watch from afar; never touch or corner a porcupine. If poked by a quill, tell an adult right away to see a doctor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

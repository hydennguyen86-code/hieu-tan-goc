/* Lesson: c8-turmeric-stain — Áo dính nghệ vàng, xát xà phòng lại hoá đỏ: xà phòng làm hỏng áo à? /
 * A yellow turmeric stain turns red under soap: has the soap ruined the shirt?:
 * ăn bánh xèo hay cà ri, áo trắng dính vệt nghệ vàng; mang ra xát xà phòng, vệt vàng bỗng hoá đỏ
 * nâu; xả nhiều nước sạch vệt lại về vàng; nghệ có chất màu curcumin là chất chỉ thị tự nhiên:
 * trong acid hoặc trung tính màu vàng, trong base đủ mạnh ngả cam rồi đỏ nâu; bánh xà phòng tan ra
 * cho dung dịch có tính base; khúc đổi màu: pH dưới khoảng 7,4 vẫn vàng, từ 7,4 tới 8,6 đang chuyển,
 * trên 8,6 đỏ nâu rõ; đổi màu qua lại được: thêm acid như giấm, nước chanh cho hết tính base thì
 * vàng trở lại, chất màu vẫn còn đó; so với quỳ tím: quỳ gặp base hoá xanh, gặp acid hoá đỏ, còn
 * nghệ gặp base hoá đỏ, nên màu đỏ không phải lúc nào cũng là acid; giấy nghệ chỉ báo "có tính base
 * hay không", không phân biệt được nước cất với giấm và không cho biết con số pH; độ tan: 1 ml nước
 * chỉ hoà tan khoảng 0,07 mg nghệ, cồn khoảng 10 mg, dung dịch base mạnh khoảng 17,6 mg nên nước lã
 * khó cuốn đi, còn xà phòng vừa đổi màu vừa kéo bớt nghệ ra khỏi vải; phơi nắng phần còn lại nhạt
 * dần vì ánh sáng làm hỏng chất màu; nước rửa chén, sữa tắm nhiều loại gần trung tính nên vết nghệ
 * có khi không đỏ (bài mở rộng phần Base và thang pH, KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-tm-why: c8tm-c1 c8tm-p1 c8tm-p2 c8tm-p3 c8tm-a1
 * - c8-tm-act: c8tm-c2 c8tm-p4 c8tm-p5 c8tm-p6 c8tm-a2 c8tm-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Questacon (Trung tâm khoa học quốc gia Úc), https://www.questacon.edu.au/learn-and-play/activities/colourful-chemistry
 *   [trích]: nghệ đổi màu trong khoảng pH 7,4 tới 8,6; dưới đó vàng, trên đó hồng sẫm hoặc đỏ; chấm
 *   giấm thì vàng lại; làm giấy bằng cồn; một chất chỉ thị chỉ cho biết khoảng pH.
 * - Rozman và cộng sự 2022, Journal of Chemical Education, https://pubs.acs.org/jceda8/article/99/10/3595/388251/Electrochromic-Device-Demonstrator-from-Household
 *   [trích]: vàng trong acid, cam tới cam đỏ trong base; khoảng đổi màu pH 7,4 tới 8,6.
 * - Science North, https://www.sciencenorth.ca/sites/default/files/2018/May%207%20Grade%205%20Chemical%20Reactions%20Offline%20ENG.pdf
 *   [trích]: vàng trong acid hay trung tính, đỏ trong nước xà phòng và baking soda; thêm acid thì vàng lại.
 * - Bansal và Sivakumar 2021, https://doi.org/10.47611/jsrhs.v10i2.1527 [trích]: lượng nghệ tan trong
 *   1 ml: nước 0,071 mg; cồn 10,1 mg; dung dịch base mạnh 17,6 mg; dung dịch có tính base giặt vết nghệ tốt hơn.
 * - Campbell và cộng sự 2025, https://www.chemedx.org/article/three-turmeric-treats [trích]:
 *   curcumin ít tan trong nước; vàng khi trung tính hay acid, đỏ cam khi có base.
 * - Kiến thức chung: nghệ nhạt đi khi phơi nắng, nước rửa chén gần trung tính, thuốc tẩy trộn giấm sinh khí độc, quỳ tím.
 *
 * Quy ước số liệu: vệt nghệ trên áo ở c8tm-c1, ba cốc A–C ở c8tm-c2, nhỏ giấm ở c8tm-p3, bài toán
 * 250 g dung dịch baking soda 4% cần 240 g nước ở c8tm-p4, bảng bốn giấy thử A–D (pH 3–4,5 / 60 ngày;
 * 7,4–8,6 / 14 ngày; 7,6–8,8 / 3 ngày; 10,5–12 / 90 ngày; dùng sau 8 ngày) ở c8tm-p6, bánh có đốm cam
 * đỏ ở c8tm-a1, giặt áo cho chiều mai ở c8tm-a2 và em nhỏ ở c8tm-a3 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-turmeric-stain/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    shirt = D.shirt, strip = D.strip, cup = D.cup, soapBar = D.soapBar, phScale = D.phScale;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', TURM = '#facc15', TURM_EDGE = '#ca8a04',
    REDBROWN = '#b91c1c', ORANGE = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|ml|ngày|câu|lần|cốc|giọt|que|chỗ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mg|ml|days?|cases?|times?|cups?|drops?|sticks?|spots?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: white shirt yellow stain + soap -> red-brown -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, '#f8fafc', LINE, 2, 10) +
    shirt(84, 94, 1.35, 'yellow') +
    soapBar(148, 56, 0.72) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 20, 150, 148, '#fef2f2', REDBROWN, 2, 10) +
    shirt(298, 94, 1.35, 'red') +
    same(356, 56, '?', RED, 34) +
    lab(100, 204, 'vệt nghệ vàng', 'yellow stain', AMBER) +
    lab(300, 204, 'xà phòng: đỏ?', 'soap: red?', REDBROWN),
    240
  );

  /* ---------- learning part 1: pH scale 0..14 (7.4-8.6 right of 7), reversible, vs litmus, limit ---------- */
  var figScale = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    phScale(36, 76, 328, 34) +
    same(44, 142, '0', RED, 22) +
    same(200, 142, '7', GREEN, 22) +
    same(356, 142, '14', BLUE, 22) +
    lab(200, 212, 'đổi màu ngay phải 7: 7,4–8,6', 'shifts right of 7: 7.4–8.6', REDBROWN),
    252
  );

  var figRev = card(
    rect(16, 22, 168, 148, '#fef2f2', REDBROWN, 2, 10) +
    strip(100, 96, 1.45, REDBROWN) +
    go(188, 96, 212, 96, AMBER, 4.5) +
    rect(216, 22, 168, 148, '#fefce8', AMBER, 2, 10) +
    strip(300, 96, 1.45, TURM) +
    lab(100, 212, 'base: đỏ nâu', 'base: red', REDBROWN) +
    lab(300, 212, 'giấm: về vàng', 'acid: yellow', AMBER),
    252
  );

  var figLitmus = card(
    rect(16, 22, 168, 148, '#eff6ff', BLUE, 2, 10) +
    rect(88, 52, 24, 88, '#c084fc', LINE, 1.6, 4) +
    rect(88, 98, 24, 42, BLUE, LINE, 1.4, 3) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef2f2', REDBROWN, 2, 10) +
    strip(300, 96, 1.5, REDBROWN) +
    lab(100, 212, 'quỳ: hoá xanh', 'litmus: blue', BLUE) +
    lab(300, 212, 'nghệ: đỏ nâu', 'turmeric: red', REDBROWN),
    252
  );

  var figLimit = card(
    rect(16, 22, 168, 148, '#fef2f2', REDBROWN, 2, 10) +
    cup(100, 108, 1.1, SKY) + strip(100, 74, 0.95, REDBROWN) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f8fafc', SLATE, 2, 10) +
    same(300, 106, 'pH = ?', INK, 30) +
    lab(100, 212, 'có base: đỏ', 'base: red', REDBROWN) +
    lab(300, 212, 'không ra số', 'no number', SLATE),
    252
  );

  /* ---------- learning part 2: solubility bar chart (0.07 vs 10 vs 17.6 mg/ml), sun fade, neutral wash ---------- */
  var figSol = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    /* Proportional bars for 0.071, 10.1, 17.6 mg in 1 ml (max 17.6 -> height 96px) */
    rect(72, 144, 52, 4, WATER, SURF, 1.5, 2) +
    rect(174, 92, 52, 56, TURM, AMBER, 1.8, 4) +
    rect(276, 52, 52, 96, ORANGE, REDBROWN, 1.8, 4) +
    path('M48,148 H352', LINE, 2) +
    lab(98, 212, 'nước', 'water', SURF) +
    lab(200, 212, 'cồn', 'alcohol', AMBER) +
    lab(302, 212, 'dd base', 'base', REDBROWN),
    252
  );

  var figSun = card(
    rect(16, 22, 168, 148, '#fff7ed', AMBER, 2, 10) +
    dot(64, 54, 15, TURM, AMBER) +
    shirt(116, 104, 1.15, 'yellow') +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    shirt(300, 100, 1.15, 'red') +
    soapBar(350, 56, 0.7) +
    lab(100, 212, 'nắng làm nhạt', 'sun: fades', AMBER) +
    lab(300, 212, 'kéo bớt nghệ', 'soap: lifts', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, '#ffffff', LINE, 2, 10) +
    phScale(26, 56, 148, 24) +
    rect(216, 18, 168, 108, '#fefce8', AMBER, 2, 10) +
    strip(272, 72, 1.0, TURM) +
    strip(328, 72, 1.0, REDBROWN) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'pH 7,4–8,6', 'pH 7.4–8.6', REDBROWN) +
    lab(300, 168, 'đổi màu lại', 'reversible', AMBER) +
    lab(100, 228, 'base: đỏ nâu', 'base: red', RED) +
    lab(300, 228, 'ít tan nước', 'low water sol', BLUE),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  /* figC1: white shirt with half red-brown (soap rubbed left) and half yellow (right) + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    cup(96, 104, 1.6, '#fb923c') +
    same(180, 104, 'pH 8', INK, 26) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao màu cam, chưa đỏ nâu?', 'why orange, not red-brown?', BLUE),
    248
  );

  /* figC2: three unlabelled clear cups A, B, C + turmeric strip + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    cup(56, 104, 0.9, WATER) + cup(116, 104, 0.9, WATER) + cup(176, 104, 0.9, WATER) +
    strip(116, 52, 0.65, TURM) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'giấy nghệ tìm được cốc nào?', 'which cup can it identify?', BLUE),
    248
  );

  /* figP1 (connect): neutral white panel with soap cup + blue litmus + red-brown turmeric + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    cup(122, 116, 1.15, SKY) +
    rect(82, 46, 16, 62, '#c084fc', LINE, 1.4, 3) + rect(82, 82, 16, 26, BLUE, LINE, 1.2, 2) +
    strip(162, 76, 1.05, REDBROWN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'hai giấy có trái nhau?', 'do both strips disagree?', BLUE),
    248
  );

  /* figP2 (find-error): cup + red-brown turmeric strip + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    dot(52, 56, 15, TURM, AMBER) +
    cup(132, 114, 1.15, WATER) +
    strip(132, 74, 1.05, '#fefce8') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bạn My nhầm ở đâu?', 'where is My wrong?', RED),
    248
  );

  /* figP3 (what-if): red-brown stain on white cloth + vinegar drops + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    shirt(118, 100, 1.3, 'red') +
    dot(118, 42, 4, AMBER) + dot(108, 52, 4, AMBER) + dot(128, 52, 4, AMBER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nhỏ giấm: màu và vết sao?', 'add vinegar: colour & stain?', BLUE),
    248
  );

  /* figP4 (numeric): 2 data tiles + ? box, ZERO answers or intermediates (10, 240, 260) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'pha 250 g', '250 g total', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'nồng độ 4%', '4% soda', AMBER) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'tính nước', 'find water', SLATE) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 32) +
    lab(200, 204, 'cần bao nhiêu gam nước?', 'how many grams of water?', RED),
    244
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

  /* figP6 (table): 4 supposed strips A-D, ALL rows neutral white, NO results, NO collision with p4 */
  var figP6 = (function () {
    var rows = [
      ['A', '3–4,5', '3–4.5', '60 ngày', '60 d'],
      ['B', '7,4–8,6', '7.4–8.6', '14 ngày', '14 d'],
      ['C', '7,6–8,8', '7.6–8.8', '3 ngày', '3 d'],
      ['D', '10,5–12', '10.5–12', '90 ngày', '90 d']
    ];
    var s = lab(42, 28, 'Giấy', 'Strip', INK) +
      lab(176, 28, 'Khúc pH', 'pH band', BLUE) +
      lab(326, 28, 'Hạn dùng', 'Shelf', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="strip-row"') +
        same(42, y0 + 37, r[0], INK) +
        lab(176, y0 + 24, r[1], r[2], INK) +
        lab(326, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'chọn giấy nào hợp yêu cầu?', 'which strip fits the goal?', BLUE), 380);
  })();

  /* figA1: yellow cake slice with orange-red spots + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(56, 56, 134, 78, '#fde047', AMBER, 2, 10) +
    dot(88, 84, 6, ORANGE) + dot(134, 102, 7, REDBROWN) + dot(156, 76, 5, ORANGE) + dot(108, 114, 5, REDBROWN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'sao bánh có đốm cam đỏ?', 'why orange-red spots?', BLUE),
    244
  );

  /* figA2: stained white shirt needing safe wash by tomorrow afternoon + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    shirt(140, 98, 1.25, 'yellow') +
    dot(50, 54, 15, TURM, AMBER) +
    path('M30,104 Q46,94 62,104 Q72,110 82,104 M30,124 Q46,114 62,124 Q72,130 82,124', '#64748b', 3, ' stroke-linecap="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nắng hay gió làm nhạt?', 'was it sun or wind?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — white shirt with red-brown stain + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#ffffff', LINE, 2, 10) +
    shirt(126, 94, 1.3, 'red') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'áo có bị hỏng không?', 'is the shirt ruined?', BLUE),
    234
  );

  var altScale = q('Thang pH nằm ngang từ 0 đến 14 có mốc 7 ở giữa và khung đỏ đánh dấu khúc đổi màu của nghệ từ 7,4 đến 8,6 ngay bên phải số 7.',
    'Horizontal pH scale from 0 to 14 with 7 in the middle and a red box marking turmeric’s 7.4–8.6 shift band just right of 7.');
  var altRev = q('Bên trái là dải giấy nghệ đỏ nâu khi gặp base; mũi tên sang phải là dải giấy trở về vàng khi chấm giấm.',
    'Left: turmeric strip red-brown in base; arrow right to the same strip turning yellow again with vinegar.');
  var altLitmus = q('Bên trái là giấy quỳ tím hoá xanh trong nước xà phòng; bên phải là giấy nghệ hoá đỏ nâu trong cùng dung dịch.',
    'Left: litmus turning blue in soap water; right: turmeric strip turning red-brown in the same liquid.');
  var altSol = q('Biểu đồ cột so sánh lượng nghệ tan trong 1 ml: nước rất thấp (0,07 mg), cồn cao hơn (10 mg), dung dịch base mạnh cao nhất (17,6 mg).',
    'Bar chart comparing turmeric dissolved in 1 ml: tiny in water (0.07 mg), higher in alcohol (10 mg), highest in strong base (17.6 mg).');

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
    id: 'c8-turmeric-stain',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Base và thang pH. Áo dính nghệ vàng, xát xà phòng lại hoá đỏ nâu: vì sao xả nước sạch thì về vàng?',
      'Base and pH extension. A yellow turmeric stain turns red-brown under soap—why does rinsing turn it yellow again?'),
    terms: [
      q('acid', 'acid'),
      q('base', 'base'),
      q('trung tính', 'neutral'),
      q('thang pH', 'pH scale'),
      q('chất chỉ thị', 'indicator'),
      q('quỳ tím', 'litmus'),
      q('độ tan', 'solubility'),
      q('trung hoà', 'neutralization')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-31', title: q('Thang pH, Khoa học tự nhiên lớp 8', 'The pH scale, grade 8 science (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=KJhSaRjO-ms' },
      { kind: 'video', lang: 'en', source: 'Sci Mentor', verified: '2026-12-31', title: q('Acid, base và chất chỉ thị, có cả nghệ (tiếng Anh)', 'Acids, Bases and Salts in 3D Explained'), url: 'https://www.youtube.com/watch?v=NsyKA8sGKNQ' }
    ],
    steps: {
      hook: {
        scenario: q('Ăn bánh xèo hay cà ri, áo trắng dính một vệt nghệ vàng. Mang ra xát xà phòng bánh, vệt vàng bỗng hoá đỏ nâu như vết máu khiến con hết hồn tưởng áo hỏng. Vậy mà xả nhiều nước sạch, vệt lại trở về màu vàng.',
          'After eating curry or crispy pancakes, a white shirt gets a yellow turmeric stain. Rubbing bar soap turns it red-brown like blood, yet rinsing well in clean water turns it yellow again.'),
        prompt: q('Theo con, vì sao vệt nghệ vàng lại hoá đỏ nâu khi gặp xà phòng bánh?',
          'Why do you think the yellow turmeric stain turns red-brown when rubbed with bar soap?'),
        figure: { svg: figHook, alt: q('Bên trái là áo trắng dính vệt nghệ vàng cạnh bánh xà phòng; mũi tên sang phải là vệt chuyển đỏ nâu cùng dấu hỏi.',
          'Left: white shirt with a yellow turmeric stain beside bar soap; arrow right to a red-brown stain with a question mark.') },
        options: [
          { text: q('Xà phòng ăn mòn sợi vải trắng và nhuộm chết màu đỏ vào áo', 'Bar soap eats the white fabric and dyes it permanently red') },
          { text: q('Chất màu nghệ là chất chỉ thị đổi sang đỏ nâu khi gặp base', 'Turmeric pigment shifts to red-brown in a base') },
          { text: q('Nước máy có sắt gỉ bám lên vết nghệ nên nhìn thành màu đỏ nâu', 'Rust from tap water sticks to the turmeric stain and looks red-brown') }
        ],
        answer: 1,
        reveal: q('Áo không hề hỏng. Trong nghệ có chất màu curcumin là chất chỉ thị tự nhiên: gặp nước xà phòng có tính base thì đổi sang đỏ nâu, xả hết xà phòng lại về vàng. Nghệ đổi màu ở khoảng pH nào?',
          'The shirt is not ruined. Turmeric contains curcumin, a natural indicator: basic soap water shifts it to red-brown, and rinsing returns it to yellow. At what pH does it shift?')
      },
      explore: {
        intro: q('Trò 1 thử cùng một vệt nghệ vàng khô giả sử trên vải trắng. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Game 1 tests the same supposed dry yellow turmeric stain on white cloth. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-turmeric-stain/lab',
        tasks: [
          { id: 'c8tm-t1', auto: true, text: q('Mở Vệt nghệ sẽ có màu gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What colour will the stain turn? Get 4 cases right on the first guess.') },
          { id: 'c8tm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8tm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những chất nào làm nghệ đổi đỏ nâu và chất nào giữ màu vàng?', 'Answer for yourself, then tick: in game 1, which liquids turn turmeric red-brown and which keep it yellow?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chất chỉ thị curcumin đổi màu thế nào trên thang pH?', 'How does curcumin shift colour on the pH scale?'),
            items: [
              { svg: figScale, alt: altScale,
                text: q('**Curcumin** là chất chỉ thị tự nhiên: dưới pH 7,4 màu vàng, từ 7,4–8,6 đang chuyển, trên 8,6 đỏ nâu rõ.', '**Curcumin** is a natural indicator: yellow below pH 7.4, shifting across 7.4–8.6, clearly red-brown above 8.6.') },
              { svg: figRev, alt: altRev,
                text: q('Sự đổi màu này đảo lại được: thêm giấm hay nước chanh **trung hoà** base thì vệt trở về vàng.', 'This shift is reversible: adding vinegar or lemon juice **neutralizes** the base so the stain turns yellow again.') },
              { svg: figLitmus, alt: altLitmus,
                text: q('**Quỳ tím** gặp base hoá xanh, acid hoá đỏ; còn nghệ gặp base hoá đỏ, nên phải biết giấy nào.', '**Litmus** turns blue in base and red in acid, while turmeric turns red in base. Know which indicator you use.') },
              { svg: figLimit, alt: q('Bên trái là cốc base làm giấy nghệ đỏ nâu; bên phải là ô số pH để dấu hỏi vì giấy nghệ không đọc được.', 'Left: a base turns turmeric paper red-brown; right: the pH number is a question mark because the paper cannot read it.'),
                text: q('Giấy nghệ chỉ trả lời một câu: có **base** hay không. Muốn biết số pH phải dùng giấy đo pH.', 'Turmeric paper answers one question: is there a **base** or not? To get a pH number, use pH paper.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Bánh xà phòng tan ra cho dung dịch base nên làm nghệ đỏ; còn nhiều loại sữa tắm hay nước rửa chén gần trung tính nên có khi không đỏ.', 'Bar soap dissolves into a basic solution that reddens turmeric, while many neutral body washes or dish liquids may not.') },
          { type: 'callout', kind: 'myth', text: q('“Vệt đỏ hơn nghĩa là áo dính thêm nghệ”? Không. Lượng nghệ vẫn thế, chỉ màu của nó đổi.', '“A redder stain means more turmeric on the shirt”? No. The amount is the same; only its colour changed.') },
          {
            type: 'check',
            question: mc('c8tm-c1', 'explain',
              q('Giả sử cô nhỏ dần nước xà phòng vào cốc nước nghệ vàng. Khi pH lên tới 8, nước có màu cam chứ chưa đỏ nâu hẳn. Vì sao?', 'Suppose a teacher slowly adds soapy water to a cup of yellow turmeric water. At pH 8 the water looks orange, not fully red-brown. Why?'),
            [
              [q('Nghệ đã hỏng một nửa nên chỉ còn đủ sức đổi sang màu cam', 'Half the turmeric has spoiled, so it can only reach orange'),
                q('Nhỏ thêm xà phòng cho pH lên 10 thì nước đỏ nâu rõ. Nghệ hỏng có làm được vậy không?', 'Add more soap up to pH 10 and it turns clearly red-brown. Could spoiled turmeric do that?')],
              [q('Màu cam là màu thật của xà phòng, nghệ thì đã tan mất rồi', 'Orange is the soap’s own colour and the turmeric is gone'),
                q('Nước xà phòng khi chưa có nghệ có màu cam không?', 'Is soapy water orange before any turmeric is in it?')],
              [q('Mới một phần chất màu hoá đỏ, phần còn lại vẫn đang vàng', 'Part of the pigment has turned red while the rest is yellow'),
                q('pH 8 nằm giữa khúc đổi màu. Đỏ và vàng lẫn vào nhau nên mắt thấy cam.', 'pH 8 lies inside the change range. Red and yellow mix, so we see orange.'), true]
            ],
            q('Ở pH 8, giữa khúc đổi màu, một phần curcumin đã sang dạng đỏ, phần khác còn ở dạng vàng; hai màu lẫn nhau thành cam. Khi pH cao hơn nữa thì gần như tất cả đều đỏ nâu.', 'At pH 8, inside the change range, part of the curcumin is in its red form and part is still yellow, so together they look orange. At a higher pH nearly all of it is red-brown.'),
            { svg: figC1, alt: q('Một cốc nước nghệ màu cam ghi pH 8 và khung dấu hỏi bên phải.', 'A cup of orange turmeric water marked pH 8 beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Vì sao vết nghệ khó giặt và ánh nắng giúp gì?', 'Why is turmeric hard to wash and how does sunlight help?'),
            items: [
              { svg: figSol, alt: altSol,
                text: q('1 ml nước tan 0,07 mg nghệ, cồn 10 mg, base mạnh 17,6 mg nên nước lã khó giặt.', '1 ml water dissolves 0.07 mg turmeric, alcohol 10 mg, strong base 17.6 mg, so plain water barely rinses it.') },
              { svg: figSun, alt: q('Bên trái là áo dính nghệ phơi dưới nắng nhạt dần; bên phải là áo có vệt đỏ nâu cạnh bánh xà phòng.', 'Left: stained shirt fading in sunlight; right: shirt with a red-brown stain beside bar soap.'),
                text: q('Xà phòng kéo bớt nghệ khỏi vải dù làm vệt đỏ; phơi nắng làm ánh sáng phá dần phần màu còn lại.', 'Soap helps lift turmeric off cloth even while reddening it; sunlight gradually breaks down the remaining pigment.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Đo thực nghiệm cho thấy dung dịch có tính base hoà tan nghệ gấp hàng trăm lần nước lã nên giặt vết nghệ hiệu quả hơn nước thường.', 'Lab measurements show basic solutions dissolve turmeric hundreds of times better than plain water, washing stains better.') },
          {
            type: 'check',
            question: mc('c8tm-c2', 'real-world',
              q('Giả sử cô rót sẵn ba cốc trong suốt A, B, C gồm nước cất, giấm và nước xà phòng bánh. Chỉ có giấy nghệ, con tìm được tới đâu?',
                'Suppose three unlabelled clear cups A, B, C hold distilled water, vinegar and bar-soap water. Using only turmeric paper, what can you find?'),
              [
                [q('Tìm được cốc nước xà phòng, còn nước cất với giấm chưa phân biệt được', 'Find the soap-water cup, while distilled water and vinegar stay unseparated'),
                  q('Chỉ nước xà phòng (base) làm giấy nghệ đỏ nâu; cả nước cất lẫn giấm đều giữ giấy vàng.', 'Only basic soap water turns turmeric paper red-brown; both water and vinegar keep it yellow.'), true],
                [q('Tìm được chắc chắn cả ba cốc vì mỗi cốc cho một màu khác hẳn nhau', 'Identify all three cups because each gives a totally different colour'),
                  q('Giấy nghệ trong nước cất (trung tính) và trong giấm (acid) có cho hai màu khác nhau không?', 'Do distilled water (neutral) and vinegar (acid) give two different colours on turmeric paper?')],
                [q('Tìm được cốc giấm, còn nước cất với nước xà phòng chưa phân biệt được', 'Find the vinegar cup, while distilled water and soap water stay unseparated'),
                  q('Giấy nghệ đổi sang màu đỏ nâu khi gặp acid (giấm) hay khi gặp base (xà phòng)?', 'Does turmeric paper turn red-brown in acid (vinegar) or in base (soap water)?')],
                [q('Không tìm được cốc nào vì cả ba chất lỏng đều trong suốt như nhau', 'Identify none of the cups because all three liquids look clear'),
                  q('Chất chỉ thị dựa vào độ trong suốt của cốc hay dựa vào tính acid, base của dung dịch?', 'Does an indicator react to how clear a liquid looks, or to whether it is a base?')]
              ],
              q('Giấy nghệ chỉ chuyển đỏ nâu trong dung dịch base nên tìm ra ngay cốc nước xà phòng bánh. Cả nước cất (pH 7) và giấm (acid) đều giữ màu vàng nên chưa phân biệt được.',
                'Turmeric paper turns red-brown only in a base, identifying the bar-soap cup. Both distilled water and vinegar keep it yellow, so they cannot be told apart.'),
              { svg: figC2, alt: q('Ba cốc chất lỏng trong suốt cùng một dải giấy nghệ vàng và khung dấu hỏi.', 'Three clear cups with a yellow turmeric strip and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Nước càng nóng thì nghệ càng đỏ”? Không. Nghệ đổi sang đỏ vì gặp base, không phải vì nóng.', '“Hotter water makes turmeric redder”? No. Turmeric turns red because it meets a base, not because of heat.') },
          { type: 'callout', kind: 'warning', text: q('Chỉ thử chất bếp người lớn chọn; không nếm; KHÔNG BAO GIỜ trộn thuốc tẩy với giấm; cồn dễ cháy, tránh lửa; mặc áo cũ vì nghệ bám lâu.', 'Test only adult-picked kitchen items; never taste; NEVER mix bleach with vinegar; alcohol catches fire; wear old clothes as turmeric stains.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ bốn ý chính: đổi màu ở pH 7,4–8,6, đổi màu qua lại được, gặp base đỏ nâu, ít tan trong nước.', 'Summary map with four ideas: shifts at pH 7.4–8.6, reversible, red-brown in base, low water solubility.') },
        keyPoints: [
          { svg: figScale, alt: altScale, text: q('Curcumin vàng dưới pH 7,4 và đỏ nâu rõ trên pH 8,6.', 'Curcumin stays yellow below pH 7.4 and turns red-brown above pH 8.6.') },
          { svg: figRev, alt: altRev, text: q('Thêm acid hay xả hết base thì vệt đỏ trở về vàng.', 'Adding acid or rinsing away the base turns the stain yellow again.') },
          { svg: figLitmus, alt: altLitmus, text: q('Màu đỏ không luôn là acid: quỳ đỏ trong acid, nghệ đỏ trong base.', 'Red is not always acid: litmus reddens in acid, turmeric in base.') },
          { svg: figSol, alt: altSol, text: q('Nghệ ít tan trong nước lã; xà phòng và nắng giúp giặt sạch dần.', 'Turmeric barely dissolves in water; soap and sunlight fade it away.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nối với bài Acid và base: giấy nghệ là chất chỉ thị tự nhiên báo base, ngược màu đỏ với quỳ tím.', 'Links to Acids and bases: turmeric paper is a natural base indicator with opposite red colour to litmus.') },
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch: curcumin rất ít tan trong nước lã nhưng tan mạnh hơn trong cồn và base.', 'Links to Solutions: curcumin barely dissolves in water yet dissolves far better in alcohol and base.') }
        ]
      },
      practice: {
        questions: [
          mc('c8tm-p1', 'connect',
            q('Nối với bài Acid và base. Nhúng vào cùng cốc nước xà phòng bánh, quỳ tím hoá xanh còn giấy nghệ hoá đỏ nâu. Hai giấy có nói ngược nhau không?',
              'Link to Acids and bases. In the same cup of bar-soap water, litmus turns blue while turmeric paper turns red-brown. Do they disagree?'),
            [
              [q('Có, vì màu xanh báo base còn màu đỏ lúc nào cũng báo acid', 'Yes, because blue signals a base while red always signals an acid'),
                q('Màu đỏ trên giấy nghệ có cùng ý nghĩa với màu đỏ trên giấy quỳ tím không?', 'Does red on turmeric paper mean the same thing as red on litmus paper?')],
              [q('Không, cả hai đều báo base vì mỗi chất chỉ thị có bộ màu riêng', 'No, both report a base because each indicator has its own colours'),
                q('Quỳ tím gặp base hoá xanh và nghệ gặp base hoá đỏ nâu nên cả hai đều xác nhận dung dịch có tính base.', 'Litmus turns blue in base and turmeric turns red-brown in base, so both confirm the cup is basic.'), true],
              [q('Có, chứng tỏ nước xà phòng vừa là acid mạnh vừa là base mạnh', 'Yes, showing soap water is both a strong acid and a strong base'),
                q('Một dung dịch đồng nhất trong cùng một cốc có thể vừa có pH < 7 vừa có pH > 7 không?', 'Can one uniform liquid in a single cup have both pH below 7 and above 7?')],
              [q('Không, nhưng chứng tỏ cốc nước xà phòng là dung dịch trung tính', 'No, yet it proves the soap water is a neutral solution'),
                q('Nước trung tính (pH 7) có làm quỳ tím hoá xanh và giấy nghệ hoá đỏ nâu không?', 'Does neutral water (pH 7) turn litmus blue and turmeric red-brown?')]
            ],
            q('Hai giấy không hề mâu thuẫn. Mỗi chất chỉ thị có màu đổi riêng: trong dung dịch base, quỳ tím hoá xanh còn giấy nghệ hoá đỏ nâu.',
              'Both strips agree. Every indicator has its own colour code: in a basic solution, litmus turns blue while turmeric paper turns red-brown.'),
            { svg: figP1, alt: q('Nền trắng vẽ một cốc nước xà phòng cùng dải quỳ hoá xanh và dải nghệ hoá đỏ nâu, bên phải là khung dấu hỏi.', 'White panel showing a soap cup with a blue litmus strip and a red-brown turmeric strip beside a question mark box.') }),
          mc('c8tm-p2', 'find-error',
              q('Bạn My lấy dải giấy nghệ dán ở cửa sổ đầy nắng từ tháng trước, nay đã gần trắng, nhúng vào một cốc. Giấy không đỏ, My nói: “Cốc này chắc chắn không có base.” My nhầm ở đâu?', 'My takes a turmeric strip taped to a sunny window since last month, now almost white, and dips it in a cup. It does not redden, so My says: “This cup surely has no base.” Where is My wrong?'),
            [
              [q('My nhúng ngắn quá, phải ngâm giấy qua một đêm mới có màu', 'My dipped too briefly; the strip must soak all night to show'),
                q('Vệt nghệ trên áo gặp xà phòng thì đổi màu ngay hay phải chờ qua đêm?', 'When a stain meets soap, does it change at once or only after a night?')],
              [q('My quên rằng giấy nghệ gặp base thì phải hoá trắng chứ không đỏ', 'My forgot that turmeric paper turns white in a base, not red'),
                q('Giấy đã gần trắng từ trước khi nhúng. Vậy base có phải thứ làm nó trắng không?', 'The strip was almost white before dipping. So was it a base that whitened it?')],
              [q('My dùng giấy khô, phải làm ướt giấy trước thì mới thử được', 'My used dry paper; a strip only works when wetted beforehand'),
                q('Nhúng vào cốc thì giấy có ướt ngay không?', 'Does the strip get wet as soon as it goes into the cup?')],
              [q('Nắng đã phá gần hết chất màu, giấy hỏng nên không báo được gì', 'Sunlight broke down the pigment, so the strip can tell nothing'),
                q('Muốn chắc, thử giấy vào nước xà phòng trước: không đỏ là giấy đã hỏng.', 'To be sure, test the strip in soapy water first: if it stays pale, it is ruined.'), true]
            ],
            q('Giấy không đỏ có hai khả năng: cốc không có base, hoặc giấy đã hỏng. Phải thử giấy với một thứ biết chắc là base, như nước xà phòng bánh, rồi mới tin kết quả.', 'No red can mean two things: the cup has no base, or the strip is ruined. Check the strip with something known to be a base, like bar-soap water, before trusting it.'),
            { svg: figP2, alt: q('Dải giấy nghệ đã gần trắng nhúng trong một cốc, trên góc có mặt trời; bên phải là khung dấu hỏi.', 'An almost white turmeric strip dipped in a cup with the sun in the corner; right is a question mark box.') }),
          mc('c8tm-p3', 'what-if',
            q('Giả sử vệt nghệ trên áo đang đỏ nâu vì xà phòng; con nhỏ giấm phủ kín toàn bộ vệt ấy. Màu vệt sẽ ra sao và nghệ còn trên áo không?',
              'Suppose a turmeric stain on a shirt is red-brown from soap; you drip vinegar over the whole stain. What happens to its colour and the turmeric?'),
            [
              [q('Vệt chuyển lại thành vàng, nhưng chất màu nghệ vẫn còn nằm trên áo', 'The stain turns yellow again, yet the turmeric pigment stays on the shirt'),
                q('Giấm trung hoà xà phòng làm curcumin trở lại màu vàng chứ không cuốn chất màu ra khỏi vải.', 'Vinegar neutralizes the soap so curcumin returns to yellow without removing the pigment.'), true],
              [q('Vệt chuyển thành màu trắng tinh và sạch hết hoàn toàn chất màu nghệ', 'The stain turns pure white with all turmeric pigment completely gone'),
                q('Giấm có làm tan hết chất màu curcumin hay chỉ đổi môi trường từ base về acid?', 'Does vinegar wash away all curcumin, or only shift the medium from basic to acidic?')],
              [q('Vệt càng đỏ sẫm hơn nữa vì giấm có tính acid làm nghệ đậm màu', 'The stain turns even darker red because acidic vinegar deepens it'),
                q('Curcumin trong môi trường acid có màu vàng hay màu đỏ sẫm?', 'Is curcumin yellow or dark red in an acidic medium?')],
              [q('Vệt chuyển sang màu xanh lam giống hệt màu của giấy quỳ tím', 'The stain shifts to bright blue just like litmus paper'),
                q('Nghệ có bao giờ đổi sang màu xanh lam khi gặp giấm không?', 'Does turmeric ever turn blue when vinegar is added?')]
            ],
            q('Giấm có tính acid nên trung hoà lớp xà phòng trên áo, đưa vệt nghệ trở lại màu vàng. Tuy nhiên chất màu nghệ vẫn còn bám trên sợi vải chứ chưa sạch.',
              'Acidic vinegar neutralizes the soap, turning the stain back to yellow. However, the turmeric pigment still remains on the fabric.'),
            { svg: figP3, alt: q('Áo trắng có vệt đỏ nâu cùng vài giọt giấm nhỏ từ trên xuống và khung dấu hỏi.', 'White shirt with red-brown stain and vinegar drops falling above, beside a question mark box.') }),
          {
            id: 'c8tm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cần pha 250 g dung dịch baking soda 4% để thử giấy nghệ. Cần dùng bao nhiêu gam nước?',
              'Suppose you need to prepare 250 g of 4% baking soda solution to test turmeric paper. How many grams of water are needed?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: 250 g dung dịch, nồng độ 4%, tính gam nước và ô dấu hỏi.', 'Three supposed data tiles: 250 g total, 4% soda, find water g, and a question mark box.') },
            answer: 240, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 10, feedback: q('10 g mới là khối lượng baking soda (4% của 250 g). Đề hỏi khối lượng nước thì lấy 250 g trừ đi còn bao nhiêu?', '10 g is only the baking soda mass (4% of 250 g). The question asks for water—what is left from 250 g?') },
              { value: 250, feedback: q('250 g là tổng cả dung dịch gồm nước và baking soda. Con đã trừ phần baking soda ra chưa?', '250 g is the whole solution including soda. Have you subtracted the baking soda mass?') },
              { value: 260, feedback: q('260 g là lấy 250 g cộng thêm 10 g. Nước chỉ là một phần của 250 g dung dịch nên phải trừ hay cộng?', '260 g adds 10 g to 250 g. Since water is part of the 250 g total, should you subtract or add?') }
            ],
            wrongFeedback: q('Con đã tính khối lượng baking soda trong 250 g dung dịch 4%, rồi lấy tổng khối lượng dung dịch trừ đi chưa?', 'Have you found the baking soda mass in 250 g at 4%, then subtracted it from the total solution mass?'),
            hint: q('Tính 4% của 250 g để biết lượng baking soda trước, sau đó tìm phần nước còn lại trong 250 g.', 'Find 4% of 250 g for the baking soda first, then find the remaining water mass in 250 g.'),
            explain: q('Khối lượng baking soda là 250 · 4% = 10 g. Khối lượng nước cần dùng là 250 − 10 = 240 g.',
              'Baking soda mass: 250 · 4% = 10 g. Water mass needed: 250 − 10 = 240 g.')
          },
          {
            id: 'c8tm-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc làm và dùng giấy nghệ cùng người lớn theo đúng trình tự.',
              'Put these five steps for making and using turmeric paper with an adult in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Khuấy bột nghệ với ít cồn y tế do người lớn rót', 'Stir turmeric powder into a little rubbing alcohol poured by an adult') },
              { text: q('Chờ phần bột nghệ không tan lắng hết xuống đáy cốc', 'Wait for the undissolved turmeric powder to settle to the bottom') },
              { text: q('Nhúng giấy trắng vào phần nước vàng trong ở phía trên', 'Dip white paper into the clear yellow liquid at the top') },
              { text: q('Để dải giấy khô hoàn toàn ở chỗ râm và thoáng gió', 'Let the paper strip dry fully in a shady, airy spot') },
              { text: q('Chấm một đầu giấy khô vào giọt dung dịch cần thử', 'Touch one dry strip tip to a drop of the liquid to test') }
            ],
            wrongFeedback: q('Ở mỗi bước, con tự hỏi việc nào phải hoàn thành trước thì mới làm sạch và thử đúng bước sau được?', 'At each step, ask which step must finish first so the strip is clean and ready for the next.'),
            hint: q('Con lần từ lúc pha nước nghệ trong cồn, gạn lắng, tẩm giấy, làm khô rồi mới đem thử.', 'Trace from mixing in alcohol to settling, dipping paper, drying and finally testing.'),
            explain: q('Hoà bột nghệ vào cồn rồi chờ bột lắng mới thu được nước vàng trong; nhúng giấy, phơi khô nơi râm thoáng để tránh nắng làm hỏng màu rồi mới chấm thử dung dịch.',
              'Mix turmeric in alcohol and let solids settle for clear yellow liquid; dip paper, dry in the shade so sunlight does not fade it, then test a drop.')
          },
          mc('c8tm-p6', 'real-world',
            q('Bảng ghi bốn giấy thử giả sử (hạn 3–90 ngày). Cần giấy giữ màu ở pH 7, đổi hẳn ở pH 9 và còn tốt sau 8 ngày. Chọn giấy nào?',
              'The table lists four supposed strips (shelf 3–90 days). You need a strip steady at pH 7, fully shifted at pH 9 and still good after 8 days. Which fits?'),
            [
              [q('Giấy A, vì hạn dùng 60 ngày rất lâu và bền màu', 'Strip A, because its 60-day shelf life is very long'),
                q('Giấy A đổi màu ở khúc pH 3–4,5; vậy ở pH 7 và pH 9 nó có phân biệt được không?', 'Strip A shifts at pH 3–4.5—can it tell pH 7 apart from pH 9?')],
              [q('Giấy C, vì khúc đổi màu 7,6–8,8 nằm gọn giữa pH 7 và pH 9', 'Strip C, because its 7.6–8.8 band sits between pH 7 and pH 9'),
                q('Giấy C đúng khúc pH nhưng hạn dùng chỉ 3 ngày; sau 8 ngày giấy còn dùng tốt không?', 'Strip C has the right pH band yet lasts only 3 days—will it still work after 8 days?')],
              [q('Giấy B, vì đổi màu ở pH 7,4–8,6 và dùng tốt tới 14 ngày', 'Strip B, shifting at pH 7.4–8.6 and lasting 14 days'),
                q('Khúc 7,4–8,6 nằm gọn giữa 7 và 9, còn hạn 14 ngày vượt mốc 8 ngày nên giấy B đạt cả hai yêu cầu.', 'Band 7.4–8.6 sits cleanly between 7 and 9, and 14 days clears 8 days, meeting both goals.'), true],
              [q('Giấy D, vì dùng được tới 90 ngày là lâu nhất bảng', 'Strip D, because 90 days is the longest shelf life'),
                q('Giấy D chỉ bắt đầu đổi từ pH 10,5; ở pH 9 giấy đã đổi màu chưa?', 'Strip D starts shifting at pH 10.5—has it changed colour at pH 9 yet?')]
            ],
            q('Giấy A đổi quá thấp (3–4,5), giấy D đổi quá cao (10,5–12) nên không phân biệt được pH 7 với pH 9. Giấy C quá ngắn hạn (3 < 8 ngày). Chỉ giấy B đạt cả hai điều kiện.',
              'Strip A shifts too low and Strip D too high to tell pH 7 from pH 9. Strip C expires in 3 days. Only Strip B fits both rules.'),
            { svg: figP6, alt: q('Bảng bốn giấy thử giả sử: A 3–4,5 hạn 60 ngày; B 7,4–8,6 hạn 14 ngày; C 7,6–8,8 hạn 3 ngày; D 10,5–12 hạn 90 ngày.', 'Table of four supposed strips: A 3–4.5, 60 d; B 7.4–8.6, 14 d; C 7.6–8.8, 3 d; D 10.5–12, 90 d.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về bánh nướng có đốm cam đỏ, giặt áo trắng dính nghệ và trấn an em nhỏ. Các tình huống đều là giả sử.',
          'Three situations about orange-red spots in baked cake, safely washing a stained white shirt, and reassuring a child. All scenarios are supposed.'),
        questions: [
          mc('c8tm-a1', 'real-world',
            q('Giả sử một tiệm làm bánh có trộn bột nghệ và baking soda. Nướng xong ruột bánh vàng nhưng lấm tấm vài đốm cam đỏ. Vì sao chỉ có đốm?',
              'Suppose a bakery mixes turmeric powder and baking soda into batter. After baking, the yellow crumb has scattered orange-red spots. Why only spots?'),
            [
              [q('Lò nướng bị cháy cục bộ ở vài điểm nên bột nghệ hoá than đỏ', 'The oven scorched a few points so turmeric charred red'),
                q('Bột cháy thành than có màu đen hay màu cam đỏ giống nghệ gặp base?', 'Does scorched batter turn black charcoal or orange-red like turmeric in base?')],
              [q('Bột trộn chưa đều nên chỗ nào vón nhiều baking soda có tính base sẽ đỏ', 'Uneven mixing left basic baking-soda clumps that reddened turmeric'),
                q('Baking soda có tính base; chỗ bột vón chưa tan đều tạo vùng base mạnh làm nghệ tại đúng đốm đó hoá cam đỏ.', 'Baking soda is basic; unmixed clumps created local basic pockets that turned turmeric orange-red right there.'), true],
              [q('Bột nghệ vốn có lẫn sẵn các hạt màu đỏ chỉ hiện lên khi gặp nhiệt', 'Turmeric powder contains hidden red grains that appear only when heated'),
                q('Nhiệt độ nướng có phải nguyên nhân đổi màu hay là do chất có tính base trong bột?', 'Did oven heat alone make those spots, or did a basic ingredient in the batter cause them?')],
              [q('Đường trong bánh chảy ra bao quanh bột nghệ tạo thành các đốm cam đỏ', 'Melted sugar coated the turmeric to create orange-red spots'),
                q('Nước đường có tính base mạnh làm đổi màu chất chỉ thị curcumin không?', 'Is melted sugar basic enough to shift the curcumin indicator to orange-red?')]
            ],
            q('Baking soda là chất có tính base. Khi trộn bột chưa thật đều, những chỗ vón nhiều baking soda tạo tính base mạnh tại chỗ làm bột nghệ đổi sang cam đỏ.',
              'Baking soda is basic. When batter is unevenly mixed, concentrated baking-soda pockets make local basic spots that turn turmeric orange-red.'),
            { svg: figA1, alt: q('Miếng bánh màu vàng có vài chấm cam đỏ rải rác và khung dấu hỏi.', 'A yellow cake slice with scattered orange-red spots beside a question mark box.') }),
          mc('c8tm-a2', 'real-world',
              q('Giả sử con phơi áo dính nghệ ngoài sân, chiều về vệt nhạt hẳn. Con muốn biết nắng hay gió làm vệt nhạt. Thử cách nào mới rõ?', 'Suppose a stained shirt hung outdoors looks much paler by afternoon. You want to know whether sun or wind faded it. Which test would settle it?'),
            [
              [q('Phơi thêm một áo nữa ở đúng chỗ cũ rồi xem có nhạt không', 'Hang one more shirt in the very same place and see if it fades'),
                q('Chỗ cũ có cả nắng lẫn gió. Làm lại y hệt thì tách được hai thứ ấy ra không?', 'That place has both sun and wind. Would repeating it tell the two apart?')],
              [q('Phơi một áo ngày nắng, cất một áo trong tủ rồi so hai áo', 'Hang one shirt in sun, keep one in a closed wardrobe, compare'),
                q('Trong tủ thì vừa không có nắng vừa không có gió. Khác nhau mấy thứ cùng lúc?', 'A wardrobe has neither sun nor wind. How many things differ at once?')],
              [q('Phơi áo dính nghệ cạnh áo dính mực rồi xem áo nào nhạt hơn', 'Hang a turmeric shirt beside an inky one and see which fades'),
                q('Mực và nghệ là hai chất khác nhau. So chúng có trả lời được câu nắng hay gió không?', 'Ink and turmeric are different. Does comparing them answer sun or wind?')],
              [q('Phơi hai mảnh dính nghệ như nhau ngoài gió, che nắng một mảnh', 'Hang two equal stained cloths in the wind, shading one of them'),
                q('Hai mảnh chỉ khác nhau ở nắng. Mảnh bị che nhạt ít hơn hẳn thì nắng là nguyên nhân chính.', 'They differ only in sunlight. If the shaded one fades much less, sun is the main cause.'), true]
            ],
            q('Muốn biết thứ nào gây ra thay đổi thì chỉ để khác đúng một thứ, còn lại giữ như nhau. Ở đây cùng vết, cùng gió, cùng thời gian, chỉ khác có nắng hay không.', 'To find a cause, let just one thing differ and keep the rest the same. Here the stain, wind and time match; only the sunlight differs.'),
            { svg: figA2, alt: q('Áo trắng có vệt nghệ vàng phơi dưới mặt trời, có vệt gió thổi; bên phải là khung dấu hỏi.', 'A white shirt with a yellow stain under the sun with wind lines; right is a question mark box.') }),
          {
            id: 'c8tm-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử em nhỏ thấy áo dính nghệ hoá đỏ khi xát xà phòng liền khóc bảo áo “chảy máu” hỏng rồi. Con giải thích và làm gì cho em xem?',
              'Suppose a younger child cries seeing a soap-rubbed turmeric stain turn red, thinking the shirt is “bleeding” and ruined. What do you say and show?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ áo trắng có vệt đỏ nâu, bên phải là khung dấu hỏi.', 'Neutral frame showing a white shirt with a red-brown stain beside a question mark box.') },
            points: [
              q('Trấn an em áo không hỏng hay chảy máu; nghệ gặp xà phòng (base) nên đổi màu đỏ.', 'Reassure them it is not blood or ruined; soap (a base) turns turmeric red.'),
              q('Xả thật nhiều nước sạch hoặc chấm chút giấm để em thấy vệt chuyển lại màu vàng.', 'Rinse well with clean water or dab vinegar so they watch it turn yellow again.'),
              q('Nhắc rằng vệt vàng vẫn còn nghệ nên sẽ giặt xà phòng và phơi nắng cho nhạt dần.', 'Note turmeric is still there, so soap washing and sunlight will fade it.')
            ],
            model: q('Đừng khóc nhé, áo không chảy máu hay hỏng đâu! Bột nghệ gặp xà phòng có tính base nên đổi sang màu đỏ nâu thôi. Em nhìn nè, mình xả nhiều nước sạch hoặc chấm chút giấm lên là vệt lại về màu vàng ngay. Rồi mình giặt xà phòng và phơi nắng cho vệt nghệ nhạt dần nhé.',
              'Don’t cry, the shirt isn’t bleeding or ruined! Turmeric shifts to red-brown when it meets basic soap. Watch—if we rinse well in clean water or dab a little vinegar, it turns right back to yellow. Then soap washing and sunlight will fade it away.'),
            explain: q('Câu trả lời hay trấn an em nhỏ rằng đó là hiện tượng đổi màu tự nhiên với xà phòng, chứng minh ngay bằng cách xả nước hoặc chấm giấm cho về vàng, và nhắc cách giặt phơi tiếp.',
              'A strong answer reassures the child that soap simply shifts turmeric’s colour, proves it by rinsing or dabbing vinegar to restore yellow, and notes soap plus sunlight to finish cleaning.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: nhờ người lớn trộn chút bột nghệ với ít nước, con quét lên khăn giấy trắng rồi để khô; chấm ba chỗ bằng ba que riêng: nước lọc, nước xà phòng bánh, giấm; sau đó chấm giấm lên chỗ đã đỏ; ghi màu vào bảng, viết 2 câu nhận xét rồi đổ bỏ hết, rửa tay sạch.',
          'At-home task: ask an adult to mix a pinch of turmeric with a little water, brush it onto white paper towel and let dry; dab three spots with three separate sticks—drinking water, bar-soap water, vinegar—then dab vinegar onto the red spot; record colours in a table, write 2 sentences, discard all and wash hands.')
      },
      review: {
        cards: [
          { id: 'c8tm-r1', front: q('Vì sao vệt nghệ vàng trên áo lại hoá đỏ nâu khi xát xà phòng bánh?', 'Why does a yellow turmeric stain turn red-brown under bar soap?'),
            back: q('Nghệ chứa chất màu curcumin là chất chỉ thị tự nhiên: dưới pH 7,4 màu vàng, từ 7,4–8,6 đang chuyển, trên 8,6 đỏ nâu rõ. Bánh xà phòng tan ra có tính base nên làm vệt nghệ hoá đỏ nâu.', 'Turmeric contains curcumin, a natural indicator: yellow below pH 7.4, shifting across 7.4–8.6, and red-brown above 8.6. Bar soap forms a basic solution that turns it red-brown.') },
          { id: 'c8tm-r2', front: q('Khi xả nhiều nước sạch hoặc nhỏ giấm lên vệt nghệ đang đỏ thì chuyện gì xảy ra?', 'What happens when you rinse heavily with water or drip vinegar onto a red turmeric stain?'),
            back: q('Xả nước cuốn trôi xà phòng, còn giấm trung hoà base nên vệt nghệ trở về màu vàng. Tuy nhiên chất màu curcumin vẫn còn nằm trên sợi vải chứ chưa sạch hẳn.', 'Water rinses soap away and vinegar neutralizes the base, returning the stain to yellow. However, curcumin still stays on the fabric.') },
          { id: 'c8tm-r3', front: q('Giấy nghệ khác giấy quỳ tím ở điểm nào, và giấy nghệ có giới hạn gì?', 'How does turmeric paper differ from litmus, and what are its limits?'),
            back: q('Trong base, quỳ tím hoá xanh còn nghệ hoá đỏ nâu; nên màu đỏ không phải lúc nào cũng là acid. Giấy nghệ chỉ báo có base hay không, không phân biệt được nước cất với giấm và không đọc số pH.', 'In base, litmus turns blue while turmeric turns red-brown, so red does not always mean acid. Turmeric only flags a base; it cannot separate water from vinegar or read exact pH.') },
          { id: 'c8tm-r4', front: q('Vì sao vết nghệ khó giặt bằng nước lã, còn vò xà phòng rồi phơi nắng lại đỡ dần?', 'Why does plain water barely wash turmeric, while soap and sunlight fade it?'),
            back: q('1 ml nước chỉ tan khoảng 0,07 mg nghệ, còn cồn tan 10 mg và dung dịch base mạnh tan 17,6 mg. Xà phòng kéo bớt nghệ khỏi vải, còn ánh nắng phá dần phần chất màu sót lại.', '1 ml of water dissolves just 0.07 mg turmeric, versus 10 mg in alcohol and 17.6 mg in strong base. Soap lifts part off the cloth, and sunlight breaks down the rest.') },
          { id: 'c8tm-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi làm thí nghiệm với nghệ và chất tẩy rửa ở nhà?', 'What safety rules matter when testing turmeric and cleaners at home?'),
            back: q('Chỉ thử chất bếp người lớn chọn, không nếm, KHÔNG BAO GIỜ trộn thuốc tẩy với giấm (sinh khí độc), cồn dễ cháy nên để người lớn rót tránh lửa, và mặc áo cũ vì nghệ bám lâu.', 'Test only adult-approved kitchen items, never taste, NEVER mix bleach with vinegar (toxic gas), keep flammable alcohol with adults away from flames, and wear old clothes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

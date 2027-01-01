/* Lesson: p8-sagging-wire — Dây điện đường dài: sao trưa nắng lại võng thấp hơn sáng sớm? /
 * Power lines: why do they hang lower at noon than at dawn?
 * Mở rộng KHTN 8 — Vật lí: Nhiệt (sự nở vì nhiệt, tác dụng nhiệt của dòng điện).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ dùng phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Đại học bang Iowa (home.engineering.iastate.edu/~jdm/wind/TransmissionLineLoadingDesignCriteriaAndHTS.pdf) [trích]:
 *   nóng lên thì dây dài ra và võng thấp hơn; một loại dây võng chừng 10,8 m ở 10 °C và 12,3 m ở 60 °C.
 * - TVA (tva.com/the-powerhouse/stories/wintertime-transmission-bag-the-sag) [trích]:
 *   ngày hè nóng phải bớt điện chạy qua dây để dây khỏi võng; trời lạnh dây võng ít hơn.
 * - WAPA (wapa.gov/wp-content/uploads/2023/04/living-around-powerlines.pdf) [trích]:
 *   dây võng vì trọng lượng, thấp nhất ở giữa hai cột; võng thêm khi nóng; diều vướng dây thì buông dây, không kéo, gọi điện lực.
 * - Tò Mò Ký, https://www.youtube.com/watch?v=2Qp50h8jKj4 [đọc lời thoại, tiếng Việt]:
 *   dây cong vì trọng lượng; kim loại nóng thì dài thêm và điểm giữa hạ xuống; gió giúp dây mát.
 * - How It Hums, https://www.youtube.com/watch?v=I6xlA9NfJg8 [đọc trọn lời thoại, tiếng Anh]:
 *   nhịp 300 m nóng thêm 50 °C dài thêm chừng 35 cm, điểm giữa hạ chừng 2,4 m; kéo căng quá thì cột chịu lực lớn.
 * - AN TOÀN: Điện lực Uông Bí (uongbi.gov.vn/phong-tranh-tai-nan-dien-va-cac-hanh-vi-gay-mat-an-toan-luoi-dien-p13n57615.html) [trích]:
 *   dây đứt đứng cách xa ít nhất 10 m, không thả diều gần đường dây; St John Ambulance (sja.org.uk/first-aid-advice/electrocution/) [trích]:
 *   không chạm người bị điện giật khi chưa ngắt điện; số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và bữa mẫu trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-sagging-wire/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, span = D.span, gapArrow = D.gapArrow, sun = D.sun;

  var INK = '#0f172a', BLUE = '#2563eb', WIRE = '#1d4ed8', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', PURPLE = '#7c3aed', SLATE = '#64748b',
    POLE = '#94a3b8', LINE = '#334155', GROUND = '#d6c3a5';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|kN|°C|phút|lần|bữa|lượt|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|kN|°C|min|times?|days?|trials?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 18, 224, 146, '#f8fafc', SLATE, 2, 10) +
    sun(196, 44, 13) +
    span(40, 212, 54, 144, 16, 2.6) +
    path('M40,58 Q126,126 212,58', RED, 3.2) +
    gapArrow(126, 94, 140) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao trưa dây võng hơn?', 'why lower at hot noon?', BLUE),
    244
  );

  var figWhy = card(
    rect(14, 14, 174, 142, '#f8fafc', SLATE, 2, 10) +
    span(36, 166, 46, 136, 18, 3) +
    gapArrow(101, 68, 132) +
    go(192, 85, 208, 85, RED, 3.5) +
    rect(212, 14, 174, 142, '#fff7ed', AMBER, 2, 10) +
    sun(299, 34, 11) +
    span(234, 364, 52, 136, 32, 3.2) +
    gapArrow(299, 88, 132) +
    lab(200, 190, 'nóng, dài thêm, võng sâu', 'heats, lengthens, sags', RED),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về dây điện', 'Two real power-line facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '300 m (+50 °C): hạ 2,4 m', '300 m (+50 °C): 2.4 m sag', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, '10→60 °C: 10,8→12,3 m', '10–60 °C: 10.8–12.3 m', AMBER),
    208
  );

  var figSummary = card(
    span(32, 168, 36, 112, 16, 2.8) +
    sun(300, 32, 10) + span(232, 368, 42, 112, 28, 3) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(100, 166, 'nở vì nhiệt', 'heat expands', BLUE) +
    lab(300, 166, 'điện làm nóng', 'current heats', AMBER) +
    lab(100, 228, 'điểm giữa hạ', 'midpoint drops', GREEN) +
    lab(300, 228, 'cách dây 10 m', 'stay 10 m away', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    span(30, 104, 52, 142, 28, 2.8) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    span(142, 216, 52, 142, 16, 2.8) +
    path('M144,38 Q166,32 188,38 M152,48 Q174,42 196,48', BLUE, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao bữa gió dây cao hơn?', 'why higher on windy noon?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    span(30, 104, 56, 142, 26, 3.2) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    span(142, 216, 56, 142, 26, 3.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm tác dụng điện sao?', 'how test current effect?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    sun(192, 44, 12) +
    span(36, 210, 56, 146, 26, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào giống thế?', 'which fits expansion?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(36, 54, 10, 92, POLE, SLATE, 1.6, 2) +
    rect(200, 54, 10, 92, POLE, SLATE, 1.6, 2) +
    path('M41,58 Q123,104 205,58', WIRE, 3.4) +
    rect(26, 146, 194, 12, GROUND, '#a16207', 1.4, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khôi nhầm ở đâu?', 'where is Khoi wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    sun(194, 40, 11) +
    span(36, 210, 48, 146, 14, 3.2) +
    rect(118, 114, 10, 32, '#92400e', '#78350f', 1.4, 2) +
    circle(123, 102, 18, '#22c55e', GREEN, 1.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cây cao sát dây thì sao?', 'tall trees under wire?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '300 m dây', '300 m wire', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '25 → 65 °C', '25 to 65 °C', AMBER) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '0,02 mm/m', '0.02 mm/m', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'dây dài thêm mấy cm?', 'how many cm longer?', RED),
    236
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
      ['A', '5', '20'],
      ['B', '9', '45'],
      ['C', '8', '28'],
      ['D', '6', '34']
    ];
    var s = lab(50, 28, 'Cách', 'Way', INK) +
      lab(176, 28, 'Cách đất', 'Height (m)', PURPLE) +
      lab(314, 28, 'Kéo (kN)', 'Pull (kN)', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-way="' + r[0] + '" data-h="' + r[1] + '" data-pull="' + r[2] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'chọn cách mắc dây nào?', 'which mounting fits?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    span(32, 122, 46, 144, 16, 2.8) +
    span(122, 212, 46, 144, 30, 3) +
    rect(152, 114, 30, 30, '#fed7aa', RED, 1.8, 3) +
    path('M162,108 Q167,96 162,88 M172,108 Q177,96 172,88', RED, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    span(30, 104, 56, 142, 24, 3) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    span(142, 216, 56, 142, 24, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai loại dây sao?', 'compare two wire types?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em leo cột hay thả diều sát dây; dùng màu trung tính */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(28, 144, 190, 12, '#cbd5e1', SLATE, 1.4, 3) +
    rect(34, 48, 10, 96, POLE, SLATE, 1.6, 2) +
    rect(202, 48, 10, 96, POLE, SLATE, 1.6, 2) +
    path('M39,52 Q123,96 207,52', LINE, 3) +
    path('M123,62 L135,74 L123,86 L111,74 Z', SLATE, 2, '#e2e8f0') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altWhy = q('Hai nhịp dây điện giữa hai cột xám trên nền đất nâu: bên trái mát dây võng nhẹ, bên phải trưa nắng dây võng sâu và mũi tên tím ngắn lại.',
    'Two power-line spans between grey poles above brown ground: left cool wire sags slightly, right hot noon wire sags deeper with a shorter purple arrow.');
  var altReal = q('Hai khung số thật: nhịp 300 m nóng thêm 50 °C dài thêm 35 cm, hạ 2,4 m; tài liệu Iowa cho thấy võng 10,8 m ở 10 °C và 12,3 m ở 60 °C.',
    'Two real-fact cards: a 300 m span heated 50 °C lengthens 35 cm and sags 2.4 m; Iowa data shows 10.8 m sag at 10 °C and 12.3 m at 60 °C.');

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
    id: 'p8-sagging-wire',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần Nhiệt: sao trưa nắng dây điện lại võng thấp hơn sáng sớm?',
      'A Thermal Physics extension: why do power lines hang lower at hot noon than at dawn?'),
    terms: [
      q('sự nở vì nhiệt', 'thermal expansion'),
      q('trọng lượng', 'weight'),
      q('nhiệt độ', 'temperature'),
      q('dòng điện', 'electric current'),
      q('tác dụng nhiệt của dòng điện', 'heating effect of current'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('chiều dài', 'length')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tò Mò Ký', verified: '2027-01-01',
        title: q('Vì sao dây điện cao thế luôn võng xuống?', 'Why do high-voltage lines always sag? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=2Qp50h8jKj4' },
      { kind: 'video', lang: 'en', source: 'How It Hums', verified: '2027-01-01',
        title: q('Sao dây điện võng hơn vào mùa hè? (tiếng Anh)', 'Why do power lines sag more in summer?'),
        url: 'https://www.youtube.com/watch?v=I6xlA9NfJg8' }
    ],
    steps: {
      hook: {
        scenario: q('Cả nhà chạy xe về quê dọc hàng cột điện cao ngoài đồng. Sáng sớm đi ngang, con thấy dây điện cong nhẹ giữa hai cột. Trưa nắng chang chang quay về, cũng hai cột đó mà dây như chùng xuống thấp hơn. Ba nói không ai nới dây ra hết.',
          'Driving past tall power poles in the fields at dawn, the wires curve gently. Returning at scorching noon, the very same wires hang noticeably lower. Dad says nobody loosened them.'),
        prompt: q('Không ai nới dây điện trên cột, vì sao lúc trưa nắng dây lại võng thấp hơn hẳn buổi sáng sớm?',
          'Nobody loosened the power lines—why do they hang noticeably lower at hot noon than at dawn?'),
        figure: { svg: figHook, alt: q('Hai cột điện xám nối hai đường dây xanh và đỏ trên nền đất nâu dưới mặt trời vàng cam, có mũi tên tím đo khoảng cách tới đất và dấu hỏi.', 'Two grey poles with blue and red sagging wires above brown ground under a yellow-orange sun, purple height arrow, and question mark.') },
        options: [
          { text: q('Vì ánh nắng trưa làm sợi dây kim loại mềm nhão ra như kẹo nên bị kéo chùng xuống', 'Because noon sunlight softens the metal wire like taffy so it stretches down') },
          { text: q('Vì dây nóng lên nở dài thêm một chút, hai đầu giữ chặt nên điểm giữa hạ sâu hơn', 'Because the hot wire expands slightly longer and, with fixed ends, sags deeper') },
          { text: q('Vì buổi trưa không khí ngoài đồng nặng hơn sáng sớm nên đè sợi dây cong xuống', 'Because noon air over the fields is heavier than dawn air and pushes the wire down') }
        ],
        answer: 1,
        reveal: q('Trưa nắng và dòng điện làm dây nóng lên, kim loại nở dài thêm một chút. Hai đầu giữ chặt trên cột nên phần dài thêm đẩy điểm giữa hạ xuống thấp hơn hẳn.',
          'Noon heat and electric current warm the metal wire so it expands slightly. With both ends fixed on the poles, that extra length drops the midpoint much lower.')
      },
      explore: {
        intro: q('Bữa mẫu giả sử ở trò 1: trưa 35 °C, điểm giữa dây cách đất 10 m. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample in game 1: noon at 35 °C, wire midpoint 10 m above ground. Guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-sagging-wire/lab',
        tasks: [
          { id: 'p8vd-t1', auto: true, text: q('Mở Dây gần đất hay xa đất hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Closer or farther from ground? Get 4 cases right on the first guess.') },
          { id: 'p8vd-t2', auto: true, text: q('Mở Điều này do đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What causes this? Get 4 cases right on the first guess.') },
          { id: 'p8vd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm dây gần đất hơn, xa đất hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes move the wire lower, higher, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao trưa nắng dây điện lại võng thấp hơn', 'Why power lines hang lower at hot noon'),
            items: [
              { svg: figWhy, alt: altWhy,
                text: q('Dây điện có **trọng lượng** nên luôn cong xuống ở khoảng giữa hai cột.', 'A power line has **weight**, so it always curves down between two poles.') },
              { svg: figWhy, alt: altWhy,
                text: q('Trưa nắng và **tác dụng nhiệt của dòng điện** đều truyền **năng lượng nhiệt** làm dây nóng lên.', 'Noon heat and the **heating effect of current** add **thermal energy**, warming the wire.') },
              { svg: figWhy, alt: altWhy,
                text: q('Do **sự nở vì nhiệt**, **chiều dài** dây tăng thêm; hai đầu giữ chặt nên điểm giữa hạ thấp hẳn.', 'By **thermal expansion**, wire **length** increases; with ends fixed, the midpoint drops sharply.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trời nóng làm dây mềm nhão như kẹo nên võng? Không: dây vẫn cứng chắc, nó chỉ dài thêm một chút.', 'Does heat make the wire soft like taffy? No: the metal stays firm and merely grows slightly longer.') },
          {
            type: 'check',
            question: mc('p8vd-c1', 'explain',
              q('Giả sử hai bữa trưa cùng nắng, cùng 35 °C, dòng điện qua dây như nhau; bữa có gió thì điểm giữa dây cao hơn bữa lặng gió. Vì sao?',
                'Suppose two noons share the same sun, 35 °C air, and electric current; on the windy noon the wire midpoint sits higher than on the calm noon. Why?'),
              [
                [q('Vì luồng gió thổi ngược từ mặt đất lên nâng đỡ toàn bộ sợi dây kim loại bay cao lên trời', 'Because wind blows upward from the ground and lifts the entire heavy metal cable higher into the sky'),
                  q('Gió ngoài đồng thường thổi ngang hay thổi thẳng từ đất lên?', 'Does wind over the fields usually blow sideways or straight up?')],
                [q('Vì gió thổi qua cuốn nhiệt khỏi dây nên dây mát hơn, ít dài thêm hơn nên điểm giữa cao hơn', 'Because wind carries heat away from the wire so it stays cooler, expands less, and hangs higher in the middle'),
                  q('Gió cuốn bớt nhiệt khỏi dây làm dây mát hơn bữa lặng gió, ít nở dài nên điểm giữa cao hơn.', 'Wind carries heat away so the wire stays cooler than on a calm day, expanding less and hanging higher.'), true],
                [q('Vì gió thổi mạnh làm bay bớt hơi ẩm bám trên dây nên sợi dây khô ráo và nhẹ đi đáng kể', 'Because strong wind blows moisture off the metal cable so the wire dries out and gets lighter'),
                  q('Trưa nắng như vậy thì dây có còn ướt không?', 'At such a sunny noon, would the wire still be wet?')],
                [q('Vì luồng gió thổi tạt qua đường dây đã đẩy bớt một phần dòng điện chạy bên trong dây ra ngoài', 'Because wind blowing across the power line pushes part of the electric current out of the wire'),
                  q('Con đọc lại đề: dòng điện hai bữa có khác nhau không?', 'Read the question again: does the current differ between the two days?')]
              ],
              q('Gió thổi qua giúp tản nhiệt nên dây mát hơn bữa lặng gió; nhiệt độ thấp hơn làm dây ít nở dài hơn, nhờ đó điểm giữa ở cao hơn.',
                'Wind cools the wire by carrying heat away; a cooler wire expands less in length, so its midpoint stays higher than on a calm noon.'),
              { svg: figC1, alt: q('Hai khung so sánh nhịp dây điện: khung trái lặng gió dây võng sâu, khung phải có gió dây cao hơn cạnh dấu hỏi.', 'Two frames comparing spans: left calm air sags deep, right windy air sits higher beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về độ võng của dây điện', 'Two real numbers on power-line sag'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Một nhịp dây 300 m nóng thêm 50 °C chỉ dài thêm chừng 35 cm mà điểm giữa hạ chừng 2,4 m.', 'A 300 m span heated 50 °C grows about 35 cm longer, yet its midpoint drops roughly 2.4 m.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo đại học bang Iowa, một loại dây võng chừng 10,8 m ở 10 °C và 12,3 m ở 60 °C.', 'Iowa State data shows one wire sagging about 10.8 m at 10 °C and 12.3 m at 60 °C.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dây võng là do thợ mắc cẩu thả? Không: kĩ sư luôn tính sẵn độ võng để dây an toàn cả năm.', 'Does a sagging wire mean sloppy work? No: engineers calculate that curve so lines stay safe all year.') },
          {
            type: 'check',
            question: mc('p8vd-c2', 'real-world',
              q('Giả sử kĩ sư muốn biết có đúng dòng điện chạy qua cũng làm dây võng thêm không. Cách kiểm nào chắc nhất?',
                'Suppose engineers want to test whether electric current also makes a wire sag lower. Which test is clearest?'),
              [
                [q('Trong phòng thử, mắc hai dây y hệt: một dây có điện, dây kia không, đo điểm giữa sau 30 phút, 5 lần', 'In a lab, hang two identical wires: one powered, one unpowered, measure midpoint after 30 min, 5 trials'),
                  q('Giữ y hệt hai dây trong cùng phòng, chỉ khác có và không có dòng điện trong 5 lần đo kiểm chứng rất chắc.', 'Keeping both wires identical in the same room and varying only current across 5 trials isolates current cleanly.'), true],
                [q('Đo chiều cao điểm giữa của một nhịp dây ngoài đồng lúc 12 giờ trưa nắng rồi đo lại lúc 12 giờ khuya', 'Measure the midpoint height of one outdoor field span at sunny 12 noon and again at midnight 12'),
                  q('Trưa với khuya khác nhau mấy thứ? Vậy là do thứ nào?', 'How many things differ between noon and midnight? So which one did it?')],
                [q('Trong phòng thử, chỉ mắc một sợi dây có dòng điện chạy qua rồi đo điểm giữa sau 30 phút, lặp đúng y vậy 5 lần', 'In a lab, hang only one wire with current running through it and measure its midpoint after 30 min, 5 times'),
                  q('Chỉ có một sợi thì con lấy gì để so?', 'With only one wire, what would you compare it with?')],
                [q('Đi dọc đường dây ngoài đồng hỏi người đi đường xem trưa nay họ có thấy dây điện võng hơn không', 'Walk along the roadside power line asking passers-by whether the wire looks lower this afternoon'),
                  q('Nhìn từ dưới đất có biết được dây hạ thêm mấy cm không?', 'From the ground, can anyone tell how many centimetres the wire dropped?')]
              ],
              q('Trong phòng thử, mắc hai sợi dây y hệt nhau, một sợi có dòng điện và một sợi không, đo điểm giữa sau 30 phút và lặp 5 lần để cô lập đúng tác dụng dòng điện.',
                'In a lab, mount two identical wires—one with current and one without—measure the midpoint after 30 min, and repeat 5 times to isolate the current effect.'),
              { svg: figC2, alt: q('Hai khung phòng thử, mỗi khung có một nhịp dây điện giống nhau, cạnh khung dấu hỏi.', 'Two lab frames, each with an identical wire span, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không thả diều gần dây điện. Dây đứt: đứng xa hơn 10 m, báo người lớn. Có người bị điện giật: đừng lại gần, gọi 115 hoặc 113.',
            'Never fly kites near power lines. Downed wire: stay over 10 m away, tell an adult. Shock victim: stay back, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: dây nóng lên do nắng và dòng điện sẽ nở dài, điểm giữa hạ sâu; giữ an toàn cách dây đứt hơn 10 m.', 'Summary: sun and electric current warm and lengthen the wire so the midpoint drops; stay over 10 m from downed lines.') },
        keyPoints: [
          { svg: figWhy, alt: altWhy, text: q('Trọng lượng luôn kéo dây điện cong xuống ở giữa hai cột.', 'Weight always pulls a power line downward between two poles.') },
          { svg: figWhy, alt: altWhy, text: q('Nắng nóng và dòng điện làm dây nóng lên, nở dài thêm.', 'Sun and electric current warm the metal wire so it expands.') },
          { svg: figWhy, alt: altWhy, text: q('Hai đầu giữ chặt nên dài thêm chút ít cũng hạ điểm giữa.', 'With fixed ends, slight lengthening drops the midpoint noticeably.') },
          { svg: figRealNum, alt: altReal, text: q('Nhịp 300 m nóng thêm 50 °C có thể hạ chừng 2,4 m.', 'A 300 m span heated 50 °C can drop about 2.4 m.') },
          { svg: figA3, alt: q('Không thả diều gần dây điện; gặp dây đứt đứng xa hơn 10 m.', 'Never fly kites near power lines; stay over 10 m from downed lines.'), text: q('Tránh xa dây đứt hơn 10 m; sự cố gọi 115 hoặc 113.', 'Stay over 10 m from downed wires; call 115 or 113.') }
        ],
        links: [
          { lesson: 'p8-thermal-expansion', note: q('Nối bài Sự nở vì nhiệt: chất rắn nóng lên nở dài ra, nguội đi co lại.', 'Links to Thermal Expansion: solids lengthen when heated and shrink when cooled.') },
          { lesson: 'p8-current-effects', note: q('Nối bài Tác dụng của dòng điện: dòng điện chạy qua dây dẫn gây tác dụng nhiệt.', 'Links to Effects of Current: electric current heats the metal conductor.') }
        ]
      },
      practice: {
        questions: [
          mc('p8vd-p1', 'connect',
            q('Nối bài Sự nở vì nhiệt: kim loại nóng lên thì dài ra, to ra. Chuyện nào dưới đây cùng kiểu đó?',
              'Link to Thermal Expansion: heated metal grows longer and larger. Which everyday case below is the same?'),
            [
              [q('Cánh cổng sắt buổi sáng đóng mở êm ru, tới trưa nắng chang chang lại bị kẹt sát vào khung', 'An iron gate swings smoothly at dawn, yet jams tightly against its frame at scorching noon'),
                q('Cánh cổng sắt nóng lên dưới nắng trưa nở to thêm một chút nên kẹt khung, y như dây điện nở dài.', 'The iron gate expands slightly in the noon sun and jams, just like the heated metal power line.'), true],
              [q('Chiếc áo len vừa giặt ướt sũng đem treo lên móc phơi một lúc thì thấy thân áo bị dãn dài ra', 'A soaking-wet wool sweater hung on a hanger stretches longer as the heavy water pulls it down'),
                q('Thứ gì kéo áo dài ra: nước nặng hay nhiệt?', 'What stretches the sweater: heavy water or heat?')],
              [q('Cục bột làm bánh mì trộn men đem ủ trong thau kín một lúc thì thấy khối bột phồng to gấp đôi', 'A lump of bread dough mixed with yeast doubles in size while resting in a covered bowl'),
                q('Trong cục bột có gì sinh ra làm nó phồng? Bột có phải kim loại không?', 'What forms inside the dough to puff it up? Is dough a metal?')],
              [q('Sợi dây thun cao su bình thường đang ngắn, dùng hai tay kéo căng mạnh ra thì thấy dây dài hơn', 'A short rubber band grows much longer when you pull both ends hard with your two hands'),
                q('Ở đây có thứ gì nóng lên không, hay chỉ có tay kéo?', 'Does anything get hot here, or is it just hands pulling?')]
            ],
            q('Cánh cổng sắt bị kẹt lúc trưa nắng vì sắt nóng lên nở to ra, cùng hiện tượng nở vì nhiệt như sợi dây điện kim loại.',
              'The iron gate jams at hot noon because heated iron expands, the same thermal expansion seen in metal power lines.'),
            { svg: figP1, alt: q('Nhịp dây điện giữa hai cột, trên cao có mặt trời, cạnh khung dấu hỏi.', 'A wire span between two poles with the sun above, beside a question mark.') }),
          mc('p8vd-p2', 'find-error',
            q('Bạn Khôi nói: “Trưa nắng mà cúp điện thì dây điện sẽ thẳng băng, hết võng.” Bạn Khôi nhầm ở đâu?', 'Khoi says: “If the power goes off at a sunny noon, the line will go perfectly straight, with no sag.” Where is Khoi wrong?'),
            [
              [q('Nhầm vì cúp điện thì dây càng nóng thêm, nên lúc đó dây phải võng sâu hơn khi còn có điện', 'Wrong because cutting the power heats the wire even more, so it must sag deeper than before'),
                q('Dòng điện chạy qua làm dây nóng lên hay mát đi? Vậy hết dòng điện thì sao?', 'Does current warm a wire or cool it? So what happens when it stops?')],
              [q('Nhầm vì dây đã dài ra rồi thì không co lại được nữa, nên độ võng giữ nguyên y như vậy mãi', 'Wrong because once a wire has grown longer it can never shrink, so the sag stays forever'),
                q('Sáng hôm sau dây có nhích lên lại không? Vậy nó có co lại được không?', 'Does the wire rise again next morning? So can it shrink back?')],
              [q('Nhầm vì dây vẫn có trọng lượng và vẫn bị nắng làm nóng; cúp điện chỉ làm dây bớt nóng một phần', 'Wrong: the wire still has weight and the sun still heats it, so no current only cools it a bit'),
                q('Đúng rồi: bớt được phần nóng do dòng điện, còn trọng lượng và nắng thì vẫn đó.', 'Right: the heat from the current is gone, but the weight and the sun remain.'), true],
              [q('Nhầm vì dòng điện không dính gì tới chuyện dây nóng hay nguội, có điện hay không cũng y vậy', 'Wrong because current has nothing to do with how hot a wire gets, so nothing at all changes'),
                q('Con nhớ bàn ủi, ấm điện không? Dòng điện đi qua thì có tác dụng gì?', 'Think of an iron or a kettle. What effect does the current have there?')]
            ],
            q('Hết dòng điện thì dây bớt nóng nên nhích lên một chút. Nhưng nắng vẫn làm dây nóng, và trọng lượng vẫn kéo dây cong xuống, nên dây không thẳng băng được.', 'With no current the wire cools a little and rises slightly. But the sun still heats it and its weight still pulls it down, so it cannot become perfectly straight.'),
            { svg: figP2, alt: q('Nhịp dây điện cong xuống giữa hai cột xám, cạnh khung dấu hỏi.', 'A wire span curving down between two grey poles, beside a question mark.') }),
          mc('p8vd-p3', 'what-if',
            q('Giả sử hàng cây dưới đường dây mấy năm không ai tỉa; trưa nắng gắt, cả vùng bật máy lạnh. Chuyện gì dễ xảy ra?',
              'Suppose trees under a power line go unpruned for years; on a scorching noon, the whole area runs air conditioners. What is likely to happen?'),
            [
              [q('Tán cây xanh toả bóng râm che mặt đất làm dây điện phía trên lạnh đi và tự nâng cao hơn bình thường', 'Green tree crowns shade the ground, cooling the wire overhead so it rises higher than usual'),
                q('Bóng cây nằm ở phía dưới. Còn dây ở trên thì được gì che không?', 'The shade falls below the tree. What shades the wire above it?')],
              [q('Cả vùng bật máy lạnh nên dòng điện qua dây giảm về không, sợi dây co ngắn lên cao cách xa ngọn cây', 'Running air conditioners drops current in the line to zero, so the wire shrinks far above the treetops'),
                q('Bật thêm máy thì cần nhiều điện hơn hay ít đi?', 'Do more machines need more electricity or less?')],
              [q('Hàng cây cao phía dưới hút hết nhiệt của không khí nên dây điện ngừng nở vì nhiệt suốt buổi trưa', 'Tall trees underneath absorb all heat from the air so the wire stops expanding throughout noon'),
                q('Nắng chiếu thẳng vô dây thì cây ở dưới có hứng hết được không?', 'If the sun hits the wire directly, can a tree below catch all that heat?')],
              [q('Dây nóng mạnh nên võng xuống sát ngọn cây, điện dễ phóng qua cây và làm cả vùng bị mất điện', 'The hot wire sags close to the treetops, so electricity can arc through trees and cause a blackout'),
                q('Nắng gắt cộng dòng điện lớn làm dây võng sát ngọn cây chưa tỉa, dễ gây phóng điện và mất điện cả vùng.', 'Harsh sun plus heavy current drops the wire near unpruned treetops, risking arcs and a blackout.'), true]
            ],
            q('Trưa nắng gắt và cả vùng bật máy lạnh làm dây nóng mạnh, võng xuống sát ngọn cây chưa tỉa; điện có thể phóng qua cây gây mất điện cả vùng.',
              'Scorching sun and heavy air-conditioning current heat the wire so it sags close to unpruned treetops, where electricity can arc through the trees and cause an outage.'),
            { svg: figP3, alt: q('Nhịp dây điện giữa hai cột, bên dưới có một cái cây xanh, trên cao có mặt trời, cạnh khung dấu hỏi.', 'A wire span between two poles with a green tree below and the sun above, beside a question mark.') }),
          {
            id: 'p8vd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi mét dây dài thêm 0,02 mm khi nóng thêm 1 °C. Một nhịp dây dài 300 m nóng từ 25 °C lên 65 °C thì dài thêm mấy cm?',
              'Suppose each metre of wire lengthens 0.02 mm per 1 °C rise. How many cm longer does a 300 m span grow from 25 °C to 65 °C?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 300 m dây; từ 25 lên 65 độ C; 0,02 mm mỗi mét mỗi độ C; và ô dấu hỏi số cm.', 'Three data tiles: 300 m wire; 25 to 65 °C; 0.02 mm/m/°C; plus a question mark for cm.') },
            answer: 24, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 240, feedback: q('Con số này đang tính bằng đơn vị gì? Đề hỏi đơn vị gì?', 'Which unit is this number in? Which unit does the question ask for?') },
              { value: 39, feedback: q('Dây nóng THÊM mấy độ, hay nóng TỚI mấy độ?', 'Is it how many degrees hotter, or the final temperature?') },
              { value: 0.6, feedback: q('Đây là phần dài thêm khi nóng thêm mấy độ?', 'How many degrees of extra heat does this length match?') }
            ],
            wrongFeedback: q('Con tìm coi dây nóng thêm mấy độ, rồi tính cho cả nhịp dây. Cuối cùng đơn vị đã đúng chưa?', 'Find how many degrees hotter the wire gets, then work it out for the whole span. Is the unit right at the end?'),
            hint: q('Một mét nóng thêm một độ thì dài thêm bao nhiêu? Vậy cả nhịp dây thì sao?', 'How much does one metre grow for one degree? So what about the whole span?'),
            explain: q('Dây nóng thêm 65 − 25 = 40 °C. Phần dài thêm là 0,02 × 300 × 40 = 240 mm = 24 cm.',
              'Temperature rise: 65 − 25 = 40 °C. Extra length: 0.02 × 300 × 40 = 240 mm = 24 cm.')
          },
          {
            id: 'p8vd-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng diễn ra trên đường dây điện vào buổi trưa nóng theo đúng thứ tự.',
              'Put these 5 stages on a power line during a hot noon in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nhiều nhà cùng bật máy lạnh', 'Many homes turn on air conditioners') },
              { text: q('Dòng điện qua dây mạnh lên', 'Electric current in the line rises') },
              { text: q('Dây điện nóng lên', 'The power line heats up') },
              { text: q('Dây điện dài thêm', 'The power line lengthens') },
              { text: q('Điểm giữa hạ thấp', 'The midpoint drops lower') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Chuyện nào xảy ra đầu tiên trong nhà dân trước khi dòng điện trên đường dây tăng lên?', 'Which event happens first inside homes before current on the line increases?'),
            explain: q('Nhiều nhà cùng bật máy lạnh, dòng điện qua dây mạnh lên, dây nóng lên, dây dài thêm và điểm giữa hạ thấp.',
              'Homes turn on air conditioners, current rises, the wire heats up, it lengthens, and the midpoint drops lower.')
          },
          mc('p8vd-p6', 'real-world',
            q('Bảng bốn cách mắc dây giả sử (cách đất 5 tới 9 m, kéo 20 tới 45 kN): chỗ này cần cách đất ít nhất 7 m và cột bị kéo không quá 30 kN. Chọn cách nào?',
              'Four supposed mounting ways (height 5 to 9 m, pull 20 to 45 kN): this site needs at least 7 m height and pull at most 30 kN. Which way?'),
            [
              [q('Cách A, vì lực kéo cột 20 kN nhỏ nhất trong cả bốn cách', 'Way A, because 20 kN pole pull is the lowest of all four'),
                q('Kéo cột thì nhẹ thật. Còn dây cách đất 5 m thì đã đủ cao chưa?', 'The pull is light. But is 5 m above the ground high enough?')],
              [q('Cách B, vì điểm giữa cách đất 9 m cao nhất trong cả bảng', 'Way B, because 9 m ground clearance is the highest listed'),
                q('Cao thì đủ rồi. Còn cột bị kéo 45 kN thì có quá mức cho phép không?', 'High enough. But does a 45 kN pull go over the limit?')],
              [q('Cách C, vì cách đất 8 m và kéo cột 28 kN đạt cả hai chuẩn', 'Way C, as 8 m height and 28 kN pull meet both limits'),
                q('Đúng rồi: cao 8 m là hơn mức 7 m, kéo 28 kN là dưới mức 30 kN.', 'Right: 8 m is above the 7 m needed and 28 kN is under the 30 kN limit.'), true],
              [q('Cách D, vì hai con số 6 m và 34 kN đều nằm ở mức vừa phải', 'Way D, because 6 m and 34 kN sit near the middle values'),
                q('Vừa phải chưa chắc là đạt. Con so 6 m và 34 kN với hai mức đề ra xem?', 'In the middle does not mean it passes. Compare 6 m and 34 kN with the two limits?')]
            ],
            q('Cách A quá thấp: 5 m chưa tới 7 m. Cách B kéo cột 45 kN, quá mức 30 kN. Cách D không đạt mức nào. Chỉ cách C đạt cả hai.', 'Way A is too low: 5 m does not reach 7 m. Way B pulls 45 kN, over the 30 kN limit. Way D meets neither. Only way C meets both.'),
            { svg: figP6, alt: q('Bảng bốn cách mắc dây giả sử A, B, C, D với cột cách đất (m) và cột kéo cột (kN).', 'Table of four supposed mounting ways A, B, C, D listing height (m) and pull (kN).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử của kĩ sư điện lực và một tình huống an toàn ngoài đồng.',
          'Two supposed utility-engineer cases and one real safety situation outdoors.'),
        questions: [
          mc('p8vd-a1', 'real-world',
            q('Giả sử hai nhịp dây liền nhau cùng loại, dài và dòng điện; nhịp ngang lò gạch cứ vài bữa lại võng thấp hơn nhịp kia rồi lại bằng. Nghi gì và kiểm sao?',
              'Suppose two adjacent identical spans share wire type, length, and current; the span over a brick kiln periodically hangs lower then matches again. Suspect what and test how?'),
            [
              [q('Nghi cột bên lò gạch bị lún xuống; kĩ sư đo độ cao chân cột một lần rồi chờ 10 bữa sau coi lại', 'Suspect the kiln-side pole is sinking; measure the height of its base once and look again 10 days later'),
                q('Cột lún thì có tự trồi lên lại không? Thứ gì ở lò gạch lúc có lúc không?', 'Would a sunken pole rise again by itself? What at the kiln comes and goes?')],
              [q('Nghi khí nóng từ lò làm dây nóng; kĩ sư đo từ xa nhiệt độ, độ cao hai nhịp cùng giờ, 5 bữa đốt, 5 bữa nghỉ', 'Suspect kiln heat warms the wire; engineers remotely measure both spans at the same hour, 5 firing and 5 idle days'),
                q('Đúng rồi: so hai nhịp, lại so bữa lò đốt với bữa lò nghỉ thì biết có phải do khí nóng không.', 'Right: comparing the two spans, on firing days and idle days, shows whether the hot air did it.'), true],
              [q('Nghi nhịp bên lò gạch có dòng điện mạnh hơn; kĩ sư chỉ đo dòng điện ở nhịp đó suốt 10 bữa rồi so các bữa với nhau', 'Suspect the kiln span carries a stronger current; engineers measure the current in that span only for 10 days'),
                q('Đề cho dòng điện hai nhịp ra sao? Chỉ đo một nhịp thì so với gì?', 'What does the question say about the current in both spans? And what would one span be compared with?')],
              [q('Nghi nhịp bên lò gạch ít gió hơn; kĩ sư đo sức gió ở nhịp đó 5 bữa lò đốt, không đo nhiệt độ dây', 'Suspect the kiln span gets less wind; measure the wind there on 5 firing days, without the wire temperature'),
                q('Gió có đổi theo bữa lò đốt, lò nghỉ không? Còn thiếu số đo nào nữa?', 'Does the wind change with firing and idle days? Which measurement is missing?')]
            ],
            q('Nghi khí nóng từ lò gạch làm nhịp dây đó nóng thêm khi đốt lò. Kĩ sư đứng dưới đất dùng máy đo từ xa đo nhiệt độ dây và độ cao hai nhịp cùng giờ trong 5 bữa lò đốt và 5 bữa lò nghỉ.',
              'Suspect hot kiln air heats that span during firing. From the ground, engineers use remote meters to log wire temperature and height of both spans at the same hour on 5 firing days and 5 idle days.'),
            { svg: figA1, alt: q('Hai nhịp dây điện nối tiếp: nhịp bên phải đi ngang lò gạch có luồng khí nóng bốc lên nên võng sâu hơn cạnh dấu hỏi.', 'Two adjacent spans: the right span passes over a brick kiln with rising heat and sags deeper beside a question mark.') }),
          mc('p8vd-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết dây nhôm hay dây nhôm có lõi thép ít võng thêm hơn khi nóng. So sao cho công bằng?',
              'Suppose engineers want to test whether plain aluminium or steel-core aluminium wire sags less when heated. How compare fairly?'),
            [
              [q('Mắc dây nhôm dài 30 m nóng thêm 50 °C ngoài trời so với dây lõi thép dài 10 m nóng thêm 20 °C trong nhà', 'Compare a 30 m aluminium wire heated 50 °C outdoors against a 10 m steel-core wire heated 20 °C indoors'),
                q('Hai bên khác nhau mấy thứ? Vậy khác biệt là do thứ nào?', 'How many things differ? So which one caused the difference?')],
              [q('Trong phòng thử, chỉ làm nóng sợi dây lõi thép thêm 50 °C rồi đo điểm giữa 5 lần mà không thử dây nhôm', 'In a lab, heat only the steel-core wire by 50 °C and measure its midpoint 5 times without testing aluminium'),
                q('Chỉ đo một loại thì con lấy gì để so?', 'If you test only one kind, what would you compare it with?')],
              [q('Mắc hai dây cùng dài và cỡ nhưng kéo dây lõi thép thẳng hơn hẳn lúc đầu rồi mới cùng làm nóng 50 °C', 'Mount both with equal length and gauge, but pull the steel-core wire much tighter at the start before heating 50 °C'),
                q('Lúc bắt đầu, hai dây đã giống nhau hết chưa?', 'At the start, were the two wires alike in every way?')],
              [q('Trong phòng thử, hai dây cùng dài, cỡ, độ cong đầu, cùng làm nóng thêm 50 °C, đo điểm giữa, mỗi loại 5 lần', 'In a lab, match length, gauge, and starting curve, heat both by 50 °C, measure midpoint, 5 trials each'),
                q('Giữ y hệt chiều dài, cỡ dây, độ cong đầu và mức nóng thêm 50 °C trong 5 lần đo mỗi loại là phép so chuẩn.', 'Matching length, gauge, starting curve, and 50 °C heating across 5 trials each makes a fair comparison.'), true]
            ],
            q('Trong phòng thử, dùng hai dây cùng chiều dài, cùng cỡ, mắc cùng độ cong ban đầu, cùng làm nóng thêm 50 °C rồi đo điểm giữa, mỗi loại làm 5 lần.',
              'In a lab, use equal length, gauge, and starting curve for both wires, heat both by 50 °C, and measure midpoint sag across 5 trials each.'),
            { svg: figA2, alt: q('Hai khung phòng thử so sánh hai loại dây kim loại mắc giữa hai cột cạnh dấu hỏi.', 'Two lab frames comparing two metal wire types mounted between poles beside a question mark.') }),
          {
            id: 'p8vd-a3', type: 'open', kind: 'explain',
            prompt: q('Con diều của em bay vướng lên dây điện, em tính nắm dây diều giật xuống. Con nói gì và làm gì?',
              'Your younger sibling’s kite gets caught on a power line and they try to yank the string down. What do you say and do?'),
            figure: { svg: figA3, alt: q('Nhịp dây điện giữa hai cột xám có một con diều nhỏ vướng trên dây cạnh khung dấu hỏi trung tính.', 'Power line between two grey poles with a small diamond kite caught on the wire beside a neutral question mark.') },
            points: [
              q('Kêu em buông ngay dây diều ra, không giật kéo.', 'Tell them to let go of the kite string immediately—do not pull.'),
              q('Dắt em ra xa đường dây, không trèo cột hay lấy cây khều.', 'Lead them away; never climb poles or poke with sticks.'),
              q('Báo người lớn để gọi điện lực tới gỡ an toàn.', 'Tell an adult to call the power utility to remove it safely.')
            ],
            model: q('Buông dây diều ra liền em ơi, đừng giật! Dây diều vướng đường dây điện nguy hiểm lắm, điện có thể truyền xuống tay đó. Đi theo mình ra xa chỗ này ngay, tụi mình không trèo cột cũng không lấy cây khều nha, về báo người lớn gọi điện lực xử lí.',
              'Drop the kite string right now—do not pull! A kite on a power line is dangerous because electricity can travel down the string. Come step far away with me, never climb poles or use a stick, and let us tell an adult to call the power company.'),
            explain: q('Câu trả lời tốt kêu em buông ngay dây diều, dắt em ra xa (không trèo cột, không lấy cây khều), rồi báo người lớn gọi điện lực xử lí.',
              'A strong answer tells the sibling to drop the string immediately, leads them away without climbing or using sticks, and tells an adult to call the power utility.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (trong nhà, có người lớn, không dùng dây điện): đặt hai cái ghế cách nhau 100 cm; cắt hai sợi chỉ len (tính phần giữa hai ghế): sợi 1 dài 101 cm, sợi 2 dài 104 cm; cột từng sợi vô hai lưng ghế cùng độ cao, kẹp một cái kẹp giấy ở giữa; đo điểm giữa thấp hơn hai đầu mấy cm; mỗi sợi đo 2 lần; kẻ bảng; đo xong tháo dây liền cho khỏi vấp; viết 2 câu: dây chỉ dài thêm 3 cm thì điểm giữa hạ thêm mấy cm, và chuyện đó giống gì ngoài đồng lúc trưa.',
          'At-home task (indoors with an adult, no electrical wire): set two chairs 100 cm apart; cut two yarn pieces (counting the span between chairs): yarn 1 is 101 cm, yarn 2 is 104 cm; tie each to both chair backs at equal height and clip a paperclip at the middle; measure how many cm the midpoint hangs below the ends; measure each 2 times; make a table; untie right after so nobody trips; write 2 sentences on how many cm deeper the midpoint drops for just 3 cm extra length and what that matches at noon.')
      },
      review: {
        cards: [
          { id: 'p8vd-r1', front: q('Vì sao dây điện luôn cong xuống ở giữa hai cột ngay cả lúc trời mát?', 'Why do power lines curve down between poles even in cool weather?'),
            back: q('Vì chính trọng lượng của sợi dây kim loại luôn kéo phần giữa dây cong xuống.', 'Because the metal cable’s own weight always pulls the middle downward.') },
          { id: 'p8vd-r2', front: q('Hai nguyên nhân nào làm dây điện nóng lên vào buổi trưa hè?', 'Which two causes warm a power line on a hot summer noon?'),
            back: q('Ánh nắng, không khí nóng bên ngoài và tác dụng nhiệt của dòng điện chạy bên trong dây.', 'Sunlight and hot air outside, plus the heating effect of electric current inside.') },
          { id: 'p8vd-r3', front: q('Vì sao dây chỉ dài thêm vài chục cm mà điểm giữa lại hạ xuống cả mét?', 'Why does lengthening by tens of cm drop the midpoint by metres?'),
            back: q('Vì hai đầu dây giữ chặt trên cột, phần dài thêm do nở vì nhiệt dồn hết làm đường cong võng sâu hơn.', 'With both ends fixed on poles, all extra length from thermal expansion deepens the curve.') },
          { id: 'p8vd-r4', front: q('Vì sao thợ điện không kéo dây điện thẳng tắp lúc trưa hè?', 'Why do workers never pull power lines dead straight at summer noon?'),
            back: q('Vì khi đêm lạnh dây co ngắn lại mà không còn độ chùng, dây căng quá dễ đứt hoặc kéo nghiêng cột.', 'Because cold nights shrink the wire with no slack left, risking snapped lines or bent poles.') },
          { id: 'p8vd-r5', front: q('Cần nhớ quy tắc an toàn nào quanh đường dây điện?', 'What safety rule applies around power lines?'),
            back: q('Không thả diều gần dây điện. Dây đứt: đứng xa hơn 10 m, báo người lớn. Có người bị điện giật: đừng lại gần, gọi 115 hoặc 113.', 'Never fly kites near power lines. Downed wire: stay over 10 m away, tell an adult. Shock victim: stay back, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

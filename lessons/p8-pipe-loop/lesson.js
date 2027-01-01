/* Lesson: p8-pipe-loop — Ống nước nóng đang đi thẳng bỗng uốn chữ U: để làm gì? /
 * A straight hot-water pipe suddenly bends into a U: what for?
 * Ý chính vật lí (bài mở rộng phần Sự nở vì nhiệt, KHTN 8):
 * (1) Nước nóng hoặc hơi truyền nhiệt làm thành ống thép tăng nhiệt độ; thép là chất rắn nên nở vì nhiệt và dài thêm.
 * (2) Hai đầu ống gắn chặt vào lò và nhà xưởng; nếu đi thẳng tắp, ống dài thêm sẽ đẩy rất mạnh vào chân neo.
 * (3) Khúc ống uốn chữ U giúp hai đoạn thẳng đẩy vào làm hai cẳng chữ U khép sát lại đôi chút để nhận phần dài ra;
 *     khi tắt lò, ống nguội dần rồi co lại, miệng chữ U mở rộng về vị trí cũ mà đường ống vẫn kín liên tục.
 * (4) Chân neo giữ chặt một điểm, còn con lăn và máng trơn đỡ bụng ống để phần dài thêm trượt về phía chữ U.
 * (5) Số đo thật: mỗi mét ống thép nóng thêm 100 °C dài thêm khoảng 1,2 mm; 100 m ống hơi 265 °C dài thêm khoảng 330 mm;
 *     cùng chiều dài và mức tăng nhiệt, đồng nở vì nhiệt nhiều hơn thép.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Victaulic, tài liệu kĩ thuật 26.02,
 *   assets.victaulic.com/assets/uploads/literature/26.02.pdf [trích]:
 *   mỗi mét ống thép nóng thêm 100 °C dài thêm khoảng 1,2 mm (0,012 mm cho mỗi 1 °C).
 * - Spirax Sarco, Pipe Expansion and Support,
 *   www.spiraxsarco.com/learn-about-steam/steam-distribution/pipe-expansion-and-support?sc_lang=en-GB [trích]:
 *   100 m ống thép dẫn hơi nóng khoảng 265 °C dài thêm cỡ 330 mm so với lúc lắp; dùng chân neo, con lăn và khúc uốn chữ U.
 * - ASHRAE Handbook Fundamentals, Chapter 22,
 *   handbook.ashrae.org/Handbooks/F17/SI/f17_ch22/f17_ch22_si.aspx [trích]:
 *   ống đồng nở vì nhiệt nhiều hơn ống thép ở cùng chiều dài và mức tăng nhiệt độ.
 * - NHS, Burns and scalds,
 *   www.nhs.uk/conditions/burns-and-scalds/ [trích]:
 *   lỡ phỏng xả nước mát 20 phút, kêu người lớn; kết hợp Quyết định 1166/QĐ-TTg (phỏng nặng gọi 115 hoặc 113).
 *
 * Quy ước tính toán: mọi số đo trong câu hỏi, bảng so sánh, trò chơi và nhân vật đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-pipe-loop/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot,
    anchor = D.anchor, roller = D.roller, heat = D.heat, pipePath = D.pipePath;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', PIPE = '#cbd5e1', COPPER = '#fdba74', COPPER_EDGE = '#9a3412', GREY = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m²|m|°C|N|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m²|m|°C|N|min|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchorAlign) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchorAlign });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || ORANGE, w || 4.5); }

  /* ---------- hook figure ---------- */
  var figHook = card(
    lab(200, 26, 'đất trống, vẫn uốn chữ U?', 'empty ground, why a U?', BLUE) +
    pipePath('M34,152 H138 V72 H262 V152 H366', PIPE, LINE, 20) +
    anchor(24, 134, 36) + anchor(354, 134, 36) +
    roller(94, 172) + roller(306, 172) +
    same(200, 128, '?', RED, 36) +
    lab(200, 220, 'nhìn từ trên xuống', 'top-down pipe view', INK),
    256
  );

  /* ---------- chain 1 figures ---------- */
  var figExpand = card(
    lab(200, 26, 'ống thép nóng lên: dài thêm', 'heated steel pipe lengthens', BLUE) +
    rect(40, 68, 220, 20, 'none', '#64748b', 2.4, 4, ' stroke-dasharray="6 4"') +
    lab(330, 86, 'nguội', 'cold', '#64748b') +
    rect(40, 132, 268, 20, PIPE, LINE, 2.4, 4) +
    heat(120, 120) + heat(196, 120) +
    go(264, 172, 314, 172, ORANGE, 4.5) +
    lab(200, 220, 'thép nở vì nhiệt', 'steel expands with heat', ORANGE),
    256
  );

  var figFixed = card(
    lab(200, 26, 'hai đầu bị chặn chặt', 'both ends bolted tight', RED) +
    rect(14, 76, 76, 76, '#fed7aa', ORANGE, 2.4, 6) +
    lab(52, 120, 'lò', 'hot', COPPER_EDGE) +
    rect(296, 76, 94, 76, '#e2e8f0', LINE, 2.4, 6) +
    lab(343, 120, 'xưởng', 'plant', LINE) +
    pipePath('M90,114 Q193,64 296,114', PIPE, LINE, 18) +
    lab(200, 220, 'không chỗ nở: đẩy rất mạnh', 'no room: huge push force', RED),
    256
  );

  var figULoop = card(
    lab(200, 26, 'chữ U nhận phần dài ra', 'U-loop absorbs extra length', GREEN) +
    path('M32,152 H132 V72 H268 V152 H368', GREY, 3, ' stroke-dasharray="6 4"') +
    pipePath('M32,152 H152 V64 H248 V152 H368', PIPE, LINE, 18) +
    go(64, 152, 122, 152, ORANGE, 4.5) +
    go(336, 152, 278, 152, ORANGE, 4.5) +
    lab(200, 220, 'hai cẳng chữ U khép lại', 'the two U-arms close in', INK),
    256
  );

  var figCool = card(
    lab(200, 26, 'tắt lò: ống nguội co lại', 'boiler off: pipe contracts', BLUE) +
    pipePath('M32,150 H136 V72 H264 V150 H368', PIPE, LINE, 18) +
    go(122, 150, 68, 150, BLUE, 4.5) +
    go(278, 150, 332, 150, BLUE, 4.5) +
    lab(200, 220, 'miệng chữ U mở về như cũ', 'U-mouth opens back up', BLUE),
    256
  );

  /* ---------- chain 2 figures (including exact figRealNum geometry) ---------- */
  var figRealNum = card(
    lab(200, 22, 'số đo thật của ống thép', 'real steel pipe figures', BLUE) +
    rect(20, 62, 360, 58, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 86, '1 m (+100 °C): +1,2 mm', '1 m (+100 °C): +1.2 mm', INK) +
    rect(20, 132, 360, 58, '#ffedd5', ORANGE, 2, 10) +
    lab(200, 154, '100 m (265 °C): +330 mm', '100 m (265 °C): +330 mm long', COPPER_EDGE),
    208
  );

  var figRollers = card(
    lab(200, 26, 'chân neo và con lăn', 'anchors and rollers', BLUE) +
    rect(30, 106, 340, 20, PIPE, LINE, 2.4, 4) +
    anchor(36, 98, 36) +
    roller(148, 138) + roller(232, 138) + roller(316, 138) +
    go(118, 86, 294, 86, ORANGE, 4.5) +
    lab(74, 214, 'neo giữ', 'anchor', LINE) +
    lab(254, 214, 'con lăn trượt', 'rollers slide', BLUE),
    256
  );

  var figSealed = card(
    lab(200, 26, 'ống nước nóng phải kín', 'hot pipe must stay sealed', RED) +
    rect(30, 96, 140, 22, PIPE, LINE, 2.4, 4) +
    rect(230, 96, 140, 22, PIPE, LINE, 2.4, 4) +
    path('M192,108 L184,154 M200,110 L200,162 M208,108 L216,154', RED, 3.4, ' stroke-linecap="round"') +
    lab(200, 220, 'cắt hở sẽ phun nước sôi!', 'an open gap sprays water!', RED),
    256
  );

  var figCopper = card(
    lab(200, 26, 'đồng nở nhiều hơn thép', 'copper expands more', ORANGE) +
    rect(34, 72, 216, 22, PIPE, LINE, 2.4, 4) +
    lab(314, 90, 'thép', 'steel', LINE) +
    rect(34, 134, 264, 22, COPPER, COPPER_EDGE, 2.4, 4) +
    lab(346, 152, 'đồng', 'copper', COPPER_EDGE) +
    lab(200, 220, 'cùng độ nóng: đồng dài hơn', 'same heat: copper longer', INK),
    256
  );

  /* ---------- summary figure ---------- */
  var figSummary = card(
    lab(200, 26, 'ba mảnh ghép giữ ống êm', 'three parts keep pipes safe', BLUE) +
    rect(12, 68, 118, 86, '#e2e8f0', LINE, 2.2, 10) +
    lab(71, 118, 'neo', 'anchor', INK) +
    rect(141, 68, 118, 86, '#dbeafe', BLUE, 2.2, 10) +
    lab(200, 118, 'con lăn', 'roller', BLUE) +
    rect(270, 68, 118, 86, '#ffedd5', ORANGE, 2.2, 10) +
    lab(329, 118, 'chữ U', 'U-loop', COPPER_EDGE) +
    lab(200, 220, 'nở tới đâu, chữ U nhận đó', 'expands, slides, bends', GREEN),
    256
  );

  /* ---------- question figures (NO answers leaked, all have ?) ---------- */
  var figC1 = card(
    lab(200, 26, 'vạch sơn cạnh con lăn', 'paint mark by roller', BLUE) +
    rect(28, 68, 250, 20, PIPE, LINE, 2.4, 4) +
    path('M148,66 V90', RED, 5) + roller(148, 100) +
    rect(28, 136, 250, 20, PIPE, LINE, 2.4, 4) +
    path('M194,134 V158', RED, 5) + roller(148, 168) +
    same(340, 124, '?', RED, 36) +
    lab(200, 220, 'trưa dịch 3 cm, tối lùi về', 'shifts 3 cm, returns night', INK),
    256
  );

  var figC2 = card(
    lab(200, 26, 'thử chiều dài cẳng chữ U', 'test U-loop arm length', BLUE) +
    pipePath('M28,148 H76 V108 H134 V148 H172', PIPE, LINE, 12) +
    pipePath('M192,148 H234 V68 H296 V148 H332', PIPE, LINE, 12) +
    same(366, 118, '?', RED, 36) +
    lab(200, 220, 'cách thử nào công bằng?', 'which test is fairest?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'tìm vật cùng cách làm', 'find the matching idea', BLUE) +
    pipePath('M28,148 H108 V72 H202 V148 H282', PIPE, LINE, 18) +
    same(346, 128, '?', RED, 36) +
    lab(200, 220, 'vật nào làm giống ống này?', 'what works like this pipe?', INK),
    256
  );

  var figP2 = card(
    lab(200, 26, 'Phúc: để nước chảy chậm?', 'Phuc: to slow water down?', RED) +
    pipePath('M28,148 H108 V72 H202 V148 H282', PIPE, LINE, 18) +
    same(342, 126, '?', RED, 36) +
    lab(200, 220, 'Phúc nhầm ở chỗ nào?', 'where is Phuc wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'hơi nóng hơn, chữ U cũ', 'hotter steam, old small U', RED) +
    pipePath('M30,148 H122 V92 H196 V148 H286', PIPE, LINE, 18) +
    heat(64, 122) + heat(228, 122) +
    anchor(24, 130, 36) + anchor(270, 130, 36) +
    same(346, 126, '?', RED, 36) +
    lab(200, 220, 'chuyện gì dễ xảy ra?', 'what is likely to happen?', RED),
    256
  );

  /* figP4: numeric — ZERO 96, 288, 80, 864 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    rect(24, 62, 352, 54, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 86, '240 m; mỗi m +1,2 mm', '240 m pipe; each m: +1.2 mm', INK) +
    rect(24, 130, 352, 54, '#ffffff', GREY, 2, 10) +
    lab(200, 154, 'chia đều cho 3 chữ U', 'shared by 3 U-loops', RED) +
    lab(200, 220, 'mỗi khúc nhận ? mm', '? mm per U-loop', INK),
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

  /* figP6: 4 neutral white rows, zero overlap with p4 numbers (240, 1.2, 3, 288, 96, 80, 864) */
  var P6_ROWS = [
    ['A', '300', '34'],
    ['B', '2 600', '5'],
    ['C', '750', '12'],
    ['D', '1 700', '21']
  ];
  var figP6 = card(
    lab(200, 26, 'Kiểu nào hợp cả hai mức?', 'Which fits both limits?', BLUE) +
    lab(54, 76, 'kiểu', 'type', INK) +
    lab(182, 76, 'lực đẩy', 'push', INK) +
    lab(324, 76, 'chỗ đất', 'area', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(10, y0, 380, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-way="' + r[0] + '" data-push="' + r[1].replace(/ /g, '') + '" data-area="' + r[2] + '"') +
        same(54, y0 + 36, r[0], INK, 22) +
        same(182, y0 + 36, r[1] + ' N', BLUE, 22) +
        same(324, y0 + 36, r[2] + ' m²', BLUE, 22);
    }).join(''),
    382
  );

  var figA1 = card(
    lab(200, 26, 'chỉ chân neo số 5 bị nứt', 'only anchor #5 cracked', RED) +
    rect(26, 108, 256, 20, PIPE, LINE, 2.4, 4) +
    rect(36, 94, 38, 48, '#64748b', INK, 2.4, 4) +
    path('M48,100 L60,116 L54,134', RED, 3.2) +
    roller(154, 138) + roller(224, 138) +
    same(342, 124, '?', RED, 36) +
    lab(200, 220, 'nghi gì và kiểm tra sao?', 'suspect and check what?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'chữ U ở giữa hay sát đầu?', 'loop in middle or near end?', BLUE) +
    pipePath('M26,96 H124 V60 H188 V96 H286', PIPE, LINE, 10) +
    pipePath('M26,164 H60 V128 H124 V164 H286', PIPE, LINE, 10) +
    same(346, 128, '?', RED, 36) +
    lab(200, 220, 'thử thế nào mới đúng?', 'how to test fairly?', RED),
    256
  );

  /* figA3: strictly neutral slate/grey/white (NO green, blue, purple, orange, brown) */
  var figA3 = card(
    lab(200, 26, 'ống bọc bạc ngoài hàng rào', 'silver pipe by the fence', INK) +
    rect(24, 98, 258, 28, PIPE, LINE, 2.4, 4) +
    rect(68, 126, 18, 42, '#64748b', LINE, 2, 0) +
    rect(222, 126, 18, 42, '#64748b', LINE, 2, 0) +
    path('M20,168 H292', '#94a3b8', 3) +
    same(344, 126, '?', '#334155', 36) +
    lab(200, 220, 'con xử lí ra sao?', 'how do you respond?', INK),
    256
  );

  var altExpand = q('So sánh ống thép lúc nguội vẽ nét đứt và lúc nóng dài thêm kèm mũi tên cam chỉ chiều dài tăng.',
    'Comparing a cold dashed steel pipe and a longer hot pipe with an orange expansion arrow.');
  var altULoop = q('Đường ống nhìn từ trên xuống: hai đoạn ống thẳng đẩy vào làm hai cẳng chữ U khép sát lại đôi chút.',
    'Top-down pipe view: straight legs push inward so the two U-arms close slightly.');
  var altRollers = q('Chân neo giữ chặt một đầu ống thép, ba con lăn xanh dưới bụng ống đỡ cho ống trượt theo mũi tên cam.',
    'An anchor clamps one pipe end while three blue rollers underneath let the pipe slide along the orange arrow.');
  var altRealNum = q('Số đo thật của ống thép: 1 m nóng thêm 100 độ C dài thêm 1,2 mm; 100 m ống hơi 265 độ C dài thêm 330 mm.',
    'Real steel pipe figures: 1 m heated by 100 C lengthens 1.2 mm; 100 m at 265 C lengthens 330 mm.');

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
    id: 'p8-pipe-loop',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sự nở vì nhiệt. Ống nước nóng đang đi thẳng bỗng uốn chữ U để làm gì?',
      'An extension of Thermal expansion. Why does a straight hot-water pipe suddenly bend into a U-loop?'),
    terms: [
      q('nở vì nhiệt', 'thermal expansion'),
      q('co lại', 'contract'),
      q('dài thêm', 'lengthen'),
      q('nhiệt độ', 'temperature'),
      q('lực đẩy', 'push force'),
      q('truyền nhiệt', 'heat transfer'),
      q('chất rắn', 'solid')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Giải Mã Thế Giới', verified: '2027-01-02', title: q('Cầu, đường ray và đường ống: mỗi thứ chừa chỗ nở một kiểu', 'Bridges, rails and pipes: different ways to handle expansion (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=Fj9-dm0mmGU' },
      { kind: 'video', lang: 'en', source: 'Material Welding', verified: '2027-01-02', title: q('Vì sao đường ống phải uốn chữ U? (tiếng Anh)', 'Why do pipelines make U-turns?'), url: 'https://www.youtube.com/watch?v=aGo9Y-9oOZs' }
    ],
    steps: {
      hook: {
        scenario: q('Đi ngang hàng rào nhà máy, con thấy đường ống bọc bạc dẫn nước nóng đang chạy thẳng tắp bỗng rẽ vuông góc thành khúc chữ U rồi đi thẳng tiếp, dù xung quanh đất trống trơn chẳng có cây hay nhà nào chắn.',
          'Walking past a factory fence, you spot a straight silver-wrapped hot-water pipe suddenly detour into a neat U-loop and continue straight, even though the ground is completely empty.'),
        prompt: q('Theo con, vì sao kỹ sư lại tốn thêm ống để uốn khúc chữ U ngay trên bãi đất trống như vậy?',
          'Why do you think engineers spend extra pipe to build a U-loop over completely empty ground?'),
        figure: {
          svg: figHook,
          alt: q('Đường ống bọc bạc nhìn từ trên xuống đang đi thẳng trên bãi đất trống bỗng uốn khúc chữ U, ở giữa có dấu hỏi đỏ.',
            'Top-down view of a silver-wrapped pipe bending into a U-loop over empty ground, with a red question mark.')
        },
        options: [
          { text: q('Để né cây cối mọc sẵn hoặc chừa lối rộng cho xe chạy bên dưới đường ống', 'To dodge trees or leave a wide driveway for trucks underneath the pipe') },
          { text: q('Để chừa chỗ cho ống dài thêm khi nước nóng làm thành thép nở ra', 'To leave room for the pipe to lengthen when hot water warms the steel') },
          { text: q('Để nước nóng chảy vòng xa hơn cho kịp nguội bớt trước khi vào nhà xưởng', 'To send hot water farther so it cools down before entering the plant') }
        ],
        answer: 1,
        reveal: q('Khúc chữ U dùng để chừa chỗ cho ống dài thêm khi nóng lên. Dù thép rất cứng, một đường ống nước nóng dài hàng trăm mét vẫn nở ra hàng chục xăng-ti-mét. Khúc chữ U gập nhẹ thế nào, và những bộ phận nào đi kèm để ống trượt êm?',
          'The U-loop leaves room for the pipe to lengthen when heated. Steel is rigid, yet a hot-water pipe hundreds of metres long still grows by tens of centimetres. How does the U-loop flex, and what parts help the pipe slide safely?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng ống thép dài 100 m giả sử để con đoán mức dài thêm và nhiệm vụ từng bộ phận trên đường ống. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed 100 m steel pipe so you can predict expansion and identify pipeline parts. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-pipe-loop/lab',
        tasks: [
          { id: 'p8vt-t1', auto: true, text: q('Mở Ống dài thêm ít hơn hay nhiều hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the pipe lengthen less or more? Get 4 cases right on the first guess.') },
          { id: 'p8vt-t2', auto: true, text: q('Mở Bộ phận này lo việc gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What job does this part do? Get 4 cases right on the first guess.') },
          { id: 'p8vt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao ống nước nóng không thể cắt khe hở mà phải uốn khúc chữ U?', 'Answer for yourself, then tick: why must a hot-water pipe use a U-loop instead of an open gap?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ nước nóng đến khúc chữ U', 'From hot water to the U-loop'),
            items: [
              {
                svg: figExpand,
                alt: altExpand,
                text: q('Nước nóng hoặc hơi truyền nhiệt làm thành ống thép tăng nhiệt độ; thép nở vì nhiệt nên ống dài thêm.',
                  'Hot water or steam transfers heat to the steel wall; the solid steel expands and lengthens.')
              },
              {
                svg: figFixed,
                alt: q('Ống thép thẳng bị kẹp chặt giữa lò hơi và nhà xưởng, bị cong lên khi nóng vì không có chỗ dài thêm.',
                  'A straight steel pipe bolted between boiler and plant bows when heated with nowhere to expand.'),
                text: q('Hai đầu ống gắn chặt vào lò và xưởng; nếu đi thẳng tắp, ống dài thêm sẽ đẩy rất mạnh.',
                  'Both ends bolt to the boiler and plant; a straight pipe pushes hard when it cannot lengthen.')
              },
              {
                svg: figULoop,
                alt: altULoop,
                text: q('Nhờ khúc chữ U, hai đoạn ống thẳng đẩy vào làm hai cẳng chữ U khép sát lại đôi chút.',
                  'With a U-loop, the straight legs push inward so the two U-arms close slightly to absorb length.')
              },
              {
                svg: figCool,
                alt: q('Khi tắt lò ống nguội co lại, hai mũi tên xanh chỉ hai đoạn thẳng rút về và miệng chữ U mở rộng như cũ.',
                  'When cooled the pipe contracts, blue arrows show legs pulling back and the U-mouth opening again.'),
                text: q('Khi tắt lò, ống nguội dần rồi co lại; hai cẳng chữ U lại mở rộng về như cũ.',
                  'When the boiler shuts off, the pipe cools and contracts, and the U-arms open back up.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Chữ U để né cây hay né đường đi? Không hẳn. Nhiều bãi đất trống trơn vẫn có chữ U để chừa chỗ cho ống dài ra.',
              'Is the U-loop to dodge trees or roads? No. Pipes still have U-loops across empty ground to absorb lengthening.')
          },
          {
            type: 'check',
            question: mc('p8vt-c1', 'explain',
              q('Giả sử sáng sớm, thợ quét vạch sơn trên ống ngay mép con lăn. Trưa nước nóng chảy, vạch dịch 3 cm về chữ U; tối tắt lò lại lùi về. Vì sao?',
                'Suppose before startup a worker paints a mark on the pipe at a roller edge. At noon with hot water it sits 3 cm toward the U-loop; at night it returns. Why?'),
              [
                [q('Dòng nước chảy mạnh kéo cả đoạn ống trượt theo chiều nước rồi tối dừng lại', 'Fast water drags the whole pipe along and stops pulling when flow ends'),
                  q('Khi tối tắt lò, nước ngừng chảy thì cái gì tự kéo ống lùi ngược lại đúng 3 cm?', 'Once water stops at night, what would pull a heavy steel pipe 3 cm backward?')],
                [q('Ống nóng lên dài thêm, trượt trên con lăn về chữ U; tối nguội co lại về cũ', 'Heated pipe lengthens and slides on the roller toward the U-loop, then cools back'),
                  q('Vạch sơn đi tới lúc nóng và lùi về đúng chỗ cũ lúc nguội cho thấy ống nở ra rồi co lại trên con lăn.', 'The mark moving out when hot and returning when cool shows expansion and contraction on the roller.'), true],
                [q('Nền đất nóng lên nở ra, chở con lăn đi 3 cm buổi trưa rồi tối co về chỗ cũ', 'The ground warms and swells, carrying the roller 3 cm away at noon, then shrinks back at night'),
                  q('Đề nói vạch sơn dịch hay con lăn dịch? Nền đất nóng bằng ống nước nóng không?', 'Which moved in the question, the mark or the roller? Is the ground as hot as the pipe?')],
                [q('Lớp sơn gặp nóng chảy loang tới 3 cm, đêm nguội lại thì tự co gọn về chỗ cũ', 'Warm paint melts and spreads 3 cm at noon, then shrinks back when it cools'),
                  q('Sơn khô trên vỏ ống có tự chảy thành một vạch gọn rồi tự thu về đúng nét cũ vào ban đêm không?', 'Can dried paint flow neatly 3 cm aside and crawl back into its exact original line at night?')]
              ],
              q('Buổi trưa nước nóng làm ống thép nóng lên, nở vì nhiệt và dài thêm nên trượt trên con lăn về phía chữ U 3 cm. Tối tắt lò, ống nguội đi, co lại nên vạch sơn lùi về đúng mép con lăn.',
                'At noon hot water warms the steel pipe so it expands and slides 3 cm toward the U-loop on the roller. At night it cools and contracts back to the roller edge.'),
              {
                svg: figC1,
                alt: q('Vạch sơn đỏ trên ống thép nằm ngay mép con lăn lúc sáng, dịch 3 cm về phía chữ U lúc trưa, bên phải có dấu hỏi đỏ.',
                  'Red paint mark on the steel pipe sits at the roller edge in the morning and shifts 3 cm toward the U-loop at noon, with a red question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Số đo thật, con lăn và vật liệu', 'Real figures, rollers, and metals'),
            items: [
              {
                svg: figRealNum,
                alt: altRealNum,
                text: q('1 m thép nóng thêm 100 °C dài thêm 1,2 mm; 100 m ống hơi 265 °C dài thêm khoảng 330 mm.',
                  '1 m of steel heated +100 °C lengthens 1.2 mm; 100 m of 265 °C steam pipe lengthens about 330 mm.')
              },
              {
                svg: figRollers,
                alt: altRollers,
                text: q('Chân neo giữ chặt một điểm, còn con lăn và máng trơn đỡ cho ống trượt thẳng về phía chữ U.',
                  'Anchors fix one spot while rollers and smooth guides let the pipe slide cleanly toward the U-loop.')
              },
              {
                svg: figSealed,
                alt: q('Đường ống bị cắt hở ở giữa khiến nước sôi phun mạnh ra ngoài.',
                  'A cut gap in a hot-water pipe sprays boiling water outward.'),
                text: q('Ống dẫn nước nóng phải kín nên không cắt khe hở được; khúc chữ U giữ ống kín mà vẫn nở.',
                  'Hot-water pipes must stay sealed so open gaps cannot be cut; a U-loop keeps them sealed.')
              },
              {
                svg: figCopper,
                alt: q('So sánh hai đoạn ống bằng thép và bằng đồng cùng mức nóng: ống đồng dài thêm nhiều hơn ống thép.',
                  'Comparing steel and copper pipes at the same warming: the copper pipe lengthens more than steel.'),
                text: q('Chất rắn khác nhau nở khác nhau: cùng chiều dài và mức tăng nhiệt, ống đồng nở nhiều hơn ống thép.',
                  'Different solids expand differently: for equal length and warming, copper lengthens more than steel.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Thép cứng vậy thì không dài ra được? Sai. Nóng lên thép vẫn nở vì nhiệt, chỉ là mỗi mét nở rất ít nên khó thấy bằng mắt.',
              'Is rigid steel unable to lengthen? No. Heated steel still expands, only slightly per metre so it is hard to spot on short pieces.')
          },
          {
            type: 'check',
            question: mc('p8vt-c2', 'real-world',
              q('Giả sử muốn thử riêng chiều dài cẳng chữ U có làm giảm lực đẩy lên chân neo không. Cách thử nào công bằng nhất?',
                'Suppose you want to test whether U-loop arm length alone lowers anchor push force. Which test is fairest?'),
              [
                [q('Dùng cẳng ngắn với ống thép 80 °C, rồi cẳng dài với ống đồng 140 °C cho rõ', 'Test short arms on steel at 80 °C and long arms on copper at 140 °C'),
                  q('Con đổi luôn cả vật liệu lẫn nhiệt độ thì làm sao biết lực đẩy đổi là do chiều dài cẳng chữ U?', 'If metal and temperature also change, how can you tell U-arm length caused the difference?')],
                [q('Thử một khúc chữ U cẳng dài đúng một lần rồi ước lượng lực đẩy bằng tay', 'Test one long-arm U-loop a single time and estimate force by hand'),
                  q('Chỉ đo một kiểu một lần thì con so sánh với kiểu cẳng ngắn nào để biết lực đẩy có giảm không?', 'Testing only one size once leaves nothing to compare against—how could you tell if force dropped?')],
                [q('Thử 4 cỡ cẳng chữ U, giữ nguyên loại ống, đoạn thẳng và mức nóng, đo 3 lần', 'Test 4 U-arm lengths with same metal, run length, and warming, 3 times each'),
                  q('Chỉ đổi đúng chiều dài cẳng chữ U, giữ nguyên yếu tố khác và lặp 3 lần cho kết quả đáng tin.', 'Varying only U-arm length while holding other factors fixed and repeating 3 times gives a fair result.'), true],
                [q('Giữ một cỡ cẳng chữ U, đổi 4 mức nóng khác nhau, mỗi mức đo lực đẩy 3 lần', 'Keep one U-arm length, try 4 different temperatures, and measure the push force 3 times at each one'),
                  q('Cách này có thay đổi chiều dài cẳng chữ U chỗ nào không?', 'Does this plan change the U-arm length anywhere?')]
              ],
              q('Muốn kiểm tra riêng chiều dài cẳng chữ U, phải giữ nguyên loại ống, chiều dài đoạn thẳng và mức tăng nhiệt độ, chỉ đổi 4 cỡ cẳng chữ U và đo lặp lại 3 lần mỗi kiểu.',
                'To test U-arm length alone, keep pipe metal, straight run, and temperature rise identical, vary 4 U-arm lengths, and measure 3 times each.'),
              {
                svg: figC2,
                alt: q('So sánh khúc chữ U cẳng ngắn và cẳng dài kèm dấu hỏi đỏ hỏi cách thử công bằng.',
                  'Comparing short-arm and long-arm U-loops with a red question mark asking which test is fairest.')
              })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Đừng chạm, đừng leo lên ống bọc bạc: có hơi rất nóng. Lỡ phỏng: xả nước mát 20 phút, kêu người lớn; phỏng nặng gọi 115 hoặc 113.',
              'Do not touch or climb silver-wrapped pipes: they carry scalding steam. For a burn, cool with water 20 min, tell an adult, and call 115 or 113 if severe.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Ba bộ phận phối hợp trên ống nước nóng: chân neo giữ cố định, con lăn cho trượt và khúc chữ U nhận phần dài thêm.',
            'Three parts working on hot pipes: anchor fixes, rollers slide, and U-loop absorbs added length.')
        },
        keyPoints: [
          { svg: figExpand, alt: altExpand, text: q('Ống thép nóng lên sẽ nở vì nhiệt và dài thêm đáng kể.', 'Heated steel pipes expand and lengthen noticeably.') },
          { svg: figULoop, alt: altULoop, text: q('Khúc chữ U gập nhẹ để nhận phần dài ra, giữ ống kín.', 'U-loops bend slightly to absorb length and stay sealed.') },
          { svg: figRollers, alt: altRollers, text: q('Chân neo giữ cố định; con lăn đỡ cho ống trượt nhẹ.', 'Anchors fix points; rollers let the pipe slide smoothly.') },
          { svg: figRealNum, alt: altRealNum, text: q('Mỗi mét thép (+100 °C) nở 1,2 mm; đồng nở hơn thép.', 'Steel grows 1.2 mm per m (+100 °C); copper expands more.') }
        ],
        links: [
          { lesson: 'p8-thermal-expansion', note: q('Chất rắn nóng lên nở ra, nguội đi co lại và mỗi kim loại nở khác nhau giải thích cả khúc chữ U lẫn ống đồng.', 'Solids expanding when heated, contracting when cooled, and differing by metal explain both U-loops and copper pipes.') },
          { lesson: 'p8-heat-transfer', note: q('Nhiệt từ nước nóng hoặc hơi truyền sang làm tăng nhiệt độ thành ống thép, khởi đầu cho quá trình dài thêm.', 'Heat transfer from hot water or steam warms the steel wall and starts the pipe lengthening.') }
        ]
      },
      practice: {
        questions: [
          mc('p8vt-p1', 'connect',
            q('Nối với bài Sự nở vì nhiệt. Tình huống nào dùng cách uốn vòng kín để nhận phần nở vì nhiệt giống khúc chữ U trên ống nước nóng?',
              'Link to Thermal expansion. Which situation uses a continuous bent loop to absorb thermal expansion like a hot-water pipe U-loop?'),
            [
              [q('Dải đồng mềm uốn vòng nối liền hai thanh đồng lớn nóng lên ở trạm điện', 'A flexible copper loop joining two heavy copper bars that heat up in a substation'),
                q('Dải đồng uốn vòng vừa giữ mạch điện nối liền không cắt hở, vừa gập nhẹ khi hai thanh đồng nóng lên dài thêm.', 'The looped copper strip keeps the circuit unbroken while bending slightly as the bars expand.'), true],
              [q('Khe hở cắt rời giữa các ô bê tông sân trường để nền khỏi bị đội lên', 'Open saw-cut gaps left between schoolyard concrete slabs so pavement does not buckle'),
                q('Khe sân trường là chỗ cắt hở rời hẳn hai mảng. Ống nước nóng có cắt hở như vậy được không?', 'Yard joints are open cuts separating slabs. Can a hot-water pipe be cut open like that?')],
              [q('Chiếc lò xo nhỏ trong bút bi để bấm đẩy ngòi bút thò ra thụt vào', 'The tiny spring inside a ballpoint pen that clicks the nib in and out'),
                q('Lò xo bút bi co giãn do lực ngón tay bấm chứ có phải để nhận phần dài thêm do nóng lên không?', 'A pen spring compresses from finger clicks—is it there to absorb heating expansion?')],
              [q('Đoạn khấc gấp của ống hút nhựa giúp em bẻ nghiêng đầu cho dễ uống', 'The bendy pleated section of a drinking straw that tilts the tip for sipping'),
                q('Khấc ống hút để bẻ hướng uống nước mát; nó có sinh ra để nhận phần ống dài thêm khi nóng lên không?', 'A straw pleat tilts the tip for sipping—is it made to take up thermal expansion?')]
            ],
            q('Dải đồng mềm uốn vòng nối hai thanh đồng ở trạm điện vừa giữ đường dẫn điện kín liên tục, vừa gập nhẹ khi thanh đồng nóng lên và dài thêm—giống hệt nguyên lí khúc chữ U trên ống nước nóng.',
              'A flexible copper loop joining substation busbars stays continuously connected while bending as the bars heat and expand—just like a hot-water pipe U-loop.'),
            {
              svg: figP1,
              alt: q('Hai thanh đồng nối với nhau bằng một dải đồng mềm uốn vòng ở giữa, bên phải có dấu hỏi đỏ.',
                'Two copper bars joined by a flexible looped copper strip in the middle, with a red question mark.')
            }),
          mc('p8vt-p2', 'find-error',
            q('Giả sử bạn Phúc nói: “Uốn chữ U là để nước chảy chậm lại, khỏi xô mạnh vô xưởng.” Nhận xét nào chỉ đúng chỗ sai của Phúc?',
              'Suppose Phuc says: “The U-loop is there to slow the water down so it does not slam into the plant.” Which reply spots his error?'),
            [
              [q('Phúc đúng một phần vì chữ U giúp nước ngừng hẳn mỗi khi tắt máy bơm', 'Phuc is partly right because the U-loop stops water whenever the pump turns off'),
                q('Ống uốn chữ U vẫn thông suốt bên trong; nó có tự đóng chặn dòng nước lại được không?', 'A U-loop stays wide open inside; can a bend shut off water flow by itself?')],
              [q('Phúc nhầm vì chữ U chỉ dùng để làm nguội nước nóng trước khi vào xưởng', 'Phuc is wrong because the U-loop only cools hot water before it enters the plant'),
                q('Nhà máy bọc bạc quanh ống để giữ nhiệt chứ đâu muốn làm nguội nước. Chữ U dùng để làm gì?', 'Plants wrap pipes in silver insulation to keep heat in—what is the U-loop really for?')],
              [q('Phúc nhầm vì nước nóng làm ống co ngắn lại nên cần chữ U kéo dài thêm', 'Phuc is wrong because hot water shrinks pipes shorter so a U-loop adds length'),
                q('Chất rắn bằng thép khi gặp nước nóng lên thì co ngắn lại hay nở ra dài thêm?', 'When solid steel heats up, does it shrink shorter or expand longer?')],
              [q('Phúc nhầm: chữ U nhận phần ống dài thêm khi nóng; chỉnh tốc độ chảy dùng van', 'Phuc is wrong: the U-loop absorbs pipe lengthening; valves control flow speed'),
                q('Khúc chữ U để nhận phần thép nở vì nhiệt, còn muốn chỉnh nước chảy nhanh hay chậm thì kỹ sư dùng van.', 'The U-loop absorbs thermal expansion, whereas valves adjust flow speed.'), true]
            ],
            q('Khúc chữ U không dùng để cản nước mà để nhận phần ống thép dài thêm khi nóng lên. Muốn điều chỉnh nước chảy nhanh hay chậm, người ta dùng van trên đường ống.',
              'The U-loop absorbs steel expansion when heated rather than slowing water; engineers use valves to control flow speed.'),
            {
              svg: figP2,
              alt: q('Đoạn ống có khúc chữ U kèm dấu hỏi đỏ hỏi bạn Phúc nhầm ở chỗ nào.',
                'A pipe with a U-loop and a red question mark asking where Phuc is wrong.')
            }),
          mc('p8vt-p3', 'what-if',
            q('Giả sử nhà máy đổi sang chạy hơi nóng hơn hẳn trước kia nhưng vẫn giữ nguyên khúc chữ U nhỏ cũ. Chuyện gì dễ xảy ra?',
              'Suppose a factory switches to much hotter steam while keeping its old small U-loop. What is likely to happen?'),
            [
              [q('Ống co ngắn lại nhiều hơn nên hai cẳng chữ U kéo rộng và chân neo nhẹ tải', 'The pipe shrinks shorter so the U-arms widen and anchor force drops'),
                q('Hơi nóng hơn làm nhiệt độ ống tăng cao hơn. Ống thép nóng hơn sẽ co ngắn hay dài thêm nhiều hơn?', 'Hotter steam raises pipe temperature further. Does hotter steel shrink or lengthen more?')],
              [q('Ống dài thêm nhiều hơn, chữ U gập mạnh hơn và lực đẩy neo tăng, cần tính lại', 'Pipe lengthens more, U-arms bend harder, anchor force rises, so recalculate loop'),
                q('Nhiệt độ tăng cao làm ống dài thêm nhiều hơn; chữ U cũ quá nhỏ sẽ chịu gập quá mức và đẩy mạnh chân neo.', 'Hotter steam increases lengthening; an undersized U-loop over-bends and pushes harder on anchors.'), true],
              [q('Chiều dài ống không đổi vì cùng ống thép thì nóng mấy cũng nở y hệt nhau', 'Pipe length stays unchanged because steel expands identically at any temperature'),
                q('Con nhớ lại phòng thử: ống thép ở 180 °C dài thêm giống hay nhiều hơn ống ở 120 °C?', 'Recall the lab: did a steel pipe at 180 °C lengthen the same as or more than at 120 °C?')],
              [q('Ống vẫn dài thêm như trước, vì khúc chữ U nhỏ giữ chặt không cho ống nở nhiều hơn', 'The pipe lengthens the same as before, because the small U-loop holds it and stops extra growth'),
                q('Chữ U có giữ được thép nóng khỏi nở không, hay thép vẫn nở rồi đẩy vào chỗ khác?', 'Can a U-loop stop hot steel expanding, or does the steel still grow and push somewhere?')]
            ],
            q('Hơi nóng hơn hẳn làm ống thép dài thêm nhiều hơn. Giữ nguyên khúc chữ U nhỏ cũ khiến hai cẳng bị gập mạnh hơn và lực đẩy lên chân neo tăng cao, nên kỹ sư phải tính lại cỡ chữ U.',
              'Much hotter steam makes the pipe lengthen further. Keeping the old small U-loop bends its arms harder and raises anchor force, so the loop must be recalculated.'),
            {
              svg: figP3,
              alt: q('Ống thép có vạch sóng nhiệt đỏ dẫn hơi nóng hơn hẳn qua khúc chữ U nhỏ cũ kèm dấu hỏi đỏ.',
                'Steel pipe with red heat waves carrying hotter steam through an old small U-loop, with a red question mark.')
            }),
          {
            id: 'p8vt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ống thép dài 240 m nóng lên, mỗi mét dài thêm 1,2 mm. Toàn bộ phần dài thêm chia đều cho 3 khúc chữ U. Mỗi khúc chữ U nhận bao nhiêu mm?',
              'Suppose a 240 m steel pipe heats up, lengthening 1.2 mm per metre. The total lengthening is shared equally by 3 U-loops. How many mm does each U-loop absorb?'),
            figure: {
              svg: figP4,
              alt: q('Dữ liệu giả sử: ống dài 240 m, mỗi mét dài thêm 1,2 mm, chia đều 3 khúc chữ U, hỏi mỗi khúc nhận bao nhiêu mm.',
                'Assumed data: 240 m pipe, +1.2 mm per metre, shared across 3 U-loops, asking mm per U-loop.')
            },
            answer: 96, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 288, feedback: q('Con số này là của cả đường ống hay của một khúc chữ U?', 'Is this number for the whole pipe or for one U-loop?') },
              { value: 80, feedback: q('Con số này đang là mét ống hay mi-li-mét dài thêm?', 'Is this number metres of pipe or millimetres of growth?') },
              { value: 864, feedback: q('Một khúc chữ U có thể nhận nhiều hơn phần dài thêm của cả ống không?', 'Can one U-loop take up more than the whole pipe has grown?') }
            ],
            wrongFeedback: q('Cả đường ống dài thêm bao nhiêu? Rồi mấy khúc chữ U cùng nhận phần đó?', 'How much does the whole pipe grow? Then how many U-loops share that growth?'),
            hint: q('Đề cho mức dài thêm của một mét. Ống này có bao nhiêu mét, và có mấy khúc chữ U?', 'The question gives the growth of one metre. How many metres is this pipe, and how many U-loops are there?'),
            explain: q('Cả đường ống dài thêm 240 · 1,2 = 288 mm. Chia đều cho 3 khúc chữ U nên mỗi khúc nhận 288 / 3 = 96 mm.',
              'Total lengthening is 240 · 1.2 = 288 mm. Shared equally by 3 U-loops, each absorbs 288 / 3 = 96 mm.')
          },
          {
            id: 'p8vt-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp 5 sự việc trên đường ống nước nóng theo đúng thứ tự từ lúc mở van đến lúc tắt lò.',
              'Put these 5 events on a hot-water pipeline in the right order from opening the valve to shutting off the boiler.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Mở van, nước nóng chạy vô ống', 'Open valve, hot water enters the pipe') },
              { text: q('Thành ống nóng lên', 'The pipe wall warms up') },
              { text: q('Hai đoạn ống thẳng dài ra, trượt trên con lăn', 'Both straight runs lengthen and slide on rollers') },
              { text: q('Miệng chữ U hẹp lại', 'The U-loop mouth narrows slightly') },
              { text: q('Tắt lò, ống nguội, miệng chữ U rộng về như cũ', 'Boiler off, pipe cools, U-mouth opens back') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Với mỗi bước, con hỏi: việc nào là nguyên nhân trực tiếp dẫn tới việc ngay sau nó?', 'For each step, ask: which event directly causes the next one?'),
            explain: q('Mở van cho nước nóng chạy vô ống làm thành ống nóng lên; hai đoạn thẳng dài ra trượt trên con lăn khiến miệng chữ U hẹp lại; cuối cùng tắt lò, ống nguội nên miệng chữ U rộng về như cũ.',
              'Opening the valve brings hot water in to warm the wall; straight runs lengthen on rollers so the U-mouth narrows; finally shutdown cools the pipe so the U-mouth opens back.')
          },
          mc('p8vt-p6', 'real-world',
            q('Bảng ghi 4 kiểu khúc uốn giả sử (lực đẩy 300 tới 2 600 N; chỗ đất 5 tới 34 m²). Cần lực đẩy không quá 1 000 N và chỗ đất không quá 15 m². Chọn kiểu nào?',
              'The table lists 4 assumed loop designs (push 300 to 2,600 N; area 5 to 34 m²). You need push at most 1,000 N and area at most 15 m². Which design fits?'),
            [
              [q('Kiểu A vì lực đẩy 300 N nhỏ nhất bảng, dù tốn 34 m² đất', 'Design A, because its 300 N push is the lowest, even though it takes 34 m²'),
                q('Kiểu A đẩy nhẹ nhất, còn cột chỗ đất thì sao?', 'Design A pushes the least, but what does the area column say?')],
              [q('Kiểu B vì tốn ít đất nhất (5 m²) với lực đẩy 2 600 N', 'Design B with smallest area 5 m² and 2,600 N push'),
                q('Kiểu B gọn nhất, còn cột lực đẩy thì sao?', 'Design B is the smallest, but what does the push column say?')],
              [q('Kiểu C vì lực đẩy 750 N và chỗ đất 12 m², đạt cả hai mức', 'Design C with 750 N push and 12 m² area, meeting both limits'),
                q('Lực đẩy 750 N là dưới mức 1 000 N; chỗ đất 12 m² là dưới mức 15 m².', 'A push of 750 N is below the 1,000 N limit, and 12 m² is below the 15 m² limit.'), true],
              [q('Kiểu D vì lực đẩy 1 700 N và chỗ đất 21 m² nằm khoảng giữa', 'Design D with 1,700 N push and 21 m² area in the middle'),
                q('Con đặt từng số của kiểu D cạnh mức cần, số nào đạt?', 'Put each number for Design D beside its limit. Which one passes?')]
            ],
            q('Kiểu A chiếm 34 m², quá mức 15 m². Kiểu B đẩy 2 600 N, quá mức 1 000 N; kiểu D vượt cả hai mức. Chỉ kiểu C hợp cả hai.', 'Design A takes 34 m², over the 15 m² limit. Design B pushes 2,600 N, over 1,000 N; Design D is over both. Only Design C fits both.'),
            {
              svg: figP6,
              alt: q('Bảng bốn kiểu khúc uốn giả sử: A 300 N, 34 m²; B 2 600 N, 5 m²; C 750 N, 12 m²; D 1 700 N, 21 m².',
                'Table of four assumed loop designs: A 300 N, 34 m²; B 2,600 N, 5 m²; C 750 N, 12 m²; D 1,700 N, 21 m².')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống kiểm tra chân neo, thiết kế thí nghiệm và giữ an toàn quanh đường ống ngoài đời. Mọi số liệu và nhân vật đều là giả sử.',
          'Three real-world situations on inspecting anchors, designing a fair test, and staying safe near pipes. All numbers and characters are made up.'),
        questions: [
          mc('p8vt-a1', 'real-world',
            q('Giả sử chỉ chân neo số 5 bị nứt bê tông dù nước nóng như mọi chỗ. Tháng trước sơn khô kẹt mấy con lăn gần đó. Hướng nghi và kiểm tra nào đúng?',
              'Suppose only anchor #5 cracked despite identical water and weather. Last month dried fresh paint jammed nearby rollers. Which check makes the most sense?'),
            [
              [q('Nghi con lăn kẹt chặn ống trượt về chữ U; đánh dấu đo trượt, chờ nguội vệ sinh rồi đo lại', 'Suspect jammed rollers block sliding to U-loop; mark travel, clean once cool, re-measure'),
                q('Con lăn kẹt giải thích được vì sao chỉ neo 5 nứt; đo trước và sau khi làm sạch sẽ cho biết nghi vậy có đúng không.', 'Jammed rollers explain why only anchor #5 cracked; measuring before and after cleaning tests that idea.'), true],
              [q('Nghi bê tông neo 5 trộn dở: lấy mẫu ở neo 5 và neo 4, đem nén thử trong phòng thí nghiệm rồi so hai số', 'Suspect poor concrete in anchor #5: take samples from anchors #5 and #4, crush both in a lab and compare'),
                q('Trước tháng vừa rồi neo 5 có nứt không? Có gì mới xảy ra gần đó?', 'Was anchor #5 cracked before last month? What new thing happened near it?')],
              [q('Nghi đất dưới neo 5 bị lún: đóng cọc mốc bên cạnh rồi đo độ cao của neo mỗi tuần, trong 2 tháng liền', 'Suspect sinking soil under anchor #5: drive a marker stake beside it and measure its height weekly for 2 months'),
                q('Đề có chi tiết nào nói đất lún không? Chi tiết nào là mới?', 'Does anything in the question point to sinking soil? Which detail is new?')],
              [q('Nghi chữ U kế bên quá nhỏ: đo bề rộng miệng chữ U lúc nóng, lúc nguội rồi so với bản vẽ', 'Suspect the next U-loop is too small: measure its mouth hot and cold, then compare with the drawing'),
                q('Chữ U đó có đổi gì so với trước không? Sao tới giờ neo mới nứt?', 'Has that U-loop changed? Why would the anchor crack only now?')]
            ],
            q('Sơn khô làm kẹt mấy con lăn khiến ống không trượt về phía chữ U được mà dồn lực đẩy vào chân neo số 5. Cần đánh dấu đo độ trượt đối chiếu với chỗ khác, chờ ống nguội mới vệ sinh con lăn rồi đo lại.',
              'Dried paint jammed rollers so the pipe could not slide toward the U-loop and pushed hard on anchor #5. Mark and compare pipe movement, wait for cool-down, clean the rollers, and re-measure.'),
            {
              svg: figA1,
              alt: q('Chân neo bê tông số 5 có vết nứt đỏ cạnh hai con lăn xanh dưới ống thép và dấu hỏi đỏ bên phải.',
                'Concrete anchor #5 with a red crack next to two blue rollers under the steel pipe and a red question mark.')
            }),
          mc('p8vt-a2', 'real-world',
            q('Giả sử muốn thử xem đặt chữ U ở giữa đoạn ống hay đặt sát một đầu cho lực đẩy vào chân neo nhỏ hơn. Thiết kế nào công bằng?',
              'Suppose you want to test whether placing a U-loop in the middle or near one end gives smaller anchor force. Which design is fair?'),
            [
              [q('Dùng một mô hình chữ U ở giữa bằng đồng, một mô hình sát đầu bằng thép rồi so lực', 'Compare one copper model with a centred loop against one steel model near an end'),
                q('Đồng và thép nở khác nhau; đổi luôn chất liệu thì có kết luận riêng về vị trí chữ U được không?', 'Copper and steel expand differently; if metal changes too, can you judge loop position alone?')],
              [q('Làm khúc chữ U ở giữa to gấp đôi khúc sát đầu để số đo lực hai bên chênh thật rõ', 'Make the centred U-loop twice as large as the end loop so forces differ clearly'),
                q('Nếu đổi luôn cỡ chữ U, lực đo được khác nhau là do vị trí hay do cỡ chữ U to hơn?', 'If loop size changes too, how do you know whether position or larger size caused the difference?')],
              [q('Chỉ làm một mô hình đặt chữ U ở giữa, đo lực một lần rồi đoán kết quả kiểu còn lại', 'Build only one model with the loop in the middle, measure its force once, and then guess the near-end result'),
                q('Không làm mô hình đặt sát đầu và không đo lặp lại thì con dựa vào số liệu nào để so sánh?', 'Without testing the near-end layout or repeating measurements, what data can you compare?')],
              [q('Dùng 6 mô hình giống hệt: 3 giữa, 3 sát đầu, cùng cỡ chữ U và mức nóng, đo lực kế', 'Use 6 identical models: 3 middle, 3 near end, same loop size and heat, measured by dynamometer'),
                q('Giữ giống hệt ống, cỡ chữ U, mức làm nóng và lặp 3 mẫu mỗi nhóm giúp so sánh vị trí rất công bằng.', 'Keeping pipe, loop size, and heating identical across 3 models per group cleanly isolates loop position.'), true]
            ],
            q('Thiết kế công bằng cần 6 mô hình ống giống hệt nhau: 3 cái đặt chữ U ở giữa, 3 cái đặt sát đầu, cùng cỡ chữ U và cùng mức làm nóng, đo lực đẩy bằng lực kế.',
              'A fair test uses 6 identical pipe models—3 centred, 3 near one end—with the same loop size and heating, measuring push force with a dynamometer.'),
            {
              svg: figA2,
              alt: q('Hai mô hình ống có khúc chữ U đặt ở giữa và đặt sát một đầu kèm dấu hỏi đỏ.',
                'Two pipe models with a U-loop in the middle versus near one end, with a red question mark.')
            }),
          {
            id: 'p8vt-a3', type: 'open', kind: 'explain',
            prompt: q('Lúc chờ xe buýt ngoài hàng rào nhà máy, em nhỏ đòi leo lên ống bọc bạc thấp đi thăng bằng vì nói “bên ngoài sờ mát mà”. Con giải thích và xử lí ra sao?',
              'Waiting for the bus outside a factory fence, a younger child wants to walk on a low silver-wrapped pipe, saying “it feels cool outside.” How do you explain and respond?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám đường ống bọc bạc đặt thấp dọc hàng rào kèm dấu hỏi xám bên phải.',
                'Neutral grey drawing of a low silver-wrapped pipe along a fence with a grey question mark.')
            },
            points: [
              q('Bên trong có hơi rất nóng; chỗ hở lớp bọc gây phỏng nặng và rất dễ trượt té.', 'Inside holds very hot steam; gaps in wrapping cause severe burns and easy falls.'),
              q('Nắm tay kéo em nhỏ lùi ra xa đường ống ngay, không chạm và không leo lên ống.', 'Hold the child’s hand and step away at once, without touching or climbing it.'),
              q('Báo người lớn hoặc bảo vệ gần đó nếu thấy ống hở bọc hay trẻ hay lại gần.', 'Tell a nearby adult or guard if the wrap looks open or kids approach it.')
            ],
            model: q('Mình nắm tay em kéo lùi ra xa ngay rồi nói: lớp bọc bạc ngoài có thể mát, nhưng bên trong là hơi rất nóng; chỗ nào hở là phỏng nặng. Ống tròn còn trơn, dễ té. Hai đứa mình đi báo người lớn gần đó.', 'I hold the child’s hand and step back at once, then say: the silver cover may feel cool, but inside is very hot steam, and any gap can burn badly. A round pipe is slippery too. We go and tell a nearby adult.'),
            explain: q('Ống bọc bạc có thể chứa hơi rất nóng bên trong; luôn nắm tay kéo em nhỏ tránh xa, giải thích nguy cơ phỏng và trượt té, rồi báo người lớn.',
              'Silver-wrapped pipes can hold scalding steam; hold the child’s hand to move away, explain burn and fall risks, and tell an adult.')
          }
        ],
        mission: q('Cắt hai dải giấy bìa rộng 2 cm: Dải 1 thẳng dài 24 cm; Dải 2 dài 34 cm, gấp khúc chữ U cao 5 cm ở giữa cho hai đầu cũng cách nhau 24 cm. Dán mỗi đầu vào một cuốn sách dày rồi đẩy một cuốn sách vô 1 cm; làm mỗi dải 3 lần, vẽ lại hình. Viết 2 câu: dải nào phồng lung tung, dải nào chỉ gập ở chữ U, và khúc chữ U giúp ống nước nóng chỗ nào.',
          'Cut two 2 cm cardstock strips: Strip 1 straight (24 cm); Strip 2 (34 cm) folded into a 5 cm U-loop in the middle so its ends sit 24 cm apart. Tape each end to a thick book and push one book inward 1 cm; repeat 3 times per strip and sketch both. Write 2 sentences: which buckles wildly, which folds neatly at the U-loop, and how the U-loop helps a hot-water pipe.')
      },
      review: {
        cards: [
          {
            id: 'p8vt-r1',
            front: q('Vì sao ống thép dẫn nước nóng lại dài thêm?', 'Why does a hot-water steel pipe lengthen?'),
            back: q('Nước nóng truyền nhiệt làm thành ống thép tăng nhiệt độ; thép là chất rắn nên nở vì nhiệt và dài thêm.', 'Hot water transfers heat to warm the steel wall; as a solid, steel expands and lengthens.')
          },
          {
            id: 'p8vt-r2',
            front: q('Khúc chữ U làm gì khi ống nóng lên và khi nguội đi?', 'What does the U-loop do when the pipe heats and cools?'),
            back: q('Khi nóng, hai cẳng chữ U khép sát lại đôi chút để nhận phần dài ra; khi nguội, ống co lại và chữ U mở về như cũ.', 'When hot, the U-arms close slightly to take added length; when cool, the pipe contracts and the U opens back.')
          },
          {
            id: 'p8vt-r3',
            front: q('Chân neo và con lăn khác nhau ở việc gì?', 'How do anchors and rollers differ?'),
            back: q('Chân neo giữ chặt ống tại một điểm; con lăn và máng trơn đỡ bụng ống để ống trượt nhẹ về phía chữ U.', 'Anchors fix the pipe at one spot; rollers and smooth guides let it slide toward the U-loop.')
          },
          {
            id: 'p8vt-r4',
            front: q('Ống thép nóng thêm 100 °C nở cỡ bao nhiêu, và so với ống đồng ra sao?', 'About how much does steel expand over +100 °C, and how does copper compare?'),
            back: q('Mỗi mét thép dài thêm khoảng 1,2 mm; 100 m ống hơi 265 °C dài thêm khoảng 330 mm. Cùng mức nóng, đồng nở nhiều hơn thép.', 'Steel grows about 1.2 mm per m; 100 m at 265 °C grows about 330 mm. Copper expands more than steel.')
          },
          {
            id: 'p8vt-r5',
            front: q('Gặp ống bọc bạc ngoài đường hay nhà máy cần nhớ quy tắc an toàn nào?', 'What safety rule applies around silver-wrapped pipes?'),
            back: q('Đừng chạm, đừng leo lên ống bọc bạc: có hơi rất nóng. Lỡ phỏng: xả nước mát 20 phút, kêu người lớn; phỏng nặng gọi 115 hoặc 113.', 'Do not touch or climb silver-wrapped pipes: they carry scalding steam. For a burn, cool with water 20 min, tell an adult, and call 115 or 113 if severe.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

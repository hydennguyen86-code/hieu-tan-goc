/*
 * Lesson: c8-green-garlic — Tỏi ngâm giấm: sao đang trắng lại hoá xanh? /
 * Pickled garlic: why does white garlic turn green?
 * Bài mở rộng phần Phản ứng hoá học, Acid và Nồng độ dung dịch (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-tx-why: c8tx-c1 c8tx-p1 c8tx-p2 c8tx-p3 c8tx-a1
 * - c8-tx-act: c8tx-c2 c8tx-p4 c8tx-p5 c8tx-p6 c8tx-a2 c8tx-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Bai và cộng sự, 2005, https://doi.org/10.1021/jf051211w [tóm tắt]:
 *   tỏi đã cất lâu ngâm dung dịch acetic acid 5%, hai ngày sau hoá xanh; chất màu vàng và chất màu lam
 *   cộng lại thành xanh lá; cần cả enzyme lẫn acetic acid; từ ngày 4 tới ngày 25 hai chất màu cùng tăng.
 * - Bai và cộng sự, 2006, https://doi.org/10.1021/jf061628h [tóm tắt]:
 *   acetic acid làm hư màng ngăn trong tế bào tỏi nên các chất gặp nhau; citric acid và malic acid không làm xanh.
 * - Li và cộng sự, 2008, https://pubs.acs.org/doi/10.1021/jf072470j [tóm tắt]:
 *   tỏi cất dưới 10 °C thì dễ xanh, cất trên 20 °C thì không.
 * - DeCagna, luận văn Đại học Kansas State, 2013, https://hdl.handle.net/2097/15517 [tóm tắt]:
 *   trụng 100 °C trong 5 phút làm enzyme mất tác dụng.
 * - The Chemistry Behind, https://www.youtube.com/watch?v=jhwCYhJLB4A [đọc trọn lời thoại, tiếng Anh]:
 *   từng bước từ tế bào vỡ tới chất màu; lam với vàng thành xanh; màu không cho biết còn tốt hay hư.
 * - Lượn Lờ Phố, https://www.youtube.com/watch?v=f5EYmO3_tLk [đọc trọn lời thoại, tiếng Việt]:
 *   tỏi ngâm giấm đổi xanh là biến đổi tự nhiên; dặn không nếm thử để kiểm tra (bài theo cơ chế của Bai).
 *
 * Quy ước số liệu: mốc 25 °C và 4 ngày ở trò 1 cùng các số liệu trong câu c1, c2, p1, p3, p4, p6, a1, a2
 * đều là số liệu giả sử cho học sinh luyện tập (ghi rõ trên màn hình). Hình SVG, câu hỏi và trò chơi
 * tự biên soạn mới, không dùng lại hay chuyển thể tài nguyên bên thứ ba.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-green-garlic/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, clove = D.clove, jar = D.jar, garlicCell = D.garlicCell;

  var INK = '#0f172a', JAR = '#334155', SLATE = '#64748b',
    VINEGAR = '#fef9c3', VINEGAR_LINE = '#ca8a04',
    GREEN_CLOVE = '#34d399', GREEN_STROKE = '#047857',
    PURPLE = '#7c3aed', ORANGE = '#ea580c',
    BLUE = '#2563eb', YELLOW = '#ca8a04',
    RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|g|ngày|hôm|phút|tép|hũ|li|câu|lần|giờ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|g|days?|min|minutes?|cloves?|jars?|cups?|cases?|times?|hours?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    jar(30, 56, 74, 92, { cloves: [[0.34, 0.62, 0.48], [0.66, 0.62, 0.48]] }) +
    go(110, 100, 134, 100, VINEGAR_LINE, 4) +
    jar(140, 56, 74, 92, { cloves: [[0.34, 0.62, 0.48, 'green'], [0.66, 0.62, 0.48, 'green']] }) +
    go(236, 92, 260, 92, GREEN_STROKE, 5) +
    rect(266, 30, 116, 126, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(324, 108, '?', RED, 40) +
    lab(122, 202, 'trắng hoá xanh', 'white turns green', GREEN) +
    lab(324, 202, 'vì sao?', 'why?', RED),
    238
  );

  /* ---------- learning chain 1: cell compartments -> open & react -> blue + yellow = green ---------- */
  var figCell = card(
    rect(16, 18, 182, 146, '#f8fafc', SLATE, 1.5, 10) +
    garlicCell(44, 40, 126, 100, false) +
    dot(212, 66, 6, PURPLE) + lab(314, 72, 'lưu huỳnh', 'sulfur', PURPLE) +
    dot(212, 116, 6, ORANGE) + lab(314, 122, 'chất enzyme', 'enzyme', ORANGE) +
    lab(200, 204, 'hai chất ở hai ngăn riêng', 'two groups kept apart', BLUE),
    244
  );

  var figOpenCell = card(
    rect(16, 18, 368, 146, '#f8fafc', SLATE, 1.5, 10) +
    garlicCell(42, 42, 116, 98, true) +
    go(168, 90, 214, 90, AMBER, 4.5) +
    rect(224, 42, 134, 98, '#fefce8', VINEGAR_LINE, 1.8, 10) +
    dot(266, 76, 8, PURPLE) + dot(314, 76, 8, ORANGE) +
    dot(290, 112, 8, BLUE) + dot(322, 112, 8, YELLOW) +
    lab(200, 204, 'ngăn hở: gặp nhau phản ứng', 'wall opens: they react', AMBER),
    244
  );

  var figMixColor = card(
    rect(16, 18, 368, 146, '#f8fafc', SLATE, 1.5, 10) +
    dot(76, 86, 26, BLUE) +
    same(130, 94, '+', INK, 30) +
    dot(184, 86, 26, YELLOW) +
    go(224, 86, 262, 86, SLATE, 4.5) +
    clove(322, 88, 2.2, 'green') +
    lab(200, 204, 'lam + vàng ra xanh lá', 'blue + yellow = green', GREEN),
    244
  );

  /* ---------- learning chain 2: real study numbers (exact required geometry) ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo từ nghiên cứu', 'Lab study numbers', BLUE) +
    rect(18, 62, 364, 58, '#e0f2fe', BLUE, 2, 10) +
    lab(200, 86, 'Giấm 5%: 2 ngày xanh', '5% acid: green in 2 d', BLUE) +
    rect(18, 132, 364, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Ngày 4–25: màu vẫn tăng', 'Days 4–25: colours rise', AMBER),
    208
  );

  /* ---------- summary figure ---------- */
  var figSummary = card(
    rect(16, 18, 168, 106, '#f8fafc', SLATE, 1.6, 10) +
    garlicCell(48, 34, 104, 74, true) +
    rect(216, 18, 168, 106, '#f8fafc', SLATE, 1.6, 10) +
    dot(252, 70, 14, BLUE) + dot(288, 70, 14, YELLOW) +
    clove(344, 72, 1.4, 'green') +
    path('M200,140 V260', '#cbd5e1', 2) +
    lab(100, 170, 'ngăn bị hở', 'walls open', BLUE) +
    lab(300, 170, 'lam + vàng', 'blue + yellow', AMBER) +
    lab(100, 228, 'sinh chất mới', 'new pigments', GREEN) +
    lab(300, 228, 'không nếm', 'never taste', RED),
    270
  );

  /* ---------- question figures (neutral, single ?, zero answers) ---------- */
  var figC1 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    jar(30, 56, 78, 92, { liquid: VINEGAR, cloves: [[0.35, 0.64, 0.48, 'green'], [0.66, 0.64, 0.48, 'green']] }) +
    jar(136, 56, 78, 92, { liquid: '#e0f2fe', liqLine: '#0284c7', cloves: [[0.35, 0.64, 0.48], [0.66, 0.64, 0.48]] }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'giấm xanh, nước trắng: sao?', 'vinegar green, water not?', BLUE),
    244
  );

  var figC2 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    rect(28, 42, 82, 104, '#e0f2fe', '#0284c7', 1.8, 8) +
    clove(54, 96, 0.72) + clove(84, 96, 0.72) +
    rect(134, 42, 82, 104, '#ffedd5', ORANGE, 1.8, 8) +
    clove(160, 96, 0.72) + clove(190, 96, 0.72) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'thử cất lạnh: cách nào?', 'test cold storage: how?', BLUE),
    244
  );

  var figP1 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    path('M28,128 Q74,142 120,128', JAR, 2.4) +
    clove(60, 104, 0.8, 'green') + clove(90, 104, 0.8, 'green') +
    path('M128,128 Q174,142 220,128', JAR, 2.4) +
    clove(160, 104, 0.8, 'green') + clove(190, 104, 0.8, 'green') +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'đĩa nào có phản ứng?', 'which plate had reaction?', BLUE),
    244
  );

  var figP2 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    jar(72, 48, 96, 100, { liquid: VINEGAR, cloves: [[0.35, 0.62, 0.52, 'green'], [0.67, 0.62, 0.52, 'green']] }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'giấm có sẵn màu xanh?', 'vinegar holds green dye?', RED),
    244
  );

  var figP3 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    rect(34, 72, 108, 72, '#fee2e2', RED, 2, 8) +
    clove(68, 110, 0.66) + clove(108, 110, 0.66) +
    path('M66,62 Q70,50 66,40 M90,62 Q94,50 90,40 M114,62 Q118,50 114,40', RED, 2.2) +
    go(148, 104, 170, 104, SLATE, 3.6) +
    jar(174, 62, 48, 82, { cloves: [[0.5, 0.64, 0.42]] }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'trụng nước sôi: sao?', 'blanched in boiling: then?', RED),
    244
  );

  /* figP4: 4 data tiles + ?, zero answer/intermediates (20, 100, 300, 80) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 40, 'giấm đậm 20%', 'strong 20%', AMBER) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 40, 'cần 400 g', 'need 400 g', BLUE) +
    rect(8, 88, 186, 64, '#f8fafc', JAR, 2, 10, ' class="p4-tile"') +
    lab(101, 114, 'đạt mức 5%', 'target 5%', INK) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile" stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cần mấy g giấm đậm?', 'how many g strong acid?', RED),
    236
  );

  /* figP5: ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, JAR, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6: 4 jars table, neutral white rows */
  var figP6 = (function () {
    var rows = [
      ['A', '6', '30'],
      ['B', '1', '4'],
      ['C', '5', '5'],
      ['D', '2', '20']
    ];
    var s = lab(64, 28, 'Hũ', 'Jar', INK) +
      lab(196, 28, 'Giấm (%)', 'Acid (%)', BLUE) +
      lab(326, 28, 'Cất (°C)', 'Stored (°C)', AMBER) +
      path('M8,58 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 64 + 58 * i;
      s += rect(8, y0, 384, 52, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-jar="' + r[0] + '" data-pct="' + r[1] + '" data-temp="' + r[2] + '"') +
        same(64, y0 + 34, r[0], INK) +
        same(196, y0 + 34, r[1], INK) +
        same(326, y0 + 34, r[2], INK);
    });
    return card(s + lab(200, 330, 'hũ nào dễ xanh nhất?', 'which jar turns greenest?', BLUE), 368);
  })();

  var figA1 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    jar(30, 56, 78, 92, { liquid: VINEGAR, cloves: [[0.35, 0.64, 0.48, 'green'], [0.66, 0.64, 0.48, 'green']] }) +
    jar(136, 56, 78, 92, { liquid: '#e0f2fe', liqLine: '#0284c7', cloves: [[0.35, 0.64, 0.48], [0.66, 0.64, 0.48]] }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'hũ phải không xanh: sao?', 'right jar stays white?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    jar(30, 56, 78, 92, { cloves: [[0.38, 0.64, 0.5], [0.66, 0.64, 0.5]] }) +
    jar(136, 56, 78, 92, { cloves: [[0.34, 0.56, 0.34], [0.64, 0.56, 0.34], [0.46, 0.78, 0.34], [0.7, 0.78, 0.34]] }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'cắt lát xanh sớm hơn?', 'slices turn green sooner?', BLUE),
    244
  );

  /* figA3: neutral box only (no answer cues, no green/blue/orange/red cue) */
  var figA3 = card(
    rect(16, 26, 214, 130, '#f8fafc', SLATE, 2, 12) +
    lab(123, 66, 'hũ tỏi lạ', 'unknown jar', INK) +
    lab(123, 120, 'bốc nếm thử?', 'taste to check?', INK) +
    rect(246, 32, 136, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', SLATE, 38) +
    lab(200, 204, 'em nhỏ định nếm: nói sao?', 'child asks to taste: say?', INK),
    244
  );

  var altCell = q('Tế bào tỏi vẽ dạng ô vuông có hai ngăn riêng biệt: một ngăn chứa chấm tím và một ngăn chứa chấm cam.',
    'A garlic cell shown as a rounded square with two separate rooms: purple dots in one and orange dots in the other.');
  var altOpenCell = q('Vách ngăn tế bào tỏi bị hở, chấm tím và chấm cam trộn lẫn rồi mũi tên chỉ sang các chấm lam và vàng mới tạo ra.',
    'The cell divider opens so purple and orange dots mix, with an arrow pointing to newly formed blue and yellow dots.');
  var altMix = q('Hình tròn xanh lam cộng hình tròn vàng đậm chỉ sang tép tỏi đổi sang màu xanh ngọc.',
    'A blue circle plus a deep yellow circle points to a garlic clove turning jade green.');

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
    id: 'c8-green-garlic',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng Phản ứng hoá học, Acid và Dung dịch: tép tỏi trắng ngâm giấm trong veo, sao mấy hôm sau tự hoá xanh?',
      'An extension on Reactions, Acids, and Solutions: white garlic in clear vinegar—why does it turn green days later?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất mới', 'new substance'),
      q('dấu hiệu phản ứng', 'sign of a reaction'),
      q('acid', 'acid'),
      q('dung dịch', 'solution'),
      q('nồng độ phần trăm', 'mass percent concentration'),
      q('chất tan', 'solute'),
      q('nhiệt độ', 'temperature'),
      q('enzyme', 'enzyme')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Lượn Lờ Phố', verified: '2027-01-01',
        title: q('Vì sao giấm tỏi chuyển màu xanh?', 'Why does garlic in vinegar turn green? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=f5EYmO3_tLk'
      },
      {
        kind: 'video', lang: 'en', source: 'The Chemistry Behind', verified: '2027-01-01',
        title: q('Vì sao tỏi hoá lam hay xanh (tiếng Anh)', 'Why does garlic turn blue or green?'),
        url: 'https://www.youtube.com/watch?v=jhwCYhJLB4A'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trước Tết má ngâm hũ tỏi ăn với bánh chưng. Hôm đổ giấm vô, tép nào cũng trắng bóc, giấm thì trong veo. Ba hôm sau mở tủ, mấy tép tỏi xanh như ngọc dù má không hề bỏ phẩm màu.',
          'Before Tet, Mum pickles a jar of garlic. On day one every clove is ivory white and the vinegar is clear. Three days later the cloves look jade green, yet Mum added no food dye.'
        ),
        prompt: q(
          'Trắng gặp trong mà ra xanh. Theo con, màu xanh ấy từ đâu ra?',
          'White meets clear and turns green. Where do you think that green colour comes from?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hũ tỏi trắng ngâm giấm vàng nhạt chỉ mũi tên sang hũ tỏi xanh ngọc, bên phải có dấu hỏi.',
            'A jar of white garlic cloves in pale vinegar points to a jar of jade green cloves, next to a question mark.')
        },
        options: [
          { text: q('Tép tỏi phản ứng bên trong, tạo ra chất mới có màu.', 'Substances inside the clove react to make new pigments.') },
          { text: q('Hũ thuỷ tinh hắt ánh nắng mạnh làm mắt nhìn ra màu xanh.', 'The glass jar bends room light so the cloves look green.') },
          { text: q('Nắp hũ bị ẩm nên màu xanh từ bên ngoài thấm vào tép tỏi.', 'Dampness on the jar lid sends outside green colour inside.') }
        ],
        answer: 0,
        reveal: q(
          'Không ai bỏ phẩm màu hết. Bên trong tế bào tỏi có sẵn các chất chứa lưu huỳnh và một loại enzyme nằm ở hai ngăn riêng. Khi các ngăn bị hở, chúng gặp nhau, phản ứng tạo chất màu lam và vàng; hai màu trộn nhau thành xanh lá.',
          'Nobody added dye. Garlic cells hold sulfur compounds and an enzyme in separate rooms. When those walls open, they react to form blue and yellow pigments that look green together.'
        )
      },
      explore: {
        intro: q(
          'Hũ mẫu 25 °C và 4 ngày ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 25 °C, 4-day baseline in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'
        ),
        widget: 'c8-green-garlic/lab',
        tasks: [
          {
            id: 'c8tx-t1', auto: true,
            text: q('Mở Xanh sớm hơn hay trễ hơn? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open Green sooner or later? Get 4 cases right on the first guess.')
          },
          {
            id: 'c8tx-t2', auto: true,
            text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open What does this clue tell? Get 4 cases right on the first guess.')
          },
          {
            id: 'c8tx-t3', auto: false,
            text: q('Tự trả lời rồi đánh dấu: đổi yếu tố nào làm tỏi xanh sớm hơn, trễ hơn hay vẫn thế?',
              'Answer for yourself, then tick: which changes turn cloves green sooner, later, or about the same?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'callout', kind: 'myth',
            text: q('Tỏi hoá xanh là có người bỏ phẩm màu? Không. Chất màu mới được tạo ra ngay bên trong tép tỏi.',
              'Did someone add green dye to the garlic? No. New pigments form right inside the clove itself.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Tỏi hoá xanh vì đang lên mầm như củ khoai? Không. Mầm xanh mọc ở giữa tép, còn đây cả thịt tép đổi màu.',
              'Did it turn green from sprouting? No. A sprout grows at the center, while here the whole clove changes.')
          },
          {
            type: 'chain',
            title: q('Vì sao tép tỏi trắng lại tự hoá xanh', 'Why white garlic turns green on its own'),
            items: [
              {
                svg: figCell, alt: altCell,
                text: q('Giấm là **dung dịch** acetic **acid** loãng. Trong tế bào tỏi, chất chứa lưu huỳnh và **enzyme** nằm ở hai ngăn riêng.',
                  'Vinegar is a dilute acetic **acid** **solution**. Inside garlic cells, sulfur compounds and an **enzyme** sit apart.')
              },
              {
                svg: figOpenCell, alt: altOpenCell,
                text: q('**Enzyme** giúp phản ứng chạy mau. Khi các ngăn bị hở, chúng gặp nhau và phản ứng qua nhiều bước.',
                  'The **enzyme** speeds reactions up. When the walls open, they meet and react through several steps.')
              },
              {
                svg: figMixColor, alt: altMix,
                text: q('Mấy bước sau tạo **chất mới** màu lam và màu vàng; hai màu nằm chung nên mắt thấy xanh lá.',
                  'Later steps make **new** blue and yellow pigments; lying together, our eyes see them as green.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('c8tx-c1', 'explain',
              q('Giả sử tỏi cùng một củ chia hai hũ, để cùng chỗ. Hũ trái ngâm giấm, hũ phải ngâm nước lọc. 4 hôm sau hũ trái xanh, hũ phải vẫn trắng. Vì sao?',
                'Suppose cloves from one bulb are split into two jars side by side: vinegar on the left, plain water on the right. After 4 days only the left turns green. Why?'),
              [
                [q('Nước lọc quá lạnh nên ngăn không cho tép tỏi hút nước vào', 'Plain water is too cold so it stops cloves from soaking'),
                  q('Đề nói hai hũ để cùng một chỗ, vậy nhiệt độ hai hũ có khác nhau không?', 'Both jars sit side by side—would their temperature be different?')],
                [q('Acetic acid làm hở các ngăn tế bào, còn nước lọc thì không', 'Acetic acid soaks in and opens the cell walls, while water does not'),
                  q('Acetic acid làm hở màng ngăn nên các chất gặp nhau và tạo màu; nước lọc không làm hở ngăn.', 'Acetic acid opens the cell walls so the compounds meet and react; plain water does not.'), true],
                [q('Tép tỏi ở hũ phải lớn hơn nhiều nên chưa đổi màu kịp', 'The cloves on the right are far bigger so they had no time'),
                  q('Hai hũ lấy tỏi từ cùng một củ. Vậy hai hũ khác nhau ở điều gì?', 'Both jars use cloves from one bulb. So what differs between them?')],
                [q('Nước lọc hoà tan hết chất chứa lưu huỳnh nên mất khả năng đổi màu', 'Plain water washes out all sulfur compounds so no colour forms'),
                  q('Chất nằm trong ngăn kín của tế bào thì nước lọc có dễ rửa trôi không?', 'Can plain water easily wash away something shut inside a cell?')]
              ],
              q('Trong giấm có acetic acid; acid này thấm vô làm hở các ngăn tế bào để enzyme và chất chứa lưu huỳnh gặp nhau, tạo chất màu. Nước lọc không có acetic acid nên các ngăn vẫn kín.',
                'Vinegar contains acetic acid, which soaks in and opens cell walls so the enzyme and sulfur compounds meet to make pigments. Plain water lacks acetic acid, so the walls stay closed.'),
              {
                svg: figC1,
                alt: q('Hai hũ tỏi đặt cạnh nhau: hũ trái ngâm giấm có tép xanh ngọc, hũ phải ngâm nước lọc có tép trắng, bên phải có dấu hỏi.',
                  'Two jars side by side: left in vinegar has green cloves, right in plain water has white cloves, next to a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ nghiên cứu phòng thí nghiệm', 'Real numbers from lab studies'),
            items: [
              {
                svg: figRealNum,
                alt: q('Hai thẻ số đo thật: giấm 5% làm tỏi xanh sau 2 ngày; từ ngày 4 tới ngày 25 chất màu vẫn tăng.',
                  'Two real study cards: 5% acetic acid turns garlic green in 2 days; from day 4 to 25 pigments keep rising.'),
                text: q('Nghiên cứu năm 2005: tỏi đã cất lâu ngâm dung dịch acetic acid 5% thì 2 ngày sau hoá xanh.',
                  'A 2005 lab study found stored garlic in 5% acetic acid turned green after 2 days.')
              },
              {
                svg: figMixColor, alt: altMix,
                text: q('Cùng nghiên cứu đó: từ ngày thứ 4 tới ngày thứ 25, chất màu lam và màu vàng vẫn cùng tăng.',
                  'In that same study, from day 4 to day 25, both blue and yellow pigments kept rising.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Giấm đậm làm cay mắt, xót da nên để người lớn rót; không nếm hũ lạ, không chắc thì bỏ; dao cắt tỏi để người lớn cầm.', 'Strong vinegar stings eyes and skin, so let an adult pour; never taste unknown jars, and if unsure throw it out; let an adult handle knives.')
          },
          {
            type: 'check',
            question: mc('c8tx-c2', 'real-world',
              q('Giả sử nhóm con muốn biết tỏi cất tủ lạnh có dễ hoá xanh hơn tỏi để ngoài không. Cách nào chắc nhất?',
                'Suppose your group wants to test if fridge-stored garlic turns green more easily than room-stored garlic. Which plan is best?'),
              [
                [q('60 tép cùng loại, nửa cất 4 °C, nửa để 28 °C một tháng, ngâm cùng giấm, cùng hũ, ngày, đếm tép xanh', '60 matching cloves, half at 4 °C and half at 28 °C for a month, then same vinegar, jar, and day, count green'),
                  q('Giữ nguyên loại tỏi, giấm, hũ, ngày ngâm, chỉ đổi nhiệt độ cất thì so mới công bằng.', 'Same garlic, vinegar, jars and day, with only the storage temperature changed, makes a fair test.'), true],
                [q('Chỉ coi một hũ tỏi lấy từ tủ lạnh ra, thấy mấy tép hoá xanh là đủ kết luận ngay cho cả hai nhóm', 'Check just one jar of fridge garlic and conclude for both groups as soon as a few cloves turn green'),
                  q('Không có nhóm tỏi để ngoài 28 °C đem ngâm song song để đối chiếu thì sao biết bên nào dễ xanh hơn?', 'Without room-stored garlic pickled side by side, how can you tell which turns green more easily?')],
                [q('Tỏi cất tủ lạnh đem ngâm với giấm đậm, còn tỏi để ngoài đem ngâm với giấm loãng rồi đếm số tép xanh', 'Soak the fridge garlic in strong vinegar and the room garlic in weak vinegar, then count the green cloves'),
                  q('Đổi thêm độ đậm của giấm thì sao tách được là do tủ lạnh hay do giấm đậm hơn?', 'Changing vinegar strength at the same time mixes two variables together.')],
                [q('Đi hỏi chuyện vài nhà hàng xóm coi nhà nào hay gặp tỏi hoá xanh khi ngâm giấm trước Tết rồi ghi lại', 'Ask a few neighbours which homes often see green garlic before Tet and write down their answers'),
                  q('Mỗi nhà dùng loại tỏi, loại giấm và cách cất khác nhau, làm sao kiểm riêng được yếu tố nhiệt độ cất?', 'Each home uses different garlic, vinegar, and storage, so you cannot isolate storage temperature.')]
              ],
              q('Muốn kiểm riêng nhiệt độ cất tỏi, phải dùng 60 tép cùng loại, chia đôi cất ở 4 °C và 28 °C trong 1 tháng, rồi ngâm cùng giấm, cùng hũ, cùng ngày và đếm số tép xanh.',
                'To isolate storage temperature, split 60 matching cloves between 4 °C and 28 °C for 1 month, then pickle both with the same vinegar, jar, and day and count green cloves.'),
              {
                svg: figC2,
                alt: q('Hai khung chứa tép tỏi giống nhau: khung trái màu xanh nhạt lạnh, khung phải màu cam ấm, bên phải có dấu hỏi.',
                  'Two frames with matching cloves: cool blue on the left, warm orange on the right, beside a question mark box.')
              })
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Hai khung tóm tắt: tế bào tỏi hở ngăn và chấm lam cộng chấm vàng tạo tép xanh ngọc, kèm bốn ý ngắn.',
            'Two summary frames: an open garlic cell and blue plus yellow dots forming a green clove, with four short points.')
        },
        keyPoints: [
          { svg: figCell, alt: altCell, text: q('Trong tế bào tỏi, chất lưu huỳnh và enzyme nằm ở hai ngăn riêng.', 'Inside garlic cells, sulfur compounds and enzyme sit in separate rooms.') },
          { svg: figOpenCell, alt: altOpenCell, text: q('Khi ngăn bị hở, chúng gặp nhau và phản ứng qua nhiều bước.', 'When cell walls open, they meet and react through several steps.') },
          { svg: figMixColor, alt: altMix, text: q('Chất màu lam và chất màu vàng nằm chung tạo ra màu xanh lá.', 'New blue and yellow pigments sit together and look green.') },
          { svg: figRealNum, alt: q('Số đo thật 5%, 2 ngày và ngày 4 tới 25.', 'Real lab specs: 5%, 2 days, and days 4 to 25.'), text: q('Để người lớn rót giấm đậm, cầm dao và không nếm hũ lạ.', 'Let adults pour strong vinegar or cut, and never taste unknown jars.') }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: q('Nối với bài Phản ứng hoá học: đổi màu gợi ý có chất mới, nhưng cần kiểm tra xem có thật sự sinh chất mới không.',
              'Links to Chemical reactions: a colour change hints at a new substance, though you still check if one truly formed.')
          },
          {
            lesson: 'c8-acids-bases',
            note: q('Nối với bài Acid và Base: giấm là dung dịch chứa acetic acid loãng trong nước.',
              'Links to Acids and bases: vinegar is a dilute water solution of acetic acid.')
          }
        ]
      },
      practice: {
        questions: [
          mc('c8tx-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Giả sử có hai đĩa tỏi xanh: đĩa trái xanh vì ngâm giấm, đĩa phải xanh vì nhúng phẩm màu. Đĩa nào có phản ứng hoá học tạo màu, vì sao?',
              'Link to Chemical reactions. Suppose two plates hold green garlic: the left turned green in vinegar, the right was dipped in dye. Which had a chemical reaction, and why?'),
            [
              [q('Cả hai đĩa đều có phản ứng hoá học, vì cả hai đều đổi sang màu xanh lá giống nhau', 'Both plates had a chemical reaction, since both turned the very same shade of green'),
                q('Đĩa nhúng phẩm màu có thêm chất nào trước đó chưa từng có không?', 'Did the dyed plate gain any substance that did not exist before?')],
              [q('Đĩa phải có phản ứng hoá học, vì phẩm màu bám rất chặt lên mặt ngoài tép tỏi trắng tinh', 'The right plate had a reaction, since food dye sticks tightly onto white garlic cloves'),
                q('Chất màu trên đĩa phải là chất mới sinh ra hay là phẩm màu đã có sẵn từ trước?', 'Is the colour on the right plate newly formed, or was that dye already made beforehand?')],
              [q('Đĩa trái, vì chất mới có màu sinh ra từ chất sẵn trong tỏi; đĩa phải chỉ bám phẩm cũ', 'The left, as new pigments formed from garlic compounds; the right only coated old dye'),
                q('Đĩa trái tạo ra chất màu mới, còn đĩa phải chỉ đưa phẩm màu có sẵn lên bề mặt tỏi.', 'The left plate forms brand-new pigments, while the right only coats pre-existing dye.'), true],
              [q('Không đĩa nào có phản ứng hoá học, vì tỏi vẫn giữ nguyên hình dáng ban đầu của nó', 'Neither plate had a reaction, because the cloves kept their exact original shape'),
                q('Giữ nguyên hình dáng có nghĩa là không tạo ra chất mới bên trong tế bào không?', 'Does keeping the same shape mean no new substances formed inside the cells?')]
            ],
            q('Đĩa trái xảy ra phản ứng hoá học vì chất màu lam và vàng là chất mới tạo ra từ các chất sẵn có trong tỏi. Đĩa phải chỉ là biến đổi vật lí vì phẩm màu đã có sẵn.',
              'The left plate shows a chemical reaction because new blue and yellow pigments formed from garlic compounds. The right plate is only physical coating with existing dye.'),
            {
              svg: figP1,
              alt: q('Hai đĩa đựng các tép tỏi màu xanh ngọc giống nhau đặt cạnh nhau, bên phải là khung dấu hỏi.',
                'Two plates holding matching jade green garlic cloves side by side, next to a question mark box.')
            }),
          mc('c8tx-p2', 'find-error',
            q('Bạn Nhi nói: "Trong giấm có sẵn chất màu xanh, ngâm lâu thì nó ngấm vô tỏi." Câu này sai ở đâu?',
              'Nhi says: "Vinegar already contains green dye, and long soaking lets it seep into garlic." What is wrong?'),
            [
              [q('Giấm có màu vàng nhạt nên chỉ làm tép tỏi ngả sang màu vàng đậm thôi', 'Vinegar is pale yellow, so it can only dye garlic cloves a deeper yellow'),
                q('Nếu chất màu đi từ giấm thì sao thực tế tép tỏi lại chuyển sang màu xanh lá?', 'If colour came straight from vinegar, why do cloves actually turn green?')],
              [q('Chất màu xanh có sẵn trong giấm chỉ ngấm được khi đun sôi hũ tỏi lên', 'The green dye in vinegar only seeps in when the jar is boiled hot'),
                q('Hũ tỏi của má có đun sôi đâu. Con ngó chai giấm thử, thấy nó màu gì?', 'The jar was never boiled. Look at the vinegar bottle: what colour is it?')],
              [q('Tỏi chỉ hút nước chứ vỏ ngoài ngăn không cho giấm thấm vào bên trong', 'Garlic absorbs only water while its surface blocks vinegar from entering'),
                q('Nếu giấm không thấm vào được thì sao ngâm giấm lại khác hẳn ngâm nước lọc?', 'If vinegar could not enter, why would soaking in vinegar differ from plain water?')],
              [q('Giấm trong suốt, ngâm củ cải trắng không xanh; chất màu sinh ra trong tỏi', 'Vinegar is clear, white radish stays white; pigments form inside garlic'),
                q('Giấm không chứa màu xanh sẵn; chất màu mới sinh ra ngay bên trong tế bào tỏi.', 'Vinegar holds no green dye; the new pigments form right inside the garlic cloves.'), true]
            ],
            q('Giấm trong suốt không có sẵn màu xanh; đem củ cải trắng ngâm cùng hũ giấm cũng không hoá xanh. Chất màu lam và vàng được tạo ra ngay trong tép tỏi.',
              'Clear vinegar has no green dye—white radish soaked in the same vinegar stays white. The blue and yellow pigments form right inside the garlic clove.'),
            {
              svg: figP2,
              alt: q('Hũ giấm vàng rất nhạt đựng tép tỏi xanh ngọc, bên phải là khung dấu hỏi.',
                'A jar of very pale vinegar holding green garlic cloves, next to a question mark box.')
            }),
          mc('c8tx-p3', 'what-if',
            q('Giả sử người lớn trụng tép tỏi trong nước sôi 5 phút rồi mới ngâm giấm. Màu tỏi dễ ra sao, vì sao?',
              'Suppose an adult blanches garlic cloves in boiling water for 5 min before pickling in vinegar. What likely happens to the colour, and why?'),
            [
              [q('Xanh đậm gấp đôi ngay hôm đầu, vì nước nóng giúp màu lan ra nhanh hơn nhiều', 'Twice as green on day one, because hot water spreads the green colour much faster'),
                q('Nước sôi có làm hỏng thứ gì mà phản ứng này cần không?', 'Could boiling water spoil something this reaction needs?')],
              [q('Gần như không xanh, vì nóng làm enzyme hỏng nên phản ứng không chạy', 'Almost no green, because heat damages the enzyme so the reaction stops'),
                q('Nhiệt độ sôi làm enzyme mất tác dụng nên chuỗi phản ứng tạo chất màu bị chặn.', 'Boiling heat disables the enzyme, blocking the reaction chain that makes pigments.'), true],
              [q('Đổi sang màu đỏ tươi, vì nhiệt độ cao biến chất màu lam thành chất màu đỏ', 'Turns bright red, because high heat turns the blue pigment into a red pigment'),
                q('Lúc vừa trụng, trong tép tỏi đã có chất màu lam nào để biến đổi chưa?', 'Right after blanching, is there any blue pigment in the clove yet to change?')],
              [q('Vẫn xanh y hệt tỏi tươi sau 2 ngày, vì nước sôi chỉ làm mềm vỏ ngoài một chút', 'Turns green just like raw garlic in 2 days, since boiling only softens the outside'),
                q('Tép tỏi trụng 5 phút thì chỉ nóng ngoài vỏ, hay nóng cả bên trong?', 'After 5 minutes in boiling water, is a clove hot only outside or all the way through?')]
            ],
            q('Trụng nước sôi 5 phút làm enzyme trong tỏi mất tác dụng. Thiếu enzyme xúc tác, phản ứng tạo chất màu gần như không xảy ra nên tỏi hầu như không xanh.',
              'Blanching in boiling water for 5 min disables the enzyme. Without a working enzyme, the pigment reaction barely runs so the garlic stays nearly white.'),
            {
              svg: figP3,
              alt: q('Nồi nước sôi bốc hơi chứa tép tỏi trắng chỉ mũi tên sang hũ giấm, bên phải là khung dấu hỏi.',
                'A steaming pot of hot water with white cloves pointing to a vinegar jar, beside a question mark box.')
            }),
          {
            id: 'c8tx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử má có giấm đậm chứa 20% acetic acid, muốn pha ra 400 g giấm 5%. Cần bao nhiêu gam giấm đậm?',
              'Suppose Mum has strong vinegar with 20% acetic acid and wants to make 400 g of 5% vinegar. How many g of strong vinegar are needed?'),
            figure: {
              svg: figP4,
              alt: q('Bốn thẻ số liệu giả sử: giấm đậm 20%, cần 400 g, đạt mức 5%, và ô dấu hỏi hỏi cần mấy gam giấm đậm.',
                'Four supposed data tiles: 20% strong vinegar, need 400 g, target 5%, and a question mark asking grams of strong vinegar.')
            },
            answer: 100, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 20, feedback: q('20 g là khối lượng của chất tan hay của cả phần giấm đậm phải rót?', 'Is 20 g the mass of the solute, or of all the strong vinegar to pour?') },
              { value: 300, feedback: q('Trong 400 g pha ra, 300 g ấy là giấm đậm hay là thứ rót thêm vô?', 'Of the 400 g made, is that 300 g strong vinegar or what gets added to it?') },
              { value: 80, feedback: q('Con vừa dùng 20% cho dung dịch nào? Dung dịch 400 g ấy có đậm tới vậy không?', 'Which solution did you use 20% for? Is the 400 g solution really that strong?') }
            ],
            wrongFeedback: q('Chưa khớp. Khi pha loãng, khối lượng chất nào không đổi? Con đã tính nó chưa?', 'Not yet. When you dilute, the mass of which substance stays the same? Have you found it?'),
            hint: q('Hai dung dịch, trước và sau khi pha, có chung một khối lượng nào?', 'Which mass is the same in both solutions, before and after mixing?'),
            explain: q('Khối lượng acetic acid cần có là 400 × 5% = 20 g. Để lấy đủ 20 g chất tan từ giấm đậm 20%, cần 20 : 20% = 100 g giấm đậm (thêm 300 g nước).',
              'The needed acetic acid is 400 × 5% = 20 g. To get 20 g of solute from 20% strong vinegar takes 20 / 20% = 100 g of strong vinegar (plus 300 g of water).')
          },
          {
            id: 'c8tx-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp 5 chặng của tép tỏi hoá xanh theo đúng thứ tự.',
              'Put these 5 stages of a garlic clove turning green in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.',
                'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.')
            },
            items: [
              { text: q('Tép tỏi lột vỏ được đổ giấm ngập', 'Peeled garlic cloves are covered with vinegar') },
              { text: q('Acetic acid thấm dần vô trong', 'Acetic acid slowly soaks inward') },
              { text: q('Các ngăn trong tế bào bị hở', 'Compartments inside the cells open up') },
              { text: q('Enzyme và chất chứa lưu huỳnh gặp nhau, phản ứng', 'The enzyme and sulfur compounds meet and react') },
              { text: q('Chất màu lam và chất màu vàng hiện ra, tép tỏi trông xanh', 'Blue and yellow pigments appear, making the clove look green') }
            ],
            wrongFeedback: q('Với mỗi chặng, con tự hỏi việc nào phải xảy ra ngay trước thì chặng kế tiếp mới diễn ra được?', 'For each stage, ask which event must happen right before the next one can occur?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Tép tỏi được đổ giấm ngập, acetic acid thấm dần vô trong, làm các ngăn tế bào bị hở, enzyme gặp chất chứa lưu huỳnh và phản ứng, cuối cùng chất màu lam và vàng hiện ra khiến tép tỏi trông xanh.',
              'Vinegar covers the cloves, acetic acid soaks inward, cell compartments open, the enzyme and sulfur compounds meet and react, and blue and yellow pigments make the clove look green.')
          },
          mc('c8tx-p6', 'real-world',
            q('Giả sử có 4 hũ tỏi (giấm 1 tới 6%, cất ở 4 tới 30 °C). Hũ dễ xanh nhất khi giấm ít nhất 4% và tỏi cất ở không quá 10 °C. Chọn hũ nào?',
              'Suppose 4 jars are compared (1 to 6% acid, stored at 4 to 30 °C). A jar turns greenest with at least 4% acid and storage at most 10 °C. Which jar?'),
            [
              [q('Hũ A, vì giấm 6% là nồng độ cao nhất trong cả bốn hũ', 'Jar A, because 6% acid is the highest strength of all four'),
                q('Giấm hũ A đạt rồi. Còn chỗ cất tỏi thì sao?', 'The vinegar in jar A passes. What about where its garlic was stored?')],
              [q('Hũ B, vì tỏi cất ở 4 °C là mức nhiệt độ thấp nhất trong bảng', 'Jar B, because 4 °C is the coolest storage temperature listed'),
                q('Chỗ cất của hũ B đạt rồi. Còn giấm thì sao?', 'The storage of jar B passes. What about its vinegar?')],
              [q('Hũ C, vì giấm 5% đạt mức và tỏi cất ở 5 °C đúng ngưỡng lạnh', 'Jar C, since 5% acid meets the floor and 5 °C fits cold storage'),
                q('Hũ C đạt cả hai điều kiện: giấm 5% (ít nhất 4%) và cất ở 5 °C (không quá 10 °C).', 'Jar C passes both rules: 5% vinegar (at least 4%) and storage at 5 °C (no more than 10 °C).'), true],
              [q('Hũ D, vì cả hai con số đều nằm khoảng giữa so với ba hũ kia', 'Jar D, because both of its numbers sit near the middle overall'),
                q('Con so từng số của hũ D với hai điều kiện: số nào đạt?', 'Compare each number of jar D with the two rules: which one passes?')]
            ],
            q('Kiểm cả hai điều kiện (giấm ít nhất 4%, cất không quá 10 °C): chỉ hũ C (5%; 5 °C) đạt. Hũ A cất quá ấm, hũ B giấm quá loãng, hũ D trượt cả hai.', 'Checking both rules (at least 4% vinegar, stored at 10 °C or below), only jar C (5%, 5 °C) fits. A was stored too warm, B is too weak, and D fails both.'),
            {
              svg: figP6,
              alt: q('Bảng bốn hũ giả sử: A 6% 30 độ C, B 1% 4 độ C, C 5% 5 độ C, D 2% 20 độ C.',
                'Table of four supposed jars: A 6% 30 °C, B 1% 4 °C, C 5% 5 °C, D 2% 20 °C.')
            })
        ]
      },
      apply: {
        intro: q('Hai tình huống kiểm chứng giả sử quanh bếp và một câu nhắc an toàn thực phẩm với em nhỏ.',
          'Two supposed kitchen checks and one food-safety moment with a younger child.'),
        questions: [
          mc('c8tx-a1', 'real-world',
            q('Giả sử hai hũ tỏi cùng bao, cùng giấm, cùng ngày. Hũ trái xanh sau 3 hôm; hũ phải hết giấm nên châm nhiều nước, 10 hôm vẫn trắng. Nghi gì và kiểm sao?',
              'Suppose two jars use the same garlic, vinegar, and day. Left turns green in 3 days; right ran low on vinegar so lots of water was added and stays white at 10 days. What next?'),
            [
              [q('Giấm hũ phải quá loãng; ngâm nhiều hũ cùng bao, nửa giấm nguyên, nửa pha nước như cũ, cùng chỗ, đếm mỗi ngày', 'Right vinegar is too dilute; test several jars from one bag, half neat and half watered, side by side, count daily'),
                q('Giữ nguyên giống tỏi và chỗ để, chỉ khác giấm nguyên với giấm pha nước giúp kiểm riêng độ loãng.', 'Keeping garlic and spot equal while comparing neat versus watered vinegar isolates dilution cleanly.'), true],
              [q('Hũ phải nằm góc tối hơn nên thiếu nắng; bưng riêng hũ phải ra phơi nắng ngoài sân thêm vài hôm rồi coi lại màu', 'Right jar sat in a darker corner; move only the right jar out into bright yard sun for a few days and check again'),
                q('Phơi nắng thì hũ vừa sáng hơn vừa nóng hơn. Con biết nhờ thứ nào không?', 'In the sun the jar gets both brighter and warmer. Could you tell which one mattered?')],
              [q('Mấy tép tỏi ở hũ phải bị già nên không xanh nổi; mua hẳn một bao tỏi mới khác loại rồi ngâm lại một hũ duy nhất', 'Cloves in the right jar were too old; buy a brand-new bag of different garlic and soak just one single jar again'),
                q('Hai hũ dùng tỏi cùng bao mà. Vậy tỏi già có giải thích được chỗ khác nhau không?', 'Both jars used the same bag. So can old garlic explain the difference?')],
              [q('Nắp hũ phải đậy quá chặt nên không khí không vào; mở hé nắp hũ phải ra rồi chờ thêm nửa tháng xem có xanh không', 'The right lid was too tight for air; crack the right lid open and wait two more weeks to see if it turns green'),
                q('Đề có nói nắp hai hũ khác nhau không? Con đọc lại coi hũ phải bị làm gì thêm?', 'Does the question say the lids differ? Read again: what else was done to the right jar?')]
            ],
            q('Châm nhiều nước làm nồng độ acetic acid giảm mạnh nên không đủ mở ngăn tế bào. Muốn kiểm chắc, ngâm nhiều hũ cùng bao tỏi, chia đôi giấm nguyên và giấm pha nước, để cùng chỗ và đếm tép xanh mỗi ngày. Các hũ thử dán nhãn không ăn: giấm pha loãng không đủ chua để giữ tỏi an toàn.',
              'Adding lots of water drops acetic acid concentration too low. To test it cleanly, soak several jars from one garlic bag—half neat vinegar, half diluted as before—side by side and count green cloves daily. Label the test jars do not eat: watered vinegar is not sour enough to keep garlic safe.'),
            {
              svg: figA1,
              alt: q('Hai hũ tỏi: hũ trái ngâm giấm có tép xanh ngọc, hũ phải pha nhiều nước có tép trắng, bên phải có dấu hỏi.',
                'Two jars: left in vinegar has green cloves, right with added water has white cloves, next to a question mark.')
            }),
          mc('c8tx-a2', 'real-world',
            q('Giả sử nhóm con muốn biết tỏi cắt lát có hoá xanh sớm hơn tép nguyên không. So sao cho công bằng?',
              'Suppose your group wants to test if sliced garlic turns green sooner than whole cloves. Which test is fairest?'),
            [
              [q('Tép cắt lát ngâm bằng giấm đậm hơn còn tép nguyên ngâm giấm ăn thường, rồi ghi giờ thấy xanh ở hai hũ', 'Soak sliced garlic in stronger vinegar and whole cloves in table vinegar, then log the hour each turns green'),
                q('Hai hũ khác nhau mấy điều? Biết xanh sớm là nhờ điều nào không?', 'In how many ways do the jars differ? Can you tell which one made it green sooner?')],
              [q('Tép cắt lát để trên bàn bếp ấm còn tép nguyên cất trong tủ lạnh mát, mỗi sáng mở ra coi một lần rồi ghi', 'Keep sliced cloves on a warm counter and whole cloves in the cool fridge, checking both once every morning'),
                q('Bàn bếp và tủ lạnh khác nhau điều gì? Điều đó có đụng tới phản ứng không?', 'How do a kitchen table and a fridge differ? Could that affect the reaction?')],
              [q('Lấy tỏi cắt lát từ bao mua tuần trước còn tép nguyên từ bao mới mua hôm nay, ngâm trong hai hũ khác cỡ', 'Take sliced garlic from last week’s bag and whole cloves from today’s bag, using two different-size jars'),
                q('Khác cả lô tỏi, thời gian cất lẫn cỡ hũ thì sao so sánh công bằng được?', 'Different garlic batches, storage times, and jar sizes make the test unfair.')],
              [q('Cùng củ, cùng khối lượng, cùng giấm, cùng hũ, cùng chỗ, chỉ khác cắt hay không, ghi giờ thấy xanh, làm 3 lần', 'Same bulb, mass, vinegar, jar, and spot, varying only sliced or whole, log hour green appears, 3 trials'),
                q('Giữ giống mọi yếu tố khác và lặp lại 3 lần giúp thấy rõ riêng tác động của việc cắt lát.', 'Holding all else constant across 3 trials isolates the effect of slicing cleanly.'), true]
            ],
            q('Phép thử công bằng giữ giống cùng củ tỏi, cùng khối lượng, cùng giấm, cùng hũ và cùng chỗ để, chỉ đổi cắt lát hay để nguyên, ghi giờ thấy xanh và lặp lại 3 lần.',
              'A fair test keeps the same bulb, mass, vinegar, jar, and spot, varies only sliced versus whole, logs when green appears, and repeats 3 trials.'),
            {
              svg: figA2,
              alt: q('Hai hũ giấm giống nhau: hũ trái đựng tép nguyên, hũ phải đựng lát nhỏ, bên phải là khung dấu hỏi.',
                'Two matching vinegar jars: left holds whole cloves, right holds smaller slices, beside a question mark box.')
            }),
          {
            id: 'c8tx-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy hũ tỏi xanh, định bốc một tép nếm thử coi hư chưa. Con trả lời em thế nào?',
              'A younger child sees a jar of green garlic and reaches to taste one clove to see if it spoiled. What do you tell them?'),
            figure: {
              svg: figA3,
              alt: q('Khung chữ trung tính ghi hũ tỏi lạ bốc nếm thử và ô dấu hỏi bên phải.',
                'Neutral text box reading unknown jar taste to check beside a question mark box.')
            },
            points: [
              q('Đừng nếm để thử xem thức ăn còn tốt hay đã hư.', 'Never taste food just to test whether it has spoiled.'),
              q('Màu xanh có thể do phản ứng tự nhiên, nhưng nhìn màu không biết tốt hay hư.', 'Green can be natural, yet colour alone cannot tell safe from spoiled.'),
              q('Đưa người lớn coi; không rõ cách làm hay thấy mốc, nhớt, mùi lạ thì bỏ cả hũ.', 'Show an adult; if the recipe is unknown or you see mould, slime, or odd smell, bin it.')
            ],
            model: q('Đừng nếm thử nhé em! Tỏi hoá xanh có thể chỉ do phản ứng tự nhiên với giấm, nhưng nhìn màu không biết hũ còn tốt không. Có chất độc không mùi, không vị. Mình đưa người lớn coi; không chắc hũ làm đúng cách thì bỏ luôn.', 'Do not taste it! Garlic can turn green naturally in vinegar, yet colour cannot tell whether a jar is good. Some toxins have no smell or taste. Show an adult; if nobody is sure it was made properly, throw it all out.'),
            explain: q('Câu trả lời tốt nêu đủ ba ý: không nếm để thử; màu xanh có thể tự nhiên nhưng nhìn màu không biết còn tốt hay hư; đưa người lớn coi, không chắc thì bỏ, vì chất độc có thể không mùi, không vị.', 'A strong answer covers all three points: do not taste to test; green can be natural yet colour cannot prove safety; show an adult and throw it out if unsure, since a toxin may have no smell or taste.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (cùng người lớn, chỉ để coi, KHÔNG ăn): chuẩn bị 3 li nhỏ dán nhãn "không ăn", mỗi li 3 tép tỏi đã lột. Li 1 ngâm giấm ăn, li 2 ngâm nước lọc, li 3 nửa giấm nửa nước. Mỗi ngày chụp 1 tấm cùng chỗ, cùng ánh đèn trong 5 ngày; ghi bảng số tép đổi màu và viết 2 câu nói li nào đổi trước. Xong thì bỏ hết, rửa li; nếu không li nào đổi màu cũng ghi lại đúng như vậy.',
          'At-home task (with an adult, to observe only, DO NOT eat): prepare 3 small cups labelled "do not eat," each with 3 peeled garlic cloves. Cup 1 uses table vinegar, cup 2 plain water, cup 3 half vinegar and half water. Take 1 photo daily in the same spot and light for 5 days, log how many cloves change colour, and write 2 sentences on which changed first. Discard everything and wash the cups afterward; if none change colour, record that honestly.'
        )
      },
      review: {
        cards: [
          {
            id: 'c8tx-r1',
            front: q('Trong tế bào tỏi, hai nhóm chất tạo màu nằm ở đâu trước khi phản ứng?', 'Where do the colour-forming compounds sit inside garlic cells before reacting?'),
            back: q('Chất chứa lưu huỳnh và enzyme nằm ở hai ngăn riêng biệt trong tế bào tỏi.', 'Sulfur compounds and the enzyme sit in two separate compartments inside garlic cells.')
          },
          {
            id: 'c8tx-r2',
            front: q('Vì sao tép tỏi ngâm giấm có màu xanh lá dù không có phẩm màu?', 'Why does pickled garlic look green even though no dye was added?'),
            back: q('Phản ứng tạo ra chất mới màu lam và chất mới màu vàng; hai màu nằm chung nên mắt thấy xanh lá.', 'The reaction forms new blue and yellow pigments that sit together and look green.')
          },
          {
            id: 'c8tx-r3',
            front: q('Nghiên cứu năm 2005 ghi nhận hai mốc số liệu nào về tỏi ngâm acetic acid 5%?', 'What two findings did the 2005 lab study record for garlic in 5% acetic acid?'),
            back: q('Tỏi cất lâu hoá xanh sau 2 ngày; từ ngày 4 tới ngày 25 chất màu lam và vàng vẫn cùng tăng.', 'Stored garlic turned green in 2 days, and from day 4 to day 25 both blue and yellow pigments kept rising.')
          },
          {
            id: 'c8tx-r4',
            front: q('Làm sao tính lượng giấm đậm cần lấy để pha ra giấm loãng hơn?', 'How do you find how much strong vinegar is needed to make a more dilute solution?'),
            back: q('Tính khối lượng chất tan trong dung dịch cần pha trước, rồi chia cho nồng độ phần trăm của giấm đậm.', 'Find the solute mass in the target solution first, then divide by the strong vinegar’s mass percent.')
          },
          {
            id: 'c8tx-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào khi làm thí nghiệm quan sát với giấm và tỏi?', 'What safety rules apply when doing observation tests with vinegar and garlic?'),
            back: q('Để người lớn rót giấm đậm và cầm dao cắt tỏi; không nếm hũ lạ để thử; quan sát xong bỏ hết và rửa sạch li.', 'Let adults pour strong vinegar and handle knives; never taste unknown jars; discard and wash cups after observing.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

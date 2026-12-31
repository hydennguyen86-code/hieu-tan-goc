/* Lesson: b8-forest-vine — Bìm bôi: dây leo mảnh khảnh sao quật ngã cả rừng? /
 * The forest vine: how can something so thin bring down a wood?
 * Bài mở rộng phần Nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-dl-why: b8dl-c1 b8dl-p1 b8dl-p2 b8dl-p3 b8dl-a1
 * - b8-dl-act: b8dl-c2 b8dl-p4 b8dl-p5 b8dl-p6 b8dl-a2 b8dl-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Lê Thị Như Bằng và cộng sự 2011, https://cabdirect.org/abstracts/20123367814.html [trích]:
 *   khoảng 2 000 ha rừng ở Sơn Trà và nam Hải Vân bị một loài bìm phủ nặng từ năm 1999; ở Bà Nà khoảng 300 ha bị loài bìm bôi;
 *   dây phủ tán, cây dưới chết vì không nhận được nắng; cắt tay có tác dụng nhưng khó làm trên diện rộng.
 * - Phạm Thị Kim Thoa và cộng sự 2021, Tạp chí KH&CN Đại học Đà Nẵng, https://doi.org/10.31130/jst-ud2021-437 [trích]:
 *   ở Bà Nà bìm dài thêm 2,0–2,4 cm mỗi ngày.
 * - Yu Hua 2006, https://en.cnki.com.cn/Article_en/CJFDTOTAL-ZSDZ200603017.htm [trích]:
 *   ở Quảng Châu ngọn khoẻ dài thêm 9,5 cm mỗi ngày, ngọn nhanh nhất 16,6 cm; hầu như không thấy cây con mọc từ hạt.
 * - Hu và Lin 2022, Ecology and Evolution, https://pmc.ncbi.nlm.nih.gov/articles/PMC8975785/ [trích]:
 *   loài này gặp nhiều ở bìa rừng và khoảng trống; thân dây không siết chết cây chủ; phủ kín tán làm nhiều cây chủ chết.
 * - Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs, https://www.youtube.com/watch?v=I7QoYytoGjs [xem]:
 *   quang hợp cần ánh sáng, nước, khí carbon dioxide.
 * - Channel Feralis, https://www.youtube.com/watch?v=Csgox5B7k28 [xem]:
 *   một dây leo khác (kudzu ở Mỹ) không lấy chất của cây mà che ánh sáng; vùng nhiều loài thành chỉ còn một loài.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', TRUNK = '#78350f', CANOPY = '#166534', VINE = '#65a30d', LEAF = '#84cc16',
    FLOWER = '#facc15', SUN = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|ha|%|ngày|tháng|năm|tuần|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|ha|%|days?|months?|years?|weeks?|sentences?)(?![a-z²])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function heartLeaf(cx, cy, s) {
    var r = s || 8;
    return path(
      'M' + cx + ',' + (cy + r) +
      ' C' + (cx - r * 1.4) + ',' + (cy + r * 0.1) + ' ' + (cx - r) + ',' + (cy - r) + ' ' + cx + ',' + (cy - r * 0.3) +
      ' C' + (cx + r) + ',' + (cy - r) + ' ' + (cx + r * 1.4) + ',' + (cy + r * 0.1) + ' ' + cx + ',' + (cy + r) + ' Z',
      GREEN, 1.2, LEAF
    );
  }

  function forestTree(cx, groundY, opts) {
    opts = opts || {};
    var canCol = opts.dry ? '#a8a29e' : CANOPY;
    var s = rect(cx - 10, groundY - 68, 20, 68, TRUNK, LINE, 1.6, 2) +
      '<ellipse cx="' + cx + '" cy="' + (groundY - 78) + '" rx="40" ry="28" fill="' + canCol + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    if (opts.fullVine) {
      s += path('M' + (cx - 14) + ',' + groundY + ' Q' + (cx + 14) + ',' + (groundY - 22) + ' ' + (cx - 12) + ',' + (groundY - 46) + ' Q' + (cx + 12) + ',' + (groundY - 62) + ' ' + (cx - 6) + ',' + (groundY - 78), VINE, 3);
      s += heartLeaf(cx - 24, groundY - 90, 9) + heartLeaf(cx, groundY - 94, 9) + heartLeaf(cx + 24, groundY - 90, 9);
      s += dot(cx - 12, groundY - 96, 3, FLOWER) + dot(cx + 14, groundY - 94, 3, FLOWER);
    } else if (opts.halfVine) {
      s += path('M' + (cx - 14) + ',' + groundY + ' Q' + (cx + 14) + ',' + (groundY - 18) + ' ' + (cx - 12) + ',' + (groundY - 36), VINE, 3);
      s += heartLeaf(cx - 16, groundY - 34, 7);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    forestTree(110, 140, { dry: true, fullVine: true }) +
    forestTree(286, 140, { dry: false }) +
    path('M90,14 L90,34 M130,14 L130,34', SUN, 2.6) +
    lab(110, 170, 'bìm phủ kín', 'vine blanket', GREEN, 22) +
    lab(286, 170, 'cây gỗ lớn', 'tall tree', TRUNK, 22) +
    same(200, 218, '?', RED, 26),
    240
  );

  var figThin = card(
    rect(88, 42, 32, 96, TRUNK, LINE, 1.8) +
    path('M296,138 Q310,108 296,78 Q310,52 296,34', VINE, 3.6) +
    heartLeaf(278, 54, 9) + heartLeaf(314, 66, 9) +
    lab(104, 168, 'thân gỗ dày', 'thick trunk', TRUNK, 22) +
    lab(296, 168, 'dây mảnh dài', 'thin vine', VINE, 22),
    208
  );

  var figBlanket = card(
    forestTree(200, 140, { fullVine: true }) +
    path('M172,16 L172,38 M200,14 L200,36 M228,16 L228,38', SUN, 2.8) +
    lab(200, 170, 'lá tim trải kín mặt tán', 'heart leaves cover canopy', GREEN, 22),
    210
  );

  var figLight = card(
    forestTree(200, 140, {}) +
    path('M172,16 L172,38 M200,14 L200,36 M228,16 L228,38', SUN, 2.8) +
    lab(200, 170, 'cây cần nắng để quang hợp', 'trees need sun for food', TRUNK, 22),
    210
  );

  var figRunner = card(
    rect(50, 106, 300, 32, '#e7e5e4', LINE, 1.6, 4) +
    path('M76,102 L324,102', VINE, 4) +
    dot(150, 102, 4, GREEN) + dot(250, 102, 4, GREEN) +
    path('M150,106 L142,126 M150,106 L158,126 M250,106 L242,126 M250,106 L258,126', '#ffffff', 2.4) +
    heartLeaf(150, 88, 8) + heartLeaf(250, 88, 8) +
    lab(200, 170, 'đốt bò đất mọc rễ, nảy chồi', 'node roots & new shoots', GREEN, 22),
    210
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật có nguồn', 'Real field measurements', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', GREEN, 1.8, 10) +
    lab(200, 86, 'Sơn Trà: ~2 000 ha (1999)', 'Son Tra: ~2 000 ha (1999)', GREEN, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Mỗi ngày: 9,5–16,6 cm', 'Each day: 9.5–16.6 cm', BLUE, 22),
    208
  );

  var figSummary = card(
    forestTree(200, 128, { fullVine: true }) +
    path('M200,140 V244', '#cbd5e1', 2) +
    lab(100, 168, 'dồn sức leo', 'fast climber', VINE, 22) +
    lab(300, 168, 'trải kín tán', 'covers canopy', GREEN, 22) +
    lab(100, 220, 'giành nắng', 'competes for sun', BLUE, 22) +
    lab(300, 220, 'rễ ở đốt đất', 'roots at nodes', TRUNK, 22),
    260
  );

  var figC1 = card(
    forestTree(106, 136, { dry: true, fullVine: true }) +
    forestTree(294, 136, { dry: false, halfVine: true }) +
    lab(100, 168, 'cây 1: kín', 'tree 1: full', RED, 22) +
    lab(300, 168, 'cây 2: nửa', 'tree 2: half', GREEN, 22) +
    lab(200, 228, 'sau 2 năm: sao khác?', '2 years later: why?', RED, 22),
    266
  );

  var figC2 = card(
    forestTree(126, 136, { fullVine: true }) +
    forestTree(274, 136, { fullVine: true }) +
    lab(200, 168, '10 người giữ vạt bìa rừng', '10 rangers, wide edge patch', INK, 22) +
    lab(200, 228, 'chọn cách nào bền nhất?', 'which plan lasts best?', RED, 22),
    266
  );

  var figP1 = card(
    forestTree(96, 136, { fullVine: true }) +
    go(154, 90, 226, 90, BLUE, 3.2) +
    forestTree(294, 136, {}) +
    lab(96, 168, 'bìa rừng', 'forest edge', TRUNK, 22) +
    lab(294, 168, 'rừng già kín', 'deep closed wood', CANOPY, 22) +
    lab(200, 228, 'nhân tố nào đổi mạnh nhất?', 'which factor shifts most?', RED, 22),
    266
  );

  var figP2 = card(
    rect(12, 18, 376, 134, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Bìm bôi cắm rễ vào thân', 'The vine taps tree trunks', INK, 22) +
    lab(200, 108, 'hút nhựa như tầm gửi?', 'for sap like mistletoe?', INK, 22) +
    lab(200, 190, 'Kha nhầm ở đâu?', 'Where is Kha wrong?', RED, 22),
    232
  );

  var figP3 = card(
    forestTree(200, 136, { fullVine: true }) +
    path('M170,130 L230,130', RED, 3.4) +
    lab(200, 168, 'cắt đứt mọi gốc và rễ đất', 'all ground roots cut', RED, 22) +
    lab(200, 228, 'lá trên tán sẽ ra sao?', 'what happens to top leaves?', RED, 22),
    266
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '12 m · ×1,5 · sẵn 200 cm', '12 m · ×1.5 · 200 cm done', BLUE, 22) +
    lab(200, 108, 'mỗi ngày dài thêm 8 cm', 'grows 8 cm every day', GREEN, 22) +
    lab(200, 192, 'còn bao nhiêu ngày tới ngọn?', 'how many more days to top?', RED, 22),
    234
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '85%', '60%'],
      ['B', '30%', '5%'],
      ['C', '80%', '12%'],
      ['D', '55%', '30%']
    ];
    var s = lab(56, 28, 'Cách', 'Plan', SLATE, 22) +
      lab(178, 28, 'Cây sống', 'Saplings', SLATE, 22) +
      lab(318, 28, 'Bìm lại', 'Vine back', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-live="' + r[1] + '" data-vine="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≥ 70% sống và ≤ 20% bìm: ?', '≥ 70% live & ≤ 20% vine: ?', RED, 22), 366);
  })();

  var figA1 = card(
    rect(24, 34, 152, 92, '#f0fdf4', LINE, 1.8, 8) +
    path('M44,104 L156,104', VINE, 3.4) + heartLeaf(80, 88, 7) + heartLeaf(124, 88, 7) +
    rect(224, 34, 152, 92, '#f8fafc', LINE, 1.8, 8) +
    lab(104, 160, 'vạt trái (dày)', 'left (thick)', GREEN, 22) +
    lab(296, 160, 'vạt phải (ít)', 'right (few)', SLATE, 22) +
    lab(200, 220, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    258
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(82, 74, 40, 32, '#e2e8f0', LINE, 1.6, 4) +
    rect(278, 74, 40, 32, '#e2e8f0', LINE, 1.6, 4) +
    lab(102, 162, 'nhóm chậu A', 'pot set A', INK, 22) +
    lab(298, 162, 'nhóm chậu B', 'pot set B', INK, 22) +
    lab(200, 220, 'thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Bìm cũng là cây xanh,', 'Vines are green plants too,', INK, 22) +
    lab(200, 106, 'rừng xanh là được rồi?', 'is green cover enough?', INK, 22) +
    lab(200, 188, 'Con trả lời bạn sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altThin = q('So sánh thân cây gỗ dày màu nâu bên trái với dây bìm mảnh màu xanh uốn lượn bên phải.', 'Comparing a thick brown tree trunk on the left with a thin green twining vine on the right.');
  var altBlanket = q('Cây gỗ có dây bìm quấn quanh thân và trải kín lá hình trái tim phía trên tán, tia nắng dừng ở lớp lá trên cùng.', 'A timber tree with vine twining up the trunk and heart-shaped leaves covering the top canopy, stopping sun rays.');
  var altLight = q('Dưới lớp lá bìm dày trên tán là vùng tối sẫm, thể hiện cây gỗ thiếu ánh sáng cho quang hợp.', 'A dark shaded area beneath the thick vine blanket showing low light for photosynthesis.');
  var altRunner = q('Đoạn dây bìm bò ngang trên mặt đất, tại các đốt có chùm rễ trắng bám đất và lá non nảy lên.', 'A horizontal vine runner on soil with white roots at nodes and young leaves sprouting upward.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'b8-forest-vine',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng nhân tố sinh thái: dây bìm bôi mảnh khảnh sao có thể làm khô cả vạt cây gỗ lớn?',
      'Extension on ecological factors: how can a slender forest vine bring down tall timber trees?'
    ),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('ánh sáng', 'light'),
      q('quang hợp', 'photosynthesis'),
      q('cạnh tranh', 'competition'),
      q('tán cây', 'canopy'),
      q('chất hữu cơ', 'organic matter'),
      q('quần xã', 'community')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs', verified: '2026-12-31', title: q('Quang hợp: cây cần ánh sáng để làm gì?', 'Photosynthesis: why plants need light (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=I7QoYytoGjs' },
      { kind: 'video', lang: 'en', source: 'Channel Feralis', verified: '2026-12-31', title: q('Một dây leo phủ kín miền Nam nước Mỹ (tiếng Anh)', 'The vine that swallowed the South'), url: 'https://www.youtube.com/watch?v=Csgox5B7k28' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nhà con chạy xe lên bán đảo Sơn Trà, Đà Nẵng. Bên đường có những vạt rừng như bị trùm tấm mền xanh lấm tấm hoa vàng. Lại gần mới thấy bên dưới là nhiều cây gỗ lớn đã khô.',
          'Driving up Son Tra Peninsula in Da Nang, roadside forest patches look draped in a green blanket dotted with yellow flowers. Closer up, many tall timber trees underneath have dried out.'
        ),
        prompt: q(
          'Dây bìm bôi thân mảnh khảnh sao lại làm khô được những cây gỗ to cao như vậy?',
          'How can such a thin forest vine cause tall, sturdy timber trees to dry out?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai cây rừng: trái bị dây bìm phủ kín tán và đã khô; phải là cây gỗ xanh khoẻ, kèm dấu hỏi.', 'Two forest trees: left dried under a dense vine blanket; right a healthy tall tree, with a question mark.')
        },
        options: [
          { text: q('Hoa vàng của dây bìm tiết ra chất độc chảy xuống làm mục gốc cây gỗ lớn', 'Yellow vine flowers drip poison down to rot the timber tree roots') },
          { text: q('Dây vươn nhanh tới ngọn rồi trải lá kín phía trên tán', 'The vine races to the top and spreads its leaves over it') },
          { text: q('Thân dây mềm quấn chặt đến mức cắt đôi thân gỗ cứng trong vài tuần ngắn', 'Soft vine stems squeeze tightly enough to snap a thick wooden trunk in weeks') }
        ],
        answer: 1,
        reveal: q('Dây bìm bôi không phải đắp thân gỗ dày nên dồn sức vươn rất nhanh. Tới ngọn, nó trải lá hình trái tim kín phía trên. Bị trùm lá thôi mà sao cây lại khô? Con tìm tiếp nhé.', 'The vine builds no thick trunk, so it grows long very fast. At the top it spreads heart-shaped leaves over everything. But why would a cover of leaves dry out a tree? Keep looking.')
      },

      explore: {
        intro: q(
          'Vạt bìm mẫu giả sử: ở bìa rừng, nắng vừa, không ai chăm; các ca ở trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline patch: moderate sun, untended; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'b8-forest-vine/lab',
        tasks: [
          { id: 'b8dl-t1', auto: true, text: q('Mở Bìm phủ nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the vine spread faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8dl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8dl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi biển tên hay màu sơn chòi không đổi tốc độ phủ, còn nắng hay cắt chồi lại đổi?', 'Answer for yourself, then tick: why do signs or tower paint change nothing while sunlight or cutting shoots does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Dây mảnh vươn lên và giành nắng thế nào?', 'How does a thin vine climb and compete?'),
            items: [
              { svg: figThin, alt: altThin,
                text: q('Cây gỗ tốn nhiều **chất hữu cơ** làm thân to cứng; dây bìm mảnh dồn sức để dài ra và làm lá.', 'Timber trees spend much **organic matter** on thick trunks; thin vines invest in lengthening and leaves.') },
              { svg: figBlanket, alt: altBlanket,
                text: q('Nó quấn thân cây khác mà lên, tới **tán cây** thì trải lá to hình trái tim kín phía trên.', 'It spirals up another trunk, then spreads broad heart-shaped leaves right across the **canopy**.') },
              { svg: figLight, alt: altLight,
                text: q('Lá nào cũng cần **ánh sáng** để **quang hợp**; nếu tạo không đủ chất, cây phải dùng dần chất dự trữ.', 'Every leaf needs **light** for **photosynthesis**; when supply falls short, a tree drains stored reserves.') },
              { svg: figRunner, alt: altRunner,
                text: q('Dây bò trên đất có thể mọc rễ ở các đốt, rồi từ những đốt ấy nảy chồi mới.', 'Vines creeping along the soil can sprout roots at their nodes and send up new shoots.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dây bìm siết đứt thân cây gỗ? Không: khảo sát ở rừng cho thấy thân dây mềm không siết chết cây chủ.', 'Does the vine strangle the trunk? No: forest surveys show its soft stem does not crush host trunks.') },
          {
            type: 'check',
            question: mc('b8dl-c1', 'explain',
              q('Giả sử hai cây cùng loài đứng cạnh nhau: cây một bị bìm phủ kín tán, cây hai dây mới lên nửa thân. Hai năm sau cây một khô, cây hai xanh. Vì sao?',
                'Suppose two matching trees stand side by side: tree one has a covered canopy, tree two has vines halfway up. Two years later tree one dries while tree two stays green. Why?'),
              [
                [q('Dây ở cây một quấn cao hơn nên trọng lượng thân dây làm gãy rễ cái của cây một', 'The higher vine on tree one weighs down the upper trunk and snaps its deep taproot underground'),
                  q('Khối lượng một dây thân mảnh có đủ làm gãy rễ cái của cây gỗ lớn không?', 'Can a slender vine weigh enough to snap a mature tree’s main root?')],
                [q('Tán cây một bị lá bìm che kín nên cây quang hợp không đủ và cạn dần chất dự trữ', 'Tree one’s canopy is shaded over so it cannot photosynthesize enough and drains its reserves'),
                  q('Lá bìm trải kín phía trên tán chặn ánh sáng, khiến cây một không tự tạo đủ chất hữu cơ nuôi mình.', 'The vine blanket blocks canopy light so tree one cannot make enough organic matter to survive.'), true],
                [q('Cây hai có dây leo ở nửa thân nên được lá bìm che mát, đỡ mất nước vào mùa khô', 'Tree two’s lower vine cools the bark so it loses far less water in dry months'),
                  q('Cây một có nhiều lá bìm che hơn hẳn mà lại khô — vậy che mát có phải lí do giúp cây hai xanh không?', 'Tree one had far more shade yet dried out — so could shade explain why tree two stayed green?')],
                [q('Cây hai lấy nước mưa đọng trên lá bìm ở nửa thân còn cây một thì không hứng được', 'Tree two drinks rainwater off the lower vine leaves while tree one gets no rain'),
                  q('Cây gỗ hút nước chủ yếu qua bộ rễ trong đất hay qua vài giọt nước đọng trên thân?', 'Do timber trees take in water through soil roots or droplets on the bark?')]
              ],
              q('Ở cây một, lá bìm phủ kín tán làm giảm mạnh ánh sáng chiếu xuống lá cây gỗ. Không quang hợp đủ trong thời gian dài, cây một dùng hết chất dự trữ rồi khô; cây hai tán vẫn đón nắng nên còn xanh.',
                'On tree one, the vine blanket blocks sunlight from the tree’s leaves so it exhausts stored reserves and dries out; tree two still catches full sunlight at its canopy and stays green.'),
              { svg: figC1, alt: q('Hai cây cạnh nhau: cây 1 bị bìm trùm kín tán đã khô, cây 2 dây mới lên nửa thân vẫn xanh, hỏi vì sao khác sau 2 năm.', 'Two neighbouring trees: tree 1 dry under full canopy cover, tree 2 green with vine halfway up, asking why after 2 years.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật ngoài rừng', 'Real field measurements'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: khoảng 2 000 ha rừng ở Sơn Trà và nam Hải Vân bị phủ nặng từ 1999; ở Quảng Châu ngọn khoẻ dài 9,5 cm mỗi ngày, nhanh nhất 16,6 cm.', 'Two real-data boxes: ~2 000 ha at Son Tra and south Hai Van heavily covered since 1999; in Guangzhou healthy tips grow 9.5 cm/day, fastest 16.6 cm/day.'),
                text: q('Từ 1999, khoảng 2 000 ha ở Sơn Trà và nam Hải Vân bị phủ nặng; Quảng Châu đo 9,5–16,6 cm/ngày.', 'Since 1999 about 2 000 ha at Son Tra and south Hai Van were covered; Guangzhou measured 9.5–16.6 cm/day.') },
              { svg: figThin, alt: altThin,
                text: q('Ở Bà Nà bìm dài 2,0–2,4 cm/ngày; loài bản địa này bùng lên gây **cạnh tranh** mạnh.', 'At Ba Na tips grew 2.0–2.4 cm/day; this native vine can surge into strong **competition**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cây gỗ to thì bao giờ cũng thắng dây nhỏ? Không: kẻ nào giành được tầng ánh sáng phía trên mới nắm lợi thế.', 'Do huge trees always beat thin vines? No: whichever plant claims the sunlit top layer holds the advantage.') },
          {
            type: 'check',
            question: mc('b8dl-c2', 'real-world',
              q('Giả sử đội giữ rừng chỉ có mười người trước một vạt bìm rộng ở bìa rừng. Cách làm nào bền vững nhất?',
                'Suppose ten rangers face a wide vine patch at the forest edge. Which approach is most sustainable?'),
              [
                [q('Cắt gốc dây, quay lại cắt chồi mới nhiều lần và trồng thêm cây gỗ bản địa', 'Cut ground stems, trim new shoots repeatedly, and plant timber trees'),
                  q('Cắt lặp lại làm dây cạn sức, còn trồng thêm cây gỗ giúp rừng sớm khép tán giữ cân bằng lâu dài.', 'Repeated cutting weakens regrowth while planting trees closes the canopy for lasting control.'), true],
                [q('Chỉ đi hái hết hoa vàng của dây bìm để dây không ra hạt nữa là xong', 'Only pick all the yellow vine flowers so no new seeds can form'),
                  q('Bìm có chỉ lan bằng hạt không, hay phần thân dây và chồi cũ vẫn tiếp tục bò và mọc thêm?', 'Does the vine spread only by seeds, or do existing stems and runners keep growing?')],
                [q('Kéo giật hết dây khỏi tán cây đúng một lần rồi bỏ mặc suốt các năm sau', 'Rip all vines off the canopy just once and leave the patch alone for years'),
                  q('Kéo mạnh dễ gãy cành cây, còn làm một lần rồi bỏ mặc thì chồi mới từ đất có mọc phủ lại không?', 'Yanking risks broken branches, and after one clearing will ground shoots grow right back?')],
                [q('Bón thật nhiều phân quanh gốc cây gỗ để cây gỗ mọc nhanh vượt lên trên dây bìm', 'Dump heavy fertilizer around tree bases so timber trees outgrow the vine'),
                  q('Phân bón trên đất có chỉ dành cho cây gỗ không, hay dây bìm bám rễ ngay dưới đó cũng hút mạnh hơn?', 'Does soil fertilizer feed only the trees, or will the fast-growing vine use it too?')]
              ],
              q('Cắt gốc kết hợp quay lại cắt chồi mới nhiều lần làm dây suy yếu dần; trồng thêm cây gỗ giúp tán rừng sớm khép kín lại nên cách này bền vững nhất với đội mười người.',
                'Cutting ground stems, returning to trim new shoots, and planting timber trees weakens the vine while restoring a closed canopy, making it the most lasting plan for ten rangers.'),
              { svg: figC2, alt: q('Vạt hai cây bìa rừng bị bìm phủ và câu hỏi đội mười người chọn cách nào bền nhất.', 'Two edge trees covered by vine asking which plan is most sustainable for ten rangers.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không vào rừng một mình, không tự cắt hay kéo dây vì cành khô dễ rơi; việc cắt, dùng thuốc là của kiểm lâm; không đốt.', 'Never enter the forest alone or cut and pull vines—dead branches can fall; cutting and treatments belong to rangers; never burn.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: dồn sức leo, trải kín tán, cạnh tranh ánh sáng, rễ ở đốt đất.', 'Summary of four points: fast climber, covers canopy, competes for sun, roots at nodes.') },
        keyPoints: [
          { svg: figThin, alt: altThin, text: q('Dây bìm không làm thân to nên vươn dài rất nhanh.', 'Without a thick trunk, the vine grows long very fast.') },
          { svg: figBlanket, alt: altBlanket, text: q('Nó trải lá hình trái tim kín phía trên tán cây gỗ.', 'It spreads heart-shaped leaves tightly over tree canopies.') },
          { svg: figLight, alt: altLight, text: q('Cây gỗ thiếu ánh sáng quang hợp nên yếu dần rồi khô.', 'Shaded timber trees lose photosynthesis, weaken, and dry out.') },
          { svg: figRunner, alt: altRunner, text: q('Đốt dây bò sát đất có thể mọc rễ và nảy chồi mới.', 'Vines creeping on soil can root at nodes and sprout anew.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Nhân tố sinh thái: ánh sáng là nhân tố vô sinh quyết định mức lan của dây leo.', 'Links to Ecological factors: light is an abiotic factor shaping vine spread.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: giữ nhiều loài cây gỗ giúp quần xã rừng cân bằng hơn.', 'Links to Ecosystem: diverse timber trees keep the forest community balanced.') }
        ]
      },

      practice: {
        questions: [
          mc('b8dl-p1', 'connect',
            q('Nối Nhân tố sinh thái: giả sử đi từ bìa rừng vào sâu trong rừng già tán kín, dây bìm thưa dần rồi gần như không còn. Nhân tố nào đổi nhiều nhất và gây ra điều đó?',
              'Link to Ecological factors: suppose walking from a forest edge into deep closed-canopy old growth, vines thin out and nearly vanish. Which factor shifts most and causes this?'),
            [
              [q('Đất trong rừng già ít mùn hơn bìa rừng nên dây bìm không đủ chất mà lớn', 'Old-forest soil has less humus than the edge, so the vine lacks nutrients to grow'),
                q('Rừng già có rất nhiều lá rụng. Vậy đất ở đó ít mùn hay nhiều mùn?', 'Old forest drops a great many leaves. Would its soil have little humus or plenty?')],
              [q('Trong rừng già mát hơn vài độ nên dây bìm gần như ngừng lớn hẳn lại', 'Old forest is a few degrees cooler, so the vine nearly stops growing'),
                q('Mát hơn chỉ vài độ, còn có một nhân tố giảm tới nhiều lần. Con nhìn lên tán xem?', 'It is only a few degrees cooler, but one factor falls many times over. What does the canopy tell you?')],
              [q('Ánh sáng giảm mạnh dưới tán rừng già khép kín nên dây bìm khó vươn lan mạnh', 'Light drops sharply under closed old-growth canopy so vines struggle to spread'),
                q('Vào sâu dưới tán rừng già kín, lượng ánh sáng xuống nền giảm rất mạnh nên dây bìm khó mọc rậm.', 'Under a closed old-growth canopy, light at the floor drops sharply so vines cannot thrive.'), true],
              [q('Trong rừng già không còn thân cây gỗ nào vừa cỡ để dây bìm bám vào mà leo lên cao', 'Deep old growth has no tall tree trunks left for the vine to climb'),
                q('Rừng già có thiếu thân cây gỗ không, hay chính những cây gỗ cao tán kín đã che mất gì?', 'Does an old forest lack tree trunks, or what do those tall closed canopies block?')]
            ],
            q('Khi đi từ bìa rừng vào sâu trong rừng già tán kín, nhân tố sinh thái thay đổi rõ nhất là ánh sáng. Tán rừng dày chặn phần lớn tia nắng nên dây bìm khó quang hợp và thưa dần.',
              'Moving from edge to deep closed-canopy forest, light drops most dramatically. Thick canopies block sunlight, so vines cannot photosynthesize well and fade away.'),
            { svg: figP1, alt: q('Mũi tên từ bìa rừng có bìm phủ sang rừng già tán kín ít bìm, hỏi nhân tố nào đổi mạnh nhất.', 'Arrow from vine-covered forest edge to deep closed-canopy wood, asking which factor shifts most.') }),
          mc('b8dl-p2', 'find-error',
            q('Bạn Kha nhìn vạt rừng khô dưới lớp dây bìm liền nói: "Bìm bôi cắm rễ vào thân cây gỗ để hút nhựa, giống hệt cây tầm gửi". Kha nhầm ở đâu?',
              'Seeing dry trees under a vine blanket, Kha says: "This vine drives roots into tree trunks to suck sap, just like mistletoe." Where is Kha wrong?'),
            [
              [q('Bìm bôi không cắm rễ mà hút nhựa qua chỗ thân dây ép sát vào vỏ cây', 'The vine has no roots in the tree but sucks sap where its stem presses on the bark'),
                q('Ép sát bên ngoài lớp vỏ thì có lấy được nhựa ở bên trong không?', 'Can a stem pressed against the outside of the bark reach the sap inside?')],
              [q('Cây tầm gửi cũng không cắm rễ vào thân cây chủ mà mọc rễ sâu xuống nền đất', 'Mistletoe does not tap host trunks either; it roots deeply in soil'),
                q('Tầm gửi mới là loài bám trên cành lấy nước và muối khoáng từ cây chủ — còn bìm bôi lấy nước ở đâu?', 'Mistletoe really taps host branches — where does the forest vine get its water instead?')],
              [q('Bìm bôi chỉ hút nhựa khi cây gỗ đã già yếu, cây còn khoẻ thì nó không hút được', 'The vine only taps sap from old, weak trees, because healthy ones can resist it'),
                q('Cây khoẻ hay yếu thì gốc của bìm vẫn nằm ở đâu, và nó lấy nước từ đó bằng gì?', 'Whether the tree is strong or weak, where is the base of the vine, and how does it get water there?')],
              [q('Bìm bôi tự mọc rễ dưới đất, chỉ quấn ngoài thân để leo lên chứ không hút nhựa cây', 'The vine roots in soil and climbs outside trunks without tapping tree sap'),
                q('Gốc bìm nằm trong đất để hút nước; nó chỉ tựa vào thân cây leo lên cạnh tranh ánh sáng, không hút nhựa.', 'The vine roots in soil for water and uses trunks only to climb for light, not for sap.'), true]
            ],
            q('Kha nhầm cách sống của bìm bôi với tầm gửi: bìm bôi cắm rễ xuống đất để tự lấy nước và chỉ quấn bên ngoài thân cây gỗ để leo lên giành ánh sáng, không đâm rễ hút nhựa cây.',
              'Kha confuses the vine with mistletoe: the vine roots in soil for its own water and only climbs outside trunks to compete for sunlight, without tapping tree sap.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Kha cho rằng bìm bôi cắm rễ vào thân hút nhựa như tầm gửi, hỏi Kha nhầm ở đâu.', 'Frame quoting Kha claiming the vine taps tree sap like mistletoe, asking where Kha is wrong.') }),
          mc('b8dl-p3', 'what-if',
            q('Giả sử người ta cắt đứt mọi gốc và rễ của dây bìm dưới đất nhưng để nguyên phần dây cùng lá trên tán cây gỗ. Vài tuần sau phần trên tán ra sao, vì sao?',
              'Suppose workers sever every vine stem and root in the ground while leaving the upper stems and leaves on the canopy. Weeks later, what happens up top and why?'),
            [
              [q('Phần lá trên tán vẫn xanh tốt mãi vì dây tự hút nhựa từ cành cây gỗ nuôi mình', 'The canopy leaves stay green forever by sucking sap from tree branches'),
                q('Dây bìm có đâm rễ vào cành cây gỗ hút nước được không khi gốc dưới đất đã bị cắt đứt?', 'Can vine stems tap water from tree branches once their ground roots are severed?')],
              [q('Phần dây và lá trên tán héo rồi khô dần vì bị cắt nguồn hút nước từ đất', 'Upper stems and leaves wilt and dry out because their soil water supply is cut'),
                q('Không còn nối với rễ dưới đất, phần dây trên cao không hút được nước nên sẽ héo khô dần.', 'Cut off from soil roots, the upper vine cannot draw water and wilts away.'), true],
              [q('Phần trên tán vẫn mọc tiếp vì lá còn quang hợp được nhờ nắng ở trên cao', 'The top keeps growing because its leaves can still photosynthesise in the high sun'),
                q('Quang hợp cần nắng và còn cần gì nữa? Thứ ấy đi từ đâu lên lá?', 'Photosynthesis needs sun and what else? Where does that reach the leaves from?')],
              [q('Phần trên tán sống nhờ nước mưa đọng trên lá, tới mùa khô mới bắt đầu héo', 'The top lives on rain held on its leaves and only wilts once the dry season comes'),
                q('Cây lấy phần lớn nước qua lá hay qua rễ?', 'Do plants take in most of their water through leaves or through roots?')]
            ],
            q('Khi mọi gốc và rễ dưới đất bị cắt đứt, phần dây trên tán không còn đường hút nước và muối khoáng từ đất (cũng không hút nhựa từ cây gỗ) nên vài tuần sau sẽ héo rồi khô dần.',
              'Once all ground stems and roots are cut, the canopy leaves lose their water supply from the soil (and cannot draw sap from the tree), so they wilt and dry within weeks.'),
            { svg: figP3, alt: q('Cây gỗ có dây bìm phủ tán với vạch cắt đứt mọi gốc rễ dưới đất, hỏi lá trên tán sẽ ra sao.', 'Vine-covered tree with a cut across all ground stems and roots, asking what happens to canopy leaves.') }),
          {
            id: 'b8dl-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử cây gỗ cao 12 m; dây bìm quấn vòng nên phải dài gấp 1,5 lần chiều cao cây; dây đã dài sẵn 200 cm; mỗi ngày dài thêm 8 cm. Còn bao nhiêu ngày thì tới ngọn?',
              'Suppose a tree is 12 m tall; spiraling around the trunk takes 1.5 times tree height; the vine is already 200 cm long and grows 8 cm daily. How many more days to reach the top?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi cây cao 12 m, đường vòng gấp 1,5 lần, đã dài sẵn 200 cm, mỗi ngày dài thêm 8 cm, hỏi còn bao nhiêu ngày tới ngọn.', 'Box showing 12 m tree, 1.5x spiral length, 200 cm already grown, 8 cm per day, asking remaining days to top.') },
            answer: 200, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 225, feedback: q('Con tính cả quãng đường từ gốc rồi; dây đã dài sẵn 200 cm, con đã trừ phần ấy chưa?', 'You divided the full distance from the ground; have you subtracted the 200 cm already grown?') },
              { value: 125, feedback: q('Con lấy thẳng chiều cao 12 m rồi; đề nói dây quấn vòng nên dài gấp 1,5 lần chiều cao cây nhé?', 'You used straight 12 m height; did the prompt say spiraling takes 1.5 times tree height?') },
              { value: 2, feedback: q('Chiều cao cho bằng mét còn tốc độ cho bằng xăngtimét; con đã đổi mét ra xăngtimét trước khi tính chưa?', 'Height is in metres while growth is in centimetres; did you convert metres to centimetres first?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: dài gấp 1,5 lần chiều cao -> đổi m ra cm -> trừ phần đã có -> chia cho 8 cm mỗi ngày nhé?', 'Recheck step by step: 1.5 times height -> convert m to cm -> subtract existing length -> divide by 8 cm/day?'),
            hint: q('Tính 12 · 1,5 ra số mét phải leo, đổi sang cm, trừ đi 200 cm đã có rồi chia cho 8 nhé?', 'Multiply 12 · 1.5 for total metres, convert to cm, subtract 200 cm already grown, then divide by 8?'),
            explain: q('Tổng chiều dài dây cần leo là 12 · 1,5 = 18 m = 1 800 cm. Quãng còn lại là 1 800 − 200 = 1 600 cm. Số ngày cần thêm là 1 600 : 8 = 200 ngày.',
              'Total spiral length is 12 · 1.5 = 18 m = 1 800 cm. Remaining length is 1 800 − 200 = 1 600 cm. Days needed: 1 600 ÷ 8 = 200 days.')
          },
          {
            id: 'b8dl-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc ngọn bìm chạm gốc cây tới khi cây gỗ bị khô.',
              'Put the 5 stages in order from a vine tip reaching a tree base to the tree drying out.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Ngọn bìm chạm gốc cây ở bìa rừng', 'A vine tip reaches a tree base at the forest edge') },
              { text: q('Dây quấn quanh thân cây mà leo lên', 'The vine spirals up the trunk to climb') },
              { text: q('Lá bìm trải kín phía trên tán cây', 'Vine leaves spread thickly across the canopy') },
              { text: q('Cây gỗ quang hợp ít dần đi', 'The timber tree photosynthesizes less and less') },
              { text: q('Cây gỗ yếu dần rồi khô héo', 'The timber tree weakens and dries out') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Ngọn bìm chạm gốc cây ở bìa rừng; dây quấn thân mà lên; lá bìm trải kín trên tán; cây gỗ quang hợp ít dần; cây gỗ yếu đi rồi khô.',
              'The vine tip meets the trunk base; it spirals up; its leaves blanket the canopy; the tree photosynthesizes less; finally the tree weakens and dries.')
          },
          mc('b8dl-p6', 'real-world',
            q('Bảng bốn cách chăm rừng giả sử (theo dõi hai năm): khu rừng cần ít nhất 70% cây gỗ con còn sống và bìm phủ lại không quá 20%. Chọn cách nào?',
              'Table of four supposed two-year forest-care plans: the reserve needs at least 70% young saplings alive and at most 20% vine regrowth. Which plan fits?'),
            [
              [q('Cách A, vì tỉ lệ cây gỗ con sống 85% là cao nhất trong cả bốn cách', 'Plan A, with 85% sapling survival, the highest figure shown'),
                q('Cách A có 85% cây con sống thật, nhưng bìm phủ lại tới 60% có đạt mức không quá 20% không?', 'Plan A saves 85% of saplings, yet does 60% vine regrowth stay at or below 20%?')],
              [q('Cách B, vì diện tích bìm phủ lại chỉ 5%, thấp nhất trong bảng', 'Plan B, with only 5% vine regrowth, the lowest in the table'),
                q('Cách B giảm bìm tốt thật, nhưng chỉ 30% cây con sống có đạt mức ít nhất 70% không?', 'Plan B keeps vines at 5%, yet does 30% sapling survival meet the at-least-70% target?')],
              [q('Cách C, với 80% cây con sống và 12% bìm phủ lại, đạt cả hai mức', 'Plan C, with 80% saplings alive and 12% vine regrowth, meeting both limits'),
                q('Cách C đạt đồng thời hai điều kiện: 80% cây con sống (≥ 70%) và 12% bìm phủ lại (≤ 20%).', 'Plan C passes both targets: 80% sapling survival (≥ 70%) and 12% vine regrowth (≤ 20%).'), true],
              [q('Cách D, vì 55% cây con sống và 30% bìm phủ lại nằm ở mức giữa bảng', 'Plan D, with 55% saplings alive and 30% vine regrowth in the middle'),
                q('So 55% với mốc ít nhất 70% và 30% với mốc không quá 20% xem cách D có đạt điều kiện nào không?', 'Compare 55% against at least 70% and 30% against at most 20% — does Plan D pass either?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: 80% cây con còn sống (≥ 70%) và 12% bìm phủ lại (≤ 20%). A để bìm phủ lại quá nhiều (60%), B chết quá nhiều cây con (30%), D trượt cả hai.',
              'Only Plan C meets both targets: 80% saplings alive (≥ 70%) and 12% vine regrowth (≤ 20%). A lets vines rebound (60%), B loses too many saplings (30%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách chăm rừng giả sử: A 85% và 60%; B 30% và 5%; C 80% và 12%; D 55% và 30%.', 'Table of four supposed care plans: A 85% and 60%; B 30% and 5%; C 80% and 12%; D 55% and 30%.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về vạt bìm mọc lại, phép thử ánh sáng trong vườn và câu hỏi của bạn.',
          'Three supposed cases on vine regrowth, a garden light test, and a friend’s question.'
        ),
        questions: [
          mc('b8dl-a1', 'real-world',
            q('Giả sử hai vạt cùng nắng cắt gốc cùng ngày; ba tháng sau vạt trái dày chồi mới, vạt phải rất ít; trước đó vạt trái nhiều dây bò đất. Nghi gì và kiểm sao?',
              'Suppose two equal sunny plots were cut the same day; three months later the left has dense shoots, the right few; the left had many ground runners. Suspect and test?'),
            [
              [q('Nghi dây bò đất có rễ riêng; gạt đất lần theo vài chục chồi ở hai vạt xem mọc từ đốt hay gốc cắt', 'Suspect rooted ground runners; trace dozens of shoots in soil across both plots'),
                q('Gạt đất lần theo nhiều chồi ở cả hai vạt giúp kiểm tra trực tiếp xem chồi mới nảy từ đốt có rễ hay từ gốc đã cắt.', 'Tracing dozens of shoots in both plots directly tests whether regrowth came from rooted runner nodes or cut stumps.'), true],
              [q('Nghi đất vạt trái tốt hơn; xúc một xẻng đất ở mỗi vạt đem so màu với nhau rồi kết luận ngay tại chỗ', 'Suspect richer soil on the left; dig one spade from each plot, compare the colours and conclude'),
                q('Đất tốt có thể giúp chồi lớn nhanh, nhưng màu đất có cho biết chồi mọc ra từ đâu không?', 'Rich soil may speed the shoots, but does soil colour show where the shoots come from?')],
              [q('Nghi hạt bìm rụng ở vạt trái nhiều hơn; đếm số hoa còn sót lại ở hai vạt trong một buổi sáng', 'Suspect more seeds fell on the left; count the flowers left on both plots in one morning'),
                q('Đếm xong thì biết hoa nhiều hay ít. Đã biết chồi mọc từ hạt hay từ dây chưa?', 'Counting tells you how many flowers there are. Does it show if shoots come from seeds or stems?')],
              [q('Nghi đội cắt vạt trái làm không kĩ; hỏi lại từng người xem hôm ấy đã cắt hết gốc hay chưa', 'Suspect the left crew was careless; ask each worker whether every stem was cut that day'),
                q('Hỏi thì được lời kể. Có cách nào nhìn thẳng vào chỗ chồi mọc ra không?', 'Asking gives you a story. Is there a way to look straight at where the shoots start?')]
            ],
            q('Nghi các đoạn dây bò sát đất ở vạt trái đã mọc rễ riêng ở đốt nên dù cắt gốc chính vẫn nảy chồi mạnh. Kiểm bằng cách chọn vài chục chồi, gạt đất lần theo xem chúng mọc từ đốt có rễ hay từ gốc đã cắt rồi so hai vạt.',
              'Suspect ground runners in the left plot already rooted at their nodes and kept sprouting after main stems were cut. Trace dozens of shoots in the soil to check rooted nodes versus cut stumps across both plots.'),
            { svg: figA1, alt: q('Hai vạt rừng sau ba tháng: vạt trái xanh kín chồi mới, vạt phải ít chồi, hỏi nghi gì và kiểm sao.', 'Two forest plots after three months: left full of shoots, right sparse, asking what to suspect and test.') }),
          mc('b8dl-a2', 'real-world',
            q('Giả sử một nhóm nghiên cứu muốn biết ánh sáng nhiều hay ít ảnh hưởng tốc độ dài ra của bìm thế nào. Bày phép thử thế nào cho công bằng?',
              'Suppose researchers want to test how sunlight level affects how fast the vine lengthens. How should they design a fair test?'),
            [
              [q('Trồng bìm ngoài rừng tự do không rào chắn, chỗ nắng thì tưới nhiều nước hơn hẳn chỗ râm cho dễ lớn', 'Plant vines loose in an unfenced forest, giving sunny spots far more water than shady spots'),
                q('Đổi cả lượng nước lẫn ánh sáng làm sai phép thử, lại thêm nguy cơ làm bìm lan ra ngoài tự do.', 'Changing water alongside light spoils a fair test, and unfenced planting risks uncontrolled spread.')],
              [q('Chỉ trồng đúng hai chậu: một chậu dây dài ngoài nắng, một chậu dây ngắn trong bóng râm rồi ngắm bằng mắt', 'Grow only two pots: one long cutting in sun and one short cutting in shade, eyeballing growth'),
                q('Khác cỡ ban đầu và chỉ có một chậu mỗi mức khiến kết quả thiếu công bằng và dễ sai lệch.', 'Different starting sizes and just one pot per group make the test unfair and noisy.')],
              [q('Dùng đất cát cho nhóm ngoài nắng, đất giàu mùn cho nhóm che lưới rồi đo một lần sau nửa năm', 'Use sandy soil in full sun and rich compost under shade nets, measuring once after six months'),
                q('Đổi cả loại đất lẫn ánh sáng thì sao tách được tác động riêng của ánh sáng lên tốc độ dài ra?', 'Changing soil type together with light hides how much light alone changed growth speed.')],
              [q('Đoạn dây cùng cỡ, cùng chậu, đất, nước trong vườn có rào; chỉ đổi số lớp lưới che; mỗi mức nhiều chậu; đo ngọn mỗi tuần', 'Equal cuttings, pots, soil and water in a fenced garden; vary only shade nets weekly'),
                q('Giữ cố định giống, cỡ, đất, nước trong vườn rào kín và chỉ đổi số lớp lưới che với nhiều chậu là phép thử công bằng.', 'Holding cutting size, pots, soil and water constant in a fenced garden while varying only shade layers across many pots is fair.'), true]
            ],
            q('Phép thử công bằng dùng đoạn dây cùng cỡ, cùng chậu, cùng đất và lượng nước trong vườn có rào; chỉ đổi số lớp lưới che nắng; mỗi mức nhiều chậu và đo chiều dài ngọn đều đặn mỗi tuần.',
              'A fair test uses equal-sized cuttings, identical pots, soil and water in a fenced garden, varies only shade-net layers across multiple pots per level, and measures tip growth weekly.'),
            { svg: figA2, alt: q('Hai khung trung tính nhóm chậu A và nhóm chậu B, hỏi cách thử công bằng tốc độ dài ra của bìm theo ánh sáng.', 'Two neutral frames pot set A and pot set B, asking how to fairly test vine growth speed under different light.') }),
          {
            id: 'b8dl-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Bạn con thấy vạt rừng phủ đầy bìm liền nói: "Bìm cũng là cây xanh, rừng xanh là được rồi, cắt làm gì?". Con trả lời bạn thế nào?',
              'Seeing a vine-covered slope, your friend says: "The vine is a green plant too—as long as the forest looks green, why cut it?" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi của bạn: bìm cũng là cây xanh, rừng xanh là được rồi, cắt làm gì, hỏi con trả lời sao.', 'Neutral frame quoting the friend asking why cut vines if they are green too, asking how you reply.') },
            points: [
              q('Rừng khoẻ cần nhiều loài cây gỗ tạo tầng tán, không chỉ một tấm dây phủ kín.', 'A healthy wood needs varied timber trees in layers, not one vine blanket.'),
              q('Bìm bùng quá mức làm cây gỗ chết, quần xã rừng giảm đa dạng và mất cân bằng.', 'Overgrown vines kill trees, shrinking community diversity and balance.'),
              q('Bìm không phải cây xấu, nó vẫn là thức ăn và chỗ ở của vài con vật; chỉ cần giữ vừa phải.', 'The vine is not evil—some animals use it—so the goal is keeping balance.')
            ],
            model: q(
              'Bìm không phải cây xấu, nó vẫn là thức ăn và chỗ ở của vài con vật. Nhưng rừng khoẻ cần nhiều loài cây gỗ tạo tầng tán bền vững. Nếu để bìm bùng lên phủ kín làm cây gỗ chết hàng loạt, quần xã rừng mất đa dạng và mất cân bằng, nên kiểm lâm phải cắt bớt để giữ mức vừa phải.',
              'The vine is not an evil plant—some animals use it for food and shelter. Yet a healthy forest needs varied timber trees in layers. When vines smother trees widely, community diversity and balance drop, so rangers trim them to keep things in check.'
            ),
            explain: q('Câu trả lời cần chỉ ra rừng khoẻ cần nhiều loài cây gỗ chứ không chỉ một màu xanh đơn điệu; bìm vẫn có vai trò với vài con vật nên mục tiêu là giữ cân bằng quần xã.',
              'A strong reply notes that healthy woods need diverse timber trees rather than one green blanket; since the vine still supports some wildlife, the goal is restoring community balance.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: tìm một cây leo quanh nhà (mướp, bầu, đậu hoặc trầu bà), đánh dấu ngọn bằng sợi chỉ, ba ngày sau đo xem dài thêm bao nhiêu xăngtimét, vẽ cách nó bám (quấn thân, tua cuốn hay rễ bám) rồi viết 2 câu.',
          'At-home task: find a climbing plant near home (luffa, gourd, bean or pothos), tie a loose thread at its tip, measure how many centimetres it grows after three days, sketch how it clings (twining, tendrils or clinging roots), and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'b8dl-r1', front: q('Vì sao dây bìm bôi thân mảnh lại leo nhanh và vượt lên trên cây gỗ lớn?', 'Why can a slender forest vine climb fast and overtop tall timber trees?'),
            back: q('Cây gỗ tốn nhiều chất hữu cơ làm thân to cứng, còn dây bìm mượn thân cây khác làm chỗ tựa nên dồn sức dài ra và làm lá.', 'Timber trees invest heavily in thick trunks, whereas vines lean on other trunks and spend energy lengthening and making leaves.') },
          { id: 'b8dl-r2', front: q('Cây gỗ bị bìm phủ kín tán chết vì bị siết thân hay vì lí do khác?', 'Do vine-blanketed timber trees die from strangling stems or another cause?'),
            back: q('Thân dây mềm không siết chết thân gỗ; chính lớp lá dày trên tán chặn ánh sáng khiến cây gỗ không quang hợp đủ và cạn chất dự trữ.', 'Soft vine stems do not crush the trunk; the dense canopy sheet blocks light so the tree starves of photosynthesis.') },
          { id: 'b8dl-r3', front: q('Bìm bôi khác cây tầm gửi ở điểm nào về cách lấy nước và chất dinh dưỡng?', 'How does the forest vine differ from mistletoe in getting water and nutrients?'),
            back: q('Bìm bôi cắm rễ xuống đất tự hút nước và chỉ quấn ngoài thân cây để leo, không đâm rễ vào thân cây hút nhựa như tầm gửi.', 'The vine roots in soil for its own water and only climbs outside trunks, never tapping tree sap like mistletoe.') },
          { id: 'b8dl-r4', front: q('Vì sao cắt dây bìm một lần ở bìa rừng thường chưa đủ giữ rừng lâu dài?', 'Why is cutting vines once at the forest edge usually not enough for lasting control?'),
            back: q('Đốt dây bò sát đất có thể mọc rễ nảy chồi mới, nên cần cắt lặp lại nhiều lần kết hợp trồng thêm cây gỗ cho tán rừng sớm khép kín.', 'Grounded runner nodes can root and resprout, so repeated cutting plus planting trees to close the canopy works best.') },
          { id: 'b8dl-r5', front: q('Cần nhớ quy tắc an toàn nào khi gặp vạt rừng có nhiều dây bìm bôi?', 'What safety rules matter near vine-covered forest patches?'),
            back: q('Không vào rừng một mình, không tự cắt hay kéo dây vì cành khô dễ rơi; việc cắt, dùng thuốc là của kiểm lâm; không đốt.', 'Never enter the forest alone or cut and pull vines as dead branches may fall; rangers handle cutting and treatments; never burn.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

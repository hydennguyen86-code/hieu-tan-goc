/*
 * Lesson: b8-hermit-crab — Ốc mượn hồn: sao cả đám xếp hàng đổi vỏ? /
 * Hermit crabs: why do they line up to swap shells?
 * Bài mở rộng phần Môi trường sống, Nhân tố sinh thái và Quần thể sinh vật (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-sn-why: b8sn-c1 b8sn-p1 b8sn-p2 b8sn-p3 b8sn-a1
 * - b8-sn-act: b8sn-c2 b8sn-p4 b8sn-p5 b8sn-p6 b8sn-a2 b8sn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Lewis & Rotjan, Ethology 2009, https://doi.org/10.1111/j.1439-0310.2009.01626.x [tóm tắt]:
 *   thả 1 vỏ trống cho nhóm 8 con -> trung bình khoảng 3 con (3,2) đổi vỏ; vỏ hư không con nào dọn vô;
 *   thêm nhiều vỏ ra đảo làm cả đàn bớt chật.
 * - Rotjan, Chabot & Lewis, Behavioral Ecology 2010,
 *   https://academic.oup.com/beheco/article-abstract/21/3/639/220022 [trích]:
 *   con gặp vỏ quá to nằm chờ gần đó từ vài phút tới hơn 1 giờ; có lúc tới 20 con cùng chờ.
 * - Cotton et al., Animal Behaviour 2025, https://doi.org/10.1016/j.anbehav.2025.123347 [trích]:
 *   bãi biển Costa Rica, coi 714 con thì cả 714 con ở vỏ tự nhiên, khoảng 30% (30,1%) vỏ mòn hoặc hư;
 *   vỏ ốc ngoài tự nhiên rất thiếu và truyền qua nhiều đời.
 * Lưu ý: các số liệu trên đo trên loài ốc mượn hồn ở Mỹ và Costa Rica, không gán cho loài ở Việt Nam.
 *
 * Quy ước số liệu: các tình huống trò 1 và các câu c1, c2, p3, p4, p6, a1, a2 đều là số liệu giả sử
 * cho học sinh luyện tập (ghi rõ trên màn hình). Hình SVG, câu hỏi và trò chơi tự biên soạn mới,
 * không dùng lại hay chuyển thể tài nguyên bên thứ ba.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-hermit-crab/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    shellSpiral = D.shellSpiral, hermitCrab = D.hermitCrab;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SAND = '#fef3c7', SAND_LIGHT = '#fef9c3', SEA = '#bae6fd',
    CRAB = '#f97316', CRAB_BIG = '#ea580c', CRAB_STROKE = '#9a3412', SHELL = '#d6b48c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|g|phút|giờ|câu|vỏ|con|hộp|món|tháng|năm|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|g|min|minutes?|hours?|cases?|shells?|crabs?|boxes?|objects?|months?|years?|days?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(16, 20, 214, 114, SAND, AMBER, 1.8, 10) +
    rect(16, 134, 214, 30, SEA, SURF, 1.5, 8) +
    shellSpiral(54, 86, 18, { empty: true }) +
    hermitCrab(106, 88, 0.85) +
    hermitCrab(154, 92, 0.68) +
    hermitCrab(194, 95, 0.54) +
    go(236, 92, 260, 92, SURF, 5) +
    rect(266, 30, 116, 126, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(324, 108, '?', RED, 40) +
    lab(122, 202, 'xếp bên vỏ to', 'by big shell', BLUE) +
    lab(324, 202, 'vì sao?', 'why?', RED),
    238
  );

  /* ---------- learning chain 1: growth, lineup, chain swap ---------- */
  var figGrow = card(
    rect(16, 20, 168, 140, SAND_LIGHT, AMBER, 1.8, 10) +
    hermitCrab(100, 92, 1.15) +
    go(190, 90, 212, 90, SLATE, 4) +
    rect(218, 20, 166, 140, SAND_LIGHT, AMBER, 1.8, 10) +
    shellSpiral(314, 92, 14, { empty: false }) +
    dot(290, 94, 10, CRAB, CRAB_STROKE) +
    oval(274, 86, 10, 6.5, CRAB_BIG, CRAB_STROKE, -12) +
    lab(100, 204, 'còn nhỏ: vừa', 'small: fits', BLUE) +
    lab(300, 204, 'lớn lên: chật', 'grown: tight', RED),
    244
  );

  var figLineup = card(
    rect(16, 20, 368, 114, SAND, AMBER, 1.8, 10) +
    rect(16, 134, 368, 30, SEA, SURF, 1.5, 8) +
    shellSpiral(68, 86, 21, { empty: true }) +
    hermitCrab(156, 88, 1.0) +
    hermitCrab(242, 92, 0.82) +
    hermitCrab(318, 96, 0.66) +
    go(136, 54, 84, 54, SLATE, 3.6) +
    go(226, 54, 174, 54, SLATE, 3.6) +
    lab(200, 206, 'xếp cỡ đổi vỏ nối tiếp', 'line up for chain swap', BLUE),
    246
  );

  var figAfter = card(
    rect(16, 20, 368, 114, SAND, AMBER, 1.8, 10) +
    rect(16, 134, 368, 30, SEA, SURF, 1.5, 8) +
    hermitCrab(82, 86, 1.1) +
    hermitCrab(174, 90, 0.9) +
    hermitCrab(258, 94, 0.74) +
    shellSpiral(336, 98, 12, { empty: true }) +
    lab(200, 206, 'đổi xong: dư vỏ nhỏ nhất', 'done: smallest shell left', GREEN),
    246
  );

  /* ---------- learning chain 2: real US & Costa Rica numbers ---------- */
  var figUs8 = card(
    rect(16, 20, 368, 140, '#ffffff', LINE, 1.8, 10) +
    dot(64, 90, 15, CRAB, CRAB_STROKE) +
    dot(102, 90, 15, CRAB, CRAB_STROKE) +
    dot(140, 90, 15, CRAB, CRAB_STROKE) +
    dot(178, 90, 15, '#cbd5e1', SLATE) +
    dot(216, 90, 15, '#cbd5e1', SLATE) +
    dot(254, 90, 15, '#cbd5e1', SLATE) +
    dot(292, 90, 15, '#cbd5e1', SLATE) +
    dot(330, 90, 15, '#cbd5e1', SLATE) +
    same(102, 54, '~3 / 8', CRAB_STROKE, 24) +
    lab(200, 204, 'Mỹ: 1 vỏ giúp ~3 con đổi', 'US: 1 shell helps ~3 swap', BLUE),
    244
  );

  var figUs20 = card(
    rect(16, 20, 168, 140, SAND, AMBER, 1.8, 10) +
    same(100, 100, '20', CRAB_STROKE, 38) +
    rect(216, 20, 168, 140, '#e0f2fe', SURF, 1.8, 10) +
    S.t(300, 100, '> 1\u00a0giờ', '> 1\u00a0h', { size: 30, weight: 800, fill: BLUE }) +
    lab(100, 204, 'tới 20 con tụ', 'up to 20 wait', CRAB_STROKE) +
    lab(300, 204, 'hơn 1 giờ', 'over 1 hour', BLUE),
    244
  );

  var figCr714 = card(
    rect(16, 20, 368, 140, '#ffffff', LINE, 1.8, 10) +
    rect(44, 82, 218, 44, SHELL, '#855832', 2, 6) +
    rect(262, 82, 94, 44, '#fed7aa', CRAB_STROKE, 2, 6) +
    same(152, 66, '~70%', '#855832', 22) +
    same(309, 66, '~30%', RED, 22) +
    lab(200, 204, 'Costa Rica: ~30% vỏ hư', 'Costa Rica: ~30% worn', RED),
    244
  );

  /* ---------- summary figure ---------- */
  var figSummary = card(
    rect(16, 18, 168, 106, SAND, AMBER, 1.8, 10) +
    shellSpiral(56, 72, 16, { empty: true }) +
    hermitCrab(114, 74, 0.78) +
    hermitCrab(156, 78, 0.58) +
    rect(216, 18, 168, 106, '#f8fafc', LINE, 1.8, 10) +
    rect(236, 56, 90, 28, SHELL, '#855832', 1.6, 5) +
    rect(326, 56, 38, 28, '#fed7aa', CRAB_STROKE, 1.6, 5) +
    path('M200,140 V260', '#cbd5e1', 2) +
    lab(100, 170, 'ở nhờ vỏ ốc', 'borrowed home', BLUE) +
    lab(300, 170, 'đổi nối tiếp', 'chain swap', AMBER) +
    lab(100, 228, 'cần vỏ rộng', 'needs room', GREEN) +
    lab(300, 228, 'giữ vỏ ở bãi', 'leave shells', RED),
    270
  );

  /* ---------- question figures (neutral, no answers) ---------- */
  var figC1 = card(
    rect(16, 20, 214, 114, SAND, AMBER, 1.8, 10) +
    rect(16, 134, 214, 30, SEA, SURF, 1.5, 8) +
    shellSpiral(84, 86, 26, { empty: true }) +
    hermitCrab(170, 96, 0.65) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'vỏ to quá: sao chờ bên?', 'too wide: why wait by it?', BLUE),
    244
  );

  var figC2 = card(
    rect(16, 20, 214, 140, SAND_LIGHT, AMBER, 1.8, 10) +
    shellSpiral(78, 90, 22, { empty: true }) +
    shellSpiral(168, 90, 22, { empty: true, hole: true }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'kiểm vỏ lành hay thủng?', 'test intact vs. holed?', BLUE),
    244
  );

  var figP1 = card(
    rect(16, 20, 214, 140, SAND_LIGHT, AMBER, 1.8, 10) +
    hermitCrab(64, 92, 0.78, { flip: true }) +
    shellSpiral(123, 92, 16, { empty: true }) +
    hermitCrab(182, 92, 0.78) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'hai con giành 1 vỏ: gì?', 'two crabs, 1 shell: tie?', BLUE),
    244
  );

  var figP2 = card(
    rect(16, 20, 214, 140, SAND, AMBER, 1.8, 10) +
    rect(30, 50, 86, 86, '#ffffff', SLATE, 1.8, 10) +
    shellSpiral(58, 82, 11, { empty: true }) +
    shellSpiral(90, 84, 10, { empty: true }) +
    shellSpiral(74, 112, 11, { empty: true }) +
    hermitCrab(176, 98, 0.85) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'nhặt hết vỏ: sai ở đâu?', 'taking shells: what flaw?', RED),
    244
  );

  var figP3 = card(
    rect(16, 20, 214, 114, SAND, AMBER, 1.8, 10) +
    rect(16, 134, 214, 30, SEA, SURF, 1.5, 8) +
    shellSpiral(76, 84, 16, { empty: true, crack: true }) +
    hermitCrab(164, 88, 0.85, { crack: true }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'hết ốc biển: sao nữa?', 'no sea snails: what next?', RED),
    244
  );

  /* figP4: 4 data tiles + ?, zero answer/intermediates (24, 72, 8, 10) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 40, 'bãi 80 con', '80 crabs', INK) +
    rect(206, 14, 186, 64, '#fed7aa', CRAB_STROKE, 2, 10, ' class="p4-tile"') +
    lab(299, 40, '30% vỏ chật', '30% tight', CRAB_STROKE) +
    rect(8, 88, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 114, '1 vỏ: 3 con', '1 helps 3', BLUE) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile" stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cần ít nhất mấy vỏ?', 'at least how many shells?', RED),
    236
  );

  /* figP5: ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6: 4 empty shells table, neutral white rows, no collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '6', '4'],
      ['B', '22', '45'],
      ['C', '14', '12'],
      ['D', '9', '28']
    ];
    var s = lab(64, 28, 'Vỏ', 'Shell', INK) +
      lab(196, 28, 'Miệng (mm)', 'Width (mm)', BLUE) +
      lab(326, 28, 'Nặng (g)', 'Mass (g)', AMBER) +
      path('M8,58 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 64 + 58 * i;
      s += rect(8, y0, 384, 52, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(64, y0 + 34, r[0], INK) +
        same(196, y0 + 34, r[1], INK) +
        same(326, y0 + 34, r[2], INK);
    });
    return card(s + lab(200, 330, 'vỏ nào vừa miệng và nhẹ?', 'which shell fits both?', BLUE), 368);
  })();

  var figA1 = card(
    rect(16, 20, 102, 140, SAND, AMBER, 1.8, 10) +
    hermitCrab(68, 76, 0.72, { crack: true }) +
    hermitCrab(68, 126, 0.72, { crack: true }) +
    rect(128, 20, 102, 140, SAND_LIGHT, AMBER, 1.8, 10) +
    hermitCrab(180, 100, 0.78) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'kiểm nguyên nhân vỏ nứt?', 'test cracked-shell cause?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 20, 214, 140, SAND_LIGHT, AMBER, 1.8, 10) +
    shellSpiral(78, 90, 22, { fill: '#78350f', stroke: '#451a03' }) +
    shellSpiral(168, 90, 22, { empty: true }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'vỏ tối hay sáng: thử sao?', 'dark or light: how test?', BLUE),
    244
  );

  var figA3 = card(
    rect(16, 20, 214, 114, SAND, AMBER, 1.8, 10) +
    rect(16, 134, 214, 30, SEA, SURF, 1.5, 8) +
    hermitCrab(96, 86, 1.05) +
    shellSpiral(176, 94, 15, { empty: true }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'em nhỏ đòi kéo: nói sao?', 'child pulls it: say what?', BLUE),
    244
  );

  var altGrow = q('Bên trái là con ốc mượn hồn còn nhỏ ở vừa vỏ; bên phải là con vật lớn lên làm vỏ cũ trở nên chật.',
    'Left: a small hermit crab fitting its shell; right: the grown crab outgrowing the old shell.');
  var altLineup = q('Một vỏ trống lớn màu trắng ở bên trái và ba con ốc mượn hồn xếp hàng từ lớn tới nhỏ có mũi tên xám chỉ hướng dọn vỏ.',
    'A large white empty shell on the left with three hermit crabs lined up big to small and grey arrows showing the swap.');
  var altAfter = q('Ba con ốc mượn hồn đã dọn sang vỏ rộng hơn, còn lại vỏ nhỏ nhất màu trắng nằm trống bên phải.',
    'Three hermit crabs now in roomier shells, with the smallest white shell left empty on the right.');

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
    id: 'b8-hermit-crab',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng Quần thể và Nhân tố sinh thái: vì sao ốc mượn hồn xếp hàng đổi vỏ nối tiếp và vai trò của vỏ ốc trống trên bãi biển.',
      'An extension on Populations and Ecological factors: why hermit crabs line up for chain shell-swaps and why empty beach shells matter.'
    ),
    terms: [
      q('ốc mượn hồn', 'hermit crab'),
      q('giáp xác', 'crustacean'),
      q('đổi vỏ nối tiếp', 'chain shell-swap'),
      q('quần thể', 'population'),
      q('cạnh tranh cùng loài', 'intraspecific competition'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('môi trường sống', 'habitat'),
      q('nơi ở', 'shelter')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Thế giới ĐỘNG VẬT', verified: '2027-01-01',
        title: q('Ốc mượn hồn, chuyên gia ở nhờ vỏ ốc (ngắm ở bãi rồi để lại, đừng bắt về nuôi)',
          'Hermit crabs, experts at borrowed homes (in Vietnamese; observe on the beach and leave them there)'),
        url: 'https://www.youtube.com/watch?v=SNcWnH7nRCg'
      },
      {
        kind: 'video', lang: 'en', source: 'BBC Earth', verified: '2027-01-01',
        title: q('Ốc mượn hồn xếp hàng đổi vỏ (tiếng Anh)', 'Crabs trade shells in the strangest way'),
        url: 'https://www.youtube.com/watch?v=f1dnocPQXDQ'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trên bãi biển, sóng vừa đưa một chiếc vỏ ốc trống lớn dạt lên bờ cát. Ít lâu sau, mấy con **ốc mượn hồn** bò tới xếp thành hàng từ lớn tới nhỏ ngay bên cạnh.',
          'On a sandy beach, waves wash a large empty snail shell ashore. Soon several **hermit crabs** gather and line up from largest to smallest right beside it.'
        ),
        prompt: q(
          'Theo con, vì sao mấy con ốc mượn hồn lại xếp hàng bên chiếc vỏ trống lớn như vậy?',
          'Why do you think those hermit crabs line up beside the large empty shell?'
        ),
        figure: {
          svg: figHook,
          alt: q('Bãi cát ven biển có một vỏ trống lớn màu trắng và ba con ốc mượn hồn xếp hàng từ lớn tới nhỏ bên cạnh, mũi tên chỉ sang dấu hỏi.',
            'A sandy beach with a large white empty shell and three hermit crabs lined up big to small beside it, pointing to a question mark.')
        },
        options: [
          { text: q('Để lần lượt đổi sang vỏ rộng hơn vừa thân.', 'To move in turn into roomier shells.') },
          { text: q('Để đứng thành hàng dài chắn gió biển thổi bay vỏ.', 'To form a long wall blocking sea wind from blowing shells.') },
          { text: q('Để cùng kéo vỏ trống ra giữa biển làm phao nổi.', 'To drag the empty shell offshore as a floating raft.') }
        ],
        answer: 0,
        reveal: q(
          'Ốc mượn hồn không tự làm ra vỏ mà ở nhờ vỏ ốc biển. Khi thân lớn lên, vỏ cũ không lớn theo nên nó phải đổi vỏ rộng hơn. Gặp vỏ trống to, nhiều con có thể xếp theo cỡ để đổi vỏ nối tiếp.',
          'Hermit crabs do not grow their own shells; they borrow empty snail shells. Because shells cannot grow with their body, crabs must upgrade. Around a big empty shell, several may line up for a chain swap.'
        )
      },
      explore: {
        intro: q(
          'Mốc 30 phút và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 30-min baseline and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'
        ),
        widget: 'b8-hermit-crab/lab',
        tasks: [
          {
            id: 'b8sn-t1', auto: true,
            text: q('Mở Vỏ trống mau có chủ hay lâu có chủ? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open Empty shell: claimed fast or slow? Get 4 cases right on the first guess.')
          },
          {
            id: 'b8sn-t2', auto: true,
            text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open What does this clue tell? Get 4 cases right on the first guess.')
          },
          {
            id: 'b8sn-t3', auto: false,
            text: q('Tự trả lời rồi đánh dấu: yếu tố nào làm vỏ trống mau có chủ hơn, lâu hơn, hay gần như vẫn thế?',
              'Answer for yourself, then tick: which changes make an empty shell get claimed faster, slower, or about the same?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'callout', kind: 'myth',
            text: q('Ốc mượn hồn là con ốc tự làm ra vỏ? Không. Nó là động vật giáp xác có bụng mềm, ở nhờ vỏ ốc biển bỏ trống.',
              'Are hermit crabs snails that make their own shells? No. They are soft-bellied crustaceans borrowing empty sea snail shells.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Vỏ ốc mượn hồn lớn dần theo thân nó? Không. Vỏ cũ không lớn thêm nên mỗi khi thân lớn ra, nó phải đổi vỏ mới.',
              'Does a hermit crab shell grow with its body? No. Old shells cannot grow, so the crab must switch to a wider shell.')
          },
          {
            type: 'chain',
            title: q('Cơ chế đổi vỏ nối tiếp', 'How chain shell-swapping works'),
            items: [
              {
                svg: figGrow, alt: altGrow,
                text: q('Thân lớn dần làm vỏ cũ chật, con vật cần **nơi ở** mới rộng hơn để che bụng mềm.',
                  'As the body grows, the old shell gets tight and the crab needs roomier **shelter**.')
              },
              {
                svg: figLineup, alt: altLineup,
                text: q('Gặp vỏ trống lớn, nhiều con trong **quần thể** có thể tụ lại và xếp hàng theo cỡ.',
                  'Around a large empty shell, several crabs in the **population** may line up by size.')
              },
              {
                svg: figAfter, alt: altAfter,
                text: q('Con lớn dọn vô vỏ mới, con kế dọn vô vỏ vừa bỏ: đó là **đổi vỏ nối tiếp**.',
                  'The largest moves into the new shell and the next takes its old one: a **chain shell-swap**.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('b8sn-c1', 'explain',
              q('Giả sử một vỏ trống rất to dạt vô bờ. Con ốc mượn hồn nhỏ chui thử thấy rộng quá, chui ra rồi nằm sát bên cả tiếng. Vì sao nó làm vậy?',
                'Suppose a huge empty shell washes ashore. A small hermit crab tries it, finds it far too wide, leaves, yet stays beside it for an hour. Why?'),
              [
                [q('Nó đợi sóng đánh nhỏ chiếc vỏ lại cho vừa thân mình', 'It waits for waves to shrink the shell to fit its body'),
                  q('Sóng biển có làm vỏ ốc thu nhỏ lại vừa cỡ con vật không?', 'Can ocean waves shrink a hard snail shell down to fit the crab?')],
                [q('Nó giữ vỏ đó để ăn rêu mọc bên trong lòng vỏ trống', 'It guards the shell to eat moss growing inside the spiral'),
                  q('Nó vừa chui thử đo cỡ vỏ hay đang kiếm ăn bên trong?', 'Did it just test the shell size, or was it foraging inside?')],
                [q('Nó đợi con lớn hơn tới dọn vô, để lại vỏ gần cỡ mình', 'It waits for a larger crab to swap and leave a closer shell'),
                  q('Khi con lớn dọn vô vỏ to, vỏ cũ nó bỏ ra sẽ gần cỡ hơn với con nhỏ.', 'Once a bigger crab upgrades, its vacated shell is closer to the small crab\'s size.'), true],
                [q('Nó bị kẹt càng ở mép vỏ nên không thể bò đi xa được', 'Its claw got stuck on the rim so it cannot walk away'),
                  q('Đọc lại đề: nó chui ra rồi mới nằm bên. Vậy nó có bị kẹt không?', 'Read again: it climbed out before lying beside the shell. So is it stuck?')]
              ],
              q('Vỏ mới quá rộng không ở ngay được, nhưng sẽ hút con lớn hơn tới. Khi con lớn dọn vô, vỏ cũ nó bỏ lại có thể vừa với con nhỏ đang chờ.',
                'The huge shell is too wide to use directly, yet it draws a larger crab. When that crab upgrades, its old shell may fit the waiting small crab.'),
              {
                svg: figC1,
                alt: q('Vỏ trống rất to màu trắng trên bãi cát và một con ốc mượn hồn nhỏ nằm sát bên, bên phải là khung dấu hỏi.',
                  'A very large white empty shell on the sand with a small hermit crab staying beside it, next to a question mark box.')
              })
          },
          {
            type: 'chain',
            title: q('Số đo ngoài đời ở Mỹ và Costa Rica', 'Field numbers from the US and Costa Rica'),
            items: [
              {
                svg: figUs8,
                alt: q('Tám chấm tròn đại diện nhóm 8 con trong nghiên cứu ở Mỹ, trong đó 3 chấm màu cam đổi được vỏ.',
                  'Eight dots representing a group of 8 crabs in the US study, with 3 orange dots swapping shells.'),
                text: q('Thử ở Mỹ (8 con, 1 vỏ): khoảng 3 con (3,2) đổi vỏ; thêm vỏ bớt chật.',
                  'US test (8 crabs, 1 shell): about 3 (3.2) swap; more shells ease crowding.')
              },
              {
                svg: figUs20,
                alt: q('Hai thẻ số liệu quan sát ở Mỹ: tới 20 con cùng tụ lại và thời gian hơn 1 giờ.',
                  'Two US field cards: up to 20 crabs gathering together for over 1 hour.'),
                text: q('Loài ở Mỹ: quanh 1 vỏ lớn có lúc tới 20 con tụ từ vài phút tới hơn 1 giờ.',
                  'US study: around 1 big shell, up to 20 crabs gathered for minutes to >1 hour.')
              },
              {
                svg: figCr714,
                alt: q('Thanh ngang số liệu 714 con ở Costa Rica: khoảng 70 phần trăm vỏ lành và khoảng 30 phần trăm vỏ mòn hoặc hư.',
                  'Bar chart of 714 crabs in Costa Rica: roughly 70 percent intact and 30 percent worn or damaged shells.'),
                text: q('Costa Rica: 714 con đều ở vỏ tự nhiên, ~30% (30,1%) mòn hư, truyền nhiều đời.',
                  'Costa Rica: all 714 used natural shells, ~30% (30.1%) worn, reused for generations.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Chơi ở bãi biển phải có người lớn, không ra chỗ nước sâu; không thò tay vô hốc đá; coi bằng mắt rồi để con vật và vỏ trống lại chỗ cũ.',
              'Visit the beach with an adult, stay out of deep water, keep hands out of rock crevices, and leave crabs and empty shells where you found them.')
          },
          {
            type: 'check',
            question: mc('b8sn-c2', 'real-world',
              q('Giả sử muốn kiểm xem ốc mượn hồn có chê vỏ thủng lỗ không. Cách thử nào đáng tin nhất?',
                'Suppose you want to test whether hermit crabs reject holed shells. Which test is most reliable?'),
              [
                [q('30 con cùng cỡ ở khay giống nhau, 1 vỏ lành và 1 vỏ thủng cùng cỡ, đổi bên trái phải, đếm sau 1 ngày', '30 equal-sized crabs in matching trays, 1 intact and 1 holed shell of equal size, swap sides'),
                  q('Giữ giống mọi yếu tố khác, đổi bên trái phải và thử trên nhiều con giúp so sánh thật công bằng.', 'Holding other factors equal, swapping sides, and testing many crabs makes a fair comparison.'), true],
                [q('Dùng 1 con duy nhất đặt trước 1 vỏ lành rất to và 1 vỏ thủng rất nhỏ, coi trong 5 phút rồi kết luận ngay', 'Use 1 single crab with 1 huge intact shell and 1 tiny holed shell for 5 minutes and conclude at once'),
                  q('Chỉ thử 1 con lại khác hẳn cỡ vỏ thì sao biết nó chọn vì cỡ hay vì lỗ thủng?', 'With only 1 crab and mismatched sizes, how could you tell size apart from the hole?')],
                [q('Thả 30 vỏ thủng ở bãi biển vắng và 30 vỏ lành ở bãi khác rất đông rồi đếm xem bãi nào nhiều vỏ có chủ', 'Put 30 holed shells on an empty beach and 30 intact shells on a crowded beach, then count claimed shells'),
                  q('Hai bãi khác mật độ con vật thì số vỏ có chủ bị lệch vì đông hay vắng chứ đâu chỉ vì lỗ thủng?', 'Two beaches with different crab densities skew the count regardless of the hole.')],
                [q('Đặt 1 vỏ lành trong bóng râm và 1 vỏ thủng ngoài nắng gắt rồi coi con nào bò về râm', 'Place 1 intact shell in cool shade and 1 holed shell in hot sun to see where crabs crawl'),
                  q('Nếu nó bò về phía râm thì là vì vỏ lành, hay vì chỗ ấy mát?', 'If it goes to the shade, is that because of the whole shell or because it is cooler there?')]
              ],
              q('Thí nghiệm đối chứng tốt phải dùng nhiều con, giữ giống loại vỏ, cỡ vỏ, khay cát và đổi bên trái phải để chỉ khác đúng việc vỏ lành hay thủng. Ở nghiên cứu tại Mỹ, không con nào dọn vô vỏ thủng.',
                'A fair controlled test uses many crabs, matches shell kind, size, and trays, and swaps sides so only the hole differs. In the US study, none moved into damaged shells.'),
              {
                svg: figC2,
                alt: q('Hai vỏ trống cạnh nhau trên cát: một vỏ lành và một vỏ thủng lỗ, bên phải là khung dấu hỏi.',
                  'Two empty shells side by side on sand: one intact and one with a hole, next to a question mark box.')
              })
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Hai khung tóm tắt: ốc mượn hồn xếp hàng đổi vỏ và tỉ lệ vỏ hư trên bãi, kèm bốn ý chính.',
            'Two summary frames: hermit crabs lining up to swap shells and the share of worn shells, with four key ideas.')
        },
        keyPoints: [
          { svg: figGrow, alt: altGrow, text: q('Ốc mượn hồn là giáp xác bụng mềm, ở nhờ vỏ ốc biển.', 'Hermit crabs are soft-bellied crustaceans borrowing snail shells.') },
          { svg: figLineup, alt: altLineup, text: q('Vỏ không lớn theo thân nên lớn lên phải đổi vỏ rộng.', 'Shells do not grow, so crabs must switch to wider ones.') },
          { svg: figAfter, alt: altAfter, text: q('Một vỏ trống to có thể mở lượt đổi vỏ nối tiếp.', 'One large empty shell can trigger a chain shell-swap.') },
          { svg: figCr714, alt: q('Biểu đồ tỉ lệ vỏ hư ở Costa Rica.', 'Bar chart of worn shells in Costa Rica.'), text: q('Chỉ coi bằng mắt và để lại vỏ trống trên bãi biển.', 'Observe gently and leave empty shells on the beach.') }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: q('Nối với bài Quần thể và quần xã sinh vật: các con cùng loài trong bãi vừa tụ lại đổi vỏ vừa có thể giành nhau nơi ở.',
              'Links to Populations and communities: same-species crabs on a beach both gather to swap and contest scarce shelter.')
          },
          {
            lesson: 'b8-ecological-factors',
            note: q('Nối với bài Môi trường và các nhân tố sinh thái: cát, sóng là nhân tố vô sinh; ốc biển và con người là nhân tố hữu sinh.',
              'Links to Habitats and ecological factors: sand and waves are abiotic; sea snails and humans are biotic.')
          }
        ]
      },
      practice: {
        questions: [
          mc('b8sn-p1', 'connect',
            q('Nối với bài Quần thể sinh vật. Hai con ốc mượn hồn cùng loài, cùng cỡ gặp một vỏ trống lành rồi xô đẩy giằng nhau. Đây là quan hệ gì và vì sao xảy ra?',
              'Link to Populations. Two hermit crabs of the same species and size meet one intact empty shell and shove each other for it. What relationship is this and why?'),
            [
              [q('Hỗ trợ cùng loài, vì hai con đang giúp nhau dọn cát trong vỏ', 'Intraspecific cooperation, as both help clean sand from the shell'),
                q('Hai con đang xô đẩy giằng nhau một vỏ chứ có hợp sức giúp nhau không?', 'Are they cooperating to clean it, or shoving each other over one shell?')],
              [q('Cạnh tranh cùng loài, vì cả hai cùng cần thứ đang thiếu', 'Intraspecific competition, as both need a scarce resource'),
                q('Các cá thể cùng loài giành nhau nơi ở đang thiếu là cạnh tranh cùng loài.', 'Same-species individuals contesting scarce shelter is intraspecific competition.'), true],
              [q('Vật ăn thịt và con mồi, vì con thắng sẽ ăn thịt con thua', 'Predator and prey, as the winner will eat the loser'),
                q('Đề cho hai con cùng loài hay khác loài? Chúng giằng nhau thứ gì?', 'Are the two the same species or different ones? What are they tugging at?')],
              [q('Nhân tố vô sinh, vì chỉ có cát và nước biển làm chúng xô đẩy', 'Abiotic factor, as only sand and seawater make them shove'),
                q('Hai sinh vật sống tác động trực tiếp lên nhau thuộc nhân tố hữu sinh hay vô sinh?', 'Is direct interaction between two living animals biotic or abiotic?')]
            ],
            q('Hai cá thể cùng loài giành nhau chiếc vỏ trống lành đang thiếu là quan hệ cạnh tranh cùng loài trong quần thể.',
              'Two individuals of the same species contesting one scarce intact shell is intraspecific competition in a population.'),
            {
              svg: figP1,
              alt: q('Hai con ốc mượn hồn cùng cỡ đối mặt hai bên một vỏ trống lành trên cát, bên phải là khung dấu hỏi.',
                'Two equal-sized hermit crabs facing each other across one empty shell on sand, beside a question mark box.')
            }),
          mc('b8sn-p2', 'find-error',
            q('Đi biển, bạn Khoa nhặt đầy bao vỏ ốc đẹp rồi bảo: "Vỏ trống có con nào ở đâu, đem về bày bàn học chẳng ảnh hưởng ai." Câu này sai ở đâu?',
              'At the beach, Khoa fills a bag with pretty empty shells and says: "Nobody lives in empty shells, so taking them home hurts nothing." What is wrong?'),
            [
              [q('Vỏ ốc trống sẽ tan thành muối biển ngay khi gặp không khí', 'Empty shells dissolve into sea salt as soon as air hits them'),
                q('Con từng thấy vỏ ốc để trên kệ bao giờ chưa? Nó có tan không?', 'Have you ever seen a seashell kept on a shelf? Did it dissolve?')],
              [q('Vỏ ốc trống là thức ăn chính mỗi ngày của cá lớn gần bờ', 'Empty shells are the main daily food of large coastal fish'),
                q('Vỏ rỗng cứng như đá thì còn gì cho cá ăn không?', 'An empty shell is hard as stone: is there anything left for a fish to eat?')],
              [q('Không có vỏ ốc trên cát thì nước biển sẽ ngừng có sóng vỗ', 'Without shells on sand, ocean waves would stop hitting shore'),
                q('Sóng do gió đẩy nước mà thành. Vỏ ốc trên cát có dính gì tới gió không?', 'Wind pushing water makes waves. Do shells on the sand affect the wind?')],
              [q('Vỏ trống chính là nơi ở sắp tới của ốc mượn hồn khi lớn lên', 'Empty shells are future homes hermit crabs need as they grow'),
                q('Vỏ trống trên bãi là kho nhà dự trữ để ốc mượn hồn đổi vỏ nối tiếp.', 'Empty shells on the beach are the housing supply hermit crabs need to upgrade.'), true]
            ],
            q('Vỏ ốc trống không phải rác bỏ đi. Nhặt hết vỏ lành làm ốc mượn hồn thiếu nơi ở khi lớn lên và dễ phải ở vỏ chật hoặc hư.',
              'Empty shells are not waste. Collecting intact shells leaves growing hermit crabs short of shelter and stuck in tight or damaged shells.'),
            {
              svg: figP2,
              alt: q('Một bao đầy vỏ ốc trống bên cạnh con ốc mượn hồn trên cát và khung dấu hỏi bên phải.',
                'A bag full of empty shells beside a hermit crab on sand, next to a question mark box.')
            }),
          mc('b8sn-p3', 'what-if',
            q('Giả sử người ta bắt gần hết các loài ốc biển sống quanh một bãi trong nhiều năm liền. Điều gì dễ xảy ra nhất với đàn ốc mượn hồn ở bãi đó?',
              'Suppose people harvest nearly all sea snails around a beach for many years. What is most likely for the hermit crab population there?'),
            [
              [q('Ít vỏ mới, nhiều con phải ở vỏ chật hay hư nên đàn dễ giảm', 'Fewer new shells, more cramped or damaged shells, so numbers drop'),
                q('Ốc biển là nguồn tạo vỏ; ít ốc biển thì ít vỏ mới, làm đàn thiếu nơi ở và dễ giảm.', 'Sea snails produce shells; fewer snails means fewer new shells and shrinking numbers.'), true],
              [q('Ốc mượn hồn tự mọc vỏ xoắn trên lưng nên số lượng tăng gấp đôi', 'Hermit crabs grow their own spiral shells so numbers double'),
                q('Ốc mượn hồn là giáp xác, nó có tự tạo ra vỏ xoắn như ốc biển được không?', 'Hermit crabs are crustaceans—can they grow spiral shells like sea snails?')],
              [q('Đàn không đổi vì vỏ cũ bền mãi, không bao giờ mòn hay vỡ', 'The group stays unchanged as old shells never wear or break'),
                q('Vỏ cũ có bền mãi không, hay mòn dần, vỡ và bị sóng cuốn mất theo thời gian?', 'Do old shells last forever, or do they wear down, crack, and wash away?')],
              [q('Chúng bỏ hết vỏ ra khơi bơi như cá nên bãi càng đông hơn', 'They drop shells to swim offshore like fish, crowding the beach'),
                q('Bụng mềm không có vỏ che sẽ gặp nguy hiểm gì từ kẻ thù và nắng gió?', 'What happens to an exposed soft abdomen facing predators and dry air?')]
            ],
            q('Ốc biển là nhân tố hữu sinh cung cấp vỏ cho môi trường sống của ốc mượn hồn. Mất nguồn vỏ mới làm nhiều con ở vỏ chật, hư và số lượng đàn dễ giảm.',
              'Sea snails are a biotic shell source in hermit crab habitats. Losing new shells forces more crabs into tight or damaged shells and can shrink the population.'),
            {
              svg: figP3,
              alt: q('Bãi biển với vỏ nứt và con ốc mượn hồn ở vỏ hư, bên phải là khung dấu hỏi.',
                'A beach with a cracked shell and a hermit crab in a damaged shell, next to a question mark box.')
            }),
          {
            id: 'b8sn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bãi có 80 con ốc mượn hồn, trong đó 30% đang ở vỏ chật. Giả sử mỗi vỏ trống lớn thả xuống giúp trung bình 3 con đổi vỏ. Cần thả ít nhất bao nhiêu vỏ trống?',
              'Suppose a beach has 80 hermit crabs and 30% are in tight shells. Suppose each large empty shell added helps 3 crabs swap on average. At least how many shells are needed?'),
            figure: {
              svg: figP4,
              alt: q('Bốn thẻ số liệu giả sử: bãi 80 con, 30 phần trăm vỏ chật, 1 vỏ giúp 3 con và ô dấu hỏi cần ít nhất mấy vỏ.',
                'Four supposed data tiles: 80 crabs, 30 percent tight shells, 1 shell helps 3 crabs, and a question mark asking how many shells.')
            },
            answer: 8, tolerance: 0, unit: q('vỏ', 'shells'),
            commonErrors: [
              { value: 24, feedback: q('24 là đếm con hay đếm vỏ? Đề hỏi thứ nào?', 'Does 24 count crabs or shells? Which one does the question ask for?') },
              { value: 72, feedback: q('Mỗi vỏ giúp được nhiều con. Vậy số vỏ cần phải nhiều hơn hay ít hơn số con?', 'Each shell helps several crabs. So should you need more shells than crabs, or fewer?') },
              { value: 10, feedback: q('Con tính lại số con ở vỏ chật rồi thử: từng ấy vỏ thì giúp được mấy con?', 'Work out the crowded crabs again, then test it: how many crabs would that many shells help?') }
            ],
            wrongFeedback: q('Chưa khớp. Con đang đếm con hay đếm vỏ, và đã dùng đủ ba con số trong đề chưa?', 'Not yet. Are you counting crabs or shells, and have you used all three numbers given?'),
            hint: q('Có bao nhiêu con đang ở vỏ chật? Một vỏ lo được cho mấy con trong số đó?', 'How many crabs are in tight shells? How many of those can one shell take care of?'),
            explain: q('Số con đang ở vỏ chật là 80 · 30% = 24 con. Mỗi vỏ trống giúp 3 con đổi vỏ nên cần 24 : 3 = 8 vỏ trống.',
              'Crabs in tight shells: 80 · 30% = 24 crabs. Each shell helps 3 crabs swap, so 24 / 3 = 8 empty shells are needed.')
          },
          {
            id: 'b8sn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp 5 chặng của một lượt đổi vỏ nối tiếp theo đúng thứ tự từ đầu tới cuối.',
              'Put these 5 stages of a chain shell-swap in the right order from start to finish.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.',
                'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.')
            },
            items: [
              { text: q('Sóng đưa một vỏ ốc trống lớn dạt vô bờ cát', 'Waves wash a large empty snail shell onto the sand') },
              { text: q('Mấy con ốc mượn hồn tới xếp hàng theo cỡ bên vỏ mới', 'Several hermit crabs gather and line up by size beside it') },
              { text: q('Con lớn nhất rời vỏ cũ để dọn vô chiếc vỏ trống lớn', 'The largest crab leaves its old shell and moves into the new one') },
              { text: q('Con cỡ kế tiếp dọn vô chiếc vỏ con lớn vừa bỏ lại', 'The next crab moves into the shell the largest one just left') },
              { text: q('Còn lại chiếc vỏ nhỏ nhất nằm trống không ai ở', 'The smallest shell is left empty with no crab inside') }
            ],
            wrongFeedback: q('Với mỗi chặng, con tự hỏi vỏ nào phải trống trước thì con kế tiếp mới dọn vô được?', 'For each stage, ask which shell must become empty before the next crab can move in?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào phải xong thì việc kia mới làm được?', 'Take the cards in pairs and ask: which one must finish before the other can happen?'),
            explain: q('Sóng đưa vỏ trống lớn vô bờ, mấy con xếp hàng theo cỡ, con lớn nhất dọn vô trước, con kế dọn vô vỏ vừa bỏ, cuối cùng còn lại vỏ nhỏ nhất trống.',
              'Waves bring the big empty shell, crabs line up by size, the largest moves in first, the next takes its old shell, and the smallest shell remains empty.')
          },
          mc('b8sn-p6', 'real-world',
            q('Giả sử một con cần vỏ có miệng từ 12 mm trở lên và nặng không quá 20 g. Trong bảng 4 vỏ trống (miệng 6 tới 22 mm, nặng 4 tới 45 g), vỏ nào hợp nhất?',
              'Suppose a crab needs an opening at least 12 mm wide and mass at most 20 g. From the 4 empty shells (6 to 22 mm, 4 to 45 g), which fits best?'),
            [
              [q('Vỏ A, vì nó nhẹ nhất trong cả bốn vỏ nên rất dễ kéo', 'Shell A, because it is the lightest of all four to drag'),
                q('Vỏ A nhẹ nhưng rộng miệng chỉ 6 mm, có đạt mức từ 12 mm trở lên không?', 'Shell A is light, yet its 6 mm opening is far under the 12 mm minimum.')],
              [q('Vỏ B, vì miệng rộng tới 22 mm nên chui vô rất thoáng', 'Shell B, because its 22 mm opening is the widest to enter'),
                q('Miệng vỏ B đạt rồi. Còn cân nặng của nó thì sao?', 'The opening of shell B passes. What about its mass?')],
              [q('Vỏ C, vì miệng 14 mm vừa đủ và nặng 12 g không quá nặng', 'Shell C, with a 14 mm opening and 12 g mass within limits'),
                q('Vỏ C đạt cả hai điều kiện: miệng 14 mm (từ 12 mm trở lên) và nặng 12 g (không quá 20 g).', 'Shell C passes both rules: a 14 mm opening (12 mm or more) and 12 g (20 g or less).'), true],
              [q('Vỏ D, vì cỡ miệng và khối lượng đều nằm ở mức lưng chừng', 'Shell D, because both its opening and mass sit in the middle'),
                q('Con so từng số của vỏ D với hai điều kiện: số nào đạt?', 'Compare each number of shell D with the two rules: which one passes?')]
            ],
            q('So cả hai điều kiện (miệng từ 12 mm, nặng không quá 20 g): chỉ vỏ C (14 mm; 12 g) đạt. Vỏ A quá hẹp, vỏ B quá nặng, vỏ D trượt cả hai.', 'Checking both rules (opening 12 mm or more, mass 20 g or less), only shell C (14 mm, 12 g) fits. A is too narrow, B too heavy, and D fails both.'),
            {
              svg: figP6,
              alt: q('Bảng bốn vỏ trống giả sử: A 6 mm 4 g, B 22 mm 45 g, C 14 mm 12 g, D 9 mm 28 g.',
                'Table of four supposed empty shells: A 6 mm 4 g, B 22 mm 45 g, C 14 mm 12 g, D 9 mm 28 g.')
            })
        ]
      },
      apply: {
        intro: q('Hai tình huống thí nghiệm giả sử ngoài bãi biển và một câu khuyên em nhỏ khi gặp ốc mượn hồn.',
          'Two supposed beach test scenarios and one real-life beach moment with a younger child.'),
        questions: [
          mc('b8sn-a1', 'real-world',
            q('Giả sử hai bãi gần nhau: bãi trái nhiều con vỏ nứt và sáng nào hàng quán cũng nhặt vỏ; bãi phải ít hơn. Cách nào kiểm tra đúng nghi ngờ vỏ lành bị nhặt hết?',
              'Suppose two nearby beaches differ: the left has many crabs in cracked shells and daily shell picking; the right has fewer. Which plan tests if picking is the cause?'),
            [
              [q('Bắt hết ốc ở bãi trái chở sang thả ở bãi phải rồi đếm lại toàn bộ số con vào hôm sau', 'Move all hermit crabs from the left beach over to the right beach and recount them the next day'),
                q('Dời hết ốc đi rồi thì còn biết được việc nhặt vỏ có hại hay không?', 'Once every crab is moved, can you still tell whether shell picking does harm?')],
              [q('Hỏi vài người bán hàng dọc bờ xem họ có thấy ít ốc đi không rồi kết luận ngay tại chỗ', 'Ask a few beachside shopkeepers whether they see fewer crabs around and conclude right away'),
                q('Lời kể cảm tính có thay được số đếm theo dõi có đối chứng ngoài bãi không?', 'Can casual impressions replace a controlled count on the beach?')],
              [q('Rải thêm nhiều mảnh nhựa nhiều màu lên bãi trái coi chúng có chịu chui vô ở tạm không', 'Scatter colorful plastic scraps onto the left beach to see whether crabs move into them'),
                q('Rải nhựa ra bãi có hại gì? Nó có cho biết vì sao vỏ lành ít đi không?', 'What harm does scattered plastic do? Would it show why whole shells became scarce?')],
              [q('Ngưng nhặt vỏ ở nửa bãi trái vài tháng, giữ nguyên nửa kia, mỗi tháng đếm con vỏ nứt', 'Pause picking on half the left beach for months, keep the other half as is, count monthly'),
                q('Chia đôi cùng một bãi tạo nhóm thử và nhóm đối chứng trong cùng điều kiện tự nhiên.', 'Splitting one beach creates a test side and a control side under matching conditions.'), true]
            ],
            q('Ngưng nhặt vỏ ở một nửa bãi trái và giữ nửa kia làm đối chứng giúp tách riêng tác động của việc nhặt vỏ khỏi sóng, gió hay nhiệt độ.',
              'Pausing shell picking on half of the left beach while keeping the other half unchanged isolates collecting from waves, wind, or temperature.'),
            {
              svg: figA1,
              alt: q('Hai bãi cát cạnh nhau: bãi trái có hai con vỏ nứt, bãi phải có con vỏ lành, bên phải là khung dấu hỏi.',
                'Two adjacent beaches: left with two crabs in cracked shells, right with an intact shell, beside a question mark box.')
            }),
          mc('b8sn-a2', 'real-world',
            q('Giả sử muốn kiểm xem ốc mượn hồn có chọn vỏ màu tối nhiều hơn màu sáng không. Cách sắp xếp nào công bằng nhất?',
              'Suppose you want to test whether hermit crabs choose dark shells more often than light ones. Which setup is fairest?'),
            [
              [q('Dùng vỏ tối cỡ lớn đặt cạnh vỏ sáng cỡ nhỏ rồi chỉ thử trên một con ốc duy nhất', 'Use a large dark shell beside a small light shell and test them on one single crab'),
                q('Khác cỡ vỏ lại chỉ thử một con thì sao tách được màu sắc khỏi cỡ vỏ?', 'With different sizes and just one crab, color and size are mixed together.')],
              [q('Hai vỏ cùng loại, cùng cỡ, cùng nặng, chỉ khác màu, đổi bên trái phải, thử nhiều con', 'Two shells of the same kind, size, and mass differing only in color, swap sides, many crabs'),
                q('Giữ giống mọi yếu tố khác và đổi vị trí trái phải giúp kiểm riêng ảnh hưởng của màu sắc.', 'Matching every other trait and swapping sides isolates color cleanly.'), true],
              [q('Sơn kín một vỏ bằng sơn dầu nặng mùi để đổi sang màu tối rồi đặt cạnh vỏ màu sáng tự nhiên', 'Coat one shell in strong-smelling dark oil paint and place it beside an unpainted light shell'),
                q('Nếu con vật tránh vỏ sơn thì là vì màu, hay vì mùi?', 'If the crab avoids the painted shell, is it the colour or the smell?')],
              [q('Đặt vỏ màu tối ở khay cát ướt và vỏ màu sáng ở khay cát khô rồi đếm kết quả sau mười phút', 'Place the dark shell on a wet sand tray and the light shell on a dry tray for ten minutes'),
                q('Hai khay khác nhau mấy điều? Biết con vật chọn vì điều nào không?', 'In how many ways do the trays differ? Can you tell which one the crab chose by?')]
            ],
            q('Muốn kiểm riêng yếu tố màu sắc thì phải giữ giống loại vỏ, cỡ, cân nặng, điều kiện cát, đổi bên trái phải và lặp lại trên nhiều con.',
              'To isolate color, keep shell species, size, mass, and sand identical, swap left/right sides, and repeat across many crabs.'),
            {
              svg: figA2,
              alt: q('Một vỏ màu tối và một vỏ màu sáng đặt cạnh nhau trên cát, bên phải là khung dấu hỏi.',
                'A dark shell and a light shell placed side by side on sand, next to a question mark box.')
            }),
          {
            id: 'b8sn-a3', type: 'open', kind: 'explain',
            prompt: q('Đi biển thấy một em nhỏ định kéo con ốc mượn hồn ra khỏi vỏ để xem và đòi nhặt vỏ trống đem về. Con sẽ nói gì với em?',
              'At the beach, a younger child tries to pull a hermit crab out of its shell to look and wants to take empty shells home. What do you say?'),
            figure: {
              svg: figA3,
              alt: q('Một con ốc mượn hồn và một vỏ trống màu trắng trên bãi cát ven biển, bên phải là khung dấu hỏi.',
                'A hermit crab and a white empty shell on a sandy beach, next to a question mark box.')
            },
            points: [
              q('Đừng kéo con vật ra khỏi vỏ vì bụng nó mềm, kéo dễ làm bị thương hoặc chết.', 'Do not pull it out: its soft abdomen grips tightly and pulling can injure or kill it.'),
              q('Đặt nhẹ nó xuống chỗ cũ rồi ngồi yên coi nó tự thò chân bò ra.', 'Place it gently back down and sit still to watch it come out on its own.'),
              q('Đừng lấy vỏ trống đem về vì đó là nơi ở sắp tới của ốc mượn hồn.', 'Leave empty shells behind because hermit crabs need them as future homes.')
            ],
            model: q('Đừng kéo bạn ốc ra nhé, bụng bạn ấy mềm lắm, kéo sẽ làm đau hoặc chết. Mình đặt bạn xuống cát chỗ cũ rồi ngồi yên coi bạn tự thò càng bò ra. Cũng đừng lấy vỏ trống đem về để lúc lớn lên mấy bạn ốc còn có nhà đổi.',
              'Please do not pull the crab out—its soft body can be hurt or killed. Let us set it gently back on the sand and sit still to watch it peek out. Leave the empty shells here too so growing crabs have new homes.'),
            explain: q('Câu trả lời tốt nêu đủ ba ý: không kéo vì bụng mềm dễ thương hoặc chết; đặt xuống chỗ cũ ngồi yên coi tự thò ra; để lại vỏ trống trên bãi.',
              'A strong answer covers all three points: do not pull (soft abdomen can be injured or killed), put it back gently and watch quietly, and leave empty shells on the beach.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: lấy 5 hộp hoặc li cỡ lớn dần làm "vỏ" và 4 món đồ cỡ lớn dần làm "ốc mượn hồn", mỗi món đặt trong 1 hộp hơi chật, thêm 1 hộp to nhất còn trống. Dời từng món một sang hộp lớn hơn, ghi xem mấy món đổi hộp, rồi viết 2 câu nói hộp nào còn trống sau cùng và vì sao.',
          'At-home task: take 5 boxes or cups in increasing sizes as "shells" and 4 objects in increasing sizes as "hermit crabs," each in a snug box plus 1 largest empty box. Move one object at a time into a larger box, note how many switch, and write 2 sentences saying which box ends up empty and why.'
        )
      },
      review: {
        cards: [
          {
            id: 'b8sn-r1',
            front: q('Ốc mượn hồn thuộc nhóm nào và vỏ của nó từ đâu ra?', 'What group do hermit crabs belong to and where do their shells come from?'),
            back: q('Nó là động vật giáp xác có bụng mềm, không tự tạo vỏ mà ở nhờ vỏ ốc biển bỏ trống.', 'They are soft-bellied crustaceans that do not make shells; they borrow empty sea snail shells.')
          },
          {
            id: 'b8sn-r2',
            front: q('Vì sao ốc mượn hồn phải đổi vỏ nhiều lần trong đời?', 'Why must hermit crabs switch shells many times?'),
            back: q('Vì thân nó lớn dần nhưng vỏ ốc cũ không lớn theo nên ngày càng chật.', 'Because their body grows while the borrowed shell cannot grow.')
          },
          {
            id: 'b8sn-r3',
            front: q('Đổi vỏ nối tiếp diễn ra như thế nào?', 'How does a chain shell-swap work?'),
            back: q('Mấy con xếp theo cỡ bên vỏ trống lớn; con lớn nhất dọn vô trước, con kế dọn vô vỏ vừa bỏ, cuối cùng dư vỏ nhỏ nhất.', 'Crabs line up by size beside a big empty shell; the largest moves in first, each next crab takes a vacated shell, leaving the smallest empty.')
          },
          {
            id: 'b8sn-r4',
            front: q('Càng to hơn hẳn càng kia của ốc mượn hồn dùng để làm gì?', 'What is the hermit crab\'s oversized claw used for?'),
            back: q('Càng to che kín miệng vỏ như cánh cửa khi con vật rụt thân vào trong.', 'The large claw seals the shell opening like a door when the crab tucks inside.')
          },
          {
            id: 'b8sn-r5',
            front: q('Khi đi biển gặp ốc mượn hồn và vỏ trống cần nhớ điều gì?', 'What should you remember when seeing hermit crabs and empty shells at the beach?'),
            back: q('Đi cùng người lớn, không ra nước sâu, không thò tay vô hốc đá; không kéo con vật ra và để cả con vật lẫn vỏ trống lại chỗ cũ.', 'Stay with an adult out of deep water and rock crevices; never pull crabs out and leave both crabs and empty shells behind.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

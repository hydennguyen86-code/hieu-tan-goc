/* Lesson: b10-cell-tech — Công nghệ tế bào (Sinh học 10, Chương 5, Bài 19). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-cell-tech/clone-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var sheep = M.sheep, egg = M.egg, plant = M.plant, VIO = '#7c3aed';
  function jar(x, y, k, inside) { return '<rect x="' + (x - 26 * k) + '" y="' + (y - 64 * k) + '" width="' + 52 * k + '" height="' + 64 * k + '" rx="7" fill="#ecfeff" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (x - 24 * k) + '" y="' + (y - 18 * k) + '" width="' + 48 * k + '" height="' + 16 * k + '" fill="#fde68a"/><rect x="' + (x - 20 * k) + '" y="' + (y - 73 * k) + '" width="' + 40 * k + '" height="' + 9 * k + '" fill="#94a3b8"/>' + (inside || ''); }
  function callus(x, y, k) { return [[-9, 0], [0, -7], [9, 0], [0, 3]].map(function (p) { return '<circle cx="' + (x + p[0] * k) + '" cy="' + (y + p[1] * k) + '" r="' + 8 * k + '" fill="#d9f99d" stroke="#65a30d" stroke-width="2"/>'; }).join(''); }
  function leaf(x, y, k, c) { return '<path d="M' + (x - 34 * k) + ',' + y + ' Q' + x + ',' + (y - 36 * k) + ' ' + (x + 34 * k) + ',' + y + ' Q' + x + ',' + (y + 36 * k) + ' ' + (x - 34 * k) + ',' + y + ' Z" fill="' + (c || '#4ade80') + '" stroke="#166534" stroke-width="3"/>' + path('M' + (x - 34 * k) + ',' + y + ' H' + (x + 24 * k), '#166534', 2.5); }
  function pot(x, y, k) { return plant(x, y - 26 * k, k) + '<path d="M' + (x - 20 * k) + ',' + (y - 28 * k) + ' h' + 40 * k + ' l' + -6 * k + ',' + 28 * k + ' h' + -28 * k + ' Z" fill="#c2410c" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bone(x, y, k, c) { return '<rect x="' + (x - 28 * k) + '" y="' + (y - 7 * k) + '" width="' + 56 * k + '" height="' + 14 * k + '" fill="' + (c || '#fff7ed') + '" stroke="' + INK + '" stroke-width="2.5"/>' + [[-30, -7], [-30, 7], [30, -7], [30, 7]].map(function (p) { return '<circle cx="' + (x + p[0] * k) + '" cy="' + (y + p[1] * k) + '" r="' + 8 * k + '" fill="' + (c || '#fff7ed') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }).join(''); }
  function cat(x, y, spots) { return '<ellipse cx="' + x + '" cy="' + (y + 22) + '" rx="34" ry="20" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x + 30) + '" cy="' + (y - 4) + '" r="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + 16) + ',' + (y - 14) + ' l2,-16 l12,10 Z M' + (x + 44) + ',' + (y - 14) + ' l-2,-16 l-12,10 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 32) + ',' + (y + 16) + ' q-22,-8 -12,-30', INK, 5) + spots.map(function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="' + p[2] + '" fill="#f59e0b"/>'; }).join('') + dot(x + 25, y - 6, 2.5, INK) + dot(x + 36, y - 6, 2.5, INK); }

  var figHook = card(pot(62, 102, 1.1) + go(108, 66, 150, 66, INK) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return pot(186 + (i % 4) * 52, 58 + (i / 4 | 0) * 52, 0.6); }).join('') + lab(62, 130, 'một cây', 'one plant') + lab(264, 138, 'hàng nghìn cây', 'thousands', GREEN), 174);

  /* learning part 1 */
  var figSame = card(leaf(70, 62, 1.3) + go(124, 62, 162, 62, INK) + egg(214, 62, 38, true, '#22c55e') + go(260, 62, 290, 62, INK) + plant(340, 90, 1.3) + lab(214, 126, 'đủ bản hướng dẫn', 'full instructions', GREEN), 162);
  var figCulture = card(leaf(46, 66, 0.8) + go(80, 66, 104, 66, INK) + jar(142, 102, 1, callus(142, 78, 1)) + go(176, 66, 202, 66, INK) + jar(240, 102, 1, plant(240, 84, 0.8)) + go(274, 66, 300, 66, INK) + pot(344, 100, 1.1) + lab(142, 130, 'mô sẹo', 'callus') + lab(240, 130, 'cây con', 'plantlet') + lab(344, 130, 'ra vườn', 'outdoors', GREEN), 166);
  var figFuse = card(egg(66, 44, 28, true, '#ef4444') + egg(66, 112, 28, true, '#3b82f6') + go(104, 50, 150, 70, INK) + go(104, 106, 150, 88, INK) + '<circle cx="206" cy="78" r="42" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + dot(192, 78, 12, '#ef4444') + dot(220, 78, 12, '#3b82f6') + go(256, 78, 296, 78, INK) + plant(340, 108, 1.4), 156);

  /* learning part 2 */
  var figHard = card(egg(56, 60, 26, true, '#60a5fa') + go(92, 60, 136, 60, INK) + '<path d="M150,46 h60 l14,14 l-14,14 h-60 l10,-14 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + go(232, 60, 306, 76, INK) + path('M256,44 l26,32 M282,44 l-26,32', RED, 8) + egg(340, 88, 24, true, '#60a5fa') + lab(56, 114, 'phôi', 'embryo') + lab(186, 114, 'tế bào cơ', 'muscle cell') + lab(356, 30, 'khó', 'hard', RED), 150);
  var figDolly = card(sheep(52, 34, 0.8, '#ffffff') + sheep(52, 104, 0.8, '#475569') + go(92, 38, 126, 38, INK) + go(92, 108, 126, 108, INK) + '<circle cx="146" cy="38" r="11" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + egg(152, 108, 22, false) + go(168, 44, 206, 64, INK) + go(180, 100, 206, 88, INK) + egg(234, 76, 24, true, '#ffffff') + go(266, 76, 302, 76, INK) + sheep(338, 76, 0.7, '#ffffff'), 146);
  var figSplit = card(egg(56, 66, 28, true, '#60a5fa') + go(94, 58, 134, 34, INK) + go(94, 74, 134, 100, INK) + egg(160, 30, 18, true, '#60a5fa') + egg(160, 104, 18, true, '#60a5fa') + go(188, 30, 224, 30, INK) + go(188, 104, 224, 104, INK) + sheep(262, 30, 0.7, '#ffffff') + sheep(262, 104, 0.7, '#ffffff') + big(340, 78, '=', GREEN, 44), 140);

  /* learning part 3 */
  function kinds(x, y) { return dot(x, y - 32, 12, '#ef4444') + '<rect x="' + (x - 13) + '" y="' + (y - 11) + '" width="26" height="22" rx="4" fill="#c4b5fd" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y + 32) + '" rx="17" ry="9" fill="#86efac" stroke="' + INK + '" stroke-width="2"/>'; }
  var figStem = card(egg(120, 66, 28, true, '#60a5fa') + path('M96,38 A46,46 0 1 0 92,92', VIO, 6) + '<path d="M84,86 l20,-2 l-8,18 Z" fill="' + VIO + '"/>' + go(158, 50, 218, 34, INK) + go(160, 66, 218, 66, INK) + go(158, 82, 218, 98, INK) + kinds(246, 66) + lab(84, 144, 'tự làm mới', 'renews itself', VIO) + lab(268, 144, 'chuyên hoá', 'specialises'), 180);
  var figIps = card('<rect x="24" y="40" width="70" height="44" rx="6" fill="#fcd9bd" stroke="' + INK + '" stroke-width="3"/>' + dot(59, 62, 9, '#60a5fa') + go(104, 62, 160, 62, VIO) + egg(200, 62, 28, true, '#60a5fa') + go(238, 62, 288, 62, INK) + kinds(320, 62) + lab(60, 122, 'da', 'skin') + lab(190, 122, 'quay ngược', 'turned back', VIO) + lab(332, 128, 'thay mới', 'new parts', GREEN), 164);

  /* questions */
  var figC1 = card([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return pot(48 + (i % 4) * 100, 66 + (i / 4 | 0) * 62, 0.75); }).join('') + path('M30,20 l38,46 M68,20 l-38,46', RED, 7), 138);
  var figC2 = card(cat(80, 40, [[-14, 18, 9], [6, 28, 7], [30, -12, 6]]) + go(156, 56, 214, 56, INK) + cat(276, 40, [[10, 14, 8], [-20, 28, 6], [38, 4, 5]]) + big(368, 72, '≠', RED, 34) + lab(80, 112, 'mèo cũ', 'the old cat') + lab(286, 112, 'bản sao', 'the clone'), 148);
  var figP1 = card(sheep(84, 60, 1.3, '#ffffff') + big(196, 76, '→', INK, 36) + sheep(300, 60, 1.3, '#ffffff') + big(196, 40, '?', RED, 32) + lab(96, 130, 'con cho nhân', 'the donor') + lab(304, 130, 'vừa sinh ra?', 'just born?', RED), 166);
  var figP2 = card(jar(90, 100, 1.2, callus(90, 74, 1)) + go(142, 62, 216, 62, INK) + jar(280, 100, 1.2, '') + big(350, 76, '?', RED, 38) + S.t(180, 26, '5 ngày', '5 days', { size: 22, weight: 800, fill: INK }) + lab(112, 130, 'không khử trùng', 'not sterilised', RED), 166);
  var figP3 = card('<rect x="24" y="36" width="80" height="50" rx="6" fill="#fcd9bd" stroke="' + INK + '" stroke-width="3"/>' + go(114, 60, 150, 60, INK) + jar(192, 96, 1.1, '<rect x="170" y="66" width="44" height="9" fill="#fcd9bd" stroke="' + INK + '" stroke-width="2"/>') + go(232, 60, 268, 60, INK) + '<rect x="282" y="30" width="96" height="60" rx="6" fill="#fcd9bd" stroke="' + INK + '" stroke-width="3"/>' + lab(64, 122, 'da lành', 'good skin') + lab(318, 122, 'phủ bỏng', 'cover a burn', GREEN), 158);
  var figP4 = card(callus(60, 60, 1.2) + big(60, 108, '8', INK, 30) + [0, 1, 2].map(function (i) { return go(98 + i * 78, 60, 160 + i * 78, 60, INK) + big(128 + i * 78, 42, '× 5', RED, 25); }).join('') + big(352, 72, '?', RED, 44), 122);
  var figP5 = card([['A', pot(54, 100, 0.95)], ['B', jar(151, 100, 0.95, callus(151, 77, 0.9))], ['C', leaf(248, 62, 0.9)], ['D', jar(345, 100, 0.95, plant(345, 84, 0.75))]].map(function (r, i) { return tile(8 + i * 97, 14, 93, 98, '#f8fafc') + r[1] + big(54.5 + i * 97, 140, r[0], INK, 26); }).join(''), 156);
  var figP6 = card(egg(70, 58, 38, true, '#ef4444') + egg(186, 58, 38, true, '#3b82f6') + big(128, 68, '+', INK, 34) + go(236, 58, 276, 58, INK) + big(330, 72, '?', RED, 46) + big(70, 124, '24', RED, 28) + big(186, 124, '18', '#1d4ed8', 28), 140);
  var figA1 = card(pot(82, 116, 1.5) + '<circle cx="82" cy="24" r="16" fill="none" stroke="' + RED + '" stroke-width="5"/>' + go(108, 28, 176, 52, INK) + jar(216, 100, 1.1, dot(216, 76, 5, '#22c55e')) + go(256, 62, 296, 62, INK) + pot(344, 102, 1.1) + lab(216, 130, 'chóp ngọn', 'very tip', RED), 166);
  var figA2 = card(jar(90, 92, 1.1, plant(90, 72, 0.8)) + '<rect x="250" y="24" width="72" height="60" rx="5" fill="#334155" stroke="' + INK + '" stroke-width="3"/><rect x="270" y="38" width="32" height="32" fill="#94a3b8"/>' + path('M262,24 v-10 M286,24 v-10 M310,24 v-10 M262,84 v10 M286,84 v10 M310,84 v10', INK, 4) + big(190, 72, '=', INK, 38) + lab(90, 122, 'phòng cấy mô', 'plant lab') + lab(290, 126, 'xưởng chip', 'chip factory'), 162);
  var figA3 = card(bone(62, 50, 1) + big(62, 104, 'DNA', RED, 24) + path('M30,82 h14 M54,82 h8 M74,82 h16', RED, 4) + go(112, 58, 160, 58, INK) + egg(200, 58, 28, false) + go(240, 58, 280, 58, INK) + '<path d="M292,84 v-34 q0,-28 36,-28 q34,0 36,26 q14,6 10,30 h-10 q2,-14 -6,-18 v24 h-14 v-16 h-28 v16 Z" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>' + big(330, 118, '?', RED, 36), 134);
  var figSummary = card(leaf(44, 42, 0.8) + go(80, 42, 112, 42, INK) + jar(144, 72, 0.85, callus(144, 52, 0.8)) + go(176, 42, 208, 42, INK) + pot(240, 74, 0.9) + sheep(330, 42, 0.8, '#ffffff') + lab(144, 104, 'cấy mô', 'tissue culture', GREEN) + lab(326, 104, 'nhân bản', 'cloning'), 140);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-cell-tech',
    version: 1,
    minutes: 40,
    summary: q('Con hiểu vì sao một mẩu lá mọc được thành cây, cừu Dolly ra đời thế nào, và tế bào gốc chữa được gì.', 'Learn why a scrap of leaf can become a plant, how Dolly the sheep was made and what stem cells can heal.'),
    terms: [q('nuôi cấy mô', 'tissue culture'), q('nhân bản vô tính', 'cloning'), q('tế bào gốc', 'stem cell'), q('biệt hoá', 'differentiation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'OLM.VN | Học trực tuyến OLM', verified: '2026-12-27', title: q('Công nghệ tế bào (phần 1), Sinh học 10', 'Cell technology (part 1), grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ClAp0FtdoyA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Tế bào gốc là gì? (tiếng Anh)', 'What are stem cells? - Craig A. Kohn'), url: 'https://www.youtube.com/watch?v=evH0I7Coc54' }
    ],
    steps: {
      hook: {
        scenario: q('Một vườn lan có đúng một chậu hoa màu lạ, không chịu kết hạt. Năm sau chủ vườn bán ra hàng nghìn chậu hoa giống hệt nó.', 'An orchid garden has a single plant with a rare colour, and it will not set seed. A year later the owner sells thousands exactly like it.'),
        prompt: q('Chủ vườn đã làm cách nào?', 'How did the owner do it?'),
        figure: { svg: figHook, alt: q('Một chậu cây thành rất nhiều chậu giống nhau.', 'One potted plant becomes many alike.') },
        options: [
          { text: q('Chiết nghìn cành từ một chậu', 'Took a thousand branches from one pot') },
          { text: q('Nuôi những mẩu mô bé xíu trong lọ', 'Grew tiny bits of it in jars') },
          { text: q('Sơn màu cho những cây lan thường', 'Painted ordinary orchids') }
        ],
        answer: 1,
        reveal: q('Từ một mẩu mô nhỏ hơn hạt gạo, trong lọ có đủ chất, tế bào chia thành một đám rồi mọc rễ, mọc lá. Chia đám ấy ra, nuôi tiếp, cứ thế nhân lên. Vì sao một tế bào lá lại biết cách làm cả cái cây? Và động vật có làm vậy được không?', 'In a jar with all it needs, a scrap smaller than a grain of rice grows into a clump, then sprouts roots and leaves. Split the clump, grow it on, and the numbers climb. How does a leaf cell know how to build a whole plant? And can animals do the same?')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-cell-tech/clone-lab',
        tasks: [
          { id: 'b10ct-t1', auto: true, text: q('Mở Cừu con màu gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What colour is the lamb? Get 4 cases right on the first guess.') },
          { id: 'b10ct-t2', auto: true, text: q('Mở Tế bào này tạo ra gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What can this cell make? Get 4 cases right on the first guess.') },
          { id: 'b10ct-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: có nên nhân bản người không? Con nêu một lí do.', 'Answer for yourself, then tick: should people be cloned? Give one reason.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cây: mẩu nhỏ thành cây lớn', 'Plants: from scrap to plant'),
            items: [
              { svg: figSame, alt: q('Lá, một tế bào lá có nhân, rồi cả cây.', 'A leaf, one leaf cell with its nucleus, then a whole plant.'), text: q('Tế bào lá có đủ gene của cả cây, phần lớn đang tắt. Bật lại thì làm lại được từ đầu: **tính toàn năng**.', 'A leaf cell carries every gene of the plant; most are just switched off. Switch them on and it can start over: **totipotency**.') },
              { svg: figCulture, alt: q('Mẩu lá, lọ mô sẹo, lọ cây con, rồi chậu.', 'A scrap of leaf, a jar of callus, a jar with a plantlet, a pot.'), text: q('**Nuôi cấy mô**: hormone làm mẩu mô mất chuyên hoá thành **mô sẹo**, rồi mọc chồi và rễ.', '**Tissue culture**: hormones turn the scrap into an unspecialised **callus**, which then sprouts shoots and roots.') },
              { svg: figFuse, alt: q('Tế bào đỏ và tế bào xanh nhập làm một rồi mọc thành cây.', 'A red and a blue cell merge and grow into a plant.'), text: q('**Lai tế bào**: bỏ thành của hai tế bào khác loài, cho chúng nhập làm một, rồi nuôi thành cây mang gene cả hai.', '**Cell fusion**: strip the walls off cells of two species, let them merge, and grow a plant with genes of both.') }
            ]
          },
          { type: 'check', question: mc('b10ct-c1', 'predict',
            q('Một nông trại trồng toàn chuối cấy mô từ cùng một cây mẹ. Có loại nấm mới làm chết một cây. Chuyện gì dễ xảy ra với cả vườn?', 'A farm grows only bananas made by tissue culture from one mother plant. A new fungus kills one of them. What may well happen to the rest?'),
            [
              [q('Các cây kia tự đổi gene để chống nấm', 'The others change their genes to resist it'), q('Đổi gene theo ý muốn có được không?', 'Can a plant change its genes at will?')],
              [q('Cây nào cũng dễ chết theo', 'Every one of them is likely to go'), q('Gene giống nhau thì điểm yếu cũng giống nhau.', 'Same genes, same weak spot.'), true],
              [q('Chỉ đúng cây ấy chết, cây khác không sao', 'Just that one dies and the rest are fine'), q('Các cây kia có gì khác nó để chống lại?', 'What do the others have that it lacks?')],
              [q('Nấm chết vì vườn chuối quá sạch', 'The fungus dies as the farm is so clean'), q('Cây sạch lúc trồng có nghĩa là miễn dịch không?', 'Does clean at planting mean immune?')]
            ],
            q('Chuối bán khắp thế giới hầu hết là một giống nhân bản, và một loại nấm đang đe doạ nó thật.', 'Most bananas sold around the world are one cloned variety, and a real fungus is threatening it now.'),
            { svg: figC1, alt: q('Tám chậu giống nhau, một chậu bị gạch chéo.', 'Eight pots alike, one crossed out.') }) },
          {
            type: 'chain',
            title: q('Động vật: phải mượn trứng', 'Animals: you need an egg'),
            items: [
              { svg: figHard, alt: q('Phôi thành tế bào cơ được; tế bào cơ khó thành phôi.', 'An embryo becomes muscle; muscle can hardly go back.'), text: q('Tế bào động vật đã **biệt hoá** thì rất khó tự quay lại. Không ai giâm được một cái chân gà.', 'Once **specialised**, animal cells can hardly go back by themselves. Nobody can plant a chicken leg.') },
              { svg: figDolly, alt: q('Nhân cừu trắng vào trứng rỗng của cừu xám, sinh ra cừu trắng.', 'A white sheep’s nucleus goes into a grey sheep’s empty egg; a white lamb is born.'), text: q('Cừu **Dolly**: đưa nhân tế bào vú vào một trứng đã rút nhân. Tế bào chất của trứng “cài lại” nhân ấy.', '**Dolly** the sheep: an udder cell nucleus went into an egg with its own removed. The egg’s cytoplasm “reset” that nucleus.') },
              { svg: figSplit, alt: q('Một phôi tách đôi, sinh ra hai con giống nhau.', 'One embryo is split and two animals alike are born.'), text: q('**Cấy truyền phôi**: tách một phôi quý thành vài phôi, gửi vào nhiều con cái. Bò sữa giỏi được nhân nhanh như vậy.', '**Embryo transfer**: split a prized embryo into several and place them in many females. Good dairy cows are multiplied this way.') }
            ]
          },
          { type: 'check', question: mc('b10ct-c2', 'explain',
            q('Một nhà nhớ con mèo đã mất nên thuê người nhân bản nó. Mèo mới có cùng bộ gene, vậy mà đốm lông khác và nhát hơn mèo cũ. Vì sao?', 'A family misses its dead cat and pays to have it cloned. The new cat has the same genes, yet its patches differ and it is more timid. Why?'),
            [
              [q('Vì người ta đã đưa nhầm nhân của mèo khác', 'Because the nucleus of another cat was used by mistake'), q('Đề bài nói bộ gene của hai con thế nào?', 'What does the question say about their genes?')],
              [q('Vì gene không ảnh hưởng gì tới lông', 'Because genes have no effect on fur'), q('Vậy sao mèo mướp thường đẻ ra mèo mướp?', 'Then why do tabbies often have tabby kittens?')],
              [q('Vì nơi sống và ngẫu nhiên cũng góp phần', 'Because upbringing and chance play a part too'), q('Gene là bản hướng dẫn, không phải bức ảnh chụp.', 'Genes are instructions, not a photograph.'), true],
              [q('Vì bản sao luôn yếu gấp đôi bản gốc', 'Because a copy is always half as strong'), q('Tính nhát có phải là do yếu không?', 'Is being timid the same as being weak?')]
            ],
            q('Anh em sinh đôi cùng trứng cũng là “bản sao” của nhau, mà vân tay và tính nết vẫn khác.', 'Identical twins are also “copies” of each other, yet their fingerprints and characters differ.'),
            { svg: figC2, alt: q('Hai con mèo có đốm khác chỗ nhau.', 'Two cats with patches in different places.') }) },
          {
            type: 'chain',
            title: q('Tế bào gốc: kho phụ tùng', 'Stem cells: a store of spares'),
            items: [
              { svg: figStem, alt: q('Tế bào gốc tự sinh ra mình và sinh ra ba loại tế bào.', 'A stem cell renews itself and gives three kinds of cell.'), text: q('**Tế bào gốc** tự sinh thêm và **biệt hoá** thành tế bào khác. Ghép tuỷ xương chữa ung thư máu nhờ vậy.', '**Stem cells** do two things: make more stem cells and turn into other kinds. That is how bone marrow transplants treat leukaemia.') },
              { svg: figIps, alt: q('Tế bào da được quay ngược thành tế bào gốc rồi thành mô mới.', 'A skin cell is turned back into a stem cell and then new tissue.'), text: q('Năm 2006, người ta bật vài gene để tế bào da **quay ngược** thành tế bào gốc, không cần tới phôi.', 'In 2006 scientists switched on a few genes and **turned back** skin cells into stem cells, with no embryo needed.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Nhiều nơi quảng cáo “tiêm tế bào gốc trẻ hoá”. Phần lớn chưa được chứng minh và có thể gây hại. Hãy hỏi bác sĩ ở bệnh viện.', 'Many places sell “stem cell youth jabs”. Most are unproven and may do harm. Ask a hospital doctor.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lá thành mô sẹo rồi thành cây; cừu nhân bản.', 'Leaf to callus to plant; a cloned sheep.') },
        keyPoints: [
          { svg: figCulture, alt: q('Nuôi cấy mô.', 'Tissue culture.'), text: q('Tế bào cây đủ gene nên mọc lại được cả cây.', 'Plant cells have all genes and can regrow.') },
          { svg: figDolly, alt: q('Nhân và trứng.', 'Nucleus and egg.'), text: q('Con nhân bản giống con cho nhân.', 'A clone takes after the nucleus donor.') },
          { svg: figStem, alt: q('Tế bào gốc.', 'Stem cell.'), text: q('Tế bào gốc: tự làm mới và chuyên hoá.', 'Stem cells renew themselves and specialise.') }
        ],
        links: [
          { lesson: 'b10-cell-cycle', note: q('Nguyên phân chép đủ gene, nên tế bào nào cũng có bản đầy đủ.', 'Mitosis copies every gene, so each cell has the full set.') },
          { lesson: 'b10-signals', note: q('Hormone trong lọ nuôi là tín hiệu bảo tế bào ra rễ hay ra chồi.', 'Hormones in the jar signal cells to make roots or shoots.') },
          { lesson: 'b7-reproduction', note: q('Lớp 7 con biết giâm, chiết, ghép; cấy mô là giâm một mẩu tí hon.', 'In grade 7 you met cuttings and grafts; tissue culture is a tiny cutting.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ct-p1', 'find-error',
            q('An nói: “Nhân bản một con cừu 6 tuổi thì con sinh ra cũng to bằng nó ngay.” An sai ở đâu?', 'An says: “Clone a 6-year-old sheep and the new one is born just as big.” What is wrong?'),
            [
              [q('Cừu nhân bản không bao giờ lớn', 'Cloned sheep never grow'), q('Dolly có sinh con được không?', 'Did Dolly have lambs of her own?')],
              [q('Cừu 6 tuổi không còn tế bào nào có nhân', 'A 6-year-old sheep has no nuclei left'), q('Nhân của Dolly lấy từ một con cừu đã lớn hay còn nhỏ?', 'Was Dolly’s nucleus from an adult or a lamb?')],
              [q('Con sinh ra phải to gấp đôi mới đúng', 'It should be born twice as big instead'), q('Con non ra đời từ bụng mẹ thì to cỡ nào?', 'How big can a newborn from a womb be?')],
              [q('Bản sao cũng bắt đầu từ phôi tí hon', 'A clone too begins as a tiny embryo'), q('Nó được mang thai, sinh ra, bú sữa, rồi lớn dần.', 'It is carried, born, fed on milk and grows bit by bit.'), true]
            ],
            q('Phim ảnh hay chiếu cảnh bản sao bước ra khỏi máy, đã lớn sẵn. Ngoài đời không có máy ấy.', 'Films love to show a grown copy stepping out of a machine. No such machine exists.'),
            { svg: figP1, alt: q('Con cho nhân và bản sao vẽ to bằng nhau, có dấu hỏi.', 'The donor and the clone drawn equally big, with a question mark.') }),
          mc('b10ct-p2', 'what-if',
            q('Thạch nuôi cấy có đường, vitamin, nước. Bạn Vy cấy mẩu lá vào nhưng quên khử trùng lọ và dao. Sau 5 ngày trong lọ thường thấy gì?', 'Culture jelly has sugar, vitamins and water. Vy puts in a scrap of leaf but forgets to sterilise the jar and knife. What is usually in the jar after 5 days?'),
            [
              [q('Cây con lớn nhanh gấp đôi', 'A plantlet growing twice as fast'), q('Vi sinh vật giúp mẩu lá hay giành ăn với nó?', 'Do microbes help the scrap or take its food?')],
              [q('Không có gì, vì thạch để được rất lâu', 'Nothing, as jelly keeps for ages'), q('Thạch đường để hở trong bếp thì sao?', 'What about sweet jelly left open in a kitchen?')],
              [q('Mốc và vi khuẩn phủ kín mặt thạch', 'Mould and germs covering the jelly'), q('Chúng chia nhanh hơn tế bào lá rất nhiều.', 'They divide far faster than leaf cells.'), true],
              [q('Mẩu lá biến thành một loài cây khác', 'The scrap has become another species'), q('Quên khử trùng có đổi được gene của lá không?', 'Does forgetting to sterilise change its genes?')]
            ],
            q('Vì vậy phòng cấy mô luôn có đèn cồn, tủ lọc khí, và người làm phải đeo găng, khẩu trang.', 'So culture rooms have burners and filtered air, and workers wear gloves and masks.'),
            { svg: figP2, alt: q('Lọ có mẩu mô không khử trùng; 5 ngày sau là dấu hỏi.', 'A jar with an unsterile scrap; a question mark after 5 days.') }),
          mc('b10ct-p3', 'explain',
            q('Người bị bỏng rộng được cắt một mẩu da lành bằng con tem. Phòng thí nghiệm nuôi nó thành những tấm da lớn rồi ghép lại cho chính người ấy. Vì sao không lấy da người khác cho nhanh?', 'A badly burned person gives a stamp-sized piece of healthy skin. A lab grows it into large sheets and grafts them back. Why not just use someone else’s skin?'),
            [
              [q('Vì da người khác luôn khác màu', 'Because other people’s skin is always another colour'), q('Nếu cùng màu thì có ghép được lâu dài không?', 'Would it last if the colours matched?')],
              [q('Vì hệ miễn dịch chỉ tha da của mình', 'Because the immune system spares its own skin'), q('Da lạ bị nhận ra là kẻ xâm nhập và bị thải.', 'Foreign skin is seen as an invader and thrown off.'), true],
              [q('Vì da người khác không chia được nữa', 'Because other people’s skin can no longer divide'), q('Da của người ấy có tự lành khi đứt tay không?', 'Does their skin heal after a cut?')],
              [q('Vì luật cấm chạm vào da người khác', 'Because the law forbids touching other people’s skin'), q('Bệnh viện có dùng tạm da hiến không?', 'Do hospitals ever use donated skin for a while?')]
            ],
            q('Da hiến vẫn quý: nó che tạm vết bỏng, giữ nước và chặn vi khuẩn trong lúc chờ da nuôi.', 'Donated skin is still precious: it covers the burn, keeps water in and germs out while the new skin grows.'),
            { svg: figP3, alt: q('Mẩu da, lọ nuôi, rồi tấm da lớn.', 'A bit of skin, a culture jar, then a large sheet.') }),
          {
            id: 'b10ct-p4', type: 'numeric', kind: 'compute',
            prompt: q('Phòng cấy mô có 8 cụm chồi. Mỗi tháng tách mỗi cụm thành 5 cụm mới. Sau 3 tháng có bao nhiêu cụm?', 'A lab has 8 clumps of shoots. Every month each clump is split into 5 new ones. How many clumps are there after 3 months?'),
            figure: { svg: figP4, alt: q('8 cụm, nhân 5 ba lần.', '8 clumps, times 5 three times.') },
            answer: 1000, tolerance: 0, unit: q('cụm', 'clumps'),
            commonErrors: [
              { value: 120, feedback: q('Con nhân 8 × 5 × 3. Tháng sau, cụm mới cũng được tách nữa.', 'You did 8 × 5 × 3. Next month the new clumps are split as well.') },
              { value: 40, feedback: q('Đó mới là một tháng.', 'That is after just one month.') }
            ],
            wrongFeedback: q('Tính từng tháng một, tháng nào cũng nhân 5.', 'Go month by month, times 5 each time.'),
            hint: q('Tháng đầu: 8 × 5 = 40.', 'Month one: 8 × 5 = 40.'),
            explain: q('8 × 5 × 5 × 5 = 1000. Giâm cành bình thường thì mỗi năm chỉ được vài chục cây.', '8 × 5 × 5 × 5 = 1000. Ordinary cuttings give just a few dozen plants a year.')
          },
          {
            id: 'b10ct-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hình chụp ở một trại nhân giống dứa. Xếp theo thứ tự thời gian.', 'Four pictures from a pineapple nursery. Put them in time order.'),
            figure: { svg: figP5, alt: q('A: chậu đất có cây. B: lọ có đám tế bào. C: một mẩu lá. D: lọ có cây con.', 'A: a plant in a pot. B: a jar with a clump of cells. C: a leaf. D: a jar with a small plant.') },
            items: [
              { text: q('Hình C', 'Picture C') },
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình A', 'Picture A') }
            ],
            wrongFeedback: q('Đám tế bào chưa có rễ lá đến trước hay sau cây con?', 'Does a clump with no roots or leaves come before or after a plantlet?'),
            hint: q('Lấy mẩu, thành đám, mọc chồi rễ, rồi ra đất.', 'Take a scrap, get a clump, sprout, then move to soil.'),
            explain: q('Trước khi ra ruộng, cây con còn phải tập quen với nắng gió vài tuần.', 'Before the field, plantlets spend some weeks getting used to sun and wind.')
          },
          mc('b10ct-p6', 'compute',
            q('Tế bào lá của loài một có 24 nhiễm sắc thể, của loài hai có 18. Lai hai tế bào ấy, giữ lại tất cả. Tế bào lai có bao nhiêu nhiễm sắc thể?', 'A leaf cell of one plant has 24 chromosomes and one of another plant has 18. The two are merged and nothing is lost. How many chromosomes has the new cell?'),
            [
              [q('42 nhiễm sắc thể', '42 chromosomes'), q('Hai nhân nhập lại: 24 + 18.', 'Two nuclei join: 24 + 18.'), true],
              [q('21 nhiễm sắc thể', '21 chromosomes'), q('Đó là khi mỗi bên cho một nửa, như giao tử. Đây là tế bào lá.', 'That is if each gave half, as gametes do. These are leaf cells.')],
              [q('24 nhiễm sắc thể', '24 chromosomes'), q('Nhiễm sắc thể của loài hai biến đi đâu?', 'Where did the other plant’s chromosomes go?')],
              [q('432 nhiễm sắc thể', '432 chromosomes'), q('Gộp hai túi bi thì cộng hay nhân?', 'Pouring two bags of marbles together: add or multiply?')]
            ],
            q('Khoai tây lai cà chua đã được làm ra theo cách này, dù củ và quả đều nhỏ.', 'A potato–tomato cross has been made this way, though its tubers and fruit were small.'),
            { svg: figP6, alt: q('Tế bào 24 cộng tế bào 18.', 'A cell with 24 plus a cell with 18.') })
        ]
      },
      apply: {
        intro: q('Ruộng khoai tây, xưởng làm chip, voi ma mút: công nghệ tế bào chạm tới cả ba.', 'A potato field, a chip factory, a mammoth: cell technology touches all three.'),
        questions: [
          mc('b10ct-a1', 'real-world',
            q('Ruộng khoai tây nhiễm virus, củ giống năm nào cũng mang bệnh. Người ta cắt đúng chóp ngọn bé hơn đầu kim đem nuôi trong lọ, thì được cây giống sạch. Vì sao lấy chỗ ấy?', 'A potato field has a virus, and seed potatoes carry it every year. People cut just the very tip of a shoot, smaller than a pinhead, and grow it in a jar. The new plants are clean. Why that spot?'),
            [
              [q('Vì virus hầu như chưa lan tới chỗ ấy', 'Because the virus has hardly reached it yet'), q('Tế bào ở đó chia rất nhanh và chưa có mạch dẫn để virus theo lên.', 'Cells there divide fast, and no veins yet carry the virus up.'), true],
              [q('Vì chóp ngọn có gene khác hẳn phần còn lại', 'Because the tip has different genes from the rest'), q('Mọi tế bào của cây từ một hợp tử mà ra. Gene khác được bao nhiêu?', 'All the cells come from one zygote. How different can they be?')],
              [q('Vì chóp ngọn ngọt hơn', 'Because the tip tastes sweeter'), q('Virus tránh vị ngọt sao?', 'Do viruses avoid sweetness?')],
              [q('Vì cắt chỗ khác thì cả cây mẹ sẽ chết', 'Because cutting anywhere else would kill the plant'), q('Hái một chiếc lá khoai thì cây có chết không?', 'Does a potato plant die if you pick a leaf?')]
            ],
            q('Đà Lạt sản xuất hàng triệu cây khoai tây, dâu tây, hoa sạch bệnh mỗi năm nhờ cách này.', 'Da Lat makes millions of clean potato, strawberry and flower plants a year in this way.'),
            { svg: figA1, alt: q('Chóp ngọn được khoanh tròn, đem nuôi trong lọ rồi ra chậu.', 'The shoot tip is circled, grown in a jar and then potted.') }),
          mc('b10ct-a2', 'connect',
            q('Phòng cấy mô và xưởng làm chip điện tử đều bắt người vào thay đồ, đeo găng, thổi sạch bụi. Hai nơi khác hẳn nhau sao lại chung luật ấy?', 'A plant culture lab and a computer chip factory both make people change clothes, wear gloves and blow off dust. Why do two such different places share these rules?'),
            [
              [q('Vì cả hai đều sợ người vào bị lạnh', 'Because both fear people will be cold'), q('Thổi bụi khỏi áo có làm ấm không?', 'Does blowing dust off warm you up?')],
              [q('Vì chip cũng là tế bào sống', 'Because chips are living cells too'), q('Chip làm bằng chất gì?', 'What are chips made of?')],
              [q('Vì cả hai đều muốn giấu bí mật với khách', 'Because both want to hide secrets from visitors'), q('Đeo găng có giấu được bí mật không?', 'Do gloves hide a secret?')],
              [q('Vì một hạt bụi lọt vào cũng làm hỏng cả mẻ', 'Because one speck getting in can ruin a batch'), q('Bụi mang bào tử mốc; với chip, bụi che mất đường mạch.', 'Dust carries mould spores; on a chip it blots out the tiny lines.'), true]
            ],
            q('Hai nơi dùng chung cả loại tủ thổi khí lọc, do ngành điện tử và y tế cùng phát triển.', 'They even share the same filtered-air cabinets, developed for electronics and medicine alike.'),
            { svg: figA2, alt: q('Lọ cây con cạnh một con chip.', 'A jar with a plantlet beside a chip.') }),
          {
            id: 'b10ct-a3', type: 'open', kind: 'explain',
            prompt: q('Có người muốn nhân bản voi ma mút từ xương trong băng, mà DNA trong xương đã vỡ vụn. Con giải thích cần những gì và vì sao việc này khó.', 'Someone wants to clone a mammoth from bones in the ice, but the DNA in them is in tiny bits. Explain what is needed and why it is so hard.'),
            figure: { svg: figA3, alt: q('Xương với DNA đứt đoạn, trứng rỗng, rồi con voi có dấu hỏi.', 'A bone with broken DNA, an empty egg, then an elephant with a question mark.') },
            points: [
              q('Cần nhân còn nguyên gene; DNA vỡ vụn thì không dùng được.', 'You need a nucleus with whole genes; broken DNA will not do.'),
              q('Cần trứng và con mẹ mang thai của loài gần, như voi châu Á.', 'You need an egg and a mother from a close relative, such as the Asian elephant.'),
              q('Vài bản sao giống hệt nhau chưa đủ để loài sống lại lâu dài.', 'A few identical copies are not enough to keep a species going.')
            ],
            model: q('Muốn nhân bản phải có một nhân còn đủ gene, một trứng rút nhân và một con mẹ mang thai. DNA ma mút đã vỡ nên không có nhân nguyên. Phải mượn trứng và bụng voi châu Á, mà loài này cũng đang hiếm. Nếu có vài con giống hệt nhau thì chúng cũng dễ chết vì cùng một bệnh.', 'Cloning needs a nucleus with all its genes, an emptied egg and a mother to carry it. Mammoth DNA is broken, so there is no whole nucleus. You would have to borrow eggs and wombs from Asian elephants, which are rare too. And a few identical mammoths could all die of the same illness.'),
            explain: q('Người ta đang thử cách khác: sửa vài gene của voi cho giống ma mút. Giữ loài còn sống vẫn dễ hơn nhiều.', 'People are trying another way: editing some elephant genes to be like a mammoth’s. Saving living species is still far easier.')
          }
        ],
        mission: q('Cắt một nhánh rau muống hoặc húng quế, một lát cà rốt có cuống, một lát cà rốt ở giữa củ. Cắm trong ít nước 7 ngày, thay nước mỗi ngày. Mẩu nào ra rễ, mẩu nào ra lá, mẩu nào không? Con đoán trước rồi so.', 'Cut a sprig of basil, the top slice of a carrot and a slice from its middle. Stand them in a little water for 7 days, changing it daily. Which grows roots, which leaves, and which nothing? Guess first, then compare.')
      },
      review: {
        cards: [
          { id: 'b10ct-r1', front: q('Tính toàn năng của tế bào là gì?', 'What is totipotency?'), back: q('Khả năng một tế bào phát triển thành cả cơ thể.', 'The ability of one cell to grow into a whole organism.') },
          { id: 'b10ct-r2', front: q('Kể các bước nuôi cấy mô.', 'Name the steps of tissue culture.'), back: q('Mẩu mô, mô sẹo, cây con trong lọ, ra đất.', 'Scrap, callus, plantlet in a jar, out to soil.') },
          { id: 'b10ct-r3', front: q('Con nhân bản giống con nào nhất?', 'Which animal does a clone look most like?'), back: q('Con cho nhân tế bào.', 'The one that gave the nucleus.') },
          { id: 'b10ct-r4', front: q('Tế bào gốc có hai khả năng nào?', 'What two things can stem cells do?'), back: q('Tự làm mới và biệt hoá thành tế bào khác.', 'Renew themselves and turn into other kinds of cell.') },
          { id: 'b10ct-r5', front: q('Vườn cây nhân bản có điểm yếu gì?', 'What is the weak point of a cloned crop?'), back: q('Cùng gene nên dễ chết hàng loạt vì một bệnh.', 'Same genes, so one disease may kill them all.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

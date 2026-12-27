/* Lesson: b10-ferment — Vai trò và ứng dụng của vi sinh vật (Sinh học 10, Chương 6, Bài 22). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-ferment/worker-lab'].model, D = M.draw;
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
  var dish = M.dish, rod = M.rod, yeast = M.yeast, mould = M.mould, VIO = '#7c3aed';
  function crock(x, y, k, c) { return '<path d="M' + (x - 24 * k) + ',' + (y - 60 * k) + ' h' + 48 * k + ' q' + 22 * k + ',' + 28 * k + ' ' + -4 * k + ',' + 60 * k + ' h' + -40 * k + ' q' + -26 * k + ',' + -32 * k + ' ' + -4 * k + ',' + -60 * k + ' Z" fill="' + (c || '#b45309') + '" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x - 28 * k) + '" y="' + (y - 68 * k) + '" width="' + 56 * k + '" height="' + 10 * k + '" rx="4" fill="#78350f" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function fish(x, y, k) { return '<path d="M' + (x - 34 * k) + ',' + y + ' q' + 26 * k + ',' + -24 * k + ' ' + 52 * k + ',0 q' + -26 * k + ',' + 24 * k + ' ' + -52 * k + ',0 Z M' + (x + 16 * k) + ',' + y + ' l' + 18 * k + ',' + -13 * k + ' v' + 26 * k + ' Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 20 * k, y - 3 * k, 3 * k, INK); }
  function bottle(x, y, k, c) { return '<path d="M' + (x - 8 * k) + ',' + (y - 74 * k) + ' h' + 16 * k + ' v' + 20 * k + ' q' + 14 * k + ',' + 6 * k + ' ' + 14 * k + ',' + 20 * k + ' v' + 34 * k + ' h' + -44 * k + ' v' + -34 * k + ' q0,' + -14 * k + ' ' + 14 * k + ',' + -20 * k + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function vat(x, y, k, c) { return '<rect x="' + (x - 30 * k) + '" y="' + (y - 72 * k) + '" width="' + 60 * k + '" height="' + 66 * k + '" rx="' + 14 * k + '" fill="' + (c || '#cbd5e1') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 18 * k) + ',' + (y - 6 * k) + ' v' + 8 * k + ' M' + (x + 18 * k) + ',' + (y - 6 * k) + ' v' + 8 * k + ' M' + x + ',' + (y - 84 * k) + ' v' + 12 * k, INK, 4); }
  function flame(x, y, k) { return '<path d="M' + (x - 14 * k) + ',' + y + ' q' + -5 * k + ',' + -20 * k + ' ' + 14 * k + ',' + -36 * k + ' q' + 20 * k + ',' + 16 * k + ' ' + 14 * k + ',' + 36 * k + ' Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>'; }
  function ring(x, y, r, gene) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#1d4ed8" stroke-width="5"/>' + (gene ? path('M' + (x - r * 0.7) + ',' + (y - r * 0.7) + ' A' + r + ',' + r + ' 0 0 1 ' + (x + r * 0.7) + ',' + (y - r * 0.7), RED, 7) : ''); }
  function bug(x, y, k, gene) { return '<rect x="' + (x - 42 * k) + '" y="' + (y - 24 * k) + '" width="' + 84 * k + '" height="' + 48 * k + '" rx="' + 24 * k + '" fill="#dcfce7" stroke="#166534" stroke-width="3.5"/>' + ring(x, y, 13 * k, gene); }

  var figHook = card(fish(62, 40, 1) + tile(30, 72, 64, 32, '#fff') + lab(80, 134, 'cá và muối', 'fish and salt') + go(108, 72, 144, 72, INK) + crock(196, 106, 1.2) + go(244, 72, 280, 72, INK) + bottle(328, 106, 1.15, '#b45309') + lab(206, 134, 'một năm', 'one year', RED) + lab(328, 134, 'nước mắm', 'fish sauce', ORANGE), 170);

  /* learning part 1 */
  var figTiny = card([[40, 40], [74, 58], [46, 78], [88, 32], [90, 84]].map(function (p) { return rod(p[0], p[1], 0.9); }).join('') + go(116, 60, 164, 60, INK) + vat(210, 106, 1.1) + go(254, 60, 296, 60, INK) + bottle(338, 104, 1.05, '#fde68a') + lab(80, 128, 'thợ tí hon', 'tiny workers', GREEN) + lab(220, 136, 'thùng lớn', 'big tank'), 172);
  var figSelect = card(tile(130, 16, 140, 96, '#ecfccb') + rod(168, 44, 1) + rod(224, 56, 1) + rod(176, 86, 1) + rod(232, 90, 1) + rod(52, 44, 1, '#f87171') + rod(52, 84, 1, '#f87171') + path('M92,28 V100', RED, 8) + lab(200, 138, 'chua, mặn', 'sour, salty', GREEN) + lab(56, 126, 'kẻ phá', 'spoilers', RED) + lab(332, 68, 'ở lại', 'stay'), 174);
  function chain(x, y, n, c) { var s = '', i; for (i = 0; i < n; i++) s += dot(x + i * 17, y, 8, c); return s; }
  var figCut = card(chain(22, 50, 7, '#93c5fd') + path('M76,66 l-10,18 M76,66 l10,18', RED, 5) + go(152, 50, 192, 50, INK) + [[216, 40], [236, 62], [256, 38], [274, 60]].map(function (p) { return dot(p[0], p[1], 8, '#93c5fd'); }).join('') + go(294, 50, 318, 50, INK) + big(352, 60, '☺', ORANGE, 34) + lab(80, 112, 'protein cá', 'fish protein') + lab(262, 112, 'amino acid ngọt', 'savoury bits', '#1d4ed8'), 148);

  /* learning part 2 */
  var figDish = card(dish(92, 74, 0.5, [40, 20, 30], [0, 0, 0]) + go(160, 74, 204, 74, INK) + mould(250, 72, 1.1) + big(318, 82, '=', INK, 34) + bottle(366, 106, 0.9, '#fff') + lab(92, 158, 'vòng trong', 'clear ring') + lab(256, 128, 'mốc xanh', 'green mould', '#0f766e'), 194);
  var figGene = card(path('M20,40 H92', '#94a3b8', 8) + path('M42,40 H72', RED, 8) + go(100, 46, 130, 62, INK) + bug(184, 72, 1.1, true) + go(236, 72, 270, 72, INK) + [[292, 50], [312, 72], [292, 94], [334, 54], [336, 90], [356, 72]].map(function (p) { return dot(p[0], p[1], 8, '#f59e0b'); }).join('') + lab(68, 88, 'gene lạ', 'new gene', RED) + lab(184, 130, 'vi khuẩn', 'bacterium', GREEN) + lab(326, 130, 'thuốc', 'medicine', ORANGE), 166);
  var figVat = card(vat(110, 118, 1.35, '#e2e8f0') + big(110, 78, '37°', RED, 26) + go(20, 50, 64, 50, BLUE) + go(156, 90, 206, 90, ORANGE) + lab(290, 50, 'ấm, đủ ăn, sạch', 'warm, fed, clean') + lab(296, 104, 'lấy sản phẩm', 'take product', ORANGE), 140);

  /* learning part 3 */
  var figWater = card(tile(20, 28, 100, 66, '#a8a29e') + tile(150, 28, 100, 66, '#bfdbfe') + tile(280, 28, 100, 66, '#ecfeff') + go(118, 60, 148, 60, INK) + go(248, 60, 278, 60, INK) + rod(176, 48, 0.8) + rod(218, 48, 0.8) + rod(198, 74, 0.8) + lab(70, 122, 'bẩn', 'dirty') + lab(200, 122, 'vi khuẩn ăn', 'germs eat', GREEN) + lab(330, 122, 'trong', 'clear', BLUE), 158);
  var figGas = card('<path d="M70,112 q0,-76 80,-76 q80,0 80,76 Z" fill="#d6d3d1" stroke="' + INK + '" stroke-width="3"/>' + rod(120, 92, 0.9) + rod(154, 76, 0.9) + rod(184, 96, 0.9) + path('M150,36 V18 H320 V58', INK, 5) + flame(320, 104, 1.1) + go(20, 90, 64, 98, '#78350f') + lab(150, 140, 'kín, không khí', 'sealed, no air') + lab(320, 140, 'nấu ăn', 'cooking', '#1d4ed8'), 176);

  /* questions */
  var figC1 = card(crock(100, 104, 1.1) + crock(290, 104, 1.1) + rod(262, 20, 0.8) + rod(290, 14, 0.8) + rod(318, 20, 0.8) + go(350, 14, 350, 40, GREEN) + lab(100, 132, 'như mọi lần', 'as usual') + lab(290, 132, 'thêm nước cũ', 'old juice added', GREEN), 168);
  var figC2 = card(ring(70, 56, 24, true) + go(108, 56, 148, 56, INK) + bug(204, 56, 1, true) + go(252, 56, 292, 56, INK) + dot(316, 40, 9, '#f59e0b') + dot(340, 56, 9, '#f59e0b') + dot(316, 74, 9, '#f59e0b') + big(376, 66, '?', RED, 34), 112);
  var figP1 = card('<path d="M90,108 q0,-72 80,-72 q80,0 80,72 Z" fill="#d6d3d1" stroke="' + INK + '" stroke-width="3"/>' + rod(150, 84, 0.9) + rod(190, 84, 0.9) + big(320, 50, 'O₂', RED, 30) + go(296, 58, 244, 72, RED) + lab(170, 136, 'hầm biogas', 'the gas pit'), 172);
  var figP2 = card(tile(130, 30, 140, 84, '#d6d3d1') + rod(166, 62, 0.8) + rod(206, 90, 0.8) + rod(236, 60, 0.8) + path('M150,42 l100,60 M250,42 l-100,60', RED, 6) + bottle(62, 100, 1, '#fff') + go(92, 40, 128, 46, INK) + lab(76, 130, 'thuốc tẩy', 'bleach') + lab(212, 142, 'bể phốt', 'septic tank'), 178);
  var figP3 = card(path('M20,100 q30,-44 60,-10 q30,-34 60,10 Z', '#64748b', 5) + path('M60,46 q-10,-12 0,-26 M84,46 q10,-12 0,-26', '#94a3b8', 5) + rod(80, 84, 0.8) + go(152, 66, 196, 66, INK) + tile(212, 22, 66, 84, '#dbeafe') + big(330, 74, '60 °C', RED, 27) + lab(80, 130, 'suối nóng', 'hot spring') + lab(245, 134, 'bột giặt', 'wash powder'), 170);
  var figP4 = card('<ellipse cx="60" cy="54" rx="34" ry="22" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/><circle cx="92" cy="46" r="14" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + path('M42,74 v14 M76,74 v14', INK, 5) + big(66, 118, '× 12', INK, 27) + go(120, 58, 158, 58, INK) + big(204, 68, '2 kg', '#78350f', 28) + go(246, 58, 284, 58, INK) + flame(320, 78, 1.1) + big(364, 72, '?', RED, 36), 136);
  var figP5 = card([['A', vat(54, 104, 0.95)], ['B', path('M118,60 H184', '#94a3b8', 7) + path('M138,60 H166', RED, 7)], ['C', bottle(248, 102, 1, '#fff')], ['D', bug(345, 60, 0.85, true)]].map(function (r, i) { return tile(8 + i * 97, 14, 93, 98, '#f8fafc') + r[1] + big(54.5 + i * 97, 140, r[0], INK, 26); }).join(''), 156);
  var figP6 = card(big(44, 73, '320', INK, 28) + go(90, 62, 114, 62, INK) + tile(122, 30, 70, 62, '#bfdbfe') + rod(157, 62, 0.8) + go(200, 62, 230, 62, INK) + tile(238, 30, 70, 62, '#dbeafe') + rod(273, 62, 0.8) + go(316, 62, 346, 62, INK) + big(370, 76, '?', RED, 38), 108);
  var figA1 = card('<path d="M40,112 q50,-86 100,-70 q60,-4 100,70 Z" fill="#78350f" stroke="' + INK + '" stroke-width="3"/>' + path('M84,40 q-10,-12 0,-24 M140,30 q-10,-10 0,-22 M190,44 q-10,-12 0,-24', '#84cc16', 5) + [[300, 24], [330, 40], [304, 54]].map(function (p) { return dot(p[0], p[1], 6, '#60a5fa'); }).join('') + lab(140, 140, 'ướt sũng', 'soaking wet', BLUE) + lab(318, 100, 'thối', 'stinks', RED), 176);
  var figA2 = card(tile(36, 34, 70, 60, '#fff') + yeast(196, 60, 1.1) + '<path d="M288,94 q-10,-56 44,-56 q54,0 44,56 Z" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>' + [[312, 70], [336, 58], [356, 78], [330, 82]].map(function (p) { return dot(p[0], p[1], 5, '#fffbeb'); }).join('') + big(142, 76, '/', INK, 34) + go(238, 66, 272, 66, INK) + lab(71, 122, 'bột nở', 'soda') + lab(196, 122, 'men', 'yeast') + lab(322, 122, 'bánh phồng', 'puffy cake', ORANGE), 158);
  var figA3 = card(path('M30,44 h56', '#fca5a5', 22) + dot(58, 44, 8, '#fde047') + go(96, 60, 134, 66, INK) + dish(206, 74, 0.52, [18, 40, 26], [0, 0, 0]) + go(278, 72, 314, 72, INK) + tile(326, 40, 54, 62, '#fff') + path('M336,58 h34 M336,72 h34 M336,86 h20', '#94a3b8', 4) + lab(62, 104, 'lấy mủ', 'a swab') + lab(328, 142, 'đơn thuốc', 'the drug'), 178);
  var figSummary = card(crock(54, 82, 0.9) + dish(160, 50, 0.36, [40, 24, 32], [0, 0, 0]) + bug(262, 50, 0.8, true) + flame(352, 84, 1.3) + lab(54, 112, 'món ăn', 'food', ORANGE) + lab(160, 122, 'thuốc', 'drugs', VIO) + lab(262, 112, 'gen', 'gene') + lab(344, 112, 'khí đốt', 'fuel', '#1d4ed8'), 158);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-ferment',
    version: 1,
    minutes: 40,
    summary: q('Con gặp những người thợ tí hon làm ra nước mắm, thuốc kháng sinh, insulin và cả khí đốt.', 'Meet the tiny workers that make fish sauce, antibiotics, insulin and even cooking gas.'),
    terms: [q('lên men', 'fermentation'), q('chất kháng sinh', 'antibiotic'), q('chuyển gene', 'gene transfer'), q('khí sinh học', 'biogas')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'OLM.VN | Học trực tuyến OLM', verified: '2026-12-27', title: q('Ứng dụng của vi sinh vật, Sinh học 10', 'Uses of microbes, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PPm8xxdxqy8' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vi khuẩn tốt làm ra món ngon (tiếng Anh)', 'The beneficial bacteria that make delicious food - Erez Garty'), url: 'https://www.youtube.com/watch?v=eksagPy5tmQ' }
    ],
    steps: {
      hook: {
        scenario: q('Con cá để ngoài trời một ngày là thối. Cũng con cá ấy, ướp thật nhiều muối rồi ủ trong thùng một năm, lại thành nước mắm thơm.', 'A fish left out for a day goes rotten. The same fish, packed in lots of salt and kept in a barrel for a year, becomes fragrant fish sauce.'),
        prompt: q('Trong thùng đã xảy ra chuyện gì?', 'What happened in the barrel?'),
        figure: { svg: figHook, alt: q('Cá và muối vào thùng một năm, thành chai nước mắm.', 'Fish and salt go into a barrel for a year and become fish sauce.') },
        options: [
          { text: q('Muối tan ra rồi tự thành nước mắm', 'The salt dissolved and became fish sauce') },
          { text: q('Protein của cá bị cắt nhỏ thành chất ngon', 'Fish protein was cut into tasty bits') },
          { text: q('Cá bị nắng nấu chín', 'The sun cooked the fish') }
        ],
        answer: 1,
        reveal: q('Muối mặn làm bọn gây thối không sống nổi. Enzyme có sẵn trong ruột cá, cùng vài loài vi khuẩn chịu mặn, thong thả cắt protein thành amino acid. Chính amino acid cho vị ngọt đậm. Con người chọn đúng thợ, đuổi kẻ phá, rồi chờ. Bài này xem ta còn thuê những người thợ nào nữa.', 'So much salt kills off the germs that rot. Enzymes from the fish’s own gut, with a few salt-loving bacteria, slowly cut protein into amino acids. Those give the deep savoury taste. People pick the right workers, keep out the spoilers and wait. Let us see which other workers we hire.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-ferment/worker-lab',
        tasks: [
          { id: 'b10fe-t1', auto: true, text: q('Mở Chọn thuốc nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which drug? Get 4 cases right on the first guess.') },
          { id: 'b10fe-t2', auto: true, text: q('Mở Ai làm món này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who made this? Get 4 cases right on the first guess.') },
          { id: 'b10fe-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hôm nay con đã ăn hoặc dùng thứ gì do vi sinh vật làm ra?', 'Answer for yourself, then tick: what have you eaten or used today that microbes made?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thuê thợ làm món ăn', 'Hiring workers for food'),
            items: [
              { svg: figTiny, alt: q('Nhiều vi khuẩn vào thùng lớn, ra chai sản phẩm.', 'Many bacteria go into a big tank; a bottle of product comes out.'), text: q('Vi sinh vật nhỏ, ăn nhanh, sinh nhanh, lại ăn được cả rỉ đường mía. Mỗi con là một nhà máy tí hon.', 'Microbes are small, eat fast, multiply fast and can live on sugar-cane waste. Each is a tiny factory.') },
              { svg: figSelect, alt: q('Trong vại chua và mặn, thợ xanh ở lại, kẻ phá đỏ bị chặn ngoài.', 'In a sour, salty jar the green workers stay and the red spoilers are kept out.'), text: q('Ta không diệt hết mà **chọn**: muối, chua, kín khí làm kẻ gây thối thua, còn thợ ta cần thì sống khoẻ.', 'We do not kill them all; we **select**. Salt, acid and no air beat the spoilers, while the workers we want do well.') },
              { svg: figCut, alt: q('Chuỗi protein bị cắt thành từng amino acid.', 'A protein chain is cut into single amino acids.'), text: q('Enzyme chúng tiết ra cắt phân tử lớn thành nhỏ: protein thành amino acid, tinh bột thành đường. Món ăn ngon, dễ tiêu hơn.', 'Their enzymes cut large molecules small: protein to amino acids, starch to sugar. Food becomes tastier and easier to digest.') }
            ]
          },
          { type: 'check', question: mc('b10fe-c1', 'predict',
            q('Bà muối hai vại dưa giống nhau. Vại thứ hai bà đổ thêm một bát nước dưa chua của mẻ trước. Vại ấy sẽ thế nào?', 'Grandma pickles two identical jars of cabbage. Into the second she pours a bowl of sour juice from the last batch. How will that jar turn out?'),
            [
              [q('Dễ thối hơn, vì nước cũ là nước bẩn', 'It rots sooner, as old juice is dirty'), q('Trong nước dưa chua ngon, loài nào đang đông nhất?', 'Which germs are the most numerous in good sour juice?')],
              [q('Chua sớm hơn và ít bị hỏng hơn', 'It sours sooner and spoils less often'), q('Thợ đông sẵn và nước đã chua, kẻ phá không kịp chen vào.', 'Many workers and some acid from day one leave spoilers no chance.'), true],
              [q('Không chua được nữa', 'It will never turn sour'), q('Thêm thợ thì việc nhanh lên hay dừng lại?', 'Do more workers speed a job up or stop it?')],
              [q('Hai vại y như nhau, vì cùng một loại rau và muối', 'Both are the same, as cabbage and salt are the same'), q('Còn số vi khuẩn lúc đầu có bằng nhau không?', 'Do they start with the same number of bacteria?')]
            ],
            q('Làm nước tương, rượu, bánh mì cũng giữ lại một ít “cái” của mẻ trước để gây mẻ sau.', 'Makers of soy sauce, wine and bread also keep a little “starter” from one batch for the next.'),
            { svg: figC1, alt: q('Hai vại dưa; vại thứ hai được thêm nước cũ có vi khuẩn.', 'Two jars; old juice with bacteria goes into the second.') }) },
          {
            type: 'chain',
            title: q('Thuê thợ làm thuốc', 'Hiring workers for medicine'),
            items: [
              { svg: figDish, alt: q('Đĩa có vòng trong quanh viên thuốc; mốc xanh làm ra thuốc.', 'A dish with clear rings; a green mould makes the drug.'), text: q('Năm 1928, Fleming thấy quanh một đốm mốc xanh không vi khuẩn nào mọc được. Chất mốc tiết ra là **kháng sinh** penicillin.', 'In 1928 Fleming saw that no bacteria grew around a spot of green mould. What it gave off was the **antibiotic** penicillin.') },
              { svg: figGene, alt: q('Gene người được gắn vào vòng DNA của vi khuẩn; vi khuẩn làm ra hormone.', 'A human gene is put in a bacterium’s DNA ring; it makes the hormone.'), text: q('**Chuyển gene**: gắn gene insulin người vào vòng DNA nhỏ của vi khuẩn. Nó chép gene ấy và làm ra insulin.', '**Gene transfer**: put the human insulin gene into a bacterium’s small DNA ring. It copies the gene and makes insulin.') },
              { svg: figVat, alt: q('Nồi lên men 37 °C, thức ăn vào, sản phẩm ra.', 'A fermenter at 37 °C with food in and product out.'), text: q('Trong nồi **lên men** hàng nghìn lít, máy giữ nhiệt độ, pH, oxygen luôn vừa ý chúng.', 'In **fermenters** holding thousands of litres, machines keep heat, pH and oxygen just as they like.') }
            ]
          },
          { type: 'check', question: mc('b10fe-c2', 'explain',
            q('Vi khuẩn không có tuyến tuỵ, không hề cần insulin. Vậy mà nhận gene người vào, nó làm ra đúng insulin của người. Vì sao?', 'Bacteria have no pancreas and never need insulin. Yet once given the human gene they make exactly human insulin. Why?'),
            [
              [q('Vì vi khuẩn bắt chước tế bào người bên cạnh', 'Because bacteria copy the human cells next to them'), q('Trong nồi lên men có tế bào người nào không?', 'Are there any human cells in the fermenter?')],
              [q('Vì insulin người vốn có sẵn trong đường', 'Because human insulin is already in sugar'), q('Insulin là protein. Đường có phải protein không?', 'Insulin is a protein. Is sugar one?')],
              [q('Vì mọi loài đọc gene theo chung bảng mã', 'Because all living things read genes by one code'), q('Cùng một câu lệnh thì ribosome nào cũng ráp ra protein ấy.', 'Given the same order, any ribosome builds the same protein.'), true],
              [q('Vì vi khuẩn đã biến thành tế bào tuỵ', 'Because the bacteria turned into pancreas cells'), q('Thêm một gene có biến cả con vi khuẩn thành tế bào người không?', 'Does one extra gene make a whole human cell?')]
            ],
            q('Vaccine viêm gan B cũng làm kiểu này: nấm men được cho mượn gene vỏ virus.', 'The hepatitis B vaccine is made this way too: yeast is lent the gene for the virus’s coat.'),
            { svg: figC2, alt: q('Vòng DNA có gene người vào vi khuẩn, insulin đi ra.', 'A DNA ring with a human gene goes into a bacterium; insulin comes out.') }) },
          {
            type: 'chain',
            title: q('Thuê thợ dọn dẹp', 'Hiring cleaners'),
            items: [
              { svg: figWater, alt: q('Nước thải qua bể vi khuẩn thì trong.', 'Waste water passes a tank of bacteria and turns clear.'), text: q('Nhà máy nước thải thổi khí vào bể. Vi khuẩn hiếu khí ăn chất bẩn, rồi lắng xuống thành bùn, để lại nước trong.', 'Sewage works blow air into tanks. Air-loving bacteria eat the dirt, then settle as sludge and leave clear water.') },
              { svg: figGas, alt: q('Hầm kín có vi khuẩn, khí theo ống ra bếp.', 'Bacteria in a sealed pit; gas runs to a stove.'), text: q('**Biogas**: trong hầm kín, vi khuẩn kị khí biến phân chuồng thành khí methane để đun nấu. Bã còn lại bón ruộng.', '**Biogas**: in a sealed pit, air-hating bacteria turn dung into methane for cooking. What is left feeds the fields.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Bánh mì mốc xanh ăn vào như uống penicillin.” Sai. Mốc trên bánh có thể sinh chất độc. Thấy mốc thì bỏ cả ổ.', '“Eating green mouldy bread is like taking penicillin.” False. Bread mould can make poisons. Throw the whole loaf away.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vại món ăn, đĩa kháng sinh, vi khuẩn mang gene, ngọn lửa biogas.', 'A food jar, an antibiotic dish, a bacterium with a gene, a biogas flame.') },
        keyPoints: [
          { svg: figSelect, alt: q('Chọn thợ.', 'Selecting workers.'), text: q('Chỉnh muối, độ chua, khí để chọn đúng thợ.', 'Set salt, acid and air to pick the workers.') },
          { svg: figGene, alt: q('Chuyển gene.', 'Gene transfer.'), text: q('Cho vi khuẩn mượn gene, nó làm thuốc cho ta.', 'Lend bacteria a gene; they make medicine.') },
          { svg: figGas, alt: q('Biogas.', 'Biogas.'), text: q('Chất thải vào, nước trong và khí đốt ra.', 'Waste in; clear water and fuel out.') }
        ],
        links: [
          { lesson: 'b10-microbes', note: q('Nồi lên men giữ vi khuẩn ở pha tăng nhanh.', 'A fermenter keeps bacteria in their fast-growing phase.') },
          { lesson: 'b10-respiration', note: q('Lên men là cách lấy năng lượng khi thiếu oxygen.', 'Fermentation is how cells get energy without oxygen.') },
          { lesson: 'b10-cell-tech', note: q('Cùng một nghề: nuôi tế bào trong điều kiện sạch để lấy thứ ta cần.', 'The same craft: growing cells in clean conditions to get what we need.') }
        ]
      },
      practice: {
        questions: [
          mc('b10fe-p1', 'find-error',
            q('Nhà Tú có hầm biogas. Tú nói: “Bơm thêm không khí xuống cho vi khuẩn khoẻ, sẽ có nhiều khí đốt hơn.” Tú sai ở đâu?', 'Tu’s family has a biogas pit. Tu says: “Pump air down to make the bacteria strong and we will get more gas.” What is wrong?'),
            [
              [q('Vi khuẩn không cần ăn gì cả', 'Bacteria need no food at all'), q('Vậy đổ phân vào hầm để làm gì?', 'Then why put dung into the pit?')],
              [q('Không khí làm hầm quá lạnh', 'Air makes the pit too cold'), q('Nếu bơm khí ấm thì có thêm khí đốt không?', 'Would warm air give more gas?')],
              [q('Khí đốt có sẵn trong phân, vi khuẩn không giúp gì cho việc này', 'The gas is already in dung; bacteria do nothing'), q('Phân đã nấu sôi diệt khuẩn có sinh khí không?', 'Would boiled, sterile dung give off gas?')],
              [q('Loài tạo methane chết khi gặp oxygen', 'The methane makers die when they meet oxygen'), q('Chúng sống từ thời Trái Đất chưa có oxygen.', 'Their kind goes back to an Earth without oxygen.'), true]
            ],
            q('Methane trộn với không khí còn dễ nổ. Đừng bao giờ soi lửa vào miệng hầm.', 'Methane mixed with air can also explode. Never hold a flame to the mouth of a pit.'),
            { svg: figP1, alt: q('Hầm kín có vi khuẩn, mũi tên O₂ đi vào.', 'A sealed pit with bacteria and an O₂ arrow going in.') }),
          mc('b10fe-p2', 'what-if',
            q('Tuần nào nhà Lan cũng đổ cả chai thuốc tẩy đậm đặc xuống bồn cầu, chảy vào bể phốt. Lâu dần chuyện gì dễ xảy ra?', 'Every week Lan’s family pours a whole bottle of strong bleach down the toilet, into the septic tank. What is likely in the long run?'),
            [
              [q('Bể sạch hơn nên không bao giờ phải hút', 'The tank is cleaner and never needs emptying'), q('Ai đang phân huỷ chất thải trong bể?', 'Who breaks down the waste in the tank?')],
              [q('Thuốc tẩy biến hết chất thải thành nước', 'Bleach turns all the waste into water'), q('Áo ngâm thuốc tẩy có tan thành nước không?', 'Does a shirt turn to water in bleach?')],
              [q('Bể mau đầy và bốc mùi', 'The tank fills up fast and smells'), q('Vi khuẩn chết thì không ai ăn chất thải nữa.', 'With the bacteria dead, nobody eats the waste.'), true],
              [q('Vi khuẩn trong bể sinh ra thuốc tẩy', 'The bacteria begin to make bleach'), q('Chúng sống khoẻ trong thuốc tẩy hay chết?', 'Do they thrive in bleach or die?')]
            ],
            q('Dùng lượng nhỏ, đúng hướng dẫn thì không sao. Đừng trộn thuốc tẩy với chất rửa bồn cầu có acid: sinh khí độc.', 'Small amounts used as directed are fine. Never mix bleach with acid toilet cleaner: it gives off poison gas.'),
            { svg: figP2, alt: q('Thuốc tẩy đổ vào bể phốt, vi khuẩn bị gạch chéo.', 'Bleach goes into a septic tank; the bacteria are crossed out.') }),
          mc('b10fe-p3', 'explain',
            q('Nhiều loại bột giặt có enzyme cắt vết máu, vết mỡ. Người ta tìm enzyme ấy ở vi khuẩn sống trong suối nước nóng. Vì sao phải tìm ở đó?', 'Many washing powders have enzymes that cut up blood and grease stains. People looked for them in bacteria from hot springs. Why there?'),
            [
              [q('Vì suối nước nóng rất sạch', 'Because hot springs are very clean'), q('Ta cần nước suối hay cần enzyme?', 'Do we need the water or the enzyme?')],
              [q('Vì enzyme ấy chịu được nước nóng', 'Because such enzymes work in a hot wash'), q('Enzyme của loài khác gặp 60 °C thì hỏng dáng.', 'Enzymes of most species lose their shape at 60 °C.'), true],
              [q('Vì vi khuẩn ở suối biết giặt quần áo', 'Because bacteria in springs know how to wash clothes'), q('Trong suối có vết mỡ trên áo không?', 'Are there greasy shirts in a spring?')],
              [q('Vì chỉ nơi ấy mới có vi khuẩn', 'Because bacteria live nowhere else'), q('Trên tay con có vi khuẩn không?', 'Are there bacteria on your hands?')]
            ],
            q('Enzyme chép DNA dùng trong xét nghiệm PCR cũng lấy từ vi khuẩn suối nước nóng.', 'The DNA-copying enzyme used in PCR tests also came from a hot-spring bacterium.'),
            { svg: figP3, alt: q('Suối nước nóng có vi khuẩn, rồi hộp bột giặt, 60 °C.', 'A hot spring with bacteria, then a box of powder, 60 °C.') }),
          {
            id: 'b10fe-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nhà bác Ba nuôi 12 con lợn, mỗi con thải 2 kg phân một ngày. Mỗi kg phân cho 50 lít biogas. Mỗi ngày được bao nhiêu lít?', 'Uncle Ba keeps 12 pigs, each leaving 2 kg of dung a day. Each kg gives 50 litres of biogas. How many litres a day?'),
            figure: { svg: figP4, alt: q('12 con lợn, mỗi con 2 kg, ra khí đốt.', '12 pigs, 2 kg each, giving gas.') },
            answer: 1200, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 600, feedback: q('Con quên mỗi con lợn thải 2 kg.', 'You forgot that each pig leaves 2 kg.') },
              { value: 100, feedback: q('Đó là khí của một con lợn.', 'That is the gas from just one pig.') }
            ],
            wrongFeedback: q('Tính cả đàn thải bao nhiêu kg trước.', 'Work out the kilograms for all the pigs first.'),
            hint: q('12 × 2 = 24 kg phân mỗi ngày.', '12 × 2 = 24 kg of dung a day.'),
            explain: q('24 × 50 = 1200 lít, tạm đủ nấu ăn cho một gia đình trong ngày.', '24 × 50 = 1200 litres, roughly a day’s cooking for one family.')
          },
          {
            id: 'b10fe-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hình trong nhà máy insulin. Xếp theo thứ tự công việc.', 'Four pictures from an insulin factory. Put them in working order.'),
            figure: { svg: figP5, alt: q('A: nồi lớn. B: đoạn DNA có gene màu đỏ. C: lọ thuốc. D: vi khuẩn mang vòng DNA có gene đỏ.', 'A: a big tank. B: a strip of DNA with a red gene. C: a bottle of medicine. D: a bacterium whose DNA ring has the red gene.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình A', 'Picture A') },
              { text: q('Hình C', 'Picture C') }
            ],
            wrongFeedback: q('Phải có gene rồi mới đưa vào vi khuẩn. Nuôi đông rồi mới lấy thuốc.', 'You need the gene before giving it to a bacterium, and a crowd before taking the drug.'),
            hint: q('Lấy gene, đưa vào, nuôi lớn, lọc sạch.', 'Get the gene, put it in, grow, purify.'),
            explain: q('Bước lọc sạch thường tốn kém nhất, vì thuốc tiêm không được lẫn chút vi khuẩn nào.', 'Purifying often costs the most, as an injection must hold no trace of bacteria.')
          },
          mc('b10fe-p6', 'compute',
            q('Nước thải có 320 mg chất bẩn mỗi lít. Qua mỗi bể, vi khuẩn ăn hết ba phần tư. Sau hai bể còn bao nhiêu?', 'Waste water holds 320 mg of dirt a litre. In each tank bacteria eat three quarters of it. How much is left after two tanks?'),
            [
              [q('20 mg mỗi lít', '20 mg a litre'), q('Mỗi bể còn một phần tư: 320, 80, rồi 20.', 'Each tank leaves one quarter: 320, 80, then 20.'), true],
              [q('180 mg mỗi lít', '180 mg a litre'), q('Con giữ lại phần bị ăn. Phần còn lại là bao nhiêu?', 'You kept the share that was eaten. What share is left?')],
              [q('80 mg mỗi lít', '80 mg a litre'), q('Đó mới qua một bể.', 'That is after just one tank.')],
              [q('0 mg mỗi lít', '0 mg a litre'), q('Bể hai ăn ba phần tư của thứ gì?', 'Tank two eats three quarters of what?')]
            ],
            q('Càng ít chất bẩn thì vi khuẩn ăn càng chậm, nên làm sạch phần cuối luôn khó nhất.', 'The less dirt there is, the slower they eat, so the last bit is always the hardest.'),
            { svg: figP6, alt: q('320 đi qua hai bể vi khuẩn, còn lại chưa biết.', '320 passes two tanks of bacteria; the rest is unknown.') })
        ]
      },
      apply: {
        intro: q('Đống rác ủ, ổ bánh bông, đơn thuốc của bác sĩ: hiểu người thợ tí hon thì làm việc nào cũng dễ.', 'A compost heap, a fluffy cake, a doctor’s prescription: know the tiny workers and each gets easier.'),
        questions: [
          mc('b10fe-a1', 'real-world',
            q('Nhà Hoa ủ rác bếp làm phân. Sau trận mưa, đống ủ ướt sũng, bẹp dí và bốc mùi thối. Hoa nên làm gì?', 'Hoa’s family composts kitchen scraps. After heavy rain the heap is soaked, flat and stinking. What should Hoa do?'),
            [
              [q('Đảo lên và trộn lá khô cho thoáng', 'Turn it and mix in dry leaves to let air in'), q('Có oxygen thì loài hiếu khí làm việc, ít sinh khí thối.', 'With oxygen the air-loving kind take over, with little stench.'), true],
              [q('Tưới thêm nước cho mùi trôi đi', 'Water it more to wash the smell away'), q('Nước lấp hết khe thì khí vào bằng đường nào?', 'If water fills the gaps, how does air get in?')],
              [q('Đậy thật kín bằng nylon', 'Seal it tight under plastic'), q('Thiếu khí có phải là lí do nó thối không?', 'Is lack of air the reason it stinks?')],
              [q('Rắc thuốc diệt khuẩn lên khắp đống ủ', 'Spray germ killer all over the heap'), q('Diệt hết vi khuẩn thì ai biến rác thành phân?', 'With all the germs dead, who makes the compost?')]
            ],
            q('Đống ủ chạy tốt nóng tới 60 °C bên trong, đủ diệt trứng giun và hạt cỏ.', 'A good heap reaches 60 °C inside, enough to kill worm eggs and weed seeds.'),
            { svg: figA1, alt: q('Đống ủ ướt, bốc mùi.', 'A wet, smelly heap.') }),
          mc('b10fe-a2', 'connect',
            q('Bánh bông lan phồng nhờ bột nở, một chất hoá học. Bánh bao phồng nhờ nấm men, một sinh vật. Hai cách khác nhau vậy sao bánh đều xốp?', 'Sponge cake rises with baking powder, a chemical. Steamed buns rise with yeast, a living thing. The ways are so different; why are both fluffy?'),
            [
              [q('Vì cả hai đều làm bột ngọt hơn', 'Because both make the dough sweeter'), q('Ngọt hơn có làm bánh phồng không?', 'Does sweeter mean puffier?')],
              [q('Vì trong bột nở có nấm men', 'Because baking powder has yeast in it'), q('Bột nở có cần ủ cả giờ như men không?', 'Does baking powder need an hour to rest, as yeast does?')],
              [q('Vì cả hai đều hút hết nước ra khỏi bột', 'Because both draw all the water out of the dough'), q('Bột mất nước thì mềm xốp hay cứng?', 'Is dough without water fluffy or hard?')],
              [q('Vì đều thả CO₂, khí bị bột dẻo giữ lại', 'Because both free CO₂, trapped by stretchy dough'), q('Một bên từ phản ứng hoá học, một bên từ lên men.', 'One from a chemical reaction, one from fermentation.'), true]
            ],
            q('Men chậm hơn nhưng để lại mùi thơm riêng, thứ bột nở không có.', 'Yeast is slower but leaves a smell of its own that baking powder cannot give.'),
            { svg: figA2, alt: q('Bột nở và men đều dẫn tới bánh phồng.', 'Baking powder and yeast both lead to a puffy cake.') }),
          {
            id: 'b10fe-a3', type: 'open', kind: 'explain',
            prompt: q('Vết thương của chú Nam mưng mủ. Bác sĩ lấy mủ đem nuôi trên đĩa có nhiều loại thuốc rồi mới kê đơn. Con giải thích vì sao phải làm vậy.', 'Uncle Nam’s wound is full of pus. The doctor grows some of it on a dish with several drugs before writing a prescription. Explain why.'),
            figure: { svg: figA3, alt: q('Lấy mủ, nuôi trên đĩa có ba viên thuốc, rồi kê đơn.', 'A swab, a dish with three pills, then a prescription.') },
            points: [
              q('Mỗi loài vi khuẩn sợ thuốc khác nhau, có con đã kháng thuốc.', 'Each germ fears different drugs, and some are already resistant.'),
              q('Vòng trong rộng, không còn đốm, cho biết thuốc nào diệt được.', 'A wide clear ring with no spots shows which drug works.'),
              q('Dùng đúng thuốc thì mau khỏi và ít tạo con kháng thuốc.', 'The right drug heals faster and breeds fewer resistant germs.')
            ],
            model: q('Nhìn vết mủ không biết là loài nào, mà mỗi loài sợ một thuốc khác nhau. Nuôi trên đĩa thì thấy quanh thuốc nào vi khuẩn không mọc được, đó là thuốc nên dùng. Dùng nhầm thuốc thì bệnh nặng thêm và con kháng thuốc sẽ đông lên. Vì vậy không nên tự mua kháng sinh.', 'You cannot tell the germ by looking at pus, and each kind fears a different drug. On the dish you see which pill stops growth around it; that is the one to use. The wrong drug lets the illness worsen and resistant germs multiply. So do not buy antibiotics on your own.'),
            explain: q('Kết quả mất một, hai ngày. Bệnh nặng thì bác sĩ cho thuốc trước, có kết quả sẽ đổi nếu cần.', 'Results take a day or two. In serious cases doctors start a drug at once and change it later if needed.')
          }
        ],
        mission: q('Hoà men bánh mì khô với nước ấm trong hai chai: một chai thêm thìa đường, một chai không. Chụp bóng bay lên miệng chai, để 40 phút. Quả nào phồng, vì sao? Đừng đậy bằng nắp cứng.', 'Stir dry bread yeast into warm water in two bottles, one with a spoon of sugar and one without. Stretch a balloon over each and wait 40 minutes. Which swells, and why? Never use a hard cap.')
      },
      review: {
        cards: [
          { id: 'b10fe-r1', front: q('Vì sao vi sinh vật hợp làm “nhà máy”?', 'Why are microbes good “factories”?'), back: q('Nhỏ, sinh nhanh, ăn được thứ rẻ tiền, dễ nuôi trong nồi lớn.', 'Small, quick to multiply, cheap to feed and easy to grow in tanks.') },
          { id: 'b10fe-r2', front: q('Muối và độ chua giúp gì khi lên men?', 'How do salt and acid help fermentation?'), back: q('Chặn loài gây thối, để loài ta cần phát triển.', 'They stop the spoilers so that the ones we want can grow.') },
          { id: 'b10fe-r3', front: q('Vi khuẩn làm ra insulin người bằng cách nào?', 'How do bacteria make human insulin?'), back: q('Được chuyển gene insulin người, rồi đọc theo gene ấy.', 'They are given the human insulin gene and follow it.') },
          { id: 'b10fe-r4', front: q('Biogas gồm chủ yếu khí gì, sinh ra khi nào?', 'What gas is mainly in biogas and when is it made?'), back: q('Methane, khi vi khuẩn phân huỷ chất thải trong hầm không có khí.', 'Methane, when bacteria break down waste without air.') },
          { id: 'b10fe-r5', front: q('Vòng trong trên đĩa kháng sinh nói lên điều gì?', 'What does a clear ring on an antibiotic dish mean?'), back: q('Thuốc ở đó chặn được vi khuẩn mọc.', 'The drug there stops the bacteria from growing.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

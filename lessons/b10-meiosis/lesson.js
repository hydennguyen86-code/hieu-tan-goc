/* Lesson: b10-meiosis — Giảm phân và biến dị tổ hợp (Sinh học 10, Chương 5, Bài 17). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-meiosis/shuffle-lab'].model, D = M.draw;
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
  var chrom = M.chrom, PINK = '#db2777', NAVY = '#2563eb', SWAP1 = { right: NAVY }, SWAP2 = { left: PINK };
  function cell(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#fff7ed') + '" stroke="#c2410c" stroke-width="3.5"/>'; }
  function face(x, y, hair, skin) { return '<circle cx="' + x + '" cy="' + y + '" r="27" fill="' + skin + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 27) + ',' + (y - 4) + ' Q' + (x - 22) + ',' + (y - 34) + ' ' + x + ',' + (y - 32) + ' Q' + (x + 22) + ',' + (y - 34) + ' ' + (x + 27) + ',' + (y - 4) + ' Q' + x + ',' + (y - 22) + ' ' + (x - 27) + ',' + (y - 4) + ' Z" fill="' + hair + '"/>' + dot(x - 9, y + 3, 3, INK) + dot(x + 9, y + 3, 3, INK) + path('M' + (x - 9) + ',' + (y + 13) + ' q9,8 18,0', INK, 3); }

  var figHook = card(face(60, 62, '#1c1917', '#fed7aa') + face(150, 62, '#78350f', '#fde68a') + face(240, 62, '#44403c', '#fdba74') + face(330, 62, '#1c1917', '#fef3c7') + lab(195, 126, 'cùng bố mẹ', 'same parents'), 162);

  /* learning part 1: division one */
  var figCross = card(chrom(60, 70, 44, true, PINK) + chrom(92, 70, 44, true, NAVY) + go(130, 70, 186, 70, INK) + chrom(232, 70, 44, true, PINK, SWAP1) + chrom(268, 70, 44, true, NAVY, SWAP2) + lab(338, 72, 'đã đổi', 'swapped', RED), 142);
  function side(x, a, b) { return cell(x, 72, 62) + path('M' + x + ',14 V130', '#cbd5e1', 3) + chrom(x - 18, 48, 20, true, a ? PINK : NAVY) + chrom(x + 18, 48, 20, true, a ? NAVY : PINK) + chrom(x - 18, 98, 14, true, b ? PINK : NAVY) + chrom(x + 18, 98, 14, true, b ? NAVY : PINK); }
  var figLine = card(side(100, 1, 1) + side(300, 1, 0) + lab(200, 72, 'hoặc', 'or'), 146);
  var figSplit = card(cell(90, 72, 56) + chrom(74, 72, 30, true, PINK) + chrom(106, 72, 30, true, NAVY) + go(154, 72, 196, 72, INK) + cell(250, 72, 42) + chrom(250, 72, 28, true, PINK) + cell(344, 72, 42) + chrom(344, 72, 28, true, NAVY) + lab(296, 144, 'vẫn hai sợi', 'still two strands'), 180);

  /* learning part 2 */
  var figTwo = card(cell(60, 40, 32) + chrom(60, 40, 20, true, PINK) + cell(60, 112, 32) + chrom(60, 112, 20, true, NAVY) + go(102, 40, 146, 40, INK) + go(102, 112, 146, 112, INK) + [[184, 40, PINK], [252, 40, PINK], [184, 112, NAVY], [252, 112, NAVY]].map(function (p) { return cell(p[0], p[1], 28) + chrom(p[0], p[1], 18, false, p[2]); }).join('') + lab(336, 74, '4 tế bào', '4 cells', GREEN), 154);
  var figCombo = card([[PINK, PINK], [PINK, NAVY], [NAVY, PINK], [NAVY, NAVY]].map(function (p, i) { var x = 54 + i * 97; return cell(x, 60, 40) + chrom(x - 12, 60, 24, false, p[0]) + chrom(x + 14, 60, 14, false, p[1]); }).join('') + big(200, 134, '2 × 2 = 4', RED, 28), 152);
  var figFert = card(cell(70, 64, 44) + chrom(58, 64, 24, false, PINK) + chrom(84, 64, 14, false, NAVY) + big(136, 74, '+', INK, 32) + cell(200, 64, 44, '#ecfeff') + chrom(188, 64, 24, false, ORANGE) + chrom(214, 64, 14, false, '#0d9488') + go(252, 64, 282, 64, INK) + cell(336, 64, 50) + chrom(312, 64, 24, false, PINK) + chrom(328, 64, 24, false, ORANGE) + chrom(346, 64, 14, false, NAVY) + chrom(360, 64, 14, false, '#0d9488') + big(70, 138, 'n', INK, 28) + big(200, 138, 'n', INK, 28) + big(336, 142, '2n', RED, 28), 158);

  /* learning part 3 */
  var figDown = card(cell(70, 66, 44) + chrom(58, 66, 22, false, PINK) + chrom(82, 66, 22, false, PINK) + big(134, 76, '+', INK, 32) + cell(188, 66, 34, '#ecfeff') + chrom(188, 66, 22, false, NAVY) + go(228, 66, 260, 66, INK) + cell(318, 66, 50, '#fef9c3') + chrom(298, 66, 22, false, PINK) + chrom(318, 66, 22, false, PINK) + chrom(338, 66, 22, false, NAVY) + lab(296, 142, 'ba chiếc 21', 'three of no. 21', RED), 178);
  var figFactors = card(path('M58,24 V84', '#cbd5e1', 16) + path('M58,48 V84', RED, 9) + dot(58, 96, 16, RED) + '<path d="M170,30 h52 v16 l-12,10 v54 h-28 v-54 l-12,-10 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="332" cy="68" r="42" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M332,68 V40 M332,68 L354,78', INK, 5) + lab(66, 140, 'nhiệt độ', 'heat') + lab(200, 140, 'hormone', 'hormones') + lab(340, 140, 'tuổi', 'age'), 176);

  /* questions */
  var figC1 = card(cell(100, 74, 64) + [0, 1, 2].map(function (i) { return chrom(64 + i * 40 - 9, 74, 32 - i * 8, false, PINK) + chrom(64 + i * 40 + 9, 74, 32 - i * 8, false, NAVY); }).join('') + go(172, 74, 214, 74, INK) + cell(262, 74, 38) + big(262, 86, '?', RED, 34) + cell(346, 74, 38) + big(346, 86, '?', RED, 34), 150);
  var figC2 = card(face(60, 46, '#e5e7eb', '#fed7aa') + face(150, 46, '#e5e7eb', '#fde68a') + chrom(290, 82, 60, false, PINK) + '<path d="M290,98 V142" stroke="' + NAVY + '" stroke-width="8" stroke-linecap="round"/>' + go(182, 84, 256, 84, INK) + lab(100, 140, 'ông bà ngoại', 'grandparents') + big(340, 62, 'A', PINK, 28) + big(340, 134, 'B', NAVY, 28), 176);
  var figP1 = card(cell(80, 74, 46) + go(134, 74, 176, 74, INK) + cell(240, 74, 48, '#fef9c3') + cell(318, 36, 11) + cell(330, 72, 11) + cell(318, 108, 11) + lab(90, 146, 'trước', 'before') + lab(262, 146, 'sau', 'after'), 182);
  function horse(x, k, ear, c) { return '<path d="M' + (x - 40 * k) + ',' + (100 - 44 * k) + ' h' + 58 * k + ' l' + 14 * k + ',' + -26 * k + ' l' + 22 * k + ',' + 12 * k + ' l' + -8 * k + ',' + 10 * k + ' l' + -10 * k + ',' + -2 * k + ' l' + -8 * k + ',' + 26 * k + ' v' + 24 * k + ' h' + -8 * k + ' v' + -20 * k + ' h' + -44 * k + ' v' + 20 * k + ' h' + -8 * k + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x + 34 * k) + ',' + (100 - 70 * k) + ' v' + -ear * k, c, 6); }
  var figP2 = card(horse(62, 1, 10, '#a16207') + big(136, 80, '×', INK, 28) + horse(196, 0.8, 24, '#9ca3af') + go(246, 72, 278, 72, INK) + horse(326, 0.95, 20, '#78716c') + big(62, 128, '64', INK, 26) + big(196, 128, '62', INK, 26) + big(326, 128, '63', RED, 26), 146);
  var figP3 = card(chrom(80, 66, 44, true, PINK) + path('M108,48 q26,-22 40,0 M148,84 q-22,22 -40,0', INK, 4) + go(172, 66, 222, 66, INK) + big(262, 80, '?', RED, 40) + lab(340, 66, 'hai sợi', '2 strands'), 134);
  var figP4 = card(path('M110,130 V40 M110,96 q-50,-10 -60,-50 q50,0 60,40 M110,80 q50,-10 60,-46 q-50,0 -60,34', '#16a34a', 8) + '<ellipse cx="126" cy="92" rx="13" ry="28" fill="#fbbf24" stroke="' + INK + '" stroke-width="2.5"/>' + big(286, 74, '2n = 20', RED, 32) + lab(286, 110, 'cây ngô', 'maize'), 144);
  function stage(x, l, inner) { return tile(x - 44, 16, 88, 118, '#f8fafc') + big(x, 158, l, INK, 27) + inner; }
  var figP5 = card(stage(56, 'A', [[36, 48], [76, 48], [36, 100], [76, 100]].map(function (p, i) { return cell(p[0], p[1], 17) + chrom(p[0], p[1], 9, false, i < 2 ? PINK : NAVY); }).join('')) + stage(152, 'B', cell(152, 75, 38) + chrom(143, 75, 24, true, PINK, SWAP1) + chrom(164, 75, 24, true, NAVY, SWAP2)) + stage(248, 'C', cell(248, 46, 24) + chrom(248, 46, 15, true, PINK) + cell(248, 104, 24) + chrom(248, 104, 15, true, NAVY)) + stage(344, 'D', cell(344, 75, 38) + path('M344,40 V110', '#94a3b8', 3) + chrom(327, 75, 22, true, PINK) + chrom(361, 75, 22, true, NAVY)), 176);
  var figP6 = card(cell(90, 62, 42, '#fef9c3') + big(90, 72, '16', INK, 30) + big(168, 74, '×', INK, 34) + cell(246, 62, 42, '#ecfeff') + big(246, 72, '16', INK, 30) + big(332, 74, '= ?', RED, 34) + lab(90, 132, 'trứng', 'kinds of egg') + lab(260, 132, 'tinh trùng', 'kinds of sperm'), 168);
  function melon(x, k, c) { return '<ellipse cx="' + x + '" cy="78" rx="' + 38 * k + '" ry="' + 30 * k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figA1 = card(melon(76, 1, '#22c55e') + go(124, 78, 170, 78, INK) + melon(212, 0.6, '#84cc16') + melon(280, 0.95, '#166534') + melon(350, 0.75, '#fde047') + lab(76, 136, 'vụ này', 'this year') + lab(280, 136, 'vụ sau', 'next year', RED), 172);
  var figA2 = card([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return chrom(34 + i * 42, 54, 32 - i * 2, false, PINK) + chrom(48 + i * 42, 54, 32 - i * 2, false, NAVY); }).join('') + big(372, 62, '…', INK, 30) + big(200, 130, '23', RED, 34), 146);
  var figA3 = card(cell(76, 62, 46, '#fef9c3') + chrom(64, 62, 24, false, PINK) + chrom(88, 62, 24, false, NAVY) + path('M142,62 H250', '#94a3b8', 5) + '<circle cx="196" cy="62" r="24" fill="#fff" stroke="' + INK + '" stroke-width="3.5"/>' + path('M196,62 V46 M196,62 L208,68', INK, 4) + cell(306, 62, 46, '#fef9c3') + chrom(290, 62, 24, false, PINK) + chrom(320, 62, 24, false, NAVY) + lab(196, 126, 'chờ nhiều năm', 'waits for years', RED), 162);
  var figSummary = card(cell(64, 66, 40) + chrom(54, 66, 22, true, PINK) + chrom(76, 66, 22, true, NAVY) + go(112, 66, 142, 66, INK) + cell(180, 36, 22) + chrom(180, 36, 14, true, PINK) + cell(180, 96, 22) + chrom(180, 96, 14, true, NAVY) + go(210, 66, 240, 66, INK) + [[270, 36, PINK], [330, 36, PINK], [270, 96, NAVY], [330, 96, NAVY]].map(function (p) { return cell(p[0], p[1], 20) + chrom(p[0], p[1], 12, false, p[2]); }).join('') + big(64, 142, '2n', INK, 27) + big(300, 146, 'n', RED, 28), 160);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-meiosis',
    version: 1,
    minutes: 40,
    summary: q('Con hiểu giảm phân bớt nửa số NST và xáo trộn chúng ra sao, tính được số kiểu giao tử, biết điều gì xảy ra khi chia nhầm.', 'See how meiosis halves and shuffles chromosomes, count the kinds of gamete, and learn what happens when it goes wrong.'),
    terms: [q('NST tương đồng', 'homologous chromosomes'), q('trao đổi chéo', 'crossing over'), q('giao tử', 'gamete'), q('không phân li', 'nondisjunction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HTV - Đài Hà Nội', verified: '2026-12-27', title: q('Giảm phân, học Sinh học 10 trên truyền hình', 'Meiosis, a televised grade 10 biology lesson (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZWIt0YuV3dk' },
      { kind: 'video', lang: 'en', source: 'Bozeman Science', verified: '2026-12-27', title: q('Các kì của giảm phân (tiếng Anh)', 'Phases of Meiosis'), url: 'https://www.youtube.com/watch?v=16enC385R0w' }
    ],
    steps: {
      hook: {
        scenario: q('Bốn anh chị em cùng bố, cùng mẹ. Người tóc xoăn, người tóc thẳng, người cao, người thấp. Chẳng ai giống hệt ai.', 'Four children share the same father and mother. One has curly hair, one straight, one is tall, one short. No two are alike.'),
        prompt: q('Trừ sinh đôi cùng trứng, có khi nào bố mẹ sinh hai con có DNA giống hệt nhau?', 'Leaving out identical twins, could two parents ever have two children with exactly the same DNA?'),
        figure: { svg: figHook, alt: q('Bốn anh chị em có nét mặt và màu tóc khác nhau.', 'Four brothers and sisters with different faces and hair.') },
        options: [
          { text: q('Có, cứ vài con thì trùng một lần', 'Yes, once every few children') },
          { text: q('Gần như không bao giờ', 'Practically never') },
          { text: q('Có, nếu hai con cùng giới', 'Yes, if both are boys or both girls') }
        ],
        answer: 1,
        reveal: q('Chỉ riêng việc chia các cặp NST, mỗi người đã có hơn 8 triệu kiểu giao tử. Ghép hai người lại thì được khoảng 70 nghìn tỉ kiểu con. Chưa hết, các NST còn đổi đoạn cho nhau. Bộ máy xáo bài ấy tên là giảm phân.', 'Just by sharing out chromosome pairs, each person can make over 8 million kinds of gamete. Put two people together and there are about 70 trillion kinds of child. On top of that, chromosomes swap pieces. This card-shuffling machine is called meiosis.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-meiosis/shuffle-lab',
        tasks: [
          { id: 'b10ms-t1', auto: true, text: q('Mở Mấy kiểu giao tử? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many kinds? Get 4 cases right on the first guess.') },
          { id: 'b10ms-t2', auto: true, text: q('Mở Giao tử có đủ không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the gamete complete? Get 4 cases right on the first guess.') },
          { id: 'b10ms-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: nếu giao tử vẫn còn 2n thì sau mỗi đời số NST sẽ ra sao?', 'Answer for yourself, then tick: if gametes stayed 2n, what would happen to the number in each generation?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lần I: tách các cặp', 'Division I: the pairs part'),
            items: [
              { svg: figCross, alt: q('Hai NST trong một cặp đổi đầu mút cho nhau.', 'Two partners exchange their ends.'), text: q('Kì đầu I: hai NST **tương đồng**, một của bố một của mẹ, nằm sát nhau và đổi đoạn: **trao đổi chéo**.', 'Prophase I: **homologous** partners, one from each parent, lie side by side and swap pieces: **crossing over**.') },
              { svg: figLine, alt: q('Hai cách xếp của hai cặp NST ở kì giữa I.', 'Two ways to line up two pairs in metaphase I.'), text: q('Kì giữa I: các cặp xếp thành **hai hàng**. Cái nào quay về phía nào là ngẫu nhiên, cặp này không theo cặp kia.', 'Metaphase I: pairs line up in **two rows**. Which way each faces is random, and pairs do not follow each other.') },
              { svg: figSplit, alt: q('Hai NST của cặp về hai tế bào, mỗi cái vẫn hai sợi.', 'The partners go to two cells, each still with two strands.'), text: q('Kì sau I: mỗi cặp tách đôi, mỗi cái đi về một phía. Số NST giảm một nửa ở chính bước này.', 'Anaphase I: each pair splits and the partners go opposite ways. This is the step that halves the number.') }
            ]
          },
          { type: 'check', question: mc('b10ms-c1', 'predict',
            q('Tế bào có ba cặp NST như trong hình bước vào giảm phân. Ngay sau lần chia thứ nhất, mỗi tế bào con có gì?', 'A cell with the three pairs in the picture starts meiosis. Just after the first division, what does each daughter hold?'),
            [
              [q('Ba cặp, y như tế bào mẹ', 'Three pairs, just like the mother cell'), q('Kì sau I kéo cái gì tách ra?', 'What does anaphase I pull apart?')],
              [q('Ba chiếc, mỗi chiếc còn hai sợi dính nhau', 'Three, each a joined double strand'), q('Lần II mới tách hai sợi ấy.', 'Those strands wait for division II.'), true],
              [q('Ba chiếc, mỗi chiếc chỉ một sợi', 'Three, each a single strand'), q('Trước khi vào giảm phân, DNA đã được chép chưa?', 'Had the DNA been copied before meiosis began?')],
              [q('Một cặp rưỡi', 'One and a half pairs'), q('Có cặp nào bị cắt làm đôi giữa thân không?', 'Is any chromosome cut through the middle?')]
            ],
            q('Nói gọn: lần I giảm số NST, lần II giảm số sợi.', 'In short: division I halves the chromosomes, division II halves the strands.'),
            { svg: figC1, alt: q('Tế bào ba cặp NST, chia thành hai tế bào chưa biết.', 'A cell with three pairs divides into two unknown ones.') }) },
          {
            type: 'chain',
            title: q('Lần II và cú xáo bài', 'Division II and the shuffle'),
            items: [
              { svg: figTwo, alt: q('Hai tế bào chia tiếp thành bốn tế bào.', 'Two cells divide again to make four.'), text: q('**Lần II** giống nguyên phân: hai sợi của mỗi NST tách ra. Kết quả là bốn tế bào, mỗi tế bào có bộ **n**.', '**Division II** is like mitosis: the two strands separate. One cell has become four, each with a set of **n**.') },
              { svg: figCombo, alt: q('Bốn giao tử khác nhau từ hai cặp NST.', 'Four different gametes from two pairs.'), text: q('Mỗi cặp có hai lựa chọn. Hai cặp thì 2 × 2 kiểu, n cặp thì **2ⁿ** kiểu giao tử.', 'Each pair offers two choices. Two pairs give 2 × 2 kinds, so n pairs give **2ⁿ** kinds of gamete.') },
              { svg: figFert, alt: q('Giao tử n cộng giao tử n thành hợp tử 2n.', 'A gamete n plus a gamete n makes a zygote 2n.'), text: q('**Thụ tinh** ghép hai giao tử ngẫu nhiên. Bộ NST về lại 2n, nhưng là một tổ hợp chưa từng có.', '**Fertilisation** joins two gametes at random. The set is 2n again, but in a combination never seen before.') }
            ]
          },
          { type: 'check', question: mc('b10ms-c2', 'explain',
            q('Trong một NST con nhận từ mẹ, đoạn A là của ông ngoại, đoạn B là của bà ngoại. Sao một NST lại mang phần của cả hai người?', 'One chromosome you got from your mother carries part A from her father and part B from her mother. How can one chromosome hold both?'),
            [
              [q('Vì ông và bà ngoại có họ hàng với nhau', 'Because the grandparents are related'), q('Nếu thế thì phải hiếm. Thật ra ai cũng có NST như vậy.', 'That would be rare, yet everyone has such chromosomes.')],
              [q('Vì trong bụng mẹ, NST của con bị đứt rồi nối lại nhầm', 'Because yours broke and were wrongly joined inside your mother'), q('Chuyện này xảy ra lúc tạo trứng hay sau khi có con?', 'Did this happen when the egg was made or after you began?')],
              [q('Vì hai NST tương đồng của mẹ đã đổi đoạn', 'Because your mother’s two partners swapped pieces'), q('Trao đổi chéo diễn ra khi mẹ tạo trứng.', 'Crossing over took place when she made the egg.'), true],
              [q('Vì trứng nhận cả hai NST rồi trộn chúng ra', 'Because the egg took both and blended them'), q('Giao tử bình thường nhận mấy cái từ mỗi cặp?', 'How many of each pair does a normal gamete take?')]
            ],
            q('Nhờ dấu vết các đoạn này, xét nghiệm DNA lần ra được họ hàng xa.', 'Traces of such pieces let DNA tests find distant relatives.'),
            { svg: figC2, alt: q('Ông bà ngoại, và một NST có đoạn A màu hồng, đoạn B màu xanh.', 'Two grandparents, and a chromosome with a pink part A and a blue part B.') }) },
          {
            type: 'chain',
            title: q('Khi chia nhầm', 'When sharing goes wrong'),
            items: [
              { svg: figDown, alt: q('Giao tử có hai NST 21 gặp giao tử bình thường, thành ba.', 'A gamete with two of number 21 meets a normal one, making three.'), text: q('Một cặp không chịu tách gọi là **không phân li**. Nếu là cặp 21, em bé có ba chiếc: hội chứng Down.', 'A pair that fails to part is called **nondisjunction**. If it is pair 21, the baby has three: Down syndrome.') },
              { svg: figFactors, alt: q('Nhiệt kế, lọ thuốc và đồng hồ.', 'A thermometer, a jar and a clock.'), text: q('Nhiệt độ, hormone, thức ăn, tuổi tác đều ảnh hưởng tới giảm phân. Nhiều loài hoa ngừng tạo phấn khi trời quá nóng.', 'Heat, hormones, food and age all affect meiosis. Many flowers stop making pollen when it is too hot.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Mẹo nhớ: kì giữa một hàng là nguyên phân hoặc lần II; hai hàng thì chắc chắn là lần I.', 'Memory tip: one row in metaphase means mitosis or division II; two rows can just be division I.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Một tế bào 2n qua hai lần chia thành bốn tế bào n.', 'One 2n cell goes through two divisions to four n cells.') },
        keyPoints: [
          { svg: figSplit, alt: q('Tách cặp.', 'Pairs part.'), text: q('Lần I tách cặp, lần II tách sợi.', 'Division I parts pairs, II parts strands.') },
          { svg: figCombo, alt: q('Bốn kiểu giao tử.', 'Four kinds of gamete.'), text: q('n cặp cho 2ⁿ kiểu giao tử.', 'n pairs give 2ⁿ kinds of gamete.') },
          { svg: figCross, alt: q('Đổi đoạn.', 'Pieces swapped.'), text: q('Trao đổi chéo tạo thêm kiểu mới.', 'Crossing over makes still more kinds.') }
        ],
        links: [
          { lesson: 'b10-cell-cycle', note: q('DNA vẫn chép một lần ở pha S, nhưng sau đó chia tới hai lần.', 'DNA is still copied once in S phase, but then divided twice.') },
          { lesson: 'b9-chromosomes-division', note: q('Lớp 9 con so hai kiểu chia; nay con đếm được số cách xáo.', 'In grade 9 you compared two divisions; now you count the shuffles.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ms-p1', 'find-error',
            q('Tú nói: “Một tế bào giảm phân ra bốn tế bào con, vậy mỗi tế bào sinh trứng cho bốn trứng.” Tú sai ở đâu?', 'Tu says: “Meiosis turns one cell into four, so each egg mother cell gives four eggs.” What is wrong?'),
            [
              [q('Tế bào sinh trứng không giảm phân', 'Egg mother cells do not go through meiosis'), q('Vậy trứng có mấy bộ NST?', 'Then how many sets would an egg have?')],
              [q('Tế bào sinh trứng chia ra được tám trứng', 'An egg mother cell makes eight eggs'), q('Hai lần chia thì được nhiều nhất mấy tế bào?', 'How many cells can two divisions make at most?')],
              [q('Trứng và tinh trùng đều do nguyên phân tạo ra', 'Eggs and sperm are both made by simple mitosis'), q('Thế thì sau mỗi đời NST sẽ gấp đôi.', 'Then chromosomes would double each generation.')],
              [q('Một cái thành trứng, ba cái bé xíu tiêu đi', 'One becomes the egg; three tiny ones wither'), q('Dồn hết chất dinh dưỡng cho một trứng.', 'All the food goes into one egg.'), true]
            ],
            q('Bên nam thì khác: cả bốn tế bào đều thành tinh trùng, vì tinh trùng cần nhiều chứ không cần to.', 'In males all four become sperm, since sperm need to be many, not big.'),
            { svg: figP1, alt: q('Một tế bào lớn và ba tế bào rất nhỏ.', 'One large cell and three very small ones.') }),
          mc('b10ms-p2', 'what-if',
            q('Ngựa có 64 NST, lừa có 62 NST. Con của chúng là con la, có 63 NST, rất khoẻ mạnh. Khi la giảm phân tạo giao tử thì sao?', 'A horse has 64 chromosomes and a donkey 62. Their young, the mule, has 63 and is very strong. What happens when a mule tries to make gametes?'),
            [
              [q('Bình thường, vì la khoẻ hơn cả ngựa', 'All goes well, as mules are stronger than horses'), q('Khoẻ thì có làm 63 chia hết cho 2 không?', 'Does strength make 63 divide evenly by 2?')],
              [q('Giao tử nào cũng có đúng 63 NST và đều bình thường', 'Every gamete has exactly 63 and all are fine'), q('Lần I có tách các cặp ra không?', 'Does division I part the pairs?')],
              [q('NST không ghép cặp được nên la hầu như vô sinh', 'They cannot pair up, so mules are sterile'), q('Không có bạn cặp đúng thì chia không đều.', 'Without proper partners, the sharing is uneven.'), true],
              [q('La sinh ra ngựa con hoặc lừa con', 'The mule gives birth to horses or donkeys'), q('Muốn vậy phải lọc ra đủ bộ của một loài.', 'It would have to sort out a full set of one species.')]
            ],
            q('Vì vậy muốn có la thì lần nào cũng phải cho lừa đực phối với ngựa cái.', 'So every mule must come from a new mating of a male donkey and a female horse.'),
            { svg: figP2, alt: q('Ngựa 64, lừa 62, la 63.', 'Horse 64, donkey 62, mule 63.') }),
          mc('b10ms-p3', 'explain',
            q('Đôi khi hai sợi của cùng một NST kép đổi đoạn cho nhau. Việc đó không tạo ra giao tử mới nào. Vì sao?', 'Sometimes the two strands of the same doubled chromosome swap pieces. That makes no new kind of gamete. Why?'),
            [
              [q('Vì tế bào phát hiện ra và đổi lại như cũ', 'Because the cell notices and swaps them back'), q('Kể cả không đổi lại thì có gì khác đi không?', 'Even if it did not, would anything differ?')],
              [q('Vì hai sợi ấy là bản sao y hệt nhau', 'Because the strands are exact copies'), q('Đổi hai trang giống nhau thì quyển sách vẫn thế.', 'Swap two identical pages and the book is unchanged.'), true],
              [q('Vì các đoạn bị đổi quá ngắn để chứa một gene', 'Because the pieces are too short to hold a gene'), q('Nếu đoạn dài thì kết quả có khác không?', 'Would long pieces change the outcome?')],
              [q('Vì đổi đoạn chỉ xảy ra ở nguyên phân', 'Because swapping happens just in mitosis'), q('Con vừa học nó ở kì đầu của lần nào?', 'In which division did you just meet it?')]
            ],
            q('Muốn có cái mới, hai bên phải khác nhau: một của bố, một của mẹ.', 'For something new the two sides must differ: one from each parent.'),
            { svg: figP3, alt: q('Một NST kép có hai sợi cùng màu đổi đoạn.', 'A doubled chromosome whose two same-coloured strands swap.') }),
          {
            id: 'b10ms-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cây ngô có 2n = 20. Không tính trao đổi chéo, một cây tạo được nhiều nhất bao nhiêu kiểu giao tử?', 'Maize has 2n = 20. Leaving out crossing over, at most how many kinds of gamete can one plant make?'),
            figure: { svg: figP4, alt: q('Cây ngô, 2n = 20.', 'A maize plant, 2n = 20.') },
            answer: 1024, tolerance: 0, unit: q('kiểu', 'kinds'),
            commonErrors: [
              { value: 1048576, feedback: q('Con đã nhân 20 lần. 20 là số chiếc hay số cặp?', 'You multiplied 20 times. Is 20 the number of chromosomes or of pairs?') },
              { value: 100, feedback: q('Con lấy số cặp nhân với chính nó. Mỗi cặp có mấy lựa chọn?', 'You multiplied the pairs by themselves. How many choices has each pair?') }
            ],
            wrongFeedback: q('Tìm số cặp trước. Mỗi cặp nhân thêm một lần 2.', 'Find the number of pairs first. Each pair is one more times 2.'),
            hint: q('20 chiếc là 10 cặp. Nhân 2 với chính nó 10 lần.', '20 chromosomes are 10 pairs. Multiply ten 2s together.'),
            explain: q('n = 10, và 2¹⁰ = 1024. Người có n = 23 nên con số lên tới hơn 8 triệu.', 'n = 10, and 2¹⁰ = 1024. Humans have n = 23, which gives over 8 million.')
          },
          {
            id: 'b10ms-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hình chụp cùng một tế bào ở bốn lúc của giảm phân. Xếp theo thứ tự thời gian, sớm nhất trước.', 'Four pictures show one cell at four moments of meiosis. Put them in time order, earliest first.'),
            figure: { svg: figP5, alt: q('A: bốn tế bào, mỗi cái một sợi. B: hai NST đổi đoạn. C: hai tế bào, NST còn hai sợi. D: cặp NST xếp hai hàng.', 'A: four cells with one strand each. B: two partners swapping. C: two cells, two strands each. D: a pair in two rows.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình C', 'Picture C') },
              { text: q('Hình A', 'Picture A') }
            ],
            wrongFeedback: q('Đếm số tế bào trong mỗi hình, rồi tìm hình các cặp còn nằm sát nhau.', 'Count the cells in each picture, then find the one where partners lie close.'),
            hint: q('Một tế bào, rồi hai, rồi bốn. Đổi đoạn xảy ra trước khi xếp hàng.', 'One cell, then two, then four. Swapping comes before lining up.'),
            explain: q('Kì đầu I, kì giữa I, hết lần I, hết lần II.', 'Prophase I, metaphase I, end of division I, end of division II.')
          },
          mc('b10ms-p6', 'compute',
            q('Mỗi con ruồi giấm, đực hay cái, tạo được 16 kiểu giao tử. Một cặp ruồi có thể sinh ra tối đa bao nhiêu kiểu ghép trứng với tinh trùng?', 'Each fruit fly, male or female, can make 16 kinds of gamete. At most how many egg and sperm combinations can one pair of flies have?'),
            [
              [q('256', '256'), q('Mỗi kiểu trứng gặp được cả 16 kiểu tinh trùng.', 'Each kind of egg can meet all 16 kinds of sperm.'), true],
              [q('160', '160'), q('Vẽ bảng 16 hàng, 16 cột. Có bao nhiêu ô?', 'Draw a table with 16 rows and 16 columns. How many squares?')],
              [q('16', '16'), q('Đó mới là phía mẹ. Còn phía bố?', 'That is the mother’s side. And the father’s?')],
              [q('32', '32'), q('Con đã cộng. Trứng gặp tinh trùng thì cộng hay nhân?', 'You added. When eggs meet sperm, add or multiply?')]
            ],
            q('Loài chỉ có 4 cặp NST mà đã được từng ấy. Loài càng nhiều cặp thì con cháu càng đa dạng.', 'And that is with just 4 pairs. More pairs mean more varied offspring.'),
            { svg: figP6, alt: q('16 kiểu trứng nhân 16 kiểu tinh trùng.', '16 kinds of egg times 16 kinds of sperm.') })
        ]
      },
      apply: {
        intro: q('Hạt giống mua mỗi vụ, vài phép xác suất, một lần đi khám thai: giảm phân có mặt ở cả ba.', 'Seed bought each season, a bit of probability, a check-up for a mother-to-be: meiosis is in all three.'),
        questions: [
          mc('b10ms-a1', 'real-world',
            q('Bác nông dân trồng dưa lai, quả nào cũng to và ngọt đều. Bác giữ hạt trồng vụ sau thì quả to quả nhỏ, ngọt nhạt lẫn lộn. Vì sao?', 'A farmer grows hybrid melons, all big and sweet. The seed saved for next season gives large and small, sweet and bland. Why?'),
            [
              [q('Giảm phân đã xáo lại bộ gene của cây lai', 'Meiosis reshuffled the hybrid’s genes'), q('Mỗi hạt nhận một tổ hợp khác nhau.', 'Every seed got a different combination.'), true],
              [q('Hạt để lâu trong nhà nên quên mất cách làm quả ngọt', 'Seeds kept indoors forgot how to make sweet fruit'), q('Gene có quên được không?', 'Can genes forget?')],
              [q('Đất năm sau xấu đi đều khắp ruộng', 'The soil got equally poor all over the field'), q('Nếu đất xấu đều thì vì sao vẫn có quả rất ngọt?', 'Then why are some melons still very sweet?')],
              [q('Cây lai không có NST', 'Hybrid plants have no chromosomes'), q('Không NST thì lấy gì mà mọc thành cây?', 'With none, how could it grow at all?')]
            ],
            q('Vì vậy hạt lai phải mua mới mỗi vụ. Muốn giữ y nguyên thì giâm cành, ghép cành hoặc nuôi mô.', 'So hybrid seed is bought anew each season. To keep a plant unchanged, use cuttings, grafts or tissue culture.'),
            { svg: figA1, alt: q('Vụ này dưa giống nhau; vụ sau mỗi quả một kiểu.', 'This year the melons match; next year each is different.') }),
          mc('b10ms-a2', 'connect',
            q('Ở mỗi cặp trong 23 cặp NST, mẹ truyền cho con hoặc chiếc của ông ngoại, hoặc chiếc của bà ngoại. Cơ hội con nhận toàn bộ 23 chiếc của bà là bao nhiêu?', 'For each of 23 pairs, your mother passes on either her father’s or her mother’s one. What is the chance you got all 23 from her mother?'),
            [
              [q('Một nửa', 'One half'), q('Một nửa là cho một cặp. Còn 22 cặp nữa.', 'That is for one pair. There are 22 more.')],
              [q('Một phần 23', 'One in 23'), q('Các cặp độc lập thì nhân xác suất hay chia đều?', 'If pairs are independent, do you multiply or share out?')],
              [q('Bằng 0, vì tự nhiên luôn chia đều cho cả hai ông bà', '0, as nature always shares equally between grandparents'), q('Có ai đứng ra chia cho đều không, hay là ngẫu nhiên?', 'Does anyone make it even, or is it chance?')],
              [q('Cực nhỏ, như tung 23 đồng xu đều ngửa', 'Tiny, like 23 coins all landing heads'), q('Nhân một nửa với chính nó 23 lần.', 'Multiply one half by itself 23 times.'), true]
            ],
            q('Khoảng một phần 8 triệu. Vì vậy con có nét của cả ông lẫn bà.', 'About one in 8 million. That is why you take after both of them.'),
            { svg: figA2, alt: q('23 cặp NST, mỗi cặp một hồng một xanh.', '23 pairs of chromosomes, each one pink and one blue.') }),
          {
            id: 'b10ms-a3', type: 'open', kind: 'explain',
            prompt: q('Trứng của người mẹ bắt đầu giảm phân từ trước khi mẹ chào đời, rồi dừng chờ hàng chục năm. Con giải thích vì sao mẹ càng lớn tuổi thì con càng dễ mắc hội chứng Down, và xét nghiệm sớm giúp được gì.', 'A woman’s eggs begin meiosis before she is born, then wait for decades. Explain why Down syndrome is more likely with an older mother, and how an early test helps.'),
            figure: { svg: figA3, alt: q('Tế bào trứng có một cặp NST chờ nhiều năm.', 'An egg cell whose pair of chromosomes waits for years.') },
            points: [
              q('Cặp NST phải dính nhau chờ rất lâu trước khi tách.', 'The pair must stay joined for a long time before it parts.'),
              q('Chờ càng lâu càng dễ chia nhầm, trứng có hai chiếc số 21.', 'The longer the wait, the more errors: an egg with two of number 21.'),
              q('Biết sớm để theo dõi tim và chuẩn bị chăm sóc con.', 'Knowing early lets doctors watch the heart and the family prepare.')
            ],
            model: q('Trứng dừng giữa giảm phân hàng chục năm, các cặp NST phải dính nhau rất lâu. Chờ càng lâu, cặp 21 càng dễ không tách, trứng mang hai chiếc và con có ba chiếc. Xét nghiệm sớm giúp bác sĩ theo dõi tim em bé và gia đình chuẩn bị chăm sóc.', 'Eggs pause in meiosis for decades, so pairs stay joined very long. The longer the wait, the more likely pair 21 fails to part: the egg carries two and the child has three. An early test lets doctors watch the baby’s heart and the family prepare.'),
            explain: q('Mẹ trẻ cũng có thể sinh con bị Down. Các bạn ấy học được, làm việc được và cần được đối xử tử tế.', 'Young mothers can have a child with Down syndrome too. These children can learn and work, and deserve kindness.')
          }
        ],
        mission: q('Lấy 3 đồng xu, mỗi đồng là một cặp NST. Ngửa là của ông, sấp là của bà. Tung cả ba 20 lần và ghi lại. Con gặp được mấy kiểu khác nhau trong 8 kiểu?', 'Take 3 coins, each one a pair of chromosomes. Heads is from grandpa, tails from grandma. Toss all three 20 times and note them. How many of the 8 kinds did you meet?')
      },
      review: {
        cards: [
          { id: 'b10ms-r1', front: q('Lần I và lần II của giảm phân tách cái gì?', 'What do divisions I and II part?'), back: q('Lần I tách các cặp tương đồng, lần II tách hai sợi.', 'Division I parts homologous pairs, division II the two strands.') },
          { id: 'b10ms-r2', front: q('Trao đổi chéo xảy ra ở kì nào?', 'When does crossing over happen?'), back: q('Kì đầu I.', 'In prophase I.') },
          { id: 'b10ms-r3', front: q('Loài có n cặp NST thì có bao nhiêu kiểu giao tử?', 'How many kinds of gamete do n pairs give?'), back: q('2ⁿ kiểu, chưa kể trao đổi chéo.', '2ⁿ, not counting crossing over.') },
          { id: 'b10ms-r4', front: q('Ba nguồn làm con cái khác nhau là gì?', 'What three things make offspring differ?'), back: q('Trao đổi chéo, các cặp chia ngẫu nhiên, thụ tinh ngẫu nhiên.', 'Crossing over, random sharing of pairs, random fertilisation.') },
          { id: 'b10ms-r5', front: q('Không phân li là gì?', 'What is nondisjunction?'), back: q('Một cặp hoặc hai sợi không tách, giao tử thừa hoặc thiếu một NST.', 'A pair or two strands fail to part, so a gamete has one too many or too few.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

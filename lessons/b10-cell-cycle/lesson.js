/* Lesson: b10-cell-cycle — Chu kì tế bào và ung thư (Sinh học 10, Chương 5, Bài 16). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-cell-cycle/gate-lab'].model, D = M.draw;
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
  var chrom = M.chrom, ladder = M.ladder, light = M.light, PINK = '#db2777', NAVY = '#2563eb';
  function cell(x, y, r, c, nuc) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#fff7ed') + '" stroke="#c2410c" stroke-width="3.5"/>' + (nuc === false ? '' : '<circle cx="' + x + '" cy="' + y + '" r="' + r1(r * 0.42) + '" fill="#a78bfa"/>'); }
  /** Ring cut into parts by hours. */
  function ring(x, y, r, parts) { var t = -Math.PI / 2, all = parts.reduce(function (s, p) { return s + p[0]; }, 0); return parts.map(function (p) { var a = t, b = t + 2 * Math.PI * p[0] / all; t = b; return '<path d="M' + r1(x + r * Math.cos(a)) + ',' + r1(y + r * Math.sin(a)) + ' A' + r + ',' + r + ' 0 ' + (b - a > Math.PI ? 1 : 0) + ' 1 ' + r1(x + r * Math.cos(b)) + ',' + r1(y + r * Math.sin(b)) + '" fill="none" stroke="' + p[1] + '" stroke-width="22"/>'; }).join(''); }
  function clump(x, y, n) { var s = '', i, a; for (i = 0; i < n; i++) { a = i * 2.4; s += cell(r1(x + 9 * Math.sqrt(i) * Math.cos(a)), r1(y + 9 * Math.sqrt(i) * Math.sin(a)), 11, '#fecaca'); } return s; }

  var figHook = card(cell(70, 66, 22) + go(104, 66, 150, 66, INK) + clump(196, 66, 14) + go(246, 66, 286, 66, INK) + clump(336, 66, 26) + big(70, 128, '1951', INK, 26) + lab(326, 144, 'bây giờ', 'today', RED), 180);

  /* learning part 1: the clock */
  var figG1 = card(ring(90, 80, 56, [[11, '#22c55e'], [8, '#cbd5e1'], [4, '#cbd5e1'], [1, '#cbd5e1']]) + big(90, 90, 'G1', GREEN, 30) + cell(214, 80, 24) + go(246, 80, 282, 80, INK) + cell(330, 80, 42), 158);
  var figS = card(ring(90, 80, 56, [[11, '#cbd5e1'], [8, NAVY], [4, '#cbd5e1'], [1, '#cbd5e1']]) + big(90, 90, 'S', NAVY, 32) + chrom(214, 80, 38, false, PINK) + go(240, 80, 290, 80, INK) + chrom(334, 80, 38, true, PINK), 158);
  var figM = card(ring(90, 80, 56, [[11, '#cbd5e1'], [8, '#cbd5e1'], [4, '#f59e0b'], [1, RED]]) + big(90, 90, 'M', RED, 30) + cell(222, 80, 36) + go(262, 80, 292, 80, INK) + cell(340, 48, 26) + cell(340, 112, 26), 158);

  /* learning part 2: checkpoints */
  var figGate1 = card(cell(70, 64, 34) + ladder(134, 48, 130, 0) + light(200, 128, 0) + big(330, 78, '→ S', NAVY, 32), 162);
  var figGate2 = card(ladder(30, 42, 200, 3) + go(246, 58, 286, 58, GREEN) + lab(338, 56, 'sửa đã', 'mend it', GREEN) + light(200, 128, 1), 162);
  var figGate3 = card([0, 1, 2].map(function (i) { var x = i === 2 ? 262 : 200, y = 24 + i * 36; return (i === 2 ? '' : path('M80,60 L200,' + y + ' M320,60 L200,' + y, '#fdba74', 3)) + chrom(x, y, 12, true, i % 2 ? NAVY : PINK); }).join('') + dot(80, 60, 9, ORANGE) + dot(320, 60, 9, ORANGE) + light(200, 146, 1), 180);

  /* learning part 3: cancer */
  var figBrake = card(ladder(26, 40, 130, 2) + go(172, 58, 210, 58, INK) + light(300, 58, 0) + lab(300, 112, 'hỏng phanh', 'no brakes', RED) + lab(92, 112, 'gene hỏng', 'broken gene'), 148);
  var figSpread = card(clump(80, 66, 30) + path('M150,96 C200,150 260,20 384,66', '#fca5a5', 26) + cell(210, 86, 9, '#fecaca') + cell(262, 68, 9, '#fecaca') + clump(342, 60, 5) + lab(236, 140, 'theo máu đi xa', 'carried by blood', RED), 176);

  /* questions */
  var figC1 = card(tile(30, 14, 340, 108, '#fef9c3') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return '<rect x="' + (38 + (i % 7) * 46) + '" y="' + (22 + (i / 7 | 0) * 48) + '" width="42" height="42" rx="4" fill="#fff" stroke="#65a30d" stroke-width="3"/>' + big(59 + (i % 7) * 46, 51 + (i / 7 | 0) * 48, '?', '#94a3b8', 22); }).join('') + lab(200, 146, 'chóp rễ hành', 'onion root tip'), 182);
  var figC2 = card(path('M90,60 l-10,-40 M90,60 l-50,-24 M90,60 l-46,34 M90,60 C140,60 140,92 184,92', '#c2410c', 6) + cell(90, 60, 24) + cell(270, 40, 20, '#fde68a') + cell(312, 40, 20, '#fde68a') + cell(290, 78, 20, '#fde68a') + cell(332, 78, 20, '#fde68a') + lab(96, 130, 'thần kinh', 'a nerve cell') + lab(300, 130, 'da', 'skin'), 166);
  var figP1 = card(cell(70, 60, 30, '#fecaca') + go(114, 60, 220, 60, INK) + big(166, 44, '?', RED, 30) + '<circle cx="312" cy="44" r="26" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/><path d="M262,124 Q264,78 312,78 Q360,78 362,124 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + lab(80, 122, 'tế bào u', 'tumour cell', RED), 158);
  var figP2 = card(dot(60, 76, 11, ORANGE) + dot(340, 76, 11, ORANGE) + [0, 1, 2].map(function (i) { var y = 34 + i * 42; return path('M60,76 L200,' + y + ' M340,76 L200,' + y, '#f97316', 5) + chrom(200, y, 14, true, i % 2 ? NAVY : PINK); }).join('') + tile(98, 60, 34, 30, '#94a3b8') + tile(268, 60, 34, 30, '#94a3b8') + lab(110, 126, 'dây cứng', 'stiff ropes', RED), 162);
  var figP3 = card([0, 1, 2].map(function (i) { return cell(60 + i * 140, 40, 18, i === 2 ? '#fecaca' : '#fde68a') + cell(92 + i * 140, 40, 18, i === 2 ? '#fecaca' : '#fde68a'); }).join('') + lab(76, 92, 'chân tóc', 'hair root') + lab(216, 92, 'ruột', 'gut lining') + lab(356, 92, 'u', 'tumour', RED), 128);
  var figP4 = card(ring(90, 74, 50, [[18, '#cbd5e1'], [2, RED]]) + big(90, 83, '20 h', INK, 24) + lab(218, 56, 'M: 2 giờ', 'M: 2 h', RED) + big(334, 66, '600', INK, 30) + lab(330, 108, 'tế bào', 'cells'), 148);
  var figP5 = card([['A', '3%'], ['B', '15%'], ['C', '0%'], ['D', '9%']].map(function (r, i) { return tile(14 + i * 95, 24, 86, 92, '#fff7ed') + big(57 + i * 95, 62, r[0], INK, 28) + big(57 + i * 95, 100, r[1], RED, 25); }).join(''), 142);
  var figP6 = card(cell(80, 66, 44) + big(80, 142, '14', INK, 28) + go(136, 66, 200, 66, INK) + cell(250, 66, 32) + cell(330, 66, 32) + big(250, 142, '?', RED, 28) + big(330, 142, '?', RED, 28), 162);
  var figA1 = card('<circle cx="60" cy="44" r="26" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' + go(92, 58, 146, 84, RED) + go(86, 72, 130, 104, RED) + '<rect x="120" y="116" width="250" height="26" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + ladder(196, 40, 150, 3) + big(160, 60, 'UV', RED, 26), 158);
  var figA2 = card(path('M40,122 V20 M40,122 H376', INK, 4) + [[20, 4], [35, 8], [50, 24], [65, 58], [80, 92]].map(function (p, i) { return '<rect x="' + (58 + i * 62) + '" y="' + (120 - p[1]) + '" width="40" height="' + p[1] + '" fill="#f87171"/>' + big(78 + i * 62, 146, String(p[0]), INK, 22); }).join('') + lab(150, 40, 'số ca theo tuổi', 'cases by age', RED), 158);
  var figA3 = card('<rect x="20" y="18" width="150" height="100" rx="12" fill="#fed7aa"/><circle cx="95" cy="68" r="14" fill="#78350f"/>' + '<rect x="230" y="18" width="150" height="100" rx="12" fill="#fed7aa"/><path d="M280,50 q14,-22 34,-8 q30,-6 24,20 q16,22 -12,32 q-20,18 -38,0 q-26,-8 -8,-44 Z" fill="#451a03"/><path d="M296,60 q14,-6 18,8 q-4,14 -16,8 Z" fill="#b45309"/>' + go(178, 68, 222, 68, INK) + lab(95, 144, 'năm ngoái', 'last year') + lab(305, 144, 'năm nay', 'this year', RED), 180);
  var figSummary = card(ring(90, 78, 54, [[11, '#22c55e'], [8, NAVY], [4, '#f59e0b'], [1, RED]]) + light(280, 60, 1) + lab(280, 118, 'chốt kiểm soát', 'checkpoints'), 156);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-cell-cycle',
    version: 1,
    minutes: 40,
    summary: q('Con theo được một vòng đời của tế bào, biết các chốt kiểm soát làm gì, và vì sao mất chốt thì thành ung thư.', 'Follow one lap of a cell’s life, see what its checkpoints do, and why losing them leads to cancer.'),
    terms: [q('chu kì tế bào', 'cell cycle'), q('kì trung gian', 'interphase'), q('điểm kiểm soát', 'checkpoint'), q('di căn', 'metastasis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kênh chia sẻ kiến thức Sinh học THPT', verified: '2026-12-27', title: q('Chu kì tế bào, Sinh học 10', 'The cell cycle, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fREvjYkvYiE' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Chu kì tế bào và ung thư (tiếng Anh)', 'The Cell Cycle (and cancer) [Updated]'), url: 'https://www.youtube.com/watch?v=QVCjdNxJreE' }
    ],
    steps: {
      hook: {
        scenario: q('Tế bào thường nuôi trong đĩa chỉ chia chừng 50 lần rồi thôi. Nhưng tế bào lấy từ một khối u năm 1951 tới nay vẫn còn chia, ở khắp các phòng thí nghiệm.', 'Ordinary cells in a dish divide about 50 times and then stop. But cells taken from a tumour in 1951 are still dividing today, in labs all over the world.'),
        prompt: q('Vì sao những tế bào ấy không dừng?', 'Why do those cells never stop?'),
        figure: { svg: figHook, alt: q('Một tế bào năm 1951 thành đám tế bào ngày càng đông.', 'One cell in 1951 becomes an ever larger crowd.') },
        options: [
          { text: q('Được nuôi bằng thức ăn đặc biệt', 'They are fed special food') },
          { text: q('Đã hỏng bộ phận bảo chúng dừng', 'They lost the part that says stop') },
          { text: q('To và khoẻ hơn tế bào khác', 'They are bigger and stronger') }
        ],
        answer: 1,
        reveal: q('Đó là tế bào HeLa, lấy từ bệnh nhân Henrietta Lacks. Gene làm phanh của chúng đã hỏng. Chúng giúp thử vaccine bại liệt và rất nhiều thuốc. Nhưng hồi đó không ai xin phép bà. Từ chuyện này, y học đặt ra quy định phải hỏi bệnh nhân trước.', 'These are HeLa cells, from a patient named Henrietta Lacks. Their brake genes are broken. They helped to test the polio vaccine and many medicines. But nobody asked for her consent. Her story is one reason doctors must now ask patients first.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-cell-cycle/gate-lab',
        tasks: [
          { id: 'b10cy-t1', auto: true, text: q('Mở Đếm DNA. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count the DNA. Get 4 cases right on the first guess.') },
          { id: 'b10cy-t2', auto: true, text: q('Mở Làm người gác chốt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Be the gatekeeper. Get 4 cases right on the first guess.') },
          { id: 'b10cy-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: nếu tế bào chia mà không chép DNA trước thì con cháu nó ra sao?', 'Answer for yourself, then tick: if cells divided without copying DNA first, what would become of their descendants?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một vòng khoảng 24 giờ', 'One lap of about 24 hours'),
            items: [
              { svg: figG1, alt: q('Pha G1 dài nhất, tế bào to lên.', 'G1 is the longest phase; the cell grows.'), text: q('**Pha G1**, dài nhất: tế bào lớn lên, làm protein, làm công việc hằng ngày của nó.', '**G1 phase**, the longest: the cell grows, makes protein and does its daily job.') },
              { svg: figS, alt: q('Pha S: một NST đơn thành NST kép.', 'S phase: a single chromosome becomes a doubled one.'), text: q('**Pha S**: chép toàn bộ DNA. Mỗi NST thành NST kép, gồm hai sợi giống nhau dính ở giữa.', '**S phase**: all the DNA is copied. Each chromosome becomes two identical strands joined at the middle.') },
              { svg: figM, alt: q('Pha M rất ngắn, một tế bào thành hai.', 'M phase is very short; one cell becomes two.'), text: q('**Pha G2** chuẩn bị, rồi **pha M** chia đôi chỉ trong chừng một giờ. G1, S, G2 gộp lại là **kì trung gian**.', '**G2** gets ready, then **M phase** divides the cell in about an hour. G1, S and G2 together are **interphase**.') }
            ]
          },
          { type: 'check', question: mc('b10cy-c1', 'predict',
            q('Con soi chóp rễ hành dưới kính hiển vi, nơi tế bào chia rất mạnh. Phần lớn tế bào con thấy đang làm gì?', 'You look at an onion root tip, where cells divide a lot. What are most of the cells you see doing?'),
            [
              [q('Đang tách đôi ở giữa', 'Pinching in two'), q('Việc ấy kéo dài mấy phần của cả vòng?', 'What share of the whole lap does that take?')],
              [q('Đang ở kì trung gian, chưa thấy rõ NST', 'Sitting in interphase, with no clear chromosomes'), q('Pha nào dài thì dễ bắt gặp nhất.', 'The longest stage is the one you meet most often.'), true],
              [q('Đã chết hết', 'All dead'), q('Tiêu bản được cố định, nhưng lúc ấy chúng đang dở việc gì?', 'The slide froze them, but what were they in the middle of?')],
              [q('Đang xếp NST thành một hàng ngay ngắn', 'Lining up chromosomes in one neat row'), q('Nếu vậy thì chúng phải hẹn nhau làm cùng lúc.', 'They would have to do it all at the same time.')]
            ],
            q('Đếm tỉ lệ từng pha trên kính là cách để đo pha đó dài bao lâu.', 'Counting the share in each phase is how scientists time the phases.'),
            { svg: figC1, alt: q('Lưới tế bào chóp rễ hành, mỗi ô một dấu hỏi.', 'A grid of onion root cells, each with a question mark.') }) },
          {
            type: 'chain',
            title: q('Ba chốt kiểm soát', 'Three checkpoints'),
            items: [
              { svg: figGate1, alt: q('Tế bào lớn, DNA lành, đèn xanh, sang S.', 'A large cell with whole DNA gets a green light into S.'), text: q('**Chốt G1**: đủ lớn chưa, DNA lành không, cơ thể có cần thêm không? Đủ cả ba mới được chép DNA.', '**G1 checkpoint**: big enough, DNA whole, more cells wanted? All three are needed before copying.') },
              { svg: figGate2, alt: q('DNA có chỗ đứt, đèn vàng, sửa đã.', 'The DNA has breaks: amber light, mend first.'), text: q('**Chốt G2**: DNA chép đủ và đúng chưa? Còn chỗ sai thì dừng lại cho enzyme sửa.', '**G2 checkpoint**: is the DNA copied fully and correctly? If not, the cell waits while enzymes mend it.') },
              { svg: figGate3, alt: q('Một NST chưa được móc, đèn vàng.', 'One chromosome is not hooked: amber light.'), text: q('**Chốt M**: mọi NST đã được thoi móc từ hai phía chưa? Thiếu một cái thôi cũng phải chờ.', '**M checkpoint**: is every chromosome hooked from both sides? If even one is not, the cell waits.') }
            ]
          },
          { type: 'check', question: mc('b10cy-c2', 'explain',
            q('Đứt tay thì vài hôm là lành. Nhưng đứt tuỷ sống thì người bệnh thường liệt suốt đời. Vì sao?', 'A cut finger heals in days. But when the spinal cord is cut, the person is usually paralysed for life. Why?'),
            [
              [q('Vì tuỷ sống không có máu nuôi', 'Because the spinal cord has no blood supply'), q('Không có máu thì tế bào ở đó sống bằng gì?', 'With no blood, how would its cells stay alive?')],
              [q('Vì tế bào thần kinh không chứa DNA nên không thể chia', 'Because nerve cells contain no DNA and so cannot divide'), q('Trong hình, tế bào thần kinh có nhân không?', 'Has the nerve cell in the picture a nucleus?')],
              [q('Vì tế bào thần kinh trưởng thành đã rời chu kì', 'Because grown nerve cells have left the cycle'), q('Chúng nghỉ ở G0, gần như không chia nữa.', 'They rest in G0 and hardly ever divide again.'), true],
              [q('Vì da khoẻ hơn xương', 'Because skin is stronger than bone'), q('Xương gãy cũng liền được mà. Tuỷ có phải xương không?', 'Broken bones mend too. Is the cord a bone?')]
            ],
            q('Tế bào gan cũng nghỉ ở G0, nhưng khi gan bị cắt bớt, chúng quay lại chia và gan mọc đầy.', 'Liver cells rest in G0 as well, yet if part of the liver is cut away they start again and it grows back.'),
            { svg: figC2, alt: q('Một tế bào thần kinh đứng một mình; bốn tế bào da cạnh nhau.', 'One nerve cell alone; four skin cells side by side.') }) },
          {
            type: 'chain',
            title: q('Khi phanh hỏng', 'When the brakes fail'),
            items: [
              { svg: figBrake, alt: q('Gene hỏng làm chốt luôn bật đèn xanh.', 'A broken gene leaves the light always green.'), text: q('Gene của chốt bị **đột biến** thì đèn lúc nào cũng xanh. Tế bào chia mãi, dồn thành **khối u**.', 'If a checkpoint gene **mutates**, the light stays green. The cell keeps dividing and piles up into a **tumour**.') },
              { svg: figSpread, alt: q('Tế bào từ khối u theo mạch máu tới nơi khác.', 'Cells from the tumour travel by blood to a new place.'), text: q('U lành nằm yên một chỗ. U ác tính, tức **ung thư**, còn lấn sang bên cạnh và theo máu đi xa: **di căn**.', 'A benign tumour stays put. A malignant one, **cancer**, invades its neighbours and travels in the blood: **metastasis**.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Bớt được nhiều ca ung thư nhờ: không hút thuốc, tránh nắng gắt, tiêm vaccine viêm gan B và HPV.', 'Many cancers can be avoided: no smoking, less harsh sun, vaccines against hepatitis B and HPV.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vòng chu kì bốn màu và đèn kiểm soát.', 'A four-colour cycle and a checkpoint light.') },
        keyPoints: [
          { svg: figS, alt: q('Chép DNA ở pha S.', 'DNA is copied in S.'), text: q('G1 lớn lên, S chép DNA, M chia đôi.', 'G1 grows, S copies DNA, M divides.') },
          { svg: figGate2, alt: q('Dừng để sửa.', 'Stop and mend.'), text: q('Chốt cho qua, bắt chờ, hoặc huỷ.', 'Checkpoints pass, hold or destroy.') },
          { svg: figBrake, alt: q('Hỏng phanh.', 'No brakes.'), text: q('Ung thư là mất kiểm soát chu kì.', 'Cancer is a cycle out of control.') }
        ],
        links: [
          { lesson: 'b10-cell', note: q('Nhân giữ DNA; khung xương tế bào làm nên thoi kéo NST.', 'The nucleus keeps the DNA; the cell’s skeleton makes the ropes that pull.') },
          { lesson: 'b10-enzyme', note: q('Sửa DNA và mở chốt đều do enzyme.', 'Enzymes mend DNA and open the gates.') },
          { lesson: 'b9-chromosomes-division', note: q('Lớp 9 con xem NST chia ra sao; nay xem ai cho phép chia.', 'In grade 9 you saw how chromosomes divide; now you see who gives permission.') }
        ]
      },
      practice: {
        questions: [
          mc('b10cy-p1', 'find-error',
            q('Bác hàng xóm bị ung thư. An nói: “Đừng ngồi gần bác, tế bào ung thư sẽ lây sang mình.” An sai ở đâu?', 'A neighbour has cancer. An says: “Do not sit near them, the cancer cells will spread to us.” What is wrong?'),
            [
              [q('Tế bào ung thư không biết di chuyển', 'Cancer cells never move'), q('Trong cơ thể người bệnh, chúng có đi theo máu không?', 'Inside the patient, do they travel in the blood?')],
              [q('Ung thư chỉ lây qua bắt tay', 'Cancer spreads just by shaking hands'), q('Da con có cho tế bào của người khác chui vào không?', 'Does your skin let another person’s cells in?')],
              [q('Trẻ em không bao giờ mắc ung thư', 'Children never get cancer at all'), q('Bệnh viện nhi có khoa ung bướu không?', 'Do children’s hospitals have cancer wards?')],
              [q('Cơ thể con diệt tế bào lạ của người khác', 'Your body destroys cells from another person'), q('Miễn dịch nhận ra ngay. Bác ấy cần người bên cạnh.', 'The immune system spots them at once. The neighbour needs company.'), true]
            ],
            q('Có vài virus gây ung thư thì lây được, như viêm gan B và HPV. Hai loại này đều có vaccine.', 'A few viruses that cause cancer do spread, such as hepatitis B and HPV. Both have vaccines.'),
            { svg: figP1, alt: q('Tế bào u có mũi tên dấu hỏi tới một người.', 'A tumour cell with a questioned arrow to a person.') }),
          mc('b10cy-p2', 'what-if',
            q('Thuốc lấy từ cây thông đỏ làm các dây thoi cứng lại, không co ngắn được. Tế bào ung thư đang chia gặp thuốc này thì sao?', 'A medicine from yew trees makes the spindle ropes stiff so they cannot shorten. What happens to a dividing cancer cell that meets it?'),
            [
              [q('Nó chia nhanh gấp đôi vì dây chắc hơn', 'It divides twice as fast on stronger ropes'), q('Dây không co ngắn thì kéo NST kiểu gì?', 'If ropes cannot shorten, how do they pull?')],
              [q('Nó quay về làm tế bào thường', 'It turns back into a normal cell'), q('Thuốc bám vào dây thoi hay sửa gene?', 'Does the medicine hold the ropes or mend genes?')],
              [q('Nó kẹt giữa chừng rồi chết', 'It gets stuck halfway and dies'), q('Kẹt lâu ở pha M thì tế bào thường tự huỷ.', 'A cell stuck long in M phase usually destroys itself.'), true],
              [q('Nó bơm thuốc ra và không hề bị ảnh hưởng gì cả', 'It pumps the medicine out and is not affected in any way'), q('Nếu lần nào cũng thế thì bác sĩ có dùng thuốc này không?', 'If that always happened, would doctors use it?')]
            ],
            q('Thuốc ấy tên paclitaxel, dùng chữa ung thư vú và buồng trứng.', 'It is called paclitaxel and treats breast and ovarian cancer.'),
            { svg: figP2, alt: q('NST nối với hai đầu bằng dây cứng.', 'Chromosomes tied to both ends by stiff ropes.') }),
          mc('b10cy-p3', 'explain',
            q('Nhiều người truyền hoá chất chữa ung thư thì rụng tóc và đau bụng. Thuốc này diệt mọi tế bào đang chia. Vì sao lại rụng tóc?', 'Many people on chemotherapy lose their hair and have stomach trouble. The medicine kills any dividing cell. Why the hair?'),
            [
              [q('Vì ung thư đã lan lên tóc', 'Because the cancer has reached the hair'), q('Ngừng thuốc thì tóc mọc lại. Ung thư có tự hết vậy không?', 'Hair returns when the drug stops. Would cancer do that?')],
              [q('Vì chân tóc cũng chia rất nhanh', 'Because hair roots divide fast as well'), q('Thuốc không phân biệt được u với chân tóc hay ruột.', 'The drug cannot tell a tumour from hair roots or gut.'), true],
              [q('Vì người bệnh lo lắng nên bứt tóc ra', 'Because worried patients pull it out'), q('Thế còn đau bụng thì giải thích sao?', 'Then how do you explain the stomach trouble?')],
              [q('Vì thuốc có tính acid làm cháy đứt sợi tóc từ bên ngoài', 'Because the acid medicine burns the hair off from outside'), q('Thuốc được truyền vào đâu, vào máu hay lên tóc?', 'Where does it go: in the blood or on the hair?')]
            ],
            q('Tóc sẽ mọc lại sau điều trị. Thuốc mới nhắm riêng tế bào ung thư nên ít tác dụng phụ hơn.', 'Hair grows back after treatment. Newer drugs aim at cancer cells alone and do less harm.'),
            { svg: figP3, alt: q('Tế bào chân tóc, ruột và u đều đang chia đôi.', 'Hair root, gut and tumour cells are all dividing.') }),
          {
            id: 'b10cy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một mô có chu kì 20 giờ, trong đó pha M dài 2 giờ. Con soi ngẫu nhiên 600 tế bào. Khoảng bao nhiêu tế bào đang ở pha M?', 'A tissue has a 20-hour cycle with an M phase of 2 hours. You look at 600 cells at random. About how many are in M phase?'),
            figure: { svg: figP4, alt: q('Vòng 20 giờ có 2 giờ tô đỏ; 600 tế bào.', 'A 20-hour ring with 2 hours in red; 600 cells.') },
            answer: 60, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 30, feedback: q('Con chia cho 20 rồi dừng. Pha M dài mấy giờ?', 'You divided by 20 and stopped. How long is M phase?') },
              { value: 300, feedback: q('Con chia cho 2. Pha M chiếm mấy phần của cả vòng?', 'You divided by 2. What share of the lap is M phase?') }
            ],
            wrongFeedback: q('Tìm xem pha M chiếm mấy phần của chu kì, rồi lấy phần đó của 600.', 'Find what share of the cycle M phase takes, then take that share of 600.'),
            hint: q('2 giờ trong 20 giờ là một phần mười.', '2 hours out of 20 is one tenth.'),
            explain: q('2 : 20 = 1/10, và 1/10 của 600 là 60. Khối u ác thường có tỉ lệ này cao bất thường.', '2 : 20 = 1/10, and 1/10 of 600 is 60. In aggressive tumours the share is unusually high.')
          },
          {
            id: 'b10cy-p5', type: 'order', kind: 'predict',
            prompt: q('Hình ghi phần trăm tế bào đang ở pha M trong bốn mẫu mô. Độ dài pha M như nhau. Xếp từ mô được thay mới nhanh nhất tới chậm nhất.', 'The picture gives the percentage of cells in M phase in four tissue samples. M phase lasts equally long in all. Order them from fastest renewed to slowest.'),
            figure: { svg: figP5, alt: q('A: 3%. B: 15%. C: 0%. D: 9%.', 'A: 3%. B: 15%. C: 0%. D: 9%.') },
            items: [
              { text: q('Mẫu B', 'Sample B') },
              { text: q('Mẫu D', 'Sample D') },
              { text: q('Mẫu A', 'Sample A') },
              { text: q('Mẫu C', 'Sample C') }
            ],
            wrongFeedback: q('Nhiều tế bào đang chia nghĩa là mô thay nhanh hay chậm?', 'Do many dividing cells mean fast or slow renewal?'),
            hint: q('Bắt đầu từ mẫu có phần trăm lớn nhất.', 'Start with the largest percentage.'),
            explain: q('Ruột non thay lớp lót sau vài ngày, còn não thì gần như không thay.', 'The small intestine renews its lining within days; the brain hardly at all.')
          },
          mc('b10cy-p6', 'compute',
            q('Một tế bào ở pha G2 có 14 pg DNA trong nhân. Nó chia xong thành hai tế bào con. Mỗi tế bào con, ở pha G1, có bao nhiêu DNA?', 'A cell in G2 has 14 pg of DNA in its nucleus. It divides into two daughters. How much DNA has each daughter in G1?'),
            [
              [q('7 pg', '7 pg'), q('DNA đã gấp đôi sẵn từ pha S, nên chia đôi là vừa.', 'It was doubled back in S phase, so halving is just right.'), true],
              [q('14 pg', '14 pg'), q('Hai con đều có chừng ấy thì tổng cộng là bao nhiêu?', 'If both had that much, what would the total be?')],
              [q('28 pg', '28 pg'), q('Lúc chia có chép thêm DNA nữa không?', 'Is more DNA copied during division?')],
              [q('2 pg', '2 pg'), q('Chia cho số tế bào con, đừng trừ hay đoán.', 'Divide by the number of daughters.')]
            ],
            q('pg là picogram, một phần nghìn tỉ gam. DNA ấy kéo thẳng ra dài khoảng 2 mét.', 'pg is a picogram, a trillionth of a gram. Stretched out, that DNA is about 2 metres long.'),
            { svg: figP6, alt: q('Tế bào 14 pg chia thành hai tế bào chưa biết.', 'A 14 pg cell divides into two unknown ones.') })
        ]
      },
      apply: {
        intro: q('Kem chống nắng, tuổi tác, một nốt ruồi lạ: hiểu chu kì tế bào giúp con chăm sóc người nhà.', 'Sun cream, growing old, an odd mole: knowing the cell cycle helps you look after your family.'),
        questions: [
          mc('b10cy-a1', 'real-world',
            q('Bác sĩ khuyên bôi kem chống nắng hoặc mặc áo dài tay khi ra nắng gắt. Điều này giảm ung thư da bằng cách nào?', 'Doctors advise sun cream or long sleeves in harsh sun. How does this cut skin cancer?'),
            [
              [q('Che bớt tia UV, thứ làm đứt DNA của da', 'It blocks UV, which breaks the DNA in skin'), q('Ít chỗ hỏng thì ít cơ hội trúng gene phanh.', 'Less damage means less chance of hitting a brake gene.'), true],
              [q('Giữ cho da mát, vì ung thư da là do bị nóng', 'It keeps skin cool, as heat causes skin cancer'), q('Ngồi cạnh bếp lò có hại da như phơi nắng không?', 'Is sitting by a stove as bad as sunbathing?')],
              [q('Làm da ngừng chia hẳn', 'It stops skin dividing'), q('Da ngừng chia thì vết xước có lành được không?', 'If skin stopped dividing, would a scratch heal?')],
              [q('Cung cấp vitamin D để diệt hết tế bào ung thư', 'It gives vitamin D that kills all cancer cells'), q('Vitamin D được da làm ra khi có nắng hay khi che nắng?', 'Does skin make vitamin D in sun or in shade?')]
            ],
            q('Nắng từ 10 giờ đến 15 giờ nhiều UV nhất. Trời râm vẫn có UV.', 'UV is strongest from 10 to 15 o’clock. There is UV on cloudy days too.'),
            { svg: figA1, alt: q('Tia UV từ Mặt Trời làm đứt DNA.', 'UV from the Sun breaks DNA.') }),
          mc('b10cy-a2', 'connect',
            q('Biểu đồ cho thấy ung thư gặp nhiều hơn hẳn ở người lớn tuổi. Nhớ lại xác suất của nhiều việc phải cùng xảy ra. Vì sao lại như vậy?', 'The chart shows cancer is far more common in older people. Think of the probability that several things must all happen. Why is it so?'),
            [
              [q('Vì người già ăn ít hơn', 'Because older people eat less'), q('Ăn ít thì gene có hỏng nhiều hơn không?', 'Does eating less damage more genes?')],
              [q('Vì tế bào người trẻ không bao giờ bị đột biến', 'Because the cells of young people never mutate'), q('Con phơi nắng thì DNA có bị đứt chỗ nào không?', 'Does your DNA break anywhere when you sunbathe?')],
              [q('Vì đến một tuổi nhất định thì ung thư tự bật lên ở mọi người', 'Because cancer switches on in everyone at a certain age'), q('Có rất nhiều cụ 90 tuổi không bị ung thư.', 'Plenty of 90-year-olds have none.')],
              [q('Vì phải hỏng vài gene trong cùng một tế bào', 'Because several genes in one cell must fail'), q('Mỗi việc đã hiếm, xảy ra đủ cả thì phải chờ nhiều năm.', 'Each is rare; to have them all takes many years.'), true]
            ],
            q('Xe đạp có hai phanh, hỏng một vẫn dừng được. Tế bào cũng có nhiều phanh như thế.', 'A bike has two brakes, so losing one is not the end. Cells have several too.'),
            { svg: figA2, alt: q('Biểu đồ cột: ca ung thư tăng mạnh từ 20 tới 80 tuổi.', 'A bar chart: cancer cases rise steeply from age 20 to 80.') }),
          {
            id: 'b10cy-a3', type: 'open', kind: 'explain',
            prompt: q('Ông con có một nốt ruồi. Năm nay nó to lên nhanh, bờ méo mó, có nhiều màu. Ông bảo: “Không đau thì kệ.” Con giải thích vì sao ông nên đi khám sớm.', 'Your grandfather has a mole. This year it has grown fast, with a ragged edge and several colours. He says: “It does not hurt, so leave it.” Explain why he should see a doctor soon.'),
            figure: { svg: figA3, alt: q('Nốt ruồi năm ngoái tròn nhỏ; năm nay to, méo, nhiều màu.', 'Last year a small round mole; this year large, ragged and many-coloured.') },
            points: [
              q('Lớn nhanh có thể là tế bào đã mất kiểm soát chu kì.', 'Fast growth may mean cells have lost control of their cycle.'),
              q('Còn nằm một chỗ thì cắt bỏ được gọn.', 'While it stays in one place it can be cut out cleanly.'),
              q('Để lâu, tế bào có thể theo máu đi xa, rất khó chữa.', 'Left alone, cells may travel in the blood and be very hard to treat.')
            ],
            model: q('Nốt ruồi lớn nhanh và méo mó có thể là tế bào đã hỏng chốt, cứ chia mãi. Ung thư lúc đầu thường không đau. Nếu còn nằm một chỗ, bác sĩ cắt là xong. Để lâu, tế bào theo máu đi xa thì rất khó chữa. Vì vậy ông nên đi khám ngay.', 'A mole that grows fast and ragged may be cells with broken checkpoints that keep dividing. Early cancer often does not hurt. While it stays put, a doctor can cut it out. Left alone, cells may travel in the blood and be very hard to treat. So he should go now.'),
            explain: q('Chỉ bác sĩ mới kết luận được. Phần lớn nốt ruồi là lành, nhưng thay đổi nhanh thì phải khám.', 'Just a doctor can tell. Most moles are harmless, but a fast change needs a check.')
          }
        ],
        mission: q('Khi con có một vết xước nhỏ, chụp ảnh nó mỗi ngày cho tới lúc lành. Đánh dấu ngày nào da mới phủ kín. Mỗi ngày như thế, tế bào da đã qua khoảng một vòng chu kì.', 'When you next have a small scratch, take a photo of it every day until it heals. Mark the day new skin covers it. Each day, the skin cells go round their cycle about once.')
      },
      review: {
        cards: [
          { id: 'b10cy-r1', front: q('DNA được chép ở pha nào?', 'In which phase is DNA copied?'), back: q('Pha S, trong kì trung gian.', 'S phase, during interphase.') },
          { id: 'b10cy-r2', front: q('Kì trung gian gồm những pha nào?', 'Which phases make up interphase?'), back: q('G1, S và G2.', 'G1, S and G2.') },
          { id: 'b10cy-r3', front: q('Chốt M kiểm tra điều gì?', 'What does the M checkpoint check?'), back: q('Mọi NST đã được thoi móc từ hai phía.', 'That every chromosome is hooked from both sides.') },
          { id: 'b10cy-r4', front: q('U lành và u ác khác nhau ở đâu?', 'How do benign and malignant tumours differ?'), back: q('U lành ở yên. U ác lấn sang mô bên cạnh và có thể di căn.', 'A benign one stays put. A malignant one invades and may spread.') },
          { id: 'b10cy-r5', front: q('G0 là gì?', 'What is G0?'), back: q('Trạng thái nghỉ, tế bào đã rời chu kì chia.', 'A resting state: the cell has left the cycle.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: b10-cell — Tế bào nhân sơ và tế bào nhân thực (Sinh học 10, Chương 2, Bài 7–8). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-cell/cell-lab'].model, D = M.draw;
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
  var box = M.box, mito = M.mito;
  function oval(x, y, rx, ry, c, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 3) + '"/>'; }
  /** Bacterium: wall, one DNA loop, ribosomes, no nucleus. */
  function germ(x, y, k) { return '<rect x="' + r1(x - 56 * k) + '" y="' + r1(y - 28 * k) + '" width="' + r1(112 * k) + '" height="' + r1(56 * k) + '" rx="' + r1(28 * k) + '" fill="#fef3c7" stroke="#b45309" stroke-width="' + r1(7 * k) + '"/>' + path('M' + r1(x - 24 * k) + ',' + y + ' q' + r1(12 * k) + ',' + r1(-22 * k) + ' ' + r1(24 * k) + ',0 q' + r1(12 * k) + ',' + r1(22 * k) + ' ' + r1(24 * k) + ',0 q' + r1(-12 * k) + ',' + r1(-22 * k) + ' ' + r1(-24 * k) + ',0 q' + r1(-12 * k) + ',' + r1(22 * k) + ' ' + r1(-24 * k) + ',0', '#5b21b6', 3) + [[-40, 8], [-36, -10], [38, 10], [36, -12], [0, 18]].map(function (p) { return dot(r1(x + p[0] * k), r1(y + p[1] * k), 3, RED); }).join(''); }
  function nucleus(x, y, r) { return dot(x, y, r, '#c4b5fd') + path('M' + (x - r / 2) + ',' + y + ' q' + r / 4 + ',' + -r / 2.5 + ' ' + r / 2 + ',0 q' + r / 4 + ',' + r / 2.5 + ' ' + r / 2 + ',0', '#5b21b6', 3); }
  function er(x, y) { return [0, 12, 24].map(function (d) { return path('M' + (x + d) + ',' + (y - 26) + ' q10,26 0,52', '#0369a1', 5); }).join('') + [-16, 0, 16].map(function (d) { return dot(x + 34, y + d, 4, RED); }).join(''); }
  function golgi(x, y) { return [0, 11, 22].map(function (d) { return path('M' + (x + d) + ',' + (y - 24) + ' q-9,24 0,48', '#ca8a04', 6); }).join(''); }

  var figHook = card(germ(94, 74, 1) + oval(300, 74, 78, 56, '#fee2e2') + nucleus(300, 70, 24) + lab(106, 144, 'vi khuẩn: chết', 'germ: dies', RED) + lab(302, 154, 'tế bào: sống', 'your cell: lives', GREEN), 190);

  /* learning part 1: size */
  var figPro = card(germ(120, 70, 1.3) + lab(300, 46, 'nhân sơ', 'prokaryote', '#b45309') + lab(300, 98, 'không có nhân', 'no nucleus'), 142);
  var figRatio = card(box(50, 116, 1, 1, 1, 36) + box(196, 116, 2, 2, 2, 36) + big(74, 150, '6 : 1', RED, 26) + big(248, 150, '24 : 8', RED, 26), 168);
  var figEu = card(oval(140, 82, 122, 70, '#ecfccb') + nucleus(140, 74, 24) + mito(66, 88, 0.72) + mito(196, 116, 0.72) + dot(208, 62, 11, '#f9a8d4') + dot(92, 42, 8, '#f9a8d4') + lab(330, 62, 'nhân thực', 'eukaryote', GREEN) + lab(330, 112, 'có phòng', 'has rooms'), 166);

  /* learning part 2: the export line */
  var figCopy = card(dot(90, 74, 48, '#c4b5fd') + path('M60,64 q15,-20 30,0 q15,20 30,0', '#5b21b6', 5) + path('M120,60 H176', RED, 5) + go(176, 60, 214, 60, RED) + lab(300, 88, 'mRNA ra ngoài', 'mRNA goes out', RED) + big(90, 104, 'DNA', INK, 21), 148);
  var figLine = card(er(40, 60) + go(92, 60, 130, 60, INK) + golgi(150, 60) + go(188, 60, 224, 60, INK) + dot(250, 60, 15, '#fde68a') + dot(250, 60, 5, RED) + go(276, 60, 312, 60, INK) + path('M340,18 V102', GREEN, 6) + lab(60, 122, 'lưới', 'ER') + lab(156, 122, 'bộ Golgi', 'Golgi') + lab(254, 122, 'túi', 'bag') + lab(342, 122, 'màng', 'edge', GREEN), 158);
  var figOut = card(path('M30,60 H140 q0,54 56,54 q56,0 56,-54 H370', GREEN, 6) + [[184, 88], [208, 92], [196, 66], [180, 40], [214, 30]].map(function (p) { return dot(p[0], p[1], 6, RED); }).join('') + lab(316, 24, 'bên ngoài', 'outside', RED) + lab(320, 98, 'bên trong', 'inside', GREEN), 134);

  /* learning part 3: mitochondria */
  var figMito = card(mito(104, 78, 2.4) + lab(300, 66, 'màng gấp nếp', 'folded sheet', '#9a3412') + lab(300, 114, 'nhiều ATP', 'much ATP', RED), 156);
  var figGuest = card(oval(136, 80, 120, 66, '#ecfccb') + nucleus(74, 80, 25) + dot(176, 84, 40, '#fff') + '<ellipse cx="176" cy="84" rx="30" ry="17" fill="#fdba74" stroke="#9a3412" stroke-width="4"/><circle cx="176" cy="84" r="8" fill="none" stroke="#5b21b6" stroke-width="3"/>' + lab(330, 64, 'khách cũ', 'old guest', '#9a3412') + lab(330, 114, 'DNA riêng', 'own DNA', '#5b21b6'), 162);

  /* questions */
  var figC1 = card(box(60, 124, 1, 1, 1, 30) + go(130, 100, 176, 100, INK) + box(204, 132, 3, 3, 3, 30) + big(80, 156, '1', INK, 24) + big(248, 162, '3', INK, 24), 176);
  var figC2 = card(tile(20, 16, 170, 104, '#fff7ed') + tile(210, 16, 170, 104, '#fee2e2') + er(50, 68) + golgi(112, 68) + dot(156, 48, 9, '#fde68a') + dot(160, 80, 9, '#fde68a') + dot(148, 100, 9, '#fde68a') + mito(258, 44, 0.8) + mito(332, 44, 0.8) + mito(258, 90, 0.8) + mito(332, 90, 0.8) + lab(105, 146, 'tế bào tuỵ', 'pancreas cell') + lab(295, 146, 'tế bào tim', 'heart cell'), 182);
  function chloro(x, y) { return oval(x, y, 32, 18, '#86efac', 2.5) + [-14, 0, 14].map(function (d) { return '<rect x="' + (x + d - 5) + '" y="' + (y - 9) + '" width="10" height="18" fill="#15803d"/>'; }).join(''); }
  var figP1 = card(tile(60, 20, 180, 116, '#f7fee7') + chloro(108, 50) + chloro(190, 106) + nucleus(186, 56, 20) + dot(104, 104, 21, '#e0f2fe') + big(320, 90, '?', RED, 42), 150);
  var figP2 = card(er(50, 66) + go(104, 66, 146, 66, INK) + golgi(172, 66) + path('M158,34 L214,98 M214,34 L158,98', RED, 7) + big(290, 76, '?', RED, 40) + lab(186, 130, 'Golgi hỏng', 'Golgi broken', RED), 164);
  var figP3 = card(oval(100, 72, 74, 34, '#f87171') + oval(100, 66, 34, 12, '#fca5a5', 2) + lab(280, 54, 'không nhân', 'no nucleus') + lab(280, 102, 'không ti thể', 'no mitochondria'), 144);
  var figP4 = card(mito(200, 62, 2) + path('M132,116 H268 M132,106 v20 M268,106 v20', INK, 4) + lab(200, 148, '35 mm trên ảnh', '35 mm on the photo'), 184);
  function pulse(x, k) { var s = tile(x, 18, 84, 110, '#f8fafc') + path('M' + (x + 8) + ',28 H' + (x + 76), GREEN, 4), e = er(x + 12, 96), g = golgi(x + 50, 60), v = dot(x + 26, 44, 9, '#fde68a'); s += e + g + v; var at = { er: [[46, 86], [46, 100], [46, 110]], go: [[62, 48], [62, 60], [62, 72]], ve: [[26, 44], [22, 40], [30, 48]], out: [[20, 23], [42, 23], [64, 23]] }[k]; return s + at.map(function (p) { return '<circle class="glow" cx="' + (x + p[0]) + '" cy="' + p[1] + '" r="6" fill="#e11d48" stroke="#fff" stroke-width="2"/>'; }).join(''); }
  var figP5 = card(['go', 'out', 'er', 've'].map(function (k, i) { return pulse(14 + i * 96, k) + big(56 + i * 96, 158, String(i + 1), INK, 24); }).join(''), 172);
  var figP6 = card(germ(70, 74, 0.4) + oval(270, 78, 100, 58, '#ecfccb') + nucleus(270, 74, 26) + lab(76, 112, 'cạnh 1', 'side 1') + lab(270, 162, 'cạnh 20', 'side 20'), 196);
  var figA1 = card(germ(96, 66, 1) + mito(300, 66, 1.8) + [[-30, 14], [20, 14], [30, -10]].map(function (p) { return dot(300 + p[0], 66 + p[1], 4, RED); }).join('') + lab(96, 128, 'vi khuẩn', 'germ') + lab(300, 128, 'ti thể', 'mitochondrion'), 164);
  var figA2 = card([0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (120 + i * 28) + '" y="24" width="8" height="96" fill="#94a3b8" stroke="' + INK + '" stroke-width="1.5"/>'; }).join('') + '<rect x="110" y="60" width="168" height="24" fill="#475569"/>' + path('M290,50 q12,-8 24,0 q12,8 24,0 M290,94 q12,-8 24,0 q12,8 24,0', RED, 4), 142);
  var figA3 = card(oval(136, 88, 122, 74, '#fff') + dot(136, 88, 50, '#fbbf24') + '<ellipse cx="136" cy="44" rx="16" ry="6" fill="#dc2626"/>' + lab(330, 50, 'phần sống', 'living part', RED) + lab(334, 116, 'dự trữ', 'food store', '#b45309'), 176);
  var figSummary = card(germ(76, 78, 0.9) + go(144, 78, 180, 78, INK) + oval(290, 78, 96, 60, '#ecfccb') + nucleus(290, 72, 22) + mito(232, 90, 0.7) + mito(344, 94, 0.7) + lab(76, 134, 'một phòng', 'one room') + lab(290, 160, 'nhiều phòng', 'many rooms'), 196);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-cell',
    version: 1,
    minutes: 40,
    summary: q('Con hiểu vì sao tế bào lớn phải chia phòng, protein đi từ nhân ra ngoài bằng đường nào, và ti thể từ đâu mà có.', 'See why big cells need rooms, how a protein travels from nucleus to outside, and where mitochondria came from.'),
    terms: [q('tế bào nhân sơ', 'prokaryotic cell'), q('tế bào nhân thực', 'eukaryotic cell'), q('bào quan', 'organelle'), q('bộ máy Golgi', 'Golgi body')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Tế bào nhân sơ và tế bào nhân thực, Sinh học 10', 'Prokaryotic and eukaryotic cells, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wDVtGMdxj64' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Tế bào nhân sơ và nhân thực (tiếng Anh)', 'Prokaryotic vs. Eukaryotic Cells (Updated)'), url: 'https://www.youtube.com/watch?v=Pxujitlv8wc' }
    ],
    steps: {
      hook: {
        scenario: q('Con bị viêm họng do vi khuẩn. Bác sĩ cho uống penicillin. Vi khuẩn chết hàng loạt, còn tế bào họng của con ngay bên cạnh thì không sao.', 'You have a sore throat from bacteria. The doctor gives penicillin. Germs die in droves, while your own throat cells right beside them are fine.'),
        prompt: q('Thuốc phân biệt bằng cách nào?', 'How does the drug tell them apart?'),
        figure: { svg: figHook, alt: q('Vi khuẩn không có nhân thì chết; tế bào của con có nhân thì sống.', 'A germ with no nucleus dies; your cell with a nucleus lives.') },
        options: [
          { text: q('Thuốc chỉ diệt thứ gì nhỏ', 'It kills just what is small') },
          { text: q('Nó phá thứ mà chỉ vi khuẩn có', 'It wrecks something just germs have') },
          { text: q('Tế bào của con khoẻ hơn', 'Your cells are stronger') }
        ],
        answer: 1,
        reveal: q('Penicillin làm vi khuẩn không xây được thành tế bào bằng chất peptidoglycan. Tế bào của con không có lớp thành ấy, nên thuốc chẳng có gì để phá. Hai kiểu tế bào khác nhau từ cách xây. Biết chỗ khác là biết chỗ để đánh.', 'Penicillin stops bacteria building their wall of peptidoglycan. Your cells have no such wall, so there is nothing for the drug to wreck. The two kinds of cell are built differently. Know the difference and you know where to strike.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-cell/cell-lab',
        tasks: [
          { id: 'b10ce-t1', auto: true, text: q('Mở Màng có đủ không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Enough membrane? Get 4 cases right on the first guess.') },
          { id: 'b10ce-t2', auto: true, text: q('Mở Bắt bệnh tế bào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Cell doctor. Get 4 cases right on the first guess.') },
          { id: 'b10ce-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: nếu nhà con là một tế bào, phòng nào là nhân, phòng nào là ti thể?', 'Answer for yourself, then tick: if your home were a cell, which room would be the nucleus and which a mitochondrion?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhỏ thì một phòng, to thì chia phòng', 'Small needs one room, big needs many'),
            items: [
              { svg: figPro, alt: q('Vi khuẩn: có thành, một vòng DNA, ribosome, không có nhân.', 'A bacterium: a wall, one DNA loop, ribosomes, no nucleus.'), text: q('Tế bào **nhân sơ** như vi khuẩn chỉ có một phòng: vòng DNA nằm ngay trong tế bào chất, không màng bọc.', 'A **prokaryotic** cell, like a bacterium, has one room: its DNA is a loop lying in the cytoplasm with no membrane round it.') },
              { svg: figRatio, alt: q('Khối 1: 6 mặt cho 1 khối. Khối 2 × 2 × 2: 24 mặt cho 8 khối.', 'One block: 6 faces for 1. A 2 × 2 × 2 cube: 24 faces for 8.'), text: q('Tế bào to lên thì ruột tăng nhanh hơn vỏ. Màng ngoài không đủ chỗ cho mọi việc nữa.', 'As a cell grows, its inside grows faster than its skin. The outer membrane runs out of space for all the work.') },
              { svg: figEu, alt: q('Tế bào nhân thực có nhân, ti thể và các túi.', 'A eukaryotic cell with a nucleus, mitochondria and bags.'), text: q('Tế bào **nhân thực** to gấp chục lần, nên dựng thêm màng ở bên trong: mỗi **bào quan** là một phòng có việc riêng.', 'A **eukaryotic** cell is some ten times wider, so it builds membranes inside: each **organelle** is a room with its own job.') }
            ]
          },
          { type: 'check', question: mc('b10ce-c1', 'predict',
            q('Một tế bào hình lập phương lớn lên, cạnh dài gấp 3 mà hình không đổi. Mỗi phần thể tích bây giờ được bao nhiêu mặt màng so với trước?', 'A cube-shaped cell grows until its side is 3 times as long, keeping its shape. How much membrane does each bit of its volume get now, compared with before?'),
            [
              [q('Gấp 3 lần trước', '3 times as much'), q('Màng tăng thật, nhưng ruột tăng mấy lần?', 'The membrane did grow, but how much did the inside grow?')],
              [q('Còn một phần ba', 'One third as much'), q('Màng gấp 9, ruột gấp 27.', 'Membrane is 9 times, the inside 27 times.'), true],
              [q('Vẫn như cũ, vì hình dạng giữ nguyên', 'Just the same, as the shape is kept'), q('Diện tích và thể tích có tăng cùng một tốc độ không?', 'Do area and volume grow at the same pace?')],
              [q('Bằng không', 'None'), q('Tế bào to lên thì màng có mất đi không?', 'Does a cell lose its skin as it grows?')]
            ],
            q('Vì vậy phần lớn tế bào dừng ở cỡ rất nhỏ rồi chia đôi, thay vì cứ lớn mãi.', 'That is why most cells stop while still tiny and split, rather than growing for ever.'),
            { svg: figC1, alt: q('Khối lập phương cạnh 1 lớn thành khối cạnh 3.', 'A cube of side 1 grows into a cube of side 3.') }) },
          {
            type: 'chain',
            title: q('Đường đi của một protein', 'The journey of a protein'),
            items: [
              { svg: figCopy, alt: q('DNA ở lại trong nhân, bản mRNA đi ra.', 'DNA stays in the nucleus while an mRNA copy goes out.'), text: q('**Nhân** giữ bản gốc DNA. Cần protein nào thì chép ra một bản **mRNA** rồi gửi bản ấy ra ngoài.', 'The **nucleus** keeps the DNA original. For each protein needed, a copy called **mRNA** is made and sent out.') },
              { svg: figLine, alt: q('Lưới nội chất, rồi Golgi, rồi túi, rồi màng tế bào.', 'Endoplasmic reticulum, then Golgi, then a vesicle, then the cell membrane.'), text: q('Ribosome bám trên **lưới nội chất** ráp protein. **Golgi** sửa, dán nhãn, đóng vào túi nhỏ.', 'Ribosomes on the **endoplasmic reticulum** build the protein. The **Golgi body** trims it, labels it and packs it in small bags.') },
              { svg: figOut, alt: q('Túi nhập vào màng và nhả protein ra ngoài.', 'A bag merges with the membrane and lets protein out.'), text: q('Túi trôi tới màng tế bào, nhập vào và mở ra. Protein thoát ra mà màng không hề bị thủng.', 'The bag drifts to the cell membrane, merges and opens. The protein gets out and the membrane is never torn.') }
            ]
          },
          { type: 'check', question: mc('b10ce-c2', 'explain',
            q('Tế bào tuỵ (làm enzyme tiêu hoá) dày đặc lưới nội chất và Golgi, còn tế bào cơ tim dày đặc ti thể. Vì sao?', 'A pancreas cell (it makes digestive enzymes) is packed with ER and Golgi, while a heart muscle cell is packed with mitochondria. Why?'),
            [
              [q('Vì hai tế bào này mang hai bộ DNA khác hẳn nhau', 'Because the two cells carry quite different sets of DNA'), q('Cả hai đều bắt nguồn từ một tế bào trứng đã thụ tinh mà.', 'Both came from one fertilised egg.')],
              [q('Vì tế bào tuỵ là nhân sơ', 'Because the pancreas cell is prokaryotic'), q('Nhân sơ có lưới nội chất không?', 'Do prokaryotes have endoplasmic reticulum?')],
              [q('Vì việc nào nhiều thì sắm phòng ấy nhiều', 'Because each stocks the rooms its job needs'), q('Tuỵ xuất protein suốt ngày; tim co bóp không nghỉ nên cần ATP.', 'The pancreas ships protein all day; the heart never rests, so it needs ATP.'), true],
              [q('Vì tim nằm gần phổi hơn', 'Because the heart is nearer the lungs'), q('Vị trí có quyết định việc tế bào phải làm không?', 'Does the place decide what job a cell does?')]
            ],
            q('Nhìn bào quan nào nhiều, con đoán được nghề của tế bào.', 'See which organelle is plentiful and you can guess the cell’s trade.'),
            { svg: figC2, alt: q('Tế bào tuỵ có lưới nội chất, Golgi, nhiều túi; tế bào tim có nhiều ti thể.', 'A pancreas cell with ER, Golgi and many bags; a heart cell with many mitochondria.') }) },
          {
            type: 'chain',
            title: q('Ti thể: vị khách ở lại', 'Mitochondria: the guest who stayed'),
            items: [
              { svg: figMito, alt: q('Ti thể có màng trong gấp nếp.', 'A mitochondrion with a folded inner membrane.'), text: q('**Ti thể** dùng oxygen để rút năng lượng từ thức ăn thành ATP. Lục lạp của cây thì thu ánh sáng để làm đường.', '**Mitochondria** use oxygen to turn the energy in food into ATP. In plants, chloroplasts catch light to make sugar.') },
              { svg: figGuest, alt: q('Một vi khuẩn cổ nằm trong tế bào lớn, có DNA riêng.', 'An ancient bacterium inside a larger cell, with its own DNA.'), text: q('Ti thể có vòng DNA riêng và hai lớp màng. Có lẽ nó vốn là một vi khuẩn sống nhờ trong tế bào khác.', 'Mitochondria have their own DNA loop and two membranes. Scientists think they were once bacteria living inside another cell.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Thấy chỗ nào trong tế bào có nhiều nếp gấp, hãy nghĩ ngay: việc ở đó cần nhiều mặt màng.', 'Wherever a cell has many folds, think at once: the work there needs a lot of membrane.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vi khuẩn một phòng, tế bào nhân thực nhiều phòng.', 'A bacterium with one room and a eukaryotic cell with many.') },
        keyPoints: [
          { svg: figRatio, alt: q('Tỉ lệ mặt trên khối giảm khi to lên.', 'Faces per block fall as size grows.'), text: q('To lên thì thiếu màng, nên phải chia phòng.', 'Bigger cells lack membrane, so they add rooms.') },
          { svg: figLine, alt: q('Lưới nội chất, Golgi, túi, màng.', 'ER, Golgi, vesicle, membrane.'), text: q('Lưới nội chất → Golgi → túi → ra ngoài.', 'ER → Golgi → vesicle → outside.') },
          { svg: figGuest, alt: q('Ti thể có DNA riêng.', 'Mitochondria have their own DNA.'), text: q('Ti thể có gốc là vi khuẩn.', 'Mitochondria began as bacteria.') }
        ],
        links: [
          { lesson: 'b10-biomolecules', note: q('Phospholipid tự xếp thành màng, nên mới dựng được các phòng.', 'Phospholipids line up into membranes, which makes the rooms possible.') },
          { lesson: 'b6-cells', note: q('Lớp 6 con đã biết voi và chuột có tế bào cùng cỡ; nay có con số để giải thích.', 'In grade 6 you learned that elephants and mice have cells of one size; now numbers explain it.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ce-p1', 'find-error',
            q('Mai nói: “Tế bào lá có lục lạp để tự làm đường rồi, nên nó không cần ti thể.” Mai sai ở đâu?', 'Mai says: “A leaf cell has chloroplasts to make its own sugar, so it has no need of mitochondria.” What is wrong?'),
            [
              [q('Lục lạp chỉ có ở rễ cây', 'Chloroplasts are found just in roots'), q('Rễ ở dưới đất có ánh sáng không?', 'Is there light underground?')],
              [q('Ti thể mới là nơi làm ra đường', 'It is the mitochondria that make the sugar'), q('Đường được làm ra ở chỗ có ánh sáng hay chỗ dùng oxygen?', 'Is sugar made where light is caught or where oxygen is used?')],
              [q('Tế bào lá là tế bào nhân sơ nên không có cả hai', 'A leaf cell is prokaryotic and so has neither'), q('Lá cây có nhân trong tế bào không?', 'Do leaf cells have a nucleus?')],
              [q('Có đường rồi vẫn phải đổi ra ATP để dùng', 'Sugar must still be turned into ATP to use'), q('Lục lạp làm đường, ti thể rút năng lượng từ đường ấy, cả ngày lẫn đêm.', 'Chloroplasts make sugar; mitochondria draw energy from it, day and night.'), true]
            ],
            q('Có gạo trong bếp chưa phải là có cơm. Tế bào thực vật có cả hai loại bào quan.', 'Rice in the cupboard is not yet a meal. Plant cells have both organelles.'),
            { svg: figP1, alt: q('Tế bào lá có lục lạp, nhân, không bào và một dấu hỏi.', 'A leaf cell with chloroplasts, a nucleus, a vacuole and a question mark.') }),
          mc('b10ce-p2', 'what-if',
            q('Một chất độc làm Golgi ngừng làm việc, còn mọi bào quan khác vẫn ổn. Protein cần xuất ra ngoài sẽ thế nào?', 'A poison stops the Golgi body while every other organelle is fine. What happens to proteins meant to leave the cell?'),
            [
              [q('Không được làm ra chút nào, vì Golgi là nơi ráp chúng', 'None are made at all, as the Golgi builds them'), q('Bào quan nào ráp amino acid thành chuỗi?', 'Which part joins amino acids into a chain?')],
              [q('Vẫn ra ngoài như thường', 'They still leave as usual'), q('Không ai đóng gói và dán nhãn thì gửi đi bằng gì?', 'With nobody to pack and label, how are they sent?')],
              [q('Được làm ra rồi ứ lại bên trong', 'They are made but pile up inside'), q('Khâu ráp còn chạy, khâu gửi thì tắc.', 'Building goes on, but shipping is blocked.'), true],
              [q('Biến thành DNA', 'They turn into DNA'), q('Chuỗi amino acid có thành nucleotide được không?', 'Can amino acids become nucleotides?')]
            ],
            q('Có chất kháng nấm tên brefeldin A làm đúng như thế. Nhờ nó người ta tìm ra đường đi của protein.', 'A substance called brefeldin A does just this. It helped scientists trace the route proteins take.'),
            { svg: figP2, alt: q('Lưới nội chất tới Golgi; Golgi bị gạch chéo.', 'ER leads to the Golgi, which is crossed out.') }),
          mc('b10ce-p3', 'explain',
            q('Hồng cầu người khi trưởng thành bỏ luôn cả nhân và ti thể. Mất nhiều thứ vậy thì được lợi gì?', 'A mature human red blood cell throws out its nucleus and its mitochondria. What does it gain by losing so much?'),
            [
              [q('Nó sống lâu hơn mọi tế bào khác trong cơ thể', 'It outlives every other cell in the body'), q('Không có nhân thì hỏng chỗ nào có sửa được không?', 'With no nucleus, can it repair itself?')],
              [q('Thêm chỗ chở oxygen mà không tiêu oxygen', 'More room for oxygen, with none used'), q('Bên trong nhét đầy hemoglobin; ti thể mới là thứ dùng oxygen.', 'It is packed with hemoglobin; mitochondria are what use oxygen.'), true],
              [q('Nó tự phân chia nhanh hơn', 'It can divide faster'), q('Muốn chia đôi thì phải chép cái gì?', 'What must be copied before a cell divides?')],
              [q('Nó trở thành vi khuẩn', 'It becomes a bacterium'), q('Nó có thành tế bào và vòng DNA không?', 'Does it have a wall and a DNA loop?')]
            ],
            q('Đổi lại, nó chỉ sống khoảng 120 ngày, nên tuỷ xương phải làm mới liên tục.', 'The price: it lasts just about 120 days, so bone marrow must keep making new ones.'),
            { svg: figP3, alt: q('Hồng cầu dẹt, lõm giữa, không nhân, không ti thể.', 'A flat red cell with a dip, no nucleus and no mitochondria.') }),
          {
            id: 'b10ce-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong ảnh phóng đại 5000 lần, một ti thể dài 35 mm. Ngoài thật nó dài bao nhiêu micromet (µm)? Biết 1 mm = 1000 µm.', 'In a photo magnified 5000 times, a mitochondrion is 35 mm long. How long is it really, in micrometres (µm)? Note 1 mm = 1000 µm.'),
            figure: { svg: figP4, alt: q('Ti thể trong ảnh dài 35 mm.', 'A mitochondrion 35 mm long on the photo.') },
            answer: 7, tolerance: 0, unit: q('µm', 'µm'),
            commonErrors: [
              { value: 0.007, feedback: q('Con số này tính bằng mm. Đổi ra micromet nữa.', 'That is in mm. Now change it to micrometres.') },
              { value: 143, tolerance: 1, feedback: q('Con chia ngược rồi: vật thật phải nhỏ hơn ảnh.', 'You divided the wrong way: the real thing is smaller than the photo.') }
            ],
            wrongFeedback: q('Kích thước thật bằng kích thước trên ảnh chia cho độ phóng đại.', 'Real size is the size on the photo divided by the magnification.'),
            hint: q('Đổi 35 mm ra micromet trước khi chia.', 'Change 35 mm to micrometres before you divide.'),
            explain: q('35 × 1000 : 5000 = 7 µm. Dài ngang vài con vi khuẩn nối đuôi nhau.', '35 × 1000 : 5000 = 7 µm. That is as long as a few bacteria end to end.')
          },
          {
            id: 'b10ce-p5', type: 'order', kind: 'predict',
            prompt: q('Người ta cho tế bào tuỵ ăn amino acid phát sáng (chấm đỏ) trong chốc lát, rồi chụp bốn ảnh vào bốn lúc. Xếp ảnh theo thời gian, sớm nhất trước.', 'Pancreas cells are fed glowing amino acids (red dots) for a moment, then photographed at four times. Put the photos in time order, earliest first.'),
            figure: { svg: figP5, alt: q('Ảnh 1: sáng ở Golgi. Ảnh 2: sáng ngoài màng. Ảnh 3: sáng ở lưới nội chất. Ảnh 4: sáng trong túi.', 'Photo 1: glow in the Golgi. Photo 2: glow outside. Photo 3: glow in the ER. Photo 4: glow in a bag.') },
            items: [
              { text: q('Ảnh 3', 'Photo 3') },
              { text: q('Ảnh 1', 'Photo 1') },
              { text: q('Ảnh 4', 'Photo 4') },
              { text: q('Ảnh 2', 'Photo 2') }
            ],
            wrongFeedback: q('Amino acid được ráp thành protein ở đâu đầu tiên? Tìm ảnh sáng ở chỗ đó.', 'Where are amino acids first built into protein? Find the photo that glows there.'),
            hint: q('Ảnh sáng ở ngoài màng là ảnh cuối.', 'The photo that glows outside is the last.'),
            explain: q('Lưới nội chất, Golgi, túi, rồi ra ngoài. Thí nghiệm kiểu này đã mang lại giải Nobel năm 1974.', 'ER, Golgi, bag, then outside. An experiment like this won a Nobel Prize in 1974.')
          },
          mc('b10ce-p6', 'compute',
            q('Coi vi khuẩn là khối lập phương cạnh 1 µm, tế bào động vật là khối lập phương cạnh 20 µm. Thể tích tế bào động vật gấp bao nhiêu lần?', 'Treat a bacterium as a cube of side 1 µm and an animal cell as a cube of side 20 µm. How many times the volume is the animal cell?'),
            [
              [q('8000 lần', '8000 times'), q('20 × 20 × 20.', '20 × 20 × 20.'), true],
              [q('400 lần', '400 times'), q('Đó là so diện tích một mặt.', 'That compares the area of a face.')],
              [q('60 lần', '60 times'), q('Ba chiều thì cộng hay nhân?', 'With three directions, do you add or multiply?')],
              [q('20 lần', '20 times'), q('Đó mới là so chiều dài.', 'That compares just the length.')]
            ],
            q('Đủ chỗ cho hàng trăm ti thể, mỗi cái cỡ một con vi khuẩn.', 'That is room for hundreds of mitochondria, each the size of a bacterium.'),
            { svg: figP6, alt: q('Vi khuẩn cạnh 1, tế bào động vật cạnh 20.', 'A bacterium of side 1 and an animal cell of side 20.') })
        ]
      },
      apply: {
        intro: q('Thuốc kháng sinh, ống tản nhiệt xe máy, quả trứng gà: con dùng hiểu biết về tế bào để giải thích.', 'Antibiotics, a motorbike’s cooling fins, a hen’s egg: use what you know about cells to explain them.'),
        questions: [
          mc('b10ce-a1', 'real-world',
            q('Có loại kháng sinh chặn ribosome của vi khuẩn mà không chặn ribosome ở lưới nội chất của con. Vậy mà dùng liều cao kéo dài, bệnh nhân lại mệt mỏi vì thiếu ATP. Vì sao?', 'Some antibiotics block the ribosomes of bacteria but not those on your endoplasmic reticulum. Yet after long, high doses patients may feel weak from lack of ATP. Why?'),
            [
              [q('Ti thể cũng có ribosome kiểu vi khuẩn', 'Mitochondria have germ-type ribosomes too'), q('Vị khách xưa vẫn giữ đồ nghề cũ, nên bị trúng thuốc lây.', 'The old guest kept its tools, so the drug hits it as well.'), true],
              [q('Thuốc biến tế bào người thành tế bào nhân sơ', 'The drug turns human cells into prokaryotes'), q('Mất vài protein thì tế bào có mất nhân không?', 'Does a cell lose its nucleus over a few proteins?')],
              [q('Vi khuẩn chết lấy hết đường trong máu', 'Dead germs take all the sugar in the blood'), q('Vi khuẩn đã chết thì còn ăn đường không?', 'Do dead germs eat sugar?')],
              [q('Thuốc làm tan màng tế bào', 'The drug dissolves cell membranes'), q('Đề nói thuốc nhắm vào cái gì?', 'What does the question say the drug aims at?')]
            ],
            q('Vì vậy kháng sinh phải dùng đúng liều, đúng số ngày bác sĩ dặn, không tự kéo dài.', 'So take antibiotics at the dose and for the days the doctor says, never longer on your own.'),
            { svg: figA1, alt: q('Vi khuẩn và ti thể đều có những chấm ribosome giống nhau.', 'A germ and a mitochondrion with the same ribosome dots.') }),
          mc('b10ce-a2', 'connect',
            q('Máy xe có nhiều lá kim loại mỏng xếp sát nhau để toả nhiệt nhanh mà không cần to ra. Bộ phận nào của tế bào dùng cùng một mẹo?', 'A motorbike engine has many thin metal fins set close together, so it cools fast without being bigger. Which part of a cell uses the same trick?'),
            [
              [q('Vòng DNA của vi khuẩn, vì nó cuộn tròn', 'The DNA loop of a bacterium, because it is coiled up'), q('DNA cuộn để gọn chỗ, hay để có nhiều mặt tiếp xúc?', 'Is DNA coiled to save room, or to have more surface?')],
              [q('Thành tế bào, vì nó cứng như kim loại', 'The cell wall, because it is as stiff as metal'), q('Mẹo ở đây là cứng, hay là nhiều bề mặt?', 'Is the trick stiffness, or lots of surface?')],
              [q('Ribosome, vì có rất nhiều', 'Ribosomes, as there are so many'), q('Ribosome có lá mỏng nào không?', 'Has a ribosome any thin sheets?')],
              [q('Màng trong của ti thể, gấp nhiều nếp', 'The mitochondrion’s inner, folded sheet'), q('Gấp nếp thì có nhiều bề mặt trong một chỗ nhỏ.', 'Folds pack a lot of surface into a small space.'), true]
            ],
            q('Phổi, ruột non và rễ cây cũng dùng mẹo này. Ở đâu cần trao đổi nhanh, ở đó có nếp gấp.', 'Lungs, the small intestine and roots use it too. Wherever exchange must be fast, there are folds.'),
            { svg: figA2, alt: q('Ống tản nhiệt có sáu lá mỏng, nhiệt toả ra.', 'A cooler with six thin fins giving off heat.') }),
          {
            id: 'b10ce-a3', type: 'open', kind: 'explain',
            prompt: q('Lòng đỏ trứng gà là một tế bào duy nhất, to bằng quả chanh nhỏ. Trái với điều con vừa học về cỡ tế bào, nó vẫn sống được. Vì sao?', 'The yolk of a hen’s egg is one single cell the size of a small lime. That seems to break what you just learned about cell size, yet it lives. How?'),
            figure: { svg: figA3, alt: q('Lòng đỏ to là kho dự trữ; phần sống là một đốm nhỏ ở trên.', 'The big yolk is a food store; the living part is a small spot on top.') },
            points: [
              q('Phần lớn lòng đỏ là thức ăn dự trữ, hầu như không hoạt động.', 'Most of the yolk is stored food that does almost nothing.'),
              q('Phần sống chỉ là một đốm mỏng nằm sát màng.', 'The living part is just a thin spot close to the membrane.'),
              q('Khi được thụ tinh, đốm ấy chia ngay thành nhiều tế bào nhỏ.', 'Once fertilised, that spot soon splits into many small cells.')
            ],
            model: q('Lòng đỏ to nhưng gần như toàn là thức ăn để dành, không cần trao đổi nhiều. Phần thật sự sống là một đốm mỏng nằm sát màng nên vẫn đủ bề mặt. Khi thụ tinh, đốm ấy chia thành nhiều tế bào nhỏ.', 'The yolk is large but nearly all stored food, which needs little exchange. The part that is truly alive is a thin spot by the membrane, so it has surface enough. Once fertilised, the spot divides into many small cells.'),
            explain: q('Trứng ở siêu thị thường chưa thụ tinh. Con vẫn có thể thấy một chấm trắng nhỏ trên lòng đỏ: chính là đốm ấy.', 'Shop eggs are mostly not fertilised. You can still see a small white dot on the yolk: that is the spot.')
          }
        ],
        mission: q('Cắt hai khối khoai tây: một khối cạnh 3 cm, một khối cạnh 1 cm. Ngâm nước có màu thực phẩm 1 giờ rồi cắt đôi. Khối nào màu ngấm tới giữa? Nhờ người lớn cầm dao.', 'Cut two cubes of potato, one 3 cm on a side and one 1 cm. Soak them in water with food colouring for 1 hour, then cut them in half. In which has the colour reached the middle? Let an adult use the knife.')
      },
      review: {
        cards: [
          { id: 'b10ce-r1', front: q('Nhân sơ và nhân thực khác nhau ở điểm nào rõ nhất?', 'What is the clearest difference between prokaryotic and eukaryotic cells?'), back: q('Nhân sơ không có nhân và bào quan có màng.', 'Prokaryotes have no nucleus and no membrane-bound organelles.') },
          { id: 'b10ce-r2', front: q('Vì sao tế bào thường nhỏ?', 'Why are cells usually small?'), back: q('Nhỏ thì mỗi phần thể tích được nhiều màng hơn.', 'When small, each bit of volume has more membrane.') },
          { id: 'b10ce-r3', front: q('Protein xuất ra ngoài đi đường nào?', 'What route does an exported protein take?'), back: q('Lưới nội chất, Golgi, túi, màng tế bào.', 'ER, Golgi body, vesicle, cell membrane.') },
          { id: 'b10ce-r4', front: q('Dấu hiệu nào cho thấy ti thể từng là vi khuẩn?', 'What hints that mitochondria were once bacteria?'), back: q('Có vòng DNA riêng, ribosome riêng và hai lớp màng.', 'They have their own DNA loop, own ribosomes and two membranes.') },
          { id: 'b10ce-r5', front: q('Penicillin nhắm vào đâu?', 'What does penicillin aim at?'), back: q('Thành peptidoglycan, thứ mà tế bào người không có.', 'The peptidoglycan wall, which human cells do not have.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

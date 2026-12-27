/* Lesson: p10-action-reaction — Định luật 3 Newton: cặp lực trên hai vật (Vật lí 10, Chương III, Bài 16). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-action-reaction/pair-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', cart = M.cart;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A pair of equal, opposite force arrows starting at xl and xr, len px long. */
  function pair(xl, xr, y, len) { return '<g class="pair" data-len="' + len + '">' + go(xl, y, xl - len, y, RED) + go(xr, y, xr + len, y, BLUE) + '</g>'; }
  function lamp(x, y) { return '<path d="M' + (x - 34) + ',' + (y + 30) + ' L' + (x - 14) + ',' + y + ' H' + (x + 14) + ' L' + (x + 34) + ',' + (y + 30) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }

  var figHook = card(ground(150) + box(40, 82, 110, 52, '#d6a26a') + dot(66, 138, 12, '#475569') + dot(124, 138, 12, '#475569') + path('M150,112 H232', INK, 3) + '<rect x="232" y="84" width="84" height="38" rx="14" fill="#a16207"/>' + path('M244,120 V148 M262,120 V148 M288,120 V148 M306,120 V148', '#a16207', 8) + path('M306,92 L330,62', '#a16207', 16, ' stroke-linecap="round"') + '<rect x="322" y="50" width="38" height="17" rx="7" fill="#a16207"/>' + go(160, 74, 206, 74, BLUE) + go(228, 50, 182, 50, RED), 166);

  /* learning part 1: forces come in pairs */
  var figPush = card(ground(150, '#38bdf8') + person(170, 148, '#0d9488') + person(230, 148, '#7c3aed') + path('M176,126 H224', '#f2c79b', 6) + pair(150, 250, 112, 60) + lab(100, 34, 'An lùi', 'An goes back') + lab(296, 34, 'Bình cũng lùi', 'so does Binh'), 166);
  function gauge(x) { return box(x, 60, 110, 34, '#e0e7ff') + dot(x + 55, 77, 5, RED); }
  var figGauge = card(path('M20,77 H70 M180,77 H220 M330,77 H380', INK, 4) + gauge(70) + gauge(220) + num(125, 46, 7, 'N') + num(275, 46, 7, 'N') + pair(190, 210, 120, 80), 144);
  var figLaw = card(box(120, 60, 70, 60, '#fde68a') + box(210, 60, 70, 60, '#bae6fd') + same(155, 98, 'A', INK, 26) + same(245, 98, 'B', INK, 26) + pair(114, 286, 90, 80) + lab(74, 34, 'B lên A', 'B on A', RED) + lab(326, 34, 'A lên B', 'A on B', BLUE), 140);

  /* learning part 2: why the pair does not cancel */
  var figTwo = card(ground(120, '#38bdf8') + cart(150, 120, 40) + cart(250, 120, 80) + pair(104, 296, 82, 70) + num(66, 62, 80, 'N', RED) + num(334, 62, 80, 'N', BLUE), 136);
  var figAcc = card(ground(120, '#38bdf8') + cart(150, 120, 40) + cart(250, 120, 80) + '<g class="acc" data-l="2" data-r="1">' + go(150, 150, 70, 150, GREEN) + go(250, 150, 290, 150, GREEN) + '</g>' + num(110, 184, 2, 'm/s²', GREEN) + num(290, 184, 1, 'm/s²', GREEN), 200);
  function book(x, y) { return box(x - 40, y - 20, 80, 20, '#a78bfa'); }
  function desk(x, y) { return box(x - 70, y, 140, 12, '#d6a26a') + path('M' + (x - 58) + ',' + (y + 14) + ' V' + (y + 64) + ' M' + (x + 58) + ',' + (y + 14) + ' V' + (y + 64), '#92400e', 7); }
  var figBook = card(book(100, 116) + desk(100, 116) + go(100, 90, 100, 44, RED) + go(100, 136, 100, 182, BLUE) + lab(96, 222, 'một cặp lực', 'a force pair') + book(300, 116) + desk(300, 116) + go(284, 90, 284, 44, RED) + go(316, 100, 316, 182, ORANGE) + lab(300, 222, 'cân bằng', 'balanced'), 252);

  /* learning part 3: using the pair to move */
  var figWalk = card(ground(140) + '<g transform="translate(200 138) scale(1.6)">' + person(0, 0, '#0d9488') + '</g>' + go(180, 156, 110, 156, BLUE) + go(222, 128, 292, 128, RED) + lab(92, 186, 'chân đẩy đất', 'foot on ground', BLUE) + lab(310, 74, 'đất đẩy chân', 'ground on foot', RED), 216);
  var figRocket = card('<path d="M186,120 V60 Q200,24 214,60 V120 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M190,128 L182,156 M200,128 V162 M210,128 L218,156', '#f59e0b', 5, ' stroke-linecap="round"') + go(160, 100, 160, 40, RED) + go(230, 120, 230, 180, BLUE) + lab(80, 70, 'khí đẩy', 'gas push', RED) + lab(315, 146, 'tên lửa đẩy', 'rocket push', BLUE), 196);

  /* questions */
  var figC1 = card(ground(140) + box(120, 50, 130, 78, '#e2e8f0') + box(60, 70, 58, 58, '#93c5fd') + dot(94, 132, 12, '#475569') + dot(220, 132, 12, '#475569') + dot(36, 84, 4, INK) + path('M32,78 L26,70 M40,78 L44,70', GREY, 2) + go(56, 34, 20, 34, GREEN) + same(330, 90, '?', RED, 40), 156);
  var figC2 = card(path('M60,20 H340', INK, 6) + path('M200,24 V84', GREY, 3) + lamp(200, 88) + go(200, 122, 200, 172, ORANGE) + lab(306, 140, 'Trái Đất hút', 'Earth pulls', ORANGE) + same(110, 110, '?', RED, 34), 190);
  var figP1 = card(ground(130, '#65a30d') + [40, 76, 112].map(function (x) { return person(x, 128, '#0d9488'); }).join('') + [288, 324, 360].map(function (x) { return person(x, 128, '#dc2626'); }).join('') + path('M46,108 H354', '#b45309', 4) + path('M200,98 V120', RED, 5) + go(180, 70, 130, 70, GREEN), 146);
  var figP2 = card(ground(120, '#38bdf8') + cart(150, 120, 30) + cart(250, 120, 60) + go(104, 60, 60, 60, GREEN) + go(296, 60, 315, 60, GREEN) + same(200, 50, '?', RED, 34), 136);
  var figP3 = card(path('M14,140 H260', '#38bdf8', 4) + '<path d="M120,118 H240 L222,146 H138 Z" fill="#d6a26a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + person(214, 116, '#7c3aed') + '<rect x="280" y="104" width="106" height="60" fill="#a3a3a3"/>' + go(232, 92, 276, 92, GREEN) + go(110, 128, 60, 128, RED) + same(80, 104, '?', RED, 30), 172);
  var figP4 = card(ground(120, '#38bdf8') + cart(150, 120, 40) + cart(250, 120, 50) + go(296, 60, 326, 60, GREEN) + num(320, 26, 1.2, 'm/s²', GREEN) + go(104, 60, 74, 60, RED) + same(80, 38, 'a = ?', RED), 136);
  var ROWS = [['A', 3, 15], ['B', 4, 12], ['C', 10, 15], ['D', 8, 16]];
  var figP5 = card(lab(126, 32, 'khối lượng', 'mass') + lab(294, 32, 'lực lên tường', 'force on wall') + ROWS.map(function (r, i) { var y = 92 + 42 * i; return path('M20,' + (y - 28) + ' H380', '#cbd5e1', 2) + same(40, y, r[0], BLUE, 26) + num(130, y, r[1], 'kg') + num(290, y, r[2], 'N'); }).join(''), 236);
  var figP6 = card(ground(150) + '<g transform="translate(200 148) scale(1.8)">' + person(0, 0, '#0d9488') + '</g>' + go(176, 156, 176, 200, BLUE) + same(110, 186, '900 N', BLUE) + same(290, 110, '50 kg') + same(290, 60, 'a = ?', RED), 212);
  var figA1 = card(path('M14,170 H386', '#38bdf8', 4) + '<path d="M80,136 H320 L296,166 H104 Z" fill="#d6a26a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M250,40 V134', '#92400e', 6) + '<path d="M254,44 Q300,84 254,126 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + path('M130,100 V134', INK, 5) + '<ellipse cx="134" cy="84" rx="8" ry="28" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/>' + path('M154,68 H226 M154,84 H234 M154,100 H226', GREY, 3, DASH) + same(350, 96, '?', RED, 34), 186);
  var figA2 = card(ground(120, '#38bdf8') + cart(150, 120, 30) + cart(250, 120, 45) + pair(104, 296, 82, 60) + same(66, 60, '90 N', RED) + same(334, 60, '90 N', BLUE) + same(200, 40, '?', RED, 30), 136);
  var figA3 = card('<ellipse cx="170" cy="120" rx="150" ry="44" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/>' + '<g transform="translate(150 134) scale(1.5)">' + person(0, 0, '#7c3aed') + '</g>' + box(116, 94, 22, 28, '#fb923c') + '<rect x="336" y="96" width="54" height="50" fill="#86efac"/>' + path('M190,110 H320', GREY, 3, DASH) + same(256, 60, '?', RED, 32), 176);
  var figSummary = card(ground(140, '#38bdf8') + cart(150, 140, 40) + cart(250, 140, 80) + pair(104, 296, 102, 70) + lab(200, 34, 'bằng nhau, ngược chiều', 'equal and opposite') + lab(200, 176, 'hai vật khác nhau', 'two different objects'), 212);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-action-reaction',
    version: 1,
    minutes: 35,
    summary: q('Con biết lực luôn đi thành cặp, tìm được lực cùng cặp, và giải thích vì sao hai lực ấy không triệt tiêu nhau.', 'Know that forces come in pairs, find a force’s partner, and explain why the two do not cancel.'),
    terms: [q('định luật 3 Newton', 'Newton’s third law'), q('lực và phản lực', 'action and reaction'), q('cặp lực', 'force pair'), q('hai lực cân bằng', 'balanced forces')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Định luật 3 Newton, Vật lí 10', 'Newton’s third law, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NNc_-BQDMuA' },
      { kind: 'video', lang: 'en', source: 'Veritasium', verified: '2026-12-27', title: q('Phim hay nhất về định luật 3 Newton (tiếng Anh)', 'Best Film on Newton’s Third Law. Ever.'), url: 'https://www.youtube.com/watch?v=8bTdMmNZm2M' }
    ],
    steps: {
      hook: {
        scenario: q('Ngựa kéo xe tới trước. Người ta đo được: xe cũng kéo ngựa lại phía sau, mạnh đúng bằng thế.', 'A horse pulls a cart forwards. Measured carefully, the cart pulls the horse back exactly as hard.'),
        prompt: q('Vậy sao cả hai vẫn chạy được?', 'So how can they get going at all?'),
        figure: { svg: figHook, alt: q('Ngựa kéo xe, hai mũi tên lực dài bằng nhau và ngược chiều.', 'A horse pulls a cart; two force arrows of equal length point opposite ways.') },
        options: [
          { text: q('Ngựa kéo mạnh hơn một chút, máy đo không thấy', 'The horse pulls slightly harder than the meter shows') },
          { text: q('Hai lực ấy đặt lên hai vật khác nhau', 'Those two forces act on two different objects') },
          { text: q('Xe kéo lại chậm hơn ngựa một nhịp', 'The cart pulls back a moment later') }
        ],
        answer: 1,
        reveal: q('Hai lực bằng nhau thật, và cùng lúc. Nhưng một lực đặt lên xe, một lực đặt lên ngựa, nên không bù nhau. Xe chạy vì lực kéo của ngựa thắng ma sát ở bánh. Ngựa chạy vì móng đạp đất và đất đẩy nó tới.', 'The two forces really are equal and simultaneous. But one acts on the cart and the other on the horse, so they do not cancel. The cart goes because the pull beats the drag on its wheels. The horse goes because the ground pushes its hooves forwards.')
      },
      explore: {
        intro: q('Con đoán trước, mũi tên đỏ hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the red arrows. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-action-reaction/pair-lab',
        tasks: [
          { id: 'p10ar-t1', auto: true, text: q('Mở Tìm lực cùng cặp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Find the partner force. Get 4 cases right on the first guess.') },
          { id: 'p10ar-t2', auto: true, text: q('Mở Hai xe đẩy nhau. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Two carts push apart. Get 4 cases right on the first guess.') },
          { id: 'p10ar-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao xe nhẹ luôn văng nhanh hơn?', 'Answer for yourself, then tick: why does the lighter cart always leave faster?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Có lực nào đi một mình không?', 'Can a force come alone?'),
            items: [
              { svg: figPush, alt: q('An đẩy Bình trên băng, cả hai cùng lùi ra.', 'An pushes Binh on ice and both slide back.'), text: q('Trên mặt băng, An đẩy Bình thì chính An cũng lùi. Bình đã đẩy lại An.', 'On ice, An pushes Binh and An slides back too. Binh has pushed back.') },
              { svg: figGauge, alt: q('Hai lực kế móc vào nhau, cùng chỉ 7 N.', 'Two hooked spring scales both read 7 N.'), text: q('Móc hai lực kế vào nhau rồi kéo. Kéo mạnh hay nhẹ, hai số chỉ luôn bằng nhau.', 'Hook two spring scales together and pull. Hard or soft, the two readings always match.') },
              { svg: figLaw, alt: q('Lực của A lên B và lực của B lên A dài bằng nhau, ngược chiều.', 'The force of A on B and of B on A: equal length, opposite ways.'), text: q('**Định luật 3 Newton**: A tác dụng lên B thì B cũng tác dụng lại A một lực **lớn bằng, ngược chiều, cùng lúc**.', '**Newton’s third law**: when A acts on B, B acts on A with an **equal, opposite, simultaneous** force.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Mẹo tìm lực cùng cặp: đổi chỗ hai vật trong câu. “Tay đẩy cửa” đổi thành “cửa đẩy tay”.', 'To find a force’s partner, swap the two objects: “hand pushes door” becomes “door pushes hand”.') },
          { type: 'check', question: mc('p10ar-c1', 'predict',
            q('Xe tải đang chạy, một con muỗi đập vào kính. Lúc chạm nhau, bên nào chịu lực lớn hơn?', 'A mosquito hits the windscreen of a moving truck. As they touch, which side gets the larger force?'),
            [
              [q('Con muỗi, vì nó bẹp còn xe thì không', 'The mosquito, as it is squashed and the truck is not'), q('Bẹp nhiều có phải vì lực lớn hơn, hay vì thân nó mềm và nhẹ?', 'Is it squashed by a larger force, or because it is soft and light?')],
              [q('Hai bên chịu lực lớn như nhau', 'Both sides get equally large forces'), q('Muỗi và kính là hai vật của cùng một cặp lực.', 'Mosquito and glass are the two objects of one pair.'), true],
              [q('Xe tải, vì xe chạy nhanh hơn', 'The truck, as it moves faster'), q('Độ lớn của hai lực trong một cặp có phụ thuộc ai nhanh hơn không?', 'Does it matter to a pair which one is faster?')],
              [q('Xe tải không chịu lực nào cả', 'The truck feels no force at all'), q('Nếu có lực lên muỗi thì vật nào gây ra? Đổi chỗ hai vật xem.', 'If a force acts on the mosquito, what makes it? Swap the two.')]
            ],
            q('Cùng một lực nhỏ xíu: với xe mấy tấn thì không thấm gì, với con muỗi vài miligam thì gia tốc cực lớn.', 'The same tiny force is nothing to a truck of many tonnes, but gives a few milligrams of mosquito a huge acceleration.'),
            { svg: figC1, alt: q('Xe tải chạy sang trái, một con muỗi ngay trước kính.', 'A truck moving left with a mosquito right in front of its windscreen.') }) },
          {
            type: 'chain',
            title: q('Sao hai lực không triệt tiêu?', 'Why don’t the two cancel?'),
            items: [
              { svg: figTwo, alt: q('Xe 40 kg và xe 80 kg đẩy nhau, mỗi xe chịu 80 N.', 'A 40 kg and an 80 kg cart push apart, each with 80 N on it.'), text: q('Mỗi xe chỉ chịu một lực của cặp. Muốn bù nhau, hai lực phải đặt lên cùng một vật.', 'Each cart feels just one force of the pair. To cancel, two forces must act on the same object.') },
              { svg: figAcc, alt: q('Xe 40 kg có gia tốc 2 m/s², xe 80 kg có gia tốc 1 m/s².', 'The 40 kg cart gets 2 m/s², the 80 kg cart 1 m/s².'), text: q('Lực bằng nhau nhưng khối lượng khác nhau. Theo a = F : m, xe nhẹ có gia tốc lớn hơn.', 'Equal forces, different masses. By a = F : m, the lighter cart accelerates more.') },
              { svg: figBook, alt: q('Trái: sách ép bàn, bàn đẩy sách. Phải: trọng lực và lực của bàn cùng đặt lên sách.', 'Left: book presses table, table pushes book. Right: gravity and the table’s push both act on the book.'), text: q('Đừng lẫn với **hai lực cân bằng**: chúng cùng đặt lên một vật, như trọng lực và lực đỡ lên cuốn sách.', 'Do not mix this up with **balanced forces**, which act on one object, like gravity and the support on a book.') }
            ]
          },
          { type: 'check', question: mc('p10ar-c2', 'explain',
            q('Đèn treo yên trên dây. Lực nào cùng cặp với lực Trái Đất hút đèn?', 'A lamp hangs still from a cord. Which force is the partner of the Earth’s pull on the lamp?'),
            [
              [q('Dây kéo đèn lên', 'The cord pulls the lamp up'), q('Lực này cũng đặt lên đèn. Một cặp lực có đặt lên cùng một vật không?', 'This one acts on the lamp too. Can a pair act on one object?')],
              [q('Đèn kéo dây xuống', 'The lamp pulls the cord down'), q('Cặp cần tìm gồm Trái Đất và đèn. Ở đây có Trái Đất không?', 'The pair is the Earth and the lamp. Is the Earth in this one?')],
              [q('Đèn hút Trái Đất lên', 'The lamp pulls the Earth up'), q('Đổi chỗ hai vật trong câu là ra lực này.', 'Swap the two objects in the sentence and you get this force.'), true],
              [q('Trần nhà giữ sợi dây lại', 'The ceiling holds the cord'), q('Hai vật ở đây là trần và dây. Đề hỏi về hai vật nào?', 'That is ceiling and cord. Which two objects is the question about?')]
            ],
            q('Lực dây kéo đèn cân bằng với trọng lực nên đèn yên. Còn đèn hút Trái Đất thật, có điều Trái Đất quá nặng nên gần như không nhúc nhích.', 'The cord’s pull balances gravity, so the lamp stays still. The lamp really does pull the Earth, which is far too massive to budge.'),
            { svg: figC2, alt: q('Đèn treo trên dây, mũi tên lực Trái Đất hút đèn hướng xuống.', 'A lamp on a cord with a downward arrow for the Earth’s pull.') }) },
          {
            type: 'chain',
            title: q('Muốn đi tới, đẩy cái gì?', 'To move on, push what?'),
            items: [
              { svg: figWalk, alt: q('Chân đẩy đất về sau, đất đẩy chân tới trước.', 'The foot pushes the ground back, the ground pushes the foot forwards.'), text: q('Đi bộ là đẩy đất về phía sau, để đất đẩy mình tới trước. Sàn trơn không đẩy lại được, nên con trượt chân.', 'Walking means pushing the ground back so it pushes you on. A slippery floor cannot, so you slip.') },
              { svg: figRocket, alt: q('Tên lửa đẩy khí xuống, khí đẩy tên lửa lên.', 'The rocket pushes gas down, the gas pushes the rocket up.'), text: q('Tên lửa mang sẵn thứ để đẩy: khí cháy. Vì thế nó tăng tốc được cả ở nơi không có không khí.', 'A rocket carries its own thing to push: hot gas. So it can speed up even where there is no air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Lực trước, phản lực sau” là sai. Hai lực xuất hiện cùng lúc, mất cùng lúc, và gọi tên nào trước cũng được.', '“Action first, reaction later” is wrong. Both appear and vanish together, and either may be named first.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai xe đẩy nhau, hai mũi tên bằng nhau ngược chiều, đặt lên hai vật.', 'Two carts push apart: equal, opposite arrows on two objects.') },
        keyPoints: [
          { svg: figLaw, alt: q('A lên B, B lên A.', 'A on B, B on A.'), text: q('Lực luôn có cặp: lớn bằng nhau, ngược chiều, cùng lúc.', 'Forces come in pairs: equal, opposite, simultaneous.') },
          { svg: figTwo, alt: q('Mỗi xe chịu một lực.', 'One force on each cart.'), text: q('Hai lực đặt lên hai vật nên không triệt tiêu.', 'They act on two objects, so they do not cancel.') },
          { svg: figAcc, alt: q('Xe nhẹ có gia tốc lớn hơn.', 'The lighter cart accelerates more.'), text: q('Lực như nhau, vật nhẹ hơn có gia tốc lớn hơn.', 'Same force: the lighter object accelerates more.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('Tìm được lực trên từng vật rồi, con dùng a = F : m cho riêng vật ấy.', 'Once you know the force on each object, use a = F : m for that object alone.') },
          { lesson: 'p10-force-sum', note: q('Chỉ cộng các lực đặt lên cùng một vật, như ở bài ấy.', 'Add only forces that act on one object, as in that lesson.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ar-p1', 'find-error',
            q('Tú nói: “Kéo co, đội thắng kéo đội kia mạnh hơn đội kia kéo lại.” Coi dây rất nhẹ. Tú sai ở đâu?', 'Tu says: “In tug of war the winners pull the losers harder than the losers pull back.” Take the rope as very light. Where is the mistake?'),
            [
              [q('Đội thua mới là đội kéo mạnh hơn, họ chỉ đứng không vững thôi', 'It is the losers who pull harder; they just lose their footing'), q('Hai lực qua sợi dây có thể khác nhau không?', 'Can the two forces through the rope differ?')],
              [q('Lúc thắng thua thì dây không còn lực', 'The rope is slack once a side wins'), q('Nếu dây chùng thì đội thua bị kéo đi bằng gì?', 'If it were slack, what drags the losers along?')],
              [q('Đội thắng chỉ thắng nhờ kéo trước', 'The winners won by pulling first'), q('Kéo trước hay sau thì hai lực vẫn xuất hiện cùng lúc.', 'Whoever starts, the two forces appear together.')],
              [q('Hai đội kéo nhau như nhau, đội thắng đạp đất mạnh hơn', 'They pull equally; the winners push the ground harder'), q('Thắng thua do hợp lực trên từng đội: lực dây và lực của đất.', 'What decides it is the resultant on each team: rope and ground.'), true]
            ],
            q('Vì thế đội kéo co chọn giày bám và ngả người ra sau, để đạp được đất mạnh hơn.', 'That is why teams choose grippy shoes and lean back: to push the ground harder.'),
            { svg: figP1, alt: q('Hai đội kéo co, đội bên trái đang thắng.', 'Two tug-of-war teams, the left one winning.') }),
          mc('p10ar-p2', 'what-if',
            q('An 30 kg đẩy Bình 60 kg trên băng, An lùi nhanh hơn. Nếu Bình là người đẩy, cũng mạnh như thế, thì sao?', 'On ice, An (30 kg) pushes Binh (60 kg) and An moves off faster. What if Binh does the pushing, equally hard?'),
            [
              [q('Bình lùi nhanh hơn An', 'Binh moves off faster than An'), q('Lực lên mỗi bạn có đổi không? Khối lượng có đổi không?', 'Does the force on each change? Does the mass?')],
              [q('Chỉ An chuyển động, Bình đứng yên', 'An moves and Binh stays put'), q('Bình đẩy An thì An có đẩy lại Bình không?', 'If Binh pushes An, does An push back?')],
              [q('Vẫn như cũ, An lùi nhanh hơn', 'As before, An moves off faster'), q('Cặp lực y hệt, nên gia tốc của từng bạn cũng y hệt.', 'The pair is identical, so each acceleration is too.'), true],
              [q('Hai bạn đi về cùng một phía', 'They both go the same way'), q('Hai lực trong một cặp cùng chiều hay ngược chiều?', 'Do the forces of a pair point the same way?')]
            ],
            q('Cặp lực không phân biệt ai chủ động. Chỉ cần biết độ lớn lực và khối lượng từng bạn.', 'A force pair does not care who started it. The size of the force and each mass are all that matter.'),
            { svg: figP2, alt: q('Xe 30 kg và xe 60 kg đẩy nhau, bên nhẹ đi nhanh hơn.', 'A 30 kg and a 60 kg cart push apart; the lighter goes faster.') }),
          mc('p10ar-p3', 'explain',
            q('Con bước từ thuyền nhỏ lên bờ thì thuyền trôi ngược ra xa. Vì sao?', 'You step from a small boat onto the bank and the boat drifts away. Why?'),
            [
              [q('Thuyền nhẹ đi nên nổi cao hơn, nước đẩy nó ra xa', 'The boat gets lighter, floats higher and the water pushes it off'), q('Nhẹ đi thì thuyền nổi cao hơn. Cái gì đẩy nó sang ngang?', 'A lighter boat floats higher. What pushes it sideways?')],
              [q('Chân con đẩy thuyền ra để được đẩy vào bờ', 'Your foot pushes it out as it pushes you in'), q('Muốn thuyền đẩy con tới, con phải đẩy thuyền lui.', 'For the boat to push you on, you must push it back.'), true],
              [q('Bờ đẩy thuyền ra lúc con chạm vào bờ', 'The bank pushes the boat when you land on it'), q('Bờ có chạm vào thuyền không?', 'Does the bank touch the boat?')],
              [q('Thuyền chạy theo quán tính có sẵn', 'The boat moves by inertia it already had'), q('Trước khi con bước, thuyền đang đứng yên mà.', 'Before you stepped, the boat was at rest.')]
            ],
            q('Vì vậy phải buộc thuyền trước khi bước lên bờ, nếu không con dễ hụt chân.', 'So tie the boat up before you step off, or you may fall short.'),
            { svg: figP3, alt: q('Một bạn trên thuyền sắp bước lên bờ, thuyền có mũi tên hướng ra xa.', 'A pupil about to step ashore; an arrow shows the boat moving away.') }),
          {
            id: 'p10ar-p4', type: 'numeric', kind: 'compute',
            prompt: q('An 40 kg và Bình 50 kg đứng trên băng rất trơn, đẩy nhau ra. Bình có gia tốc 1,2 m/s². Gia tốc của An có độ lớn bao nhiêu?', 'An (40 kg) and Binh (50 kg) stand on very smooth ice and push apart. Binh’s acceleration is 1.2 m/s². How large is An’s?'),
            figure: { svg: figP4, alt: q('Xe 40 kg và 50 kg đẩy nhau, bên 50 kg có gia tốc 1,2 m/s².', 'A 40 kg and a 50 kg cart push apart; the 50 kg one gets 1.2 m/s².') },
            answer: 1.5, tolerance: 0.005, unit: q('m/s²', 'm/s²'),
            commonErrors: [
              { value: 1.2, feedback: q('Lực bằng nhau, nhưng gia tốc có bằng nhau không khi khối lượng khác nhau?', 'The forces are equal, but are the accelerations, with different masses?') },
              { value: 0.96, feedback: q('Con làm ngược rồi. Người nhẹ hơn phải có gia tốc lớn hơn.', 'You went the wrong way. The lighter person must accelerate more.') }
            ],
            wrongFeedback: q('Tìm lực lên Bình trước. Lực lên An lớn đúng bằng thế.', 'Find the force on Binh first. The force on An is exactly as large.'),
            hint: q('F = 50 × 1,2. Rồi chia cho khối lượng của An.', 'F = 50 × 1.2. Then divide by An’s mass.'),
            explain: q('Lực lên Bình: 50 × 1,2 = 60 N. Lực lên An cũng 60 N, nên a = 60 : 40 = 1,5 m/s².', 'Force on Binh: 50 × 1.2 = 60 N. An gets 60 N too, so a = 60 : 40 = 1.5 m/s².')
          },
          {
            id: 'p10ar-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn xe trên ray trơn lần lượt dùng lò xo đẩy vào tường. Bảng ghi lực lò xo ép lên tường. Xếp các xe theo gia tốc, từ nhỏ tới lớn.', 'Four carts on a smooth track push off a wall with a spring, one at a time. The table gives the force on the wall. Order the carts by acceleration, smallest first.'),
            figure: { svg: figP5, alt: q('A 3 kg, 15 N. B 4 kg, 12 N. C 10 kg, 15 N. D 8 kg, 16 N.', 'A: 3 kg, 15 N. B: 4 kg, 12 N. C: 10 kg, 15 N. D: 8 kg, 16 N.') },
            items: [
              { text: q('Xe C', 'Cart C') },
              { text: q('Xe D', 'Cart D') },
              { text: q('Xe B', 'Cart B') },
              { text: q('Xe A', 'Cart A') }
            ],
            wrongFeedback: q('Bảng ghi lực lên tường. Lực lên xe bằng bao nhiêu?', 'The table gives the force on the wall. What is the force on the cart?'),
            hint: q('Lực lên xe lớn bằng lực lên tường. Chia nó cho khối lượng xe.', 'The force on the cart equals the force on the wall. Divide it by the cart’s mass.'),
            explain: q('C: 1,5. D: 2. B: 3. A: 5 (m/s²). Lực đẩy xe chính là lực của tường.', 'C: 1.5. D: 2. B: 3. A: 5 (m/s²). It is the wall that pushes the cart.')
          },
          mc('p10ar-p6', 'compute',
            q('Bạn nhảy cao nặng 50 kg nhún, chân ép xuống sàn 900 N. Lấy g = 10 m/s². Lúc ấy người có gia tốc hướng lên bằng bao nhiêu?', 'A 50 kg high jumper pushes the floor down with 900 N. Take g = 10 m/s². What is the upward acceleration at that moment?'),
            [
              [q('8 m/s²', '8 m/s²'), q('Sàn đẩy lên 900 N, trọng lực kéo xuống 500 N.', 'The floor pushes up with 900 N, gravity pulls down with 500 N.'), true],
              [q('18 m/s²', '18 m/s²'), q('Con mới tính lực của sàn. Còn lực nào kéo người xuống?', 'That is the floor’s force alone. What pulls the jumper down?')],
              [q('10 m/s²', '10 m/s²'), q('Đó là gia tốc khi rơi tự do. Ở đây sàn đang đẩy.', 'That is free fall. Here the floor is pushing.')],
              [q('28 m/s²', '28 m/s²'), q('Lực của sàn và trọng lực cùng chiều hay ngược chiều?', 'Do the floor’s force and gravity point the same way?')]
            ],
            q('Chân ép sàn 900 N thì sàn đẩy lại 900 N. Hợp lực lên người: 900 − 500 = 400 N. a = 400 : 50.', 'The feet press with 900 N, so the floor pushes back with 900 N. Resultant on the jumper: 900 − 500 = 400 N. a = 400 : 50.'),
            { svg: figP6, alt: q('Người 50 kg nhún trên sàn, ép xuống 900 N.', 'A 50 kg person pushes off the floor with 900 N.') })
        ]
      },
      apply: {
        intro: q('Chèo thuyền, bơi, phóng tên lửa: muốn tới trước thì phải đẩy thứ gì đó ra sau.', 'Rowing, swimming, launching a rocket: to go forwards, push something back.'),
        questions: [
          mc('p10ar-a1', 'real-world',
            q('Thuyền buồm gặp lúc lặng gió. Chú lái gắn quạt máy lên thuyền, thổi thẳng vào buồm. Thuyền gần như không nhúc nhích. Vì sao?', 'A sailing boat has no wind. The skipper fixes a fan on board and blows it straight at the sail. The boat hardly moves. Why?'),
            [
              [q('Luồng gió cũng đẩy quạt lùi lại, bù lực lên buồm', 'The air pushes the fan back too, undoing the push on the sail'), q('Quạt và buồm đều gắn với thuyền nên hai lực ấy bù nhau.', 'Fan and sail are both fixed to the boat, so those forces cancel.'), true],
              [q('Gió từ quạt máy không có lực như gió trời', 'Air from a fan has no force, unlike the wind'), q('Đứng trước quạt mạnh, con có thấy bị đẩy không?', 'Do you feel a push in front of a strong fan?')],
              [q('Buồm hút hết luồng gió nên không còn lực đẩy', 'The sail soaks up all the air, so no push is left'), q('Buồm chặn gió lại thì chính nó có bị đẩy không?', 'If the sail stops the air, is it pushed itself?')],
              [q('Quạt nặng quá nên thuyền không đi được', 'The fan is so heavy that the boat cannot move'), q('Nếu thay quạt thật nhẹ, còn hai lực nào lên thuyền?', 'With a very light fan, which two forces still act on the boat?')]
            ],
            q('Quay quạt ra phía sau, bỏ buồm đi thì thuyền chạy ngay. Tàu quạt gió ở vùng đầm lầy làm đúng như thế.', 'Turn the fan to face backwards and drop the sail, and it goes. Airboats in swamps do just that.'),
            { svg: figA1, alt: q('Quạt gắn trên thuyền thổi vào cánh buồm của chính thuyền ấy.', 'A fan fixed on a boat blows at the boat’s own sail.') }),
          mc('p10ar-a2', 'connect',
            q('An 30 kg và Bình 45 kg đứng yên trên băng, đẩy nhau 90 N trong 0,5 s rồi rời nhau. Sau đó 6 s, hai bạn xa nhau thêm bao nhiêu? Bỏ qua ma sát.', 'An (30 kg) and Binh (45 kg) rest on ice, push apart with 90 N for 0.5 s and let go. In the next 6 s, how much further apart do they get? Ignore friction.'),
            [
              [q('6 m', '6 m'), q('Đó mới là đoạn Bình trượt. Còn An thì sao?', 'That is how far Binh slides. What about An?')],
              [q('9 m', '9 m'), q('Đó mới là đoạn An trượt. Còn Bình thì sao?', 'That is how far An slides. What about Binh?')],
              [q('3 m', '3 m'), q('Con lấy hiệu hai đoạn. Hai bạn đi cùng chiều hay ngược chiều?', 'You took the difference. Do they go the same way?')],
              [q('15 m', '15 m'), q('An trượt 9 m, Bình trượt 6 m về hai phía.', 'An slides 9 m and Binh 6 m, opposite ways.'), true]
            ],
            q('Gia tốc: An 90 : 30 = 3, Bình 90 : 45 = 2 (m/s²). Sau 0,5 s: 1,5 m/s và 1 m/s. Rồi trượt đều 6 s: 9 m và 6 m.', 'Accelerations: An 90 : 30 = 3, Binh 90 : 45 = 2 (m/s²). After 0.5 s: 1.5 m/s and 1 m/s. Then 6 s at steady speed: 9 m and 6 m.'),
            { svg: figA2, alt: q('Xe 30 kg và xe 45 kg đẩy nhau 90 N.', 'A 30 kg and a 45 kg cart push apart with 90 N.') }),
          {
            id: 'p10ar-a3', type: 'open', kind: 'explain',
            prompt: q('Con kẹt giữa hồ băng trơn tuyệt đối, bước không được. Con có một chiếc ba lô nặng. Làm sao vào bờ, và vì sao cách ấy được?', 'You are stuck on perfectly slippery ice and cannot walk. You have a heavy backpack. How do you reach the shore, and why does that work?'),
            figure: { svg: figA3, alt: q('Một bạn đeo ba lô đứng giữa hồ băng, bờ ở bên phải.', 'A pupil with a backpack in the middle of an icy lake, the shore on the right.') },
            points: [
              q('Ném ba lô thật mạnh về phía ngược với bờ.', 'Throw the backpack hard, away from the shore.'),
              q('Con đẩy ba lô thì ba lô đẩy lại con về phía bờ.', 'You push the backpack, so it pushes you towards the shore.'),
              q('Có vận tốc rồi, không ma sát nên con trượt đều tới bờ.', 'Once moving, with no friction you slide steadily to the shore.')
            ],
            model: q('Con ném ba lô thật mạnh về phía ngược với bờ. Lúc ném, con đẩy ba lô, và ba lô đẩy lại con một lực lớn bằng thế về phía bờ. Nhờ lực ấy con có vận tốc. Băng không ma sát nên con cứ trượt đều cho tới bờ.', 'I throw the backpack hard, away from the shore. As I throw, I push it and it pushes me back equally hard, towards the shore. That gives me a velocity. With no friction I keep sliding steadily to the shore.'),
            explain: q('Phi hành gia trôi ngoài tàu cũng làm vậy: thiết bị của họ phụt khí ra một phía để đi về phía kia.', 'Astronauts drifting outside do the same: their jet pack blows gas one way to go the other.')
          }
        ],
        mission: q('Con luồn sợi dây qua ống hút, căng dây ngang phòng. Thổi bóng bay, dán vào ống hút rồi thả tay. Bóng chạy về phía nào? Vật nào đẩy vật nào?', 'Thread a string through a straw and stretch it across the room. Blow up a balloon, tape it to the straw and let go. Which way does it run? What pushes what?')
      },
      review: {
        cards: [
          { id: 'p10ar-r1', front: q('Định luật 3 Newton nói gì?', 'What does Newton’s third law say?'), back: q('A tác dụng lên B thì B tác dụng lại A một lực lớn bằng, ngược chiều, cùng lúc.', 'When A acts on B, B acts on A with an equal, opposite and simultaneous force.') },
          { id: 'p10ar-r2', front: q('Vì sao hai lực của một cặp không bù nhau?', 'Why do the forces of a pair not cancel?'), back: q('Vì chúng đặt lên hai vật khác nhau.', 'They act on two different objects.') },
          { id: 'p10ar-r3', front: q('Cặp lực khác hai lực cân bằng ở đâu?', 'How does a force pair differ from balanced forces?'), back: q('Cặp lực đặt lên hai vật. Hai lực cân bằng đặt lên một vật.', 'A pair acts on two objects. Balanced forces act on one.') },
          { id: 'p10ar-r4', front: q('Hai người đẩy nhau trên băng, ai lùi nhanh hơn?', 'Two people push apart on ice. Who goes faster?'), back: q('Người nhẹ hơn. Lực như nhau, a = F : m.', 'The lighter one. The forces are equal and a = F : m.') },
          { id: 'p10ar-r5', front: q('Vì sao tên lửa bay được trong chân không?', 'Why can a rocket work in a vacuum?'), back: q('Nó đẩy khí cháy ra sau, và chính khí ấy đẩy nó tới. Không cần không khí.', 'It pushes hot gas back and that gas pushes it on. No air is needed.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

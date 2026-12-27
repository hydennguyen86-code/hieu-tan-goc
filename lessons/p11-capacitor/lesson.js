/* Lesson: p11-capacitor — Tụ điện (Vật lí 11, Chương III, Bài 21). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-capacitor/plate-lab'].model, D = M.draw;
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
  var circuit = M.circuit, pair = M.pair;
  function plus(x, y) { return path('M' + (x - 6) + ',' + y + ' H' + (x + 6) + ' M' + x + ',' + (y - 6) + ' V' + (y + 6), RED, 3.5); }
  function minus(x, y) { return path('M' + (x - 6) + ',' + y + ' H' + (x + 6), BLUE, 3.5); }

  var figHook = card(tile(24, 12, 110, 84, '#fde047') + path('M79,84 L50,54 Q46,34 64,34 Q76,36 79,46 Q82,36 94,34 Q112,34 108,54 Z', RED, 4) + path('M84,42 L72,58 H86 L74,74', INK, 4) + go(142, 54, 206, 54, INK) + big(300, 48, '150 J', RED, 30) + S.t(300, 88, 'dưới 10 ms', 'under 10 ms', { size: 24, weight: 800, fill: INK }), 128);

  /* learning part 1 */
  var figPlates = card('<rect x="150" y="12" width="14" height="100" fill="#dc2626"/><rect x="236" y="12" width="14" height="100" fill="#2563eb"/><rect x="166" y="12" width="68" height="100" fill="#fef9c3"/>' + path('M60,62 H150 M250,62 H340', INK, 4) + lab(200, 146, 'lớp cách điện', 'insulating layer') + lab(84, 24, 'bản', 'plate', RED) + lab(316, 24, 'bản', 'plate', BLUE), 182);
  var figCharge = card(pair(200, 62, 46, 50, 8) + [30, 62, 94].map(function (y) { return plus(152, y) + minus(248, y); }).join('') + path('M171,108 V134 H176 M171,134 H60 V170 H190 M210,170 H340 V134 H229 V108', INK, 3) + path('M190,150 V190', RED, 4) + path('M210,160 V180', INK, 7) + big(104, 72, '+Q', RED, 28) + big(300, 72, '−Q', BLUE, 28) + go(60, 140, 60, 164, INK), 200);
  var figC = card(path('M40,150 V16 M40,150 H226', INK, 3) + path('M40,150 L210,30', RED, 5) + big(20, 34, 'Q', INK, 26) + big(248, 158, 'U', INK, 26) + tile(256, 36, 134, 58, '#fef9c3') + big(323, 74, 'C = Q/U', INK, 27), 172);

  /* learning part 2 */
  var figPar = card(path('M10,66 H40 M190,66 H220', INK, 3) + circuit([[1], [1]], 40, 190, [32, 100], 20) + big(150, 22, 'C₁', INK, 24) + big(150, 90, 'C₂', INK, 24) + big(306, 74, 'C = C₁ + C₂', RED, 22), 132);
  var figSer = card(path('M20,46 H60 M340,46 H380', INK, 3) + circuit([[1, 1]], 60, 340, [46], 22) + big(172, 34, 'C₁', INK, 24) + big(312, 34, 'C₂', INK, 24) + big(200, 116, '1/C = 1/C₁ + 1/C₂', RED, 27), 134);
  var figSize = card(pair(70, 62, 22, 44, 7) + big(70, 116, 'C', INK, 26) + go(118, 62, 160, 62, INK) + pair(206, 62, 50, 44, 7) + pair(330, 62, 22, 12, 7) + lab(206, 142, 'rộng hơn', 'wider', RED) + lab(330, 142, 'sát hơn', 'closer', RED), 178);

  /* learning part 3 */
  var figEnergy = card('<path d="M40,150 L200,40 V150 Z" fill="#fde68a"/>' + path('M40,150 V16 M40,150 H226', INK, 3) + path('M40,150 L200,40', RED, 5) + big(20, 34, 'Q', INK, 26) + big(248, 158, 'U', INK, 26) + big(156, 128, 'W', INK, 28) + big(312, 56, 'W = ½QU', INK, 26) + big(312, 98, '= ½CU²', INK, 26), 172);
  var figFast = card(tile(40, 20, 120, 76, '#bbf7d0') + path('M160,58 H190', BLUE, 5) + tile(262, 56, 40, 40, '#fca5a5') + go(310, 76, 386, 76, RED) + path('M310,60 H350 M310,92 H350', RED, 5) + lab(104, 130, 'nhiều, chậm', 'much, slow') + lab(306, 130, 'ít, nhanh', 'little, fast', RED), 166);

  /* questions */
  var figC1 = card(path('M60,30 H170 M194,30 H340 V110 H214 M190,110 H60 V84 M60,52 V30', INK, 3) + pair(182, 30, 20, 24, 6) + '<circle cx="60" cy="68" r="20" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + big(60, 76, 'A', INK, 21) + path('M190,92 V128', RED, 4) + path('M212,100 V120', INK, 7) + big(104, 78, '?', RED, 30), 140);
  var figC2 = card(circuit([[1, 1]], 30, 370, [46], 26) + big(200, 34, '?', RED, 30), 90);
  var figP1 = card(tile(120, 14, 160, 62, '#bfdbfe') + big(200, 54, '47 µF', INK, 30) + path('M120,45 H60 M280,45 H340', INK, 4), 90);
  var figP2 = card(pair(90, 50, 34, 30, 7) + big(90, 116, 'U', INK, 28) + go(150, 50, 230, 50, INK) + pair(300, 50, 34, 30, 7) + big(300, 116, '3U', RED, 28), 130);
  var figP3 = card(tile(30, 60, 340, 24, '#bae6fd') + [70, 110, 150, 190, 230, 270, 310].map(function (x) { return path('M' + x + ',94 h24', INK, 5); }).join('') + path('M120,50 V8', '#f0b48a', 26) + path('M290,56 L306,6', '#a16207', 10) + lab(120, 130, 'ngón tay', 'a finger') + lab(290, 130, 'que gỗ khô', 'a dry stick'), 166);
  var figP4 = card(path('M60,60 V22 H188 M212,22 H340 V60 M60,60 V100 H190 M210,100 H340 V60', INK, 3) + pair(200, 22, 16, 24, 6) + path('M190,82 V118', RED, 4) + path('M210,90 V110', INK, 7) + big(290, 54, '20 µF', INK, 26) + big(134, 88, '5 V', INK, 26), 128);
  var figP5 = card(tile(6, 8, 188, 96, '#f8fafc') + tile(206, 8, 188, 96, '#f8fafc') + tile(6, 116, 188, 110, '#f8fafc') + tile(206, 116, 188, 110, '#f8fafc') + circuit([[1, 1]], 50, 180, [56], 16) + circuit([[1]], 250, 380, [56], 16) + circuit([[1], [1], [1]], 50, 180, [138, 171, 204], 11) + circuit([[1, 1, 1]], 250, 380, [171], 16) + big(28, 42, 'H', RED, 26) + big(228, 42, 'K', RED, 26) + big(28, 150, 'M', RED, 26) + big(228, 150, 'N', RED, 26), 236);
  var figP6 = card(pair(70, 46, 34, 30, 7) + tile(120, 18, 100, 56, '#dbeafe') + big(170, 55, '4 mF', INK, 27) + tile(232, 18, 100, 56, '#fde68a') + big(282, 55, '50 V', INK, 27) + big(362, 56, '?', RED, 32), 92);
  var figA1 = card(tile(40, 34, 150, 76, '#94a3b8') + '<circle cx="115" cy="72" r="26" fill="#1e293b"/><circle cx="115" cy="72" r="13" fill="#7dd3fc"/>' + tile(140, 10, 46, 22, '#fef9c3') + path('M200,14 L228,4 M202,24 H232 M200,34 L226,46', '#ca8a04', 4) + '<circle cx="310" cy="62" r="38" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M310,62 V36 M310,62 L330,74', INK, 5), 120);
  var figA2 = card('<rect x="62" y="70" width="46" height="50" fill="#7dd3fc"/><rect x="232" y="100" width="126" height="20" fill="#7dd3fc"/>' + path('M60,20 V122 H110 V20 M230,20 V122 H360 V20', INK, 5) + go(85, 6, 85, 50, BLUE) + go(295, 6, 295, 80, BLUE), 132);
  var figA3 = card(tile(40, 40, 190, 70, '#86efac') + [56, 98, 140, 182].map(function (x) { return tile(x, 50, 34, 26, '#e0f2fe'); }).join('') + '<circle cx="84" cy="112" r="14" fill="#334155"/><circle cx="188" cy="112" r="14" fill="#334155"/>' + path('M134,40 V14 H330 V126', INK, 5) + path('M300,60 L286,84 H304 L290,108', RED, 5) + path('M20,128 H380', INK, 3), 138);
  var figSummary = card(pair(70, 56, 40, 30, 8) + plus(34, 40) + plus(34, 72) + minus(106, 40) + minus(106, 72) + big(250, 46, 'C = Q/U', INK, 28) + big(250, 90, 'W = ½CU²', RED, 28), 112);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-capacitor',
    version: 1,
    minutes: 40,
    summary: q('Tụ điện là kho điện nhỏ: chứa không nhiều nhưng xả ra trong chớp mắt. Con sẽ biết nó chứa được bao nhiêu và ghép thế nào.', 'A capacitor is a small store of electricity: it holds little but lets go in a flash. See how much it holds and how to join several.'),
    terms: [q('tụ điện', 'capacitor'), q('điện dung', 'capacitance'), q('fara', 'farad'), q('điện môi', 'dielectric')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 11, Bài 21: Tụ điện', 'Grade 11 physics: capacitors (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ePARXM3mEmQ' },
      { kind: 'video', lang: 'en', source: 'Turing Studio', verified: '2026-12-27', title: q('Tụ điện thật ra hoạt động thế nào? (tiếng Anh)', 'How Does a Capacitor Actually Work?'), url: 'https://www.youtube.com/watch?v=755Uc6lTEno' }
    ],
    steps: {
      hook: {
        scenario: q('Máy sốc tim treo ở sân bay chỉ chạy bằng pin. Nó phải đưa khoảng 150 J vào ngực người bệnh trong chưa tới 10 ms. Viên pin không thể xả nhanh như vậy.', 'The heart-shock machine on an airport wall runs on a battery. It must send about 150 J through a patient’s chest in under 10 ms. No battery lets go that fast.'),
        prompt: q('Máy làm cách nào?', 'How does the machine manage?'),
        figure: { svg: figHook, alt: q('Máy sốc tim, 150 J trong chưa tới 10 ms.', 'A heart-shock machine, 150 J in under 10 ms.') },
        options: [
          { text: q('Nó làm nóng pin trước', 'It heats the battery first') },
          { text: q('Nó gom dần vài giây rồi xả một lần', 'It gathers for seconds, then lets go at once') },
          { text: q('Nó lấy điện từ người bệnh', 'It takes electricity from the patient') }
        ],
        answer: 1,
        reveal: q('Pin rót năng lượng từ từ vào một bộ phận gọi là tụ điện. Khi bác sĩ bấm nút, tụ xả hết trong vài phần nghìn giây. Giống như con hứng nước nhỏ giọt cho đầy xô rồi hắt cả xô.', 'The battery slowly pours energy into a part called a capacitor. When the button is pressed it empties in thousandths of a second. It is like filling a bucket from a dripping tap, then throwing it all at once.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-capacitor/plate-lab',
        tasks: [
          { id: 'p11ca-t1', auto: true, text: q('Mở Ghép tụ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Join them up. Get 4 cases right on the first guess.') },
          { id: 'p11ca-t2', auto: true, text: q('Mở Đổi một thứ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change one thing. Get 4 cases right on the first guess.') },
          { id: 'p11ca-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi còn nối pin, đại lượng nào không đổi? Khi đã tháo pin thì sao?', 'Answer for yourself, then tick: which quantity is fixed on the cell? And off the cell?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai bản và một khe', 'Two plates and a gap'),
            items: [
              { svg: figPlates, alt: q('Hai bản kim loại, giữa là lớp cách điện.', 'Two metal plates with an insulating layer between.'), text: q('Đặt hai bản kim loại sát nhau, chèn giữa một lớp cách điện gọi là điện môi. Thế là con có một **tụ điện**.', 'Put two metal plates close together with an insulating layer, the dielectric, between. Now you have a **capacitor**.') },
              { svg: figCharge, alt: q('Pin làm một bản mang +Q, bản kia mang −Q.', 'A cell gives one plate +Q and the other −Q.'), text: q('Pin rút electron ở bản này, dồn sang bản kia. Không hạt nào nhảy qua khe. Hai bản mang +Q và −Q.', 'The cell takes electrons off one plate and piles them on the other. None jump the gap. The plates carry +Q and −Q.') },
              { svg: figC, alt: q('Q tỉ lệ với U, C = Q/U.', 'Q is proportional to U, C = Q/U.'), text: q('U gấp đôi thì Q gấp đôi. Tỉ số không đổi ấy là **điện dung** C = Q/U, đơn vị là fara (F).', 'Double U and Q doubles. That fixed ratio is the **capacitance** C = Q/U, measured in farads (F).') }
            ]
          },
          { type: 'check', question: mc('p11ca-c1', 'predict',
            q('Nối tụ chưa nạp vào pin, kim ampe kế vọt lên. Để yên một lúc cho tụ đầy, kim chỉ thế nào?', 'Join an empty capacitor to a cell and the ammeter jumps. Leave it until it is full. What does the needle show?'),
            [
              [q('Vẫn cao như lúc đầu', 'Still as high as at first'), q('Khi tụ đã đầy, electron còn chỗ nào để dồn vào?', 'Once it is full, where could more electrons go?')],
              [q('Tụt về vạch không', 'Back down to zero'), q('Hai bản đã chênh nhau đúng bằng pin, không còn gì đẩy electron nữa.', 'The plates now match the cell, so nothing pushes any more.'), true],
              [q('Càng lúc càng cao', 'Higher and higher'), q('Tụ có chứa được vô hạn không?', 'Can it hold without limit?')],
              [q('Lắc qua lắc lại mãi', 'Swinging to and fro for ever'), q('Pin có đổi chiều không?', 'Does the cell change direction?')]
            ],
            q('Vì vậy tụ chặn được dòng một chiều. Nó chỉ cho dòng chạy trong lúc đang nạp hoặc đang xả.', 'So a capacitor blocks steady current. Current flows only while it is filling or emptying.'),
            { svg: figC1, alt: q('Mạch gồm pin, tụ và ampe kế.', 'A circuit of a cell, a capacitor and an ammeter.') }) },
          {
            type: 'chain',
            title: q('Điện dung to hay nhỏ', 'Large or small capacitance'),
            items: [
              { svg: figSize, alt: q('Bản rộng hơn hoặc sát hơn thì điện dung lớn hơn.', 'Wider or closer plates give more capacitance.'), text: q('Bản rộng thì nhiều chỗ hơn. Hai bản sát nhau thì điện tích trái dấu giữ nhau chặt hơn. Cả hai làm C tăng.', 'Wide plates have more room. Close plates let opposite charges hold each other tighter. Both raise C.') },
              { svg: figPar, alt: q('Hai tụ song song, C = C₁ + C₂.', 'Two side by side, C = C₁ + C₂.'), text: q('Ghép song song: hai tụ chung hiệu điện thế, điện tích cộng lại. Điện dung cũng cộng.', 'Side by side (parallel): they share the same volts and their charges add. So do the capacitances.') },
              { svg: figSer, alt: q('Hai tụ nối tiếp, 1/C = 1/C₁ + 1/C₂.', 'Two in a row, 1/C = 1/C₁ + 1/C₂.'), text: q('Ghép nối tiếp: hai tụ chung điện tích, hiệu điện thế cộng lại. Lúc này cộng các nghịch đảo.', 'In a row (series): they share the same charge and their volts add. Now it is the inverses that add.') }
            ]
          },
          { type: 'check', question: mc('p11ca-c2', 'explain',
            q('Nối tiếp hai tụ giống nhau thì điện dung còn một nửa. Con hiểu điều đó thế nào cho hợp lí?', 'Put two equal capacitors in a row and the capacitance halves. What is a sensible way to see it?'),
            [
              [q('Mỗi tụ đánh rơi mất một nửa số electron của mình', 'Each capacitor loses half of its own electrons'), q('Electron rơi đi đâu được?', 'Where could they fall to?')],
              [q('Đoạn dây ở giữa hút bớt điện', 'The wire between soaks up charge'), q('Nối thêm dây vào một tụ thì điện dung có đổi không?', 'Does adding wire to one capacitor change it?')],
              [q('Như một tụ có khe dày gấp đôi', 'Like one capacitor with a gap twice as thick'), q('Hai khe xếp liền nhau, khe càng dày thì C càng nhỏ.', 'Two gaps end to end; a thicker gap means less C.'), true],
              [q('Hai tụ đẩy nhau nên triệt tiêu', 'They push each other and cancel'), q('Triệt tiêu thì phải còn bao nhiêu?', 'If they cancelled, how much would be left?')]
            ],
            q('Đổi lại, bộ này chịu được hiệu điện thế cao hơn, vì mỗi tụ chỉ gánh một phần.', 'In return the set stands higher voltage, since each one carries only a share.'),
            { svg: figC2, alt: q('Hai tụ giống nhau mắc nối tiếp.', 'Two equal capacitors in a row.') }) },
          {
            type: 'chain',
            title: q('Kho năng lượng', 'A store of energy'),
            items: [
              { svg: figEnergy, alt: q('Diện tích tam giác dưới đường Q theo U là năng lượng.', 'The triangle under the Q against U line is the energy.'), text: q('Lúc đầu nạp dễ, càng đầy càng khó. Năng lượng là diện tích tam giác: W = ½QU = ½CU².', 'Filling is easy at first and gets harder. The energy is the area of the triangle: W = ½QU = ½CU².') },
              { svg: figFast, alt: q('Pin xả chậm, tụ xả nhanh.', 'A battery lets go slowly, a capacitor fast.'), text: q('Pin cất nhiều nhưng xả chậm. Tụ cất ít hơn hẳn, bù lại xả xong trong chớp mắt.', 'A battery stores a lot but lets go slowly. A capacitor stores far less, yet empties in a blink.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Tụ trong lò vi sóng hay tivi đời cũ vẫn còn điện sau khi rút phích cắm. Con đừng bao giờ tự mở máy.', 'Capacitors in microwaves and old TVs stay charged after you pull the plug. Never open them yourself.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('C = Q/U và W = ½CU².', 'C = Q/U and W = ½CU².') },
        keyPoints: [
          { svg: figC, alt: q('C = Q/U.', 'C = Q/U.'), text: q('C = Q/U: mỗi vôn chứa bao nhiêu culông.', 'C = Q/U: coulombs held per volt.') },
          { svg: figPar, alt: q('C = C₁ + C₂.', 'C = C₁ + C₂.'), text: q('Song song cộng C, nối tiếp cộng 1/C.', 'Parallel adds C, series adds 1/C.') },
          { svg: figEnergy, alt: q('W = ½CU².', 'W = ½CU².'), text: q('Năng lượng W = ½CU².', 'The energy is W = ½CU².') }
        ],
        links: [
          { lesson: 'p11-potential', note: q('U trong C = Q/U là hiệu điện thế giữa hai bản.', 'U in C = Q/U is the potential difference between the plates.') },
          { lesson: 'p11-efield', note: q('Giữa hai bản là điện trường đều.', 'Between the plates the field is uniform.') }
        ]
      },
      practice: {
        questions: [
          mc('p11ca-p1', 'find-error',
            q('Tú cầm một tụ ghi 47 µF và bảo: “Trong này lúc nào cũng có sẵn 47 µC.” Tú sai ở đâu?', 'Tu holds a capacitor marked 47 µF and says: “There are always 47 µC in here.” Where is the mistake?'),
            [
              [q('Tụ không chứa điện tích', 'Capacitors hold no charge'), q('Hai bản của tụ đã nạp mang gì?', 'What do the plates of a charged one carry?')],
              [q('Số ghi đó là số vôn', 'That number is in volts'), q('µF là đơn vị của đại lượng nào?', 'What does µF measure?')],
              [q('Phải là culông chứ không phải micrôculông', 'It should be coulombs, not microcoulombs'), q('Micrôfara nhân vôn ra đơn vị gì?', 'What do microfarads times volts give?')],
              [q('Điện tích còn tuỳ số vôn đặt vào', 'The charge depends on the volts applied'), q('Chưa nạp lần nào thì Q bằng không.', 'Never charged, it holds nothing.'), true]
            ],
            q('Số ghi trên tụ giống dung tích ghi trên bình nước. Bình 1 lít vẫn có thể rỗng.', 'The mark is like the size printed on a bottle. A 1 litre bottle can still be empty.'),
            { svg: figP1, alt: q('Tụ ghi 47 µF, chưa nối vào mạch.', 'A capacitor marked 47 µF, not in a circuit.') }),
          mc('p11ca-p2', 'what-if',
            q('Giữ nguyên tụ, tăng hiệu điện thế lên gấp ba. Năng lượng trong tụ thay đổi ra sao?', 'Keep the capacitor and make the voltage three times as large. How does the stored energy change?'),
            [
              [q('Cũng gấp ba', 'Three times too'), q('Q có đứng yên khi U tăng không?', 'Does Q stay put when U grows?')],
              [q('Không đổi', 'No change'), q('Tụ có nạp thêm không?', 'Does it take in more?')],
              [q('Gấp chín', 'Nine times'), q('Q gấp ba, U cũng gấp ba, mà W là nửa tích của chúng.', 'Q triples and so does U, and W is half their product.'), true],
              [q('Gấp sáu', 'Six times'), q('Hai lần gấp ba thì nhân hay cộng?', 'Tripling twice: do you multiply or add?')]
            ],
            q('Vì vậy người ta nạp tụ máy sốc tim tới cả nghìn vôn: thêm vôn lợi hơn thêm tụ.', 'That is why heart-shock machines charge to a thousand volts or more: extra volts pay off better than extra capacitors.'),
            { svg: figP2, alt: q('Cùng một tụ, hiệu điện thế U rồi 3U.', 'The same capacitor at U, then at 3U.') }),
          mc('p11ca-p3', 'explain',
            q('Dưới màn hình điện thoại có một lưới tụ tí hon. Ngón tay chạm vào thì máy nhận ra, que gỗ khô thì không. Vì sao?', 'Under a phone screen lies a grid of tiny capacitors. It notices a finger but not a dry wooden stick. Why?'),
            [
              [q('Vì ngón tay ấm hơn que gỗ nên làm nóng lưới tụ bên dưới', 'Because a finger is warmer and heats the grid below'), q('Mùa đông tay lạnh ngắt, máy vẫn nhận. Vậy là do nhiệt à?', 'It still works with icy fingers in winter. Is it heat, then?')],
              [q('Vì ngón tay dẫn điện, làm điện dung chỗ đó đổi', 'Because it conducts and changes the capacitance'), q('Ngón tay thành thêm một bản tụ, còn gỗ khô thì gần như không.', 'It acts as an extra plate; dry wood hardly does.'), true],
              [q('Vì ngón tay ấn mạnh hơn', 'Because a finger presses harder'), q('Con lướt thật nhẹ, máy có nhận không?', 'Does it notice a very light swipe?')],
              [q('Vì ngón tay che mất ánh sáng của màn hình', 'Because a finger blocks the light of the screen'), q('Que gỗ cũng che ánh sáng. Sao máy không nhận?', 'So does the stick. Why is it ignored?')]
            ],
            q('Đeo găng len thì máy không nhận. Găng “chạm được” có sợi dẫn điện ở đầu ngón.', 'Woollen gloves fail too. “Touch” gloves have conducting thread in the fingertips.'),
            { svg: figP3, alt: q('Ngón tay và que gỗ chạm lên lưới tụ.', 'A finger and a stick on a grid of capacitors.') }),
          {
            id: 'p11ca-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nối tụ 20 µF vào nguồn 5 V. Khi đầy, mỗi bản mang điện tích có độ lớn bao nhiêu µC?', 'Join a 20 µF capacitor to a 5 V supply. When full, how much charge, in µC, is on each plate?'),
            figure: { svg: figP4, alt: q('Tụ 20 µF nối với nguồn 5 V.', 'A 20 µF capacitor on a 5 V supply.') },
            answer: 100, tolerance: 0, unit: q('µC', 'µC'),
            commonErrors: [
              { value: 4, feedback: q('Con chia. Vôn tăng thì Q tăng hay giảm?', 'You divided. Does Q rise or fall with more volts?') },
              { value: 25, feedback: q('Con cộng hai đại lượng khác loại.', 'You added two different kinds of quantity.') }
            ],
            wrongFeedback: q('Từ C = Q/U, tìm Q.', 'Start from C = Q/U and find Q.'),
            hint: q('Q = CU. Giữ nguyên tiền tố µ.', 'Q = CU. Keep the µ as it is.'),
            explain: q('Q = 20 × 5 = 100 µC. Bản kia mang −100 µC, nên cả tụ vẫn trung hoà.', 'Q = 20 × 5 = 100 µC. The other plate has −100 µC, so the whole thing stays neutral.')
          },
          {
            id: 'p11ca-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn bộ trong hình đều ghép từ những tụ giống hệt nhau. Xếp từ bộ có điện dung lớn nhất đến nhỏ nhất.', 'All four sets are built from identical capacitors. Order them from most capacitance to least.'),
            figure: { svg: figP5, alt: q('H: hai tụ nối tiếp. K: một tụ. M: ba tụ song song. N: ba tụ nối tiếp.', 'H: two in a row. K: a single one. M: three side by side. N: three in a row.') },
            items: [
              { text: q('Bộ M', 'Set M') },
              { text: q('Bộ K', 'Set K') },
              { text: q('Bộ H', 'Set H') },
              { text: q('Bộ N', 'Set N') }
            ],
            wrongFeedback: q('Xem bộ nào làm bản rộng ra, bộ nào làm khe dày lên.', 'Which set widens the plates, and which thickens the gap?'),
            hint: q('Lấy bộ K làm mốc rồi so từng bộ.', 'Take set K as your yardstick and compare.'),
            explain: q('Mắc cả bốn vào cùng một nguồn, bộ đứng đầu cũng là bộ cất nhiều năng lượng nhất, vì W = ½CU².', 'Put all four on the same supply and the first also stores the most energy, since W = ½CU².')
          },
          mc('p11ca-p6', 'compute',
            q('Một tụ 4 mF được nạp tới 50 V. Nó đang cất bao nhiêu năng lượng?', 'A 4 mF capacitor is charged to 50 V. How much energy does it hold?'),
            [
              [q('5 J', '5 J'), q('Nửa của 0,004 nhân với bình phương 50.', 'Half of 0.004 times 50 squared.'), true],
              [q('10 J', '10 J'), q('Con quên một nửa. Lúc đầu nạp dễ hơn lúc cuối.', 'You left out the half. Filling is easier at first than at the end.')],
              [q('200 J', '200 J'), q('Tích CU cho đại lượng nào?', 'What quantity does C times U give?')],
              [q('5\u00a0000 J', '5,000 J'), q('Con đổi mF ra F chưa?', 'Did you change mF to F?')]
            ],
            q('Chừng ấy đủ nâng quyển vở 100 g lên cao 5 m. Một viên pin tiểu cất gấp cả nghìn lần.', 'That would lift a 100 g notebook 5 m. A small battery stores over a thousand times more.'),
            { svg: figP6, alt: q('Tụ 4 mF ở hiệu điện thế 50 V.', 'A 4 mF capacitor at 50 V.') })
        ]
      },
      apply: {
        intro: q('Máy ảnh, xô nước, xe buýt: chứa ít mà xả nhanh có khi lại hay.', 'A camera, a bucket, a bus: holding little but letting go fast can be just right.'),
        questions: [
          mc('p11ca-a1', 'real-world',
            q('Máy ảnh vừa nháy đèn xong thì phải chờ vài giây mới nháy tiếp được. Trong lúc ấy bên trong máy có chuyện gì?', 'After a camera flash you must wait a few seconds for the next one. What is going on inside?'),
            [
              [q('Pin đang nạp lại cho tụ', 'The battery is refilling the capacitor'), q('Pin rót chậm nên mất vài giây mới đầy.', 'It pours slowly, so filling takes seconds.'), true],
              [q('Bóng đèn đang nguội dần', 'The bulb is cooling down'), q('Đèn chỉ sáng chưa tới một phần nghìn giây. Có kịp nóng nhiều không?', 'It shines for under a thousandth of a second. Does it get that hot?')],
              [q('Tụ đang xả nốt phần còn lại', 'The capacitor is letting out the rest'), q('Tụ xả mất bao lâu?', 'How long does emptying take?')],
              [q('Máy đang chờ trời tối hẳn', 'The camera is waiting for darkness'), q('Chụp trong phòng tối có phải chờ không?', 'Do you still wait in a dark room?')]
            ],
            q('Pin càng yếu, thời gian chờ càng lâu. Có máy phát ra tiếng rít nhỏ đúng lúc đang nạp.', 'The weaker the battery, the longer the wait. Some cameras whine softly while they refill.'),
            { svg: figA1, alt: q('Máy ảnh nháy đèn và chiếc đồng hồ.', 'A camera flash and a clock.') }),
          mc('p11ca-a2', 'connect',
            q('Đổ nước vào xô, mặt nước dâng lên. Nếu coi điện tích là nước và hiệu điện thế là chiều cao mặt nước, điện dung ứng với cái gì?', 'Pour water into a bucket and the level rises. If charge is the water and voltage the height of its surface, what matches capacitance?'),
            [
              [q('Lượng nước đang có', 'The water in it now'), q('Đó là điện tích hay điện dung?', 'Is that charge or capacitance?')],
              [q('Độ cao của thành xô', 'The height of the sides'), q('Thành cao giúp xô chịu được mức nước cao. Đó là giới hạn gì của tụ?', 'Tall sides allow a high level. Which limit of a capacitor is that?')],
              [q('Độ dày của thành xô', 'The thickness of the sides'), q('Thành dày hơn thì mặt nước có dâng chậm hơn không?', 'Do thick sides make the level rise more slowly?')],
              [q('Bề rộng của đáy xô', 'The width of its base'), q('Đáy rộng thì đổ nhiều nước mặt mới nhích lên một chút.', 'With a wide base, much water lifts the level only a little.'), true]
            ],
            q('Còn thành xô thấp thì nước tràn. Tụ cũng vậy: quá số vôn ghi trên vỏ là lớp cách điện bị đánh thủng.', 'Low sides overflow. So does a capacitor: past the volts printed on it, the insulating layer breaks down.'),
            { svg: figA2, alt: q('Xô hẹp và xô rộng nhận cùng lượng nước.', 'A narrow and a wide bucket get the same water.') }),
          {
            id: 'p11ca-a3', type: 'open', kind: 'explain',
            prompt: q('Có thành phố dùng xe buýt chạy bằng siêu tụ: nạp nửa phút ở trạm, đi được vài cây số. Vì sao hợp với xe buýt mà không hợp với ô tô đi xa?', 'Some cities run buses on supercapacitors: half a minute of charging at a stop, then a few kilometres. Why does that suit buses but not cars on long trips?'),
            figure: { svg: figA3, alt: q('Xe buýt đang nạp điện ở trạm.', 'A bus charging at its stop.') },
            points: [
              q('Tụ nạp và xả rất nhanh.', 'Capacitors fill and empty very fast.'),
              q('Tụ cất được ít năng lượng hơn pin nặng bằng nó.', 'They store less energy than a battery of equal weight.'),
              q('Xe buýt dừng đều đặn nên được nạp luôn.', 'Buses stop often, so they can refill again and again.')
            ],
            model: q('Siêu tụ nạp rất nhanh nhưng cất được ít năng lượng hơn pin nặng bằng nó, nên mỗi lần nạp chỉ đi được một đoạn ngắn. Xe buýt cứ vài phút lại dừng ở trạm cố định, đủ để nạp tiếp. Ô tô đi xa không có trạm dày như thế, nên cần pin.', 'A supercapacitor fills very fast but stores less than a battery of equal weight, so each fill gives a short trip. A bus stops at fixed places every few minutes, enough to refill. A car on a long trip has no such stops, so it needs a battery.'),
            explain: q('Không có kho năng lượng nào tốt cho mọi việc. Con luôn hỏi hai điều: cất được bao nhiêu, và xả nhanh cỡ nào.', 'No energy store is best at everything. Always ask two things: how much does it hold, and how fast can it let go?')
          }
        ],
        mission: q('Nhờ người lớn rút phích một củ sạc hay cái loa có đèn báo. Đếm xem đèn còn sáng thêm mấy giây. Đó là tụ bên trong đang xả. Chỉ nhìn, không mở máy.', 'Ask an adult to unplug a charger or speaker with a small light. Count how many seconds the light lasts. That is a capacitor emptying. Only watch; do not open it.')
      },
      review: {
        cards: [
          { id: 'p11ca-r1', front: q('Tụ điện gồm những gì?', 'What is a capacitor made of?'), back: q('Hai vật dẫn đặt gần nhau, ngăn bởi lớp cách điện.', 'Two conductors close together with an insulating layer between.') },
          { id: 'p11ca-r2', front: q('Điện dung cho biết điều gì?', 'What does capacitance tell you?'), back: q('Mỗi vôn giữ được bao nhiêu culông: C = Q/U.', 'How many coulombs it holds per volt: C = Q/U.') },
          { id: 'p11ca-r3', front: q('Ghép song song thì điện dung thế nào?', 'What about capacitors side by side?'), back: q('Cộng lại: C = C₁ + C₂.', 'They add: C = C₁ + C₂.') },
          { id: 'p11ca-r4', front: q('Ghép nối tiếp thì sao?', 'And in a row?'), back: q('Cộng nghịch đảo: 1/C = 1/C₁ + 1/C₂. Cả bộ nhỏ hơn từng tụ.', 'The inverses add: 1/C = 1/C₁ + 1/C₂. The set is smaller than either one.') },
          { id: 'p11ca-r5', front: q('Năng lượng trong tụ?', 'Energy in a capacitor?'), back: q('W = ½CU². Số vôn được bình phương.', 'W = ½CU². The volts are squared.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

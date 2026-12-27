/* Lesson: c10-rate — Tốc độ phản ứng: tính toán, năng lượng hoạt hoá, quy tắc Van’t Hoff (Hoá học 10, Chương 6, Bài 19). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-rate/speed-lab'].model, D = M.draw;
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
  function carton(x, y, c) { return tile(x, y + 20, 60, 84, c) + path('M' + x + ',' + (y + 20) + ' L' + (x + 30) + ',' + y + ' L' + (x + 60) + ',' + (y + 20) + ' Z', INK, 3); }
  function axes(x, y, w, h) { return path('M' + x + ',' + (y - h) + ' V' + y + ' H' + (x + w), INK, 4); }
  /** Concentration curve c = e^(−t/k), drawn from the formula. */
  function curve(x, y, w, h, k, c) { var d = '', i; for (i = 0; i <= 20; i++) d += (i ? ' L' : 'M') + r1(x + w * i / 20) + ',' + r1(y - h * Math.exp(-i / k)); return path(d, c, 5); }
  /** Energy hill: start y1, top yt, end y2. */
  function hill(x, y1, yt, y2, c, dash) { return '<path class="hill" data-top="' + yt + '" d="M' + x + ',' + y1 + ' h40 C' + (x + 80) + ',' + y1 + ' ' + (x + 80) + ',' + yt + ' ' + (x + 115) + ',' + yt + ' C' + (x + 150) + ',' + yt + ' ' + (x + 150) + ',' + y2 + ' ' + (x + 190) + ',' + y2 + ' h40" stroke="' + c + '" stroke-width="5"' + (dash ? ' stroke-dasharray="9 7"' : '') + ' fill="none"/>'; }

  var figHook = card(carton(60, 20, '#fecaca') + tile(210, 14, 140, 112, '#e0f2fe') + carton(250, 18, '#fff') + lab(90, 156, '8 giờ: chua', '8 hours: sour', RED) + lab(280, 156, '7 ngày: còn tốt', '7 days: still fine', BLUE), 192);

  /* learning part 1: measuring speed */
  var figAvg = card('<rect class="bar" x="50" y="40" width="54" height="80" fill="#f87171"/><rect class="bar" x="190" y="80" width="54" height="40" fill="#f87171"/>' + path('M30,120 H270', INK, 4) + go(116, 70, 178, 70, INK) + same(77, 28, 'C₁', INK, 24) + same(217, 68, 'C₂', INK, 24) + lab(147, 146, 'sau t giây', 'after t seconds') + path('M300,40 V80 M292,40 h16 M292,80 h16', RED, 4) + lab(346, 60, 'giảm', 'drop', RED), 182);
  var figCurve = card(axes(50, 130, 300, 108) + curve(50, 130, 290, 96, 5, RED) + lab(220, 44, 'đầu: dốc', 'start: steep', RED) + lab(300, 92, 'sau: thoải', 'later: gentle', BLUE) + lab(200, 158, 'thời gian', 'time'), 194);
  var figLaw = card(big(200, 46, 'v = k·[A]²·[B]', INK, 30) + M.vessel(60, 66, 130, 4, 2) + dot(236, 94, 9, '#f87171') + dot(236, 134, 9, '#60a5fa') + big(262, 102, 'A') + big(262, 142, 'B') + big(320, 102, '4') + big(320, 142, '2'), 176);

  /* learning part 2: collisions */
  var figHit = card(dot(70, 70, 26, '#f87171') + go(104, 70, 160, 70, INK) + dot(330, 70, 26, '#60a5fa') + go(296, 70, 240, 70, INK) + big(70, 79, 'A') + big(330, 79, 'B') + path('M200,44 v52 M174,70 h52 M182,52 l36,36 M218,52 l-36,36', ORANGE, 4), 136);
  var figHill = card(hill(30, 120, 34, 146, ORANGE) + go(290, 120, 290, 40, RED) + path('M150,34 H300', GREY, 2) + same(330, 88, 'Eₐ', RED, 32) + dot(56, 104, 11, '#f87171'), 172);
  var figAim = card(tile(20, 24, 170, 92, '#dcfce7') + tile(210, 24, 170, 92, '#fee2e2') + dot(74, 70, 20, '#f87171') + dot(134, 70, 20, '#60a5fa') + dot(104, 70, 7, '#fde047') + dot(264, 88, 20, '#f87171') + dot(290, 50, 20, '#60a5fa') + dot(247, 97, 7, '#fde047') + lab(105, 142, 'trúng chỗ', 'on target', GREEN) + lab(295, 142, 'lệch chỗ', 'off target', RED), 178);

  /* learning part 3: two ways to go faster */
  var figSteps = card(path('M30,146 h70 v-34 h70 v-34 h70 v-34 h70', RED, 6) + big(65, 130, '1', INK, 26) + big(135, 96, 'γ', INK, 28) + big(205, 62, 'γ²', INK, 28) + big(275, 30, 'γ³', RED, 28) + lab(290, 124, 'mỗi bậc 10 °C', '10 °C a step'), 166);
  var figCat = card(hill(20, 124, 26, 150, ORANGE) + hill(20, 124, 82, 150, GREEN, true) + lab(300, 44, 'không xúc tác', 'no catalyst', ORANGE) + lab(306, 100, 'có xúc tác', 'with catalyst', GREEN), 176);

  /* questions */
  var figC1 = card(axes(60, 130, 280, 108) + path('M60,40 C86,64 110,76 150,84', RED, 6) + path('M150,130 V40 M240,130 V40', GREY, 2) + big(195, 78, '?', RED, 34) + same(105, 32, '10', INK, 24) + same(195, 32, '10', INK, 24) + lab(200, 158, 'giây', 'seconds'), 194);
  var figC2 = card(hill(30, 116, 34, 140, ORANGE) + [[44, 98], [66, 98], [55, 82]].map(function (p) { return dot(p[0], p[1], 9, '#f87171'); }).join('') + big(320, 84, '+10 °C', RED, 28), 160);
  var figP1 = card(path('M34,146 h56 v-22 h56 v-22 h56 v-22 h56 v-22 h56 v-22 h40', RED, 6) + big(60, 132, '1', INK, 24) + big(120, 104, '2', INK, 24) + big(338, 100, '?', RED, 34), 166);
  var figP2 = card(hill(30, 60, 20, 140, ORANGE) + go(290, 60, 290, 136, RED) + path('M70,60 H300', GREY, 2) + same(334, 108, 'ΔH', RED, 30), 164);
  var figP3 = card(tile(60, 20, 280, 110, '#f8fafc') + [[100, 46], [150, 106], [220, 46], [296, 106], [96, 84]].map(function (p) { return dot(p[0] - 8, p[1], 10, '#fff') + dot(p[0] + 8, p[1], 10, '#fff'); }).join('') + [[160, 58], [232, 90], [300, 58]].map(function (p) { return dot(p[0] - 9, p[1], 12, '#fca5a5') + dot(p[0] + 9, p[1], 12, '#fca5a5'); }).join('') + big(130, 158, 'H₂', INK, 24) + big(270, 158, 'O₂', RED, 24), 172);
  var figP4 = card('<rect class="bar" x="70" y="30" width="56" height="96" fill="#f87171"/><rect class="bar" x="260" y="102" width="56" height="24" fill="#f87171"/>' + path('M40,126 H350', INK, 4) + go(140, 84, 246, 84, INK) + lab(193, 40, '45 giây', '45 seconds') + S.t(98, 152, '1,2', '1.2', { size: 24, weight: 800, fill: INK }) + S.t(288, 152, '0,3', '0.3', { size: 24, weight: 800, fill: INK }), 186);
  var figP5 = card([['1', 2, 2], ['2', 1, 1], ['3', 2, 1], ['4', 1, 3]].map(function (r, i) { return M.vessel(14 + i * 95, 20, 86, r[1], r[2]) + big(57 + i * 95, 146, r[0], INK, 24); }).join(''), 160);
  function pot(x, c) { return tile(x, 50, 120, 70, c) + path('M' + (x - 10) + ',50 H' + (x + 130), INK, 6) + tile(x + 46, 32, 28, 16, '#64748b'); }
  var figP6 = card(pot(50, '#e2e8f0') + pot(236, '#cbd5e1') + same(110, 94, '100 °C', RED, 25) + same(296, 94, '120 °C', RED, 25) + lab(110, 148, '40 phút', '40 minutes') + same(296, 152, '?', RED, 30), 182);
  var figA1 = card('<rect x="10" y="70" width="380" height="80" fill="#7dd3fc"/><rect x="10" y="60" width="130" height="16" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/><rect x="250" y="60" width="140" height="16" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' + dot(196, 84, 20, '#fcd9b6') + path('M170,146 q0,-40 26,-40 q26,0 26,40', ORANGE, 9) + same(320, 124, '5 °C', INK, 28), 160);
  var figA2 = card(tile(24, 30, 160, 70, '#fef9c3') + tile(216, 30, 160, 70, '#dcfce7') + big(104, 74, '100 °C', RED, 28) + big(296, 74, '37 °C', GREEN, 28) + lab(104, 128, 'hàng giờ', 'hours', RED) + lab(296, 128, 'vài phút', 'minutes', GREEN), 164);
  var figA3 = card(tile(24, 20, 100, 90, '#fee2e2') + tile(150, 20, 100, 90, '#e0f2fe') + tile(276, 20, 100, 90, '#bfdbfe') + big(74, 74, '30 °C', RED, 25) + big(200, 74, '4 °C', BLUE, 25) + big(326, 74, '−18 °C', INK, 22) + lab(74, 138, 'ngoài bàn', 'on the table') + lab(200, 138, 'tủ mát', 'fridge') + lab(326, 138, 'ngăn đá', 'freezer'), 174);
  var figSummary = card(hill(20, 124, 26, 150, ORANGE) + [[40, 106], [62, 106]].map(function (p) { return dot(p[0], p[1], 10, '#f87171'); }).join('') + big(298, 60, 'v = k·[A]·[B]', INK, 22) + lab(316, 100, 'leo qua đồi', 'over the hill', ORANGE), 176);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-rate',
    version: 1,
    minutes: 40,
    summary: q('Con tính tốc độ phản ứng, đoán nó đổi mấy lần khi đổi nồng độ hay nhiệt độ, và hiểu vì sao phải có năng lượng hoạt hoá.', 'Work out reaction rates, predict how they change with concentration or temperature, and see why activation energy matters.'),
    terms: [q('tốc độ trung bình', 'average rate'), q('định luật tác dụng khối lượng', 'rate law'), q('hệ số nhiệt độ', 'temperature coefficient'), q('năng lượng hoạt hoá', 'activation energy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h', verified: '2026-12-27', title: q('Tốc độ phản ứng, Hoá học 10', 'Reaction rate, grade 10 chemistry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=cChzR_zhvfI' },
      { kind: 'video', lang: 'en', source: 'chemistNATE', verified: '2026-12-27', title: q('Thuyết va chạm: điều gì làm đổi tốc độ? (tiếng Anh)', 'Collision Theory: What Affects the Rate of Reaction?'), url: 'https://www.youtube.com/watch?v=daihzyMQ_X8' }
    ],
    steps: {
      hook: {
        scenario: q('Trời nóng, hộp sữa mở nắp để trên bàn 8 giờ là chua. Hộp y hệt trong tủ lạnh vẫn tốt sau 7 ngày.', 'On a hot day an open milk carton on the table is sour in 8 hours. The same carton in the fridge is fine after 7 days.'),
        prompt: q('Cái lạnh đã làm gì với hộp sữa?', 'What did the cold do to the milk?'),
        figure: { svg: figHook, alt: q('Hộp sữa ngoài bàn chua sau 8 giờ; hộp trong tủ còn tốt sau 7 ngày.', 'The carton on the table is sour after 8 hours; the one in the fridge is fine after 7 days.') },
        options: [
          { text: q('Giết hết vi khuẩn', 'It killed all the germs') },
          { text: q('Làm mọi phản ứng chậm đi nhiều lần', 'It made every reaction many times slower') },
          { text: q('Ngăn không khí vào', 'It kept the air out') }
        ],
        answer: 1,
        reveal: q('Sữa chua đi là nhờ các phản ứng trong vi khuẩn. Lạnh hơn thì mỗi phản ứng chậm đi, và chậm rất nhanh: thường cứ giảm 10 °C là chậm đi 2 đến 4 lần. Vì sao chỉ 10 °C mà khác nhiều vậy? Câu trả lời nằm ở một ngọn đồi mà các hạt phải leo qua.', 'Milk turns sour through reactions inside germs. In the cold each one slows down, and by a lot: often 2 to 4 times for every 10 °C less. Why would just 10 °C matter so much? The answer is a hill that the particles must climb.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-rate/speed-lab',
        tasks: [
          { id: 'c10rt-t1', auto: true, text: q('Mở Đổi nồng độ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change the mix. Get 4 cases right on the first guess.') },
          { id: 'c10rt-t2', auto: true, text: q('Mở Bậc thang nhiệt độ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Temperature steps. Get 4 cases right on the first guess.') },
          { id: 'c10rt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong bếp nhà con, việc nào cần phản ứng nhanh, việc nào cần chậm?', 'Answer for yourself, then tick: in your kitchen, what needs a fast reaction and what needs a slow one?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đo tốc độ', 'Measuring the rate'),
            items: [
              { svg: figAvg, alt: q('Cột nồng độ C₁ giảm còn C₂ sau t giây.', 'A concentration bar C₁ drops to C₂ after t seconds.'), text: q('**Tốc độ trung bình** cho biết mỗi giây nồng độ đổi bao nhiêu: lấy phần thay đổi chia cho thời gian.', 'The **average rate** tells how much the concentration changes each second: divide the change by the time.') },
              { svg: figCurve, alt: q('Đường nồng độ dốc lúc đầu rồi thoải dần.', 'A concentration curve, steep at first and then gentle.'), text: q('Vẽ nồng độ theo thời gian thì được một đường cong. Chỗ nào dốc thì ở đó phản ứng đang nhanh.', 'Plot concentration against time and you get a curve. Where it is steep, the reaction is fast.') },
              { svg: figLaw, alt: q('Bình có 4 hạt A và 2 hạt B, công thức v = k·[A]²·[B].', 'A vessel with 4 A and 2 B, and v = k·[A]²·[B].'), text: q('Với phản ứng đơn giản 2A + B, tốc độ tỉ lệ với [A]²·[B]. Số mũ chính là hệ số trong phương trình.', 'For a simple reaction 2A + B, the rate goes as [A]²·[B]. The powers are the numbers in the equation.') }
            ]
          },
          { type: 'check', question: mc('c10rt-c1', 'predict',
            q('Phản ứng chạy trong bình kín, không ai thêm chất. 10 giây đầu, nồng độ A giảm 0,4 mol/L. 10 giây kế tiếp A giảm bao nhiêu?', 'A reaction runs in a sealed vessel with nothing added. In the first 10 seconds the concentration of A drops by 0.4 mol/L. How much does it drop in the next 10 seconds?'),
            [
              [q('Vẫn 0,4 mol/L, vì cùng thời gian', 'Again 0.4 mol/L, as the time is the same'), q('Lúc này còn nhiều A như ban đầu không?', 'Is there as much A as at the start?')],
              [q('Ít hơn 0,4 mol/L', 'Less than 0.4 mol/L'), q('A còn ít hơn nên các hạt gặp nhau thưa hơn.', 'There is less A left, so particles meet less often.'), true],
              [q('Nhiều hơn 0,4 mol/L', 'More than 0.4 mol/L'), q('Muốn nhanh hơn thì nồng độ phải tăng. Có ai thêm A không?', 'To go faster, concentration must rise. Did anyone add A?')],
              [q('Không giảm nữa', 'It stops dropping'), q('Trong bình còn A không? Còn thì phản ứng còn chạy.', 'Is there any A left? If so, the reaction goes on.')]
            ],
            q('Vì vậy phản ứng thường nhanh nhất lúc mới bắt đầu.', 'That is why most reactions are fastest right at the start.'),
            { svg: figC1, alt: q('Đường cong dốc trong 10 giây đầu, 10 giây sau có dấu hỏi.', 'A curve that is steep for the first 10 seconds, with a question mark over the next 10.') }) },
          {
            type: 'chain',
            title: q('Gặp nhau chưa đủ', 'Meeting is not enough'),
            items: [
              { svg: figHit, alt: q('Hạt A và hạt B lao vào nhau.', 'Particles A and B rush at each other.'), text: q('Muốn phản ứng, các hạt phải **va chạm**. Nhưng đa số các va chạm chỉ làm chúng bật ra.', 'To react, particles must **collide**. But most collisions just make them bounce apart.') },
              { svg: figHill, alt: q('Ngọn đồi năng lượng, độ cao là Eₐ.', 'An energy hill whose height is Eₐ.'), text: q('Va chạm phải đủ mạnh để lỏng liên kết cũ. Mức tối thiểu ấy là **năng lượng hoạt hoá** Eₐ, như một ngọn đồi.', 'The hit must be hard enough to loosen old bonds. That minimum is the **activation energy** Eₐ, like a hill.') },
              { svg: figAim, alt: q('Bên trái chạm đúng chỗ, bên phải chạm lệch chỗ.', 'On the left the hit is on target; on the right it is off.'), text: q('Va chạm còn phải đúng hướng. Đủ mạnh và đúng chỗ thì mới gọi là **va chạm hiệu quả**.', 'The hit must also be the right way round. Hard enough and on target makes an **effective collision**.') }
            ]
          },
          { type: 'check', question: mc('c10rt-c2', 'explain',
            q('Nóng thêm 10 °C, các hạt khí chỉ chạy nhanh hơn chút xíu. Vậy mà nhiều phản ứng nhanh gấp đôi. Vì sao?', 'Warm a gas by 10 °C and its particles move only a touch faster. Yet many reactions double their rate. Why?'),
            [
              [q('Vì các hạt va vào nhau nhiều gấp đôi', 'Because the particles collide twice as often'), q('Chạy nhanh thêm chút xíu thì số lần gặp nhau tăng nhiều hay ít?', 'If they move only a touch faster, do they meet much more often?')],
              [q('Vì có thêm hạt mới sinh ra khi đun', 'Because heating makes new particles'), q('Đun nóng bình kín thì số hạt có tăng không?', 'Does heating a sealed vessel add particles?')],
              [q('Vì số hạt đủ sức vượt đồi tăng gấp đôi', 'Because twice as many can get over the hill'), q('Rất ít hạt đủ sức. Nóng thêm một chút, nhóm nhỏ ấy đông lên rất nhanh.', 'Very few are strong enough. A little warmth makes that small group grow fast.'), true],
              [q('Vì nóng lên thì ngọn đồi năng lượng thấp xuống', 'Because the energy hill gets lower when it is warmer'), q('Chiều cao đồi do liên kết quyết định. Nhiệt độ có đổi liên kết không?', 'The bonds set the height of the hill. Does warmth change the bonds?')]
            ],
            q('Giống nhảy sào: cả lớp chỉ khoẻ thêm chút xíu, số bạn qua được mức xà cao có thể tăng gấp đôi.', 'Think of the high jump: if a whole class gets slightly stronger, the number who clear a high bar may double.'),
            { svg: figC2, alt: q('Vài hạt đứng dưới chân đồi, bên cạnh ghi +10 °C.', 'A few particles at the foot of the hill, with +10 °C beside it.') }) },
          {
            type: 'chain',
            title: q('Hai cách đi nhanh hơn', 'Two ways to go faster'),
            items: [
              { svg: figSteps, alt: q('Bậc thang mỗi bậc 10 °C, tốc độ nhân với γ mỗi bậc.', 'Steps of 10 °C, with the rate multiplied by γ each time.'), text: q('**Nóng hơn**: quy tắc Van’t Hoff nói cứ thêm 10 °C, tốc độ nhân với γ, thường từ 2 đến 4.', '**Hotter**: Van’t Hoff’s rule says each extra 10 °C multiplies the rate by γ, usually from 2 to 4.') },
              { svg: figCat, alt: q('Đường có xúc tác có đỉnh thấp hơn, hai đầu vẫn như cũ.', 'With a catalyst the top is lower and both ends stay put.'), text: q('**Đồi thấp hơn**: chất xúc tác mở lối đi khác có Eₐ nhỏ hơn. Điểm đầu và điểm cuối giữ nguyên.', '**A lower hill**: a catalyst opens another route with a smaller Eₐ. The start and the end stay the same.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Thêm 30 °C là ba bậc, nên nhân γ ba lần chứ không phải nhân 3.', 'Adding 30 °C is three steps, so multiply by γ three times, not by 3.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ngọn đồi năng lượng và công thức v = k·[A]·[B].', 'The energy hill and v = k·[A]·[B].') },
        keyPoints: [
          { svg: figLaw, alt: q('Định luật tốc độ.', 'The rate law.'), text: q('Tốc độ tỉ lệ với nồng độ, có số mũ.', 'Rate goes with concentration, raised to powers.') },
          { svg: figHill, alt: q('Năng lượng hoạt hoá.', 'Activation energy.'), text: q('Chỉ va chạm vượt Eₐ mới phản ứng.', 'Only hits that beat Eₐ react.') },
          { svg: figSteps, alt: q('Bậc thang nhiệt độ.', 'Temperature steps.'), text: q('Mỗi 10 °C, tốc độ nhân 2 đến 4 lần.', 'Each 10 °C multiplies the rate by 2 to 4.') }
        ],
        links: [
          { lesson: 'c10-enthalpy', note: q('ΔH là chênh lệch hai đầu; Eₐ là độ cao phải leo ở giữa.', 'ΔH is the gap between the ends; Eₐ is the climb in the middle.') },
          { lesson: 'c8-reaction-rate', note: q('Bốn yếu tố ở lớp 8 giờ có con số và lí do.', 'The four factors from grade 8 now have numbers and reasons.') }
        ]
      },
      practice: {
        questions: [
          mc('c10rt-p1', 'find-error',
            q('Một phản ứng cứ thêm 10 °C thì nhanh gấp 2. Hà nói: “Thêm 50 °C thì nhanh gấp 10.” Hà sai ở đâu?', 'Each extra 10 °C makes a reaction 2 times as fast. Ha says: “With 50 °C more it is 10 times as fast.” What is wrong?'),
            [
              [q('Hà phải cộng 2 với 5, được 7 lần', 'Ha should add 2 and 5 and get 7 times'), q('Sau bậc đầu là gấp 2. Sau bậc thứ hai là gấp mấy?', 'After one step it is 2 times. And after two steps?')],
              [q('Tốc độ không đổi theo nhiệt độ', 'Rate does not depend on temperature'), q('Đề đã cho biết điều gì về mỗi 10 °C?', 'What does the question say about each 10 °C?')],
              [q('Hà đếm sai số bậc 10 °C', 'Ha miscounted the 10 °C steps'), q('50 °C gồm mấy lần 10 °C?', 'How many lots of 10 °C are in 50 °C?')],
              [q('Phải nhân 2 năm lần, được 32 lần', 'Multiply 2 five times: 32 times'), q('2 × 2 × 2 × 2 × 2 = 32.', '2 × 2 × 2 × 2 × 2 = 32.'), true]
            ],
            q('Nhân lặp lại thì tăng nhanh hơn nhân một lần rất nhiều.', 'Repeated multiplying grows far faster than multiplying once.'),
            { svg: figP1, alt: q('Năm bậc thang, bậc đầu ghi 1, bậc hai ghi 2, bậc cuối có dấu hỏi.', 'Five steps, marked 1, then 2, with a question mark at the last.') }),
          mc('c10rt-p2', 'what-if',
            q('Một phản ứng toả nhiệt chạy chậm. Người ta thêm chất xúc tác, lượng chất đầu vẫn thế. Tổng nhiệt toả ra khi phản ứng xong thay đổi thế nào?', 'A reaction that gives off heat runs slowly. A catalyst is added, with the same amounts of reactants. What happens to the total heat given off by the end?'),
            [
              [q('Nhiều hơn, vì phản ứng nhanh và mạnh hơn hẳn', 'More, since the reaction is much faster and stronger'), q('Cùng lượng chất đầu, cùng sản phẩm. Hai đầu có đổi độ cao không?', 'Same reactants, same products. Have the two ends moved?')],
              [q('Ít hơn, vì đồi thấp hơn', 'Less, as the hill is lower'), q('Nhiệt toả ra tính từ đỉnh đồi hay từ điểm đầu?', 'Is the heat measured from the top or from the start?')],
              [q('Bằng lúc trước, chỉ xong sớm hơn', 'The same as before, just sooner'), q('Chất xúc tác không đụng tới điểm đầu và điểm cuối.', 'A catalyst does not touch the start or the end.'), true],
              [q('Bằng không', 'None at all'), q('Chất xúc tác có làm mất sản phẩm không?', 'Does a catalyst remove the products?')]
            ],
            q('Nhưng cùng lượng nhiệt ấy toả ra trong thời gian ngắn, nên nhà máy phải làm mát kĩ.', 'But the same heat comes out in less time, so factories must cool the vessel well.'),
            { svg: figP2, alt: q('Đồi năng lượng có điểm cuối thấp hơn điểm đầu, chênh lệch là ΔH.', 'An energy hill whose end is lower than its start; the gap is ΔH.') }),
          mc('c10rt-p3', 'explain',
            q('Trộn H₂ với O₂ trong bình ở nhiệt độ phòng, để cả năm vẫn yên. Một tia lửa thì nổ ngay. Vì sao trước đó không có gì xảy ra?', 'Mix H₂ and O₂ in a vessel at room temperature and nothing happens for a year. One spark and it explodes. Why was it quiet before?'),
            [
              [q('Vì H₂ và O₂ không hề chạm vào nhau', 'Because H₂ and O₂ never touched each other'), q('Hai khí đã trộn lẫn, mỗi giây chúng gặp nhau rất nhiều lần.', 'The gases are mixed and meet a huge number of times each second.')],
              [q('Vì gần như không cú va nào vượt nổi Eₐ', 'Because hardly any hit could beat Eₐ'), q('Tia lửa giúp vài phân tử vượt đồi, rồi nhiệt toả ra đẩy các phân tử khác.', 'The spark gets a few over the hill, and their heat pushes the rest.'), true],
              [q('Vì phản ứng ấy thu nhiệt', 'Because the reaction takes in heat'), q('Nổ thì xung quanh nóng lên hay lạnh đi?', 'Does an explosion warm or cool what is around it?')],
              [q('Vì hai khí cần có thêm một chất thứ ba mới phản ứng', 'Because the two gases need some third substance to react'), q('Tia lửa có phải là một chất không?', 'Is a spark a substance?')]
            ],
            q('Toả nhiều nhiệt không có nghĩa là tự xảy ra nhanh. ΔH và Eₐ là hai chuyện khác nhau.', 'Giving off a lot of heat does not mean going fast. ΔH and Eₐ are two different things.'),
            { svg: figP3, alt: q('Bình kín có phân tử H₂ và O₂ lẫn vào nhau.', 'A sealed vessel with H₂ and O₂ molecules mixed together.') }),
          {
            id: 'c10rt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nước oxy già phân huỷ. Sau 45 giây, nồng độ H₂O₂ giảm từ 1,2 mol/L xuống 0,3 mol/L. Trung bình mỗi giây nồng độ giảm bao nhiêu mol/L?', 'Hydrogen peroxide breaks down. In 45 seconds the concentration of H₂O₂ drops from 1.2 mol/L to 0.3 mol/L. On average, by how many mol/L does it drop each second?'),
            figure: { svg: figP4, alt: q('Cột 1,2 giảm còn 0,3 sau 45 giây.', 'A bar of 1.2 drops to 0.3 after 45 seconds.') },
            answer: 0.02, tolerance: 0.0005, unit: q('mol/L', 'mol/L'),
            commonErrors: [
              { value: 50, feedback: q('Con chia ngược: lấy thời gian chia cho nồng độ.', 'You divided the wrong way round: time by concentration.') },
              { value: 0.027, tolerance: 0.0005, feedback: q('Có phải 1,2 mol/L đã mất hết không?', 'Did the whole 1.2 mol/L disappear?') }
            ],
            wrongFeedback: q('Tìm phần đã giảm trước, rồi chia đều cho 45 giây.', 'Find the drop first, then share it over 45 seconds.'),
            hint: q('Phần đã giảm là 1,2 − 0,3.', 'The drop is 1.2 − 0.3.'),
            explain: q('(1,2 − 0,3) : 45 = 0,02 mol/L mỗi giây. Lúc đầu nhanh hơn số này, về cuối chậm hơn.', '(1.2 − 0.3) : 45 = 0.02 mol/L each second. It is faster than this at first and slower near the end.')
          },
          {
            id: 'c10rt-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn bình cùng cỡ, cùng nhiệt độ, có A (đỏ) và B (xanh), v = k·[A]²·[B]. Xếp theo tốc độ, từ chậm tới nhanh.', 'Four vessels of equal size and temperature hold A (red) and B (blue), with v = k·[A]²·[B]. Order them by rate, slowest first.'),
            figure: { svg: figP5, alt: q('Bình 1: 2 đỏ 2 xanh. Bình 2: 1 đỏ 1 xanh. Bình 3: 2 đỏ 1 xanh. Bình 4: 1 đỏ 3 xanh.', 'Vessel 1: 2 red 2 blue. Vessel 2: 1 red 1 blue. Vessel 3: 2 red 1 blue. Vessel 4: 1 red 3 blue.') },
            items: [
              { text: q('Bình 2', 'Vessel 2') },
              { text: q('Bình 4', 'Vessel 4') },
              { text: q('Bình 3', 'Vessel 3') },
              { text: q('Bình 1', 'Vessel 1') }
            ],
            wrongFeedback: q('Với mỗi bình, lấy số hạt đỏ nhân chính nó rồi nhân số hạt xanh.', 'For each vessel, multiply the reds by themselves, then by the blues.'),
            hint: q('Thêm một hạt đỏ có lợi hơn thêm một hạt xanh, vì đỏ có số mũ 2.', 'One more red helps more than one more blue, as red is squared.'),
            explain: q('Lần lượt được 1, 3, 4 và 8 phần.', 'They come to 1, 3, 4 and 8 parts in turn.')
          },
          mc('c10rt-p6', 'compute',
            q('Hầm xương trong nồi thường ở 100 °C mất 40 phút. Nồi áp suất đạt 120 °C. Cứ thêm 10 °C thì nhanh gấp 2. Nồi áp suất mất bao lâu?', 'Bones take 40 minutes in an open pot at 100 °C. A pressure cooker reaches 120 °C. Each extra 10 °C makes it 2 times as fast. How long does it take?'),
            [
              [q('10 phút', '10 minutes'), q('Hai bậc: nhanh gấp 4, nên 40 : 4.', 'Two steps: 4 times as fast, so 40 : 4.'), true],
              [q('20 phút', '20 minutes'), q('Từ 100 lên 120 là mấy bậc 10 °C?', 'How many 10 °C steps are there from 100 to 120?')],
              [q('33 phút', '33 minutes'), q('Tốc độ nhân theo bậc, không theo tỉ số 120 : 100.', 'The rate multiplies by steps, not by the ratio 120 : 100.')],
              [q('160 phút', '160 minutes'), q('Phản ứng nhanh hơn thì thời gian dài ra hay ngắn lại?', 'If it is faster, does the time get longer or shorter?')]
            ],
            q('Hơi nước bị giữ lại làm áp suất tăng, nên nước sôi ở nhiệt độ cao hơn. Xả hết hơi rồi hãy mở nắp.', 'Trapped steam raises the pressure, so water boils hotter. Let all the steam out before you open the lid.'),
            { svg: figP6, alt: q('Nồi thường 100 °C, 40 phút; nồi áp suất 120 °C, dấu hỏi.', 'An open pot at 100 °C, 40 minutes; a pressure cooker at 120 °C, a question mark.') })
        ]
      },
      apply: {
        intro: q('Cấp cứu người đuối nước lạnh, tiêu hoá cơm, giữ thức ăn: ai cũng đang chỉnh tốc độ của phản ứng.', 'Saving someone from icy water, digesting rice, keeping food: all are about setting the speed of reactions.'),
        questions: [
          mc('c10rt-a1', 'real-world',
            q('Có người rơi xuống hồ băng, tim ngừng đập khá lâu mà vẫn được cứu sống. Trong nước ấm thì khó hơn nhiều. Cái lạnh giúp não thế nào?', 'Some people who fell into an icy lake were saved even after the heart had stopped for quite a while. In warm water that is far harder. How does the cold help the brain?'),
            [
              [q('Não cần ít oxygen hơn vì phản ứng chậm lại', 'It needs less oxygen as its reactions slow'), q('Dùng chậm thì chút oxygen còn lại đủ lâu hơn.', 'Used slowly, the little oxygen left lasts longer.'), true],
              [q('Nước lạnh có nhiều oxygen thấm qua da vào não', 'Cold water has more oxygen, which soaks through the skin'), q('Con người có thở qua da như ếch không?', 'Do people breathe through the skin as frogs do?')],
              [q('Lạnh làm tim tự đập lại', 'Cold restarts the heart by itself'), q('Người ta vẫn phải ép tim và làm ấm từ từ mà.', 'Rescuers still have to press the chest and warm the person slowly.')],
              [q('Lạnh làm máu đông thành đá để giữ não', 'Cold turns the blood to ice to protect the brain'), q('Máu đóng băng thì tế bào có sống được không?', 'Could cells survive if blood froze?')]
            ],
            q('Bác sĩ cũng dùng cách này: hạ thân nhiệt người bệnh khi mổ tim.', 'Doctors use this too: they cool patients during some heart operations.'),
            { svg: figA1, alt: q('Một người trong lỗ băng, nước 5 °C.', 'A person in a hole in the ice, water at 5 °C.') }),
          mc('c10rt-a2', 'connect',
            q('Trong ống nghiệm, phải đun tinh bột với acid ở 100 °C hàng giờ mới thành đường. Trong miệng, ở 37 °C, chỉ vài phút. Enzyme trong nước bọt đã làm gì?', 'In a test tube, starch must be boiled with acid at 100 °C for hours to become sugar. In your mouth at 37 °C it takes minutes. What did the enzyme in saliva do?'),
            [
              [q('Làm miệng nóng lên tới 100 °C ở những chỗ rất nhỏ', 'It heated tiny spots in the mouth to 100 °C'), q('Nếu nóng vậy thì lưỡi con có bỏng không?', 'Would your tongue not burn?')],
              [q('Biến chính nó thành đường', 'It turned itself into sugar'), q('Enzyme có bị dùng hết sau phản ứng không?', 'Is an enzyme used up in the reaction?')],
              [q('Thêm tinh bột vào miệng', 'It added more starch to the mouth'), q('Tinh bột từ đâu mà có, từ cơm hay từ nước bọt?', 'Where does the starch come from, rice or saliva?')],
              [q('Cho phản ứng đi lối có Eₐ nhỏ hơn', 'It gave the reaction a lower-Eₐ path'), q('Enzyme là chất xúc tác của cơ thể sống.', 'Enzymes are the catalysts of living things.'), true]
            ],
            q('Nhai cơm thật lâu con sẽ thấy ngọt dần.', 'Chew rice for a long time and it slowly tastes sweet.'),
            { svg: figA2, alt: q('100 °C mất hàng giờ; 37 °C với enzyme mất vài phút.', '100 °C takes hours; 37 °C with an enzyme takes minutes.') }),
          {
            id: 'c10rt-a3', type: 'open', kind: 'explain',
            prompt: q('Thịt để tủ mát giữ được vài ngày, để ngăn đá giữ được vài tháng, nhưng không cái nào giữ được mãi. Con hãy giải thích bằng ngọn đồi năng lượng.', 'Meat keeps for days in the fridge and for months in the freezer, but in neither does it keep for ever. Explain this with the energy hill.'),
            figure: { svg: figA3, alt: q('Ngoài bàn 30 °C, tủ mát 4 °C, ngăn đá −18 °C.', 'On the table 30 °C, fridge 4 °C, freezer −18 °C.') },
            points: [
              q('Lạnh hơn thì ít hạt đủ năng lượng vượt đồi hơn.', 'When it is colder, fewer particles can get over the hill.'),
              q('Mỗi 10 °C giảm làm phản ứng chậm đi vài lần.', 'Each 10 °C less slows the reaction several times.'),
              q('Vẫn còn vài hạt vượt được nên thịt vẫn hỏng dần.', 'A few still make it, so the meat goes off slowly.')
            ],
            model: q('Thịt hỏng do các phản ứng, và mỗi phản ứng phải vượt một ngọn đồi năng lượng. Càng lạnh, số hạt vượt được càng ít, nên ngăn đá giữ lâu hơn tủ mát. Nhưng số ấy không bao giờ bằng 0, nên thịt vẫn hỏng dần.', 'Meat spoils through reactions, and each has an energy hill to climb. The colder it is, the fewer particles get over, so the freezer keeps meat longer than the fridge. But that number is never 0, so the meat still spoils in time.'),
            explain: q('Ở ngăn đá, nước cũng đóng băng nên vi khuẩn không lớn lên được. Đó là lí do thứ hai.', 'In the freezer the water is ice too, so germs cannot grow. That is a second reason.')
          }
        ],
        mission: q('Rót sữa vào hai ly nhỏ, một ly để ngoài, một ly trong tủ lạnh. Cứ 4 giờ ngửi và ghi lại, đừng uống. Ly nào chua trước, sớm hơn mấy lần?', 'Pour milk into two small glasses, one on the table and one in the fridge. Smell and note every 4 hours; do not drink. Which sours first, and how many times sooner?')
      },
      review: {
        cards: [
          { id: 'c10rt-r1', front: q('Tốc độ trung bình tính thế nào?', 'How do you find the average rate?'), back: q('Phần thay đổi nồng độ chia cho thời gian.', 'The change in concentration divided by the time.') },
          { id: 'c10rt-r2', front: q('Năng lượng hoạt hoá là gì?', 'What is activation energy?'), back: q('Năng lượng tối thiểu để va chạm gây ra phản ứng.', 'The least energy a collision needs to cause a reaction.') },
          { id: 'c10rt-r3', front: q('Quy tắc Van’t Hoff nói gì?', 'What does Van’t Hoff’s rule say?'), back: q('Thêm 10 °C thì tốc độ thường tăng 2 đến 4 lần.', 'Each extra 10 °C usually makes the rate 2 to 4 times as fast.') },
          { id: 'c10rt-r4', front: q('Chất xúc tác thay đổi điều gì?', 'What does a catalyst change?'), back: q('Làm Eₐ nhỏ đi. ΔH không đổi.', 'It makes Eₐ smaller. ΔH stays the same.') },
          { id: 'c10rt-r5', front: q('Vì sao phản ứng chậm dần?', 'Why does a reaction slow down?'), back: q('Chất đầu vơi đi nên các hạt gặp nhau ít hơn.', 'Reactants run low, so particles meet less often.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

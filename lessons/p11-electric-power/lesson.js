/* Lesson: p11-electric-power — Năng lượng và công suất điện (Vật lí 11, Chương IV, Bài 25). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-electric-power/heat-lab'].model, D = M.draw;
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
  var box = M.box, pylon = M.pylon;
  function heater(x, y, col) { return path('M' + x + ',' + y + ' l8,-14 l16,28 l16,-28 l16,28 l16,-28 l16,28 l8,-14', col || '#dc2626', 6); }
  function bulb(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 12) + ',' + (y + 30) + ' v16 h24 v-16', INK, 4); }
  function fan(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="40" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + [[0, -30], [26, 15], [-26, 15]].map(function (d) { return '<path d="M' + x + ',' + y + ' Q' + (x + d[0] + d[1] * 0.6) + ',' + (y + d[1] - d[0] * 0.6) + ' ' + (x + d[0]) + ',' + (y + d[1]) + ' Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="2.5"/>'; }).join('') + dot(x, y, 6, INK); }

  var figHook = card(pylon(70, 122) + pylon(210, 122) + path('M10,62 H44 M96,62 Q140,80 184,62 M236,62 H270', '#b45309', 4) + big(326, 52, '500 kV', RED, 27) + big(326, 104, '220 V', BLUE, 27), 134);

  /* learning part 1 */
  var figWork = card('<circle cx="60" cy="34" r="24" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' + big(60, 43, 'q', INK, 27) + path('M96,34 H176 V96 H376', INK, 5) + go(206, 34, 206, 84, RED) + big(240, 66, 'U', RED, 28) + big(320, 66, 'q·U', INK, 28), 112);
  var figPower = card(box(24, 20, 150, 60, '#dbeafe') + big(99, 60, 'A = U·I·t', INK, 23) + go(188, 50, 232, 50, INK) + box(246, 20, 130, 60, '#fef9c3') + big(311, 60, 'P = U·I', INK, 26), 100);
  var figHeat = card(path('M20,60 H52 M156,60 H188', INK, 4) + heater(52, 60) + box(212, 10, 170, 42, '#fecaca') + big(297, 40, 'P = I²·R', INK, 24) + box(212, 64, 170, 42, '#fed7aa') + big(297, 94, 'P = U² : R', INK, 24), 118);

  /* learning part 2 */
  var figShare = card(box(24, 14, 352, 40, '#dcfce7') + big(200, 43, 'E·I', INK, 27) + box(24, 66, 246, 40, '#bfdbfe') + big(147, 95, 'I²·R', INK, 26) + box(280, 66, 96, 40, '#fecaca') + big(328, 95, 'I²·r', INK, 25), 118);
  var figEff = card(box(24, 18, 352, 40, '#e2e8f0') + '<rect x="25.5" y="19.5" width="262" height="37" rx="5" fill="#86efac"/>' + big(156, 47, 'U', INK, 27) + big(200, 98, 'H = U : E', INK, 28), 114);
  function hump() { var d = '', i, x; for (i = 0; i <= 60; i++) { x = i / 10; d += (i ? ' L' : 'M') + r1(60 + x * 40) + ',' + r1(134 - 4 * x / ((x + 1) * (x + 1)) * 104); } return d; }
  var figHump = card(path('M60,16 V134 H320', INK, 3) + path(hump(), '#2563eb', 5) + path('M100,134 V42', RED, 3) + dot(100, 30, 8, RED) + big(34, 36, 'P', INK, 26) + big(344, 142, 'R', INK, 26) + big(100, 168, 'R = r', RED, 25), 182);

  /* learning part 3 */
  var figLine = card(pylon(80, 116) + pylon(250, 116) + path('M14,56 H54 M106,56 Q165,76 224,56 M276,56 H320', '#dc2626', 6) + big(354, 40, 'I²·R', RED, 25), 130);
  var figStep = card(box(20, 14, 170, 40, '#dbeafe') + big(105, 43, 'U × 10', INK, 26) + box(210, 14, 170, 40, '#fef9c3') + big(295, 43, 'I : 10', INK, 26) + box(110, 70, 180, 42, '#dcfce7') + big(200, 100, 'I²·R : 100', GREEN, 25), 126);

  /* questions */
  var figC1 = card(path('M20,46 H70 M130,46 H190 M250,46 H380', INK, 4) + bulb(100, 46, '#fef08a') + bulb(220, 46, '#fef08a') + big(100, 122, '100 W', INK, 25) + big(220, 122, '25 W', INK, 25) + big(332, 122, '220 V', RED, 26), 136);
  var figC2 = card(path('M60,92 Q66,48 120,44 L160,20 H250 L290,46 Q340,48 340,92 Z', INK, 4) + '<circle cx="120" cy="94" r="20" fill="#475569"/><circle cx="286" cy="94" r="20" fill="#475569"/>' + big(203, 66, 'R = r ?', RED, 24), 124);
  var figP1 = card(fan(70, 54) + big(180, 40, '12 V', INK, 26) + big(180, 86, '4 Ω', INK, 26) + big(312, 64, '36 W ?', RED, 30), 108);
  var figP2 = card(fan(100, 54) + path('M160,20 L228,88 M228,20 L160,88', RED, 9) + big(306, 68, '?', RED, 40), 108);
  var figP3 = card(path('M14,56 H140 M244,56 H386', '#b45309', 7) + heater(140, 56) + go(40, 24, 96, 24, INK) + go(290, 24, 346, 24, INK), 96);
  var figP4 = card(box(20, 18, 190, 76, '#fff') + big(115, 48, '24 V', INK, 26) + big(115, 82, 'r = 2 Ω', '#b45309', 24) + path('M210,34 H262 M210,78 H262', INK, 4) + box(262, 22, 116, 68, '#fed7aa') + big(320, 65, '6 Ω', INK, 27), 110);
  var figP5 = card([['H', '12 V', '4 A'], ['K', '9 V', '8 A'], ['M', '24 V', '1 A'], ['N', '3 V', '12 A']].map(function (r, i) { var x = i % 2 ? 206 : 16, y = i > 1 ? 74 : 12; return box(x, y, 178, 50, '#fff') + big(x + 24, y + 34, r[0], RED, 25) + big(x + 78, y + 34, r[1], INK, 22) + big(x + 141, y + 34, r[2], INK, 22); }).join(''), 136);
  var figP6 = card(pylon(60, 108) + pylon(180, 108) + path('M10,48 H34 M86,48 Q120,64 154,48 M206,48 H234', '#dc2626', 5) + big(312, 44, '800 W', RED, 27) + big(312, 96, 'U × 10', INK, 27), 122);
  var figA1 = card(box(24, 20, 70, 76, '#e2e8f0') + path('M94,58 Q160,96 226,58', '#334155', 7) + box(226, 14, 54, 88, '#0f172a') + big(340, 46, '20 V', RED, 27) + big(340, 96, '5 V', BLUE, 27), 116);
  var figA2 = card(path('M10,86 H390', INK, 6) + path('M120,86 V112 M280,86 V112', '#64748b', 8) + [40, 170, 300].map(function (x) { return box(x, 40, 50, 30, '#fde68a') + box(x + 50, 50, 20, 20, '#93c5fd') + dot(x + 14, 76, 7, INK) + dot(x + 56, 76, 7, INK); }).join(''), 122);
  var figA3 = card(box(24, 24, 160, 60, '#fed7aa') + big(104, 64, 'U² : R', INK, 29) + box(216, 24, 160, 60, '#fecaca') + big(296, 64, 'I²·R', INK, 29), 108);
  var figSummary = card(big(80, 40, 'P = U·I', INK, 25) + big(208, 40, 'I²·R', RED, 25) + big(322, 40, 'U² : R', RED, 25) + big(110, 92, 'H = U : E', INK, 25) + pylon(300, 134), 144);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-electric-power',
    version: 1,
    minutes: 40,
    summary: q('Dòng điện qua dây nào cũng để lại nhiệt. Con tính được nhiệt ấy, biết nguồn giữ lại bao nhiêu, và hiểu vì sao đường dây đi xa phải dùng hàng trăm nghìn vôn.', 'Current leaves heat in every wire. You can work out that heat, see how much a source keeps, and understand why long lines use hundreds of thousands of volts.'),
    terms: [q('năng lượng điện', 'electrical energy'), q('công suất điện', 'electric power'), q('hiệu suất của nguồn', 'efficiency of a source'), q('hao phí', 'loss')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 11, Bài 25: Năng lượng và công suất điện', 'Grade 11 physics: electrical energy and power (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9OAglQe-49I' },
      { kind: 'video', lang: 'en', source: 'Khan Academy Physics', verified: '2026-12-27', title: q('Công suất điện (tiếng Anh)', 'Electric power'), url: 'https://www.youtube.com/watch?v=3zt7DWUiaDE' }
    ],
    steps: {
      hook: {
        scenario: q('Ổ cắm nhà con có 220 V. Vậy mà đường dây chạy dọc nước ta mang tới 500 kV, tức nửa triệu vôn, rồi phải hạ xuống trước khi vào nhà.', 'Your sockets have 220 V. Yet the lines along the country carry 500 kV, half a million volts, and this must be lowered before it reaches homes.'),
        prompt: q('Nâng lên cao như vậy để làm gì?', 'Why raise it that high?'),
        figure: { svg: figHook, alt: q('Đường dây 500 kV, trong nhà 220 V.', 'A 500 kV line; 220 V at home.') },
        options: [
          { text: q('Để điện chạy tới nơi nhanh hơn', 'So electricity arrives sooner') },
          { text: q('Để dây không bị sét đánh', 'So lightning does not strike the wires') },
          { text: q('Để đỡ mất điện dọc đường', 'So less is lost on the way') }
        ],
        answer: 2,
        reveal: q('Dây nào có dòng chạy qua cũng nóng lên, và nhiệt ấy bay mất. Muốn dây bớt nóng thì phải giảm dòng. Bài này cho con thấy tăng số vôn giúp giảm dòng ra sao.', 'Any wire with a current warms up, and that heat is gone. To keep it cooler you must cut the current. This lesson shows how more volts make that possible.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-electric-power/heat-lab',
        tasks: [
          { id: 'p11ep-t1', auto: true, text: q('Mở Dây nào nóng hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which gets hotter. Get 4 cases right on the first guess.') },
          { id: 'p11ep-t2', auto: true, text: q('Mở Đổi một thứ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change one thing. Get 4 cases right on the first guess.') },
          { id: 'p11ep-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao cùng hai dây ấy mà nối tiếp và song song lại cho kết quả ngược nhau?', 'Answer for yourself, then tick: why do series and parallel give opposite results for the same two wires?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ vôn và ampe ra oát', 'From volts and amperes to watts'),
            items: [
              { svg: figWork, alt: q('Điện tích q đi qua hiệu điện thế U bỏ lại q·U.', 'Charge q crossing a voltage U leaves q·U behind.'), text: q('Mỗi culông qua U vôn bỏ lại U jun. Trong t giây có I·t culông, nên **năng lượng điện** A = U·I·t.', 'Each coulomb crossing U volts leaves U joules. In t seconds I·t coulombs pass, so the **electrical energy** is A = U·I·t.') },
              { svg: figPower, alt: q('Chia A cho t được P = U·I.', 'Divide A by t to get P = U·I.'), text: q('**Công suất** là năng lượng mỗi giây: P = A : t = U·I.', '**Power** is energy per second: P = A : t = U·I.') },
              { svg: figHeat, alt: q('Với dây toả nhiệt: P = I²·R và P = U² : R.', 'For a heating wire: P = I²·R and P = U² : R.'), text: q('Với đồ chỉ toả nhiệt, thay U = I·R vào thì có P = I²·R, cũng bằng U² : R.', 'For things that only give heat, put in U = I·R and get P = I²·R, which is also U² : R.') }
            ]
          },
          { type: 'check', question: mc('p11ep-c1', 'predict',
            q('Hai bóng sợi đốt loại 110 V: một bóng 100 W, một bóng 25 W. Mắc nối tiếp hai bóng vào 220 V thì sao?', 'Two 110 V filament bulbs: one of 100 W, one of 25 W. Put them in series on 220 V. What happens?'),
            [
              [q('Cả hai sáng bình thường, mỗi bóng 110 V', 'Both glow normally, 110 V each'), q('Hai bóng cản như nhau thì mới chia đều.', 'They would share evenly only with equal resistance.')],
              [q('Bóng 25 W loé lên rồi cháy', 'The 25 W bulb flares and burns out'), q('Nó cản gấp bốn lần bóng kia, nên nhận 176 V.', 'It resists four times as much, so it gets 176 V.'), true],
              [q('Bóng 100 W cháy trước', 'The 100 W bulb burns out first'), q('Bóng nào cản nhiều hơn? Nó nhận phần vôn lớn hơn.', 'Which resists more? That one takes the larger share of volts.')],
              [q('Không bóng nào sáng', 'Neither one glows'), q('Mạch có kín không? Có dòng không?', 'Is the loop closed? Is there a current?')]
            ],
            q('Số oát trên vỏ chỉ đúng khi bóng nhận đúng số vôn ghi cạnh nó.', 'The watts on a bulb hold only at the volts printed next to them.'),
            { svg: figC1, alt: q('Bóng 100 W và 25 W nối tiếp vào 220 V.', 'A 100 W and a 25 W bulb in series on 220 V.') }) },
          {
            type: 'chain',
            title: q('Nguồn giữ lại bao nhiêu?', 'How much does the source keep?'),
            items: [
              { svg: figShare, alt: q('E·I chia thành I²·R và I²·r.', 'E·I splits into I²·R and I²·r.'), text: q('Nguồn làm ra công suất E·I. Phần I²·r nóng lên ngay trong nguồn, phần còn lại ra mạch ngoài.', 'The source makes a power E·I. The part I²·r warms the source itself; the rest goes to the circuit.') },
              { svg: figEff, alt: q('Phần có ích U trong cả E.', 'The useful part U out of all of E.'), text: q('Phần có ích chia cho tất cả là **hiệu suất**: H = U : E = R : (R + r).', 'The useful part over the whole is the **efficiency**: H = U : E = R : (R + r).') },
              { svg: figHump, alt: q('Công suất ra ngoài lớn nhất khi R = r.', 'Power to the circuit peaks at R = r.'), text: q('Công suất ra mạch ngoài lớn nhất khi R = r. Nhưng lúc ấy hiệu suất chỉ có 50%.', 'The power sent out is greatest when R = r. But then the efficiency is only 50%.') }
            ]
          },
          { type: 'check', question: mc('p11ep-c2', 'explain',
            q('Kĩ sư xe điện không chọn động cơ có R bằng r của pin, dù như vậy pin đưa ra công suất lớn nhất. Vì sao?', 'Engineers of electric cars avoid a motor whose R equals the battery’s r, though the battery would then give its greatest power. Why?'),
            [
              [q('Vì khi R bằng r thì dòng bằng 0', 'Because the current is 0 when R equals r'), q('Tính E : (R + r) xem có bằng 0 không.', 'Work out E : (R + r). Is it 0?')],
              [q('Vì khi đó động cơ sẽ quay ngược', 'Because the motor would run backwards'), q('Chiều dòng có đổi khi R đổi không?', 'Does the current turn round when R changes?')],
              [q('Vì pin tự đun nóng mình bằng nửa số điện', 'Because half the energy would just heat the battery'), q('Xe đi được nửa đường, còn pin thì nóng ran.', 'The car goes half as far, and the battery gets very hot.'), true],
              [q('Vì động cơ có R lớn thì nhẹ hơn', 'Because a motor with a large R is lighter'), q('R lớn hay nhỏ có cho biết nặng nhẹ không?', 'Does R tell you the weight?')]
            ],
            q('Ăng-ten thì khác: tín hiệu rất yếu nên người ta lại muốn lấy ra nhiều nhất, chịu mất một nửa.', 'Aerials are different: their signals are so weak that people want the greatest power out and accept losing half.'),
            { svg: figC2, alt: q('Ô tô điện với câu hỏi R = r.', 'An electric car with the question R = r.') }) },
          {
            type: 'chain',
            title: q('Đưa điện đi xa', 'Sending power far away'),
            items: [
              { svg: figLine, alt: q('Dây tải điện toả nhiệt I²·R.', 'A power line gives off heat I²·R.'), text: q('Dây dài hàng trăm kilômét nên cũng có R. Nhiệt mất trên dây là I²·R, theo bình phương của dòng.', 'A line hundreds of kilometres long has some R. The heat lost in it is I²·R, following the square of the current.') },
              { svg: figStep, alt: q('U tăng 10 lần, I giảm 10 lần, hao phí giảm 100 lần.', 'U up 10 times, I down 10 times, loss down 100 times.'), text: q('Vẫn gửi P = U·I như cũ: U tăng 10 lần thì I còn một phần mười, **hao phí** còn một phần trăm.', 'Send the same P = U·I: with U ten times larger, I is a tenth and the **loss** a hundredth.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('P = U·I dùng được cho mọi đồ điện ở đây. I²·R chỉ là phần thành nhiệt; quạt còn biến điện thành chuyển động.', 'P = U·I works for every device here. I²·R is only the heat part; a fan also turns electricity into motion.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('P = U·I; nhiệt I²·R = U² : R; H = U : E.', 'P = U·I; heat I²·R = U² : R; H = U : E.') },
        keyPoints: [
          { svg: figPower, alt: q('P = U·I.', 'P = U·I.'), text: q('P = U·I. Riêng phần nhiệt là I²·R.', 'P = U·I. The heat part is I²·R.') },
          { svg: figEff, alt: q('H = U : E.', 'H = U : E.'), text: q('Hiệu suất của nguồn là H = U : E.', 'The efficiency of a source is H = U : E.') },
          { svg: figStep, alt: q('U tăng, hao phí giảm.', 'More U, less loss.'), text: q('Tăng U để giảm I, dây đỡ mất nhiệt.', 'Raise U to cut I, and wires lose less.') }
        ],
        links: [
          { lesson: 'p11-emf', note: q('I·r là số vôn bị giữ lại. Nhân thêm I thì ra công suất bị giữ lại.', 'I·r is the volts kept inside. Times I, it is the power kept inside.') },
          { lesson: 'p9-electric-power', note: q('Lớp 9 con tính tiền điện. Giờ con biết nhiệt từ đâu ra.', 'In grade 9 you worked out the bill. Now you see where the heat comes from.') }
        ]
      },
      practice: {
        questions: [
          mc('p11ep-p1', 'find-error',
            q('Quạt một chiều 12 V chạy với dòng 0,5 A, dây quấn trong quạt có điện trở 4 Ω. Chi tính P = 12² : 4 = 36 W. Chi sai ở đâu?', 'A 12 V DC fan runs on 0.5 A, and its winding has a resistance of 4 Ω. Chi works out P = 12² : 4 = 36 W. Where is the mistake?'),
            [
              [q('Phải lấy 12 nhân 4', 'It should be 12 times 4'), q('Vôn nhân ôm có ra oát không?', 'Do volts times ohms give watts?')],
              [q('Dòng phải là 12 : 4 = 3 A mới đúng', 'The current should be 12 : 4 = 3 A'), q('Dòng thật đã đo được là 0,5 A. Tin số nào?', 'The real current was measured as 0.5 A. Which do you trust?')],
              [q('Quên nhân với thời gian chạy của quạt', 'The running time of the fan was left out'), q('Công suất là năng lượng của mỗi giây. Có cần nhân thêm giờ không?', 'Power is energy per second. Must you multiply by time?')],
              [q('Dùng công thức của bếp cho quạt', 'Using the formula for a stove on a fan'), q('Quạt chỉ nhận 12 × 0,5 = 6 W, phần lớn thành chuyển động.', 'The fan takes only 12 × 0.5 = 6 W, most of it for motion.'), true]
            ],
            q('Nhiệt trong dây quấn là 0,5² × 4 = 1 W. Còn 5 W đẩy cánh quạt.', 'The heat in the winding is 0.5² × 4 = 1 W. The other 5 W push the blades.'),
            { svg: figP1, alt: q('Quạt 12 V, dây quấn 4 Ω, Chi ghi 36 W.', 'A 12 V fan, 4 Ω winding, Chi wrote 36 W.') }),
          mc('p11ep-p2', 'what-if',
            q('Quạt đang cắm điện thì bị vải quấn vào, cánh đứng im. Dây quấn trong động cơ sẽ thế nào?', 'A fan is plugged in when cloth jams its blades and they stop. What happens to the winding of the motor?'),
            [
              [q('Nguội đi, vì quạt không làm việc nữa', 'It cools, as the fan does no work'), q('Dòng có ngừng chạy qua dây quấn không?', 'Has the current in the winding stopped?')],
              [q('Vẫn ấm như cũ, vì số vôn không đổi', 'As warm as before, as the volts are the same'), q('Phần điện đẩy cánh quạt trước đây giờ đi đâu?', 'Where does the energy that pushed the blades go now?')],
              [q('Nóng lên nhanh, có thể cháy', 'It heats up fast and may burn'), q('Mọi điện năng nhận vào giờ đều thành nhiệt, dòng lại lớn hơn.', 'All the energy taken in is now heat, and the current is larger too.'), true],
              [q('Phát điện ngược ra ổ cắm', 'It sends electricity back to the socket'), q('Muốn phát điện, cánh quạt phải thế nào?', 'To generate, what must the blades do?')]
            ],
            q('Quạt kẹt thì rút phích trước, gỡ vải sau. Mùi khét là dấu hiệu dây quấn đang quá nóng.', 'If a fan jams, unplug first and free it after. A burning smell means the winding is too hot.'),
            { svg: figP2, alt: q('Cánh quạt bị kẹt không quay được.', 'Fan blades are jammed.') }),
          mc('p11ep-p3', 'explain',
            q('Dây nung của bếp và dây nối tới ổ cắm nằm trên cùng một mạch nối tiếp. Dây nung đỏ rực, dây nối chỉ hơi ấm. Vì sao?', 'The coil of a stove and its power cord are in series in one circuit. The coil glows red while the cord is barely warm. Why?'),
            [
              [q('Dòng tới dây nung mạnh hơn', 'More current reaches the coil'), q('Trong mạch nối tiếp, dòng ở hai chỗ có khác nhau không?', 'In a series circuit, does the current differ from place to place?')],
              [q('Dây nung có điện trở lớn hơn nhiều', 'The coil has far more resistance'), q('Cùng một dòng, nên nhiệt chỉ tuỳ vào R.', 'Same current, so the heat depends on R alone.'), true],
              [q('Dây nối có vỏ nhựa giữ cho dây được mát', 'The cord has a plastic coat that keeps the wire cool'), q('Áo khoác làm con mát hơn hay ấm hơn?', 'Does a coat make you cooler or warmer?')],
              [q('Dây nung ở xa ổ cắm hơn', 'The coil is farther from the socket'), q('Trò chơi đã cho thấy đứng trước hay sau có quan trọng không?', 'Did the game show that first or last matters?')]
            ],
            q('Nếu dây nối quá mảnh, R của nó không còn nhỏ và chính nó cũng nóng. Nhiều vụ cháy bắt đầu như vậy.', 'If the cord is too thin, its R is no longer small and it heats too. Many fires start that way.'),
            { svg: figP3, alt: q('Dây nối, dây nung rồi lại dây nối, cùng một dòng.', 'Cord, coil and cord again, one current.') }),
          {
            id: 'p11ep-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nguồn có suất điện động 24 V, điện trở trong 2 Ω, nối với điện trở 6 Ω. Mạch ngoài nhận được công suất bao nhiêu oát?', 'A source with an emf of 24 V and an internal resistance of 2 Ω feeds a 6 Ω resistor. How many watts does the resistor receive?'),
            figure: { svg: figP4, alt: q('Nguồn 24 V, r = 2 Ω nối với 6 Ω.', 'A 24 V source, r = 2 Ω, joined to 6 Ω.') },
            answer: 54, tolerance: 0, unit: q('W', 'W'),
            commonErrors: [
              { value: 72, feedback: q('Đó là công suất của cả nguồn. Bớt phần nóng trong nguồn đi.', 'That is the whole power of the source. Take off the heat inside it.') },
              { value: 96, feedback: q('Con cho điện trở nhận đủ 24 V. Có thật vậy không?', 'You gave the resistor all 24 V. Does it get that?') }
            ],
            wrongFeedback: q('Tìm dòng của cả vòng trước.', 'Find the current of the loop first.'),
            hint: q('Có dòng rồi thì dùng I²·R với R bên ngoài.', 'With the current, use I²·R with the outside R.'),
            explain: q('Dòng là 24 : 8 = 3 A, nên P = 3² × 6 = 54 W. Hiệu suất là 6 : 8 = 75%, phần còn lại nóng trong nguồn.', 'The current is 24 : 8 = 3 A, so P = 3² × 6 = 54 W. The efficiency is 6 : 8 = 75%; the rest heats the source.')
          },
          {
            id: 'p11ep-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn máy chạy với số vôn và số ampe ghi trong hình. Xếp từ máy có công suất lớn nhất đến nhỏ nhất.', 'Four devices run at the volts and amperes shown. Order them from most power to least.'),
            figure: { svg: figP5, alt: q('H: 12 V, 4 A. K: 9 V, 8 A. M: 24 V, 1 A. N: 3 V, 12 A.', 'H: 12 V, 4 A. K: 9 V, 8 A. M: 24 V, 1 A. N: 3 V, 12 A.') },
            items: [
              { text: q('Máy K', 'Device K') },
              { text: q('Máy H', 'Device H') },
              { text: q('Máy N', 'Device N') },
              { text: q('Máy M', 'Device M') }
            ],
            wrongFeedback: q('Nhiều vôn nhất chưa chắc mạnh nhất. Xem cả ampe.', 'The most volts need not mean the most power. Look at the amperes too.'),
            hint: q('Nhân hai con số của từng máy.', 'Multiply the two numbers of each device.'),
            explain: q('Máy M nhiều vôn nhất mà yếu nhất, máy N nhiều ampe nhất cũng chỉ thứ ba. Phải có cả hai.', 'M has the most volts yet is weakest; N has the most amperes yet is third. Both numbers count.')
          },
          mc('p11ep-p6', 'compute',
            q('Một đường dây đang mất 800 W vì toả nhiệt. Người ta tăng số vôn lên 10 lần mà vẫn gửi công suất như cũ. Đường dây còn mất bao nhiêu?', 'A line loses 800 W as heat. The volts are made 10 times larger while the same power is sent. How much does the line lose now?'),
            [
              [q('8 W', '8 W'), q('Dòng còn một phần mười, bình phương lên là một phần trăm.', 'A tenth of the current, and squared, a hundredth.'), true],
              [q('80 W', '80 W'), q('Con mới chia 10 một lần. Nhiệt theo I hay theo I²?', 'You divided by 10 once. Does heat follow I or I²?')],
              [q('800 W', '800 W'), q('Công suất gửi đi như cũ, nhưng dòng có như cũ không?', 'The power sent is the same, but is the current?')],
              [q('8000 W', '8000 W'), q('Dòng trong dây mạnh lên hay yếu đi?', 'Does the current in the line grow or shrink?')]
            ],
            q('Đổi lại, dây phải treo cao và cách điện kĩ hơn. Người ta chọn số vôn sao cho cả hai chi phí cộng lại là ít nhất.', 'In return, the wires must hang higher with better insulation. The volts are chosen to make both costs together the least.'),
            { svg: figP6, alt: q('Đường dây mất 800 W, U tăng 10 lần.', 'A line losing 800 W, U ten times larger.') })
        ]
      },
      apply: {
        intro: q('Củ sạc điện thoại, xe chở gạo qua cầu: cùng một ý với đường dây 500 kV.', 'A phone charger, rice trucks on a bridge: the same idea as the 500 kV line.'),
        questions: [
          mc('p11ep-a1', 'real-world',
            q('Củ sạc nhanh có thể đổi từ 5 V lên 20 V. Với cùng một sợi cáp và cùng công suất, dùng 20 V lợi ở chỗ nào?', 'A fast charger can switch from 5 V to 20 V. With the same cable and the same power, what is gained at 20 V?'),
            [
              [q('Dòng nhỏ hơn nên cáp ít nóng', 'Less current, so the cable stays cooler'), q('Dòng còn một phần tư, nhiệt trên cáp còn một phần mười sáu.', 'A quarter of the current, a sixteenth of the heat.'), true],
              [q('Pin điện thoại chứa được nhiều điện hơn trước', 'The phone battery can hold more energy than before'), q('Củ sạc có làm pin to ra không?', 'Does a charger make the battery bigger?')],
              [q('Điện chạy trong cáp nhanh hơn', 'Electricity travels faster in the cable'), q('Dòng nhỏ đi thì electron trôi nhanh hay chậm hơn?', 'With less current, do electrons drift faster or slower?')],
              [q('Điện thoại tốn ít điện hơn khi gọi', 'The phone uses less energy for calls'), q('Lúc gọi, con có đang cắm sạc không?', 'Are you charging while you call?')]
            ],
            q('Mạch trong điện thoại hạ 20 V xuống mức pin cần. Đúng như trạm biến áp ở đầu xóm.', 'A circuit in the phone lowers 20 V to what the battery needs, just like the transformer in your street.'),
            { svg: figA1, alt: q('Củ sạc nối cáp với điện thoại, 20 V và 5 V.', 'A charger and phone joined by a cable, 20 V and 5 V.') }),
          mc('p11ep-a2', 'connect',
            q('Mỗi ngày phải chở một lượng gạo cố định qua cây cầu hẹp. Mỗi xe chở nhiều gạo hơn thì cần ít xe hơn, cầu bớt chen. “Lượng gạo trên mỗi xe” giống gì khi truyền điện?', 'A fixed amount of rice must cross a narrow bridge each day. With more rice per truck, fewer trucks are needed and the bridge is less crowded. What is “rice per truck” like in sending power?'),
            [
              [q('Dòng điện trong dây', 'The current in the wire'), q('Cái đó giống số xe qua cầu mỗi giờ.', 'That is like the trucks crossing each hour.')],
              [q('Điện trở của dây', 'The resistance of the wire'), q('Cái đó giống độ hẹp của cây cầu.', 'That is like how narrow the bridge is.')],
              [q('Công suất cần gửi đi', 'The power to be sent'), q('Cái đó giống tổng số gạo mỗi ngày.', 'That is like all the rice each day.')],
              [q('Số vôn của đường dây', 'How many volts are used'), q('Vôn là số jun trên mỗi culông.', 'Volts are joules on each coulomb.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe đông gấp đôi chưa chắc chậm gấp bốn, còn dòng gấp đôi thì nhiệt đúng gấp bốn.', 'The picture breaks at one point: twice the trucks need not mean four times the delay, but twice the current means exactly four times the heat.'),
            { svg: figA2, alt: q('Ba xe chở gạo đi qua một cây cầu.', 'Three rice trucks cross a bridge.') }),
          {
            id: 'p11ep-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con thắc mắc: “P = U² : R nói R nhỏ thì nóng. P = I²·R lại nói R lớn mới nóng. Vậy công thức nào sai?” Con gỡ rối thế nào?', 'A friend asks: “P = U² : R says a small R gets hot. P = I²·R says a large R does. So which is wrong?” How do you untangle this?'),
            figure: { svg: figA3, alt: q('Hai công thức U² : R và I²·R đặt cạnh nhau.', 'The formulas U² : R and I²·R side by side.') },
            points: [
              q('Cả hai đều đúng với đồ toả nhiệt.', 'Both are right for things that give heat.'),
              q('Mắc song song thì cùng U, nên R nhỏ nóng hơn.', 'In parallel U is shared, so a small R is hotter.'),
              q('Mắc nối tiếp thì cùng I, nên R lớn nóng hơn.', 'In series I is shared, so a large R is hotter.')
            ],
            model: q('Cả hai đều đúng, chỉ khác thứ được giữ như nhau. Mắc song song thì các dây cùng U, nên dây có R nhỏ nóng hơn. Mắc nối tiếp thì các dây cùng I, nên dây có R lớn nóng hơn.', 'Both are right; they differ in what is kept the same. In parallel the wires share U, so the one with small R is hotter. In series they share I, so the one with large R is hotter.'),
            explain: q('Trước khi so sánh bằng công thức, hãy hỏi: thứ gì đang bằng nhau?', 'Before comparing with a formula, ask: what is being kept equal?')
          }
        ],
        mission: q('Đọc nhãn củ sạc điện thoại ở nhà. Tìm các cặp vôn và ampe ở dòng “Output”, nhân từng cặp. Cặp nào cho nhiều oát nhất?', 'Read the label on a phone charger at home. Find the pairs of volts and amperes after “Output” and multiply each. Which pair gives the most watts?')
      },
      review: {
        cards: [
          { id: 'p11ep-r1', front: q('Công suất điện tính thế nào?', 'How do you find electric power?'), back: q('P = U·I. Riêng phần thành nhiệt là I²·R.', 'P = U·I. The part that turns to heat is I²·R.') },
          { id: 'p11ep-r2', front: q('Hai dây nối tiếp, dây nào nóng hơn?', 'Two wires in series: which is hotter?'), back: q('Dây có R lớn hơn, vì dòng qua cả hai như nhau.', 'The one with more R, as both carry the same current.') },
          { id: 'p11ep-r3', front: q('Hai dây song song, dây nào nóng hơn?', 'Two wires in parallel: which is hotter?'), back: q('Dây có R nhỏ hơn, vì cả hai cùng số vôn.', 'The one with less R, as both have the same volts.') },
          { id: 'p11ep-r4', front: q('Hiệu suất của nguồn là gì?', 'What is the efficiency of a source?'), back: q('H = U : E = R : (R + r).', 'H = U : E = R : (R + r).') },
          { id: 'p11ep-r5', front: q('Vì sao tải điện xa phải tăng số vôn?', 'Why raise the volts for long lines?'), back: q('Cùng công suất, U lớn thì I nhỏ, nhiệt mất I²·R giảm mạnh.', 'For the same power, more U means less I, and the loss I²·R falls sharply.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

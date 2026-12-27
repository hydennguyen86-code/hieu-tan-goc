/* Lesson: c11-equilibrium — Cân bằng hoá học (Hoá học 11, Chương 1, Bài 1). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-equilibrium/balance-lab'].model, D = M.draw;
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
  function two(x, y, v, e, fill, size) { return S.t(x, y, v, e, { size: size || 24, weight: 800, fill: fill || INK }); }
  var flask = M.flask, crowd = M.crowd, flame = M.flame;
  function tile(x, y, w, h, c) { return flask(x, y, w, h, c).replace('rx="16"', 'rx="8"'); }
  function axes(x0, y0, w, h) { return path('M' + x0 + ',' + (y0 - h) + ' V' + y0 + ' H' + (x0 + w), INK, 3); }
  /** Curve from ya to yb levelling off. */
  function level(x, ya, yb, w, col) { return path('M' + x + ',' + ya + ' Q' + (x + w * 0.22) + ',' + yb + ' ' + (x + w * 0.62) + ',' + yb + ' H' + (x + w), col, 5); }
  function tube(x, c, l) { return '<rect x="' + x + '" y="12" width="40" height="92" rx="18" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (l || ''); }

  var figHook = card(tube(50, '#f5e3d0') + go(112, 44, 166, 44, RED) + go(166, 76, 112, 76, BLUE) + tube(188, '#b45309') + big(300, 48, '60 °C', RED, 27) + big(300, 92, '0 °C', BLUE, 27), 116);

  /* learning part 1 */
  var figBoth = card(big(200, 44, 'N₂O₄ ⇌ 2NO₂', INK, 31) + go(110, 72, 290, 72, RED) + go(290, 98, 110, 98, BLUE), 114);
  var figRate = card(axes(46, 140, 230, 122) + level(48, 28, 92, 220, '#dc2626') + level(48, 138, 92, 220, '#2563eb') + big(24, 34, 'v', INK, 27) + big(262, 166, 't', INK, 27) + lab(334, 34, 'thuận', 'forward', RED) + lab(334, 92, 'nghịch', 'backward', BLUE), 180);
  var figConc = card(axes(46, 140, 230, 122) + level(48, 28, 106, 220, '#dc2626') + level(48, 138, 52, 220, '#2563eb') + big(24, 34, 'C', INK, 27) + big(298, 148, 't', INK, 27) + big(306, 60, 'B', BLUE, 27) + big(306, 114, 'A', RED, 27), 160);

  /* learning part 2 */
  var figK = card(big(200, 38, 'aA + bB ⇌ cC + dD', INK, 27) + big(86, 104, 'K =', INK, 30) + big(220, 88, '[C]ᶜ·[D]ᵈ', INK, 27) + path('M134,100 H306', INK, 3.5) + big(220, 130, '[A]ᵃ·[B]ᵇ', INK, 27), 146);
  var figSize = card(flask(14, 12, 176, 124) + crowd(37, 26, 3, 27).replace(/r="8.5"/g, 'r="7"') + flask(210, 12, 176, 124) + crowd(233, 26, 27, 3).replace(/r="8.5"/g, 'r="7"') + big(102, 168, 'K = 9', BLUE, 26) + two(298, 164, 'K ≈ 0,1', 'K ≈ 0.1', RED, 25), 206);
  var figTemp = card(flame(70, 78) + go(104, 52, 160, 52, INK) + tile(176, 26, 90, 54, '#fef9c3') + big(221, 63, 'K', INK, 32) + go(284, 52, 334, 52, RED) + big(362, 64, '?', RED, 34), 102);

  /* learning part 3 */
  var figLe = card(path('M60,96 L340,60', INK, 7) + '<path d="M200,82 L176,122 H224 Z" fill="#64748b"/>' + '<rect x="290" y="28" width="38" height="32" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + go(309, 0, 309, 22, RED) + go(270, 104, 222, 60, GREEN), 130);
  var figPush = card(tile(14, 14, 116, 44, '#fee2e2') + big(72, 45, '+ A', RED, 27) + go(146, 36, 206, 36, GREEN) + tile(222, 14, 60, 44, '#dbeafe') + big(252, 45, 'B', BLUE, 27) + tile(14, 72, 116, 44, '#e2e8f0') + big(72, 102, 'P', INK, 27) + go(146, 94, 206, 94, GREEN) + dot(236, 94, 8, '#64748b') + dot(262, 94, 8, '#64748b') + flame(334, 104), 128);

  /* questions */
  var figC1 = card(flask(20, 14, 170, 94) + big(105, 50, 'H₂ + I₂', INK, 27) + big(105, 92, '2HI', INK, 27) + '<circle cx="290" cy="58" r="34" fill="#a855f7" stroke="' + INK + '" stroke-width="3"/>' + big(290, 69, 'I', '#ffffff', 32), 122);
  var figC2 = card(tile(16, 24, 82, 56, '#dbeafe') + big(57, 61, '5 N₂', INK, 25) + tile(107, 24, 92, 56, '#f1f5f9') + big(153, 61, '15 H₂', INK, 22) + go(208, 52, 256, 52, INK) + big(328, 62, '10 NH₃ ?', RED, 25), 104);
  var figP1 = card(tile(24, 24, 352, 62, '#fff') + big(200, 66, '[A] = [B] ?', RED, 34), 110);
  var figP2 = card(flask(24, 14, 150, 92) + big(99, 50, 'N₂, H₂', INK, 26) + big(99, 90, 'NH₃', BLUE, 26) + go(188, 62, 246, 62, BLUE) + tile(262, 30, 116, 62, '#bfdbfe') + big(320, 70, 'NH₃', INK, 28), 120);
  var figP3 = card(flame(60, 92) + big(172, 80, '450 °C', RED, 27) + go(232, 66, 278, 66, INK) + big(334, 78, 'NH₃', INK, 31), 118);
  var figP4 = card(big(200, 38, 'H₂ + I₂ ⇌ 2HI', INK, 29) + [['0,2', '0.2', 80], ['0,2', '0.2', 170], ['1,4', '1.4', 290]].map(function (r) { return tile(r[2] - 38, 56, 76, 74, '#fef9c3') + two(r[2], 88, r[0], r[1], INK, 26); }).join(''), 142);
  var figP5 = card([['H', 2, 8], ['L', 5, 5], ['M', 1, 9], ['N', 8, 2]].map(function (r, i) { var x = i % 2 ? 206 : 14, y = i > 1 ? 74 : 12; return tile(x, y, 180, 50, '#fff') + big(x + 24, y + 34, r[0], INK, 25) + big(x + 76, y + 34, 'A: ' + r[1], RED, 22) + big(x + 144, y + 34, 'B: ' + r[2], BLUE, 22); }).join(''), 136);
  var figP6 = card(big(200, 40, 'N₂O₄ ⇌ 2NO₂', INK, 30) + tile(48, 56, 130, 70, '#fff') + two(113, 86, 'còn 0,6', '0.6 left', INK, 23) + tile(230, 60, 110, 62, '#fed7aa') + big(285, 102, '?', RED, 34), 136);
  var figA1 = card('<path d="M66,20 V40 Q34,58 34,82 V130 H146 V82 Q146,58 114,40 V20 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/><rect x="60" y="8" width="60" height="16" rx="4" fill="#dc2626" stroke="' + INK + '" stroke-width="2.5"/>' + [[60, 112], [90, 96], [120, 114], [80, 74]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>'; }).join('') + go(210, 104, 210, 34, RED) + go(260, 34, 260, 104, BLUE) + big(328, 80, 'CO₂', INK, 30), 142);
  var figA2 = card(tile(116, 14, 168, 92, '#bae6fd') + big(200, 74, '80', INK, 40) + go(28, 60, 104, 60, GREEN) + go(296, 60, 372, 60, RED) + big(62, 40, '10', GREEN, 27) + big(334, 40, '10', RED, 27), 120);
  var figA3 = card(big(200, 40, 'Hb + O₂ ⇌ HbO₂', INK, 30) + '<path d="M40,130 L130,62 L176,96 L220,70 L300,130 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + big(346, 100, 'O₂ ?', RED, 26), 142);
  var figSummary = card(big(200, 40, 'v → = v ←', INK, 30) + big(110, 92, 'K', INK, 30) + flame(156, 108) + go(214, 82, 270, 82, GREEN) + go(350, 82, 294, 82, RED), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-equilibrium',
    version: 1,
    minutes: 40,
    summary: q('Nhiều phản ứng chạy được cả hai chiều. Con xem khi nào hai chiều ngang nhau, và làm gì để nghiêng cán cân về phía mình cần.', 'Many reactions run both ways. See when the two ways match, and how to tip the balance the way you want.'),
    terms: [q('phản ứng thuận nghịch', 'reversible reaction'), q('cân bằng hoá học', 'chemical equilibrium'), q('hằng số cân bằng', 'equilibrium constant'), q('nguyên lí Le Chatelier', 'Le Chatelier’s principle')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lâm 1E', verified: '2026-12-27', title: q('Hoá học 11, Bài 1: Khái niệm về cân bằng hoá học', 'Grade 11 chemistry: chemical equilibrium (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NT_FGqx22oE' },
      { kind: 'video', lang: 'en', source: 'Mr Wells', verified: '2026-12-27', title: q('Cân bằng động và nguyên lí Le Chatelier (tiếng Anh)', 'Le Chatelier’s principle and dynamic equilibrium'), url: 'https://www.youtube.com/watch?v=XF3QdLbxjV0' }
    ],
    steps: {
      hook: {
        scenario: q('Một ống thuỷ tinh hàn kín chứa khí màu nâu. Nhúng nước đá, khí gần như trong suốt. Nhúng nước nóng, nâu trở lại. Làm trăm lần vẫn thế.', 'A sealed glass tube holds a brown gas. In iced water it turns almost clear. In hot water the brown is back. It works a hundred times over.'),
        prompt: q('Màu nâu đã đi đâu?', 'Where did the brown go?'),
        figure: { svg: figHook, alt: q('Ống nhạt màu ở 0 °C, nâu đậm ở 60 °C.', 'The tube is pale at 0 °C and dark brown at 60 °C.') },
        options: [
          { text: q('Khí nâu bám hết vào thành ống', 'The brown gas stuck to the glass') },
          { text: q('Khí nâu co lại nên mắt không thấy', 'The brown gas shrank out of sight') },
          { text: q('Khí nâu hoá thành một khí khác', 'The brown gas became another gas') }
        ],
        answer: 2,
        reveal: q('Hai phân tử NO₂ màu nâu ghép thành một phân tử N₂O₄ không màu. Nóng lên, chúng lại tách ra. Phản ứng này đi được cả hai chiều, và chiều nào thắng còn tuỳ vào con làm gì với cái ống.', 'Two brown NO₂ molecules join into one colourless N₂O₄. Warm it and they split again. This reaction can go both ways, and which way wins depends on what you do to the tube.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-equilibrium/balance-lab',
        tasks: [
          { id: 'c11eq-t1', auto: true, text: q('Mở Chiều nào mạnh hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way wins. Get 4 cases right on the first guess.') },
          { id: 'c11eq-t2', auto: true, text: q('Mở Đẩy cân bằng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Push the balance. Get 4 cases right on the first guess.') },
          { id: 'c11eq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi số phân tử A và B đứng yên, trong bình có còn gì xảy ra không?', 'Answer for yourself, then tick: when the numbers of A and B stay still, is anything still going on?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đi rồi lại về', 'There and back'),
            items: [
              { svg: figBoth, alt: q('N₂O₄ thành NO₂ và ngược lại.', 'N₂O₄ becomes NO₂ and back.'), text: q('**Phản ứng thuận nghịch** chạy cả hai chiều trong cùng điều kiện. Ta viết ⇌ thay cho mũi tên một chiều.', 'A **reversible reaction** runs both ways under the same conditions. We write ⇌ instead of a one-way arrow.') },
              { svg: figRate, alt: q('Tốc độ thuận giảm, tốc độ nghịch tăng tới khi gặp nhau.', 'The forward rate falls and the backward rate rises until they meet.'), text: q('Chất đầu vơi đi nên chiều thuận chậm dần. Sản phẩm nhiều lên nên chiều nghịch nhanh dần. Hai tốc độ gặp nhau.', 'Starting materials run low, so forward slows. Products build up, so backward speeds up. The two rates meet.') },
              { svg: figConc, alt: q('Nồng độ A và B đứng yên ở hai mức khác nhau.', 'A and B settle at two different levels.'), text: q('Lúc ấy là **cân bằng hoá học**: các nồng độ đứng yên, dù cả hai chiều vẫn chạy.', 'That is **chemical equilibrium**: the concentrations stay still though both ways keep running.') }
            ]
          },
          { type: 'check', question: mc('c11eq-c1', 'predict',
            q('Bình đang cân bằng: H₂ + I₂ ⇌ 2HI. Người ta đổi một ít I₂ lấy đúng chừng ấy I₂ phóng xạ. Vài giờ sau, tìm thấy iodine phóng xạ ở đâu?', 'A flask is at equilibrium: H₂ + I₂ ⇌ 2HI. Some I₂ is swapped for the same amount of radioactive I₂. Hours later, where is the radioactive iodine?'),
            [
              [q('Chỉ trong I₂, vì phản ứng đã ngừng', 'Only in I₂, as the reaction has stopped'), q('Nồng độ đứng yên có chắc là phân tử cũng đứng yên không?', 'If concentrations stay still, must the molecules do so too?')],
              [q('Trong cả I₂ lẫn HI', 'In both I₂ and HI'), q('Hai chiều vẫn chạy nên các nguyên tử cứ đổi chỗ.', 'Both ways keep running, so the atoms keep trading places.'), true],
              [q('Chỉ trong HI', 'Only in HI'), q('HI có phân huỷ trở lại không?', 'Does HI break up again?')],
              [q('Không còn ở đâu, chúng đã biến mất', 'Nowhere; it has vanished'), q('Bình kín. Nguyên tử đi đâu được?', 'The flask is sealed. Where could atoms go?')]
            ],
            q('Thí nghiệm kiểu này cho người ta bằng chứng rằng bên trong một bình trông đứng yên vẫn rất bận rộn.', 'Experiments like this are the evidence that a flask which looks still is busy inside.'),
            { svg: figC1, alt: q('Bình có H₂, I₂, HI và một nguyên tử iodine đánh dấu.', 'A flask of H₂, I₂ and HI, and one marked iodine atom.') }) },
          {
            type: 'chain',
            title: q('Một con số cho cân bằng', 'A number for the balance'),
            items: [
              { svg: figK, alt: q('K bằng tích sản phẩm chia tích chất đầu.', 'K is products over starting materials.'), text: q('**Hằng số cân bằng** K: nhân nồng độ các sản phẩm, chia cho các chất đầu. Hệ số trong phương trình thành số mũ.', 'The **equilibrium constant** K: multiply the product concentrations, divide by the starting ones. Coefficients become powers.') },
              { svg: figSize, alt: q('K lớn thì nhiều B, K nhỏ thì nhiều A.', 'Large K means much B; small K means much A.'), text: q('K lớn: lúc cân bằng phần lớn đã thành sản phẩm. K nhỏ: phần lớn vẫn là chất đầu.', 'Large K: at equilibrium most has become product. Small K: most is still starting material.') },
              { svg: figTemp, alt: q('Đun nóng thì K đổi.', 'Heating changes K.'), text: q('Thêm chất hay nén bình thì K vẫn vậy. Chỉ đổi nhiệt độ mới làm K đổi.', 'Adding a substance or squeezing leaves K as it is. Only a change of temperature changes K.') }
            ]
          },
          { type: 'check', question: mc('c11eq-c2', 'explain',
            q('Cho 5 mol N₂ và 15 mol H₂ vào bình kín, chờ bao lâu cũng không thu được đủ 10 mol NH₃. Vì sao?', 'Put 5 mol of N₂ and 15 mol of H₂ in a sealed flask. However long you wait, you never get the full 10 mol of NH₃. Why?'),
            [
              [q('Vì chờ như vậy vẫn chưa đủ lâu', 'Because that is still not long enough'), q('Đề nói chờ bao lâu cũng vậy. Điều gì chặn lại?', 'It says however long. What holds it back?')],
              [q('Vì một phần khí tự mất đi trong bình', 'Because some gas is lost inside the flask'), q('Bình kín thì khối lượng có mất không?', 'Can mass be lost from a sealed flask?')],
              [q('Vì NH₃ sinh ra lại tách thành N₂ và H₂', 'Because NH₃ keeps splitting into N₂ and H₂'), q('Càng nhiều NH₃ thì chiều tách càng nhanh, tới khi bằng chiều ghép.', 'The more NH₃, the faster it splits, until that matches the joining.'), true],
              [q('Vì N₂ là khí trơ, không phản ứng với H₂', 'Because N₂ is inert and never reacts with H₂'), q('Vậy NH₃ thu được từ đâu ra?', 'Then where does the NH₃ you do get come from?')]
            ],
            q('Với phản ứng thuận nghịch, hiệu suất không bao giờ tới 100% nếu cứ để yên trong bình kín.', 'A reversible reaction left alone in a sealed flask never reaches a yield of 100%.'),
            { svg: figC2, alt: q('5 N₂ và 15 H₂ có cho đủ 10 NH₃ không?', 'Do 5 N₂ and 15 H₂ give the full 10 NH₃?') }) },
          {
            type: 'chain',
            title: q('Đẩy thì nó đẩy lại', 'Push it and it pushes back'),
            items: [
              { svg: figLe, alt: q('Đặt thêm vật nặng lên một đầu, cân bằng chống lại.', 'Extra weight on one end; the balance works against it.'), text: q('**Nguyên lí Le Chatelier**: đổi một điều kiện thì cân bằng dịch về phía làm giảm sự thay đổi đó.', '**Le Chatelier’s principle**: change a condition and the balance shifts so as to reduce that change.') },
              { svg: figPush, alt: q('Thêm A thì tạo B; tăng áp suất thì về phía ít khí.', 'More A makes B; more pressure favours fewer gas molecules.'), text: q('Thêm chất nào, chất đó bị tiêu bớt. Tăng áp suất, về phía ít phân tử khí. Đun nóng, về phía thu nhiệt.', 'Add a substance and some is used up. Raise the pressure: towards fewer gas molecules. Heat it: towards the side taking in heat.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Nguyên lí này cho biết dịch về phía nào, không cho biết nhanh hay chậm. Muốn tới nhanh hơn thì dùng xúc tác.', 'The principle tells you which way, not how fast. To get there sooner, use a catalyst.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai tốc độ bằng nhau; K đổi theo nhiệt độ; cân bằng dịch được hai phía.', 'Equal rates; K changes with temperature; the balance can shift either way.') },
        keyPoints: [
          { svg: figRate, alt: q('Hai tốc độ gặp nhau.', 'The two rates meet.'), text: q('Cân bằng: hai chiều cùng tốc độ, vẫn chạy.', 'Equilibrium: both ways at one rate, still running.') },
          { svg: figK, alt: q('Biểu thức của K.', 'The expression for K.'), text: q('K là sản phẩm chia chất đầu, có số mũ.', 'K is products over starters, with powers.') },
          { svg: figPush, alt: q('Tác động và chiều dịch.', 'Disturbance and shift.'), text: q('Bị đẩy phía nào, cân bằng dịch để đỡ bớt.', 'Push it, and it shifts to ease the push.') }
        ],
        links: [
          { lesson: 'c10-rate', note: q('Ở lớp 10 con xem một chiều nhanh hay chậm. Ở đây hai chiều chạy cùng lúc.', 'In grade 10 you timed one direction. Here two run at once.') },
          { lesson: 'c10-enthalpy', note: q('Dấu của ΔH cho biết đun nóng thì dịch về đâu.', 'The sign of ΔH tells you where heating shifts it.') }
        ]
      },
      practice: {
        questions: [
          mc('c11eq-p1', 'find-error',
            q('Dũng viết vào vở: “Với A ⇌ B, lúc cân bằng thì nồng độ A bằng nồng độ B.” Dũng nhầm ở đâu?', 'Dung writes: “For A ⇌ B, at equilibrium the concentration of A equals that of B.” Where is the mix-up?'),
            [
              [q('Lúc cân bằng thì A đã hết sạch', 'At equilibrium A is all gone'), q('Hết A thì chiều thuận còn gì để chạy?', 'With no A, what would the forward way run on?')],
              [q('Lúc cân bằng thì phản ứng đã dừng', 'At equilibrium the reaction has stopped'), q('Nhớ lại iodine phóng xạ đã đi những đâu.', 'Remember where the radioactive iodine went.')],
              [q('Nồng độ B phải luôn lớn hơn nồng độ A', 'B must always be more concentrated than A'), q('Nếu K nhỏ hơn 1 thì sao?', 'What if K is below 1?')],
              [q('Cái bằng nhau là tốc độ, không phải nồng độ', 'It is the rates that match, not the amounts'), q('Nồng độ chỉ đứng yên, ở mức nào thì tuỳ K.', 'Concentrations only stay still; at what level depends on K.'), true]
            ],
            q('A bằng B chỉ xảy ra khi K đúng bằng 1, một trường hợp hiếm.', 'A equals B only when K happens to be exactly 1, which is rare.'),
            { svg: figP1, alt: q('Dòng ghi: [A] = [B]?', 'The note: [A] = [B]?') }),
          mc('c11eq-p2', 'what-if',
            q('Trong nhà máy phân đạm, NH₃ được làm lạnh cho hoá lỏng rồi rút ra liên tục. Phần khí còn lại sẽ thế nào?', 'In a fertiliser plant, NH₃ is cooled to a liquid and drawn off all the time. What happens in the gas that remains?'),
            [
              [q('Đứng yên, vì đã cân bằng rồi', 'Nothing, as it is already at equilibrium'), q('Rút bớt một chất thì cân bằng cũ còn không?', 'Take one substance away: does the old balance hold?')],
              [q('NH₃ tách ra nhanh hơn trước', 'NH₃ splits up faster than before'), q('NH₃ ít đi thì chiều tách mạnh lên hay yếu đi?', 'With less NH₃, does splitting get stronger or weaker?')],
              [q('N₂ và H₂ ghép tiếp để bù vào', 'N₂ and H₂ go on joining to make up for it'), q('Lấy ra bao nhiêu, cân bằng lại dịch để tạo thêm.', 'Whatever you take, the balance shifts to make more.'), true],
              [q('K tăng lên vì NH₃ đã bị lấy bớt đi', 'K goes up because NH₃ has been taken away'), q('Chỉ điều gì mới làm K thay đổi?', 'What is the only thing that changes K?')]
            ],
            q('Khí còn lại được bơm quay vòng. Nhờ vậy gần hết N₂ và H₂ cuối cùng đều thành phân đạm.', 'The leftover gas is pumped round again. That way nearly all the N₂ and H₂ ends up as fertiliser.'),
            { svg: figP2, alt: q('NH₃ được rút khỏi bình chứa N₂, H₂.', 'NH₃ is drawn off from a vessel of N₂ and H₂.') }),
          mc('c11eq-p3', 'explain',
            q('Phản ứng tạo NH₃ toả nhiệt nên càng nguội càng được nhiều NH₃. Vậy mà nhà máy vẫn chạy ở khoảng 450 °C. Vì sao?', 'Making NH₃ gives out heat, so cooler means more NH₃. Yet plants run at about 450 °C. Why?'),
            [
              [q('Vì ở nóng thì K của phản ứng này lớn hơn', 'Because K for this reaction is larger when hot'), q('Phản ứng toả nhiệt mà đun nóng thì dịch về đâu?', 'Heat a reaction that gives out heat: which way does it shift?')],
              [q('Vì nguội thì phản ứng chậm quá', 'Because it is far too slow when cool'), q('Được nhiều nhưng phải chờ hàng năm thì cũng vô ích.', 'A high yield is no use if it takes years.'), true],
              [q('Vì đun nóng thì rẻ hơn là để nguội', 'Because heating costs less than staying cool'), q('Giữ lò 450 °C có tốn nhiên liệu không?', 'Does keeping a furnace at 450 °C use fuel?')],
              [q('Vì NH₃ chỉ bền khi nóng', 'Because NH₃ lasts only when hot'), q('Chai NH₃ trong phòng thí nghiệm để ở nhiệt độ nào?', 'At what temperature does the lab keep its NH₃?')]
            ],
            q('Chừng 450 °C là mức thoả hiệp. Phần thiệt về lượng được bù bằng áp suất cao, xúc tác và cho khí quay vòng.', 'About 450 °C is a compromise. The lost yield is won back with high pressure, a catalyst and recycling.'),
            { svg: figP3, alt: q('Lò 450 °C tạo ra NH₃.', 'A furnace at 450 °C makes NH₃.') }),
          {
            id: 'c11eq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Với H₂ + I₂ ⇌ 2HI, lúc cân bằng có [H₂] = 0,2 M, [I₂] = 0,2 M, [HI] = 1,4 M. Hằng số cân bằng K bằng bao nhiêu?', 'For H₂ + I₂ ⇌ 2HI at equilibrium, [H₂] = 0.2 M, [I₂] = 0.2 M and [HI] = 1.4 M. What is the equilibrium constant K?'),
            figure: { svg: figP4, alt: q('Ba nồng độ 0,2; 0,2 và 1,4 dưới phương trình.', 'Three concentrations 0.2, 0.2 and 1.4 under the equation.') },
            answer: 49, tolerance: 0,
            commonErrors: [
              { value: 35, feedback: q('Trước HI có số 2. Số ấy phải đi đâu trong K?', 'There is a 2 before HI. Where must it go in K?') },
              { value: 7, feedback: q('Dưới mẫu có hai chất, con mới chia cho một.', 'There are two substances below; you divided by one.') }
            ],
            wrongFeedback: q('Viết biểu thức của K trước, rồi mới thay số.', 'Write the expression for K first, then put in the numbers.'),
            hint: q('Tử là [HI] bình phương, mẫu là [H₂] nhân [I₂].', '[HI] squared on top, [H₂] times [I₂] below.'),
            explain: q('1,4² = 1,96 và 0,2 × 0,2 = 0,04, nên K = 1,96 : 0,04 = 49. Lớn hơn 1 nhiều: phần lớn đã thành HI.', '1.4² = 1.96 and 0.2 × 0.2 = 0.04, so K = 1.96 : 0.04 = 49. Well above 1: most has become HI.')
          },
          {
            id: 'c11eq-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn phản ứng khác nhau, đều dạng A ⇌ B, đã cân bằng. Hình ghi số mol trong bình 1 lít. Xếp theo K từ lớn nhất đến nhỏ nhất.', 'Four different reactions of the form A ⇌ B are at equilibrium. The figure gives moles in a 1 litre flask. Order them by K, largest first.'),
            figure: { svg: figP5, alt: q('H: A 2, B 8. L: A 5, B 5. M: A 1, B 9. N: A 8, B 2.', 'H: A 2, B 8. L: A 5, B 5. M: A 1, B 9. N: A 8, B 2.') },
            items: [
              { text: q('Phản ứng M', 'Reaction M') },
              { text: q('Phản ứng H', 'Reaction H') },
              { text: q('Phản ứng L', 'Reaction L') },
              { text: q('Phản ứng N', 'Reaction N') }
            ],
            wrongFeedback: q('K lớn nghĩa là B nhiều so với A.', 'A large K means much B compared with A.'),
            hint: q('Ở đây K chỉ là B chia cho A.', 'Here K is just B over A.'),
            explain: q('Các K lần lượt là 9, 4, 1 và một phần tư. Bình nào cũng 10 mol, chỉ khác chỗ dừng.', 'The K values are 9, 4, 1 and a quarter. Every flask holds 10 mol; only the resting point differs.')
          },
          mc('c11eq-p6', 'compute',
            q('Cho 1 mol N₂O₄ vào bình kín. Khi N₂O₄ ⇌ 2NO₂ cân bằng, còn lại 0,6 mol N₂O₄. Trong bình có bao nhiêu mol NO₂?', 'Put 1 mol of N₂O₄ in a sealed flask. When N₂O₄ ⇌ 2NO₂ reaches equilibrium, 0.6 mol of N₂O₄ is left. How many moles of NO₂ are there?'),
            [
              [q('0,8 mol', '0.8 mol'), q('Mất 0,4 mol N₂O₄, mỗi mol cho 2 mol NO₂.', 'It lost 0.4 mol of N₂O₄, and each mole gives 2 of NO₂.'), true],
              [q('0,4 mol', '0.4 mol'), q('Đó là lượng N₂O₄ đã tách. Mỗi phân tử tách ra mấy phân tử?', 'That is the N₂O₄ that split. How many does each one give?')],
              [q('0,6 mol', '0.6 mol'), q('Đó là lượng N₂O₄ còn lại.', 'That is the N₂O₄ left.')],
              [q('2 mol', '2 mol'), q('Đó là khi tách hết. Ở đây vẫn còn N₂O₄.', 'That is if all of it split. Some N₂O₄ remains here.')]
            ],
            q('Tổng số mol khí tăng từ 1 lên 1,4. Vì thế nén bình lại thì cân bằng dịch về phía N₂O₄.', 'The gas grows from 1 to 1.4 mol. That is why squeezing the flask shifts it back towards N₂O₄.'),
            { svg: figP6, alt: q('Còn 0,6 mol N₂O₄; NO₂ chưa biết.', '0.6 mol of N₂O₄ left; NO₂ unknown.') })
        ]
      },
      apply: {
        intro: q('Chai nước ngọt, hồ bơi, đỉnh núi cao: chỗ nào cũng có hai chiều đi và về.', 'A fizzy drink, a pool, a high peak: each has a way there and a way back.'),
        questions: [
          mc('c11eq-a1', 'real-world',
            q('Mở chai nước ngọt, bọt sủi mãi. Vặn chặt nắp lại, một lúc sau bọt ngừng dù trong nước vẫn còn nhiều gas. Vì sao?', 'Open a fizzy drink and it keeps bubbling. Screw the cap back on, and soon the bubbles stop though plenty of gas is still in the drink. Why?'),
            [
              [q('Khí thoát ra và khí tan vào đã ngang nhau', 'Gas leaving and gas dissolving now match'), q('Khí dồn dưới nắp nên chiều tan vào mạnh dần lên.', 'Gas gathers under the cap, so dissolving grows stronger.'), true],
              [q('Nắp chai đè mặt nước nên bọt không lên được', 'The cap presses on the liquid, so bubbles cannot rise'), q('Giữa nắp và mặt nước có gì?', 'What lies between the cap and the liquid?')],
              [q('Đậy nắp thì nước trong chai lạnh đi', 'With the cap on, the drink cools down'), q('Chai để ngoài bàn, nắp có làm lạnh được không?', 'On a table, can a cap cool anything?')],
              [q('Khí CO₂ đã đổi thành khí khác', 'The CO₂ has turned into another gas'), q('Mở nắp lần nữa thì sao? Lại sủi khí gì?', 'Open it again. What gas bubbles out?')]
            ],
            q('Mở nắp thì khí bay mất, chiều tan vào không bao giờ đuổi kịp. Vì vậy chai mở lâu sẽ hết gas.', 'With the cap off the gas escapes and dissolving never catches up. That is why an open bottle goes flat.'),
            { svg: figA1, alt: q('Chai nước ngọt đậy nắp, CO₂ đi ra và đi vào.', 'A capped bottle with CO₂ leaving and entering.') }),
          mc('c11eq-a2', 'connect',
            q('Hồ bơi có 80 người. Mỗi phút 10 người xuống hồ, 10 người lên bờ, nên lúc nào đếm cũng thấy 80. Con số 80 đứng yên ấy giống gì trong bình phản ứng?', 'A pool holds 80 people. Each minute 10 get in and 10 get out, so you always count 80. What in the flask is that steady 80 like?'),
            [
              [q('Tốc độ của chiều thuận', 'The rate of the forward way'), q('Cái đó giống 10 người xuống mỗi phút.', 'That is like the 10 getting in each minute.')],
              [q('Chất xúc tác', 'A catalyst'), q('Cái đó giống có thêm bậc thang cho cả hai chiều.', 'That is like extra ladders for both ways.')],
              [q('Tốc độ của chiều nghịch', 'The rate of the backward way'), q('Cái đó giống 10 người lên mỗi phút.', 'That is like the 10 getting out each minute.')],
              [q('Nồng độ lúc cân bằng', 'A concentration at equilibrium'), q('Số đếm không đổi, nhưng người trong hồ cứ thay nhau.', 'The count holds, yet the people keep changing.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người lên bờ vẫn là người, còn phân tử đi sang phía kia thì thành chất khác.', 'The picture breaks at one point: people on the side are still people, but molecules crossing over become another substance.'),
            { svg: figA2, alt: q('Hồ 80 người, 10 người vào, 10 người ra mỗi phút.', 'A pool of 80; 10 in and 10 out each minute.') }),
          {
            id: 'c11eq-a3', type: 'open', kind: 'explain',
            prompt: q('Trong máu: Hb + O₂ ⇌ HbO₂. Hb nhận oxygen ở phổi rồi chở đi khắp người. Người mới lên núi rất cao thấy mệt, vài tuần sau thì quen. Con giải thích bằng cân bằng.', 'In blood: Hb + O₂ ⇌ HbO₂. Hb picks up oxygen in the lungs and carries it round. New arrivals on a very high mountain feel weak, but adapt after some weeks. Explain with equilibrium.'),
            figure: { svg: figA3, alt: q('Phương trình của Hb với O₂ và một ngọn núi.', 'The equation of Hb with O₂ and a mountain.') },
            points: [
              q('Trên cao có ít O₂ hơn.', 'There is less O₂ high up.'),
              q('Cân bằng dịch sang trái nên máu chở ít HbO₂.', 'The balance shifts left, so the blood carries less HbO₂.'),
              q('Sau vài tuần cơ thể tạo thêm Hb, cân bằng dịch trở lại sang phải.', 'After weeks the body makes more Hb, and the balance shifts back right.')
            ],
            model: q('Trên cao có ít O₂ hơn, nên cân bằng dịch sang trái và máu chở ít HbO₂: người thấy mệt. Vài tuần sau, cơ thể tạo thêm Hb. Thêm một chất ở bên trái thì cân bằng dịch trở lại sang phải, máu lại đủ HbO₂.', 'High up there is less O₂, so the balance shifts left and the blood carries less HbO₂: people feel weak. Weeks later the body has made more Hb. With more on the left, the balance shifts back right and HbO₂ recovers.'),
            explain: q('Vận động viên hay tập trên núi cao vì lí do này: xuống thấp, lượng Hb thêm vẫn còn vài tuần.', 'Athletes train at altitude for this reason: back down, the extra Hb lasts for some weeks.')
          }
        ],
        mission: q('Pha hoa đậu biếc hoặc bắp cải tím với nước ấm. Nhỏ chanh vào xem màu đổi, rồi rắc chút baking soda. Màu có quay lại không? Cân bằng đã bị đẩy về phía nào mỗi lần?', 'Steep butterfly-pea flowers or red cabbage in warm water. Add lemon and watch the colour, then a pinch of baking soda. Does the colour come back? Which way was the balance pushed each time?')
      },
      review: {
        cards: [
          { id: 'c11eq-r1', front: q('Cân bằng hoá học là gì?', 'What is chemical equilibrium?'), back: q('Lúc hai chiều có tốc độ bằng nhau; nồng độ đứng yên, phản ứng vẫn chạy.', 'When both ways run at one rate; concentrations hold while the reaction goes on.') },
          { id: 'c11eq-r2', front: q('K của aA + bB ⇌ cC + dD?', 'K for aA + bB ⇌ cC + dD?'), back: q('K = [C]ᶜ·[D]ᵈ : ([A]ᵃ·[B]ᵇ).', 'K = [C]ᶜ·[D]ᵈ : ([A]ᵃ·[B]ᵇ).') },
          { id: 'c11eq-r3', front: q('Điều gì làm K thay đổi?', 'What changes K?'), back: q('Chỉ có nhiệt độ.', 'Temperature alone.') },
          { id: 'c11eq-r4', front: q('Tăng áp suất thì cân bằng dịch về đâu?', 'Raise the pressure: which way?'), back: q('Về phía có ít phân tử khí hơn. Bằng nhau thì không dịch.', 'Towards fewer gas molecules. If equal, no shift.') },
          { id: 'c11eq-r5', front: q('Xúc tác làm gì với cân bằng?', 'What does a catalyst do to it?'), back: q('Không làm dịch, chỉ giúp tới cân bằng nhanh hơn.', 'No shift; it only gets there sooner.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

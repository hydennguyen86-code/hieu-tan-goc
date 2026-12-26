/* v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 9 (định lí Viète, nhẩm nghiệm, tìm hai số biết tổng và tích). Hình, câu hỏi và
 * mọi số liệu là tự đặt. Định lí Viète chỉ được dùng khi phương trình có nghiệm (Δ ≥ 0). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', PURPLE = '#6d28d9', GREY = '#64748b', BROWN = '#92400e';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function path(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"' + (more || '') + '/>'; }
  function rect(cls, x, y, w, h, fill, line, more) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"' + (more || '') + '/>'; }
  function dot(x, y) { return '<circle class="root" cx="' + (+x.toFixed(2)) + '" cy="' + y + '" r="7" fill="#c2410c"/>'; }
  function axis(y) { return path('M16,' + y + ' H384 M374,' + (y - 6) + ' L384,' + y + ' L374,' + (y + 6), INK); }
  function tick(x, y) { return path('M' + x + ',' + (y - 8) + ' V' + (y + 8), INK); }

  /* Hook: a broken window pane (not to scale) and the old bill */
  var picHook = card(rect('pane', 135, 16, 130, 100, '#e0f2fe', BROWN) + path('M200,62 L150,22 M200,62 L258,40 M200,62 L244,110 M200,62 L160,112 M200,62 L142,74', '#0369a1', 2) +
    rect('bill', 48, 130, 304, 118, '#fffbeb', BROWN) + lab(200, 162, 'Chu vi 40 dm', 'Perimeter 40 dm') + lab(200, 212, 'Diện tích 96 dm²', 'Area 96 dm²'), 260);

  /* Reasoning 1: 2x² − 9x + 4 = 0, roots 0.5 and 4. Number line: 80 units for 1, the middle 2.25 at x = 200 */
  var picLine = card(same(200, 36, '2x² − 9x + 4 = 0', PURPLE) + axis(130) + tick(20, 130) + tick(200, 130) + S.arrow(192, 104, 60, 104, BLUE, 3) + S.arrow(208, 104, 340, 104, BLUE, 3) +
    lab(126, 66, '1,75', '1.75', BLUE) + lab(274, 66, '1,75', '1.75', BLUE) + dot(60, 130) + dot(340, 130) + same(20, 170, '0') + lab(70, 170, '0,5', '0.5', RED) + lab(200, 170, '2,25', '2.25') + same(340, 170, '4', RED), 206);
  /* Two bars of the same length, 70 units for 1: 0.5 + 4 and 2.25 + 2.25 */
  var picSum = card(rect('root-bar', 42, 48, 35, 40, '#fed7aa', '#c2410c') + rect('root-bar', 77, 48, 280, 40, '#fed7aa', '#c2410c') + same(60, 36, 'x₁', RED) + same(217, 76, 'x₂', RED) +
    rect('half-bar', 42, 104, 157.5, 40, '#dbeafe', BLUE) + rect('half-bar', 199.5, 104, 157.5, 40, '#dbeafe', BLUE) + same(121, 132, '−b/(2a)', BLUE) + same(278, 132, '−b/(2a)', BLUE) + same(200, 190, 'x₁ + x₂ = −b/a', PURPLE), 210);
  var picProduct = card(same(200, 44, 'a(x − x₁)(x − x₂) = 0', PURPLE) + S.arrow(70, 60, 146, 112, GREY, 4) + S.arrow(188, 60, 196, 112, GREY, 4) + S.arrow(280, 60, 244, 112, GREY, 4) +
    rect('last', 80, 122, 240, 46, '#dcfce7', GREEN) + same(200, 153, 'a · x₁ · x₂ = c', GREEN) + same(200, 206, 'x₁ · x₂ = c/a', PURPLE), 226);
  /* 0.5 by 4 is the same area as 1 by 2: 60 units for 1 */
  function strips(cls, list, w, h) { return list.map(function (p) { return rect(cls, p[0], p[1], w, h, '#fed7aa', '#c2410c'); }).join(''); }
  var picCheck = card(strips('half', [[100, 44], [160, 44], [220, 44], [280, 44]], 60, 30) + same(220, 34, '4') + lab(86, 67, '0,5', '0.5', INK, 'end') + S.arrow(220, 82, 220, 104, GREY, 4) +
    strips('moved', [[160, 112], [220, 112], [160, 142], [220, 142]], 60, 30) + lab(200, 206, '0,5 · 4 = 2 = 4/2', '0.5 · 4 = 2 = 4/2', GREEN) + lab(200, 256, '0,5 + 4 = 4,5 = 9/2', '0.5 + 4 = 4.5 = 9/2', PURPLE), 294);

  /* Reasoning 2: jumps 2, −5, 3 end where they began; 45 units for 1, zero at x = 200 */
  var picOne = card(same(200, 34, '2x² − 5x + 3,  x = 1', PURPLE) + path('M200,60 V206', '#94a3b8', 2, ' stroke-dasharray="5 6"') + S.arrow(200, 88, 290, 88, GREEN, 4) + S.arrow(290, 136, 65, 136, RED, 4) + S.arrow(65, 184, 200, 184, GREEN, 4) +
    same(245, 76, '+2', GREEN) + same(166, 124, '−5', RED) + same(132, 172, '+3', GREEN) + axis(206) + dot(200, 206) + same(200, 242, '0', RED), 254);
  var picOther = card(same(200, 40, '1 · x₂ = c/a = 3/2', PURPLE) + axis(110) + tick(60, 110) + dot(240, 110) + dot(330, 110) + same(60, 150, '0') + same(240, 150, '1', RED) + same(330, 150, '3/2', RED), 170);
  var picMinus = card(same(200, 40, '5x² + 7x + 2 = 0', PURPLE) + same(200, 78, '5 − 7 + 2 = 0', GREEN) + axis(134) + tick(300, 134) + dot(100, 134) + dot(220, 134) + same(100, 174, '−1', RED) + same(220, 174, '−2/5', RED) + same(300, 174, '0'), 194);

  /* Reasoning 3: from S and P back to the numbers */
  var picRect = card(rect('plot', 100, 24, 230, 110, '#dcfce7', GREEN) + same(215, 87, 'P', GREEN) + same(80, 87, 'u', RED) + same(215, 166, 'S − u', BLUE) + same(200, 212, 'u² − Su + P = 0', PURPLE), 232);
  var picGlass = card(rect('glass', 130, 20, 180, 120, '#e0f2fe', BROWN) + same(220, 88, '96', BLUE) + same(220, 172, '12', RED) + same(118, 88, '8', RED, 'end'), 192);
  /* Three rectangles with half-perimeter 20, 7 units for 1 */
  var picMax = card(same(200, 34, 'S = 20', PURPLE) + rect('try', 34, 60, 70, 70, '#bbf7d0', GREEN) + rect('try', 136, 74, 84, 56, '#dbeafe', BLUE) + rect('try', 252, 102, 112, 28, '#dbeafe', BLUE) +
    same(69, 164, '10 · 10', GREEN) + same(178, 164, '12 · 8') + same(308, 164, '16 · 4') + same(69, 200, '100', GREEN) + same(178, 200, '96') + same(308, 200, '64'), 218);

  /* Summary */
  function mini(cls, cx, low, color) { var d = ''; for (var i = -20; i <= 20; i++) d += (i > -20 ? ' L' : 'M') + (cx + i * 3) + ',' + (low - i * i * 0.2).toFixed(2); return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="4"/>'; }
  var picGate = card(path('M20,110 H180', GREY) + mini('miss', 100, 92, RED) + path('M220,110 H380', GREY) + mini('meet', 300, 126, GREEN) + dot(300 - 3 * Math.sqrt(80), 110) + dot(300 + 3 * Math.sqrt(80), 110) + same(100, 164, 'Δ < 0', RED) + same(300, 164, 'Δ ≥ 0', GREEN) +
    path('M88,182 L112,206 M112,182 L88,206', RED, 5) + path('M286,194 L297,206 L316,182', GREEN, 5), 222);
  var picFormula = card(rect('box', 60, 16, 280, 56, '#dcfce7', GREEN) + same(200, 52, 'Δ ≥ 0', GREEN) + rect('box', 60, 86, 280, 56, '#ffffff', PURPLE) + same(200, 122, 'x₁ + x₂ = −b/a', PURPLE) + rect('box', 60, 156, 280, 56, '#ffffff', BLUE) + same(200, 192, 'x₁ · x₂ = c/a', BLUE), 228);
  var picQuick = card(same(200, 42, 'a + b + c = 0', GREEN) + same(200, 78, 'x₁ = 1,  x₂ = c/a', INK) + path('M60,102 H340', '#94a3b8', 2) + same(200, 142, 'a − b + c = 0', GREEN) + same(200, 178, 'x₁ = −1,  x₂ = −c/a', INK), 200);

  /* Question pictures */
  var picSquare = card(rect('sq', 110, 48, 104, 104, '#bfdbfe', BLUE) + rect('part', 214, 48, 62, 104, '#bbf7d0', GREEN) + rect('part', 110, 152, 104, 62, '#bbf7d0', GREEN) + rect('sq', 214, 152, 62, 62, '#bfdbfe', BLUE) +
    same(162, 36, 'x₁') + same(245, 36, 'x₂') + same(86, 108, 'x₁') + same(86, 191, 'x₂') + same(162, 108, 'x₁²', BLUE) + same(245, 191, 'x₂²', BLUE), 230);
  /* y = 0.5(x + 2)(x − 3), 40 units for 1 on x, 24 on y */
  function para() { var d = ''; for (var i = 0; i <= 60; i++) { var x = -3 + i * 7 / 60; d += (i ? ' L' : 'M') + (180 + 40 * x).toFixed(2) + ',' + (110 - 24 * 0.5 * (x + 2) * (x - 3)).toFixed(2); } return '<path class="graph" d="' + d + '" fill="none" stroke="' + PURPLE + '" stroke-width="4"/>'; }
  var picSides = card(axis(110) + path('M180,206 V16 M174,26 L180,16 L186,26', INK) + para() + dot(100, 110) + dot(300, 110) + same(84, 142, 'x₁', RED, 'end') + same(318, 142, 'x₂', RED, 'start') + same(196, 100, 'O', INK, 'start'), 220);
  var picFrame = card('<rect x="100" y="16" width="200" height="140" fill="#fde68a" stroke="' + BROWN + '" stroke-width="10"/>' + path('M112,144 L160,84 L190,118 L226,66 L288,144 Z', GREEN, 3) + '<circle cx="262" cy="50" r="14" fill="#fb923c"/>' +
    lab(110, 196, 'Nẹp 34 dm', 'Trim 34 dm', BROWN) + lab(290, 196, 'Tranh 70 dm²', 'Picture 70 dm²', GREEN), 234);
  var picTarp = card('<path d="M70,30 Q200,14 330,30 Q342,80 330,132 Q200,146 70,132 Q58,80 70,30 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>' + rect('label', 150, 56, 100, 50, '#ffffff', INK) + path('M162,72 H238 M162,90 H214', '#94a3b8', 4, ' stroke-dasharray="7 9"') +
    lab(106, 182, 'Viền 30 m', 'Edge 30 m', RED) + lab(284, 182, 'Vải 54 m²', 'Cloth 54 m²', BLUE), 220);
  var net = ''; for (var i = 0; i < 9; i++) net += 'M' + (60 + i * 20) + ',44 L' + (100 + i * 20) + ',124 M' + (100 + i * 20) + ',44 L' + (60 + i * 20) + ',124 ';
  var picNet = card(path(net, GREY, 2) + '<ellipse cx="290" cy="84" rx="22" ry="44" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="290" cy="84" rx="8" ry="16" fill="#f8fafc" stroke="' + INK + '" stroke-width="2.5"/>' +
    lab(106, 170, '26 m lưới', '26 m of net', INK) + lab(290, 170, 'Cần 45 m²', 'Needs 45 m²', GREEN), 208);

  KL.registerLesson({
    id: 'm9-vieta',
    version: 2,
    minutes: 30,
    summary: q('Con đọc tổng và tích hai nghiệm ngay từ hệ số, rồi đi ngược lại để tìm hai số khi biết tổng và tích.', 'Read the sum and product of the roots from the coefficients, then go backwards to find two numbers from their sum and product.'),
    terms: [
      { vi: 'định lí Viète', en: 'Vieta’s theorem', note: q('Khi Δ ≥ 0, hai nghiệm x₁, x₂ của ax² + bx + c = 0 có x₁ + x₂ = −b/a và x₁x₂ = c/a.', 'When Δ ≥ 0, the roots x₁, x₂ of ax² + bx + c = 0 satisfy x₁ + x₂ = −b/a and x₁x₂ = c/a.') },
      { vi: 'nhẩm nghiệm', en: 'finding roots mentally', note: q('a + b + c = 0 thì hai nghiệm là 1 và c/a. a − b + c = 0 thì hai nghiệm là −1 và −c/a.', 'If a + b + c = 0, the roots are 1 and c/a. If a − b + c = 0, they are −1 and −c/a.') },
      { vi: 'tìm hai số biết tổng và tích', en: 'two numbers from their sum and product', note: q('Hai số có tổng S, tích P là hai nghiệm của u² − Su + P = 0, khi S² − 4P ≥ 0.', 'Two numbers with sum S and product P are the roots of u² − Su + P = 0, when S² − 4P ≥ 0.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định lí Viète', en: 'Vieta theorem' }, url: 'https://www.youtube.com/watch?v=jEjGpah-D9M' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nhẩm nghiệm, tìm hai số', en: 'Quick roots, two numbers' }, url: 'https://www.youtube.com/watch?v=0mLihGlVYNg' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Bài 20 Chương VI', en: 'Lesson 20, Chapter VI' }, url: 'https://www.youtube.com/watch?v=KAJqkJsIvoE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vieta’s formulas for quadratics', 'Vieta’s formulas for quadratics'), url: search('Vieta formulas quadratic equations explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sum and product of roots shortcuts', 'Sum and product of roots shortcuts'), url: search('sum and product of roots quadratic shortcut') }
    ],
    steps: {
      hook: {
        scenario: q('Tấm kính cửa sổ hình chữ nhật nhà Nam bị vỡ. Tờ hoá đơn cũ chỉ ghi chu vi 40 dm và diện tích 96 dm², không ghi chiều dài hay chiều rộng.', 'A rectangular window pane at Nam’s house is broken. The old bill gives only a perimeter of 40 dm and an area of 96 dm², not the length or the width.'),
        figure: { svg: picHook, alt: q('Tấm kính chữ nhật bị nứt và tờ hoá đơn ghi chu vi 40 dm, diện tích 96 dm². Hình không theo tỉ lệ.', 'A cracked rectangular pane and a bill: perimeter 40 dm, area 96 dm². Not to scale.') },
        prompt: q('Chỉ với tờ hoá đơn này, thợ có cắt lại đúng tấm kính được không?', 'With only this bill, can the glazier cut the right pane again?'),
        options: [
          { text: q('Được, chỉ có một cỡ kính như vậy', 'Yes, only one size fits the bill') },
          { text: q('Không, còn nhiều cỡ khác cũng hợp', 'No, many other sizes fit it too') },
          { text: q('Không, phải biết thêm một cạnh nữa', 'No, one side must be known as well') }
        ],
        answer: 0,
        reveal: q('Nửa chu vi là 20 dm. Hai số có tổng 20 và tích 96 chỉ có thể là 12 và 8. Vậy biết tổng và tích là tìm lại được hai số. Hai nghiệm của phương trình bậc hai cũng có tổng và tích, con đọc được ngay từ hệ số.', 'Half the perimeter is 20 dm. Two numbers with sum 20 and product 96 can only be 12 and 8. So a sum and a product give the numbers back. The two roots of a quadratic also have a sum and a product, and you can read them from the coefficients.')
      },
      explore: {
        intro: q('Mỗi câu nói về hai số có tổng S và tích P. Con đoán trước, hình hiện sau, và mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì câu đó để lại, làm đúng một câu mới là nó mở ra.', 'Each question is about two numbers with sum S and product P. Guess first, then the picture appears, and only the first guess counts. A missed question waits until you get a new one right.'),
        widget: 'm9-vieta/two-numbers',
        tasks: [
          { id: 'find-no-solution', auto: true, text: q('Mở Tìm hai số. Chọn đúng ngay lần đầu ở 3 câu khác nhau.', 'Open Find the pair. Choose right the first time in 3 different questions.') },
          { id: 'find-double', auto: true, text: q('Mở Hai số bằng nhau. Chọn đúng ngay lần đầu ở 3 câu khác nhau.', 'Open Equal numbers. Choose right the first time in 3 different questions.') },
          { id: 'find-pair', auto: true, text: q('Mở Có hay không. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Yes or no. Guess right the first time in 4 different questions.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao tổng và tích nằm sẵn trong hệ số?', 'Why do the coefficients hold the sum and product?'),
            items: [
              { svg: picLine, alt: q('Trục số: từ 2,25 đi 1,75 sang hai bên thì tới hai nghiệm 0,5 và 4.', 'A number line: from 2.25, a step of 1.75 each way reaches the roots 0.5 and 4.'), text: q('Khi Δ ≥ 0, hai nghiệm nằm hai bên số −b/(2a) và cách nó một đoạn như nhau.', 'When Δ ≥ 0, the two roots lie on either side of −b/(2a), at the same distance from it.') },
              { svg: picSum, alt: q('Thanh x₁ nối với thanh x₂ dài đúng bằng hai thanh −b/(2a) nối nhau.', 'Bars x₁ and x₂ end to end are as long as two bars of −b/(2a).'), text: q('Một nghiệm hụt bao nhiêu thì nghiệm kia dư bấy nhiêu. Cộng lại được hai lần −b/(2a), tức là −b/a.', 'One root falls short by what the other has extra. Together they make twice −b/(2a), which is −b/a.') },
              { svg: picProduct, alt: q('Nhân a, x₁ và x₂ trong a(x − x₁)(x − x₂) thì được c.', 'Multiplying a, x₁ and x₂ in a(x − x₁)(x − x₂) gives c.'), text: q('Vế trái bằng a(x − x₁)(x − x₂). Nhân ra, phần không có x là a · x₁ · x₂, đúng bằng c.', 'The left side equals a(x − x₁)(x − x₂). Multiplied out, the part without x is a · x₁ · x₂, which is c.') },
              { svg: picCheck, alt: q('Hình chữ nhật 0,5 nhân 4 cắt ghép thành hai ô vuông đơn vị.', 'A 0.5 by 4 rectangle rearranged into two unit squares.'), text: q('Thử với 2x² − 9x + 4 = 0, nghiệm là 0,5 và 4. Tổng 9/2, tích 4/2, khớp với hệ số.', 'Test 2x² − 9x + 4 = 0, roots 0.5 and 4. Sum 9/2, product 4/2, matching the coefficients.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Tính Δ trước đã. Với x² + x + 5 = 0 thì Δ = 1 − 20 = −19. Lúc này −b/a không phải là tổng của nghiệm nào hết.', 'Work out Δ first. For x² + x + 5 = 0, Δ = 1 − 20 = −19. Here −b/a is not the sum of any roots.') },
          { type: 'callout', kind: 'myth', text: q('**Tổng hai nghiệm là b/a.** Sai dấu. x² − 7x + 10 = 0 có nghiệm 2 và 5, tổng là 7 trong khi b = −7.', '**The sum of the roots is b/a.** Wrong sign. x² − 7x + 10 = 0 has roots 2 and 5. Their sum is 7, while b = −7.') },
          {
            type: 'check',
            question: {
              id: 'm9vt-chk-1', type: 'mcq', kind: 'predict',
              prompt: q('Phương trình 3x² − 8x − 3 = 0 có hai nghiệm phân biệt. Không giải, con đoán xem tổng và tích hai nghiệm bằng bao nhiêu?', 'The equation 3x² − 8x − 3 = 0 has two distinct roots. Without solving it, what are their sum and product?'),
              options: [
                { text: q('Tổng −8/3, tích −1', 'Sum −8/3, product −1'), feedback: q('Ở đây b đã là −8 rồi. Vậy −b là số nào?', 'Here b is already −8. So what is −b?') },
                { text: q('Tổng 8/3, tích −1', 'Sum 8/3, product −1'), correct: true, feedback: q('Cả hai đều chia cho a = 3.', 'Both are divided by a = 3.') },
                { text: q('Tổng 8, tích −3', 'Sum 8, product −3'), feedback: q('Cách đọc này chỉ đúng khi a = 1. Con nhìn lại số đứng trước x².', 'That reading works only when a = 1. Look at the number in front of x².') },
                { text: q('Tổng 8/3, tích 1', 'Sum 8/3, product 1'), feedback: q('Con xem lại dấu đứng trước số hạng cuối.', 'Look again at the sign in front of the last term.') }
              ],
              explain: q('Tổng là −(−8)/3 = 8/3, tích là −3/3 = −1. Hai nghiệm là 3 và −1/3, cộng và nhân lại thấy khớp.', 'The sum is −(−8)/3 = 8/3 and the product is −3/3 = −1. The roots are 3 and −1/3, and they fit.')
            }
          },
          {
            type: 'chain',
            title: q('Nhẩm nghiệm bằng cách cộng hệ số', 'Find roots by adding coefficients'),
            items: [
              { svg: picOne, alt: q('Từ 0 bước +2, rồi −5, rồi +3 thì về lại 0.', 'From 0, jumps of +2, −5 and +3 lead back to 0.'), text: q('Thay x = 1 thì vế trái chỉ còn a + b + c. Tổng này bằng 0 thì 1 là một nghiệm.', 'Put x = 1 and the left side becomes a + b + c. If this is 0, then 1 is a root.') },
              { svg: picOther, alt: q('Trục số có hai nghiệm 1 và 3/2.', 'A number line with the roots 1 and 3/2.'), text: q('Tích hai nghiệm là c/a mà một nghiệm đã là 1, nên nghiệm kia là c/a. Ở đây là 3/2.', 'The product of the roots is c/a and one root is 1, so the other is c/a. Here it is 3/2.') },
              { svg: picMinus, alt: q('Phương trình 5x² + 7x + 2 = 0 có 5 − 7 + 2 = 0, hai nghiệm −1 và −2/5.', 'The equation 5x² + 7x + 2 = 0 has 5 − 7 + 2 = 0 and roots −1 and −2/5.'), text: q('Thay x = −1 thì còn a − b + c. Tổng này bằng 0 thì hai nghiệm là −1 và −c/a.', 'Put x = −1 and a − b + c is left. If this is 0, the roots are −1 and −c/a.') }
            ]
          },
          {
            type: 'chain',
            title: q('Đi ngược từ tổng và tích về hai số', 'Back from sum and product to the numbers'),
            items: [
              { svg: picRect, alt: q('Hình chữ nhật có hai cạnh u và S − u, diện tích P.', 'A rectangle with sides u and S − u and area P.'), text: q('Hai số là u và S − u. Vì u(S − u) = P nên u² − Su + P = 0.', 'The numbers are u and S − u. Since u(S − u) = P, we get u² − Su + P = 0.') },
              { svg: picGlass, alt: q('Tấm kính 12 dm × 8 dm, diện tích 96 dm².', 'A 12 dm by 8 dm pane with area 96 dm².'), text: q('Tấm kính có S = 20, P = 96. Phương trình u² − 20u + 96 = 0 cho hai nghiệm 12 và 8.', 'The pane has S = 20 and P = 96. The equation u² − 20u + 96 = 0 has roots 12 and 8.') },
              { svg: picMax, alt: q('Ba hình chữ nhật có dài cộng rộng bằng 20, diện tích 100, 96 và 64. Hình vuông lớn nhất.', 'Three rectangles with length plus width 20 and areas 100, 96 and 64. The square is the largest.'), text: q('Tổng 20 thì tích lớn nhất là 100, lúc hai số bằng nhau. Vượt 100 thì S² − 4P âm, không có hai số.', 'With sum 20 the largest product is 100, from equal numbers. Above 100, S² − 4P is negative, so no numbers exist.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**Không nhẩm ra số đẹp là không có hai số.** Sai. Tổng 2, tích −1 vẫn có 1 + √2 và 1 − √2. Con xét S² − 4P.', '**No neat numbers means no numbers.** Wrong. Sum 2 and product −1 give 1 + √2 and 1 − √2. Check S² − 4P.') },
          {
            type: 'check',
            question: {
              id: 'm9vt-chk-2', type: 'mcq', kind: 'predict',
              prompt: q('Mỗi bạn nghĩ ra hai số thực rồi ghi tổng S và tích P của chúng lên bảng. Bạn nào chắc chắn đã ghi nhầm?', 'Each friend thinks of two real numbers and writes their sum S and product P on the board. Who must have made a mistake?'),
              options: [
                { text: q('An: S = 2, P = −15', 'An: S = 2, P = −15'), feedback: q('Tích âm chỉ cho biết hai số trái dấu. Con thử 5 và −3 xem.', 'A negative product only means different signs. Try 5 and −3.') },
                { text: q('Bình: S = 6, P = 10', 'Binh: S = 6, P = 10'), correct: true, feedback: q('6² nhỏ hơn 4 · 10 nên không có hai số nào.', '6² is less than 4 · 10, so no two numbers work.') },
                { text: q('Chi: S = −9, P = 20', 'Chi: S = −9, P = 20'), feedback: q('Hai số cùng âm thì tổng âm mà tích vẫn dương. Con thử −4 và −5.', 'Two negative numbers have a negative sum and a positive product. Try −4 and −5.') },
                { text: q('Dũng: S = 10, P = 25', 'Dung: S = 10, P = 25'), feedback: q('S² − 4P ở đây bằng 0. Đề có bắt hai số phải khác nhau không?', 'Here S² − 4P is 0. Must the two numbers be different?') }
              ],
              explain: q('Với Bình, S² − 4P = 36 − 40 = −4 < 0. Tổng là 6 thì tích lớn nhất chỉ là 3 · 3 = 9, không thể là 10.', 'For Binh, S² − 4P = 36 − 40 = −4 < 0. With sum 6, the largest product is 3 · 3 = 9, so 10 is impossible.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picFormula, alt: q('Khi Δ không âm: tổng hai nghiệm là −b/a, tích hai nghiệm là c/a.', 'When Δ is not negative: the sum of the roots is −b/a and the product is c/a.') },
        keyPoints: [
          { svg: picGate, alt: q('Parabol không gặp trục có dấu nhân, parabol cắt trục có dấu kiểm.', 'A parabola missing the axis has a cross; one meeting it has a tick.'), text: q('Tính Δ trước. Δ ≥ 0 mới dùng định lí Viète.', 'Work out Δ first. Use Vieta’s theorem only when Δ ≥ 0.') },
          { svg: picSum, alt: q('Tổng hai nghiệm bằng −b/a', 'The sum of the roots is −b/a'), text: q('Hai nghiệm có tổng −b/a và tích c/a.', 'The roots have sum −b/a and product c/a.') },
          { svg: picQuick, alt: q('Hai quy tắc nhẩm nghiệm', 'The two rules for finding roots mentally'), text: q('Cộng thử hệ số để nhẩm nghiệm 1 hoặc −1.', 'Add the coefficients to spot a root 1 or −1.') },
          { svg: picRect, alt: q('Hình chữ nhật cạnh u và S − u, diện tích P', 'A rectangle with sides u and S − u and area P'), text: q('Biết tổng S, tích P thì giải u² − Su + P = 0.', 'Given sum S, product P, solve u² − Su + P = 0.') }
        ],
        links: [
          { lesson: 'm9-quadratic', note: q('Ở bài Phương trình bậc hai, con dùng Δ để đếm nghiệm. Ở đây Δ cho biết có được dùng định lí Viète hay không.', 'In Quadratic equations you used Δ to count roots. Here Δ tells you whether Vieta’s theorem may be used.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9vt-p1', type: 'mcq', kind: 'compute',
            prompt: q('Con nhẩm xem hai nghiệm của phương trình 4x² + 5x − 9 = 0 là bao nhiêu?', 'Work out in your head: what are the two roots of 4x² + 5x − 9 = 0?'),
            options: [
              { text: q('−1 và 9/4', '−1 and 9/4'), feedback: q('Con tính cả 4 + 5 − 9 lẫn 4 − 5 − 9, xem tổng nào bằng 0.', 'Work out both 4 + 5 − 9 and 4 − 5 − 9. Which one is 0?') },
              { text: q('1 và −9/4', '1 and −9/4'), correct: true, feedback: q('4 + 5 − 9 = 0, còn tích hai nghiệm là −9/4.', '4 + 5 − 9 = 0, and the product of the roots is −9/4.') },
              { text: q('1 và 9/4', '1 and 9/4'), feedback: q('Con nhân hai số này rồi so với c/a, để ý cả dấu.', 'Multiply these two and compare with c/a, sign included.') },
              { text: q('1 và −4/9', '1 and −4/9'), feedback: q('Tích hai nghiệm lấy số nào chia cho số nào?', 'For the product of the roots, which number is divided by which?') }
            ],
            explain: q('a + b + c = 4 + 5 − 9 = 0 nên một nghiệm là 1. Nghiệm kia là c/a = −9/4.', 'a + b + c = 4 + 5 − 9 = 0, so one root is 1. The other is c/a = −9/4.')
          },
          {
            id: 'm9vt-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Minh viết: “2x² − 4x + 5 = 0 có tổng hai nghiệm là 2, tích là 5/2, nên cả hai nghiệm đều dương.” Minh sai ở đâu?', 'Minh writes: “2x² − 4x + 5 = 0 has root sum 2 and product 5/2, so both roots are positive.” Where is the mistake?'),
            options: [
              { text: q('Tổng hai nghiệm phải là −2, vì b = −4', 'The sum must be −2, because b = −4'), feedback: q('Con tính −b/a với b = −4 và a = 2 rồi so với số Minh viết.', 'Work out −b/a with b = −4 and a = 2, then compare with what Minh wrote.') },
              { text: q('Phương trình này làm gì có hai nghiệm', 'This equation has no roots to talk about'), correct: true, feedback: q('Δ = 16 − 40 = −24 < 0.', 'Δ = 16 − 40 = −24 < 0.') },
              { text: q('Tích hai nghiệm phải là 5, vì c = 5', 'The product must be 5, because c = 5'), feedback: q('Tích là c/a. Con nhìn lại số a.', 'The product is c/a. Look at a again.') },
              { text: q('Tích dương thì hai nghiệm phải trái dấu', 'A positive product means opposite signs'), feedback: q('Con nhân thử hai số trái dấu xem tích dương hay âm.', 'Multiply two numbers with opposite signs. Is the product positive?') }
            ],
            explain: q('Δ = (−4)² − 4 · 2 · 5 = −24 < 0 nên phương trình vô nghiệm. Các số 2 và 5/2 đúng công thức nhưng không phải tổng hay tích của nghiệm nào.', 'Δ = (−4)² − 4 · 2 · 5 = −24 < 0, so there are no real roots. The numbers 2 and 5/2 follow the formulas but belong to no roots.')
          },
          {
            id: 'm9vt-p3', type: 'mcq', kind: 'compute',
            figure: { svg: picSquare, alt: q('Hình vuông cạnh x₁ + x₂ chia thành x₁², x₂² và hai hình chữ nhật xanh lá. Hình minh hoạ, không theo tỉ lệ.', 'A square of side x₁ + x₂ split into x₁², x₂² and two green rectangles. A sketch, not to scale.') },
            prompt: q('Phương trình x² − 6x + 4 = 0 có hai nghiệm x₁, x₂ đều dương. Không cần giải, con tính x₁² + x₂² được bao nhiêu?', 'The equation x² − 6x + 4 = 0 has two positive roots x₁, x₂. Without solving it, what is x₁² + x₂²?'),
            options: [
              { text: q('36', '36'), feedback: q('Đó là diện tích cả hình vuông lớn. Con chỉ cần hai ô màu xanh dương.', 'That is the whole big square. You only need the two blue squares.') },
              { text: q('28', '28'), correct: true, feedback: q('Lấy cả hình vuông bớt đi hai hình chữ nhật.', 'Take the whole square and remove both rectangles.') },
              { text: q('44', '44'), feedback: q('Hai hình chữ nhật nằm trong hình vuông lớn. Vậy phải cộng thêm hay bớt đi?', 'The rectangles are inside the big square. Should you add them or remove them?') },
              { text: q('32', '32'), feedback: q('Con đếm lại xem có mấy hình chữ nhật diện tích x₁ · x₂.', 'Count again: how many rectangles have area x₁ · x₂?') }
            ],
            explain: q('Δ = 36 − 16 = 20 > 0, tổng là 6, tích là 4. Do đó x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 36 − 8 = 28.', 'Δ = 36 − 16 = 20 > 0, the sum is 6 and the product is 4. So x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 36 − 8 = 28.')
          },
          {
            id: 'm9vt-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Hai số 3 và 7 có tổng 10, tích 21. Nếu tích vẫn là 21 nhưng tổng đổi thành −10 thì hai số mới là gì?', 'The numbers 3 and 7 have sum 10 and product 21. If the product stays 21 but the sum becomes −10, what are the new numbers?'),
            options: [
              { text: q('−3 và −7', '−3 and −7'), correct: true, feedback: q('Tích dương, tổng âm nên cả hai cùng âm.', 'A positive product and a negative sum mean both are negative.') },
              { text: q('−3 và 7', '−3 and 7'), feedback: q('Con nhân thử hai số này. Tích có còn là 21 không?', 'Multiply these two. Is the product still 21?') },
              { text: q('3 và −7', '3 and −7'), feedback: q('Con tính cả tổng lẫn tích của hai số này rồi so với đề.', 'Work out both the sum and the product, then compare.') },
              { text: q('Không có hai số nào', 'There are none'), feedback: q('Con tính S² − 4P với S = −10. Bình phương số âm ra số gì?', 'Work out S² − 4P with S = −10. What is the square of a negative number?') }
            ],
            explain: q('Hai số là nghiệm của u² + 10u + 21 = 0. S² − 4P = 100 − 84 = 16 > 0, nghiệm là −3 và −7.', 'They are the roots of u² + 10u + 21 = 0. S² − 4P = 100 − 84 = 16 > 0, and the roots are −3 and −7.')
          },
          {
            id: 'm9vt-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picSides, alt: q('Parabol cắt trục Ox tại x₁ bên trái gốc O và x₂ bên phải gốc O.', 'A parabola crosses the x-axis at x₁, left of the origin O, and at x₂, right of it.') },
            prompt: q('Đồ thị cắt trục Ox ở hai bên gốc O, nghĩa là ax² + bx + c = 0 có hai nghiệm trái dấu. Điều kiện nào của hệ số bảo đảm chuyện này?', 'The graph crosses the x-axis on both sides of O, so ax² + bx + c = 0 has two roots with opposite signs. Which condition on the coefficients guarantees this?'),
            options: [
              { text: q('a và c trái dấu', 'a and c have opposite signs'), correct: true, feedback: q('Tích c/a âm, mà −4ac dương nên Δ cũng dương.', 'The product c/a is negative, and −4ac is positive, so Δ is positive too.') },
              { text: q('a và b trái dấu', 'a and b have opposite signs'), feedback: q('Con thử x² − 3x + 2 = 0. Hai nghiệm 1 và 2 có trái dấu không?', 'Try x² − 3x + 2 = 0. Do its roots 1 and 2 have opposite signs?') },
              { text: q('a và c cùng dấu', 'a and c have the same sign'), feedback: q('Lúc đó c/a dương. Hai số trái dấu có tích dương được không?', 'Then c/a is positive. Can numbers with opposite signs have a positive product?') },
              { text: q('b bằng 0 là đủ', 'b equal to 0 is enough'), feedback: q('Con thử x² + 4 = 0 xem có nghiệm không.', 'Try x² + 4 = 0. Does it have any roots?') }
            ],
            explain: q('a và c trái dấu thì ac < 0, nên Δ = b² − 4ac > 0 và có hai nghiệm phân biệt. Tích của chúng là c/a < 0 nên hai nghiệm trái dấu.', 'If a and c have opposite signs, ac < 0, so Δ = b² − 4ac > 0 and there are two distinct roots. Their product c/a is negative, so their signs differ.')
          },
          {
            id: 'm9vt-p6', type: 'mcq', kind: 'predict',
            prompt: q('Chỉ cộng trừ các hệ số, con đoán xem phương trình nào có một nghiệm là −1?', 'Just by adding and subtracting coefficients, which equation has −1 as a root?'),
            options: [
              { text: q('6x² − 11x + 5 = 0', '6x² − 11x + 5 = 0'), feedback: q('Con thay x = −1 vào. Số hạng −11x thành số nào?', 'Put x = −1 in. What does −11x become?') },
              { text: q('4x² − 3x − 7 = 0', '4x² − 3x − 7 = 0'), correct: true, feedback: q('4 + 3 − 7 = 0.', '4 + 3 − 7 = 0.') },
              { text: q('3x² + 5x + 4 = 0', '3x² + 5x + 4 = 0'), feedback: q('Con tính 3 − 5 + 4 xem có bằng 0 không.', 'Work out 3 − 5 + 4. Is it 0?') },
              { text: q('2x² + 7x − 5 = 0', '2x² + 7x − 5 = 0'), feedback: q('Con để ý c ở đây là −5, không phải 5.', 'Notice that c is −5 here, not 5.') }
            ],
            explain: q('Với 4x² − 3x − 7 = 0 thì a − b + c = 4 − (−3) − 7 = 0, nên −1 là nghiệm. Nghiệm kia là −c/a = 7/4.', 'For 4x² − 3x − 7 = 0, a − b + c = 4 − (−3) − 7 = 0, so −1 is a root. The other root is −c/a = 7/4.')
          }
        ]
      },
      apply: {
        intro: q('Ba chuyện cuối đều giấu một tổng và một tích. Con tìm S và P trước, rồi mới tính và quyết định.', 'Each of these three stories hides a sum and a product. Find S and P first, then work it out and decide.'),
        mission: q('Con nhờ người nhà nghĩ ra hai số nguyên và chỉ nói tổng với tích. Con lập phương trình tìm lại hai số đó, rồi đổi vai.', 'Ask someone at home to think of two integers and tell you only their sum and product. Write the equation, find the numbers, then swap roles.'),
        questions: [
          {
            id: 'm9vt-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picFrame, alt: q('Bức tranh chữ nhật viền nẹp gỗ, nẹp dài 34 dm, mặt tranh 70 dm².', 'A rectangular picture with wooden trim: 34 dm of trim, 70 dm² of picture.') },
            prompt: q('Mây viền kín bốn cạnh một bức tranh chữ nhật, hết đúng 34 dm nẹp. Mặt tranh có diện tích 70 dm². Hai cạnh bức tranh, tính bằng dm, là nghiệm của phương trình nào?', 'May puts trim along all four sides of a rectangular picture and uses exactly 34 dm. The picture has an area of 70 dm². Its sides, in dm, are the roots of which equation?'),
            options: [
              { text: q('u² − 34u + 70 = 0', 'u² − 34u + 70 = 0'), feedback: q('34 dm là đi hết bốn cạnh. Một chiều dài cộng một chiều rộng là bao nhiêu?', '34 dm goes round all four sides. What is one length plus one width?') },
              { text: q('u² − 17u + 70 = 0', 'u² − 17u + 70 = 0'), correct: true, feedback: q('Dài cộng rộng là nửa vòng nẹp.', 'Length plus width is half the trim.') },
              { text: q('u² + 17u + 70 = 0', 'u² + 17u + 70 = 0'), feedback: q('Con thay một số dương vào u. Vế trái có bằng 0 được không?', 'Put a positive number in for u. Can the left side be 0?') },
              { text: q('u² − 70u + 17 = 0', 'u² − 70u + 17 = 0'), feedback: q('Số nào là tổng, số nào là tích? Con xem tổng đứng ở đâu trong phương trình.', 'Which is the sum and which is the product? See where the sum goes in the equation.') }
            ],
            explain: q('S = 34 : 2 = 17 và P = 70 nên phương trình là u² − 17u + 70 = 0. Nghiệm là 10 và 7, bức tranh 10 dm × 7 dm.', 'S = 34 : 2 = 17 and P = 70, so the equation is u² − 17u + 70 = 0. The roots are 10 and 7: a 10 dm by 7 dm picture.')
          },
          {
            id: 'm9vt-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picTarp, alt: q('Tấm bạt chữ nhật có nhãn mờ, viền dài 30 m, vải 54 m².', 'A rectangular tarp with a faded label: 30 m of edge, 54 m² of cloth.') },
            prompt: q('Nhãn một tấm bạt chữ nhật bị mờ, chỉ đọc được viền quanh dài 30 m và diện tích 54 m². Muốn trải phẳng cả tấm, không gấp, thì chọn sân nào?', 'The label on a rectangular tarp has faded. You can only read that its edge is 30 m long and its area is 54 m². Which yard can it lie flat in, without folding?'),
            options: [
              { text: q('Sân 11 m × 5 m', 'An 11 m × 5 m yard'), feedback: q('Diện tích sân đủ, nhưng con so cả chiều rộng của tấm bạt với 5 m xem.', 'The area is enough, but compare the width of the tarp with 5 m.') },
              { text: q('Sân 10 m × 7 m', 'A 10 m × 7 m yard'), correct: true, feedback: q('Tấm bạt dài 9 m, rộng 6 m.', 'The tarp is 9 m long and 6 m wide.') },
              { text: q('Sân 8 m × 8 m', 'An 8 m × 8 m yard'), feedback: q('Con tìm chiều dài tấm bạt rồi so với 8 m.', 'Find the length of the tarp and compare it with 8 m.') },
              { text: q('Sân 14 m × 5 m', 'A 14 m × 5 m yard'), feedback: q('Sân dài thừa ra, nhưng bề ngang thì sao?', 'The yard is long enough, but what about its width?') }
            ],
            explain: q('S = 15, P = 54. Phương trình u² − 15u + 54 = 0 có Δ = 225 − 216 = 9, nghiệm là 9 và 6. Sân phải chứa được cả 9 m lẫn 6 m, chỉ nhìn diện tích thì chưa đủ.', 'S = 15, P = 54. The equation u² − 15u + 54 = 0 has Δ = 225 − 216 = 9 and roots 9 and 6. The yard must hold both 9 m and 6 m; area alone is not enough.')
          },
          {
            id: 'm9vt-a3', type: 'open', kind: 'explain',
            figure: { svg: picNet, alt: q('Cuộn lưới 26 m, chuồng gà cần 45 m².', 'A 26 m roll of netting; the chicken run needs 45 m².') },
            prompt: q('Chú Tư có 26 m lưới, muốn quây kín bốn cạnh một chuồng gà chữ nhật rộng 45 m². Lưới có đủ không? Nếu chưa đủ thì chú nên thay đổi gì?', 'Uncle Tu has 26 m of netting and wants to fence all four sides of a rectangular 45 m² chicken run. Is there enough? If not, what should he change?'),
            points: [
              q('Nửa chu vi S = 26 : 2 = 13 (m), diện tích P = 45 (m²).', 'Half the perimeter S = 26 : 2 = 13 (m), area P = 45 (m²).'),
              q('S² − 4P = 169 − 180 = −11 < 0 nên không có hai cạnh như vậy.', 'S² − 4P = 169 − 180 = −11 < 0, so no such sides exist.'),
              q('Nêu được một cách sửa, như mua thêm lưới hoặc làm chuồng nhỏ hơn.', 'Suggests a fix, such as buying more netting or making the run smaller.')
            ],
            model: q('Lưới không đủ, vì S = 13, P = 45 thì S² − 4P = −11 < 0. Chú mua thêm 1 m lưới là được. Lúc đó S = 13,5 và chuồng là 7,5 m × 6 m, đúng 45 m².', 'There is not enough: with S = 13 and P = 45, S² − 4P = −11 < 0. One more metre of netting is enough. Then S = 13.5 and the run is 7.5 m × 6 m, exactly 45 m².'),
            explain: q('Với 26 m lưới, chuồng rộng nhất là hình vuông cạnh 6,5 m, được 42,25 m². Muốn có 45 m² thì S² phải từ 180 trở lên, nên cần gần 27 m lưới.', 'With 26 m of netting the largest run is a 6.5 m square, 42.25 m². For 45 m², S² must be at least 180, so nearly 27 m is needed.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-vt-1', front: q('Phát biểu định lí Viète cho ax² + bx + c = 0 (a ≠ 0)?', 'State Vieta’s theorem for ax² + bx + c = 0 (a ≠ 0).'), back: q('Nếu Δ ≥ 0 thì x₁ + x₂ = −b/a và x₁x₂ = c/a.', 'If Δ ≥ 0, then x₁ + x₂ = −b/a and x₁x₂ = c/a.'), figure: { svg: picFormula, alt: q('Công thức Viète', 'Vieta formulas') } },
          { id: 'r-vt-2', front: q('Vì sao phải kiểm tra Δ ≥ 0 trước khi dùng Viète?', 'Why check Δ ≥ 0 before applying Vieta?'), back: q('Nếu Δ < 0 thì phương trình vô nghiệm thực, không tồn tại x₁, x₂.', 'If Δ < 0, no real roots x₁, x₂ exist.'), figure: { svg: picGate, alt: q('Δ âm có dấu nhân, Δ không âm có dấu kiểm', 'Negative Δ has a cross, Δ not negative has a tick') } },
          { id: 'r-vt-3', front: q('Nhẩm nghiệm nhanh khi a + b + c = 0?', 'Mental roots when a + b + c = 0?'), back: q('x₁ = 1 và x₂ = c/a.', 'x₁ = 1 and x₂ = c/a.'), figure: { svg: picQuick, alt: q('Quy tắc nhẩm nghiệm', 'Mental root rules') } },
          { id: 'r-vt-4', front: q('Nhẩm nghiệm nhanh khi a − b + c = 0?', 'Mental roots when a − b + c = 0?'), back: q('x₁ = −1 và x₂ = −c/a.', 'x₁ = −1 and x₂ = −c/a.'), figure: { svg: picQuick, alt: q('Quy tắc nhẩm nghiệm', 'Mental root rules') } },
          { id: 'r-vt-5', front: q('Tìm hai số biết tổng S và tích P bằng cách nào?', 'How to find two numbers with sum S and product P?'), back: q('Giải phương trình u² − Su + P = 0 với điều kiện tồn tại S² ≥ 4P.', 'Solve u² − Su + P = 0 provided S² ≥ 4P.'), figure: { svg: picRect, alt: q('Hình chữ nhật cạnh u và S − u, diện tích P', 'A rectangle with sides u and S − u and area P') } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

/* [GPT] Đợt 7. Lesson: m9-quadratic — Phương trình bậc hai một ẩn (Toán 9, Chương VI). Hình và câu hỏi tự soạn. */
/* v7: đối chiếu Chương trình GDPT 2018 môn Toán lớp 9 (phương trình bậc hai một ẩn, công thức nghiệm, công thức nghiệm thu gọn). Mọi số liệu là tự đặt.
 * Bảng giá trị và đồ thị y = ax² nay chỉ còn ở bài m9-parabola; bài này dùng đồ thị để đếm nghiệm. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', PURPLE = '#6d28d9', GREY = '#94a3b8';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function path(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"' + (more || '') + '/>'; }
  function rect(cls, x, y, w, h, fill, line, more) { return '<rect class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"' + (more || '') + '/>'; }
  function dot(cls, x, y, r) { return '<circle class="' + cls + '" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 7) + '" fill="#c2410c"/>'; }
  /** The curve y = ax² + bx + c from x0 to x1. g = { ox, oy, ux, uy }: the origin and the units of the two axes. */
  function curve(cls, k, g, x0, x1, color, more) {
    var pts = [], n = 60;
    for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; pts.push((i ? 'L' : 'M') + (g.ox + g.ux * x).toFixed(2) + ',' + (g.oy - g.uy * (k[0] * x * x + k[1] * x + k[2])).toFixed(2)); }
    return '<path class="' + cls + '" d="' + pts.join(' ') + '" fill="none" stroke="' + (color || PURPLE) + '" stroke-width="4"' + (more || '') + '/>';
  }
  function axes(g, top, bottom) { return path('M20,' + g.oy + ' H384 M374,' + (g.oy - 6) + ' L384,' + g.oy + ' L374,' + (g.oy + 6) + ' M' + g.ox + ',' + bottom + ' V' + top + ' M' + (g.ox - 6) + ',' + (top + 10) + ' L' + g.ox + ',' + top + ' L' + (g.ox + 6) + ',' + (top + 10), GREY, 2); }

  /* Hook: a water jet 3 m high and 5 m long, 60 units for 1 m; the line at 1 m meets it twice. The top is not marked. */
  var J = { ox: 200, oy: 214, ux: 60, uy: 60 }, jx = Math.sqrt(2 / 0.48);
  var picHook = card('<rect x="0" y="214" width="400" height="36" fill="#bbf7d0"/>' + path('M0,214 H400', GREEN, 3) + curve('jet', [-0.48, 0, 3], J, -2.5, 2.5, '#3b82f6') +
    rect('nozzle', 40, 200, 20, 16, '#64748b', INK) + path('M24,154 H376', RED, 2.5, ' stroke-dasharray="8 6"') + dot('hit', 200 - 60 * jx, 154) + dot('hit', 200 + 60 * jx, 154) + same(200, 144, '1 m', RED), 250);

  /* Reasoning 1: 2x² + 5x − 3 = 0 and its coefficients */
  function box(x, y, s, fill, line) { return '<rect x="' + (x - 54) + '" y="' + y + '" width="108" height="46" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>' + same(x, y + 31, s, line); }
  var picForm = card(same(74, 56, '2x²', PURPLE) + same(200, 56, '+ 5x', BLUE) + same(300, 56, '− 3', GREEN) + same(360, 56, '= 0') +
    S.arrow(74, 72, 74, 112) + S.arrow(200, 72, 200, 112) + S.arrow(300, 72, 318, 112) + box(74, 122, 'a = 2', '#ede9fe', PURPLE) + box(200, 122, 'b = 5', '#dbeafe', BLUE) + box(326, 122, 'c = −3', '#dcfce7', GREEN), 190);
  /* x² + 2x drawn with x = 4 (34 units for 1): a square, two strips x by 1 and the missing corner 1 by 1 */
  function tiles(full) {
    return rect('big', 90, 46, 136, 136, '#bfdbfe', '#1d4ed8') + rect('strip', 226, 46, 34, 136, '#bbf7d0', GREEN) + rect('strip', 90, 182, 136, 34, '#bbf7d0', GREEN) +
      rect('corner', 226, 182, 34, 34, full ? '#fed7aa' : '#ffffff', '#c2410c', full ? '' : ' stroke-dasharray="6 5"') +
      same(158, 122, 'x²', BLUE) + same(243, 122, 'x', GREEN) + same(158, 207, 'x', GREEN) + same(243, 207, '1', '#9a3412');
  }
  var picSquare = card(tiles(false) + same(158, 34, 'x') + same(243, 34, '1') + same(76, 122, 'x', INK, 'end') + same(76, 207, '1', INK, 'end') + same(326, 122, 'x² + 2x', BLUE), 232);
  /* A number line: the middle m, a step d to each side */
  function line(top, m, d, u, below, step) {
    var l = 200 - d * u, r = 200 + d * u, z = 200 - m * u;
    return top + path('M20,150 H384 M374,144 L384,150 L374,156 M200,140 V160 M' + r1(z) + ',142 V158', INK) + S.arrow(192, 124, r1(l), 124, BLUE, 3) + S.arrow(208, 124, r1(r), 124, BLUE, 3) + step((200 + l) / 2, 112) + step((200 + r) / 2, 112) + dot('root', l, 150) + dot('root', r, 150) + below(l, 200, r, z);
  }
  var picStep = card(line(same(200, 40, '(x + 1)² = 25', BLUE), -1, 5, 30, function (l, m, r, z) { return same(l, 188, '−6', RED) + same(m, 188, '−1') + same(z, 188, '0') + same(r, 188, '4', RED); }, function (x, y) { return same(x, y, '5', BLUE); }), 204);
  var picFormula = card('<rect x="30" y="16" width="340" height="106" rx="14" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2.5"/>' + same(110, 78, 'x =', INK) + same(222, 58, '−b ± √Δ', PURPLE) + path('M150,71 H294') + same(222, 102, '2a', PURPLE) +
    same(200, 164, 'Δ = b² − 4ac', BLUE) + same(200, 202, 'Δ ≥ 0', GREEN), 220);
  var picWorked = card(line(same(200, 40, 'Δ = 25 + 24 = 49', BLUE), -1.25, 1.75, 80, function (l, m, r, z) { return same(l, 188, '−3', RED) + lab(m, 188, '−1,25', '−1.25') + same(z, 188, '0') + lab(r, 188, '0,5', '0.5', RED); }, function (x, y) { return lab(x, y - 20, '1,75', '1.75', BLUE); }), 224);

  /* Reasoning 2: the graph counts the roots */
  var M = { ox: 250, oy: 110, ux: 50, uy: 14 };
  var picMeet = card(axes(M, 14, 212) + curve('graph', [2, 5, -3], M, -3.6, 1.1) + dot('root', 100, 110) + dot('root', 275, 110) + same(84, 138, '−3', RED, 'end') + lab(290, 138, '0,5', '0.5', RED, 'start') + same(377, 96, 'x') + same(236, 32, 'y', INK, 'end'), 224);
  /* The same parabola at three heights: y = x² − 4x + c with c = 1, 4, 6 */
  var U = { ox: 120, oy: 150, ux: 40, uy: 14 };
  function rise(c, delta) {
    var w = Math.sqrt(12.4 - c), roots = c < 4 ? [2 - Math.sqrt(4 - c), 2 + Math.sqrt(4 - c)] : c === 4 ? [2] : [];
    return card(axes(U, 14, 200) + curve('graph', [1, -4, c], U, 2 - w, 2 + w) + roots.map(function (x) { return dot('root', U.ox + U.ux * x, U.oy); }).join('') + same(200, 50, delta, BLUE) + same(200, 230, 'y = x² − 4x + ' + c, PURPLE), 244);
  }
  var picTwo = rise(1, 'Δ = 12'), picOne = rise(4, 'Δ = 0'), picNone = rise(6, 'Δ = −8');

  /* Summary: three rows, each with its small graph */
  function row(k, h, vi, en) {
    var y = 10 + 74 * k, g = { ox: 60, oy: y + 40, ux: 10, uy: 4 }, w = Math.sqrt((30 - 4 * h) / 4);
    return '<rect x="12" y="' + y + '" width="376" height="66" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + path('M22,' + g.oy + ' H98', GREY, 2) + curve('mini', [1, 0, h], g, -w, w) + lab(114, y + 28, vi, en, INK, 'start');
  }
  var picRows = card(row(0, -4, 'Δ > 0: hai nghiệm', 'Δ > 0: two roots') + row(1, 0, 'Δ = 0: nghiệm kép', 'Δ = 0: one root') + row(2, 3, 'Δ < 0: vô nghiệm', 'Δ < 0: no real roots'), 240);

  /* Question pictures */
  var F = { ox: 200, oy: 150, ux: 45, uy: 12 };
  var picFlip = card(axes(F, 10, 160) + curve('old', [2, 1, 3], F, -2.2, 1.7, '#64748b', ' stroke-dasharray="8 6"') + same(200, 188, 'y = 2x² + x + 3', '#475569') + same(200, 226, 'y = −2x² + x + 3: ?', RED), 242);
  var TEAM = [[60, 40], [180, 40], [180, 150], [60, 150]], games = '';
  TEAM.forEach(function (p, i) { TEAM.slice(i + 1).forEach(function (r) { games += '<path class="game" d="M' + p.join(',') + ' L' + r.join(',') + '" stroke="#64748b" stroke-width="3"/>'; }); });
  var picTeams = card(games + TEAM.map(function (p, i) { return '<circle class="team" cx="' + p[0] + '" cy="' + p[1] + '" r="18" fill="' + ['#fecaca', '#bfdbfe', '#bbf7d0', '#fde68a'][i] + '" stroke="#0f172a" stroke-width="2.5"/>'; }).join('') +
    lab(298, 78, '4 đội', '4 teams', BLUE) + lab(298, 128, '6 trận', '6 games', RED), 190);
  /* The arch y = −0.2x² + 5, 30 units for 1 m on both axes; the lorry is 3.2 m tall, its drawn width (4.4 m) is only a sketch */
  var A = { ox: 200, oy: 230, ux: 30, uy: 30 };
  var picArch = card(lab(200, 28, 'y = −0,2x² + 5', 'y = −0.2x² + 5', PURPLE) + path('M14,230 H386', '#92400e', 4) + curve('arch', [-0.2, 0, 5], A, -5, 5) +
    rect('lorry', 134, 134, 132, 96, '#fdba74', '#92400e') + lab(200, 176, '3,2 m', '3.2 m') + '<circle cx="152" cy="214" r="7" fill="#fef9c3" stroke="#92400e" stroke-width="2"/><circle cx="248" cy="214" r="7" fill="#fef9c3" stroke="#92400e" stroke-width="2"/>', 246);

  KL.registerLesson({
    id: 'm9-quadratic',
    version: 7,
    minutes: 25,
    summary: q('Con nhìn biệt thức để biết phương trình có hai, một hay không có nghiệm thực.', 'Use the discriminant to tell whether a quadratic has two, one or no real roots.'),
    terms: [
      { vi: 'phương trình bậc hai', en: 'quadratic equation', note: q('Phương trình đưa được về dạng ax² + bx + c = 0 với a ≠ 0.', 'An equation that can be written as ax² + bx + c = 0 with a ≠ 0.') },
      { vi: 'biệt thức', en: 'discriminant', note: q('Số Δ = b² − 4ac, đọc là đen-ta. Dấu của Δ cho biết số nghiệm.', 'The number Δ = b² − 4ac, read “delta”. Its sign tells how many roots there are.') },
      { vi: 'nghiệm kép', en: 'repeated root', note: q('Hai nghiệm trùng nhau thành một số.', 'Two roots that fall on the same number.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16', title: { vi: 'Lập phương trình bậc hai giải bài toán thực tế', en: 'Solving real-world problems with quadratics' }, url: 'https://www.youtube.com/watch?v=b0DbMKsfQ9I' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16', title: { vi: 'Nhận biết và giải phương trình bậc hai dạng khuyết', en: 'Quadratic equations and special missing-term forms' }, url: 'https://www.youtube.com/watch?v=UECCCQAzJRk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16', title: { vi: 'Tính biệt thức Delta và dùng công thức nghiệm', en: 'Discriminant Delta and the quadratic formula' }, url: 'https://www.youtube.com/watch?v=XHXNUMcy39E' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Phương trình bậc hai một ẩn', en: 'Quadratic equations in one variable' }, url: 'https://www.youtube.com/results?search_query=Quadratic%20equations%20in%20one%20variable' }
    ],
    steps: {
      hook: {
        scenario: q('Vòi đặt sát mặt đất phun ra một tia nước cong rồi rơi xuống cỏ. Ở độ cao 1 m, con chạm được tia nước ở hai chỗ, một chỗ nước đi lên và một chỗ nước rơi xuống.', 'A nozzle at ground level shoots a curved jet of water that lands on the grass. At a height of 1 m you can touch the jet in two places, one where it rises and one where it falls.'),
        figure: { svg: picHook, alt: q('Tia nước cong từ mặt đất lên rồi xuống. Đường ngang ở độ cao 1 m gặp tia nước tại hai chấm.', 'A curved jet of water rises from the ground and falls. A level line 1 m up meets it at two dots.') },
        prompt: q('Có độ cao nào mà con chỉ chạm được tia nước ở đúng một chỗ không?', 'Is there a height where you can touch the jet in exactly one place?'),
        options: [
          { text: q('Có, chỉ một độ cao như vậy', 'Yes, just one such height') },
          { text: q('Không, lúc nào cũng hai chỗ', 'No, it is always two places') },
          { text: q('Có, rất nhiều độ cao như vậy', 'Yes, many such heights') }
        ],
        answer: 0,
        reveal: q('Đó là độ cao của đỉnh tia nước. Thấp hơn đỉnh thì có hai chỗ, cao hơn đỉnh thì không có chỗ nào. Tia nước cong hình parabol, nên tìm chỗ chạm là giải một phương trình bậc hai. Vì thế phương trình có thể có hai nghiệm, một nghiệm hoặc vô nghiệm.', 'It is the height of the very top. Below the top there are two places, above it there are none. The jet is a parabola, so finding those places means solving a quadratic equation. That is why it can have two roots, one root or none.')
      },
      explore: {
        intro: q('Ở **Đếm nghiệm**, con đoán phương trình có mấy nghiệm. Ở **Tìm c**, con chọn số c để vế trái thành một bình phương, như (x + 7)². Đoán xong mới thấy đồ thị, và mỗi câu chỉ tính lần đoán đầu tiên.', 'In **Count roots**, guess how many roots the equation has. In **Find c**, choose c so that the left side becomes a perfect square, like (x + 7)². The graph appears after your guess, and only the first guess counts.'),
        widget: 'm9-quadratic/roots-lab',
        tasks: [
          { id: 'tangent', auto: true, text: q('Mở Đếm nghiệm. Đoán đúng ngay lần đầu ở 4 phương trình khác nhau.', 'Open Count roots. Guess right the first time in 4 different equations.') },
          { id: 'cross', auto: true, text: q('Mở Tìm c. Chọn đúng ngay lần đầu ở 4 phương trình khác nhau.', 'Open Find c. Choose right the first time in 4 different equations.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Công thức nghiệm từ đâu ra?', 'Where does the formula come from?'),
            items: [
              { svg: picForm, alt: q('Phương trình 2x² + 5x − 3 = 0 với mũi tên chỉ vào a = 2, b = 5, c = −3.', 'The equation 2x² + 5x − 3 = 0 with arrows to a = 2, b = 5, c = −3.'), text: q('Đưa phương trình về dạng ax² + bx + c = 0 với a ≠ 0. Mỗi hệ số lấy cả dấu đứng trước.', 'Write the equation as ax² + bx + c = 0 with a ≠ 0. Each coefficient keeps the sign in front of it.') },
              { svg: picSquare, alt: q('Một ô vuông x², hai dải x, còn thiếu ô góc có diện tích 1.', 'A square x² and two strips x, with a missing corner of area 1.'), text: q('Ghép x² với hai dải x thành hình vuông khuyết một góc. Thêm ô diện tích 1 là đủ cạnh x + 1.', 'Put x² and two strips x together: a square missing a corner. Add an area of 1 to get a square of side x + 1.') },
              { svg: picStep, alt: q('Trục số: từ −1 bước 5 đơn vị sang hai bên, tới −6 và 4.', 'A number line: from −1, a step of 5 each way reaches −6 and 4.'), text: q('Cho x² + 2x = 24. Hai vế thêm 1 thành (x + 1)² = 25. Vậy x + 1 là 5 hoặc −5.', 'Take x² + 2x = 24. Add 1 to both sides: (x + 1)² = 25. So x + 1 is 5 or −5.') },
              { svg: picFormula, alt: q('Công thức nghiệm: x bằng −b cộng trừ căn Δ, tất cả chia 2a, khi Δ không âm.', 'The formula: x equals −b plus or minus the root of Δ, all over 2a, when Δ is not negative.'), text: q('Ghép hình vuông với a, b, c bất kì thì ra công thức nghiệm. Số nằm dưới dấu căn là biệt thức Δ.', 'Complete the square with any a, b, c and you get the formula. The number under the root is the discriminant Δ.') },
              { svg: picWorked, alt: q('Trục số: từ −1,25 bước 1,75 sang hai bên, tới −3 và 0,5.', 'A number line: from −1.25, a step of 1.75 each way reaches −3 and 0.5.'), text: q('Với 2x² + 5x − 3 = 0 thì Δ = 49. Do đó x = (−5 ± 7)/4, tức là 0,5 hoặc −3.', 'For 2x² + 5x − 3 = 0, Δ = 49. So x = (−5 ± 7)/4, which gives 0.5 or −3.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**Bình phương số âm ra số âm.** Sai. Với b = −9 thì b² = (−9)² = 81. Phần b² trong Δ không bao giờ âm.', '**The square of a negative number is negative.** No. With b = −9, b² = (−9)² = 81. The b² part of Δ is never negative.') },
          {
            type: 'check',
            question: {
              id: 'check-sign', type: 'mcq', kind: 'explain',
              prompt: q('Con đưa 3x² = 7x + 2 về dạng ax² + bx + c = 0 và giữ a = 3. Khi đó b và c bằng bao nhiêu?', 'Rewrite 3x² = 7x + 2 in the form ax² + bx + c = 0, keeping a = 3. What are b and c?'),
              options: [
                { text: q('b = −7, c = −2', 'b = −7, c = −2'), correct: true, feedback: q('Cả hai số hạng đều đổi dấu khi chuyển vế.', 'Both terms change sign when they cross over.') },
                { text: q('b = 7, c = 2', 'b = 7, c = 2'), feedback: q('Lúc này vế phải đã bằng 0 chưa? Con chuyển từng số hạng sang rồi đọc lại.', 'Is the right side 0 yet? Move each term across, then read again.') },
                { text: q('b = −2, c = −7', 'b = −2, c = −7'), feedback: q('Con xem lại số nào đi với x, số nào đứng một mình.', 'Which number goes with x, and which stands alone?') }
              ],
              explain: q('Chuyển 7x và 2 sang vế trái được 3x² − 7x − 2 = 0. Hệ số lấy cả dấu trừ đứng trước.', 'Move 7x and 2 to the left: 3x² − 7x − 2 = 0. The coefficients include the minus signs.')
            }
          },
          { type: 'callout', kind: 'tip', text: q('Thiếu một số hạng thì khỏi cần Δ. Với x² − 11x = 0, con viết x(x − 11) = 0. Với x² = 13, con lấy x = √13 hoặc x = −√13.', 'If a term is missing, you do not need Δ. For x² − 11x = 0, write x(x − 11) = 0. For x² = 13, take x = √13 or x = −√13.') },
          {
            type: 'chain',
            title: q('Dấu của Δ cho biết số nghiệm', 'The sign of Δ counts the roots'),
            items: [
              { svg: picMeet, alt: q('Parabol y = 2x² + 5x − 3 gặp trục Ox tại −3 và 0,5.', 'The parabola y = 2x² + 5x − 3 meets the x-axis at −3 and 0.5.'), text: q('Vẽ y = 2x² + 5x − 3. Chỗ parabol gặp trục Ox có y = 0, nên hoành độ ở đó là nghiệm.', 'Draw y = 2x² + 5x − 3. Where it meets the x-axis, y = 0, so the x-values there are the roots.') },
              { svg: picTwo, alt: q('Parabol y = x² − 4x + 1 cắt trục Ox tại hai điểm, Δ = 12.', 'The parabola y = x² − 4x + 1 crosses the x-axis twice, Δ = 12.'), text: q('Khi Δ > 0, cộng √Δ và trừ √Δ cho hai số khác nhau. Phương trình có hai nghiệm phân biệt.', 'When Δ > 0, adding √Δ and taking it away give different numbers. The equation has two distinct roots.') },
              { svg: picOne, alt: q('Parabol y = x² − 4x + 4 chạm trục Ox tại một điểm, Δ = 0.', 'The parabola y = x² − 4x + 4 touches the x-axis once, Δ = 0.'), text: q('Khi Δ = 0, bước sang hai bên dài 0 nên hai nghiệm trùng nhau. Đó là nghiệm kép x = −b/(2a).', 'When Δ = 0, the step to each side is 0, so the two roots coincide. This is the repeated root x = −b/(2a).') },
              { svg: picNone, alt: q('Parabol y = x² − 4x + 6 nằm hẳn phía trên trục Ox, Δ = −8.', 'The parabola y = x² − 4x + 6 stays above the x-axis, Δ = −8.'), text: q('Khi Δ < 0, không số thực nào có bình phương bằng Δ. Phương trình vô nghiệm, parabol không gặp trục Ox.', 'When Δ < 0, no real number has Δ as its square. There are no real roots, and the parabola misses the x-axis.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Khi b chẵn, con đặt b = 2b′ và tính Δ′ = b′² − ac. Lúc này x = (−b′ ± √Δ′)/a, các số nhỏ hơn nên dễ tính.', 'When b is even, let b = 2b′ and work out Δ′ = b′² − ac. Then x = (−b′ ± √Δ′)/a, with smaller numbers.') },
          { type: 'callout', kind: 'myth', text: q('**Ra vô nghiệm là mình tính sai.** Chưa chắc. Có những phương trình không có nghiệm thực, như x² + 1 = 0. Con tính lại Δ rồi cứ tin kết quả.', '**No real roots means I made a mistake.** Not always. Some equations have none, like x² + 1 = 0. Check Δ again, then trust it.') }
        ]
      },
      summary: {
        figure: { svg: picRows, alt: q('Ba dòng: Δ dương có hai nghiệm, Δ bằng 0 có nghiệm kép, Δ âm vô nghiệm.', 'Three rows: positive Δ, two roots; zero Δ, one repeated root; negative Δ, no real roots.') },
        keyPoints: [
          { svg: picFormula, alt: q('Công thức nghiệm và biệt thức Δ', 'The quadratic formula and the discriminant Δ'), text: q('Khi Δ ≥ 0 thì x = (−b ± √Δ)/(2a).', 'When Δ ≥ 0, x = (−b ± √Δ)/(2a).') },
          { svg: picTwo, alt: q('Parabol cắt trục Ox tại hai điểm', 'A parabola crossing the x-axis twice'), text: q('Δ dương thì phương trình có hai nghiệm phân biệt.', 'A positive discriminant gives two distinct roots.') },
          { svg: picOne, alt: q('Parabol chạm trục Ox tại một điểm', 'A parabola touching the x-axis once'), text: q('Δ bằng 0 thì phương trình có một nghiệm kép.', 'A zero discriminant gives one repeated root.') },
          { svg: picNone, alt: q('Parabol không gặp trục Ox', 'A parabola that misses the x-axis'), text: q('Δ âm thì phương trình vô nghiệm thực.', 'A negative discriminant gives no real roots.') }
        ],
        links: [
          { lesson: 'm8-factoring', note: q('Khi thiếu số hạng c, con đặt nhân tử chung như ở lớp 8 rồi cho từng nhân tử bằng 0.', 'When c is missing, take out the common factor as in grade 8, then set each factor to 0.') },
          { lesson: 'm9-square-roots', note: q('Công thức nghiệm dùng căn bậc hai của Δ. Số âm không có căn bậc hai nên có lúc phương trình vô nghiệm.', 'The formula uses the square root of Δ. A negative number has no real square root, so sometimes there are no real roots.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'linear', type: 'mcq', kind: 'find-error',
            prompt: q('Hà nói (x + 3)² = x² + 4x là phương trình bậc hai vì cả hai vế đều có x². Hà sai ở đâu?', 'Ha says (x + 3)² = x² + 4x is a quadratic equation because both sides have x². Where is the mistake?'),
            options: [
              { text: q('Thu gọn xong thì hệ số của x² bằng 0', 'Once tidied up, the coefficient of x² is 0'), correct: true, feedback: q('Chỉ còn 2x + 9 = 0, là phương trình bậc nhất.', 'Only 2x + 9 = 0 is left, a linear equation.') },
              { text: q('Phương trình bậc hai thì vế phải luôn là số 0', 'A quadratic must already have 0 on the right side'), feedback: q('x² = 4x + 1 cũng có vế phải khác 0. Con chuyển vế thì sao?', 'x² = 4x + 1 does not have 0 on the right either. What if you move the terms?') },
              { text: q('Vế trái là bình phương nên không có số hạng 3x', 'The left side is a square, so it has no 3x term'), feedback: q('Con khai triển (x + 3)² ra xem có mấy số hạng.', 'Expand (x + 3)² and count the terms.') }
            ],
            explain: q('Khai triển được x² + 6x + 9 = x² + 4x. Bớt x² ở hai vế, còn 2x + 9 = 0. Số hạng x² mất hết nên a = 0, không phải phương trình bậc hai.', 'Expanding gives x² + 6x + 9 = x² + 4x. Take x² from both sides and 2x + 9 = 0 is left. The x² term is gone, so a = 0 and it is not a quadratic.')
          },
          {
            id: 'sign', type: 'mcq', kind: 'explain',
            prompt: q('An tính Δ của x² − 3x − 5 = 0 ra 9 − 20 = −11 rồi kết luận vô nghiệm. Vì sao An sai?', 'An works out Δ for x² − 3x − 5 = 0 as 9 − 20 = −11 and says there are no roots. Why is this wrong?'),
            options: [
              { text: q('Vì c âm nên −4ac phải là số dương', 'Because c is negative, −4ac must be positive'), correct: true, feedback: q('Trừ đi một số âm là cộng thêm.', 'Taking away a negative number adds.') },
              { text: q('Vì b âm nên b² phải là số âm, tức −9', 'Because b is negative, b² must be negative, −9'), feedback: q('Con tính (−3) · (−3) rồi so lại.', 'Work out (−3) · (−3) and compare.') },
              { text: q('Vì Δ âm thì vẫn còn một nghiệm kép', 'Because a negative Δ still gives a repeated root'), feedback: q('Nếu Δ âm thật thì √Δ là số nào? Con xem lại phép tính Δ trước đã.', 'If Δ really were negative, what would √Δ be? Look at how Δ was worked out first.') }
            ],
            explain: q('Ở đây a = 1, b = −3, c = −5. Δ = (−3)² − 4 · 1 · (−5) = 9 + 20 = 29 > 0, nên phương trình có hai nghiệm phân biệt.', 'Here a = 1, b = −3, c = −5. Δ = (−3)² − 4 · 1 · (−5) = 9 + 20 = 29 > 0, so there are two distinct roots.')
          },
          {
            id: 'negative', type: 'mcq', kind: 'what-if',
            prompt: q('Parabol y = x² − 8x + 10 cắt trục Ox tại hai điểm. Nếu nâng cả parabol lên 7 đơn vị thì nó gặp trục Ox ở mấy điểm?', 'The parabola y = x² − 8x + 10 crosses the x-axis at two points. If the whole parabola moves up 7 units, at how many points does it meet the x-axis?'),
            options: [
              { text: q('Không còn điểm nào', 'At no points at all'), correct: true, feedback: q('Lúc này Δ đã thành số âm.', 'Δ has become negative.') },
              { text: q('Chỉ còn đúng một điểm', 'At exactly one point'), feedback: q('Một điểm thì Δ phải bằng 0. Con cộng 7 vào c rồi tính lại Δ.', 'One point needs Δ = 0. Add 7 to c and work out Δ again.') },
              { text: q('Vẫn là hai điểm như cũ', 'Still at two points'), feedback: q('Nâng lên thì hai điểm chung chạy lại gần nhau. Con tính xem nâng 7 đơn vị có quá đà không.', 'As it rises, the two points move closer together. Check whether 7 units is too far.') }
            ],
            explain: q('Nâng lên 7 đơn vị thì c từ 10 thành 17. Δ = (−8)² − 4 · 17 = 64 − 68 = −4 < 0, nên parabol mới không gặp trục Ox.', 'Moving up 7 units changes c from 10 to 17. Δ = (−8)² − 4 · 17 = 64 − 68 = −4 < 0, so the new parabola misses the x-axis.')
          },
          {
            id: 'repeat', type: 'mcq', kind: 'explain',
            prompt: q('Bảo giải 4x² − 20x + 25 = 0, tính đúng Δ = 0 rồi trả lời hai nghiệm là 2,5 và −2,5. Vì sao Bảo sai?', 'Bao solves 4x² − 20x + 25 = 0, correctly finds Δ = 0, then answers 2.5 and −2.5. Why is this wrong?'),
            options: [
              { text: q('Dấu ± đứng trước √Δ, không đứng trước −b', 'The ± sign goes before √Δ, not before −b'), correct: true, feedback: q('−b chỉ có một giá trị là 20.', '−b has only one value here, 20.') },
              { text: q('Khi Δ = 0 thì phương trình không có nghiệm', 'When Δ = 0, the equation has no roots'), feedback: q('Con thay x = 2,5 vào vế trái xem được bao nhiêu.', 'Put x = 2.5 into the left side. What do you get?') },
              { text: q('Mẫu số là a nên nghiệm phải là 5 và −5', 'The denominator is a, so they must be 5 and −5'), feedback: q('Con thay x = 5 vào vế trái xem có bằng 0 không.', 'Put x = 5 into the left side. Is it 0?') }
            ],
            explain: q('x = (20 ± 0)/8 nên chỉ có nghiệm kép x = 2,5. Thử x = −2,5 thì vế trái là 25 + 50 + 25 = 100, khác 0.', 'x = (20 ± 0)/8, so the only root is the repeated root x = 2.5. Try x = −2.5: the left side is 25 + 50 + 25 = 100, not 0.')
          },
          {
            id: 'm9-quad-whatif-flip-a', type: 'mcq', kind: 'what-if',
            figure: { svg: picFlip, alt: q('Parabol y = 2x² + x + 3 vẽ nét đứt, nằm phía trên trục Ox. Đồ thị y = −2x² + x + 3 để dấu hỏi.', 'The parabola y = 2x² + x + 3, dashed, lies above the x-axis. The graph y = −2x² + x + 3 is left as a question mark.') },
            prompt: q('Phương trình 2x² + x + 3 = 0 vô nghiệm. Nếu chỉ đổi a = 2 thành a = −2 thì phương trình mới có nghiệm thế nào?', 'The equation 2x² + x + 3 = 0 has no real roots. If only a = 2 changes to a = −2, what roots does the new equation have?'),
            options: [
              { text: q('Hai nghiệm là −1 và 1,5', 'Two roots, −1 and 1.5'), correct: true, feedback: q('Đổi dấu a làm Δ từ âm thành dương.', 'Changing the sign of a turns Δ from negative to positive.') },
              { text: q('Vẫn vô nghiệm như ban đầu', 'Still no real roots'), feedback: q('Số a có mặt trong −4ac. Con tính lại Δ với a = −2.', 'The number a is part of −4ac. Work out Δ again with a = −2.') },
              { text: q('Hai nghiệm là 1 và −1,5', 'Two roots, 1 and −1.5'), feedback: q('Con thay x = 1 vào −2x² + x + 3. Để ý mẫu 2a bây giờ là số âm.', 'Put x = 1 into −2x² + x + 3. Notice that 2a is now negative.') }
            ],
            explain: q('Δ cũ là 1 − 24 = −23. Δ mới là 1 − 4 · (−2) · 3 = 25, nên x = (−1 ± 5)/(−4), tức là −1 và 1,5.', 'The old Δ is 1 − 24 = −23. The new Δ is 1 − 4 · (−2) · 3 = 25, so x = (−1 ± 5)/(−4), which gives −1 and 1.5.')
          }
        ]
      },
      apply: {
        intro: q('Ba câu cuối cần con tự giải phương trình rồi quyết định nghiệm có ý nghĩa gì.', 'In the last three questions, solve the equation yourself, then decide what the roots mean.'),
        questions: [
          {
            id: 'garden', type: 'mcq', kind: 'connect',
            figure: { svg: picTeams, alt: q('Bốn đội là bốn chấm tròn, cứ hai đội nối với nhau bằng một đường, có sáu đường là sáu trận.', 'Four teams drawn as four circles; a line joins every two teams, six lines for six games.') },
            prompt: q('Trong giải bóng của khối 9, hai đội bất kì gặp nhau đúng một trận, nên x đội thì đá x(x − 1)/2 trận. Cả giải có 28 trận. Có bao nhiêu đội?', 'In the grade 9 football cup, every two teams play exactly one game, so x teams play x(x − 1)/2 games. The cup has 28 games. How many teams are there?'),
            options: [
              { text: q('8 đội', '8 teams'), correct: true, feedback: q('Mỗi đội đá 7 trận, và 8 · 7 : 2 = 28.', 'Each team plays 7 games, and 8 · 7 : 2 = 28.') },
              { text: q('7 đội', '7 teams'), feedback: q('Con thay x = 7 vào công thức. Được 28 trận chưa?', 'Put x = 7 into the formula. Do you get 28 games?') },
              { text: q('14 đội', '14 teams'), feedback: q('Con thay x = 14 vào công thức: 14 · 13 : 2 được bao nhiêu trận? Có bằng 28 không?', 'Put x = 14 into the formula: how many games is 14 · 13 : 2? Is it 28?') }
            ],
            explain: q('x(x − 1)/2 = 28 thành x² − x − 56 = 0. Δ = 1 + 224 = 225 = 15², nghiệm là 8 và −7. Số đội không thể âm nên có 8 đội.', 'x(x − 1)/2 = 28 becomes x² − x − 56 = 0. Δ = 1 + 224 = 225 = 15², so the roots are 8 and −7. A number of teams cannot be negative, so there are 8.')
          },
          {
            id: 'roots', type: 'mcq', kind: 'compute',
            prompt: q('Phương trình 3x² − 4x − 4 = 0 có hai nghiệm nào?', 'What are the two roots of 3x² − 4x − 4 = 0?'),
            options: [
              { text: q('2 và −2/3', '2 and −2/3'), correct: true, feedback: q('Thay x = 2 vào thì 12 − 8 − 4 = 0.', 'Put in x = 2: 12 − 8 − 4 = 0.') },
              { text: q('−2 và 2/3', '−2 and 2/3'), feedback: q('Ở đây b = −4. Vậy −b bằng mấy?', 'Here b = −4. So what is −b?') },
              { text: q('4 và −4/3', '4 and −4/3'), feedback: q('Con xem lại mẫu số trong công thức nghiệm.', 'Look again at the denominator in the formula.') }
            ],
            explain: q('Δ = (−4)² − 4 · 3 · (−4) = 16 + 48 = 64. Vậy x = (4 ± 8)/6, tức là 2 và −2/3.', 'Δ = (−4)² − 4 · 3 · (−4) = 16 + 48 = 64. So x = (4 ± 8)/6, which gives 2 and −2/3.')
          },
          {
            id: 'm9-quad-apply-arch-height', type: 'mcq', kind: 'real-world',
            figure: { svg: picArch, alt: q('Mặt trước xe tải cao 3,2 m ở giữa cổng vòm y = −0,2x² + 5. Bề ngang xe chỉ vẽ minh hoạ.', 'The front of a 3.2 m tall lorry in the middle of the arch y = −0.2x² + 5. The lorry width is only a sketch.') },
            prompt: q('Cổng vòm có dạng y = −0,2x² + 5, tính bằng mét, trục Ox là mặt đường. Xe thùng cao 3,2 m chạy đúng giữa cổng. Thùng xe phải hẹp hơn bao nhiêu mét mới lọt?', 'An arch follows y = −0.2x² + 5, in metres, with the road as the x-axis. A box lorry 3.2 m tall drives through the exact middle. The box must be narrower than how many metres to fit?'),
            options: [
              { text: q('6 m', '6 m'), correct: true, feedback: q('Hai nghiệm là hai mép vòm ở hai bên trục giữa.', 'The two roots are the two sides of the arch, left and right of the middle.') },
              { text: q('3 m', '3 m'), feedback: q('Xe chạy giữa cổng nên có cả nửa trái và nửa phải. Con đã tính mấy nửa?', 'The lorry is in the middle, so it has a left half and a right half. How many did you count?') },
              { text: q('10 m', '10 m'), feedback: q('Đó là bề rộng ở sát mặt đường. Nóc xe cao 3,2 m, vòm ở đó đã hẹp lại rồi.', 'That is the width at road level. The top of the box is 3.2 m up, where the arch is already narrower.') }
            ],
            explain: q('Cho y = 3,2 thì −0,2x² + 5 = 3,2, nên x² = 9 và x = 3 hoặc x = −3. Ở độ cao đó lòng cổng rộng 3 − (−3) = 6 m. Lần này cả hai nghiệm đều dùng được.', 'Set y = 3.2: −0.2x² + 5 = 3.2, so x² = 9 and x = 3 or x = −3. At that height the arch is 3 − (−3) = 6 m wide. This time both roots are used.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'form', front: q('Dạng chuẩn của phương trình bậc hai là gì?', 'What is the standard form of a quadratic equation?'), back: q('ax² + bx + c = 0 với a khác 0.', 'ax² + bx + c = 0 with nonzero a.') },
          { id: 'delta', front: q('Tính biệt thức thế nào?', 'How do you calculate the discriminant?'), back: q('Tính Δ = b² − 4ac.', 'Calculate Δ = b² − 4ac.') },
          { id: 'pos', front: q('Δ dương cho mấy nghiệm thực?', 'How many real roots when Δ is positive?'), back: q('Hai nghiệm phân biệt.', 'Two distinct real roots.') },
          { id: 'zero', front: q('Khi Δ bằng 0, nghiệm là gì?', 'What is the root when Δ is zero?'), back: q('Nghiệm kép x = −b/(2a).', 'The repeated root is x = −b/(2a).') },
          { id: 'neg', front: q('Vì sao Δ âm thì vô nghiệm thực?', 'Why are there no real roots when Δ is negative?'), back: q('Số âm không có căn bậc hai thực.', 'A negative number has no real square root.') }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

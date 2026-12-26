/* Luyện kĩ năng Toán 8 học kì 2, phần xác suất và hình học (chương VIII, IX, X): 10 kĩ năng, mỗi kĩ năng 2 câu
 * (de1 thông hiểu, de2 vận dụng), 20 câu, 2 bộ. Chương VIII và X mỗi chương chỉ có 4 câu nên gộp thành một bộ.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan7-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Số liệu, tình huống tự soạn, không lấy của SGK và không trùng câu trong bài. Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ, chỉ có số, đơn vị và tên điểm (dùng chung cho vi và en), không ghi đáp số.
 * Kiểm: tests/drills-toan8-hinh-xac-suat.test.js (tính lại đáp số, đo hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  /** Chữ có đường chân tại P. */
  function text(P, s, opt) {
    opt = opt || {};
    return '<text x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (opt.color || INK) + '">' + s + '</text>';
  }
  function poly(pts, fill) {
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function dot(P) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="4" fill="' + INK + '"/>'; }
  /** Kí hiệu góc vuông tại V (hai cạnh hướng về P và Q). */
  function right(V, P, Q) {
    function u(T) { var L = Math.hypot(T[0] - V[0], T[1] - V[1]); return [(T[0] - V[0]) / L * 13, (T[1] - V[1]) / L * 13]; }
    var a = u(P), b = u(Q);
    return '<path d="M' + f(V[0] + a[0]) + ' ' + f(V[1] + a[1]) + ' L' + f(V[0] + a[0] + b[0]) + ' ' + f(V[1] + a[1] + b[1]) + ' L' + f(V[0] + b[0]) + ' ' + f(V[1] + b[1]) +
      '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  var FIG = {};
  (function () {
    /* AB = 4, BC = 6, CA = 5 và MN = 10, NP = 8, PM = 12: cùng tỉ lệ 16 đơn vị hình cho 1 cm. Tam giác lớn vẽ lật lại. */
    var u = 16, x = 2.25 * u, h = Math.sqrt(16 - 2.25 * 2.25) * u;
    var B = [40, 205], C = [40 + 6 * u, 205], A = [40 + x, 205 - h], M = [186, 205], P = [186 + 12 * u, 205], N = [P[0] - 2 * x, 205 - 2 * h];
    var s = poly([A, B, C], FILL) + poly([M, N, P], FILL);
    s += text([A[0], A[1] - 12], 'A') + text([B[0] - 14, 224], 'B') + text([C[0] + 12, 224], 'C');
    s += text([M[0] - 6, 230], 'M') + text([N[0], N[1] - 12], 'N') + text([P[0] + 8, 230], 'P');
    s += text([44, 174], '4', { color: BLUE }) + text([117, 172], '5', { color: BLUE }) + text([88, 230], '6', { color: BLUE });
    s += text([228, 146], '10', { color: BLUE }) + text([355, 146], '8', { color: BLUE }) + text([282, 230], '12', { color: BLUE });
    FIG['m8-sm-cases-de1'] = svg(245, s, 'Tam giác ABC có AB = 4 cm, BC = 6 cm, CA = 5 cm; tam giác MNP lớn hơn có MN = 10 cm, NP = 8 cm, PM = 12 cm.',
      'Triangle ABC with AB = 4 cm, BC = 6 cm, CA = 5 cm; a larger triangle MNP with MN = 10 cm, NP = 8 cm, PM = 12 cm.');
  })();
  (function () {
    /* AB = 12, AC = 9, AD = 3, AE = 4, góc A = 50°. */
    var u = 19, A = [215, 38], a = 238 * Math.PI / 180, b = 288 * Math.PI / 180;
    function on(r, t) { return [A[0] + r * u * Math.cos(t), A[1] - r * u * Math.sin(t)]; }
    var B = on(12, a), D = on(3, a), C = on(9, b), E = on(4, b);
    var s = poly([A, B, C], FILL) + line(D, E, { color: BLUE }) + dot(D) + dot(E);
    s += text([A[0], A[1] - 12], 'A') + text([B[0] - 14, B[1] + 14], 'B') + text([C[0] + 14, C[1] + 14], 'C') + text([D[0] - 16, D[1] + 4], 'D') + text([E[0] + 16, E[1] + 6], 'E');
    FIG['m8-sm-cases-de2'] = svg(255, s, 'Tam giác ABC, điểm D nằm trên cạnh AB, điểm E nằm trên cạnh AC, đoạn DE nối hai điểm đó.', 'Triangle ABC with D on side AB, E on side AC, and segment DE joining them.');
  })();
  (function () {
    /* AM = 30, MB = 20, BC = 75: 3,6 đơn vị hình cho 1 cm; MN // BC. */
    var u = 3.6, B = [75, 185], C = [75 + 75 * u, 185], A = [B[0] + 120, 185 - Math.sqrt(180 * 180 - 120 * 120)];
    function at(P, Q, t) { return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; }
    var M = at(A, B, 0.6), N = at(A, C, 0.6);
    var s = poly([A, B, C], FILL) + line(M, N, { color: BLUE }) + dot(M) + dot(N);
    s += text([A[0], A[1] - 12], 'A') + text([B[0] - 14, 206], 'B') + text([C[0] + 12, 206], 'C') + text([M[0] - 16, M[1] - 2], 'M') + text([N[0] + 14, N[1] - 6], 'N');
    s += text([143, 82], '30 cm', { anchor: 'end' }) + text([82, 160], '20 cm', { anchor: 'end' }) + text([210, 212], '75 cm') + text([(M[0] + N[0]) / 2, M[1] - 9], '?', { color: RED });
    FIG['m8-sm-ratio-de2'] = svg(225, s, 'Tam giác ABC có MN song song với BC, M trên AB, N trên AC; AM = 30 cm, MB = 20 cm, BC = 75 cm, MN chưa biết.',
      'Triangle ABC with MN parallel to BC, M on AB and N on AC; AM = 30 cm, MB = 20 cm, BC = 75 cm, MN unknown.');
  })();
  (function () {
    /* Tủ 240 × 44 nằm trên sàn, trần cao 242: 0,85 đơn vị hình cho 1 cm. */
    var u = 0.85, y = 235, x = 70, c = y - 242 * u, s = '';
    s += line([20, y], [385, y], { w: 4 }) + line([20, c], [385, c], { w: 4 });
    s += poly([[x, y - 44 * u], [x + 240 * u, y - 44 * u], [x + 240 * u, y], [x, y]], FILL);
    s += text([x + 120 * u, y - 44 * u - 12], '240 cm') + text([x - 6, y - 11], '44 cm', { anchor: 'end' });
    s += line([350, c + 5], [350, y - 5], { w: 2, color: SOFT }) + line([344, c + 14], [350, c + 5], { w: 2, color: SOFT }) + line([356, c + 14], [350, c + 5], { w: 2, color: SOFT });
    s += line([344, y - 14], [350, y - 5], { w: 2, color: SOFT }) + line([356, y - 14], [350, y - 5], { w: 2, color: SOFT }) + text([340, 125], '242 cm', { anchor: 'end' });
    FIG['m8-py-apply-de2'] = svg(250, s, 'Nhìn từ bên cạnh: chiếc tủ hình chữ nhật 240 cm × 44 cm đang nằm trên sàn, trần nhà cách sàn 242 cm.', 'Side view: a 240 cm by 44 cm rectangular cupboard lies on the floor; the ceiling is 242 cm above the floor.');
  })();
  (function () {
    /* BH = 2, HC = 8: 30 đơn vị hình cho 1 m. */
    var B = [50, 165], C = [350, 165], H = [110, 165], A = [110, 45];
    var s = poly([A, B, C], FILL) + line(A, H, { color: BLUE }) + right(A, B, C) + right(H, A, C) + dot(H);
    s += text([110, 33], 'A') + text([34, 176], 'B') + text([367, 176], 'C') + text([110, 192], 'H') + text([76, 192], '2 m') + text([230, 192], '8 m') + text([122, 118], '?', { color: RED });
    FIG['m8-sr-right-de2'] = svg(205, s, 'Tam giác ABC vuông tại A, AH vuông góc với BC tại H, BH = 2 m, HC = 8 m, AH chưa biết.', 'Triangle ABC with a right angle at A; AH is perpendicular to BC at H, BH = 2 m, HC = 8 m, AH unknown.');
  })();
  (function () {
    /* Hình chóp tứ giác đều cạnh đáy 6, cạnh bên 5 nên cao √7; chiếu song song: x + 0,55y sang ngang, z + 0,25y lên trên. */
    var u = 37;
    function pr(x, y, z) { return [205 + u * (x + 0.55 * y), 130 - u * (z + 0.25 * y)]; }
    var S = pr(0, 0, Math.sqrt(7)), P = pr(-3, -3, 0), Q = pr(3, -3, 0), R = pr(3, 3, 0), T = pr(-3, 3, 0);
    var s = poly([S, P, Q], FILL) + poly([S, Q, R], '#bae6fd') + line(T, S, { dash: true, w: 2, color: SOFT }) + line(T, P, { dash: true, w: 2, color: SOFT }) + line(T, R, { dash: true, w: 2, color: SOFT });
    s += text([100, 90], '5 m', { anchor: 'end' }) + text([(P[0] + Q[0]) / 2, P[1] + 25], '6 m');
    FIG['m8-pm-area-de2'] = svg(200, s, 'Mái chòi hình chóp tứ giác đều, cạnh đáy 6 m, cạnh bên 5 m.', 'A roof shaped like a regular square pyramid with base edge 6 m and lateral edge 5 m.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 2 câu, một câu kiểm tra con hiểu ý chính, một câu dùng ý đó vào tình huống mới.', en: 'Two questions per skill: one checks the main idea, one uses it in a new situation.' };
  var PR = 'm8-probability', PM = 'm8-pyramids', SM = 'm8-similar', PY = 'm8-pythagoras', SR = 'm8-similar-right';

  KL.toan8HinhXacSuatDrills = [
    { id: 'toan8-xac-suat-hinh-chop', title: { vi: 'Toán 8 kì 2 · Xác suất và hình chóp đều', en: 'Maths 8 term 2 · Probability and regular pyramids' }, goal: GOAL,
      reviews: [PR, PM],
      levels: [
        { key: 'm8-pr-classic', title: { vi: 'Tính xác suất khi các kết quả đồng khả năng', en: 'Probability with equally likely outcomes' }, count: 2 },
        { key: 'm8-pr-experiment', title: { vi: 'Tính và dùng xác suất thực nghiệm', en: 'Finding and using experimental probability' }, count: 2 },
        { key: 'm8-pm-area', title: { vi: 'Tính diện tích xung quanh hình chóp đều', en: 'Lateral area of a regular pyramid' }, count: 2 },
        { key: 'm8-pm-volume', title: { vi: 'Dùng công thức thể tích hình chóp đều', en: 'Using the volume formula of a regular pyramid' }, count: 2 }],
      questions: [
        q('m8-pr-classic-de1', 'compute', 'm8-pr-classic', PR,
          'Hộp có 4 bút xanh, 6 bút đỏ, 5 bút đen cùng kích thước, cùng khối lượng. Lấy ngẫu nhiên một bút. Xác suất lấy được bút **không phải màu đỏ** là bao nhiêu?',
          'A box holds 4 blue, 6 red and 5 black pens of the same size and mass. One pen is taken at random. What is the probability that it is **not red**?',
          [
            o('2/3', '2/3', 'Số bút mỗi màu khác nhau nên ba màu không đồng khả năng. Con hãy đếm từng chiếc bút, đừng đếm màu.', 'The colours have different numbers of pens, so they are not equally likely. Count pens, not colours.'), // lỗi: 2 màu trong 3 màu
            o('2/5', '2/5', 'Đây là xác suất lấy được bút đỏ. Con đọc lại xem đề hỏi biến cố nào.', 'This is the probability of taking a red pen. Check which event the question asks about.'), // lỗi: tính cho bút đỏ
            o('3/5', '3/5', 'Có 4 + 5 = 9 bút không đỏ trong 15 bút, nên xác suất là 9/15 = 3/5.', 'There are 4 + 5 = 9 pens that are not red out of 15, so the probability is 9/15 = 3/5.', true),
            o('3/2', '3/2', 'Xác suất không thể lớn hơn 1. Tỉ số này so bút không đỏ với bút đỏ, con cần so với tổng số bút.', 'A probability cannot be above 1. This compares non-red pens with red ones; compare with all the pens.') // lỗi: 9 : 6
          ],
          'Mọi chiếc bút đều có khả năng được lấy như nhau. Có 15 kết quả có thể, 9 kết quả thuận lợi, nên xác suất là 9/15 = 3/5.',
          'Every pen is equally likely to be taken. There are 15 possible outcomes and 9 favourable ones, so the probability is 9/15 = 3/5.'),
        q('m8-pr-classic-de2', 'find-error', 'm8-pr-classic', PR,
          'Rút ngẫu nhiên một thẻ trong 30 thẻ cùng loại, đánh số từ 1 đến 30. Lan thấy có 15 số chia hết cho 2, có 6 số chia hết cho 5. Lan tính xác suất rút được số chia hết cho 2 **hoặc** cho 5 là 21/30. Lan nhầm ở đâu?',
          'One card is drawn at random from 30 identical cards numbered 1 to 30. Lan sees 15 multiples of 2 and 6 multiples of 5. She says the probability of a multiple of 2 **or** 5 is 21/30. What is her mistake?',
          [
            o('Đếm hai lần các số 10, 20, 30', 'Counting 10, 20 and 30 twice', 'Ba số 10, 20, 30 chia hết cho cả 2 và 5. Chỉ có 15 + 6 − 3 = 18 kết quả thuận lợi.', 'The numbers 10, 20 and 30 are multiples of both 2 and 5. There are only 15 + 6 − 3 = 18 favourable outcomes.', true),
            o('Đếm thiếu các số chia hết cho 5', 'Missing some multiples of 5', 'Các số chia hết cho 5 là 5, 10, 15, 20, 25, 30, đủ 6 số. Con thử xem có số nào nằm trong cả hai nhóm không.', 'The multiples of 5 are 5, 10, 15, 20, 25, 30, so 6 is right. Check whether any number is in both groups.'), // lỗi: nghi phép đếm đúng
            o('Phải lấy 15 nhân 6, không lấy tổng', 'Adding 15 and 6, not multiplying', '15 × 6 = 90, lớn hơn cả số thẻ trong hộp. Con hãy viết các số thuận lợi ra, mỗi số chỉ viết một lần.', '15 × 6 = 90 is more than the number of cards. List the favourable numbers, writing each one only once.'), // lỗi: nhân thay cho cộng
            o('Phải chia cho 21, không chia cho 30', 'Dividing by 30, not by 21', 'Mẫu số là số kết quả có thể, tức là đủ 30 thẻ. Con kiểm tra lại cách đếm ở tử số.', 'The denominator is the number of possible outcomes, all 30 cards. Check the counting in the numerator.') // lỗi: nhầm mẫu số
          ],
          'Có 18 số chia hết cho 2 hoặc cho 5, nên xác suất đúng là 18/30 = 3/5. Khi gộp hai nhóm, mỗi kết quả chỉ được đếm một lần.',
          'There are 18 multiples of 2 or 5, so the correct probability is 18/30 = 3/5. When you join two groups, count each outcome once.'),
        q('m8-pr-experiment-de1', 'compute', 'm8-pr-experiment', PR,
          'Giả sử một trạm quan sát thời tiết ghi lại 90 ngày, gồm 36 ngày không mưa, 45 ngày mưa nhỏ, 9 ngày mưa to. Xác suất thực nghiệm của biến cố “Trong ngày có mưa” là bao nhiêu?',
          'Suppose a weather station records 90 days: 36 dry days, 45 days of light rain and 9 days of heavy rain. What is the experimental probability of the event “It rains that day”?',
          [
            o('0,5', '0.5', 'Tỉ số 45/90 mới tính những ngày mưa nhỏ. Con xem còn nhóm ngày nào cũng có mưa.', 'The ratio 45/90 only covers light rain. Look for another group of rainy days.'), // lỗi: bỏ sót mưa to
            o('0,6', '0.6', 'Có 45 + 9 = 54 ngày mưa trong 90 ngày, nên tỉ số là 54/90 = 0,6.', 'It rained on 45 + 9 = 54 of the 90 days, so the ratio is 54/90 = 0.6.', true),
            o('0,4', '0.4', 'Tỉ số 36/90 là của những ngày không mưa. Con hãy đếm những ngày biến cố xảy ra.', 'The ratio 36/90 belongs to the dry days. Count the days on which the event happened.'), // lỗi: tính biến cố ngược lại
            o('1,5', '1.5', 'Xác suất thực nghiệm không thể lớn hơn 1. Con cần chia cho tổng số ngày theo dõi, không chia cho số ngày khô.', 'An experimental probability cannot be above 1. Divide by all the recorded days, not by the dry days.') // lỗi: 54 : 36
          ],
          'Xác suất thực nghiệm bằng số lần biến cố xảy ra chia cho tổng số lần theo dõi. Ở đây là (45 + 9) : 90 = 0,6.',
          'Experimental probability is the number of times the event happened divided by the total number of observations: (45 + 9) ÷ 90 = 0.6.'),
        q('m8-pr-experiment-de2', 'real-world', 'm8-pr-experiment', PR,
          'Giả sử Nam gieo hai loại hạt trong cùng điều kiện. Loại A có 45 hạt nảy mầm, loại B có 60 hạt nảy mầm. Nam nói loại B dễ nảy mầm hơn. Muốn kiểm tra lời Nam, con cần biết thêm điều gì?',
          'Suppose Nam sows two kinds of seed in the same conditions. 45 seeds of kind A sprout and 60 seeds of kind B sprout. He says kind B sprouts more easily. What else do you need to know to check this?',
          [
            o('Tổng số hạt nảy mầm của cả hai loại', 'The total number of sprouted seeds', 'Tổng này là 45 + 60, đề đã cho đủ rồi. Con nghĩ xem tỉ lệ nảy mầm của mỗi loại còn thiếu số nào.', 'That total is 45 + 60, which is already given. Think about which number is missing from each sprouting rate.'), // lỗi: gộp hai loại
            o('Số hạt mỗi loại còn lại trong gói', 'The number of seeds left in each pack', 'Hạt chưa gieo thì không nằm trong thí nghiệm. Con chỉ xét những hạt Nam đã theo dõi.', 'Unsown seeds are not part of the experiment. Look only at the seeds Nam observed.'), // lỗi: lấy nhầm số liệu ngoài thực nghiệm
            o('Không cần gì thêm, vì 60 lớn hơn 45', 'Nothing more, because 60 is above 45', 'Loại nào được gieo nhiều hơn cũng có thể nảy mầm nhiều hơn. Con cần so tỉ số, không so riêng số hạt nảy mầm.', 'A kind may have more sprouts just because more seeds were sown. Compare ratios, not only the sprouts.'), // lỗi: so số lần, không so tỉ số
            o('Số hạt mỗi loại mà Nam đã đem gieo', 'The number of seeds sown of each kind', 'Có số hạt đã gieo thì mới tính được xác suất thực nghiệm của từng loại để so sánh.', 'With the numbers sown, you can find the experimental probability for each kind and compare them.', true)
          ],
          'Xác suất thực nghiệm cần cả số lần biến cố xảy ra lẫn tổng số lần thử. Ví dụ gieo 50 hạt A và 100 hạt B thì A nảy mầm 0,9 còn B chỉ 0,6.',
          'Experimental probability needs both the number of successes and the number of trials. For example, with 50 seeds of A and 100 of B, the rates are 0.9 for A but only 0.6 for B.'),
        q('m8-pm-area-de1', 'compute', 'm8-pm-area', PM,
          'Một hình chóp **tam giác** đều có cạnh đáy 10 cm, trung đoạn 7 cm. Diện tích xung quanh của hình chóp bằng bao nhiêu?',
          'A regular **triangular** pyramid has base edge 10 cm and slant height 7 cm. What is its lateral area?',
          [
            o('105 cm²', '105 cm²', 'Nửa chu vi đáy là 3 · 10 : 2 = 15 cm, nhân với trung đoạn 7 cm được 105 cm².', 'Half the base perimeter is 3 · 10 ÷ 2 = 15 cm; times the slant height 7 cm gives 105 cm².', true),
            o('210 cm²', '210 cm²', 'Tích của cả chu vi đáy với trung đoạn coi mỗi mặt bên như hình chữ nhật. Mặt bên ở đây là tam giác, con tính lại diện tích một mặt.', 'The whole perimeter times the slant height treats each face as a rectangle. The faces are triangles, so find the area of one face again.'), // lỗi: quên lấy nửa chu vi
            o('140 cm²', '140 cm²', 'Kết quả này ứng với bốn mặt bên. Con đếm lại số cạnh đáy của hình chóp trong đề.', 'This matches four lateral faces. Count the base edges of the pyramid in the question again.'), // lỗi: tưởng đáy là hình vuông
            o('35 cm²', '35 cm²', 'Đó mới là diện tích một mặt bên. Con xem hình chóp có tất cả bao nhiêu mặt bên như thế.', 'That is the area of just one lateral face. See how many such faces the pyramid has.') // lỗi: chỉ tính một mặt bên
          ],
          'Mỗi mặt bên là tam giác có diện tích 10 · 7 : 2 = 35 cm². Có 3 mặt bên bằng nhau nên diện tích xung quanh là 3 · 35 = 105 cm².',
          'Each lateral face is a triangle of area 10 · 7 ÷ 2 = 35 cm². There are 3 equal faces, so the lateral area is 3 · 35 = 105 cm².'),
        q('m8-pm-area-de2', 'real-world', 'm8-pm-area', PM,
          'Giả sử mái một chòi nghỉ có dạng hình chóp tứ giác đều, cạnh đáy 6 m, **cạnh bên** 5 m. Bỏ qua các mép ghép, cần bao nhiêu mét vuông tôn để lợp bốn mặt bên?',
          'Suppose the roof of a shelter is a regular square pyramid with base edge 6 m and **lateral edge** 5 m. Ignoring overlaps, how many square metres of sheet metal cover the four lateral faces?',
          [
            o('60 m²', '60 m²', 'Phép tính 12 · 5 dùng cạnh bên thay cho trung đoạn. Trung đoạn vuông góc với cạnh đáy, con cần tính đoạn này trước.', 'The product 12 · 5 uses the lateral edge as the slant height. The slant height is perpendicular to the base edge; find it first.'), // lỗi: lấy cạnh bên làm trung đoạn
            o('84 m²', '84 m²', 'Diện tích này gồm cả mặt đáy hình vuông. Con đọc lại xem đề cần lợp những mặt nào.', 'This area includes the square base. Check again which faces need covering.'), // lỗi: cộng cả đáy (toàn phần)
            o('48 m²', '48 m²', 'Trung đoạn là √(5² − 3²) = 4 m, nên diện tích xung quanh là 12 · 4 = 48 m².', 'The slant height is √(5² − 3²) = 4 m, so the lateral area is 12 · 4 = 48 m².', true),
            o('96 m²', '96 m²', 'Mỗi mặt bên là tam giác, không phải hình chữ nhật. Con kiểm tra lại bước lấy nửa chu vi đáy.', 'Each face is a triangle, not a rectangle. Check the step that takes half the base perimeter.') // lỗi: quên lấy nửa chu vi
          ],
          'Mỗi mặt bên là tam giác cân, trung đoạn chia cạnh đáy thành hai phần 3 m. Theo định lí Pythagore, trung đoạn dài 4 m. Bốn mặt có diện tích 4 · (6 · 4 : 2) = 48 m².',
          'Each face is an isosceles triangle, and the slant height cuts the base edge into two 3 m parts. By the Pythagorean theorem it is 4 m long. The four faces have area 4 · (6 · 4 ÷ 2) = 48 m².', FIG['m8-pm-area-de2']),
        q('m8-pm-volume-de1', 'compute', 'm8-pm-volume', PM,
          'Một hình chóp tam giác đều có thể tích 72 cm³, diện tích đáy 24 cm². Chiều cao của hình chóp bằng bao nhiêu?',
          'A regular triangular pyramid has volume 72 cm³ and base area 24 cm². What is its height?',
          [
            o('3 cm', '3 cm', 'Phép chia 72 : 24 cho chiều cao của hình lăng trụ. Công thức thể tích hình chóp còn có hệ số 1/3, con dùng thêm hệ số đó.', 'Dividing 72 by 24 gives the height of a prism. The pyramid formula also has a factor of 1/3; bring it in.'), // lỗi: quên 1/3
            o('1 cm', '1 cm', 'Thử lại, chiều cao 1 cm chỉ cho thể tích 8 cm³. Con xem lại, khi tìm h từ V = 1/3 · S · h thì cần nhân hay chia cho 3.', 'Check it: a height of 1 cm gives only 8 cm³. When finding h from V = 1/3 · S · h, decide whether to multiply or divide by 3.'), // lỗi: chia cho 3 thay vì nhân
            o('27 cm', '27 cm', 'Thử lại, chiều cao 27 cm cho thể tích 216 cm³, lớn hơn đề cho. Con kiểm tra xem hệ số 3 đã bị dùng mấy lần.', 'Check it: a height of 27 cm gives 216 cm³, more than the volume given. See how many times you used the factor 3.'), // lỗi: nhân 3 hai lần
            o('9 cm', '9 cm', 'Từ V = 1/3 · S · h suy ra h = 3V : S = 216 : 24 = 9 cm.', 'From V = 1/3 · S · h we get h = 3V ÷ S = 216 ÷ 24 = 9 cm.', true)
          ],
          'Thể tích hình chóp là V = 1/3 · S · h, nên h = 3V : S = 3 · 72 : 24 = 9 cm. Thử lại 1/3 · 24 · 9 = 72.',
          'The volume of a pyramid is V = 1/3 · S · h, so h = 3V ÷ S = 3 · 72 ÷ 24 = 9 cm. Check: 1/3 · 24 · 9 = 72.'),
        q('m8-pm-volume-de2', 'real-world', 'm8-pm-volume', PM,
          'Giả sử một chiếc phễu bịt kín đầu nhọn, lòng phễu có dạng hình chóp tứ giác đều, miệng là hình vuông cạnh 12 cm, sâu 10 cm. Phễu đầy nước. Đổ hết nước sang một hộp rỗng đủ cao, đáy trong là hình chữ nhật 10 cm × 8 cm. Nước trong hộp sâu bao nhiêu?',
          'Suppose a funnel with its tip sealed is a regular square pyramid inside, with a 12 cm square opening and depth 10 cm. It is full of water. All the water is poured into an empty box, tall enough, with a 10 cm × 8 cm rectangular base inside. How deep is the water in the box?',
          [
            o('18 cm', '18 cm', 'Tích 12² · 10 là thể tích hình hộp cùng đáy, cùng chiều cao với phễu. Con tính lại lượng nước mà hình chóp chứa được.', 'The product 12² · 10 is the volume of a box with the same base and height as the funnel. Find how much the pyramid really holds.'), // lỗi: quên 1/3
            o('6 cm', '6 cm', 'Phễu chứa 1/3 · 12² · 10 = 480 cm³ nước. Chia cho đáy hộp 80 cm² được 6 cm.', 'The funnel holds 1/3 · 12² · 10 = 480 cm³. Dividing by the box base, 80 cm², gives 6 cm.', true),
            o('9 cm', '9 cm', 'Kết quả này ứng với hệ số 1/2, là hệ số của diện tích tam giác. Con nhớ lại hệ số trong thể tích hình chóp.', 'This matches a factor of 1/2, which belongs to the area of a triangle. Recall the factor in the volume of a pyramid.'), // lỗi: 1/2 thay cho 1/3
            o('2 cm', '2 cm', 'Kết quả này ứng với việc nhân chu vi miệng phễu 48 cm. Thể tích cần diện tích đáy, con tính lại số đó.', 'This matches using the perimeter of the opening, 48 cm. Volume needs the base area, so work that out again.') // lỗi: dùng chu vi đáy
          ],
          'Lượng nước không đổi khi đổ sang hộp. Thể tích nước là 1/3 · 144 · 10 = 480 cm³, đáy hộp rộng 80 cm², nên nước sâu 480 : 80 = 6 cm.',
          'The amount of water stays the same. Its volume is 1/3 · 144 · 10 = 480 cm³ and the box base is 80 cm², so the water is 480 ÷ 80 = 6 cm deep.')
      ] },
    { id: 'toan8-tam-giac-dong-dang', title: { vi: 'Toán 8 kì 2 · Tam giác đồng dạng và định lí Pythagore', en: 'Maths 8 term 2 · Similar triangles and the Pythagorean theorem' }, goal: GOAL,
      reviews: [SM, PY, SR],
      levels: [
        { key: 'm8-sm-cases', title: { vi: 'Nhận ra hai tam giác đồng dạng', en: 'Recognising similar triangles' }, count: 2 },
        { key: 'm8-sm-ratio', title: { vi: 'Dùng tỉ số đồng dạng để tính độ dài', en: 'Using the similarity ratio to find lengths' }, count: 2 },
        { key: 'm8-py-theorem', title: { vi: 'Dùng định lí Pythagore đúng cạnh huyền', en: 'Using the Pythagorean theorem with the right hypotenuse' }, count: 2 },
        { key: 'm8-py-apply', title: { vi: 'Dùng định lí Pythagore đảo và giải bài toán thật', en: 'Using the converse and solving real problems' }, count: 2 },
        { key: 'm8-sr-right', title: { vi: 'Nhận ra và dùng tam giác vuông đồng dạng', en: 'Recognising and using similar right triangles' }, count: 2 },
        { key: 'm8-sr-figures', title: { vi: 'Nhận ra hình đồng dạng, phóng to không méo', en: 'Similar figures and enlarging without distortion' }, count: 2 }],
      questions: [
        q('m8-sm-cases-de1', 'explain', 'm8-sm-cases', SM,
          'Hai tam giác trên hình có độ dài các cạnh tính bằng xăng-ti-mét. Cách viết nào đúng thứ tự đỉnh?',
          'The side lengths of the two triangles are in centimetres. Which statement lists the vertices in the correct order?',
          [
            o('△ABC ∽ △MNP', '△ABC ∽ △MNP', 'Cách viết này ghép AB = 4 với MN = 10, BC = 6 với NP = 8, hai tỉ số không bằng nhau. Con ghép cạnh ngắn nhất với cạnh ngắn nhất trước.', 'This pairs AB = 4 with MN = 10 and BC = 6 with NP = 8, and the ratios differ. Pair the shortest sides first.'), // lỗi: chép theo thứ tự chữ cái
            o('△ABC ∽ △NPM', '△ABC ∽ △NPM', 'AB : NP = 4 : 8, BC : PM = 6 : 12, CA : MN = 5 : 10, cả ba tỉ số bằng 1/2.', 'AB : NP = 4 : 8, BC : PM = 6 : 12 and CA : MN = 5 : 10; all three ratios equal 1/2.', true),
            o('△ABC ∽ △PNM', '△ABC ∽ △PNM', 'Cạnh ngắn nhất đã ghép đúng, nhưng BC = 6 lại ghép với NM = 10. Con xem đỉnh chung của cạnh ngắn nhất và cạnh dài nhất.', 'The shortest sides are paired, but BC = 6 is matched with NM = 10. Look at the vertex shared by the shortest and longest sides.'), // lỗi: đảo hai đỉnh của cạnh ngắn nhất
            o('△ABC ∽ △NMP', '△ABC ∽ △NMP', 'Cách viết này ghép AB = 4 với NM = 10 và CA = 5 với PN = 8. Con xếp ba cạnh mỗi tam giác từ ngắn đến dài rồi ghép lại.', 'This pairs AB = 4 with NM = 10 and CA = 5 with PN = 8. Order the sides of each triangle from short to long, then pair again.') // lỗi: chỉ đúng đỉnh A
          ],
          'Xếp cạnh từ ngắn đến dài ta có 4, 5, 6 và 8, 10, 12, các tỉ số đều bằng 1/2. Vì AB ứng với NP, BC ứng với PM nên A ứng với N, B ứng với P, C ứng với M.',
          'From short to long the sides are 4, 5, 6 and 8, 10, 12, with every ratio equal to 1/2. AB matches NP and BC matches PM, so A matches N, B matches P and C matches M.', FIG['m8-sm-cases-de1']),
        q('m8-sm-cases-de2', 'find-error', 'm8-sm-cases', SM,
          'Trên hình, AB = 12 cm, AC = 9 cm, AD = 3 cm, AE = 4 cm. Hoa tính AD : AB = 1/4 và AE : AC = 4/9 rồi kết luận tam giác có ba đỉnh A, D, E không đồng dạng với tam giác ABC. Hoa nhầm ở đâu?',
          'In the figure AB = 12 cm, AC = 9 cm, AD = 3 cm and AE = 4 cm. Hoa finds AD : AB = 1/4 and AE : AC = 4/9, then says the triangle with vertices A, D, E is not similar to triangle ABC. What is her mistake?',
          [
            o('Hoa tính sai tỉ số AE : AC, phải là 9/4', 'She got AE : AC wrong, it should be 9/4', 'AE : AC = 4 : 9 là đúng. Con thử xem còn cách ghép cạnh nào khác quanh góc A.', 'AE : AC = 4 : 9 is correct. See if the sides around angle A can be paired in another way.'), // lỗi: nghi phép tính đúng
            o('Hoa phải đo thêm DE và BC mới kết luận được', 'She has to measure DE and BC before deciding', 'Hai tam giác đã có chung góc A nằm giữa các cạnh đã biết. Con dùng trường hợp cạnh – góc – cạnh thì chưa cần cạnh thứ ba.', 'The triangles share angle A between the known sides. With side–angle–side you do not need the third side.'), // lỗi: chỉ nhớ c.c.c
            o('Hoa không nhầm, vì DE không song song với BC', 'No mistake, because DE is not parallel to BC', 'DE song song với BC chỉ là một cách tạo ra tam giác đồng dạng. Con thử lật tam giác nhỏ lại rồi so tỉ số.', 'DE parallel to BC is only one way to get similar triangles. Try flipping the small triangle and compare the ratios.'), // lỗi: đồng dạng thì phải song song
            o('Hoa chưa thử ghép AD với AC, AE với AB', 'She did not try pairing AD with AC, AE with AB', 'AD : AC = 3 : 9 và AE : AB = 4 : 12 đều bằng 1/3, lại chung góc A, nên △ADE ∽ △ACB.', 'AD : AC = 3 : 9 and AE : AB = 4 : 12 both equal 1/3, and angle A is shared, so △ADE ∽ △ACB.', true)
          ],
          'Hai tam giác chung góc A, mà AD : AC = AE : AB = 1/3, nên △ADE ∽ △ACB theo trường hợp cạnh – góc – cạnh. Khi một cách ghép không được, con thử cách ghép còn lại.',
          'The triangles share angle A and AD : AC = AE : AB = 1/3, so △ADE ∽ △ACB by side–angle–side. If one pairing fails, try the other one.', FIG['m8-sm-cases-de2']),
        q('m8-sm-ratio-de1', 'compute', 'm8-sm-ratio', SM,
          'Biết △DEF ∽ △ABC với tỉ số đồng dạng k = DE/AB = 3/5. Chu vi △ABC bằng 45 cm. Chu vi △DEF bằng bao nhiêu?',
          'Given △DEF ∽ △ABC with similarity ratio k = DE/AB = 3/5. The perimeter of △ABC is 45 cm. What is the perimeter of △DEF?',
          [
            o('27 cm', '27 cm', 'Mỗi cạnh của △DEF bằng 3/5 cạnh tương ứng của △ABC, nên chu vi là 45 · 3/5 = 27 cm.', 'Each side of △DEF is 3/5 of the matching side of △ABC, so the perimeter is 45 · 3/5 = 27 cm.', true),
            o('75 cm', '75 cm', 'Vì k = DE/AB nhỏ hơn 1 nên △DEF phải nhỏ hơn △ABC. Con xem lại nên nhân hay chia cho 3/5.', 'Since k = DE/AB is less than 1, △DEF must be the smaller one. Decide again whether to multiply or divide by 3/5.'), // lỗi: dùng ngược tỉ số
            o('16,2 cm', '16.2 cm', 'Phép tính 45 · (3/5)² dùng bình phương tỉ số, là cách của diện tích. Chu vi là tổng các độ dài, con tính lại.', 'Using 45 · (3/5)² squares the ratio, as for areas. A perimeter is a sum of lengths, so try again.'), // lỗi: dùng k²
            o('18 cm', '18 cm', 'Đây là phần chênh lệch giữa hai chu vi, bằng 2/5 của 45 cm. Con xem tỉ số 3/5 ứng với phần nào.', 'This is the difference between the perimeters, 2/5 of 45 cm. See which part the ratio 3/5 describes.') // lỗi: lấy phần còn lại 2/5
          ],
          'Ba cạnh của △DEF đều bằng 3/5 cạnh tương ứng của △ABC, nên tổng ba cạnh cũng bằng 3/5. Chu vi △DEF là 45 · 3/5 = 27 cm.',
          'All three sides of △DEF are 3/5 of the matching sides of △ABC, so their sum is too. The perimeter of △DEF is 45 · 3/5 = 27 cm.'),
        q('m8-sm-ratio-de2', 'real-world', 'm8-sm-ratio', SM,
          'Giả sử một khung kệ hình tam giác ABC có thanh ngang MN song song với BC như hình. Biết AM = 30 cm, MB = 20 cm, BC = 75 cm. Thanh MN dài bao nhiêu?',
          'Suppose a triangular shelf frame ABC has a bar MN parallel to BC, as shown. AM = 30 cm, MB = 20 cm and BC = 75 cm. How long is the bar MN?',
          [
            o('50 cm', '50 cm', 'Phép tính 75 · 20/30 dùng tỉ số MB : AM. MB không phải cạnh của △AMN, con tìm cạnh của △ABC ứng với AM.', 'Working out 75 · 20/30 uses MB : AM. MB is not a side of △AMN; find the side of △ABC that matches AM.'), // lỗi: MB/AM
            o('30 cm', '30 cm', 'Phép tính 75 · 20/50 dùng tỉ số MB : AB. △AMN có cạnh AM chứ không có cạnh MB, con lập lại tỉ số.', 'Working out 75 · 20/50 uses MB : AB. △AMN has side AM, not MB, so set up the ratio again.'), // lỗi: MB/AB
            o('45 cm', '45 cm', 'Vì △AMN ∽ △ABC nên MN : BC = AM : AB = 30 : 50, suy ra MN = 45 cm.', 'Since △AMN ∽ △ABC, MN : BC = AM : AB = 30 : 50, so MN = 45 cm.', true),
            o('55 cm', '55 cm', 'AB ngắn đi 20 cm không có nghĩa là BC cũng ngắn đi 20 cm. Các cạnh thay đổi theo cùng tỉ số, con lập tỉ số trước.', 'AB being 20 cm shorter does not make BC 20 cm shorter. Sides change by the same ratio, so set up the ratio first.') // lỗi: trừ thay vì nhân tỉ số
          ],
          'MN song song với BC nên △AMN ∽ △ABC. Cạnh AB dài 30 + 20 = 50 cm, tỉ số là 30/50 = 3/5, vậy MN = 75 · 3/5 = 45 cm.',
          'MN is parallel to BC, so △AMN ∽ △ABC. Side AB is 30 + 20 = 50 cm, the ratio is 30/50 = 3/5, so MN = 75 · 3/5 = 45 cm.', FIG['m8-sm-ratio-de2']),
        q('m8-py-theorem-de1', 'compute', 'm8-py-theorem', PY,
          'Tam giác DEF vuông tại E, có DE = 20 cm, DF = 29 cm. Cạnh EF dài bao nhiêu?',
          'Triangle DEF has a right angle at E, with DE = 20 cm and DF = 29 cm. How long is EF?',
          [
            o('9 cm', '9 cm', 'Phép trừ 29 − 20 trừ thẳng hai độ dài. Định lí Pythagore nói về bình phương các cạnh, con bình phương trước rồi mới trừ.', 'Subtracting 29 − 20 uses the lengths themselves. The Pythagorean theorem is about squares, so square before you subtract.'), // lỗi: trừ độ dài
            o('49 cm', '49 cm', 'Cạnh góc vuông không thể dài hơn cạnh huyền. Con tìm cạnh đối diện góc E rồi viết lại hệ thức.', 'A leg cannot be longer than the hypotenuse. Find the side opposite angle E, then write the relation again.'), // lỗi: cộng độ dài
            o('√1241 cm', '√1241 cm', 'Số 1241 là 20² + 29², như thể EF là cạnh huyền. Con xem cạnh nào đối diện góc vuông E.', 'The number 1241 is 20² + 29², as if EF were the hypotenuse. Check which side is opposite the right angle E.'), // lỗi: coi EF là cạnh huyền
            o('21 cm', '21 cm', 'DF là cạnh huyền nên EF² = 29² − 20² = 441, suy ra EF = 21 cm.', 'DF is the hypotenuse, so EF² = 29² − 20² = 441 and EF = 21 cm.', true)
          ],
          'Góc vuông ở E nên cạnh huyền là DF, và DF² = DE² + EF². Do đó EF² = 841 − 400 = 441, EF = 21 cm.',
          'The right angle is at E, so the hypotenuse is DF and DF² = DE² + EF². Hence EF² = 841 − 400 = 441 and EF = 21 cm.'),
        q('m8-py-theorem-de2', 'find-error', 'm8-py-theorem', PY,
          'Một tam giác vuông có hai cạnh dài 9 cm và 12 cm. Linh nói cạnh thứ ba chắc chắn dài 15 cm. Nhận xét nào đúng?',
          'A right triangle has two sides of 9 cm and 12 cm. Linh says the third side must be 15 cm. Which comment is correct?',
          [
            o('Linh đúng, vì 9² + 12² bằng 15²', 'Linh is right, because 9² + 12² equals 15²', 'Phép tính đúng, nhưng nó chỉ dùng được khi cả hai cạnh đã cho là cạnh góc vuông. Con kiểm tra xem đề có nói vậy không.', 'The sum is correct, but it only applies when both given sides are legs. Check whether the question says so.'), // lỗi: mặc định hai cạnh đã cho là cạnh góc vuông
            o('Chưa chắc, vì cạnh 12 cm có thể là cạnh huyền', 'Not certain, as the 12 cm side may be the hypotenuse', 'Đề không nói hai cạnh này là cạnh góc vuông. Nếu 12 cm là cạnh huyền thì cạnh thứ ba dài √63 cm.', 'The question does not say these are the legs. If 12 cm is the hypotenuse, the third side is √63 cm.', true),
            o('Linh sai, vì cạnh thứ ba phải dài 9 + 12 = 21 cm', 'Linh is wrong, as the third side is 9 + 12 = 21 cm', 'Ba đoạn 9 cm, 12 cm, 21 cm nằm thẳng hàng, không tạo thành tam giác. Con dùng bình phương các cạnh thay cho độ dài.', 'Lengths 9 cm, 12 cm and 21 cm lie flat and make no triangle. Use the squares of the sides, not the lengths.'), // lỗi: cộng độ dài
            o('Linh sai, vì cạnh 12 cm chắc chắn là cạnh huyền', 'Linh is wrong, as the 12 cm side is the hypotenuse', '12 cm lớn hơn 9 cm nhưng cạnh thứ ba có thể còn dài hơn nữa. Con xét thử cả hai khả năng.', '12 cm is more than 9 cm, but the third side could be longer still. Try both possibilities.') // lỗi: cạnh lớn trong hai cạnh đã cho là cạnh huyền
          ],
          'Đề không cho biết góc vuông nằm giữa hai cạnh nào. Nếu hai cạnh đã cho là cạnh góc vuông thì cạnh thứ ba dài 15 cm. Nếu cạnh 12 cm là cạnh huyền thì cạnh thứ ba dài √(144 − 81) = √63 cm.',
          'The question does not say where the right angle is. If both given sides are legs, the third side is 15 cm. If the 12 cm side is the hypotenuse, the third side is √(144 − 81) = √63 cm.'),
        q('m8-py-apply-de1', 'explain', 'm8-py-apply', PY,
          'Bộ ba độ dài nào dưới đây là ba cạnh của một tam giác vuông?',
          'Which three lengths are the sides of a right triangle?',
          [
            o('5 cm, 6 cm, 7 cm', '5 cm, 6 cm, 7 cm', 'Bộ 3, 4, 5 là ba số liên tiếp, nhưng không phải bộ ba số liên tiếp nào cũng được. Con so 5² + 6² với 7².', 'The set 3, 4, 5 is three consecutive numbers, but not every such set works. Compare 5² + 6² with 7².'), // lỗi: tưởng ba số liên tiếp là được
            o('9 cm, 16 cm, 25 cm', '9 cm, 16 cm, 25 cm', 'Ở đây 9 + 16 = 25 là tổng các độ dài, nên ba đoạn này không tạo thành tam giác. Con phải so tổng các bình phương.', 'Here 9 + 16 = 25 adds the lengths, so these segments make no triangle. You need to compare the sum of the squares.'), // lỗi: cộng độ dài, quên bình phương
            o('7 cm, 24 cm, 25 cm', '7 cm, 24 cm, 25 cm', '7² + 24² = 49 + 576 = 625 = 25², nên góc đối diện cạnh 25 cm là góc vuông.', '7² + 24² = 49 + 576 = 625 = 25², so the angle opposite the 25 cm side is a right angle.', true),
            o('10 cm, 15 cm, 20 cm', '10 cm, 15 cm, 20 cm', 'Ba cạnh cách đều nhau chưa đủ để có góc vuông. Con so 10² + 15² với 20².', 'Evenly spaced sides are not enough for a right angle. Compare 10² + 15² with 20².') // lỗi: thấy cách đều như 3, 4, 5
          ],
          'Theo định lí Pythagore đảo, con so bình phương cạnh dài nhất với tổng bình phương hai cạnh kia. Chỉ bộ 7, 24, 25 cho hai số bằng nhau, cùng là 625.',
          'By the converse of the Pythagorean theorem, compare the square of the longest side with the sum of the other two squares. Only 7, 24, 25 gives equal numbers, both 625.'),
        q('m8-py-apply-de2', 'real-world', 'm8-py-apply', PY,
          'Giả sử một tủ cao 240 cm, sâu 44 cm đang nằm trên sàn như hình. Trần nhà cao 242 cm. Người thợ muốn dựng tủ đứng lên bằng cách xoay tủ quanh một cạnh đáy đặt trên sàn. Có dựng được không?',
          'Suppose a cupboard 240 cm tall and 44 cm deep is lying on the floor, as shown. The ceiling is 242 cm high. A worker wants to stand it up by turning it about one bottom edge kept on the floor. Will this work?',
          [
            o('Không, vì đường chéo mặt bên dài 244 cm', 'No, because the side diagonal is 244 cm', '240² + 44² = 59 536 = 244². Khi xoay, có lúc đường chéo này thẳng đứng và cao hơn trần 2 cm.', '240² + 44² = 59,536 = 244². While turning, this diagonal becomes vertical and is 2 cm higher than the ceiling.', true),
            o('Được, vì tủ cao 240 cm, thấp hơn trần 2 cm', 'Yes, because 240 cm is 2 cm below the ceiling', 'Tủ đứng yên thì vừa, nhưng lúc đang nghiêng góc tủ có thể lên cao hơn. Con tính đoạn dài nhất trên mặt bên của tủ.', 'It fits when upright, but a corner may go higher while it tilts. Find the longest segment on the side of the cupboard.'), // lỗi: chỉ so chiều cao
            o('Không, vì 240 + 44 = 284 cm, cao hơn trần', 'No, because 240 + 44 = 284 cm is too high', 'Khi nghiêng, hai cạnh tủ không nối thẳng hàng nên không cộng độ dài như vậy. Con dựng tam giác vuông trên mặt bên của tủ.', 'The two edges are never in one straight line, so the lengths do not add. Look for a right triangle on the side of the cupboard.'), // lỗi: cộng hai cạnh góc vuông
            o('Được, vì lúc nghiêng tủ luôn thấp hơn 240 cm', 'Yes, because a tilted cupboard is always lower', 'Con thử nghiêng một quyển sách dày quanh mép dưới và nhìn góc trên của nó. So với lúc đứng thẳng, góc ấy có lúc cao hơn.', 'Tilt a thick book about its bottom edge and watch the top corner. At some point it is higher than when the book stands upright.') // lỗi: tưởng nghiêng thì thấp đi
          ],
          'Mặt bên của tủ là hình chữ nhật 240 cm × 44 cm. Đường chéo dài √(240² + 44²) = 244 cm, lớn hơn 242 cm, nên góc tủ sẽ chạm trần trước khi tủ đứng thẳng.',
          'The side of the cupboard is a 240 cm × 44 cm rectangle. Its diagonal is √(240² + 44²) = 244 cm, more than 242 cm, so a corner hits the ceiling before the cupboard is upright.', FIG['m8-py-apply-de2']),
        q('m8-sr-right-de1', 'explain', 'm8-sr-right', SR,
          '△ABC vuông tại A có AB = 6 cm, BC = 9 cm. △DEF vuông tại D có DE = 4 cm, EF = 6 cm. Kết luận nào đúng về hai tam giác này?',
          '△ABC has a right angle at A, AB = 6 cm and BC = 9 cm. △DEF has a right angle at D, DE = 4 cm and EF = 6 cm. Which conclusion about them is correct?',
          [
            o('Đồng dạng, vì cả hai đều có góc vuông', 'Similar, because both have a right angle', 'Tam giác vuông có thể rất dẹt hoặc cân, nên một góc vuông chưa đủ. Con so thêm tỉ số các cạnh.', 'A right triangle can be very thin or isosceles, so one right angle is not enough. Compare the side ratios too.'), // lỗi: hai tam giác vuông bất kì đồng dạng
            o('Chưa biết được, vì thiếu số đo góc nhọn', 'Not known, because no acute angle is given', 'Góc nhọn chỉ là một cách nhận biết. Con xem các cạnh đã cho là cạnh nào của tam giác vuông.', 'An acute angle is only one way to decide. See which sides of the right triangles you are given.'), // lỗi: chỉ nhớ trường hợp góc nhọn
            o('Chưa biết được, vì thiếu độ dài AC và DF', 'Not known, because AC and DF are missing', 'Hai cạnh góc vuông không phải cặp cạnh duy nhất dùng được. Con thử so tỉ số của cạnh huyền và cạnh góc vuông đã cho.', 'The two legs are not the only usable pair. Compare the ratios of the given hypotenuses and legs.'), // lỗi: đòi đủ hai cạnh góc vuông
            o('Đồng dạng, vì AB : DE bằng BC : EF', 'Similar, because AB : DE equals BC : EF', '6 : 4 = 9 : 6 = 3/2, là tỉ số của một cạnh góc vuông và của cạnh huyền, nên △ABC ∽ △DEF.', '6 : 4 = 9 : 6 = 3/2 for one leg and the hypotenuse, so △ABC ∽ △DEF.', true)
          ],
          'Hai tam giác vuông có cạnh huyền và một cạnh góc vuông tỉ lệ thì đồng dạng. Ở đây BC, EF là hai cạnh huyền, AB : DE = BC : EF = 3/2, nên △ABC ∽ △DEF.',
          'Two right triangles are similar when the hypotenuse and one leg are in proportion. Here BC and EF are the hypotenuses and AB : DE = BC : EF = 3/2, so △ABC ∽ △DEF.'),
        q('m8-sr-right-de2', 'real-world', 'm8-sr-right', SR,
          'Giả sử mặt cắt một mái nhà là △ABC vuông tại A, thanh chống AH vuông góc với BC như hình. Biết BH = 2 m, HC = 8 m. Thanh AH dài bao nhiêu?',
          'Suppose the cross-section of a roof is △ABC with a right angle at A, and the post AH is perpendicular to BC, as shown. BH = 2 m and HC = 8 m. How long is AH?',
          [
            o('4 m', '4 m', '△HBA ∽ △HAC nên HB : HA = HA : HC, suy ra AH² = 2 · 8 = 16 và AH = 4 m.', '△HBA ∽ △HAC, so HB : HA = HA : HC, which gives AH² = 2 · 8 = 16 and AH = 4 m.', true),
            o('5 m', '5 m', '5 m là nửa cạnh BC. AH chỉ bằng nửa BC khi H là trung điểm của BC, con so BH với HC.', '5 m is half of BC. AH is half of BC only when H is the midpoint of BC, so compare BH with HC.'), // lỗi: lấy trung bình cộng, nhầm đường cao với trung tuyến
            o('16 m', '16 m', 'Tích 2 · 8 là bình phương của AH, chưa phải AH. Ngoài ra AH không thể dài hơn cả BC, con làm nốt bước cuối.', 'The product 2 · 8 is the square of AH, not AH. Also, AH cannot be longer than BC; finish the last step.'), // lỗi: quên lấy căn
            o('6 m', '6 m', 'Hiệu 8 − 2 không ứng với đoạn nào liên quan đến AH. Con tìm hai tam giác vuông nhỏ có chung cạnh AH.', 'The difference 8 − 2 has nothing to do with AH. Find the two small right triangles that share side AH.') // lỗi: lấy hiệu
          ],
          'Góc B và góc HAC cùng phụ với góc C nên bằng nhau. Do đó hai tam giác vuông HBA và HAC đồng dạng, HB : HA = HA : HC. Vậy AH² = 2 · 8 = 16, AH = 4 m.',
          'Angles B and HAC are both complementary to angle C, so they are equal. Hence right triangles HBA and HAC are similar and HB : HA = HA : HC. So AH² = 2 · 8 = 16 and AH = 4 m.', FIG['m8-sr-right-de2']),
        q('m8-sr-figures-de1', 'explain', 'm8-sr-figures', SR,
          'Hai hình nào dưới đây **luôn luôn** đồng dạng với nhau?',
          'Which two figures are **always** similar to each other?',
          [
            o('Hai hình chữ nhật bất kì', 'Any two rectangles', 'Các góc đều bằng 90° nhưng tỉ số chiều dài và chiều rộng có thể khác nhau. Con so hình 1 × 2 với hình 1 × 5.', 'All the angles are 90°, but the length-to-width ratios can differ. Compare a 1 × 2 rectangle with a 1 × 5 one.'), // lỗi: chỉ xét góc
            o('Hai hình thoi bất kì', 'Any two rhombuses', 'Các cạnh tỉ lệ nhưng góc có thể khác nhau, có hình rất dẹt. Con thử vẽ hai hình thoi có góc 30° và 80°.', 'The sides are in proportion, but the angles can differ. Draw two rhombuses with angles of 30° and 80°.'), // lỗi: chỉ xét cạnh
            o('Hai hình vuông bất kì', 'Any two squares', 'Hình vuông nào cũng có bốn góc 90° và bốn cạnh bằng nhau, nên phóng to hình này sẽ được hình kia.', 'Every square has four 90° angles and four equal sides, so enlarging one gives the other.', true),
            o('Hai tam giác cân bất kì', 'Any two isosceles triangles', 'Góc ở đỉnh của tam giác cân có thể nhọn, vuông hoặc tù. Con so hai tam giác cân có góc ở đỉnh 40° và 100°.', 'The apex angle can be acute, right or obtuse. Compare isosceles triangles with apex angles of 40° and 100°.') // lỗi: cùng tên gọi thì cùng hình dạng
          ],
          'Hai hình đồng dạng phải có cùng hình dạng, tức là góc tương ứng bằng nhau và cạnh tương ứng tỉ lệ. Hai hình vuông lúc nào cũng thoả mãn cả hai điều đó.',
          'Similar figures have the same shape: equal matching angles and proportional matching sides. Two squares always meet both conditions.'),
        q('m8-sr-figures-de2', 'real-world', 'm8-sr-figures', SR,
          'Một bức tranh khổ 8 cm × 12 cm được phóng to để in lên tờ giấy 20 cm × 24 cm. Cạnh ngắn của tranh đặt dọc theo cạnh ngắn của giấy. Tranh không bị méo và không bị cắt. Khổ lớn nhất in được là bao nhiêu?',
          'A picture 8 cm × 12 cm is enlarged to print on a 20 cm × 24 cm sheet, with its short side along the short side of the sheet. It must not be distorted or cropped. What is the largest possible print?',
          [
            o('20 cm × 24 cm', '20 cm × 24 cm', 'Hai cạnh được phóng theo hai tỉ số khác nhau nên tranh bị méo. Con cần dùng cùng một tỉ số cho cả hai cạnh.', 'The two sides grow by different ratios, so the picture is distorted. Use the same ratio for both sides.'), // lỗi: kéo đầy tờ giấy
            o('16 cm × 24 cm', '16 cm × 24 cm', 'Cạnh dài phóng được nhiều nhất 24 : 12 = 2 lần, khi đó cạnh ngắn là 16 cm, vẫn nằm trong 20 cm.', 'The long side can grow at most 24 ÷ 12 = 2 times; the short side is then 16 cm, within 20 cm.', true),
            o('20 cm × 30 cm', '20 cm × 30 cm', 'Tranh không méo, nhưng cạnh 30 cm dài hơn tờ giấy. Con kiểm tra tỉ số phóng theo cả cạnh dài.', 'The picture is not distorted, but 30 cm is longer than the sheet. Check the ratio for the long side too.'), // lỗi: chỉ xét cạnh ngắn
            o('16 cm × 20 cm', '16 cm × 20 cm', 'Khổ này cộng thêm 8 cm vào mỗi cạnh nên tỉ số hai cạnh thay đổi. Phóng to là nhân cả hai cạnh với cùng một số.', 'This adds 8 cm to each side, which changes the side ratio. Enlarging means multiplying both sides by the same number.') // lỗi: cộng cùng số đo
          ],
          'Phóng k lần thì tranh có khổ 8k × 12k. Cần 8k ≤ 20 và 12k ≤ 24, tức là k ≤ 2,5 và k ≤ 2. Vậy k lớn nhất là 2, khổ tranh là 16 cm × 24 cm.',
          'Enlarged k times, the picture is 8k × 12k. We need 8k ≤ 20 and 12k ≤ 24, that is k ≤ 2.5 and k ≤ 2. So the largest k is 2 and the print is 16 cm × 24 cm.')
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8HinhXacSuatDrills };
})(typeof window === 'undefined' ? globalThis : window);

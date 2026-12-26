/* Thi thử tháng 5 · Khoa học tự nhiên 9 (Kết nối tri thức): Chương XIII–XIV (Bài 47–51) di truyền học với con người, tiến hoá:
 * khoảng 2/3 đề; ôn Chương V, VII–XII của học kỳ 2: khoảng 1/3 đề (phần 3).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q02, q04, q08, q09, q10, q12, q14, q19, tl1, tl2.
 * tests/exams-khtn9-t5.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', FILL = '#dbeafe';

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  /** Đáp án đúng viết đầu tiên trong options; at là vị trí hiện ra của đáp án đó (0 = A … 3 = D). review: bài mở bằng link "Xem lại bài". */
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, cls, rx) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function circle(x, y, r, fill, stroke, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Bảng: x, y là các mép cột, hàng; ô là chuỗi, [vi, en] hoặc [vi, en, vi2, en2] (hai dòng). */
  function table(x, y, cells) {
    var s = '';
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var cx = (x[c] + x[c + 1]) / 2, cy = (y[r] + y[r + 1]) / 2;
        s += rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r === 0 || c === 0 ? FILL : '#fff', SOFT);
        if (typeof v === 'string') v = [v, v];
        var two = v.length > 2;
        s += '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label(cx, two ? cy - 13 : cy, v[0], v[1]) + (two ? label(cx, cy + 13, v[2], v[3], { weight: 500, color: SOFT }) : '') + '</g>';
      });
    });
    return s;
  }

  /* ---------- q01: nguy cơ theo tuổi mẹ (số liệu của bài gốc) ---------- */
  var figAge = fig(212, table([40, 180, 360], [16, 60, 104, 148, 192], [
    [['Tuổi mẹ', 'Mother’s age'], ['Nguy cơ', 'Chance']], ['30', '1 : 940'], ['35', '1 : 350'], ['40', '1 : 85']
  ]), 'Bảng nguy cơ sinh con có hội chứng Down theo tuổi mẹ. 30 tuổi: 1 phần 940. 35 tuổi: 1 phần 350. 40 tuổi: 1 phần 85.', 'A table of the chance of having a baby with Down syndrome by the mother’s age. Age 30: 1 in 940. Age 35: 1 in 350. Age 40: 1 in 85.');

  /* ---------- q02: bốn đôi nam nữ ---------- */
  var figCouples = fig(256, table([14, 70, 146, 236, 390], [16, 60, 104, 148, 192, 236], [
    [['Đôi', 'Pair'], ['Nam', 'Man'], ['Nữ', 'Woman'], ['Họ hàng', 'Family tie']],
    ['A', '19', '20', ['Không', 'None']], ['B', '23', '17', ['Không', 'None']], ['C', '21', '18', ['Không', 'None']], ['D', '26', '24', ['Chung ông bà', 'Cousins']]
  ]), 'Bảng tuổi và quan hệ họ hàng của bốn đôi. Đôi A: nam 19, nữ 20, không họ hàng. Đôi B: nam 23, nữ 17, không họ hàng. Đôi C: nam 21, nữ 18, không họ hàng. Đôi D: nam 26, nữ 24, chung ông bà.',
  'A table of ages and family ties of four pairs. Pair A: man 19, woman 20, not related. Pair B: man 23, woman 17, not related. Pair C: man 21, woman 18, not related. Pair D: man 26, woman 24, cousins with the same grandparents.');

  /* ---------- q04: số trẻ sinh ra ở bốn huyện trong một năm ---------- */
  var figBirths = fig(256, table([20, 160, 270, 380], [16, 60, 104, 148, 192, 236], [
    [['Huyện', 'District'], ['Bé trai', 'Boys'], ['Bé gái', 'Girls']], ['A', '1 050', '1 000'], ['B', '2 120', '2 000'], ['C', '3 120', '3 000'], ['D', '1 200', '1 000']
  ]), 'Bảng số trẻ sinh ra trong một năm. Huyện A: 1 050 bé trai, 1 000 bé gái. Huyện B: 2 120 và 2 000. Huyện C: 3 120 và 3 000. Huyện D: 1 200 và 1 000.', 'A table of babies born in one year. District A: 1 050 boys, 1 000 girls. District B: 2 120 and 2 000. District C: 3 120 and 3 000. District D: 1 200 and 1 000.');

  /* ---------- q08: vạch DNA của mẫu và bốn người; số là độ cao của vạch ---------- */
  var LANES = [['Mẫu', 'Sample', [70, 110, 150, 210]], ['1', '1', [70, 110, 150, 210]], ['2', '2', [70, 130, 150, 210]], ['3', '3', [90, 110, 170, 210]], ['4', '4', [70, 110, 190, 230]]];
  var figBands = (function () {
    var s = '';
    LANES.forEach(function (l, i) {
      var x = 20 + i * 74, g = rect(x, 46, 62, 200, '#f1f5f9', SOFT, 'lane');
      l[2].forEach(function (y) { g += line(x + 8, y, x + 54, y, i ? BLUE : RED, 8, 'band'); });
      s += '<g class="dna" data-n="' + i + '">' + g + '</g>' + label(x + 31, 26, l[0], l[1]);
    });
    return fig(262, s, 'Năm cột vạch DNA: cột mẫu và cột của bốn người, mỗi cột có bốn vạch. Con so độ cao của từng vạch với cột mẫu.',
      'Five lanes of DNA bands: the sample and four people, with four bands in each lane. Compare the height of each band with the sample.');
  })();

  /* ---------- q09: phần trăm bướm sẫm màu, 1% = 1,8 đơn vị ---------- */
  var figMoth = (function () {
    var Y = 212, s = label(14, 20, 'Bướm sẫm màu (%)', 'Dark moths (%)', { anchor: 'start' });
    [[0, 5], [20, 40], [40, 90]].forEach(function (b, i) { var x = 50 + i * 115, h = b[1] * 1.8; s += rect(x, Y - h, 70, h, '#64748b', SOFT, 'moth') + label(x + 35, Y - h - 14, String(b[1])) + label(x + 35, Y + 20, String(b[0])); });
    return fig(276, s + line(30, Y, 380, Y, INK, 3) + label(200, 258, 'Số năm từ khi có nhà máy', 'Years since the factory opened'), 'Biểu đồ cột phần trăm bướm sẫm màu trong rừng. Lúc mới có nhà máy: 5%. Sau 20 năm: 40%. Sau 40 năm: 90%.', 'A bar chart of the percentage of dark moths in a wood. When the factory opened: 5%. After 20 years: 40%. After 40 years: 90%.');
  })();

  /* ---------- q10: chiều dài bắp ngô qua các đời chọn giống; 1 đời = 14, 1 cm = 10 đơn vị ---------- */
  var CORN = [[0, 8], [10, 12], [20, 15]];
  var figCorn = (function () {
    var X = 60, Y = 206, s = label(14, 18, 'Chiều dài bắp (cm)', 'Cob length (cm)', { anchor: 'start' });
    [4, 8, 12, 16].forEach(function (v) { s += line(X, Y - v * 10, 370, Y - v * 10, GRID, 2) + label(X - 10, Y - v * 10, String(v), '', { anchor: 'end', weight: 500 }); });
    s += line(X, Y, 376, Y, INK, 3) + line(X, Y, X, 38, INK, 3);
    s += '<polyline points="' + CORN.map(function (p) { return f(X + p[0] * 14) + ',' + f(Y - p[1] * 10); }).join(' ') + '" fill="none" stroke="' + GREEN + '" stroke-width="4"/>';
    CORN.forEach(function (p) { s += circle(X + p[0] * 14, Y - p[1] * 10, 7, GREEN, null, 'corn') + label(X + p[0] * 14, Y + 20, String(p[0]), '', { weight: 500 }); });
    s += label(X + 24, Y - 62, '8', '') + label(X + 140, Y - 142, '12', '') + label(X + 280, Y - 172, '15', '');
    return fig(272, s + label(215, 252, 'Đời thứ', 'Generation'), 'Đồ thị chiều dài trung bình của bắp ngô qua các đời chọn giống. Đời 0: 8 cm. Đời 10: 12 cm. Đời 20: 15 cm.', 'A graph of the average cob length over generations of selection. Generation 0: 8 cm. Generation 10: 12 cm. Generation 20: 15 cm.');
  })();

  /* ---------- q12: khoảng thời gian sống, triệu năm trước; 1 triệu năm = 76 đơn vị ---------- */
  var HOMO = [['Homo sapiens', 0.3, 0], ['Homo habilis', 2.4, 1.4], ['Homo erectus', 1.9, 0.1], ['Australopithecus', 4.2, 2]];
  var figHomo = (function () {
    var X = 372, s = '';
    [0, 1, 2, 3, 4].forEach(function (t) { s += line(X - t * 76, 16, X - t * 76, 234, GRID, 2) + label(X - t * 76, 252, String(t), '', { weight: 500 }); });
    HOMO.forEach(function (h, i) { var y = 34 + i * 48 + (i === 3 ? 24 : 0), n = h[0]; s += rect(X - h[1] * 76, y + 6, (h[1] - h[2]) * 76, 16, BLUE, null, 'homo') + label(i === 3 ? 60 : X - h[1] * 76 - 10, i === 3 ? y - 9 : y + 14, n, '', { anchor: i === 3 ? 'start' : 'end' }); });
    return fig(296, s + label(200, 278, 'Triệu năm trước', 'Million years ago'), 'Trục thời gian tính bằng triệu năm trước. Homo sapiens: từ 0,3 đến nay. Homo habilis: từ 2,4 đến 1,4. Homo erectus: từ 1,9 đến 0,1. Australopithecus: từ 4,2 đến 2.', 'A timeline in millions of years ago. Homo sapiens: from 0.3 to now. Homo habilis: from 2.4 to 1.4. Homo erectus: from 1.9 to 0.1. Australopithecus: from 4.2 to 2.');
  })();

  /* ---------- q14: cây họ hàng của bốn loài, 1 triệu năm = 30 đơn vị ---------- */
  var SPLIT = { P: 9, Q: 6, R: 2 };
  var figTree = (function () {
    var X = 330, k = 30, y = { P: 40, Q: 90, R: 140, S: 190 }, s = '';
    var yRS = (y.R + y.S) / 2, yQ = (y.Q + yRS) / 2, yP = (y.P + yQ) / 2;
    function h(a, b, yy, cls) { return line(X - a * k, yy, X - b * k, yy, INK, 4, cls); }
    function v(t, a, b, n) { return line(X - t * k, a, X - t * k, b, INK, 4) + circle(X - t * k, (a + b) / 2, 6, RED, null, 'split-' + n); }
    s += h(2, 0, y.R) + h(2, 0, y.S) + v(2, y.R, y.S, 'R') + h(6, 2, yRS) + h(6, 0, y.Q) + v(6, y.Q, yRS, 'Q') + h(9, 6, yQ) + h(9, 0, y.P) + v(9, y.P, yQ, 'P') + h(10, 9, yP);
    ['P', 'Q', 'R', 'S'].forEach(function (n) { s += label(X + 14, y[n], n, '', { anchor: 'start' }); });
    [9, 6, 2, 0].forEach(function (t) { s += line(X - t * k, 214, X - t * k, 222, SOFT, 2) + label(X - t * k, 238, String(t), '', { weight: 500 }); });
    s += line(X - 300, 214, X, 214, SOFT, 2);
    return fig(284, s + label(180, 264, 'Triệu năm trước', 'Million years ago'), 'Cây họ hàng của bốn loài P, Q, R, S đang sống. Nhánh của P tách ra 9 triệu năm trước. Nhánh của Q tách ra 6 triệu năm trước. Nhánh của R và S tách nhau 2 triệu năm trước.', 'A family tree of four living species P, Q, R and S. The branch of P split off 9 million years ago. The branch of Q split off 6 million years ago. The branches of R and S split 2 million years ago.');
  })();

  /* ---------- q19: bốn mẫu thực phẩm ---------- */
  var figTests = fig(256, table([14, 84, 232, 386], [16, 60, 104, 148, 192, 236], [
    [['Mẫu', 'Food'], ['Nhỏ iodine', 'Add iodine'], ['Đun nóng', 'Heat']],
    ['P', ['Xanh tím', 'Blue-violet'], ['Không đổi', 'No change']], ['Q', ['Vàng nâu', 'Brown'], ['Đông tụ', 'Clumps']], ['R', ['Vàng nâu', 'Brown'], ['Không đổi', 'No change']], ['S', ['Xanh tím', 'Blue-violet'], ['Đông tụ', 'Clumps']]
  ]), 'Bảng kết quả thử bốn mẫu. P: iodine xanh tím, đun không đổi. Q: iodine vàng nâu, đun thì đông tụ. R: iodine vàng nâu, đun không đổi. S: iodine xanh tím, đun thì đông tụ.', 'A table of tests on four foods. P: iodine turns blue-violet, no change when heated. Q: iodine stays yellow-brown, clumps when heated. R: iodine stays yellow-brown, no change when heated. S: iodine turns blue-violet, clumps when heated.');

  /* ---------- tl1: vi khuẩn trước và sau khi dùng thuốc ---------- */
  var figGerm = fig(168, table([14, 158, 272, 386], [16, 60, 104, 148], [
    [['Số vi khuẩn', 'Bacteria'], ['Trước', 'Before'], ['Sau', 'After']], [['Bị thuốc diệt', 'Not resistant'], '980', '30'], [['Kháng thuốc', 'Resistant'], '20', '20']
  ]), 'Bảng số vi khuẩn trong đĩa trước và sau khi dùng thuốc. Loại bị thuốc diệt: trước 980, sau 30. Loại kháng thuốc: trước 20, sau 20.', 'A table of bacteria in a dish before and after the drug. Not resistant: 980 before, 30 after. Resistant: 20 before, 20 after.');

  /* ---------- tl2: ngô thường và ngô Bt ---------- */
  var figBt = fig(168, table([6, 178, 304, 394], [16, 60, 104, 148], [
    [['Trên 1 ha', 'Per hectare'], ['Ngô thường', 'Normal'], ['Ngô Bt', 'Bt corn']], [['Thu hoạch (tấn)', 'Harvest (t)'], '6', ['7,5', '7.5']], [['Lần phun thuốc', 'Times sprayed'], '5', '1']
  ]), 'Bảng so ngô thường với ngô Bt trên 1 ha. Thu hoạch: 6 tấn và 7,5 tấn. Số lần phun thuốc trừ sâu: 5 và 1.', 'A table comparing normal corn and Bt corn per hectare. Harvest: 6 tonnes and 7.5 tonnes. Times sprayed with insecticide: 5 and 1.');

  var HG = 'b9-human-genetics', EV = 'b9-evolution';

  var groups = [
    { title: { vi: 'Phần 1 · Di truyền học với con người (Bài 47–48)', en: 'Part 1 · Genetics and people (Lessons 47–48)' }, items: [
      // q01 · vận dụng · 5 950 : 85 − 5 950 : 350 = 70 − 17 = 53
      q('q01', 'compute', HG, 1,
        'Bảng ghi nguy cơ sinh con có hội chứng Down theo tuổi mẹ. Để chuẩn bị phòng tư vấn, một bệnh viện ước tính trên hai nhóm. Mỗi nhóm có 5 950 bà mẹ, một nhóm 35 tuổi, một nhóm 40 tuổi. Nhóm 40 tuổi có nhiều hơn nhóm kia khoảng bao nhiêu em bé có hội chứng này?',
        'The table shows the chance of having a baby with Down syndrome by the mother’s age. To plan its advice clinic, a hospital makes an estimate for two groups. Each has 5 950 mothers, one group aged 35 and the other aged 40. About how many more babies with this syndrome are in the group aged 40?',
        [
          o('53 em bé', '53 babies', 'Lấy 5 950 : 85 trừ đi 5 950 : 350.', 'Take 5 950 ÷ 350 away from 5 950 ÷ 85.'),
          o('70 em bé', '70 babies', 'Đây là số của riêng nhóm 40 tuổi. Con so với nhóm còn lại.', 'This is for the group aged 40 alone. Compare it with the other group.'),
          o('17 em bé', '17 babies', 'Đây là số của riêng nhóm 35 tuổi. Con tính thêm nhóm kia.', 'This is for the group aged 35 alone. Work out the other group too.'),
          o('87 em bé', '87 babies', 'Cách này cộng hai nhóm lại. Đề hỏi nhóm này nhiều hơn nhóm kia bao nhiêu.', 'This adds the two groups. The question asks how many more.')
        ],
        '5 950 : 85 = 70 và 5 950 : 350 = 17, hiệu là 53. Ở cả hai nhóm, phần lớn em bé không có hội chứng này. Mẹ nên đi khám sàng lọc để được tư vấn.',
        '5 950 ÷ 85 = 70 and 5 950 ÷ 350 = 17, so the difference is 53. In both groups most babies do not have the syndrome. Mothers should go for screening and advice.', figAge),
      // q02 · vận dụng · luật hôn nhân
      q('q02', 'real-world', HG, 2,
        'Bốn đôi muốn kết hôn. Bảng ghi tuổi và quan hệ họ hàng của họ. Chỉ xét hai điều này, đôi nào đủ điều kiện theo luật Việt Nam?',
        'Four pairs want to marry. The table gives their ages and family ties. Looking only at these two things, which pair may marry under Vietnamese law?',
        [
          o('Đôi C', 'Pair C', 'Nam đã đủ 20, nữ đã đủ 18, và hai người không phải họ hàng gần.', 'The man is at least 20, the woman at least 18, and they are not close relatives.'),
          o('Đôi A', 'Pair A', 'Tuổi của nữ thì đủ rồi. Con xem lại tuổi của nam.', 'The woman is old enough. Check the man’s age.'),
          o('Đôi B', 'Pair B', 'Tuổi của nam thì đủ rồi. Con xem lại tuổi của nữ.', 'The man is old enough. Check the woman’s age.'),
          o('Đôi D', 'Pair D', 'Hai người đều đủ tuổi. Con đọc cột cuối rồi đếm xem họ cách ông bà chung mấy đời.', 'Both are old enough. Read the last column and count the generations.')
        ],
        'Nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi mới được cưới. Luật cấm cưới trong phạm vi ba đời, vì con dễ nhận đủ hai allele lặn gây bệnh hơn.',
        'Men must be at least 20 and women at least 18. The law forbids marriage within three generations, because children would be more likely to get two harmful recessive alleles.', figCouples),
      // q03 · đời sống · giảm tác nhân gây đột biến
      q('q03', 'real-world', HG, 0,
        'Thôn của Nga họp bàn cách giảm nguy cơ bệnh di truyền do đột biến mới. Việc nào có ích nhất?',
        'Nga’s village meets to talk about lowering the risk of genetic disease from new mutations. Which action helps most?',
        [
          o('Thu gom vỏ chai hoá chất độc, giữ sạch nguồn nước', 'Collect empty toxic chemical bottles and keep the water clean', 'Một số hoá chất độc làm hỏng DNA, bớt tiếp xúc thì bớt nguy cơ.', 'Some toxic chemicals damage DNA, so less contact means less risk.'),
          o('Tránh ngồi gần những người đang có bệnh di truyền', 'Avoid sitting near people who have a genetic disease', 'Bệnh di truyền nằm ở gene hoặc NST của mỗi người. Nó có lây qua tiếp xúc không?', 'Genetic diseases lie in a person’s own genes or chromosomes. Can they spread by contact?'),
          o('Kiêng ăn thịt gà trong suốt thời gian người mẹ mang thai', 'Stop pregnant women from eating chicken the whole time', 'Kiêng cữ như vậy không chạm tới DNA. Con tìm thứ có thể làm hỏng DNA.', 'Such food rules do not touch DNA. Look for something that can damage DNA.'),
          o('Chỉ khuyên những nhà có người bệnh đi khám sức khoẻ', 'Tell only families with a sick person to see a doctor', 'Người khoẻ vẫn có thể mang allele lặn mà không biết. Vậy chỉ khuyên vài nhà đã đủ chưa?', 'Healthy people can carry a recessive allele without knowing. Is advising a few families enough?')
        ],
        'Tia UV, chất phóng xạ và một số hoá chất độc làm đột biến xảy ra nhiều hơn. Người có bệnh di truyền không lây cho ai và cần được tôn trọng.',
        'UV rays, radioactive materials and some toxic chemicals increase mutations. People with a genetic disease cannot pass it on by contact and deserve respect.'),
      // q04 · đọc bảng · 1 200 : 1 000 = 120 : 100
      q('q04', 'connect', HG, 3,
        'Tự nhiên thì cứ 100 bé gái ra đời có khoảng 104–106 bé trai. Bảng ghi số trẻ sinh ra trong một năm ở bốn huyện (giả sử). Huyện nào có dấu hiệu lựa chọn giới tính thai nhi?',
        'In nature, about 104–106 boys are born for every 100 girls. The table shows births in one year in four districts (made-up). Which district shows signs of choosing the sex of babies?',
        [
          o('Huyện D', 'District D', 'Ở đây có 120 bé trai trên 100 bé gái, lệch hẳn mức tự nhiên.', 'Here there are 120 boys per 100 girls, far from the natural level.'),
          o('Huyện A', 'District A', 'Con chia số bé trai cho số bé gái rồi nhân 100. Số ấy có vượt 106 không?', 'Divide boys by girls and multiply by 100. Is the result above 106?'),
          o('Huyện B', 'District B', 'Chênh 120 bé, nhưng trên 2 000 bé gái. Con đổi ra trên 100 bé gái.', 'The gap is 120 babies, but for 2 000 girls. Work it out per 100 girls.'),
          o('Huyện C', 'District C', 'Huyện này đông trẻ nhất. Con so tỉ lệ, đừng so số lượng.', 'This district has the most babies. Compare ratios, not numbers.')
        ],
        'A: 105, B: 106, C: 104, D: 120 bé trai trên 100 bé gái. Pháp luật cấm chọn giới tính thai nhi, trai hay gái đều quý.',
        'Boys per 100 girls are A: 105, B: 106, C: 104 and D: 120. Choosing the sex of a baby is against the law, and girls and boys are equally precious.', figBirths),
      // q05 · vận dụng · 2 giờ = 6 lần chia, 2⁶ = 64
      q('q05', 'compute', HG, 2,
        'Một vi khuẩn đã nhận plasmid mang gene insulin của người. Giả sử cứ 20 phút mỗi vi khuẩn chia thành hai, con nào cũng nhận plasmid. Sau 2 giờ có bao nhiêu vi khuẩn mang gene này?',
        'One bacterium has taken in a plasmid with the human insulin gene. Suppose each bacterium splits into two every 20 minutes and every new one gets the plasmid. How many bacteria carry the gene after 2 hours?',
        [
          o('64', '64', '2 giờ có 6 lần chia, mỗi lần số vi khuẩn gấp đôi.', 'There are 6 splits in 2 hours, and the number doubles each time.'),
          o('12', '12', 'Cách này lấy 6 lần nhân với 2. Con viết dãy 1, 2, 4… để thấy số tăng thế nào.', 'This is 6 times 2. Write 1, 2, 4… to see how the number grows.'),
          o('6', '6', 'Đây là số lần chia. Con tính tiếp số vi khuẩn sau mỗi lần.', 'This is the number of splits. Now find the number of bacteria after each one.'),
          o('32', '32', 'Cách này dừng sớm một lần chia. Con đếm lại trong 2 giờ có mấy lần 20 phút.', 'This stops one split too early. Count the 20-minute periods in 2 hours.')
        ],
        '2 giờ = 120 phút, 120 : 20 = 6 lần chia. Số vi khuẩn: 2 · 2 · 2 · 2 · 2 · 2 = 64. Vì sinh sôi nhanh, vi khuẩn giúp làm ra nhiều insulin.',
        '2 hours = 120 minutes, and 120 ÷ 20 = 6 splits. Number of bacteria: 2 · 2 · 2 · 2 · 2 · 2 = 64. They multiply fast, so they can make a lot of insulin.'),
      // q06 · thông hiểu · virus chở gene
      q('q06', 'connect', HG, 1,
        'Trong liệu pháp gene, bác sĩ dùng một loại virus đã bỏ phần gây bệnh. Virus này làm việc giống ai nhất?',
        'In gene therapy, doctors use a virus whose harmful part has been removed. What is this virus most like?',
        [
          o('Người giao hàng, đưa gene lành vào tế bào', 'A delivery driver, taking a healthy gene into cells', 'Virus vốn giỏi vào tế bào nên được dùng để chở gene.', 'Viruses are good at getting into cells, so they are used to carry genes.'),
          o('Người lính gác, diệt hết vi khuẩn trong máu', 'A guard, killing all the bacteria in the blood', 'Đây là việc của bạch cầu hay thuốc kháng sinh. Bệnh do gene thì cần thêm gì vào tế bào?', 'That is a job for white blood cells or antibiotics. What do cells with a faulty gene need?'),
          o('Người thợ cắt, bỏ bớt một NST của tế bào', 'A cutter, removing a chromosome from cells', 'Liệu pháp này thêm hay bớt? Con nhớ lại thứ người ta gắn vào virus.', 'Does this therapy add or remove? Recall what is put into the virus.'),
          o('Người đầu bếp, nấu ra đường nuôi tế bào', 'A cook, making sugar to feed the cells', 'Tế bào lấy đường từ thức ăn. Con xem trong virus có mang theo thứ gì.', 'Cells get sugar from food. Think what the virus carries inside.')
        ],
        'Tế bào nhận được gene lành thì tự làm được protein đang thiếu. Đã có thuốc loại này cho một bệnh ở võng mạc của mắt.',
        'With a healthy gene, cells can make the protein they lacked. There is already such a medicine for a disease of the retina.'),
      // q07 · đạo đức sinh học
      q('q07', 'real-world', HG, 3,
        'Một siêu thị bán sữa đậu nành làm từ đậu biến đổi gene đã được cấp phép. Cách làm nào đúng với đạo đức sinh học nhất?',
        'A supermarket sells soya milk made from approved genetically modified beans. Which action best fits bioethics?',
        [
          o('Ghi rõ trên nhãn để người mua tự chọn', 'State it clearly on the label so buyers can choose', 'Người mua có quyền biết mình đang dùng sản phẩm gì.', 'Buyers have a right to know what they are using.'),
          o('Không ghi gì, ai hỏi thì mới trả lời', 'Say nothing and answer only if someone asks', 'Người không biết để hỏi thì sao? Con nghĩ về quyền được biết của người mua.', 'What about people who do not know to ask? Think about the buyer’s right to know.'),
          o('Ghi là “không biến đổi gene” cho dễ bán', 'Write “not genetically modified” to sell more', 'Nhãn này có đúng sự thật không? Con chọn cách trung thực.', 'Is this label true? Choose the honest way.'),
          o('Đổ bỏ hết, vì đồ biến đổi gene đều độc', 'Pour it all away, since all such food is toxic', 'Sản phẩm này đã được xét và cấp phép. Có nên kết luận chung cho mọi sản phẩm không?', 'This product was checked and approved. Should we judge all products the same way?')
        ],
        'Đạo đức sinh học đòi hỏi cân ích lợi với rủi ro, và nói thật với người dùng. Mỗi sản phẩm cần được đánh giá riêng.',
        'Bioethics asks us to weigh benefits against risks and to be honest with users. Each product should be judged on its own.'),
      // q08 · đọc hình · khớp cả bốn vạch
      q('q08', 'connect', HG, 0,
        'Công an tìm thấy một sợi tóc còn chân tóc trong chiếc xe bị lấy cắp. Hình vẽ các vạch DNA (đã vẽ đơn giản) của mẫu tóc và của bốn người. Sợi tóc có thể là của ai?',
        'Police find a hair with its root in a stolen car. The picture shows simplified DNA bands from the hair and from four people. Whose hair could it be?',
        [
          o('Người 1', 'Person 1', 'Cả bốn vạch đều nằm ngang với bốn vạch của mẫu.', 'All four bands are level with those of the sample.'),
          o('Người 2', 'Person 2', 'Khớp khá nhiều, nhưng con đặt thước ngang vạch thứ hai của mẫu xem.', 'Many match, but hold a ruler level with the second band of the sample.'),
          o('Người 3', 'Person 3', 'Con so vạch trên cùng của người này với mẫu. Hai vạch có ngang nhau không?', 'Compare this person’s top band with the sample. Are they level?'),
          o('Người 4', 'Person 4', 'Hai vạch trên thì khớp. Con so tiếp hai vạch dưới.', 'The two upper bands match. Now compare the two lower ones.')
        ],
        'Mẫu của cùng một người thì mọi vạch phải trùng. Khớp DNA mới là một manh mối, còn phải xét thêm vì sao sợi tóc ở đó.',
        'If the hair is from the same person, every band must match. A DNA match is only one clue; how the hair got there must also be checked.', figBands)
    ] },
    { title: { vi: 'Phần 2 · Tiến hoá (Bài 49–51)', en: 'Part 2 · Evolution (Lessons 49–51)' }, items: [
      // q09 · thông hiểu · chọn lọc tự nhiên
      q('q09', 'explain', EV, 2,
        'Khu rừng gần nhà máy bị khói phủ, thân cây ngày một đen. Biểu đồ ghi phần trăm bướm sẫm màu trong rừng (giả sử). Chim ăn những con bướm dễ nhìn thấy. Vì sao bướm sẫm màu nhiều dần lên?',
        'Smoke from a factory covers a wood and the tree trunks get darker. The chart shows the percentage of dark moths in the wood (made-up). Birds eat the moths they can see easily. Why did dark moths become more common?',
        [
          o('Bướm sẫm khó bị chim thấy nên để lại nhiều con hơn', 'Birds rarely see dark moths, so these leave more young', 'Con của chúng cũng nhận gene màu sẫm, nên tỉ lệ này tăng qua từng đời.', 'Their young inherit the genes for dark colour, so the share rises each generation.'),
          o('Mỗi con bướm sáng tự đổi sang màu sẫm để trốn chim', 'Each light moth turned itself dark to hide from birds', 'Một con bướm có tự đổi được gene màu của mình theo ý muốn không?', 'Can a moth change its own colour genes because it wants to?'),
          o('Khói bám làm cánh bướm đen, rồi truyền màu cho con', 'Smoke blackened the wings, and this passed to the young', 'Bụi bám ngoài cánh có làm đổi DNA trong trứng không?', 'Does dust on the wings change the DNA in the eggs?'),
          o('Chim thích ăn bướm sẫm nên bướm sẫm phải đẻ nhiều', 'Birds prefer dark moths, so dark moths must lay more', 'Trên thân cây đen, chim dễ thấy màu nào hơn? Con đọc lại đề.', 'On black trunks, which colour is easier to see? Read the question again.')
        ],
        'Trong đàn có sẵn bướm sáng và bướm sẫm. Môi trường đổi thì dạng có lợi cũng đổi theo. Đó là chọn lọc tự nhiên.',
        'The population already had light and dark moths. When the surroundings changed, a different form had the advantage. This is natural selection.', figMoth),
      // q10 · vận dụng · (15 − 8) : 20 = 0,35
      q('q10', 'compute', EV, 1,
        'Một trại giống mỗi đời chỉ giữ hạt của những bắp ngô dài nhất để gieo. Đồ thị ghi chiều dài trung bình của bắp (giả sử). Từ đời 0 đến đời 20, trung bình mỗi đời bắp dài thêm bao nhiêu xăng-ti-mét?',
        'In each generation, a seed farm plants only seeds from the longest corn cobs. The graph shows the average cob length (made-up). From generation 0 to 20, how many centimetres longer did cobs get per generation on average?',
        [
          o('0,35 cm', '0.35 cm', 'Bắp dài thêm 7 cm trong 20 đời.', 'Cobs got 7 cm longer over 20 generations.'),
          o('0,75 cm', '0.75 cm', 'Cách này lấy cả 15 cm chia cho 20. Lúc đầu bắp đã dài sẵn bao nhiêu?', 'This divides the whole 15 cm by 20. How long were the cobs at the start?'),
          o('0,4 cm', '0.4 cm', 'Số này chỉ đúng cho 10 đời đầu. Con tính trên cả 20 đời.', 'This is right for the first 10 generations only. Use all 20.'),
          o('7 cm', '7 cm', 'Đây là phần tăng của cả 20 đời. Con chia đều cho số đời.', 'This is the increase over all 20 generations. Share it among them.')
        ],
        '(15 − 8) : 20 = 0,35 cm mỗi đời. Con người chọn cây được sinh sản, đó là chọn lọc nhân tạo.',
        '(15 − 8) ÷ 20 = 0.35 cm per generation. People choose which plants reproduce, so this is artificial selection.', figCorn),
      // q11 · đời sống · chọn lọc nhân tạo
      q('q11', 'real-world', EV, 0,
        'Bác Sáu muốn sau nhiều đời có một đàn gà đẻ sai trứng hơn hẳn. Bác nên làm việc gì?',
        'Uncle Sau wants a flock that lays many more eggs after several generations. What should he do?',
        [
          o('Đời nào cũng ấp trứng của những con mái đẻ sai nhất', 'In each generation, hatch eggs from the best layers', 'Gà con nhận gene đẻ sai từ mẹ, qua nhiều đời thì đàn đổi dần.', 'Chicks inherit genes for laying well, so the flock slowly changes.'),
          o('Cho cả đàn ăn thật nhiều để gene đẻ trứng mạnh lên', 'Feed the whole flock a lot to make the laying genes stronger', 'Ăn tốt giúp gà khoẻ, nhưng có làm đổi gene truyền cho con không?', 'Good food keeps hens healthy, but does it change the genes they pass on?'),
          o('Đời nào cũng chọn những con mái có bộ lông đẹp nhất', 'In each generation, choose the hens with the finest feathers', 'Bác muốn trứng nhiều hay lông đẹp? Tiêu chí chọn phải đi với điều mình muốn.', 'Does he want eggs or feathers? The choice must match the goal.'),
          o('Trộn lẫn trứng của cả đàn rồi lấy đại một số đem ấp', 'Mix all the eggs and hatch some picked without looking', 'Lấy đại thì con đẻ ít cũng để lại con. Như vậy đàn có đổi theo ý bác không?', 'Then poor layers also leave chicks. Would the flock change as he wants?')
        ],
        'Chọn lọc nhân tạo cần hai điều: có sẵn khác biệt do gene, và người nuôi chọn đúng con để nhân giống qua nhiều đời.',
        'Artificial selection needs two things: existing differences due to genes, and a breeder who picks the right animals over many generations.'),
      // q12 · đọc trục thời gian · 4,2 − 2 = 2,2
      q('q12', 'connect', EV, 3,
        'Mỗi thanh trong hình là khoảng thời gian một nhóm từng sống, dựa vào hoá thạch. Nhóm nào tồn tại lâu nhất?',
        'Each bar shows how long a group lived, based on fossils. Which group lasted the longest?',
        [
          o('Australopithecus', 'Australopithecus', 'Nhóm này sống từ 4,2 đến 2 triệu năm trước, tức 2,2 triệu năm.', 'It lived from 4.2 to 2 million years ago, which is 2.2 million years.'),
          o('Homo sapiens', 'Homo sapiens', 'Thanh này chạm tới ngày nay, nhưng con đo xem nó dài bao nhiêu.', 'This bar reaches today, but measure how long it is.'),
          o('Homo habilis', 'Homo habilis', 'Con lấy mốc bắt đầu trừ mốc kết thúc rồi so với các thanh khác.', 'Take the end from the start and compare with the other bars.'),
          o('Homo erectus', 'Homo erectus', 'Thanh này dài 1,8 triệu năm. Con đo thử thanh dưới cùng.', 'This bar is 1.8 million years long. Now measure the bottom bar.')
        ],
        'Homo sapiens, loài của chúng ta, mới có từ khoảng 0,3 triệu năm trước. Nhiều nhóm từng sống cùng thời với nhau.',
        'Homo sapiens, our own species, appeared only about 0.3 million years ago. Several groups lived at the same time.', figHomo),
      // q13 · nhận biết
      q('q13', 'connect', EV, 1,
        'Sự kiện nào thuộc giai đoạn **tiến hoá hoá học**?',
        'Which event belongs to the stage of **chemical evolution**?',
        [
          o('Chất vô cơ phản ứng tạo thành amino acid', 'Inorganic substances react to form amino acids', 'Đây là bước đầu tiên, lúc chưa có tế bào nào.', 'This is the first step, before any cell existed.'),
          o('Vi khuẩn trong tế bào trở thành ti thể', 'Bacteria inside a cell become mitochondria', 'Lúc này đã có tế bào rồi. Con tìm việc xảy ra trước khi có sự sống.', 'Cells already existed by then. Look for something before life began.'),
          o('Màng bọc lấy RNA thành tế bào sơ khai', 'A membrane wraps RNA to form a first cell', 'Đây là bước đệm ngay trước khi có tế bào thật. Con tìm bước còn sớm hơn.', 'This comes just before true cells. Look for an even earlier step.'),
          o('Các tế bào sống chung rồi chia nhau việc', 'Cells live together and share out the work', 'Đây là lúc sinh vật đa bào ra đời, rất muộn về sau.', 'This is when living things with many cells appeared, much later.')
        ],
        'Tiến hoá hoá học: chất vô cơ thành chất hữu cơ. Sau đó là tiến hoá tiền sinh học (tế bào sơ khai), rồi tiến hoá sinh học.',
        'Chemical evolution turns inorganic into organic substances. Then comes prebiotic evolution (first cells), and then biological evolution.'),
      // q14 · đọc cây họ hàng
      q('q14', 'connect', EV, 2,
        'Hình là cây họ hàng của bốn loài đang sống (giả sử). Mỗi chấm đỏ là một tổ tiên chung. Loài nào có họ hàng gần với S nhất?',
        'The picture is a family tree of four living species (made-up). Each red dot is a common ancestor. Which species is the closest relative of S?',
        [
          o('Loài R', 'Species R', 'Hai loài này mới tách nhau khoảng 2 triệu năm trước.', 'These two split only about 2 million years ago.'),
          o('Loài P', 'Species P', 'Con lần từ P và S ngược về trái tới chấm chung. Chấm ấy ở mốc bao nhiêu?', 'Trace P and S back to the left to their shared dot. What time is it at?'),
          o('Loài Q', 'Species Q', 'Tổ tiên chung của Q và S sống 6 triệu năm trước. Có loài nào tách khỏi S muộn hơn không?', 'Q and S shared an ancestor 6 million years ago. Did any species split from S later?'),
          o('Cả ba loài đều gần S như nhau', 'All three are equally close to S', 'Ba chấm đỏ nằm ở ba mốc khác nhau. Con so xem chấm nào gần ngày nay nhất.', 'The red dots are at three different times. See which is closest to today.')
        ],
        'Tổ tiên chung càng gần ngày nay thì họ hàng càng gần. R không sinh ra S: cả hai cùng đi lên từ một tổ tiên đã không còn.',
        'The more recent the common ancestor, the closer the relatives. R did not turn into S: both came from an ancestor that no longer exists.', figTree)
    ] },
    { title: { vi: 'Phần 3 · Ôn các chương học kỳ 2', en: 'Part 3 · Review of semester 2' }, items: [
      // q15 · ôn Chương V · ưu điểm của nhiên liệu hoá thạch
      q('q15', 'explain', 'p9-energy-sources', 1,
        'Một vùng ven biển có nhiều trạm điện gió nhưng vẫn giữ lại một nhà máy điện chạy khí thiên nhiên. Lí do nào hợp lí nhất?',
        'A coastal area has many wind farms but still keeps one power station that burns natural gas. What is the best reason?',
        [
          o('Nhà máy khí phát điện được cả khi lặng gió', 'The gas station can run even when there is no wind', 'Khí cất trữ được, cần lúc nào thì đốt lúc ấy.', 'Gas can be stored and burned whenever it is needed.'),
          o('Nhà máy khí không thải ra chút CO₂ nào cả', 'The gas station gives off no CO₂ at all', 'Khí thiên nhiên chủ yếu là CH₄. Con viết phương trình cháy của nó.', 'Natural gas is mostly CH₄. Write the equation for burning it.'),
          o('Khí thiên nhiên dùng mãi cũng không bao giờ hết', 'Natural gas will never run out, however much we use', 'Khí này hình thành trong hàng triệu năm. Ta đang dùng nhanh hay chậm hơn thế?', 'This gas took millions of years to form. Are we using it faster or slower than that?'),
          o('Điện từ khí mạnh hơn nên đèn sáng hơn hẳn', 'Electricity from gas is stronger, so lamps are brighter', 'Điện từ nguồn nào cũng chạy chung một lưới. Con so hai nguồn về lúc có, lúc không.', 'All sources feed the same grid. Compare when each source is available.')
        ],
        'Điện gió ít thải CO₂ nhưng tuỳ vào thời tiết. Nhiên liệu hoá thạch chủ động được, đổi lại thì có hạn và thải nhiều CO₂.',
        'Wind power gives off little CO₂ but depends on the weather. Fossil fuels are ready when needed, but they are limited and give off much CO₂.'),
      // q16 · ôn Chương VII · số H chia 2: C₃H₈ cho 4 H₂O
      q('q16', 'compute', 'c9-organic-alkanes', 0,
        'Đốt cháy hoàn toàn 1 mol mỗi chất: C₃H₈, C₃H₆, C₂H₆, C₂H₄. Chất nào cho nhiều nước nhất?',
        '1 mol of each of C₃H₈, C₃H₆, C₂H₆ and C₂H₄ is burned completely. Which one gives the most water?',
        [
          o('C₃H₈', 'C₃H₈', 'Phân tử có 8 H, đủ cho 4 phân tử nước.', 'The molecule has 8 H, enough for 4 water molecules.'),
          o('C₃H₆', 'C₃H₆', 'Chất này có nhiều C thật, nhưng H trong nước lấy từ đâu? Con so số H.', 'It has plenty of C, but where does the H in water come from? Compare the H atoms.'),
          o('C₂H₆', 'C₂H₆', 'Mỗi phân tử nước cần 2 H. Con chia số H của từng chất cho 2 rồi so.', 'Each water molecule needs 2 H. Divide the H of each substance by 2 and compare.'),
          o('C₂H₄', 'C₂H₄', 'Con đếm số H trong bốn công thức rồi xếp từ ít đến nhiều.', 'Count the H in all four formulas and put them in order.')
        ],
        'Số mol nước bằng số H chia 2: C₃H₈ cho 4 mol, C₃H₆ và C₂H₆ cho 3 mol, C₂H₄ cho 2 mol.',
        'Mol of water is the number of H divided by 2: C₃H₈ gives 4 mol, C₃H₆ and C₂H₆ give 3 mol, and C₂H₄ gives 2 mol.'),
      // q17 · ôn Chương VIII · 250 × 96% = 240 mL
      q('q17', 'compute', 'c9-ethanol', 3,
        'Phòng y tế của trường có một chai 250 mL cồn 96°. Trong chai có bao nhiêu mililít ethylic alcohol nguyên chất?',
        'A school clinic has a 250 mL bottle of 96% alcohol by volume. How many millilitres of pure ethylic alcohol are in it?',
        [
          o('240 mL', '240 mL', 'Cứ 100 mL cồn này có 96 mL ethylic alcohol.', 'Every 100 mL of it has 96 mL of ethylic alcohol.'),
          o('96 mL', '96 mL', 'Số này đúng cho 100 mL. Con tính cho cả chai.', 'This is right for 100 mL. Work it out for the whole bottle.'),
          o('154 mL', '154 mL', 'Cách này lấy 250 trừ 96. Độ cồn là phần trăm thể tích, con nhân chứ không trừ.', 'This is 250 minus 96. The strength is a percentage of the volume, so multiply.'),
          o('10 mL', '10 mL', 'Đây là phần không phải ethylic alcohol. Con tính phần còn lại.', 'This is the part that is not ethylic alcohol. Work out the rest.')
        ],
        '250 · 96 : 100 = 240 mL. Cồn 96° phải pha loãng còn khoảng 60–85° mới sát khuẩn tốt, và luôn để xa lửa.',
        '250 · 96 ÷ 100 = 240 mL. It must be diluted to about 60–85% to disinfect well, and always kept away from flames.'),
      // q18 · ôn Chương VIII · 0,3 : 2 = 0,15
      q('q18', 'compute', 'c9-acetic-acid', 2,
        'Phản ứng: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂. Cho 0,3 mol acetic acid phản ứng hết với Mg dư. Thu được bao nhiêu mol khí H₂?',
        'The reaction is 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂. 0.3 mol of acetic acid reacts fully with extra Mg. How many mol of H₂ form?',
        [
          o('0,15 mol', '0.15 mol', 'Cứ hai phân tử acid cho một phân tử H₂.', 'Every two acid molecules give one H₂ molecule.'),
          o('0,3 mol', '0.3 mol', 'Cách này coi mỗi phân tử acid cho một H₂. Mỗi nhóm –COOH góp mấy H?', 'This takes one H₂ per acid molecule. How many H does each –COOH give?'),
          o('0,6 mol', '0.6 mol', 'Cách này nhân 2 thay vì chia. Con xem H₂ nhiều hơn hay ít hơn acid.', 'This multiplies by 2 instead of dividing. Is there more H₂ or less than acid?'),
          o('0,1 mol', '0.1 mol', 'Cách này chia cho 3. Con dùng hệ số của acid và của H₂ trong phương trình.', 'This divides by 3. Use the numbers for the acid and H₂ in the equation.')
        ],
        '0,3 : 2 = 0,15 mol H₂. Mg đứng trước hydrogen nên đẩy được H₂ ra khỏi acid, dù đây là acid yếu.',
        '0.3 ÷ 2 = 0.15 mol of H₂. Mg comes before hydrogen, so it pushes H₂ out, even from a weak acid.'),
      // q19 · ôn Chương IX · tinh bột và protein
      q('q19', 'connect', 'c9-starch-protein', 3,
        'Tổ của Hiếu nghiền bốn mẫu thực phẩm với nước rồi thử như bảng (giả sử). Mẫu nào có **cả** tinh bột **lẫn** protein?',
        'Hieu’s group grinds four foods with water and tests them, as in the table (made-up). Which food has **both** starch **and** protein?',
        [
          o('Mẫu S', 'Food S', 'Iodine đổi sang xanh tím và đun thì đông tụ, đủ cả hai dấu hiệu.', 'Iodine turns blue-violet and it clumps when heated: both signs are there.'),
          o('Mẫu P', 'Food P', 'Iodine cho biết có một chất. Con xem cột đun nóng để tìm chất còn lại.', 'The iodine shows one of them. Check the heat column for the other.'),
          o('Mẫu Q', 'Food Q', 'Đông tụ khi đun là dấu hiệu của một chất. Còn màu iodine nói gì?', 'Clumping on heating is a sign of one of them. What does the iodine colour say?'),
          o('Mẫu R', 'Food R', 'Hai phép thử ở đây đều không có dấu hiệu gì. Con xem mẫu khác.', 'Neither test shows a sign here. Look at another food.')
        ],
        'Tinh bột làm iodine chuyển xanh tím. Nhiều protein tan trong nước đông tụ khi đun nóng, như lòng trắng trứng.',
        'Starch turns iodine blue-violet. Many proteins dissolved in water clump when heated, like egg white.', figTests),
      // q20 · ôn Chương X · 28 × 18 : 56 = 9
      q('q20', 'compute', 'c9-earth-resources', 1,
        'Nhà máy tôi vôi theo phản ứng CaO + H₂O → Ca(OH)₂. Muốn 28 tấn CaO phản ứng vừa hết thì cần bao nhiêu tấn nước? (CaO = 56, H₂O = 18)',
        'A factory slakes lime: CaO + H₂O → Ca(OH)₂. How many tonnes of water are needed to react exactly with 28 tonnes of CaO? (CaO = 56, H₂O = 18)',
        [
          o('9 tấn', '9 tonnes', 'Cứ 56 tấn CaO cần 18 tấn nước, 28 tấn thì cần một nửa.', 'Every 56 tonnes of CaO need 18 tonnes of water, so 28 tonnes need half.'),
          o('18 tấn', '18 tonnes', 'Số này đúng cho 56 tấn CaO. Con xem trong đề có bao nhiêu tấn.', 'This is right for 56 tonnes of CaO. Check how many there are in the question.'),
          o('28 tấn', '28 tonnes', 'Tỉ lệ 1 : 1 là tỉ lệ số mol, không phải khối lượng. Con dùng hai số trong ngoặc.', 'The 1 : 1 ratio is in mol, not mass. Use the two numbers in brackets.'),
          o('37 tấn', '37 tonnes', 'Đây là khối lượng Ca(OH)₂ tạo thành. Con bớt đi phần CaO.', 'This is the mass of Ca(OH)₂ formed. Take away the CaO.')
        ],
        '28 · 18 : 56 = 9 tấn nước. Phản ứng toả nhiều nhiệt, vôi nóng bắn ra gây bỏng, nên chỉ thợ có đồ bảo hộ mới làm.',
        '28 · 18 ÷ 56 = 9 tonnes of water. The reaction gives off a lot of heat and hot lime can burn, so only workers with protective gear do it.'),
      // q21 · ôn Chương XI · sinh đôi cùng trứng
      q('q21', 'explain', 'b9-dna-gene', 0,
        'So trình tự DNA thường biết được một vết máu là của ai. Vì sao cách này khó phân biệt hai anh em sinh đôi cùng trứng?',
        'Comparing DNA sequences usually shows whose blood a stain is. Why does this hardly work for telling identical twins apart?',
        [
          o('DNA của hai người gần như giống hệt nhau', 'Their DNA is almost exactly the same', 'Hai người cùng lớn lên từ một hợp tử, nên nhận cùng một bộ DNA.', 'Both grew from the same fertilised egg, so they got the same DNA.'),
          o('Máu của hai người không chứa chút DNA nào', 'Their blood does not contain any DNA', 'Máu có bạch cầu, mà bạch cầu có nhân. Con nghĩ xem trong nhân có gì.', 'Blood has white cells, and white cells have a nucleus. What is inside it?'),
          o('Hai người sống cùng nhà nên DNA giống dần', 'Living in one home makes their DNA alike', 'Vợ chồng sống cùng nhà có giống DNA nhau không? Con xem DNA có từ lúc nào.', 'Do a husband and wife get the same DNA? Think when a person’s DNA is set.'),
          o('Hai người chỉ nhận DNA từ mẹ, không từ bố', 'They get DNA only from their mother', 'Trứng phải gặp tinh trùng mới thành hợp tử. Con đếm lại các nguồn DNA.', 'An egg must meet a sperm to form a new life. Count the sources of DNA again.')
        ],
        'Anh chị em khác nhận những tổ hợp allele khác nhau từ bố mẹ nên phân biệt được bằng DNA.',
        'Other brothers and sisters get different mixes of alleles from their parents, so DNA can tell them apart.'),
      // q22 · ôn Chương XII · 46 × 2 = 92
      q('q22', 'compute', 'b9-chromosomes-division', 2,
        'Một tế bào da của người đang ở kì giữa của nguyên phân. Trong tế bào có tất cả bao nhiêu chromatid?',
        'A human skin cell is at metaphase of mitosis. How many chromatids are in the cell?',
        [
          o('92', '92', 'Có 46 NST kép, mỗi NST kép gồm hai chromatid.', 'There are 46 doubled chromosomes with two chromatids each.'),
          o('46', '46', 'Đây là số NST kép. Mỗi NST kép có mấy chromatid?', 'This is the number of doubled chromosomes. How many chromatids does each have?'),
          o('23', '23', 'Đây là số NST trong một giao tử. Tế bào da có bộ n hay 2n?', 'This is the number in a gamete. Does a skin cell have n or 2n?'),
          o('184', '184', 'Cách này nhân đôi hai lần. Trước nguyên phân, DNA chép mấy lần?', 'This doubles twice. How many times is DNA copied before mitosis?')
        ],
        'DNA chép xong, 46 NST đều thành NST kép: 46 · 2 = 92 chromatid. Sang kì sau, các chromatid chị em mới tách nhau.',
        'After copying, all 46 chromosomes are doubled: 46 · 2 = 92 chromatids. The sister chromatids separate only at anaphase.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · 20 : 1 000 = 2%; 20 : 50 = 40%; 50 × 100 × 40% = 2 000
    { id: 'tl1', points: 1.5, review: EV,
      prompt: { vi: '**Bài 1** (1,5 điểm). Trong phòng thí nghiệm, người ta nhỏ kháng sinh vào một đĩa vi khuẩn. Bảng ghi số vi khuẩn trước và sau khi dùng thuốc (giả sử).\na) Trước khi dùng thuốc, vi khuẩn kháng thuốc chiếm bao nhiêu phần trăm?\nb) Ngay sau khi dùng thuốc, tỉ lệ này là bao nhiêu phần trăm?\nc) Những con còn lại sinh sôi, mỗi loại tăng gấp 100 lần. Khi ấy có bao nhiêu vi khuẩn kháng thuốc?\nd) Có bạn nói: “Thuốc đã dạy vi khuẩn cách kháng thuốc.” Bạn ấy sai ở đâu?\ne) Nhân tố tiến hoá nào làm tỉ lệ vi khuẩn kháng thuốc tăng lên?\ng) Nêu hai việc nên làm để vi khuẩn kháng thuốc tăng chậm lại.',
        en: '**Problem 1** (1.5 points). In a lab, an antibiotic is added to a dish of bacteria. The table shows the number of bacteria before and after the drug (made-up).\na) Before the drug, what percentage of the bacteria were resistant?\nb) Just after the drug, what is this percentage?\nc) The bacteria that are left multiply, and each kind grows to 100 times its number. How many resistant bacteria are there then?\nd) A classmate says: “The drug taught the bacteria to resist it.” What is wrong with this?\ne) Which factor of evolution made the share of resistant bacteria rise?\ng) Give two things people should do to slow the rise of resistant bacteria.' },
      solution: { vi: '• a) Có 980 + 20 = 1 000 con, tỉ lệ là 20 : 1 000 = 2% (0,25 điểm)\n• b) Còn 30 + 20 = 50 con, tỉ lệ là 20 : 50 = 40% (0,25 điểm)\n• c) Có 20 · 100 = 2 000 (con) (0,25 điểm)\n• d) Trước khi dùng thuốc đã có sẵn 20 con kháng thuốc. Thuốc chỉ diệt những con khác, không dạy con nào cả (0,25 điểm)\n• e) Chọn lọc tự nhiên: con kháng thuốc sống sót và để lại nhiều con hơn (0,25 điểm)\n• g) Ví dụ: chỉ dùng kháng sinh khi bác sĩ kê đơn, dùng đúng liều, đủ ngày, không đưa thuốc của mình cho người khác; hai việc hợp lí là được (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay làm đúng cách mà tính sai số, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) There were 980 + 20 = 1 000 bacteria, so the share is 20 ÷ 1 000 = 2% (0.25 pts)\n• b) There are 30 + 20 = 50 left, so the share is 20 ÷ 50 = 40% (0.25 pts)\n• c) There are 20 · 100 = 2 000 (0.25 pts)\n• d) 20 resistant bacteria were already there before the drug. The drug only killed the others and taught nothing (0.25 pts)\n• e) Natural selection: resistant bacteria survive and leave more young (0.25 pts)\n• g) For example: use antibiotics only when a doctor prescribes them, take the right dose for the full time, never share them; any two sensible ones count (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or the right method with a wrong number, is **Partly right**; one point at most is **Not yet right**.' },
      figure: figGerm },
    // tl2 · (7,5 − 6) × 4 = 6 tấn; (5 − 1) × 4 = 16 lượt
    { id: 'tl2', points: 1.5, review: HG,
      prompt: { vi: '**Bài 2** (1,5 điểm). Ngô Bt mang một gene lấy từ vi khuẩn, nhờ đó lá có protein diệt sâu. Bảng so ngô thường với ngô Bt trên 1 ha (giả sử).\na) Trồng 4 ha ngô Bt thì thu hoạch thêm được bao nhiêu tấn so với ngô thường?\nb) Số lần phun thuốc trừ sâu giảm bao nhiêu phần trăm?\nc) Muốn đưa gene vào tế bào cây, người ta có thể ghép gene ấy vào plasmid. Plasmid là gì và làm việc gì ở đây?\nd) Từ gene Bt, tế bào lá làm ra protein diệt sâu qua hai bước nào?\ne) Nêu một rủi ro của việc trồng ngô Bt cần được theo dõi.\ng) Vì sao gói ngô biến đổi gene bán ra cần có nhãn ghi rõ?',
        en: '**Problem 2** (1.5 points). Bt corn carries a gene from a bacterium, so its leaves contain a protein that kills insects. The table compares normal corn and Bt corn per hectare (made-up).\na) How many more tonnes are harvested from 4 ha of Bt corn than from normal corn?\nb) By what per cent does the number of insecticide sprays fall?\nc) To get the gene into plant cells, scientists can join it to a plasmid. What is a plasmid and what does it do here?\nd) Through which two steps do leaf cells make the insect-killing protein from the Bt gene?\ne) Give one risk of growing Bt corn that should be watched.\ng) Why should packets of genetically modified corn have a clear label?' },
      solution: { vi: '• a) Có (7,5 − 6) · 4 = 6 (tấn) (0,25 điểm)\n• b) Giảm 5 − 1 = 4 lần, tức 4 : 5 = 80% (0,25 điểm)\n• c) Plasmid là vòng DNA nhỏ của vi khuẩn, dùng để chở gene vào tế bào khác (0,25 điểm)\n• d) Phiên mã: gene cho mRNA. Dịch mã: ribosome đọc mRNA rồi nối các amino acid thành protein (0,25 điểm)\n• e) Ví dụ: gene Bt lan sang cây dại, hoặc sâu có sẵn gene kháng được giữ lại và nhiều dần; một rủi ro hợp lí là được (0,25 điểm)\n• g) Để người mua biết rõ và tự chọn, đó là một yêu cầu của đạo đức sinh học (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) (7.5 − 6) · 4 = 6 tonnes (0.25 pts)\n• b) It falls by 5 − 1 = 4 sprays, which is 4 ÷ 5 = 80% (0.25 pts)\n• c) A plasmid is a small ring of bacterial DNA, used to carry a gene into another cell (0.25 pts)\n• d) Transcription: the gene gives mRNA. Translation: a ribosome reads the mRNA and joins amino acids into a protein (0.25 pts)\n• e) For example: the Bt gene may spread to wild plants, or insects that already have resistance genes survive and become common; one sensible risk is enough (0.25 pts)\n• g) So that buyers know and can choose, which is part of bioethics (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points is **Partly right**; one point at most is **Not yet right**.' },
      figure: figBt }
  ];

  KL.mockExams.register({
    id: 'khtn9-t5', course: 'khtn9', grade: 9, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Khoa học tự nhiên 9', en: 'May practice test · Grade 9 science' },
    scope: { vi: 'Chương XIII–XIV · Di truyền học với con người, tiến hoá (Bài 47–51); ôn Chương V, VII–XII', en: 'Chapters XIII–XIV · Genetics and people, evolution (Lessons 47–51); review of Chapters V, VII–XII' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

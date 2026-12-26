/* Thi thử tháng 4 · Khoa học tự nhiên 9 (Kết nối tri thức): Chương XII (Bài 42–46): nhiễm sắc thể (NST), nguyên phân và giảm phân,
 * NST giới tính, di truyền liên kết, đột biến NST.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q02, q04, q06, q08, q09, q13, q15, q16, q19, tl2.
 * tests/exams-khtn9-t4.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#b91c1c', AMBER = '#b45309', FILL = '#dbeafe';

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

  /** Một NST đơn vẽ thành thanh đứng, tâm ở (x, y), dài h; màu xanh là chiếc từ bố, màu đỏ là chiếc từ mẹ. */
  function stick(x, y, h, who) { return rect(x - 6, y - h / 2, 12, h, who === 'b' ? BLUE : RED, null, 'nst', 6); }

  /* ---------- q01: tế bào cơ thể 2n = 8 và bốn giao tử; số là chiều dài của từng NST ---------- */
  var GAM = [['70r', '70b', '54r', '54b'], ['70r', '70b', '54r', '54b', '38r', '38b', '24r', '24b'], ['70r', '54b', '38b', '24r'], ['70b', '54r', '38r']];
  var figGamete = (function () {
    function cell(list, x0, w, y, cls) {
      var step = (w - 20) / list.length, g = rect(x0, y - 42, w, 84, '#f8fafc', SOFT, 'cell2', 14);
      list.forEach(function (t, k) { g += stick(x0 + 10 + step * (k + 0.5), y, Number(t.slice(0, 2)), t[2]); });
      return '<g class="' + cls + '" data-n="' + list.join(' ') + '">' + g + '</g>';
    }
    var s = label(14, 58, 'Tế bào cơ thể', 'Body cell', { anchor: 'start' }) + cell(GAM[1], 170, 216, 58, 'body');
    GAM.forEach(function (l, i) { var x = i % 2 ? 206 : 14, y = 176 + Math.floor(i / 2) * 124; s += cell(l, x, 180, y, 'gam') + label(x + 90, y + 58, 'Hình ' + (i + 1), 'Picture ' + (i + 1)); });
    return fig(372, s, 'Tế bào cơ thể có 8 NST thành bốn cặp dài ngắn khác nhau. Hình 1 có hai cặp dài. Hình 2 có đủ 8 NST. Hình 3 có 4 NST, bốn độ dài khác nhau. Hình 4 có 3 NST, ba độ dài khác nhau.',
      'The body cell has 8 chromosomes in four pairs of different lengths. Picture 1 has the two long pairs. Picture 2 has all 8 chromosomes. Picture 3 has 4 chromosomes of four different lengths. Picture 4 has 3 chromosomes of three different lengths.');
  })();

  /* ---------- q02: số NST trong tế bào cơ thể ---------- */
  var figSpecies = fig(256, table([20, 170, 380], [16, 60, 104, 148, 192, 236], [
    [['Loài', 'Species'], ['NST ở tế bào cơ thể', 'Body-cell number']], [['Gà', 'Chicken'], '78'], [['Người', 'Human'], '46'], [['Lúa', 'Rice'], '24'], [['Ruồi giấm', 'Fruit fly'], '8']
  ]), 'Bảng số NST trong tế bào cơ thể. Gà: 78. Người: 46. Lúa: 24. Ruồi giấm: 8.', 'A table of chromosome numbers in body cells. Chicken: 78. Human: 46. Rice: 24. Fruit fly: 8.');

  /* ---------- q04: một NST kép có ba chỗ đánh số ---------- */
  var figDouble = (function () {
    var s = '';
    [[-1, 1], [1, -1]].forEach(function (d) { s += line(200 + d[0] * 26, 26, 200, 120, BLUE, 20, 'arm') + line(200, 120, 200 + d[0] * 30, 224, BLUE, 20, 'arm'); });
    s += circle(200, 120, 13, AMBER, INK, 'centro') + line(216, 120, 296, 120, INK, 2) + label(312, 120, '2') + line(184, 48, 106, 48, INK, 2) + label(90, 48, '1') + line(238, 214, 296, 214, INK, 2) + label(312, 214, '3');
    return fig(244, s, 'Một NST kép gồm hai sợi giống nhau, dính nhau ở một điểm. Số 1 chỉ sợi bên trái, số 2 chỉ điểm dính, số 3 chỉ phần cuối của sợi bên phải.', 'A doubled chromosome made of two identical strands joined at one point. Number 1 points to the left strand, number 2 to the point where they join, number 3 to the end of the right strand.');
  })();

  /* ---------- q06: so nguyên phân với giảm phân ---------- */
  var figCompare = fig(256, table([6, 136, 272, 394], [16, 60, 104, 148, 192, 236], [
    [['So sánh', 'Compare'], ['Nguyên phân', 'Mitosis'], ['Giảm phân', 'Meiosis']],
    [['Số lần chia', 'Divisions'], '1', '2'], [['Tế bào con', 'New cells'], '2', '4'], [['Bộ NST con', 'Set in each'], '2n', 'n'], [['Chép DNA', 'DNA copying'], '1', '2']
  ]), 'Bảng so nguyên phân với giảm phân. Số lần chia: 1 và 2. Số tế bào con: 2 và 4. Bộ NST của tế bào con: 2n và n. Số lần chép DNA: 1 và 2.',
  'A table comparing mitosis and meiosis. Number of divisions: 1 and 2. New cells: 2 and 4. Chromosome set in each new cell: 2n and n. Times DNA is copied: 1 and 2.');

  /* ---------- q08: tế bào có ba cặp NST ---------- */
  var figThree = (function () {
    var s = circle(18, 22, 7, BLUE) + label(32, 22, 'Từ bố', 'From father', { anchor: 'start' }) + circle(208, 22, 7, RED) + label(222, 22, 'Từ mẹ', 'From mother', { anchor: 'start' }) + rect(60, 48, 280, 112, '#f8fafc', SOFT, 'cell2', 30);
    [[110, 84], [200, 60], [290, 38]].forEach(function (p, i) { s += stick(p[0] - 12, 104, p[1], 'b') + stick(p[0] + 12, 104, p[1], 'm') + label(p[0], 182, 'Cặp ' + (i + 1), 'Pair ' + (i + 1)); });
    return fig(200, s, 'Một tế bào có ba cặp NST dài ngắn khác nhau. Mỗi cặp có một chiếc từ bố và một chiếc từ mẹ.', 'A cell with three pairs of chromosomes of different lengths. Each pair has one from the father and one from the mother.');
  })();

  /* ---------- q09: ba đời trong nhà Lan ---------- */
  var figFamily = (function () {
    function man(x, y, vi, en) { return rect(x - 36, y - 20, 72, 40, '#dbeafe', BLUE, 'man') + label(x, y, vi, en); }
    function woman(x, y, vi, en) { return rect(x - 36, y - 20, 72, 40, '#fee2e2', RED, 'woman', 20) + label(x, y, vi, en); }
    var s = line(56, 36, 152, 36, SOFT, 3) + line(248, 36, 344, 36, SOFT, 3) + line(100, 36, 100, 120, SOFT, 3) + line(300, 36, 300, 120, SOFT, 3) + line(100, 120, 300, 120, SOFT, 3) + line(200, 120, 200, 200, SOFT, 3);
    s += man(48, 36, '1') + woman(152, 36, '2') + man(248, 36, '3') + woman(352, 36, '4') + man(100, 120, 'Bố', 'Dad') + woman(300, 120, 'Mẹ', 'Mum') + woman(200, 200, 'Lan');
    s += rect(20, 246, 24, 20, '#dbeafe', BLUE) + label(54, 256, 'Nam', 'Male', { anchor: 'start' }) + rect(200, 246, 32, 20, '#fee2e2', RED, null, 10) + label(242, 256, 'Nữ', 'Female', { anchor: 'start' });
    return fig(278, s, 'Sơ đồ gia đình ba đời. Người số 1 (nam) và số 2 (nữ) sinh ra bố. Người số 3 (nam) và số 4 (nữ) sinh ra mẹ. Bố và mẹ sinh ra Lan, là con gái.', 'A family diagram of three generations. Person 1 (male) and person 2 (female) are the parents of Dad. Person 3 (male) and person 4 (female) are the parents of Mum. Dad and Mum have a daughter, Lan.');
  })();

  /* ---------- q13: hai cặp gene trên cùng một cặp NST ---------- */
  var figLinked = (function () {
    var s = '';
    [[150, 'b', 'A', 'B'], [250, 'm', 'a', 'b']].forEach(function (c) {
      s += '<g class="link" data-n="' + c[2] + c[3] + '">' + rect(c[0] - 12, 20, 24, 170, c[1] === 'b' ? '#bfdbfe' : '#fecaca', SOFT, 'nst', 12) + line(c[0] - 12, 70, c[0] + 12, 70, INK, 5) + line(c[0] - 12, 140, c[0] + 12, 140, INK, 5) + '</g>' + label(c[0] + (c[1] === 'b' ? -34 : 34), 70, c[2]) + label(c[0] + (c[1] === 'b' ? -34 : 34), 140, c[3]);
    });
    return fig(210, s, 'Một cặp NST tương đồng. Chiếc bên trái mang allele A và B. Chiếc bên phải mang allele a và b.', 'A pair of homologous chromosomes. The left one carries alleles A and B. The right one carries alleles a and b.');
  })();

  /* ---------- q15: đời con khi ruồi cái F₁ lai phân tích, 1 con = 0,34 đơn vị ---------- */
  var figCross = (function () {
    var Y = 206, s = label(14, 20, 'Số ruồi con', 'Number of flies', { anchor: 'start' });
    [['Xám, dài', 'Grey, long', 415], ['Đen, cụt', 'Black, short', 405], ['Xám, cụt', 'Grey, short', 92], ['Đen, dài', 'Black, long', 88]].forEach(function (b, i) {
      var x = 24 + i * 94, h = b[2] * 0.34, vi = b[0].split(', '), en = b[1].split(', ');
      s += rect(x, Y - h, 66, h, i < 2 ? '#bfdbfe' : '#fde68a', SOFT, 'fly') + label(x + 33, Y - h - 14, String(b[2])) + label(x + 33, Y + 20, vi[0], en[0]) + label(x + 33, Y + 44, vi[1], en[1]);
    });
    return fig(266, s + line(12, Y, 388, Y, INK, 3), 'Biểu đồ cột số ruồi con. Thân xám, cánh dài: 415. Thân đen, cánh cụt: 405. Thân xám, cánh cụt: 92. Thân đen, cánh dài: 88.', 'A bar chart of the number of young flies. Grey body, long wings: 415. Black, short: 405. Grey, short: 92. Black, long: 88.');
  })();

  /* ---------- q16: NST ban đầu A-B-C-D-E và bốn dạng ---------- */
  var FORMS = ['ABE', 'ADCBE', 'ABCDEXY', 'ABCBCDE'];
  var figForms = (function () {
    function row(t, y) { return t.split('').map(function (c, k) { return rect(120 + k * 36, y - 16, 36, 32, c === 'X' || c === 'Y' ? '#fecaca' : '#bfdbfe', SOFT, 'seg') + label(138 + k * 36, y, c); }).join(''); }
    var s = label(14, 26, 'Ban đầu', 'Original', { anchor: 'start' }) + '<g class="form" data-n="0">' + row('ABCDE', 26) + '</g>' + line(12, 54, 388, 54, GRID, 3);
    FORMS.forEach(function (t, i) { s += label(14, 82 + i * 46, 'Hình ' + (i + 1), 'Pic. ' + (i + 1), { anchor: 'start' }) + '<g class="form" data-n="' + (i + 1) + '">' + row(t, 82 + i * 46) + '</g>'; });
    return fig(248, s, 'NST ban đầu có các đoạn A, B, C, D, E. Hình 1: A, B, E. Hình 2: A, D, C, B, E. Hình 3: A, B, C, D, E, X, Y, trong đó X, Y là của NST khác. Hình 4: A, B, C, B, C, D, E.', 'The original chromosome has segments A, B, C, D, E. Picture 1: A, B, E. Picture 2: A, D, C, B, E. Picture 3: A, B, C, D, E, X, Y, where X and Y are from another chromosome. Picture 4: A, B, C, B, C, D, E.');
  })();

  /* ---------- q19: số chiếc của từng loại NST trong bốn tế bào ---------- */
  var figSets = fig(256, table([20, 140, 200, 260, 320, 380], [16, 60, 104, 148, 192, 236], [
    [['Loại NST', 'Type'], '1', '2', '3', '4'], [['Tế bào P', 'Cell P'], '2', '2', '2', '2'], [['Tế bào Q', 'Cell Q'], '3', '3', '3', '3'], [['Tế bào R', 'Cell R'], '2', '3', '4', '3'], [['Tế bào S', 'Cell S'], '4', '4', '4', '4']
  ]), 'Bảng số chiếc của bốn loại NST trong bốn tế bào. Tế bào P: 2, 2, 2, 2. Tế bào Q: 3, 3, 3, 3. Tế bào R: 2, 3, 4, 3. Tế bào S: 4, 4, 4, 4.', 'A table of how many copies of four chromosome types are in four cells. Cell P: 2, 2, 2, 2. Cell Q: 3, 3, 3, 3. Cell R: 2, 3, 4, 3. Cell S: 4, 4, 4, 4.');

  /* ---------- tl2: đời con của ruồi đực F₁ lai phân tích, 1 con = 0,9 đơn vị ---------- */
  var figTest = (function () {
    var Y = 196, s = label(14, 20, 'Số ruồi con', 'Number of flies', { anchor: 'start' });
    [['Xám, dài', 'Grey, long', 152, 60], ['Đen, cụt', 'Black, short', 148, 226]].forEach(function (b) { var h = b[2] * 0.9; s += rect(b[3], Y - h, 110, h, '#bfdbfe', SOFT, 'test') + label(b[3] + 55, Y - h / 2, String(b[2])) + label(b[3] + 55, Y + 20, b[0], b[1]); });
    return fig(232, s + line(20, Y, 380, Y, INK, 3), 'Biểu đồ cột số ruồi con. Thân xám, cánh dài: 152. Thân đen, cánh cụt: 148.', 'A bar chart of the number of young flies. Grey body, long wings: 152. Black body, short wings: 148.');
  })();

  var CD = 'b9-chromosomes-division', SL = 'b9-sex-linkage', CM = 'b9-chromosome-mutation';

  var groups = [
    { title: { vi: 'Phần 1 · Nhiễm sắc thể, nguyên phân, giảm phân (Bài 42–43)', en: 'Part 1 · Chromosomes, mitosis, meiosis (Lessons 42–43)' }, items: [
      // q01 · thông hiểu · giao tử có một chiếc của mỗi cặp
      q('q01', 'connect', CD, 2,
        'Hình trên cùng là bộ nhiễm sắc thể (NST) trong tế bào cơ thể của một loài. Chiếc xanh từ bố, chiếc đỏ từ mẹ. Hình nào là giao tử bình thường của loài đó?',
        'The top picture shows the chromosomes in a body cell of a species. Blue ones came from the father and red ones from the mother. Which picture is a normal gamete of that species?',
        [
          o('Hình 3', 'Picture 3', 'Mỗi cặp góp đúng một chiếc, nên có bốn độ dài khác nhau.', 'Each pair gives exactly one, so there are four different lengths.'),
          o('Hình 1', 'Picture 1', 'Số lượng là 4, nhưng con so độ dài: hai cặp ngắn góp chiếc nào?', 'There are 4, but compare the lengths: what did the two short pairs give?'),
          o('Hình 2', 'Picture 2', 'Ở đây vẫn đủ cả hai chiếc của mỗi cặp. Giao tử nhận mấy chiếc của một cặp?', 'Both members of each pair are still here. How many of a pair does a gamete get?'),
          o('Hình 4', 'Picture 4', 'Con đếm số độ dài khác nhau rồi so với tế bào cơ thể. Có cặp nào bị bỏ sót không?', 'Count the different lengths and compare with the body cell. Is any pair left out?')
        ],
        'Tế bào cơ thể có bốn cặp (2n = 8). Giao tử có một chiếc của mỗi cặp (n = 4). Chiếc ấy từ bố hay từ mẹ đều được.',
        'The body cell has four pairs (2n = 8). A gamete has one of each pair (n = 4). It may be the one from the father or the mother.', figGamete),
      // q02 · vận dụng · 39 − 23 = 16
      q('q02', 'compute', CD, 0,
        'Bảng ghi số NST trong tế bào cơ thể của bốn loài. Một giao tử của gà nhiều hơn một giao tử của người bao nhiêu NST?',
        'The table shows the chromosome number in body cells of four species. How many more chromosomes does a chicken gamete have than a human gamete?',
        [
          o('16', '16', 'Giao tử gà có 39 NST, giao tử người có 23.', 'A chicken gamete has 39 and a human gamete has 23.'),
          o('32', '32', 'Đây là hiệu giữa hai tế bào cơ thể. Con đọc lại xem đề hỏi loại tế bào nào.', 'This is the difference between body cells. Check which cells the question asks about.'),
          o('55', '55', 'Cách này lấy tế bào cơ thể của gà trừ giao tử của người. Con đổi cả hai sang giao tử.', 'This takes a human gamete from a chicken body cell. Use gametes for both.'),
          o('62', '62', 'Cách này cộng hai số lại. Muốn biết nhiều hơn bao nhiêu thì con làm phép gì?', 'This adds the two numbers. What do you do to find how many more?')
        ],
        'Giao tử có một nửa số NST: 78 : 2 = 39 và 46 : 2 = 23. Hiệu là 39 − 23 = 16. Nhiều NST hơn không có nghĩa là tiến hoá hơn.',
        'Gametes have half the number: 78 ÷ 2 = 39 and 46 ÷ 2 = 23. The difference is 39 − 23 = 16. More chromosomes does not mean more evolved.', figSpecies),
      // q03 · nhận biết · DNA quấn quanh histone
      q('q03', 'connect', CD, 3,
        'Mai làm mô hình một NST bằng cách quấn sợi len quanh nhiều hạt gỗ rồi cuộn chặt lại. Sợi len và hạt gỗ ứng với gì?',
        'Mai makes a model of a chromosome by winding wool around many wooden beads and coiling it tightly. What do the wool and the beads stand for?',
        [
          o('Sợi len là DNA, hạt gỗ là protein histone', 'The wool is DNA and the beads are histone proteins', 'DNA rất dài nên phải quấn quanh protein mới gọn được trong nhân.', 'DNA is very long, so it winds around proteins to fit in the nucleus.'),
          o('Sợi len là protein histone, hạt gỗ là DNA', 'The wool is histone protein and the beads are DNA', 'Con nghĩ xem DNA có dạng sợi dài hay dạng cục tròn.', 'Think whether DNA is a long thread or a round lump.'),
          o('Sợi len là RNA, hạt gỗ là các ribosome', 'The wool is RNA and the beads are ribosomes', 'Đây là cặp làm việc lúc dịch mã. NST lưu thông tin di truyền bằng phân tử nào?', 'These work together in translation. Which molecule stores genetic information in a chromosome?'),
          o('Sợi len là một gene, hạt gỗ là tâm động', 'The wool is one gene and the beads are centromeres', 'Mỗi NST chỉ có một tâm động, còn mô hình có rất nhiều hạt. Con tìm thứ khác.', 'A chromosome has one centromere, but the model has many beads. Look for something else.')
        ],
        'NST gồm DNA quấn quanh protein histone rồi cuộn lại nhiều lần. Các gene nằm nối nhau dọc theo NST.',
        'A chromosome is DNA wound around histone proteins and coiled many times. Genes lie along it one after another.'),
      // q04 · nhận biết · tâm động
      q('q04', 'connect', CD, 1,
        'Hình vẽ một NST kép ngay trước khi tế bào chia. Vị trí số 2 là gì?',
        'The picture shows a doubled chromosome just before a cell divides. What is part 2?',
        [
          o('Tâm động', 'Centromere', 'Đây là chỗ hai chromatid chị em dính vào nhau.', 'This is where the two sister chromatids are joined.'),
          o('Chromatid', 'Chromatid', 'Tên này chỉ cả một sợi dài trong hai sợi giống nhau. Con xem số 2 chỉ vào đâu.', 'This names one of the two long identical strands. See where number 2 points.'),
          o('Nucleotide', 'Nucleotide', 'Đơn vị này nhỏ tới mức không thể vẽ riêng trong hình. Con tìm tên của chỗ dính.', 'This unit is far too small to show here. Find the name of the joining point.'),
          o('Ribosome', 'Ribosome', 'Bộ phận này nối amino acid thành chuỗi, không nằm trên NST.', 'This part joins amino acids into chains. It is not on a chromosome.')
        ],
        'NST kép gồm hai chromatid chị em giống nhau, dính ở tâm động. Đếm tâm động là đếm được số NST.',
        'A doubled chromosome has two identical sister chromatids joined at the centromere. Counting centromeres counts chromosomes.', figDouble),
      // q05 · vận dụng · 6 → 12 → 6 → 3
      q('q05', 'compute', CD, 2,
        'Một tế bào sinh dục chín có 6 đơn vị DNA trong nhân khi chưa chép (giả sử). Tế bào chép DNA rồi giảm phân xong. Mỗi tế bào con có bao nhiêu đơn vị DNA?',
        'The nucleus of a mature sex cell has 6 units of DNA before copying (made-up). The cell copies its DNA and completes meiosis. How many units of DNA does each new cell have?',
        [
          o('3 đơn vị', '3 units', 'Chép thành 12 rồi chia đều cho bốn tế bào con.', 'It is copied to 12, then shared equally among four new cells.'),
          o('6 đơn vị', '6 units', 'Số này đúng nếu tế bào chỉ chia một lần. Giảm phân có mấy lần chia?', 'This is right if the cell divides once. How many divisions are in meiosis?'),
          o('12 đơn vị', '12 units', 'Đây là lúc vừa chép xong, chưa chia. Con chia tiếp cho các tế bào con.', 'This is just after copying, before dividing. Now share it among the new cells.'),
          o('1,5 đơn vị', '1.5 units', 'Cách này chia ngay 6 cho bốn tế bào con. Trước khi chia, tế bào đã làm gì với DNA?', 'This shares 6 among four cells. What did the cell do with its DNA first?')
        ],
        '6 · 2 = 12 đơn vị sau khi chép. Giảm phân cho bốn tế bào con: 12 : 4 = 3 đơn vị, bằng một nửa lúc đầu.',
        '6 · 2 = 12 units after copying. Meiosis gives four cells: 12 ÷ 4 = 3 units, half of the start.'),
      // q06 · thông hiểu · giảm phân cũng chỉ chép một lần
      q('q06', 'find-error', CD, 3,
        'Sơn lập bảng so nguyên phân (cột giữa) với giảm phân (cột phải). Dòng nào sai?',
        'Son makes a table comparing mitosis (middle column) and meiosis (right column). Which row is wrong?',
        [
          o('Dòng “Chép DNA”', 'The row “DNA copying”', 'Giảm phân chia hai lần nhưng DNA chỉ chép một lần, ở trước lần chia đầu.', 'Meiosis divides twice, but DNA is copied only once, before the first division.'),
          o('Dòng “Số lần chia”', 'The row “Divisions”', 'Giảm phân I rồi giảm phân II, đúng như bảng ghi. Con xét dòng khác.', 'Meiosis I and then meiosis II, as the table says. Check another row.'),
          o('Dòng “Tế bào con”', 'The row “New cells”', 'Chia một lần thì ra hai, chia hai lần thì ra bốn. Con xét dòng khác.', 'One division gives two and two divisions give four. Check another row.'),
          o('Dòng “Bộ NST con”', 'The row “Set in each”', 'Nguyên phân giữ nguyên bộ NST, giảm phân làm giảm đi một nửa. Con xét dòng khác.', 'Mitosis keeps the set and meiosis halves it. Check another row.')
        ],
        'Nếu giảm phân chép DNA hai lần thì tế bào con vẫn có bộ 2n. Chép một lần, chia hai lần thì mới còn n.',
        'If meiosis copied DNA twice, the new cells would still be 2n. Copying once and dividing twice is what gives n.', figCompare),
      // q07 · đời sống · việc nào cần giảm phân
      q('q07', 'real-world', CD, 1,
        'Việc nào dưới đây cần tới giảm phân?',
        'Which of these needs meiosis?',
        [
          o('Cây bưởi tạo giao tử trong nhị hoa', 'A pomelo tree making gametes in its stamens', 'Giao tử chỉ có một chiếc của mỗi cặp NST nên phải nhờ giảm phân.', 'Gametes have one of each chromosome pair, so meiosis is needed.'),
          o('Vết xước trên đầu gối con liền da lại', 'A scratch on your knee healing over', 'Da mới cần tế bào giống hệt tế bào cũ. Cách chia nào cho tế bào con y như mẹ?', 'New skin needs cells just like the old ones. Which division gives identical cells?'),
          o('Củ khoai lang để lâu mọc ra mầm mới', 'A stored sweet potato growing new shoots', 'Mầm lớn lên từ chính tế bào cơ thể của củ. Ở đây có tạo giao tử không?', 'The shoots grow from body cells of the root. Are any gametes made here?'),
          o('Em bé mỗi tháng lại dài thêm một chút', 'A baby getting a little longer each month', 'Cơ thể lớn lên nhờ thêm nhiều tế bào cơ thể. Con tìm việc có tạo giao tử.', 'A body grows by adding body cells. Look for the one that makes gametes.')
        ],
        'Lớn lên, liền vết thương, mọc mầm đều nhờ nguyên phân. Giảm phân chỉ xảy ra ở tế bào sinh dục giai đoạn chín.',
        'Growing, healing and sprouting all use mitosis. Meiosis happens only in mature sex cells.'),
      // q08 · vận dụng · 2 × 2 × 2 = 8
      q('q08', 'compute', CD, 0,
        'Một loài có ba cặp NST như hình. Khi giảm phân, các cặp rời nhau độc lập (coi như không có đổi đoạn). Xét chiếc từ bố hay từ mẹ, cơ thể này có thể tạo ra bao nhiêu loại giao tử?',
        'A species has three pairs of chromosomes, as shown. In meiosis the pairs separate independently (assume no swapping of segments). Counting which one comes from the father or mother, how many kinds of gametes can this body make?',
        [
          o('8 loại', '8 kinds', 'Mỗi cặp có 2 cách chọn, ba cặp thì nhân lại: 2 · 2 · 2.', 'Each pair has 2 choices, and three pairs multiply: 2 · 2 · 2.'),
          o('6 loại', '6 kinds', 'Cách này cộng 2 + 2 + 2. Con thử liệt kê với hai cặp trước xem được mấy loại.', 'This adds 2 + 2 + 2. Try listing the kinds for two pairs first.'),
          o('3 loại', '3 kinds', 'Đây là số cặp NST. Mỗi cặp cho giao tử mấy cách chọn?', 'This is the number of pairs. How many choices does each pair give?'),
          o('2 loại', '2 kinds', 'Cách này coi ba chiếc từ bố luôn đi cùng nhau. Đề nói các cặp rời nhau thế nào?', 'This assumes the three from the father always stay together. How do the pairs separate?')
        ],
        'Cặp 1 có 2 cách, cặp 2 có 2 cách, cặp 3 có 2 cách: 2 · 2 · 2 = 8. Vì vậy anh chị em ruột thường không giống hệt nhau.',
        'Pair 1 has 2 choices, pair 2 has 2 and pair 3 has 2: 2 · 2 · 2 = 8. That is why brothers and sisters are usually not identical.', figThree)
    ] },
    { title: { vi: 'Phần 2 · NST giới tính và di truyền liên kết (Bài 44–45)', en: 'Part 2 · Sex chromosomes and linkage (Lessons 44–45)' }, items: [
      // q09 · vận dụng · X của bố đến từ bà nội
      q('q09', 'connect', SL, 1,
        'Lan có cặp NST giới tính XX, một chiếc nhận từ bố. Hình là sơ đồ gia đình Lan. Chiếc X ấy trước đó bố nhận từ ai?',
        'Lan has the sex chromosomes XX, and one X came from her dad. The picture shows her family. Who did her dad get that X from?',
        [
          o('Bà nội (số 2)', 'Her dad’s mother (2)', 'Bố có cặp XY. Y đến từ ông nội nên X phải đến từ bà nội.', 'He is XY. His Y came from his father, so his X came from his mother.'),
          o('Ông nội (số 1)', 'Her dad’s father (1)', 'Ông nội sinh con trai thì đã truyền cho con chiếc NST giới tính nào?', 'This man had a son. Which sex chromosome did he pass on?'),
          o('Bà ngoại (số 4)', 'Her mum’s mother (4)', 'Con lần theo hình: người này là mẹ của ai trong nhà?', 'Follow the diagram: whose mother is this person?'),
          o('Ông ngoại (số 3)', 'Her mum’s father (3)', 'Người này truyền NST cho mẹ của Lan. Đề đang hỏi chiếc đi qua bố.', 'This person passed chromosomes to Lan’s mother. The question follows the one from her father.')
        ],
        'Bố chỉ có một X, nhận từ bà nội. Vì vậy người con gái nào của bố cũng nhận đúng chiếc X ấy.',
        'The father has only one X, from his own mother. So every daughter of his gets that same X.', figFamily),
      // q10 · vận dụng · 1 000 × 90% : 2 = 450
      q('q10', 'compute', SL, 2,
        'Ở gà, con trống là ZZ, con mái là ZW. Trại ấp 1 000 trứng đã thụ tinh, tỉ lệ nở là 90% (giả sử). Trống và mái nhiều ngang nhau. Trại có khoảng bao nhiêu gà mái con?',
        'In chickens, males are ZZ and females are ZW. A farm incubates 1 000 fertilised eggs and 90% hatch (made-up). Males and females are equally common. About how many female chicks are there?',
        [
          o('450', '450', 'Có 900 trứng nở, khoảng một nửa số gà con là ZW.', '900 eggs hatch, and about half of the chicks are ZW.'),
          o('900', '900', 'Đây là tất cả gà con nở ra. Con tách riêng gà mái.', 'This is all the chicks. Separate out the females.'),
          o('500', '500', 'Cách này quên những trứng không nở. Con đọc lại tỉ lệ nở.', 'This forgets the eggs that do not hatch. Check the hatching rate.'),
          o('225', '225', 'Cách này chia đôi hai lần. Con xem gà con chỉ có mấy giới tính.', 'This halves twice. How many sexes do the chicks have?')
        ],
        '1 000 · 90 : 100 = 900 gà con. Mái mẹ cho hai loại trứng, mang Z hoặc W, nhiều ngang nhau: 900 : 2 = 450.',
        '1 000 · 90 ÷ 100 = 900 chicks. The hen makes two kinds of eggs, with Z or W, in equal numbers: 900 ÷ 2 = 450.'),
      // q11 · thông hiểu · ong đực từ trứng không thụ tinh
      q('q11', 'what-if', SL, 3,
        'Ở ong mật, trứng được thụ tinh nở thành ong cái (2n). Trứng không được thụ tinh nở thành ong đực (n). Câu nào đúng về một con ong đực?',
        'In honeybees, fertilised eggs become females (2n). Unfertilised eggs become males (n). Which sentence about a male bee is right?',
        [
          o('Nó có mẹ nhưng không có bố', 'It has a mother but no father', 'Trứng của mẹ tự phát triển, không có tinh trùng nào góp NST.', 'The mother’s egg develops by itself, with no sperm adding chromosomes.'),
          o('Nó có cả bố lẫn mẹ như ong cái', 'It has both a father and a mother, like a female', 'Muốn có bố thì trứng phải gặp tinh trùng. Con đọc lại câu thứ hai của đề.', 'To have a father, the egg must meet a sperm. Read the second sentence again.'),
          o('Nó có bố nhưng không có mẹ', 'It has a father but no mother', 'Con xem ong đực nở ra từ đâu, và ai đẻ ra thứ đó.', 'See what a male bee hatches from, and who laid it.'),
          o('Nó có gấp đôi số NST của ong cái', 'It has twice as many chromosomes as a female', 'Con so kí hiệu n với 2n xem bên nào nhiều hơn.', 'Compare n with 2n. Which is larger?')
        ],
        'Ong đực chỉ nhận bộ NST n từ trứng của mẹ. Đây là cách xác định giới tính bằng số bộ NST, khác với người.',
        'A male bee gets only the n set from its mother’s egg. Here the number of sets decides the sex, unlike in humans.'),
      // q12 · đời sống, đạo đức
      q('q12', 'real-world', SL, 1,
        'Dì Hà đang mang thai. Có người rủ dì đi làm dịch vụ chọn con trai. Lời khuyên nào đúng nhất?',
        'Aunt Ha is pregnant. Someone invites her to use a service that picks a baby boy. What is the best advice?',
        [
          o('Không làm, vì luật cấm và con nào cũng quý', 'Don’t: the law forbids it and every child is precious', 'Pháp luật Việt Nam cấm lựa chọn giới tính thai nhi.', 'Vietnamese law forbids choosing the sex of a baby.'),
          o('Nên làm, vì nhà nào cũng cần có một con trai', 'Do it: every family needs to have a son', 'Con gái và con trai đều quý như nhau. Con nghĩ thêm xem luật nói gì.', 'Girls and boys are equally precious. Think about what the law says too.'),
          o('Nên làm, miễn là chọn được nơi có giá rẻ', 'Do it, as long as the price is low', 'Giá rẻ hay đắt không phải là vấn đề. Việc này có được phép không?', 'The price is not the point. Is it allowed at all?'),
          o('Dì chỉ cần ăn mặn thì sẽ sinh được con trai', 'She only has to eat salty food to have a boy', 'Giới tính của bé đã định từ lúc trứng gặp tinh trùng. Thức ăn có đổi được NST không?', 'The baby’s sex was set when egg met sperm. Can food change chromosomes?')
        ],
        'Bé là trai hay gái tuỳ vào tinh trùng mang Y hay X gặp trứng, hoàn toàn ngẫu nhiên. Chọn giới tính còn làm xã hội mất cân bằng nam nữ.',
        'Whether a baby is a boy or a girl depends on whether a Y or an X sperm meets the egg, by pure chance. Choosing the sex also upsets the balance in society.'),
      // q13 · thông hiểu · liên kết, ruồi đực
      q('q13', 'connect', SL, 0,
        'Hình vẽ một cặp NST của ruồi giấm đực mang hai cặp gene. Ở ruồi giấm đực, hai NST này không đổi đoạn cho nhau. Ruồi tạo ra những loại tinh trùng nào?',
        'The picture shows a pair of chromosomes with two gene pairs in a male fruit fly. In male fruit flies these two do not swap segments. Which kinds of sperm does it make?',
        [
          o('AB và ab', 'AB and ab', 'Tinh trùng nhận nguyên cả một chiếc NST nên hai gene đi cùng nhau.', 'Each sperm gets one whole chromosome, so the two genes travel together.'),
          o('Ab và aB', 'Ab and aB', 'Con nhìn chiếc bên trái: trên đó A đứng cùng chữ nào?', 'Look at the left chromosome: which letter is on it with A?'),
          o('AB, Ab, aB và ab', 'AB, Ab, aB and ab', 'Bốn loại chỉ có khi hai cặp gene ở hai cặp NST khác nhau. Con xem lại hình.', 'You get four kinds when the genes are on two different pairs. Look at the picture again.'),
          o('Aa và Bb', 'Aa and Bb', 'A và a nằm trên hai chiếc khác nhau. Giảm phân có để hai chiếc ấy chung một tinh trùng không?', 'A and a are on different chromosomes. Does meiosis leave both in one sperm?')
        ],
        'Các gene trên cùng một NST có xu hướng di truyền cùng nhau. Đó là di truyền liên kết.',
        'Genes on the same chromosome tend to be inherited together. This is linkage.', figLinked),
      // q14 · vận dụng · 240 : 2 = 120
      q('q14', 'compute', SL, 2,
        'Ở một loài cây (giả sử), allele thân cao và allele hạt tròn nằm chung trên một NST. Allele thân thấp và allele hạt dài nằm chung trên chiếc kia. Thân cao, hạt tròn là trội. Cây F₁ mang cả hai chiếc được lai với cây thân thấp, hạt dài. Coi như không có đổi đoạn, 240 cây con có khoảng bao nhiêu cây thân thấp, hạt dài?',
        'In a plant species (made-up), the alleles for tall stems and round seeds are on one chromosome. Those for short stems and long seeds are on the other. Tall and round are dominant. An F₁ plant with both chromosomes is crossed with a plant with short stems and long seeds. With no swapping of segments, about how many of 240 young plants have short stems and long seeds?',
        [
          o('120 cây', '120 plants', 'F₁ chỉ cho hai loại giao tử, nhiều ngang nhau, nên đời con có hai kiểu.', 'F₁ makes only two kinds of gametes in equal numbers, so there are two types of young.'),
          o('60 cây', '60 plants', 'Cách này coi đời con có bốn kiểu bằng nhau. Hai gene ở đây nằm chung hay nằm riêng?', 'This assumes four equal types. Are the two genes here together or apart?'),
          o('80 cây', '80 plants', 'Cách này chia làm ba phần. Con liệt kê các loại giao tử của F₁ rồi đếm.', 'This splits into three parts. List the kinds of F₁ gametes and count.'),
          o('240 cây', '240 plants', 'Nếu tất cả đều thân thấp thì giao tử mang allele thân cao đi đâu?', 'If all were short, where did the gametes with the tall allele go?')
        ],
        'F₁ cho hai loại giao tử theo tỉ lệ 1 : 1. Đời con có 240 : 2 = 120 cây thân cao, hạt tròn và 120 cây thân thấp, hạt dài.',
        'F₁ makes two kinds of gametes, 1 : 1. So there are 240 ÷ 2 = 120 tall plants with round seeds and 120 short plants with long seeds.'),
      // q15 · đọc biểu đồ · đổi đoạn ở ruồi cái
      q('q15', 'explain', SL, 0,
        'Hai gene màu thân và độ dài cánh của ruồi giấm nằm trên cùng một NST. Ruồi **cái** F₁ (thân xám, cánh dài) được lai với ruồi đực thân đen, cánh cụt, kết quả như biểu đồ (giả sử). Vì sao vẫn có ít con thân xám, cánh cụt và thân đen, cánh dài?',
        'In fruit flies, the genes for body colour and wing length are on the same chromosome. A **female** F₁ fly (grey body, long wings) is crossed with a male with a black body and short wings, giving the results in the chart (made-up). Why are there still a few grey flies with short wings and black flies with long wings?',
        [
          o('Có lúc hai NST tương đồng đổi đoạn cho nhau', 'Sometimes the two homologous chromosomes swap segments', 'Sau khi đổi đoạn, một chiếc có thể mang tổ hợp allele mới.', 'After a swap, one chromosome can carry a new combination of alleles.'),
          o('Hai gene này nằm trên hai cặp NST khác nhau', 'The two genes are on two different chromosome pairs', 'Nếu vậy thì bốn cột phải cao gần bằng nhau. Con so chiều cao các cột.', 'Then all four bars would be nearly equal. Compare their heights.'),
          o('Ruồi cái có NST giới tính khác với ruồi đực', 'Female flies have different sex chromosomes from males', 'Điều này đúng nhưng chưa nói gì về hai gene đang xét. Con nghĩ về lúc tạo trứng.', 'True, but it says nothing about these two genes. Think about when eggs are made.'),
          o('Ruồi con tự đổi màu thân khi lớn lên', 'Young flies change their body colour as they grow', 'Màu thân ở đây do gene quy định. Con tìm lí do ở lúc tạo giao tử.', 'Body colour here is set by genes. Look for the reason when gametes form.')
        ],
        'Gene cùng NST thường đi cùng nhau nên hai cột đầu rất cao. Đổi đoạn chỉ xảy ra ở một số tế bào nên kiểu mới ít hơn hẳn.',
        'Genes on one chromosome usually travel together, so the first two bars are tall. Swapping happens in only some cells, so new types are far fewer.', figCross)
    ] },
    { title: { vi: 'Phần 3 · Đột biến nhiễm sắc thể (Bài 46)', en: 'Part 3 · Chromosome mutations (Lesson 46)' }, items: [
      // q16 · thông hiểu · lặp đoạn
      q('q16', 'connect', CM, 3,
        'Hình trên cùng là một NST bình thường, mỗi chữ là một đoạn. Bên dưới là bốn dạng đột biến. Ở dạng nào, một số gene của chính NST này có thêm bản sao?',
        'The top row is a normal chromosome, and each letter is a segment. Below are four mutant forms. In which one do some genes of this chromosome get an extra copy?',
        [
          o('Hình 4', 'Picture 4', 'Khúc B–C xuất hiện hai lần, đó là lặp đoạn.', 'The B–C part appears twice. This is a duplication.'),
          o('Hình 1', 'Picture 1', 'Con đếm số đoạn: ở đây nhiều lên hay ít đi so với ban đầu?', 'Count the segments: are there more or fewer than before?'),
          o('Hình 2', 'Picture 2', 'Vẫn đủ năm chữ, mỗi chữ một lần. Con xem chúng chỉ thay đổi điều gì.', 'All five letters are here once each. See what has changed.'),
          o('Hình 3', 'Picture 3', 'Dài hơn thật, nhưng X và Y có phải chữ của NST ban đầu không?', 'It is longer, but do X and Y belong to the original chromosome?')
        ],
        'Hình 1 là mất đoạn, hình 2 là đảo đoạn, hình 3 là chuyển đoạn, hình 4 là lặp đoạn.',
        'Picture 1 is a deletion, picture 2 an inversion, picture 3 a translocation and picture 4 a duplication.', figForms),
      // q17 · vận dụng · 16 : 2 × 4 = 32
      q('q17', 'compute', CM, 1,
        'Một loài hoa có 2n = 16 (giả sử). Vườn ươm tạo được cây tứ bội của loài này. Mỗi tế bào của cây tứ bội có bao nhiêu NST?',
        'A flower species has 2n = 16 (made-up). A nursery produces a tetraploid plant of this species. How many chromosomes are in each of its cells?',
        [
          o('32 NST', '32 chromosomes', 'Một bộ là 8 chiếc, bốn bộ là 32 chiếc.', 'One set is 8, so four sets are 32.'),
          o('20 NST', '20 chromosomes', 'Cách này chỉ thêm 4 chiếc. Tứ bội nghĩa là có bốn chiếc hay bốn bộ?', 'This only adds 4. Does tetraploid mean four chromosomes or four sets?'),
          o('64 NST', '64 chromosomes', 'Cách này nhân 16 với 4. Số 16 đã gồm mấy bộ rồi?', 'This multiplies 16 by 4. How many sets does 16 already include?'),
          o('24 NST', '24 chromosomes', 'Số này là ba bộ. Con xem “tứ” nghĩa là mấy.', 'This is three sets. Check how many “tetra” means.')
        ],
        '2n = 16 nên n = 16 : 2 = 8. Cây tứ bội 4n có 4 · 8 = 32 NST.',
        '2n = 16, so n = 16 ÷ 2 = 8. A tetraploid (4n) has 4 · 8 = 32 chromosomes.'),
      // q18 · thông hiểu · 45 NST
      q('q18', 'connect', CM, 2,
        'Tế bào cơ thể bình thường của người có 44 NST thường (44A) và 2 NST giới tính. Bộ NST nào là lệch bội **thiếu** một chiếc?',
        'A normal human body cell has 44 ordinary chromosomes (44A) and 2 sex chromosomes. Which set is aneuploid with one chromosome **missing**?',
        [
          o('44A + X', '44A + X', 'Tổng là 45 NST, cặp giới tính chỉ có một chiếc.', 'The total is 45, and the sex pair has only one.'),
          o('44A + XX', '44A + XX', 'Con cộng lại xem tổng là bao nhiêu, rồi so với 46.', 'Add them up and compare the total with 46.'),
          o('44A + XXY', '44A + XXY', 'Đây cũng là lệch bội. Con đếm xem đang thừa hay đang thiếu.', 'This is aneuploid too. Count whether there is one too many or too few.'),
          o('66A + XXX', '66A + XXX', 'Ở đây mọi loại NST đều có ba chiếc. Dạng ấy có gọi là lệch bội không?', 'Here there are three of every chromosome. Is that called aneuploid?')
        ],
        '44 + 1 = 45, thiếu một chiếc so với 46. Chỉ bác sĩ dựa vào xét nghiệm NST mới kết luận được, không đoán qua vẻ ngoài.',
        '44 + 1 = 45, one fewer than 46. Only doctors using a chromosome test can tell; never guess from looks.'),
      // q19 · vận dụng · tam bội khác lệch bội
      q('q19', 'connect', CM, 1,
        'Bảng ghi số chiếc của từng loại NST trong bốn tế bào của cùng một loài cây. Tế bào nào là tam bội?',
        'The table shows how many copies of each chromosome type are in four cells of one plant species. Which cell is triploid?',
        [
          o('Tế bào Q', 'Cell Q', 'Loại NST nào cũng có đúng ba chiếc.', 'Every type has exactly three copies.'),
          o('Tế bào P', 'Cell P', 'Mỗi loại ở đây có hai chiếc. Con nhớ lại “tam” nghĩa là mấy.', 'Each type has two copies here. Recall how many “tri” means.'),
          o('Tế bào R', 'Cell R', 'Tổng số cũng là 12, nhưng các loại không đều nhau. Con so từng cột.', 'The total is also 12, but the types are uneven. Compare column by column.'),
          o('Tế bào S', 'Cell S', 'Đây cũng là đa bội. Con đếm số chiếc của mỗi loại.', 'This is polyploid too. Count the copies of each type.')
        ],
        'Tam bội là mọi loại NST cùng có ba chiếc. Tế bào R chỉ thừa hoặc thiếu ở vài loại nên không phải đa bội.',
        'Triploid means three copies of every type. In cell R the numbers differ from type to type, so it is not polyploid.', figSets),
      // q20 · đời sống, tôn trọng
      q('q20', 'real-world', CM, 3,
        'Lớp có bạn mới, cô giáo cho biết bạn có hội chứng Down. Cách cư xử nào đúng nhất?',
        'There is a new classmate, and the teacher says they have Down syndrome. What is the best way to behave?',
        [
          o('Chơi với bạn như mọi người, giúp khi bạn cần', 'Be friends as with anyone, and help when needed', 'Bạn có thêm một NST 21 do ngẫu nhiên, và bạn cũng cần bạn bè như con.', 'They have an extra chromosome 21 by chance, and they need friends just as you do.'),
          o('Ngồi xa ra, vì hội chứng này có thể lây sang', 'Sit far away, because the syndrome can spread', 'Hội chứng này có từ lúc tạo giao tử, không do vi khuẩn hay virus. Nó có lây được không?', 'It starts when gametes form, not from germs. Can it spread?'),
          o('Hỏi xem bố mẹ bạn đã làm sai điều gì', 'Ask what their parents did wrong', 'Phần lớn trường hợp là ngẫu nhiên. Câu hỏi này có làm bạn buồn không?', 'Most cases happen by chance. Would this question hurt them?'),
          o('Khuyên bạn uống thuốc để bỏ bớt NST thừa', 'Tell them to take medicine to remove the chromosome', 'NST thừa có trong rất nhiều tế bào. Có thuốc nào lấy nó ra được không?', 'The extra chromosome is in a great many cells. Can any medicine take it out?')
        ],
        'Hội chứng Down là do thừa một NST 21, không lây và không phải lỗi của ai. Bạn học, chơi và tiến bộ được khi có người hỗ trợ.',
        'Down syndrome comes from an extra chromosome 21. It does not spread and is nobody’s fault. With support, they can learn, play and make progress.'),
      // q21 · thông hiểu
      q('q21', 'explain', CM, 2,
        'Cùng một khúc NST dài như nhau, bị mất đi thường gây hại nặng hơn bị đảo ngược ngay tại chỗ. Lí do nào hợp lí nhất?',
        'For a chromosome part of the same length, losing it usually does more harm than having it turned around in place. What is the best reason?',
        [
          o('Mất đoạn làm tế bào thiếu nhiều gene', 'A deletion leaves the cell short of many genes', 'Đảo đoạn thì phần lớn gene vẫn còn, chỉ đổi thứ tự.', 'After an inversion most genes are still there, only in another order.'),
          o('Mất đoạn làm tế bào có thêm nhiều gene', 'A deletion gives the cell many extra genes', 'Con nghĩ lại chữ “mất”: số gene khi ấy tăng hay giảm?', 'Think about the word “losing”: do genes increase or decrease?'),
          o('Đảo đoạn không hề làm NST thay đổi gì', 'An inversion does not change the chromosome', 'NST vẫn khác đi về thứ tự các đoạn. Con so xem mỗi dạng còn giữ được những gene nào.', 'The order of the parts does change. Compare which genes each form still has.'),
          o('Mất đoạn chỉ xảy ra ở người, không ở cây', 'Deletions happen only in people, not in plants', 'Loài nào có NST cũng có thể gặp đột biến này. Con so số gene còn lại.', 'Any species with chromosomes can have it. Compare the genes that are left.')
        ],
        'Một khúc NST mang nhiều gene, mất đi là thiếu hẳn. Đảo đoạn cũng có thể gây hại nếu chỗ đứt nằm giữa một gene.',
        'A chromosome part carries many genes, and a deletion removes them all. An inversion can also do harm if a break falls inside a gene.'),
      // q22 · vận dụng · đa bội cho lá to
      q('q22', 'real-world', CM, 0,
        'Một vườn rau muốn có giống lá to và dày hơn, nhân giống bằng cách giâm cành nên không cần hạt. Hướng chọn giống nào hợp lí nhất?',
        'A vegetable farm wants a variety with bigger, thicker leaves. It grows new plants from cuttings, so it needs no seeds. Which breeding idea is best?',
        [
          o('Tạo cây đa bội rồi giâm cành', 'Make polyploid plants and grow cuttings', 'Tế bào đa bội thường to hơn nên lá cũng thường to hơn.', 'Polyploid cells are usually bigger, and so are the leaves.'),
          o('Tạo cây mất một khúc NST lớn', 'Make plants that lack a big chromosome part', 'Thiếu nhiều gene thì cây khoẻ lên hay yếu đi? Con cân nhắc lại.', 'Does lacking many genes make a plant stronger or weaker? Think again.'),
          o('Tạo cây lệch bội thiếu hai NST', 'Make plants missing two chromosomes', 'Bộ NST lệch thường làm cây phát triển kém. Con tìm dạng mà mọi loại NST cùng tăng.', 'An unbalanced set usually harms growth. Look for a form in which every type increases.'),
          o('Tạo cây chỉ còn một nửa số NST', 'Make plants with half the chromosomes', 'Tế bào ít DNA hơn thường to ra hay nhỏ đi? Con nhớ lại lá của cây 4n.', 'Are cells with less DNA usually bigger or smaller? Recall the leaves of 4n plants.')
        ],
        'Cây đa bội thường có lá, thân, củ to. Giâm cành dựa vào nguyên phân nên cây con giữ nguyên bộ NST đa bội.',
        'Polyploid plants usually have big leaves, stems and roots. Cuttings grow by mitosis, so new plants keep the polyploid set.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · 2n = 14; 6 tế bào × 4 = 24 tế bào; 24 × 14 = 336; 3n = 21
    { id: 'tl1', points: 1.5, review: CD,
      prompt: { vi: '**Bài 1** (1,5 điểm). Một loài cây có 2n = 14 (giả sử).\na) Ở kì giữa của nguyên phân, một tế bào rễ có bao nhiêu NST kép, bao nhiêu chromatid?\nb) Có 6 tế bào rễ cùng nguyên phân hai lần liền. Tạo ra bao nhiêu tế bào con, tất cả có bao nhiêu NST?\nc) Một tế bào sinh dục chín giảm phân. Tạo ra mấy tế bào con, mỗi tế bào có bao nhiêu NST?\nd) Nhờ hai quá trình nào mà cây con mọc từ hạt lại có đúng 14 NST? Giải thích.\ne) Dạng tam bội của loài này có bao nhiêu NST trong mỗi tế bào?\ng) Vì sao cây tam bội rất ít hạt?',
        en: '**Problem 1** (1.5 points). A plant species has 2n = 14 (made-up).\na) At metaphase of mitosis, how many doubled chromosomes and how many chromatids does a root cell have?\nb) 6 root cells each go through mitosis twice in a row. How many new cells are there, and how many chromosomes do they have in all?\nc) One mature sex cell goes through meiosis. How many new cells form, and how many chromosomes are in each?\nd) Which two processes give a plant grown from seed exactly 14 chromosomes again? Explain.\ne) How many chromosomes are in each cell of the triploid form of this species?\ng) Why does a triploid plant have very few seeds?' },
      solution: { vi: '• a) Có 14 NST kép và 14 · 2 = 28 (chromatid) (0,25 điểm)\n• b) Có 6 · 2 · 2 = 24 (tế bào con), tất cả có 24 · 14 = 336 (NST) (0,25 điểm)\n• c) Tạo ra 4 tế bào con, mỗi tế bào có 14 : 2 = 7 (NST) (0,25 điểm)\n• d) Giảm phân cho giao tử có 7 NST, thụ tinh ghép 7 + 7 = 14 (0,25 điểm)\n• e) Tam bội có ba bộ: 3 · 7 = 21 (NST) (0,25 điểm)\n• g) Mỗi loại NST có ba chiếc nên không chia đều được khi giảm phân, giao tử hỏng gần hết (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay làm đúng cách mà tính sai số, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 14 doubled chromosomes and 14 · 2 = 28 chromatids (0.25 pts)\n• b) 6 · 2 · 2 = 24 new cells, with 24 · 14 = 336 chromosomes in all (0.25 pts)\n• c) 4 new cells form, each with 14 ÷ 2 = 7 chromosomes (0.25 pts)\n• d) Meiosis gives gametes with 7 chromosomes, and fertilisation joins 7 + 7 = 14 (0.25 pts)\n• e) A triploid has three sets: 3 · 7 = 21 chromosomes (0.25 pts)\n• g) There are three of each chromosome, so they cannot be shared equally in meiosis and nearly all gametes fail (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or the right method with a wrong number, is **Partly right**; one point at most is **Not yet right**.' } },
    // tl2 · 152 + 148 = 300; phân li độc lập: 300 : 4 = 75
    { id: 'tl2', points: 1.5, review: SL,
      prompt: { vi: '**Bài 2** (1,5 điểm). Ở ruồi giấm, B (thân xám) trội so với b (thân đen), V (cánh dài) trội so với v (cánh cụt). Lai ruồi thuần chủng thân xám, cánh dài với ruồi thân đen, cánh cụt được F₁. Cho ruồi **đực** F₁ lai với ruồi cái thân đen, cánh cụt, kết quả như biểu đồ (giả sử).\na) F₁ có màu thân và cánh thế nào?\nb) Đời con có tất cả bao nhiêu con? Hai kiểu xấp xỉ theo tỉ lệ nào?\nc) Nếu hai cặp gene nằm trên hai cặp NST khác nhau thì đời con có mấy kiểu, mỗi kiểu khoảng bao nhiêu con?\nd) So với kết quả thật, con kết luận gì về vị trí của hai cặp gene?\ne) Viết hai loại tinh trùng của ruồi đực F₁.\ng) Người chọn giống được lợi gì khi hai gene tốt nằm gần nhau trên một NST?',
        en: '**Problem 2** (1.5 points). In fruit flies, B (grey body) is dominant over b (black body), and V (long wings) over v (short wings). Pure-bred grey flies with long wings are crossed with black flies with short wings to give F₁. A **male** F₁ fly is crossed with a black female with short wings. The chart shows the results (made-up).\na) What body colour and wings do F₁ flies have?\nb) How many young flies are there in all? What is the approximate ratio of the two types?\nc) If the two gene pairs were on two different chromosome pairs, how many types would there be, and about how many flies of each?\nd) Compared with the real results, what do you conclude about where the two gene pairs are?\ne) Write the two kinds of sperm of the F₁ male.\ng) How does it help plant and animal breeders when two good genes are close together on one chromosome?' },
      solution: { vi: '• a) F₁ đều thân xám, cánh dài, vì B và V là trội (0,25 điểm)\n• b) Có 152 + 148 = 300 (con), tỉ lệ xấp xỉ 1 : 1 (0,25 điểm)\n• c) Khi ấy có 4 kiểu, mỗi kiểu khoảng 300 : 4 = 75 (con) (0,25 điểm)\n• d) Chỉ có 2 kiểu nên hai cặp gene nằm trên cùng một cặp NST, di truyền liên kết (0,25 điểm)\n• e) Hai loại tinh trùng: BV và bv (0,25 điểm)\n• g) Hai gene thường được truyền cùng nhau, nên giữ được cả hai tính trạng tốt ở đời sau (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) All F₁ flies are grey with long wings, because B and V are dominant (0.25 pts)\n• b) There are 152 + 148 = 300 flies, in a ratio of about 1 : 1 (0.25 pts)\n• c) There would be 4 types, about 300 ÷ 4 = 75 flies of each (0.25 pts)\n• d) There are only 2 types, so the two gene pairs are on the same chromosome pair and are linked (0.25 pts)\n• e) The two kinds of sperm: BV and bv (0.25 pts)\n• g) The two genes are usually passed on together, so both good traits stay in the next generation (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points is **Partly right**; one point at most is **Not yet right**.' },
      figure: figTest }
  ];

  KL.mockExams.register({
    id: 'khtn9-t4', course: 'khtn9', grade: 9, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Khoa học tự nhiên 9', en: 'April practice test · Grade 9 science' },
    scope: { vi: 'Chương XII · Di truyền nhiễm sắc thể (Bài 42–46): NST, nguyên phân, giảm phân, NST giới tính, di truyền liên kết, đột biến NST', en: 'Chapter XII · Chromosomes and heredity (Lessons 42–46): chromosomes, mitosis, meiosis, sex chromosomes, linkage, chromosome mutations' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

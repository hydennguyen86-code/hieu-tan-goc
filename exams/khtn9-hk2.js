/* Ôn cuối năm · Khoa học tự nhiên 9 (Kết nối tri thức): Chương V, VII–IX, phần phân tử của Chương XI (đã có ở đề giữa kì)
 * và Chương X Khai thác tài nguyên từ vỏ Trái Đất (Bài 33–35), XII Di truyền nhiễm sắc thể (Bài 42–46),
 * XIII Di truyền học với con người (Bài 47–48), XIV Tiến hoá (Bài 49–51).
 * 25 câu trắc nghiệm (7 điểm; 10 câu nửa đầu, 15 câu nửa sau) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước), 60 phút.
 * Đề "Ôn cuối năm" (final: true, month: 5). Đủ 17 bài gốc: 16 bài có câu trắc nghiệm, bài b9-dna-gene ở tự luận 2.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * 15 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q03, q08, q09, q10, q12, q13, q14, q15, q17, q18, q20, q21, q23, q25, tl3.
 * tests/exams-khtn9-hk2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#cbd5e1', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài". */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function path(d, color, w, fill, cls, dash) {
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, cls, rx) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function circle(x, y, r, fill, stroke, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Mũi tên từ (x1, y1) tới mũi nhọn (x2, y2). */
  function arrow(x1, y1, x2, y2, color, cls, w) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, w || 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 7, by + ux * 7], [bx + uy * 7, by - ux * 7]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
  }
  /** Bảng: x, y là các mép cột, hàng; ô là chuỗi hoặc [vi, en, opt]. */
  function table(x, y, cells) {
    var s = '';
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        if (typeof v === 'string') v = [v, v];
        s += rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r === 0 ? FILL : '#fff', SOFT) +
          '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label((x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2, v[0], v[1], v[2] || { weight: r === 0 ? 700 : 600 }) + '</g>';
      });
    });
    return s;
  }

  /* ---------- q03: bốn thẻ công thức cấu tạo ---------- */
  var figCards = (function () {
    var s = '';
    ['CH₃–CH₂–CH₃', 'CH₂=CH–CH₂–CH₃', 'CH₃–CH₂–OH', 'CH₃–COOH'].forEach(function (t, i) {
      var x = 10 + (i % 2) * 193, y = 14 + (i > 1 ? 88 : 0);
      s += rect(x, y, 187, 80, '#fff', BLUE, 'card', 10) + label(x + 93.5, y + 22, 'Chất ' + 'ABCD'[i], 'Substance ' + 'ABCD'[i], { color: BLUE }) + '<g class="formula">' + label(x + 93.5, y + 54, t, '') + '</g>';
    });
    return fig(196, s, 'Bốn thẻ công thức cấu tạo. A: CH₃–CH₂–CH₃. B: CH₂=CH–CH₂–CH₃. C: CH₃–CH₂–OH. D: CH₃–COOH.', 'Four cards with structural formulas. A: CH₃–CH₂–CH₃. B: CH₂=CH–CH₂–CH₃. C: CH₃–CH₂–OH. D: CH₃–COOH.');
  })();

  /* ---------- q08: hai lát chuối sau khi nhỏ iodine ---------- */
  var figBanana = (function () {
    var s = '';
    [[110, '#4c1d95', '#16a34a', 'Chuối xanh', 'Green banana', 'Xanh tím đậm', 'Dark blue-violet'], [290, '#fde9b8', '#eab308', 'Chuối chín', 'Ripe banana', 'Gần như không', 'Almost no colour']].forEach(function (a) {
      s += label(a[0], 26, a[3], a[4]) + circle(a[0], 96, 50, a[2], INK, 'skin') + circle(a[0], 96, 40, a[1], null, 'flesh') + label(a[0], 168, a[5], a[6], { weight: 500, color: SOFT });
    });
    s += label(290, 194, 'lên màu', 'change', { weight: 500, color: SOFT });
    return fig(216, s, 'Hai lát chuối sau khi nhỏ iodine. Lát chuối xanh có màu xanh tím đậm. Lát chuối chín gần như không lên màu.', 'Two banana slices after iodine drops. The green banana slice is dark blue-violet. The ripe slice shows almost no colour change.');
  })();

  /* ---------- q09: bốn kiểu sắp xếp ---------- */
  var figChains = (function () {
    var s = '', i, k;
    function box(n, x, y) { return rect(x, y, 182, 122, '#fff', SOFT, 'panel', 10) + label(x + 91, y + 22, 'Hình ' + n, 'Picture ' + n, { color: BLUE }); }
    function wave(x, y, cls) { var d = 'M' + x + ',' + y; for (var j = 0; j < 4; j++) d += ' q9.5,-12 19,0 q9.5,12 19,0'; return path(d, INK, 3, 'none', cls); }
    s += box(1, 14, 14); for (i = 0; i < 3; i++) s += wave(29, 64 + i * 24, 'chain');
    s += box(2, 204, 14); s += wave(219, 88, 'chain');
    [[257, 88, 239, 60], [295, 88, 313, 60], [276, 88, 258, 118], [333, 88, 351, 118]].forEach(function (b) { s += line(b[0], b[1], b[2], b[3], INK, 3, 'branch'); });
    s += box(3, 14, 144); for (i = 0; i < 3; i++) s += wave(29, 194 + i * 24, 'chain');
    for (i = 0; i < 2; i++) for (k = 0; k < 4; k++) s += line(29 + 19 * (1 + k * 2), 194 + i * 24, 29 + 19 * (1 + k * 2), 218 + i * 24, INK, 3, 'cross');
    s += box(4, 204, 144); for (i = 0; i < 3; i++) for (k = 0; k < 6; k++) s += circle(227 + k * 27, 196 + i * 23, 5, INK, null, 'small');
    return fig(280, s, 'Bốn hình. Hình 1: ba mạch dài rời nhau. Hình 2: một mạch dài có các nhánh ngắn. Hình 3: ba mạch dài có nhiều cầu nối giữa các mạch. Hình 4: nhiều phân tử nhỏ rời nhau.',
      'Four pictures. Picture 1: three separate long chains. Picture 2: a long chain with short branches. Picture 3: three long chains with many links between them. Picture 4: many small separate molecules.');
  })();

  /* ---------- q10: bốn cách đổi codon UGU ---------- */
  var figSwap = fig(244, table([20, 130, 260, 380], [16, 60, 102, 144, 186, 228], [
    [['Đột biến', 'Mutation'], ['Codon mới', 'New codon'], ['Nghĩa', 'Means']], ['A', 'UGC', 'Cys'], ['B', 'UGG', 'Trp'], ['C', 'AGU', 'Ser'], ['D', 'UGA', ['Dừng', 'Stop']]
  ]), 'Bảng bốn đột biến. A: codon mới UGC, Cys. B: UGG, Trp. C: AGU, Ser. D: UGA, dừng.', 'Table of four mutations. A: new codon UGC, Cys. B: UGG, Trp. C: AGU, Ser. D: UGA, stop.');

  /* ---------- q12: các bước làm xi măng ---------- */
  var figCement = (function () {
    function box(x, y, w, vi, en, fill) { return rect(x, y, w, 42, fill || '#fff', BLUE, 'step', 8) + label(x + w / 2, y + 21, vi, en); }
    var s = box(14, 16, 372, 'Đá vôi, đất sét, ít quặng sắt', 'Limestone, clay, some iron ore') + arrow(200, 60, 200, 88, RED, 'flow') + label(212, 74, 'Nung', 'Heat', { anchor: 'start', color: RED });
    s += box(120, 92, 160, 'Chất (1)', 'Material (1)', '#fef3c7') + arrow(200, 136, 200, 178, RED, 'flow') + box(286, 136, 100, '(2)', '', '#fef3c7') + arrow(282, 157, 206, 157, RED, 'flow');
    s += label(188, 157, 'Nghiền', 'Grind', { anchor: 'end', color: RED }) + box(120, 182, 160, 'Xi măng', 'Cement', '#e2e8f0');
    return fig(240, s, 'Sơ đồ: đá vôi, đất sét, ít quặng sắt đem nung được chất số 1; nghiền chất số 1 cùng chất số 2 được xi măng.', 'Flow chart: limestone, clay and some iron ore are heated to give material 1; material 1 is ground with material 2 to give cement.');
  })();

  /* ---------- q13: carbon ra vào không khí mỗi năm ---------- */
  var figCarbon = (function () {
    var s = rect(300, 14, 86, 210, '#e0f2fe', BLUE, 'air', 10) + label(343, 106, 'Không', 'The') + label(343, 132, 'khí', 'air');
    [['Đốt nhiên liệu', 'Burning fuels', 10, 1], ['Hô hấp, phân huỷ', 'Breathing, decay', 120, 1], ['Quang hợp', 'Photosynthesis', 122, 0], ['Biển hút vào', 'Sea takes in', 3, 0]].forEach(function (a, i) {
      var y = 48 + i * 52, c = a[3] ? RED : GREEN;
      s += label(14, y, a[0], a[1], { anchor: 'start' }) + (a[3] ? arrow(196, y, 294, y, c, 'into') : arrow(294, y, 196, y, c, 'out')) + label(245, y - 18, String(a[2]), '', { color: c });
    });
    return fig(238, s, 'Sơ đồ carbon mỗi năm, đơn vị tỉ tấn. Vào không khí: đốt nhiên liệu 10, hô hấp và phân huỷ 120. Ra khỏi không khí: quang hợp 122, biển hút 3.',
      'Carbon each year, in billions of tonnes. Into the air: burning fuels 10, breathing and decay 120. Out of the air: photosynthesis 122, the sea 3.');
  })();

  /* ---------- q14: bộ NST của một giao tử, các chiếc dài khác nhau ---------- */
  var figSet = (function () {
    var s = circle(200, 104, 88, '#fef9c3', AMBER, 'cell');
    [[142, 76, 0.4], [170, 60, 0.5], [200, 100, 0.3], [230, 46, 0.5], [256, 86, 0.65]].forEach(function (c, i) {
      var y = 104 - c[1] / 2;
      s += rect(c[0] - 7, y, 14, c[1], ['#fca5a5', '#93c5fd', '#86efac', '#fdba74', '#c4b5fd'][i], INK, 'chr', 7) + circle(c[0], y + c[1] * c[2], 5, INK, null, 'cen');
    });
    return fig(208, s, 'Bộ nhiễm sắc thể của một giao tử: các chiếc nhiễm sắc thể đơn, dài ngắn khác nhau, nằm rời nhau.', 'The chromosomes of one gamete: single chromosomes, all of different lengths, lying apart.');
  })();

  /* ---------- q15: lượng DNA theo thời gian; 1 pg = 13 đơn vị ---------- */
  var figDna = (function () {
    var X = 64, Y = 212, U = 13, W = 44, i, s = '';
    for (i = 0; i <= 12; i += 3) s += line(X, Y - i * U, 384, Y - i * U, GRID, 1.5) + label(X - 10, Y - i * U, String(i), '', { anchor: 'end', weight: 500, color: SOFT });
    var p = [[0, 6], [1, 6], [2, 12], [3.5, 12], [3.5, 6], [5, 6], [5, 3], [7, 3]];
    s += path('M' + p.map(function (a) { return f(X + a[0] * W) + ' ' + f(Y - a[1] * U); }).join(' L'), RED, 4, 'none', 'dna') + line(X, Y, 384, Y, INK, 3) + line(X, Y, X, 48, INK, 3);
    s += label(14, 26, 'DNA trong một tế bào (pg)', 'DNA in one cell (pg)', { anchor: 'start' }) + label(384, Y + 22, 'Thời gian', 'Time', { anchor: 'end' });
    return fig(252, s, 'Đồ thị lượng DNA trong một tế bào theo thời gian, đơn vị pg: lúc đầu 6, tăng dần lên 12, giữ 12, giảm ngay xuống 6, giữ 6, rồi giảm ngay xuống 3.', 'Graph of the DNA in one cell over time, in pg: 6 at first, rising to 12, staying at 12, dropping at once to 6, staying at 6, then dropping at once to 3.');
  })();

  /* ---------- q17: cặp NST mang hai cặp gene ---------- */
  var figLinked = (function () {
    var s = '';
    [[160, '#fca5a5', 'A', 'B', -34], [240, '#93c5fd', 'a', 'b', 34]].forEach(function (c) {
      s += rect(c[0] - 13, 20, 26, 160, c[1], INK, 'chr', 13) + line(c[0] - 13, 62, c[0] + 13, 62, INK, 5, 'locus') + line(c[0] - 13, 128, c[0] + 13, 128, INK, 5, 'locus') + label(c[0] + c[4], 62, c[2], '', { size: 26 }) + label(c[0] + c[4], 128, c[3], '', { size: 26 });
    });
    return fig(200, s, 'Một cặp nhiễm sắc thể tương đồng. Chiếc bên trái mang A và B, chiếc bên phải mang a và b.', 'A pair of homologous chromosomes. The left one carries A and B, the right one carries a and b.');
  })();

  /* ---------- q18: dãy đoạn trên một NST trước và sau đột biến ---------- */
  function strip(x, y, w, str, cls) {
    return str.split('').map(function (c, i) { return rect(x + i * w, y, w, 42, { C: '#fde68a', D: '#bbf7d0' }[c] || '#dbeafe', SOFT, cls) + label(x + (i + 0.5) * w, y + 21, c, '', { size: 24 }); }).join('');
  }
  var figRepeat = fig(142, label(38, 37, 'Trước', 'Before') + strip(80, 16, 38, 'ABCDEF', 'before') + label(38, 101, 'Sau', 'After') + strip(80, 80, 38, 'ABCDCDEF', 'after'),
    'Các đoạn trên một nhiễm sắc thể. Trước: A B C D E F. Sau: A B C D C D E F.', 'The pieces along one chromosome. Before: A B C D E F. After: A B C D C D E F.');

  /* ---------- q20: phả hệ ba đời ---------- */
  var figFamily = (function () {
    function man(x, y, ill) { return rect(x - 20, y - 20, 40, 40, ill ? INK : '#fff', INK, 'man' + (ill ? ' ill' : '')); }
    function woman(x, y) { return circle(x, y, 20, '#fff', INK, 'woman'); }
    var s = line(142, 44, 218, 44, INK) + line(180, 44, 180, 128, INK) + line(200, 148, 280, 148, INK) + line(240, 148, 240, 232, INK);
    s += man(122, 44, true) + woman(238, 44) + woman(180, 148) + man(300, 148) + woman(240, 252);
    s += label(94, 44, 'Ông', 'Grandpa', { anchor: 'end' }) + label(266, 44, 'Bà', 'Grandma', { anchor: 'start' }) + label(152, 148, 'Mẹ', 'Mother', { anchor: 'end' }) + label(328, 148, 'Bố', 'Father', { anchor: 'start' }) + label(268, 252, 'Con gái', 'Daughter', { anchor: 'start' });
    s += rect(20, 240, 24, 24, INK, INK, 'key') + label(54, 252, 'Mắc bệnh', 'Has it', { anchor: 'start', weight: 500 });
    return fig(284, s, 'Sơ đồ gia đình ba đời. Đời 1: ông mắc bệnh, bà không mắc. Đời 2: mẹ là con của ông bà, không mắc; bố không mắc. Đời 3: con gái không mắc.',
      'A family tree of three generations. Generation 1: the grandfather has the disease, the grandmother does not. Generation 2: the mother, their child, does not have it, nor does the father. Generation 3: the daughter does not have it.');
  })();

  /* ---------- q21: kết quả đếm NST ---------- */
  var figCount = fig(204, table([20, 236, 380], [16, 60, 104, 148, 192], [
    [['Nhiễm sắc thể (NST)', 'Chromosomes'], ['Đếm được', 'Count']], [['NST số 21', 'Number 21'], ['3 chiếc', '3']], [['21 cặp thường khác', '21 other pairs'], ['2 mỗi cặp', '2 per pair']], [['NST giới tính', 'Sex chromosomes'], 'XX']
  ]),
  'Bảng đếm nhiễm sắc thể: số 21 có 3 chiếc; 21 cặp thường khác, mỗi cặp 2 chiếc; nhiễm sắc thể giới tính XX.', 'Chromosome count: number 21, 3 copies; 21 other ordinary pairs, 2 per pair; sex chromosomes XX.');

  /* ---------- q23: phần cây thấp trong đám cỏ, 1% = 2 đơn vị ---------- */
  var figGrass = (function () {
    var Y = 208, s = label(200, 26, 'Phần cây thấp (%)', 'Share of short plants (%)');
    [[['Năm 0', 'Year 0'], 15], [['Năm 5', 'Year 5'], 40], [['Năm 10', 'Year 10'], 70]].forEach(function (a, i) {
      var x = 50 + i * 115;
      s += rect(x, Y - a[1] * 2, 70, a[1] * 2, '#86efac', GREEN, 'short') + label(x + 35, Y - a[1] * 2 - 15, String(a[1])) + label(x + 35, Y + 20, a[0][0], a[0][1]);
    });
    return fig(246, s + line(24, Y, 376, Y, INK, 3), 'Biểu đồ cột phần cây thấp trong đám cỏ: năm 0 là 15%, năm 5 là 40%, năm 10 là 70%.', 'Bar chart of the share of short plants: year 0, 15%; year 5, 40%; year 10, 70%.');
  })();

  /* ---------- q25: bốn mốc của sự sống ---------- */
  var figLife = fig(237, table([20, 90, 380], [16, 57, 98, 139, 180, 221], [
    [['Mốc', 'Card'], ['Điều đã xuất hiện', 'What appeared']], ['A', ['Tế bào nhân thực', 'Eukaryotic cells']], ['B', ['Các amino acid', 'Amino acids']], ['C', ['Tế bào nhân sơ', 'Prokaryotic cells']], ['D', ['Cơ thể đa bào', 'Multicellular bodies']]
  ]), 'Bốn mốc chưa xếp thứ tự. A: có tế bào nhân thực. B: có các amino acid. C: có tế bào nhân sơ. D: có cơ thể đa bào.', 'Four events, not in order. A: eukaryotic cells. B: amino acids. C: prokaryotic cells. D: multicellular bodies.');

  /* ---------- tl3: ba cây hoa ---------- */
  var figPlants = fig(204, table([20, 150, 380], [16, 60, 104, 148, 192], [
    [['Cây', 'Plant'], ['Số NST ở tế bào lá', 'In a leaf cell']], [['Thường', 'Usual'], '12'], [['Cây A', 'Plant A'], '13'], [['Cây B', 'Plant B'], '18']
  ]), 'Bảng số nhiễm sắc thể trong một tế bào lá: cây thường 12, cây A 13, cây B 18.', 'Table of the chromosomes in one leaf cell: usual plant 12, plant A 13, plant B 18.');

  var groups = [
    { title: { vi: 'Phần 1 · Năng lượng, chất hữu cơ và gene (Chương V, VII–IX, XI)', en: 'Part 1 · Energy, organic substances and genes (Chapters V, VII–IX, XI)' }, items: [
      // q01 · vận dụng · 240 : 2 = 120 giờ
      q('q01', 'compute', 'p9-energy-sources',
        'Một trạm điện mặt trời có công suất đặt 2 MW. Trong 30 ngày của tháng 6, trạm làm ra 240 MWh điện (giả sử). Lượng điện ấy bằng lúc trạm phát hết công suất trong bao nhiêu giờ?',
        'A solar plant has an installed power of 2 MW. In the 30 days of June it makes 240 MWh of electricity (made-up). This equals running at full power for how many hours?',
        [
          o('480 giờ', '480 hours', 'Cách này nhân 240 với 2. Con nhớ lại: điện làm ra bằng công suất nhân thời gian.', 'This multiplies 240 by 2. Remember: energy made equals power times time.'),
          o('720 giờ', '720 hours', 'Đây là tổng số giờ của 30 ngày. Trạm đâu có phát hết công suất cả ngày lẫn đêm.', 'This is all the hours in 30 days. The plant does not run at full power day and night.'),
          o('120 giờ', '120 hours', 'Lấy điện làm ra chia cho công suất: 240 : 2 = 120.', 'Divide the energy made by the power: 240 : 2 = 120.', true),
          o('238 giờ', '238 hours', 'Cách này trừ MW khỏi MWh. Hai đơn vị khác nhau thì không trừ được, con xem lại quan hệ giữa chúng.', 'This takes MW away from MWh. Different units cannot be subtracted; check how they are linked.')
        ],
        'Tháng 6 có 30 · 24 = 720 giờ, nhiều hơn hẳn. Ban đêm và lúc nhiều mây, trạm phát ít hoặc không phát, nên phải ghép với nguồn khác.',
        'June has 30 · 24 = 720 hours, far more. At night and under clouds the plant makes little or nothing, so other sources must help.'),
      // q02 · vận dụng · (5 · 2 + 6) : 2 = 8
      q('q02', 'compute', 'c9-organic-alkanes',
        'Trong xăng có pentane C₅H₁₂. Khi đủ oxygen, 1 phân tử pentane cháy hoàn toàn thành 5 phân tử CO₂ và 6 phân tử H₂O. Phản ứng cần bao nhiêu phân tử O₂?',
        'Petrol contains pentane, C₅H₁₂. With enough oxygen, 1 pentane molecule burns completely into 5 CO₂ molecules and 6 H₂O molecules. How many O₂ molecules are needed?',
        [
          o('8', '8', 'Bên phải có 5 · 2 + 6 = 16 nguyên tử O, tức là 16 : 2 = 8 phân tử O₂.', 'The right side has 5 · 2 + 6 = 16 O atoms, which is 16 : 2 = 8 O₂ molecules.', true),
          o('16', '16', 'Đây là số nguyên tử O. Con xem mỗi phân tử O₂ có mấy nguyên tử.', 'This is the number of O atoms. How many atoms are in one O₂ molecule?'),
          o('11', '11', 'Cách này cho mỗi phân tử tạo thành dùng một O₂. Con đếm số nguyên tử O trong từng chất.', 'This gives each product molecule one O₂. Count the O atoms in each substance.'),
          o('5', '5', 'Số này mới đủ cho CO₂. Con cộng thêm phần oxygen nằm trong nước.', 'This is enough for the CO₂ only. Add the oxygen that ends up in the water.')
        ],
        'C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O. Muốn cân bằng, con đếm từng loại nguyên tử ở hai bên mũi tên.',
        'C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O. To balance an equation, count each kind of atom on both sides of the arrow.'),
      // q03 · nhận biết · chỉ B có C=C
      q('q03', 'connect', 'c9-alkenes',
        'Trong bốn chất ở hình, chất nào tham gia phản ứng cộng với bromine và làm nước bromine mất màu?',
        'Which of the four substances in the picture adds bromine and takes the colour out of bromine water?',
        [
          o('Chất A', 'Substance A', 'Chất này chỉ có liên kết đơn. Con tìm phân tử có một liên kết kém bền, dễ mở ra.', 'This has only single bonds. Look for a molecule with a weaker bond that opens easily.'),
          o('Chất B', 'Substance B', 'Có liên kết đôi giữa hai C nên bromine cộng vào được.', 'It has a double bond between two C atoms, so bromine can add on.', true),
          o('Chất C', 'Substance C', 'Nhóm –OH không phải là chỗ cho bromine cộng vào. Con xem liên kết giữa các C.', 'The –OH group is not where bromine adds. Look at the bonds between the C atoms.'),
          o('Chất D', 'Substance D', 'Trong nhóm –COOH có nối đôi của C với O. Ở đây con cần tìm nối đôi giữa C với C.', 'The –COOH group has a double bond from C to O. Here you need one between C and C.')
        ],
        'Alkene có liên kết đôi C=C, trong đó một liên kết kém bền. Liên kết ấy đứt ra để mỗi C nhận một Br.',
        'Alkenes have a C=C double bond, and one of its two bonds is weaker. That bond breaks so that each C can take a Br.', figCards),
      // q04 · vận dụng · 0,6 · 16 + 0,4 · 44 = 27,2 < 29
      q('q04', 'real-world', 'c9-fuels',
        'Biogas của một trại bò gồm 60% CH₄ (M = 16) và 40% CO₂ (M = 44) theo thể tích (giả sử). Không khí có M trung bình khoảng 29. So với không khí, biogas này nặng hay nhẹ?',
        'Biogas from a cattle farm is 60% CH₄ (M = 16) and 40% CO₂ (M = 44) by volume (made-up). Air has an average M of about 29. Is this biogas heavier or lighter than air?',
        [
          o('Nặng hơn, vì M trung bình là 30', 'Heavier, as its average M is 30', 'Cách này coi hai khí nhiều bằng nhau. Con tính lại theo 60% và 40%.', 'This treats the two gases as equal amounts. Work it out with 60% and 40%.'),
          o('Nặng hơn, vì M trung bình là 32,8', 'Heavier, as its average M is 32.8', 'Cách này gán nhầm hai tỉ lệ cho nhau. Con xem khí nào chiếm 60%.', 'This swaps the two percentages. Which gas makes up 60%?'),
          o('Nhẹ hơn nhiều, vì M của nó là 16', 'Much lighter, as its M is 16', 'Số này đúng cho riêng CH₄. Trong hỗn hợp còn có phần CO₂ nữa.', 'That is right for CH₄ alone. The mixture also has some CO₂.'),
          o('Nhẹ hơn một chút, vì M trung bình là 27,2', 'Slightly lighter, as its average M is 27.2', '0,6 · 16 + 0,4 · 44 = 27,2, nhỏ hơn 29 một ít.', '0.6 · 16 + 0.4 · 44 = 27.2, a little below 29.', true)
        ],
        'Khí này gần nặng như không khí nên khi rò có thể quẩn lại trong chuồng kín, không bay hết lên cao. Vì vậy chỗ dùng biogas phải thông thoáng cả trên cao lẫn dưới thấp.',
        'This gas is almost as heavy as air, so a leak can linger in a closed shed and not all rise away. That is why places using biogas need airflow both high and low.'),
      // q05 · đời sống · dưới 18 tuổi không uống rượu bia
      q('q05', 'real-world', 'c9-ethanol',
        'Khải học lớp 9. Ở đám cưới, một anh họ đưa Khải lon bia và nói: “Có 4,5% cồn thôi, nhẹ mà.” Khải nên làm gì?',
        'Khai is in grade 9. At a wedding, a cousin hands Khai a can of beer and says: “It is only 4.5% alcohol, very light.” What should Khai do?',
        [
          o('Nhận, vì 4,5% cồn thì cơ thể không bị ảnh hưởng gì', 'Accept, since 4.5% alcohol has no effect on the body', 'Uống ít vẫn có nguy cơ. Con nhớ lại rượu bia hại những cơ quan nào.', 'Even a little carries risk. Recall which organs alcohol harms.'),
          o('Từ chối, vì chưa đủ 18 tuổi và bia vẫn hại sức khoẻ', 'Say no: Khai is under 18 and beer still harms health', 'Luật cấm người chưa đủ 18 tuổi uống rượu bia, và uống ít vẫn có nguy cơ.', 'The law bans drinking under 18, and even a little carries risk.', true),
          o('Nhận, miễn là sau đó không tự lái xe về nhà', 'Accept, as long as there is no driving home afterwards', 'Không lái xe là đúng, nhưng chưa đủ. Con xem lại quy định theo tuổi.', 'Not driving is right, but not enough. Check the rule about age.'),
          o('Nhận nửa lon rồi uống nhiều nước cho hết cồn', 'Take half a can, then drink water to remove the alcohol', 'Uống nước không làm cồn trong cơ thể biến mất ngay. Con nghĩ tới việc nên làm từ đầu.', 'Water does not make the alcohol in the body vanish. Think about what to do in the first place.')
        ],
        'Rượu bia hại gan, dạ dày, tim mạch, thần kinh và dễ gây tai nạn. Con có thể nói “Em cảm ơn, em uống nước lọc ạ” rồi lấy nước uống.',
        'Alcohol harms the liver, stomach, heart and nerves and leads to accidents. You can say “Thanks, I’ll have water” and pick up a glass of water.'),
      // q06 · thông hiểu · chỉ H của –COOH
      q('q06', 'find-error', 'c9-acetic-acid',
        'Kiên viết: “Phân tử CH₃COOH có 4 nguyên tử H, nên 1 mol acetic acid phản ứng được với 4 mol NaOH.” Kiên sai ở đâu?',
        'Kien writes: “A CH₃COOH molecule has 4 H atoms, so 1 mol of acetic acid reacts with 4 mol of NaOH.” Where is the mistake?',
        [
          o('Chỉ H của nhóm –COOH phản ứng với NaOH', 'Only the H of the –COOH group reacts with NaOH', 'Ba H của nhóm CH₃ gắn vào C, không tách ra làm acid.', 'The three H atoms of CH₃ are held by C and do not act as acid.', true),
          o('Chỉ ba H của nhóm CH₃ phản ứng với NaOH', 'Only the three H of the CH₃ group react with NaOH', 'Alkane cũng có H gắn vào C mà không phản ứng với base. Con xem nhóm nào tạo nên tính acid.', 'Alkanes also have H on C and do not react with bases. Which group makes it an acid?'),
          o('Phân tử acetic acid chỉ có tất cả 3 nguyên tử H', 'An acetic acid molecule has only 3 H atoms in all', 'Kiên đếm số H không nhầm. Con xem các H ấy có giống nhau không.', 'Kien counted the H atoms correctly. Are they all alike?'),
          o('Acid yếu như acetic acid không phản ứng với NaOH', 'A weak acid like this does not react with NaOH', 'Acid yếu vẫn phản ứng với base. Con xem lại số H tham gia.', 'A weak acid still reacts with bases. Check how many H atoms take part.')
        ],
        'CH₃COOH + NaOH → CH₃COONa + H₂O, tỉ lệ 1 : 1. Số H trong phân tử và số H có tính acid là hai chuyện khác nhau.',
        'CH₃COOH + NaOH → CH₃COONa + H₂O, a 1 : 1 ratio. The H atoms in a molecule and its acidic H atoms are two different counts.'),
      // q07 · vận dụng · 15 : 3 = 5 mol
      q('q07', 'compute', 'c9-lipid-sugars',
        'Một xưởng nấu xà phòng theo phản ứng (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃. Có 15 mol NaOH đã phản ứng. Xưởng thu được bao nhiêu mol glycerol?',
        'A workshop makes soap by the reaction (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃. 15 mol of NaOH has reacted. How many moles of glycerol form?',
        [
          o('15 mol', '15 mol', 'Đây là số mol xà phòng RCOONa. Con xem hệ số đứng trước glycerol.', 'This is the number of moles of soap, RCOONa. Look at the number in front of glycerol.'),
          o('45 mol', '45 mol', 'Cách này nhân với 3. Con xem 3 mol NaOH ứng với bao nhiêu mol glycerol.', 'This multiplies by 3. How many moles of glycerol go with 3 mol of NaOH?'),
          o('7,5 mol', '7.5 mol', 'Cách này chia đôi. Con đọc lại hệ số của NaOH trong phương trình.', 'This divides by 2. Read the number in front of NaOH again.'),
          o('5 mol', '5 mol', 'Cứ 3 mol NaOH cho 1 mol glycerol: 15 : 3 = 5.', 'Every 3 mol of NaOH gives 1 mol of glycerol: 15 : 3 = 5.', true)
        ],
        'Mỗi phân tử chất béo có ba chỗ nối, cần ba NaOH để cắt hết, và để lại một glycerol.',
        'Each fat molecule has three links, needs three NaOH to cut them all, and leaves one glycerol.'),
      // q08 · thông hiểu · tinh bột thuỷ phân thành đường khi quả chín
      q('q08', 'explain', 'c9-starch-protein',
        'Cô nhỏ iodine lên một lát chuối xanh và một lát chuối chín cùng loại. Hình cho biết kết quả. Chuối chín cũng ngọt hơn chuối xanh. Hai điều này cho thấy gì?',
        'A teacher puts iodine on a slice of green banana and a slice of ripe banana of the same kind. The picture shows the result. The ripe banana is also sweeter. What do these two facts suggest?',
        [
          o('Khi chuối chín, phần lớn tinh bột đã thành protein', 'As it ripens, most of the starch turns into protein', 'Tinh bột ghép từ glucose, còn protein ghép từ amino acid. Con nghĩ xem chất nào làm quả ngọt.', 'Starch is built from glucose, protein from amino acids. Which substance makes fruit sweet?'),
          o('Chuối xanh có nhiều glucose hơn chuối chín', 'The green banana has more glucose than the ripe one', 'Nếu vậy thì chuối xanh phải ngọt hơn. Con nhớ lại iodine nhận ra chất nào.', 'Then the green one would be sweeter. Which substance does iodine detect?'),
          o('Khi chuối chín, phần lớn tinh bột đã thành đường', 'As it ripens, most of the starch turns into sugar', 'Lát chín ít lên màu nên còn ít tinh bột, vị ngọt là của đường.', 'The ripe slice hardly changes colour, so little starch is left; the sweetness comes from sugar.', true),
          o('Iodine chỉ lên màu với quả có vỏ màu xanh', 'Iodine only colours fruit that has a green skin', 'Iodine nhỏ lên phần ruột chứ không phải vỏ. Con xem trong ruột chuối có chất gì.', 'The iodine goes on the flesh, not the skin. What is in the flesh?')
        ],
        'Tinh bột làm iodine lên màu xanh tím. Enzyme trong quả cắt tinh bột thành đường khi quả chín, giống phản ứng thuỷ phân tinh bột.',
        'Starch turns iodine blue-violet. As fruit ripens, its enzymes cut starch into sugar, just like the hydrolysis of starch.', figBanana),
      // q09 · nhận biết · cao su lưu hoá: mạng không gian
      q('q09', 'connect', 'c9-polymers',
        'Cao su làm lốp xe đã được lưu hoá: đàn hồi tốt và nóng lên vẫn không chảy ra. Các phân tử của nó sắp xếp giống hình nào?',
        'The rubber in tyres has been vulcanised: it is very elastic and does not melt when hot. Which picture shows how its molecules are arranged?',
        [
          o('Hình 1', 'Picture 1', 'Các mạch rời như thế trượt qua nhau được khi nóng. Con nhớ lại lưu huỳnh làm gì với các mạch cao su.', 'Loose chains like these can slide past each other when hot. What does sulfur do to rubber chains?'),
          o('Hình 2', 'Picture 2', 'Mạch có nhánh kiểu này là của amylopectin. Các mạch vẫn chưa nối với nhau.', 'A branched chain like this is amylopectin. The chains are still not joined to each other.'),
          o('Hình 3', 'Picture 3', 'Lưu huỳnh tạo cầu nối giữa các mạch, thành mạng không gian.', 'Sulfur makes links between the chains and forms a network.', true),
          o('Hình 4', 'Picture 4', 'Đây là các phân tử nhỏ rời nhau. Cao su là polymer nên phải có mạch rất dài.', 'These are small separate molecules. Rubber is a polymer, so it must have very long chains.')
        ],
        'Các cầu nối giữ mạch không trượt đi mất, nên kéo ra rồi thả tay thì cao su co về chỗ cũ.',
        'The links keep the chains from sliding away, so stretched rubber springs back when you let go.', figChains),
      // q10 · thông hiểu · UGA dừng sớm
      q('q10', 'explain', 'b9-translation-mutation',
        'Một gene quy định chuỗi 200 amino acid. Codon thứ 10 trên mRNA vốn là UGU (Cys). Bốn đột biến trong bảng, mỗi đột biến chỉ đổi codon này. Đột biến nào thường làm protein khác bản gốc nhiều nhất?',
        'A gene codes for a chain of 200 amino acids. The 10th codon on its mRNA is UGU (Cys). Each of the four mutations in the table changes only this codon. Which one usually changes the protein the most?',
        [
          o('A, vì codon đã khác thì protein luôn khác', 'A, since a new codon always means a new protein', 'Con so amino acid của codon mới với Cys ban đầu.', 'Compare the amino acid of the new codon with the original Cys.'),
          o('B, vì từ Trp trở đi khung đọc bị lệch', 'B, since the reading frame shifts from Trp onwards', 'Thay một chữ thì các codon phía sau vẫn giữ nguyên. Con xem đột biến nào ảnh hưởng tới phần sau.', 'Swapping one letter leaves the later codons unchanged. Which mutation affects the rest of the chain?'),
          o('C, vì chữ đầu của codon quan trọng nhất', 'C, since the first letter of a codon matters most', 'Ở đây chuỗi vẫn đủ 200 amino acid, chỉ khác một chỗ. Con tìm đột biến gây thay đổi lớn hơn.', 'Here the chain still has 200 amino acids with one difference. Find a mutation with a bigger effect.'),
          o('D, vì chuỗi dừng lại chỉ sau 9 amino acid', 'D, since the chain stops after only 9 amino acids', 'UGA là codon kết thúc nên hầu hết chuỗi không được tạo ra.', 'UGA is a stop codon, so most of the chain is never made.', true)
        ],
        'Thay một cặp nucleotide có thể cho codon cùng nghĩa, đổi một amino acid hoặc báo dừng sớm. Dừng sớm ở gần đầu chuỗi thì protein mất gần hết.',
        'Replacing one pair can give a codon with the same meaning, change one amino acid or stop the chain early. An early stop near the start loses most of the protein.', figSwap)
    ] },
    { title: { vi: 'Phần 2 · Tài nguyên từ vỏ Trái Đất (Chương X)', en: 'Part 2 · Resources from Earth’s crust (Chapter X)' }, items: [
      // q11 · vận dụng · 204 · 54 : 102 = 108
      q('q11', 'compute', 'c9-earth-resources',
        'Quặng bauxite chứa nhiều Al₂O₃. Trong 204 kg Al₂O₃ nguyên chất có bao nhiêu kilôgam nguyên tố nhôm? (Al = 27, O = 16)',
        'Bauxite ore is rich in Al₂O₃. How many kilograms of the element aluminium are in 204 kg of pure Al₂O₃? (Al = 27, O = 16)',
        [
          o('96 kg', '96 kg', 'Đây là khối lượng của nguyên tố oxygen. Con lấy phần của Al.', 'This is the mass of oxygen. Take the aluminium part.'),
          o('108 kg', '108 kg', 'Cứ 102 kg Al₂O₃ có 54 kg Al, nên 204 kg có 108 kg.', 'Every 102 kg of Al₂O₃ holds 54 kg of Al, so 204 kg holds 108 kg.', true),
          o('54 kg', '54 kg', 'Số này mới ứng với một nguyên tử Al trong mỗi công thức. Con nhìn lại chỉ số của Al.', 'This counts one Al atom per formula. Look at the subscript of Al again.'),
          o('102 kg', '102 kg', 'Cách này chia đôi khối lượng. Al và O không chiếm hai phần bằng nhau, con tính theo khối lượng nguyên tử.', 'This halves the mass. Al and O do not share it equally; use the atomic masses.')
        ],
        'Al₂O₃ có khối lượng 2 · 27 + 3 · 16 = 102, trong đó Al là 54. Nhôm trong vỏ Trái Đất nằm trong các hợp chất như vậy chứ không ở dạng đơn chất.',
        'Al₂O₃ has a mass of 2 · 27 + 3 · 16 = 102, of which Al is 54. Aluminium in Earth’s crust sits in compounds like this, not as the free metal.'),
      // q12 · nhận biết · clinker + thạch cao
      q('q12', 'connect', 'c9-earth-resources',
        'Hình là các bước chính để làm xi măng. Ô (1) và ô (2) lần lượt là gì?',
        'The picture shows the main steps in making cement. What are boxes (1) and (2)?',
        [
          o('Clinker và thạch cao', 'Clinker and gypsum', 'Nung hỗn hợp được clinker, rồi nghiền cùng một ít thạch cao.', 'Heating the mixture gives clinker, which is then ground with a little gypsum.', true),
          o('Vôi sống và cát trắng', 'Quicklime and white sand', 'Nung riêng đá vôi mới ra vôi sống. Ở đây đá vôi được nung cùng đất sét và quặng sắt.', 'Quicklime comes from heating limestone alone. Here it is heated with clay and iron ore.'),
          o('Thuỷ tinh và soda', 'Glass and soda', 'Thuỷ tinh làm từ cát, soda và đá vôi. Con so với nguyên liệu trong hình.', 'Glass is made from sand, soda and limestone. Compare with the raw materials in the picture.'),
          o('Gạch nung và vôi tôi', 'Fired brick and slaked lime', 'Gạch chỉ cần đất sét. Con nhớ lại tên của chất rắn ra khỏi lò nung xi măng.', 'Brick needs only clay. Recall the name of the solid that leaves a cement kiln.')
        ],
        'Đồ gốm, thuỷ tinh và xi măng đều thuộc công nghiệp silicate, nhưng nguyên liệu và cách làm khác nhau.',
        'Ceramics, glass and cement all belong to the silicate industry, but their raw materials and steps differ.', figCement),
      // q13 · vận dụng · 10 + 120 − 122 − 3 = 5
      q('q13', 'compute', 'c9-earth-resources',
        'Hình cho biết mỗi năm có bao nhiêu tỉ tấn carbon đi vào và đi ra khỏi không khí (giả sử). Mỗi năm, lượng carbon trong không khí tăng thêm bao nhiêu tỉ tấn?',
        'The picture shows how many billion tonnes of carbon enter and leave the air each year (made-up). By how many billion tonnes does the carbon in the air grow each year?',
        [
          o('255 tỉ tấn', '255 billion tonnes', 'Cách này cộng cả bốn số. Con xem mũi tên nào đưa carbon ra khỏi không khí.', 'This adds all four numbers. Which arrows take carbon out of the air?'),
          o('10 tỉ tấn', '10 billion tonnes', 'Đây mới là phần do đốt nhiên liệu. Con tính cả ba mũi tên còn lại.', 'This is only the part from burning fuels. Include the other three arrows.'),
          o('8 tỉ tấn', '8 billion tonnes', 'Số này bỏ sót một mũi tên đi ra. Con xem biển làm gì với carbon.', 'One outgoing arrow is missing here. What does the sea do with carbon?'),
          o('5 tỉ tấn', '5 billion tonnes', 'Vào: 10 + 120 = 130. Ra: 122 + 3 = 125. Tăng 130 − 125 = 5.', 'In: 10 + 120 = 130. Out: 122 + 3 = 125. Growth: 130 − 125 = 5.', true)
        ],
        'Nếu không đốt nhiên liệu hoá thạch, ở đây lượng đi ra sẽ nhiều hơn lượng đi vào. Carbon chôn dưới đất hàng triệu năm mới là phần làm không khí có thêm CO₂.',
        'Without fossil fuels, more would leave than enter here. The carbon buried for millions of years is what adds extra CO₂ to the air.', figCarbon)
    ] },
    { title: { vi: 'Phần 3 · Di truyền nhiễm sắc thể (Chương XII)', en: 'Part 3 · Chromosomes and heredity (Chapter XII)' }, items: [
      // q14 · vận dụng · n = 5 → 2n = 10
      q('q14', 'compute', 'b9-chromosomes-division',
        'Hình vẽ bộ nhiễm sắc thể (NST) trong giao tử của một loài cây dại lưỡng bội. Mỗi tế bào lá của cây này có bao nhiêu NST?',
        'The picture shows the chromosomes in a gamete of a diploid wild plant. How many chromosomes are in each leaf cell of this plant?',
        [
          o('5 NST', '5 chromosomes', 'Đây là số NST của giao tử. Con nhớ lại tế bào cơ thể có mấy chiếc cho mỗi cặp.', 'This is the number in the gamete. How many of each pair does a body cell have?'),
          o('10 NST', '10 chromosomes', 'Giao tử có n = 5, tế bào lá có 2n = 10.', 'The gamete has n = 5, so a leaf cell has 2n = 10.', true),
          o('20 NST', '20 chromosomes', 'Cách này nhân đôi hai lần. Con chỉ cần đi từ bộ n sang bộ 2n.', 'This doubles twice. You only need to go from n to 2n.'),
          o('15 NST', '15 chromosomes', 'Số này ứng với ba bộ NST. Đề cho biết cây này lưỡng bội.', 'This stands for three sets. The question says the plant is diploid.')
        ],
        'Giao tử chỉ có một chiếc của mỗi cặp nên các chiếc trong hình đều khác nhau. Tế bào cơ thể có đủ cả hai chiếc của từng cặp.',
        'A gamete has only one of each pair, so all the chromosomes in the picture are different. A body cell has both members of every pair.', figSet),
      // q15 · vận dụng · 6 → 12 → 6 → 3
      q('q15', 'explain', 'b9-chromosomes-division',
        'Đồ thị cho biết lượng DNA trong nhân của một tế bào qua một quá trình phân chia (giả sử). Mỗi lần tế bào chia, đồ thị chỉ theo dõi một tế bào con. Đây là quá trình nào?',
        'The graph shows the DNA in a cell’s nucleus during one kind of division (made-up). Each time the cell divides, the graph follows only one daughter cell. Which process is it?',
        [
          o('Giảm phân, vì cuối cùng chỉ còn một nửa DNA so với lúc đầu', 'Meiosis: it ends with half of the DNA it started with', 'DNA chép một lần, tế bào chia hai lần: 6 → 12 → 6 → 3.', 'DNA is copied once and the cell divides twice: 6 → 12 → 6 → 3.', true),
          o('Giảm phân, vì DNA được chép lại hai lần trong quá trình này', 'Meiosis: the DNA is copied twice during the process', 'Con đếm trên đồ thị xem lượng DNA tăng lên mấy lần.', 'Count on the graph how many times the amount of DNA goes up.'),
          o('Nguyên phân, vì DNA được chép lại đúng một lần', 'Mitosis: the DNA is copied exactly once', 'Nguyên phân đúng là chép một lần. Con so tiếp lượng DNA lúc cuối với lúc đầu.', 'Mitosis does copy once. Now compare the final amount with the first one.'),
          o('Nguyên phân, vì có lúc lượng DNA tăng lên gấp đôi', 'Mitosis: at one point the DNA doubles', 'Cả hai quá trình đều có lúc DNA tăng gấp đôi. Con đếm số lần tế bào chia.', 'The DNA doubles in both processes. Count how many times the cell divides.')
        ],
        'Nguyên phân chép một lần, chia một lần nên lượng DNA trở về như cũ. Giảm phân chép một lần mà chia hai lần.',
        'Mitosis copies once and divides once, so the DNA returns to its first amount. Meiosis copies once but divides twice.', figDna),
      // q16 · vận dụng · cái 24 = 22 + XX; đực 22 + X = 23; tinh trùng 11 + X hoặc 11
      q('q16', 'what-if', 'b9-sex-linkage',
        'Ở một loài châu chấu, con cái có 24 NST, trong đó có cặp XX. Con đực chỉ có một X và không có Y, các NST thường vẫn như con cái. Khi con đực giảm phân bình thường, mỗi tinh trùng có thể mang bao nhiêu NST?',
        'In one grasshopper species, females have 24 chromosomes, including the pair XX. Males have one X and no Y; their other chromosomes are the same as in females. If a male’s meiosis is normal, how many chromosomes can each sperm carry?',
        [
          o('Luôn là 12 NST', 'Always 12', 'Con cái mới cho mọi trứng như nhau. Con đực chỉ có một X, con xem X ấy đi về đâu.', 'Only the female makes gametes that are all alike. The male has a single X; where does it go?'),
          o('Luôn là 23 NST', 'Always 23', 'Đây là số NST trong tế bào cơ thể con đực. Giảm phân làm số NST giảm đi.', 'This is the number in the male’s body cells. Meiosis lowers it.'),
          o('11 hoặc 12 NST', '11 or 12', 'Mỗi tinh trùng nhận 11 NST thường, có hoặc không có thêm chiếc X.', 'Each sperm gets 11 ordinary chromosomes, with or without the X.', true),
          o('12 hoặc 13 NST', '12 or 13', 'Con tính lại số NST thường: trong 24 chiếc của con cái có hai chiếc là X.', 'Work out the ordinary chromosomes again: two of the female’s 24 are X.')
        ],
        'Có 22 NST thường, chia về mỗi tinh trùng 11 chiếc. Tinh trùng có X cho con cái, tinh trùng không có X cho con đực.',
        'There are 22 ordinary chromosomes, so each sperm gets 11. A sperm with X gives a female, one without X gives a male.'),
      // q17 · vận dụng · AB/ab × AB/ab → 3 cao, đỏ : 1 thấp, trắng
      q('q17', 'what-if', 'b9-sex-linkage',
        'Ở một loài cây (giả sử), A: thân cao, a: thân thấp; B: hoa đỏ, b: hoa trắng; trội hoàn toàn. Một cây có cặp NST như hình tự thụ phấn. Biết hai NST không đổi đoạn cho nhau. Đời con có tỉ lệ thế nào?',
        'In a made-up plant, A gives tall stems and a short stems; B gives red flowers and b white flowers; A and B are fully dominant. A plant with the chromosome pair shown pollinates itself. The two chromosomes do not swap pieces. What ratio appears in the young plants?',
        [
          o('9 cao, đỏ : 3 cao, trắng : 3 thấp, đỏ : 1 thấp, trắng', '9 tall red : 3 tall white : 3 short red : 1 short white', 'Tỉ lệ này cần hai cặp gene nằm trên hai cặp NST khác nhau. Con xem lại hình.', 'This ratio needs the two gene pairs on two different chromosome pairs. Look at the picture again.'),
          o('1 cao, đỏ : 1 cao, trắng : 1 thấp, đỏ : 1 thấp, trắng', '1 tall red : 1 tall white : 1 short red : 1 short white', 'Muốn có cây cao, trắng thì phải có giao tử mang A cùng với b. Con xem cây này tạo được giao tử ấy không.', 'A tall white plant needs a gamete with A and b together. Can this plant make one?'),
          o('1 cao, đỏ : 1 thấp, trắng', '1 tall red : 1 short white', 'Đây là tỉ lệ khi lai phân tích. Ở đây cả hai giao tử đều từ cây dị hợp, con kẻ bảng ghép lại.', 'That is the ratio of a test cross. Here both gametes come from the heterozygous plant, so draw the table again.'),
          o('3 cao, đỏ : 1 thấp, trắng', '3 tall red : 1 short white', 'Chỉ có hai loại giao tử, AB và ab. Ghép ngẫu nhiên thì 3 phần có AB, 1 phần chỉ có ab.', 'There are only two gametes, AB and ab. Combined at random, 3 parts have AB and 1 part has only ab.', true)
        ],
        'A đi cùng B, a đi cùng b vì nằm trên cùng một NST. Vì vậy hai tính trạng luôn được truyền cả nhóm.',
        'A travels with B and a with b because each pair shares one chromosome. So the two traits are always passed on together.', figLinked),
      // q18 · nhận biết · lặp đoạn C-D
      q('q18', 'explain', 'b9-chromosome-mutation',
        'Hình vẽ các đoạn trên một NST trước và sau đột biến. Đây là dạng nào, và số gene trên NST thay đổi ra sao?',
        'The picture shows the pieces along one chromosome before and after a mutation. Which kind is it, and how does the number of genes on it change?',
        [
          o('Lặp đoạn, số gene tăng lên', 'Duplication, more genes', 'Khúc C–D có thêm một bản sao nằm ngay cạnh.', 'The piece C–D has an extra copy right next to it.', true),
          o('Mất đoạn, số gene giảm đi', 'Deletion, fewer genes', 'Con đếm số đoạn ở hai hàng xem hàng nào dài hơn.', 'Count the pieces in both rows. Which row is longer?'),
          o('Đảo đoạn, số gene giữ nguyên', 'Inversion, the same number of genes', 'Đảo đoạn thì một khúc quay ngược thứ tự. Con đọc lại xem có khúc nào bị ngược không.', 'In an inversion a piece is turned round. Is any piece in reverse order?'),
          o('Chuyển đoạn, số gene giữ nguyên', 'Translocation, the same number of genes', 'Chuyển đoạn thì có khúc của NST khác gắn vào. Con xem có chữ nào lạ không.', 'In a translocation a piece from another chromosome joins on. Are there any new letters?')
        ],
        'So từng đoạn trước và sau: thiếu là mất đoạn, có hai bản là lặp đoạn, ngược thứ tự là đảo đoạn, sang NST khác là chuyển đoạn.',
        'Compare piece by piece: missing means deletion, two copies means duplication, reversed means inversion, moved to another chromosome means translocation.', figRepeat),
      // q19 · vận dụng · 28 : 2 + 14 : 2 = 21 = 3n
      q('q19', 'real-world', 'b9-chromosome-mutation',
        'Một loài cây ăn quả có 2n = 14. Nhà chọn giống lai cây 4n với cây 2n, cả hai tạo giao tử bình thường. Cây con có bao nhiêu NST, và quả của nó thế nào?',
        'A fruit plant has 2n = 14. A breeder crosses a 4n plant with a 2n plant, and both make normal gametes. How many chromosomes do the young plants have, and what is their fruit like?',
        [
          o('28 NST, gần như không có hạt', '28 chromosomes, almost no seeds', 'Số này là của cây 4n. Con tính số NST trong giao tử của từng cây rồi cộng lại.', 'This is the number in the 4n plant. Find the chromosomes in each parent’s gamete, then add.'),
          o('21 NST, gần như không có hạt', '21 chromosomes, almost no seeds', 'Giao tử 14 gặp giao tử 7 thành 21, là 3n nên giao tử của cây con hỏng gần hết.', 'A gamete of 14 meets one of 7 to give 21, which is 3n, so almost all its own gametes fail.', true),
          o('21 NST, có rất nhiều hạt', '21 chromosomes, very many seeds', 'Số NST hợp lí. Con xem ba chiếc cùng loại chia cho hai tế bào thì có đều không.', 'The number is fine. Can three of each kind be shared equally between two cells?'),
          o('42 NST, có rất nhiều hạt', '42 chromosomes, very many seeds', 'Cách này cộng cả 28 với 14. Giao tử chỉ mang một nửa số NST của cây.', 'This adds 28 and 14. A gamete carries only half of the plant’s chromosomes.')
        ],
        'Cây 4n có 28 NST, giao tử có 14. Cây 2n có 14 NST, giao tử có 7. Người ta dùng cách này để tạo giống quả ít hạt, dễ ăn.',
        'The 4n plant has 28 chromosomes and gametes of 14. The 2n plant has 14 and gametes of 7. This is how nearly seedless fruit varieties are made.')
    ] },
    { title: { vi: 'Phần 4 · Di truyền học với con người (Chương XIII)', en: 'Part 4 · Genetics and people (Chapter XIII)' }, items: [
      // q20 · vận dụng · ông aa nên mẹ nhận a; mẹ không mắc nên Aa
      q('q20', 'explain', 'b9-human-genetics',
        'Một bệnh di truyền do allele lặn a trên NST thường, allele trội A không gây bệnh. Trong sơ đồ gia đình ở hình, ai chắc chắn có kiểu gene Aa?',
        'A genetic disease is caused by the recessive allele a on an ordinary chromosome; the dominant allele A does not cause it. In the family tree shown, who certainly has the genotype Aa?',
        [
          o('Bà', 'The grandmother', 'Bà không mắc nên có A, còn allele kia chưa biết. Con tìm người chắc chắn đã nhận a từ đời trước.', 'She does not have the disease, so she has A, but her other allele is unknown. Who must have received a from the generation before?'),
          o('Bố', 'The father', 'Sơ đồ không cho biết gì về đời trước của người này. Con xét người là con của người mắc bệnh.', 'The tree says nothing about his side of the family. Look for a child of someone with the disease.'),
          o('Mẹ', 'The mother', 'Ông là aa nên chỉ truyền được a. Mẹ không mắc bệnh nên còn có A.', 'Grandpa is aa and can only pass on a. The mother does not have the disease, so she also has A.', true),
          o('Con gái', 'The daughter', 'Người này có thể nhận A hoặc a nên chưa chắc. Con xem ai nhận allele thẳng từ người mắc bệnh.', 'She may have received A or a, so it is not certain. Who gets an allele straight from the person with the disease?')
        ],
        'Người mắc bệnh lặn có kiểu gene aa nên truyền a cho mọi người con. Con của người ấy mà không mắc bệnh thì mang một allele a và vẫn khoẻ mạnh.',
        'A person with a recessive disease is aa and passes a to every child. A child without the disease then carries one a and is still healthy.', figFamily),
      // q21 · vận dụng · 3 + 21 · 2 + 2 = 47
      q('q21', 'connect', 'b9-human-genetics',
        'Bảng ghi kết quả đếm NST trong tế bào của một em bé. Bác sĩ có thể kết luận điều gì?',
        'The table shows a chromosome count from a baby’s cells. What can the doctor conclude?',
        [
          o('Bé trai, có 47 NST, mắc hội chứng Down', 'A boy with 47 chromosomes and Down syndrome', 'Tổng số và tên hội chứng hợp lí. Con đọc lại cặp NST giới tính.', 'The total and the syndrome fit. Read the sex chromosomes again.'),
          o('Bé gái, có 47 NST, mắc hội chứng Down', 'A girl with 47 chromosomes and Down syndrome', '3 + 21 · 2 + 2 = 47, thừa một NST số 21, cặp giới tính XX.', '3 + 21 · 2 + 2 = 47, one extra chromosome 21, and sex chromosomes XX.', true),
          o('Bé gái, có 46 NST, không mắc hội chứng nào', 'A girl with 46 chromosomes and no syndrome', 'Con cộng lại từng dòng của bảng. Dòng nào không phải là một cặp hai chiếc?', 'Add up each row of the table. Which row is not a pair of two?'),
          o('Bé gái, có 45 NST, mắc hội chứng Turner', 'A girl with 45 chromosomes and Turner syndrome', 'Hội chứng Turner liên quan tới việc thiếu NST X. Con xem bé này có mấy chiếc X.', 'Turner syndrome involves a missing X. How many X does this baby have?')
        ],
        'Phần lớn hội chứng Down là do NST chia lệch ngẫu nhiên khi tạo giao tử, không phải lỗi của ai. Em bé cần được khám sớm, học tập và có bạn bè.',
        'Down syndrome mostly comes from chromosomes separating unevenly by chance as gametes form; it is nobody’s fault. The baby needs early check-ups, schooling and friends.', figCount),
      // q22 · thông hiểu · 4 → 2 → 3 → 1
      q('q22', 'connect', 'b9-human-genetics',
        'Nhà máy dùng vi khuẩn để làm insulin. Bốn việc chưa đúng thứ tự: (1) nuôi vi khuẩn rồi tách lấy insulin; (2) ghép gene insulin vào plasmid; (3) đưa plasmid vào vi khuẩn; (4) lấy gene insulin của người. Thứ tự đúng là gì?',
        'A factory uses bacteria to make insulin. Four steps are out of order: (1) grow the bacteria and collect the insulin; (2) join the insulin gene to a plasmid; (3) put the plasmid into bacteria; (4) obtain the human insulin gene. What is the right order?',
        [
          o('4 → 2 → 3 → 1', '4 → 2 → 3 → 1', 'Có gene, ghép vào plasmid, plasmid chở gene vào vi khuẩn, rồi vi khuẩn tạo insulin.', 'Get the gene, join it to a plasmid, let the plasmid carry it into bacteria, then the bacteria make insulin.', true),
          o('4 → 3 → 2 → 1', '4 → 3 → 2 → 1', 'Plasmid vào vi khuẩn khi chưa ghép gene thì chở được gì? Con xem lại hai việc ở giữa.', 'What would a plasmid carry if it enters before the gene is joined? Check the two middle steps.'),
          o('2 → 4 → 3 → 1', '2 → 4 → 3 → 1', 'Phải có gene trong tay rồi mới ghép được. Con xem lại việc đầu tiên.', 'You need the gene in hand before you can join it. Check the first step.'),
          o('1 → 2 → 3 → 4', '1 → 2 → 3 → 4', 'Vi khuẩn chưa nhận gene thì chưa tạo được insulin. Con tìm việc phải làm cuối cùng.', 'Bacteria cannot make insulin before they have the gene. Which step must come last?')
        ],
        'Plasmid là vòng DNA nhỏ, đóng vai chiếc xe chở gene. Vi khuẩn đọc gene ấy để tạo protein insulin dùng làm thuốc.',
        'A plasmid is a small ring of DNA that works like a delivery van for genes. The bacteria read the gene and make insulin, a protein used as medicine.')
    ] },
    { title: { vi: 'Phần 5 · Tiến hoá (Chương XIV)', en: 'Part 5 · Evolution (Chapter XIV)' }, items: [
      // q23 · thông hiểu · chọn lọc tự nhiên trên biến dị có sẵn
      q('q23', 'explain', 'b9-evolution',
        'Bãi cỏ sân bóng tuần nào cũng được cắt cách mặt đất vài xentimét. Trong đám cỏ dại ở đó có sẵn cây cao và cây thấp, khác nhau do gene. Biểu đồ cho biết phần cây thấp qua các năm (giả sử). Cách giải thích nào đúng?',
        'The grass on a football field is cut a few centimetres above the ground every week. The weeds there include tall and short plants, which differ in their genes. The chart shows the share of short plants over the years (made-up). Which explanation is right?',
        [
          o('Cây cao bị cắt nhiều nên lùn đi, rồi truyền dáng lùn cho con', 'Tall plants are cut so often that they shrink and pass this on', 'Bị cắt ngọn không làm đổi gene trong hạt. Con xem cây nào để lại được nhiều hạt.', 'Losing its top does not change the genes in a plant’s seeds. Which plants leave more seeds?'),
          o('Lưỡi máy cắt gây đột biến làm cho cây nào cũng thấp đi', 'The mower blades cause mutations that make every plant short', 'Đột biến xảy ra ngẫu nhiên, lưỡi cắt không hướng được nó. Trong đám cỏ có sẵn cả hai kiểu cây rồi.', 'Mutations are random; blades cannot steer them. Both kinds of plant were already there.'),
          o('Cây thấp có sẵn ít bị cắt mất hoa nên để lại nhiều hạt hơn', 'The short plants lose fewer flowers, so they leave more seeds', 'Gene cho thân thấp được truyền lại nhiều hơn qua từng đời.', 'So the genes for short stems are passed on more in each generation.', true),
          o('Cây cỏ biết sắp bị cắt nên tự chọn mọc thấp để tránh dao', 'The weeds sense the mower and choose to grow low', 'Cây không tự chọn được kiểu gene của mình. Con xem cây nào sống sót và sinh sản được.', 'A plant cannot choose its genes. Which plants survive and reproduce?')
        ],
        'Đây là chọn lọc tự nhiên: biến dị di truyền có sẵn, kiểu hợp với nơi sống để lại nhiều con hơn. Quần thể thay đổi, còn từng cây thì không.',
        'This is natural selection: the inherited variation is already there, and the type that suits the place leaves more offspring. The population changes, not each plant.', figGrass),
      // q24 · nhận biết · di – nhập gene
      q('q24', 'connect', 'b9-evolution',
        'Thung lũng X chỉ có cây hoa trắng. Một năm, gió mạnh đưa phấn của những cây hoa tím cùng loài từ thung lũng bên cạnh sang. Vụ sau, ở X mọc lên cả cây hoa tím. Nhân tố tiến hoá nào đã đưa allele hoa tím vào X?',
        'Valley X has only white-flowered plants. One year, strong wind brings pollen from purple-flowered plants of the same species in the next valley. The next season, purple flowers grow in X too. Which factor of evolution brought the purple allele into X?',
        [
          o('Đột biến', 'Mutation', 'Đột biến tạo allele mới ngay trong quần thể. Ở đây allele hoa tím đã có sẵn ở nơi khác.', 'A mutation makes a new allele inside the population. Here the purple allele already existed elsewhere.'),
          o('Chọn lọc tự nhiên', 'Natural selection', 'Chọn lọc giữ lại kiểu có lợi trong số đã có. Con xem allele này từ đâu tới.', 'Selection keeps the useful types among those present. Where did this allele come from?'),
          o('Giao phối không ngẫu nhiên', 'Non-random mating', 'Nhân tố này chỉ đổi cách các allele có sẵn ghép với nhau. Con chú ý hạt phấn đã đi từ đâu tới đâu.', 'This only changes how existing alleles combine. Notice where the pollen travelled.'),
          o('Di – nhập gene', 'Gene flow', 'Hạt phấn mang allele từ quần thể này sang quần thể khác.', 'Pollen carried alleles from one population to another.', true)
        ],
        'Hạt phấn, hạt giống hay con vật di chuyển đều có thể mang allele sang quần thể khác, làm tần số allele thay đổi.',
        'Pollen, seeds or moving animals can all carry alleles into another population and change its allele frequencies.'),
      // q25 · thông hiểu · amino acid → nhân sơ → nhân thực → đa bào
      q('q25', 'connect', 'b9-evolution',
        'Bảng ghi bốn mốc trong lịch sử sự sống nhưng chưa theo thứ tự. Từ sớm nhất tới muộn nhất, thứ tự nào đúng?',
        'The table lists four events in the history of life, not in order. Which order, from earliest to latest, is right?',
        [
          o('B → C → A → D', 'B → C → A → D', 'Chất hữu cơ có trước, rồi tới tế bào nhân sơ, tế bào nhân thực, cơ thể đa bào.', 'Organic molecules came first, then prokaryotic cells, eukaryotic cells and multicellular bodies.', true),
          o('C → B → A → D', 'C → B → A → D', 'Tế bào nào cũng được làm từ các chất hữu cơ. Con xem chất hữu cơ phải có trước hay sau.', 'Every cell is made of organic molecules. Must those come before or after?'),
          o('B → A → C → D', 'B → A → C → D', 'Ti thể của tế bào nhân thực vốn là vi khuẩn. Con xem vi khuẩn thuộc nhóm tế bào nào.', 'The mitochondria of eukaryotic cells were once bacteria. Which kind of cell are bacteria?'),
          o('B → C → D → A', 'B → C → D → A', 'Động vật và thực vật đa bào làm từ tế bào nhân thực. Con xem lại hai mốc cuối.', 'Multicellular animals and plants are made of eukaryotic cells. Check the last two events.')
        ],
        'Tiến hoá hoá học tạo ra chất hữu cơ, tiến hoá tiền sinh học tạo ra tế bào sơ khai, rồi tiến hoá sinh học tạo ra các sinh vật như ngày nay.',
        'Chemical evolution made organic molecules, prebiotic evolution made the first simple cells, and biological evolution led to the living things of today.', figLife)
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · Chương X · 30 · 56 : 100 = 16,8; 30 · 44 : 100 = 13,2; 3 · 44 : 12 = 11; 24,2
    { id: 'tl1', points: 1, review: 'c9-earth-resources',
      prompt: { vi: '**Bài 1** (1 điểm). Một lò vôi nung hết 30 tấn CaCO₃. Để có nhiệt, lò đốt cháy hoàn toàn lượng than chứa 3 tấn carbon (giả sử). Cho Ca = 40, C = 12, O = 16.\na) Viết phương trình nung đá vôi. Lò thu được bao nhiêu tấn vôi sống?\nb) Tính tổng khối lượng CO₂ thải ra, gồm phần từ đá vôi và phần từ than.\nc) Carbon trong than vốn từ đâu mà có? Vì sao đốt than làm lượng CO₂ trong không khí tăng, còn đốt rơm vừa gặt thì hầu như chỉ trả lại carbon cũ?\nd) Nêu hai việc giúp bớt khai thác tài nguyên từ vỏ Trái Đất.',
        en: '**Problem 1** (1 point). A lime kiln fully converts 30 tonnes of CaCO₃. For heat, it completely burns coal containing 3 tonnes of carbon (made-up). Use Ca = 40, C = 12, O = 16.\na) Write the equation for heating limestone. How many tonnes of quicklime form?\nb) Find the total mass of CO₂ released, from the limestone and from the coal.\nc) Where did the carbon in coal come from? Why does burning coal add CO₂ to the air, while burning freshly cut straw mostly just returns carbon?\nd) Name two ways to take fewer resources from Earth’s crust.' },
      solution: { vi: '• a) CaCO₃ → CaO + CO₂, cần nung nóng. Cứ 100 tấn CaCO₃ cho 56 tấn CaO, nên thu được 30 · 56 : 100 = 16,8 tấn vôi sống (0,25 điểm)\n• b) Từ đá vôi: 30 · 44 : 100 = 13,2 tấn. Từ than: C + O₂ → CO₂, có 3 · 44 : 12 = 11 tấn. Tổng là 13,2 + 11 = 24,2 tấn CO₂ (0,25 điểm)\n• c) Carbon trong than là của cây cối bị vùi hàng triệu năm. Đốt than là đưa thêm carbon cũ ấy vào không khí. Carbon trong rơm thì cây lúa vừa lấy từ không khí khi quang hợp (0,25 điểm)\n• d) Ví dụ: tái chế nhôm, sắt, thuỷ tinh; dùng đồ bền lâu; tiết kiệm điện và nhiên liệu; dùng thêm điện gió, điện mặt trời. Nêu đủ hai việc (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay quên phần CO₂ từ than, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) CaCO₃ → CaO + CO₂, with strong heating. Every 100 tonnes of CaCO₃ gives 56 tonnes of CaO, so 30 · 56 : 100 = 16.8 tonnes of quicklime form (0.25 pts)\n• b) From limestone: 30 · 44 : 100 = 13.2 tonnes. From coal: C + O₂ → CO₂, which is 3 · 44 : 12 = 11 tonnes. The total is 13.2 + 11 = 24.2 tonnes of CO₂ (0.25 pts)\n• c) The carbon in coal belonged to plants buried for millions of years. Burning coal adds that old carbon to the air. The carbon in straw was taken from the air by the rice plants only recently (0.25 pts)\n• d) For example: recycle aluminium, iron and glass; use things for longer; save electricity and fuel; use more wind and solar power. Any two of these (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or leaving out the CO₂ from coal, is **Partly right**; one part or none is **Not yet right**.' } },
    // tl2 · Chương XI, XII · 300 cặp, A = 180 → T = 180, G = C = 120; 180 · 2 + 120 · 3 = 720; 4 phân tử, 2 mới hoàn toàn; hành 2n = 16
    { id: 'tl2', points: 1, review: 'b9-dna-gene',
      prompt: { vi: '**Bài 2** (1 điểm). Một đoạn DNA hai mạch ở tế bào rễ hành có 300 cặp nucleotide, trong đó có 180 nucleotide loại A.\na) Tính số nucleotide mỗi loại T, G, C.\nb) Đoạn DNA này có bao nhiêu liên kết hydrogen?\nc) Đoạn DNA tái bản hai lần liên tiếp. Có bao nhiêu phân tử được tạo thành? Trong đó, bao nhiêu phân tử không còn mạch nào của DNA ban đầu?\nd) Hành có 2n = 16. Một tế bào rễ nguyên phân một lần thì mỗi tế bào con có bao nhiêu NST? Vì sao DNA phải tái bản trước khi tế bào chia?',
        en: '**Problem 2** (1 point). A double-stranded piece of DNA in an onion root cell has 300 nucleotide pairs, including 180 nucleotides of type A.\na) Find the number of T, G and C nucleotides.\nb) How many hydrogen bonds are in this piece?\nc) The piece replicates twice in a row. How many molecules form? How many of them have no strand from the original DNA?\nd) Onions have 2n = 16. After one mitosis of a root cell, how many chromosomes are in each daughter cell? Why must DNA replicate before the cell divides?' },
      solution: { vi: '• a) A ghép với T nên T = A = 180. Còn 300 − 180 = 120 cặp G–C, nên G = C = 120 (0,25 điểm)\n• b) Mỗi cặp A–T có 2, mỗi cặp G–C có 3 liên kết hydrogen: 180 · 2 + 120 · 3 = 720 (0,25 điểm)\n• c) Có 2 · 2 = 4 phân tử. Hai mạch cũ nằm ở hai phân tử khác nhau, nên 4 − 2 = 2 phân tử gồm toàn mạch mới (0,25 điểm)\n• d) Mỗi tế bào con có 16 NST. DNA tái bản trước thì mỗi NST mới có hai bản giống nhau, chia đều cho hai tế bào con, nhờ vậy tế bào nào cũng nhận đủ thông tin (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay tính đúng mà thiếu lí do ở ý d, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) A pairs with T, so T = A = 180. The other 300 − 180 = 120 pairs are G–C, so G = C = 120 (0.25 pts)\n• b) Each A–T pair has 2 hydrogen bonds and each G–C pair has 3: 180 · 2 + 120 · 3 = 720 (0.25 pts)\n• c) There are 2 · 2 = 4 molecules. The two old strands are in two different molecules, so 4 − 2 = 2 molecules have only new strands (0.25 pts)\n• d) Each daughter cell has 16 chromosomes. Replication gives every chromosome two identical copies, which are shared equally between the two cells, so each cell gets all the information (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or right numbers without the reason in part d, is **Partly right**; one part or none is **Not yet right**.' } },
    // tl3 · Chương XII, XIV · 13 = 2n + 1 lệch bội; 18 = 3n; giao tử thường 6; giâm cành; chọn lọc nhân tạo
    { id: 'tl3', points: 1, review: 'b9-chromosome-mutation',
      prompt: { vi: '**Bài 3** (1 điểm). Một vườn trồng một loài hoa có 2n = 12 (giả sử). Người ta đếm NST trong tế bào lá của ba cây rồi ghi vào bảng. Ở cây B, mọi loại NST đều có số chiếc như nhau.\na) Cây A và cây B thuộc dạng đột biến số lượng NST nào?\nb) Một giao tử bình thường của loài này có bao nhiêu NST? Giao tử ấy sinh ra nhờ quá trình phân bào nào?\nc) Cây B cho hoa to. Muốn có nhiều cây giống hệt cây B thì nên giâm cành hay gieo hạt? Vì sao?\nd) Trước đây hoa của loài này ít thơm. Qua nhiều đời, người trồng có được giống thơm hơn hẳn. Họ có thể đã làm thế nào? Đó là loại chọn lọc gì?',
        en: '**Problem 3** (1 point). A garden grows a flower with 2n = 12 (made-up). The chromosomes in leaf cells of three plants are counted and listed in the table. In plant B, every kind of chromosome has the same number of copies.\na) Which kinds of chromosome number mutation do plants A and B have?\nb) How many chromosomes are in a normal gamete of this species? Which type of cell division makes it?\nc) Plant B has big flowers. To get many plants exactly like B, should the gardener use cuttings or seeds? Why?\nd) The flowers of this species used to have little scent. After many generations, growers have a much more fragrant variety. What may they have done? What kind of selection is this?' },
      solution: { vi: '• a) Cây A có 13 = 12 + 1 NST, chỉ một cặp thừa một chiếc: lệch bội. Cây B có 18 = 3 · 6 NST, tức là ba bộ: đa bội, loại tam bội 3n (0,25 điểm)\n• b) Có 12 : 2 = 6 NST, nhờ giảm phân (0,25 điểm)\n• c) Nên giâm cành. Cành lớn lên nhờ nguyên phân nên cây con giữ nguyên bộ NST của cây B. Gieo hạt thì phải qua giảm phân, mà ba bộ NST không chia đều được (0,25 điểm)\n• d) Đời nào họ cũng chọn những cây thơm nhất để nhân giống. Gene cho mùi thơm vì vậy phổ biến dần. Đó là chọn lọc nhân tạo (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay chọn đúng mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Plant A has 13 = 12 + 1 chromosomes, one pair with an extra copy: aneuploidy. Plant B has 18 = 3 · 6, three full sets: polyploidy, triploid 3n (0.25 pts)\n• b) It has 12 : 2 = 6 chromosomes, made by meiosis (0.25 pts)\n• c) Use cuttings. A cutting grows by mitosis, so the new plants keep B’s chromosome set. Seeds need meiosis, and three sets cannot be shared out equally (0.25 pts)\n• d) In every generation they chose the most fragrant plants to breed from, so the genes for scent slowly became common. This is artificial selection (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or right choices without reasons, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figPlants }
  ];

  KL.mockExams.register({
    id: 'khtn9-hk2', course: 'khtn9', grade: 9, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Khoa học tự nhiên 9', en: 'End-of-year review · Grade 9 science' },
    scope: { vi: 'Chương V, VII–XIV: Năng lượng, Hoá học hữu cơ, Tài nguyên, Gene và nhiễm sắc thể, Di truyền học với con người, Tiến hoá', en: 'Chapters V, VII–XIV: Energy, Organic chemistry, Resources, Genes and chromosomes, Genetics and people, Evolution' },
    intro: [{ vi: 'Đề ôn cuối năm gồm 25 câu trắc nghiệm và 3 bài tự luận. Trong đề, NST là viết tắt của nhiễm sắc thể. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'An end-of-year review with 25 multiple-choice questions and 3 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

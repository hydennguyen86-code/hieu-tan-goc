/* Thi thử tháng 2 · Khoa học tự nhiên 9 (Kết nối tri thức): Chương VIII–IX (Bài 26–32): ethylic alcohol, acetic acid, lipid,
 * glucose và saccharose, tinh bột và cellulose, protein, polymer.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q05, q06, q08, q10, q13, q16, q19, q20, tl2.
 * tests/exams-khtn9-t2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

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

  /* ---------- q05: bốn phản ứng của acetic acid ---------- */
  var figAcid = fig(256, table([14, 84, 196, 386], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Chất', 'Added'], ['Sản phẩm', 'Products']],
    ['1', 'Mg', ['Muối, H₂', 'Salt, H₂']], ['2', 'CuO', ['Muối, H₂', 'Salt, H₂']], ['3', 'NaOH', ['Muối, H₂O', 'Salt, H₂O']], ['4', 'CaCO₃', ['Muối, CO₂, H₂O', 'Salt, CO₂, H₂O']]
  ]), 'Bảng của Lâm: chất cho vào acetic acid và sản phẩm. Dòng 1: Mg, muối và H₂. Dòng 2: CuO, muối và H₂. Dòng 3: NaOH, muối và H₂O. Dòng 4: CaCO₃, muối, CO₂ và H₂O.',
  'Lam’s table: what is added to acetic acid and the products. Row 1: Mg, a salt and H₂. Row 2: CuO, a salt and H₂. Row 3: NaOH, a salt and H₂O. Row 4: CaCO₃, a salt, CO₂ and H₂O.');

  /* ---------- q06: bốn cốc acid; [tên, số phân tử, số phân tử đã tách H⁺] ---------- */
  var CUPS = [['P', 12, 12], ['Q', 5, 5], ['R', 12, 2], ['S', 5, 1]];
  var SPOTS = { 12: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 5: [0, 3, 6, 9, 10] };
  var figCups = (function () {
    var s = circle(30, 24, 8, BLUE) + circle(42, 24, 5, RED) + label(56, 24, 'Chưa tách', 'Not split', { anchor: 'start' }) + circle(204, 24, 8, BLUE) + circle(226, 24, 5, RED) + label(240, 24, 'Đã tách H⁺', 'H⁺ split off', { anchor: 'start' });
    CUPS.forEach(function (c, i) {
      var x0 = 10 + i * 97, g = rect(x0, 50, 89, 160, '#eff6ff', SOFT, 'cup', 6);
      SPOTS[c[1]].forEach(function (p, k) {
        var x = x0 + 20 + (p % 2) * 42, y = 67 + Math.floor(p / 2) * 25, split = c[2] === c[1] || (c[2] === 2 ? k === 1 || k === 8 : k === 2);
        g += circle(x - 2, y, 7, BLUE, null, 'acid') + circle(x + (split ? 16 : 7), y, 4, RED, null, split ? 'free' : 'held');
      });
      s += '<g class="cupg" data-n="' + c[0] + '">' + g + '</g>' + label(x0 + 44, 230, 'Cốc ' + c[0], 'Cup ' + c[0]);
    });
    return fig(252, s, 'Bốn cốc cùng thể tích, vẽ tượng trưng. Cốc P: 12 phân tử acid, cả 12 đã tách H⁺. Cốc Q: 5 phân tử, cả 5 đã tách H⁺. Cốc R: 12 phân tử, 2 đã tách H⁺. Cốc S: 5 phân tử, 1 đã tách H⁺.',
      'Four cups of equal volume, drawn as models. Cup P: 12 acid molecules, all 12 have split off H⁺. Cup Q: 5 molecules, all 5 have split. Cup R: 12 molecules, 2 have split. Cup S: 5 molecules, 1 has split.');
  })();

  /* ---------- q08: % acetic acid theo ngày; 1 ngày = 32, 1% = 40 ---------- */
  var VINEGAR = [[0, 0], [2, 0.8], [4, 2], [6, 3], [8, 3], [10, 3]];
  var figVinegar = (function () {
    var X = 50, Y = 200, s = label(16, 18, 'Acetic acid (%)', 'Acetic acid (%)', { anchor: 'start' });
    [1, 2, 3, 4].forEach(function (v) { s += line(X, Y - v * 40, 374, Y - v * 40, GRID, 2) + label(X - 12, Y - v * 40, String(v), '', { anchor: 'end', weight: 500 }); });
    s += line(X, Y, 380, Y, INK, 3) + line(X, Y, X, 34, INK, 3);
    [0, 2, 4, 6, 8, 10].forEach(function (d) { s += label(X + d * 32, Y + 20, String(d), '', { weight: 500 }); });
    s += '<polyline class="curve" points="' + VINEGAR.map(function (p) { return f(X + p[0] * 32) + ',' + f(Y - p[1] * 40); }).join(' ') + '" fill="none" stroke="' + RED + '" stroke-width="4"/>';
    return fig(264, s + label(210, 246, 'Ngày', 'Day'), 'Đồ thị phần trăm acetic acid trong lọ theo ngày. Từ ngày 0 đến ngày 6, đường đi lên từ 0% tới 3%. Từ ngày 6 đến ngày 10, đường nằm ngang ở 3%.', 'A graph of the percentage of acetic acid in the jar by day. From day 0 to day 6 the line rises from 0% to 3%. From day 6 to day 10 it stays level at 3%.');
  })();

  /* ---------- q10: xà phòng quanh giọt dầu; [bán kính đầu, bán kính đuôi] tính từ tâm giọt ---------- */
  var figSoap = (function () {
    var s = line(200, 44, 200, 326, GRID, 2) + line(12, 186, 388, 186, GRID, 2) + circle(28, 22, 6, RED) + label(42, 22, 'Đầu', 'Head', { anchor: 'start' }) + line(118, 22, 146, 22, GREEN, 4) + label(156, 22, 'Đuôi', 'Tail', { anchor: 'start' }) + circle(258, 22, 10, '#fde68a', AMBER) + label(276, 22, 'Giọt dầu', 'Oil drop', { anchor: 'start' });
    [[1, 100, 112, 24, 46], [2, 300, 112, 24, 10], [3, 100, 254, 54, 40], [4, 300, 254, 42, 18]].forEach(function (d) {
      var g = circle(d[1], d[2], 34, '#fde68a', AMBER, 'drop');
      for (var k = 0; k < 8; k++) {
        var a = k * Math.PI / 4, c = Math.cos(a), n = Math.sin(a);
        g += line(d[1] + d[3] * c, d[2] + d[3] * n, d[1] + d[4] * c, d[2] + d[4] * n, GREEN, 3, 'tail') + circle(d[1] + d[3] * c, d[2] + d[3] * n, 5, RED, null, 'head');
      }
      s += '<g class="soap" data-n="' + d[0] + '">' + g + '</g>' + label(d[1] - 78, d[2] - 50, String(d[0]), '', { color: BLUE });
    });
    return fig(330, s, 'Bốn hình, mỗi hình có một giọt dầu trong nước và tám phân tử xà phòng. Hình 1: đầu nằm trong dầu, đuôi chìa ra nước. Hình 2: cả đầu lẫn đuôi nằm trong dầu. Hình 3: cả đầu lẫn đuôi nằm ngoài nước. Hình 4: đuôi nằm trong dầu, đầu ở phía nước.',
      'Four pictures, each with an oil drop in water and eight soap molecules. Picture 1: heads in the oil, tails out in the water. Picture 2: heads and tails both in the oil. Picture 3: heads and tails both out in the water. Picture 4: tails in the oil, heads on the water side.');
  })();

  /* ---------- q13: 4 phân tử saccharose và 3 phân tử glucose ---------- */
  function ring(x, y, n, fill, cls) {
    var p = [];
    for (var k = 0; k < n; k++) p.push(f(x + 17 * Math.cos(-Math.PI / 2 + 2 * Math.PI * k / n)) + ',' + f(y + 17 * Math.sin(-Math.PI / 2 + 2 * Math.PI * k / n)));
    return '<polygon class="' + cls + '" points="' + p.join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  var figSugar = (function () {
    var s = ring(34, 28, 6, '#fde68a', 'key') + label(60, 28, 'Glucose', '', { anchor: 'start' }) + ring(214, 28, 5, '#bfdbfe', 'key') + label(240, 28, 'Fructose', '', { anchor: 'start' }) + rect(14, 58, 372, 150, '#f0f9ff', SOFT, 'box', 10);
    [[56, 92], [176, 84], [296, 96], [100, 176]].forEach(function (p) { s += line(p[0] + 14, p[1], p[0] + 32, p[1], INK, 4, 'link') + ring(p[0], p[1], 6, '#fde68a', 'glu') + ring(p[0] + 46, p[1], 5, '#bfdbfe', 'fru'); });
    [[40, 142], [226, 146], [330, 168]].forEach(function (p) { s += ring(p[0], p[1], 6, '#fde68a', 'glu'); });
    return fig(222, s, 'Trong khung có bốn phân tử saccharose, mỗi phân tử là một hình sáu cạnh (glucose) nối với một hình năm cạnh (fructose), và ba phân tử glucose đứng riêng.', 'The box has four sucrose molecules, each a hexagon (glucose) joined to a pentagon (fructose), and three separate glucose molecules.');
  })();

  /* ---------- q16: thử iodine theo thời gian ---------- */
  var figIodine = fig(212, table([20, 170, 380], [16, 60, 104, 148, 192], [
    [['Lúc thử', 'Time'], ['Màu với iodine', 'Iodine colour']],
    [['0 phút', '0 min'], ['Xanh tím đậm', 'Dark blue-violet']], [['5 phút', '5 min'], ['Xanh tím nhạt', 'Pale blue-violet']], [['10 phút', '10 min'], ['Vàng nâu', 'Yellow-brown']]
  ]), 'Bảng kết quả nhỏ iodine vào mẫu lấy từ ống. Lúc 0 phút: xanh tím đậm. 5 phút: xanh tím nhạt. 10 phút: vàng nâu, như màu của iodine.', 'A table of iodine tests on samples from the tube. At 0 minutes: dark blue-violet. 5 minutes: pale blue-violet. 10 minutes: yellow-brown, the colour of iodine itself.');

  /* ---------- q19: đoạn mạch PP, 8 C trong mạch chính, 4 nhóm CH₃ ---------- */
  var figPP = (function () {
    var s = '', p = [];
    for (var i = 0; i < 8; i++) p.push([46 + i * 44, i % 2 ? 60 : 92]);
    s += line(16, 72, p[0][0], p[0][1], SOFT, 3) + line(p[7][0], p[7][1], 384, 82, SOFT, 3);
    p.forEach(function (a, i) { if (i) s += line(p[i - 1][0], p[i - 1][1], a[0], a[1], SOFT, 4, 'main'); });
    p.forEach(function (a, i) { if (i % 2 === 0) s += line(a[0], a[1], a[0], 132, SOFT, 4, 'side') + circle(a[0], 138, 11, GREEN, null, 'methyl'); });
    p.forEach(function (a) { s += circle(a[0], a[1], 11, '#334155', null, 'carbon'); });
    s += circle(28, 182, 11, '#334155') + label(48, 182, 'C mạch chính', 'Main-chain C', { anchor: 'start' }) + circle(226, 182, 11, GREEN) + label(246, 182, 'Nhóm CH₃', 'CH₃ group', { anchor: 'start' });
    return fig(206, s, 'Một đoạn mạch PP. Mạch chính có tám nguyên tử C nối đơn. Cứ cách một C thì có một C mang nhóm CH₃, tất cả có bốn nhóm CH₃. Hai đầu đoạn mạch còn nối tiếp.',
      'A piece of a PP chain. The main chain has eight C atoms joined by single bonds. Every second C carries a CH₃ group, four CH₃ groups in all. Both ends continue.');
  })();

  /* ---------- q20: đun nóng đều hai mẫu; 1 phút = 30, 10 °C = 8 ---------- */
  var HEAT = { A: [[0, 20], [3, 80], [6, 80], [9, 140]], B: [[0, 20], [9, 160]] };
  var figHeat = (function () {
    var X = 62, Y = 210, s = label(16, 18, 'Nhiệt độ (°C)', 'Temperature (°C)', { anchor: 'start' });
    [40, 80, 120, 160].forEach(function (v) { s += line(X, Y - v, 360, Y - v, GRID, 2) + label(X - 10, Y - v, String(v), '', { anchor: 'end', weight: 500 }); });
    s += line(X, Y, 366, Y, INK, 3) + line(X, Y, X, 44, INK, 3);
    [0, 3, 6, 9].forEach(function (t) { s += label(X + t * 30, Y + 20, String(t), '', { weight: 500 }); });
    ['A', 'B'].forEach(function (k) {
      var e = HEAT[k][HEAT[k].length - 1];
      s += '<polyline class="heat" data-n="' + k + '" points="' + HEAT[k].map(function (p) { return f(X + p[0] * 30) + ',' + f(Y - p[1]); }).join(' ') + '" fill="none" stroke="' + (k === 'A' ? BLUE : RED) + '" stroke-width="4"' + (k === 'B' ? ' stroke-dasharray="9 6"' : '') + '/>' + label(X + e[0] * 30 + 18, Y - e[1], k, '', { color: k === 'A' ? BLUE : RED });
    });
    return fig(276, s + label(200, 256, 'Phút', 'Minutes'), 'Đồ thị nhiệt độ của hai mẫu chất rắn khi đun nóng đều trong 9 phút. Đường A đi lên từ 20 °C tới 80 °C, nằm ngang từ phút 3 đến phút 6, rồi đi lên tiếp. Đường B đi lên liên tục từ 20 °C tới 160 °C, không có đoạn nằm ngang.',
      'A graph of the temperature of two solid samples heated steadily for 9 minutes. Line A rises from 20 °C to 80 °C, stays level from minute 3 to minute 6, then rises again. Line B rises all the way from 20 °C to 160 °C with no level part.');
  })();

  /* ---------- tl2: bốn đồ vật và chất chính ---------- */
  var figThings = fig(256, table([20, 190, 380], [16, 60, 104, 148, 192, 236], [
    [['Đồ vật', 'Object'], ['Chất chính', 'Main material']],
    [['Áo vải bông', 'Cotton shirt'], ['Cellulose', 'Cellulose']], [['Khăn lụa', 'Silk scarf'], ['Tơ tằm', 'Silk']], [['Áo mưa', 'Raincoat'], 'PE'], [['Dây dù', 'Cord'], ['Nylon', 'Nylon']]
  ]), 'Bảng bốn đồ vật và chất chính. Áo vải bông: cellulose. Khăn lụa: tơ tằm. Áo mưa: PE. Dây dù: nylon.', 'A table of four objects and their main materials. Cotton shirt: cellulose. Silk scarf: silk. Raincoat: PE. Cord: nylon.');

  var ET = 'c9-ethanol', AA = 'c9-acetic-acid', LS = 'c9-lipid-sugars', SP = 'c9-starch-protein', PO = 'c9-polymers';

  var groups = [
    { title: { vi: 'Phần 1 · Ethylic alcohol và acetic acid (Bài 26–27)', en: 'Part 1 · Ethylic alcohol and acetic acid (Lessons 26–27)' }, items: [
      // q01 · vận dụng · 23 : 46 × 3 = 1,5 mol
      q('q01', 'compute', ET, 0,
        'Ethylic alcohol cháy theo phương trình C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. Đốt cháy hoàn toàn 23 g ethylic alcohol (M = 46 g/mol) cần bao nhiêu mol O₂?',
        'Ethylic alcohol burns as C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. How many mol of O₂ are needed to burn 23 g of it completely (M = 46 g/mol)?',
        [
          o('1,5 mol', '1.5 mol', '23 g là 0,5 mol, mỗi mol cần 3 mol O₂.', '23 g is 0.5 mol, and each mol needs 3 mol of O₂.'),
          o('0,5 mol', '0.5 mol', 'Số này là số mol ethylic alcohol. Con xem hệ số đứng trước O₂.', 'This is the mol of ethylic alcohol. Look at the number in front of O₂.'),
          o('1 mol', '1 mol', 'Số này ứng với CO₂. Con đọc lại xem đề hỏi chất nào.', 'This matches CO₂. Check which substance the question asks about.'),
          o('6 mol', '6 mol', 'Cách này chia ngược, lấy 46 : 23. Con nhớ số mol bằng khối lượng chia cho M.', 'This divides the wrong way, 46 ÷ 23. The number of mol is mass divided by M.')
        ],
        'Số mol cồn: 23 : 46 = 0,5. Cứ 1 mol cồn cần 3 mol O₂, nên cần 0,5 · 3 = 1,5 mol O₂.',
        'Mol of alcohol: 23 ÷ 46 = 0.5. Each mol needs 3 mol of O₂, so 0.5 · 3 = 1.5 mol of O₂.'),
      // q02 · vận dụng · 3 nhóm –OH → 3 H → 1,5 H₂
      q('q02', 'compute', ET, 3,
        'Glycerol C₃H₅(OH)₃ có ba nhóm –OH, mỗi nhóm phản ứng với natri giống nhóm –OH của ethylic alcohol. Trong phòng thí nghiệm, 1 mol glycerol phản ứng hết với natri dư. Thu được bao nhiêu mol khí H₂?',
        'Glycerol, C₃H₅(OH)₃, has three –OH groups, and each reacts with sodium like the –OH of ethylic alcohol. In a lab, 1 mol of glycerol reacts fully with extra sodium. How many mol of H₂ gas form?',
        [
          o('1,5 mol', '1.5 mol', 'Ba nguyên tử H bị thay ra ghép thành một phân tử rưỡi H₂.', 'The three H atoms replaced pair up into one and a half H₂.'),
          o('3 mol', '3 mol', 'Số này là số mol nguyên tử H bị thay. Con xem mỗi phân tử H₂ cần mấy H.', 'This is the mol of H atoms replaced. How many H does each H₂ molecule need?'),
          o('4 mol', '4 mol', 'Cách này tính cả tám H của phân tử. H gắn với C có phản ứng với natri không?', 'This uses all eight H in the molecule. Do H atoms on C react with sodium?'),
          o('0,5 mol', '0.5 mol', 'Số này đúng cho chất chỉ có một nhóm –OH. Con đếm lại số nhóm ở đây.', 'This is right for a substance with one –OH group. Count the groups here.')
        ],
        'Natri chỉ thay H của nhóm –OH. Ba nhóm –OH cho 3 mol nguyên tử H, ghép đôi thành 3 : 2 = 1,5 mol H₂.',
        'Sodium replaces only the H of –OH. Three –OH groups give 3 mol of H atoms, which pair into 3 ÷ 2 = 1.5 mol of H₂.'),
      // q03 · vận dụng · 90 kg glucose = 0,5 kmol → 1 kmol cồn = 46 kg
      q('q03', 'compute', ET, 2,
        'Nhà máy cho 90 kg glucose lên men hết: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Biết M của glucose là 180 g/mol, của ethylic alcohol là 46 g/mol. Thu được bao nhiêu kilôgam ethylic alcohol?',
        'A factory ferments 90 kg of glucose completely: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. M of glucose is 180 g/mol and M of ethylic alcohol is 46 g/mol. How many kilograms of ethylic alcohol form?',
        [
          o('46 kg', '46 kg', 'Cứ 180 kg glucose cho 2 · 46 = 92 kg cồn, 90 kg thì cho một nửa.', 'Every 180 kg of glucose gives 2 · 46 = 92 kg of alcohol, so 90 kg gives half.'),
          o('23 kg', '23 kg', 'Cách này coi mỗi glucose chỉ cho một phân tử cồn. Con xem lại hệ số.', 'This takes one alcohol molecule per glucose. Check the numbers in front.'),
          o('44 kg', '44 kg', 'Số này là khối lượng CO₂ bay ra. Con tính cho chất còn lại.', 'This is the mass of CO₂ given off. Work out the other product.'),
          o('90 kg', '90 kg', 'Một phần khối lượng đã bay đi cùng khí. Con tính theo phương trình.', 'Part of the mass leaves as gas. Use the equation.')
        ],
        '180 kg glucose cho 92 kg cồn và 88 kg CO₂. Với 90 kg glucose thì được 90 · 92 : 180 = 46 kg cồn.',
        '180 kg of glucose gives 92 kg of alcohol and 88 kg of CO₂. So 90 kg gives 90 · 92 ÷ 180 = 46 kg of alcohol.'),
      // q04 · đời sống · cồn dễ bay hơi
      q('q04', 'real-world', ET, 1,
        'Hộp khăn giấy ghi “ethanol 75%”. Lớp quên đậy nắp suốt một tuần, khăn khô dần. Vì sao lau bằng khăn này không còn diệt khuẩn tốt?',
        'A box of wipes says “ethanol 75%”. The class leaves the lid open for a week and the wipes dry out. Why do they no longer kill germs well?',
        [
          o('Cồn đã bay hơi gần hết khỏi khăn', 'Most of the alcohol has evaporated', 'Cồn dễ bay hơi, hộp hở nắp thì không giữ lại được.', 'Alcohol evaporates easily and an open box cannot keep it in.'),
          o('Cồn đã đặc lại nên thành quá mạnh', 'The alcohol has become too strong', 'Khăn khô đi nghĩa là chất lỏng trong khăn nhiều lên hay ít đi? Con nghĩ lại.', 'If the wipes are dry, is there more or less liquid in them? Think again.'),
          o('Cồn đã biến thành khí hydrogen', 'The alcohol has turned into hydrogen', 'Khí này chỉ sinh ra khi cồn gặp kim loại như natri. Trong hộp khăn không có thứ đó.', 'That gas forms when alcohol meets a metal such as sodium. There is none in the box.'),
          o('Vi khuẩn đã quen với mùi của cồn', 'Germs have got used to the smell', 'Cồn diệt khuẩn nhờ làm protein đông tụ, không nhờ mùi. Con xem trong khăn còn gì.', 'Alcohol kills by making proteins clump, not by smell. Think what is left in the wipes.')
        ],
        'Muốn sát khuẩn tốt thì cần cồn khoảng 60–85°. Dùng xong con đậy kín nắp, để xa lửa vì hơi cồn dễ cháy.',
        'Good disinfecting needs alcohol of about 60–85%. Close the lid after use and keep it away from flames, because alcohol vapour catches fire easily.'),
      // q05 · thông hiểu · oxide + acid → muối + nước
      q('q05', 'find-error', AA, 1,
        'Lâm ghi các chất cho vào acetic acid và sản phẩm thu được. Dòng nào trong bảng sai?',
        'Lam lists what is added to acetic acid and the products. Which row of the table is wrong?',
        [
          o('Dòng 2', 'Row 2', 'O của CuO ghép với H của nhóm –COOH thành nước, không có khí H₂.', 'The O of CuO joins the H of –COOH to make water, not H₂ gas.'),
          o('Dòng 1', 'Row 1', 'Kim loại này đứng trước hydrogen nên đẩy được H₂. Con xét dòng khác.', 'This metal comes before hydrogen, so it does push out H₂. Check another row.'),
          o('Dòng 3', 'Row 3', 'Acid gặp base thì cho muối và nước. Con xét các dòng còn lại.', 'An acid and a base give a salt and water. Check the other rows.'),
          o('Dòng 4', 'Row 4', 'Muối carbonate gặp acid thì sủi bọt khí. Con so khí ở dòng này xem đúng không.', 'A carbonate fizzes with acid. Check whether the gas in this row is right.')
        ],
        '2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O. Khí H₂ chỉ thoát ra khi acid gặp kim loại đứng trước hydrogen.',
        '2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O. H₂ only comes off when the acid meets a metal placed before hydrogen.', figAcid),
      // q06 · thông hiểu · yếu khác loãng
      q('q06', 'connect', AA, 2,
        'Hình vẽ tượng trưng các phân tử acid trong bốn cốc dung dịch cùng thể tích. Cốc nào là dung dịch **đặc** của một acid **yếu**?',
        'The picture models the acid molecules in four cups of solution with equal volumes. Which cup holds a **concentrated** solution of a **weak** acid?',
        [
          o('Cốc R', 'Cup R', 'Có nhiều phân tử acid, nhưng chỉ một ít phân tử tách ra H⁺.', 'There are many acid molecules, but only a few have split off H⁺.'),
          o('Cốc P', 'Cup P', 'Cốc này có nhiều phân tử thật. Con xem bao nhiêu phân tử đã tách ra H⁺.', 'It does have many molecules. See how many have split off H⁺.'),
          o('Cốc Q', 'Cup Q', 'Ở đây phân tử nào cũng đã tách. Con xét lại cả chữ “yếu” lẫn chữ “đặc”.', 'Here every molecule has split. Check both words, “weak” and “concentrated”.'),
          o('Cốc S', 'Cup S', 'Ở đây ít phân tử tách, hợp với chữ “yếu”. Con xem thêm chữ còn lại.', 'Few have split here, which fits “weak”. Now check the other word.')
        ],
        'Mạnh hay yếu là nói phần phân tử tách ra H⁺. Đặc hay loãng là nói có nhiều hay ít acid trong dung dịch.',
        'Strong or weak is about the share of molecules that split off H⁺. Concentrated or dilute is about how much acid is in the solution.', figCups),
      // q07 · vận dụng · 30 : 60 × 40 = 20 g
      q('q07', 'compute', AA, 0,
        'Cô trung hoà vừa đủ dung dịch chứa 30 g acetic acid bằng NaOH: CH₃COOH + NaOH → CH₃COONa + H₂O. Biết M của acetic acid là 60 g/mol, của NaOH là 40 g/mol. Cô cần bao nhiêu gam NaOH?',
        'A teacher exactly neutralises a solution with 30 g of acetic acid using NaOH: CH₃COOH + NaOH → CH₃COONa + H₂O. M of acetic acid is 60 g/mol and M of NaOH is 40 g/mol. How many grams of NaOH are needed?',
        [
          o('20 g', '20 g', '30 g acid là 0,5 mol, cần đúng 0,5 mol NaOH.', '30 g of acid is 0.5 mol, so 0.5 mol of NaOH is needed.'),
          o('30 g', '30 g', 'Tỉ lệ 1 : 1 là tỉ lệ số mol, không phải số gam. Con đổi ra mol trước.', 'The 1 : 1 ratio is in mol, not in grams. Change to mol first.'),
          o('40 g', '40 g', 'Số này là khối lượng của 1 mol NaOH. Con tính xem ở đây có bao nhiêu mol acid.', 'This is the mass of 1 mol of NaOH. Work out how many mol of acid there are.'),
          o('10 g', '10 g', 'Cách này coi hai phân tử acid mới cần một NaOH. Con xem lại hệ số trong phương trình.', 'This takes two acid molecules for one NaOH. Check the numbers in the equation.')
        ],
        'Số mol acid: 30 : 60 = 0,5. Số mol NaOH cũng là 0,5. Khối lượng NaOH: 0,5 · 40 = 20 g.',
        'Mol of acid: 30 ÷ 60 = 0.5. Mol of NaOH is also 0.5. Mass of NaOH: 0.5 · 40 = 20 g.'),
      // q08 · đọc đồ thị · men giấm cần O₂
      q('q08', 'connect', AA, 3,
        'Một lọ rượu loãng để hở đang lên men thành giấm. Đồ thị ghi phần trăm acetic acid trong lọ (giả sử). Sau ngày 6, rượu trong lọ vẫn còn nhưng đường nằm ngang. Lí do nào hợp lí nhất?',
        'An open jar of weak alcohol is turning into vinegar. The graph shows the percentage of acetic acid (made-up). After day 6 there is still alcohol in the jar, but the line is level. What is the most likely reason?',
        [
          o('Có người đậy kín lọ nên thiếu oxygen', 'Someone sealed the jar, so oxygen ran short', 'Vi khuẩn giấm cần O₂ để biến rượu thành acetic acid.', 'Vinegar bacteria need O₂ to turn alcohol into acetic acid.'),
          o('Rượu trong lọ đã phản ứng hết từ trước', 'All the alcohol in the jar was used up', 'Con đọc lại đề xem sau ngày 6 trong lọ còn rượu không.', 'Read again whether alcohol is left after day 6.'),
          o('Trong lọ có quá nhiều oxygen lọt vào', 'Too much oxygen got into the jar', 'Con viết phương trình lên men giấm. Oxygen là chất cần dùng hay chất tạo ra?', 'Write the equation for making vinegar. Is oxygen used or made?'),
          o('Acetic acid đã đổi trở lại thành rượu', 'The acetic acid turned back into alcohol', 'Nếu vậy thì phần trăm acid phải giảm. Con xem đường đồ thị có đi xuống không.', 'Then the percentage would drop. See whether the line goes down.')
        ],
        'C₂H₅OH + O₂ → CH₃COOH + H₂O. Còn rượu mà hết O₂ thì vi khuẩn giấm không làm tiếp được, lượng acid đứng yên.',
        'C₂H₅OH + O₂ → CH₃COOH + H₂O. With alcohol left but no O₂, the bacteria cannot go on, so the acid stops rising.', figVinegar),
      // q09 · đời sống · CO₂ sinh ra
      q('q09', 'real-world', AA, 0,
        'Vòi sen bám cặn trắng CaCO₃. Bố bọc vòi bằng một túi nylon đựng giấm pha nước để cặn tan ra. Vì sao không nên buộc miệng túi thật kín?',
        'A shower head has white CaCO₃ scale. Dad ties a plastic bag of watered-down vinegar around it to dissolve the scale. Why should the bag not be sealed tightly?',
        [
          o('Khí CO₂ sinh ra làm túi phồng, dễ bung', 'CO₂ forms, so the bag swells and may burst', 'CaCO₃ gặp acetic acid cho muối tan, nước và khí này.', 'CaCO₃ and acetic acid give a soluble salt, water and this gas.'),
          o('Khí H₂ sinh ra gặp lửa có thể cháy nổ', 'H₂ forms and may explode near a flame', 'Khí này sinh ra khi acid gặp kim loại hoạt động. Cặn ở đây là chất gì?', 'This gas comes from an acid and an active metal. What is the scale here?'),
          o('Giấm cần oxygen mới hoà tan được cặn', 'Vinegar needs oxygen to dissolve scale', 'Con viết phương trình của CaCO₃ với acetic acid xem có O₂ không.', 'Write the equation for CaCO₃ and acetic acid and look for O₂.'),
          o('Cặn tan ra sẽ đông lại thành đá trong túi', 'The dissolved scale will turn to stone again', 'Muối tạo thành tan trong nước, tráng là trôi. Con nghĩ về chất khí sinh ra.', 'The salt that forms dissolves and rinses off. Think about the gas that forms.')
        ],
        '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O. Để hở cho khí thoát, xong thì xả nước sạch. Không trộn giấm với nước tẩy Javel.',
        '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O. Leave a gap for the gas, then rinse. Never mix vinegar with bleach.')
    ] },
    { title: { vi: 'Phần 2 · Lipid, glucose và saccharose (Bài 28–29)', en: 'Part 2 · Lipids, glucose and sucrose (Lessons 28–29)' }, items: [
      // q10 · thông hiểu
      q('q10', 'connect', LS, 3,
        'Rửa chảo dính dầu bằng xà phòng, dầu tách thành giọt nhỏ trong nước. Hình nào vẽ đúng các phân tử xà phòng quanh một giọt dầu?',
        'When you wash an oily pan with soap, the oil breaks into small drops in the water. Which picture shows the soap molecules around an oil drop correctly?',
        [
          o('Hình 4', 'Picture 4', 'Đuôi gồm C và H bám vào dầu, đầu ưa nước quay ra nước.', 'The tail of C and H grips the oil, and the water-loving head faces the water.'),
          o('Hình 1', 'Picture 1', 'Ở đây đầu lại cắm vào dầu. Con nhớ lại đầu và đuôi, phần nào ưa nước.', 'Here the heads are in the oil. Recall which part likes water.'),
          o('Hình 2', 'Picture 2', 'Cả phân tử chui hết vào dầu thì không có gì kéo giọt dầu theo nước.', 'If the whole molecule is in the oil, nothing pulls the drop along with the water.'),
          o('Hình 3', 'Picture 3', 'Ở đây không phần nào chạm vào dầu. Con xem phần nào của phân tử bám được dầu.', 'Here no part touches the oil. Think which part of the molecule can grip it.')
        ],
        'Đuôi xà phòng cắm vào dầu, đầu quay ra nước. Nhờ vậy giọt dầu bị kéo đi theo dòng nước khi xả.',
        'Soap tails stick into the oil and the heads face the water, so the drop is carried away when you rinse.', figSoap),
      // q11 · vận dụng · 3 × 18 + 3 = 57
      q('q11', 'compute', LS, 2,
        'Một chất béo có công thức (C₁₇H₃₅COO)₃C₃H₅. Mỗi phân tử chất béo này có bao nhiêu nguyên tử carbon?',
        'A fat has the formula (C₁₇H₃₅COO)₃C₃H₅. How many carbon atoms are in each molecule?',
        [
          o('57', '57', 'Mỗi phần C₁₇H₃₅COO có 18 C, ba phần là 54, thêm 3 C của glycerol.', 'Each C₁₇H₃₅COO part has 18 C, three make 54, plus 3 C from glycerol.'),
          o('54', '54', 'Cách này bỏ sót một phần của phân tử. Con xem còn nhóm nào chứa C chưa đếm.', 'This leaves out part of the molecule. See which group with C is not counted yet.'),
          o('21', '21', 'Con để ý số 3 viết ngoài dấu ngoặc. Nó cho biết có mấy phần giống nhau.', 'Notice the 3 outside the brackets. It tells how many identical parts there are.'),
          o('51', '51', 'Số này mới gồm C trong ba đuôi C₁₇H₃₅. Con đếm thêm C ở các nhóm khác.', 'This counts only the C in the three C₁₇H₃₅ tails. Add the C in the other groups.')
        ],
        '3 · (17 + 1) + 3 = 57 nguyên tử C. Phần lớn C nằm trong ba đuôi dài, nên chất béo không tan trong nước.',
        '3 · (17 + 1) + 3 = 57 C atoms. Most of them are in the three long tails, which is why fat does not dissolve in water.'),
      // q12 · vận dụng · 36 : 180 × 2 × 108 = 43,2
      q('q12', 'compute', LS, 1,
        'Xưởng tráng gương dùng phản ứng C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. Có 36 g glucose (M = 180 g/mol) đã phản ứng hết. Thu được bao nhiêu gam bạc? (Ag = 108)',
        'A mirror workshop uses the reaction C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. All of 36 g of glucose (M = 180 g/mol) reacts. How many grams of silver form? (Ag = 108)',
        [
          o('43,2 g', '43.2 g', '0,2 mol glucose cho 0,4 mol bạc.', '0.2 mol of glucose gives 0.4 mol of silver.'),
          o('21,6 g', '21.6 g', 'Cách này lấy một Ag cho mỗi glucose. Con xem lại hệ số của Ag.', 'This takes one Ag per glucose. Check the number in front of Ag.'),
          o('72 g', '72 g', 'Cách này nhân thẳng số gam glucose với 2. Hệ số chỉ dùng cho số mol.', 'This multiplies grams of glucose by 2. The numbers in the equation work for mol only.'),
          o('10,8 g', '10.8 g', 'Cách này chia cho 2 thay vì nhân. Con xem 1 mol glucose cho nhiều hay ít bạc hơn 1 mol.', 'This divides by 2 instead of multiplying. Does 1 mol of glucose give more or less than 1 mol of silver?')
        ],
        'Số mol glucose: 36 : 180 = 0,2. Số mol Ag: 0,2 · 2 = 0,4. Khối lượng Ag: 0,4 · 108 = 43,2 g.',
        'Mol of glucose: 36 ÷ 180 = 0.2. Mol of Ag: 0.2 · 2 = 0.4. Mass of Ag: 0.4 · 108 = 43.2 g.'),
      // q13 · thông hiểu · 4 + 3 = 7
      q('q13', 'what-if', LS, 0,
        'Hình là các phân tử đường trong một giọt dung dịch. Enzyme cắt hết các phân tử saccharose. Khi ấy trong giọt có bao nhiêu phân tử glucose?',
        'The picture shows the sugar molecules in a drop of solution. An enzyme cuts all the sucrose molecules. How many glucose molecules are in the drop then?',
        [
          o('7 phân tử', '7 molecules', 'Bốn phân tử mới tách ra cộng với ba phân tử có sẵn.', 'Four newly released ones plus the three already there.'),
          o('4 phân tử', '4 molecules', 'Số này mới gồm glucose vừa tách ra. Con xem lúc đầu đã có sẵn gì.', 'This counts only the newly released ones. See what was there at the start.'),
          o('11 phân tử', '11 molecules', 'Số này gộp cả hai loại đường. Con chỉ đếm hình sáu cạnh.', 'This includes both kinds of sugar. Count the hexagons only.'),
          o('3 phân tử', '3 molecules', 'Đây là số lúc chưa có enzyme. Con xem mỗi saccharose tách ra những gì.', 'This is the number before the enzyme works. See what each sucrose splits into.')
        ],
        'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose). Bốn saccharose cho 4 glucose, thêm 3 có sẵn là 7.',
        'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose). Four sucrose give 4 glucose, and 3 more were there: 7 in all.', figSugar),
      // q14 · thông hiểu · C₁₂(H₂O)₁₁
      q('q14', 'explain', LS, 2,
        'Saccharose có công thức C₁₂H₂₂O₁₁. Giả sử toàn bộ H và O trong một phân tử tách ra thành nước, chỉ còn lại carbon. Tách ra được bao nhiêu phân tử nước?',
        'Sucrose has the formula C₁₂H₂₂O₁₁. Suppose all the H and O in one molecule split off as water, leaving only carbon. How many water molecules come off?',
        [
          o('11', '11', '22 H và 11 O ghép vừa đủ, vì công thức viết được là C₁₂(H₂O)₁₁.', '22 H and 11 O match exactly, because the formula can be written C₁₂(H₂O)₁₁.'),
          o('22', '22', 'Đây là số nguyên tử H. Mỗi phân tử nước cần mấy H?', 'This is the number of H atoms. How many H does each water molecule need?'),
          o('12', '12', 'Đây là số nguyên tử C. Nước không chứa C, con xem hai nguyên tố còn lại.', 'This is the number of C atoms. Water has no C, so look at the other two.'),
          o('33', '33', 'Cách này cộng số H với số O. Con gom chúng thành từng nhóm H₂O.', 'This adds the H and O atoms. Group them into H₂O instead.')
        ],
        'Carbohydrate thường có công thức chung Cₙ(H₂O)ₘ. Với saccharose, n = 12 và m = 11.',
        'Carbohydrates usually have the general formula Cₙ(H₂O)ₘ. For sucrose, n = 12 and m = 11.')
    ] },
    { title: { vi: 'Phần 3 · Tinh bột, cellulose và protein (Bài 30–31)', en: 'Part 3 · Starch, cellulose and protein (Lessons 30–31)' }, items: [
      // q15 · vận dụng · 486 000 : 162 = 3 000
      q('q15', 'compute', SP, 3,
        'Một phân tử cellulose (C₆H₁₀O₅)ₙ nặng 486 000 amu, mỗi mắt xích nặng 162 amu. Thuỷ phân hết phân tử này thì được bao nhiêu phân tử glucose?',
        'A cellulose molecule, (C₆H₁₀O₅)ₙ, has a mass of 486 000 amu and each unit is 162 amu. How many glucose molecules come from it when it is fully hydrolysed?',
        [
          o('3 000', '3 000', 'Mỗi mắt xích cho một phân tử glucose, nên con tìm n là đủ.', 'Each unit gives one glucose molecule, so finding n is enough.'),
          o('2 700', '2 700', 'Cách này chia cho 180, khối lượng glucose rời. Trong mạch, mỗi mắt xích nặng bao nhiêu?', 'This divides by 180, the mass of free glucose. How heavy is each unit in the chain?'),
          o('6 000', '6 000', 'Cách này cho mỗi mắt xích thành hai phân tử. Con xem phương trình thuỷ phân.', 'This makes two molecules from each unit. Look at the hydrolysis equation.'),
          o('18 000', '18 000', 'Số này là số nguyên tử C trong cả mạch. Con gom sáu C thành một phân tử.', 'This is the number of C atoms in the chain. Group six C into one molecule.')
        ],
        'n = 486 000 : 162 = 3 000. (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, nên có 3 000 phân tử glucose.',
        'n = 486 000 ÷ 162 = 3 000. (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, so there are 3 000 glucose molecules.'),
      // q16 · đọc bảng
      q('q16', 'connect', SP, 1,
        'Cô trộn hồ tinh bột với enzyme cắt tinh bột, giữ ấm. Cứ 5 phút cô lấy ra một giọt và thử với iodine như bảng (giả sử). Kết quả lúc 10 phút cho biết điều gì?',
        'A teacher mixes starch paste with an enzyme that cuts starch and keeps it warm. Every 5 minutes a drop is tested with iodine, as in the table (made-up). What does the result at 10 minutes show?',
        [
          o('Tinh bột trong ống đã bị cắt hết', 'The starch has all been cut up', 'Không còn vòng xoắn tinh bột thì iodine giữ màu vàng nâu của mình.', 'With no starch coils left, iodine keeps its own yellow-brown colour.'),
          o('Tinh bột trong ống đã nhiều thêm', 'There is more starch in the tube', 'Càng nhiều tinh bột thì màu xanh tím càng đậm. Con so ba lần thử.', 'More starch gives a darker blue-violet. Compare the three tests.'),
          o('Enzyme đã biến thành cellulose', 'The enzyme has become cellulose', 'Enzyme là protein, chỉ giúp cắt tinh bột. Con nghĩ xem chất nào mất dần.', 'The enzyme is a protein that helps cut starch. Think what is disappearing.'),
          o('Glucose làm iodine đổi sang màu nâu', 'Glucose turns the iodine brown', 'Vàng nâu là màu sẵn có của dung dịch iodine. Con xem điều gì không còn xảy ra.', 'Yellow-brown is the colour iodine already has. Think what no longer happens.')
        ],
        'Màu xanh tím nhạt dần vì tinh bột ít dần. Enzyme giúp nước cắt tinh bột thành các mảnh nhỏ và glucose.',
        'The blue-violet fades as the starch runs down. The enzyme helps water cut starch into small pieces and glucose.', figIodine),
      // q17 · vận dụng · 50 liên kết peptide
      q('q17', 'compute', SP, 2,
        'Một chuỗi protein ngắn gồm 51 amino acid nối thành một hàng (giả sử). Mỗi liên kết peptide bị cắt thì dùng một phân tử nước. Muốn cắt hết thành amino acid rời thì cần bao nhiêu phân tử nước?',
        'A short protein chain has 51 amino acids in a row (made-up). Cutting each peptide bond uses one water molecule. How many water molecules are needed to cut it completely into single amino acids?',
        [
          o('50', '50', 'Giữa 51 amino acid xếp một hàng có 50 chỗ nối.', 'There are 50 links between 51 amino acids in a row.'),
          o('51', '51', 'Con thử với chuỗi 3 amino acid: có 3 chỗ nối hay ít hơn?', 'Try a chain of 3 amino acids: are there 3 links or fewer?'),
          o('52', '52', 'Cách này cộng thêm một. Con vẽ một chuỗi ngắn rồi đếm số chỗ nối.', 'This adds one. Draw a short chain and count the links.'),
          o('102', '102', 'Cách này tính hai chỗ nối cho mỗi amino acid, nên mỗi chỗ bị đếm hai lần.', 'This counts two links per amino acid, so each link is counted twice.')
        ],
        'Chuỗi một hàng có số liên kết peptide ít hơn số amino acid đúng một: 51 − 1 = 50.',
        'A single row has one fewer peptide bond than amino acids: 51 − 1 = 50.'),
      // q18 · đời sống
      q('q18', 'real-world', SP, 0,
        'Cái bát còn dính lòng trắng trứng sống. Bà bảo tráng bằng nước mát trước, đừng dội ngay nước sôi. Lời bà có lí vì sao?',
        'A bowl has raw egg white stuck to it. Grandma says to rinse it with cool water first and not to pour boiling water on it. Why is she right?',
        [
          o('Nước sôi làm protein đông tụ, bám chặt hơn', 'Boiling water makes the protein clump and stick', 'Các chuỗi bung ra, rối vào nhau thành mảng cứng dính vào bát.', 'The chains unfold and tangle into a solid layer stuck to the bowl.'),
          o('Nước sôi biến protein thành tinh bột dính', 'Boiling water turns the protein into sticky starch', 'Protein gồm các amino acid, tinh bột gồm glucose. Nóng lên có đổi được loại này sang loại kia không?', 'Protein is made of amino acids and starch of glucose. Can heat change one into the other?'),
          o('Nước mát cắt protein thành amino acid', 'Cool water cuts the protein into amino acids', 'Muốn cắt phải có acid, base hoặc enzyme. Con nghĩ xem nước mát giúp ở chỗ nào.', 'Cutting needs an acid, a base or an enzyme. Think how cool water helps.'),
          o('Nước mát làm protein bay hơi khỏi bát', 'Cool water makes the protein evaporate', 'Phân tử protein rất lớn nên không bay hơi được. Con xem nóng làm lòng trắng đổi ra sao.', 'Protein molecules are huge and do not evaporate. Think how heat changes egg white.')
        ],
        'Lòng trắng còn lỏng thì nước mát cuốn đi được. Gặp nước sôi, protein đông tụ như lúc luộc trứng nên khó rửa.',
        'While egg white is runny, cool water carries it away. Boiling water makes it set, as when you boil an egg, so it is hard to wash off.')
    ] },
    { title: { vi: 'Phần 4 · Polymer (Bài 32)', en: 'Part 4 · Polymers (Lesson 32)' }, items: [
      // q19 · thông hiểu · 4 mắt xích
      q('q19', 'connect', PO, 1,
        'Hình là một đoạn mạch PP, làm từ propylene CH₂=CH–CH₃. Đoạn này do bao nhiêu phân tử propylene ghép lại?',
        'The picture shows a piece of a PP chain, made from propylene, CH₂=CH–CH₃. How many propylene molecules joined to make this piece?',
        [
          o('4', '4', 'Mỗi phân tử góp hai C vào mạch chính và một nhóm CH₃ treo bên cạnh.', 'Each molecule gives two C to the main chain and one CH₃ hanging at the side.'),
          o('8', '8', 'Đây là số C trong mạch chính. Mỗi phân tử propylene góp mấy C vào đó?', 'This is the number of C in the main chain. How many does each propylene give to it?'),
          o('12', '12', 'Đây là tổng số C của cả đoạn. Con xem một phân tử propylene có mấy C.', 'This is the total number of C. See how many C one propylene has.'),
          o('3', '3', 'Đây là số C trong một phân tử propylene. Con tìm đoạn lặp lại trong hình rồi đếm.', 'This is the number of C in one propylene. Find the repeating part and count it.')
        ],
        'Mắt xích là –CH₂–CH(CH₃)–. Đoạn mạch có 8 C ở mạch chính và 4 nhóm CH₃, tức là 4 mắt xích.',
        'The unit is –CH₂–CH(CH₃)–. The piece has 8 C in the main chain and 4 CH₃ groups, so 4 units.', figPP),
      // q20 · đọc đồ thị
      q('q20', 'connect', PO, 3,
        'Cô đun nóng đều hai mẫu chất rắn A và B rồi vẽ đồ thị (giả sử). Trong lúc đun, A tan chảy hẳn ở một nhiệt độ, B thì mềm dần. Mẫu nào có thể là nhựa PE, vì sao?',
        'A teacher heats two solids, A and B, steadily and draws a graph (made-up). A melts at one temperature, while B slowly softens. Which could be PE plastic, and why?',
        [
          o('Mẫu B, vì các mạch PE dài ngắn khác nhau', 'B, because PE chains differ in length', 'Các mạch không cùng mềm ra ở một nhiệt độ, nên đồ thị không có đoạn nằm ngang.', 'The chains do not all soften at one temperature, so the graph has no level part.'),
          o('Mẫu A, vì chất nào cũng nóng chảy ở một nhiệt độ', 'A, because everything melts at one temperature', 'Điều này đúng với nhiều chất tinh khiết, nhưng con nhớ lại các mạch trong nhựa.', 'That holds for many pure substances, but recall the chains in a plastic.'),
          o('Mẫu A, vì nhựa PE không bao giờ nóng lên được', 'A, because PE can never get hot', 'Đường A vẫn đi lên hai lần. Con nghĩ xem đoạn nằm ngang nói điều gì.', 'Line A still rises twice. Think what the level part means.'),
          o('Mẫu B, vì nhựa PE bay hơi ngay khi đun', 'B, because PE evaporates as soon as it is heated', 'Mẫu thì hợp lí, lí do thì chưa. Polymer có dễ bay hơi không?', 'The sample makes sense but the reason does not. Do polymers evaporate easily?')
        ],
        'Polymer thường mềm dần, không có nhiệt độ nóng chảy xác định. Mẫu A có đoạn nằm ngang ở 80 °C, đó là lúc chất đang nóng chảy.',
        'Polymers usually soften slowly and have no fixed melting point. Sample A has a level part at 80 °C, which is when it melts.', figHeat),
      // q21 · thông hiểu · vai trò của cốt
      q('q21', 'what-if', PO, 2,
        'Tấm lợp lấy sáng làm bằng nhựa có sợi thuỷ tinh bên trong. Giả sử nhà máy bỏ hết sợi thuỷ tinh, chỉ còn nhựa. Tấm lợp sẽ thay đổi thế nào?',
        'A see-through roof sheet is plastic with glass fibre inside. Suppose the factory leaves out all the glass fibre and uses only plastic. How will the sheet change?',
        [
          o('Chịu lực kém hơn, dễ cong và gãy', 'It is weaker and bends or breaks easily', 'Sợi thuỷ tinh là cốt, phần chịu lực của tấm composite.', 'The glass fibre is the reinforcement that carries the load.'),
          o('Cứng và chịu lực tốt hơn hẳn lúc đầu', 'It is much stiffer and stronger', 'Con nhớ lại trong composite, cốt và nền mỗi phần lo việc gì.', 'Recall the job of the reinforcement and of the matrix in a composite.'),
          o('Rời ra từng mảnh vì không có gì kết dính', 'It falls apart, with nothing to bind it', 'Phần kết dính là nhựa, mà nhựa vẫn còn. Con xem phần nào đã bị bỏ.', 'The plastic does the binding and it is still there. See which part was removed.'),
          o('Không đổi, vì sợi chỉ để trang trí', 'Nothing changes, as the fibre is decoration', 'Vỏ thuyền cũng có loại sợi này. Con nghĩ xem người ta cho vào để làm gì.', 'Boat hulls have this fibre too. Think what it is for.')
        ],
        'Vật liệu composite gồm cốt chịu lực và nền kết dính. Thiếu một phần thì mất đi điểm mạnh của phần ấy.',
        'A composite has reinforcement that carries the load and a matrix that binds. Leaving one out loses its strength.'),
      // q22 · vận dụng · 200 × 30% × 12 × 30 = 21 600 g
      q('q22', 'compute', PO, 1,
        'Một quán nước bán 200 ly mỗi ngày, mỗi ly nhựa nặng 12 g (giả sử). Từ khi quán giảm giá cho khách mang ly riêng, 30% số khách không lấy ly nhựa nữa. Trong 30 ngày, quán bớt được bao nhiêu kilôgam nhựa?',
        'A drinks shop sells 200 cups a day, and each plastic cup weighs 12 g (made-up). Since it began giving a discount for bringing your own cup, 30% of customers no longer take one. How many kilograms of plastic are saved in 30 days?',
        [
          o('21,6 kg', '21.6 kg', 'Mỗi ngày bớt 60 ly, tức 720 g nhựa.', 'Each day 60 cups are saved, which is 720 g of plastic.'),
          o('72 kg', '72 kg', 'Số này là toàn bộ nhựa nếu khách nào cũng lấy ly. Con chỉ tính phần khách mang ly riêng.', 'This is all the plastic if everyone takes a cup. Count only those who bring their own.'),
          o('50,4 kg', '50.4 kg', 'Số này là phần nhựa quán vẫn dùng. Con tính phần còn lại.', 'This is the plastic still used. Work out the other part.'),
          o('0,72 kg', '0.72 kg', 'Số này mới là của một ngày. Con đọc lại khoảng thời gian trong đề.', 'This is for one day only. Check the time period in the question.')
        ],
        '200 · 30 : 100 = 60 ly mỗi ngày. 60 · 12 · 30 = 21 600 g = 21,6 kg. Bớt rác từ đầu tốt hơn là đợi tái chế.',
        '200 · 30 ÷ 100 = 60 cups a day. 60 · 12 · 30 = 21 600 g = 21.6 kg. Cutting waste at the start beats waiting to recycle.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · 360 g glucose = 2 mol → 4 mol cồn → 4 mol acid = 240 g
    { id: 'tl1', points: 1.5, review: AA,
      prompt: { vi: '**Bài 1** (1,5 điểm). Một xưởng làm giấm từ mía qua ba bước: saccharose → glucose → ethylic alcohol → acetic acid.\na) Viết phương trình thuỷ phân saccharose. Ngoài glucose, bước này còn cho đường nào?\nb) Viết phương trình lên men glucose thành ethylic alcohol.\nc) Viết phương trình lên men ethylic alcohol thành acetic acid.\nd) Giả sử 360 g glucose (M = 180 g/mol) đi qua cả hai bước lên men, bước nào cũng phản ứng hết. Tính số mol ethylic alcohol rồi khối lượng acetic acid (M = 60 g/mol).\ne) Acetic acid là acid yếu. Chữ “yếu” ở đây nghĩa là gì?',
        en: '**Problem 1** (1.5 points). A workshop makes vinegar from sugar cane in three steps: sucrose → glucose → ethylic alcohol → acetic acid.\na) Write the equation for the hydrolysis of sucrose. Which other sugar does this step give?\nb) Write the equation for fermenting glucose into ethylic alcohol.\nc) Write the equation for turning ethylic alcohol into acetic acid.\nd) Suppose 360 g of glucose (M = 180 g/mol) goes through both fermentation steps and reacts completely each time. Find the mol of ethylic alcohol, then the mass of acetic acid (M = 60 g/mol).\ne) Acetic acid is a weak acid. What does “weak” mean here?' },
      solution: { vi: '• a) C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose), cần acid và đun nóng, hoặc enzyme (0,25 điểm)\n• b) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, nhờ nấm men (0,25 điểm)\n• c) C₂H₅OH + O₂ → CH₃COOH + H₂O, nhờ vi khuẩn giấm (0,25 điểm)\n• d) Số mol glucose: 360 : 180 = 2. Số mol ethylic alcohol: 2 · 2 = 4 (mol) (0,25 điểm)\n• Mỗi mol cồn cho 1 mol acid, nên khối lượng acetic acid là 4 · 60 = 240 (g) (0,25 điểm)\n• e) Trong dung dịch, chỉ một phần nhỏ phân tử acetic acid tách ra H⁺. Chữ “yếu” không nói dung dịch loãng hay đặc (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay viết đúng chất mà quên cân bằng, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose), with acid and heat, or an enzyme (0.25 pts)\n• b) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, thanks to yeast (0.25 pts)\n• c) C₂H₅OH + O₂ → CH₃COOH + H₂O, thanks to vinegar bacteria (0.25 pts)\n• d) Mol of glucose: 360 ÷ 180 = 2. Mol of ethylic alcohol: 2 · 2 = 4 mol (0.25 pts)\n• Each mol of alcohol gives 1 mol of acid, so the mass of acetic acid is 4 · 60 = 240 g (0.25 pts)\n• e) In solution only a small share of acetic acid molecules split off H⁺. “Weak” does not say whether the solution is dilute or concentrated (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or the right substances but not balanced, is **Partly right**; one point at most is **Not yet right**.' } },
    // tl2 · 48,6 × 180 : 162 = 54 kg
    { id: 'tl2', points: 1.5, review: PO,
      prompt: { vi: '**Bài 2** (1,5 điểm). Lớp 9C xếp đồ cũ để xử lí cho đúng. Bảng ghi chất chính của bốn đồ vật.\na) Xếp bốn chất trong bảng vào hai nhóm: polymer thiên nhiên và polymer tổng hợp.\nb) Viết phương trình trùng hợp tạo ra PE. Monomer là chất nào?\nc) Tơ tằm là protein. Đơn vị tạo nên protein là gì, chúng nối nhau bằng liên kết nào?\nd) Một nhà máy thử thuỷ phân hết 48,6 kg cellulose từ vải bông cũ. Tính khối lượng glucose thu được. (Mắt xích C₆H₁₀O₅: 162, glucose: 180)\ne) Vì sao không nên đốt chiếc áo mưa cũ ngoài sân?\ng) Nêu hai việc khác nên làm để bớt rác nhựa.',
        en: '**Problem 2** (1.5 points). Class 9C sorts old things so they can be handled properly. The table shows the main material of four objects.\na) Sort the four materials into natural polymers and synthetic polymers.\nb) Write the polymerisation equation that makes PE. What is the monomer?\nc) Silk is a protein. What units make up a protein, and what bond joins them?\nd) A test plant fully hydrolyses 48.6 kg of cellulose from old cotton cloth. Find the mass of glucose formed. (C₆H₁₀O₅ unit: 162, glucose: 180)\ne) Why should the old raincoat not be burned in the yard?\ng) Name two other things to do to cut plastic waste.' },
      solution: { vi: '• a) Thiên nhiên: cellulose, tơ tằm. Tổng hợp: PE, nylon (0,25 điểm)\n• b) nCH₂=CH₂ → (–CH₂–CH₂–)ₙ, monomer là ethylene (0,25 điểm)\n• c) Protein gồm nhiều amino acid nối nhau bằng liên kết peptide (0,25 điểm)\n• d) Cứ 162 kg cellulose cho 180 kg glucose, nên được 48,6 · 180 : 162 = 54 (kg) (0,25 điểm)\n• e) Đốt ngoài trời, nhựa cháy không hết, khói có khí CO, bụi than và nhiều chất độc (0,25 điểm)\n• g) Ví dụ: từ chối túi nylon khi không cần, dùng lại hộp nhựa, phân loại để tái chế; hai việc hợp lí là được (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Natural: cellulose, silk. Synthetic: PE, nylon (0.25 pts)\n• b) nCH₂=CH₂ → (–CH₂–CH₂–)ₙ, and the monomer is ethylene (0.25 pts)\n• c) A protein is made of many amino acids joined by peptide bonds (0.25 pts)\n• d) Every 162 kg of cellulose gives 180 kg of glucose, so 48.6 · 180 ÷ 162 = 54 kg (0.25 pts)\n• e) In the open, plastic does not burn fully, and the smoke has CO, soot and many toxic substances (0.25 pts)\n• g) For example: refuse plastic bags you do not need, reuse plastic boxes, sort waste for recycling; any two sensible ones count (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points is **Partly right**; one point at most is **Not yet right**.' },
      figure: figThings }
  ];

  KL.mockExams.register({
    id: 'khtn9-t2', course: 'khtn9', grade: 9, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Khoa học tự nhiên 9', en: 'February practice test · Grade 9 science' },
    scope: { vi: 'Chương VIII · Ethylic alcohol và acetic acid (Bài 26–27); Chương IX · Lipid, carbohydrate, protein, polymer (Bài 28–32)', en: 'Chapter VIII · Ethylic alcohol and acetic acid (Lessons 26–27); Chapter IX · Lipids, carbohydrates, proteins, polymers (Lessons 28–32)' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

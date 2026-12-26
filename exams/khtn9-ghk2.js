/* Ôn giữa học kỳ 2 · Khoa học tự nhiên 9 (Kết nối tri thức): Chương V Năng lượng với cuộc sống (Bài 16–17),
 * Chương VII–IX Hoá học hữu cơ (Bài 22–32), Chương XI phần phân tử của di truyền (Bài 38–41).
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Đề giữa kì (final: 'mid', month: 3). Mọi kĩ năng của 11 bài gốc trong phạm vi đều có ít nhất 1 câu trắc nghiệm.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * 13 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q03, q04, q05, q08, q12, q14, q16, q18, q21, q22, q23, tl1, tl2.
 * tests/exams-khtn9-ghk2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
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

  /* ---------- q03: điện gió, điện mặt trời và nhu cầu theo giờ; 1 MWh = 18 đơn vị ---------- */
  var figIsland = (function () {
    var Y = 236, U = 18, X = 66, s = '', i;
    s += rect(14, 14, 20, 20, '#93c5fd', BLUE) + label(40, 24, 'Gió', 'Wind', { anchor: 'start' }) + rect(108, 14, 20, 20, '#fde68a', AMBER) + label(134, 24, 'Nắng', 'Sun', { anchor: 'start' });
    s += line(214, 24, 240, 24, RED, 5) + label(248, 24, 'Cần dùng', 'Needed', { anchor: 'start' });
    for (i = 0; i <= 8; i += 2) s += line(X - 6, Y - i * U, 386, Y - i * U, GRID, 1.5) + label(X - 14, Y - i * U, String(i), '', { anchor: 'end', weight: 500, color: SOFT });
    [['0–6', 3, 0, 4], ['6–12', 2, 5, 5], ['12–18', 2, 6, 6], ['18–24', 4, 0, 7]].forEach(function (a, k) {
      var x = X + 10 + k * 80;
      s += rect(x, Y - a[1] * U, 50, a[1] * U, '#93c5fd', BLUE, 'wind');
      if (a[2]) s += rect(x, Y - (a[1] + a[2]) * U, 50, a[2] * U, '#fde68a', AMBER, 'sun');
      s += line(x - 8, Y - a[3] * U, x + 58, Y - a[3] * U, RED, 5, 'need') + label(x + 25, Y + 18, a[0], '');
    });
    s += line(X - 6, Y, 386, Y, INK, 3) + label(22, 62, 'MWh', '', { anchor: 'start', weight: 500, color: SOFT }) + label(220, Y + 46, 'Giờ trong ngày', 'Hours of the day');
    return fig(300, s, 'Biểu đồ cột chồng, đơn vị MWh. 0–6 giờ: gió 3, nắng 0, cần 4. 6–12 giờ: gió 2, nắng 5, cần 5. 12–18 giờ: gió 2, nắng 6, cần 6. 18–24 giờ: gió 4, nắng 0, cần 7.',
      'Stacked bar chart in MWh. 0–6 h: wind 3, sun 0, needed 4. 6–12 h: wind 2, sun 5, needed 5. 12–18 h: wind 2, sun 6, needed 6. 18–24 h: wind 4, sun 0, needed 7.');
  })();

  /* ---------- q04: bốn thẻ công thức ---------- */
  var figCards = (function () {
    var s = '';
    ['Na₂CO₃', 'C₆H₆', 'C₂H₅Cl', 'CO'].forEach(function (t, i) {
      var x = 14 + (i % 2) * 190, y = 14 + (i > 1 ? 92 : 0);
      s += rect(x, y, 182, 84, '#fff', BLUE, 'card', 10) + label(x + 91, y + 22, 'Thẻ ' + 'ABCD'[i], 'Card ' + 'ABCD'[i], { color: BLUE }) + label(x + 91, y + 56, t, '', { size: 26 });
    });
    return fig(204, s, 'Bốn thẻ công thức: A Na₂CO₃, B C₆H₆, C C₂H₅Cl, D CO.', 'Four formula cards: A Na₂CO₃, B C₆H₆, C C₂H₅Cl, D CO.');
  })();

  /* ---------- q05: khung carbon của một alkane, sáu C trên mạch thẳng và một C ở nhánh ---------- */
  function carbon(x, y) { return '<g class="carbon">' + label(x, y, 'C', '', { size: 26 }) + '</g>'; }
  var figSkeleton = (function () {
    var s = '', i, X = 50, D = 60;
    for (i = 0; i < 5; i++) s += line(X + i * D + 14, 44, X + (i + 1) * D - 14, 44, BLUE, 4, 'bond');
    s += line(X + 2 * D, 60, X + 2 * D, 90, BLUE, 4, 'bond');
    for (i = 0; i < 6; i++) s += carbon(X + i * D, 44);
    s += carbon(X + 2 * D, 106) + label(286, 106, 'Chưa vẽ các H', 'H atoms not drawn', { weight: 500, color: SOFT });
    return fig(136, s, 'Khung carbon: một hàng ngang các nguyên tử C nối nhau bằng liên kết đơn, thêm một C gắn vào nguyên tử C thứ ba. Các nguyên tử H chưa vẽ.',
      'A carbon skeleton: a row of C atoms joined by single bonds, with one more C attached to the third C atom. The H atoms are not drawn.');
  })();

  /* ---------- q08: nhiệt độ sôi của bốn alkane, 1 °C = 1 đơn vị ---------- */
  var figBoiling = (function () {
    var Y = 236, s = '';
    [['C₅H₁₂', 36], ['C₆H₁₄', 69], ['C₈H₁₈', 126], ['C₁₀H₂₂', 174]].forEach(function (a, i) {
      var x = 30 + i * 92;
      s += rect(x, Y - a[1], 60, a[1], '#fdba74', AMBER, 'boil') + label(x + 30, Y - a[1] - 15, String(a[1])) + label(x + 30, Y + 20, a[0], '');
    });
    s += line(16, Y, 384, Y, INK, 3) + label(16, 26, 'Nhiệt độ sôi (°C)', 'Boiling point (°C)', { anchor: 'start' });
    return fig(274, s, 'Biểu đồ cột nhiệt độ sôi: C₅H₁₂ 36 °C, C₆H₁₄ 69 °C, C₈H₁₈ 126 °C, C₁₀H₂₂ 174 °C.', 'Bar chart of boiling points: C₅H₁₂ 36 °C, C₆H₁₄ 69 °C, C₈H₁₈ 126 °C, C₁₀H₂₂ 174 °C.');
  })();

  /* ---------- q12: bốn ống nghiệm cùng đựng dung dịch acetic acid ---------- */
  var figTubes = (function () {
    var s = label(200, 26, 'Dung dịch acetic acid', 'Acetic acid solution', { color: BLUE });
    ['Fe', 'Ag', 'MgO', 'Na₂CO₃'].forEach(function (t, i) {
      var x = 56 + i * 96;
      s += path('M' + (x - 19) + ',100 V146 A19,19 0 0 0 ' + (x + 19) + ',146 V100 Z', '#93c5fd', 1, '#dbeafe', 'liquid') + path('M' + (x - 20) + ',52 V146 A20,20 0 0 0 ' + (x + 20) + ',146 V52', INK, 3, 'none', 'tube');
      s += circle(x, 154, 6, '#64748b') + label(x, 188, t, '') + label(x, 216, 'Ống ' + (i + 1), 'Tube ' + (i + 1), { weight: 500, color: SOFT });
    });
    return fig(238, s, 'Bốn ống nghiệm cùng đựng dung dịch acetic acid. Ống 1 thêm Fe, ống 2 thêm Ag, ống 3 thêm MgO, ống 4 thêm Na₂CO₃.', 'Four test tubes, all with acetic acid solution. Tube 1 gets Fe, tube 2 Ag, tube 3 MgO, tube 4 Na₂CO₃.');
  })();

  /* ---------- q14: nhãn gói bánh ---------- */
  var figLabel = fig(152, table([40, 220, 360], [16, 56, 96, 136], [
    [['Trong một gói', 'In one pack'], ['Khối lượng', 'Mass']], [['Chất béo', 'Fat'], '12 g'], [['Đường', 'Sugar'], '20 g']
  ]), 'Nhãn dinh dưỡng của một gói bánh: chất béo 12 g, đường 20 g.', 'Nutrition label of one pack of biscuits: fat 12 g, sugar 20 g.');

  /* ---------- q16: ba lọ bột trắng ---------- */
  var figPowders = fig(204, table([20, 92, 236, 380], [16, 60, 104, 148, 192], [
    [['Lọ', 'Jar'], ['Nước lạnh', 'Cold water'], ['Với iodine', 'With iodine']],
    ['X', ['Không tan', 'Insoluble'], ['Xanh tím', 'Blue-violet']], ['Y', ['Tan', 'Soluble'], ['Nâu vàng', 'Brown']], ['Z', ['Không tan', 'Insoluble'], ['Nâu vàng', 'Brown']]
  ]), 'Bảng thử ba lọ bột. X: không tan trong nước lạnh, màu xanh tím với iodine. Y: tan, màu nâu vàng. Z: không tan, màu nâu vàng.',
  'Test table for three jars of powder. X: does not dissolve in cold water, blue-violet with iodine. Y: dissolves, brown. Z: does not dissolve, brown.');

  /* ---------- q18: một đoạn mạch polymer có F ---------- */
  var figChain = (function () {
    var s = '', i, X = 60, D = 56;
    s += line(14, 92, X - 14, 92, BLUE, 4) + line(X + 5 * D + 14, 92, 386, 92, BLUE, 4);
    for (i = 0; i < 6; i++) {
      var x = X + i * D;
      if (i < 5) s += line(x + 14, 92, x + D - 14, 92, BLUE, 4, 'main');
      s += line(x, 46, x, 74, SOFT, 3) + line(x, 110, x, 138, SOFT, 3) + carbon(x, 92) + label(x, 30, 'F', '', { size: 24, color: GREEN }) + label(x, 154, 'F', '', { size: 24, color: GREEN });
    }
    return fig(182, s, 'Một đoạn mạch polymer: sáu nguyên tử C nối nhau bằng liên kết đơn, mỗi C gắn thêm hai nguyên tử F, hai đầu mạch còn kéo dài.', 'A piece of a polymer chain: six C atoms joined by single bonds, each with two F atoms; the chain goes on at both ends.');
  })();

  /* ---------- dãy ô chữ nucleotide ---------- */
  function letters(x, y, w, str, fill, cls) {
    return str.split('').map(function (c, i) { return rect(x + i * w, y, w, 40, fill, SOFT, cls) + label(x + (i + 0.5) * w, y + 20, c, '', { size: 24 }); }).join('');
  }
  /* ---------- q21: mRNA đã biết, mạch khuôn còn trống ---------- */
  var figCopy = fig(136, label(60, 36, 'mRNA', '') + letters(118, 16, 44, 'ACGUAU', '#fef3c7', 'mrna') + label(60, 96, 'Khuôn', 'Template') + letters(118, 76, 44, '??????', '#fff', 'template'),
    'Hàng trên là mRNA: A, C, G, U, A, U. Hàng dưới là mạch khuôn DNA, sáu ô còn để dấu hỏi.', 'Top row, the mRNA: A, C, G, U, A, U. Bottom row, the DNA template strand: six boxes with question marks.');

  /* ---------- q22: đoạn mRNA và bảng codon nhỏ ---------- */
  var T4 = [20, 110, 200, 290, 380];
  var codonHead = ['Codon', ['Nghĩa', 'Means'], 'Codon', ['Nghĩa', 'Means']], STOP = ['Dừng', 'Stop'];
  var figCodon = fig(248, letters(20, 14, 24, 'AUGAAAGUUGGCUAA', '#fef3c7', 'mrna') + table(T4, [72, 114, 154, 194, 234], [codonHead, ['AAA', 'Lys', 'GGC', 'Gly'], ['AUG', 'Met', 'GUU', 'Val'], ['UAA', STOP, 'UGA', STOP]]),
    'Đoạn mRNA: AUGAAAGUUGGCUAA. Bảng codon: AAA là Lys, GGC là Gly, AUG là Met, GUU là Val, UAA và UGA là dừng.', 'The mRNA: AUGAAAGUUGGCUAA. Codon table: AAA is Lys, GGC is Gly, AUG is Met, GUU is Val, UAA and UGA mean stop.');

  /* ---------- q23: một đoạn gene trước và sau đột biến ---------- */
  function pair(s) { return s.split('').map(function (c) { return { A: 'T', T: 'A', G: 'C', C: 'G' }[c]; }).join(''); }
  var figMutation = (function () {
    var a = 'TACGGAT', b = 'TACGAGAT';
    return fig(222, label(38, 56, 'Trước', 'Before') + letters(80, 16, 38, a, '#dbeafe', 'before') + letters(80, 56, 38, pair(a), '#dbeafe', 'before') + label(38, 160, 'Sau', 'After') + letters(80, 120, 38, b, '#dcfce7', 'after') + letters(80, 160, 38, pair(b), '#dcfce7', 'after'),
      'Một đoạn gene hai mạch. Trước: mạch trên T A C G G A T, mạch dưới A T G C C T A. Sau: mạch trên T A C G A G A T, mạch dưới A T G C T C T A.',
      'A double-stranded piece of a gene. Before: top T A C G G A T, bottom A T G C C T A. After: top T A C G A G A T, bottom A T G C T C T A.');
  })();

  /* ---------- tl1: chuỗi biến hoá ---------- */
  var figRoute = (function () {
    var s = '';
    [[14, 20, 'C₂H₄'], [236, 20, 'C₂H₅OH'], [236, 126, 'CH₃COOH'], [14, 126, 'CH₃COOC₂H₅']].forEach(function (b) { s += rect(b[0], b[1], 150, 50, '#fff', BLUE, 'box', 10) + label(b[0] + 75, b[1] + 25, b[2], ''); });
    s += arrow(168, 45, 232, 45, RED, 'step') + arrow(311, 74, 311, 122, RED, 'step') + arrow(232, 151, 168, 151, RED, 'step');
    s += label(200, 26, '(1)', '', { color: RED }) + label(336, 98, '(2)', '', { color: RED }) + label(200, 132, '(3)', '', { color: RED });
    return fig(196, s, 'Sơ đồ: mũi tên 1 từ C₂H₄ tới C₂H₅OH, mũi tên 2 từ C₂H₅OH tới CH₃COOH, mũi tên 3 từ CH₃COOH tới CH₃COOC₂H₅.', 'Diagram: arrow 1 from C₂H₄ to C₂H₅OH, arrow 2 from C₂H₅OH to CH₃COOH, arrow 3 from CH₃COOH to CH₃COOC₂H₅.');
  })();

  /* ---------- tl2: mạch khuôn và bảng codon ---------- */
  var figGene = fig(276, label(200, 24, 'Mạch khuôn của gene', 'Template strand of the gene') + letters(20, 44, 30, 'TACCTTGGAATT', '#dbeafe', 'template') + table(T4, [100, 142, 182, 222, 262], [codonHead, ['AUG', 'Met', 'CUU', 'Leu'], ['CCU', 'Pro', 'GAA', 'Glu'], ['GAC', 'Asp', 'UAA', STOP]]),
    'Mạch khuôn DNA: T A C C T T G G A A T T. Bảng codon: AUG là Met, CUU là Leu, CCU là Pro, GAA là Glu, GAC là Asp, UAA là dừng.', 'DNA template strand: T A C C T T G G A A T T. Codon table: AUG is Met, CUU is Leu, CCU is Pro, GAA is Glu, GAC is Asp, UAA means stop.');

  var groups = [
    { title: { vi: 'Phần 1 · Năng lượng với cuộc sống (Chương V)', en: 'Part 1 · Energy in everyday life (Chapter V)' }, items: [
      // q01 · nhận biết · địa nhiệt không bắt nguồn từ Mặt Trời
      q('q01', 'connect', 'p9-energy-sources',
        'Bốn nơi lấy năng lượng theo bốn cách. Cách nào dùng năng lượng không bắt nguồn từ Mặt Trời?',
        'Four places get energy in four ways. Which one uses energy that did not come from the Sun?',
        [
          o('Thuyền buồm nhờ gió đẩy ra khơi', 'A sailing boat is pushed out to sea by wind', 'Gió sinh ra vì có nơi nóng, nơi mát. Con nghĩ xem cái gì làm nóng mặt đất.', 'Wind blows because some places are warmer than others. What warms the ground?'),
          o('Nhà kính sưởi bằng nước nóng ngầm dưới đất', 'A greenhouse is heated by hot water from deep underground', 'Nước nóng ấy nhận nhiệt của lòng Trái Đất, tức là địa nhiệt.', 'That water takes its heat from inside the Earth. This is geothermal energy.', true),
          o('Xe tải chạy bằng dầu diesel lấy từ dầu mỏ', 'A lorry runs on diesel made from crude oil', 'Dầu mỏ do xác sinh vật cổ để lại. Con lần tiếp xem các sinh vật ấy sống nhờ nguồn nào.', 'Crude oil was left by ancient living things. Trace what those living things lived on.'),
          o('Bếp nấu bằng khí biogas ủ từ phân bò', 'A stove burns biogas made from cow dung', 'Phân bò có từ cỏ bò ăn. Con nghĩ xem cỏ lấy năng lượng ở đâu để lớn.', 'Cow dung comes from the grass the cow ate. Where does grass get its energy to grow?')
        ],
        'Gió, nhiên liệu hoá thạch và biogas đều lần về được tới nắng. Địa nhiệt, thuỷ triều và năng lượng hạt nhân là ba ngoại lệ.',
        'Wind, fossil fuels and biogas can all be traced back to sunlight. Geothermal, tidal and nuclear energy are the three exceptions.'),
      // q02 · thông hiểu · than cần hàng triệu năm mới hình thành
      q('q02', 'find-error', 'p9-energy-sources',
        'Nga viết: “Than do cây cối vùi dưới đất tạo thành. Vậy cứ trồng thật nhiều rừng thì vài chục năm nữa lại có than mới để dùng.” Nga nhầm ở đâu?',
        'Nga writes: “Coal forms from buried plants. So if we plant lots of forest, there will be new coal to use in a few decades.” Where is the mistake?',
        [
          o('Than có từ sinh vật biển tí hon chứ không từ cây', 'Coal comes from tiny sea creatures, not from plants', 'Sinh vật biển tí hon chủ yếu để lại dầu mỏ. Nga nói đúng về nguồn gốc của than, con tìm chỗ khác.', 'Tiny sea creatures mostly left crude oil. Nga is right about where coal comes from, so look elsewhere.'),
          o('Than là nguồn tái tạo nên không cần trồng rừng', 'Coal is renewable, so no planting is needed', 'Nguồn tái tạo là nguồn được thiên nhiên bù lại liên tục. Con xem than có như vậy không.', 'A renewable source is refilled by nature all the time. Is coal like that?'),
          o('Cây trồng bây giờ không cất năng lượng của nắng', 'Trees planted today do not store energy from sunlight', 'Cây nào quang hợp cũng cất năng lượng của nắng. Con xem lại khoảng thời gian trong câu của Nga.', 'Every tree that photosynthesises stores energy from sunlight. Check the length of time in Nga’s sentence.'),
          o('Xác cây phải qua hàng triệu năm mới thành than', 'Buried plants need millions of years to become coal', 'Phải bị vùi sâu, nóng và nén chặt rất lâu, nên than dùng hết thì không kịp có lại.', 'They must stay deep, hot and pressed for a very long time, so used coal is not replaced in time.', true)
        ],
        'Thiên nhiên mất hàng triệu năm mới tạo ra than, còn con người dùng rất nhanh. Vì vậy than không phải nguồn tái tạo.',
        'Nature needs millions of years to make coal, while people use it very fast. That is why coal is not renewable.'),
      // q03 · vận dụng · 3 < 4 và 4 < 7; hai khoảng giữa thừa điện
      q('q03', 'real-world', 'p9-energy-sources',
        'Một xã đảo dùng điện gió và điện mặt trời, có thêm bộ pin lớn để trữ điện. Biểu đồ cho biết lượng điện làm ra và lượng cần dùng trong một ngày (giả sử). Những khoảng giờ nào xã phải lấy điện đã trữ ra dùng?',
        'An island village uses wind and solar power and has a large battery to store electricity. The chart shows how much is made and how much is needed in one day (made-up). In which hours must the village use stored electricity?',
        [
          o('Chỉ khoảng 18–24 giờ', 'Only from 18 to 24 h', 'Khoảng này đúng là thiếu điện. Con so tiếp cột đầu tiên với vạch đỏ của nó.', 'This period is short of power, true. Now compare the first bar with its red line.'),
          o('Khoảng 6–12 giờ và 12–18 giờ', 'From 6 to 12 h and 12 to 18 h', 'Ở hai khoảng này, cột cao hơn vạch đỏ. Lúc ấy xã có dư điện để nạp vào pin.', 'In these two periods the bar is above the red line. The village then has spare power to store.'),
          o('Khoảng 0–6 giờ và 18–24 giờ', 'From 0 to 6 h and 18 to 24 h', 'Lúc này không có nắng, riêng gió thì không đủ: 3 < 4 và 4 < 7.', 'There is no sun then, and wind alone is not enough: 3 < 4 and 4 < 7.', true),
          o('Cả bốn khoảng giờ trong ngày', 'All four periods of the day', 'Con cộng phần gió với phần nắng ở từng cột, rồi mới so với vạch đỏ.', 'Add the wind part and the sun part of each bar, then compare with the red line.')
        ],
        'So tổng điện gió và điện mặt trời với nhu cầu từng khoảng. Nguồn tái tạo tuỳ vào trời, nên người ta trữ điện lúc dư để dùng lúc thiếu.',
        'Compare wind plus solar with the need in each period. Renewable sources depend on the weather, so people store spare power for later.', figIsland)
    ] },
    { title: { vi: 'Phần 2 · Hydrocarbon và nhiên liệu (Chương VII)', en: 'Part 2 · Hydrocarbons and fuels (Chapter VII)' }, items: [
      // q04 · nhận biết · C₂H₅Cl là hợp chất hữu cơ có thêm Cl
      q('q04', 'connect', 'c9-organic-alkanes',
        'Trong bốn thẻ, thẻ nào ghi công thức của một dẫn xuất hydrocarbon?',
        'Which of the four cards shows a hydrocarbon derivative?',
        [
          o('Thẻ A', 'Card A', 'Chất này có carbon nhưng là một muối carbonate. Con nhớ lại nhóm này được xếp vào đâu.', 'It has carbon but it is a carbonate salt. Recall which group these belong to.'),
          o('Thẻ B', 'Card B', 'Chất này là chất hữu cơ. Con xem ngoài C và H, trong phân tử còn nguyên tố nào nữa không.', 'This is an organic substance. Is there any element besides C and H in it?'),
          o('Thẻ C', 'Card C', 'Là hợp chất hữu cơ, ngoài C và H còn có Cl.', 'It is an organic compound with Cl as well as C and H.', true),
          o('Thẻ D', 'Card D', 'Đây là một oxide của carbon. Con nhớ lại những hợp chất của carbon được xếp vào vô cơ.', 'This is an oxide of carbon. Recall which carbon compounds count as inorganic.')
        ],
        'Muối carbonate và CO thuộc loại vô cơ. Hydrocarbon chỉ gồm C và H, còn dẫn xuất của hydrocarbon có thêm nguyên tố khác như O, N, Cl.',
        'Carbonate salts and CO are inorganic. Hydrocarbons have only C and H; their derivatives also have other elements such as O, N or Cl.', figCards),
      // q05 · vận dụng · 7 C → 2 · 7 + 2 = 16 H
      q('q05', 'compute', 'c9-organic-alkanes',
        'Hình vẽ khung carbon của một alkane, mọi liên kết giữa các C đều là liên kết đơn. Công thức phân tử của alkane này là gì?',
        'The picture shows the carbon skeleton of an alkane. All the bonds between C atoms are single. What is its molecular formula?',
        [
          o('C₇H₁₆', 'C₇H₁₆', 'Đếm cả C ở nhánh được 7 C. Số H là 2 · 7 + 2 = 16.', 'Counting the branch, there are 7 C atoms. The H atoms: 2 · 7 + 2 = 16.', true),
          o('C₆H₁₄', 'C₆H₁₄', 'Công thức này đúng cho mạch chính. Con xem còn nguyên tử C nào nằm ngoài hàng ngang không.', 'This fits the main row only. Is there a C atom outside that row?'),
          o('C₇H₁₄', 'C₇H₁₄', 'Số C hợp lí. Số H này theo kiểu của alkene, con dùng lại công thức chung của alkane.', 'The C count is fine. This H count follows the alkene pattern; use the alkane one.'),
          o('C₇H₁₈', 'C₇H₁₈', 'Số H này tính thừa cho chỗ có nhánh. Mỗi C chỉ có bốn liên kết, con đếm lại H ở C mang nhánh.', 'This adds extra H at the branch. Each C has only four bonds; count again at the branching C.')
        ],
        'Mạch có nhánh hay không nhánh thì alkane vẫn theo công thức CₙH₂ₙ₊₂. Con đếm đủ mọi C rồi mới tính H.',
        'With or without a branch, an alkane follows CₙH₂ₙ₊₂. Count every C first, then work out H.', figSkeleton),
      // q06 · vận dụng · 14n = 70, n = 5
      q('q06', 'compute', 'c9-alkenes',
        'Một alkene có khối lượng phân tử 70 amu (cho C = 12, H = 1). Công thức phân tử của alkene ấy là gì?',
        'An alkene has a molecular mass of 70 amu (C = 12, H = 1). What is its molecular formula?',
        [
          o('C₄H₈', 'C₄H₈', 'Chất này đúng là có dạng của alkene. Con cộng lại khối lượng xem đã tới 70 amu chưa.', 'It does have the alkene form. Add up its mass: does it reach 70 amu?'),
          o('C₅H₁₀', 'C₅H₁₀', 'Alkene CₙH₂ₙ nặng 14n amu, 70 : 14 = 5.', 'An alkene CₙH₂ₙ has a mass of 14n amu, and 70 : 14 = 5.', true),
          o('C₅H₁₂', 'C₅H₁₂', 'Chất này theo công thức chung của alkane, nặng 72 amu. Con xem lại alkene có bao nhiêu H so với C.', 'This follows the alkane formula and has a mass of 72 amu. How does H compare with C in an alkene?'),
          o('C₄H₆O', 'C₄H₆O', 'Chất này cũng nặng 70 amu nhưng có O. Con nhớ lại alkene gồm những nguyên tố nào.', 'This also has a mass of 70 amu, but it contains O. Which elements are in an alkene?')
        ],
        'Alkene có công thức chung CₙH₂ₙ nên khối lượng phân tử là 12n + 2n = 14n. Từ khối lượng, con tìm được n.',
        'Alkenes have the formula CₙH₂ₙ, so the molecular mass is 12n + 2n = 14n. From the mass you can find n.'),
      // q07 · vận dụng · 0,2 mol Br₂ ↔ 0,2 mol C₂H₄; 0,5 − 0,2 = 0,3 mol C₂H₆
      q('q07', 'compute', 'c9-alkenes',
        'Trong phòng thí nghiệm, cô dẫn 0,5 mol hỗn hợp ethane và ethylene đi chậm qua bình có dư bromine. Có 0,2 mol Br₂ đã phản ứng. Hỗn hợp ban đầu có bao nhiêu mol ethane?',
        'In the lab, a teacher slowly passes 0.5 mol of a mixture of ethane and ethylene through excess bromine. 0.2 mol of Br₂ reacts. How many moles of ethane were in the mixture?',
        [
          o('0,2 mol', '0.2 mol', 'Đây là lượng khí đã phản ứng với bromine. Con xem khí nào có nối đôi để phản ứng.', 'This is the gas that reacted with bromine. Which gas has the double bond needed to react?'),
          o('0,7 mol', '0.7 mol', 'Số này lớn hơn cả lượng hỗn hợp. Con xem lại nên cộng hay trừ.', 'This is more than the whole mixture. Should you add or subtract?'),
          o('0,1 mol', '0.1 mol', 'Cách này cho một phân tử Br₂ gặp hai phân tử khí. Con viết phương trình rồi xem lại tỉ lệ.', 'This lets one Br₂ molecule react with two gas molecules. Write the equation and check the ratio.'),
          o('0,3 mol', '0.3 mol', 'Ethylene phản ứng 0,2 mol, phần còn lại là ethane: 0,5 − 0,2 = 0,3.', 'Ethylene takes 0.2 mol; the rest is ethane: 0.5 − 0.2 = 0.3.', true)
        ],
        'C₂H₄ + Br₂ → C₂H₄Br₂, tỉ lệ 1 : 1. Ethane chỉ có liên kết đơn nên đi qua bình mà không phản ứng.',
        'C₂H₄ + Br₂ → C₂H₄Br₂, a 1 : 1 ratio. Ethane has only single bonds, so it passes through without reacting.'),
      // q08 · thông hiểu · khay 100 °C: chất sôi dưới 100 °C vẫn là hơi
      q('q08', 'explain', 'c9-fuels',
        'Trong tháp chưng cất, một khay đang ở 100 °C. Hơi của bốn chất trong biểu đồ cùng bay tới khay này. Những chất nào vẫn là hơi và bay tiếp lên cao?',
        'In a distillation tower, one tray is at 100 °C. Vapours of the four substances in the chart reach this tray. Which ones stay as vapour and rise higher?',
        [
          o('C₅H₁₂ và C₆H₁₄', 'C₅H₁₂ and C₆H₁₄', 'Hai chất này sôi dưới 100 °C nên ở khay này chưa hoá lỏng.', 'Both boil below 100 °C, so they do not turn liquid at this tray.', true),
          o('C₈H₁₈ và C₁₀H₂₂', 'C₈H₁₈ and C₁₀H₂₂', 'Hai chất này sôi trên 100 °C. Khay nguội hơn nhiệt độ sôi thì hơi của chúng ra sao?', 'Both boil above 100 °C. What happens to their vapour on a tray cooler than their boiling point?'),
          o('Chỉ C₅H₁₂', 'Only C₅H₁₂', 'Chất nhẹ nhất đúng là còn bay lên. Con so tiếp nhiệt độ sôi của chất thứ hai với 100 °C.', 'The lightest one does keep rising. Now compare the second boiling point with 100 °C.'),
          o('Cả bốn chất', 'All four', 'Nếu vậy thì khay không giữ lại được chất nào. Con so từng nhiệt độ sôi với nhiệt độ của khay.', 'Then the tray would collect nothing. Compare each boiling point with the tray temperature.')
        ],
        'Hơi chỉ hoá lỏng ở khay nguội hơn nhiệt độ sôi của nó. Phân tử ngắn sôi ở nhiệt độ thấp nên lên gần đỉnh tháp mới hoá lỏng.',
        'A vapour turns liquid only on a tray cooler than its boiling point. Short molecules boil at low temperatures, so they turn liquid near the top.', figBoiling),
      // q09 · vận dụng · 2 400 : 0,4 : 50 = 120; 2 400 : 0,6 : 50 = 80; bớt 40 g
      q('q09', 'real-world', 'c9-fuels',
        'Để nấu một nồi cháo cần 2 400 kJ nhiệt vào nồi. Giả sử 1 g gas cháy toả 50 kJ. Lửa trùm ra ngoài thì 40% nhiệt vào được nồi. Vặn lửa vừa đáy nồi thì được 60%. Vặn lửa vừa đáy giúp bớt bao nhiêu gam gas?',
        'A pot of porridge needs 2 400 kJ of heat. Suppose burning 1 g of gas gives 50 kJ. When the flame spreads past the pot, 40% of the heat gets in. When the flame just covers the base, 60% does. How many grams of gas does the smaller flame save?',
        [
          o('80 g', '80 g', 'Đây là lượng gas cần khi lửa vừa đáy. Đề hỏi phần bớt được so với lửa trùm ra ngoài.', 'This is the gas needed with the smaller flame. The question asks how much is saved.'),
          o('40 g', '40 g', 'Lửa to tốn 2 400 : 0,4 : 50 = 120 g, lửa vừa tốn 2 400 : 0,6 : 50 = 80 g.', 'The big flame uses 2 400 : 0.4 : 50 = 120 g, the smaller one 2 400 : 0.6 : 50 = 80 g.', true),
          o('120 g', '120 g', 'Đây là lượng gas cần khi lửa trùm ra ngoài. Con tính thêm lượng gas khi lửa vừa đáy.', 'This is the gas needed when the flame spreads out. Work out the smaller flame too.'),
          o('9,6 g', '9.6 g', 'Cách này lấy 20% của 2 400 kJ. Mỗi lần đun toả nhiệt nhiều hơn 2 400 kJ, con tính nhiệt toả ra của từng lần.', 'This takes 20% of 2 400 kJ. Each flame gives out more than 2 400 kJ; find the heat released each time.')
        ],
        'Nhiệt vào nồi chỉ là một phần của nhiệt toả ra, nên lấy 2 400 kJ chia cho phần trăm có ích. Dùng nhiên liệu hiệu quả là được cùng nồi cháo mà tốn ít gas hơn.',
        'The heat in the pot is only a part of the heat released, so divide 2 400 kJ by the useful percentage. Efficient use means the same porridge with less gas.')
    ] },
    { title: { vi: 'Phần 3 · Ethylic alcohol và acetic acid (Chương VIII)', en: 'Part 3 · Ethanol and acetic acid (Chapter VIII)' }, items: [
      // q10 · vận dụng · 200 · 50 : 100 = 100 mL; 100 · 0,789 = 78,9 g
      q('q10', 'compute', 'c9-ethanol',
        'Một lọ dung môi ghi: 200 mL, ethylic alcohol 50°. Khối lượng riêng của ethylic alcohol nguyên chất là 0,789 g/mL. Trong lọ có bao nhiêu gam ethylic alcohol?',
        'A solvent bottle says: 200 mL, ethanol 50°. Pure ethanol has a density of 0.789 g/mL. How many grams of ethanol are in the bottle?',
        [
          o('157,8 g', '157.8 g', 'Cách này coi cả 200 mL là cồn nguyên chất. Con dùng độ cồn để tìm phần cồn trước.', 'This treats all 200 mL as pure ethanol. Use the 50° to find the ethanol part first.'),
          o('39,45 g', '39.45 g', 'Cách này chỉ tính phần cồn trong 100 mL dung dịch. Con xem lại thể tích của cả lọ.', 'This counts the ethanol in 100 mL of solution only. Check the volume of the whole bottle.'),
          o('100 g', '100 g', 'Số 100 là thể tích cồn tính bằng mL. Con đổi tiếp ra gam bằng khối lượng riêng.', 'The 100 is the ethanol volume in mL. Use the density to turn it into grams.'),
          o('78,9 g', '78.9 g', 'Có 200 · 50 : 100 = 100 mL cồn, nặng 100 · 0,789 = 78,9 g.', 'There are 200 · 50 : 100 = 100 mL of ethanol, with a mass of 100 · 0.789 = 78.9 g.', true)
        ],
        'Độ cồn cho biết số mL ethylic alcohol trong 100 mL dung dịch. Có thể tích cồn rồi mới nhân với khối lượng riêng.',
        'The degree tells how many mL of ethanol are in 100 mL of solution. Find the ethanol volume, then multiply by the density.'),
      // q11 · đời sống · lên men sinh CO₂
      q('q11', 'real-world', 'c9-ethanol',
        'Thợ làm bánh mì trộn nấm men vào bột rồi ủ ấm. Trong bột có sẵn một ít glucose. Sau một giờ, khối bột nở phồng lên, bên trong đầy lỗ khí. Khí ấy chủ yếu là khí gì, từ đâu ra?',
        'A baker mixes yeast into dough and keeps it warm. The dough holds a little glucose. After an hour it has puffed up and is full of gas holes. What is this gas mainly, and where does it come from?',
        [
          o('CO₂, do nấm men biến glucose thành cồn và khí', 'CO₂, made as yeast turns glucose into ethanol and gas', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Khí bị giữ lại trong bột dẻo nên bột nở.', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. The stretchy dough traps the gas, so it swells.', true),
          o('O₂, do nấm men quang hợp khi được ủ ấm', 'O₂, made as yeast photosynthesises in the warm', 'Nấm men không có lục lạp để quang hợp. Con nhớ lại nấm men làm gì với glucose.', 'Yeast has no chloroplasts to photosynthesise. Recall what yeast does with glucose.'),
          o('H₂, do glucose gặp nước trong bột', 'H₂, made as glucose meets water in the dough', 'Glucose chỉ tan trong nước chứ không cho ra khí. Con xem vai trò của nấm men.', 'Glucose just dissolves in water and gives no gas. Think about what the yeast does.'),
          o('Hơi nước, do bột sôi lên khi được ủ ấm', 'Steam, made as the dough boils in the warm', 'Ủ ấm còn xa mới tới nhiệt độ sôi của nước. Con tìm một phản ứng sinh ra khí.', 'Keeping it warm is far below the boiling point of water. Look for a reaction that gives a gas.')
        ],
        'Đây là phản ứng lên men mà nhà máy cũng dùng để làm ethylic alcohol. Khi nướng, phần lớn cồn và khí bay ra ngoài.',
        'It is the same fermentation that factories use to make ethanol. In the oven, most of the ethanol and gas escape.'),
      // q12 · thông hiểu · Fe cho H₂, Na₂CO₃ cho CO₂; Ag không phản ứng; MgO cho muối và nước
      q('q12', 'explain', 'c9-acetic-acid',
        'Cô cho bốn chất vào bốn ống cùng đựng dung dịch acetic acid. Những ống nào có khí bay ra?',
        'A teacher puts four substances into four tubes of acetic acid solution. Which tubes give off a gas?',
        [
          o('Ống 1 và ống 2', 'Tubes 1 and 2', 'Hai ống này đều có kim loại. Con xem trong dãy hoạt động, kim loại nào đứng trước hydrogen.', 'Both hold metals. In the reactivity series, which metal comes before hydrogen?'),
          o('Ống 3 và ống 4', 'Tubes 3 and 4', 'Oxide kim loại gặp acid tạo ra muối và một chất nữa. Con nhớ lại chất ấy có phải khí không.', 'A metal oxide and an acid make a salt and one more substance. Is that substance a gas?'),
          o('Ống 1 và ống 4', 'Tubes 1 and 4', 'Fe đẩy H₂ ra khỏi acid, còn Na₂CO₃ cho khí CO₂.', 'Fe pushes H₂ out of the acid, and Na₂CO₃ gives CO₂.', true),
          o('Chỉ ống 4', 'Only tube 4', 'Muối carbonate đúng là cho khí CO₂. Con xét thêm hai ống có kim loại.', 'The carbonate does give CO₂. Now check the two tubes with metals.')
        ],
        'Acetic acid có đủ tính chất của một acid. Kim loại trước H cho H₂, muối carbonate cho CO₂, oxide kim loại chỉ cho muối và nước, bạc thì không phản ứng.',
        'Acetic acid behaves like other acids. Metals before H give H₂, carbonates give CO₂, metal oxides give only salt and water, and silver does not react.', figTubes),
      // q13 · đời sống · giấm phản ứng với kim loại trước H và với đá vôi
      q('q13', 'real-world', 'c9-acetic-acid',
        'Nhà Hương làm củ kiệu ngâm giấm, để trong bếp cả tháng. Nên đựng kiệu trong thứ nào?',
        'Huong’s family pickles shallots in vinegar and keeps them for a month. Which container should they use?',
        [
          o('Xô thép không tráng men', 'A bare steel bucket', 'Thép chủ yếu là sắt. Con nhớ lại sắt đứng ở đâu so với hydrogen trong dãy hoạt động.', 'Steel is mostly iron. Where does iron stand next to hydrogen in the reactivity series?'),
          o('Hũ thuỷ tinh có nắp', 'A glass jar with a lid', 'Giấm hầu như không tác dụng với thuỷ tinh nên hũ không bị ăn mòn.', 'Vinegar hardly acts on glass, so the jar is not eaten away.', true),
          o('Nồi nhôm có nắp đậy kín', 'An aluminium pot with a tight lid', 'Nắp kín không ngăn được giấm ở trong nồi. Con xem nhôm có phản ứng với acid không.', 'A tight lid does not keep the vinegar off the pot. Does aluminium react with acids?'),
          o('Chậu tạc bằng đá vôi', 'A bowl carved from limestone', 'Đá vôi là CaCO₃. Con nhớ lại acid gặp muối carbonate thì có hiện tượng gì.', 'Limestone is CaCO₃. What happens when an acid meets a carbonate?')
        ],
        'Giấm loãng vẫn là một acid. Để lâu, nó ăn mòn sắt, nhôm, đá vôi, vừa hỏng đồ đựng vừa làm muối kim loại lẫn vào món ăn.',
        'Weak vinegar is still an acid. Over time it eats into iron, aluminium and limestone, spoiling the container and putting metal salts into the food.')
    ] },
    { title: { vi: 'Phần 4 · Lipid, carbohydrate, protein và polymer (Chương IX)', en: 'Part 4 · Lipids, carbohydrates, proteins and polymers (Chapter IX)' }, items: [
      // q14 · vận dụng · 12 · 9 = 108; 20 · 4 = 80; hơn 28
      q('q14', 'compute', 'c9-lipid-sugars',
        'Hình là một phần nhãn của gói bánh (giả sử). Mỗi gam chất béo cho khoảng 9 kcal, mỗi gam đường cho khoảng 4 kcal. Phần nào cho nhiều năng lượng hơn, và hơn bao nhiêu?',
        'The picture shows part of a biscuit label (made-up). Each gram of fat gives about 9 kcal, each gram of sugar about 4 kcal. Which part gives more energy, and by how much?',
        [
          o('Đường, hơn 32 kcal', 'Sugar, by 32 kcal', 'Cách này nhân cả hai phần với 4. Con xem lại 1 g chất béo cho bao nhiêu năng lượng.', 'This multiplies both parts by 4. Check how much energy 1 g of fat gives.'),
          o('Đường, hơn 72 kcal', 'Sugar, by 72 kcal', 'Cách này nhân cả hai phần với 9. Con dùng đúng số kcal cho từng chất.', 'This multiplies both parts by 9. Use the right number of kcal for each substance.'),
          o('Chất béo, hơn 5 kcal', 'Fat, by 5 kcal', 'Đây mới là phần hơn của 1 g so với 1 g. Con nhân thêm với khối lượng của từng chất.', 'This only compares 1 g with 1 g. Multiply by the mass of each substance.'),
          o('Chất béo, hơn 28 kcal', 'Fat, by 28 kcal', 'Chất béo: 12 · 9 = 108 kcal. Đường: 20 · 4 = 80 kcal.', 'Fat: 12 · 9 = 108 kcal. Sugar: 20 · 4 = 80 kcal.', true)
        ],
        'Chất béo nhẹ hơn trong gói bánh mà vẫn cho nhiều năng lượng hơn. Vì vậy khi đọc nhãn, con xem cả chất béo chứ không chỉ xem đường.',
        'There is less fat by mass, yet it gives more energy. So when you read a label, look at the fat as well as the sugar.', figLabel),
      // q15 · vận dụng · 68,4 : 342 = 0,2 mol; 0,2 · 180 = 36 g
      q('q15', 'compute', 'c9-lipid-sugars',
        'Thuỷ phân hết 68,4 g saccharose: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose). Khối lượng mol của saccharose là 342 g/mol, của glucose là 180 g/mol. Thu được bao nhiêu gam glucose?',
        '68.4 g of sucrose is fully hydrolysed: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose). The molar mass of sucrose is 342 g/mol and of glucose 180 g/mol. How many grams of glucose form?',
        [
          o('36 g', '36 g', 'Có 68,4 : 342 = 0,2 mol saccharose, cho 0,2 mol glucose, nặng 0,2 · 180 = 36 g.', 'There are 68.4 : 342 = 0.2 mol of sucrose, giving 0.2 mol of glucose: 0.2 · 180 = 36 g.', true),
          o('72 g', '72 g', 'Số này gộp cả hai loại đường tạo thành. Con xem đề hỏi riêng đường nào.', 'This adds up both sugars that form. Which one does the question ask about?'),
          o('34,2 g', '34.2 g', 'Cách này chia đôi khối lượng saccharose, quên mất phần nước tham gia phản ứng. Con tính theo số mol.', 'This halves the mass of sucrose and forgets the water that takes part. Work with moles.'),
          o('68,4 g', '68.4 g', 'Khối lượng saccharose không đổi hết thành glucose. Con xem phương trình có mấy chất tạo thành.', 'The sucrose does not all turn into glucose. How many products are in the equation?')
        ],
        'Mỗi phân tử saccharose cho một glucose và một fructose. Con đổi ra mol, dùng tỉ lệ 1 : 1 rồi đổi lại ra gam.',
        'Each sucrose molecule gives one glucose and one fructose. Turn grams into moles, use the 1 : 1 ratio, then turn back into grams.'),
      // q16 · thông hiểu · iodine nhận tinh bột, tính tan nhận glucose, còn lại cellulose
      q('q16', 'explain', 'c9-starch-protein',
        'Ba lọ bột trắng là tinh bột, glucose và cellulose nhưng bị mất nhãn. Cô thử từng lọ rồi ghi vào bảng. X, Y, Z lần lượt là gì?',
        'Three jars of white powder hold starch, glucose and cellulose, but the labels are lost. A teacher tests each jar and fills in the table. What are X, Y and Z in order?',
        [
          o('Cellulose, glucose, tinh bột', 'Cellulose, glucose, starch', 'Lọ Y hợp lí rồi. Con xem chất nào có vòng xoắn cho iodine chui vào.', 'Jar Y makes sense. Which substance has coils that iodine can slip into?'),
          o('Glucose, tinh bột, cellulose', 'Glucose, starch, cellulose', 'Lọ Z hợp lí rồi. Con xem trong ba chất, chất nào tan tốt trong nước lạnh.', 'Jar Z makes sense. Which of the three dissolves well in cold water?'),
          o('Tinh bột, glucose, cellulose', 'Starch, glucose, cellulose', 'X xanh tím với iodine, Y tan trong nước lạnh, Z không có cả hai dấu hiệu.', 'X turns blue-violet with iodine, Y dissolves in cold water, Z shows neither sign.', true),
          o('Tinh bột, cellulose, glucose', 'Starch, cellulose, glucose', 'Lọ X hợp lí rồi. Con so lại tính tan của hai chất còn lại.', 'Jar X makes sense. Compare again how the other two behave in water.')
        ],
        'Iodine cho màu xanh tím với tinh bột. Glucose là đường nên tan tốt trong nước, còn cellulose là sợi không tan và không lên màu xanh tím.',
        'Iodine turns blue-violet with starch. Glucose is a sugar and dissolves well, while cellulose is a fibre that neither dissolves nor turns blue-violet.', figPowders),
      // q17 · đời sống · acid làm protein đông tụ
      q('q17', 'real-world', 'c9-starch-protein',
        'Người làm đậu phụ đun sữa đậu nành rồi thêm một ít nước chua. Sữa đang lỏng thì vón thành từng mảng trắng. Chuyện gì xảy ra với protein trong sữa?',
        'A tofu maker heats soya milk and adds a little sour liquid. The smooth milk clumps into white curds. What happens to the protein in the milk?',
        [
          o('Protein bị cắt hết thành amino acid', 'It is cut up completely into amino acids', 'Các mảnh nhỏ như amino acid tan được, sữa sẽ trong chứ không vón. Con xem chuỗi protein còn nguyên không.', 'Small pieces like amino acids dissolve, so the milk would not clump. Are the chains still whole?'),
          o('Protein bung ra, rối vào nhau rồi đông tụ', 'It unfolds, tangles together and coagulates', 'Nóng và acid đều làm protein đông tụ, còn các liên kết peptide vẫn nguyên.', 'Heat and acid both make protein coagulate, while the peptide bonds stay whole.', true),
          o('Protein biến thành tinh bột nên có màu trắng', 'It turns into starch, so it looks white', 'Tinh bột ghép từ glucose, protein ghép từ amino acid. Con xem hai chất này có đổi sang nhau được ở đây không.', 'Starch is built from glucose, protein from amino acids. Could one simply become the other here?'),
          o('Protein bay hơi, để lại phần xơ của đậu', 'It evaporates and leaves the bean fibre', 'Phân tử protein rất lớn nên không bay hơi. Con nhớ lại lòng trắng trứng khi bị đun nóng.', 'Protein molecules are huge and do not evaporate. Remember what heating does to egg white.')
        ],
        'Đậu phụ chính là protein của đậu nành đã đông tụ. Chất đạm vẫn còn, chỉ đổi từ lỏng sang đông.',
        'Tofu is soya protein that has coagulated. The protein is still there; it has only gone from liquid to solid.'),
      // q18 · thông hiểu · mắt xích –CF₂–CF₂– từ CF₂=CF₂
      q('q18', 'connect', 'c9-polymers',
        'Hình vẽ một đoạn mạch của loại nhựa dùng làm lớp chống dính. Polymer này do một loại monomer có nối đôi trùng hợp thành. Monomer ấy là chất nào?',
        'The picture shows a piece of the chain of a plastic used for non-stick coatings. It forms when a monomer with a double bond polymerises. Which monomer is it?',
        [
          o('CF₂=CF₂', 'CF₂=CF₂', 'Mắt xích là –CF₂–CF₂–. Trong monomer, hai C ấy nối đôi với nhau.', 'The repeating unit is –CF₂–CF₂–. In the monomer those two C atoms share a double bond.', true),
          o('CF₃–CF₃', 'CF₃–CF₃', 'Chất này chỉ có liên kết đơn. Con xem phân tử lấy đâu ra chỗ để nối thêm.', 'This one has only single bonds. Where could it link to the next molecule?'),
          o('CHF=CHF', 'CHF=CHF', 'Nối đôi thì có rồi. Con đếm lại số F gắn vào mỗi C ở trong hình.', 'The double bond is there. Count again how many F atoms each C holds in the picture.'),
          o('CF₂=CF–CF₃', 'CF₂=CF–CF₃', 'Chất này sẽ cho mạch có nhánh CF₃ treo bên cạnh. Con tìm xem trong hình có nhánh nào không.', 'This would give a chain with CF₃ hanging at the side. Is there any branch in the picture?')
        ],
        'Muốn tìm monomer, con khoanh mắt xích hai C lặp lại rồi đổi liên kết đơn giữa hai C ấy thành nối đôi.',
        'To find the monomer, mark the repeating pair of C atoms, then turn the single bond between them into a double bond.', figChain),
      // q19 · đời sống · cao su tránh nắng gắt, xăng dầu, nóng quá
      q('q19', 'real-world', 'c9-polymers',
        'Bố có đôi ủng cao su để đi làm vườn. Rửa sạch rồi, nên cất ủng ở đâu để dùng được lâu?',
        'Dad has rubber boots for gardening. After washing them, where should he keep them so they last?',
        [
          o('Trên mái hiên có nắng cả ngày', 'On a porch roof in the sun all day', 'Nắng làm ủng nhanh khô thật, nhưng nắng gắt lâu ngày thì cao su ra sao?', 'The sun does dry them fast, but what do many days of strong sun do to rubber?'),
          o('Trong thùng đựng giẻ thấm dầu máy', 'In a box of rags soaked in engine oil', 'Cao su gặp xăng dầu thì dễ hỏng. Con tìm chỗ không có những chất này.', 'Petrol and oil damage rubber. Look for a place without them.'),
          o('Sát bên lò sưởi đang bật nóng', 'Right beside a heater that is on', 'Nóng quá làm cao su nhanh hỏng. Con tìm chỗ có nhiệt độ vừa phải.', 'Too much heat ruins rubber quickly. Look for a place with a mild temperature.'),
          o('Trên kệ gỗ trong kho mát, khô ráo', 'On a wooden shelf in a cool, dry store', 'Chỗ này tránh được nắng gắt, xăng dầu và nóng quá.', 'This keeps them away from strong sun, oil and too much heat.', true)
        ],
        'Cao su nên tránh nắng gắt, xăng dầu, nơi nóng quá hoặc lạnh quá. Dùng được lâu cũng là một cách bớt rác.',
        'Keep rubber away from strong sun, petrol, oil and great heat or cold. Making things last also means less waste.')
    ] },
    { title: { vi: 'Phần 5 · Từ gene đến protein (Chương XI)', en: 'Part 5 · From gene to protein (Chapter XI)' }, items: [
      // q20 · vận dụng · 680 : 34 = 20 vòng; 20 · 10 = 200 cặp; 400 nucleotide
      q('q20', 'compute', 'b9-dna-gene',
        'Một đoạn DNA hai mạch dài 680 Å. Mỗi vòng xoắn dài 34 Å và có 10 cặp nucleotide. Cả hai mạch của đoạn này có bao nhiêu nucleotide?',
        'A double-stranded piece of DNA is 680 Å long. Each turn is 34 Å long and has 10 nucleotide pairs. How many nucleotides are in both strands together?',
        [
          o('200', '200', 'Đây là số cặp nucleotide. Con xem mỗi cặp gồm mấy nucleotide.', 'This is the number of pairs. How many nucleotides are in each pair?'),
          o('20', '20', 'Đây là số vòng xoắn. Con tính tiếp số cặp trong các vòng ấy.', 'This is the number of turns. Go on to find the pairs in those turns.'),
          o('400', '400', 'Có 680 : 34 = 20 vòng, 20 · 10 = 200 cặp, 200 · 2 = 400 nucleotide.', 'There are 680 : 34 = 20 turns, 20 · 10 = 200 pairs, 200 · 2 = 400 nucleotides.', true),
          o('6 800', '6 800', 'Cách này nhân chiều dài với 10. Con tìm số vòng xoắn trước đã.', 'This multiplies the length by 10. Find the number of turns first.')
        ],
        'Con đi từng bước: chiều dài → số vòng → số cặp → số nucleotide. Mỗi cặp có một nucleotide ở mạch này và một ở mạch kia.',
        'Go step by step: length → turns → pairs → nucleotides. Each pair has one nucleotide on each strand.'),
      // q21 · vận dụng · A–T, C–G, G–C, U–A
      q('q21', 'what-if', 'b9-dna-gene',
        'Một đoạn mRNA vừa được phiên mã có trình tự như hình. Mạch khuôn DNA đã dùng để tạo ra nó, đọc theo từng ô, là gì?',
        'A piece of mRNA has just been transcribed, as shown. Reading box by box, what was the DNA template strand?',
        [
          o('A–C–G–T–A–T', 'A–C–G–T–A–T', 'Dãy này giống mRNA, chỉ đổi U thành T. Mạch khuôn phải ghép bổ sung với mRNA.', 'This copies the mRNA with T in place of U. The template must pair with the mRNA.'),
          o('U–G–C–A–U–A', 'U–G–C–A–U–A', 'Các ô ghép đúng kiểu, nhưng mạch khuôn là DNA. Con xem DNA có chữ nào không dùng.', 'The pairing idea is right, but the template is DNA. Which letter is never in DNA?'),
          o('T–G–C–T–T–T', 'T–G–C–T–T–T', 'Ba ô đầu ổn. Con xem lại U trên mRNA được ghép với chữ nào của khuôn.', 'The first three are fine. Check which template letter pairs with U on the mRNA.'),
          o('T–G–C–A–T–A', 'T–G–C–A–T–A', 'A ghép với T, C với G, G với C, còn U ghép với A của mạch khuôn.', 'A pairs with T, C with G, G with C, and U pairs with A on the template.', true)
        ],
        'mRNA và mạch khuôn bổ sung cho nhau nên từ mRNA con suy ngược được mạch khuôn. Mạch khuôn là DNA nên có T, không có U.',
        'The mRNA and the template are complementary, so you can work back from one to the other. The template is DNA, so it has T, not U.', figCopy),
      // q22 · vận dụng · AUG|AAA|GUU|GGC|UAA
      q('q22', 'compute', 'b9-translation-mutation',
        'Ribosome dịch mã đoạn mRNA trong hình, bắt đầu từ chữ đầu tiên. Con dùng bảng codon kèm theo. Chuỗi amino acid tạo thành là gì?',
        'A ribosome translates the mRNA in the picture, starting from the first letter. Use the codon table. Which chain of amino acids forms?',
        [
          o('Lys – Val – Gly', 'Lys – Val – Gly', 'Cách này bỏ qua codon đầu tiên. Con tra xem AUG ngoài việc mở đầu còn ứng với gì.', 'This skips the first codon. Besides starting, what does AUG stand for?'),
          o('Met – Lys – Val – Gly', 'Met – Lys – Val – Gly', 'Các codon là AUG, AAA, GUU, GGC, rồi UAA báo dừng.', 'The codons are AUG, AAA, GUU, GGC, and then UAA says stop.', true),
          o('Met – Val – Lys – Gly', 'Met – Val – Lys – Gly', 'Đủ các amino acid nhưng lẫn thứ tự. Con tách từng ba chữ từ trái sang phải rồi tra lại.', 'All the amino acids are there but in the wrong order. Split into threes from the left and look them up again.'),
          o('Met – Lys – Val', 'Met – Lys – Val', 'Chuỗi này dừng sớm một codon. Con xem codon thứ tư có phải là codon kết thúc không.', 'This stops one codon too early. Is the fourth codon a stop codon?')
        ],
        'Ribosome đọc từng ba chữ liền nhau. AUG vừa mở đầu vừa ứng với Met, còn codon kết thúc không ứng với amino acid nào.',
        'The ribosome reads three letters at a time. AUG both starts the chain and stands for Met; a stop codon stands for no amino acid.', figCodon),
      // q23 · thông hiểu · 7 cặp thành 8 cặp, thêm A–T ở vị trí thứ năm
      q('q23', 'explain', 'b9-translation-mutation',
        'Con so đoạn gene trước và sau đột biến trong hình. Đây là dạng đột biến gene nào?',
        'Compare the piece of gene before and after the mutation. Which kind of gene mutation is this?',
        [
          o('Thêm một cặp nucleotide', 'One pair was added', 'Sau chữ G thứ nhất có thêm một cặp A–T, các cặp phía sau bị đẩy sang phải.', 'After the first G there is an extra A–T pair, and the pairs behind it move right.', true),
          o('Mất một cặp nucleotide', 'One pair was lost', 'Con đếm số cặp ở hai đoạn xem đoạn sau ngắn đi hay dài ra.', 'Count the pairs in both pieces. Did the second one get shorter or longer?'),
          o('Thay một cặp nucleotide', 'One pair was replaced', 'Thay thế thì số cặp giữ nguyên. Con đếm lại số cặp ở mỗi đoạn.', 'A replacement keeps the number of pairs the same. Count the pairs in each piece.'),
          o('Thay ba cặp nucleotide', 'Three pairs were replaced', 'Nhìn từng cột thì thấy ba chỗ khác, nhưng các cặp ấy chỉ bị dồn đi. Con đếm số cặp trước đã.', 'Column by column, three places look different, but those pairs only moved along. Count the pairs first.')
        ],
        'Số cặp tăng từ 7 lên 8 nên đây không thể là thay thế. Với dạng này, khung đọc phía sau thường bị lệch.',
        'The number of pairs goes from 7 to 8, so it cannot be a replacement. With this kind, the reading frame behind it usually shifts.', figMutation),
      // q24 · vận dụng · (120 + 1) · 3 = 363
      q('q24', 'compute', 'b9-translation-mutation',
        'Một chuỗi polypeptide vừa dịch mã xong có 120 amino acid, tính cả Met mở đầu. Tính từ codon mở đầu tới hết codon kết thúc, đoạn mRNA có bao nhiêu nucleotide?',
        'A chain that has just been translated has 120 amino acids, counting the first Met. From the start codon to the end of the stop codon, how many nucleotides are in the mRNA?',
        [
          o('360', '360', 'Số này đủ cho 120 amino acid. Con xem còn codon nào không ứng với amino acid mà vẫn nằm trong đoạn này.', 'This covers the 120 amino acids. Is there a codon in this stretch that stands for no amino acid?'),
          o('121', '121', 'Đây là số codon. Con đổi tiếp ra số nucleotide.', 'This is the number of codons. Now turn it into nucleotides.'),
          o('363', '363', 'Cần 120 codon cho amino acid và 1 codon kết thúc: 121 · 3 = 363.', 'It takes 120 codons for the amino acids and 1 stop codon: 121 · 3 = 363.', true),
          o('366', '366', 'Cách này tính riêng một codon cho mở đầu. Con nhớ lại AUG có ứng với amino acid nào không.', 'This adds a separate codon for the start. Does AUG stand for an amino acid?')
        ],
        'Mỗi amino acid cần một codon ba nucleotide. Codon kết thúc không cho amino acid nhưng vẫn là một phần của đoạn mRNA ấy.',
        'Each amino acid needs one codon of three nucleotides. The stop codon adds no amino acid but is still part of that stretch of mRNA.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · Chương VII, VIII · 4,6 : 46 = 0,1 mol; 0,1 · 88 = 8,8 g
    { id: 'tl1', points: 1, review: 'c9-acetic-acid',
      prompt: { vi: '**Bài 1** (1 điểm). Hình là sơ đồ các phản ứng từ ethylene tới ethyl acetate, một chất dùng làm dung môi.\na) Viết phương trình của phản ứng (1), ghi điều kiện. Đây là loại phản ứng nào của ethylene?\nb) Viết phương trình của phản ứng (2). Vì sao thùng làm giấm phải thoáng khí?\nc) Viết phương trình của phản ứng (3), ghi điều kiện. Dấu ⇌ cho biết điều gì?\nd) Trong phản ứng (3), giả sử có 4,6 g ethylic alcohol đã chuyển thành ester. Tính khối lượng ethyl acetate tạo thành (C = 12, H = 1, O = 16).',
        en: '**Problem 1** (1 point). The picture shows the reactions that lead from ethylene to ethyl acetate, a solvent.\na) Write the equation for reaction (1) with its conditions. What type of reaction of ethylene is it?\nb) Write the equation for reaction (2). Why must a vinegar vat be airy?\nc) Write the equation for reaction (3) with its conditions. What does the sign ⇌ tell us?\nd) In reaction (3), suppose 4.6 g of ethanol has turned into ester. Find the mass of ethyl acetate formed (C = 12, H = 1, O = 16).' },
      solution: { vi: '• a) C₂H₄ + H₂O → C₂H₅OH, cần đun nóng và có acid. Đây là phản ứng cộng: nối đôi mở ra, một C nhận H, C kia nhận OH (0,25 điểm)\n• b) C₂H₅OH + O₂ → CH₃COOH + H₂O, nhờ men giấm. Vi khuẩn giấm cần O₂ của không khí nên thùng phải thoáng (0,25 điểm)\n• c) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, cần H₂SO₄ đặc và đun nóng. Dấu ⇌ cho biết phản ứng thuận nghịch: ester và nước cũng quay lại thành acid và alcohol (0,25 điểm)\n• d) Số mol C₂H₅OH là 4,6 : 46 = 0,1 mol. Tạo thành 0,1 mol CH₃COOC₂H₅, nặng 0,1 · 88 = 8,8 g (0,25 điểm)\n• An toàn: các phản ứng này chỉ làm ở nhà máy hoặc phòng thí nghiệm có thầy cô.\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay phương trình đúng mà thiếu điều kiện, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) C₂H₄ + H₂O → C₂H₅OH, with heat and an acid. It is an addition reaction: the double bond opens, one C takes H and the other takes OH (0.25 pts)\n• b) C₂H₅OH + O₂ → CH₃COOH + H₂O, thanks to vinegar bacteria. They need O₂ from the air, so the vat must be airy (0.25 pts)\n• c) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, with concentrated H₂SO₄ and heat. The sign ⇌ means the reaction is reversible: ester and water also turn back into acid and alcohol (0.25 pts)\n• d) Moles of C₂H₅OH: 4.6 : 46 = 0.1 mol. So 0.1 mol of CH₃COOC₂H₅ forms, with a mass of 0.1 · 88 = 8.8 g (0.25 pts)\n• Safety: these reactions are only for factories or a school lab with a teacher.\n• Mark yourself: all four parts right is **All right**; two or three parts, or right equations without conditions, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figRoute },
    // tl2 · Chương XI · TAC CTT GGA ATT → AUG GAA CCU UAA → Met – Glu – Pro; CTT → CTG: GAA → GAC, Glu → Asp
    { id: 'tl2', points: 1, review: 'b9-translation-mutation',
      prompt: { vi: '**Bài 2** (1 điểm). Hình cho mạch khuôn của một gene rất ngắn (giả sử), đọc từ trái sang phải, và một bảng codon nhỏ.\na) Viết trình tự mRNA được phiên mã từ mạch khuôn này.\nb) Viết chuỗi amino acid do mRNA ấy quy định.\nc) Một đột biến đổi bộ ba thứ hai của mạch khuôn từ CTT thành CTG. Đây là dạng đột biến gene nào? Codon và amino acid tương ứng thay đổi ra sao?\nd) Bạn Phúc nói: “Đã đột biến gene thì cơ thể luôn bị hại.” Con nhận xét câu này. Kể một việc nên làm để giảm nguy cơ đột biến ở tế bào da.',
        en: '**Problem 2** (1 point). The picture shows the template strand of a very short gene (made-up), read from left to right, and a small codon table.\na) Write the mRNA transcribed from this template.\nb) Write the chain of amino acids that this mRNA codes for.\nc) A mutation changes the second triplet of the template from CTT to CTG. Which kind of gene mutation is it? How do the codon and its amino acid change?\nd) Phuc says: “A gene mutation always harms the body.” What do you think of this? Name one thing to do to lower the risk of mutations in skin cells.' },
      solution: { vi: '• a) Ghép A với U, T với A, G với C, C với G. mRNA là AUG GAA CCU UAA (0,25 điểm)\n• b) Chuỗi là Met – Glu – Pro. UAA là codon kết thúc, không ứng với amino acid (0,25 điểm)\n• c) Đây là thay thế một cặp nucleotide. Codon GAA thành GAC, amino acid Glu thành Asp, các amino acid khác giữ nguyên (0,25 điểm)\n• d) Phúc chưa đúng: nhiều đột biến trung tính, một số có hại, một ít có lợi như ở vài giống lúa chịu mặn. Để bảo vệ da, con tránh nắng gắt từ 10 giờ đến 16 giờ, hoặc đội mũ rộng vành, mặc áo dài tay (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay mRNA còn viết T thay cho U, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Pair A with U, T with A, G with C and C with G. The mRNA is AUG GAA CCU UAA (0.25 pts)\n• b) The chain is Met – Glu – Pro. UAA is a stop codon and stands for no amino acid (0.25 pts)\n• c) One nucleotide pair is replaced. The codon GAA becomes GAC, the amino acid Glu becomes Asp, and the others stay the same (0.25 pts)\n• d) Phuc is not right: many mutations are neutral, some are harmful and a few help, as in some salt-tolerant rice. To protect your skin, stay out of strong sun from 10 am to 4 pm, or wear a wide hat and long sleeves (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or an mRNA that still has T in place of U, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figGene },
    // tl3 · Chương V · 5 · 70% = 3,5 kWh; 3,5 · 30 = 105 kWh; 105 · 0,7 = 73,5 kg
    { id: 'tl3', points: 1, review: 'p9-energy-sources',
      prompt: { vi: '**Bài 3** (1 điểm). Trước đây nhà Thuỳ đun nước tắm bằng điện, mỗi ngày hết 5 kWh. Nhà mới lắp thêm máy nước nóng mặt trời. Giả sử nắng lo được 70% lượng nhiệt cần dùng, phần còn lại vẫn đun bằng điện. Mỗi kWh điện ứng với 0,7 kg CO₂ thải ra (giả sử).\na) Trong 30 ngày, nhà Thuỳ bớt dùng bao nhiêu kWh điện?\nb) Lượng CO₂ bớt thải ra trong 30 ngày ấy là bao nhiêu kilôgam?\nc) Vì sao nhà Thuỳ vẫn cần giữ bộ phận đun bằng điện?\nd) Thuỳ nói: “Điện làm từ than chẳng liên quan gì tới Mặt Trời.” Câu này sai ở đâu? Nêu thêm một cách dùng nước nóng tiết kiệm.',
        en: '**Problem 3** (1 point). Thuy’s family used to heat bath water with electricity, 5 kWh a day. Now they have added a solar water heater. Suppose the Sun covers 70% of the heat needed and electricity covers the rest. Each kWh of electricity means 0.7 kg of CO₂ (made-up).\na) How many kWh of electricity does the family save in 30 days?\nb) How many kilograms of CO₂ are avoided in those 30 days?\nc) Why should the family still keep the electric heating part?\nd) Thuy says: “Electricity from coal has nothing to do with the Sun.” Where is the mistake? Add one way to use hot water without waste.' },
      solution: { vi: '• a) Mỗi ngày bớt 5 · 70% = 3,5 kWh. Trong 30 ngày bớt 3,5 · 30 = 105 kWh (0,25 điểm)\n• b) CO₂ bớt thải: 105 · 0,7 = 73,5 kg (0,25 điểm)\n• c) Năng lượng mặt trời tuỳ vào trời. Những ngày mưa, nhiều mây thì nắng không đủ làm nóng nước, nên cần nguồn khác bù vào (0,25 điểm)\n• d) Than do cây cối thời cổ bị vùi tạo thành. Cây ấy lớn lên nhờ quang hợp, nên năng lượng của than vốn từ nắng. Ví dụ tiết kiệm: tắm nhanh hơn, khoá vòi khi xoa xà phòng (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay tính đúng mà quên đơn vị, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Each day saves 5 · 70% = 3.5 kWh. In 30 days that is 3.5 · 30 = 105 kWh (0.25 pts)\n• b) CO₂ avoided: 105 · 0.7 = 73.5 kg (0.25 pts)\n• c) Solar energy depends on the weather. On rainy or very cloudy days there is not enough sun to heat the water, so another source must fill the gap (0.25 pts)\n• d) Coal formed from ancient buried plants. Those plants grew by photosynthesis, so the energy in coal first came from sunlight. Ways to save: take shorter showers, turn the tap off while soaping (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or right numbers without units, is **Partly right**; one part or none is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'khtn9-ghk2', course: 'khtn9', grade: 9, month: 3, final: 'mid', minutes: 60,
    title: { vi: 'Ôn giữa học kỳ 2 · Khoa học tự nhiên 9', en: 'Mid-semester 2 review · Grade 9 science' },
    scope: { vi: 'Chương V, VII–IX và phần phân tử của Chương XI: Năng lượng, Hoá học hữu cơ, Từ gene đến protein', en: 'Chapters V, VII–IX and the molecular part of Chapter XI: Energy, Organic chemistry, From gene to protein' },
    intro: [{ vi: 'Đề ôn giữa học kỳ gồm 24 câu trắc nghiệm và 3 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'A mid-semester review with 24 multiple-choice questions and 3 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

/* Ôn giữa học kỳ 2 · Khoa học tự nhiên 6 (Kết nối tri thức): Chương VII Đa dạng thế giới sống, Chương VIII Lực trong đời sống.
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Đề "Ôn giữa học kỳ" (final: 'mid', month: 3). 24 câu hỏi 24 kĩ năng khác nhau; hai kĩ năng còn lại của phạm vi nằm ở
 * tự luận: khoá lưỡng phân (tl1) và ghi chép, an toàn khi đi thực địa (tl2).
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * 13 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q02, q03, q07, q09, q11, q16, q18, q19, q20, q21, tl2, tl3.
 * tests/exams-khtn6-ghk2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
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

  /* ---------- hình ---------- */
  var IT = { weight: 600, italic: true };
  var figGenus = fig(222, table([12, 148, 388], [12, 52, 91, 130, 169, 208], [
    [['Tên thường', 'Name'], ['Tên khoa học', 'Scientific name']],
    [['Bưởi', 'Pomelo'], ['Citrus maxima', 'Citrus maxima', IT]],
    [['Cà chua', 'Tomato'], ['Solanum lycopersicum', 'Solanum lycopersicum', IT]],
    [['Quýt', 'Mandarin'], ['Citrus reticulata', 'Citrus reticulata', IT]],
    [['Khoai tây', 'Potato'], ['Solanum tuberosum', 'Solanum tuberosum', IT]]
  ]), 'Bảng tên khoa học: bưởi Citrus maxima; cà chua Solanum lycopersicum; quýt Citrus reticulata; khoai tây Solanum tuberosum.',
    'Table of scientific names: pomelo Citrus maxima; tomato Solanum lycopersicum; mandarin Citrus reticulata; potato Solanum tuberosum.');

  var figKingdoms = fig(222, table([12, 84, 238, 388], [12, 52, 91, 130, 169, 208], [
    [['Dòng', 'Row'], ['Sinh vật', 'Living thing'], ['Giới', 'Kingdom']],
    ['1', ['Vi khuẩn lactic', 'Lactic bacteria'], ['Khởi sinh', 'Monera']],
    ['2', ['Trùng roi', 'Euglena'], ['Nguyên sinh', 'Protista']],
    ['3', ['Giun đất', 'Earthworm'], ['Động vật', 'Animalia']],
    ['4', ['Nấm kim châm', 'Enoki fungus'], ['Thực vật', 'Plantae']]
  ]), 'Bảng xếp giới của Thảo. Dòng 1: vi khuẩn lactic, Khởi sinh. Dòng 2: trùng roi, Nguyên sinh. Dòng 3: giun đất, Động vật. Dòng 4: nấm kim châm, Thực vật.',
    'Thao’s kingdom table. Row 1: lactic bacteria, Monera. Row 2: Euglena, Protista. Row 3: earthworm, Animalia. Row 4: enoki fungus, Plantae.');

  var figBacterium = fig(200,
    path('M300 112 C 325 92 335 138 356 116 S 380 112 386 104', AMBER, 4) + path('M300 122 C 322 146 340 122 356 146 S 378 150 386 140', AMBER, 4) +
    rect(90, 62, 214, 104, '#bbf7d0', GREEN, 'wall', 52) + rect(99, 71, 196, 86, '#f0fdf4', '#65a30d', 'membrane', 43) +
    path('M160 116 C 170 90 188 142 200 112 S 226 92 236 116 S 206 138 190 128 S 168 132 160 116', BLUE, 5, 'none', 'dna') +
    arrow(198, 40, 198, 100, RED, 'pointer') + label(198, 24, '?', '', { size: 28, color: RED }),
    'Hình vẽ một vi khuẩn hình que có thành, màng và roi. Mũi tên đỏ có dấu hỏi chỉ vào cuộn sợi màu xanh dương nằm giữa tế bào, quanh cuộn sợi không vẽ đường bao nào.',
    'A rod-shaped bacterium with a wall, a membrane and flagella. A red arrow with a question mark points to the tangled blue thread in the middle; no outline is drawn around the thread.');

  var figDiseases = fig(166, table([12, 130, 258, 388], [12, 58, 106, 154], [
    [['Bệnh', 'Disease'], ['Sống ở', 'Lives in'], ['Lây qua', 'Spread by']],
    [['Sốt rét', 'Malaria'], ['máu', 'blood'], '(1)'],
    [['Kiết lị', 'Dysentery'], ['ruột', 'gut'], '(2)']
  ]), 'Bảng hai bệnh do nguyên sinh vật. Sốt rét: trùng sống ở máu, lây qua ô (1). Kiết lị: trùng sống ở ruột, lây qua ô (2).',
    'Table of two diseases caused by protists. Malaria: lives in the blood, spread by cell (1). Dysentery: lives in the gut, spread by cell (2).');

  /* q09: 1 giờ = 48, 1 °C = 5; gốc (70, 210) ứng với 0 giờ, 20 °C */
  var figWarm = (function () {
    var box = [45, 44, 42, 41], desk = [45, 36, 31, 28];
    function X(i) { return 70 + i * 96; }
    function Y(t) { return 210 - (t - 20) * 5; }
    var s = '';
    [20, 30, 40, 50].forEach(function (t) { s += line(70, Y(t), 366, Y(t), GRID, 2, 'grid') + label(60, Y(t), String(t), '', { anchor: 'end', weight: 600 }); });
    [0, 1, 2, 3].forEach(function (i) { s += line(X(i), 210, X(i), 216, INK, 2) + label(X(i), 230, String(i * 2), '', { weight: 600 }); });
    s += label(16, 26, '°C', '', { anchor: 'start' }) + label(218, 256, 'Thời gian (giờ)', 'Time (hours)');
    function plot(v, color, cls) { return path('M' + v.map(function (t, i) { return f(X(i)) + ' ' + f(Y(t)); }).join(' L'), color, 4) + v.map(function (t, i) { return circle(X(i), Y(t), 6, color, '', cls); }).join(''); }
    s += plot(desk, AMBER, 'pt-desk') + plot(box, BLUE, 'pt-box');
    s += label(306, 86, 'Hũ 1', 'Jar 1', { color: BLUE }) + label(306, 138, 'Hũ 2', 'Jar 2', { color: AMBER });
    return fig(276, s, 'Đồ thị nhiệt độ hai hũ sữa ở 0, 2, 4, 6 giờ. Hũ 1: 45, 44, 42, 41 °C. Hũ 2: 45, 36, 31, 28 °C.',
      'Line graph of the temperature of two milk jars at 0, 2, 4, 6 hours. Jar 1: 45, 44, 42, 41 °C. Jar 2: 45, 36, 31, 28 °C.');
  })();

  var figPlantKey = (function () {
    function ask(x, y, w, vi, en) { return rect(x, y, w, 36, FILL, BLUE, 'ask', 8) + label(x + w / 2, y + 18, vi, en); }
    function end(x, y, w, vi, en) { return rect(x, y, w, 36, '#fef9c3', AMBER, 'end', 8) + label(x + w / 2, y + 18, vi, en); }
    function yes(x1, y1, x2, y2, lx, ly) { return arrow(x1, y1, x2, y2, SOFT) + label(lx, ly, 'có', 'yes', { color: GREEN }); }
    function no(x1, y1, x2, y2, lx, ly) { return arrow(x1, y1, x2, y2, SOFT) + label(lx, ly, 'không', 'no', { color: RED }); }
    return fig(276,
      ask(60, 12, 160, 'Có mạch dẫn?', 'Has vessels?') + no(90, 48, 55, 86, 32, 62) + yes(180, 48, 215, 86, 232, 62) + end(16, 86, 76, 'Ô 1', 'Box 1') +
      ask(150, 86, 130, 'Có hạt?', 'Has seeds?') + no(180, 122, 145, 160, 118, 136) + yes(250, 122, 285, 160, 302, 136) + end(106, 160, 76, 'Ô 2', 'Box 2') +
      ask(204, 160, 182, 'Hạt trong quả?', 'Seeds in fruit?') + no(240, 196, 205, 230, 176, 212) + yes(310, 196, 335, 230, 356, 212) + end(166, 230, 76, 'Ô 3', 'Box 3') +
      end(276, 230, 112, 'Hạt kín', 'Flowering'),
      'Khoá phân loại cây. Có mạch dẫn? Không: ô 1; có: hỏi tiếp có hạt không. Không có hạt: ô 2; có hạt: hỏi tiếp hạt có nằm trong quả không. Không: ô 3; có: nhóm hạt kín.',
      'A key for plants. Has vessels? No: box 1; yes: next question, has seeds? No: box 2; yes: next question, seeds inside a fruit? No: box 3; yes: flowering plants.');
  })();

  /* q16: 1 loài cá = 8 */
  var figFish = (function () {
    var v = [18, 14, 9], s = line(60, 196, 340, 196, INK, 3);
    v.forEach(function (n, i) {
      s += rect(84 + i * 88, 196 - n * 8, 56, n * 8, '#7dd3fc', BLUE, 'fish') + label(112 + i * 88, 196 - n * 8 - 16, String(n), '') +
        label(112 + i * 88, 214, 'Năm ' + (1 + i * 5), 'Year ' + (1 + i * 5), { weight: 600 });
    });
    return fig(236, s, 'Biểu đồ số loài cá trong hồ: năm 1 có 18 loài, năm 6 có 14 loài, năm 11 có 9 loài.', 'Bar chart of fish species in a lake: 18 in year 1, 14 in year 6, 9 in year 11.');
  })();

  var figBall = fig(200,
    rect(190, 20, 120, 40, '#fecaca', RED, 'magnet', 4) + label(250, 40, 'nam châm', 'magnet') +
    line(40, 150, 176, 150, SOFT, 3, 'before', true) + path('M176 150 C 250 150 300 134 338 96', SOFT, 3, 'none', 'after', true) +
    circle(40, 150, 11, '#94a3b8', INK, 'ball') + circle(176, 150, 11, '#94a3b8', INK, 'ball') + circle(338, 96, 11, '#94a3b8', INK, 'ball') +
    label(40, 180, 'bi sắt', 'ball', { weight: 600 }),
    'Nhìn từ trên xuống: viên bi sắt lăn thẳng, tới gần nam châm thì đường đi cong về phía nam châm. Bi không chạm nam châm.',
    'Seen from above: a steel ball rolls straight, then its path bends towards a magnet as it gets near. The ball never touches the magnet.');

  /* q19: cạnh ô vuông = 40, mỗi ô ứng với 15 N */
  var figArrow = (function () {
    var s = '', i;
    for (i = 0; i <= 8; i++) s += line(40 + i * 40, 20, 40 + i * 40, 180, GRID, 1.5, 'grid');
    for (i = 0; i <= 4; i++) s += line(40, 20 + i * 40, 360, 20 + i * 40, GRID, 1.5, 'grid');
    s += rect(240, 70, 80, 60, '#fde68a', AMBER, 'box', 4) + arrow(240, 100, 120, 100, RED, 'force', 5) + circle(240, 100, 5, RED, '', 'at');
    s += line(40, 200, 80, 200, BLUE, 4, 'unit') + line(40, 194, 40, 206, BLUE, 3) + line(80, 194, 80, 206, BLUE, 3) + label(92, 200, '1 ô = 15 N', '1 square = 15 N', { anchor: 'start', color: BLUE });
    return fig(222, s, 'Trên lưới ô vuông, một mũi tên đỏ bắt đầu ở mép trái chiếc thùng, nằm ngang, mũi nhọn ở bên trái, dài 3 ô. Chú thích: 1 ô ứng với 15 N.',
      'On a square grid, a red arrow starts at the left edge of a box, is horizontal, has its tip on the left and is 3 squares long. Key: 1 square stands for 15 N.');
  })();

  /* q20: 1 cm = 15; vạch 0 ở y = 26 */
  function spring(x, y0, y1, n) {
    var d = 'M' + f(x) + ' ' + f(y0) + ' V' + f(y0 + 5), i, step = (y1 - y0 - 10) / n;
    for (i = 0; i < n; i++) d += ' L' + f(x + (i % 2 ? -13 : 13)) + ' ' + f(y0 + 5 + (i + 0.5) * step);
    return path(d + ' L' + f(x) + ' ' + f(y1 - 5) + ' V' + f(y1), INK, 3);
  }
  var figSpring = (function () {
    var s = rect(26, 26, 40, 210, '#fef9c3', AMBER, 'ruler'), i, y;
    for (i = 0; i <= 14; i++) { y = 26 + i * 15; s += line(i % 2 ? 57 : 50, y, 66, y, INK, 1.5, 'tick'); }
    [6, 8, 13].forEach(function (c, k) {
      var x = 130 + k * 95; y = 26 + c * 15;
      s += line(x - 26, 26, x + 26, 26, SOFT, 5) + spring(x, 26, y, 12) + line(66, y, x, y, RED, 2, 'mark', true);
      if (k === 1) s += rect(x - 14, y + 2, 28, 26, '#94a3b8', INK);
      if (k === 2) s += circle(x, y + 16, 15, '#fca5a5', RED);
    });
    s += label(12, 264, 'thước: 1 vạch = 1 cm', 'ruler: 1 mark = 1 cm', { anchor: 'start', weight: 600 });
    s += label(225, 188, '100 g', '') + label(284, 238, 'túi bi', 'marbles', { anchor: 'end' });
    return fig(284, s, 'Ba lần đo với cùng một lò xo, đầu trên ở vạch 0. Không treo: đầu dưới ở vạch 6 cm. Treo 100 g: vạch 8 cm. Treo túi bi: vạch 13 cm.',
      'Three readings with the same spring, its top at mark 0. Nothing hung: the lower end is at 6 cm. With 100 g: 8 cm. With the bag of marbles: 13 cm.');
  })();

  /* q21: tường nghiêng 8° so với dây dọi */
  var figPlumb = (function () {
    var t = Math.tan(8 * Math.PI / 180), dx = 170 * t;
    return fig(222, line(60, 206, 340, 206, SOFT, 4) +
      path('M' + f(120) + ' 206 L' + f(120 + dx) + ' 36 H' + f(170 + dx) + ' L170 206 Z', '#92400e', 3, '#fed7aa', 'wall') +
      line(170 + dx, 36, 236, 36, INK, 4) + line(236, 36, 236, 170, BLUE, 3, 'plumb') + path('M226 170 H246 L236 192 Z', INK, 2, '#64748b') +
      label(256, 104, 'dây dọi', 'plumb line', { anchor: 'start', color: BLUE }) + label(80, 110, 'tường', 'wall'),
      'Một bức tường hơi nghiêng. Cạnh tường, một quả nặng treo ở đầu sợi dây, sợi dây căng thẳng xuống dưới.',
      'A slightly leaning wall. Beside it a weight hangs from a string, and the string is pulled straight down.');
  })();

  /* tl2: nhãn 8 cm × 5 cm, 1 cm = 40 */
  var figLabel = fig(236, rect(40, 18, 320, 200, '#fffbeb', AMBER, 'card', 6) +
    label(200, 44, 'NHÃN MẪU', 'SAMPLE LABEL') + line(56, 64, 344, 64, AMBER, 2) +
    label(56, 88, 'Tên: dương xỉ', 'Name: fern', { anchor: 'start', weight: 600 }) +
    label(56, 128, 'Nơi lấy: bờ suối', 'Place: by a stream', { anchor: 'start', weight: 600 }) +
    label(56, 168, 'Ngày lấy: 12/3', 'Date: 12 March', { anchor: 'start', weight: 600 }),
    'Nhãn mẫu cây của nhóm có ba dòng. Tên: dương xỉ. Nơi lấy: bờ suối. Ngày lấy: 12/3.', 'The group’s plant label has three lines. Name: fern. Place: by a stream. Date: 12 March.');

  var figTable = fig(118, table([12, 172, 226, 280, 334, 388], [16, 59, 102], [
    [['Vật treo (g)', 'Hung mass (g)'], '0', '100', '200', '300'],
    [['Dài (cm)', 'Length (cm)'], ['12', '12'], ['13,5', '13.5'], ['15', '15'], ['16,5', '16.5']]
  ]), 'Bảng chiều dài lò xo: không treo 12 cm; treo 100 g 13,5 cm; treo 200 g 15 cm; treo 300 g 16,5 cm.', 'Table of spring lengths: nothing hung 12 cm; 100 g 13.5 cm; 200 g 15 cm; 300 g 16.5 cm.');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Đa dạng thế giới sống (Chương VII)', en: 'Part 1 · The diversity of life (Chapter VII)' }, items: [
      // q01 · thông hiểu · từ đầu của tên khoa học là tên chi
      q('q01', 'connect', 'b6-classification',
        'Bảng ghi tên khoa học của bốn loài cây. Những cây nào cùng một chi (giống)?',
        'The table gives the scientific names of four plants. Which plants share a genus?',
        [
          o('Bưởi với cà chua; quýt với khoai tây', 'Pomelo with tomato; mandarin with potato', 'Cách này ghép hai dòng nằm liền nhau. Con so từ đầu tiên của các tên khoa học.', 'This pairs rows that sit next to each other. Compare the first word of each scientific name.'),
          o('Bưởi với quýt; cà chua với khoai tây', 'Pomelo with mandarin; tomato with potato', 'Từ đầu là tên chi: Citrus có ở hai cây, Solanum có ở hai cây kia.', 'The first word is the genus: two plants have Citrus, the other two have Solanum.', true),
          o('Cả bốn cây, vì cây nào cũng có quả', 'All four, because they all bear fruit', 'Có quả là đặc điểm chung của cả nhóm cây lớn. Con dựa vào tên khoa học để tìm nhóm nhỏ hơn.', 'Bearing fruit is shared by a very large group. Use the scientific names to find the smaller group.'),
          o('Không cây nào, vì từ thứ hai đều khác nhau', 'None, because the second words all differ', 'Từ thứ hai cho biết loài. Con xem từ nào trong tên cho biết chi.', 'The second word tells the species. Check which word tells the genus.')
        ],
        'Tên khoa học gồm tên chi (giống) rồi tới tên loài. Hai loài cùng chi có từ đầu giống nhau, dù tên thường gọi rất khác nhau.',
        'A scientific name is the genus followed by the species. Species in the same genus share the first word, even when their everyday names are very different.', figGenus),
      // q02 · tìm chỗ sai · nấm không thuộc giới Thực vật
      q('q02', 'find-error', 'b6-classification',
        'Bạn Thảo xếp bốn sinh vật vào các giới như trong bảng. Dòng nào sai?',
        'Thao sorts four living things into kingdoms, as in the table. Which row is wrong?',
        [
          o('Dòng 1', 'Row 1', 'Vi khuẩn là cơ thể đơn bào, nhân sơ, nên dòng này hợp lí. Con xem các dòng khác.', 'Bacteria are single cells without a true nucleus, so this row is fine. Check the others.'),
          o('Dòng 2', 'Row 2', 'Trùng roi có một tế bào và có nhân, nên dòng này hợp lí. Con xem các dòng khác.', 'Euglena is one cell with a nucleus, so this row is fine. Check the others.'),
          o('Dòng 3', 'Row 3', 'Giun đất có nhiều tế bào, tự di chuyển và ăn thức ăn có sẵn. Con xem các dòng khác.', 'An earthworm has many cells, moves and eats ready-made food. Check the others.'),
          o('Dòng 4', 'Row 4', 'Nấm kim châm không có diệp lục và không tự làm ra thức ăn, nên nó thuộc giới Nấm.', 'Enoki has no chlorophyll and cannot make its own food, so it belongs to the kingdom Fungi.', true)
        ],
        'Nấm mọc yên một chỗ nên dễ bị tưởng là cây. Vì nấm lấy chất dinh dưỡng có sẵn, các nhà khoa học xếp nấm vào một giới riêng.',
        'Fungi stay in one place, so they are easily taken for plants. Because they absorb ready-made food, scientists give them their own kingdom.', figKingdoms),
      // q03 · nhận biết, đọc hình · vùng nhân
      q('q03', 'explain', 'b6-bacteria',
        'Trong hình vẽ vi khuẩn, mũi tên có dấu hỏi chỉ vào phần nào?',
        'In this drawing of a bacterium, which part does the arrow with the question mark point to?',
        [
          o('Vùng nhân, chưa có màng bao', 'Nucleoid, with no membrane around it', 'Cuộn sợi là vật chất di truyền, quanh nó không có màng.', 'The tangled thread is genetic material, and no membrane surrounds it.', true),
          o('Nhân, có màng bao kín', 'Nucleus, inside a membrane', 'Con nhìn quanh cuộn sợi xem có vẽ đường bao nào không. Đây là điểm khác với tế bào nhân thực.', 'Look around the thread: is any outline drawn? This is how it differs from cells with a true nucleus.'),
          o('Roi, giúp vi khuẩn bơi trong nước', 'Flagellum, for swimming in water', 'Roi là sợi dài thò ra ngoài tế bào. Con xem mũi tên chỉ ở trong hay ở ngoài.', 'A flagellum is a long thread outside the cell. See whether the arrow points inside or outside.'),
          o('Lục lạp, giúp vi khuẩn quang hợp', 'Chloroplast, for photosynthesis', 'Tế bào vi khuẩn không có lục lạp. Con nhớ lại các phần của một tế bào vi khuẩn.', 'Bacterial cells have no chloroplasts. Recall the parts of a bacterial cell.')
        ],
        'Tế bào vi khuẩn có thành, màng, tế bào chất và vùng nhân. Vì chưa có màng nhân nên vi khuẩn thuộc giới Khởi sinh.',
        'A bacterial cell has a wall, a membrane, cytoplasm and a nucleoid. With no membrane around the nucleoid, bacteria belong to the kingdom Monera.', figBacterium),
      // q04 · vận dụng · vi khuẩn nốt rễ làm ra chất đạm
      q('q04', 'real-world', 'b6-bacteria',
        'Thu hoạch lạc xong, bác nông dân vùi cả rễ lạc có nốt sần xuống đất rồi mới trồng ngô. Nhờ vi khuẩn trong nốt rễ, đất có thêm gì cho cây ngô?',
        'After harvesting peanuts, a farmer digs the roots with their nodules back into the soil before planting maize. Thanks to bacteria in the nodules, what extra does the soil have for the maize?',
        [
          o('Acid làm từ đường trong rễ lạc', 'Acid made from sugar in the peanut roots', 'Biến đường thành acid là việc của vi khuẩn lactic khi làm sữa chua. Nốt rễ có loại vi khuẩn khác.', 'Turning sugar into acid is what lactic bacteria do in yoghurt. Root nodules hold a different kind.'),
          o('Nhiều giun đất hơn để đất tơi xốp', 'More earthworms to loosen the soil', 'Giun đất là động vật, không do vi khuẩn sinh ra. Con nhớ vi khuẩn trong nốt rễ lấy khí gì.', 'Earthworms are animals; bacteria do not produce them. Recall which gas the nodule bacteria take in.'),
          o('Chất đạm làm từ khí nitrogen', 'Plant food made from nitrogen gas', 'Vi khuẩn trong nốt rễ lấy khí nitrogen để làm ra chất đạm.', 'The bacteria in the nodules take nitrogen gas and turn it into food for plants.', true),
          o('Ánh sáng giữ lại ở trong nốt rễ', 'Light stored inside the nodules', 'Nốt rễ nằm dưới đất tối, không giữ ánh sáng. Con nhớ vi khuẩn trong nốt rễ lấy khí gì.', 'Nodules sit in dark soil and store no light. Recall which gas the nodule bacteria take in.')
        ],
        'Nhiều vi khuẩn có ích. Loài sống trong nốt rễ cây họ Đậu giúp đất thêm chất đạm, nên cây trồng vụ sau cũng được nhờ.',
        'Many bacteria are helpful. Those in the root nodules of the bean family enrich the soil, so the next crop benefits too.'),
      // q05 · nhận biết · mọi virus: vỏ protein + lõi di truyền
      q('q05', 'connect', 'b6-viruses',
        'Có rất nhiều loại virus. Điều nào đúng với mọi virus?',
        'There are very many kinds of virus. Which statement is true of every virus?',
        [
          o('Có vỏ protein bọc quanh lõi di truyền', 'A protein coat surrounds a genetic core', 'Mọi virus đều có hai phần này: lõi di truyền và vỏ protein.', 'Every virus has these two parts: a genetic core and a protein coat.', true),
          o('Có thêm lớp vỏ ngoài mang nhiều gai', 'It also has an outer envelope with many spikes', 'Chỉ một số virus, như virus cúm, có lớp này. Con tìm phần mà loại nào cũng có.', 'Only some viruses, such as flu, have this. Look for the parts that all of them have.'),
          o('Có màng tế bào và tế bào chất', 'It has a cell membrane and cytoplasm', 'Đây là các phần của một tế bào. Con nhớ xem virus đã là tế bào chưa.', 'These are parts of a cell. Recall whether a virus is a cell.'),
          o('Có hình que và có roi để bơi', 'It is rod-shaped and swims with a flagellum', 'Hình que và roi là đặc điểm của một số vi khuẩn. Con xem lại các dạng của virus.', 'Rod shapes and flagella belong to some bacteria. Look again at the shapes of viruses.')
        ],
        'Virus chưa có cấu tạo tế bào. Phần chung của mọi virus là vỏ protein và lõi di truyền; vỏ ngoài và gai chỉ có ở một số loại.',
        'Viruses are not made of cells. What they all share is a protein coat and a genetic core; an outer envelope and spikes occur only in some.'),
      // q06 · tìm chỗ sai · vaccine giúp cơ thể làm quen trước
      q('q06', 'find-error', 'b6-viruses',
        'Vy nói: “Tiêm vaccine là đưa thuốc vào người để thuốc diệt hết virus đang có trong cơ thể.” Nên sửa lại thế nào?',
        'Vy says: “A vaccine is a medicine that goes in and kills all the viruses already in the body.” How should this be corrected?',
        [
          o('Vaccine diệt vi khuẩn chứ không diệt virus', 'Vaccines kill bacteria, not viruses', 'Chỗ cần sửa là cách vaccine làm việc. Con xem trong vaccine thường có gì.', 'What needs fixing is how a vaccine works. Check what a vaccine usually contains.'),
          o('Vaccine tạo một lớp màng che kín mũi và miệng', 'Vaccines form a film that covers the nose and mouth', 'Che mũi miệng là việc của khẩu trang. Con xem trong vaccine thường có gì.', 'Covering the nose and mouth is what a mask does. Check what a vaccine usually contains.'),
          o('Vaccine giúp cơ thể làm quen với mầm bệnh trước', 'Vaccines let the body meet the germ in advance', 'Vaccine chứa mầm bệnh đã yếu, đã chết hoặc một phần của nó. Gặp mầm bệnh thật, cơ thể chống lại nhanh hơn.', 'A vaccine holds a weakened or dead germ, or a part of it. When the real one comes, the body fights back faster.', true),
          o('Vaccine chỉ có ích khi con đã mắc bệnh nặng', 'Vaccines help only after you are already very ill', 'Lịch tiêm thường dành cho người đang khoẻ. Con nghĩ xem vì sao phải tiêm sớm.', 'Vaccines are usually given to healthy people. Think about why they are given early.')
        ],
        'Vaccine dùng để phòng bệnh, nên con tiêm theo lịch từ lúc đang khoẻ. Khi ốm, con nói với người lớn để được đi khám.',
        'Vaccines are for prevention, so they are given on schedule while you are well. If you feel ill, tell an adult so you can see a doctor.'),
      // q07 · nhận biết, đọc bảng · sốt rét do muỗi Anophen; kiết lị theo đường ăn uống
      q('q07', 'connect', 'b6-protists-fungi',
        'Bảng nói về hai bệnh do nguyên sinh vật gây ra. Ô (1) và ô (2) nên ghi gì?',
        'The table is about two diseases caused by protists. What should go in cells (1) and (2)?',
        [
          o('(1) thức ăn, nước bẩn; (2) muỗi Anophen', '(1) dirty food or water; (2) Anopheles mosquitoes', 'Hai đường lây bị đổi chỗ. Con nghĩ xem con vật hút máu có thể mang trùng sống ở đâu.', 'The two routes are swapped. Think about where the parasite carried by a blood-sucking insect lives.'),
          o('(1) muỗi Anophen; (2) thức ăn, nước bẩn', '(1) Anopheles mosquitoes; (2) dirty food or water', 'Muỗi hút máu nên mang trùng sốt rét. Trùng kiết lị vào ruột theo đường ăn uống.', 'Mosquitoes suck blood, so they carry the malaria parasite. The dysentery one reaches the gut with food and drink.', true),
          o('(1) và (2) đều là muỗi Anophen', '(1) and (2) are both Anopheles mosquitoes', 'Muỗi hợp với bệnh có trùng sống trong máu. Con xem lại bệnh có trùng sống trong ruột.', 'Mosquitoes fit the disease whose parasite is in the blood. Look again at the one in the gut.'),
          o('(1) và (2) đều là thức ăn, nước bẩn', '(1) and (2) are both dirty food or water', 'Đường ăn uống hợp với bệnh ở ruột. Con xem lại bệnh có trùng sống trong máu.', 'Food and drink fit the disease of the gut. Look again at the one in the blood.')
        ],
        'Biết đường lây thì biết cách phòng: ngủ trong màn để tránh muỗi, rửa tay, ăn chín, uống sôi để tránh kiết lị.',
        'Knowing the route tells you how to prevent each: sleep under a net against mosquitoes; wash hands, eat cooked food and drink boiled water against dysentery.', figDiseases),
      // q08 · vận dụng · nấm phân huỷ rơm
      q('q08', 'explain', 'b6-protists-fungi',
        'Người ta nhồi rơm ẩm vào túi rồi cấy nấm sò. Sau vài vụ hái nấm, rơm trong túi vụn ra và nhẹ hẳn đi. Vì sao?',
        'Damp straw is packed into bags and oyster mushrooms are grown on it. After several harvests the straw has crumbled and become much lighter. Why?',
        [
          o('Rơm để lâu trong túi thì tự biến thành nấm', 'Straw left in a bag turns into mushrooms by itself', 'Nấm mọc lên từ giống đã cấy, rơm không tự hoá thành nấm. Con nghĩ xem nấm cần rơm để làm gì.', 'The mushrooms come from what was planted; straw does not become a fungus. Think what the fungus needs straw for.'),
          o('Nấm quang hợp nên hút hết màu của rơm', 'The fungus used up the straw’s colour in photosynthesis', 'Tế bào nấm không có lục lạp. Con nhớ lại cách nấm lấy thức ăn.', 'Fungal cells have no chloroplasts. Recall how fungi get their food.'),
          o('Rễ nấm xé nhỏ rơm để hút nước trong đất', 'Its roots tore the straw to reach water in the soil', 'Nấm có các sợi nấm chứ không có rễ, và trong túi không có đất. Con nghĩ về thức ăn của nấm.', 'A fungus has threads, not roots, and there is no soil in the bag. Think about its food.'),
          o('Nấm phân huỷ rơm để lấy thức ăn', 'The fungus broke down the straw for food', 'Sợi nấm lan khắp túi, lấy chất dinh dưỡng từ rơm nên rơm mục dần.', 'The threads spread through the bag and take food from the straw, so it rots away.', true)
        ],
        'Nấm không tự làm ra thức ăn mà lấy từ rơm, lá rụng, gỗ mục. Trong rừng, nhờ nấm mà lá rụng không chất đống mãi.',
        'Fungi cannot make their own food; they take it from straw, fallen leaves or rotting wood. In a forest, this keeps fallen leaves from piling up.'),
      // q09 · đọc đồ thị · hũ 1 luôn trong khoảng 40–45 °C
      q('q09', 'real-world', 'b6-lab-microbes',
        'Hai hũ sữa đã trộn sữa chua giống như nhau. Một hũ để trong thùng giữ nhiệt, một hũ để trên bàn. Đồ thị ghi nhiệt độ của chúng (giả sử). Hũ nào dễ đông thành sữa chua hơn?',
        'Two jars of milk have the same yoghurt starter mixed in. One sits in an insulated box, the other on a table. The graph shows their temperatures (made-up). Which jar is more likely to set into yoghurt?',
        [
          o('Hũ 2, vì sữa nguội nhanh thì mau đông lại', 'Jar 2, because milk that cools fast sets sooner', 'Sữa chua đông nhờ vi khuẩn làm việc, không phải nhờ nguội đi. Con nhớ vi khuẩn lactic cần ấm cỡ nào.', 'Yoghurt sets because bacteria work, not because it cools. Recall how warm lactic bacteria need to be.'),
          o('Như nhau, vì lúc đầu cả hai hũ đều 45 °C', 'The same, because both started at 45 °C', 'Vi khuẩn cần được giữ ấm suốt nhiều giờ. Con đọc tiếp các điểm sau trên đồ thị.', 'The bacteria need warmth for many hours. Read the later points on the graph.'),
          o('Hũ 1, vì suốt 6 giờ vẫn ấm trên 40 °C', 'Jar 1, because it stays above 40 °C for all 6 hours', 'Hũ này luôn ở quanh 40–45 °C, hợp cho vi khuẩn lactic làm việc.', 'It stays around 40–45 °C, which suits the lactic bacteria.', true),
          o('Hũ 1, vì thùng kín không cho vi khuẩn lọt vào', 'Jar 1, because the closed box keeps bacteria out', 'Sữa chua cần vi khuẩn lactic có sẵn trong sữa giống. Con xem thùng giúp giữ điều gì.', 'Yoghurt needs the lactic bacteria already in the starter. Think about what the box helps to keep.')
        ],
        'Ủ ở quanh 40–45 °C thì vi khuẩn lactic làm việc tốt, biến đường trong sữa thành acid khiến sữa đông lại. Đông rồi thì cất vào ngăn mát.',
        'Around 40–45 °C the lactic bacteria work well, turning sugar in the milk into acid, which sets the milk. Once set, it goes into the fridge.', figWarm),
      // q10 · an toàn · soi mốc qua hộp kín
      q('q10', 'real-world', 'b6-lab-microbes',
        'Mẩu bánh chưng trong hộp nhựa trong suốt bị mốc. Nhóm Phúc muốn quan sát sợi mốc cho bài thực hành. Cách nào an toàn?',
        'A piece of rice cake in a clear plastic box has gone mouldy. Phuc’s group wants to look at the mould for a science task. Which way is safe?',
        [
          o('Đóng kín hộp, soi kính lúp qua nắp', 'Keep the box shut and use a magnifier through the lid', 'Nhìn rõ sợi mốc mà bào tử không bay ra ngoài.', 'The threads can be seen and the spores stay inside.', true),
          o('Mở nắp hộp, ghé sát mắt để nhìn cho rõ', 'Open the box and put your eyes close to it', 'Mở nắp thì bào tử rất nhẹ bay ra. Con tìm cách nhìn mà bào tử vẫn ở trong hộp.', 'Opening it lets the very light spores fly out. Find a way to look while they stay in the box.'),
          o('Mở nắp hộp, ngửi thử xem mốc có mùi gì', 'Open the box and smell the mould', 'Ngửi thì hít bào tử vào người. Bài thực hành chỉ cần nhìn, không cần ngửi.', 'Smelling draws spores into your body. The task needs only looking.'),
          o('Lấy tay gạt lớp mốc ra giấy rồi mới soi', 'Wipe the mould onto paper by hand, then look', 'Chạm tay thì dính mốc và làm bào tử bay lên. Con tìm cách không phải chạm vào mẫu.', 'Touching gets mould on your hand and sends spores up. Find a way without touching the sample.')
        ],
        'Nấm mốc sinh sản bằng bào tử nhỏ và nhẹ. Quan sát xong, con nhờ người lớn bọc kín hộp bỏ đi, rồi rửa tay bằng xà phòng.',
        'Moulds reproduce with tiny, light spores. Afterwards, ask an adult to wrap the box and throw it away, then wash your hands with soap.'),
      // q11 · đọc khoá · rêu, dương xỉ, hạt trần
      q('q11', 'explain', 'b6-plants',
        'Hình là khoá phân loại các nhóm thực vật. Ô 1, ô 2, ô 3 lần lượt là nhóm nào?',
        'The picture shows a key for plant groups. In order, which groups belong in boxes 1, 2 and 3?',
        [
          o('Rêu, hạt trần, dương xỉ', 'Mosses, gymnosperms, ferns', 'Ô 1 hợp lí. Con xem lại cây thông: nó có hạt không, và hạt nằm ở đâu?', 'Box 1 is fine. Think of a pine again: does it have seeds, and where are they?'),
          o('Dương xỉ, rêu, hạt trần', 'Ferns, mosses, gymnosperms', 'Ô 3 hợp lí. Con xem lại nhóm nào không có ống dẫn nước trong thân.', 'Box 3 is fine. Check again which group has no water-carrying tubes in its stem.'),
          o('Hạt trần, dương xỉ, rêu', 'Gymnosperms, ferns, mosses', 'Ô 2 hợp lí. Con xem lại nhóm nào thấp bé vì không có mạch dẫn.', 'Box 2 is fine. Check again which group stays tiny because it has no vessels.'),
          o('Rêu, dương xỉ, hạt trần', 'Mosses, ferns, gymnosperms', 'Rêu không có mạch dẫn. Dương xỉ có mạch nhưng không có hạt. Cây hạt trần có hạt nằm lộ trên nón.', 'Mosses have no vessels. Ferns have vessels but no seeds. Gymnosperms have seeds lying open on cones.', true)
        ],
        'Mỗi câu hỏi tách thêm một nhóm: có mạch dẫn không, có hạt không, hạt nằm trong quả hay nằm lộ ra.',
        'Each question splits off one more group: vessels or not, seeds or not, seeds inside a fruit or lying open.', figPlantKey),
      // q12 · vận dụng · tán lá che nắng, thoát hơi nước
      q('q12', 'real-world', 'b6-plants',
        'Cùng lúc 12 giờ trưa, nhiệt kế ở khoảng sân trống chỉ 37 °C, dưới tán cây phượng chỉ 32 °C (giả sử). Vì sao dưới tán cây mát hơn?',
        'At the same moment, 12 noon, a thermometer reads 37 °C in the open yard and 32 °C under a flame tree (made-up). Why is it cooler under the tree?',
        [
          o('Lá thải oxygen, khí này lạnh hơn không khí', 'Leaves give out oxygen, a gas colder than air', 'Oxygen do lá thải ra không lạnh sẵn. Con nghĩ về nắng và về nước ở lá.', 'The oxygen from leaves is not cold. Think about sunshine and about water in the leaves.'),
          o('Lá che bớt nắng và thoát hơi nước', 'Leaves block sunlight and give off water vapour', 'Tán lá chắn nắng, hơi nước thoát ra làm không khí quanh cây dịu đi.', 'The crown blocks the sun, and the water vapour given off cools the air around the tree.', true),
          o('Rễ hút hết hơi nóng nằm trong đất sân', 'Roots soak up all the heat from the ground', 'Rễ hút nước và chất khoáng, không hút hơi nóng. Con nhìn lên phần phía trên mặt đất.', 'Roots take in water and minerals, not heat. Look at the part above the ground.'),
          o('Buổi trưa cây ngủ nên không thở ra hơi nóng', 'Trees sleep at noon and breathe out no hot air', 'Buổi trưa có ánh sáng, lá vẫn làm việc. Con nghĩ xem tán lá làm gì với nắng.', 'There is light at noon and the leaves keep working. Think what the crown does to the sunshine.')
        ],
        'Đây là một ích lợi của cây xanh ở trường học và phố xá. Trồng thêm cây có tán rộng thì sân chơi buổi trưa đỡ nóng.',
        'This is one benefit of trees in schools and streets. Planting trees with wide crowns makes a playground less hot at noon.'),
      // q13 · tìm chỗ sai · cua là chân khớp, trai là thân mềm
      q('q13', 'find-error', 'b6-animals',
        'Dũng nói: “Cua đồng và trai sông đều có vỏ cứng bên ngoài, nên chúng cùng một nhóm.” Vì sao xếp như vậy là sai?',
        'Dung says: “Field crabs and river mussels both have a hard outer cover, so they are in the same group.” Why is this wrong?',
        [
          o('Cua có xương sống trong thân, còn trai thì không', 'Crabs have a backbone, while mussels do not', 'Cả hai đều không có xương sống. Con nhìn kĩ chân của mỗi con.', 'Neither has a backbone. Look closely at the legs of each.'),
          o('Trai sống ở nước, còn cua chỉ sống ở cạn', 'Mussels live in water, crabs only on land', 'Cua đồng cũng sống ở ruộng nước. Chỗ ở không quyết định nhóm, con nhìn cơ thể của chúng.', 'Field crabs live in wet fields too. Home does not decide the group; look at their bodies.'),
          o('Trai là con vật, còn cua là món ăn của người', 'Mussels are animals, while crabs are human food', 'Cả hai đều là động vật và đều có thể làm món ăn. Con so cấu tạo cơ thể của chúng.', 'Both are animals and both can be eaten. Compare how their bodies are built.'),
          o('Cua có chân chia đốt, còn trai thì không', 'Crabs have jointed legs, while mussels do not', 'Chân gồm nhiều đốt là dấu hiệu của chân khớp. Trai có thân mềm nằm giữa hai mảnh vỏ.', 'Legs made of joined segments mark the arthropods. A mussel is a mollusc, with a soft body between two shells.', true)
        ],
        'Vỏ cứng có ở cả hai nhóm nên chưa đủ để xếp nhóm. Cua thuộc nhóm chân khớp cùng châu chấu và nhện, trai thuộc nhóm thân mềm cùng ốc và mực.',
        'Both groups can have a hard cover, so that is not enough. Crabs are arthropods with grasshoppers and spiders; mussels are molluscs with snails and squid.'),
      // q14 · đọc số liệu thí nghiệm · giun làm đất tơi xốp
      q('q14', 'explain', 'b6-animals',
        'Hai chậu đựng đất nén chặt như nhau, chỉ chậu 1 có thả giun đất. Một tháng sau, đổ vào mỗi chậu một cốc nước: chậu 1 thấm hết trong 25 giây, chậu 2 mất 90 giây (giả sử). Điều này cho thấy gì?',
        'Two pots hold equally packed soil; only pot 1 has earthworms. A month later a cup of water is poured into each: it soaks in after 25 seconds in pot 1 and 90 seconds in pot 2 (made-up). What does this show?',
        [
          o('Giun uống hết nước nên đất mau khô hơn', 'The worms drink the water, so the soil dries sooner', 'Vài con giun không thể uống cả cốc nước trong 25 giây. Con nghĩ xem giun làm gì trong đất suốt một tháng.', 'A few worms cannot drink a cup of water in 25 seconds. Think what they did in the soil for a month.'),
          o('Giun đào hang làm đất tơi xốp hơn', 'The worms’ tunnels make the soil looser', 'Đất có nhiều đường hang nên nước đi xuống dễ hơn.', 'With many tunnels in the soil, water goes down more easily.', true),
          o('Giun ăn đất nên trong chậu gần hết đất', 'The worms eat soil, so little soil is left', 'Đất trong chậu vẫn còn. Con nghĩ xem vì sao nước len xuống dễ hơn.', 'The soil is still there. Think why water finds its way down more easily.'),
          o('Giun làm đất chặt hơn nên nước chảy nhanh', 'The worms pack the soil, so water runs faster', 'Đất càng chặt thì nước càng khó thấm. Con so lại hai số giây.', 'The tighter the soil, the harder it is for water to soak in. Compare the two times again.')
        ],
        'Chỉ khác nhau ở chỗ có giun hay không, nên sự khác biệt là do giun. Đất tơi xốp giúp nước và không khí tới rễ cây.',
        'The only difference is the worms, so they cause the change. Loose soil lets water and air reach plant roots.'),
      // q15 · nếu… thì · tăng số loài, không phải số cây
      q('q15', 'what-if', 'b6-biodiversity',
        'Một dải đất ven đường có 40 cây cỏ, tất cả cùng một loài. Cách nào làm dải đất này đa dạng sinh học hơn cả?',
        'A strip of roadside land has 40 grass plants, all of one species. Which change would raise its biodiversity the most?',
        [
          o('Trồng thêm 100 cây cỏ của chính loài đó', 'Plant 100 more grass plants of that same species', 'Cách này chỉ thêm số cây, số loài vẫn như cũ. Con đếm số loài sau mỗi cách.', 'This adds plants but no species. Count the species after each change.'),
          o('Nhổ hết cỏ rồi trồng 40 cây hoa mười giờ', 'Pull out the grass and plant 40 moss roses', 'Cách này đổi một loài lấy một loài khác. Con đếm số loài sau mỗi cách.', 'This swaps one species for another. Count the species after each change.'),
          o('Trồng xen 5 loài hoa khác nhau, mỗi loài 2 cây', 'Add 5 different flower species, 2 plants of each', 'Dải đất có 6 loài thay vì 1 loài, dù chỉ thêm 10 cây.', 'The strip now has 6 species instead of 1, with only 10 more plants.', true),
          o('Bón phân cho 40 cây cỏ mọc cao và xanh hơn', 'Feed the 40 grass plants so they grow tall and green', 'Cỏ tốt hơn nhưng vẫn là một loài. Con đếm số loài sau mỗi cách.', 'The grass looks better but is still one species. Count the species after each change.')
        ],
        'Đa dạng sinh học thấy rõ nhất ở số loài. Thêm nhiều loài hoa còn có thêm chỗ kiếm ăn cho ong, bướm.',
        'Biodiversity shows most clearly in the number of species. More kinds of flowers also give bees and butterflies more places to feed.'),
      // q16 · đọc biểu đồ + vận dụng · 18 → 14 → 9
      q('q16', 'real-world', 'b6-biodiversity',
        'Biểu đồ ghi số loài cá trong một cái hồ (giả sử). Người dân cho biết nước thải chảy vào hồ ngày càng nhiều, cá cũng bị bắt quá mức. Việc nào giúp giữ lại các loài cá?',
        'The chart shows the number of fish species in a lake (made-up). Local people say more and more waste water runs in and too many fish are caught. Which action helps keep the fish species?',
        [
          o('Ngăn nước thải và hạn chế đánh bắt cá', 'Stop the waste water and limit the fishing', 'Việc này chặn đúng hai nguyên nhân làm số loài giảm.', 'This stops the two causes of the fall.', true),
          o('Thả thêm thật nhiều cá của một loài', 'Release a great many fish of a single species', 'Cách này thêm số con, còn nước bẩn và đánh bắt vẫn như cũ. Con tìm nguyên nhân làm số loài giảm.', 'This adds fish, but the dirty water and overfishing go on. Look for what makes the species fall.'),
          o('Bắt hết số cá còn lại đem về nuôi trong bể kính', 'Catch all the remaining fish and keep them in tanks', 'Cách này làm hồ mất luôn các loài cá. Con tìm cách để cá sống được ngay trong hồ.', 'The lake would lose its fish altogether. Find a way for them to live in the lake.'),
          o('Vớt hết cây cỏ trong hồ cho mặt nước thoáng đẹp', 'Remove all the water plants to make the lake look tidy', 'Nhiều loài cá cần cây cỏ để ẩn nấp, kiếm ăn. Con tìm nguyên nhân làm số loài giảm.', 'Many fish need the plants for shelter and food. Look for what makes the species fall.')
        ],
        'Số loài giảm từ 18 xuống 14 rồi 9. Muốn bảo vệ đa dạng sinh học thì phải giữ nơi sống sạch và không săn bắt quá mức.',
        'The number fell from 18 to 14 and then 9. Protecting biodiversity means keeping habitats clean and not catching too much.', figFish),
      // q17 · thông hiểu · thiếu dấu hiệu thì ghi "chưa chắc"
      q('q17', 'what-if', 'b6-lab-field',
        'Nhóm Ngân nhặt được mẫu số 3 chỉ có hai chiếc lá xanh, không có hoa, quả, nón hay thân cây. Nhóm nên ghi gì vào cột “Nhóm thực vật”?',
        'Ngan’s group picks up sample 3: just two green leaves, with no flower, fruit, cone or stem. What should they write in the “Plant group” column?',
        [
          o('Dương xỉ, vì không thấy hạt nào', 'Fern, because no seeds are seen', 'Không thấy hạt trong mẫu chưa có nghĩa là cây không có hạt. Con xem mẫu còn thiếu những gì.', 'Seeing no seeds in the sample does not mean the plant has none. Check what is missing.'),
          o('Chưa chắc, cần tìm thêm hoa, quả hoặc nón', 'Not sure yet; look for flowers, fruit or cones', 'Bộ phận sinh sản mới là dấu hiệu đáng tin. Thiếu nó thì chưa nên kết luận.', 'Reproductive parts are the reliable sign. Without them it is too early to decide.', true),
          o('Hạt kín, vì phần lớn cây quanh ta là hạt kín', 'Flowering plant, because most plants around us are', 'Đây là đoán theo số đông, không dựa vào mẫu. Con tìm dấu hiệu nhìn thấy ngay trên mẫu.', 'This guesses from what is common, not from the sample. Look for signs on the sample itself.'),
          o('Rêu, vì cả mẫu chỉ có hai chiếc lá', 'Moss, because the whole sample is two leaves', 'Mẫu ít lá vì nhóm nhặt được ít, không phải vì cây nhỏ. Con tìm dấu hiệu nhìn thấy ngay trên mẫu.', 'There are few leaves because few were picked up, not because the plant is tiny. Look for signs on the sample.')
        ],
        'Nhà khoa học chỉ kết luận khi đủ bằng chứng. Ghi thật những gì thấy được giúp nhóm biết cần quay lại tìm thêm gì.',
        'Scientists conclude only when they have enough evidence. An honest note tells the group what to go back and look for.')
    ] },
    { title: { vi: 'Phần 2 · Lực trong đời sống (Chương VIII)', en: 'Part 2 · Forces in everyday life (Chapter VIII)' }, items: [
      // q18 · thông hiểu, đọc hình · lực từ xa, đổi hướng
      q('q18', 'explain', 'p6-spring',
        'Viên bi sắt lăn trên bàn, đi ngang qua gần một nam châm như hình. Lực của nam châm lên viên bi là loại lực nào và gây ra tác dụng gì?',
        'A steel ball rolls on a table and passes near a magnet, as shown. What kind of force does the magnet exert on the ball, and what does it do?',
        [
          o('Lực tiếp xúc, làm viên bi đổi hướng', 'A contact force that changes its direction', 'Tác dụng hợp với đường đi trong hình. Con xem lại nam châm có chạm vào bi không.', 'The effect fits the path shown. Check whether the magnet touches the ball.'),
          o('Lực tiếp xúc, làm viên bi bị méo đi', 'A contact force that squashes the ball', 'Con nhìn lại hai điều: nam châm có chạm vào bi không, và đường đi của bi thay đổi thế nào.', 'Check two things: does the magnet touch the ball, and how does its path change?'),
          o('Lực không tiếp xúc, làm viên bi đổi hướng', 'A non-contact force that changes its direction', 'Nam châm không chạm vào bi mà vẫn hút được, và đường đi của bi cong đi.', 'The magnet pulls without touching, and the path of the ball bends.', true),
          o('Lực không tiếp xúc, làm viên bi bị méo đi', 'A non-contact force that squashes the ball', 'Loại lực hợp lí. Con nhìn lại đường nét đứt xem điều gì đã thay đổi.', 'The kind of force is fine. Look at the dashed path to see what changed.')
        ],
        'Muốn biết loại lực, con hỏi hai vật có chạm nhau không. Muốn biết tác dụng, con nhìn tốc độ, hướng và hình dạng của vật.',
        'For the kind of force, ask whether the two objects touch. For the effect, look at the object’s speed, direction and shape.', figBall),
      // q19 · đọc hình · 3 ô × 15 N = 45 N, sang trái
      q('q19', 'compute', 'p6-spring',
        'Mũi tên trong hình biểu diễn lực kéo chiếc thùng. Lực này có chiều nào và lớn bao nhiêu?',
        'The arrow in the picture shows the force pulling the box. Which way does the force act and how large is it?',
        [
          o('Sang trái, 45 N', 'To the left, 45 N', 'Mũi nhọn ở bên trái. Mũi tên dài 3 ô nên lực lớn 3 × 15 = 45 N.', 'The tip is on the left. The arrow is 3 squares long, so the force is 3 × 15 = 45 N.', true),
          // lỗi: lấy gốc mũi tên làm chiều
          o('Sang phải, 45 N', 'To the right, 45 N', 'Độ lớn hợp lí. Chiều của lực là phía có mũi nhọn, còn đầu kia là điểm đặt.', 'The size is fine. The force acts towards the tip; the other end is where it is applied.'),
          // lỗi: 15 : 3
          o('Sang trái, 5 N', 'To the left, 5 N', 'Số này có được khi lấy 15 chia 3. Mỗi ô đã ứng với 15 N, con nghĩ xem 3 ô thì sao.', 'This comes from dividing 15 by 3. Each square already stands for 15 N; think about 3 squares.'),
          // lỗi: 15 + 3
          o('Sang trái, 18 N', 'To the left, 18 N', 'Số này có được khi lấy 15 cộng 3. Con đếm số ô rồi tính mỗi ô thêm bao nhiêu niutơn.', 'This comes from adding 15 and 3. Count the squares and see how many newtons each one adds.')
        ],
        'Đọc một mũi tên lực: gốc là điểm đặt, mũi nhọn chỉ chiều, độ dài cho biết độ lớn theo tỉ xích.',
        'Reading a force arrow: the start is where the force is applied, the tip gives the direction, and the length gives the size by the scale.', figArrow),
      // q20 · vận dụng · (13 − 6) : (8 − 6) × 100 = 350 g
      q('q20', 'compute', 'p6-spring',
        'Nga làm cân bằng lò xo. Không treo gì, đầu dưới lò xo ở vạch 6 cm. Treo vật 100 g thì ở vạch 8 cm, treo túi bi thì ở vạch 13 cm. Lò xo còn trong giới hạn đàn hồi. Túi bi có khối lượng bao nhiêu?',
        'Nga makes a scale from a spring. With nothing hung, its lower end is at 6 cm. With 100 g it is at 8 cm, and with a bag of marbles at 13 cm. The spring stays within its elastic limit. What is the mass of the marbles?',
        [
          // lỗi: đo từ vạch 8: (13 − 8) : 2 × 100
          o('250 g', '250 g', 'Số này đo phần dãn từ vạch 8 cm. Con tính độ dãn từ lúc chưa treo gì.', 'This measures the stretch from the 8 cm mark. Work out the stretch from when nothing was hung.'),
          // lỗi: quên trừ l₀: 13 : 2 × 100
          o('650 g', '650 g', 'Số này coi cả 13 cm là độ dãn. Con trừ chiều dài ban đầu của lò xo.', 'This treats the whole 13 cm as stretch. Take away the spring’s original length.'),
          // lỗi: coi 1 cm ứng với 100 g: 7 × 100
          o('700 g', '700 g', 'Số này coi mỗi 1 cm ứng với 100 g. Con xem vật 100 g làm lò xo dãn mấy xentimét.', 'This takes 1 cm for every 100 g. Check how many centimetres 100 g stretches the spring.'),
          o('350 g', '350 g', '100 g làm lò xo dãn 2 cm. Túi bi làm dãn 7 cm, gấp 3,5 lần, nên nặng 350 g.', '100 g stretches it by 2 cm. The marbles stretch it by 7 cm, 3.5 times as much, so they are 350 g.', true)
        ],
        'Độ dãn: 8 − 6 = 2 cm với 100 g và 13 − 6 = 7 cm với túi bi. Độ dãn tỉ lệ với khối lượng vật treo nên 7 : 2 × 100 = 350 g.',
        'Stretch: 8 − 6 = 2 cm for 100 g and 13 − 6 = 7 cm for the marbles. Stretch is proportional to the hung mass, so 7 : 2 × 100 = 350 g.', figSpring),
      // q21 · thông hiểu · trọng lực có phương thẳng đứng
      q('q21', 'real-world', 'p6-weight-gravity',
        'Bác thợ xây treo dây dọi (sợi dây buộc quả nặng) cạnh bức tường để kiểm tra tường có thẳng đứng không. Vì sao tin được vào sợi dây?',
        'A builder hangs a plumb line (a string with a weight) beside a wall to check that the wall is upright. Why can the string be trusted?',
        [
          o('Trái Đất hút quả nặng theo phương thẳng đứng', 'The Earth pulls the weight straight down', 'Lực hút của Trái Đất kéo dây căng theo phương thẳng đứng, chiều từ trên xuống.', 'The Earth’s pull stretches the string along the vertical, from top to bottom.', true),
          o('Dây luôn song song với bức tường ở cạnh nó', 'The string is always parallel to the wall beside it', 'Trong hình, tường nghiêng mà dây không nghiêng theo. Con nghĩ xem vật nào kéo quả nặng.', 'In the picture the wall leans but the string does not. Think about what pulls on the weight.'),
          o('Bức tường hút quả nặng lại gần chân tường', 'The wall pulls the weight towards its foot', 'Quả nặng không dịch về phía tường. Con nghĩ xem vật nào hút nó mạnh nhất.', 'The weight does not move towards the wall. Think about what pulls it most strongly.'),
          o('Quả nặng đẩy sợi dây đi lên phía trên', 'The weight pushes the string upwards', 'Quả nặng làm dây căng ra, không đẩy dây lên. Con nghĩ xem quả nặng bị kéo về phía nào.', 'The weight pulls the string tight; it does not push it up. Think which way the weight is pulled.')
        ],
        'Dây dọi luôn chỉ phương thẳng đứng. Tường lệch so với dây thì tường bị nghiêng.',
        'A plumb line always shows the vertical. If the wall is out of line with the string, the wall leans.', figPlumb),
      // q22 · vận dụng · (10 × 60 + 100) g = 0,7 kg → 7 N
      q('q22', 'compute', 'p6-weight-gravity',
        'Khay có 10 quả trứng, mỗi quả 60 g; khay rỗng nặng 100 g (giả sử). Lấy trọng lượng bằng 10 lần số kilôgam. Cả khay trứng có trọng lượng bao nhiêu?',
        'A tray holds 10 eggs of 60 g each; the empty tray is 100 g (made-up). Take the weight as 10 times the number of kilograms. What is the weight of the full tray?',
        [
          // lỗi: quên nhân 10
          o('0,7 N', '0.7 N', 'Số này mới là khối lượng tính bằng kilôgam. Con còn thiếu một bước nữa.', 'This is still the mass in kilograms. One more step is needed.'),
          // lỗi: quên khay
          o('6 N', '6 N', 'Số này chỉ tính trứng. Con cộng thêm phần của chiếc khay.', 'This counts only the eggs. Add the tray itself.'),
          o('7 N', '7 N', '10 × 60 + 100 = 700 g = 0,7 kg, và 10 × 0,7 = 7 N.', '10 × 60 + 100 = 700 g = 0.7 kg, and 10 × 0.7 = 7 N.', true),
          // lỗi: không đổi gam ra kilôgam
          o('7 000 N', '7 000 N', 'Số này nhân 10 với số gam. Con đổi khối lượng ra kilôgam trước.', 'This multiplies the number of grams by 10. Change the mass to kilograms first.')
        ],
        'Tìm khối lượng cả khay, đổi ra kilôgam, rồi mới nhân với 10 để có số niutơn.',
        'Find the total mass, change it to kilograms, and only then multiply by 10 to get newtons.'),
      // q23 · nhận biết · bôi sáp làm giảm ma sát
      q('q23', 'connect', 'p6-friction-drag',
        'Ba việc dưới đây nhằm tăng ma sát, chỉ một việc nhằm giảm ma sát. Đó là việc nào?',
        'Three of these jobs are meant to increase friction; only one is meant to reduce it. Which one?',
        [
          o('Rải cát lên đoạn đường đất trơn trượt', 'Spreading sand on a slippery dirt road', 'Rải cát làm mặt đường gồ ghề hơn, xe bám tốt hơn. Con tìm việc làm hai mặt trượt dễ hơn.', 'Sand makes the road rougher, so wheels grip better. Find the job that makes surfaces slide more easily.'),
          o('Quấn băng nhám quanh cán cây vợt', 'Wrapping rough tape around a racket handle', 'Băng nhám giúp tay cầm chắc hơn. Con tìm việc làm hai mặt trượt dễ hơn.', 'Rough tape gives a firmer hold. Find the job that makes surfaces slide more easily.'),
          o('Khắc rãnh sâu dưới đế đôi ủng đi mưa', 'Cutting deep grooves in the soles of rain boots', 'Rãnh giúp đế ủng bám đường ướt. Con tìm việc làm hai mặt trượt dễ hơn.', 'Grooves help boots grip wet ground. Find the job that makes surfaces slide more easily.'),
          o('Xoa sáp nến vào khe trượt ngăn kéo gỗ', 'Rubbing candle wax on a wooden drawer’s runners', 'Lớp sáp trơn làm ma sát nhỏ đi, nên kéo ngăn kéo nhẹ tay hơn.', 'The slippery wax lowers the friction, so the drawer opens more easily.', true)
        ],
        'Ma sát lúc có lợi, lúc có hại. Cần bám chắc thì làm mặt tiếp xúc nhám hơn, cần trượt dễ thì làm nó trơn hơn.',
        'Friction can help or hinder. For grip, make the touching surfaces rougher; for easy sliding, make them smoother.'),
      // q24 · nếu… thì · mặt cản của tờ giấy
      q('q24', 'what-if', 'p6-friction-drag',
        'Có hai tờ giấy giống hệt nhau. Huy vo tròn một tờ, để phẳng tờ kia rồi thả cùng lúc, cùng độ cao trong phòng không có gió. Tờ vo tròn chạm sàn trước. Vì sao?',
        'Two sheets of paper are identical. Huy crumples one into a ball, keeps the other flat, and drops both at the same moment from the same height in still air. The ball lands first. Why?',
        [
          o('Khi vo tròn, tờ giấy trở nên nặng hơn', 'The paper gets heavier when crumpled', 'Vo lại không thêm chút giấy nào. Con so phần không khí mà mỗi tờ phải đẩy ra khi rơi.', 'Crumpling adds no paper. Compare how much air each one has to push aside as it falls.'),
          o('Không khí cản tờ vo tròn ít hơn tờ phẳng', 'Air resists the ball less than the flat sheet', 'Tờ phẳng có mặt cản lớn hơn nên bị không khí cản nhiều hơn.', 'The flat sheet has a larger area facing the air, so it is slowed more.', true),
          o('Không khí chỉ cản những vật nhẹ như tờ phẳng', 'Air resists only light things like the flat sheet', 'Hai tờ có khối lượng như nhau và đều bị không khí cản. Con so hình dạng của chúng.', 'Both sheets have the same mass and air resists both. Compare their shapes.'),
          o('Trái Đất không hút tờ giấy đang để phẳng', 'The Earth does not pull on the flat sheet', 'Tờ phẳng vẫn rơi xuống, nghĩa là vẫn bị hút. Con nghĩ xem thứ gì làm nó rơi chậm.', 'The flat sheet still falls, so it is still pulled. Think about what slows it down.')
        ],
        'Mặt cản càng lớn thì lực cản của không khí càng mạnh. Chiếc dù to làm người nhảy rơi chậm lại cũng vì thế.',
        'The larger the area facing the air, the stronger the resistance. A big parachute slows a jumper for the same reason.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · Chương VII · 4 loài cần 3 câu hỏi; tôm chân khớp, rắn bò sát, vịt chim, thỏ thú; ếch rơi vào ô rắn
    { id: 'tl1', points: 1, review: 'b6-classification',
      prompt: { vi: '**Bài 1** (1 điểm). Lớp 6B cần lập khoá lưỡng phân cho bốn con vật: tôm, rắn, vịt, thỏ.\na) Muốn tách được cả bốn con thì cần bao nhiêu câu hỏi? Vì sao?\nb) Lập một khoá như vậy. Mỗi câu chỉ hỏi về một đặc điểm, trả lời có hoặc không.\nc) Tôm thuộc nhóm động vật không xương sống nào? Rắn, vịt, thỏ thuộc những nhóm động vật có xương sống nào?\nd) Bạn Kiên đưa thêm con ếch. Đi theo khoá con vừa lập, ếch tới ô nào? Cần thêm câu hỏi gì?',
        en: '**Problem 1** (1 point). Class 6B needs a dichotomous key (two branches at every step) for four animals: shrimp, snake, duck, rabbit.\na) How many questions are needed to separate all four? Why?\nb) Make such a key. Each question asks about one feature and is answered yes or no.\nc) Which invertebrate group does the shrimp belong to? Which vertebrate groups do the snake, the duck and the rabbit belong to?\nd) Kien adds a frog. Following your key, which box does the frog reach? What question must be added?' },
      solution: { vi: '• a) Cần 3 câu hỏi. Mỗi câu tách thêm một nhóm: từ 1 nhóm lên 4 nhóm phải tách 3 lần (0,25 điểm)\n• b) Một cách làm: Có xương sống? Không → tôm. Có → hỏi tiếp: Có lông vũ? Có → vịt. Không → hỏi tiếp: Có lông mao? Có → thỏ, không → rắn. Khoá khác vẫn đúng nếu mỗi câu hỏi một đặc điểm nhìn thấy được và cuối cùng mỗi ô còn một con (0,25 điểm)\n• c) Tôm thuộc nhóm chân khớp. Rắn thuộc nhóm bò sát, vịt thuộc nhóm chim, thỏ thuộc nhóm thú (0,25 điểm)\n• d) Theo khoá ở ý b, ếch có xương sống, không có lông vũ, không có lông mao nên tới ô của rắn. Thêm câu: Có chân không? Có → ếch, không → rắn. Nếu khoá của con khác thì đi theo khoá ấy (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay khoá còn một ô có hai con, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 3 questions. Each one splits off one more group: going from 1 group to 4 takes 3 splits (0.25 pts)\n• b) One way: Has a backbone? No → shrimp. Yes → next: Has feathers? Yes → duck. No → next: Has fur? Yes → rabbit, no → snake. Other keys are fine if each question asks about one feature you can see and each box ends with one animal (0.25 pts)\n• c) The shrimp is an arthropod. The snake is a reptile, the duck is a bird, the rabbit is a mammal (0.25 pts)\n• d) With the key in part b, the frog has a backbone, no feathers and no fur, so it reaches the snake’s box. Add: Has legs? Yes → frog, no → snake. If your key is different, follow your own key (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or a key with two animals left in one box, is **Partly right**; one part or none is **Not yet right**.' } },
    // tl2 · Chương VII · nhãn thiếu môi trường sống, người lấy; ống nhòm, kính lúp; góc B 7 loài > 3 loài; nấm lạ
    { id: 'tl2', points: 1, review: 'b6-lab-field',
      prompt: { vi: '**Bài 2** (1 điểm). Nhóm của Ngọc đi thực địa ở bìa rừng cùng thầy cô. Hình là nhãn mẫu cây đầu tiên của nhóm.\na) Nhãn còn thiếu hai mục nào?\nb) Nhóm muốn xem một con cò đậu trên cây ở xa và một con nhện nhỏ trên cành gần. Với mỗi con vật, nên dùng kính lúp hay ống nhòm?\nc) Ở góc A nhóm đếm được 45 cây thuộc 3 loài. Ở góc B có 20 cây thuộc 7 loài (giả sử). Góc nào đa dạng sinh học hơn? Vì sao?\nd) Dưới gốc cây có một cây nấm đỏ lạ rất đẹp. Có nên hái làm mẫu không? Vì sao, và nên làm gì?',
        en: '**Problem 2** (1 point). Ngoc’s group goes on a field trip to the edge of a forest with their teachers. The picture shows the label of their first plant sample.\na) Which two items are missing from the label?\nb) The group wants to look at an egret on a far-off tree and a small spider on a nearby branch. For each animal, should they use a magnifying glass or binoculars?\nc) In corner A they count 45 plants of 3 species. In corner B there are 20 plants of 7 species (made-up). Which corner has more biodiversity? Why?\nd) There is a pretty, unknown red mushroom under a tree. Should they pick it as a sample? Why, and what should they do?' },
      solution: { vi: '• a) Thiếu môi trường sống và người lấy mẫu (0,25 điểm)\n• b) Xem cò ở xa thì dùng ống nhòm, xem nhện nhỏ ở gần thì dùng kính lúp (0,25 điểm)\n• c) Góc B, vì có 7 loài, nhiều hơn 3 loài ở góc A. Đa dạng sinh học thấy rõ nhất ở số loài, không phải ở tổng số cây (0,25 điểm)\n• d) Không hái, không chạm, không nếm, vì nấm lạ có thể rất độc. Nên đứng nhìn, vẽ hoặc chụp ảnh lại và báo thầy cô (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay đúng kết quả mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) The habitat and the name of the collector are missing (0.25 pts)\n• b) Binoculars for the far-off egret, a magnifying glass for the small spider nearby (0.25 pts)\n• c) Corner B, because it has 7 species, more than the 3 in corner A. Biodiversity shows most clearly in the number of species, not in the total number of plants (0.25 pts)\n• d) Do not pick, touch or taste it, because an unknown mushroom may be very poisonous. Look, draw or photograph it, and tell the teachers (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or right results without reasons, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figLabel },
    // tl3 · Chương VIII · Δl = 15 − 12 = 3 cm; 500 g: 12 + 5 × 1,5 = 19,5 cm; 0,3 kg → 3 N → 1,5 cm; quá giới hạn đàn hồi
    { id: 'tl3', points: 1, review: 'p6-spring',
      prompt: { vi: '**Bài 3** (1 điểm). Bảng ghi chiều dài một lò xo khi treo các vật khác nhau (giả sử). Lấy trọng lượng bằng 10 lần số kilôgam.\na) Tính độ dãn của lò xo khi treo vật 200 g.\nb) Treo vật 500 g, lò xo vẫn trong giới hạn đàn hồi. Lò xo dài bao nhiêu?\nc) Tính trọng lượng của vật 300 g. Biểu diễn trọng lượng ấy bằng một mũi tên với tỉ xích 1 cm ứng với 2 N: mũi tên hướng về đâu và dài bao nhiêu?\nd) Có bạn treo vật 3 kg rồi bỏ ra, lò xo dài 14 cm chứ không về 12 cm. Vì sao?',
        en: '**Problem 3** (1 point). The table gives the length of a spring with different masses hung on it (made-up). Take the weight as 10 times the number of kilograms.\na) Find the stretch of the spring with the 200 g mass.\nb) A 500 g mass is hung and the spring is still within its elastic limit. How long is the spring?\nc) Find the weight of the 300 g mass. Show this weight by an arrow, using the scale 1 cm for 2 N: which way does the arrow point and how long is it?\nd) Someone hangs 3 kg and takes it off again; the spring is then 14 cm long instead of 12 cm. Why?' },
      solution: { vi: '• a) Độ dãn = 15 − 12 = 3 cm (0,25 điểm)\n• b) Cứ thêm 100 g, lò xo dãn thêm 1,5 cm. Với 500 g, độ dãn là 5 × 1,5 = 7,5 cm nên lò xo dài 12 + 7,5 = 19,5 cm (0,25 điểm)\n• c) 300 g = 0,3 kg nên trọng lượng là 10 × 0,3 = 3 N. Mũi tên thẳng đứng, hướng xuống dưới, dài 3 : 2 = 1,5 cm (0,25 điểm)\n• d) Vật 3 kg quá nặng, kéo lò xo vượt giới hạn đàn hồi. Lò xo bị dãn hỏng nên không co về chiều dài ban đầu (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay tính đúng mà quên đơn vị, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Stretch = 15 − 12 = 3 cm (0.25 pts)\n• b) Each extra 100 g stretches it by 1.5 cm more. For 500 g the stretch is 5 × 1.5 = 7.5 cm, so the spring is 12 + 7.5 = 19.5 cm long (0.25 pts)\n• c) 300 g = 0.3 kg, so the weight is 10 × 0.3 = 3 N. The arrow is vertical, points down and is 3 : 2 = 1.5 cm long (0.25 pts)\n• d) 3 kg is too heavy and pulls the spring past its elastic limit. The spring is damaged and does not go back to its original length (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or right numbers without units, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figTable }
  ];

  KL.mockExams.register({
    id: 'khtn6-ghk2', course: 'khtn6', grade: 6, month: 3, final: 'mid', minutes: 60,
    title: { vi: 'Ôn giữa học kỳ 2 · Khoa học tự nhiên 6', en: 'Mid-semester 2 review · Grade 6 science' },
    scope: { vi: 'Chương VII–VIII: Đa dạng thế giới sống, Lực trong đời sống', en: 'Chapters VII–VIII: The diversity of life, Forces in everyday life' },
    intro: [{ vi: 'Đề ôn giữa học kỳ gồm 24 câu trắc nghiệm và 3 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'A mid-semester review with 24 multiple-choice questions and 3 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

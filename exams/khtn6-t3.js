/* Thi thử tháng 3 · Khoa học tự nhiên 6 (Kết nối tri thức): Chương VII, Bài 36–39 (động vật, đa dạng sinh học, tìm hiểu sinh vật
 * ngoài thiên nhiên) và Chương VIII, Bài 40–42 (lực, biểu diễn lực, biến dạng của lò xo).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc b6-animals, b6-biodiversity, b6-lab-field, p6-spring trong lessons/.
 * Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử". Chú thích "lỗi" cạnh phương án sai là nhầm lẫn mà phương án ấy bắt được.
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q03, q04, q07, q08, q11, q18, q19, q20, q21, tl1, tl2.
 * tests/exams-khtn6-t3.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#cbd5e1', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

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
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
  }
  function path(d, fill, stroke, w, cls) {
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Mũi tên từ (x1, y1) tới mũi nhọn (x2, y2). */
  function arrow(x1, y1, x2, y2, color, cls, w) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, w || 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 7, by + ux * 7], [bx + uy * 7, by - ux * 7]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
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
        s += '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label(cx, two ? cy - 13 : cy, v[0], v[1]) + (two ? label(cx, cy + 13, v[2], v[3]) : '') + '</g>';
      });
    });
    return s;
  }

  /* ---------- q01: tên gọi dễ gây nhầm ---------- */
  var figNames = fig(252, table([24, 104, 240, 376], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Con vật', 'Animal'], ['Nhóm', 'Group']],
    ['1', ['Cá ngựa', 'Seahorse'], ['Cá', 'Fish']], ['2', ['Cá sấu', 'Crocodile'], ['Bò sát', 'Reptile']],
    ['3', ['Cá heo', 'Dolphin'], ['Cá', 'Fish']], ['4', ['Mực', 'Squid'], ['Thân mềm', 'Mollusc']]
  ]), 'Bảng của Khoa. Dòng 1: cá ngựa, nhóm Cá. Dòng 2: cá sấu, nhóm Bò sát. Dòng 3: cá heo, nhóm Cá. Dòng 4: mực, nhóm Thân mềm.',
  'Khoa’s table. Row 1: seahorse, fish. Row 2: crocodile, reptile. Row 3: dolphin, fish. Row 4: squid, mollusc.');

  /* ---------- q03: giun đất và cuốn chiếu ---------- */
  var figLong = (function () {
    var s = '', i, x;
    s += path('M70,52 H300 a16,16 0 0 1 0,32 H70 a16,16 0 0 1 0,-32 Z', '#fecaca', RED, 3, 'body'); for (i = 0; i < 12; i++) s += line(76 + i * 20, 52, 76 + i * 20, 84, RED, 2, 'ring1');
    s += path('M70,140 H300 a16,16 0 0 1 0,32 H70 a16,16 0 0 1 0,-32 Z', '#d6d3d1', INK, 3, 'body');
    for (i = 0; i < 12; i++) { x = 76 + i * 20; s += line(x, 140, x, 172, INK, 2, 'ring2') + path('M' + x + ',172 l-7,11 l7,11', 'none', INK, 3, 'leg'); }
    s += path('M312,144 q12,-14 24,-10 M314,148 q14,-6 24,2', 'none', INK, 3) + circle(306, 151, 4, INK) + label(28, 68, '1', '', { size: 24, color: BLUE }) + label(28, 156, '2', '', { size: 24, color: BLUE });
    return fig(212, s, 'Hai con vật dài, thân đều có nhiều vòng. Con 1 trơn nhẵn bên dưới. Con 2 có hàng chân gập dọc theo thân.', 'Two long animals whose bodies both have many rings. Animal 1 is smooth underneath. Animal 2 has a row of bent legs along its body.');
  })();

  /* ---------- q04: số rệp trên hai luống ớt, 100 con = 40 đơn vị ---------- */
  var APHID = [[80, 45, 10], [80, 160, 320]];
  var figAphid = (function () {
    var X = function (t) { return 80 + t * 104; }, Y = function (v) { return 196 - v * 0.4; }, s = label(14, 22, 'Số con rệp', 'Number of aphids', { anchor: 'start' });
    [0, 100, 200, 300].forEach(function (v) { s += line(X(0), Y(v), X(2), Y(v), v ? GRID : INK, 2, 'grid') + label(X(0) - 12, Y(v), String(v), '', { anchor: 'end', weight: 500 }); });
    [['Lúc đầu', 'Start'], ['1 tuần', '1 week'], ['2 tuần', '2 weeks']].forEach(function (t, i) { s += label(X(i), 218, t[0], t[1], { weight: 500 }); });
    APHID.forEach(function (d, k) { var c = k ? RED : GREEN; s += path('M' + d.map(function (v, i) { return X(i) + ',' + f(Y(v)); }).join(' L'), 'none', c, 4, 'graph') + d.map(function (v, i) { return circle(X(i), Y(v), 6, c, null, k ? 'dotB' : 'dotA'); }).join(''); });
    return fig(236, s + label(344, 68, 'Luống B', 'Bed B', { color: RED }) + label(344, 186, 'Luống A', 'Bed A', { color: GREEN }), 'Đồ thị số con rệp trên hai luống ớt. Luống A: lúc đầu 80, sau 1 tuần 45, sau 2 tuần 10. Luống B: lúc đầu 80, sau 1 tuần 160, sau 2 tuần 320.',
      'A graph of aphids on two chilli beds. Bed A: 80 at the start, 45 after 1 week, 10 after 2 weeks. Bed B: 80 at the start, 160 after 1 week, 320 after 2 weeks.');
  })();

  /* ---------- q07: sinh vật thấy ở hai ao ---------- */
  var figPonds = (function () {
    var s = rect(14, 14, 180, 216, '#e0f2fe', BLUE, 'pond', 14) + rect(206, 14, 180, 216, '#e0f2fe', BLUE, 'pond', 14) + label(104, 38, 'Ao 1', 'Pond 1', { size: 22, color: BLUE }) + label(296, 38, 'Ao 2', 'Pond 2', { size: 22, color: BLUE });
    [['sen', 'lotus'], ['cá rô', 'perch'], ['ốc', 'snails'], ['tôm', 'shrimps']].forEach(function (v, i) { s += label(104, 74 + i * 34, v[0], v[1]); });
    [['bèo', 'duckweed'], ['cá rô', 'perch'], ['cua', 'crabs'], ['ốc', 'snails'], ['vịt', 'ducks']].forEach(function (v, i) { s += label(296, 74 + i * 34, v[0], v[1]); });
    return fig(244, s, 'Ao 1 có sen, cá rô, ốc, tôm. Ao 2 có bèo, cá rô, cua, ốc, vịt.', 'Pond 1 has lotus, perch, snails and shrimps. Pond 2 has duckweed, perch, crabs, snails and ducks.');
  })();

  /* ---------- q08: số loài theo độ cao, 1 loài = 1,8 đơn vị ---------- */
  var figHeight = (function () {
    var s = '';
    [[['Đỉnh núi', 'Top'], 15], [['Lưng núi', 'Middle'], 70], [['Chân núi', 'Foot'], 120]].forEach(function (v, i) { var y = 48 + i * 48; s += label(118, y + 17, v[0][0], v[0][1], { anchor: 'end' }) + rect(128, y, v[1] * 1.8, 34, '#86efac', GREEN, 'bar') + label(138 + v[1] * 1.8, y + 17, String(v[1]), '', { anchor: 'start' }); });
    return fig(200, s + line(128, 40, 128, 186, INK, 3) + label(14, 22, 'Số loài đếm được', 'Species counted', { anchor: 'start' }), 'Biểu đồ số loài đếm được trên một ngọn núi. Đỉnh núi 15, lưng núi 70, chân núi 120.', 'A chart of species counted on a mountain. Top 15, middle 70, foot 120.');
  })();

  /* ---------- q11: ba dấu vết nhặt được ---------- */
  var figTraces = (function () {
    var s = '', i;
    s += path('M74,170 Q34,110 84,34 Q118,96 74,170 Z', '#bfdbfe', BLUE, 3, 'feather') + line(66, 186, 84, 34, BLUE, 3); for (i = 0; i < 6; i++) s += line(81 - i * 2, 62 + i * 16, 60 - i * 1, 74 + i * 15, BLUE, 2) + line(81 - i * 2, 62 + i * 16, 98 - i * 2, 78 + i * 13, BLUE, 2);
    s += path('M186,40 Q250,60 196,96 Q150,128 214,176', 'none', AMBER, 26, 'skin') + path('M186,40 Q250,60 196,96 Q150,128 214,176', 'none', '#fef3c7', 21, 'skin') + path('M186,40 Q250,60 196,96 Q150,128 214,176', 'none', AMBER, 8, 'scales');
    s = s.replace('class="scales"', 'class="scales" stroke-dasharray="1 11"');
    s += path('M288,166 Q276,86 332,82 Q382,86 374,140 Q368,168 338,168 Z', '#e7e5e4', INK, 3, 'shell') + path('M330,130 q-10,-14 6,-18 q22,0 20,22 q-4,22 -28,20 q-26,-6 -22,-34 q6,-24 32,-24', 'none', INK, 3, 'spiral');
    ['1', '2', '3'].forEach(function (n, k) { s += label([74, 200, 330][k], 208, n, '', { size: 22, color: BLUE }); });
    return fig(228, s, 'Ba dấu vết nhặt được. Số 1: một chiếc lông có cuống dài, hai bên là phiến mỏng. Số 2: một lớp da khô dài, mỏng, phủ kín vảy nhỏ. Số 3: một chiếc vỏ cứng cuộn xoắn, bên trong trống.',
      'Three traces found. Number 1: a feather with a long shaft and thin vanes on both sides. Number 2: a long, thin, dry skin covered in small scales. Number 3: a hard coiled shell, empty inside.');
  })();

  /* ---------- q18: 1 ô = 40 đơn vị = 25 N ---------- */
  function gridBox(x0, y0, nx, ny, c) { var s = '', i; for (i = 0; i <= nx; i++) s += line(x0 + i * c, y0, x0 + i * c, y0 + ny * c, GRID, 2, 'gv'); for (i = 0; i <= ny; i++) s += line(x0, y0 + i * c, x0 + nx * c, y0 + i * c, GRID, 2, 'gh'); return s; }
  var figSled = (function () {
    var s = gridBox(20, 60, 9, 3, 40) + line(20, 26, 60, 26, INK, 3, 'unit') + line(20, 18, 20, 34, INK, 3) + line(60, 18, 60, 34, INK, 3) + label(74, 26, '25 N', '', { anchor: 'start' });
    s += rect(220, 80, 120, 60, '#fde68a', AMBER, 'box', 4) + line(20, 140, 380, 140, INK, 4) + arrow(220, 100, 100, 100, RED, 'force', 4) + circle(220, 100, 5, INK, null, 'origin');
    return fig(194, s, 'Lưới ô vuông, cạnh mỗi ô ứng với 25 N. Mũi tên lực có gốc ở mép trái của cái hộp, nằm ngang, chỉ sang trái, dài 3 ô.', 'A square grid; the side of each square stands for 25 N. The force arrow starts at the left edge of the box, lies flat, points left and is 3 squares long.');
  })();

  /* ---------- q19: hình của Kiều, 1 ô = 32 đơn vị = 20 N ---------- */
  var figTwo = (function () {
    var s = gridBox(24, 60, 11, 3, 32) + line(24, 26, 56, 26, INK, 3, 'unit') + line(24, 18, 24, 34, INK, 3) + line(56, 18, 56, 34, INK, 3) + label(70, 26, '20 N', '', { anchor: 'start' });
    s += rect(152, 92, 64, 32, '#fde68a', AMBER, 'box', 4) + arrow(152, 108, 88, 108, BLUE, 'f40', 4) + arrow(216, 108, 344, 108, RED, 'f60', 4) + circle(152, 108, 5, INK) + circle(216, 108, 5, INK);
    return fig(168, s + label(114, 82, '40 N', '', { color: BLUE }) + label(280, 82, '60 N', '', { color: RED }), 'Hình của Kiều trên lưới ô vuông, 1 ô ứng với 20 N. Từ cái hộp, mũi tên ghi 40 N chỉ sang trái, dài 2 ô; mũi tên ghi 60 N chỉ sang phải, dài 4 ô.',
      'Kieu’s drawing on a grid; 1 square stands for 20 N. From the box, the arrow marked 40 N points left and is 2 squares long; the arrow marked 60 N points right and is 4 squares long.');
  })();

  /* ---------- q20: hai lò xo trước và sau khi treo cùng một vật, 1 cm = 10 đơn vị ---------- */
  function spring(x, y, L, n) { var d = 'M' + x + ',' + y, i; for (i = 0; i < n; i++) d += ' L' + (x + (i % 2 ? -11 : 11)) + ',' + f(y + L * (i + 0.5) / n); return path(d + ' L' + x + ',' + f(y + L), 'none', SOFT, 3, 'spring') + line(x, y, x, y, SOFT, 1); }
  var figSprings = (function () {
    var s = line(14, 50, 386, 50, INK, 5);
    [[30, 10, 0], [128, 14, 1], [224, 6, 0], [316, 11, 1]].forEach(function (v) {
      s += spring(v[0], 50, v[1] * 10, 10) + (v[2] ? rect(v[0] - 16, 50 + v[1] * 10, 32, 30, '#93c5fd', BLUE, 'mass', 3) : '') + label(v[0] + 16, 50 + v[1] * 5, v[1] + ' cm', '', { anchor: 'start' });
    });
    return fig(236, s + label(92, 26, 'Lò xo I', 'Spring I', { color: BLUE }) + label(288, 26, 'Lò xo II', 'Spring II', { color: BLUE }), 'Hai lò xo, mỗi lò xo vẽ lúc chưa treo và lúc treo cùng một quả nặng. Lò xo I dài 10 cm, treo quả nặng thì dài 14 cm. Lò xo II dài 6 cm, treo quả nặng thì dài 11 cm.',
      'Two springs, each drawn empty and then with the same weight. Spring I is 10 cm long, then 14 cm with the weight. Spring II is 6 cm long, then 11 cm with the weight.');
  })();

  /* ---------- q21: bốn lực kế ---------- */
  var figMeters = fig(252, table([24, 150, 263, 376], [16, 60, 104, 148, 192, 236], [
    [['Lực kế', 'Meter'], ['GHĐ', 'Maximum'], ['ĐCNN', 'Division']],
    ['1', '5 N', ['0,1 N', '0.1 N']], ['2', '10 N', ['0,2 N', '0.2 N']], ['3', '50 N', '1 N'], ['4', '100 N', '2 N']
  ]), 'Bảng bốn lực kế. Lực kế 1: GHĐ 5 N, ĐCNN 0,1 N. Lực kế 2: GHĐ 10 N, ĐCNN 0,2 N. Lực kế 3: GHĐ 50 N, ĐCNN 1 N. Lực kế 4: GHĐ 100 N, ĐCNN 2 N.',
  'A table of four spring force meters. Meter 1: maximum 5 N, smallest division 0.1 N. Meter 2: 10 N, 0.2 N. Meter 3: 50 N, 1 N. Meter 4: 100 N, 2 N.');

  /* ---------- tl1: sổ quan sát ven ruộng ---------- */
  var figField = fig(212, table([14, 124, 200, 310, 386], [16, 61, 106, 151, 196], [
    [['Con vật', 'Animal'], ['Số con', 'Seen'], ['Con vật', 'Animal'], ['Số con', 'Seen']],
    [['Cào cào', 'Locust'], '12', ['Ốc', 'Snail'], '8'], [['Ếch', 'Frog'], '3', ['Cá rô', 'Perch'], '6'], [['Cò', 'Egret'], '1', ['Nhện', 'Spider'], '2']
  ]), 'Sổ quan sát ven ruộng. Cào cào 12 con, ếch 3 con, cò 1 con, ốc 8 con, cá rô 6 con, nhện 2 con.',
  'Field notes from the edge of a rice field. Locusts 12, frogs 3, egret 1, snails 8, perch 6, spiders 2.');

  /* ---------- tl2: chiều dài lò xo theo khối lượng treo ---------- */
  var SPR = [[0, 11], [100, 13], [200, 15], [300, 17], [400, 19], [500, 25]];
  var figLine = (function () {
    var X = function (m) { return 62 + m * 0.6; }, Y = function (l) { return 246 - (l - 9) * 12; }, s = label(14, 22, 'Chiều dài (cm)', 'Length (cm)', { anchor: 'start' }), v;
    for (v = 9; v <= 25; v += 2) s += line(X(0), Y(v), X(500), Y(v), v === 9 ? INK : GRID, 2, 'grid') + label(50, Y(v), String(v), '', { anchor: 'end', weight: 500 });
    for (v = 0; v <= 500; v += 100) s += line(X(v), Y(9), X(v), Y(25), v ? GRID : INK, 2) + label(X(v), 266, String(v), '', { weight: 500 });
    s += SPR.map(function (p) { return circle(X(p[0]), Y(p[1]), 6, BLUE, null, 'dot'); }).join('') + path('M' + SPR.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' L'), 'none', BLUE, 3, 'graph');
    return fig(308, s + label(212, 290, 'Khối lượng treo (g)', 'Mass hung (g)'), 'Đồ thị chiều dài lò xo. Treo 0 g: 11 cm; 100 g: 13 cm; 200 g: 15 cm; 300 g: 17 cm; 400 g: 19 cm; 500 g: 25 cm.',
      'A graph of spring length. 0 g: 11 cm; 100 g: 13 cm; 200 g: 15 cm; 300 g: 17 cm; 400 g: 19 cm; 500 g: 25 cm.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Động vật (Bài 36, 37)', en: 'Part 1 · Animals (Lessons 36, 37)' }, items: [
      q('q01', 'find-error', 'b6-animals', 2, 'Khoa xếp bốn con vật vào các nhóm như trong bảng. Dòng nào sai?', 'Khoa puts four animals into groups as in the table. Which row is wrong?', [
        o('Dòng 3', 'Row 3', 'Con vật này thở bằng phổi và nuôi con bằng sữa nên là thú.', 'This animal breathes with lungs and feeds its young with milk, so it is a mammal.'),
        o('Dòng 1', 'Row 1', 'Con này có dáng lạ, nhưng vẫn có vây và thở bằng mang. Con xét các dòng khác.', 'It has an odd shape, but it still has fins and breathes with gills. Check the other rows.'), // lỗi: xếp theo dáng
        o('Dòng 2', 'Row 2', 'Tên có chữ “cá”, nhưng con xem lớp vảy khô của nó. Con xét các dòng khác.', 'Look at its dry scales and the legs it walks with. Check the other rows.'), // lỗi: xếp theo tên
        o('Dòng 4', 'Row 4', 'Thân con này mềm, không có xương sống. Con xét các dòng khác.', 'Its body is soft and has no backbone. Check the other rows.') // lỗi: phải có vỏ mới là thân mềm
      ], 'Tên gọi và nơi sống dễ làm con nhầm. Muốn xếp nhóm, con xem cách thở, lớp da bên ngoài và cách nuôi con. Cá heo là thú.', 'Names and homes can mislead you. To sort animals, look at how they breathe, their outer covering and how they feed their young. A dolphin is a mammal.', figNames),
      q('q02', 'compute', 'b6-animals', 0, 'Rổ hải sản có 3 con cá nục, 5 con tôm, 4 con ghẹ, 6 con sò và 2 con mực. Trong rổ có bao nhiêu con thuộc nhóm Chân khớp?', 'A seafood basket has 3 mackerel, 5 shrimps, 4 swimming crabs, 6 clams and 2 squid. How many of them are arthropods?', [
        o('9 con', '9', 'Tôm và ghẹ đều có chân gồm nhiều đốt: 5 + 4 = 9.', 'Shrimps and crabs both have legs made of many joints: 5 + 4 = 9.'),
        o('17 con', '17', 'Số này gồm mọi con không có xương sống. Sò và mực có chân chia đốt không?', 'This counts everything without a backbone. Do clams and squid have jointed legs?'), // lỗi: không xương sống là chân khớp
        o('8 con', '8', 'Số này là các con thân mềm. Con tìm những con có chân chia đốt.', 'This counts the soft-bodied ones. Look for animals with jointed legs.'), // lỗi: nhầm với thân mềm
        o('5 con', '5', 'Con mới đếm một loài. Trong rổ còn loài nào cũng có chân chia đốt?', 'Only one kind is counted here. Which other kind has jointed legs?') // lỗi: bỏ sót ghẹ
      ], 'Cá nục có xương sống, thuộc nhóm Cá. Sò và mực là thân mềm. Tôm, ghẹ là chân khớp, cùng nhóm với châu chấu và nhện.', 'Mackerel have a backbone and are fish. Clams and squid are molluscs. Shrimps and crabs are arthropods, like locusts and spiders.'),
      q('q03', 'explain', 'b6-animals', 1, 'Cả hai con trong hình đều dài. Dấu hiệu nào cho biết con 2 là chân khớp, không phải giun đốt?', 'Both animals in the picture are long. Which sign shows that animal 2 is an arthropod and not a segmented worm?', [
        o('Có chân chia đốt', 'It has jointed legs', 'Giun đốt không có những chiếc chân gập như thế.', 'Segmented worms do not have bent legs like these.'),
        o('Thân có nhiều vòng', 'Its body has rings', 'Con xem lại con 1: thân nó có vòng không? Dấu hiệu chung thì không tách được hai nhóm.', 'Look at animal 1: does its body have rings? A shared sign cannot separate two groups.'), // lỗi: chọn dấu hiệu chung
        o('Không có xương sống', 'It has no backbone', 'Cả hai con đều như vậy. Con tìm điều chỉ con 2 có.', 'That is true of both. Look for something only animal 2 has.'), // lỗi: chọn dấu hiệu chung
        o('Thân có màu sẫm', 'Its body is dark', 'Màu sắc thay đổi theo từng loài. Con tìm một bộ phận chỉ con 2 có.', 'Colour changes from species to species. Look for a body part only animal 2 has.') // lỗi: xếp theo màu
      ], 'Con 1 là giun đất, con 2 là cuốn chiếu. Thân cả hai đều có nhiều đốt, nhưng chỉ cuốn chiếu có chân chia đốt.', 'Animal 1 is an earthworm and animal 2 is a millipede. Both have many body segments, but only the millipede has jointed legs.', figLong),
      q('q04', 'connect', 'b6-animals', 3, 'Rệp hút nhựa làm cây ớt héo. Luống A được thả bọ rùa, luống B thì không, hai luống được chăm như nhau (giả sử). Con rút ra điều gì từ đồ thị?', 'Aphids suck sap and make chilli plants wilt. Ladybirds were released on bed A but not on bed B; both beds got the same care (made-up data). What does the graph tell you?', [
        o('Bọ rùa giúp bớt rệp hại cây', 'Ladybirds cut down the harmful aphids', 'Chỉ luống có bọ rùa là số rệp giảm.', 'The number of aphids fell only on the bed with ladybirds.'),
        o('Bọ rùa làm rệp sinh ra nhiều hơn', 'Ladybirds make aphids multiply', 'Con xem lại luống nào có bọ rùa, rồi xem đường của luống ấy đi lên hay đi xuống.', 'Check which bed had ladybirds, then see whether its line goes up or down.'), // lỗi: đọc nhầm luống
        o('Rệp tự hết dù có bọ rùa hay không', 'Aphids go away with or without them', 'Nếu rệp tự hết thì luống B phải thế nào? Con đọc lại số cuối của luống ấy.', 'If aphids went away by themselves, what would bed B look like? Read its last number.'), // lỗi: bỏ qua luống đối chứng
        o('Hai luống có số rệp luôn bằng nhau', 'The two beds always had equal numbers', 'Hai luống chỉ bằng nhau ở lúc đầu. Con so tiếp ở tuần 1 và tuần 2.', 'They were equal only at the start. Compare weeks 1 and 2.') // lỗi: chỉ đọc điểm đầu
      ], 'Sau 2 tuần, luống A còn 10 con rệp, luống B có 320 con. Bọ rùa ăn rệp nên là con vật có ích cho người trồng cây.', 'After 2 weeks bed A had 10 aphids and bed B had 320. Ladybirds eat aphids, so they help people who grow plants.', figAphid),
      q('q05', 'real-world', 'b6-animals', 0, 'Muỗi đẻ trứng ở nước đọng, con non của muỗi sống trong nước ấy. Việc nào làm cho khu nhà con có ít muỗi sinh ra hơn?', 'Mosquitoes lay eggs in still water and their young live in it. Which action means fewer mosquitoes are born around your home?', [
        o('Đổ nước đọng trong chậu, lốp xe cũ', 'Empty still water from pots and old tyres', 'Không có nước đọng thì muỗi không có chỗ đẻ.', 'Without still water, mosquitoes have nowhere to breed.'),
        o('Mặc áo dài tay vào lúc trời chập tối', 'Wear long sleeves when it is getting dark', 'Cách này giúp con đỡ bị đốt. Nhưng muỗi có bớt đẻ không?', 'This helps you avoid bites. But do mosquitoes lay fewer eggs?'), // lỗi: nhầm tránh đốt với diệt chỗ đẻ
        o('Mắc màn cẩn thận trước khi đi ngủ', 'Hang a bed net carefully before sleeping', 'Màn chắn muỗi khi con ngủ. Con tìm việc động tới chỗ muỗi đẻ trứng.', 'A net keeps mosquitoes off while you sleep. Look for the action aimed at where they lay eggs.'), // lỗi: như trên
        o('Đặt thêm chậu nước cho sân nhà mát', 'Put more pots of water out to cool the yard', 'Chậu nước để yên nhiều ngày sẽ trở thành gì đối với muỗi?', 'What does a pot of water left for days become for mosquitoes?') // lỗi: không nối nước đọng với muỗi
      ], 'Muỗi có thể mang mầm bệnh từ người này sang người khác. Vừa bỏ nước đọng vừa ngủ màn thì phòng bệnh tốt hơn.', 'Mosquitoes can carry germs from person to person. Removing still water and also sleeping under a net protects you better.'),
      q('q06', 'explain', 'b6-animals', 2, 'Nhà Tú thả đàn vịt vào ruộng lúa đang lớn. Đàn vịt giúp ích gì cho cây lúa?', 'Tu’s family lets ducks into the growing rice field. How do the ducks help the rice?', [
        o('Ăn bớt ốc và sâu hại lúa', 'They eat snails and pests', 'Bớt con vật ăn lúa thì cây lớn tốt hơn.', 'With fewer animals eating the rice, it grows better.'),
        o('Thụ phấn cho hoa của lúa', 'They pollinate the rice flowers', 'Con nhớ lại con vật nào hay bay từ hoa này sang hoa kia.', 'Recall which animals fly from flower to flower.'), // lỗi: gán việc của ong
        o('Thải ra oxygen cho cây lúa', 'They give out oxygen for the rice', 'Vịt hít khí nào vào? Sinh vật nào thải ra khí ấy khi có nắng?', 'Which gas do ducks breathe in? Which living things give it out in sunlight?'), // lỗi: nhầm với quang hợp
        o('Đào hang sâu cho đất tơi xốp', 'They dig deep tunnels in the soil', 'Vịt sục bùn ở trên mặt chứ không đào hang. Con nhớ lại con vật dài sống trong đất.', 'Ducks stir the mud on top but do not tunnel. Recall a long animal living in the soil.') // lỗi: gán việc của giun đất
      ], 'Loài này là thức ăn của loài kia. Vịt ăn ốc và sâu, còn con người lấy trứng và thịt vịt.', 'One species is food for another. Ducks eat snails and pests, and people get eggs and meat from ducks.')
    ] },
    { title: { vi: 'Phần 2 · Đa dạng sinh học, tìm hiểu ngoài thiên nhiên (Bài 38, 39)', en: 'Part 2 · Biodiversity and exploring outdoors (Lessons 38, 39)' }, items: [
      q('q07', 'compute', 'b6-biodiversity', 1, 'Hình ghi các loài lớp con thấy ở hai ao. Tính chung cả hai ao, lớp con gặp bao nhiêu loài khác nhau?', 'The picture lists the species your class saw in two ponds. How many different species did you see in both ponds together?', [
        o('7 loài', '7 species', 'Có 4 + 5 = 9 tên, nhưng hai loài được ghi ở cả hai ao: 9 − 2 = 7.', 'There are 4 + 5 = 9 names, but two species are listed in both ponds: 9 − 2 = 7.'),
        o('9 loài', '9 species', 'Số này cộng hết các tên. Có loài nào bị đếm hai lần không?', 'This adds up all the names. Is any species counted twice?'), // lỗi: đếm trùng
        o('5 loài', '5 species', 'Số này chỉ là số loài ở ao 2. Ao 1 còn loài nào mà ao 2 không có?', 'This is only pond 2. Which species does pond 1 have that pond 2 lacks?'), // lỗi: chỉ đếm một ao
        o('2 loài', '2 species', 'Số này là số loài có ở cả hai ao. Đề hỏi tất cả các loài khác nhau.', 'This is the number found in both ponds. The question asks about all the different species.') // lỗi: đếm loài chung
      ], 'Khi nói về đa dạng sinh học, con đếm số loài khác nhau. Một loài gặp ở nhiều chỗ vẫn chỉ tính là một.', 'For biodiversity you count different species. A species met in many places still counts as one.', figPonds),
      q('q08', 'explain', 'b6-biodiversity', 3, 'Càng lên cao trời càng lạnh, gió càng mạnh. Biểu đồ ghi số loài đếm được ở một ngọn núi (giả sử). Lời giải thích nào hợp lí nhất?', 'Higher up, it gets colder and windier. The chart shows the species counted on a mountain (made-up data). Which explanation makes the most sense?', [
        o('Trên đỉnh khắc nghiệt nên ít loài sống được', 'The top is harsh, so few species can live there', 'Nơi quá lạnh có ít loài chịu được, giống vùng gần cực.', 'Few species can stand a very cold place, just as near the poles.'),
        o('Trên đỉnh gần Mặt Trời nên nóng, ít loài', 'The top is near the Sun, so it is too hot', 'Con đọc lại câu đầu của đề: lên cao thì nóng lên hay lạnh đi?', 'Read the first sentence again: does it get hotter or colder higher up?'), // lỗi: cao là gần Mặt Trời
        o('Trên đỉnh quá lạnh nên không có loài nào', 'The top is so cold that nothing lives there', 'Con đọc lại cột của đỉnh núi: số ấy có bằng 0 không?', 'Read the bar for the top again: is it zero?'), // lỗi: khắc nghiệt là không có sự sống
        o('Ở đâu cũng có số loài như nhau, chỉ đếm sai', 'All places have equal numbers; the count is wrong', 'Ba số chênh nhau rất nhiều. Con nghĩ xem ba nơi khác nhau ở điều gì.', 'The three numbers are very different. What is different about the three places?') // lỗi: bỏ qua môi trường
      ], 'Mỗi môi trường sống có những loài riêng. Nơi ấm và đủ nước thường nhiều loài hơn nơi quá lạnh hoặc quá khô.', 'Every habitat has its own species. Warm places with enough water usually have more species than very cold or very dry ones.', figHeight),
      q('q09', 'real-world', 'b6-biodiversity', 2, 'Nhà Quân nuôi một con rùa tai đỏ. Đây là loài từ nước ngoài, có thể giành thức ăn và chỗ ở của rùa nước ta. Nhà Quân không nuôi được nữa thì nên làm gì?', 'Quan’s family has a red-eared slider, a foreign turtle that can take food and space from Vietnam’s own turtles. They can no longer keep it. What should they do?', [
        o('Nhờ người lớn tìm nơi nhận nuôi nó', 'Have an adult find someone to take it in', 'Con rùa được chăm sóc, còn rùa ở hồ không bị giành chỗ.', 'It is looked after, and the turtles in the lake keep their space.'),
        o('Thả xuống hồ để hồ có thêm một loài', 'Put it in a lake to add one more species', 'Lúc đầu hồ thêm một loài. Nhưng về sau rùa sẵn có trong hồ sẽ ra sao?', 'The lake gains a species at first. But what happens later to the turtles already there?'), // lỗi: thêm loài luôn tốt
        o('Mang vào rừng thả cho nó được tự do', 'Release it in a forest so it can be free', 'Trong rừng cũng có các loài đang sống. Con đọc lại điều đề nói về loài rùa này.', 'Other species already live in the forest. Read again what the question says about this turtle.'), // lỗi: thả đâu cũng là giúp
        o('Bán cho người muốn thả nó ra sông', 'Sell it to someone who will put it in a river', 'Người khác thả thì con rùa vẫn ra tới sông. Kết quả có khác không?', 'If someone else releases it, it still gets into the river. Is the result any different?') // lỗi: người khác làm thì không sao
      ], 'Loài lạ có thể lấn át các loài sẵn có, như ốc bươu vàng phá lúa ở nước ta. Vì vậy không thả vật nuôi ra thiên nhiên.', 'Foreign species can crowd out local ones, like the golden apple snail that damages rice in Vietnam. So never release pets into the wild.'),
      q('q10', 'what-if', 'b6-biodiversity', 0, 'Khu rừng rộng 60 ha. Giả sử mỗi năm trồng thêm 5 ha, bị chặt 5 ha và cháy mất 3 ha. Nếu từ nay không ai chặt nữa, còn việc trồng và cháy vẫn như cũ, thì sau 4 năm rừng rộng bao nhiêu?', 'A forest covers 60 ha. Suppose each year 5 ha are planted, 5 ha are cut down and 3 ha burn. If cutting stops now but planting and fires go on as before, how big is the forest after 4 years?', [
        o('68 ha', '68 ha', 'Mỗi năm rừng thêm 5 − 3 = 2 (ha). Sau 4 năm thêm 8 ha.', 'Each year the forest gains 5 − 3 = 2 (ha). After 4 years it gains 8 ha.'),
        o('48 ha', '48 ha', 'Số này vẫn trừ phần bị chặt. Con đọc lại điều gì đã dừng.', 'This still takes away the cutting. Read again what has stopped.'), // lỗi: 60 − 3 × 4
        o('80 ha', '80 ha', 'Số này chỉ tính phần trồng thêm. Mỗi năm rừng còn mất đi phần nào?', 'This counts only the planting. What does the forest still lose each year?'), // lỗi: 60 + 5 × 4
        o('62 ha', '62 ha', 'Đây là kết quả sau một năm. Đề hỏi sau 4 năm.', 'This is after one year. The question asks about 4 years.') // lỗi: 60 + 2
      ], 'Mỗi năm thêm 5 ha, mất 3 ha, vậy sau 4 năm rừng rộng 60 + 2 × 4 = 68 (ha). Dừng chặt phá thì rừng mới có cơ hội rộng ra.', 'Each year adds 5 ha and loses 3 ha, so after 4 years the forest is 60 + 2 × 4 = 68 (ha). Once cutting stops, the forest has a chance to grow.'),
      q('q11', 'connect', 'b6-lab-field', 1, 'Đi dạo ven suối, nhóm Nhi thấy ba dấu vết như hình. Chúng lần lượt là của những nhóm động vật nào?', 'By a stream, Nhi’s group finds the three traces in the picture. Which animal groups left them, in order?', [
        o('Chim, bò sát, thân mềm', 'Bird, reptile, mollusc', 'Lông vũ, lớp da có vảy khô và chiếc vỏ xoắn là dấu hiệu của ba nhóm ấy.', 'A feather, a skin with dry scales and a coiled shell are signs of these three groups.'),
        o('Thú, bò sát, thân mềm', 'Mammal, reptile, mollusc', 'Hai dấu vết sau thì đúng. Lông của thú là sợi mảnh, có phiến ở hai bên không?', 'The last two are right. Mammal hair is a thin thread. Does it have vanes on both sides?'), // lỗi: lông vũ với lông mao
        o('Chim, cá, thân mềm', 'Bird, fish, mollusc', 'Dấu vết số 2 là cả một lớp da khô dài. Con vật nào lột da như vậy trên cạn?', 'Trace 2 is a whole long dry skin. Which kind of animal sheds such a skin on land?'), // lỗi: có vảy là cá
        o('Chim, bò sát, chân khớp', 'Bird, reptile, arthropod', 'Hai dấu vết đầu thì đúng. Vỏ xoắn như số 3 con hay gặp ở con vật có chân chia đốt không?', 'The first two are right. Do animals with jointed legs have a coiled shell like number 3?') // lỗi: vỏ cứng nào cũng là chân khớp
      ], 'Không gặp con vật, con vẫn đoán được nhóm nhờ dấu vết: số 1 là lông chim, số 2 là xác rắn lột, số 3 là vỏ ốc. Con chỉ nhìn và chụp ảnh, không chạm tay.', 'Even without seeing the animal you can work out its group from traces: 1 is a bird’s feather, 2 a shed snake skin, 3 a snail shell. Just look and take photos; do not touch.', figTraces),
      q('q12', 'what-if', 'b6-lab-field', 3, 'Vân chụp một con vật ven suối. Ảnh mờ, chỉ thấy rõ thân có vảy. Cá và bò sát đều có con mang vảy. Vân nên ghi vào sổ thế nào?', 'Van takes a photo of an animal by a stream. It is blurred and shows only that the body has scales. Both fish and reptiles can have scales. What should Van write?', [
        o('“Thân có vảy, chưa chắc nhóm nào”', '“Has scales; group not certain yet”', 'Ghi đúng điều đã thấy, phần còn thiếu thì để tìm hiểu thêm.', 'Write what was seen and leave the rest to find out later.'),
        o('“Là cá, vì con vật này ở gần nước”', '“A fish, because it was near water”', 'Rắn và rùa cũng hay ở gần nước. Con đọc lại dấu hiệu nào thật sự nhìn thấy.', 'Snakes and turtles are often near water too. Which sign was really seen?'), // lỗi: xếp theo nơi gặp
        o('“Là bò sát, vì bò sát mới có vảy”', '“A reptile, as only reptiles have scales”', 'Con đọc lại đề: có mấy nhóm mang vảy?', 'Read the question again: how many groups can have scales?'), // lỗi: bỏ qua nhóm khác
        o('Bỏ trống, vì ảnh mờ là vô ích', 'Leave it blank, as a blurred photo is useless', 'Ảnh vẫn cho biết một điều. Con nghĩ cách giữ lại điều ấy.', 'The photo still tells one thing. How can that be kept?') // lỗi: vứt cả dữ kiện có ích
      ], 'Khi thiếu dấu hiệu, con ghi điều đã thấy và để “chưa chắc”. Lần sau con xem thêm có vây hay có chân, thở ở đâu.', 'When signs are missing, write what you saw and add “not certain”. Next time check for fins or legs and where it breathes.'),
      q('q13', 'find-error', 'b6-lab-field', 0, 'Nhóm Kim đếm được 14 con chim ở vườn A lúc 6 giờ sáng. Nhóm Đạt đếm được 5 con ở vườn B lúc 12 giờ trưa nắng gắt. Hai nhóm đều đếm 10 phút, rồi viết: “Vườn A nhiều chim hơn.” Vì sao kết luận này chưa chắc?', 'Kim’s group counts 14 birds in garden A at 6 a.m. Dat’s group counts 5 in garden B at noon in strong sun. Both count for 10 minutes and write, “Garden A has more birds.” Why is this not certain?', [
        o('Hai vườn được đếm vào hai buổi khác nhau', 'The gardens were counted at different times of day', 'Trưa nắng, chim có thể trốn vào chỗ mát nên khó thấy.', 'At noon birds may hide in the shade and be hard to see.'),
        o('Hai nhóm đếm trong khoảng thời gian khác nhau', 'The groups counted for different lengths of time', 'Con đọc lại đề: mỗi nhóm đếm mấy phút?', 'Read again: how many minutes did each group count?'), // lỗi: đọc nhầm điều kiện
        o('Số chim ở vườn B thật ra lớn hơn ở vườn A', 'Garden B really has more birds than garden A', 'Chưa đủ căn cứ để nói vậy. Con tìm điều kiện khác nhau giữa hai lần đếm.', 'There is no evidence for that. Look for what was different between the two counts.'), // lỗi: chưa chắc nghĩa là ngược lại
        o('Mỗi vườn cần có đủ hai nhóm cùng đếm một lúc', 'Both groups must count in each garden together', 'Một nhóm vẫn đếm được. Điều quan trọng là hai lần đếm phải giống nhau ở những điểm nào?', 'One group can count well enough. In what ways must the two counts be alike?') // lỗi: nhầm số người với điều kiện
      ], 'Muốn so hai nơi, con giữ các điều kiện giống nhau: cùng giờ, cùng thời gian đếm. Hai nhóm nên đếm lại lúc 6 giờ sáng ở cả hai vườn.', 'To compare two places, keep conditions the same: same hour, same counting time. The groups should count again at 6 a.m. in both gardens.'),
      q('q14', 'real-world', 'b6-lab-field', 2, 'Trong bụi cây, nhóm con gặp một tổ chim có ba con chim non, chim mẹ vừa bay đi. Nhóm nên quan sát thế nào?', 'In a bush, your group finds a nest with three chicks; the mother has just flown away. How should you observe them?', [
        o('Lùi ra xa, xem bằng ống nhòm một lúc rồi đi', 'Step back, watch through binoculars for a while, then go', 'Đứng xa thì chim mẹ dễ quay về với con.', 'From a distance, the mother can come back more easily.'),
        o('Bế từng con chim non ra để đo và chụp ảnh', 'Lift each chick out to measure and photograph it', 'Chim non dễ bị đau và hoảng sợ. Con chọn cách không chạm vào con vật.', 'Chicks are easily hurt and frightened. Choose a way without touching them.'), // lỗi: muốn quan sát phải bắt
        o('Mang cả tổ về lớp nuôi cho chim khỏi đói', 'Take the nest back to class so they do not go hungry', 'Chim mẹ vừa bay đi, có thể là để tìm mồi. Mang tổ đi thì chim mẹ về sẽ thấy gì?', 'The mother has just left, maybe to find food. What will she find when she returns?'), // lỗi: giúp bằng cách bắt về
        o('Đứng sát tổ chờ chim mẹ về để nhìn cho rõ', 'Stand by the nest until the mother comes, to see well', 'Thấy có người ngay cạnh tổ, chim mẹ có dám về không?', 'Would the mother dare return with people right beside the nest?') // lỗi: không nghĩ tới con vật bị quấy rầy
      ], 'Quan sát ngoài thiên nhiên là nhìn mà không làm hại, không quấy rầy. Ống nhòm giúp con nhìn rõ từ xa.', 'Observing nature means looking without harming or disturbing. Binoculars let you see clearly from far away.')
    ] },
    { title: { vi: 'Phần 3 · Lực, biểu diễn lực, lò xo (Bài 40–42)', en: 'Part 3 · Forces, force arrows and springs (Lessons 40–42)' }, items: [
      q('q15', 'explain', 'p6-spring', 1, 'Quả cầu lông bay tới, vợt đánh trúng: lưới vợt lõm vào, quả cầu bật ngược trở lại. Các lực lúc ấy đã gây ra điều gì?', 'A shuttlecock flies in and the racket hits it: the strings bend inwards and the shuttlecock flies back. What did the forces do at that moment?', [
        o('Lưới bị biến dạng, quả cầu đổi hướng', 'The strings changed shape, the shuttlecock changed direction', 'Lưới lõm vào là đổi hình dạng, cầu bật lại là đổi hướng.', 'The strings bending is a change of shape; flying back is a change of direction.'),
        o('Chỉ có quả cầu chịu lực, lưới thì không', 'Only the shuttlecock felt a force, not the strings', 'Lưới lõm vào thì phải có gì ép lên nó. Con xét lại cả hai vật.', 'If the strings bend, something pressed on them. Think about both objects.'), // lỗi: chỉ vật bay mới chịu lực
        o('Lưới bị biến dạng, quả cầu không đổi gì', 'The strings changed shape, the shuttlecock did not change', 'Trước khi chạm vợt cầu bay về phía nào? Sau đó thì sao?', 'Which way did the shuttlecock fly before the hit? And after?'), // lỗi: bỏ qua đổi hướng
        o('Quả cầu nhẹ nên không cần lực cũng bật lại', 'It is so light that it flies back without a force', 'Nếu không có vợt thì cầu có tự quay lại không?', 'Would it turn back by itself without the racket?') // lỗi: vật nhẹ không cần lực
      ], 'Lực có thể làm vật thay đổi tốc độ, đổi hướng chuyển động hoặc biến dạng. Có khi cùng lúc xảy ra nhiều điều.', 'A force can change an object’s speed, direction or shape. Sometimes several of these happen at once.'),
      q('q16', 'explain', 'p6-spring', 3, 'Trường hợp nào là lực không tiếp xúc?', 'Which of these is a non-contact force?', [
        o('Trái Đất kéo giọt mưa rơi xuống', 'The Earth pulls a raindrop down', 'Giọt mưa còn ở trên không mà vẫn bị kéo xuống.', 'The raindrop is still in the air and is pulled down all the same.'),
        o('Búa đóng chiếc đinh vào tấm gỗ', 'A hammer drives a nail into wood', 'Đầu búa có chạm vào mũ đinh không?', 'Does the hammer touch the head of the nail?'), // lỗi: lực mạnh là không tiếp xúc
        o('Gió làm chiếc chong chóng quay', 'The wind turns a pinwheel', 'Con không nhìn thấy gió, nhưng không khí có chạm vào cánh chong chóng không?', 'You cannot see the wind, but does the air touch the pinwheel?'), // lỗi: không thấy là không chạm
        o('Nước suối đẩy chiếc bè tre trôi đi', 'A stream carries a bamboo raft along', 'Nước ở ngay sát dưới bè. Con xét lại chỗ hai vật gặp nhau.', 'The water is right under the raft. Think about where the two meet.') // lỗi: chất lỏng không tính là chạm
      ], 'Con hỏi: vật gây ra lực có chạm vào vật chịu lực không? Gió và nước đều chạm vào vật nên là lực tiếp xúc.', 'Ask: does the thing causing the force touch the thing it acts on? Wind and water both touch the object, so those are contact forces.'),
      q('q17', 'find-error', 'p6-spring', 2, 'Khôi ấn ngón tay vào cục đất nặn. Cục đất lõm xuống nhưng vẫn nằm yên trên bàn. Khôi nói: “Nó không chạy đi đâu, nên không có lực nào tác dụng lên nó.” Khôi quên điều gì?', 'Khoi presses a finger into a lump of clay. It dents but stays where it is on the table. Khoi says, “It did not go anywhere, so no force acted on it.” What did Khoi forget?', [
        o('Lực còn có thể làm vật đổi hình dạng', 'A force can also change the shape of an object', 'Vết lõm cho thấy ngón tay đã ép lên cục đất.', 'The dent shows that the finger pressed on the clay.'),
        o('Đất nặn mềm thì không chịu lực nào', 'Soft clay does not feel any force', 'Nếu không chịu lực thì vết lõm do đâu mà có?', 'If it felt no force, where did the dent come from?'), // lỗi: vật mềm không chịu lực
        o('Lực chỉ có khi vật chuyển động nhanh', 'Forces exist only when things move fast', 'Con thử ép hai bàn tay vào nhau: tay đứng yên mà có thấy lực không?', 'Press your palms together: they stay still, but do you feel a force?'), // lỗi: lực gắn với chuyển động
        o('Ngón tay chỉ tạo ra lực khi đang kéo', 'A finger makes a force only when it pulls', 'Lực là sự đẩy hoặc sự kéo. Ấn thuộc loại nào?', 'A force is a push or a pull. Which of these is pressing?') // lỗi: đẩy không phải là lực
      ], 'Vật nằm yên vẫn có thể đang chịu lực. Dấu hiệu là nó bị lõm, cong, dãn hay bẹp.', 'An object at rest can still have forces on it. The sign is that it dents, bends, stretches or flattens.'),
      q('q18', 'compute', 'p6-spring', 0, 'Mũi tên đỏ biểu diễn lực kéo cái hộp. Lực ấy có độ lớn bao nhiêu niutơn?', 'The red arrow shows the force pulling the box. How big is the force, in newtons?', [
        o('75 N', '75 N', 'Mũi tên dài 3 ô, mỗi ô ứng với 25 N.', 'The arrow is 3 squares long and each square stands for 25 N.'),
        o('3 N', '3 N', 'Đây là số ô. Con xem mỗi ô ứng với bao nhiêu niutơn.', 'This is the number of squares. How many newtons does each square stand for?'), // lỗi: đọc số ô
        o('28 N', '28 N', 'Số này cộng số ô với 25. Ba ô thì ứng với mấy lần 25 N?', 'This adds the squares to 25. How many lots of 25 N do three squares make?'), // lỗi: 25 + 3
        o('100 N', '100 N', 'Số này ứng với 4 ô. Con đếm khoảng ô từ gốc tới đầu nhọn, không đếm vạch.', 'This matches 4 squares. Count the spaces from the tail to the tip, not the lines.') // lỗi: đếm vạch, 4 × 25
      ], 'Độ lớn = số ô × số niutơn của mỗi ô: 3 × 25 = 75 (N). Lực này có phương nằm ngang, chiều từ phải sang trái.', 'Size = number of squares × newtons per square: 3 × 25 = 75 (N). This force is horizontal and points from right to left.', figSled),
      q('q19', 'find-error', 'p6-spring', 3, 'Kiều vẽ hai lực tác dụng lên cái hộp: 40 N sang trái và 60 N sang phải. Kiều cần sửa gì cho đúng tỉ xích trong hình?', 'Kieu draws two forces on a box: 40 N to the left and 60 N to the right. What must Kieu correct to match the scale shown?', [
        o('Vẽ mũi tên 60 N ngắn đi 1 ô', 'Make the 60 N arrow 1 square shorter', '60 : 20 = 3 (ô), mà hình đang vẽ 4 ô.', '60 : 20 = 3 squares, but the drawing has 4.'),
        o('Vẽ mũi tên 60 N dài thêm 1 ô', 'Make the 60 N arrow 1 square longer', 'Con tính 60 N cần mấy ô, rồi so với số ô đang có.', 'Work out how many squares 60 N needs, then compare with the drawing.'), // lỗi: sửa ngược
        o('Vẽ mũi tên 40 N dài thêm 1 ô', 'Make the 40 N arrow 1 square longer', '40 N cần mấy ô? Con đếm lại mũi tên bên trái.', 'How many squares does 40 N need? Count the left arrow again.'), // lỗi: sửa mũi tên đúng
        o('Vẽ hai mũi tên dài bằng nhau', 'Make both arrows the same length', 'Hai lực có độ lớn khác nhau thì hai mũi tên có dài bằng nhau được không?', 'If the forces have different sizes, can the arrows be equally long?') // lỗi: độ dài không theo độ lớn
      ], 'Trong cùng một hình, mọi mũi tên phải theo một tỉ xích. Lực 40 N dài 2 ô, lực 60 N dài 3 ô.', 'Within one drawing all arrows must follow the same scale. 40 N is 2 squares long and 60 N is 3 squares long.', figTwo),
      q('q20', 'compute', 'p6-spring', 1, 'Treo cùng một quả nặng vào hai lò xo. Lò xo nào dãn nhiều hơn, và dãn bao nhiêu?', 'The same weight is hung on two springs. Which spring stretches more, and by how much?', [
        o('Lò xo II, dãn 5 cm', 'Spring II, by 5 cm', 'Lò xo II: 11 − 6 = 5 (cm). Lò xo I: 14 − 10 = 4 (cm).', 'Spring II: 11 − 6 = 5 (cm). Spring I: 14 − 10 = 4 (cm).'),
        o('Lò xo I, dãn 14 cm', 'Spring I, by 14 cm', 'Số này là cả chiều dài khi treo. Con trừ đi chiều dài ban đầu.', 'This is the whole length with the weight. Take away the starting length.'), // lỗi: nhầm chiều dài với độ dãn
        o('Lò xo I, dãn 4 cm', 'Spring I, by 4 cm', 'Độ dãn của lò xo I tính đúng. Con tính tiếp cho lò xo II rồi mới so.', 'The stretch of spring I is right. Work out spring II as well before comparing.'), // lỗi: quên so với lò xo II
        o('Lò xo II, dãn 11 cm', 'Spring II, by 11 cm', 'Số này đã gồm cả chiều dài lúc chưa treo. Con tìm phần dài thêm.', 'This includes the length before hanging. Find only the extra part.') // lỗi: nhầm chiều dài với độ dãn
      ], 'Độ dãn bằng chiều dài khi treo vật trừ chiều dài ban đầu. Lò xo dài hơn chưa chắc dãn nhiều hơn.', 'Stretch = length with the weight minus starting length. A longer spring does not always stretch more.', figSprings),
      q('q21', 'real-world', 'p6-spring', 1, 'Nhóm Thảo ước lượng lực cần đo khoảng 8 N và muốn đọc được số thật sát. Nên chọn lực kế nào trong bảng?', 'Thao’s group estimates the force to be about 8 N and wants a close reading. Which force meter in the table should they choose?', [
        o('Lực kế 2', 'Meter 2', 'GHĐ lớn hơn 8 N, mà mỗi vạch chỉ ứng với 0,2 N.', 'Its maximum is above 8 N, and each division is only 0.2 N.'),
        o('Lực kế 1', 'Meter 1', 'Mỗi vạch rất nhỏ, nhưng số lớn nhất của nó có tới 8 N không?', 'Its divisions are very fine, but does its maximum reach 8 N?'), // lỗi: chỉ xét ĐCNN
        o('Lực kế 3', 'Meter 3', 'Lực kế này đo được, nhưng mỗi vạch là 1 N. Có cái nào đo được mà vạch nhỏ hơn không?', 'It can measure this, but each division is 1 N. Is there one that also works and has finer divisions?'), // lỗi: chỉ xét GHĐ
        o('Lực kế 4', 'Meter 4', 'Vạch của lực kế này cách nhau 2 N, lực 8 N chỉ lệch vài vạch. Con tìm cái đọc được kĩ hơn.', 'Its divisions are 2 N apart, so 8 N moves only a few marks. Find one that reads more closely.') // lỗi: càng to càng tốt
      ], 'Con chọn GHĐ lớn hơn lực cần đo, rồi trong số đó lấy cái có ĐCNN nhỏ nhất. Đo quá GHĐ thì lò xo bên trong có thể hỏng.', 'Pick a maximum above the force you expect, then the smallest division among those. Going past the maximum can damage the spring inside.', figMeters),
      q('q22', 'connect', 'p6-spring', 0, 'Bình treo chiếc cốc vào lò xo để làm cân. Cho 5 viên bi, mỗi viên 20 g vào cốc thì lò xo dài thêm 10 cm. Lấy bi ra, cho chùm chìa khoá vào thì lò xo dài thêm 6 cm. Chùm chìa khoá có khối lượng bao nhiêu? (Lò xo chưa quá giới hạn.)', 'Binh hangs a cup on a spring to make a scale. With 5 marbles of 20 g each in the cup, the spring gets 10 cm longer. With a bunch of keys instead, it gets 6 cm longer. What is the mass of the keys? (The spring is within its limit.)', [
        o('60 g', '60 g', 'Năm viên bi là 100 g, dãn 10 cm, vậy mỗi 1 cm ứng với 10 g.', 'Five marbles are 100 g and stretch it 10 cm, so each 1 cm stands for 10 g.'),
        o('120 g', '120 g', 'Số này coi mỗi 1 cm ứng với một viên bi. Năm viên làm dãn mấy xăng-ti-mét?', 'This treats 1 cm as one marble. How many centimetres do five marbles make?'), // lỗi: 6 × 20
        o('6 g', '6 g', 'Đây là số xăng-ti-mét. Con tìm xem 1 cm ứng với bao nhiêu gam.', 'This is the number of centimetres. Find how many grams 1 cm stands for.'), // lỗi: đọc cm thành g
        o('96 g', '96 g', 'Số này lấy 100 trừ 4. Lò xo dãn bớt 4 cm thì khối lượng bớt 4 g hay nhiều hơn?', 'This takes 4 from 100. If it stretches 4 cm less, is the mass 4 g less or more than that?') // lỗi: 100 − (10 − 6)
      ], 'Khối lượng bi là 5 × 20 = 100 (g). Mỗi 1 cm ứng với 100 : 10 = 10 (g), nên chùm chìa khoá là 6 × 10 = 60 (g).', 'The marbles have a mass of 5 × 20 = 100 (g). Each 1 cm stands for 100 : 10 = 10 (g), so the keys are 6 × 10 = 60 (g).')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 36–39 · 6 loài, 3 có xương sống, 3 không
    { id: 'tl1', points: 1.5, review: 'b6-animals',
      prompt: { vi: '**Bài 1** (1,5 điểm). Bảng ghi các con vật nhóm con thấy ở một thửa ruộng, mỗi tên là một loài (giả sử).\na) Nhóm con gặp bao nhiêu loài động vật? Loài nào nhiều con nhất?\nb) Kể tên các con có xương sống và nhóm của từng con.\nc) Các con không có xương sống thuộc những nhóm nào?\nd) Cào cào ăn lúa, ếch và cò ăn cào cào. Nếu bắt hết ếch và cò thì ruộng lúa dễ gặp chuyện gì? Vì sao?\ne) Nêu một việc nên làm khi quan sát con vật ngoài ruộng để không làm hại chúng.',
        en: '**Problem 1** (1.5 points). The table lists the animals your group saw at a rice field; each name is one species (made-up data).\na) How many animal species did you see? Which species had the most animals?\nb) Name the animals with a backbone and the group of each.\nc) Which groups do the animals without a backbone belong to?\nd) Locusts eat rice; frogs and egrets eat locusts. If all the frogs and egrets were caught, what would probably happen to the rice? Why?\ne) Name one thing to do when observing animals in the field so that you do not harm them.' },
      solution: { vi: '• a) Có **6 loài**. Cào cào nhiều nhất, 12 con (0,25 điểm)\n• b) Ếch: **lưỡng cư**. Cò: **chim**. Cá rô: **cá** (0,25 điểm)\n• c) Cào cào và nhện: **chân khớp**. Ốc: **thân mềm** (0,25 điểm)\n• d) Lúa dễ bị ăn hại nhiều hơn (0,25 điểm)\n• Vì không còn con vật ăn cào cào, cào cào sẽ đông lên (0,25 điểm)\n• e) Ví dụ: đứng xa nhìn, không bắt giữ lâu, xem xong thả về đúng chỗ (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) There are **6 species**. Locusts are the most common, with 12 (0.25 pts)\n• b) Frog: **amphibian**. Egret: **bird**. Perch: **fish** (0.25 pts)\n• c) Locusts and spiders: **arthropods**. Snails: **molluscs** (0.25 pts)\n• d) The rice would probably be eaten more (0.25 pts)\n• With nothing eating the locusts, there would be more and more of them (0.25 pts)\n• e) For example: watch from a distance, do not keep animals long, put them back in the same place (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figField },
    // tl2 · Bài 40–42 · mỗi 100 g dãn 2 cm; 16 cm ứng với 250 g; 6 N dài 3 cm
    { id: 'tl2', points: 1.5, review: 'p6-spring',
      prompt: { vi: '**Bài 2** (1,5 điểm). Nhóm Duy treo lần lượt các quả nặng vào một lò xo rồi vẽ đồ thị (số giả sử).\na) Lúc chưa treo gì, lò xo dài bao nhiêu? Treo 300 g thì lò xo dãn bao nhiêu?\nb) Treo một túi hạt, lò xo dài 16 cm. Túi hạt có khối lượng bao nhiêu?\nc) Nếu vẫn dãn đều như trước thì treo 500 g, lò xo phải dài bao nhiêu? Đồ thị cho thấy điều gì đã xảy ra?\nd) Tay kéo đầu dưới của lò xo một lực 6 N, thẳng xuống dưới. Với tỉ xích 1 cm ứng với 2 N, mũi tên lực dài bao nhiêu? Mũi tên có phương và chiều thế nào?',
        en: '**Problem 2** (1.5 points). Duy’s group hangs weights on a spring one after another and draws a graph (made-up data).\na) How long is the spring with nothing on it? How much does it stretch with 300 g?\nb) With a bag of seeds the spring is 16 cm long. What is the mass of the bag?\nc) If it kept stretching evenly, how long would the spring be with 500 g? What does the graph show has happened?\nd) A hand pulls the lower end of the spring straight down with a force of 6 N. With a scale of 1 cm for 2 N, how long is the force arrow? What are its line and direction?' },
      solution: { vi: '• a) Chưa treo gì, lò xo dài **11 cm** (0,25 điểm)\n• Treo 300 g: 17 − 11 = **6 cm** (0,25 điểm)\n• b) Lò xo dãn 16 − 11 = 5 (cm). Cứ 100 g dãn 2 cm, nên khối lượng là 5 : 2 × 100 = **250 g** (0,25 điểm)\n• c) Dãn đều thì lò xo phải dài 11 + 5 × 2 = **21 cm** (0,25 điểm)\n• Đồ thị ghi 25 cm, tức là lò xo đã dãn quá giới hạn. Bỏ quả nặng ra, lò xo dễ không co về 11 cm nữa (0,25 điểm)\n• d) Mũi tên dài 6 : 2 = **3 cm**, phương thẳng đứng, chiều từ trên xuống (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc đúng cách làm mà nhầm một phép tính, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) With nothing on it, the spring is **11 cm** long (0.25 pts)\n• With 300 g: 17 − 11 = **6 cm** (0.25 pts)\n• b) It stretches 16 − 11 = 5 (cm). Every 100 g stretches it 2 cm, so the mass is 5 : 2 × 100 = **250 g** (0.25 pts)\n• c) Stretching evenly, it would be 11 + 5 × 2 = **21 cm** (0.25 pts)\n• The graph shows 25 cm, so the spring went past its limit. Without the weight it may not go back to 11 cm (0.25 pts)\n• d) The arrow is 6 : 2 = **3 cm** long, vertical, pointing down (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right method with one slip, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figLine }
  ];

  KL.mockExams.register({
    id: 'khtn6-t3', course: 'khtn6', grade: 6, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Khoa học tự nhiên 6', en: 'March practice test · Grade 6 science' },
    scope: { vi: 'Chương VII · Động vật, đa dạng sinh học, tìm hiểu ngoài thiên nhiên (Bài 36–39); Chương VIII · Lực, biểu diễn lực, lò xo (Bài 40–42)', en: 'Chapter VII · Animals, biodiversity, exploring outdoors (Lessons 36–39); Chapter VIII · Forces, force arrows, springs (Lessons 40–42)' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm và 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

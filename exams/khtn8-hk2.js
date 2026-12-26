/* Ôn cuối năm · Khoa học tự nhiên 8 (Kết nối tri thức): Chương V Điện, VI Nhiệt, VII Cơ thể người, VIII Sinh vật và môi trường.
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Đề "Ôn cuối năm" (final: true, month: 5). Mỗi bài gốc p8-*, b8-* trong phạm vi có đúng 1 câu trắc nghiệm.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * 13 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q02, q04, q11, q12, q14, q15, q18, q20, q21, q22, q24, tl1, tl2.
 * tests/exams-khtn8-hk2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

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
  /** Mũi tên từ (x1, y1) tới mũi nhọn (x2, y2). */
  function arrow(x1, y1, x2, y2, color, cls) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 6, by + ux * 6], [bx + uy * 6, by - ux * 6]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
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

  /* ---------- kí hiệu mạch điện: vạch dài mảnh là cực dương, vạch ngắn dày là cực âm (như bài p8-circuits) ---------- */
  function cellSymbol(x, y) {   // cực dương bên trái
    return line(x - 9, y - 17, x - 9, y + 17, INK, 3, 'plus-plate') + line(x + 9, y - 9, x + 9, y + 9, INK, 6, 'minus-plate') + label(x - 30, y - 16, '+', '', { size: 26, color: RED }) + label(x + 30, y - 16, '−', '', { size: 26, color: BLUE });
  }
  function lampSymbol(x, y, fill) {
    return circle(x, y, 19, fill || '#fff', INK, 'lamp') + line(x - 13, y - 13, x + 13, y + 13, INK, 3) + line(x - 13, y + 13, x + 13, y - 13, INK, 3);
  }

  /* ---------- q02: mạch pin của chiếc hộp, chỗ công tắc còn để dấu hỏi ---------- */
  var figBox = (function () {
    var s = line(56, 62, 74, 62) + line(206, 62, 271, 62) + line(309, 62, 344, 62) + line(344, 62, 344, 164) + line(344, 164, 209, 164) + line(191, 164, 56, 164) + line(56, 164, 56, 62);
    s += rect(74, 40, 132, 44, '#fef3c7', AMBER, 'unknown-switch', 8) + label(140, 62, 'Công tắc ?', 'Switch ?') + lampSymbol(290, 62) + cellSymbol(200, 164);
    return fig(206, s, 'Sơ đồ mạch của chiếc hộp: pin, bóng đèn và công tắc nằm trên một vòng dây. Chỗ công tắc ghi dấu hỏi, chưa vẽ đóng hay mở.',
      'The circuit in the box: a cell, a lamp and a switch in one loop. The switch is marked with a question mark, not drawn open or closed.');
  })();

  /* ---------- q04: bốn nguồn điện ghi bằng ba đơn vị khác nhau ---------- */
  var figSources = (function () {
    var v = [['A', '4,5 V', '4.5 V'], ['B', '12 000 mV', '12 000 mV'], ['C', '0,22 kV', '0.22 kV'], ['D', '36 V', '36 V']], s = '';
    v.forEach(function (a, i) {
      var x = 16 + (i % 2) * 188, y = 16 + (i > 1 ? 94 : 0);
      s += rect(x, y, 180, 84, '#fff', BLUE, 'source', 10) + label(x + 90, y + 24, 'Nguồn ' + a[0], 'Source ' + a[0], { color: BLUE }) + label(x + 90, y + 58, a[1], a[2], { size: 24 });
    });
    return fig(210, s, 'Bốn thẻ ghi hiệu điện thế của bốn nguồn điện: A 4,5 V; B 12 000 mV; C 0,22 kV; D 36 V.',
      'Four cards with the voltages of four sources: A 4.5 V; B 12 000 mV; C 0.22 kV; D 36 V.');
  })();

  /* ---------- q11: ống tiêu hoá nhìn từ phía trước (dạ dày lệch về bên phải hình) ---------- */
  function tube(d, w, fill, cls) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path class="' + cls + '" d="' + d + '" fill="none" stroke="' + fill + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function mark(n, x, y, px, py) {
    var l = Math.hypot(px - x, py - y);
    return line(x + (px - x) * 17 / l, y + (py - y) * 17 / l, px, py, BLUE, 3, 'leader') + circle(px, py, 4, BLUE) + circle(x, y, 17, '#fff', BLUE, 'mark') + label(x, y, String(n), '', { size: 22, color: BLUE });
  }
  var figGut = (function () {
    var s = tube('M200,48 V112', 12, '#fecaca', 'gullet');
    s += tube('M136,284 V184 H272 V280 Q272,308 206,306 V322', 20, '#fcd34d', 'large');
    s += tube('M222,164 H166 Q158,164 158,172 V204 H250 V220 H160 V236 H250 V252 H160 V268 H250 V284 H146', 9, '#fda4af', 'small');
    s += '<path class="stomach" d="M192,108 C204,122 218,112 222,96 C232,78 262,82 266,112 C270,146 246,172 216,172 C206,172 204,160 212,156 C228,150 230,140 214,134 C202,130 192,122 192,108 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="2.5"/>';
    s += label(200, 26, 'Miệng', 'Mouth') + mark(1, 96, 76, 200, 76) + mark(2, 344, 122, 250, 122) + mark(3, 52, 244, 184, 236) + mark(4, 348, 236, 272, 236);
    return fig(340, s, 'Sơ đồ ống tiêu hoá đơn giản, đi từ miệng xuống. Số 1 là ống thẳng ở trên, số 2 là túi phình, số 3 là đoạn ống nhỏ, dài, cuộn khúc, số 4 là đoạn ống to vòng bên ngoài.',
      'A simple digestive tract from the mouth down. Number 1 is the straight tube at the top, 2 is a wide bag, 3 is a long thin coiled tube, 4 is the wide tube around it.');
  })();

  /* ---------- q12: khí trong máu vào và ra khỏi cơ quan X ---------- */
  var figGas = fig(180, table([14, 170, 278, 386], [16, 76, 120, 164], [
    [['Trong 100 mL', 'In 100 mL', 'máu', 'of blood'], ['O₂', 'O₂', '(mL)', '(mL)'], ['CO₂', 'CO₂', '(mL)', '(mL)']],
    [['Đi vào X', 'Into X'], '14', '53'], [['Rời khỏi X', 'Out of X'], '19', '49']
  ]), 'Bảng khí trong 100 mL máu. Máu vào cơ quan X: 14 mL O₂, 53 mL CO₂. Máu ra khỏi X: 19 mL O₂, 49 mL CO₂.',
  'A table of gases in 100 mL of blood. Blood into organ X: 14 mL O₂, 53 mL CO₂. Blood out of X: 19 mL O₂, 49 mL CO₂.');

  /* ---------- q14: mồ hôi và nước tiểu trong hai ngày, 10 mL = 1 đơn vị ---------- */
  var figWater = (function () {
    var Y = 236, s = rect(56, 18, 20, 20, '#fdba74', AMBER) + label(84, 28, 'Mồ hôi', 'Sweat', { anchor: 'start' }) + rect(206, 18, 20, 20, '#93c5fd', BLUE) + label(234, 28, 'Nước tiểu', 'Urine', { anchor: 'start' });
    [[['Ngày mát', 'Cool day'], 400, 1400, 58], [['Ngày nóng', 'Hot day'], 1000, 800, 222]].forEach(function (g, i) {
      [[g[1], '#fdba74', AMBER, 'sweat'], [g[2], '#93c5fd', BLUE, 'urine']].forEach(function (b, k) {
        var x = g[3] + k * 66, t = b[0] >= 1000 ? '1 ' + String(b[0]).slice(1) : String(b[0]);
        s += rect(x, Y - b[0] / 10, 56, b[0] / 10, b[1], b[2], b[3] + ' day' + (i + 1)) + label(x + 28, Y - b[0] / 10 - 15, t);
      });
      s += label(g[3] + 61, Y + 20, g[0][0], g[0][1]);
    });
    s += line(40, Y, 372, Y, INK, 3);
    return fig(274, s, 'Biểu đồ cột, đơn vị mL. Ngày mát: mồ hôi 400, nước tiểu 1 400. Ngày nóng: mồ hôi 1 000, nước tiểu 800.',
      'Bar chart in mL. Cool day: sweat 400, urine 1 400. Hot day: sweat 1 000, urine 800.');
  })();

  /* ---------- q15: phiếu kết quả xét nghiệm (khoảng tham khảo theo bài b8-homeostasis) ---------- */
  var figTest = fig(204, table([14, 140, 248, 386], [16, 60, 124, 188], [
    [['Chất', 'Substance'], ['Kết quả', 'Result'], ['Tham khảo', 'Reference']],
    [['Glucose', 'Glucose', 'mmol/L', 'mmol/L'], ['6,8', '6.8'], ['3,9–6,4', '3.9–6.4']],
    [['Uric acid', 'Uric acid', 'μmol/L', 'μmol/L'], '310', '150–350']
  ]), 'Phiếu xét nghiệm. Glucose lúc đói: kết quả 6,8 mmol/L, khoảng tham khảo 3,9–6,4. Uric acid: kết quả 310 μmol/L, khoảng tham khảo của nữ 150–350.',
  'A test report. Fasting glucose: result 6.8 mmol/L, reference range 3.9–6.4. Uric acid: result 310 μmol/L, reference range for women 150–350.');

  /* ---------- q18: chiều cao hai bạn, 1 cm = 4 đơn vị, 1 năm = 66 đơn vị ---------- */
  var figHeight = (function () {
    var X = 70, Y = 214, i, s = '';
    function P(k, v) { return [X + k * 66, Y - (v - 130) * 4]; }
    for (i = 130; i <= 170; i += 10) s += line(X, P(0, i)[1], X + 280, P(0, i)[1], GRID, 1.5) + label(X - 10, P(0, i)[1], String(i), '', { anchor: 'end', weight: 500, color: SOFT });
    for (i = 0; i < 5; i++) s += label(P(i, 0)[0], Y + 20, String(10 + i), '', { weight: 500, color: SOFT });
    s += line(X, Y, X + 290, Y, INK, 2) + line(X, Y, X, 44, INK, 2);
    [[[138, 145, 153, 158, 160], RED, 'an'], [[137, 141, 145, 152, 160], BLUE, 'binh']].forEach(function (g) {
      for (i = 0; i < 4; i++) s += line(P(i, g[0][i])[0], P(i, g[0][i])[1], P(i + 1, g[0][i + 1])[0], P(i + 1, g[0][i + 1])[1], g[1], 4, g[2], g[2] === 'binh');
      g[0].forEach(function (v, k) { s += circle(P(k, v)[0], P(k, v)[1], 5, g[1], null, 'pt-' + g[2]); });
    });
    s += label(180, 98, 'An', '', { size: 22, color: RED }) + label(250, 176, 'Bình', 'Binh', { size: 22, color: BLUE });
    s += label(20, 28, 'Chiều cao (cm)', 'Height (cm)', { anchor: 'start' }) + label(376, Y + 46, 'Tuổi', 'Age', { anchor: 'end' });
    return fig(276, s, 'Đồ thị chiều cao (cm) ở các tuổi 10, 11, 12, 13, 14. An, nét liền: 138, 145, 153, 158, 160. Bình, nét đứt: 137, 141, 145, 152, 160.',
      'A graph of height (cm) at ages 10, 11, 12, 13, 14. An, solid line: 138, 145, 153, 158, 160. Binh, dashed line: 137, 141, 145, 152, 160.');
  })();

  /* ---------- q20: bốn góc vườn ---------- */
  var figCorners = fig(252, table([14, 114, 250, 386], [16, 60, 104, 148, 192, 236], [
    [['Góc', 'Corner'], ['Nhiệt độ', 'Temp.'], ['Ánh nắng', 'Sunlight']],
    ['A', '20–30 °C', '40%'], ['B', '12–28 °C', '70%'], ['C', '18–31 °C', '80%'], ['D', '20–35 °C', '60%']
  ]), 'Bảng bốn góc vườn: nhiệt độ thấp nhất và cao nhất trong năm, phần ánh nắng nhận được. A: 20–30 °C, 40%. B: 12–28 °C, 70%. C: 18–31 °C, 80%. D: 20–35 °C, 60%.',
  'A table of four garden corners: lowest and highest temperature in the year, share of sunlight. A: 20–30 °C, 40%. B: 12–28 °C, 70%. C: 18–31 °C, 80%. D: 20–35 °C, 60%.');

  /* ---------- q21: bốn ô đất, mỗi ô 1 m² ---------- */
  function sprout(x, y) {
    return '<g class="plant"><path d="M' + f(x) + ',' + f(y + 9) + ' V' + f(y - 2) + '" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/><ellipse cx="' + f(x - 5) + '" cy="' + f(y - 4) + '" rx="6" ry="4" fill="#22c55e"/><ellipse cx="' + f(x + 5) + '" cy="' + f(y - 4) + '" rx="6" ry="4" fill="#22c55e"/></g>';
  }
  var figPlots = (function () {
    var spots = [[[22, 24], [62, 38], [32, 68]], [[20, 20], [44, 34], [70, 18], [20, 62], [48, 72], [70, 56]], [[22, 22], [64, 26], [28, 68], [66, 64]], [[18, 20], [44, 18], [70, 22], [30, 46], [58, 48], [20, 74], [66, 74]]], s = '';
    spots.forEach(function (p, i) {
      var x = 13 + i * 95;
      s += '<g class="plot">' + rect(x, 20, 89, 92, '#fef9c3', AMBER, 'square') + p.map(function (a) { return sprout(x + a[0], 20 + a[1]); }).join('') + '</g>' + label(x + 44.5, 132, '1 m²');
    });
    return fig(158, s, 'Bốn ô đất vuông bằng nhau, mỗi ô rộng 1 mét vuông. Số cây rau má lần lượt là 3, 6, 4 và 7.',
      'Four equal square plots, 1 square metre each. The numbers of pennywort plants are 3, 6, 4 and 7.');
  })();

  /* ---------- q22: lưới thức ăn ven rừng; mũi tên từ sinh vật bị ăn tới sinh vật ăn ---------- */
  var figWeb = (function () {
    var n = { grass: [200, 262, 80, 'Cỏ', 'Grass'], hopper: [128, 186, 142, 'Châu chấu', 'Grasshopper'], rabbit: [326, 154, 88, 'Thỏ', 'Rabbit'], frog: [62, 108, 80, 'Ếch', 'Frog'], bird: [198, 108, 112, 'Chim sâu', 'Songbird'], hawk: [198, 32, 116, 'Diều hâu', 'Hawk'] }, s = '';
    s += arrow(184, 243, 150, 207, SOFT, 'web') + arrow(228, 243, 304, 175, SOFT, 'web') + arrow(108, 167, 76, 129, SOFT, 'web') + arrow(146, 167, 180, 129, SOFT, 'web');
    s += arrow(76, 89, 146, 53, SOFT, 'web') + arrow(198, 89, 198, 53, SOFT, 'web') + arrow(312, 135, 248, 53, SOFT, 'web');
    Object.keys(n).forEach(function (k) { var a = n[k]; s += rect(a[0] - a[2] / 2, a[1] - 18, a[2], 36, k === 'grass' ? '#bbf7d0' : '#fff', k === 'grass' ? GREEN : INK, 'node ' + k, 10) + label(a[0], a[1], a[3], a[4]); });
    return fig(294, s, 'Lưới thức ăn. Mũi tên từ cỏ sang châu chấu và thỏ; từ châu chấu sang ếch và chim sâu; từ ếch, chim sâu và thỏ sang diều hâu.',
      'A food web. Arrows go from grass to the grasshopper and the rabbit; from the grasshopper to the frog and the songbird; from the frog, the songbird and the rabbit to the hawk.');
  })();

  /* ---------- q24: số rùa biển lên bãi đẻ trứng, 1 con = 3 đơn vị ---------- */
  var figTurtles = (function () {
    var Y = 222, s = '';
    [48, 36, 24, 26, 34, 42].forEach(function (v, i) {
      var x = 34 + i * 58;
      s += rect(x, Y - v * 3, 40, v * 3, i < 3 ? '#cbd5e1' : '#86efac', i < 3 ? SOFT : GREEN, 'turtles') + label(x + 20, Y - v * 3 - 15, String(v)) + label(x + 20, Y + 18, String(i + 1), '', { weight: 500, color: SOFT });
    });
    s += line(24, Y, 378, Y, INK, 3) + line(199, 50, 199, Y, RED, 3, 'start', true) + label(206, 32, 'Bắt đầu canh bãi', 'Guarding starts', { color: RED }) + label(200, Y + 44, 'Năm', 'Year');
    return fig(288, s, 'Biểu đồ cột số rùa lên bãi mỗi năm, từ năm 1 đến năm 6: 48, 36, 24, 26, 34, 42 con. Việc canh bãi bắt đầu giữa năm 3 và năm 4.',
      'Bar chart of turtles coming ashore each year, from year 1 to year 6: 48, 36, 24, 26, 34, 42. Guarding starts between year 3 and year 4.');
  })();

  /* ---------- tl1: pin, công tắc đóng, ampe kế và đèn nối tiếp ---------- */
  var figMeter = (function () {
    var s = line(191, 176, 50, 176) + line(50, 176, 50, 66) + line(50, 66, 81, 66) + line(119, 66, 172, 66) + line(208, 66, 285, 66) + line(323, 66, 352, 66) + line(352, 66, 352, 176) + line(352, 176, 209, 176);
    s += line(81, 66, 119, 66, INK, 3, 'switch') + circle(81, 66, 4, '#fff', INK) + circle(119, 66, 4, '#fff', INK);
    s += circle(190, 66, 19, '#fff', BLUE, 'ammeter') + label(190, 66, 'A', '', { size: 22, color: BLUE }) + label(160, 48, '+', '', { size: 24, color: RED }) + label(220, 48, '−', '', { size: 24, color: BLUE });
    s += lampSymbol(304, 66, '#fde68a') + circle(260, 66, 5, AMBER, null, 'node') + circle(352, 100, 5, AMBER, null, 'node') + label(260, 92, 'M', '', { color: AMBER }) + label(374, 100, 'N', '', { color: AMBER }) + cellSymbol(200, 176);
    s += label(190, 106, '0,18 A', '0.18 A', { color: BLUE }) + label(100, 100, 'Đóng', 'Closed');
    return fig(216, s, 'Sơ đồ mạch kín: từ cực dương của pin tới công tắc đang đóng, ampe kế chỉ 0,18 A, điểm M, bóng đèn, điểm N rồi về cực âm.',
      'A closed circuit: from the positive pole of the cell to the closed switch, the ammeter reading 0.18 A, point M, the lamp, point N, and back to the negative pole.');
  })();

  /* ---------- tl2: ba thứ trong máu, dịch lọc và nước tiểu của người khoẻ (theo bài b8-excretion) ---------- */
  var figFilter = fig(224, table([14, 140, 256, 386], [16, 76, 120, 164, 208], [
    [['Trong máu', 'In blood'], ['Dịch lọc', 'Filtrate', 'cầu thận', 'in kidneys'], ['Nước tiểu', 'Urine']],
    [['Tế bào máu', 'Blood cells'], ['Không', 'No'], ['Không', 'No']], [['Glucose', 'Glucose'], ['Có', 'Yes'], ['Không', 'No']], [['Urea', 'Urea'], ['Có', 'Yes'], ['Có', 'Yes']]
  ]), 'Bảng ở người khoẻ. Tế bào máu: không có trong dịch lọc cầu thận, không có trong nước tiểu. Glucose: có trong dịch lọc, hầu như không có trong nước tiểu. Urea: có trong cả hai.',
  'A table for a healthy person. Blood cells: not in the filtrate, not in urine. Glucose: in the filtrate, almost none in urine. Urea: in both.');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Điện (Chương V)', en: 'Part 1 · Electricity (Chapter V)' }, items: [
      // q01 · thông hiểu · mất electron thì dương, nhận electron thì âm
      q('q01', 'explain', 'p8-charges',
        'Ngày hanh khô, Na cởi mũ len thì các sợi tóc xoè ra, đẩy nhau. Giả sử tóc đã nhường bớt electron cho mũ. Tóc và mũ nhiễm điện gì?',
        'On a dry day, Na takes off a woolly hat and the hairs spread out and push each other away. Suppose the hair gave some electrons to the hat. What are the charges?',
        [
          o('Tóc âm, mũ dương', 'Hair negative, hat positive', 'Cách này nghĩ mất electron thì thành âm. Con nhớ lại electron mang điện tích gì.', 'This assumes losing electrons makes an object negative. Recall the charge of an electron.'),
          o('Tóc dương, mũ âm', 'Hair positive, hat negative', 'Mất electron thì thừa điện tích dương, còn nhận thêm electron thì thừa điện tích âm.', 'Losing electrons leaves extra positive charge; gaining electrons adds negative charge.', true),
          o('Tóc và mũ đều dương', 'Both hair and hat positive', 'Nếu cùng dấu thì hai vật đẩy nhau. Con xét riêng vật mất electron và vật nhận electron.', 'With like charges they would repel. Look separately at the one losing electrons and the one gaining them.'),
          o('Tóc và mũ đều âm', 'Both hair and hat negative', 'Cọ xát không tạo thêm electron. Một vật nhận thêm thì vật kia phải bớt đi.', 'Rubbing does not make new electrons. If one object gains some, the other must lose some.')
        ],
        'Electron mang điện âm. Tóc mất electron nên nhiễm điện dương, mũ nhận electron nên nhiễm điện âm. Các sợi tóc cùng dấu nên đẩy nhau.',
        'Electrons are negative. The hair lost electrons, so it is positive; the hat gained them, so it is negative. The hairs have like charges, so they repel.'),
      // q02 · thông hiểu · đậy nắp làm hở mạch
      q('q02', 'explain', 'p8-circuits',
        'Chiếc hộp nhạc chạy pin có đèn sợi đốt nhỏ. Mở nắp thì đèn sáng, đậy nắp thì đèn tắt. Khi đậy lại, nắp hộp đã làm gì với mạch?',
        'A battery music box has a small filament lamp. It lights when the lid opens and goes out when the lid closes. What does closing the lid do to the circuit?',
        [
          o('Đổi chỗ hai cực của pin', 'It swaps the poles of the cell', 'Đổi cực pin chỉ làm dòng điện đổi chiều, đèn sợi đốt vẫn sáng.', 'Swapping the poles only reverses the current; a filament lamp still lights.'),
          o('Làm pin hết năng lượng', 'It uses up the energy in the cell', 'Nếu pin hết thì lần sau mở nắp đèn cũng không sáng. Con xem lại điều đề bài cho.', 'If the cell were flat, the lamp would not light next time either. Check what the question says.'),
          o('Nối mạch thành vòng kín', 'It joins up a complete loop', 'Mạch kín có pin tốt thì đèn phải sáng. Con so với lúc đậy nắp.', 'With a complete loop and a good cell the lamp must light. Compare that with the lid closed.'),
          o('Làm hở mạch ở công tắc', 'It opens the circuit at the switch', 'Chỉ cần một chỗ hở trên vòng dây là không còn dòng điện qua đèn.', 'One gap in the loop is enough to stop the current through the lamp.', true)
        ],
        'Đèn tắt vì không có dòng điện. Nắp hộp điều khiển công tắc. Đậy nắp thì công tắc mở, mạch bị hở; mở nắp thì công tắc đóng, mạch kín.',
        'The lamp goes out because no current flows. The lid works the switch: a closed lid opens the switch and breaks the loop; an open lid closes the switch and completes it.', figBox),
      // q03 · thông hiểu · nhiệt có ích hay hao phí
      q('q03', 'real-world', 'p8-current-effects',
        'Buổi tối, cả bốn đồ điện trong nhà đều nóng hoặc ấm lên khi chạy. Ở đồ nào, phần nhiệt ấy là hao phí?',
        'In the evening, all four electrical things at home get hot or warm while running. In which one is that heat wasted?',
        [
          o('Màn hình ti vi', 'The TV screen', 'Ti vi cần cho hình và tiếng, không cần nóng. Phần nhiệt toả ra là điện năng bị hao phí.', 'A TV should give pictures and sound, not heat. The heat it gives off is wasted electrical energy.', true),
          o('Nồi cơm điện', 'The rice cooker', 'Nồi phải nóng thì gạo mới chín. Con tìm đồ không cần nóng mà vẫn làm được việc.', 'The cooker must get hot to cook the rice. Look for the one that does its job without needing heat.'),
          o('Ấm đun nước', 'The electric kettle', 'Nhiệt của ấm truyền sang nước, đúng việc ta cần. Con tìm đồ không dùng để làm nóng.', 'The heat goes into the water, which is what we want. Look for the one not meant for heating.'),
          o('Bàn là quần áo', 'The clothes iron', 'Bàn là phải nóng mới là phẳng vải. Con xét việc chính của từng đồ.', 'An iron must be hot to smooth the cloth. Think about the main job of each one.')
        ],
        'Đồ nào chạy điện cũng nóng lên ít nhiều. Nhiệt có ích khi ta cần làm nóng, còn ở ti vi thì là hao phí. Đồ đang cắm điện thì để người lớn cắm, rút.',
        'Everything that runs on electricity warms up a little. Heat is useful when we want to heat something; in a TV it is wasted. Leave plugging in and unplugging to adults.'),
      // q04 · vận dụng · 0,22 kV = 220 V > 40 V; 12 000 mV = 12 V
      q('q04', 'compute', 'p8-meters',
        'Bài học dặn khi thực hành chỉ dùng nguồn dưới 40 V. Trong bốn nguồn ở hình (giả sử), nguồn nào vượt quá mức đó?',
        'The lesson says to use only sources below 40 V in practical work. Of the four sources in the picture (made-up), which one is above that limit?',
        [
          o('Nguồn A', 'Source A', 'Số này đã tính bằng vôn, con chỉ cần so thẳng với 40.', 'This one is already in volts, so just compare it with 40.'),
          o('Nguồn B', 'Source B', 'Con số to nhưng đơn vị là mV. Con đổi ra vôn rồi mới so.', 'The number is big, but the unit is mV. Change it to volts first.'),
          o('Nguồn C', 'Source C', '0,22 kV = 0,22 × 1 000 V = 220 V, lớn hơn 40 V nhiều.', '0.22 kV = 0.22 × 1 000 V = 220 V, far above 40 V.', true),
          o('Nguồn D', 'Source D', 'Số này gần 40 nhất trong các nguồn ghi bằng vôn, nhưng con xem nó nằm bên nào của mốc.', 'This is the closest to 40 among those in volts, but check which side of the limit it is on.')
        ],
        'Đổi hết ra vôn: A 4,5 V; B 12 V; C 220 V; D 36 V. Chỉ C vượt 40 V. Nguồn 220 V là điện lưới, con không chạm vào, chỉ người lớn xử lí.',
        'In volts: A 4.5 V; B 12 V; C 220 V; D 36 V. Only C is above 40 V. 220 V is mains electricity: do not touch it, leave it to adults.', figSources)
    ] },
    { title: { vi: 'Phần 2 · Nhiệt (Chương VI)', en: 'Part 2 · Heat (Chapter VI)' }, items: [
      // q05 · thông hiểu · nóng lên: phân tử nhanh hơn, nội năng tăng, số phân tử như cũ
      q('q05', 'explain', 'p8-thermal-energy',
        'Bể nước đậy kín trên mái nhà bị nắng chiếu, nước nóng từ 27 °C lên 39 °C. Các phân tử nước và nội năng của nước thay đổi thế nào?',
        'Sunlight warms the water in a closed tank on the roof from 27 °C to 39 °C. What happens to the water molecules and to the internal energy of the water?',
        [
          o('Phân tử to ra, nội năng tăng lên', 'Molecules get bigger, internal energy rises', 'Từng phân tử không to ra khi nước nóng lên. Con nghĩ về chuyển động của chúng.', 'Each molecule does not grow when water warms. Think about how they move.'),
          o('Phân tử nhanh hơn, nội năng tăng lên', 'Molecules move faster, internal energy rises', 'Nhiệt độ càng cao thì phân tử chuyển động càng nhanh, nên tổng năng lượng của chúng tăng.', 'The higher the temperature, the faster the molecules, so their total energy rises.', true),
          o('Phân tử nhanh hơn, nội năng như cũ', 'Molecules move faster, internal energy stays the same', 'Nội năng tính cả động năng của phân tử. Con xét xem động năng ấy có đổi không.', 'Internal energy includes the kinetic energy of the molecules. Check whether that changes.'),
          o('Phân tử nhiều thêm, nội năng tăng lên', 'More molecules appear, internal energy rises', 'Bể đậy kín, không thêm nước vào, nên số phân tử không tăng. Con nghĩ về tốc độ của chúng.', 'The tank is closed and no water is added, so the number does not grow. Think about their speed.')
        ],
        'Nước nhận nhiệt từ nắng. Số phân tử vẫn vậy nhưng chúng chuyển động nhanh hơn, nên nội năng của nước tăng.',
        'The water takes in heat from the Sun. The number of molecules is the same, but they move faster, so the internal energy rises.'),
      // q06 · thông hiểu · bức xạ nhiệt
      q('q06', 'real-world', 'p8-heat-transfer',
        'Giờ ra chơi, đứng dưới tán bàng mát hơn hẳn đứng ngoài nắng. Giả sử nhiệt kế cho thấy không khí hai chỗ gần như nhau. Tán lá giúp mát chủ yếu nhờ đâu?',
        'At break, standing under the tree feels much cooler than standing in the sun. Suppose a thermometer shows the air is almost the same in both places. How do the leaves mainly help?',
        [
          o('Chặn dòng đối lưu từ Mặt Trời xuống', 'They block convection from the Sun', 'Đối lưu cần chất lỏng hoặc chất khí, mà giữa Mặt Trời và Trái Đất là chân không.', 'Convection needs a liquid or gas, but between the Sun and Earth there is a vacuum.'),
          o('Chặn sự dẫn nhiệt từ Mặt Trời xuống', 'They block conduction from the Sun', 'Dẫn nhiệt cần các hạt va chạm nhau. Con tìm cách truyền nhiệt qua được chân không.', 'Conduction needs particles that bump into each other. Find the way that works through a vacuum.'),
          o('Toả hơi lạnh xuống người đứng dưới', 'They send cold down onto people', 'Nhiệt đi từ chỗ nóng sang chỗ lạnh, không có “hơi lạnh” truyền đi. Con xét tia nắng.', 'Heat goes from hot to cold; no “cold” is sent out. Think about the sunbeams.'),
          o('Cản bớt bức xạ nhiệt từ Mặt Trời', 'They stop some radiation from the Sun', 'Tia nhiệt đi thẳng, gặp tán lá thì bị giữ lại một phần nên người nhận ít nhiệt hơn.', 'Heat rays travel straight; the leaves stop part of them, so you receive less heat.', true)
        ],
        'Nhiệt từ Mặt Trời tới ta bằng bức xạ nhiệt, vì cách này truyền được qua chân không. Tán lá chặn bớt tia nhiệt nên đứng dưới thấy mát.',
        'Heat from the Sun reaches us by radiation, which can cross a vacuum. The leaves stop part of the rays, so it feels cooler below.'),
      // q07 · thiếu dữ kiện · phần dài thêm còn tuỳ chiều dài lúc đầu và độ tăng nhiệt độ
      q('q07', 'find-error', 'p8-thermal-expansion',
        'Trưa nắng, Tú thấy lan can nhôm của trường dài thêm 2 mm, thanh thép ở mái hiên dài thêm 1 mm (giả sử). Tú nói: “Vậy là nhôm nở nhiều hơn thép.” Hai số đo này chưa đủ để kết luận. Tú còn cần biết gì?',
        'On a sunny noon, Tu finds that an aluminium railing at school got 2 mm longer and a steel bar on the porch got 1 mm longer (made-up). Tu says: “So aluminium expands more than steel.” These two numbers are not enough. What else does Tu need?',
        [
          o('Chiều dài lúc đầu và độ tăng nhiệt độ của hai thanh', 'The starting length and temperature rise of each bar', 'Thanh dài hơn hoặc nóng thêm nhiều hơn thì cũng dài thêm nhiều hơn, dù làm bằng cùng một chất.', 'A longer bar, or one that warms up more, also grows more, even if the material is the same.', true),
          o('Khối lượng và màu sơn bên ngoài của hai thanh', 'The mass and the paint colour of each bar', 'Màu sơn có thể làm thanh nóng nhanh hay chậm, nhưng chưa nói thanh nóng thêm bao nhiêu độ. Con nghĩ cách so sánh cho công bằng.', 'Paint may change how fast a bar warms, but not tell how many degrees it warmed. Think about a fair comparison.'),
          o('Khối lượng riêng của nhôm và của thép ở trong bảng', 'The densities of aluminium and steel from a table', 'Khối lượng riêng cho biết chất nặng hay nhẹ. Con nghĩ xem điều gì làm một thanh dài thêm nhiều hay ít.', 'Density tells how heavy a material is. Think about what makes a bar grow more or less.'),
          o('Tên các bạn cùng đo và số lần đọc thước', 'Who helped measure and how often they read the ruler', 'Đo nhiều lần giúp số đo chắc hơn, nhưng hai thanh vẫn chưa được so sánh công bằng.', 'Repeating makes the numbers more reliable, but the two bars are still not compared fairly.')
        ],
        'Muốn so hai chất thì hai thanh phải dài bằng nhau lúc đầu và nóng thêm như nhau. Nếu không, phải biết các số ấy rồi mới so được.',
        'To compare two materials, the bars must start at the same length and warm up by the same amount. If not, you need those numbers before you compare.'),
      // q08 · vận dụng · 3(85 − t) = 9(t − 21), 12t = 444, t = 37
      q('q08', 'compute', 'p8-bath-mix',
        'Bố pha 3 L nước 85 °C với 9 L nước 21 °C để tắm cho cún. Bỏ qua hao phí nhiệt, nước sau khi khuấy đều có nhiệt độ bao nhiêu?',
        'Dad mixes 3 L of water at 85 °C with 9 L of water at 21 °C to bathe the puppy. Ignoring heat losses, what is the temperature after stirring?',
        [
          o('16 °C', '16 °C', 'Đây mới là phần nước lạnh nóng thêm. Con làm tiếp bước cuối.', 'This is only how much the cold water warms up. Do the last step.'),
          o('53 °C', '53 °C', 'Số này là trung bình cộng của hai nhiệt độ. Hai lượng nước khác nhau nên con phải lập phương trình.', 'This is the plain average of the two temperatures. The amounts differ, so set up the equation.'),
          o('37 °C', '37 °C', '3(85 − t) = 9(t − 21) nên 12t = 444. Kết quả gần phía nước lạnh vì nước lạnh nhiều hơn.', '3(85 − t) = 9(t − 21), so 12t = 444. The result is nearer the cold side because there is more cold water.', true),
          o('69 °C', '69 °C', 'Số này có do ghép nhầm lượng nước với nhiệt độ. Con xem lại bên nào có 9 L.', 'This comes from matching amounts to the wrong temperatures. Check which one has 9 L.')
        ],
        'Nước nóng toả ra bao nhiêu thì nước lạnh thu vào bấy nhiêu: 3(85 − t) = 9(t − 21), 255 + 189 = 12t, t = 37 °C. Chỉ người lớn rót nước nóng, pha xong phải đo lại.',
        'The hot water gives out as much heat as the cold water takes in: 3(85 − t) = 9(t − 21), 255 + 189 = 12t, t = 37 °C. Only adults pour hot water, and they check the temperature again after mixing.')
    ] },
    { title: { vi: 'Phần 3 · Cơ thể người (Chương VII)', en: 'Part 3 · The human body (Chapter VII)' }, items: [
      // q09 · thông hiểu
      q('q09', 'connect', 'b8-body-overview',
        'Buổi trồng cây ở trường, Khôi ghi: cơ và xương tay xúc đất; tim đẩy máu nhanh hơn; mồ hôi mang bớt nước và muối ra ngoài. Theo thứ tự, đó là việc của những hệ nào?',
        'While planting trees at school, Khoi notes: arm muscles and bones dig soil; the heart pushes blood faster; sweat carries some water and salt out. In order, which systems do these jobs?',
        [
          o('Vận động, hô hấp, bài tiết', 'Locomotor, respiratory, excretory', 'Hệ hô hấp lo trao đổi khí. Con xem lại tim và máu thuộc hệ nào.', 'The respiratory system exchanges gases. Check which system the heart and blood belong to.'),
          o('Vận động, tuần hoàn, tiêu hoá', 'Locomotor, circulatory, digestive', 'Hệ tiêu hoá biến đổi thức ăn. Con xem lại việc đưa chất thừa ra ngoài qua da.', 'The digestive system breaks down food. Look again at getting rid of waste through the skin.'),
          o('Thần kinh, tuần hoàn, bài tiết', 'Nervous, circulatory, excretory', 'Hệ thần kinh ra lệnh, còn ở đây Khôi ghi về cơ và xương đang làm việc.', 'The nervous system gives orders, but here Khoi writes about muscles and bones at work.'),
          o('Vận động, tuần hoàn, bài tiết', 'Locomotor, circulatory, excretory', 'Cơ, xương thuộc hệ vận động; tim, máu thuộc hệ tuần hoàn; thải mồ hôi là bài tiết.', 'Muscles and bones move the body; heart and blood circulate; getting rid of sweat is excretion.', true)
        ],
        'Mỗi hệ có việc riêng nhưng cùng phối hợp trong một buổi trồng cây. Hệ thần kinh và hệ nội tiết điều khiển chung.',
        'Each system has its own job, yet they all work together during the planting. The nervous and endocrine systems are in overall control.'),
      // q10 · nhận biết
      q('q10', 'real-world', 'b8-movement',
        'Đạp xe đi học, Linh đội mũ bảo hiểm và đeo miếng bảo vệ đầu gối. Hai thứ này che trực tiếp những phần nào của bộ xương?',
        'Cycling to school, Linh wears a helmet and knee pads. Which parts of the skeleton do these two things cover directly?',
        [
          o('Xương đầu và xương thân', 'The skull and the trunk bones', 'Xương thân gồm cột sống và lồng ngực. Con xem lại đầu gối nằm ở đâu.', 'Trunk bones are the spine and the rib cage. Check where the knee is.'),
          o('Xương đầu và xương chi', 'The skull and the limb bones', 'Mũ che xương sọ. Đầu gối ở chân, thuộc xương chi.', 'The helmet covers the skull. The knee is in the leg, so it belongs to the limb bones.', true),
          o('Xương thân và xương chi', 'The trunk bones and the limb bones', 'Mũ bảo hiểm không che cột sống hay lồng ngực. Con xem lại chỗ đội mũ.', 'A helmet does not cover the spine or the ribs. Check where it is worn.'),
          o('Cả ba phần của bộ xương', 'All three parts of the skeleton', 'Hai thứ này chỉ che hai chỗ. Con tìm xem phần nào chưa được che.', 'These two things cover only two places. Find the part left uncovered.')
        ],
        'Bộ xương gồm xương đầu, xương thân và xương chi. Mũ che xương đầu, miếng bảo vệ gối che khớp gối ở xương chi. Nếu ngã đau, con báo ngay người lớn.',
        'The skeleton has the skull, the trunk bones and the limb bones. The helmet covers the skull; knee pads cover the knee joint in the limbs. If you have a painful fall, tell an adult at once.'),
      // q11 · thông hiểu · ruột non
      q('q11', 'explain', 'b8-digestion',
        'Em bé nuốt cháo ngay, hầu như không nhai. Tinh bột trong cháo được tiêu hoá xong và hấp thụ chủ yếu ở phần nào trong hình?',
        'A toddler swallows rice porridge almost without chewing. In which part of the picture is its starch fully digested and mostly absorbed?',
        [
          o('Số 1', 'Number 1', 'Phần này chỉ đẩy thức ăn đi xuống. Con đi tiếp theo ống tiêu hoá.', 'This part only pushes food down. Follow the tract further.'),
          o('Số 2', 'Number 2', 'Ở đây dịch vị mới bắt đầu cắt protein, chưa phải tinh bột. Con đi tiếp xuống dưới.', 'Here gastric juice starts on protein, not starch. Go further down.'),
          o('Số 3', 'Number 3', 'Dịch tuỵ và dịch ruột biến tinh bột thành glucose, rồi lông ruột hấp thụ vào máu.', 'Pancreatic and intestinal juices turn starch into glucose, and the villi absorb it into the blood.', true),
          o('Số 4', 'Number 4', 'Phần này chủ yếu hấp thụ thêm nước và tạo phân. Con xem lại phần đứng ngay trước nó.', 'This part mainly absorbs more water and forms faeces. Look at the part just before it.')
        ],
        '1 là thực quản, 2 là dạ dày, 3 là ruột non, 4 là ruột già. Dù ít nhai, tinh bột vẫn được tiêu hoá xong và hấp thụ ở ruột non. Nhai kĩ thì giúp việc này dễ hơn.',
        '1 is the oesophagus, 2 the stomach, 3 the small intestine, 4 the large intestine. Even with little chewing, starch is fully digested and absorbed in the small intestine. Chewing well makes it easier.', figGut),
      // q12 · đọc bảng · máu ra nhiều O2 hơn, ít CO2 hơn máu vào
      q('q12', 'explain', 'b8-circulation',
        'Bảng ghi lượng khí có trong 100 mL máu khi đi vào và khi đi ra khỏi cơ quan X (số giả sử). X là cơ quan nào?',
        'The table shows the gases in 100 mL of blood as it enters and leaves organ X (made-up numbers). Which organ is X?',
        [
          o('Hai lá phổi', 'The two lungs', 'O₂ tăng từ 14 lên 19 mL, CO₂ giảm từ 53 xuống 49 mL. Chỉ ở đây máu mới nhận thêm O₂.', 'O₂ rises from 14 to 19 mL and CO₂ falls from 53 to 49 mL. Only here does blood pick up O₂.', true),
          o('Hai quả thận', 'The two kidneys', 'Tế bào ở đây cũng dùng O₂ của máu. Con so cột O₂ lúc vào và lúc ra.', 'Cells here also use O₂ from the blood. Compare the O₂ column going in and coming out.'),
          o('Cơ bắp chân', 'The calf muscles', 'Cơ lấy O₂ của máu để làm việc, nên máu ra phải ít O₂ hơn. Con đọc lại bảng.', 'Muscles take O₂ from the blood to work, so blood leaving would have less. Read the table again.'),
          o('Bộ não', 'The brain', 'Não dùng rất nhiều O₂. Con xem trong bảng máu được thêm hay bị bớt O₂.', 'The brain uses a lot of O₂. Check whether the blood in the table gains or loses O₂.')
        ],
        'Máu qua phổi thì nhận O₂, thải CO₂. Qua các cơ quan khác thì ngược lại: nhường O₂, nhận CO₂.',
        'In the lungs, blood takes in O₂ and gives off CO₂. In the other organs it is the reverse: blood gives up O₂ and takes in CO₂.', figGas),
      // q13 · an toàn · khí CO
      q('q13', 'what-if', 'b8-breathing',
        'Đêm mất điện, chú Tư định chạy máy phát điện (máy nổ) trong nhà rồi đóng kín cửa cho đỡ ồn. Nếu làm vậy thì sao?',
        'During a night power cut, Uncle Tu plans to run a petrol generator indoors with every door shut to cut the noise. What would happen?',
        [
          o('Không sao, nếu mọi người chỉ thở bằng mũi', 'Fine, if everyone breathes only through the nose', 'Mũi lọc bụi và làm ấm khí nhưng không giữ lại được khí độc. Con xét xem máy thải ra gì.', 'The nose filters dust and warms air but cannot stop toxic gas. Think about what the engine gives off.'),
          o('Không sao, nếu mọi người đeo khẩu trang vải', 'Fine, if everyone wears a cloth mask', 'Khẩu trang vải chỉ cản bớt bụi. Con nghĩ về loại khí đi qua được lớp vải.', 'A cloth mask only holds back some dust. Think about gases that pass through cloth.'),
          o('Nguy hiểm, vì CO₂ trong nhà sẽ hết sạch', 'Dangerous, as the CO₂ indoors would run out', 'Cơ thể thải CO₂ chứ không cần hít thêm. Con tìm lí do khác khiến việc này nguy hiểm.', 'The body gets rid of CO₂; it does not need to breathe it in. Find another reason for the danger.'),
          o('Nguy hiểm, vì khí độc CO tích lại trong nhà', 'Dangerous, as toxic CO would build up indoors', 'Máy nổ thải ra khí CO. Phòng kín thì khí này không thoát đi được, dễ gây ngộ độc.', 'Petrol engines give off CO. In a closed room it cannot escape and can poison people.', true)
        ],
        'Không chạy máy nổ hay đốt than trong phòng kín vì có thể ngộ độc khí CO. Ai khó thở, tím môi thì báo ngay người lớn và gọi 115.',
        'Never run an engine or burn coal in a closed room: CO can poison people. If someone struggles to breathe or has blue lips, tell an adult at once and call 115.'),
      // q14 · đọc biểu đồ · 400 + 1 400 = 1 000 + 800
      q('q14', 'explain', 'b8-excretion',
        'Một người khoẻ uống lượng nước như nhau trong hai ngày. Biểu đồ ghi lượng mồ hôi và nước tiểu (mL, giả sử). Vì sao ngày nóng có ít nước tiểu hơn?',
        'A healthy person drinks the same amount on two days. The chart shows sweat and urine (mL, made-up). Why is there less urine on the hot day?',
        [
          o('Bóng đái lọc máu chậm hơn khi trời nóng', 'The bladder filters blood more slowly in the heat', 'Bóng đái chỉ chứa tạm nước tiểu. Con so lại hai cột mồ hôi trong biểu đồ.', 'The bladder only stores urine. Compare the two sweat bars in the chart.'),
          o('Nước ra theo mồ hôi nhiều nên thận thải ít đi', 'More water leaves as sweat, so the kidneys release less', 'Mồ hôi tăng từ 400 lên 1 000 mL. Thận giữ bớt nước lại cho cơ thể.', 'Sweat rises from 400 to 1 000 mL. The kidneys keep more water in the body.', true),
          o('Nước tiểu trong bóng đái thấm ra da thành mồ hôi', 'Urine in the bladder seeps to the skin as sweat', 'Mồ hôi do tuyến mồ hôi ở da tạo ra, không lấy từ bóng đái. Con nghĩ về nước trong máu.', 'Sweat is made by sweat glands in the skin, not taken from the bladder. Think about water in the blood.'),
          o('Cả hai quả thận ngừng làm việc khi trời nóng', 'Both kidneys stop working when it is hot', 'Ngày nóng vẫn có nước tiểu, tức là thận vẫn làm việc. Con đọc lại các cột.', 'There is still urine on the hot day, so the kidneys are working. Read the bars again.')
        ],
        'Da và thận cùng thải nước. Trời nóng, nước mất nhiều qua mồ hôi nên thận tạo ít nước tiểu hơn. Trời nóng con nhớ uống đủ nước.',
        'Skin and kidneys both release water. In the heat a lot is lost as sweat, so the kidneys make less urine. Remember to drink enough water on hot days.', figWater),
      // q15 · đọc bảng · 6,8 > 6,4; 150 < 310 < 350
      q('q15', 'real-world', 'b8-homeostasis',
        'Bà của Vân nhận phiếu xét nghiệm máu, lấy lúc đói (số giả sử). Khoảng tham khảo của uric acid là khoảng dành cho nữ. Cách đọc nào đúng?',
        'Van’s grandma gets a blood test report, taken while fasting (made-up numbers). The uric acid range is the one for women. Which reading is right?',
        [
          o('Chỉ glucose ngoài khoảng, nên hỏi bác sĩ', 'Only glucose is out of range; ask a doctor', '6,8 lớn hơn 6,4, còn 310 nằm giữa 150 và 350. Bác sĩ sẽ xem có cần đo lại không.', '6.8 is above 6.4, while 310 is between 150 and 350. A doctor will decide whether to test again.', true),
          o('Chỉ uric acid ngoài khoảng, nên hỏi bác sĩ', 'Only uric acid is out of range; ask a doctor', 'Số to chưa chắc đã cao. Con so từng kết quả với khoảng ghi cùng hàng.', 'A big number is not always high. Compare each result with the range in its own row.'),
          o('Cả hai ở trong khoảng, không cần hỏi ai', 'Both are in range; no need to ask anyone', 'Có một kết quả đã vượt mức trên của khoảng. Con so lại từng hàng một.', 'One result is above the top of its range. Compare row by row again.'),
          o('Glucose ngoài khoảng, chắc chắn bà bị bệnh', 'Glucose is out of range; she is certainly ill', 'Một lần đo chưa đủ để kết luận bệnh. Con nghĩ xem ai mới là người đọc kết quả này.', 'One test is not enough to name an illness. Think about who should interpret the result.')
        ],
        'So từng kết quả với khoảng cùng hàng. Ngoài khoảng một lần chưa phải là bệnh, nhưng nên hỏi bác sĩ, không tự đoán và không tự uống thuốc.',
        'Compare each result with the range in its own row. One result out of range is not a diagnosis, but ask a doctor; do not guess or take medicine on your own.', figTest),
      // q16 · nhận biết
      q('q16', 'explain', 'b8-nerves-senses',
        'Huy ngồi cuối lớp nhìn bảng thấy mờ, nhìn vở lại rõ. Đi đo mắt, Huy biết mình bị cận thị. Khi Huy nhìn bảng, ảnh rơi ở đâu và nên đeo kính gì?',
        'From the back row Huy sees the board blurred but the notebook clearly. An eye test shows that Huy is short-sighted. When Huy looks at the board, where does the image fall and which glasses help?',
        [
          o('Sau màng lưới, kính phân kì', 'Behind the retina, diverging glasses', 'Vị trí ảnh này là của viễn thị. Con nhớ lại mắt cận nhìn xa thì ảnh ở phía nào.', 'This image position is for long sight. Recall where the image falls in a short-sighted eye.'),
          o('Sau màng lưới, kính hội tụ', 'Behind the retina, converging glasses', 'Cả hai ý này đều là của viễn thị, nhìn gần khó hơn nhìn xa. Huy thì ngược lại.', 'Both of these describe long sight, where near things are harder to see. Huy has the opposite.'),
          o('Trước màng lưới, kính phân kì', 'In front of the retina, diverging glasses', 'Kính giữa mỏng, mép dày đưa ảnh lùi về đúng màng lưới.', 'Glasses thin in the middle and thick at the edge move the image back onto the retina.', true),
          o('Trước màng lưới, kính hội tụ', 'In front of the retina, converging glasses', 'Kính hội tụ còn kéo ảnh ra xa màng lưới hơn. Con xem lại loại kính.', 'Converging glasses would pull the image even further from the retina. Check the type of glasses.')
        ],
        'Mắt cận nhìn xa thì ảnh rơi trước màng lưới, nên cần kính phân kì. Thấy nhìn mờ thì con nói với bố mẹ để đi đo mắt, không đeo thử kính của người khác.',
        'In a short-sighted eye, the image of far things falls in front of the retina, so diverging glasses are needed. If things look blurred, tell your parents and have your eyes tested; do not try other people’s glasses.'),
      // q17 · vận dụng · bay hơi lấy nhiệt
      q('q17', 'explain', 'b8-skin-temperature',
        'Tắm biển xong, con đứng trên bãi có gió. Nước biển và không khí đều ấm, vậy mà con thấy lạnh, tới khi lau khô người mới đỡ. Vì sao?',
        'After a swim in the sea you stand on a windy beach. Both the sea and the air are warm, yet you feel cold until you dry yourself. Why?',
        [
          o('Mạch máu dưới da dãn ra để giữ nhiệt lại', 'Skin blood vessels widen to keep heat in', 'Mạch máu dãn thì da toả thêm nhiệt chứ không giữ lại. Con chú ý chi tiết lau khô thì đỡ lạnh.', 'Wider vessels let out more heat, not less. Notice that drying off helps.'),
          o('Nước đọng trên da bay hơi, lấy nhiệt của da', 'Water on the skin evaporates and takes heat from it', 'Có gió thì nước bay hơi nhanh hơn. Lau khô rồi thì da không mất nhiệt theo cách này nữa.', 'Wind makes the water evaporate faster. Once dry, the skin no longer loses heat this way.', true),
          o('Gió đưa cái lạnh thấm dần qua da vào người', 'The wind carries cold through the skin into the body', 'Không có “cái lạnh” đi vào người, chỉ có nhiệt đi ra. Con tìm xem nhiệt mất theo đường nào.', 'No “cold” enters the body; heat goes out. Find how the heat is lost.'),
          o('Muối biển trên da làm cơ thể ngừng sinh nhiệt', 'Sea salt on the skin stops the body making heat', 'Cơ thể sống luôn sinh nhiệt. Con để ý thứ đã được lau đi.', 'A living body always makes heat. Notice what was wiped away.')
        ],
        'Nước bay hơi lấy nhiệt của da, giống như mồ hôi làm mát người. Lên bờ con lau khô và mặc đủ ấm. Đi tắm biển luôn có người lớn đi cùng.',
        'Evaporating water takes heat from the skin, just as sweat cools you. Dry off and dress warmly when you come out. Always swim with an adult.'),
      // q18 · đọc đồ thị · An tăng nhanh nhất tuổi 11–12, Bình tuổi 13–14, tuổi 14 cùng 160 cm
      q('q18', 'explain', 'b8-hormones',
        'Đồ thị ghi chiều cao của An và Bình từ 10 đến 14 tuổi (số giả sử). Nhận xét nào hợp lí nhất?',
        'The graph shows the heights of An and Binh from age 10 to 14 (made-up numbers). Which comment makes the most sense?',
        [
          o('Bình cao chậm hơn lúc 11 tuổi nên chắc chắn thiếu hormone', 'Binh grew more slowly at 11, so surely lacks a hormone', 'Lớn chậm hơn bạn ở một tuổi chưa nói lên điều đó. Con xem tiếp đồ thị tới tuổi 14.', 'Growing more slowly than a friend at one age does not show that. Follow the graph to age 14.'),
          o('An lớn nhanh trước nên tuổi nào An cũng cao hơn Bình', 'An grew fast first, so An is taller than Binh at every age', 'Con so hai điểm ở tuổi cuối cùng trên đồ thị.', 'Compare the two points at the last age on the graph.'),
          o('Hai bạn cao lên nhờ xung thần kinh, không nhờ hormone', 'They grew because of nerve impulses, not hormones', 'Xung thần kinh cho tác dụng nhanh và ngắn. Con nghĩ về tín hiệu tác động suốt nhiều năm.', 'Nerve impulses act fast and briefly. Think about the signal that works for years.'),
          o('Mỗi bạn lớn nhanh vào một lúc khác nhau, đều bình thường', 'Each had a fast-growing time at a different age, both normal', 'An lớn nhanh trước, Bình lớn nhanh sau. Hormone điều hoà việc này ở mỗi người một khác.', 'An had the fast period first and Binh later. Hormones time this differently in each person.', true)
        ],
        'Hormone tăng trưởng và hormone sinh dục điều hoà việc cao lên trong nhiều năm. Mỗi người có thời điểm và tốc độ riêng. Có điều gì lo lắng thì con hỏi bố mẹ hoặc bác sĩ.',
        'Growth hormone and sex hormones regulate growth over many years. Everyone has their own timing and speed. If something worries you, ask your parents or a doctor.', figHeight),
      // q19 · thông hiểu
      q('q19', 'real-world', 'b8-reproduction',
        'Mai có kinh nguyệt lần đầu khi đang ở trường nên hơi lo. Câu nào nói đúng với Mai?',
        'Mai has her first period at school and feels a little worried. Which sentence tells Mai the right thing?',
        [
          o('Chuyện này bình thường, do hormone thay đổi theo chu kì', 'This is normal; hormones change in a cycle', 'Hormone giảm thì lớp niêm mạc tử cung bong ra. Mai có thể nói với cô giáo để được giúp.', 'When hormones drop, the lining of the uterus comes away. Mai can tell a teacher and get help.', true),
          o('Đây là vết thương ở tử cung, phải nằm yên cho tới khi lành', 'This is a wound in the uterus; lie still until it heals', 'Đây không phải vết thương. Con nhớ lại điều gì xảy ra với niêm mạc tử cung mỗi chu kì.', 'This is not a wound. Recall what happens to the lining of the uterus in each cycle.'),
          o('Đây là do chạy nhảy nhiều, nghỉ học thể dục là hết', 'This comes from running about; skip PE and it stops', 'Vận động không gây ra kinh nguyệt. Con nhớ lại chất nào điều khiển chu kì này.', 'Exercise does not cause periods. Recall which substances control this cycle.'),
          o('Chuyện này rất lạ, nên giấu kín đừng để ai biết', 'This is very strange; hide it and tell nobody', 'Giấu đi thì không ai giúp được Mai. Con nghĩ xem các bạn nữ tuổi dậy thì đều trải qua điều gì.', 'If she hides it, nobody can help. Think about what girls go through in puberty.')
        ],
        'Kinh nguyệt là hiện tượng bình thường ở tuổi dậy thì, chu kì mỗi người dài ngắn khác nhau. Đau nhiều hay lo lắng thì nói với người lớn tin cậy hoặc bác sĩ.',
        'Periods are a normal part of puberty, and cycles differ in length from person to person. If there is a lot of pain or worry, talk to a trusted adult or a doctor.')
    ] },
    { title: { vi: 'Phần 4 · Sinh vật và môi trường (Chương VIII)', en: 'Part 4 · Living things and the environment (Chapter VIII)' }, items: [
      // q20 · vận dụng · cần cả 15–32 °C và 50–90%
      q('q20', 'compute', 'b8-ecological-factors',
        'Giả sử cây X chịu được nhiệt độ 15–32 °C và cần 50–90% ánh nắng. Bảng ghi nhiệt độ quanh năm và phần ánh nắng ở bốn góc vườn. Nếu chỉ xét hai nhân tố này, nên trồng cây X ở góc nào?',
        'Suppose plant X tolerates 15–32 °C and needs 50–90% of full sunlight. The table gives the year-round temperature and share of sunlight in four garden corners. Judging by these two factors only, where should plant X go?',
        [
          o('Góc A', 'Corner A', 'Nhiệt độ ở đây hợp, nhưng con xem lại cột ánh nắng.', 'The temperature suits it, but check the sunlight column.'),
          o('Góc B', 'Corner B', 'Ánh nắng ở đây hợp, nhưng con so lúc lạnh nhất với giới hạn dưới của cây.', 'The sunlight suits it, but compare the coldest time with the lower limit of the plant.'),
          o('Góc C', 'Corner C', '18–31 °C nằm trọn trong 15–32 °C, và 80% nằm trong khoảng 50–90%.', '18–31 °C lies fully inside 15–32 °C, and 80% is between 50% and 90%.', true),
          o('Góc D', 'Corner D', 'Ánh nắng ở đây hợp, nhưng con so lúc nóng nhất với giới hạn trên của cây.', 'The sunlight suits it, but compare the hottest time with the upper limit of the plant.')
        ],
        'Mỗi nhân tố đều phải nằm trong giới hạn sinh thái. A thiếu nắng, B có lúc lạnh tới 12 °C, D có lúc nóng tới 35 °C. Chỉ C hợp cả hai.',
        'Every factor must stay within the tolerance limits. A lacks sunlight, B drops to 12 °C, D rises to 35 °C. Only C suits both.', figCorners),
      // q21 · vận dụng · (3 + 6 + 4 + 7) : 4 = 5
      q('q21', 'compute', 'b8-populations-communities',
        'Lớp 8B đếm cây rau má trong bốn ô đất ở vườn trường như hình. Tính chung cả bốn ô, mật độ cây rau má là bao nhiêu?',
        'Class 8B counts pennywort plants in four plots of the school garden, as shown. For the four plots together, what is the density?',
        [
          o('20 cây/m²', '20 plants/m²', 'Số này là tổng số cây. Mật độ còn phải chia cho diện tích đã đếm.', 'This is the total number of plants. Density also needs dividing by the area counted.'),
          o('5 cây/m²', '5 plants/m²', '(3 + 6 + 4 + 7) : 4 = 5, vì bốn ô rộng 4 m².', '(3 + 6 + 4 + 7) ÷ 4 = 5, because the four plots cover 4 m².', true),
          o('7 cây/m²', '7 plants/m²', 'Số này chỉ là mật độ ở ô đông cây nhất. Con phải tính cả ba ô còn lại.', 'This is only the density in the fullest plot. Include the other three plots.'),
          o('4 cây/m²', '4 plants/m²', 'Số này là số ô, cũng là diện tích. Con lấy số cây chia cho diện tích.', 'This is the number of plots, which is also the area. Divide the number of plants by the area.')
        ],
        'Mật độ = số cá thể : diện tích. Bốn ô có 20 cây trên 4 m², nên mật độ là 20 : 4 = 5 cây/m².',
        'Density = number of individuals ÷ area. The four plots have 20 plants on 4 m², so the density is 20 ÷ 4 = 5 plants/m².', figPlots),
      // q22 · vận dụng · 3 chuỗi; 2 mũi tên từ cỏ, 6 loài, 7 mũi tên
      q('q22', 'compute', 'b8-ecosystem',
        'Trong lưới thức ăn ở hình, có bao nhiêu chuỗi thức ăn bắt đầu từ cỏ và kết thúc ở diều hâu?',
        'In the food web shown, how many food chains start with grass and end with the hawk?',
        [
          o('2 chuỗi', '2 chains', 'Số này chỉ đếm các loài ăn cỏ. Có loài ăn cỏ lại là mồi của hơn một loài khác, con đi tiếp từng nhánh.', 'This only counts the grass eaters. One of them is eaten by more than one animal, so follow each branch.'),
          o('6 chuỗi', '6 chains', 'Số này đếm số loài trong lưới. Con lần theo mũi tên để đếm từng đường đi.', 'This counts the species in the web. Follow the arrows and count each route.'),
          o('7 chuỗi', '7 chains', 'Số này đếm mũi tên. Một chuỗi gồm nhiều mũi tên nối tiếp nhau từ đầu tới cuối.', 'This counts arrows. One chain is made of several arrows in a row, from start to end.'),
          o('3 chuỗi', '3 chains', 'Có một đường qua thỏ, một đường qua châu chấu và ếch, một đường qua châu chấu và chim sâu.', 'One route goes through the rabbit, one through the grasshopper and frog, one through the grasshopper and songbird.', true)
        ],
        'Ba chuỗi là: cỏ → thỏ → diều hâu; cỏ → châu chấu → ếch → diều hâu; cỏ → châu chấu → chim sâu → diều hâu. Các chuỗi có mắt xích chung tạo thành lưới.',
        'The three chains are: grass → rabbit → hawk; grass → grasshopper → frog → hawk; grass → grasshopper → songbird → hawk. Chains that share links form a web.', figWeb),
      // q23 · thông hiểu
      q('q23', 'connect', 'b8-biosphere',
        'Cây bần mọc ven sông: rễ cắm trong đất, lá lấy CO₂ từ không khí, gốc ngập trong nước sông. Đất, không khí, nước sông lần lượt thuộc quyển nào?',
        'A mangrove apple tree grows by a river: its roots are in the soil, its leaves take CO₂ from the air, and its base stands in river water. In order, which spheres are the soil, the air and the river water part of?',
        [
          o('Thạch quyển, khí quyển, thuỷ quyển', 'Lithosphere, atmosphere, hydrosphere', 'Thạch quyển là phần đất đá, khí quyển là không khí, thuỷ quyển là nước.', 'The lithosphere is rock and soil, the atmosphere is air, the hydrosphere is water.', true),
          o('Thuỷ quyển, khí quyển, thạch quyển', 'Hydrosphere, atmosphere, lithosphere', 'Chữ “thuỷ” chỉ nước, chữ “thạch” chỉ đá. Con ghép lại hai quyển này.', '“Hydro” means water and “litho” means stone. Match these two again.'),
          o('Thạch quyển, thuỷ quyển, khí quyển', 'Lithosphere, hydrosphere, atmosphere', 'Quyển thứ nhất hợp với đất. Con xem lại không khí và nước sông.', 'The first one fits the soil. Look again at the air and the river water.'),
          o('Khí quyển, thạch quyển, thuỷ quyển', 'Atmosphere, lithosphere, hydrosphere', 'Quyển thứ ba hợp với nước sông. Con xem lại đất và không khí.', 'The third one fits the river water. Look again at the soil and the air.')
        ],
        'Sinh vật sống nhờ cả ba quyển. Sinh quyển gồm mọi sinh vật cùng các nhân tố vô sinh ở thạch quyển, khí quyển và thuỷ quyển.',
        'Living things depend on all three. The biosphere is all living things together with the non-living factors in the lithosphere, atmosphere and hydrosphere.'),
      // q24 · đọc biểu đồ · 24 < 26 < 34 < 42 < 48
      q('q24', 'explain', 'b8-environment',
        'Trước đây nhiều rùa biển bị săn bắt khi lên bãi đẻ trứng. Từ năm 4, người dân canh bãi. Biểu đồ ghi số rùa lên bãi mỗi năm (giả sử). Nhận xét nào đúng?',
        'Many sea turtles used to be hunted when they came ashore to lay eggs. From year 4, local people guard the beach. The chart shows the turtles each year (made-up). Which comment is right?',
        [
          o('Canh bãi một năm là số rùa trở lại như năm 1', 'After one year of guarding, numbers matched year 1', 'Con so cột năm 4 với cột năm 1. Đàn rùa cần thời gian để hồi phục.', 'Compare the bars for year 4 and year 1. The turtles need time to recover.'),
          o('Số rùa giảm đều đặn suốt cả sáu năm ghi lại', 'Numbers fell steadily through all six years', 'Điều này chỉ đúng với ba năm đầu. Con đọc tiếp các cột sau vạch đỏ.', 'This is true only for the first three years. Read the bars after the red line.'),
          o('Số rùa tăng dần từ năm 4 nhưng chưa bằng năm 1', 'Numbers rise from year 4 but stay below year 1', '24, 26, 34, 42 tăng dần, và 42 vẫn nhỏ hơn 48.', '24, 26, 34, 42 is rising, and 42 is still less than 48.', true),
          o('Từ khi canh bãi, số rùa mỗi năm đều như nhau', 'Since guarding began, numbers have stayed the same', 'Ba cột cuối cao thấp khác nhau. Con đọc lại số ghi trên từng cột.', 'The last three bars differ in height. Read the number on each bar again.')
        ],
        'Ngăn săn bắt giúp đàn rùa có thêm con mới, nhưng phải nhiều năm mới hồi phục. Thấy ai săn bắt động vật hoang dã, con báo người lớn, không tự đến gần.',
        'Stopping hunting helps the turtles raise new young, but recovery takes many years. If you see anyone hunting wildlife, tell an adult and do not go near.', figTurtles)
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · Chương V · 0,18 A = 180 mA; tháo đèn thì mạch hở, 0 A; dòng điện từ cực dương qua M, đèn, N
    { id: 'tl1', points: 1, review: 'p8-meters',
      prompt: { vi: '**Bài 1** (1 điểm). Ở câu lạc bộ khoa học, thầy cô cùng các bạn lắp mạch pin với đèn sợi đốt như hình. Đèn đang sáng, ampe kế chỉ 0,18 A.\na) Đổi 0,18 A ra miliampe.\nb) Thầy cô tháo bóng đèn ra, công tắc vẫn đóng. Ampe kế chỉ bao nhiêu? Vì sao?\nc) Lắp đèn lại như cũ. Dòng điện đi qua đèn từ M sang N hay từ N sang M? Vì sao?\nd) Đảo hai cực của pin thì đèn còn sáng không? Vì sao phải đổi cả hai dây nối vào ampe kế?',
        en: '**Problem 1** (1 point). At the science club, a teacher and students build the battery circuit shown, with a filament lamp. The lamp is on and the ammeter reads 0.18 A.\na) Change 0.18 A to milliamperes.\nb) The teacher takes the lamp out; the switch stays closed. What does the ammeter read? Why?\nc) The lamp is put back. Does the current go through it from M to N or from N to M? Why?\nd) If the poles of the cell are swapped, does the lamp still light? Why must the two wires at the ammeter be swapped too?' },
      solution: { vi: '• a) 1 A = 1 000 mA nên 0,18 A = 0,18 × 1 000 = 180 mA (0,25 điểm)\n• b) Ampe kế chỉ 0. Chỗ lắp đèn bị hở nên mạch không còn kín và không có dòng điện (0,25 điểm)\n• c) Từ M sang N. Ở mạch ngoài, dòng điện đi từ cực dương của pin, qua công tắc, ampe kế, tới M, qua đèn, tới N rồi về cực âm (0,25 điểm)\n• d) Đèn sợi đốt vẫn sáng, vì mạch vẫn kín. Dòng điện đổi chiều, nên phải đổi hai dây để dòng điện lại đi vào chốt (+) của ampe kế (0,25 điểm)\n• An toàn: chỉ lắp mạch pin cùng người lớn, không nối ampe kế thẳng vào hai cực pin, không thử với ổ cắm điện.\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay đúng kết quả mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 1 A = 1 000 mA, so 0.18 A = 0.18 × 1 000 = 180 mA (0.25 pts)\n• b) It reads 0. There is a gap where the lamp was, so the loop is broken and no current flows (0.25 pts)\n• c) From M to N. Outside the cell, current goes from the positive pole through the switch and the ammeter to M, through the lamp to N, then to the negative pole (0.25 pts)\n• d) A filament lamp still lights because the loop is still complete. The current reverses, so the wires are swapped to let it enter the (+) terminal of the ammeter again (0.25 pts)\n• Safety: build battery circuits only with an adult, never connect an ammeter straight across a cell, never try this with a wall socket.\n• Mark yourself: all four parts right is **All right**; two or three parts, or right results without reasons, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figMeter },
    // tl2 · Chương VII · lọc ở cầu thận, tái hấp thụ ở ống thận
    { id: 'tl2', points: 1, review: 'b8-excretion',
      prompt: { vi: '**Bài 2** (1 điểm). Bảng cho biết ba thứ trong máu của một người khoẻ có mặt ở dịch lọc cầu thận và ở nước tiểu hay không. Glucose trong nước tiểu ít tới mức coi như không có.\na) Kể theo thứ tự các cơ quan nước tiểu đi qua, bắt đầu từ thận.\nb) Vì sao dịch lọc không có tế bào máu?\nc) Vì sao glucose có trong dịch lọc mà nước tiểu lại hầu như không có?\nd) Đi cắm trại, Khôi thấy nước tiểu của mình có màu hồng. Khôi nên làm gì? Nêu thêm một việc hằng ngày giúp giữ thận khoẻ.',
        en: '**Problem 2** (1 point). The table shows whether three things in the blood of a healthy person are found in the kidney filtrate and in urine. Glucose in urine is so little that it counts as none.\na) List in order the organs urine passes through, starting from the kidneys.\nb) Why are there no blood cells in the filtrate?\nc) Why is glucose in the filtrate but almost absent from urine?\nd) On a camping trip, Khoi notices pink urine. What should Khoi do? Also give one daily habit that keeps kidneys healthy.' },
      solution: { vi: '• a) Thận → ống dẫn nước tiểu → bóng đái → ống đái (0,25 điểm)\n• b) Lỗ trên màng lọc cầu thận rất nhỏ, tế bào máu không lọt qua nên ở lại trong máu (0,25 điểm)\n• c) Khi dịch lọc chảy qua ống thận, glucose được đưa trở lại máu vì cơ thể còn cần (0,25 điểm)\n• d) Báo ngay người lớn để được đưa đi khám, không giấu và không tự uống thuốc. Việc hằng ngày: uống đủ nước, ăn vừa mặn hoặc không nhịn tiểu; nêu một việc là được (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay kể thiếu một cơ quan, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Kidneys → ureters → bladder → urethra (0.25 pts)\n• b) The holes in the filter of the glomerulus are tiny; blood cells cannot pass, so they stay in the blood (0.25 pts)\n• c) As the filtrate flows along the kidney tubules, glucose is taken back into the blood because the body still needs it (0.25 pts)\n• d) Tell an adult at once and see a doctor; do not hide it or take medicine on your own. Daily habits: drink enough water, do not eat too salty, or do not hold urine; one is enough (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or one organ missing, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figFilter },
    // tl3 · Chương VIII · cam → sâu → kiến vàng → thằn lằn; kiến bậc 2; mất thằn lằn: kiến tăng, sâu giảm
    { id: 'tl3', points: 1, review: 'b8-ecosystem',
      prompt: { vi: '**Bài 3** (1 điểm). Trong một vườn cam, sâu ăn lá cam, kiến vàng ăn sâu, thằn lằn ăn kiến vàng.\na) Viết chuỗi thức ăn gồm bốn sinh vật này.\nb) Đâu là sinh vật sản xuất? Kiến vàng là sinh vật tiêu thụ bậc mấy?\nc) Giả sử thằn lằn bị bắt gần hết, các điều kiện khác như cũ. Lúc đầu, số kiến vàng và số sâu có thể thay đổi thế nào? Vì sao?\nd) Lá cam rụng xuống đất rồi mục dần. Nhóm sinh vật nào làm việc đó? Việc đó có lợi gì cho cây cam?',
        en: '**Problem 3** (1 point). In an orange orchard, caterpillars eat orange leaves, weaver ants eat the caterpillars, and lizards eat the ants.\na) Write the food chain with these four living things.\nb) Which one is the producer? What level of consumer is the ant?\nc) Suppose nearly all the lizards are caught and nothing else changes. At first, how may the numbers of ants and caterpillars change? Why?\nd) Fallen orange leaves slowly rot in the soil. Which group of living things does this? How does it help the orange trees?' },
      solution: { vi: '• a) Cây cam → sâu → kiến vàng → thằn lằn, mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó (0,25 điểm)\n• b) Cây cam là sinh vật sản xuất. Sâu là bậc 1 nên kiến vàng là sinh vật tiêu thụ bậc 2 (0,25 điểm)\n• c) Kiến vàng bớt kẻ ăn nên lúc đầu có thể tăng. Nhiều kiến hơn thì sâu bị ăn nhiều hơn, nên số sâu có thể giảm (0,25 điểm)\n• d) Sinh vật phân giải, như nấm và vi khuẩn. Chúng biến lá mục thành chất khoáng trong đất để cây cam hấp thụ lại (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay vẽ ngược mũi tên nhưng làm đúng các ý sau, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Orange tree → caterpillar → weaver ant → lizard; each arrow goes from the one eaten to the one that eats it (0.25 pts)\n• b) The orange tree is the producer. The caterpillar is a level 1 consumer, so the ant is a level 2 consumer (0.25 pts)\n• c) With fewer lizards eating them, ants may increase at first. More ants eat more caterpillars, so caterpillars may decrease (0.25 pts)\n• d) Decomposers, such as fungi and bacteria. They turn rotting leaves into minerals in the soil that the orange trees can take up again (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or reversed arrows but the rest right, is **Partly right**; one part or none is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'khtn8-hk2', course: 'khtn8', grade: 8, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Khoa học tự nhiên 8', en: 'End-of-year review · Grade 8 science' },
    scope: { vi: 'Chương V–VIII: Điện, Nhiệt, Cơ thể người, Sinh vật và môi trường', en: 'Chapters V–VIII: Electricity, Heat, The human body, Living things and the environment' },
    intro: [{ vi: 'Đề ôn cuối năm gồm 24 câu trắc nghiệm và 3 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'An end-of-year review with 24 multiple-choice questions and 3 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

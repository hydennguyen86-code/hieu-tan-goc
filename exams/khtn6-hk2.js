/* Ôn cuối năm · Khoa học tự nhiên 6 (Kết nối tri thức): Chương VII Đa dạng thế giới sống, VIII Lực trong đời sống,
 * IX Năng lượng, X Trái Đất và bầu trời. 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải), 60 phút.
 * Đề "Ôn cuối năm" (final: true, month: 5): 10 câu phần đã ôn giữa kì (Chương VII, VIII), 14 câu phần sau (Chương IX, X).
 * Mọi bài trong phạm vi đều được hỏi; hai bài thực hành b6-lab-microbes, b6-lab-field nằm ở tự luận tl1.
 * Bài p6-star-north (sao Bắc Cực) là bài mở rộng, SGK không dạy ở Bài 52–55 nên không đưa vào đề.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * 12 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q02, q03, q08, q12, q14, q16, q17, q19, q21, tl2, tl3.
 * tests/exams-khtn6-hk2.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#cbd5e1', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', NIGHT = '#334155', LIT = '#fde047', FILL = '#dbeafe';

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
  var figKey = (function () {
    function ask(x, y, w, vi, en) { return rect(x, y, w, 36, FILL, BLUE, 'ask', 8) + label(x + w / 2, y + 18, vi, en); }
    function end(x, y, w, vi, en) { return rect(x, y, w, 36, '#fef9c3', AMBER, 'end', 8) + label(x + w / 2, y + 18, vi, en); }
    function yes(x1, y1, x2, y2, lx, ly) { return arrow(x1, y1, x2, y2, SOFT) + label(lx, ly, 'có', 'yes', { color: GREEN }); }
    function no(x1, y1, x2, y2, lx, ly) { return arrow(x1, y1, x2, y2, SOFT) + label(lx, ly, 'không', 'no', { color: RED }); }
    return fig(226,
      ask(105, 12, 190, 'Có xương sống?', 'Has a backbone?') + yes(160, 48, 115, 92, 116, 66) + no(240, 48, 285, 92, 302, 66) +
      ask(24, 92, 160, 'Có lông vũ?', 'Has feathers?') + ask(230, 92, 120, '?', '') +
      yes(74, 128, 54, 176, 40, 146) + no(134, 128, 154, 176, 182, 146) + yes(262, 128, 242, 176, 232, 146) + no(318, 128, 338, 176, 363, 146) +
      end(12, 176, 76, 'cò', 'egret') + end(110, 176, 84, 'nhái', 'frog') + end(204, 176, 84, 'bọ ngựa', 'mantis') + end(304, 176, 84, 'sứa', 'jellyfish'),
      'Khoá cho bốn con vật. Có xương sống? Có: hỏi tiếp có lông vũ không, có là cò, không là nhái. Không có xương sống: tới ô dấu hỏi, trả lời có là bọ ngựa, không là sứa.',
      'A key for four animals. Has a backbone? Yes: next, has feathers? Yes is egret, no is frog. No backbone: go to the box with a question mark; yes is mantis, no is jellyfish.');
  })();

  /* q02: 1 nghìn vi khuẩn = 1 */
  var figGerms = (function () {
    var warm = [10, 40, 160], cold = [10, 12, 15], s = line(24, 216, 376, 216, INK, 3);
    [0, 1, 2].forEach(function (i) {
      var x = 34 + i * 120;
      s += rect(x, 216 - warm[i], 46, warm[i], '#fdba74', AMBER, 'warm') + rect(x + 50, 216 - cold[i], 46, cold[i], '#93c5fd', BLUE, 'cold') +
        label(x + 23, 216 - warm[i] - 16, String(warm[i]), '', { color: AMBER }) + label(x + 73, 216 - cold[i] - 16, String(cold[i]), '', { color: BLUE }) +
        label(x + 48, 234, (i * 3) + ' giờ', (i * 3) + ' h', { weight: 600 });
    });
    s += rect(24, 14, 20, 20, '#fdba74', AMBER) + label(52, 24, 'để trên bàn', 'on the table', { anchor: 'start', weight: 600 }) +
      rect(24, 42, 20, 20, '#93c5fd', BLUE) + label(52, 52, 'trong tủ lạnh', 'in the fridge', { anchor: 'start', weight: 600 });
    return fig(256, s, 'Biểu đồ số vi khuẩn (nghìn con) trên hai miếng cá sau 0, 3, 6 giờ. Miếng để trên bàn: 10, 40, 160. Miếng trong tủ lạnh: 10, 12, 15.',
      'Bar chart of bacteria (thousands) on two pieces of fish after 0, 3, 6 hours. On the table: 10, 40, 160. In the fridge: 10, 12, 15.');
  })();

  var figXY = fig(204, table([12, 248, 318, 388], [12, 48, 97, 146, 192], [
    [['Đặc điểm', 'Feature'], 'X', 'Y'],
    [['Có tế bào chất', 'Has cytoplasm'], ['không', 'no'], ['có', 'yes']],
    [['Có vỏ protein, lõi', 'Protein coat, core'], ['có', 'yes'], ['không', 'no']],
    [['Tự nhân lên ở sữa', 'Multiplies in milk'], ['không', 'no'], ['có', 'yes']]
  ]), 'Bảng so sánh X và Y. Có tế bào chất: X không, Y có. Có vỏ protein bọc lõi: X có, Y không. Tự nhân lên trong sữa: X không, Y có.',
    'Table comparing X and Y. Has cytoplasm: X no, Y yes. Has a protein coat around a core: X yes, Y no. Multiplies by itself in milk: X no, Y yes.');

  /* q08: 100 g = 90, 1 cm = 11; gốc (70, 222) */
  var figLength = (function () {
    var v = [8, 10, 12, 14], s = '', i;
    function X(k) { return 70 + k * 90; }
    function Y(c) { return 222 - c * 11; }
    for (i = 0; i <= 16; i += 2) s += line(70, Y(i), 352, Y(i), GRID, i % 4 ? 1 : 2, 'grid') + (i % 4 ? '' : label(60, Y(i), String(i), '', { anchor: 'end', weight: 600 }));
    v.forEach(function (c, k) { s += line(X(k), Y(0), X(k), Y(16), GRID, 1, 'grid') + label(X(k), 242, String(k * 100), '', { weight: 600 }); });
    s += line(70, Y(0), 70, Y(16), INK, 3) + line(70, Y(0), 352, Y(0), INK, 3) + line(X(0), Y(8), X(3), Y(14), BLUE, 4, 'graph');
    v.forEach(function (c, k) { s += circle(X(k), Y(c), 6, BLUE, '', 'pt'); });
    s += label(12, 14, 'Chiều dài (cm)', 'Length (cm)', { anchor: 'start' }) + label(210, 268, 'Khối lượng vật treo (g)', 'Hung mass (g)');
    return fig(288, s, 'Đồ thị chiều dài lò xo theo khối lượng vật treo: 0 g ứng với 8 cm, 100 g với 10 cm, 200 g với 12 cm, 300 g với 14 cm.',
      'Graph of spring length against hung mass: 8 cm at 0 g, 10 cm at 100 g, 12 cm at 200 g, 14 cm at 300 g.');
  })();

  var figCoconut = (function () {
    var s = line(30, 206, 370, 206, '#65a30d', 5) + path('M110 206 C 116 150 112 100 124 52', '#92400e', 12);
    [[-62, 22], [-52, -14], [-10, -34], [46, -24], [66, 14]].forEach(function (d) { s += path('M124 52 Q ' + f(124 + d[0] * 0.6) + ' ' + f(52 + d[1] - 14) + ' ' + f(124 + d[0]) + ' ' + f(52 + d[1]), '#16a34a', 7); });
    [[150, 66], [220, 132], [290, 192]].forEach(function (p, i) { s += circle(p[0], p[1], 13, '#a3e635', '#3f6212', 'nut') + label(p[0] + (i ? 30 : 10), p[1] + (i ? -2 : 32), String(i + 1), '', { size: 24, color: RED }); });
    s += arrow(220, 150, 220, 184, SOFT);
    return fig(222, s, 'Ba vị trí của quả dừa. Vị trí 1: đang treo yên trên cây. Vị trí 2: đang rơi, còn cách mặt đất một đoạn. Vị trí 3: nằm yên trên mặt đất.',
      'Three positions of a coconut. Position 1: hanging still on the tree. Position 2: falling, still above the ground. Position 3: lying still on the ground.');
  })();

  /* q14: 100 J = 42 */
  var figPumps = (function () {
    var d = [['M', 300, 200], ['N', 280, 120]], s = '';
    d.forEach(function (r, i) {
      var y = 24 + i * 62, u = r[1] * 0.42, w = r[2] * 0.42;
      s += label(28, y + 20, r[0], '', { size: 24 }) + rect(52, y, u, 40, '#86efac', GREEN, 'useful') + rect(52 + u, y, w, 40, '#fca5a5', RED, 'waste') + label(52 + u / 2, y + 20, r[1] + ' J', '') + label(62 + u + w, y + 20, 'nhận ' + (r[1] + r[2]) + ' J', 'gets ' + (r[1] + r[2]) + ' J', { anchor: 'start', weight: 600 });
    });
    s += rect(24, 148, 20, 20, '#86efac', GREEN) + label(52, 158, 'có ích', 'useful', { anchor: 'start', weight: 600 }) + rect(170, 148, 20, 20, '#fca5a5', RED) + label(198, 158, 'hao phí', 'wasted', { anchor: 'start', weight: 600 });
    return fig(184, s, 'Hai thanh năng lượng trong mỗi giây. Máy M nhận 500 J, phần có ích 300 J. Máy N nhận 400 J, phần có ích 280 J. Phần còn lại của mỗi thanh là hao phí, chưa ghi số.',
      'Two energy bars for each second. Pump M takes in 500 J, 300 J useful. Pump N takes in 400 J, 280 J useful. The rest of each bar is wasted; its number is not shown.');
  })();

  /* q16: 1% = 5 */
  var figIsland = (function () {
    var d = [['Gió', 'Wind', 30, '#7dd3fc'], ['Nắng', 'Sun', 25, '#fde047'], ['Rơm rạ', 'Straw', 10, '#d9f99d'], ['Dầu mỏ', 'Oil', 35, '#94a3b8']], s = '';
    d.forEach(function (r, i) {
      var y = 16 + i * 46;
      s += label(100, y + 17, r[0], r[1], { anchor: 'end' }) + rect(112, y, r[2] * 5, 34, r[3], INK, 'share') + label(112 + r[2] * 5 + 12, y + 17, r[2] + '%', '', { anchor: 'start' });
    });
    return fig(206, s, 'Nguồn làm ra điện của một hòn đảo: gió 30%, nắng 25%, rơm rạ 10%, dầu mỏ 35%.', 'Sources of an island’s electricity: wind 30%, sun 25%, straw 10%, oil 35%.');
  })();

  /* q17: nhìn từ phía trên cực Bắc; Trái Đất quay ngược chiều kim đồng hồ (tây sang đông); nắng tới từ bên trái */
  var figDawn = (function () {
    var cx = 230, cy = 118, r = 74, s = '';
    function at(deg, k) { var a = deg * Math.PI / 180; return [cx + Math.cos(a) * k, cy - Math.sin(a) * k]; }
    [58, 98, 138, 178].forEach(function (y) { s += arrow(24, y, 118, y, AMBER, 'ray'); });
    s += label(16, 26, 'nắng', 'sunlight', { anchor: 'start', color: AMBER });
    s += circle(cx, cy, r, NIGHT, INK, 'earth') + path('M' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 0 ' + cx + ' ' + (cy + r) + ' Z', INK, 2, '#e0f2fe', 'day') + circle(cx, cy, 4, RED, '', 'pole');
    [['X', 68], ['Y', 28]].forEach(function (p) { var a = at(p[1], r), b = at(p[1], r + 22); s += circle(a[0], a[1], 7, '#fff', RED, 'place') + label(b[0], b[1], p[0], '', { size: 24, color: RED }); });
    var e = at(-50, 100), m = at(-10, 100), g = at(1, 100);
    s += path('M' + f(e[0]) + ' ' + f(e[1]) + ' A100 100 0 0 0 ' + f(m[0]) + ' ' + f(m[1]), BLUE, 4) + arrow(m[0], m[1], g[0], g[1], BLUE, 'spin', 4) + label(340, 212, 'chiều quay', 'spin', { color: BLUE });
    return fig(232, s, 'Trái Đất nhìn từ phía trên cực Bắc, nắng chiếu từ bên trái nên nửa trái sáng, nửa phải tối. Trái Đất quay ngược chiều kim đồng hồ. X và Y đều ở nửa tối; X ở gần ranh giới sáng tối hơn, Y ở phía sau X theo chiều quay.',
      'The Earth seen from above the North Pole. Sunlight comes from the left, so the left half is lit and the right half is dark. The Earth spins anticlockwise. X and Y are both in the dark half; X is nearer the edge of the light, and Y is behind X in the direction of spin.');
  })();

  /* q19: 1 AU = 220, Mặt Trời ở x = 30 */
  var figAU = (function () {
    var s = line(30, 90, 386, 90, INK, 3), i;
    function X(a) { return 30 + a * 220; }
    for (i = 0; i <= 16; i++) s += line(X(i / 10), 90, X(i / 10), i % 5 ? 98 : 106, INK, 2, 'tick');
    [['0', '0', 0], ['0,5', '0.5', 0.5], ['1', '1', 1], ['1,5', '1.5', 1.5]].forEach(function (t) { s += label(X(t[2]), 124, t[0], t[1], { weight: 600 }); });
    s += label(200, 154, 'Khoảng cách tới Mặt Trời (AU)', 'Distance from the Sun (AU)');
    s += circle(X(0), 72, 15, '#facc15', AMBER, 'sun') + circle(X(0.7), 76, 9, '#fdba74', INK, 'planet') + circle(X(1), 76, 9, '#60a5fa', INK, 'planet') + circle(X(1.5), 76, 9, '#f87171', INK, 'planet');
    s += label(12, 36, 'Mặt Trời', 'Sun', { anchor: 'start' }) + label(X(0.7), 46, 'K', '') + label(X(1), 46, 'Trái Đất', 'Earth') + label(X(1.5), 46, 'L', '');
    return fig(176, s, 'Trục khoảng cách tới Mặt Trời, mỗi vạch nhỏ 0,1 AU. Hành tinh K ở vạch thứ bảy, Trái Đất ở vạch 1, hành tinh L ở vạch 1,5. Cỡ các thiên thể không đúng tỉ lệ.',
      'An axis of distance from the Sun with small marks every 0.1 AU. Planet K is at the seventh mark, the Earth at 1 and planet L at 1.5. The sizes of the bodies are not to scale.');
  })();

  /** Mặt Trăng tâm (x, y): nửa sáng ở bên phải (side = 1), bên trái (−1), sáng cả (2), tối cả (0). */
  function moon(x, y, r, side, cls) {
    var s = circle(x, y, r, side === 2 ? LIT : NIGHT, INK, cls || 'moon');
    if (side === 1 || side === -1) s += path('M' + f(x) + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 0 ' + (side === 1 ? 1 : 0) + ' ' + f(x) + ' ' + f(y + r) + ' Z', INK, 1, LIT, 'lit');
    return s;
  }
  var figOrbit = (function () {
    var cx = 170, cy = 150, R = 92, s = circle(cx, cy, R, 'none', '#94a3b8', 'orbit') + circle(cx, cy, 22, '#60a5fa', INK, 'earth') + label(cx, cy + 40, 'Trái Đất', 'Earth');
    [[1, R, 0, 32, 0], [2, 0, -R, 0, -32], [3, -R, 0, -32, 0], [4, 0, R, 0, 32]].forEach(function (p) { s += moon(cx + p[1], cy + p[2], 17, 1) + label(cx + p[1] + p[3], cy + p[2] + p[4], String(p[0]), '', { size: 24, color: RED }); });
    [96, 150, 204].forEach(function (y) { s += arrow(386, y, 318, y, AMBER, 'ray'); });
    s += label(392, 60, 'nắng', 'sunlight', { anchor: 'end', color: AMBER });
    s += arrow(cx + R * Math.cos(Math.PI / 3.4), cy - R * Math.sin(Math.PI / 3.4), cx + R * Math.cos(Math.PI / 2.7), cy - R * Math.sin(Math.PI / 2.7), BLUE, 'move', 4);
    return fig(300, s, 'Mặt Trăng đi quanh Trái Đất ngược chiều kim đồng hồ, nhìn từ trên xuống, không đúng tỉ lệ. Nắng tới từ bên phải. Vị trí 1 ở bên phải Trái Đất, 2 ở phía trên, 3 ở bên trái, 4 ở phía dưới. Ở vị trí nào nửa bên phải của Mặt Trăng cũng sáng.',
      'The Moon goes anticlockwise round the Earth, seen from above, not to scale. Sunlight comes from the right. Position 1 is to the right of the Earth, 2 above, 3 to the left, 4 below. At every position the right half of the Moon is lit.');
  })();

  var figLamps = fig(150, table([12, 150, 270, 388], [12, 60, 98, 136], [
    [['Mỗi giây', 'Each second'], ['Nhận vào', 'Takes in'], ['Ánh sáng', 'Light']],
    [['Đèn cũ', 'Old lamp'], '60 J', '6 J'],
    [['Đèn mới', 'New lamp'], '9 J', '6 J']
  ]), 'Bảng năng lượng mỗi giây. Đèn cũ nhận 60 J, cho 6 J ánh sáng. Đèn mới nhận 9 J, cho 6 J ánh sáng.', 'Table of energy each second. The old lamp takes in 60 J and gives 6 J of light. The new lamp takes in 9 J and gives 6 J of light.');

  var figDiary = (function () {
    var s = '';
    [['A', 2], ['B', -1], ['C', 0], ['D', 1]].forEach(function (p, i) { s += rect(14 + i * 95, 14, 87, 122, '#f8fafc', SOFT, 'photo', 6) + moon(57.5 + i * 95, 62, 32, p[1]) + label(57.5 + i * 95, 116, p[0], '', { size: 24 }); });
    return fig(150, s, 'Bốn hình Mặt Trăng trong sổ của Duyên. A: sáng cả hình tròn. B: chỉ nửa bên trái sáng. C: tối cả. D: chỉ nửa bên phải sáng.',
      'Four Moon drawings in Duyen’s notebook. A: the whole disc is lit. B: only the left half is lit. C: all dark. D: only the right half is lit.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Đa dạng thế giới sống (Chương VII)', en: 'Part 1 · The diversity of life (Chapter VII)' }, items: [
      // q01 · vận dụng, đọc khoá · bọ ngựa có chân chia đốt, sứa không có chân
      q('q01', 'connect', 'b6-classification',
        'Nhóm của Bách đang lập khoá lưỡng phân cho cò, nhái, bọ ngựa và sứa. Câu hỏi nào đặt được vào ô có dấu hỏi?',
        'Bach’s group is making a dichotomous key for an egret, a frog, a mantis and a jellyfish. Which question fits the box with the question mark?',
        [
          o('Có bốn chân và biết nhảy xa?', 'Has four legs and jumps far?', 'Bọ ngựa và sứa đều trả lời “không”. Câu này còn hỏi hai đặc điểm cùng lúc.', 'Both the mantis and the jellyfish would answer “no”. It also asks about two features at once.'),
          o('Trông đẹp hay trông xấu?', 'Does it look pretty or ugly?', 'Đẹp hay xấu tuỳ cảm nhận mỗi người. Con tìm một đặc điểm ai nhìn cũng thấy như nhau.', 'Pretty or ugly depends on the person. Look for a feature that everyone sees the same way.'),
          o('Có chân chia thành nhiều đốt?', 'Has legs made of joined segments?', 'Bọ ngựa có chân chia đốt, sứa không có chân, nên câu này tách được hai con.', 'A mantis has jointed legs and a jellyfish has no legs, so this separates the two.', true),
          o('Sống được lâu hay sống ngắn?', 'Does it live a long or a short time?', 'Nhìn con vật thì không biết nó sống bao lâu. Con tìm một đặc điểm thấy được trên cơ thể.', 'You cannot see how long an animal lives. Look for a feature that shows on its body.')
        ],
        'Mỗi câu trong khoá hỏi về một đặc điểm có hoặc không, và phải chia được nhóm thành hai nhánh.',
        'Each question in a key asks about one feature that is present or absent, and it must split the group into two branches.', figKey),
      // q02 · đọc biểu đồ · tủ lạnh: 10 → 12 → 15 vẫn tăng, chậm hơn 10 → 40 → 160
      q('q02', 'explain', 'b6-bacteria',
        'Hai miếng cá tươi như nhau, một miếng để trên bàn, một miếng cất tủ lạnh. Biểu đồ ghi số vi khuẩn trên mỗi miếng, tính bằng nghìn con (giả sử). Nhận xét nào đúng?',
        'Of two equal pieces of fresh fish, one is left on the table and one goes in the fridge. The chart shows the bacteria on each, in thousands (made-up). Which comment is right?',
        [
          o('Trong tủ lạnh, vi khuẩn vẫn tăng nhưng chậm hơn', 'In the fridge, bacteria still grow, but more slowly', 'Từ 10 lên 12 rồi 15 là vẫn tăng, ít hơn nhiều so với 10, 40, 160.', 'Going from 10 to 12 to 15 is still growth, far less than 10, 40, 160.', true),
          o('Tủ lạnh diệt hết vi khuẩn có trên miếng cá', 'The fridge kills all the bacteria on the fish', 'Con đọc số trên các cột màu xanh: có cột nào về 0 không?', 'Read the numbers on the blue bars: does any of them reach 0?'),
          o('Trong tủ lạnh, số vi khuẩn giữ nguyên không đổi', 'In the fridge, the number of bacteria never changes', 'Các cột màu xanh thấp nhưng không bằng nhau. Con so số ở 0 giờ với số ở 6 giờ.', 'The blue bars are low but not equal. Compare the numbers at 0 h and 6 h.'),
          o('Sau 6 giờ, hai miếng cá có số vi khuẩn gần bằng nhau', 'After 6 hours, the two pieces have almost the same number', 'Con so chiều cao hai cột ở 6 giờ. Chúng chỉ bằng nhau lúc bắt đầu.', 'Compare the two bars at 6 h. They are equal only at the start.')
        ],
        'Giữ lạnh làm vi khuẩn chậm lại chứ không diệt hết. Vì vậy đồ ăn cất tủ lạnh vẫn có thể hỏng nếu để quá lâu.',
        'Cold slows bacteria down but does not kill them all. So food in the fridge can still go bad if it is kept too long.', figGerms),
      // q03 · thông hiểu, đọc bảng · X virus, Y vi khuẩn lactic
      q('q03', 'connect', 'b6-viruses',
        'Bảng so sánh hai vật rất nhỏ X và Y. Một trong hai là virus cúm, vật kia là vi khuẩn lactic. Kết luận nào đúng?',
        'The table compares two very tiny things, X and Y. One is a flu virus and the other is a lactic bacterium. Which conclusion is right?',
        [
          o('X là vi khuẩn, vì có vỏ protein bọc lõi', 'X is the bacterium, because of its protein coat and core', 'Vỏ protein bọc lõi di truyền là cấu tạo của loại kia. Con xem hàng về tế bào chất.', 'A protein coat around a genetic core belongs to the other one. Look at the cytoplasm row.'),
          o('Y là virus, vì tự nhân lên được trong sữa', 'Y is the virus, because it multiplies in milk', 'Con nhớ lại virus chỉ nhân lên được ở đâu. Sữa trong hộp không phải là tế bào sống.', 'Recall the only place where a virus can multiply. Milk in a carton is not a living cell.'),
          o('Chưa thể biết, vì cả hai đều rất nhỏ', 'It cannot be known, because both are very tiny', 'Bảng không so độ lớn mà so cấu tạo. Con xem vật nào có đủ phần của một tế bào.', 'The table compares structure, not size. See which one has the parts of a cell.'),
          o('X là virus, vì không có tế bào chất', 'X is the virus, because it has no cytoplasm', 'Virus chưa phải là tế bào nên không có tế bào chất, chỉ có vỏ protein và lõi.', 'A virus is not a cell, so it has no cytoplasm, only a protein coat and a core.', true)
        ],
        'Vi khuẩn là một tế bào, có thể tự nhân lên khi có thức ăn. Virus chỉ nhân lên khi đã vào trong một tế bào sống.',
        'A bacterium is a cell and can multiply by itself when it has food. A virus multiplies only once it is inside a living cell.', figXY),
      // q04 · nếu… thì · tảo làm ra thức ăn và oxygen
      q('q04', 'what-if', 'b6-protists-fungi',
        'Trong một ao nuôi cá mè, cá ăn rất nhiều tảo nhỏ. Giả sử tảo trong ao bỗng chết gần hết. Điều gì dễ xảy ra với đàn cá?',
        'In a pond, the silver carp feed mainly on tiny algae. Suppose nearly all the algae suddenly die. What is likely to happen to the fish?',
        [
          o('Cá lớn nhanh hơn vì không còn tảo giành thức ăn', 'They grow faster, as no algae compete for food', 'Tảo tự làm ra thức ăn, không giành thức ăn với cá. Con xem cá mè sống nhờ gì.', 'Algae make their own food and do not compete with fish. Check what the carp live on.'),
          o('Cá thiếu thức ăn và nước cũng bớt oxygen', 'They lack food, and the water has less oxygen', 'Tảo vừa là thức ăn của cá, vừa thêm oxygen cho nước khi có nắng.', 'Algae are food for the fish and add oxygen to the water in sunlight.', true),
          o('Cá không bị ảnh hưởng vì tảo quá nhỏ bé', 'Nothing, because algae are far too small to matter', 'Tảo nhỏ nhưng rất nhiều. Con nhớ lại hai việc tảo làm cho nước ao khi có nắng.', 'Algae are small but very many. Recall two things they do for pond water in sunlight.'),
          o('Cá tự quang hợp để thay cho phần tảo mất', 'They photosynthesise to replace the lost algae', 'Cá là động vật, không tự làm ra thức ăn từ ánh sáng. Con xem cá mè sống nhờ gì.', 'Fish are animals and cannot make food from light. Check what the carp live on.')
        ],
        'Tảo đơn bào là nguyên sinh vật rất nhỏ nhưng nuôi sống nhiều loài trong nước.',
        'Single-celled algae are tiny protists, yet they support many living things in the water.'),
      // q05 · vận dụng · phi lao là cây hạt kín
      q('q05', 'real-world', 'b6-plants',
        'Cây phi lao chắn gió ở bờ biển có tán lá trông như lá thông. Nhưng phi lao có hoa rất nhỏ, và hạt nằm trong quả. Phi lao thuộc nhóm nào?',
        'The casuarina, planted as a windbreak on beaches, looks as if it has pine needles. But it has very small flowers, and its seeds are inside fruits. Which group is it in?',
        [
          o('Hạt trần, vì tán lá trông giống lá thông', 'Gymnosperms, because it looks like a pine', 'Hình dáng lá dễ làm mình nhầm. Con dựa vào hoa và chỗ nằm của hạt.', 'The look of leaves can mislead. Use the flowers and where the seeds are.'),
          o('Hạt kín, vì có hoa và hạt nằm trong quả', 'Flowering plants, because its seeds are in fruits', 'Hoa và hạt nằm trong quả là dấu hiệu của cây hạt kín.', 'Flowers and seeds inside fruits are the signs of flowering plants.', true),
          o('Dương xỉ, vì hoa nhỏ quá khó nhìn thấy', 'Ferns, because the flowers are too small to see', 'Hoa nhỏ vẫn là hoa. Dương xỉ sinh sản bằng bào tử, không có hạt.', 'Small flowers are still flowers. Ferns reproduce by spores and have no seeds.'),
          o('Rêu, vì mọc được ở nơi nhiều gió và cát', 'Mosses, because it grows in wind and sand', 'Nơi sống không quyết định nhóm. Con nhớ rêu nhỏ bé vì thiếu bộ phận nào.', 'Where it lives does not decide the group. Recall which part mosses lack, keeping them tiny.')
        ],
        'Muốn xếp nhóm cây, con tìm bộ phận sinh sản trước: bào tử, nón hay hoa quả. Lá và chiều cao chỉ để tham khảo.',
        'To group a plant, look first for its reproductive parts: spores, cones, or flowers and fruits. Leaves and height are only hints.'),
      // q06 · nhận biết · chim cánh cụt là chim
      q('q06', 'explain', 'b6-animals',
        'Chim cánh cụt không bay được nhưng bơi rất giỏi. Mình nó phủ kín lông vũ. Nên xếp nó vào nhóm nào, vì sao?',
        'Penguins cannot fly but swim very well. Their bodies are covered with feathers. Which group do they belong to, and why?',
        [
          o('Nhóm cá, vì nó bơi giỏi và bắt mồi dưới biển', 'Fish, because they swim well and hunt in the sea', 'Nhiều con vật thuộc nhóm khác cũng bơi giỏi. Con nhìn lớp phủ bên ngoài cơ thể.', 'Many animals in other groups swim well too. Look at what covers the body.'),
          o('Nhóm lưỡng cư, vì nó vừa ở nước vừa ở cạn', 'Amphibians, because they live in water and on land', 'Lưỡng cư có da trần, ẩm. Con nhìn lớp phủ bên ngoài cơ thể con vật này.', 'Amphibians have bare, moist skin. Look at what covers this animal’s body.'),
          o('Nhóm thú, vì lớp lông dày giữ cho nó ấm', 'Mammals, because thick hair keeps them warm', 'Thú có lông mao, còn đề bài nói tới một loại lông khác. Con đọc lại loại lông ấy.', 'Mammals have hair, but the question names something else. Read what covers the body again.'),
          o('Nhóm chim, vì mình nó có lông vũ', 'Birds, because they have feathers', 'Trong các nhóm có xương sống, chỉ chim có lông vũ, dù bay được hay không.', 'Among vertebrates only birds have feathers, whether they can fly or not.', true)
        ],
        'Bay, bơi hay chạy là cách sống. Muốn xếp nhóm, con dựa vào cấu tạo cơ thể.',
        'Flying, swimming or running is a way of life. To put an animal in a group, use the structure of its body.'),
      // q07 · đời sống · không mua đồ làm từ động vật quý hiếm
      q('q07', 'real-world', 'b6-biodiversity',
        'Đi biển cùng gia đình, Hân được mời mua chiếc lược làm từ mai đồi mồi, một loài rùa biển quý hiếm. Hân nên làm gì để góp phần giữ loài này?',
        'On a beach trip, Han is offered a comb made from the shell of the hawksbill, a rare sea turtle. What should Han do to help keep this species?',
        [
          o('Không mua, và kể cho người lớn đi cùng biết', 'Not buy it, and tell the adults on the trip', 'Không ai mua thì người ta bớt lí do để săn bắt loài này.', 'If nobody buys, there is less reason to hunt the species.', true),
          o('Mua một chiếc, vì con rùa ấy đã chết rồi', 'Buy one, because that turtle is already dead', 'Mỗi lần có người mua, người bán lại muốn bắt thêm con khác. Con nghĩ tới những con còn sống.', 'Every sale makes sellers want to catch another. Think of the turtles still alive.'),
          o('Mua thật nhiều để người khác không mua được', 'Buy a lot so that nobody else can buy any', 'Bán được càng nhiều thì càng nhiều rùa bị săn bắt. Con nghĩ xem người bán sẽ làm gì tiếp.', 'The more that is sold, the more turtles are hunted. Think what the seller will do next.'),
          o('Xin một chiếc làm quà, vì không trả tiền thì không hại', 'Ask for one as a gift, since not paying does no harm', 'Chiếc lược vẫn được làm từ mai rùa bị bắt. Con tìm cách không tiếp tay cho việc săn bắt.', 'The comb is still made from a hunted turtle. Find a way that does not support hunting.')
        ],
        'Săn bắt, mua bán loài quý hiếm làm đa dạng sinh học giảm đi. Luật cũng cấm buôn bán những loài này.',
        'Hunting and trading rare species reduces biodiversity. The law also bans trade in them.')
    ] },
    { title: { vi: 'Phần 2 · Lực trong đời sống (Chương VIII)', en: 'Part 2 · Forces in everyday life (Chapter VIII)' }, items: [
      // q08 · đọc đồ thị · l₀ = 8 cm; Δl = 14 − 8 = 6 cm
      q('q08', 'compute', 'p6-spring',
        'Đồ thị cho biết chiều dài một lò xo khi treo các vật khác nhau (giả sử). Chiều dài ban đầu của lò xo và độ dãn khi treo 300 g là bao nhiêu?',
        'The graph shows the length of a spring with different masses hung on it (made-up). What are its original length and its stretch with 300 g?',
        [
          // lỗi: coi chiều dài là độ dãn
          o('Ban đầu 8 cm, dãn 14 cm', 'Original 8 cm, stretch 14 cm', 'Số 14 cm là cả chiều dài lò xo khi treo vật. Con trừ đi chiều dài ban đầu.', '14 cm is the whole length with the mass on. Take away the original length.'),
          // lỗi: lấy điểm 100 g làm lúc đầu
          o('Ban đầu 10 cm, dãn 4 cm', 'Original 10 cm, stretch 4 cm', 'Số 10 cm là lúc đã treo 100 g. Con đọc điểm ứng với 0 g.', '10 cm is with 100 g already on. Read the point at 0 g.'),
          o('Ban đầu 8 cm, dãn 6 cm', 'Original 8 cm, stretch 6 cm', 'Ở 0 g lò xo dài 8 cm, ở 300 g dài 14 cm, nên dãn 14 − 8 = 6 cm.', 'It is 8 cm at 0 g and 14 cm at 300 g, so the stretch is 14 − 8 = 6 cm.', true),
          // lỗi: coi đồ thị bắt đầu từ 0
          o('Ban đầu 0 cm, dãn 14 cm', 'Original 0 cm, stretch 14 cm', 'Khi chưa treo gì, lò xo vẫn có chiều dài. Con đọc điểm đầu tiên trên đồ thị.', 'With nothing hung, the spring still has a length. Read the first point on the graph.')
        ],
        'Chiều dài khi chưa treo vật là chiều dài ban đầu. Độ dãn là phần dài thêm: chiều dài lúc treo trừ chiều dài ban đầu.',
        'The length with nothing hung is the original length. The stretch is the extra part: length with the mass minus original length.', figLength),
      // q09 · tìm chỗ sai trong lời giải · 2,5 : 10 = 0,25 kg = 250 g, không phải 25 g
      q('q09', 'find-error', 'p6-weight-gravity',
        'Móc túi cam vào lực kế, lực kế chỉ 2,5 N. Lấy trọng lượng bằng 10 lần số kilôgam, Oanh tìm khối lượng túi cam. Bước 1: 2,5 : 10 = 0,25 (kg). Bước 2: 0,25 × 100 = 25 (g). Lời giải sai ở đâu?',
        'A bag of oranges hung from a spring scale reads 2.5 N. Taking the weight as 10 times the number of kilograms, Oanh looks for the mass. Step 1: 2.5 : 10 = 0.25 (kg). Step 2: 0.25 × 100 = 25 (g). Where is the mistake?',
        [
          o('Bước 1: phải lấy 2,5 nhân với 10', 'Step 1: 2.5 must be multiplied by 10', 'Nhân với 10 là để đi từ khối lượng ra trọng lượng. Ở đây trọng lượng đã biết, con đi chiều ngược lại.', 'Multiplying by 10 takes you from mass to weight. Here the weight is known, so go the other way.'),
          o('Bước 1: đơn vị phải là niutơn', 'Step 1: the unit must be newtons', 'Bước này đi tìm khối lượng, mà niutơn là đơn vị của trọng lượng. Con xem bước còn lại.', 'This step finds a mass, and newtons measure weight. Check the other step.'),
          o('Không sai, túi cam đúng là 25 g', 'No mistake, the bag really is 25 g', 'Một quả cam đã nặng hơn 25 g nhiều. Con thử lại từng bước.', 'A single orange is much more than 25 g. Check each step again.'),
          o('Bước 2: phải nhân với 1 000', 'Step 2: it must be multiplied by 1 000', '1 kg = 1 000 g nên 0,25 × 1 000 = 250 g.', '1 kg = 1 000 g, so 0.25 × 1 000 = 250 g.', true)
        ],
        'Từ trọng lượng về khối lượng thì chia cho 10. Xong nên ước lượng lại: túi cam mà chỉ 25 g thì quá nhẹ, chắc có chỗ nhầm.',
        'From weight back to mass, divide by 10. Then check with an estimate: 25 g is far too light for a bag of oranges, so something is wrong.'),
      // q10 · đời sống · đế gai tăng ma sát với sàn
      q('q10', 'real-world', 'p6-friction-drag',
        'Hai đội kéo co khoẻ như nhau thi trên sàn gỗ nhẵn. Đội Đỏ đi giày đế cao su có khía, đội Xanh chỉ đi tất nên bị kéo trượt đi. Vì sao đội Đỏ đứng vững hơn?',
        'Two equally strong tug-of-war teams compete on a smooth wooden floor. Red wear shoes with grooved rubber soles; Blue wear only socks and slide. Why does Red stand firmer?',
        [
          o('Giày làm trọng lượng của đội Đỏ giảm bớt đi', 'Shoes make the Red team weigh less', 'Mang thêm giày thì không nhẹ đi. Con nhìn chỗ chân mỗi đội chạm sàn.', 'Wearing shoes does not make anyone lighter. Look at where each team’s feet meet the floor.'),
          o('Đế có khía làm tăng ma sát với sàn', 'Grooved soles raise the friction with the floor', 'Ma sát nghỉ ở chỗ đế giày chạm sàn giữ cho chân không trượt.', 'Static friction where the soles meet the floor keeps the feet from sliding.', true),
          o('Đế cao su làm mất hết ma sát ở dưới chân', 'Rubber soles remove all friction underfoot', 'Không còn ma sát thì chân càng dễ trượt. Con nghĩ xem đội nào đang bị trượt.', 'With no friction, feet would slide even more. Think which team is sliding.'),
          o('Giày cản gió nên dây bị kéo về phía đội Đỏ', 'Shoes catch the wind, which pulls the rope to Red', 'Trong nhà gần như không có gió, giày cũng rất nhỏ. Con nhìn chỗ chân mỗi đội chạm sàn.', 'There is hardly any wind indoors and shoes are small. Look at where each team’s feet meet the floor.')
        ],
        'Có chỗ cần nhiều ma sát, như đế giày bám sàn. Đi tất trên sàn nhẵn dễ ngã, nên con đi giày hoặc đi thật chậm.',
        'Some places need a lot of friction, such as soles on a floor. Socks on a smooth floor make falls likely, so wear shoes or walk slowly.')
    ] },
    { title: { vi: 'Phần 3 · Năng lượng (Chương IX)', en: 'Part 3 · Energy (Chapter IX)' }, items: [
      // q11 · thông hiểu · tác dụng lực / truyền nhiệt
      q('q11', 'connect', 'p6-energy-forms',
        '(1) Cây vợt đánh quả cầu lông bay đi. (2) Túi chườm ấm làm bàn tay lạnh ấm lên. Trong mỗi trường hợp, năng lượng được truyền nhờ cách nào?',
        '(1) A racket hits a shuttlecock and it flies off. (2) A warm pack heats a cold hand. How is energy transferred in each case?',
        [
          o('Cả (1) và (2) đều nhờ truyền nhiệt', 'Both (1) and (2) by heating', 'Cách này hợp với một trường hợp. Ở trường hợp kia, vợt đẩy quả cầu đi chứ không làm nó nóng lên.', 'This fits one case. In the other, the racket pushes the shuttlecock; it does not heat it.'),
          o('(1) nhờ truyền nhiệt, (2) nhờ tác dụng lực', '(1) by heating, (2) by a force', 'Hai cách bị đổi chỗ. Con xem trường hợp nào có vật nóng chạm vật lạnh.', 'The two ways are swapped. See which case has something hot touching something cold.'),
          o('(1) nhờ tác dụng lực, (2) nhờ truyền nhiệt', '(1) by a force, (2) by heating', 'Vợt đẩy quả cầu làm nó chuyển động. Túi nóng hơn truyền năng lượng sang bàn tay lạnh hơn.', 'The racket pushes the shuttlecock and makes it move. The hotter pack passes energy to the colder hand.', true),
          o('Cả (1) và (2) đều nhờ tác dụng lực', 'Both (1) and (2) by a force', 'Cách này hợp với một trường hợp. Ở trường hợp kia, bàn tay ấm lên chứ không bị đẩy đi.', 'This fits one case. In the other, the hand gets warmer; it is not pushed away.')
        ],
        'Năng lượng truyền từ vật này sang vật khác theo hai cách hay gặp: nhờ tác dụng lực và nhờ truyền nhiệt.',
        'Energy passes from one object to another in two common ways: by a force and by heating.'),
      // q12 · thông hiểu, đọc hình · 1 chỉ thế năng, 2 cả hai, 3 không có cả hai so với mặt đất
      q('q12', 'explain', 'p6-energy-forms',
        'Hình vẽ một quả dừa ở ba vị trí: đang treo yên, đang rơi và đã nằm yên trên đất. Ở vị trí nào quả dừa có cả động năng và thế năng hấp dẫn so với mặt đất?',
        'The picture shows a coconut at three positions: hanging still, falling, and lying still on the ground. Where does it have both kinetic energy and gravitational potential energy, measured from the ground?',
        [
          o('Chỉ ở vị trí 2', 'Only at position 2', 'Đang rơi nên có động năng, còn ở trên cao nên có thế năng hấp dẫn.', 'It is moving, so it has kinetic energy; it is still high up, so it has potential energy.', true),
          o('Chỉ ở vị trí 1', 'Only at position 1', 'Ở đó quả dừa ở trên cao nhưng đứng yên. Con xem động năng cần điều gì.', 'There the coconut is high up but not moving. Check what kinetic energy needs.'),
          o('Ở vị trí 1 và 2', 'At positions 1 and 2', 'Cả hai chỗ đều ở trên cao. Con xem ở chỗ nào quả dừa đang chuyển động.', 'Both places are high up. See where the coconut is moving.'),
          o('Ở cả ba vị trí', 'At all three positions', 'Nằm yên trên mặt đất thì không ở trên cao và cũng không chuyển động. Con xét từng vị trí một.', 'Lying still on the ground, it is neither high up nor moving. Take the positions one by one.')
        ],
        'Vật chuyển động thì có động năng. Vật ở cao hơn mặt đất thì có thế năng hấp dẫn, kể cả khi đứng yên. Đừng đứng dưới gốc dừa có quả.',
        'A moving object has kinetic energy. An object above the ground has gravitational potential energy, even at rest. Do not stand under a coconut palm with fruit.', figCoconut),
      // q13 · vận dụng · 900 < 1 200 < 2 400 < 2 500 (J)
      q('q13', 'compute', 'p6-energy-forms',
        'Trong 10 phút, bốn đồ chơi chạy pin dùng hết năng lượng như sau (giả sử): P 2 500 J; Q 2,4 kJ; R 0,9 kJ; S 1 200 J. Xếp từ ít năng lượng nhất đến nhiều nhất.',
        'In 10 minutes, four battery toys use these amounts of energy (made-up): P 2 500 J; Q 2.4 kJ; R 0.9 kJ; S 1 200 J. Put them in order from least to most energy.',
        [
          o('R, S, Q, P', 'R, S, Q, P', 'Đổi hết ra jun: R 900, S 1 200, Q 2 400, P 2 500.', 'In joules: R 900, S 1 200, Q 2 400, P 2 500.', true),
          // lỗi: so số mà không đổi đơn vị
          o('R, Q, S, P', 'R, Q, S, P', 'Thứ tự này so các con số mà quên đơn vị. Con đổi tất cả ra jun rồi so.', 'This compares the numbers and forgets the units. Change everything to joules first.'),
          // lỗi: xếp ngược
          o('P, Q, S, R', 'P, Q, S, R', 'Thứ tự này đi từ nhiều đến ít. Con đọc lại đề xem cần xếp theo chiều nào.', 'This goes from most to least. Read again which order is asked for.'),
          // lỗi: đổi 2,4 kJ thành 24 000 J
          o('R, S, P, Q', 'R, S, P, Q', 'Chỗ nhầm nằm ở hai số lớn nhất. Con đổi lại số kilôjun của Q ra jun.', 'The slip is in the two largest. Change Q from kilojoules to joules again.')
        ],
        '1 kJ = 1 000 J. Muốn so sánh thì phải đưa các số về cùng một đơn vị.',
        '1 kJ = 1 000 J. To compare amounts, first write them in the same unit.'),
      // q14 · đọc hình · M: 500 − 300 = 200; N: 400 − 280 = 120
      q('q14', 'compute', 'p6-energy-saving',
        'Hình cho biết năng lượng hai máy bơm nước nhận vào mỗi giây (giả sử): máy M nhận 500 J, máy N nhận 400 J. Phần có ích đã ghi số. Máy nào hao phí ít hơn, và hao phí bao nhiêu mỗi giây?',
        'The picture shows the energy two water pumps take in each second (made-up): pump M takes in 500 J and pump N 400 J. The useful parts are labelled. Which pump wastes less, and how much each second?',
        [
          // lỗi: lấy máy hao phí nhiều hơn
          o('Máy M, hao phí 200 J', 'Pump M, wasting 200 J', 'Phép trừ cho máy này hợp lí. Con tính cả máy kia rồi so hai kết quả.', 'The subtraction for this pump is fine. Work out the other pump too and compare.'),
          // lỗi: lấy phần có ích làm hao phí
          o('Máy N, hao phí 280 J', 'Pump N, wasting 280 J', 'Số này là phần có ích. Con lấy năng lượng nhận vào trừ đi phần có ích.', 'This number is the useful part. Subtract the useful part from the energy taken in.'),
          o('Máy N, hao phí 120 J', 'Pump N, wasting 120 J', 'Máy N: 400 − 280 = 120 J. Máy M: 500 − 300 = 200 J.', 'Pump N: 400 − 280 = 120 J. Pump M: 500 − 300 = 200 J.', true),
          // lỗi: cho rằng có ích nhiều hơn là hao phí ít hơn, lấy số có ích
          o('Máy M, hao phí 300 J', 'Pump M, wasting 300 J', 'Số này là phần đưa nước lên cao. Con tìm phần còn lại của mỗi thanh.', 'This number is the part that lifts water. Find the rest of each bar.')
        ],
        'Năng lượng không tự mất đi: phần nhận vào bằng phần có ích cộng phần hao phí. Ở máy bơm, phần hao phí thường làm máy nóng và kêu.',
        'Energy does not vanish: what goes in equals the useful part plus the wasted part. In a pump, the wasted part mostly makes it hot and noisy.', figPumps),
      // q15 · thông hiểu · quang năng → điện năng → hoá năng
      q('q15', 'explain', 'p6-energy-saving',
        'Đèn sân vườn có một tấm pin mặt trời và một viên pin sạc. Ban ngày, tấm pin mặt trời làm ra điện để nạp cho viên pin. Trong lúc nạp, năng lượng chuyển hoá theo thứ tự nào?',
        'A garden lamp has a solar panel and a rechargeable battery. By day the panel makes electricity to charge the battery. In what order does energy change form while it is charging?',
        [
          o('Hoá năng → điện năng → quang năng', 'Chemical → electrical → light', 'Thứ tự này hợp với buổi tối, khi pin làm đèn sáng. Con xét lúc ban ngày đang nạp.', 'This order fits the evening, when the battery lights the lamp. Think about charging by day.'),
          o('Nhiệt năng → điện năng → hoá năng', 'Heat → electrical → chemical', 'Hai dạng sau hợp lí. Con xem tấm pin mặt trời nhận gì từ Mặt Trời để làm ra điện.', 'The last two fit. Check what the panel takes from the Sun to make electricity.'),
          o('Quang năng → hoá năng → điện năng', 'Light → chemical → electrical', 'Bắt đầu như vậy là hợp lí. Con đọc lại đề: tấm pin mặt trời làm ra gì để đưa vào viên pin?', 'The start is fine. Read again: what does the panel make and send to the battery?'),
          o('Quang năng → điện năng → hoá năng', 'Light → electrical → chemical', 'Ánh sáng tới tấm pin, tấm pin làm ra điện, điện nạp vào viên pin và được cất dưới dạng hoá năng.', 'Light reaches the panel, the panel makes electricity, and the battery stores it as chemical energy.', true)
        ],
        'Viên pin dự trữ hoá năng. Buổi tối, năng lượng đi theo chiều ngược lại để làm đèn sáng.',
        'A battery stores chemical energy. In the evening, energy goes the other way round to light the lamp.'),
      // q16 · đọc biểu đồ · 30 + 25 + 10 = 65%
      q('q16', 'compute', 'p6-energy-saving',
        'Biểu đồ cho biết một hòn đảo làm ra điện từ những nguồn nào (giả sử). Các nguồn tái tạo chiếm bao nhiêu phần trăm?',
        'The chart shows the sources of an island’s electricity (made-up). What percentage comes from renewable sources?',
        [
          // lỗi: quên sinh khối
          o('55%', '55%', 'Số này mới cộng gió và nắng. Con xem còn nguồn nào được thiên nhiên bổ sung liên tục.', 'This adds only wind and sun. See which other source nature keeps refilling.'),
          o('65%', '65%', 'Gió, nắng và rơm rạ đều tái tạo: 30 + 25 + 10 = 65.', 'Wind, sun and straw are all renewable: 30 + 25 + 10 = 65.', true),
          // lỗi: lấy phần không tái tạo
          o('35%', '35%', 'Số này là phần của dầu mỏ. Con nhớ dầu mỏ cần bao lâu mới hình thành.', 'This is the share of oil. Recall how long oil takes to form.'),
          // lỗi: tính cả dầu, bỏ rơm rạ
          o('90%', '90%', 'Số này tính cả dầu mỏ và bỏ sót một nguồn khác. Con xét từng nguồn: dùng mãi có hết không?', 'This counts oil and misses another source. Take each one: would it ever run out?')
        ],
        'Rơm rạ là sinh khối, trồng lúa thì lại có thêm. Dầu mỏ cần hàng triệu năm mới hình thành nên là nguồn không tái tạo.',
        'Straw is biomass; growing rice brings more of it. Oil takes millions of years to form, so it is non-renewable.', figIsland)
    ] },
    { title: { vi: 'Phần 4 · Trái Đất và bầu trời (Chương X)', en: 'Part 4 · The Earth and the sky (Chapter X)' }, items: [
      // q17 · vận dụng, đọc hình · X ở phía đông của Y, vào vùng sáng trước
      q('q17', 'explain', 'p6-sun-solar-system',
        'Hình vẽ Trái Đất nhìn từ phía trên cực Bắc. Hai thành phố X và Y đang ở ban đêm. Nơi nào sẽ thấy Mặt Trời mọc trước?',
        'The picture shows the Earth from above the North Pole. Cities X and Y are both in the night. Which one will see the sunrise first?',
        [
          o('Y, vì Mặt Trời đi từ phía Y sang phía X', 'Y, because the Sun travels from Y towards X', 'Mặt Trời không chạy quanh Trái Đất. Con lần theo mũi tên chỉ chiều quay của Trái Đất.', 'The Sun does not run round the Earth. Follow the arrow that shows the Earth’s spin.'),
          o('Y, vì Y nằm xa vùng sáng hơn', 'Y, because Y is farther from the lit half', 'Càng xa vùng sáng thì càng phải quay lâu mới tới. Con lần theo mũi tên chỉ chiều quay.', 'The farther from the light, the longer the turn takes. Follow the arrow that shows the spin.'),
          o('Cùng lúc, vì Mặt Trời chiếu cả Trái Đất', 'Both together, because the Sun lights the whole Earth', 'Trong hình chỉ một nửa Trái Đất được chiếu sáng. Con xem nơi nào quay vào nửa sáng trước.', 'In the picture only half of the Earth is lit. See which city turns into the light first.'),
          o('X, vì Trái Đất quay đưa X vào vùng sáng trước', 'X, because the spin carries X into the light first', 'Theo chiều quay, X ở phía trước Y nên tới ranh giới sáng tối trước.', 'In the direction of spin, X is ahead of Y, so it reaches the edge of the light first.', true)
        ],
        'Trái Đất tự quay từ tây sang đông. Vì vậy nơi ở phía đông đón bình minh trước nơi ở phía tây.',
        'The Earth spins from west to east, so places farther east meet the sunrise before places farther west.', figDawn),
      // q18 · thông hiểu · Titan là vệ tinh
      q('q18', 'connect', 'p6-sun-solar-system',
        'Titan quay quanh Thổ tinh, còn Thổ tinh quay quanh Mặt Trời. Titan là loại thiên thể nào, và ta nhìn thấy nó nhờ đâu?',
        'Titan goes round Saturn, and Saturn goes round the Sun. What kind of body is Titan, and why can we see it?',
        [
          o('Vệ tinh, nhờ phản chiếu ánh sáng Mặt Trời', 'A moon, because it reflects sunlight', 'Titan quay quanh một hành tinh nên là vệ tinh, và vệ tinh không tự phát sáng.', 'Titan goes round a planet, so it is a moon, and moons do not make their own light.', true),
          o('Vệ tinh, nhờ tự phát ra ánh sáng', 'A moon, because it makes its own light', 'Loại thiên thể hợp lí. Con nhớ lại loại nào mới tự phát sáng.', 'The kind of body is fine. Recall which kind makes its own light.'),
          o('Hành tinh, nhờ phản chiếu ánh sáng Mặt Trời', 'A planet, because it reflects sunlight', 'Phần ánh sáng hợp lí. Con xem Titan quay quanh thiên thể nào.', 'The part about light is fine. Check which body Titan goes round.'),
          o('Ngôi sao, nhờ tự phát ra ánh sáng', 'A star, because it makes its own light', 'Trong Hệ Mặt Trời chỉ có một ngôi sao. Con xem Titan quay quanh thiên thể nào.', 'The Solar System has only one star. Check which body Titan goes round.')
        ],
        'Sao tự phát sáng. Hành tinh quay quanh sao, vệ tinh quay quanh hành tinh; cả hai chỉ sáng nhờ ánh sáng của sao.',
        'Stars make their own light. Planets go round stars and moons go round planets; both shine only with starlight they reflect.'),
      // q19 · đọc hình, tính · 0,7 × 150 = 105 (triệu km)
      q('q19', 'compute', 'p6-sun-solar-system',
        'Trong hình, 1 AU là khoảng 150 triệu km. Hành tinh K cách Mặt Trời khoảng bao nhiêu?',
        'In the picture, 1 AU is about 150 million km. About how far is planet K from the Sun?',
        [
          // lỗi: lấy 1 AU = 100 triệu km
          o('70 triệu km', '70 million km', 'Số này coi 1 AU là 100 triệu km. Con đọc lại 1 AU dài bao nhiêu.', 'This takes 1 AU as 100 million km. Read again how long 1 AU is.'),
          o('105 triệu km', '105 million km', 'K ở vạch 0,7 AU, và 0,7 × 150 = 105 triệu km.', 'K is at 0.7 AU, and 0.7 × 150 = 105 million km.', true),
          // lỗi: đọc nhầm hành tinh L (1,5 AU)
          o('225 triệu km', '225 million km', 'Số này là khoảng cách của hành tinh L. Con dóng lại từ K xuống trục.', 'This is the distance of planet L. Read down from K to the axis again.'),
          // lỗi: chia thay vì nhân
          o('214 triệu km', '214 million km', 'Số này lấy 150 chia cho 0,7. K gần Mặt Trời hơn Trái Đất nên kết quả phải nhỏ hơn 150.', 'This divides 150 by 0.7. K is nearer the Sun than the Earth, so the result must be less than 150.')
        ],
        'Đọc vị trí trên trục, rồi nhân số AU với 150 triệu km. Hành tinh gần Mặt Trời hơn Trái Đất thì cách Mặt Trời chưa tới 1 AU.',
        'Read the position on the axis, then multiply the number of AU by 150 million km. A planet nearer the Sun than the Earth is less than 1 AU away.', figAU),
      // q20 · thông hiểu · nguyệt thực khác pha của Mặt Trăng
      q('q20', 'explain', 'p6-moon',
        'Một đêm rằm trời không mây, Tín thấy Mặt Trăng đang tròn thì tối dần một phần, vài giờ sau lại sáng tròn như cũ. Chuyện gì xảy ra?',
        'On a clear full-Moon night, Tin sees part of the round Moon slowly go dark; a few hours later it is full and bright again. What happened?',
        [
          o('Mặt Trăng đi hết các pha của một tháng', 'The Moon went through a whole month of phases', 'Đi hết các pha mất khoảng 29,5 ngày, không phải vài giờ. Con nghĩ xem vật nào che nắng.', 'A full set of phases takes about 29.5 days, not a few hours. Think what blocked the sunlight.'),
          o('Mặt Trăng tạm ngừng phát ra ánh sáng', 'The Moon stopped giving out light for a while', 'Mặt Trăng không tự phát sáng. Con nghĩ xem vật nào có thể chắn nắng chiếu tới nó.', 'The Moon makes no light of its own. Think what could block the sunlight reaching it.'),
          o('Bóng Trái Đất che Mặt Trăng, là nguyệt thực', 'The Earth’s shadow covered it: a lunar eclipse', 'Trái Đất nằm giữa Mặt Trời và Mặt Trăng nên bóng của nó có lúc phủ lên Mặt Trăng.', 'The Earth was between the Sun and the Moon, so its shadow fell on the Moon.', true),
          o('Mặt Trời lặn nên không còn chiếu tới Mặt Trăng', 'The Sun had set and no longer lit the Moon', 'Mặt Trời lặn chỉ là chỗ ta đứng quay vào vùng tối. Mặt Trời vẫn chiếu tới Mặt Trăng.', 'Sunset only means our place turned into the dark. The Sun still shines on the Moon.')
        ],
        'Các pha đổi chậm trong gần một tháng do góc nhìn. Nguyệt thực chỉ kéo dài vài giờ, vào một số đêm Trăng tròn.',
        'Phases change slowly over almost a month because of our angle of view. A lunar eclipse lasts only hours, on some full-Moon nights.'),
      // q21 · vận dụng, đọc hình · hai tuần = nửa vòng: từ 2 tới 4
      q('q21', 'what-if', 'p6-moon',
        'Hình vẽ Mặt Trăng ở bốn vị trí quanh Trái Đất. Tối nay Mặt Trăng ở vị trí 2. Khoảng hai tuần nữa, nó ở đâu, và ta quay mặt về hướng nam thì thấy hình gì?',
        'The picture shows the Moon at four places round the Earth. Tonight the Moon is at position 2. About two weeks from now, where is it, and what shape do we see when facing south?',
        [
          // lỗi: chỉ đi một phần tư vòng
          o('Vị trí 3, thấy Trăng tròn', 'Position 3, a full Moon', 'Từ 2 tới 3 mới là một phần tư vòng, mất khoảng một tuần. Con đi tiếp.', 'From 2 to 3 is only a quarter of the way, about one week. Keep going.'),
          o('Vị trí 4, thấy nửa bên trái sáng', 'Position 4, the left half lit', 'Hai tuần là khoảng nửa vòng, từ 2 tới 4. Lúc ấy nửa sáng ta thấy nằm bên trái.', 'Two weeks is about half the way round, from 2 to 4. The lit half we see is then on the left.', true),
          // lỗi: đi ba phần tư vòng
          o('Vị trí 1, không thấy Trăng', 'Position 1, no Moon seen', 'Từ 2 tới 1 là ba phần tư vòng, mất khoảng ba tuần. Con đếm lại mỗi chặng một tuần.', 'From 2 to 1 is three quarters of the way, about three weeks. Count one week per step.'),
          // lỗi: coi hai tuần là cả vòng
          o('Vị trí 2, thấy nửa bên phải sáng', 'Position 2, the right half lit', 'Muốn trở lại chỗ cũ thì mất gần một tháng. Con đếm lại mỗi chặng một tuần.', 'Getting back to the same place takes almost a month. Count one week per step.')
        ],
        'Mặt Trăng đi một vòng mất gần một tháng, nên mỗi phần tư vòng khoảng một tuần. Trước rằm phần sáng ở bên phải, sau rằm ở bên trái.',
        'The Moon goes round in almost a month, so each quarter takes about a week. Before full Moon the lit part is on the right; after it, on the left.', figOrbit),
      // q22 · đời sống · 3/5 + 29,5 ngày ≈ 1–2/6 (tháng 5 có 31 ngày)
      q('q22', 'real-world', 'p6-moon',
        'Đội cắm trại muốn đi vào đêm Trăng tròn để sân trại sáng hơn. Trăng vừa tròn vào ngày 3 tháng 5 dương lịch. Lần Trăng tròn tiếp theo vào khoảng ngày nào? (Tháng 5 có 31 ngày.)',
        'A camping club wants a full-Moon night so the camp is brighter. The Moon was full on 3 May. About when is the next full Moon? (May has 31 days.)',
        [
          // lỗi: tính nửa chu kì
          o('Ngày 17–18 tháng 5', '17–18 May', 'Đó là khoảng hai tuần sau, lúc gần như không thấy Trăng. Con tính đủ một vòng của Mặt Trăng.', 'That is about two weeks later, when the Moon can hardly be seen. Count one whole cycle.'),
          // lỗi: tính một phần tư chu kì
          o('Ngày 10–11 tháng 5', '10–11 May', 'Đó mới là khoảng một tuần sau, Trăng đang khuyết dần. Con tính đủ một vòng của Mặt Trăng.', 'That is only about a week later, with the Moon shrinking. Count one whole cycle.'),
          o('Ngày 1–2 tháng 6', '1–2 June', 'Khoảng 29,5 ngày sau ngày 3 tháng 5 là ngày 1–2 tháng 6.', 'About 29.5 days after 3 May is 1–2 June.', true),
          // lỗi: cho rằng rằm là ngày 15 dương lịch
          o('Ngày 15–16 tháng 6', '15–16 June', 'Rằm tính theo tháng âm lịch, không phải ngày 15 dương lịch. Con đếm từ ngày 3 tháng 5.', 'The full-Moon day follows the lunar calendar, not the 15th of a solar month. Count from 3 May.')
        ],
        'Từ lần Trăng tròn này tới lần sau mất khoảng 29,5 ngày. Đi cắm trại buổi tối, con đi cùng người lớn.',
        'From one full Moon to the next takes about 29.5 days. Go camping at night only with adults.'),
      // q23 · thông hiểu · 12 742 : 3 474 ≈ 3,7
      q('q23', 'compute', 'p6-earth-moon-scale',
        'Trái Đất rộng 12 742 km, Mặt Trăng rộng 3 474 km. Xếp nhiều Mặt Trăng thành một hàng sát nhau thì cần khoảng bao nhiêu Mặt Trăng để hàng dài bằng bề rộng Trái Đất?',
        'The Earth is 12 742 km wide and the Moon 3 474 km. If Moons were lined up side by side, about how many would match the width of the Earth?',
        [
          // lỗi: đọc 0,27 thành 27
          o('Khoảng 27', 'About 27', 'Mặt Trăng rộng khoảng 0,27 lần Trái Đất, không phải 27. Con ước lượng 12 742 chia cho 3 474.', 'The Moon is about 0.27 times as wide as the Earth, not 27. Estimate 12 742 divided by 3 474.'),
          // lỗi: nhầm với khoảng cách
          o('Khoảng 30', 'About 30', 'Số này nói về khoảng cách từ Trái Đất tới Mặt Trăng. Đề hỏi về bề rộng của hai thiên thể.', 'This number is about the distance to the Moon. The question is about the widths of the two bodies.'),
          // lỗi: ước lượng quá thô
          o('Khoảng 2', 'About 2', 'Hai Mặt Trăng mới dài khoảng 7 000 km. Con cộng thêm cho tới gần 12 742 km.', 'Two Moons make only about 7 000 km. Keep adding until you are near 12 742 km.'),
          o('Gần 4', 'Almost 4', '12 742 : 3 474 ≈ 3,7, tức là gần 4.', '12 742 : 3 474 ≈ 3.7, which is almost 4.', true)
        ],
        'Bề rộng Mặt Trăng bằng khoảng 0,27 lần Trái Đất, gần 1/4. Vì vậy phải gần 4 Mặt Trăng mới bằng một Trái Đất.',
        'The Moon is about 0.27 times as wide as the Earth, close to 1/4. So it takes almost 4 Moons to match one Earth.'),
      // q24 · vận dụng · 8 × 0,27 ≈ 2,2 cm; 8 × 30 = 240 cm = 2,4 m
      q('q24', 'compute', 'p6-earth-moon-scale',
        'Lớp của Khuê làm mô hình đúng tỉ lệ, dùng quả bóng rộng 8 cm làm Trái Đất. Mặt Trăng trong mô hình nên rộng khoảng bao nhiêu, đặt cách bóng khoảng bao xa?',
        'Khue’s class builds a true-scale model with an 8 cm ball as the Earth. About how wide should the model Moon be, and about how far from the ball?',
        [
          o('Rộng 2,2 cm, đặt cách 2,4 m', '2.2 cm wide, 2.4 m away', 'Rộng 8 × 0,27 ≈ 2,2 cm. Cách 8 × 30 = 240 cm = 2,4 m.', 'Width 8 × 0.27 ≈ 2.2 cm. Distance 8 × 30 = 240 cm = 2.4 m.', true),
          // lỗi: nhân 3 thay vì 30, giống hình trong sách
          o('Rộng 2,2 cm, đặt cách 24 cm', '2.2 cm wide, 24 cm away', 'Bề rộng hợp lí. Khoảng cách này mới gấp 3 lần bề rộng quả bóng, con xem lại số lần.', 'The width is fine. This distance is only 3 times the ball’s width; check the number of times again.'),
          // lỗi: lấy 30 lần bề rộng Mặt Trăng: 2,16 × 30 ≈ 65 cm
          o('Rộng 2,2 cm, đặt cách 65 cm', '2.2 cm wide, 65 cm away', 'Bề rộng hợp lí. Khoảng cách phải tính theo bề rộng Trái Đất, còn số này tính theo Mặt Trăng.', 'The width is fine. The distance goes by the width of the Earth, but this one uses the Moon’s.'),
          // lỗi: Mặt Trăng to bằng Trái Đất
          o('Rộng 8 cm, đặt cách 2,4 m', '8 cm wide, 2.4 m away', 'Khoảng cách hợp lí. Con xem lại: Mặt Trăng có rộng bằng Trái Đất không?', 'The distance is fine. Check again: is the Moon as wide as the Earth?')
        ],
        'Mặt Trăng rộng khoảng 0,27 lần Trái Đất và cách Trái Đất khoảng 30 lần bề rộng Trái Đất. Trang sách không đủ chỗ nên thường vẽ gần lại.',
        'The Moon is about 0.27 times as wide as the Earth and about 30 Earth-widths away. A book page has no room for that, so pictures show them closer.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · Chương VII (thực hành) · vi khuẩn lactic; quên giống thì không đông; không đường, pha loãng; hạt trần + mục trên nhãn
    { id: 'tl1', points: 1, review: 'b6-lab-microbes',
      prompt: { vi: '**Bài 1** (1 điểm). Câu lạc bộ khoa học làm sữa chua và quan sát mẫu vật cùng thầy cô.\na) Nhóm sinh vật nào làm sữa chua đông lại? Chúng biến chất gì trong sữa thành chất gì?\nb) Nhóm Lộc ủ sữa ở 42 °C suốt 8 giờ nhưng quên trộn sữa chua giống. Sữa có đông thành sữa chua không? Vì sao?\nc) Muốn soi vi khuẩn trong sữa chua bằng kính hiển vi, vì sao nên chọn loại không đường và pha loãng với nước cất?\nd) Nhóm Yến nhặt được một cành có nón, hạt nằm lộ trên vảy nón. Cây này thuộc nhóm thực vật nào? Kể hai mục cần ghi trên nhãn mẫu, ngoài tên cây.',
        en: '**Problem 1** (1 point). A science club makes yoghurt and studies samples with its teachers.\na) Which living things make the milk set into yoghurt? Which substance in the milk do they change, and into what?\nb) Loc’s group keeps milk at 42 °C for 8 hours but forgets to add any yoghurt starter. Does the milk set into yoghurt? Why?\nc) To look at the bacteria in yoghurt under a microscope, why choose the unsweetened kind and dilute it with distilled water?\nd) Yen’s group finds a branch with cones; the seeds lie open on the cone scales. Which plant group is it in? Name two items to write on the sample label besides the plant’s name.' },
      solution: { vi: '• a) Vi khuẩn lactic. Chúng biến đường trong sữa thành acid, làm sữa chua và đông lại (0,25 điểm)\n• b) Không. Nhiệt độ thì hợp, nhưng không có sữa chua giống thì thiếu vi khuẩn lactic để làm việc. Nhóm không nếm mẻ sữa này mà bỏ đi (0,25 điểm)\n• c) Đường để lại cặn che mất vi khuẩn vốn rất nhỏ. Pha loãng thì vi khuẩn tách rời nhau, dễ nhìn hơn (0,25 điểm)\n• d) Cây thuộc nhóm hạt trần. Trên nhãn ghi hai trong bốn mục: nơi lấy, môi trường sống, ngày lấy, người lấy (0,25 điểm)\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay đúng kết quả mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Lactic bacteria. They change the sugar in the milk into acid, which makes it sour and sets it (0.25 pts)\n• b) No. The temperature is right, but without starter there are no lactic bacteria to do the work. The group should throw this milk away without tasting it (0.25 pts)\n• c) Sugar leaves bits that hide the bacteria, which are already very small. Diluting spreads the bacteria apart, so they are easier to see (0.25 pts)\n• d) It is a gymnosperm. The label needs two of these four: place, habitat, date, collector (0.25 pts)\n• Mark yourself: all four parts right is **All right**; two or three parts, or right results without reasons, is **Partly right**; one part or none is **Not yet right**.' } },
    // tl2 · Chương IX · 60 − 6 = 54 J, 9 − 6 = 3 J; (60 − 9) × 100 = 5 100 J = 5,1 kJ
    { id: 'tl2', points: 1, review: 'p6-energy-saving',
      prompt: { vi: '**Bài 2** (1 điểm). Nhà Trâm thay đèn bàn học cũ bằng đèn mới. Hai đèn sáng như nhau. Bảng ghi năng lượng mỗi đèn nhận vào và phần thành ánh sáng trong mỗi giây (giả sử).\na) Mỗi giây, mỗi đèn hao phí bao nhiêu jun?\nb) Phần hao phí ấy có mất hẳn đi không? Nó chủ yếu biến thành dạng năng lượng nào?\nc) Bật đèn mới thay cho đèn cũ trong 100 giây thì bớt dùng được bao nhiêu năng lượng? Viết kết quả bằng jun và bằng kilôjun.\nd) Nêu hai việc khác con có thể làm ở nhà để tiết kiệm điện, và một ích lợi của việc tiết kiệm điện.',
        en: '**Problem 2** (1 point). Tram’s family replaces an old desk lamp with a new one. Both are equally bright. The table shows the energy each lamp takes in and the part that becomes light each second (made-up).\na) How many joules does each lamp waste each second?\nb) Is that wasted energy gone for good? Which form of energy does it mostly become?\nc) If the new lamp is on for 100 seconds instead of the old one, how much less energy is used? Give the answer in joules and in kilojoules.\nd) Name two other things you can do at home to save electricity, and one benefit of saving it.' },
      solution: { vi: '• a) Đèn cũ hao phí 60 − 6 = 54 J, đèn mới hao phí 9 − 6 = 3 J mỗi giây (0,25 điểm)\n• b) Không mất hẳn. Năng lượng không tự mất đi, phần hao phí chủ yếu biến thành nhiệt năng, làm nóng đèn và không khí xung quanh (0,25 điểm)\n• c) Mỗi giây bớt 60 − 9 = 51 J. Trong 100 giây bớt 51 × 100 = 5 100 J = 5,1 kJ (0,25 điểm)\n• d) Ví dụ: tắt đèn, quạt khi ra khỏi phòng; mở cửa sổ lấy ánh sáng ban ngày; không mở tủ lạnh quá lâu. Ích lợi: đỡ tốn tiền, bớt phải đốt than, giảm ô nhiễm. Nêu đủ hai việc và một ích lợi là được (0,25 điểm)\n• An toàn: việc thay bóng đèn và rút phích cắm để người lớn làm.\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay tính đúng mà quên đổi ra kilôjun, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) The old lamp wastes 60 − 6 = 54 J and the new one 9 − 6 = 3 J each second (0.25 pts)\n• b) It is not gone. Energy does not vanish; the wasted part mostly becomes heat, which warms the lamp and the air around it (0.25 pts)\n• c) Each second saves 60 − 9 = 51 J. In 100 seconds that is 51 × 100 = 5 100 J = 5.1 kJ (0.25 pts)\n• d) For example: switch off lights and fans when leaving a room; open the curtains and use daylight; do not keep the fridge open for long. Benefits: lower bills, less coal burned, less pollution. Two actions and one benefit are enough (0.25 pts)\n• Safety: leave changing bulbs and pulling out plugs to adults.\n• Mark yourself: all four parts right is **All right**; two or three parts, or right numbers but no kilojoules, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figLamps },
    // tl3 · Chương X · tự quay tây → đông; C, D, A, B; mùng 1 nửa sáng quay đi; 19 × 150 = 2 850 triệu km
    { id: 'tl3', points: 1, review: 'p6-moon',
      prompt: { vi: '**Bài 3** (1 điểm). Trong sổ ngắm trời của Duyên có bốn hình Mặt Trăng A, B, C, D, vẽ khi quay mặt về hướng nam. Các hình chưa xếp theo thứ tự.\na) Vì sao từ Trái Đất ta thấy Mặt Trời mọc ở hướng đông, lặn ở hướng tây?\nb) Xếp bốn hình theo đúng thứ tự trong một tháng âm lịch, bắt đầu từ mùng 1.\nc) Duyên ghi: “Mùng 1 không thấy Trăng, vì hôm ấy Mặt Trời không chiếu sáng Mặt Trăng.” Câu này sai ở đâu?\nd) Thiên Vương tinh cách Mặt Trời khoảng 19 AU. Lấy 1 AU bằng 150 triệu km, khoảng cách đó là bao nhiêu triệu kilômét?',
        en: '**Problem 3** (1 point). Duyen’s sky notebook has four Moon drawings A, B, C, D, made while facing south. They are not in order.\na) From the Earth, why do we see the Sun rise in the east and set in the west?\nb) Put the four drawings in the right order for one lunar month, starting from day 1.\nc) Duyen writes: “On day 1 we see no Moon because the Sun does not light it that day.” What is wrong with this?\nd) Uranus is about 19 AU from the Sun. Taking 1 AU as 150 million km, how many million kilometres is that?' },
      solution: { vi: '• a) Vì Trái Đất tự quay quanh trục từ tây sang đông, mỗi vòng khoảng 24 giờ, nên ta thấy Mặt Trời đi ngược lại, từ đông sang tây (0,25 điểm)\n• b) C, D, A, B: không thấy Trăng, nửa bên phải sáng, Trăng tròn, nửa bên trái sáng (0,25 điểm)\n• c) Mặt Trời vẫn chiếu sáng nửa Mặt Trăng hướng về nó. Mùng 1, Mặt Trăng ở khoảng giữa Trái Đất và Mặt Trời nên nửa sáng quay đi, ta không nhìn thấy (0,25 điểm)\n• d) 19 × 150 = 2 850 triệu kilômét (0,25 điểm)\n• An toàn: không nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm hay qua ống nhòm.\n• Tự chấm: đúng cả bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hay đổi chỗ hai hình nửa Mặt Trăng, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) The Earth spins on its axis from west to east, about once every 24 hours, so we see the Sun move the other way, from east to west (0.25 pts)\n• b) C, D, A, B: no Moon seen, right half lit, full Moon, left half lit (0.25 pts)\n• c) The Sun still lights the half of the Moon that faces it. On day 1 the Moon is roughly between the Earth and the Sun, so the lit half is turned away and we cannot see it (0.25 pts)\n• d) 19 × 150 = 2 850 million kilometres (0.25 pts)\n• Safety: never look straight at the Sun, not even with sunglasses or through binoculars.\n• Mark yourself: all four parts right is **All right**; two or three parts, or the two half Moons swapped, is **Partly right**; one part or none is **Not yet right**.' },
      figure: figDiary }
  ];

  KL.mockExams.register({
    id: 'khtn6-hk2', course: 'khtn6', grade: 6, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Khoa học tự nhiên 6', en: 'End-of-year review · Grade 6 science' },
    scope: { vi: 'Chương VII–X: Đa dạng thế giới sống, Lực trong đời sống, Năng lượng, Trái Đất và bầu trời', en: 'Chapters VII–X: The diversity of life, Forces in everyday life, Energy, The Earth and the sky' },
    intro: [{ vi: 'Đề ôn cuối năm gồm 24 câu trắc nghiệm và 3 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'An end-of-year review with 24 multiple-choice questions and 3 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

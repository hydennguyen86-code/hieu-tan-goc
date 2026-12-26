/* Thi thử tháng 1 · Khoa học tự nhiên 8 (Kết nối tri thức): Chương V Điện (Bài 20–25).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8, bộ Kết nối tri thức với cuộc sống (chỉ đối chiếu phạm vi, thuật ngữ) và 4 bài p8-charges,
 * p8-circuits, p8-current-effects, p8-meters của app. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp án.
 * 14 hình (khung rộng 400, chữ cỡ 20 trở lên): q01, q04, q07, q08, q09, q10, q11, q14, q16, q17, q20, q22, tl1, tl2.
 * tests/exams-khtn8-t1.test.js tính lại mọi đáp số, phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#b91c1c', FILL = '#dbeafe', ORANGE = '#c2410c';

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
  function line(x1, y1, x2, y2, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="' + (opt.cap || 'round') + '"/>';
  }
  function path(d, cls, fill, stroke, w) {
    return '<path class="' + cls + '" d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, cls, fill, stroke, rx) {
    return '<rect class="' + cls + '" x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function circle(x, y, r, cls, fill, stroke, w) {
    return '<circle class="' + cls + '" cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 2) + '"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
        '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Bảng: xs là các mép cột, hàng đầu là tiêu đề. Ô là chuỗi hoặc [vi, en]. */
  function table(xs, y0, rowH, rows) {
    return rows.map(function (row, r) {
      return row.map(function (v, c) {
        var y = y0 + r * rowH, two = Array.isArray(v), head = r === 0 || c === 0;
        return rect(xs[c], y, xs[c + 1] - xs[c], rowH, 'cell-box', head ? FILL : '#fff', SOFT) + '<g class="entry" data-row="' + r + '" data-col="' + c + '">' +
          label((xs[c] + xs[c + 1]) / 2, y + rowH / 2, two ? v[0] : v, two ? v[1] : null, { size: head ? 20 : 22 }) + '</g>';
      }).join('');
    }).join('');
  }
  /** Mũi tên đặc: đầu nhọn tại (x2, y2). */
  function arrow(x1, y1, x2, y2, cls, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 14, p = function (d) { return f(x2 - L * Math.cos(a + d)) + ',' + f(y2 - L * Math.sin(a + d)); };
    return line(x1, y1, x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a), { cls: cls, color: color, w: 4 }) + path('M' + p(0.5) + ' L' + f(x2) + ',' + f(y2) + ' L' + p(-0.5) + ' Z', 'tip', color, color, 1);
  }
  /** Kí hiệu mạch điện như bài p8-circuits, p8-meters: vạch dài mảnh là cực dương, vạch ngắn dày là cực âm. */
  function wire(d) { return path(d, 'wire', 'none', INK, 3); }
  function cell(x, y, signs) {   // cực dương ở bên trái; signs: có ghi dấu + và − hay không
    return line(x - 9, y - 16, x - 9, y + 16, { cls: 'cell-plus' }) + line(x + 9, y - 9, x + 9, y + 9, { cls: 'cell-minus', w: 6, cap: 'butt' }) +
      (signs ? label(x - 27, y - 17, '+', null, { size: 24, color: RED }) + label(x + 27, y - 17, '−', null, { size: 24, color: '#1e3a8a' }) : '');
  }
  function lamp(x, y) {
    return circle(x, y, 18, 'lamp', '#fff', INK, 3) + line(x - 12.7, y - 12.7, x + 12.7, y + 12.7, { cls: 'cross' }) + line(x + 12.7, y - 12.7, x - 12.7, y + 12.7, { cls: 'cross' });
  }
  function contacts(x, y) { return circle(x - 19, y, 4, 'contact', '#fff', INK) + circle(x + 19, y, 4, 'contact', '#fff', INK); }
  function closedSwitch(x, y) { return line(x - 19, y, x + 19, y, { cls: 'switch' }) + contacts(x, y); }
  function openSwitch(x, y) { return line(x - 19, y, x + 15, y - 22, { cls: 'switch-open' }) + contacts(x, y); }
  /** Trục và lưới của một đồ thị. o: x0, y0, ux, uy, xs, ys (vạch chia), yMin, w, h; fmt: chữ của vạch đứng [vi, en]. */
  function axes(a) {
    var s = '';
    a.ys.forEach(function (v) {
      var y = a.y0 - (v - a.yMin) * a.uy, t = a.fmt ? a.fmt(v) : [String(v)];
      s += line(a.x0, y, a.x0 + a.w, y, { color: v === a.yMin ? INK : GRID, w: v === a.yMin ? 2 : 1.5 }) + label(a.x0 - 12, y, t[0], t[1], { anchor: 'end', weight: 500, color: SOFT });
    });
    a.xs.forEach(function (v) { s += line(a.x0 + v * a.ux, a.y0, a.x0 + v * a.ux, a.y0 - a.h, { color: GRID, w: 1.5 }) + label(a.x0 + v * a.ux, a.y0 + 20, String(v), null, { weight: 500, color: SOFT }); });
    return s + line(a.x0, a.y0, a.x0, a.y0 - a.h, { w: 2 });
  }
  /** Đường cong trơn đi đúng qua các điểm đo. */
  function curve(p, cls, color) {
    var d = 'M' + f(p[0][0]) + ',' + f(p[0][1]);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ' C' + f(b[0] + (c[0] - a[0]) / 6) + ',' + f(b[1] + (c[1] - a[1]) / 6) + ' ' + f(c[0] - (e[0] - b[0]) / 6) + ',' + f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ',' + f(c[1]);
    }
    return path(d, cls, 'none', color, 4) + p.map(function (v) { return circle(v[0], v[1], 6, cls + '-point', color); }).join('');
  }

  /* ---------- q01: số dấu + và − của ba vật sau khi cọ ---------- */
  var figCount = fig(196, table([14, 126, 256, 386], 14, 42, [[['Vật', 'Object'], ['Số dấu +', 'Number of +'], ['Số dấu −', 'Number of −']], ['A', '12', '12'], ['B', '10', '14'], ['C', '15', '11']]),
    'Bảng số dấu của ba vật sau khi cọ. Vật A: 12 dấu cộng, 12 dấu trừ. Vật B: 10 dấu cộng, 14 dấu trừ. Vật C: 15 dấu cộng, 11 dấu trừ.',
    'A table of the signs on three objects after rubbing. A: 12 plus, 12 minus. B: 10 plus, 14 minus. C: 15 plus, 11 minus.');

  /* ---------- q04: quả cầu âm bị đũa M đẩy, bị đũa N hút; dây treo dài 100, lệch 20° ---------- */
  var figRods = (function () {
    var L = 100, a = 20 * Math.PI / 180;
    function panel(px, rodX, dir, vi, en) {
      var bx = px + dir * L * Math.sin(a), by = 46 + L * Math.cos(a);
      return line(px - 34, 46, px + 34, 46, { w: 5, color: SOFT }) + line(px, 46, px, 46 + L, { dash: true, w: 2, color: '#94a3b8' }) + line(px, 46, bx, by, { w: 2, cls: 'thread' }) +
        rect(rodX, by - 9, 56, 18, 'rod', '#fcd34d', '#b45309', 9) + circle(bx, by, 15, 'ball', '#bfdbfe', BLUE) + label(bx, by - 1, '−', null, { size: 24, color: '#1e3a8a' }) + label(rodX + 40, 190, vi, en);
    }
    return fig(214, panel(96, 14, 1, 'Đũa M', 'Rod M') + line(200, 24, 200, 196, { color: GRID, w: 2 }) + panel(338, 214, -1, 'Đũa N', 'Rod N'),
      'Hai hình vẽ một quả cầu nhẹ mang dấu trừ treo trên dây. Khi đưa đũa M lại gần, quả cầu lệch ra xa đũa. Khi đưa đũa N lại gần, quả cầu lệch về phía đũa.',
      'Two pictures of a light ball with a minus sign hanging on a thread. With rod M nearby, the ball swings away from the rod. With rod N nearby, it swings towards the rod.');
  })();

  /* ---------- q07: bảng hỏi đáp và bộ thử gồm pin, đèn, hai đầu dây ---------- */
  var figQuiz = fig(262, rect(60, 14, 290, 126, 'board', '#fef9c3', '#ca8a04', 12) + [[100, 48, '1'], [100, 106, '2'], [310, 48, 'A'], [310, 106, 'B']].map(function (p) {
    return circle(p[0], p[1], 17, 'stud', '#fff', INK, 3) + label(p[0], p[1], p[2], null, { size: 22 });
  }).join('') + label(205, 64, 'Dây nối giấu', 'Wires hidden') + label(205, 90, 'sau bảng', 'behind') +
    wire('M80,166 V218 H132 M168,218 H241 M259,218 H318 V166') + lamp(150, 218) + cell(250, 218, true) + circle(80, 166, 6, 'probe', ORANGE) + circle(318, 166, 6, 'probe', ORANGE) +
    label(66, 182, 'Đầu X', 'End X', { anchor: 'end', color: ORANGE }) + label(332, 182, 'Đầu Y', 'End Y', { anchor: 'start', color: ORANGE }),
    'Bảng hỏi đáp có các chốt 1, 2 ở bên trái và A, B ở bên phải; dây nối giấu sau bảng. Phía dưới là một pin và một bóng đèn nối với nhau, còn hai đầu dây tự do X và Y.',
    'A quiz board with studs 1 and 2 on the left and A and B on the right; its wires are hidden behind. Below, a cell and a lamp are joined, leaving two free wire ends X and Y.');

  /* ---------- q08: ba sơ đồ nhỏ ---------- */
  var figThree = (function () {
    function frame(x, inner, no) { return '<g class="mini" data-no="' + no + '">' + inner + cell(x, 176, true) + label(x, 28, 'Sơ đồ ' + no, 'Diagram ' + no) + '</g>'; }
    return fig(212, frame(68, wire('M59,176 H22 V80 H49 M87,80 H114 V110 M114,146 V176 H77') + openSwitch(68, 80) + lamp(114, 128), 1) +
      frame(200, wire('M191,176 H154 V80 H246 V176 H209'), 2) +
      frame(332, wire('M323,176 H286 V80 H314 M350,80 H378 V176 H341') + lamp(332, 80), 3),
      'Ba sơ đồ mạch điện. Sơ đồ 1 có pin, công tắc mở và bóng đèn. Sơ đồ 2 có pin và một sợi dây đi từ cực dương sang cực âm. Sơ đồ 3 có pin và bóng đèn.',
      'Three circuit diagrams. Diagram 1 has a cell, an open switch and a lamp. Diagram 2 has a cell and one wire from the positive to the negative pole. Diagram 3 has a cell and a lamp.');
  })();

  /* ---------- q09: bốn lần thử ---------- */
  var figTries = fig(238, table([14, 86, 200, 294, 386], 14, 42, [[['Lần', 'Try'], ['Công tắc', 'Switch'], ['Dây', 'Wire'], ['Đèn', 'Lamp']],
    ['1', ['đóng', 'closed'], ['liền', 'whole'], ['sáng', 'on']], ['2', ['mở', 'open'], ['liền', 'whole'], ['tắt', 'off']], ['3', ['đóng', 'closed'], ['đứt', 'broken'], ['tắt', 'off']], ['4', ['mở', 'open'], ['đứt', 'broken'], ['sáng', 'on']]]),
    'Bảng bốn lần thử. Lần 1: công tắc đóng, dây liền, đèn sáng. Lần 2: công tắc mở, dây liền, đèn tắt. Lần 3: công tắc đóng, dây đứt, đèn tắt. Lần 4: công tắc mở, dây đứt, đèn sáng.',
    'A table of four tries. Try 1: switch closed, wire whole, lamp on. Try 2: switch open, wire whole, lamp off. Try 3: switch closed, wire broken, lamp off. Try 4: switch open, wire broken, lamp on.');

  /* ---------- q10: hộp kín có pin, mũi tên trên cạnh trên hướng sang phải ---------- */
  var figBox = fig(236, wire('M150,180 H50 V60 H232 M268,60 H350 V180 H250') + lamp(250, 60) + arrow(96, 60, 166, 60, 'current', RED) + rect(150, 154, 100, 52, 'box', '#e2e8f0', INK, 8) + label(200, 180, '?', null, { size: 28 }) +
    label(131, 32, 'Dòng điện', 'Current', { color: RED }) + label(96, 208, 'Bên trái', 'Left') + label(306, 208, 'Bên phải', 'Right'),
    'Mạch kín có một hộp ghi dấu hỏi ở cạnh dưới và bóng đèn ở cạnh trên. Mũi tên dòng điện trên cạnh trên hướng từ trái sang phải.',
    'A closed circuit with a box marked with a question mark on the bottom side and a lamp on the top side. The current arrow on the top side points from left to right.');

  /* ---------- q11: đếm kí hiệu ---------- */
  var figParts = fig(214, wire('M111,160 H40 V60 H82 M118,60 H182 M218,60 H282 M318,60 H360 V160 H299 M261,160 H209 M191,160 H129') + lamp(100, 60) + lamp(200, 60) + lamp(300, 60) + cell(120, 160) + cell(200, 160) + openSwitch(280, 160),
    'Sơ đồ mạch điện một vòng dây. Cạnh trên có ba kí hiệu hình tròn có dấu nhân bên trong. Cạnh dưới có hai cặp vạch dài ngắn và một thanh gạt chếch lên giữa hai chấm tròn.',
    'A one-loop circuit diagram. The top side has three circles with a cross inside. The bottom side has two pairs of long and short lines, and one tilted bar between two dots.');

  /* ---------- q14: bể mạ ---------- */
  var figPlating = fig(270, rect(76, 128, 248, 98, 'tank', '#fff', SOFT, 8) + rect(78, 148, 244, 76, 'liquid', '#7dd3fc', null, 6) + wire('M191,50 H130 V104 M209,50 H270 V104') + cell(200, 50) +
    rect(116, 104, 28, 100, 'plate', '#94a3b8', INK, 4) + rect(256, 104, 28, 100, 'plate', '#94a3b8', INK, 4) + label(98, 92, 'X', null, { size: 26, color: ORANGE }) + label(302, 92, 'Y', null, { size: 26, color: ORANGE }) +
    label(200, 246, 'Dung dịch copper(II) sulfate', 'Copper(II) sulfate solution'),
    'Bể đựng dung dịch copper(II) sulfate có hai chỗ treo vật X và Y nhúng trong dung dịch. Pin ở phía trên: X nối với vạch dài mảnh, Y nối với vạch ngắn dày.',
    'A tank of copper(II) sulfate solution with two hanging places, X and Y, dipping into it. The cell is above: X is joined to the long thin line and Y to the short thick line.');

  /* ---------- q16: nhiệt độ vỏ máy theo thời gian, 1 phút = 7 đơn vị, 1 °C = 8 đơn vị ---------- */
  var figTablet = (function () {
    var A = { x0: 62, y0: 212, ux: 7, uy: 8, xs: [0, 10, 20, 30, 40], ys: [20, 24, 28, 32, 36, 40], yMin: 20, w: 296, h: 168 };
    return fig(280, label(16, 22, 'Nhiệt độ vỏ máy (°C)', 'Case temperature (°C)', { anchor: 'start' }) + axes(A) +
      curve([[0, 24], [10, 28], [20, 32], [30, 36], [40, 38]].map(function (p) { return [A.x0 + p[0] * A.ux, A.y0 - (p[1] - 20) * A.uy]; }), 'graph', BLUE) + label(210, 260, 'Thời gian dùng (phút)', 'Time in use (minutes)'),
      'Đồ thị nhiệt độ vỏ máy theo thời gian dùng: lúc đầu 24 °C, 10 phút 28 °C, 20 phút 32 °C, 30 phút 36 °C, 40 phút 38 °C.',
      'A graph of case temperature against time in use: 24 °C at the start, 28 °C at 10 minutes, 32 °C at 20 minutes, 36 °C at 30 minutes, 38 °C at 40 minutes.');
  })();

  /* ---------- q17: đèn nằm giữa P và Q ---------- */
  var figPQ = fig(236, wire('M131,170 H50 V74 H182 M218,74 H350 V170 H289 M251,170 H149') + lamp(200, 74) + cell(140, 170, true) + closedSwitch(270, 170) +
    [[120, 'P'], [280, 'Q']].map(function (p) { return circle(p[0], 74, 6, 'node', ORANGE) + label(p[0], 46, p[1], null, { size: 24, color: ORANGE }); }).join('') + label(200, 112, 'Đèn', 'Lamp') + label(270, 202, 'Công tắc', 'Switch') + label(140, 208, 'Pin', 'Cell'),
    'Mạch kín một vòng dây: từ cực dương của pin tới điểm P, bóng đèn, điểm Q, công tắc đang đóng rồi về cực âm.',
    'A one-loop closed circuit: from the positive pole of the cell to point P, the lamp, point Q, a closed switch and back to the negative pole.');

  /* ---------- q20: dòng điện theo hiệu điện thế, 1 V = 70 đơn vị, 0,1 A = 56 đơn vị ---------- */
  var figCurve = (function () {
    var A = { x0: 66, y0: 216, ux: 70, uy: 560, xs: [0, 1, 2, 3, 4], ys: [0, 0.1, 0.2, 0.3], yMin: 0, w: 296, h: 176, fmt: function (v) { var s = String(v); return [s.replace('.', ','), s]; } };
    return fig(284, label(16, 22, 'Dòng điện qua đèn (A)', 'Current through the lamp (A)', { anchor: 'start' }) + axes(A) +
      curve([[0, 0], [1, 0.1], [2, 0.16], [3, 0.2], [4, 0.23]].map(function (p) { return [A.x0 + p[0] * A.ux, A.y0 - p[1] * A.uy]; }), 'graph', BLUE) + label(210, 264, 'Hiệu điện thế (V)', 'Voltage (V)'),
      'Đồ thị dòng điện qua đèn theo hiệu điện thế, đường cong đi lên từ gốc và thoải dần. Trục ngang ghi vôn, từ 0 tới 4. Trục đứng ghi ampe, từ 0 tới 0,3.',
      'A graph of lamp current against voltage: a curve rising from the origin and getting less steep. The horizontal axis is in volts, from 0 to 4. The vertical axis is in amperes, from 0 to 0.3.');
  })();

  /* ---------- q22: ba củ sạc ---------- */
  var figChargers = fig(196, table([14, 160, 386], 14, 42, [[['Củ sạc', 'Charger'], ['Số ghi ở đầu ra', 'Output label']], ['A', '5 V – 1 A'], ['B', ['5 V – 0,5 A', '5 V – 0.5 A']], ['C', '9 V – 2 A']]),
    'Bảng số ghi ở đầu ra của ba củ sạc. A: 5 V – 1 A. B: 5 V – 0,5 A. C: 9 V – 2 A.', 'A table of the output labels of three chargers. A: 5 V – 1 A. B: 5 V – 0.5 A. C: 9 V – 2 A.');

  /* ---------- tl1: hai lần đo ---------- */
  var figWritten1 = fig(154, table([14, 144, 264, 386], 14, 42, [[['Nguồn', 'Source'], ['Vôn kế', 'Voltmeter'], ['Ampe kế', 'Ammeter']], [['Một pin', 'One cell'], ['1,4 V', '1.4 V'], '90 mA'], [['Ba pin', 'Three cells'], ['4,2 V', '4.2 V'], ['0,21 A', '0.21 A']]]),
    'Bảng hai lần đo. Một pin: vôn kế 1,4 V, ampe kế 90 mA. Ba pin: vôn kế 4,2 V, ampe kế 0,21 A.', 'A table of two measurements. One cell: voltmeter 1.4 V, ammeter 90 mA. Three cells: voltmeter 4.2 V, ammeter 0.21 A.');

  /* ---------- tl2: hai tấm kim loại của máy lọc không khí ---------- */
  var figWritten2 = (function () {
    function plate(x, sign, color, vi, en) {
      return rect(x - 13, 34, 26, 160, 'plate', '#e2e8f0', INK, 4) + [60, 114, 168].map(function (y) { return label(x, y, sign, null, { size: 24, color: color }); }).join('') + label(x, 214, vi, en);
    }
    return fig(240, plate(70, '+', RED, 'Tấm P', 'Plate P') + plate(330, '−', '#1e3a8a', 'Tấm Q', 'Plate Q') +
      [[176, 66], [222, 58], [200, 92], [168, 118], [234, 112], [206, 134]].map(function (p) { return circle(p[0], p[1], 8, 'dust', '#78716c'); }).join('') + arrow(200, 194, 200, 156, 'air', '#0f766e') + label(200, 28, 'Hạt bụi', 'Dust') + label(200, 214, 'Không khí', 'Air', { color: '#0f766e' }),
      'Hai tấm kim loại thẳng đứng: tấm P bên trái mang dấu cộng, tấm Q bên phải mang dấu trừ. Không khí có sáu hạt bụi đi lên ở khoảng giữa hai tấm.',
      'Two upright metal plates: plate P on the left has plus signs and plate Q on the right has minus signs. Air with six dust specks moves up between them.');
  })();

  var groups = [
    { title: { vi: 'Phần 1 · Sự nhiễm điện (Bài 20)', en: 'Part 1 · Static electricity (Lesson 20)' }, items: [
      // q01 · đọc bảng · trung hoà: số + bằng số −; C còn 11 − < 15 +
      q('q01', 'explain', 'p8-charges', 'Ba vật A, B, C lúc đầu đều trung hoà. Bảng ghi số dấu + và dấu − vẽ trên mỗi vật sau khi cọ xát. Vật nào đã mất electron?', 'Objects A, B and C were all neutral at first. The table gives the number of + and − signs drawn on each one after rubbing. Which object has lost electrons?', [
        o('Vật A', 'Object A', 'Vật này có hai loại dấu nhiều bằng nhau, vậy có gì thay đổi so với lúc đầu không? Con so từng hàng theo cách đó.', 'This object has equal numbers of both signs, so has anything changed? Compare each row that way.'),   // lỗi: không hiểu trung hoà
        o('Vật B', 'Object B', 'Ở vật này, dấu − đang nhiều hơn dấu +. Electron mang dấu nào, và số electron ở đây nhiều hay ít hơn lúc đầu?', 'Here there are more − signs than + signs. Which sign does an electron carry, and does this object have more or fewer than at first?'),   // lỗi: đảo "nhận" với "mất"
        o('Vật C', 'Object C', 'Dấu + nhiều hơn dấu −, tức là số electron ít hơn lúc trung hoà.', 'There are more + than − signs, so it has fewer electrons than when it was neutral.', true),
        o('Cả vật B và vật C', 'Both B and C', 'Hai vật này đều nhiễm điện, nhưng một vật thừa electron, một vật thiếu. Con so dấu − với dấu + ở từng vật.', 'Both are charged, but one has extra electrons and the other has too few. Compare the − signs with the + signs on each.')   // lỗi: cứ nhiễm điện là mất electron
      ], 'Vật trung hoà có số dấu + bằng số dấu −. Cọ xát không làm đổi số dấu +. Vật C có 15 dấu + mà chỉ còn 11 dấu − nên đã mất 4 electron. Vật B thì nhận thêm 4 electron.', 'A neutral object has equal numbers of + and − signs, and rubbing does not change the number of +. Object C has 15 + but only 11 −, so it lost 4 electrons. Object B gained 4.', figCount),
      // q02 · tính · (−4) + (−3) = −7
      q('q02', 'compute', 'p8-charges', 'Hộp nhựa và chiếc khăn lúc đầu đều trung hoà. Mỗi electron tính là −1. Cọ lần thứ nhất, 4 electron chuyển từ khăn sang hộp. Cọ lần thứ hai, thêm 3 electron nữa chuyển từ khăn sang hộp. Tổng điện tích của hộp lúc này là bao nhiêu?', 'A plastic box and a cloth are both neutral at first. Count each electron as −1. In the first rub, 4 electrons move from the cloth to the box. In the second rub, 3 more move the same way. What is the total charge of the box now?', [
        o('−3', '−3', 'Số này mới tính lần cọ thứ hai. Các electron của lần thứ nhất vẫn còn trên hộp.', 'This counts only the second rub. The electrons from the first rub are still on the box.'),   // lỗi: chỉ tính lần sau
        o('−1', '−1', 'Phép trừ chỉ dùng khi electron đi ra khỏi hộp. Con đọc lại chiều đi của electron ở lần thứ hai.', 'Subtracting fits only if electrons leave the box. Read again which way they moved in the second rub.'),   // lỗi: lấy 4 − 3
        o('+7', '+7', 'Số electron cộng đúng rồi, còn dấu thì chưa. Con nhớ lại electron mang điện tích gì.', 'The number of electrons is right, but the sign is not. Which charge does an electron carry?'),   // lỗi: nhận electron thành dương
        o('−7', '−7', 'Hai lần cọ, electron đều đi về phía hộp nên cộng dồn lại.', 'Both times the electrons moved to the box, so they add up.', true)
      ], 'Hộp nhận tất cả 4 + 3 = 7 electron nên có tổng điện tích −7. Chiếc khăn mất 7 electron nên là +7. Tổng của cả hai vẫn bằng 0.', 'The box gained 4 + 3 = 7 electrons in all, so its charge is −7. The cloth lost 7, so it is +7. Together they still make 0.'),
      // q03 · thông hiểu · chỉ electron dịch chuyển
      q('q03', 'explain', 'p8-charges', 'Ngày hanh khô, Bảo đi tất len lê chân trên thảm. Giả sử electron chuyển từ tất sang thảm. Trong tấm thảm, số electron và số proton thay đổi thế nào?', 'On a dry day Bao shuffles over a carpet in woollen socks. Suppose electrons move from the socks to the carpet. How do the numbers of electrons and protons in the carpet change?', [
        o('Electron tăng, proton giảm', 'More electrons, fewer protons', 'Phần electron đúng rồi. Còn proton nằm ở đâu trong nguyên tử, có dễ rời đi khi cọ xát không?', 'The electron part is right. But where in the atom are the protons, and can rubbing remove them?'),   // lỗi: proton đi ngược chiều electron
        o('Electron tăng, proton không đổi', 'More electrons, same number of protons', 'Chỉ electron dịch chuyển, còn proton ở yên trong hạt nhân.', 'Only electrons move; protons stay inside the nuclei.', true),
        o('Electron không đổi, proton tăng', 'Same number of electrons, more protons', 'Cách này coi proton là hạt dịch chuyển. Con nhớ lại hạt nào ở lớp vỏ nguyên tử nên dễ chuyển sang vật khác.', 'This treats protons as the moving particles. Which particles are in the outer part of the atom and move easily?'),   // lỗi: proton dịch chuyển
        o('Electron giảm, proton không đổi', 'Fewer electrons, same number of protons', 'Đây là điều xảy ra ở chiếc tất. Con đọc lại xem đề hỏi vật nào.', 'That is what happens to the socks. Read again which object the question asks about.')   // lỗi: nhầm vật cho và vật nhận
      ], 'Thảm nhận thêm electron nên số electron tăng. Proton nằm trong hạt nhân, cọ xát không làm chúng rời đi. Vì thế tấm thảm nhiễm điện âm.', 'The carpet gains electrons, so their number goes up. Protons stay in the nuclei and rubbing does not move them. That is why the carpet becomes negative.'),
      // q04 · suy luận từ hình · cầu âm bị M đẩy ⇒ M âm ⇒ nhựa cọ len
      q('q04', 'explain', 'p8-charges', 'Thầy cô có một đũa thuỷ tinh đã cọ lụa và một đũa nhựa đã cọ len, nhưng bọc giấy nên không nhìn ra. Lần lượt đưa đũa M và đũa N lại gần quả cầu nhẹ nhiễm điện âm thì thấy như hình. Đũa M là đũa nào?', 'A teacher has a glass rod rubbed with silk and a plastic rod rubbed with wool, both wrapped in paper. Rod M and rod N are brought in turn near a light, negatively charged ball, as shown. Which rod is M?', [
        o('Đũa nhựa, vì cùng dấu với quả cầu', 'The plastic rod: same sign as the ball', 'Đũa M đẩy quả cầu, nên hai vật cùng nhiễm điện âm.', 'Rod M repels the ball, so both are negative.', true),
        o('Đũa nhựa, vì khác dấu với quả cầu', 'The plastic rod: opposite sign to the ball', 'Khác dấu thì quả cầu phải lệch về phía nào? Con nhìn lại hình ở bên đũa M.', 'With opposite signs, which way would the ball swing? Look at the picture for rod M again.'),   // lỗi: khác dấu thì đẩy
        o('Đũa thuỷ tinh, vì cùng dấu với quả cầu', 'The glass rod: same sign as the ball', 'Lí do này khớp với hình, nhưng đũa thuỷ tinh cọ lụa nhiễm điện gì theo quy ước? Con kiểm lại dấu của từng đũa.', 'The reason fits the picture, but what charge does glass rubbed with silk have? Check the sign of each rod.'),   // lỗi: nhớ ngược quy ước
        o('Đũa thuỷ tinh, vì khác dấu với quả cầu', 'The glass rod: opposite sign to the ball', 'Dấu của đũa thuỷ tinh thì đúng, nhưng với dấu ấy quả cầu sẽ lệch thế nào? Con so với hình.', 'The sign of the glass rod is right, but how would the ball swing then? Compare with the picture.')   // lỗi: không đối chiếu với hình
      ], 'Quả cầu âm lệch ra xa đũa M nên M cũng nhiễm điện âm. Theo quy ước, đũa nhựa cọ len nhiễm điện âm, đũa thuỷ tinh cọ lụa nhiễm điện dương. Vậy M là đũa nhựa, N là đũa thuỷ tinh.', 'The negative ball swings away from M, so M is negative too. By convention plastic rubbed with wool is negative and glass rubbed with silk is positive. So M is the plastic rod and N is the glass rod.', figRods),
      // q05 · thiếu dữ kiện
      q('q05', 'explain', 'p8-charges', 'Tú cọ một miếng nhựa lạ vào một mảnh vải lạ, rồi thấy miếng nhựa hút được sợi chỉ nhỏ. Từ đó con biết gì về điện tích của miếng nhựa?', 'Tu rubs an unknown piece of plastic with an unknown cloth and finds that it picks up a tiny thread. What does this tell you about the charge of the plastic?', [
        o('Nhiễm điện âm, vì nhựa cọ xong luôn âm', 'It is negative, as rubbed plastic always is', 'Quy ước chỉ nói về đũa nhựa cọ với len. Ở đây cả loại nhựa lẫn mảnh vải đều chưa biết.', 'The convention is only about a plastic rod rubbed with wool. Here neither the plastic nor the cloth is known.'),   // lỗi: áp quy ước cho mọi loại nhựa
        o('Nhiễm điện dương, vì sợi chỉ nhiễm điện âm', 'It is positive, as the thread is negative', 'Không có dữ kiện nào nói sợi chỉ đã nhiễm điện. Con nhớ lại vụn giấy trung hoà có bị hút không.', 'Nothing says the thread is charged. Recall whether neutral bits of paper can be picked up.'),   // lỗi: cứ hút là trái dấu
        o('Đã nhiễm điện, nhưng chưa rõ âm hay dương', 'It is charged, but the sign is not known', 'Vật nhiễm điện âm hay dương đều hút được vật nhẹ.', 'Both negative and positive objects can pick up light things.', true),
        o('Chưa nhiễm điện, vì sợi chỉ trung hoà', 'It is not charged, as the thread is neutral', 'Vật hút được sợi chỉ sau khi cọ có dấu hiệu của điều gì? Con xét miếng nhựa, không xét sợi chỉ.', 'What is it a sign of when a rubbed object picks up a thread? Think about the plastic, not the thread.')   // lỗi: vật trung hoà không bị hút
      ], 'Hút được vật nhẹ là dấu hiệu của vật nhiễm điện, dù là âm hay dương. Muốn biết dấu thì phải thử thêm với một vật đã biết điện tích, xem chúng có đẩy nhau không.', 'Picking up light things shows that an object is charged, either negative or positive. To find the sign, test it with an object of known charge and see whether they repel.'),
      // q06 · vận dụng · các dải cùng dấu, len trái dấu với dải
      q('q06', 'what-if', 'p8-charges', 'Cô cắt túi nylon thành một chùm dải mảnh, rồi vuốt cả chùm nhiều lần bằng một mảnh len khô. Cả chùm và mảnh len lúc đầu đều trung hoà. Sau đó cô đưa mảnh len lại gần chùm dải. Hiện tượng nào hợp lí?', 'A teacher cuts a nylon bag into a bunch of thin strips and strokes the bunch many times with a dry woollen cloth. The strips and the wool were neutral at first. Then the wool is brought near the strips. What should happen?', [
        o('Các dải đẩy nhau, mảnh len cũng đẩy dải', 'Strips repel each other; the wool repels them too', 'Phần các dải thì đúng. Còn len và dải vừa cọ vào nhau, một bên mất electron, bên kia nhận, vậy chúng có cùng dấu không?', 'The part about the strips is right. But when wool and strips rub, one loses electrons and the other gains them. Are their signs the same?'),   // lỗi: hai vật cọ nhau cùng dấu
        o('Các dải đẩy nhau, mảnh len hút các dải', 'Strips repel each other; the wool attracts them', 'Các dải cùng dấu với nhau, còn len thì trái dấu với dải.', 'The strips have the same sign as each other, while the wool has the opposite sign.', true),
        o('Các dải hút nhau, mảnh len đẩy các dải', 'Strips attract each other; the wool repels them', 'Mọi dải đều được vuốt bằng cùng một mảnh len, nên dấu của chúng so với nhau thế nào? Con xét lại cả hai phần.', 'All the strips were stroked with the same wool, so how do their signs compare? Rethink both parts.'),   // lỗi: đảo quy tắc hút, đẩy
        o('Các dải hút nhau, mảnh len cũng hút dải', 'Strips attract each other; the wool attracts them too', 'Phần mảnh len thì hợp lí. Con xét riêng các dải: chúng cùng nhận hay cùng mất electron?', 'The part about the wool makes sense. Now the strips: did they all gain or all lose electrons?')   // lỗi: đã nhiễm điện thì luôn hút nhau
      ], 'Các dải cùng loại, cùng cọ với len nên nhiễm điện cùng dấu và đẩy nhau xoè ra. Len trao đổi electron với dải nên trái dấu với dải, vì thế hút dải lại gần.', 'The strips are alike and were rubbed with the same wool, so they carry the same sign and spread apart. The wool swapped electrons with them, so it has the opposite sign and attracts them.')
    ] },
    { title: { vi: 'Phần 2 · Mạch điện (Bài 21–22)', en: 'Part 2 · Electric circuits (Lessons 21–22)' }, items: [
      // q07 · suy luận · đèn sáng ⇔ hai chốt được nối sau bảng
      q('q07', 'real-world', 'p8-circuits', 'Lớp làm bảng hỏi đáp chạy pin. Chạm đầu X vào chốt 1, đầu Y vào chốt A thì đèn tắt. Giữ X ở chốt 1, chuyển Y sang chốt B thì đèn sáng. Con suy ra điều gì?', 'The class makes a battery quiz board. With end X on stud 1 and end Y on stud A, the lamp is off. Keeping X on stud 1 and moving Y to stud B, the lamp lights. What can you conclude?', [
        o('Sau bảng, chốt 1 nối với chốt A', 'Behind the board, stud 1 is joined to A', 'Nếu vậy thì lần chạm thứ nhất mạch đã kín. Con đọc lại xem lần ấy đèn thế nào.', 'Then the first touch would have closed the circuit. What did the lamp do that time?'),   // lỗi: đọc ngược kết quả
        o('Chốt B có pin riêng nên đèn sáng', 'Stud B has its own battery', 'Mạch thử đã có một pin rồi. Con lần theo đường dây xem lần thứ hai có gì khác lần thứ nhất.', 'The tester already has a cell. Trace the path and see what differs between the two touches.'),   // lỗi: đèn sáng là do có nguồn mới
        o('Chưa biết được gì vì dây bị che', 'Nothing, because the wires are hidden', 'Không nhìn thấy dây, nhưng bóng đèn cho biết mạch kín hay hở. Con dùng kết quả hai lần chạm.', 'The wires are hidden, but the lamp shows whether the circuit is closed or open. Use the two results.'),   // lỗi: không dùng bằng chứng gián tiếp
        o('Sau bảng, chốt 1 nối với chốt B', 'Behind the board, stud 1 is joined to B', 'Đèn sáng nghĩa là mạch đã kín qua đoạn dây giấu sau bảng.', 'The lamp lights, so the hidden wire has closed the circuit.', true)
      ], 'Đèn chỉ sáng khi có đường dẫn kín từ cực dương về cực âm. Lần thứ hai đèn sáng nên giữa chốt 1 và chốt B phải có dây nối sau bảng. Con chỉ làm trò này với pin.', 'The lamp lights only when there is a complete path from the positive to the negative pole. It lit the second time, so a hidden wire joins studs 1 and B. Make this toy with batteries only.', figQuiz),
      // q08 · nhận biết · nối tắt
      q('q08', 'explain', 'p8-circuits', 'Sơ đồ nào là nối tắt hai cực pin, tức là kiểu mạch con không bao giờ được lắp?', 'Which diagram shows the two poles of a cell joined directly (a short circuit), a circuit you must never build?', [
        o('Sơ đồ 1', 'Diagram 1', 'Ở đây công tắc đang mở nên mạch hở, và trên đường dây còn có bóng đèn. Con tìm chỗ dây đi thẳng từ cực này sang cực kia.', 'The switch is open here and there is a lamp on the path. Look for a wire going straight from one pole to the other.'),   // lỗi: tưởng mạch hở là nối tắt
        o('Sơ đồ 2', 'Diagram 2', 'Sợi dây đi thẳng từ cực dương sang cực âm, không qua đồ dùng điện nào.', 'The wire goes straight from the positive to the negative pole, with no device on the way.', true),
        o('Sơ đồ 3', 'Diagram 3', 'Mạch này không có công tắc nhưng dòng điện vẫn phải qua bóng đèn. Con tìm mạch không có đồ dùng điện nào.', 'This circuit has no switch, but the current still passes a lamp. Look for the one with no device at all.'),   // lỗi: thiếu công tắc là nối tắt
        o('Không sơ đồ nào, vì pin rất yếu', 'None of them, as a cell is very weak', 'Pin tuy nhỏ nhưng nối sai thì dây và pin vẫn nóng lên, có thể hỏng. Con xem lại từng đường dây trong hình.', 'A cell is small, but wired wrongly the wire and the cell still get hot and may be damaged. Check each path again.')   // lỗi: pin thì nối thế nào cũng an toàn
      ], 'Nối tắt là nối thẳng hai cực nguồn bằng dây dẫn. Khi đó dòng điện rất lớn làm dây và pin nóng lên, rất nguy hiểm. Trên vòng dây luôn phải có đồ dùng điện như bóng đèn.', 'A short circuit joins the two poles directly with a wire. The current is then very large and the wire and cell get hot, which is dangerous. There must always be a device such as a lamp in the loop.', figThree),
      // q09 · tìm lỗi sai trong bảng · đèn sáng ⇔ công tắc đóng và dây liền
      q('q09', 'find-error', 'p8-circuits', 'Mạch chỉ có một vòng dây gồm pin, công tắc, dây dẫn và bóng đèn; pin và đèn đều tốt. Nhóm Quân ghi kết quả bốn lần thử vào bảng. Dòng nào chắc chắn ghi nhầm?', 'A one-loop circuit has a cell, a switch, a wire and a lamp; the cell and lamp are good. Quan’s group records four tries in the table. Which row must be wrong?', [
        o('Lần 1', 'Try 1', 'Công tắc đóng, dây liền thì mạch kín hay hở? Con so điều đó với cột ghi đèn.', 'With the switch closed and the wire whole, is the circuit closed or open? Compare with the lamp column.'),   // lỗi: không xét đủ hai điều kiện
        o('Lần 2', 'Try 2', 'Công tắc mở làm hở mạch, nên kết quả ở dòng này hợp lí. Con xét tiếp các dòng còn lại.', 'An open switch breaks the circuit, so this row makes sense. Check the other rows.'),   // lỗi: dây liền thì đèn phải sáng
        o('Lần 3', 'Try 3', 'Đóng công tắc chỉ nối kín một chỗ. Dây đứt ở chỗ khác thì mạch thế nào?', 'Closing the switch joins only one place. What if the wire is broken somewhere else?'),   // lỗi: đóng công tắc là đèn phải sáng
        o('Lần 4', 'Try 4', 'Mạch hở ở hai chỗ nên đèn không thể sáng.', 'The circuit is open in two places, so the lamp cannot be on.', true)
      ], 'Đèn chỉ sáng khi mọi chỗ trên vòng dây đều liền: công tắc đóng và dây không đứt. Ở lần 4, cả công tắc và dây đều hở mà lại ghi đèn sáng, nên chắc chắn ghi nhầm.', 'The lamp is on only when every part of the loop is joined: switch closed and wire whole. In try 4 both the switch and the wire are open, yet the lamp is recorded as on, so that row must be wrong.', figTries),
      // q10 · suy ngược chiều dòng điện · ra khỏi hộp ở bên trái
      q('q10', 'explain', 'p8-circuits', 'Trong hộp kín ở hình có một viên pin. Mũi tên chỉ chiều dòng điện quy ước trong mạch. Cực dương của pin nằm ở bên nào của hộp?', 'The closed box in the picture holds a cell. The arrow shows the direction of the conventional current. On which side of the box is the positive pole?', [
        o('Bên trái, vì dòng điện từ đó đi ra', 'On the left, where the current comes out', 'Lần theo mũi tên thì dòng điện rời hộp ở bên trái, đi vòng qua đèn rồi trở về bên phải.', 'Following the arrow, the current leaves the box on the left, goes round through the lamp and returns on the right.', true),
        o('Bên trái, vì dòng điện từ đó đi vào', 'On the left, where the current goes in', 'Con đặt ngón tay lên mũi tên rồi đi ngược lại tới chiếc hộp. Lúc đó dòng điện đang vào hay ra khỏi hộp?', 'Put your finger on the arrow and trace back to the box. Is the current entering or leaving there?'),   // lỗi: ở mạch ngoài dòng điện đi vào cực dương
        o('Bên phải, vì dòng điện từ đó đi ra', 'On the right, where the current comes out', 'Con đi tiếp theo mũi tên, qua bóng đèn rồi xuống cạnh phải. Tới hộp thì dòng điện vào hay ra?', 'Keep following the arrow, through the lamp and down the right side. At the box, does the current go in or out?'),   // lỗi: đọc nhầm chiều vòng
        o('Bên phải, vì dòng điện từ đó đi vào', 'On the right, where the current goes in', 'Chiều đi vào thì đúng, nhưng ở mạch ngoài dòng điện quy ước đi từ cực nào sang cực nào?', 'The current does go in there, but outside the cell, from which pole to which pole does it flow?')   // lỗi: ngược quy ước + → −
      ], 'Ở mạch ngoài, dòng điện quy ước đi ra từ cực dương và trở về cực âm. Mũi tên ở cạnh trên hướng sang phải nên dòng điện ra khỏi hộp ở bên trái. Đó là phía cực dương.', 'Outside the cell the conventional current leaves the positive pole and returns to the negative pole. The top arrow points right, so the current leaves the box on the left. That is the positive side.', figBox),
      // q11 · nhận biết kí hiệu · 2 pin, 3 đèn, 1 công tắc
      q('q11', 'explain', 'p8-circuits', 'Muốn lắp đúng mạch trong sơ đồ, ngoài dây nối con cần lấy những gì?', 'Besides connecting wires, what do you need to build exactly the circuit in the diagram?', [
        o('4 pin, 3 bóng đèn, 1 công tắc', '4 cells, 3 lamps, 1 switch', 'Con đang đếm từng vạch. Mỗi viên pin vẽ bằng mấy vạch?', 'This counts every single line. How many lines make the symbol of one cell?'),   // lỗi: mỗi vạch là một pin
        o('3 pin, 2 bóng đèn, 1 công tắc', '3 cells, 2 lamps, 1 switch', 'Hai loại kí hiệu bị đổi cho nhau. Con nhớ lại kí hiệu nào là vòng tròn có dấu nhân.', 'Two kinds of symbols are swapped. Which part is drawn as a circle with a cross?'),   // lỗi: nhầm kí hiệu pin và đèn
        o('2 pin, 3 bóng đèn, 1 công tắc', '2 cells, 3 lamps, 1 switch', 'Mỗi cặp vạch dài ngắn là một pin, mỗi vòng tròn có dấu nhân là một bóng đèn.', 'Each pair of long and short lines is a cell, and each circle with a cross is a lamp.', true),
        o('2 pin, 3 ampe kế, 1 công tắc', '2 cells, 3 ammeters, 1 switch', 'Ampe kế cũng vẽ bằng vòng tròn, nhưng bên trong ghi chữ gì? Con nhìn kĩ phần bên trong vòng tròn.', 'An ammeter is also a circle, but what is written inside it? Look closely inside the circles.')   // lỗi: nhầm đèn với ampe kế
      ], 'Trong sơ đồ có hai cặp vạch dài ngắn là 2 pin, ba vòng tròn có dấu nhân là 3 bóng đèn và một công tắc đang mở.', 'The diagram has two pairs of long and short lines for 2 cells, three circles with a cross for 3 lamps, and one open switch.', figParts),
      // q12 · nếu… thì… · lúc đầu I: trái→phải, e: phải→trái; đảo pin: I phải→trái, e trái→phải
      q('q12', 'what-if', 'p8-circuits', 'Trong một mạch kín có đèn sợi đốt, dòng điện quy ước đi qua dây tóc từ trái sang phải. Thầy cô đảo hai cực của pin. Lúc này các electron trong dây tóc dịch chuyển thế nào?', 'In a closed circuit with a filament lamp, the conventional current passes through the filament from left to right. A teacher swaps the poles of the cell. How do the electrons in the filament move now?', [
        o('Từ phải sang trái', 'From right to left', 'Đây là chiều của dòng điện quy ước sau khi đảo pin. Con còn một bước nữa: electron đi cùng chiều hay ngược chiều với nó?', 'That is the conventional current after the swap. One more step: do electrons move with it or against it?'),   // lỗi: electron đi cùng chiều dòng điện
        o('Từ trái sang phải', 'From left to right', 'Dòng điện đã đổi sang chiều phải – trái, còn electron luôn đi ngược chiều dòng điện.', 'The current now goes from right to left, and electrons always move against it.', true),
        o('Đứng yên, vì mạch đã hở', 'They stop, as the circuit is open', 'Đảo pin có làm đứt chỗ nào trên vòng dây không? Con lần lại đường dẫn.', 'Does swapping the poles break the loop anywhere? Trace the path again.'),   // lỗi: đảo pin làm hở mạch
        o('Tản ra cả hai phía như nhau', 'They spread out both ways equally', 'Khi có dòng điện, các hạt mang điện dịch chuyển có hướng. Con tìm hướng của dòng điện trước, rồi tới electron.', 'When there is a current, charged particles move in one direction. Find the current direction first, then the electrons.')   // lỗi: không hiểu "có hướng"
      ], 'Đảo pin thì dòng điện quy ước đổi chiều, đi từ phải sang trái. Electron mang điện âm nên dịch chuyển ngược lại, từ trái sang phải. Đèn sợi đốt vẫn sáng.', 'Swapping the poles reverses the conventional current, so it goes from right to left. Electrons are negative and move the opposite way, from left to right. The filament lamp stays lit.')
    ] },
    { title: { vi: 'Phần 3 · Tác dụng của dòng điện (Bài 23)', en: 'Part 3 · Effects of electric current (Lesson 23)' }, items: [
      // q13 · nhận biết hai tác dụng cùng lúc
      q('q13', 'real-world', 'p8-current-effects', 'Lò nướng bánh mì đang chạy: các dây bên trong đỏ rực lên và bánh vàng dần. Hai điều này cho thấy những tác dụng nào của dòng điện?', 'A toaster is working: the wires inside glow red and the bread turns golden. Which effects of electric current do these two things show?', [
        o('Tác dụng hoá học và tác dụng nhiệt', 'Chemical effect and heating effect', 'Bánh đổi màu là do nóng, không phải do dòng điện chạy qua một dung dịch. Con xét chính những sợi dây có dòng điện.', 'The bread changes because it is hot, not because current flows through a solution. Look at the wires that carry the current.'),   // lỗi: bánh đổi màu là tác dụng hoá học của dòng điện
        o('Tác dụng sinh lí và tác dụng nhiệt', 'Physiological effect and heating effect', 'Tác dụng sinh lí là khi dòng điện chạy qua cơ thể sống. Ở đây có dòng điện nào qua cơ thể không?', 'The physiological effect is when current passes through a living body. Does that happen here?'),   // lỗi: thấy nóng tay là tác dụng sinh lí
        o('Chỉ có tác dụng phát sáng', 'The lighting effect and nothing else', 'Dây đỏ rực đúng là có phát sáng, nhưng nhờ đâu mà bánh chín vàng? Con tìm thêm một tác dụng nữa.', 'The glowing wires do give light, but what toasts the bread? Look for one more effect.'),   // lỗi: mỗi thiết bị chỉ có một tác dụng
        o('Tác dụng nhiệt và tác dụng phát sáng', 'Heating effect and lighting effect', 'Dây nóng lên làm chín bánh, đồng thời phát ra ánh sáng đỏ.', 'The wires heat up and toast the bread, and they also give off red light.', true)
      ], 'Dòng điện làm dây nóng lên là tác dụng nhiệt, dây đỏ rực là tác dụng phát sáng. Một thiết bị có thể có nhiều tác dụng cùng lúc. Lò đang cắm điện và rất nóng nên con để người lớn dùng.', 'The wires getting hot is the heating effect; their red glow is the lighting effect. One device can show several effects at once. A toaster is hot and on mains power, so leave it to an adult.'),
      // q14 · nối bài · vạch ngắn dày = cực âm ở phía Y
      q('q14', 'connect', 'p8-current-effects', 'Ở xưởng, người thợ muốn phủ một lớp đồng lên chiếc huy chương. Một chỗ treo huy chương, chỗ kia treo thỏi than. Theo sơ đồ, phải treo huy chương ở đâu?', 'In a workshop, a worker wants to coat a medal with copper. The medal hangs at one place and a carbon rod at the other. According to the diagram, where should the medal go?', [
        o('Ở X, vì X nối với cực âm', 'At X, since X is joined to the negative pole', 'Muốn mạ thì cần đúng cực ấy, nhưng con xem lại kí hiệu pin: vạch dài mảnh là cực nào?', 'Plating does need that pole, but check the cell symbol again: which pole is the long thin line?'),   // lỗi: đọc ngược kí hiệu pin
        o('Ở X, vì X nối với cực dương', 'At X, since X is joined to the positive pole', 'Con đọc kí hiệu pin đúng rồi. Giờ nhớ lại đồng tách ra và bám vào cực nào.', 'The cell symbol is read correctly. Now recall at which pole the copper settles.'),   // lỗi: vật cần mạ nối cực dương
        o('Ở Y, vì Y nối với cực âm', 'At Y, since Y is joined to the negative pole', 'Vạch ngắn dày là cực âm, nơi đồng tách ra bám vào.', 'The short thick line is the negative pole, where copper settles.', true),
        o('Ở Y, vì Y nối với cực dương', 'At Y, since Y is joined to the positive pole', 'Con nhìn lại hai vạch của pin: vạch ngắn dày chỉ cực nào? Chỗ treo và lí do phải khớp nhau.', 'Look at the two lines of the cell again: which pole is the short thick one? The place and the reason must agree.')   // lỗi: đọc ngược kí hiệu và nhớ ngược cực mạ
      ], 'Khi mạ điện, vật cần mạ nối với cực âm. Trong kí hiệu pin, vạch ngắn dày là cực âm và nối với Y. Vậy treo huy chương ở Y. Việc này chỉ thợ và thầy cô được làm.', 'In electroplating, the object to be coated is joined to the negative pole. In the cell symbol the short thick line is negative, and it is joined to Y. So the medal goes at Y. Only trained workers and teachers do this.', figPlating),
      // q15 · an toàn
      q('q15', 'real-world', 'p8-current-effects', 'Con làm đổ xô nước trong bếp. Nước chảy tới sát một ổ cắm kéo dài đang có điện trên sàn. Con nên làm gì?', 'You knock over a bucket in the kitchen. The water runs right up to an extension socket on the floor that has power. What should you do?', [
        o('Tránh xa chỗ nước, gọi ngay người lớn', 'Keep away from the water and call an adult', 'Nước làm tăng nguy cơ bị điện giật, nên con không lại gần và để người lớn xử lí.', 'Water raises the risk of electric shock, so stay away and let an adult deal with it.', true),
        o('Lấy khăn khô thấm nước quanh ổ cắm', 'Soak up the water around it with a dry cloth', 'Làm vậy tay con ở ngay cạnh ổ điện, và khăn khô sẽ ướt ngay. Con nghĩ xem ai mới được xử lí điện lưới.', 'That puts your hands right beside the socket, and the cloth soon gets wet. Who is allowed to deal with mains power?'),   // lỗi: khăn khô thì an toàn
        o('Nhấc nhanh ổ cắm lên một chỗ khô ráo', 'Quickly lift the socket to a dry place', 'Chạm vào đồ đang có điện lúc xung quanh ướt là rất nguy hiểm, dù làm nhanh. Con chọn việc không phải chạm vào ổ cắm.', 'Touching a live device when things are wet is very dangerous, however quick you are. Choose something that needs no touching.'),   // lỗi: làm nhanh thì không sao
        o('Đi dép vào rồi tự rút phích cắm ra', 'Put on slippers and pull the plug yourself', 'Đi dép không bảo đảm an toàn. Việc cắm, rút điện 220 V dành cho người lớn.', 'Slippers do not make it safe. Plugging and unplugging 220 V is a job for adults.')   // lỗi: đi dép là an toàn
      ], 'Dòng điện chạy qua cơ thể gây co giật, nguy hiểm tới tính mạng, và chỗ ẩm ướt càng nguy hiểm. Con tránh xa và gọi ngay người lớn, không tự lau hay chạm vào ổ cắm.', 'Current through the body causes convulsions and can kill, and wet places are even more dangerous. Keep away and call an adult at once; do not wipe or touch the socket yourself.'),
      // q16 · đọc đồ thị · 36 − 24 = 12; nhiệt ở máy tính bảng là hao phí
      q('q16', 'compute', 'p8-current-effects', 'Đồ thị ghi nhiệt độ vỏ một máy tính bảng chạy pin khi xem phim (số giả sử). Sau 30 phút, vỏ máy nóng thêm bao nhiêu độ, và phần nhiệt ấy có ích hay hao phí?', 'The graph shows the case temperature of a battery-powered tablet playing a film (made-up data). By how much has the case warmed after 30 minutes, and is that heat useful or wasted?', [
        o('12 °C, là nhiệt có ích', '12 °C, useful heat', 'Phần đọc đồ thị đúng rồi. Con nghĩ xem máy tính bảng dùng để làm gì, có cần nóng lên không.', 'The graph is read correctly. What is a tablet for, and does it need to get hot?'),   // lỗi: mọi tác dụng nhiệt đều có ích
        o('36 °C, là nhiệt hao phí', '36 °C, wasted heat', 'Số này là nhiệt độ vỏ máy ở phút 30. Đề hỏi nóng thêm, nên con cần so với lúc đầu.', 'That is the temperature at 30 minutes. The question asks for the rise, so compare it with the start.'),   // lỗi: lấy nhiệt độ cuối làm độ tăng
        o('12 °C, là nhiệt hao phí', '12 °C, wasted heat', 'Lấy nhiệt độ ở phút 30 trừ nhiệt độ lúc đầu; máy tính bảng không cần nóng lên.', 'Take the starting temperature from the one at 30 minutes; a tablet does not need to get hot.', true),
        o('14 °C, là nhiệt hao phí', '14 °C, wasted heat', 'Số này tính tới điểm cuối của đồ thị. Con dóng lại từ mốc 30 phút.', 'This goes to the last point of the graph. Read up from the 30-minute mark.')   // lỗi: đọc ở phút 40
      ], 'Lúc đầu 24 °C, sau 30 phút là 36 °C, nên nóng thêm 36 − 24 = 12 (°C). Đó là tác dụng nhiệt của dòng điện. Máy tính bảng dùng để hiện hình, phát tiếng nên phần nhiệt này là hao phí.', 'It starts at 24 °C and reaches 36 °C after 30 minutes, a rise of 36 − 24 = 12 °C. This is the heating effect of the current. A tablet is for pictures and sound, so this heat is wasted.', figTablet)
    ] },
    { title: { vi: 'Phần 4 · Ampe kế, vôn kế và số đo (Bài 24–25)', en: 'Part 4 · Ammeters, voltmeters and readings (Lessons 24–25)' }, items: [
      // q17 · vận dụng · P ở phía cực dương
      q('q17', 'explain', 'p8-meters', 'Muốn đo hiệu điện thế giữa hai đầu bóng đèn trong hình, con nối hai chốt của vôn kế thế nào?', 'To measure the voltage across the lamp in the picture, how should the two terminals of the voltmeter be connected?', [
        o('Chốt (+) vào Q, chốt (−) vào P', 'The (+) terminal to Q, the (−) terminal to P', 'Chọn hai điểm thì đúng, nhưng con lần theo dây xem điểm nào ở phía cực dương của pin.', 'The two points are right, but trace the wire: which of them is on the positive side of the cell?'),   // lỗi: nối ngược chốt
        o('Chốt (+) vào P, chốt (−) vào Q', 'The (+) terminal to P, the (−) terminal to Q', 'P và Q là hai đầu đèn, và P ở phía cực dương của pin.', 'P and Q are the two ends of the lamp, and P is on the positive side of the cell.', true),
        o('Cả hai chốt cùng nối vào điểm P', 'Both of the terminals to point P', 'Hiệu điện thế là giữa hai đầu bóng đèn. Nối cùng một điểm thì vôn kế có nối với hai đầu ấy không?', 'The voltage is between the two ends of the lamp. Does joining both terminals to one point reach both ends?'),   // lỗi: không hiểu "giữa hai đầu"
        o('Tháo dây ở P rồi chèn vôn kế vào', 'Cut the wire at P and insert the voltmeter', 'Chèn vào vòng dây là cách mắc của ampe kế. Con nhớ lại vôn kế mắc nối tiếp hay song song với đèn.', 'Inserting a meter into the loop is how an ammeter is connected. Is a voltmeter in series or in parallel with the lamp?')   // lỗi: mắc vôn kế nối tiếp
      ], 'Vôn kế mắc song song với đèn nên hai chốt nối vào P và Q. Chốt (+) phải ở phía cực dương của pin. Lần từ cực dương theo dây thì gặp P trước, nên chốt (+) nối vào P.', 'A voltmeter is connected in parallel with the lamp, so its terminals go to P and Q. The (+) terminal must be on the side of the positive pole. Tracing from the positive pole we reach P first, so (+) goes to P.', figPQ),
      // q18 · tìm lỗi · nối ngược chốt
      q('q18', 'find-error', 'p8-meters', 'Nhóm Hạnh mắc ampe kế loại kim vào mạch pin rồi đóng công tắc. Đèn sáng, nhưng kim lại quay ngược sang bên trái vạch số 0. Nhóm đã mắc nhầm ở đâu?', 'Hanh’s group connects an ammeter with a needle in a battery circuit and closes the switch. The lamp lights, but the needle turns the wrong way, to the left of the zero mark. What is wrong?', [
        o('Mắc ampe kế nối tiếp với bóng đèn', 'The ammeter is in series with the lamp', 'Nối tiếp là cách mắc của ampe kế. Con tìm thứ quyết định chiều quay của kim.', 'Series is how an ammeter should be connected. Look for what decides which way the needle turns.'),   // lỗi: nhầm cách mắc đúng thành sai
        o('Chọn ampe kế có giới hạn đo quá lớn', 'The range of the ammeter is too large', 'Giới hạn đo quá lớn thì kim chỉ nhích rất ít, nhưng vẫn về bên phải. Con nghĩ tới chiều dòng điện đi vào ampe kế.', 'With too large a range the needle moves only a little, but still to the right. Think about which way current enters the meter.'),   // lỗi: lẫn giới hạn đo với chiều quay
        o('Dùng pin đã yếu nên dòng điện chạy lùi', 'The cell is weak, so the current runs backwards', 'Pin yếu làm dòng điện nhỏ đi, không làm dòng điện đổi chiều. Con xem lại hai chốt của ampe kế.', 'A weak cell makes the current smaller; it does not reverse it. Check the two terminals of the ammeter.'),   // lỗi: pin yếu thì dòng điện đổi chiều
        o('Nối ngược hai chốt (+) và (−) của ampe kế', 'The (+) and (−) terminals are swapped', 'Dòng điện phải đi vào chốt (+) và đi ra ở chốt (−).', 'Current must enter at the (+) terminal and leave at the (−) terminal.', true)
      ], 'Đèn sáng nên mạch kín. Kim quay ngược vì dòng điện đang đi vào chốt (−). Nhóm mở công tắc ngay, đổi lại hai dây ở ampe kế, nhờ thầy cô kiểm tra rồi mới đóng công tắc.', 'The lamp is lit, so the circuit is closed. The needle turns back because current is entering at (−). The group should open the switch at once, swap the two wires on the ammeter and have a teacher check before closing it again.'),
      // q19 · chọn cách mắc cho hai đồng hồ
      q('q19', 'explain', 'p8-meters', 'Có một ampe kế, một vôn kế và một mạch pin đang làm đèn sáng. Nhóm cần biết dòng điện qua đèn và hiệu điện thế giữa hai cực pin. Cách mắc nào đúng?', 'You have an ammeter, a voltmeter and a battery circuit with a lit lamp. The group needs the current through the lamp and the voltage between the poles of the battery. Which way of connecting is right?', [
        o('Ampe kế nối tiếp với đèn, vôn kế nối vào hai cực pin', 'Ammeter in series with the lamp, voltmeter across the battery poles', 'Dòng điện qua đèn phải đi qua ampe kế, còn vôn kế mắc song song với nguồn.', 'The current through the lamp must pass the ammeter, and the voltmeter is in parallel with the source.', true),
        o('Vôn kế nối tiếp với đèn, ampe kế nối vào hai cực pin', 'Voltmeter in series with the lamp, ammeter across the battery poles', 'Nối ampe kế thẳng vào hai cực pin rất nguy hiểm, vì gây đoản mạch. Con đổi lại vai của hai đồng hồ.', 'Joining an ammeter straight to the poles is dangerous: it makes a short circuit. Rethink the job of each meter.'),   // lỗi: đổi chỗ hai đồng hồ
        o('Cả ampe kế và vôn kế đều mắc nối tiếp với đèn', 'Both the ammeter and the voltmeter in series with the lamp', 'Ampe kế thì đúng, còn vôn kế chèn vào vòng dây sẽ làm đèn tắt. Con xem vôn kế phải nối với hai điểm nào.', 'The ammeter is fine, but a voltmeter inserted in the loop makes the lamp go out. Which two points should it join?'),   // lỗi: đồng hồ nào cũng nối tiếp
        o('Cả ampe kế và vôn kế đều nối vào hai cực pin', 'Both the ammeter and the voltmeter across the battery poles', 'Vôn kế thì được, nhưng ampe kế nối như vậy gây đoản mạch, dây nóng và đồng hồ hỏng. Con chọn chỗ khác cho ampe kế.', 'That is fine for the voltmeter, but an ammeter joined like this makes a short circuit and breaks. Choose another place for the ammeter.')   // lỗi: đồng hồ nào cũng nối vào hai cực
      ], 'Ampe kế đo dòng điện đi qua mình nên mắc nối tiếp với đèn. Vôn kế đo hiệu điện thế giữa hai điểm nên nối vào hai cực pin. Không bao giờ nối ampe kế thẳng vào hai cực pin.', 'An ammeter measures the current passing through it, so it goes in series with the lamp. A voltmeter measures the voltage between two points, so it joins the two poles. Never join an ammeter straight to the poles.'),
      // q20 · đọc đồ thị + đổi đơn vị · 200 mA = 0,2 A ↔ 3 V
      q('q20', 'compute', 'p8-meters', 'Đồ thị cho dòng điện qua một bóng đèn khi đổi hiệu điện thế giữa hai đầu đèn (số giả sử). Muốn dòng điện qua đèn là 200 mA thì hiệu điện thế phải bằng bao nhiêu?', 'The graph shows the current through a lamp at different voltages (made-up data). What voltage gives a current of 200 mA?', [
        o('0,2 V', '0.2 V', 'Đổi 200 mA ra số này thì đúng, nhưng đó là số ampe. Con dóng từ số ấy trên trục đứng sang đường cong rồi xuống trục ngang.', '200 mA does convert to this number, but it is in amperes. Go from it on the vertical axis across to the curve, then down to the horizontal axis.'),   // lỗi: gắn đơn vị V cho cường độ dòng điện
        o('2 V', '2 V', 'Con thử dóng từ 2 V lên đường cong xem dòng điện có tới 200 mA không.', 'Go up from 2 V to the curve. Does the current reach 200 mA there?'),   // lỗi: tìm số 2 trên trục ngang
        o('3 V', '3 V', 'Đổi 200 mA ra ampe rồi dóng sang đường cong, xuống trục ngang.', 'Change 200 mA to amperes, go across to the curve and then down.', true),
        o('Không có, vì 200 vượt quá trục đứng', 'None: 200 is off the vertical axis', 'Trục đứng ghi ampe, còn đề cho miliampe. Con đổi về cùng một đơn vị rồi tìm lại.', 'The vertical axis is in amperes, but the question gives milliamperes. Use the same unit and look again.')   // lỗi: không đổi đơn vị
      ], '200 mA = 200 : 1 000 = 0,2 A. Từ mức 0,2 A trên trục đứng dóng sang đường cong rồi xuống trục ngang, ta được 3 V.', '200 mA = 200 : 1 000 = 0.2 A. From 0.2 A on the vertical axis, go across to the curve and down to the horizontal axis: 3 V.', figCurve),
      // q21 · đổi đơn vị và so sánh · 1 550 mV = 1,55 V; 1,55 − 1,5 = 0,05 V = 50 mV
      q('q21', 'compute', 'p8-meters', 'Thầy cô dùng vôn kế đo hai viên pin mới (số giả sử): pin cúc áo được 1 550 mV, pin tiểu được 1,5 V. So sánh nào đúng?', 'A teacher measures two new cells with a voltmeter (made-up data): a button cell gives 1 550 mV and an AA cell gives 1.5 V. Which comparison is right?', [
        o('Hai pin bằng nhau', 'The two are equal', 'Con mới nhìn chữ số đầu. Con đổi 1 550 mV ra vôn, giữ đủ các chữ số rồi so lại.', 'This looks only at the first digits. Change 1 550 mV to volts, keep all the digits and compare again.'),   // lỗi: làm tròn mất phần lẻ
        o('Pin cúc áo lớn hơn 50 mV', 'The button cell is 50 mV higher', 'Đổi cùng đơn vị rồi mới trừ.', 'Use the same unit before subtracting.', true),
        o('Pin tiểu lớn hơn 50 mV', 'The AA cell is 50 mV higher', 'Độ chênh thì đúng, nhưng con so lại xem số nào lớn hơn khi cả hai cùng đơn vị.', 'The difference is right, but which value is larger once both are in the same unit?'),   // lỗi: so ngược
        o('Pin cúc áo lớn hơn 1 548,5 mV', 'The button cell is 1 548.5 mV higher', 'Phép trừ này lấy milivôn trừ vôn. Con đổi 1,5 V ra milivôn trước.', 'This takes volts away from millivolts. Change 1.5 V to millivolts first.')   // lỗi: trừ khi khác đơn vị
      ], '1 V = 1 000 mV nên 1,5 V = 1 500 mV. Pin cúc áo có 1 550 mV, lớn hơn 1 550 − 1 500 = 50 (mV), tức là 0,05 V.', '1 V = 1 000 mV, so 1.5 V = 1 500 mV. The button cell has 1 550 mV, which is 1 550 − 1 500 = 50 mV higher, or 0.05 V.'),
      // q22 · đọc bảng số ghi · cần đúng 5 V và dòng tối đa ≥ 0,6 A
      q('q22', 'real-world', 'p8-meters', 'Đèn học nhỏ cần nguồn 5 V và khi sáng bình thường thì dòng điện là 0,6 A. Bảng ghi đầu ra của ba củ sạc: hiệu điện thế và dòng điện lớn nhất cấp được (giả sử luôn đúng như số ghi). Người lớn nên chọn củ sạc nào?', 'A small desk lamp needs 5 V and takes 0.6 A when it shines normally. The table gives the output of three chargers: the voltage and the largest current they can supply (assume the labels are exact). Which charger should an adult choose?', [
        o('Củ sạc A', 'Charger A', 'Đúng 5 V, và mức lớn nhất 1 A đủ cho 0,6 A mà đèn cần.', 'It gives exactly 5 V, and its limit of 1 A covers the 0.6 A the lamp needs.', true),
        o('Củ sạc B', 'Charger B', 'Hiệu điện thế thì hợp. Con so tiếp dòng điện lớn nhất của củ này với dòng điện mà đèn cần.', 'The voltage fits. Now compare its largest current with the current the lamp needs.'),   // lỗi: chỉ xét hiệu điện thế
        o('Củ sạc C', 'Charger C', 'Số ampe lớn không bù được cho số vôn. Con xem hiệu điện thế ghi trên củ này có hợp với đèn không.', 'A large current rating does not make up for the voltage. Does the voltage on this charger suit the lamp?'),   // lỗi: chọn số lớn nhất
        o('A hay B đều được, vì cùng là 5 V', 'A or B, since both give 5 V', 'Cùng số vôn nhưng còn một số ghi nữa. Con kiểm cả số ampe của hai củ sạc.', 'The volts are the same, but there is a second number. Check the amperes of both chargers too.')   // lỗi: bỏ qua dòng điện tối đa
      ], 'Hiệu điện thế phải đúng 5 V nên loại C. Đèn cần 0,6 A; củ B chỉ cấp được tới 0,5 A nên không đủ, còn củ A cấp được tới 1 A. Củ sạc cắm vào ổ 220 V nên con để người lớn cắm, rút.', 'The voltage must be 5 V, so C is out. The lamp needs 0.6 A; B can give only up to 0.5 A, which is not enough, while A can give up to 1 A. Chargers plug into 220 V, so let an adult plug and unplug them.', figChargers)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 22, 24, 25 · 0,21 A = 210 mA; 48 V > 40 V
    { id: 'tl1', points: 1.5, review: 'p8-meters',
      prompt: { vi: '**Bài 1** (1,5 điểm). Trong giờ thực hành có thầy cô, nhóm Sơn đo dòng điện qua một bóng đèn và hiệu điện thế giữa hai đầu đèn. Mạch có nguồn pin, công tắc đang đóng, bóng đèn, một ampe kế và một vôn kế.\na) Vẽ sơ đồ mạch điện ra giấy. Ghi rõ cực (+), (−) của nguồn và chốt (+), (−) của hai đồng hồ.\nb) Bảng là số đo với hai nguồn khác nhau (số giả sử). Đổi 0,21 A ra miliampe. Khi hiệu điện thế giữa hai đầu đèn tăng thì dòng điện và độ sáng của đèn thay đổi thế nào?\nc) Trong tủ còn một nguồn điện ghi 48 V. Sơn muốn dùng nguồn này cho đèn sáng hơn. Con khuyên Sơn thế nào, vì sao?',
        en: '**Problem 1** (1.5 points). In a lesson with their teacher, Son’s group measures the current through a lamp and the voltage across it. The circuit has a battery source, a closed switch, a lamp, an ammeter and a voltmeter.\na) Draw the circuit diagram on paper. Mark the (+) and (−) poles of the source and the (+) and (−) terminals of both meters.\nb) The table gives readings with two different sources (made-up data). Change 0.21 A to milliamperes. When the voltage across the lamp goes up, how do the current and the brightness change?\nc) There is also a 48 V supply in the cupboard. Son wants to use it to make the lamp brighter. What do you advise, and why?' },
      solution: { vi: '• a) Vẽ một vòng dây kín: cực (+) của nguồn → công tắc → ampe kế → bóng đèn → cực (−). Ampe kế nằm ngay trên vòng dây, nối tiếp với đèn (0,25 điểm)\n• Vôn kế nằm trên một nhánh riêng, hai đầu nối vào hai đầu bóng đèn, tức là song song với đèn (0,25 điểm)\n• Chốt (+) của cả hai đồng hồ đều quay về phía cực (+) của nguồn (0,25 điểm)\n• b) 0,21 A = 0,21 × 1 000 = **210 mA** (0,25 điểm)\n• Hiệu điện thế tăng từ 1,4 V lên 4,2 V thì dòng điện tăng từ 90 mA lên 210 mA, nên đèn sáng hơn (0,25 điểm)\n• c) Khuyên Sơn không dùng. Khi thực hành chỉ dùng nguồn dưới 40 V, mà 48 V > 40 V, có thể gây dòng điện nguy hiểm qua cơ thể. Sơn cần báo thầy cô cất nguồn đó đi (0,25 điểm)\n• Con đổi chỗ công tắc, ampe kế, đèn trên vòng dây thì sơ đồ vẫn đúng, miễn là hai đồng hồ mắc đúng cách, đúng chốt.\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc nối ngược chốt, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Draw one closed loop: (+) pole of the source → switch → ammeter → lamp → (−) pole. The ammeter sits in the loop itself, in series with the lamp (0.25 pts)\n• The voltmeter is on its own branch, joined to the two ends of the lamp, so it is in parallel with the lamp (0.25 pts)\n• The (+) terminals of both meters face the (+) pole of the source (0.25 pts)\n• b) 0.21 A = 0.21 × 1 000 = **210 mA** (0.25 pts)\n• When the voltage rises from 1.4 V to 4.2 V, the current rises from 90 mA to 210 mA, so the lamp is brighter (0.25 pts)\n• c) Tell Son not to use it. Experiments use only sources below 40 V, and 48 V > 40 V could drive a dangerous current through the body. Son should ask the teacher to put it away (0.25 pts)\n• The switch, ammeter and lamp may come in any order in the loop, as long as both meters are connected in the right way with the right terminals.\n• Mark yourself: all six ideas is **All right**; two to five ideas, or swapped terminals, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figWritten1 },
    // tl2 · Bài 20, 23 · bụi nhận 40 electron ⇒ −40, bị tấm (+) hút
    { id: 'tl2', points: 1.5, review: 'p8-charges',
      prompt: { vi: '**Bài 2** (1,5 điểm). Trong một kiểu máy lọc không khí, các hạt bụi được làm cho nhiễm điện rồi bay qua khoảng giữa hai tấm kim loại như hình. Giả sử một hạt bụi lúc đầu trung hoà, sau đó nhận thêm 40 electron.\na) Mỗi electron tính là −1. Tổng điện tích của hạt bụi là bao nhiêu? Số proton của hạt bụi có thay đổi không?\nb) Hạt bụi này bám vào tấm P hay tấm Q? Vì sao?\nc) Các hạt bụi đều nhiễm điện giống nhau. Vì sao chúng có xu hướng bay tản ra, không tụ thành cục?\nd) Máy chạy lâu thì vỏ ấm lên. Đó là tác dụng nào của dòng điện, có ích hay hao phí?\ne) Thấy tấm lọc nhiều bụi, em của Hiền định lấy khăn ướt lau ngay khi máy đang chạy. Hiền nên làm gì?',
        en: '**Problem 2** (1.5 points). In one kind of air cleaner, dust specks are given a charge and then fly between two metal plates, as shown. Suppose a speck is neutral at first and then gains 40 electrons.\na) Count each electron as −1. What is the total charge of the speck? Does its number of protons change?\nb) Does this speck stick to plate P or plate Q? Why?\nc) All the specks are charged in the same way. Why do they tend to spread out and not clump together?\nd) After running for a long time the case gets warm. Which effect of current is this, and is it useful or wasted here?\ne) Hien’s little brother sees the dusty plates and wants to wipe them with a wet cloth while the machine is running. What should Hien do?' },
      solution: { vi: '• a) Hạt bụi nhận thêm 40 electron nên tổng điện tích là **−40** (0,25 điểm)\n• Số proton không đổi, vì proton nằm trong hạt nhân, không chuyển sang vật khác (0,25 điểm)\n• b) Bám vào **tấm P**. Hạt bụi nhiễm điện âm, tấm P nhiễm điện dương; hai vật khác dấu hút nhau (0,25 điểm)\n• c) Các hạt bụi cùng nhiễm điện âm, mà cùng dấu thì đẩy nhau nên chúng tản ra (0,25 điểm)\n• d) Đó là tác dụng nhiệt. Máy cần lọc bụi, không cần nóng lên, nên phần nhiệt này là hao phí (0,25 điểm)\n• e) Ngăn em lại, không chạm vào máy đang cắm điện, nhất là với khăn ướt. Gọi người lớn tắt máy, rút điện rồi mới lau (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc chọn đúng tấm mà chưa nêu được lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) The speck gains 40 electrons, so its total charge is **−40** (0.25 pts)\n• The number of protons does not change, because protons stay in the nuclei and do not move to other objects (0.25 pts)\n• b) It sticks to **plate P**. The speck is negative and plate P is positive; opposite signs attract (0.25 pts)\n• c) The specks are all negative, and like signs repel, so they spread out (0.25 pts)\n• d) It is the heating effect. The machine should clean the air, not get hot, so this heat is wasted (0.25 pts)\n• e) Stop him: never touch a plugged-in machine, least of all with a wet cloth. Call an adult to switch it off and unplug it before it is cleaned (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right plate without a reason, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figWritten2 }
  ];

  KL.mockExams.register({
    id: 'khtn8-t1', course: 'khtn8', grade: 8, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Khoa học tự nhiên 8', en: 'January practice test · Grade 8 science' },
    scope: { vi: 'Chương V · Điện (Bài 20–25)', en: 'Chapter V · Electricity (Lessons 20–25)' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm về sự nhiễm điện, mạch điện, tác dụng của dòng điện, ampe kế và vôn kế, cùng 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions on static electricity, circuits, effects of current, ammeters and voltmeters, and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

/* Thi thử tháng 2 · Khoa học tự nhiên 8 (Kết nối tri thức): Chương VI Nhiệt (Bài 26–29).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8, bộ Kết nối tri thức với cuộc sống (chỉ đối chiếu phạm vi, thuật ngữ) và 4 bài p8-thermal-energy,
 * p8-heat-transfer, p8-thermal-expansion, p8-bath-mix của app. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp án.
 * 10 hình (khung rộng 400, chữ cỡ 20 trở lên): q01, q04, q07, q10, q14, q15, q16, q20, q22, tl2.
 * tests/exams-khtn8-t2.test.js tính lại mọi đáp số, phương án sai dạng số và đo lại các hình.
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


  /* ---------- q01: thời gian siro loang đều ---------- */
  var figSyrup = fig(196, table([14, 126, 386], 14, 42, [[['Cốc', 'Cup'], ['Thời gian loang đều', 'Time to spread evenly']], ['A', ['90 giây', '90 s']], ['B', ['40 giây', '40 s']], ['C', ['150 giây', '150 s']]]),
    'Bảng thời gian siro loang đều trong ba cốc: cốc A 90 giây, cốc B 40 giây, cốc C 150 giây.', 'A table of the time the syrup takes to spread evenly: cup A 90 s, cup B 40 s, cup C 150 s.');

  /* ---------- q04: năng lượng đã cấp và nhiệt độ ---------- */
  var figHeating = fig(238, table([14, 200, 386], 14, 42, [[['Năng lượng', 'Energy'], ['Nhiệt độ nước', 'Water temp.']], ['0 J', '22 °C'], ['10 500 J', '27 °C'], ['21 000 J', '32 °C'], ['29 400 J', '?']]),
    'Bảng năng lượng đã cấp và nhiệt độ nước. 0 J: 22 °C. 10 500 J: 27 °C. 21 000 J: 32 °C. 29 400 J: chưa ghi.', 'A table of the energy supplied and the water temperature. 0 J: 22 °C. 10 500 J: 27 °C. 21 000 J: 32 °C. 29 400 J: not filled in.');

  /* ---------- q07: hộp kín có hai ống, nến dưới ống A ---------- */
  var figBox = fig(284, path('M96,112 V62 M144,112 V62 M256,112 V62 M304,112 V62', 'tube', 'none', SOFT, 4) + path('M96,112 H60 V240 H340 V112 H304 M144,112 H256', 'box', 'none', SOFT, 4) +
    rect(110, 192, 20, 46, 'candle', '#fef3c7', '#b45309', 3) + path('M120,190 C108,178 116,168 120,156 C124,168 132,178 120,190 Z', 'flame', '#f97316', '#ea580c', 1) + label(164, 216, 'Nến', 'Candle', { anchor: 'start' }) +
    line(280, 40, 330, 22, { cls: 'incense', color: '#7c2d12', w: 5 }) + circle(280, 40, 5, 'ember', '#dc2626') + label(268, 26, 'Que hương', 'Incense stick', { anchor: 'end' }) +
    label(86, 82, 'Ống A', 'Tube A', { anchor: 'end' }) + label(314, 82, 'Ống B', 'Tube B', { anchor: 'start' }) + label(200, 262, 'Hộp kính kín', 'Closed glass box'),
    'Hộp kính kín có hai ống hở ở mặt trên. Một ngọn nến đang cháy đặt trong hộp, ngay dưới ống A. Đầu que hương đang cháy đặt ngay trên miệng ống B.',
    'A closed glass box with two open tubes on top. A burning candle stands inside, right under tube A. The glowing end of an incense stick is held just above the mouth of tube B.');

  /* ---------- q10: nước nguội trong hai cốc; 1 phút = 9 đơn vị, 1 °C = 2,8 đơn vị ---------- */
  var figCooling = (function () {
    var A = { x0: 62, y0: 216, ux: 9, uy: 2.8, xs: [0, 10, 20, 30], ys: [20, 40, 60, 80], yMin: 20, w: 312, h: 176 };
    function at(p) { return [A.x0 + p[0] * A.ux, A.y0 - (p[1] - 20) * A.uy]; }
    return fig(284, label(16, 22, 'Nhiệt độ nước (°C)', 'Water temperature (°C)', { anchor: 'start' }) + axes(A) +
      curve([[0, 80], [10, 71], [20, 64], [30, 58]].map(at), 'graph-m', BLUE) + curve([[0, 80], [10, 58], [20, 45], [30, 38]].map(at), 'graph-n', ORANGE) +
      label(350, 88, 'M', null, { size: 24, color: BLUE }) + label(350, 144, 'N', null, { size: 24, color: ORANGE }) + label(210, 264, 'Thời gian (phút)', 'Time (minutes)'),
      'Đồ thị nhiệt độ nước trong hai cốc, cùng bắt đầu từ 80 °C. Sau 30 phút, nước ở cốc M còn 58 °C, nước ở cốc N còn 38 °C.',
      'A graph of the water temperature in two cups, both starting at 80 °C. After 30 minutes the water in cup M is at 58 °C and in cup N at 38 °C.');
  })();

  /* ---------- q14: bình cầu nối ống nằm ngang có giọt nước màu ---------- */
  var figDrop = fig(214, circle(92, 104, 58, 'flask', '#e0f2fe', SOFT, 4) + rect(146, 94, 226, 20, 'tube', '#e0f2fe', 'none') + line(149, 94, 372, 94, { color: SOFT, w: 4, cap: 'butt' }) + line(149, 114, 372, 114, { color: SOFT, w: 4, cap: 'butt' }) +
    rect(236, 96, 26, 16, 'drop', '#e11d48', 'none', 7) + label(92, 104, 'Khí', 'Air') + label(92, 188, 'Bình cầu', 'Round flask') + label(249, 142, 'Giọt nước màu', 'Coloured drop', { color: '#be123c' }) + label(330, 68, 'Đầu hở', 'Open end'),
    'Bình cầu chứa khí nối với một ống nhỏ nằm ngang, đầu ống bên phải hở. Một giọt nước màu nằm ở giữa ống.',
    'A round flask of air joined to a thin level tube that is open at its right end. A coloured drop of water sits in the middle of the tube.');

  /* ---------- q15: hai bình nước 4 °C có ống nhỏ ---------- */
  var figFlasks = (function () {
    function one(x, no, to) {
      return path('M' + (x - 8) + ',30 V94 C' + (x - 60) + ',104 ' + (x - 60) + ',182 ' + (x - 26) + ',182 H' + (x + 26) + ' C' + (x + 60) + ',182 ' + (x + 60) + ',104 ' + (x + 8) + ',94 V30', 'glass', '#7dd3fc', SOFT, 4) +
        rect(x - 6, 26, 12, 36, 'empty', '#f8fafc') + line(x - 20, 62, x + 20, 62, { cls: 'mark', w: 3, color: RED }) + label(x, 144, '4 °C', null, { size: 22 }) + label(x, 208, 'Bình ' + no, 'Flask ' + no) + label(x, 238, 'đưa tới ' + to + ' °C', 'taken to ' + to + ' °C', { weight: 500 });
    }
    return fig(260, one(104, 1, 1) + one(296, 2, 9) + label(200, 62, 'Vạch đầu', 'Start mark', { color: RED }),
      'Hai bình giống nhau chứa đầy nước 4 °C, mỗi bình có một ống nhỏ phía trên, mực nước ở cùng một vạch. Bình 1 được đưa tới 1 °C, bình 2 được đưa tới 9 °C.',
      'Two identical flasks full of water at 4 °C, each with a thin tube on top and the water at the same mark. Flask 1 is taken to 1 °C and flask 2 to 9 °C.');
  })();

  /* ---------- q16: khe hở giữa hai nhịp cầu, 1 mm = 1,5 đơn vị ---------- */
  var figGap = (function () {
    function one(y, no, mm) {
      var g = mm * 1.5, l = 244 - g / 2, r = 244 + g / 2;
      return rect(104, y, l - 104, 34, 'deck', '#cbd5e1', INK) + rect(r, y, 384 - r, 34, 'deck', '#cbd5e1', INK) + line(l, y - 10, r, y - 10, { cls: 'gap', color: RED, w: 3 }) + line(l, y - 16, l, y - 4, { color: RED, w: 2 }) + line(r, y - 16, r, y - 4, { color: RED, w: 2 }) +
        label(244, y - 30, mm + ' mm', null, { color: RED }) + label(14, y + 17, 'Hình ' + no, 'Picture ' + no, { anchor: 'start' }) + line(134, y + 36, 134, y + 50, { w: 8, color: SOFT }) + line(354, y + 36, 354, y + 50, { w: 8, color: SOFT });
    }
    return fig(236, one(54, 1, 44) + one(168, 2, 18), 'Hai hình vẽ cùng một khe hở giữa hai nhịp cầu thép, đo vào hai ngày khác nhau. Hình 1: khe rộng 44 mm. Hình 2: khe rộng 18 mm.',
      'Two pictures of the same gap between two steel bridge spans, measured on two different days. Picture 1: the gap is 44 mm. Picture 2: the gap is 18 mm.');
  })();

  /* ---------- q20: trục nhiệt độ, 1 °C = 3,6 đơn vị ---------- */
  var figScale = (function () {
    var X = function (t) { return 24 + t * 3.6; }, s = line(X(0), 112, X(100), 112, { w: 4, color: SOFT });
    [[22, '#0284c7'], [36, '#7c3aed'], [92, RED]].forEach(function (p) { s += circle(X(p[0]), 112, 8, 'mark', p[1]); });
    s += label(X(22), 82, '22 °C', null, { color: '#0284c7' }) + label(X(22), 52, '14 L', null, { size: 22 }) + label(X(22), 24, 'Có sẵn', 'In the basin') + label(X(92), 82, '92 °C', null, { color: RED }) + label(X(92), 52, '? L', null, { size: 22 }) + label(X(88), 24, 'Rót thêm', 'Added') +
      label(X(36), 142, '36 °C', null, { color: '#7c3aed' }) + label(X(36), 170, 'Cần có', 'Wanted');
    return fig(196, s, 'Trục nhiệt độ. Nước có sẵn trong chậu: 14 L ở 22 °C. Nước nóng rót thêm: 92 °C, chưa biết bao nhiêu lít. Nhiệt độ cần có: 36 °C.',
      'A temperature line. Water already in the basin: 14 L at 22 °C. Hot water to add: 92 °C, number of litres unknown. Wanted temperature: 36 °C.');
  })();

  /* ---------- q22: bốn thẻ việc ---------- */
  var figSteps = fig(224, [['Rót nước nóng từ từ', 'Pour in hot water slowly'], ['Đo bằng nhiệt kế', 'Check with a thermometer'], ['Đổ nước lạnh vào chậu', 'Put cold water in the basin'], ['Khuấy thật đều', 'Stir well']].map(function (p, i) {
    var y = 14 + i * 50;
    return rect(14, y, 372, 44, 'step', '#fff', SOFT, 10) + circle(42, y + 22, 15, 'no', FILL, BLUE) + label(42, y + 22, String(i + 1), null, { color: BLUE }) + label(72, y + 22, p[0], p[1], { anchor: 'start' });
  }).join(''), 'Bốn thẻ việc. Thẻ 1: rót nước nóng từ từ. Thẻ 2: đo bằng nhiệt kế. Thẻ 3: đổ nước lạnh vào chậu. Thẻ 4: khuấy thật đều.',
    'Four step cards. Card 1: pour in hot water slowly. Card 2: check with a thermometer. Card 3: put cold water in the basin. Card 4: stir well.');

  /* ---------- tl2: băng kép trong bàn là lúc còn nguội ---------- */
  var figWritten2 = fig(246, rect(24, 92, 34, 64, 'clamp', '#94a3b8', INK, 4) + rect(58, 110, 230, 14, 'strip-x', '#fca5a5', INK) + rect(58, 124, 230, 14, 'strip-y', '#fde68a', INK) +
    path('M258,164 L270,139 L282,164 Z', 'contact', INK, INK, 2) + path('M270,164 V212 H244 M208,212 H40 V156', 'wire', 'none', INK, 3) +
    path('M244,212 L238,202 L230,222 L222,202 L214,222 L208,212', 'heater', 'none', RED, 4) + label(180, 90, 'Thanh X', 'Strip X') + label(180, 160, 'Thanh Y', 'Strip Y') + label(292, 164, 'Tiếp điểm', 'Contact', { anchor: 'start' }) +
    label(214, 188, 'Dây đốt', 'Heater', { color: RED }) + label(200, 30, 'Lúc bàn là còn nguội', 'While the iron is cool'),
    'Băng kép gắn chặt ở đầu trái, thanh X ở trên, thanh Y ở dưới. Lúc bàn là còn nguội, băng kép thẳng, đầu phải tựa lên tiếp điểm ở phía dưới, nối với dây đốt.',
    'A bimetallic strip fixed at its left end, strip X on top and strip Y below. While the iron is cool the strip is straight and its right end rests on a contact below it, which is joined to the heater.');

  var groups = [
    { title: { vi: 'Phần 1 · Năng lượng nhiệt và nội năng (Bài 26–27)', en: 'Part 1 · Thermal and internal energy (Lessons 26–27)' }, items: [
      // q01 · đọc bảng · loang càng lâu thì nước càng lạnh: C (150) < A (90) < B (40)
      q('q01', 'explain', 'p8-thermal-energy', 'Ba cốc có lượng nước bằng nhau nhưng nhiệt độ khác nhau. Nhỏ vào mỗi cốc một giọt siro đỏ như nhau rồi để yên (số giả sử). Xếp ba cốc theo nhiệt độ nước từ thấp đến cao thì được thứ tự nào?', 'Three cups hold equal amounts of water at different temperatures. One equal drop of red syrup goes into each, with no stirring (made-up data). Put the cups in order from the coolest water to the warmest.', [
        o('B, A, C', 'B, A, C', 'Thứ tự này đi từ thời gian ngắn đến dài. Siro loang nhanh cho biết phân tử nước chuyển động nhanh hay chậm?', 'This goes from the shortest time to the longest. What does fast spreading tell you about the water molecules?'),   // lỗi: loang lâu là nước nóng
        o('A, B, C', 'A, B, C', 'Đây mới là thứ tự tên cốc. Con dùng thời gian trong bảng để suy ra phân tử ở cốc nào chuyển động chậm nhất.', 'That is only the order of the names. Use the times to find the cup with the slowest molecules.'),   // lỗi: không dùng số liệu
        o('C, A, B', 'C, A, B', 'Loang càng lâu thì phân tử nước chuyển động càng chậm, tức là nước càng lạnh.', 'The longer the spreading takes, the slower the water molecules and the cooler the water.', true),
        o('Chưa biết, vì thiếu số đo nhiệt kế', 'Not known: no thermometer reading', 'Không cần biết bao nhiêu độ, chỉ cần xếp thứ tự. Con nghĩ xem thời gian loang liên quan thế nào tới nhiệt độ.', 'You only need the order, not the degrees. How is the spreading time linked to temperature?')   // lỗi: không suy luận từ dấu hiệu gián tiếp
      ], 'Nhiệt độ càng cao, các phân tử chuyển động càng nhanh nên siro loang càng nhanh. Cốc C lâu nhất (150 giây) nên lạnh nhất, cốc B nhanh nhất (40 giây) nên nóng nhất.', 'The higher the temperature, the faster the molecules move and the faster the syrup spreads. Cup C takes longest (150 s), so it is coolest; cup B is fastest (40 s), so it is warmest.', figSyrup),
      // q02 · phân biệt truyền nhiệt và thực hiện công
      q('q02', 'explain', 'p8-thermal-energy', 'Cả bốn vật dưới đây đều nóng lên nên nội năng tăng. Vật nào nóng lên nhờ nhận nhiệt truyền từ vật khác, không phải nhờ cọ xát?', 'All four things below get warmer, so their internal energy rises. Which one warms up because heat passes to it from something else, not because of rubbing?', [
        o('Chiếc đinh sắt đang được mài trên giấy nhám', 'An iron nail being sanded with sandpaper', 'Đinh và giấy nhám lúc đầu đều mát, vậy không có vật nóng nào truyền nhiệt sang. Con tìm vật được đặt cạnh một vật nóng hơn.', 'The nail and the sandpaper both start cool, so nothing hot passes heat on. Look for something next to a hotter thing.'),   // lỗi: cứ nóng lên là do truyền nhiệt
        o('Chiếc muôi ngâm trong nồi canh đang nóng', 'A ladle standing in a pot of hot soup', 'Canh nóng hơn muôi nên nhiệt truyền từ canh sang muôi.', 'The soup is hotter than the ladle, so heat passes from the soup to the ladle.', true),
        o('Má phanh đang bóp chặt vào vành xe đạp', 'A brake pad pressed on a turning bike rim', 'Vành xe quay, má phanh ép vào thì hai vật làm gì với nhau? Con xem vật nào nóng lên mà không có chuyển động cọ vào nhau.', 'When the pad presses on the turning rim, what do they do to each other? Look for a case with no such movement.'),   // lỗi: không nhận ra ma sát
        o('Sợi dây thừng tuột nhanh qua một thanh gỗ', 'A rope sliding quickly over a wooden bar', 'Dây trượt trên gỗ nên hai mặt chà vào nhau. Con tìm trường hợp chỉ có một vật nóng đặt cạnh vật mát.', 'The rope slides, so two surfaces rub. Look for a case where a hot thing simply touches a cooler one.')   // lỗi: không nhận ra ma sát
      ], 'Nội năng của vật tăng được bằng hai cách: truyền nhiệt hoặc thực hiện công, như cọ xát. Muôi nóng lên nhờ nhiệt truyền từ canh. Ba vật kia nóng lên do cọ xát.', 'The internal energy of an object can rise in two ways: by heat transfer or by doing work, such as rubbing. The ladle gets heat from the soup. The other three warm up by rubbing.'),
      // q03 · nếu… thì… · làm lạnh
      q('q03', 'what-if', 'p8-thermal-energy', 'Chai nước đậy kín ở 30 °C được cất vào ngăn mát. Hôm sau nước còn 6 °C, vẫn ở thể lỏng. Các phân tử nước và nội năng của nước đã thay đổi thế nào?', 'A closed bottle of water at 30 °C goes into the fridge. The next day the water is at 6 °C and still liquid. How have the water molecules and the internal energy changed?', [
        o('Phân tử chậm hơn, nội năng giảm', 'Slower molecules, less internal energy', 'Nước mất bớt nhiệt nên tổng động năng của các phân tử giảm.', 'The water loses heat, so the total kinetic energy of its molecules falls.', true),
        o('Phân tử nhỏ hơn, nội năng giảm', 'Smaller molecules, less internal energy', 'Phần nội năng thì đúng. Còn nhiệt độ thay đổi kích thước phân tử hay thay đổi cách chúng chuyển động?', 'The energy part is right. Does temperature change the size of molecules or the way they move?'),   // lỗi: phân tử co lại khi lạnh
        o('Phân tử chậm hơn, nội năng như cũ', 'Slower molecules, same internal energy', 'Phần chuyển động thì đúng. Con nhớ lại nội năng gồm những năng lượng nào của các phân tử.', 'The part about motion is right. Which energies of the molecules make up internal energy?'),   // lỗi: nội năng không đổi khi vẫn đủ nước
        o('Phân tử đứng yên, nội năng bằng 0', 'Still molecules, no internal energy', 'Lạnh tới đâu thì các phân tử vẫn không ngừng chuyển động. Con nghĩ lại: 6 °C làm chúng thay đổi thế nào so với 30 °C?', 'However cold the water is, its molecules never stop moving. How does their motion at 6 °C differ from 30 °C?')   // lỗi: lạnh thì phân tử dừng
      ], 'Nhiệt truyền từ nước sang không khí lạnh trong tủ. Nhiệt độ giảm thì các phân tử chuyển động chậm lại, động năng giảm nên nội năng giảm. Số phân tử không đổi vì chai đậy kín.', 'Heat passes from the water to the cold air in the fridge. At a lower temperature the molecules move more slowly, so their kinetic energy and the internal energy fall. Their number stays the same in a closed bottle.'),
      // q04 · đọc bảng, tính · 2 100 J cho mỗi 1 °C; 29 400 : 2 100 = 14; 22 + 14 = 36
      q('q04', 'compute', 'p8-thermal-energy', 'Dây đốt nối với joulemeter đun nóng một bình nước, nước được khuấy đều. Bảng ghi tổng năng lượng đã cấp từ đầu và nhiệt độ nước (số giả sử). Bỏ qua hao phí, ô có dấu hỏi là bao nhiêu?', 'A heating wire with a joulemeter warms a jar of water, which is stirred well. The table gives the total energy supplied since the start and the water temperature (made-up data). Ignoring losses, what goes in the box with the question mark?', [
        o('14 °C', '14 °C', 'Số này là độ tăng nhiệt độ. Bảng cần nhiệt độ của nước, mà nước lúc đầu không ở 0 °C.', 'That is the rise in temperature. The table needs the water temperature, and the water did not start at 0 °C.'),   // lỗi: lấy độ tăng làm nhiệt độ
        o('37 °C', '37 °C', 'Cách này cứ xuống một hàng là thêm 5 °C. Con so xem hàng cuối cấp thêm bao nhiêu jun, có bằng các hàng trước không.', 'This adds 5 °C for each row. How many more joules does the last row have? Is it the same step as before?'),   // lỗi: không để ý bước năng lượng khác
        o('46 °C', '46 °C', 'Số jun trong bảng tính từ đầu, không phải tính từ hàng ngay trên. Con lấy độ tăng cộng vào nhiệt độ nào?', 'The joules are counted from the start, not from the row above. To which temperature should the rise be added?'),   // lỗi: 32 + 14
        o('36 °C', '36 °C', 'Tìm số jun để nước nóng thêm 1 °C, rồi tính độ tăng từ lúc đầu.', 'Find the joules for each 1 °C, then work out the rise from the start.', true)
      ], 'Cứ 10 500 J thì nước nóng thêm 5 °C, tức là 2 100 J cho mỗi 1 °C. Với 29 400 J, nước nóng thêm 29 400 : 2 100 = 14 (°C). Vậy nhiệt độ là 22 + 14 = 36 (°C).', 'Every 10 500 J warms the water by 5 °C, so 1 °C takes 2 100 J. With 29 400 J the rise is 29 400 : 2 100 = 14 °C. The temperature is 22 + 14 = 36 °C.', figHeating),
      // q05 · tìm lỗi sai · °C không phải đơn vị năng lượng
      q('q05', 'find-error', 'p8-thermal-energy', 'Khang cắm nhiệt kế vào cốc nước rồi viết: “Năng lượng nhiệt của nước là 55 °C.” Câu của Khang sai ở đâu?', 'Khang puts a thermometer into a cup of water and writes: “The thermal energy of the water is 55 °C.” What is wrong with this sentence?', [
        o('Viết nhầm đơn vị, phải ghi là 55 J mới đúng', 'Only the unit is wrong; it should say 55 J', 'Đổi chữ °C thành J không biến số đo nhiệt độ thành năng lượng. Con nghĩ xem nhiệt kế đo đại lượng nào.', 'Changing °C to J does not turn a temperature into an energy. What quantity does a thermometer measure?'),   // lỗi: đổi °C sang J
        o('Nước trong cốc chỉ có nhiệt độ, không có năng lượng', 'Water in a cup has a temperature but no energy', 'Các phân tử nước luôn chuyển động, vậy chúng có năng lượng không? Con xem lại số 55 °C cho biết điều gì.', 'Water molecules are always moving, so do they have energy? Think about what 55 °C really tells you.'),   // lỗi: nước không có năng lượng nhiệt
        o('Số 55 °C là nhiệt độ, còn năng lượng đo bằng jun', '55 °C is a temperature; energy is measured in joules', 'Nhiệt kế đo nhiệt độ. Đó là đại lượng khác với năng lượng nhiệt.', 'A thermometer measures temperature, which is a different quantity from thermal energy.', true),
        o('Phải đo khi nước sôi thì mới có năng lượng nhiệt', 'Thermal energy exists only when the water boils', 'Nước mát hay nước đá cũng có các phân tử chuyển động. Con tìm chỗ nhầm giữa hai đại lượng trong câu viết.', 'Cool water and even ice have moving molecules. Look for two quantities that are mixed up in the sentence.')   // lỗi: chỉ vật rất nóng mới có năng lượng nhiệt
      ], 'Nhiệt độ và năng lượng nhiệt là hai đại lượng khác nhau. Nhiệt kế cho biết nhiệt độ, tính bằng °C. Năng lượng tính bằng jun (J) và còn tuỳ lượng nước.', 'Temperature and thermal energy are different quantities. A thermometer gives the temperature in °C. Energy is measured in joules (J) and also depends on the amount of water.'),
      // q06 · thiếu dữ kiện
      q('q06', 'connect', 'p8-thermal-energy', 'Hai bình nước vừa đun xong: bình P ở 45 °C, bình Q ở 38 °C. Yến nói bình P đã nhận nhiều năng lượng hơn. Bỏ qua hao phí, muốn biết Yến nói đúng không thì cần thêm dữ kiện nào?', 'Two jars of water have just been heated: P is at 45 °C and Q is at 38 °C. Yen says P took in more energy. Ignoring losses, what else must you know to check this?', [
        o('Chỉ cần biết lượng nước ở mỗi bình', 'Only the amount of water in each jar', 'Lượng nước thì cần, nhưng con chưa biết mỗi bình đã nóng thêm bao nhiêu độ. Con tìm thêm một dữ kiện nữa.', 'The amounts are needed, but you still cannot tell how many degrees each jar rose. Find one more fact.'),   // lỗi: quên nhiệt độ đầu
        o('Chỉ cần biết nhiệt độ lúc đầu mỗi bình', 'Only the starting temperature of each jar', 'Dữ kiện này cho độ tăng nhiệt độ. Nhưng 10 L nước và một cốc nước cùng nóng thêm 5 °C thì có cần năng lượng như nhau không?', 'This gives the rise in temperature. But do 10 L of water and one cup need the same energy to rise by 5 °C?'),   // lỗi: quên lượng nước
        o('Không cần gì thêm, vì 45 °C cao hơn 38 °C', 'Nothing more, as 45 °C is above 38 °C', 'Bình đang nóng hơn chưa chắc đã nhận nhiều năng lượng hơn. Con nghĩ tới một bình rất ít nước, lúc đầu đã ấm sẵn.', 'The hotter jar need not have taken in more energy. Imagine a jar with very little water that was warm to begin with.'),   // lỗi: nhiệt độ cao là nhận nhiều năng lượng
        o('Lượng nước và nhiệt độ lúc đầu mỗi bình', 'The amount and the starting temperature of each', 'Năng lượng cần để đun tuỳ vào lượng nước và số độ nóng thêm.', 'The energy needed depends on the amount of water and on how many degrees it rises.', true)
      ], 'Năng lượng nước nhận vào tuỳ thuộc hai thứ: lượng nước và độ tăng nhiệt độ. Muốn biết độ tăng thì phải có nhiệt độ lúc đầu. Thiếu một trong hai dữ kiện đều chưa kết luận được.', 'The energy water takes in depends on two things: the amount of water and the rise in temperature. To find the rise you need the starting temperature. Without both facts you cannot decide.')
    ] },
    { title: { vi: 'Phần 2 · Sự truyền nhiệt (Bài 28)', en: 'Part 2 · Heat transfer (Lesson 28)' }, items: [
      // q07 · đối lưu · khí nóng lên ống A, khí lạnh hơn (kèm khói) xuống ống B
      q('q07', 'explain', 'p8-heat-transfer', 'Thầy cô làm thí nghiệm như hình: nến cháy dưới ống A, que hương toả khói ngay trên miệng ống B. Khói hương đi thế nào?', 'A teacher sets up the experiment in the picture: a candle burns under tube A and an incense stick smokes just above tube B. Where does the smoke go?', [
        o('Xuống ống B, sang ngang rồi lên ống A', 'Down tube B, across, then up tube A', 'Khí nóng trên ngọn nến đi lên ống A, không khí mát hơn theo ống B vào thay và kéo khói theo.', 'Hot air above the candle rises up tube A, and cooler air comes in through tube B, taking the smoke with it.', true),
        o('Xuống ống A, sang ngang rồi lên ống B', 'Down tube A, across, then up tube B', 'Ngọn nến làm nóng không khí ở dưới ống nào? Con nghĩ xem phần khí nóng ấy đi lên hay đi xuống.', 'Under which tube does the candle heat the air? Does that hot air go up or down?'),   // lỗi: khí nóng đi xuống
        o('Bay thẳng lên, không vào ống nào cả', 'Straight up, into neither of the tubes', 'Khói thường bay lên, nhưng ở miệng ống B không khí đang chuyển động. Con lần theo dòng khí do ngọn nến tạo ra.', 'Smoke usually rises, but the air at the mouth of tube B is moving. Follow the flow that the candle causes.'),   // lỗi: bỏ qua dòng đối lưu
        o('Xuống ống B rồi nằm yên ở đáy hộp', 'Down tube B, then still at the bottom', 'Phần đầu hợp lí, nhưng ngọn nến vẫn cháy nên không khí trong hộp có đứng yên không? Con đi tiếp theo dòng khí.', 'The first part makes sense, but the candle keeps burning. Does the air in the box stand still? Keep following the flow.')   // lỗi: không thấy dòng thành vòng
      ], 'Không khí trên ngọn nến nóng lên, khối lượng riêng nhỏ hơn nên đi lên qua ống A. Không khí mát hơn đi xuống ống B vào thay chỗ, mang theo khói. Đó là đối lưu. Thí nghiệm có lửa chỉ để thầy cô làm.', 'Air above the candle gets hot and less dense, so it rises through tube A. Cooler air comes down tube B to take its place, carrying the smoke. This is convection. Only a teacher does experiments with a flame.', figBox),
      // q08 · chân không chỉ còn bức xạ nhiệt
      q('q08', 'explain', 'p8-heat-transfer', 'Một vệ tinh bay trong khoảng không gần như chân không. Máy móc bên trong nóng lên và nhiệt phải được thải ra ngoài không gian. Nhiệt rời vệ tinh bằng cách nào?', 'A satellite moves through space, where there is almost a vacuum. Its machines get hot, and the heat must go out into space. How does heat leave the satellite?', [
        o('Bằng đối lưu', 'By convection', 'Đối lưu cần dòng chất lỏng hoặc chất khí. Quanh vệ tinh có chất nào để tạo dòng không?', 'Convection needs a flow of liquid or gas. Is there any around the satellite?'),   // lỗi: tưởng có gió ngoài không gian
        o('Bằng dẫn nhiệt', 'By conduction', 'Dẫn nhiệt cần các hạt đứng cạnh nhau để va chạm. Con xem khoảng không quanh vệ tinh có đủ hạt không.', 'Conduction needs neighbouring particles that bump into each other. Are there enough of them around the satellite?'),   // lỗi: dẫn nhiệt qua chân không
        o('Bằng bức xạ nhiệt', 'By radiation', 'Tia nhiệt truyền được cả qua chân không.', 'Heat rays can travel even through a vacuum.', true),
        o('Không có cách nào', 'In no way at all', 'Nhiệt từ Mặt Trời vẫn tới được Trái Đất dù ở giữa là chân không. Con nhớ lại đó là cách truyền nào.', 'Heat from the Sun still reaches Earth across a vacuum. Which way of transfer is that?')   // lỗi: chân không chặn mọi cách truyền nhiệt
      ], 'Dẫn nhiệt và đối lưu đều cần có chất. Trong chân không chỉ còn bức xạ nhiệt, giống như nhiệt từ Mặt Trời truyền tới Trái Đất.', 'Conduction and convection both need matter. In a vacuum only radiation is left, just as heat from the Sun reaches Earth.'),
      // q09 · nước ấm ở trên, nước dẫn nhiệt kém
      q('q09', 'explain', 'p8-heat-transfer', 'Buổi chiều nắng, nước ở mặt ao ấm nhưng nước gần đáy vẫn mát. Giả sử không có gió và không có ai khuấy nước. Vì sao phần đáy lâu ấm?', 'On a sunny afternoon the water at the top of a pond is warm, but near the bottom it is still cool. Suppose there is no wind and nobody stirs the water. Why does the bottom take so long to warm up?', [
        o('Nước ấm chìm xuống, nhưng nguội ngay dưới đáy', 'Warm water sinks but cools at once at the bottom', 'Nước ấm có khối lượng riêng lớn hơn hay nhỏ hơn nước mát? Con dùng điều đó để biết nó đi lên hay đi xuống.', 'Is warm water denser or less dense than cool water? Use that to decide which way it moves.'),   // lỗi: nước ấm chìm
        o('Nước ấm ở lại phía trên, mà nước dẫn nhiệt kém', 'Warm water stays on top, and water conducts poorly', 'Không có dòng đối lưu xuống đáy, còn dẫn nhiệt qua nước thì rất chậm.', 'No convection goes down to the bottom, and conduction through water is very slow.', true),
        o('Nước dẫn nhiệt rất tốt nên nhiệt đi hết xuống đất', 'Water conducts so well that all heat goes into the soil', 'Nếu nước dẫn nhiệt rất tốt thì đáy ao phải ấm lên nhanh. Điều đó có khớp với đề không?', 'If water conducted that well, the bottom would warm up quickly. Does that fit the question?'),   // lỗi: nước dẫn nhiệt tốt
        o('Đáy ao tự toả ra hơi lạnh làm nước ở đó mát đi', 'The bottom gives out cold, which cools the water', 'Không có “hơi lạnh” tự truyền đi. Con xét xem nhiệt từ mặt ao có đường nào đi xuống không.', 'Cold is not something that flows out. Is there an easy way for heat to get down from the top?')   // lỗi: cái lạnh truyền đi
      ], 'Nước ấm có khối lượng riêng nhỏ hơn nên nằm lại ở trên, không có đối lưu đưa nhiệt xuống. Nước lại dẫn nhiệt kém nên nhiệt đi xuống đáy rất chậm.', 'Warm water is less dense, so it stays on top and no convection carries heat down. Water is also a poor conductor, so heat reaches the bottom very slowly.'),
      // q10 · đọc đồ thị · nguội chậm hơn = dẫn nhiệt kém hơn = cốc gỗ
      q('q10', 'explain', 'p8-heat-transfer', 'Hai cốc cùng cỡ, thành dày như nhau, có nắp như nhau: một cốc gỗ, một cốc nhôm. Rót vào hai cốc cùng lượng nước 80 °C rồi ghi nhiệt độ (số giả sử). Trong đồ thị, đường nào là của cốc gỗ?', 'Two cups have the same size, wall thickness and lid: one is wooden, one is aluminium. The same amount of water at 80 °C goes into each and the temperature is recorded (made-up data). Which curve belongs to the wooden cup?', [
        o('Đường M, vì nước nguội nhanh hơn', 'Curve M: its water cools faster', 'Con chọn một mốc thời gian rồi so nhiệt độ ở hai đường: đường nào tụt xuống nhiều hơn?', 'Pick one time and compare the two curves. Which one has dropped further?'),   // lỗi: đọc sai đồ thị
        o('Đường N, vì nước nguội nhanh hơn', 'Curve N: its water cools faster', 'Đọc đồ thị thì đúng, nhưng gỗ dẫn nhiệt tốt hay kém so với nhôm? Con nghĩ xem điều đó giữ nóng lâu hay chóng nguội.', 'The graph is read correctly, but is wood a better or poorer conductor than aluminium? What does that mean for keeping warm?'),   // lỗi: gỗ dẫn nhiệt tốt
        o('Đường N, vì nước nguội chậm hơn', 'Curve N: its water cools more slowly', 'Con xem lại đường này ở phút 30: nước còn nóng hơn hay nguội hơn đường kia?', 'Look at this curve at 30 minutes: is the water hotter or cooler than on the other one?'),   // lỗi: đọc sai đồ thị
        o('Đường M, vì nước nguội chậm hơn', 'Curve M: its water cools more slowly', 'Gỗ dẫn nhiệt kém nên nhiệt qua thành cốc ra ngoài chậm.', 'Wood conducts poorly, so heat passes slowly through the wall of the cup.', true)
      ], 'Sau 30 phút, nước ở đường M còn 58 °C, ở đường N chỉ còn 38 °C. Gỗ dẫn nhiệt kém hơn nhôm nên nước trong cốc gỗ nguội chậm hơn: đó là đường M.', 'After 30 minutes curve M is still at 58 °C while curve N is down to 38 °C. Wood is a poorer conductor than aluminium, so water in the wooden cup cools more slowly: that is curve M.', figCooling),
      // q11 · màu sáng phản xạ, màu sẫm hấp thụ
      q('q11', 'real-world', 'p8-heat-transfer', 'Xe chở kem cần thùng xe ít bị nắng làm nóng. Ngược lại, máy nước nóng năng lượng mặt trời cần ống hứng nắng nóng lên thật nhanh. Nên chọn màu thế nào?', 'An ice-cream van needs a body that sunlight hardly warms. A solar water heater, in contrast, needs pipes that heat up quickly in the sun. Which colours should be chosen?', [
        o('Thùng xe màu trắng, ống màu đen', 'A white van body and black pipes', 'Màu trắng phản xạ nhiều tia nhiệt, màu đen hấp thụ nhiều tia nhiệt.', 'White reflects much of the heat radiation, and black absorbs much of it.', true),
        o('Thùng xe màu đen, ống màu trắng', 'A black van body and white pipes', 'Con nhớ lại hôm nắng mặc áo sẫm màu hay sáng màu thì nóng hơn, rồi xem lại từng vật.', 'On a sunny day, which feels hotter, a dark shirt or a light one? Then check each object again.'),   // lỗi: ngược vai trò hai màu
        o('Thùng xe và ống đều nên màu trắng', 'White for both the van and the pipes', 'Màu này hợp với một trong hai vật. Vật còn lại cần hấp thụ tia nhiệt thì sao?', 'This suits one of the two. What about the one that needs to absorb heat rays?'),   // lỗi: màu trắng luôn tốt
        o('Thùng xe và ống đều nên màu đen', 'Black for both the van and the pipes', 'Hai vật có mục đích trái ngược nhau. Con xem vật nào cần tránh hấp thụ tia nhiệt.', 'The two have opposite purposes. Which one should avoid absorbing heat rays?')   // lỗi: màu đen luôn tốt
      ], 'Bề mặt sáng màu, nhẵn phản xạ nhiều tia nhiệt nên thùng xe ít nóng. Bề mặt sẫm màu hấp thụ nhiều tia nhiệt nên ống nước nóng lên nhanh.', 'Light, smooth surfaces reflect much heat radiation, so the van stays cooler. Dark surfaces absorb much of it, so the pipes heat up quickly.'),
      // q12 · sơ cứu bỏng đúng như bài học
      q('q12', 'real-world', 'p8-heat-transfer', 'Trong bếp, Phúc lỡ chạm ngón tay vào thành nồi đang nóng và thấy rát. Phúc nên làm gì trước tiên?', 'In the kitchen, Phuc touches the side of a hot pot by accident and the finger stings. What should Phuc do first?', [
        o('Chườm đá lạnh lên ngón tay thật lâu', 'Hold ice on the finger for a long time', 'Bài học dặn không chườm đá lên chỗ bỏng. Con nhớ lại nên dùng nước thế nào và cần báo cho ai.', 'The lesson says not to put ice on a burn. What kind of water should be used, and who should be told?'),   // lỗi: càng lạnh càng tốt
        o('Bôi kem đánh răng rồi băng kín lại', 'Put toothpaste on it and cover it up', 'Kem đánh răng không chữa được bỏng, còn có thể làm hại thêm. Con chọn cách làm mát chỗ bỏng đã học.', 'Toothpaste does not treat burns and may do harm. Choose the way of cooling a burn from the lesson.'),   // lỗi: mẹo dân gian
        o('Báo người lớn, xả nước mát khoảng 20 phút', 'Tell an adult; run cool water on it for about 20 minutes', 'Nước mát lấy bớt nhiệt khỏi da, còn người lớn xem chỗ bỏng có cần đi khám không.', 'Cool water takes heat away from the skin, and an adult can decide whether a doctor is needed.', true),
        o('Thổi vào ngón tay rồi giấu không kể ai', 'Blow on it and keep it a secret', 'Bị bỏng thì cần người lớn biết ngay. Con nghĩ tới việc làm mát chỗ bỏng đủ lâu.', 'An adult needs to know about a burn at once. Think also about cooling it for long enough.')   // lỗi: bỏng nhẹ thì không cần nói
      ], 'Khi bị bỏng: báo ngay người lớn và xả nước mát khoảng 20 phút. Không chườm đá, không bôi kem đánh răng hay nước mắm. Nồi nóng thì để người lớn nhấc.', 'For a burn: tell an adult at once and run cool water over it for about 20 minutes. No ice, no toothpaste, no fish sauce. Let an adult lift hot pots.')
    ] },
    { title: { vi: 'Phần 3 · Sự nở vì nhiệt (Bài 29)', en: 'Part 3 · Thermal expansion (Lesson 29)' }, items: [
      // q13 · tính · 5 · (25 : 10) = 12,5
      q('q13', 'compute', 'p8-thermal-expansion', 'Giả sử một ống thép dài 10 m, khi nóng thêm 40 °C thì dài thêm 5 mm. Một ống khác cùng loại thép dài 25 m, cũng nóng thêm 40 °C. Ống này dài thêm bao nhiêu?', 'Suppose a steel pipe 10 m long gets 5 mm longer when it warms by 40 °C. Another pipe of the same steel is 25 m long and also warms by 40 °C. How much longer does it get?', [
        o('5 mm', '5 mm', 'Hai ống nóng thêm như nhau, nhưng ống sau có nhiều mét thép hơn. Mỗi mét thép đều dài thêm một chút.', 'Both warm by the same amount, but the second pipe has more metres of steel. Every metre gets a little longer.'),   // lỗi: không phụ thuộc chiều dài
        o('12,5 mm', '12.5 mm', 'Chiều dài gấp 2,5 lần thì phần dài thêm cũng gấp 2,5 lần.', 'The pipe is 2.5 times as long, so the extra length is 2.5 times as much.', true),
        o('20 mm', '20 mm', 'Số này lấy 5 cộng với 15 m chênh nhau, tức là cộng milimét với mét. Con tính phần dài thêm của mỗi mét trước.', 'This adds the 15 m difference to 5, mixing metres with millimetres. First find the extra length of each metre.'),   // lỗi: cộng phần chênh thay vì nhân tỉ lệ
        o('2 mm', '2 mm', 'Ống dài hơn mà lại dài thêm ít hơn thì có hợp lí không? Con xem lại nên nhân hay chia.', 'Does it make sense for a longer pipe to gain less? Check whether to multiply or divide.')   // lỗi: 5 : 2,5
      ], 'Mỗi mét thép dài thêm 5 : 10 = 0,5 (mm). Ống 25 m dài thêm 25 × 0,5 = 12,5 (mm). Vì vậy đường ống dẫn nước nóng dài thường có đoạn uốn cong để có chỗ nở.', 'Each metre of steel gains 5 : 10 = 0.5 mm. A 25 m pipe gains 25 × 0.5 = 12.5 mm. That is why long hot-water pipes often have a bend that leaves room to expand.'),
      // q14 · khí nở rồi co lại
      q('q14', 'what-if', 'p8-thermal-expansion', 'Bình cầu mỏng chứa khí nối với ống nằm ngang, trong ống có một giọt nước màu. Thầy cô áp hai bàn tay ấm vào bình một lúc, rồi bỏ tay ra và chờ. Giọt nước màu di chuyển thế nào?', 'A thin round flask of air is joined to a level tube with a coloured drop of water in it. A teacher holds the flask in two warm hands for a while, then lets go and waits. How does the drop move?', [
        o('Đi về phía bình, sau đó đi ra xa bình', 'Towards the flask, then away from it', 'Khi được tay làm ấm, khí trong bình cần nhiều chỗ hơn hay ít chỗ hơn? Con xét từng giai đoạn.', 'When hands warm it, does the air need more room or less? Take the two stages one at a time.'),   // lỗi: khí nóng thì co
        o('Đi ra xa bình rồi nằm yên ở chỗ đó', 'Away from the flask, then it stays there', 'Giai đoạn đầu đúng rồi. Khi bỏ tay ra, khí trong bình nguội dần thì thể tích thay đổi thế nào?', 'The first stage is right. When the hands are gone and the air cools, what happens to its volume?'),   // lỗi: quên giai đoạn nguội
        o('Đứng yên, vì hai tay không bóp vào bình', 'It stays still, as nobody squeezes the flask', 'Không cần bóp. Bàn tay truyền gì sang khí trong bình, và chất khí nở nhiều hay ít?', 'No squeezing is needed. What do warm hands pass to the air, and does a gas expand much or little?'),   // lỗi: chỉ có lực mới đẩy được giọt nước
        o('Đi ra xa bình, sau đó đi về phía bình', 'Away from the flask, then back towards it', 'Khí ấm lên thì nở ra đẩy giọt nước đi, nguội lại thì co vào.', 'Warm air expands and pushes the drop away; when it cools it shrinks again.', true)
      ], 'Tay ấm truyền nhiệt cho khí trong bình. Khí nở ra, đẩy giọt nước ra xa. Khi bỏ tay, khí nguội đi và co lại nên giọt nước lùi về phía bình.', 'Warm hands pass heat to the air in the flask. The air expands and pushes the drop away. When the hands are gone, the air cools and shrinks, so the drop moves back.', figDrop),
      // q15 · nước đặc nhất ở 4 °C ⇒ cả hai mực đều dâng
      q('q15', 'what-if', 'p8-thermal-expansion', 'Hai bình giống nhau chứa đầy nước 4 °C tới cùng một vạch trên ống nhỏ. Đưa bình 1 tới 1 °C, bình 2 tới 9 °C, nước vẫn ở thể lỏng. Bỏ qua sự co, nở của vỏ bình. Mực nước trong hai ống thay đổi thế nào?', 'Two identical flasks are full of water at 4 °C up to the same mark in a thin tube. Flask 1 is taken to 1 °C and flask 2 to 9 °C; the water stays liquid. Ignore any change in the flasks themselves. What happens to the water levels?', [
        o('Bình 1 hạ xuống, bình 2 dâng lên', 'Flask 1 goes down, flask 2 goes up', 'Quy tắc “lạnh thì co” đúng với nhiều chất, nhưng nước dưới 4 °C thì khác. Con nhớ lại nước đặc nhất ở bao nhiêu độ.', '“Cold things shrink” is true for many substances, but water below 4 °C is different. At what temperature is water densest?'),   // lỗi: áp quy tắc chung cho nước dưới 4 °C
        o('Bình 1 dâng lên, bình 2 hạ xuống', 'Flask 1 goes up, flask 2 goes down', 'Bình 1 đúng rồi. Còn từ 4 °C trở lên, nước nóng dần thì nở ra hay co lại?', 'Flask 1 is right. Above 4 °C, does water expand or shrink as it warms?'),   // lỗi: tưởng nước luôn ngược quy tắc
        o('Cả hai bình cùng dâng lên', 'Both of them go up', 'Nước ở 4 °C chiếm ít chỗ nhất, lạnh hơn hay nóng hơn đều nở ra.', 'Water takes up the least room at 4 °C; it expands whether it gets colder or warmer.', true),
        o('Cả hai bình cùng hạ xuống', 'Both of them go down', 'Muốn mực nước hạ thì thể tích phải nhỏ đi. Ở 4 °C, thể tích của nước đang lớn nhất hay nhỏ nhất?', 'For the level to fall, the volume must shrink. At 4 °C is the volume of water at its largest or smallest?')   // lỗi: đặc nhất nghĩa là chiếm nhiều chỗ nhất
      ], 'Nước có khối lượng riêng lớn nhất ở 4 °C, nên cùng một lượng nước thì ở 4 °C thể tích nhỏ nhất. Đưa tới 1 °C hay 9 °C, thể tích đều tăng, mực nước ở cả hai ống đều dâng.', 'Water is densest at 4 °C, so a given amount of water has its smallest volume there. At 1 °C or at 9 °C the volume is larger, so the level rises in both tubes.', figFlasks),
      // q16 · khe hẹp = ngày nóng
      q('q16', 'real-world', 'p8-thermal-expansion', 'Hình vẽ cùng một khe hở giữa hai nhịp cầu thép, đo vào một ngày rét và một ngày nắng nóng (số giả sử). Hình nào đo vào ngày nóng, vì sao?', 'The pictures show the same gap between two steel bridge spans, measured on a cold day and on a hot day (made-up data). Which picture was taken on the hot day, and why?', [
        o('Hình 1, vì khe hở nở rộng ra', 'Picture 1, as the gap itself expands', 'Khe hở là khoảng trống, không phải thép. Con xem chính nhịp cầu thay đổi thế nào khi nóng lên.', 'The gap is empty space, not steel. What happens to the spans themselves when they warm up?'),   // lỗi: khe hở cũng nở ra
        o('Hình 2, vì nhịp cầu dài ra', 'Picture 2, as the spans get longer', 'Hai nhịp cầu nở dài về phía nhau nên khe hẹp lại.', 'The spans grow towards each other, so the gap gets narrower.', true),
        o('Hình 1, vì nhịp cầu ngắn lại', 'Picture 1, as the spans get shorter', 'Nhịp cầu ngắn lại thì khe đúng là rộng ra, nhưng thép ngắn lại khi nóng hay khi lạnh?', 'Shorter spans would widen the gap, but does steel get shorter when hot or when cold?'),   // lỗi: thép nóng thì co
        o('Hình 2, vì nhịp cầu ngắn lại', 'Picture 2, as the spans get shorter', 'Nếu nhịp cầu ngắn lại thì khe phải rộng ra hay hẹp đi? Con xem lại lí do cho khớp với hình.', 'If the spans got shorter, would the gap be wider or narrower? Make the reason fit the picture.')   // lỗi: lí do không khớp hiện tượng
      ], 'Trời nóng, thép nở ra nên các nhịp cầu dài thêm và khe hẹp lại, còn 18 mm. Trời rét, thép co lại nên khe rộng 44 mm. Người ta chừa khe để cầu có chỗ nở.', 'On a hot day steel expands, so the spans get longer and the gap narrows to 18 mm. On a cold day steel shrinks and the gap is 44 mm. The gap is left so the bridge has room to expand.', figGap),
      // q17 · mặt trong nở trước
      q('q17', 'real-world', 'p8-thermal-expansion', 'Người lớn rót nước vừa sôi vào một chiếc cốc thuỷ tinh dày, đang mát, thì cốc bị nứt. Vì sao?', 'An adult pours just-boiled water into a thick, cool glass and the glass cracks. Why?', [
        o('Mặt trong nở ra trước, mặt ngoài chưa kịp nở', 'The inside expands before the outside does', 'Mặt trong nóng ngay, còn nhiệt cần thời gian mới qua hết lớp thuỷ tinh dày.', 'The inside gets hot at once, while heat needs time to cross the thick glass.', true),
        o('Mặt ngoài nở ra trước, mặt trong chưa kịp nở', 'The outside expands before the inside does', 'Nước nóng chạm vào mặt nào của cốc trước? Con lần theo đường đi của nhiệt.', 'Which side does the hot water touch first? Follow the path of the heat.'),   // lỗi: đảo chiều truyền nhiệt
        o('Cả hai mặt nở như nhau nên cốc bị giãn quá', 'Both sides expand equally and stretch too much', 'Nếu mọi chỗ nở đều nhau thì cốc chỉ to lên một chút. Con nghĩ xem điều gì xảy ra khi các chỗ nở không đều.', 'If every part expanded equally, the glass would only get a little bigger. What if the parts expand unequally?'),   // lỗi: nứt vì nở nhiều
        o('Thuỷ tinh gặp nóng thì co lại và ép vào nước', 'Hot glass shrinks and presses on the water', 'Thuỷ tinh là chất rắn. Khi nóng lên, hầu hết chất rắn nở ra hay co lại?', 'Glass is a solid. When they warm up, do most solids expand or shrink?')   // lỗi: chất rắn co lại khi nóng
      ], 'Thuỷ tinh dẫn nhiệt kém nên mặt trong nóng và nở trước, mặt ngoài còn mát. Hai mặt nở không đều làm cốc nứt. Đừng đổ nước sôi vào đồ thuỷ tinh đang lạnh; việc rót nước sôi để người lớn làm.', 'Glass conducts heat poorly, so the inside gets hot and expands first while the outside is still cool. The uneven expansion cracks the glass. Never pour boiling water into cold glass, and leave boiling water to adults.')
    ] },
    { title: { vi: 'Phần 4 · Pha nước nóng với nước lạnh', en: 'Part 4 · Mixing hot and cold water' }, items: [
      // q18 · tính · (5·64 + 3·24)/8 = 49
      q('q18', 'compute', 'p8-bath-mix', 'Để giặt chăn, bố trộn 5 L nước 64 °C với 3 L nước 24 °C rồi khuấy đều. Bỏ qua hao phí, nước trong chậu có nhiệt độ bao nhiêu?', 'To wash a blanket, Dad mixes 5 L of water at 64 °C with 3 L at 24 °C and stirs well. Ignoring losses, what is the temperature of the water?', [
        o('44 °C', '44 °C', 'Trung bình cộng chỉ dùng khi hai lượng nước bằng nhau. Con xem lại số lít mỗi loại.', 'The plain average works only for equal amounts. Look at the number of litres of each.'),   // lỗi: (64 + 24) : 2
        o('40 °C', '40 °C', 'Số này là hai loại nước chênh nhau bao nhiêu độ. Con viết nhiệt toả ra bằng nhiệt thu vào.', 'That is how many degrees apart the two are. Write: heat given out equals heat taken in.'),   // lỗi: 64 − 24
        o('39 °C', '39 °C', 'Số lít bị ghép nhầm với nhiệt độ. Con kiểm lại 5 L đi với nhiệt độ nào.', 'The litres are paired with the wrong temperatures. Which temperature goes with the 5 L?'),   // lỗi: (3·64 + 5·24) : 8
        o('49 °C', '49 °C', 'Nước nóng nhiều hơn nên kết quả gần 64 °C hơn.', 'There is more hot water, so the result is nearer 64 °C.', true)
      ], 'Gọi t là nhiệt độ cân bằng: 5(64 − t) = 3(t − 24), nên 320 − 5t = 3t − 72, 8t = 392, t = 49 (°C). Thử lại: 5 × 15 = 75 và 3 × 25 = 75.', 'Let t be the final temperature: 5(64 − t) = 3(t − 24), so 320 − 5t = 3t − 72, 8t = 392 and t = 49 °C. Check: 5 × 15 = 75 and 3 × 25 = 75.'),
      // q19 · giữ tỉ lệ ⇒ nhiệt độ như cũ
      q('q19', 'what-if', 'p8-bath-mix', 'Mẹ pha 2 L nước nóng với 5 L nước mát thì được nước 35 °C. Lần sau, mẹ pha 4 L nước nóng ấy với 10 L nước mát ấy. Bỏ qua hao phí, nước lần sau bao nhiêu độ?', 'Mum mixes 2 L of hot water with 5 L of cool water and gets 35 °C. Next time she mixes 4 L of the same hot water with 10 L of the same cool water. Ignoring losses, how warm is it this time?', [
        o('Vẫn là 35 °C', 'Still 35 °C', 'Cả hai lượng nước cùng gấp đôi nên tỉ lệ pha không đổi.', 'Both amounts are doubled, so the ratio is the same.', true),
        o('Gấp đôi, là 70 °C', 'Double, so 70 °C', 'Lượng nước cộng hay nhân lên được, còn nhiệt độ thì không. Nước mát cũng tăng gấp đôi, con tính cả phần đó.', 'Amounts of water can be doubled, but temperature does not work that way. The cool water was doubled too.'),   // lỗi: nhiệt độ tỉ lệ với lượng nước
        o('Một nửa, là 17,5 °C', 'Half, so 17.5 °C', 'Nước mát nhiều lên, nhưng nước nóng cũng nhiều lên. Con so tỉ lệ hai loại nước ở hai lần pha.', 'There is more cool water, but more hot water as well. Compare the ratio in the two mixtures.'),   // lỗi: chỉ xét phần nước mát tăng
        o('Chưa biết, vì thiếu hai nhiệt độ đầu', 'Not known: the two starting temperatures are missing', 'Đề không cho hai nhiệt độ ấy, nhưng cho kết quả của lần đầu. Con thử tìm điểm giống nhau giữa hai lần pha.', 'They are not given, but you do know the first result. What do the two mixtures have in common?')   // lỗi: không thấy tỉ lệ đã đủ
      ], 'Trong phương trình 2(t₁ − t) = 5(t − t₂), nhân cả hai lượng nước với 2 được 4(t₁ − t) = 10(t − t₂). Hai phương trình có cùng nghiệm t, nên nhiệt độ vẫn là 35 °C.', 'In 2(t₁ − t) = 5(t − t₂), doubling both amounts gives 4(t₁ − t) = 10(t − t₂). Both equations have the same solution t, so it is still 35 °C.'),
      // q20 · m(92 − 36) = 14(36 − 22) ⇒ 56m = 196 ⇒ m = 3,5
      q('q20', 'compute', 'p8-bath-mix', 'Trong chậu có 14 L nước 22 °C. Người lớn rót thêm nước nóng 92 °C để được nước 36 °C như trong hình. Bỏ qua hao phí, cần rót thêm bao nhiêu lít?', 'A basin holds 14 L of water at 22 °C. An adult adds hot water at 92 °C to reach 36 °C, as on the line. Ignoring losses, how many litres must be added?', [
        o('17,5 L', '17.5 L', 'Số này là tổng lượng nước trong chậu sau khi pha. Đề chỉ hỏi phần rót thêm.', 'That is all the water in the basin afterwards. The question asks only for what is added.'),   // lỗi: trả lời tổng lượng nước
        o('56 L', '56 L', 'Rót nhiều như vậy thì nước phải gần 92 °C. Con xem lại mỗi lượng nước nhân với độ thay đổi nhiệt độ nào.', 'With that much hot water the result would be nearer 92 °C. Which temperature change goes with each amount?'),   // lỗi: ghép chéo m·14 = 14·56
        o('3,5 L', '3.5 L', 'Nước nóng hạ nhiều độ hơn nên chỉ cần ít nước.', 'The hot water drops by more degrees, so only a little is needed.', true),
        o('14 L', '14 L', 'Hai lượng bằng nhau thì nhiệt độ ở chính giữa 22 °C và 92 °C. Con nhìn trục xem 36 °C gần bên nào.', 'Equal amounts would give the midpoint of 22 °C and 92 °C. On the line, which end is 36 °C nearer?')   // lỗi: tưởng hai lượng nước bằng nhau
      ], 'Gọi m (L) là lượng nước nóng: m(92 − 36) = 14(36 − 22), nên 56m = 196 và m = 3,5 (L). Việc rót nước nóng để người lớn làm.', 'Let m (L) be the hot water: m(92 − 36) = 14(36 − 22), so 56m = 196 and m = 3.5 L. Pouring hot water is a job for adults.', figScale),
      // q21 · số đo cao hơn số tính lí tưởng ⇒ đo sai hoặc chưa khuấy đều
      q('q21', 'find-error', 'p8-bath-mix', 'Nhóm Trí tính theo công thức thì nước pha phải là 46 °C. Đo ngay trong chậu, nhiệt kế lại chỉ 48 °C. Chậu lúc đầu mát hơn nước. Cách giải thích nào hợp lí nhất?', 'By the formula, Tri’s mixture should be at 46 °C. Measured at once in the basin, the thermometer shows 48 °C. The basin was cooler than the water at first. Which explanation is the most reasonable?', [
        o('Hao phí nhiệt đã làm cho nước nóng thêm', 'Heat losses have made the water hotter', 'Hao phí là nước mất bớt nhiệt cho chậu và không khí. Mất nhiệt thì nước ấm lên hay mát đi?', 'Losses mean the water gives heat to the basin and the air. Does losing heat make water warmer or cooler?'),   // lỗi: hiểu ngược hao phí
        o('Chậu đã truyền thêm nhiệt sang cho nước', 'The basin has passed extra heat to the water', 'Nhiệt tự truyền từ vật nóng hơn sang vật mát hơn. Con đọc lại xem chậu lúc đầu thế nào so với nước.', 'Heat passes by itself from hotter to cooler things. How did the basin compare with the water at first?'),   // lỗi: ngược chiều truyền nhiệt
        o('Công thức luôn cho số thấp hơn số đo thật', 'The formula always gives less than the real value', 'Công thức bỏ qua hao phí. Con nghĩ xem vì thế số tính thường cao hơn hay thấp hơn nước thật.', 'The formula ignores losses. Does that usually make its value higher or lower than the real water?'),   // lỗi: nhớ ngược quan hệ số tính, số đo
        o('Nước chưa khuấy đều, hoặc nhóm đã đo sai', 'The water was not stirred, or a measurement is wrong', 'Nước thật thường mát hơn số tính, nên số đo cao hơn là dấu hiệu cần kiểm tra lại.', 'Real water is usually cooler than calculated, so a higher reading is a sign to check again.', true)
      ], 'Số tính bỏ qua hao phí nên nước thật thường mát hơn một chút. Đo được cao hơn thì có thể nhiệt kế đang ở chỗ nước nóng chưa khuấy đều, hoặc số lít, nhiệt độ ban đầu bị đo sai. Nhóm nên khuấy đều rồi đo lại.', 'The calculation ignores losses, so real water is usually a little cooler. A higher reading may mean the thermometer is in a hot spot that was not stirred, or that a volume or starting temperature was measured wrongly. Stir well and measure again.'),
      // q22 · thứ tự 3 → 1 → 4 → 2
      q('q22', 'real-world', 'p8-bath-mix', 'Người lớn pha nước ấm để tắm cho chú chó nhỏ. Xếp bốn việc trong hình theo thứ tự an toàn nhất.', 'An adult prepares warm water to wash a small dog. Put the four steps in the picture in the safest order.', [
        o('1 → 3 → 4 → 2', '1 → 3 → 4 → 2', 'Bắt đầu như vậy thì lúc đầu trong chậu chỉ có nước rất nóng. Con đổi lại việc đầu tiên.', 'Starting like this leaves only very hot water in the basin at first. Change the first step.'),   // lỗi: đổ nước nóng trước
        o('3 → 1 → 4 → 2', '3 → 1 → 4 → 2', 'Nước lạnh trước, nước nóng sau, khuấy cho đều rồi mới đo.', 'Cold water first, then hot, stir well and only then measure.', true),
        o('3 → 1 → 2 → 4', '3 → 1 → 2 → 4', 'Hai việc đầu đúng rồi. Nếu đo khi chưa khuấy thì số chỉ có đúng cho cả chậu không?', 'The first two steps are right. If you measure before stirring, is the reading true for the whole basin?'),   // lỗi: đo trước khi khuấy
        o('3 → 4 → 1 → 2', '3 → 4 → 1 → 2', 'Khuấy lúc mới có nước lạnh thì chưa có gì để trộn. Con xếp việc khuấy vào sau việc nào?', 'With only cold water in the basin there is nothing to mix yet. After which step should the stirring come?')   // lỗi: khuấy trước khi thêm nước nóng
      ], 'Đổ nước lạnh trước để trong chậu không lúc nào chỉ có nước rất nóng. Rót nước nóng từ từ, khuấy đều cho hết chỗ quá nóng rồi mới đo. Đo xong thấy vừa ấm mới cho chó vào tắm.', 'Cold water goes in first so that the basin never holds only very hot water. Add hot water slowly, stir to remove hot spots and then measure. Only when it is comfortably warm should the dog go in.', figSteps)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · m(90 − 42) = 12(42 − 26) ⇒ m = 4; (4 + 12)(42 − 39) = x(90 − 42) ⇒ x = 1
    { id: 'tl1', points: 1.5, review: 'p8-bath-mix',
      prompt: { vi: '**Bài 1** (1,5 điểm). Ở bếp ăn của trường, cô phụ bếp pha nước ấm 42 °C để rửa khay. Trong bồn có sẵn 12 L nước 26 °C, nước nóng ở 90 °C. Coi 1 L nước nặng 1 kg.\na) Bỏ qua hao phí, cần rót thêm bao nhiêu lít nước nóng?\nb) Trong lúc pha, nội năng của phần nước nóng và của phần nước 26 °C thay đổi thế nào?\nc) Rót đúng lượng ấy và khuấy đều, nhưng nhiệt kế chỉ 39 °C. Vì sao thấp hơn 42 °C?\nd) Cô muốn rót thêm nước nóng 90 °C để nước trong bồn từ 39 °C lên đúng 42 °C. Từ lúc này bỏ qua hao phí, cần thêm bao nhiêu lít?',
        en: '**Problem 1** (1.5 points). In the school kitchen, a cook mixes warm water at 42 °C to wash trays. The sink already holds 12 L of water at 26 °C, and the hot water is at 90 °C. Take 1 L of water as 1 kg.\na) Ignoring losses, how many litres of hot water are needed?\nb) While they mix, how does the internal energy of the hot water change, and that of the 26 °C water?\nc) Exactly that amount is added and stirred well, but the thermometer shows 39 °C. Why is it lower than 42 °C?\nd) The cook wants to add more hot water at 90 °C to bring the sink from 39 °C up to exactly 42 °C. Ignoring losses from now on, how many more litres are needed?' },
      solution: { vi: '• a) Gọi m (L) là lượng nước nóng. Nhiệt nước nóng toả ra bằng nhiệt nước lạnh thu vào: m(90 − 42) = 12(42 − 26) (0,25 điểm)\n• 48m = 192, nên m = **4 L** (0,25 điểm)\n• b) Nhiệt truyền từ nước nóng sang nước 26 °C: nội năng của phần nước nóng giảm, nội năng của phần nước 26 °C tăng (0,25 điểm)\n• c) Thành bồn và không khí lấy bớt một phần nhiệt, nên nước thật mát hơn số tính (0,25 điểm)\n• d) Trong bồn đang có 12 + 4 = 16 (L) nước 39 °C. Gọi x (L) là lượng nước nóng rót thêm: x(90 − 42) = 16(42 − 39) (0,25 điểm)\n• 48x = 48, nên x = **1 L**. Thực tế nên rót từng ít một, khuấy đều rồi đo lại (0,25 điểm)\n• An toàn: chỉ người lớn rót nước nóng, con đứng xa.\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc ở câu d quên cộng 4 L vừa rót, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) Let m (L) be the hot water. Heat given out by the hot water equals heat taken in by the cold water: m(90 − 42) = 12(42 − 26) (0.25 pts)\n• 48m = 192, so m = **4 L** (0.25 pts)\n• b) Heat passes from the hot water to the 26 °C water: the internal energy of the hot water falls and that of the 26 °C water rises (0.25 pts)\n• c) The sink and the air take some of the heat, so the real water is cooler than calculated (0.25 pts)\n• d) The sink now holds 12 + 4 = 16 L at 39 °C. Let x (L) be the extra hot water: x(90 − 42) = 16(42 − 39) (0.25 pts)\n• 48x = 48, so x = **1 L**. In practice, add a little at a time, stir well and measure again (0.25 pts)\n• Safety: only adults pour hot water; stand well back.\n• Mark yourself: all six ideas is **All right**; two to five ideas, or forgetting the 4 L already added in part d, is **Partly right**; one idea at most is **Not yet right**.' } },
    // tl2 · tiếp điểm ở dưới ⇒ ngắt khi cong lên ⇒ Y (ngoài) nở nhiều hơn
    { id: 'tl2', points: 1.5, review: 'p8-thermal-expansion',
      prompt: { vi: '**Bài 2** (1,5 điểm). Bàn là có một băng kép làm công tắc tự động, vẽ đơn giản như hình. Lúc bàn là còn nguội, băng kép thẳng và chạm tiếp điểm nên mạch kín. Khi bàn là đủ nóng, băng kép cong đi làm mạch hở, dây đốt ngừng nóng.\na) Muốn mạch hở thì đầu bên phải của băng kép phải cong lên hay cong xuống?\nb) Thanh X và thanh Y, thanh nào làm bằng kim loại nở vì nhiệt nhiều hơn? Giải thích.\nc) Khi bàn là nguội bớt, băng kép và mạch điện thay đổi thế nào?\nd) Lúc là áo, nhiệt truyền từ mặt bàn là sang vải chủ yếu bằng cách nào? Vì sao tay cầm làm bằng nhựa, không làm bằng kim loại?',
        en: '**Problem 2** (1.5 points). An iron has a bimetallic strip as an automatic switch, drawn simply in the picture. While the iron is cool, the strip is straight and touches the contact, so the circuit is closed. When the iron is hot enough, the strip bends and opens the circuit, and the heater stops.\na) To open the circuit, must the right end of the strip bend up or down?\nb) Strip X or strip Y: which one is made of the metal that expands more? Explain.\nc) When the iron cools a little, what happens to the strip and the circuit?\nd) While ironing a shirt, how does heat mainly pass from the hot plate to the cloth? Why is the handle plastic and not metal?' },
      solution: { vi: '• a) Phải cong **lên**, vì tiếp điểm nằm ở phía dưới, cong lên thì băng kép mới rời khỏi tiếp điểm (0,25 điểm)\n• b) **Thanh Y** nở nhiều hơn (0,25 điểm)\n• Khi cong lên, thanh Y nằm phía ngoài vòng cung nên dài hơn thanh X. Nóng lên như nhau mà dài hơn là nở nhiều hơn (0,25 điểm)\n• c) Nguội bớt thì thanh Y co lại nhiều hơn, băng kép thẳng trở lại và chạm tiếp điểm. Mạch kín, dây đốt lại nóng lên (0,25 điểm)\n• d) Chủ yếu bằng dẫn nhiệt, vì mặt bàn là ép sát vào vải (0,25 điểm)\n• Nhựa dẫn nhiệt kém hơn kim loại nhiều nên nhiệt truyền tới tay chậm, tay cầm đỡ nóng (0,25 điểm)\n• An toàn: bàn là rất nóng và cắm điện 220 V, chỉ người lớn được dùng và tháo lắp.\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc chọn đúng thanh mà chưa giải thích được, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) It must bend **up**: the contact is below the strip, so only bending up lifts the strip off it (0.25 pts)\n• b) **Strip Y** expands more (0.25 pts)\n• When the strip bends up, Y is on the outside of the curve, so it is longer than X. Warmed equally, the longer one has expanded more (0.25 pts)\n• c) As it cools, Y shrinks more, so the strip straightens and touches the contact again. The circuit is closed and the heater warms up again (0.25 pts)\n• d) Mainly by conduction, because the hot plate is pressed against the cloth (0.25 pts)\n• Plastic conducts heat much less well than metal, so heat reaches the hand slowly and the handle stays cooler (0.25 pts)\n• Safety: an iron is very hot and uses 220 V; only adults may use it or open it.\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right strip without a reason, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figWritten2 }
  ];

  KL.mockExams.register({
    id: 'khtn8-t2', course: 'khtn8', grade: 8, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Khoa học tự nhiên 8', en: 'February practice test · Grade 8 science' },
    scope: { vi: 'Chương VI · Nhiệt (Bài 26–29)', en: 'Chapter VI · Heat (Lessons 26–29)' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm về nội năng, sự truyền nhiệt, sự nở vì nhiệt và pha nước nóng với nước lạnh, cùng 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions on internal energy, heat transfer, thermal expansion and mixing hot and cold water, and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

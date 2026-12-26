/* Thi thử tháng 4 · Khoa học tự nhiên 6 (Kết nối tri thức): Chương VIII, Bài 43–45 (trọng lượng, lực hấp dẫn, lực ma sát, lực cản)
 * và Chương IX, Bài 46–49 (năng lượng, sự truyền năng lượng, các dạng năng lượng, chuyển hoá và hao phí).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc p6-weight-gravity, p6-friction-drag, p6-energy-forms, p6-energy-saving (phần chuyển hoá) trong lessons/.
 * Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử". Chú thích "lỗi" cạnh phương án sai là nhầm lẫn mà phương án ấy bắt được.
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q03, q05, q08, q11, q17, q20, tl1, tl2.
 * tests/exams-khtn6-t4.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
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

  /* ---------- q01: phiếu đo của Ngân ---------- */
  var figSheet = fig(252, table([14, 78, 210, 290, 386], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Đại lượng', 'Quantity'], ['Vật', 'Object'], ['Số đo', 'Value']],
    ['1', ['Khối lượng', 'Mass'], ['Bánh', 'Cake'], ['0,4 kg', '0.4 kg']], ['2', ['Trọng lượng', 'Weight'], ['Bánh', 'Cake'], '4 N'],
    ['3', ['Trọng lượng', 'Weight'], ['Mèo', 'Cat'], '3 kg'], ['4', ['Khối lượng', 'Mass'], ['Mèo', 'Cat'], '3 kg']
  ]), 'Phiếu đo của Ngân. Dòng 1: khối lượng hộp bánh 0,4 kg. Dòng 2: trọng lượng hộp bánh 4 N. Dòng 3: trọng lượng con mèo 3 kg. Dòng 4: khối lượng con mèo 3 kg.',
  'Ngan’s record sheet. Row 1: mass of a cake box 0.4 kg. Row 2: weight of the cake box 4 N. Row 3: weight of a cat 3 kg. Row 4: mass of the cat 3 kg.');

  /* ---------- q03: người ở phía dưới Trái Đất trong hình ---------- */
  var figEarth = (function () {
    var s = circle(200, 76, 64, '#93c5fd', BLUE, 'earth') + label(200, 76, 'Trái Đất', 'Earth');
    var P = function (r, t) { return [200 - 0.64 * r - 0.77 * t, 76 + 0.77 * r - 0.64 * t]; }, seg = function (a, b) { return line(a[0], a[1], b[0], b[1], INK, 4); }, h = P(108, 0);   // người đứng thẳng theo bán kính
    s += seg(P(66, 7), P(80, 0)) + seg(P(66, -7), P(80, 0)) + seg(P(80, 0), P(98, 0)) + seg(P(90, 11), P(90, -11)) + circle(h[0], h[1], 10, '#fde68a', INK, 'head');
    s += circle(200, 196, 13, '#fca5a5', RED, 'apple') + arrow(200, 180, 200, 148, GREEN, 'a1', 4) + arrow(200, 212, 200, 244, GREEN, 'a2', 4) + arrow(184, 196, 146, 196, GREEN, 'a3', 4) + arrow(216, 196, 254, 196, GREEN, 'a4', 4);
    s += label(220, 160, '1', '', { size: 22 }) + label(220, 236, '2', '', { size: 22 }) + label(132, 196, '3', '', { size: 22 }) + label(270, 196, '4', '', { size: 22 });
    return fig(258, s, 'Trái Đất hình tròn ở phía trên. Một người đứng trên mặt đất ở phía dưới hình tròn, cạnh đó là quả táo vừa rời tay. Bốn mũi tên từ quả táo: 1 hướng về phía Trái Đất, 2 hướng ra xa Trái Đất, 3 sang trái, 4 sang phải.',
      'The round Earth at the top. A person stands on the ground at the lower side of the circle, with an apple just let go beside. Four arrows from the apple: 1 towards the Earth, 2 away from the Earth, 3 to the left, 4 to the right.');
  })();

  /* ---------- q05: lực kế 0–5 N, 1 N = 34 đơn vị ---------- */
  var figMeter = (function () {
    var s = rect(130, 14, 96, 214, '#fff', INK, 'case', 12), i, Y = function (n) { return 34 + n * 34; };
    for (i = 0; i <= 10; i++) s += line(130, Y(i / 2), i % 2 ? 146 : 156, Y(i / 2), INK, 2, 'tick');
    for (i = 0; i <= 5; i++) s += label(112, Y(i), String(i), '', { weight: 500 });
    s += label(178, 34, 'N', '') + line(130, Y(3.5), 212, Y(3.5), RED, 4, 'needle') + line(178, 228, 178, 246, INK, 3);
    s += path('M132,246 H224 L234,300 H122 Z', '#fde68a', AMBER, 3, 'bag') + label(178, 274, 'Đường', 'Sugar');
    return fig(314, s, 'Lực kế có số từ 0 ở trên đến 5 ở dưới, đơn vị N, giữa hai số có một vạch nhỏ. Túi đường treo ở móc. Kim đỏ ở vạch nhỏ giữa số 3 và số 4.', 'A force meter marked from 0 at the top to 5 at the bottom, in N, with one small mark between numbers. A bag of sugar hangs on the hook. The red pointer is at the small mark between 3 and 4.');
  })();

  /* ---------- q08: lực kéo làm giày bắt đầu trượt, 1 N = 14 đơn vị ---------- */
  var figSoles = (function () {
    var Y = 206, s = label(14, 22, 'Lực kéo (N)', 'Pull (N)', { anchor: 'start' });
    [['A', 4], ['B', 11], ['C', 7], ['D', 9]].forEach(function (v, i) { var x = 44 + i * 86; s += rect(x, Y - v[1] * 14, 60, v[1] * 14, '#93c5fd', BLUE, 'bar') + label(x + 30, Y - v[1] * 14 - 14, String(v[1])) + label(x + 30, Y + 20, 'Đế ' + v[0], 'Sole ' + v[0]); });
    return fig(242, s + line(28, Y, 380, Y, INK, 3), 'Biểu đồ lực kéo cần để giày bắt đầu trượt trên gạch ướt. Đế A 4 N, đế B 11 N, đế C 7 N, đế D 9 N.', 'A chart of the pull needed for a shoe to start sliding on wet tiles. Sole A 4 N, sole B 11 N, sole C 7 N, sole D 9 N.');
  })();

  /* ---------- q11: lực cản của không khí theo tốc độ, 1 N = 5 đơn vị ---------- */
  var figWind = (function () {
    var Y = 196, s = label(14, 22, 'Lực cản (N)', 'Drag (N)', { anchor: 'start' });
    [[10, 3], [20, 12], [30, 27]].forEach(function (v, i) { var x = 60 + i * 108; s += rect(x, Y - v[1] * 5, 64, v[1] * 5, '#fca5a5', RED, 'bar') + label(x + 32, Y - v[1] * 5 - 14, String(v[1])) + label(x + 32, Y + 20, String(v[0])); });
    return fig(262, s + line(34, Y, 370, Y, INK, 3) + label(200, 244, 'Tốc độ (km/h)', 'Speed (km/h)'), 'Biểu đồ lực cản của không khí lên một người đạp xe. Đi 10 km/h: 3 N. Đi 20 km/h: 12 N. Đi 30 km/h: 27 N.', 'A chart of air drag on a cyclist. At 10 km/h: 3 N. At 20 km/h: 12 N. At 30 km/h: 27 N.');
  })();

  /* ---------- q17: vật và dạng năng lượng ---------- */
  var figForms = fig(276, table([14, 84, 236, 386], [16, 60, 104, 148, 204, 260], [
    [['Dòng', 'Row'], ['Vật', 'Object'], ['Năng lượng', 'Energy']],
    ['1', ['Ổ bánh mì', 'Loaf of bread'], ['Hoá năng', 'Chemical']], ['2', ['Xe đang chạy', 'Moving bus'], ['Động năng', 'Kinetic']],
    ['3', ['Màn hình', 'Phone screen', 'đang sáng', 'that is on'], ['Quang năng', 'Light']], ['4', ['Lò xo', 'Spring that', 'bị nén', 'is squeezed'], ['Nhiệt năng', 'Heat']]
  ]), 'Bảng của Giang. Dòng 1: ổ bánh mì, hoá năng. Dòng 2: xe đang chạy, động năng. Dòng 3: màn hình đang sáng, quang năng. Dòng 4: lò xo bị nén, nhiệt năng.',
  'Giang’s table. Row 1: loaf of bread, chemical energy. Row 2: moving bus, kinetic energy. Row 3: phone screen that is on, light energy. Row 4: squeezed spring, heat energy.');

  /* ---------- q20: xe trượt cỏ, 100 J = 34 đơn vị ---------- */
  var figSlide = (function () {
    var s = label(14, 26, 'Ở đỉnh dốc', 'At the top', { anchor: 'start' }) + rect(14, 44, 306, 44, '#bfdbfe', BLUE, 'top') + label(167, 66, 'Thế năng 900 J', 'Potential 900 J');
    s += label(14, 114, 'Ở chân dốc', 'At the bottom', { anchor: 'start' }) + rect(14, 132, 217.6, 44, '#bbf7d0', GREEN, 'kin') + label(122.8, 154, 'Động năng 640 J', 'Kinetic 640 J') + rect(231.6, 132, 88.4, 44, '#fed7aa', AMBER, 'heat') + label(275.8, 154, '?', '', { size: 24 }) + label(275.8, 194, 'Nhiệt', 'Heat');
    return fig(212, s, 'Hai thanh năng lượng dài bằng nhau. Ở đỉnh dốc: thế năng 900 J. Ở chân dốc: động năng 640 J và phần nhiệt ghi dấu hỏi.', 'Two energy bars of equal length. At the top: potential energy 900 J. At the bottom: kinetic energy 640 J and a heat part marked with a question mark.');
  })();

  /* ---------- tl1: thùng sách trên sàn ---------- */
  var figCrate = fig(180, rect(160, 50, 110, 90, '#fde68a', AMBER, 'box', 4) + label(215, 95, '12 kg', '', { size: 22 }) + line(20, 140, 380, 140, INK, 5) + arrow(60, 84, 158, 84, BLUE, 'push', 5) + label(100, 62, 'Lực đẩy', 'Push', { color: BLUE }) + label(200, 160, 'Sàn nhà', 'Floor'),
    'Thùng sách 12 kg đặt trên sàn nhà. Mũi tên lực đẩy ở bên trái thùng, nằm ngang, chỉ sang phải.', 'A 12 kg box of books on the floor. The arrow of the push is on the left of the box, horizontal, pointing right.');

  /* ---------- tl2: ấm điện, 100 kJ = 72 đơn vị ---------- */
  var figKettle = (function () {
    var s = label(20, 26, 'Điện năng vào ấm', 'Electrical energy in', { anchor: 'start' }) + rect(20, 44, 360, 44, '#fde68a', AMBER, 'in') + label(200, 66, '500 kJ', '');
    s += label(20, 114, 'Đi ra', 'Out', { anchor: 'start' }) + rect(20, 132, 306, 44, '#bfdbfe', BLUE, 'water') + label(173, 154, 'Nước nóng lên: 425 kJ', 'Heats water: 425 kJ') + rect(326, 132, 54, 44, '#fed7aa', RED, 'waste') + label(353, 154, '?', '', { size: 24 });
    return fig(194, s, 'Hai thanh năng lượng dài bằng nhau. Điện năng vào ấm: 500 kJ. Đi ra: phần làm nước nóng lên 425 kJ và một phần ghi dấu hỏi.', 'Two energy bars of equal length. Electrical energy in: 500 kJ. Out: 425 kJ that heats the water, and a part marked with a question mark.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Trọng lượng, lực hấp dẫn (Bài 43)', en: 'Part 1 · Weight and gravity (Lesson 43)' }, items: [
      q('q01', 'find-error', 'p6-weight-gravity', 2, 'Ngân ghi số đo của hộp bánh và con mèo vào phiếu. Dòng nào ghi chưa đúng?', 'Ngan writes down measurements of a cake box and a cat. Which row is not right?', [
        o('Dòng 3', 'Row 3', 'Trọng lượng là độ lớn của lực nên phải ghi bằng niutơn.', 'Weight is the size of a force, so it must be in newtons.'),
        o('Dòng 1', 'Row 1', 'Đo bằng cân thì được số này. Đơn vị đi với đại lượng có hợp không? Con xét tiếp dòng khác.', 'A balance gives this number. Does the unit fit the quantity? Check the other rows.'), // lỗi: nghĩ kg là của trọng lượng
        o('Dòng 2', 'Row 2', 'Đơn vị này là đơn vị của lực. Trọng lượng có phải là lực không? Con xét tiếp dòng khác.', 'This is a unit of force. Is weight a force? Check the other rows.'), // lỗi: không biết N là đơn vị trọng lượng
        o('Dòng 4', 'Row 4', 'Con mèo đứng lên cân thì cân chỉ bao nhiêu kilôgam? Con xét tiếp dòng khác.', 'How many kilograms would a balance show for the cat? Check the other rows.') // lỗi: lẫn hai đại lượng
      ], 'Khối lượng đo bằng cân, đơn vị kg. Trọng lượng đo bằng lực kế, đơn vị N. Con mèo 3 kg có trọng lượng gần 30 N.', 'Mass is measured with a balance, in kg. Weight is measured with a force meter, in N. A 3 kg cat has a weight of nearly 30 N.', figSheet),
      q('q02', 'explain', 'p6-weight-gravity', 0, 'Trên bàn có hai quả bưởi đặt cạnh nhau. Hai quả bưởi có hút nhau không?', 'Two pomelos lie side by side on a table. Do they attract each other?', [
        o('Có, nhưng lực hút quá yếu nên không nhận ra', 'Yes, but the pull is too weak to notice', 'Mọi vật có khối lượng đều hút nhau.', 'All objects with mass attract each other.'),
        o('Không, vì chỉ có Trái Đất mới hút được các vật', 'No, because only the Earth can pull on things', 'Mặt Trăng có hút nhà du hành không? Con nghĩ xem điều kiện để hai vật hút nhau là gì.', 'Does the Moon pull on an astronaut? What do two objects need to attract each other?'), // lỗi: chỉ Trái Đất hút
        o('Không, vì hai quả bưởi vẫn nằm yên trên bàn', 'No, because they just lie still on the table', 'Vật nằm yên vẫn có thể đang chịu lực. Con xét xem chúng có khối lượng không.', 'An object at rest can still have forces on it. Think about whether they have mass.'), // lỗi: không chuyển động là không có lực
        o('Có, vì quả bưởi nào cũng có chất sắt như nam châm', 'Yes, because pomelos contain iron like magnets', 'Đó là lực của nam châm. Lực hấp dẫn thì cần vật có điều gì?', 'That would be a magnetic force. What does an object need for gravity?') // lỗi: lẫn với lực từ
      ], 'Lực hấp dẫn là lực hút giữa mọi vật có khối lượng. Vật nhỏ thì hút rất yếu, còn Trái Đất rất lớn nên con thấy rõ lực hút của nó.', 'Gravity is the attraction between all objects with mass. Small objects pull very weakly, while the Earth is huge, so you clearly notice its pull.'),
      q('q03', 'what-if', 'p6-weight-gravity', 0, 'Trong hình, một người đứng ở phía dưới Trái Đất và buông quả táo ra. Quả táo sẽ rơi theo mũi tên nào?', 'In the picture, a person stands on the lower side of the Earth and lets go of an apple. Which arrow shows the way it falls?', [
        o('Mũi tên 1', 'Arrow 1', 'Trái Đất hút quả táo về phía nó, ở đâu cũng vậy.', 'The Earth pulls the apple towards itself, wherever you are.'),
        o('Mũi tên 2', 'Arrow 2', 'Hướng này rời xa Trái Đất. Vật nào đang hút quả táo?', 'This way leads away from the Earth. What is pulling the apple?'), // lỗi: "xuống" là xuống phía dưới trang giấy
        o('Mũi tên 3', 'Arrow 3', 'Hướng này song song với mặt đất chỗ người đứng. Con tìm hướng về phía vật đang hút táo.', 'This runs along the ground where the person stands. Look for the direction of whatever pulls the apple.'), // lỗi: chọn hướng ngang
        o('Mũi tên 4', 'Arrow 4', 'Phía ấy không có gì hút quả táo. Con hỏi: vật nào hút táo, và vật ấy ở đâu?', 'Nothing on that side pulls the apple. Ask: what pulls it, and where is that object?') // lỗi: chọn hướng ngang
      ], 'Với người ở đâu trên Trái Đất cũng vậy, “xuống dưới” là về phía mặt đất. Vì thế người ở phía bên kia Trái Đất không bị rơi ra ngoài.', 'Everywhere on Earth, “down” means towards the ground. That is why people on the other side do not fall off.', figEarth),
      q('q04', 'explain', 'p6-weight-gravity', 3, 'Bà đan hết cuộn len 300 g thành một chiếc khăn to. Treo chiếc khăn vào lực kế thì số chỉ thế nào so với lúc treo cuộn len?', 'Grandma knits a whole 300 g ball of wool into a big scarf. How does the reading for the scarf on a force meter compare with that for the ball of wool?', [
        o('Bằng nhau', 'The same', 'Lượng len không đổi nên Trái Đất vẫn hút như trước.', 'The amount of wool has not changed, so the Earth pulls just as before.'),
        o('Lớn hơn, vì khăn to hơn', 'Greater, as the scarf is bigger', 'Khăn rộng ra, nhưng bà có thêm len vào không?', 'The scarf is wider, but was any wool added?'), // lỗi: to hơn là nặng hơn
        o('Nhỏ hơn, vì khăn mỏng hơn', 'Smaller, as the scarf is thinner', 'Len dàn mỏng ra, nhưng có mất bớt len không?', 'The wool is spread thinner, but is any of it gone?'), // lỗi: mỏng là nhẹ
        o('Bằng không, vì khăn mềm', 'Zero, because the scarf is soft', 'Con cầm chiếc khăn lên tay có thấy nặng chút nào không?', 'If you hold the scarf, do you feel any weight at all?') // lỗi: vật mềm không bị hút
      ], 'Khối lượng phụ thuộc vào lượng chất, không phụ thuộc vật to hay nhỏ. Ở cùng một nơi, khối lượng không đổi thì trọng lượng không đổi.', 'Mass depends on how much matter there is, not on how large the object looks. In the same place, the same mass has the same weight.'),
      q('q05', 'compute', 'p6-weight-gravity', 1, 'Túi đường được treo vào lực kế như hình. Lấy số niutơn bằng 10 lần số kilôgam. Túi đường có khối lượng khoảng bao nhiêu?', 'A bag of sugar hangs on a force meter as shown. Take the number of newtons as 10 times the number of kilograms. What is its mass, roughly?', [
        o('350 g', '350 g', 'Kim chỉ 3,5 N, vậy khối lượng là 3,5 : 10 = 0,35 (kg).', 'The pointer shows 3.5 N, so the mass is 3.5 : 10 = 0.35 (kg).'),
        o('35 kg', '35 kg', 'Số này đã nhân với 10. Biết niutơn mà tìm kilôgam thì làm phép tính nào?', 'This multiplied by 10. To go from newtons to kilograms, which operation do you need?'), // lỗi: 3,5 × 10
        o('3,5 kg', '3.5 kg', 'Đây là số chỉ của lực kế. Con còn phải đổi từ niutơn sang kilôgam.', 'This is the reading of the meter. You still have to change newtons into kilograms.'), // lỗi: coi N là kg
        o('35 g', '35 g', 'Con đổi lại đơn vị: 0,35 kg bằng bao nhiêu gam?', 'Change the unit again: how many grams are 0.35 kg?') // lỗi: 1 kg = 100 g
      ], 'Kim ở giữa số 3 và số 4 nên lực kế chỉ 3,5 N. 3,5 : 10 = 0,35 (kg) = 350 (g).', 'The pointer is halfway between 3 and 4, so it shows 3.5 N. 3.5 : 10 = 0.35 (kg) = 350 (g).', figMeter),
      q('q06', 'compute', 'p6-weight-gravity', 1, 'Trên Mặt Trăng, vật 1 kg bị hút một lực khoảng 1,6 N. Một xe tự hành có khối lượng 120 kg. Trên Mặt Trăng, trọng lượng của xe khoảng bao nhiêu?', 'On the Moon, a 1 kg object is pulled with a force of about 1.6 N. A rover has a mass of 120 kg. About how much does it weigh on the Moon?', [
        o('192 N', '192 N', 'Mỗi kilôgam bị hút 1,6 N, có 120 kilôgam: 120 × 1,6.', 'Each kilogram is pulled with 1.6 N, and there are 120: 120 × 1.6.'),
        o('1 200 N', '1200 N', 'Số này là trọng lượng của xe khi ở Trái Đất. Đề hỏi ở nơi khác.', 'This is its weight on the Earth. The question asks about another place.'), // lỗi: nhân 10
        o('120 N', '120 N', 'Số này lấy luôn số kilôgam. Con đọc lại 1 kg ở đó bị hút bao nhiêu niutơn.', 'This just copies the kilograms. How many newtons pull on 1 kg there?'), // lỗi: coi kg là N
        o('75 N', '75 N', 'Số này lấy 120 chia 1,6. Một kilôgam là 1,6 N thì 120 kilôgam phải làm phép tính nào?', 'This divides 120 by 1.6. If one kilogram is 1.6 N, which operation gives 120 kilograms?') // lỗi: chia thay vì nhân
      ], '120 × 1,6 = 192 (N). Khối lượng xe vẫn là 120 kg, chỉ lực hút lên xe là yếu hơn ở Trái Đất.', '120 × 1.6 = 192 (N). The rover’s mass is still 120 kg; only the pull on it is weaker than on the Earth.'),
      q('q07', 'real-world', 'p6-weight-gravity', 2, 'Một chiếc kệ chỉ chịu được lực ép tối đa 80 N. Mỗi chai dầu ăn có khối lượng 1,5 kg. Lấy số niutơn bằng 10 lần số kilôgam. Kệ để được nhiều nhất bao nhiêu chai?', 'A shelf can take a push of 80 N at most. Each bottle of cooking oil has a mass of 1.5 kg. Take newtons as 10 times kilograms. How many bottles can it hold at most?', [
        o('5 chai', '5 bottles', 'Mỗi chai nặng 15 N. Năm chai là 75 N, vẫn chưa quá 80 N.', 'Each bottle weighs 15 N. Five make 75 N, still under 80 N.'),
        o('6 chai', '6 bottles', 'Con thử nhân lại: 6 chai ép lên kệ bao nhiêu niutơn? Có quá 80 N không?', 'Multiply to check: how many newtons do 6 bottles press with? Is it over 80 N?'), // lỗi: làm tròn lên
        o('8 chai', '8 bottles', 'Số này coi mỗi chai là 1 kg. Con đọc lại khối lượng một chai.', 'This treats each bottle as 1 kg. Read the mass of one bottle again.'), // lỗi: 80 : 10
        o('53 chai', '53 bottles', 'Số này lấy 80 N chia 1,5 kg. Con đổi 1,5 kg ra niutơn trước rồi mới chia.', 'This divides 80 N by 1.5 kg. Change 1.5 kg into newtons before dividing.') // lỗi: chia N cho kg
      ], 'Trọng lượng một chai là 1,5 × 10 = 15 (N). 80 : 15 được 5 và còn dư, nên nhiều nhất là 5 chai.', 'One bottle weighs 1.5 × 10 = 15 (N). 80 : 15 is 5 with some left over, so 5 bottles at most.')
    ] },
    { title: { vi: 'Phần 2 · Lực ma sát, lực cản (Bài 44, 45)', en: 'Part 2 · Friction and drag (Lessons 44, 45)' }, items: [
      q('q08', 'real-world', 'p6-friction-drag', 1, 'Lớp con kéo bốn chiếc giày nặng như nhau trên gạch ướt và ghi lực kéo lúc giày bắt đầu trượt (giả sử). Đi trên sàn ướt, nên chọn đế nào?', 'Your class pulls four shoes of the same weight on wet tiles and records the pull at which each starts to slide (made-up data). Which sole is best for a wet floor?', [
        o('Đế B, vì khó trượt nhất', 'Sole B, as it is hardest to slide', 'Phải kéo mạnh nhất giày mới trượt, tức là ma sát lớn nhất.', 'It needs the strongest pull before sliding, so its friction is greatest.'),
        o('Đế A, vì kéo nhẹ nhất', 'Sole A, as it needs the least pull', 'Kéo nhẹ đã trượt thì khi bước trên sàn ướt con có đứng vững không?', 'If a light pull makes it slide, will you stand firmly on a wet floor?'), // lỗi: dễ kéo là tốt
        o('Đế C, vì ở mức vừa phải', 'Sole C, as it is in the middle', 'Con nghĩ xem trên sàn ướt con cần nhiều hay ít ma sát.', 'On a wet floor, do you need more friction or less?'), // lỗi: chọn mức trung bình
        o('Đế nào cũng như nhau', 'All the soles are the same', 'Bốn cột cao thấp khác nhau. Điều đó cho biết gì về ma sát?', 'The four bars have different heights. What does that tell you about friction?') // lỗi: bỏ qua số liệu
      ], 'Bốn giày nặng như nhau nên lực kéo khác nhau là do đế. Dù đi đế B, sàn ướt con vẫn đi chậm và nhờ lau khô.', 'The shoes weigh the same, so the soles cause the difference. Even with sole B, walk slowly on a wet floor and ask for it to be dried.', figSoles),
      q('q09', 'explain', 'p6-friction-drag', 0, 'Thùng hàng nằm yên trên băng chuyền dốc, được băng chuyền đưa lên cao. Giữa thùng và mặt băng chuyền có loại ma sát nào?', 'A parcel lies still on a sloping conveyor belt that carries it upwards. Which kind of friction acts between the parcel and the belt?', [
        o('Ma sát nghỉ, vì thùng không trượt trên băng', 'Static friction: the parcel does not slip on the belt', 'Ma sát này giữ cho thùng không tuột xuống dốc.', 'This friction keeps the parcel from slipping down the slope.'),
        o('Ma sát trượt, vì băng chuyền đang chạy lên', 'Sliding friction: the belt is moving upwards', 'Con xét chỗ thùng chạm băng chuyền: thùng có đổi chỗ so với mặt băng không?', 'Look where the parcel touches the belt: does it change place on the belt?'), // lỗi: có vật chuyển động là ma sát trượt
        o('Không có ma sát, vì thùng nằm yên trên băng', 'No friction, because the parcel lies still', 'Nếu mặt băng phủ đầy dầu trơn thì thùng sẽ ra sao?', 'What would happen to the parcel if the belt were covered in slippery oil?'), // lỗi: nằm yên là không có ma sát
        o('Không có ma sát, vì mặt băng làm bằng cao su', 'No friction, because the belt is made of rubber', 'Đế giày cũng bằng cao su. Người ta làm vậy để bám hay để trượt?', 'Shoe soles are rubber too. Is that for gripping or for sliding?') // lỗi: cao su không có ma sát
      ], 'Muốn biết loại ma sát, con xem hai mặt chạm nhau có trượt lên nhau không. Thùng đi lên cùng băng chuyền nên chỉ có ma sát nghỉ.', 'To name the friction, see whether the two touching surfaces slide over each other. The parcel moves along with the belt, so there is only static friction.'),
      q('q10', 'connect', 'p6-friction-drag', 3, 'Trước khi lên xà đơn, vận động viên xoa một loại bột khô vào lòng bàn tay cho hết mồ hôi. Việc ấy có tác dụng gì?', 'Before going on the high bar, a gymnast rubs dry powder into the palms to remove sweat. What does this do?', [
        o('Tăng ma sát, tay bám xà chắc hơn', 'More friction, so the hands grip better', 'Tay ướt mồ hôi thì trơn, tay khô thì bám tốt hơn.', 'Sweaty hands are slippery; dry hands grip better.'),
        o('Giảm ma sát, tay dễ trượt quanh xà hơn', 'Less friction, so the hands slip round more easily', 'Nếu tay trượt trên xà thì vận động viên có an toàn không?', 'Would the gymnast be safe if the hands slipped on the bar?'), // lỗi: ma sát luôn có hại
        o('Giảm trọng lượng, người nhẹ hơn khi đu', 'Less weight, so the body is lighter when swinging', 'Chút bột có làm Trái Đất hút người yếu đi không?', 'Could a little powder make the Earth pull on the body less?'), // lỗi: lẫn với trọng lượng
        o('Giảm lực cản của không khí khi đu người', 'Less air drag while the body swings round', 'Bột nằm ở giữa bàn tay và xà. Ở chỗ ấy có loại lực nào?', 'The powder sits between the hands and the bar. Which force acts there?') // lỗi: lẫn ma sát với lực cản
      ], 'Có chỗ cần nhiều ma sát như tay nắm, đế giày, lốp xe. Có chỗ cần ít ma sát như trục bánh xe, bản lề.', 'Some places need a lot of friction, such as grips, shoe soles and tyres. Others need little, such as wheel axles and hinges.'),
      q('q11', 'explain', 'p6-friction-drag', 2, 'Biểu đồ ghi lực cản của không khí lên một người đạp xe, dáng ngồi không đổi (giả sử). Nhận xét nào đúng?', 'The chart shows the air drag on a cyclist who keeps the same posture (made-up data). Which statement is right?', [
        o('Đi càng nhanh, không khí cản càng mạnh', 'The faster you ride, the stronger the drag', 'Ba cột cao dần theo tốc độ.', 'The three bars rise with speed.'),
        o('Đi nhanh gấp đôi, lực cản tăng gấp đôi', 'Twice the speed gives twice the drag', 'Con so hai cột đầu: tốc độ gấp 2, còn 12 N gấp mấy lần 3 N?', 'Compare the first two bars: the speed doubles, but how many times 3 N is 12 N?'), // lỗi: nghĩ tỉ lệ thuận
        o('Cứ thêm 10 km/h, lực cản thêm 9 N', 'Every extra 10 km/h adds 9 N of drag', 'Từ cột đầu tới cột giữa thì đúng. Con tính tiếp từ cột giữa tới cột cuối.', 'That is true from the first bar to the second. Now work out the second to the third.'), // lỗi: chỉ xét hai cột đầu
        o('Lực cản không phụ thuộc vào tốc độ', 'The drag does not depend on the speed', 'Nếu không phụ thuộc thì ba cột phải cao thế nào với nhau?', 'If it did not depend on speed, how would the three bars compare?') // lỗi: không đọc số liệu
      ], 'Từ 10 lên 20 km/h, lực cản tăng 9 N; từ 20 lên 30 km/h, tăng tới 15 N. Vì vậy đạp càng nhanh càng tốn sức.', 'From 10 to 20 km/h the drag grows by 9 N; from 20 to 30 km/h it grows by 15 N. That is why riding faster takes much more effort.', figWind),
      q('q12', 'what-if', 'p6-friction-drag', 1, 'Tạnh mưa, An vẫn che ô và đi ngược chiều gió, thấy rất nặng tay. An khép ô lại rồi đi tiếp với tốc độ như cũ. Điều gì xảy ra?', 'The rain has stopped, but An is still holding an open umbrella and walking against the wind; it feels hard to hold. An closes it and walks on at the same speed. What happens?', [
        o('Lực cản giảm, vì mặt cản gió nhỏ đi', 'Less drag, as a smaller surface faces the wind', 'Ô khép lại thì gió đẩy vào ít chỗ hơn.', 'With the umbrella closed, the wind pushes on less area.'),
        o('Lực cản tăng, vì ô khép lại thì nhọn hơn', 'More drag, as a closed umbrella is pointed', 'Vật thuôn nhọn bị cản nhiều hơn hay ít hơn vật có đầu phẳng rộng?', 'Is a pointed object held back more or less than one with a wide flat front?'), // lỗi: hiểu ngược về hình dạng
        o('Lực cản như cũ, vì gió vẫn thổi như trước', 'The same drag, as the wind has not changed', 'Gió không đổi, nhưng phần chắn gió có đổi không?', 'The wind is the same, but has the part that blocks it changed?'), // lỗi: chỉ xét gió
        o('Không còn lực cản, vì không khí rất nhẹ', 'No drag at all, as air is very light', 'Người An vẫn đang chắn gió. Con nhớ lại lúc chạy nhanh, gió tạt vào mặt.', 'An’s body still faces the wind. Remember how air pushes on your face when you run.') // lỗi: không khí không cản
      ], 'Mặt cản càng lớn thì lực cản càng mạnh. Gió to thì con nên khép ô, và tìm chỗ trú an toàn khi có giông.', 'The larger the surface facing the air, the stronger the drag. In strong wind close your umbrella, and find safe shelter in a storm.'),
      q('q13', 'connect', 'p6-friction-drag', 0, 'Trên nóc ca-bin nhiều xe tải chở hàng có gắn một tấm chắn cong, dốc dần về phía thùng xe. Tấm ấy để làm gì?', 'Many lorries have a curved panel on the roof of the cab, sloping up towards the cargo box. What is it for?', [
        o('Để gió lướt qua dễ hơn, xe đỡ tốn dầu', 'To let air flow past easily and save fuel', 'Mặt trước của thùng xe phẳng và rộng nên bị cản mạnh nếu không có tấm ấy.', 'The front of the box is wide and flat, so without the panel the drag is strong.'),
        o('Để giữ gió lại, xe bám đường chắc hơn', 'To catch the wind and grip the road better', 'Giữ gió lại thì xe bị đẩy về phía nào khi đang chạy tới?', 'If it catches the wind, which way is the moving lorry pushed?'), // lỗi: lẫn lực cản với ma sát
        o('Để xe nặng thêm, đi đường đỡ bị rung', 'To make the lorry heavier so it shakes less', 'Tấm chắn rất nhẹ so với cả xe. Con để ý hình dạng cong của nó.', 'The panel is very light compared with the lorry. Think about its curved shape.'), // lỗi: chú ý khối lượng
        o('Để che nắng, hàng trong thùng khỏi nóng', 'To give shade so the cargo stays cool', 'Tấm này ở phía trước thùng xe, không che lên trên. Khi xe chạy, phía trước có gì đẩy tới?', 'It is in front of the box, not over it. What pushes from the front when the lorry moves?') // lỗi: đoán theo công dụng khác
      ], 'Hình cong, thuôn làm lực cản của không khí nhỏ đi. Tàu cao tốc và máy bay cũng có đầu thuôn vì lí do này.', 'A curved, smooth shape makes air drag smaller. Fast trains and planes have streamlined noses for the same reason.')
    ] },
    { title: { vi: 'Phần 3 · Năng lượng, truyền và chuyển hoá (Bài 46–49)', en: 'Part 3 · Energy, transfer and change (Lessons 46–49)' }, items: [
      q('q14', 'explain', 'p6-energy-forms', 3, 'Viên bi A đang lăn thì đụng viên bi B đứng yên. Sau đó A chậm lại, B lăn đi. Năng lượng đã truyền thế nào?', 'Marble A rolls into marble B, which is at rest. Then A slows down and B rolls away. How was energy transferred?', [
        o('Từ A sang B, nhờ tác dụng lực', 'From A to B, by a force', 'A đẩy vào B, vì vậy B có thêm năng lượng còn A bớt đi.', 'A pushes on B, so B gains energy and A loses some.'),
        o('Từ B sang A, nhờ tác dụng lực', 'From B to A, by a force', 'Cách truyền thì hợp lí. Con xem viên bi nào nhanh lên, viên nào chậm đi.', 'The way of transfer is right. Which marble sped up and which slowed down?'), // lỗi: ngược chiều
        o('Từ A sang B, nhờ truyền nhiệt', 'From A to B, by heating', 'Chiều truyền thì hợp lí. Nhưng B lăn đi vì bị làm nóng hay vì bị đẩy?', 'The direction is right. But did B roll because it was heated or because it was pushed?'), // lỗi: nhầm cách truyền
        o('Không truyền, mỗi viên tự có sẵn', 'None: each marble had its own', 'Nếu A không đụng vào thì B có tự lăn được không?', 'If A had not hit it, would B have started rolling?') // lỗi: vật tự có động năng
      ], 'Năng lượng truyền từ vật này sang vật khác bằng tác dụng lực hoặc truyền nhiệt. Ở đây A đẩy B nên đó là tác dụng lực.', 'Energy passes from one object to another by a force or by heating. Here A pushes B, so it is by a force.'),
      q('q15', 'compute', 'p6-energy-forms', 1, 'Vỏ gói bánh ghi 630 kJ. Giả sử đạp xe thong thả, mỗi phút cơ thể Mây dùng 18 kJ. Năng lượng của gói bánh đủ cho Mây đạp xe bao nhiêu phút?', 'A packet of biscuits says 630 kJ. Suppose May’s body uses 18 kJ per minute when cycling gently. For how many minutes of cycling is the packet enough?', [
        o('35 phút', '35 minutes', 'Mỗi phút dùng 18 kJ, vậy lấy 630 chia cho 18.', 'Each minute uses 18 kJ, so divide 630 by 18.'),
        o('612 phút', '612 minutes', 'Số này là phần còn lại sau một phút, tính bằng kJ. Con cần biết có bao nhiêu lần 18 kJ.', 'This is what is left after one minute, in kJ. You need how many lots of 18 kJ there are.'), // lỗi: 630 − 18
        o('11 340 phút', '11340 minutes', 'Số này nhân 630 với 18. Con nghĩ xem: đạp càng lâu thì năng lượng còn nhiều hay ít?', 'This multiplies 630 by 18. As you cycle longer, is there more or less energy left?'), // lỗi: 630 × 18
        o('3,5 phút', '3.5 minutes', 'Con thử lại: 3,5 phút dùng hết bao nhiêu kJ? Có gần 630 không?', 'Check it: how many kJ would 3.5 minutes use? Is it near 630?') // lỗi: đặt sai dấu phẩy
      ], '630 : 18 = 35 (phút). Thức ăn có hoá năng, cơ thể lấy năng lượng ấy để hoạt động.', '630 : 18 = 35 (minutes). Food has chemical energy, which the body uses to move.'),
      q('q16', 'connect', 'p6-energy-forms', 0, 'Trong môn bắn cung, vận động viên kéo cong cánh cung, thả tay ra thì mũi tên bay đi. Năng lượng được truyền lần lượt thế nào?', 'In archery, the athlete pulls and bends the bow, then lets go and the arrow flies. In what order is energy passed on?', [
        o('Từ tay sang cung, rồi sang mũi tên', 'From the arm to the bow, then to the arrow', 'Tay kéo làm cung dự trữ năng lượng, cung bật lại đẩy mũi tên.', 'The pull stores energy in the bow, and the bow springs back and pushes the arrow.'),
        o('Từ mũi tên sang cung, rồi sang tay', 'From the arrow to the bow, then to the arm', 'Con nghĩ xem vật nào bắt đầu: lúc đầu mũi tên có đang chuyển động không?', 'Which one starts it all? Was the arrow moving at the beginning?'), // lỗi: ngược chiều
        o('Từ cung sang tay, rồi sang mũi tên', 'From the bow to the arm, then to the arrow', 'Trước khi kéo, cánh cung có cong không? Cái gì làm nó cong?', 'Was the bow bent before the pull? What made it bend?'), // lỗi: coi cung có sẵn năng lượng
        o('Từ tay sang mũi tên, không qua cung', 'From the arm to the arrow, not through the bow', 'Lúc mũi tên bắt đầu bay, tay còn đẩy nó không? Vật nào đang đẩy nó?', 'When the arrow starts to fly, is the arm still pushing it? What is?') // lỗi: bỏ qua cung
      ], 'Cung bị uốn cong có thế năng đàn hồi, giống lò xo bị nén. Khi bật lại, cung truyền năng lượng đó cho mũi tên thành động năng.', 'A bent bow has elastic potential energy, like a squeezed spring. When it springs back, it passes this to the arrow as kinetic energy.'),
      q('q17', 'find-error', 'p6-energy-forms', 3, 'Giang nối mỗi vật với dạng năng lượng của nó. Dòng nào ghi sai?', 'Giang matches each object with its form of energy. Which row is wrong?', [
        o('Dòng 4', 'Row 4', 'Vật bị nén mà bung ra được thì dự trữ thế năng đàn hồi.', 'Something squeezed that can spring back stores elastic potential energy.'),
        o('Dòng 1', 'Row 1', 'Con ăn bánh thì có sức để chạy nhảy. Năng lượng ấy nằm ở đâu? Con xét dòng khác.', 'Eating bread lets you run about. Where was that energy? Check the other rows.'), // lỗi: thức ăn không có năng lượng
        o('Dòng 2', 'Row 2', 'Vật đang chuyển động thì có dạng năng lượng nào? Con xét dòng khác.', 'Which form does a moving object have? Check the other rows.'), // lỗi: không nhớ động năng
        o('Dòng 3', 'Row 3', 'Trong phòng tối, màn hình chiếu sáng được mặt con. Con xét dòng khác.', 'In a dark room the screen lights up your face. Check the other rows.') // lỗi: chỉ đèn mới có quang năng
      ], 'Lò xo bị nén hay dây chun kéo căng có thế năng đàn hồi. Bật ra thì chúng đẩy được vật khác.', 'A squeezed spring or a stretched rubber band has elastic potential energy. When released, it can push other things.', figForms),
      q('q18', 'explain', 'p6-energy-forms', 2, 'Viên cồn khô ở bếp lẩu được gọi là nhiên liệu. Vì sao?', 'The solid alcohol tablet under a hotpot is called a fuel. Why?', [
        o('Khi cháy, nó toả nhiệt và ánh sáng', 'It gives off heat and light when it burns', 'Năng lượng dự trữ trong cồn được giải phóng khi cháy.', 'The energy stored in the alcohol is released as it burns.'),
        o('Khi để lâu, nó vẫn giữ nguyên hình dạng', 'It keeps its shape for a long time', 'Viên đá cũng giữ hình dạng rất lâu. Viên đá có đun nóng nồi lẩu được không?', 'A stone keeps its shape too. Could a stone heat the hotpot?'), // lỗi: chú ý dấu hiệu không liên quan
        o('Khi chưa dùng, nó đã nóng hơn không khí', 'It is hotter than the air even before use', 'Con cầm viên cồn chưa đốt thì thấy nóng hay nguội? Hãy nghĩ tới lúc nó được châm lửa.', 'Is an unlit tablet warm? Think about what happens once it is lit.'), // lỗi: nhiên liệu là vật đang nóng
        o('Khi cho vào nước, nó làm nước sôi ngay', 'It makes water boil as soon as it is dropped in', 'Bếp lẩu để viên cồn ở dưới nồi hay trong nước? Người ta làm gì với nó trước?', 'Does the tablet go under the pot or in the water? What is done to it first?') // lỗi: không biết cách nhiên liệu cho năng lượng
      ], 'Nhiên liệu như củi, than, xăng, cồn có hoá năng. Khi cháy, chúng giải phóng năng lượng. Châm lửa là việc của người lớn.', 'Fuels such as wood, coal, petrol and alcohol have chemical energy, released when they burn. Lighting them is a job for adults.'),
      q('q19', 'real-world', 'p6-energy-forms', 1, 'Chiếc máy bay giấy đang lượn trên cao trong sân trường. Lúc ấy nó có những dạng năng lượng nào?', 'A paper plane is gliding high above the school yard. Which forms of energy does it have at that moment?', [
        o('Động năng và thế năng hấp dẫn', 'Kinetic and gravitational potential energy', 'Nó vừa chuyển động, vừa ở cao hơn mặt đất.', 'It is both moving and above the ground.'),
        o('Chỉ có động năng', 'Only kinetic energy', 'Máy bay đang chuyển động, đúng. Nhưng nó còn đang ở đâu so với mặt đất?', 'It is moving, true. But where is it compared with the ground?'), // lỗi: một vật chỉ có một dạng
        o('Chỉ có thế năng hấp dẫn', 'Only gravitational potential energy', 'Nó đang ở trên cao, đúng. Nhưng nó đứng yên hay đang lượn?', 'It is high up, true. But is it still or gliding?'), // lỗi: một vật chỉ có một dạng
        o('Hoá năng của nhiên liệu trong thân', 'Chemical energy of fuel inside it', 'Máy bay giấy có chở nhiên liệu không? Con xét xem nó đang làm gì và ở đâu.', 'Does a paper plane carry fuel? Think about what it is doing and where it is.') // lỗi: lẫn với máy bay thật
      ], 'Một vật có thể có nhiều dạng năng lượng cùng lúc. Khi nằm yên trên mặt đất, chiếc máy bay giấy không còn hai dạng ấy.', 'One object can have several forms of energy at once. Lying still on the ground, the paper plane no longer has these two.'),
      q('q20', 'compute', 'p6-energy-saving', 2, 'Xe trượt cỏ đứng yên ở đỉnh dốc, rồi trượt xuống chân dốc. Hình ghi năng lượng của xe ở hai nơi (giả sử). Phần đã thành nhiệt là bao nhiêu?', 'A grass sledge starts from rest at the top of a slope and slides to the bottom. The picture shows its energy at the two places (made-up data). How much has turned into heat?', [
        o('260 J', '260 J', 'Tổng năng lượng không đổi: 900 − 640.', 'The total energy stays the same: 900 − 640.'),
        o('0 J', '0 J', 'Hai số 900 và 640 khác nhau. Phần chênh lệch ấy có thể mất hẳn đi không?', '900 and 640 are different. Can the difference simply disappear?'), // lỗi: năng lượng mất hẳn
        o('1 540 J', '1540 J', 'Số này cộng hai số lại, lớn hơn cả năng lượng lúc đầu. Năng lượng có tự sinh ra được không?', 'This adds the two and is more than there was at first. Can energy come from nothing?'), // lỗi: 900 + 640
        o('640 J', '640 J', 'Đây là phần còn ở dạng động năng. Con tìm phần có dấu hỏi.', 'This is the part that is kinetic. Find the part with the question mark.') // lỗi: đọc nhầm phần
      ], '900 − 640 = 260 (J). Phần này thành nhiệt do ma sát với cỏ và lực cản của không khí, chứ không mất hẳn.', '900 − 640 = 260 (J). It became heat because of friction with the grass and air drag; it did not vanish.', figSlide),
      q('q21', 'find-error', 'p6-energy-saving', 3, 'Phúc nói: “Đồ điện nào nóng lên thì nhiệt ấy cũng là phần hao phí.” Đồ dùng nào cho thấy Phúc nói chưa đúng?', 'Phuc says, “Whenever an electrical device gets hot, that heat is wasted.” Which device shows that Phuc is not right?', [
        o('Bàn là đang là áo', 'An iron pressing a shirt', 'Ở đây nhiệt chính là phần giúp làm phẳng áo.', 'Here the heat is the very thing that smooths the shirt.'),
        o('Ti vi đang chiếu phim', 'A TV showing a film', 'Con bật ti vi để lấy hình và tiếng. Hơi nóng ở lưng ti vi có giúp gì không?', 'You turn on a TV for pictures and sound. Does the warmth at its back help?'), // lỗi: không xét mục đích
        o('Quạt điện đang quay', 'An electric fan that is on', 'Con bật quạt để có gió. Thân quạt ấm lên có làm gió mạnh hơn không?', 'You turn on a fan for the breeze. Does a warm motor make it stronger?'), // lỗi: không xét mục đích
        o('Máy hút bụi đang chạy', 'A vacuum cleaner at work', 'Việc cần làm là hút bụi. Con tìm đồ dùng cần đến nhiệt.', 'The job is to suck up dust. Look for a device whose job needs heat.') // lỗi: không xét mục đích
      ], 'Có ích hay hao phí là tuỳ việc con cần. Bàn là, nồi cơm điện cần nhiệt; quạt, ti vi thì nhiệt là phần hao phí.', 'Useful or wasted depends on the job. Irons and rice cookers need heat; for fans and TVs, heat is wasted energy.'),
      q('q22', 'connect', 'p6-energy-saving', 0, 'Bánh xe đạp quay làm quay một máy phát điện nhỏ gắn cạnh bánh. Máy ấy làm đèn xe sáng. Năng lượng chuyển hoá theo thứ tự nào?', 'A turning bicycle wheel drives a small generator beside it, which lights the bicycle lamp. In what order does the energy change form?', [
        o('Động năng → điện năng → quang năng', 'Kinetic → electrical → light', 'Bánh xe quay, có dòng điện, rồi đèn sáng.', 'The wheel turns, there is a current, then the lamp shines.'),
        o('Điện năng → động năng → quang năng', 'Electrical → kinetic → light', 'Con bắt đầu từ bánh xe: nó đang quay thì có dạng năng lượng nào?', 'Start with the wheel: which form does it have while turning?'), // lỗi: đảo hai bước đầu
        o('Động năng → quang năng → điện năng', 'Kinetic → light → electrical', 'Bước đầu thì đúng. Đèn sáng trước hay phải có dòng điện trước?', 'The first step is right. Does the lamp shine first, or must there be a current first?'), // lỗi: đảo hai bước cuối
        o('Quang năng → điện năng → động năng', 'Light → electrical → kinetic', 'Thứ tự này đi từ đèn ngược về bánh xe. Cái gì xảy ra trước tiên?', 'This runs from the lamp back to the wheel. What happens first?') // lỗi: đảo ngược cả chuỗi
      ], 'Năng lượng đổi từ dạng này sang dạng khác. Ở bước nào cũng có một phần thành nhiệt, nên đèn và máy phát ấm lên một chút.', 'Energy changes from one form to another. At every step some becomes heat, so the lamp and the generator get slightly warm.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 43, 44 · 12 kg → 120 N → 3 cm (1 cm ứng với 40 N)
    { id: 'tl1', points: 1.5, review: 'p6-friction-drag',
      prompt: { vi: '**Bài 1** (1,5 điểm). Sơn đẩy một thùng sách 12 kg trên sàn nhà, theo phương nằm ngang, sang phải. Lấy số niutơn bằng 10 lần số kilôgam.\na) Trọng lượng của thùng sách khoảng bao nhiêu? Lực ấy có phương và chiều thế nào?\nb) Vẽ mũi tên trọng lượng với tỉ xích 1 cm ứng với 40 N thì mũi tên dài bao nhiêu?\nc) Lúc đầu Sơn đẩy nhẹ, thùng chưa nhúc nhích. Loại ma sát nào giữ thùng lại?\nd) Sơn đẩy mạnh hơn, thùng trượt sang phải. Lúc này sàn tác dụng lên thùng loại ma sát nào, hướng về phía nào?\ne) Nêu hai cách giúp đẩy thùng đi nhẹ nhàng hơn.',
        en: '**Problem 1** (1.5 points). Son pushes a 12 kg box of books across the floor, horizontally, to the right. Take newtons as 10 times kilograms.\na) About how much does the box weigh? What are the line and direction of this force?\nb) With a scale of 1 cm for 40 N, how long is the weight arrow?\nc) At first Son pushes gently and the box does not move. Which kind of friction holds it?\nd) Son pushes harder and the box slides to the right. Which kind of friction does the floor now put on the box, and which way does it point?\ne) Give two ways to make the box easier to push.' },
      solution: { vi: '• a) Trọng lượng khoảng 12 × 10 = **120 N** (0,25 điểm)\n• Phương thẳng đứng, chiều từ trên xuống (0,25 điểm)\n• b) Mũi tên dài 120 : 40 = **3 cm** (0,25 điểm)\n• c) **Lực ma sát nghỉ** (0,25 điểm)\n• d) **Lực ma sát trượt**, hướng sang trái, ngược chiều thùng trượt (0,25 điểm)\n• e) Nêu đủ hai cách, ví dụ: lấy bớt sách ra, lót tấm trơn dưới đáy thùng, đặt thùng lên xe đẩy có bánh (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc đúng tên lực mà nhầm hướng, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) The weight is about 12 × 10 = **120 N** (0.25 pts)\n• It is vertical, pointing down (0.25 pts)\n• b) The arrow is 120 : 40 = **3 cm** long (0.25 pts)\n• c) **Static friction** (0.25 pts)\n• d) **Sliding friction**, pointing left, against the sliding (0.25 pts)\n• e) Any two, for example: take some books out, put a smooth sheet under the box, use a trolley with wheels (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or the right force with the wrong direction, is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figCrate },
    // tl2 · Bài 46–49 · 500 − 425 = 75 kJ
    { id: 'tl2', points: 1.5, review: 'p6-energy-saving',
      prompt: { vi: '**Bài 2** (1,5 điểm). Hình ghi năng lượng khi đun sôi một ấm nước bằng ấm điện (giả sử).\na) Đổi 500 kJ ra jun.\nb) Phần có dấu hỏi là bao nhiêu kilôjun? Con dựa vào định luật nào?\nc) Phần nào là có ích, phần nào là hao phí? Phần hao phí đã đi đâu?\nd) Năng lượng truyền từ đáy ấm nóng sang nước bằng cách nào?\ne) Nêu một việc làm để đun nước đỡ tốn điện.',
        en: '**Problem 2** (1.5 points). The picture shows the energy used to boil water in an electric kettle (made-up data).\na) Change 500 kJ into joules.\nb) How many kilojoules is the part with the question mark? Which law do you use?\nc) Which part is useful and which is wasted? Where did the wasted part go?\nd) How does energy pass from the hot bottom of the kettle to the water?\ne) Name one thing to do to use less electricity when boiling water.' },
      solution: { vi: '• a) 500 × 1 000 = **500 000 J** (0,25 điểm)\n• b) 500 − 425 = **75 kJ** (0,25 điểm)\n• Dựa vào định luật bảo toàn năng lượng: tổng năng lượng ra bằng năng lượng vào (0,25 điểm)\n• c) 425 kJ làm nóng nước là có ích; 75 kJ là hao phí, đã làm nóng vỏ ấm và không khí xung quanh (0,25 điểm)\n• d) Nhờ **truyền nhiệt**, từ đáy ấm nóng sang nước lạnh hơn (0,25 điểm)\n• e) Ví dụ: chỉ đun đủ lượng nước cần dùng, đậy kín nắp ấm (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 500 × 1000 = **500000 J** (0.25 pts)\n• b) 500 − 425 = **75 kJ** (0.25 pts)\n• By the law of conservation of energy: the energy out equals the energy in (0.25 pts)\n• c) The 425 kJ that heats the water is useful; 75 kJ is wasted and has warmed the kettle and the air around it (0.25 pts)\n• d) By **heating**, from the hot bottom to the cooler water (0.25 pts)\n• e) For example: boil only as much water as you need, keep the lid closed (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figKettle }
  ];

  KL.mockExams.register({
    id: 'khtn6-t4', course: 'khtn6', grade: 6, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Khoa học tự nhiên 6', en: 'April practice test · Grade 6 science' },
    scope: { vi: 'Chương VIII · Trọng lượng, ma sát, lực cản (Bài 43–45); Chương IX · Năng lượng, truyền và chuyển hoá năng lượng (Bài 46–49)', en: 'Chapter VIII · Weight, friction, drag (Lessons 43–45); Chapter IX · Energy, its transfer and changes (Lessons 46–49)' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm và 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

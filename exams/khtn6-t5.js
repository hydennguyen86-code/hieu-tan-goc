/* Thi thử tháng 5 · Khoa học tự nhiên 6 (Kết nối tri thức): Chương IX, Bài 50–51 (năng lượng tái tạo, tiết kiệm năng lượng) và Chương X,
 * Bài 52–55 (Mặt Trời, thiên thể, Mặt Trăng, Hệ Mặt Trời, Ngân Hà), khoảng 2/3 đề; phần còn lại ôn Chương VII–IX.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc p6-energy-saving, p6-sun-solar-system, p6-moon, p6-earth-moon-scale và các bài ôn ghi ở từng câu.
 * Không hỏi bài p6-star-north (sao Bắc Cực) vì là phần mở rộng ngoài Bài 52–55.
 * Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử". Chú thích "lỗi" cạnh phương án sai là nhầm lẫn mà phương án ấy bắt được.
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q03, q05, q06, q08, q10, q12, tl1, tl2.
 * tests/exams-khtn6-t5.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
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

  /** Mặt Trăng tròn tối, phần sáng rộng k (0…1) nằm bên phải (side 1) hoặc bên trái (side −1). */
  function moon(x, y, r, k, side) {
    var a = side > 0 ? 1 : 0, b = k > 0.5 ? a : 1 - a;
    return circle(x, y, r, '#475569', null, 'moon') + (k >= 1 ? circle(x, y, r, '#fde68a', null, 'full') : '<path class="lit" data-k="' + k + '" data-side="' + side + '" d="M' + x + ',' + (y - r) + ' A' + r + ',' + r + ' 0 0 ' + a + ' ' + x + ',' + (y + r) + ' A' + f(Math.abs(1 - 2 * k) * r) + ',' + r + ' 0 0 ' + b + ' ' + x + ',' + (y - r) + ' Z" fill="#fde68a"/>');
  }
  function star(x, y, r) { var p = [], i, a; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; p.push(f(x + (i % 2 ? r * 0.42 : r) * Math.cos(a)) + ',' + f(y + (i % 2 ? r * 0.42 : r) * Math.sin(a))); } return '<polygon class="star" data-x="' + x + '" data-y="' + y + '" points="' + p.join(' ') + '" fill="#fff"/>'; }

  /* ---------- q01: bốn nguồn năng lượng ---------- */
  var figSources = fig(252, table([14, 84, 216, 386], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Nguồn', 'Source'], ['Xếp vào', 'Group']],
    ['1', ['Dầu mỏ', 'Oil'], ['Không tái tạo', 'Not renewable']], ['2', ['Nước chảy', 'Rivers'], ['Tái tạo', 'Renewable']],
    ['3', ['Khí đốt', 'Natural gas'], ['Tái tạo', 'Renewable']], ['4', ['Rơm rạ', 'Straw'], ['Tái tạo', 'Renewable']]
  ]), 'Bảng của Uyên. Dòng 1: dầu mỏ, không tái tạo. Dòng 2: nước chảy, tái tạo. Dòng 3: khí đốt, tái tạo. Dòng 4: rơm rạ, tái tạo.',
  'Uyen’s table. Row 1: oil, not renewable. Row 2: rivers, renewable. Row 3: natural gas, renewable. Row 4: straw, renewable.');

  /* ---------- q03: căn phòng nhìn từ trên xuống ---------- */
  var figRoom = fig(212, rect(120, 40, 200, 150, '#fef3c7', INK, 'room') + rect(114, 84, 12, 62, '#93c5fd', BLUE, 'window') + label(136, 115, 'Cửa sổ', 'Window', { anchor: 'start', color: BLUE }) + label(256, 66, 'Phòng', 'Room') + arrow(60, 130, 60, 62, RED, 'north', 4) + label(60, 42, 'Bắc', 'North', { color: RED }),
    'Căn phòng nhìn từ trên xuống. Mũi tên chỉ hướng bắc, lên phía trên hình. Cửa sổ duy nhất nằm ở bức tường bên trái hình.', 'A room seen from above. An arrow shows north, towards the top of the picture. The only window is in the wall on the left of the picture.');

  /* ---------- q05: khoảng cách tới Mặt Trời, 1 AU = 36 đơn vị ---------- */
  var figAU = (function () {
    var X = function (a) { return 30 + a * 36; }, s = line(X(0), 78, X(10), 78, INK, 3, 'axis'), i;
    for (i = 0; i <= 10; i++) s += line(X(i), 72, X(i), 84, INK, 2, 'tick');
    s += circle(X(0), 78, 15, '#fbbf24', AMBER, 'sun') + circle(X(1), 78, 8, '#3b82f6', null, 'earth') + circle(X(9.5), 78, 12, '#d6a552', null, 'saturn');
    s += label(X(0) - 18, 112, 'Mặt Trời', 'The Sun', { anchor: 'start' }) + label(X(1) - 8, 42, 'Trái Đất: 1 AU', 'Earth: 1 AU', { anchor: 'start' }) + label(388, 42, 'Thổ tinh: 9,5 AU', 'Saturn: 9.5 AU', { anchor: 'end' });
    return fig(130, s, 'Trục khoảng cách tới Mặt Trời, mỗi vạch 1 AU. Trái Đất ở 1 AU, Thổ tinh ở 9,5 AU, cùng một phía của Mặt Trời. Cỡ các thiên thể không đúng tỉ lệ.', 'An axis of distance from the Sun, one mark per AU. Earth is at 1 AU and Saturn at 9.5 AU, on the same side of the Sun. The sizes are not to scale.');
  })();

  /* ---------- q06: thời gian đi hết một vòng quanh Mặt Trời ---------- */
  var figPeriods = fig(208, table([60, 210, 340], [16, 60, 104, 148, 192], [
    [['Hành tinh', 'Planet'], ['Một vòng', 'One trip']], [['Trái Đất', 'Earth'], ['365 ngày', '365 days']], [['Hoả tinh', 'Mars'], ['687 ngày', '687 days']], [['Mộc tinh', 'Jupiter'], ['4 333 ngày', '4333 days']]
  ]), 'Bảng thời gian đi hết một vòng quanh Mặt Trời. Trái Đất 365 ngày, Hoả tinh 687 ngày, Mộc tinh 4 333 ngày.', 'A table of the time for one trip around the Sun. Earth 365 days, Mars 687 days, Jupiter 4333 days.');

  /* ---------- q08: tranh của Lam ---------- */
  var figDraw = fig(200, rect(60, 14, 280, 172, '#1e293b', null, 'sky', 12) + moon(200, 100, 62, 0.15, 1) + star(180, 100, 16) + star(100, 50, 9) + star(300, 58, 9) + star(110, 150, 8), 'Tranh vẽ trời đêm. Trăng lưỡi liềm sáng ở mép bên phải. Một ngôi sao vẽ nằm trong phần tối, giữa vòng tròn của Mặt Trăng. Vài ngôi sao khác ở nền trời.',
    'A drawing of the night sky. A crescent Moon is lit at the right edge. One star is drawn inside the dark part, within the circle of the Moon. A few other stars are in the sky.');

  /* ---------- q10: Trăng tối nay ---------- */
  var figTonight = fig(176, rect(90, 14, 220, 148, '#1e293b', null, 'sky', 12) + moon(200, 88, 56, 0.8, -1), 'Trời đêm khi nhìn về hướng nam. Mặt Trăng gần tròn, mép bên phải tối.', 'The night sky, looking south. The Moon is nearly full, with its right edge dark.');

  /* ---------- q12: mô hình nhìn từ trên xuống ---------- */
  var figModel = (function () {
    var s = circle(50, 80, 20, '#fbbf24', AMBER, 'lamp') + circle(214, 80, 15, '#fed7aa', INK, 'child') + circle(330, 80, 24, '#e7e5e4', INK, 'ball');
    [58, 102].forEach(function (y) { s += arrow(86, y, 176, y, AMBER, 'ray'); });
    s += arrow(234, 80, 296, 80, BLUE, 'look');
    return fig(150, s + label(50, 122, 'Đèn', 'Lamp') + label(214, 122, 'Con', 'You') + label(330, 122, 'Quả bóng', 'Ball') + label(131, 28, 'ánh sáng', 'light', { color: AMBER }) + label(265, 52, 'nhìn', 'look', { color: BLUE }),
      'Hình nhìn từ trên xuống. Trên một đường thẳng, từ trái sang phải là đèn, con và quả bóng. Ánh sáng đi từ đèn sang phải. Con nhìn về phía quả bóng, lưng quay về phía đèn.', 'Seen from above. On one line from left to right are the lamp, you and the ball. Light travels from the lamp to the right. You look at the ball, with your back to the lamp.');
  })();

  /* ---------- tl1: bốn thiên thể ---------- */
  var figBodies = fig(252, table([12, 172, 304, 388], [16, 60, 104, 148, 192, 236], [
    [['Thiên thể', 'Body'], ['Quay quanh', 'Goes round'], ['Cách P', 'From P']],
    ['P', '–', '–'], [['Mộc tinh', 'Jupiter'], 'P', ['5,2 AU', '5.2 AU']], [['Hải Vương tinh', 'Neptune'], 'P', '30 AU'], ['Q', ['Mộc tinh', 'Jupiter'], '–']
  ]), 'Bảng bốn thiên thể trong Hệ Mặt Trời. P ở giữa, không quay quanh thiên thể nào khác trong bảng. Mộc tinh quay quanh P, cách P 5,2 AU. Hải Vương tinh quay quanh P, cách P 30 AU. Q quay quanh Mộc tinh.',
  'A table of four bodies in the Solar System. P is at the centre and goes round none of the others. Jupiter goes round P, 5.2 AU away. Neptune goes round P, 30 AU away. Q goes round Jupiter.');

  /* ---------- tl2: điện của làng trong một ngày, 1 số điện = 2,6 đơn vị ---------- */
  var figPower = (function () {
    var s = label(14, 22, 'Số điện trong một ngày', 'Units of electricity per day', { anchor: 'start' });
    [[['Gió', 'Wind'], 40, '#86efac'], [['Mặt Trời', 'Sun'], 35, '#fde68a'], [['Than đá', 'Coal'], 75, '#a8a29e']].forEach(function (v, i) { var y = 46 + i * 46; s += label(108, y + 17, v[0][0], v[0][1], { anchor: 'end' }) + rect(118, y, v[1] * 2.6, 34, v[2], INK, 'bar') + label(128 + v[1] * 2.6, y + 17, String(v[1]), '', { anchor: 'start' }); });
    return fig(194, s + line(118, 38, 118, 180, INK, 3), 'Biểu đồ số điện một làng dùng trong một ngày. Từ gió 40, từ Mặt Trời 35, từ than đá 75.', 'A chart of the electricity a village uses in a day. From wind 40 units, from the Sun 35 units, from coal 75 units.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Năng lượng tái tạo, tiết kiệm năng lượng (Bài 50, 51)', en: 'Part 1 · Renewable energy and saving energy (Lessons 50, 51)' }, items: [
      q('q01', 'find-error', 'p6-energy-saving', 2, 'Uyên xếp bốn nguồn năng lượng vào hai nhóm. Dòng nào xếp sai?', 'Uyen sorts four energy sources into two groups. Which row is wrong?', [
        o('Dòng 3', 'Row 3', 'Nguồn này nằm trong lòng đất và cần hàng triệu năm mới hình thành.', 'This source lies underground and took millions of years to form.'),
        o('Dòng 1', 'Row 1', 'Lấy hết thì bao lâu mới có lại? Con đối chiếu với cách xếp của Uyên, rồi xét dòng khác.', 'If it is used up, how long until there is more? Compare with the table, then check the other rows.'), // lỗi: nghĩ dầu có sẵn là tái tạo
        o('Dòng 2', 'Row 2', 'Mưa có tiếp tục đổ nước vào sông suối không? Con xét dòng khác.', 'Does rain keep filling the rivers? Check the other rows.'), // lỗi: nước dùng rồi là hết
        o('Dòng 4', 'Row 4', 'Mỗi vụ lúa lại có thêm nguồn này. Con xét dòng khác.', 'Every rice harvest brings more of it. Check the other rows.') // lỗi: thứ đốt được thì không tái tạo
      ], 'Nguồn tái tạo được thiên nhiên bổ sung liên tục, như gió, nắng, nước chảy, sinh khối. Than, dầu mỏ, khí đốt thì không.', 'Renewable sources are refilled by nature all the time, such as wind, sunlight, rivers and biomass. Coal, oil and natural gas are not.', figSources),
      q('q02', 'compute', 'p6-energy-saving', 1, 'Lớp con có 6 chiếc quạt, mỗi quạt chạy 1 giờ tốn 0,05 số điện (giả sử). Lớp tắt hết quạt trong 30 phút ra chơi, cả tháng có 20 ngày học. Lớp tiết kiệm được bao nhiêu số điện trong tháng?', 'Your classroom has 6 fans; each uses 0.05 units of electricity in 1 hour (made-up data). You turn them all off during the 30-minute break, on 20 school days a month. How many units do you save in a month?', [
        o('3 số điện', '3 units', 'Mỗi ngày bớt 6 × 0,05 × 0,5 = 0,15 (số điện), rồi nhân với 20 ngày.', 'Each day saves 6 × 0.05 × 0.5 = 0.15 units; then multiply by 20 days.'),
        o('6 số điện', '6 units', 'Số này coi giờ ra chơi dài 1 giờ. Con đọc lại xem quạt tắt trong bao lâu.', 'This treats the break as 1 hour. Read again how long the fans are off.'), // lỗi: quên 30 phút là 0,5 giờ
        o('0,5 số điện', '0.5 units', 'Số này chỉ tính cho một chiếc quạt. Lớp có mấy chiếc?', 'This counts only one fan. How many are there?'), // lỗi: quên nhân 6
        o('0,15 số điện', '0.15 units', 'Đây là phần tiết kiệm trong một ngày. Đề hỏi cả tháng.', 'This is the saving for one day. The question asks about a month.') // lỗi: quên nhân 20
      ], '30 phút = 0,5 giờ. 6 × 0,05 × 0,5 × 20 = 3 (số điện). Dùng ít điện hơn thì nhà máy cũng bớt phải đốt than.', '30 minutes = 0.5 hours. 6 × 0.05 × 0.5 × 20 = 3 (units). Using less electricity also means power stations burn less coal.')
    ] },
    { title: { vi: 'Phần 2 · Mặt Trời, Mặt Trăng, Hệ Mặt Trời (Bài 52–55)', en: 'Part 2 · The Sun, the Moon and the Solar System (Lessons 52–55)' }, items: [
      q('q03', 'real-world', 'p6-sun-solar-system', 3, 'Hình vẽ phòng của Bách nhìn từ trên xuống. Nắng chiếu qua cửa sổ vào phòng vào buổi nào?', 'The picture shows Bach’s room from above. When does sunlight come in through the window?', [
        o('Buổi chiều, vì cửa sổ ở phía tây', 'In the afternoon: the window faces west', 'Phía trên là bắc nên bên trái là tây, nơi Mặt Trời lặn.', 'North is up, so left is west, where the Sun sets.'),
        o('Buổi sáng, vì cửa sổ ở phía đông', 'In the morning: the window faces east', 'Con quay mặt về hướng bắc rồi giơ tay trái: tay trái chỉ hướng nào?', 'Face north and raise your left arm: which way does it point?'), // lỗi: nhầm đông với tây
        o('Buổi sáng, vì cửa sổ ở phía tây', 'In the morning: the window faces west', 'Hướng thì đúng. Buổi sáng Mặt Trời ở phía nào?', 'The direction is right. Where is the Sun in the morning?'), // lỗi: Mặt Trời mọc phía tây
        o('Buổi trưa, vì cửa sổ ở phía nam', 'At midday: the window faces south', 'Con xem lại mũi tên hướng bắc: phía nam nằm ở cạnh nào của hình?', 'Look at the north arrow again: which side of the picture is south?') // lỗi: xác định sai hướng
      ], 'Con thấy Mặt Trời mọc ở phía đông và lặn ở phía tây vì Trái Đất tự quay từ tây sang đông.', 'You see the Sun rise in the east and set in the west because the Earth turns from west to east.', figRoom),
      q('q04', 'connect', 'p6-sun-solar-system', 0, 'Ngồi trên đu quay đang quay, Dung thấy cây bàng ở sân cứ chạy vòng quanh mình. Điều này giống chuyện Mặt Trời mọc rồi lặn mỗi ngày. Đu quay và cây bàng ứng với gì?', 'Riding a merry-go-round, Dung sees a tree in the yard circling around. This is like the Sun rising and setting every day. What do the merry-go-round and the tree stand for?', [
        o('Đu quay là Trái Đất, cây là Mặt Trời', 'The ride is the Earth, the tree is the Sun', 'Vật mang con đi quay thật, vật bên ngoài chỉ trông như chạy.', 'What carries you really turns; the thing outside only seems to move.'),
        o('Đu quay là Mặt Trời, cây là Trái Đất', 'The ride is the Sun, the tree is the Earth', 'Con đang ở trên vật nào: Mặt Trời hay Trái Đất? Dung đang ngồi trên vật nào?', 'Which one are you on: the Sun or the Earth? Which thing is Dung riding?'), // lỗi: đổi vai
        o('Đu quay là Mặt Trăng, cây là Mặt Trời', 'The ride is the Moon, the tree is the Sun', 'Phần cây thì hợp lí. Con đang đứng trên thiên thể nào để ngắm Mặt Trời?', 'The tree part makes sense. From which body are you watching the Sun?'), // lỗi: chọn sai chỗ đứng
        o('Đu quay là Trái Đất, cây là Mặt Trăng', 'The ride is the Earth, the tree is the Moon', 'Phần đu quay thì đúng. Đề đang nói tới vật nào mọc rồi lặn?', 'The ride part is right. Which object does the question say rises and sets?') // lỗi: đọc nhầm đề
      ], 'Trái Đất tự quay một vòng mất khoảng 24 giờ, mang con đi theo. Vì thế con thấy Mặt Trời đi ngang bầu trời.', 'The Earth turns once in about 24 hours and carries you along. That is why you see the Sun cross the sky.'),
      q('q05', 'compute', 'p6-sun-solar-system', 1, 'Lấy 1 AU bằng 150 triệu km. Khi Trái Đất và Thổ tinh thẳng hàng, cùng một phía của Mặt Trời như hình, hai hành tinh cách nhau khoảng bao nhiêu?', 'Take 1 AU as 150 million km. When the Earth and Saturn are in line on the same side of the Sun, as shown, about how far apart are they?', [
        o('1 275 triệu km', '1275 million km', 'Hai hành tinh cách nhau 9,5 − 1 = 8,5 (AU), rồi nhân với 150.', 'They are 9.5 − 1 = 8.5 (AU) apart; then multiply by 150.'),
        o('1 425 triệu km', '1425 million km', 'Số này đo từ Mặt Trời tới Thổ tinh. Con cần đo từ Trái Đất.', 'This is measured from the Sun to Saturn. You need to start from the Earth.'), // lỗi: 9,5 × 150
        o('1 575 triệu km', '1575 million km', 'Số này cộng hai khoảng cách. Trên hình, Trái Đất nằm giữa hay nằm phía bên kia Mặt Trời?', 'This adds the two distances. In the picture, is the Earth in between or on the far side of the Sun?'), // lỗi: 10,5 × 150
        o('8,5 triệu km', '8.5 million km', '8,5 là số AU. Con đổi tiếp ra ki-lô-mét.', '8.5 is the number of AU. Go on and change it into kilometres.') // lỗi: quên đổi đơn vị
      ], '(9,5 − 1) × 150 = 8,5 × 150 = 1 275 (triệu km). Hai hành tinh đi nhanh chậm khác nhau nên khoảng cách này thay đổi.', '(9.5 − 1) × 150 = 8.5 × 150 = 1275 (million km). The two planets move at different rates, so this distance changes.', figAU),
      q('q06', 'what-if', 'p6-sun-solar-system', 2, 'Giả sử có một thiên thể nhỏ đi hết một vòng quanh Mặt Trời trong 1 700 ngày, đường đi gần tròn. Dựa vào bảng, đường đi của nó nằm ở đâu?', 'Suppose a small body takes 1700 days to go once around the Sun on a nearly round path. Using the table, where is its path?', [
        o('Giữa Hoả tinh và Mộc tinh', 'Between Mars and Jupiter', '1 700 ngày lâu hơn 687 ngày và nhanh hơn 4 333 ngày.', '1700 days is longer than 687 and shorter than 4333.'),
        o('Giữa Trái Đất và Hoả tinh', 'Between the Earth and Mars', 'Nếu ở đó thì một vòng phải nằm trong khoảng từ 365 tới 687 ngày.', 'There, one trip would take between 365 and 687 days.'), // lỗi: so nhầm khoảng
        o('Xa Mặt Trời hơn Mộc tinh', 'Farther from the Sun than Jupiter', 'Càng ở xa thì một vòng càng lâu. Con so 1 700 với số của Mộc tinh.', 'The farther out, the longer the trip. Compare 1700 with Jupiter’s number.'), // lỗi: so nhầm với Mộc tinh
        o('Gần Mặt Trời hơn Trái Đất', 'Closer to the Sun than the Earth', 'Ở gần hơn thì đi một vòng mau hơn hay lâu hơn 365 ngày?', 'If it were closer, would one trip be shorter or longer than 365 days?') // lỗi: hiểu ngược quy luật
      ], 'Hành tinh càng ở xa Mặt Trời thì đi hết một vòng càng lâu. Nhờ vậy biết thời gian một vòng là đoán được chỗ của thiên thể.', 'The farther a planet is from the Sun, the longer one trip takes. So knowing the time of one trip tells you roughly where a body is.', figPeriods),
      q('q07', 'what-if', 'p6-moon', 0, 'Từ Trái Đất, ta luôn chỉ thấy một phía của Mặt Trăng. Một xe tự hành chạy bằng pin mặt trời đậu ở phía bên kia. Pin của xe có lúc nào được nạp không?', 'From the Earth we only ever see one side of the Moon. A solar-powered rover is parked on the other side. Will its battery ever be charged?', [
        o('Có, khi phía ấy quay về Mặt Trời', 'Yes, when that side faces the Sun', 'Nửa nào của Mặt Trăng hướng về Mặt Trời thì nửa ấy sáng.', 'Whichever half of the Moon faces the Sun is lit.'),
        o('Không, vì phía ấy lúc nào cũng tối', 'No, because that side is always dark', 'Ta không nhìn thấy phía ấy, nhưng nắng có chiếu tới không? Con nghĩ tới lúc Không Trăng.', 'We cannot see that side, but does sunlight reach it? Think of the New Moon.'), // lỗi: phía không thấy là luôn tối
        o('Có, nhờ ánh sáng của Trái Đất', 'Yes, thanks to light from the Earth', 'Trái Đất có tự phát sáng không? Từ phía bên kia có nhìn thấy Trái Đất không?', 'Does the Earth make its own light? Can the Earth be seen from the other side?'), // lỗi: Trái Đất là nguồn sáng
        o('Không, vì Mặt Trăng tự phát sáng', 'No, because the Moon makes its own light', 'Nếu Mặt Trăng tự phát sáng thì có còn lúc tròn lúc khuyết không?', 'If the Moon made its own light, would we still see phases?') // lỗi: Mặt Trăng tự sáng
      ], 'Lúc Không Trăng, chính phía ta không nhìn thấy lại đang được nắng chiếu. Trên Mặt Trăng, nơi ấy cũng có ngày và đêm.', 'At New Moon, it is the side we cannot see that is in sunlight. That place on the Moon has day and night too.'),
      q('q08', 'find-error', 'p6-moon', 3, 'Lam vẽ trời đêm như hình. Vì sao ngôi sao to không thể nằm ở chỗ Lam vẽ?', 'Lam draws the night sky as shown. Why can the big star not be where Lam drew it?', [
        o('Chỗ ấy vẫn là Mặt Trăng, sẽ che mất sao', 'That spot is still the Moon, which hides the star', 'Trăng khuyết vẫn là khối tròn, chỉ có phần tối ta khó thấy.', 'A crescent Moon is still a round ball; its dark part is just hard to see.'),
        o('Chỗ ấy có bóng Trái Đất nên sao bị tắt', 'The Earth’s shadow falls there and puts the star out', 'Các ngôi sao tự phát sáng. Con nghĩ xem vật nào đang ở phía trước ngôi sao.', 'Stars make their own light. Which object is in front of the star?'), // lỗi: Trăng khuyết do bóng Trái Đất
        o('Sao chỉ hiện ra vào những đêm Không Trăng', 'Stars appear only on nights with no Moon', 'Đêm có Trăng con vẫn thấy sao ở chỗ khác trên trời. Riêng chỗ này có gì?', 'On moonlit nights you still see stars elsewhere. What is special about this spot?'), // lỗi: có Trăng thì không có sao
        o('Sao ở gần ta hơn nên phải vẽ to hơn Trăng', 'Stars are closer, so they must be bigger than the Moon', 'Sao và Mặt Trăng, vật nào ở xa ta hơn rất nhiều? Vật ở gần sẽ che vật ở xa.', 'Which is much farther away, the stars or the Moon? Near things hide far things.') // lỗi: sao gần hơn Mặt Trăng
      ], 'Mặt Trăng luôn tròn, ta chỉ thấy rõ phần được nắng chiếu. Các ngôi sao ở xa hơn Mặt Trăng rất nhiều nên bị phần tối che khuất.', 'The Moon is always round; we clearly see only the sunlit part. Stars are much farther away than the Moon, so its dark part blocks them.', figDraw),
      q('q09', 'compute', 'p6-moon', 1, 'Trăng tròn vào đêm 16 tháng 3 dương lịch. Lần Không Trăng tiếp theo vào khoảng ngày nào? (Tháng 3 có 31 ngày.)', 'The Moon is full on the night of 16 March. Around which date is the next New Moon? (March has 31 days.)', [
        o('Khoảng ngày 31 tháng 3', 'Around 31 March', 'Từ Trăng tròn tới Không Trăng là nửa Tuần Trăng, khoảng 15 ngày.', 'From full Moon to New Moon is half a lunar cycle, about 15 days.'),
        o('Khoảng ngày 23 tháng 3', 'Around 23 March', 'Mới qua một phần tư Tuần Trăng. Khi ấy còn thấy bao nhiêu phần mặt Trăng sáng?', 'Only a quarter of the cycle has passed. How much of the Moon is still lit then?'), // lỗi: 16 + 7
        o('Khoảng ngày 14 tháng 4', 'Around 14 April', 'Số này cộng cả một Tuần Trăng. Lúc ấy Mặt Trăng trở lại pha nào?', 'This adds a whole lunar cycle. Which phase is the Moon back to?'), // lỗi: 16 + 29,5
        o('Khoảng ngày 19 tháng 3', 'Around 19 March', 'Mới ba ngày sau rằm, Trăng còn gần tròn. Nửa Tuần Trăng dài mấy ngày?', 'Only three days after full, the Moon is still nearly round. How many days is half a cycle?') // lỗi: tưởng pha đổi rất nhanh
      ], 'Một Tuần Trăng dài khoảng 29,5 ngày, một nửa là khoảng 15 ngày. 16 + 15 = 31.', 'A lunar cycle is about 29.5 days, so half of it is about 15 days. 16 + 15 = 31.'),
      q('q10', 'explain', 'p6-moon', 0, 'Tối nay nhìn về hướng nam, con thấy Trăng như hình. Mấy tối tới Trăng thay đổi thế nào?', 'Looking south tonight you see the Moon as shown. How will it change over the next few nights?', [
        o('Khuyết dần, vẫn sáng bên trái', 'It shrinks, still lit on the left', 'Mép phải đã tối, tức là rằm vừa qua.', 'The right edge is dark, so the full Moon has just passed.'),
        o('Tròn dần rồi thành Trăng tròn', 'It grows until it is a full Moon', 'Trước rằm thì mép nào còn tối? Con so với hình.', 'Before the full Moon, which edge is still dark? Compare with the picture.'), // lỗi: nhầm trước rằm với sau rằm
        o('Khuyết dần, chuyển sang sáng bên phải', 'It shrinks, but becomes lit on the right', 'Phần khuyết dần thì đúng. Phần tối đang lấn từ bên nào sang?', 'Shrinking is right. From which side is the dark part spreading?'), // lỗi: nhầm bên sáng
        o('Giữ nguyên hình này tới cuối tháng', 'It keeps this shape to the end of the month', 'Mặt Trăng có dừng lại trên đường đi quanh Trái Đất không?', 'Does the Moon stop on its way around the Earth?') // lỗi: hình Trăng không đổi mỗi đêm
      ], 'Sau rằm, phần tối lấn dần từ bên phải sang, phần sáng còn lại ở bên trái cho tới Không Trăng.', 'After the full Moon, the dark part spreads from the right, and the lit part stays on the left until the New Moon.', figTonight),
      q('q11', 'real-world', 'p6-moon', 2, 'Chập tối 28 tháng Chạp âm lịch, cả nhà đi chợ hoa về, trời không mây mà không thấy Trăng. Vì sao?', 'Early in the evening on the 28th day of the last lunar month, a family comes home from the flower market. The sky is clear, but there is no Moon. Why?', [
        o('Sắp Không Trăng, nửa sáng gần như quay đi', 'It is almost New Moon: the lit half is turned away', 'Cuối tháng âm, Trăng chỉ còn mảnh mỏng, hiện ra lúc gần sáng.', 'Near the end of a lunar month only a thin crescent is left, seen just before dawn.'),
        o('Bóng Trái Đất đang che kín cả Mặt Trăng', 'The Earth’s shadow is covering the whole Moon', 'Bóng Trái Đất chỉ có thể chạm Mặt Trăng vào đêm Trăng tròn. Hôm nay là ngày nào?', 'The Earth’s shadow can reach the Moon only at full Moon. What day is it today?'), // lỗi: lẫn với nguyệt thực
        o('Mùa đông, Mặt Trăng ngừng phản chiếu nắng', 'In winter the Moon stops reflecting sunlight', 'Rằm tháng Chạp vẫn là mùa đông mà Trăng sáng rõ. Con xét ngày âm lịch.', 'The Moon was bright in the middle of this same winter month. Think about the lunar date.'), // lỗi: gán cho mùa
        o('Mặt Trăng đã bay ra rất xa Trái Đất', 'The Moon has flown far away from the Earth', 'Mặt Trăng vẫn đi quanh Trái Đất. Con nghĩ xem nửa sáng của nó đang quay về phía nào.', 'The Moon still circles the Earth. Which way is its lit half facing?') // lỗi: Trăng mất vì ở xa
      ], 'Mùng 1 là Không Trăng nên mấy đêm sát Tết trời rất tối. Đi đường buổi tối, con đi cùng người lớn và mang đèn.', 'The first lunar day is New Moon, so the nights just before Tet are very dark. Walk with an adult and carry a light.'),
      q('q12', 'connect', 'p6-moon', 1, 'Trong phòng tối, đèn làm Mặt Trời, con làm Trái Đất, quả bóng làm Mặt Trăng. Con đứng như hình và giơ bóng cao hơn đầu để không bị người con che. Con thấy quả bóng giống pha nào?', 'In a dark room a lamp is the Sun, you are the Earth and a ball is the Moon. You stand as shown and hold the ball above your head so that you do not block the light. Which phase does the ball look like?', [
        o('Trăng tròn', 'Full Moon', 'Cả nửa sáng của quả bóng quay về phía con.', 'The whole lit half of the ball faces you.'),
        o('Không Trăng', 'New Moon', 'Pha ấy có khi quả bóng ở giữa con và đèn. Con xem lại vị trí trong hình.', 'That happens when the ball is between you and the lamp. Look at the positions again.'), // lỗi: nhầm vị trí
        o('Bán nguyệt sáng bên phải', 'Half Moon, lit on the right', 'Muốn thấy một nửa sáng thì đèn phải ở phía bên. Trong hình đèn ở đâu so với con?', 'To see half of it lit, the lamp must be to one side. Where is the lamp here?'), // lỗi: không xét hướng đèn
        o('Bán nguyệt sáng bên trái', 'Half Moon, lit on the left', 'Đèn ở bên trái hình, nhưng so với con thì đèn ở phía nào?', 'The lamp is on the left of the picture, but where is it relative to you?') // lỗi: lấy trái, phải trên hình
      ], 'Trái Đất nằm giữa Mặt Trời và Mặt Trăng thì ta thấy Trăng tròn. Nếu người con che ánh đèn, quả bóng tối đi, giống nguyệt thực.', 'When the Earth is between the Sun and the Moon, we see a full Moon. If your body blocks the lamp, the ball goes dark, like a lunar eclipse.', figModel),
      q('q13', 'compute', 'p6-earth-moon-scale', 0, 'Đi một vòng quanh Trái Đất theo xích đạo dài khoảng 40 000 km. Từ Trái Đất tới Mặt Trăng trung bình khoảng 384 000 km. Quãng đường ấy bằng khoảng bao nhiêu vòng quanh Trái Đất?', 'One trip around the Earth along the equator is about 40000 km. From the Earth to the Moon is about 384000 km on average. About how many trips around the Earth is that?', [
        o('Gần 10 vòng', 'Nearly 10 trips', '384 000 : 40 000 = 9,6.', '384000 : 40000 = 9.6.'),
        o('Khoảng 30 vòng', 'About 30 trips', '30 là số lần so với bề rộng Trái Đất. Đề đang so với một vòng quanh Trái Đất.', '30 is the number of Earth widths. The question compares with a trip around the Earth.'), // lỗi: dùng tỉ số 30
        o('Gần 100 vòng', 'Nearly 100 trips', 'Con đếm lại số chữ số 0 khi chia nhé.', 'Count the zeros again when you divide.'), // lỗi: chia sai số 0
        o('Khoảng 1 vòng', 'About 1 trip', 'Con so 384 000 với 40 000: số nào lớn hơn, lớn hơn mấy lần?', 'Compare 384000 with 40000: which is larger, and by how many times?') // lỗi: chia sai số 0
      ], '384 000 : 40 000 = 9,6, gần 10 vòng. Mặt Trăng ở xa hơn nhiều so với hình thường vẽ trong sách.', '384000 : 40000 = 9.6, nearly 10 trips. The Moon is much farther away than pictures in books usually show.'),
      q('q14', 'find-error', 'p6-earth-moon-scale', 3, 'Nga làm đèn ngủ: Trái Đất rộng 15 cm, Mặt Trăng rộng 4 cm, treo cách nhau 45 cm. Con lấy khoảng cách thật bằng 30 lần bề rộng Trái Đất. Vì sao Nga nên ghi thêm “Khoảng cách không đúng tỉ lệ”?', 'Nga makes a night light: the Earth is 15 cm wide, the Moon 4 cm wide, hung 45 cm apart. Take the real distance as 30 times the width of the Earth. Why should Nga add the note “Distance not to scale”?', [
        o('Vì đúng tỉ lệ thì phải treo cách 4,5 m', 'To scale, they should be 4.5 m apart', '15 × 30 = 450 (cm), tức là 4,5 m.', '15 × 30 = 450 (cm), which is 4.5 m.'),
        o('Vì đúng tỉ lệ thì phải treo cách 1,2 m', 'To scale, they should be 1.2 m apart', 'Số này lấy bề rộng Mặt Trăng nhân 30. Tỉ số 30 đi với bề rộng của vật nào?', 'This multiplies the Moon’s width by 30. Whose width goes with the ratio 30?'), // lỗi: 4 × 30
        o('Vì đúng tỉ lệ thì phải treo cách 30 cm', 'To scale, they should be 30 cm apart', '30 là số lần, không phải số xăng-ti-mét.', '30 is a number of times, not of centimetres.'), // lỗi: coi 30 là cm
        o('Vì đúng tỉ lệ thì phải treo cách 4 cm', 'To scale, they should be 4 cm apart', 'Con đang dùng tỉ số kích thước. Đề hỏi về khoảng cách.', 'That uses the size ratio. The question is about distance.') // lỗi: 15 × 0,27
      ], 'Cỡ hai quả thì gần đúng: 15 × 0,27 ≈ 4 (cm). Còn khoảng cách đúng phải dài hơn cả căn phòng nhỏ, nên Nga ghi chú là phải.', 'The sizes are about right: 15 × 0.27 ≈ 4 (cm). But the true distance is longer than a small room, so the note makes sense.')
    ] },
    { title: { vi: 'Phần 3 · Ôn Chương VII–IX', en: 'Part 3 · Review of Chapters VII–IX' }, items: [
      q('q15', 'real-world', 'b6-protists-fungi', 2, 'Hè nóng, Lâm đi giày kín cả ngày, tất ướt mồ hôi, kẽ chân bị ngứa vì nấm da. Ngoài việc báo người lớn, việc nào giúp nấm khó mọc hơn?', 'On hot summer days Lam wears closed shoes all day with sweaty socks, and the skin between the toes itches because of a fungus. Besides telling an adult, what makes it harder for the fungus to grow?', [
        o('Lau khô kẽ chân, thay tất khô', 'Dry between the toes, change to dry socks', 'Nấm hay mọc ở chỗ ẩm. Chân khô thì nấm khó mọc.', 'Fungi like damp places. On dry feet they grow less well.'),
        o('Đi tiếp đôi tất ấy cho chân quen', 'Keep the same socks on to get used to it', 'Đôi tất ấy đang ướt hay khô? Con nhớ lại nấm mốc hay mọc ở đâu.', 'Are those socks wet or dry? Recall where mould likes to grow.'), // lỗi: không nối nấm với ẩm
        o('Dùng chung khăn lau chân với em', 'Share a foot towel with a younger brother', 'Nấm da có thể lây qua đồ dùng chung. Con tìm cách làm kẽ chân khô ráo.', 'Skin fungus can spread on shared things. Find a way to keep the toes dry.'), // lỗi: không biết nấm da lây
        o('Ngâm chân trong nước ấm cả buổi', 'Soak the feet in warm water for hours', 'Ngâm lâu thì kẽ chân ẩm hơn hay khô hơn?', 'After a long soak, is the skin damper or drier?') // lỗi: nghĩ nước làm sạch nấm
      ], 'Nấm mốc hay nấm da đều dễ mọc ở nơi ấm và ẩm. Giữ khô, dùng khăn riêng là cách phòng đơn giản.', 'Mould and skin fungi both grow easily where it is warm and damp. Keeping dry and using your own towel are simple ways to prevent them.'),
      q('q16', 'explain', 'b6-plants', 3, 'Cây vạn tuế trước sân đình không bao giờ ra hoa. Hạt của nó nằm lộ ra ngoài, không có quả bọc. Cây thuộc nhóm thực vật nào?', 'The sago palm in front of the village hall never has flowers. Its seeds lie in the open, not inside a fruit. Which plant group is it in?', [
        o('Hạt trần', 'Conifers and their kin (gymnosperms)', 'Có hạt, mà hạt nằm lộ ra ngoài.', 'It has seeds, and the seeds lie bare.'),
        o('Hạt kín', 'Flowering plants (angiosperms)', 'Nhóm này có hoa và hạt nằm trong quả. Con đọc lại hai dấu hiệu của cây.', 'This group has flowers and seeds inside a fruit. Read the two signs again.'), // lỗi: có hạt là hạt kín
        o('Dương xỉ', 'Ferns and their close relatives', 'Lá vạn tuế trông hơi giống, nhưng nhóm này có tạo ra hạt không?', 'The leaves look a bit alike, but does this group make seeds?'), // lỗi: xếp theo dáng lá
        o('Rêu', 'Mosses, the tiny plants on damp walls', 'Nhóm này rất nhỏ, không có mạch dẫn và không có hạt. Con tìm nhóm có hạt.', 'These are tiny, without vessels or seeds. Look for a group with seeds.') // lỗi: không hoa là rêu
      ], 'Con xếp theo cách sinh sản: có hạt thì xét tiếp hạt lộ ra hay nằm trong quả. Vạn tuế cùng nhóm với cây thông.', 'Sort by how plants reproduce: if there are seeds, check whether they are bare or in a fruit. The sago palm is in the same group as pines.'),
      q('q17', 'explain', 'b6-animals', 0, 'Cá cóc Tam Đảo có bốn chân, da ẩm không có vảy. Con non sống dưới nước và thở bằng mang, con lớn thở bằng phổi và qua da. Nó thuộc nhóm nào?', 'The Tam Dao newt has four legs and damp skin without scales. Its young live in water and breathe with gills; adults breathe with lungs and through the skin. Which group is it in?', [
        o('Lưỡng cư', 'Amphibians', 'Da ẩm, lúc nhỏ ở nước, lớn lên thở được trên cạn, giống ếch.', 'Damp skin, a young stage in water and adults that breathe air, like frogs.'),
        o('Cá', 'Fish', 'Tên có chữ “cá”, nhưng con lớn thở bằng gì và có mấy chân?', 'The young have gills, but what do the adults breathe with, and how many legs do they have?'), // lỗi: xếp theo tên
        o('Bò sát', 'Reptiles', 'Nhóm này cũng nhiều con có bốn chân. Nhưng da của chúng khô hay ẩm?', 'Many of these have four legs too. But is their skin dry or damp?'), // lỗi: bốn chân bò là bò sát
        o('Thú', 'Mammals', 'Con vật này có lông mao và nuôi con bằng sữa không?', 'Does this animal have hair and feed its young with milk?') // lỗi: bốn chân là thú
      ], 'Muốn xếp nhóm động vật có xương sống, con xem lớp da và cách thở. Cá cóc Tam Đảo là loài quý hiếm, cần được bảo vệ.', 'To group animals with backbones, look at the skin and how they breathe. The Tam Dao newt is rare and needs protection.'),
      q('q18', 'real-world', 'b6-biodiversity', 1, 'Trên đường đi chơi, nhà Hải ghé một quán có món thịt thú rừng bị săn bắt trái phép. Nhà Hải nên làm gì?', 'On a trip, Hai’s family stops at a restaurant that serves meat from illegally hunted wild animals. What should they do?', [
        o('Không ăn, và báo cho kiểm lâm', 'Refuse it and tell the forest rangers', 'Không ai mua thì người ta bớt săn bắt.', 'If nobody buys, there is less hunting.'),
        o('Ăn một lần cho biết rồi thôi', 'Try it just once to see what it is like', 'Nếu ai cũng nghĩ “chỉ một lần” thì thú rừng sẽ ra sao?', 'If everyone thinks “just once”, what happens to wild animals?'), // lỗi: một lần không hại
        o('Vẫn ăn, vì con thú đã chết rồi', 'Eat it, as the animal is dead anyway', 'Quán bán hết thì họ có tìm mua thêm không?', 'Once it is sold out, will the restaurant want more?'), // lỗi: không thấy mua dẫn tới săn
        o('Mua con còn sống về nuôi ở nhà', 'Buy a live one and keep it at home', 'Mua về nuôi thì người bán vẫn có tiền để săn tiếp. Con chọn cách không tạo thêm người mua.', 'Buying it still pays the hunters. Choose a way that does not add another buyer.') // lỗi: mua là cứu
      ], 'Săn bắt, mua bán thú rừng làm nhiều loài giảm nhanh. Không mua, không ăn là việc nhà nào cũng làm được.', 'Hunting and trading wild animals makes many species shrink fast. Not buying and not eating them is something every family can do.'),
      q('q19', 'compute', 'p6-spring', 2, 'Lò xo dài 14 cm lúc chưa treo gì. Treo 200 g, nó dài 18 cm. Muốn lò xo dài 24 cm thì phải treo bao nhiêu gam? (Lò xo chưa quá giới hạn đàn hồi.)', 'A spring is 14 cm long with nothing on it. With 200 g it is 18 cm long. How many grams must hang on it to make it 24 cm long? (It stays within its elastic limit.)', [
        o('500 g', '500 g', 'Treo 200 g dãn 4 cm, vậy mỗi 1 cm ứng với 50 g. Cần dãn 10 cm.', '200 g stretches it 4 cm, so each 1 cm needs 50 g. It must stretch 10 cm.'),
        o('300 g', '300 g', 'Số này chỉ tính từ 18 cm tới 24 cm. Con tính độ dãn từ lúc chưa treo gì.', 'This counts only from 18 cm to 24 cm. Count the stretch from the empty spring.'), // lỗi: 6 × 50
        o('1 200 g', '1200 g', 'Số này lấy cả chiều dài 24 cm. Con trừ chiều dài ban đầu trước.', 'This uses the whole 24 cm. Take away the starting length first.'), // lỗi: 24 × 50
        o('1 000 g', '1000 g', 'Số này coi mỗi 1 cm ứng với 100 g. Con tính lại: 200 g làm lò xo dãn mấy xăng-ti-mét?', 'This treats 1 cm as 100 g. Work it out again: how many centimetres does 200 g add?') // lỗi: 10 × 100
      ], 'Độ dãn cần có là 24 − 14 = 10 (cm). Mỗi 1 cm ứng với 200 : 4 = 50 (g), nên treo 10 × 50 = 500 (g).', 'The stretch needed is 24 − 14 = 10 (cm). Each 1 cm needs 200 : 4 = 50 (g), so hang 10 × 50 = 500 (g).'),
      q('q20', 'compute', 'p6-weight-gravity', 3, 'Chiếc xô rỗng có khối lượng 1,2 kg, trong xô có 8 kg cát. Lấy số niutơn bằng 10 lần số kilôgam. Trọng lượng của cả xô cát khoảng bao nhiêu?', 'An empty bucket has a mass of 1.2 kg and holds 8 kg of sand. Take newtons as 10 times kilograms. About how much does the full bucket weigh?', [
        o('92 N', '92 N', 'Khối lượng cả xô là 1,2 + 8 = 9,2 (kg), rồi nhân với 10.', 'The total mass is 1.2 + 8 = 9.2 (kg); then multiply by 10.'),
        o('80 N', '80 N', 'Số này mới tính phần cát. Trái Đất có hút chiếc xô không?', 'This counts only the sand. Does the Earth pull on the bucket too?'), // lỗi: quên xô
        o('9,2 N', '9.2 N', '9,2 là số kilôgam. Con đổi tiếp sang niutơn.', '9.2 is the number of kilograms. Go on and change it into newtons.'), // lỗi: quên nhân 10
        o('68 N', '68 N', 'Số này trừ khối lượng xô đi. Xô nằm trong hay ngoài thứ con phải nhấc lên?', 'This takes the bucket away. Is the bucket part of what you lift, or not?') // lỗi: (8 − 1,2) × 10
      ], '(1,2 + 8) × 10 = 92 (N). Muốn nhấc xô lên, con phải kéo một lực ít nhất bằng trọng lượng của nó.', '(1.2 + 8) × 10 = 92 (N). To lift the bucket you must pull with at least a force equal to its weight.'),
      q('q21', 'explain', 'p6-friction-drag', 1, 'Con bóp phanh khi xe đạp đang chạy, hai má phanh ép vào vành bánh đang quay. Giữa má phanh và vành có lực nào, để làm gì?', 'You brake while your bicycle is moving, and the two brake pads press on the turning rim. Which force acts between the pads and the rim, and what does it do?', [
        o('Ma sát trượt, làm bánh quay chậm lại', 'Sliding friction, which slows the wheel', 'Vành bánh đang trượt qua má phanh nên bị cản lại.', 'The rim slides past the pads and is held back.'),
        o('Ma sát nghỉ, làm bánh quay nhanh hơn', 'Static friction, which speeds the wheel up', 'Vành bánh có đang trượt qua má phanh không? Bóp phanh thì xe nhanh lên hay chậm đi?', 'Is the rim sliding past the pads? When you brake, do you go faster or slower?'), // lỗi: nhầm loại và tác dụng
        o('Lực cản của nước, làm xe chậm lại', 'Water drag, which slows the bicycle', 'Tác dụng thì hợp lí. Nhưng chỗ má phanh chạm vành là hai vật rắn hay là nước?', 'The effect is right. But where the pads touch the rim, is it two solids or water?'), // lỗi: lẫn ma sát với lực cản
        o('Trọng lượng, làm xe bám vào mặt đường', 'Weight, which makes the bicycle grip the road', 'Trọng lượng kéo xe thẳng xuống. Con xét đúng chỗ má phanh chạm vành.', 'Weight pulls the bicycle straight down. Look at the exact place where pads touch the rim.') // lỗi: lẫn với trọng lượng
      ], 'Ma sát ở phanh là ma sát có ích. Phanh lâu thì má phanh và vành nóng lên, vì động năng của xe chuyển thành nhiệt.', 'Friction in brakes is useful. After long braking the pads and rim get hot, because the bicycle’s kinetic energy turns into heat.'),
      q('q22', 'explain', 'p6-energy-forms', 0, 'Tiếng trống trường vang lên, tấm kính cửa sổ gần đó rung nhẹ. Dạng năng lượng nào đã truyền từ trống tới tấm kính?', 'The school drum booms and a nearby window pane shakes slightly. Which form of energy travelled from the drum to the pane?', [
        o('Năng lượng âm', 'Sound energy', 'Mặt trống rung phát ra âm thanh, âm thanh làm tấm kính rung theo.', 'The vibrating drum skin makes sound, and the sound makes the pane shake.'),
        o('Quang năng', 'Light energy', 'Mặt trống có phát sáng không? Con nghĩ xem tai con nhận được gì.', 'Does the drum skin give off light? What do your ears receive?'), // lỗi: nhầm dạng năng lượng
        o('Hoá năng', 'Chemical energy', 'Dạng này dự trữ trong thức ăn, pin, nhiên liệu. Trống đã phát ra thứ gì?', 'This is stored in food, batteries and fuels. What did the drum send out?'), // lỗi: nhầm dạng năng lượng
        o('Thế năng hấp dẫn', 'Gravitational energy', 'Dạng này có ở vật nằm trên cao. Tấm kính có đổi độ cao không?', 'Things high up have this. Did the pane change its height?') // lỗi: nhầm dạng năng lượng
      ], 'Tay đánh trống truyền năng lượng cho mặt trống, mặt trống lại truyền năng lượng âm đi khắp nơi, tới cả tai con.', 'The drummer passes energy to the drum skin, which sends sound energy all around, even to your ears.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 52, 54, 55 · 30 × 150 = 4 500 triệu km
    { id: 'tl1', points: 1.5, review: 'p6-sun-solar-system',
      prompt: { vi: '**Bài 1** (1,5 điểm). Câu lạc bộ thiên văn làm bảng về bốn thiên thể trong Hệ Mặt Trời, hai tên được thay bằng chữ P và Q.\na) P là thiên thể nào? Nó là ngôi sao, hành tinh hay vệ tinh?\nb) Q là ngôi sao, hành tinh hay vệ tinh? Vì sao?\nc) Trong bốn thiên thể, những thiên thể nào không tự phát sáng? Vì sao ta vẫn nhìn thấy chúng qua ống nhòm hoặc kính thiên văn?\nd) Lấy 1 AU bằng 150 triệu km. Hải Vương tinh cách P khoảng bao nhiêu ki-lô-mét?\ne) Mộc tinh hay Hải Vương tinh đi hết một vòng quanh P lâu hơn? Vì sao?\nf) Hệ Mặt Trời nằm ở đâu trong Ngân Hà?',
        en: '**Problem 1** (1.5 points). An astronomy club makes a table of four bodies in the Solar System; two names are replaced by the letters P and Q.\na) Which body is P? Is it a star, a planet or a moon?\nb) Is Q a star, a planet or a moon? Why?\nc) Which of the four bodies do not make their own light? Why can we still see them through binoculars or a telescope?\nd) Take 1 AU as 150 million km. About how many kilometres is Neptune from P?\ne) Which takes longer to go once around P, Jupiter or Neptune? Why?\nf) Where in the Milky Way is the Solar System?' },
      solution: { vi: '• a) P là **Mặt Trời**, một ngôi sao (0,25 điểm)\n• b) Q là **vệ tinh**, vì nó quay quanh một hành tinh (0,25 điểm)\n• c) Mộc tinh, Hải Vương tinh và Q. Ta thấy chúng vì chúng phản chiếu ánh sáng Mặt Trời (0,25 điểm)\n• d) 30 × 150 = **4 500 triệu km** (0,25 điểm)\n• e) **Hải Vương tinh**, vì hành tinh càng ở xa Mặt Trời thì đi hết một vòng càng lâu (0,25 điểm)\n• f) Nằm trong chiếc đĩa của Ngân Hà, khá xa tâm (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hoặc đúng tên mà thiếu lí do, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**. Con nhớ không bao giờ nhìn thẳng vào Mặt Trời, kể cả qua ống nhòm.',
        en: '• a) P is **the Sun**, a star (0.25 pts)\n• b) Q is **a moon**, because it goes around a planet (0.25 pts)\n• c) Jupiter, Neptune and Q. We see them because they reflect sunlight (0.25 pts)\n• d) 30 × 150 = **4500 million km** (0.25 pts)\n• e) **Neptune**, because the farther a planet is from the Sun, the longer one trip takes (0.25 pts)\n• f) Inside the disc of the Milky Way, quite far from its centre (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas, or right names without reasons, is **Partly right**; one idea at most is **Not yet right**. Remember never to look straight at the Sun, not even through binoculars.' },
      figure: figBodies },
    // tl2 · Bài 50, 51 · 40 + 35 = 75; 40 − 10 = 30; 75 − 30 = 45
    { id: 'tl2', points: 1.5, review: 'p6-energy-saving',
      prompt: { vi: '**Bài 2** (1,5 điểm). Biểu đồ ghi số điện một làng dùng trong một ngày, lấy từ ba nguồn (giả sử).\na) Nguồn nào không tái tạo? Vì sao gọi như vậy?\nb) Hai nguồn tái tạo cho tất cả bao nhiêu số điện? Bằng mấy phần tổng số điện của làng?\nc) Một hôm lặng gió, điện gió chỉ còn 10 số. Làng vẫn dùng như cũ thì phải lấy thêm bao nhiêu số điện từ nguồn khác?\nd) Nếu mỗi ngày cả làng tiết kiệm được 30 số điện và bớt hết vào phần điện than thì điện than còn bao nhiêu?\ne) Dùng ít điện than hơn thì có hai ích lợi nào?\nf) Nêu hai việc con có thể làm ở nhà để tiết kiệm điện.',
        en: '**Problem 2** (1.5 points). The chart shows the units of electricity a village uses in a day, from three sources (made-up data).\na) Which source is not renewable? Why is it called that?\nb) How many units do the two renewable sources give in total? What fraction of the village’s electricity is that?\nc) On a day with little wind, wind power gives only 10 units. If the village uses the same amount, how many extra units must come from other sources?\nd) If the village saves 30 units a day, all taken off the coal power, how many units of coal power are left?\ne) What are two benefits of using less coal power?\nf) Name two things you can do at home to save electricity.' },
      solution: { vi: '• a) **Than đá**, vì cần hàng triệu năm mới hình thành, dùng mãi sẽ hết (0,25 điểm)\n• b) 40 + 35 = **75 số điện**. Cả làng dùng 75 + 75 = 150, nên bằng **một nửa** (0,25 điểm)\n• c) Phải lấy thêm 40 − 10 = **30 số điện** (0,25 điểm)\n• d) Điện than còn 75 − 30 = **45 số điện** (0,25 điểm)\n• e) Ví dụ: bớt khói bụi làm bẩn không khí, giữ lại than cho sau này, đỡ tốn tiền (nêu đủ hai) (0,25 điểm)\n• f) Ví dụ: tắt đèn, quạt khi ra khỏi phòng; phơi đồ ngoài nắng; không mở tủ lạnh lâu (nêu đủ hai) (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) **Coal**, because it takes millions of years to form and will run out (0.25 pts)\n• b) 40 + 35 = **75 units**. The village uses 75 + 75 = 150, so that is **one half** (0.25 pts)\n• c) It needs 40 − 10 = **30 units** more (0.25 pts)\n• d) Coal power left: 75 − 30 = **45 units** (0.25 pts)\n• e) For example: less smoke and dust in the air, coal kept for later, lower bills (any two) (0.25 pts)\n• f) For example: turn off lights and fans when leaving a room; dry clothes in the sun; do not keep the fridge open (any two) (0.25 pts)\n• Mark yourself: all six ideas is **All right**; two to five ideas is **Partly right**; one idea at most is **Not yet right**.' },
      figure: figPower }
  ];

  KL.mockExams.register({
    id: 'khtn6-t5', course: 'khtn6', grade: 6, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Khoa học tự nhiên 6', en: 'May practice test · Grade 6 science' },
    scope: { vi: 'Chương IX · Năng lượng tái tạo, tiết kiệm năng lượng (Bài 50, 51); Chương X · Trái Đất và bầu trời (Bài 52–55); ôn Chương VII–IX', en: 'Chapter IX · Renewable energy, saving energy (Lessons 50, 51); Chapter X · The Earth and the sky (Lessons 52–55); review of Chapters VII–IX' },
    intro: [{ vi: 'Đề có 22 câu trắc nghiệm và 2 bài tự luận. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'There are 22 multiple-choice questions and 2 written problems. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

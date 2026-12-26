/* Thi thử tháng 4 · Khoa học tự nhiên 8 (Kết nối tri thức): Chương VII, phần sau (Bài 35–40): hệ bài tiết, môi trường trong cơ thể,
 * hệ thần kinh và giác quan, hệ nội tiết, da và điều hoà thân nhiệt, sinh sản ở người.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q02, q03, q05, q06, q07, q10, q11, q14, q17, q18, q20.
 * tests/exams-khtn8-t4.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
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
  function dec(n, d) { return n.toFixed(d).replace('.', ','); }

  /* ---------- q02: đường đi của nước trong thận ---------- */
  var figKidney = (function () {
    var s = rect(12, 100, 108, 46, '#fecaca', RED, 'box', 8) + label(66, 123, 'Cầu thận', 'Filter') + arrow(122, 123, 148, 123, INK, 'flow') + rect(150, 100, 106, 46, '#fef3c7', AMBER, 'box', 8) + label(203, 123, 'Ống thận', 'Tubule') + arrow(258, 123, 282, 123, INK, 'flow');
    s += rect(284, 100, 106, 46, '#fef9c3', AMBER, 'box', 8) + label(337, 123, 'Nước tiểu', 'Urine') + rect(150, 16, 106, 42, '#fee2e2', RED, 'box', 8) + label(203, 37, 'Máu', 'Blood') + arrow(203, 98, 203, 62, BLUE, 'back') + label(216, 79, 'Trả nước về', 'Water back', { anchor: 'start', color: BLUE });
    return fig(166, s, 'Sơ đồ: dịch lọc từ cầu thận vào ống thận. Ở ống thận có mũi tên trả nước về máu, phần còn lại đi tiếp thành nước tiểu.',
      'A diagram: filtered fluid goes from the filter (glomerulus) into the tubule. An arrow shows water going back from the tubule to the blood; the rest goes on to become urine.');
  })();

  /* ---------- q03: gam muối trong bốn món ---------- */
  var figSalt = fig(256, table([14, 250, 386], [16, 60, 104, 148, 192, 236], [
    [['Món ăn tối', 'Dinner dish'], ['Muối', 'Salt']], [['Rau và đậu hấp', 'Steamed veg, tofu'], ['0,9 g', '0.9 g']], [['Canh dưa chua', 'Pickle soup'], ['1,8 g', '1.8 g']], [['Cá kho mặn', 'Salty braised fish'], ['2,4 g', '2.4 g']], [['Mì gói cả gói', 'Instant noodles'], ['3,5 g', '3.5 g']]
  ]), 'Bảng lượng muối của bốn món: rau và đậu hấp 0,9 g; canh dưa chua 1,8 g; cá kho mặn 2,4 g; mì gói cả gói 3,5 g.',
  'A table of salt in four dishes: steamed vegetables and tofu 0.9 g; pickle soup 1.8 g; salty braised fish 2.4 g; a whole pack of instant noodles 3.5 g.');

  /* ---------- q05: pH máu trong ngày, 0,01 = 12 đơn vị ---------- */
  var PH = [[6, 7.39], [10, 7.41], [14, 7.40], [18, 7.38]];
  var figPh = (function () {
    var X = function (h) { return 100 + (h - 6) * 22; }, Y = function (v) { return 184 - (v - 7.35) * 1200; };
    var s = rect(74, Y(7.45), 312, 120, '#dcfce7', null, 'band') + line(74, 44, 74, 206) + line(74, 206, 386, 206);
    [7.35, 7.45].forEach(function (v) { s += line(68, Y(v), 386, Y(v), GREEN, 2, 'tick') + label(64, Y(v), dec(v, 2), v.toFixed(2), { anchor: 'end' }); });
    s += path(PH.map(function (p, i) { return (i ? 'L' : 'M') + f(X(p[0])) + ',' + f(Y(p[1])); }).join(' '), 'none', BLUE, 3, 'curve');
    PH.forEach(function (p) { s += circle(X(p[0]), Y(p[1]), 5, BLUE, null, 'dot') + label(X(p[0]), Y(p[1]) - 20, dec(p[1], 2), p[1].toFixed(2), { color: BLUE }) + label(X(p[0]), 226, p[0] + ' h'); });
    s += label(14, 20, 'pH máu', 'Blood pH', { anchor: 'start' });
    return fig(250, s, 'Đồ thị pH máu của một người khoẻ: 6 giờ 7,39; 10 giờ 7,41; 14 giờ 7,40; 18 giờ 7,38. Dải màu từ 7,35 tới 7,45.',
      'A graph of a healthy person’s blood pH: 7.39 at 6 h, 7.41 at 10 h, 7.40 at 14 h, 7.38 at 18 h. The coloured band runs from 7.35 to 7.45.');
  })();

  /* ---------- q06: hai phiếu uric acid của cùng một người đàn ông ---------- */
  var figSlips = fig(168, table([10, 128, 236, 390], [16, 60, 104, 148], [
    [['Phòng đo', 'Lab'], ['Kết quả', 'Result'], ['Khoảng', 'Range']], [['M (nay)', 'M (now)'], '412', '200–430'], [['N (cũ)', 'N (old)'], '398', '210–405']
  ]), 'Bảng kết quả uric acid, đơn vị μmol/L. Phòng M, đo hôm nay: 412, khoảng tham khảo 200–430. Phòng N, phiếu cũ: 398, khoảng tham khảo 210–405.',
  'A table of uric acid results in μmol/L. Lab M, today: 412, reference range 200–430. Lab N, old slip: 398, reference range 210–405.');

  /* ---------- q07: đường huyết của hai người, 1 mmol/L = 22 đơn vị ---------- */
  var SUGAR = { A: [4.8, 7.4, 6.0, 4.9], B: [5.9, 10.2, 9.6, 8.8] };
  var figSugar = (function () {
    var X = function (h) { return 70 + h * 92; }, Y = function (v) { return 236 - (v - 3) * 22; }, s = line(40, 40, 40, 236) + line(40, 236, 388, 236) + label(12, 22, 'Glucose máu (mmol/L)', 'Blood glucose (mmol/L)', { anchor: 'start' });
    [['A', BLUE, 20], ['B', RED, -18]].forEach(function (c) {
      s += path(SUGAR[c[0]].map(function (v, h) { return (h ? 'L' : 'M') + f(X(h)) + ',' + f(Y(v)); }).join(' '), 'none', c[1], 3, 'curve-' + c[0]);
      SUGAR[c[0]].forEach(function (v, h) { s += circle(X(h), Y(v), 5, c[1], null, 'dot-' + c[0]) + label(X(h) - (h || c[2] > 0 ? 0 : 8), Y(v) + c[2], dec(v, 1), v.toFixed(1), { color: c[1] }); });
      s += label(374, Y(SUGAR[c[0]][3]), c[0], '', { color: c[1] });
    });
    [0, 1, 2, 3].forEach(function (h) { s += line(X(h), 236, X(h), 242) + label(X(h), 256, h + ' h'); });
    return fig(280, s, 'Đồ thị đường huyết (mmol/L) lúc bắt đầu ăn, sau 1, 2 và 3 giờ. Người A: 4,8; 7,4; 6,0; 4,9. Người B: 5,9; 10,2; 9,6; 8,8.',
      'A graph of blood glucose (mmol/L) at the start of a meal and after 1, 2 and 3 hours. Person A: 4.8, 7.4, 6.0, 4.9. Person B: 5.9, 10.2, 9.6, 8.8.');
  })();

  /* ---------- q10: mắt nhìn từ bên cạnh, ánh sáng đi từ trái sang ---------- */
  var figEye = (function () {
    var s = circle(200, 116, 82, '#fff', INK, 'ball') + path('M130,74 Q92,116 130,158', '#e0f2fe', INK, 3, 'cornea') + '<ellipse class="lens" cx="146" cy="116" rx="12" ry="30" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="3"/>';
    s += line(133, 72, 137, 94, AMBER, 6, 'iris') + line(133, 160, 137, 138, AMBER, 6, 'iris') + path('M236,50 A74,74 0 0 1 236,182', 'none', RED, 5, 'retina') + path('M278,128 L332,150 M274,144 L326,166', 'none', AMBER, 4, 'nerve');
    s += arrow(26, 116, 88, 116, AMBER, 'light') + label(16, 94, 'Ánh sáng', 'Light', { anchor: 'start', color: AMBER });
    [[1, 76, 184, 112, 132], [2, 176, 224, 148, 142], [3, 318, 50, 260, 76], [4, 364, 130, 326, 152]].forEach(function (m) { s += line(m[1], m[2], m[3], m[4], SOFT, 2, 'lead') + circle(m[1], m[2], 15, '#fff', BLUE, 'mark') + label(m[1], m[2], String(m[0]), '', { color: BLUE }); });
    return fig(250, s, 'Mắt vẽ đơn giản, ánh sáng vào từ bên trái. Số 1: lớp trong suốt cong ở phía trước cùng. Số 2: khối trong suốt hình bầu dục ngay sau con ngươi. Số 3: lớp lót mặt trong phía sau. Số 4: bó dây đi ra phía sau mắt.',
      'A simple eye with light entering from the left. Number 1: the clear curved layer at the very front. Number 2: the clear oval body just behind the pupil. Number 3: the layer lining the back. Number 4: the bundle leaving the back of the eye.');
  })();

  /* ---------- q11: giờ ngủ và số lỗi, 1 lỗi = 12 đơn vị ---------- */
  var figSleep = (function () {
    var Y = 214, s = '';
    [[9, 3], [8, 4], [6, 9], [5, 13]].forEach(function (b, i) { var x = 42 + i * 86; s += rect(x, Y - b[1] * 12, 54, b[1] * 12, '#bfdbfe', BLUE, 'errors') + label(x + 27, Y - b[1] * 12 - 16, String(b[1])) + label(x + 27, Y + 20, b[0] + ' h'); });
    s += line(26, Y, 384, Y, INK, 3) + label(14, 20, 'Số lỗi sai', 'Mistakes', { anchor: 'start' }) + label(200, 264, 'Số giờ ngủ đêm trước', 'Hours of sleep the night before');
    return fig(288, s, 'Biểu đồ số lỗi sai theo số giờ ngủ đêm trước: 9 giờ 3 lỗi, 8 giờ 4 lỗi, 6 giờ 9 lỗi, 5 giờ 13 lỗi.',
      'A chart of mistakes by hours of sleep the night before: 9 hours 3 mistakes, 8 hours 4, 6 hours 9, 5 hours 13.');
  })();

  /* ---------- q14: tỉ lệ người bị bướu cổ, 1% = 5 đơn vị ---------- */
  var figGoitre = (function () {
    var Y = 214, s = '';
    [[0, 30], [5, 20], [10, 9]].forEach(function (b, i) { var x = 50 + i * 114; s += rect(x, Y - b[1] * 5, 66, b[1] * 5, '#bbf7d0', GREEN, 'goitre') + label(x + 33, Y - b[1] * 5 - 16, b[1] + '%') + label(x + 33, Y + 20, 'Năm ' + b[0], 'Year ' + b[0]); });
    s += line(30, Y, 380, Y, INK, 3) + label(14, 20, 'Người bị bướu cổ', 'People with goitre', { anchor: 'start' });
    return fig(248, s, 'Biểu đồ tỉ lệ người bị bướu cổ ở một vùng: năm 0 là 30%, năm 5 là 20%, năm 10 là 9%.', 'A chart of people with goitre in one area: 30% in year 0, 20% in year 5, 9% in year 10.');
  })();

  /* ---------- q17: phản ứng của một người trong bốn phòng ---------- */
  var figRooms = fig(256, table([10, 88, 236, 316, 390], [16, 60, 104, 148, 192, 236], [
    [['Phòng', 'Room'], ['Mạch dưới da', 'Skin vessels'], ['Mồ hôi', 'Sweat'], ['Run', 'Shiver']],
    ['1', ['Co', 'Narrow'], ['Không', 'No'], ['Không', 'No']], ['2', ['Dãn', 'Wide'], ['Nhiều', 'Lots'], ['Không', 'No']], ['3', ['Bình thường', 'Normal'], ['Ít', 'Little'], ['Không', 'No']], ['4', ['Co', 'Narrow'], ['Không', 'No'], ['Có', 'Yes']]
  ]), 'Bảng phản ứng của một người. Phòng 1: mạch dưới da co, không mồ hôi, không run. Phòng 2: mạch dãn, nhiều mồ hôi, không run. Phòng 3: mạch bình thường, ít mồ hôi, không run. Phòng 4: mạch co, không mồ hôi, có run.',
  'A table of one person’s responses. Room 1: skin vessels narrow, no sweat, no shivering. Room 2: vessels wide, lots of sweat, no shivering. Room 3: vessels normal, little sweat, no shivering. Room 4: vessels narrow, no sweat, shivering.');

  /* ---------- q18: bản kế hoạch đá bóng ngày nóng ---------- */
  var figPlan = fig(292, table([14, 60, 386], [16, 60, 116, 172, 228, 284], [
    ['', ['Kế hoạch', 'Plan']],
    ['1', ['Đá lúc chiều mát,', 'Play in the late,', 'sân có bóng cây', 'cooler afternoon, in shade']], ['2', ['Hết mỗi hiệp thì nghỉ', 'After each half, rest', 'và uống nước', 'and drink water']],
    ['3', ['Mặc áo mưa nilông', 'Wear a plastic raincoat', 'cho ra nhiều mồ hôi', 'to sweat more']], ['4', ['Ai nóng ran, nói lẫn:', 'Anyone hot and confused:', 'gọi người lớn, 115', 'call an adult and 115']]
  ]), 'Bản kế hoạch bốn dòng. 1: đá lúc chiều mát, sân có bóng cây. 2: hết mỗi hiệp thì nghỉ và uống nước. 3: mặc áo mưa nilông cho ra nhiều mồ hôi. 4: ai nóng ran, nói lẫn thì gọi người lớn và 115.',
  'A four-line plan. 1: play in the cooler late afternoon, in shade. 2: after each half, rest and drink water. 3: wear a plastic raincoat to sweat more. 4: if anyone is very hot and confused, call an adult and 115.');

  /* ---------- q20: trục ngày 15–21 ---------- */
  var figDays = (function () {
    var X = function (d) { return 56 + (d - 15) * 48; }, s = line(X(15), 104, X(21), 104, INK, 4);
    for (var d = 15; d <= 21; d++) s += line(X(d), 96, X(d), 112, INK, 3, 'day') + label(X(d), 130, String(d));
    s += circle(X(15), 104, 8, BLUE, null, 'event') + circle(X(21), 104, 8, GREEN, null, 'event') + line(X(15), 92, X(15), 58, BLUE, 2) + line(X(21), 92, X(21), 72, GREEN, 2);
    s += label(14, 42, 'Thụ tinh', 'Fertilised', { anchor: 'start', color: BLUE }) + label(388, 30, 'Phôi bám vào', 'Embryo attaches', { anchor: 'end', color: GREEN }) + label(388, 54, 'niêm mạc tử cung', 'to womb lining', { anchor: 'end', color: GREEN }) + label(200, 160, 'Ngày của chu kì', 'Day of the cycle');
    return fig(184, s, 'Trục thời gian từ ngày 15 tới ngày 21 của chu kì. Ngày 15: thụ tinh. Ngày 21: phôi bám vào niêm mạc tử cung.', 'A timeline from day 15 to day 21 of the cycle. Day 15: fertilisation. Day 21: the embryo attaches to the lining of the womb.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Bài tiết và môi trường trong cơ thể (Bài 35, 36)', en: 'Part 1 · Excretion and the internal environment (Lessons 35, 36)' }, items: [
      // q01 · thông hiểu
      q('q01', 'explain', 'b8-excretion', 1,
        'Bác Năm bị suy thận. Bác sĩ dặn bác ăn thật nhạt và chỉ uống nước theo mức đã cho. Vì sao phải dặn như vậy?',
        'Mr Nam has kidney failure. The doctor tells him to eat very little salt and drink only a set amount of water. Why?',
        [
          o('Thận yếu khó thải bớt muối và nước dư', 'Weak kidneys cannot easily remove extra salt and water', 'Bình thường thận đưa phần dư ra theo nước tiểu. Thận yếu thì phần dư ứ lại.', 'Healthy kidneys pass the extra out in urine. Weak ones let it build up.'),
          o('Muối và nước làm bóng đái ngừng lọc máu', 'Salt and water stop the bladder from filtering blood', 'Bóng đái không lọc máu, chỉ chứa nước tiểu. Con nhớ lại cơ quan nào lọc.', 'The bladder does not filter blood; it only stores urine. Recall which organ filters.'),
          o('Người suy thận không cần nước và muối nữa', 'People with kidney failure no longer need water or salt', 'Ai cũng cần cả hai, vì vậy bác sĩ mới cho một mức chứ không cấm. Con nghĩ về phần dư.', 'Everyone needs both, which is why there is a set amount, not a ban. Think about the extra.'),
          o('Phổi phải thải thay hết muối và nước cho thận', 'The lungs must remove all the salt and water instead', 'Phổi thải CO₂ và chút hơi nước, không thải được muối. Con xem lại việc của từng cơ quan.', 'Lungs remove CO₂ and a little water vapour, not salt. Check the job of each organ.')
        ],
        'Thận giữ lượng nước và muối trong máu ở mức vừa. Lời dặn này dành cho người bệnh, theo bác sĩ. Người khoẻ thì uống đủ nước và ăn vừa mặn.',
        'Kidneys keep the water and salt in blood at the right level. This advice is for a patient, from a doctor. Healthy people should drink enough water and go easy on salt.'),
      // q02 · vận dụng · trả về ít thì nước tiểu nhiều
      q('q02', 'what-if', 'b8-excretion', 3,
        'Giả sử một loại thuốc bác sĩ kê làm ống thận trả nước về máu ít đi, còn cầu thận vẫn lọc như cũ. Lượng nước tiểu sẽ thế nào?',
        'Suppose a medicine prescribed by a doctor makes the tubules return less water to the blood, while the filters work as before. What happens to the amount of urine?',
        [
          o('Tăng lên, vì nước ở lại trong ống nhiều hơn', 'It goes up, as more water stays in the tubule', 'Nước vào ống vẫn chừng ấy, về máu ít hơn thì đi tiếp nhiều hơn.', 'As much water enters the tubule, less goes back, so more carries on.'),
          o('Giảm xuống, vì máu lấy lại nước nhiều hơn', 'It goes down, as blood takes back more water', 'Đề nói nước trả về máu ít đi. Con đọc lại rồi nhìn mũi tên xanh.', 'The question says less water goes back. Read it again and look at the blue arrow.'),
          o('Không đổi, vì cầu thận vẫn lọc như trước', 'It stays the same, as the filters work as before', 'Cầu thận mới là chặng đầu. Con xét tiếp chuyện xảy ra ở ống thận.', 'The filter is only the first stage. Look at what happens in the tubule.'),
          o('Hết hẳn, vì ống thận không tạo nước tiểu nữa', 'It stops, as the tubules no longer make urine', 'Ống thận vẫn nhận dịch lọc và chỉ trả nước về ít hơn. Con theo dõi phần nước còn lại.', 'The tubule still receives fluid and just returns less water. Follow the water that is left.')
        ],
        'Nước tiểu = dịch lọc − phần đã trả về máu. Thuốc như vậy có thật, nhưng chỉ dùng khi bác sĩ kê.',
        'Urine = filtered fluid − what goes back to the blood. Such medicines exist, but only take them when a doctor prescribes them.', figKidney),
      // q03 · vận dụng · 5 − 1,6 − 2,1 = 1,3 g
      q('q03', 'compute', 'b8-excretion', 0,
        'Để bảo vệ thận, bác sĩ khuyên bố của Mi ăn dưới 5 g muối mỗi ngày. Hôm nay bữa sáng đã có 1,6 g, bữa trưa 2,1 g (giả sử). Buổi tối bố chọn được món nào trong bảng?',
        'To protect the kidneys, a doctor tells Mi’s dad to eat less than 5 g of salt a day. Today breakfast had 1.6 g and lunch 2.1 g (made-up). Which dish in the table can Dad choose for dinner?',
        [
          o('Rau và đậu hấp', 'Steamed vegetables and tofu', 'Còn lại chưa tới 5 − 1,6 − 2,1 = 1,3 g, món này có 0,9 g.', 'Less than 5 − 1.6 − 2.1 = 1.3 g is left, and this dish has 0.9 g.'),
          o('Canh dưa chua', 'Pickle soup', 'Cộng cả ba bữa thì vượt mức một chút. Con cộng lại hai bữa trước rồi mới chọn.', 'All three meals together go slightly over. Add up the first two meals before choosing.'),
          o('Cá kho mặn', 'Salty braised fish', 'Con thử cộng lượng muối ở cả ba bữa rồi so với 5 g.', 'Try adding the salt from all three meals and compare with 5 g.'),
          o('Mì gói cả gói', 'A whole pack of instant noodles', 'Số này nhỏ hơn 5 g, nhưng mức ấy là cho cả ngày. Con tính cả hai bữa đã ăn.', 'This is less than 5 g, but the limit is for the whole day. Count the two meals already eaten.')
        ],
        'Mức muối tính cho cả ngày nên phải trừ phần đã ăn. Ăn vừa mặn giúp giữ huyết áp và thận khoẻ.',
        'The limit covers the whole day, so subtract what has been eaten. Going easy on salt is good for blood pressure and kidneys.', figSalt),
      // q04 · nhận biết
      q('q04', 'explain', 'b8-homeostasis', 2,
        'Con vừa uống một cốc nước. Khi nào thì nước đó thật sự vào môi trường trong của cơ thể?',
        'You have just drunk a glass of water. When does that water really enter your body’s internal environment?',
        [
          o('Khi nước thấm qua thành ruột vào máu', 'When it passes through the gut wall into the blood', 'Môi trường trong gồm máu, nước mô và bạch huyết.', 'The internal environment is blood, tissue fluid and lymph.'),
          o('Ngay khi nước chạm vào lưỡi trong miệng', 'As soon as it touches the tongue in the mouth', 'Khoang miệng vẫn thông với bên ngoài. Con nhớ lại ba chất dịch của môi trường trong.', 'The mouth is still open to the outside. Recall the three fluids of the internal environment.'),
          o('Khi nước xuống tới dạ dày và nằm ở đó', 'When it reaches the stomach and stays there', 'Lòng dạ dày là chỗ trống trong ống tiêu hoá, chưa phải máu hay nước mô.', 'The stomach space is inside the digestive tube; it is not blood or tissue fluid.'),
          o('Khi nước đã ra khỏi cơ thể theo mồ hôi', 'When it has left the body as sweat', 'Lúc này nước đã rời cơ thể. Con tìm lúc nước bắt đầu ở quanh tế bào.', 'By now it has left the body. Find when the water starts to surround the cells.')
        ],
        'Ống tiêu hoá là một đường ống xuyên qua cơ thể. Chỉ khi chất được hấp thụ qua thành ống vào máu, chất ấy mới ở trong môi trường trong.',
        'The digestive tract is a tube running through the body. A substance is in the internal environment only once it has been absorbed through the wall into the blood.'),
      // q05 · đọc đồ thị
      q('q05', 'explain', 'b8-homeostasis', 1,
        'Đồ thị ghi pH máu của một người khoẻ trong một ngày (số giả sử). Dải màu là khoảng bình thường. Nhận xét nào đúng?',
        'The graph shows a healthy person’s blood pH during one day (made-up numbers). The coloured band is the normal range. Which statement is right?',
        [
          o('pH thay đổi rất ít và luôn nằm trong khoảng', 'The pH changes very little and stays in the range', 'Số cao nhất và thấp nhất chỉ cách nhau 0,03, đều nằm trong dải màu.', 'The highest and lowest differ by only 0.03, and all are inside the band.'),
          o('pH đứng yên một số, vì cơ thể khoẻ mạnh', 'The pH stays at one number, as the person is healthy', 'Bốn điểm trên đồ thị không cùng một số. Con đọc lại từng điểm.', 'The four points are not the same number. Read each one again.'),
          o('Lúc 10 giờ máu có tính acid, vì pH tăng', 'At 10 h the blood is acidic, as the pH rises', 'pH tăng là bớt acid. Con so các số trên đồ thị với mốc trung tính 7.', 'A rising pH means less acid. Compare the numbers with neutral, 7.'),
          o('pH giảm liên tục từ sáng tới tối trong ngày', 'The pH falls all the time from morning to evening', 'Con so điểm 6 giờ với điểm 10 giờ xem đường đi lên hay đi xuống.', 'Compare the points at 6 h and 10 h: does the line go up or down?')
        ],
        'Cân bằng môi trường trong không có nghĩa là đứng yên. Các chỉ số dao động nhẹ quanh một mức, còn cơ thể luôn điều chỉnh.',
        'Homeostasis does not mean standing still. Values move slightly around a level while the body keeps adjusting.', figPh),
      // q06 · vận dụng · 412 so với 200–430
      q('q06', 'real-world', 'b8-homeostasis', 2,
        'Bố của Khang đo uric acid ở phòng xét nghiệm M được 412 μmol/L. Khang còn giữ phiếu cũ của phòng N (số giả sử). Phải so 412 với khoảng nào?',
        'Khang’s dad has a uric acid result of 412 μmol/L from lab M. Khang also has an old slip from lab N (made-up numbers). Which range should 412 be compared with?',
        [
          o('200–430, vì đó là khoảng của phòng đã đo', '200–430, the range of the lab that tested it', '412 nằm trong khoảng này. Kết quả vẫn nên để bác sĩ xem.', '412 is inside this range. A doctor should still read the result.'),
          o('210–405, vì phiếu này có trước nên chuẩn hơn', '210–405, as the older slip is more reliable', 'Khoảng này đi với máy và cách đo của phòng khác. Con xem hôm nay đo ở phòng nào.', 'This range goes with another lab’s machines and method. Check which lab did today’s test.'),
          o('200–405, lấy số nhỏ nhất của cả hai phiếu', '200–405, using the lower number from each slip', 'Ghép số của hai phòng thì ra một khoảng không phòng nào dùng. Con chọn trọn một hàng.', 'Mixing two labs gives a range that neither uses. Choose one whole row.'),
          o('Không cần so, chỉ cần thấp hơn lần trước', 'No range: it only has to be lower than last time', 'So với lần trước chưa cho biết có nằm trong khoảng hay không. Con xem cột cuối của bảng.', 'Comparing with last time does not show whether it is in range. Look at the last column.')
        ],
        'Mỗi phòng xét nghiệm có khoảng tham khảo hơi khác, in ngay trên phiếu. Con đọc giúp bố được, còn kết luận về sức khoẻ thì hỏi bác sĩ.',
        'Each lab has a slightly different reference range, printed on its own slip. You can help Dad read it, but leave conclusions about health to a doctor.', figSlips),
      // q07 · đọc đồ thị, không chẩn đoán
      q('q07', 'explain', 'b8-homeostasis', 0,
        'Hai người lớn ăn hai suất cơm giống hệt nhau. Đồ thị ghi đường huyết của họ trong 3 giờ (số giả sử). Nhận xét nào đúng với đồ thị?',
        'Two adults eat the same meal. The graph shows their blood glucose over 3 hours (made-up numbers). Which statement fits the graph?',
        [
          o('Sau 3 giờ, A đã về gần mức đầu, B thì chưa', 'After 3 hours A is near the starting level, B is not', 'A từ 4,8 lên rồi về 4,9. B từ 5,9, sau 3 giờ vẫn còn 8,8.', 'A starts at 4.8 and returns to 4.9. B starts at 5.9 and is still at 8.8.'),
          o('B chắc chắn mắc bệnh, vì có lần đo trên 10', 'B is certainly ill, as one reading is above 10', 'Một lần đo chưa đủ để nói ai có bệnh. Con chỉ nêu điều nhìn thấy trên đường B.', 'One set of readings cannot show that someone is ill. Say only what you can see on line B.'),
          o('Đường huyết của A không đổi trong suốt 3 giờ', 'A’s glucose does not change at all in 3 hours', 'Đường A cũng đi lên rồi mới đi xuống. Con đọc số lúc 1 giờ.', 'Line A also goes up before it comes down. Read the value at 1 hour.'),
          o('Cả hai người đều cao nhất vào lúc 3 giờ', 'Both people are highest at 3 hours', 'Con tìm điểm cao nhất của mỗi đường rồi dóng xuống trục giờ.', 'Find the highest point of each line and read down to the time axis.')
        ],
        'Ăn xong đường huyết tăng, rồi cơ thể đưa về gần mức cũ. Người B nên hỏi bác sĩ để được đo lại đúng cách, không tự đoán bệnh.',
        'Blood glucose rises after a meal, then the body brings it back. Person B should ask a doctor for proper tests, not guess at an illness.', figSugar)
    ] },
    { title: { vi: 'Phần 2 · Thần kinh, giác quan và hormone (Bài 37, 38)', en: 'Part 2 · Nerves, senses and hormones (Lessons 37, 38)' }, items: [
      // q08 · thông hiểu
      q('q08', 'explain', 'b8-nerves-senses', 3,
        'Chơi bắt thước: bạn thả cây thước, con nhìn thấy thì chụp lại. Lần nào thước cũng rơi được một đoạn rồi con mới bắt được. Vì sao?',
        'In the ruler-drop game, a friend lets go of a ruler and you grab it when you see it fall. It always drops a little before you catch it. Why?',
        [
          o('Tín hiệu cần thời gian đi từ mắt qua não tới tay', 'The signal needs time to go from eye to brain to hand', 'Mắt nhận hình ảnh, não quyết định, rồi lệnh mới xuống cơ tay.', 'The eye sees, the brain decides, and only then does the order reach the hand.'),
          o('Mắt tự ra lệnh cho tay nên tay chưa kịp nghe', 'The eye orders the hand itself, so the hand is late', 'Mắt chỉ tiếp nhận rồi báo đi. Con tìm nơi xử lí thông tin và quyết định.', 'The eye only receives and reports. Find where information is processed and decided on.'),
          o('Tuỷ sống ra lệnh trước, não không hề tham gia', 'The spinal cord gives the order without the brain', 'Đây là hành động có ý thức, khác với rụt tay khi chạm vật nóng. Con xem lại hai đường ấy.', 'This is a conscious action, unlike pulling away from something hot. Compare the two paths.'),
          o('Hormone phải theo máu từ mắt xuống tới bàn tay', 'A hormone must travel in blood from eye to hand', 'Đường máu mất tới vài giây thì thước đã rơi hẳn. Con nghĩ về đường truyền nhanh hơn.', 'Blood would take seconds and the ruler would be gone. Think of the faster route.')
        ],
        'Đường đi: mắt → dây thần kinh thị giác → não → tuỷ sống và dây vận động → cơ tay. Tập nhiều thì con bắt nhanh hơn, nhưng thời gian ấy không bao giờ bằng 0.',
        'The path: eye → optic nerve → brain → spinal cord and motor nerves → hand muscles. Practice makes you quicker, but the time is never zero.'),
      // q09 · thông hiểu
      q('q09', 'what-if', 'b8-nerves-senses', 2,
        'Ngoáy tai bằng que nhọn, một người bị thủng một lỗ ở màng nhĩ và thấy nghe kém đi. Khâu nào bị ảnh hưởng trước tiên?',
        'Someone pokes a sharp stick in the ear, makes a hole in the eardrum and hears less well. Which step is affected first?',
        [
          o('Truyền rung động từ màng nhĩ vào xương tai', 'Passing vibration from the eardrum to the ear bones', 'Màng bị thủng thì rung yếu hơn, nên xương tai nhận được ít rung động hơn.', 'A torn eardrum vibrates more weakly, so the ear bones receive less.'),
          o('Đổi rung động thành xung thần kinh ở tai trong', 'Turning vibration into nerve impulses in the inner ear', 'Tai trong nằm sâu hơn và vẫn còn tốt. Con lần theo đường âm thanh từ ngoài vào.', 'The inner ear lies deeper and is still fine. Follow the sound from the outside in.'),
          o('Dẫn xung thần kinh từ tai lên tới não', 'Carrying nerve impulses from the ear to the brain', 'Khâu này ở phía sau ốc tai. Con xem que nhọn làm hỏng phần nào.', 'This step comes after the cochlea. Check which part the stick damaged.'),
          o('Hứng âm thanh từ bên ngoài vào ống tai', 'Collecting sound from outside into the ear canal', 'Việc này do vành tai làm, và vành tai không bị thương. Con đi tiếp vào trong.', 'The outer ear does this and it was not hurt. Move further in.')
        ],
        'Đừng đưa vật nhọn vào tai. Tai đau, chảy dịch hay bỗng nghe kém thì con báo ngay người lớn để đi khám.',
        'Never put sharp things in your ears. If an ear hurts, leaks fluid or suddenly hears less, tell an adult at once and see a doctor.'),
      // q10 · nhận biết trên hình · thể thuỷ tinh
      q('q10', 'real-world', 'b8-nerves-senses', 1,
        'Mắt bà của Hân mờ dần. Bác sĩ nói phần trong suốt nằm ngay sau con ngươi đã bị đục, cần mổ để thay bằng một thấu kính nhân tạo. Đó là số mấy trong hình?',
        'Han’s grandmother sees less and less clearly. The doctor says the clear part just behind the pupil has gone cloudy and will be replaced with an artificial lens. Which number is it?',
        [
          o('Số 2', 'Number 2', 'Đó là thể thuỷ tinh, phần cùng giác mạc hội tụ ánh sáng lên màng lưới.', 'It is the lens, which works with the cornea to focus light on the retina.'),
          o('Số 1', 'Number 1', 'Phần này cũng trong suốt nhưng nằm phía trước con ngươi. Con đọc lại vị trí bác sĩ nói.', 'This is clear too, but it is in front of the pupil. Read the position again.'),
          o('Số 3', 'Number 3', 'Phần này ở tận phía sau mắt, là nơi nhận ảnh. Con tìm phần ngay sau con ngươi.', 'This is at the very back, where the image forms. Find the part just behind the pupil.'),
          o('Số 4', 'Number 4', 'Phần này dẫn xung thần kinh ra khỏi mắt, không phải một thấu kính. Con lần theo ánh sáng.', 'This carries impulses out of the eye and is not a lens. Follow the light.')
        ],
        'Ánh sáng qua giác mạc (1), con ngươi, thể thuỷ tinh (2) tới màng lưới (3), rồi xung đi theo dây thần kinh (4). Ai thấy mắt mờ đi thì nên đi khám.',
        'Light passes the cornea (1), the pupil and the lens (2) to the retina (3); impulses then leave along the nerve (4). Anyone whose sight gets blurry should see a doctor.', figEye),
      // q11 · đọc biểu đồ
      q('q11', 'explain', 'b8-nerves-senses', 3,
        'Bốn nhóm học sinh cùng làm một bài đếm chữ cái. Biểu đồ ghi số lỗi trung bình theo số giờ ngủ đêm trước (số giả sử). Rút ra được điều gì?',
        'Four groups of pupils do the same letter-counting task. The chart shows average mistakes by hours of sleep the night before (made-up numbers). What can we conclude?',
        [
          o('Trong bốn nhóm này, ngủ ít hơn thì sai nhiều hơn', 'In these four groups, less sleep came with more mistakes', 'Từ 9 xuống 5 giờ ngủ, số lỗi tăng từ 3 lên 13.', 'From 9 down to 5 hours of sleep, mistakes rise from 3 to 13.'),
          o('Ngủ càng nhiều giờ thì số lỗi sai càng tăng lên', 'The more hours of sleep, the more mistakes there are', 'Con nhìn lại nhóm ngủ 9 giờ xem cột cao hay thấp.', 'Look at the 9-hour group again: is its bar tall or short?'),
          o('Giờ ngủ không liên quan gì tới số lỗi của các nhóm', 'Sleep has nothing to do with the mistakes', 'Nếu không liên quan thì các cột phải gần bằng nhau. Con so cột đầu với cột cuối.', 'If so, the bars would be about equal. Compare the first with the last.'),
          o('Chỉ cần ngủ đủ 9 giờ là không bao giờ làm sai', 'With 9 hours of sleep you never make mistakes', 'Nhóm ngủ 9 giờ vẫn có lỗi. Con đọc lại con số trên cột ấy.', 'The 9-hour group still made some. Read the number on that bar.')
        ],
        'Ngủ đủ giúp não tập trung và ghi nhớ. Bốn nhóm là số liệu nhỏ, nên con chỉ nói về những nhóm này thôi.',
        'Enough sleep helps the brain focus and remember. Four groups are a small set of data, so speak only about these groups.', figSleep),
      // q12 · nhận biết · GH
      q('q12', 'what-if', 'b8-hormones', 0,
        'Giả sử tuyến yên của một em nhỏ tiết quá ít hormone tăng trưởng (GH) trong nhiều năm mà không được chữa. Điều gì dễ xảy ra nhất?',
        'Suppose a young child’s pituitary gland makes too little growth hormone (GH) for many years without treatment. What is most likely?',
        [
          o('Em cao chậm hơn nhiều so với trẻ cùng tuổi', 'The child grows much more slowly than others the same age', 'GH của tuyến yên giúp xương và cơ thể lớn lên trong nhiều năm.', 'GH from the pituitary helps bones and the body to grow over many years.'),
          o('Cổ của em to dần ra vì thiếu iodine trong bữa ăn', 'The child’s neck swells from a lack of iodine in food', 'Đó là chuyện của tuyến giáp. Con nhớ lại việc của tuyến yên.', 'That is about the thyroid gland. Recall the job of the pituitary.'),
          o('Em không rụt tay lại được khi chạm vật nóng', 'The child cannot pull away from hot things', 'Rụt tay là phản xạ thần kinh. Con nghĩ về việc kéo dài nhiều năm.', 'Pulling away is a nerve reflex. Think about something that takes years.'),
          o('Em không tiêu hoá được tinh bột trong cơm', 'The child cannot digest the starch in rice', 'Tiêu hoá tinh bột cần enzyme trong nước bọt và ruột. Con dựa vào tên của hormone.', 'Digesting starch needs enzymes in saliva and the gut. Use the name of the hormone.')
        ],
        'Mỗi người cao một khác, phần lớn đều bình thường. Nếu lo về chiều cao, con nói với bố mẹ để hỏi bác sĩ, không tự uống thuốc tăng chiều cao.',
        'People differ in height, and most are perfectly normal. If you are worried, tell your parents so they can ask a doctor; never take “height pills” on your own.'),
      // q13 · thông hiểu · tế bào đích
      q('q13', 'connect', 'b8-hormones', 1,
        'Loa xã phát tin cho cả làng nghe: “Mời các nhà nuôi vịt đi tiêm phòng cho vịt.” Chỉ nhà nuôi vịt làm theo. Chuyện này giống cách hormone hoạt động ở điểm nào?',
        'The village loudspeaker tells everyone: “Duck owners, please have your ducks vaccinated.” Only duck owners act. How is this like the way hormones work?',
        [
          o('Hormone đi khắp cơ thể, chỉ tế bào đích đáp ứng', 'Hormones go everywhere, but only target cells respond', 'Tiếng loa giống dòng máu, nhà nuôi vịt giống tế bào có chỗ nhận hormone ấy.', 'The loudspeaker is like the blood; duck owners are like cells with the right receptors.'),
          o('Hormone chỉ được máu chở tới đúng một cơ quan', 'Blood carries a hormone to just one organ', 'Tiếng loa vang tới mọi nhà. Con nghĩ xem dòng máu có chọn đường không.', 'The loudspeaker reaches every house. Does the blood choose where to go?'),
          o('Hormone truyền theo dây riêng tới từng cơ quan', 'Hormones run along a private wire to each organ', 'Đường dây riêng hợp với xung thần kinh hơn. Loa thì phát chung cho cả làng.', 'A private wire is more like nerve impulses. A loudspeaker speaks to everyone.'),
          o('Hormone làm mọi tế bào phản ứng giống hệt nhau', 'Hormones make every cell react in the same way', 'Trong làng, nhà không nuôi vịt có làm gì đâu. Con xem lại ai làm theo.', 'Houses without ducks do nothing. Look again at who acts.')
        ],
        'Hormone theo máu tới mọi nơi, nhưng chỉ tế bào có chỗ nhận hợp với hormone đó mới đáp ứng.',
        'Hormones reach everywhere in the blood, but only cells with a matching receptor respond.'),
      // q14 · đọc biểu đồ · 30 → 20 → 9
      q('q14', 'explain', 'b8-hormones', 3,
        'Ở một vùng núi, từ năm 0 mọi nhà chuyển sang dùng muối iodine, những điều khác gần như không đổi (số giả sử). Biểu đồ gợi ý điều gì?',
        'In a mountain area, every home switched to iodised salt in year 0, while other things hardly changed (made-up numbers). What does the chart suggest?',
        [
          o('Thiếu iodine có thể là một nguyên nhân gây bướu cổ ở đây', 'Lack of iodine may be one cause of goitre here', 'Có thêm iodine thì tỉ lệ giảm dần. Vẫn còn 9%, nên có thể còn nguyên nhân khác.', 'With more iodine the share fell. As 9% remain, there may be other causes.'),
          o('Thiếu iodine là nguyên nhân duy nhất của mọi ca bướu cổ', 'Lack of iodine is the only cause of every goitre', 'Nếu vậy thì sau nhiều năm tỉ lệ phải gần bằng 0. Con đọc cột cuối.', 'If so, the share would be close to 0 after many years. Read the last bar.'),
          o('Muối iodine làm nhiều người bị bướu cổ hơn lúc trước', 'Iodised salt gave more people goitre than before', 'Con xem các cột cao dần hay thấp dần sau năm 0.', 'See whether the bars get taller or shorter after year 0.'),
          o('Ăn càng nhiều muối iodine thì càng nhanh khỏi bệnh', 'The more iodised salt you eat, the faster you recover', 'Biểu đồ không so người ăn nhiều với người ăn ít. Ăn mặn còn hại thận và huyết áp.', 'The chart does not compare large and small amounts. Too much salt also harms kidneys and blood pressure.')
        ],
        'Tuyến giáp cần iodine để tạo hormone TH. Dùng muối iodine nhưng vẫn ăn vừa mặn. Thấy cổ to ra thì đi khám.',
        'The thyroid needs iodine to make the hormone TH. Use iodised salt but still go easy on salt. If a neck looks swollen, see a doctor.', figGoitre)
    ] },
    { title: { vi: 'Phần 3 · Da và điều hoà thân nhiệt (Bài 39)', en: 'Part 3 · Skin and body temperature (Lesson 39)' }, items: [
      // q15 · nhận biết
      q('q15', 'explain', 'b8-skin-temperature', 2,
        'Con ngâm mình trong bể bơi cả tiếng mà nước không tràn vào trong cơ thể. Phần nào của da giúp việc này nhiều nhất?',
        'You stay in a swimming pool for an hour, yet water does not flood into your body. Which part of the skin helps most with this?',
        [
          o('Lớp biểu bì, che kín ở ngoài cùng', 'The epidermis, the outermost cover', 'Lớp ngoài cùng chắn nước và vi khuẩn, giữ cho bên trong không mất nước.', 'The outermost layer keeps out water and germs and stops the inside drying out.'),
          o('Tuyến mồ hôi, đẩy nước ra liên tục', 'Sweat glands, which keep pushing water out', 'Tuyến mồ hôi giúp làm mát, không phải bơm nước. Con tìm lớp chạm vào nước đầu tiên.', 'Sweat glands help you cool; they are not pumps. Find the layer that meets the water first.'),
          o('Lớp mỡ dưới da, hút hết nước vào', 'The fat layer, which soaks up the water', 'Lớp này nằm sâu nhất, để đệm và giữ ấm. Con nghĩ xem lớp nào ở ngoài.', 'This is the deepest layer, for padding and warmth. Think about which layer is outside.'),
          o('Các sợi lông, giữ cho nước ở xa da', 'The hairs, which hold the water away', 'Lông thưa, nước vẫn chạm vào da. Con tìm lớp che kín khắp người.', 'Hairs are sparse and water still touches the skin. Find what covers you completely.')
        ],
        'Biểu bì gồm nhiều lớp tế bào xếp sát nhau. Vì vậy chỗ da bị trầy cần được rửa sạch và che lại.',
        'The epidermis is many layers of tightly packed cells. That is why a graze should be cleaned and covered.'),
      // q16 · tìm lỗi sai
      q('q16', 'find-error', 'b8-skin-temperature', 0,
        'Trời rét căm, một chú nói: “Uống rượu cho ấm người.” Rượu làm mạch máu dưới da dãn ra. Vì sao lời khuyên này nguy hiểm?',
        'On a freezing day a man says: “Drink alcohol to keep warm.” Alcohol makes the blood vessels under the skin widen. Why is this dangerous?',
        [
          o('Máu ra sát da nhiều hơn nên cơ thể mất nhiệt nhanh', 'More blood near the skin makes the body lose heat faster', 'Người uống thấy da nóng, trong khi nhiệt bên trong đang thoát ra ngoài.', 'The skin feels warm while heat from inside escapes.'),
          o('Mạch dãn làm máu ngừng chảy tới da nên da bị lạnh', 'Wide vessels stop blood reaching the skin, so it gets cold', 'Mạch dãn thì máu chảy qua nhiều hơn. Con nghĩ xem máu mang theo gì.', 'Wider vessels let more blood through. Think about what the blood carries.'),
          o('Rượu làm cơ thể tạo thêm quá nhiều nhiệt nên bị sốt', 'Alcohol makes the body produce too much heat, giving a fever', 'Đề chỉ nói mạch dưới da dãn ra. Con xét khi đó nhiệt đi vào hay thoát ra.', 'The question only says vessels widen. Does heat then come in or escape?'),
          o('Rượu làm lớp mỡ dưới da mất ngay sau khi uống', 'Alcohol removes the fat under the skin straight away', 'Lớp mỡ không mất đi nhanh như vậy. Con quay lại với mạch máu dưới da.', 'The fat does not vanish that fast. Go back to the blood vessels.')
        ],
        'Khi lạnh, cơ thể co mạch dưới da để giữ nhiệt. Rượu làm ngược lại. Muốn ấm thì mặc thêm áo, tránh gió, uống nước ấm. Trẻ em không uống rượu bia.',
        'In the cold the body narrows skin vessels to keep heat in. Alcohol does the opposite. To get warm, add clothes, stay out of the wind and have a warm drink. Children must not drink alcohol.'),
      // q17 · đọc bảng
      q('q17', 'explain', 'b8-skin-temperature', 3,
        'Một người khoẻ mặc áo mỏng, lần lượt ngồi yên trong bốn phòng. Bảng ghi phản ứng của cơ thể. Phòng nào lạnh nhất?',
        'A healthy person in thin clothes sits still in four rooms, one after another. The table shows the body’s responses. Which room is the coldest?',
        [
          o('Phòng 4', 'Room 4', 'Co mạch chưa đủ giữ ấm nên cơ phải run để sinh thêm nhiệt.', 'Narrowing the vessels was not enough, so the muscles shivered to make extra heat.'),
          o('Phòng 1', 'Room 1', 'Ở đây cơ thể đã giữ nhiệt, nhưng con xem còn phòng nào phải làm nhiều hơn thế.', 'Here the body is saving heat, but see whether another room makes it do more.'),
          o('Phòng 2', 'Room 2', 'Mạch dãn và đổ nhiều mồ hôi là để toả nhiệt. Con nghĩ xem lúc nào cần toả nhiệt.', 'Wide vessels and lots of sweat are for losing heat. When would the body need that?'),
          o('Phòng 3', 'Room 3', 'Ở đây cơ thể gần như không phải điều chỉnh. Con tìm phòng có nhiều phản ứng giữ ấm.', 'Here the body hardly needs to adjust. Find the room with more warming responses.')
        ],
        'Lạnh vừa: co mạch, nổi da gà. Lạnh nữa: run cơ. Con đọc cả hàng trong bảng rồi mới so các phòng.',
        'A little cold: vessels narrow, goosebumps appear. Colder still: shivering. Read a whole row before comparing the rooms.', figRooms),
      // q18 · an toàn · tìm dòng sai
      q('q18', 'find-error', 'b8-skin-temperature', 2,
        'Lớp 8A viết kế hoạch đá bóng cho một ngày nắng nóng. Dòng nào phải bỏ?',
        'Class 8A writes a plan for playing football on a hot, sunny day. Which line must go?',
        [
          o('Dòng 3', 'Line 3', 'Nilông giữ mồ hôi lại, không cho bay hơi, nên người càng nóng.', 'Plastic traps the sweat so it cannot evaporate, and the body gets hotter.'),
          o('Dòng 1', 'Line 1', 'Tránh giờ nắng gắt là việc nên làm. Con xem dòng nào làm cơ thể khó toả nhiệt.', 'Avoiding strong sun is sensible. Find the line that makes it hard to lose heat.'),
          o('Dòng 2', 'Line 2', 'Nghỉ và uống nước bù lại phần đã mất theo mồ hôi. Con xét các dòng còn lại.', 'Rest and water replace what is lost in sweat. Check the other lines.'),
          o('Dòng 4', 'Line 4', 'Đó là dấu hiệu say nắng, cần giúp ngay. Dòng này phải giữ, con xét dòng khác.', 'Those are signs of heatstroke and need help at once. Keep this line and check the others.')
        ],
        'Đổ mồ hôi chỉ mát khi mồ hôi bay hơi được. Ngày nóng con mặc áo thoáng, nghỉ trong bóng râm. Người lơ mơ thì không cho uống nước, gọi ngay người lớn và 115.',
        'Sweating cools you only if the sweat can evaporate. On hot days wear airy clothes and rest in the shade. Do not give drinks to someone who is drowsy or confused; call an adult and 115 at once.', figPlan)
    ] },
    { title: { vi: 'Phần 4 · Sinh sản ở người (Bài 40)', en: 'Part 4 · Human reproduction (Lesson 40)' }, items: [
      // q19 · nhận biết
      q('q19', 'connect', 'b8-reproduction', 0,
        'Ở nữ, buồng trứng vừa tạo trứng vừa tiết hormone sinh dục. Ở nam, cơ quan nào làm hai việc tương tự?',
        'In females, the ovaries make eggs and also release sex hormones. Which organ does the two matching jobs in males?',
        [
          o('Tinh hoàn', 'Testes', 'Tinh hoàn tạo tinh trùng và tiết hormone sinh dục nam.', 'The testes make sperm and release the male sex hormone.'),
          o('Ống dẫn tinh', 'Sperm ducts', 'Phần này chỉ đưa tinh trùng đi, giống ống dẫn trứng đưa trứng. Con tìm nơi tạo ra.', 'This only carries sperm, as the egg tube carries eggs. Find where they are made.'),
          o('Tuyến tiền liệt', 'Prostate gland', 'Tuyến này tiết dịch cho tinh trùng di chuyển. Con tìm nơi tạo ra tinh trùng.', 'This gland adds fluid to help sperm move. Find where sperm are made.'),
          o('Bóng đái', 'Bladder', 'Cơ quan này chứa nước tiểu, thuộc hệ bài tiết. Con xét các cơ quan của hệ sinh dục.', 'This stores urine and belongs to the excretory system. Look at the reproductive organs.')
        ],
        'Tinh hoàn và buồng trứng đều là tuyến sinh dục: vừa tạo giao tử, vừa tiết hormone điều hoà tuổi dậy thì.',
        'Testes and ovaries are both sex glands: they make sex cells and release hormones that guide puberty.'),
      // q20 · đọc trục ngày · ngày 18 nằm giữa 15 và 21
      q('q20', 'explain', 'b8-reproduction', 1,
        'Giả sử ở một chu kì, trứng được thụ tinh vào ngày 15 và phôi bám vào niêm mạc tử cung vào ngày 21. Vào ngày 18, phôi thế nào?',
        'Suppose that in one cycle an egg is fertilised on day 15 and the embryo attaches to the womb lining on day 21. What is the embryo like on day 18?',
        [
          o('Đang phân chia trên đường tới chỗ làm tổ, chưa có nhau thai', 'It is dividing on its way to where it will settle, with no placenta yet', 'Ngày 18 nằm giữa hai mốc: đã thụ tinh nhưng chưa thụ thai.', 'Day 18 is between the two marks: fertilised, but not yet settled.'),
          o('Đã làm tổ ở tử cung và nhận chất nuôi qua nhau thai từ mẹ', 'It has settled in the womb and is being fed through the placenta', 'Nhau thai hình thành sau khi phôi bám vào niêm mạc. Con xem mốc ấy ở ngày nào.', 'The placenta forms after the embryo attaches. Check which day that is.'),
          o('Vẫn là trứng chưa gặp tinh trùng, còn nằm trong buồng trứng', 'It is still an unfertilised egg inside the ovary', 'Con tìm mốc thụ tinh trên trục rồi so với ngày 18.', 'Find fertilisation on the timeline and compare it with day 18.'),
          o('Đã bong ra cùng niêm mạc tử cung thành kinh nguyệt', 'It has come away with the lining as a period', 'Phôi trong đề còn sống và làm tổ sau đó. Con nhìn mốc ở cuối trục.', 'This embryo is alive and attaches later. Look at the mark at the end of the line.')
        ],
        'Thụ tinh ở ống dẫn trứng tạo hợp tử. Hợp tử vừa phân chia vừa di chuyển về tử cung. Bám được vào niêm mạc rồi mới tạo nhau thai: đó là thụ thai.',
        'Fertilisation in the egg tube makes a zygote. It divides as it moves to the womb. Only after attaching does it form a placenta: that is implantation.', figDays),
      // q21 · vận dụng
      q('q21', 'what-if', 'b8-reproduction', 2,
        'Có khi phôi bám nhầm ngay trong ống dẫn trứng. Vì sao phôi không thể lớn lên bình thường ở đó, và người mẹ phải đi viện ngay?',
        'Sometimes an embryo attaches inside the egg tube by mistake. Why can it not develop normally there, and why must the mother go to hospital at once?',
        [
          o('Ống hẹp, không có niêm mạc dày nuôi phôi và dễ bị vỡ', 'The tube is narrow, has no thick lining, and can burst', 'Tử cung có thành cơ dày, co giãn được và niêm mạc nhiều mạch máu. Ống dẫn trứng thì không.', 'The womb has thick, stretchy muscle and a lining rich in blood vessels. The tube does not.'),
          o('Ống quá rộng nên phôi trôi đi khắp nơi trong bụng', 'The tube is too wide, so the embryo drifts around the belly', 'Đề nói phôi đã bám lại ở đó. Con so độ rộng của ống với tử cung.', 'The question says the embryo has attached there. Compare the width of the tube with the womb.'),
          o('Ở đó phôi gặp thêm tinh trùng nên phải bắt đầu lại', 'More sperm reach it there, so it must start again', 'Một trứng chỉ kết hợp với một tinh trùng, xong là không lặp lại. Con nghĩ về chỗ ở của phôi.', 'An egg joins with one sperm only, and it does not repeat. Think about where the embryo is.'),
          o('Ống dẫn trứng nối với dạ dày nên phôi bị tiêu hoá', 'The tube joins the stomach, so the embryo is digested', 'Ống này thuộc hệ sinh dục, không nối với ống tiêu hoá. Con nhớ lại việc của tử cung.', 'This tube is in the reproductive system, not joined to the gut. Recall the job of the womb.')
        ],
        'Đây không phải lỗi của ai. Phụ nữ có thai mà đau bụng dữ dội, ra máu hay choáng thì phải đi viện ngay hoặc gọi 115.',
        'It is nobody’s fault. A pregnant woman with severe belly pain, bleeding or faintness must go to hospital at once, or call 115.'),
      // q22 · an toàn
      q('q22', 'real-world', 'b8-reproduction', 1,
        'Lâm thấy ngứa rát ở vùng kín. Hỏi trên mạng, một tài khoản lạ khuyên: “Tự mua thuốc này uống, đừng đi khám cho đỡ ngại.” Lâm nên làm gì?',
        'Lam has itching and soreness in the private area. Online, a stranger’s account says: “Buy this medicine yourself; skip the doctor to avoid embarrassment.” What should Lam do?',
        [
          o('Kể với bố mẹ hoặc người lớn tin cậy để được đưa đi khám', 'Tell a parent or trusted adult and be taken to a doctor', 'Người lớn đưa đi khám thì mới biết đúng nguyên nhân và chữa đúng.', 'With an adult’s help, a doctor can find the real cause and treat it properly.'),
          o('Mua thuốc đó uống thử vài hôm, không đỡ thì mới đi khám', 'Try that medicine for a few days, then see a doctor if needed', 'Uống sai thuốc có thể gây hại và làm bệnh khó tìm ra hơn. Con nghĩ xem ai mới biết rõ.', 'The wrong medicine can harm and hide the cause. Think about who can really tell.'),
          o('Gửi ảnh cho tài khoản đó xem để họ chọn thuốc cho đúng', 'Send that account a photo so they can choose better', 'Không gửi ảnh riêng tư cho bất kì ai trên mạng. Con tìm người ở gần mà con tin.', 'Never send private photos to anyone online. Look for someone near you whom you trust.'),
          o('Giữ kín chuyện này và chờ cho tới khi nó tự khỏi hẳn', 'Keep it secret and wait until it goes away', 'Để lâu có thể nặng thêm. Chuyện này thường gặp, không có gì phải xấu hổ.', 'It may get worse with time. This is common and nothing to be ashamed of.')
        ],
        'Vùng kín cũng là một phần cơ thể cần chăm sóc. Ai đòi ảnh, đòi giữ bí mật hay làm con thấy không an toàn thì từ chối, kể ngay với người lớn tin cậy hoặc gọi 111.',
        'Private parts need care like the rest of the body. If anyone asks for photos, asks you to keep secrets or makes you feel unsafe, say no and tell a trusted adult at once, or call 111.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · 1 500 + 800 + 300 = 2 600; 2 600 − 600 − 400 − 100 = 1 500; thêm 500 mL mồ hôi → 1 000
    { id: 'tl1', points: 1.5, review: 'b8-excretion',
      prompt: { vi: '**Bài 1** (1,5 điểm). Lượng nước trong cơ thể một người khoẻ gần như không đổi: nước vào bao nhiêu thì ra bấy nhiêu. Giả sử một ngày mát trời, người đó có 1 500 mL nước uống, 800 mL nước trong thức ăn và 300 mL nước do tế bào tạo ra. Nước ra theo mồ hôi 600 mL, theo hơi thở 400 mL, theo phân 100 mL, còn lại theo nước tiểu.\na) Tính tổng lượng nước vào.\nb) Tính lượng nước tiểu.\nc) Hôm sau trời nóng, mồ hôi nhiều hơn 500 mL, các số khác như cũ. Nước tiểu còn bao nhiêu?\nd) Kể theo thứ tự các phần nước tiểu đi qua, từ nơi tạo ra tới khi ra ngoài.\ne) Vì sao ngày nóng con nên uống thêm nước để phòng sỏi thận?\ng) Nêu một dấu hiệu khi đi tiểu cần báo ngay người lớn.',
        en: '**Problem 1** (1.5 points). The amount of water in a healthy person’s body hardly changes: as much goes out as comes in. Suppose that on a cool day a person gets 1 500 mL from drinks, 800 mL from food and 300 mL made by the cells. They lose 600 mL as sweat, 400 mL in breath, 100 mL in faeces, and the rest as urine.\na) Work out the total water in.\nb) Work out the amount of urine.\nc) The next day is hot. There is 500 mL more sweat and everything else is the same. How much urine is there now?\nd) List in order the parts urine passes through, from where it is made to the outside.\ne) Why should you drink more on hot days to help prevent kidney stones?\nf) Name one sign when passing urine that you should tell an adult about at once.' },
      solution: { vi: '• a) 1 500 + 800 + 300 = 2 600 (mL) (0,25 điểm)\n• b) 2 600 − 600 − 400 − 100 = 1 500 (mL) (0,25 điểm)\n• c) Mồ hôi lấy thêm 500 mL nên nước tiểu còn 1 500 − 500 = 1 000 (mL) (0,25 điểm)\n• d) Thận → ống dẫn nước tiểu → bóng đái → ống đái (0,25 điểm)\n• e) Nước tiểu ít thì đặc, muối khoáng dễ kết tinh thành sỏi. Uống thêm nước làm nước tiểu loãng hơn (0,25 điểm)\n• g) Nêu một trong các dấu hiệu: tiểu buốt, nước tiểu hồng, đỏ hoặc nâu, tiểu kèm đau lưng dữ dội (0,25 điểm)\n• Tự chấm: đúng cả sáu câu là **Đúng hết**; đúng từ ba đến năm câu là **Đúng một phần**; đúng nhiều nhất hai câu là **Chưa đúng**.',
        en: '• a) 1 500 + 800 + 300 = 2 600 mL (0.25 pts)\n• b) 2 600 − 600 − 400 − 100 = 1 500 mL (0.25 pts)\n• c) Sweat takes another 500 mL, so urine is 1 500 − 500 = 1 000 mL (0.25 pts)\n• d) Kidney → ureter → bladder → urethra (0.25 pts)\n• e) With little urine, it is concentrated and minerals can crystallise into stones. Drinking more makes it more dilute (0.25 pts)\n• f) Any one of: burning, pink, red or brown urine, or severe back pain with it (0.25 pts)\n• Mark yourself: all six parts right is **All right**; three to five is **Partly right**; two or fewer is **Not yet right**.' } },
    // tl2 · nghe, thần kinh, adrenaline
    { id: 'tl2', points: 1.5, review: 'b8-nerves-senses',
      prompt: { vi: '**Bài 2** (1,5 điểm). Đang học bài, An thấy chớp rồi nghe tiếng sấm rất to. An lấy hai tay bịt tai lại. Tim An đập nhanh, vài phút sau mới êm dần.\na) Bộ phận nào trong tai đổi rung động thành xung thần kinh?\nb) Viết tiếp đường đi của tín hiệu từ bộ phận đó tới các cơ ở tay.\nc) Trong đường đi ấy, phần nào thuộc trung ương, phần nào thuộc ngoại biên?\nd) Hormone nào góp phần làm tim An đập nhanh? Tuyến nào tiết ra hormone đó?\ne) Vì sao lệnh tới tay rất nhanh, còn tim phải vài phút mới êm lại?\ng) Nêu hai việc giúp con giữ tai khoẻ hằng ngày.',
        en: '**Problem 2** (1.5 points). While studying, An sees lightning and then hears very loud thunder. An covers both ears. An’s heart beats fast and calms down only after a few minutes.\na) Which part of the ear turns vibration into nerve impulses?\nb) Continue the path of the signal from there to the muscles of the arms.\nc) Along that path, which part is central and which parts are peripheral?\nd) Which hormone helps to make An’s heart beat fast? Which gland releases it?\ne) Why does the order reach the arms so fast, while the heart needs minutes to calm down?\nf) Name two daily habits that keep your ears healthy.' },
      solution: { vi: '• a) Ốc tai (0,25 điểm)\n• b) Ốc tai → dây thần kinh thính giác → não → dây thần kinh vận động → cơ tay. Viết thêm tuỷ sống giữa não và dây vận động cũng đúng (0,25 điểm)\n• c) Não (và tuỷ sống) thuộc trung ương; các dây thần kinh thuộc ngoại biên (0,25 điểm)\n• d) Adrenaline, do tuyến trên thận tiết ra (0,25 điểm)\n• e) Xung thần kinh đi rất nhanh và tác dụng ngắn. Hormone đi theo máu, còn trong máu một lúc nên tác dụng kéo dài hơn (0,25 điểm)\n• g) Hai việc hợp lí, ví dụ: nghe tai nghe vừa đủ và có lúc nghỉ; đứng xa loa lớn; không ngoáy tai bằng vật nhọn; đau tai hay ù tai lâu thì báo người lớn (0,25 điểm)\n• Tự chấm: đúng cả sáu câu là **Đúng hết**; đúng từ ba đến năm câu là **Đúng một phần**; đúng nhiều nhất hai câu là **Chưa đúng**.',
        en: '• a) The cochlea (0.25 pts)\n• b) Cochlea → auditory nerve → brain → motor nerves → arm muscles. Adding the spinal cord between the brain and the motor nerves is right too (0.25 pts)\n• c) The brain (and spinal cord) is central; the nerves are peripheral (0.25 pts)\n• d) Adrenaline, released by the adrenal glands (0.25 pts)\n• e) Nerve impulses are very fast and act briefly. Hormones travel in the blood and stay there for a while, so they act for longer (0.25 pts)\n• f) Any two sensible habits, for example: keep earphones at a moderate volume and take breaks; stand away from big speakers; never poke sharp things in your ears; tell an adult about ear pain or long-lasting ringing (0.25 pts)\n• Mark yourself: all six parts right is **All right**; three to five is **Partly right**; two or fewer is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'khtn8-t4', course: 'khtn8', grade: 8, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Khoa học tự nhiên 8', en: 'April practice test · Grade 8 science' },
    scope: { vi: 'Chương VII · Cơ thể người, phần sau (Bài 35–40): bài tiết, môi trường trong, thần kinh và giác quan, hormone, da, sinh sản', en: 'Chapter VII · The human body, second part (Lessons 35–40): excretion, internal environment, nerves and senses, hormones, skin, reproduction' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

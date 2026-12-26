/* Ôn giữa học kỳ 2 · Khoa học tự nhiên 8 (Kết nối tri thức): Chương V Điện, Chương VI Nhiệt và nửa đầu Chương VII (Bài 20–34).
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Đề "Ôn giữa học kỳ 2" (final: 'mid', month: 3) mở cùng ngày với đề tháng 3.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8, bộ Kết nối tri thức với cuộc sống (chỉ đối chiếu phạm vi, thuật ngữ) và 13 bài p8-*, b8-* của app.
 * Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử". Bối cảnh ưu tiên thí nghiệm, đồ dùng, thể thao.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp án.
 * 14 hình (khung rộng 400, chữ cỡ 20 trở lên): q03, q05, q06, q07, q10, q13, q15, q17, q18, q19, q22, q24, tl1, tl3.
 * tests/exams-khtn8-ghk2.test.js tính lại mọi đáp số, phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', ORANGE = '#c2410c';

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
  /** Kí hiệu mạch điện như bài p8-circuits, p8-meters: vạch dài mảnh là cực dương, vạch ngắn dày là cực âm. */
  function wire(d) { return path(d, 'wire', 'none', INK, 3); }
  function cell(x, y) {   // cực dương ở bên trái
    return line(x - 9, y - 16, x - 9, y + 16, { cls: 'cell-plus' }) + line(x + 9, y - 9, x + 9, y + 9, { cls: 'cell-minus', w: 6, cap: 'butt' }) +
      label(x - 27, y - 17, '+', null, { size: 24, color: '#b91c1c' }) + label(x + 27, y - 17, '−', null, { size: 24, color: '#1e3a8a' });
  }
  function lamp(x, y) {
    return circle(x, y, 18, 'lamp', '#fff', INK, 3) + line(x - 12.7, y - 12.7, x + 12.7, y + 12.7, { cls: 'cross' }) + line(x + 12.7, y - 12.7, x - 12.7, y + 12.7, { cls: 'cross' });
  }
  function closedSwitch(x, y) { return line(x - 19, y, x + 19, y, { cls: 'switch' }) + circle(x - 19, y, 4, 'contact', '#fff', INK) + circle(x + 19, y, 4, 'contact', '#fff', INK); }
  function ammeter(x, y) { return circle(x, y, 19, 'ammeter', '#fff', BLUE, 3) + label(x, y, 'A', null, { size: 22, color: BLUE }); }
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
  /** Biểu đồ thanh ngang từ 0: rows = [tên, value, chữ ghi số]. */
  function bars(x0, y0, step, unit, rows) {
    return rows.map(function (r, i) {
      var y = y0 + i * step, w = r[1] * unit;
      return label(x0 - 12, y, r[0][0], r[0][1], { anchor: 'end' }) + rect(x0, y - 15, w, 30, 'bar', '#60a5fa', BLUE) + label(x0 + w + 10, y, r[2][0], r[2][1], { anchor: 'start' });
    }).join('') + line(x0, y0 - 28, x0, y0 + (rows.length - 1) * step + 28, { w: 2, color: SOFT });
  }

  /* ---------- q03: vòng dây pin – A – B – công tắc – C – D – đèn – pin ---------- */
  var figFault = fig(250, wire('M191,196 H44 V76 H181 M219,76 H356 V118 M356,154 V196 H209') + closedSwitch(200, 76) + lamp(356, 136) + cell(200, 196) +
    [[72, 'A'], [150, 'B'], [250, 'C'], [328, 'D']].map(function (p) { return circle(p[0], 76, 6, 'node', ORANGE) + label(p[0], 48, p[1], null, { size: 24, color: ORANGE }); }).join('') +
    label(200, 108, 'Công tắc', 'Switch') + label(326, 136, 'Đèn', 'Lamp', { anchor: 'end' }) + label(200, 230, 'Pin', 'Cell'),
    'Sơ đồ mạch điện một vòng dây. Từ cực dương của pin, dây đi qua điểm A, điểm B, công tắc đang đóng, điểm C, điểm D, bóng đèn rồi về cực âm.',
    'A one-loop circuit diagram. From the positive pole of the cell the wire passes point A, point B, a closed switch, point C, point D and a lamp, then returns to the negative pole.');

  /* ---------- q05: nhiệt toả ra khi mỗi đồ dùng nhận 1 000 J ---------- */
  var figHeat = fig(238, table([14, 214, 386], 14, 42, [[['Đồ dùng', 'Device'], ['Nhiệt toả ra', 'Heat given off']], [['Bàn là', 'Iron'], '960 J'], [['Máy bơm nước', 'Water pump'], '320 J'], [['Quạt điện', 'Fan'], '240 J'], [['Nồi chiên', 'Air fryer'], '940 J']]),
    'Bảng nhiệt toả ra: bàn là 960 J, máy bơm nước 320 J, quạt điện 240 J, nồi chiên 940 J.', 'A table of the heat given off: iron 960 J, water pump 320 J, fan 240 J, air fryer 940 J.');

  /* ---------- q06: ba ampe kế và hai đèn trên một vòng dây ---------- */
  var figThree = fig(250, wire('M121,200 H36 V84 H61 M99,84 H132 M168,84 H201 M239,84 H272 M308,84 H364 V200 H309 M271,200 H139') +
    ammeter(80, 84) + lamp(150, 84) + ammeter(220, 84) + lamp(290, 84) + ammeter(290, 200) + cell(130, 200) +
    label(80, 48, 'Số 1', 'No. 1', { color: BLUE }) + label(220, 48, 'Số 2', 'No. 2', { color: BLUE }) + label(290, 232, 'Số 3', 'No. 3', { color: BLUE }) +
    label(80, 122, '0,32 A', '0.32 A') + label(220, 122, '0,32 A', '0.32 A') + label(290, 164, '0,23 A', '0.23 A'),
    'Mạch điện một vòng dây, từ cực dương của pin lần lượt qua ampe kế số 1, đèn thứ nhất, ampe kế số 2, đèn thứ hai, ampe kế số 3 rồi về cực âm. Số ghi lần lượt là 0,32 A; 0,32 A; 0,23 A.',
    'A one-loop circuit: from the positive pole through ammeter 1, the first lamp, ammeter 2, the second lamp and ammeter 3 to the negative pole. The noted values are 0.32 A, 0.32 A and 0.23 A.');

  /* ---------- q07: bảng cường độ dòng điện ---------- */
  var figCurrents = fig(196, table([14, 214, 386], 14, 42, [[['Đồ dùng', 'Device'], ['Dòng điện', 'Current']], [['Đồng hồ', 'Clock'], ['0,05 A', '0.05 A']], [['Loa mini', 'Mini speaker'], '480 mA'], [['Đèn pin', 'Torch'], ['0,6 A', '0.6 A']]]),
    'Bảng cường độ dòng điện: đồng hồ 0,05 A; loa mini 480 mA; đèn pin 0,6 A.', 'A table of currents: clock 0.05 A, mini speaker 480 mA, torch 0.6 A.');

  /* ---------- q10: thời gian để hạt sáp rơi, 1 giây = 0,85 đơn vị ---------- */
  var figWax = fig(208, label(200, 28, 'Thời gian tới khi hạt sáp rơi', 'Time until the wax bead falls') +
    bars(94, 78, 48, 0.85, [[['Chất P', 'Solid P'], 25, ['25 giây', '25 s']], [['Chất Q', 'Solid Q'], 70, ['70 giây', '70 s']], [['Chất R', 'Solid R'], 240, ['240 giây', '240 s']]]),
    'Biểu đồ thanh, thời gian tới khi hạt sáp rơi: chất P 25 giây, chất Q 70 giây, chất R 240 giây.', 'A bar chart of the time until the wax bead falls: solid P 25 s, solid Q 70 s, solid R 240 s.');

  /* ---------- q13: độ dài thêm của mỗi thanh, 1 mm = 150 đơn vị ---------- */
  var figRods = fig(208, label(200, 28, 'Độ dài tăng thêm', 'Extra length') +
    bars(124, 78, 48, 150, [[['Nhôm', 'Aluminium'], 1.2, ['1,2 mm', '1.2 mm']], [['Đồng', 'Copper'], 0.9, ['0,9 mm', '0.9 mm']], [['Thép', 'Steel'], 0.6, ['0,6 mm', '0.6 mm']]]),
    'Biểu đồ thanh, độ dài tăng thêm khi cùng nóng lên như nhau: nhôm 1,2 mm, đồng 0,9 mm, thép 0,6 mm.', 'A bar chart of the extra length after the same warming: aluminium 1.2 mm, copper 0.9 mm, steel 0.6 mm.');

  /* ---------- q15: thân người nhìn từ phía trước, cơ hoành và bốn vị trí ---------- */
  var figTorso = fig(300, path('M174,14 V38 C150,48 112,50 100,72 C92,96 108,130 112,166 C114,206 104,240 104,286 H296 C296,240 286,206 288,166 C292,130 308,96 300,72 C288,50 250,48 226,38 V14', 'torso', '#fde8d0', '#b45309', 3) +
    path('M113,178 Q200,108 287,178', 'diaphragm', 'none', '#be123c', 6) +
    [[152, 100, '1'], [222, 100, '2'], [152, 206, '3'], [248, 206, '4']].map(function (p) { return circle(p[0], p[1], 17, 'spot', '#fff', INK, 3) + label(p[0], p[1], p[2], null, { size: 22 }); }).join('') +
    line(289, 176, 306, 176, { w: 2, color: '#be123c' }) + label(310, 164, 'Cơ', 'Dia-', { anchor: 'start', color: '#be123c' }) + label(310, 188, 'hoành', 'phragm', { anchor: 'start', color: '#be123c' }) + label(200, 262, 'Nhìn từ phía trước', 'Front view'),
    'Thân người nhìn từ phía trước, có cơ hoành hình vòm. Vị trí 1 và 2 ở trên cơ hoành, 1 bên trái hình, 2 lệch sang bên phải hình. Vị trí 3 và 4 ở dưới cơ hoành, 3 bên trái hình, 4 bên phải hình.',
    'A torso seen from the front with the dome-shaped diaphragm. Spots 1 and 2 are above it: 1 on the left of the picture, 2 a little to the right. Spots 3 and 4 are below it: 3 on the left, 4 on the right.');

  /* ---------- q17: cẳng tay nằm ngang, 1 cm = 7 đơn vị; khuỷu ở x = 90 ---------- */
  var figArm = (function () {
    var X = 90, Y = 156, u = 7, s = '';
    s += line(X, 34, X, Y, { color: '#d6a77a', w: 46 }) + line(X, Y, X + 34 * u, Y, { color: '#d6a77a', w: 40 }) + line(X, 34, X, Y, { color: '#fde8d0', w: 41 }) + line(X, Y, X + 34 * u, Y, { color: '#fde8d0', w: 35 });
    s += line(X - 4, 34, X - 4, Y - 8, { color: '#94a3b8', w: 9 }) + line(X, Y, X + 30 * u, Y, { color: '#94a3b8', w: 9, cls: 'forearm' });
    s += path('M' + (X + 6) + ',34 C' + (X + 34) + ',60 ' + (X + 34) + ',104 ' + (X + 4 * u) + ',' + (Y - 5) + ' C' + (X + 16) + ',110 ' + (X + 4) + ',84 ' + (X + 6) + ',34 Z', 'biceps', '#ef4444', '#991b1b', 2);
    s += circle(X, Y, 9, 'elbow', '#fff', INK, 3);
    s += '<g class="weight-new">' + circle(X + 10 * u, Y, 24, 'ring', 'none', ORANGE, 9).replace('/>', ' stroke-dasharray="8 5"/>') + '</g><g class="weight-old">' + circle(X + 30 * u, Y, 24, 'ring', 'none', ORANGE, 9) + '</g>';
    s += label(138, Y - 46, 'Lúc sau', 'After', { color: ORANGE, anchor: 'start' }) + label(X + 30 * u, Y - 46, 'Lúc đầu', 'Before', { color: ORANGE });
    s += label(134, 62, 'Cơ trước cánh tay', 'Front arm muscle', { anchor: 'start', color: '#991b1b' });
    [[10, 206, '10 cm'], [30, 242, '30 cm']].forEach(function (d) {
      s += line(X, d[1], X + d[0] * u, d[1], { cls: 'span', w: 2, color: SOFT }) + line(X, d[1] - 7, X, d[1] + 7, { w: 2, color: SOFT }) + line(X + d[0] * u, d[1] - 7, X + d[0] * u, d[1] + 7, { w: 2, color: SOFT }) + label(X + d[0] * u + 10, d[1], d[2], null, { anchor: 'start' });
    });
    s += label(46, 212, 'Khuỷu', 'Elbow');
    return fig(262, s, 'Khuỷu tay gập vuông, cẳng tay nằm ngang. Cơ trước cánh tay bám vào xương cẳng tay gần khuỷu. Vòng tạ lúc đầu cách khuỷu 30 cm, lúc sau cách khuỷu 10 cm.',
      'A right-angled elbow with the forearm level. The front arm muscle joins the forearm bone near the elbow. The ring weight is 30 cm from the elbow at first and 10 cm from it afterwards.');
  })();

  /* ---------- q18: khối lượng xương theo tuổi, 10 tuổi = 60 đơn vị, 10% = 15 đơn vị ---------- */
  var figBone = (function () {
    var X0 = 72, Y0 = 212, ux = 6, uy = 1.5, s = '', i, pts = [[30, 100], [50, 90], [70, 70]].map(function (p) { return [X0 + (p[0] - 25) * ux, Y0 - p[1] * uy]; });
    for (i = 0; i <= 100; i += 20) s += line(X0, Y0 - i * uy, X0 + 300, Y0 - i * uy, { color: i ? GRID : INK, w: i ? 1.5 : 2 }) + label(X0 - 8, Y0 - i * uy, String(i), null, { anchor: 'end', weight: 500, color: SOFT });
    [30, 50, 70].forEach(function (a) { s += line(X0 + (a - 25) * ux, Y0, X0 + (a - 25) * ux, Y0 + 6, { w: 2 }) + label(X0 + (a - 25) * ux, Y0 + 20, String(a), null, { weight: 500, color: SOFT }); });
    s += line(X0, Y0, X0, Y0 - 160, { w: 2 }) + line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], { cls: 'graph', color: BLUE, w: 4 }) + line(pts[1][0], pts[1][1], pts[2][0], pts[2][1], { cls: 'graph', color: BLUE, w: 4 });
    pts.forEach(function (p) { s += circle(p[0], p[1], 6, 'point', BLUE); });
    s += label(16, 24, 'Khối lượng xương (%)', 'Bone mass (%)', { anchor: 'start' }) + label(X0 + 150, Y0 + 48, 'Tuổi', 'Age (years)');
    return fig(276, s, 'Đồ thị khối lượng xương theo tuổi: 100% lúc 30 tuổi, 90% lúc 50 tuổi, 70% lúc 70 tuổi.', 'A graph of bone mass against age: 100% at 30, 90% at 50 and 70% at 70.');
  })();

  /* ---------- q19: phần trăm chưa bị enzyme cắt sau mỗi chặng ---------- */
  var figEnzyme = fig(222, label(200, 28, 'Phần chưa bị enzyme cắt', 'Share not yet cut by enzymes') +
    table([14, 92, 180, 278, 386], 48, 40, [[['Chất', 'Food'], ['Miệng', 'Mouth'], ['Dạ dày', 'Stomach'], ['Ruột non', 'Small int.']], ['X', '80%', '80%', '0%'], ['Y', '100%', '70%', '0%'], ['Z', '100%', '100%', '0%']]),
    'Bảng phần chưa bị enzyme cắt sau khi qua miệng, dạ dày, ruột non. Chất X: 80%, 80%, 0%. Chất Y: 100%, 70%, 0%. Chất Z: 100%, 100%, 0%.',
    'A table of the share not yet cut by enzymes after the mouth, stomach and small intestine. X: 80%, 80%, 0%. Y: 100%, 70%, 0%. Z: 100%, 100%, 0%.');

  /* ---------- q22: tiêu bản máu, một tế bào to có nhân ---------- */
  var figSmear = (function () {
    var s = rect(12, 12, 376, 216, 'slide', '#fff7ed', '#fdba74', 14);
    [[46, 48], [100, 40], [152, 58], [48, 104], [98, 92], [40, 162], [92, 148], [70, 202], [136, 196], [284, 46], [338, 40], [322, 92], [360, 138], [306, 144], [346, 194], [286, 200]].forEach(function (p) {
      s += circle(p[0], p[1], 17, 'rbc', '#ef4444', '#b91c1c') + circle(p[0], p[1], 7, 'pale', '#fca5a5');
    });
    [[128, 122], [250, 40], [182, 206], [238, 196], [266, 104]].forEach(function (p) { s += circle(p[0], p[1], 4, 'platelet', '#a855f7'); });
    s += circle(200, 124, 32, 'wbc', '#e0e7ff', '#6366f1', 3) + path('M184,112 C190,98 208,100 206,114 C222,110 226,130 212,134 C208,148 188,146 190,132 C176,130 176,116 184,112 Z', 'nucleus', '#6d28d9');
    s += line(200, 46, 200, 84, { color: INK, w: 4 }) + path('M192,76 L200,88 L208,76', 'tip', 'none', INK, 4) + label(200, 32, '?', null, { size: 26 });
    return fig(240, s, 'Hình phóng to một giọt máu: nhiều tế bào tròn màu đỏ, giữa nhạt màu; vài mảnh rất nhỏ; mũi tên chỉ một tế bào to hơn, có nhân màu tím.',
      'A magnified drop of blood: many round red cells with pale centres, a few tiny pieces, and an arrow pointing at one larger cell with a purple nucleus.');
  })();

  /* ---------- q24: hai ống nước vôi trong ---------- */
  var figLime = (function () {
    function tube(x, fill, no, gas, look) {
      return path('M' + (x - 34) + ',62 V168 Q' + (x - 34) + ',200 ' + x + ',200 Q' + (x + 34) + ',200 ' + (x + 34) + ',168 V62', 'glass', '#fff', SOFT, 3) +
        path('M' + (x - 32) + ',100 V168 Q' + (x - 32) + ',198 ' + x + ',198 Q' + (x + 32) + ',198 ' + (x + 32) + ',168 V100 Z', 'lime', fill) + line(x, 50, x, 176, { color: '#0f766e', w: 5 }) +
        [[-12, 160], [12, 146], [-13, 128], [13, 114]].map(function (b) { return circle(x + b[0], b[1], 5, 'bubble', '#fff', '#0f766e', 1.5); }).join('') +
        label(x, 28, gas[0], gas[1], { color: '#0f766e' }) + label(x, 226, no[0], no[1]) + label(x, 254, look[0], look[1], { weight: 500 });
    }
    return fig(276, tube(110, '#e0f2fe', ['Ống 1', 'Tube 1'], ['Không khí', 'Air'], ['còn trong', 'still clear']) + tube(290, '#cbd5e1', ['Ống 2', 'Tube 2'], ['Khí thở ra', 'Breathed-out air'], ['đã vẩn đục', 'now cloudy']),
      'Hai ống nước vôi trong. Ống 1 được bơm không khí, nước vôi còn trong. Ống 2 được thổi khí thở ra, nước vôi đã vẩn đục.',
      'Two tubes of limewater. Air is pumped into tube 1 and it is still clear. Breathed-out air is blown into tube 2 and it has turned cloudy.');
  })();

  /* ---------- tl1: pin, công tắc đóng, ampe kế, đèn nối tiếp ---------- */
  var figWritten1 = fig(226, wire('M241,170 H129 M91,170 H50 V60 H101 M139,60 H252 M288,60 H350 V170 H259') + closedSwitch(110, 170) + ammeter(120, 60) + lamp(270, 60) + cell(250, 170) +
    label(270, 100, 'Đèn', 'Lamp') + label(110, 200, 'Công tắc', 'Switch') + label(250, 204, 'Pin', 'Cell'),
    'Sơ đồ mạch điện một vòng dây gồm pin, công tắc đang đóng, ampe kế và bóng đèn. Chưa có vôn kế và chưa ghi chốt của ampe kế.', 'A one-loop circuit diagram with a cell, a closed switch, an ammeter and a lamp. There is no voltmeter yet, and the ammeter terminals are not marked.');

  /* ---------- tl3: lượng máu mỗi nhịp ---------- */
  var figWritten3 = fig(160, table([14, 224, 386], 14, 44, [[['Lúc đo', 'When'], ['Máu mỗi nhịp', 'Blood per beat']], [['Trước khi tập', 'Before training'], '70 mL'], [['Sau một năm', 'After a year'], '90 mL']]),
    'Bảng lượng máu tâm thất trái đẩy đi mỗi nhịp: trước khi tập 70 mL, sau một năm 90 mL.', 'A table of the blood pumped by the left ventricle in each beat: before training 70 mL, after a year 90 mL.');

  var groups = [
    { title: { vi: 'Phần 1 · Điện (Chương V)', en: 'Part 1 · Electricity (Chapter V)' }, items: [
      // q01 · thông hiểu · nhựa −, len +; thuỷ tinh +, lụa −. Nhựa và lụa cùng âm.
      q('q01', 'explain', 'p8-charges', 'Thầy cô cọ đũa thuỷ tinh vào mảnh lụa, cọ đũa nhựa vào mảnh len. Bốn vật lúc đầu đều trung hoà. Hai vật nào sau đó đẩy nhau?', 'A teacher rubs a glass rod with silk and a plastic rod with wool. All four things were neutral at first. Which two then repel each other?', [
        o('Đũa nhựa và mảnh len', 'The plastic rod and the wool', 'Hai vật vừa cọ vào nhau thì một vật mất electron, vật kia nhận. Con so dấu của chúng rồi chọn lại.', 'When two things are rubbed together, one loses electrons and the other gains them. Compare their signs and choose again.'),   // lỗi: tưởng cọ vào nhau thì cùng dấu
        o('Đũa nhựa và mảnh lụa', 'The plastic rod and the silk', 'Cả hai đều nhận thêm electron nên cùng nhiễm điện âm.', 'Both gained electrons, so both are negative.', true),
        o('Đũa thuỷ tinh và đũa nhựa', 'The glass rod and the plastic rod', 'Cùng là đũa không có nghĩa là cùng dấu. Con nhớ lại quy ước về điện tích của hai loại đũa.', 'Both being rods does not make their signs the same. Recall the sign of each rod.'),   // lỗi: suy dấu theo hình dạng vật
        o('Đũa thuỷ tinh và mảnh lụa', 'The glass rod and the silk', 'Cặp này trao electron cho nhau khi cọ, nên hai vật không cùng dấu. Con tìm hai vật cùng nhận hoặc cùng mất electron.', 'This pair swapped electrons while rubbing, so their signs differ. Look for two things that both gained or both lost electrons.')   // lỗi: tưởng cọ vào nhau thì cùng dấu
      ], 'Đũa thuỷ tinh cọ lụa nhiễm điện dương nên lụa nhiễm điện âm. Đũa nhựa cọ len nhiễm điện âm nên len nhiễm điện dương. Đũa nhựa và lụa cùng dấu nên đẩy nhau.', 'Glass rubbed with silk becomes positive, so the silk is negative. Plastic rubbed with wool becomes negative, so the wool is positive. The plastic rod and the silk have the same sign, so they repel.'),
      // q02 · tìm lỗi sai · tổng điện tích không đổi nhưng từng vật nhiễm điện trái dấu
      q('q02', 'find-error', 'p8-charges', 'Quả bóng bay và áo len lúc đầu đều trung hoà. Cọ xong, An nói: “Tổng điện tích của hai vật vẫn bằng 0, nên bóng bay không nhiễm điện.” An sai ở đâu?', 'A balloon and a wool jumper are both neutral at first. After rubbing them, An says: “The total charge of the two is still 0, so the balloon is not charged.” Where is An wrong?', [
        o('Tổng điện tích của hai vật phải tăng lên', 'The total charge of the two must go up', 'Cọ xát không tạo ra điện tích mới, nên câu đầu của An đúng. Con xem lại câu sau.', 'Rubbing does not make new charge, so the first part of what An says is right. Check the second part.'),   // lỗi: cọ xát sinh ra điện tích
        o('Chỉ bóng bay nhiễm điện, áo len vẫn trung hoà', 'Only the balloon is charged; the jumper stays neutral', 'Electron rời vật này thì phải sang vật kia. Vậy chỉ một vật đổi điện tích có được không?', 'Electrons that leave one thing go to the other. Can only one of them change its charge?'),   // lỗi: chỉ một vật nhiễm điện
        o('Cả hai vật cùng nhiễm điện âm nên tổng khác 0', 'Both became negative, so the total is not 0', 'Muốn cả hai cùng âm thì electron phải từ đâu đó thêm vào. Con nghĩ lại electron đi từ đâu sang đâu.', 'For both to be negative, extra electrons must come from somewhere. Think about where electrons move from and to.'),   // lỗi: hai vật cọ nhau cùng dấu
        o('Mỗi vật đều nhiễm điện, chỉ là trái dấu nhau', 'Each one is charged, just with opposite signs', 'Một vật mất bao nhiêu electron thì vật kia nhận bấy nhiêu.', 'One gains exactly as many electrons as the other loses.', true)
      ], 'Electron chỉ chuyển từ vật này sang vật kia. Hai điện tích trái dấu, lớn bằng nhau nên tổng vẫn bằng 0, dù từng vật đã nhiễm điện.', 'Electrons only move from one thing to the other. The two charges are opposite and equal in size, so the total stays 0 although each thing is charged.'),
      // q03 · vận dụng · nối B–C đèn sáng nên chỗ hở nằm giữa B và C
      q('q03', 'explain', 'p8-circuits', 'Mạch pin trong hình chỉ hỏng một chỗ nên đèn tắt, còn pin và đèn đều tốt. Lan dùng thêm một sợi dây tốt: nối A với B, đèn vẫn tắt; nối B với C, đèn sáng. Chỗ hỏng nằm ở đâu?', 'The battery circuit in the picture has just one fault, so the lamp is off. The cell and lamp are good. Lan uses one extra good wire: joining A to B, the lamp stays off; joining B to C, it lights. Where is the fault?', [
        o('Đoạn dây giữa A và B', 'The wire between A and B', 'Nếu hỏng ở đó thì lần thử thứ nhất đã nối kín được mạch. Con đọc lại kết quả lần ấy.', 'If the fault were there, the first test would have closed the loop. Read that result again.'),   // lỗi: đọc ngược kết quả lần thử
        o('Công tắc, giữa B và C', 'The switch, between B and C', 'Sợi dây thêm vào đã bắc qua đúng chỗ hở.', 'The extra wire bridged exactly the place that was open.', true),
        o('Đoạn dây giữa C và D', 'The wire between C and D', 'Nếu đoạn này đứt thì nối B với C đèn vẫn tắt, vì mạch còn hở. Con thử lần theo vòng dây.', 'If this wire were broken, joining B to C would leave the lamp off because the loop is still open. Trace the loop.'),   // lỗi: không kiểm lại cả vòng
        o('Chưa biết, phải thử thêm C với D', 'Not known; C to D must also be tested', 'Mạch chỉ hỏng một chỗ và đã có một lần đèn sáng. Con xem lần đó cho biết điều gì về phần còn lại của mạch.', 'There is only one fault, and the lamp lit once. What does that tell you about the rest of the loop?')   // lỗi: không thấy dữ kiện đã đủ
      ], 'Khi nối B với C, đèn sáng tức là mọi phần khác của vòng dây đều tốt. Chỗ hở duy nhất nằm giữa B và C, tức là ở công tắc, dù cần gạt trông như đang đóng.', 'When B is joined to C the lamp lights, so every other part of the loop is good. The only gap is between B and C, in the switch, even though it looks closed.', figFault),
      // q04 · nếu… thì… · đảo cả nguồn và LED: dòng điện đổi chiều trong mạch nhưng vẫn đúng chiều LED
      q('q04', 'what-if', 'p8-circuits', 'Mạch kín gồm pin, điện trở bảo vệ và một đèn LED đang sáng. Người lớn đảo hai cực pin, đồng thời đảo luôn hai chân đèn LED. Sau đó đèn thế nào?', 'A closed loop has a battery, a protective resistor and an LED that is lit. An adult swaps the battery poles and also swaps the two legs of the LED. What happens to the LED?', [
        o('Tắt, vì hai cực pin đã bị đảo', 'It goes out, because the battery was reversed', 'Ý này mới tính tới việc đảo pin. Hai chân đèn cũng đã đảo, con xét cả hai việc cùng lúc.', 'This counts only the battery swap. The legs were swapped too, so consider both changes together.'),   // lỗi: chỉ xét một thay đổi
        o('Vẫn sáng, dòng điện giữ nguyên chiều cũ', 'It stays lit; the current keeps its old direction', 'Dòng điện ở mạch ngoài đi từ cực dương sang cực âm. Hai cực đã đổi chỗ thì chiều ấy ra sao?', 'Outside the battery, current goes from the positive to the negative pole. What happens to it when the poles swap?'),   // lỗi: đảo pin không đổi chiều dòng điện
        o('Vẫn sáng, dòng điện trong mạch đổi chiều', 'It stays lit; the current in the loop reverses', 'Dòng điện đổi chiều, LED cũng quay ngược lại, nên dòng điện vẫn qua LED đúng chiều.', 'The current reverses and so does the LED, so the current still passes through the LED the right way.', true),
        o('Tắt, vì đèn LED chỉ lắp được một lần', 'It goes out, because an LED works in only one position', 'Đèn LED không kén chỗ đặt, chỉ cần dòng điện đi đúng chiều qua hai chân đèn. Con kiểm lại chiều đó.', 'An LED does not mind where it sits; it only needs current to pass its legs the right way. Check that direction.')   // lỗi: hiểu sai "một chiều" của LED
      ], 'Đảo pin làm dòng điện quy ước trong mạch đổi chiều. Đảo thêm hai chân LED thì dòng điện lại đi đúng chiều qua đèn, nên đèn vẫn sáng.', 'Reversing the battery reverses the conventional current. Reversing the LED as well means the current again passes through it the right way, so it stays lit.'),
      // q05 · đọc bảng · nhiệt có ích ở bàn là, nồi chiên; hao phí ở máy bơm (320 J) và quạt (240 J)
      q('q05', 'real-world', 'p8-current-effects', 'Giả sử mỗi đồ dùng trong bảng đều nhận 1 000 J điện năng. Đồ dùng nào toả ra nhiều nhiệt hao phí nhất, tức là phần nhiệt không có ích?', 'Suppose each device in the table takes in 1 000 J of electrical energy. Which one wastes the most energy as heat that is of no use?', [
        o('Máy bơm nước', 'The water pump', 'Máy bơm cần quay để đẩy nước, không cần nóng lên.', 'A pump needs to turn and push water, not to get hot.', true),
        o('Bàn là', 'The iron', 'Số ở hàng này lớn nhất, nhưng bàn là dùng nhiệt để làm việc gì? Con tách nhiệt có ích ra trước rồi mới so.', 'This row has the largest number, but what does an iron use its heat for? Set the useful heat aside before comparing.'),   // lỗi: chọn số lớn nhất, coi mọi nhiệt là hao phí
        o('Nồi chiên', 'The air fryer', 'Nồi chiên cần nóng thì thức ăn mới chín. Con tìm trong các đồ dùng không cần nóng lên.', 'An air fryer must be hot to cook food. Look among the devices that do not need to get hot.'),   // lỗi: coi nhiệt nấu ăn là hao phí
        o('Quạt điện', 'The fan', 'Nhiệt ở quạt đúng là không có ích, nhưng con so tiếp với đồ dùng khác cũng chạy bằng động cơ.', 'Heat in a fan is indeed of no use, but compare it with the other device that runs on a motor.')   // lỗi: chưa so đủ
      ], 'Bàn là và nồi chiên dùng tác dụng nhiệt có ích. Ở máy bơm và quạt, dòng điện làm động cơ nóng lên là hao phí, và 320 J > 240 J. Đồ đang cắm điện thì con để người lớn xử lí.', 'The iron and the air fryer make good use of the heating effect. In the pump and the fan, the current heats the motor for nothing, and 320 J > 240 J. Leave plugged-in devices to an adult.', figHeat),
      // q06 · tìm lỗi sai · mạch nối tiếp: I như nhau; 0,23 là 0,32 viết đảo chữ số
      q('q06', 'find-error', 'p8-meters', 'Ba ampe kế giống nhau, còn tốt, được mắc đúng trong mạch như hình. Kim đứng yên rồi nhóm Vy mới đọc và ghi số. Cách giải thích nào hợp lí nhất?', 'Three identical, working ammeters are connected correctly as shown. Vy’s group waits until the needles are steady, then reads and writes down the values. Which explanation is the most reasonable?', [
        o('Hai bóng đèn đã dùng bớt một phần dòng điện', 'The two lamps used up part of the current', 'Đèn đổi năng lượng điện thành ánh sáng và nhiệt, không làm mất dòng điện. Con so số 1 và số 2, hai bên một bóng đèn.', 'A lamp turns electrical energy into light and heat; it does not use up current. Compare No. 1 and No. 2, on either side of a lamp.'),   // lỗi: đèn "ăn bớt" dòng điện
        o('Ampe kế gần cực âm bao giờ cũng chỉ ít hơn', 'An ammeter near the negative pole always reads less', 'Trên một vòng dây, chỗ gần hay xa cực nào có làm cường độ dòng điện khác đi không?', 'In a single loop, does being nearer to one pole change the current?'),   // lỗi: dòng điện yếu dần theo đường đi
        o('Phải cộng cả ba số mới ra dòng điện của mạch', 'The three values must be added to get the current', 'Cùng một dòng điện lần lượt đi qua ba đồng hồ, nên cộng lại là đếm nó ba lần. Con so ba số với nhau.', 'The same current passes the three meters in turn, so adding counts it three times. Compare the three values.'),   // lỗi: cộng dòng điện trong mạch nối tiếp
        o('Nhóm đã đọc hoặc ghi nhầm một trong ba số', 'The group misread or miswrote one of the values', 'Ba ampe kế trên một vòng dây phải chỉ như nhau.', 'Three ammeters in one loop must show the same value.', true)
      ], 'Mạch chỉ có một vòng dây nên cường độ dòng điện ở mọi chỗ như nhau. Số thứ ba khác hai số kia, rất có thể nhóm viết đảo hai chữ số. Nhóm nên đọc lại.', 'The circuit is one loop, so the current is the same everywhere. The third value is different, probably because two digits were swapped. The group should read it again.', figThree),
      // q07 · vận dụng · 0,05 A = 50 mA; 480 mA; 0,6 A = 600 mA
      q('q07', 'compute', 'p8-meters', 'Bảng ghi cường độ dòng điện qua ba đồ dùng chạy pin (số giả sử). Xếp các đồ dùng theo dòng điện từ nhỏ đến lớn thì được thứ tự nào?', 'The table gives the current in three battery devices (made-up values). Put the devices in order from the smallest current to the largest.', [
        o('Đồng hồ, đèn pin, loa mini', 'Clock, torch, mini speaker', 'Thứ tự này so các con số mà bỏ qua đơn vị. Con đổi hết sang mA rồi so lại.', 'This order compares the numbers and ignores the units. Change everything to mA and compare again.'),   // lỗi: 0,05 < 0,6 < 480
        o('Đèn pin, loa mini, đồng hồ', 'Torch, mini speaker, clock', 'Thứ tự này đi từ lớn đến nhỏ. Con đọc lại yêu cầu của đề.', 'This runs from the largest to the smallest. Read the question again.'),   // lỗi: xếp ngược chiều
        o('Đồng hồ, loa mini, đèn pin', 'Clock, mini speaker, torch', 'Đổi cùng sang mA rồi mới so được.', 'The values can be compared once they are all in mA.', true),
        o('Loa mini, đồng hồ, đèn pin', 'Mini speaker, clock, torch', 'Số đo bằng mA chưa chắc nhỏ hơn số đo bằng A. Con đổi 480 mA sang ampe để xem.', 'A value in mA is not always smaller than one in A. Change 480 mA to amperes and see.')   // lỗi: cứ mA là nhỏ hơn A
      ], '1 A = 1 000 mA nên đồng hồ có 0,05 A = 50 mA, đèn pin có 0,6 A = 600 mA. Vậy 50 mA < 480 mA < 600 mA.', '1 A = 1 000 mA, so the clock has 0.05 A = 50 mA and the torch has 0.6 A = 600 mA. So 50 mA < 480 mA < 600 mA.', figCurrents)
    ] },
    { title: { vi: 'Phần 2 · Nhiệt (Chương VI)', en: 'Part 2 · Heat (Chapter VI)' }, items: [
      // q08 · thông hiểu · cùng nhiệt độ, lượng nước gấp ba
      q('q08', 'explain', 'p8-thermal-energy', 'Từ một bình nước ấm, thầy cô rót 100 mL vào cốc M và 300 mL vào cốc N. Đo ngay, nước ở hai cốc cùng 40 °C. So sánh nào đúng?', 'From one jug of warm water, a teacher pours 100 mL into cup M and 300 mL into cup N. Measured at once, both are at 40 °C. Which comparison is right?', [
        o('Phân tử nhanh như nhau, nội năng của N lớn hơn', 'Molecules equally fast; N has more internal energy', 'Cùng nhiệt độ nhưng cốc N có nhiều phân tử hơn.', 'The temperature is the same, but cup N has more molecules.', true),
        o('Phân tử nhanh như nhau, nội năng cũng bằng nhau', 'Molecules equally fast; internal energy also equal', 'Nội năng là tổng năng lượng của mọi phân tử. Con so số phân tử ở hai cốc.', 'Internal energy is the total for all the molecules. Compare how many each cup has.'),   // lỗi: coi nội năng chỉ do nhiệt độ
        o('Phân tử ở N nhanh hơn, nội năng của N lớn hơn', 'Molecules in N faster; N has more internal energy', 'Phân tử nhanh hay chậm gắn với nhiệt độ, không gắn với lượng nước. Con xem lại số đo ở hai cốc.', 'How fast molecules move goes with temperature, not with the amount of water. Look at the two readings.'),   // lỗi: nhiều nước thì phân tử nhanh hơn
        o('Phân tử ở M nhanh hơn, nội năng hai cốc bằng nhau', 'Molecules in M faster; internal energy equal', 'Cốc ít nước không làm phân tử chạy nhanh hơn khi nhiệt độ như nhau. Con xét riêng nhiệt độ rồi mới xét lượng nước.', 'Less water does not make molecules faster at the same temperature. Consider temperature first, then the amount of water.')   // lỗi: tưởng năng lượng chia đều cho ít phân tử
      ], 'Nhiệt độ bằng nhau nên các phân tử chuyển động nhanh như nhau. Cốc N có lượng nước gấp ba, tức là nhiều phân tử hơn, nên nội năng lớn hơn.', 'Equal temperatures mean the molecules move equally fast. Cup N has three times as much water, so more molecules and more internal energy.'),
      // q09 · vận dụng · cùng năng lượng, nước gấp 4 thì độ tăng còn 1/4: 8 : 4 = 2
      q('q09', 'compute', 'p8-thermal-energy', 'Trong thí nghiệm, dây đốt cấp một lượng năng lượng thì 200 g nước nóng thêm 8 °C. Cấp đúng lượng năng lượng ấy cho 800 g nước thì nước nóng thêm bao nhiêu? Bỏ qua hao phí.', 'In an experiment, a heating wire supplies some energy and 200 g of water warms by 8 °C. If exactly the same energy goes to 800 g of water, how much does it warm by? Ignore losses.', [
        o('32 °C', '32 °C', 'Kết quả này cho nhiều nước nóng lên nhiều hơn. Cùng một phần năng lượng mà chia cho nhiều nước hơn thì sao?', 'This makes more water warm up more. What happens when the same energy is shared by more water?'),   // lỗi: nhân 4 thay vì chia 4
        o('8 °C', '8 °C', 'Số này đúng khi lượng nước không đổi. Con so lượng nước ở hai lần đun.', 'That would be right if the amount of water stayed the same. Compare the two amounts.'),   // lỗi: tưởng cùng năng lượng thì nóng như nhau
        o('2 °C', '2 °C', 'Nước gấp 4 lần nên số độ tăng thêm chỉ còn một phần tư.', 'There is 4 times as much water, so the rise is only a quarter.', true),
        o('Chưa biết, thiếu nhiệt độ lúc đầu', 'Not known: the starting temperature is missing', 'Đề hỏi số độ tăng thêm, không hỏi nhiệt độ cuối. Con so năng lượng và lượng nước ở hai lần.', 'The question asks for the rise, not the final temperature. Compare the energy and the water in the two runs.')   // lỗi: nhầm độ tăng với nhiệt độ cuối
      ], '800 g gấp 200 g là 4 lần. Cùng năng lượng chia cho lượng nước gấp 4 thì độ tăng nhiệt độ giảm 4 lần: 8 : 4 = 2 (°C).', '800 g is 4 times 200 g. The same energy shared by 4 times as much water gives a rise 4 times smaller: 8 : 4 = 2 °C.'),
      // q10 · đọc biểu đồ · thời gian dài nhất ↔ dẫn nhiệt kém nhất
      q('q10', 'real-world', 'p8-heat-transfer', 'Ba thanh cùng cỡ làm bằng chất P, Q, R. Thầy cô hơ nóng một đầu như nhau và gắn một hạt sáp ở đầu kia (số liệu giả sử). Nên chọn chất nào làm cán chảo để đỡ nóng tay?', 'Three rods of the same size are made of solids P, Q and R. A teacher heats one end of each in the same way, with a wax bead on the other end (made-up data). Which solid is best for a pan handle that stays cooler?', [
        o('Chất P, vì hạt sáp rơi sớm nhất', 'Solid P, because its bead falls first', 'Sáp rơi sớm cho biết nhiệt tới đầu kia nhanh hay chậm? Con nghĩ tới bàn tay đặt ở đầu đó.', 'What does an early fall tell you about how fast heat arrives? Imagine your hand at that end.'),   // lỗi: tưởng dẫn nhiệt tốt thì tay đỡ nóng
        o('Chất Q, vì thời gian ở mức vừa phải', 'Solid Q, because its time is in the middle', 'Cán chảo không cần mức vừa phải. Con so xem ở thanh nào nhiệt đi tới tay chậm hơn.', 'A handle does not need a middle value. Compare which rod lets heat reach the hand more slowly.'),   // lỗi: chọn theo cảm giác "vừa phải"
        o('Chất R, vì hạt sáp rơi muộn nhất', 'Solid R, because its bead falls last', 'Nhiệt đi qua R chậm nhất, nên R dẫn nhiệt kém nhất.', 'Heat passes through R most slowly, so R is the poorest conductor.', true),
        o('Chất nào cũng được, vì ba thanh cùng cỡ', 'Any of them, because the rods are the same size', 'Ba thanh cùng cỡ là để so sánh cho công bằng. Con dùng thời gian trong biểu đồ để thấy ba chất khác nhau.', 'The equal size only makes the test fair. Use the times in the chart to see how the solids differ.')   // lỗi: coi kích thước quyết định tất cả
      ], 'Hạt sáp rơi càng muộn thì nhiệt truyền dọc thanh càng chậm. R dẫn nhiệt kém nhất trong ba chất nên hợp làm cán chảo. Chảo đang nóng thì con vẫn nhờ người lớn nhấc.', 'The later the bead falls, the more slowly heat travels along the rod. R conducts worst of the three, so it suits a handle. Still ask an adult to lift a hot pan.', figWax),
      // q11 · nhận biết · bề mặt sáng, nhẵn phản xạ tia nhiệt
      q('q11', 'real-world', 'p8-heat-transfer', 'Sau cuộc chạy dài giữa trời lạnh, ban tổ chức choàng cho mỗi người một tấm chăn mỏng có mặt sáng bóng và nhẵn. Riêng mặt sáng bóng ấy chủ yếu làm giảm cách truyền nhiệt nào từ cơ thể?', 'After a long race on a cold day, each runner is wrapped in a thin blanket with a smooth, shiny surface. Which way of losing heat from the body does the shiny surface itself mainly reduce?', [
        o('Dẫn nhiệt', 'Conduction', 'Dẫn nhiệt tuỳ vào chất liệu và độ dày, không tuỳ vào màu sáng hay sẫm. Con nghĩ tới việc bề mặt nhẵn bóng làm gì với tia nhiệt.', 'Conduction depends on material and thickness, not on how shiny it is. Think about what a shiny surface does to heat rays.'),   // lỗi: coi mọi cách giữ ấm là cản dẫn nhiệt
        o('Bức xạ nhiệt', 'Radiation', 'Mặt sáng, nhẵn phản xạ nhiều tia nhiệt trở lại cơ thể.', 'A smooth, shiny surface reflects much of the heat radiation back to the body.', true),
        o('Đối lưu', 'Convection', 'Muốn cản đối lưu thì phải chặn dòng không khí. Một tấm chăn sẫm màu cũng chắn gió được, vậy mặt sáng bóng thêm được gì?', 'Stopping convection means blocking air flow. A dark blanket blocks wind too, so what does the shine add?'),   // lỗi: nhầm việc chắn gió với việc của mặt bóng
        o('Cả ba cách như nhau', 'All three equally', 'Cả tấm chăn có thể cản nhiều cách, nhưng đề chỉ hỏi mặt sáng bóng. Con xét riêng đặc điểm này.', 'The whole blanket may reduce several ways, but the question is only about the shiny surface. Consider that feature alone.')   // lỗi: không tách riêng yếu tố được hỏi
      ], 'Bề mặt sáng, nhẵn phản xạ mạnh tia nhiệt, giống lớp tráng bạc của phích nước. Vì thế cơ thể mất ít nhiệt hơn do bức xạ nhiệt.', 'Smooth, shiny surfaces reflect heat rays strongly, like the silvered layer in a vacuum flask. So the body loses less heat by radiation.'),
      // q12 · nếu… thì… · khí nở nhưng thoát ra
      q('q12', 'what-if', 'p8-thermal-expansion', 'Quả bóng bàn bị móp nhưng vỏ còn kín. Người lớn thả bóng vào nước nóng thì chỗ móp phồng lên. Nếu vỏ bóng có một lỗ thủng nhỏ thì chỗ móp thế nào?', 'A table-tennis ball is dented, but its shell is still sealed. An adult puts it in hot water and the dent pops out. What if the shell had a tiny hole?', [
        o('Hầu như không phồng, vì khí nở ra thoát qua lỗ', 'It hardly pops out, as the expanding air escapes', 'Khí trong bóng thoát bớt nên không ép vỏ bóng ra được.', 'The air leaks out, so it cannot push the shell outwards.', true),
        o('Vẫn phồng như cũ, vì vỏ nhựa nóng lên thì nở ra', 'It pops out as before, as the warm plastic expands', 'Vỏ nhựa là chất rắn, nở rất ít. Con nghĩ xem thứ gì trong bóng nở nhiều hơn hẳn.', 'The shell is a solid and expands very little. What inside the ball expands far more?'),   // lỗi: tưởng vỏ nở làm hết móp
        o('Phồng nhanh hơn, vì có thêm nước chui vào bóng', 'It pops out faster, as water also gets in', 'Nước lọt vào không căng được một vỏ bóng có chỗ hở. Con lần xem lúc bóng còn kín, cái gì đẩy vỏ ra.', 'Water leaking in cannot stretch a shell that has an opening. What pushed the shell when it was sealed?'),   // lỗi: gán lực đẩy cho nước
        o('Móp sâu thêm, vì khí trong bóng nóng lên thì co lại', 'It dents more, as the warm air inside shrinks', 'Chất khí thay đổi thể tích thế nào khi nóng lên? Con nhớ lại rồi so với lúc bóng còn kín.', 'How does the volume of a gas change when it warms? Recall that and compare with the sealed ball.')   // lỗi: ngược quy luật nở vì nhiệt
      ], 'Lúc bóng kín, khí bên trong nóng lên, muốn nở ra nên ép vỏ phồng lại. Có lỗ thủng thì khí thoát ra ngoài, vỏ hầu như không bị ép. Nước nóng để người lớn làm.', 'In a sealed ball the air warms, tries to expand and pushes the dent out. With a hole the air escapes and hardly pushes the shell. Leave hot water to an adult.'),
      // q13 · đọc biểu đồ · hiệu 1,2 − 0,6 = 0,6 lớn nhất
      q('q13', 'real-world', 'p8-thermal-expansion', 'Ba thanh nhôm, đồng, thép dài và dày như nhau, cùng nóng thêm 50 °C (số liệu giả sử). Muốn băng kép cong rõ nhất khi nóng lên thì ghép chặt hai thanh nào?', 'Rods of aluminium, copper and steel, equal in length and thickness, are all warmed by 50 °C (made-up data). Which two should be fixed together to make the bimetallic strip that bends most when heated?', [
        o('Nhôm và đồng', 'Aluminium and copper', 'Hai thanh này nở nhiều nhất, nhưng băng kép cong là do hai thanh nở khác nhau. Con tính hiệu độ dài thêm của từng cặp.', 'These two expand most, but a strip bends because its two metals expand differently. Find the difference for each pair.'),   // lỗi: chọn hai kim loại nở nhiều nhất
        o('Đồng và thép', 'Copper and steel', 'Cặp này có nở khác nhau, nhưng còn cặp chênh nhau nhiều hơn. Con so tiếp các cặp.', 'This pair does expand differently, but another pair differs more. Keep comparing.'),   // lỗi: chưa so đủ các cặp
        o('Hai thanh nhôm', 'Two aluminium rods', 'Hai thanh cùng chất dài thêm như nhau, băng kép vẫn thẳng. Con tìm hai thanh nở khác nhau.', 'Two rods of the same metal lengthen equally, so the strip stays straight. Look for two that expand differently.'),   // lỗi: tưởng nở càng nhiều càng cong
        o('Nhôm và thép', 'Aluminium and steel', 'Độ dài thêm của hai thanh này chênh nhau nhiều nhất.', 'The extra lengths of these two differ the most.', true)
      ], 'Độ dài thêm chênh nhau: nhôm và đồng 0,3 mm, đồng và thép 0,3 mm, nhôm và thép 0,6 mm. Chênh càng nhiều thì băng kép càng cong.', 'The differences in extra length are 0.3 mm for aluminium and copper, 0.3 mm for copper and steel, and 0.6 mm for aluminium and steel. The bigger the difference, the more the strip bends.', figRods),
      // q14 · thiếu dữ kiện · chưa biết hai lượng nước nên chỉ biết 30 < t < 70
      q('q14', 'explain', 'p8-bath-mix', 'Ở phòng tập, người lớn trộn nước 70 °C với nước 30 °C để giặt khăn, nhưng không đo lượng nước mỗi loại. Bỏ qua hao phí, con biết gì về nhiệt độ cân bằng?', 'At a gym, an adult mixes water at 70 °C with water at 30 °C to wash towels, without measuring either amount. Ignoring losses, what do you know about the final temperature?', [
        o('Ở giữa 30 °C và 70 °C, chưa rõ bao nhiêu', 'Between 30 °C and 70 °C, but not exactly where', 'Muốn tính ra số cụ thể thì phải biết tỉ lệ hai lượng nước.', 'To get an exact value you need the ratio of the two amounts.', true),
        o('Đúng 50 °C, vì lấy trung bình cộng', 'Exactly 50 °C, by taking the average', 'Trung bình cộng chỉ dùng khi hai lượng nước bằng nhau. Con đọc lại xem đề có cho điều đó không.', 'The plain average works only for equal amounts of water. Does the question say they are equal?'),   // lỗi: luôn lấy trung bình cộng
        o('Đúng 40 °C, vì lấy 70 trừ đi 30', 'Exactly 40 °C, by taking 30 from 70', 'Phép trừ này cho biết hai loại nước chênh nhau bao nhiêu độ, không phải nhiệt độ sau khi trộn.', 'That subtraction gives how far apart the two temperatures are, not the mixed temperature.'),   // lỗi: lấy hiệu làm nhiệt độ cân bằng
        o('Cao hơn 70 °C, vì hai phần nước gộp lại', 'Above 70 °C, since the two amounts join up', 'Lượng nước cộng lại được, nhiệt độ thì không. Con nghĩ xem phần nước nóng toả nhiệt hay thu nhiệt.', 'Amounts of water add up, temperatures do not. Does the hot water give out heat or take it in?')   // lỗi: cộng nhiệt độ
      ], 'Nước nóng nguội bớt, nước lạnh ấm lên nên nhiệt độ cân bằng nằm giữa 30 °C và 70 °C. Nhiều nước nóng hơn thì gần 70 °C, nhiều nước lạnh hơn thì gần 30 °C. Đề thiếu hai lượng nước nên chưa tính được.', 'The hot water cools and the cold water warms, so the result lies between 30 °C and 70 °C. More hot water brings it nearer 70 °C, more cold water nearer 30 °C. Without the two amounts it cannot be calculated.')
    ] },
    { title: { vi: 'Phần 3 · Cơ thể, vận động, tiêu hoá (Chương VII)', en: 'Part 3 · The body, movement, digestion (Chapter VII)' }, items: [
      // q15 · nhận biết · tim ở khoang ngực, lệch trái người = bên phải hình
      q('q15', 'explain', 'b8-body-overview', 'Áo giáp tập võ che cả ngực và bụng. Hình vẽ thân một người nhìn từ phía trước. Tim của người đó ở gần vị trí nào nhất?', 'A martial-arts body protector covers the chest and belly. The picture shows a person’s torso from the front. Which spot is nearest to that person’s heart?', [
        o('Vị trí 1', 'Spot 1', 'Đúng khoang ngực rồi, nhưng trái và phải phải tính theo người trong hình. Con tưởng tượng người đó đang đứng đối diện mình.', 'The chest cavity is right, but left and right belong to the person in the picture. Imagine that person facing you.'),   // lỗi: tính trái, phải theo người xem
        o('Vị trí 2', 'Spot 2', 'Tim ở khoang ngực, hơi lệch về bên trái của người trong hình.', 'The heart is in the chest cavity, slightly towards the person’s own left.', true),
        o('Vị trí 3', 'Spot 3', 'Chỗ này nằm dưới cơ hoành. Con nhớ lại cơ hoành ngăn hai khoang nào và tim ở khoang nào.', 'This is below the diaphragm. Which two cavities does it separate, and which one holds the heart?'),   // lỗi: đặt tim vào khoang bụng, nhầm bên
        o('Vị trí 4', 'Spot 4', 'Bên thì đúng, nhưng chỗ này ở dưới cơ hoành. Con chọn lại khoang chứa tim.', 'The side is right, but this is below the diaphragm. Choose the cavity that holds the heart.')   // lỗi: đặt tim vào khoang bụng
      ], 'Tim nằm trong khoang ngực, phía trên cơ hoành, hơi lệch trái. Người trong hình quay mặt về phía con, nên bên trái của người đó ở bên phải hình.', 'The heart is in the chest cavity above the diaphragm, slightly to the left. The person is facing you, so their left is on the right of the picture.', figTorso),
      // q16 · tìm lỗi sai
      q('q16', 'find-error', 'b8-body-overview', 'Giữa hai hiệp bóng rổ, Nam ngồi nghỉ và nói: “Lúc này chỉ hệ hô hấp và hệ tuần hoàn làm việc, các hệ khác ngừng hẳn.” Câu nào sửa lại đúng cho Nam?', 'Between two halves of a basketball match, Nam sits down and says: “Now only my respiratory and circulatory systems work; the others have stopped.” Which sentence corrects Nam?', [
        o('Lúc nghỉ, hệ tuần hoàn cũng ngừng như các hệ khác', 'At rest the circulatory system stops too', 'Ngồi nghỉ con vẫn bắt được mạch ở cổ tay. Con nghĩ xem điều đó cho biết gì.', 'You can still feel the pulse at your wrist while resting. What does that tell you?'),   // lỗi: nghỉ là ngừng
        o('Mỗi lúc chỉ có một hệ cơ quan được làm việc', 'Only one organ system can work at a time', 'Con vừa thở vừa có tim đập, vậy đã có hai hệ cùng làm việc. Con xét thêm các hệ còn lại.', 'You breathe while your heart beats, so two systems already work together. Consider the others too.'),   // lỗi: các hệ làm việc luân phiên
        o('Lúc nghỉ, chỉ hệ vận động và hệ thần kinh ngừng hẳn', 'At rest only the movement and nervous systems stop', 'Ngồi thẳng lưng vẫn cần cơ, nghe huấn luyện viên vẫn cần não. Con thử tìm xem có hệ nào thật sự ngừng không.', 'Sitting up still needs muscles, and listening to the coach still needs the brain. Does any system really stop?'),   // lỗi: không cử động thì cơ và thần kinh nghỉ
        o('Các hệ vẫn cùng làm việc, chỉ khác mức độ', 'All systems still work, only at different levels', 'Lúc nghỉ, tim đập chậm lại, còn não, thận, ruột vẫn làm việc.', 'At rest the heart slows down, while the brain, kidneys and gut keep working.', true)
      ], 'Tám hệ cơ quan luôn phối hợp thành một khối thống nhất. Khi vận động hay nghỉ ngơi, mức làm việc của từng hệ thay đổi chứ không hệ nào ngừng hẳn.', 'The eight organ systems always work together as one body. Between exercise and rest each system changes how hard it works, but none of them stops.'),
      // q17 · nếu… thì… · moment của tạ giảm 3 lần
      q('q17', 'what-if', 'b8-movement', 'Bạn trong hình giữ yên cẳng tay nằm ngang với một vòng tạ. Dời chính vòng tạ đó từ chỗ cách khuỷu 30 cm vào chỗ cách khuỷu 10 cm. Lực kéo của cơ trước cánh tay thay đổi thế nào?', 'The person in the picture holds the forearm level with a ring weight on it. The same weight is moved from 30 cm to 10 cm from the elbow. How does the pull of the front arm muscle change?', [
        o('Nhỏ đi, vì tạ gần điểm tựa hơn', 'Smaller, as the weight is nearer the pivot', 'Khớp khuỷu là điểm tựa. Tạ càng gần điểm tựa thì càng dễ giữ.', 'The elbow joint is the pivot. The nearer the weight, the easier it is to hold.', true),
        o('Lớn lên, vì tạ gần chỗ cơ bám hơn', 'Larger, as the weight is nearer the muscle', 'Con thử nghĩ tới cây bập bênh: vật nặng ngồi gần trục thì dễ hay khó nâng? Con dùng khoảng cách tới khuỷu để xét.', 'Think of a seesaw: is a load near the pivot easy or hard to lift? Use the distance to the elbow.'),   // lỗi: xét khoảng cách tới chỗ cơ bám thay vì tới khớp
        o('Như cũ, vì tạ vẫn nặng như trước', 'The same, as the weight has not changed', 'Tạ vẫn nặng như cũ, nhưng tác dụng làm quay còn tuỳ khoảng cách tới điểm tựa. Con xem khoảng cách nào đã đổi.', 'The weight is the same, but its turning effect also depends on the distance to the pivot. Which distance changed?'),   // lỗi: bỏ qua cánh tay đòn
        o('Bằng 0, vì xương tự đỡ được tạ', 'Zero, as the bone holds the weight itself', 'Xương chỉ là thanh đòn. Không có cơ kéo thì cẳng tay sẽ rơi xuống. Con tìm xem đại lượng nào thay đổi khi dời tạ.', 'The bone is only the lever bar. Without a pull the forearm would drop. What changes when the weight moves?')   // lỗi: tưởng xương tự sinh lực
      ], 'Cẳng tay là đòn bẩy, khớp khuỷu là điểm tựa. Tạ ở gần khuỷu hơn thì cánh tay đòn của tạ ngắn hơn, moment nhỏ hơn, nên cơ kéo nhẹ hơn mà vẫn giữ được.', 'The forearm is a lever with the elbow joint as its pivot. Nearer the elbow, the weight has a shorter lever arm and a smaller moment, so the muscle needs less pull to hold it.', figArm),
      // q18 · đọc đồ thị · khối lượng xương giảm ⇒ dễ gãy hơn
      q('q18', 'explain', 'b8-movement', 'Đồ thị cho khối lượng xương của một người ở ba lần đo, so với lúc 30 tuổi (số liệu giả sử). Điều nào phù hợp với đồ thị?', 'The graph shows one person’s bone mass in three measurements, compared with age 30 (made-up data). Which statement fits the graph?', [
        o('Xương ở tuổi 70 cứng chắc hơn nhờ dùng lâu năm', 'At 70 the bones are stronger from years of use', 'Đường đồ thị đi lên hay đi xuống? Con đọc giá trị ở tuổi 70 rồi so với tuổi 30.', 'Does the line go up or down? Read the value at 70 and compare it with 30.'),   // lỗi: xương già thì cứng chắc hơn
        o('Người đó mất dần xương, tuổi 70 còn 70 chiếc xương', 'Bones disappear, so 70 bones are left at age 70', 'Trục đứng ghi phần trăm khối lượng, không phải số chiếc xương. Con đọc lại tên trục.', 'The vertical axis gives a percentage of mass, not the number of bones. Read the axis name again.'),   // lỗi: đọc nhầm đại lượng trên trục
        o('Ở tuổi 70, xương dễ gãy hơn nếu bị ngã', 'At 70 the bones break more easily in a fall', 'Khối lượng xương giảm thì xương kém chắc hơn.', 'With less bone mass, the bones are weaker.', true),
        o('Từ tuổi 30 tới 50, khối lượng xương không đổi', 'From 30 to 50 the bone mass stays the same', 'Con đặt thước ngang qua điểm ở tuổi 30 rồi xem điểm ở tuổi 50 nằm trên hay dưới thước.', 'Lay a ruler level with the point at 30 and see whether the point at 50 is on it.')   // lỗi: đọc đoạn dốc thoải thành nằm ngang
      ], 'Khối lượng xương giảm từ 100% xuống 90% rồi 70%. Khi khối lượng xương giảm nhiều, xương dễ gãy hơn. Ăn đủ calcium và vitamin D, vận động đều giúp giữ xương khoẻ.', 'Bone mass falls from 100% to 90% and then 70%. When much bone mass is lost, bones break more easily. Enough calcium and vitamin D and regular exercise help keep bones healthy.', figBone),
      // q19 · đọc bảng · tinh bột bắt đầu ở miệng, protein ở dạ dày, lipid ở ruột non
      q('q19', 'explain', 'b8-digestion', 'Bảng cho biết sau khi rời mỗi chặng, bao nhiêu phần trăm mỗi chất chưa bị enzyme cắt (số liệu giả sử). X, Y, Z lần lượt là chất nào?', 'The table shows what percentage of each food has not yet been cut by enzymes on leaving each stage (made-up data). What are X, Y and Z, in that order?', [
        o('Protein, tinh bột, lipid', 'Protein, starch, lipid', 'X đã giảm ngay ở miệng. Con nhớ lại enzyme trong nước bọt cắt chất nào.', 'X already drops in the mouth. Which food does the enzyme in saliva cut?'),   // lỗi: đổi chỗ protein và tinh bột
        o('Tinh bột, protein, lipid', 'Starch, protein, lipid', 'Ba chất bắt đầu bị cắt lần lượt ở miệng, dạ dày và ruột non.', 'The three foods start being cut in the mouth, the stomach and the small intestine.', true),
        o('Tinh bột, lipid, protein', 'Starch, lipid, protein', 'Y giảm ở dạ dày. Con xem lại enzyme của dịch vị cắt chất nào.', 'Y drops in the stomach. Which food does the enzyme in gastric juice cut?'),   // lỗi: tưởng dạ dày cắt lipid
        o('Lipid, protein, tinh bột', 'Lipid, protein, starch', 'Con xem lại hàng X và hàng Z: chất nào bắt đầu giảm từ miệng, chất nào phải chờ tới ruột non?', 'Look at rows X and Z again: which food drops from the mouth on, and which waits until the small intestine?')   // lỗi: đổi chỗ tinh bột và lipid
      ], 'X giảm từ miệng nên là tinh bột. Y tới dạ dày mới giảm nên là protein. Z tới ruột non mới bị cắt nên là lipid. Cả ba đều tiêu hoá xong ở ruột non.', 'X drops from the mouth on, so it is starch. Y drops only in the stomach, so it is protein. Z is cut only in the small intestine, so it is lipid. All three are finished in the small intestine.', figEnzyme),
      // q20 · đời sống · bữa ăn cân đối
      q('q20', 'real-world', 'b8-digestion', 'Từ khi vào đội bóng rổ, bữa nào Duy cũng chỉ ăn thịt với trứng, bỏ cơm và rau, vì nghĩ nhiều đạm là đủ khoẻ. Lời khuyên nào hợp lí nhất?', 'Since joining the basketball team, Duy eats only meat and eggs at every meal and leaves out rice and vegetables, thinking plenty of protein is enough. Which advice is best?', [
        o('Cứ ăn như vậy, vì người chơi thể thao chỉ cần đạm', 'Carry on, as people who play sport need only protein', 'Khi chạy nhảy, cơ thể cần năng lượng, mà tinh bột là nguồn cho năng lượng. Con xem khay ăn đang thiếu nhóm nào.', 'Running and jumping take energy, and starchy food supplies it. Which groups are missing from the tray?'),   // lỗi: chỉ cần thật nhiều đạm
        o('Đổi thịt sang cá là bữa ăn đã đủ các nhóm chất', 'Swap meat for fish and every food group is there', 'Cá, thịt, trứng cùng thuộc một nhóm. Con đếm xem bữa ăn mới có bao nhiêu nhóm.', 'Fish, meat and eggs belong to one group. Count how many groups the new meal has.'),   // lỗi: đổi món trong cùng nhóm coi như đủ nhóm
        o('Giữ các món ấy và uống nước ngọt để có thêm sức', 'Keep the same food and add soft drinks for energy', 'Nước ngọt nhiều đường, là thứ nên hạn chế. Con tìm món cho năng lượng và chất xơ trong bữa cơm thường ngày.', 'Soft drinks are high in sugar and should be limited. Look for foods that give energy and fibre in an everyday meal.'),   // lỗi: lấy đường thay tinh bột, rau
        o('Ăn thêm cơm và rau quả cho đủ các nhóm chất', 'Add rice, vegetables and fruit for every food group', 'Mỗi nhóm chất làm một việc riêng, không thay cho nhau được.', 'Each food group has its own job and cannot replace another.', true)
      ], 'Tinh bột cho năng lượng, chất đạm giúp lớn lên, rau quả cho vitamin, chất khoáng và chất xơ. Bữa ăn cân đối cần đủ các nhóm.', 'Starch gives energy, protein helps growth, and vegetables and fruit give vitamins, minerals and fibre. A balanced meal needs all the groups.')
    ] },
    { title: { vi: 'Phần 4 · Máu, tuần hoàn, hô hấp (Chương VII)', en: 'Part 4 · Blood, circulation, breathing (Chapter VII)' }, items: [
      // q21 · tính · (33 − 19) · 4 = 56
      q('q21', 'compute', 'b8-circulation', 'Minh đếm mạch ở cổ tay trong 15 giây: lúc ngồi nghỉ được 19 nhịp, ngay sau khi nhảy dây được 33 nhịp (số giả sử). Coi tim đập đều trong lúc đếm. Mỗi phút tim Minh đập nhanh hơn lúc nghỉ bao nhiêu nhịp?', 'Minh counts the pulse at the wrist for 15 seconds: 19 beats at rest and 33 beats just after skipping (made-up numbers). Assume a steady beat while counting. How many more beats per minute is that than at rest?', [
        o('14 nhịp', '14 beats', 'Số này là phần tăng trong 15 giây. Đề hỏi trong một phút.', 'That is the increase in 15 seconds. The question asks about one minute.'),   // lỗi: 33 − 19, quên đổi ra phút
        o('76 nhịp', '76 beats', 'Số này là nhịp tim mỗi phút lúc nghỉ. Con còn phải so với lúc sau khi nhảy.', 'That is the resting rate per minute. You still have to compare it with the rate after skipping.'),   // lỗi: 19 · 4
        o('56 nhịp', '56 beats', 'Một phút có bốn lần 15 giây.', 'One minute is four lots of 15 seconds.', true),
        o('132 nhịp', '132 beats', 'Số này là nhịp tim mỗi phút sau khi nhảy, chưa trừ lúc nghỉ. Con đọc lại đề xem cần tìm phần nào.', 'That is the full rate after skipping, without taking away the resting rate. Read again what is asked.')   // lỗi: 33 · 4
      ], 'Lúc nghỉ: 19 × 4 = 76 nhịp/phút. Sau khi nhảy: 33 × 4 = 132 nhịp/phút. Chênh nhau 132 − 76 = 56 nhịp/phút, vì cơ đang cần nhiều oxygen hơn.', 'At rest: 19 × 4 = 76 beats per minute. After skipping: 33 × 4 = 132. The difference is 132 − 76 = 56 beats per minute, because the muscles need more oxygen.'),
      // q22 · nhận biết qua hình · bạch cầu
      q('q22', 'explain', 'b8-circulation', 'Thầy cô chiếu hình phóng to một giọt máu người. Tế bào mà mũi tên chỉ vào làm việc gì cho cơ thể?', 'A teacher shows a magnified drop of human blood. What does the cell marked by the arrow do for the body?', [
        o('Chở oxygen đi khắp cơ thể', 'It carries oxygen around the body', 'Loại tế bào chở oxygen có màu đỏ, hình đĩa và rất nhiều. Con so với tế bào ở mũi tên.', 'The cells that carry oxygen are red, disc-shaped and very numerous. Compare them with the marked cell.'),   // lỗi: nhầm với hồng cầu
        o('Chống vi khuẩn xâm nhập', 'It fights bacteria that get in', 'Tế bào to, có nhân này là bạch cầu.', 'This large cell with a nucleus is a white blood cell.', true),
        o('Làm máu đông ở vết đứt', 'It helps blood clot at a cut', 'Việc này do những mảnh tế bào rất nhỏ làm. Con so kích thước rồi chọn lại.', 'That is the job of very small cell pieces. Compare the sizes and choose again.'),   // lỗi: nhầm với tiểu cầu
        o('Cắt nhỏ tinh bột trong máu', 'It cuts up starch in the blood', 'Tinh bột bị enzyme cắt trong ống tiêu hoá, trước khi các chất vào máu. Con nhớ lại ba loại tế bào máu.', 'Starch is cut by enzymes in the digestive tract, before nutrients enter the blood. Recall the three kinds of blood cells.')   // lỗi: gán việc của hệ tiêu hoá cho tế bào máu
      ], 'Bạch cầu to hơn hồng cầu và có nhân. Bạch cầu bảo vệ cơ thể bằng cách nuốt vi khuẩn và tạo kháng thể.', 'White blood cells are larger than red ones and have a nucleus. They protect the body by engulfing bacteria and making antibodies.', figSmear),
      // q23 · thông hiểu
      q('q23', 'explain', 'b8-breathing', 'Nga dùng thước dây đo vòng ngực khi tập bơi: lúc thở ra hết là 70 cm, lúc hít thật sâu là 74 cm (số giả sử). Vì sao hít sâu thì số đo tăng?', 'At swimming practice Nga measures around her chest: 70 cm after breathing right out and 74 cm after a deep breath in (made-up numbers). Why is it larger after breathing in?', [
        o('Cơ liên sườn co, nâng các xương sườn lên', 'The rib muscles contract and lift the ribs', 'Xương sườn nâng lên làm lồng ngực rộng ra.', 'Lifting the ribs makes the chest wider.', true),
        o('Cơ trong phổi co, làm phổi tự phồng to', 'Muscles in the lungs contract and inflate them', 'Phổi không có cơ. Con tìm xem những cơ nào quanh lồng ngực làm việc khi hít vào.', 'The lungs have no muscle. Which muscles around the chest work when you breathe in?'),   // lỗi: phổi tự co giãn
        o('Xương sườn dài ra mỗi khi có khí đi vào', 'The ribs grow longer whenever air comes in', 'Xương không dài ra rồi ngắn lại theo hơi thở. Con nghĩ xem xương sườn đổi vị trí thế nào và nhờ đâu.', 'Bones do not lengthen and shorten with each breath. How do the ribs change position, and what moves them?'),   // lỗi: tưởng xương đổi chiều dài
        o('Cơ hoành dãn, đẩy các xương sườn ra xa', 'The diaphragm relaxes and pushes the ribs apart', 'Cơ hoành dãn là lúc thở ra. Con nhớ lại các cơ làm gì khi hít vào.', 'The diaphragm relaxes when you breathe out. Recall what the muscles do when you breathe in.')   // lỗi: đảo hoạt động của cơ hoành
      ], 'Khi hít vào, cơ liên sườn co nâng xương sườn, cơ hoành co hạ xuống. Lồng ngực rộng ra, phổi nở theo và không khí tràn vào.', 'When you breathe in, the rib muscles lift the ribs and the diaphragm contracts and moves down. The chest gets larger, the lungs expand with it and air flows in.'),
      // q24 · thí nghiệm · khí thở ra nhiều CO₂ hơn
      q('q24', 'connect', 'b8-breathing', 'Khí CO₂ làm nước vôi trong vẩn đục. Thầy cô sục cùng một lượng khí, trong cùng thời gian, vào hai ống như hình. Thí nghiệm cho biết điều gì?', 'CO₂ turns limewater cloudy. A teacher passes the same amount of gas for the same time into two tubes, as shown. What does the test tell you?', [
        o('Khí thở ra không còn chút oxygen nào', 'Breathed-out air has no oxygen left', 'Nước vôi trong chỉ báo có CO₂, không đo oxygen. Con chỉ kết luận về chất mà thí nghiệm thử.', 'Limewater only shows CO₂; it does not measure oxygen. Conclude only about the gas being tested.'),   // lỗi: tưởng phổi lấy hết oxygen
        o('Không khí ta hít vào hoàn toàn không có CO₂', 'The air we breathe in has no CO₂ at all', 'Ống 1 còn trong thì chỉ biết lượng CO₂ ở đó quá ít để thấy đục. Con so hai ống với nhau.', 'A clear tube 1 only means there was too little CO₂ to see. Compare the two tubes.'),   // lỗi: không thấy là không có
        o('Phổi đã đổi hết khí hít vào thành CO₂', 'The lungs turned all the air into CO₂', 'Phổi là nơi trao đổi khí, không biến khí này thành khí khác. Con xem hai ống khác nhau ở điểm nào.', 'The lungs exchange gases; they do not turn one gas into another. How do the two tubes differ?'),   // lỗi: phổi tạo ra CO₂ từ không khí
        o('Khí thở ra có nhiều CO₂ hơn không khí', 'Breathed-out air has more CO₂ than ordinary air', 'Cùng lượng khí mà ống 2 vẩn đục trước.', 'With equal amounts of gas, only tube 2 has turned cloudy.', true)
      ], 'Lượng khí và thời gian như nhau mà chỉ ống 2 vẩn đục, nên khí thở ra chứa nhiều CO₂ hơn. CO₂ ấy do tế bào thải ra, theo máu về phổi. Thí nghiệm này do thầy cô làm.', 'With the same amount of gas and the same time, only tube 2 turned cloudy, so breathed-out air holds more CO₂. That CO₂ comes from the cells and travels in the blood to the lungs. Only a teacher does this test.', figLime)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Bài 22–25 · dòng điện + → công tắc → A → đèn → −; 0,45 A = 450 mA > 300 mA
    { id: 'tl1', points: 1, review: 'p8-circuits',
      prompt: { vi: '**Bài 1** (1 điểm). Trong giờ thực hành có thầy cô, nhóm Trang mắc mạch điện dùng pin như hình. Đèn đang sáng.\na) Dòng điện quy ước đi qua ampe kế, công tắc và bóng đèn theo thứ tự nào, kể từ cực dương của pin?\nb) Trong đoạn dây nối ampe kế với bóng đèn, các electron dịch chuyển về phía nào? Vì sao?\nc) Giả sử dòng điện qua đèn là 0,45 A. Ampe kế có giới hạn đo 300 mA có dùng được không? Vì sao?\nd) Trang muốn thay pin bằng ổ cắm 220 V để đèn sáng hơn. Con khuyên Trang thế nào, vì sao?',
        en: '**Problem 1** (1 point). In a lesson with their teacher, Trang’s group builds the battery circuit in the picture. The lamp is lit.\na) Starting from the positive pole of the cell, in what order does the conventional current pass the ammeter, the switch and the lamp?\nb) In the wire between the ammeter and the lamp, which way do the electrons move? Why?\nc) Suppose the current through the lamp is 0.45 A. Can an ammeter with a limit of 300 mA be used? Why?\nd) Trang wants to use a 220 V socket instead of the battery to make the lamp brighter. What do you advise, and why?' },
      solution: { vi: '• a) Cực dương của pin là vạch dài. Lần theo dây: cực dương → công tắc → ampe kế → bóng đèn → cực âm (0,25 điểm)\n• b) Electron đi từ bóng đèn về phía ampe kế, vì electron mang điện âm nên dịch chuyển ngược chiều dòng điện quy ước (0,25 điểm)\n• c) 0,45 A = 450 mA. Vì 450 mA > 300 mA, kim sẽ vượt giới hạn đo, nên không dùng được ampe kế này (0,25 điểm)\n• d) Khuyên Trang tuyệt đối không làm. Điện 220 V có thể gây điện giật chết người; học sinh chỉ thực hành với pin, còn điện lưới để người lớn xử lí (0,25 điểm)\n• Tự chấm: đủ bốn ý là **Đúng hết**; đúng hai hoặc ba ý, hoặc quên đổi đơn vị, là **Đúng một phần**; chưa đúng ý nào hoặc mới đúng một ý là **Chưa đúng**.',
        en: '• a) The long line is the positive pole. Trace the wire: positive pole → switch → ammeter → lamp → negative pole (0.25 pts)\n• b) Electrons move from the lamp towards the ammeter: they are negative, so they move against the conventional current (0.25 pts)\n• c) 0.45 A = 450 mA. Since 450 mA > 300 mA, the needle would pass the limit, so this ammeter cannot be used (0.25 pts)\n• d) Tell Trang never to do this. A 220 V supply can give a deadly electric shock; students use batteries only, and mains electricity is for adults to handle (0.25 pts)\n• Mark yourself: all four ideas is **All right**; two or three ideas, or the units not changed, is **Partly right**; none or only one idea is **Not yet right**.' },
      figure: figWritten1 },
    // tl2 · Bài pha nước · m(86 − 38) = 8(38 − 26) ⇒ 48m = 96 ⇒ m = 2
    { id: 'tl2', points: 1, review: 'p8-bath-mix',
      prompt: { vi: '**Bài 2** (1 điểm). Sau buổi đá bóng ngày lạnh, thầy cô pha nước ấm cho cả đội ngâm chân. Trong chậu có sẵn 8 L nước 26 °C. Thầy cô rót thêm nước nóng 86 °C để được nước 38 °C. Coi 1 L nước nặng 1 kg.\na) Bỏ qua hao phí, tính số lít nước nóng cần rót.\nb) Rót đúng lượng ấy, khuấy đều rồi đo thì nước chỉ được 36 °C. Vì sao thấp hơn số tính?\nc) Nêu hai việc người lớn cần làm để cả đội không bị bỏng.',
        en: '**Problem 2** (1 point). After football on a cold day, a teacher mixes warm water for the team to soak their feet. The basin already holds 8 L of water at 26 °C. The teacher adds hot water at 86 °C to reach 38 °C. Take 1 L of water as 1 kg.\na) Ignoring losses, how many litres of hot water are needed?\nb) With exactly that amount added and well stirred, the thermometer shows only 36 °C. Why is it lower than calculated?\nc) Give two things the adults must do so that nobody gets burned.' },
      solution: { vi: '• a) Gọi m (L) là lượng nước nóng. Nhiệt nước nóng toả ra bằng nhiệt nước lạnh thu vào, cả hai đều là nước nên m(86 − 38) = 8(38 − 26) (0,25 điểm)\n• 48m = 96, nên m = **2 L** (0,25 điểm)\n• b) Thành chậu và không khí lấy bớt một phần nhiệt, nên nước thật mát hơn số tính (0,25 điểm)\n• c) Nêu đúng hai việc, ví dụ: chỉ người lớn rót nước nóng, rót từ từ vào nước lạnh có sẵn; khuấy đều và đo lại bằng nhiệt kế trước khi cho các bạn ngâm chân (0,25 điểm)\n• Nếu lỡ bị bỏng: báo ngay người lớn, xả nước mát khoảng 20 phút, không chườm đá.\n• Tự chấm: đủ bốn ý là **Đúng hết**; lập đúng phương trình nhưng tính sai, hoặc thiếu câu b hay câu c, là **Đúng một phần**; chưa lập được phương trình và chưa giải thích được là **Chưa đúng**.',
        en: '• a) Let m (L) be the hot water. The heat given out by the hot water equals the heat taken in by the cold water; both are water, so m(86 − 38) = 8(38 − 26) (0.25 pts)\n• 48m = 96, so m = **2 L** (0.25 pts)\n• b) The basin and the air take some of the heat, so the real water is cooler than calculated (0.25 pts)\n• c) Give two correct actions, for example: only an adult pours the hot water, slowly, into the cold water already there; stir well and check with a thermometer before anyone soaks their feet (0.25 pts)\n• If someone is burned: tell an adult at once, run cool water over it for about 20 minutes, and do not use ice.\n• Mark yourself: all four ideas is **All right**; the right equation with a slip, or part b or c missing, is **Partly right**; no equation and no explanation is **Not yet right**.' } },
    // tl3 · Bài 33 · 5,04 L = 5 040 mL; 5 040 : 70 = 72; 5 040 : 90 = 56
    { id: 'tl3', points: 1, review: 'b8-circulation',
      prompt: { vi: '**Bài 3** (1 điểm). Bảng ghi lượng máu tâm thất trái của một người lớn đẩy đi trong mỗi nhịp lúc ngồi nghỉ, đo trước và sau một năm bơi đều đặn. Giả sử cả hai lần, lúc nghỉ, cơ thể đều cần 5,04 L máu mỗi phút.\na) Tính nhịp tim lúc nghỉ (nhịp/phút) trước và sau một năm tập.\nb) Máu mà tâm thất trái đẩy đi giàu hay nghèo oxygen? Vì sao?\nc) Ngoài tập thể thao, kể thêm hai việc giúp tim và mạch máu khoẻ. Đang tập mà thấy đau ngực, khó thở thì cần làm gì?',
        en: '**Problem 3** (1 point). The table gives the blood an adult’s left ventricle pumps out in each beat at rest, before and after a year of regular swimming. Suppose the body needs 5.04 L of blood per minute at rest both times.\na) Find the resting heart rate (beats per minute) before and after the year of training.\nb) Is the blood pumped out by the left ventricle rich or poor in oxygen? Why?\nc) Besides exercise, give two more things that keep the heart and blood vessels healthy. What should someone do if they feel chest pain and cannot breathe well while training?' },
      solution: { vi: '• a) Đổi 5,04 L = 5 040 mL. Trước khi tập: 5 040 : 70 = **72** (nhịp/phút) (0,25 điểm)\n• Sau một năm: 5 040 : 90 = **56** (nhịp/phút). Mỗi nhịp đẩy được nhiều máu hơn nên tim đập ít hơn mà vẫn đủ máu (0,25 điểm)\n• b) Giàu oxygen, vì máu này vừa nhận oxygen ở phổi, theo tĩnh mạch phổi về tâm nhĩ trái rồi xuống tâm thất trái (0,25 điểm)\n• c) Nêu đúng hai việc, ví dụ: ăn nhạt, ít mỡ động vật, nhiều rau quả; tránh khói thuốc lá. Khi đau ngực, khó thở: dừng lại ngay, báo người lớn và gọi 115 (0,25 điểm)\n• Số trong bài là số giả sử, không dùng để tự đánh giá tim của ai.\n• Tự chấm: đủ bốn ý là **Đúng hết**; tính sai một phép, hoặc thiếu câu b hay câu c, là **Đúng một phần**; chưa làm được ý nào là **Chưa đúng**.',
        en: '• a) Change 5.04 L = 5 040 mL. Before training: 5 040 : 70 = **72** beats per minute (0.25 pts)\n• After a year: 5 040 : 90 = **56** beats per minute. Each beat pumps more blood, so fewer beats are enough (0.25 pts)\n• b) Rich in oxygen, because this blood has just taken in oxygen in the lungs, returned through the pulmonary vein to the left atrium and moved down into the left ventricle (0.25 pts)\n• c) Give two correct things, for example: eat less salt and animal fat and more vegetables and fruit; keep away from tobacco smoke. With chest pain and trouble breathing: stop at once, tell an adult and call 115 (0.25 pts)\n• The numbers here are made up; do not use them to judge anyone’s heart.\n• Mark yourself: all four ideas is **All right**; one slip in the calculation, or part b or c missing, is **Partly right**; none of the parts done is **Not yet right**.' },
      figure: figWritten3 }
  ];

  KL.mockExams.register({
    id: 'khtn8-ghk2', course: 'khtn8', grade: 8, month: 3, final: 'mid', minutes: 60,
    title: { vi: 'Ôn giữa học kỳ 2 · Khoa học tự nhiên 8', en: 'Mid-semester 2 review · Grade 8 science' },
    scope: { vi: 'Nửa đầu học kỳ 2: Chương V, VI và nửa đầu Chương VII (Bài 20–34)', en: 'First half of semester 2: Chapters V, VI and the first half of Chapter VII (Lessons 20–34)' },
    intro: [{ vi: 'Đề ôn nửa đầu học kỳ 2: điện, nhiệt và cơ thể người tới hệ hô hấp. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'A review of the first half of semester 2: electricity, heat and the human body up to breathing. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

/* Ôn giữa học kỳ 2 · Toán 9 (Kết nối tri thức, tập hai): Chương VI · Hàm số y = ax² và phương trình bậc hai, Chương VII · Tần số và tần số tương đối,
 * Chương VIII · Xác suất của biến cố (Bài 18–26). 20 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước), 60 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 9 tập hai và 6 bài m9-parabola … m9-sample-space; câu chữ, số liệu và hình đều tự soạn.
 * 11 câu Chương VI, 4 câu Chương VII, 5 câu Chương VIII; đủ 12 kĩ năng của 6 bài.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 12 hình (khung rộng 400, chữ cỡ 20 trở lên): q02, q03, q10–q15, q18, q20, tl2, tl3. q10 chỉ minh hoạ, các hình khác đúng tỉ lệ hoặc là bảng số.
 * tests/exams-toan9-ghk2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', FILL = '#dbeafe';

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
  function line(A, B, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function poly(pts, cls, fill, stroke) {
    return '<polygon class="' + cls + '" points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
        '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + s + '</text>';
    }
    return en ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  function tip(P, up) {
    var x = P[0], y = P[1];
    return poly(up ? [[x, y - 9], [x - 5, y + 3], [x + 5, y + 3]] : [[x + 9, y], [x - 3, y - 5], [x - 3, y + 5]], 'tip', INK);
  }
  function minus(n) { return String(n).replace('-', '−'); }
  /** Mặt phẳng toạ độ có lưới: gốc tại (X0, Y0), mỗi đơn vị u; xs, ys là khoảng của lưới; xt, yt là các vạch ghi số. */
  function plane(X0, Y0, u, xs, ys, xt, yt) {
    var i, s = '';
    function at(x, y) { return [X0 + x * u, Y0 - y * u]; }
    for (i = xs[0]; i <= xs[1]; i++) s += line(at(i, ys[0]), at(i, ys[1]), { color: GRID, w: 1.5 });
    for (i = ys[0]; i <= ys[1]; i++) s += line(at(xs[0], i), at(xs[1], i), { color: GRID, w: 1.5 });
    s += line(at(xs[0], 0), at(xs[1], 0), { w: 2 }) + tip(at(xs[1], 0)) + line(at(0, ys[0]), at(0, ys[1]), { w: 2 }) + tip(at(0, ys[1]), true);
    xt.forEach(function (v) { s += label([X0 + v * u - (v < 0 ? 5 : 0), Y0 + 17], minus(v), { weight: 500, color: SOFT }); });
    yt.forEach(function (v) { s += label([X0 - 9, Y0 - v * u + (v < 0 ? 5 : 0)], minus(v), { weight: 500, color: SOFT, anchor: 'end' }); });
    s += label([X0 - 12, Y0 + 17], 'O', { italic: true, color: SOFT }) + label([X0 + xs[1] * u - 2, Y0 - 19], 'x', { italic: true }) + label([X0 + 17, Y0 - ys[1] * u + 4], 'y', { italic: true });
    return { svg: s, at: at };
  }

  function arr(pts) { return pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' '); }
  function path(pts, cls, color, w) { return '<polyline class="' + cls + '" points="' + arr(pts) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  /** Đồ thị y = ax² tính từng điểm; at đổi toạ độ sang điểm trên hình. */
  function parabola(at, a, x0, x1, cls, color) {
    var pts = [], i;
    for (i = 0; i <= 48; i++) { var x = x0 + (x1 - x0) * i / 48; pts.push(at(x, a * x * x)); }
    return path(pts, cls, color);
  }
  /** Bảng có dòng tiêu đề ở cột đầu. rows: [[vi, en], ô, ô…]; ws: độ rộng các cột. */
  function table(x0, y0, ws, hgt, rows) {
    var s = '', i, w = ws.reduce(function (a, b) { return a + b; }, 0), x = x0;
    s += poly([[x0, y0], [x0 + ws[0], y0], [x0 + ws[0], y0 + hgt * rows.length], [x0, y0 + hgt * rows.length]], 'head', FILL);
    for (i = 0; i <= rows.length; i++) s += line([x0, y0 + i * hgt], [x0 + w, y0 + i * hgt], { color: SOFT, w: 2 });
    s += line([x0, y0], [x0, y0 + hgt * rows.length], { color: SOFT, w: 2 });
    ws.forEach(function (cw, c) {
      rows.forEach(function (r, k) { var v = r[c], two = typeof v !== 'string'; s += label([x + cw / 2, y0 + (k + 0.5) * hgt], two ? v[0] : v, { weight: c ? 500 : 700 }, two ? v[1] : ''); });
      x += cw;
      s += line([x, y0], [x, y0 + hgt * rows.length], { color: SOFT, w: 2 });
    });
    return s;
  }
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2 }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }

  /* ---------- q02: ba parabol y = 1,5x²; y = 0,3x²; y = −0,6x² (hình không ghi số) ---------- */
  var figThree = (function () {
    var p = plane(200, 150, 32, [-5, 5], [-3, 4], [], []), s = p.svg;
    s += parabola(p.at, 1.5, -1.5, 1.5, 'pa', BLUE) + parabola(p.at, 0.3, -3.3, 3.3, 'pb', GREEN) + parabola(p.at, -0.6, -2, 2, 'pc', RED);
    s += label([258, 28], 'y = ax²', { anchor: 'start', color: BLUE }) + label([314, 62], 'y = bx²', { anchor: 'start', color: GREEN }) + label([274, 216], 'y = cx²', { anchor: 'start', color: RED });
    return fig(256, s, 'Ba parabol đỉnh O. Parabol y = ax² và y = bx² nằm phía trên trục hoành, y = ax² hẹp hơn. Parabol y = cx² nằm phía dưới trục hoành.', 'Three parabolas with vertex O. The graphs of y = ax² and y = bx² lie above the x-axis, with y = ax² narrower. The graph of y = cx² lies below the x-axis.');
  })();
  /* ---------- q03: mặt cắt chảo thu sóng, 1 cm = 2,7 đơn vị ---------- */
  var figDish = (function () {
    var k = 2.7, X = 200, Y = 150;
    function at(x, y) { return [X + k * x, Y - k * y]; }
    var s = line(at(-60, 18), at(60, 18), { color: SOFT, w: 2, dash: true }) + line(at(0, 18), at(0, 0), { color: SOFT, w: 2, dash: true, cls: 'depth' }) + parabola(at, 18 / 3600, -60, 60, 'dish', BLUE);
    s += span(X - 60 * k, X + 60 * k, 74) + label([X, 52], '120 cm') + label([X - 10, 124], '18 cm', { anchor: 'end' });
    s += line(at(20, 2), [X + 20 * k, 176], { color: SOFT, w: 2, dash: true }) + span(X, X + 20 * k, 176) + label([X + 10 * k, 198], '20 cm') + dot(at(20, 2), RED) + label([X + 20 * k + 6, 122], 'M', { color: RED });
    return fig(224, s, 'Mặt cắt của chảo là một cung parabol, miệng rộng 120 cm, sâu 18 cm. Điểm M trên lòng chảo cách trục đối xứng 20 cm.', 'The cross-section of the dish is a parabola, 120 cm wide at the rim and 18 cm deep. Point M on the dish is 20 cm from the axis of symmetry.');
  })();
  /* ---------- q10: đường đi và đường về (minh hoạ) ---------- */
  var figRide = (function () {
    var s = line([60, 100], [340, 100], { w: 4 }) + dot([60, 100]) + dot([340, 100]) + label([36, 100], 'A') + label([364, 100], 'B') + label([200, 80], '50 km');
    s += line([90, 52], [300, 52], { color: BLUE }) + poly([[312, 52], [298, 45], [298, 59]], 'tip', BLUE) + label([200, 30], 'Đi: x km/h', { color: BLUE }, 'Out: x km/h');
    s += line([100, 134], [310, 134], { color: GREEN }) + poly([[88, 134], [102, 127], [102, 141]], 'tip', GREEN) + label([200, 158], 'Về: nhanh hơn 5 km/h', { color: GREEN }, 'Back: 5 km/h faster');
    return fig(184, s, 'Quãng đường AB dài 50 km. Lúc đi vận tốc x km/h, lúc về nhanh hơn 5 km/h.', 'Road AB is 50 km long. The speed going out is x km/h; coming back is 5 km/h faster.');
  })();
  /* ---------- q11: thang dựa tường, 1 m = 80 đơn vị ---------- */
  var figLadder = (function () {
    var k = 80, X = 240, Y = 224, A = [X - 0.7 * k, Y], B = [X, Y - 2.4 * k];
    var s = poly([[X, 14], [X + 26, 14], [X + 26, Y], [X, Y]], 'brick', GRID) + line([X, 14], [X, Y], { cls: 'wall' }) + line([90, Y], [330, Y], { cls: 'ground' }) + line(A, B, { color: '#b45309', w: 5, cls: 'ladder' });
    s += '<polyline class="right-angle" points="' + arr([[X - 12, Y], [X - 12, Y - 12], [X, Y - 12]]) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += label([198, 122], '2,5 m', { anchor: 'end', color: '#b45309' }, '2.5 m') + span(A[0], X, 240) + label([(A[0] + X) / 2, 262], 'x (m)');
    return fig(282, s, 'Thang dài 2,5 m dựa vào bức tường vuông góc với mặt đất. Khoảng cách từ chân thang đến tường là x (m).', 'A 2.5 m ladder leans against a wall that is perpendicular to the ground. The foot of the ladder is x (m) from the wall.');
  })();
  /* ---------- q12: bảng tần số thiếu một ô ---------- */
  var figBooks = fig(124, table(18, 16, [124, 60, 60, 60, 60], 46, [[['Số quyển', 'Books'], '1', '2', '3', '4'], [['Số bạn', 'Pupils'], '6', '14', '?', '8']]),
    'Bảng tần số: 1 quyển có 6 bạn, 2 quyển có 14 bạn, 3 quyển chưa ghi số bạn, 4 quyển có 8 bạn.', 'Frequency table: 1 book, 6 pupils; 2 books, 14 pupils; 3 books, number of pupils missing; 4 books, 8 pupils.');
  /* ---------- q13: biểu đồ hình quạt tròn, ba quạt 126°, 144°, 90° ---------- */
  var figPie = (function () {
    var O = [130, 120], R = 100, a = 0, s = '';
    function on(deg, r) { var t = deg * Math.PI / 180; return [O[0] + r * Math.sin(t), O[1] - r * Math.cos(t)]; }
    [[126, '#bfdbfe', 'Bạch đàn', 'Eucalyptus'], [144, '#bbf7d0', 'Thông', 'Pine'], [90, '#fde68a', 'Keo', 'Acacia']].forEach(function (g, i) {
      var P = on(a, R), Q = on(a + g[0], R);
      s += '<path class="slice" data-deg="' + g[0] + '" d="M' + f(O[0]) + ' ' + f(O[1]) + ' L' + f(P[0]) + ' ' + f(P[1]) + ' A' + R + ' ' + R + ' 0 0 1 ' + f(Q[0]) + ' ' + f(Q[1]) + ' Z" fill="' + g[1] + '" stroke="' + INK + '" stroke-width="2"/>';
      s += poly([[250, 62 + i * 44], [270, 62 + i * 44], [270, 82 + i * 44], [250, 82 + i * 44]], 'key', g[1], INK) + label([280, 72 + i * 44], g[2], { anchor: 'start', weight: 500 }, g[3]);
      a += g[0];
    });
    s += label(on(63, 56), '126°');
    return fig(240, s, 'Biểu đồ hình quạt tròn có ba phần: Bạch đàn (góc 126°), Thông và Keo.', 'A pie chart with three sectors: Eucalyptus (angle 126°), Pine and Acacia.');
  })();
  /* ---------- q14: biểu đồ tần số tương đối ghép nhóm dạng cột ---------- */
  var figMango = (function () {
    var X = 70, Y = 200, w = 66, k = 3.8, s = '', i;
    for (i = 10; i <= 40; i += 10) s += line([X, Y - i * k], [X + 4 * w + 20, Y - i * k], { color: GRID, w: 1.5 }) + label([X - 9, Y - i * k], String(i), { anchor: 'end', weight: 500, color: SOFT });
    [10, 30, 40, 20].forEach(function (v, c) { s += poly([[X + c * w, Y - v * k], [X + (c + 1) * w, Y - v * k], [X + (c + 1) * w, Y], [X + c * w, Y]], 'bar', '#bfdbfe', BLUE); });
    s += line([X, Y], [X, 24], { w: 2 }) + tip([X, 24], true) + line([X, Y], [366, Y], { w: 2 }) + tip([366, Y]);
    for (i = 0; i <= 4; i++) s += label([X + i * w, Y + 18], String(200 + 50 * i), { weight: 500, color: SOFT });
    s += label([X + 24, 24], '%') + label([372, Y - 20], 'g');
    return fig(236, s, 'Biểu đồ cột ghép nhóm khối lượng xoài: nhóm [200; 250) 10%, [250; 300) 30%, [300; 350) 40%, [350; 400) 20%.', 'Grouped column chart of mango mass: [200, 250) 10%, [250, 300) 30%, [300, 350) 40%, [350, 400) 20%.');
  })();
  /* ---------- q15: bảng tần số ghép nhóm ---------- */
  var figJump = fig(212, table(60, 16, [170, 110], 36, [[['Bật xa (cm)', 'Jump (cm)'], ['Số bạn', 'Pupils']], [['[150; 160)', '[150, 160)'], '6'], [['[160; 170)', '[160, 170)'], '12'], [['[170; 180)', '[170, 180)'], '14'], [['[180; 190)', '[180, 190)'], '4']]),
    'Bảng tần số ghép nhóm: [150; 160) có 6 bạn, [160; 170) có 12 bạn, [170; 180) có 14 bạn, [180; 190) có 4 bạn.', 'Grouped frequency table: [150, 160) 6 pupils, [160, 170) 12 pupils, [170, 180) 14 pupils, [180, 190) 4 pupils.');
  /* ---------- q18: bảng kết quả hai hộp thẻ, để trống các ô ---------- */
  var figBoxes = (function () {
    var s = table(120, 48, [56, 50, 50, 50, 50], 40, [['+', '1', '4', '5', '6'], ['2', '', '', '', ''], ['3', '', '', '', ''], ['7', '', '', '', '']]);
    s += label([276, 28], 'Hộp B', { color: BLUE }, 'Box B') + label([64, 150], 'Hộp A', { color: BLUE }, 'Box A');
    return fig(224, s.replace(/<text[^>]*><\/text>/g, ''), 'Bảng cộng: thẻ hộp A là 2, 3, 7; thẻ hộp B là 1, 4, 5, 6. Các ô tổng để trống.', 'An addition table: box A cards 2, 3, 7; box B cards 1, 4, 5, 6. The cells for the sums are empty.');
  })();
  /* ---------- q20: sơ đồ cây của ba bóng đèn ---------- */
  var figTree = (function () {
    var xs = [36, 130, 236, 342], s = '', y0 = 54, d = 27, c, i;
    function y(level, i) { var n = 8 / Math.pow(2, level); return y0 + d * (i * n + (n - 1) / 2); }
    for (c = 1; c <= 3; c++) {
      s += label([xs[c], 24], 'Đèn ' + c, { weight: 500, color: SOFT }, 'Lamp ' + c);
      for (i = 0; i < Math.pow(2, c); i++) {
        s += line([xs[c - 1] + (c > 1 ? 14 : 0), y(c - 1, Math.floor(i / 2))], [xs[c] - 16, y(c, i)], { color: SOFT, w: 2, cls: 'branch' });
        s += label([xs[c], y(c, i)], i % 2 ? 'T' : 'S', { color: i % 2 ? RED : BLUE }, i % 2 ? 'D' : 'L');
      }
    }
    return fig(268, s + dot([xs[0], y(0, 0)]), 'Sơ đồ cây của ba bóng đèn; ở mỗi bóng tách thành hai nhánh S (sáng) và T (tắt).', 'A tree diagram for three lamps; each lamp splits into two branches, L (lit) and D (dark).');
  })();
  /* ---------- tl2: tấm bìa 40 × 25 cm, bốn góc cắt đi; 1 cm = 7 đơn vị, vẽ với x = 5 ---------- */
  var figBox = (function () {
    var k = 7, X = 88, Y = 48, w = 40 * k, h = 25 * k, c = 5 * k;
    var s = poly([[X, Y], [X + w, Y], [X + w, Y + h], [X, Y + h]], 'sheet', FILL, BLUE);
    [[X, Y], [X + w - c, Y], [X, Y + h - c], [X + w - c, Y + h - c]].forEach(function (p) { s += poly([p, [p[0] + c, p[1]], [p[0] + c, p[1] + c], [p[0], p[1] + c]], 'cut', '#fff', RED); });
    s += '<polygon class="base" points="' + arr([[X + c, Y + c], [X + w - c, Y + c], [X + w - c, Y + h - c], [X + c, Y + h - c]]) + '" fill="none" stroke="' + SOFT + '" stroke-width="2" stroke-dasharray="7 6"/>';
    s += label([X + c / 2, Y + c / 2], 'x', { italic: true, color: RED }) + label([X + w / 2, 26], '40 cm') + label([X - 10, Y + h / 2], '25 cm', { anchor: 'end' }) + label([X + w / 2, Y + h / 2], 'Đáy hộp', {}, 'Base');
    return fig(240, s, 'Tấm bìa hình chữ nhật 40 cm × 25 cm, ở bốn góc có bốn hình vuông cạnh x bị cắt đi; phần ở giữa là đáy hộp.', 'A 40 cm by 25 cm rectangular card with a square of side x cut from each corner; the middle part is the base of the box.');
  })();
  /* ---------- tl3: bảng tần số ---------- */
  var figSport = fig(124, table(18, 16, [124, 60, 60, 60, 60], 46, [[['Số buổi', 'Sessions'], '1', '2', '3', '4'], [['Số bạn', 'Pupils'], '4', '15', '19', '12']]),
    'Bảng tần số: 1 buổi có 4 bạn, 2 buổi có 15 bạn, 3 buổi có 19 bạn, 4 buổi có 12 bạn.', 'Frequency table: 1 session, 4 pupils; 2 sessions, 15 pupils; 3 sessions, 19 pupils; 4 sessions, 12 pupils.');

  var PB = 'm9-parabola', QD = 'm9-quadratic', VT = 'm9-vieta', QP = 'm9-quadratic-problems', FQ = 'm9-frequency', SS = 'm9-sample-space';
  var groups = [
    { title: { vi: 'Phần 1 · Hoam số y = ax² và phương trình bậc hai (Bài 18, 19)', en: 'Part 1 · The function y = ax² and quadratic equations (Lessons 18, 19)' }, items: [
      // q01 · thông hiểu · a = 12/(−6)² = 1/3.
      q('q01', 'compute', PB, 'Đồ thị của hàm số y = ax² đi qua điểm M(−6; 12). Hệ số a bằng bao nhiêu?', 'The graph of y = ax² passes through M(−6, 12). What is a?', [
        o('−2', '−2', 'Số này là 12 : (−6). Trong công thức, x còn được bình phương.', 'This is 12 ÷ (−6). In the formula, x is squared.'),   // lỗi: lấy y : x
        o('−1/3', '−1/3', 'Con xem lại dấu của (−6)². Bình phương một số âm được số âm hay số dương?', 'Check the sign of (−6)². Is the square of a negative number negative or positive?'),   // lỗi: (−6)² = −36
        o('1/3', '1/3', 'Thay toạ độ của M vào công thức: 12 = a · 36.', 'Put the coordinates of M into the formula: 12 = a · 36.', true),
        o('3', '3', 'Con thử lại: với hệ số này, tại x = −6 thì y có bằng 12 không? Để ý số nào chia cho số nào.', 'Test it: with this a, is y equal to 12 at x = −6? Watch which number is divided by which.')   // lỗi: lấy x² : y
      ], 'Thay x = −6, y = 12: 12 = a · (−6)² = 36a, suy ra a = 12/36 = 1/3.', 'Put x = −6 and y = 12: 12 = a · (−6)² = 36a, so a = 12/36 = 1/3.'),
      // q02 · đọc đồ thị · a > b > 0 > c.
      q('q02', 'connect', PB, 'Hình vẽ đồ thị của ba hàm số y = ax², y = bx² và y = cx² trên cùng một mặt phẳng toạ độ. Cách sắp xếp nào đúng?', 'The graphs of y = ax², y = bx² and y = cx² are drawn on the same axes. Which order is right?', [
        o('c < b < a', 'c < b < a', 'Parabol nằm dưới trục hoành có hệ số âm; trong hai parabol phía trên, cái hẹp hơn có hệ số lớn hơn.', 'The parabola below the x-axis has a negative coefficient; of the two above it, the narrower one has the larger coefficient.', true),
        o('c < a < b', 'c < a < b', 'Con lấy cùng một giá trị x, ví dụ x = 1, rồi xem trên đồ thị nào y lớn hơn. Parabol rộng hơn có hệ số lớn hơn không?', 'Take one value of x, say x = 1, and see which graph has the larger y. Does the wider parabola have the larger coefficient?'),   // lỗi: rộng hơn thì hệ số lớn hơn
        o('b < c < a', 'b < c < a', 'Cách này chỉ so độ rộng hẹp. Con xem thêm mỗi parabol nằm phía trên hay phía dưới trục hoành.', 'This only compares how narrow the graphs are. Also look at whether each one is above or below the x-axis.'),   // lỗi: so |a|, bỏ qua dấu
        o('a < c < b', 'a < c < b', 'Con xem lại cả hai việc: dấu của từng hệ số, và parabol hẹp ứng với hệ số thế nào.', 'Check two things again: the sign of each coefficient, and what a narrow parabola tells you.')   // lỗi: bỏ qua dấu và đảo rộng hẹp
      ], 'Đồ thị y = cx² nằm phía dưới trục hoành nên c < 0. Hai đồ thị kia nằm phía trên nên a > 0, b > 0. Tại cùng một x khác 0, đồ thị y = ax² ở cao hơn nên a > b. Vậy c < b < a.', 'The graph of y = cx² is below the x-axis, so c < 0. The other two are above it, so a > 0 and b > 0. At the same x other than 0, y = ax² is higher, so a > b. Hence c < b < a.', figThree),
      // q03 · đời sống · a = 18/60² = 1/200; y(20) = 2.
      q('q03', 'real-world', PB, 'Giả sử mặt cắt qua trục của một chảo thu sóng là một phần parabol y = ax², đỉnh ở đáy chảo. Miệng chảo rộng 120 cm, chảo sâu 18 cm. Điểm M trên lòng chảo cách trục đối xứng 20 cm thì cao hơn đáy bao nhiêu xăng-ti-mét?', 'Suppose the cross-section of a satellite dish through its axis is part of a parabola y = ax² with its vertex at the bottom. The rim is 120 cm wide and the dish is 18 cm deep. Point M on the dish is 20 cm from the axis. How many centimetres above the bottom is it?', [
        o('6', '6', 'Cách này coi độ cao tỉ lệ thuận với khoảng cách tới trục. Trên parabol, y phụ thuộc vào x².', 'This treats height as proportional to the distance from the axis. On a parabola, y depends on x².'),   // lỗi: 18 · 20/60
        o('2', '2', 'Mép chảo cách trục 60 cm nên 18 = a · 60², a = 1/200.', 'The rim is 60 cm from the axis, so 18 = a · 60² and a = 1/200.', true),
        o('0,5', '0.5', 'Con xem lại toạ độ của mép chảo. 120 cm là cả bề rộng, còn x tính từ trục đối xứng.', 'Check the coordinates of the rim. 120 cm is the full width, but x is measured from the axis.'),   // lỗi: lấy x = 120
        o('16', '16', 'Số này là khoảng cách từ M lên mặt phẳng miệng chảo. Đề hỏi độ cao so với đáy.', 'This is the distance from M up to the level of the rim. The question asks for the height above the bottom.')   // lỗi: 18 − 2
      ], 'Mép chảo có x = 60, y = 18 nên a = 18/60² = 1/200. Tại x = 20: y = 20²/200 = 2. Điểm M cao hơn đáy 2 cm.', 'At the rim x = 60 and y = 18, so a = 18/60² = 1/200. At x = 20: y = 20²/200 = 2. M is 2 cm above the bottom.', figDish),
      // q04 · thông hiểu · Δ′ = 9 − 3m < 0 ⇔ m > 3.
      q('q04', 'compute', QD, 'Với giá trị nào của m thì phương trình 3x² + 6x + m = 0 vô nghiệm?', 'For which values of m does 3x² + 6x + m = 0 have no solution?', [
        o('m < 3', 'm < 3', 'Con thử m = 0 rồi giải phương trình xem có nghiệm không. Để ý chiều của bất đẳng thức khi chia cho số âm.', 'Try m = 0 and see whether the equation has solutions. Watch the inequality sign when dividing by a negative number.'),   // lỗi: không đổi chiều
        o('m > 9', 'm > 9', 'Con xem lại Δ′ = b′² − ac. Hệ số a ở đây khác 1.', 'Check Δ′ = b′² − ac. Here a is not 1.'),   // lỗi: Δ′ = 9 − m
        o('m > 12', 'm > 12', 'Con xem lại công thức Δ = b² − 4ac, có đủ số 4 chưa?', 'Check the formula Δ = b² − 4ac. Is the 4 there?'),   // lỗi: Δ = 36 − 3m
        o('m > 3', 'm > 3', 'Phương trình vô nghiệm khi Δ′ = 9 − 3m < 0.', 'There is no solution when Δ′ = 9 − 3m < 0.', true)
      ], 'Phương trình vô nghiệm khi Δ′ < 0. Ta có Δ′ = 3² − 3m = 9 − 3m. Từ 9 − 3m < 0 suy ra m > 3.', 'There is no solution when Δ′ < 0. Here Δ′ = 3² − 3m = 9 − 3m. From 9 − 3m < 0 we get m > 3.'),
      // q05 · tìm chỗ sai · Δ = 9 + 32 = 41.
      q('q05', 'find-error', QD, 'Bạn Long giải phương trình 2x² − 3x − 4 = 0 như sau.\n• Bước 1: a = 2, b = −3, c = −4.\n• Bước 2: Δ = (−3)² − 4 · 2 · (−4) = 9 − 32 = −23.\n• Bước 3: Vì Δ < 0 nên phương trình vô nghiệm.\nBài giải bắt đầu sai từ đâu?', 'Long solves 2x² − 3x − 4 = 0 like this.\n• Step 1: a = 2, b = −3, c = −4.\n• Step 2: Δ = (−3)² − 4 · 2 · (−4) = 9 − 32 = −23.\n• Step 3: Since Δ < 0, the equation has no solution.\nWhere does the work first go wrong?', [
        o('Từ bước 1, vì b phải bằng 3', 'Step 1, because b should be 3', 'Hệ số b đi cùng dấu đứng trước nó. Con nhìn lại số hạng −3x.', 'The coefficient b keeps the sign in front of it. Look again at the term −3x.'),   // lỗi: bỏ dấu của b
        o('Từ bước 2, vì sai dấu khi tính', 'Step 2, because of a sign slip', 'Tích −4 · 2 · (−4) là số dương 32, nên phải cộng vào 9.', 'The product −4 · 2 · (−4) is positive 32, so it must be added to 9.', true),
        o('Từ bước 3, vì Δ < 0 thì có hai nghiệm', 'Step 3, because Δ < 0 means two solutions', 'Con nhớ lại: dấu nào của Δ cho hai nghiệm phân biệt? Sau đó kiểm tra xem số −23 ở trên có đúng không.', 'Recall which sign of Δ gives two distinct solutions. Then check whether the −23 above is right.'),   // lỗi: nhớ ngược quy tắc
        o('Không sai bước nào', 'No step is wrong', 'Con tự tính lại Δ, chú ý dấu của c rồi so với bài của Long.', 'Work out Δ yourself, taking care with the sign of c, and compare.')   // lỗi: không kiểm phép tính
      ], 'Bước 2 sai dấu: Δ = 9 − 4 · 2 · (−4) = 9 + 32 = 41 > 0. Phương trình có hai nghiệm phân biệt x = (3 + √41)/4 và x = (3 − √41)/4.', 'Step 2 has a sign slip: Δ = 9 − 4 · 2 · (−4) = 9 + 32 = 41 > 0. The equation has two distinct solutions, x = (3 + √41)/4 and x = (3 − √41)/4.'),
      // q06 · thông hiểu · Δ′ = 25 − 9 = 16; x = (5 ± 4)/3.
      q('q06', 'compute', QD, 'Hai nghiệm của phương trình 3x² − 10x + 3 = 0 là bao nhiêu?', 'What are the two solutions of 3x² − 10x + 3 = 0?', [
        o('3 và 1/3', '3 and 1/3', 'Δ′ = 25 − 9 = 16 nên hai nghiệm là (5 ± 4)/3.', 'Δ′ = 25 − 9 = 16, so the solutions are (5 ± 4)/3.', true),
        o('−3 và −1/3', '−3 and −1/3', 'Con thay thử một số vào phương trình. Trong công thức nghiệm, tử bắt đầu bằng −b hay b?', 'Put one of these into the equation. Does the top of the formula start with −b or b?'),   // lỗi: quên đổi dấu b
        o('9 và 1', '9 and 1', 'Con xem lại mẫu của công thức nghiệm. Hai số này mới chỉ là phần tử.', 'Check the bottom of the formula. These two numbers are only the tops.'),   // lỗi: quên chia cho a
        o('3/2 và 1/6', '3/2 and 1/6', 'Dùng Δ′ thì mẫu là a, dùng Δ thì mẫu mới là 2a. Con xem cách này có lẫn hai công thức không.', 'With Δ′ the bottom is a; with Δ it is 2a. Check whether the two formulas got mixed.')   // lỗi: dùng Δ′ mà chia 2a
      ], 'Ta có b′ = −5, Δ′ = (−5)² − 3 · 3 = 16, √Δ′ = 4. Hai nghiệm là (5 + 4)/3 = 3 và (5 − 4)/3 = 1/3.', 'Here b′ = −5, Δ′ = (−5)² − 3 · 3 = 16 and √Δ′ = 4. The solutions are (5 + 4)/3 = 3 and (5 − 4)/3 = 1/3.')
    ] },
    { title: { vi: 'Phần 2 · Định lí Viète và giải bài toán bằng cách lập phương trình (Bài 20, 21)', en: 'Part 2 · Vieta’s theorem and word problems (Lessons 20, 21)' }, items: [
      // q07 · vận dụng · Δ = 17 > 0; S = 7/2, P = 2; P + S + 1 = 6,5.
      q('q07', 'compute', VT, 'Phương trình 2x² − 7x + 4 = 0 có hai nghiệm x₁, x₂. Không giải phương trình, hãy tính (x₁ + 1)(x₂ + 1).', 'The equation 2x² − 7x + 4 = 0 has solutions x₁ and x₂. Without solving it, find (x₁ + 1)(x₂ + 1).', [
        o('−0,5', '−0.5', 'Con xem lại dấu trong x₁ + x₂ = −b/a khi b là số âm.', 'Check the sign in x₁ + x₂ = −b/a when b is negative.'),   // lỗi: S = −7/2
        o('3', '3', 'Con khai triển (x₁ + 1)(x₂ + 1) cho đủ bốn số hạng rồi mới thay tổng và tích.', 'Expand (x₁ + 1)(x₂ + 1) into all four terms before using the sum and product.'),   // lỗi: x₁x₂ + 1
        o('6,5', '6.5', 'Khai triển được x₁x₂ + (x₁ + x₂) + 1 = 2 + 3,5 + 1.', 'Expanding gives x₁x₂ + (x₁ + x₂) + 1 = 2 + 3.5 + 1.', true),
        o('12', '12', 'Con xem lại hệ thức Viète: tổng và tích đều phải chia cho hệ số a.', 'Check Vieta’s formulas: both the sum and the product are divided by a.')   // lỗi: S = 7, P = 4
      ], 'Δ = 49 − 32 = 17 > 0 nên phương trình có hai nghiệm, x₁ + x₂ = 7/2 và x₁x₂ = 2. Vậy (x₁ + 1)(x₂ + 1) = x₁x₂ + (x₁ + x₂) + 1 = 2 + 3,5 + 1 = 6,5.', 'Δ = 49 − 32 = 17 > 0, so there are two solutions with x₁ + x₂ = 7/2 and x₁x₂ = 2. Hence (x₁ + 1)(x₂ + 1) = x₁x₂ + (x₁ + x₂) + 1 = 2 + 3.5 + 1 = 6.5.'),
      // q08 · nhận biết · a − b + c = 7 − 12 + 5 = 0 ⇒ −1 và −5/7.
      q('q08', 'connect', VT, 'Không cần tính Δ, con nhẩm được hai nghiệm của phương trình 7x² + 12x + 5 = 0 là bao nhiêu?', 'Without finding Δ, which two solutions of 7x² + 12x + 5 = 0 can you spot?', [
        o('1 và 5/7', '1 and 5/7', 'Con thử x = 1: cả ba số hạng đều dương thì tổng có bằng 0 được không?', 'Try x = 1: all three terms are positive, so can they add up to 0?'),   // lỗi: dùng a + b + c = 0
        o('−1 và 5/7', '−1 and 5/7', 'Con kiểm tra bằng tích hai nghiệm. Ở đây c/a dương, vậy hai nghiệm cùng dấu hay trái dấu?', 'Check with the product of the solutions. Here c/a is positive, so do they have the same sign or opposite signs?'),   // lỗi: quên dấu của −c/a
        o('−1 và −7/5', '−1 and −7/5', 'Con xem lại nghiệm thứ hai: lấy c chia cho a hay a chia cho c?', 'Check the second solution: is it c divided by a, or a divided by c?'),   // lỗi: lấy −a/c
        o('−1 và −5/7', '−1 and −5/7', 'Vì a − b + c = 7 − 12 + 5 = 0.', 'Because a − b + c = 7 − 12 + 5 = 0.', true)
      ], 'Ta có a − b + c = 7 − 12 + 5 = 0 nên một nghiệm là −1, nghiệm kia là −c/a = −5/7.', 'Since a − b + c = 7 − 12 + 5 = 0, one solution is −1 and the other is −c/a = −5/7.'),
      // q09 · nếu… thì… · S = 12, P = 40: 144 < 160.
      q('q09', 'what-if', VT, 'Bạn Vy muốn uốn hết một sợi dây kẽm dài 24 cm thành khung hình chữ nhật có diện tích 40 cm². Có uốn được không?', 'Vy wants to bend all of a 24 cm wire into a rectangular frame with area 40 cm². Is this possible?', [
        o('Không được, vì 12² < 4 · 40', 'No, because 12² < 4 · 40', 'Hai cạnh có tổng 12, tích 40; điều kiện S² ≥ 4P không thoả mãn.', 'The two sides have sum 12 and product 40; the condition S² ≥ 4P fails.', true),
        o('Được, vì 24² > 4 · 40', 'Yes, because 24² > 4 · 40', '24 cm là cả chu vi. Con xem tổng của **hai** cạnh kề nhau là bao nhiêu.', '24 cm is the whole perimeter. What is the sum of **two** adjacent sides?'),   // lỗi: lấy S = chu vi
        o('Được, vì 40 = 5 · 8', 'Yes, because 40 = 5 · 8', 'Con thử tính chu vi khung 5 cm × 8 cm xem có dùng đúng 24 cm dây không.', 'Work out the perimeter of a 5 cm by 8 cm frame. Does it use exactly 24 cm of wire?'),   // lỗi: chỉ xét tích
        o('Không được, vì 40 > 24', 'No, because 40 > 24', 'Diện tích và chu vi có đơn vị khác nhau nên không so trực tiếp như vậy. Con đi từ tổng và tích của hai cạnh.', 'Area and perimeter have different units, so they cannot be compared like this. Start from the sum and product of the sides.')   // lỗi: so diện tích với chu vi
      ], 'Tổng hai cạnh kề nhau là 24 : 2 = 12, tích là 40. Hai cạnh sẽ là nghiệm của x² − 12x + 40 = 0, có Δ′ = 36 − 40 < 0. Phương trình vô nghiệm nên không uốn được.', 'Two adjacent sides add up to 24 ÷ 2 = 12 and multiply to 40. They would solve x² − 12x + 40 = 0, where Δ′ = 36 − 40 < 0. There is no solution, so it is impossible.'),
      // q10 · lập phương trình · 50/x − 50/(x + 5) = 1/2 (x = 20).
      q('q10', 'real-world', QP, 'Giả sử bác Hai đi xe đạp điện từ A đến B dài 50 km với vận tốc x km/h (x > 0). Lúc về, bác đi nhanh hơn lúc đi 5 km/h nên thời gian về ít hơn thời gian đi 30 phút. Phương trình nào đúng?', 'Suppose Mr Hai rides an electric bike 50 km from A to B at x km/h (x > 0). On the way back he goes 5 km/h faster, so the return takes 30 minutes less. Which equation is right?', [
        o('50/(x + 5) − 50/x = 1/2', '50/(x + 5) − 50/x = 1/2', 'Đi nhanh hơn thì hết ít thời gian hơn. Con xem hiệu ở vế trái dương hay âm.', 'Going faster takes less time. Is the difference on the left positive or negative?'),   // lỗi: đảo thứ tự hai thời gian
        o('50/x − 50/(x + 5) = 1/2', '50/x − 50/(x + 5) = 1/2', 'Thời gian đi trừ thời gian về bằng 30 phút, tức là 1/2 giờ.', 'Time out minus time back is 30 minutes, which is 1/2 hour.', true),
        o('50/x − 50/(x + 5) = 30', '50/x − 50/(x + 5) = 30', 'Vận tốc tính bằng km/h thì thời gian ở vế trái có đơn vị gì? Con đổi vế phải cho khớp.', 'With speeds in km/h, what is the unit of time on the left? Change the right side to match.'),   // lỗi: không đổi phút ra giờ
        o('(x + 5)/50 − x/50 = 1/2', '(x + 5)/50 − x/50 = 1/2', 'Muốn tính thời gian, con lấy quãng đường chia vận tốc hay ngược lại?', 'To find time, do you divide distance by speed or the other way round?')   // lỗi: lấy vận tốc chia quãng đường
      ], 'Thời gian đi là 50/x (giờ), thời gian về là 50/(x + 5) (giờ). Về nhanh hơn 30 phút = 1/2 giờ nên 50/x − 50/(x + 5) = 1/2.', 'The time out is 50/x (hours) and the time back is 50/(x + 5) (hours). The return is 30 minutes = 1/2 hour shorter, so 50/x − 50/(x + 5) = 1/2.', figRide),
      // q11 · đời sống · x² + (x + 1,7)² = 6,25 ⇒ x = 0,7 hoặc −2,4.
      q('q11', 'real-world', QP, 'Giả sử một chiếc thang dài 2,5 m dựa vào tường như hình. Đầu trên của thang chạm tường ở độ cao lớn hơn khoảng cách từ chân thang đến tường 1,7 m. Chân thang cách tường bao nhiêu mét?', 'Suppose a 2.5 m ladder leans against a wall as shown. The height where it touches the wall is 1.7 m more than the distance from its foot to the wall. How many metres from the wall is the foot?', [
        o('−2,4', '−2.4', 'Số này là một nghiệm của phương trình, nhưng khoảng cách có thể như vậy không? Con đối chiếu điều kiện của ẩn.', 'This solves the equation, but can a distance be like that? Check it against the condition on x.'),   // lỗi: không đối chiếu điều kiện
        o('0,8', '0.8', 'Cách này lấy 2,5 − 1,7. Thang, tường và mặt đất tạo thành tam giác vuông, con dùng định lí Pythagore.', 'This is 2.5 − 1.7. The ladder, wall and ground form a right triangle, so use Pythagoras’ theorem.'),   // lỗi: trừ độ dài
        o('0,7', '0.7', 'Theo định lí Pythagore: x² + (x + 1,7)² = 2,5².', 'By Pythagoras’ theorem: x² + (x + 1.7)² = 2.5².', true),
        o('2,4', '2.4', 'Con xem lại đề hỏi khoảng cách đến tường hay độ cao chỗ thang chạm tường.', 'Check whether the question asks for the distance to the wall or the height on the wall.')   // lỗi: lấy độ cao
      ], 'Gọi x (m) là khoảng cách từ chân thang đến tường, x > 0. Ta có x² + (x + 1,7)² = 6,25, tức là x² + 1,7x − 1,68 = 0. Hai nghiệm là 0,7 và −2,4; loại −2,4 vì x > 0. Thử lại: 0,7² + 2,4² = 0,49 + 5,76 = 6,25.', 'Let x (m) be the distance from the foot to the wall, x > 0. Then x² + (x + 1.7)² = 6.25, that is x² + 1.7x − 1.68 = 0. The solutions are 0.7 and −2.4; reject −2.4 because x > 0. Check: 0.7² + 2.4² = 0.49 + 5.76 = 6.25.', figLadder)
    ] },
    { title: { vi: 'Phần 3 · Tần số và tần số tương đối (Bài 22–24)', en: 'Part 3 · Frequency and relative frequency (Lessons 22–24)' }, items: [
      // q12 · thông hiểu · 40 − 28 = 12; 12/40 = 30%.
      q('q12', 'compute', FQ, 'Giả sử hỏi 40 bạn về số quyển sách đã đọc trong tháng, ta được bảng dưới đây, còn thiếu một ô. Tần số tương đối của giá trị “3 quyển” là bao nhiêu?', 'Suppose 40 pupils say how many books they read this month. The table has one missing cell. What is the relative frequency of “3 books”?', [
        o('12%', '12%', 'Con xem lại: tần số là số bạn, còn tần số tương đối là tỉ số phần trăm của số bạn đó so với cỡ mẫu.', 'Frequency is a number of pupils; relative frequency is that number as a percentage of the sample size.'),   // lỗi: viết tần số thành %
        o('70%', '70%', 'Số này là tần số tương đối chung của ba giá trị còn lại. Con xem lại đề hỏi giá trị nào.', 'This is the relative frequency of the other three values together. Check which value is asked for.'),   // lỗi: 28/40
        o('25%', '25%', 'Có 4 giá trị nhưng số bạn ở mỗi giá trị khác nhau, nên không chia đều được.', 'There are 4 values, but the numbers of pupils differ, so you cannot share equally.'),   // lỗi: 1/4
        o('30%', '30%', 'Số bạn đọc 3 quyển là 40 − 28 = 12, rồi chia cho 40.', 'The number who read 3 books is 40 − 28 = 12; then divide by 40.', true)
      ], 'Số bạn đọc 3 quyển là 40 − (6 + 14 + 8) = 12. Tần số tương đối là 12 : 40 · 100% = 30%.', 'The number who read 3 books is 40 − (6 + 14 + 8) = 12. The relative frequency is 12 ÷ 40 · 100% = 30%.', figBooks),
      // q13 · đọc biểu đồ · 126/360 = 35%; 240 · 35% = 84.
      q('q13', 'connect', FQ, 'Giả sử một vườn ươm có 240 cây giống thuộc ba loại. Biểu đồ hình quạt tròn cho biết tần số tương đối của từng loại. Có bao nhiêu cây bạch đàn?', 'Suppose a nursery has 240 young trees of three kinds. The pie chart shows the relative frequency of each kind. How many eucalyptus trees are there?', [
        o('84', '84', 'Quạt 126° chiếm 126/360 = 35% hình tròn.', 'A 126° sector is 126/360 = 35% of the circle.', true),
        o('126', '126', 'Số này là số đo góc của quạt, tính bằng độ. Con đổi nó ra phần của cả hình tròn trước.', 'This is the angle of the sector in degrees. First turn it into a part of the whole circle.'),   // lỗi: đọc độ thành số cây
        o('35', '35', 'Số này là số phần trăm. Con còn phải tính phần trăm ấy của 240 cây.', 'This is a percentage. You still need to find that percentage of 240 trees.'),   // lỗi: đọc % thành số cây
        o('156', '156', 'Số này là số cây của hai loại kia. Con xem lại quạt đề hỏi.', 'This is the number of trees of the other two kinds. Check which sector is asked for.')   // lỗi: lấy phần còn lại
      ], 'Quạt Bạch đàn chiếm 126/360 = 35% hình tròn. Số cây bạch đàn là 240 · 35% = 84.', 'The eucalyptus sector is 126/360 = 35% of the circle. The number of eucalyptus trees is 240 · 35% = 84.', figPie),
      // q14 · đọc biểu đồ · (40 + 20)% · 80 = 48.
      q('q14', 'real-world', FQ, 'Giả sử cân 80 quả xoài rồi vẽ biểu đồ tần số tương đối ghép nhóm như hình. Có bao nhiêu quả nặng từ 300 g trở lên?', 'Suppose 80 mangoes are weighed and the grouped relative frequency chart is drawn. How many mangoes weigh 300 g or more?', [
        o('32', '32', 'Cách này mới tính một nhóm. Con xem còn nhóm nào cũng từ 300 g trở lên.', 'This counts one group only. Is there another group at 300 g or more?'),   // lỗi: chỉ lấy nhóm [300; 350)
        o('60', '60', 'Trục đứng ghi phần trăm. Con đổi phần trăm ra số quả, biết cả thảy có 80 quả.', 'The vertical axis shows percentages. Turn the percentage into a number of mangoes out of 80.'),   // lỗi: đọc % thành số quả
        o('48', '48', 'Hai nhóm cuối chiếm 40% + 20% = 60% của 80 quả.', 'The last two groups make up 40% + 20% = 60% of 80 mangoes.', true),
        o('16', '16', 'Số này chỉ gồm những quả từ 350 g trở lên. Con tìm lại mốc 300 trên trục ngang.', 'This only counts mangoes of 350 g or more. Find 300 again on the horizontal axis.')   // lỗi: chỉ lấy nhóm cuối
      ], 'Các nhóm [300; 350) và [350; 400) có tần số tương đối 40% và 20%, cộng lại là 60%. Số quả là 80 · 60% = 48.', 'The groups [300, 350) and [350, 400) have relative frequencies 40% and 20%, which add up to 60%. The number of mangoes is 80 · 60% = 48.', figMango),
      // q15 · thông hiểu · 6 + 12 = 18.
      q('q15', 'explain', FQ, 'Giả sử thành tích bật xa của 36 bạn được ghi trong bảng ghép nhóm dưới đây. Chỉ dựa vào bảng, khẳng định nào chắc chắn đúng?', 'Suppose the standing long jump results of 36 pupils are given in the grouped table. From the table alone, which statement is certain?', [
        o('Bạn bật xa nhất đạt 190 cm', 'The longest jump is 190 cm', 'Nhóm [180; 190) không lấy đầu mút bên phải. Bảng có cho biết từng số đo cụ thể không?', 'The group [180, 190) does not include its right end. Does the table give each exact result?'),   // lỗi: lấy đầu mút phải
        o('Có 18 bạn bật xa dưới 170 cm', '18 pupils jump less than 170 cm', 'Hai nhóm đầu gồm đúng các số đo dưới 170 cm: 6 + 12.', 'The first two groups hold exactly the results below 170 cm: 6 + 12.', true),
        o('Có 14 bạn bật xa đúng 175 cm', '14 pupils jump exactly 175 cm', '175 là giá trị đại diện của nhóm. Các bạn trong nhóm có nhất thiết đạt cùng một số đo không?', '175 is the midpoint that represents the group. Must everyone in the group have the same result?'),   // lỗi: coi giá trị đại diện là số đo thật
        o('Có 12 bạn bật xa từ 160 cm trở lên', '12 pupils jump 160 cm or more', 'Con xem lại: các bạn ở hai nhóm cuối bật được bao nhiêu? Họ có từ 160 cm trở lên không?', 'What about the pupils in the last two groups? Are they at 160 cm or more?')   // lỗi: chỉ đọc một nhóm
      ], 'Mọi số đo dưới 170 cm nằm trong hai nhóm đầu, nên có 6 + 12 = 18 bạn. Bảng ghép nhóm không cho biết số đo riêng của từng bạn, và nhóm [180; 190) không chứa 190.', 'All results below 170 cm lie in the first two groups, so there are 6 + 12 = 18 pupils. A grouped table does not give individual results, and [180, 190) does not contain 190.', figJump)
    ] },
    { title: { vi: 'Phần 4 · Phép thử, không gian mẫu và xác suất (Bài 25, 26)', en: 'Part 4 · Experiments, sample spaces and probability (Lessons 25, 26)' }, items: [
      // q16 · thông hiểu · AKC, ACK, KAC, KCA, CAK, CKA.
      q('q16', 'compute', SS, 'Xếp ngẫu nhiên ba bạn An, Kim, Chi thành một hàng ngang để chụp ảnh. Không gian mẫu có bao nhiêu kết quả?', 'An, Kim and Chi are lined up at random in a row for a photo. How many outcomes are in the sample space?', [
        o('3', '3', 'Cách này mới tính xem ai đứng đầu hàng. Với mỗi bạn đứng đầu, hai bạn còn lại xếp được mấy cách?', 'This only counts who stands first. For each first person, in how many ways can the other two stand?'),   // lỗi: chỉ đếm vị trí đầu
        o('9', '9', 'Con xem lại vị trí thứ hai: bạn đã đứng đầu hàng có đứng thêm ở đó được không?', 'Look at the second place: can the person already standing first also stand there?'),   // lỗi: 3 · 3
        o('27', '27', 'Cách này cho một bạn đứng ở nhiều chỗ cùng lúc. Con vẽ sơ đồ cây và bỏ bạn đã xếp.', 'This lets one person stand in several places at once. Draw a tree and leave out anyone already placed.'),   // lỗi: 3 · 3 · 3
        o('6', '6', 'Có 3 cách chọn bạn đứng đầu, mỗi cách có 2 cách xếp hai bạn còn lại.', 'There are 3 choices for the first place, each with 2 ways to place the other two.', true)
      ], 'Viết tắt tên bằng chữ cái đầu: Ω = {AKC; ACK; KAC; KCA; CAK; CKA}. Có 6 kết quả.', 'Using initials: Ω = {AKC, ACK, KAC, KCA, CAK, CKA}. There are 6 outcomes.'),
      // q17 · tìm chỗ sai · thiếu (5; 7).
      q('q17', 'find-error', SS, 'Hộp có bốn thẻ ghi 1, 3, 5, 7. Lấy ngẫu nhiên **cùng lúc** hai thẻ. Nam viết không gian mẫu: Ω = {(1; 3); (1; 5); (1; 7); (3; 5); (3; 7)}, trong đó (1; 3) nghĩa là lấy được thẻ 1 và thẻ 3. Nhận xét nào đúng?', 'A box holds four cards marked 1, 3, 5, 7. Two cards are drawn at random **at the same time**. Nam writes the sample space Ω = {(1, 3); (1, 5); (1, 7); (3, 5); (3, 7)}, where (1, 3) means drawing cards 1 and 3. Which comment is right?', [
        o('Nam viết thiếu kết quả (5; 7)', 'Nam left out the outcome (5, 7)', 'Sau các cặp có thẻ 1 và thẻ 3, còn một cặp gồm hai thẻ cuối.', 'After the pairs with card 1 and card 3, one pair is left: the last two cards.', true),
        o('Nam cần thêm (1; 1), (3; 3), (5; 5), (7; 7)', 'Nam should add (1, 1), (3, 3), (5, 5), (7, 7)', 'Mỗi số chỉ có một thẻ. Lấy hai thẻ cùng lúc thì có được hai thẻ giống nhau không?', 'There is only one card of each number. Can you draw two equal cards at the same time?'),   // lỗi: cho lặp lại
        o('Nam cần thêm (3; 1), (5; 1), (7; 1)', 'Nam should add (3, 1), (5, 1), (7, 1)', 'Lấy cùng lúc thì không có thẻ trước, thẻ sau. Lấy được thẻ 3 và thẻ 1 có khác lấy được thẻ 1 và thẻ 3 không?', 'Drawn at the same time, there is no first or second card. Is drawing 3 and 1 different from drawing 1 and 3?'),   // lỗi: tính cả thứ tự
        o('Nam viết đủ và đúng', 'Nam’s list is complete', 'Con ghép lần lượt từng thẻ với các thẻ đứng sau nó rồi so với danh sách của Nam.', 'Pair each card in turn with the cards after it, then compare with Nam’s list.')   // lỗi: không kiểm cho đủ
      ], 'Ghép có thứ tự cho khỏi sót: thẻ 1 với 3, 5, 7; thẻ 3 với 5, 7; thẻ 5 với 7. Có 3 + 2 + 1 = 6 kết quả, Nam thiếu (5; 7).', 'Pair the cards in order so none is missed: 1 with 3, 5, 7; 3 with 5, 7; 5 with 7. That makes 3 + 2 + 1 = 6 outcomes, and Nam missed (5, 7).'),
      // q18 · vận dụng · 12 ô; tổng > 8: 9, 11, 12, 13 ⇒ 4/12.
      q('q18', 'compute', SS, 'Hộp A có ba thẻ ghi 2, 3, 7. Hộp B có bốn thẻ ghi 1, 4, 5, 6. Lấy ngẫu nhiên một thẻ từ mỗi hộp. Xác suất để tổng hai số **lớn hơn 8** là bao nhiêu?', 'Box A has three cards marked 2, 3, 7. Box B has four cards marked 1, 4, 5, 6. One card is drawn at random from each box. What is the probability that the sum is **greater than 8**?', [
        o('7/12', '7/12', 'Cách này tính cả các ô có tổng bằng 8. Con xem lại “lớn hơn 8” có gồm 8 không.', 'This includes the cells with sum 8. Does “greater than 8” include 8?'),   // lỗi: tính cả tổng 8
        o('4/9', '4/9', 'Cách này chia cho số giá trị khác nhau của tổng. Các tổng ấy có đồng khả năng không, khi có tổng xuất hiện ở nhiều ô?', 'This divides by the number of different sums. Are those sums equally likely, when some appear in several cells?'),   // lỗi: đếm tổng khác nhau
        o('1/3', '1/3', 'Có 12 ô đồng khả năng, 4 ô có tổng lớn hơn 8.', 'There are 12 equally likely cells, and 4 have a sum greater than 8.', true),
        o('4/7', '4/7', 'Con đếm lại số ô của bảng. Mỗi thẻ hộp A ghép được với cả bốn thẻ hộp B.', 'Count the cells of the table again. Each card in box A pairs with all four cards in box B.')   // lỗi: n(Ω) = 3 + 4
      ], 'Bảng có 3 · 4 = 12 ô đồng khả năng. Các ô có tổng lớn hơn 8 là 3 + 6 = 9, 7 + 4 = 11, 7 + 5 = 12, 7 + 6 = 13. Xác suất là 4/12 = 1/3.', 'The table has 3 · 4 = 12 equally likely cells. The sums greater than 8 are 3 + 6 = 9, 7 + 4 = 11, 7 + 5 = 12, 7 + 6 = 13. The probability is 4/12 = 1/3.', figBoxes),
      // q19 · vận dụng · tháng 1, 3, 5, 7, 8, 10, 12: 7 · 31 = 217 ngày.
      q('q19', 'compute', SS, 'Chọn ngẫu nhiên một ngày trong một năm có 365 ngày. Xác suất để ngày đó thuộc một tháng có 31 ngày là bao nhiêu?', 'A day is chosen at random from a year with 365 days. What is the probability that it falls in a month with 31 days?', [
        o('7/12', '7/12', 'Cách này coi 12 tháng là đồng khả năng. Nhưng ở đây chọn ngẫu nhiên một **ngày**, mà số ngày của các tháng có bằng nhau không?', 'This treats the 12 months as equally likely. But a **day** is chosen here; do all months have the same number of days?'),   // lỗi: đếm tháng thay cho ngày
        o('217/365', '217/365', 'Có 7 tháng như vậy, tức là 7 · 31 = 217 ngày trong 365 ngày đồng khả năng.', 'There are 7 such months, which makes 7 · 31 = 217 of the 365 equally likely days.', true),
        o('186/365', '186/365', 'Con đếm lại các tháng có 31 ngày. Để ý hai tháng liền nhau là tháng 7 và tháng 8.', 'Count the months with 31 days again. Look at July and August, which come one after the other.'),   // lỗi: đếm sót một tháng, 6 · 31
        o('31/365', '31/365', 'Cách này mới tính một tháng. Trong năm có bao nhiêu tháng 31 ngày?', 'This counts one month only. How many months of the year have 31 days?')   // lỗi: chỉ tính một tháng
      ], 'Các tháng có 31 ngày là tháng 1, 3, 5, 7, 8, 10, 12: có 7 tháng, 7 · 31 = 217 ngày. Mọi ngày đồng khả năng nên xác suất là 217/365.', 'The months with 31 days are January, March, May, July, August, October and December: 7 months, 7 · 31 = 217 days. All days are equally likely, so the probability is 217/365.'),
      // q20 · vận dụng · 8 trạng thái; SST, STS, TSS ⇒ 3/8.
      q('q20', 'real-world', SS, 'Giả sử một dây trang trí có ba bóng đèn. Mỗi lần bấm nút, từng bóng sáng (S) hoặc tắt (T) một cách ngẫu nhiên, và mọi kết quả trên sơ đồ cây đều đồng khả năng. Xác suất để có **đúng hai** bóng sáng là bao nhiêu?', 'Suppose a string of lights has three lamps. At each press of a button every lamp is lit (L) or dark (D) at random, and all outcomes on the tree are equally likely. What is the probability that **exactly two** lamps are lit?', [
        o('1/4', '1/4', 'Cách này chia đều cho bốn trường hợp: 0, 1, 2, 3 bóng sáng. Con đếm trên sơ đồ xem mỗi trường hợp ấy có mấy kết quả.', 'This shares equally among four cases: 0, 1, 2, 3 lamps lit. On the tree, count how many outcomes each case has.'),   // lỗi: coi số bóng sáng là đồng khả năng
        o('2/3', '2/3', 'Cách này lấy số bóng sáng chia cho số bóng. Con quay lại đếm các kết quả trong không gian mẫu.', 'This divides lit lamps by all lamps. Go back and count outcomes in the sample space.'),   // lỗi: 2 bóng : 3 bóng
        o('1/2', '1/2', 'Cách này tính cả kết quả ba bóng cùng sáng. Con đọc lại chữ “đúng hai”.', 'This includes the outcome with all three lit. Read “exactly two” again.'),   // lỗi: đếm ít nhất hai bóng sáng
        o('3/8', '3/8', 'Có 8 kết quả đồng khả năng, 3 kết quả thoả mãn: SST, STS, TSS.', 'There are 8 equally likely outcomes, and 3 of them fit: LLD, LDL, DLL.', true)
      ], 'Sơ đồ cây có 2 · 2 · 2 = 8 kết quả đồng khả năng. Có đúng hai bóng sáng ở ba kết quả SST, STS, TSS. Xác suất là 3/8.', 'The tree has 2 · 2 · 2 = 8 equally likely outcomes. Exactly two lamps are lit in three of them: LLD, LDL, DLL. The probability is 3/8.', figTree)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · m = 7: 1 và 7; 64 − 2m = 40 ⇒ m = 12 (Δ′ = 4); 64 − 2m = 20 ⇒ m = 22 (Δ′ = −6), loại
    { id: 'tl1', points: 1, review: VT,
      prompt: { vi: '**Bài 1** (1 điểm). Cho phương trình x² − 8x + m = 0 (x là ẩn, m là tham số).\na) Giải phương trình khi m = 7.\nb) Tìm m để phương trình có hai nghiệm x₁, x₂ thoả mãn x₁² + x₂² = 40.\nc) Có giá trị nào của m để x₁² + x₂² = 20 không? Vì sao?',
        en: '**Problem 1** (1 point). Consider the equation x² − 8x + m = 0 (x is the unknown, m is a parameter).\na) Solve it when m = 7.\nb) Find m so that the equation has solutions x₁, x₂ with x₁² + x₂² = 40.\nc) Is there a value of m for which x₁² + x₂² = 20? Why?' },
      solution: { vi: '• a) Khi m = 7: x² − 8x + 7 = 0 có 1 − 8 + 7 = 0 nên hai nghiệm là 1 và 7 (0,25 điểm)\n• b) Phương trình có nghiệm khi Δ′ = 16 − m ≥ 0, tức là m ≤ 16. Khi đó x₁ + x₂ = 8, x₁x₂ = m nên x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 64 − 2m (0,25 điểm)\n• 64 − 2m = 40 suy ra m = 12, thoả mãn m ≤ 16. Vậy m = 12 (0,25 điểm)\n• c) 64 − 2m = 20 suy ra m = 22, không thoả mãn m ≤ 16. Vậy không có giá trị nào của m (0,25 điểm)\n• Tự chấm: đủ cả ba câu và có kiểm tra điều kiện là **Đúng hết**; tìm được số nhưng quên điều kiện, hoặc sai một câu, là **Đúng một phần**; chưa viết được tổng và tích hai nghiệm là **Chưa đúng**.',
        en: '• a) When m = 7: x² − 8x + 7 = 0 has 1 − 8 + 7 = 0, so the solutions are 1 and 7 (0.25 pts)\n• b) There are solutions when Δ′ = 16 − m ≥ 0, that is m ≤ 16. Then x₁ + x₂ = 8 and x₁x₂ = m, so x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 64 − 2m (0.25 pts)\n• 64 − 2m = 40 gives m = 12, which fits m ≤ 16. So m = 12 (0.25 pts)\n• c) 64 − 2m = 20 gives m = 22, which does not fit m ≤ 16. So no value of m works (0.25 pts)\n• Mark yourself: all three parts with the condition checked is **All right**; the numbers found but the condition forgotten, or one part wrong, is **Partly right**; the sum and product of the solutions not written is **Not yet right**.' } },
    // tl2 · (40 − 2x)(25 − 2x) = 450 ⇔ 2x² − 65x + 275 = 0; Δ = 2025; x = 5 hoặc 27,5
    { id: 'tl2', points: 1, review: QP, figure: figBox,
      prompt: { vi: '**Bài 2** (1 điểm). Từ tấm bìa hình chữ nhật dài 40 cm, rộng 25 cm, bạn Minh cắt bỏ ở bốn góc bốn hình vuông cạnh x (cm) rồi gấp phần còn lại thành một chiếc hộp không nắp. Đáy hộp có diện tích 450 cm². Tính cạnh của mỗi hình vuông bị cắt.',
        en: '**Problem 2** (1 point). From a rectangular card 40 cm long and 25 cm wide, Minh cuts a square of side x (cm) from each corner and folds the rest into an open box. The base of the box has area 450 cm². Find the side of each square.' },
      solution: { vi: '• Cạnh hình vuông là x (cm). Vì phải còn đáy hộp nên 0 < x < 12,5. Đáy hộp dài 40 − 2x (cm), rộng 25 − 2x (cm) (0,25 điểm)\n• Ta có phương trình (40 − 2x)(25 − 2x) = 450, thu gọn được 2x² − 65x + 275 = 0 (0,25 điểm)\n• Δ = 65² − 4 · 2 · 275 = 2 025, √Δ = 45. Hai nghiệm là x = 110/4 = 27,5 và x = 20/4 = 5 (0,25 điểm)\n• Loại 27,5 vì x < 12,5. Vậy cạnh hình vuông là 5 cm. Thử lại: đáy hộp là 30 cm × 15 cm, diện tích 450 cm² (0,25 điểm)\n• Tự chấm: đủ bốn ý là **Đúng hết**; lập đúng phương trình nhưng giải sai, hoặc quên loại nghiệm, là **Đúng một phần**; chưa biểu thị được hai cạnh của đáy hộp là **Chưa đúng**. Con giải cách khác mà lập luận rõ và ra đúng kết quả, vẫn tính là **Đúng hết**.',
        en: '• The side of each square is x (cm). Some base must remain, so 0 < x < 12.5. The base is 40 − 2x (cm) long and 25 − 2x (cm) wide (0.25 pts)\n• The equation is (40 − 2x)(25 − 2x) = 450, which simplifies to 2x² − 65x + 275 = 0 (0.25 pts)\n• Δ = 65² − 4 · 2 · 275 = 2 025 and √Δ = 45. The solutions are x = 110/4 = 27.5 and x = 20/4 = 5 (0.25 pts)\n• Reject 27.5 because x < 12.5. The side of each square is 5 cm. Check: the base is 30 cm by 15 cm, area 450 cm² (0.25 pts)\n• Mark yourself: all four steps is **All right**; the right equation but a slip in solving, or a solution not rejected, is **Partly right**; the sides of the base not written is **Not yet right**. Another method with clear reasoning and the right result is also **All right**.' } },
    // tl3 · 8%, 30%, 38%, 24%; 31/50; 3/6 = 1/2
    { id: 'tl3', points: 1, review: SS, figure: figSport,
      prompt: { vi: '**Bài 3** (1 điểm). Giả sử hỏi 50 bạn khối 9 về số buổi tập thể thao trong một tuần, ta được bảng tần số dưới đây.\na) Lập bảng tần số tương đối.\nb) Chọn ngẫu nhiên một bạn trong 50 bạn đó. Tính xác suất để bạn được chọn tập ít nhất 3 buổi.\nc) Bốn bạn tập 1 buổi gồm một bạn nam tên Huy và ba bạn nữ tên Hoa, Thu, Mai. Chọn ngẫu nhiên hai trong bốn bạn này để phỏng vấn. Tính xác suất để cả hai đều là nữ.',
        en: '**Problem 3** (1 point). Suppose 50 grade 9 pupils say how many sports sessions they do in a week, giving the frequency table.\na) Make a relative frequency table.\nb) One of the 50 pupils is chosen at random. Find the probability that this pupil does at least 3 sessions.\nc) The four pupils with 1 session are one boy, Huy, and three girls, Hoa, Thu and Mai. Two of the four are chosen at random for an interview. Find the probability that both are girls.' },
      solution: { vi: '• a) Tần số tương đối của 1, 2, 3, 4 buổi lần lượt là 4/50 = 8%, 15/50 = 30%, 19/50 = 38%, 12/50 = 24%. Tổng là 100% (0,25 điểm)\n• b) Có 19 + 12 = 31 bạn tập ít nhất 3 buổi. Xác suất là 31/50 (0,25 điểm)\n• c) Không gian mẫu có 6 kết quả đồng khả năng: Huy và Hoa, Huy và Thu, Huy và Mai, Hoa và Thu, Hoa và Mai, Thu và Mai (0,25 điểm)\n• Có 3 kết quả gồm hai bạn nữ: Hoa và Thu, Hoa và Mai, Thu và Mai. Xác suất là 3/6 = 1/2 (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; đúng câu a nhưng sai câu b hoặc câu c là **Đúng một phần**; chưa tính được tần số tương đối là **Chưa đúng**.',
        en: '• a) The relative frequencies of 1, 2, 3, 4 sessions are 4/50 = 8%, 15/50 = 30%, 19/50 = 38%, 12/50 = 24%. They add up to 100% (0.25 pts)\n• b) 19 + 12 = 31 pupils do at least 3 sessions. The probability is 31/50 (0.25 pts)\n• c) The sample space has 6 equally likely outcomes: Huy and Hoa, Huy and Thu, Huy and Mai, Hoa and Thu, Hoa and Mai, Thu and Mai (0.25 pts)\n• 3 outcomes have two girls: Hoa and Thu, Hoa and Mai, Thu and Mai. The probability is 3/6 = 1/2 (0.25 pts)\n• Mark yourself: all three parts done is **All right**; part a right but part b or part c wrong is **Partly right**; the relative frequencies not found is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan9-ghk2', course: 'toan9', grade: 9, month: 3, final: 'mid', minutes: 60,
    title: { vi: 'Ôn giữa học kỳ 2 · Toán 9', en: 'Mid-semester 2 review · Grade 9 maths' },
    scope: { vi: 'Nửa đầu học kỳ 2: Chương VI–VIII (Bài 18–26)', en: 'First half of semester 2: Chapters VI–VIII (Lessons 18–26)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

/* Luyện học kì 1 · Toán 3: 10 kĩ năng chưa có câu luyện, mỗi kĩ năng 3 câu (nhận biết, thông hiểu, vận dụng), 30 câu, 3 bộ.
 * Bài gốc: m3-find-unknown, m3-times-more-less, m3-two-step, m3-midpoint, m3-angles-shapes.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn drills/toan3-on-cuoi-nam.js. Dòng "lỗi" ở chú thích là lỗi thật ứng với lựa chọn sai.
 * Hình tự vẽ, khung rộng 400, đúng tỉ lệ số đo; chỗ cần tìm ghi "?".
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-hoc-ki-1.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#93c5fd', AMBER = '#fcd34d', GREEN = '#86efac', WHITE = '#ffffff';
  var LBL = { size: 25, weight: 800, fill: INK };                       // chữ song ngữ: dòng tiếng Anh ra cỡ 20

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function circle(cx, cy, r, fill, extra) { return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function line(x1, y1, x2, y2, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="9 7"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  function poly(pts, fill, cls) {
    return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function label(x, y, vi, en, opt) { return T(x, y, vi, en || '', Object.assign({}, LBL, opt || {})); }
  /** Dấu móc ngang từ x1 tới x2 ở độ cao y; d = −1: chân móc chỉ lên, d = 1: chỉ xuống. */
  function brace(x1, x2, y, d) { return line(x1, y, x2, y, { w: 2.5 }) + line(x1, y, x1, y + 10 * d, { w: 2.5 }) + line(x2, y, x2, y + 10 * d, { w: 2.5 }); }
  function point(x, y, name, dx, dy) { return circle(x, y, 7, RED, ' class="pt" data-name="' + name + '"') + label(x + (dx || 0), y + (dy == null ? -16 : dy), name); }
  /** Điểm cách (cx, cy) một khoảng r, góc deg độ, ngược chiều kim đồng hồ, 0° là bên phải. */
  function pt(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }

  var FIG = {};

  /* Thanh 72 dài 360 (5 đơn vị khung cho 1): phần 46 và phần "?". */
  FIG['fu-addsub-de1'] = (function () {
    var s = label(200, 40, '72') + brace(20, 380, 56, 1);
    s += rect(20, 74, 230, 56, BLUE, 'part') + rect(250, 74, 130, 56, AMBER, 'part') + label(135, 111, '46') + label(315, 111, '?', '', { fill: RED });
    return fig(card(s, 152), 'Một thanh dài 72 chia thành hai phần: một phần 46 và một phần ghi dấu hỏi.', 'A bar of 72 split into two parts: one part is 46, the other has a question mark.');
  })();
  /* 5 phần bằng nhau, mỗi phần 8. */
  FIG['fu-muldiv-de1'] = (function () {
    var s = label(200, 40, '?', '', { fill: RED }) + brace(25, 375, 56, 1);
    for (var i = 0; i < 5; i++) s += rect(25 + i * 70, 74, 70, 56, GREEN, 'part') + label(60 + i * 70, 111, '8');
    return fig(card(s, 152), 'Một thanh ghi dấu hỏi chia thành năm phần bằng nhau, mỗi phần ghi số 8.', 'A bar with a question mark split into five equal parts, each marked 8.');
  })();
  /* 9 cm dài 85; dây vàng gồm 4 đoạn 85. */
  FIG['tm-scale-de1'] = (function () {
    var s = label(30, 38, 'Dây xanh', 'Blue string', { anchor: 'start' }) + rect(30, 72, 85, 34, BLUE, 'short') + label(128, 98, '9 cm', '', { anchor: 'start' });
    s += label(30, 148, 'Dây vàng', 'Yellow string', { anchor: 'start' }) + label(370, 158, '?', '', { fill: RED, anchor: 'end' });
    for (var i = 0; i < 4; i++) s += rect(30 + i * 85, 182, 85, 34, AMBER, 'seg');
    return fig(card(s, 236), 'Dây xanh dài 9 cm. Dây vàng gồm 4 đoạn, mỗi đoạn bằng dây xanh, độ dài ghi dấu hỏi.', 'The blue string is 9 cm. The yellow string is 4 pieces, each as long as the blue one; its length is a question mark.');
  })();
  /* 7 ngôi sao của Bi. */
  FIG['tm-scale-de2'] = (function () {
    function star(cx, cy) {
      var p = [];
      for (var i = 0; i < 10; i++) p.push(pt(cx, cy, i % 2 ? 8 : 19, 90 + i * 36));
      return '<polygon class="star" points="' + p.map(function (a) { return r1(a[0]) + ',' + r1(a[1]); }).join(' ') + '" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>';
    }
    var s = label(30, 36, 'Bi vẽ', 'Bi draws', { anchor: 'start' });
    for (var i = 0; i < 7; i++) s += star(50 + i * 50, 92);
    s += label(30, 154, 'Chị vẽ gấp 3 lần', '3 times as many for his sister', { anchor: 'start' });
    return fig(card(s, 200), 'Bi vẽ 7 ngôi sao. Chị vẽ gấp 3 lần, chưa vẽ ra.', 'Bi draws 7 stars. His sister draws 3 times as many; hers are not shown.');
  })();
  /* 12 đơn vị khung cho 1 cm: sâu 48, rắn 336. */
  FIG['tm-ratio-de1'] = (function () {
    var s = label(30, 38, 'Con sâu', 'Caterpillar', { anchor: 'start' });
    s += '<rect class="worm" x="30" y="76" width="48" height="18" rx="9" fill="#4ade80" stroke="' + INK + '" stroke-width="2.5"/>' + circle(70, 82, 2.5, INK) + label(92, 94, '4 cm', '', { anchor: 'start' });
    s += label(30, 142, 'Con rắn', 'Snake', { anchor: 'start' });
    s += '<rect class="snake" x="30" y="180" width="336" height="22" rx="11" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + circle(355, 187, 3, INK) + label(366, 162, '28 cm', '', { anchor: 'end' });
    return fig(card(s, 222), 'Con sâu dài 4 cm và con rắn dài 28 cm, vẽ đúng tỉ lệ.', 'A caterpillar 4 cm long and a snake 28 cm long, drawn to scale.');
  })();
  /* 3 hộp, mỗi hộp 8 bánh. */
  FIG['ts-plan-de1'] = (function () {
    var s = '';
    for (var k = 0; k < 3; k++) {
      var x = 20 + k * 125;
      s += rect(x, 24, 110, 64, '#fef3c7', 'box');
      for (var i = 0; i < 8; i++) s += circle(x + 19 + (i % 4) * 24, 42 + Math.floor(i / 4) * 28, 9, '#d97706', ' class="cake" stroke="#92400e" stroke-width="2"');
    }
    s += label(200, 126, 'Cả nhà ăn 5 cái', 'The family eats 5', {});
    return fig(card(s, 172), 'Ba hộp bánh, mỗi hộp 8 cái. Dưới ghi: cả nhà ăn 5 cái.', 'Three boxes of cakes with 8 in each. The note says the family eats 5.');
  })();
  FIG['ts-plan-de3'] = (function () {
    var s = label(30, 38, 'Thùng to', 'Big barrel', { anchor: 'start' }) + rect(30, 72, 340, 38, BLUE, 'big') + label(200, 100, '35 L');
    s += label(30, 150, 'Thùng nhỏ', 'Small barrel', { anchor: 'start' }) + rect(30, 184, 210, 38, AMBER, 'small') + label(135, 212, '?', '', { fill: RED });
    return fig(card(s, 242), 'Thanh thùng to ghi 35 lít. Thanh thùng nhỏ ngắn hơn, ghi dấu hỏi.', 'The big barrel bar is marked 35 litres. The small barrel bar is shorter and has a question mark.');
  })();
  FIG['ts-solve-de1'] = (function () {
    var s = label(30, 38, 'Hàng trên', 'Top row', { anchor: 'start' }) + rect(30, 72, 75, 38, GREEN, 'one') + label(67, 100, '6');
    s += label(30, 150, 'Hàng dưới', 'Bottom row', { anchor: 'start' });
    for (var i = 0; i < 4; i++) s += rect(30 + i * 75, 184, 75, 38, AMBER, 'seg');
    return fig(card(s, 242), 'Hàng trên là một phần ghi số 6. Hàng dưới là 4 phần, mỗi phần bằng hàng trên.', 'The top row is one part marked 6. The bottom row is 4 parts, each equal to the top row.');
  })();

  /* M, P, N, Q trên một đường thẳng; R ở trên, S ở dưới. */
  FIG['mp-between-de1'] = (function () {
    var s = line(20, 130, 380, 130);
    s += point(60, 130, 'M') + point(130, 130, 'P') + point(270, 130, 'N') + point(345, 130, 'Q') + point(165, 60, 'R', 24, 8) + point(205, 190, 'S', 24, 8);
    return fig(card(s, 220), 'Trên đường thẳng, từ trái sang phải có M, P, N, Q. Điểm R nằm phía trên, điểm S nằm phía dưới đường thẳng.', 'On the line, from left to right: M, P, N, Q. Point R is above the line and point S is below it.');
  })();
  FIG['mp-between-de2'] = fig(card(line(30, 70, 370, 70) + point(70, 70, 'C') + point(160, 70, 'D') + point(330, 70, 'E'), 110),
    'Ba điểm C, D, E trên một đường thẳng, từ trái sang phải.', 'Three points C, D, E on one straight line, from left to right.');
  /* Nhìn từ trên xuống: cờ vàng cách đều cờ đỏ, cờ xanh nhưng lệch khỏi dây. */
  FIG['mp-between-de3'] = (function () {
    function flag(x, y, color, name) {
      return line(x, y, x, y - 44, { w: 4 }) + '<path d="M' + x + ' ' + (y - 44) + ' l30 11 l-30 11 Z" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>' + circle(x, y, 6, INK, ' class="pt" data-name="' + name + '"');
    }
    var s = line(60, 160, 330, 160, { color: '#64748b', dash: true, cls: 'rope' });
    s += flag(60, 160, '#ef4444', 'red') + flag(330, 160, '#3b82f6', 'blue') + flag(195, 100, '#facc15', 'yellow');
    s += label(60, 196, 'Đỏ', 'Red') + label(330, 196, 'Xanh', 'Blue') + label(240, 92, 'Vàng', 'Yellow', { anchor: 'start' });
    return fig(card(s, 240), 'Sợi dây thẳng nối cờ đỏ với cờ xanh. Cờ vàng đứng lệch khỏi dây, cách đều hai cờ kia.', 'A straight rope joins the red flag and the blue flag. The yellow flag stands off the rope, equally far from both.');
  })();
  /* Mỗi hàng 9 ô, mỗi ô 32. [tên, E, F, M, độ lệch dọc của M theo ô] */
  FIG['mp-mid-de1'] = (function () {
    var C = 32, X = 80, s = '';
    [['A', 0, 8, 3, 0], ['B', 0, 8, 4, 1], ['C', 1, 7, 4, 0], ['D', 0, 4, 8, 0]].forEach(function (r, i) {
      var y = 60 + i * 84, base = y + C / 2;
      for (var c = 0; c <= 9; c++) s += line(X + c * C, base - C * 1.5, X + c * C, base + C / 2, { color: '#cbd5e1', w: 1.5 });
      [-1.5, -0.5, 0.5].forEach(function (k) { s += line(X, base + k * C, X + 9 * C, base + k * C, { color: '#cbd5e1', w: 1.5 }); });
      var yy = base - C / 2 + C;                       // đoạn EF nằm trên đường lưới dưới cùng
      s += '<g class="row" data-row="' + r[0] + '" data-e="' + r[1] + '" data-f="' + r[2] + '" data-m="' + r[3] + '" data-up="' + r[4] + '">';
      s += line(X + r[1] * C, yy, X + r[2] * C, yy, { w: 4, cls: 'ef' });
      s += [['E', r[1], 0, INK], ['F', r[2], 0, INK], ['M', r[3], r[4], RED]].map(function (p) {
        return circle(X + p[1] * C, yy - p[2] * C, 6, p[3], ' class="pt" data-name="' + p[0] + '"') + label(X + p[1] * C + (p[2] ? 18 : 0), yy - p[2] * C - (p[2] ? -4 : 11), p[0], '', { size: 22, fill: p[3] });
      }).join('') + '</g>';
      s += label(36, base + 8, r[0]);
    });
    return fig(card(s, 366), 'Bốn hình A, B, C, D trên lưới ô vuông, mỗi hình có đoạn thẳng EF và điểm M ở một chỗ khác nhau.', 'Four pictures A, B, C, D on a square grid. Each has a segment EF and a point M in a different place.');
  })();
  /* 15 đơn vị khung cho 1 cm: GH = 330, GI = 150. */
  FIG['mp-mid-de2'] = (function () {
    var s = label(200, 34, '22 cm') + brace(35, 365, 48, 1) + line(35, 104, 365, 104) + point(35, 104, 'G') + point(185, 104, 'I') + point(365, 104, 'H');
    s += brace(35, 185, 128, -1) + label(110, 156, '10 cm');
    return fig(card(s, 174), 'Đoạn thẳng GH dài 22 cm. Điểm I nằm trên đoạn GH, cách G 10 cm.', 'Segment GH is 22 cm long. Point I is on GH, 10 cm from G.');
  })();
  FIG['mp-mid-de3'] = (function () {
    var s = label(200, 34, '?', '', { fill: RED }) + brace(40, 360, 48, 1);
    s += rect(40, 96, 320, 10, '#fed7aa', 'rail') + rect(40, 116, 320, 10, '#fed7aa');
    [[40, 'K'], [200, 'N'], [360, 'L']].forEach(function (p) { s += '<rect class="post" x="' + (p[0] - 7) + '" y="82" width="14" height="60" fill="#b45309" stroke="' + INK + '" stroke-width="2"/>' + label(p[0], 170, p[1]); });
    s += label(120, 86, '12 m');
    return fig(card(s, 190), 'Hàng rào KL thẳng, cọc N ở chính giữa. Từ K đến N dài 12 m, cả hàng rào ghi dấu hỏi.', 'A straight fence KL with post N at its midpoint. K to N is 12 m; the whole fence has a question mark.');
  })();

  /* Bốn góc: [tên, tâm x, tâm y, hướng cạnh 1, độ mở]. */
  FIG['as-angle-de1'] = (function () {
    var s = '';
    [['A', 55, 125, 0, 55], ['B', 290, 125, 10, 125], ['C', 60, 270, 5, 70], ['D', 290, 275, 35, 90]].forEach(function (a) {
      var p1 = pt(a[1], a[2], 88, a[3]), p2 = pt(a[1], a[2], 88, a[3] + a[4]);
      s += line(a[1], a[2], p1[0], p1[1], { w: 5, cls: 'arm' + a[0] }) + line(a[1], a[2], p2[0], p2[1], { w: 5, cls: 'arm' + a[0] }) + circle(a[1], a[2], 5, RED) + label(a[1] - 28, a[2] + 12, a[0]);
    });
    return fig(card(s, 300), 'Bốn góc A, B, C, D mở rộng hẹp khác nhau, đặt theo các hướng khác nhau.', 'Four angles A, B, C, D that open by different amounts and point different ways.');
  })();
  /* Góc 120°, ê ke đặt trùng đỉnh và cạnh nằm ngang. */
  FIG['as-angle-de2'] = (function () {
    var V = [170, 180], p1 = pt(V[0], V[1], 190, 0), p2 = pt(V[0], V[1], 160, 120), s = '';
    s += '<path class="eke" d="M170 180 L300 180 L170 80 Z M188 164 L250 164 L188 116 Z" fill="#7dd3fc" fill-rule="evenodd" stroke="#0369a1" stroke-width="2.5"/>';
    s += line(V[0], V[1], p1[0], p1[1], { w: 5, cls: 'arm' }) + line(V[0], V[1], p2[0], p2[1], { w: 5, cls: 'arm' }) + circle(V[0], V[1], 6, RED);
    s += label(262, 92, 'ê ke', 'set square', { anchor: 'start', fill: '#0369a1' });
    return fig(card(s, 210), 'Ê ke đặt trùng đỉnh và trùng cạnh nằm ngang của góc. Cạnh còn lại của góc nằm ngoài ê ke.', 'The set square matches the vertex and the level side of the angle. The other side of the angle lies outside the set square.');
  })();
  /* Đồng hồ đúng giờ, kim dài chỉ 12. */
  FIG['as-angle-de3'] = (function () {
    var s = '';
    [['A', 2], ['B', 5], ['C', 9], ['D', 6]].forEach(function (c, i) {
      var cx = 52 + i * 98.6, cy = 62, R = 44, h = pt(cx, cy, 24, 90 - c[1] * 30), m = pt(cx, cy, 34, 90);
      s += circle(cx, cy, R, WHITE, ' stroke="' + INK + '" stroke-width="3"');
      for (var k = 0; k < 12; k++) { var a = pt(cx, cy, R - 3, k * 30), b = pt(cx, cy, R - (k % 3 ? 7 : 10), k * 30); s += line(a[0], a[1], b[0], b[1], { w: 2 }); }
      s += line(cx, cy, h[0], h[1], { w: 6, cls: 'hour' + c[0] }) + line(cx, cy, m[0], m[1], { w: 3.5, color: '#2563eb', cls: 'min' + c[0] }) + circle(cx, cy, 4, INK) + label(cx, 138, c[0]);
    });
    return fig(card(s, 156), 'Bốn đồng hồ A, B, C, D chỉ đúng giờ. Kim dài đều chỉ số 12, kim ngắn chỉ lần lượt 2, 5, 9, 6.', 'Four clocks A, B, C, D at exact hours. The long hands point to 12; the short hands point to 2, 5, 9 and 6.');
  })();

  FIG['as-shape-de1'] = (function () {
    var s = poly([[60, 30], [115, 115], [20, 115]], BLUE, 'A') + label(68, 150, 'A');
    s += poly([[285, 28], [345, 62], [328, 116], [248, 116], [228, 62]], GREEN, 'B') + label(288, 150, 'B');
    s += poly([[42, 190], [142, 176], [110, 270], [24, 240]], AMBER, 'C') + label(75, 304, 'C');
    s += '<path class="D" d="M240 180 L240 268 L335 268 L335 180 Q287 225 240 180 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + label(288, 304, 'D');
    return fig(card(s, 320), 'Bốn hình: A có 3 cạnh, B có 5 cạnh, C có 4 cạnh thẳng, D có một nét cong.', 'Four shapes: A has 3 sides, B has 5 sides, C has 4 straight sides, D has one curved edge.');
  })();
  /* 40 đơn vị khung cho 1 cm. */
  FIG['as-shape-de2'] = fig(card(rect(30, 24, 280, 120, BLUE, 'r') + label(170, 176, '7 cm') + label(322, 92, '3 cm', '', { anchor: 'start' }), 194),
    'Hình có 4 góc vuông, cạnh ngang dài 7 cm, cạnh đứng dài 3 cm.', 'A shape with 4 right angles, 7 cm across and 3 cm down.');
  FIG['as-shape-de3'] = fig(card(rect(50, 24, 300, 150, '#fef9c3', 'r') + line(50, 24, 230, 174, { color: RED, w: 4, dash: true, cls: 'cut' }), 198),
    'Tờ giấy hình chữ nhật. Đường cắt nét đứt đi từ một đỉnh tới một điểm trên cạnh dài đối diện, không tới đỉnh khác.', 'A rectangular sheet. The dashed cut goes from one corner to a point on the opposite long side, not to another corner.');

  KL.toan3Hk1Drills = [
    { id: 'hk1-tim-so-toan3', title: { vi: 'Học kì 1 · Tìm số chưa biết, gấp lên và giảm đi', en: 'Semester 1 · Missing numbers, times more and times less' },
      goal: { vi: 'Mỗi kĩ năng 3 câu: nhận biết, thông hiểu và vận dụng. Tìm xong, con nhớ thử lại.', en: 'Three questions per skill: recognise, understand and use. Check each answer after you find it.' },
      reviews: ['m3-find-unknown', 'm3-times-more-less'],
      levels: [
        { key: 'fu-addsub', title: { vi: 'Tìm số hạng, số bị trừ, số trừ', en: 'Missing numbers in adding and subtracting' }, count: 3 },
        { key: 'fu-muldiv', title: { vi: 'Tìm thừa số, số bị chia, số chia', en: 'Missing numbers in multiplying and dividing' }, count: 3 },
        { key: 'tm-scale', title: { vi: 'Gấp lên, giảm đi một số lần', en: 'Several times bigger or smaller' }, count: 3 }
      ],
      questions: [
        q('fu-addsub-de1', 'compute', 'fu-addsub', 'm3-find-unknown', 'Nhìn sơ đồ 46 + ? = 72. Số cần tìm là bao nhiêu?', 'Look at the bar: 46 + ? = 72. What is the missing number?',
          [
            o('118', '118', 'Số này lớn hơn cả tổng 72. Muốn tìm một phần, con lấy tổng trừ phần đã biết.', 'This is bigger than the whole, 72. To find a part, subtract the known part from the whole.'), // lỗi: cộng 72 + 46
            o('34', '34', 'Thử lại: 46 + 34 = 80, chưa đúng 72. Ở hàng đơn vị, 2 không trừ được 6 nên phải mượn 1 chục.', 'Check: 46 + 34 = 80, not 72. In the ones, 2 is too small to take away 6, so borrow a ten.'), // lỗi: lấy 6 − 2
            o('26', '26', 'Đúng rồi! 72 − 46 = 26. Thử lại: 46 + 26 = 72.', 'Right! 72 − 46 = 26. Check: 46 + 26 = 72.', true),
            o('36', '36', 'Thử lại: 46 + 36 = 82, thừa 1 chục. Cách này mượn 1 chục mà quên trả.', 'Check: 46 + 36 = 82, one ten too many. A ten was borrowed but not paid back.') // lỗi: quên nhớ
          ], 'Muốn tìm số hạng, lấy tổng trừ số hạng đã biết: 72 − 46 = 26.', 'To find a missing addend, subtract the known addend from the sum: 72 − 46 = 26.', FIG['fu-addsub-de1']),
        q('fu-addsub-de2', 'find-error', 'fu-addsub', 'm3-find-unknown', 'Tìm số: ? − 39 = 24. Hoa lấy 39 − 24 = 15. Hoa sai ở đâu?', 'Find the number: ? − 39 = 24. Hoa does 39 − 24 = 15. What is wrong?',
          [
            o('Hoa phải lấy 24 cộng với 39', 'Hoa should add 24 and 39', 'Đúng rồi! Số bị trừ là số lớn nhất: 24 + 39 = 63. Thử lại: 63 − 39 = 24.', 'Right! The starting number is the biggest: 24 + 39 = 63. Check: 63 − 39 = 24.', true),
            o('Hoa trừ sai, 39 − 24 bằng 16', 'Hoa subtracted wrongly: 39 − 24 is 16', 'Phép trừ 39 − 24 = 15 không sai. Con xem lại có nên trừ hay không.', '39 − 24 = 15 is correct. Look again: is subtracting the right thing to do?'), // lỗi: đổ cho tính sai
            o('Hoa phải lấy 39 chia cho 24', 'Hoa should divide 39 by 24', 'Đây là phép trừ. Phép tính ngược của trừ không phải là chia.', 'This is a subtraction. Dividing does not undo subtracting.'), // lỗi: nhầm phép ngược
            o('Hoa không sai, số đó là 15', 'Nothing is wrong, it is 15', 'Thử lại: 15 bé hơn 39 nên 15 không trừ được 39.', 'Check: 15 is smaller than 39, so you cannot take 39 from 15.') // lỗi: không thử lại
          ], 'Muốn tìm số bị trừ, lấy hiệu cộng số trừ: 24 + 39 = 63.', 'To find the starting number, add the difference and the number taken away: 24 + 39 = 63.'),
        q('fu-addsub-de3', 'real-world', 'fu-addsub', 'm3-find-unknown', 'Khay có 84 quả trứng. Bán đi một số quả thì còn 37 quả. Đã bán bao nhiêu quả?', 'A tray has 84 eggs. Some are sold and 37 are left. How many were sold?',
          [
            o('37 quả', '37 eggs', 'Số này là số trứng còn lại. Đề hỏi số trứng đã bán.', 'This is how many are left. The question asks how many were sold.'), // lỗi: chép số còn lại
            o('121 quả', '121 eggs', 'Khay chỉ có 84 quả nên không bán được nhiều hơn 84. Con thử phép trừ xem.', 'The tray only has 84 eggs, so no more than 84 can be sold. Try subtracting.'), // lỗi: cộng
            o('57 quả', '57 eggs', 'Thử lại: 84 − 57 = 27, chưa phải 37. Con nhớ trả 1 chục đã mượn.', 'Check: 84 − 57 = 27, not 37. Remember to pay back the ten you borrowed.'), // lỗi: quên nhớ
            o('47 quả', '47 eggs', 'Đúng rồi! 84 − 37 = 47. Thử lại: 84 − 47 = 37.', 'Right! 84 − 37 = 47. Check: 84 − 47 = 37.', true)
          ], 'Số đã bán là số trừ: 84 − ? = 37. Lấy số bị trừ trừ hiệu: 84 − 37 = 47 (quả).', 'The number sold is taken away: 84 − ? = 37. So 84 − 37 = 47 eggs.'),

        q('fu-muldiv-de1', 'compute', 'fu-muldiv', 'm3-find-unknown', 'Nhìn sơ đồ ? : 5 = 8. Số bị chia là bao nhiêu?', 'Look at the bar: ? ÷ 5 = 8. What number was divided?',
          [
            o('13', '13', 'Số này là 8 + 5. Trên sơ đồ có 5 phần, mỗi phần 8, nên cần gộp cả 5 phần.', 'This is 8 + 5. The bar has 5 parts of 8, so put all 5 parts together.'), // lỗi: cộng
            o('40', '40', 'Đúng rồi! 8 × 5 = 40. Thử lại: 40 : 5 = 8.', 'Right! 8 × 5 = 40. Check: 40 ÷ 5 = 8.', true),
            o('3', '3', 'Số này là 8 − 5. Số bị chia phải lớn hơn một phần, tức là lớn hơn 8.', 'This is 8 − 5. The whole must be bigger than one part, so bigger than 8.'), // lỗi: trừ
            o('35', '35', 'Thử lại: 35 : 5 = 7, chưa phải 8. Con xem lại bảng nhân 5.', 'Check: 35 ÷ 5 = 7, not 8. Look at the 5 times table again.') // lỗi: nhầm bảng nhân
          ], 'Muốn tìm số bị chia, lấy thương nhân số chia: 8 × 5 = 40.', 'To find the number that was divided, multiply: 8 × 5 = 40.', FIG['fu-muldiv-de1']),
        q('fu-muldiv-de2', 'find-error', 'fu-muldiv', 'm3-find-unknown', 'Tìm số: ? × 4 = 36. Tú lấy 36 − 4 = 32. Tú cần sửa thế nào?', 'Find the number: ? × 4 = 36. Tu does 36 − 4 = 32. How should Tu fix it?',
          [
            o('Lấy 36 chia cho 4', 'Divide 36 by 4', 'Đúng rồi! 36 : 4 = 9. Thử lại: 9 × 4 = 36.', 'Right! 36 ÷ 4 = 9. Check: 9 × 4 = 36.', true),
            o('Lấy 36 nhân với 4', 'Multiply 36 by 4', 'Nhân thì ra số lớn hơn 36. Số cần tìm phải nhỏ hơn 36 vì nhân 4 mới được 36.', 'That gives more than 36. The number must be smaller than 36, because 4 times it makes 36.'), // lỗi: nhân thêm lần nữa
            o('Lấy 36 cộng với 4', 'Add 4 to 36', 'Cộng cũng ra số lớn hơn 36. Con tìm phép tính ngược của phép nhân.', 'Adding also gives more than 36. Think of what undoes multiplying.'), // lỗi: nhầm phép ngược
            o('Không cần sửa gì', 'No fix is needed', 'Thử lại: 32 × 4 lớn hơn 36 rất nhiều, nên 32 chưa đúng.', 'Check: 32 × 4 is much bigger than 36, so 32 is not right.') // lỗi: không thử lại
          ], 'Muốn tìm thừa số, lấy tích chia thừa số đã biết: 36 : 4 = 9.', 'To find a missing factor, divide the product by the known factor: 36 ÷ 4 = 9.'),
        q('fu-muldiv-de3', 'what-if', 'fu-muldiv', 'm3-find-unknown', 'Có 30 cái kẹo, mỗi bạn 6 cái thì đủ cho 5 bạn. Nếu mỗi bạn 3 cái thì đủ cho bao nhiêu bạn?', '30 sweets are enough for 5 friends with 6 each. With 3 each, how many friends can get some?',
          [
            o('5 bạn', '5 friends', 'Mỗi bạn lấy ít hơn thì còn thừa kẹo, nên chia được cho nhiều bạn hơn.', 'Each friend takes fewer, so sweets are left over for more friends.'), // lỗi: nghĩ không đổi
            o('2 bạn', '2 friends', 'Hai bạn mới lấy hết 6 cái kẹo. Kẹo còn nhiều lắm.', 'Two friends take only 6 sweets. There are many left.'), // lỗi: bớt 3 ở số bạn
            o('8 bạn', '8 friends', 'Số này là 5 + 3. Tám bạn lấy 24 cái, vẫn còn kẹo.', 'This is 5 + 3. Eight friends take 24 sweets, and some are still left.'), // lỗi: thêm 3 ở số bạn
            o('10 bạn', '10 friends', 'Đúng rồi! 30 : 3 = 10. Thử lại: 10 × 3 = 30.', 'Right! 30 ÷ 3 = 10. Check: 10 × 3 = 30.', true)
          ], 'Số bạn là số chia: 30 : ? = 3 nên ? = 30 : 3 = 10.', 'The number of friends is what we divide by: 30 ÷ ? = 3, so ? = 30 ÷ 3 = 10.'),

        q('tm-scale-de1', 'compute', 'tm-scale', 'm3-times-more-less', 'Dây xanh dài 9 cm. Dây vàng dài gấp 4 lần dây xanh. Hỏi dây vàng dài bao nhiêu xăng-ti-mét?', 'The blue string is 9 cm. The yellow string is 4 times as long. How long is the yellow string?',
          [
            o('13 cm', '13 cm', 'Số này là 9 + 4, tức là dài thêm 4 cm. “Gấp 4 lần” thì có 4 đoạn bằng nhau.', 'This is 9 + 4, only 4 cm longer. “4 times as long” means 4 equal pieces.'), // lỗi: cộng
            o('36 cm', '36 cm', 'Đúng rồi! 4 đoạn, mỗi đoạn 9 cm: 9 × 4 = 36.', 'Right! 4 pieces of 9 cm: 9 × 4 = 36.', true),
            o('5 cm', '5 cm', 'Số này là 9 − 4. Dây vàng dài hơn dây xanh nên phải hơn 9 cm.', 'This is 9 − 4. The yellow string is longer, so it must be more than 9 cm.'), // lỗi: trừ
            o('27 cm', '27 cm', 'Số này mới là 3 đoạn 9 cm. Con đếm lại số đoạn trên hình.', 'This is only 3 pieces of 9 cm. Count the pieces in the picture again.') // lỗi: thiếu một đoạn
          ], 'Gấp 4 lần thì nhân với 4: 9 × 4 = 36 (cm).', '4 times as long means multiply by 4: 9 × 4 = 36 cm.', FIG['tm-scale-de1']),
        q('tm-scale-de2', 'find-error', 'tm-scale', 'm3-times-more-less', 'Bi vẽ 7 ngôi sao, chị vẽ gấp 3 lần. Bi nói: “Chị vẽ 10 ngôi sao.” Bi sai ở đâu?', 'Bi draws 7 stars. His sister draws 3 times as many. Bi says, “She draws 10.” What is wrong?',
          [
            o('Bi cộng sai, 7 + 3 bằng 11', 'Bi added wrongly: 7 + 3 is 11', '7 + 3 = 10 không sai. Con xem chữ “lần” đi với phép tính nào.', '7 + 3 = 10 is correct. Which operation goes with the word “times”?'), // lỗi: đổ cho tính sai
            o('Bi phải lấy 7 trừ đi 3', 'Bi should take 3 away from 7', 'Trừ thì chị vẽ ít hơn Bi. “Gấp 3 lần” phải nhiều hơn.', 'Then she would draw fewer than Bi. “3 times as many” is more.'), // lỗi: nhầm với bớt
            o('Bi cộng 3, đúng ra phải nhân 3', 'Bi added 3 but should multiply', 'Đúng rồi! Gấp 3 lần là 7 × 3 = 21. Còn 7 + 3 là thêm 3.', 'Right! 3 times as many is 7 × 3 = 21. But 7 + 3 is just 3 more.', true),
            o('Bi không sai, chị vẽ đúng 10 ngôi sao', 'Bi is right, she draws 10 stars', '10 chỉ hơn 7 có 3 ngôi sao. “Gấp 3 lần” là vẽ 3 nhóm, mỗi nhóm 7.', '10 is only 3 more than 7. “3 times as many” means 3 groups of 7.') // lỗi: coi gấp và thêm là một
          ], '“Gấp 3 lần” là nhân 3, “thêm 3” là cộng 3. Chị vẽ 7 × 3 = 21 ngôi sao.', '“3 times as many” means × 3; “3 more” means + 3. She draws 7 × 3 = 21 stars.', FIG['tm-scale-de2']),
        q('tm-scale-de3', 'real-world', 'tm-scale', 'm3-times-more-less', 'Giả sử đi bộ đến trường mất 24 phút. Đi xe đạp thì thời gian giảm đi 3 lần. Đi xe đạp mất bao nhiêu phút?', 'Suppose walking to school takes 24 minutes. By bike the time is 3 times shorter. How long is it by bike?',
          [
            o('8 phút', '8 minutes', 'Đúng rồi! Giảm đi 3 lần thì chia cho 3: 24 : 3 = 8.', 'Right! 3 times less means divide by 3: 24 ÷ 3 = 8.', true),
            o('21 phút', '21 minutes', 'Số này là 24 bớt đi 3 phút. Đề nói giảm đi 3 “lần”.', 'This is 24 with 3 minutes taken off. The question says 3 “times” less.'), // lỗi: trừ 3
            o('27 phút', '27 minutes', 'Số này nhiều hơn 24 phút. Đi xe đạp nhanh hơn thì phải mất ít thời gian hơn.', 'This is more than 24 minutes. A bike is faster, so it must take less time.'), // lỗi: cộng 3
            o('72 phút', '72 minutes', 'Số này là 24 × 3, tức là gấp lên 3 lần. Ở đây thời gian giảm đi.', 'This is 24 × 3, which is 3 times more. Here the time gets shorter.') // lỗi: nhân
          ], 'Giảm đi 3 lần thì chia cho 3: 24 : 3 = 8 (phút).', '3 times less means divide by 3: 24 ÷ 3 = 8 minutes.')
      ] },

    { id: 'hk1-hai-buoc-toan3', title: { vi: 'Học kì 1 · Gấp mấy lần, bài toán hai bước', en: 'Semester 1 · How many times as many, two-step problems' },
      goal: { vi: 'Mỗi kĩ năng 3 câu. Con đọc kĩ câu hỏi, tìm bước trung gian rồi mới tính.', en: 'Three questions per skill. Read the question, find the middle step, then work it out.' },
      reviews: ['m3-times-more-less', 'm3-two-step'],
      levels: [
        { key: 'tm-ratio', title: { vi: 'Số lớn gấp mấy lần số bé', en: 'How many times as big' }, count: 3 },
        { key: 'ts-plan', title: { vi: 'Tìm bước trung gian', en: 'Finding the middle step' }, count: 3 },
        { key: 'ts-solve', title: { vi: 'Giải bài toán hai bước', en: 'Solving two-step problems' }, count: 3 }
      ],
      questions: [
        q('tm-ratio-de1', 'compute', 'tm-ratio', 'm3-times-more-less', 'Con sâu dài 4 cm, con rắn dài 28 cm. Con rắn dài gấp bao nhiêu lần con sâu?', 'A caterpillar is 4 cm long and a snake is 28 cm long. How many times as long is the snake?',
          [
            o('24 lần', '24 times', 'Số này là 28 − 4, cho biết rắn dài hơn bao nhiêu xăng-ti-mét. Đề hỏi gấp bao nhiêu “lần”.', 'This is 28 − 4, how many cm longer the snake is. The question asks how many “times”.'), // lỗi: trừ
            o('32 lần', '32 times', 'Số này là tổng độ dài hai con vật. Con tìm xem 28 gồm bao nhiêu lần 4.', 'This is both lengths added. Find how many 4s are in 28.'), // lỗi: cộng
            o('6 lần', '6 times', 'Thử lại: 4 × 6 = 24, chưa tới 28.', 'Check: 4 × 6 = 24, which is not yet 28.'), // lỗi: nhầm bảng chia
            o('7 lần', '7 times', 'Đúng rồi! 28 : 4 = 7. Thử lại: 4 × 7 = 28.', 'Right! 28 ÷ 4 = 7. Check: 4 × 7 = 28.', true)
          ], 'Muốn biết số lớn gấp mấy lần số bé, lấy số lớn chia số bé: 28 : 4 = 7 (lần).', 'To see how many times as big, divide the big number by the small one: 28 ÷ 4 = 7.', FIG['tm-ratio-de1']),
        q('tm-ratio-de2', 'what-if', 'tm-ratio', 'm3-times-more-less', 'Năm nay anh 12 tuổi, em 4 tuổi. Sau 4 năm nữa, tuổi anh gấp bao nhiêu lần tuổi em?', 'This year I am 12 and my brother is 4. In 4 years, how many times his age will I be?',
          [
            o('3 lần', '3 times', 'Đó là năm nay: 12 : 4. Sau 4 năm, cả hai anh em đều thêm tuổi.', 'That is this year: 12 ÷ 4. In 4 years, both of us are older.'), // lỗi: tưởng không đổi
            o('2 lần', '2 times', 'Đúng rồi! Khi đó anh 16 tuổi, em 8 tuổi: 16 : 8 = 2.', 'Right! Then I am 16 and he is 8: 16 ÷ 8 = 2.', true),
            o('4 lần', '4 times', 'Cách này chỉ cộng tuổi cho anh. Em cũng lớn thêm 4 tuổi.', 'This adds 4 years only to me. My brother also gets 4 years older.'), // lỗi: 16 : 4
            o('8 lần', '8 times', 'Số này cho biết anh hơn em bao nhiêu tuổi, chưa phải gấp bao nhiêu lần.', 'This is how many years older I am, not how many times his age.') // lỗi: lấy hiệu
          ], 'Sau 4 năm, anh 12 + 4 = 16 tuổi, em 4 + 4 = 8 tuổi. 16 : 8 = 2 (lần).', 'In 4 years: 12 + 4 = 16 and 4 + 4 = 8. Then 16 ÷ 8 = 2 times.'),
        q('tm-ratio-de3', 'real-world', 'tm-ratio', 'm3-times-more-less', 'Hôm đầu Lan nhảy dây được 6 cái. Tháng sau Lan nhảy được 54 cái, gấp bao nhiêu lần hôm đầu?', 'On day one Lan does 6 skips. A month later she does 54. How many times as many is that?',
          [
            o('9 lần', '9 times', 'Đúng rồi! 54 : 6 = 9. Thử lại: 6 × 9 = 54.', 'Right! 54 ÷ 6 = 9. Check: 6 × 9 = 54.', true),
            o('48 lần', '48 times', 'Số này là 54 − 6, tức là nhiều hơn 48 cái. Hỏi “gấp bao nhiêu lần” thì phải chia.', 'This is 54 − 6, so 48 more skips. For “how many times”, divide.'), // lỗi: trừ
            o('8 lần', '8 times', 'Thử lại: 6 × 8 = 48, chưa tới 54.', 'Check: 6 × 8 = 48, which is not yet 54.'), // lỗi: nhầm bảng chia
            o('60 lần', '60 times', 'Số này là số cái nhảy của cả hai hôm cộng lại. Con so sánh chứ không gộp.', 'This is both days added. Compare them; do not put them together.') // lỗi: cộng
          ], 'Lấy số lớn chia số bé: 54 : 6 = 9 (lần).', 'Divide the big number by the small one: 54 ÷ 6 = 9 times.'),

        q('ts-plan-de1', 'explain', 'ts-plan', 'm3-two-step', 'Mẹ mua 3 hộp bánh, mỗi hộp 8 cái. Cả nhà ăn 5 cái. Muốn biết còn bao nhiêu cái, con tìm gì trước?', 'Mum buys 3 boxes with 8 cakes each. The family eats 5. To find how many are left, what comes first?',
          [
            o('Số bánh mẹ mua', 'The number of cakes bought', 'Đúng rồi! Bước 1: 8 × 3 = 24 cái. Bước 2: 24 − 5 = 19 cái.', 'Right! Step 1: 8 × 3 = 24 cakes. Step 2: 24 − 5 = 19 cakes.', true),
            o('Số bánh còn lại', 'The number of cakes left', 'Đây là câu hỏi cuối cùng. Chưa biết lúc đầu có bao nhiêu cái thì chưa trừ được.', 'This is the final question. You cannot subtract before you know how many there were.'), // lỗi: nhảy thẳng tới câu hỏi
            o('Số bánh trong mỗi hộp', 'The cakes in each box', 'Đề đã cho số này rồi: mỗi hộp 8 cái. Con tìm một số đề chưa cho.', 'This is already given: 8 in each box. Look for a number that is not given.'), // lỗi: tìm điều đã cho
            o('Số bánh đã ăn', 'The number of cakes eaten', 'Đề đã cho số này rồi: ăn 5 cái. Con tìm một số đề chưa cho.', 'This is already given: 5 eaten. Look for a number that is not given.') // lỗi: tìm điều đã cho
          ], 'Phải biết có tất cả bao nhiêu bánh (8 × 3 = 24) rồi mới trừ số đã ăn (24 − 5 = 19).', 'First find all the cakes (8 × 3 = 24), then take away the ones eaten (24 − 5 = 19).', FIG['ts-plan-de1']),
        q('ts-plan-de2', 'find-error', 'ts-plan', 'm3-two-step', 'Có 32 quyển vở, tặng 6 bạn, mỗi bạn 4 quyển. Tìm số vở còn lại, Sơn lấy 32 − 4 = 28. Sơn sai ở đâu?', 'There are 32 notebooks. 6 friends get 4 each. To find how many are left, Son does 32 − 4 = 28. What is wrong?',
          [
            o('Sơn trừ sai, 32 − 4 bằng 27', 'Son subtracted wrongly: 32 − 4 is 27', '32 − 4 = 28 là đúng. Con xem 4 quyển mới là vở của bao nhiêu bạn.', '32 − 4 = 28 is correct. How many friends do those 4 notebooks cover?'), // lỗi: đổ cho tính sai
            o('Sơn phải lấy 32 cộng với 4', 'Son should add 4 to 32', 'Vở đem tặng thì phải bớt đi, không thêm vào.', 'Notebooks given away make the number smaller, not bigger.'), // lỗi: chọn sai phép
            o('Sơn mới trừ vở của 1 bạn', 'Son only took away for 1 friend', 'Đúng rồi! Bước 1: 4 × 6 = 24 quyển tặng 6 bạn. Bước 2: 32 − 24 = 8 quyển.', 'Right! Step 1: 4 × 6 = 24 notebooks for 6 friends. Step 2: 32 − 24 = 8.', true),
            o('Sơn phải lấy 32 trừ đi 6', 'Son should take 6 away from 32', '6 là số bạn, không phải số vở. Không lấy số vở trừ số bạn được.', '6 is the number of friends, not notebooks. You cannot take friends away from notebooks.') // lỗi: trừ số bạn
          ], 'Bước trung gian là số vở tặng cả 6 bạn: 4 × 6 = 24. Còn lại 32 − 24 = 8 (quyển).', 'The middle step is the notebooks for all 6 friends: 4 × 6 = 24. Left: 32 − 24 = 8.'),
        q('ts-plan-de3', 'explain', 'ts-plan', 'm3-two-step', 'Thùng to có 35 lít nước, thùng nhỏ có ít hơn. Muốn tính cả hai thùng, con cần biết thêm gì?', 'A big barrel has 35 litres. A small one has less. What else do you need to find the total?',
          [
            o('Thùng to có bao nhiêu lít nước', 'How many litres the big one has', 'Đề đã cho rồi: thùng to có 35 lít. Con xem số nào còn thiếu.', 'This is given: 35 litres. Which number is still missing?'), // lỗi: hỏi điều đã cho
            o('Thùng nhỏ ít hơn bao nhiêu lít', 'How many litres less the small one has', 'Đúng rồi! Có số đó mới tìm được thùng nhỏ, rồi mới cộng hai thùng.', 'Right! With it you can find the small barrel, then add the two.', true),
            o('Không cần gì, chỉ lấy 35 + 35', 'Nothing, just do 35 + 35', 'Làm vậy là coi hai thùng bằng nhau. Đề nói thùng nhỏ có ít hơn.', 'That treats the barrels as equal. The small one has less.'), // lỗi: coi hai thùng bằng nhau
            o('Không cần gì, 35 lít là cả hai thùng', 'Nothing, 35 litres is both barrels', '35 lít mới là nước ở thùng to, còn thiếu nước ở thùng nhỏ.', '35 litres is only the big barrel. The small barrel is not counted yet.') // lỗi: lấy một thùng làm tổng
          ], 'Phải tìm số lít ở thùng nhỏ trước. Đề chưa cho biết ít hơn bao nhiêu nên chưa tính được.', 'You need the small barrel first. The problem does not say how much less, so you cannot work it out yet.', FIG['ts-plan-de3']),

        q('ts-solve-de1', 'compute', 'ts-solve', 'm3-two-step', 'Hàng trên có 6 chậu hoa, hàng dưới gấp 4 lần hàng trên. Cả hai hàng có bao nhiêu chậu?', 'The top row has 6 flowerpots. The bottom row has 4 times as many. How many are there in all?',
          [
            o('24 chậu', '24 pots', 'Số này mới là hàng dưới. Con làm thêm bước 2 để có cả hai hàng.', 'This is only the bottom row. Do step 2 to get both rows.'), // lỗi: dừng ở bước 1
            o('16 chậu', '16 pots', 'Cách này lấy 6 + 4 cho hàng dưới. “Gấp 4 lần” thì phải nhân.', 'This uses 6 + 4 for the bottom row. “4 times as many” means multiply.'), // lỗi: gấp thành thêm
            o('10 chậu', '10 pots', 'Số này chỉ là 6 + 4. Con tìm hàng dưới trước, rồi mới cộng hai hàng.', 'This is just 6 + 4. Find the bottom row first, then add the two rows.'), // lỗi: cộng hai số trong đề
            o('30 chậu', '30 pots', 'Đúng rồi! Hàng dưới 6 × 4 = 24 chậu. Cả hai hàng 6 + 24 = 30 chậu.', 'Right! Bottom row: 6 × 4 = 24. Both rows: 6 + 24 = 30.', true)
          ], 'Bước 1: 6 × 4 = 24 (chậu ở hàng dưới). Bước 2: 6 + 24 = 30 (chậu).', 'Step 1: 6 × 4 = 24 pots in the bottom row. Step 2: 6 + 24 = 30 pots.', FIG['ts-solve-de1']),
        q('ts-solve-de2', 'find-error', 'ts-solve', 'm3-two-step', 'Có 42 quả cam, bán 12 quả, còn lại xếp đều vào 6 túi. Nga viết: 42 − 12 = 30, rồi 42 : 6 = 7. Nga sai ở đâu?', 'There are 42 oranges. 12 are sold and the rest go equally into 6 bags. Nga writes 42 − 12 = 30, then 42 ÷ 6 = 7. What is wrong?',
          [
            o('Bước 1 phải lấy 42 + 12', 'Step 1 should be 42 + 12', 'Bán đi thì số cam ít hơn, nên bước 1 trừ là đúng.', 'Selling makes fewer oranges, so subtracting in step 1 is right.'), // lỗi: sai phép bước 1
            o('Bước 2 phải lấy 30 : 6', 'Step 2 should be 30 ÷ 6', 'Đúng rồi! Chỉ xếp 30 quả còn lại: 30 : 6 = 5 quả mỗi túi.', 'Right! Only the 30 left are packed: 30 ÷ 6 = 5 in each bag.', true),
            o('Bước 2 phải lấy 30 × 6', 'Step 2 should be 30 × 6', 'Xếp đều vào các túi thì phải chia, không nhân.', 'Sharing equally into bags means divide, not multiply.'), // lỗi: sai phép bước 2
            o('Nga không sai bước nào', 'Neither step is wrong', 'Nếu mỗi túi 7 quả thì 6 túi có 42 quả. Nhưng đã bán 12 quả rồi.', 'With 7 in each bag, 6 bags hold 42 oranges. But 12 were already sold.') // lỗi: không thấy bước 2 bỏ quên bước 1
          ], 'Bước 2 phải dùng kết quả của bước 1: 42 − 12 = 30, rồi 30 : 6 = 5 (quả).', 'Step 2 must use the result of step 1: 42 − 12 = 30, then 30 ÷ 6 = 5 oranges.'),
        q('ts-solve-de3', 'real-world', 'ts-solve', 'm3-two-step', 'Lớp đi vườn thú có 5 nhóm, mỗi nhóm 7 bạn, và thêm 3 cô giáo. Cần mua tất cả bao nhiêu vé?', 'A class visits the zoo: 5 groups of 7 children, plus 3 teachers. How many tickets are needed in all?',
          [
            o('35 vé', '35 tickets', 'Số này mới đủ cho các bạn. Các cô giáo cũng cần vé.', 'This is only enough for the children. The teachers need tickets too.'), // lỗi: dừng ở bước 1
            o('15 vé', '15 tickets', 'Cách này cộng cả ba số. Mỗi nhóm có 7 bạn, nên 5 nhóm thì phải nhân.', 'This adds all three numbers. Each group has 7 children, so multiply for 5 groups.'), // lỗi: 5 + 7 + 3
            o('38 vé', '38 tickets', 'Đúng rồi! Có 7 × 5 = 35 bạn, thêm 3 cô là 35 + 3 = 38 người.', 'Right! There are 7 × 5 = 35 children, and 35 + 3 = 38 people.', true),
            o('50 vé', '50 tickets', 'Cách này thêm 3 cô vào mỗi nhóm. Cả lớp chỉ có 3 cô thôi.', 'This adds 3 teachers to every group. There are only 3 teachers in all.') // lỗi: (7 + 3) × 5
          ], 'Bước 1: 7 × 5 = 35 (bạn). Bước 2: 35 + 3 = 38 (vé).', 'Step 1: 7 × 5 = 35 children. Step 2: 35 + 3 = 38 tickets.')
      ] },

    { id: 'hk1-hinh-toan3', title: { vi: 'Học kì 1 · Trung điểm, góc vuông và hình phẳng', en: 'Semester 1 · Midpoints, right angles and flat shapes' },
      goal: { vi: 'Câu nào cũng có hình. Con nhìn kĩ hình rồi mới chọn.', en: 'Every question has a picture. Look closely before you choose.' },
      reviews: ['m3-midpoint', 'm3-angles-shapes'],
      levels: [
        { key: 'mp-between', title: { vi: 'Điểm ở giữa hai điểm', en: 'A point between two points' }, count: 3 },
        { key: 'mp-mid', title: { vi: 'Trung điểm của đoạn thẳng', en: 'The midpoint of a segment' }, count: 3 },
        { key: 'as-angle', title: { vi: 'Góc vuông, góc không vuông', en: 'Right angles and other angles' }, count: 3 },
        { key: 'as-shape', title: { vi: 'Tam giác, tứ giác, hình chữ nhật, hình vuông', en: 'Triangles, quadrilaterals, rectangles, squares' }, count: 3 }
      ],
      questions: [
        q('mp-between-de1', 'explain', 'mp-between', 'm3-midpoint', 'Nhìn hình. Điểm nào ở giữa hai điểm M và N?', 'Look at the picture. Which point is between M and N?',
          [
            o('Điểm P', 'Point P', 'Đúng rồi! M, P, N thẳng hàng và P nằm giữa. Điểm ở giữa không cần cách đều.', 'Right! M, P, N are in a line and P is between. It does not have to be halfway.', true),
            o('Điểm Q', 'Point Q', 'Điểm Q thẳng hàng với M và N, nhưng nằm ở phía ngoài điểm N.', 'Q is in line with M and N, but it is outside, past N.'), // lỗi: chỉ xét thẳng hàng
            o('Điểm R', 'Point R', 'Điểm R nằm lệch phía trên, không thẳng hàng với M và N.', 'R is above the line, so it is not in line with M and N.'), // lỗi: quên điều kiện thẳng hàng
            o('Điểm S', 'Point S', 'Điểm S nằm lệch phía dưới, không thẳng hàng với M và N.', 'S is below the line, so it is not in line with M and N.') // lỗi: quên điều kiện thẳng hàng
          ], 'Điểm ở giữa phải thẳng hàng với hai điểm kia và nằm giữa chúng. Chỉ có điểm P đúng.', 'A point between two others must be in line with them and lie between them. Only P does.', FIG['mp-between-de1']),
        q('mp-between-de2', 'find-error', 'mp-between', 'm3-midpoint', 'Nhìn hình, Bo nói: “C, D, E thẳng hàng nên E ở giữa C và D.” Bo sai ở đâu?', 'Bo looks and says, “C, D, E are in a line, so E is between C and D.” What is wrong?',
          [
            o('Ba điểm này không thẳng hàng', 'The three points are not in a line', 'Cả ba điểm cùng nằm trên một đường thẳng, nên câu này của Bo đúng.', 'All three points are on one straight line, so Bo is right about that.'), // lỗi: bác phần đúng
            o('Phải đo xem CE có bằng ED không', 'Bo must check if CE equals ED', 'Đo hai đoạn bằng nhau là để tìm trung điểm. Con xem thứ tự ba điểm trước đã.', 'Equal lengths are for a midpoint. First look at the order of the three points.'), // lỗi: nhầm ở giữa với trung điểm
            o('Bo nói đúng, thẳng hàng là đủ', 'Bo is right, being in a line is enough', 'Thẳng hàng rồi vẫn còn phải xem điểm nào nằm giữa hai điểm kia.', 'Even in a line, you must check which point lies between the other two.'), // lỗi: thiếu điều kiện nằm giữa
            o('E nằm ở một đầu, D mới ở giữa', 'E is at one end; D is between', 'Đúng rồi! Thứ tự là C, D, E nên D ở giữa C và E.', 'Right! The order is C, D, E, so D is between C and E.', true)
          ], 'Ba điểm thẳng hàng theo thứ tự C, D, E thì chỉ D ở giữa hai điểm kia.', 'With the points in the order C, D, E, only D is between the other two.', FIG['mp-between-de2']),
        q('mp-between-de3', 'real-world', 'mp-between', 'm3-midpoint', 'Muốn cờ vàng ở giữa cờ đỏ và cờ xanh thì làm thế nào?', 'How can the yellow flag be put between the red flag and the blue flag?',
          [
            o('Để nguyên vì cờ vàng cách đều hai cờ', 'Leave it: it is equally far from both', 'Cách đều nhưng cờ vàng vẫn lệch khỏi dây, nên ba cờ chưa thẳng hàng.', 'It is equally far, but it is off the rope, so the three flags are not in a line.'), // lỗi: cách đều là đủ
            o('Dời cờ vàng vào đứng trên dây', 'Move the yellow flag onto the rope', 'Đúng rồi! Cờ vàng đứng trên dây thì ba cờ thẳng hàng và cờ vàng ở giữa.', 'Right! On the rope, the three flags are in a line and yellow is between.', true),
            o('Dời cờ vàng ra sau cờ xanh', 'Move the yellow flag past the blue flag', 'Ra sau cờ xanh thì cờ vàng ở phía ngoài. Khi đó cờ vàng không ở giữa.', 'Past the blue flag, yellow is outside, so it is not between.'), // lỗi: chỉ cần thẳng hàng
            o('Dời cờ vàng ra xa sợi dây hơn', 'Move the yellow flag farther from the rope', 'Càng ra xa dây thì ba cờ càng không thẳng hàng.', 'Farther from the rope, the flags are still not in a line.') // lỗi: không để ý thẳng hàng
          ], 'Điểm ở giữa phải nằm trên đoạn thẳng nối hai điểm kia. Sợi dây chính là đoạn thẳng đó.', 'A point between two others lies on the segment joining them. The rope is that segment.', FIG['mp-between-de3']),

        q('mp-mid-de1', 'explain', 'mp-mid', 'm3-midpoint', 'Đếm ô vuông. Ở hình nào M là trung điểm của đoạn thẳng EF?', 'Count the squares. In which picture is M the midpoint of segment EF?',
          [
            o('Hình A', 'Picture A', 'M nằm giữa E và F, nhưng hai bên không bằng nhau. Con đếm lại số ô mỗi bên.', 'M is between E and F, but the two sides are not equal. Count the squares on each side.'), // lỗi: ở giữa là trung điểm
            o('Hình B', 'Picture B', 'M cách đều hai bên nhưng nằm lệch lên trên, không ở trên đoạn EF.', 'M is equally far from both ends, but it is above, not on segment EF.'), // lỗi: quên thẳng hàng
            o('Hình C', 'Picture C', 'Đúng rồi! M nằm trên đoạn EF và mỗi bên dài 3 ô.', 'Right! M is on EF and each side is 3 squares long.', true),
            o('Hình D', 'Picture D', 'M nằm ngoài đoạn EF. Trung điểm phải nằm giữa E và F.', 'M is outside segment EF. A midpoint must lie between E and F.') // lỗi: thấy EF = FM
          ], 'Trung điểm phải ở giữa E và F, và cách đều hai đầu. Chỉ hình C có đủ cả hai điều.', 'A midpoint lies between E and F and is equally far from both. Only picture C has both.', FIG['mp-mid-de1']),
        q('mp-mid-de2', 'find-error', 'mp-mid', 'm3-midpoint', 'GH dài 22 cm. I nằm trên GH, cách G 10 cm. Mai nói I là trung điểm của GH. Mai sai ở đâu?', 'GH is 22 cm. I is on GH, 10 cm from G. Mai says I is the midpoint of GH. What is wrong?',
          [
            o('IH dài 12 cm, không bằng GI', 'IH is 12 cm, not equal to GI', 'Đúng rồi! 22 − 10 = 12. Hai đoạn 10 cm và 12 cm không bằng nhau.', 'Right! 22 − 10 = 12. The two parts, 10 cm and 12 cm, are not equal.', true),
            o('I không thẳng hàng với G và H', 'I is not in line with G and H', 'Đề nói I nằm trên đoạn GH, nên ba điểm thẳng hàng rồi.', 'I is on segment GH, so the three points are in a line.'), // lỗi: chọn sai điều kiện
            o('Trung điểm phải cách G 22 cm', 'The midpoint must be 22 cm from G', 'Cách G 22 cm thì tới tận đầu H. Trung điểm phải ở giữa.', '22 cm from G is the end point H. The midpoint must be in the middle.'), // lỗi: lấy cả đoạn
            o('Mai không sai vì I ở giữa G và H', 'Nothing, because I is between G and H', 'Ở giữa thôi chưa đủ. Con tính xem đoạn IH dài bao nhiêu.', 'Being between is not enough. Work out how long IH is.') // lỗi: ở giữa là trung điểm
          ], 'IH = 22 − 10 = 12 cm, khác GI = 10 cm. Trung điểm phải cách mỗi đầu 22 : 2 = 11 cm.', 'IH = 22 − 10 = 12 cm, but GI = 10 cm. The midpoint is 22 ÷ 2 = 11 cm from each end.', FIG['mp-mid-de2']),
        q('mp-mid-de3', 'real-world', 'mp-mid', 'm3-midpoint', 'Cọc N ở đúng trung điểm hàng rào KL. Đoạn KN dài 12 m. Cả hàng rào dài bao nhiêu mét?', 'Post N is at the midpoint of fence KL. KN is 12 m. How long is the whole fence?',
          [
            o('6 m', '6 m', 'Số này là một nửa của KN. Cả hàng rào phải dài hơn KN.', 'This is half of KN. The whole fence must be longer than KN.'), // lỗi: chia đôi
            o('12 m', '12 m', 'Số này mới là một bên, từ K đến N. Còn bên từ N đến L nữa.', 'This is only one side, K to N. There is also N to L.'), // lỗi: quên nửa kia
            o('14 m', '14 m', 'Số này là 12 + 2. Hàng rào có 2 đoạn bằng nhau, không phải thêm 2 m.', 'This is 12 + 2. The fence has 2 equal parts, not 2 m more.'), // lỗi: cộng 2
            o('24 m', '24 m', 'Đúng rồi! NL cũng dài 12 m, nên cả hàng rào dài 12 × 2 = 24 m.', 'Right! NL is also 12 m, so the fence is 12 × 2 = 24 m.', true)
          ], 'Trung điểm chia hàng rào thành 2 đoạn bằng nhau: 12 × 2 = 24 (m).', 'The midpoint splits the fence into 2 equal parts: 12 × 2 = 24 m.', FIG['mp-mid-de3']),

        q('as-angle-de1', 'explain', 'as-angle', 'm3-angles-shapes', 'Góc nào là góc vuông? Con có thể áp ê ke lên hình để thử.', 'Which angle is a right angle? You can hold a set square against the picture.',
          [
            o('Góc A', 'Angle A', 'Góc này hẹp hơn góc vuông của ê ke. Một cạnh nằm ngang chưa nói được gì.', 'This is narrower than the right angle of a set square. One level side does not prove anything.'), // lỗi: có cạnh nằm ngang
            o('Góc B', 'Angle B', 'Góc này mở rộng hơn góc vuông của ê ke.', 'This opens wider than the right angle of a set square.'), // lỗi: nhầm góc rộng
            o('Góc C', 'Angle C', 'Góc này gần giống góc vuông nhưng vẫn hẹp hơn. Con áp ê ke để thấy rõ.', 'This is close to a right angle but still narrower. A set square shows it clearly.'), // lỗi: đoán bằng mắt
            o('Góc D', 'Angle D', 'Đúng rồi! Góc này vẽ nghiêng nhưng hai cạnh khớp với góc vuông của ê ke.', 'Right! It is tilted, but both sides match the right angle of a set square.', true)
          ], 'Góc vuông vẽ nghiêng vẫn là góc vuông. Muốn chắc chắn thì dùng ê ke.', 'A tilted right angle is still a right angle. Use a set square to be sure.', FIG['as-angle-de1']),
        q('as-angle-de2', 'explain', 'as-angle', 'm3-angles-shapes', 'Đỉnh và một cạnh của góc đã trùng ê ke như hình. Góc này thế nào so với góc vuông?', 'The vertex and one side of the angle match the set square. How does this angle compare with a right angle?',
          [
            o('Bé hơn góc vuông', 'Smaller than a right angle', 'Muốn bé hơn thì cạnh còn lại phải nằm bên trong góc vuông của ê ke.', 'For that, the other side would lie inside the right angle of the set square.'), // lỗi: nhìn ngược
            o('Bằng góc vuông', 'Equal to a right angle', 'Muốn bằng thì cạnh còn lại phải trùng với cạnh ê ke. Ở đây hai cạnh lệch nhau.', 'For that, the other side would lie along the set square. Here they do not match.'), // lỗi: chỉ xét một cạnh
            o('Lớn hơn góc vuông', 'Bigger than a right angle', 'Đúng rồi! Cạnh còn lại nằm ngoài ê ke, nên góc mở rộng hơn góc vuông.', 'Right! The other side is outside the set square, so the angle opens wider.', true),
            o('Không so được vì cạnh góc dài hơn ê ke', 'Cannot compare: its sides are longer', 'Cạnh dài hay ngắn không làm góc lớn lên hay bé đi. Con nhìn độ mở của góc.', 'Long or short sides do not change an angle. Look at how wide it opens.') // lỗi: nhầm độ dài cạnh với độ lớn góc
          ], 'Khi đỉnh và một cạnh đã trùng, con nhìn cạnh còn lại. Cạnh đó nằm ngoài ê ke thì góc lớn hơn góc vuông.', 'When the vertex and one side match, look at the other side. If it is outside the set square, the angle is bigger than a right angle.', FIG['as-angle-de2']),
        q('as-angle-de3', 'real-world', 'as-angle', 'm3-angles-shapes', 'Ở đồng hồ nào, kim dài và kim ngắn tạo thành góc vuông?', 'On which clock do the long and short hands make a right angle?',
          [
            o('Đồng hồ A', 'Clock A', 'Hai kim ở đây hẹp hơn góc vuông.', 'The hands here open less than a right angle.'), // lỗi: nhầm góc hẹp
            o('Đồng hồ B', 'Clock B', 'Hai kim ở đây mở rộng hơn góc vuông.', 'The hands here open more than a right angle.'), // lỗi: nhầm góc rộng
            o('Đồng hồ C', 'Clock C', 'Đúng rồi! Lúc 9 giờ, kim dài chỉ thẳng lên, kim ngắn chỉ ngang.', 'Right! At 9 o’clock, the long hand points straight up and the short hand points sideways.', true),
            o('Đồng hồ D', 'Clock D', 'Hai kim ở đây nằm trên cùng một đường thẳng, rộng hơn góc vuông nhiều.', 'The hands here make one straight line, much wider than a right angle.') // lỗi: nhầm đường thẳng với góc vuông
          ], 'Kim dài chỉ 12, kim ngắn chỉ 9 thì hai kim tạo thành góc vuông.', 'With the long hand on 12 and the short hand on 9, the hands make a right angle.', FIG['as-angle-de3']),

        q('as-shape-de1', 'explain', 'as-shape', 'm3-angles-shapes', 'Hình nào là hình tứ giác?', 'Which shape is a quadrilateral?',
          [
            o('Hình A', 'Shape A', 'Con đếm lại số cạnh. Hình này chỉ có 3 cạnh nên là hình tam giác.', 'Count the sides again. This has only 3 sides, so it is a triangle.'), // lỗi: nhầm tam giác
            o('Hình B', 'Shape B', 'Con đếm lại số đỉnh. Hình này có 5 đỉnh, thừa một đỉnh.', 'Count the corners again. This has 5 corners, one too many.'), // lỗi: đếm sai
            o('Hình C', 'Shape C', 'Đúng rồi! Hình này có 4 đỉnh và 4 cạnh thẳng. Tứ giác không cần có góc vuông.', 'Right! It has 4 corners and 4 straight sides. It does not need right angles.', true),
            o('Hình D', 'Shape D', 'Hình này có một nét cong. Các cạnh của tứ giác đều phải thẳng.', 'This has a curved edge. All sides of a quadrilateral must be straight.') // lỗi: quên cạnh phải thẳng
          ], 'Hình tứ giác có 4 đỉnh và 4 cạnh thẳng, nên hình C là hình tứ giác.', 'A quadrilateral has 4 corners and 4 straight sides, so it is shape C.', FIG['as-shape-de1']),
        q('as-shape-de2', 'find-error', 'as-shape', 'm3-angles-shapes', 'Kiên nói: “Hình này có 4 góc vuông nên là hình vuông.” Kiên sai ở đâu?', 'Kien says, “This has 4 right angles, so it is a square.” What is wrong?',
          [
            o('Hình này không có góc vuông nào', 'It has no right angles', 'Hình này có đủ 4 góc vuông. Con xem thêm độ dài các cạnh.', 'It does have 4 right angles. Look at the side lengths too.'), // lỗi: bác phần đúng
            o('Bốn cạnh của hình không bằng nhau', 'The four sides are not equal', 'Đúng rồi! Có cạnh 7 cm, có cạnh 3 cm nên đây là hình chữ nhật, chưa phải hình vuông.', 'Right! Some sides are 7 cm and some are 3 cm, so it is a rectangle but not a square.', true),
            o('Hình vuông phải đặt nghiêng', 'A square must be tilted', 'Đặt thẳng hay nghiêng cũng không đổi tên hình. Con xem các cạnh.', 'Straight or tilted, a shape keeps its name. Look at the sides.'), // lỗi: xét hướng đặt
            o('Kiên không sai, 4 góc vuông là đủ', 'Nothing, 4 right angles are enough', 'Hình chữ nhật nào cũng có 4 góc vuông. Hình vuông còn cần thêm một điều nữa.', 'Every rectangle has 4 right angles. A square needs one more thing.') // lỗi: thiếu điều kiện cạnh
          ], 'Hình vuông có 4 góc vuông và 4 cạnh bằng nhau. Hình này có cạnh 7 cm và cạnh 3 cm.', 'A square has 4 right angles and 4 equal sides. This shape has 7 cm and 3 cm sides.', FIG['as-shape-de2']),
        q('as-shape-de3', 'what-if', 'as-shape', 'm3-angles-shapes', 'Cắt tờ giấy hình chữ nhật theo nét đứt. Con được hai hình gì?', 'You cut the rectangular sheet along the dashed line. Which two shapes do you get?',
          [
            o('Một tam giác và một tứ giác', 'A triangle and a quadrilateral', 'Đúng rồi! Một mảnh có 3 cạnh, mảnh kia có 4 cạnh.', 'Right! One piece has 3 sides and the other has 4.', true),
            o('Hai hình tam giác bằng nhau', 'Two equal triangles', 'Chỉ khi cắt từ đỉnh này sang đỉnh đối diện mới được như vậy. Ở đây nét đứt không tới đỉnh.', 'That happens only when you cut from corner to opposite corner. This line does not reach a corner.'), // lỗi: nhầm với cắt chéo
            o('Hai hình chữ nhật nhỏ hơn', 'Two smaller rectangles', 'Đường cắt đi chéo nên mỗi mảnh không còn đủ 4 góc vuông.', 'The cut is slanted, so neither piece has 4 right angles.'), // lỗi: nghĩ cắt thẳng
            o('Hai hình tứ giác khác nhau', 'Two different quadrilaterals', 'Con đếm số cạnh của mảnh bên trái, phía dưới nét đứt.', 'Count the sides of the piece on the left, below the dashed line.') // lỗi: không đếm cạnh
          ], 'Con đếm cạnh từng mảnh: mảnh bên trái có 3 cạnh, mảnh còn lại có 4 cạnh.', 'Count the sides of each piece: the left piece has 3 sides and the other has 4.', FIG['as-shape-de3'])
      ] }
  ];

  if (KL.drills) KL.drills.register('toan3', KL.toan3Hk1Drills);
  if (typeof module !== 'undefined' && module.exports) module.exports = KL.toan3Hk1Drills;
})(typeof window === 'undefined' ? globalThis : window);

/* Ôn tập kĩ năng Toán 2: 4 bài lessons/m2-*, mỗi bài 2 kĩ năng, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 16 câu, 2 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong bài gốc (phạm vi 20 và 100, kg, l). Chưa đối chiếu SGK.
 * js/skill-map.js lúc soạn CHƯA có kĩ năng nào cho m2-*: 8 mã m2-a20-*, m2-ml-*, m2-a100-*, m2-kl-* ở đây là mã đề xuất.
 * Tệp THUẦN DỮ LIỆU: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm; mỗi câu 3 đáp án như bài lớp 2.
 * Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện của đáp án đúng (0 = A, 1 = B, 2 = C).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được. Vật đếm được mang class obj-<tên>.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan2-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, pic) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (pic) { x.svg = pic.svg; x.alt = pic.alt; }
    return x;
  }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-de\d$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để dùng.', en: 'Two questions per skill: one to understand, one to use it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, size, fill, cls, a) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="' + (size || 26) + '" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn một dòng, cùng chỗ ở cả ba chế độ: tiếng Anh chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, size, a) { return vi === en ? tx(x, y, vi, size, INK, '', a) : '<g class="bi-svg">' + tx(x, y, vi, size, INK, 'vi', a) + tx(x, y, en, size, INK, 'en en-swap', a) + '</g>'; }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || '') + '/>'; }
  /** Một vật vẽ quanh gốc (0, 0), đặt tại (x, y); class obj-<tên> để phép thử đếm được. */
  function g(x, y, s, inner, cls) { return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c, ex) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 14 * Math.cos(a + t)) + ' ' + r1(y2 - 14 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 5, ex) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 5);
  }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }

  /** Bảng: chữ nằm giữa ô. heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]. */
  function table(edges, heads, rows) {
    var H = 46, x0 = edges[0], x1 = edges[edges.length - 1], y0 = 14, s = '';
    [heads].concat(rows).forEach(function (cells, k) {
      cells.forEach(function (c, i) {
        var y = y0 + k * H, mid = (edges[i] + edges[i + 1]) / 2;
        s += box(edges[i], y, edges[i + 1] - edges[i], H, k ? '#ffffff' : '#e0f2fe', LINE, 0, ' data-mid="cell"') + (Array.isArray(c) ? sw(mid, y + H / 2 + 9, c[0], c[1], 26) : tx(mid, y + H / 2 + 9, c, 26));
      });
    });
    return s + box(x0, y0, x1 - x0, H * (rows.length + 1), 'none', SOFT, 0);
  }
  /** Khung mười ô có n chấm. */
  function frame(x, y, n, c, cls) {
    var s = '', i, C = 34;
    for (i = 0; i < 10; i++) s += box(x + (i % 5) * C, y + Math.floor(i / 5) * C, C, C, '#ffffff', '#64748b', 0);
    for (i = 0; i < n; i++) s += dot(x + (i % 5) * C + C / 2, y + Math.floor(i / 5) * C + C / 2, 12, c, INK, ' class="obj-' + cls + '"');
    return s;
  }
  function boat(x, y) { return g(x, y, 1, path('M-14 4 H14 L8 14 H-8 Z', '#fb923c', '#7c2d12', 2.5) + path('M0 4 V-16 L12 0 H0', '#e0f2fe', '#075985', 2.5), 'boat'); }
  function tree(x, y) { return g(x, y, 1, box(-3, 6, 6, 14, '#92400e', '#78350f', 0) + dot(0, -4, 11, '#4ade80', '#166534'), 'tree'); }
  function egg(x, y) { return '<ellipse class="obj-egg" cx="' + r1(x) + '" cy="' + r1(y) + '" rx="11" ry="13.5" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>'; }
  /** Thanh n ô, mỗi ô rộng W. */
  var W = 23;
  function cells(x, y, n, c, name) { var s = '', i; for (i = 0; i < n; i++) s += box(x + i * W, y, W, 36, c, INK, 0, ' data-cell="' + name + '"'); return s; }
  /** Ngoặc ghi phần hơn hoặc kém, đỉnh quay xuống. */
  function brace(x0, x1, y, n) { return path('M' + x0 + ' ' + y + ' v10 H' + x1 + ' v-10', 'none', '#b45309', 3, ' data-part="brace"') + tx((x0 + x1) / 2, y + 38, n, 28, '#92400e'); }
  /** Đặt tính: chữ số hàng chục ở x = 190, hàng đơn vị ở x = 230. */
  function column(a, b, sign, res) {
    var num = function (n, y, part) { return tx(190, y, Math.floor(n / 10), 44, INK, '').replace('<text', '<text data-col="tens" data-row="' + part + '"') + tx(230, y, n % 10, 44, INK, '').replace('<text', '<text data-col="ones" data-row="' + part + '"'); };
    var s = num(a, 56, 'a') + num(b, 110, 'b') + tx(140, 86, sign, 44) + ln(120, 126, 256, 126, INK, 4);
    return s + (res == null ? box(170, 138, 38, 44, '#fef9c3', INK, 6, ' stroke-dasharray="6 5"') + box(212, 138, 38, 44, '#fef9c3', INK, 6, ' stroke-dasharray="6 5"') : num(res, 174, 'r'));
  }
  /** Cân đĩa: d > 0 là đĩa trái thấp hơn d đơn vị mỗi bên. left, right vẽ vật đứng trên mặt đĩa (x, y). */
  function scale(d, left, right) {
    var L = 98, R = 294, m = 196, y = 44, pan = 130, half = 92;
    var s = path('M156 226 H236 L222 212 H170 Z', '#78716c', INK, 2.5) + box(m - 4, y, 8, 170, '#78716c', INK, 0) + ln(L, y + d, R, y - d, '#334155', 8, ' data-part="beam"') + dot(m, y, 8, '#f59e0b');
    [[L, d], [R, -d]].forEach(function (p) {
      var py = pan + p[1];
      s += ln(p[0], y + p[1], p[0] - half + 8, py, '#64748b', 2) + ln(p[0], y + p[1], p[0] + half - 8, py, '#64748b', 2) + path('M' + (p[0] - half) + ' ' + py + ' H' + (p[0] + half) + ' Q' + p[0] + ' ' + (py + 26) + ' ' + (p[0] - half) + ' ' + py + ' Z', '#cbd5e1', '#334155', 2.5, ' data-part="pan"');
    });
    return s + left(L, pan + d) + right(R, pan - d);
  }
  function weight(x, y, kg) { var w = kg === 5 ? 62 : 55, h = kg === 5 ? 44 : 36; return path('M' + (x - w / 2) + ' ' + y + ' l4 -' + h + ' h' + (w - 8) + ' l4 ' + h + ' Z', '#fde68a', INK, 2.5, ' data-kg="' + kg + '"') + tx(x, y - h / 2 + 8, kg + ' kg', 22); }
  function sack(x, y, vi) { return path('M' + (x - 36) + ' ' + y + ' Q' + (x - 48) + ' ' + (y - 46) + ' ' + (x - 16) + ' ' + (y - 60) + ' L' + (x - 22) + ' ' + (y - 74) + ' H' + (x + 22) + ' L' + (x + 16) + ' ' + (y - 60) + ' Q' + (x + 48) + ' ' + (y - 46) + ' ' + (x + 36) + ' ' + y + ' Z', '#d6a77a', '#78350f', 2.5) + tx(x, y - 20, vi, 26); }
  function mug(x, y) { return g(x, y, 1, path('M-11 -12 H11 L9 12 H-9 Z', '#7dd3fc', '#075985', 2.5) + path('M11 -6 q10 6 -1 12', 'none', '#075985', 2.5), 'mug'); }

  var FIG = {};
  FIG.frames = fig(170, frame(16, 18, 6, '#f87171', 'red') + frame(214, 18, 5, '#60a5fa', 'blue') + tx(180, 142, '6 + 5 = 6 + 4 +', 34) + box(312, 114, 40, 38, '#fef9c3', INK, 6, ' stroke-dasharray="6 5"') + tx(332, 142, '?', 28), 'Khung trái có 6 chấm đỏ, khung phải có 5 chấm xanh. Bên dưới: 6 + 5 = 6 + 4 + ô trống.', 'The left frame has 6 red dots, the right one 5 blue dots. Below: 6 + 5 = 6 + 4 + an empty box.');
  FIG.boats = fig(180, sw(90, 38, 'Ở bến', 'At the dock', 26) + sw(284, 38, 'Mới tới', 'Arriving', 26) + '<g data-side="old">' + row(4, 36, 36, 84, boat) + row(3, 54, 36, 136, boat) + '</g>' + ln(180, 20, 180, 160, LINE, 3, ' stroke-dasharray="6 7"') + '<g data-side="new">' + row(5, 212, 36, 84, boat) + row(4, 230, 36, 136, boat) + '</g>', 'Một nhóm thuyền ở bến, một nhóm thuyền mới tới.', 'One group of boats at the dock and one group arriving.');
  FIG.cross14 = (function () {
    var s = frame(24, 20, 10, '#f87171', 'dot'), i, x;
    for (i = 0; i < 4; i++) { x = 236 + i * 38; s += dot(x, 54, 12, '#f87171', INK, ' class="obj-dot"') + ln(x - 14, 68, x + 14, 40, INK, 4, ' data-part="slash"'); }
    return fig(150, s + tx(200, 130, '14 − 6', 36), 'Một khung đủ 10 chấm và 4 chấm lẻ đã gạch. Bên dưới ghi 14 − 6.', 'A full frame of 10 dots and 4 extra dots crossed out. Below it says 14 − 6.');
  })();
  FIG.eggs11 = (function () {
    var s = '', i;
    for (i = 0; i < 10; i++) s += box(60 + (i % 5) * 38, 20 + Math.floor(i / 5) * 40, 38, 40, '#fef3c7', '#a16207', 0) + egg(79 + (i % 5) * 38, 40 + Math.floor(i / 5) * 40);
    return fig(120, s + egg(306, 60), 'Một khay mười ô đầy trứng và một quả trứng để ngoài khay.', 'A ten-hole tray full of eggs and one egg outside the tray.');
  })();
  FIG.barsMore = (function () {
    var x = 84, y2 = 82;
    return fig(172, sw(44, 48, 'Lan', 'Lan', 26) + sw(44, 108, 'Huệ', 'Hue', 26) + cells(x, 22, 7, '#93c5fd', 'a') + cells(x, y2, 7, '#fcd34d', 'b') + box(x + 7 * W, y2, 6 * W, 36, '#fdba74', INK, 0, ' data-part="more"') + brace(x + 7 * W, x + 13 * W, y2 + 42, 6), 'Thanh của Lan có 7 ô. Thanh của Huệ dài hơn, phần dài hơn có ngoặc ghi 6.', 'Lan\'s bar has 7 cells. Hue\'s bar is longer, and the extra part is marked 6.');
  })();
  FIG.barsLess = (function () {
    var x = 91, y2 = 82;
    return fig(172, sw(48, 48, 'Trắng', 'White', 26) + sw(48, 108, 'Nâu', 'Brown', 26) + cells(x, 22, 13, '#e2e8f0', 'a') + box(x, y2, 8 * W, 36, '#c08a4b', INK, 0, ' data-part="known"') + box(x + 8 * W, y2, 5 * W, 36, 'none', SOFT, 0, ' stroke-dasharray="6 6" data-part="less"') + brace(x + 8 * W, x + 13 * W, y2 + 42, 5), 'Thanh thỏ trắng có 13 ô. Thanh thỏ nâu ngắn hơn, phần thiếu có ngoặc ghi 5.', 'The white rabbit bar has 13 cells. The brown bar is shorter, and the missing part is marked 5.');
  })();
  FIG.trees = fig(160, sw(54, 52, 'Tổ Một', 'Team 1', 26) + sw(54, 122, 'Tổ Hai', 'Team 2', 26) + row(11, 120, 26, 44, tree) + box(110, 92, 56, 44, '#fef9c3', INK, 8, ' stroke-dasharray="7 6"') + tx(138, 125, '?', 32), 'Hàng cây của tổ Một. Tổ Hai là ô có dấu hỏi.', 'Team 1\'s row of trees. Team 2 is a box with a question mark.');
  FIG.books = fig(212, table([50, 200, 350], [['Bạn', 'Name'], ['Số quyển', 'Books']], [[['Hà', 'Ha'], '15'], ['Minh', '8'], [['Tâm', 'Tam'], '11']]), 'Bảng số quyển sách ba bạn đã đọc: Hà 15, Minh 8, Tâm 11.', 'A table of books read: Ha 15, Minh 8, Tam 11.');
  FIG.col29 = fig(196, column(29, 34, '+'), 'Phép tính đặt cột 29 + 34, kết quả còn để trống.', 'The column sum 29 + 34 with the answer left blank.');
  FIG.cakes = fig(166, table([50, 200, 350], [['Buổi', 'Time'], ['Số bánh', 'Cakes']], [[['Sáng', 'Morning'], '56'], [['Chiều', 'Afternoon'], '28']]), 'Bảng số bánh đã bán: buổi sáng 56, buổi chiều 28.', 'A table of cakes sold: 56 in the morning, 28 in the afternoon.');
  FIG.col54 = fig(196, column(54, 26, '−', 38), 'Phép tính đặt cột của Hoa: 54 − 26 = 38.', 'Hoa\'s column sum: 54 − 26 = 38.');
  FIG.blocks82 = (function () {
    var s = '', t, i, u = 13;
    for (t = 0; t < 8; t++) for (i = 0; i < 10; i++) s += box(30 + t * 30, 22 + i * u, 20, u, '#86efac', '#166534', 0, ' data-unit="ten"');
    for (i = 0; i < 2; i++) s += box(310, 22 + (8 + i) * u, 20, u, '#86efac', '#166534', 0, ' data-unit="one"');
    return fig(170, s, '8 thanh chục và 2 khối đơn vị.', '8 ten-rods and 2 unit cubes.');
  })();
  FIG.balance = fig(240, scale(0, function (x, y) { return sack(x, y, '?'); }, function (x, y) { return weight(x - 58, y, 5) + weight(x + 3, y, 2) + weight(x + 60, y, 2); }), 'Cân thăng bằng. Đĩa trái có túi khoai, đĩa phải có ba quả cân 5 kg, 2 kg, 2 kg.', 'A level balance. A bag of potatoes on the left; weights of 5 kg, 2 kg and 2 kg on the right.');
  FIG.tilt = fig(240, scale(16, function (x, y) { return sack(x, y, '7 kg'); }, function (x, y) { return weight(x, y, 5); }), 'Đĩa trái có túi gạo 7 kg đang thấp hơn. Đĩa phải có quả cân 5 kg.', 'The left pan, with a 7 kg bag of rice, is lower. The right pan holds a 5 kg weight.');
  FIG.jars = (function () {
    var s = path('M70 22 V122 H122 V22', 'none', INK, 3) + box(71.5, 32, 49, 88.5, '#bae6fd', 'none', 0) + path('M212 82 L228 122 H356 L372 82', 'none', INK, 3) + path('M217 88 L230 120 H354 L367 88 Z', '#bae6fd', 'none', 0);
    s += '<g data-side="tall">' + row(3, 58, 38, 154, mug) + row(3, 58, 38, 194, mug) + '</g><g data-side="low">' + row(3, 254, 38, 154, mug) + row(3, 254, 38, 194, mug) + '</g>';
    return fig(222, s, 'Một cái lọ cao hẹp và một cái khay thấp rộng. Dưới mỗi vật là số ca 1 lít để đổ đầy.', 'A tall thin jar and a low wide tray. Below each are the 1-litre mugs that fill it.');
  })();
  FIG.tank = (function () {
    var top = 24, bot = 174, u = 10;
    return fig(196, box(120, bot - 8 * u, 160, 8 * u, '#7dd3fc', 'none', 0, ' data-part="water"') + path('M120 ' + (top - 8) + ' V' + bot + ' H280 V' + (top - 8), 'none', INK, 4) + ln(120, top, 280, top, SOFT, 3, ' stroke-dasharray="7 6" data-part="full"') + tx(292, top + 9, '15 l', 28, INK, '', 'start') + tx(292, bot - 8 * u + 9, '8 l', 28, INK, '', 'start'), 'Thùng nước có vạch đầy ghi 15 l. Mặt nước hiện ở mức 8 l.', 'A water tank with the full line at 15 l. The water is at 8 l now.');
  })();

  var TEN = [
    q('m2-a20-add-de1', 'compute', 'm2-add-sub-20', 0, 'Tính 6 + 5 bằng cách lấp đủ 10. Ô trống điền số nào?', 'Work out 6 + 5 by making 10. Which number goes in the box?', [
      o('Số 1', 'It is 1', 'Đúng rồi! 5 gồm 4 và 1, lấy 4 lấp đủ 10 thì còn 1.', 'Right! 5 is 4 and 1. Use 4 to make 10 and 1 is left.'),
      o('Số 4', 'It is 4', '4 là số chấm chuyển sang khung trái rồi. Con xem khung phải còn mấy chấm nhé.', 'Those 4 dots move to the left frame. See how many stay on the right.'), // lỗi: viết lại phần đã chuyển
      o('Số 5', 'It is 5', '5 là số chấm xanh lúc đầu. Con bớt đi phần chuyển sang khung trái nhé.', 'There were 5 blue dots at first. Take off the ones that moved.') // lỗi: quên tách
    ], 'Tách số sau thành hai phần. Một phần lấp đủ 10, phần kia cộng thêm.', 'Split the second number. One part makes 10, then add the other part.', FIG.frames),
    q('m2-a20-add-de2', 'real-world', 'm2-add-sub-20', 1, 'Bến có 7 chiếc thuyền, thêm 9 chiếc tới. Có tất cả bao nhiêu chiếc?', 'There are 7 boats at the dock and 9 more arrive. How many boats in all?', [
      o('16 chiếc', '16 boats', 'Đúng rồi! 9 thêm 1 là 10, còn 6 nữa.', 'Right! 9 and 1 make 10, then 6 more.'),
      o('15 chiếc', '15 boats', 'Số này đếm thiếu một chiếc. Khi đếm tiếp, con đừng đếm lại số đầu nhé.', 'This is one short. When you count on, do not count the first number again.'), // lỗi: đếm lại số đầu
      o('17 chiếc', '17 boats', 'Lấy 1 từ 7 để lấp đủ 10 thì 7 còn mấy? Con cộng phần còn lại nhé.', 'You take 1 from 7 to make 10. How many of the 7 are left to add?') // lỗi: quên bớt phần đã lấp
    ], '9 gần 10 hơn, nên lấy 1 của 7 lấp cho 9: 9 + 1 + 6 = 16.', '9 is closer to 10, so give it 1 from the 7: 9 + 1 + 6 = 16.', FIG.boats),
    q('m2-a20-sub-de1', 'find-error', 'm2-add-sub-20', 2, 'Nam tính 14 − 6: bớt 4 còn 10, rồi bớt tiếp 6. Nam phải sửa thế nào?', 'Nam does 14 − 6: take 4 to get 10, then take 6 more. What should Nam change?', [
      o('Chỉ bớt tiếp 2', 'Take only 2 more', 'Đúng rồi! 6 gồm 4 và 2, bớt 4 rồi thì còn phải bớt 2.', 'Right! 6 is 4 and 2. After taking 4, take 2.'),
      o('Chỉ bớt tiếp 4', 'Take only 4 more', '4 là số chấm lẻ Nam bớt lúc đầu. Con tách 6 thành 4 và mấy?', 'Nam took 4 at the start. Split 6 into 4 and what?'), // lỗi: bớt lại phần đã bớt
      o('Không phải sửa', 'Nothing to change', 'Bớt 4 rồi bớt 6 là bớt quá nhiều. Đề chỉ bảo bớt 6 thôi.', 'Taking 4 and then 6 is too much. We only take away 6.') // lỗi: không thấy bớt thừa
    ], 'Tách số bớt thành hai phần: bớt về 10 trước, rồi bớt nốt phần kia.', 'Split the number you take away: go back to 10 first, then take the rest.', FIG.cross14),
    q('m2-a20-sub-de2', 'real-world', 'm2-add-sub-20', 0, 'Có 11 quả trứng, 4 quả đã nở. Còn mấy quả chưa nở?', 'There are 11 eggs and 4 have hatched. How many have not hatched?', [
      o('7 quả', '7 eggs', 'Đúng rồi! Bớt 1 còn 10, bớt tiếp 3.', 'Right! Take 1 to get 10, then take 3 more.'),
      o('13 quả', '13 eggs', 'Số này nhiều hơn cả số trứng lúc đầu. Đừng lấy 4 − 1, con bớt về 10 trước nhé.', 'That is more than we started with. Do not do 4 − 1. Go back to 10 first.'), // lỗi: lấy 4 − 1 ở hàng đơn vị
      o('8 quả', '8 eggs', 'Bớt quả lẻ còn 10 rồi thì phải bớt mấy quả nữa? Con tách 4 thành 1 và mấy nhé.', 'After the extra egg there are 10. How many more to take? Split 4 into 1 and what?') // lỗi: bớt thiếu 1
    ], '11 − 1 − 3 = 7. Thử lại: 7 + 4 = 11.', '11 − 1 − 3 = 7. Check: 7 + 4 = 11.', FIG.eggs11),
    q('m2-ml-find-de1', 'compute', 'm2-more-less', 1, 'Lan có 7 nhãn vở. Huệ nhiều hơn Lan 6 cái. Huệ có bao nhiêu nhãn vở?', 'Lan has 7 labels. Hue has 6 more than Lan. How many labels does Hue have?', [
      o('13 cái', '13 labels', 'Đúng rồi! Huệ nhiều hơn nên làm phép cộng.', 'Right! Hue has more, so we add.'),
      o('1 cái', '1 label', 'Thanh của Huệ dài hơn mà. Con thêm vào chứ không bớt đi nhé.', 'Hue\'s bar is longer. Add, do not take away.'), // lỗi: nhầm phép trừ
      o('12 cái', '12 labels', 'Phép tính thì đúng, nhưng cộng sót 1. Con tách 6 thành 3 và 3 để lấp đủ 10 nhé.', 'Adding is right, but this is one short. Split 6 into 3 and 3 to make 10.') // lỗi: cộng qua 10 sai
    ], '7 + 6 = 7 + 3 + 3 = 13.', '7 + 6 = 7 + 3 + 3 = 13.', FIG.barsMore),
    q('m2-ml-find-de2', 'real-world', 'm2-more-less', 2, 'Có 13 con thỏ trắng. Thỏ nâu ít hơn thỏ trắng 5 con. Có mấy con thỏ nâu?', 'There are 13 white rabbits. There are 5 fewer brown rabbits. How many brown rabbits?', [
      o('8 con', '8 rabbits', 'Đúng rồi! Ít hơn thì làm phép trừ.', 'Right! Fewer means subtract.'),
      o('18 con', '18 rabbits', 'Số này nhiều hơn thỏ trắng. Đề nói thỏ nâu ít hơn, con bớt đi nhé.', 'That is more than the white ones. There are fewer brown ones, so take away.'), // lỗi: cộng
      o('9 con', '9 rabbits', 'Số này bớt chưa đủ. Con bớt 3 về 10, rồi bớt tiếp cho đủ 5 nhé.', 'This does not take away enough. Take 3 to reach 10, then finish taking 5.') // lỗi: bớt thiếu 1
    ], '13 − 5 = 13 − 3 − 2 = 8.', '13 − 5 = 13 − 3 − 2 = 8.', FIG.barsLess),
    q('m2-ml-who-de1', 'explain', 'm2-more-less', 0, 'Tổ Một trồng 11 cây, nhiều hơn tổ Hai 2 cây. Tổ Hai trồng mấy cây?', 'Team 1 planted 11 trees, 2 more than Team 2. How many did Team 2 plant?', [
      o('9 cây', '9 trees', 'Đúng rồi! Tổ Một nhiều hơn nên tổ Hai ít hơn.', 'Right! Team 1 has more, so Team 2 has fewer.'),
      o('13 cây', '13 trees', 'Có chữ nhiều hơn chưa chắc là cộng. Con xem tổ nào trồng nhiều hơn nhé.', 'The word more does not always mean add. Which team planted more?'), // lỗi: thấy "nhiều hơn" là cộng
      o('2 cây', '2 trees', '2 chỉ là phần tổ Một hơn tổ Hai. Con bớt phần đó khỏi 11 cây nhé.', '2 is only how many more Team 1 has. Take that away from 11.') // lỗi: lấy phần hơn
    ], 'Tìm số của bên ít hơn thì làm phép trừ: 11 − 2 = 9.', 'To find the smaller amount, subtract: 11 − 2 = 9.', FIG.trees),
    q('m2-ml-who-de2', 'compute', 'm2-more-less', 1, 'Xem bảng số sách đã đọc. Hà đọc nhiều hơn Minh mấy quyển?', 'Look at the table of books read. How many more books did Ha read than Minh?', [
      o('7 quyển', '7 books', 'Đúng rồi! So sánh hai bạn thì lấy 15 − 8.', 'Right! To compare the two, do 15 − 8.'),
      o('23 quyển', '23 books', 'Đây là số sách của cả hai bạn. Đề hỏi hơn mấy quyển, con làm phép trừ nhé.', 'That is both of them together. How many more means subtract.'), // lỗi: cộng hai số
      o('4 quyển', '4 books', 'Số này so Hà với Tâm. Con tìm đúng dòng của Minh nhé.', 'This compares Ha with Tam. Find Minh\'s row.') // lỗi: đọc nhầm dòng
    ], 'Hỏi nhiều hơn mấy thì lấy số lớn trừ số bé.', 'For how many more, take the smaller number from the bigger one.', FIG.books)
  ];

  var CARRY = [
    q('m2-a100-add-de1', 'explain', 'm2-add-sub-100', 2, 'Tính 29 + 34. Hàng đơn vị cộng được 13. Viết thế nào?', 'Work out 29 + 34. The ones add up to 13. What do you write?', [
      o('Viết 3, nhớ 1', 'Write 3, carry 1', 'Đúng rồi! 13 là 1 chục và 3 đơn vị.', 'Right! 13 is 1 ten and 3 ones.'),
      o('Viết 1, nhớ 3', 'Write 1, carry 3', 'Cách này đổi chỗ chục và đơn vị. Con xem trong 13 số nào là đơn vị nhé.', 'This swaps tens and ones. Which digit of 13 is the ones?'), // lỗi: đổi chỗ
      o('Viết cả số 13', 'Write all of 13', 'Mỗi hàng chỉ viết một chữ số. Phần chục thì nhớ sang hàng chục nhé.', 'Each place takes one digit. The ten goes over to the tens.') // lỗi: viết cả hai chữ số
    ], 'Đủ 10 đơn vị thì đổi thành 1 chục, nhớ sang hàng chục.', 'Ten ones make 1 ten, which is carried to the tens.', FIG.col29),
    q('m2-a100-add-de2', 'real-world', 'm2-add-sub-100', 0, 'Bảng ghi số bánh đã bán. Cả ngày bán được bao nhiêu cái bánh?', 'The table shows cakes sold. How many cakes were sold in the whole day?', [
      o('84 cái', '84 cakes', 'Đúng rồi! Hàng đơn vị viết 4, nhớ 1 sang hàng chục.', 'Right! Write 4 in the ones and carry 1 to the tens.'),
      o('74 cái', '74 cakes', 'Số này quên nhớ 1. Con cộng thêm 1 chục vào hàng chục nhé.', 'This forgets to carry. Add the extra ten to the tens.'), // lỗi: quên nhớ
      o('714 cái', '714 cakes', 'Hàng đơn vị chỉ viết một chữ số, phần chục nhớ sang hàng chục nhé.', 'The ones place takes one digit. Carry the ten over.') // lỗi: viết cả 14
    ], '56 + 28: 6 + 8 = 14 viết 4 nhớ 1, 5 + 2 thêm 1 là 8.', '56 + 28: 6 + 8 = 14, write 4 carry 1. Then 5 + 2 and 1 more is 8.', FIG.cakes),
    q('m2-a100-sub-de1', 'find-error', 'm2-add-sub-100', 1, 'Hoa tính 54 − 26 = 38. Hoa sai ở đâu?', 'Hoa writes 54 − 26 = 38. What went wrong?', [
      o('Quên bớt 1 chục đã đổi', 'Forgot the ten was swapped', 'Đúng rồi! Đổi 1 chục rồi thì 5 chục chỉ còn 4 chục.', 'Right! After swapping 1 ten, 5 tens become 4 tens.'),
      o('Đặt tính lệch cột', 'The columns do not line up', 'Con nhìn lại hai số: đơn vị thẳng đơn vị, chục thẳng chục. Vậy cột đặt đúng rồi.', 'Look again: ones under ones, tens under tens. The columns are fine.'), // lỗi: đổ cho đặt tính
      o('Hoa làm đúng rồi', 'Nothing, it is right', 'Con thử lại bằng phép cộng 38 + 26 xem có ra 54 không nhé.', 'Check by adding 38 + 26. Do you get 54?') // lỗi: không thử lại
    ], '14 − 6 = 8, còn 4 chục trừ 2 chục là 2 chục: 54 − 26 = 28.', '14 − 6 = 8, then 4 tens take 2 tens is 2 tens: 54 − 26 = 28.', FIG.col54),
    q('m2-a100-sub-de2', 'real-world', 'm2-add-sub-100', 2, 'Vườn có 82 cây rau, đã tưới 48 cây. Còn bao nhiêu cây chưa tưới?', 'A garden has 82 plants and 48 are watered. How many still need water?', [
      o('34 cây', '34 plants', 'Đúng rồi! Đổi 1 chục lấy 10 đơn vị rồi trừ.', 'Right! Swap 1 ten for 10 ones, then subtract.'),
      o('44 cây', '44 plants', 'Đổi 1 chục rồi thì 8 chục còn mấy chục? Con tính lại hàng chục nhé.', 'After swapping 1 ten, how many of the 8 tens are left? Redo the tens.'), // lỗi: quên bớt 1 chục
      o('46 cây', '46 plants', '2 đơn vị không đủ bớt 8. Đừng lấy 8 − 2, con đổi 1 chục trước nhé.', '2 ones are not enough to take 8. Do not do 8 − 2. Swap a ten first.') // lỗi: lấy số lớn trừ số bé
    ], '12 − 8 = 4, còn 7 chục trừ 4 chục là 3 chục. Thử lại: 34 + 48 = 82.', '12 − 8 = 4, then 7 tens take 4 tens is 3 tens. Check: 34 + 48 = 82.', FIG.blocks82),
    q('m2-kl-mass-de1', 'compute', 'm2-kg-litre', 0, 'Cân thăng bằng. Túi khoai nặng mấy ki-lô-gam?', 'The balance is level. How many kilograms is the bag of potatoes?', [
      o('9 kg', '9 kg', 'Đúng rồi! Cộng cả ba quả cân ở đĩa phải.', 'Right! Add all three weights on the right.'),
      o('3 kg', '3 kg', 'Có 3 quả cân, nhưng mỗi quả ghi một số khác. Con cộng các số ghi trên quả cân nhé.', 'There are 3 weights, but each has its own number. Add those numbers.'), // lỗi: đếm số quả cân
      o('7 kg', '7 kg', 'Số này còn sót một quả cân. Con cộng đủ cả ba quả nhé.', 'This leaves out one weight. Add all three.') // lỗi: sót một quả 2 kg
    ], 'Thăng bằng là hai bên nặng bằng nhau: 5 + 2 + 2 = 9.', 'Level means both sides weigh the same: 5 + 2 + 2 = 9.', FIG.balance),
    q('m2-kl-mass-de2', 'what-if', 'm2-kg-litre', 1, 'Túi gạo nặng 7 kg, đĩa phải có 5 kg. Thêm quả cân nào vào đĩa phải thì cân thăng bằng?', 'The rice weighs 7 kg and the right pan has 5 kg. Which extra weight on the right makes it level?', [
      o('Quả 2 kg', 'The 2 kg one', 'Đúng rồi! Khi đó hai đĩa nặng bằng nhau.', 'Right! Then both pans weigh the same.'),
      o('Quả 1 kg', 'The 1 kg one', 'Thêm quả này thì đĩa phải vẫn nhẹ hơn. Con xem đĩa phải còn thiếu mấy ki-lô-gam nhé.', 'The right pan would still be lighter. How many kilograms are missing?'), // lỗi: thêm chưa đủ
      o('Quả 5 kg', 'The 5 kg one', 'Thêm quả này thì đĩa phải nặng 10 kg, hạ thấp hơn. Con tìm phần còn thiếu nhé.', 'Then the right pan has 10 kg and drops lower. Find just the missing part.') // lỗi: thêm số giống quả cân đang có
    ], 'Đĩa trái 7 kg, đĩa phải 5 kg, còn thiếu 7 − 5 = 2 kg.', 'Left has 7 kg, right has 5 kg, so 7 − 5 = 2 kg is missing.', FIG.tilt),
    q('m2-kl-litre-de1', 'explain', 'm2-kg-litre', 2, 'Mỗi ca chứa 1 lít. Lọ cao và khay thấp, vật nào chứa nhiều nước hơn?', 'Each mug holds 1 litre. Tall jar or low tray: which holds more water?', [
      o('Chứa bằng nhau', 'Both the same', 'Đúng rồi! Số ca để đổ đầy hai vật bằng nhau.', 'Right! Both take the same number of mugs.'),
      o('Lọ cao', 'The tall jar', 'Lọ cao nhưng hẹp. Con đếm số ca dưới từng vật nhé.', 'The jar is tall but thin. Count the mugs under each one.'), // lỗi: cao hơn là nhiều hơn
      o('Khay thấp', 'The low tray', 'Khay rộng nhưng thấp. Con đếm số ca dưới từng vật nhé.', 'The tray is wide but low. Count the mugs under each one.') // lỗi: rộng hơn là nhiều hơn
    ], 'Đừng nhìn cao hay rộng. Đếm số ca 1 lít mới biết.', 'Do not judge by tall or wide. Count the 1-litre mugs.', FIG.jars),
    q('m2-kl-litre-de2', 'real-world', 'm2-kg-litre', 0, 'Thùng đầy thì có 15 l nước. Bây giờ có 8 l. Đổ thêm mấy lít thì đầy?', 'A full tank has 15 l of water. Now it has 8 l. How many more litres fill it?', [
      o('7 l', '7 l', 'Đúng rồi! Tìm phần còn thiếu thì làm phép trừ.', 'Right! To find the missing part, subtract.'),
      o('23 l', '23 l', 'Thùng chỉ chứa 15 l thôi. Con tìm phần còn thiếu chứ không gộp lại nhé.', 'The tank holds only 15 l. Find the missing part, do not add.'), // lỗi: cộng
      o('8 l', '8 l', 'Đây là số nước đang có trong thùng. Con xem từ đó đến vạch đầy còn mấy lít nhé.', 'That is the water already there. How far is it up to the full line?') // lỗi: lấy số nước đang có
    ], '15 − 8 = 15 − 5 − 3 = 7.', '15 − 8 = 15 − 5 − 3 = 7.', FIG.tank)
  ];

  KL.toan2OnTapDrills = [
    { id: 'toan2-ot-qua-10-hon-kem', title: { vi: 'Toán 2 · Cộng, trừ qua 10 và nhiều hơn, ít hơn', en: 'Maths 2 · Across 10, more than and fewer than' }, goal: GOAL,
      levels: [lv('m2-a20-add', 'Cộng qua 10', 'Adding across 10'), lv('m2-a20-sub', 'Trừ qua 10', 'Subtracting across 10'), lv('m2-ml-find', 'Nhiều hơn thì cộng, ít hơn thì trừ', 'More: add. Fewer: subtract'), lv('m2-ml-who', 'Xem ai nhiều hơn, hơn mấy', 'Who has more, and how many more')],
      questions: TEN },
    { id: 'toan2-ot-co-nho-kg-lit', title: { vi: 'Toán 2 · Cộng, trừ có nhớ, ki-lô-gam và lít', en: 'Maths 2 · Carrying and swapping tens, kilograms and litres' }, goal: GOAL,
      levels: [lv('m2-a100-add', 'Cộng có nhớ', 'Adding with a carry'), lv('m2-a100-sub', 'Trừ có nhớ', 'Subtracting by swapping a ten'), lv('m2-kl-mass', 'Cân và ki-lô-gam', 'Balance and kilograms'), lv('m2-kl-litre', 'Đo nước bằng lít', 'Measuring water in litres')],
      questions: CARRY }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2OnTapDrills };
})(typeof window !== 'undefined' ? window : globalThis);

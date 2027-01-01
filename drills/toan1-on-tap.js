/* Ôn tập kĩ năng Toán 1: 8 kĩ năng m1-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 16 câu, 2 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 4 bài lessons/m1-* (số 0–10). Chưa đối chiếu SGK.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; hình chính đếm được, chữ rất ngắn.
 * Tệp THUẦN DỮ LIỆU: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện của đáp án đúng (0 = A, 1 = B).
 * Vật đếm được mang class obj-<tên>. Hình trong đáp án màu trung tính, không gợi ý đúng sai.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan1-on-tap.test.js.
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
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d+$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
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

  /* ---------- đồ vật, con vật (vẽ quanh gốc 0, 0) ---------- */
  function chick(x, y, s) {
    return g(x, y, s, path('M-5 18 V27 M7 18 V27', 'none', '#c2410c', 3) + '<ellipse cx="2" cy="4" rx="21" ry="16" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>' +
      dot(-15, -13, 11, '#fde047', '#a16207') + path('M-25 -14 L-34 -10 L-25 -7 Z', '#f97316', '#9a3412', 2) + '<circle cx="-18" cy="-15" r="2.4" fill="' + INK + '"/>' + path('M2 0 Q12 -4 17 5 Q9 12 3 7', '#facc15', '#a16207', 2), 'chick');
  }
  function bird(x, y, s, fly) {
    return g(x, y, s, '<ellipse cx="0" cy="0" rx="15" ry="10" fill="#38bdf8" stroke="#075985" stroke-width="2.5"/>' + path('M13 0 L25 -6 L23 6 Z', '#38bdf8', '#075985', 2.5) + dot(-13, -8, 8, '#38bdf8', '#075985') +
      path('M-20 -9 L-28 -6 L-20 -4 Z', '#f97316', '#9a3412', 2) + '<circle cx="-15" cy="-10" r="2" fill="' + INK + '"/>' +
      (fly ? path('M-4 -4 L6 -27 L14 -2 Z', '#7dd3fc', '#075985', 2.5) : path('M-3 8 V15 M4 8 V15', 'none', '#9a3412', 2.5)), 'bird');
  }
  function kid(x, y, s, color) {
    return g(x, y, s, path('M-5 22 V34 M5 22 V34', 'none', '#1e3a8a', 5) + box(-12, -8, 24, 32, color, '#334155', 10) + dot(0, -20, 12, '#fcd9b6', '#9a3412') + path('M-12 -22 Q0 -38 12 -22 Q4 -27 -12 -22 Z', INK, INK, 2) +
      '<circle cx="-4" cy="-18" r="1.8" fill="' + INK + '"/><circle cx="4" cy="-18" r="1.8" fill="' + INK + '"/>', 'kid');
  }
  function butterfly(x, y, s) {
    return g(x, y, s, '<ellipse cx="-14" cy="-8" rx="14" ry="12" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/><ellipse cx="14" cy="-8" rx="14" ry="12" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/>' +
      '<ellipse cx="-10" cy="10" rx="10" ry="9" fill="#f9a8d4" stroke="#5b21b6" stroke-width="2.5"/><ellipse cx="10" cy="10" rx="10" ry="9" fill="#f9a8d4" stroke="#5b21b6" stroke-width="2.5"/>' +
      '<ellipse cx="0" cy="0" rx="3.5" ry="16" fill="' + INK + '"/>' + path('M-1 -15 L-8 -25 M1 -15 L8 -25', 'none', INK, 2), 'butterfly');
  }
  function rabbit(x, y, s) {
    return g(x, y, s, '<ellipse cx="-7" cy="-24" rx="5" ry="15" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/><ellipse cx="7" cy="-24" rx="5" ry="15" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' + dot(0, 0, 17, '#e2e8f0', '#475569') +
      '<circle cx="-6" cy="-3" r="2.3" fill="' + INK + '"/><circle cx="6" cy="-3" r="2.3" fill="' + INK + '"/>' + path('M-3 4 L3 4 L0 7 Z', '#f472b6', '#9d174d', 1.5), 'rabbit');
  }
  function carrot(x, y, s) {
    return g(x, y, s, path('M0 -12 L-8 -26 M0 -12 V-28 M0 -12 L8 -26', 'none', '#15803d', 4) + path('M-11 -12 Q0 -18 11 -12 L0 26 Z', '#fb923c', '#9a3412', 2.5), 'carrot');
  }
  function berry(x, y, s) { return g(x, y, s, path('M-13 -7 Q0 -15 13 -7 Q13 8 0 16 Q-13 8 -13 -7 Z', '#ef4444', '#7f1d1d', 2.5) + path('M-8 -11 L0 -5 L8 -11', 'none', '#15803d', 4), 'berry'); }
  function egg(x, y) { return '<ellipse class="obj-egg" cx="' + r1(x) + '" cy="' + r1(y) + '" rx="11" ry="14" fill="#fff7ed" stroke="#9a3412" stroke-width="2.5"/>'; }
  function hat(x, y, s) { return g(x, y, s, path('M-15 6 Q-15 -16 0 -16 Q15 -16 15 6 Z', '#60a5fa', '#1e3a8a', 2.5) + path('M-15 6 H24', 'none', '#1e3a8a', 5), 'hat'); }
  function bead(x, y, i, reds) { return dot(x, y, 15, i < reds ? '#f87171' : '#60a5fa', INK, ' class="obj-' + (i < reds ? 'red' : 'blue') + '"'); }
  function sweet(x, y) { return dot(x, y, 12, '#f472b6', '#9d174d', ' class="obj-sweet"') + path('M' + (x - 7) + ' ' + y + ' q7 -8 14 0', 'none', '#fff', 2.5); }
  function car(x, y, c) { return g(x, y, 1, path('M-26 8 V-3 H-15 L-8 -15 H9 L16 -3 H26 V8 Z', c, INK, 2.5) + dot(-13, 9, 6, '#334155') + dot(13, 9, 6, '#334155'), 'car'); }
  function frog(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="4" rx="17" ry="13" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>' + dot(-8, -9, 6, '#4ade80', '#166534') + dot(8, -9, 6, '#4ade80', '#166534') + '<circle cx="-8" cy="-9" r="2.4" fill="' + INK + '"/><circle cx="8" cy="-9" r="2.4" fill="' + INK + '"/>' + path('M-8 5 Q0 11 8 5', 'none', '#166534', 2.5), 'frog'); }
  /** Sơ đồ tách gộp: số ở trên, hai phần ở dưới. */
  function bond(cx, y, a, b, c) {
    var s = ln(cx, y, cx - 70, y + 80, SOFT, 4) + ln(cx, y, cx + 70, y + 80, SOFT, 4);
    [[cx, y, a], [cx - 70, y + 80, b], [cx + 70, y + 80, c]].forEach(function (p) { s += dot(p[0], p[1], 28, '#ffffff', INK, ' data-part="bond"') + tx(p[0], p[1] + 12, p[2], 34); });
    return s;
  }

  /* ---------- hình nhỏ trong đáp án, khung 160 × 120 ---------- */
  function pic(inner, vi, en) { return { svg: '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>', alt: { vi: vi, en: en } }; }
  /** Số to và đúng n chấm (hàng năm chấm). */
  function pn(n) {
    var s = tx(80, 50, n, 44);
    for (var i = 0; i < n; i++) s += '<circle class="obj-dot" cx="' + (32 + (i % 5) * 24) + '" cy="' + (74 + Math.floor(i / 5) * 24) + '" r="8" fill="#94a3b8" stroke="#334155" stroke-width="2"/>';
    return pic(s, 'Số ' + n + ' và số chấm bằng số đó.', 'The number ' + n + ' with the same number of dots.');
  }
  function pt(s, size, vi, en) { return pic(size === 36 ? sw(80, 73, vi, en, size) : tx(80, 60 + size * 0.36, s, size), vi || s, en || s); }
  function branches(k) { return pic(ln(50, 38, 140, 38, '#92400e', 8) + ln(50, 86, 140, 86, '#92400e', 8) + arr(12, k ? 86 : 38, 38, k ? 86 : 38), k ? 'Mũi tên chỉ cành dưới.' : 'Mũi tên chỉ cành trên.', k ? 'An arrow points to the lower branch.' : 'An arrow points to the upper branch.'); }
  function baskets(k) {
    return pic(path('M14 62 H70 L62 100 H22 Z', '#fde68a', '#a16207', 3) + path('M90 62 H146 L138 100 H98 Z', '#fde68a', '#a16207', 3) + arr(k ? 118 : 42, 16, k ? 118 : 42, 48), k ? 'Mũi tên chỉ rổ bên phải.' : 'Mũi tên chỉ rổ bên trái.', k ? 'An arrow points to the basket on the right.' : 'An arrow points to the basket on the left.');
  }
  var TICK = pic(path('M56 62 L74 82 L108 38', 'none', SOFT, 9), 'Dấu tích màu xám.', 'A grey tick.');
  var CROSS = pic(path('M58 38 L102 82 M102 38 L58 82', 'none', SOFT, 9), 'Dấu chéo màu xám.', 'A grey cross.');

  var FIG = {};
  FIG.chicks = fig(210, row(5, 62, 72, 66, function (x, y) { return chick(x, y, 1); }) + row(4, 98, 72, 146, function (x, y) { return chick(x, y, 1); }), 'Một đàn gà con đứng thành hai hàng.', 'A flock of chicks standing in two rows.');
  FIG.branches = (function () {
    var leaf = function (x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="7" fill="#4ade80" stroke="#166534" stroke-width="2"/>'; };
    var br = function (y) { return ln(40, y, 360, y, '#92400e', 9) + leaf(70, y - 13) + leaf(334, y + 14) + leaf(120, y + 14); };
    return fig(220, br(86) + br(180) + bird(220, 66, 1.1), 'Hai cành cây, một cành trên, một cành dưới.', 'Two tree branches, one above the other.');
  })();
  FIG.kids = fig(220, row(3, 48, 62, 66, function (x, y) { return kid(x, y, 1.1, '#fbbf24'); }) + row(3, 48, 62, 164, function (x, y) { return kid(x, y, 1.1, '#fbbf24'); }) + kid(342, 112, 1.1, '#86efac') + arr(306, 112, 232, 112), 'Một nhóm bạn mặc áo vàng đang chơi, một bạn áo xanh đi tới.', 'A group of children in yellow playing, and a child in green walking over.');
  FIG.butterflies = (function () {
    var s = '', at = [[56, 52], [150, 42], [248, 58], [344, 44], [66, 162], [160, 150], [254, 168], [344, 156]], n = 0;
    at.forEach(function (p, i) {
      s += butterfly(p[0], p[1], 1.1);
      if (i === 5) return;
      n++;
      s += dot(p[0], p[1] + 42, 15, '#fef08a', INK, ' data-tag="' + n + '"') + tx(p[0], p[1] + 51, n, 24);
    });
    return fig(238, s, 'Đàn bướm đậu lộn xộn. Dưới mỗi con có một số, riêng một con chưa có số.', 'Butterflies scattered about. Each has a number under it, except one.');
  })();
  FIG.rabbits = (function () {
    var s = '', i;
    for (i = 0; i < 5; i++) s += ln(46 + i * 56, 88, 46 + i * 76, 140, '#64748b', 3, ' stroke-dasharray="6 6" class="pair"');
    return fig(220, s + row(6, 46, 56, 66, function (x, y) { return rabbit(x, y, 1); }) + row(5, 46, 76, 172, function (x, y) { return carrot(x, y, 1); }), 'Hàng trên là thỏ, hàng dưới là cà rốt đặt thưa hơn, có dây nối từng cặp.', 'Rabbits in the top row, carrots more spread out below, joined in pairs.');
  })();
  FIG.plates = (function () {
    var s = '<ellipse cx="84" cy="104" rx="68" ry="56" fill="#fff" stroke="#64748b" stroke-width="3"/><ellipse cx="302" cy="104" rx="86" ry="86" fill="#fff" stroke="#64748b" stroke-width="3"/>';
    [0, 1, 2].forEach(function (i) { s += '<g data-side="left">' + berry(52 + i * 32, 86, 1) + berry(52 + i * 32, 124, 1) + '</g>'; });
    [[302, 42], [250, 74], [354, 74], [250, 134], [354, 134], [302, 164]].forEach(function (p) { s += '<g data-side="right">' + berry(p[0], p[1], 1) + '</g>'; });
    return fig(208, s + box(161, 82, 46, 46, '#fef9c3', INK, 8, ' stroke-dasharray="7 6"') + tx(184, 115, '?', 30), 'Hai đĩa dâu tây, đĩa trái xếp sát nhau, đĩa phải xếp thưa. Ở giữa là ô trống.', 'Two plates of strawberries, close together on the left, spread out on the right. An empty box in between.');
  })();
  FIG.eggs = (function () {
    var tray = function (x) { return path('M' + x + ' 116 H' + (x + 176) + ' L' + (x + 158) + ' 178 H' + (x + 18) + ' Z', '#fde68a', '#a16207', 3); };
    var s = tray(14) + tray(210);
    s += '<g data-side="left">' + row(4, 48, 36, 62, egg) + row(3, 66, 36, 98, egg) + '</g><g data-side="right">' + row(5, 242, 28, 62, egg) + row(4, 256, 28, 98, egg) + '</g>';
    return fig(200, s, 'Hai rổ trứng, một rổ bên trái, một rổ bên phải.', 'Two baskets of eggs, one on the left and one on the right.');
  })();
  FIG.hats = (function () {
    var s = '', i;
    for (i = 0; i < 4; i++) s += ln(44 + i * 52, 108, 44 + i * 52, 142, '#64748b', 3, ' stroke-dasharray="6 6" class="pair"');
    return fig(200, s + row(7, 44, 52, 66, function (x, y) { return kid(x, y, 1, '#fbbf24'); }) + row(4, 44, 52, 168, function (x, y) { return hat(x, y, 1); }), 'Một hàng bạn nhỏ, ở dưới là một hàng mũ, có dây nối mỗi bạn với một mũ.', 'A row of children with a row of hats below, each hat joined to one child.');
  })();
  FIG.bond9 = fig(226, bond(200, 40, 9, 5, '?') + row(9, 56, 36, 190, function (x, y, i) { return bead(x, y, i, 5); }), 'Sơ đồ tách số: 9 ở trên, 5 và dấu hỏi ở dưới. Bên dưới là dây hạt đỏ và xanh.', 'A number bond: 9 on top, 5 and a question mark below. Under it, red and blue beads.');
  FIG.bond10 = fig(226, bond(200, 40, 10, 7, 2) + row(10, 38, 36, 190, function (x, y, i) { return bead(x, y, i, 7); }), 'Sơ đồ của Lan: 10 ở trên, 7 và 2 ở dưới. Bên dưới là dây hạt đỏ và xanh.', 'Lan\'s number bond: 10 on top, 7 and 2 below. Under it, red and blue beads.');
  FIG.coop = fig(220, sw(200, 38, 'Có 8 con gà', '8 chickens in all', 28) + path('M22 108 L100 62 L178 108 Z', '#dc2626', '#7f1d1d', 3) + box(34, 108, 132, 84, '#fdba74', '#9a3412', 0) + box(74, 126, 52, 66, '#fff7ed', '#9a3412', 4) + tx(100, 172, '?', 36) + ln(16, 194, 384, 194, '#65a30d', 5) + row(3, 226, 64, 164, function (x, y) { return chick(x, y, 1); }), 'Chuồng gà đóng cửa có dấu hỏi, vài con gà đứng ngoài sân. Chữ ghi: có 8 con gà.', 'A closed coop with a question mark, some chickens in the yard. The label says: 8 chickens in all.');
  FIG.bags = (function () {
    var s = '', put = function (cx, list, k) { s += path('M' + (cx - 48) + ' 50 H' + (cx + 48) + ' L' + (cx + 56) + ' 168 H' + (cx - 56) + ' Z', '#e0f2fe', '#0369a1', 3) + path('M' + (cx - 20) + ' 50 q20 -34 40 0', 'none', '#0369a1', 4) + '<g data-bag="' + k + '">' + list.map(function (p) { return sweet(cx + p[0], 110 + p[1]); }).join('') + '</g>'; };
    var five = [[-28, -28], [28, -28], [0, 2], [-28, 32], [28, 32]], four = [[-24, -24], [24, -24], [-24, 28], [24, 28]];
    put(70, five, 1); put(200, four, 2); put(330, five, 3);
    return fig(190, s, 'Ba túi kẹo đặt cạnh nhau, nhìn thấy kẹo bên trong.', 'Three see-through bags of sweets side by side.');
  })();
  FIG.wire = fig(190, ln(14, 134, 306, 134, '#334155', 4) + '<g data-side="wire">' + row(7, 44, 39, 119, function (x, y) { return bird(x, y, 0.64); }) + '</g><g data-side="fly">' + bird(300, 40, 0.95, 1) + bird(358, 66, 0.95, 1) + '</g>' + arr(328, 88, 304, 116), 'Một hàng chim đậu trên dây, thêm mấy con đang bay tới.', 'A row of birds on a wire, and some more flying in.');
  FIG.line9 = (function () {
    var s = arr(20, 124, 388, 124, INK), i, x;
    for (i = 0; i <= 10; i++) { x = 36 + i * 33; s += ln(x, 116, x, 132, INK, 3, ' data-tick="' + i + '"') + tx(x, 162, i, 24); }
    return fig(180, s + frog(36 + 9 * 33, 98, 1) + arr(302, 60, 258, 60, '#166534') + sw(196, 69, '3 bước', '3 hops', 28), 'Tia số từ 0 đến 10. Con ếch ở số 9, mũi tên chỉ sang trái ghi 3 bước.', 'A number line from 0 to 10. The frog is at 9, an arrow to the left says 3 hops.');
  })();
  FIG.bond8 = fig(166, bond(200, 42, 8, 6, 2), 'Sơ đồ tách số: 8 ở trên, 6 và 2 ở dưới.', 'A number bond: 8 on top, 6 and 2 below.');
  FIG.cars = (function () {
    var s = box(14, 20, 212, 160, '#e2e8f0', '#64748b', 10);
    [0, 1, 2].forEach(function (i) { s += '<g data-side="in">' + car(54 + i * 66, 66, '#93c5fd') + car(54 + i * 66, 138, '#93c5fd') + '</g>'; });
    [[288, 66], [354, 66], [288, 138], [354, 138]].forEach(function (p) { s += '<g data-side="out">' + car(p[0], p[1], '#fca5a5') + '</g>'; });
    return fig(200, s + arr(232, 102, 382, 102), 'Bãi xe có một số xe còn đỗ, một số xe đang chạy ra theo mũi tên.', 'A car park with some cars still parked and some driving out along the arrow.');
  })();

  var COUNT = [
    q('m1-n10-count-de1', 'compute', 'm1-numbers-10', 0, 'Có mấy con gà con?', 'How many chicks are there?', [
      o('9 con', '9 chicks', 'Đúng rồi! Hàng trên 5 con, đếm tiếp hàng dưới.', 'Right! Five on top, then count on along the bottom.', pn(9)),
      o('8 con', '8 chicks', 'Số này đếm sót một con. Con chạm từng con rồi đếm lại nhé.', 'This count misses one. Touch each chick and count again.', pn(8)) // lỗi: đếm sót
    ], 'Mỗi con gà đếm một lần. Số cuối cùng là số gà.', 'Count each chick once. The last number is how many.', FIG.chicks),
    q('m1-n10-count-de2', 'explain', 'm1-numbers-10', 1, 'Cành nào có 0 con chim?', 'Which branch has 0 birds?', [
      o('Cành dưới', 'Lower branch', 'Đúng rồi! Cành này không có con chim nào.', 'Right! There is no bird on this branch.', branches(1)),
      o('Cành trên', 'Upper branch', 'Cành này có một con chim đang đậu. Số 0 là không có con nào.', 'One bird is sitting here. Zero means none at all.', branches(0)) // lỗi: nhầm 0 với 1
    ], 'Không có con nào thì ghi số 0.', 'When there are none, we write 0.', FIG.branches),
    q('m1-n10-apply-de1', 'compute', 'm1-numbers-10', 1, 'Có 6 bạn, thêm 1 bạn tới. Có mấy bạn?', '6 children, then 1 more comes. How many now?', [
      o('7 bạn', '7 children', 'Đúng rồi! Thêm một thì đếm tiếp một số.', 'Right! One more means count on one number.', pn(7)),
      o('6 bạn', '6 children', 'Số này chưa tính bạn áo xanh. Con đếm cả bạn mới tới nhé.', 'This leaves out the child in green. Count the new child too.', pn(6)) // lỗi: quên vật thêm vào
    ], 'Thêm 1 thì con đọc số đứng ngay sau.', 'For 1 more, say the very next number.', FIG.kids),
    q('m1-n10-apply-de2', 'find-error', 'm1-numbers-10', 0, 'Na đếm sót một con bướm. Có tất cả mấy con?', 'Na missed one butterfly. How many are there in all?', [
      o('8 con', '8 of them', 'Đúng rồi! Con đếm tiếp con bướm chưa có số.', 'Right! Count on for the one with no number.', pn(8)),
      o('7 con', '7 of them', 'Đây là số Na đếm được. Con tìm con bướm chưa có số nhé.', 'That is what Na counted. Find the butterfly with no number.', pn(7)) // lỗi: lấy luôn số đếm sót
    ], 'Vật để lộn xộn thì đánh dấu từng cái để không sót.', 'When things are scattered, mark each one so none is missed.', FIG.butterflies),
    q('m1-cm-pair-de1', 'explain', 'm1-compare', 0, 'Thỏ hay cà rốt nhiều hơn?', 'Are there more rabbits or more carrots?', [
      o('Thỏ nhiều hơn', 'More rabbits', 'Đúng rồi! Nối hết cặp vẫn thừa một con thỏ.', 'Right! After pairing, one rabbit is left over.', pic(rabbit(80, 72, 1.7), 'Một con thỏ.', 'A rabbit.')),
      o('Cà rốt nhiều hơn', 'More carrots', 'Hàng cà rốt dài hơn vì đặt thưa. Con xem bên nào còn thừa nhé.', 'That row is longer because it is spread out. See which side has one left over.', pic(carrot(80, 62, 1.7), 'Một củ cà rốt.', 'A carrot.')) // lỗi: nhìn hàng dài
    ], 'Nối từng cặp. Bên còn thừa là bên nhiều hơn.', 'Join them in pairs. The side with some left over has more.', FIG.rabbits),
    q('m1-cm-pair-de2', 'explain', 'm1-compare', 1, 'So số quả dâu. Ô trống điền dấu nào?', 'Compare the strawberries. Which sign goes in the box?', [
      o('Dấu =', 'Sign =', 'Đúng rồi! Hai đĩa có số quả bằng nhau.', 'Right! Both plates have the same number.', pt('=', 64, 'Dấu bằng.', 'An equals sign.')),
      o('Dấu <', 'Sign <', 'Đĩa phải to hơn thôi. Con đếm số quả ở từng đĩa nhé.', 'The right plate is only bigger. Count the fruit on each plate.', pt('&lt;', 64, 'Dấu bé hơn.', 'A less-than sign.')) // lỗi: xếp thưa trông nhiều hơn
    ], 'Xếp thưa hay sát nhau, con đếm rồi mới so sánh.', 'Spread out or close together, count first, then compare.', FIG.plates),
    q('m1-cm-apply-de1', 'real-world', 'm1-compare', 0, 'Rổ nào có ít trứng hơn?', 'Which basket has fewer eggs?', [
      o('Rổ trái', 'Left one', 'Đúng rồi! Đếm hai rổ thì rổ này ít hơn.', 'Right! Count both, and this one has fewer.', baskets(0)),
      o('Rổ phải', 'Right one', 'Rổ này nhiều hơn. Đề hỏi rổ ít hơn, con đếm lại hai rổ nhé.', 'This one has more. We want fewer, so count both again.', baskets(1)) // lỗi: chọn bên nhiều hơn
    ], 'Đếm từng rổ rồi so hai số. Số bé hơn là ít trứng hơn.', 'Count each basket and compare. The smaller number means fewer eggs.', FIG.eggs),
    q('m1-cm-apply-de2', 'real-world', 'm1-compare', 1, 'Mỗi bạn đội một mũ. Còn thiếu mấy cái mũ?', 'One hat for each child. How many hats are missing?', [
      o('3 cái', '3 hats', 'Đúng rồi! Đó là số bạn chưa có mũ.', 'Right! That is how many children have no hat.', pn(3)),
      o('4 cái', '4 hats', 'Đây là số mũ đang có. Con đếm các bạn chưa được nối dây nhé.', 'Those are the hats we have. Count the children with no line.', pn(4)) // lỗi: lấy số mũ đã có
    ], 'Nối mỗi bạn với một mũ, rồi đếm số bạn còn thừa.', 'Join each child to a hat, then count the children left over.', FIG.hats)
  ];

  var OPS = [
    q('m1-pw-split-de1', 'compute', 'm1-part-whole', 1, '9 gồm 5 và mấy?', '9 is 5 and how many?', [
      o('5 và 4', '5 and 4', 'Đúng rồi! Gộp hạt đỏ và hạt xanh lại thì đủ 9.', 'Right! The red and blue beads together make 9.', pt('5 và 4', 36, '5 và 4', '5 and 4')),
      o('5 và 5', '5 and 5', 'Gộp hai phần này thì nhiều hơn 9. Con đếm số hạt xanh nhé.', 'Those two parts make more than 9. Count the blue beads.', pt('5 và 5', 36, '5 và 5', '5 and 5')) // lỗi: tưởng hai phần phải bằng nhau
    ], 'Một phần là hạt đỏ, phần kia là hạt xanh.', 'One part is the red beads, the other is the blue beads.', FIG.bond9),
    q('m1-pw-split-de2', 'find-error', 'm1-part-whole', 0, 'Lan nói 10 gồm 7 và 2. Lan nói đúng không?', 'Lan says 10 is 7 and 2. Is Lan right?', [
      o('Sai rồi', 'Wrong', 'Đúng rồi! 7 và 2 gộp lại chưa đủ 10.', 'Yes! 7 and 2 together do not reach 10.', CROSS),
      o('Đúng rồi', 'Right', 'Con đếm số hạt xanh trên dây, rồi so với số Lan nói nhé.', 'Count the blue beads and compare with what Lan says.', TICK) // lỗi: không gộp lại để thử
    ], '7 cần thêm 3 mới đủ 10. Gộp hai phần lại để thử.', '7 needs 3 more to make 10. Put the parts together to check.', FIG.bond10),
    q('m1-pw-apply-de1', 'real-world', 'm1-part-whole', 0, 'Có 8 con gà, 3 con ngoài sân. Trong chuồng có mấy con?', '8 chickens, 3 are outside. How many are in the coop?', [
      o('5 con', '5 inside', 'Đúng rồi! Phần ngoài sân và phần trong chuồng gộp lại là 8.', 'Right! Outside and inside together make 8.', pn(5)),
      o('8 con', '8 inside', 'Đây là tất cả đàn gà. Con bớt mấy con đang ở ngoài sân nhé.', 'That is the whole flock. Take away the ones outside.', pn(8)) // lỗi: lấy cả tổng
    ], '8 tách thành 3 và 5: 3 con ngoài sân, 5 con trong chuồng.', '8 splits into 3 and 5: 3 outside and 5 in the coop.', FIG.coop),
    q('m1-pw-apply-de2', 'real-world', 'm1-part-whole', 1, 'Lấy hai túi nào để có 10 cái kẹo?', 'Which two bags make 10 sweets?', [
      o('5 và 5', '5 and 5', 'Đúng rồi! Hai túi này gộp lại vừa đủ.', 'Right! These two bags make just enough.', pt('5 và 5', 36, '5 và 5', '5 and 5')),
      o('5 và 4', '5 and 4', 'Hai túi này gộp lại còn thiếu một cái. Con thử hai túi khác nhé.', 'These two are one short. Try another pair.', pt('5 và 4', 36, '5 và 4', '5 and 4')) // lỗi: gộp thiếu 1
    ], 'Đếm kẹo từng túi, rồi tìm hai số gộp lại được 10.', 'Count each bag, then find two numbers that make 10.', FIG.bags),
    q('m1-as-ops-de1', 'explain', 'm1-add-sub-10', 0, '7 con chim, 2 con nữa bay tới. Chọn phép tính nào?', '7 birds, and 2 more fly in. Which sum fits?', [
      o('7 + 2', '7 + 2', 'Đúng rồi! Bay tới là thêm vào, làm phép cộng.', 'Right! Flying in means more, so we add.', pt('7 + 2', 42)),
      o('7 − 2', '7 − 2', 'Dấu trừ là bớt đi. Con xem chim bay tới hay bay đi nhé.', 'Minus means take away. Are the birds coming or leaving?', pt('7 − 2', 42)) // lỗi: nhầm thêm với bớt
    ], 'Thêm vào thì cộng, bớt đi thì trừ.', 'Add when more come. Subtract when some go.', FIG.wire),
    q('m1-as-ops-de2', 'compute', 'm1-add-sub-10', 1, 'Ếch ở số 9, nhảy lùi 3 bước. Ếch đến số mấy?', 'The frog is at 9 and hops back 3. Where does it land?', [
      o('Số 6', 'At 6', 'Đúng rồi! Nhảy lùi là phép trừ: 9 − 3.', 'Right! Hopping back is subtracting: 9 − 3.', pn(6)),
      o('Số 7', 'At 7', 'Cách này đếm cả số 9 là một bước. Con đếm từ bước nhảy đầu tiên nhé.', 'This counts 9 as a hop. Start counting at the first jump.', pn(7)) // lỗi: đếm cả chỗ đứng
    ], 'Đếm bước nhảy, không đếm chỗ ếch đang đứng.', 'Count the hops, not the place where the frog starts.', FIG.line9),
    q('m1-as-apply-de1', 'explain', 'm1-add-sub-10', 1, '8 gồm 6 và 2. Phép tính nào đúng?', '8 is 6 and 2. Which one is right?', [
      o('8 − 2 = 6', '8 − 2 = 6', 'Đúng rồi! Bớt một phần thì còn phần kia.', 'Right! Take away one part and the other is left.', pt('8 − 2 = 6', 30)),
      o('2 − 8 = 6', '2 − 8 = 6', 'Có 2 mà bớt 8 thì không đủ. Con bắt đầu từ số ở trên nhé.', 'You cannot take 8 from 2. Start from the number on top.', pt('2 − 8 = 6', 30)) // lỗi: đổi chỗ phép trừ
    ], 'Phép trừ bắt đầu từ số to nhất, là số có cả hai phần.', 'Subtracting starts from the biggest number, the one with both parts.', FIG.bond8),
    q('m1-as-apply-de2', 'real-world', 'm1-add-sub-10', 0, 'Bãi có 10 xe, 4 xe chạy ra. Còn mấy xe?', '10 cars are parked and 4 drive out. How many are left?', [
      o('6 xe', '6 cars', 'Đúng rồi! Chạy ra là bớt đi: 10 − 4.', 'Right! Driving out means taking away: 10 − 4.', pn(6)),
      o('7 xe', '7 cars', 'Số này chưa bớt đủ xe. Con đếm lại các xe còn trong bãi nhé.', 'This does not take away enough. Count the cars still parked.', pn(7)) // lỗi: đếm lùi cả số 10
    ], 'Bớt đi thì làm phép trừ. Thử lại: 6 + 4 = 10.', 'Taking away means subtract. Check: 6 + 4 = 10.', FIG.cars)
  ];

  /** Bộ vẽ dùng chung cho drills/toan1-ung-dung-1.js (nạp sau tệp này). */
  KL.toan1Ve = { o: o, q: q, lv: lv, g: g, fig: fig, pic: pic, arr: arr, tx: tx, sw: sw, ln: ln, box: box, dot: dot, path: path, row: row, chick: chick, kid: kid, rabbit: rabbit, berry: berry, egg: egg, hat: hat, bead: bead, sweet: sweet, frog: frog, pn: pn, pt: pt, baskets: baskets, TICK: TICK, CROSS: CROSS, INK: INK, SOFT: SOFT };

  KL.toan1OnTapDrills = [
    { id: 'toan1-ot-dem-so-sanh', title: { vi: 'Toán 1 · Đếm và so sánh đến 10', en: 'Maths 1 · Counting and comparing to 10' }, goal: GOAL,
      levels: [lv('m1-n10-count', 'Đếm và số 0', 'Counting and zero'), lv('m1-n10-apply', 'Đếm thêm 1, đếm vật lộn xộn', 'One more, scattered things'), lv('m1-cm-pair', 'Nối cặp và dùng dấu', 'Pairing and signs'), lv('m1-cm-apply', 'So sánh hai nhóm đồ vật', 'Comparing two groups')],
      questions: COUNT },
    { id: 'toan1-ot-tach-gop-cong-tru', title: { vi: 'Toán 1 · Tách, gộp và cộng, trừ đến 10', en: 'Maths 1 · Parts, adding and subtracting to 10' }, goal: GOAL,
      levels: [lv('m1-pw-split', 'Tách và gộp một số', 'Splitting and joining a number'), lv('m1-pw-apply', 'Tách, gộp đồ vật', 'Splitting and joining things'), lv('m1-as-ops', 'Cộng là thêm, trừ là bớt', 'Adding and taking away'), lv('m1-as-apply', 'Ba số và bài toán thêm, bớt', 'Three numbers and story sums')],
      questions: OPS }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan1: KL.toan1OnTapDrills };
})(typeof window !== 'undefined' ? window : globalThis);

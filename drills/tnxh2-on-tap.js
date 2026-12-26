/* Ôn tập kĩ năng Tự nhiên và Xã hội 2: 2 bài lessons/s2-*, mỗi bài 2 kĩ năng, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 8 câu, 1 bộ.
 * Câu, tình huống và hình tự soạn, chỉ dùng điều đã dạy trong bài gốc. Chưa đối chiếu SGK.
 * js/skill-map.js lúc soạn CHƯA có kĩ năng nào cho s2-*: 4 mã s2-hb-*, s2-se-* ở đây là mã đề xuất.
 * Tệp THUẦN DỮ LIỆU: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm; mỗi câu 3 đáp án như bài lớp 2.
 * Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện của đáp án đúng (0 = A, 1 = B, 2 = C).
 * Hình con vật, quần áo vẽ cùng nét với widget của bài gốc (lessons/s2-habitats, lessons/s2-seasons).
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh2-on-tap.test.js.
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

  /* Nét vẽ quanh gốc (0, 0), lấy từ widget của bài gốc. */
  var ART = {
    fish: '<path d="M30,0 L56,-22 L50,0 L56,22 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/><path d="M-16,-19 Q2,-42 20,-18 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-4" cy="0" rx="42" ry="22" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><path d="M-14,8 Q6,8 16,22 Q-2,22 -14,8 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/><path d="M-22,-15 Q-13,0 -22,15" stroke="#0369a1" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0,-8 q6,4 0,8 M12,-8 q6,4 0,8" stroke="#0369a1" stroke-width="2" fill="none" opacity=".6"/><circle cx="-33" cy="-5" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="-34.25" cy="-5" r="2.75" fill="#1e293b"/><path d="M-45,4 L-38,4" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>',
    shrimp: '<path d="M-52,-14 Q-74,-40 -40,-46 M-50,-10 Q-80,-24 -62,-44" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-26,-6 l-4,16" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/><path d="M-12,-6 l-4,16" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/><path d="M2,-6 l-4,16" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/><path d="M16,-6 l-4,16" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/><path d="M-46,-4 C-26,-30 18,-28 34,-2 C42,12 36,26 22,30" stroke="#9a3412" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M-46,-4 C-26,-30 18,-28 34,-2 C42,12 36,26 22,30" stroke="#fb923c" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M-24,-22 q4,10 0,20" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M-8,-26 q4,10 0,20" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M8,-25 q4,10 0,20" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M22,-18 q4,10 0,20" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M32,-4 q4,10 0,20" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M22,30 L6,42 L18,46 L24,38 L30,48 L38,40 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/><path d="M-56,-6 L-46,-2" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/><circle cx="-44" cy="-12" r="4" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="-45" cy="-12" r="2.2" fill="#1e293b"/>',
    crab: '<path d="M-26,8 L-46,12 L-52,26" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M26,8 L46,12 L52,26" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26,14 L-46,21 L-52,34" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M26,14 L46,21 L52,34" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26,20 L-46,30 L-52,42" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M26,20 L46,30 L52,42" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26,-6 L-40,-22" stroke="#7f1d1d" stroke-width="5" stroke-linecap="round"/><path d="M-40,-22 m-11,0 a11,11 0 1,1 22,0 l-11,-2 z" fill="#ef4444" stroke="#7f1d1d" stroke-width="3" transform="rotate(-20 -40 -22)"/><path d="M-8,-14 L-10,-26" stroke="#7f1d1d" stroke-width="3"/><circle cx="-10" cy="-28" r="4" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="-11" cy="-28" r="2.2" fill="#1e293b"/><path d="M26,-6 L40,-22" stroke="#7f1d1d" stroke-width="5" stroke-linecap="round"/><path d="M40,-22 m-11,0 a11,11 0 1,1 22,0 l-11,-2 z" fill="#ef4444" stroke="#7f1d1d" stroke-width="3" transform="rotate(20 40 -22)"/><path d="M8,-14 L10,-26" stroke="#7f1d1d" stroke-width="3"/><circle cx="10" cy="-28" r="4" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="9" cy="-28" r="2.2" fill="#1e293b"/><ellipse cx="0" cy="4" rx="32" ry="20" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><path d="M-14,14 Q0,20 14,14" stroke="#7f1d1d" stroke-width="2.5" fill="none"/>',
    hen: '<path d="M0,26 L0,38 M0,38 l-9,6 M0,38 l0,8 M0,38 l9,6" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M18,26 L18,38 M18,38 l-9,6 M18,38 l0,8 M18,38 l9,6" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M34,-4 Q58,-30 50,4 Q60,-8 54,16 Z" fill="#7c2d12" stroke="#7c2d12" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="10" cy="6" rx="32" ry="23" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/><path d="M0,0 Q14,-6 26,6 Q14,16 2,10 Z" fill="#9a3412" stroke="#7c2d12" stroke-width="2"/><circle cx="-22" cy="-18" r="14" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/><path d="M-32,-30 q3,-12 8,-3 q4,-12 9,-2 q5,-9 7,3 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/><path d="M-35,-20 L-48,-15 L-35,-11 Z" fill="#f59e0b" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/><path d="M-34,-10 q-2,10 4,10 q4,-4 2,-10 Z" fill="#dc2626"/><circle cx="-25" cy="-21" r="3.5" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="-25.875" cy="-21" r="1.9250000000000003" fill="#1e293b"/>',
    cat: '<path d="M30,34 Q58,30 52,0 Q50,-12 42,-8" stroke="#9a3412" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M30,34 Q58,30 52,0 Q50,-12 42,-8" stroke="#fb923c" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="8" cy="16" rx="28" ry="26" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><ellipse cx="-4" cy="40" rx="9" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/><ellipse cx="18" cy="40" rx="9" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/><path d="M-26,-26 L-24,-48 L-10,-34 Z M10,-34 L24,-48 L26,-26 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-20" r="22" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><path d="M-6,-44 l2,8 M2,-44 l0,8" stroke="#9a3412" stroke-width="2.5"/><ellipse cx="-8" cy="-22" rx="3.5" ry="5" fill="#1e293b"/><ellipse cx="8" cy="-22" rx="3.5" ry="5" fill="#1e293b"/><path d="M-3,-13 L3,-13 L0,-9 Z" fill="#f472b6"/><path d="M0,-9 q-4,5 -8,2 M0,-9 q4,5 8,2" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M-10,-11 L-34,-14 M-10,-8 L-34,-4 M10,-11 L34,-14 M10,-8 L34,-4" stroke="#9a3412" stroke-width="1.5"/>',
    coat: '<path d="M-14,-34 L14,-34 L36,-22 L44,20 L32,22 L28,-6 L28,36 L-28,36 L-28,-6 L-32,22 L-44,20 L-36,-22 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/><path d="M0,-30 V36" stroke="#7f1d1d" stroke-width="3"/><circle cx="6" cy="-10" r="3" fill="#fde68a"/><circle cx="6" cy="6" r="3" fill="#fde68a"/><circle cx="6" cy="22" r="3" fill="#fde68a"/><path d="M-16,-34 Q0,-24 16,-34 L16,-28 Q0,-18 -16,-28 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>',
    tshirt: '<path d="M-14,-30 Q0,-20 14,-30 L40,-18 L32,0 L22,-6 L22,32 L-22,32 L-22,-6 L-32,0 L-40,-18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>',
    raincoat: '<path d="M-16,-30 Q-18,-50 0,-52 Q18,-50 16,-30 L38,30 L-38,30 Z" fill="#22c55e" stroke="#166534" stroke-width="3" stroke-linejoin="round"/><path d="M-10,-34 Q0,-44 10,-34" stroke="#166534" stroke-width="3" fill="#bbf7d0"/><path d="M0,-28 V30" stroke="#166534" stroke-width="3"/><circle cx="-6" cy="-6" r="3" fill="#fff"/><circle cx="-6" cy="12" r="3" fill="#fff"/>'
  };
  function animal(k, x, y, s) { return g(x, y, s, ART[k], k); }
  function garment(k, x, y, s) { return g(x, y, s, ART[k], k); }
  function sun(x, y, r) {
    var s = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += ln(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), x + Math.cos(a) * (r + 14), y + Math.sin(a) * (r + 14), '#f59e0b', 4); }
    return s + dot(x, y, r, '#fbbf24', '#f59e0b');
  }
  function cloud(x, y, s) { return g(x, y, s, path('M-40 14 Q-52 14 -50 0 Q-48 -14 -32 -12 Q-28 -32 -6 -30 Q12 -42 28 -24 Q48 -26 48 -6 Q58 4 48 14 Z', '#cbd5e1', '#64748b', 3)); }
  function rain(x, y) { return [0, 1, 2, 3, 4].map(function (i) { return ln(x - 34 + i * 18, y + (i % 2) * 10, x - 40 + i * 18, y + 18 + (i % 2) * 10, '#2563eb', 4); }).join(''); }
  function wind(x, y, s) { return g(x, y, s, path('M-30 -14 H14 Q28 -14 26 -26 Q22 -36 12 -30 M-30 0 H28 M-30 14 H10 Q24 14 22 26 Q18 36 8 30', 'none', '#64748b', 4)); }
  function coconut(x, y, s) {
    return g(x, y, s, path('M-4 0 Q-10 -60 6 -118 L14 -116 Q2 -60 8 0 Z', '#a16207', '#78350f', 2) + path('M10 -118 Q-24 -140 -54 -110 Q-24 -124 10 -118 Z M10 -118 Q44 -140 70 -108 Q40 -124 10 -118 Z M10 -118 Q-8 -150 -30 -150 Q-6 -138 10 -118 Z M10 -118 Q30 -152 52 -146 Q26 -136 10 -118 Z', '#16a34a', '#166534', 2));
  }
  function bare(x, y, s) { return g(x, y, s, box(-7, -76, 14, 76, '#92400e', '#78350f', 0) + path('M0 -70 L-30 -110 M0 -76 L26 -118 M-16 -92 L-36 -96 M14 -100 L36 -104 M0 -76 V-128', 'none', '#78350f', 6)); }
  function leaf(x, y, a) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')" data-part="leaf">' + path('M0 -13 Q11 -4 0 12 Q-11 -4 0 -13 Z', '#f59e0b', '#92400e', 2) + '</g>'; }
  /** Bảng: chữ nằm giữa ô. */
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

  var FIG = {}, YES = ['có', 'yes'], NO = ['không', 'no'], SKY = '#e0f2fe';
  FIG.animals = fig(250, animal('fish', 72, 56, 0.9) + sw(72, 114, 'cá', 'fish', 26) + animal('shrimp', 206, 46, 0.8) + sw(206, 114, 'tôm', 'shrimp', 26) + animal('crab', 336, 48, 0.8) + sw(336, 114, 'cua', 'crab', 26) +
    animal('hen', 138, 170, 0.85) + sw(138, 238, 'gà', 'hen', 26) + animal('cat', 270, 172, 0.85) + sw(270, 238, 'mèo', 'cat', 26), 'Năm con vật: cá, tôm, cua, gà, mèo.', 'Five animals: a fish, a shrimp, a crab, a hen and a cat.');
  FIG.foot = fig(210, g(200, 92, 2.1, path('M0 -34 V0', 'none', '#9a3412', 9) + path('M0 0 L-34 32 Q-17 28 0 42 Q17 28 34 32 Z', '#fdba74', '#9a3412', 2.5, ' data-part="web"') + path('M0 0 L-34 32 M0 0 V42 M0 0 L34 32', 'none', '#c2410c', 6)), 'Một bàn chân có da mỏng nối các ngón với nhau.', 'A foot with thin skin joining the toes.');
  FIG.places = fig(212, table([10, 98, 216, 306, 390], [['Nơi', 'Place'], ['Thức ăn', 'Food'], ['Nước', 'Water'], ['Chỗ ở', 'Home']], [['A', YES, NO, YES], ['B', YES, YES, YES], ['C', NO, YES, YES]]), 'Bảng ba nơi. A: có thức ăn, không có nước, có chỗ ở. B: có thức ăn, có nước, có chỗ ở. C: không có thức ăn, có nước, có chỗ ở.', 'A table of three places. A: food, no water, a home. B: food, water, a home. C: no food, water, a home.');
  FIG.lake = fig(210, box(4, 4, 392, 90, SKY, 'none', 12) + box(4, 94, 392, 112, '#bbf7d0', 'none', 0) + '<ellipse cx="112" cy="150" rx="98" ry="42" fill="#7dd3fc" stroke="#0284c7" stroke-width="3"/>' + animal('fish', 100, 152, 0.7) +
    g(248, 148, 1, path('M-18 -22 L0 -40 L18 -22 V28 H-18 Z', '#ffffff', '#334155', 3) + path('M-18 -22 H18', 'none', '#334155', 3) + box(-18, -8, 36, 18, '#60a5fa', '#334155', 0) + ln(6, -34, 12, -58, '#ef4444', 4)) +
    g(342, 142, 1.3, path('M-16 -18 H16 L12 24 H-12 Z', '#16a34a', '#14532d', 3) + box(-20, -26, 40, 8, '#15803d', '#14532d', 3)), 'Bờ hồ có cá bơi, một vỏ hộp sữa và một cái thùng rác.', 'A lake with a fish, an empty milk carton and a rubbish bin.');
  FIG.south = fig(200, box(14, 16, 150, 168, '#e2e8f0', INK, 10) + coconut(112, 178, 0.72) + cloud(72, 62, 0.8) + rain(74, 84) + arr(178, 100, 226, 100) + box(238, 16, 148, 168, '#fef9c3', INK, 10, ' stroke-dasharray="8 7"') + tx(312, 122, '?', 64), 'Tranh trái có mây mưa và cây dừa, mũi tên chỉ sang ô có dấu hỏi.', 'The left picture has a rain cloud and a coconut palm. An arrow points to a box with a question mark.');
  FIG.autumn = fig(220, box(4, 4, 392, 170, SKY, 'none', 12) + box(4, 174, 392, 42, '#bbf7d0', 'none', 0) + box(190, 104, 20, 80, '#92400e', '#78350f', 0) + dot(200, 72, 48, '#f59e0b', '#b45309') + dot(158, 92, 28, '#fbbf24', '#b45309') + dot(242, 92, 28, '#fbbf24', '#b45309') +
    leaf(104, 104, 40) + leaf(130, 156, -50) + leaf(284, 142, 70) + leaf(308, 88, -30) + leaf(88, 198, 85) + leaf(256, 200, 100) + leaf(330, 196, 80), 'Cây có tán lá vàng, nhiều chiếc lá đang rơi.', 'A tree with yellow leaves, many of them falling.');
  FIG.clothes = fig(206, [['coat', 72, 1.15], ['raincoat', 200, 1.1], ['tshirt', 328, 1.25]].map(function (c, i) { return garment(c[0], c[1], c[0] === 'raincoat' ? 88 : 78, c[2]) + dot(c[1], 172, 20, '#fef08a') + tx(c[1], 181, i + 1, 26); }).join(''), 'Ba món đồ: áo 1 là áo khoác dày, áo 2 là áo mưa, áo 3 là áo thun.', 'Three tops: 1 is a thick coat, 2 is a raincoat, 3 is a T-shirt.');
  FIG.trip = fig(216, box(14, 14, 160, 150, '#cbd5e1', INK, 10) + bare(120, 156, 0.85) + wind(58, 84, 0.9) + arr(182, 90, 220, 90) + box(228, 14, 158, 150, '#bae6fd', INK, 10) + sun(270, 58, 18) + coconut(330, 156, 0.72) + sw(94, 196, 'Miền Bắc', 'The North', 26) + sw(307, 196, 'Miền Nam', 'The South', 26), 'Miền Bắc cây trụi lá, có gió. Mũi tên chỉ sang miền Nam có nắng và cây dừa.', 'The North has a bare tree and wind. An arrow points to the South with sunshine and a coconut palm.');

  var ALL = [
    q('s2-hb-home-de1', 'explain', 's2-habitats', 0, 'Nhóm nào gồm ba con đều sống dưới nước?', 'In which group do all three animals live in water?', [
      o('Cá, tôm, cua', 'Fish, shrimp, crab', 'Đúng rồi! Cả ba con đều sống dưới nước.', 'Right! All three live in water.'),
      o('Cá, gà, cua', 'Fish, hen, crab', 'Gà sống trên cạn. Con xem từng con trong nhóm nhé.', 'A hen lives on land. Check each animal in the group.'), // lỗi: chỉ xem con đầu và con cuối
      o('Mèo, tôm, cá', 'Cat, shrimp, fish', 'Mèo sống trên cạn. Con tìm nhóm không có con nào ở trên cạn nhé.', 'A cat lives on land. Find a group with no land animals.') // lỗi: bỏ qua con đầu
    ], 'Tôm và cua không phải là cá, nhưng cũng sống dưới nước.', 'Shrimps and crabs are not fish, but they live in water too.', FIG.animals),
    q('s2-hb-home-de2', 'real-world', 's2-habitats', 1, 'Một con vật có bàn chân như trong hình. Nơi nào hợp với nó nhất?', 'An animal has feet like this. Which place suits it best?', [
      o('Nơi có ao, hồ', 'Near a big pond', 'Đúng rồi! Chân có màng đẩy nước rất giỏi.', 'Right! Webbed feet push water very well.'),
      o('Trên ngọn cây', 'Up in a tall tree', 'Con nhìn da nối giữa các ngón chân. Chân như vậy giúp leo cây hay giúp bơi?', 'Look at the skin between the toes. Does it help with climbing or swimming?'), // lỗi: không xem màng chân
      o('Giữa vườn khô', 'In a dry garden', 'Chân gà có ngón rời mới hợp bới đất vườn. Con xem các ngón chân ở đây có rời nhau không nhé.', 'Hens scratch the soil with separate toes. Are these toes separate?') // lỗi: nhầm với chân gà
    ], 'Cơ thể con vật hợp với nơi sống. Vịt cũng có chân màng để bơi.', 'An animal\'s body fits its home. Ducks have webbed feet for swimming too.', FIG.foot),
    q('s2-hb-keep-de1', 'explain', 's2-habitats', 2, 'Xem bảng. Nơi nào có đủ thứ chim cần để sống?', 'Look at the table. Which place has everything a bird needs to live?', [
      o('Nơi B', 'Place B', 'Đúng rồi! Có thức ăn, nước và chỗ ở.', 'Right! It has food, water and a home.'),
      o('Nơi A', 'Place A', 'Con đọc cột Nước của nơi này nhé. Chim có cần uống nước không?', 'Read the Water column for this place. Does a bird need to drink?'), // lỗi: quên nước
      o('Nơi C', 'Place C', 'Con đọc cột Thức ăn của nơi này nhé. Chim ăn gì để sống?', 'Read the Food column for this place. What would the bird eat?') // lỗi: quên thức ăn
    ], 'Nơi sống phải có đủ thức ăn, nước và chỗ ở.', 'A home for living things must have food, water and shelter.', FIG.places),
    q('s2-hb-keep-de2', 'real-world', 's2-habitats', 0, 'Uống sữa xong ở bờ hồ, con để vỏ hộp ở đâu?', 'You finish your milk by the lake. Where does the carton go?', [
      o('Cho vào thùng rác', 'In the rubbish bin', 'Đúng rồi! Bờ hồ sạch, cá và cây sống khoẻ.', 'Right! A clean lake keeps fish and plants healthy.'),
      o('Để lại trên bờ cỏ', 'On the grassy bank', 'Gió có thể thổi vỏ hộp xuống hồ. Con tìm chỗ dành cho rác nhé.', 'The wind may blow it into the lake. Find the place for rubbish.'), // lỗi: tưởng không vứt xuống nước là được
      o('Thả xuống hồ nước', 'Down in the water', 'Rác làm bẩn nơi sống của cá. Con tìm chỗ dành cho rác nhé.', 'Rubbish makes the fish\'s home dirty. Find the place for rubbish.') // lỗi: làm bẩn nơi sống
    ], 'Giữ sạch bờ hồ và nước hồ là giữ nơi sống của cây và con vật.', 'Keeping the lake clean protects the home of plants and animals.', FIG.lake),
    q('s2-se-know-de1', 'explain', 's2-seasons', 1, 'Ở miền Nam, hết mùa mưa thì đến mùa nào?', 'In the South, which season comes after the rainy season?', [
      o('Mùa khô', 'Dry season', 'Đúng rồi! Lúc đó ít mưa, nắng nhiều.', 'Right! Then there is little rain and lots of sun.'),
      o('Mùa đông', 'Winter', 'Mùa này có ở miền Bắc. Con nhớ lại hai mùa của miền Nam nhé.', 'The North has this season. Think of the two seasons in the South.'), // lỗi: nghĩ cả nước có bốn mùa
      o('Mùa thu', 'Autumn', 'Mùa này có ở miền Bắc. Miền Nam chỉ có hai mùa, con nhớ lại nhé.', 'The North has this season. The South has only two. Think again.') // lỗi: nghĩ cả nước có bốn mùa
    ], 'Miền Nam có hai mùa: mùa mưa và mùa khô.', 'The South has two seasons: rainy and dry.', FIG.south),
    q('s2-se-know-de2', 'real-world', 's2-seasons', 2, 'Hà ở miền Bắc. Trời mát, lá vàng rơi. Lúc này là mùa nào?', 'Ha lives in the North. It is cool and yellow leaves are falling. Which season is it?', [
      o('Mùa thu', 'Autumn', 'Đúng rồi! Trời mát và lá vàng rơi là dấu hiệu của mùa này.', 'Right! Cool days and falling yellow leaves are its signs.'),
      o('Mùa xuân', 'Spring', 'Mùa này trời ấm dần, cây ra lộc. Con xem lá trong hình màu gì nhé.', 'Then it gets warmer and buds appear. What colour are these leaves?'), // lỗi: nhầm hai mùa trời dễ chịu
      o('Mùa hạ', 'Summer', 'Mùa này trời nắng nóng nhất năm. Hà lại thấy trời mát, con chọn lại nhé.', 'That is the hottest time of year. Ha feels cool air. Try again.') // lỗi: nhầm mùa nóng
    ], 'Miền Bắc có bốn mùa. Con nhìn cây và thời tiết để đoán mùa.', 'The North has four seasons. Look at the trees and the weather to tell.', FIG.autumn),
    q('s2-se-wear-de1', 'real-world', 's2-seasons', 0, 'Mùa hạ trời nắng nóng. Con chọn áo số mấy?', 'It is a hot, sunny summer day. Which top do you choose?', [
      o('Áo số 3', 'Number 3', 'Đúng rồi! Áo thun mỏng, mặc rất mát.', 'Right! A thin T-shirt keeps you cool.'),
      o('Áo số 1', 'Number 1', 'Áo khoác dày để giữ ấm khi trời lạnh. Con tìm áo mát hơn nhé.', 'A thick coat keeps you warm in the cold. Find something cooler.'), // lỗi: chọn áo giữ ấm
      o('Áo số 2', 'Number 2', 'Áo mưa dùng khi trời mưa. Hôm nay trời nắng, con chọn lại nhé.', 'A raincoat is for rain. Today is sunny, so choose again.') // lỗi: chọn đồ che mưa
    ], 'Trời nóng thì mặc áo thun cho mát.', 'On hot days, wear a T-shirt to stay cool.', FIG.clothes),
    q('s2-se-wear-de2', 'what-if', 's2-seasons', 1, 'Miền Bắc đang lạnh. Na vào miền Nam chơi, ở đó là mùa khô. Đến nơi, Na mặc gì?', 'It is cold in the North. Na visits the South, where it is the dry season. What does Na wear there?', [
      o('Áo thun mát', 'A cool T-shirt', 'Đúng rồi! Na mặc theo thời tiết ở nơi Na đến.', 'Right! Na dresses for the weather in the new place.'),
      o('Áo khoác ấm', 'A warm coat', 'Áo này hợp với trời lạnh ở miền Bắc. Con xem trời ở miền Nam trong hình nhé.', 'That suits the cold North. Look at the sky in the South.'), // lỗi: mặc theo nơi vừa đi
      o('Áo mưa dày', 'A thick raincoat', 'Mùa khô ít mưa lắm. Con xem trời ở miền Nam trong hình nhé.', 'It hardly rains in the dry season. Look at the sky in the South.') // lỗi: nhầm mùa khô với mùa mưa
    ], 'Mùa khô ở miền Nam nắng nhiều, ít mưa.', 'The dry season in the South is sunny with little rain.', FIG.trip)
  ];

  KL.tnxh2OnTapDrills = [
    { id: 'tnxh2-ot-noi-song-cac-mua', title: { vi: 'Tự nhiên và Xã hội 2 · Nơi sống và các mùa', en: 'Nature and Society 2 · Homes in nature and the seasons' }, goal: GOAL,
      levels: [lv('s2-hb-home', 'Con vật hợp với nơi sống', 'Animals fit their homes'), lv('s2-hb-keep', 'Nơi sống cần gì, giữ nơi sống sạch', 'What a home needs, keeping it clean'), lv('s2-se-know', 'Các mùa ở hai miền', 'Seasons in the North and South'), lv('s2-se-wear', 'Mặc hợp thời tiết', 'Dressing for the weather')],
      questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2OnTapDrills };
})(typeof window !== 'undefined' ? window : globalThis);

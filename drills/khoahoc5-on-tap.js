/* Ôn tập kĩ năng Khoa học 5: 12 kĩ năng s5-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 24 câu, 2 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 5 bài lessons/s5-*. Số liệu tự đặt đều ghi “giả sử”.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/khoahoc4-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * An toàn cơ thể (s5-bs-*): lời trung tính, không đổ lỗi cho trẻ; mọi lựa chọn giữ bí mật đều được bác rõ; số 111, 113, 115 đúng như bài gốc.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-de\d$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8', WATER = '#bae6fd', BLUE = '#0369a1';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn song ngữ, dòng tiếng Anh ở dưới 23. */
  function t2(x, y, vi, en, a) { return '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y + 23, en, a, SOFT, 'en') + '</g>'; }
  /** Nhãn trong ô: một dòng nằm giữa ô ở cả ba chế độ. Tiếng Anh cùng chỗ, chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, a) { return vi === en ? tx(x, y, vi, a) : '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y, en, a, INK, 'en en-swap') + '</g>'; }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]; edges = mép trái các cột và mép phải cuối. */
  function table(edges, heads, rows) {
    var H = 42, x0 = edges[0], x1 = edges[edges.length - 1], y0 = 14, s = box(x0, y0, x1 - x0, H, '#e0f2fe', LINE, 0, ' data-mid="head"');
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += sw(mid(i), y0 + H / 2 + 7, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + (k + 1) * H;
      s += box(x0, y, x1 - x0, H, '#ffffff', LINE, 0, ' data-mid="row"');
      row.forEach(function (c, i) { s += Array.isArray(c) ? sw(mid(i), y + H / 2 + 7, c[0], c[1]) : tx(mid(i), y + H / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + (rows.length + 1) * H, LINE, 2); });
    return s;
  }
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c, ex) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 4, ex) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 4);
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }
  /** Ô có nhãn song ngữ nằm giữa. */
  function cell(x, y, w, h, vi, en, fill) { return box(x, y, w, h, fill || '#ffffff', INK, 10, ' data-mid="cell"') + sw(x + w / 2, y + h / 2 + 7, vi, en); }
  var FIG = {};
  var YES = ['có', 'yes'], NO = ['không', 'no'];

  /* Lọ đất đã lắng: vụn nổi, nước, lớp mịn, lớp hạt nhỏ, lớp hạt to. */
  FIG.jar = (function () {
    var s = box(120, 60, 130, 180, WATER, 'none') + box(120, 148, 130, 26, '#b45309', 'none', 0, ' data-layer="fine"') + box(120, 174, 130, 34, '#fcd34d', 'none', 0, ' data-layer="medium"') + box(120, 208, 130, 32, '#d6d3d1', 'none', 0, ' data-layer="coarse"'), i;
    for (i = 0; i < 24; i++) s += '<circle cx="' + (126 + (i % 12) * 10.7).toFixed(1) + '" cy="' + (183 + Math.floor(i / 12) * 15) + '" r="2.5" fill="#92400e"/>';
    [136, 160, 185, 210, 234].forEach(function (x, k) { s += '<ellipse cx="' + x + '" cy="' + (225 + (k % 2) * 3) + '" rx="11" ry="9" fill="#78716c" stroke="' + INK + '" stroke-width="1.5" data-part="pebble"/>'; });
    [134, 158, 180, 206, 232].forEach(function (x, k) { s += box(x - 8, 56 + (k % 2) * 4, 16, 6, '#422006', '#422006', 2, ' data-part="float"'); });
    s += path('M120 34 L120 240 L250 240 L250 34', 'none', INK, 3.5);
    [['1', 232, 60, 60], ['2', 240, 161, 122], ['3', 240, 191, 176], ['4', 240, 226, 230]].forEach(function (g) { s += ln(g[1], g[2], 296, g[3], INK, 2) + dot(g[1], g[2], 3, INK, INK, ' data-tip="' + g[0] + '"') + tag(313, g[3], g[0]); });
    return fig(260, s, 'Lọ đất lắc với nước rồi để yên qua đêm. Số 1 chỉ những mảnh vụn sẫm nổi trên mặt nước. Dưới đáy có ba lớp: số 2 chỉ lớp hạt rất mịn ở trên, số 3 chỉ lớp hạt nhỏ ở giữa, số 4 chỉ lớp hạt to ở dưới cùng.',
      'A jar of soil shaken with water and left overnight. 1 points to dark bits floating on the water. At the bottom are three layers: 2 points to very fine grains on top, 3 to small grains in the middle, 4 to big grains at the very bottom.');
  })();

  FIG.pots = fig(238, table([14, 84, 174, 284, 386], [['Chậu', 'Pot'], ['Nước', 'Water'], ['Không khí', 'Air'], ['Khoáng', 'Minerals']], [['1', YES, YES, YES], ['2', YES, YES, NO], ['3', YES, NO, YES], ['4', NO, YES, NO]]),
    'Bảng những thứ rễ cây nhận được ở bốn chậu. Chậu 1: có nước, có không khí, có chất khoáng. Chậu 2: có nước, có không khí, không có chất khoáng. Chậu 3: có nước, không có không khí, có chất khoáng. Chậu 4: không có nước, có không khí, không có chất khoáng.',
    'Table of what the roots get in four pots. Pot 1: water, air, minerals. Pot 2: water, air, no minerals. Pot 3: water, no air, minerals. Pot 4: no water, air, no minerals.');

  /* Đất trôi sau mưa, 3,2 đơn vị vẽ cho 1 kg. */
  FIG.hills = (function () {
    var s = sw(14, 32, 'Đất trôi (kg)', 'Soil washed away (kg)', 'start'), y0 = 232, k = 3.2;
    [10, 20, 30, 40, 50].forEach(function (v) { s += ln(58, y0 - v * k, 384, y0 - v * k, '#cbd5e1', 1.5) + tx(48, y0 - v * k + 7, String(v), 'end'); });
    [['Đồi trọc', 'Bare hill', 48], ['Đồi cỏ', 'Grassy', 12], ['Đồi rừng', 'Forest', 5]].forEach(function (b, i) { var x = 82 + i * 106; s += box(x, y0 - b[2] * k, 60, b[2] * k, ['#d97706', '#a3e635', '#15803d'][i], INK, 0, ' data-bar="' + b[2] + '"') + tx(x + 30, y0 - b[2] * k - 8, String(b[2])) + sw(x + 30, 258, b[0], b[1]); });
    return fig(274, s + ln(58, y0, 388, y0, INK, 2.5) + ln(58, y0, 58, 60, INK, 2.5), 'Biểu đồ cột lượng đất trôi sau một trận mưa (số giả sử): đồi trọc 48 kg, đồi cỏ 12 kg, đồi rừng 5 kg.', 'Bar chart of soil washed away by one rainstorm (made-up numbers): bare hill 48 kg, grassy hill 12 kg, forest hill 5 kg.');
  })();

  FIG.mass = fig(150, box(16, 24, 96, 56, WATER, BLUE, 10, ' data-mid="cell"') + tx(64, 59, '200 g') + tx(132, 59, '+') + box(152, 24, 96, 56, '#ffffff', INK, 10, ' data-mid="cell"') + tx(200, 59, '15 g') + arr(258, 52, 284, 52) + box(292, 24, 92, 56, '#e2e8f0', INK, 10, ' stroke-dasharray="6 5" data-mid="cell"') + tx(338, 59, '? g') +
    t2(64, 108, 'Nước', 'Water') + t2(200, 108, 'Đường', 'Sugar') + t2(330, 108, 'Nước đường', 'Sugar water'), 'Sơ đồ: 200 g nước cộng 15 g đường, khuấy thành nước đường nặng bao nhiêu gam chưa biết.', 'Diagram: 200 g of water plus 15 g of sugar, stirred into sugar water of unknown mass.');

  /* Rây lỗ 3 mm và bốn cặp hạt, 7 đơn vị vẽ cho 1 mm. */
  FIG.sieve = (function () {
    var K = 7, s = sw(20, 34, 'Lỗ rây: 3 mm', 'Sieve hole: 3 mm', 'start') + ln(228, 28, 270, 28, '#78716c', 7) + ln(270 + 3 * K, 28, 333, 28, '#78716c', 7);
    s = s.replace('stroke-linecap="round"', 'stroke-linecap="butt" data-part="wireL"').replace('stroke-linecap="round"', 'stroke-linecap="butt" data-part="wireR"');
    [[2, 1], [6, 9], [1, 1], [7, 2]].forEach(function (p, i) {
      var x = 16 + (i % 2) * 190, y = 56 + Math.floor(i / 2) * 104;
      s += box(x, y, 178, 94, '#ffffff', LINE, 10) + tag(x + 24, y + 24, String(i + 1));
      p.forEach(function (d, j) { s += dot(x + 76 + j * 62, y + 34, d * K / 2, j ? '#fcd34d' : '#86efac', INK, ' data-grain="' + (i + 1) + '"') + tx(x + 76 + j * 62, y + 86, d + ' mm'); });
    });
    return fig(268, s, 'Một cái rây lỗ rộng 3 mm và bốn cặp hạt (số giả sử). Cặp 1: 2 mm và 1 mm. Cặp 2: 6 mm và 9 mm. Cặp 3: 1 mm và 1 mm. Cặp 4: 7 mm và 2 mm.', 'A sieve with holes 3 mm wide and four pairs of grains (made-up sizes). Pair 1: 2 mm and 1 mm. Pair 2: 6 mm and 9 mm. Pair 3: 1 mm and 1 mm. Pair 4: 7 mm and 2 mm.');
  })();

  /* Nam châm treo trên bốn món phế liệu. */
  FIG.magnet = (function () {
    var s = ln(200, 6, 200, 26, INK, 4) + box(140, 26, 120, 32, '#dc2626', INK, 6, ' data-mid="cell"') + '<g fill="#fff">' + sw(200, 49, 'Nam châm', 'Magnet').replace(/fill="#0f172a"/g, 'fill="#ffffff"') + '</g>';
    return fig(214, s + cell(20, 84, 174, 48, 'Đinh thép', 'Steel nails', '#e2e8f0') + cell(206, 84, 174, 48, 'Lon nhôm', 'Aluminium cans', '#f1f5f9') + cell(20, 146, 174, 48, 'Dây đồng', 'Copper wire', '#fed7aa') + cell(206, 146, 174, 48, 'Vỏ hộp sắt', 'Iron tins', '#e2e8f0'),
      'Một nam châm lớn treo phía trên bốn món phế liệu: đinh thép, lon nhôm, dây đồng, vỏ hộp sắt.', 'A big magnet hangs above four kinds of scrap: steel nails, aluminium cans, copper wire and iron tins.');
  })();

  /* Hoa bổ dọc: 1 bao phấn, 2 đầu nhuỵ, 3 bầu nhuỵ, 4 cánh hoa. */
  FIG.flower = (function () {
    var s = path('M200 214 Q92 214 74 70 Q142 88 200 206 Z', '#fbcfe8', '#9d174d', 2.5, ' data-part="petal"') + path('M200 214 Q308 214 326 70 Q258 88 200 206 Z', '#fbcfe8', '#9d174d', 2.5, ' data-part="petal"') + ln(200, 214, 200, 262, '#15803d', 8);
    [[168, 84], [232, 84]].forEach(function (p) { s += path('M' + (p[0] < 200 ? 190 : 210) + ' 210 Q' + p[0] + ' 170 ' + p[0] + ' ' + p[1], 'none', '#a16207', 3) + '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="14" fill="#facc15" stroke="#a16207" stroke-width="2" data-part="anther"/>'; });
    s += box(195, 74, 10, 100, '#86efac', '#15803d', 2) + '<ellipse cx="200" cy="70" rx="15" ry="8" fill="#4ade80" stroke="#15803d" stroke-width="2" data-part="stigma"/><ellipse cx="200" cy="192" rx="21" ry="25" fill="#86efac" stroke="#15803d" stroke-width="2.5" data-part="ovary"/>';
    [[193, 186], [207, 186], [200, 200]].forEach(function (p) { s += dot(p[0], p[1], 5, '#ffffff', '#15803d', ' data-part="ovule"'); });
    [['1', 232, 82, 262, 34], ['2', 196, 68, 150, 32], ['3', 184, 198, 60, 228], ['4', 300, 130, 356, 170]].forEach(function (g) { s += ln(g[1], g[2], g[3], g[4], INK, 2) + dot(g[1], g[2], 3, INK, INK, ' data-tip="' + g[0] + '"') + tag(g[3], g[4], g[0]); });
    return fig(270, s, 'Sơ đồ một bông hoa bổ dọc. Số 1 chỉ túi vàng ở đầu một sợi mảnh, số 2 chỉ đỉnh của cột xanh ở giữa hoa, số 3 chỉ phần phình to ở chân cột xanh, số 4 chỉ phần mỏng màu hồng ở bên ngoài.',
      'A flower cut in half. 1 points to a yellow sac on a thin thread, 2 to the tip of the green column in the middle, 3 to the swollen base of that column, 4 to the thin pink part on the outside.');
  })();

  FIG.stamens = fig(196, table([14, 126, 256, 386], [['Hoa', 'Flower'], ['Nhị', 'Stamens'], ['Nhuỵ', 'Pistil']], [['1', YES, NO], ['2', YES, YES], ['3', NO, YES]]),
    'Bảng bộ phận của ba bông hoa. Hoa 1: có nhị, không có nhuỵ. Hoa 2: có nhị, có nhuỵ. Hoa 3: không có nhị, có nhuỵ.', 'Table of the parts of three flowers. Flower 1: stamens, no pistil. Flower 2: stamens and pistil. Flower 3: no stamens, pistil.');

  FIG.beds = fig(154, table([14, 176, 282, 386], [['Luống dưa', 'Melon bed'], ['Hoa cái', 'Flowers'], ['Quả', 'Fruit']], [[['Để mở', 'Open'], '40', '30'], [['Che kín lưới', 'Netted'], '40', '1']]),
    'Bảng hai luống dưa hấu (số giả sử). Luống để mở: 40 hoa cái, 30 quả. Luống che kín lưới: 40 hoa cái, 1 quả.', 'Table of two watermelon beds (made-up numbers). Open bed: 40 female flowers, 30 fruits. Bed covered with netting: 40 female flowers, 1 fruit.');

  FIG.steps = fig(98, cell(14, 24, 128, 50, 'Nói “Không”', 'Say “No”', '#fef9c3') + arr(148, 49, 170, 49) + cell(178, 24, 96, 50, 'Rời đi', 'Leave', '#fef9c3') + arr(280, 49, 302, 49) + box(310, 24, 76, 50, '#e2e8f0', INK, 10, ' stroke-dasharray="6 5" data-mid="cell"') + tx(348, 56, '?'),
    'Ba ô nối bằng mũi tên: nói “Không”, rời đi, ô cuối có dấu hỏi.', 'Three boxes joined by arrows: say “No”, leave, and a last box with a question mark.');

  /* Trục tuổi, 4,4 đơn vị vẽ cho 1 tuổi. */
  FIG.ages = (function () {
    var X = function (t) { return 26 + t * 4.4; }, s = ln(X(0), 104, X(80), 104, INK, 3), t;
    for (t = 0; t <= 80; t += 10) s += ln(X(t), 96, X(t), 112, INK, 2.5) + tx(X(t), 136, String(t));
    [['1', 5], ['2', 14], ['3', 27], ['4', 66]].forEach(function (p) { s += tag(X(p[1]), 48, p[0]) + arr(X(p[1]), 68, X(p[1]), 98, '#dc2626', ' data-age="' + p[0] + '"'); });
    return fig(182, s + sw(200, 166, 'Tuổi (năm)', 'Age (years)'), 'Trục tuổi từ 0 đến 80, chia vạch mỗi 10 năm, có bốn mũi tên. Số 1 ở chính giữa vạch 0 và 10. Số 2 ở giữa vạch 10 và 20, gần 10 hơn. Số 3 ở giữa vạch 20 và 30, gần 30 hơn. Số 4 ở giữa vạch 60 và 70.',
      'An age line from 0 to 80 marked every 10 years, with four arrows. 1 is exactly halfway between 0 and 10. 2 is between 10 and 20, nearer to 10. 3 is between 20 and 30, nearer to 30. 4 is between 60 and 70.');
  })();

  FIG.toys = fig(238, table([14, 62, 226, 386], [['Số', 'No.'], ['Đồ vật', 'Thing'], ['Chỗ rộng nhất', 'Widest part']],
    [['1', ['Bóng nhựa', 'Plastic ball'], ['47,5 mm', '47.5 mm']], ['2', ['Khối gỗ', 'Wooden block'], ['41,2 mm', '41.2 mm']], ['3', ['Nắp lọ nhỏ', 'Small lid'], ['30,17 mm', '30.17 mm']], ['4', ['Vòng nhựa', 'Plastic ring'], ['52,6 mm', '52.6 mm']]]),
    'Bảng chỗ rộng nhất của bốn món đồ (số giả sử). Số 1 bóng nhựa 47,5 mm. Số 2 khối gỗ 41,2 mm. Số 3 nắp lọ nhỏ 30,17 mm. Số 4 vòng nhựa 52,6 mm.', 'Table of the widest part of four things (made-up numbers). 1 plastic ball 47.5 mm. 2 wooden block 41.2 mm. 3 small lid 30.17 mm. 4 plastic ring 52.6 mm.');

  /* ---------- 1. Đất, hỗn hợp ---------- */
  var SOIL = [
    q('s5-sl-comp-de1', 'explain', 's5-soil', 1,
      'Đất vườn lắc với nước rồi để yên qua đêm, được lọ như hình. Số nào chỉ lớp sét?', 'Garden soil was shaken with water and left overnight, as shown. Which number points to the clay layer?', [
        o('Số 2', 'Number 2', 'Đúng rồi! Hạt sét rất mịn, lắng chậm nhất nên nằm trên cùng trong ba lớp dưới đáy.', 'Right! Clay grains are very fine and settle last, so they lie on top of the three bottom layers.'),
        o('Số 1', 'Number 1', 'Những mảnh này nhẹ nên nổi trên mặt nước. Chúng đến từ lá cây, xác con vật đã phân huỷ.', 'These bits are light, so they float. They come from rotted leaves and dead animals.'), // lỗi: nhầm mùn với sét
        o('Số 3', 'Number 3', 'Lớp này có hạt nhỏ nhưng mắt vẫn thấy rõ từng hạt. Con tìm lớp có hạt mịn hơn nữa.', 'You can still see single grains here. Look for a layer with even finer grains.'), // lỗi: nhầm cát với sét
        o('Số 4', 'Number 4', 'Lớp này có những viên to, nặng, chìm xuống trước tiên. Sét thì ngược lại.', 'This layer has big, heavy pieces that sank first. Clay is the opposite.')  // lỗi: nghĩ sét nặng nhất
      ], 'Hạt to, nặng lắng trước. Từ đáy lên là sỏi, cát, sét; mùn nhẹ nổi trên mặt nước.', 'Big, heavy grains settle first. From the bottom up: gravel, sand, clay; light humus floats.', FIG.jar),
    q('s5-sl-comp-de2', 'compute', 's5-soil', 0,
      'Cốc có 200 ml đất khô. Con đổ từ từ 80 ml nước thì nước vừa ngập tới mặt đất, bọt khí thoát ra hết (số giả sử, đất không nở). Lúc đầu trong khe đất có khoảng bao nhiêu mi-li-lít không khí?', 'A cup holds 200 ml of dry soil. You slowly add 80 ml of water; it just reaches the top of the soil and all the bubbles leave (made-up numbers, the soil does not swell). About how many millilitres of air were in the gaps at first?', [
        o('80 ml', '80 ml', 'Đúng rồi! Nước vào khe bao nhiêu thì đẩy ra bấy nhiêu không khí.', 'Right! However much water enters the gaps, that much air is pushed out.'),
        o('200 ml', '200 ml', 'Số này là cả phần đất lẫn khe hở. Con chỉ tìm phần khe hở mà nước đã chiếm chỗ.', 'This counts the soil and the gaps together. Find only the gaps that the water filled.'), // lỗi: lấy cả thể tích đất
        o('120 ml', '120 ml', 'Số này là 200 − 80, tức là phần của các hạt đất. Không khí nằm ở chỗ nào?', 'This is 200 − 80, the share of the soil grains. Where was the air?'), // lỗi: nhầm hạt đất với khe
        o('280 ml', '280 ml', 'Số này là 200 + 80. Nước chui vào khe có sẵn, nên không cộng thêm như vậy.', 'This is 200 + 80. The water went into gaps already there, so do not add.')  // lỗi: cộng hai số
      ], 'Khe giữa các hạt đất chứa không khí. Nước chiếm chỗ các khe, đẩy không khí ra thành bọt.', 'The gaps between soil grains hold air. Water fills the gaps and pushes the air out as bubbles.'),
    q('s5-sl-role-de1', 'explain', 's5-soil', 3,
      'Sau trận gió to, cây chanh trồng lâu năm vẫn đứng vững, còn cây chanh cùng cỡ vừa trồng hôm qua thì đổ. Vì sao?', 'After a strong wind, a lemon tree planted years ago still stands, but one of the same size planted yesterday has fallen over. Why?', [
        o('Rễ cây mới chưa bám chắc vào đất', 'Its roots do not grip the soil yet', 'Đúng rồi! Rễ bám chặt vào đất thì cây mới đứng vững trước gió.', 'Right! A tree stands firm in the wind only when its roots grip the soil.'),
        o('Cây mới trồng chưa ăn được nhiều đất', 'It has not eaten enough soil yet', 'Cây không ăn đất. Con nghĩ xem phần nào của cây nằm trong đất và làm việc gì.', 'Trees do not eat soil. Which part is in the soil, and what does it do?'), // lỗi: tưởng cây ăn đất
        o('Cây mới trồng chưa kịp ra hoa quả', 'It has no flowers or fruit yet', 'Hoa quả không giúp cây đứng vững. Con nhìn xuống phần dưới mặt đất.', 'Flowers and fruit do not hold a tree up. Think about the part under the ground.'), // lỗi: chọn bộ phận không liên quan
        o('Đất quanh cây mới không có chất khoáng', 'The soil around it has no minerals', 'Chất khoáng nuôi cây chứ không giữ cây đứng. Hai cây khác nhau ở chỗ rễ trong đất.', 'Minerals feed a tree; they do not hold it up. The two trees differ in their roots.')  // lỗi: nhầm nuôi cây với giữ cây
      ], 'Đất giúp cây hai việc: cho rễ chỗ bám để đứng vững, và cho rễ nước, chất khoáng, không khí.', 'Soil helps in two ways: it gives roots a hold, and it gives them water, minerals and air.'),
    q('s5-sl-role-de2', 'explain', 's5-soil', 0,
      'Bốn chậu trồng cùng một loại cây, để cùng chỗ nắng. Muốn biết riêng chất khoáng giúp cây thế nào thì nên so hai chậu nào?', 'Four pots with the same kind of plant stand in the same sunny place. To find out what minerals alone do for the plant, which two pots should you compare?', [
        o('Chậu 1 và chậu 2', 'Pots 1 and 2', 'Đúng rồi! Hai chậu này chỉ khác nhau ở chất khoáng.', 'Right! These two differ only in minerals.'),
        o('Chậu 1 và chậu 3', 'Pots 1 and 3', 'Hai chậu này đều có chất khoáng. Con đọc lại bảng xem chúng khác nhau ở cột nào.', 'Both of these have minerals. In which column do they differ?'), // lỗi: so nhầm yếu tố không khí
        o('Chậu 2 và chậu 3', 'Pots 2 and 3', 'Hai chậu này khác nhau ở hai cột, nên không biết cây khác đi là do thứ nào.', 'These differ in two columns, so you cannot tell which one made the change.'), // lỗi: để hai yếu tố cùng khác
        o('Chậu 1 và chậu 4', 'Pots 1 and 4', 'Chậu 4 thiếu chất khoáng và thiếu cả nước. Con tìm hai chậu chỉ khác đúng một cột.', 'Pot 4 lacks minerals and water too. Find two pots that differ in just one column.')  // lỗi: bỏ qua cột nước
      ], 'Muốn biết tác dụng của một thứ, con giữ mọi thứ khác như nhau và chỉ đổi thứ đó.', 'To learn what one thing does, keep everything else the same and change only that.', FIG.pots),
    q('s5-sl-apply-de1', 'compute', 's5-soil', 1,
      'Ba quả đồi dốc như nhau, cùng một trận mưa (số giả sử). Lượng đất trôi ở đồi trọc gấp bao nhiêu lần ở đồi cỏ?', 'Three hills are equally steep and get the same rain (made-up numbers). How many times as much soil washes off the bare hill as off the grassy hill?', [
        o('4 lần', '4 times', 'Đúng rồi! 48 : 12 = 4 (lần). Rễ và lá cỏ đã giữ lại rất nhiều đất.', 'Right! 48 ÷ 12 = 4. The grass roots and leaves held back a lot of soil.'),
        o('36 lần', '36 times', 'Số này là 48 − 12, tức là nhiều hơn bao nhiêu ki-lô-gam. Hỏi “gấp bao nhiêu lần” thì làm phép tính khác.', 'This is 48 − 12, how many kilograms more. “How many times as much” needs another operation.'), // lỗi: trừ thay vì chia
        o('9,6 lần', '9.6 times', 'Số này là 48 : 5, so đồi trọc với đồi rừng. Con lấy đúng cột của đồi cỏ.', 'This is 48 ÷ 5, comparing the bare hill with the forest. Use the bar for the grassy hill.'), // lỗi: lấy nhầm cột
        o('60 lần', '60 times', 'Số này là tổng của hai cột. Con so một cột với cột kia bằng phép chia.', 'This is the two bars added. Compare one bar with the other by dividing.')  // lỗi: cộng hai số
      ], '48 : 12 = 4 (lần). Trồng cây, trồng cỏ trên đồi giúp giữ đất, nước suối đỡ đục.', '48 ÷ 12 = 4. Planting trees and grass on a hill holds the soil and keeps streams clearer.', FIG.hills),
    q('s5-sl-apply-de2', 'real-world', 's5-soil', 2,
      'Mảnh vườn nhà Lan có đất vàng nhạt, nén chặt. Muốn trồng rau tốt hơn, nhà Lan nên làm gì?', 'The soil in Lan’s garden is pale yellow and packed hard. What should the family do to grow better vegetables?', [
        o('Xới tơi rồi trộn thêm lá ủ mục', 'Loosen it and mix in rotted leaves', 'Đúng rồi! Xới cho đất có khe chứa không khí, còn lá ủ mục cho thêm mùn.', 'Right! Loosening makes gaps for air, and rotted leaves add humus.'),
        o('Giẫm chặt thêm để rễ bám cho chắc', 'Stamp it harder so roots can grip', 'Đất chặt quá thì ít khe, rễ thiếu không khí và khó mọc. Con nghĩ theo hướng ngược lại.', 'Hard soil has few gaps, so roots lack air and grow badly. Think the other way round.'), // lỗi: tưởng đất chặt tốt cho rễ
        o('Phủ một lớp cát dày lên khắp vườn', 'Cover it all with a thick layer of sand', 'Cát không cho thêm mùn. Cây ở chậu chỉ có cát lớn kém hơn ở chậu đất mùn.', 'Sand adds no humus. Plants grow worse in plain sand than in soil with humus.'), // lỗi: tưởng cát làm đất tốt
        o('Tưới cho vườn ngập nước mỗi ngày', 'Flood it with water every day', 'Đất ngập nước lâu thì rễ không có không khí. Rau cần nước vừa đủ thôi.', 'In flooded soil roots get no air. Vegetables need just enough water.')  // lỗi: tưởng càng nhiều nước càng tốt
      ], 'Đất nhạt màu và chặt thường ít mùn, ít không khí. Xới tơi và bón phân hữu cơ giúp đất tốt lên.', 'Pale, hard soil often has little humus and air. Loosening it and adding compost makes it better.'),
    q('s5-mx-kind-de1', 'find-error', 's5-mixtures', 2,
      'Tâm khuấy muối tan hết vào nước rồi nói: “Đây là dung dịch nên không còn là hỗn hợp nữa.” Tâm nhầm ở đâu?', 'Tam stirs salt into water until it all dissolves and says, “This is a solution, so it is no longer a mixture.” Where is Tam wrong?', [
        o('Dung dịch cũng là một loại hỗn hợp', 'A solution is one kind of mixture', 'Đúng rồi! Trong cốc vẫn có cả muối và nước, chỉ là muối đã tan đều.', 'Right! Both salt and water are still there; the salt is just evenly dissolved.'),
        o('Trong cốc chỉ còn nước, muối đã mất', 'Only water is left; the salt is gone', 'Muối không mất đi. Phơi cho nước bay hơi hết, con sẽ lại thấy muối.', 'The salt is not gone. Let the water evaporate and you will see it again.'), // lỗi: tưởng tan là biến mất
        o('Hỗn hợp phải gồm các chất rắn khô', 'Mixtures must be dry solids', 'Nước lẫn cát, nước có dầu ăn đều là hỗn hợp. Hỗn hợp có cần phải khô không?', 'Water with sand and water with oil are mixtures too. Must a mixture be dry?'), // lỗi: hiểu hẹp về hỗn hợp
        o('Muối trong cốc đã thành chất khác', 'The salt became a new substance', 'Muối tan vẫn là muối, giữ nguyên vị mặn. Con đếm xem trong cốc có mấy chất.', 'Dissolved salt is still salt and still salty. How many substances are in the glass?')  // lỗi: tưởng hoà tan làm đổi chất
      ], 'Hỗn hợp gồm hai hay nhiều chất trộn lẫn. Khi một chất tan đều vào chất lỏng, hỗn hợp ấy gọi là dung dịch.', 'A mixture is two or more substances mixed. When one dissolves evenly in a liquid, we call it a solution.'),
    q('s5-mx-kind-de2', 'compute', 's5-mixtures', 3,
      'Cho 15 g đường vào 200 g nước rồi khuấy tan hết, không đổ ra ngoài giọt nào. Cả phần nước đường nặng bao nhiêu gam?', 'You put 15 g of sugar into 200 g of water and stir until it all dissolves, spilling nothing. How many grams is the sugar water?', [
        o('215 g', '215 g', 'Đúng rồi! 200 + 15 = 215 (g). Đường không thấy nữa nhưng vẫn ở trong nước.', 'Right! 200 + 15 = 215 g. You cannot see the sugar, but it is still in the water.'),
        o('200 g', '200 g', 'Số này coi như đường biến mất. Nước vẫn ngọt, vậy đường còn trong cốc không?', 'This treats the sugar as gone. The water is sweet, so is the sugar still there?'), // lỗi: tưởng đường tan là mất
        o('185 g', '185 g', 'Số này là 200 − 15. Thêm đường vào thì cốc nhẹ đi hay nặng lên?', 'This is 200 − 15. Does adding sugar make it lighter or heavier?'), // lỗi: trừ thay vì cộng
        o('15 g', '15 g', 'Số này chỉ là phần đường. Con tính cả nước trong cốc nữa.', 'This is only the sugar. Count the water in the glass too.')  // lỗi: chỉ lấy khối lượng đường
      ], 'Chất tan không mất đi. Khối lượng dung dịch bằng khối lượng nước cộng khối lượng đường.', 'A dissolved substance does not vanish. The solution’s mass is the water plus the sugar.', FIG.mass),
    q('s5-mx-sep-de1', 'explain', 's5-mixtures', 3,
      'Con có cái rây lỗ rộng 3 mm và bốn cặp hạt trộn lẫn (số giả sử). Rây này tách được cặp nào?', 'You have a sieve with holes 3 mm wide and four mixed pairs of grains (made-up sizes). Which pair can this sieve separate?', [
        o('Cặp 4', 'Pair 4', 'Đúng rồi! Hạt 7 mm nằm lại trên rây, hạt 2 mm lọt xuống.', 'Right! The 7 mm grains stay on the sieve and the 2 mm grains fall through.'),
        o('Cặp 1', 'Pair 1', 'Cả hai hạt đều nhỏ hơn 3 mm, nên cùng lọt qua lỗ rây.', 'Both grains are smaller than 3 mm, so both fall through.'), // lỗi: thấy khác cỡ là tách được
        o('Cặp 2', 'Pair 2', 'Cả hai hạt đều to hơn 3 mm, nên cùng nằm lại trên rây.', 'Both grains are bigger than 3 mm, so both stay on the sieve.'), // lỗi: không so với lỗ rây
        o('Cặp 3', 'Pair 3', 'Hai hạt này bằng nhau và đều nhỏ hơn lỗ rây. Chúng có tách nhau ra không?', 'These grains are the same size and smaller than the holes. Would they come apart?')  // lỗi: quên cần hạt khác cỡ
      ], 'Rây tách được khi một loại hạt to hơn lỗ và loại kia nhỏ hơn lỗ.', 'A sieve works when one kind of grain is bigger than the holes and the other is smaller.', FIG.sieve),
    q('s5-mx-sep-de2', 'real-world', 's5-mixtures', 1,
      'Mạt sắt, cát và muối khô bị trộn lẫn. Nam châm vừa hút hết mạt sắt ra. Làm thế nào để tách tiếp cát và muối?', 'Iron filings, sand and dry salt got mixed. A magnet has just taken out all the iron. How do you now separate the sand and the salt?', [
        o('Hoà vào nước, lọc, rồi phơi nước lọc', 'Add water, filter, then dry the liquid', 'Đúng rồi! Cát ở lại trên giấy lọc, còn muối hiện ra khi nước bay hơi hết.', 'Right! Sand stays on the filter paper, and salt appears once the water has evaporated.'),
        o('Rà nam châm thật kĩ thêm vài lần nữa', 'Pass the magnet over it a few more times', 'Nam châm không hút cát, cũng không hút muối. Con tìm điểm khác nhau giữa hai chất này.', 'A magnet attracts neither sand nor salt. Find a difference between these two.'), // lỗi: dùng lại cách cũ
        o('Phơi nắng thật lâu cho muối bay hơi', 'Leave it in the sun so the salt evaporates', 'Muối khô không bay hơi khi phơi nắng. Nước mới là thứ bay hơi.', 'Dry salt does not evaporate in the sun. It is water that evaporates.'), // lỗi: nhầm chất bay hơi
        o('Hoà vào nước rồi chờ muối lắng xuống', 'Add water, then wait for the salt to sink', 'Muối tan rồi thì không lắng. Bước đầu hợp lí, con nghĩ tiếp cách giữ cát lại.', 'Dissolved salt does not sink. The first step is fine; now think how to catch the sand.')  // lỗi: tưởng chất tan sẽ lắng
      ], 'Tìm điểm khác nhau: muối tan trong nước, cát không tan. Tách từng bước: hoà, lọc, rồi cho nước bay hơi.', 'Look for a difference: salt dissolves in water and sand does not. Go step by step: add water, filter, evaporate.'),
    q('s5-mx-apply-de1', 'compute', 's5-mixtures', 0,
      'Giả sử phơi khô 1 lít nước biển thì được 30 g muối. Muốn được 1,5 kg muối thì phải phơi bao nhiêu lít nước biển?', 'Suppose drying 1 litre of sea water gives 30 g of salt. How many litres must be dried to get 1.5 kg of salt?', [
        o('50 lít', '50 litres', 'Đúng rồi! 1,5 kg = 1500 g và 1500 : 30 = 50 (lít).', 'Right! 1.5 kg = 1500 g and 1500 ÷ 30 = 50 litres.'),
        o('45 lít', '45 litres', 'Số này là 30 × 1,5. Con đổi 1,5 kg ra gam, rồi xem trong đó có bao nhiêu lần 30 g.', 'This is 30 × 1.5. Change 1.5 kg to grams, then see how many lots of 30 g there are.'), // lỗi: nhân thay vì chia, chưa đổi đơn vị
        o('20 lít', '20 litres', 'Số này là 30 : 1,5. Hai số chưa cùng đơn vị và phép chia đang bị ngược.', 'This is 30 ÷ 1.5. The units do not match and the division is upside down.'), // lỗi: chia ngược, chưa đổi đơn vị
        o('5 lít', '5 litres', 'Số này ứng với 150 g muối. Con đổi lại: 1 kg bằng bao nhiêu gam?', 'This fits 150 g of salt. Check again: how many grams are in 1 kg?')  // lỗi: đổi 1,5 kg = 150 g
      ], '1,5 kg = 1500 g; 1500 : 30 = 50 (lít). Nước bay hơi, muối ở lại, nên ruộng muối cần nhiều nắng gió.', '1.5 kg = 1500 g; 1500 ÷ 30 = 50 litres. Water evaporates and salt stays, so salt fields need sun and wind.'),
    q('s5-mx-apply-de2', 'what-if', 's5-mixtures', 2,
      'Nam châm lớn quét qua đống phế liệu nhiều lần, hút hết mọi thứ hút được. Thứ gì còn lại?', 'A big magnet sweeps over the scrap many times and picks up everything it can. What is left?', [
        o('Lon nhôm và dây đồng', 'Aluminium cans and copper wire', 'Đúng rồi! Nam châm hút sắt, thép, không hút nhôm và đồng.', 'Right! A magnet attracts iron and steel, not aluminium or copper.'),
        o('Đinh thép và vỏ hộp sắt', 'Steel nails and iron tins', 'Hai thứ này bị nam châm hút lên. Đề hỏi thứ còn nằm lại.', 'These two are picked up by the magnet. The question asks what stays behind.'), // lỗi: đọc ngược câu hỏi
        o('Chỉ còn lại lon nhôm', 'Only the aluminium cans', 'Lon nhôm đúng là còn lại. Con xem nam châm có hút được dây đồng không.', 'The cans do stay behind. But can a magnet pick up copper wire?'), // lỗi: tưởng nam châm hút đồng
        o('Không còn thứ gì cả', 'Nothing at all', 'Không phải kim loại nào nam châm cũng hút. Con xem từng món một nhé.', 'Not every metal is attracted by a magnet. Check the things one by one.')  // lỗi: tưởng nam châm hút mọi kim loại
      ], 'Dùng nam châm tách sắt, thép ra để tái chế. Nhôm và đồng phải tách bằng cách khác.', 'Magnets pull out iron and steel for recycling. Aluminium and copper need another method.', FIG.magnet)
  ];

  /* ---------- 2. Hoa, con người, giữ an toàn ---------- */
  var LIFE = [
    q('s5-fl-parts-de1', 'explain', 's5-flowers', 2,
      'Trong hình bông hoa bổ dọc, số nào chỉ bộ phận chứa noãn?', 'In the picture of a flower cut in half, which number points to the part that holds the ovules?', [
        o('Số 3', 'Number 3', 'Đúng rồi! Đây là bầu nhuỵ, bên trong có noãn.', 'Right! This is the ovary, with the ovules inside.'),
        o('Số 1', 'Number 1', 'Đây là bao phấn ở đầu nhị, nơi chứa hạt phấn. Con tìm trên nhuỵ.', 'This is the anther at the tip of a stamen, which holds pollen. Look on the pistil.'), // lỗi: nhầm noãn với hạt phấn
        o('Số 2', 'Number 2', 'Đây là đầu nhuỵ, nơi nhận hạt phấn. Con đi xuống phía dưới của nhuỵ.', 'This is the stigma, which receives pollen. Follow the pistil downwards.'), // lỗi: nhầm hai đầu của nhuỵ
        o('Số 4', 'Number 4', 'Đây là cánh hoa, giúp thu hút côn trùng. Noãn nằm sâu bên trong hoa.', 'This is a petal, which attracts insects. Ovules lie deep inside the flower.')  // lỗi: chọn phần dễ thấy nhất
      ], 'Nhị gồm chỉ nhị và bao phấn. Nhuỵ gồm đầu nhuỵ, vòi nhuỵ và bầu nhuỵ chứa noãn.', 'A stamen has a filament and an anther. A pistil has a stigma, a style and an ovary with ovules.', FIG.flower),
    q('s5-fl-parts-de2', 'what-if', 's5-flowers', 1,
      'Bảng ghi bộ phận của ba bông hoa. Nếu cả ba đều được ong đưa phấn cùng loài tới, những hoa nào có thể lớn thành quả?', 'The table lists the parts of three flowers. If bees bring pollen of the same kind to all three, which ones can grow into fruit?', [
        o('Hoa 2 và hoa 3', 'Flowers 2 and 3', 'Đúng rồi! Quả lớn lên từ bầu nhuỵ, nên hoa phải có nhuỵ.', 'Right! Fruit grows from the ovary, so a flower needs a pistil.'),
        o('Hoa 1 và hoa 2', 'Flowers 1 and 2', 'Hoa 1 chỉ có nhị, tức là không có bầu nhuỵ. Con xem quả lớn lên từ bộ phận nào.', 'Flower 1 has only stamens, so it has no ovary. Which part grows into fruit?'), // lỗi: tưởng nhị tạo quả
        o('Chỉ hoa 2', 'Only flower 2', 'Hoa 2 thì được. Nhưng phấn do ong đưa tới rồi, vậy hoa có bắt buộc phải có nhị không?', 'Flower 2 can. But the bees bring the pollen, so must a flower have stamens?'), // lỗi: tưởng phải đủ cả nhị và nhuỵ
        o('Cả ba hoa', 'All three flowers', 'Có phấn tới chưa đủ. Con tìm hoa không có chỗ nhận phấn và không có bầu nhuỵ.', 'Pollen alone is not enough. Find the flower with no place to receive it and no ovary.')  // lỗi: tưởng hoa nào cũng thành quả
      ], 'Hoa có nhuỵ nhận được phấn thì bầu nhuỵ có thể lớn thành quả. Hoa đực chỉ có nhị nên không thành quả.', 'A flower with a pistil can receive pollen and its ovary may become fruit. A male flower has only stamens, so it cannot.', FIG.stamens),
    q('s5-fl-poll-de1', 'explain', 's5-flowers', 3,
      'Hạt phấn vừa bám lên đầu nhuỵ. Việc nào phải xảy ra trước khi có thụ tinh?', 'Pollen has just landed on the stigma. What must happen before fertilisation?', [
        o('Ống phấn mọc xuống tới noãn', 'The pollen tube grows down to an ovule', 'Đúng rồi! Nhờ ống phấn, tế bào đực mới gặp được tế bào trứng trong noãn.', 'Right! Through the tube, the male cell meets the egg cell in the ovule.'),
        o('Bầu nhuỵ lớn lên thành quả', 'The ovary grows into a fruit', 'Việc này xảy ra sau thụ tinh. Lúc này hạt phấn còn ở tận trên đầu nhuỵ.', 'That comes after fertilisation. For now the pollen is still up on the stigma.'), // lỗi: đảo thứ tự
        o('Noãn phát triển thành hạt', 'The ovule develops into a seed', 'Noãn phải được thụ tinh rồi mới thành hạt. Con nghĩ xem hạt phấn đi tới noãn bằng cách nào.', 'An ovule becomes a seed only after fertilisation. How does the pollen reach it?'), // lỗi: đảo thứ tự
        o('Hạt phấn bay trở lại bao phấn', 'The pollen flies back to the anther', 'Hạt phấn rời bao phấn rồi thì không quay về. Nó đang ở trên nhuỵ, đường tiếp theo là đi xuống.', 'Pollen does not return to the anther. It is on the pistil now, and the way on is down.')  // lỗi: không nắm đường đi của phấn
      ], 'Thụ phấn là hạt phấn bám lên đầu nhuỵ. Thụ tinh xảy ra sau, bên trong noãn.', 'Pollination is pollen landing on the stigma. Fertilisation comes later, inside the ovule.'),
    q('s5-fl-poll-de2', 'real-world', 's5-flowers', 0,
      'Bác Tư che lưới kín một luống dưa hấu nên ong bướm không vào được. Nhìn bảng (số giả sử), bác nói: “Ít quả là vì thiếu ong bướm.” Để chắc hơn, bác cần biết thêm điều gì?', 'Farmer Tu covered one watermelon bed with netting, so bees and butterflies could not get in. Looking at the table (made-up numbers), the farmer says, “There is little fruit because there were no insects.” What else must be known to be surer?', [
        o('Hai luống có được tưới, bón như nhau không', 'Did both beds get the same water and compost', 'Đúng rồi! Nếu luống che lưới còn thiếu nước hay phân bón thì chưa biết ít quả là do đâu.', 'Right! If the netted bed also got less water or compost, we could not tell what caused the small crop.'),
        o('Lúc đầu hai luống có cùng số hoa cái không', 'Did both beds start with as many female flowers', 'Điều này bảng đã ghi rồi. Con tìm điều chưa có trong bảng mà cũng làm quả nhiều hay ít.', 'The table already tells this. Find something not in the table that also affects the fruit.'), // lỗi: hỏi lại điều đã biết
        o('Tấm lưới có màu trắng hay màu đen', 'Was the netting white or black', 'Biết màu lưới chưa giúp so hai luống. Con nghĩ xem cây dưa cần gì để ra quả.', 'The colour does not help compare the beds much. What does a melon plant need to bear fruit?'), // lỗi: chọn thông tin ít liên quan
        o('Mỗi quả dưa bán được bao nhiêu tiền', 'How much each melon sells for', 'Giá bán không cho biết vì sao luống này ít quả. Con so cách chăm hai luống.', 'The price does not tell why this bed had little fruit. Compare how the beds were cared for.')  // lỗi: chọn thông tin không liên quan
      ], 'Hoa cái cần phấn từ hoa đực, ong bướm giúp đưa phấn. Muốn biết chắc nhờ ong bướm thì mọi việc chăm khác phải như nhau.', 'Female flowers need pollen from male ones, and insects help carry it. To be sure it was the insects, all other care must be the same.', FIG.beds),
    q('s5-bs-rule-de1', 'explain', 's5-body-safety', 1,
      'Bí mật vui sớm được kể ra và làm mọi người vui. Chuyện nào sau đây là bí mật vui?', 'A good secret is soon told and makes everyone happy. Which of these is a good secret?', [
        o('Cả lớp chuẩn bị tiệc mừng cô giáo', 'The class is planning a party for the teacher', 'Đúng rồi! Tới ngày mừng, cô sẽ biết và ai cũng vui.', 'Right! On the day the teacher will find out, and everyone will be happy.'),
        o('Có người làm con sợ rồi dặn đừng kể', 'Someone scares you and says not to tell', 'Đây là bí mật xấu, con không giữ. Con kể ngay với người lớn tin cậy; đó không bao giờ là lỗi của con.', 'This is a bad secret. Do not keep it. Tell a trusted adult at once; it is never your fault.'), // lỗi: chưa phân biệt bí mật xấu
        o('Có người cho quà để con giấu bố mẹ', 'Someone gives you a gift to hide things from your parents', 'Quà không làm bí mật này thành bí mật vui. Con không giữ, và kể ngay với bố mẹ.', 'A gift does not make this a good secret. Do not keep it; tell your parents at once.'), // lỗi: tưởng có quà là chuyện vui
        o('Bạn quen trên mạng dặn đừng nói với ai', 'Someone you met online says to tell nobody', 'Ai dặn con giấu mãi thì đó không phải bí mật vui. Con đưa tin nhắn cho bố mẹ xem ngay.', 'If someone wants it hidden for good, it is not a good secret. Show your parents the messages at once.')  // lỗi: tưởng người quen trên mạng là an toàn
      ], 'Bí mật vui sớm được kể ra. Chuyện làm con sợ, khó chịu hoặc bị dặn giấu bố mẹ thì con kể ngay với người lớn tin cậy.', 'A good secret is soon told. If something scares or upsets you, or you are told to hide it from your parents, tell a trusted adult at once.'),
    q('s5-bs-rule-de2', 'real-world', 's5-body-safety', 0,
      'Một người họ hàng muốn ôm con, nhưng hôm nay con không thích được ôm. Con có được từ chối không?', 'A relative wants to hug you, but today you do not feel like a hug. May you say no?', [
        o('Được, vì cơ thể con là của con', 'Yes, because my body belongs to me', 'Đúng rồi! Con có thể nói “Không ạ” và vẫy tay chào. Như vậy vẫn lễ phép.', 'Right! You can say “No, thank you” and wave hello. That is still polite.'),
        o('Không, vì đó là người trong nhà', 'No, because it is a family member', 'Người quen hay người nhà cũng phải tôn trọng cơ thể con. Con luôn được nói không.', 'Family and people you know must respect your body too. You may always say no.'), // lỗi: tưởng người quen thì phải chiều theo
        o('Không, vì từ chối là vô lễ', 'No, because saying no is rude', 'Nói không nhẹ nhàng không phải là vô lễ. Con không cần làm điều khiến mình khó chịu.', 'A gentle no is not rude. You do not have to do things that make you uncomfortable.'), // lỗi: tưởng phải giữ lịch sự
        o('Được, nhưng phải giấu bố mẹ', 'Yes, but I must hide it from my parents', 'Con được từ chối, và không cần giấu gì cả. Kể với bố mẹ thì bố mẹ sẽ giúp con.', 'You may say no, and there is nothing to hide. Tell your parents and they will help you.')  // lỗi: nghĩ phải giữ bí mật
      ], 'Cơ thể con là của riêng con. Với người lạ hay người quen, con đều được nói không và kể với bố mẹ.', 'Your body is your own. With strangers or people you know, you may say no and tell your parents.'),
    q('s5-bs-tell-de1', 'explain', 's5-body-safety', 2,
      'Một chuyện làm con thấy không an toàn. Con làm hai việc đầu như hình. Việc tiếp theo là gì?', 'Something makes you feel unsafe. You do the first two things in the picture. What comes next?', [
        o('Kể với người lớn tin cậy', 'Tell a trusted adult', 'Đúng rồi! Con kể tiếp tới khi được giúp. Đó không bao giờ là lỗi của con.', 'Right! Keep telling until you get help. It is never your fault.'),
        o('Quay lại hỏi người đó cho rõ', 'Go back and ask that person why', 'Con không cần quay lại. Con ở nơi an toàn và tìm người có thể giúp con.', 'You do not need to go back. Stay where it is safe and find someone who can help.'), // lỗi: quay lại nơi không an toàn
        o('Giữ trong lòng, coi như xong', 'Keep it inside and move on', 'Con đừng giữ chuyện này một mình. Có người lớn luôn sẵn sàng lắng nghe và giúp con.', 'Do not carry this alone. There are adults ready to listen and help you.'), // lỗi: im lặng
        o('Viết vào nhật kí rồi cất kín', 'Write it in a diary and hide it', 'Viết ra có thể giúp con nhẹ lòng, nhưng cất kín thì chưa ai biết để giúp. Con cần nói ra nữa.', 'Writing may help you feel better, but if it stays hidden nobody can help. Say it out loud too.')  // lỗi: tưởng viết ra là đủ
      ], 'Ba bước là nói “Không”, rời đi, rồi kể với người lớn tin cậy. Con cũng có thể gọi 111 (miễn phí, 24/7); nguy hiểm khẩn cấp thì gọi 113.', 'The three steps are say “No”, leave, and tell a trusted adult. You can also call 111 (free, 24/7); in an emergency call 113.', FIG.steps),
    q('s5-bs-tell-de2', 'real-world', 's5-body-safety', 3,
      'Bạn thân kể với con một chuyện làm bạn sợ, rồi xin con đừng nói với ai. Con nên làm gì?', 'Your best friend tells you about something that scared them and asks you not to tell anyone. What should you do?', [
        o('Cùng bạn kể với người lớn tin cậy', 'Go with them to tell a trusted adult', 'Đúng rồi! Có con đi cùng, bạn đỡ lo hơn và sớm được giúp.', 'Right! With you beside them, your friend feels less worried and gets help sooner.'),
        o('Giữ kín giúp bạn vì đã lỡ hứa', 'Keep it, because you promised', 'Chuyện làm bạn sợ thì không giữ kín, dù đã hứa. Kể với người lớn tin cậy là giúp bạn.', 'Do not keep a secret that scares your friend, even after a promise. Telling a trusted adult helps them.'), // lỗi: tưởng giữ lời hứa quan trọng hơn
        o('Kể cho cả lớp cùng nghe', 'Tell the whole class about it', 'Bạn cần người lớn có thể giúp, không cần cả lớp biết. Con chọn người nghe cho đúng nhé.', 'Your friend needs an adult who can help, not the whole class. Choose the right person.'), // lỗi: kể cho người không giúp được
        o('Bảo bạn chờ thêm ít hôm nữa', 'Tell them to wait a few more days', 'Không cần chờ. Kể càng sớm, bạn càng sớm được bảo vệ.', 'There is no need to wait. The sooner you both tell, the sooner your friend is protected.')  // lỗi: trì hoãn
      ], 'Chuyện làm bạn sợ không bao giờ là lỗi của bạn. Hai bạn kể với người lớn tin cậy tới khi được giúp, hoặc gọi 111 (miễn phí, 24/7).', 'What scared your friend is never their fault. Together, keep telling trusted adults until you get help, or call 111 (free, 24/7).'),
    q('s5-ls-stages-de1', 'explain', 's5-life-stages', 1,
      'Trục trong hình đánh dấu tuổi của bốn người. Số nào chỉ người đang ở tuổi vị thành niên?', 'The line in the picture marks the ages of four people. Which number shows someone in adolescence?', [
        o('Số 2', 'Number 2', 'Đúng rồi! Người này khoảng 14 tuổi, nằm giữa 10 và 19.', 'Right! This person is about 14, between 10 and 19.'),
        o('Số 1', 'Number 1', 'Người này chưa tới 10 tuổi, còn ở tuổi ấu thơ.', 'This person is not yet 10 and is still in childhood.'), // lỗi: nhầm với tuổi ấu thơ
        o('Số 3', 'Number 3', 'Người này đã quá 20 tuổi, đang ở tuổi trưởng thành. Con nhớ lại tuổi vị thành niên kết thúc lúc nào.', 'This person is over 20 and is an adult. When does adolescence end?'), // lỗi: nhầm với tuổi trưởng thành
        o('Số 4', 'Number 4', 'Người này đã hơn 60 tuổi, đang ở tuổi già.', 'This person is over 60 and is in old age.')  // lỗi: nhầm với tuổi già
      ], 'Bốn giai đoạn là ấu thơ, vị thành niên (10–19 tuổi), trưởng thành và tuổi già.', 'The four stages are childhood, adolescence (ages 10–19), adulthood and old age.', FIG.ages),
    q('s5-ls-stages-de2', 'find-error', 's5-life-stages', 3,
      'Huy 12 tuổi, thấp hơn mấy bạn cùng tuổi. Huy lo: “Chắc mình không lớn được nữa.” Huy quên điều gì?', 'Huy is 12 and shorter than some classmates of the same age. Huy worries, “Maybe I will not grow any more.” What did Huy forget?', [
        o('Mỗi người lớn sớm hay muộn khác nhau', 'People grow at different times', 'Đúng rồi! Huy còn ở tuổi vị thành niên, cơ thể vẫn đang lớn.', 'Right! Huy is still in adolescence, and the body is still growing.'),
        o('Ai 12 tuổi cũng phải cao bằng nhau', 'All 12-year-olds must be the same height', 'Các bạn cùng tuổi có thể cao thấp khác nhau. Con nghĩ xem ai cũng lớn cùng một lúc không.', 'Children of the same age can differ in height. Does everyone grow at the same moment?'), // lỗi: tưởng cùng tuổi thì giống nhau
        o('Đến tuổi trưởng thành mới bắt đầu cao', 'Growing taller only starts in adulthood', 'Tuổi ấu thơ và tuổi vị thành niên đều đang lớn. Con xem Huy đang ở giai đoạn nào.', 'Children and teenagers are already growing. Which stage is Huy in?'), // lỗi: nhầm giai đoạn lớn nhanh
        o('Thức khuya thêm một chút sẽ mau cao', 'Staying up later makes you grow faster', 'Ngược lại, tuổi này cần ngủ đủ và ăn đủ. Con nghĩ lại điều Huy đang lo.', 'The opposite is true: at this age you need enough sleep and food. Think again about Huy’s worry.')  // lỗi: hiểu sai điều giúp lớn
      ], 'Tuổi vị thành niên lớn nhanh, nhưng mỗi người sớm muộn một chút. Ngủ đủ, ăn đủ, còn lo thì hỏi người lớn tin cậy.', 'Adolescents grow fast, but some start earlier and some later. Sleep and eat well, and ask a trusted adult if you worry.'),
    q('s5-ls-care-de1', 'explain', 's5-life-stages', 2,
      'Nhà có em 2 tuổi. Đồ nào lọt được vào ống thử rộng 31,7 mm thì dễ gây hóc. Trong bảng (số giả sử), món nào lọt ống, phải cất xa em ngay?', 'There is a 2-year-old at home. Anything that fits into a test tube 31.7 mm wide can cause choking. In the table (made-up numbers), which thing fits and must be kept away at once?', [
        o('Món số 3', 'Thing 3', 'Đúng rồi! 30,17 mm nhỏ hơn 31,7 mm nên món này lọt ống.', 'Right! 30.17 mm is less than 31.7 mm, so it fits into the tube.'),
        o('Món số 1', 'Thing 1', 'Con so phần nguyên trước: 47 lớn hơn 31, nên quả bóng này không lọt ống.', 'Compare the whole numbers first: 47 is more than 31, so this ball does not fit.'), // lỗi: thấy bóng là nghĩ dễ hóc
        o('Món số 2', 'Thing 2', 'Phần nguyên là 41, lớn hơn 31. Con tìm món có chỗ rộng nhất dưới 31,7 mm.', 'The whole part is 41, more than 31. Find a thing whose widest part is under 31.7 mm.'), // lỗi: so sai số thập phân
        o('Món số 4', 'Thing 4', 'Đây là món rộng nhất trong bảng. Ống chỉ rộng 31,7 mm thì món to hay nhỏ mới lọt?', 'This is the widest thing in the table. With a tube 31.7 mm wide, do big or small things fit?')  // lỗi: hiểu ngược
      ], '30,17 < 31,7 nên món số 3 lọt ống. Món to hơn ống cũng nhờ bố mẹ kiểm tra xem có mảnh nhỏ rời ra không.', '30.17 < 31.7, so thing 3 fits. Ask your parents to check bigger things too, in case small parts come off.', FIG.toys),
    q('s5-ls-care-de2', 'real-world', 's5-life-stages', 0,
      'Ông nội 71 tuổi hay dậy ban đêm để đi vệ sinh. Việc nào giúp ông đỡ bị ngã?', 'Grandpa is 71 and often gets up at night to use the bathroom. What helps keep Grandpa from falling?', [
        o('Để đèn sáng dọc lối đi', 'Keep lights on along the way', 'Đúng rồi! Ông thấy rõ đường đi thì đỡ vấp.', 'Right! If Grandpa can see the way clearly, tripping is less likely.'),
        o('Đặt quạt, kéo dây qua lối đi', 'Put a fan there, wire across the way', 'Dây điện vắt ngang dễ làm ông vấp. Lối đi cần gọn, không vướng gì.', 'A wire across the way can trip Grandpa. The way should be clear.'), // lỗi: chỉ nghĩ tới mát, quên dây vướng
        o('Lau sàn ướt ngay trước giờ ngủ', 'Mop the floor just before bed', 'Sàn sạch nhưng còn ướt thì rất trơn. Chỗ nào đọng nước, con lau khô ngay.', 'A clean floor that is still wet is very slippery. Dry up any water at once.'), // lỗi: chỉ nghĩ tới sạch
        o('Nhắc ông đi thật nhanh cho xong', 'Tell Grandpa to walk very fast', 'Đi nhanh lúc trời tối càng dễ vấp. Con nghĩ xem lối đi thiếu thứ gì.', 'Walking fast in the dark makes tripping more likely. What does the way lack?')  // lỗi: giục đi nhanh
      ], 'Người già có thể nhìn kém, nghe kém hơn. Giữ nhà sáng, sàn khô, lối đi gọn. Nếu ông ngã đau, đừng kéo ông dậy; gọi người lớn và 115.', 'Older people may see and hear less well. Keep the home bright, the floor dry and the way clear. If Grandpa falls and hurts, do not pull him up; call an adult and 115.')
  ];

  KL.khoahoc5OnTapDrills = [
    { id: 'khoahoc5-dat-hon-hop', title: { vi: 'Khoa học 5 · Đất, hỗn hợp và dung dịch', en: 'Science 5 · Soil, mixtures and solutions' }, goal: GOAL,
      levels: [lv('s5-sl-comp', 'Trong đất có gì', 'What soil is made of'), lv('s5-sl-role', 'Đất giúp cây thế nào', 'How soil helps plants'), lv('s5-sl-apply', 'Giữ đất và làm đất tốt lên', 'Protecting and improving soil'),
        lv('s5-mx-kind', 'Hỗn hợp và dung dịch', 'Mixtures and solutions'), lv('s5-mx-sep', 'Chọn cách tách các chất', 'Choosing a way to separate'), lv('s5-mx-apply', 'Tách chất trong đời sống', 'Separating in daily life')],
      questions: SOIL },
    { id: 'khoahoc5-hoa-con-nguoi', title: { vi: 'Khoa học 5 · Hoa, tuổi lớn và giữ an toàn', en: 'Science 5 · Flowers, growing up and staying safe' }, goal: GOAL,
      levels: [lv('s5-fl-parts', 'Các bộ phận của hoa', 'The parts of a flower'), lv('s5-fl-poll', 'Từ thụ phấn đến quả và hạt', 'From pollination to fruit and seeds'), lv('s5-bs-rule', 'Cơ thể con là của con', 'Your body belongs to you'),
        lv('s5-bs-tell', 'Nói không và kể với người lớn tin cậy', 'Saying no and telling a trusted adult'), lv('s5-ls-stages', 'Các giai đoạn của đời người', 'Stages of human life'), lv('s5-ls-care', 'Chăm em bé và ông bà an toàn', 'Caring safely for babies and grandparents')],
      questions: LIFE }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5OnTapDrills };
})(typeof window !== 'undefined' ? window : globalThis);

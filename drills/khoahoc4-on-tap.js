/* Ôn tập kĩ năng Khoa học 4: 22 kĩ năng s4-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 44 câu, 4 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 9 bài lessons/s4-*. Số liệu tự đặt đều ghi “giả sử”.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/sinh6-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * An toàn (nước sâu, trời tối, ô tô, bữa ăn): việc nên làm và số khẩn cấp giữ đúng như bài gốc.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc4-on-tap.test.js.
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
  function cloud(x, y) { return path('M' + (x - 44) + ' ' + (y + 18) + ' a18 18 0 0 1 4 -36 a26 26 0 0 1 48 -10 a20 20 0 0 1 34 14 a16 16 0 0 1 2 32 Z', '#e2e8f0', SOFT, 2.5, ' data-part="cloud"'); }
  function flame(x, y) { return path('M' + x + ' ' + (y - 24) + ' q12 14 0 24 q-12 -10 0 -24 Z', '#fb923c', '#c2410c', 2); }
  function candle(x, y) { return box(x - 7, y - 40, 14, 40, '#fef3c7', INK, 2, ' data-part="candle"') + flame(x, y - 42); }

  var FIG = {};
  var YES = ['có', 'yes'], NO = ['không', 'no'];

  /* Ba cốc đã khuấy rồi để yên: lớp hạt dưới đáy, trong suốt, lớp vàng trên mặt. */
  FIG.cups3 = (function () {
    var s = '', i, x;
    for (i = 0; i < 3; i++) {
      x = 36 + i * 118;
      s += box(x, 64, 92, 116, WATER, 'none', 0, ' data-part="water"');
      if (i === 0) s += box(x, 158, 92, 22, '#c08a4b', 'none', 0, ' data-part="bottom"');
      if (i === 2) s += box(x, 64, 92, 20, '#facc15', 'none', 0, ' data-part="top"');
      s += path('M' + x + ' 30 L' + x + ' 180 L' + (x + 92) + ' 180 L' + (x + 92) + ' 30', 'none', INK, 3) + tag(x + 46, 208, String(i + 1));
    }
    return fig(238, s, 'Ba cốc nước đã khuấy rồi để yên. Cốc 1 có một lớp hạt nằm dưới đáy. Cốc 2 trong suốt, không thấy gì. Cốc 3 có một lớp màu vàng nổi trên mặt.',
      'Three glasses of water, stirred and left to stand. Glass 1 has a layer of grains at the bottom. Glass 2 is clear with nothing to see. Glass 3 has a yellow layer on top.');
  })();

  /* Bình cao hẹp và bình thấp rộng. */
  FIG.twoJars = (function () {
    var s = ln(30, 214, 370, 214, SOFT, 4);
    s += box(80, 84, 64, 130, WATER, 'none') + path('M80 40 L80 214 L144 214 L144 40', 'none', INK, 3) + box(220, 138, 130, 76, WATER, 'none') + path('M220 108 L220 214 L350 214 L350 108', 'none', INK, 3);
    return fig(260, s + tx(112, 242, 'A') + tx(285, 242, 'B'), 'Hai bình nước đặt cạnh nhau. Bình A cao và hẹp, mực nước cao. Bình B thấp và rộng, mực nước thấp hơn.', 'Two jars of water side by side. Jar A is tall and narrow with a high water level. Jar B is short and wide with a lower water level.');
  })();

  /* Viên đá trên đĩa, vũng nước trên đĩa, đĩa khô. */
  FIG.iceDry = (function () {
    var plate = function (x) { return '<ellipse cx="' + x + '" cy="118" rx="50" ry="13" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5" data-part="plate"/>'; };
    var s = plate(66) + box(46, 78, 40, 38, '#e0f2fe', BLUE, 5, ' data-part="ice"') + plate(200) + '<ellipse cx="200" cy="117" rx="34" ry="7" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2" data-part="puddle"/>' + plate(334);
    s += arr(120, 80, 146, 80) + arr(254, 80, 280, 80) + tx(133, 62, '?') + tx(267, 62, '?');
    return fig(196, s + t2(66, 158, 'Lúc đầu', 'At first') + t2(200, 158, 'Buổi trưa', 'At noon') + t2(334, 158, 'Hôm sau', 'Next day'),
      'Ba hình của một chiếc đĩa. Lúc đầu có viên nước đá, buổi trưa có vũng nước, hôm sau đĩa khô.', 'Three pictures of one plate. At first there is an ice cube, at noon a puddle, the next day the plate is dry.');
  })();

  /* Bốn kiểu mái bạt nhìn ngang: phẳng, võng, gợn, dốc. */
  FIG.roofs = (function () {
    var s = '';
    [['1', [[0, 30], [140, 30]]], ['2', [[0, 14], [46, 40], [94, 40], [140, 14]]], ['3', [[0, 14], [35, 42], [70, 14], [105, 42], [140, 14]]], ['4', [[0, 6], [140, 46]]]].forEach(function (r, i) {
      var x = 40 + (i % 2) * 180, y = 24 + Math.floor(i / 2) * 124, p = r[1];
      s += ln(x, y + p[0][1], x, y + 90, '#92400e', 5) + ln(x + 140, y + p[p.length - 1][1], x + 140, y + 90, '#92400e', 5) + ln(x - 14, y + 90, x + 154, y + 90, SOFT, 2);
      s += '<polyline data-roof="' + r[0] + '" points="' + p.map(function (k) { return (x + k[0]) + ',' + (y + k[1]); }).join(' ') + '" fill="none" stroke="#2563eb" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>' + tag(x + 70, y + 68, r[0]);
    });
    return fig(256, s, 'Bốn kiểu căng bạt ni lông nhìn ngang. Kiểu 1 nằm ngang, kiểu 2 võng ở giữa, kiểu 3 gợn hai chỗ trũng, kiểu 4 nghiêng hẳn về một phía.',
      'Four ways to stretch a plastic sheet, seen from the side. 1 is level, 2 sags in the middle, 3 has two dips, 4 slopes to one side.');
  })();

  /* Vòng tuần hoàn: 1 biển lên trời, 2 hơi nước tới mây, 3 mưa, 4 sông về biển. */
  FIG.cycle = (function () {
    var s = path('M396 262 L396 150 L352 104 L286 190 L200 214 L200 262 Z', '#bbf7d0', '#15803d', 2) + box(4, 214, 206, 48, '#38bdf8', BLUE, 0, ' data-part="sea"');
    s += path('M340 124 q-16 36 -46 62 q-40 22 -84 32', 'none', '#0ea5e9', 8, ' data-part="river"') + cloud(300, 58);
    [[52, 66], [74, 52], [90, 76], [68, 88]].forEach(function (p) { s += dot(p[0], p[1], 8, '#ffffff', SOFT, ' stroke-dasharray="4 3" data-part="vapour"'); });
    [[284, 86], [304, 86], [324, 86]].forEach(function (p) { s += ln(p[0], p[1], p[0] - 5, p[1] + 20, '#0284c7', 4); });
    s += arr(74, 200, 74, 112) + tag(106, 158, '1') + arr(116, 60, 236, 60) + tag(176, 34, '2') + arr(262, 92, 254, 164) + tag(230, 124, '3') + arr(290, 210, 226, 232) + tag(300, 232, '4');
    return fig(268, s + sw(100, 246, 'Biển', 'Sea') + sw(70, 32, 'Hơi nước', 'Vapour'), 'Sơ đồ nước đi một vòng với bốn mũi tên. Mũi tên 1 từ mặt biển lên hơi nước, 2 từ hơi nước tới đám mây, 3 từ mây xuống đất, 4 theo sông ra biển.',
      'A diagram of water going around with four arrows. Arrow 1 goes from the sea up to vapour, 2 from vapour to the cloud, 3 from the cloud to the ground, 4 along the river to the sea.');
  })();

  /* Sông chảy từ phải sang trái; ống nước thải ở x = 250. */
  FIG.river = (function () {
    var s = box(4, 84, 392, 66, '#7dd3fc', BLUE, 0, ' data-part="river"') + arr(230, 134, 150, 134, BLUE, ' data-part="flow"');
    s += box(238, 40, 24, 50, '#78716c', INK, 0, ' data-part="pipe"') + path('M240 92 q10 14 -8 26 M252 92 q2 16 -12 28', 'none', '#713f12', 5);
    [['1', 46], ['2', 116], ['3', 186], ['4', 340]].forEach(function (p) { s += tag(p[1], 106, p[0]); });
    return fig(212, s + t2(90, 34, 'Ống nước thải', 'Waste pipe', 'start') + t2(200, 176, 'Mũi tên: chiều nước chảy', 'Arrow: the way the water flows'),
      'Một khúc sông có nước chảy từ phải sang trái và bốn chỗ được đánh số. Ống nước thải đổ vào sông ở giữa chỗ 3 và chỗ 4. Chỗ 1, 2, 3 nằm bên trái ống, chỗ 4 nằm bên phải ống.',
      'A stretch of river flowing from right to left with four numbered spots. A waste pipe pours in between spots 3 and 4. Spots 1, 2 and 3 are left of the pipe, spot 4 is right of it.');
  })();

  FIG.levels = fig(154, table([14, 142, 264, 386], [['Lúc đo', 'Time'], ['Chậu mở', 'Open'], ['Chậu đậy', 'Covered']], [[['Ngày đầu', 'First day'], '20 cm', '20 cm'], [['Sau 5 ngày', '5 days on'], '17 cm', '20 cm']]),
    'Bảng mực nước của hai chậu. Ngày đầu cả hai đều 20 cm. Sau 5 ngày, chậu mở còn 17 cm, chậu đậy vẫn 20 cm.', 'Table of water levels in two tanks. On the first day both are 20 cm. After 5 days the open tank is 17 cm and the covered tank is still 20 cm.');

  /* Chai nhựa, bóng bay xẹp nằm trong chai, miệng bóng trùm lên miệng chai. */
  FIG.bottle = (function () {
    var s = path('M182 52 L182 84 Q136 104 136 140 L136 226 Q136 236 146 236 L254 236 Q264 236 264 226 L264 140 Q264 104 218 84 L218 52 Z', '#f0f9ff', INK, 3, ' data-part="bottle"');
    s += path('M190 50 L190 92 Q176 128 200 142 Q224 128 210 92 L210 50 Z', '#f87171', '#991b1b', 2.5, ' data-part="balloon"') + path('M176 62 L176 46 Q200 34 224 46 L224 62 Z', '#f87171', '#991b1b', 2.5);
    return fig(256, s + t2(26, 118, 'Bóng bay', 'Balloon', 'start') + ln(118, 112, 184, 118, SOFT, 2) + t2(290, 178, 'Chai nhựa', 'Bottle', 'start') + ln(266, 172, 284, 172, SOFT, 2), 'Một quả bóng bay xẹp nằm trong chai nhựa. Miệng bóng trùm kín lên miệng chai.', 'A limp balloon hangs inside a plastic bottle. The mouth of the balloon is stretched over the mouth of the bottle.');
  })();

  /* Hai cốc úp ngược phía trên chậu nước; đáy cốc 2 có lỗ. */
  FIG.cupsHole = (function () {
    var s = box(24, 176, 352, 74, '#7dd3fc', BLUE, 0, ' data-part="tank"');
    [['1', 74], ['2', 236]].forEach(function (c) {
      var x = c[1], hole = c[0] === '2';
      s += path('M' + x + ' 150 L' + (x + 12) + ' 56 L' + (x + 78) + ' 56 L' + (x + 90) + ' 150', '#f8fafc', INK, 3.5) + dot(x + 45, 80, 19, '#fde68a', '#a16207', ' data-part="paper"') + path('M' + (x + 34) + ' 78 l8 -8 l6 12 l8 -8', 'none', '#a16207', 2);
      if (hole) s += box(x + 60, 50, 10, 11, '#f8fafc', '#f8fafc', 0, ' data-part="hole"') + ln(x + 65, 24, x + 65, 44, '#dc2626', 3);
      s += arr(x + 45, 112, x + 45, 146) + tag(x + 45, 220, c[0]);
    });
    return fig(262, s + t2(236, 28, 'Lỗ nhỏ', 'Small hole'), 'Hai cốc nhựa úp ngược trên mặt nước, trong mỗi cốc có giấy khô nhét ở đáy. Đáy cốc 2 có một lỗ nhỏ, đáy cốc 1 kín.',
      'Two plastic cups held upside down above water, each with dry paper pushed into its base. The base of cup 2 has a small hole; the base of cup 1 is whole.');
  })();

  /* Ba cây nến: 1 cốc to úp kín, 2 ống hở hai đầu kê cao, 3 cốc nhỏ úp kín. */
  FIG.jars = (function () {
    var s = ln(16, 190, 384, 190, SOFT, 4) + [76, 206, 330].map(function (x) { return candle(x, 189); }).join('');
    s += path('M26 188 L26 60 Q26 48 38 48 L114 48 Q126 48 126 60 L126 188', 'none', BLUE, 3.5, ' data-jar="1"') + ln(160, 48, 160, 176, BLUE, 3.5, ' data-jar="2"') + ln(252, 48, 252, 176, BLUE, 3.5) + box(154, 178, 12, 11, '#a8a29e') + box(246, 178, 12, 11, '#a8a29e');
    s += path('M298 188 L298 118 Q298 108 308 108 L352 108 Q362 108 362 118 L362 188', 'none', BLUE, 3.5, ' data-jar="3"');
    return fig(244, s + tag(76, 216, '1') + tag(206, 216, '2') + tag(330, 216, '3'), 'Ba cây nến giống nhau đang cháy trên bàn. Nến 1 ở trong cốc to úp kín. Nến 2 ở trong ống thuỷ tinh hở cả hai đầu, được kê cao khỏi bàn. Nến 3 ở trong cốc nhỏ úp kín.',
      'Three identical candles burning on a table. Candle 1 is under a large closed glass. Candle 2 is inside a glass tube open at both ends and raised off the table. Candle 3 is under a small closed glass.');
  })();

  /* Đèn kéo quân: nến ở dưới, chong chóng ở trên. */
  FIG.lantern = (function () {
    var s = box(152, 60, 140, 150, '#fff7ed', '#b45309', 4) + ln(222, 60, 222, 150, INK, 2) + candle(222, 209);
    s += path('M222 86 L168 76 L168 94 Z M222 86 L276 78 L276 96 Z', '#f87171', '#991b1b', 2, ' data-part="wheel"') + dot(222, 86, 4, INK);
    return fig(232, s + t2(8, 80, 'Chong chóng', 'Wheel', 'start') + t2(312, 176, 'Nến', 'Candle', 'start') + ln(236, 184, 306, 172, SOFT, 2), 'Một chiếc đèn kéo quân. Phía dưới có cây nến đang cháy, phía trên ngọn nến có cái chong chóng nằm ngang gắn vào trục.',
      'A spinning lantern. A candle burns at the bottom, and above the flame a flat paper wheel is fixed to a rod.');
  })();

  /* Bờ biển ban đêm, nhiệt độ giả sử. */
  FIG.beach = (function () {
    var s = box(4, 4, 392, 140, '#1e3a5f', 'none', 12) + dot(340, 40, 18, '#fef9c3', '#fef9c3') + path('M4 144 L200 144 L236 172 L236 216 L4 216 Z', '#fcd34d', '#b45309', 2, ' data-part="sand"') + path('M206 150 L396 150 L396 216 L236 216 L236 172 Z', '#38bdf8', BLUE, 2, ' data-part="sea"');
    s += cell(40, 78, 110, 40, '22 °C', '22 °C') + cell(250, 78, 110, 40, '26 °C', '26 °C');
    return fig(222, s + sw(100, 188, 'Bãi cát', 'Sand') + sw(316, 194, 'Mặt biển', 'Sea'), 'Bờ biển lúc ban đêm (số giả sử). Không khí trên bãi cát bên trái 22 °C, trên mặt biển bên phải 26 °C.', 'The seaside at night (made-up numbers). The air over the sand on the left is 22 °C; over the sea on the right it is 26 °C.');
  })();

  /* Biểu đồ cột điện gió, 3,4 đơn vị vẽ cho 1 đơn vị điện. */
  FIG.windBars = (function () {
    var s = '', y0 = 196, k = 3.4;
    [10, 20, 30, 40].forEach(function (v) { s += ln(64, y0 - v * k, 380, y0 - v * k, '#cbd5e1', 1.5) + tx(54, y0 - v * k + 7, String(v), 'end'); });
    [['T2', 'Mon', 30], ['T3', 'Tue', 24], ['T4', 'Wed', 2], ['T5', 'Thu', 36]].forEach(function (b, i) { var x = 84 + i * 76; s += box(x, y0 - b[2] * k, 44, b[2] * k, '#60a5fa', INK, 0, ' data-bar="' + b[0] + '"') + sw(x + 22, 222, b[0], b[1]); });
    return fig(238, s + ln(64, y0, 384, y0, INK, 2.5) + ln(64, y0, 64, 44, INK, 2.5) + sw(74, 32, 'Lượng điện mỗi ngày', 'Electricity each day', 'start'), 'Biểu đồ cột lượng điện một cột điện gió làm ra (số giả sử): thứ Hai 30, thứ Ba 24, thứ Tư 2, thứ Năm 36.',
      'Bar chart of the electricity made by one wind turbine (made-up numbers): Monday 30, Tuesday 24, Wednesday 2, Thursday 36.');
  })();

  FIG.forecast = fig(196, table([14, 176, 386], [['Lúc', 'Time'], ['Tin báo', 'Forecast']], [[['Buổi sáng', 'Morning'], ['gió nhẹ', 'light wind']], [['Buổi chiều', 'Afternoon'], ['gió mạnh dần', 'wind rising']], [['Buổi tối', 'Evening'], ['bão vào', 'storm arrives']]]),
    'Bảng tin báo thời tiết. Buổi sáng gió nhẹ, buổi chiều gió mạnh dần, buổi tối bão vào.', 'A weather forecast table. Morning: light wind. Afternoon: wind rising. Evening: the storm arrives.');

  FIG.signs = fig(238, table([14, 56, 248, 386], [['Số', 'No.'], ['Dấu hiệu', 'Sign'], ['Gợi ý thiếu', 'May lack']],
    [['1', ['Khó nhìn chập tối', 'Poor dusk sight'], ['vitamin A', 'vitamin A']], ['2', ['Da xanh, hay mệt', 'Pale and tired'], ['sắt', 'iron']], ['3', ['Tăng cân rất nhanh', 'Fast weight gain'], ['đạm', 'protein']], ['4', ['Bé có chân cong', 'Bowed legs'], ['vitamin D', 'vitamin D']]]),
    'Bảng ghép dấu hiệu với chất có thể thiếu. Dòng 1: khó nhìn lúc chập tối, vitamin A. Dòng 2: da xanh, hay mệt, sắt. Dòng 3: tăng cân rất nhanh, đạm. Dòng 4: trẻ nhỏ chân cong, vitamin D.',
    'Table matching signs with what may be lacking. Row 1: poor sight at dusk, vitamin A. Row 2: pale and often tired, iron. Row 3: very fast weight gain, protein. Row 4: a small child with bowed legs, vitamin D.');

  FIG.growth = fig(196, table([14, 142, 264, 386], [['Lần đo', 'Check'], ['Cao', 'Height'], ['Nặng', 'Weight']], [[['Tháng 1', 'January'], '132 cm', '30 kg'], [['Tháng 4', 'April'], '133 cm', '34 kg'], [['Tháng 7', 'July'], '134 cm', '38 kg']]),
    'Bảng đo của một bạn (số giả sử). Tháng 1: cao 132 cm, nặng 30 kg. Tháng 4: 133 cm, 34 kg. Tháng 7: 134 cm, 38 kg.', 'One child’s measurements (made-up numbers). January: 132 cm, 30 kg. April: 133 cm, 34 kg. July: 134 cm, 38 kg.');

  FIG.dates = fig(238, table([14, 130, 386], [['Hộp', 'Box'], ['HSD', 'Use by']], [['1', '09/11/2026'], ['2', '28/10/2026'], ['3', '11/09/2026'], ['4', '05/12/2026']]),
    'Bảng hạn sử dụng ghi trên bốn hộp. Hộp 1: 09/11/2026. Hộp 2: 28/10/2026. Hộp 3: 11/09/2026. Hộp 4: 05/12/2026.', 'Table of the use-by dates printed on four boxes. Box 1: 09/11/2026. Box 2: 28/10/2026. Box 3: 11/09/2026. Box 4: 05/12/2026.');

  FIG.label = fig(208, box(40, 20, 320, 168, '#fefce8', '#a16207', 12) + tx(200, 54, 'HSD: 20/10/2026') + ln(60, 72, 340, 72, '#a16207', 2) + t2(200, 104, 'Sau khi mở: để lạnh', 'After opening: keep cold') + t2(200, 152, 'và dùng trong 5 ngày', 'and use within 5 days'),
    'Nhãn trên một hộp phô mai. HSD 20/10/2026. Sau khi mở, để lạnh và dùng trong 5 ngày.', 'The label on a box of cheese. HSD (use by) 20/10/2026. After opening, keep cold and use within 5 days.');

  /* Bốn lon: 1 phồng, 2 nguyên vẹn, 3 móp mép, 4 rỉ. */
  FIG.cans = (function () {
    var s = '', X = [20, 114, 208, 302];
    X.forEach(function (x, i) {
      var k = String(i + 1), side = i === 2 ? 'M' + x + ' 50 L' + x + ' 150 L' + (x + 78) + ' 150 L' + (x + 78) + ' 118 L' + (x + 54) + ' 100 L' + (x + 78) + ' 82 L' + (x + 78) + ' 50 Z' : 'M' + x + ' 50 L' + x + ' 150 L' + (x + 78) + ' 150 L' + (x + 78) + ' 50 Z';
      s += path(side, '#cbd5e1', INK, 3, ' data-can="' + k + '"') + box(x + 2, 78, i === 2 ? 50 : 74, 44, '#fca5a5', 'none');
      if (i === 0) s += path('M' + x + ' 50 Q' + (x + 39) + ' 14 ' + (x + 78) + ' 50 Z', '#e2e8f0', INK, 3, ' data-part="bulge"') + path('M' + x + ' 150 Q' + (x + 39) + ' 180 ' + (x + 78) + ' 150 Z', '#e2e8f0', INK, 3);
      if (i === 3) [[14, 60, 8], [28, 66, 6], [60, 58, 9], [50, 138, 8], [18, 140, 9], [66, 132, 6]].forEach(function (p) { s += dot(x + p[0], p[1], p[2], '#9a3412', '#7c2d12', ' data-part="rust"'); });
      s += tag(x + 39, 206, k);
    });
    return fig(234, s, 'Bốn lon cùng loại. Lon 1 phồng ở nắp và đáy. Lon 2 thẳng, phẳng, sạch. Lon 3 bị móp sâu một bên. Lon 4 có nhiều vết rỉ nâu.', 'Four cans of the same kind. Can 1 bulges at the lid and base. Can 2 is straight, flat and clean. Can 3 has a deep dent on one side. Can 4 has many brown rust spots.');
  })();

  /* Lá cờ đỏ trên cột ở bãi biển. */
  FIG.flag = fig(190, box(4, 104, 392, 82, '#fcd34d', 'none', 0) + path('M4 128 q24 -22 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 L396 98 L4 98 Z', '#38bdf8', BLUE, 2) + ln(180, 26, 180, 168, '#78716c', 6) + path('M183 28 L276 28 L276 84 L183 84 Z', '#dc2626', '#7f1d1d', 2.5, ' data-part="flag"'),
    'Một lá cờ màu đỏ treo trên cột ở bãi biển, phía sau là sóng.', 'A plain red flag on a pole at the beach, with waves behind it.');

  FIG.places = fig(238, table([14, 68, 178, 284, 386], [['Chỗ', 'No.'], ['Nước', 'Water'], ['Cho bơi?', 'Allowed?'], ['Ai trông', 'Watcher']],
    [['1', ['êm', 'calm'], NO, ['bố', 'father']], ['2', ['nông', 'shallow'], NO, ['anh lớp 7', 'brother']], ['3', ['êm, mát', 'cool'], YES, ['chưa có', 'nobody']], ['4', ['gợn nhẹ', 'ripples'], YES, ['cứu hộ', 'lifeguard']]]),
    'Bảng bốn chỗ nước. Chỗ 1: nước êm, không cho bơi, có bố trông. Chỗ 2: nước nông, không cho bơi, anh lớp 7 trông. Chỗ 3: nước êm mát, cho bơi, chưa có ai trông. Chỗ 4: nước gợn nhẹ, cho bơi, có cứu hộ trông.',
    'Table of four places with water. 1: calm, swimming not allowed, father watching. 2: shallow, not allowed, a grade 7 brother watching. 3: cool and calm, allowed, nobody watching. 4: small ripples, allowed, a lifeguard watching.');

  /* Nhìn từ trên cao: xe chiếu đèn từ trái, An đeo dải phản quang; bốn người nhìn. */
  FIG.reflect = (function () {
    var s = path('M82 104 L300 78 L300 130 Z', '#fef9c3', 'none', 0, ' data-part="beam"') + box(4, 60, 392, 92, 'none', LINE, 0) + box(18, 76, 66, 56, '#60a5fa', INK, 10, ' data-part="car"') + dot(82, 88, 5, '#fde047') + dot(82, 120, 5, '#fde047');
    s += dot(306, 104, 17, '#334155', INK, ' data-part="child"') + ln(289, 92, 289, 116, '#22d3ee', 7, ' data-part="strip"');
    s += tag(50, 104, '1') + tag(190, 30, '2') + tag(364, 104, '3') + tag(306, 184, '4');
    return fig(262, s + t2(196, 222, 'Vạch xanh: dải phản quang', 'Blue line: reflective strip'), 'Hình nhìn từ trên cao. Ô tô bên trái chiếu đèn sang phải, tới dải phản quang trên áo của An. Người số 1 ngồi trong ô tô, số 2 đứng bên lề trên, số 3 đứng sau lưng An, số 4 đứng bên lề dưới.',
      'A view from above. A car on the left shines its lights to the right, onto the reflective strip on An’s coat. Person 1 sits in the car, person 2 stands on the upper side, person 3 stands behind An, person 4 stands on the lower side.');
  })();

  /* Khoảng cách tài xế bắt đầu thấy, 2 đơn vị vẽ cho 1 m. */
  FIG.seen = (function () {
    var s = '';
    [['Áo tối', 'Dark coat', 25, '#475569'], ['Áo sáng', 'Light coat', 60, '#fde68a'], ['Dải phản quang', 'Reflective strip', 125, '#67e8f9']].forEach(function (b, i) { var y = 20 + i * 62; s += sw(24, y + 16, b[0], b[1], 'start') + box(24, y + 24, b[2] * 2, 26, b[3], INK, 3, ' data-bar="' + b[2] + '"') + tx(24 + b[2] * 2 + 10, y + 44, b[2] + ' m', 'start'); });
    return fig(212, s, 'Biểu đồ thanh ngang, khoảng cách tài xế bắt đầu thấy: áo tối 25 m, áo sáng 60 m, dải phản quang 125 m.', 'Bar chart of how far away a driver starts to see: dark coat 25 m, light coat 60 m, reflective strip 125 m.');
  })();

  FIG.strips = fig(238, table([14, 100, 196, 288, 386], [['Bạn', 'Child'], ['Trước', 'Front'], ['Sau', 'Back'], ['Áo sáng', 'Light']], [['Vy', YES, NO, YES], [['Sơn', 'Son'], NO, YES, YES], [['Hà', 'Ha'], YES, YES, NO], [['Đạt', 'Dat'], NO, NO, YES]]),
    'Bảng dải phản quang của bốn bạn. Vy: mặt trước có, mặt sau không, áo sáng màu. Sơn: trước không, sau có, áo sáng màu. Hà: trước có, sau có, áo không sáng màu. Đạt: trước không, sau không, áo sáng màu.',
    'Table of reflective strips on four children. Vy: front yes, back no, light coat. Son: front no, back yes, light coat. Ha: front yes, back yes, coat not light. Dat: front no, back no, light coat.');

  FIG.heat = fig(150, box(24, 22, 140, 62, '#fecaca', '#b91c1c', 12, ' data-mid="cell"') + tx(94, 60, '43 °C') + box(236, 22, 140, 62, '#fde68a', '#b45309', 12, ' data-mid="cell"') + tx(306, 60, '37 °C') + tx(200, 60, '?') + t2(94, 110, 'Khí trong xe', 'Air in the car') + t2(306, 110, 'Cơ thể', 'The body'),
    'Hai ô cạnh nhau: không khí trong xe kín 43 °C (số giả sử) và cơ thể 37 °C, ở giữa có dấu hỏi.', 'Two boxes side by side: the air in a closed car at 43 °C (made-up number) and the body at 37 °C, with a question mark between them.');

  /* Nhiệt độ trong xe kín theo phút (giả sử): 27, 38, 43, 46, 48; 1 °C là 7 đơn vị vẽ. */
  FIG.carGraph = (function () {
    var X = function (t) { return 64 + t * 7.4; }, Y = function (v) { return 224 - (v - 25) * 7; }, s = sw(14, 32, 'Nhiệt độ trong xe (°C)', 'Temperature in the car (°C)', 'start');
    [25, 30, 35, 40, 45, 50].forEach(function (v) { s += ln(64, Y(v), 372, Y(v), '#cbd5e1', 1.5) + tx(54, Y(v) + 7, String(v), 'end'); });
    [0, 10, 20, 30, 40].forEach(function (t) { s += ln(X(t), 224, X(t), 48, '#e2e8f0', 1.5) + tx(X(t), 250, String(t)); });
    var pts = [[0, 27], [10, 38], [20, 43], [30, 46], [40, 48]];
    s += ln(64, 224, 384, 224, INK, 2.5) + ln(64, 224, 64, 44, INK, 2.5) + '<polyline data-part="car" points="' + pts.map(function (p) { return r1(X(p[0])) + ',' + r1(Y(p[1])); }).join(' ') + '" fill="none" stroke="#dc2626" stroke-width="4"/>' + pts.map(function (p) { return dot(X(p[0]), Y(p[1]), 5, '#dc2626', '#7f1d1d'); }).join('');
    return fig(290, s + sw(214, 276, 'Số phút xe đỗ ngoài nắng', 'Minutes parked in the sun'), 'Đồ thị nhiệt độ trong xe đóng kín (số giả sử): lúc đầu 27 °C, sau 10 phút 38 °C, sau 20 phút 43 °C, sau 30 phút 46 °C, sau 40 phút 48 °C.',
      'Graph of the temperature in a closed car (made-up numbers): 27 °C at the start, 38 °C after 10 minutes, 43 °C after 20 minutes, 46 °C after 30 minutes, 48 °C after 40 minutes.');
  })();

  /* ---------- 1. Nước ---------- */
  var WATERQ = [
    q('s4-wt-props-de1', 'explain', 's4-water', 1,
      'Ba cốc nước, mỗi cốc thêm một thứ: đường, cát hoặc dầu ăn. Khuấy kĩ rồi để yên thì như hình. Mỗi cốc đã thêm thứ gì?', 'One thing was added to each glass of water: sugar, sand or cooking oil. After stirring and standing they look like the picture. What went into each glass?', [
        o('1 cát, 2 đường, 3 dầu ăn', '1 sand, 2 sugar, 3 oil', 'Đúng rồi! Cát lắng xuống đáy, đường tan nên không thấy nữa, dầu ăn nổi lên trên.', 'Right! Sand settles, sugar dissolves out of sight, and oil floats on top.'),
        o('1 đường, 2 cát, 3 dầu ăn', '1 sugar, 2 sand, 3 oil', 'Cốc 3 hợp lí rồi. Cốc 1 còn lớp hạt dưới đáy, mà đường khuấy kĩ thì có còn hạt không?', 'Glass 3 fits. Glass 1 still has grains at the bottom. Are any grains left when sugar is stirred well?'), // lỗi: không nhớ đường tan
        o('1 cát, 2 dầu ăn, 3 đường', '1 sand, 2 oil, 3 sugar', 'Cốc 1 hợp lí rồi. Cốc 3 có lớp màu vàng nổi trên mặt, con nghĩ xem thứ nào nổi được.', 'Glass 1 fits. Glass 3 has a yellow layer floating on top. Which of the three can float?'), // lỗi: tưởng dầu ăn tan
        o('1 dầu ăn, 2 đường, 3 cát', '1 oil, 2 sugar, 3 sand', 'Cốc 2 hợp lí rồi. Con xem lại hai cốc kia: cát rơi xuống đáy hay nổi lên mặt nước?', 'Glass 2 fits. Check the other two: does sand drop to the bottom or float up?')  // lỗi: đổi chỗ nổi và chìm
      ], 'Đường tan trong nước. Cát và dầu ăn không tan: cát lắng xuống đáy, dầu ăn nổi lên trên.', 'Sugar dissolves in water. Sand and oil do not: sand sinks to the bottom, oil floats on top.', FIG.cups3),
    q('s4-wt-props-de2', 'real-world', 's4-water', 2,
      'Hai bình trong hình khác nhau cả về chiều cao và bề rộng. Làm cách nào để biết bình nào chứa nhiều nước hơn?', 'The two jars differ in both height and width. How can you find out which one holds more water?', [
        o('Rót vào hai ca giống nhau có vạch', 'Pour each into matching measuring jugs', 'Đúng rồi! Nước theo hình vật chứa, nên phải đưa về cùng một loại ca mới so được.', 'Right! Water takes the shape of its container, so use the same kind of jug to compare.'),
        o('Xem bình nào có mực nước cao hơn', 'See which jar has the higher water level', 'Bình hẹp làm mực nước dâng cao dù nước không nhiều. Con để ý cả bề rộng của bình nhé.', 'A narrow jar makes the level rise even with little water. Look at the width too.'), // lỗi: chỉ so mực nước
        o('Xem bình nào to và rộng hơn', 'See which jar is bigger and wider', 'Bình to có thể chỉ đựng một ít nước. Con cần so phần nước, không phải so cái bình.', 'A big jar may hold only a little water. Compare the water, not the jar.'), // lỗi: so vỏ bình
        o('Nhìn xem nước bình nào trong hơn', 'See which water looks clearer', 'Nước trong hay đục không cho biết có bao nhiêu nước. Con tìm cách đo lượng nước.', 'Clear or cloudy tells nothing about how much there is. Find a way to measure it.')  // lỗi: nhầm độ trong với lượng nước
      ], 'Nước không có hình dạng nhất định. Muốn so lượng nước, con rót sang hai ca giống nhau có vạch rồi đọc.', 'Water has no fixed shape. To compare amounts, pour into two matching jugs and read the marks.', FIG.twoJars),
    q('s4-wt-state-de1', 'explain', 's4-water', 0,
      'Bi để quên viên nước đá trên đĩa như hình. Hai dấu hỏi lần lượt là sự chuyển thể nào?', 'Bi forgot an ice cube on a plate, as shown. Which two changes of state do the question marks stand for, in order?', [
        o('Nóng chảy rồi bay hơi', 'Melting, then evaporation', 'Đúng rồi! Đá thành nước lỏng, sau đó nước lỏng thành hơi nước bay vào không khí.', 'Right! Ice turns to liquid water, then the water turns to vapour in the air.'),
        o('Nóng chảy rồi ngưng tụ', 'Melting, then condensation', 'Bước đầu hợp lí rồi. Ngưng tụ là từ khí thành lỏng, còn ở đây vũng nước cạn mất.', 'The first step fits. Condensation goes from gas to liquid, but here the puddle dried up.'), // lỗi: nhầm bay hơi với ngưng tụ
        o('Đông đặc rồi bay hơi', 'Freezing, then evaporation', 'Bước sau hợp lí rồi. Đông đặc là từ lỏng thành rắn, con xem lại lúc đầu có gì trên đĩa.', 'The second step fits. Freezing goes from liquid to solid. What was on the plate at first?'), // lỗi: nhầm nóng chảy với đông đặc
        o('Bay hơi rồi nóng chảy', 'Evaporation, then melting', 'Hai tên này đang bị đảo thứ tự. Con nhìn lại hình giữa xem viên đá đã thành gì.', 'These names are in the wrong order. Look at the middle picture: what did the ice become?')  // lỗi: đảo thứ tự
      ], 'Rắn thành lỏng là nóng chảy. Lỏng thành khí là bay hơi, và nước bay hơi cả khi chưa sôi.', 'Solid to liquid is melting. Liquid to gas is evaporation, and water evaporates even without boiling.', FIG.iceDry),
    q('s4-wt-state-de2', 'what-if', 's4-water', 3,
      'Mẹ úp hai cái đĩa sứ lên hai bát canh nóng như nhau. Đĩa thứ nhất vừa lấy từ tủ lạnh, đĩa thứ hai vừa tráng nước nóng. Mặt dưới đĩa nào đọng nhiều giọt nước hơn?', 'Mum covers two identical bowls of hot soup with china plates. The first plate is straight from the fridge, the second was just rinsed in hot water. Which plate gets more drops underneath?', [
        o('Đĩa lạnh, vì hơi nước ngưng tụ', 'The cold one, as vapour condenses', 'Đúng rồi! Hơi nước từ bát canh gặp đĩa lạnh thì đọng lại thành giọt.', 'Right! Vapour from the soup meets the cold plate and turns into drops.'),
        o('Đĩa nóng, vì nóng làm ra nước', 'The hot one, as heat makes water', 'Hơi nóng không tự làm ra nước. Con nhớ lại hơi nước cần gặp vật thế nào thì mới đọng lại.', 'Heat does not make water. What kind of surface must vapour meet to form drops?'), // lỗi: nghĩ nóng sinh ra nước
        o('Như nhau, vì hai bát canh giống nhau', 'The same, as both soups are alike', 'Hai bát canh giống nhau, nhưng hai cái đĩa thì khác. Con xem đĩa nào giúp hơi nước đọng lại.', 'The soups are alike, but the plates are not. Which plate helps vapour form drops?'), // lỗi: bỏ qua nhiệt độ của đĩa
        o('Đĩa lạnh, vì nước trong đĩa thấm ra', 'The cold one, as water leaks from it', 'Chọn đĩa thì hợp lí, nhưng đĩa sứ không chứa nước bên trong để thấm ra. Nước đến từ bát canh.', 'The plate is a sensible pick, but china holds no water to leak. The water comes from the soup.')  // lỗi: tưởng nước thấm từ vật lạnh
      ], 'Hơi nước gặp vật lạnh thì ngưng tụ thành giọt. Vật càng lạnh, giọt nước càng dễ đọng.', 'Vapour condenses on cold things. The colder the surface, the more easily drops form.'),
    q('s4-wt-apply-de1', 'real-world', 's4-water', 3,
      'Hiên lớp con có mái bạt ni lông. Căng bạt theo kiểu nào trong hình thì nước mưa không đọng lại trên mái?', 'Your class porch has a plastic sheet for a roof. Which way of stretching it keeps rain from collecting on top?', [
        o('Kiểu 4', 'Way 4', 'Đúng rồi! Bạt nghiêng một phía thì nước chảy từ chỗ cao xuống chỗ thấp rồi rơi ra ngoài.', 'Right! On a sheet that slopes one way, water runs from high to low and drops off the edge.'),
        o('Kiểu 1', 'Way 1', 'Bạt nằm ngang không có chỗ cao, chỗ thấp nên nước khó chảy đi. Con tìm mái có độ dốc.', 'A level sheet has no high or low side, so water hardly moves. Look for a slope.'), // lỗi: tưởng mái phẳng là thoát nước
        o('Kiểu 2', 'Way 2', 'Nước chảy về chỗ thấp nhất. Ở mái này chỗ thấp nhất nằm ngay giữa bạt.', 'Water runs to the lowest place. On this roof the lowest place is the middle of the sheet.'), // lỗi: thấy có dốc là đủ
        o('Kiểu 3', 'Way 3', 'Mái này có dốc nhưng còn hai chỗ trũng. Nước chảy vào đó rồi có thoát ra được không?', 'This roof slopes, but it has two dips. Can the water in them get out?')  // lỗi: không thấy hai chỗ trũng
      ], 'Nước chảy từ cao xuống thấp và không thấm qua ni lông. Mái cần dốc hẳn ra ngoài, không có chỗ trũng.', 'Water flows from high to low and does not soak through plastic. A roof must slope outwards with no dips.', FIG.roofs),
    q('s4-wt-apply-de2', 'real-world', 's4-water', 0,
      'Chậu cây có một lỗ to ở đáy. Con muốn nước thừa thoát ra được mà đất không trôi theo. Con nên lót thứ gì lên lỗ?', 'A plant pot has a big hole in its base. You want extra water to drain out without washing the soil away. What should you lay over the hole?', [
        o('Một miếng vải', 'A piece of cloth', 'Đúng rồi! Nước thấm qua vải, còn đất bị giữ lại.', 'Right! Water soaks through cloth while the soil stays in.'),
        o('Một miếng ni lông', 'A plastic sheet', 'Ni lông giữ được đất, nhưng nước có thấm qua ni lông không?', 'Plastic holds the soil, but can water soak through plastic?'), // lỗi: quên ni lông không thấm
        o('Một cái đĩa thuỷ tinh', 'A glass plate', 'Thuỷ tinh không cho nước thấm qua, nên nước thừa sẽ đọng lại trong chậu.', 'Water cannot soak through glass, so the extra water stays in the pot.'), // lỗi: chỉ nghĩ tới giữ đất
        o('Một thìa muối', 'A spoon of salt', 'Muối gặp nước thì tan mất, không che được lỗ. Con tìm thứ vừa bền vừa thấm nước.', 'Salt dissolves in water and cannot cover the hole. Find something that lasts and lets water through.')  // lỗi: quên muối tan
      ], 'Nước thấm qua vải, giấy, đất nhưng không thấm qua ni lông, thuỷ tinh, kim loại.', 'Water soaks through cloth, paper and soil, but not through plastic, glass or metal.'),
    q('s4-wc-cycle-de1', 'explain', 's4-water-cycle', 1,
      'Hình vẽ nước đi một vòng. Ở mũi tên nào nước đổi từ thể khí sang thể lỏng?', 'The picture shows water going around. At which arrow does water change from gas to liquid?', [
        o('Mũi tên 2', 'Arrow 2', 'Đúng rồi! Hơi nước gặp lạnh ngưng tụ thành những giọt nước rất nhỏ, tạo thành mây.', 'Right! Vapour meets the cold and condenses into tiny drops that make a cloud.'),
        o('Mũi tên 1', 'Arrow 1', 'Ở đây nước biển bay lên thành hơi nước. Con xem đó là từ thể nào sang thể nào.', 'Here sea water rises as vapour. From which state to which state is that?'), // lỗi: đảo chiều chuyển thể
        o('Mũi tên 3', 'Arrow 3', 'Hạt mưa đang rơi vốn đã là nước lỏng, không đổi thể nữa. Mây làm bằng gì nhỉ?', 'Falling raindrops are already liquid, so nothing changes. What are clouds made of?'), // lỗi: tưởng mây là hơi nước
        o('Mũi tên 4', 'Arrow 4', 'Nước sông chảy ra biển vẫn ở thể lỏng từ đầu đến cuối.', 'River water stays liquid all the way to the sea.')  // lỗi: nhầm chảy với chuyển thể
      ], 'Từ khí sang lỏng là ngưng tụ. Mây gồm rất nhiều giọt nước nhỏ, không phải hơi nước.', 'Gas to liquid is condensation. A cloud is made of many tiny water drops, not vapour.', FIG.cycle),
    q('s4-wc-cycle-de2', 'find-error', 's4-water-cycle', 2,
      'Minh lo: “Ngày nào nắng cũng làm nước biển bay hơi, chẳng mấy chốc biển sẽ cạn.” Minh quên điều gì?', 'Minh worries, “The sun evaporates sea water every day, so the sea will soon dry up.” What did Minh forget?', [
        o('Nước theo mưa và sông lại về biển', 'Rain and rivers return water to the sea', 'Đúng rồi! Nước đi một vòng rồi quay lại, chứ không bay đi mất.', 'Right! Water goes round and comes back; it is not lost.'),
        o('Nước biển mặn nên không bay hơi', 'Sea water is salty, so it stays put', 'Nước biển vẫn bay hơi, chỉ có muối ở lại. Con đi tiếp xem hơi nước đó về đâu.', 'Sea water does evaporate; only the salt stays. Follow where that vapour goes next.'), // lỗi: tưởng nước mặn không bay hơi
        o('Nắng chỉ làm ao và hồ bay hơi', 'The sun only evaporates ponds and lakes', 'Nắng chiếu xuống cả biển, nên biển cũng bay hơi. Con nghĩ tới lúc trời mưa.', 'The sun shines on the sea too, so it also evaporates. Think about when it rains.'), // lỗi: nghĩ chỉ ao hồ bay hơi
        o('Hơi nước rơi thẳng xuống biển ngay', 'Vapour falls straight back at once', 'Hơi nước bay lên chứ không rơi xuống ngay. Trước khi rơi, hơi nước phải thành gì?', 'Vapour rises; it does not drop at once. What must it become before it can fall?')  // lỗi: bỏ qua bước tạo mây
      ], 'Nước bay hơi, tạo thành mây, rơi thành mưa rồi chảy về biển. Vòng này lặp đi lặp lại.', 'Water evaporates, forms clouds, falls as rain and flows back to the sea, again and again.'),
    q('s4-wc-clean-de1', 'explain', 's4-water-cycle', 3,
      'Một ống đổ nước thải chưa xử lí xuống sông như hình. Ở chỗ nào nước sông chưa bị ống này làm bẩn?', 'A pipe pours untreated waste water into the river, as shown. At which spot has this pipe not made the river dirty?', [
        o('Chỗ 4', 'Spot 4', 'Đúng rồi! Nước tới chỗ này trước khi chảy qua ống nước thải.', 'Right! The water passes this spot before it reaches the waste pipe.'),
        o('Chỗ 1', 'Spot 1', 'Chỗ này xa ống, nhưng nước thải trôi theo dòng sông. Con nhìn mũi tên xem nước chảy về đâu.', 'This spot is far away, but waste drifts with the river. See which way the arrow points.'), // lỗi: nghĩ xa là sạch
        o('Chỗ 2', 'Spot 2', 'Con nhìn chiều mũi tên: nước đi qua ống rồi mới tới chỗ này.', 'Look at the arrow: water passes the pipe first and then comes here.'), // lỗi: không để ý chiều chảy
        o('Chỗ 3', 'Spot 3', 'Chỗ này ở ngay sau ống theo chiều nước chảy, nên nước thải trôi tới đây trước tiên.', 'Following the flow, this is just after the pipe, so waste gets here first.')  // lỗi: đọc ngược chiều chảy
      ], 'Nước thải trôi theo dòng sông. Dù vậy, nước sông ở chỗ nào cũng chưa uống ngay được.', 'Waste drifts with the flow. Even so, river water from any spot is not ready to drink.', FIG.river),
    q('s4-wc-clean-de2', 'compute', 's4-water-cycle', 1,
      'Giả sử vòi chảy 6 lít nước mỗi phút. Khi đánh răng, Nam để vòi chảy suốt 3 phút, còn Hà chỉ mở vòi 1 phút. Hà dùng ít hơn Nam bao nhiêu lít nước?', 'Suppose a tap gives 6 litres of water a minute. While brushing, Nam leaves it on for 3 minutes, but Ha opens it for only 1 minute. How many litres less does Ha use?', [
        o('12 lít', '12 litres', 'Đúng rồi! Nam dùng 18 lít, Hà dùng 6 lít, chênh nhau 12 lít.', 'Right! Nam uses 18 litres, Ha uses 6, a difference of 12.'),
        o('6 lít', '6 litres', 'Số này là lượng nước Hà dùng. Con tính cả lượng Nam dùng rồi so hai số.', 'This is what Ha uses. Work out Nam’s amount too, then compare.'), // lỗi: chỉ tính của Hà
        o('18 lít', '18 litres', 'Số này là lượng nước Nam dùng. Đề hỏi Hà dùng ít hơn bao nhiêu.', 'This is what Nam uses. The question asks how much less Ha uses.'), // lỗi: chỉ tính của Nam
        o('24 lít', '24 litres', 'Số này là lượng nước của cả hai bạn gộp lại. Muốn so hơn kém thì làm phép tính gì?', 'This is both children’s water added together. Which operation compares two amounts?')  // lỗi: cộng thay vì trừ
      ], 'Nam: 6 × 3 = 18 (lít). Hà: 6 × 1 = 6 (lít). 18 − 6 = 12 (lít). Khoá vòi khi chưa cần giúp tiết kiệm nhiều nước.', 'Nam: 6 × 3 = 18 litres. Ha: 6 × 1 = 6 litres. 18 − 6 = 12 litres. Turning the tap off saves a lot.'),
    q('s4-wc-apply-de1', 'explain', 's4-water-cycle', 0,
      'Hai chậu kính giống nhau, không rò nước, đặt cạnh nhau ngoài hiên (số giả sử). Vì sao mực nước ở chậu mở hạ xuống?', 'Two identical glass tanks with no leaks stand side by side on the porch (made-up numbers). Why did the level drop in the open tank?', [
        o('Nước bay hơi vào không khí', 'Water evaporated into the air', 'Đúng rồi! Chậu đậy thì hơi nước bị nắp giữ lại, nên mực nước gần như không đổi.', 'Right! In the covered tank the lid keeps the vapour in, so the level hardly changes.'),
        o('Nước thấm qua thành chậu', 'Water soaked through the walls', 'Kính không cho nước thấm qua. Hơn nữa chậu đậy cũng bằng kính mà nước vẫn còn nguyên.', 'Water cannot soak through glass. The covered tank is glass too, yet its water stayed.'), // lỗi: tưởng nước thấm qua kính
        o('Nước biến mất hoàn toàn', 'The water vanished completely', 'Nước không mất đi, chỉ đổi sang thể khác. Con nghĩ xem cái nắp đã giữ lại thứ gì.', 'Water does not vanish; it changes state. What did the lid keep in?'), // lỗi: tưởng nước mất hẳn
        o('Nước đông lại nên thấp hơn', 'The water froze and sank lower', 'Ngoài hiên không lạnh tới mức nước thành đá. Con so hai chậu xem khác nhau ở điểm nào.', 'The porch is not cold enough to make ice. What is the difference between the two tanks?')  // lỗi: nhầm chuyển thể
      ], 'Nước bay hơi cả khi không sôi. Đậy nắp thì hơi nước ngưng tụ dưới nắp rồi rơi lại chậu.', 'Water evaporates without boiling. Under a lid, vapour condenses and drips back.', FIG.levels),
    q('s4-wc-apply-de2', 'real-world', 's4-water-cycle', 2,
      'Đi chơi núi, bố lấy nước suối rất trong, lọc rồi đun sôi. Trước khi cả nhà uống, còn cần hỏi thêm điều gì?', 'On a mountain trip, Dad takes very clear stream water, filters it and boils it. What else should the family find out before drinking it?', [
        o('Gần suối có chỗ nào xả hoá chất không', 'Does anyone dump chemicals near the stream', 'Đúng rồi! Lọc và đun sôi không loại hết được hoá chất độc, nên phải hỏi cho rõ.', 'Right! Filtering and boiling do not remove poisonous chemicals, so you must ask.'),
        o('Dòng suối dài bao nhiêu ki-lô-mét', 'How many kilometres long the stream is', 'Suối dài hay ngắn không cho biết trong nước còn gì. Con nghĩ xem đun sôi bỏ sót thứ gì.', 'The length does not tell what is in the water. What does boiling miss?'), // lỗi: chọn thông tin không liên quan
        o('Nước suối nhìn có trong thật không', 'Does the stream water really look clear', 'Đề nói nước rất trong rồi. Mà nước trong vẫn có thể còn thứ mắt không thấy.', 'We already know it is very clear. Clear water can still hold things you cannot see.'), // lỗi: tưởng nước trong là sạch
        o('Nước đã được đun sôi hay chưa', 'Has the water been boiled yet', 'Đề đã nói bố đun sôi. Đun sôi diệt vi khuẩn, còn thứ gì thì không diệt được?', 'We know Dad boiled it. Boiling kills bacteria, but what can it not remove?')  // lỗi: hỏi lại điều đã biết
      ], 'Lọc giữ cặn, đun sôi diệt vi khuẩn, nhưng hoá chất độc vẫn có thể còn. Nghi có hoá chất thì không uống.', 'Filtering holds back dirt and boiling kills bacteria, but poisonous chemicals may remain. If in doubt, do not drink.')
  ];

  /* ---------- 2. Không khí và gió ---------- */
  var AIR = [
    q('s4-ar-props-de1', 'explain', 's4-air', 0,
      'Chi nhét quả bóng bay vào trong chai, miệng bóng trùm kín miệng chai như hình. Chi thổi mãi mà bóng không phồng to được. Vì sao?', 'Chi puts a balloon inside a bottle, with its mouth stretched over the bottle’s mouth. However hard Chi blows, the balloon will not grow big. Why?', [
        o('Không khí đã đầy chỗ trong chai', 'Air already fills the bottle', 'Đúng rồi! Không khí trong chai không có lối ra nên không nhường chỗ cho bóng.', 'Right! The air in the bottle has no way out, so there is no room for the balloon.'),
        o('Trong chai không có gì để đẩy bóng', 'There is nothing inside to push it', 'Chai trông rỗng nhưng không hề trống. Con nhớ lại trong cốc “rỗng” có gì.', 'The bottle looks empty but is not. What was in the “empty” cup?'), // lỗi: chai rỗng là không có gì
        o('Bóng nằm trong chai thì bị rách', 'A balloon tears inside a bottle', 'Bóng rách thì hơi xì ra ngay. Ở đây bóng còn nguyên. Con xem quanh quả bóng có gì.', 'A torn balloon would hiss at once. This one is whole. What is around the balloon?'), // lỗi: đổ cho bóng hỏng
        o('Vỏ chai hút hết hơi Chi thổi', 'The bottle soaks up Chi’s breath', 'Vỏ chai nhựa không hút không khí. Con nghĩ xem chỗ bên ngoài quả bóng, trong lòng chai, có gì.', 'Plastic does not soak up air. What is in the bottle, outside the balloon?')  // lỗi: tưởng nhựa hút khí
      ], 'Không khí chiếm chỗ. Chọc một lỗ nhỏ dưới đáy chai (nhờ người lớn), không khí thoát ra thì bóng phồng được.', 'Air takes up space. If an adult makes a small hole in the bottle’s base, air can leave and the balloon grows.', FIG.bottle),
    q('s4-ar-props-de2', 'what-if', 's4-air', 1,
      'Hai cốc nhựa trong hình có giấy khô nhét ở đáy. Con úp thẳng cả hai cốc rồi ấn ngập hẳn xuống nước, giữ một lúc lâu. Giấy ở cốc nào bị ướt?', 'The two plastic cups in the picture have dry paper in the base. You push both straight down until they are fully under water and hold them there for a while. In which cup does the paper get wet?', [
        o('Chỉ cốc 2', 'Only cup 2', 'Đúng rồi! Không khí chui ra qua lỗ, nước tràn vào chiếm chỗ.', 'Right! Air escapes through the hole and water moves in.'),
        o('Chỉ cốc 1', 'Only cup 1', 'Cốc này kín đáy nên không khí không có lối ra. Con so với cốc có lỗ.', 'The base of this cup is whole, so the air cannot leave. Compare it with the cup with a hole.'), // lỗi: hiểu ngược vai trò của lỗ
        o('Cả hai cốc', 'Both cups', 'Úp thẳng thì không khí trong cốc chặn nước lại. Con xem cốc nào không giữ được không khí.', 'Pushed straight down, the air inside blocks the water. Which cup cannot keep its air?'), // lỗi: quên không khí chiếm chỗ
        o('Không cốc nào', 'Neither cup', 'Điều này đúng khi cả hai cốc đều kín. Con nhìn kĩ đáy của từng cốc nhé.', 'That would be true if both cups were whole. Look closely at each base.')  // lỗi: không thấy lỗ
      ], 'Không khí còn trong cốc thì nước không vào đầy được. Có lối thoát, không khí đi ra và nước tràn vào.', 'While air stays in the cup, water cannot fill it. Given a way out, air leaves and water comes in.', FIG.cupsHole),
    q('s4-ar-burn-de1', 'compute', 's4-air', 3,
      'Một quả bóng chứa 10 lít không khí. Trong đó có khoảng bao nhiêu lít khí nitrogen?', 'A ball holds 10 litres of air. About how many litres of that are nitrogen?', [
        o('8 lít', '8 litres', 'Đúng rồi! Khoảng 4/5 không khí là nitrogen: 10 : 5 × 4 = 8 (lít).', 'Right! About 4/5 of air is nitrogen: 10 ÷ 5 × 4 = 8 litres.'),
        o('2 lít', '2 litres', 'Số này là 1/5 của 10 lít, tức là phần của oxygen. Nitrogen chiếm mấy phần năm?', 'This is 1/5 of 10 litres, the share of oxygen. How many fifths are nitrogen?'), // lỗi: nhầm nitrogen với oxygen
        o('4 lít', '4 litres', 'Số 4 là tử số của phân số 4/5. Con chia 10 lít thành 5 phần rồi lấy 4 phần.', 'The 4 is only the top number of 4/5. Split 10 litres into 5 parts and take 4 of them.'), // lỗi: lấy tử số làm đáp số
        o('5 lít', '5 litres', 'Số này là một nửa. Hai khí chính trong không khí không bằng nhau.', 'This is one half. The two main gases in air are not equal.')  // lỗi: tưởng hai khí bằng nhau
      ], 'Không khí gồm khoảng 4/5 nitrogen, khoảng 1/5 oxygen, và một ít khí khác, hơi nước, bụi.', 'Air is about 4/5 nitrogen and about 1/5 oxygen, with a little of other gases, water vapour and dust.'),
    q('s4-ar-burn-de2', 'what-if', 's4-air', 2,
      'Người lớn đốt ba cây nến giống nhau cùng lúc như hình. Cốc 1 và cốc 3 úp kín, ống 2 hở hai đầu. Nến nào tắt đầu tiên, nến nào cháy lâu nhất?', 'An adult lights three identical candles at the same time. Glasses 1 and 3 are closed; tube 2 is open at both ends. Which candle goes out first, and which burns longest?', [
        o('Tắt đầu: nến 3; lâu nhất: nến 2', 'First out: 3; longest: 2', 'Đúng rồi! Cốc nhỏ ít oxygen nhất, còn ống hở luôn có không khí mới đi vào.', 'Right! The small glass has the least oxygen, and the open tube keeps getting fresh air.'),
        o('Tắt đầu: nến 1; lâu nhất: nến 2', 'First out: 1; longest: 2', 'Nến cháy lâu nhất thì hợp lí rồi. Con so hai cốc kín: cốc nào chứa ít không khí hơn?', 'The longest one fits. Compare the two closed glasses: which holds less air?'), // lỗi: tưởng cốc to tắt trước
        o('Tắt đầu: nến 2; lâu nhất: nến 1', 'First out: 2; longest: 1', 'Ống hở hai đầu không làm mất oxygen. Con nghĩ xem không khí mới vào được chỗ nào.', 'An open tube does not lose oxygen. Where can fresh air get in?'), // lỗi: tưởng hở là lửa tắt
        o('Tắt đầu: nến 3; lâu nhất: nến 1', 'First out: 3; longest: 1', 'Nến tắt đầu tiên thì hợp lí rồi. Cốc to nhưng úp kín, còn chỗ nào có không khí mới liên tục?', 'The first one fits. The big glass is closed. Which candle keeps getting fresh air?')  // lỗi: quên không khí mới
      ], 'Nến cần khí oxygen. Cốc kín càng nhỏ thì nến tắt càng sớm; có không khí mới thì nến cháy tiếp.', 'A candle needs oxygen. The smaller the closed glass, the sooner it goes out; fresh air keeps it burning.', FIG.jars),
    q('s4-ar-apply-de1', 'real-world', 's4-air', 0,
      'Bác bảo vệ xúc cát phủ kín đống lá nhỏ đang cháy. Lửa tắt. Cát đã làm gì?', 'The guard covers a small pile of burning leaves with sand. The fire goes out. What did the sand do?', [
        o('Chặn không khí tới đống lá', 'It kept air away from the leaves', 'Đúng rồi! Không có thêm không khí thì không có thêm oxygen, lửa phải tắt.', 'Right! With no new air there is no new oxygen, so the fire dies.'),
        o('Tự sinh ra nước để dập lửa', 'It made water to put out the fire', 'Cát khô không sinh ra nước. Con nghĩ xem lửa cần khí gì để cháy.', 'Dry sand does not make water. Which gas does a fire need?'), // lỗi: nghĩ dập lửa là phải có nước
        o('Hút hết khói vào trong cát', 'It soaked up all the smoke', 'Khói là thứ sinh ra khi cháy, hết khói không làm lửa tắt. Lửa thiếu thứ gì mới tắt?', 'Smoke comes from burning; removing it does not stop a fire. What must the fire run out of?'), // lỗi: nhầm khói với nguyên nhân cháy
        o('Nhả khí oxygen vào đống lá', 'It gave oxygen to the leaves', 'Có thêm oxygen thì lửa cháy mạnh hơn, không tắt được. Con nghĩ theo chiều ngược lại.', 'More oxygen makes a fire stronger, not weaker. Think the other way round.')  // lỗi: hiểu ngược vai trò của oxygen
      ], 'Sự cháy cần khí oxygen. Che kín lửa thì lửa tắt. Dập lửa là việc của người lớn, con tránh xa và gọi họ.', 'Burning needs oxygen. Cover a fire and it dies. Fighting fire is for adults: keep away and call them.'),
    q('s4-ar-apply-de2', 'explain', 's4-air', 3,
      'Tấm ni lông gói hàng có nhiều bóng khí. Con ấn nhẹ vào một bóng khí rồi thả tay, bóng lại phồng như cũ. Điều đó cho thấy tính chất nào của không khí?', 'Wrapping plastic has many air bubbles. You press one gently and let go, and it puffs up again. Which property of air does this show?', [
        o('Nén lại được và giãn ra được', 'It can be squeezed and spread out', 'Đúng rồi! Ấn xuống thì không khí bị nén, thả tay thì không khí giãn ra.', 'Right! Press and the air is squeezed; let go and it spreads out.'),
        o('Trong suốt, không có màu gì', 'It is clear and has no colour', 'Điều này đúng với không khí, nhưng không giải thích được vì sao bóng khí phồng lại.', 'That is true of air, but it does not explain why the bubble puffs up again.'), // lỗi: chọn tính chất đúng nhưng không liên quan
        o('Không có mùi, cũng không có vị', 'It has no smell and no taste', 'Điều này đúng, nhưng con đang ấn và thả chứ không ngửi. Khi ấn, không khí bị làm sao?', 'True, but you are pressing, not smelling. What happens to the air when you press?'), // lỗi: chọn tính chất không liên quan
        o('Có khí oxygen giúp nến cháy', 'It has oxygen for burning candles', 'Ở đây không có gì cháy. Con để ý bóng khí nhỏ đi lúc nào, to lên lúc nào.', 'Nothing is burning here. Notice when the bubble gets smaller and when it gets bigger.')  // lỗi: chỉ nhớ vai trò của oxygen
      ], 'Không khí nén lại được và giãn ra được, nên bóng khí đỡ cho đồ dễ vỡ khỏi bị va mạnh.', 'Air can be squeezed and can spread out, so the bubbles protect fragile things from knocks.'),
    q('s4-wn-cause-de1', 'explain', 's4-wind', 2,
      'Người lớn thắp nến trong đèn kéo quân, chong chóng ở phía trên liền quay. Vì sao?', 'An adult lights the candle in a spinning lantern, and the paper wheel above starts to turn. Why?', [
        o('Không khí nóng bay lên đẩy cánh', 'Hot air rises and pushes the blades', 'Đúng rồi! Nến làm không khí nóng lên, dòng khí bay lên đẩy chong chóng quay.', 'Right! The candle heats the air, and the rising air turns the wheel.'),
        o('Không khí lạnh rơi xuống đẩy cánh', 'Cold air drops and pushes the blades', 'Ngay trên ngọn nến thì không khí nóng hay lạnh? Con xem không khí ở đó đi lên hay đi xuống.', 'Is the air just above a flame hot or cold? Does it go up or down?'), // lỗi: sai chiều chuyển động
        o('Ánh sáng của nến đẩy cánh quay', 'Candlelight pushes the blades round', 'Bật đèn pin chiếu vào thì chong chóng đâu có quay. Con nghĩ xem nến còn làm nóng thứ gì.', 'Shining a torch on the wheel would not turn it. What does the candle heat up?'), // lỗi: nhầm vai trò của ánh sáng
        o('Chong chóng tự quay khi trời tối', 'The wheel spins by itself at night', 'Chưa thắp nến thì chong chóng đứng yên dù trời tối. Con xem ngọn nến đã thay đổi điều gì.', 'Before the candle is lit the wheel stays still, even at night. What does the flame change?')  // lỗi: không gắn với nguyên nhân
      ], 'Không khí nóng nhẹ hơn nên bay lên, không khí lạnh hơn tràn tới thế chỗ. Không khí chuyển động tạo thành gió.', 'Hot air is lighter, so it rises, and cooler air moves in. Moving air is wind.', FIG.lantern),
    q('s4-wn-cause-de2', 'what-if', 's4-wind', 1,
      'Ban đêm, bãi cát nguội nhanh hơn mặt biển. Nhìn số đo giả sử trong hình, gió nhẹ thổi theo hướng nào?', 'At night, sand cools faster than the sea. Looking at the made-up numbers in the picture, which way does the light wind blow?', [
        o('Từ bãi cát thổi ra biển', 'From the sand out to sea', 'Đúng rồi! Trên biển ấm hơn nên không khí bay lên, không khí mát từ bãi cát tràn ra thế chỗ.', 'Right! The air over the sea is warmer and rises, so cool air from the sand moves in.'),
        o('Từ biển thổi vào bãi cát', 'From the sea onto the sand', 'Buổi trưa nắng thì như vậy. Ban đêm, con so lại hai số đo xem bên nào mát hơn.', 'That happens at sunny noon. At night, compare the two numbers: which side is cooler?'), // lỗi: nhớ thuộc hướng gió ban ngày
        o('Không có gió vì trời tối', 'No wind, because it is dark', 'Gió không cần ánh sáng. Gió sinh ra khi hai nơi nóng lạnh khác nhau, con xem lại số đo.', 'Wind does not need light. It starts when two places differ in warmth. Check the numbers.'), // lỗi: tưởng không có nắng thì không có gió
        o('Từ trên trời thẳng xuống biển', 'Straight down from the sky to the sea', 'Trên mặt biển, không khí ấm hơn sẽ đi lên. Con xem không khí ở đâu tràn tới thế chỗ.', 'Over the sea the warmer air goes up. Where does the air that replaces it come from?')  // lỗi: sai chiều của không khí ấm
      ], 'Gió thổi từ chỗ mát hơn sang chỗ nóng hơn. Ngày và đêm, chỗ mát hơn đổi bên nên gió đổi hướng.', 'Wind blows from the cooler place to the warmer one. The cooler side switches between day and night, so the wind does too.', FIG.beach),
    q('s4-wn-role-de1', 'explain', 's4-wind', 2,
      'Biểu đồ ghi lượng điện một cột điện gió làm ra trong bốn ngày (số giả sử). Máy chạy tốt suốt mấy ngày đó. Ngày nào gần như lặng gió?', 'The chart shows the electricity one wind turbine made on four days (made-up numbers). It worked well all the time. On which day was there almost no wind?', [
        o('Thứ Tư', 'Wednesday', 'Đúng rồi! Không có gió thì cánh quạt gần như không quay, nên có rất ít điện.', 'Right! With no wind the blades hardly turn, so there is very little electricity.'),
        o('Thứ Hai', 'Monday', 'Hôm đó cột khá cao, tức là cánh quạt quay nhiều. Con tìm ngày có rất ít điện.', 'That bar is quite tall, so the blades turned a lot. Look for a day with very little electricity.'), // lỗi: chọn ngày đầu tiên
        o('Thứ Ba', 'Tuesday', 'Cột này thấp hơn hôm trước, nhưng còn ngày nào thấp hơn nữa không?', 'This bar is shorter than the day before, but is any day lower still?'), // lỗi: chỉ so hai cột đầu
        o('Thứ Năm', 'Thursday', 'Đây là ngày có nhiều điện nhất, tức là gió làm cánh quạt quay nhiều nhất.', 'This day has the most electricity, so the wind turned the blades the most.')  // lỗi: đọc ngược cột cao nhất
      ], 'Gió làm quay cánh của cột điện gió để làm ra điện. Lặng gió thì gần như không có điện.', 'Wind turns the blades to make electricity. With no wind there is almost none.', FIG.windBars),
    q('s4-wn-role-de2', 'find-error', 's4-wind', 0,
      'Bật quạt điện, Bi thấy mát và nói: “Cái quạt vừa làm ra không khí mới cho phòng.” Bi nhầm ở đâu?', 'Bi switches on a fan, feels cool and says, “The fan has just made new air for the room.” Where is Bi wrong?', [
        o('Quạt chỉ đẩy không khí có sẵn đi', 'A fan only moves the air already there', 'Đúng rồi! Trong phòng đã có không khí. Quạt làm không khí chuyển động, tạo thành gió.', 'Right! The room already has air. The fan moves it, and moving air is wind.'),
        o('Quạt chỉ làm ra khí oxygen thôi', 'A fan makes nothing but oxygen', 'Quạt không làm ra khí nào cả. Con nghĩ xem trước khi bật quạt, trong phòng có gì.', 'A fan makes no gas at all. What was in the room before it was switched on?'), // lỗi: tưởng quạt sinh ra oxygen
        o('Quạt hút hết không khí ra ngoài', 'A fan sucks all the air outside', 'Nếu hết không khí thì con không thở được và cũng không thấy gió. Không khí vẫn ở trong phòng.', 'With no air you could not breathe or feel a breeze. The air is still in the room.'), // lỗi: tưởng quạt làm mất không khí
        o('Quạt thổi ra nước mát rất nhỏ', 'A fan blows out tiny cool drops', 'Cánh quạt thường không chứa nước. Con thử nghĩ xem thứ gì đang chạm vào mặt khi có gió.', 'An ordinary fan holds no water. What touches your face when there is a breeze?')  // lỗi: tưởng mát là do nước
      ], 'Không khí có ở khắp nơi. Không khí chuyển động thì thành gió.', 'Air is everywhere. When it moves, we call it wind.'),
    q('s4-wn-apply-de1', 'real-world', 's4-wind', 3,
      'Bảng ghi tin báo thời tiết hôm nay. Bố định buộc lại mái tôn ngoài sân. Bố nên làm lúc nào?', 'The table shows today’s forecast. Dad plans to tie down the tin roof outside. When should Dad do it?', [
        o('Buổi sáng, lúc gió còn nhẹ', 'Morning, while the wind is light', 'Đúng rồi! Tin báo bão cho mình thời gian chuẩn bị trước khi gió mạnh.', 'Right! The forecast gives time to prepare before the wind gets strong.'),
        o('Buổi chiều, lúc gió mạnh dần', 'Afternoon, as the wind rises', 'Gió mạnh dần mà làm việc trên mái thì dễ ngã. Con tìm lúc an toàn hơn trong bảng.', 'Working on a roof as the wind rises is risky. Find a safer time in the table.'), // lỗi: chờ có gió mới làm
        o('Buổi tối, khi bão đã vào', 'Evening, once the storm is here', 'Lúc bão thì cả nhà phải ở trong nhà. Việc ngoài sân cần xong từ trước.', 'During the storm everyone must stay indoors. Outdoor jobs must be done before.'), // lỗi: để tới lúc bão
        o('Ban đêm, lúc bão tạm lặng gió', 'Night, when the storm goes quiet', 'Bão lặng gió một lúc rồi có thể nổi mạnh trở lại. Ra ngoài lúc đó rất nguy hiểm.', 'The storm may go quiet and then blow hard again. Going out then is very dangerous.')  // lỗi: tưởng lặng gió là hết bão
      ], 'Nghe dự báo rồi chuẩn bị sớm. Việc trên mái và ngoài sân là của người lớn, con giúp việc trong nhà.', 'Listen to the forecast and prepare early. Roof and yard jobs are for adults; children help indoors.', FIG.forecast),
    q('s4-wn-apply-de2', 'real-world', 's4-wind', 1,
      'Con và mẹ đang đi bộ trên phố thì gió bỗng mạnh dần. Hai mẹ con nên vào đâu?', 'You and Mum are walking down the street when the wind starts to get strong. Where should you go?', [
        o('Cửa hàng xây chắc chắn', 'A strongly built shop', 'Đúng rồi! Vào ngay nhà chắc chắn gần nhất, rồi đứng xa cửa kính.', 'Right! Go into the nearest strong building and keep away from the glass.'),
        o('Gốc cây to bên đường', 'The foot of a big tree', 'Gió mạnh dễ làm gãy cành, đổ cây. Con tìm chỗ có mái và tường chắc.', 'Strong wind can break branches and knock trees down. Look for solid walls and a roof.'), // lỗi: tưởng cây to che gió là an toàn
        o('Phía sau cột điện', 'Behind an electricity pole', 'Cột điện là chỗ phải tránh xa khi gió mạnh. Con tìm chỗ khác nhé.', 'In strong wind, keep well away from electricity poles. Find another place.'), // lỗi: nấp sau cột điện
        o('Dưới tấm biển quảng cáo', 'Under a big advert board', 'Tấm biển có thể bị gió giật rơi xuống. Con tìm chỗ không có vật dễ rơi trên đầu.', 'The wind may tear the board down. Find a place with nothing loose above you.')  // lỗi: tưởng tấm biển che chắn được
      ], 'Gió mạnh thì vào ngay chỗ chắc chắn có người lớn, tránh xa cây to, cột điện, cửa kính.', 'In strong wind, go to a solid place with an adult, away from big trees, electricity poles and glass.')
  ];

  /* ---------- 3. Ăn uống ---------- */
  var FOOD = [
    q('s4-nd-sign-de1', 'find-error', 's4-nutrition-diseases', 2,
      'Vân ghép mỗi dấu hiệu với chất cơ thể có thể đang thiếu. Dòng nào ghép sai?', 'Van matched each sign with something the body may lack. Which row is wrong?', [
        o('Dòng 3', 'Row 3', 'Đúng rồi! Tăng cân rất nhanh gợi ý ăn vào nhiều hơn mức cơ thể dùng, không phải thiếu chất.', 'Right! Very fast weight gain hints at eating more than the body uses, not at a lack.'),
        o('Dòng 1', 'Row 1', 'Vitamin A cần cho mắt, nên khó nhìn lúc chập tối gợi ý thiếu chất này. Dòng này ghép hợp lí.', 'Eyes need vitamin A, so poor sight at dusk hints at a lack of it. This row fits.'), // lỗi: quên vai trò của vitamin A
        o('Dòng 2', 'Row 2', 'Thiếu sắt có thể làm da xanh và hay mệt. Dòng này ghép hợp lí.', 'A lack of iron can make a person pale and tired. This row fits.'), // lỗi: quên dấu hiệu thiếu sắt
        o('Dòng 4', 'Row 4', 'Xương cần vitamin D và canxi. Trẻ nhỏ chân cong gợi ý thiếu chúng, nên dòng này hợp lí.', 'Bones need vitamin D and calcium. Bowed legs in a small child hint at a lack, so this row fits.')  // lỗi: quên vitamin D cần cho xương
      ], 'Có dấu hiệu do thiếu chất, có dấu hiệu do ăn thừa. Đây chỉ là gợi ý, bác sĩ khám mới biết chắc.', 'Some signs come from too little, some from too much. These are only hints; a doctor must check.', FIG.signs),
    q('s4-nd-sign-de2', 'explain', 's4-nutrition-diseases', 1,
      'Bảng ghi ba lần đo của một bạn (số giả sử). Các số này gợi ý điều gì?', 'The table shows three measurements of one child (made-up numbers). What do they hint at?', [
        o('Bạn ăn nhiều hơn mức cơ thể dùng', 'Eating more than the body uses', 'Đúng rồi! Mỗi lần đo cao thêm 1 cm mà nặng thêm 4 kg. Nhà nên đưa bạn đi khám để được hướng dẫn.', 'Right! Each time the child grew 1 cm but gained 4 kg. The family should ask a doctor for advice.'),
        o('Bạn thiếu đạm nên không tăng cân', 'Lacking protein, so no weight gain', 'Con đọc lại cột cân nặng: số ở lần đo sau lớn hơn hay nhỏ hơn lần trước?', 'Read the weight column again: is each number bigger or smaller than the one before?'), // lỗi: đọc sai bảng
        o('Bạn rất khoẻ, vì nặng nhanh là tốt', 'Very healthy, as fast gain is good', 'Tăng cân quá nhanh cũng có thể gây hại. Con so cân nặng tăng với chiều cao tăng.', 'Gaining too fast can also do harm. Compare the gain in weight with the gain in height.'), // lỗi: nghĩ càng nặng càng khoẻ
        o('Bạn chắc chắn đã mắc bệnh nặng', 'The child is surely very ill', 'Vài số đo chỉ là gợi ý, chưa thể nói chắc về bệnh. Con xem số nào tăng nhanh hơn.', 'A few numbers are only a hint; they cannot prove an illness. Which number grew faster?')  // lỗi: tự kết luận bệnh
      ], 'Cân nặng tăng nhanh hơn hẳn chiều cao gợi ý thừa năng lượng. Nhà nên giảm đồ ngọt, vận động thêm và hỏi bác sĩ.', 'Weight rising much faster than height hints at extra energy. Eat fewer sweets, move more and ask a doctor.', FIG.growth),
    q('s4-nd-act-de1', 'real-world', 's4-nutrition-diseases', 0,
      'Bác sĩ dặn Tùng ăn thêm món giàu sắt. Bữa tối nên thêm món nào?', 'The doctor tells Tung to eat more food rich in iron. What should be added to dinner?', [
        o('Trứng và đậu phụ', 'Eggs and tofu', 'Đúng rồi! Thịt, trứng, cá, đậu đều giàu sắt.', 'Right! Meat, eggs, fish and beans are rich in iron.'),
        o('Bí đỏ và đu đủ', 'Pumpkin and papaya', 'Hai món này tốt cho mắt vì giàu vitamin A. Tùng đang cần chất khác.', 'These are good for the eyes because they are rich in vitamin A. Tung needs something else.'), // lỗi: nhầm sắt với vitamin A
        o('Cơm trắng và bánh mì', 'White rice and bread', 'Hai món này chủ yếu cho năng lượng, ít sắt. Con nghĩ tới nhóm thịt, cá.', 'These mostly give energy and have little iron. Think of the meat and fish group.'), // lỗi: tưởng ăn no là đủ chất
        o('Nước ngọt và bánh kem', 'Fizzy drink and cream cake', 'Hai món này nhiều đường và chất béo. Ăn nhiều dễ thừa cân mà vẫn thiếu sắt.', 'These are full of sugar and fat. Too much can cause overweight and still leave iron low.')  // lỗi: chọn đồ ngọt cho có sức
      ], 'Mỗi nhóm thực phẩm giàu vi chất riêng, nên con cần ăn đa dạng. Chỉ uống viên sắt khi bác sĩ kê.', 'Each food group is rich in different nutrients, so eat a variety. Take iron pills only if a doctor prescribes them.'),
    q('s4-nd-act-de2', 'find-error', 's4-nutrition-diseases', 3,
      'Dạo này cứ chập tối là Thảo nhìn không rõ. Quân khuyên: “Cậu mua vitamin A về uống đi.” Lời khuyên này chưa ổn ở đâu?', 'Lately Thao cannot see well at dusk. Quan says, “Buy some vitamin A and take it.” What is wrong with this advice?', [
        o('Chưa đi khám mà đã tự uống thuốc bổ', 'Taking pills before seeing a doctor', 'Đúng rồi! Thảo nên nói với bố mẹ để đi khám. Thuốc bổ chỉ uống khi bác sĩ dặn.', 'Right! Thao should tell a parent and see a doctor. Take vitamins only when a doctor says so.'),
        o('Vitamin A không liên quan gì tới mắt', 'Vitamin A has nothing to do with eyes', 'Vitamin A có cần cho mắt. Con xem lại cách Quân bảo Thảo dùng.', 'Eyes do need vitamin A. Look again at how Quan tells Thao to get it.'), // lỗi: quên vai trò của vitamin A
        o('Phải uống gấp đôi mới nhanh khỏi', 'It takes a double dose to work fast', 'Uống nhiều hơn càng có thể gây hại. Con nghĩ xem ai mới được dặn liều thuốc.', 'Taking more can do more harm. Who should decide the dose?'), // lỗi: nghĩ uống nhiều thì mau khỏi
        o('Nhìn không rõ thì chỉ cần ngủ sớm', 'Going to bed early is all you need', 'Ngủ sớm là tốt, nhưng dấu hiệu này cần được tìm nguyên nhân. Ai tìm được nguyên nhân?', 'Early nights are good, but this sign needs its cause found. Who can find it?')  // lỗi: bỏ qua dấu hiệu
      ], 'Khó nhìn lúc chập tối gợi ý thiếu vitamin A, nhưng phải khám mới biết chắc. Không tự uống thuốc bổ.', 'Poor sight at dusk hints at a lack of vitamin A, but only a check-up can tell. Never take vitamins on your own.'),
    q('s4-fl-label-de1', 'explain', 's4-food-label', 2,
      'Bốn hộp bánh có HSD như bảng, nhãn ghi theo kiểu Việt Nam. Hộp nào hết hạn sớm nhất?', 'Four boxes of cake have the use-by dates in the table, written the Vietnamese way. Which box expires first?', [
        o('Hộp 3', 'Box 3', 'Đúng rồi! 11/09 là ngày 11 tháng 9, sớm nhất trong bốn hộp.', 'Right! 11/09 is 11 September, the earliest of the four.'),
        o('Hộp 1', 'Box 1', 'Hộp này hết hạn ngày 9 tháng 11. Nhãn Việt Nam ghi ngày trước, tháng sau.', 'This one expires on 9 November. Vietnamese labels put the day first, then the month.'), // lỗi: đọc tháng trước ngày
        o('Hộp 2', 'Box 2', 'Hộp này hết hạn ngày 28 tháng 10. Trong bảng còn hộp nào có tháng sớm hơn không?', 'This one expires on 28 October. Does any box have an earlier month?'), // lỗi: bỏ sót một hộp
        o('Hộp 4', 'Box 4', 'Số 05 đứng đầu là ngày, chưa phải tháng. Con so tháng trước, rồi mới so ngày.', 'The 05 in front is the day, not the month. Compare months first, then days.')  // lỗi: chỉ so số đứng đầu
      ], 'Nhãn ở Việt Nam ghi ngày, tháng, năm. So năm trước, rồi tới tháng, cuối cùng là ngày.', 'Labels in Vietnam give day, month, year. Compare the year first, then the month, then the day.', FIG.dates),
    q('s4-fl-label-de2', 'real-world', 's4-food-label', 0,
      'Hôm nay 12/10/2026. Trong tủ lạnh có hộp phô mai đã mở nắp, nhãn ghi như hình. Con cần hỏi thêm điều gì để biết còn dùng được không?', 'Today is 12/10/2026 (12 October). In the fridge there is an opened box of cheese with this label. What else must you ask to know if it can still be used?', [
        o('Hộp được mở từ ngày nào', 'What day it was opened', 'Đúng rồi! Đã mở nắp thì phải đếm ngày từ lúc mở, xem có quá hạn ghi trên nhãn không.', 'Right! Once it is open, count from the opening day and compare with the label.'),
        o('Hộp còn hạn tới ngày nào', 'What its use-by date is', 'HSD đã có trên nhãn. Nhưng hạn đó dành cho hộp chưa mở, con đọc tiếp dòng dưới.', 'The use-by date is on the label, but it is for an unopened box. Read the next line.'), // lỗi: chỉ dựa vào HSD
        o('Hộp mua hết bao nhiêu tiền', 'How much it cost to buy', 'Giá tiền không cho biết phô mai còn an toàn hay không. Con đọc kĩ dòng “sau khi mở”.', 'The price does not tell if cheese is safe. Read the “after opening” line.'), // lỗi: chọn thông tin không liên quan
        o('Hộp nặng bao nhiêu gam', 'How many grams it weighs', 'Khối lượng không giúp biết còn dùng được không. Nhãn dặn đếm theo điều gì?', 'The weight does not help. What does the label tell you to count?')  // lỗi: chọn số liệu không liên quan
      ], 'Hộp đã mở thì theo hạn “sau khi mở”, không theo HSD nữa. Không rõ mở hôm nào thì đừng ăn, báo bố mẹ.', 'An opened box follows the “after opening” limit, not the use-by date. If nobody knows when it was opened, do not eat it; tell a parent.', FIG.label),
    q('s4-fl-choose-de1', 'real-world', 's4-food-label', 1,
      'Bốn lon cá hộp cùng loại, đều còn hạn. Nên chọn lon nào?', 'Four cans of the same fish are all within date. Which one should you choose?', [
        o('Lon 2', 'Can 2', 'Đúng rồi! Vỏ lon thẳng, sạch, nắp phẳng là dấu hiệu nên chọn.', 'Right! Straight sides, a clean surface and a flat lid are what to look for.'),
        o('Lon 1', 'Can 1', 'Lon này phồng ở nắp và đáy. Bên trong có thể đã hỏng và sinh khí.', 'This can bulges at the lid and base. The food inside may have spoiled and made gas.'), // lỗi: tưởng phồng là đầy hơn
        o('Lon 3', 'Can 3', 'Lon này bị móp sâu. Vỏ móp có thể hở mà mắt không thấy.', 'This can has a deep dent. A dented can may leak where you cannot see.'), // lỗi: coi móp là chuyện nhỏ
        o('Lon 4', 'Can 4', 'Lon này có nhiều vết rỉ. Vỏ rỉ có thể thủng, làm thức ăn bên trong hỏng.', 'This can has many rust spots. Rust can make holes and spoil the food.')  // lỗi: coi rỉ là vết bẩn
      ], 'Còn hạn thôi chưa đủ. Vỏ phồng, móp, rỉ hay hở thì không chọn, báo người lớn.', 'Being within date is not enough. Do not choose bulging, dented, rusty or open cans; tell an adult.', FIG.cans),
    q('s4-fl-choose-de2', 'what-if', 's4-food-label', 3,
      'Nhà mất điện hai ngày, tủ lạnh không chạy. Gói giò trong tủ còn hạn 5 ngày nhưng vỏ phồng lên. Con đang đói thì nên làm gì?', 'The power was off for two days, so the fridge stopped. A pack of ham in it has 5 days left, but the pack has puffed up. You are hungry. What should you do?', [
        o('Không ăn, báo bố mẹ để bỏ đi', 'Leave it and tell a parent to bin it', 'Đúng rồi! Vỏ phồng là dấu hiệu đồ ăn có thể đã hỏng, dù chưa tới HSD.', 'Right! A puffed-up pack is a sign the food may have spoiled, even before its date.'),
        o('Ăn được, vì nhãn vẫn còn hạn', 'Eat it, as it is still in date', 'HSD chỉ đúng khi gói giò được giữ lạnh như nhãn dặn. Con xem lại chuyện mất điện.', 'The date only holds if the ham was kept cold as the label says. Think about the power cut.'), // lỗi: chỉ tin vào HSD
        o('Nếm một miếng nhỏ xem có chua không', 'Taste a small bit to see if it is sour', 'Không nếm thử đồ nghi hỏng, một miếng nhỏ cũng có thể làm con đau bụng.', 'Never taste food you suspect is spoiled. Even a small bite can make you ill.'), // lỗi: nếm thử để kiểm tra
        o('Chờ có điện, để lạnh lại rồi ăn', 'Chill it again later, then eat it', 'Làm lạnh lại không biến đồ đã hỏng thành đồ an toàn. Vỏ phồng đang báo điều gì?', 'Chilling again does not make spoiled food safe. What is the puffed-up pack telling you?')  // lỗi: tưởng tủ lạnh cứu được đồ hỏng
      ], 'Xem cả HSD, cách bảo quản và vỏ gói. Nghi hỏng thì không nếm, không ngửi sát, báo bố mẹ.', 'Check the date, the storage and the pack. If you suspect it is spoiled, do not taste or sniff it closely; tell a parent.')
  ];

  /* ---------- 4. Giữ an toàn ---------- */
  var SAFE = [
    q('s4-dr-risk-de1', 'explain', 's4-drowning-safety', 1,
      'Cả nhà vừa tới bãi biển thì thấy lá cờ đỏ như hình. Cờ này báo điều gì?', 'Your family arrives at the beach and sees the red flag in the picture. What does it mean?', [
        o('Sóng mạnh, không xuống nước', 'Strong waves, stay out of the water', 'Đúng rồi! Thấy cờ đỏ thì cả nhà ở trên bờ chơi.', 'Right! When the red flag is up, the whole family plays on the shore.'),
        o('Có cứu hộ trông, cứ bơi ở đây', 'Lifeguards are here, so swim', 'Vùng có cứu hộ dùng cờ nửa đỏ nửa vàng. Con nhìn lại màu của lá cờ này.', 'The lifeguard area has a half red, half yellow flag. Look at the colour of this one again.'), // lỗi: nhầm với cờ đỏ–vàng
        o('Nước nông, trẻ em bơi được', 'Shallow water, fine for children', 'Cờ không báo nước nông hay sâu. Màu đỏ thường dùng để nhắc điều gì?', 'The flag does not tell how deep the water is. What does red usually warn about?'), // lỗi: đoán nghĩa theo ý muốn
        o('Đã tới giờ mọi người ra bơi', 'It is time for everyone to swim', 'Cờ này không báo giờ bơi. Màu đỏ là lời nhắc cẩn thận, con nghĩ tới sóng.', 'This flag does not tell swimming times. Red is a warning; think about the waves.')  // lỗi: coi cờ như hiệu lệnh
      ], 'Cờ đỏ: sóng mạnh, không xuống nước. Cờ đỏ–vàng: vùng bơi có cứu hộ.', 'Red flag: strong waves, stay out of the water. Red and yellow flag: a swimming area with lifeguards.', FIG.flag),
    q('s4-dr-risk-de2', 'real-world', 's4-drowning-safety', 3,
      'Bảng ghi bốn chỗ có nước. Con chọn chỗ nào để bơi?', 'The table lists four places with water. Which one do you choose for swimming?', [
        o('Chỗ 4', 'Place 4', 'Đúng rồi! Chỗ này vừa cho phép bơi vừa có cứu hộ trông. Con vẫn đi cùng người lớn nhé.', 'Right! Swimming is allowed and a lifeguard is watching. Still go with an adult.'),
        o('Chỗ 1', 'Place 1', 'Có bố trông là tốt, nhưng chỗ này không cho bơi. Nước êm vẫn có thể sâu bất ngờ.', 'A father watching is good, but swimming is not allowed. Calm water can still be suddenly deep.'), // lỗi: chỉ xem có người lớn và nước êm
        o('Chỗ 2', 'Place 2', 'Nước nông sát bờ có thể sâu ngay bước sau, mà chỗ này không cho bơi. Anh lớp 7 cũng chưa phải người lớn.', 'Shallow water can get deep in one step, and swimming is not allowed. A grade 7 brother is not an adult either.'), // lỗi: tưởng nông là an toàn
        o('Chỗ 3', 'Place 3', 'Chỗ này cho bơi, nhưng con xem cột cuối: lúc này có ai trông chưa?', 'Swimming is allowed here, but check the last column: is anyone watching right now?')  // lỗi: quên cần người trông
      ], 'Chọn chỗ bơi cần đủ hai điều: được phép bơi, và có cứu hộ hoặc người lớn biết bơi trông.', 'A place to swim needs two things: swimming is allowed, and a lifeguard or an adult who can swim is watching.', FIG.places),
    q('s4-dr-act-de1', 'find-error', 's4-drowning-safety', 0,
      'Sắp lên thuyền, Vy mặc áo phao cỡ người lớn, rộng thùng thình, nhưng cài đủ khoá. Vy cần sửa điều gì?', 'Before a boat trip, Vy puts on an adult-size life jacket. It is far too loose, but every buckle is done up. What should Vy change?', [
        o('Đổi áo hợp với cân nặng của Vy', 'Get a jacket for Vy’s weight', 'Đúng rồi! Áo vừa cỡ và cài đủ khoá thì mới ôm sát người.', 'Right! A jacket hugs the body only when it is the right size and fully buckled.'),
        o('Mở bớt khoá cho đỡ vướng', 'Undo some buckles for comfort', 'Mở khoá thì áo càng dễ tuột. Con xem lại cỡ áo của Vy.', 'Open buckles make the jacket slip off more easily. Look at the size instead.'), // lỗi: coi nhẹ việc cài khoá
        o('Đổi sang phao tay bơm hơi', 'Use blow-up arm bands instead', 'Phao đồ chơi không thay được áo phao. Vy vẫn cần áo phao, nhưng áo thế nào?', 'Toy floats cannot replace a life jacket. Vy still needs one, but of what kind?'), // lỗi: dùng phao đồ chơi
        o('Không cần sửa, áo to nổi tốt', 'Nothing, big jackets float well', 'Áo quá rộng dễ tuột khỏi người khi xuống nước. Con nghĩ xem chọn áo theo điều gì.', 'A jacket that is too big can slip off in the water. What should you choose it by?')  // lỗi: tưởng áo to nổi tốt hơn
      ], 'Áo phao phải vừa cân nặng và cài chặt tất cả khoá trước khi lên thuyền.', 'A life jacket must fit your weight, with every buckle done up before you board.'),
    q('s4-dr-act-de2', 'real-world', 's4-drowning-safety', 2,
      'Thấy một bạn cần giúp dưới kênh, Mai đứng xa mép nước và hô to gọi người lớn. Bên cạnh Mai có một can nhựa rỗng đậy kín. Mai nên làm gì tiếp?', 'Seeing a child who needs help in the canal, Mai stands back from the edge and shouts for adults. Beside Mai is an empty plastic can with its lid on. What should Mai do next?', [
        o('Đứng trên bờ, ném can cho bạn', 'Stay on the bank and throw the can', 'Đúng rồi! Can rỗng nổi được, bạn có thể ôm lấy. Mai vẫn ở chỗ an toàn.', 'Right! An empty can floats, so the child can hold on to it, and Mai stays safe.'),
        o('Ôm can rồi bơi ra chỗ bạn', 'Hold the can and swim out', 'Trẻ em không xuống nước cứu người, kể cả khi biết bơi hay có vật nổi.', 'Children never go into the water to rescue someone, even if they can swim or have a float.'), // lỗi: nghĩ có vật nổi thì xuống được
        o('Lội xuống mép nước đưa can', 'Wade in at the edge with the can', 'Mép kênh trơn và có thể sâu bất ngờ. Mai cần giữ khoảng cách với nước.', 'The canal edge is slippery and may be suddenly deep. Mai must keep back from the water.'), // lỗi: lại gần mép nước
        o('Ngừng gọi, chờ bạn tự lên bờ', 'Stop calling and wait', 'Phải có người lớn tới giúp càng sớm càng tốt, nên Mai cứ tiếp tục gọi to.', 'Adults must come as soon as possible, so Mai should keep shouting.')  // lỗi: không gọi giúp nữa
      ], 'Từ trên bờ, con hô to gọi người lớn, ném vật nổi và gọi 112, 114 hoặc 115. Con không xuống nước.', 'From the bank, shout for adults, throw something that floats and call 112, 114 or 115. Do not go into the water.'),
    q('s4-sn-light-de1', 'explain', 's4-be-seen', 3,
      'Trong bốn thứ sau, thứ nào tự phát sáng?', 'Which of these four things makes its own light?', [
        o('Ngọn nến đang cháy', 'A burning candle', 'Đúng rồi! Ngọn nến tự phát ra ánh sáng nên trong phòng tối vẫn thấy.', 'Right! A flame gives out its own light, so you see it even in a dark room.'),
        o('Tấm gương sáng loáng', 'A shiny mirror', 'Gương chỉ hắt lại ánh sáng chiếu tới. Trong phòng tối đen thì không thấy gương.', 'A mirror only sends back light that reaches it. In a dark room you cannot see it.'), // lỗi: thấy bóng loáng tưởng phát sáng
        o('Dải phản quang trên mũ', 'A reflective strip on a cap', 'Dải này chỉ sáng khi có đèn chiếu tới. Con tìm vật sáng được mà không cần đèn khác.', 'This strip shines only when a lamp lights it. Find something that needs no other light.'), // lỗi: tưởng phản quang tự sáng
        o('Tờ giấy trắng tinh', 'A bright white sheet', 'Giấy trắng hắt lại nhiều ánh sáng nhưng không tự làm ra ánh sáng.', 'White paper sends back a lot of light, but it does not make any.')  // lỗi: nhầm màu sáng với phát sáng
      ], 'Vật phát sáng tự làm ra ánh sáng. Vật được chiếu sáng cần có ánh sáng từ nơi khác tới.', 'A light source makes its own light. A lit object needs light from somewhere else.'),
    q('s4-sn-light-de2', 'explain', 's4-be-seen', 0,
      'Trời tối, ô tô chiếu đèn vào dải phản quang trên áo của An. Trong hình, người nào thấy dải ấy sáng rõ nhất?', 'It is dark. A car shines its lights on the reflective strip on An’s coat. In the picture, who sees the strip shine brightest?', [
        o('Người số 1', 'Person 1', 'Đúng rồi! Dải hắt ánh sáng ngược về phía đèn xe, đúng chỗ người lái đang ngồi.', 'Right! The strip sends light back towards the headlights, just where the driver sits.'),
        o('Người số 2', 'Person 2', 'Người này đứng gần An, nhưng dải không hắt sáng sang bên. Ánh sáng quay lại phía nào?', 'This person is near An, but the strip does not send light sideways. Which way does it go back?'), // lỗi: tưởng ánh sáng toả đều mọi phía
        o('Người số 3', 'Person 3', 'Người này ở sau lưng An, ánh sáng từ dải không tới được đó. Đèn chiếu từ đâu tới?', 'This person is behind An, where the strip’s light cannot reach. Where does the light come from?'), // lỗi: tưởng ánh sáng đi xuyên qua
        o('Người số 4', 'Person 4', 'Người này đứng bên lề đường, còn dải hắt ánh sáng về nơi ánh sáng phát ra.', 'This person stands at the roadside, but the strip sends light back to where it came from.')  // lỗi: chọn người đứng gần
      ], 'Dải phản quang không tự sáng. Khi có đèn chiếu tới, dải hắt ánh sáng ngược về phía đèn.', 'A reflective strip makes no light. When a lamp shines on it, it sends the light back to the lamp.', FIG.reflect),
    q('s4-sn-safe-de1', 'compute', 's4-be-seen', 2,
      'Biểu đồ ghi gần đúng khoảng cách tài xế bắt đầu nhận ra người đi bộ lúc trời tối. Đeo dải phản quang được thấy từ xa hơn áo sáng bao nhiêu mét?', 'The chart shows roughly how far away a driver starts to notice a walker in the dark. How many metres farther away is a reflective strip seen than a light coat?', [
        o('65 m', '65 m', 'Đúng rồi! 125 − 60 = 65 (m).', 'Right! 125 − 60 = 65 m.'),
        o('100 m', '100 m', 'Số này so dải phản quang với áo tối. Con lấy đúng thanh của áo sáng nhé.', 'This compares the strip with the dark coat. Use the bar for the light coat.'), // lỗi: 125 − 25
        o('35 m', '35 m', 'Số này so áo sáng với áo tối. Con tìm thanh của dải phản quang.', 'This compares the light coat with the dark coat. Find the bar for the reflective strip.'), // lỗi: 60 − 25
        o('185 m', '185 m', 'Số này là tổng của hai khoảng cách. Hỏi “xa hơn bao nhiêu” thì làm phép tính gì?', 'This is the two distances added. Which operation answers “how much farther”?')  // lỗi: 125 + 60
      ], '125 − 60 = 65 (m). Được thấy càng sớm, tài xế càng có thời gian dừng xe. Con vẫn đi cùng người lớn.', '125 − 60 = 65 m. The sooner you are seen, the more time the driver has to stop. Still walk with an adult.', FIG.seen),
    q('s4-sn-safe-de2', 'real-world', 's4-be-seen', 1,
      'Bảng ghi chỗ gắn dải phản quang trên áo của bốn bạn. Bạn nào dễ được thấy nhất khi xe tới từ cả phía trước và phía sau?', 'The table shows where four children have reflective strips. Who is easiest to see when cars come from both the front and the back?', [
        o('Bạn Hà', 'Ha', 'Đúng rồi! Có dải ở cả hai mặt nên đèn xe phía nào chiếu tới cũng được hắt lại.', 'Right! With strips on both sides, light from either direction is sent back.'),
        o('Bạn Vy', 'Vy', 'Vy có dải ở phía trước và áo sáng. Xe đi tới từ sau lưng thì gặp dải nào?', 'Vy has a front strip and a light coat. Which strip would a car from behind meet?'), // lỗi: tưởng áo sáng thay được dải phía sau
        o('Bạn Sơn', 'Son', 'Sơn có dải ở phía sau và áo sáng. Xe đi tới từ trước mặt thì gặp dải nào?', 'Son has a back strip and a light coat. Which strip would a car from the front meet?'), // lỗi: chỉ nghĩ tới xe phía sau
        o('Bạn Đạt', 'Dat', 'Đạt chỉ có áo sáng, mà áo sáng được thấy gần hơn dải phản quang nhiều.', 'Dat has only a light coat, which is seen from much closer than a strip.')  // lỗi: tưởng áo sáng là đủ
      ], 'Gắn phản quang cả mặt trước và mặt sau. Buổi tối con luôn đi sát lề cùng người lớn.', 'Put reflectors on the front and the back. After dark, always walk at the roadside with an adult.', FIG.strips),
    q('s4-hc-heat-de1', 'explain', 's4-hot-car', 3,
      'Hình ghi nhiệt độ giả sử của không khí trong xe kín và nhiệt độ cơ thể. Nhiệt truyền theo chiều nào?', 'The picture gives the temperature of the air in a closed car (made-up) and of the body. Which way does heat flow?', [
        o('Từ không khí vào cơ thể', 'From the air into the body', 'Đúng rồi! Không khí nóng hơn nên truyền nhiệt vào người, cơ thể rất khó mát lại.', 'Right! The air is hotter, so heat goes into the body, which can hardly cool down.'),
        o('Từ cơ thể ra không khí', 'From the body into the air', 'Chiều này chỉ có khi không khí mát hơn cơ thể. Con so lại hai số trong hình.', 'That happens only when the air is cooler than the body. Compare the two numbers.'), // lỗi: luôn nghĩ cơ thể toả nhiệt ra
        o('Không truyền vì chỉ là khí', 'No flow, since it is only air', 'Không khí cũng truyền nhiệt được, chỗ nào không khí chạm vào da cũng vậy.', 'Air can pass heat too, wherever it touches the skin.'), // lỗi: tưởng chất khí không truyền nhiệt
        o('Từ chỗ mát sang chỗ nóng', 'From the cooler to the hotter', 'Đây là chiều ngược lại. Con nghĩ tới cốc nước nóng để ngoài phòng rồi nguội đi.', 'This is backwards. Think of a hot drink cooling down in a room.')  // lỗi: nhớ ngược quy tắc
      ], 'Nhiệt truyền từ nơi nóng hơn sang nơi lạnh hơn. Trong xe trên 37 °C, nhiệt truyền vào người.', 'Heat flows from hotter to cooler. In a car above 37 °C, heat flows into the body.', FIG.heat),
    q('s4-hc-heat-de2', 'explain', 's4-hot-car', 0,
      'Đồ thị ghi nhiệt độ trong một ô tô đóng kín đỗ ngoài nắng, trên xe không có ai (số giả sử). Xe nóng lên nhiều nhất trong khoảng nào?', 'The graph shows the temperature in an empty closed car parked in the sun (made-up numbers). During which stretch does it heat up the most?', [
        o('Từ 0 đến 10 phút', '0 to 10 minutes', 'Đúng rồi! Đoạn này tăng 11 °C, dốc nhất trên đồ thị.', 'Right! It rises 11 °C here, the steepest part of the graph.'),
        o('Từ 10 đến 20 phút', '10 to 20 minutes', 'Đoạn này tăng 5 °C. Con xem có đoạn nào dốc hơn không.', 'It rises 5 °C here. Is any part steeper?'), // lỗi: bỏ sót đoạn đầu
        o('Từ 20 đến 30 phút', '20 to 30 minutes', 'Đoạn này tăng 3 °C. Con so độ dốc với các đoạn trước đó.', 'It rises 3 °C here. Compare its slope with the earlier parts.'), // lỗi: không so độ tăng
        o('Từ 30 đến 40 phút', '30 to 40 minutes', 'Lúc này xe nóng nhất, nhưng chỉ tăng thêm 2 °C. Đề hỏi khoảng nào tăng nhiều nhất.', 'The car is hottest now, but it rises only 2 °C. The question asks where it rises most.')  // lỗi: nhầm nóng nhất với tăng nhiều nhất
      ], 'Xe kín nóng lên nhanh nhất ở những phút đầu. Vì vậy dừng xe chỉ một lát con cũng xuống cùng người lớn.', 'A closed car heats fastest in the first minutes. So even for a short stop, get out with the adult.', FIG.carGraph),
    q('s4-hc-act-de1', 'real-world', 's4-hot-car', 1,
      'Mẹ đỗ xe trước hiệu thuốc và nói chỉ vào mua 3 phút. Con nên làm gì?', 'Mum parks outside the chemist’s and says she will only be 3 minutes. What should you do?', [
        o('Xuống xe đi cùng mẹ', 'Get out and go with Mum', 'Đúng rồi! Dừng xe bao lâu cũng vậy, con luôn xuống cùng người lớn.', 'Right! However short the stop, always get out with the adult.'),
        o('Ngồi lại và hé cửa kính', 'Stay in with a window ajar', 'Hé kính gần như không làm xe mát. Con đừng ngồi lại trong xe.', 'A slightly open window hardly cools the car. Do not stay inside.'), // lỗi: tưởng hé kính là đủ
        o('Ngồi lại, uống nước mát', 'Stay in with a cool drink', 'Nước mát không giữ được cho cơ thể khỏi nóng khi xe kín nóng lên rất nhanh.', 'A cool drink cannot keep you from overheating as a closed car heats up fast.'), // lỗi: tưởng uống nước là đủ
        o('Ngồi lại nếu xe ở chỗ râm', 'Stay in if the car is in shade', 'Đỗ chỗ râm cũng gần như không làm xe mát. Con tìm cách không ở lại một mình.', 'Parking in the shade hardly helps either. Find the choice where you are not left alone.')  // lỗi: tưởng chỗ râm là an toàn
      ], 'Không bao giờ ngồi lại trong xe, dù chỉ một lát, dù hé kính hay đỗ chỗ râm.', 'Never stay in a parked car, not even for a moment, with a window ajar or in the shade.'),
    q('s4-hc-act-de2', 'real-world', 's4-hot-car', 2,
      'Trong buổi tập an toàn, cô hỏi: “Nếu bị kẹt trong xe đã tắt máy mà cửa trước không mở được thì làm gì tiếp?” Bạn nào trả lời đúng?', 'In a safety lesson the teacher asks, “If you are stuck in a parked car and the front door will not open, what do you do next?” Whose answer is right?', [
        o('An: “Giữ còi và bấm nút tam giác đỏ.”', 'An: “Hold the horn, press the red triangle.”', 'Đúng rồi! Tiếng còi và đèn nháy giúp người bên ngoài biết để tới mở cửa.', 'Right! The horn and flashing lights tell people outside to come and open the door.'),
        o('Bình: “Nằm yên trên ghế chờ bố mẹ.”', 'Binh: “Lie still and wait for Mum and Dad.”', 'Chờ yên lặng thì người bên ngoài không biết trong xe có người. Con cần làm họ chú ý ngay.', 'If you wait quietly, nobody outside knows you are there. Get their attention at once.'), // lỗi: chờ im lặng
        o('Chi: “Chui vào cốp xe cho mát hơn.”', 'Chi: “Climb into the boot to cool down.”', 'Cốp xe kín nóng rất nhanh và khó mở từ bên trong. Tuyệt đối không chui vào đó.', 'A closed boot heats up fast and is hard to open from inside. Never climb in there.'), // lỗi: tưởng cốp xe mát
        o('Dũng: “Ngủ một lát cho đỡ sợ.”', 'Dung: “Take a nap to feel less scared.”', 'Lúc này cần gọi người tới giúp ngay, không ngủ. Con nghĩ xem trên xe có gì phát ra tiếng to.', 'This is the time to call for help, not to sleep. What in the car makes a loud sound?')  // lỗi: không cầu cứu
      ], 'Bình tĩnh thử mở cửa trước. Không được thì giữ còi, bấm nút tam giác đỏ, thấy người thì vẫy tay, gõ kính.', 'Stay calm and try the front door. If it will not open, hold the horn, press the red triangle, and wave and knock when you see someone.')
  ];

  KL.khoahoc4OnTapDrills = [
    { id: 'khoahoc4-nuoc', title: { vi: 'Khoa học 4 · Nước và vòng tuần hoàn của nước', en: 'Science 4 · Water and the water cycle' }, goal: GOAL,
      levels: [lv('s4-wt-props', 'Tính chất của nước, chất tan và không tan', 'Properties of water, what dissolves'), lv('s4-wt-state', 'Ba thể của nước và sự chuyển thể', 'Three states of water and how they change'), lv('s4-wt-apply', 'Dùng tính chất của nước trong đời sống', 'Using the properties of water'),
        lv('s4-wc-cycle', 'Vòng tuần hoàn của nước', 'The water cycle'), lv('s4-wc-clean', 'Giữ nước sạch, tiết kiệm nước', 'Keeping water clean and saving it'), lv('s4-wc-apply', 'Giải thích chuyện về nước quanh con', 'Explaining water around you')],
      questions: WATERQ },
    { id: 'khoahoc4-khong-khi-gio', title: { vi: 'Khoa học 4 · Không khí và gió', en: 'Science 4 · Air and wind' }, goal: GOAL,
      levels: [lv('s4-ar-props', 'Không khí chiếm chỗ', 'Air takes up space'), lv('s4-ar-burn', 'Không khí gồm gì, lửa cần gì', 'What air is made of, what fire needs'), lv('s4-ar-apply', 'Dùng tính chất của không khí', 'Using the properties of air'),
        lv('s4-wn-cause', 'Vì sao có gió', 'Why the wind blows'), lv('s4-wn-role', 'Gió giúp ta điều gì', 'What wind does for us'), lv('s4-wn-apply', 'Giữ an toàn khi gió mạnh, có bão', 'Staying safe in strong wind and storms')],
      questions: AIR },
    { id: 'khoahoc4-an-uong', title: { vi: 'Khoa học 4 · Ăn đủ chất, chọn đồ ăn an toàn', en: 'Science 4 · Eating well and choosing safe food' }, goal: GOAL,
      levels: [lv('s4-nd-sign', 'Dấu hiệu thiếu chất hoặc thừa chất', 'Signs of too little or too much'), lv('s4-nd-act', 'Sửa bữa ăn, đi khám đúng lúc', 'Changing meals and seeing a doctor'), lv('s4-fl-label', 'Đọc nhãn và hạn dùng', 'Reading labels and dates'), lv('s4-fl-choose', 'Chọn thực phẩm an toàn', 'Choosing safe food')],
      questions: FOOD },
    { id: 'khoahoc4-an-toan', title: { vi: 'Khoa học 4 · An toàn gần nước, trên đường tối, quanh ô tô', en: 'Science 4 · Safe near water, on dark roads and around cars' }, goal: GOAL,
      levels: [lv('s4-dr-risk', 'Nhận ra chỗ nước nguy hiểm', 'Spotting dangerous water'), lv('s4-dr-act', 'Việc nên làm khi ở gần nước', 'What to do near water'), lv('s4-sn-light', 'Vật phát sáng và vật được chiếu sáng', 'Light sources and lit objects'),
        lv('s4-sn-safe', 'Để tài xế thấy mình khi trời tối', 'Being seen after dark'), lv('s4-hc-heat', 'Vì sao ô tô đỗ nắng nóng lên nhanh', 'Why a parked car heats up fast'), lv('s4-hc-act', 'Giữ an toàn quanh ô tô', 'Staying safe around cars')],
      questions: SAFE }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4OnTapDrills };
})(typeof window !== 'undefined' ? window : globalThis);

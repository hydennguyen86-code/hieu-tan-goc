/* Bộ luyện Hoá học 6 (KHTN 6, Kết nối tri thức): mỗi kĩ năng 2 câu (de1 thông hiểu, de2 vận dụng), 16 kĩ năng, 32 câu, chia thành 3 bộ.
 * Phủ mọi kĩ năng c6-… của js/skill-map.js; chỉ dùng điều đã dạy trong lessons/c6-*. Số liệu tự đặt đều ghi "giả sử".
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/vatly6-on-tap.js: mỗi bộ là một trang luyện, mỗi kĩ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 20, số đo vẽ đúng tỉ lệ, nhãn có cả vi và en, hình không ghi đáp án.
 * Chi tiết cần đo lại mang thuộc tính data-m. Kiểm: tests/drills-hoa6-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (FIG[id]) x.figure = FIG[id];
    return x;
  }

  /* ---------- Bộ vẽ ---------- */
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', GREY = '#cbd5e1', YELLOW = '#fde047', GLASS = '#bae6fd', NIGHT = '#1e3a5f', DARK = '#475569';
  var FIG = {};
  function f(n) { return String(Math.round(n * 100) / 100); }
  function m(name) { return name ? ' data-m="' + name + '"' : ''; }
  function pts(p) { return p.map(function (a) { return f(a[0]) + ',' + f(a[1]); }).join(' '); }
  function line(x1, y1, x2, y2, color, w, name, dash) {
    return '<line' + m(name) + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, name, stroke, rx) {
    return '<rect' + m(name) + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function circle(x, y, r, fill, name, stroke) {
    return '<circle' + m(name) + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  function poly(p, fill, name, stroke) { return '<polygon' + m(name) + ' points="' + pts(p) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5" stroke-linejoin="round"' : '') + '/>'; }
  function path(p, color, w, name, dash) {
    return '<polyline' + m(name) + ' points="' + pts(p) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>';
  }
  function tag(x, y, s, cls, color, anchor) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (color || INK) + '">' + s + '</text>';
  }
  /** Nhãn: chữ giống nhau thì một dòng; khác nhau thì tiếng Anh ở dòng dưới. */
  function t(x, y, vi, en, color, anchor) {
    if (en == null || en === vi) return tag(x, y, vi, '', color, anchor);
    return '<g class="bi-svg">' + tag(x, y, vi, 'vi', color, anchor) + tag(x, y + 23, en, 'en', color, anchor) + '</g>';
  }
  /** Nhãn ở chỗ hẹp: tiếng Anh nằm cùng chỗ, chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, color, anchor) {
    if (en == null || en === vi) return tag(x, y, vi, '', color, anchor);
    return '<g class="bi-svg">' + tag(x, y, vi, 'vi', color, anchor) + tag(x, y, en, 'en en-swap', color, anchor) + '</g>';
  }
  /** Mũi tên từ (x1; y1) tới đúng (x2; y2). */
  function arrow(x1, y1, x2, y2, color, name, w) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(13, L * 0.55);
    return '<g' + m(name) + ' data-v="' + [x1, y1, x2, y2].map(f).join(' ') + '">' + line(x1, y1, x2 - ux * k * 0.7, y2 - uy * k * 0.7, color, w || 3.5) +
      poly([[x2, y2], [x2 - ux * k - uy * k * 0.5, y2 - uy * k + ux * k * 0.5], [x2 - ux * k + uy * k * 0.5, y2 - uy * k - ux * k * 0.5]], color) + '</g>';
  }
  /** Điểm trên vòng tròn; góc tính theo độ từ đỉnh, đi theo chiều kim đồng hồ. */
  function at(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; }
  /** Nửa hình tròn; side = 1 là nửa phải, -1 là nửa trái. */
  function half(x, y, r, side, fill, name) {
    return '<path' + m(name) + ' data-side="' + side + '" d="M' + f(x) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 ' + (side > 0 ? 1 : 0) + ' ' + f(x) + ' ' + f(y + r) + ' Z" fill="' + fill + '"/>';
  }
  function fig(id, h, body, vi, en) {
    FIG[id] = { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(1, 1, 398, h - 2, '#f8fafc', '', GREY, 12) + body + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: xs là mép trái các cột (thêm mép phải cuối cùng); ô là chuỗi hoặc [vi, en]. */
  function table(id, xs, rows, vi, en) {
    var s = '', H = 38, y0 = 12, R = xs[xs.length - 1];
    rows.forEach(function (r, i) {
      if (i === 0) s += rect(xs[0], y0, R - xs[0], H, '#dbeafe');
      s += line(xs[0], y0 + (i + 1) * H, R, y0 + (i + 1) * H, GREY, 1.5);
      r.forEach(function (c, k) {
        var x = (xs[k] + xs[k + 1]) / 2, y = y0 + i * H + 26;
        if (c) s += Array.isArray(c) ? sw(x, y, c[0], c[1]) : tag(x, y, c);
      });
    });
    fig(id, rows.length * 38 + 24, s, vi, en);
  }

  /** Hệ trục: khung vẽ (x0; y0) tới (x1; y1), y0 là đáy; px, py đổi số liệu ra toạ độ. */
  function chart(x0, y0, x1, y1, xMax, yMax, xs, ys, unitX) {
    var c = { px: function (v) { return x0 + (x1 - x0) * v / xMax; }, py: function (v) { return y0 - (y0 - y1) * v / yMax; }, s: '' };
    ys.forEach(function (v) { c.s += line(x0, c.py(v), x1, c.py(v), GREY, 1.5) + tag(x0 - 8, c.py(v) + 7, String(v), '', INK, 'end'); });
    xs.forEach(function (v) { c.s += line(c.px(v), y0, c.px(v), y0 + 6, INK, 2) + tag(c.px(v), y0 + 26, v + (unitX || '')); });
    c.s += line(x0, y0, x1, y0, INK, 2.5) + line(x0, y0, x0, y1, INK, 2.5);
    c.at = function (p) { return p.map(function (a) { return [c.px(a[0]), c.py(a[1])]; }); };
    return c;
  }

  /* ---------- Hình từng câu ---------- */
  table('c6-sb-objects-de2', [12, 70, 186, 256, 388], [
    [['Vật', 'Item'], ['Người làm', 'Man-made'], ['To ra', 'Grows'], ['Trao đổi chất', 'Metabolism']],
    ['1', ['Không', 'No'], ['Có', 'Yes'], ['Có', 'Yes']],
    ['2', ['Không', 'No'], ['Có', 'Yes'], ['Không', 'No']],
    ['3', ['Có', 'Yes'], ['Có', 'Yes'], ['Không', 'No']],
    ['4', ['Có', 'Yes'], ['Không', 'No'], ['Không', 'No']]
  ], 'Bảng bốn vật, ba cột: người làm ra, to dần ra, trao đổi chất. Vật 1: không, có, có. Vật 2: không, có, không. Vật 3: có, có, không. Vật 4: có, không, không.',
  'Table of four items with three columns: man-made, grows bigger, metabolism. Item 1: no, yes, yes. Item 2: no, yes, no. Item 3: yes, yes, no. Item 4: yes, no, no.');

  (function () { // X: khí, Y: rắn, Z: lỏng; phần tô có diện tích 60 × 60 (khí thì đầy hộp)
    var s = '', C = '#93c5fd';
    [['X', 70], ['Y', 200], ['Z', 330]].forEach(function (a) {
      var n = a[0], x = a[1], L = x - 50;
      s += tag(x, 30, n) + rect(x - 30, 42, 60, 60, C, 'before' + n, INK) + arrow(x, 110, x, 140, SOFT);
      s += rect(L, 150, 100, 100, '#ffffff', 'box' + n);
      s += n === 'X' ? rect(L, 150, 100, 100, C, 'after' + n) : n === 'Y' ? rect(x - 30, 190, 60, 60, C, 'after' + n) : rect(L, 214, 100, 36, C, 'after' + n);
      s += rect(L, 150, 100, 100, 'none', '', INK);
    });
    fig('c6-st-props-de1', 264, s, 'Ba chất X, Y, Z lúc đầu cùng chứa đầy ba hộp nhỏ giống nhau. Sang hộp to: X có mặt khắp hộp; Y vẫn là khối vuông như cũ, nằm ở đáy; Z trải kín đáy hộp thành một lớp thấp.',
      'Substances X, Y and Z first fill three equal small boxes. In the big boxes, X is everywhere in the box; Y is still the same square block at the bottom; Z covers the whole bottom in a low layer.');
  })();

  (function () {
    var c = chart(56, 240, 380, 74, 14, 90, [0, 2, 4, 6, 8, 10, 12, 14], [0, 30, 60, 90]);
    fig('c6-st-change-de1', 322, t(14, 28, 'Nhiệt độ (°C)', 'Temperature (°C)', INK, 'start') + c.s + path(c.at([[0, 90], [4, 60], [10, 60], [14, 30]]), RED, 4, 'curve') + t(218, 288, 'Thời gian (phút)', 'Time (minutes)'),
      'Đồ thị nhiệt độ theo thời gian: từ 90 °C lúc đầu giảm xuống 60 °C ở phút 4, nằm ngang tới phút 10, rồi giảm xuống 30 °C ở phút 14.',
      'Graph of temperature against time: it falls from 90 °C to 60 °C at minute 4, stays level until minute 10, then falls to 30 °C at minute 14.');
  })();

  table('c6-st-change-de2', [12, 124, 256, 388], [
    [['Chất', 'Substance'], ['Nóng chảy', 'Melts at'], ['Sôi', 'Boils at']],
    ['A', '58 °C', '340 °C'], ['B', '−20 °C', '75 °C'], ['C', '−120 °C', '−10 °C'], ['D', '650 °C', '1100 °C']
  ], 'Bảng nhiệt độ nóng chảy và nhiệt độ sôi. A: 58 và 340 °C. B: âm 20 và 75 °C. C: âm 120 và âm 10 °C. D: 650 và 1100 °C.',
  'Table of melting and boiling temperatures. A: 58 and 340 °C. B: minus 20 and 75 °C. C: minus 120 and minus 10 °C. D: 650 and 1100 °C.');

  table('c6-st-apply-de2', [12, 78, 182, 288, 388], [
    [['Đĩa', 'Dish'], ['Nước', 'Water'], ['Chỗ đặt', 'Place'], ['Quạt', 'Fan']],
    ['1', '20 mL', ['Nắng', 'Sun'], ['Bật', 'On']],
    ['2', '20 mL', ['Râm', 'Shade'], ['Bật', 'On']],
    ['3', '30 mL', ['Râm', 'Shade'], ['Tắt', 'Off']],
    ['4', '20 mL', ['Râm', 'Shade'], ['Tắt', 'Off']]
  ], 'Bảng bốn đĩa nước. Đĩa 1: 20 mL, nắng, bật quạt. Đĩa 2: 20 mL, râm, bật quạt. Đĩa 3: 30 mL, râm, tắt quạt. Đĩa 4: 20 mL, râm, tắt quạt.',
  'Table of four dishes of water. Dish 1: 20 mL, sun, fan on. Dish 2: 20 mL, shade, fan on. Dish 3: 30 mL, shade, fan off. Dish 4: 20 mL, shade, fan off.');

  (function () { // 1% = 2,8 px
    var N = '#93c5fd', O = '#fdba74', K = '#a855f7', k = 2.8;
    var s = rect(14, 14, 18, 18, N) + tag(38, 30, 'nitrogen', '', INK, 'start') + rect(142, 14, 18, 18, O) + tag(166, 30, 'oxygen', '', INK, 'start') + rect(262, 14, 18, 18, K) + sw(286, 30, 'khí khác', 'others', INK, 'start');
    [[21, 78, 1], [50, 49, 1], [78, 1, 21], [78, 21, 1]].forEach(function (b, i) {
      var y = 48 + i * 44, x = 104;
      s += sw(14, y + 23, 'Thanh ' + (i + 1), 'Bar ' + (i + 1), INK, 'start');
      b.forEach(function (v, j) { s += rect(x, y, v * k, 32, [N, O, K][j], 'b' + (i + 1) + 'NOK'[j]); x += v * k; });
      s += rect(104, y, 100 * k, 32, 'none', '', INK);
    });
    fig('c6-ox-comp-de1', 228, s, 'Bốn thanh dài bằng nhau, mỗi thanh chia ba phần nitrogen, oxygen, khí khác. Thanh 1: ngắn, rất dài, rất mỏng. Thanh 2: hai phần đầu gần bằng nhau, phần cuối rất mỏng. Thanh 3: rất dài, rất mỏng, ngắn. Thanh 4: rất dài, ngắn, rất mỏng.',
      'Four bars of equal length, each split into nitrogen, oxygen and other gases. Bar 1: short, very long, very thin. Bar 2: two nearly equal parts, then a very thin one. Bar 3: very long, very thin, short. Bar 4: very long, short, very thin.');
  })();

  (function () {
    var c = chart(56, 240, 380, 74, 4, 25, [0, 1, 2, 3, 4], [0, 5, 10, 15, 20, 25]);
    fig('c6-ox-role-de2', 322, t(14, 28, 'Oxygen (%)', 'Oxygen (%)', INK, 'start') + c.s + path(c.at([[0, 21], [4, 21]]), BLUE, 4, 'empty') + path(c.at([[0, 21], [1, 19], [2, 17], [3, 14], [4, 11]]), ORANGE, 4, 'seeds') +
      sw(330, 91, 'Lọ trống', 'Empty jar', BLUE) + sw(214, 197, 'Lọ có hạt', 'Jar with seeds', ORANGE) + t(218, 288, 'Thời gian (ngày)', 'Time (days)'),
      'Đồ thị phần trăm oxygen trong bốn ngày. Lọ trống: luôn là 21%. Lọ có hạt: 21%, 19%, 17%, 14%, 11%.',
      'Graph of the percentage of oxygen over four days. Empty jar: always 21%. Jar with seeds: 21%, 19%, 17%, 14%, 11%.');
  })();

  (function () {
    var c = chart(56, 240, 384, 74, 5, 80, [], [0, 20, 40, 60, 80]), s = c.s;
    [[6, 20], [7, 75], [9, 30], [11, 70], [14, 35]].forEach(function (b, i) {
      var x = c.px(i + 0.5);
      s += rect(x - 20, c.py(b[1]), 40, 240 - c.py(b[1]), '#94a3b8', 'h' + b[0]) + tag(x, 266, b[0] + ' h');
    });
    fig('c6-ox-apply-de2', 280, t(14, 28, 'Mức bụi', 'Dust level', INK, 'start') + s, 'Biểu đồ cột mức bụi trước cổng trường. 6 giờ: 20; 7 giờ: 75; 9 giờ: 30; 11 giờ: 70; 14 giờ: 35.',
      'Bar chart of the dust level at the school gate. 6 h: 20; 7 h: 75; 9 h: 30; 11 h: 70; 14 h: 35.');
  })();

  table('c6-mt-materials-de1', [12, 122, 242, 388], [
    [['Vật liệu', 'Material'], ['Dẫn điện', 'Conducts'], ['Dễ vỡ', 'Breaks easily']],
    ['1', ['Có', 'Yes'], ['Không', 'No']],
    ['2', ['Không', 'No'], ['Có', 'Yes']],
    ['3', ['Không', 'No'], ['Không', 'No']],
    ['4', ['Có', 'Yes'], ['Có', 'Yes']]
  ], 'Bảng bốn vật liệu. Vật liệu 1: dẫn điện, không dễ vỡ. Vật liệu 2: không dẫn điện, dễ vỡ. Vật liệu 3: không dẫn điện, không dễ vỡ. Vật liệu 4: dẫn điện, dễ vỡ.',
  'Table of four materials. Material 1: conducts, does not break easily. Material 2: does not conduct, breaks easily. Material 3: does not conduct, does not break easily. Material 4: conducts, breaks easily.');

  table('c6-mt-materials-de2', [12, 84, 186, 288, 388], [
    [['Dây', 'Cord'], ['Lúc đầu', 'At first'], ['Khi kéo', 'Pulled'], ['Khi thả', 'Let go']],
    ['A', '20 cm', '32 cm', '20 cm'], ['B', '20 cm', '21 cm', '20 cm'], ['C', '20 cm', '35 cm', '31 cm'], ['D', '20 cm', '20 cm', '20 cm']
  ], 'Bảng chiều dài bốn dây lúc đầu, khi kéo, khi thả. A: 20, 32, 20 cm. B: 20, 21, 20 cm. C: 20, 35, 31 cm. D: 20, 20, 20 cm.',
  'Table of the lengths of four cords at first, pulled, and let go. A: 20, 32, 20 cm. B: 20, 21, 20 cm. C: 20, 35, 31 cm. D: 20, 20, 20 cm.');

  (function () { // 1 tấn = 2,3 px
    var k = 2.3, s = rect(14, 14, 18, 18, '#93c5fd') + sw(38, 30, 'từ quặng mới', 'from new ore', INK, 'start') + rect(212, 14, 18, 18, '#86efac') + sw(236, 30, 'tái chế', 'recycled', INK, 'start');
    [['A', 60, 50], ['B', 50, 20], ['C', 40, 35], ['D', 46, 14]].forEach(function (b, i) {
      var y = 48 + i * 44;
      s += sw(14, y + 23, 'Xưởng ' + b[0], 'Plant ' + b[0], INK, 'start') + rect(116, y, b[1] * k, 32, '#93c5fd', 'new' + b[0], INK) + rect(116 + b[1] * k, y, b[2] * k, 32, '#86efac', 'old' + b[0], INK) +
        tag(116 + b[1] * k / 2, y + 23, b[1]) + tag(116 + (b[1] + b[2] / 2) * k, y + 23, b[2]);
    });
    fig('c6-mt-raw-de2', 228, s, 'Biểu đồ số tấn nhôm dùng trong một tháng, mỗi thanh gồm phần từ quặng mới và phần tái chế. Xưởng A: 60 và 50. Xưởng B: 50 và 20. Xưởng C: 40 và 35. Xưởng D: 46 và 14.',
      'Chart of tonnes of aluminium used in a month; each bar has a part from new ore and a recycled part. Plant A: 60 and 50. Plant B: 50 and 20. Plant C: 40 and 35. Plant D: 46 and 14.');
  })();

  table('c6-ff-food-de1', [12, 78, 194, 296, 388], [
    [['Món', 'Food'], ['Bột đường', 'Carbs'], ['Protein', 'Protein'], ['Lipid', 'Lipids']],
    ['1', '76 g', '8 g', '1 g'], ['2', '1 g', '20 g', '6 g'], ['3', '0 g', '0 g', '99 g'], ['4', '4 g', '2 g', '0 g']
  ], 'Bảng khối lượng bột đường, protein, lipid trong 100 g mỗi món. Món 1: 76, 8, 1 g. Món 2: 1, 20, 6 g. Món 3: 0, 0, 99 g. Món 4: 4, 2, 0 g.',
  'Table of the carbohydrate, protein and lipid in 100 g of each food. Food 1: 76, 8, 1 g. Food 2: 1, 20, 6 g. Food 3: 0, 0, 99 g. Food 4: 4, 2, 0 g.');

  (function () { // Bốn vòng phóng to
    var s = '', W = '#3b82f6', R = '#dc2626';
    [1, 2, 3, 4].forEach(function (n, i) {
      var cx = 53 + i * 98, cy = 58, k = 0;
      s += circle(cx, cy, 44, '#eff6ff', 'lens' + n, INK);
      for (var r = -2; r <= 2; r++) for (var j = -2; j <= 2; j++) {
        var x = cx + j * 15 + (r % 2 ? 5 : -2), y = cy + r * 15;
        if (Math.hypot(x - cx, y - cy) < 37) { k++; s += circle(x, y, 3, n === 1 && k % 3 === 0 ? R : W, 'dot' + n); }
      }
      if (n === 2) [[-20, -12], [14, -20], [18, 12], [-10, 20]].forEach(function (p) { var x = cx + p[0], y = cy + p[1]; s += poly([[x - 9, y - 4], [x + 1, y - 9], [x + 10, y - 1], [x + 5, y + 9], [x - 8, y + 6]], '#92400e', 'solid' + n); });
      if (n === 3) [[-20, -12], [14, -20], [18, 12], [-10, 20]].forEach(function (p) { s += circle(cx + p[0], cy + p[1], 10, '#facc15', 'drop' + n, '#a16207'); });
      s += t(cx, 126, 'Cốc ' + n, 'Cup ' + n);
    });
    fig('c6-mx-kinds-de1', 164, s, 'Bốn vòng phóng to. Cốc 1: chấm xanh lẫn đều với chấm đỏ. Cốc 2: chấm xanh và bốn mảnh nâu. Cốc 3: chấm xanh và bốn giọt vàng. Cốc 4: chỉ có chấm xanh.',
      'Four magnified views. Cup 1: blue dots mixed evenly with red dots. Cup 2: blue dots and four brown pieces. Cup 3: blue dots and four yellow drops. Cup 4: only blue dots.');
  })();

  table('c6-mx-kinds-de2', [12, 100, 246, 388], [
    [['Mẫu', 'Sample'], ['Sôi ở', 'Boils at'], ['Còn lại', 'Left over']],
    ['1', '100 °C', '0,2 g'], ['2', '96 °C', '0 g'], ['3', '103 °C', '18 g'], ['4', '100 °C', '0 g']
  ].map(function (r) { return r.map(function (c) { return c === '0,2 g' ? ['0,2 g', '0.2 g'] : c; }); }), 'Bảng bốn mẫu chất lỏng: nhiệt độ sôi và khối lượng chất rắn còn lại. Mẫu 1: 100 °C, 0,2 g. Mẫu 2: 96 °C, 0 g. Mẫu 3: 103 °C, 18 g. Mẫu 4: 100 °C, 0 g.',
  'Table of four liquid samples: boiling temperature and mass of solid left over. Sample 1: 100 °C, 0.2 g. Sample 2: 96 °C, 0 g. Sample 3: 103 °C, 18 g. Sample 4: 100 °C, 0 g.');

  (function () {
    var c = chart(56, 250, 380, 84, 90, 80, [0, 20, 40, 60, 80], [0, 20, 40, 60, 80]);
    var P = [[20, 20], [40, 30], [60, 50], [80, 80]];
    c.s += [10, 30, 50, 70].map(function (v) { return line(56, c.py(v), 380, c.py(v), GREY, 1); }).join('');
    fig('c6-mx-dissolve-de2', 332, t(14, 28, 'Chất X tan được (g)', 'X that can dissolve (g)', INK, 'start') + c.s + path(c.at(P), BLUE, 4, 'curve') + c.at(P).map(function (p) { return circle(p[0], p[1], 6, BLUE, 'pt'); }).join('') + t(218, 298, 'Nhiệt độ (°C)', 'Temperature (°C)'),
      'Đồ thị khối lượng chất X tan được trong 100 mL nước theo nhiệt độ. 20 °C: 20 g; 40 °C: 30 g; 60 °C: 50 g; 80 °C: 80 g.',
      'Graph of the mass of X that can dissolve in 100 mL of water against temperature. 20 °C: 20 g; 40 °C: 30 g; 60 °C: 50 g; 80 °C: 80 g.');
  })();

  table('c6-sp-choose-de2', [12, 176, 282, 388], [
    ['', ['Chất U', 'Solid U'], ['Chất V', 'Solid V']],
    [['Màu', 'Colour'], ['Trắng', 'White'], ['Trắng', 'White']],
    [['Nam châm hút', 'Magnetic'], ['Không', 'No'], ['Không', 'No']],
    [['Tan trong nước', 'Dissolves'], ['Có', 'Yes'], '?'],
    [['Nóng chảy ở', 'Melts at'], '?', '?']
  ], 'Bảng tính chất của chất U và chất V. Màu: đều trắng. Nam châm hút: đều không. Tan trong nước: U có, V chưa biết. Nhiệt độ nóng chảy: cả hai chưa biết.',
  'Table of properties of solids U and V. Colour: both white. Attracted by a magnet: neither. Dissolves in water: U yes, V unknown. Melting temperature: both unknown.');

  (function () { // Hai bể xử lí nước
    var s = '', M = '#92400e', W = '#bae6fd';
    s += rect(24, 62, 156, 128, W, 'tank1') + rect(24, 158, 156, 32, M, 'mud') + sw(102, 181, 'Bùn', 'Mud', '#ffffff');
    [[50, 84], [76, 112], [110, 92], [58, 140], [96, 146], [128, 128], [152, 146]].forEach(function (p) { s += circle(p[0], p[1], 3, M, 'speck1'); });
    s += rect(220, 62, 156, 128, W, 'tank2') + rect(220, 116, 156, 48, YELLOW, 'sand') + sw(298, 147, 'Lớp cát', 'Sand');
    [[246, 88], [282, 100], [330, 92], [356, 104]].forEach(function (p) { s += circle(p[0], p[1], 3, M, 'speck2'); });
    s += path([[24, 62], [24, 190], [180, 190], [180, 62]], INK, 4) + path([[220, 62], [220, 190], [376, 190], [376, 62]], INK, 4);
    s += arrow(160, 48, 246, 48, BLUE, 'flow') + arrow(290, 172, 290, 218, BLUE, 'out');
    s += t(102, 218, 'Bể 1', 'Tank 1') + t(346, 218, 'Bể 2', 'Tank 2');
    fig('c6-sp-methods-de1', 256, s, 'Bể 1: nước có vài hạt bùn lơ lửng, đáy có một lớp bùn dày. Mũi tên dẫn nước phía trên bể 1 sang bể 2. Bể 2: nước ở trên một lớp cát, dưới lớp cát nước không còn hạt bùn và chảy ra ngoài.',
      'Tank 1: water with a few floating bits of mud, and a thick layer of mud at the bottom. An arrow takes the water at the top to tank 2. Tank 2: water above a layer of sand; under the sand the water has no bits of mud and flows out.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu hiểu bài, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }

  /* ---------- Các bộ câu hỏi ---------- */
  KL.hoa6OnTapDrills = [
    {
      id: 'hoa6-chat-va-the',
      title: { vi: 'Hoá học 6 · Chất và các thể của chất', en: 'Chemistry 6 · Substances and states of matter' },
      goal: GOAL,
      reviews: ['c6-substances', 'c6-states'],
      levels: [
        lv('c6-sb-objects', 'Vật thể và chất', 'Objects and substances'),
        lv('c6-sb-props', 'Tính chất vật lí, tính chất hoá học', 'Physical and chemical properties'),
        lv('c6-st-props', 'Ba thể rắn, lỏng, khí', 'Solids, liquids and gases'),
        lv('c6-st-change', 'Sự chuyển thể', 'Changes of state'),
        lv('c6-st-apply', 'Chuyển thể trong đời sống', 'Changes of state in daily life')
      ],
      questions: [
        q('c6-sb-objects-de1', 'explain', 'c6-sb-objects', 'c6-substances',
          '“Chiếc ấm bằng nhôm đựng đầy nước, đặt trên bàn.” Trong câu này, những từ nào chỉ chất?',
          '“The aluminium kettle is full of water and stands on the table.” Which words here name substances?',
          [
            o('Nhôm và nước', 'Aluminium and water', 'Nhôm tạo nên chiếc ấm, nước chứa trong ấm.', 'Aluminium makes up the kettle, and water is inside it.', true),
            o('Ấm và nhôm', 'Kettle and aluminium', 'Một trong hai từ này gọi tên một đồ vật. Con tìm từ gọi tên thứ làm nên đồ vật ấy.', 'One of these words names an object. Look for the word for what the object is made of.'),
            o('Nước và bàn', 'Water and table', 'Cái bàn là đồ vật, nó được làm từ một chất khác. Con xét lại từ thứ hai.', 'A table is an object made from something else. Check the second word again.'),
            o('Ấm và bàn', 'Kettle and table', 'Hai từ này đều chỉ đồ vật. Con hỏi tiếp: đồ vật ấy làm bằng gì?', 'Both words name objects. Now ask what the objects are made of.')
          ],
          'Ấm và bàn là vật thể. Nhôm là chất làm nên chiếc ấm, nước là chất chứa trong ấm.',
          'The kettle and the table are objects. Aluminium is what the kettle is made of, and water is the substance inside it.'),
        q('c6-sb-objects-de2', 'connect', 'c6-sb-objects', 'c6-substances',
          'Bảng ghi điều nhóm con tìm hiểu được về bốn vật. Vật nào vừa là vật thể tự nhiên, vừa là vật không sống?',
          'The table shows what your group found out about four items. “Metabolism” means taking in and giving out substances to live. Which item is both natural and non-living?',
          [
            o('Vật 1', 'Item 1', 'Vật này có sẵn trong tự nhiên, nhưng con đọc lại cột cuối: vật không sống có trao đổi chất không?', 'This item is natural, but read the last column again: does a non-living thing have metabolism?'),
            o('Vật 2', 'Item 2', 'Không do người làm nên là tự nhiên; không trao đổi chất nên không sống.', 'Nobody made it, so it is natural; it has no metabolism, so it is non-living.', true),
            o('Vật 3', 'Item 3', 'Vật này đúng là không sống. Con đọc lại cột cho biết ai làm ra nó.', 'This item is indeed non-living. Read again the column that tells who made it.'),
            o('Vật 4', 'Item 4', 'Không to ra thì đúng là không sống, nhưng đề còn hỏi thêm về nguồn gốc của vật.', 'It is indeed non-living, but the question also asks where the item comes from.')
          ],
          'Vật thể tự nhiên thì không do người làm: còn vật 1 và vật 2. Vật 2 không trao đổi chất nên là vật không sống, ví dụ một đụn cát to dần vì gió thổi thêm cát tới. To ra chưa chắc đã là vật sống.',
          'A natural object is not man-made: that leaves items 1 and 2. Item 2 has no metabolism, so it is non-living, for example a sand dune that grows as the wind brings more sand. Getting bigger does not prove that something is alive.'),
        q('c6-sb-props-de1', 'explain', 'c6-sb-props', 'c6-substances',
          'Bạn Vy ghi bốn nhận xét về cồn. Nhận xét nào nói về tính chất hoá học?',
          'Vy writes four notes about alcohol. Which note is about a chemical property?',
          [
            o('Cồn là chất lỏng, không có màu', 'Alcohol is a liquid with no colour', 'Thể và màu nhìn là biết, cồn vẫn là cồn. Con tìm nhận xét có chất mới.', 'You can see the state and colour, and it is still alcohol. Look for a new substance.'),
            o('Cồn để hở lọ thì bay hơi nhanh', 'Alcohol evaporates fast from an open jar', 'Bay hơi chỉ đổi từ lỏng sang hơi, vẫn là cồn. Con tìm nhận xét có chất mới.', 'Evaporating only changes liquid to vapour; it is still alcohol. Look for a new substance.'),
            o('Cồn tan trong nước, tạo dung dịch', 'Alcohol dissolves in water to make a solution', 'Khi tan, cồn chỉ trộn đều với nước. Con tìm nhận xét có chất mới.', 'When it dissolves, alcohol only mixes evenly with water. Look for a new substance.'),
            o('Cồn cháy thành khí và hơi nước', 'Alcohol burns to a gas and water vapour', 'Cháy xong thì không còn là cồn nữa.', 'After burning, it is no longer alcohol.', true)
          ],
          'Tính chất hoá học là khả năng biến thành chất mới. Cồn cháy thành khí carbon dioxide và hơi nước. Thể, màu, sự tan và sự bay hơi là tính chất vật lí. Chỉ thầy cô mới đốt cồn.',
          'A chemical property is how a substance turns into new ones. Alcohol burns to carbon dioxide and water vapour. State, colour, dissolving and evaporating are physical properties. Only the teacher burns alcohol.'),
        q('c6-sb-props-de2', 'find-error', 'c6-sb-props', 'c6-substances',
          'Cô đun chảy một chất rắn trắng rồi để nguội, lại được chất rắn trắng. Nga nói: “Vẫn trắng nên chắc chắn vẫn là chất cũ.” Nga cần so sánh thêm điều gì ở trước và sau khi đun?',
          'The teacher melts a white solid. When it cools, there is a white solid again. Nga says, “It is still white, so it must be the same substance.” What else should Nga compare before and after heating?',
          [
            o('Kích thước và hình dạng của cục chất rắn', 'The size and the shape of the lump of solid', 'Cùng một chất có thể đông thành cục to hay nhỏ. Con tìm điều riêng của từng chất.', 'The same substance can set into a big or a small lump. Look for something special to each substance.'),
            o('Thời gian đun chảy và thời gian để nguội', 'How long it was heated and how long it cooled', 'Thời gian tuỳ vào bếp và lượng chất. Con tìm điều riêng của từng chất.', 'Time depends on the heater and the amount. Look for something special to each substance.'),
            o('Nhiệt độ nóng chảy và tính tan trong nước', 'The melting temperature and if it dissolves in water', 'Hai tính chất này giúp nhận ra một chất.', 'These two properties help to tell what a substance is.', true),
            o('Màu của chất rắn ấy ở dưới ánh sáng mạnh', 'The colour of the solid under a much brighter light', 'Nhiều chất khác nhau cùng có màu trắng. Con tìm một tính chất khác ngoài màu.', 'Many different substances are white. Look for a property other than colour.')
          ],
          'Muối và đường đều trắng mà là hai chất. Muốn biết có chất mới hay không, phải so thêm nhiều tính chất riêng, như nhiệt độ nóng chảy, tính tan. Chỉ thầy cô đun chất lạ.',
          'Salt and sugar are both white, yet they are two substances. To know if a new substance formed, compare more properties, such as melting temperature and dissolving. Only the teacher heats unknown substances.'),
        q('c6-st-props-de1', 'predict', 'c6-st-props', 'c6-states',
          'Ba chất X, Y, Z cùng chứa đầy ba hộp nhỏ. Chuyển hết mỗi chất sang một hộp to đậy kín thì được như hình bên dưới mũi tên. Mỗi chất ở thể nào?',
          'Substances X, Y and Z each fill a small box. All of each one is moved into a big closed box, shown below the arrows. What state is each substance in?',
          [
            o('X khí, Y lỏng, Z rắn', 'X gas, Y liquid, Z solid', 'X hợp lí rồi. Con xem Y và Z: chất nào còn giữ hình khối vuông?', 'X makes sense. Now look at Y and Z: which one keeps its square shape?'),
            o('X khí, Y rắn, Z lỏng', 'X gas, Y solid, Z liquid', 'X đầy hộp, Y giữ hình dạng, Z trải ra ở đáy.', 'X fills the box, Y keeps its shape, Z spreads over the bottom.', true),
            o('X lỏng, Y rắn, Z khí', 'X liquid, Y solid, Z gas', 'Y hợp lí rồi. Chất lỏng có tự dâng lên đầy cả hộp to không?', 'Y makes sense. Would a liquid rise by itself to fill the big box?'),
            o('X rắn, Y khí, Z lỏng', 'X solid, Y gas, Z liquid', 'Z hợp lí rồi. Con xem chất nào không đổi hình dạng khi sang hộp to.', 'Z makes sense. Which substance keeps its shape in the big box?')
          ],
          'Chất khí lan đầy vật chứa: X. Chất rắn giữ hình dạng: Y. Chất lỏng theo hình phần đáy hộp chứa nó: Z.',
          'A gas spreads through its whole container: X. A solid keeps its shape: Y. A liquid takes the shape of the bottom of its container: Z.'),
        q('c6-st-props-de2', 'find-error', 'c6-st-props', 'c6-states',
          'Đổ cát khô từ cốc sang bát, cát nằm theo hình cái bát. Huy nói: “Cát rót được nên cát là chất lỏng.” Huy bỏ sót điều gì?',
          'Dry sand is poured from a cup into a bowl, and it takes the shape of the bowl. Huy says, “Sand can be poured, so it is a liquid.” What did Huy miss?',
          [
            o('Từng hạt cát vẫn giữ nguyên hình dạng', 'Each grain of sand keeps its own shape', 'Mỗi hạt cát là một vật rắn nhỏ, các hạt chỉ lăn qua nhau.', 'Each grain is a small solid; the grains only roll past each other.', true),
            o('Cát rơi xuống bát chậm hơn nước nhiều', 'Sand falls into the bowl more slowly than water', 'Mật ong chảy rất chậm mà vẫn là chất lỏng. Con nhìn kĩ một hạt cát xem.', 'Honey flows very slowly and is still a liquid. Look closely at one grain of sand.'),
            o('Cát nặng nên chìm xuống khi thả vào nước', 'Sand is heavy, so it sinks when put in water', 'Chìm hay nổi không cho biết thể. Con nhìn kĩ một hạt cát xem.', 'Sinking or floating does not tell the state. Look closely at one grain of sand.'),
            o('Cát đục, còn chất lỏng thì phải trong suốt', 'Sand is not clear, but a liquid must be clear', 'Sữa đục mà vẫn là chất lỏng. Con nhìn kĩ một hạt cát xem.', 'Milk is not clear and is still a liquid. Look closely at one grain of sand.')
          ],
          'Muốn biết thể của cát, con xem một hạt cát: nó có hình dạng riêng, đặt vào cốc hay bát đều không đổi. Cát là chất rắn gồm rất nhiều hạt nhỏ.',
          'To find the state of sand, look at one grain: it has its own shape, the same in a cup or a bowl. Sand is a solid made of many small grains.'),
        q('c6-st-change-de1', 'explain', 'c6-st-change', 'c6-states',
          'Một chất lỏng tinh khiết được để nguội. Đồ thị ghi nhiệt độ của nó (số giả sử). Ở phút 7, chất ấy đang thế nào?',
          'A pure liquid is left to cool. The graph shows its temperature (made-up numbers). What is happening to it at minute 7?',
          [
            o('Đã rắn hết, đang nguội tiếp', 'All solid and still cooling', 'Nguội tiếp thì đường phải đi xuống. Con xem đường ở phút 7 đi thế nào.', 'If it were still cooling, the line would go down. Look at the line at minute 7.'),
            o('Vẫn lỏng hết, đang nguội dần', 'All liquid and slowly cooling', 'Nguội dần thì đường phải đi xuống. Con xem đường ở phút 7 đi thế nào.', 'If it were slowly cooling, the line would go down. Look at the line at minute 7.'),
            o('Đang đông đặc, có cả lỏng và rắn', 'Freezing, part liquid and part solid', 'Đoạn nằm ngang là lúc chất đang đổi từ lỏng sang rắn.', 'The level part is when the liquid is turning into a solid.', true),
            o('Đang sôi, có cả phần lỏng và hơi', 'Boiling, part liquid and part vapour', 'Đúng là khi sôi nhiệt độ cũng đứng yên. Nhưng ở đây chất đang được đun hay để nguội?', 'It is true that the temperature also stays still during boiling. But is it being heated or cooled here?')
          ],
          'Từ phút 4 đến phút 10, nhiệt độ đứng yên ở 60 °C: chất đang đông đặc nên vừa còn phần lỏng, vừa có phần rắn. Trước đó chỉ có lỏng, sau đó chỉ có rắn.',
          'From minute 4 to minute 10 the temperature stays at 60 °C: the substance is freezing, so part is liquid and part is solid. Before that it is all liquid; after that it is all solid.'),
        q('c6-st-change-de2', 'compute', 'c6-st-change', 'c6-states',
          'Bảng cho nhiệt độ nóng chảy và nhiệt độ sôi của bốn chất tinh khiết (số giả sử). Trong phòng 30 °C, chất nào ở thể lỏng?',
          'The table gives the melting and boiling temperatures of four pure substances (made-up numbers). Which one is a liquid in a room at 30 °C?',
          [
            o('Chất A', 'Substance A', 'Chất này tới 58 °C mới nóng chảy. Ở 30 °C nó đã chảy ra chưa?', 'This one melts only at 58 °C. Has it melted at 30 °C?'),
            o('Chất B', 'Substance B', '30 °C cao hơn −20 °C và thấp hơn 75 °C: đã chảy mà chưa sôi.', '30 °C is above −20 °C and below 75 °C: it has melted but not boiled.', true),
            o('Chất C', 'Substance C', 'Chất này đúng là đã nóng chảy, nhưng con so tiếp 30 °C với nhiệt độ sôi của nó.', 'This one has indeed melted, but now compare 30 °C with its boiling temperature.'),
            o('Chất D', 'Substance D', 'Nhiệt độ nóng chảy của chất này rất cao. Ở 30 °C nó đã chảy ra chưa?', 'This one has a very high melting temperature. Has it melted at 30 °C?')
          ],
          'Chất ở thể lỏng khi nhiệt độ cao hơn nhiệt độ nóng chảy và thấp hơn nhiệt độ sôi. Ở 30 °C, A và D còn rắn, C đã thành khí, B đang lỏng.',
          'A substance is liquid when it is hotter than its melting temperature and cooler than its boiling temperature. At 30 °C, A and D are still solid, C is a gas, and B is liquid.'),
        q('c6-st-apply-de1', 'predict', 'c6-st-apply', 'c6-states',
          'Ngoài trời nóng và rất ẩm. Trong ô tô bật điều hoà, không khí lạnh và khô nên kính cửa bị lạnh. Kính sẽ mờ hơi nước ở mặt nào?',
          'Outside it is hot and very humid. Inside the car the air conditioner is on, so the air is cold and dry and the window is cold. Which side of the glass will fog up?',
          [
            o('Mặt trong, vì điều hoà thổi hơi nước ra', 'The inside, as the cooler blows out vapour', 'Đề cho biết không khí trong xe khô. Con tìm xem phía nào có nhiều hơi nước.', 'The question says the air in the car is dry. Which side has a lot of water vapour?'),
            o('Mặt trong, vì trong xe lạnh hơn ngoài', 'The inside, as it is colder in the car', 'Lạnh thôi chưa đủ, phải có nhiều hơi nước để ngưng tụ. Con xem phía nào ẩm.', 'Cold alone is not enough; there must be plenty of vapour to condense. Which side is humid?'),
            o('Cả hai mặt, vì nước thấm qua lớp kính', 'Both sides, as water soaks through the glass', 'Nước không thấm qua kính được. Con tìm xem hơi nước có sẵn ở phía nào.', 'Water cannot soak through glass. On which side is there already water vapour?'),
            o('Mặt ngoài, vì hơi nước gặp kính lạnh', 'The outside, as vapour meets the cold glass', 'Hơi nước trong không khí ẩm ngoài trời ngưng tụ thành giọt li ti.', 'Water vapour in the humid air outside condenses into tiny drops.', true)
          ],
          'Muốn có sương đọng thì cần hai thứ: hơi nước và mặt lạnh. Kính lạnh, còn hơi nước nhiều ở ngoài trời nên giọt nước đọng ở mặt ngoài.',
          'Fogging needs two things: water vapour and a cold surface. The glass is cold and most of the vapour is outside, so drops form on the outside.'),
        q('c6-st-apply-de2', 'compute', 'c6-st-apply', 'c6-states',
          'Bốn đĩa nước giống nhau, chỉ khác những điều ghi trong bảng. Muốn biết riêng gió có làm nước bay hơi nhanh hơn không, nên so hai đĩa nào?',
          'Four dishes of water differ only in what the table shows. To find out if wind alone makes water evaporate faster, which two dishes should be compared?',
          [
            o('Đĩa 1 và đĩa 2', 'Dishes 1 and 2', 'Hai đĩa này đều bật quạt, chỉ khác chỗ đặt. So chúng thì biết được về nắng.', 'Both of these have the fan on; only the place differs. They tell you about the sun.'),
            o('Đĩa 1 và đĩa 4', 'Dishes 1 and 4', 'Hai đĩa này khác nhau cả quạt lẫn nắng, nên không biết do cái nào.', 'These differ in both the fan and the sun, so you cannot tell which one did it.'),
            o('Đĩa 2 và đĩa 4', 'Dishes 2 and 4', 'Lượng nước và chỗ đặt như nhau, chỉ khác quạt.', 'The water and the place are the same; only the fan is different.', true),
            o('Đĩa 2 và đĩa 3', 'Dishes 2 and 3', 'Hai đĩa này khác nhau cả quạt lẫn lượng nước. Con tìm hai đĩa chỉ khác một điều.', 'These differ in both the fan and the amount of water. Find two that differ in one thing only.')
          ],
          'Muốn biết riêng về gió thì mọi điều khác phải giống nhau. Đĩa 2 và đĩa 4 cùng 20 mL, cùng để chỗ râm, một đĩa bật quạt và một đĩa tắt quạt.',
          'To test wind alone, everything else must be the same. Dishes 2 and 4 both have 20 mL and are in the shade; one has the fan on and the other has it off.')
      ]
    },
    {
      id: 'hoa6-khong-khi-vat-lieu',
      title: { vi: 'Hoá học 6 · Không khí, vật liệu và nguyên liệu', en: 'Chemistry 6 · Air, materials and raw materials' },
      goal: GOAL,
      reviews: ['c6-oxygen-air', 'c6-materials'],
      levels: [
        lv('c6-ox-comp', 'Thành phần của không khí', 'What air is made of'),
        lv('c6-ox-role', 'Vai trò của oxygen', 'What oxygen does'),
        lv('c6-ox-apply', 'Không khí quanh ta', 'The air around us'),
        lv('c6-mt-materials', 'Tính chất và cách dùng vật liệu', 'Materials and their uses'),
        lv('c6-mt-raw', 'Nguyên liệu và khai thác bền vững', 'Raw materials and careful use')
      ],
      questions: [
        q('c6-ox-comp-de1', 'connect', 'c6-ox-comp', 'c6-oxygen-air',
          'Mỗi thanh trong hình được chia theo thể tích các khí. Thanh nào vẽ đúng thành phần của không khí?',
          'Each bar in the picture is split by the volume of the gases. Which bar shows air correctly?',
          [
            o('Thanh 1', 'Bar 1', 'Thanh này vẽ oxygen nhiều nhất. Con nhớ lại khí nào nhiều nhất trong không khí.', 'This bar shows oxygen as the biggest part. Which gas is the biggest part of air?'),
            o('Thanh 2', 'Bar 2', 'Thanh này vẽ hai khí chính gần bằng nhau. Con nhớ lại khí nào nhiều hơn hẳn.', 'This bar shows the two main gases as nearly equal. Which one is much bigger?'),
            o('Thanh 3', 'Bar 3', 'Phần dài nhất hợp lí rồi. Con so tiếp phần oxygen với phần các khí khác.', 'The longest part makes sense. Now compare oxygen with the other gases.'),
            o('Thanh 4', 'Bar 4', 'Nitrogen gần 4/5, oxygen hơn 1/5, còn một lát rất mỏng.', 'Nitrogen is nearly 4/5, oxygen a bit over 1/5, plus a very thin slice.', true)
          ],
          'Theo thể tích, không khí có khoảng 78% nitrogen, 21% oxygen và 1% các khí khác.',
          'By volume, air is about 78% nitrogen, 21% oxygen and 1% other gases.'),
        q('c6-ox-comp-de2', 'compute', 'c6-ox-comp', 'c6-oxygen-air',
          'Một túi kín chỉ chứa 45 lít nitrogen và 15 lít oxygen (số giả sử). Oxygen chiếm bao nhiêu phần trăm thể tích khí trong túi, so với không khí thường thì cao hay thấp?',
          'A sealed bag holds only 45 litres of nitrogen and 15 litres of oxygen (made-up numbers). What percentage of the gas is oxygen, and is that higher or lower than in normal air?',
          [
            o('25%, cao hơn', '25%, higher', 'Cả túi có 45 + 15 = 60 lít, và 15 : 60 = 25%.', 'The bag holds 45 + 15 = 60 litres, and 15 ÷ 60 = 25%.', true),
            o('15%, thấp hơn', '15%, lower', 'Số này lấy luôn số lít làm phần trăm. Con tính tổng thể tích khí trong túi trước.', 'This takes the litres as a percentage. First find the total volume of gas in the bag.'),
            o('33%, cao hơn', '33%, higher', 'Cách này so oxygen với riêng nitrogen. Phần trăm phải so với cả túi khí.', 'This compares oxygen with nitrogen alone. A percentage must compare it with all the gas.'),
            o('75%, cao hơn', '75%, higher', 'Đây là phần của khí kia. Con đọc lại đề xem hỏi khí nào.', 'This is the share of the other gas. Which gas does the question ask about?')
          ],
          'Tổng thể tích là 45 + 15 = 60 lít. Oxygen chiếm 15 : 60 × 100% = 25%, cao hơn mức khoảng 21% của không khí.',
          'The total is 45 + 15 = 60 litres. Oxygen is 15 ÷ 60 × 100% = 25%, higher than about 21% in air.'),
        q('c6-ox-role-de1', 'explain', 'c6-ox-role', 'c6-oxygen-air',
          'Thầy đưa một que gỗ chỉ còn tàn đỏ vào lọ chứa khí oxygen. Que bùng cháy trở lại. Vì sao?',
          'The teacher puts a wooden stick that is only glowing into a jar of oxygen. The stick bursts into flame again. Why?',
          [
            o('Que gỗ đã nguội nên dễ bắt lửa', 'The stick is cold, so it lights easily', 'Que còn tàn đỏ nghĩa là vẫn rất nóng. Con xem trong lọ có gì nhiều hơn ngoài không khí.', 'A glowing stick is still very hot. What does the jar have more of than the air outside?'),
            o('Oxygen giúp que gỗ cháy mạnh lên', 'Oxygen helps the stick burn strongly', 'Que gỗ là chất cháy, nhiều oxygen thì cháy mạnh hơn.', 'The wood is the fuel, and more oxygen makes it burn more strongly.', true),
            o('Oxygen là chất cháy, còn gỗ thì không', 'Oxygen is the fuel and the wood is not', 'Lọ oxygen để một mình không tự cháy. Con xem thứ gì bị cháy ngắn dần đi.', 'A jar of oxygen does not burn by itself. What gets shorter as it burns?'),
            o('Lọ kín giữ hơi ấm nên tàn đỏ to ra', 'The jar keeps the heat in, so it glows more', 'Lọ chứa không khí thường cũng giữ ấm như vậy mà que không bùng cháy.', 'A jar of normal air keeps heat in just as well, yet the stick does not burst into flame.')
          ],
          'Oxygen không tự cháy mà duy trì sự cháy. Trong lọ có nhiều oxygen hơn không khí nên que gỗ còn nóng đỏ bùng cháy. Đây là thí nghiệm của thầy cô, con không làm ở nhà.',
          'Oxygen does not burn by itself; it keeps burning going. The jar has more oxygen than air, so the hot stick bursts into flame. This is a teacher’s experiment, not for home.'),
        q('c6-ox-role-de2', 'explain', 'c6-ox-role', 'c6-oxygen-air',
          'Hai lọ giống nhau cùng đậy kín: một lọ có hạt đậu đang nảy mầm, một lọ trống. Đồ thị ghi phần oxygen trong mỗi lọ (số giả sử). Con rút ra điều gì?',
          'Two identical jars are sealed: one holds sprouting beans, the other is empty. The graph shows the share of oxygen in each jar (made-up numbers). What can you conclude?',
          [
            o('Oxygen trong lọ kín thì tự mất dần', 'Oxygen in a sealed jar fades by itself', 'Nếu vậy thì lọ trống cũng phải giảm. Con xem lại đường của lọ trống.', 'If so, the empty jar would lose oxygen too. Look at its line again.'),
            o('Nắp lọ có hạt bị hở nên oxygen bay ra', 'The bean jar leaks, so oxygen gets out', 'Đề cho biết cả hai lọ đậy kín. Con tìm điều khác nhau giữa hai lọ.', 'The question says both jars are sealed. Find what is different between them.'),
            o('Hạt nhả thêm oxygen vào không khí', 'The beans give extra oxygen to the air', 'Nhả thêm thì đường phải đi lên. Con xem đường của lọ có hạt đi thế nào.', 'If so, the line would go up. Which way does the line of the bean jar go?'),
            o('Hạt nảy mầm lấy oxygen để hô hấp', 'Sprouting beans take in oxygen to respire', 'Hai lọ chỉ khác nhau ở hạt, và chỉ lọ có hạt mới giảm oxygen.', 'The jars differ only in the beans, and only the bean jar loses oxygen.', true)
          ],
          'Lọ trống luôn ở 21%, lọ có hạt giảm từ 21% xuống 11%. Hai lọ chỉ khác nhau ở hạt, nên chính hạt đã lấy oxygen: cây cũng cần oxygen để hô hấp.',
          'The empty jar stays at 21% while the bean jar falls from 21% to 11%. The beans are the only difference, so they took the oxygen: plants need oxygen to respire too.'),
        q('c6-ox-apply-de1', 'real-world', 'c6-ox-apply', 'c6-oxygen-air',
          'Con nuôi một chú dế trong hộp nhựa có nắp kín. Bố giúp con đục vài lỗ nhỏ trên nắp. Mấy lỗ ấy giúp gì cho dế?',
          'You keep a cricket in a plastic box with a tight lid. Dad helps by making a few small holes in the lid. How do the holes help the cricket?',
          [
            o('Để oxygen ở bên ngoài vào được trong hộp', 'They let oxygen from outside get into the box', 'Dế hô hấp nên dùng dần oxygen trong hộp.', 'The cricket respires, so it slowly uses up the oxygen in the box.', true),
            o('Để nitrogen vào hộp cho dế có khí mà thở', 'They let nitrogen in so that the cricket can breathe', 'Nitrogen có nhiều nhất, nhưng con nhớ xem hô hấp cần khí nào.', 'Nitrogen is the most common gas, but which gas is needed to respire?'),
            o('Để oxygen trong hộp thoát bớt ra ngoài', 'They let some of the oxygen in the box get out', 'Dế cần khí này để sống. Con nghĩ xem trong hộp kín, khí này tăng hay giảm dần.', 'The cricket needs this gas to live. In a closed box, does it go up or down over time?'),
            o('Để hơi nước ngoài trời vào cho dế uống', 'They let water vapour in for the cricket to drink', 'Không khí có rất ít hơi nước. Con nghĩ đến việc dế làm suốt ngày đêm.', 'Air has very little water vapour. Think of what the cricket does all day and night.')
          ],
          'Động vật cần oxygen để hô hấp. Hộp đậy kín thì oxygen cạn dần, có lỗ thì không khí bên ngoài vào bù. Việc đục lỗ để người lớn làm.',
          'Animals need oxygen to respire. In a closed box the oxygen slowly runs low; holes let fresh air in. Let an adult make the holes.'),
        q('c6-ox-apply-de2', 'find-error', 'c6-ox-apply', 'c6-oxygen-air',
          'Biểu đồ ghi mức bụi ở cổng trường (số giả sử). Lan nói ngay: “Bụi tăng là do xe đưa đón.” Cần thêm số liệu nào để kiểm tra ý của Lan?',
          'The chart shows the dust level at the school gate (made-up numbers). Lan says at once, “The dust goes up because of the cars and motorbikes.” What extra data would test her idea?',
          [
            o('Số cây xanh trồng ở trong sân trường', 'The number of trees in the school yard', 'Số cây không đổi từ giờ này sang giờ khác, nên không giải thích được lúc bụi tăng, lúc bụi giảm.', 'The number of trees does not change from hour to hour, so it cannot explain the ups and downs.'),
            o('Mức bụi ở cổng trường vào một giờ khác', 'The dust level at the gate at another hour', 'Thêm mức bụi thì vẫn chưa biết bụi từ đâu tới. Con tìm số liệu về thứ Lan nghi ngờ.', 'More dust levels still do not show where the dust comes from. Find data about what Lan suspects.'),
            o('Số xe chạy qua cổng vào từng giờ ấy', 'The number of vehicles at each of those hours', 'Có số xe thì mới xem được bụi có tăng giảm theo xe không.', 'With the vehicle count, you can see if the dust goes up and down with it.', true),
            o('Phần trăm oxygen có trong không khí', 'The percentage of oxygen in the air', 'Oxygen quanh cổng gần như không đổi và không phải là bụi. Con tìm số liệu về thứ Lan nghi ngờ.', 'Oxygen at the gate hardly changes and is not dust. Find data about what Lan suspects.')
          ],
          'Biểu đồ mới cho biết bụi cao lúc 7 giờ và 11 giờ, chưa cho biết vì sao. Muốn kiểm tra ý của Lan, phải đếm xe ở cùng những giờ ấy. Bụi còn có thể đến từ chỗ khác, như công trường gần đó.',
          'The chart shows the dust is high at 7 and 11 o’clock, but not why. To test Lan’s idea, count the vehicles at those same hours. The dust might also come from somewhere else, such as a building site nearby.'),
        q('c6-mt-materials-de1', 'real-world', 'c6-mt-materials', 'c6-materials',
          'Xưởng cần vật liệu bọc tay cầm của chiếc kìm cho thợ điện. Kìm hay bị rơi, và tay cầm phải giữ cho thợ không bị điện giật. Nên chọn vật liệu nào trong bảng?',
          'A workshop needs a material to cover the handles of an electrician’s pliers. The pliers are often dropped, and the handles must protect against electric shocks. Which material in the table fits?',
          [
            o('Vật liệu 1', 'Material 1', 'Vật liệu này rơi không vỡ, nhưng con xem lại cột dẫn điện.', 'This one survives a drop, but check the column about conducting electricity.'),
            o('Vật liệu 2', 'Material 2', 'Vật liệu này cách điện, nhưng con nghĩ tới lúc kìm rơi xuống sàn.', 'This one does not conduct, but think of the pliers falling on the floor.'),
            o('Vật liệu 3', 'Material 3', 'Không dẫn điện và không dễ vỡ, hợp cả hai yêu cầu.', 'It does not conduct and does not break easily, so it meets both needs.', true),
            o('Vật liệu 4', 'Material 4', 'Vật liệu này chưa hợp yêu cầu nào. Con gạch từng hàng không đạt trong bảng.', 'This one meets neither need. Cross out the rows that fail, one by one.')
          ],
          'Có hai yêu cầu: không dẫn điện để thợ không bị giật, không dễ vỡ để chịu được khi rơi. Chỉ vật liệu 3 đạt cả hai, ví dụ nhựa hay cao su. Việc sửa điện là của thợ, con không tự làm.',
          'There are two needs: it must not conduct, to stop shocks, and it must not break easily, to survive a drop. Only material 3 meets both; plastic and rubber are examples. Electrical work is for trained people, not for you.'),
        q('c6-mt-materials-de2', 'compute', 'c6-mt-materials', 'c6-materials',
          'Con cần dây buộc hàng kéo dài thêm được ít nhất 5 cm, khi thả ra thì ngắn lại như lúc đầu. Bốn dây được kéo mạnh như nhau, kết quả ghi trong bảng (số giả sử). Nên chọn dây nào?',
          'You need a luggage cord that can stretch by at least 5 cm and then return to its first length. Four cords were pulled equally hard, with the results in the table (made-up numbers). Which cord fits?',
          [
            o('Dây A', 'Cord A', 'Dài thêm 32 − 20 = 12 (cm), thả ra lại còn 20 cm.', 'It stretches by 32 − 20 = 12 (cm) and returns to 20 cm.', true),
            o('Dây B', 'Cord B', 'Dây này trở về như cũ, nhưng con tính xem khi kéo nó dài thêm mấy xăng-ti-mét.', 'This one returns to its first length, but how many centimetres did it stretch?'),
            o('Dây C', 'Cord C', 'Dây này dài thêm nhiều nhất, nhưng con so cột cuối với lúc đầu.', 'This one stretches the most, but compare the last column with the first length.'),
            o('Dây D', 'Cord D', 'Dây này không dài thêm chút nào nên không giãn ra để buộc hàng được.', 'This one does not stretch at all, so it cannot give around the luggage.')
          ],
          'Dây A dài thêm 12 cm rồi về 20 cm. Dây B chỉ dài thêm 1 cm, dây D không dài thêm. Dây C dài thêm 15 cm nhưng thả ra còn 31 cm. Vật kéo dãn rồi trở về như cũ là vật có tính đàn hồi.',
          'Cord A stretches by 12 cm and returns to 20 cm. Cord B stretches by only 1 cm and cord D not at all. Cord C stretches by 15 cm but stays 31 cm long. Something that stretches and returns to its first shape is elastic.'),
        q('c6-mt-raw-de1', 'connect', 'c6-mt-raw', 'c6-materials',
          'Dãy nào xếp đúng thứ tự: nguyên liệu → vật liệu → đồ dùng?',
          'Which chain is in the right order: raw material → material → object?',
          [
            o('Thép → quặng sắt → cái cuốc', 'Steel → iron ore → hoe', 'Đồ dùng ở cuối là hợp lí. Con xem hai thứ đầu: thứ nào đào từ mỏ lên?', 'The object at the end makes sense. Of the first two, which one is dug from a mine?'),
            o('Cát → thuỷ tinh → bóng đèn', 'Sand → glass → light bulb', 'Cát được nấu thành thuỷ tinh, thuỷ tinh làm vỏ bóng đèn.', 'Sand is melted into glass, and glass makes the bulb.', true),
            o('Đá vôi → bức tường → xi măng', 'Limestone → wall → cement', 'Thứ đầu tiên hợp lí. Con xem người thợ cần có gì trước khi xây.', 'The first one makes sense. What does the builder need before building?'),
            o('Cái lốp → cao su → mủ cao su', 'Tyre → rubber → rubber tree sap', 'Dãy này đi ngược từ đồ dùng về tự nhiên. Con đọc lại chiều mũi tên trong đề.', 'This chain goes backwards, from the object to nature. Read the arrows in the question again.')
          ],
          'Nguyên liệu lấy từ tự nhiên, được chế biến thành vật liệu, rồi vật liệu làm thành đồ dùng. Cát là nguyên liệu, thuỷ tinh là vật liệu, bóng đèn là đồ dùng.',
          'A raw material comes from nature and is processed into a material, which is then made into an object. Sand is the raw material, glass the material and the light bulb the object.'),
        q('c6-mt-raw-de2', 'compute', 'c6-mt-raw', 'c6-materials',
          'Biểu đồ ghi số tấn nhôm bốn xưởng dùng trong một tháng (số giả sử). Xưởng nào dùng ít nhôm từ quặng mới nhất?',
          'The chart shows how many tonnes of aluminium four plants used in a month (made-up numbers). Which plant used the least aluminium from new ore?',
          [
            o('Xưởng A', 'Plant A', 'Xưởng này tái chế nhiều nhất, nhưng con so riêng phần từ quặng mới.', 'This plant recycles the most, but compare only the parts from new ore.'),
            o('Xưởng B', 'Plant B', 'Con so lại các phần màu xanh dương: còn phần nào ngắn hơn 50 không?', 'Compare the blue parts again: is any of them shorter than 50?'),
            o('Xưởng C', 'Plant C', 'Phần từ quặng mới là 40 tấn, ngắn nhất trong bốn phần.', 'Its part from new ore is 40 tonnes, the shortest of the four.', true),
            o('Xưởng D', 'Plant D', 'Cả thanh này ngắn nhất, nhưng thanh gồm cả nhôm tái chế. Con so riêng phần quặng mới.', 'This whole bar is the shortest, but it includes recycled aluminium. Compare only the new-ore parts.')
          ],
          'Phần từ quặng mới: A 60 tấn, B 50 tấn, C 40 tấn, D 46 tấn. Càng dùng nhiều nhôm tái chế thay cho quặng mới thì mỏ càng lâu cạn.',
          'From new ore: A 60 tonnes, B 50, C 40 and D 46. The more recycled aluminium replaces new ore, the longer the mines will last.')
      ]
    },
    {
      id: 'hoa6-nhien-lieu-hon-hop',
      title: { vi: 'Hoá học 6 · Nhiên liệu, thực phẩm, hỗn hợp và tách chất', en: 'Chemistry 6 · Fuels, food, mixtures and separation' },
      goal: GOAL,
      reviews: ['c6-fuels-food', 'c6-mixtures', 'c6-separation'],
      levels: [
        lv('c6-ff-fuels', 'Nhiên liệu và cách dùng', 'Fuels and how to use them'),
        lv('c6-ff-food', 'Lương thực và các nhóm chất', 'Staple foods and nutrient groups'),
        lv('c6-mx-kinds', 'Chất tinh khiết và các loại hỗn hợp', 'Pure substances and kinds of mixtures'),
        lv('c6-mx-dissolve', 'Sự hoà tan', 'Dissolving'),
        lv('c6-sp-choose', 'Chọn cách tách chất', 'Choosing a separation method'),
        lv('c6-sp-methods', 'Tách chất trong thực tế', 'Separation in real life')
      ],
      questions: [
        q('c6-ff-fuels-de1', 'explain', 'c6-ff-fuels', 'c6-fuels-food',
          'Củi và than đá đều là nhiên liệu rắn. Vì sao trồng thêm cây thì lại có củi, còn than đá dùng mãi sẽ cạn?',
          'Firewood and coal are both solid fuels. Why can we get more firewood by planting trees, while coal will run out if we keep using it?',
          [
            o('Than đá cháy toả ra nhiều nhiệt hơn củi', 'Coal gives out more heat than firewood', 'Toả nhiều nhiệt là chuyện lúc cháy. Con nghĩ tới lúc than được tạo ra.', 'Heat is about how it burns. Think of how coal is made.'),
            o('Than đá nằm ở sâu nên không đào lên được', 'Coal is too deep down to be dug up', 'Người ta vẫn đào được than từ mỏ. Con so thời gian để có than và có củi.', 'People do dig coal from mines. Compare how long coal and firewood take to form.'),
            o('Than đá nặng hơn củi nên bị chìm mất', 'Coal is heavier than wood, so it sinks away', 'Than chìm trong nước nhưng không vì thế mà cạn. Con so thời gian để có than và có củi.', 'Coal sinks in water, but that does not make it run out. Compare how long coal and firewood take to form.'),
            o('Than đá mất hàng triệu năm mới có được', 'Coal takes millions of years to form', 'Ta dùng than nhanh hơn rất nhiều so với lúc than hình thành.', 'We use coal far faster than it forms.', true)
          ],
          'Cây trồng vài năm đã cho củi. Than đá phải mất hàng triệu năm mới hình thành, nên đào lên dùng thì không kịp có thêm. Than đá, dầu mỏ và khí thiên nhiên đều như vậy.',
          'Trees give firewood after some years. Coal takes millions of years to form, so what we dig up is not replaced in time. The same is true of oil and natural gas.'),
        q('c6-ff-fuels-de2', 'find-error', 'c6-ff-fuels', 'c6-fuels-food',
          'Hai nồi giống nhau, cùng lượng nước, cùng nhiệt độ lúc đầu. Bếp gas A đun sôi nước sau 8 phút, bếp gas B sau 10 phút (số giả sử). Hà nói: “Bếp A tốn ít gas hơn.” Cần biết thêm gì mới kết luận được?',
          'Two identical pots hold the same amount of water at the same starting temperature. Gas stove A boils it in 8 minutes and gas stove B in 10 minutes (made-up numbers). Ha says, “Stove A uses less gas.” What else must be known?',
          [
            o('Nước sôi trong mỗi nồi nóng bao nhiêu độ', 'How hot the boiling water is in each pot', 'Cùng một chỗ thì nước ở hai nồi sôi ở cùng nhiệt độ. Con tìm số liệu nói về gas.', 'In the same place, the water in both pots boils at the same temperature. Find data about gas.'),
            o('Mỗi phút từng bếp dùng hết bao nhiêu gas', 'How much gas each stove uses per minute', 'Bếp nhanh có thể xả gas nhiều hơn trong mỗi phút.', 'The faster stove may use more gas every minute.', true),
            o('Nếu đun tiếp thì nồi nào cạn nước trước', 'Which pot runs dry first if heating goes on', 'Điều này chỉ cho biết bếp nào mạnh hơn. Con tìm số liệu nói về lượng gas.', 'This only shows which stove is stronger. Find data about the amount of gas.'),
            o('Bếp nào mới mua, bếp nào mua đã lâu', 'Which stove is new and which one is old', 'Bếp mới chưa chắc đã tốn ít gas. Con cần một con số đo được.', 'A new stove does not always use less gas. You need a number you can measure.')
          ],
          'Lượng gas = gas dùng mỗi phút × số phút. Mới biết số phút thì chưa so được: bếp A nhanh hơn nhưng có thể dùng nhiều gas hơn trong mỗi phút. Đun nấu bằng gas là việc của người lớn.',
          'Gas used = gas per minute × number of minutes. The minutes alone are not enough: stove A is faster but may use more gas each minute. Cooking with gas is a job for adults.'),
        q('c6-ff-food-de1', 'connect', 'c6-ff-food', 'c6-fuels-food',
          'Bảng ghi lượng bột đường, protein, lipid trong 100 g của bốn món (số giả sử). Món nào thuộc nhóm lương thực?',
          'The table shows the carbohydrate (carbs), protein and lipid in 100 g of four foods (made-up numbers). Which one is a staple food?',
          [
            o('Món 1', 'Food 1', 'Có tới 76 g bột đường trong 100 g, giống như gạo hay ngô.', 'It has as much as 76 g of carbohydrate in 100 g, like rice or maize.', true),
            o('Món 2', 'Food 2', 'Món này giàu protein, giống thịt cá. Con nhớ xem lương thực chứa nhiều chất gì.', 'This one is rich in protein, like meat or fish. What are staple foods rich in?'),
            o('Món 3', 'Food 3', 'Món này gần như toàn chất béo, giống dầu ăn. Con nhớ xem lương thực chứa nhiều chất gì.', 'This one is almost all fat, like cooking oil. What are staple foods rich in?'),
            o('Món 4', 'Food 4', 'Món này có rất ít cả ba chất, giống rau xanh. Con tìm món có nhiều bột đường.', 'This one has little of all three, like green vegetables. Look for the one with a lot of carbohydrate.')
          ],
          'Lương thực là thức ăn chứa nhiều tinh bột, thuộc nhóm bột đường (carbohydrate). Món 1 có 76 g, nhiều hơn hẳn ba món kia.',
          'Staple foods are rich in starch, which is a carbohydrate. Food 1 has 76 g, far more than the other three.'),
        q('c6-ff-food-de2', 'real-world', 'c6-ff-food', 'c6-fuels-food',
          'Mẹ định rán trứng cho bữa tối nhưng nhà hết trứng. Mẹ muốn đổi sang món cũng giàu đúng nhóm chất mà trứng có nhiều. Nên chọn món nào?',
          'Mum wanted to fry eggs for dinner, but there are none left. She wants another dish rich in the same nutrient that eggs are rich in. Which one should she choose?',
          [
            o('Bí đỏ hấp', 'Steamed pumpkin', 'Món này cho nhiều vitamin. Con nhớ xem trứng giàu nhóm chất nào nhất.', 'This gives plenty of vitamins. Which nutrient are eggs rich in?'),
            o('Khoai tây nghiền', 'Mashed potato', 'Món này nhiều tinh bột, giống cơm. Con nhớ xem trứng giàu nhóm chất nào nhất.', 'This is rich in starch, like rice. Which nutrient are eggs rich in?'),
            o('Bún trắng', 'Plain rice noodles', 'Bún làm từ gạo. Con nhớ xem gạo và trứng có cùng nhóm chất không.', 'These noodles are made from rice. Are rice and eggs in the same group?'),
            o('Cá hấp gừng', 'Fish with ginger', 'Cá và trứng đều giàu protein.', 'Fish and eggs are both rich in protein.', true)
          ],
          'Trứng, cá, thịt, đậu phụ đều giàu protein, nhóm chất giúp cơ thể lớn lên. Bí đỏ nhiều vitamin; khoai tây và bún nhiều tinh bột.',
          'Eggs, fish, meat and tofu are all rich in protein, which helps the body grow. Pumpkin is rich in vitamins; potatoes and rice noodles are rich in starch.'),
        q('c6-mx-kinds-de1', 'explain', 'c6-mx-kinds', 'c6-mixtures',
          'Hình phóng to bốn cốc: chấm xanh là nước, chấm đỏ là đường đã tan, mảnh nâu là hạt đất rắn, giọt vàng là dầu ăn. Cốc nào là huyền phù?',
          'The picture magnifies four cups: blue dots are water, red dots are dissolved sugar, brown pieces are solid soil and yellow drops are cooking oil. Which cup is a suspension?',
          [
            o('Cốc 1', 'Cup 1', 'Đường đã tan lẫn đều với nước nên cốc này đồng nhất. Con tìm cốc không đồng nhất.', 'The dissolved sugar is spread evenly, so this cup is uniform. Look for one that is not.'),
            o('Cốc 2', 'Cup 2', 'Có hạt rắn không tan lơ lửng trong nước.', 'It has undissolved solid bits floating in water.', true),
            o('Cốc 3', 'Cup 3', 'Thứ lơ lửng ở đây là giọt chất lỏng. Con nhớ xem huyền phù có gì lơ lửng.', 'The floating bits here are drops of a liquid. What floats in a suspension?'),
            o('Cốc 4', 'Cup 4', 'Cốc này chỉ có một chất. Huyền phù là hỗn hợp nên phải có từ hai chất.', 'This cup has only one substance. A suspension is a mixture, so it needs at least two.')
          ],
          'Cốc 1 là dung dịch, cốc 2 có hạt rắn lơ lửng nên là huyền phù, cốc 3 có giọt lỏng lơ lửng nên là nhũ tương, cốc 4 chỉ có nước nên là chất tinh khiết. Hạt nước và hạt đường thật nhỏ hơn nhiều, mắt không thấy được.',
          'Cup 1 is a solution, cup 2 has floating solid bits so it is a suspension, cup 3 has floating liquid drops so it is an emulsion, and cup 4 is only water, so it is pure. Real water and sugar particles are far too small to see.'),
        q('c6-mx-kinds-de2', 'connect', 'c6-mx-kinds', 'c6-mixtures',
          'Có bốn mẫu chất lỏng trong suốt. Cô đo nhiệt độ sôi ở áp suất thường, rồi làm bay hơi hết 100 mL mỗi mẫu và cân chất rắn còn lại (số giả sử). Mẫu nào có thể là nước tinh khiết?',
          'There are four clear liquid samples. The teacher measures the boiling temperature at normal pressure, then evaporates 100 mL of each and weighs the solid left over (made-up numbers). Which sample could be pure water?',
          [
            o('Mẫu 1', 'Sample 1', 'Nhiệt độ sôi hợp lí rồi. Con xem cột bên cạnh: bay hơi hết thì còn lại gì?', 'The boiling temperature fits. Now check the next column: what is left after it evaporates?'),
            o('Mẫu 2', 'Sample 2', 'Không còn chất rắn, nhưng con so nhiệt độ sôi với nước tinh khiết.', 'No solid is left, but compare its boiling temperature with that of pure water.'),
            o('Mẫu 3', 'Sample 3', 'Mẫu này còn lại chất rắn. Con so thêm nhiệt độ sôi với nước tinh khiết.', 'This one leaves a solid behind. Also compare its boiling temperature with pure water.'),
            o('Mẫu 4', 'Sample 4', 'Sôi ở 100 °C và không để lại chất rắn nào.', 'It boils at 100 °C and leaves no solid behind.', true)
          ],
          'Nước tinh khiết sôi ở 100 °C (áp suất thường) và bay hơi hết, không để lại gì. Mẫu 1 và mẫu 3 còn chất rắn đã tan. Mẫu 2 sôi ở nhiệt độ khác nên cũng không phải là nước tinh khiết.',
          'Pure water boils at 100 °C (normal pressure) and evaporates completely. Samples 1 and 3 had a dissolved solid. Sample 2 boils at a different temperature, so it is not pure water either.'),
        q('c6-mx-dissolve-de1', 'find-error', 'c6-mx-dissolve', 'c6-mixtures',
          'Hai cốc nước như nhau, mỗi cốc một viên đường. Cốc Mai khuấy thì đường tan hết trước. Mai nói: “Khuấy thì nước hoà tan được nhiều đường hơn.” Mai nhầm ở đâu?',
          'Two identical cups of water each get one sugar cube. The sugar in the cup Mai stirs is gone first. Mai says, “Stirring lets water dissolve more sugar.” What is her mistake?',
          [
            o('Khuấy giúp đường tan nhanh, không tan nhiều thêm', 'Stirring makes sugar dissolve faster, not more of it', 'Lượng đường nước hoà tan được phụ thuộc lượng nước và nhiệt độ.', 'How much sugar can dissolve depends on the amount of water and its temperature.', true),
            o('Khuấy làm cho đường ở trong cốc tan chậm lại', 'Stirring makes the sugar in the cup dissolve slowly', 'Con đọc lại đề: cốc được khuấy tan hết trước hay sau?', 'Read the question again: was the stirred cup first or last?'),
            o('Khuấy làm đường biến mất khỏi nước trong cốc', 'Stirring makes the sugar vanish from the water', 'Đường tan vẫn còn trong nước, chỉ là mắt không thấy. Con phân biệt tan nhanh và tan nhiều.', 'Dissolved sugar is still in the water; you just cannot see it. Think about “faster” and “more”.'),
            o('Khuấy chỉ có ích khi thả vào hai viên đường trở lên', 'Stirring only helps with two or more sugar cubes', 'Mỗi cốc một viên mà khuấy vẫn có ích, như đề đã cho. Con phân biệt tan nhanh và tan nhiều.', 'Stirring did help here with one cube each. Think about “faster” and “more”.')
          ],
          'Hai cốc cùng tan hết một viên đường, chỉ khác thời gian. Thí nghiệm này cho biết khuấy thì tan nhanh hơn. Muốn hoà tan được nhiều đường hơn thì thêm nước hoặc dùng nước nóng (nhờ người lớn).',
          'Both cups dissolve one whole cube; only the time differs. This test shows that stirring is faster. To dissolve more sugar, add water or use hot water (with an adult).'),
        q('c6-mx-dissolve-de2', 'compute', 'c6-mx-dissolve', 'c6-mixtures',
          'Đồ thị cho biết 100 mL nước hoà tan được nhiều nhất bao nhiêu gam chất X (số giả sử). Trong cốc có 100 mL nước và 50 g chất X, một phần chưa tan. Cô phải làm nước nóng ít nhất tới bao nhiêu độ để X tan hết?',
          'The graph shows the most of solid X that 100 mL of water can dissolve (made-up numbers). A cup holds 100 mL of water and 50 g of X, some of it undissolved. To at least what temperature must the teacher heat the water so that all of X dissolves?',
          [
            o('40 °C', '40 °C', 'Ở mức này nước mới hoà tan được 30 g. Con so với lượng X trong cốc.', 'At this point the water can dissolve only 30 g. Compare that with the X in the cup.'),
            o('50 °C', '50 °C', 'Số này lấy luôn số gam làm số độ. Con tìm 50 g ở trục đứng rồi dóng sang đường đồ thị.', 'This takes the grams as degrees. Find 50 g on the upright axis, then go across to the curve.'),
            o('60 °C', '60 °C', 'Từ 50 g ở trục đứng, dóng sang đường rồi dóng xuống.', 'From 50 g on the upright axis, go across to the curve, then down.', true),
            o('80 °C', '80 °C', 'Tới mức này X tan hết thật, nhưng đề hỏi mức thấp nhất. Con dóng từ 50 g.', 'All of X would indeed dissolve here, but the question asks for the lowest temperature. Start from 50 g.')
          ],
          'Ở 60 °C, 100 mL nước hoà tan được đúng 50 g X. Nước nguội hơn thì chưa đủ. Với hầu hết chất rắn, nước càng nóng thì hoà tan được càng nhiều.',
          'At 60 °C, 100 mL of water can dissolve exactly 50 g of X. Cooler water is not enough. For most solids, hotter water dissolves more.'),
        q('c6-sp-choose-de1', 'real-world', 'c6-sp-choose', 'c6-separation',
          'Hộp kẹp giấy bằng sắt bị đổ lẫn vào hộp cúc áo nhựa nhỏ gần bằng nhau. Dùng cách nào tách được nhanh và gọn nhất?',
          'A box of iron paper clips has spilled into a box of plastic buttons of about the same size. Which way separates them most quickly and neatly?',
          [
            o('Rây qua lưới cho các cúc áo rơi xuống', 'Sieve them so that the buttons fall through', 'Rây chỉ tách được khi hạt to nhỏ khác nhau. Con xem lại kích thước hai thứ.', 'A sieve works only when the sizes differ. Check the sizes of the two things.'),
            o('Cho vào nước, khuấy để cúc áo tan ra', 'Stir them in water until the buttons dissolve', 'Cúc nhựa có tan trong nước như đường không? Con tìm một chỗ khác nhau có thật.', 'Do plastic buttons dissolve like sugar? Look for a real difference.'),
            o('Đun nóng cho các kẹp giấy bay hơi hết', 'Heat them until the clips evaporate away', 'Sắt rất khó bay hơi, còn nhựa gặp nóng thì hỏng. Con tìm một chỗ khác nhau dễ dùng.', 'Iron hardly evaporates, and heat ruins plastic. Look for an easier difference to use.'),
            o('Đưa nam châm vào để hút các kẹp giấy', 'Use a magnet to pull out the paper clips', 'Sắt bị nam châm hút, nhựa thì không.', 'A magnet attracts iron but not plastic.', true)
          ],
          'Muốn tách, ta tìm tính chất khác nhau. Hai thứ này cùng cỡ, cùng không tan trong nước, nhưng chỉ sắt bị nam châm hút.',
          'To separate things, find a property that differs. These are the same size and neither dissolves in water, but only iron is attracted by a magnet.'),
        q('c6-sp-choose-de2', 'find-error', 'c6-sp-choose', 'c6-separation',
          'Chất rắn U lẫn với chất rắn V. Hà định cho vào nước, khuấy rồi lọc để tách chúng. Bảng ghi điều đã biết, dấu ? là chưa thử. Hà cần thử thêm điều nào trước?',
          'Solid U is mixed with solid V. Ha plans to stir them in water and then filter to separate them. The table shows what is known; ? means not tested yet. What must Ha test first?',
          [
            o('Chất U có bị nam châm hút không', 'Whether a magnet attracts solid U', 'Bảng đã có câu trả lời này. Con tìm ô còn dấu ? liên quan tới nước.', 'The table already answers this. Look for a ? that has to do with water.'),
            o('Chất V có tan trong nước không', 'Whether solid V dissolves in water', 'Nếu V không tan thì giấy lọc giữ được V.', 'If V does not dissolve, the filter paper will hold it back.', true),
            o('Chất U nóng chảy ở bao nhiêu độ', 'At what temperature solid U melts', 'Ô này đúng là chưa biết, nhưng cách của Hà không đun chảy chất nào cả.', 'This box is indeed unknown, but Ha’s plan does not melt anything.'),
            o('Chất V có màu trắng hay màu khác', 'Whether solid V is white or not', 'Bảng đã ghi màu của V. Con đọc lại hai bước trong cách của Hà.', 'The table already gives the colour of V. Read the two steps of Ha’s plan again.')
          ],
          'Cách của Hà cần một chất tan, một chất không tan. U tan rồi. Nếu V không tan thì lọc giữ được V, còn nếu V cũng tan thì cả hai cùng lọt qua giấy. Vì vậy phải thử V với nước trước.',
          'Ha’s plan needs one solid that dissolves and one that does not. U dissolves. If V does not, the filter holds V back; if V dissolves too, both pass through the paper. So V must be tested in water first.'),
        q('c6-sp-methods-de1', 'connect', 'c6-sp-methods', 'c6-separation',
          'Nhà máy nước cho nước sông đi qua hai bể như hình. Ở bể 1 nước gần như đứng yên. Mỗi bể dùng cách tách nào?',
          'A water plant sends river water through the two tanks in the picture. In tank 1 the water is almost still. Which method does each tank use?',
          [
            o('Bể 1 lắng, bể 2 lọc', 'Tank 1 settling, tank 2 filtering', 'Bùn chìm xuống đáy bể 1, lớp cát ở bể 2 giữ hạt bùn còn sót.', 'Mud sinks in tank 1, and the sand in tank 2 holds back the bits that remain.', true),
            o('Bể 1 lọc, bể 2 lắng', 'Tank 1 filtering, tank 2 settling', 'Con xem bể nào có lớp ngăn cho nước chui qua, bể nào để bùn tự chìm.', 'Which tank has a layer for the water to pass through, and which one lets the mud sink?'),
            o('Bể 1 chiết, bể 2 lọc', 'Tank 1 separating liquids, tank 2 filtering', 'Bể 2 hợp lí rồi. Chiết dùng cho hai chất lỏng, còn bùn là chất gì?', 'Tank 2 makes sense. The other method is for two liquids; what is mud?'),
            o('Bể 1 lắng, bể 2 cô cạn', 'Tank 1 settling, tank 2 evaporating', 'Bể 1 hợp lí rồi. Cô cạn là làm bay hơi hết nước, mà bể 2 vẫn cho nước chảy ra.', 'Tank 1 makes sense. Evaporating would remove all the water, but water still flows out of tank 2.')
          ],
          'Để yên cho hạt nặng chìm xuống là lắng. Cho nước đi qua lớp có khe rất nhỏ để giữ hạt lại là lọc. Nước qua hai bể đã trong hơn nhưng còn phải diệt khuẩn mới dùng để uống được.',
          'Letting heavy bits sink in still water is settling. Passing water through a layer with tiny gaps that hold bits back is filtering. The water is clearer after both tanks, but germs must still be killed before anyone drinks it.'),
        q('c6-sp-methods-de2', 'compute', 'c6-sp-methods', 'c6-separation',
          'Có 200 g nước muối lẫn cát. Cô lọc rồi làm khô, được 15 g cát. Cô cô cạn phần nước còn lại, được 25 g muối. Coi như không chất nào bị hao (số giả sử). Bao nhiêu gam nước đã bay hơi?',
          'There are 200 g of salty water mixed with sand. The teacher filters it and gets 15 g of dry sand. She then evaporates the rest and gets 25 g of salt. Assume nothing is lost (made-up numbers). How many grams of water evaporated?',
          [
            o('175 g', '175 g', 'Số này mới bớt đi phần muối. Trong 200 g lúc đầu còn có thứ gì không phải nước?', 'This takes away only the salt. What else in the first 200 g was not water?'),
            o('185 g', '185 g', 'Số này mới bớt đi phần cát. Trong 200 g lúc đầu còn có thứ gì không phải nước?', 'This takes away only the sand. What else in the first 200 g was not water?'),
            o('160 g', '160 g', 'Bớt cả cát lẫn muối: 200 − 15 − 25.', 'Take away both the sand and the salt: 200 − 15 − 25.', true),
            o('40 g', '40 g', 'Đây là tổng khối lượng cát và muối. Đề hỏi phần đã bay đi.', 'This is the mass of the sand and the salt together. The question asks about what evaporated.')
          ],
          'Lúc đầu có cát, muối và nước. Nước nặng 200 − 15 − 25 = 160 (g). Lọc giữ lại cát, cô cạn giữ lại muối. Việc đun là của thầy cô, và muối này không dùng để ăn.',
          'At first there were sand, salt and water. The water was 200 − 15 − 25 = 160 (g). Filtering keeps the sand, and evaporating keeps the salt. Heating is the teacher’s job, and this salt is not for eating.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc6: KL.hoa6OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);

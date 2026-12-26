/* Lesson: m9-parabola — Hàm số y = ax² (a ≠ 0) và đồ thị (Toán 9, Chương VI). Hình và câu hỏi tự soạn. */
/* v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 9 (hàm số y = ax², tính đối xứng và trục đối xứng của đồ thị). Số liệu tự đặt, trừ:
 * - Tháp thả rơi Bremen, rơi tự do 110 m trong 4,74 s, ống hút gần hết không khí: ESA, "Drop towers",
 *   https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Research/Drop_towers ; Wikipedia, "Fallturm Bremen",
 *   https://en.wikipedia.org/wiki/Fallturm_Bremen (xem kết quả tìm kiếm ngày 25/12/2026). Kiểm lại: 4,9 · 4,74² ≈ 110,1.
 * - Câu phanh xe: v²/160 trên đường khô gần khớp bảng quãng đường phanh của The Highway Code (Anh), Rule 126: 30 dặm/giờ 14 m, 60 dặm/giờ 55 m,
 *   RAC, "Stopping distances", https://www.rac.co.uk/drive/advice/learning-to-drive/stopping-distances (xem kết quả tìm kiếm ngày 25/12/2026).
 *   v²/80 trên đường mưa là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', PURPLE = '#6d28d9', GREY = '#94a3b8', DARK = '#475569', ORANGE = '#c2410c';
  var DASH = ' stroke-dasharray="8 6"';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function path(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"' + (more || '') + '/>'; }
  /* g = { ox, oy, ux, uy }: the origin and the length of one unit on each axis */
  function X(g, x) { return r2(g.ox + g.ux * x); }
  function Y(g, y) { return r2(g.oy - g.uy * y); }
  function dot(cls, g, x, y, color) { return '<circle class="' + cls + '" cx="' + X(g, x) + '" cy="' + Y(g, y) + '" r="6.5" fill="' + (color || ORANGE) + '"/>'; }
  function curve(cls, a, g, w, color, more) {
    var pts = [], n = 60;
    for (var i = 0; i <= n; i++) { var x = -w + 2 * w * i / n; pts.push((i ? 'L' : 'M') + (g.ox + g.ux * x).toFixed(2) + ',' + (g.oy - g.uy * a * x * x).toFixed(2)); }
    return '<path class="' + cls + '" d="' + pts.join(' ') + '" fill="none" stroke="' + (color || PURPLE) + '" stroke-width="4"' + (more || '') + '/>';
  }
  /** Two axes with ticks; xs, ys = the ticks that carry a number; up = false puts the x numbers above the axis. */
  function axes(g, top, bottom, xs, ys, up) {
    var d = 'M16,' + g.oy + ' H384 M374,' + (g.oy - 6) + ' L384,' + g.oy + ' L374,' + (g.oy + 6) + ' M' + g.ox + ',' + bottom + ' V' + top + ' M' + (g.ox - 6) + ',' + (top + 10) + ' L' + g.ox + ',' + top + ' L' + (g.ox + 6) + ',' + (top + 10), s = '';
    (xs || []).forEach(function (x) { d += ' M' + X(g, x) + ',' + (g.oy - 5) + ' V' + (g.oy + 5); s += same(X(g, x), up ? g.oy - 13 : g.oy + 25, String(x).replace('-', '−'), DARK); });
    (ys || []).forEach(function (y) { d += ' M' + (g.ox - 5) + ',' + Y(g, y) + ' H' + (g.ox + 5); s += same(g.ox - 14, Y(g, y) + 7, String(y).replace('-', '−'), DARK, 'end'); });
    return '<path class="axis" d="' + d + '" fill="none" stroke="' + GREY + '" stroke-width="2"/>' + s;
  }
  function key(x, y, color, vi, en, more) { return path('M' + x + ',' + (y - 7) + ' H' + (x + 36), color, 4, more) + lab(x + 46, y, vi, en, color, 'start'); }

  /* Hook: a 40 cm pizza and three 20 cm pizzas, 3 units for 1 cm */
  function pizza(cx, cy, r) {
    var s = '<circle class="pizza" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fcd34d" stroke="#b45309" stroke-width="4"/>';
    [20, 92, 164, 236, 308].forEach(function (a) { var p = S.onCircle(cx, cy, r * 0.58, a); s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + r2(r * 0.15) + '" fill="#dc2626"/>'; });
    return s;
  }
  var picHook = card(pizza(82, 84, 60) + pizza(214, 114, 30) + pizza(284, 114, 30) + pizza(354, 114, 30) + path('M22,160 H142 M22,154 V166 M142,154 V166 M184,160 H244 M184,154 V166 M244,154 V166', DARK) +
    same(82, 190, '40 cm') + same(214, 190, '20 cm') + lab(82, 220, '180 000 đ', '180,000 VND', RED) + lab(284, 220, '3 × 60 000 đ', '3 × 60,000 VND', RED), 252);

  /* Reasoning 1: y = 0.5x², from a table to a curve */
  var XS = [-2, -1, 0, 1, 2], PAIR = ['#bfdbfe', '#bbf7d0', '#fecaca', '#bbf7d0', '#bfdbfe'];
  var picTable = card(same(37, 72, 'x') + same(37, 138, 'y') + XS.map(function (x, i) {
    var cx = 98 + 64 * i, y = 0.5 * x * x;
    return '<rect x="' + (cx - 30) + '" y="40" width="60" height="48" fill="' + PAIR[i] + '"/><rect x="' + (cx - 30) + '" y="100" width="60" height="62" fill="' + PAIR[i] + '"/>' + same(cx, 72, String(x).replace('-', '−')) + (y % 1 ? lab(cx, 126, '0,5', '0.5') : same(cx, 138, String(y)));
  }).join('') + lab(200, 196, 'y = 0,5x²', 'y = 0.5x²', PURPLE), 232);
  function box(x, y, w, s, fill, line) { return '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="44" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>' + s; }
  var picSquare = card(box(90, 14, 120, same(90, 43, 'x = −2', BLUE), '#dbeafe', BLUE) + box(310, 14, 120, same(310, 43, 'x = 2', BLUE), '#dbeafe', BLUE) + S.arrow(110, 66, 160, 90) + S.arrow(290, 66, 240, 90) +
    box(200, 96, 220, same(200, 125, '(−2)² = 2² = 4', GREEN), '#dcfce7', GREEN) + S.arrow(200, 146, 200, 172) + lab(200, 200, 'y = 0,5 · 4 = 2', 'y = 0.5 · 4 = 2', PURPLE), 236);
  var P = { ox: 200, oy: 196, ux: 60, uy: 60 };
  function pairs(cls, xs) { return xs.map(function (x) { return dot(cls, P, x, 0.5 * x * x); }).join(''); }
  var picPairs = card(axes(P, 14, 214, [-2, -1, 1, 2]) + path('M80,76 H320 M140,166 H260', BLUE, 2.5, DASH) + pairs('five', XS) + same(384, 178, 'x') + same(226, 32, 'y'), 232);
  var picSmooth = card(axes(P, 14, 214, [-2, -1, 1, 2]) + curve('graph', 0.5, P, 2.4) + pairs('five', XS) + pairs('more', [-1.5, -0.5, 0.5, 1.5]) + same(384, 178, 'x') + same(226, 32, 'y'), 232);

  /* Reasoning 2: what a does */
  var U = { ox: 200, oy: 190, ux: 45, uy: 45 }, D = { ox: 200, oy: 114, ux: 40, uy: 34 };
  var picUp = card(axes(U, 14, 206) + curve('graph', 0.5, U, 2.6) + dot('top', U, 0, 0, RED) + same(222, 214, 'O', RED) + key(96, 246, PURPLE, 'y = 0,5x²', 'y = 0.5x²'), 276);
  var picDown = card(axes(D, 14, 214) + curve('old', 0.5, D, 2.35, '#64748b', DASH) + curve('graph', -0.5, D, 2.35) + dot('top', D, 0, 0, RED) + key(16, 246, PURPLE, 'y = −0,5x²', 'y = −0.5x²') + key(212, 246, '#64748b', 'y = 0,5x²', 'y = 0.5x²', DASH), 276);
  var picWidth = card(axes(U, 14, 206, [-2, -1, 1, 2]) + path('M56,100 H310', RED, 2.5, DASH) + same(352, 107, 'y = 2', RED) + curve('narrow', 2, U, 1.3) + curve('wide', 0.5, U, 2.6, GREEN, ' stroke-dasharray="14 5"') +
    dot('meet', U, -1, 2) + dot('meet', U, 1, 2) + dot('meet', U, -2, 2) + dot('meet', U, 2, 2) + key(40, 246, PURPLE, 'y = 2x²', 'y = 2x²') + key(212, 246, GREEN, 'y = 0,5x²', 'y = 0.5x²', ' stroke-dasharray="14 5"'), 276);
  function tiles(x, y, n) { var s = ''; for (var i = 0; i < n * n; i++) s += '<rect class="tile" x="' + (x + 50 * (i % n)) + '" y="' + (y + 50 * Math.floor(i / n)) + '" width="50" height="50" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>'; return s; }
  var picScale = card(tiles(66, 90, 1) + tiles(240, 40, 2) + S.arrow(140, 115, 216, 115) + same(91, 168, 'x') + same(290, 168, '2x') + same(91, 204, 'x²', BLUE) + same(290, 204, '4x²', BLUE), 222);

  /* Summary: the sign of a on the two sides, |a| as two line styles */
  function half(ox, s) { var g = { ox: ox, oy: s > 0 ? 176 : 44, ux: 32, uy: 32 }; return path('M' + (ox - 86) + ',' + g.oy + ' H' + (ox + 86) + ' M' + ox + ',30 V190', GREY, 2) + curve('narrow', 2 * s, g, 1.4) + curve('wide', 0.5 * s, g, 2.5, GREEN, ' stroke-dasharray="14 5"'); }
  var picSum = card(half(102, 1) + half(298, -1) + same(102, 218, 'a > 0', INK) + same(298, 218, 'a < 0', INK) + key(18, 256, PURPLE, '|a| lớn', 'large |a|') + key(214, 256, GREEN, '|a| nhỏ', 'small |a|', ' stroke-dasharray="14 5"'), 290);

  /* Question pictures */
  var V = { ox: 200, oy: 196, ux: 44, uy: 18 };
  var picV = card(axes(V, 14, 212, [-3, 3], [9]) + '<path class="minh" d="M' + X(V, -3) + ',' + Y(V, 9) + ' L200,196 L' + X(V, 3) + ',' + Y(V, 9) + '" fill="none" stroke="' + PURPLE + '" stroke-width="4"/>' + dot('three', V, -3, 9) + dot('three', V, 0, 0) + dot('three', V, 3, 9), 232);
  var picBroken = card(axes(P, 14, 214, [-2, -1, 1, 2]) + '<path class="broken" d="M' + XS.map(function (x) { return X(P, x) + ',' + Y(P, 0.5 * x * x); }).join(' L') + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>' + curve('graph', 0.5, P, 2.4) + pairs('five', XS), 232);
  var W = { ox: 200, oy: 176, ux: 28, uy: 26 };
  var picLine = card(axes(W, 14, 192, [-5, 5]) + path('M24,46 H376', RED, 3, DASH) + curve('graph', 0.2, W, 5.5) + dot('meet', W, -5, 5) + dot('meet', W, 5, 5) + key(40, 236, PURPLE, 'y = 0,2x²', 'y = 0.2x²') + same(300, 236, 'y = 5', RED), 266);
  var C = { ox: 200, oy: 196, ux: 48, uy: 34 };
  var picMeet = card(axes(C, 14, 206, [-2, -1, 1, 2], [4]) + curve('graph', 1, C, 2.28) + '<path class="line" d="M' + X(C, -2.1) + ',' + Y(C, -0.1) + ' L' + X(C, 3) + ',' + Y(C, 5) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="14 5"/>' +
    dot('meet', C, -1, 1) + dot('meet', C, 2, 4) + key(44, 254, PURPLE, 'y = x²', 'y = x²') + key(206, 254, GREEN, 'y = x + 2', 'y = x + 2', ' stroke-dasharray="14 5"'), 272);
  /* A falling ball at 0, 1, 2, 3 s: 5 units for 1 m */
  var picFall = card([0, 1, 2, 3].map(function (t) { var y = r2(26 + 5 * 4.9 * t * t); return '<circle class="ball" cx="170" cy="' + y + '" r="9" fill="' + ORANGE + '"/>' + same(140, y + 8, t + ' s', INK, 'end'); }).join('') +
    S.arrow(214, 26, 214, 246, '#64748b', 4) + lab(300, 130, 's = 4,9t²', 's = 4.9t²', PURPLE) + path('M120,266 H270', DARK, 4), 282);

  KL.registerLesson({
    id: 'm9-parabola',
    version: 2,
    minutes: 30,
    summary: q('Vì sao đồ thị y = ax² là đường cong đối xứng qua trục Oy, và số a làm nó đổi ra sao?', 'Why is the graph of y = ax² a curve symmetric in the y-axis, and how does a change it?'),
    terms: [
      { vi: 'Hàm số y = ax² (a ≠ 0)', en: 'The function y = ax² (a ≠ 0)', note: q('Tính được y với mọi số thực x. Lấy x bình phương rồi nhân với a.', 'It gives a y for every real x: square x, then multiply by a.') },
      { vi: 'Đường parabol', en: 'Parabola', note: q('Đường cong trơn, là đồ thị của hàm số y = ax².', 'The smooth curve that is the graph of y = ax².') },
      { vi: 'Đỉnh của parabol', en: 'Vertex of the parabola', note: q('Với y = ax², đỉnh là gốc toạ độ O.', 'For y = ax², the vertex is the origin O.') },
      { vi: 'Trục đối xứng', en: 'Axis of symmetry', note: q('Gấp giấy theo đường này thì hai nửa hình trùng khít. Với y = ax², đó là trục Oy.', 'Fold along this line and the two halves match. For y = ax² it is the y-axis.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hàm số y = ax²', en: 'The function y = ax²' }, url: 'https://www.youtube.com/watch?v=9FUaKhvfU50' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đồ thị parabol', en: 'The parabola graph' }, url: 'https://www.youtube.com/watch?v=W5_8gw5Ej-0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 18 Chương VI', en: 'Lesson 18, Chapter VI' }, url: 'https://www.youtube.com/watch?v=q32eyAP--dY' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Graphing y = ax² parabolas (Khan Academy)', 'Graphing y = ax² parabolas (Khan Academy)'), url: search('Khan Academy graphing y = ax^2 parabola') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vertical stretch and reflection of parabolas', 'Vertical stretch and reflection of parabolas'), url: search('parabola y = ax^2 width reflection explanation') }
    ],
    steps: {
      hook: {
        scenario: q('Quán bán pizza tròn hai cỡ, dày như nhau. Bánh nhỏ đường kính 20 cm giá 60 000 đồng. Bánh lớn đường kính 40 cm giá 180 000 đồng.', 'A shop sells round pizzas in two sizes, equally thick. The small one is 20 cm across and costs 60,000 dong. The large one is 40 cm across and costs 180,000 dong.'),
        figure: { svg: picHook, alt: q('Một bánh lớn rộng 40 cm giá 180 000 đồng, bên cạnh là ba bánh nhỏ rộng 20 cm, mỗi bánh 60 000 đồng.', 'One large pizza 40 cm across for 180,000 dong, next to three small ones 20 cm across at 60,000 dong each.') },
        prompt: q('Con có 180 000 đồng. Mua cách nào được nhiều bánh để ăn hơn?', 'You have 180,000 dong. Which way gives you more pizza to eat?'),
        options: [
          { text: q('Mua một bánh lớn', 'Buy one large pizza') },
          { text: q('Mua ba bánh nhỏ', 'Buy three small pizzas') },
          { text: q('Hai cách bằng nhau', 'Both give the same') }
        ],
        answer: 0,
        reveal: q('Bánh lớn to bằng bốn bánh nhỏ gộp lại. Diện tích hình tròn là S = πr², nên bán kính gấp đôi thì r² gấp bốn. Công thức này có dạng y = ax². Vật rơi hay xe phanh cũng theo dạng đó, và đồ thị của nó là một đường cong rất đẹp.', 'The large pizza is as big as four small ones. A circle has area S = πr², so twice the radius makes r² four times as big. This formula has the form y = ax². Falling objects and braking cars follow it too, and its graph is a beautiful curve.')
      },
      explore: {
        intro: q('Có ba phần, mỗi phần 4 câu. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.', 'There are three parts with 4 questions each. Guess first, then the picture shows the result. Only the first guess counts.'),
        widget: 'm9-parabola/drag-a',
        tasks: [
          { id: 'flip-sign', auto: true, text: q('Mở Tìm đồ thị. Chọn đúng hình ngay lần đầu ở 3 câu khác nhau.', 'Open Find the graph. Pick the right picture the first time in 3 different questions.') },
          { id: 'compare-width', auto: true, text: q('Mở So độ rộng. Đoán đúng ngay lần đầu ở 3 câu khác nhau.', 'Open Compare widths. Guess right the first time in 3 different questions.') },
          { id: 'check-symmetry', auto: true, text: q('Mở Tìm điểm. Chọn đúng ngay lần đầu ở 3 câu khác nhau.', 'Open Find a point. Choose right the first time in 3 different questions.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ bảng số tới đường cong', 'From a table to a curve'),
            items: [
              { svg: picTable, alt: q('Bảng giá trị của y = 0,5x²: x là −2, −1, 0, 1, 2 thì y là 2; 0,5; 0; 0,5; 2.', 'Table for y = 0.5x²: x is −2, −1, 0, 1, 2 and y is 2, 0.5, 0, 0.5, 2.'), text: q('Lập bảng cho y = 0,5x². Con lấy số 0 và hai cặp số đối nhau. Mỗi cặp cho cùng một y.', 'Make a table for y = 0.5x². Take 0 and two pairs of opposite numbers. Each pair gives the same y.') },
              { svg: picSquare, alt: q('Từ x = −2 và x = 2 cùng tới bình phương bằng 4, rồi cùng tới y = 2.', 'Both x = −2 and x = 2 lead to the square 4, then to y = 2.'), text: q('Vì sao vậy? Hai số đối nhau có bình phương bằng nhau. Nhân thêm a thì hai bên vẫn bằng nhau.', 'Why? Opposite numbers have equal squares. Multiply by a and the two sides stay equal.') },
              { svg: picPairs, alt: q('Năm chấm trên mặt phẳng toạ độ, hai cặp chấm ngang nhau ở hai bên trục Oy.', 'Five dots on the plane; two pairs lie level on either side of the y-axis.'), text: q('Chấm năm điểm lên mặt phẳng toạ độ. Hai điểm cùng cặp cao bằng nhau, đối xứng nhau qua trục Oy.', 'Plot the five points. The two points of a pair are level, mirror images in the y-axis.') },
              { svg: picSmooth, alt: q('Thêm bốn chấm ở giữa, đường cong trơn đi qua cả chín chấm.', 'Four more dots in between; a smooth curve passes through all nine.'), text: q('Lấy thêm điểm ở giữa, các chấm uốn dần theo một đường cong trơn. Đó là đường parabol, đỉnh là O.', 'Add points in between and the dots bend along a smooth curve. This is a parabola, with vertex O.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**x âm thì y cũng âm.** Không phải. Với y = 0,5x², tại x = −2 thì y = 2. Vì x² không âm nên dấu của y chỉ theo dấu của a.', '**If x is negative, y is negative too.** No. For y = 0.5x², x = −2 gives y = 2. x² is never negative, so the sign of y follows a alone.') },
          {
            type: 'chain',
            title: q('Số a làm đồ thị đổi ra sao?', 'What does a do to the graph?'),
            items: [
              { svg: picUp, alt: q('Parabol y = 0,5x² nằm phía trên trục Ox, chạm trục tại O.', 'The parabola y = 0.5x² lies above the x-axis and touches it at O.'), text: q('Vì x² không âm nên y cùng dấu với a. Với a > 0, đồ thị nằm trên Ox, O thấp nhất.', 'x² is never negative, so y has the sign of a. With a > 0 the graph lies above the x-axis, O lowest.') },
              { svg: picDown, alt: q('Parabol y = −0,5x² nằm phía dưới trục Ox. Parabol y = 0,5x² vẽ nét đứt ở phía trên.', 'The parabola y = −0.5x² lies below the x-axis. The parabola y = 0.5x² is dashed above it.'), text: q('Đổi dấu a thì mọi y đổi dấu, cả hình lật xuống. Với a < 0, đồ thị nằm dưới Ox, O cao nhất.', 'Change the sign of a and every y changes sign: the graph flips. With a < 0 it lies below the x-axis, O highest.') },
              { svg: picWidth, alt: q('Đường ngang y = 2 gặp y = 2x² tại x = −1 và 1, gặp y = 0,5x² tại x = −2 và 2.', 'The level line y = 2 meets y = 2x² at x = −1 and 1, and y = 0.5x² at x = −2 and 2.'), text: q('Để lên tới y = 2, đồ thị y = 2x² chỉ cần đi ngang 1, còn y = 0,5x² phải đi ngang 2.', 'To reach y = 2, the graph of y = 2x² goes only 1 across, but y = 0.5x² has to go 2 across.') },
              { svg: picScale, alt: q('Hình vuông cạnh x có một ô, hình vuông cạnh 2x có bốn ô như thế.', 'A square of side x is one tile; a square of side 2x is four such tiles.'), text: q('x gấp 2 lần thì x² gấp 2² = 4 lần. Nhân với a nào thì y cũng gấp 4 lần.', 'When x doubles, x² becomes 2² = 4 times as big. Whatever a is, y also becomes 4 times as big.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**|a| lớn thì parabol mở rộng ra.** Ngược lại. |a| lớn thì y đổi nhanh, hai nhánh dốc hơn nên parabol hẹp lại.', '**A large |a| makes the parabola wide.** The opposite. With a large |a|, y changes fast, so the branches are steeper and the parabola is narrower.') },
          {
            type: 'check',
            question: {
              id: 'm9pb-chk-1', type: 'mcq', kind: 'predict',
              prompt: q('Đồ thị hàm số y = (m − 2)x² là một parabol nhận O làm điểm cao nhất. m có thể là số nào?', 'The graph of y = (m − 2)x² is a parabola with O as its highest point. Which value can m have?'),
              options: [
                { text: q('m = 3', 'm = 3'), feedback: q('Con thay m = 3 vào m − 2. Hệ số của x² mang dấu gì?', 'Put m = 3 into m − 2. What sign does the coefficient of x² have?') },
                { text: q('m = 1', 'm = 1'), correct: true, feedback: q('Lúc này hệ số của x² là −1, một số âm.', 'The coefficient of x² is then −1, a negative number.') },
                { text: q('m = 2', 'm = 2'), feedback: q('Khi m = 2 thì y = 0 với mọi x. Hình đó có còn là parabol không?', 'With m = 2, y = 0 for every x. Is that still a parabola?') },
                { text: q('m = 2,5', 'm = 2.5'), feedback: q('Hệ số lúc này là 0,5. Thử x = 1 xem điểm đó cao hơn hay thấp hơn O.', 'The coefficient is now 0.5. Try x = 1: is that point higher or lower than O?') }
              ],
              explain: q('O là điểm cao nhất khi hệ số của x² âm, tức là m − 2 < 0 hay m < 2. Trong bốn số chỉ có m = 1 nhỏ hơn 2.', 'O is the highest point when the coefficient of x² is negative: m − 2 < 0, so m < 2. Of the four values only m = 1 is below 2.')
            }
          },
          { type: 'callout', kind: 'tip', text: q('Biết một điểm khác O của đồ thị là tìm được a. Đồ thị qua (−2; 5) thì 5 = a · (−2)², nên a = 5 : 4 = 1,25.', 'One point of the graph other than O is enough to find a. If it passes through (−2, 5), then 5 = a · (−2)², so a = 5 : 4 = 1.25.') },
          {
            type: 'check',
            question: {
              id: 'm9pb-chk-2', type: 'mcq', kind: 'predict',
              prompt: q('Điểm M(−2; 10) thuộc đồ thị hàm số y = ax². Điểm nào cũng thuộc đồ thị đó?', 'The point M(−2, 10) lies on the graph of y = ax². Which point lies on it too?'),
              options: [
                { text: q('(2; −10)', '(2, −10)'), feedback: q('Tại x = 2 thì x² vẫn bằng 4. Vậy y có đổi dấu không?', 'At x = 2, x² is still 4. So does y change sign?') },
                { text: q('(4; 40)', '(4, 40)'), correct: true, feedback: q('Từ M có a = 2,5, và 2,5 · 4² = 40.', 'M gives a = 2.5, and 2.5 · 4² = 40.') },
                { text: q('(4; 20)', '(4, 20)'), feedback: q('Con cho y tăng theo x. Hàm số này nhân a với x hay với x²?', 'You let y grow in step with x. Does this function multiply a by x or by x²?') },
                { text: q('(−4; −40)', '(−4, −40)'), feedback: q('Con tính (−4)² rồi xem dấu của nó.', 'Work out (−4)² and look at its sign.') }
              ],
              explain: q('Thay M vào được 10 = a · 4, nên a = 2,5. Tại x = 4 thì y = 2,5 · 16 = 40. Tại x = 2 thì y = 10, tại x = −4 thì y = 40, nên các điểm kia không thuộc đồ thị.', 'Put M in: 10 = a · 4, so a = 2.5. At x = 4, y = 2.5 · 16 = 40. At x = 2, y = 10 and at x = −4, y = 40, so the other points are not on the graph.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picSum, alt: q('Bên trái a > 0, parabol nằm trên Ox. Bên phải a < 0, parabol nằm dưới Ox. |a| lớn thì hẹp, |a| nhỏ thì rộng.', 'On the left a > 0, the parabolas lie above the x-axis. On the right a < 0, they lie below. Large |a| is narrow, small |a| is wide.') },
        keyPoints: [
          { svg: picTable, alt: q('Bảng giá trị, hai số đối nhau có cùng một y', 'A table where opposite numbers share one y'), text: q('Hai số x đối nhau cho cùng một y.', 'Opposite values of x give the same y.') },
          { svg: picSmooth, alt: q('Đường parabol trơn đi qua O', 'A smooth parabola through O'), text: q('Đồ thị là parabol, đỉnh O, trục đối xứng Oy.', 'The graph is a parabola with vertex O, symmetric in the y-axis.') },
          { svg: picDown, alt: q('Parabol a âm nằm dưới trục Ox, a dương nằm trên', 'The parabola is below the x-axis for negative a, above for positive a'), text: q('a > 0 thì nằm trên Ox, a < 0 thì nằm dưới Ox.', 'Above the x-axis when a > 0, below it when a < 0.') },
          { svg: picWidth, alt: q('Hai parabol, một hẹp một rộng', 'Two parabolas, one narrow and one wide'), text: q('|a| càng lớn thì parabol càng hẹp.', 'The larger |a| is, the narrower the parabola.') }
        ],
        links: [
          { lesson: 'm9-quadratic', note: q('Tìm chỗ parabol gặp một đường thẳng là giải một phương trình bậc hai.', 'Finding where a parabola meets a straight line means solving a quadratic equation.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9pb-p1', type: 'mcq', kind: 'compute',
            prompt: q('Cho hàm số y = −1,5x². Tại x = −4 thì y bằng bao nhiêu?', 'Take y = −1.5x². What is y when x = −4?'),
            options: [
              { text: q('24', '24'), feedback: q('Dấu trừ nào mất khi bình phương, dấu nào còn lại?', 'Which minus sign goes away when you square, and which one stays?') },
              { text: q('−24', '−24'), correct: true, feedback: q('Bình phương trước, nhân với −1,5 sau.', 'Square first, then multiply by −1.5.') },
              { text: q('36', '36'), feedback: q('Con nhân −1,5 với −4 rồi mới bình phương. Dấu ² chỉ áp vào số nào?', 'You multiplied −1.5 by −4 and then squared. Which number does the ² belong to?') },
              { text: q('−12', '−12'), feedback: q('Có phải con lấy 4 · 2 cho phần bình phương không? Tính lại 4 · 4.', 'Did you use 4 · 2 for the square? Work out 4 · 4.') }
            ],
            explain: q('(−4)² = 16, rồi y = −1,5 · 16 = −24. Số mũ chỉ thuộc về x, còn hệ số −1,5 giữ nguyên dấu.', '(−4)² = 16, then y = −1.5 · 16 = −24. The power belongs to x only, and the coefficient −1.5 keeps its sign.')
          },
          {
            id: 'm9pb-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picV, alt: q('Hình Minh vẽ có dạng chữ V, đi qua (−3; 9), (0; 0) và (3; 9).', 'Minh’s drawing is shaped like a V and passes through (−3, 9), (0, 0) and (3, 9).') },
            prompt: q('Minh vẽ đồ thị y = x² như trong hình. Chỗ nào sai?', 'Minh draws the graph of y = x² as in the picture. What is wrong?'),
            options: [
              { text: q('Điểm (−3; 9), đáng lẽ là (−3; −9)', 'The point (−3, 9), it should be (−3, −9)'), feedback: q('Con tính (−3) · (−3) xem ra số nào.', 'Work out (−3) · (−3).') },
              { text: q('Nét nối các điểm, đáng lẽ phải uốn cong', 'The lines between the points, they should bend'), correct: true, feedback: q('Tại x = 2 hình Minh cho y = 6, mà 2² = 4.', 'At x = 2 Minh’s drawing gives y = 6, but 2² = 4.') },
              { text: q('Điểm (0; 0), đáng lẽ nằm cao hơn trục Ox', 'The point (0, 0), it should be above the x-axis'), feedback: q('Thay x = 0 vào y = x² thì được bao nhiêu?', 'Put x = 0 into y = x². What do you get?') },
              { text: q('Nửa bên trái, đáng lẽ chỉ có nửa bên phải', 'The left half, there should be only the right half'), feedback: q('Với x âm có tính được x² không?', 'Can you work out x² when x is negative?') }
            ],
            explain: q('Ba điểm đều đúng, nhưng đoạn thẳng đi qua (2; 6) trong khi 2² = 4. Muốn vẽ đúng, Minh cần thêm các điểm như (1; 1), (2; 4) rồi nối thành đường cong trơn.', 'All three points are right, but the straight line passes through (2, 6) while 2² = 4. Minh needs more points, such as (1, 1) and (2, 4), joined by a smooth curve.')
          },
          {
            id: 'm9pb-p3', type: 'mcq', kind: 'what-if',
            figure: { svg: picLine, alt: q('Parabol y = 0,2x² gặp đường thẳng y = 5 tại x = −5 và x = 5.', 'The parabola y = 0.2x² meets the line y = 5 at x = −5 and x = 5.') },
            prompt: q('Đường thẳng y = 5 cắt parabol y = 0,2x² tại hai điểm. Nếu thay bằng parabol y = 0,8x² thì khoảng cách giữa hai giao điểm thế nào?', 'The line y = 5 cuts the parabola y = 0.2x² at two points. If the parabola becomes y = 0.8x², what happens to the distance between the two points?'),
            options: [
              { text: q('Còn một nửa', 'It becomes half'), correct: true, feedback: q('Hệ số gấp 4 thì x² còn một phần tư.', 'With 4 times the coefficient, x² is a quarter of what it was.') },
              { text: q('Còn một phần tư', 'It becomes a quarter'), feedback: q('Thứ giảm 4 lần là x². Còn x thì sao?', 'It is x² that becomes 4 times smaller. What about x?') },
              { text: q('Dài gấp đôi', 'It becomes double'), feedback: q('Con tính y của 0,8x² tại x = 5. Vượt quá 5 hay chưa tới?', 'Work out 0.8x² at x = 5. Is it more or less than 5?') },
              { text: q('Vẫn như cũ', 'It stays the same'), feedback: q('Đường thẳng đứng yên, nhưng (5; 5) có thuộc y = 0,8x² không?', 'The line has not moved, but is (5, 5) on y = 0.8x²?') }
            ],
            explain: q('Lúc đầu 0,2x² = 5 nên x² = 25, x = ±5, hai điểm cách nhau 10. Sau đó 0,8x² = 5 nên x² = 6,25, x = ±2,5, hai điểm cách nhau 5.', 'At first 0.2x² = 5, so x² = 25, x = ±5 and the points are 10 apart. Then 0.8x² = 5, so x² = 6.25, x = ±2.5 and they are 5 apart.')
          },
          {
            id: 'm9pb-p4', type: 'mcq', kind: 'compute',
            prompt: q('Đồ thị hàm số y = ax² đi qua điểm A(3; −18). Hệ số a bằng bao nhiêu?', 'The graph of y = ax² passes through A(3, −18). What is a?'),
            options: [
              { text: q('a = −6', 'a = −6'), feedback: q('Con chia cho 3. Trong công thức, a nhân với x hay x²?', 'You divided by 3. In the formula, is a multiplied by x or by x²?') },
              { text: q('a = 2', 'a = 2'), feedback: q('Thay lại x = 3 thì y ra số dương hay âm?', 'Put x = 3 back in. Is y positive or negative?') },
              { text: q('a = −2', 'a = −2'), correct: true, feedback: q('Thử lại, −2 · 3² = −18.', 'Check: −2 · 3² = −18.') },
              { text: q('a = −0,5', 'a = −0.5'), feedback: q('Con xem lại số nào chia cho số nào trong 9a = −18.', 'In 9a = −18, which number is divided by which?') }
            ],
            explain: q('Thay x = 3 và y = −18 được −18 = a · 3² = 9a, nên a = −18 : 9 = −2.', 'Put in x = 3 and y = −18: −18 = a · 3² = 9a, so a = −18 : 9 = −2.')
          },
          {
            id: 'm9pb-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picMeet, alt: q('Parabol y = x² và đường thẳng y = x + 2 cắt nhau tại hai chấm, trục có vạch chia.', 'The parabola y = x² and the line y = x + 2 cross at two dots; the axes have tick marks.') },
            prompt: q('Hình vẽ parabol y = x² và đường thẳng y = x + 2. Nhìn hình, con đọc được hai nghiệm nào của phương trình x² = x + 2?', 'The picture shows the parabola y = x² and the line y = x + 2. Which two roots of x² = x + 2 can you read from it?'),
            options: [
              { text: q('x = −1 và x = 2', 'x = −1 and x = 2'), correct: true, feedback: q('Tại hai chỗ đó, hai vế có cùng một giá trị y.', 'At these two places both sides have the same y.') },
              { text: q('x = 1 và x = 4', 'x = 1 and x = 4'), feedback: q('Con đang đọc theo trục Oy. Nghiệm là giá trị của chữ nào?', 'You are reading along the y-axis. Which letter do the roots belong to?') },
              { text: q('x = −2 và x = 0', 'x = −2 and x = 0'), feedback: q('Đó là chỗ mỗi đường gặp trục Ox. Thay x = 0 vào hai vế xem có bằng nhau không.', 'That is where each graph meets the x-axis. Put x = 0 into both sides. Are they equal?') },
              { text: q('x = 0 và x = 2', 'x = 0 and x = 2'), feedback: q('Tại x = 0, parabol và đường thẳng có gặp nhau không?', 'Do the parabola and the line meet at x = 0?') }
            ],
            explain: q('Hai đồ thị gặp nhau tại (−1; 1) và (2; 4). Ở đó x² và x + 2 bằng nhau, nên nghiệm là hoành độ −1 và 2. Thử lại thì 1 = −1 + 2 và 4 = 2 + 2.', 'The graphs meet at (−1, 1) and (2, 4). There x² equals x + 2, so the roots are the x-values −1 and 2. Check: 1 = −1 + 2 and 4 = 2 + 2.')
          },
          {
            id: 'm9pb-p6', type: 'mcq', kind: 'predict',
            prompt: q('Sáu mặt của hình lập phương cạnh x có tổng diện tích y = 6x². Muốn y gấp 9 lần thì cạnh x phải gấp mấy lần?', 'The six faces of a cube of side x have total area y = 6x². To make y 9 times as big, how many times as long must the side x be?'),
            options: [
              { text: q('9 lần', '9 times'), feedback: q('Cạnh gấp 9 thì mỗi mặt chứa 9 · 9 ô vuông như mặt cũ.', 'With a side 9 times as long, each face holds 9 · 9 squares like the old one.') },
              { text: q('4,5 lần', '4.5 times'), feedback: q('Con chia 9 cho 2. Bình phương 4,5 thì có ra 9 không?', 'You divided 9 by 2. Does 4.5 squared give 9?') },
              { text: q('3 lần', '3 times'), correct: true, feedback: q('Số có bình phương bằng 9 là số cần tìm.', 'You need the number whose square is 9.') },
              { text: q('1,5 lần', '1.5 times'), feedback: q('Con lấy 9 chia cho 6. Hệ số 6 có trong cả y cũ và y mới.', 'You divided 9 by 6. The 6 is in both the old y and the new y.') }
            ],
            explain: q('Cạnh gấp k lần thì y gấp k² lần, vì 6(kx)² = k² · 6x². Cần k² = 9 nên k = 3.', 'When the side is k times as long, y is k² times as big, because 6(kx)² = k² · 6x². We need k² = 9, so k = 3.')
          }
        ]
      },
      apply: {
        intro: q('Khi không có sức cản của không khí, vật rơi được s = 4,9t² mét sau t giây. Ba câu dưới đây đều cần con tự quyết định.', 'With no air resistance, an object falls s = 4.9t² metres in t seconds. Each question below asks you to make a decision.'),
        figure: { svg: picFall, alt: q('Quả bóng rơi, vẽ tại 0, 1, 2 và 3 giây. Càng về sau hai chấm liền nhau càng cách xa.', 'A falling ball drawn at 0, 1, 2 and 3 seconds. Later dots are farther and farther apart.') },
        mission: q('Con vẽ các hình vuông cạnh 1, 2, 3, 4 ô trên giấy kẻ ô rồi đếm số ô nhỏ bên trong. Chấm các điểm (cạnh; số ô) lên mặt phẳng toạ độ. Chúng nằm trên đồ thị nào?', 'Draw squares of side 1, 2, 3 and 4 on grid paper and count the small squares inside. Plot the points (side, count). Which graph do they lie on?'),
        questions: [
          {
            id: 'm9pb-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Tháp thả rơi ở Bremen (Đức) có ống đã hút gần hết không khí. Khoang thí nghiệm rơi tự do trong 4,74 giây. Đoạn ống dành cho khoang rơi dài khoảng bao nhiêu mét?', 'The drop tower in Bremen, Germany, has a tube with almost all the air pumped out. A capsule falls freely in it for 4.74 seconds. About how many metres long is the falling part of the tube?'),
            options: [
              { text: q('Khoảng 23 m', 'About 23 m'), feedback: q('Con mới nhân 4,9 với 4,74 một lần. Trong công thức t đứng ở dạng nào?', 'You multiplied 4.9 by 4.74 only once. How does t appear in the formula?') },
              { text: q('Khoảng 110 m', 'About 110 m'), correct: true, feedback: q('4,74² gần bằng 22,5, rồi nhân với 4,9.', '4.74² is about 22.5, then multiply by 4.9.') },
              { text: q('Khoảng 46 m', 'About 46 m'), feedback: q('Có phải con lấy 4,74 · 2 không? Bình phương là nhân số đó với chính nó.', 'Did you use 4.74 · 2? Squaring means multiplying the number by itself.') },
              { text: q('Khoảng 540 m', 'About 540 m'), feedback: q('Con bình phương cả số 4,9 rồi. Số mũ chỉ thuộc về t.', 'You squared the 4.9 as well. The power belongs to t only.') }
            ],
            explain: q('s = 4,9 · 4,74² ≈ 4,9 · 22,47 ≈ 110 (m). Công thức dùng được vì trong ống gần như không còn không khí cản lại.', 's = 4.9 · 4.74² ≈ 4.9 · 22.47 ≈ 110 m. The formula works here because there is almost no air left in the tube.')
          },
          {
            id: 'm9pb-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử xe chạy v km/h cần v²/160 mét để phanh trên đường khô, v²/80 mét khi trời mưa. Trời đang mưa. Muốn phanh dừng trong 45 m thì xe chạy tối đa bao nhiêu?', 'Suppose a car at v km/h needs v²/160 metres to brake on a dry road and v²/80 metres in the rain. It is raining. What is the top speed for braking to a stop within 45 m?'),
            options: [
              { text: q('85 km/h', '85 km/h'), feedback: q('Con dùng số của đường khô rồi. Thử tính quãng phanh khi mưa với v = 85.', 'You used the dry-road number. Work out the braking distance in the rain for v = 85.') },
              { text: q('60 km/h', '60 km/h'), correct: true, feedback: q('60² : 80 đúng bằng 45.', '60² : 80 is exactly 45.') },
              { text: q('40 km/h', '40 km/h'), feedback: q('Quãng phanh gấp đôi không có nghĩa là tốc độ phải giảm một nửa. Thử thay v = 40.', 'Twice the distance does not mean half the speed. Try v = 40.') },
              { text: q('30 km/h', '30 km/h'), feedback: q('Với v = 30 xe chỉ cần 11,25 m. Còn chạy nhanh hơn được không?', 'At v = 30 the car needs only 11.25 m. Could it go faster?') }
            ],
            explain: q('v²/80 = 45 nên v² = 45 · 80 = 3600, v = 60. Ngoài đường phải chạy chậm hơn nữa, vì trước khi kịp đạp phanh xe đã đi thêm một đoạn.', 'v²/80 = 45, so v² = 45 · 80 = 3600 and v = 60. On a real road you must go slower still, because the car travels some way before the driver hits the brakes.')
          },
          {
            id: 'm9pb-a3', type: 'open', kind: 'explain',
            prompt: q('An vẽ đồ thị s = 4,9t² cho một vật rơi và vẽ cả parabol với hai nhánh. An nên giữ lại phần nào? Con giải thích vì sao.', 'An draws the graph of s = 4.9t² for a falling object and draws the whole parabola with both branches. Which part should An keep? Explain why.'),
            points: [
              q('Giữ nhánh bên phải trục tung, tính cả điểm O.', 'Keep the branch to the right of the vertical axis, including O.'),
              q('t là thời gian tính từ lúc thả, nên t ≥ 0.', 't is the time since the object was let go, so t ≥ 0.'),
              q('Nhánh trái ứng với t < 0, lúc đó vật chưa rơi.', 'The left branch means t < 0, when the object is not falling yet.')
            ],
            model: q('An chỉ giữ nhánh bên phải, bắt đầu từ O. Ở đây t là thời gian kể từ lúc thả nên t ≥ 0. Nhánh bên trái ứng với t < 0, lúc vật còn chưa rơi, nên không có ý nghĩa.', 'An should keep only the right branch, starting at O. Here t is the time since the object was let go, so t ≥ 0. The left branch means t < 0, before the fall, so it has no meaning here.'),
            explain: q('Công thức tính được với mọi t, nhưng chuyện thật chỉ dùng t ≥ 0. Vật chạm đất rồi thì đồ thị cũng dừng lại.', 'The formula works for every t, but the real event only uses t ≥ 0. When the object lands, the graph stops too.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-pb-1', front: q('Đồ thị hàm số y = ax² (a ≠ 0) có dạng gì và đi qua điểm nào?', 'What shape is the graph of y = ax² (a ≠ 0), and which point does it always pass through?'), back: q('Là một đường cong parabol trơn, nhận đỉnh tại gốc tọa độ O(0; 0).', 'A smooth parabola with vertex at the origin O(0, 0).'), figure: { svg: picSmooth, alt: q('Đường parabol trơn đi qua O', 'A smooth parabola through O') } },
          { id: 'r-pb-2', front: q('Trục đối xứng của đồ thị y = ax² là đường nào?', 'What is the axis of symmetry of y = ax²?'), back: q('Trục tung Oy: mọi cặp điểm (−x; y) và (x; y) đều đối xứng nhau qua Oy.', 'The y-axis (Oy): every pair (−x, y) and (x, y) mirrors across Oy.'), figure: { svg: picPairs, alt: q('Hai cặp điểm đối xứng qua trục Oy', 'Two pairs of points, mirror images in the y-axis') } },
          { id: 'r-pb-3', front: q('Dấu của hệ số a quyết định vị trí đồ thị ra sao?', 'How does the sign of a determine the graph position?'), back: q('a > 0: đồ thị nằm trên Ox (O thấp nhất). a < 0: nằm dưới Ox (O cao nhất).', 'a > 0: above Ox (O lowest). a < 0: below Ox (O highest).'), figure: { svg: picDown, alt: q('Parabol a âm nằm dưới, parabol a dương vẽ nét đứt nằm trên', 'The parabola with negative a lies below, the one with positive a, dashed, lies above') } },
          { id: 'r-pb-4', front: q('Độ lớn |a| ảnh hưởng thế nào đến độ rộng của parabol?', 'How does |a| affect the width of a parabola?'), back: q('|a| càng lớn thì hai nhánh parabol càng hẹp và dốc; |a| càng nhỏ thì càng mở rộng.', 'Larger |a| makes branches narrower and steeper; smaller |a| makes them wider.'), figure: { svg: picWidth, alt: q('Hai parabol, một hẹp một rộng', 'Two parabolas, one narrow and one wide') } },
          { id: 'r-pb-5', front: q('Lỗi sai thường gặp khi vẽ đồ thị y = ax² bằng tay?', 'Common mistake when sketching y = ax² by hand?'), back: q('Nối 5 điểm bằng thước thẳng thành đường gấp khúc; phải vẽ đường cong trơn.', 'Connecting 5 points with straight segments; always draw a smooth curve.'), figure: { svg: picBroken, alt: q('Đường gấp khúc nét đứt và đường cong trơn qua cùng năm điểm', 'A dashed broken line and a smooth curve through the same five points') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

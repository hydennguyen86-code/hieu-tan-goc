/* Lesson: m6-shapes — Hình phẳng trong thực tiễn (Toán 6 KNTT · Chương IV Bài 18–20). */
/* Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 6 (một số hình phẳng trong thực tiễn; chu vi và diện tích). */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e';
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function poly(p, fill, line, cls, dash) {
    return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + p.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function dash(d, color) { return '<path d="' + d + '" fill="none" stroke="' + (color || RED) + '" stroke-width="2.5" stroke-dasharray="7 5"/>'; }

  /* The wooden frame, 26 units for 1 m: sides 6 m and 4 m; tilted, it is 3 m high and moves √(4² − 3²) m sideways. */
  function frame(p) {
    return poly(p, '#fef3c7', '#92400e', 'frame') + p.map(function (q) { return '<circle cx="' + r1(q[0]) + '" cy="' + q[1] + '" r="5" fill="#475569"/>'; }).join('');
  }
  var dx = 26 * Math.sqrt(4 * 4 - 3 * 3);
  var picHook = card(frame([[76, 122], [232, 122], [232, 18], [76, 18]]) + same(64, 78, '4 m', INK, 23, 'end') + same(154, 152, '6 m') +
    lab(318, 50, 'Chu vi?', 'Perimeter?', BLUE) + lab(318, 106, 'Diện tích?', 'Area?', GREEN) + S.arrow(322, 146, 322, 192, '#64748b') +
    frame([[76, 254], [232, 254], [232 + dx, 176], [76 + dx, 176]]) + same(92, 210, '4 m', INK, 23, 'end') + same(154, 284, '6 m') +
    dash('M' + r1(76 + dx) + ',176 V254') + same(r1(76 + dx) + 12, 222, '3 m', RED, 23, 'start'), 300);

  /* Regular shapes: equal sides (one tick on each) and equal angles (an arc in each corner). */
  function regular(cx, cy, n, R, turn, name) {
    var p = [], out = '', i;
    for (i = 0; i < n; i++) { var a = turn + 2 * Math.PI * i / n; p.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    out = poly(p, '#dbeafe', '#1d4ed8', 'regular');
    p.forEach(function (q, k) {
      var z = p[(k + 1) % n], y = p[(k + n - 1) % n], mx = (q[0] + z[0]) / 2, my = (q[1] + z[1]) / 2, l = Math.hypot(z[0] - q[0], z[1] - q[1]);
      var nx = -(z[1] - q[1]) / l, ny = (z[0] - q[0]) / l, s1 = [(z[0] - q[0]) / l * 12, (z[1] - q[1]) / l * 12], s2 = [(y[0] - q[0]) / l * 12, (y[1] - q[1]) / l * 12];
      out += '<path d="M' + r1(mx - 6 * nx) + ',' + r1(my - 6 * ny) + ' L' + r1(mx + 6 * nx) + ',' + r1(my + 6 * ny) + '" stroke="#b91c1c" stroke-width="3"/>' +
        '<path d="M' + r1(q[0] + s1[0]) + ',' + r1(q[1] + s1[1]) + ' Q' + r1(q[0] + 1.3 * (s1[0] + s2[0]) / Math.max(1, Math.hypot(s1[0] + s2[0], s1[1] + s2[1]) / 12)) + ',' + r1(q[1] + 1.3 * (s1[1] + s2[1]) / Math.max(1, Math.hypot(s1[0] + s2[0], s1[1] + s2[1]) / 12)) + ' ' + r1(q[0] + s2[0]) + ',' + r1(q[1] + s2[1]) + '" fill="none" stroke="#166534" stroke-width="2.5"/>';
    });
    return out + same(cx, 158, name, GREEN);
  }
  var picRegular = card(regular(66, 84, 3, 56, -Math.PI / 2, '60°') + regular(192, 71, 4, 56, Math.PI / 4, '90°') + regular(326, 71, 6, 53, 0, '120°'), 176);

  /* Rectangle 8 by 4 filled with unit squares of 32 units. */
  var grid = '';
  for (var j = 0; j < 4; j++) for (var i = 0; i < 8; i++) grid += '<rect class="unit" x="' + (84 + 32 * i) + '" y="' + (16 + 32 * j) + '" width="32" height="32" fill="' + (j ? '#dbeafe' : '#fde68a') + '" stroke="#1d4ed8" stroke-width="1.5"/>';
  var picGrid = card(grid + same(212, 174, 'a') + same(62, 88, 'b') + same(200, 210, 'S = a · b', BLUE), 228);

  /* Parallelogram: the triangle on the left is moved a units to the right. */
  var picPara = card(poly([[70, 96], [220, 96], [270, 24], [120, 24]], '#dbeafe', '#1d4ed8', 'para') + poly([[70, 96], [120, 96], [120, 24]], '#fdba74', '#c2410c', 'cut') +
    same(145, 126, 'a') + same(136, 68, 'h', RED) + S.arrow(310, 60, 310, 150, '#64748b') +
    poly([[70, 222], [120, 222], [120, 150]], 'none', '#94a3b8', '', true) + poly([[120, 222], [220, 222], [270, 150], [120, 150]], '#dbeafe', '#1d4ed8') + poly([[220, 222], [270, 222], [270, 150]], '#fdba74', '#c2410c', 'moved') +
    same(195, 252, 'a') + same(136, 194, 'h', RED) + same(200, 290, 'S = a · h', BLUE), 308);

  /* Rhombus with diagonals 220 and 130 inside its rectangle. */
  var picRhombus = card('<rect class="box" x="70" y="20" width="220" height="130" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>' + poly([[70, 85], [180, 20], [290, 85], [180, 150]], '#dbeafe', '#1d4ed8', 'rhombus') +
    '<path d="M70,85 H290 M180,20 V150" stroke="#1d4ed8" stroke-width="2.5"/>' + same(180, 182, 'd₁', BLUE) + same(318, 93, 'd₂', RED) + same(200, 220, 'S = d₁ · d₂ : 2', BLUE), 238);

  /* Two equal trapezoids (bases 80 and 150, height 80) make a parallelogram. */
  var picTrapezoid = card(poly([[50, 100], [200, 100], [165, 20], [85, 20]], '#dbeafe', '#1d4ed8', 'trap') + poly([[200, 100], [280, 100], [315, 20], [165, 20]], '#fed7aa', '#c2410c', 'trap') +
    dash('M85,20 V100') + same(101, 68, 'h', RED) + same(125, 130, 'b', BLUE) + same(240, 130, 'a', AMBER) + same(200, 170, 'S = (a + b) · h : 2', BLUE), 188);

  /* Parallelogram with sides 100 and 70 rolled out into one line. */
  function run(x, w, s, color) { return '<path class="side" d="M' + x + ',160 H' + (x + w) + '" stroke="' + color + '" stroke-width="7"/><path d="M' + (x + w) + ',150 V170" stroke="#0f172a" stroke-width="2.5"/>' + same(x + w / 2, 194, s, color); }
  var picAround = card('<path d="M120,100 H220 M162,44 H262" stroke="#1d4ed8" stroke-width="7"/><path d="M120,100 L162,44 M220,100 L262,44" stroke="#b91c1c" stroke-width="7"/>' +
    same(170, 130, 'a', '#1d4ed8') + same(262, 88, 'b', RED) + '<path d="M30,150 V170" stroke="#0f172a" stroke-width="2.5"/>' + run(30, 100, 'a', '#1d4ed8') + run(130, 70, 'b', '#b91c1c') + run(200, 100, 'a', '#1d4ed8') + run(300, 70, 'b', '#b91c1c') +
    same(200, 236, 'C = 2 · (a + b)', INK), 254);

  /* p1: rhombus tile with diagonals 12 cm and 4 cm, 24 units for 1 cm. */
  var picP1 = card(poly([[16, 70], [160, 22], [304, 70], [160, 118]], '#dbeafe', '#1d4ed8', 'tile') + dash('M16,70 H304 M160,22 V118', '#475569') +
    '<path d="M16,132 V148 M304,132 V148 M16,140 H304 M314,22 H330 M314,118 H330 M322,22 V118" stroke="#0f172a" stroke-width="2.5" fill="none"/>' + same(160, 172, '12 cm') + same(364, 78, '4 cm'), 190);

  /* p3: two pairs of sticks tied at both middles. */
  function sticks(cx, w, v) {
    return '<path class="stick" d="M' + (cx - w) + ',90 H' + (cx + w) + '" stroke="#a16207" stroke-width="9" stroke-linecap="round"/><path class="stick" d="M' + cx + ',' + (90 - v) + ' V' + (90 + v) + '" stroke="#ca8a04" stroke-width="9" stroke-linecap="round"/><circle cx="' + cx + '" cy="90" r="9" fill="#475569"/>';
  }
  var picP3 = card(sticks(106, 78, 40) + sticks(300, 66, 66), 180);

  /* p6: corridor 8 m by 3 m, 40 units for 1 m; one tile is 20 units wide. */
  var picConnect = card('<rect class="floor" x="62" y="20" width="320" height="120" fill="#fef3c7" stroke="#92400e" stroke-width="3"/><rect class="tile" x="62" y="120" width="20" height="20" fill="#fb923c" stroke="#92400e" stroke-width="2"/>' +
    same(94, 130, '50 cm', '#92400e', 23, 'start') + same(222, 170, '8 m') + same(28.5, 88, '3 m', INK, 23), 188);

  /* Summary: four shapes with their area. */
  function row(k, shape, s) { return '<rect x="12" y="' + (10 + 66 * k) + '" width="376" height="58" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + poly(shape.map(function (q) { return [q[0], q[1] + 66 * k]; }), '#dbeafe', '#1d4ed8') + same(244, 47 + 66 * k, s); }
  var picSummary = card(row(0, [[30, 54], [94, 54], [94, 24], [30, 24]], 'S = a · b') + row(1, [[26, 54], [80, 54], [98, 24], [44, 24]], 'S = a · h') + row(2, [[26, 39], [62, 20], [98, 39], [62, 58]], 'S = d₁ · d₂ : 2') + row(3, [[26, 54], [98, 54], [82, 24], [42, 24]], 'S = (a + b) · h : 2'), 276);

  root.KL.registerLesson({
    id: 'm6-shapes',
    version: 2,
    minutes: 35,
    summary: { vi: 'Đẩy nghiêng một khung gỗ, chu vi và diện tích có cùng thay đổi không? Con cắt, ghép và lát ô vuông để tự tìm công thức.', en: 'Push a wooden frame over: do its perimeter and area both change? Cut, move and tile with squares to find the formulas yourself.' },
    terms: [
      { vi: 'tam giác đều, hình vuông, lục giác đều', en: 'equilateral triangle, square, regular hexagon' },
      { vi: 'hình bình hành', en: 'parallelogram' },
      { vi: 'hình thoi', en: 'rhombus' },
      { vi: 'hình thang cân', en: 'isosceles trapezoid' },
      { vi: 'chu vi và diện tích', en: 'perimeter and area' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Chu vi và diện tích tứ giác', en: 'Perimeter and area of quadrilaterals' }, url: 'https://www.youtube.com/watch?v=BqbSUW8Yj8o' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Tam giác đều, hình vuông, lục giác đều', en: 'Equilateral triangles, squares, hexagons' }, url: 'https://www.youtube.com/watch?v=il49HXOz-1A' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng chu vi, diện tích', en: 'Lesson on perimeter and area' }, url: 'https://www.youtube.com/watch?v=XrtKLBBIuXY' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Area of parallelogram rhombus and trapezoid visual proof', en: 'Area of parallelogram rhombus and trapezoid visual proof' },
        url: 'https://www.youtube.com/results?search_query=area+of+parallelogram+rhombus+trapezoid+visual+proof'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Perimeter vs area real world tiling problems', en: 'Perimeter vs area real world tiling problems' },
        url: 'https://www.youtube.com/results?search_query=perimeter+vs+area+tiling+floor+word+problems'
      }
    ],
    steps: {
      hook: {
        scenario: { vi: 'Một khung gỗ hình chữ nhật có hai cạnh 6 m và 4 m, bốn góc bắt bản lề. Con đẩy khung nghiêng thành hình bình hành, chiều cao còn 3 m.', en: 'A rectangular wooden frame has sides 6 m and 4 m, with hinges at the corners. You push it over into a parallelogram that is only 3 m high.' },
        prompt: { vi: 'Lúc này chu vi và diện tích của khung là bao nhiêu?', en: 'What are the perimeter and the area of the frame now?' },
        figure: {
          svg: picHook,
          alt: { vi: 'Khung chữ nhật 6 m và 4 m; bên dưới là khung đó bị đẩy nghiêng, chiều cao 3 m.', en: 'A 6 m by 4 m frame; below it, the same frame pushed over, 3 m high.' }
        },
        options: [
          { text: { vi: 'Chu vi 20 m, diện tích 24 m²', en: 'Perimeter 20 m, area 24 m²' } },
          { text: { vi: 'Chu vi 20 m, diện tích 18 m²', en: 'Perimeter 20 m, area 18 m²' } },
          { text: { vi: 'Chu vi 18 m, diện tích 18 m²', en: 'Perimeter 18 m, area 18 m²' } }
        ],
        answer: 1,
        reveal: { vi: 'Bốn thanh gỗ không dài ra, không ngắn đi, nên chu vi vẫn là 2 · (6 + 4) = 20 m. Diện tích thì nhỏ đi: lúc đầu là 6 · 4, giờ chỉ còn 6 · 3 = 18 m². Vì sao nhân với 3 mà không nhân với 4? Con thử ở trò tiếp theo.', en: 'The four bars keep their lengths, so the perimeter is still 2 · (6 + 4) = 20 m. The area shrinks: it was 6 · 4, now it is only 6 · 3 = 18 m². Why times 3 and not times 4? Try the next game.' }
      },

      explore: {
        intro: { vi: '**Hình chữ nhật** và **Hình bình hành:** kéo hình, gõ diện tích rồi mới kiểm tra. **Cắt ghép:** đoán trước rồi mới cắt. Mỗi hình chỉ tính lần kiểm tra đầu tiên.', en: '**Rectangle** and **Parallelogram:** drag the shape, type its area, then check. **Cut and move:** guess, then cut. Only the first check of each one counts.' },
        widget: 'm6-shapes/tiling-lab',
        tasks: [
          { id: 'resize-rect', text: { vi: 'Gõ đúng diện tích ngay lần đầu ở 2 hình chữ nhật khác nhau.', en: 'Type the right area the first time for 2 different rectangles.' }, auto: true },
          { id: 'switch-para', text: { vi: 'Mở Hình bình hành, kéo cho hình nghiêng. Gõ đúng diện tích ngay lần đầu ở 2 hình khác nhau.', en: 'Open Parallelogram and tilt the shape. Type the right area the first time for 2 different ones.' }, auto: true },
          { id: 'cut-move', text: { vi: 'Mở Cắt ghép. Đoán đúng cả 3 câu về diện tích, hai cạnh và chu vi.', en: 'Open Cut and move. Guess all 3 questions right: area, sides and perimeter.' }, auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Tam giác đều, hình vuông, lục giác đều: trong mỗi hình, các cạnh bằng nhau và các góc bằng nhau.', en: 'Equilateral triangle, square, regular hexagon: in each one all sides are equal and all angles are equal.' },
                svg: picRegular, alt: { vi: 'Ba hình đều; mỗi góc là 60°, 90°, 120°.', en: 'Three regular shapes with angles of 60°, 90° and 120°.' } },
              { text: { vi: 'Mỗi hàng 8 ô, 4 hàng là 32 ô. Hình chữ nhật cạnh a, b có S = a · b.', en: 'Rows of 8 squares, 4 rows, make 32 squares. A rectangle with sides a and b has S = a · b.' },
                svg: picGrid, alt: { vi: 'Hình chữ nhật chia thành 4 hàng, mỗi hàng 8 ô vuông.', en: 'A rectangle divided into 4 rows of 8 squares.' } },
              { text: { vi: 'Dời mẩu tam giác sang bên kia: hình chữ nhật cạnh đáy a, chiều cao h, nên S = a · h.', en: 'Move the triangle to the other side: a rectangle with base a and height h, so S = a · h.' },
                svg: picPara, alt: { vi: 'Hình bình hành được cắt một tam giác rồi ghép thành hình chữ nhật, cạnh a và h.', en: 'A parallelogram loses a triangle on one side and becomes a rectangle with sides a and h.' } },
              { text: { vi: 'Hình thoi chiếm nửa hình chữ nhật bao quanh. Hai đường chéo d₁, d₂: S = d₁ · d₂ : 2.', en: 'A rhombus fills half of the rectangle around it. With diagonals d₁ and d₂, S = d₁ · d₂ : 2.' },
                svg: picRhombus, alt: { vi: 'Hình thoi nằm trong hình chữ nhật có hai cạnh bằng hai đường chéo.', en: 'A rhombus inside a rectangle whose sides equal the two diagonals.' } },
              { text: { vi: 'Hai hình thang ghép thành hình bình hành có đáy a + b. Một hình: S = (a + b) · h : 2.', en: 'Two trapezoids make a parallelogram with base a + b. One is S = (a + b) · h : 2.' },
                svg: picTrapezoid, alt: { vi: 'Hai hình thang cân bằng nhau, một hình lật ngược, ghép thành hình bình hành.', en: 'Two equal isosceles trapezoids, one upside down, joined into a parallelogram.' } },
              { text: { vi: 'Chu vi là tổng các cạnh. Hình bình hành: C = 2 · (a + b). Hình thoi: C = 4 · a.', en: 'The perimeter adds the sides. Parallelogram: C = 2 · (a + b). Rhombus: C = 4 · a.' },
                svg: picAround, alt: { vi: 'Bốn cạnh a, b, a, b của hình bình hành được trải thành một đoạn thẳng.', en: 'The four sides a, b, a, b of a parallelogram laid out in one line.' } }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: 'Đổi đơn vị diện tích dễ nhầm: 1 m = 100 cm, nhưng 1 m² là ô vuông có 100 hàng, mỗi hàng 100 ô nhỏ. Vậy 1 m² = 10 000 cm², không phải 100 cm².', en: 'Area units are easy to mix up: 1 m = 100 cm, but 1 m² is a square with 100 rows of 100 small squares. So 1 m² = 10 000 cm², not 100 cm².' }
          },
          {
            type: 'check',
            question:
              {
                id: 'm6sh-c1', type: 'mcq', kind: 'explain',
                prompt: { vi: 'Một hình bình hành có cạnh đáy 10 cm, cạnh bên 6 cm. Chiều cao ứng với cạnh đáy đó là 5 cm. Diện tích là bao nhiêu?', en: 'A parallelogram has a 10 cm base and a 6 cm slanted side. The height to that base is 5 cm. What is its area?' },
                explain: { vi: 'Cắt ghép thành hình chữ nhật có hai cạnh 10 cm và 5 cm: S = 10 · 5 = 50 cm². Cạnh bên 6 cm chỉ dùng để tính chu vi.', en: 'Cut and move to get a rectangle with sides 10 cm and 5 cm: S = 10 · 5 = 50 cm². The 6 cm side is only needed for the perimeter.' },
                options: [
                  { text: { vi: '50 cm²', en: '50 cm²' }, correct: true,
                    feedback: { vi: 'Đúng. Con đã chọn đúng chiều cao ứng với cạnh đáy.', en: 'Right. You picked the height that goes with the base.' } },
                  { text: { vi: '60 cm²', en: '60 cm²' },
                    feedback: { vi: 'Kéo hình nghiêng thêm thì cạnh bên vẫn 6 cm. Diện tích có giữ nguyên không?', en: 'Tilt it more and the slanted side is still 6 cm. Does the area stay the same?' } },
                  { text: { vi: '32 cm²', en: '32 cm²' },
                    feedback: { vi: 'Con vừa cộng các cạnh. Câu hỏi là phần mặt phẳng bên trong hình.', en: 'You added the sides. The question is about the surface inside.' } }
                ]
              }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Bốn hình và công thức diện tích: hình chữ nhật, hình bình hành, hình thoi, hình thang.', en: 'Four shapes with their area formulas: rectangle, parallelogram, rhombus, trapezoid.' }
        },
        keyPoints: [
          { text: { vi: 'Hình đều: các cạnh bằng nhau, các góc bằng nhau.', en: 'Regular shapes: equal sides and equal angles.' },
            svg: picRegular, alt: { vi: 'Ba hình đều', en: 'Three regular shapes' } },
          { text: { vi: 'Diện tích hình bình hành: cạnh đáy nhân chiều cao, không nhân cạnh bên.', en: 'Parallelogram area: base times height, not the slanted side.' },
            svg: picPara, alt: { vi: 'Cắt ghép thành hình chữ nhật', en: 'Cut and moved into a rectangle' } },
          { text: { vi: 'Diện tích hình thoi: nửa tích hai đường chéo.', en: 'Rhombus area: half the product of the diagonals.' },
            svg: picRhombus, alt: { vi: 'Nửa hình chữ nhật bao quanh', en: 'Half of the rectangle around it' } },
          { text: { vi: 'Diện tích hình thang: tổng hai đáy nhân chiều cao rồi chia 2.', en: 'Trapezoid area: sum of the bases times the height, divided by 2.' },
            svg: picTrapezoid, alt: { vi: 'Hai hình thang ghép lại', en: 'Two trapezoids joined' } },
          { text: { vi: 'Chu vi: cộng độ dài các cạnh bao quanh hình.', en: 'Perimeter: add the lengths of the sides around the shape.' },
            svg: picAround, alt: { vi: 'Các cạnh trải thành một đoạn thẳng', en: 'The sides laid out in one line' } }
        ],
        links: [
          { lesson: 'm6-symmetry', note: { vi: 'Hình vuông, hình thoi, lục giác đều và hình thang cân đều có trục đối xứng.', en: 'Squares, rhombuses, regular hexagons and isosceles trapezoids all have lines of symmetry.' } },
          { lesson: 'm5-area-units', note: { vi: 'Bài toán lát nền luôn cần đổi đơn vị diện tích: 1 m² = 10 000 cm².', en: 'Tiling problems always need area units: 1 m² = 10 000 cm².' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6sh-p1', type: 'mcq', kind: 'compute',
            figure: { svg: picP1, alt: { vi: 'Viên gạch hình thoi, hai đường chéo nét đứt dài 12 cm và 4 cm.', en: 'A rhombus tile; its dashed diagonals are 12 cm and 4 cm long.' } },
            prompt: { vi: 'Một viên gạch trang trí hình thoi có hai đường chéo 12 cm và 4 cm. Diện tích viên gạch là bao nhiêu?', en: 'A rhombus-shaped tile has diagonals of 12 cm and 4 cm. What is its area?' },
            explain: { vi: 'Hình chữ nhật bao quanh có hai cạnh 12 cm và 4 cm. Hình thoi chiếm đúng một nửa, tức là lấy 12 · 4 rồi chia 2, được 24 cm².', en: 'The rectangle around it has sides 12 cm and 4 cm. The rhombus fills exactly half of it: take 12 · 4 and divide by 2 to get 24 cm².' },
            options: [
              { text: { vi: '16 cm²', en: '16 cm²' },
                feedback: { vi: 'Con vừa cộng hai độ dài. Cộng độ dài thì có ra diện tích không?', en: 'You added two lengths. Does adding lengths give an area?' } },
              { text: { vi: '24 cm²', en: '24 cm²' }, correct: true,
                feedback: { vi: 'Đúng. Hình thoi nhỏ hơn hình chữ nhật bao quanh nó.', en: 'Right. The rhombus is smaller than the rectangle around it.' } },
              { text: { vi: '48 cm²', en: '48 cm²' },
                feedback: { vi: 'Con thử vẽ hình chữ nhật bao quanh viên gạch. Viên gạch có phủ kín nó không?', en: 'Draw the rectangle around the tile. Does the tile cover all of it?' } }
            ]
          },
          {
            id: 'm6sh-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam tính diện tích hình thang có hai đáy 6 cm, 10 cm và chiều cao 4 cm: (6 + 10) · 4 = 64 cm². Nam sai ở đâu?', en: 'Nam finds the area of a trapezoid with bases 6 cm and 10 cm and height 4 cm: (6 + 10) · 4 = 64 cm². Where is the mistake?' },
            explain: { vi: 'Hình chữ nhật 10 cm và 4 cm chứa trọn hình thang mà chỉ có 40 cm², nên 64 cm² là quá lớn. Đó là diện tích của hai hình thang ghép lại; một hình là 64 : 2 = 32 cm².', en: 'A 10 cm by 4 cm rectangle holds the whole trapezoid and is only 40 cm², so 64 cm² is too big. That is two trapezoids joined; one is 64 : 2 = 32 cm².' },
            options: [
              { text: { vi: 'Phải nhân hai đáy với nhau chứ không cộng', en: 'The bases should be multiplied, not added' },
                feedback: { vi: 'Con thử ghép hai hình thang giống nhau: cạnh dưới dài bằng tổng hay tích hai đáy?', en: 'Join two equal trapezoids: is the bottom side the sum or the product of the bases?' } },
              { text: { vi: '64 cm² là diện tích của hai hình thang như thế', en: '64 cm² is the area of two such trapezoids' }, correct: true,
                feedback: { vi: 'Đúng. Một hình thang không thể lớn hơn hình chữ nhật chứa nó.', en: 'Right. A trapezoid cannot be larger than a rectangle that holds it.' } },
              { text: { vi: 'Phải nhân với cạnh bên chứ không nhân chiều cao', en: 'It should use the slanted side, not the height' },
                feedback: { vi: 'Con nhớ lại lúc kéo nghiêng hình bình hành: diện tích đổi theo cạnh bên hay chiều cao?', en: 'Remember tilting the parallelogram: did the area follow the slanted side or the height?' } }
            ]
          },
          {
            id: 'm6sh-p3', type: 'mcq', kind: 'explain',
            figure: { svg: picP3, alt: { vi: 'Hai cặp thanh tre buộc chữ thập ở điểm giữa: một cặp dài ngắn khác nhau, một cặp dài bằng nhau.', en: 'Two pairs of sticks tied in a cross at their middles: one pair of different lengths, one pair equal.' } },
            prompt: { vi: 'Buộc hai thanh tre vuông góc với nhau, ở đúng điểm giữa của mỗi thanh. Hai thanh có thể dài bằng nhau hoặc khác nhau. Căng dây qua bốn đầu thanh thì được hình gì?', en: 'Tie two bamboo sticks at right angles, each at its exact middle. They may have equal or different lengths. A string around the four ends makes which shape?' },
            explain: { vi: 'Hai thanh là hai đường chéo, vuông góc và cắt nhau tại điểm giữa nên bốn cạnh bằng nhau: hình thoi. Nếu hai thanh dài bằng nhau thì được hình vuông.', en: 'The sticks are diagonals, at right angles and crossing in the middle, so the four sides are equal: a rhombus. If the sticks are equally long, it is a square.' },
            options: [
              { text: { vi: 'Hình chữ nhật hoặc hình bình hành', en: 'A rectangle or a parallelogram' },
                feedback: { vi: 'Con nối bốn đầu thanh ở hình bên trái rồi so độ dài bốn cạnh.', en: 'Join the four ends in the left picture and compare the four sides.' } },
              { text: { vi: 'Hình thoi hoặc hình vuông', en: 'A rhombus or a square' }, correct: true,
                feedback: { vi: 'Đúng. Bốn đầu thanh cho bốn cạnh dài bằng nhau.', en: 'Right. The four ends give four equal sides.' } },
              { text: { vi: 'Hình thang cân hoặc hình chữ nhật', en: 'An isosceles trapezoid or a rectangle' },
                feedback: { vi: 'Con nối bốn đầu thanh ở hình bên phải. Góc nào của hình là góc vuông, cạnh nào dài hơn?', en: 'Join the four ends in the right picture. Which corners are right angles, and is any side longer?' } }
            ]
          },
          {
            id: 'm6sh-p4', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một tấm ảnh hình chữ nhật được phóng to: chiều dài và chiều rộng đều gấp đôi. Viền quanh ảnh (chu vi) và giấy in (diện tích) thay đổi thế nào?', en: 'A rectangular photo is enlarged: its length and width both double. How do the border (perimeter) and the paper (area) change?' },
            explain: { vi: 'Mỗi cạnh gấp đôi nên tổng các cạnh gấp 2. Tấm ảnh mới xếp vừa 2 hàng, mỗi hàng 2 ảnh cũ, nên diện tích gấp 2 · 2 = 4.', en: 'Every side doubles, so their sum doubles. The new photo holds 2 rows of 2 old photos, so the area is 2 · 2 = 4 times.' },
            options: [
              { text: { vi: 'Chu vi gấp 2 lần, diện tích gấp 2 lần', en: 'Perimeter 2 times, area 2 times' },
                feedback: { vi: 'Con thử vẽ ảnh 3 ô nhân 2 ô rồi vẽ ảnh phóng to. Đếm lại số ô.', en: 'Draw a photo of 3 by 2 squares, then the enlarged one. Count the squares.' } },
              { text: { vi: 'Chu vi gấp 2 lần, diện tích gấp 4 lần', en: 'Perimeter 2 times, area 4 times' }, correct: true,
                feedback: { vi: 'Đúng. Chu vi và diện tích không tăng như nhau.', en: 'Right. Perimeter and area do not grow alike.' } },
              { text: { vi: 'Chu vi gấp 4 lần, diện tích gấp 4 lần', en: 'Perimeter 4 times, area 4 times' },
                feedback: { vi: 'Con thử cộng bốn cạnh của tấm ảnh trước và sau khi phóng to.', en: 'Add up the four sides before and after the enlargement.' } }
            ]
          },
          {
            id: 'm6sh-p5', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Mảnh vườn hình thang cân có hai đáy 7 m và 13 m, mỗi cạnh bên 5 m, chiều cao 4 m. Chu vi và diện tích là bao nhiêu?', en: 'A garden is an isosceles trapezoid with bases 7 m and 13 m, legs of 5 m each and height 4 m. What are its perimeter and area?' },
            explain: { vi: 'Chu vi: 7 + 13 + 5 + 5 = 30 m. Diện tích: (7 + 13) · 4 : 2 = 40 m².', en: 'Perimeter: 7 + 13 + 5 + 5 = 30 m. Area: (7 + 13) · 4 : 2 = 40 m².' },
            options: [
              { text: { vi: 'Chu vi 30 m, diện tích 40 m²', en: 'Perimeter 30 m, area 40 m²' }, correct: true,
                feedback: { vi: 'Đúng. Cạnh bên dùng cho chu vi, chiều cao dùng cho diện tích.', en: 'Right. The legs are for the perimeter, the height is for the area.' } },
              { text: { vi: 'Chu vi 25 m, diện tích 40 m²', en: 'Perimeter 25 m, area 40 m²' },
                feedback: { vi: 'Con đi một vòng quanh vườn rồi đếm xem qua mấy cạnh.', en: 'Walk once around the garden and count the sides you pass.' } },
              { text: { vi: 'Chu vi 30 m, diện tích 50 m²', en: 'Perimeter 30 m, area 50 m²' },
                feedback: { vi: 'Chu vi ổn rồi. Con xem lại số đo nào vuông góc với hai đáy.', en: 'The perimeter is fine. Check which measure is at right angles to the bases.' } }
            ]
          },
          {
            id: 'm6sh-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: { vi: 'Hành lang 8 m và 3 m vẽ đúng tỉ lệ, góc dưới bên trái có một viên gạch cạnh 50 cm.', en: 'A corridor 8 m by 3 m drawn to scale, with one 50 cm tile in the bottom left corner.' } },
            prompt: { vi: 'Lát kín hành lang hình chữ nhật dài 8 m, rộng 3 m bằng gạch vuông cạnh 50 cm (coi mạch vữa không đáng kể). Cần bao nhiêu viên?', en: 'Cover a rectangular corridor 8 m long and 3 m wide with 50 cm square tiles (ignore the gaps). How many tiles are needed?' },
            explain: { vi: '8 m = 800 cm, mỗi hàng 800 : 50 = 16 viên. 3 m = 300 cm, có 300 : 50 = 6 hàng. Cần 16 · 6 = 96 viên.', en: '8 m = 800 cm, so a row has 800 : 50 = 16 tiles. 3 m = 300 cm, so there are 300 : 50 = 6 rows. That is 16 · 6 = 96 tiles.' },
            options: [
              { text: { vi: '96 viên', en: '96 tiles' }, correct: true,
                feedback: { vi: 'Đúng. Con đã đổi về cùng đơn vị đo.', en: 'Right. You used the same unit for everything.' } },
              { text: { vi: '48 viên', en: '48 tiles' },
                feedback: { vi: 'Con vẽ một ô vuông cạnh 1 m rồi xếp gạch 50 cm vào: được mấy viên?', en: 'Draw a square of side 1 m and fit 50 cm tiles in it: how many?' } },
              { text: { vi: '24 viên', en: '24 tiles' },
                feedback: { vi: 'Con đếm số mét vuông rồi. Một viên gạch có rộng đúng 1 m² không?', en: 'You counted square metres. Is one tile really 1 m²?' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Con dùng chu vi và diện tích để rào vườn, làm lót cốc và lát hiên nhà.', en: 'Use perimeter and area to fence a garden, make a coaster and tile a porch.' },
        questions: [
          {
            id: 'm6sh-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bác Tư rào quanh khu vườn hình chữ nhật dài 15 m, rộng 10 m, chừa một lối cổng rộng 2 m không rào. Hàng rào dài bao nhiêu?', en: 'Uncle Tu fences a rectangular garden 15 m long and 10 m wide, leaving a 2 m gateway open. How long is the fence?' },
            explain: { vi: 'Đi một vòng quanh vườn: 2 · (15 + 10) = 50 m. Bớt lối cổng: 50 − 2 = 48 m.', en: 'Once around the garden: 2 · (15 + 10) = 50 m. Take off the gateway: 50 − 2 = 48 m.' },
            options: [
              { text: { vi: '48 m', en: '48 m' }, correct: true,
                feedback: { vi: 'Đúng. Chỗ cổng không cần rào.', en: 'Right. The gateway needs no fence.' } },
              { text: { vi: '50 m', en: '50 m' },
                feedback: { vi: 'Con đọc lại đề: có đoạn nào không phải rào?', en: 'Read the question again: is there a part with no fence?' } },
              { text: { vi: '148 m', en: '148 m' },
                feedback: { vi: 'Hàng rào chạy theo mép vườn hay phủ kín mặt vườn?', en: 'Does a fence run along the edge or cover the whole garden?' } }
            ]
          },
          {
            id: 'm6sh-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ghép 6 miếng gỗ hình tam giác đều cạnh 4 cm thành một lót cốc hình lục giác đều. Muốn dán ruy băng quanh mép lót cốc thì cần bao nhiêu xăng-ti-mét?', en: 'Join 6 equilateral triangles of side 4 cm into a regular hexagon coaster. How many centimetres of ribbon go around its edge?' },
            explain: { vi: 'Mỗi miếng chỉ có một cạnh nằm ở mép ngoài, nên mép gồm 6 cạnh dài 4 cm: 6 · 4 = 24 cm.', en: 'Each piece has only one side on the outer edge, so the edge is 6 sides of 4 cm: 6 · 4 = 24 cm.' },
            options: [
              { text: { vi: '24 cm', en: '24 cm' }, correct: true,
                feedback: { vi: 'Đúng. Các cạnh ghép vào nhau nằm bên trong, không cần ruy băng.', en: 'Right. The joined sides are inside and need no ribbon.' } },
              { text: { vi: '72 cm', en: '72 cm' },
                feedback: { vi: 'Con vẽ hình ra: những cạnh đã dán vào nhau có nằm ở mép không?', en: 'Draw it: are the sides glued together on the edge?' } },
              { text: { vi: '16 cm', en: '16 cm' },
                feedback: { vi: 'Con vẽ lót cốc rồi đếm số cạnh ở mép ngoài.', en: 'Draw the coaster and count the sides on its outer edge.' } }
            ]
          },
          {
            id: 'm6sh-a3', type: 'open', kind: 'real-world',
            prompt: { vi: 'Hiên nhà hình bình hành có cạnh đáy 5 m, cạnh bên 2,5 m, chiều cao 2 m. Lát kín bằng gạch vuông cạnh 20 cm, mẩu cắt thừa được ghép dùng lại. Cần bao nhiêu viên? Con giải thích từng bước.', en: 'A porch is a parallelogram with a 5 m base, a 2.5 m slanted side and a height of 2 m. It is covered with 20 cm square tiles, and cut pieces are reused. How many tiles are needed? Explain each step.' },
            explain: { vi: 'Diện tích hiên: 5 · 2 = 10 m² = 100 000 cm². Một viên gạch: 20 · 20 = 400 cm². Số viên: 100 000 : 400 = 250.', en: 'Porch area: 5 · 2 = 10 m² = 100 000 cm². One tile: 20 · 20 = 400 cm². Tiles: 100 000 : 400 = 250.' },
            model: { vi: 'Diện tích hình bình hành là cạnh đáy nhân chiều cao: 5 · 2 = 10 m²; không dùng cạnh bên 2,5 m. Đổi đơn vị: 10 m² = 100 000 cm². Một viên gạch có diện tích 20 · 20 = 400 cm². Mẩu cắt được dùng lại nên chỉ cần chia: 100 000 : 400 = 250 viên.', en: 'The area is base times height: 5 · 2 = 10 m²; the 2.5 m side is not used. Change units: 10 m² = 100 000 cm². One tile is 20 · 20 = 400 cm². Cut pieces are reused, so divide: 100 000 : 400 = 250 tiles.' },
            points: [
              { vi: 'Lấy cạnh đáy nhân chiều cao, không dùng cạnh bên.', en: 'Multiplies the base by the height and leaves out the slanted side.' },
              { vi: 'Đổi về cùng một đơn vị diện tích trước khi chia.', en: 'Uses one unit of area before dividing.' },
              { vi: 'Tìm được 250 viên gạch.', en: 'Finds 250 tiles.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'm6sh-r1', front: { vi: 'Mỗi góc của tam giác đều, hình vuông, lục giác đều bằng bao nhiêu độ?', en: 'How big is each angle of an equilateral triangle, a square and a regular hexagon?' },
            back: { vi: 'Tam giác đều 60°, hình vuông 90°, lục giác đều 120°.', en: 'Equilateral triangle 60°, square 90°, regular hexagon 120°.' } },
          { id: 'm6sh-r2', front: { vi: 'Tính chu vi và diện tích hình bình hành thế nào?', en: 'How do you find the perimeter and area of a parallelogram?' },
            back: { vi: 'C = 2 · (a + b), với a, b là hai cạnh. S = a · h, với h là chiều cao ứng với cạnh a.', en: 'C = 2 · (a + b), where a and b are the sides. S = a · h, where h is the height to side a.' } },
          { id: 'm6sh-r3', front: { vi: 'Tính chu vi và diện tích hình thoi thế nào?', en: 'How do you find the perimeter and area of a rhombus?' },
            back: { vi: 'C = 4 · a, với a là cạnh. S = d₁ · d₂ : 2, với d₁, d₂ là hai đường chéo.', en: 'C = 4 · a, where a is the side. S = d₁ · d₂ : 2, where d₁ and d₂ are the diagonals.' } },
          { id: 'm6sh-r4', front: { vi: 'Tính diện tích hình thang thế nào?', en: 'How do you find the area of a trapezoid?' },
            back: { vi: 'S = (a + b) · h : 2, với a, b là hai đáy và h là chiều cao.', en: 'S = (a + b) · h : 2, where a and b are the bases and h is the height.' } },
          { id: 'm6sh-r5', front: { vi: 'Hai đường chéo của hình thoi và của hình thang cân có gì đặc biệt?', en: 'What is special about the diagonals of a rhombus and of an isosceles trapezoid?' },
            back: { vi: 'Hình thoi: hai đường chéo vuông góc với nhau. Hình thang cân: hai đường chéo bằng nhau.', en: 'Rhombus: the diagonals are at right angles. Isosceles trapezoid: the diagonals are equal.' } },
          { id: 'm6sh-r6', front: { vi: '1 m² bằng bao nhiêu xăng-ti-mét vuông, vì sao?', en: 'How many square centimetres is 1 m², and why?' },
            back: { vi: '1 m = 100 cm nên 1 m² = 100 · 100 = 10 000 cm².', en: '1 m = 100 cm, so 1 m² = 100 · 100 = 10 000 cm².' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

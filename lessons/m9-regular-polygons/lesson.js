/* m9-regular-polygons — Đa giác đều và phép quay
 * (Toán 9 tập hai, Chương IX Bài 30, Kết nối tri thức; trang 84–92).
 * All examples, diagrams and exercises are self-written (not copied from SGK). Sizes of paper, tables and frames are made up.
 * Angles in the pictures are degrees clockwise from 12 o'clock; every polygon is drawn from computed coordinates.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, on = S.onCircle;
  var INK = '#0f172a', GREY = '#475569', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#166534', RED = '#b91c1c';

  /** Text in both languages; short formulas stay on one line. */
  function tie(s) { return s.replace(/ ([·−:=]) (?=[\dn(])/g, '\u00a0$1\u00a0').replace(/(\d) (cm)(?![A-Za-zÀ-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function raw(vi, en) { return { vi: vi, en: en }; }   // review cards: unchanged since version 1
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r2(x), r2(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function line(d, color, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function dot(x, y, fill, r) { return '<circle class="dot" cx="' + x + '" cy="' + y + '" r="' + (r || 4.5) + '" fill="' + (fill || INK) + '"/>'; }
  function ring(x, y, r, color, dash) { return '<circle class="ring" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + (color || '#94a3b8') + '" stroke-width="2"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function shape(cls, p, fill, color, w) { return '<polygon class="' + cls + '" points="' + p.map(function (a) { return r2(a.x) + ',' + r2(a.y); }).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>'; }
  /** Corners of a regular n-gon, clockwise; the first one at start degrees. */
  function corners(cx, cy, r, n, start) { var p = []; for (var i = 0; i < n; i++) p.push(on(cx, cy, r, (start || 0) + i * 360 / n)); return p; }
  function letters(cx, cy, r, s, start, fill) { return s.split('').map(function (c, i) { var p = on(cx, cy, r, (start || 0) + i * 360 / s.length); return same(p.x, p.y + 8, c, fill); }).join(''); }
  function arcD(cx, cy, r, a, b) { var p = on(cx, cy, r, a), e = on(cx, cy, r, b); return 'M' + p.x + ',' + p.y + ' A' + r + ',' + r + ' 0 ' + (Math.abs(b - a) > 180 ? 1 : 0) + ' ' + (b > a ? 1 : 0) + ' ' + e.x + ',' + e.y; }
  /** Curved arrow from a to b degrees: clockwise when b > a. The head follows the curve. */
  function turn(cls, cx, cy, r, a, b, color, w) {
    var e = on(cx, cy, r, b), s = b > a ? 1 : -1, t = (b - s * 6 + s * 90 - 90) * Math.PI / 180, h = function (k) { return r2(e.x - 13 * Math.cos(t + k)) + ',' + r2(e.y - 13 * Math.sin(t + k)); };
    return '<path class="' + cls + '" d="' + arcD(cx, cy, r, a, b) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 4) + '"/>' + line('M' + h(0.5) + ' L' + e.x + ',' + e.y + ' L' + h(-0.5), color, w || 4);
  }
  /** k short marks across the middle of each side: equal marks mean equal sides. */
  function ticks(p, k, color, only) {
    var d = '';
    p.forEach(function (a, i) {
      if (only && only.indexOf(i) < 0) return;
      var b = p[(i + 1) % p.length], L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
      for (var j = 0; j < k; j++) { var o = (j - (k - 1) / 2) * 7, x = (a.x + b.x) / 2 + o * ux, y = (a.y + b.y) / 2 + o * uy; d += 'M' + r2(x - 7 * uy) + ',' + r2(y + 7 * ux) + ' L' + r2(x + 7 * uy) + ',' + r2(y - 7 * ux) + ' '; }
    });
    return line(d.trim(), color);
  }
  /** Small angle mark at a, between the directions to b and c (radius r). */
  function mark(cls, a, b, c, r, color) {
    var f = function (p) { var L = Math.hypot(p.x - a.x, p.y - a.y); return { x: r2(a.x + r * (p.x - a.x) / L), y: r2(a.y + r * (p.y - a.y) / L) }; }, s = f(b), e = f(c);
    var sweep = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0 ? 1 : 0;
    return '<path class="' + cls + '" d="M' + s.x + ',' + s.y + ' A' + r + ',' + r + ' 0 0 ' + sweep + ' ' + e.x + ',' + e.y + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>';
  }
  function marksAll(p, r, color) { return p.map(function (a, i) { return mark('angle', a, p[(i + 1) % p.length], p[(i + p.length - 1) % p.length], r, color); }).join(''); }
  function spokes(cx, cy, p, color) { return p.map(function (a) { return line('M' + cx + ',' + cy + ' L' + a.x + ',' + a.y, color, 2); }).join(''); }

  /* 1. Hook: a hexagonal nut in an open spanner, a wall on the right. The nut has a corner at the top, so its flats touch the jaws. */
  var picHook = card('<rect class="wall" x="296" y="14" width="16" height="208" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
    '<path d="M94,196 H111 V144 L150,120 L189,144 V196 H206 V134 L168,102 V22 H132 V102 L94,134 Z" fill="#e2e8f0" stroke="' + GREY + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    shape('nut', corners(150, 172, 44, 6, 0), '#fde68a', '#92400e') + '<circle cx="150" cy="172" r="20" fill="#f8fafc" stroke="#92400e" stroke-width="2.5"/>' +
    turn('way', 150, 172, 132, 14, 44, BLUE) + same(206, 100, '?', BLUE) + lab(320, 120, 'tường', 'wall', GREY, 'start'), 236);

  /* 2. Why, part one: what regular means, the center, the angles, the honeycomb. */
  var P1 = corners(98, 112, 80, 5, 0);
  var picRegular = card(shape('main', P1, '#dbeafe', BLUE) + ticks(P1, 1, RED) + marksAll(P1, 18, GREEN) + lab(192, 92, 'cạnh bằng nhau', 'equal sides', RED, 'start') + lab(192, 146, 'góc bằng nhau', 'equal angles', GREEN, 'start'), 208);
  var RH = [{ x: 100, y: 34 }, { x: 186.6, y: 84 }, { x: 100, y: 134 }, { x: 13.4, y: 84 }], RC = [{ x: 236, y: 44 }, { x: 366, y: 44 }, { x: 366, y: 124 }, { x: 236, y: 124 }];
  var picCounter = card(shape('rhombus', RH, '#ffedd5', ORANGE) + ticks(RH, 1, RED) + same(74, 92, '60°') + same(100, 164, '120°') +
    shape('rect', RC, '#ffedd5', ORANGE) + ticks(RC, 1, RED, [0, 2]) + ticks(RC, 2, RED, [1, 3]) + line('M236,58 H250 V44 M352,44 V58 H366 M366,110 H352 V124 M250,124 V110 H236', GREEN) + same(301, 92, '90°') +
    lab(100, 200, 'không đều', 'not regular', RED) + lab(301, 200, 'không đều', 'not regular', RED), 232);
  var P3 = corners(110, 112, 84, 5, 0);
  var picCenter = card(ring(110, 112, 84) + shape('main', P3, '#dbeafe', BLUE) + spokes(110, 112, P3, GREY) + '<path class="central" d="' + arcD(110, 112, 26, 0, 72) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>' + dot(110, 112) + same(110, 156, 'O') +
    lab(304, 62, 'góc ở tâm', 'central angle', RED) + same(304, 118, '360° : 5', RED) + same(304, 156, '= 72°', RED), 224);
  var P4 = corners(108, 120, 78, 5, 0), O4 = { x: 108, y: 120 };
  var picHalf = card(shape('main', P4, '#f1f5f9', '#64748b') + shape('left', [P4[4], P4[0], O4], '#bbf7d0', GREEN) + shape('right', [P4[0], P4[1], O4], '#fed7aa', ORANGE) +
    mark('half', P4[0], P4[4], O4, 24, RED) + mark('half', P4[0], O4, P4[1], 24, RED) + mark('half', P4[1], P4[0], O4, 24, RED) + dot(108, 120) + same(108, 152, 'O') + letters(108, 120, 98, 'ABCDE') +
    lab(300, 82, 'góc A', 'angle A', RED) + same(300, 152, '180° − 360°/n', RED), 236);
  var P5 = corners(110, 120, 84, 5, 0);
  var picFan = card(shape('tri', [P5[0], P5[1], P5[2]], '#fed7aa', INK) + shape('tri', [P5[0], P5[2], P5[3]], '#bfdbfe', INK) + shape('tri', [P5[0], P5[3], P5[4]], '#bbf7d0', INK) + same(110, 146, '2') + same(156, 124, '1') + same(64, 124, '3') +
    same(304, 98, '3 · 180° : 5', RED) + same(304, 142, '= 108°', RED), 218);
  /* Three cells round one point P: centers r from P, 120° apart. */
  function comb(px, py, r) { return [0, 120, 240].map(function (a) { var c = on(px, py, r, a); return shape('cell', corners(c.x, c.y, r, 6, 0), '#fef3c7', '#b45309'); }).join('') + dot(px, py, BLUE, 6); }
  var picComb = card(comb(116, 126, 54) + [0, 120, 240].map(function (a) { var c = on(116, 126, 54, a); return same(c.x, c.y + 8, '120°'); }).join('') + same(306, 98, '3 · 120°', RED) + same(306, 142, '= 360°', RED), 226);

  /* 3. Why, part two: what a rotation is, and which ones keep the polygon. */
  var M7 = on(108, 122, 80, 15), N7 = on(108, 122, 80, 85);
  var picTurn = card(ring(108, 122, 80, null, true) + line('M' + M7.x + ',' + M7.y + ' L108,122 L' + N7.x + ',' + N7.y, INK) + turn('way', 108, 122, 80, 15, 82, ORANGE, 5) + dot(M7.x, M7.y, BLUE, 6) + dot(N7.x, N7.y, BLUE, 6) + dot(108, 122) +
    same(94, 146, 'O') + same(136, 32, 'M', BLUE) + same(208, 122, 'M′', BLUE, 'start') + same(318, 56, 'O', INK) + same(318, 100, '70°', ORANGE) + turn('way2', 318, 182, 40, -60, 60, ORANGE, 5), 224);
  var picKeep = card(ring(108, 122, 78, null, true) + shape('main', corners(108, 122, 78, 3, 0), '#dbeafe', BLUE) + turn('way', 108, 122, 78, 10, 108, ORANGE, 5) + turn('way', 108, 122, 78, 130, 228, ORANGE, 5) + turn('way', 108, 122, 78, 250, 348, ORANGE, 5) + dot(108, 122) + same(108, 150, 'O') + letters(108, 122, 98, 'ABC') +
    same(234, 80, '120°: A → B', ORANGE, 'start') + same(234, 128, '240°: A → C', ORANGE, 'start') + same(234, 176, '360°: A → A', ORANGE, 'start'), 220);

  /* 4. Summary. */
  var Q1 = corners(48, 46, 32, 5, 0), Q2 = corners(48, 126, 32, 5, 0), Q3 = corners(48, 206, 32, 5, 0);
  var picMap = card(shape('main', Q1, '#dbeafe', BLUE) + ticks(Q1, 1, RED) + marksAll(Q1, 9, GREEN) + lab(100, 50, 'cạnh, góc bằng nhau', 'equal sides, angles', INK, 'start') +
    shape('main', Q2, '#dbeafe', BLUE) + mark('angle', Q2[0], Q2[1], Q2[4], 16, RED) + same(100, 134, '(n − 2) · 180°/n', RED, 'start') +
    shape('main', Q3, '#dbeafe', BLUE) + spokes(48, 206, Q3.slice(0, 2), GREY) + '<path class="central" d="' + arcD(48, 206, 15, 0, 72) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>' + same(100, 214, 'k · 360°/n', ORANGE, 'start'), 252);

  /* 5. Question pictures. */
  var picLogo = card(shape('hex', corners(200, 112, 92, 6, 0), '#bfdbfe', BLUE) + shape('square', corners(200, 112, 62, 4, 45), '#fde68a', '#92400e') + dot(200, 112) + same(200, 144, 'O'), 224);
  var picOct = card(shape('main', corners(200, 124, 84, 8, 0), '#dbeafe', BLUE) + dot(200, 124) + same(200, 156, 'O') + letters(200, 124, 104, 'ABCDEFGH'), 248);
  /* p5: 20 units for 1 cm: square 9 cm, legs 3 cm. */
  var X = 40, Y = 22, C5 = [[60, 0], [120, 0], [180, 60], [180, 120], [120, 180], [60, 180], [0, 120], [0, 60]].map(function (p) { return { x: X + p[0], y: Y + p[1] }; });
  var picCut = card(shape('square', corners(X + 90, Y + 90, 90 * Math.SQRT2, 4, 45), '#fee2e2', '#94a3b8', 2) + shape('oct', C5, '#dbeafe', BLUE) + lab(312, 66, 'cạnh 9 cm', '9 cm side') + lab(312, 134, 'cắt 3 cm', 'cut 3 cm', RED), 224);
  /* p6: the card is pinned at corner A. */
  var picPin = card(shape('main', [{ x: 80, y: 60 }, { x: 200, y: 60 }, { x: 200, y: 180 }, { x: 80, y: 180 }], '#dbeafe', BLUE) + dot(140, 120, GREY) + same(140, 152, 'O', GREY) + dot(80, 60, RED, 9) +
    same(56, 54, 'A', RED) + same(222, 54, 'B') + same(222, 204, 'C') + same(56, 204, 'D') + turn('way', 80, 60, 40, 100, 165, ORANGE) + lab(316, 104, 'ghim ở A', 'pin at A', RED) + same(316, 164, '90°', ORANGE), 226);
  var picTiles = card(shape('tile', corners(80, 82, 58, 8, 22.5), '#e2e8f0', GREY) + shape('tile', corners(206, 82, 58, 8, 22.5), '#e2e8f0', GREY) + '<circle cx="326" cy="82" r="46" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + same(326, 90, '?', RED), 164);
  /* a2: nine dishes, clockwise, dish 2 next to the child. */
  var dishes = ''; for (var i = 0; i < 9; i++) { var d = on(200, 138, 88, i * 40 + 140); dishes += '<circle class="dish" cx="' + d.x + '" cy="' + d.y + '" r="22" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' + same(d.x, d.y + 8, String(i + 1)); }
  var picTable = card('<circle cx="200" cy="138" r="122" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + dishes + dot(200, 138) + '<circle class="child" cx="200" cy="290" r="18" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' + lab(232, 290, 'An', 'An', RED, 'start'), 324);
  var picFrame = card(shape('outer', corners(120, 112, 96, 20, 9), '#fde68a', '#92400e') + shape('inner', corners(120, 112, 76, 20, 9), '#e0f2fe', '#92400e', 2) + same(306, 92, '10 cm') + line('M210,84 H252', GREY, 2), 224);
  /* Apply: a nut, a honeycomb cell, a stop sign. */
  var picThings = card(shape('nut', corners(72, 78, 48, 6, 30), '#e2e8f0', GREY) + '<circle cx="72" cy="78" r="24" fill="#f8fafc" stroke="' + GREY + '" stroke-width="2.5"/>' + shape('cell', corners(200, 78, 48, 6, 0), '#fef3c7', '#b45309') + shape('sign', corners(328, 78, 52, 8, 22.5), '#dc2626', '#7f1d1d') + same(328, 86, 'STOP', '#ffffff') +
    lab(72, 160, 'đai ốc', 'nut') + lab(200, 160, 'ô tổ ong', 'honeycomb') + lab(328, 160, 'biển báo', 'road sign'), 194);

  KL.registerLesson({
    id: 'm9-regular-polygons',
    version: 2,
    minutes: 30,
    summary: q('Con kiểm tra một hình có phải đa giác đều không, tính góc của nó và tìm mọi phép quay đưa hình về khít chỗ cũ.',
      'You check whether a shape is a regular polygon, work out its angles, and find every rotation that puts it back exactly in place.'),

    terms: [
      { vi: 'đa giác đều', en: 'regular polygon', note: q('đa giác lồi có các cạnh bằng nhau và các góc bằng nhau', 'a convex polygon with equal sides and equal angles') },
      { vi: 'tâm của đa giác đều', en: 'center of a regular polygon', note: q('tâm O của đường tròn đi qua mọi đỉnh của đa giác', 'the center O of the circle through all its vertices') },
      { vi: 'phép quay', en: 'rotation', note: q('muốn nói rõ một phép quay, con cần tâm quay, chiều quay (thuận hay ngược chiều kim đồng hồ) và góc quay', 'to describe a rotation you need its center, its direction (clockwise or counterclockwise) and its angle') },
      { vi: 'phép quay giữ nguyên hình', en: 'rotation that keeps a shape', note: q('quay xong, hình nằm khít đúng chỗ cũ', 'after the turn, the shape lies exactly where it was') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đa giác đều', en: 'Regular polygons' }, url: 'https://www.youtube.com/watch?v=ofUkrEGmLrQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phép quay giữ nguyên đa giác đều', en: 'Rotations of regular polygons' }, url: 'https://www.youtube.com/watch?v=WMDrax0IG-o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phép quay', en: 'Rotations' }, url: 'https://www.youtube.com/watch?v=TZ1rZxpmVGE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Rotational symmetry of regular polygons (tiếng Anh)', 'Rotational symmetry of regular polygons (English)'), url: search('rotational symmetry of regular polygons geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Interior angle formula of regular polygons (tiếng Anh)', 'Interior angle formula of regular polygons (English)'), url: search('interior angle formula regular polygon examples') }
    ],

    steps: {
      hook: {
        scenario: q('Con siết một đai ốc sáu cạnh đều bằng cờ lê. Cán sắp vướng tường, con phải nhấc cờ lê ra rồi lắp lại đúng hướng lúc đầu.',
          'You tighten a regular six-sided nut with a spanner. The handle is about to hit the wall, so you must lift it off and put it back in its first direction.'),
        figure: { svg: picHook, alt: q('Cờ lê kẹp đai ốc sáu cạnh, cán hướng lên trên, bên phải là bức tường.', 'A spanner grips a six-sided nut, its handle pointing up, with a wall on the right.') },
        prompt: q('Trước khi nhấc ra, con phải siết ít nhất bao nhiêu độ thì cờ lê mới lắp lại vừa?', 'At least how many degrees must you turn before the spanner fits again that way?'),
        options: [{ text: q('30°', '30°') }, { text: q('60°', '60°') }, { text: q('120°', '120°') }],
        answer: 1,
        reveal: q('60°. Sáu đỉnh của đai ốc cách đều nhau quanh tâm, nên cứ quay 360° : 6 = 60° là đai ốc lại nằm khít như cũ. Quay 120° cũng khít, nhưng chưa phải góc nhỏ nhất.',
          '60°. The six corners are evenly spaced around the center, so every 360° : 6 = 60° the nut looks the same again. 120° works too, but it is not the smallest turn.')
      },

      explore: {
        intro: q('Hình nào cũng ghi tên các đỉnh theo chiều kim đồng hồ, và quay quanh tâm O. Trò “A tới đâu?”: con đoán chỗ A dừng. Trò “Quay mấy độ?”: con đoán góc quay. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'Every picture names its vertices clockwise and turns about the center O. In “Where does A go?” you guess where A stops. In “How many degrees?” you guess the angle. Only the first guess of each picture counts.'),
        widget: 'm9-regular-polygons/rotate-pentagon',
        tasks: [
          { id: 'hit-144', auto: true, text: q('Mở trò “A tới đâu?”. Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open “Where does A go?”. Guess right the first time on 4 different pictures.') },
          { id: 'flip-dir', auto: true, text: q('Mở trò “Quay mấy độ?”. Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open “How many degrees?”. Guess right the first time on 4 different pictures.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đa giác đều và góc của nó', 'Regular polygons and their angles'),
            items: [
              { svg: picRegular, alt: q('Ngũ giác đều, mỗi cạnh một vạch đỏ, mỗi góc một cung xanh.', 'A regular pentagon with one red mark on each side and a green arc in each angle.'),
                text: q('Đa giác đều là đa giác lồi có các cạnh bằng nhau và các góc bằng nhau. Phải đủ cả hai điều.', 'A regular polygon is convex, with equal sides and equal angles. It needs both.') },
              { svg: picCounter, alt: q('Hình thoi có góc 60° và 120°. Hình chữ nhật có hai cạnh dài, hai cạnh ngắn.', 'A rhombus with angles of 60° and 120°. A rectangle with two long and two short sides.'),
                text: q('Hình thoi này chỉ có cạnh bằng nhau. Hình chữ nhật này chỉ có góc bằng nhau. Cả hai đều thiếu một điều.', 'This rhombus has only equal sides. This rectangle has only equal angles. Each one lacks something.') },
              { svg: picCenter, alt: q('Ngũ giác đều nằm trong đường tròn tâm O, nối O với năm đỉnh.', 'A regular pentagon in a circle with center O, and O joined to the five vertices.'),
                text: q('Các đỉnh của đa giác đều cùng nằm trên một đường tròn tâm O. Có n đỉnh thì mỗi góc ở tâm là 360°/n.', 'All vertices of a regular polygon lie on one circle with center O. With n vertices, each central angle is 360°/n.') },
              { svg: picHalf, alt: q('Hai tam giác cân OEA và OAB có hai góc đáy ghép lại thành góc A của ngũ giác.', 'Isosceles triangles OEA and OAB: two base angles together make angle A of the pentagon.'),
                text: q('Tam giác OAB cân. Hai góc đáy của nó cộng lại bằng một góc của đa giác, nên góc ấy là 180° − 360°/n.', 'Triangle OAB is isosceles. Its two base angles add up to one angle of the polygon, so that angle is 180° − 360°/n.') },
              { svg: picFan, alt: q('Từ một đỉnh kẻ hai đường chéo, ngũ giác chia thành ba tam giác.', 'Two diagonals from one vertex cut the pentagon into three triangles.'),
                text: q('Cách khác là chia thành n − 2 tam giác. Tổng các góc là (n − 2) · 180°, chia đều cho n góc.', 'Another way: cut it into n − 2 triangles. The angles add up to (n − 2) · 180°, shared equally by n angles.') },
              { svg: picComb, alt: q('Ba ô tổ ong lục giác đều chụm vào một điểm.', 'Three regular hexagon cells of a honeycomb meet at one point.'),
                text: q('Lục giác đều có góc 120°. Ba ô tổ ong chụm lại vừa đủ 360°, nên không còn khe hở.', 'A regular hexagon has angles of 120°. Three honeycomb cells make exactly 360°, so no gap is left.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Càng nhiều cạnh thì mỗi góc càng nhỏ.” Ngược lại mới đúng. Góc ở tâm nhỏ đi, còn góc của đa giác đều lớn lên: 60°, 90°, 108°, 120°…', '“More sides, smaller angles.” It is the other way round. The central angle shrinks, while the angle of the regular polygon grows: 60°, 90°, 108°, 120°…') },
          {
            type: 'check',
            question: {
              id: 'm9rp-w1', type: 'mcq', kind: 'compute',
              prompt: q('Một mặt bàn hình đa giác đều 12 cạnh. Mỗi góc của mặt bàn bằng bao nhiêu độ?', 'A table top is a regular polygon with 12 sides. How many degrees is each of its angles?'),
              options: [
                { text: q('150°', '150°'), correct: true, feedback: q('Góc ở tâm là 30°, phần còn lại của 180° là góc của đa giác.', 'The central angle is 30°, and the rest of 180° is the angle of the polygon.') },
                { text: q('30°', '30°'), feedback: q('Con tìm được góc ở tâm. Góc của mặt bàn là góc tù, con nhìn lại tam giác OAB.', 'You found the central angle. The table angle is obtuse; look at triangle OAB again.') },
                { text: q('165°', '165°'), feedback: q('Con đã nhân 180° với 11. Từ một đỉnh chia ra được bao nhiêu tam giác?', 'You multiplied 180° by 11. How many triangles can you cut from one vertex?') },
                { text: q('180°', '180°'), feedback: q('Góc 180° thì hai cạnh nằm trên một đường thẳng, không còn là góc của đa giác.', 'With 180° the two sides form one straight line, so there is no corner.') }
              ],
              explain: q('Góc ở tâm là 360° : 12 = 30°, nên mỗi góc là 180° − 30° = 150°. Cách kia cũng ra vậy: 10 · 180° : 12 = 150°.', 'The central angle is 360° : 12 = 30°, so each angle is 180° − 30° = 150°. The other way agrees: 10 · 180° : 12 = 150°.')
            }
          },
          {
            type: 'chain',
            title: q('Những phép quay giữ nguyên đa giác đều', 'Rotations that keep a regular polygon'),
            items: [
              { svg: picTurn, alt: q('Điểm M đi theo đường tròn tâm O, thuận chiều kim đồng hồ 70°, tới M′.', 'Point M moves along the circle with center O, 70° clockwise, to M′.'),
                text: q('Một phép quay cần ba điều: tâm O, chiều quay và góc quay. M chạy trên đường tròn tâm O nên OM′ = OM.', 'A rotation needs three things: a center O, a direction and an angle. M stays on the circle about O, so OM′ = OM.') },
              { svg: picKeep, alt: q('Tam giác đều ABC, các đỉnh theo chiều kim đồng hồ, có mũi tên cong thuận chiều từ đỉnh này sang đỉnh kia.', 'Equilateral triangle ABC with vertices named clockwise and curved clockwise arrows from vertex to vertex.'),
                text: q('Quay 360°/n quanh O, mỗi đỉnh sang đúng đỉnh kế bên. Vậy quay k · 360°/n thì đa giác đều vẫn khít chỗ cũ.', 'Turn 360°/n about O and each vertex lands on the next one. So a turn of k · 360°/n keeps the regular polygon in place.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Đổi chiều quay thì hình hết khít.” Vẫn khít. Quay ngược chiều 120° đưa tam giác đều tới đúng chỗ như quay thuận chiều 240°.', '“Change the direction and it no longer fits.” It still fits. A 120° counterclockwise turn puts the triangle where a 240° clockwise turn does.') },
          {
            type: 'check',
            question: {
              id: 'm9rp-w2', type: 'mcq', kind: 'find-error',
              prompt: q('Huy nói: “Phép quay thuận chiều 90° quanh tâm giữ nguyên đa giác đều 10 cạnh, vì 90 chia hết cho 10.” Huy sai ở đâu?', 'Huy says: “A 90° clockwise turn about the center keeps a regular polygon with 10 sides, because 90 is divisible by 10.” What is wrong?'),
              options: [
                { text: q('Phải xem 90° có là bội của góc ở tâm không', 'He should ask if 90° is a multiple of the central angle'), correct: true, feedback: q('Góc ở tâm là 36°, mà 90 không chia hết cho 36.', 'The central angle is 36°, and 90 is not divisible by 36.') },
                { text: q('Phải quay ngược chiều kim đồng hồ thì hình mới khít', 'He should turn counterclockwise to make the shape fit'), feedback: q('Con thử quay 90° ngược chiều xem: các đỉnh vẫn rơi vào giữa hai đỉnh cũ.', 'Try 90° the other way: the vertices still land between the old ones.') },
                { text: q('Đa giác đều 10 cạnh chỉ khít lại khi quay đủ 360°', 'A regular polygon with 10 sides fits only after a full 360°'), feedback: q('Khi một đỉnh tới đỉnh kế bên thì hình đã khít rồi. Lúc đó đã quay đủ một vòng chưa?', 'The shape already fits when a vertex reaches the next one. Is that a full turn?') }
              ],
              explain: q('Góc ở tâm là 360° : 10 = 36°. Chỉ các bội 36°, 72°, 108°… mới giữ nguyên hình, còn 90° : 36° = 2,5 nên không được.', 'The central angle is 360° : 10 = 36°. Only its multiples 36°, 72°, 108°… keep the shape; 90° : 36° = 2.5, so 90° does not.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Ba ý chính: các cạnh, các góc bằng nhau; số đo mỗi góc; các góc quay giữ nguyên hình.', 'Three main ideas: equal sides and angles; the size of each angle; the turns that keep the shape.') },
        keyPoints: [
          { svg: picCounter, alt: q('Hình thoi và hình chữ nhật, mỗi hình thiếu một điều kiện.', 'A rhombus and a rectangle, each lacking one condition.'), text: q('Đa giác đều cần cả cạnh bằng nhau lẫn góc bằng nhau.', 'A regular polygon needs equal sides and equal angles.') },
          { svg: picHalf, alt: q('Hai góc đáy của hai tam giác cân ghép thành góc A.', 'Base angles of two isosceles triangles make angle A.'), text: q('Mỗi góc của đa giác đều là 180° − 360°/n.', 'Each angle of a regular polygon is 180° − 360°/n.') },
          { svg: picKeep, alt: q('Tam giác đều quay quanh O, đỉnh này tới đỉnh kia.', 'An equilateral triangle turning about O, vertex to vertex.'), text: q('Quay quanh tâm O một bội của 360°/n thì hình khít chỗ cũ.', 'About O, multiples of 360°/n keep the shape in place.') }
        ],
        links: [
          { lesson: 'm9-circum-incircle', note: q('Tam giác đều có đường tròn ngoại tiếp và nội tiếp chung tâm. Đa giác đều nào cũng vậy.', 'In an equilateral triangle the circumcircle and the incircle share one center. The same is true for every regular polygon.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9rp-p1', type: 'mcq', kind: 'compute',
            prompt: q('Phép quay thuận chiều 100° quanh tâm giữ nguyên đa giác đều nào sau đây?', 'Which of these regular polygons is kept in place by a 100° clockwise turn about its center?'),
            options: [
              { text: q('Đa giác đều 18 cạnh', 'The one with 18 sides'), correct: true, feedback: q('Góc ở tâm là 20°, và 100° là 5 lần góc ấy.', 'The central angle is 20°, and 100° is 5 times that.') },
              { text: q('Đa giác đều 10 cạnh', 'The one with 10 sides'), feedback: q('100 chia hết cho số cạnh thì chưa nói lên điều gì. Con tìm góc ở tâm trước.', 'That 100 is divisible by the number of sides tells you nothing. Find the central angle first.') },
              { text: q('Đa giác đều 9 cạnh', 'The one with 9 sides'), feedback: q('Góc ở tâm là 40°. Quay 100° là được 2 bước rưỡi.', 'The central angle is 40°. A 100° turn is two and a half steps.') },
              { text: q('Đa giác đều 12 cạnh', 'The one with 12 sides'), feedback: q('Góc ở tâm là 30°. Các bội gần nhất là 90° và 120°.', 'The central angle is 30°. The nearest multiples are 90° and 120°.') }
            ],
            explain: q('Góc ở tâm của bốn hình lần lượt là 20°, 36°, 40° và 30°. Chỉ có 20° mà 100° là bội.', 'The central angles are 20°, 36°, 40° and 30°. Of these, 100° is a multiple of 20° only.')
          },
          {
            id: 'm9rp-p2', type: 'mcq', kind: 'connect',
            figure: { svg: picLogo, alt: q('Phù hiệu gồm một hình vuông nằm trong một lục giác đều, chung tâm O.', 'A badge: a square inside a regular hexagon, with the same center O.') },
            prompt: q('Phù hiệu của lớp gồm một lục giác đều và một hình vuông chung tâm O. Có bao nhiêu phép quay thuận chiều tâm O giữ nguyên cả phù hiệu, tính cả phép quay 360°?', 'A class badge has a regular hexagon and a square with the same center O. How many clockwise rotations about O keep the whole badge, counting the 360° one?'),
            options: [
              { text: q('2 phép quay', '2 rotations'), correct: true, feedback: q('Góc quay phải vừa là bội của 60°, vừa là bội của 90°.', 'The angle must be a multiple of both 60° and 90°.') },
              { text: q('4 phép quay', '4 rotations'), feedback: q('Con đã đếm cho hình vuông. Quay 90° thì lục giác có khít không?', 'You counted for the square. Does the hexagon fit after 90°?') },
              { text: q('6 phép quay', '6 rotations'), feedback: q('Con đã đếm cho lục giác. Quay 60° thì hình vuông có khít không?', 'You counted for the hexagon. Does the square fit after 60°?') },
              { text: q('10 phép quay', '10 rotations'), feedback: q('Con đã cộng số phép quay của hai hình. Một phép quay phải giữ được cả hai hình cùng lúc.', 'You added the two counts. One rotation must keep both shapes at the same time.') }
            ],
            explain: q('Lục giác đều cần bội của 60°, hình vuông cần bội của 90°. Bội chung nhỏ nhất là 180°, nên chỉ có góc 180° và 360°.', 'The hexagon needs multiples of 60°, the square multiples of 90°. The least common multiple is 180°, so only 180° and 360° work.')
          },
          {
            id: 'm9rp-p3', type: 'mcq', kind: 'predict',
            figure: { svg: picOct, alt: q('Bát giác đều ABCDEFGH tâm O, các đỉnh ghi theo chiều kim đồng hồ.', 'Regular octagon ABCDEFGH with center O, vertices named clockwise.') },
            prompt: q('Bát giác đều ABCDEFGH tâm O có các đỉnh xếp theo chiều kim đồng hồ. Một phép quay tâm O đưa A tới D. Phép quay ấy đưa G tới đỉnh nào?', 'Regular octagon ABCDEFGH with center O has its vertices in clockwise order. A rotation about O takes A to D. Where does it take G?'),
            options: [
              { text: q('Tới đỉnh B', 'To vertex B'), correct: true, feedback: q('Mọi đỉnh cùng tiến 3 bước: G → H → A → B.', 'Every vertex moves 3 steps: G → H → A → B.') },
              { text: q('Tới đỉnh A', 'To vertex A'), feedback: q('Con đếm lại số bước từ A tới D, đừng đếm cả đỉnh xuất phát.', 'Count the steps from A to D again, and leave out the starting vertex.') },
              { text: q('Tới đỉnh D', 'To vertex D'), feedback: q('D là chỗ của A rồi. Hai đỉnh khác nhau không thể tới cùng một chỗ.', 'D is taken by A. Two different vertices cannot land on the same place.') },
              { text: q('Chưa biết, vì thiếu chiều quay', 'Unknown: no direction given'), feedback: q('Con thử cả hai chiều: quay thuận 135° và quay ngược 225°. Kết quả có khác nhau không?', 'Try both ways: 135° clockwise and 225° counterclockwise. Are the results different?') }
            ],
            explain: q('A tới D là tiến 3 bước theo chiều kim đồng hồ, tức 135°. Quay ngược chiều 225° cũng cho kết quả ấy. G tiến 3 bước thì tới B.', 'From A to D is 3 steps clockwise, or 135°. Turning 225° counterclockwise gives the same result. G moves 3 steps to B.')
          },
          {
            id: 'm9rp-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Một đa giác đều có mỗi góc bằng 156°. Lan lấy 360° : 156°, không ra số nguyên, nên nói không có đa giác đều nào như vậy. Lan sai ở đâu?', 'Each angle of a regular polygon is 156°. Lan works out 360° : 156°, gets no whole number, and says no such polygon exists. What is wrong?'),
            options: [
              { text: q('Phải chia 360° cho góc ở tâm, không phải cho 156°', 'She should divide 360° by the central angle, not by 156°'), correct: true, feedback: q('Góc ở tâm là 180° − 156° = 24°, và 360 chia hết cho 24.', 'The central angle is 180° − 156° = 24°, and 360 is divisible by 24.') },
              { text: q('Phải chia 180° cho 156°, vì mỗi góc nhỏ hơn 180°', 'She should divide 180° by 156°, as each angle is under 180°'), feedback: q('180 : 156 chưa tới 2, mà đa giác nào cũng có ít nhất 3 cạnh.', '180 : 156 is less than 2, but every polygon has at least 3 sides.') },
              { text: q('Phải lấy 156° nhân đôi rồi mới đem 360° chia cho nó', 'She should double 156° first and then divide 360° by it'), feedback: q('Con thử cách này với hình vuông: 360° : (2 · 90°) = 2, sai số cạnh rồi.', 'Try this on a square: 360° : (2 · 90°) = 2, which is not its number of sides.') },
              { text: q('Lan không sai, vì 156 không phải là ước của 360', 'Nothing is wrong, because 156 is not a factor of 360'), feedback: q('Con thử với ngũ giác đều: 108 cũng không phải ước của 360, mà hình ấy vẫn có.', 'Try the regular pentagon: 108 is not a factor of 360 either, yet that shape exists.') }
            ],
            explain: q('Góc ở tâm là 180° − 156° = 24°. Số cạnh là 360° : 24° = 15, nên có đa giác đều 15 cạnh như vậy.', 'The central angle is 180° − 156° = 24°. The number of sides is 360° : 24° = 15, so a regular polygon with 15 sides fits.')
          },
          {
            id: 'm9rp-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: picCut, alt: q('Tờ giấy vuông cạnh 9 cm bị cắt bốn góc, mỗi góc một tam giác vuông cân cạnh 3 cm, còn lại hình tám cạnh.', 'A square sheet with side 9 cm; a right isosceles triangle with legs of 3 cm is cut from each corner, leaving eight sides.') },
            prompt: q('Tờ giấy hình vuông cạnh 9 cm. Nếu cắt ở mỗi góc một tam giác vuông cân có cạnh góc vuông 3 cm thì phần còn lại có phải bát giác đều không?', 'A square sheet has side 9 cm. If you cut a right isosceles triangle with legs of 3 cm from each corner, is what remains a regular octagon?'),
            options: [
              { text: q('Không, vì tám cạnh không dài bằng nhau', 'No, because the eight sides are not equal'), correct: true, feedback: q('Có cạnh dài 3 cm, có cạnh là cạnh huyền nên dài hơn.', 'Some sides are 3 cm; the others are hypotenuses, so they are longer.') },
              { text: q('Có, vì bốn góc đã được cắt đi như nhau', 'Yes, because all four corners are cut alike'), feedback: q('Cắt như nhau thì bốn vết cắt bằng nhau. Con so vết cắt với phần cạnh giấy còn lại.', 'Cutting alike makes the four cuts equal. Compare a cut with what is left of the paper’s side.') },
              { text: q('Không, vì tám góc không lớn bằng nhau', 'No, because the eight angles are not equal'), feedback: q('Góc nào cũng bằng 180° − 45°. Con kiểm tra điều kiện còn lại.', 'Each angle is 180° − 45°. Check the other condition.') }
            ],
            explain: q('Trên mỗi cạnh giấy còn lại 9 − 3 − 3 = 3 cm. Vết cắt là cạnh huyền, dài 3√2 ≈ 4,2 cm. Các góc bằng nhau nhưng các cạnh khác nhau nên hình không đều.', 'Each side of the paper keeps 9 − 3 − 3 = 3 cm. A cut is a hypotenuse, 3√2 ≈ 4.2 cm long. The angles are equal but the sides differ, so it is not regular.')
          },
          {
            id: 'm9rp-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picPin, alt: q('Tấm bìa hình vuông ABCD tâm O, ghim ở đỉnh A, mũi tên quay thuận chiều 90°.', 'A square card ABCD with center O, pinned at corner A, with a 90° clockwise arrow.') },
            prompt: q('Bình ghim tấm bìa hình vuông ABCD ở đỉnh A rồi quay thuận chiều 90° quanh A. Tấm bìa không nằm khít chỗ cũ. Vì sao?', 'Binh pins a square card ABCD at corner A and turns it 90° clockwise about A. The card does not land where it was. Why?'),
            options: [
              { text: q('Các đỉnh không cách đều A nên có đỉnh ra chỗ trống', 'Not all vertices are equally far from A; some land outside'), correct: true, feedback: q('Chỉ có tâm O mới cách đều cả bốn đỉnh.', 'Only the center O is equally far from all four vertices.') },
              { text: q('Góc 90° không phải là góc quay giữ nguyên hình vuông', 'A 90° turn is never one that keeps a square in its place'), feedback: q('Con thử ghim ở O rồi quay 90°. Lần này tấm bìa thế nào?', 'Try pinning it at O and turning 90°. What happens this time?') },
              { text: q('Quay quanh một đỉnh làm cho tấm bìa bị đổi kích thước', 'Turning about a corner changes the size of the card'), feedback: q('Tấm bìa vẫn là tấm bìa ấy, bốn cạnh dài như cũ. Chỉ có chỗ nằm thay đổi.', 'It is still the same card with the same sides. Only its place changes.') }
            ],
            explain: q('Quay quanh A thì A đứng yên, B tới chỗ cũ của D, còn C và D ra ngoài hình cũ. Muốn mọi đỉnh đổi chỗ cho nhau thì phải quay quanh tâm O.', 'About A, corner A stays, B lands on the old place of D, and C and D land outside the old square. For all vertices to swap places, the turn must be about the center O.')
          }
        ]
      },

      apply: {
        intro: q('Đai ốc, ô tổ ong, biển báo dừng đều có dạng đa giác đều. Con dùng góc để chọn gạch, và dùng góc quay để xoay bàn cho đúng.',
          'Nuts, honeycomb cells and stop signs are shaped like regular polygons. Use angles to choose tiles, and rotations to turn a table the right way.'),
        figure: { svg: picThings, alt: q('Đai ốc sáu cạnh, ô tổ ong sáu cạnh và biển báo dừng tám cạnh.', 'A six-sided nut, a six-sided honeycomb cell and an eight-sided stop sign.') },
        mission: q('Tìm một vật có mặt hình đa giác đều, như đai ốc, viên gạch, hộp bánh. Con đo các cạnh và các góc để kiểm tra. Rồi viền mặt đó lên giấy, xoay vật tới khi khít lại và đo góc đã xoay.',
          'Find an object with a regular polygon face, such as a nut, a tile or a cake box. Measure its sides and angles to check. Then trace it on paper, turn it until it fits again, and measure the turn.'),
        questions: [
          {
            id: 'm9rp-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picTiles, alt: q('Hai viên gạch bát giác đều để rời nhau và một viên chưa biết hình.', 'Two separate regular octagon tiles and one tile of unknown shape.') },
            prompt: q('Bác thợ ghép hai viên gạch bát giác đều và một viên gạch đa giác đều khác chụm vào một điểm, vừa khít, không hở. Bác phải chọn viên thứ ba là loại nào?', 'A tiler fits two regular octagon tiles and one other regular polygon tile around a point, with no gap. Which must the third tile be?'),
            options: [
              { text: q('Gạch vuông', 'A square tile'), correct: true, feedback: q('Hai góc 135° chiếm 270°, còn lại đúng một góc vuông.', 'Two angles of 135° take 270°, which leaves one right angle.') },
              { text: q('Gạch tam giác đều', 'A triangular tile'), feedback: q('Góc 60° thì còn hở. Con tính góc của bát giác đều trước.', 'An angle of 60° leaves a gap. Find the angle of the octagon first.') },
              { text: q('Gạch lục giác đều', 'A hexagonal tile'), feedback: q('Ba lục giác thì khít với nhau, còn ở đây có hai bát giác, góc lớn hơn.', 'Three hexagons fit together, but here two tiles are octagons, with larger angles.') },
              { text: q('Gạch bát giác đều', 'An octagonal tile'), feedback: q('Ba góc của bát giác đều cộng lại đã vượt quá một vòng.', 'Three octagon angles add up to more than a full turn.') }
            ],
            explain: q('Góc của bát giác đều là 180° − 360° : 8 = 135°. Còn lại 360° − 2 · 135° = 90°, là góc của hình vuông.', 'Each octagon angle is 180° − 360° : 8 = 135°. What is left is 360° − 2 · 135° = 90°, the angle of a square.')
          },
          {
            id: 'm9rp-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picTable, alt: q('Bàn xoay có 9 đĩa đánh số thuận chiều kim đồng hồ, An ngồi sát đĩa số 2.', 'A turntable with 9 dishes numbered clockwise; An sits next to dish 2.') },
            prompt: q('Bàn xoay có 9 đĩa cách đều, đánh số thuận chiều kim đồng hồ. An ngồi trước đĩa số 2 và muốn ăn món ở đĩa số 7. Phải xoay bàn thế nào để góc xoay nhỏ nhất?', 'A turntable has 9 evenly spaced dishes, numbered clockwise. An sits in front of dish 2 and wants dish 7. Which is the smallest turn that brings it?'),
            options: [
              { text: q('Thuận chiều 160°', '160° clockwise'), correct: true, feedback: q('Đĩa 7 đi 4 bước, mỗi bước 40°, qua chỗ của 8, 9, 1 rồi tới 2.', 'Dish 7 moves 4 steps of 40°, through the places of 8, 9 and 1, to 2.') },
              { text: q('Ngược chiều 160°', '160° counterclockwise'), feedback: q('Đi ngược chiều 4 bước, đĩa 7 mới tới chỗ của đĩa 3.', 'Four steps this way only bring dish 7 to the place of dish 3.') },
              { text: q('Thuận chiều 200°', '200° clockwise'), feedback: q('Con đếm lại số bước. Quay thế này thì đĩa 7 đi quá, tới chỗ của đĩa 3.', 'Count the steps again. This turn takes dish 7 too far, to the place of dish 3.') },
              { text: q('Ngược chiều 200°', '200° counterclockwise'), feedback: q('Cách này đưa được đĩa 7 tới trước mặt An. Con thử chiều kia xem có gần hơn không.', 'This does bring dish 7 to An. Check whether the other way is shorter.') }
            ],
            explain: q('Hai đĩa cạnh nhau cách 360° : 9 = 40°. Thuận chiều, đĩa 7 cần 4 bước là 160°. Ngược chiều cần 5 bước là 200°.', 'Neighboring dishes are 360° : 9 = 40° apart. Clockwise, dish 7 needs 4 steps, or 160°. Counterclockwise it needs 5 steps, or 200°.')
          },
          {
            id: 'm9rp-a3', type: 'open', kind: 'real-world',
            figure: { svg: picFrame, alt: q('Khung gương hai mươi cạnh, một cạnh ghi 10 cm.', 'A twenty-sided mirror frame with one side marked 10 cm.') },
            prompt: q('Bác Tư đóng khung gương 20 cạnh, cạnh nào cũng dài 10 cm, rồi nói chắc chắn đó là đa giác đều. Con cần kiểm tra thêm gì? Nếu khung đều, xoay quanh tâm những góc nào thì khung khít chỗ cũ?', 'Mr. Tu makes a mirror frame with 20 sides, all 10 cm long, and says it must be regular. What else should you check? If it is regular, which turns about its center keep it in place?'),
            points: [
              q('Nói được cạnh bằng nhau chưa đủ, phải đo cả góc, và nêu phản ví dụ như hình thoi.', 'Say that equal sides are not enough, that the angles must be measured too, and give a counter-example such as a rhombus.'),
              q('Tính được mỗi góc phải bằng 162°.', 'Work out that each angle must be 162°.'),
              q('Nêu đủ các góc quay là bội của 18°, từ 18° đến 360°, theo cả hai chiều.', 'Give all the turns, the multiples of 18° from 18° to 360°, in either direction.')
            ],
            model: q('Các cạnh bằng nhau chưa đủ, giống như hình thoi. Con đo hai mươi góc, mỗi góc phải bằng 180° − 360° : 20 = 162°. Nếu khung đều thì góc quay nhỏ nhất là 360° : 20 = 18°. Khung khít lại khi quay 18°, 36°, 54°… tới 360°, tất cả 20 góc, thuận hay ngược chiều đều được.',
              'Equal sides are not enough; think of a rhombus. Measure the twenty angles: each must be 180° − 360° : 20 = 162°. If the frame is regular, the smallest turn is 360° : 20 = 18°. It fits again after 18°, 36°, 54°… up to 360°, 20 angles in all, clockwise or counterclockwise.'),
            explain: q('Đa giác đều cần đủ hai điều: cạnh bằng nhau và góc bằng nhau. Có đủ rồi thì mọi bội của góc ở tâm đều giữ nguyên hình.', 'A regular polygon needs both equal sides and equal angles. Once it has both, every multiple of the central angle keeps it in place.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-rp-def', front: raw('Đa giác đều phải thỏa mãn mấy điều kiện?', 'What conditions define a regular polygon?'), back: raw('Là đa giác lồi có tất cả các cạnh bằng nhau VÀ tất cả các góc bằng nhau.', 'Convex with all sides equal AND all angles equal.'), figure: { svg: picRegular, alt: raw('Ngũ giác đều.', 'A regular pentagon.') } },
          { id: 'r-rp-angle', front: raw('Công thức tính mỗi góc trong của đa giác đều n cạnh?', 'Formula for each interior angle of a regular n-gon?'), back: raw('(n − 2) · 180° / n (hoặc 180° − 360°/n).', '(n − 2) · 180° / n (or 180° − 360°/n).'), figure: { svg: picHalf, alt: raw('Góc A của ngũ giác đều ghép từ hai góc đáy.', 'Angle A of a regular pentagon made of two base angles.') } },
          { id: 'r-rp-rot', front: raw('Những phép quay nào quanh tâm O giữ nguyên đa giác đều n cạnh?', 'Which rotations about O preserve a regular n-gon?'), back: raw('Các phép quay thuận (hoặc ngược) chiều k · 360° / n với k = 1, 2, ..., n.', 'Clockwise (or counterclockwise) rotations k · 360° / n for k = 1, ..., n.'), figure: { svg: picKeep, alt: raw('Tam giác đều quay quanh O.', 'An equilateral triangle turning about O.') } },
          { id: 'r-rp-counter', front: raw('Vì sao hình thoi và hình chữ nhật nói chung không phải đa giác đều?', 'Why are general rhombuses and rectangles not regular?'), back: raw('Hình thoi không bằng góc; hình chữ nhật không bằng cạnh. Chỉ hình vuông mới đủ cả hai.', 'Rhombuses lack equal angles; rectangles lack equal sides. Only squares have both.'), figure: { svg: picCounter, alt: raw('Hình thoi và hình chữ nhật.', 'A rhombus and a rectangle.') } },
          { id: 'r-rp-tiling', front: raw('Vì sao ba ô tổ ong hình lục giác đều ghép khít nhau tại một đỉnh?', 'Why do three regular honeycomb hexagons meet cleanly at a vertex?'), back: raw('Vì mỗi góc trong lục giác đều là 120°, ba góc ghép lại vừa tròn 3 × 120° = 360°.', 'Each interior angle is 120°, so three together make 3 × 120° = 360°.'), figure: { svg: picComb, alt: raw('Ba ô tổ ong lục giác đều.', 'Three regular honeycomb hexagons.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

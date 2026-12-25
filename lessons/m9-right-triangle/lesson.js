/* m9-right-triangle — Hệ thức giữa cạnh và góc trong tam giác vuông
 * (Toán 9 tập một, Chương IV Bài 12, Kết nối tri thức; trang 74–78).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2: every figure has one scale for both axes (angles are exact); every number was worked out again. No outside data is used:
 * the 105 m depth limit in m9rt-a2 is invented and the prompt says so ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, RAD = Math.PI / 180;
  var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', AMBER = '#92400e', GREEN = '#166534', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(r2(x), r2(y), vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + ' stroke-linecap="round"/>';
  }
  function poly(p, fill, color, cls) { return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + p.map(function (a) { return r2(a[0]) + ',' + r2(a[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arc(x, y, r, a0, a1, color) { return '<path d="' + S.arcPath(r2(x), r2(y), r, a0, a1) + '" fill="none" stroke="' + (color || AMBER) + '" stroke-width="3"/>'; }
  /** Square mark at a right angle whose sides go right/left (sx) and down/up (sy). */
  function square(x, y, sx, sy) { return '<path d="M' + r2(x + 13 * sx) + ',' + r2(y) + ' v' + 13 * sy + ' h' + -13 * sx + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Angle between the ray to the right and a ray going up, with its number fitted inside. */
  function angle(x, y, deg, r) { return arc(x, y, r || 30, 0, deg) + same(x + Math.max((r || 30) + 9, 27 / Math.tan(deg * RAD) + 9), y - 8, deg + '°', AMBER, 'start'); }

  /* Hook: string 90 m at 30°, 3 units for 1 m. */
  var kx = 50 + 270 * Math.cos(30 * RAD), ky = 192 - 270 * Math.sin(30 * RAD);
  var picHook = card(line(14, 192, 386, 192, GREY) + line(kx, ky, kx, 192, RED, 2.5, 'high', true) + square(kx, 192, -1, -1) + line(50, 192, kx, ky, BLUE, 3, 'string') +
    '<rect x="44" y="184" width="8" height="16" fill="' + AMBER + '"/>' + '<path d="M' + r2(kx) + ',' + r2(ky) + ' l30,-6 l-6,-30 l-30,6 Z M' + r2(kx) + ',' + r2(ky) + ' l24,-36" fill="#fdba74" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/>' +
    angle(50, 192, 30) + same(150, 112, '90 m', BLUE, 'end') + same(kx + 14, 134, '?', RED, 'start'), 214);

  /* Triangle ABC, right angle at A: AB = c = 186, AC = b = 124 units. on: sides drawn thick; at: angle marked. */
  var A = [96, 152], B = [282, 152], C = [96, 28];
  function abc(on, at) {
    var side = { a: [B, C], b: [A, C], c: [A, B] }, color = { a: BLUE, b: RED, c: GREEN }, ang = Math.atan2(A[1] - C[1], B[0] - A[0]) / RAD;
    return poly([A, B, C], '#eff6ff', '#94a3b8', 'abc') + square(A[0], A[1], 1, -1) +
      on.map(function (k) { return line(side[k][0][0], side[k][0][1], side[k][1][0], side[k][1][1], color[k], 6, 'side-' + k); }).join('') +
      (at === 'B' ? arc(B[0], B[1], 36, 180, 180 - ang) : at === 'C' ? arc(C[0], C[1], 32, -90, -ang) : '') +
      same(80, 162, 'A', INK, 'end') + same(298, 162, 'B', INK, 'start') + same(80, 36, 'C', INK, 'end') +
      same(80, 98, 'b', RED, 'end') + same(189, 180, 'c', GREEN) + same(206, 78, 'a', BLUE, 'start');
  }
  function thm(on, at, l1, l2) { return card(abc(on, at) + same(200, 214, l1, GREY) + same(200, 246, l2, INK), 262); }
  var picSin = thm(['a', 'b'], 'B', 'sin B = b : a', 'b = a · sin B');
  var picCos = thm(['a', 'c'], 'B', 'cos B = c : a', 'c = a · cos B');
  var picOther = thm(['a', 'b'], 'C', 'cos C = b : a', 'b = a · cos C');
  var picTan = thm(['b', 'c'], 'B', 'tan B = b : c', 'b = c · tan B = c · cot C');
  var picDivide = thm(['a', 'b'], 'B', 'b = a · sin B', 'a = b : sin B');
  var picThm1 = card(abc(['a', 'b'], '') + same(200, 216, 'b = a · sin B = a · cos C', INK), 234);
  var picThm2 = card(abc(['b', 'c'], '') + same(200, 216, 'b = c · tan B = c · cot C', INK), 234);

  /* What is known (thick) and what is still to be found (dashed). */
  function small(y, knownHyp) {
    var a = [28, y], b = [136, y], c = [28, y - 78];
    function side(p, r, known) { return line(p[0], p[1], r[0], r[1], known ? BLUE : '#94a3b8', known ? 6 : 3, known ? 'known' : 'missing', !known); }
    return square(28, y, 1, -1) + side(a, b, !knownHyp) + side(a, c, !knownHyp) + side(b, c, knownHyp) + (knownHyp ? arc(b[0], b[1], 34, 180, 180 - Math.atan2(78, 108) / RAD) : '');
  }
  var picSolve = card(small(102, false) + lab(158, 48, 'Biết 2 cạnh', 'Two sides', BLUE, 'start') + lab(158, 96, 'Pythagore, tan', 'Pythagoras, tan', INK, 'start') +
    line(14, 130, 386, 130, '#cbd5e1', 2) + small(230, true) + lab(158, 176, '1 cạnh, 1 góc', 'One side, one angle', BLUE, 'start') + same(158, 226, 'sin, cos, tan', INK, 'start'), 256);

  /* w1: MNP turned so that the leg next to P stands upright. */
  var picMnp = card(poly([[120, 170], [300, 170], [120, 34]], '#eff6ff', '#1d4ed8', 'mnp') + square(120, 170, 1, -1) + arc(120, 34, 32, -90, -Math.atan2(136, 180) / RAD) +
    same(104, 180, 'M', INK, 'end') + same(316, 180, 'N', INK, 'start') + same(104, 42, 'P', INK, 'end') + same(104, 110, '?', RED, 'end'), 196);

  /* p2: roof, both slopes 6 m, base angle 30°, 28 units for 1 m. */
  var rw = 6 * 28 * Math.cos(30 * RAD), rh = 6 * 28 * Math.sin(30 * RAD);
  var picRoof = card(poly([[200 - rw, 124], [200 + rw, 124], [200, 124 - rh]], '#fef3c7', '#b45309', 'roof') + angle(200 - rw, 124, 30, 26) +
    same(200 - rw / 2 - 14, 124 - rh / 2 - 10, '6 m', BLUE, 'end') + same(200 + rw / 2 + 14, 124 - rh / 2 - 10, '6 m', BLUE, 'start') + same(200 - rw - 14, 132, 'B', INK, 'end') + same(200 + rw + 14, 132, 'C', INK, 'start') + same(200, 30, 'A') + same(200, 156, '?', RED), 172);

  /* p6: three small problems, each drawn to its own scale: ladder at 65°, ladder 1.4 m from the wall, door frame. */
  function ladder(X, off, inner) {   // wall at X; the 5 m ladder is 115 units long
    var up = Math.sqrt(115 * 115 - off * off);
    return line(X - off - 12, 140, X + 6, 140, GREY) + line(X, 140, X, 14, GREY, 5) + line(X - off, 140, X, 140 - up, AMBER, 5, 'ladder') + same(X + 12, 90, '?', RED, 'start') + inner;
  }
  var picThree = card(ladder(96, 115 * Math.cos(65 * RAD), same(56, 62, '5 m', BLUE, 'end') + same(66, 170, '65°', AMBER)) +
    ladder(210, 1.4 * 23, same(180, 62, '5 m', BLUE, 'end') + lab(194, 170, '1,4 m', '1.4 m', BLUE)) +
    '<rect class="door" x="324" y="35" width="45" height="105" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4"/>' + line(324, 140, 369, 35, RED, 3, '', true) + lab(346, 170, '0,9 m', '0.9 m', BLUE) + lab(314, 92, '2,1 m', '2.1 m', BLUE, 'end'), 204);

  /* a1: shadow 12 m, sun ray at 38°, 15 units for 1 m. */
  var fh = 180 * Math.tan(38 * RAD);
  var picFlag = card(line(14, 176, 386, 176, GREY) + line(110, 176, 110, 176 - fh, INK, 6, 'pole') + '<polygon points="113,' + r2(176 - fh) + ' 150,' + r2(176 - fh - 1) + ' 113,' + r2(176 - fh + 24) + '" fill="#dc2626"/>' +
    line(110, 176 - fh, 290, 176, '#c2410c', 2.5, 'ray', true) + line(110, 176, 290, 176, BLUE, 6, 'shadow') + arc(290, 176, 34, 180, 142) + same(246, 168, '38°', AMBER, 'end') + same(96, 112, '?', RED, 'end') + same(200, 206, '12 m', BLUE), 222);

  /* a2: 300 m at 20° below the surface, 1 unit for 1 m. */
  var sx = 40 + 300 * Math.cos(20 * RAD), sy = 44 + 300 * Math.sin(20 * RAD);
  var picSub = card('<rect x="0" y="44" width="400" height="140" fill="#dbeafe"/>' + line(6, 44, 394, 44, '#1d4ed8', 3) + line(40, 44, sx, sy, '#c2410c', 3, 'path') + line(sx, 44, sx, sy, RED, 3, 'depth', true) + square(sx, 44, -1, 1) +
    arc(40, 44, 42, -20, 0) + same(124, 68, '20°', AMBER, 'start', 21) + same(166, 126, '300 m', BLUE, 'end') + same(sx + 12, 102, '?', RED, 'start') +
    '<ellipse cx="' + r2(sx - 4) + '" cy="' + r2(sy + 3) + '" rx="26" ry="9" fill="#334155"/>', 184);

  /* a3: 30 m away, eyes 1.5 m, 35°, 8 units for 1 m. */
  var by = 218, ey = by - 12, bt = ey - 240 * Math.tan(35 * RAD);
  var picTower = card('<rect class="tower" x="330" y="' + r2(bt) + '" width="50" height="' + r2(by - bt) + '" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' + line(14, by, 386, by, GREY) + line(90, by, 90, ey, INK, 5) + '<circle cx="90" cy="' + ey + '" r="5" fill="' + INK + '"/>' +
    line(90, ey, 330, ey, BLUE, 2.5, 'eye', true) + line(90, ey, 330, bt, RED, 2.5, 'sight') + angle(90, ey, 35) + same(210, by + 28, '30 m', BLUE) + lab(76, by - 31, '1,5 m', '1.5 m', INK, 'end'), 260);

  /* Apply: a square of paper folded corner to corner gives 45°. */
  var picFold = card(line(14, 206, 386, 206, GREY) + line(300, 206, 300, 40, '#92400e', 8) + '<circle cx="300" cy="50" r="24" fill="#86efac" stroke="#166534" stroke-width="2"/>' + line(152, 206, 152, 178, INK, 5) + '<circle cx="152" cy="174" r="6" fill="' + INK + '"/>' +
    line(152, 174, 300, 26, RED, 2.5, 'sight') + poly([[162, 174], [206, 174], [206, 130]], '#fde68a', '#b45309', 'fold') + arc(162, 174, 24, 0, 45) + same(216, 170, '45°', AMBER, 'start'), 226);

  /* Review pictures: calculator set to degrees; the two parts of a height. */
  var picCalc = card('<rect x="90" y="14" width="220" height="200" rx="16" fill="#334155"/><rect x="104" y="28" width="192" height="90" rx="6" fill="#dcfce7"/>' + same(126, 52, 'D', RED) + lab(284, 80, 'sin 30 = 0,5', 'sin 30 = 0.5', INK, 'end') +
    [0, 1, 2].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<rect x="' + (107 + c * 49) + '" y="' + (128 + r * 27) + '" width="39" height="20" rx="4" fill="#e2e8f0"/>'; }).join(''); }).join(''), 228);
  var ew = 160 * Math.tan(40 * RAD);
  var picEye = card(line(14, 212, 386, 212, GREY) + line(90, 212, 90, 164, INK, 5) + '<circle cx="90" cy="160" r="6" fill="' + INK + '"/>' + line(90, 160, 250, 160, BLUE, 2.5, 'eye', true) + line(90, 160, 250, 160 - ew, RED, 2.5, 'sight') +
    line(250, 160, 250, 160 - ew, RED, 7) + line(250, 212, 250, 160, GREEN, 7) + arc(90, 160, 34, 0, 40) + same(142, 153, 'α', AMBER) + same(170, 188, 'd', BLUE) + same(266, 104, 'd · tan α', RED, 'start') + lab(266, 180, 'tầm mắt', 'eye level', GREEN, 'start'), 228);

  /* Summary: the letters, then both groups of formulas. */
  var picMap = card('<g transform="translate(6 0)">' + abc(['a', 'b', 'c'], '') + '</g>' +
    '<rect x="12" y="194" width="376" height="126" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' + lab(200, 222, 'Từ cạnh huyền a', 'From the hypotenuse a', BLUE) + same(200, 276, 'b = a · sin B = a · cos C') + same(200, 306, 'c = a · sin C = a · cos B') +
    '<rect x="12" y="332" width="376" height="126" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' + lab(200, 360, 'Từ cạnh góc vuông kia', 'From the other leg', GREEN) + same(200, 414, 'b = c · tan B = c · cot C') + same(200, 444, 'c = b · tan C = b · cot B'), 470);

  KL.registerLesson({
    id: 'm9-right-triangle',
    version: 2,
    minutes: 35,
    summary: q('Làm sao tính được chiều cao cột cờ hay độ sâu tàu ngầm chỉ từ một góc và một độ dài?',
      'How can one angle and one length give you the height of a flagpole or the depth of a submarine?'),

    terms: [
      { vi: 'hệ thức cạnh – góc (Định lí 1)', en: 'leg–hypotenuse relation', note: q('mỗi cạnh góc vuông = cạnh huyền · sin góc đối = cạnh huyền · cos góc kề', 'each leg = hypotenuse · sin(opposite angle) = hypotenuse · cos(adjacent angle)') },
      { vi: 'hệ thức hai cạnh góc vuông (Định lí 2)', en: 'leg–leg relation', note: q('mỗi cạnh góc vuông = cạnh góc vuông kia · tan góc đối = cạnh kia · cot góc kề', 'each leg = other leg · tan(opposite angle) = other leg · cot(adjacent angle)') },
      { vi: 'giải tam giác vuông', en: 'solving a right triangle', note: q('tìm mọi cạnh và góc còn lại khi biết hai cạnh, hoặc một cạnh và một góc nhọn', 'finding every other side and angle from two sides, or from one side and one acute angle') },
      { vi: 'chế độ độ (D hoặc DEG)', en: 'degree mode (D or DEG)', note: q('ở chế độ này, máy tính cầm tay hiểu số con bấm là số độ; còn chế độ R (RAD) dùng radian, một đơn vị đo góc khác', 'in this mode a calculator reads your number as degrees; R (RAD) mode uses radians, another unit for angles') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hệ thức cạnh và góc', en: 'Side–angle relations' }, url: 'https://www.youtube.com/watch?v=0Ycuu1dHA10' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Giải tam giác vuông', en: 'Solving right triangles' }, url: 'https://www.youtube.com/watch?v=Nf_ktDfEqJI' },
      { kind: 'video', lang: 'vi', source: 'Lời giải hay - Loigiaihay', verified: '2026-12-17', title: { vi: 'Ứng dụng đo đạc', en: 'Measuring with trigonometry' }, url: 'https://www.youtube.com/watch?v=gelVZEph7xc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solving right triangles using sin, cos, tan (tiếng Anh)', 'Solving right triangles using sin, cos, tan (English)'), url: search('solving right triangles trigonometry find missing sides angles') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Angle of elevation and depression word problems (tiếng Anh)', 'Angle of elevation and depression word problems (English)'), url: search('angle of elevation depression trigonometry word problems') }
    ],

    steps: {
      hook: {
        scenario: q('Con thả diều, dây dài 90 m buộc vào một cái cọc sát đất. Giả sử dây căng thẳng và tạo với mặt đất góc 30°.',
          'You fly a kite. Its 90 m string is tied to a peg at ground level. Suppose the string is straight and makes 30° with the ground.'),
        figure: { svg: picHook, alt: q('Dây diều dài 90 m nghiêng 30° so với mặt đất, độ cao của diều chưa biết.', 'A 90 m kite string at 30° to the ground; the height of the kite is unknown.') },
        prompt: q('Con đoán xem diều đang ở độ cao bao nhiêu mét?', 'How high do you think the kite is?'),
        options: [{ text: q('30 m', '30 m') }, { text: q('45 m', '45 m') }, { text: q('78 m', '78 m') }],
        answer: 1,
        reveal: q('Góc 30° bằng một phần ba góc vuông, nên nhiều bạn đoán 90 : 3 = 30 m. Nhưng độ cao không chia đều theo góc. sin 30° = 1/2 cho biết độ cao bằng nửa dây, tức là 45 m.',
          '30° is a third of a right angle, so many people guess 90 : 3 = 30 m. But height is not shared out evenly by angle. sin 30° = 1/2 says the height is half the string: 45 m.')
      },

      explore: {
        intro: q('Mỗi hình cho con một góc và một độ dài. Con trả lời trước rồi kết quả mới hiện ra. Mỗi hình chỉ tính lần trả lời đầu tiên.',
          'Each picture gives you one angle and one length. Answer first, then the result appears. Only your first answer to each picture counts.'),
        widget: 'm9-right-triangle/tree-height',
        tasks: [
          { id: 'measure-45', auto: true, text: q('Ở trò Góc 45°, gõ đúng ngay lần đầu ở 2 hình khác nhau.', 'In the 45° angle game, type the right number the first time in 2 different pictures.') },
          { id: 'change-dist', auto: true, text: q('Mở trò Chọn phép tính, chọn đúng ngay lần đầu ở 4 hình khác nhau.', 'Open Choose the calculation and pick the right one the first time in 4 different pictures.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ tỉ số sang phép tính cạnh', 'From a ratio to a side'),
            items: [
              { svg: picSin, alt: q('Tam giác ABC vuông tại A, tô đậm cạnh huyền a và cạnh b đối diện góc B.', 'Triangle ABC, right-angled at A, with hypotenuse a and leg b opposite angle B in bold.'),
                text: q('sin B là cạnh đối b chia cạnh huyền a. Nhân cả hai vế với a thì được b.', 'sin B is the opposite leg b divided by the hypotenuse a. Multiply both sides by a to get b.') },
              { svg: picCos, alt: q('Vẫn tam giác đó, tô đậm cạnh huyền a và cạnh c kề góc B.', 'The same triangle with hypotenuse a and leg c next to angle B in bold.'),
                text: q('Cạnh c nằm kề góc B. Làm y như trên nhưng bắt đầu từ cos B.', 'Leg c is next to angle B. Do the same, starting from cos B.') },
              { svg: picOther, alt: q('Vẫn cạnh b, lần này đánh dấu góc C ở ngay đầu cạnh b.', 'The same leg b, but now angle C at its end is marked.'),
                text: q('Vẫn cạnh b ấy, nhìn từ góc C thì là cạnh kề nên dùng cos. Đổi góc thì đổi tỉ số.', 'Seen from angle C, the same leg b is adjacent, so use cos. Change the angle and the ratio changes.') },
              { svg: picTan, alt: q('Tô đậm hai cạnh góc vuông b và c, đánh dấu góc B.', 'Both legs b and c are in bold and angle B is marked.'),
                text: q('Khi chỉ có hai cạnh góc vuông, tan B nối cạnh đối b với cạnh kề c.', 'When only the two legs are involved, tan B links the opposite leg b to the adjacent leg c.') },
              { svg: picDivide, alt: q('Tô đậm cạnh b đã biết và cạnh huyền a cần tìm.', 'Known leg b and the wanted hypotenuse a are in bold.'),
                text: q('Biết cạnh góc vuông mà cần cạnh huyền thì làm phép tính ngược lại, tức là chia.', 'If you know a leg and need the hypotenuse, go backwards: divide.') },
              { svg: picSolve, alt: q('Hai tam giác vuông: một hình biết hai cạnh, một hình biết một cạnh và một góc nhọn; nét đứt là phần cần tìm.', 'Two right triangles: one with two known sides, one with a known side and acute angle; dashed parts are to be found.'),
                text: q('Giải tam giác vuông là tìm hết các cạnh và góc còn lại. Cần biết hai cạnh, hoặc một cạnh và một góc nhọn.', 'Solving a right triangle means finding all the other sides and angles. You need two sides, or one side and one acute angle.') }
            ]
          },
          { type: 'callout', kind: 'myth',
            text: q('“Cạnh đứng nhân sin, cạnh nằm nhân cos.” Xoay hình đi là sai ngay. Con phải xem cạnh đó đối diện hay nằm kề góc đang dùng.', '“Upright side: sin. Flat side: cos.” Turn the triangle and this fails. Check whether the side is opposite or next to the angle you use.') },
          { type: 'callout', kind: 'myth',
            text: q('“Tìm cạnh nào cũng nhân.” Nhân với sin hay cos thì số nhỏ đi, mà cạnh huyền phải dài nhất.', '“Every side is found by multiplying.” Multiplying by sin or cos makes a number smaller, but the hypotenuse must be the longest side.') },
          { type: 'callout', kind: 'tip',
            text: q('Trước khi tính, con bấm thử sin 30. Máy phải ra 0,5. Ra số khác thì máy chưa hiểu góc theo độ, con đổi về chế độ D (DEG).', 'Before you start, try sin 30. It must give 0.5. If not, the calculator is not reading degrees: switch it to D (DEG).') },
          { type: 'callout', kind: 'warning',
            text: q('Muốn biết góc của tia nắng, con đo bóng trên mặt đất. Không nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm.', 'To find the angle of sunlight, measure a shadow on the ground. Never look straight at the Sun, even with sunglasses.') },
          {
            type: 'check',
            question: {
              id: 'm9rt-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picMnp, alt: q('Tam giác MNP vuông tại M, cạnh MP thẳng đứng, góc P ở trên được đánh dấu.', 'Triangle MNP, right-angled at M, with MP upright and angle P at the top marked.') },
              prompt: q('Tam giác MNP vuông tại M. Công thức nào tính đúng cạnh MP?', 'Triangle MNP has its right angle at M. Which formula gives side MP?'),
              options: [
                { text: q('MP = NP · cos P', 'MP = NP · cos P'), correct: true, feedback: q('MP nằm kề góc P, còn NP là cạnh huyền.', 'MP is next to angle P, and NP is the hypotenuse.') },
                { text: q('MP = NP · sin P', 'MP = NP · sin P'), feedback: q('Con đặt ngón tay vào góc P. Cạnh MP có đối diện góc ấy không?', 'Put your finger on angle P. Is MP really opposite it?') },
                { text: q('MP = MN · tan P', 'MP = MN · tan P'), feedback: q('tan P là MN chia MP. Con thử nhân lại xem ra cạnh nào.', 'tan P is MN divided by MP. Multiply it back and see which side you get.') },
                { text: q('MP = NP · tan P', 'MP = NP · tan P'), feedback: q('NP là cạnh huyền, mà tan chỉ nối hai cạnh góc vuông.', 'NP is the hypotenuse, and tan only links the two legs.') }
              ],
              explain: q('Nhìn từ góc P, cạnh MP là cạnh kề dù nó đang đứng thẳng. cos P = MP : NP nên MP = NP · cos P.', 'Seen from angle P, MP is the adjacent leg even though it stands upright. cos P = MP : NP, so MP = NP · cos P.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Tam giác ABC vuông tại A và hai nhóm công thức: từ cạnh huyền dùng sin, cos; từ cạnh góc vuông kia dùng tan, cot.', 'Triangle ABC, right-angled at A, with two groups of formulas: sin and cos from the hypotenuse; tan and cot from the other leg.') },
        keyPoints: [
          { svg: picThm1, alt: q('Tam giác ABC với công thức tính b từ cạnh huyền a.', 'Triangle ABC with the formula for b from the hypotenuse a.'), text: q('Có cạnh huyền thì nhân sin góc đối hoặc cos góc kề.', 'From the hypotenuse: times sin (opposite angle) or cos (adjacent angle).') },
          { svg: picThm2, alt: q('Tam giác ABC với công thức tính b từ cạnh góc vuông c.', 'Triangle ABC with the formula for b from leg c.'), text: q('Có cạnh góc vuông kia thì nhân tan góc đối hoặc cot góc kề.', 'From the other leg: times tan (opposite angle) or cot (adjacent angle).') },
          { svg: picDivide, alt: q('Tam giác ABC với công thức tính cạnh huyền a từ cạnh b.', 'Triangle ABC with the formula for the hypotenuse a from leg b.'), text: q('Cần cạnh huyền thì chia cho sin hoặc cos.', 'To find the hypotenuse, divide by sin or cos.') },
          { svg: picSolve, alt: q('Hai trường hợp giải được tam giác vuông.', 'The two cases in which a right triangle can be solved.'), text: q('Giải tam giác vuông từ hai cạnh, hoặc một cạnh và một góc nhọn.', 'Solve a right triangle from two sides, or one side and one acute angle.') }
        ],
        links: [
          { lesson: 'm9-trig-ratios', note: q('Hai định lí của bài này đi ra từ định nghĩa sin, cos, tan, cot ở bài trước.', 'Both theorems here come from the definitions of sin, cos, tan and cot in the last lesson.') },
          { lesson: 'm8-pythagoras', note: q('Biết hai cạnh thì dùng định lí Pythagore lớp 8 để tìm cạnh thứ ba.', 'With two sides known, Pythagoras from Grade 8 gives the third.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9rt-p1', type: 'mcq', kind: 'explain',
            prompt: q('Ba bạn nhắn cho con số đo của tam giác ABC vuông tại A để con vẽ lại đúng cỡ. Tin nhắn nào chưa đủ để vẽ?', 'Three friends send you measurements of triangle ABC, right-angled at A, so you can draw it at its true size. Which message is not enough?'),
            options: [
              { text: q('Góc B = 35°, tỉ số AB : BC ≈ 0,82', 'Angle B = 35°, ratio AB : BC ≈ 0.82'), correct: true, feedback: q('Tỉ số này chỉ là cos 35°, không cho biết độ dài nào.', 'That ratio is just cos 35°. It gives no length.') },
              { text: q('Cạnh AB = 6 cm, góc C = 55°', 'Side AB = 6 cm, angle C = 55°'), feedback: q('Con thử tính BC từ hai số này xem có được không.', 'Try to find BC from these two numbers. Can you?') },
              { text: q('Cạnh BC = 10 cm, cạnh AC = 6 cm', 'Side BC = 10 cm, side AC = 6 cm'), feedback: q('Có cạnh huyền và một cạnh góc vuông, con thử dùng Pythagore xem.', 'You have the hypotenuse and a leg. Try Pythagoras.') }
            ],
            explain: q('Tam giác vuông nào có góc B = 35° thì AB : BC cũng gần 0,82, dù to hay nhỏ. Hai góc và một tỉ số chỉ giữ được dáng. Phải có một độ dài mới ra đúng cỡ.', 'Every right triangle with B = 35° has AB : BC close to 0.82, big or small. Angles and ratios only fix the shape. You need a length to fix the size.')
          },
          {
            id: 'm9rt-p2', type: 'mcq', kind: 'compute',
            figure: { svg: picRoof, alt: q('Mái nhà hình tam giác ABC cân tại A, hai cạnh bên 6 m, góc B = 30°, cạnh đáy BC cần tìm.', 'A roof shaped as triangle ABC with AB = AC = 6 m and angle B = 30°; base BC is unknown.') },
            prompt: q('Mặt trước mái nhà là tam giác ABC cân tại A, AB = AC = 6 m, góc B = 30°. Cạnh đáy BC dài bao nhiêu?', 'The front of a roof is triangle ABC with AB = AC = 6 m and angle B = 30°. How long is the base BC?'),
            options: [
              { text: q('6√3 m', '6√3 m'), correct: true, feedback: q('Con đã kẻ đường cao rồi tính đủ cả hai nửa đáy.', 'You drew the height and counted both halves of the base.') },
              { text: q('3√3 m', '3√3 m'), feedback: q('Đó mới là đoạn từ B tới chân đường cao.', 'That is only the part from B to the foot of the height.') },
              { text: q('6 m', '6 m'), feedback: q('Ba cạnh cùng 6 m thì ba góc đều là 60°. Con xem lại góc B.', 'If all sides were 6 m, every angle would be 60°. Look at angle B again.') },
              { text: q('12 m', '12 m'), feedback: q('Hai mái cộng lại là 12 m. Đáy dài đúng bằng thế thì mái phẳng lì.', 'The two slopes together are 12 m. A base that long would make the roof flat.') }
            ],
            explain: q('Tam giác ABC không vuông, nên kẻ đường cao AH. Tam giác ABH vuông tại H có BH = 6 · cos 30° = 3√3 m. H là trung điểm BC nên BC = 2 · 3√3 = 6√3 m.', 'Triangle ABC has no right angle, so draw the height AH. In right triangle ABH, BH = 6 · cos 30° = 3√3 m. H is the midpoint of BC, so BC = 2 · 3√3 = 6√3 m.')
          },
          {
            id: 'm9rt-p3', type: 'mcq', kind: 'compute',
            prompt: q('Tam giác ABC vuông tại A có AB = 8 cm, góc B = 40°. Biết sin 40° ≈ 0,6428; cos 40° ≈ 0,7660; tan 40° ≈ 0,8391. Cạnh BC dài khoảng bao nhiêu?', 'Triangle ABC is right-angled at A, AB = 8 cm, angle B = 40°. Use sin 40° ≈ 0.6428; cos 40° ≈ 0.7660; tan 40° ≈ 0.8391. About how long is BC?'),
            options: [
              { text: q('10,4 cm', '10.4 cm'), correct: true, feedback: q('AB kề góc B, còn BC là cạnh huyền nên con phải chia.', 'AB is next to angle B and BC is the hypotenuse, so you divide.') },
              { text: q('6,1 cm', '6.1 cm'), feedback: q('Số này nhỏ hơn 8, mà BC là cạnh huyền.', 'That is less than 8, but BC is the hypotenuse.') },
              { text: q('6,7 cm', '6.7 cm'), feedback: q('Con vừa tính cạnh AC, chưa phải BC.', 'You found AC, not BC.') },
              { text: q('12,4 cm', '12.4 cm'), feedback: q('Con dùng sin 40°, nhưng AB có đối diện góc B không?', 'You used sin 40°, but is AB opposite angle B?') }
            ],
            explain: q('cos B = AB : BC nên BC = 8 : 0,7660 ≈ 10,4 cm (làm tròn đến chữ số thập phân thứ nhất).', 'cos B = AB : BC, so BC = 8 : 0.7660 ≈ 10.4 cm (to 1 decimal place).')
          },
          {
            id: 'm9rt-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Tam giác ABC vuông tại A có BC = 20 cm, góc B = 52°. Để tính AC, Lan bấm 20 · sin 52 và máy hiện 19,7. Nhận xét nào đúng?', 'Triangle ABC is right-angled at A, BC = 20 cm, angle B = 52°. To find AC, Lan enters 20 · sin 52 and the calculator shows 19.7. Which comment is right?'),
            options: [
              { text: q('Máy đang để chế độ radian', 'The calculator is in radian mode'), correct: true, feedback: q('Con đã so 19,7 với một góc quen thuộc nên thấy nó quá lớn.', 'You compared 19.7 with a familiar angle and saw it is too big.') },
              { text: q('Lan phải nhân với cos 52° mới đúng', 'Lan should multiply by cos 52° instead'), feedback: q('AC nằm đối diện góc B. Phép tính Lan chọn có gì sai không?', 'AC is opposite angle B. Is there anything wrong with the ratio Lan chose?') },
              { text: q('Kết quả ấy hợp lí vì nhỏ hơn 20', 'The result is fine as it is below 20'), feedback: q('Nhỏ hơn 20 thì chưa đủ. Con thử so với 20 · sin 60°.', 'Being below 20 is not enough. Compare it with 20 · sin 60°.') }
            ],
            explain: q('52° nhỏ hơn 60°, nên AC phải nhỏ hơn 20 · sin 60° ≈ 17,3 cm. Phép tính đúng mà số quá lớn là do máy hiểu 52 là radian, một đơn vị đo góc khác. Đổi về độ thì ra khoảng 15,8 cm.', '52° is less than 60°, so AC must be less than 20 · sin 60° ≈ 17.3 cm. The formula is right but the number is too big because the calculator read 52 as radians, another unit for angles. In degrees it gives about 15.8 cm.')
          },
          {
            id: 'm9rt-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Buổi chiều, góc giữa tia nắng và mặt đất giảm từ 60° xuống 30°. Bóng của một cột đèn trên sân phẳng thay đổi thế nào?', 'In the afternoon the angle between the sunlight and the ground drops from 60° to 30°. What happens to the shadow of a lamp post on flat ground?'),
            options: [
              { text: q('Dài gấp 2 lần', 'It gets 2 times as long'), feedback: q('Góc giảm một nửa, nhưng bóng không đi theo số đo góc. Con thử với cot.', 'The angle halves, but the shadow does not follow the angle itself. Try cot.') },
              { text: q('Dài gấp 3 lần', 'It gets 3 times as long'), correct: true, feedback: q('Con đã so hai giá trị cot chứ không so hai góc.', 'You compared two values of cot, not two angles.') },
              { text: q('Dài gấp √3 lần', 'It gets √3 times as long'), feedback: q('√3 là cot 30°. Con còn phải so với cot 60° nữa.', '√3 is cot 30°. You still have to compare it with cot 60°.') }
            ],
            explain: q('Cột cao h thì bóng dài h · cot của góc nắng. cot 30° = √3, còn cot 60° = √3/3. Lấy √3 chia √3/3 được 3.', 'A post of height h has a shadow of h · cot of the sun angle. cot 30° = √3 and cot 60° = √3/3. Dividing √3 by √3/3 gives 3.')
          },
          {
            id: 'm9rt-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picThree, alt: q('Ba hình: thang dài 5 m nghiêng 65°; thang dài 5 m có chân cách tường 1,4 m; khung cửa rộng 0,9 m, cao 2,1 m có một thanh chéo.', 'Three pictures: a 5 m ladder at 65°; a 5 m ladder with its foot 1.4 m from the wall; a door frame 0.9 m wide and 2.1 m high with a diagonal bar.') },
            prompt: q('Bài nào mà chỉ dùng định lí Pythagore thì chưa giải được?', 'Which problem can’t be solved with Pythagoras alone?'),
            options: [
              { text: q('Thang dài 5 m nghiêng 65° so với mặt đất, tìm độ cao thang chạm tường', 'A 5 m ladder makes 65° with the ground; find how high it touches the wall'), correct: true, feedback: q('Bài này chỉ cho một cạnh, cần thêm sin của góc.', 'Only one side is given, so you need the sine of the angle.') },
              { text: q('Thang dài 5 m có chân cách tường 1,4 m, tìm độ cao thang chạm tường', 'A 5 m ladder has its foot 1.4 m from the wall; find how high it touches the wall'), feedback: q('Con đếm xem ở đây đã biết mấy cạnh của tam giác vuông.', 'Count how many sides of the right triangle you know here.') },
              { text: q('Khung cửa rộng 0,9 m và cao 2,1 m, tìm độ dài thanh gỗ đóng chéo', 'A door frame is 0.9 m wide and 2.1 m high; find the length of a diagonal bar'), feedback: q('Chiều rộng và chiều cao khung cửa vuông góc với nhau.', 'The width and height of the frame meet at a right angle.') }
            ],
            explain: q('Pythagore cần hai cạnh mới tìm được cạnh thứ ba. Khi chỉ có một cạnh và một góc nhọn, con dùng sin, cos, tan. Ở đây độ cao là 5 · sin 65° ≈ 4,5 m.', 'Pythagoras needs two sides to find the third. With one side and one acute angle, use sin, cos or tan. Here the height is 5 · sin 65° ≈ 4.5 m.')
          }
        ]
      },

      apply: {
        intro: q('Ngoài đời không ai vẽ sẵn tam giác cho con. Con tự tìm góc vuông, xem đã biết cạnh nào rồi mới chọn phép tính.', 'In real life nobody draws the triangle for you. Find the right angle, see which side you know, then choose the calculation.'),
        figure: { svg: picFold, alt: q('Người ngắm ngọn cây dọc theo cạnh huyền của miếng giấy vuông gấp chéo.', 'A person sights a treetop along the folded edge of a square sheet of paper.') },
        mission: q('Gấp chéo một tờ giấy vuông, con có góc 45°. Giữ cạnh dưới nằm ngang, ngắm theo cạnh gấp và lùi dần tới khi thấy đúng ngọn cây. Con đo khoảng cách tới gốc cây rồi tính chiều cao, nhớ cả tầm mắt. Chọn chỗ không có xe, nhìn phía sau trước khi lùi, tránh ngắm về phía Mặt Trời.',
          'Fold a square sheet of paper corner to corner to get 45°. Keep the bottom edge level, look along the fold and step back until you see the very top of a tree. Measure the distance to the trunk and work out the height, eye level included. Choose a place with no traffic, look behind you before stepping back, and do not aim towards the Sun.'),
        questions: [
          {
            id: 'm9rt-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picFlag, alt: q('Cột cờ có bóng dài 12 m trên sân, tia nắng tạo với mặt đất góc 38°.', 'A flagpole with a 12 m shadow; the sunlight makes 38° with the ground.') },
            prompt: q('Bóng cột cờ trên sân dài 12 m khi tia nắng tạo với mặt đất góc 38°. Biết sin 38° ≈ 0,6157; cos 38° ≈ 0,7880; tan 38° ≈ 0,7813. Cột cờ cao khoảng bao nhiêu?', 'A flagpole casts a 12 m shadow when sunlight makes 38° with the ground. Use sin 38° ≈ 0.6157; cos 38° ≈ 0.7880; tan 38° ≈ 0.7813. About how tall is it?'),
            options: [
              { text: q('9,4 m', '9.4 m'), correct: true, feedback: q('Cột và bóng là hai cạnh góc vuông nên con dùng tan.', 'The pole and its shadow are the two legs, so you use tan.') },
              { text: q('7,4 m', '7.4 m'), feedback: q('Con nhân với sin, tức là coi bóng 12 m là cạnh huyền.', 'You used sin, which treats the 12 m shadow as the hypotenuse.') },
              { text: q('9,5 m', '9.5 m'), feedback: q('Số này rất gần nhưng do nhân với cos, chỉ là trùng hợp. Con xem lại cột nằm ở đâu so với góc 38°.', 'Very close, but it comes from cos and that is a coincidence. Check where the pole is compared with the 38° angle.') },
              { text: q('15,4 m', '15.4 m'), feedback: q('Con đã chia cho tan. Góc nhỏ hơn 45° thì cột phải ngắn hơn bóng.', 'You divided by tan. With an angle below 45° the pole must be shorter than its shadow.') }
            ],
            explain: q('Cột cờ đối diện góc 38°, bóng nằm kề góc ấy. Chiều cao là 12 · tan 38° ≈ 12 · 0,7813 ≈ 9,4 m (làm tròn đến chữ số thập phân thứ nhất).', 'The pole is opposite the 38° angle and the shadow is next to it. The height is 12 · tan 38° ≈ 12 · 0.7813 ≈ 9.4 m (to 1 decimal place).')
          },
          {
            id: 'm9rt-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picSub, alt: q('Tàu ngầm đi 300 m theo đường thẳng chếch xuống 20° so với mặt biển.', 'A submarine travels 300 m in a straight line, 20° below the sea surface.') },
            prompt: q('Từ mặt biển, tàu ngầm lặn thẳng theo hướng chếch xuống 20° và đi được 300 m. Giả sử tàu chỉ được xuống sâu tối đa 105 m. Tàu đang ở đâu? (sin 20° ≈ 0,3420)', 'From the surface, a submarine dives in a straight line at 20° below horizontal for 300 m. Suppose it may go no deeper than 105 m. Where is it now? (sin 20° ≈ 0.3420)'),
            options: [
              { text: q('Sâu khoảng 103 m, còn trong mức', 'About 103 m deep, within the limit'), correct: true, feedback: q('Quãng đường 300 m là cạnh huyền, độ sâu đối diện góc 20°.', 'The 300 m path is the hypotenuse and the depth is opposite 20°.') },
              { text: q('Sâu khoảng 282 m, đã quá mức', 'About 282 m deep, over the limit'), feedback: q('Đó là quãng tàu tiến theo phương ngang.', 'That is how far it moved horizontally.') },
              { text: q('Sâu khoảng 109 m, đã quá mức', 'About 109 m deep, over the limit'), feedback: q('Con dùng tan, tức là coi 300 m là quãng nằm ngang.', 'You used tan, which treats 300 m as the horizontal distance.') },
              { text: q('Sâu khoảng 67 m, còn trong mức', 'About 67 m deep, within the limit'), feedback: q('Con chia 300 m theo số đo góc, 20 phần 90. Độ sâu không chia đều như thế.', 'You shared 300 m by angle, 20 out of 90. Depth does not work that way.') }
            ],
            explain: q('Độ sâu là 300 · sin 20° ≈ 300 · 0,3420 = 102,6 m, làm tròn thành 103 m. Số này nhỏ hơn 105 m nhưng đã sát mức cho phép.', 'The depth is 300 · sin 20° ≈ 300 · 0.3420 = 102.6 m, or 103 m to the nearest metre. That is under 105 m, but only just.')
          },
          {
            id: 'm9rt-a3', type: 'open', kind: 'real-world',
            figure: { svg: picTower, alt: q('Nam đứng cách tòa nhà 30 m, mắt cao 1,5 m, nhìn nóc nhà dưới góc 35°.', 'Nam stands 30 m from a building, eyes 1.5 m above the ground, and sees the roof at 35°.') },
            prompt: q('Nam đứng cách tòa nhà 30 m, mắt cao 1,5 m, thấy nóc nhà ở góc 35°. Nam viết 30 · sin 35° ≈ 17,2 m là chiều cao tòa nhà. Con chỉ ra hai chỗ sai rồi tính lại (tan 35° ≈ 0,7002).', 'Nam stands 30 m from a building, eyes 1.5 m high, and sees the roof at 35°. Nam writes 30 · sin 35° ≈ 17.2 m as its height. Point out two mistakes and correct them (tan 35° ≈ 0.7002).'),
            points: [
              q('30 m là cạnh kề góc 35°, không phải cạnh huyền, nên phải dùng tan', '30 m is next to the 35° angle, not the hypotenuse, so tan is needed'),
              q('Phần trên tầm mắt cao 30 · tan 35° ≈ 21 m', 'The part above eye level is 30 · tan 35° ≈ 21 m'),
              q('Nam quên cộng tầm mắt 1,5 m, tòa nhà cao khoảng 22,5 m', 'Nam forgot the 1.5 m eye height; the building is about 22.5 m tall')
            ],
            model: q('Nam sai hai chỗ. Một là 30 m nằm kề góc 35°, không phải cạnh huyền, nên phải nhân với tan: 30 · 0,7002 ≈ 21 m. Hai là 21 m mới tính từ tầm mắt lên nóc, còn thiếu 1,5 m bên dưới. Tòa nhà cao khoảng 21 + 1,5 = 22,5 m.', 'Nam made two mistakes. First, 30 m is next to the 35° angle, not the hypotenuse, so multiply by tan: 30 · 0.7002 ≈ 21 m. Second, 21 m only goes from eye level to the roof, so 1.5 m is missing below. The building is about 21 + 1.5 = 22.5 m tall.'),
            explain: q('Con vẽ tam giác ra giấy trước. Đỉnh góc 35° nằm ở mắt chứ không nằm dưới đất.', 'Draw the triangle first. The 35° angle is at the eyes, not on the ground.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-thm1', front: q('Phát biểu Định lí 1 về cạnh góc vuông và cạnh huyền.', 'State Theorem 1 relating a leg to the hypotenuse.'), back: q('Mỗi cạnh góc vuông bằng cạnh huyền nhân sin góc đối hoặc nhân cos góc kề (b = a · sin B = a · cos C).', 'Each leg equals the hypotenuse times sin of the opposite angle or cos of the adjacent angle (b = a · sin B = a · cos C).'), figure: { svg: picThm1, alt: q('Tam giác ABC vuông tại A với công thức của Định lí 1.', 'Triangle ABC, right-angled at A, with the formula of Theorem 1.') } },
          { id: 'r-thm2', front: q('Phát biểu Định lí 2 về hai cạnh góc vuông.', 'State Theorem 2 relating the two legs.'), back: q('Mỗi cạnh góc vuông bằng cạnh góc vuông kia nhân tan góc đối hoặc nhân cot góc kề (b = c · tan B = c · cot C).', 'Each leg equals the other leg times tan of the opposite angle or cot of the adjacent angle (b = c · tan B = c · cot C).'), figure: { svg: picThm2, alt: q('Tam giác ABC vuông tại A với công thức của Định lí 2.', 'Triangle ABC, right-angled at A, with the formula of Theorem 2.') } },
          { id: 'r-solve', front: q('Giải tam giác vuông cần biết tối thiểu những yếu tố nào?', 'What minimum data is needed to solve a right triangle?'), back: q('Biết 2 cạnh, hoặc biết 1 cạnh và 1 góc nhọn (phải có ít nhất 1 cạnh).', 'Either 2 sides, or 1 side and 1 acute angle (at least 1 side).'), figure: { svg: picSolve, alt: q('Hai trường hợp giải được tam giác vuông.', 'The two cases in which a right triangle can be solved.') } },
          { id: 'r-deg', front: q('Trước khi bấm sin, cos, tan theo độ trên máy tính cầm tay cần kiểm tra gì?', 'What must you check on a calculator before pressing sin, cos, tan of degrees?'), back: q('Kiểm tra màn hình đang ở chế độ độ (D / DEG), không phải radian (R / RAD).', 'Verify the display shows D / DEG (degrees), not R / RAD (radians).'), figure: { svg: picCalc, alt: q('Máy tính hiện chữ D và sin 30 = 0,5.', 'A calculator showing D and sin 30 = 0.5.') } },
          { id: 'r-eye', front: q('Khi đo chiều cao cây hoặc tòa nhà bằng giác kế cầm tay, đừng quên bước cuối nào?', 'When measuring a tree or building with a handheld clinometer, what final step is easy to forget?'), back: q('Cộng thêm tầm mắt, tức là độ cao từ mặt đất đến mắt người đo (H = tầm mắt + d · tan α).', 'Add your eye level, the height from the ground to your eyes (H = eye level + d · tan α).'), figure: { svg: picEye, alt: q('Chiều cao gồm phần d · tan α ở trên và tầm mắt ở dưới.', 'The height is d · tan α above plus the eye level below.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

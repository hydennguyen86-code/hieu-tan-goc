/* [Qoder-dot10] Toán 7 KNTT tập một, Bài 15 "Các trường hợp bằng nhau của tam giác vuông".
 * Trang in 75–79 (PDF 076–080) — phạm vi, số liệu và ghi chú OCR: docs/spec-lop7/m7-right-triangle-congruence.md
 * Mọi tam giác vẽ từ SỐ ĐO (model của widget bench): cạnh góc vuông AB nằm ngang, AC dựng đứng nên góc vuông
 * đúng 90° theo toạ độ; cung góc dựng bằng lượng giác. Không kẻ hình "na ná". Nội dung và hình tự viết.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['m7-right-triangle-congruence/bench'].model;
  var INK = '#1e293b', TEAL = '#0d9488', ORANGE = '#c2410c', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d';
  var PI = Math.PI;
  var L0 = m.fromLegs(4, 3);                       // bộ gốc: hai cạnh góc vuông 4 cm; 3 cm, cạnh huyền 5 cm

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, aVi, aEn, vi, en) { return { svg: svg, alt: q(aVi, aEn), text: q(vi, en) }; }
  function option(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function ask(id, kind, vi, en, options, exVi, exEn, figure) {
    var o = { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options, explain: q(exVi, exEn) };
    if (figure) o.figure = figure;
    return o;
  }
  function video(lang, vi, en, query) {
    return { kind: 'search', lang: lang, source: 'YouTube', title: q(vi, en),
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) };
  }
  function lab(x, y, vi, en, size, color, anchor) {
    return S.t(x, y, vi, en || vi, { size: size || 22, fill: color || INK, weight: 800, anchor: anchor || 'middle' });
  }
  /** Nhãn đỉnh A B C (hoặc A' B' C' khi prime) cho một tam giác đã đặt trong khung. */
  function vnames(p, turn, prime, names) {
    var off = turn ? { A: [-16, 24], B: [-16, -12], C: [18, 26] } : { A: [-16, 24], B: [16, 26], C: [-16, -12] };
    var s = '';
    ['A', 'B', 'C'].forEach(function (k) {
      s += lab(p[k].x + off[k][0], p[k].y + off[k][1], names ? names[k] : k + (prime ? "'" : ''), '', 22, prime ? ORANGE : INK);
    });
    return s;
  }
  /** Một tam giác vuông dựng từ số đo cạnh, kèm ô vuông tại A. */
  function single(tri, keys, o) {
    o = o || {};
    var p = m.place(tri, o.x || 120, o.y || 172, o.u || 26, !!o.turn);
    return m.shape(tri, p, keys || [], false) + vnames(p, !!o.turn);
  }

  /** Cặp tam giác vuông như m.pairSvg nhưng mang đúng tên đỉnh của đề. names = { A: đỉnh góc vuông, B: ..., C: ... } */
  function namedPair(keys, left, right) {
    var u = m.scale(L0, L0), pl = m.place(L0, m.LEFT_X, m.BASE_Y, u, false), pr = m.place(L0, m.RIGHT_X, m.BASE_Y, u, false);
    return S.card(m.shape(L0, pl, keys, false) + vnames(pl, false, false, left) + m.shape(L0, pr, keys, true) + vnames(pr, false, true, right), 220);
  }

  /* ---------- các thẻ hình ---------- */
  var ABC = { A: 'A', B: 'B', C: 'C' }, DEF = { A: 'D', B: 'E', C: 'F' };
  var figNameMNP = namedPair(['BC', 'AB'], { A: 'M', B: 'N', C: 'P' }, { A: 'X', B: 'Y', C: 'Z' });   // NP = YZ, MN = XY
  var figCheckHg = namedPair(['BC', 'B'], ABC, DEF);                                                 // BC = EF, góc B = góc E
  var figGgv = m.pairSvg(L0, m.sample(['AB', 'AC']).right, ['AB', 'AC'], false);
  var figGvKe = m.pairSvg(L0, m.sample(['AB', 'B']).right, ['AB', 'B'], false);
  var figHuyenGon = m.pairSvg(L0, m.sample(['BC', 'B']).right, ['BC', 'B'], false);
  var figHuyenGV = m.pairSvg(L0, m.sample(['BC', 'AB']).right, ['BC', 'AB'], false);
  var figFailHyp = m.pairSvg(L0, m.sample(['BC']).right, ['BC'], false);
  var figFailAngles = m.pairSvg(L0, m.sample(['B', 'C']).right, ['B', 'C'], false);
  /* two text lines, each with room for its English line under it (no overlap in vi+en mode) */
  var figOne = S.card(single(L0, [], { x: 52, y: 172, u: 28 }) +
    lab(282, 84, 'Góc vuông ở A', 'Right angle at A', 22) +
    lab(272, 146, 'có sẵn, không cần đo', 'given, no measuring', 22, TEAL), 220);

  /* Hai chiếc cột + bóng (tình huống mở đầu, SGK in 75): cột = cạnh góc vuông đứng, bóng = cạnh góc vuông nằm. */
  /* Tia nắng nằm đúng trên đường thẳng BC: từ ngoài đỉnh cột C, qua C, tới mút bóng B. */
  function sunRay(C, B) {
    var d = Math.hypot(C.x - B.x, C.y - B.y), k = 58 / d;
    return m.ln({ x: C.x + (C.x - B.x) * k, y: C.y + (C.y - B.y) * k }, B, '#f59e0b', 3, '8 6');
  }
  /* nhãn C đặt bên phải đỉnh cột để không đè tia nắng */
  function poleNames(p, prime) {
    var c = prime ? ORANGE : INK, e = prime ? "'" : '';
    return lab(p.A.x - 16, p.A.y + 24, 'A' + e, '', 22, c) + lab(p.B.x + 16, p.B.y + 26, 'B' + e, '', 22, c) + lab(p.C.x + 20, p.C.y + 2, 'C' + e, '', 22, c);
  }
  function poleFig() {
    var u = 30, y0 = 166, s = '';
    [56, 236].forEach(function (x, i) {
      var t = m.fromLegAngle('AC', 3, 'C', 30), p = m.place(t, x, y0, u, false);
      s += '<line x1="' + (x - 14) + '" y1="' + y0 + '" x2="' + (x + 116) + '" y2="' + y0 + '" stroke="#94a3b8" stroke-width="4"/>' +
        sunRay(p.C, p.B) + m.shape(t, p, ['AC', 'C'], i === 1) + poleNames(p, i === 1);
    });
    return S.card(s, 220);
  }
  var figHook = poleFig();

  /* Hai cái thang dựa tường cùng chiều cao, thang dài bằng nhau (Thử thách nhỏ, SGK in 79). */
  function ladderFig() {
    var u = 26, y0 = 178, s = '', t = m.fromLegs(3, 4);
    [70, 246].forEach(function (x, i) {
      var p = { A: { x: x, y: y0 }, B: { x: x + 3 * u, y: y0 }, C: { x: x, y: y0 - 4 * u } };
      s += '<line x1="' + x + '" y1="' + (y0 - 4 * u - 16) + '" x2="' + x + '" y2="' + y0 + '" stroke="#94a3b8" stroke-width="5"/>' +
        m.shape(t, p, ['BC', 'AC'], i === 1) + vnames(p, false, i === 1) +
        m.wedge(p.B, p.A, p.C, 22, PURPLE) + lab(p.B.x - 32, p.B.y - 16, '?', '?', 24, PURPLE);
    });
    return S.card(s, 220);
  }
  var figLadder = ladderFig();

  /* M trên tia phân giác góc xOy: MA vuông góc Ox, MB vuông góc Oy (Luyện tập 2, SGK in 77). */
  function bisectorFig() {
    var O = { x: 46, y: 184 }, open = 40, OM = 170, r = open / 2 * PI / 180, ra = open * PI / 180;
    function ray(deg, R) { return { x: O.x + R * Math.cos(deg * PI / 180), y: O.y - R * Math.sin(deg * PI / 180) }; }
    var M = ray(open / 2, OM), A = { x: M.x, y: O.y };
    var foot = OM * Math.cos(r), B = { x: O.x + foot * Math.cos(ra), y: O.y - foot * Math.sin(ra) };
    return S.card(m.ln(O, ray(0, 300), INK, 3) + m.ln(O, ray(open, 250), INK, 3) + m.ln(O, M, TEAL, 4) +
      m.ln(M, A, ORANGE, 4) + m.ln(M, B, ORANGE, 4) +
      m.rightMark(A, O, M, 13, '#475569') + m.rightMark(B, O, M, 13, '#475569') +
      m.wedge(O, M, A, 42, PURPLE) + m.wedge(O, B, M, 50, PURPLE) +
      m.tick(M, A, 1, GREEN) + m.tick(M, B, 1, GREEN) +
      lab(O.x - 16, O.y + 26, 'O', 'O', 22) + lab(M.x + 18, M.y - 10, 'M', 'M', 22, ORANGE) +
      lab(A.x + 2, A.y + 28, 'A', 'A', 22) + lab(B.x - 20, B.y - 8, 'B', 'B', 22) +
      lab(330, 176, 'x', 'x', 22) + lab(252, 46, 'y', 'y', 22) +
      lab(330, 116, 'MA = MB', 'MA = MB', 22, GREEN), 220);
  }
  var figBisector = bisectorFig();

  /* Cùng hai số 3 cm và 5 cm nhưng đổi vai trò: ở △trái 5 cm là cạnh huyền, ở △phải 5 cm là cạnh góc vuông. */
  function roleFig() {
    var t1 = m.fromLegs(3, 4), t2 = m.fromLegs(3, 5), u = 24;
    var p1 = m.place(t1, 44, 172, u, false), p2 = m.place(t2, 236, 172, u, false);
    function num(p, k, dx, dy, text, color) {
      return lab((p[k[0]].x + p[k[1]].x) / 2 + dx, (p[k[0]].y + p[k[1]].y) / 2 + dy, text, text, 22, color);
    }
    return S.card(single(t1, [], { x: 44, y: 172, u: u }) + m.shape(t2, p2, [], true) + vnames(p2, false, true, DEF) +
      num(p1, ['A', 'B'], 0, 26, '3', INK) + num(p1, ['A', 'C'], -26, 6, '4', INK) + num(p1, ['B', 'C'], 24, -10, '5', TEAL) +
      num(p2, ['A', 'B'], 0, 26, '3', INK) + num(p2, ['A', 'C'], -26, 6, '5', INK) + num(p2, ['B', 'C'], 26, -10, '?', RED) +
      lab(200, 236, '5 cm nằm ở đâu?', 'Where is the 5 cm side?', 22), 266);
  }
  var figRole = roleFig();

  /* Hai góc nhọn (kỹ năng rt-angle): tam giác vuông tại A dựng từ góc B cho trước (fromHypAngle), góc tô đúng số đo;
   * nhãn số đo nằm trên tia phân giác của góc, cách đỉnh dist px. */
  function angleMark(p, k, text, dist, color) {
    var V = p[k], U = p.A, X = p[k === 'B' ? 'C' : 'B'];
    var du = Math.hypot(U.x - V.x, U.y - V.y), dx = Math.hypot(X.x - V.x, X.y - V.y);
    var bx = (U.x - V.x) / du + (X.x - V.x) / dx, by = (U.y - V.y) / du + (X.y - V.y) / dx, n = Math.hypot(bx, by);
    return lab(V.x + bx / n * dist, V.y + by / n * dist + 8, text, text, 22, color);
  }
  function acuteFig(t, o, marks) {
    var p = m.place(t, o.x, o.y, o.u, false);
    return (o.extra ? o.extra(p) : '') + m.shape(t, p, ['B', 'C'], false) + vnames(p, false) +
      angleMark(p, 'B', marks.B, o.dB || 66, PURPLE) + angleMark(p, 'C', marks.C, o.dC || 50, '#be123c');
  }
  var T30 = m.fromHypAngle(5, 'B', 30), T45 = m.fromLegs(3, 3), T65 = m.fromHypAngle(5, 'B', 65);
  var figLan = S.card(acuteFig(T30, { x: 60, y: 184, u: 60, dB: 78, dC: 52 }, { B: '30°', C: '?' }), 220);
  var figHalf = S.card(acuteFig(T45, { x: 120, y: 190, u: 52, dB: 62, dC: 62 }, { B: '?', C: '?' }), 220);
  /* Thang dựa tường: chân tường là A, chân thang là B (trên mặt đất), đầu thang là C (trên tường). */
  var figLean = S.card(acuteFig(T65, { x: 150, y: 200, u: 36, dB: 44, dC: 72, extra: function (p) {
    return '<line x1="' + p.A.x + '" y1="' + (p.C.y - 4) + '" x2="' + p.A.x + '" y2="' + p.A.y + '" stroke="#94a3b8" stroke-width="8"/>' +
      '<line x1="' + (p.A.x - 30) + '" y1="' + p.A.y + '" x2="' + (p.B.x + 60) + '" y2="' + p.A.y + '" stroke="#94a3b8" stroke-width="5"/>';
  } }, { B: '65°', C: '?' }), 240);

  /* Sơ đồ tổng kết: bốn ô, mỗi ô một tam giác vuông nhỏ + tên trường hợp. */
  function mapFig() {
    var cells = [
      { keys: ['AB', 'AC'], vi: 'hai cạnh vuông', en: 'the two legs', cx: 100, cy: 118 },
      { keys: ['AB', 'B'], vi: 'cạnh–góc kề', en: 'leg–next angle', cx: 300, cy: 118 },
      { keys: ['BC', 'B'], vi: 'huyền–góc nhọn', en: 'hypotenuse–angle', cx: 100, cy: 250 },
      { keys: ['BC', 'AB'], vi: 'huyền–cạnh', en: 'hypotenuse–leg', cx: 300, cy: 250 }
    ], s = lab(200, 34, 'Tam giác vuông: hai dữ kiện', 'Right triangles: two facts', 22);
    cells.forEach(function (c) {
      var p = m.place(L0, c.cx - 42, c.cy + 22, 15, false);
      s += m.shape(L0, p, c.keys, false) + lab(c.cx, c.cy + 62, c.vi, c.en, 22);
    });
    /* trunk down the gap between the two columns, branches above each row: no line crosses a label */
    return S.card(s + '<path d="M200,60V216M100,84H300M100,84V96M300,84V96M100,216H300M100,216V224M300,216V224" fill="none" stroke="#94a3b8" stroke-width="3"/>', 356);
  }
  var figMap = mapFig();

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 1, CC BY 4.0; words and picture our own) ---------- */
  /* check what-if: right triangles MNP (at M) and XYZ (at X); MN = XY = 80 px, MP = XZ = 110 px, so ∠P = ∠Z = atan(80 / 110) ≈ 36°.
     Only the leg MN = XY and the opposite angles P, Z are marked; ∠N, ∠Y stay blank (that is the step to find). */
  var figOppAngle = S.card((function () {
    function one(x0, names, cls) {
      var R = [x0, 172], N = [x0 + 80, 172], P = [x0, 62], s = '';
      s += '<polygon class="' + cls + '" points="' + [R, N, P].map(function (v) { return v.join(','); }).join(' ') + '" fill="#ccfbf1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="M' + x0 + ',158 H' + (x0 + 14) + ' V172" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
      s += '<line x1="' + (x0 + 40) + '" y1="164" x2="' + (x0 + 40) + '" y2="180" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>';
      var a = Math.atan2(80, 110), r = 30;   // arc at P between PM (straight down) and PN
      s += '<path d="M' + x0 + ',' + (62 + r) + ' A' + r + ',' + r + ' 0 0 0 ' + (x0 + r * Math.sin(a)).toFixed(1) + ',' + (62 + r * Math.cos(a)).toFixed(1) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>';
      s += lab(x0 - 14, 194, names[0], names[0], 20) + lab(x0 + 94, 194, names[1], names[1], 20) + lab(x0, 50, names[2], names[2], 20);
      return s;
    }
    return one(40, ['M', 'N', 'P'], 'tri-mnp') + one(232, ['X', 'Y', 'Z'], 'tri-xyz');
  })(), 220);

  KL.registerLesson({
    id: 'm7-right-triangle-congruence', version: 6, minutes: 30,
    summary: q('Tam giác vuông đã có sẵn một góc 90°, nên chỉ cần hai dữ kiện nữa là kết luận bằng nhau. Bộ nào đủ?',
      'A right triangle already gives a 90° angle, so two more facts can be enough. Which pairs work?'),
    terms: [
      q('tam giác vuông', 'right triangle', q('tam giác có một góc 90°', 'a triangle with one 90° corner')),
      q('cạnh góc vuông', 'leg of a right triangle'),
      q('cạnh huyền', 'hypotenuse', q('cạnh đối diện góc vuông', 'the side facing the right angle')),
      q('góc nhọn kề cạnh', 'adjacent acute angle'),
      q('góc nhọn đối diện cạnh', 'opposite acute angle'),
      q('cạnh huyền – góc nhọn', 'hypotenuse–acute angle'),
      q('cạnh huyền – cạnh góc vuông', 'hypotenuse–leg'),
      q('hai tam giác vuông bằng nhau', 'congruent right triangles')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cạnh huyền – cạnh góc vuông: trường hợp riêng của tam giác vuông', en: 'Hypotenuse–leg: the special right-triangle case' },
        url: 'https://www.youtube.com/watch?v=4SeSLxPpsr8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Hai cạnh góc vuông, cạnh góc vuông và góc nhọn kề', en: 'Two legs, or a leg and the next acute angle' },
        url: 'https://www.youtube.com/watch?v=bt2Pt-TBg2U' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Cô giáo chữa bài chứng minh tam giác vuông bằng nhau', en: 'A teacher works through right-triangle proofs' },
        url: 'https://www.youtube.com/watch?v=kJEpm00hS2M' },
      video('vi', 'Các trường hợp bằng nhau của tam giác vuông', 'Congruent right triangles (Vietnamese)', 'toán 7 bài 15 các trường hợp bằng nhau của tam giác vuông kết nối tri thức'),
      video('en', 'Right triangle congruence: hypotenuse-leg and hypotenuse-angle', 'Right triangle congruence: hypotenuse-leg and hypotenuse-angle', 'right triangle congruence HL leg hypotenuse acute angle'),
      video('en', 'Why two sides and a non-included angle can fail', 'Why two sides and a non-included angle can fail', 'why SSA is not a congruence theorem right triangle')
    ],
    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Buổi chiều, hai chiếc cột sắt cao bằng nhau dựng thẳng cạnh nhau. Bóng chúng đổ dài trên sân.', 'In the late afternoon two iron poles of equal height stand upright side by side, their shadows stretching across the yard.'),
        figure: pic(figHook, 'Hai tam giác vuông tạo bởi cột và bóng; cạnh cột có hai vạch bằng nhau, góc ở đỉnh cột tô đỏ, tia nắng nét đứt đi qua đỉnh cột tới mút bóng.', 'Two right triangles made by poles and their shadows; the poles carry matching marks, the top angles are shaded, dashed sun rays pass the pole tops to the shadow tips.'),
        prompt: q('Hai cột cao bằng nhau thì bóng của chúng có dài bằng nhau không?', 'If the poles are the same height, are their shadows the same length too?'),
        options: [
          { text: q('Bằng nhau.', 'The same length.') },
          { text: q('Cột nào nhận nắng xiên hơn thì bóng dài hơn.', 'Whichever pole catches more slanted sunlight.') }
        ],
        answer: 0,
        reveal: q('Mỗi cột cùng bóng của nó là hai cạnh góc vuông của một tam giác vuông. Hai tam giác này có cạnh cột bằng nhau và góc nhọn kề cạnh ấy bằng nhau nên chúng bằng nhau, suy ra hai bóng bằng nhau. Chỉ nói "hai cột cao bằng nhau" thì chưa đủ: còn phải có góc nắng bằng nhau.', 'Each pole with its shadow forms two legs of a right triangle. The two triangles share an equal leg and an equal adjacent acute angle, so they are congruent and the shadows match. Saying only "the poles are equal" is not enough: the sun angle must match too.')
      },
      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con bật hai chip dữ kiện. Máy dựng tam giác thứ hai đúng theo dữ kiện ấy và ghi số đo thật dưới hình. Con đoán hình nào trùng nhau trước khi bấm.', 'Switch on two fact chips. The app builds the second triangle from exactly those facts and prints the real lengths below. Guess which shapes match before clicking.'),
        widget: 'm7-right-triangle-congruence/bench',
        tasks: [
          { id: 'two', auto: true, text: q('Bật hai chip dữ kiện bất kì và đọc nhận xét của máy.', 'Switch on two fact chips and read the verdict.') },
          { id: 'fail', auto: true, text: q('Tìm một bộ dữ kiện máy báo chưa đủ, rồi so số đo hai hình.', 'Find a set the app calls not enough, then compare the two lengths.') },
          { id: 'turn', auto: true, text: q('Bấm Xoay tam giác thứ hai. Có độ dài cạnh nào đổi không?', 'Press Turn the second triangle. Does any side length change?') }
        ]
      },
      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Góc vuông có sẵn', 'The free right angle'), items: [
            tile(figOne, 'Tam giác ABC vuông tại A, ô vuông nhỏ báo hiệu góc 90° ở đỉnh A.', 'Triangle ABC right-angled at A, with a small square marking the 90° corner.', 'Tam giác vuông đã có sẵn góc 90° ở đỉnh A.', 'A right triangle already gives a 90° angle at A.'),
            tile(figGgv, 'Hai tam giác vuông: AB bằng A\'B\' (một vạch), AC bằng A\'C\' (hai vạch).', 'Two right triangles: AB equals A\'B\' (one mark) and AC equals A\'C\' (two marks).', 'Thêm hai cạnh góc vuông thành bộ c.g.c, góc vuông nằm xen giữa.', 'Two legs plus the angle between them make a SAS set.'),
            tile(figGvKe, 'Hai tam giác vuông có cạnh AB bằng nhau và góc B tô tím bằng nhau.', 'Two right triangles with equal AB and equal shaded angles at B.', 'Cạnh góc vuông và góc nhọn kề: vẫn đủ bộ g.c.g.', 'A leg and its adjacent angle still complete an ASA set.')
          ] },
          { type: 'callout', kind: 'myth', text: q('**Lúc nào cũng phải kiểm tra ba thứ.** Tam giác vuông đã biết một góc, nên chỉ cần **hai** dữ kiện nữa. Với tam giác thường thì ba dữ kiện là bắt buộc.', '**You always have to check three things.** A right triangle already gives one angle, so only **two** more facts are needed. A general triangle really needs three.') },
          { type: 'chain', title: q('Hai trường hợp có cạnh huyền', 'Two cases with the hypotenuse'), items: [
            tile(figHuyenGon, 'Hai tam giác vuông có cạnh huyền ba vạch bằng nhau và góc nhọn B, B\' tô tím.', 'Two right triangles with equal hypotenuses (three marks) and shaded angles at B and B\'.', 'Cạnh huyền và góc nhọn: góc nhọn kia bằng 90° trừ đi, trở về g.c.g.', 'Hypotenuse and an acute angle: the other angle is 90° minus it, so ASA applies.'),
            tile(figHuyenGV, 'Hai tam giác vuông có cạnh huyền ba vạch và cạnh góc vuông AB một vạch.', 'Two right triangles with three marks on the hypotenuse and one mark on leg AB.', 'Cạnh huyền và cạnh góc vuông: SGK thừa nhận định lí này.', 'Hypotenuse and a leg: the textbook accepts this theorem.')
          ] },
          { type: 'figure', svg: figFailHyp,
            alt: q('Hai tam giác vuông cùng cạnh huyền 5 cm: hình trái cao, hình phải bè.', 'Two right triangles sharing a 5 cm hypotenuse: one tall, one flat.'),
            caption: q('Cùng cạnh huyền mà hai cạnh góc vuông khác hẳn nhau.', 'Same hypotenuse, completely different legs.') },
          { type: 'callout', kind: 'myth', text: q('**Chỉ cần cạnh huyền bằng nhau.** Hai tam giác ở hình trên cùng có cạnh huyền 5 cm nhưng cặp cạnh góc vuông là 4 cm; 3 cm và 4,5 cm; khoảng 2,2 cm. Chúng không chồng khít.', '**Matching hypotenuses are enough.** The two triangles above share a 5 cm hypotenuse, yet their legs are 4 cm; 3 cm versus 4.5 cm; about 2.2 cm. They cannot fit.') },
          { type: 'check', question: ask('c-hg', 'explain', '△ABC vuông tại A và △DEF vuông tại D có BC = EF, góc B = góc E. Vì sao hai tam giác bằng nhau?', 'Triangles ABC and DEF are right-angled at A and D, with BC = EF and angle B = E. Why are they congruent?', [
            option('Cạnh huyền BC = EF và góc B = góc E.', 'Hypotenuse BC = EF and angle B = E.', 'Đúng trường hợp cạnh huyền – góc nhọn.', 'This is exactly the hypotenuse–acute angle case.', true),
            option('Cả hai tam giác đều có góc vuông.', 'Both triangles have a right angle.', 'Góc vuông tam giác nào cũng có, tự nó không làm hai tam giác bằng nhau.', 'Every right triangle has one; on its own it proves nothing.'),
            option('BC và EF đều là cạnh dài nhất.', 'BC and EF are the longest sides.', 'Biết cạnh nào dài nhất chỉ là thứ tự, chưa phải cặp bằng nhau.', 'Knowing the longest side is only an ordering, not an equality.')
          ], 'Đọc xem dữ kiện đã cho chạm tới những yếu tố nào của hai tam giác.', 'Check which elements of the two triangles the givens actually touch.',
            pic(figCheckHg, 'Tam giác ABC vuông tại A và DEF vuông tại D: BC và EF ba vạch, góc B và góc E tô tím.', 'Triangle ABC right-angled at A and DEF at D: three marks on BC and EF, shaded angles at B and E.')) },
          { type: 'check', question: ask('m7-rtc-chk-whatif-opposite-angle', 'what-if', 'ΔMNP vuông tại M và ΔXYZ vuông tại X có MN = XY. Thay NP = YZ bằng góc nhọn đối diện ∠P = ∠Z, hai tam giác còn bằng nhau không?', 'Right triangles MNP (at M) and XYZ (at X) have equal legs MN = XY. If NP = YZ is replaced by opposite acute angles ∠P = ∠Z, are they still congruent?', [
            option('Vẫn bằng nhau vì suy ra được ∠N = ∠Y.', 'Still congruent, since ∠N equals ∠Y.', 'Đúng. Vì ∠N = 90° − ∠P = 90° − ∠Z = ∠Y, hai tam giác có cạnh góc vuông MN = XY và góc nhọn kề ∠N = ∠Y bằng nhau.', 'Right. In right triangles, ∠N = 90° − ∠P = 90° − ∠Z = ∠Y, giving equal legs MN = XY and equal adjacent acute angles ∠N = ∠Y.', true),
            option('Không, vì góc P không kề với cạnh MN.', 'No, since angle P is not next to MN.', 'Góc P không kề cạnh MN, nhưng trong tam giác vuông biết góc P có tìm được góc nhọn kề MN không?', 'Angle P is not adjacent to MN, but in a right triangle, can you find the acute angle next to MN from angle P?'),
            option('Chỉ bằng nhau khi góc P đúng bằng 30°.', 'Only congruent if angle P equals 30°.', 'Hệ thức ∠N = 90° − ∠P đúng với mọi góc nhọn P bất kì, không riêng gì 30°.', 'The relation ∠N = 90° − ∠P holds for every acute angle P, not only 30°.')
          ], 'Vì ∠P = ∠Z nên góc nhọn còn lại ∠N = 90° − ∠P = 90° − ∠Z = ∠Y. Cùng với MN = XY, hai tam giác vuông bằng nhau theo cạnh góc vuông – góc nhọn kề.', 'Since ∠P = ∠Z, we get ∠N = 90° − ∠P = 90° − ∠Z = ∠Y. With MN = XY, the right triangles are congruent by leg and adjacent acute angle.',
            pic(figOppAngle, 'Hai tam giác vuông MNP (tại M) và XYZ (tại X) đánh dấu cạnh góc vuông MN bằng XY và góc nhọn đối diện P bằng Z.', 'Right triangles MNP (at M) and XYZ (at X) marked with equal legs MN and XY and equal opposite acute angles P and Z.')) }
        ]
      },
      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: pic(figMap, 'Bốn ô, mỗi ô một tam giác vuông nhỏ mang dấu của trường hợp tương ứng.', 'Four cells, each a small right triangle carrying the marks of its case.'),
        keyPoints: [
          tile(figOne, 'Tam giác vuông có ô vuông tại đỉnh A.', 'A right triangle with the small square at A.', 'Góc vuông có sẵn, thêm hai dữ kiện.', 'The right angle is free: two facts finish it.'),
          tile(figGgv, 'Hai cặp cạnh góc vuông được đánh vạch.', 'Both pairs of legs are marked.', 'Hai cạnh góc vuông ⇒ bằng nhau.', 'Two legs matching means congruent.'),
          tile(figHuyenGon, 'Cạnh huyền ba vạch, góc nhọn tô tím.', 'Three marks on the hypotenuse, purple angle.', 'Cạnh huyền và góc nhọn ⇒ bằng nhau.', 'Hypotenuse with an acute angle works.'),
          tile(figHuyenGV, 'Cạnh huyền ba vạch, cạnh góc vuông một vạch.', 'Hypotenuse three marks, one leg one mark.', 'Cạnh huyền và cạnh góc vuông ⇒ bằng nhau.', 'Hypotenuse with a leg works as well.'),
          tile(figFailHyp, 'Hai tam giác vuông cùng cạnh huyền, hình khác nhau.', 'Same hypotenuse, two different shapes.', 'Một cạnh huyền thôi thì chưa đủ.', 'A hypotenuse alone decides nothing.'),
          tile(figFailAngles, 'Tam giác 4;3;5 cạnh bên tam giác 8;6;10 gấp đôi.', 'A 4;3;5 triangle beside an 8;6;10 triangle, twice as big.', 'Hai góc nhọn bằng nhau chưa cố định kích thước.', 'Equal angles never fix the size.')
        ],
        links: [
          { lesson: 'm7-congruent-triangles', note: q('Ba trường hợp đầu chính là c.g.c và g.c.g của bài trước áp vào tam giác có sẵn góc vuông. Tổng ba góc 180° (cũng ở bài đó) cho hai góc nhọn cộng lại 90°.', 'The first three cases are SAS and ASA from that lesson applied to a triangle with a free right angle. Its angle sum of 180° makes the two acute angles total 90°.') },
          { lesson: 'm7-angles', note: q('Tia phân giác của một góc học ở bài đó; thẻ ôn cuối bài dùng hai tam giác vuông để chứng minh điểm trên tia phân giác cách đều hai cạnh của góc.', 'The bisector ray of an angle comes from that lesson; the last review card uses two right triangles to prove a point on it is equally far from both arms.') }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: { questions: [
        ask('p-name', 'explain', '△MNP vuông tại M và △XYZ vuông tại X có NP = YZ, MN = XY. Dùng trường hợp nào?', 'Right triangles MNP (right angle at M) and XYZ (right angle at X) have NP = YZ and MN = XY. Which case applies?', [
          option('Cạnh huyền NP = YZ và cạnh góc vuông MN = XY.', 'Hypotenuse NP = YZ and leg MN = XY.', 'NP và YZ đối diện góc vuông nên là cạnh huyền; MN và XY là cạnh góc vuông.', 'NP and YZ face the right angles, so they are hypotenuses; MN and XY are legs.', true),
          option('Cạnh huyền NP = YZ và cặp góc nhọn ∠N = ∠Y.', 'Hypotenuse NP = YZ and angles N, Y.', 'Đề bài chưa cho cặp góc nhọn nào bằng nhau.', 'No pair of acute angles is given.'),
          option('Hai cặp cạnh góc vuông NP = YZ và MN = XY.', 'The two leg pairs NP = YZ, MN = XY.', 'NP đối diện góc vuông M nên là cạnh huyền, không phải cạnh góc vuông.', 'NP faces the right angle at M, so it is the hypotenuse, not a leg.')
        ], 'Cạnh đối diện góc vuông là cạnh huyền; hai cạnh còn lại là cạnh góc vuông.', 'The side facing the right angle is the hypotenuse; the other two are legs.',
          pic(figNameMNP, 'Tam giác MNP vuông tại M và XYZ vuông tại X: NP và YZ ba vạch, MN và XY một vạch.', 'Triangle MNP right-angled at M and XYZ at X: three marks on NP and YZ, one mark on MN and XY.')),
        ask('p-hyp', 'find-error', 'Nam nói: "Hai tam giác vuông có cạnh huyền bằng nhau thì bằng nhau vì cạnh huyền là cạnh dài nhất." Bạn ấy sai chỗ nào?', 'Nam says: "Right triangles with equal hypotenuses are congruent because the hypotenuse is the longest side." Where is he wrong?', [
          option('Một cặp cạnh bằng nhau là chưa đủ.', 'One pair of equal sides is not enough.', 'Cạnh huyền 5 cm có thể đi với hai cạnh 4 cm và 3 cm, cũng có thể đi với 4,8 cm và 1,4 cm.', 'A 5 cm hypotenuse can go with sides of 4 cm and 3 cm, or with 4.8 cm and 1.4 cm.', true),
          option('Cạnh huyền không phải cạnh dài nhất.', 'The hypotenuse is not the longest side.', 'Ngược lại, cạnh huyền đối diện góc vuông nên luôn dài nhất.', 'The opposite: facing the right angle, it is always longest.'),
          option('Phải nói rõ góc vuông ở đỉnh nào.', 'He must name the right-angle vertex.', 'Đã là tam giác vuông thì cạnh huyền luôn đối diện góc vuông.', 'In any right triangle the hypotenuse faces the right angle.')
        ], 'Một dữ kiện độ dài chỉ cắt được vài khả năng, vẫn còn vô số cặp cạnh góc vuông cùng cạnh huyền.', 'One length still leaves many leg pairs sharing that hypotenuse.',
          pic(figFailHyp, 'Hai tam giác vuông cùng cạnh huyền nhưng cạnh góc vuông khác nhau.', 'Two right triangles with the same hypotenuse and different legs.')),
        ask('p-role', 'what-if', '△ABC vuông tại A có AB = 3 cm, BC = 5 cm. △DEF vuông tại D có DE = 3 cm, DF = 5 cm. Hai tam giác có bằng nhau không?', 'Triangle ABC is right-angled at A with AB = 3 cm, BC = 5 cm. Triangle DEF is right-angled at D with DE = 3 cm, DF = 5 cm. Are they congruent?', [
          option('Không, △DEF có cạnh 5 cm là cạnh góc vuông.', 'No, 5 cm is hypotenuse in ABC, leg in DEF.', 'Cạnh huyền △DEF phải lớn hơn 5 cm, còn cạnh huyền △ABC đúng bằng 5 cm.', 'DEF\'s hypotenuse must beat 5 cm while ABC\'s is exactly 5 cm.', true),
          option('Có, vì cả hai hình đều có cạnh 3 cm và 5 cm.', 'Yes, both triangles have sides 3 cm and 5 cm.', 'Hai số đó giữ vai trò khác nhau nên tam giác khác nhau.', 'The same numbers in different roles give different triangles.'),
          option('Có, vì cả hai tam giác này đều có góc vuông.', 'Yes, because both triangles are right-angled.', 'Góc vuông giống nhau nhưng độ dài chưa cùng vai trò.', 'The right angles match, yet the lengths do not play the same part.')
        ], 'Trong tam giác vuông, cạnh huyền dài hơn mỗi cạnh góc vuông. Đổi vai trò của cạnh 5 cm là đổi tam giác.', 'In a right triangle the hypotenuse beats every leg. Moving 5 cm from hypotenuse to leg changes the triangle.',
          pic(figRole, 'Tam giác ABC vuông tại A ghi 3, 4, 5; tam giác DEF vuông tại D có DE ghi 3, DF ghi 5, EF ghi dấu hỏi.', 'Triangle ABC right-angled at A is marked 3, 4, 5; triangle DEF right-angled at D has DE = 3, DF = 5 and a question mark on EF.')),
        Object.assign(ask('p-connect', 'connect', 'Bài trước cần hai góc và cạnh xen giữa (g.c.g). Vì sao ở tam giác vuông, một cạnh góc vuông và góc nhọn kề đã đủ?', 'The previous lesson needed two angles and the side between them. Why is one leg plus its adjacent angle already enough here?', [
          option('Vì góc vuông ở đầu kia là góc thứ hai.', 'The right angle at its other end is the second angle.', 'Cạnh AB có hai đầu: A là góc vuông, B là góc nhọn đã cho.', 'Side AB runs from A, the right angle, to B, the given angle.', true),
          option('Vì mọi tam giác vuông đều bằng nhau.', 'All right triangles are congruent to each other.', 'Tam giác vuông to nhỏ rất khác nhau.', 'Right triangles come in many sizes.'),
          option('Vì góc nhọn kề luôn bằng một số cố định.', 'The acute angle next to a leg always has a fixed size.', 'Góc nhọn kề có thể nhận nhiều số đo khác nhau từ lớn hơn 0° đến nhỏ hơn 90°.', 'That acute angle can take any measure between 0° and 90°.')
        ], 'Góc vuông cho sẵn nên cạnh góc vuông tự động nằm giữa hai góc đã biết.', 'The right angle is free, so the leg already lies between two known angles.'), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 424\" role=\"img\" aria-label=\"Sơ đồ nối trường hợp g.c.g của tam giác thường với tam giác vuông\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Trường hợp g.c.g</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: ASA congruence</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Cần 2 góc + cạnh xen giữa</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Needs 2 angles + the side between</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Tam giác thường chưa biết góc</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"190\" font-size=\"22\">nào</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"213\" font-size=\"18\">General triangles need 2 angles</text></g><path d=\"M200,237 L200,265 M193,256 L200,265 L207,256\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"271\" width=\"372\" height=\"139\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"305\" font-size=\"22\">Tam giác vuông</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"18\">Right triangles</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"364\" font-size=\"24\">Góc thứ hai ở đâu?</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"390\" font-size=\"19\">Where is the second angle?</text></g></svg>", alt: {"vi":"Khung trên: trường hợp g.c.g cần hai góc và cạnh xen giữa. Khung dưới: ở tam giác vuông, góc thứ hai ở đâu?","en":"Top box: ASA needs two angles and the side between. Bottom box: in a right triangle, where is the second angle?"} } }),
        ask('p-angle', 'compute', '△ABC vuông tại A có góc B = 55°. Góc C bằng bao nhiêu?', 'Triangle ABC is right-angled at A with angle B = 55°. What is angle C?', [
          option('35°', '35°', 'Hai góc nhọn của tam giác vuông cộng lại 90°.', 'The two acute angles of a right triangle total 90°.', true),
          option('125°', '125°', 'Lấy 180° − 55° là quên trừ góc vuông.', 'Subtracting only from 180° forgets the right angle.'),
          option('55°', '55°', '55° là số đo góc B. Đề hỏi góc C, góc nhọn còn lại.', '55° is angle B. The question asks for angle C, the other acute angle.')
        ], 'Tổng ba góc bằng 180°; trừ góc vuông 90° thì hai góc nhọn còn lại 90°.', 'The three angles total 180°; remove the 90° corner and 90° is left for the two acute angles.'),
        ask('p-turn', 'predict', '△ABC vuông tại A bằng △A\'B\'C\' vuông tại A\' theo cạnh huyền – góc nhọn. Xoay △A\'B\'C\' đi rồi mới so sánh thì sao?', 'Right triangles ABC and A\'B\'C\' are congruent by hypotenuse–acute angle. What if you turn the second triangle before comparing?', [
          option('Vẫn bằng nhau: xoay không đổi số đo.', 'Still congruent: turning keeps every measure.', 'Xoay chỉ đổi hướng đặt hình, các yếu tố bằng nhau còn nguyên.', 'Rotation only changes direction; the matching parts stay equal.', true),
          option('Không còn bằng nhau vì góc đã đổi hướng.', 'No longer congruent because the angle turned.', 'Số đo góc không phụ thuộc hướng đặt tam giác.', 'An angle measure does not depend on which way the triangle points.'),
          option('Phải đo lại cạnh huyền mới kết luận được.', 'You must measure the hypotenuse again.', 'Độ dài cạnh huyền giữ nguyên khi xoay hình.', 'The hypotenuse keeps its length under rotation.')
        ], 'Bằng nhau là quan hệ giữa hai hình, không phụ thuộc cách tam giác được đặt xoay về phía nào.', 'Congruence compares shapes, not the direction each one happens to face.'),
        ask('p-lan', 'find-error', '△ABC vuông tại A có ∠B = 30°. Lan viết: ∠C = 180° − 30° = 150°. Lan sai ở đâu?', 'Triangle ABC has a right angle at A and ∠B = 30°. Lan writes ∠C = 180° − 30° = 150°. What is her mistake?', [
          option('Lan quên góc vuông, ∠C = 60°.', 'She forgot the right angle: ∠C = 60°.', 'Ba góc 90°, 30° và ∠C cộng lại 180°, nên ∠C = 90° − 30° = 60°.', 'The angles 90°, 30° and ∠C total 180°, so ∠C = 90° − 30° = 60°.', true),
          option('Lan đúng, tổng ba góc là 180°.', 'She is right: the angles total 180°.', 'Thử lại: 90° + 30° + 150° = 270°, vượt 180°. Lan chưa tính góc vuông.', 'Check: 90° + 30° + 150° = 270°, more than 180°. She left out the right angle.'),
          option('Phải cộng: ∠C = 90° + 30° = 120°.', 'She should add: ∠C = 90° + 30° = 120°.', 'Cộng thêm làm ∠C thành góc tù. Góc còn lại của tam giác vuông luôn nhọn, phải lấy 90° trừ đi.', 'Adding makes ∠C obtuse. The other angle of a right triangle is always acute: subtract from 90°.')
        ], 'Hai góc nhọn của tam giác vuông phụ nhau: ∠B + ∠C = 90°.', 'The two acute angles of a right triangle add up to 90°: ∠B + ∠C = 90°.',
          pic(figLan, 'Tam giác ABC vuông tại A, góc B ghi 30°, góc C ghi dấu hỏi.', 'Right triangle ABC at A, with angle B marked 30° and a question mark at C.')),
        ask('p-half', 'what-if', 'Nếu hai góc nhọn của một tam giác vuông bằng nhau thì mỗi góc bằng bao nhiêu?', 'What if the two acute angles of a right triangle are equal? How big is each one?', [
          option('45°', '45°', 'Hai góc bằng nhau chia đều 90°.', 'Two equal angles share 90° equally.', true),
          option('135°', '135°', 'Lấy (180° + 90°) : 2 là cộng góc vuông thay vì trừ đi. Góc nhọn phải nhỏ hơn 90°.', '(180° + 90°) : 2 adds the right angle instead of taking it away. An acute angle must be under 90°.'),
          option('90°', '90°', 'Thêm hai góc 90° nữa thì tổng ba góc là 270°.', 'Two more 90° angles would make the total 270°.'),
          option('30°', '30°', '30° + 30° = 60°, còn thiếu 30° mới đủ 90°.', '30° + 30° = 60°, still 30° short of 90°.')
        ], 'Hai góc nhọn cộng lại 90°. Bằng nhau thì mỗi góc là 90° : 2 = 45°.', 'The acute angles total 90°. If equal, each is 90° : 2 = 45°.',
          pic(figHalf, 'Tam giác vuông tại A có hai cạnh góc vuông bằng nhau, hai góc nhọn B và C ghi dấu hỏi.', 'Right triangle at A with equal legs and question marks at the acute angles B and C.'))
      ] },
      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Ngoài sân và trong nhà có nhiều tam giác vuông giấu kín: cột, thang, nẹp giá sách, vì kèo mái. Đo hai yếu tố là so được chúng.', 'Yards and houses hide right triangles: poles, ladders, shelf braces, roof trusses. Two measurements are enough to compare them.'),
        figure: pic(figLadder, 'Hai cái thang tựa vào hai bức tường, đầu trên cao như nhau, thang dài bằng nhau, góc ở chân thang tô tím có dấu hỏi.', 'Two ladders lean on two walls, tops at the same height, ladders equally long, with questioned angles shaded at their feet.'),
        questions: [
          ask('a-ladder', 'real-world', 'Hai cái thang dài bằng nhau tựa vào tường sao cho đầu trên cao như nhau. Góc ở chân thang có bằng nhau không?', 'Two ladders of equal length lean on walls with their tops at the same height. Are the angles at their feet equal?', [
            option('Bằng nhau, theo cạnh huyền – cạnh góc vuông.', 'Equal, by hypotenuse–leg.', 'Thang là cạnh huyền, chiều cao chỗ dựa là cạnh góc vuông.', 'The ladder is the hypotenuse and the wall height is a leg.', true),
            option('Chưa kết luận được vì chưa đo góc ở đầu trên.', 'Not decided until the top angle is measured.', 'Hai dữ kiện đã đủ nên không cần đo thêm góc nào.', 'Two facts already finish the test, so no extra angle is needed.'),
            option('Không bằng nhau vì hai thang đặt ở hai chỗ khác nhau.', 'Unequal since the ladders stand in different places.', 'Vị trí và hướng đặt không làm đổi số đo góc.', 'Position and direction never change an angle measure.')
          ], 'Hai tam giác vuông có cạnh huyền và một cạnh góc vuông bằng nhau nên bằng nhau, suy ra hai góc tương ứng ở chân thang bằng nhau.', 'Equal hypotenuse and leg make the triangles congruent, so the matching foot angles are equal.'),
          ask('a-shelf', 'what-if', 'Giá sách có thanh nẹp chéo dài 25 cm tựa vào tường. Nếu vẫn dùng thanh 25 cm nhưng dời chân nẹp ra xa tường hơn thì góc nẹp tạo với tường thay đổi không?', 'A shelf has a 25 cm diagonal brace against the wall. Keeping a 25 cm brace but sliding its foot farther out, does the angle with the wall change?', [
            option('Thay đổi, vì cạnh góc vuông đứng ngắn lại.', 'It changes, as the vertical leg shortens.', 'Cạnh huyền giữ nguyên mà một cạnh góc vuông đổi thì tam giác đổi.', 'The hypotenuse stays but a leg changes, so the triangle changes.', true),
            option('Không thay đổi vì thanh nẹp vẫn dài 25 cm.', 'It stays, since the brace is still 25 cm.', 'Một cạnh huyền bằng nhau không giữ được hình dạng.', 'An equal hypotenuse alone cannot hold the shape.'),
            option('Không thay đổi vì tường luôn thẳng đứng.', 'It stays, since the wall stays vertical.', 'Tường thẳng đứng chỉ cho góc vuông, góc ở nẹp vẫn đổi theo chân nẹp.', 'A vertical wall only supplies the right angle; the brace angle still moves.')
          ], 'Cần thêm một dữ kiện nữa, một cạnh góc vuông hoặc một góc nhọn, thì hình mới cố định.', 'One more fact, a leg or an acute angle, is needed to fix the shape.',
            pic(figFailHyp, 'Hai tam giác vuông cùng cạnh huyền, độ cao và độ rộng khác nhau.', 'Two right triangles with the same hypotenuse but different heights and widths.')),
          ask('a-lean', 'real-world', 'Một cái thang dựa vào bức tường thẳng đứng, tạo với mặt đất góc 65°. Thang tạo với tường góc bao nhiêu độ?', 'A ladder leans on an upright wall and makes a 65° angle with the ground. What angle does it make with the wall?', [
            option('25°', '25°', 'Tường, đất và thang tạo tam giác vuông ở chân tường: 90° − 65° = 25°.', 'Wall, ground and ladder make a right triangle at the foot of the wall: 90° − 65° = 25°.', true),
            option('115°', '115°', '180° − 65° là quên góc vuông giữa tường và mặt đất.', '180° − 65° forgets the right angle between wall and ground.'),
            option('65°', '65°', 'Hai góc nhọn chỉ bằng nhau khi mỗi góc là 45°.', 'The two acute angles are equal only when each is 45°.'),
            option('155°', '155°', 'Cộng 90° + 65° cho góc tù. Góc ở đầu thang là góc nhọn.', 'Adding 90° + 65° gives an obtuse angle. The angle at the top is acute.')
          ], 'Góc ở đất và góc ở tường là hai góc nhọn của một tam giác vuông, nên cộng lại 90°.', 'The angles at the ground and at the wall are the acute angles of a right triangle, so they total 90°.',
            pic(figLean, 'Thang BC dựa vào tường AC; góc ở chân thang B ghi 65°, góc ở đầu thang C ghi dấu hỏi.', 'Ladder BC against wall AC; the angle at the foot B is 65°, the angle at the top C is a question mark.')),
          ask('a-card', 'real-world', 'Minh muốn cắt một miếng bìa hình tam giác vuông có hai góc nhọn 50° và 50°. Minh có cắt được không?', 'Minh wants to cut a right-triangle card whose two acute angles are 50° and 50°. Can he?', [
            option('Không, hai góc nhọn phải cộng lại 90°.', 'No, the acute angles must total 90°.', '50° + 50° = 100°. Thêm góc vuông thì tổng là 190°, không thành tam giác.', '50° + 50° = 100°. With the right angle the total is 190°, so there is no triangle.', true),
            option('Được, vì 50° là góc nhọn.', 'Yes, because 50° is acute.', 'Mỗi góc nhọn là chưa đủ. Hai góc còn phải cộng lại đúng 90°.', 'Each being acute is not enough. Together they must make exactly 90°.'),
            option('Được, nếu miếng bìa đủ to.', 'Yes, if the card is big enough.', 'Phóng to miếng bìa không làm đổi số đo góc.', 'Making the card bigger does not change any angle.'),
            option('Không, vì hai góc nhọn không được bằng nhau.', 'No, the acute angles cannot be equal.', 'Hai góc nhọn bằng nhau vẫn được, khi đó mỗi góc là 45°. Lỗi ở chỗ tổng là 100°.', 'Equal acute angles are fine: each is then 45°. The problem is the total of 100°.')
          ], 'Trong tam giác vuông, ∠B + ∠C = 90°. Với 50° + 50° = 100° thì không có tam giác vuông nào như vậy.', 'In a right triangle ∠B + ∠C = 90°. Since 50° + 50° = 100°, no such right triangle exists.')
        ],
        mission: q('Đo chiều cao và bóng của hai vật dựng đứng ngoài sân cùng một lúc, rồi so hai tam giác vuông tạo thành.', 'Measure the height and the shadow of two upright objects outside at the same moment, then compare the two right triangles.')
      },
      /* 7 ---------------------------------------------------------------- */
      review: { cards: [
        { id: 'free-angle', front: q('Tam giác vuông cho sẵn dữ kiện nào mà không cần đo?', 'Which fact does a right triangle give for free?'), back: q('Góc vuông 90°, tức là đã biết sẵn một góc.', 'The 90° corner, so one angle is already known.'), figure: pic(figOne, 'Tam giác ABC vuông tại A.', 'Triangle ABC right-angled at A.') },
        { id: 'ggv', front: q('Hai cặp cạnh góc vuông bằng nhau thì kết luận gì?', 'What follows if both pairs of legs match?'), back: q('Hai tam giác vuông bằng nhau, theo c.g.c vì góc vuông xen giữa.', 'They are congruent by SAS, since the right angle lies between the legs.'), figure: pic(figGgv, 'Hai tam giác có hai cạnh góc vuông đánh vạch.', 'Two triangles with both legs marked.') },
        { id: 'hg', front: q('Vì sao cạnh huyền và một góc nhọn là đủ?', 'Why are the hypotenuse and one acute angle enough?'), back: q('Góc nhọn còn lại bằng 90° trừ đi góc đã cho, nên có ngay g.c.g.', 'The other acute angle is 90° minus the given one, so ASA applies at once.'), figure: pic(figHuyenGon, 'Cạnh huyền ba vạch, góc nhọn B và B\' tô tím.', 'Hypotenuses with three marks and shaded angles at B and B\'.') },
        { id: 'hgv', front: q('Cạnh huyền và một cạnh góc vuông bằng nhau thì sao?', 'And hypotenuse plus one leg?'), back: q('Hai tam giác vuông bằng nhau. SGK thừa nhận định lí này (trang in 78).', 'The triangles are congruent; the textbook accepts this theorem (printed page 78).'), figure: pic(figHuyenGV, 'Cạnh huyền ba vạch, cạnh góc vuông AB một vạch.', 'Hypotenuse with three marks, leg AB with one.') },
        { id: 'not-enough', front: q('Kể một bộ dữ kiện không đủ để hai tam giác vuông bằng nhau.', 'Name a set of facts that is not enough.'), back: q('Chỉ có cạnh huyền bằng nhau, hoặc chỉ có hai góc nhọn bằng nhau.', 'A matching hypotenuse alone, or matching acute angles alone.'), figure: pic(figFailAngles, 'Tam giác 4;3;5 đặt cạnh tam giác 8;6;10.', 'A 4;3;5 triangle beside an 8;6;10 triangle.') },
        { id: 'bisector', front: q('Vì sao điểm trên tia phân giác cách đều hai cạnh của góc?', 'Why is a point on a bisector equally far from both sides of the angle?'), back: q('Hai tam giác vuông có chung cạnh huyền OM và góc nhọn bằng nhau nên bằng nhau, suy ra MA = MB.', 'The two right triangles share hypotenuse OM and have equal acute angles, so MA = MB.'), figure: pic(figBisector, 'Điểm M trên tia phân giác, MA và MB vuông góc với hai cạnh của góc.', 'Point M on the bisector with MA and MB perpendicular to the two sides.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-right-triangle-congruence", {
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-rt-case-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi cặp tam giác vuông vào đúng trường hợp bằng nhau của tam giác vuông.",
     "en": "Sort each pair of right triangles into the matching congruence case."
    },
    "explain": {
     "vi": "Tam giác vuông đã có sẵn góc 90°, nên chỉ cần thêm hai yếu tố phù hợp (hai cạnh góc vuông, cạnh huyền – góc nhọn, hoặc cạnh huyền – cạnh góc vuông).",
     "en": "Right triangles already share a 90° angle, so two matching parts (two legs, hypotenuse–angle, or hypotenuse–leg) prove congruence."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Cạnh huyền – góc nhọn",
       "en": "Hypotenuse – acute angle"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Cạnh huyền – cạnh góc vuông",
       "en": "Hypotenuse – leg"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Hai cạnh góc vuông",
       "en": "Two legs"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Chung huyền, bằng một góc nhọn",
       "en": "Equal hypotenuse and acute angle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"18,112 18,38 86,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M27,112 L27,103 L18,103\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"56.4\" y1=\"70.9\" x2=\"47.6\" y2=\"79.1\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M86,112 L73.7,98.8 A18,18 0 0 0 68,112 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"112,112 112,38 180,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M121,112 L121,103 L112,103\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"150.4\" y1=\"70.9\" x2=\"141.6\" y2=\"79.1\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M180,112 L167.7,98.8 A18,18 0 0 0 162,112 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Hai tam giác vuông đánh dấu bằng nhau ở cạnh huyền và một góc nhọn.",
       "en": "Two right triangles with equal hypotenuse ticks and one equal acute angle."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai tam giác vuông có cạnh huyền và một góc nhọn bằng nhau thuộc trường hợp cạnh huyền – góc nhọn.",
       "en": "Equal hypotenuse and one acute angle give the hypotenuse – acute angle case."
      }
     },
     {
      "text": {
       "vi": "Hai thang bằng, cao bằng nhau",
       "en": "Equal ladders at same height"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"28\" y1=\"24\" x2=\"28\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"4\"/><line x1=\"28\" y1=\"36\" x2=\"84\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"4\"/><polyline points=\"30,104 40,104 40,114\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"50.3\" y1=\"79.1\" x2=\"61.7\" y2=\"70.9\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"114\" x2=\"92\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"118\" y1=\"24\" x2=\"118\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"4\"/><line x1=\"118\" y1=\"36\" x2=\"174\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"4\"/><polyline points=\"120,104 130,104 130,114\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"140.3\" y1=\"79.1\" x2=\"151.7\" y2=\"70.9\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"114\" x2=\"182\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"14\" y=\"82\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">h</text><text x=\"104\" y=\"82\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">h</text></svg>",
      "alt": {
       "vi": "Hai chiếc thang dài bằng nhau tựa vào tường ở cùng độ cao h.",
       "en": "Two equal-length ladders leaning against walls at the same height h."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Thang là cạnh huyền, chiều cao tường là cạnh góc vuông, nên dùng cạnh huyền – cạnh góc vuông.",
       "en": "The ladder is the hypotenuse and wall height is a leg, giving hypotenuse – leg."
      }
     },
     {
      "text": {
       "vi": "Bằng hai cạnh góc vuông",
       "en": "Two pairs of legs equal"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"18,112 18,38 86,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M27,112 L27,103 L18,103\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"24\" y1=\"75\" x2=\"12\" y2=\"75\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"49.5\" y1=\"106\" x2=\"49.5\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"54.5\" y1=\"106\" x2=\"54.5\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"112,112 112,38 180,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M121,112 L121,103 L112,103\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"118\" y1=\"75\" x2=\"106\" y2=\"75\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"143.5\" y1=\"106\" x2=\"143.5\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"148.5\" y1=\"106\" x2=\"148.5\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Hai tam giác vuông đánh dấu bằng nhau ở cả hai cặp cạnh góc vuông.",
       "en": "Two right triangles with both pairs of legs marked equal."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Hai cạnh góc vuông bằng nhau kèm góc vuông xen giữa là trường hợp hai cạnh góc vuông (c.g.c).",
       "en": "Two pairs of equal legs with the right angle between them give the two-legs case."
      }
     },
     {
      "text": {
       "vi": "Huyền 5 cm, một góc 35°",
       "en": "Hypotenuse 5 cm, angle 35°"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,114 28,24.4 156,114\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M28,100 L42,100 L42,114\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M128,114 A28,28 0 0 1 133.1,97.9\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"130\" y=\"50\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">5 cm</text><text x=\"82\" y=\"107\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">35°</text></svg>",
      "alt": {
       "vi": "Tam giác vuông ghi cạnh huyền 5 cm và góc nhọn 35 độ.",
       "en": "Right triangle labelled hypotenuse 5 cm and acute angle 35 degrees."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Biết cạnh huyền 5 cm và góc nhọn 35° là đủ điều kiện cạnh huyền – góc nhọn.",
       "en": "Matching 5 cm hypotenuse and 35° acute angle give hypotenuse – acute angle."
      }
     },
     {
      "text": {
       "vi": "Huyền 10 cm, cạnh vuông 6 cm",
       "en": "Hypotenuse 10 cm, leg 6 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"36,112 36,30 145.3,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M46,112 L46,102 L36,102\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"140\" y=\"56\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">10 cm</text><text x=\"18\" y=\"81\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">6</text></svg>",
      "alt": {
       "vi": "Tam giác vuông ghi cạnh huyền 10 cm và một cạnh góc vuông 6 cm.",
       "en": "Right triangle labelled hypotenuse 10 cm and one leg 6 cm."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Biết cạnh huyền 10 cm và một cạnh góc vuông 6 cm là trường hợp cạnh huyền – cạnh góc vuông.",
       "en": "Equal 10 cm hypotenuse and 6 cm leg fit the hypotenuse – leg case."
      }
     },
     {
      "text": {
       "vi": "Cạnh góc vuông 3 và 4",
       "en": "Legs 3 cm and 4 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"44,100 44,22 148,100\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M54,100 L54,90 L44,90\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"25\" y=\"71\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"96\" y=\"131\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">4 cm</text></svg>",
      "alt": {
       "vi": "Tam giác vuông ghi hai cạnh góc vuông dài 3 cm và 4 cm.",
       "en": "Right triangle labelled with two legs 3 cm and 4 cm."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Hai cặp cạnh góc vuông 3 cm và 4 cm bằng nhau là trường hợp hai cạnh góc vuông.",
       "en": "Equal legs of 3 cm and 4 cm match the two-legs case."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Hai tam giác vuông ΔABC (vuông tại A) và ΔDEF (vuông tại D) có ∠B = ∠E = 40° và ∠C = ∠F = 50°. Nam kết luận hai tam giác bằng nhau. Nam sai ở đâu?",
   "en": "Right triangles ΔABC (right at A) and ΔDEF (right at D) have ∠B = ∠E = 40° and ∠C = ∠F = 50°. Nam concludes they are congruent. Where is Nam wrong?"
  },
  "points": [
   {
    "vi": "Hai tam giác mới chỉ có ba cặp góc bằng nhau, chưa có cặp cạnh nào bằng nhau.",
    "en": "The two triangles only share three equal angles, with no equal side lengths."
   },
   {
    "vi": "Có thể phóng to hoặc thu nhỏ tam giác vuông mà vẫn giữ nguyên các góc 90°, 40°, 50°.",
    "en": "A right triangle can be scaled up or down while keeping angles 90°, 40°, and 50°."
   },
   {
    "vi": "Muốn kết luận bằng nhau, cần ít nhất một cặp cạnh tương ứng bằng nhau.",
    "en": "Congruence requires at least one pair of corresponding equal sides."
   }
  ],
  "model": {
   "vi": "Nam sai vì hai tam giác vuông chỉ có các góc bằng nhau (90°, 40°, 50°) chứ chưa có cạnh nào bằng nhau. Ta có thể vẽ hai chiếc ê-ke cùng góc 40°, 50° nhưng một chiếc to, một chiếc nhỏ; muốn bằng nhau phải có thêm ít nhất một cặp cạnh bằng nhau.",
   "en": "Nam is wrong because equal angles (90°, 40°, 50°) alone do not guarantee equal sizes. Two set squares can share those angles while one is bigger; congruence needs at least one pair of equal sides."
  },
  "explain": {
   "vi": "Để hai tam giác bằng nhau, luôn cần ít nhất một cặp cạnh tương ứng bằng nhau.",
   "en": "Congruent triangles always require at least one pair of corresponding sides to be equal."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"34,160 34,40.8 176,160\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polyline points=\"34,144 50,144 50,160\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"20\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"187\" y=\"170\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"20\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"60\" y=\"103\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">50°</text><text x=\"113\" y=\"148\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">40°</text><polygon points=\"230,160 230,40.8 372,160\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polyline points=\"230,144 246,144 246,160\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"216\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">D</text><text x=\"383\" y=\"170\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">E</text><text x=\"216\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">F</text><text x=\"256\" y=\"103\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">50°</text><text x=\"309\" y=\"148\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">40°</text><text x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">△ABC = △DEF ?</text></svg>",
   "alt": {
    "vi": "Hai tam giác vuông ABC (vuông tại A) và DEF (vuông tại D): góc B, E ghi 40 độ, góc C, F ghi 50 độ.",
    "en": "Right triangles ABC (right at A) and DEF (right at D): angles B, E marked 40°, angles C, F marked 50°."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */

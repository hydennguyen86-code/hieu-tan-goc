/* m9-cube-roots - Căn bậc ba và căn thức bậc ba (Toán 9 KNTT, Chương III, Bài 10).
 * Original text, problems and figures; textbook (SGK Toán 9 KNTT Tập 1, tr. 60-62) used only for scope, order and terminology.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#bfdbfe', orange: '#fed7aa', green: '#bbf7d0', purple: '#ddd6fe', yellow: '#fef3c7', grey: '#f1f5f9' };
  var M = '−';

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function dot(x, y, color, r, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 7) + '" fill="' + color + '" stroke="#fff" stroke-width="2"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l18,18 M' + (x + 18) + ',' + y + ' l-18,18" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>'; }

  /** Isometric cube SVG helper: optional n×n grid on each face. */
  function isoCube(cx, cy, side, n, cTop, cLeft, cRight, stroke) {
    var dx = side * 0.866, dy = side * 0.5;
    var top = [cx, cy - side], lt = [cx - dx, cy - dy], rt = [cx + dx, cy - dy],
        ctr = [cx, cy], lb = [cx - dx, cy + dy], rb = [cx + dx, cy + dy], bot = [cx, cy + side];
    function poly(pts, fill) {
      return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') +
        '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    var s = poly([top, rt, ctr, lt], cTop) + poly([lt, ctr, bot, lb], cLeft) + poly([ctr, rt, rb, bot], cRight);
    if (n && n > 1) {
      for (var i = 1; i < n; i++) {
        var f = i / n;
        s += seg(lt[0] + (top[0] - lt[0]) * f, lt[1] + (top[1] - lt[1]) * f, ctr[0] + (rt[0] - ctr[0]) * f, ctr[1] + (rt[1] - ctr[1]) * f, stroke, 1.1);
        s += seg(top[0] + (rt[0] - top[0]) * f, top[1] + (rt[1] - top[1]) * f, lt[0] + (ctr[0] - lt[0]) * f, lt[1] + (ctr[1] - lt[1]) * f, stroke, 1.1);
        s += seg(lt[0] + (ctr[0] - lt[0]) * f, lt[1] + (ctr[1] - lt[1]) * f, lb[0] + (bot[0] - lb[0]) * f, lb[1] + (bot[1] - lb[1]) * f, stroke, 1.1);
        s += seg(lt[0], lt[1] + side * f, ctr[0], ctr[1] + side * f, stroke, 1.1);
        s += seg(ctr[0] + (rt[0] - ctr[0]) * f, ctr[1] + (rt[1] - ctr[1]) * f, bot[0] + (rb[0] - bot[0]) * f, bot[1] + (rb[1] - bot[1]) * f, stroke, 1.1);
        s += seg(ctr[0], ctr[1] + side * f, rt[0], rt[1] + side * f, stroke, 1.1);
      }
    }
    return s;
  }

  /* Hook figure: cube box of volume 27 dm³, edge ? dm */
  var figHook = card(
    isoCube(120, 118, 66, 0, FILL.blue, '#93c5fd', '#60a5fa', BLUE) +
    F(120, 128, 'V = 27 dm³', INK, 18) +
    F(74, 198, '? dm', PURPLE, 22) +
    B(292, 74, 'Hộp lập phương', 'Cubic box', 19, INK) +
    F(292, 124, 'x³ = 27', PURPLE, 24) +
    B(292, 168, 'Cạnh x = ?', 'Edge x = ?', 19, PURPLE), 220);

  /* Why chain 1.1: 3×3×3 cube (27 unit cubes, edge 3) */
  var picCube3 = card(
    isoCube(118, 114, 68, 3, FILL.purple, '#c4b5fd', '#a78bfa', PURPLE) +
    F(72, 196, '3', PURPLE, 20) + F(164, 196, '3', PURPLE, 20) +
    F(294, 72, '3 × 3 × 3 = 27', INK, 20) +
    F(294, 120, '3³ = 27', BLUE, 24) +
    F(294, 168, '∛27 = 3', GREEN, 26), 220);

  /* Why chain 1.2: negative cube roots on number line −4..4 (x0 = 40, u = 40) */
  var picNegCube = (function () {
    var x0 = 40, u = 40, y = 114;
    var s = F(200, 34, '(' + M + '2)³ = ' + M + '8   ⇔   ∛(' + M + '8) = ' + M + '2', ORANGE, 19);
    s += seg(x0 - 10, y, x0 + 8 * u + 12, y, INK, 3) +
      '<path d="M' + (x0 + 8 * u + 18) + ',' + y + ' l-10,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = -4; v <= 4; v++) {
      var xv = x0 + (v + 4) * u;
      s += seg(xv, y - 7, xv, y + 7, INK, 2.5);
      if (v % 2 === 0) s += F(xv, y + 28, (v < 0 ? M : '') + Math.abs(v), MUTED, 18);
    }
    var xm2 = x0 + (-2 + 4) * u, xp2 = x0 + (2 + 4) * u;
    s += dot(xm2, y, ORANGE, 8, 'pt') + F(xm2, y - 18, '∛(' + M + '8)', ORANGE, 18) +
      dot(xp2, y, GREEN, 8, 'pt') + F(xp2, y - 18, '∛8', GREEN, 18) +
      B(200, 178, 'Mỗi số thực có duy nhất một căn bậc ba', 'Every real number has one cube root', 18, INK);
    return card(s, 224);
  })();

  /* Why chain 1.3: ∛(a³) = a (NO absolute value!) vs √(a²) = |a| */
  var picNoAbs = card(
    '<rect x="16" y="20" width="176" height="122" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(104, 62, '√((' + M + '5)²) = 5', ORANGE, 19) + F(104, 108, '√(a²) = |a|', INK, 20) +
    '<rect x="208" y="20" width="176" height="122" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    F(296, 62, '∛((' + M + '5)³) = ' + M + '5', GREEN, 19) + F(296, 108, '∛(a³) = a', INK, 20) +
    B(200, 174, 'Căn bậc ba giữ nguyên dấu, không có | |', 'Cube root keeps the sign, no | |', 18, PURPLE), 222);

  /* Why chain 2.1: comparison table √ vs ∛ */
  var picCompareTable = card(
    '<rect x="14" y="14" width="372" height="196" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    seg(14, 58, 386, 58, '#cbd5e1', 2) + seg(14, 110, 386, 110, '#cbd5e1', 1.5) + seg(14, 162, 386, 162, '#cbd5e1', 1.5) +
    seg(142, 14, 142, 210, '#cbd5e1', 2) + seg(264, 14, 264, 210, '#cbd5e1', 2) +
    F(203, 44, '√a', BLUE, 22) + F(325, 44, '∛a', GREEN, 22) +
    B(78, 82, 'a < 0', 'a < 0', 18, INK) + B(203, 82, 'Không có', 'None', 18, RED) + B(325, 82, 'Có 1 căn âm', '1 neg. root', 18, GREEN) +
    B(78, 134, 'Lũy thừa', 'Powers', 18, INK) + F(203, 142, '√(a²) = |a|', BLUE, 18) + F(325, 142, '∛(a³) = a', GREEN, 18) +
    B(78, 184, 'Điều kiện', 'Domain', 18, INK) + F(203, 192, 'A ≥ 0', BLUE, 19) + B(325, 184, 'Mọi A', 'All A', 18, GREEN), 224);

  /* Why chain 2.2: cube-root expression ∛A works for any A, including negative */
  var picCubeExpr = card(
    '<rect x="18" y="18" width="364" height="84" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    F(200, 52, 'A = 2x ' + M + ' 9   →   ∛(2x ' + M + ' 9)', PURPLE, 19) +
    F(200, 86, 'x = ' + M + '9  ⇒  ∛(' + M + '27) = ' + M + '3', INK, 19) +
    '<rect x="18" y="116" width="364" height="106" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    F(200, 152, '∛((x ' + M + ' 1)³) = x ' + M + ' 1', GREEN, 20) +
    B(200, 184, 'Không cần điều kiện A ≥ 0', 'No A ≥ 0 condition needed', 18, INK), 240);   /* Claude: khung xanh cao thêm, dòng tiếng Anh từng đè viền */

  /* Summary concept map (480 × 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="215" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="50" y="10" width="380" height="72" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'CĂN BẬC BA & CĂN THỨC', 'CUBE ROOTS & EXPRESSIONS', { size: 21, weight: 800, fill: '#4c1d95' });
    s += cell(10, 98, BLUE) + F(122, 148, 'x³ = a  ⇔  x = ∛a', BLUE, 19) +
      F(122, 194, '∛27 = 3,  ∛64 = 4', INK, 18) +
      B(122, 246, 'Cạnh khối lập phương', 'Cube edge from volume', 18, INK);
    s += cell(245, 98, ORANGE) + F(357, 148, '∛(' + M + '8) = ' + M + '2', ORANGE, 21) +
      F(357, 194, '∛(' + M + '27) = ' + M + '3', INK, 19) +
      B(357, 246, 'Số âm có căn âm', 'Negative has neg. root', 18, INK);
    s += cell(10, 328, GREEN) + F(122, 376, '(∛a)³ = ∛(a³) = a', GREEN, 20) +
      F(122, 424, '∛((' + M + '5)³) = ' + M + '5', INK, 19) +
      B(122, 480, 'Không có trị tuyệt đối', 'No absolute value', 18, INK);
    s += cell(245, 328, PURPLE) + F(357, 376, '∛A', PURPLE, 26) +
      F(357, 422, '∛(2x + 5)', INK, 20) +
      B(357, 480, 'Xác định với mọi A', 'Defined for all A', 18, INK);
    s += '<rect x="40" y="558" width="400" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(58, 573) + F(252, 590, '∛8 ≠ 8 : 3', RED, 22);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpDef = card(F(200, 74, 'x³ = a   ⇔   x = ∛a', BLUE, 24) + F(200, 128, '∛27 = 3,   ∛125 = 5', INK, 21) +
    B(200, 172, 'Mỗi số thực có 1 căn bậc ba', 'One cube root per real number', 18, MUTED), 218);
  var kpNeg = card(F(200, 74, '∛(' + M + '8) = ' + M + '2', ORANGE, 26) + F(200, 128, '(' + M + '2)³ = ' + M + '8', INK, 22) +
    B(200, 172, 'Số âm có căn bậc ba âm', 'Negatives have negative cube roots', 18, MUTED), 218);
  var kpId = card(F(200, 74, '(∛a)³ = ∛(a³) = a', GREEN, 24) + F(200, 128, '∛((' + M + '4)³) = ' + M + '4', INK, 22) +
    B(200, 172, 'Không có dấu | |', 'No | | bars', 18, MUTED), 218);
  var kpExpr = card(F(200, 74, '∛A', PURPLE, 32) + F(200, 128, '∛(A³) = A', INK, 22) +
    B(200, 172, 'Xác định với mọi biểu thức A', 'Defined for every expression A', 18, MUTED), 218);
  var kpTrap = card(F(168, 74, '∛8 = 8 : 3', RED, 24) + cross(286, 54) +
    F(168, 148, '∛(a³) = |a|', RED, 24) + cross(286, 128), 210);

  /* Practice connect figure: Grade 6 powers a³ linked to Grade 9 cube root ∛(a³) = a */
  var picConnectPow = card(
    '<rect x="24" y="18" width="352" height="72" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 44, 'Lớp 6: Lũy thừa bậc ba', 'Grade 6: Cubes (powers of 3)', 18, BLUE) +
    F(200, 82, '4³ = 4 · 4 · 4 = 64', INK, 19) +
    arrow(200, 96, 200, 126, PURPLE, 3) +
    '<rect x="24" y="132" width="352" height="76" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 158, 'Lớp 9: Phép ngược ∛', 'Grade 9: Inverse operation ∛', 18, GREEN) +
    F(200, 196, '∛(' + M + '64) = ?', PURPLE, 21), 220);

  /* Apply figure: cubic water tank 64 L = 64 dm³ */
  var figApply = card(
    isoCube(124, 118, 66, 0, FILL.blue, '#93c5fd', '#60a5fa', BLUE) +
    F(124, 126, '64 L = 64 dm³', INK, 18) +
    F(76, 198, '? dm', PURPLE, 22) +
    B(294, 74, 'Bể nước lập phương', 'Cubic water tank', 19, INK) +
    F(294, 126, '1 L = 1 dm³', BLUE, 21) +
    B(294, 170, 'Cạnh = ∛V', 'Edge = ∛V', 19, GREEN), 220);

  KL.registerLesson({
    id: 'm9-cube-roots',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao số âm không có căn bậc hai nhưng lại có căn bậc ba, và tại sao ∛(a³) = a mà không cần dấu giá trị tuyệt đối?',
      en: 'Why do negative numbers have a cube root even though they have no square root, and why is ∛(a³) = a with no absolute value?'
    },

    terms: [
      { vi: 'căn bậc ba', en: 'cube root', note: { vi: 'căn bậc ba của số thực a là số thực x sao cho x³ = a, kí hiệu ∛a', en: 'the unique real number x with x³ = a, written ∛a' } },
      { vi: 'chỉ số của căn', en: 'index of a root', note: { vi: 'số 3 trong kí hiệu ∛a gọi là chỉ số của căn', en: 'the 3 in ∛a is the index of the root' } },
      { vi: 'căn thức bậc ba', en: 'cube root expression', note: { vi: 'biểu thức dạng ∛A, xác định với mọi biểu thức đại số A', en: 'an expression ∛A, defined for every algebraic expression A' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: "Thầy Nguyễn Phan Tiến", verified: '2026-12-17',
        title: { vi: "Bài 10: Căn bậc ba và căn thức bậc ba (Thầy Tiến)", en: "Lesson 10: Cube roots & expressions (Mr. Tien)" },
        url: 'https://www.youtube.com/watch?v=Rr7nm9OtBm4' },
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 10: Căn bậc ba và căn thức bậc ba (VietJack)", en: "Lesson 10: Cube roots & expressions (VietJack)" },
        url: 'https://www.youtube.com/watch?v=mmu-3k-Iu3M' },
      { kind: 'video', lang: 'vi', source: "THẦY QUANG", verified: '2026-12-17',
        title: { vi: "Bài 10: Căn bậc ba - Tiết 1 (Thầy Quang)", en: "Lesson 10: Cube roots - Part 1 (Mr. Quang)" },
        url: 'https://www.youtube.com/watch?v=Fq0mq7dRW4U' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giới thiệu căn bậc ba và số âm (tiếng Anh)', en: 'Introduction to cube roots and negative numbers' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('introduction to cube roots including negative numbers') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'So sánh căn bậc hai và căn bậc ba (tiếng Anh)', en: 'Square roots vs cube roots explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('square roots vs cube roots difference') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Một chiếc hộp hình lập phương đựng vừa đúng 27 khối xúc xắc cạnh 1 dm, tức thể tích bằng 27 dm³.',
          en: 'A cubic box holds exactly 27 unit cubes of edge 1 dm, so its volume is 27 dm³.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Hình lập phương thể tích 27 dm³ có cạnh ghi dấu hỏi ? dm và phương trình x³ = 27.', en: 'A cube of volume 27 dm³ with its edge marked ? dm and equation x³ = 27.' }
        },
        prompt: { vi: 'Cạnh của chiếc hộp lập phương dài bao nhiêu dm?', en: 'How long is each edge of the cubic box?' },
        options: [
          { text: { vi: '3 dm', en: '3 dm' } },
          { text: { vi: '9 dm', en: '9 dm' } },
          { text: { vi: '6 dm', en: '6 dm' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đáp án là 3 dm! Vì 3 · 3 · 3 = 3³ = 27. Nếu chọn 9 dm (lấy 27 : 3) thì thể tích sẽ là 9³ = 729 dm³, lớn gấp 27 lần! Số 3 gọi là **căn bậc ba** của 27, viết là ∛27 = 3.',
          en: 'It is 3 dm! Because 3 × 3 × 3 = 3³ = 27. Picking 9 dm (from 27 ÷ 3) would give 9³ = 729 dm³, 27 times too big! The number 3 is the **cube root** of 27, written ∛27 = 3.'
        }
      },

      explore: {
        intro: {
          vi: 'Ở chế độ Xếp khối, chọn cạnh n từ 1 đến 5 để đếm số khối đơn vị. Sau đó chuyển sang chế độ Thể tích → Cạnh để thử căn bậc ba của số âm và số không phải lập phương đúng.',
          en: 'In Build mode, pick edge n from 1 to 5 to count unit cubes. Then switch to Volume → Edge to test cube roots of negative numbers and non-perfect cubes.'
        },
        widget: 'm9-cube-roots/cube-builder',
        tasks: [
          { id: 'build-3', auto: true, text: { vi: 'Ở chế độ Xếp khối, xem khối cạnh n = 3 gồm bao nhiêu khối đơn vị.', en: 'In Build mode, see how many unit cubes make up the n = 3 cube.' } },
          { id: 'build-other', auto: true, text: { vi: 'Chọn một cạnh khác (ví dụ n = 4 hoặc n = 5) để kiểm tra V = n³ và ∛V = n.', en: 'Pick another edge (e.g. n = 4 or n = 5) to verify V = n³ and ∛V = n.' } },
          { id: 'find-neg', auto: true, text: { vi: 'Chuyển sang chế độ Thể tích → Cạnh và thử một số âm (ví dụ −8 hoặc −27).', en: 'Switch to Volume → Edge and try a negative number (e.g. −8 or −27).' } },
          { id: 'find-noncube', auto: true, text: { vi: 'Thử một số không phải lập phương đúng (20 hoặc 100) để xem giá trị gần đúng.', en: 'Try a non-perfect cube (20 or 100) to see its approximate cube root.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Căn bậc hai trả lời câu hỏi x² = a, còn căn bậc ba trả lời câu hỏi x³ = a. Chỉ đổi mũ 2 thành mũ 3 mà quy tắc về dấu thay đổi hẳn!',
            en: 'Square roots answer x² = a, while cube roots answer x³ = a. Changing the exponent from 2 to 3 completely changes how negative signs behave!'
          } },
          { type: 'chain', title: { vi: 'Căn bậc ba của mọi số thực', en: 'Cube roots of every real number' }, items: [
            { svg: picCube3, alt: { vi: 'Khối lập phương 3 × 3 × 3 gồm 27 khối đơn vị, cạnh 3: 3³ = 27 và ∛27 = 3.', en: 'A 3 × 3 × 3 cube of 27 unit cubes with edge 3: 3³ = 27 and ∛27 = 3.' },
              text: { vi: '**Căn bậc ba** của số thực a là số x sao cho x³ = a, kí hiệu **∛a**.', en: 'The **cube root** of a real number a is the number x with x³ = a, written **∛a**.' } },
            { svg: picNegCube, alt: { vi: 'Trục số từ −4 đến 4 đánh dấu ∛(−8) = −2 và ∛8 = 2.', en: 'Number line from −4 to 4 marking ∛(−8) = −2 and ∛8 = 2.' },
              text: { vi: 'Vì (−2)³ = −8 nên **∛(−8) = −2**. Mọi số thực đều có duy nhất một căn bậc ba.', en: 'Since (−2)³ = −8, **∛(−8) = −2**. Every real number has exactly one cube root.' } },
            { svg: picNoAbs, alt: { vi: 'So sánh √((−5)²) = |−5| = 5 với ∛((−5)³) = −5.', en: 'Comparing √((−5)²) = |−5| = 5 with ∛((−5)³) = −5.' },
              text: { vi: 'Ta luôn có **(∛a)³ = ∛(a³) = a** với mọi a — không cần dấu trị tuyệt đối!', en: 'Always **(∛a)³ = ∛(a³) = a** for every real a — no absolute value bars!' } }
          ] },
          { type: 'check', question: { id: 'm9cr-c1', type: 'mcq',
            prompt: { vi: 'Giá trị của ∛(−27) bằng bao nhiêu?', en: 'What is the value of ∛(−27)?' },
            options: [
              { text: { vi: '−3', en: '−3' }, correct: true, feedback: { vi: 'Đúng rồi! Vì (−3)³ = (−3)·(−3)·(−3) = −27 nên ∛(−27) = −3.', en: 'Right! Since (−3)³ = −27, ∛(−27) = −3.' } },
              { text: { vi: '3', en: '3' }, feedback: { vi: '3³ = +27, không phải −27. Căn bậc ba của số âm là số âm.', en: '3³ = +27, not −27. The cube root of a negative number is negative.' } },
              { text: { vi: '−9', en: '−9' }, feedback: { vi: 'Con đã chia −27 cho 3. Nhưng (−9)³ = −729!', en: 'You divided −27 by 3. But (−9)³ = −729!' } },
              { text: { vi: 'Không tồn tại', en: 'Does not exist' }, feedback: { vi: 'Chỉ căn bậc hai mới không có cho số âm; căn bậc ba thì tồn tại với mọi số thực.', en: 'Only square roots fail for negatives; cube roots exist for every real number.' } }
            ],
            explain: { vi: 'Vì (−3)³ = −27 nên ∛(−27) = −3.', en: 'Because (−3)³ = −27, we have ∛(−27) = −3.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** "Số âm không có căn bậc ba" hoặc "∛(a³) = |a|". Cả hai đều là nhầm từ căn bậc hai sang! Lũy thừa bậc 3 giữ nguyên dấu nên ∛(−8) = −2 và ∛(a³) = a với mọi a.',
            en: '**Myth:** "Negative numbers have no cube root" or "∛(a³) = |a|". Both come from mixing up square and cube roots! Cubing preserves signs, so ∛(−8) = −2 and ∛(a³) = a.'
          } },
          { type: 'chain', title: { vi: 'So sánh √ và ∛, căn thức bậc ba', en: 'Comparing √ vs ∛ and cube-root expressions' }, items: [
            { svg: picCompareTable, alt: { vi: 'Bảng so sánh √a và ∛a: với số âm, lũy thừa và điều kiện xác định.', en: 'Comparison table of √a and ∛a for negative numbers, powers, and domain.' },
              text: { vi: 'So với √a, căn bậc ba ∛a dùng được cho cả số âm và không cần dấu trị tuyệt đối.', en: 'Compared to √a, ∛a works for negative numbers and needs no absolute value.' } },
            { svg: picCubeExpr, alt: { vi: 'Ví dụ căn thức bậc ba ∛(2x − 9) tại x = −9 bằng −3 và ∛((x − 1)³) = x − 1 không cần điều kiện.', en: 'Example of cube-root expression ∛(2x − 9) at x = −9 giving −3, and ∛((x − 1)³) = x − 1 with no domain restriction.' },
              text: { vi: '**Căn thức bậc ba** ∛A xác định với mọi biểu thức đại số A, không cần điều kiện A ≥ 0.', en: 'A **cube-root expression** ∛A is defined for every algebraic expression A, no A ≥ 0 needed.' } }
          ] },
          { type: 'callout', kind: 'tip', text: {
            vi: 'Tính gần đúng ∛a bằng máy tính cầm tay: bấm phím SHIFT rồi phím căn bậc hai √ (hiện ∛), nhập số a rồi bấm =. Ví dụ ∛12 ≈ 2,29 (làm tròn 2 chữ số thập phân).',
            en: 'On a scientific calculator: press SHIFT then the √ key (showing ∛), enter a, and press =. For example, ∛12 ≈ 2.29 (rounded to 2 decimal places).'
          } },
          { type: 'check', question: { id: 'm9cr-c2', type: 'mcq',
            prompt: { vi: 'Căn thức ∛(x − 5) xác định khi nào?', en: 'When is the cube-root expression ∛(x − 5) defined?' },
            options: [
              { text: { vi: 'Với mọi số thực x', en: 'For every real x' }, correct: true, feedback: { vi: 'Chuẩn! Căn bậc ba tính được cho cả số dương, số 0 và số âm nên không cần điều kiện gì cho x.', en: 'Spot on! Cube roots work for positive, zero, and negative values alike, so all real x work.' } },
              { text: { vi: 'Khi x ≥ 5', en: 'When x ≥ 5' }, feedback: { vi: 'Đó là điều kiện của căn bậc hai √(x − 5); với căn bậc ba thì x < 5 vẫn tính bình thường.', en: 'That is the condition for √(x − 5); for ∛(x − 5), values with x < 5 work fine.' } },
              { text: { vi: 'Khi x > 5', en: 'When x > 5' }, feedback: { vi: 'Ngay cả x = 5 (được ∛0 = 0) và x = −3 (được ∛(−8) = −2) đều hoàn toàn xác định.', en: 'Both x = 5 (∛0 = 0) and x = −3 (∛(−8) = −2) are completely defined.' } },
              { text: { vi: 'Khi x ≠ 5', en: 'When x ≠ 5' }, feedback: { vi: 'Với x = 5 ta có ∛0 = 0, vẫn xác định.', en: 'At x = 5 we get ∛0 = 0, which is defined.' } }
            ],
            explain: { vi: 'Căn thức bậc ba ∛A luôn xác định với mọi giá trị thực của biến.', en: 'A cube-root expression ∛A is defined for all real values of the variable.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: định nghĩa ∛a, căn bậc ba số âm, hằng đẳng thức ∛(a³)=a không có trị tuyệt đối, căn thức bậc ba xác định với mọi A; đáy cảnh báo ∛8 ≠ 8 : 3.', en: 'Four-box map: definition of ∛a, negative cube roots, ∛(a³)=a with no absolute value, domain of ∛A; red warning ∛8 ≠ 8 : 3.' },
          caption: { vi: 'Tóm tắt cả bài căn bậc ba trong một sơ đồ.', en: 'The whole cube-root lesson in one map.' }
        },
        keyPoints: [
          { svg: kpDef, alt: { vi: 'x³ = a tương đương x = ∛a.', en: 'x³ = a is equivalent to x = ∛a.' },
            text: { vi: 'Căn bậc ba của a là số x duy nhất mà x³ = a.', en: 'The cube root of a is the unique x with x³ = a.' } },
          { svg: kpNeg, alt: { vi: '∛(−8) = −2.', en: '∛(−8) = −2.' },
            text: { vi: 'Số âm vẫn có căn bậc ba và cùng dấu âm.', en: 'Negative numbers have a negative cube root.' } },
          { svg: kpId, alt: { vi: '(∛a)³ = ∛(a³) = a.', en: '(∛a)³ = ∛(a³) = a.' },
            text: { vi: '(∛a)³ = ∛(a³) = a, không có dấu |a|.', en: '(∛a)³ = ∛(a³) = a, with no |a|.' } },
          { svg: kpExpr, alt: { vi: 'Căn thức bậc ba ∛A xác định với mọi A.', en: 'Cube-root expression ∛A is defined for all A.' },
            text: { vi: 'Căn thức bậc ba ∛A xác định với mọi A.', en: 'Cube-root expression ∛A is defined for all A.' } },
          { svg: kpTrap, alt: { vi: 'Tránh nhầm ∛8 = 8 : 3 và ∛(a³) = |a|.', en: 'Avoid ∛8 = 8 : 3 and ∛(a³) = |a|.' },
            text: { vi: 'Không chia cho 3 và không gắn | | vào ∛(a³).', en: 'Never divide by 3 or put | | on ∛(a³).' } }
        ],
        links: [
          { lesson: 'm9-square-roots', note: { vi: 'Đối chiếu trực tiếp với Bài 7: √a đòi hỏi a ≥ 0 và √(a²) = |a|, còn ∛a dùng được cho mọi số thực và ∛(a³) = a.', en: 'Compare directly with Lesson 7: √a requires a ≥ 0 and √(a²) = |a|, whereas ∛a works for all reals and ∛(a³) = a.' } },
          { lesson: 'm6-powers', note: { vi: 'Phép khai căn bậc ba chính là phép làm ngược của lũy thừa bậc ba a³ đã học từ lớp 6.', en: 'Taking a cube root is the exact inverse of cubing a³ from grade 6.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'm9cr-p1', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Khánh tính ∛27 = 27 : 3 = 9. Khánh nhầm ở đâu?', en: 'Khanh writes ∛27 = 27 : 3 = 9. What is the mistake?' },
            options: [
              { text: { vi: 'Chia 27 cho 3 thay vì tìm x³ = 27', en: 'Dividing by 3 instead of solving x³ = 27' }, correct: true, feedback: { vi: 'Chính xác! Căn bậc ba tìm số tự nhân ba lần ra 27: 3 · 3 · 3 = 27, nên ∛27 = 3.', en: 'Right! A cube root asks what times itself three times gives 27: 3³ = 27, so ∛27 = 3.' } },
              { text: { vi: 'Tính 27 : 3 = 9 bị sai', en: '27 : 3 = 9 is wrong' }, feedback: { vi: '27 : 3 đúng là 9, nhưng khai căn bậc ba không phải là chia cho 3.', en: '27 : 3 is 9, but taking a cube root is not dividing by 3.' } },
              { text: { vi: 'Phải thêm dấu ± thành ±9', en: 'Missing a ± sign before 9' }, feedback: { vi: 'Mỗi số thực chỉ có một căn bậc ba, và 9³ = 729 ≠ 27.', en: 'Each real number has one cube root, and 9³ = 729 ≠ 27.' } },
              { text: { vi: 'Không sai, vì chỉ số căn là 3', en: 'No mistake, since the index is 3' }, feedback: { vi: 'Thử lại: 9³ = 729, khác xa 27.', en: 'Check: 9³ = 729, nowhere near 27.' } }
            ],
            explain: { vi: '∛27 = 3 vì 3³ = 27; khai căn bậc ba không phải là chia cho 3.', en: '∛27 = 3 because 3³ = 27; taking a cube root is not dividing by 3.' } },

          { id: 'm9cr-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính giá trị của biểu thức ∛125 + ∛(−8).', en: 'Compute the value of ∛125 + ∛(−8).' },
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 7, feedback: { vi: 'Chú ý dấu âm: ∛(−8) = −2, nên 5 + (−2) = 3, không phải 5 + 2 = 7.', en: 'Watch the sign: ∛(−8) = −2, so 5 + (−2) = 3, not 5 + 2 = 7.' } },
              { value: 117, feedback: { vi: 'Con mới cộng 125 + (−8) = 117; phải tính từng căn bậc ba trước: 5 + (−2) = 3.', en: 'Compute each cube root first: ∛125 = 5 and ∛(−8) = −2, so 5 + (−2) = 3.' } }
            ],
            wrongFeedback: { vi: 'Tính ∛125 = 5 và ∛(−8) = −2 rồi cộng lại.', en: 'Find ∛125 = 5 and ∛(−8) = −2, then add them.' },
            explain: { vi: '∛125 + ∛(−8) = 5 + (−2) = 3.', en: '∛125 + ∛(−8) = 5 + (−2) = 3.' } },

          { id: 'm9cr-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu a < 0 thì ∛(a³) bằng biểu thức nào?', en: 'If a < 0, what does ∛(a³) equal?' },
            options: [
              { text: { vi: 'a', en: 'a' }, correct: true, feedback: { vi: 'Chuẩn! Ví dụ a = −4: ∛((−4)³) = ∛(−64) = −4 = a. Không đổi dấu!', en: 'Exact! For a = −4: ∛((−4)³) = ∛(−64) = −4 = a. The sign stays!' } },
              { text: { vi: '−a', en: '−a' }, feedback: { vi: 'Con đang nhầm với căn bậc hai √(a²) = |a| = −a khi a < 0.', en: 'You are mixing this up with √(a²) = |a| = −a for a < 0.' } },
              { text: { vi: '|a|', en: '|a|' }, feedback: { vi: 'Thử a = −2: ∛(−8) = −2, còn |−2| = 2 — khác dấu nhau!', en: 'Try a = −2: ∛(−8) = −2, while |−2| = 2 — opposite signs!' } },
              { text: { vi: 'Không xác định', en: 'Not defined' }, feedback: { vi: 'Số âm vẫn có căn bậc ba nên ∛(a³) luôn xác định với mọi a.', en: 'Negative numbers have cube roots, so ∛(a³) is defined for all a.' } }
            ],
            explain: { vi: 'Với mọi số thực a (dù dương hay âm), ∛(a³) = a.', en: 'For every real number a (positive or negative), ∛(a³) = a.' } },

          { id: 'm9cr-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính giá trị của căn thức ∛(2x − 9) tại x = −9.', en: 'Find the value of ∛(2x − 9) at x = −9.' },
            answer: -3, tolerance: 0,
            commonErrors: [
              { value: 3, feedback: { vi: 'Khi thay x = −9, trong căn là 2 · (−9) − 9 = −27 < 0, nên ∛(−27) = −3, không phải +3.', en: 'At x = −9, the radicand is 2(−9) − 9 = −27 < 0, so ∛(−27) = −3, not +3.' } },
              { value: -27, feedback: { vi: '−27 mới là giá trị biểu thức trong căn (2x − 9); con cần lấy thêm căn bậc ba: ∛(−27) = −3.', en: '−27 is only the value inside the root (2x − 9); take the cube root to get ∛(−27) = −3.' } }
            ],
            wrongFeedback: { vi: 'Thay x = −9 vào 2x − 9 được −27, rồi tính ∛(−27).', en: 'Substitute x = −9 into 2x − 9 to get −27, then compute ∛(−27).' },
            explain: { vi: 'Thay x = −9: 2 · (−9) − 9 = −18 − 9 = −27, nên ∛(−27) = −3.', en: 'At x = −9: 2(−9) − 9 = −18 − 9 = −27, so ∛(−27) = −3.' } },

          { id: 'm9cr-p5', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectPow,
              alt: { vi: 'Sơ đồ nối lũy thừa bậc ba lớp 6 (4³ = 64) với phép ngược căn bậc ba lớp 9 ∛(−64).', en: 'Diagram linking grade 6 cubes (4³ = 64) with grade 9 cube root ∛(−64).' }
            },
            prompt: { vi: 'Từ lũy thừa bậc ba lớp 6 ta biết 4³ = 64. Vậy ∛(−64) bằng bao nhiêu?', en: 'From grade 6 powers you know 4³ = 64. What is ∛(−64)?' },
            options: [
              { text: { vi: '−4', en: '−4' }, correct: true, feedback: { vi: 'Chuẩn! Vì (−4)³ = −(4³) = −64 nên ∛(−64) = −4.', en: 'Right! Since (−4)³ = −(4³) = −64, ∛(−64) = −4.' } },
              { text: { vi: '4', en: '4' }, feedback: { vi: '4³ = +64, còn đề cho −64 nên căn bậc ba phải mang dấu âm.', en: '4³ = +64, whereas we need −64, so the root must be negative.' } },
              { text: { vi: '−8', en: '−8' }, feedback: { vi: '−8 là căn bậc hai âm của 64 (−√64), còn (−8)³ = −512.', en: '−8 is −√64; for cubes, (−8)³ = −512.' } },
              { text: { vi: 'Không có vì −64 < 0', en: 'None since −64 < 0' }, feedback: { vi: 'Mọi số âm đều có căn bậc ba âm.', en: 'Every negative number has a negative cube root.' } }
            ],
            explain: { vi: '(−4)³ = −64 nên ∛(−64) = −4.', en: '(−4)³ = −64, so ∛(−64) = −4.' } },

          { id: 'm9cr-p6', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi biểu thức sau có xác định (có nghĩa) hay không? Xếp vào đúng ô.', en: 'Is each expression defined in the real numbers? Sort them.' },
            buckets: [
              { id: 'def', label: { vi: 'Xác định', en: 'Defined' } },
              { id: 'undef', label: { vi: 'Không xác định', en: 'Not defined' } }
            ],
            items: [
              { text: { vi: '∛(−8)', en: '∛(−8)' }, bucket: 'def', feedback: { vi: 'Số âm có căn bậc ba: ∛(−8) = −2.', en: 'Negatives have cube roots: ∛(−8) = −2.' } },
              { text: { vi: '∛0', en: '∛0' }, bucket: 'def', feedback: { vi: '0³ = 0 nên ∛0 = 0.', en: '0³ = 0, so ∛0 = 0.' } },
              { text: { vi: '∛(−0,001)', en: '∛(−0.001)' }, bucket: 'def', feedback: { vi: '(−0,1)³ = −0,001 nên ∛(−0,001) = −0,1.', en: '(−0.1)³ = −0.001, so ∛(−0.001) = −0.1.' } },
              { text: { vi: '√(−8)', en: '√(−8)' }, bucket: 'undef', feedback: { vi: 'Căn bậc hai của số âm không tồn tại trong số thực.', en: 'The square root of a negative number is not real.' } },
              { text: { vi: '√(−1)', en: '√(−1)' }, bucket: 'undef', feedback: { vi: 'Không có số thực nào bình phương lên bằng −1.', en: 'No real number squared equals −1.' } }
            ],
            explain: { vi: 'Căn bậc ba ∛a xác định với mọi số thực a; chỉ căn bậc hai √a mới đòi hỏi a ≥ 0.', en: 'Cube roots ∛a are defined for all real a; only square roots √a require a ≥ 0.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Biết thể tích V của một bể chứa hoặc thùng hàng hình lập phương, ta tìm ngay độ dài cạnh bằng ∛V (nhớ đổi 1 lít = 1 dm³).',
          en: 'Knowing the volume V of a cubic tank or crate, you immediately find its edge length via ∛V (remember 1 litre = 1 dm³).'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bể nước hình lập phương dung tích 64 lít bằng 64 dm³, cạnh ghi dấu hỏi ? dm.', en: 'A cubic water tank holding 64 L = 64 dm³, edge marked ? dm.' }
        },
        questions: [
          { id: 'm9cr-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Một bể cá hình lập phương chứa đầy được đúng 64 lít nước (1 lít = 1 dm³). Cạnh bên trong của bể dài bao nhiêu dm?', en: 'A cubic fish tank holds exactly 64 litres of water (1 L = 1 dm³). How many dm long is each inside edge?' },
            answer: 4, tolerance: 0, unit: { vi: 'dm', en: 'dm' },
            commonErrors: [
              { value: 8, feedback: { vi: '8 là căn bậc hai √64 (cho diện tích), còn thể tích phải lấy căn bậc ba: ∛64 = 4.', en: '8 is the square root √64; for volume, take the cube root: ∛64 = 4.' } },
              { value: 16, feedback: { vi: '16³ = 4096 dm³, lớn gấp 64 lần bể cá!', en: '16³ = 4096 dm³, 64 times too large!' } }
            ],
            wrongFeedback: { vi: 'Đổi 64 L = 64 dm³, rồi tìm x sao cho x³ = 64.', en: 'Convert 64 L = 64 dm³, then solve x³ = 64.' },
            explain: { vi: 'Thể tích 64 dm³ cho cạnh ∛64 = 4 dm (tức 40 cm).', en: 'A 64 dm³ cube has edge ∛64 = 4 dm (40 cm).' } },

          { id: 'm9cr-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Thùng tôn A hình lập phương có thể tích 216 dm³, thùng B hình lập phương có thể tích 27 dm³. Cạnh thùng A dài gấp mấy lần cạnh thùng B?', en: 'Cubic tank A has volume 216 dm³ and cubic tank B has volume 27 dm³. How many times longer is A’s edge than B’s?' },
            options: [
              { text: { vi: '2 lần', en: '2 times' }, correct: true, feedback: { vi: 'Chính xác! Cạnh A là ∛216 = 6 dm, cạnh B là ∛27 = 3 dm, tỉ số là 6 : 3 = 2 lần (cũng bằng ∛(216 : 27) = ∛8 = 2).', en: 'Exact! Edge A is ∛216 = 6 dm and edge B is ∛27 = 3 dm, so 6 ÷ 3 = 2 (also ∛(216 ÷ 27) = ∛8 = 2).' } },
              { text: { vi: '8 lần', en: '8 times' }, feedback: { vi: '8 là tỉ số thể tích (216 : 27). Tỉ số cạnh là ∛8 = 2 lần.', en: '8 is the volume ratio (216 ÷ 27). The edge ratio is ∛8 = 2.' } },
              { text: { vi: '4 lần', en: '4 times' }, feedback: { vi: 'Nếu cạnh gấp 4 lần thì thể tích gấp 4³ = 64 lần, không phải 8 lần.', en: 'An edge 4 times longer gives 4³ = 64 times the volume, not 8.' } },
              { text: { vi: '3 lần', en: '3 times' }, feedback: { vi: 'Nếu cạnh gấp 3 lần thì thể tích gấp 3³ = 27 lần.', en: 'An edge 3 times longer gives 3³ = 27 times the volume.' } }
            ],
            explain: { vi: 'Cạnh A là ∛216 = 6 dm, cạnh B là ∛27 = 3 dm, nên cạnh A gấp 2 lần cạnh B.', en: 'Edge A is ∛216 = 6 dm and edge B is ∛27 = 3 dm, so A’s edge is 2 times B’s.' } },

          { id: 'm9cr-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một kho lạnh đặt một thùng xốp hình lập phương có thể tích 1 000 lít. Người ta muốn đóng thùng mới hình lập phương có thể tích chỉ bằng một nửa (500 lít). Cạnh thùng mới nằm giữa hai số nguyên nào (tính theo dm)?', en: 'A cold store has a 1000-litre cubic box and wants a smaller cubic box of half the volume (500 L). Between which two whole numbers (in dm) does the new edge lie?' },
            options: [
              { text: { vi: '7 dm và 8 dm', en: '7 dm and 8 dm' }, correct: true, feedback: { vi: 'Chuẩn! Vì 7³ = 343 < 500 < 512 = 8³ nên 7 < ∛500 < 8 (gần 7,94 dm, gần sát 8 dm!).', en: 'Spot on! Since 7³ = 343 < 500 < 512 = 8³, we have 7 < ∛500 < 8 (about 7.94 dm!).' } },
              { text: { vi: '5 dm và 6 dm', en: '5 dm and 6 dm' }, feedback: { vi: 'Cạnh 5 dm chỉ có thể tích 5³ = 125 L, bằng 1/8 chứ không phải 1/2 thùng 1 000 L!', en: 'A 5 dm edge only holds 5³ = 125 L — one-eighth, not half of 1000 L!' } },
              { text: { vi: '8 dm và 9 dm', en: '8 dm and 9 dm' }, feedback: { vi: 'Vì 8³ = 512 > 500 nên cạnh thùng 500 L phải nhỏ hơn 8 dm một chút.', en: 'Since 8³ = 512 > 500, the 500 L cube edge is just under 8 dm.' } },
              { text: { vi: '6 dm và 7 dm', en: '6 dm and 7 dm' }, feedback: { vi: '7³ = 343 vẫn nhỏ hơn 500 nên cạnh phải lớn hơn 7 dm.', en: '7³ = 343 is still less than 500, so the edge is greater than 7 dm.' } }
            ],
            explain: { vi: '343 < 500 < 512 tức 7³ < 500 < 8³, nên 7 < ∛500 < 8.', en: '343 < 500 < 512 means 7³ < 500 < 8³, so 7 < ∛500 < 8.' } }
        ],
        mission: {
          vi: 'Tìm một hộp giấy hoặc bình đựng nước ở nhà có ghi dung tích theo lít hoặc ml (1 000 ml = 1 dm³). Dùng máy tính cầm tay bấm SHIFT + √ để tính xem nếu đổ lượng nước đó vào một hộp hình lập phương thì cạnh hộp dài khoảng bao nhiêu cm.',
          en: 'Find a bottle or carton at home with its volume in litres or mL (1000 mL = 1 dm³). Use a calculator (SHIFT + √) to find the edge length in cm if that liquid filled a cube.'
        }
      },

      review: {
        cards: [
          { id: 'm9cr-r1', front: { vi: 'Định nghĩa căn bậc ba của số thực a là gì?', en: 'How is the cube root of a real number a defined?' },
            back: { vi: 'Là số thực x duy nhất thỏa mãn x³ = a, kí hiệu ∛a.', en: 'The unique real number x such that x³ = a, written ∛a.' } },
          { id: 'm9cr-r2', front: { vi: 'Số âm có căn bậc ba không? Cho ví dụ.', en: 'Do negative numbers have cube roots? Give an example.' },
            back: { vi: 'Có, đúng một căn bậc ba âm. Ví dụ ∛(−8) = −2 vì (−2)³ = −8.', en: 'Yes, one negative cube root. Example: ∛(−8) = −2 because (−2)³ = −8.' } },
          { id: 'm9cr-r3', front: { vi: 'So sánh √(a²) và ∛(a³).', en: 'Compare √(a²) and ∛(a³).' },
            back: { vi: '√(a²) = |a| (luôn không âm), còn ∛(a³) = a (giữ nguyên dấu của a).', en: '√(a²) = |a| (never negative), while ∛(a³) = a (keeps the sign of a).' } },
          { id: 'm9cr-r4', front: { vi: 'Căn thức bậc ba ∛A xác định khi nào?', en: 'When is a cube-root expression ∛A defined?' },
            back: { vi: 'Xác định với mọi giá trị của biến (không cần A ≥ 0).', en: 'For all real values of the variable (no A ≥ 0 needed).' } },
          { id: 'm9cr-r5', front: { vi: 'Cách bấm ∛a trên máy tính cầm tay phổ thông?', en: 'How do you enter ∛a on a scientific calculator?' },
            back: { vi: 'Bấm SHIFT rồi phím √ (hiện ∛), nhập số a rồi bấm =.', en: 'Press SHIFT then √ (shows ∛), enter a, and press =.' } },
          { id: 'm9cr-r6', front: { vi: 'Thể tích hình lập phương tăng 8 lần thì cạnh tăng mấy lần?', en: 'If a cube’s volume multiplies by 8, how does its edge change?' },
            back: { vi: 'Cạnh tăng ∛8 = 2 lần.', en: 'Its edge multiplies by ∛8 = 2.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

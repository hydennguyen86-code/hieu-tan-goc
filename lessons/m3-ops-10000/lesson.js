/* [Opus] m3-ops-10000 - Cộng, trừ, nhân, chia trong phạm vi 10 000 (Toán 3, học kỳ 2). Original text and figures.
 * Every written calculation in the pictures is drawn by the widget model (M.columnSvg / M.divSvg), so the digits, carries
 * and remainders are computed, not typed. Pictures counted by tests:
 *   base-ten blocks: <g class="rod"> (10), <g class="flat"> (100), <g class="cube"> (1 000); candies <circle class="candy">,
 *   plates <ellipse class="plate">, boxes <rect class="cake-box">; carries <text class="carry">, the extra ten <text class="ten">.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, heap = KL.svg.heap;
  var M = KL.widgets['m3-ops-10000/column-calc'].model, P = M.PLACES, fmt = M.fmt;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', PURPLE = '#7e22ce';

  function num(x, y, s, size, fill, anchor) {   // numbers and signs: the same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* two short lines of numbers on the right of a picture */
  function ann(l1, l2, fill, x, y, size) {
    x = x || 325; y = y || 92; size = size || 32;
    return num(x, y, l1, size, fill || INK) + (l2 ? num(x, y + 48, l2, size, fill || INK) : '');
  }

  /* ---------- base-ten blocks (place colours: tens orange, hundreds green, thousands blue) ---------- */
  function rod(x, y, w) {
    var s = '<g class="rod"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + 10 * w + '" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + x + ',' + (y + i * w) + ' h' + w + '" stroke="#c2410c" stroke-width="1"/>';
    return s + '</g>';
  }
  function flat(x, y, w) {
    var s = '<g class="flat"><rect x="' + x + '" y="' + y + '" width="' + 10 * w + '" height="' + 10 * w + '" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + (x + i * w) + ',' + y + ' v' + 10 * w + ' M' + x + ',' + (y + i * w) + ' h' + 10 * w + '" stroke="#15803d" stroke-width="1"/>';
    return s + '</g>';
  }
  /* a cube of 1 000 seen from the front-top-right: front face 10a x 10a, depth d */
  function cube(x, y, a, d) {
    var L = 10 * a, E = '#1d4ed8', s = '<g class="cube">';
    s += '<path d="M' + x + ',' + y + ' l' + d + ',-' + d + ' h' + L + ' l-' + d + ',' + d + ' Z" fill="#93c5fd" stroke="' + E + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<path d="M' + (x + L) + ',' + y + ' l' + d + ',-' + d + ' v' + L + ' l-' + d + ',' + d + ' Z" fill="#60a5fa" stroke="' + E + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + L + '" height="' + L + '" fill="#dbeafe" stroke="' + E + '" stroke-width="2"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + x + ',' + (y + i * a) + ' h' + L + ' M' + (x + i * a) + ',' + y + ' v' + L + '" stroke="' + E + '" stroke-width="0.6"/>';
    return s + '</g>';
  }
  function candy(x, y, left) {
    return '<circle class="candy' + (left ? ' left' : '') + '" cx="' + x + '" cy="' + y + '" r="9" fill="' + (left ? '#fecaca' : '#f472b6') + '" stroke="' + (left ? RED : '#9d174d') + '" stroke-width="2.5"/>';
  }
  function plate(cx, cy, k) {
    return '<ellipse class="plate" cx="' + cx + '" cy="' + cy + '" rx="40" ry="30" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>' + heap(cx, cy, k, function (x, y) { return candy(x, y, false); });
  }

  /* ---------- the written calculations used in the lesson (all drawn by the model) ---------- */
  var colH = M.columnHeight;
  function calc(op, a, b, o) { return M.columnSvg(op, a, b, o); }

  /* hook: An forgot the carry (3 728), Minh did not (3 828) - no carries drawn, so the picture does not give it away */
  var figHook = card(T(104, 34, 'An', 'An', { size: 24, weight: 800, fill: '#1d4ed8' }) + T(298, 34, 'Minh', 'Minh', { size: 24, weight: 800, fill: '#be185d' }) +
    calc('+', 2456, 1372, { cx: 104, y: 46, cell: 38, size: 30, wrong: 3728 }) + calc('+', 2456, 1372, { cx: 298, y: 46, cell: 38, size: 30, wrong: 3828 }), 216);

  /* chain 1: adding with a carry, 2 456 + 1 372 */
  var picAlign = card(calc('+', 2456, 1372, { cx: 130, y: 16, upto: 0 }) + [3, 2, 1, 0].map(function (p, i) {
    var y = 22 + i * 46;
    return '<rect x="262" y="' + y + '" width="22" height="22" rx="5" fill="' + P[p].fill + '" stroke="' + P[p].ink + '" stroke-width="2.5"/>' +
      T(292, y + 19, P[p].vi.replace('hàng ', ''), P[p].en, { size: 22, weight: 800, fill: P[p].ink, anchor: 'start' });
  }).join(''), 212);
  var picAddOnes = card(calc('+', 2456, 1372, { cx: 130, y: 16, upto: 1, hi: 0 }) + ann('6 + 2', '= 8', P[0].ink) + arrow(380, 186, 280, 186, MUTED), 212);
  var picTenRods = card((function () {
    var s = '<rect x="6" y="8" width="152" height="128" rx="10" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="7 5"/>';
    for (var i = 0; i < 10; i++) s += rod(14 + i * 14, 17, 11);
    s += rod(172, 17, 11) + rod(188, 17, 11) + arrow(206, 72, 238, 72, MUTED) + flat(248, 17, 11) + rod(366, 17, 11) + rod(381, 17, 11);
    return s + T(104, 172, '12 chục', '12 tens', { size: 26, weight: 800, fill: P[1].ink }) +
      T(318, 172, '1 trăm 2 chục', '1 hundred 2 tens', { size: 24, weight: 800, fill: P[2].ink });
  })(), 212);
  var picAddDone = card(calc('+', 2456, 1372, { cx: 130, y: 16 }) + ann('4 + 3 + 1', '= 8', P[2].ink, 322, 84) +
    T(322, 178, 'nhớ 1', 'carry 1', { size: 24, weight: 800, fill: RED }), 216);

  /* check: Nam wrote 52 under 23 (lệch hàng) */
  var figMisalign = card(T(46, 40, 'Nam', 'Nam', { size: 24, weight: 800, fill: '#1d4ed8' }) + calc('+', 2345, 52, { cx: 210, y: 14, shift: 2, wrong: 7545 }), 212);

  /* chain 2: subtracting, the Vietnamese way: 7 352 − 2 816 */
  var picSubOnes = card(calc('-', 7352, 2816, { cx: 130, y: 6, upto: 1, hi: 0 }) + ann('12 − 6', '= 6', P[0].ink, 325, 104), 220);
  var picSubTens = card(calc('-', 7352, 2816, { cx: 130, y: 6, upto: 2, hi: 1 }) + ann('1 + 1 = 2', '5 − 2 = 3', P[1].ink, 322, 104, 30), 220);
  var picSubDone = card(calc('-', 7352, 2816, { cx: 130, y: 6 }) + ann('= 4 536', null, PURPLE, 318, 112), 220);
  var picSubCheck = card(calc('+', 4536, 2816, { cx: 130, y: 16 }) + ann('7 352', null, GREEN, 318) + tick(300, 130), 212);

  /* chain 3: multiplying, 1 427 × 3 */
  var picMulMeaning = card(num(200, 56, '1 427', 34, INK) + num(200, 100, '1 427', 34, INK) + num(200, 144, '1 427', 34, INK) +
    num(128, 100, '+', 34, MUTED) + num(128, 144, '+', 34, MUTED) + '<path d="M120,160 H280" stroke="' + INK + '" stroke-width="3"/>' +
    num(200, 200, '= 1 427 × 3', 34, PURPLE), 220);
  var picMulOnes = card(calc('x', 1427, 3, { cx: 130, y: 12, upto: 1, hi: 0 }) + ann('3 × 7', '= 21', P[0].ink), 204);
  var picMulTens = card(calc('x', 1427, 3, { cx: 130, y: 12, upto: 2, hi: 1 }) + ann('3 × 2 = 6', '6 + 2 = 8', P[1].ink, 322, 92, 30), 204);
  var picMulDone = card(calc('x', 1427, 3, { cx: 130, y: 12 }) + ann('= 4 281', null, PURPLE, 318), 204);

  /* chain 4: dividing from the left, 2 416 : 4 (the 0 in the quotient) */
  function divCard(a, d, o, right) { return card(M.divSvg(a, d, Object.assign({ x: 16, y: 10 }, o)) + (right || ''), M.divHeight(a, d) + 20); }
  var picDiv1 = divCard(2416, 4, { upto: 1, hi: 0 }, ann('24 : 4', '= 6', PURPLE, 342, 140));
  var picDiv2 = divCard(2416, 4, { upto: 2, hi: 1 }, ann('1 : 4', '= 0', RED, 342, 140));
  var picDiv3 = divCard(2416, 4, { upto: 3, hi: 2 }, ann('16 : 4', '= 4', PURPLE, 342, 140));
  /* check: 3 627 : 3 */
  var figDivAsk = card(M.divSvg(3627, 3, { x: 90, y: 10, upto: 0, rows: 2 }) + num(286, 100, '?', 40, RED), 116);

  /* chain 5: dividing with a remainder, 1 250 : 4 = 312 (dư 2) */
  var picRemLayout = divCard(1250, 4, {}, num(345, 172, '2 < 4', 30, RED));
  var picCandy = card(plate(56, 56, 2) + plate(150, 56, 2) + plate(244, 56, 2) + plate(338, 56, 2) +
    '<rect x="270" y="112" width="120" height="64" rx="14" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6"/>' + candy(310, 144, true) + candy(350, 144, true) +
    num(130, 160, '10 : 4 = 2', 32, PURPLE) + T(330, 206, 'dư 2', 'left over: 2', { size: 24, weight: 800, fill: RED }) +
    T(130, 206, 'mỗi đĩa 2', '2 on each plate', { size: 24, weight: 800, fill: INK }), 236);
  var picRemCheck = card(calc('x', 312, 4, { cx: 110, y: 16 }) + ann('+ 2', '= 1 250', GREEN, 300) + tick(282, 170), 212);

  /* chain 6: mental maths with round thousands */
  var picThousandsAdd = card((function () {
    var s = '';
    for (var i = 0; i < 3; i++) s += cube(14 + i * 48, 30, 3.4, 9);
    s += num(171, 66, '+', 34, MUTED);
    for (var j = 0; j < 4; j++) s += cube(194 + j * 48, 30, 3.4, 9);
    return s + num(200, 126, '3 000 + 4 000 = 7 000', 32, P[3].ink) + T(200, 172, '3 nghìn + 4 nghìn = 7 nghìn', '3 thousands + 4 thousands = 7 thousands', { size: 22, weight: 700, fill: INK });
  })(), 204);
  var picThousandsDiv = card((function () {
    var s = '';
    [40, 222].forEach(function (bx) {
      s += '<rect x="' + bx + '" y="10" width="138" height="104" rx="14" fill="#fff" stroke="' + P[3].ink + '" stroke-width="3" stroke-dasharray="8 6"/>';
      for (var i = 0; i < 4; i++) s += cube(bx + 12 + (i % 2) * 58, 30 + Math.floor(i / 2) * 44, 3.2, 8);
    });
    return s + num(200, 152, '8 000 : 2 = 4 000', 32, P[3].ink) + T(200, 190, '8 nghìn : 2 = 4 nghìn', '8 thousands ÷ 2 = 4 thousands', { size: 22, weight: 700, fill: INK });
  })(), 222);

  /* ---------- summary map: the four written calculations, one row each ---------- */
  var figMap = (function () {
    var o = { cx: 120, cell: 38, size: 26 }, y = 88, rows = '';
    function row(h, inner, name, rule, color) {
      var out = '<rect x="8" y="' + y + '" width="384" height="' + h + '" rx="16" fill="#fff" stroke="' + color + '" stroke-width="3"/>' + inner(y + 6) +
        T(322, y + h / 2 - 20, name[0], name[1], { size: 28, weight: 800, fill: color }) + T(322, y + h / 2 + 40, rule[0], rule[1], { size: 22, weight: 800, fill: INK });
      y += h + 8;
      return out;
    }
    rows += row(colH('+', o) + 12, function (t) { return calc('+', 2456, 1372, Object.assign({ y: t }, o)); }, ['Cộng', 'Add'], ['nhớ 1', 'carry 1'], P[3].ink);
    rows += row(colH('-', o) + 12, function (t) { return calc('-', 7352, 2816, Object.assign({ y: t }, o)); }, ['Trừ', 'Subtract'], ['12 − 6, nhớ 1', '12 − 6, carry 1'], P[2].ink);
    rows += row(colH('x', o) + 12, function (t) { return calc('x', 1427, 3, Object.assign({ y: t }, o)); }, ['Nhân', 'Multiply'], ['phải → trái', 'right → left'], '#c2410c');
    rows += row(M.divHeight(1250, 4, { size: 26 }) + 14, function (t) { return M.divSvg(1250, 4, { x: 14, y: t, cell: 34, size: 26 }); }, ['Chia', 'Divide'], ['dư 2 < 4', 'remainder 2 < 4'], PURPLE);
    var H = y + 2;
    return '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' +
      '<rect x="30" y="10" width="340" height="64" rx="32" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 40, 'Đặt tính rồi tính', 'Write it in columns', { size: 26, weight: 800, fill: PURPLE }) + rows + '</svg>';
  })();

  /* key point: line up, then work right to left */
  var picKpAlign = card(calc('+', 2456, 1372, { cx: 200, y: 8, upto: 0 }) + arrow(300, 206, 100, 206, RED), 220);

  /* apply: 1 250 cakes in boxes of 4 -> 312 full boxes and 2 cakes that still need a box */
  var figBoxes = card((function () {
    var s = '';
    for (var i = 0; i < 3; i++) {
      s += '<rect class="cake-box" x="' + (12 + i * 82) + '" y="24" width="72" height="72" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
      s += heap(48 + i * 82, 60, 4, function (x, y) { return candy(x, y, false); });
    }
    s += num(272, 70, '…', 34, MUTED);
    s += '<rect class="cake-box" x="306" y="24" width="72" height="72" rx="12" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6"/>' + candy(330, 60, true) + candy(354, 60, true);
    return s + T(130, 140, '312 hộp đầy', '312 full boxes', { size: 24, weight: 800, fill: '#b45309' }) + T(342, 140, 'còn 2', '2 left', { size: 24, weight: 800, fill: RED }) +
      T(200, 198, '1 250 : 4 = 312 (dư 2)', '1 250 ÷ 4 = 312 remainder 2', { size: 28, weight: 800, fill: INK });
  })(), 238);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 3, CC BY 4.0; words and pictures our own) ---------- */
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* why, after the whole-thousands chain: 2 915 + 3 120 estimated with the nearest whole thousands */
  var picEstimate = card(box(14, 26, 178, 52, '#eff6ff', '#2563eb') + num(103, 60, '2 915 → 3 000', 22, INK) +
    box(208, 26, 178, 52, '#eff6ff', '#2563eb') + num(297, 60, '3 120 → 3 000', 22, INK) +
    num(200, 132, '3 000 + 3 000 = 6 000', 26, GREEN) +
    T(200, 180, 'Tổng gần 6 000', 'Sum near 6 000', { size: 22, weight: 800, fill: INK }), 220);
  /* why check after c-align: the thousands digit of the bought books changes from 1 to 2 (ringed) */
  function digitLine(y, s, ring) {
    var w = function (ch) { return ch === ' ' ? 10 : 18; }, total = 0, x, out = '', i;
    for (i = 0; i < s.length; i++) total += w(s[i]);
    x = 200 - total / 2;
    for (i = 0; i < s.length; i++) {
      var cx = x + w(s[i]) / 2;
      if (i === ring) out += '<rect class="ring" x="' + (cx - 12) + '" y="' + (y - 26) + '" width="24" height="33" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>';
      if (s[i] !== ' ') out += num(cx, y, s[i], 24, INK);
      x += w(s[i]);
    }
    return out;
  }
  var picWhatifAdd = card(digitLine(66, '2 456 + 1 372 = 3 828', 8) + arrow(200, 88, 200, 120, MUTED, 4) + digitLine(156, '2 456 + 2 372 = ?', 8), 200);
  /* apply, after a-money: biscuits and candy, no answer shown */
  var picShop = card(box(14, 30, 156, 100, '#ffffff', '#2563eb') + T(92, 60, 'Bánh', 'Biscuits', { size: 22, weight: 800, fill: INK }) + num(92, 118, '4 890', 26, INK) +
    num(200, 92, '+', 30, MUTED) +
    box(230, 30, 156, 100, '#ffffff', '#2563eb') + T(308, 60, 'Kẹo', 'Candy', { size: 22, weight: 800, fill: INK }) + num(308, 118, '2 120', 26, INK) +
    T(200, 172, 'Ước lượng: ?', 'Estimate: ?', { size: 22, weight: 800, fill: '#ea580c' }), 214);

  KL.registerLesson({
    id: 'm3-ops-10000',
    version: 4,
    minutes: 25,
    summary: q('Vì sao 2 456 + 1 372 ra 3 828 chứ không phải 3 728? Cùng đặt tính cộng, trừ, nhân, chia đến 10 000.', 'Why is 2 456 + 1 372 equal to 3 828 and not 3 728? Let\'s write sums in columns: add, subtract, multiply and divide up to 10 000.'),

    terms: [
      { vi: 'đặt tính rồi tính', en: 'write in columns, then work it out', note: q('viết các chữ số cùng hàng thẳng cột', 'digits of the same place go in one column') },
      { vi: 'nhớ', en: 'carry', note: q('đủ 10 ở một hàng thì đưa 1 sang hàng bên trái', '10 in one place moves 1 to the place on the left') },
      { vi: 'tổng', en: 'sum' },
      { vi: 'hiệu', en: 'difference' },
      { vi: 'tích', en: 'product' },
      { vi: 'thương', en: 'quotient' },
      { vi: 'số bị chia, số chia', en: 'dividend, divisor' },
      { vi: 'số dư', en: 'remainder', note: q('luôn bé hơn số chia', 'always less than the divisor') },
      { vi: 'thử lại', en: 'check (with the opposite operation)' },
      { vi: 'tính nhẩm', en: 'mental maths' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng, trừ, nhân, chia trong phạm vi 10 000: video 1', en: 'Adding, subtracting, multiplying and dividing within 10 000: video 1 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=_4X6wHMwgrA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng, trừ, nhân, chia trong phạm vi 10 000: video 2', en: 'Adding, subtracting, multiplying and dividing within 10 000: video 2 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=EoVdz9l7-LE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng, trừ, nhân, chia trong phạm vi 10 000: video 3', en: 'Adding, subtracting, multiplying and dividing within 10 000: video 3 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=UZwYenhydpI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cộng có nhớ số có bốn chữ số (tiếng Anh)', 'Adding four-digit numbers with regrouping'),
        url: search('4 digit addition with regrouping for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia dài cho số có một chữ số (tiếng Anh)', 'Long division by a one-digit number for kids'),
        url: search('long division 4 digit by 1 digit for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Thư viện có 2 456 cuốn sách. Trường mua thêm 1 372 cuốn. An và Minh cùng đặt tính để tìm tổng.', 'The library has 2 456 books. The school buys 1 372 more. An and Minh both write the sum in columns.'),
        figure: { svg: figHook,
          alt: q('Hai phép cộng 2 456 + 1 372. An ra 3 728. Minh ra 3 828.', 'Two written sums 2 456 + 1 372. An gets 3 728. Minh gets 3 828.') },
        prompt: q('Ai tính đúng?', 'Who is right?'),
        options: [
          { text: q('An: 3 728', 'An: 3 728') },
          { text: q('Minh: 3 828', 'Minh: 3 828') },
          { text: q('Cả hai đều đúng', 'Both are right') }
        ],
        answer: 1,
        reveal: q('Minh đúng. Ở hàng chục, 5 chục + 7 chục = 12 chục, tức là 1 trăm và 2 chục.\nAn quên nhớ 1 sang hàng trăm nên thiếu 100 cuốn.', 'Minh is right. In the tens, 5 tens + 7 tens = 12 tens, that is 1 hundred and 2 tens.\nAn forgot to carry 1 to the hundreds, so 100 books are missing.')
      },

      explore: {
        intro: q('Máy đặt tính làm từng bước như con viết vào vở. Con chọn phép tính, chọn số, rồi bấm **Bước tiếp**.', 'The column machine works step by step, like you do in your notebook. Choose an operation and the numbers, then press **Next step**.'),
        widget: 'm3-ops-10000/column-calc',
        tasks: [
          { id: 'add', auto: true, text: q('Chọn 2 456 + 1 372 và bấm “Bước tiếp” đến hết. Hàng nào phải nhớ 1?', 'Choose 2 456 + 1 372 and press “Next step” to the end. Which place has to carry 1?') },
          { id: 'sub', auto: true, text: q('Chọn phép trừ 7 352 − 2 816. Con thấy số nhớ màu đỏ thêm vào đâu?', 'Choose the subtraction 7 352 − 2 816. Where does the red carry go?') },
          { id: 'mul', auto: true, text: q('Chọn 1 427 × 3. Con thấy nhớ 2 ở hàng nào?', 'Choose 1 427 × 3. In which place do you carry 2?') },
          { id: 'div', auto: true, text: q('Chọn 2 416 : 4. Vì sao thương có chữ số 0?', 'Choose 2 416 ÷ 4. Why is there a 0 in the answer?') },
          { id: 'check', auto: true, text: q('Làm xong một phép tính, bấm “Thử lại”.', 'Finish a calculation, then press “Check it”.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Đặt tính:** viết các số thẳng cột theo hàng, rồi tính từng hàng.', '**Write in columns:** line the numbers up by place, then work one place at a time.') },
          { type: 'chain', title: q('Cộng có nhớ: 2 456 + 1 372', 'Adding with a carry: 2 456 + 1 372'), items: [
            { svg: picAlign, alt: q('Phép cộng 2 456 + 1 372 đặt thẳng cột. Bốn cột màu: nghìn, trăm, chục, đơn vị.', '2 456 + 1 372 written in columns. Four coloured columns: thousands, hundreds, tens, ones.'),
              text: q('Đặt tính: chữ số cùng hàng thẳng cột với nhau.', 'Write it in columns: digits of the same place line up.') },
            { svg: picAddOnes, alt: q('Cột đơn vị có vòng khoanh: 6 + 2 = 8, viết 8.', 'The ones column is ringed: 6 + 2 = 8, write 8.'),
              text: q('Cộng từ phải sang trái. Hàng đơn vị: 6 + 2 = 8.', 'Add from right to left. Ones: 6 + 2 = 8.') },
            { svg: picTenRods, alt: q('12 thanh chục. 10 thanh đổi thành 1 tấm trăm, còn 2 thanh.', '12 tens rods. 10 rods are swapped for 1 hundreds flat, 2 rods stay.'),
              text: q('5 chục + 7 chục = 12 chục = 1 trăm 2 chục.', '5 tens + 7 tens = 12 tens = 1 hundred 2 tens.') },
            { svg: picAddDone, alt: q('Phép cộng xong: 2 456 + 1 372 = 3 828. Chữ số nhớ 1 màu đỏ ở trên hàng trăm.', 'The finished sum: 2 456 + 1 372 = 3 828. A small red carried 1 sits above the hundreds.'),
              text: q('Viết 2, nhớ 1. Hàng trăm: 4 + 3 + 1 = 8.', 'Write 2, carry 1. Hundreds: 4 + 3 + 1 = 8.') }
          ] },
          { type: 'check', question: { id: 'c-align', type: 'mcq',
            figure: { svg: figMisalign, alt: q('Nam viết 2 345 + 52 với 52 nằm dưới 23, ra 7 545.', 'Nam writes 2 345 + 52 with 52 under the 23 and gets 7 545.') },
            prompt: q('Nam đặt tính 2 345 + 52 như hình. Nam làm đúng không?', 'Nam writes 2 345 + 52 like this. Is it right?'),
            options: [
              { text: q('Sai, 52 phải thẳng cột với 45', 'Wrong: 52 must line up under 45'), correct: true, feedback: q('Đúng! 2 là đơn vị nên phải nằm dưới 5. Tổng đúng là 2 397.', 'Yes! The 2 is ones, so it goes under the 5. The right sum is 2 397.') },
              { text: q('Đúng, Nam cộng ra 7 545', 'Right: Nam gets 7 545'), feedback: q('Thêm 52 mà tổng tăng hơn 5 000 sao? Vì Nam viết lệch 52 thành 5 200.', 'Adding 52 makes it grow by over 5 000? The 52 was shifted and became 5 200.') },
              { text: q('Sai, phải viết số bé ở trên trước', 'Wrong: the smaller number goes on top'), feedback: q('Số nào ở trên cũng được. Nam sai vì viết 52 lệch sang trái.', 'Either number can go on top. The mistake is that 52 moved to the left.') }
            ],
            explain: q('Đơn vị thẳng đơn vị, chục thẳng chục, nên 2 345 + 52 = 2 397.', 'Ones under ones, tens under tens: 2 345 + 52 = 2 397.') } },
          { type: 'check', question: { id: 'm3-ops10k-check-whatif-add', type: 'mcq', kind: 'what-if',
            prompt: q('2 456 + 1 372 = 3 828. Nếu trường mua 2 372 cuốn thay vì 1 372 thì có mấy cuốn?', '2 456 + 1 372 = 3 828. If the school buys 2 372 books instead of 1 372, how many are there?'),
            figure: { svg: picWhatifAdd, alt: q('Phép cộng 2 456 cộng 1 372 bằng 3 828 ở trên và 2 456 cộng 2 372 bằng dấu hỏi ở dưới, khoanh chữ số hàng nghìn đổi từ 1 sang 2.', '2 456 + 1 372 = 3 828 above 2 456 + 2 372 = ?, with the thousands digit circled from 1 to 2.') },
            options: [
              { text: q('4 828 cuốn', '4 828 books'), correct: true, feedback: q('Đúng rồi. 2 372 hơn 1 372 đúng 1 000, nên tổng tăng thêm 1 000 thành 4 828 cuốn.', 'Right. 2 372 is 1 000 more than 1 372, so the sum grows by 1 000 to 4 828 books.') },
              { text: q('3 928 cuốn', '3 928 books'), feedback: q('Chưa đúng. Con chỉ cộng thêm 100. 2 372 nhiều hơn 1 372 là 1 000 chứ không phải 100.', 'Not yet. You added only 100. 2 372 is 1 000 more than 1 372, not 100.') },
              { text: q('3 829 cuốn', '3 829 books'), feedback: q('Chưa đúng. Chữ số 1 đổi thành 2 ở hàng nghìn, nên tổng tăng 1 000 chứ không phải 1.', 'Not yet. The 1 changed to 2 in the thousands place, so the sum grows by 1 000, not 1.') }
            ],
            explain: q('Số hạng tăng 1 000 thì tổng cũng tăng 1 000: 3 828 + 1 000 = 4 828 cuốn.', 'When one addend grows by 1 000, the sum grows by 1 000: 3 828 + 1 000 = 4 828 books.') } },
          { type: 'callout', kind: 'myth', text: q('**“Quên nhớ cũng không sao.”** Sai! 2 456 + 1 372 mà quên nhớ thì ra 3 728, thiếu hẳn 1 trăm.', '**“Forgetting the carry is no big deal.”** Wrong! 2 456 + 1 372 without the carry gives 3 728, a whole hundred short.') },
          { type: 'chain', title: q('Trừ có nhớ: 7 352 − 2 816', 'Subtracting with a carry: 7 352 − 2 816'), items: [
            { svg: picSubOnes, alt: q('Hàng đơn vị: 2 không trừ được 6, lấy 12 − 6 = 6. Số 1 đỏ cạnh số 2, số +1 đỏ dưới hàng chục của số trừ.', 'Ones: 2 is less than 6, so 12 − 6 = 6. A red 1 by the 2, and a red +1 under the tens of the bottom number.'),
              text: q('2 không trừ được 6, lấy 12 − 6 = 6, nhớ 1.', '2 is less than 6: take 12 − 6 = 6, carry 1.') },
            { svg: picSubTens, alt: q('Hàng chục: 1 thêm 1 bằng 2, 5 − 2 = 3.', 'Tens: 1 plus 1 is 2, 5 − 2 = 3.'),
              text: q('1 thêm 1 bằng 2. Hàng chục: 5 − 2 = 3.', '1 plus 1 is 2. Tens: 5 − 2 = 3.') },
            { svg: picSubDone, alt: q('Phép trừ xong: 7 352 − 2 816 = 4 536.', 'The finished subtraction: 7 352 − 2 816 = 4 536.'),
              text: q('Làm tiếp như vậy: 7 352 − 2 816 = 4 536.', 'Keep going the same way: 7 352 − 2 816 = 4 536.') },
            { svg: picSubCheck, alt: q('Thử lại: 4 536 + 2 816 = 7 352, đúng bằng số bị trừ.', 'Check: 4 536 + 2 816 = 7 352, the number we started with.'),
              text: q('Thử lại: 4 536 + 2 816 = 7 352. Đúng!', 'Check: 4 536 + 2 816 = 7 352. Right!') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“2 không trừ được 6 thì lấy 6 − 2.”** Sai! Như thế ra 4. Phải lấy 12 − 6 = 6, rồi nhớ 1.', '**“If 2 minus 6 does not work, do 6 − 2.”** Wrong! That gives 4. Take 12 − 6 = 6, then carry 1.') },
          { type: 'chain', title: q('Nhân: 1 427 × 3', 'Multiplying: 1 427 × 3'), items: [
            { svg: picMulMeaning, alt: q('1 427 + 1 427 + 1 427 = 1 427 × 3.', '1 427 + 1 427 + 1 427 = 1 427 × 3.'),
              text: q('1 427 × 3 là 1 427 lấy 3 lần.', '1 427 × 3 means 1 427 taken 3 times.') },
            { svg: picMulOnes, alt: q('Hàng đơn vị: 3 × 7 = 21, viết 1, nhớ 2 màu đỏ trên hàng chục.', 'Ones: 3 × 7 = 21, write 1, a red carried 2 above the tens.'),
              text: q('Từ phải sang: 3 × 7 = 21, viết 1, nhớ 2.', 'From the right: 3 × 7 = 21, write 1, carry 2.') },
            { svg: picMulTens, alt: q('Hàng chục: 3 × 2 = 6, thêm 2 bằng 8, viết 8.', 'Tens: 3 × 2 = 6, plus 2 is 8, write 8.'),
              text: q('3 × 2 = 6, thêm 2 nhớ là 8, viết 8.', '3 × 2 = 6, plus the carried 2 is 8, write 8.') },
            { svg: picMulDone, alt: q('Phép nhân xong: 1 427 × 3 = 4 281.', 'The finished multiplication: 1 427 × 3 = 4 281.'),
              text: q('Hàng trăm: 3 × 4 = 12, nhớ 1. Được 4 281.', 'Hundreds: 3 × 4 = 12, carry 1. The answer is 4 281.') }
          ] },
          { type: 'chain', title: q('Chia: 2 416 : 4', 'Dividing: 2 416 ÷ 4'), items: [
            { svg: picDiv1, alt: q('Phép chia 2 416 : 4. Khoanh 24. 24 : 4 = 6, viết 6 vào thương.', '2 416 ÷ 4 written out. 24 is ringed. 24 ÷ 4 = 6, write 6 in the answer.'),
              text: q('Chia từ trái: 2 bé hơn 4, lấy 24 : 4 = 6.', 'Divide from the left: 2 is less than 4, so 24 ÷ 4 = 6.') },
            { svg: picDiv2, alt: q('Hạ 1, được 01. 1 : 4 được 0, viết 0 vào thương.', 'Bring down 1 to make 01. 1 ÷ 4 is 0, write 0 in the answer.'),
              text: q('Hạ 1, 1 bé hơn 4 nên được 0, viết 0 vào thương.', 'Bring down 1. 1 is less than 4: write 0 in the answer.') },
            { svg: picDiv3, alt: q('Hạ 6, được 16. 16 : 4 = 4. Thương là 604, số dư 0.', 'Bring down 6 to make 16. 16 ÷ 4 = 4. The answer is 604, remainder 0.'),
              text: q('Hạ 6, được 16. 16 : 4 = 4. Thương là 604.', 'Bring down 6: 16. 16 ÷ 4 = 4. The answer is 604.') }
          ] },
          { type: 'check', question: { id: 'c-zero', type: 'mcq',
            figure: { svg: figDivAsk, alt: q('Phép chia 3 627 : 3 chưa có thương.', 'The division 3 627 ÷ 3, answer not written yet.') },
            prompt: q('3 627 : 3 bằng bao nhiêu?', 'What is 3 627 ÷ 3?'),
            options: [
              { text: q('1 209', '1 209'), correct: true, feedback: q('Đúng! Hạ 2, mà 2 bé hơn 3 nên viết 0. Rồi 27 : 3 = 9.', 'Yes! Bring down 2: 2 is less than 3, so write 0. Then 27 ÷ 3 = 9.') },
              { text: q('129', '129'), feedback: q('Con quên số 0. Hạ 2 mà 2 bé hơn 3 thì vẫn phải viết 0 vào thương.', 'You forgot the 0. When 2 is less than 3, you still write 0 in the answer.') },
              { text: q('1 290', '1 290'), feedback: q('Số 0 đặt sai chỗ. Thử lại: 1 290 × 3 = 3 870, không phải 3 627.', 'The 0 is in the wrong place. Check: 1 290 × 3 = 3 870, not 3 627.') }
            ],
            explain: q('Mỗi lần hạ một chữ số là viết một chữ số vào thương, kể cả số 0.', 'Every digit you bring down puts one digit in the answer, even a 0.') } },
          { type: 'chain', title: q('Chia có dư: 1 250 : 4', 'Dividing with a remainder: 1 250 ÷ 4'), items: [
            { svg: picRemLayout, alt: q('1 250 : 4 = 312, số dư 2 màu đỏ. 2 bé hơn 4.', '1 250 ÷ 4 = 312, the remainder 2 in red. 2 is less than 4.'),
              text: q('1 250 : 4 = 312, dư 2.', '1 250 ÷ 4 = 312, remainder 2.') },
            { svg: picCandy, alt: q('10 viên kẹo chia vào 4 đĩa, mỗi đĩa 2 viên, còn dư 2 viên.', '10 candies shared on 4 plates, 2 on each plate, 2 left over.'),
              text: q('Lần cuối: 10 kẹo chia 4 đĩa, mỗi đĩa 2, dư 2.', 'Last step: 10 candies on 4 plates, 2 each, 2 left.') },
            { svg: picRemCheck, alt: q('Thử lại: 312 × 4 = 1 248, cộng 2 bằng 1 250.', 'Check: 312 × 4 = 1 248, plus 2 is 1 250.'),
              text: q('Thử lại: 312 × 4 + 2 = 1 250.', 'Check: 312 × 4 + 2 = 1 250.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“1 250 : 4 = 311 (dư 6).”** Còn 6 thì chia tiếp được, vì 6 lớn hơn 4. Số dư luôn bé hơn số chia.', '**“1 250 ÷ 4 = 311 remainder 6.”** With 6 left you can divide again, because 6 is more than 4. The remainder is always less than the divisor.') },
          { type: 'chain', title: q('Tính nhẩm số tròn nghìn', 'Mental maths with whole thousands'), items: [
            { svg: picThousandsAdd, alt: q('3 khối nghìn và 4 khối nghìn là 7 khối nghìn.', '3 thousand cubes and 4 thousand cubes make 7 thousand cubes.'),
              text: q('3 nghìn + 4 nghìn = 7 nghìn, tức là 7 000.', '3 thousands + 4 thousands = 7 thousands, that is 7 000.') },
            { svg: picThousandsDiv, alt: q('8 khối nghìn chia thành 2 nhóm, mỗi nhóm 4 khối.', '8 thousand cubes in 2 groups, 4 cubes in each.'),
              text: q('8 nghìn chia 2 được 4 nghìn, tức là 4 000.', '8 thousands shared by 2 is 4 thousands, that is 4 000.') }
          ] },
          { type: 'figure', id: 'm3-ops10k-fig-estimate', svg: picEstimate,
            alt: q('Sơ đồ lấy số tròn nghìn gần nhất của 2 915 là 3 000 và 3 120 là 3 000, cộng lại bằng 6 000 để ước lượng tổng gần 6 000.', 'Diagram taking the nearest whole thousand of 2 915 and 3 120 as 3 000 each, adding to 6 000 to estimate a sum near 6 000.'),
            caption: q('Lấy số tròn nghìn gần nhất để ước lượng trước khi tính.', 'Use the nearest whole thousands to estimate first.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn phép tính đặt theo cột. Cộng 2 456 + 1 372 = 3 828 có nhớ 1. Trừ 7 352 − 2 816 = 4 536. Nhân 1 427 × 3 = 4 281. Chia 1 250 : 4 = 312, dư 2, số dư bé hơn số chia.', 'A map of the four written calculations. Add 2 456 + 1 372 = 3 828 with a carry. Subtract 7 352 − 2 816 = 4 536. Multiply 1 427 × 3 = 4 281. Divide 1 250 ÷ 4 = 312 remainder 2, the remainder is less than the divisor.'),
          caption: q('Bốn phép tính trong một hình.', 'The four operations in one picture.') },
        links: [
          { lesson: 'm3-numbers-10000', note: q('Ở bài trước, con đã biết 10 đơn vị = 1 chục, 10 chục = 1 trăm, 10 trăm = 1 nghìn. Khi cộng, “nhớ 1” là đổi 10 ở một hàng thành 1 ở hàng bên trái.', 'Last lesson: 10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1 thousand. When adding, “carry 1” is swapping 10 in one place for 1 in the place on its left.') },
          { lesson: 'm3-mul-div', note: q('Ở bài nhân chia, số dư luôn bé hơn số chia. Quy tắc đó vẫn đúng với số lớn.', 'Multiplying and dividing: the remainder is always less than the divisor. That stays true for big numbers.') }
        ],
        keyPoints: [
          { svg: picKpAlign, alt: q('Phép cộng đặt thẳng cột, mũi tên đỏ từ phải sang trái.', 'A sum in columns, a red arrow from right to left.'), text: q('Thẳng cột, tính từ phải sang trái.', 'Line up, work right to left.') },
          { svg: picTenRods, alt: q('10 thanh chục đổi thành 1 tấm trăm.', '10 tens rods swapped for 1 hundreds flat.'), text: q('Đủ 10 thì nhớ 1 sang trái.', 'Ten or more: carry 1 left.') },
          { svg: picSubOnes, alt: q('2 không trừ được 6, lấy 12 − 6 rồi nhớ 1.', '2 is less than 6, so 12 − 6 and carry 1.'), text: q('Không trừ được thì thêm 10, nhớ 1.', 'Too small: add 10, then carry 1.') },
          { svg: picDiv2, alt: q('Hạ 1, 1 bé hơn 4, viết 0 vào thương.', 'Bring down 1, 1 is less than 4, write 0 in the answer.'), text: q('Chia từ trái, không quên số 0.', 'Divide from the left, keep the 0s.') },
          { svg: picCandy, alt: q('10 kẹo chia 4 đĩa, dư 2.', '10 candies on 4 plates, 2 left over.'), text: q('Số dư bé hơn số chia.', 'Remainder is less than the divisor.') },
          { svg: picSubCheck, alt: q('Thử lại phép trừ bằng phép cộng.', 'Checking a subtraction with an addition.'), text: q('Thử lại bằng phép tính ngược.', 'Check with the opposite operation.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-reverse', type: 'mcq', kind: 'find-error',
            figure: { svg: card(T(46, 40, 'Hà', 'Ha', { size: 24, weight: 800, fill: '#be185d' }) + calc('-', 5231, 1457, { cx: 210, y: 6, wrong: 4226 }), 220),
              alt: q('Hà tính 5 231 − 1 457 ra 4 226.', 'Ha works out 5 231 − 1 457 and gets 4 226.') },
            prompt: q('Hà tính 5 231 − 1 457 = 4 226. Hà sai ở đâu?', 'Ha works out 5 231 − 1 457 = 4 226. What went wrong?'),
            options: [
              { text: q('Hà lấy số dưới trừ số trên', 'Ha took the top digit from the bottom one'), correct: true, feedback: q('Đúng! 1 không trừ được 7 thì phải lấy 11 − 7 = 4, nhớ 1. Hà lại lấy 7 − 1 = 6.', 'Yes! 1 minus 7 does not work, so take 11 − 7 = 4 and carry 1. Ha did 7 − 1 = 6.') },
              { text: q('Hà đặt tính lệch hàng', 'Ha did not line up the places'), feedback: q('Các chữ số đã thẳng cột rồi. Con nhìn hàng đơn vị xem, gặp 1 − 7, Hà đã làm gì?', 'The digits are lined up. Look at the ones: 1 − 7, what did Ha do?') },
              { text: q('Hà phải tính từ trái sang phải', 'Ha should work from left to right'), feedback: q('Phép trừ tính từ phải sang trái, vì số nhớ đi sang hàng bên trái.', 'Subtraction goes right to left, because the carry moves to the place on the left.') }
            ],
            explain: q('Đúng là 5 231 − 1 457 = 3 774. Thử lại: 3 774 + 1 457 = 5 231.', 'The right answer is 5 231 − 1 457 = 3 774. Check: 3 774 + 1 457 = 5 231.') },

          { id: 'p-carry', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao 5 chục + 7 chục lại nhớ 1 sang hàng trăm?', 'Why do 5 tens + 7 tens carry 1 to the hundreds?'),
            options: [
              { text: q('Vì 10 chục là 1 trăm', 'Because 10 tens is 1 hundred'), correct: true, feedback: q('Đúng! 12 chục là 1 trăm và 2 chục. Viết 2, nhớ 1.', 'Yes! 12 tens is 1 hundred and 2 tens. Write 2, carry 1.') },
              { text: q('Vì hàng trăm luôn phải thêm 1', 'Because the hundreds always get 1 more'), feedback: q('Không phải lúc nào cũng vậy. 6 + 2 = 8 ở hàng đơn vị thì không nhớ gì.', 'Not always. 6 + 2 = 8 in the ones carries nothing.') },
              { text: q('Vì phép cộng nào cũng phải nhớ', 'Because every sum needs a carry'), feedback: q('Chỉ khi một hàng được 10 trở lên thì mới nhớ.', 'You carry only when one place reaches 10 or more.') }
            ],
            explain: q('Đủ 10 ở một hàng thì đổi thành 1 ở hàng bên trái.', 'Ten in one place swaps for 1 in the place on its left.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Phép chia nào viết đúng, phép chia nào viết sai?', 'Which divisions are written right, and which are wrong?'),
            buckets: [ { id: 'right', label: q('Đúng', 'Right') }, { id: 'wrong', label: q('Sai', 'Wrong') } ],
            items: [
              { text: q('2 416 : 4 = 604', '2 416 ÷ 4 = 604'), bucket: 'right', feedback: q('Thử lại: 604 × 4 = 2 416. Đúng.', 'Check: 604 × 4 = 2 416. Right.') },
              { text: q('2 416 : 4 = 64', '2 416 ÷ 4 = 64'), bucket: 'wrong', feedback: q('Quên chữ số 0 rồi, 64 × 4 chỉ bằng 256.', 'The 0 is missing: 64 × 4 is only 256.') },
              { text: q('1 250 : 4 = 312 (dư 2)', '1 250 ÷ 4 = 312 r 2'), bucket: 'right', feedback: q('312 × 4 + 2 = 1 250, và 2 bé hơn 4. Đúng.', '312 × 4 + 2 = 1 250, and 2 is less than 4. Right.') },
              { text: q('1 250 : 4 = 311 (dư 6)', '1 250 ÷ 4 = 311 r 6'), bucket: 'wrong', feedback: q('Số dư 6 lớn hơn số chia 4, còn chia tiếp được.', 'The remainder 6 is more than 4, so you can divide again.') },
              { text: q('4 812 : 4 = 1 203', '4 812 ÷ 4 = 1 203'), bucket: 'right', feedback: q('Thử lại: 1 203 × 4 = 4 812. Đúng.', 'Check: 1 203 × 4 = 4 812. Right.') },
              { text: q('4 812 : 4 = 123', '4 812 ÷ 4 = 123'), bucket: 'wrong', feedback: q('Quên số 0 khi hạ 1 vì 1 bé hơn 4, còn 123 × 4 chỉ bằng 492.', 'The 0 is missing when 1 is brought down: 123 × 4 = 492.') }
            ],
            explain: q('Thử lại bằng phép nhân, và nhớ số dư phải bé hơn số chia.', 'Check with multiplication, and remember the remainder must be less than the divisor.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('1 250 : 4 = 312 (dư 2). Nếu số bị chia là 1 252 thì sao?', '1 250 ÷ 4 = 312 remainder 2. What if we divide 1 252 instead?'),
            options: [
              { text: q('Được 313, không còn dư', '313, nothing left over'), correct: true, feedback: q('Đúng! 2 dư cũ thêm 2 mới là 4, đủ chia thêm một lần nữa.', 'Yes! The old 2 left plus 2 more makes 4, enough for one more share.') },
              { text: q('Được 312, còn dư 4', '312, remainder 4'), feedback: q('Dư 4 bằng số chia nên vẫn chia tiếp được. Số dư phải bé hơn 4.', 'A remainder of 4 equals the divisor, so you can still divide. It must be less than 4.') },
              { text: q('Vẫn được 312, dư 2 như cũ', 'Still 312, remainder 2'), feedback: q('Số bị chia thêm 2 thì số dư cũng đổi. Con thử lại: 312 × 4 + 2 = 1 250, không phải 1 252.', 'Two more changes the remainder. Check: 312 × 4 + 2 = 1 250, not 1 252.') }
            ],
            explain: q('Khi số dư thêm đủ bằng số chia, thương tăng thêm 1 và số dư về 0.', 'When the remainder grows to the divisor, the answer goes up by 1 and the remainder goes back to 0.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tính 1 425 × 4 theo đúng thứ tự.', 'Put the steps of 1 425 × 4 in the right order.'),
            items: [
              { text: q('4 × 5 = 20, viết 0, nhớ 2', '4 × 5 = 20, write 0, carry 2') },
              { text: q('4 × 2 = 8, thêm 2 bằng 10, viết 0, nhớ 1', '4 × 2 = 8, plus 2 is 10, write 0, carry 1') },
              { text: q('4 × 4 = 16, thêm 1 bằng 17, viết 7, nhớ 1', '4 × 4 = 16, plus 1 is 17, write 7, carry 1') },
              { text: q('4 × 1 = 4, thêm 1 bằng 5, viết 5', '4 × 1 = 4, plus 1 is 5, write 5') }
            ],
            wrongFeedback: q('Nhân bắt đầu từ hàng đơn vị (chữ số 5), rồi đi dần sang trái.', 'Multiplying starts with the ones (the digit 5), then moves left.'),
            explain: q('Nhân từ phải sang trái, mỗi bước cộng thêm số nhớ. 1 425 × 4 = 5 700.', 'Multiply from right to left, adding the carry each time. 1 425 × 4 = 5 700.') },

          { id: 'p-zero', type: 'numeric', kind: 'compute',
            prompt: q('Đặt tính rồi tính: 3 618 : 3 = ?', 'Write it in columns: 3 618 ÷ 3 = ?'),
            answer: 1206, tolerance: 0,
            commonErrors: [
              { value: 126, feedback: q('Con quên số 0. Hạ 1, mà 1 bé hơn 3, thì viết 0 vào thương.', 'You forgot the 0. When 1 is brought down and 1 is less than 3, write 0 in the answer.') },
              { value: 1260, feedback: q('Số 0 đặt sai chỗ. Thử lại: 1 260 × 3 = 3 780, không phải 3 618.', 'The 0 is in the wrong place. Check: 1 260 × 3 = 3 780, not 3 618.') }
            ],
            wrongFeedback: q('Chia từ trái sang: 3 : 3, hạ 6, hạ 1, hạ 8. Mỗi lần hạ là viết một chữ số vào thương.', 'Divide from the left: 3 ÷ 3, bring down 6, then 1, then 8. Each digit brought down gives one digit of the answer.'),
            explain: q('3 : 3 = 1; 6 : 3 = 2; 1 : 3 = 0 dư 1; 18 : 3 = 6. Vậy 3 618 : 3 = 1 206.', '3 ÷ 3 = 1; 6 ÷ 3 = 2; 1 ÷ 3 = 0 remainder 1; 18 ÷ 3 = 6. So 3 618 ÷ 3 = 1 206.') },

          { id: 'p-mental', type: 'numeric', kind: 'compute',
            prompt: q('Tính nhẩm: 6 000 : 3 = ?', 'Mental maths: 6 000 ÷ 3 = ?'),
            answer: 2000, tolerance: 0,
            commonErrors: [
              { value: 2, feedback: q('6 nghìn : 3 = 2 nghìn. Con quên chữ “nghìn” rồi, phải viết 2 000.', '6 thousands ÷ 3 = 2 thousands. You dropped the “thousands”: write 2 000.') },
              { value: 3000, feedback: q('3 000 là 6 000 − 3 000. Đây là phép chia, không phải phép trừ.', '3 000 is 6 000 − 3 000. This is dividing, not subtracting.') }
            ],
            wrongFeedback: q('Nghĩ 6 000 là 6 nghìn, rồi chia 6 cho 3.', 'Think of 6 000 as 6 thousands, then divide 6 by 3.'),
            explain: q('6 nghìn : 3 = 2 nghìn. Vậy 6 000 : 3 = 2 000.', '6 thousands ÷ 3 = 2 thousands. So 6 000 ÷ 3 = 2 000.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối phân tích số theo hàng với cộng tròn nghìn trong phạm vi 10 000\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Phân tích số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Place value</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">5 327 = 5 000 + 300 + 20 + 7</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Chữ số 5 ở hàng nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Digit 5 is in thousands place</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Cộng thêm 1 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Add 1 000</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">(5 + 1) nghìn → 6 327</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">(5 + 1) thousand → 6 327</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Chỉ hàng nghìn tăng thêm 1</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Only the thousands digit goes up by 1</text></g></svg>", alt: {"vi":"Nhờ biết 5 327 gồm 5 nghìn và 327, cộng thêm 1 000 chỉ làm tăng chữ số hàng nghìn từ 5 lên 6.","en":"Knowing 5 327 has 5 thousands, adding 1 000 only raises the thousands digit from 5 to 6."} },
            prompt: q('Bài trước con đã viết 5 327 = 5 000 + 300 + 20 + 7. Vậy 5 327 + 1 000 bằng bao nhiêu?', 'Last lesson you wrote 5 327 = 5 000 + 300 + 20 + 7. So what is 5 327 + 1 000?'),
            options: [
              { text: q('6 327', '6 327'), correct: true, feedback: q('Đúng! Thêm 1 nghìn thì chỉ chữ số hàng nghìn tăng thêm 1, từ 5 thành 6.', 'Yes! One more thousand only changes the thousands digit: 5 becomes 6.') },
              { text: q('5 337', '5 337'), feedback: q('Con cộng 1 vào hàng chục. 1 000 là 1 nghìn, phải cộng vào hàng nghìn.', 'You added 1 to the tens. 1 000 is 1 thousand, so it goes in the thousands.') },
              { text: q('15 327', '15 327'), feedback: q('Viết thêm số 1 ở đầu là sai. Thêm 1 nghìn vào 5 nghìn được 6 nghìn.', 'Writing a 1 in front is wrong. 5 thousands plus 1 thousand is 6 thousands.') }
            ],
            explain: q('Mỗi chữ số đứng ở một hàng. Cộng nghìn thì chỉ hàng nghìn đổi.', 'Each digit sits in a place. Adding thousands changes only the thousands.') }
        ]
      },

      apply: {
        intro: q('Đi chợ, xếp bánh, đếm hàng trong kho đều cần đặt tính. Làm xong, con nhớ **thử lại** nhé.', 'Shopping, packing cakes and counting goods all need written sums. When you finish, remember to **check**.'),
        figure: { svg: figBoxes,
          alt: q('Các hộp, mỗi hộp 4 cái bánh. 312 hộp đầy và còn 2 cái bánh lẻ.', 'Boxes with 4 cakes each. 312 full boxes and 2 cakes left over.'),
          caption: q('2 cái bánh lẻ vẫn cần một hộp nữa.', 'The 2 leftover cakes still need one more box.') },
        questions: [
          { id: 'a-money', type: 'mcq', kind: 'real-world',
            prompt: q('Con có 10 000 đồng, mua bút hết 3 500 đồng. Con còn bao nhiêu tiền?', 'You have 10 000 dong and buy a pen for 3 500 dong. How much is left?'),
            options: [
              { text: q('6 500 đồng', '6 500 dong'), correct: true, feedback: q('Đúng! Thử lại: 6 500 + 3 500 = 10 000.', 'Right! Check: 6 500 + 3 500 = 10 000.') },
              { text: q('7 500 đồng', '7 500 dong'), feedback: q('Con quên nhớ 1 ở hàng nghìn. Thử lại: 7 500 + 3 500 = 11 000, nhiều hơn 10 000.', 'You forgot to carry 1 in the thousands. Check: 7 500 + 3 500 = 11 000, more than 10 000.') },
              { text: q('13 500 đồng', '13 500 dong'), feedback: q('Mua đồ thì tiền ít đi. Con phải trừ chứ không cộng.', 'Buying something leaves less money. Subtract, do not add.') }
            ],
            explain: q('Tìm số tiền còn lại thì làm phép trừ: 10 000 − 3 500 = 6 500.', 'What is left is a subtraction: 10 000 − 3 500 = 6 500.') },
          { id: 'm3-ops10k-apply-estimate-shop', type: 'mcq', kind: 'real-world',
            prompt: q('Cửa hàng bán 4 890 gói bánh và 2 120 gói kẹo. Ước lượng tổng gần số nào nhất?', 'A shop sells 4 890 biscuit packs and 2 120 candy packs. Which estimate is closest to the total?'),
            figure: { svg: picShop, alt: q('Hai thẻ ghi bánh 4 890 và kẹo 2 120 nối bằng dấu cộng, phía dưới ghi ước lượng dấu hỏi.', 'Two cards showing Biscuits 4 890 and Candy 2 120 with a plus sign and Estimate: ? below.') },
            options: [
              { text: q('7 000 gói', '7 000 packs'), correct: true, feedback: q('Đúng rồi. 4 890 gần 5 000, 2 120 gần 2 000. Tổng gần 5 000 + 2 000 = 7 000 gói.', 'Right. 4 890 is near 5 000 and 2 120 is near 2 000. The total is near 7 000 packs.') },
              { text: q('6 000 gói', '6 000 packs'), feedback: q('Chưa đúng. 4 890 gần 5 000 hơn là 4 000, nên tổng gần 5 000 + 2 000 = 7 000.', 'Not yet. 4 890 is closer to 5 000 than 4 000, so the sum is near 7 000.') },
              { text: q('8 000 gói', '8 000 packs'), feedback: q('Chưa đúng. 2 120 gần 2 000 hơn là 3 000, nên tổng gần 5 000 + 2 000 = 7 000.', 'Not yet. 2 120 is closer to 2 000 than 3 000, so the sum is near 5 000 + 2 000 = 7 000.') }
            ],
            explain: q('Lấy số tròn nghìn gần nhất: 5 000 + 2 000 = 7 000 (tổng đúng là 7 010 gói).', 'Use the nearest whole thousands: 5 000 + 2 000 = 7 000 (the exact total is 7 010 packs).') },

          { id: 'a-boxes', type: 'mcq', kind: 'real-world',
            prompt: q('Có 1 250 cái bánh, xếp vào hộp, mỗi hộp 4 cái. Cần ít nhất mấy hộp để xếp hết?', '1 250 cakes go into boxes of 4. How many boxes are needed to pack them all?'),
            options: [
              { text: q('313 hộp', '313 boxes'), correct: true, feedback: q('Đúng! 312 hộp đầy, còn 2 cái nên cần thêm 1 hộp.', 'Yes! 312 full boxes, and the 2 left need one more box.') },
              { text: q('312 hộp', '312 boxes'), feedback: q('312 hộp chỉ chứa 1 248 cái. 2 cái bánh còn lại để đâu?', '312 boxes hold only 1 248 cakes. Where do the other 2 go?') },
              { text: q('1 246 hộp', '1 246 boxes'), feedback: q('1 246 là 1 250 − 4. Xếp mỗi hộp 4 cái là phép chia.', '1 246 is 1 250 − 4. Putting 4 in each box is a division.') }
            ],
            explain: q('1 250 : 4 = 312 (dư 2). Bánh dư vẫn cần hộp, nên thêm 1 hộp.', '1 250 ÷ 4 = 312 remainder 2. The leftover cakes still need a box, so add 1.') },

          { id: 'a-factory', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi ngày tiệm bánh làm 2 106 cái bánh. 4 ngày làm được bao nhiêu cái?', 'A bakery makes 2 106 cakes a day. How many in 4 days?'),
            options: [
              { text: q('8 424 cái', '8 424 cakes'), correct: true, feedback: q('Đúng! 4 × 6 = 24, viết 4, nhớ 2. 4 × 0 = 0, thêm 2 là 2.', 'Right! 4 × 6 = 24, write 4, carry 2. 4 × 0 = 0, plus 2 is 2.') },
              { text: q('8 404 cái', '8 404 cakes'), feedback: q('Con quên cộng nhớ 2 ở hàng chục rồi, 4 × 0 = 0, thêm 2 là 2.', 'You forgot the carried 2 in the tens: 4 × 0 = 0, plus 2 is 2.') },
              { text: q('2 110 cái', '2 110 cakes'), feedback: q('2 110 là 2 106 + 4. 4 ngày, mỗi ngày 2 106 cái thì phải nhân.', '2 110 is 2 106 + 4. Four days of 2 106 each means multiplying.') }
            ],
            explain: q('Lấy 2 106 gấp lên 4 lần: 2 106 × 4 = 8 424.', '2 106 taken 4 times: 2 106 × 4 = 8 424.') },

          { id: 'a-check', type: 'mcq', kind: 'explain',
            prompt: q('Lan tính 9 000 − 4 750 = 4 250. Thử lại bằng phép tính nào?', 'Lan works out 9 000 − 4 750 = 4 250. Which sum checks it?'),
            options: [
              { text: q('4 250 + 4 750', '4 250 + 4 750'), correct: true, feedback: q('Đúng! Lấy hiệu cộng số trừ sẽ ra số bị trừ: 4 250 + 4 750 = 9 000.', 'Yes! The difference plus the number taken away gives the start: 4 250 + 4 750 = 9 000.') },
              { text: q('9 000 + 4 750', '9 000 + 4 750'), feedback: q('Phép này không dùng kết quả 4 250 của Lan, nên không thử lại được.', 'This does not use Lan\'s answer 4 250, so it checks nothing.') },
              { text: q('4 250 − 4 750', '4 250 − 4 750'), feedback: q('Phép ngược của phép trừ là phép cộng, không phải phép trừ.', 'The opposite of subtracting is adding, not subtracting again.') }
            ],
            explain: q('Muốn thử lại phép trừ, con lấy hiệu cộng với số trừ.', 'To check a subtraction, add the difference and the number taken away.') }
        ],
        mission: q('Con nhờ bố mẹ đọc giá hai món đồ ở hoá đơn đi chợ. Con đặt tính cộng hai giá tiền, rồi thử lại bằng phép trừ.', 'Ask your parents for the prices of two things on a shopping receipt. Add them in columns, then check with a subtraction.')
      },

      review: {
        cards: [
          { id: 'align', front: q('Vì sao phải đặt tính thẳng cột?', 'Why must the digits line up in columns?'),
            back: q('Để đơn vị cộng với đơn vị, chục cộng với chục. Lệch hàng thì 52 thành 5 200.', 'So ones go with ones and tens with tens. Shift it and 52 becomes 5 200.') },
          { id: 'carry', front: q('Khi nào phải nhớ 1 sang hàng bên trái?', 'When do you carry 1 to the left?'),
            back: q('Khi một hàng được 10 trở lên. 10 chục đổi thành 1 trăm.', 'When one place reaches 10 or more. 10 tens swap for 1 hundred.'),
            figure: { svg: picTenRods, alt: q('10 thanh chục đổi thành 1 tấm trăm.', '10 tens rods swapped for 1 hundreds flat.') } },
          { id: 'borrow', front: q('2 không trừ được 6 thì làm thế nào?', 'What do you do when 2 minus 6 does not work?'),
            back: q('Lấy 12 − 6 = 6, viết 6, nhớ 1 vào chữ số tiếp theo của số trừ.', 'Take 12 − 6 = 6, write 6, and carry 1 to the next digit of the bottom number.') },
          { id: 'zero', front: q('Vì sao 2 416 : 4 = 604 có số 0?', 'Why is there a 0 in 2 416 ÷ 4 = 604?'),
            back: q('Hạ 1 thì 1 bé hơn 4, được 0. Phải viết 0 vào thương.', 'When 1 is brought down, 1 is less than 4, so it gives 0. The 0 must be written.'),
            figure: { svg: picDiv2, alt: q('Hạ 1, viết 0 vào thương.', 'Bring down 1, write 0 in the answer.') } },
          { id: 'remainder', front: q('Chia cho 4 mà dư 6 có được không? Vì sao?', 'Can the remainder be 6 when dividing by 4? Why?'),
            back: q('Không. Còn 6 thì chia tiếp được. Số dư luôn bé hơn số chia.', 'No. With 6 left you can divide again. The remainder is always less than the divisor.') },
          { id: 'check-div', front: q('Thử lại phép chia 1 250 : 4 = 312 (dư 2) thế nào?', 'How do you check 1 250 ÷ 4 = 312 remainder 2?'),
            back: q('Lấy thương nhân số chia, cộng số dư: 312 × 4 + 2 = 1 250.', 'Multiply the answer by the divisor and add the remainder: 312 × 4 + 2 = 1 250.') },
          { id: 'mental', front: q('Nhẩm 3 000 + 4 000 thế nào cho nhanh?', 'How can you work out 3 000 + 4 000 in your head?'),
            back: q('3 nghìn + 4 nghìn = 7 nghìn, tức là 7 000.', '3 thousands + 4 thousands = 7 thousands, that is 7 000.') },
          { id: 'link-place', front: q('Ở bài trước con đã học 10 chục = 1 trăm. Phép cộng dùng điều đó ở đâu?', 'Last lesson: 10 tens = 1 hundred. Where does adding use that?'),
            back: q('Ở chỗ nhớ: 12 chục viết 2, nhớ 1 sang hàng trăm.', 'In carrying: 12 tens, write 2 and carry 1 to the hundreds.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-ops-10000", {
 "figures": {
  "p-carry": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"18\" y=\"16\" width=\"364\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"41\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">5 chục + 7 chục = 12 chục</text><text class=\"en\" x=\"200\" y=\"66\" text-anchor=\"middle\" font-size=\"19\" fill=\"#1e293b\">5 tens + 7 tens = 12 tens</text></g><rect x=\"12\" y=\"96\" width=\"116\" height=\"96\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"70\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">Cột trăm</text><text class=\"en\" x=\"70\" y=\"140\" text-anchor=\"middle\" font-size=\"17\" fill=\"#9a3412\">Hundreds</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"70\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+ ? trăm</text><text class=\"en\" x=\"70\" y=\"186\" text-anchor=\"middle\" font-size=\"17\" fill=\"#ea580c\">+ ? hundred</text></g><line x1=\"236\" y1=\"150\" x2=\"140\" y2=\"150\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"132,150 144,143 144,157\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"186\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">10 chục</text><text class=\"en\" x=\"186\" y=\"140\" text-anchor=\"middle\" font-size=\"17\" fill=\"#ea580c\">10 tens</text></g><rect x=\"244\" y=\"96\" width=\"144\" height=\"96\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cột chục</text><text class=\"en\" x=\"316\" y=\"140\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">Tens</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">còn ? chục</text><text class=\"en\" x=\"316\" y=\"186\" text-anchor=\"middle\" font-size=\"17\" fill=\"#2563eb\">? tens left</text></g></svg>",
   "alt": {
    "vi": "5 chục + 7 chục = 12 chục gom 10 chục thành 1 trăm",
    "en": "5 tens + 7 tens = 12 tens regrouping 10 tens into 1 hundred"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"26\" y=\"32\" width=\"348\" height=\"60\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">1 250 : 4 = 312 (dư 2)</text><text class=\"en\" x=\"200\" y=\"85\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">1 250 ÷ 4 = 312 remainder 2</text></g><line x1=\"200\" y1=\"98\" x2=\"200\" y2=\"118\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"200,126 196.4,118 203.6,118\" fill=\"#ea580c\"/><rect x=\"26\" y=\"132\" width=\"348\" height=\"60\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"172\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">1 252 : 4 = ?</text></svg>",
   "alt": {
    "vi": "1 250 : 4 = 312 (dư 2) tăng thành 1 252 : 4 = ?",
    "en": "1 250 : 4 = 312 rem 2 changing to 1 252 : 4 = ?"
   }
  },
  "p-zero": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"66\" y=\"32\" width=\"268\" height=\"156\" rx=\"14\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"150\" y=\"84\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">3 618</text><line x1=\"210\" y1=\"46\" x2=\"210\" y2=\"162\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"210\" y1=\"98\" x2=\"314\" y2=\"98\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"262\" y=\"84\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#16a34a\">3</text><text x=\"262\" y=\"142\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Đặt tính chia 3 618 : 3 hỏi lượt hạ chữ số 1",
    "en": "Long division 3 618 : 3 asking bring-down 1"
   }
  },
  "p-mental": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><text x=\"200\" y=\"50\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#2563eb\">6 000 : 3 = ?</text><rect x=\"28\" y=\"90\" width=\"102\" height=\"84\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"79\" y=\"142\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"148\" y=\"90\" width=\"102\" height=\"84\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"199\" y=\"142\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"268\" y=\"90\" width=\"102\" height=\"84\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"319\" y=\"142\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "6 thẻ 1 000 chia đều vào 3 ô trống",
    "en": "6 thousand cards split into 3 empty boxes"
   }
  },
  "a-money": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"26\" y=\"44\" width=\"140\" height=\"62\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"96\" y=\"82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 000 đ</text><text x=\"186\" y=\"84\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">−</text><rect x=\"208\" y=\"44\" width=\"154\" height=\"62\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"285\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">3 500 đ</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Còn: ? đ</text><text class=\"en\" x=\"200\" y=\"179\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Left: ?</text></g></svg>",
   "alt": {
    "vi": "Tờ 10 000 đ mua bút 3 500 đ hỏi còn lại",
    "en": "10 000 bill buying 3 500 pen asking left"
   }
  },
  "a-boxes": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"26\" y=\"36\" width=\"348\" height=\"66\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">312 hộp đầy + dư 2</text><text class=\"en\" x=\"200\" y=\"93\" text-anchor=\"middle\" font-size=\"19\" fill=\"#16a34a\">312 full boxes + remainder 2</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Cần ? hộp</text><text class=\"en\" x=\"200\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Need ? boxes</text></g></svg>",
   "alt": {
    "vi": "1 250 bánh chia hộp 4 cái được 312 hộp dư 2 cái",
    "en": "1 250 cakes in 4-cake boxes: 312 full + 2 left"
   }
  }
 },
 "optionPics": {
  "a-money": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"36\" width=\"160\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">6 500 đ</text></svg>",
    "alt": {
     "vi": "Thẻ tiền 6 500 đ",
     "en": "Money card 6 500"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"36\" width=\"160\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">7 500 đ</text></svg>",
    "alt": {
     "vi": "Thẻ tiền 7 500 đ",
     "en": "Money card 7 500"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"36\" width=\"160\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">13 500 đ</text></svg>",
    "alt": {
     "vi": "Thẻ tiền 13 500 đ",
     "en": "Money card 13 500"
    }
   }
  ]
 },
 "cards": {
  "align": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"46\" y=\"28\" width=\"174\" height=\"160\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><rect x=\"164\" y=\"36\" width=\"34\" height=\"142\" rx=\"6\" fill=\"#ffffff\"/><text x=\"192\" y=\"76\" text-anchor=\"end\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">2 456</text><text x=\"192\" y=\"118\" text-anchor=\"end\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+   52</text><line x1=\"70\" y1=\"132\" x2=\"196\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"192\" y=\"168\" text-anchor=\"end\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">2 508</text><circle cx=\"296\" cy=\"72\" r=\"22\" fill=\"#16a34a\"/><polyline points=\"286.1,72 293.8,80.36 306.56,64.3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thẳng cột</text><text class=\"en\" x=\"310\" y=\"155\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Align ones</text></g></svg>",
   "alt": {
    "vi": "Đặt tính thẳng cột đơn vị 2 456 + 52",
    "en": "Aligned vertical addition 2 456 + 52"
   }
  },
  "check-div": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"24\" y=\"48\" width=\"352\" height=\"74\" rx=\"14\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"95\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">312 × 4 + 2 = 1 250</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thương × Số chia + Dư</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Quotient × Divisor + Remainder</text></g></svg>",
   "alt": {
    "vi": "Thử lại phép chia 312 × 4 + 2 = 1 250",
    "en": "Checking division 312 x 4 + 2 = 1 250"
   }
  },
  "link-place": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"28\" y=\"44\" width=\"120\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"88\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 chục</text><text class=\"en\" x=\"88\" y=\"111\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">12 tens</text></g><line x1=\"156\" y1=\"87\" x2=\"202\" y2=\"87\" stroke=\"#64748b\" stroke-width=\"3.5\"/><polygon points=\"210,87 202,90.6 202,83.4\" fill=\"#16a34a\"/><rect x=\"218\" y=\"44\" width=\"156\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1 trăm 2 chục</text><text class=\"en\" x=\"296\" y=\"111\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">1 hundred 2 tens</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 chục = 1 trăm</text><text class=\"en\" x=\"200\" y=\"195\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e293b\">10 tens = 100</text></g></svg>",
   "alt": {
    "vi": "12 thanh chục gom thành 1 trăm 2 chục",
    "en": "12 tens regrouped into 1 hundred 2 tens"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Khôi tính 6 000 − 2 450 = 4 450. Dùng phép cộng để thử lại xem Khôi đúng hay sai.",
   "en": "Khoi calculates 6 000 - 2 450 = 4 450. Use addition to check whether Khoi is right or wrong."
  },
  "points": [
   {
    "vi": "Thử lại bằng phép cộng: 4 450 + 2 450 = 6 900.",
    "en": "Check by adding: 4 450 + 2 450 = 6 900."
   },
   {
    "vi": "Vì 6 900 ≠ 6 000 nên Khôi tính sai (đúng là 3 550).",
    "en": "Since 6 900 does not equal 6 000, Khoi is wrong (correct is 3 550)."
   }
  ],
  "model": {
   "vi": "Con thử lại: 4 450 + 2 450 = 6 900. Số này khác 6 000 nên Khôi tính sai. Đáp án đúng là 3 550.",
   "en": "Check by adding: 4 450 + 2 450 = 6 900. That does not equal 6 000, so Khoi is wrong. The right answer is 3 550."
  },
  "explain": {
   "vi": "Phép cộng là phép tính ngược của phép trừ; lấy hiệu cộng số trừ phải ra đúng số bị trừ.",
   "en": "Addition is the inverse of subtraction; adding the difference and subtrahend must equal the starting number."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"32\" width=\"352\" height=\"64\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"200\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">6 000 − 2 450 = 4 450 ?</text><rect x=\"24\" y=\"120\" width=\"352\" height=\"64\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">4 450 + 2 450 = ?</text></svg>",
   "alt": {
    "vi": "Bài trừ 6 000 − 2 450 = 4 450 ? và khung thử lại",
    "en": "Subtraction 6 000 - 2 450 = 4 450 ? with check box"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
